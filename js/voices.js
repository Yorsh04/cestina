// Eigene Stimme für die Wörter der anderen Person: In deren Wortliste aufnehmen, sie hört dann die Aufnahme statt der Computerstimme.
// Firestore: voices/{absenderUid}_{empfängerUid}/clips/{wortId} = { tg, audio, u }, audio: null = wieder entfernt.
// Auf dem Gerät liegen die Aufnahmen in IndexedDB, geladen wird nur, was seit dem letzten Mal neu ist.

const VOICE_TXT = {
  de: {
    vlMine: "Meine Liste", vlOf: (n) => `Liste von ${n}`, vlHint: (n) => `Nimm Wörter mit 🎙 auf. ${n} hört dann deine Stimme statt der Computerstimme.`,
    vlChoose: "Wähle zuerst unter „Für dich“ die andere Person aus.", vlChooseBtn: "Person auswählen",
    vlAll: "Alle", vlDone: "Aufgenommen", vlOpen: "Noch offen", vlCount: (n, k) => `${n} Wörter · ${k} aufgenommen`,
    vlRec: "Aufnehmen", vlStop: "Aufnahme beenden", vlDel: "Aufnahme löschen", vlPlay: "Anhören", vlConfirm: "Deine Aufnahme löschen?",
    vlSaved: "Aufnahme gespeichert", vlTooBig: "Die Aufnahme ist zu groß. Versuch es kürzer.", vlEmpty: "Es wurde nichts aufgenommen.",
    vlWait: "Noch nicht hochgeladen", vlError: "Aufnahmen konnten nicht synchronisiert werden.",
    vlRules: "Firestore-Regel für „voices“ fehlt noch (siehe FUER-DICH-ANLEITUNG.md).",
  },
  en: {
    vlMine: "My list", vlOf: (n) => `${n}'s list`, vlHint: (n) => `Record words with 🎙. ${n} then hears your voice instead of the computer voice.`,
    vlChoose: "First choose the other person under “For you”.", vlChooseBtn: "Choose person",
    vlAll: "All", vlDone: "Recorded", vlOpen: "Not yet", vlCount: (n, k) => `${n} words · ${k} recorded`,
    vlRec: "Record", vlStop: "Stop recording", vlDel: "Delete recording", vlPlay: "Listen", vlConfirm: "Delete your recording?",
    vlSaved: "Recording saved", vlTooBig: "The recording is too large. Try a shorter one.", vlEmpty: "Nothing was recorded.",
    vlWait: "Not uploaded yet", vlError: "Recordings could not be synced.",
    vlRules: "Firestore rule for “voices” is missing (see FUER-DICH-ANLEITUNG.md).",
  },
  cs: {
    vlMine: "Můj seznam", vlOf: (n) => `Seznam: ${n}`, vlHint: (n) => `Nahraj slova pomocí 🎙. ${n} pak uslyší tvůj hlas místo počítačového.`,
    vlChoose: "Nejdřív vyber druhou osobu v části „Pro tebe“.", vlChooseBtn: "Vybrat osobu",
    vlAll: "Vše", vlDone: "Nahráno", vlOpen: "Ještě ne", vlCount: (n, k) => `Slov: ${n} · nahráno: ${k}`,
    vlRec: "Nahrát", vlStop: "Ukončit nahrávání", vlDel: "Smazat nahrávku", vlPlay: "Poslechnout", vlConfirm: "Smazat tvou nahrávku?",
    vlSaved: "Nahrávka uložena", vlTooBig: "Nahrávka je příliš velká. Zkus kratší.", vlEmpty: "Nic se nenahrálo.",
    vlWait: "Ještě neodesláno", vlError: "Nahrávky se nepodařilo synchronizovat.",
    vlRules: "Chybí pravidlo Firestore pro „voices“.",
  },
};
for (const l of Object.keys(VOICE_TXT)) if (I18N[l]) Object.assign(I18N[l], VOICE_TXT[l]);

const VOICE_UID_KEY = "cestina-uid";  // eigene Kennung merken, damit Aufnahmen auch offline klappen
const VOICE_MAX_MS = 6000;
const VOICE_MAX_CHARS = 280000;       // Grenze steht auch in der Firestore-Regel (300000)
// got: Aufnahmen für mich, sent: meine Aufnahmen; je wortId -> { id, tg, audio, u, pending }
const VOX = { got: {}, sent: {}, byText: {}, key: "", busy: null, last: 0, error: null, rec: null, view: "mine", filter: "all" };

