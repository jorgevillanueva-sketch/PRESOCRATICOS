/* Robot de prueba: recorre una o varias apps como un estudiante, falla a propósito parte de las
   preguntas y avisa de errores, desbordes y textos vacíos. NUNCA envía datos a la hoja del docente.
   Uso: node herramientas/robot.js [apps|todas] [ancho] [corto|completo] [carpeta-de-capturas]
   Con NOTAS=1 manda los registros a una hoja simulada (registro-falso.js, que ejecuta el código real de
   apps-script/) y comprueba que la nota suba paso a paso, sin perder ni repetir nada.
   Necesita Playwright. Las apps se prueban en paralelo, de a cuatro. */
const http = require("http"), fs = require("fs"), path = require("path"), { chromium } = require("playwright");
const R = path.resolve(__dirname, ".."), [, , cual = "todas", ancho = "390", modo = "corto", caps = ""] = process.argv;
const TODAS = "arje clasicos ataraxia confessio summa rinascita cogito tabularasa luces sapereaude geist sospecha utilidad existencia lenguaje critica abyayala".split(" ");
const T = { html: "text/html", js: "text/javascript", css: "text/css", webmanifest: "application/manifest+json", png: "image/png", svg: "image/svg+xml", woff2: "font/woff2", mp3: "audio/mpeg" };
const srv = http.createServer((q, s) => { let f = path.join(R, decodeURIComponent(q.url.split("?")[0]).replace(/^\/PRESOCRATICOS/, "")); if (f.endsWith(path.sep)) f += "index.html"; fs.readFile(f, (e, b) => { if (e) { s.writeHead(404); return s.end(); } s.writeHead(200, { "content-type": T[f.split(".").pop()] || "application/octet-stream" }); s.end(b); }); });
const fallas = [], CON_NOTAS = !!process.env.NOTAS, FILO = CON_NOTAS && require("./registro-falso.js").crear();
if (FILO) FILO.G.activarNotas();
async function probar(b, app, base) {
  const id = app === "clasicos" ? "paideia" : app, dir = app === "arje" ? "" : app + "/";
  const ctx = await b.newContext({ viewport: { width: +ancho, height: +ancho > 800 ? 768 : 760 }, serviceWorkers: "block", reducedMotion: "reduce" });
  await ctx.route(/^https?:\/\/(?!localhost)/, r => r.abort());
  if (FILO) await ctx.route(/^https:\/\/script\.google\.com\//, FILO.atender);
  await ctx.addInitScript(id => { sessionStorage.setItem("arje_clave", "robot"); if (!localStorage.getItem(id + "_estado_v1")) localStorage.setItem(id + "_estado_v1", JSON.stringify({ perfil: { id: "robot", nombre: "Tuerca Robles Ana", apodo: "Tuerca", avatar: "🦉", grado: "10", grupo: "10A", codigo: "" }, ajustes: { sfx: false, musica: false } })); const st = window.setTimeout; window.setTimeout = (f, t, ...a) => st(f, Math.min(t || 0, 5), ...a); }, id);
  const p = await ctx.newPage(), mal = (t) => fallas.push(`${id} · ${t}`);
  p.on("pageerror", e => mal("ERROR " + e.message)); p.on("dialog", d => d.dismiss());
  p.on("response", r => { if (r.status() === 404 && !/favicon/.test(r.url())) mal("404 " + r.url()); });
  await p.goto(base + dir); await p.waitForSelector("#app *");
  const cap = async (n) => { if (caps) { await p.waitForTimeout(150); await p.screenshot({ path: path.join(caps, `${id}-${ancho}-${n}.png`) }); } };
  const revisar = async (n) => {
    const x = await p.evaluate(() => { const o = [], w = document.documentElement.clientWidth; if (document.documentElement.scrollWidth > w + 1) o.push("desborde " + document.documentElement.scrollWidth); const t = document.querySelector("#app").innerText; if (/undefined|\[object|NaN/.test(t)) o.push("texto raro: " + t.match(/.{0,30}(undefined|\[object|NaN).{0,20}/)[0]); if (t.trim().length < 15) o.push("vacía"); return o; });
    x.forEach(e => mal(`${n}: ${e}`));
  };
  const ve = async (h, n) => { await p.evaluate(h => { if (location.hash === h) render(); else location.hash = h; }, h); await p.waitForTimeout(40); await revisar(n || h); };
  /* contesta el quiz abierto; falla 1 de cada 4 */
  const contestar = async (n) => {
    for (let k = 0; k < 80; k++) {
      if (!(await p.$("#zona .opcion:not([disabled]), #zq .opcion:not([disabled])"))) break;
      const r = await p.evaluate((k) => { const z = document.querySelector("#zona"), t = z.querySelector(".pregunta").innerText.trim(), ops = [...z.querySelectorAll(".opcion")], todas = [...ESTS().flatMap(p => p.quiz), ...LEC().flatMap(l => l.q)], q = todas.find(q => q.p.trim().replace(/\s+/g, " ") === t.replace(/\s+/g, " ")); const bien = q ? ops.findIndex(o => o.innerText.trim() === q.o[q.r].trim()) : 0; if (q && bien < 0) return "no veo la correcta: " + t; const cual = k % 4 === 3 ? (bien + 1) % ops.length : Math.max(0, bien); ops[cual].click(); return ""; }, k);
      if (r) mal(`${n}: ${r}`);
      await revisar(n);
      await p.evaluate(() => document.querySelector("#sigQ").click()); await p.waitForTimeout(8);
    }
    await revisar(n + " (final)");
  };
  /* manda lo pendiente, recalcula como el activador de Google y compara con lo que hizo el robot */
  const subidas = [], nota = async (n) => {
    if (!FILO) return;
    for (let k = 0; k < 200 && await p.evaluate(async () => { await enviar(); return E.cola.length; }); k++) await p.waitForTimeout(15);
    FILO.G.notasAlDia({});
    const nom = { arje: "ARJÉ", paideia: "PAIDEÍA", ataraxia: "ATARAXÍA", tabularasa: "TABULA RASA", sapereaude: "SAPERE AUDE", critica: "CRÍTICA", abyayala: "ABYA YALA" }[id] || id.toUpperCase();
    const f = FILO.ver(nom + " – Notas")[1] || [], x = await p.evaluate(() => { const log = E.log, r = log.filter(e => e.tipo === "respuesta"); return { cola: E.cola.length, ev: log.map(e => e.id), est: ESTACIONES.filter(i => E.estaciones[i]?.hecha).length, tot: ESTACIONES.length, resp: r.length, ok: r.filter(e => e.correcto === 1).length, refl: new Set(E.reflexiones.map(z => z.fid)).size, exa: Math.max(0, ...log.filter(e => e.tipo === "juego" && e.item === JUEGOS.at(-1).id).map(e => e.puntaje)) }; });
    const guardados = new Set(FILO.ver(id === "arje" ? "Eventos" : nom + " – Eventos").slice(1).map(r => r[0])), faltan = x.ev.filter(i => !guardados.has(i)).length;
    if (x.cola) mal(`${n}: quedaron ${x.cola} registros sin enviar`); if (faltan) mal(`${n}: ${faltan} registros no llegaron a la hoja`);
    const pa = x.resp ? x.ok / x.resp * Math.min(1, x.resp / (5 * x.tot)) : 0, debe = Math.round((1 + 4 * (.5 * x.est / x.tot + .3 * pa + .1 * Math.min(1, x.refl / x.tot) + .1 * Math.min(1, x.exa / 100))) * 10) / 10;
    if (f[8] !== debe) mal(`${n}: la hoja dice ${f[8]} y debía decir ${debe} (${JSON.stringify({ ...x, ev: x.ev.length })}; hoja: ${f.slice(4, 12).join(" | ")})`);
    subidas.push(f[8]);
  };
  await revisar("inicio"); await cap("inicio");
  for (const h of ["ruta", "juegos", "logros", "perfil", "mapa", "diario", "fuentes", "repaso", "lecturas", "plan", "duelo", "ranking", "glosario", "griego", "editar"]) { if (h === "editar") continue; await ve("#/" + h); if (/ruta|juegos|lecturas|plan|logros|glosario|ranking|perfil/.test(h)) await cap(h); }
  const ids = await p.evaluate(() => ESTACIONES), pasos = app === "arje" ? ["historias", "fragmentos"] : app === "clasicos" ? ["historias", "griego", "video"] : ["historias", "original", "video"];
  for (const [i, e] of ids.entries()) {
    if (modo === "corto" && i % 5 !== 1) continue;
    await ve(`#/f/${e}/chat`); if (i === 1) await cap("previa");
    const pr = await p.$(".previa .opcion"); if (pr) await pr.click(); else mal(e + ": sin «¿Tú qué crees?»");
    for (let k = 0; k < 400 && !(await p.$("#chatFin .btn")); k++) { const o = await p.$(".opciones button"); if (o) await o.click().catch(() => { }); await p.waitForTimeout(12); }
    if (!(await p.$("#chatFin .btn"))) mal(e + ": el chat no termina"); await revisar(e + " chat"); if (i === 1) { await p.evaluate(() => scrollTo(0, 0)); await cap("chat"); }
    for (const s of pasos) { await ve(`#/f/${e}/${s}`); if (i === 1) await cap(s); for (const x of await p.$$("[data-i].oscuro")) await x.click().catch(() => { }); }
    await ve(`#/f/${e}/reto`); if (i === 1) await cap("reto0"); await p.click("#go"); if (i === 1) await cap("reto1"); await contestar(e + " reto");
    if (i === 1) { await p.evaluate(() => scrollTo(0, 0)); await cap("reto2"); }
    const guardo = await p.evaluate((e) => { const c = document.querySelector("#refl"); if (!c) return false; c.value = `Pienso que la idea de ${e} importa porque me ayuda a mirar mi vida con más cuidado y calma.`; guardarReflexion(e); return E.reflexiones.some(r => r.fid === e); }, e); if (!guardo) mal(e + ": no guarda la reflexión"); await nota(e);
  }
  const nl = await p.evaluate(() => LEC().length); if (!nl) mal("sin lecturas críticas");
  for (let i = 0; i < nl; i++) { await ve(`#/lectura/${i}`); if (!i) await cap("lectura"); await p.click("#go"); await contestar("lectura " + i); }
  await p.evaluate(() => { for (const k in E.repaso) E.repaso[k].f = 0; guardar(); }); await ve("#/repaso"); if (await p.$("#go")) { await p.click("#go"); await contestar("repaso"); } else mal("repaso sin preguntas");
  /* escena animada: la abre, la deja correr hasta el final y la cierra */
  await ve("#/escena"); await cap("escena"); await p.click("#verE");
  try { await p.waitForSelector(".ci-fin:not([hidden])", { timeout: 45000 }); await cap("escena-fin"); const x = await p.evaluate(() => { const f = document.querySelector(".ci-fin"); return f.scrollWidth > f.clientWidth + 1 ? "se desborda" : ""; }); if (x) mal("escena: " + x); await p.click(".ci-fin [data-f=x]"); if (!(await p.evaluate(() => E.escena && E.log.some(c => c.tipo === "escena" || c.evento === "escena")))) mal("escena: no quedó registrada"); } catch (e) { mal("escena: no llega al final · " + (await p.evaluate(() => (document.querySelector("#avE") || {}).textContent || ""))); await p.evaluate(() => document.querySelector(".cinema")?.remove()); }
  await ve("#/duelo/ABCD"); await contestar("duelo");
  for (const j of await p.evaluate(() => JUEGOS.map(j => j.id))) { await ve("#/j/" + j); if (modo !== "corto") await cap("j-" + j); }
  const ex = await p.evaluate(() => JUEGOS.at(-1).id); await ve("#/j/" + ex); await p.click("#emp"); await contestar("examen"); await nota("examen");
  await ve("#/"); await cap("inicio2");
  const av = await p.evaluate(() => ({ xp: E.xp, h: ESTACIONES.filter(i => E.estaciones[i]?.hecha).length, cola: E.cola.length, r: Object.keys(E.repaso).length }));
  console.log(id.padEnd(11), `XP ${av.xp} · estaciones ${av.h} · registros en cola ${av.cola} · en repaso ${av.r}`);
  if (FILO) console.log(id.padEnd(11), "notas en la hoja: " + subidas.join(" → "));
  await ctx.close();
}
srv.listen(0, async () => {
  const base = `http://localhost:${srv.address().port}/PRESOCRATICOS/`, b = await chromium.launch({ proxy: { server: "http://127.0.0.1:9", bypass: "localhost" } /* nada sale a internet, tampoco al cerrar una página */ }), cola = cual === "todas" ? TODAS.slice() : cual.split(",");
  if (caps) fs.mkdirSync(caps, { recursive: true });
  await Promise.all(Array.from({ length: 4 }, async () => { while (cola.length) { const a = cola.shift(); try { await probar(b, a, base); } catch (e) { fallas.push(`${a} · SE DETUVO: ${e.message.split("\n")[0]}`); } } }));
  await b.close(); srv.close();
  console.log(fallas.length ? `\n${fallas.length} fallas:\n` + [...new Set(fallas)].join("\n") : "\nSin fallas."); process.exit(fallas.length ? 1 : 0);
});
