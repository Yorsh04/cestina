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
// Vier Bereiche in der Leiste unten, darin Unterseiten
const SECTIONS = [
  { id: "learn", pages: [["learn", "subCards"], ["practice", "navPractice"]] },
  { id: "read", pages: [["read", "subStories"], ["sentences", "navSentences"]] },
  { id: "gift", pages: [["giftSend", "giftNavSend"], ["giftGet", "giftNavGet"], ["giftArchive", "giftNavArchive"]] },
  { id: "explore", pages: [["videos", "navVideos"], ["grammar", "navGrammar"], ["words", "navWords"]] },
  { id: "progress", pages: [["progress", "navProgress"]] },
];
const lastSub = {};
let curPage = "learn";

function renderSubNav() {
  const sec = SECTIONS.find((s) => s.pages.some((p) => p[0] === curPage));
  $$("#bottomNav button").forEach((b) => b.classList.toggle("active", !!sec && b.dataset.sec === sec.id));
  const nav = $("#subNav");
  nav.replaceChildren();
  nav.classList.toggle("hidden", !sec || sec.pages.length < 2);
  if (!sec) return;
  sec.pages.forEach(([pg, key]) => {
    const b = el("button", pg === curPage ? "active" : null, t(key));
    b.addEventListener("click", () => showPage(pg));
    nav.append(b);
  });
}

function showPage(name) {
  curPage = name;
  const sec = SECTIONS.find((s) => s.pages.some((p) => p[0] === name));
  if (sec) lastSub[sec.id] = name;
  $$(".page").forEach((p) => p.classList.toggle("active", p.id === "page-" + name));
  renderSubNav();
  $("#settingsBtn").classList.toggle("active", name === "settings");
  if (name === "words") { renderWordsPage(); loadVoiceClips(); }
  else if (VOX.rec && VOX.rec.mr && VOX.rec.mr.state === "recording") VOX.rec.mr.stop();
  if (name === "learn") renderLearn();
  if (name === "practice") renderPractice();
  if (name === "sentences") renderSentences();
  if (name === "read") renderRead();
  if (name.startsWith("gift")) renderGiftPage(name);
  if (name !== "read") hideWordPop();
  if (name === "videos") renderVideos();
  if (name === "grammar") renderGrammar();
  if (name === "progress") renderProgress();
  if (name === "settings") renderPushPanel();
  if (name !== "progress") stopCompare();
  window.scrollTo(0, 0);
}

function setLang(lang) {
  STATE.settings.lang = lang;
  saveState();
  renderLangSwitch();
  applyI18n();
  renderLearn(true);
  rerenderActive();
  renderVoiceNote();
  setSyncStatus(SYNC.status);
  renderPushPanel();
  refreshPush();
}

function rerenderActive() {
  renderSubNav();
  const active = document.querySelector(".page.active").id.replace("page-", "");
  if (active === "words") renderWordsPage();
  if (active === "practice") renderExercise();
  if (active === "sentences") renderSentences();
  if (active === "videos") renderVideos();
  if (active === "grammar") renderGrammar();
  if (active === "progress") renderProgress();
}

/* ---------- Lernen ---------- */
function renderStats() {
  const box = $("#stats");
  box.replaceChildren();
  const words = allWords();
  const seen = words.filter((w) => cardState(w.id)).length;
  const items = [
    [dueCards().length, t("statDue")],
    [STATE.daily.newDone + " / " + dailyGoal(), t("statNew") + " ✎", "goal"],
    [seen + " / " + words.length, t("statSeen")],
  ];
  // Streak steht oben in der Kopfzeile
  const chip = $("#streakChip");
  chip.textContent = "🔥 " + streak();
  chip.title = t("statStreak");
  items.forEach(([v, l, kind]) => {
    const s = el(kind ? "button" : "div", "stat" + (kind ? " stat-goal" : ""));
    s.append(el("b", null, String(v)), el("span", null, l));
    if (kind) {
      const g = dailyGoal(), d = STATE.daily.newDone;
      const tr = el("i", "stat-track");
      const f = el("i", "stat-fill");
      f.style.width = (g ? Math.min(100, (d / g) * 100) : 100) + "%";
      tr.append(f);
      s.append(tr);
      s.title = t("goalTitle");
      s.addEventListener("click", () => $("#goalModal").classList.remove("hidden"));
    }
    box.append(s);
  });
  const pct = Math.round((seen / words.length) * 100);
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
  renderGoal();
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
  if (STATE.gifted && STATE.gifted[w.id]) meta.append(el("span", "badge gift", "🎁"));
  if (w.custom) meta.append(el("span", "badge", t("custom")));
  if (voiceClip(w.tg)) meta.append(el("span", "badge", "🎙 " + partner().name));
  const tn = t("typeNames")[w.type];
  if (tn) meta.append(el("span", "badge", tn));

  const front = $("#cardFront");
  const back = $("#cardBack");
  front.replaceChildren();
  back.replaceChildren();

  if (listening) {
    const b = el("button", "listen-big", "🔊");
    b.addEventListener("click", () => speak(w.tg));
    front.append(b, el("div", "prompt", t("listenPrompt")));
  } else if (current.front === "cz") {
    front.append(el("div", "word cz", w.tg));
  } else {
    front.append(el("div", "word", nativeOf(w)));
  }

  if (listening || current.front === "native") back.append(el("div", "word cz", w.tg));
  if (listening || current.front === "cz") back.append(el("div", "word native", nativeOf(w)));

  if (revealed) back.append(pronounceWidget(w.tg));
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
    setTimeout(() => speak(w.tg), 150);
  }
}

