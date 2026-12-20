// Spaced Repetition (vereinfachtes SM-2, wie Anki).
const MIN = 60 * 1000, DAY = 24 * 60 * MIN;
const KNOWN_DAYS = 21; // ab diesem Intervall gilt ein Wort als "sicher"

function allWords() {
  return WORDS.concat(STATE.custom);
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

function rate(id, rating) {
  const before = cardState(id);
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
  const limit = STATE.settings.newPerDay + STATE.daily.extraNew;
  const left = Math.max(0, limit - STATE.daily.newDone);
  // Eigene Wörter zuerst, dann nach Häufigkeit
  const fresh = STATE.custom.filter((w) => !cardState(w.id)).concat(WORDS.filter((w) => !cardState(w.id)));
  return fresh.slice(0, left);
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
