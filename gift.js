// „Für dich“: einmal am Tag ein Wort oder einen Satz an den Partner verschicken.
// Firestore: gifts/{absenderUid}_{datum}. Morgen-Geschenke sind erst ab dem Tag sichtbar (Regeln, siehe FUER-DICH-ANLEITUNG.md).
// Sprachaufnahmen ohne ♥ entfernt der tägliche GitHub-Ablauf nach 30 Tagen, der Text bleibt.

const GIFT_TXT = {
  de: {
    secGift: "Für dich", giftNavSend: "Verschicken", giftNavGet: "Erhalten", giftNavArchive: "Archiv",
    giftSignIn: "Melde dich in den Einstellungen mit Google an, um „Für dich“ zu nutzen.",
    giftPaused: "Mobile Daten: „Für dich“ wird im WLAN aktualisiert.",
    giftPickTitle: "Wer ist dein Partner?", giftPickNote: "Wähle die Person aus, der du Geschenke schicken möchtest. Ihr müsst euch gegenseitig auswählen.",
    giftPickNone: "Noch niemand gefunden. Dein Partner muss sich einmal in der App anmelden.", giftChange: "Partner ändern",
    giftFor: (n) => `Geschenk für ${n}`, giftPerDay: "1 pro Tag", giftWhen: "Für wann?", giftToday: "Heute", giftTomorrow: "Morgen",
    giftSent: "✓ verschickt", giftOpenedMark: "✓ geöffnet", giftEditable: (n) => `Du kannst es noch ändern, bis ${n} es öffnet.`,
    giftWhat: "Was?", giftWord: "Wort", giftSentence: "Satz",
    giftNewWord: (n) => `✓ Neu für ${n} – kommt als Lernkarte`, giftExists: (n, r) => `★ Schon in der Liste von ${n} (Rang ${r}) – wird vorgezogen und mit 🎁 markiert`,
    giftSentNote: (n) => `Sätze kommen nicht in die Lernkarten, sondern ins Archiv von ${n}.`,
    giftRec: "Aussprache aufnehmen", giftRecHint: "optional · bis 10 Sekunden", giftRecStop: "Aufnahme läuft … tippen zum Beenden",
    giftRecDone: "Aufnahme bereit", giftRecNo: "Mikrofon nicht verfügbar",
    giftPackToday: "🎁 Für heute einpacken", giftPackTomorrow: "🎁 Für morgen einpacken", giftSave: "Änderung speichern", giftWithdraw: "Zurücknehmen",
    giftDone: "Eingepackt! 🎁", giftAlreadyOpened: (n) => `${n} hat es schon geöffnet.`, giftThanks: "♥ Danke bekommen",
    giftFrom: (n) => `Geschenk von ${n}`, giftTapOpen: "Tippen zum Öffnen", giftOpen: "Öffnen",
    giftAddedCard: "✓ In deine Lernkarten gelegt", giftInArchive: "✓ Im Archiv gespeichert", giftSayThanks: "♥ Danke", giftLearn: "Lernen", giftClose: "Schließen",
    giftNothing: "Heute ist noch nichts angekommen.", giftVoice: (n) => `${n}s Stimme`, giftFromYou: "von dir", giftFromN: (n) => `von ${n}`,
    giftAll: "Alle", giftWords: "Wörter", giftSentences: "Sätze", giftAudioGone: "Aufnahme abgelaufen",
    giftKeepHint: "♥ behält die Sprachaufnahme dauerhaft. Ohne ♥ wird sie nach 30 Tagen gelöscht, der Text bleibt.",
    giftCount: (k) => `${k} Geschenke`, giftBetween: (n) => `Zwischen ${n} und dir`, giftError: "Das hat nicht geklappt. Versuch es bitte noch einmal.",
    giftRules: "Firestore-Regeln für „gifts“ fehlen noch (siehe FUER-DICH-ANLEITUNG.md).",
    lang_cs: "Tschechisch", lang_de: "Deutsch", lang_en: "Englisch",
  },
  en: {
    secGift: "For you", giftNavSend: "Send", giftNavGet: "Received", giftNavArchive: "Archive",
    giftSignIn: "Sign in with Google in the settings to use “For you”.",
    giftPaused: "Mobile data: “For you” updates on Wi-Fi.",
    giftPickTitle: "Who is your partner?", giftPickNote: "Choose the person you want to send gifts to. You both need to choose each other.",
    giftPickNone: "Nobody found yet. Your partner has to sign in to the app once.", giftChange: "Change partner",
    giftFor: (n) => `Gift for ${n}`, giftPerDay: "1 per day", giftWhen: "For when?", giftToday: "Today", giftTomorrow: "Tomorrow",
    giftSent: "✓ sent", giftOpenedMark: "✓ opened", giftEditable: (n) => `You can still change it until ${n} opens it.`,
    giftWhat: "What?", giftWord: "Word", giftSentence: "Sentence",
    giftNewWord: (n) => `✓ New for ${n} – becomes a flashcard`, giftExists: (n, r) => `★ Already in ${n}'s list (rank ${r}) – moved to the front and marked with 🎁`,
    giftSentNote: (n) => `Sentences don't go into the flashcards but into ${n}'s archive.`,
    giftRec: "Record pronunciation", giftRecHint: "optional · up to 10 seconds", giftRecStop: "Recording … tap to stop",
    giftRecDone: "Recording ready", giftRecNo: "Microphone not available",
    giftPackToday: "🎁 Wrap for today", giftPackTomorrow: "🎁 Wrap for tomorrow", giftSave: "Save changes", giftWithdraw: "Take back",
    giftDone: "Wrapped! 🎁", giftAlreadyOpened: (n) => `${n} has already opened it.`, giftThanks: "♥ Got a thank-you",
    giftFrom: (n) => `Gift from ${n}`, giftTapOpen: "Tap to open", giftOpen: "Open",
    giftAddedCard: "✓ Added to your flashcards", giftInArchive: "✓ Saved in your archive", giftSayThanks: "♥ Thanks", giftLearn: "Learn", giftClose: "Close",
    giftNothing: "Nothing has arrived today yet.", giftVoice: (n) => `${n}'s voice`, giftFromYou: "from you", giftFromN: (n) => `from ${n}`,
    giftAll: "All", giftWords: "Words", giftSentences: "Sentences", giftAudioGone: "Recording expired",
    giftKeepHint: "♥ keeps the voice recording forever. Without ♥ it is deleted after 30 days, the text stays.",
    giftCount: (k) => `${k} gifts`, giftBetween: (n) => `Between ${n} and you`, giftError: "That did not work. Please try again.",
    giftRules: "Firestore rules for “gifts” are missing (see FUER-DICH-ANLEITUNG.md).",
    lang_cs: "Czech", lang_de: "German", lang_en: "English",
  },
  cs: {
    secGift: "Pro tebe", giftNavSend: "Poslat", giftNavGet: "Přijaté", giftNavArchive: "Archiv",
    giftSignIn: "Pro „Pro tebe“ se přihlas v nastavení přes Google.",
    giftPaused: "Mobilní data: „Pro tebe“ se aktualizuje na Wi-Fi.",
    giftPickTitle: "Kdo je tvůj partner?", giftPickNote: "Vyber osobu, které chceš posílat dárky. Musíte si vybrat navzájem.",
    giftPickNone: "Zatím nikdo. Partner se musí jednou přihlásit do aplikace.", giftChange: "Změnit partnera",
    giftFor: (n) => `Dárek pro ${n}`, giftPerDay: "1 denně", giftWhen: "Na kdy?", giftToday: "Dnes", giftTomorrow: "Zítra",
    giftSent: "✓ posláno", giftOpenedMark: "✓ otevřeno", giftEditable: (n) => `Můžeš ho ještě změnit, dokud ho ${n} neotevře.`,
    giftWhat: "Co?", giftWord: "Slovo", giftSentence: "Věta",
    giftNewWord: (n) => `✓ Nové pro ${n} – přidá se jako kartička`, giftExists: (n, r) => `★ Už je v seznamu (${n}, pořadí ${r}) – posune se dopředu a dostane 🎁`,
    giftSentNote: (n) => `Věty nejdou do kartiček, ale do archivu (${n}).`,
    giftRec: "Nahrát výslovnost", giftRecHint: "nepovinné · do 10 sekund", giftRecStop: "Nahrávám … klepni pro konec",
    giftRecDone: "Nahrávka připravena", giftRecNo: "Mikrofon není k dispozici",
    giftPackToday: "🎁 Zabalit na dnes", giftPackTomorrow: "🎁 Zabalit na zítra", giftSave: "Uložit změny", giftWithdraw: "Vzít zpět",
    giftDone: "Zabaleno! 🎁", giftAlreadyOpened: (n) => `${n} už ho otevřel(a).`, giftThanks: "♥ Dostal(a) jsi poděkování",
    giftFrom: (n) => `Dárek od: ${n}`, giftTapOpen: "Klepni a otevři", giftOpen: "Otevřít",
    giftAddedCard: "✓ Přidáno do tvých kartiček", giftInArchive: "✓ Uloženo v archivu", giftSayThanks: "♥ Děkuju", giftLearn: "Učit se", giftClose: "Zavřít",
    giftNothing: "Dnes zatím nic nepřišlo.", giftVoice: (n) => `Hlas: ${n}`, giftFromYou: "od tebe", giftFromN: (n) => `od: ${n}`,
    giftAll: "Vše", giftWords: "Slova", giftSentences: "Věty", giftAudioGone: "Nahrávka vypršela",
    giftKeepHint: "♥ nahrávku natrvalo uchová. Bez ♥ se po 30 dnech smaže, text zůstane.",
    giftCount: (k) => `Dárků: ${k}`, giftBetween: (n) => `Mezi tebou a ${n}`, giftError: "Nepovedlo se. Zkus to prosím znovu.",
    giftRules: "Chybí pravidla Firestore pro „gifts“.",
    lang_cs: "čeština", lang_de: "němčina", lang_en: "angličtina",
  },
};
for (const l of Object.keys(GIFT_TXT)) if (I18N[l]) Object.assign(I18N[l], GIFT_TXT[l]);
if (typeof I18N_EN_DE === "object") { /* englische Oberfläche im Deutschkurs nutzt dieselben Texte */ }

