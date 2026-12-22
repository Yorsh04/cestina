// Speichert alles im localStorage des Browsers.
const STORAGE_KEY = "cestina-app-v1";

function todayStr(d = new Date()) {
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}

function defaultState() {
  return {
    settings: { lang: "de", course: "cz", newPerDay: 10, direction: "cz", listening: false, autoSpeak: true, voice: "", displayName: "", uiTheme: "outdoorDark" },
    cards: {},          // id -> { reps, interval, ease, due, lapses, seen }
    custom: [],         // eigene Wörter
    daily: { date: todayStr(), newDone: 0, extraNew: 0, reviews: 0 },
    activeDays: [],     // Tage, an denen gelernt wurde (für Streak)
    deleted: {},        // gelöschte eigene Wörter: id -> Zeitpunkt (für den Sync)
    settingsU: 0,       // Zeitpunkt der letzten Einstellungs-Änderung (für den Sync)
    resetAt: 0,         // Zeitpunkt des letzten Zurücksetzens (für den Sync)
    sentences: { unlocked: [], known: {}, lastDay: "" },   // Kurs Tschechisch
    sentencesDe: { unlocked: [], known: {}, lastDay: "" }, // Kurs Deutsch
    time: {},           // Lernzeit pro Tag und Gerät in Sekunden: { "2026-12-22": { gerät: 640 } }
    struggle: { date: "", n: {} }, // heutige Schwierigkeiten pro Wort
    gifted: {},         // Geschenk-Wörter vom Partner: id -> Datum (werden zuerst gelernt)
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const s = JSON.parse(raw);
    const d = defaultState();
    return {
      ...d, ...s,
      settings: { ...d.settings, ...(s.settings || {}) },
      daily: { ...d.daily, ...(s.daily || {}) },
      sentences: { ...d.sentences, ...(s.sentences || {}) },
      sentencesDe: { ...d.sentencesDe, ...(s.sentencesDe || {}) },
      time: s.time || {},
      struggle: s.struggle || d.struggle,
      gifted: s.gifted || {},
    };
  } catch (e) {
    console.error(e);
    return defaultState();
  }
}

let lastSettingsJson = null;

function syncedSettings(settings) {
  const { voice, theme, uiTheme, ...rest } = settings; // Stimme und Design sind pro Gerät verschieden
  return JSON.stringify(rest);
}

function saveState() {
  const sj = syncedSettings(STATE.settings);
  if (lastSettingsJson !== null && sj !== lastSettingsJson) STATE.settingsU = Date.now();
  lastSettingsJson = sj;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(STATE));
  if (typeof window.onStateSaved === "function") window.onStateSaved();
}

// Zwei Stände (z. B. Handy und PC) zusammenführen, ohne etwas zu verlieren.
function mergeStates(a, b) {
  const resetAt = Math.max(a.resetAt || 0, b.resetAt || 0);
  const cards = {};
  for (const src of [a.cards || {}, b.cards || {}]) {
    for (const [id, c] of Object.entries(src)) {
      if ((c.u || 0) < resetAt) continue;
      if (!cards[id] || (c.u || 0) > (cards[id].u || 0)) cards[id] = c;
    }
  }
  const deleted = { ...(a.deleted || {}) };
  for (const [id, ts] of Object.entries(b.deleted || {})) deleted[id] = Math.max(deleted[id] || 0, ts);
  const customMap = {};
  for (const w of (a.custom || []).concat(b.custom || [])) {
    if (deleted[w.id] && deleted[w.id] >= (w.u || 0)) continue;
    if (!customMap[w.id] || (w.u || 0) > (customMap[w.id].u || 0)) customMap[w.id] = w;
  }
  for (const id of Object.keys(deleted)) delete cards[id];
  let daily;
  const da = a.daily || {}, db = b.daily || {};
  if (da.date === db.date) {
    daily = {
      date: da.date,
      newDone: Math.max(da.newDone || 0, db.newDone || 0),
      extraNew: Math.max(da.extraNew || 0, db.extraNew || 0),
      reviews: Math.max(da.reviews || 0, db.reviews || 0),
    };
    const g = (db.goalU || 0) > (da.goalU || 0) ? db : da;
    if (typeof g.goal === "number") { daily.goal = g.goal; daily.goalU = g.goalU || 0; }
  } else daily = (da.date || "") > (db.date || "") ? da : db;
  const activeDays = Array.from(new Set((a.activeDays || []).concat(b.activeDays || [])))
    .filter((d) => resetAt === 0 || new Date(d + "T23:59:59").getTime() >= resetAt)
    .sort().slice(-400);
  const newer = (b.settingsU || 0) > (a.settingsU || 0) ? b : a;
  const settings = { ...a.settings, ...newer.settings, voice: a.settings.voice, uiTheme: a.settings.uiTheme }; // a = dieses Gerät
  const sentences = mergeSentences(a.sentences, b.sentences);
  const sentencesDe = mergeSentences(a.sentencesDe, b.sentencesDe);
  const time = { ...(a.time || {}) };
  for (const [d, devs] of Object.entries(b.time || {})) {
    const cur = { ...(time[d] || {}) };
    for (const [dev, sec] of Object.entries(devs || {})) cur[dev] = Math.max(cur[dev] || 0, sec);
    time[d] = cur;
  }
  const keepDays = Object.keys(time).sort().slice(-60);
  for (const d of Object.keys(time)) if (!keepDays.includes(d)) delete time[d];
  let struggle;
  const ga = a.struggle || {}, gb = b.struggle || {};
  if (ga.date === gb.date) {
    const n = { ...(ga.n || {}) };
    for (const [id, c] of Object.entries(gb.n || {})) n[id] = Math.max(n[id] || 0, c);
    struggle = { date: ga.date || "", n };
  } else struggle = (ga.date || "") > (gb.date || "") ? ga : gb;
  return {
    ...defaultState(),
    settings, cards, daily, activeDays, deleted, resetAt, sentences, sentencesDe, time, struggle,
    gifted: { ...(a.gifted || {}), ...(b.gifted || {}) },
    custom: Object.values(customMap).sort((x, y) => (x.u || 0) - (y.u || 0)),
    settingsU: Math.max(a.settingsU || 0, b.settingsU || 0),
  };
}

