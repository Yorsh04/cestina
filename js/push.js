// Satz des Tages als Benachrichtigung um 11 Uhr.
// Das Gerät meldet sich mit einem Push-Token in Firestore (push/{token}) an,
// der tägliche Versand läuft über GitHub Actions (push/send-daily.mjs).
const PUSH_KEY = "cestina-push"; // Token dieses Geräts (pro Gerät, wird nicht synchronisiert)
let PUSH_BUSY = false;

function pushSupported() { return "serviceWorker" in navigator && "PushManager" in window && "Notification" in window; }
function isIos() { return /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1); }
function isStandalone() { return matchMedia("(display-mode: standalone)").matches || navigator.standalone === true; }
function pushOn() { return !!localStorage.getItem(PUSH_KEY) && "Notification" in window && Notification.permission === "granted"; }
function vapidKey() { return typeof FIREBASE_VAPID_KEY === "string" ? FIREBASE_VAPID_KEY.trim() : ""; }

async function messagingApi() {
  if (SYNC.msg) return SYNC.msg;
  const m = await import(`https://www.gstatic.com/firebasejs/${FB_VERSION}/firebase-messaging.js`);
  if (!(await m.isSupported())) throw new Error("unsupported");
  const reg = await navigator.serviceWorker.register("sw.js");
  await navigator.serviceWorker.ready;
  SYNC.msg = { m, messaging: m.getMessaging(SYNC.app), reg };
  return SYNC.msg;
}

async function savePushDoc(token) {
  const { fsMod, db } = SYNC.api;
  await fsMod.setDoc(fsMod.doc(db, "push", token), {
    uid: SYNC.user.uid, course: courseId(), lang: STATE.settings.lang, updated: Date.now(),
  });
}

async function enablePush() {
  // iPhone: Erlaubnis muss direkt beim Tippen angefragt werden
  const perm = await Notification.requestPermission();
  if (perm !== "granted") throw new Error("denied");
  const { m, messaging, reg } = await messagingApi();
  const token = await m.getToken(messaging, { vapidKey: vapidKey(), serviceWorkerRegistration: reg });
  if (!token) throw new Error("notoken");
  await savePushDoc(token);
  localStorage.setItem(PUSH_KEY, token);
}

async function disablePush() {
  const token = localStorage.getItem(PUSH_KEY);
  localStorage.removeItem(PUSH_KEY);
  if (!token || !SYNC.api) return;
  try { const { fsMod, db } = SYNC.api; await fsMod.deleteDoc(fsMod.doc(db, "push", token)); } catch (e) { console.warn(e); }
  try { const { m, messaging } = await messagingApi(); await m.deleteToken(messaging); } catch (e) { console.warn(e); }
}

// Beim Start, nach Anmeldung und bei Kurs-/Sprachwechsel: Eintrag aktuell halten
async function refreshPush() {
  if (!pushOn() || !SYNC.user || !SYNC.api || !vapidKey() || syncPaused()) return;
  try {
    const old = localStorage.getItem(PUSH_KEY);
    const { m, messaging, reg } = await messagingApi();
    const token = await m.getToken(messaging, { vapidKey: vapidKey(), serviceWorkerRegistration: reg });
    if (token && token !== old) {
      try { const { fsMod, db } = SYNC.api; await fsMod.deleteDoc(fsMod.doc(db, "push", old)); } catch (e) {}
      localStorage.setItem(PUSH_KEY, token);
    }
    await savePushDoc(token || old);
  } catch (e) { console.warn("Push-Aktualisierung fehlgeschlagen", e); }
}

function pushProblem() {
  if (!vapidKey()) return "pushNoKey";
  if (isIos() && !isStandalone()) return "pushIosHint";
  if (!pushSupported()) return "pushUnsupported";
  if (!SYNC.user) return "pushNeedLogin";
  if (Notification.permission === "denied") return "pushDenied";
  return null;
}

function renderPushPanel(msgKey) {
  const tg = $("#pushToggle");
  if (!tg) return;
  const problem = pushProblem();
  tg.checked = pushOn();
  tg.disabled = PUSH_BUSY || (!!problem && !tg.checked);
  // Nur bei Problemen einen Hinweis zeigen
  const key = msgKey || (tg.checked ? null : problem);
  $("#pushNote").textContent = key ? t(key) : "";
  $("#pushNote").classList.toggle("hidden", !key);
}

async function onPushToggle(e) {
  const want = e.target.checked;
  PUSH_BUSY = true; renderPushPanel();
  let msg = null;
  try {
    if (want) await enablePush(); else await disablePush();
  } catch (err) {
    console.warn("Push", err);
    msg = err.message === "denied" ? "pushDenied" : err.message === "unsupported" ? "pushUnsupported" : "pushError";
    if (want) localStorage.removeItem(PUSH_KEY);
  }
  PUSH_BUSY = false; renderPushPanel(msg);
}
