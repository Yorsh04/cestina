// Automatischer Sync über Firebase (Google-Login + Firestore).
// Läuft nur, wenn die App über eine Webadresse (https) geöffnet wird und FIREBASE_CONFIG gesetzt ist.
const FB_VERSION = "13.5.1";
const SYNC = { status: "off", user: null, api: null, pushTimer: null, applying: false };

// Nur im WLAN synchronisieren (Einstellung pro Gerät, Standard: an)
const WIFI_KEY = "cestina-wifi-only";
function wifiOnly() { return localStorage.getItem(WIFI_KEY) !== "0"; }
function netType() { const c = navigator.connection; return c && c.type ? c.type : null; } // nur Android-Chrome kennt das
function syncPaused() { return wifiOnly() && netType() === "cellular"; }

function applyNetPolicy() {
  if (!SYNC.user || !SYNC.api) return;
  if (syncPaused()) {
    if (SYNC.unsub) { SYNC.unsub(); SYNC.unsub = null; }
    clearTimeout(SYNC.pushTimer);
    if (typeof stopCompare === "function") stopCompare();
    setSyncStatus("paused");
  } else if (!SYNC.unsub) {
    startListening();
    setTimeout(loadGifts, 1500);
    setTimeout(loadVoiceClips, 2000);
  }
}
if (navigator.connection && navigator.connection.addEventListener) navigator.connection.addEventListener("change", applyNetPolicy);

function setSyncStatus(status) {
  SYNC.status = status;
  const badge = document.getElementById("syncBadge");
  if (badge) {
    badge.className = "sync-badge " + status + (status === "error" || status === "offline" ? "" : " hidden");
    badge.title = t("sync_" + status);
    badge.textContent = { off: "☁︎", signedout: "☁︎", syncing: "⟳", ok: "☁︎ ✓", offline: "☁︎ !", error: "☁︎ !" }[status] || "☁︎";
  }
  renderSyncPanel();
}

function renderSyncPanel() {
  const st = document.getElementById("syncStatus");
  if (!st) return;
  const configured = !!FIREBASE_CONFIG && location.protocol.startsWith("http");
  let text = t("sync_" + SYNC.status);
  if (!FIREBASE_CONFIG) text = t("syncNotConfigured");
  else if (!location.protocol.startsWith("http")) text = t("syncNeedsWeb");
  else if (SYNC.user) text += " – " + (SYNC.user.email || "");
  st.textContent = text;
  const wt = document.getElementById("wifiToggle");
  if (wt) {
    wt.checked = wifiOnly();
    const mobile = /Android|iPhone|iPad|iPod/.test(navigator.userAgent);
    const note = document.getElementById("wifiNote");
    const unknown = wt.checked && mobile && !netType();
    note.textContent = unknown ? t("wifiUnknown") : "";
    note.classList.toggle("hidden", !unknown);
  }
  document.getElementById("signInBtn").classList.toggle("hidden", !configured || !!SYNC.user || !SYNC.api);
  document.getElementById("signOutBtn").classList.toggle("hidden", !SYNC.user);
}

async function initSync() {
  renderSyncPanel();
  if (!FIREBASE_CONFIG || !location.protocol.startsWith("http")) { setSyncStatus("off"); return; }
  try {
    const base = `https://www.gstatic.com/firebasejs/${FB_VERSION}/`;
    const [appMod, authMod, fsMod] = await Promise.all([
      import(base + "firebase-app.js"),
      import(base + "firebase-auth.js"),
      import(base + "firebase-firestore.js"),
    ]);
    const app = appMod.initializeApp(FIREBASE_CONFIG);
    const auth = authMod.getAuth(app);
    const db = fsMod.getFirestore(app);
    SYNC.app = app;
    SYNC.api = { auth, db, authMod, fsMod };
    setSyncStatus("signedout");
    authMod.onAuthStateChanged(auth, (user) => {
      SYNC.user = user;
      if (SYNC.unsub) { SYNC.unsub(); SYNC.unsub = null; }
      stopCompare(); CMP.people = null; SYNC.statsSent = false;
      if (user) applyNetPolicy(); else { setSyncStatus("signedout"); clearVoiceClips(); }
      renderPushPanel();
      if (user) { refreshPush(); setTimeout(loadGifts, 1500); loadVoiceClips(); }
      if (document.getElementById("page-progress").classList.contains("active")) renderProgress();
    });
    authMod.getRedirectResult(auth).catch(() => {});
  } catch (e) {
    console.error("Sync-Start fehlgeschlagen", e);
    setSyncStatus("error");
  }
}

