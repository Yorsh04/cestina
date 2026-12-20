// Hauptlogik der Oberfläche.
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

let current = null;       // aktuelle Karte { word, front: "cz"|"native" }
let revealed = false;
let lastId = null;

function nativeOf(w) {
  const l = STATE.settings.lang;
  return w[l] || "–";
}

function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
}

function toast(msg) {
  const tEl = $("#toast");
  tEl.textContent = msg;
  tEl.classList.remove("hidden");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => tEl.classList.add("hidden"), 2200);
}

/* ---------- Navigation & Sprache ---------- */
function showPage(name) {
  $$(".page").forEach((p) => p.classList.toggle("active", p.id === "page-" + name));
  $$("#tabs button").forEach((b) => b.classList.toggle("active", b.dataset.page === name));
  if (name === "words") renderList(true);
  if (name === "learn") renderLearn();
  if (name === "practice") renderPractice();
  if (name === "sentences") renderSentences();
  if (name === "videos") renderVideos();
  if (name === "grammar") renderGrammar();
  window.scrollTo(0, 0);
}

function setLang(lang) {
  STATE.settings.lang = lang;
  saveState();
  $$(".lang-switch button").forEach((b) => b.classList.toggle("active", b.dataset.lang === lang));
  applyI18n();
  renderLearn(true);
  rerenderActive();
  renderVoiceNote();
  setSyncStatus(SYNC.status);
}

function rerenderActive() {
  const active = document.querySelector(".page.active").id.replace("page-", "");
  if (active === "words") renderList(true);
  if (active === "practice") renderExercise();
  if (active === "sentences") renderSentences();
  if (active === "videos") renderVideos();
  if (active === "grammar") renderGrammar();
}

/* ---------- Lernen ---------- */
function renderStats() {
  const box = $("#stats");
  box.replaceChildren();
  const words = allWords();
  const known = words.filter((w) => wordStatus(w.id) === "known").length;
  const seen = words.filter((w) => cardState(w.id)).length;
  const items = [
    [dueCards().length, t("statDue")],
    [newCardsAvailable().length, t("statNew")],
    [seen + " / " + words.length, t("statSeen")],
    [known, t("statKnown")],
    ["🔥 " + streak(), t("statStreak")],
  ];
  items.forEach(([v, l]) => {
    const s = el("div", "stat");
    s.append(el("b", null, String(v)), el("span", null, l));
    box.append(s);
  });
  const pct = Math.round((known / words.length) * 100);
  const bar = el("div", "progress");
  const fill = el("div", "progress-fill");
  fill.style.width = pct + "%";
  bar.append(fill);
  box.append(bar);
}

function chooseFront() {
  if (STATE.settings.listening) return "cz";
  const d = STATE.settings.direction;
  if (d === "mixed") return Math.random() < 0.5 ? "cz" : "native";
  return d;
}

function renderLearn(keepCard) {
  rollDay();
  renderStats();
  if (!keepCard || !current) {
    const w = nextCard(lastId);
    current = w ? { word: w, front: chooseFront() } : null;
    revealed = false;
  }
  const hasCard = !!current;
  $(".card-area").classList.toggle("hidden", !hasCard);
  $("#doneBox").classList.toggle("hidden", hasCard);
  if (!hasCard) return;

  const w = current.word;
  const listening = STATE.settings.listening;
  const meta = $("#cardMeta");
  meta.replaceChildren();
  const isNew = !cardState(w.id);
  if (isNew) meta.append(el("span", "badge new", t("newCard")));
  if (w.custom) meta.append(el("span", "badge", t("custom")));
  const tn = t("typeNames")[w.type];
  if (tn) meta.append(el("span", "badge", tn));

  const front = $("#cardFront");
  const back = $("#cardBack");
  front.replaceChildren();
  back.replaceChildren();

  if (listening) {
    const b = el("button", "listen-big", "🔊");
    b.addEventListener("click", () => speak(w.cz));
    front.append(b, el("div", "prompt", t("listenPrompt")));
  } else if (current.front === "cz") {
    front.append(el("div", "word cz", w.cz));
  } else {
    front.append(el("div", "word", nativeOf(w)));
  }

  if (listening || current.front === "native") back.append(el("div", "word cz", w.cz));
  if (listening || current.front === "cz") back.append(el("div", "word native", nativeOf(w)));

  if (revealed) back.append(pronounceWidget(w.cz));
  back.classList.toggle("hidden", !revealed);
  $("#speakBtn").classList.toggle("hidden", !(revealed || current.front === "cz"));
  $("#showBtn").classList.toggle("hidden", revealed);
  $("#rateRow").classList.toggle("hidden", !revealed);
  $("#card").classList.toggle("is-revealed", revealed);

  if (revealed) {
    const c = cardState(w.id);
    $("#ivAgain").textContent = intervalLabel(preview(c, "again"));
    $("#ivHard").textContent = intervalLabel(preview(c, "hard"));
    $("#ivGood").textContent = intervalLabel(preview(c, "good"));
    $("#ivEasy").textContent = intervalLabel(preview(c, "easy"));
  } else if (!keepCard && (listening || (current.front === "cz" && STATE.settings.autoSpeak))) {
    setTimeout(() => speak(w.cz), 150);
  }
}

