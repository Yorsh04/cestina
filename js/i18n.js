// Oberflächentexte. Die Sprache folgt dem DE/EN-Schalter.
const I18N = {
  de: {
    navLearn: "Lernen", navWords: "Wörter", navSettings: "Einstellungen",
    listenMode: "Hörmodus", dirCz: "Tschechisch → Deutsch", dirNative: "Deutsch → Tschechisch", dirMixed: "Gemischt",
    show: "Aufdecken", again: "Nochmal", hard: "Schwer", good: "Gut", easy: "Leicht",
    keysHint: "Tastatur: Leertaste = aufdecken, 1–4 = bewerten, P = vorlesen",
    doneTitle: "Geschafft für heute!", doneText: "Alle fälligen Karten sind erledigt. Komm morgen wieder.",
    moreNew: "10 weitere neue Wörter",
    addTitle: "Eigenes Wort hinzufügen", phCz: "Tschechisch", phNative: "Deutsch",
    tn: "Nomen", tv: "Verb", ta: "Adjektiv", td: "Adverb", tx: "Sonstiges", add: "Hinzufügen",
    phSearch: "Suchen …", fAll: "Alle", fNew: "Neu", fLearning: "In Arbeit", fKnown: "Sicher", fCustom: "Eigene",
    loadMore: "Mehr anzeigen",
    setTitle: "Lernen", newPerDay: "Neue Wörter pro Tag", autoSpeak: "Wort automatisch vorlesen",
    voice: "Stimme", testVoice: "Stimme testen",
    backupTitle: "Sicherung", backupText: "Zusätzliche Sicherung als Datei. Ohne Sync ist sie die einzige Kopie außerhalb dieses Browsers.",
    export: "Sicherung herunterladen", import: "Sicherung laden", reset: "Fortschritt zurücksetzen",
    statDue: "fällig", statNew: "neu heute", statKnown: "sicher", statSeen: "gelernt", statStreak: "Tage am Stück",
    rank: "Rang", isNew: "Neu", isLearning: "In Arbeit", isKnown: "Sicher", custom: "eigen",
    listCount: (n) => `${n} Wörter`, added: "Wort hinzugefügt", deleted: "Wort gelöscht", confirmDelete: "Dieses Wort löschen?",
    confirmReset: "Wirklich den gesamten Lernfortschritt löschen? Eigene Wörter bleiben erhalten.",
    resetDone: "Fortschritt zurückgesetzt", importDone: "Sicherung geladen", importFail: "Datei konnte nicht gelesen werden",
    noVoice: "Keine tschechische Stimme gefunden. In Windows: Einstellungen → Zeit und Sprache → Sprache → Tschechisch hinzufügen (mit Sprachausgabe). In Microsoft Edge sind tschechische Online-Stimmen meist schon dabei.",
    voiceOk: (n) => `Tschechische Stimme gefunden: ${n}`,
    listenPrompt: "Hör zu – was bedeutet das?", typeNames: { v: "Verb", n: "Nomen", a: "Adjektiv", d: "Adverb", x: "" },
    syncTitle: "Sync zwischen Geräten", signIn: "Mit Google anmelden", signOut: "Abmelden",
    sync_off: "Sync aus", sync_signedout: "Nicht angemeldet – Fortschritt nur auf diesem Gerät", sync_syncing: "Synchronisiere …",
    sync_ok: "Synchron", sync_offline: "Offline – wird nachgeholt", sync_error: "Sync-Fehler",
    syncNotConfigured: "Sync ist noch nicht eingerichtet (siehe SYNC-ANLEITUNG.md). Fortschritt bleibt auf diesem Gerät.",
    syncNeedsWeb: "Sync funktioniert nur, wenn du die App über ihre Webadresse öffnest, nicht als lokale Datei.",
    syncLoginFail: "Anmeldung fehlgeschlagen",
    newCard: "neu", minutes: "Min", days: (d) => d === 1 ? "1 Tag" : `${d} Tage`,
  },
  en: {
    navLearn: "Learn", navWords: "Words", navSettings: "Settings",
    listenMode: "Listening mode", dirCz: "Czech → English", dirNative: "English → Czech", dirMixed: "Mixed",
    show: "Reveal", again: "Again", hard: "Hard", good: "Good", easy: "Easy",
    keysHint: "Keyboard: Space = reveal, 1–4 = rate, P = play audio",
    doneTitle: "Done for today!", doneText: "All due cards are finished. Come back tomorrow.",
    moreNew: "10 more new words",
    addTitle: "Add your own word", phCz: "Czech", phNative: "English",
    tn: "Noun", tv: "Verb", ta: "Adjective", td: "Adverb", tx: "Other", add: "Add",
    phSearch: "Search …", fAll: "All", fNew: "New", fLearning: "Learning", fKnown: "Known", fCustom: "Own",
    loadMore: "Show more",
    setTitle: "Learning", newPerDay: "New words per day", autoSpeak: "Read word aloud automatically",
    voice: "Voice", testVoice: "Test voice",
    backupTitle: "Backup", backupText: "Extra backup as a file. Without sync it is the only copy outside this browser.",
    export: "Download backup", import: "Load backup", reset: "Reset progress",
    statDue: "due", statNew: "new today", statKnown: "known", statSeen: "studied", statStreak: "day streak",
    rank: "Rank", isNew: "New", isLearning: "Learning", isKnown: "Known", custom: "own",
    listCount: (n) => `${n} words`, added: "Word added", deleted: "Word deleted", confirmDelete: "Delete this word?",
    confirmReset: "Really delete all learning progress? Your own words are kept.",
    resetDone: "Progress reset", importDone: "Backup loaded", importFail: "Could not read the file",
    noVoice: "No Czech voice found. On Windows: Settings → Time & language → Language → add Czech (with speech). Microsoft Edge usually includes Czech online voices.",
    voiceOk: (n) => `Czech voice found: ${n}`,
    listenPrompt: "Listen – what does it mean?", typeNames: { v: "verb", n: "noun", a: "adjective", d: "adverb", x: "" },
    syncTitle: "Sync between devices", signIn: "Sign in with Google", signOut: "Sign out",
    sync_off: "Sync off", sync_signedout: "Not signed in – progress stays on this device", sync_syncing: "Syncing …",
    sync_ok: "In sync", sync_offline: "Offline – will catch up", sync_error: "Sync error",
    syncNotConfigured: "Sync isn't set up yet (see SYNC-ANLEITUNG.md). Progress stays on this device.",
    syncNeedsWeb: "Sync only works when you open the app via its web address, not as a local file.",
    syncLoginFail: "Sign-in failed",
    newCard: "new", minutes: "min", days: (d) => d === 1 ? "1 day" : `${d} days`,
  },
};

function t(key, ...args) {
  const lang = (window.STATE && STATE.settings.lang) || "de";
  const v = I18N[lang][key];
  return typeof v === "function" ? v(...args) : v ?? key;
}

function applyI18n() {
  document.querySelectorAll("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
  document.querySelectorAll("[data-i18n-ph]").forEach((el) => (el.placeholder = t(el.dataset.i18nPh)));
  document.querySelectorAll("[data-i18n-title]").forEach((el) => (el.title = t(el.dataset.i18nTitle)));
  document.documentElement.lang = STATE.settings.lang;
}
