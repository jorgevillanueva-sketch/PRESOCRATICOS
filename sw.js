/* Service worker: permite usar ARJÉ sin conexión. Cambia VERSION al actualizar. */
const VERSION = "arje-v2.0.0";
const ARCHIVOS = ["./", "index.html", "styles.css", "app.js", "data.js", "chats.js", "fonts/fredoka-latin.woff2", "config.js", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(ARCHIVOS))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("arje-") && k !== VERSION).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return; // no tocar Google Apps Script
  // Red primero (para recibir actualizaciones), caché si no hay internet.
  e.respondWith(fetch(e.request).then(r => { const copia = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copia)); return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