const GIFT = { sent: [], received: [], inbox: [], people: null, loaded: false, error: null, form: null, rec: null };
const COURSE_TARGET = { cz: "cs", de: "de" };      // Zielsprache eines Kurses
const COURSE_NATIVE = { cz: "de", de: "cs" };      // Muttersprache im Kurs (für Übersetzungen)

function giftReady() { return SYNC.user && SYNC.api && !syncPaused(); }
function partner() { const s = STATE.settings; return s.partnerUid ? { uid: s.partnerUid, name: s.partnerName || "?", course: s.partnerCourse || "de" } : null; }
function giftId(from, date) { return from + "_" + date; }
function dateOffset(days) { const d = new Date(); d.setDate(d.getDate() + days); return todayStr(d); }
function dateLabel(date) {
  if (date === todayStr()) return t("giftToday");
  const [y, m, d] = date.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(STATE.settings.lang === "cs" ? "cs-CZ" : STATE.settings.lang === "en" ? "en-GB" : "de-DE", { weekday: "short", day: "numeric", month: "numeric" });
}
function giftErr(e) {
  console.error("Für dich", e);
  GIFT.error = e && e.code === "permission-denied" ? "giftRules" : "giftError";
}

/* ---------- Laden ---------- */
async function loadGifts() {
  if (!giftReady()) return;
  const { fsMod, db } = SYNC.api;
  const me = SYNC.user.uid;
  GIFT.error = null;
  try {
    const col = fsMod.collection(db, "gifts");
    const [sent, rec] = await Promise.all([
      fsMod.getDocs(fsMod.query(col, fsMod.where("from", "==", me))),
      fsMod.getDocs(fsMod.query(col, fsMod.where("to", "==", me), fsMod.where("opened", "==", true))),
    ]);
    GIFT.sent = sent.docs.map((d) => ({ id: d.id, ...d.data() }));
    GIFT.received = rec.docs.map((d) => ({ id: d.id, ...d.data() }));
    // Noch ungeöffnete Geschenke der letzten 7 Tage vom Partner
    const p = partner();
    GIFT.inbox = [];
    if (p) {
      const snaps = await Promise.all([0, 1, 2, 3, 4, 5, 6].map((i) => fsMod.getDoc(fsMod.doc(db, "gifts", giftId(p.uid, dateOffset(-i))))));
      GIFT.inbox = snaps.filter((s) => s.exists()).map((s) => ({ id: s.id, ...s.data() })).filter((g) => g.to === me && !g.opened);
    }
  } catch (e) { giftErr(e); }
  GIFT.loaded = true;
  updateGiftUi();
}

