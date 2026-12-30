/* Entra como docente en cada app con un registro de mentira (nunca llega a la hoja real) y revisa el panel completo.
   Uso: NODE_PATH=$(npm root -g) node herramientas/profe.js [390] [app,app…] */
const { chromium } = require("playwright"), http = require("http"), fs = require("fs"), path = require("path");
const R = path.join(__dirname, ".."), ancho = +process.argv[2] || 390;
const APPS = (process.argv[3] || "arje,clasicos,ataraxia,confessio,summa,rinascita,cogito,tabularasa,luces,sapereaude,geist,sospecha,utilidad,existencia,lenguaje,critica,abyayala").split(",");
const T = { html: "text/html", js: "text/javascript", css: "text/css" }, ahora = new Date().toISOString();
const srv = http.createServer((q, s) => { let f = path.join(R, decodeURIComponent(q.url.split("?")[0])); if (f.endsWith("/")) f += "index.html"; fs.readFile(f, (e, b) => { s.writeHead(e ? 404 : 200, { "content-type": T[f.split(".").pop()] || "application/octet-stream" }); s.end(b); }); });
srv.listen(0, async () => {
  const b = await chromium.launch({ proxy: { server: "http://127.0.0.1:9", bypass: "localhost" } /* nada sale a internet, tampoco al cerrar una página */ }), base = `http://localhost:${srv.address().port}/`; let mal = 0;
  await Promise.all([1, 2, 3, 4].map(async () => {
    for (let a; a = APPS.shift();) {
      const c = await b.newContext({ viewport: { width: ancho, height: 760 }, serviceWorkers: "block" }), fallas = []; let est = [];
      await c.route(/^https?:\/\/(?!localhost)/, r => {
        const u = new URL(r.request().url()); if (u.host !== "script.google.com") return r.abort();
        const q = k => u.searchParams.get(k), ac = q("accion"), fil = Object.fromEntries(est.map((x, i) => [x, { n: 10, ok: 4 + i % 6 }]));
        const o = ac === "version" ? { ok: true, version: 9 } : ac === "ping" ? { ok: q("clave") === "prueba" } : ac === "estudiante" ? { ok: true, eventos: [{ fecha: ahora, tipo: "reflexion", item: est[0], detalle: "Texto ficticio" }] }
          : { ok: q("clave") === "prueba", actualizado: ahora, total: 2, filosofos: fil, preguntas: [{ item: est[0], p: "Pregunta ficticia", n: 4, mal: 2 }], estudiantes: ["Prueba Ficticia Uno", "Ejemplo Inventado Dos"].map((nombre, i) => ({ id: "f" + i, nombre, apodo: "P" + i, grado: "10", grupo: "10A", codigo: "", xp: 90, nivel: "1", estaciones: est.slice(0, 3), insignias: ["primer_paso"], resp: 10, ok: 7, refl: 1, minutos: 20, primero: ahora, ultimo: ahora })) };
        r.fulfill({ status: 200, headers: { "access-control-allow-origin": "*" }, contentType: "application/json", body: JSON.stringify(o) });
      });
      const p = await c.newPage(); p.on("pageerror", e => fallas.push(e.message));
      const ancha = async d => { const n = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (n > 0) fallas.push(`${d}: desborde ${n}`); };
      try {
        await p.goto(base + (a === "arje" ? "" : a + "/")); est = await p.evaluate(() => ESTACIONES);
        await p.locator('#aula-candado a[href="#/master"]').click({ timeout: 8000 });           // la entrada real: «Soy docente» en el candado
        await p.fill("#mClave", "mala"); await p.press("#mClave", "Enter"); await p.waitForTimeout(250);
        if (!await p.locator("#mClave").count()) fallas.push("entró con una clave mala");
        await p.fill("#mClave", "prueba"); await p.press("#mClave", "Enter"); await p.waitForSelector("tr.click"); await ancha("panel");
        if (await p.locator("#aula-candado").count()) fallas.push("el candado tapa el panel");
        await p.fill("#mBusca", "dos"); await p.waitForTimeout(500); if (await p.locator("tr.click").count() !== 1) fallas.push("la búsqueda no filtra");
        await p.locator("tr.click").first().click(); await p.locator("#det", { hasText: "Texto ficticio" }).waitFor(); await ancha("estudiante");
        await p.click("text=← Panel"); await p.click("text=Salir"); await p.waitForTimeout(200);
        await p.reload(); await p.waitForTimeout(1200); if (await p.locator("#aula-candado").count()) fallas.push("el candado vuelve con la sesión abierta");
      } catch (e) { fallas.push(e.message.split("\n")[0]); }
      if (fallas.length) mal++; console.log(a.padEnd(12), fallas.join(" · ") || "bien"); await c.close();
    }
  }));
  await b.close(); srv.close(); console.log(mal ? `${mal} apps con fallas` : "Sin fallas."); process.exit(mal ? 1 : 0);
});
