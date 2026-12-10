/* Service worker de ataraxia: permite usar la app sin conexión. Lo genera herramientas/construir.py. */
const VERSION = "ataraxia-v1.0.0";
const ARCHIVOS = ["./", "index.html", "base.css", "tema.css", "config.js", "tema.js", "data.js", "chats.js", "juegos.js", "motor.js", "manifest.webmanifest", "../serie.js", "fonts/cormorant-italic-latin-ext.woff2", "fonts/cormorant-italic-latin.woff2", "fonts/cormorant-normal-latin-ext.woff2", "fonts/cormorant-normal-latin.woff2", "fonts/didot-greek.woff2", "fonts/didot-greekext.woff2", "fonts/didot-latin.woff2", "fonts/nunito-normal-latin-ext.woff2", "fonts/nunito-normal-latin.woff2", "icons/icon-192.png", "icons/icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(ARCHIVOS))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("ataraxia-") && k !== VERSION).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return; // no tocar Google ni YouTube
  // Red primero (para recibir actualizaciones), caché si no hay internet.
  e.respondWith(fetch(e.request).then(r => { const copia = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copia)); return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