function reveal() {
  if (!current || revealed) return;
  revealed = true;
  renderLearn(true);
  if (current.front === "native" && STATE.settings.autoSpeak) speak(current.word.tg);
}

function doRate(r) {
  if (!current || !revealed) return;
  lastId = current.word.id;
  rate(current.word.id, r);
  current = null;
  renderLearn();
}

/* ---------- Tagesziel: neue Wörter heute ---------- */
const GOAL_CHIPS = [0, 5, 10, 15, 20, 30];
document.addEventListener("click", (e) => { if (e.target.id === "goalModal") e.target.classList.add("hidden"); });

function renderGoal() {
  const box = $("#goalBox");
  box.replaceChildren();
  const goal = dailyGoal();
  const done = STATE.daily.newDone;
  const head = el("div", "goal-head");
  head.append(el("b", null, t("goalTitle")));
  const step = el("div", "goal-step");
  const minus = el("button", "icon", "−");
  const num = el("span", "goal-num", String(goal));
  const plus = el("button", "icon", "+");
  minus.setAttribute("aria-label", "-1");
  plus.setAttribute("aria-label", "+1");
  minus.addEventListener("click", () => { setDailyGoal(goal - 1); renderLearn(true); });
  plus.addEventListener("click", () => { setDailyGoal(goal + 1); renderLearn(true); });
  step.append(minus, num, plus);
  head.append(step);
  const chips = el("div", "goal-chips");
  GOAL_CHIPS.forEach((n) => {
    const c = el("button", "goal-chip" + (n === goal ? " active" : ""), String(n));
    c.addEventListener("click", () => { setDailyGoal(n); renderLearn(true); });
    chips.append(c);
  });
  const track = el("div", "goal-track");
  const fill = el("div", "goal-fill");
  fill.style.width = (goal ? Math.min(100, (done / goal) * 100) : 100) + "%";
  track.append(fill);
  const left = Math.max(0, goal - done);
  const mins = Math.max(1, Math.round(left * 1.5 + dueCards().length * 0.25));
  const info = el("div", "goal-info", goal && done >= goal ? t("goalDone") + " · " + t("goalProgress", done, goal) : t("goalProgress", done, goal) + " · " + t("goalMinutes", mins));
  const close = el("button", "primary goal-close", t("goalOk"));
  close.addEventListener("click", () => $("#goalModal").classList.add("hidden"));
  box.append(head, chips, track, info, close);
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
    return [w.tg, w.de, w.en, w.cs].some((s) => s && s.toLowerCase().includes(q));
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
    const czTd = el("td", "cz", w.tg);
    if (voiceClip(w.tg)) czTd.append(el("div", "voice-chip", "🎙 " + partner().name));
    tr.append(
      el("td", "rank", w.custom ? "★" : String(w.rank)),
      czTd,
      el("td", null, nativeOf(w)),
      el("td", "wtype", t("typeNames")[w.type] || ""),
    );
    const stTd = el("td");
    stTd.append(el("span", "status " + st, t(st === "new" ? "isNew" : st === "known" ? "isKnown" : "isLearning")));
    tr.append(stTd);
    const act = el("td", "actions");
    const sp = el("button", "icon", "🔊");
    sp.title = "Anhören";
    sp.addEventListener("click", () => speak(w.tg));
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
  const lang = STATE.settings.lang;
  const item = { id: "c" + Date.now(), rank: null, course: courseId(), tg: cz, type: f.type.value, custom: true, u: Date.now() };
  if (courseId() === "cz") item.cz = cz;
  item[lang] = f.native.value.trim();
  STATE.custom.push(item);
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
  const add = (value, label) => { const o = el("option", null, label); o.value = value; sel.append(o); };
  const builtIn = courseId() === "de" && typeof AUDIO_DE !== "undefined";
  if (builtIn) add(THORSTEN, "Thorsten");
  czVoices.forEach((v) => add(v.name, v.name));
  const v = pickVoice();
  const th = thorstenOn();
  if (th) sel.value = THORSTEN; else if (v) sel.value = v.name;
  sel.disabled = !builtIn && !czVoices.length;
  $("#voiceNote").textContent = th ? t("voiceThorsten") : v ? t("voiceOk", v.name) : t("noVoice");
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
  $("#autoSpeak").checked = STATE.settings.autoSpeak;
  $("#courseSelect").value = courseId();
  $("#themeSelect").value = STATE.settings.uiTheme || "outdoorDark";
  applyTheme();
  $("#displayName").value = STATE.settings.displayName || "";
  renderLangSwitch();
}

