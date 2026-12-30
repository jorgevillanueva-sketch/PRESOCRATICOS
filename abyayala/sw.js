/* Service worker de abyayala: permite usar la app sin conexión. Lo genera herramientas/construir.py. */
const VERSION = "abyayala-v2.0.0";
const ARCHIVOS = ["./", "index.html", "base.css", "../comun/comun.css", "tema.css", "config.js", "../serie.js", "tema.js", "data.js", "retos.js", "escena.js", "chats.js", "juegos.js", "../comun/retratos.js", "../comun/comun.js", "motor.js", "manifest.webmanifest", "fonts/aleg-italic-400-latin-ext.woff2", "fonts/aleg-italic-400-latin.woff2", "fonts/aleg-normal-400-latin-ext.woff2", "fonts/aleg-normal-400-latin.woff2", "fonts/aleg-normal-700-latin-ext.woff2", "fonts/aleg-normal-700-latin.woff2", "fonts/asap-italic-400-latin-ext.woff2", "fonts/asap-italic-400-latin.woff2", "fonts/asap-normal-400-latin-ext.woff2", "fonts/asap-normal-400-latin.woff2", "fonts/asap-normal-600-latin-ext.woff2", "fonts/asap-normal-600-latin.woff2", "fonts/asap-normal-700-latin-ext.woff2", "fonts/asap-normal-700-latin.woff2", "fonts/chivo-normal-400-latin-ext.woff2", "fonts/chivo-normal-400-latin.woff2", "fonts/chivo-normal-800-latin-ext.woff2", "fonts/chivo-normal-800-latin.woff2", "fonts/chivo-normal-900-latin-ext.woff2", "fonts/chivo-normal-900-latin.woff2", "icons/icon-192.png", "icons/icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(ARCHIVOS.map(a => new Request(a, { cache: "reload" }))))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("abyayala-") && k !== VERSION).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return; // no tocar Google ni YouTube
  // Red primero (para recibir actualizaciones), caché si no hay internet.
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const copia = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copia)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
