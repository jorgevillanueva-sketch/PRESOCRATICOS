/* Aula de Filosofía. Para publicar cambios, sube VERSION. */
const VERSION = "aula-2027.5";
const BASICO = ["./", "index.html", "contenido.js", "aperturas.js", "candado.js", "cuenta.js", "clase/plan2027.js", "manifest.webmanifest", "../fonts/fredoka-latin.woff2", "../icons/icon-192.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(BASICO)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("aula-") && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || !u.pathname.includes("/aula/") && !u.pathname.includes("/fonts/") && !/\/icons\//.test(u.pathname)) return;
  // Red primero (contenido fresco); si no hay señal, lo guardado.
  e.respondWith(fetch(e.request).then(r => { const copia = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copia)); return r; })
    .catch(() => caches.match(e.request).then(r => r || caches.match("index.html"))));
});
