/* Prueba de punta a punta: registros inventados -> hoja simulada -> modo clase -> planilla .xlsx inventada.
   Comprueba que solo cambien las casillas debidas. No usa internet ni datos reales.
   Uso: node herramientas/angela.js [ancho] [carpeta-de-capturas]   (necesita Playwright, y Python con openpyxl) */
const http = require("http"), fs = require("fs"), os = require("os"), path = require("path"), { execFileSync } = require("child_process"), { chromium } = require("playwright");
const R = path.resolve(__dirname, ".."), ancho = +(process.argv[2] || 390), caps = process.argv[3], T = fs.mkdtempSync(path.join(os.tmpdir(), "angela-")), py = c => execFileSync("python3", ["-c", c], { cwd: T }).toString();
const reg = require("./registro-falso.js").crear(), fallas = [], ok = (c, t) => { if (!c) fallas.push(t); };
const lista = ["ÁLVAREZ PEÑA LUNA", "BARRIOS SOTO TOMÁS", "CANO RÍOS SARA", "DÍAZ MORA IVÁN"];
let n = 0; const ev = (id, nombre, tipo, item, correcto = "", puntaje = "", detalle = "") => ({ id: "e" + n++, fecha: new Date().toISOString(), estudianteId: id, nombre, apodo: "x", grado: "10", grupo: "10B", codigo: "", tipo, item, detalle, correcto, puntaje, xpTotal: 1, nivel: "a" });
const juega = (app, id, nombre, est, exa) => { const e = []; for (let i = 0; i < est; i++) { e.push(ev(id, nombre, "reto", "s" + i, 1), ev(id, nombre, "reflexion", "s" + i, "", "", "¿Qué? ⟶ idea propia número " + i + " de " + id)); for (let k = 0; k < 5; k++) e.push(ev(id, nombre, "respuesta", "s" + i, k < 4 ? 1 : 0)); } if (exa) e.push(ev(id, nombre, "juego", app === "arje" || app === "paideia" ? "oraculo" : "examen", "", exa)); for (let i = 0; i < e.length; i += 150) reg.post(JSON.stringify({ app, eventos: e.slice(i, i + 150) })); };
juega("arje", "1", "Álvarez Peña Luna", 14, 90); juega("arje", "2", "Tomas Barrios Soto", 7, 0); juega("paideia", "1", "Álvarez Peña Luna", 14, 100); juega("arje", "9", "Mora Diaz Ivan Jose", 3, 0); juega("arje", "8", "Profe De Prueba", 14, 100); juega("griego", "1", "Álvarez Peña Luna", 12, 100);
const d = k => new Date(Date.now() + k * 864e5).toISOString().slice(0, 10);
reg.post(JSON.stringify({ accion: "aula_clase_sync", clave: reg.clave, cambios: [{ id: "ajus|1", tipo: "ajus", datos: { periodos: [{ n: 1, desde: d(-20), hasta: d(20) }] } }, ...lista.map((x, i) => ({ id: "est|10B|" + i, tipo: "est", datos: { grupo: "10B", no: String(i + 1), mat: "", nombre: x } }))] }));
reg.G.activarNotas();
py(`
import openpyxl
w=openpyxl.Workbook();h=w.active;h.title='Calificaciones';h['A1']='PLANILLA INVENTADA 10B'
for c,t in {'A9':'Matrícula','B9':'No.','C9':'Nombre','I9':'Académico','S9':'Prom','AB9':'Inas.'}.items(): h[c]=t
for i in range(10): h.cell(10,9+i,i+1)
for i,x in enumerate(${JSON.stringify(lista)}):
    f=11+i;h.cell(f,1,900+i);h.cell(f,2,i+1);h.cell(f,3,x);h.cell(f,20,'=AVERAGE(I%d:R%d)'%(f,f))
h['I12']=2.5;h['L11']=4.4
w.create_sheet('Otra')['A1']='no tocar';w.save('p.xlsx')`);
const TI = { html: "text/html", js: "text/javascript", css: "text/css" };
const srv = http.createServer((q, s) => { let f = path.join(R, decodeURIComponent(q.url.split("?")[0]).replace(/^\/PRESOCRATICOS/, "")); if (f.endsWith("/")) f += "index.html"; fs.readFile(f, (e, b) => { s.writeHead(e ? 404 : 200, { "content-type": TI[f.split(".").pop()] || "application/octet-stream" }); s.end(b); }); });
srv.listen(0, async () => {
  const b = await chromium.launch({ proxy: { server: "http://127.0.0.1:9", bypass: "localhost" } /* nada sale a internet, tampoco al cerrar una página */ }), c = await b.newContext({ viewport: { width: ancho, height: 800 }, serviceWorkers: "block", acceptDownloads: true });
  await c.route(/^https?:\/\/(?!localhost)/, r => r.abort()); await c.route(/^https:\/\/script\.google\.com\//, reg.atender);
  await c.addInitScript(k => { if (!localStorage.getItem("ya")) { localStorage.setItem("ya", 1); localStorage.setItem("arje_clave", k); } }, reg.clave);
  const p = await c.newPage(); p.on("pageerror", e => fallas.push("ERROR " + e.message));
  const foto = async (x, sel) => { if (caps) { fs.mkdirSync(caps, { recursive: true }); await p.locator(sel || "#notasApps").screenshot({ path: path.join(caps, `angela-${ancho}-${x}.png`) }); } };
  await p.goto(`http://localhost:${srv.address().port}/PRESOCRATICOS/aula/clase/#angela`); await p.waitForSelector("#nTraer"); await p.click("#nTraer"); await p.waitForSelector("#nFile"); await foto("notas");
  const bajar = async (nom) => { const [x] = await Promise.all([p.waitForEvent("download"), p.click("#nBajar")]); await x.saveAs(path.join(T, nom)); };
  const dif = nom => JSON.parse(py(`
import openpyxl,json
a=openpyxl.load_workbook('p.xlsx');b=openpyxl.load_workbook('${nom}')
print(json.dumps({s.title+'!'+c.coordinate:[a[s.title][c.coordinate].value,c.value] for s in b for r in s.iter_rows() for c in r if c.value!=a[s.title][c.coordinate].value}))`));
  await p.setInputFiles("#nFile", path.join(T, "p.xlsx")); await p.waitForSelector("#nBajar"); await foto("cruce");
  const texto = await p.innerText("#nPlan"); console.log(texto.slice(0, 900));
  await bajar("b.xlsx"); let x = dif("b.xlsx"); console.log("sin reemplazar:", x);
  ok(Object.keys(x).sort().join() === "Calificaciones!I11,Calificaciones!J11", "cambiaron casillas indebidas: " + Object.keys(x));
  ok(/Mora Diaz Ivan Jose/.test(texto), "no avisa del nombre que no coincide"); ok(!/Prueba/.test(texto), "aparece el estudiante de prueba");
  await p.check("#nReem"); await bajar("c.xlsx"); x = dif("c.xlsx"); console.log("reemplazando:", x); ok(x["Calificaciones!I12"] && x["Calificaciones!I12"][0] === 2.5, "no reemplaza cuando se le pide");
  await p.click("[data-par]"); await bajar("d.xlsx"); x = dif("d.xlsx"); ok(x["Calificaciones!I14"], "no une el nombre parecido cuando el profe lo confirma"); await foto("union");
  await p.selectOption('[data-ncol="0"]', "J"); ok(await p.isDisabled("#nBajar"), "deja mandar dos notas a la misma columna");
  await p.selectOption("#nAsig", "Formación Vital"); const fv = await p.innerText("#nRes"); console.log(fv.slice(0, 300)); ok(/griego/.test(fv) && !/ARJÉ\./.test(fv), "Formación Vital no sale aparte"); await foto("vital");
  const de = await p.evaluate(() => { const w = innerWidth; return document.documentElement.scrollWidth <= w + 1 ? "" : [...document.querySelectorAll("body *")].filter(e => e.getBoundingClientRect().right > w + 1 && !e.closest("[style*=overflow]")).slice(0, 6).map(e => e.tagName + "#" + e.id + "." + e.className + " " + Math.round(e.getBoundingClientRect().right)).join(", ") || "algo"; }); ok(!de, "se desborda: " + de);
  await b.close(); srv.close(); fs.rmSync(T, { recursive: true }); console.log(fallas.length ? "Fallas:\n" + fallas.join("\n") : "Sin fallas."); process.exit(fallas.length ? 1 : 0);
});
