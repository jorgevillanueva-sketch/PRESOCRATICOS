/* Service worker de arje: permite usar la app sin conexión. Lo genera herramientas/construir.py. */
const VERSION = "arje-v3.0.0";
const ARCHIVOS = ["./", "index.html", "comun/comun.css", "styles.css", "config.js", "data.js", "retos.js", "escena.js", "chats.js", "comun/retratos.js", "comun/comun.js", "app.js", "manifest.webmanifest", "fonts/fredoka-latin.woff2", "icons/icon-192.png", "icons/icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(ARCHIVOS.map(a => new Request(a, { cache: "reload" }))))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("arje-") && k !== VERSION).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return; // no tocar Google ni YouTube
  // Red primero (para recibir actualizaciones), caché si no hay internet.
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const copia = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copia)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