function applyTheme() {
  const th = STATE.settings.uiTheme || "outdoorDark";
  document.documentElement.dataset.theme = th;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = { dark: "#1b1f29", classic: "#11457e", olive: "#F8F3EA", outdoor: "#F4F5F1", outdoorDark: "#191B18" }[th] || "#191B18";
}

// Sprachschalter: im Tschechisch-Kurs DE/EN, im Deutsch-Kurs CS/EN
function renderLangSwitch() {
  const box = $(".lang-switch");
  box.replaceChildren();
  course().natives.forEach((l) => {
    const b = el("button", l === STATE.settings.lang ? "active" : null, l.toUpperCase());
    b.dataset.lang = l;
    b.addEventListener("click", () => setLang(l));
    box.append(b);
  });
  $(".brand-name").textContent = course().brand;
  $(".flag").className = "flag flag-" + courseId();
  setAppIdentity(courseId());
  // Adresse passend halten, damit „Zum Home-Bildschirm“ und geteilte Links den richtigen Kurs öffnen
  if (!IS_APP && location.protocol.startsWith("http")) {
    const u = new URL(location.href);
    if (courseId() === "de") u.searchParams.set("kurs", "de"); else u.searchParams.delete("kurs");
    if (u.href !== location.href) history.replaceState(null, "", u);
  }
  document.title = courseId() === "de" ? "Deutsch – učíme se německy" : "Čeština – Tschechisch lernen";
}

