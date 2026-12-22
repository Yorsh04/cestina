// Aussprache über die Sprachausgabe des Browsers (Web Speech API).
let czVoices = [];

function loadVoices() {
  const all = window.speechSynthesis ? speechSynthesis.getVoices() : [];
  const pre = (typeof course === "function" && window.STATE) ? course().voicePrefix : "cs";
  czVoices = all.filter((v) => v.lang && v.lang.toLowerCase().startsWith(pre));
  // Natürliche Online-Stimmen (Edge) bevorzugen
  czVoices.sort((a, b) => (/natural|online/i.test(b.name) ? 1 : 0) - (/natural|online/i.test(a.name) ? 1 : 0));
  if (typeof onVoicesChanged === "function") onVoicesChanged();
}

if (window.speechSynthesis) {
  loadVoices();
  speechSynthesis.onvoiceschanged = loadVoices;
}

function pickVoice() {
  return czVoices.find((v) => v.name === STATE.settings.voice) || czVoices[0] || null;
}

function speak(text, rate = 0.9) {
  if (!window.speechSynthesis) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = course().speechLang;
  u.rate = rate;
  const v = pickVoice();
  if (v) u.voice = v;
  speechSynthesis.speak(u);
}
