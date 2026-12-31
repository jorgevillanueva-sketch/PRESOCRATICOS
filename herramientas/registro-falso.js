/* Registro de mentira: ejecuta los archivos reales de apps-script/ con una hoja de cálculo en memoria.
   Sirve para probar el envío y las notas sin tocar la hoja del docente. No usa internet. */
const fs = require("fs"), path = require("path"), vm = require("vm"), crypto = require("crypto");
const R = path.resolve(__dirname, "../apps-script");
/* Google convierte en número los textos que lo parecen y quita el apóstrofo inicial. */
const celda = v => { if (v === null || v === undefined) return ""; if (typeof v !== "string") return v; if (v[0] === "'") return v.slice(1); return /^-?\d+([.,]\d+)?$/.test(v) && v.length < 15 ? Number(v.replace(",", ".")) : v; };
class Rango {
  constructor(h, f, c, nf = 1, nc = 1) { if (f < 1 || c < 1 || nf < 1 || nc < 1) throw new Error("Rango no válido"); Object.assign(this, { h, f, c, nf, nc }); }
  getValues() { return Array.from({ length: this.nf }, (_, i) => Array.from({ length: this.nc }, (_, j) => (this.h.d[this.f - 1 + i] || [])[this.c - 1 + j] ?? "")); }
  setValues(m) { if (m.length !== this.nf || m.some(r => r.length !== this.nc)) throw new Error("El tamaño de los datos no coincide con el rango"); m.forEach((r, i) => { const k = this.f - 1 + i; while (this.h.d.length <= k) this.h.d.push([]); r.forEach((v, j) => { this.h.d[k][this.c - 1 + j] = celda(v); }); }); return this; }
  setValue(v) { return this.setValues(Array.from({ length: this.nf }, () => Array(this.nc).fill(v))); }
  clearContent() { return this.setValue(""); }
  getRow() { return this.f; }
  createTextFinder(t) { const s = this; return { matchEntireCell() { return this; }, findAll: () => s.getValues().map((r, i) => String(r[0]) === t ? new Rango(s.h, s.f + i, s.c) : 0).filter(Boolean) }; }
}
for (const m of ["setFontWeight", "setBackground", "setFontColor", "setNumberFormat", "setFontStyle", "setDataValidation", "setWrap", "setNote"]) Rango.prototype[m] = function () { return this; };
class Hoja {
  constructor(n) { this.n = n; this.d = []; }
  getName() { return this.n; }
  getLastRow() { for (let i = this.d.length; i > 0; i--) if (this.d[i - 1].some(v => v !== "" && v !== undefined)) return i; return 0; }
  getLastColumn() { return Math.max(0, ...this.d.map(r => { let n = r.length; while (n && (r[n - 1] === "" || r[n - 1] === undefined)) n--; return n; })); }
  getRange(...a) { return typeof a[0] === "string" ? new Rango(this, 1, 1) : new Rango(this, ...a); }
  getDataRange() { return new Rango(this, 1, 1, Math.max(1, this.getLastRow()), Math.max(1, this.getLastColumn())); }
  appendRow(r) { new Rango(this, this.getLastRow() + 1, 1, 1, r.length).setValues([r]); return this; }
  deleteRow(n) { this.d.splice(n - 1, 1); }
  setFrozenRows() { } hideColumns() { } setColumnWidth() { } autoResizeColumns() { }
  setName(n) { this.n = n; return this; }
  clearContents() { this.d = []; return this; }
}
function crear() {
  const hojas = {}, props = {}, cache = {}, activadores = [];
  const libro = { getSheetByName: n => hojas[n] || null, insertSheet: n => hojas[n] = new Hoja(n), getSheets: () => Object.values(hojas), deleteSheet: h => delete hojas[h.n] };
  /* archivos aparte que crea el código (SpreadsheetApp.create): cada uno con sus pestañas */
  const libros = {};
  const nuevoLibro = titulo => {
    const id = "falso-" + crypto.randomUUID(), lista = [new Hoja("Hoja 1")];
    const lb = { id, titulo, lista, getId: () => id, getName: () => titulo, getUrl: () => "https://docs.google.com/spreadsheets/d/" + id + "/edit",
      getSheetByName: n => lista.find(h => h.n === n) || null, insertSheet: n => { const h = new Hoja(n); lista.push(h); return h; }, getSheets: () => lista.slice(),
      ver: n => { const h = lista.find(x => x.n === n); return h ? h.getDataRange().getValues() : []; } };
    return libros[id] = lb;
  };
  const lock = { waitLock() { }, tryLock: () => true, releaseLock() { } };
  const P = { getProperty: k => props[k] ?? null, setProperty: (k, v) => { props[k] = String(v); }, deleteProperty: k => delete props[k], getProperties: () => ({ ...props }) };
  const cadena = f => new Proxy({}, { get: (_, k) => k === "create" ? () => activadores.push({ getHandlerFunction: () => f }) : () => cadena(f) });
  const G = {
    console, SpreadsheetApp: { openById: id => { if (/^falso-/.test(String(id))) { if (!libros[id]) throw new Error("No se encontró el archivo"); return libros[id]; } return libro; }, create: nuevoLibro }, PropertiesService: { getScriptProperties: () => P },
    LockService: { getScriptLock: () => lock, getUserLock: () => lock },
    CacheService: { getScriptCache: () => ({ get: k => cache[k] ?? null, put: (k, v) => { cache[k] = v; }, remove: k => delete cache[k] }) },
    Session: { getScriptTimeZone: () => "America/Bogota" },
    ScriptApp: { getProjectTriggers: () => activadores.slice(), deleteTrigger: t => activadores.splice(activadores.indexOf(t), 1), newTrigger: cadena },
    ContentService: { MimeType: { JSON: 1 }, createTextOutput: t => ({ t, setMimeType() { return this; } }) },
    Utilities: {
      sleep() { }, getUuid: () => crypto.randomUUID(), Charset: { UTF_8: 1 }, DigestAlgorithm: { SHA_256: 1 }, base64Encode: b => Buffer.from(b).toString("base64"),
      computeDigest: (_, t) => crypto.createHash("sha256").update(t).digest(), computeHmacSha256Signature: (t, k) => crypto.createHmac("sha256", k).update(t).digest(),
      formatDate: (d, z, f) => { const p = Object.fromEntries(new Intl.DateTimeFormat("es-CO", { timeZone: z, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(d).map(x => [x.type, x.value])); return f.replace("dd", p.day).replace("MM", p.month).replace("yyyy", p.year).replace("HH", p.hour).replace("mm", p.minute); }
    }
  };
  vm.createContext(G);
  /* como en Google: los archivos comparten las mismas funciones y constantes */
  vm.runInContext(["Code.gs", "Aula.gs"].map(f => fs.readFileSync(path.join(R, f), "utf8")).join("\n"), G);
  const clave = vm.runInContext("CLAVE_MASTER", G);
  const reg = {
    hojas, props, activadores, clave, G, libros, ver: n => hojas[n] ? hojas[n].getDataRange().getValues() : [],
    post: t => G.doPost({ postData: { contents: t } }).t, get: q => G.doGet({ parameter: Object.fromEntries(new URLSearchParams(q)) }).t
  };
  /* para Playwright: contesta como la dirección /exec */
  reg.atender = r => r.fulfill({ status: 200, contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: r.request().method() === "POST" ? reg.post(r.request().postData()) : reg.get(new URL(r.request().url()).search) });
  return reg;
}
module.exports = { crear };