function updateGiftUi() {
  const dot = $("#giftDot");
  if (dot) dot.classList.toggle("hidden", !GIFT.inbox.length);
  renderGiftBanner();
  const pg = curPage;
  if (pg === "giftSend") renderGiftSend();
  if (pg === "giftGet") renderGiftGet();
  if (pg === "giftArchive") renderGiftArchive();
}

/* ---------- Partner auswählen ---------- */
async function renderPartnerPick(box) {
  box.append(el("h2", null, t("giftPickTitle")), el("p", "muted", t("giftPickNote")));
  const list = el("div", "gift-people");
  box.append(list);
  if (!GIFT.people) {
    try {
      const { fsMod, db } = SYNC.api;
      const snap = await fsMod.getDocs(fsMod.collection(db, "stats"));
      GIFT.people = snap.docs.map((d) => ({ uid: d.id, ...d.data() })).filter((p) => p.uid !== SYNC.user.uid);
    } catch (e) { giftErr(e); GIFT.people = []; }
  }
  if (!GIFT.people.length) list.append(el("p", "note", t("giftPickNone")));
  GIFT.people.forEach((p) => {
    const b = el("button", "story-item");
    b.append(el("b", null, p.name || "?"), el("span", "story-meta", p.course === "de" ? "🇩🇪 Deutsch" : "🇨🇿 Čeština"));
    b.addEventListener("click", () => {
      Object.assign(STATE.settings, { partnerUid: p.uid, partnerName: p.name || "?", partnerCourse: p.course || "de" });
      saveState(); GIFT.form = null; loadGifts(); renderGiftSend();
    });
    list.append(b);
  });
}

