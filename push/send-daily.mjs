// Schickt jedem angemeldeten Gerät den Satz des Tages (läuft täglich über GitHub Actions).
// Benötigt das GitHub-Secret FIREBASE_SERVICE_ACCOUNT (Inhalt der Dienstkonto-JSON-Datei).
import fs from "node:fs";
import vm from "node:vm";
import path from "node:path";
import { fileURLToPath } from "node:url";
import admin from "firebase-admin";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const APP_URL = process.env.APP_URL || "https://yorsh04.github.io/cestina/";
const FORCE = process.env.FORCE === "true";
const HOUR = 11; // deutsche Zeit

// Uhrzeit in Deutschland (Sommer- und Winterzeit)
function berlin(d = new Date()) {
  const parts = Object.fromEntries(new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Berlin", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", hour12: false,
  }).formatToParts(d).map((p) => [p.type, p.value]));
  return { date: `${parts.year}-${parts.month}-${parts.day}`, hour: Number(parts.hour) % 24 };
}

// Es gibt zwei Zeitpläne (9 und 10 Uhr UTC). Nur der passende sendet.
function rightSlot() {
  if (FORCE) return true;
  const sched = process.env.SCHEDULE || ""; // z. B. "0 9 * * *"
  const utcHour = Number(sched.split(" ")[1]);
  const now = new Date();
  const offset = (berlin(now).hour - now.getUTCHours() + 24) % 24; // 1 im Winter, 2 im Sommer
  return utcHour === HOUR - offset;
}

function loadSentences() {
  const ctx = {};
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, "js/sentences.js"), "utf8") + ";this.S = { cz: SENTENCES, de: SENTENCES_DE };", ctx);
  return ctx.S;
}

// Gleiche Logik wie in der App: der nächste noch nicht freigeschaltete Satz,
// oder der zuletzt freigeschaltete, wenn die App heute schon offen war.
function dailySentence(list, st, today) {
  const unlocked = (st && st.unlocked) || [];
  if (st && st.lastDay === today && unlocked.length) return list.find((x) => x.id === unlocked[unlocked.length - 1]);
  return list.find((x) => !unlocked.includes(x.id)) || list.find((x) => x.id === unlocked[unlocked.length - 1]) || list[0];
}

const TITLES = {
  cz: { de: "Satz des Tages 🇨🇿", en: "Czech sentence of the day 🇨🇿" },
  de: { cs: "Věta dne 🇩🇪", en: "German sentence of the day 🇩🇪" },
};

// „Für dich“: Sprachaufnahmen ohne ♥ nach 30 Tagen löschen (Text bleibt)
async function cleanupGiftAudio(db) {
  const cutoff = Date.now() - 30 * 24 * 3600 * 1000;
  const old = await db.collection("gifts").where("audioAt", "<", cutoff).get();
  let n = 0;
  for (const d of old.docs) {
    const g = d.data();
    if (g.heart || !g.audio) continue;
    await d.ref.update({ audio: null, audioAt: null, audioGone: true });
    n++;
  }
  console.log(`Aufnahmen entfernt: ${n}`);
}

async function main() {
  if (!rightSlot()) { console.log("Nicht der passende Zeitplan für 11 Uhr – nichts zu tun."); return; }
  admin.initializeApp({ credential: admin.credential.cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT)) });
  const db = admin.firestore();
  try { await cleanupGiftAudio(db); } catch (e) { console.warn("Aufräumen fehlgeschlagen", e.message); }
  const S = loadSentences();
  const today = berlin().date;
  const devices = await db.collection("push").get();
  const states = new Map();
  let sent = 0, removed = 0;

  for (const doc of devices.docs) {
    const { uid, course = "cz", lang } = doc.data();
    if (!uid) continue;
    if (!states.has(uid)) {
      const u = await db.collection("users").doc(uid).get();
      let st = null;
      try { st = u.exists ? JSON.parse(u.data().json) : null; } catch (e) { st = null; }
      states.set(uid, st);
    }
    const state = states.get(uid);
    const c = course === "de" ? "de" : "cz";
    const list = S[c];
    const s = dailySentence(list, state && state[c === "de" ? "sentencesDe" : "sentences"], today);
    const native = (c === "de" ? ["cs", "en"] : ["de", "en"]).includes(lang) ? lang : (c === "de" ? "cs" : "de");
    const title = TITLES[c][native];
    const body = `${s.tg}\n${s[native] || ""}`.trim();
    try {
      await admin.messaging().send({
        token: doc.id,
        data: { title, body, url: APP_URL },
        webpush: {
          headers: { Urgency: "high", TTL: String(6 * 3600) },
          notification: { title, body, icon: APP_URL + (c === "de" ? "icon-de-192.png" : "icon-192.png"), tag: "daily-sentence" },
          fcmOptions: { link: APP_URL },
        },
      });
      sent++;
    } catch (e) {
      const code = e.code || e.errorInfo?.code || "";
      console.warn("Senden fehlgeschlagen:", code, e.message);
      if (code.includes("registration-token-not-registered") || code.includes("invalid-registration-token") || code.includes("invalid-argument")) {
        await doc.ref.delete(); removed++;
      }
    }
  }
  console.log(`Gesendet: ${sent}, entfernte ungültige Geräte: ${removed}, Geräte gesamt: ${devices.size}`);
}

main().catch((e) => { console.error(e); process.exit(1); });