function setCourse(id) {
  if (!COURSES[id] || id === courseId()) return;
  STATE.settings.course = id;
  if (!course().natives.includes(STATE.settings.lang)) STATE.settings.lang = course().natives[0];
  saveState();
  loadVoices();
  loadAudioDe();
  ex = null; sentPractice = null; current = null;
  init();
  rerenderActive();
  checkDailySentence();
  refreshPush();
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
  $$("#bottomNav button").forEach((b) => b.addEventListener("click", () => {
    const sec = SECTIONS.find((x) => x.id === b.dataset.sec);
    showPage(lastSub[sec.id] || sec.pages[0][0]);
  }));
  renderSubNav();
  $("#pushToggle").addEventListener("change", onPushToggle);
  $("#giftModal").addEventListener("click", (e) => { if (e.target.id === "giftModal") e.target.classList.add("hidden"); });
  $("#wifiToggle").addEventListener("change", (e) => {
    localStorage.setItem(WIFI_KEY, e.target.checked ? "1" : "0");
    applyNetPolicy();
    if (!syncPaused() && SYNC.user) schedulePush(0);
    renderSyncPanel();
  });
  $("#showBtn").addEventListener("click", reveal);
  $("#card").addEventListener("click", (e) => { if (!e.target.closest("button")) reveal(); });
  $$("#rateRow button").forEach((b) => b.addEventListener("click", () => doRate(b.dataset.rate)));
  $("#speakBtn").addEventListener("click", () => current && speak(current.word.tg));
  $("#moreBtn").addEventListener("click", () => { setDailyGoal(dailyGoal() + 10); renderLearn(); });

  $("#listenToggle").addEventListener("change", (e) => {
    STATE.settings.listening = e.target.checked; saveState(); syncControls();
    if (current && !revealed) { current.front = chooseFront(); renderLearn(true); if (STATE.settings.listening) speak(current.word.tg); }
  });
  $("#directionSelect").addEventListener("change", (e) => {
    STATE.settings.direction = e.target.value; saveState();
    if (current && !revealed) { current.front = chooseFront(); renderLearn(true); }
  });

  $("#addForm").addEventListener("submit", addCustom);
  $("#courseSelect").addEventListener("change", (e) => setCourse(e.target.value));
  $("#themeSelect").addEventListener("change", (e) => { STATE.settings.uiTheme = e.target.value; saveState(); applyTheme(); });
  $("#displayName").addEventListener("change", (e) => { STATE.settings.displayName = e.target.value.trim().slice(0, 30); saveState(); });
  $("#search").addEventListener("input", () => renderList(true));
  $("#filter").addEventListener("change", () => renderList(true));
  $("#otherSearch").addEventListener("input", () => renderOtherList(true));
  $("#otherMore").addEventListener("click", () => { otherShown += PAGE; renderOtherList(false); });
  $("#loadMore").addEventListener("click", () => renderList(false));

  $("#autoSpeak").addEventListener("change", (e) => { STATE.settings.autoSpeak = e.target.checked; saveState(); });
  $("#voiceSelect").addEventListener("change", (e) => {
    if (courseId() === "de") localStorage.setItem(VOICE_DE_KEY, e.target.value);
    else { STATE.settings.voice = e.target.value; saveState(); }
    renderVoiceNote();
    loadAudioDe();
  });
  $("#testVoice").addEventListener("click", () => speak(course().testPhrase));
  $("#exportBtn").addEventListener("click", exportBackup);
  $("#importFile").addEventListener("change", (e) => e.target.files[0] && importBackup(e.target.files[0]));
  $("#resetBtn").addEventListener("click", resetProgress);
  $("#signInBtn").addEventListener("click", signIn);
  $("#signOutBtn").addEventListener("click", signOut);
  $("#syncBadge").addEventListener("click", () => showPage("settings"));
  $("#settingsBtn").addEventListener("click", () => showPage("settings"));
  $("#dailyClose").addEventListener("click", () => $("#dailyModal").classList.add("hidden"));
  $("#dailyModal").addEventListener("click", (e) => { if (e.target.id === "dailyModal") $("#dailyModal").classList.add("hidden"); });
  $("#unlockBtn").addEventListener("click", () => { const n = unlockNextSentence(); saveState(); renderSentences(); if (n) speak(n.tg); });
  $("#sentPracticeBtn").addEventListener("click", startSentPractice);
  $("#videoLevel").addEventListener("change", renderVideos);

  document.addEventListener("keydown", (e) => {
    if (!$("#page-learn").classList.contains("active")) return;
    if (!$("#dailyModal").classList.contains("hidden")) return;
    if (["INPUT", "SELECT", "TEXTAREA"].includes(document.activeElement.tagName)) return;
    if (e.code === "Space" || e.key === "Enter") { e.preventDefault(); reveal(); }
    else if (e.key.toLowerCase() === "p" && current) speak(current.word.tg);
    else if (revealed && ["1", "2", "3", "4"].includes(e.key)) doRate(["again", "hard", "good", "easy"][+e.key - 1]);
  });
  // Vergleich: eigene Lernzeit live nachziehen
  setInterval(() => { if ($("#page-progress").classList.contains("active")) renderCompare(); }, 30 * 1000);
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
  loadVoiceClips();
};

bindOnce();
// Link mit ?kurs=de öffnet direkt den Deutsch-Kurs (z. B. für die Partnerin), ?kurs=cz den Tschechisch-Kurs
{
  const k = LINK_KURS;
  if (k && k !== courseId()) {
    STATE.settings.course = k;
    STATE.settings.lang = COURSES[k].natives[0];
    saveState();
    loadVoices();
  }
}
init();
checkDailySentence();
initSync();

// Offline-Modus: App-Dateien auf dem Gerät speichern
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch((e) => console.warn("Service Worker", e)));
}

// Eingebaute deutsche Stimme vorab laden
window.addEventListener("load", () => loadAudioDe());
// Aufnahmen vom Gerät laden (geht auch offline)
loadVoiceClips();
