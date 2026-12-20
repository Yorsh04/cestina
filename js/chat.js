// Sprach-Assistent (Claude) in der Seitenleiste.
// Ruft die Claude API direkt aus dem Browser auf. Der API-Schlüssel liegt nur im localStorage dieses Browsers.
const CHAT_MODEL = "claude-opus-5-5";
const chatHistory = []; // { role: "user"|"assistant", content: string }
let chatBusy = false;

function systemPrompt() {
  const lang = STATE.settings.lang === "de" ? "Deutsch" : "English";
  return [
    "Du bist ein freundlicher, geduldiger Tschechisch-Lehrer in einer persönlichen Lern-App.",
    `Antworte immer auf ${lang}. Die Person ist Anfänger und lernt gerade die 1000 häufigsten tschechischen Wörter.`,
    "Erkläre kurz und konkret: zuerst die direkte Antwort, dann 1–3 kurze tschechische Beispielsätze mit Übersetzung.",
    "Wenn es um Grammatik geht (Fälle, Aspekt, Verbformen), erkläre nur das, was für die Frage nötig ist.",
    "Nutze einfaches Markdown: **fett** für tschechische Schlüsselwörter, Aufzählungen mit '- '. Keine Tabellen, keine Überschriften.",
    "Wenn du dir bei etwas nicht sicher bist, sag das ehrlich.",
  ].join("\n");
}

// Kontext: die Karte, die gerade geübt wird, als Hilfe für Fragen wie "was heißt das?"
function currentCardContext() {
  if (typeof current === "undefined" || !current) return "";
  const w = current.word;
  return `\n\n(Kontext: Die aktuell geübte Karte ist „${w.cz}“ = „${nativeOf(w)}“.)`;
}

function escapeHtml(s) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

// Sehr kleines, sicheres Markdown: erst alles escapen, dann fett/kursiv/Code/Listen.
function renderMarkdown(text) {
  const lines = escapeHtml(text).split("\n");
  let html = "", inList = false;
  for (const raw of lines) {
    let line = raw
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/(^|[^*])\*(?!\s)(.+?)\*/g, "$1<em>$2</em>")
      .replace(/`(.+?)`/g, "<code>$1</code>");
    const m = line.match(/^\s*(?:[-•]|\d+\.)\s+(.*)$/);
    if (m) {
      if (!inList) { html += "<ul>"; inList = true; }
      html += "<li>" + m[1] + "</li>";
    } else {
      if (inList) { html += "</ul>"; inList = false; }
      html += line.trim() ? "<p>" + line + "</p>" : "";
    }
  }
  if (inList) html += "</ul>";
  return html;
}

function addBubble(role, text) {
  const b = el("div", "bubble " + role);
  if (role === "assistant") b.innerHTML = renderMarkdown(text);
  else b.textContent = text;
  $("#chatLog").append(b);
  $("#chatLog").scrollTop = $("#chatLog").scrollHeight;
  return b;
}

function renderChatEmpty() {
  const log = $("#chatLog");
  if (chatHistory.length) return;
  log.replaceChildren();
  const box = el("div", "chat-empty");
  box.append(el("p", null, t("chatIntro")));
  t("chatExamples").forEach((q) => {
    const b = el("button", "chip", q);
    b.addEventListener("click", () => sendChat(q));
    box.append(b);
  });
  if (!STATE.settings.apiKey) box.append(el("p", "note", t("chatNoKey")));
  log.append(box);
}

async function sendChat(text) {
  text = (text || "").trim();
  if (!text || chatBusy) return;
  if (!STATE.settings.apiKey) { toast(t("chatNoKey")); showPage("settings"); $("#apiKey").focus(); return; }

  if (!chatHistory.length) $("#chatLog").replaceChildren();
  chatHistory.push({ role: "user", content: text });
  addBubble("user", text);
  $("#chatInput").value = "";
  chatBusy = true;
  $("#chatSend").disabled = true;
  const bubble = addBubble("assistant", "…");
  bubble.classList.add("typing");

  // Kontext nur an die letzte Frage hängen, Verlauf bleibt unverändert
  const messages = chatHistory.map((m, i) =>
    i === chatHistory.length - 1 ? { role: "user", content: m.content + currentCardContext() } : m
  );

  let answer = "";
  try {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": STATE.settings.apiKey,
        "anthropic-version": "2026-10-21",
        "anthropic-beta": "server-side-fallback-2026-07-01",
        "anthropic-dangerous-direct-browser-access": "true",
      },
      body: JSON.stringify({
        model: CHAT_MODEL,
        max_tokens: 4000,
        output_config: { effort: "low" },
        fallbacks: "default",
        system: systemPrompt(),
        messages,
        stream: true,
      }),
    });
    if (!res.ok) {
      let msg = res.status + "";
      try { const j = await res.json(); msg += ": " + (j.error && j.error.message || ""); } catch {}
      throw new Error(msg);
    }
    const reader = res.body.getReader();
    const dec = new TextDecoder();
    let buf = "", stopReason = null;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buf += dec.decode(value, { stream: true });
      let idx;
      while ((idx = buf.indexOf("\n\n")) >= 0) {
        const chunk = buf.slice(0, idx);
        buf = buf.slice(idx + 2);
        const dataLine = chunk.split("\n").find((l) => l.startsWith("data:"));
        if (!dataLine) continue;
        let ev;
        try { ev = JSON.parse(dataLine.slice(5)); } catch { continue; }
        if (ev.type === "content_block_delta" && ev.delta && ev.delta.type === "text_delta") {
          answer += ev.delta.text;
          bubble.classList.remove("typing");
          bubble.innerHTML = renderMarkdown(answer);
          $("#chatLog").scrollTop = $("#chatLog").scrollHeight;
        } else if (ev.type === "message_delta" && ev.delta) {
          stopReason = ev.delta.stop_reason || stopReason;
        } else if (ev.type === "error") {
          throw new Error(ev.error && ev.error.message || "stream error");
        }
      }
    }
    if (stopReason === "refusal" && !answer) answer = t("chatRefusal");
    if (!answer) answer = "–";
    bubble.classList.remove("typing");
    bubble.innerHTML = renderMarkdown(answer);
    chatHistory.push({ role: "assistant", content: answer });
  } catch (e) {
    console.error(e);
    chatHistory.pop(); // Frage wieder entfernen, damit der Verlauf gültig bleibt
    bubble.classList.remove("typing");
    bubble.classList.add("error");
    bubble.textContent = t("chatError") + " (" + e.message + ")";
  } finally {
    chatBusy = false;
    $("#chatSend").disabled = false;
    $("#chatInput").focus();
  }
}

function toggleChat(open) {
  const isOpen = open ?? !document.body.classList.contains("chat-open");
  document.body.classList.toggle("chat-open", isOpen);
  STATE.settings.chatOpen = isOpen;
  saveState();
  if (isOpen) { renderChatEmpty(); $("#chatInput").focus(); }
}

function clearChat() {
  chatHistory.length = 0;
  renderChatEmpty();
}

function bindChat() {
  $("#chatToggle").addEventListener("click", () => toggleChat());
  $("#chatClose").addEventListener("click", () => toggleChat(false));
  $("#chatClear").addEventListener("click", clearChat);
  $("#chatForm").addEventListener("submit", (e) => { e.preventDefault(); sendChat($("#chatInput").value); });
  $("#chatInput").addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendChat($("#chatInput").value); }
  });
  $("#apiKey").addEventListener("change", (e) => {
    STATE.settings.apiKey = e.target.value.trim(); saveState(); renderChatEmpty();
  });
  if (STATE.settings.chatOpen) toggleChat(true);
}
