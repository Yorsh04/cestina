// Spaced Repetition (vereinfachtes SM-2, wie Anki).
const MIN = 60 * 1000, DAY = 24 * 60 * MIN;
const KNOWN_DAYS = 21; // ab diesem Intervall gilt ein Wort als "sicher"

function customWords() {
  return STATE.custom.filter((w) => (w.course || "cz") === courseId()).map((w) => (w.tg ? w : Object.assign(w, { tg: w.cz })));
}

function allWords() {
  return course().words.concat(customWords());
}

function cardState(id) {
  return STATE.cards[id];
}

function wordStatus(id) {
  const c = cardState(id);
  if (!c) return "new";
  return c.interval >= KNOWN_DAYS ? "known" : "learning";
}

// Ergebnis jeder Bewertung berechnen, ohne zu speichern (für die Vorschau auf den Knöpfen).
function preview(card, rating) {
  const c = card ? { ...card } : { reps: 0, interval: 0, ease: 2.5, due: 0, lapses: 0 };
  const now = Date.now();
  if (rating === "again") {
    c.lapses += c.reps > 0 ? 1 : 0;
    c.reps = 0;
    c.interval = 0;
    c.ease = Math.max(1.3, c.ease - 0.2);
    c.due = now + 1 * MIN;
  } else if (rating === "hard") {
    c.interval = c.reps === 0 ? 0 : Math.max(1, Math.round(c.interval * 1.2));
    c.ease = Math.max(1.3, c.ease - 0.15);
    c.due = c.interval === 0 ? now + 6 * MIN : endOfDayPlus(c.interval);
    if (c.interval > 0) c.reps++;
  } else if (rating === "good") {
    c.interval = c.reps === 0 ? 1 : c.reps === 1 ? 3 : Math.round(c.interval * c.ease);
    c.reps++;
    c.due = endOfDayPlus(c.interval);
  } else if (rating === "easy") {
    c.interval = c.reps === 0 ? 4 : Math.round(c.interval * c.ease * 1.3);
    c.ease += 0.15;
    c.reps++;
    c.due = endOfDayPlus(c.interval);
  }
  return c;
}

// Fällig ab Beginn des Tages in N Tagen (damit Karten morgens bereitliegen).
function endOfDayPlus(days) {
  const d = new Date();
  d.setHours(4, 0, 0, 0);
  d.setDate(d.getDate() + days);
  return d.getTime();
}

// Wie viele neue Wörter heute? Eigene Tageswahl, sonst der Standard aus den Einstellungen.
function dailyGoal() {
  const g = STATE.daily.goal;
  return typeof g === "number" ? g : STATE.settings.newPerDay + (STATE.daily.extraNew || 0);
}

function setDailyGoal(n) {
  STATE.daily.goal = Math.max(0, Math.min(200, Math.round(n)));
  STATE.daily.goalU = Date.now();
  STATE.settings.newPerDay = STATE.daily.goal; // gilt auch als Vorschlag für die nächsten Tage
  saveState();
}

// Schwierigstes Wort des Tages: "Nochmal" zählt 2, "Schwer" und falsche Übungen 1.
function addStruggle(id, n) {
  const today = todayStr();
  if (!STATE.struggle || STATE.struggle.date !== today) STATE.struggle = { date: today, n: {} };
  STATE.struggle.n[id] = (STATE.struggle.n[id] || 0) + n;
}

function struggleWord() {
  const s = STATE.struggle;
  if (!s || s.date !== todayStr()) return null;
  const words = allWords();
  let best = null, bestN = 0;
  for (const [id, n] of Object.entries(s.n || {})) {
    if (n > bestN) { const w = words.find((x) => x.id === id); if (w) { best = w; bestN = n; } }
  }
  return best ? { word: best, n: bestN } : null;
}

// Karteifächer (wie beim Leitner-Karteikasten), abgeleitet aus dem Wiederholungsabstand.
const BOXES = [
  { max: 1 }, { max: 3 }, { max: 8 }, { max: KNOWN_DAYS }, { max: Infinity },
];
function boxOf(card) {
  const iv = card.interval || 0;
  return BOXES.findIndex((b) => iv < b.max);
}
function boxCounts() {
  const counts = BOXES.map(() => 0);
  let fresh = 0;
  allWords().forEach((w) => { const c = cardState(w.id); if (c) counts[boxOf(c)]++; else fresh++; });
  return { counts, fresh };
}

function rate(id, rating) {
  const before = cardState(id);
  if (rating === "again") addStruggle(id, 2);
  else if (rating === "hard") addStruggle(id, 1);
  if (!before) STATE.daily.newDone++;
  STATE.cards[id] = { ...preview(before, rating), seen: true, u: Date.now() };
  STATE.daily.reviews++;
  markActiveToday();
  saveState();
}

function intervalLabel(card) {
  const ms = card.due - Date.now();
  if (card.interval < 1) return Math.max(1, Math.round(ms / MIN)) + " " + t("minutes");
  return t("days", card.interval);
}

function dueCards() {
  const now = Date.now();
  return allWords().filter((w) => {
    const c = cardState(w.id);
    return c && c.due <= now;
  }).sort((a, b) => cardState(a.id).due - cardState(b.id).due);
}

function newCardsAvailable() {
  const left = Math.max(0, dailyGoal() - STATE.daily.newDone);
  // Eigene Wörter zuerst, dann nach Häufigkeit
  const fresh = customWords().filter((w) => !cardState(w.id)).concat(course().words.filter((w) => !cardState(w.id)));
  const g = STATE.gifted || {};
  // Geschenke vom Partner kommen zuerst und zählen nicht gegen das Tagesziel
  const gifts = fresh.filter((w) => g[w.id]);
  return gifts.concat(fresh.filter((w) => !g[w.id]).slice(0, left));
}

// Lern-Lernkarten, die in den nächsten 20 Minuten fällig werden (z.B. nach "Nochmal")
function soonCards() {
  const soon = Date.now() + 20 * MIN;
  return allWords().filter((w) => {
    const c = cardState(w.id);
    return c && c.interval === 0 && c.due <= soon;
  }).sort((a, b) => cardState(a.id).due - cardState(b.id).due);
}

function nextCard(excludeId) {
  const due = dueCards().filter((w) => w.id !== excludeId);
  if (due.length) return due[0];
  const fresh = newCardsAvailable();
  if (fresh.length) return fresh[0];
  const soon = soonCards().filter((w) => w.id !== excludeId);
  if (soon.length) return soon[0];
  // Nur noch die gerade gesehene Karte übrig?
  const again = dueCards().concat(soonCards());
  return again.length ? again[0] : null;
}
