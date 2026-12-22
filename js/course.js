// Zwei Kurse in einer App: "cz" = Tschechisch lernen (Oberfläche DE/EN), "de" = Deutsch lernen (Oberfläche CS/EN).
WORDS.forEach((w) => { w.tg = w.cz; });

const COURSES = {
  cz: {
    id: "cz", brand: "Čeština", flag: "🇨🇿", natives: ["de", "en"],
    words: WORDS, sentences: SENTENCES, grammar: GRAMMAR, videos: VIDEO_CHANNELS, searches: VIDEO_SEARCHES,
    speechLang: "cs-CZ", voicePrefix: "cs", keys: "áčďéěíňóřšťúůýž", testPhrase: "Dobrý den, jak se máš?",
    sentKey: "sentences",
  },
  de: {
    id: "de", brand: "Deutsch", flag: "🇩🇪", natives: ["cs", "en"],
    words: WORDS_DE, sentences: SENTENCES_DE, grammar: GRAMMAR_DE, videos: VIDEO_CHANNELS_DE, searches: VIDEO_SEARCHES_DE,
    speechLang: "de-DE", voicePrefix: "de", keys: "äöüßÄÖÜ", testPhrase: "Guten Tag, wie geht es dir?",
    sentKey: "sentencesDe",
  },
};

function courseId() { return (window.STATE && STATE.settings.course) || "cz"; }
function course() { return COURSES[courseId()] || COURSES.cz; }
