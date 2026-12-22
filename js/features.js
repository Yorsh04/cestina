// Sätze, Satz des Tages, Videos, Grammatik, Übungsmodus und Aussprache-Check.

/* ================= Hilfen ================= */
function trOf(item) { return item[STATE.settings.lang] || "–"; }

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

function normalize(s, stripAccents) {
  let x = (s || "").toLowerCase().replace(/[.,!?;:„“"'()…–-]/g, " ").replace(/\s+/g, " ").trim();
  if (stripAccents) x = x.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  return x;
}

function similarity(a, b) {
  if (a === b) return 1;
  const m = a.length, n = b.length;
  if (!m || !n) return 0;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return 1 - prev[n] / Math.max(m, n);
}

/* ================= Aussprache prüfen (Mikrofon) ================= */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
const canListen = !!SR && location.protocol !== "file:";

// Erstellt einen 🎤-Knopf mit Live-Anzeige und Ergebniszeile für einen tschechischen Text.
// Nochmal drücken während der Aufnahme bricht ab.
let activeRec = null;

function pronounceWidget(target) {
  const wrap = el("div", "pron");
  if (!canListen) return wrap;
  const btn = el("button", "pron-btn", "🎤 " + t("pronCheck"));
  const live = el("div", "pron-live hidden");
  const bars = el("span", "pron-bars");
  for (let i = 0; i < 5; i++) bars.append(el("i"));
  const liveText = el("span", "pron-live-text");
  live.append(bars, liveText);
  const out = el("div", "pron-out");
  let rec = null, aborted = false;

  const reset = () => {
    btn.classList.remove("rec");
    btn.textContent = "🎤 " + t("pronCheck");
    live.classList.add("hidden");
    live.classList.remove("sound", "speech");
    if (activeRec === rec) activeRec = null;
    rec = null;
  };

  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (rec) { aborted = true; rec.abort(); return; } // zweiter Klick = abbrechen
    if (activeRec) activeRec.abort();
    aborted = false;
    rec = new SR();
    activeRec = rec;
    rec.lang = course().speechLang;
    rec.maxAlternatives = 5;
    rec.interimResults = true;
    btn.classList.add("rec");
    btn.textContent = "⏹ " + t("pronStop");
    out.className = "pron-out";
    out.textContent = "";
    live.classList.remove("hidden");
    liveText.textContent = t("pronMicOn");

    rec.onsoundstart = () => { live.classList.add("sound"); liveText.textContent = t("pronSound"); };
    rec.onspeechstart = () => { live.classList.add("speech"); liveText.textContent = t("pronSpeech"); };
    rec.onsoundend = () => live.classList.remove("sound", "speech");
    rec.onresult = (ev) => {
      const res = ev.results[ev.results.length - 1];
      if (!res.isFinal) { liveText.textContent = "„" + res[0].transcript + "“ …"; return; }
      const alts = Array.from(res).map((r) => r.transcript);
      const goal = normalize(target);
      const best = alts.map((a) => ({ a, s: Math.max(similarity(normalize(a), goal), normalize(a).split(" ").includes(goal) ? 1 : 0) }))
        .sort((x, y) => y.s - x.s)[0];
      const ok = best.s >= 0.8;
      out.className = "pron-out " + (ok ? "ok" : "bad");
      out.textContent = (ok ? "✓ " + t("pronGood") : "✗ " + t("pronTry")) + " · " + t("pronHeard") + " „" + best.a + "“";
    };
    rec.onerror = (ev) => {
      if (aborted || ev.error === "aborted") { out.className = "pron-out"; out.textContent = t("pronCancelled"); return; }
      out.className = "pron-out bad";
      out.textContent = ev.error === "not-allowed" ? t("pronNoMic") : ev.error === "no-speech" ? t("pronNothing") : t("pronError") + " (" + ev.error + ")";
    };
    rec.onend = reset;
    try { rec.start(); } catch (err) { reset(); }
  });
  wrap.append(btn, live, out);
  return wrap;
}

/* ================= Sätze ================= */
function sentState() {
  const key = course().sentKey;
  if (!STATE[key]) STATE[key] = { unlocked: [], known: {}, lastDay: "" };
  if (!STATE[key].known) STATE[key].known = {};
  if (!STATE[key].unlocked) STATE[key].unlocked = [];
  return STATE[key];
}