function voiceUid() { return (SYNC.user && SYNC.user.uid) || localStorage.getItem(VOICE_UID_KEY); }
function voicePairs() {
  const me = voiceUid(), p = partner();
  return me && p ? { sent: me + "_" + p.uid, got: p.uid + "_" + me } : null;
}

/* ---------- Speicher auf dem Gerät ---------- */
let voxDbP = null;
function voxDb() {
  return voxDbP || (voxDbP = new Promise((ok, fail) => {
    const r = indexedDB.open("cestina-voices", 1);
    r.onupgradeneeded = () => r.result.createObjectStore("clips", { keyPath: ["pair", "id"] });
    r.onsuccess = () => ok(r.result);
    r.onerror = () => { voxDbP = null; fail(r.error); };
  }));
}
async function voxRead(pair) {
  const db = await voxDb();
  return new Promise((ok, fail) => {
    const r = db.transaction("clips").objectStore("clips").getAll(IDBKeyRange.bound([pair, ""], [pair, "\uffff"]));
    r.onsuccess = () => ok(Object.fromEntries(r.result.map((c) => [c.id, c])));
    r.onerror = () => fail(r.error);
  });
}
async function voxWrite(pair, clips) {
  if (!clips.length) return;
  const db = await voxDb();
  return new Promise((ok, fail) => {
    const tx = db.transaction("clips", "readwrite");
    clips.forEach((c) => tx.objectStore("clips").put({ ...c, pair }));
    tx.oncomplete = () => ok();
    tx.onerror = tx.onabort = () => fail(tx.error);
  });
}

/* ---------- Abgleich ---------- */
function indexVoices() {
  VOX.byText = {};
  Object.values(VOX.got).forEach((c) => { if (c.audio) VOX.byText[c.tg] = c; });
}

function loadVoiceClips() {
  if (VOX.busy) { VOX.again = true; return VOX.busy; } // danach noch einmal, falls sich inzwischen etwas geändert hat
  VOX.busy = syncVoiceClips().catch((e) => {
    console.error("Aufnahmen", e);
    VOX.error = e && e.code === "permission-denied" ? "vlRules" : "vlError";
  }).finally(() => {
    VOX.busy = null;
    updateVoiceUi();
    if (VOX.again) { VOX.again = false; loadVoiceClips(); }
  });
  return VOX.busy;
}

async function syncVoiceClips() {
  if (SYNC.user) localStorage.setItem(VOICE_UID_KEY, SYNC.user.uid);
  const pairs = voicePairs();
  const key = pairs ? pairs.sent : "";
  if (key !== VOX.key) {
    const [got, sent] = pairs ? await Promise.all([voxRead(pairs.got), voxRead(pairs.sent)]) : [{}, {}];
    Object.assign(VOX, { key, got, sent, error: null });
    indexVoices();
    updateVoiceUi();
  }
  if (!pairs || !giftReady() || !navigator.onLine) return;
  VOX.last = Date.now();
  await uploadVoices(pairs.sent);
  await fetchVoices(pairs.got, VOX.got);
  await fetchVoices(pairs.sent, VOX.sent);
  indexVoices();
  VOX.error = null;
}

async function uploadVoices(pair) {
  const { fsMod, db } = SYNC.api;
  for (const c of Object.values(VOX.sent).filter((x) => x.pending)) {
    const sent = fsMod.setDoc(fsMod.doc(db, "voices", pair, "clips", c.id), { tg: c.tg, audio: c.audio, u: fsMod.serverTimestamp() });
    // Ohne Netz wartet Firestore endlos: dann später noch einmal versuchen
    await Promise.race([sent, new Promise((_, no) => setTimeout(() => no(new Error("timeout")), 20000))]);
    if (VOX.sent[c.id] !== c) continue; // inzwischen neu aufgenommen
    c.pending = false;
    await voxWrite(pair, [c]);
  }
}

