// Lesen: kurze Geschichten, sortiert danach, wie viele ihrer Wörter man schon lernt.
let readOpen = null;      // id der geöffneten Geschichte oder null
let readIdxCache = null;  // { course, n, map }

function stories() { return courseId() === "de" ? STORIES_DE : STORIES_CZ; }

function wordKeys(tg) {
  return String(tg).split(/\s*[\/,]\s*/).map((k) => k.trim().toLowerCase().replace(/^(der|die|das)\s+/, "")).filter(Boolean);
}

function readIndex() {
  const ws = allWords();
  if (readIdxCache && readIdxCache.course === courseId() && readIdxCache.n === ws.length) return readIdxCache.map;
  const map = new Map();
  ws.forEach((w) => wordKeys(w.tg).forEach((k) => { if (!map.has(k)) map.set(k, w); }));
  readIdxCache = { course: courseId(), n: ws.length, map };
  return map;
}

const TOK_CORE = /^([„“"'(]*)(.*?)([.,!?;:“”"'…)]*)$/;
// "psa|pes," -> { lead:"", form:"psa", tail:",", word }
function parseTok(tok) {
  const bar = tok.indexOf("|");
  const formPart = bar < 0 ? tok : tok.slice(0, bar);
  const lemPart = bar < 0 ? null : tok.slice(bar + 1);
  const f = formPart.match(TOK_CORE);
  let tail = f[3], key = f[2];
  if (lemPart !== null) { const l = lemPart.match(TOK_CORE); key = l[2]; tail = f[3] + l[3]; }
  return { lead: f[1], form: f[2], tail, word: readIndex().get(key.toLowerCase()) || null };
}

function storyWords(st) {
  const ids = new Map();
  st.lines.forEach((l) => l[0].split(/\s+/).forEach((tok) => { const p = parseTok(tok); if (p.word) ids.set(p.word.id, p.word); }));
  const all = [...ids.values()];
  return { all, learned: all.filter((w) => cardState(w.id)) };
}

function lineText(line) { return line[0].split(/\s+/).map((tok) => { const p = parseTok(tok); return p.lead + p.form + p.tail; }).join(" "); }
function lineTr(line) { const i = course().natives.indexOf(STATE.settings.lang); return line[1 + Math.max(0, i)]; }

function renderRead() {
  const box = $("#readBox");
  box.replaceChildren();
  if (readOpen) return renderStory(box, stories().find((s) => s.id === readOpen));
  box.append(el("h2", null, t("readTitle")), el("p", "muted", t("readIntro")));
  const list = stories().map((st) => ({ st, ...storyWords(st) }))
    .map((x) => ({ ...x, share: x.all.length ? x.learned.length / x.all.length : 0 }))
    .sort((a, b) => b.share - a.share);
  const grid = el("div", "story-list");
  list.forEach(({ st, all, learned, share }) => {
    const b = el("button", "story-item");
    const ti = el("div", "story-ti");
    ti.append(el("b", null, st.title[0]), el("span", "muted", lineTr(st.title)));
    const tr = el("i", "stat-track");
    const fi = el("i", "stat-fill");
    fi.style.width = Math.round(share * 100) + "%";
    tr.append(fi);
    b.append(ti, el("span", "story-meta", t("readKnown", learned.length, all.length)), tr);
    b.addEventListener("click", () => { readOpen = st.id; renderRead(); window.scrollTo(0, 0); });
    grid.append(b);
  });
  box.append(grid);
}

function renderStory(box, st) {
  if (!st) { readOpen = null; return renderRead(); }
  const back = el("button", "ghost story-back", t("readBack"));
  back.addEventListener("click", () => { readOpen = null; hideWordPop(); renderRead(); });
  const head = el("div", "story-head");
  const ti = el("div");
  ti.append(el("h2", null, st.title[0]), el("div", "muted", lineTr(st.title)));
  const play = el("button", "primary", "🔊 " + t("readPlay"));
  play.addEventListener("click", () => speak(st.lines.map(lineText).join(" ")));
  head.append(ti, play);
  const { all, learned } = storyWords(st);
  box.append(back, head, el("p", "muted story-hint", t("readHint") + " · " + t("readKnown", learned.length, all.length)));

  st.lines.forEach((line) => {
    const row = el("div", "story-line");
    const txt = el("div", "story-txt");
    line[0].split(/\s+/).forEach((tok, i) => {
      if (i) txt.append(" ");
      const p = parseTok(tok);
      if (p.lead) txt.append(p.lead);
      if (p.word) {
        const w = el("button", "rw" + (cardState(p.word.id) ? " known" : ""), p.form);
        w.addEventListener("click", () => showWordPop(p.word, p.form));
        txt.append(w);
      } else txt.append(p.form);
      if (p.tail) txt.append(p.tail);
    });
    const tr = el("div", "story-tr hidden", lineTr(line));
    const act = el("div", "story-act");
    const sp = el("button", "icon", "🔊");
    sp.addEventListener("click", () => speak(lineText(line)));
    const tb = el("button", "icon", "🌐");
    tb.title = t("readShowTr");
    tb.addEventListener("click", () => tr.classList.toggle("hidden"));
    act.append(sp, tb);
    row.append(txt, act, tr);
    box.append(row);
  });
}

let wordPopTimer = null;
function showWordPop(w, form) {
  const pop = $("#wordPop");
  pop.replaceChildren();
  const txt = el("div");
  txt.append(el("b", null, w.tg), el("span", null, " – " + nativeOf(w)));
  if (form.toLowerCase() !== String(w.tg).toLowerCase()) txt.append(el("div", "muted", "„" + form + "“"));
  const sp = el("button", "icon", "🔊");
  sp.addEventListener("click", () => speak(form));
  pop.append(txt, sp);
  pop.classList.remove("hidden");
  speak(form);
  clearTimeout(wordPopTimer);
  wordPopTimer = setTimeout(hideWordPop, 5000);
}
function hideWordPop() { const p = $("#wordPop"); if (p) p.classList.add("hidden"); }
