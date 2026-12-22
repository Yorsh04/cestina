// Service Worker: Offline-Modus und Satz des Tages als Benachrichtigung (Android und iPhone).
// Online wird immer die neueste Version geladen und gespeichert, offline die gespeicherte benutzt.
const CACHE = "cestina-offline-v6";
const CORE = [
  "./",
  "index.html",
  "css/style.css",
  "manifest.json",
  "manifest-de.json",
  "icon.svg",
  "icon-192.png",
  "icon-512.png",
  "icon-de-192.png",
  "icon-de-512.png",
  "js/words.js",
  "js/words-de.js",
  "js/sentences.js",
  "js/stories.js",
  "js/videos.js",
  "js/videos-de.js",
  "js/grammar.js",
  "js/grammar-de.js",
  "js/course.js",
  "js/i18n.js",
  "js/storage.js",
  "js/srs.js",
  "js/audio-de.js",
  "js/speech.js",
  "js/features.js",
  "js/read.js",
  "js/progress.js",
  "js/firebase-config.js",
  "js/sync.js",
  "js/push.js",
  "js/gift.js",
  "js/voices.js",
  "js/app.js",
];
const AUDIO = "cestina-audio-v1"; // eingebaute deutsche Stimme, wird nur einmal geladen
const CDN = ["https://www.gstatic.com/firebasejs/", "https://fonts.googleapis.com/", "https://fonts.gstatic.com/"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => Promise.all(CORE.map((u) => c.add(u).catch(() => {})))));
  self.skipWaiting();
});
self.addEventListener("activate", (e) => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k !== CACHE && k.startsWith("cestina-offline")) await caches.delete(k);
  await self.clients.claim();
})()));

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin === self.location.origin && url.pathname.includes("/audio/")) e.respondWith(cacheFirst(req, AUDIO));
  else if (url.origin === self.location.origin) e.respondWith(networkFirst(req));
  else if (CDN.some((c) => req.url.startsWith(c))) e.respondWith(cacheFirst(req));
  // Alles andere (Anmeldung, Datenbank) geht normal ins Netz
});

async function networkFirst(req) {
  const cache = await caches.open(CACHE);
  try {
    const res = await fetch(req);
    if (res && res.ok) cache.put(req, res.clone());
    return res;
  } catch (err) {
    const hit = await cache.match(req) || await cache.match(req, { ignoreSearch: true });
    if (hit) return hit;
    if (req.mode === "navigate") return (await cache.match("index.html", { ignoreSearch: true })) || Response.error();
    throw err;
  }
}

async function cacheFirst(req, name = CACHE) {
  const cache = await caches.open(name);
  const hit = await cache.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res && (res.ok || res.type === "opaque")) cache.put(req, res.clone());
  return res;
}

self.addEventListener("push", (event) => {
  let p = {};
  try { p = event.data ? event.data.json() : {}; } catch (e) { p = { data: { body: event.data && event.data.text() } }; }
  const n = p.notification || {};
  const d = p.data || {};
  const title = n.title || d.title || "Čeština";
  const body = n.body || d.body || "";
  const url = d.url || (p.fcmOptions && p.fcmOptions.link) || "./";
  event.waitUntil(self.registration.showNotification(title, {
    body, icon: n.icon || "icon-192.png", badge: n.icon || "icon-192.png", tag: "daily-sentence", data: { url },
  }));
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const url = new URL((event.notification.data && event.notification.data.url) || "./", self.registration.scope).href;
  event.waitUntil((async () => {
    const all = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const c of all) { if (c.url.startsWith(self.registration.scope)) { await c.focus(); return; } }
    await self.clients.openWindow(url);
  })());
});
