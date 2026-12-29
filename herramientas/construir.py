#!/usr/bin/env python3
"""Prepara las apps de la serie a partir del motor común.

Uso:  python3 herramientas/construir.py todas          (o el nombre de una carpeta: ataraxia, clasicos, arje…)
 1. En las 15 apps del motor: copia motor/motor.js y motor/base.css dentro de la carpeta de la app.
 2. Escribe sw.js (funciona sin conexión) con la lista real de archivos y la VERSION de config.js.
La carpeta comun/ (quiz, repaso, lectura crítica, retratos, estilos) la enlazan las 17 apps: no se copia.
Si algo cambia en comun/, hay que subir la VERSION de las 17 apps (config.js) y volver a construir todas.
"""
import json, os, re, shutil, sys

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MOTOR = "ataraxia confessio summa rinascita cogito tabularasa luces sapereaude geist sospecha utilidad existencia lenguaje critica abyayala".split()

def construir(app):
    D = RAIZ if app == "arje" else os.path.join(RAIZ, app)
    ident = "paideia" if app == "clasicos" else app
    sube = "" if app == "arje" else "../"
    if app in MOTOR:
        for f in ("motor.js", "base.css"):
            shutil.copy(os.path.join(RAIZ, "motor", f), os.path.join(D, f))
    html = open(os.path.join(D, "index.html"), encoding="utf-8").read()
    enlazados = re.findall(r'<link rel="stylesheet" href="([^"]+)">', html) + re.findall(r'<script src="([^"]+)"', html)
    enlazados = [f for f in enlazados if "aula/" not in f]
    version = re.search(r'VERSION:\s*"([^"]+)"', open(os.path.join(D, "config.js"), encoding="utf-8").read()).group(1)
    archivos = ["./", "index.html", *enlazados, "manifest.webmanifest"]
    archivos += ["fonts/" + f for f in sorted(os.listdir(os.path.join(D, "fonts"))) if f.endswith(".woff2")]
    archivos += ["icons/icon-192.png", "icons/icon-512.png"]
    faltan = [a for a in archivos if a != "./" and not os.path.exists(os.path.join(D, a))]
    if faltan:
        sys.exit(f"{app}: faltan archivos {faltan}")
    sw = f'''/* Service worker de {ident}: permite usar la app sin conexión. Lo genera herramientas/construir.py. */
const VERSION = "{ident}-v{version}";
const ARCHIVOS = {json.dumps(archivos, ensure_ascii=False)};
self.addEventListener("install", e => {{ e.waitUntil(caches.open(VERSION).then(c => c.addAll(ARCHIVOS.map(a => new Request(a, {{ cache: "reload" }}))))); self.skipWaiting(); }});
self.addEventListener("activate", e => {{ e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("{ident}-") && k !== VERSION).map(k => caches.delete(k))))); self.clients.claim(); }});
self.addEventListener("fetch", e => {{
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return; // no tocar Google ni YouTube
  // Red primero (para recibir actualizaciones), caché si no hay internet.
  e.respondWith(fetch(e.request).then(r => {{ if (r.ok) {{ const copia = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copia)); }} return r; }}).catch(() => caches.match(e.request, {{ ignoreSearch: true }})));
}});
'''
    open(os.path.join(D, "sw.js"), "w", encoding="utf-8").write(sw)
    print("ok", ident, version, len(archivos), "archivos")

for a in (["arje", "clasicos", *MOTOR] if sys.argv[1] == "todas" else sys.argv[1:]):
    construir(a)