function userDoc() {
  const { fsMod, db } = SYNC.api;
  return fsMod.doc(db, "users", SYNC.user.uid);
}

function startListening() {
  const { fsMod } = SYNC.api;
  setSyncStatus("syncing");
  SYNC.unsub = fsMod.onSnapshot(userDoc(), { includeMetadataChanges: false }, (snap) => {
    if (snap.metadata.hasPendingWrites) return; // eigene, noch nicht bestätigte Änderung
    let remote = null;
    if (snap.exists()) {
      try { remote = JSON.parse(snap.data().json); } catch (e) { console.error(e); }
    }
    const localJson = JSON.stringify(STATE);
    const merged = remote ? mergeStates(STATE, remote) : STATE;
    const mergedJson = JSON.stringify(merged);
    if (mergedJson !== localJson) {
      SYNC.applying = true;
      window.STATE = merged;
      localStorage.setItem(STORAGE_KEY, mergedJson);
      SYNC.applying = false;
      if (typeof window.onStateReplaced === "function") window.onStateReplaced();
    }
    // Hat das andere Gerät etwas nicht, was wir haben? Dann hochladen.
    if (!remote || needsPush(remote)) {
      schedulePush(0);
    } else {
      setSyncStatus("ok");
      if (!SYNC.statsSent) { SYNC.statsSent = true; publishStats(); }
    }
  }, (err) => {
    console.error("Sync-Fehler", err);
    setSyncStatus(navigator.onLine ? "error" : "offline");
  });
}

// Unterscheidet sich der gemeinsame Stand vom Stand in der Cloud? (Stimme ist gerätespezifisch und zählt nicht.)
function needsPush(remote) {
  const strip = (s) => JSON.stringify({ ...s, settings: { ...s.settings, voice: "", theme: "", uiTheme: "" } });
  return strip(mergeStates(STATE, remote)) !== strip(mergeStates(remote, remote));
}

function schedulePush(delay = 60000) { // höchstens einmal pro Minute hochladen, beim Verlassen der App sofort
  if (!SYNC.user || !SYNC.api) return;
  if (syncPaused()) { setSyncStatus("paused"); return; } // wird im WLAN nachgeholt
  clearTimeout(SYNC.pushTimer);
  setSyncStatus("syncing");
  SYNC.pushTimer = setTimeout(push, delay);
}

async function push() {
  if (syncPaused()) { setSyncStatus("paused"); return; }
  const { fsMod } = SYNC.api;
  try {
    await fsMod.setDoc(userDoc(), { json: JSON.stringify(STATE), updated: fsMod.serverTimestamp() });
    setSyncStatus("ok");
    publishStats();
  } catch (e) {
    console.error("Hochladen fehlgeschlagen", e);
    setSyncStatus(navigator.onLine ? "error" : "offline");
  }
}

window.onStateSaved = function () {
  if (!SYNC.applying) schedulePush();
};

async function signIn() {
  const { auth, authMod } = SYNC.api;
  const provider = new authMod.GoogleAuthProvider();
  try {
    await authMod.signInWithPopup(auth, provider);
  } catch (e) {
    if (e && (e.code === "auth/popup-blocked" || e.code === "auth/operation-not-supported-in-this-environment")) {
      await authMod.signInWithRedirect(auth, provider);
    } else if (e && e.code !== "auth/popup-closed-by-user") {
      console.error(e);
      toast(t("syncLoginFail") + " (" + (e.code || e.message) + ")");
    }
  }
}

function signOut() {
  const { auth, authMod } = SYNC.api;
  authMod.signOut(auth);
}

window.addEventListener("online", () => { if (SYNC.user) { applyNetPolicy(); schedulePush(0); } });
window.addEventListener("offline", () => { if (SYNC.user) setSyncStatus("offline"); });
document.addEventListener("visibilitychange", () => {
  // Beim Verlassen der Seite (z. B. App wechseln am Handy) sofort hochladen
  if (document.visibilityState === "hidden" && SYNC.pushTimer && SYNC.status === "syncing" && !syncPaused()) { clearTimeout(SYNC.pushTimer); push(); }
});
