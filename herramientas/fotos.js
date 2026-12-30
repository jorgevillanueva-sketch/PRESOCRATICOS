/* Toma los carteles (escena/cartel.jpg) o capturas de las escenas animadas.
   Uso: NODE_PATH=$(npm root -g) node herramientas/fotos.js carteles|ANCHOxALTO CARPETA [frases 0,3,5] [apps…] */
const http = require("http"), fs = require("fs"), path = require("path"), { chromium } = require("playwright");
const R = path.resolve(__dirname, ".."), [, , modo, car, fr = "0", ...apps] = process.argv, T = { html: "text/html", js: "text/javascript", css: "text/css", mp3: "audio/mpeg", jpg: "image/jpeg", png: "image/png", woff2: "font/woff2" };
const TODAS = "arje clasicos ataraxia confessio summa rinascita cogito tabularasa luces sapereaude geist sospecha utilidad existencia lenguaje critica abyayala".split(" ");
const srv = http.createServer((q, s) => { let f = path.join(R, decodeURIComponent(q.url.split("?")[0])); if (f.endsWith(path.sep)) f += "index.html"; fs.readFile(f, (e, b) => { if (e) { s.writeHead(404); return s.end(); } s.writeHead(200, { "content-type": T[f.split(".").pop()] || "application/octet-stream" }); s.end(b); }); });
srv.listen(0, async () => {
  const b = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] }), base = `http://localhost:${srv.address().port}/`, cartel = modo === "carteles", [w, h] = cartel ? [960, 600] : modo.split("x").map(Number);
  const cola = apps.length ? apps : [...TODAS];
  await Promise.all([1, 2, 3].map(async () => { for (let a; (a = cola.shift());) {
    const p = await b.newPage({ viewport: { width: w, height: h } }); p.on("pageerror", e => console.log(a, "ERROR", e.message)); p.on("console", m => m.type() === "error" && !/ERR_|404/.test(m.text()) && console.log(a, m.text()));
    await p.route(/^https?:\/\/(?!localhost)/, r => r.abort()); await p.goto(base + (a === "arje" ? "" : a + "/"));
    await p.evaluate(async (cartel) => { const { abrir } = await import("/comun/cine/cine.js"); const cast = {}; ESCENA.d.forEach(l => cast[l[0]] = { name: nombreEscena(l[0]), color: "#ffd23f" }); window.C = await abrir({ id: "x", ep: ESCENA.t, scene: ESCENA.lugar, story: ESCENA.d, esc: ESCENA, p: ESCENA.p, f: ESCENA.f }, { cast, play() { }, stop() { }, foto: 1, mudo: 1 }); if (cartel) { const s = document.createElement("style"); s.textContent = ".ci-top,.ci-sub,.ci-man,.ci-tit{display:none!important}.cinema{grid-template-rows:1fr!important}"; document.head.append(s); } }, cartel);
    for (const i of fr.split(",")) { await p.waitForTimeout(150); await p.evaluate(i => C.foto(i), +i); await p.waitForTimeout(100); const f = cartel ? path.join(R, a === "arje" ? "" : a, "escena/cartel.jpg") : path.join(car, `${a}-${w}-${i}.png`); await p.screenshot(cartel ? { path: f, type: "jpeg", quality: 78 } : { path: f }); }
    await p.close(); console.log("ok", a); } }));
  await b.close(); srv.close();
});
