#!/usr/bin/env python3
"""Prepara una app de la serie a partir del motor común.

Uso:  python3 herramientas/construir.py <carpeta>   (por ejemplo: ataraxia)
 1. Copia motor/motor.js y motor/base.css dentro de la carpeta de la app.
 2. Escribe sw.js (funciona sin conexión) con la lista real de archivos y la VERSION de config.js.
 3. Genera /tmp/vista-previa-<carpeta>.html: un solo archivo con todo incrustado (para el artefacto).
"""
import base64, os, re, shutil, sys

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
app = sys.argv[1]
D = os.path.join(RAIZ, app)
for f in ("motor.js", "base.css"):
    shutil.copy(os.path.join(RAIZ, "motor", f), os.path.join(D, f))

version = re.search(r'VERSION:\s*"([^"]+)"', open(os.path.join(D, "config.js"), encoding="utf-8").read()).group(1)
archivos = ["./", "index.html", "base.css", "tema.css", "config.js", "tema.js", "data.js", "chats.js", "juegos.js", "motor.js", "manifest.webmanifest", "../serie.js"]
archivos += ["fonts/" + f for f in sorted(os.listdir(os.path.join(D, "fonts")))]
archivos += ["icons/icon-192.png", "icons/icon-512.png"]
sw = f'''/* Service worker de {app}: permite usar la app sin conexión. Lo genera herramientas/construir.py. */
const VERSION = "{app}-v{version}";
const ARCHIVOS = {archivos!r};
self.addEventListener("install", e => {{ e.waitUntil(caches.open(VERSION).then(c => c.addAll(ARCHIVOS))); self.skipWaiting(); }});
self.addEventListener("activate", e => {{ e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("{app}-") && k !== VERSION).map(k => caches.delete(k))))); self.clients.claim(); }});
self.addEventListener("fetch", e => {{
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return; // no tocar Google ni YouTube
  // Red primero (para recibir actualizaciones), caché si no hay internet.
  e.respondWith(fetch(e.request).then(r => {{ const copia = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copia)); return r; }}).catch(() => caches.match(e.request, {{ ignoreSearch: true }})));
}});
'''.replace("'", '"')
open(os.path.join(D, "sw.js"), "w", encoding="utf-8").write(sw)

# Vista previa: todo en un solo HTML
html = open(os.path.join(D, "index.html"), encoding="utf-8").read()
def css(nombre):
    t = open(os.path.join(D, nombre), encoding="utf-8").read()
    def fuente(m):
        b = base64.b64encode(open(os.path.join(D, m.group(1)), "rb").read()).decode()
        return f"url(data:font/woff2;base64,{b})"
    return re.sub(r"url\((fonts/[^)]+\.woff2)\)", fuente, t)
html = re.sub(r'<link rel="preload"[^>]*>\n?', "", html)
html = re.sub(r'<link rel="(manifest|icon|apple-touch-icon)"[^>]*>\n?', "", html)
html = re.sub(r'<link rel="stylesheet" href="([^"]+)">', lambda m: "<style>\n" + css(m.group(1)) + "\n</style>", html)
def js(m):
    ruta = os.path.normpath(os.path.join(D, m.group(1)))
    return "<script>\n" + open(ruta, encoding="utf-8").read().replace("</script", "<\\/script") + "\n</script>"
html = re.sub(r'<script src="([^"]+)"></script>', js, html)
salida = os.path.join("/tmp", f"vista-previa-{app}.html")
open(salida, "w", encoding="utf-8").write(html)
print("ok", app, version, len(archivos), "archivos ·", salida, round(len(html) / 1024), "KB")