function reveal() {
  if (!current || revealed) return;
  revealed = true;
  renderLearn(true);
  if (current.front === "native" && STATE.settings.autoSpeak) speak(current.word.cz);
}

function doRate(r) {
  if (!current || !revealed) return;
  lastId = current.word.id;
  rate(current.word.id, r);
  current = null;
  renderLearn();
}

/* ---------- Wortliste ---------- */
let listShown = 0;
const PAGE = 100;

function filteredWords() {
  const q = $("#search").value.trim().toLowerCase();
  const f = $("#filter").value;
  return allWords().filter((w) => {
    if (f === "custom" && !w.custom) return false;
    if (["new", "learning", "known"].includes(f) && wordStatus(w.id) !== f) return false;
    if (!q) return true;
    return [w.cz, w.de, w.en].some((s) => s && s.toLowerCase().includes(q));
  });
}

function renderList(reset) {
  if (reset) listShown = 0;
  const list = filteredWords();
  const tbody = $("#wordList");
  if (reset) tbody.replaceChildren();
  const slice = list.slice(listShown, listShown + PAGE);
  slice.forEach((w) => {
    const tr = document.createElement("tr");
    const st = wordStatus(w.id);
    tr.append(
      el("td", "rank", w.custom ? "★" : String(w.rank)),
      el("td", "cz", w.cz),
      el("td", null, nativeOf(w)),
      el("td", null, t("typeNames")[w.type] || ""),
    );
    const stTd = el("td");
    stTd.append(el("span", "status " + st, t(st === "new" ? "isNew" : st === "known" ? "isKnown" : "isLearning")));
    tr.append(stTd);
    const act = el("td", "actions");
    const sp = el("button", "icon", "🔊");
    sp.title = "Anhören";
    sp.addEventListener("click", () => speak(w.cz));
    act.append(sp);
    if (w.custom) {
      const del = el("button", "icon", "🗑");
      del.addEventListener("click", () => deleteCustom(w.id));
      act.append(del);
    }
    tr.append(act);
    tbody.append(tr);
  });
  listShown += slice.length;
  $("#listCount").textContent = t("listCount", list.length);
  $("#loadMore").classList.toggle("hidden", listShown >= list.length);
}

function addCustom(e) {
  e.preventDefault();
  const f = e.target;
  const cz = f.cz.value.trim();
  if (!cz) return;
  STATE.custom.push({
    id: "c" + Date.now(),
    rank: null,
    cz,
    de: STATE.settings.lang === "de" ? f.native.value.trim() : "",
    en: STATE.settings.lang === "en" ? f.native.value.trim() : "",
    type: f.type.value,
    custom: true,
    u: Date.now(),
  });
  saveState();
  f.reset();
  toast(t("added"));
  renderList(true);
}

function deleteCustom(id) {
  if (!confirm(t("confirmDelete"))) return;
  STATE.custom = STATE.custom.filter((w) => w.id !== id);
  delete STATE.cards[id];
  STATE.deleted[id] = Date.now();
  saveState();
  toast(t("deleted"));
  renderList(true);
}

/* ---------- Einstellungen ---------- */
function renderVoiceNote() {
  const sel = $("#voiceSelect");
  sel.replaceChildren();
  czVoices.forEach((v) => {
    const o = el("option", null, v.name);
    o.value = v.name;
    sel.append(o);
  });
  const v = pickVoice();
  if (v) sel.value = v.name;
  sel.disabled = !czVoices.length;
  $("#voiceNote").textContent = v ? t("voiceOk", v.name) : t("noVoice");
}
window.onVoicesChanged = renderVoiceNote;