function unlockNextSentence() {
  const s = sentState();
  const next = course().sentences.find((x) => !s.unlocked.includes(x.id));
  if (next) s.unlocked.push(next.id);
  return next;
}

function checkDailySentence() {
  const s = sentState();
  const today = todayStr();
  if (s.lastDay === today) return;
  s.lastDay = today;
  const sent = unlockNextSentence() || course().sentences.find((x) => x.id === s.unlocked[s.unlocked.length - 1]);
  saveState();
  if (sent) showDailyModal(sent);
}

function showDailyModal(sent) {
  const modal = $("#dailyModal");
  const body = $("#dailyBody");
  body.replaceChildren();
  body.append(el("div", "daily-label", t("dailyTitle")), el("div", "daily-cz", sent.tg), el("div", "daily-tr", trOf(sent)));
  const row = el("div", "btn-row center");
  const sp = el("button", "ghost", "🔊 " + t("listen"));
  sp.addEventListener("click", () => speak(sent.tg));
  row.append(sp);
  body.append(row, pronounceWidget(sent.tg));
  modal.classList.remove("hidden");
  if (STATE.settings.autoSpeak) setTimeout(() => speak(sent.tg), 300);
}

let sentPractice = null; // { queue, idx, revealed }

function renderSentences() {
  const s = sentState();
  const list = $("#sentList");
  list.replaceChildren();
  const unlocked = s.unlocked.map((id) => course().sentences.find((x) => x.id === id)).filter(Boolean).reverse();
  $("#sentCount").textContent = t("sentCount", unlocked.length, course().sentences.length, Object.keys(s.known).length);
  $("#unlockBtn").classList.toggle("hidden", unlocked.length >= course().sentences.length);
  unlocked.forEach((x) => {
    const row = el("div", "sent-row" + (s.known[x.id] ? " known" : ""));
    const txt = el("div", "sent-txt");
    txt.append(el("div", "cz", x.tg), el("div", "tr", trOf(x)));
    const act = el("div", "sent-act");
    const sp = el("button", "icon", "🔊");
    sp.addEventListener("click", () => speak(x.tg));
    const kn = el("button", "icon known-btn", s.known[x.id] ? "✓" : "○");
    kn.title = t("sentKnown");
    kn.addEventListener("click", () => {
      if (s.known[x.id]) { delete s.known[x.id]; s.unknownAt = { ...(s.unknownAt || {}), [x.id]: Date.now() }; }
      else s.known[x.id] = Date.now();
      saveState(); renderSentences();
    });
    act.append(sp, kn);
    row.append(txt, act);
    row.append(pronounceWidget(x.tg));
    list.append(row);
  });
  renderSentPractice();
}

function startSentPractice() {
  const s = sentState();
  const pool = s.unlocked.map((id) => course().sentences.find((x) => x.id === id)).filter(Boolean);
  const notKnown = pool.filter((x) => !s.known[x.id]);
  sentPractice = { queue: shuffle(notKnown.length ? notKnown : pool), idx: 0, revealed: false };
  renderSentPractice();
}

function renderSentPractice() {
  const box = $("#sentPractice");
  box.replaceChildren();
  if (!sentPractice) return;
  const { queue, idx, revealed } = sentPractice;
  if (idx >= queue.length) {
    box.append(el("p", null, t("sentPracticeDone")));
    const again = el("button", "ghost", t("again"));
    again.addEventListener("click", startSentPractice);
    box.append(again);
    return;
  }
  const x = queue[idx];
  box.append(el("div", "muted", (idx + 1) + " / " + queue.length), el("div", "daily-tr big", trOf(x)));
  if (revealed) {
    box.append(el("div", "daily-cz", x.tg));
    const row = el("div", "btn-row center");
    const sp = el("button", "ghost", "🔊");
    sp.addEventListener("click", () => speak(x.tg));
    const ok = el("button", "good-btn", t("sentGotIt"));
    ok.addEventListener("click", () => { sentState().known[x.id] = Date.now(); saveState(); sentPractice.idx++; sentPractice.revealed = false; renderSentences(); });
    const no = el("button", "again-btn", t("sentNotYet"));
    no.addEventListener("click", () => { sentPractice.idx++; sentPractice.revealed = false; renderSentPractice(); });
    row.append(sp, no, ok);
    box.append(row, pronounceWidget(x.tg));
    speak(x.tg);
  } else {
    box.append(el("p", "muted", t("sentSayIt")));
    const show = el("button", "primary", t("show"));
    show.addEventListener("click", () => { sentPractice.revealed = true; renderSentPractice(); });
    box.append(show);
  }
}