/* ---------- Verschicken ---------- */
function giftGuard(box) {
  if (!SYNC.user) { box.append(el("p", "note", t("giftSignIn"))); return false; }
  if (syncPaused()) { box.append(el("p", "note", t("giftPaused"))); return false; }
  if (GIFT.error) box.append(el("p", "note warn", t(GIFT.error)));
  return true;
}

function sentFor(date) { return GIFT.sent.find((g) => g.date === date); }

function newForm(date) {
  const ex = sentFor(date);
  return ex ? { date, kind: ex.kind, tg: ex.tg, tr: ex.tr, audio: ex.audio || null, existing: ex }
            : { date, kind: "word", tg: "", tr: "", audio: null, existing: null };
}

function findInPartnerList(text) {
  const p = partner();
  const words = (COURSES[p.course] || COURSES.de).words;
  const keys = wordKeys(text);
  if (!keys.length) return null;
  return words.find((w) => wordKeys(w.tg).some((k) => keys.includes(k))) || null;
}

function renderGiftSend() {
  const box = $("#giftSendBox");
  box.replaceChildren();
  if (!giftGuard(box)) return;
  const p = partner();
  if (!p) return renderPartnerPick(box);
  const today = todayStr(), tomorrow = dateOffset(1);
  if (!GIFT.form) GIFT.form = newForm(sentFor(today) && sentFor(today).opened ? tomorrow : today);
  const f = GIFT.form;

  const head = el("div", "gift-head");
  head.append(el("h2", null, t("giftFor", p.name)), el("span", "muted small", t("giftPerDay")));
  box.append(head);

  // Für wann?
  box.append(el("div", "gift-label", t("giftWhen")));
  const when = el("div", "gift-chips");
  [[today, "giftToday"], [tomorrow, "giftTomorrow"]].forEach(([d, k]) => {
    const ex = sentFor(d);
    const c = el("button", "goal-chip" + (f.date === d ? " active" : ""), t(k) + (ex ? " · " + t(ex.opened ? "giftOpenedMark" : "giftSent") : ""));
    c.addEventListener("click", () => { GIFT.form = newForm(d); renderGiftSend(); });
    when.append(c);
  });
  box.append(when);

  const ex = f.existing;
  if (ex && ex.opened) {
    box.append(el("p", "note", t("giftAlreadyOpened", p.name)));
    box.append(giftCardView(ex, true));
    return;
  }
  if (ex) box.append(el("p", "muted small", t("giftEditable", p.name)));

  // Wort oder Satz
  box.append(el("div", "gift-label", t("giftWhat")));
  const kinds = el("div", "gift-chips");
  [["word", "giftWord"], ["sentence", "giftSentence"]].forEach(([k, key]) => {
    const c = el("button", "goal-chip" + (f.kind === k ? " active" : ""), t(key));
    c.addEventListener("click", () => { f.kind = k; renderGiftSend(); });
    kinds.append(c);
  });
  box.append(kinds);

  // Textfelder: Zielsprache des Partners + seine Muttersprache
  const tgLang = COURSE_TARGET[p.course] || "de", trLang = COURSE_NATIVE[p.course] || "cs";
  box.append(el("div", "gift-label", t("lang_" + tgLang)));
  const tgIn = el("input", "gift-input");
  tgIn.value = f.tg; tgIn.autocomplete = "off";
  const hint = el("div", "gift-hint");
  box.append(tgIn, hint);
  box.append(el("div", "gift-label", t("lang_" + trLang) + " (" + p.name + ")"));
  const trIn = el("input", "gift-input");
  trIn.value = f.tr; trIn.autocomplete = "off";
  box.append(trIn);

  const check = () => {
    f.tg = tgIn.value; f.tr = trIn.value;
    hint.className = "gift-hint";
    f.match = null;
    if (f.kind === "sentence") { hint.textContent = f.tg.trim() ? t("giftSentNote", p.name) : ""; return; }
    if (!f.tg.trim()) { hint.textContent = ""; return; }
    const w = findInPartnerList(f.tg);
    f.match = w;
    if (w) {
      hint.textContent = t("giftExists", p.name, w.rank);
      hint.classList.add("exists");
      if (!trIn.value.trim() && w[trLang]) { trIn.value = w[trLang]; f.tr = w[trLang]; }
    } else { hint.textContent = t("giftNewWord", p.name); hint.classList.add("ok"); }
  };
  tgIn.addEventListener("input", check);
  trIn.addEventListener("input", () => { f.tr = trIn.value; });
  check();

  box.append(recorderWidget(f));

  const btns = el("div", "btn-row");
  const save = el("button", "primary gift-send", ex ? t("giftSave") : t(f.date === today ? "giftPackToday" : "giftPackTomorrow"));
  save.addEventListener("click", () => saveGift(save));
  btns.append(save);
  if (ex) {
    const wd = el("button", "ghost", t("giftWithdraw"));
    wd.addEventListener("click", () => withdrawGift());
    btns.append(wd);
  }
  box.append(btns);
}

