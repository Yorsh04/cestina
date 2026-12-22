// Leichte deutsche Videos für den Kurs „Deutsch lernen“ (Beschreibung tschechisch/englisch).
// level: 1 = úplní začátečníci, 2 = začátečníci, 3 = mírně pokročilí
const YT_SEARCH = "https://www.youtube.com/results?search_query=";
const VIDEO_CHANNELS_DE = [
  { name: "Nicos Weg (DW)", url: "https://learngerman.dw.com/de/nicos-weg/c-36519789", level: 1, subs: true,
    cs: "Seriál Deutsche Welle pro začátečníky (A1–B1): Nico přijede do Německa. Zdarma, s titulky a cvičeními.",
    en: "Deutsche Welle series for beginners (A1–B1): Nico arrives in Germany. Free, with subtitles and exercises." },
  { name: "Easy German", url: "https://www.youtube.com/@EasyGerman/videos", level: 2, subs: true,
    cs: "Rozhovory s lidmi na ulici v Německu s německými a anglickými titulky. Skutečná hovorová němčina.",
    en: "Street interviews in Germany with German and English subtitles. Real everyday German." },
  { name: "Learn German with Anja", url: "https://www.youtube.com/@LearnGermanwithAnja/videos", level: 1, subs: true,
    cs: "Zábavné krátké lekce slovíček a gramatiky pro začátečníky.",
    en: "Fun short vocabulary and grammar lessons for beginners." },
  { name: "Deutsch mit Marija", url: YT_SEARCH + encodeURIComponent("Deutsch mit Marija"), level: 2, subs: true,
    cs: "Gramatika a slovní zásoba vysvětlená pomalu a jasně, většinou německy.",
    en: "Grammar and vocabulary explained slowly and clearly, mostly in German." },
  { name: "Slow German (Annik Rubens)", url: "https://slowgerman.com/", level: 2, subs: false,
    cs: "Podcast pomalou němčinou o životě v Německu, s přepisem textu.",
    en: "Podcast in slow German about life in Germany, with transcripts." },
  { name: "nachrichtenleicht", url: "https://www.nachrichtenleicht.de/", level: 2, subs: false,
    cs: "Zprávy z Německa v jednoduché němčině, ke čtení i poslechu (Deutschlandfunk).",
    en: "News from Germany in simple German, to read and listen to (Deutschlandfunk)." },
  { name: "Die Sendung mit der Maus", url: YT_SEARCH + encodeURIComponent("Die Sendung mit der Maus Sachgeschichten"), level: 2, subs: false,
    cs: "Kultovní dětský pořad: jednoduché, pomalé vysvětlování, jak věci fungují.",
    en: "Classic kids' show: simple, slow explanations of how things work." },
  { name: "logo! Kindernachrichten (ZDF)", url: YT_SEARCH + encodeURIComponent("logo! Kindernachrichten"), level: 3, subs: true,
    cs: "Zprávy pro děti: krátké, jasné a s obrázky.",
    en: "News for kids: short, clear and with pictures." },
];

const VIDEO_SEARCHES_DE = [
  { q: "Peppa Wutz deutsch", cs: "Prasátko Peppa německy (velmi jednoduché)", en: "Peppa Pig in German (very simple)" },
  { q: "German comprehensible input beginner", cs: "Comprehensible Input pro začátečníky", en: "Comprehensible input for beginners" },
  { q: "Easy German super easy", cs: "Easy German „Super Easy“ (pomalé rozhovory)", en: "Easy German \"Super Easy\" (slow interviews)" },
  { q: "Deutsch lernen A1 Dialoge", cs: "Krátké dialogy A1", en: "Short A1 dialogues" },
  { q: "Märchen für Kinder deutsch", cs: "Pohádky v němčině", en: "Fairy tales in German" },
];
