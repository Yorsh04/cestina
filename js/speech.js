// Aussprache über die Sprachausgabe des Browsers (Web Speech API).
let czVoices = [];

function loadVoices() {
  const all = window.speechSynthesis ? speechSynthesis.getVoices() : [];
  const pre = (typeof course === "function" && window.STATE) ? course().voicePrefix : "cs";
  // iOS meldet manche Stimmen doppelt
  const names = new Set();
  czVoices = all.filter((v) => v.lang && v.lang.toLowerCase().startsWith(pre) && !names.has(v.name) && names.add(v.name));
  // Natürliche Online-Stimmen (Edge) bevorzugen
  czVoices.sort((a, b) => (/natural|online/i.test(b.name) ? 1 : 0) - (/natural|online/i.test(a.name) ? 1 : 0));
  if (typeof onVoicesChanged === "function") onVoicesChanged();
}

if (window.speechSynthesis) {
  loadVoices();
  speechSynthesis.onvoiceschanged = loadVoices;
}

// Deutschkurs: eingebaute Stimme „Thorsten“ (Audiodateien), weil iPhone/iPad geladene Stimmen nicht an Webseiten weitergibt.
const VOICE_DE_KEY = "cestina-voice-de"; // pro Gerät, leer = Thorsten
const THORSTEN = "thorsten";
function voiceDe() { return localStorage.getItem(VOICE_DE_KEY) || THORSTEN; }
function thorstenOn() { return courseId() === "de" && voiceDe() === THORSTEN && typeof AUDIO_DE !== "undefined"; }

const AUD = { el: null, load: null, url: null, run: 0 };
function audioEl() { return AUD.el || (AUD.el = new Audio()); }

function loadAudioDe() {
  if (!thorstenOn() || !location.protocol.startsWith("http")) return null;
  if (!AUD.load) {
    AUD.load = Promise.all(AUDIO_DE_FILES.map((f) => fetch(f + "?v=1").then((r) => {
      if (!r.ok) throw new Error("Audio " + r.status);
      return r.arrayBuffer();
    }))).catch((e) => { console.warn("Audio nicht geladen", e); AUD.load = null; return null; });
  }
  return AUD.load;
}

// iOS erlaubt Töne erst nach einem Tippen: beim ersten Tippen freischalten
document.addEventListener("click", () => {
  if (!thorstenOn()) return;
  const a = audioEl();
  if (!a.src) { a.src = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA="; a.play().catch(() => {}); }
}, { capture: true, once: true });

async function playThorsten(text, rate, run) {
  const bufs = await loadAudioDe();
  if (run !== AUD.run) return true; // inzwischen wurde etwas anderes gestartet
  if (!bufs) return false;
  const [file, pos, len] = AUDIO_DE[text];
  const shift = bufs[file].byteLength - AUDIO_DE_SIZES[file]; // Vermerk am Dateianfang überspringen
  if (shift < 0) return false;
  const start = pos + shift;
  const a = audioEl();
  if (AUD.url) URL.revokeObjectURL(AUD.url);
  AUD.url = URL.createObjectURL(new Blob([bufs[file].slice(start, start + len)], { type: "audio/mpeg" }));
  a.src = AUD.url;
  a.playbackRate = rate / 0.9;
  const ended = new Promise((ok) => { a.onended = ok; a.onpause = ok; });
  try { await a.play(); } catch (e) {
    if (run !== AUD.run || e.name === "NotAllowedError" || e.name === "AbortError") return true;
    return false;
  }
  await ended;
  return true;
}

function pickVoice() {
  const want = courseId() === "de" ? voiceDe() : STATE.settings.voice;
  return czVoices.find((v) => v.name === want) || czVoices[0] || null;
}

// text: ein Text oder eine Liste von Texten (z. B. alle Zeilen einer Geschichte)
async function speak(text, rate = 0.9) {
  const run = ++AUD.run;
  if (window.speechSynthesis) speechSynthesis.cancel();
  if (AUD.el) AUD.el.pause();
  const list = (Array.isArray(text) ? text : [text]).map((x) => String(x).replace(/\s+/g, " ").trim());
  if (thorstenOn() && list.every((x) => Object.hasOwn(AUDIO_DE, x))) {
    let ok = true;
    for (const x of list) {
      ok = await playThorsten(x, rate, run);
      if (!ok || run !== AUD.run) break;
    }
    if (ok || run !== AUD.run) return;
  }
  speakDevice(list.join(" "), rate);
}

function speakDevice(text, rate) {
  if (!window.speechSynthesis) return;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = course().speechLang;
  u.rate = rate;
  const v = pickVoice();
  if (v) u.voice = v;
  speechSynthesis.speak(u);
}