function recorderWidget(f) {
  const wrap = el("div", "gift-rec");
  const btn = el("button", "gift-rec-btn", f.audio ? "▶" : "🎙");
  const txt = el("div", "gift-rec-txt");
  const line = (a, b) => { txt.replaceChildren(el("b", null, a), el("div", "muted small", b || "")); };
  line(f.audio ? t("giftRecDone") : t("giftRec"), f.audio ? "" : t("giftRecHint"));
  wrap.append(btn, txt);
  if (f.audio) {
    const redo = el("button", "icon", "🎙"); redo.title = t("giftRec");
    const del = el("button", "icon", "✕");
    redo.addEventListener("click", () => startRec(f));
    del.addEventListener("click", () => { f.audio = null; renderGiftSend(); });
    btn.addEventListener("click", () => new Audio(f.audio).play());
    wrap.append(redo, del);
  } else {
    btn.addEventListener("click", () => (GIFT.rec ? GIFT.rec.stop() : startRec(f)));
  }
  if (GIFT.rec) { btn.textContent = "■"; btn.classList.add("live"); line(t("giftRecStop")); }
  return wrap;
}

async function startRec(f) {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const type = ["audio/mp4;codecs=mp4a.40.2", "audio/mp4", "audio/webm;codecs=opus", "audio/webm"].find((x) => window.MediaRecorder && MediaRecorder.isTypeSupported(x));
    const rec = new MediaRecorder(stream, { ...(type ? { mimeType: type } : {}), audioBitsPerSecond: 24000 });
    const chunks = [];
    rec.ondataavailable = (e) => e.data.size && chunks.push(e.data);
    rec.onstop = () => {
      stream.getTracks().forEach((tr) => tr.stop());
      clearTimeout(GIFT.recTimer); GIFT.rec = null;
      const blob = new Blob(chunks, { type: rec.mimeType || type || "audio/webm" });
      const fr = new FileReader();
      fr.onload = () => { f.audio = blob.size < 400000 ? fr.result : null; renderGiftSend(); };
      fr.readAsDataURL(blob);
    };
    GIFT.rec = rec;
    rec.start();
    GIFT.recTimer = setTimeout(() => rec.state === "recording" && rec.stop(), 10000);
    renderGiftSend();
  } catch (e) {
    console.warn(e);
    GIFT.rec = null;
    toast(t("giftRecNo"));
  }
}