/* ================= Videos ================= */
function renderVideos() {
  const box = $("#videoList");
  box.replaceChildren();
  const lvl = $("#videoLevel").value;
  course().videos.filter((c) => lvl === "all" || String(c.level) === lvl).forEach((c) => {
    const a = el("a", "video-card");
    a.href = c.url;
    a.target = "_blank";
    a.rel = "noopener";
    const head = el("div", "video-head");
    head.append(el("b", null, c.name), el("span", "badge lvl" + c.level, t("level" + c.level)));
    a.append(head, el("p", null, c[STATE.settings.lang]));
    if (c.subs) a.append(el("span", "muted small", "CC " + t("withSubs")));
    box.append(a);
  });
  const s = $("#videoSearches");
  s.replaceChildren();
  course().searches.forEach((v) => {
    const a = el("a", "chip-link", "🔎 " + v[STATE.settings.lang]);
    a.href = "https://www.youtube.com/results?search_query=" + encodeURIComponent(v.q);
    a.target = "_blank";
    a.rel = "noopener";
    s.append(a);
  });
}

/* ================= Grammatik ================= */
function renderGrammar() {
  const nav = $("#grammarNav");
  const body = $("#grammarBody");
  nav.replaceChildren();
  body.replaceChildren();
  const lang = STATE.settings.lang;
  course().grammar.forEach((g) => {
    const a = el("a", "chip-link", g.title[lang]);
    a.href = "#g-" + g.id;
    a.addEventListener("click", (e) => { e.preventDefault(); document.getElementById("g-" + g.id).scrollIntoView({ behavior: "smooth" }); });
    nav.append(a);
    const sec = el("section", "panel grammar");
    sec.id = "g-" + g.id;
    sec.append(el("h2", null, g.title[lang]));
    const content = el("div", "grammar-content");
    content.innerHTML = g[lang]; // eigener, statischer Inhalt aus grammar.js
    sec.append(content);
    body.append(sec);
  });
  // Tschechische Beispiele antippen zum Vorlesen
  body.querySelectorAll("i").forEach((n) => {
    n.classList.add("speakable");
    n.addEventListener("click", () => speak(n.textContent));
  });
}

/* ================= Üben (Abwechslung) ================= */
const EX_TYPES = ["mc", "mcRev", "type", "listen"];
let ex = null; // aktuelle Aufgabe
const exScore = { right: 0, total: 0 };

function practicePool() {
  const seen = allWords().filter((w) => cardState(w.id) && trOf(w) !== "–");
  if (seen.length >= 8) return seen;
  return course().words.slice(0, 60);
}

function enabledTypes() {
  const set = STATE.settings.exTypes || EX_TYPES;
  const types = EX_TYPES.filter((x) => set.includes(x));
  return types.length ? types : ["mc"];
}

function newExercise() {
  const pool = practicePool();
  const word = pool[Math.floor(Math.random() * pool.length)];
  const type = enabledTypes()[Math.floor(Math.random() * enabledTypes().length)];
  let options = null;
  if (type !== "type") {
    const sameType = shuffle(pool.concat(course().words.slice(0, 300)).filter((w) => w.id !== word.id && w.type === word.type && trOf(w) !== "–" && trOf(w) !== trOf(word) && w.tg !== word.tg));
    const uniq = [];
    for (const w of sameType) { if (!uniq.some((u) => trOf(u) === trOf(w) || u.tg === w.tg)) uniq.push(w); if (uniq.length === 3) break; }
    options = shuffle([word, ...uniq]);
  }
  ex = { word, type, options, answered: false };
  renderExercise();
  if (type === "listen") setTimeout(() => speak(word.tg), 200);
}

