/* Service worker de PAIDEÍA: permite usarla sin conexión. Cambia VERSION al actualizar. */
const VERSION = "paideia-v1.0.0";
const ARCHIVOS = ["./", "index.html", "styles.css", "app.js", "data.js", "chats.js", "config.js", "manifest.webmanifest",
  "fonts/fredoka-latin.woff2", "fonts/cinzel-latin.woff2", "fonts/cinzel-latinext.woff2", "fonts/didot-greekext.woff2", "fonts/didot-greek.woff2", "fonts/didot-latin.woff2",
  "icons/icon-192.png", "icons/icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(ARCHIVOS))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("paideia-") && k !== VERSION).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return; // no tocar Google ni YouTube
  // Red primero (para recibir actualizaciones), caché si no hay internet.
  e.respondWith(fetch(e.request).then(r => { const copia = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copia)); return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