async function saveGift(btn) {
  const f = GIFT.form, p = partner();
  if (!f.tg.trim() || !f.tr.trim()) return;
  btn.disabled = true;
  const { fsMod, db } = SYNC.api;
  const me = SYNC.user.uid;
  const [y, m, d] = f.date.split("-").map(Number);
  const match = f.kind === "word" ? findInPartnerList(f.tg) : null;
  const doc = {
    from: me, to: p.uid, fromName: myName(), date: f.date,
    showAt: fsMod.Timestamp.fromDate(new Date(y, m - 1, d)),
    kind: f.kind, tg: f.tg.trim(), tr: f.tr.trim(),
    tgLang: COURSE_TARGET[p.course] || "de", trLang: COURSE_NATIVE[p.course] || "cs", course: p.course,
    existingId: match ? match.id : null,
    audio: f.audio || null, audioAt: f.audio ? Date.now() : null, audioGone: false,
    heart: f.existing ? !!f.existing.heart : false, thanks: false, opened: false, openedAt: null,
    updated: fsMod.serverTimestamp(),
  };
  try {
    await fsMod.setDoc(fsMod.doc(db, "gifts", giftId(me, f.date)), doc);
    toast(t("giftDone"));
    GIFT.form = null;
    await loadGifts();
  } catch (e) { giftErr(e); renderGiftSend(); }
}

async function withdrawGift() {
  const f = GIFT.form;
  const { fsMod, db } = SYNC.api;
  try { await fsMod.deleteDoc(fsMod.doc(db, "gifts", giftId(SYNC.user.uid, f.date))); GIFT.form = null; await loadGifts(); }
  catch (e) { giftErr(e); renderGiftSend(); }
}

/* ---------- Erhalten ---------- */
function renderGiftBanner() {
  const box = $("#giftBanner");
  if (!box) return;
  box.replaceChildren();
  const g = GIFT.inbox[0];
  box.classList.toggle("hidden", !g);
  if (!g) return;
  const b = el("button", "gift-banner");
  const txt = el("div");
  txt.append(el("b", null, t("giftFrom", g.fromName || "?")), el("div", "muted small", t("giftTapOpen")));
  b.append(el("span", "gift-emoji", "🎁"), txt, el("span", "gift-open-lbl", t("giftOpen")));
  b.addEventListener("click", () => openGift(g));
  box.append(b);
}

