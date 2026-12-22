/* Service worker : garde l'app disponible hors connexion.
   Change VERSION à chaque mise à jour pour que les téléphones récupèrent la nouvelle version. */
const VERSION = "pdms-2026-12-22-2";
const ASSETS = [
  "./",
  "index.html",
  "app.js",
  "manifest.webmanifest",
  "data/ciqual-2025.json",
  "data/plats-du-monde.json",
  "fonts/inter-latin-400-normal.woff2",
  "fonts/inter-latin-500-normal.woff2",
  "fonts/inter-latin-600-normal.woff2",
  "fonts/inter-latin-700-normal.woff2",
  "fonts/outfit-latin-500-normal.woff2",
  "fonts/outfit-latin-600-normal.woff2",
  "fonts/outfit-latin-700-normal.woff2",
  "icons/apple-touch-icon.png",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/icon-maskable-512.png",
  "vendor/zxing.min.js",
];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(ASSETS.map(u => new Request(u, {cache: "reload"})))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  // Page et code : réseau d'abord (pour les mises à jour), cache si hors connexion ou si le serveur renvoie une erreur
  const page = req.mode === "navigate";
  if (page || new URL(req.url).pathname.endsWith("/app.js")) {
    const cle = page ? "index.html" : "app.js";
    const enCache = () => caches.match(cle, {ignoreSearch: true});
    e.respondWith(fetch(req, {cache: "no-cache"}).then(r => {
      if (!r.ok) return enCache().then(hit => hit || r);
      const copy = r.clone(); caches.open(VERSION).then(c => c.put(cle, copy)); return r;
    }).catch(enCache));
    return;
  }
  // Reste : cache d'abord
  e.respondWith(caches.match(req, {ignoreSearch: true}).then(hit => hit || fetch(req).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
    return r;
  })));
});