function mergeSentences(sa = {}, sb = {}) {
  sa = sa || {}; sb = sb || {};
  const unlocked = [];
  for (const id of (sa.unlocked || []).concat(sb.unlocked || [])) if (!unlocked.includes(id)) unlocked.push(id);
  unlocked.sort((x, y) => parseInt(x.slice(1), 10) - parseInt(y.slice(1), 10));
  const known = { ...(sa.known || {}) };
  for (const [id, ts] of Object.entries(sb.known || {})) known[id] = Math.max(known[id] || 0, ts);
  // "nicht mehr gekonnt" geht beim Sync nicht verloren, wenn es neuer ist: dafür unknownAt
  const unknownAt = { ...(sa.unknownAt || {}) };
  for (const [id, ts] of Object.entries(sb.unknownAt || {})) unknownAt[id] = Math.max(unknownAt[id] || 0, ts);
  for (const [id, ts] of Object.entries(unknownAt)) if (known[id] && known[id] <= ts) delete known[id];
  return { unlocked, known, unknownAt, lastDay: (sa.lastDay || "") > (sb.lastDay || "") ? sa.lastDay : (sb.lastDay || "") };
}

// Lernzeit: zählt nur, solange die App sichtbar ist und in der letzten Minute benutzt wurde.
let lastInteraction = Date.now();
let pendingSeconds = 0;
["pointerdown", "keydown", "touchstart", "scroll"].forEach((ev) => window.addEventListener(ev, () => { lastInteraction = Date.now(); }, { passive: true }));
setInterval(() => {
  if (document.visibilityState !== "visible" || Date.now() - lastInteraction > 60 * 1000) return;
  pendingSeconds += 10;
  if (pendingSeconds >= 60) flushTime();
}, 10 * 1000);

// Jedes Gerät zählt für sich, damit Handy + PC am selben Tag zusammengezählt werden.
const DEVICE_ID = localStorage.getItem("cestina-device") || ("d" + Math.random().toString(36).slice(2, 10));
localStorage.setItem("cestina-device", DEVICE_ID);

function flushTime() {
  if (!pendingSeconds) return;
  const d = todayStr();
  if (!STATE.time[d] || typeof STATE.time[d] !== "object") STATE.time[d] = {};
  STATE.time[d][DEVICE_ID] = (STATE.time[d][DEVICE_ID] || 0) + pendingSeconds;
  pendingSeconds = 0;
  saveState();
}
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") flushTime(); });

function secondsToday() {
  const devs = STATE.time[todayStr()] || {};
  return Object.values(devs).reduce((a, b) => a + b, 0) + pendingSeconds;
}

function rollDay() {
  const today = todayStr();
  if (STATE.daily.date !== today) {
    STATE.daily = { date: today, newDone: 0, extraNew: 0, reviews: 0 };
    saveState();
  }
}

function markActiveToday() {
  const today = todayStr();
  if (!STATE.activeDays.includes(today)) {
    STATE.activeDays.push(today);
    if (STATE.activeDays.length > 400) STATE.activeDays = STATE.activeDays.slice(-400);
  }
}

function streak() {
  const set = new Set(STATE.activeDays);
  const d = new Date();
  if (!set.has(todayStr(d))) d.setDate(d.getDate() - 1); // heute noch nicht gelernt: Serie zählt bis gestern
  let n = 0;
  while (set.has(todayStr(d))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

window.STATE = loadState();