async function fetchVoices(pair, map) {
  const { fsMod, db } = SYNC.api;
  const last = Math.max(0, ...Object.values(map).map((c) => c.u || 0));
  const snap = await fsMod.getDocs(fsMod.query(fsMod.collection(db, "voices", pair, "clips"), fsMod.where("u", ">", fsMod.Timestamp.fromMillis(last))));
  const fresh = snap.docs.map((d) => { const x = d.data(); return { id: d.id, tg: x.tg, audio: x.audio || null, u: x.u.toMillis(), pending: false }; })
    .filter((c) => !(map[c.id] && map[c.id].pending));
  await voxWrite(pair, fresh);
  fresh.forEach((c) => { map[c.id] = c; });
}

function clearVoiceClips() {
  localStorage.removeItem(VOICE_UID_KEY);
  Object.assign(VOX, { key: "", got: {}, sent: {}, byText: {}, view: "mine" });
  updateVoiceUi();
}

document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible" && Date.now() - VOX.last > 5 * 60 * 1000) loadVoiceClips();
});
window.addEventListener("online", () => setTimeout(loadVoiceClips, 1500));

/* ---------- Aufnehmen ---------- */
async function toggleVoiceRec(w) {
  if (VOX.rec) {
    const same = VOX.rec.id === w.id;
    if (VOX.rec.mr && VOX.rec.mr.state === "recording") VOX.rec.mr.stop();
    if (same) return;
    if (VOX.rec.done) await VOX.rec.done;
  }
  if (VOX.rec) return; // Mikrofon wird gerade geöffnet
  stopSpeaking();
  const pair = VOX.key;
  const cur = VOX.rec = { id: w.id };
  let stream = null;
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const type = ["audio/mp4;codecs=mp4a.40.2", "audio/mp4", "audio/webm;codecs=opus", "audio/webm"].find((x) => MediaRecorder.isTypeSupported(x));
    const mr = new MediaRecorder(stream, { ...(type ? { mimeType: type } : {}), audioBitsPerSecond: 24000 });
    const chunks = [];
    mr.ondataavailable = (e) => e.data.size && chunks.push(e.data);
    cur.done = new Promise((ok) => { mr.onstop = ok; }).then(async () => {
      clearTimeout(cur.timer);
      stream.getTracks().forEach((x) => x.stop());
      VOX.rec = null;
      const blob = new Blob(chunks, { type: mr.mimeType || type || "audio/webm" });
      if (!blob.size) toast(t("vlEmpty"));
      else {
        const audio = await new Promise((ok) => { const fr = new FileReader(); fr.onload = () => ok(fr.result); fr.readAsDataURL(blob); });
        if (audio.length > VOICE_MAX_CHARS) toast(t("vlTooBig"));
        else await saveVoice(pair, w, audio);
      }
      updateVoiceUi();
    });
    cur.mr = mr;
    mr.start();
    cur.timer = setTimeout(() => mr.state === "recording" && mr.stop(), VOICE_MAX_MS);
  } catch (e) {
    console.warn(e);
    if (stream) stream.getTracks().forEach((x) => x.stop());
    VOX.rec = null;
    toast(t("giftRecNo"));
  }
  updateVoiceUi();
}

async function saveVoice(pair, w, audio) {
  const old = VOX.sent[w.id];
  const c = { id: w.id, tg: w.tg, audio, u: (old && old.u) || 0, pending: true };
  try { await voxWrite(pair, [c]); } catch (e) { console.warn("Aufnahme nicht auf dem Gerät gespeichert", e); }
  if (pair !== VOX.key) return;
  VOX.sent[w.id] = c;
  if (audio) toast(t("vlSaved"));
  loadVoiceClips();
}

/* ---------- Abspielen ---------- */
function voiceClip(text) { return VOX.byText[text] || null; }

function playMyVoice(w) {
  const c = VOX.sent[w.id];
  const lang = COURSES[partner().course].speechLang;
  if (c && c.audio) playOwn(c.audio, () => speakDevice(w.tg, 0.9, lang));
  else { stopSpeaking(); speakDevice(w.tg, 0.9, lang); }
}

/* ---------- Oberfläche ---------- */
function updateVoiceUi() {
  if (curPage !== "words") return;
  if (VOX.view === "other") return renderOtherList(false);
  renderListSwitch();
  const sig = voiceSig();
  if (sig !== VOX.sig) { VOX.sig = sig; renderList(true); }
}
function voiceSig() { return Object.values(VOX.byText).map((c) => c.id).sort().join(); }