async function openGift(g) {
  // Wort in die Karten legen (vorhandenes Wort vorziehen oder neues eigenes Wort)
  if (g.kind === "word") {
    if (!STATE.gifted) STATE.gifted = {};
    const known = g.existingId && allWords().find((w) => w.id === g.existingId);
    if (known) STATE.gifted[known.id] = g.date;
    else {
      const id = "p" + g.id.replace(/[^A-Za-z0-9]/g, "").slice(-12) + g.date.replace(/-/g, "");
      if (!STATE.custom.some((w) => w.id === id)) {
        const item = { id, rank: null, course: g.course || courseId(), tg: g.tg, type: "", custom: true, gift: true, u: Date.now() };
        item[g.trLang || course().natives[0]] = g.tr;
        if ((g.course || courseId()) === "cz") item.cz = g.tg;
        STATE.custom.push(item);
      }
      STATE.gifted[id] = g.date;
    }
    saveState();
  }
  showGiftModal(g);
  try {
    const { fsMod, db } = SYNC.api;
    await fsMod.updateDoc(fsMod.doc(db, "gifts", g.id), { opened: true, openedAt: Date.now() });
    g.opened = true;
    GIFT.inbox = GIFT.inbox.filter((x) => x.id !== g.id);
    GIFT.received.push(g);
    updateGiftUi();
  } catch (e) { giftErr(e); }
}

function giftCardView(g, compact) {
  const c = el("div", "gift-card" + (compact ? " compact" : ""));
  c.append(el("div", "gift-card-lbl", "🎁 " + (g.from === (SYNC.user && SYNC.user.uid) ? t("giftFromYou") : t("giftFrom", g.fromName || "?")) + " · " + dateLabel(g.date)));
  c.append(el("div", "gift-card-tg", g.tg), el("div", "gift-card-tr", g.tr));
  const acts = el("div", "gift-card-acts");
  if (g.audio) {
    const a = el("button", "gift-voice", "▶ " + t("giftVoice", g.fromName || "?"));
    a.addEventListener("click", () => new Audio(g.audio).play().catch(() => speak(g.tg)));
    acts.append(a);
  }
  const sp = el("button", "icon", "🔊");
  sp.addEventListener("click", () => speak(g.tg));
  acts.append(sp);
  c.append(acts);
  return c;
}

function showGiftModal(g) {
  const modal = $("#giftModal");
  const box = $("#giftModalBox");
  box.replaceChildren(giftCardView(g));
  box.append(el("p", "muted small", t(g.kind === "word" ? "giftAddedCard" : "giftInArchive")));
  const row = el("div", "btn-row center");
  const thanks = el("button", "ghost", t("giftSayThanks"));
  thanks.addEventListener("click", async () => {
    thanks.disabled = true;
    try { const { fsMod, db } = SYNC.api; await fsMod.updateDoc(fsMod.doc(db, "gifts", g.id), { thanks: true }); g.thanks = true; thanks.textContent = "♥ ✓"; }
    catch (e) { giftErr(e); }
  });
  const learn = el("button", "primary", t(g.kind === "word" ? "giftLearn" : "giftClose"));
  learn.addEventListener("click", () => { modal.classList.add("hidden"); if (g.kind === "word") { current = null; showPage("learn"); } });
  row.append(thanks, learn);
  box.append(row);
  modal.classList.remove("hidden");
  if (g.audio) new Audio(g.audio).play().catch(() => {});
}