function renderExercise() {
  $("#exScore").textContent = t("exScore", exScore.right, exScore.total);
  const box = $("#exBox");
  box.replaceChildren();
  if (!ex) return;
  const { word, type, options } = ex;
  box.append(el("div", "muted", t("ex_" + type)));
  const prompt = el("div", "ex-prompt");
  if (type === "mc") prompt.append(el("div", "word cz", word.tg));
  else if (type === "mcRev" || type === "type") prompt.append(el("div", "word", trOf(word)));
  else if (type === "listen") {
    const b = el("button", "listen-big", "🔊");
    b.addEventListener("click", () => speak(word.tg));
    prompt.append(b);
  }
  box.append(prompt);

  const fb = el("div", "ex-feedback");
  if (type === "type") {
    const form = el("form", "ex-type");
    const inp = el("input");
    inp.autocomplete = "off";
    inp.autocapitalize = "off";
    inp.spellcheck = false;
    inp.placeholder = t("exTypeHere");
    const go = el("button", "primary", t("exCheck"));
    form.append(inp, go);
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (ex.answered) { newExercise(); return; }
      const given = normalize(inp.value), goal = normalize(word.tg);
      let res;
      if (given === goal) res = "ok";
      else if (normalize(inp.value, true) === normalize(word.tg, true)) res = "accents";
      else res = "bad";
      finishExercise(res !== "bad", fb, res === "accents" ? t("exAccents") : null);
      inp.disabled = true;
      go.textContent = t("exNext");
      go.focus();
    });
    box.append(form);
    setTimeout(() => inp.focus(), 50);
    // Sonderzeichen-Leiste für Tastaturen ohne Tschechisch
    const keys = el("div", "cz-keys");
    course().keys.split("").forEach((ch) => {
      const k = el("button", "key", ch);
      k.type = "button";
      k.addEventListener("click", () => { inp.value += ch; inp.focus(); });
      keys.append(k);
    });
    box.append(keys);
  } else {
    const grid = el("div", "ex-options");
    options.forEach((o) => {
      const label = type === "mcRev" ? o.tg : trOf(o);
      const b = el("button", "ex-opt", label);
      b.addEventListener("click", () => {
        if (ex.answered) return;
        grid.querySelectorAll("button").forEach((x, i) => {
          if (options[i].id === word.id) x.classList.add("right");
        });
        if (o.id !== word.id) b.classList.add("wrong");
        finishExercise(o.id === word.id, fb);
      });
      grid.append(b);
    });
    box.append(grid);
  }
  box.append(fb);
}

function finishExercise(correct, fb, note) {
  ex.answered = true;
  exScore.total++;
  if (!correct) addStruggle(ex.word.id, 1);
  if (correct) exScore.right++;
  $("#exScore").textContent = t("exScore", exScore.right, exScore.total);
  fb.className = "ex-feedback " + (correct ? "ok" : "bad");
  fb.replaceChildren();
  fb.append(el("div", null, (correct ? "✓ " + t("exRight") : "✗ " + t("exWrong")) + (note ? " – " + note : "")));
  fb.append(el("div", "ex-solution", ex.word.tg + " = " + trOf(ex.word)));
  if (ex.type !== "type") {
    const next = el("button", "primary", t("exNext"));
    next.addEventListener("click", newExercise);
    fb.append(next);
    setTimeout(() => next.focus(), 30);
  }
  if (STATE.settings.autoSpeak && ex.type !== "listen") speak(ex.word.tg);
  markActiveToday();
  saveState();
}

function renderPractice() {
  const box = $("#exTypes");
  box.replaceChildren();
  const set = STATE.settings.exTypes || EX_TYPES;
  EX_TYPES.forEach((tp) => {
    const lab = el("label", "chk");
    const cb = el("input");
    cb.type = "checkbox";
    cb.checked = set.includes(tp);
    cb.addEventListener("change", () => {
      const cur = new Set(STATE.settings.exTypes || EX_TYPES);
      if (cb.checked) cur.add(tp); else cur.delete(tp);
      STATE.settings.exTypes = EX_TYPES.filter((x) => cur.has(x));
      saveState();
    });
    lab.append(cb, el("span", null, t("exName_" + tp)));
    box.append(lab);
  });
  $("#exPoolInfo").textContent = t("exPool", practicePool().length);
  if (!ex) newExercise(); else renderExercise();
}