function exportBackup() {
  const blob = new Blob([JSON.stringify(STATE, null, 1)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "cestina-sicherung-" + todayStr() + ".json";
  a.click();
  URL.revokeObjectURL(a.href);
}

function importBackup(file) {
  const r = new FileReader();
  r.onload = () => {
    try {
      const data = JSON.parse(r.result);
      if (!data.cards || !data.settings) throw new Error("format");
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      window.STATE = loadState();
      toast(t("importDone"));
      init();
    } catch {
      toast(t("importFail"));
    }
  };
  r.readAsText(file);
}

function resetProgress() {
  if (!confirm(t("confirmReset"))) return;
  STATE.cards = {};
  STATE.resetAt = Date.now();
  STATE.daily = { date: todayStr(), newDone: 0, extraNew: 0, reviews: 0 };
  STATE.activeDays = [];
  saveState();
  toast(t("resetDone"));
  current = null;
  renderLearn();
}

/* ---------- Start ---------- */
function syncControls() {
  $("#listenToggle").checked = STATE.settings.listening;
  $("#directionSelect").value = STATE.settings.direction;
  $("#directionSelect").disabled = STATE.settings.listening;
  $("#newPerDay").value = STATE.settings.newPerDay;
  $("#autoSpeak").checked = STATE.settings.autoSpeak;
  $$(".lang-switch button").forEach((b) => b.classList.toggle("active", b.dataset.lang === STATE.settings.lang));
}

function init() {
  rollDay();
  applyI18n();
  syncControls();
  renderVoiceNote();
  current = null;
  renderLearn();
}

let bound = false;
function bindOnce() {
  if (bound) return;
  bound = true;
  $$("#tabs button").forEach((b) => b.addEventListener("click", () => showPage(b.dataset.page)));
  $$(".lang-switch button").forEach((b) => b.addEventListener("click", () => setLang(b.dataset.lang)));
  $("#showBtn").addEventListener("click", reveal);
  $("#card").addEventListener("click", (e) => { if (!e.target.closest("button")) reveal(); });
  $$("#rateRow button").forEach((b) => b.addEventListener("click", () => doRate(b.dataset.rate)));
  $("#speakBtn").addEventListener("click", () => current && speak(current.word.cz));
  $("#moreBtn").addEventListener("click", () => { STATE.daily.extraNew += 10; saveState(); renderLearn(); });

  $("#listenToggle").addEventListener("change", (e) => {
    STATE.settings.listening = e.target.checked; saveState(); syncControls();
    if (current && !revealed) { current.front = chooseFront(); renderLearn(true); if (STATE.settings.listening) speak(current.word.cz); }
  });
  $("#directionSelect").addEventListener("change", (e) => {
    STATE.settings.direction = e.target.value; saveState();
    if (current && !revealed) { current.front = chooseFront(); renderLearn(true); }
  });

  $("#addForm").addEventListener("submit", addCustom);
  $("#search").addEventListener("input", () => renderList(true));
  $("#filter").addEventListener("change", () => renderList(true));
  $("#loadMore").addEventListener("click", () => renderList(false));

  $("#newPerDay").addEventListener("change", (e) => {
    STATE.settings.newPerDay = Math.max(0, Math.min(100, parseInt(e.target.value, 10) || 0)); saveState();
  });
  $("#autoSpeak").addEventListener("change", (e) => { STATE.settings.autoSpeak = e.target.checked; saveState(); });
  $("#voiceSelect").addEventListener("change", (e) => { STATE.settings.voice = e.target.value; saveState(); renderVoiceNote(); });
  $("#testVoice").addEventListener("click", () => speak("Dobrý den, jak se máš?"));
  $("#exportBtn").addEventListener("click", exportBackup);
  $("#importFile").addEventListener("change", (e) => e.target.files[0] && importBackup(e.target.files[0]));
  $("#resetBtn").addEventListener("click", resetProgress);
  $("#signInBtn").addEventListener("click", signIn);
  $("#signOutBtn").addEventListener("click", signOut);
  $("#syncBadge").addEventListener("click", () => showPage("settings"));
  $("#dailyClose").addEventListener("click", () => $("#dailyModal").classList.add("hidden"));
  $("#dailyModal").addEventListener("click", (e) => { if (e.target.id === "dailyModal") $("#dailyModal").classList.add("hidden"); });
  $("#unlockBtn").addEventListener("click", () => { const n = unlockNextSentence(); saveState(); renderSentences(); if (n) speak(n.cz); });
  $("#sentPracticeBtn").addEventListener("click", startSentPractice);
  $("#videoLevel").addEventListener("change", renderVideos);

  document.addEventListener("keydown", (e) => {
    if (!$("#page-learn").classList.contains("active")) return;
    if (!$("#dailyModal").classList.contains("hidden")) return;
    if (["INPUT", "SELECT", "TEXTAREA"].includes(document.activeElement.tagName)) return;
    if (e.code === "Space" || e.key === "Enter") { e.preventDefault(); reveal(); }
    else if (e.key.toLowerCase() === "p" && current) speak(current.word.cz);
    else if (revealed && ["1", "2", "3", "4"].includes(e.key)) doRate(["again", "hard", "good", "easy"][+e.key - 1]);
  });
  // Neuer Tag, während die Seite offen ist
  setInterval(() => { const d = STATE.daily.date; rollDay(); if (d !== STATE.daily.date) renderLearn(); }, 60 * 1000);
}

// Wird vom Sync aufgerufen, wenn ein neuer Stand vom anderen Gerät kommt.
window.onStateReplaced = function () {
  applyI18n();
  syncControls();
  if (current && !allWords().some((w) => w.id === current.word.id)) current = null;
  if (current && cardState(current.word.id) && cardState(current.word.id).due > Date.now()) current = null;
  renderLearn(!!current);
  if (!$("#page-practice").classList.contains("active")) rerenderActive();
};

bindOnce();
init();
checkDailySentence();
initSync();