function renderGiftGet() {
  const box = $("#giftGetBox");
  box.replaceChildren();
  if (!giftGuard(box)) return;
  const p = partner();
  if (!p) return renderPartnerPick(box);
  if (GIFT.inbox.length) GIFT.inbox.forEach((g) => {
    const b = el("button", "gift-banner");
    const txt = el("div");
    txt.append(el("b", null, t("giftFrom", g.fromName || "?")), el("div", "muted small", dateLabel(g.date)));
    b.append(el("span", "gift-emoji", "🎁"), txt, el("span", "gift-open-lbl", t("giftOpen")));
    b.addEventListener("click", () => openGift(g));
    box.append(b);
  });
  const today = GIFT.received.filter((g) => g.date === todayStr());
  today.forEach((g) => box.append(giftCardView(g, true)));
  if (!GIFT.inbox.length && !today.length) box.append(el("p", "muted", t("giftNothing")));
}

/* ---------- Archiv ---------- */
let giftFilter = "all";
function renderGiftArchive() {
  const box = $("#giftArchiveBox");
  box.replaceChildren();
  if (!giftGuard(box)) return;
  const p = partner();
  const me = SYNC.user.uid;
  const all = GIFT.sent.filter((g) => g.date <= todayStr()).concat(GIFT.received)
    .sort((a, b) => (b.date + (b.from === me ? "0" : "1")).localeCompare(a.date + (a.from === me ? "0" : "1")));
  const head = el("div", "gift-head");
  head.append(el("h2", null, t("giftBetween", p ? p.name : "?")), el("span", "muted small", t("giftCount", all.length)));
  box.append(head);
  const chips = el("div", "gift-chips");
  [["all", "giftAll"], ["word", "giftWords"], ["sentence", "giftSentences"], ["heart", "♥"]].forEach(([k, key]) => {
    const c = el("button", "goal-chip" + (giftFilter === k ? " active" : ""), key === "♥" ? "♥" : t(key));
    c.addEventListener("click", () => { giftFilter = k; renderGiftArchive(); });
    chips.append(c);
  });
  box.append(chips);
  const list = all.filter((g) => giftFilter === "all" || (giftFilter === "heart" ? g.heart : g.kind === giftFilter));
  list.forEach((g) => {
    const mine = g.from === me;
    const row = el("div", "gift-row");
    row.append(el("div", "gift-row-date", dateLabel(g.date)));
    const mid = el("div", "gift-row-mid");
    mid.append(el("div", "gift-row-kind " + g.kind, t(g.kind === "word" ? "giftWord" : "giftSentence").toUpperCase() + " · " + (mine ? t("giftFromYou") : t("giftFromN", g.fromName || "?"))));
    mid.append(el("b", null, g.tg), el("div", "muted small", g.tr));
    if (mine && g.thanks) mid.append(el("div", "gift-thanks", t("giftThanks")));
    row.append(mid);
    const act = el("div", "gift-row-act");
    if (g.audio) {
      const pl = el("button", "icon gift-play", "▶");
      pl.addEventListener("click", () => new Audio(g.audio).play().catch(() => speak(g.tg)));
      act.append(pl);
    } else if (g.audioGone) act.append(el("span", "gift-gone", t("giftAudioGone")));
    const h = el("button", "icon gift-heart" + (g.heart ? " on" : ""), g.heart ? "♥" : "♡");
    h.title = t("giftKeepHint");
    h.addEventListener("click", async () => {
      try { const { fsMod, db } = SYNC.api; await fsMod.updateDoc(fsMod.doc(db, "gifts", g.id), { heart: !g.heart }); g.heart = !g.heart; renderGiftArchive(); }
      catch (e) { giftErr(e); renderGiftArchive(); }
    });
    act.append(h);
    row.append(act);
    box.append(row);
  });
  box.append(el("p", "muted small gift-keep", t("giftKeepHint")));
  if (p) {
    const ch = el("button", "ghost", t("giftChange"));
    ch.addEventListener("click", () => { delete STATE.settings.partnerUid; saveState(); GIFT.people = null; showPage("giftSend"); });
    box.append(ch);
  }
}

function renderGiftPage(name) {
  if (name === "giftSend") renderGiftSend();
  if (name === "giftGet") renderGiftGet();
  if (name === "giftArchive") renderGiftArchive();
  loadGifts();
}