// Umschalter „Meine Liste / Liste von …“ über der Wortliste
function renderListSwitch() {
  const p = partner();
  const nav = $("#listSwitch");
  nav.replaceChildren();
  nav.classList.toggle("hidden", !voiceUid());
  if (!voiceUid()) VOX.view = "mine";
  [["mine", t("vlMine")], ["other", p ? t("vlOf", p.name) : t("vlChooseBtn")]].forEach(([v, label]) => {
    const b = el("button", VOX.view === v ? "active" : null, label);
    b.addEventListener("click", () => { VOX.view = v; otherShown = PAGE; renderWordsPage(); });
    nav.append(b);
  });
  $("#ownWords").classList.toggle("hidden", VOX.view === "other");
  $("#otherWords").classList.toggle("hidden", VOX.view !== "other");
}

function renderWordsPage() {
  renderListSwitch();
  if (VOX.view === "other") return renderOtherList(true);
  VOX.sig = voiceSig();
  renderList(true);
}

let otherShown = 100;
function renderOtherList(reset) {
  renderListSwitch();
  if (VOX.view !== "other") return renderList(true);
  const p = partner();
  const note = $("#otherNote"), list = $("#otherList"), tools = $("#otherTools"), more = $("#otherMore");
  note.replaceChildren();
  list.replaceChildren();
  tools.classList.toggle("hidden", !p);
  more.classList.add("hidden");
  $("#otherCount").textContent = "";
  if (!p) {
    note.append(el("p", "muted", t("vlChoose")));
    const b = el("button", "primary", t("vlChooseBtn"));
    b.addEventListener("click", () => showPage("giftSend"));
    note.append(b);
    return;
  }
  note.append(el("p", "muted small", t("vlHint", p.name)));
  if (VOX.error) note.append(el("p", "note warn", t(VOX.error)));
  if (reset) otherShown = PAGE;

  const chips = $("#otherChips");
  chips.replaceChildren();
  [["all", "vlAll"], ["done", "vlDone"], ["open", "vlOpen"]].forEach(([k, key]) => {
    const c = el("button", "goal-chip" + (VOX.filter === k ? " active" : ""), t(key));
    c.addEventListener("click", () => { VOX.filter = k; renderOtherList(true); });
    chips.append(c);
  });

  const words = (COURSES[p.course] || COURSES.de).words;
  const tr = COURSE_NATIVE[p.course] || "cs";
  const has = (w) => !!(VOX.sent[w.id] && VOX.sent[w.id].audio);
  const q = $("#otherSearch").value.trim().toLowerCase();
  const hits = words.filter((w) => (VOX.filter === "all" || has(w) === (VOX.filter === "done"))
    && (!q || [w.tg, w.de, w.en, w.cs].some((s) => s && s.toLowerCase().includes(q))));
  $("#otherCount").textContent = t("vlCount", hits.length, words.filter(has).length);

  hits.slice(0, otherShown).forEach((w) => {
    const row = document.createElement("tr");
    const live = VOX.rec && VOX.rec.id === w.id;
    row.append(el("td", "rank", String(w.rank)), el("td", "cz", w.tg), el("td", null, w[tr] || "–"));
    const act = el("td", "actions");
    const btn = (icon, title, fn, cls = "") => {
      const b = el("button", "icon " + cls, icon);
      b.title = title; b.setAttribute("aria-label", title + ": " + w.tg);
      b.addEventListener("click", fn);
      act.append(b);
    };
    if (has(w)) {
      if (VOX.sent[w.id].pending) { const s = el("span", "voice-wait", "↑"); s.title = t("vlWait"); act.append(s); }
      btn("✕", t("vlDel"), () => { if (confirm(t("vlConfirm"))) saveVoice(VOX.key, w, null).then(updateVoiceUi); });
    }
    btn(has(w) ? "▶" : "🔊", t("vlPlay"), () => playMyVoice(w), has(w) ? "voice-own" : "");
    btn(live ? "■" : "🎙", t(live ? "vlStop" : "vlRec"), () => toggleVoiceRec(w), live ? "voice-live" : "");
    row.append(act);
    list.append(row);
  });
  more.classList.toggle("hidden", hits.length <= otherShown);
}
