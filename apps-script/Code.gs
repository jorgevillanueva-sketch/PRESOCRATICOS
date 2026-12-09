/**
 * ARJÉ · Registro automático de progreso (Google Apps Script independiente)
 * Guarda cada acción de los estudiantes en la hoja "ARJÉ – Registro de estudiantes"
 * del Drive del docente y entrega los datos al Panel del profe (solo con la clave).
 */

const ID_HOJA = 'PEGUE-AQUI-EL-ID-DE-SU-HOJA';
const CLAVE_MASTER = 'CAMBIE-ESTA-CLAVE';

const COLUMNAS = ['id', 'fecha', 'estudianteId', 'nombre', 'apodo', 'grado', 'grupo', 'codigo',
  'tipo', 'item', 'detalle', 'correcto', 'puntaje', 'xpTotal', 'nivel', 'recibido'];

function libro_() { return SpreadsheetApp.openById(ID_HOJA); }

function hoja_(nombre, encabezados) {
  const l = libro_();
  let h = l.getSheetByName(nombre);
  if (!h) {
    h = l.insertSheet(nombre);
    if (encabezados && encabezados.length) {
      h.appendRow(encabezados);
      h.setFrozenRows(1);
      h.getRange(1, 1, 1, encabezados.length).setFontWeight('bold').setBackground('#2b1055').setFontColor('#ffd166');
    }
  }
  return h;
}

/** Prepara la hoja. Se ejecuta sola la primera vez; también puede ejecutarse a mano. */
function configurar() {
  hoja_('Eventos', COLUMNAS);
  hoja_('Resumen', ['nombre', 'apodo', 'grado', 'grupo', 'codigo', 'xp', 'nivel', 'estaciones superadas',
    'respuestas', 'aciertos', '% aciertos', 'reflexiones', 'minutos', 'primer ingreso', 'último ingreso', 'estudianteId']);
  const h1 = libro_().getSheetByName('Hoja 1') || libro_().getSheetByName('Sheet1');
  if (h1 && libro_().getSheets().length > 2 && h1.getLastRow() === 0) libro_().deleteSheet(h1);
  return 'ok';
}

/** Recibe los registros que envía la app de cada estudiante. */
function doPost(e) {
  try {
    const datos = JSON.parse(e.postData.contents);
    const eventos = (datos.eventos || []).slice(0, 200);
    const h = hoja_('Eventos', COLUMNAS);
    const ahora = new Date();
    const filas = eventos.filter(ev => ev && ev.id && ev.estudianteId)
      .map(ev => COLUMNAS.map(c => c === 'recibido' ? ahora : limpiar_(ev[c])));
    if (filas.length) {
      const lock = LockService.getScriptLock();
      lock.waitLock(25000);
      try {
        h.getRange(h.getLastRow() + 1, 1, filas.length, COLUMNAS.length).setValues(filas);
        actualizarRanking_(eventos);
      } finally { lock.releaseLock(); }
    }
    return json_({ ok: true, guardados: filas.length });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  }
}

/** Panel del profe (con clave) y ranking por apodos (sin datos personales). */
function doGet(e) {
  const p = (e && e.parameter) || {};
  if (p.accion === 'ranking') return json_({ ok: true, ranking: ranking_(p.grupo || '') });
  if (p.clave !== CLAVE_MASTER) return json_({ ok: false, error: 'Clave incorrecta' });
  if (p.accion === 'ping') return json_({ ok: true });
  if (p.accion === 'estudiante') return json_({ ok: true, eventos: eventosDe_(p.id || '') });
  const r = calcular_();
  escribirResumen_(r.estudiantes);
  return json_({ ok: true, estudiantes: r.estudiantes, filosofos: r.filosofos, preguntas: r.preguntas, total: r.total, actualizado: new Date().toISOString() });
}

function filas_() {
  const h = hoja_('Eventos', COLUMNAS);
  const n = h.getLastRow() - 1;
  return n > 0 ? h.getRange(2, 1, n, COLUMNAS.length).getValues() : [];
}

function calcular_() {
  const I = {}; COLUMNAS.forEach((c, i) => I[c] = i);
  const vistos = {}, est = {}, fil = {}, pre = {};
  const v = filas_();
  v.forEach(r => {
    const idEv = r[I.id]; if (vistos[idEv]) return; vistos[idEv] = 1;
    const id = String(r[I.estudianteId]);
    const fecha = r[I.fecha] instanceof Date ? r[I.fecha].toISOString() : String(r[I.fecha]);
    const s = est[id] || (est[id] = { id: id, nombre: '', apodo: '', grado: '', grupo: '', codigo: '', xp: 0, nivel: '', estaciones: {}, resp: 0, ok: 0, refl: 0, seg: 0, primero: fecha, ultimo: fecha, insignias: {} });
    s.nombre = r[I.nombre]; s.apodo = r[I.apodo]; s.grado = String(r[I.grado]); s.grupo = String(r[I.grupo]); s.codigo = String(r[I.codigo]);
    if (Number(r[I.xpTotal]) >= s.xp) { s.xp = Number(r[I.xpTotal]) || 0; s.nivel = r[I.nivel]; }
    if (fecha > s.ultimo) s.ultimo = fecha; if (fecha < s.primero) s.primero = fecha;
    const tipo = r[I.tipo], item = String(r[I.item]), ok = String(r[I.correcto]) === '1';
    if (tipo === 'reto' && ok) s.estaciones[item] = 1;
    if (tipo === 'insignia') s.insignias[item] = 1;
    if (tipo === 'reflexion') s.refl++;
    if (tipo === 'tiempo') s.seg += Number(r[I.puntaje]) || 0;
    if (tipo === 'respuesta') {
      s.resp++; if (ok) s.ok++;
      const f = fil[item] || (fil[item] = { n: 0, ok: 0 }); f.n++; if (ok) f.ok++;
      const q = String(r[I.detalle]); const pq = pre[q] || (pre[q] = { p: q, item: item, n: 0, mal: 0 }); pq.n++; if (!ok) pq.mal++;
    }
  });
  const estudiantes = Object.keys(est).map(k => {
    const s = est[k];
    return { id: s.id, nombre: s.nombre, apodo: s.apodo, grado: s.grado, grupo: s.grupo, codigo: s.codigo, xp: s.xp, nivel: s.nivel,
      estaciones: Object.keys(s.estaciones), insignias: Object.keys(s.insignias), resp: s.resp, ok: s.ok, refl: s.refl,
      minutos: Math.round(s.seg / 60), primero: s.primero, ultimo: s.ultimo };
  });
  const preguntas = Object.keys(pre).map(k => pre[k]).filter(q => q.n >= 3).sort((a, b) => b.mal / b.n - a.mal / a.n).slice(0, 10);
  return { estudiantes: estudiantes, filosofos: fil, preguntas: preguntas, total: Object.keys(vistos).length };
}

function escribirResumen_(lista) {
  const h = hoja_('Resumen', []);
  if (h.getLastRow() > 1) h.getRange(2, 1, h.getLastRow() - 1, Math.max(16, h.getLastColumn())).clearContent();
  const filas = lista.sort((a, b) => (a.grupo + a.nombre).localeCompare(b.grupo + b.nombre)).map(s =>
    [s.nombre, s.apodo, s.grado, s.grupo, s.codigo, s.xp, s.nivel, s.estaciones.length, s.resp, s.ok,
      s.resp ? Math.round(s.ok / s.resp * 100) : '', s.refl, s.minutos, s.primero, s.ultimo, s.id]);
  if (filas.length) h.getRange(2, 1, filas.length, 16).setValues(filas);
}

function eventosDe_(id) {
  if (!id) return [];
  const h = hoja_('Eventos', COLUMNAS);
  const celdas = h.getRange(2, 3, Math.max(1, h.getLastRow() - 1), 1).createTextFinder(id).matchEntireCell(true).findAll();
  return celdas.slice(-400).map(c => {
    const r = h.getRange(c.getRow(), 1, 1, COLUMNAS.length).getValues()[0];
    const o = {}; COLUMNAS.forEach((k, i) => o[k] = r[i] instanceof Date ? r[i].toISOString() : r[i]);
    return o;
  });
}

/** Ranking: solo apodo, grupo y XP. Se guarda por grupo en las propiedades del script,
 *  así no hay que leer toda la hoja cada vez (rápido aunque haya 300 estudiantes). */
function actualizarRanking_(eventos) {
  const props = PropertiesService.getScriptProperties();
  const cambios = {};
  eventos.forEach(ev => {
    if (!ev || !ev.estudianteId) return;
    const g = String(ev.grupo || '').slice(0, 20), xp = Number(ev.xpTotal) || 0;
    const t = cambios[g] || (cambios[g] = JSON.parse(props.getProperty('rk_' + g) || '{}'));
    const prev = t[ev.estudianteId];
    if (!prev || xp >= prev[1]) t[ev.estudianteId] = [String(ev.apodo || 'Anónimo').slice(0, 20), xp];
  });
  Object.keys(cambios).forEach(g => props.setProperty('rk_' + g, JSON.stringify(cambios[g])));
}

function ranking_(grupo) {
  const cache = CacheService.getScriptCache();
  const clave = 'rk2_' + grupo;
  const c = cache.get(clave); if (c) return JSON.parse(c);
  const todas = PropertiesService.getScriptProperties().getProperties();
  const lista = [];
  Object.keys(todas).forEach(k => {
    if (k.indexOf('rk_') !== 0) return;
    const g = k.slice(3); if (grupo && g !== grupo) return;
    const t = JSON.parse(todas[k]);
    Object.keys(t).forEach(id => lista.push({ apodo: t[id][0], grupo: g, xp: t[id][1] }));
  });
  const top = lista.sort((a, b) => b.xp - a.xp).slice(0, 20);
  cache.put(clave, JSON.stringify(top), 60);
  return top;
}

/** Por si hiciera falta: reconstruye el ranking leyendo toda la hoja (ejecutar a mano). */
function reconstruirRanking() {
  const props = PropertiesService.getScriptProperties();
  Object.keys(props.getProperties()).forEach(k => { if (k.indexOf('rk_') === 0) props.deleteProperty(k); });
  const ev = filas_().map(r => { const o = {}; COLUMNAS.forEach((c, i) => o[c] = r[i]); return o; });
  for (let i = 0; i < ev.length; i += 5000) actualizarRanking_(ev.slice(i, i + 5000));
  return 'ok';
}

function limpiar_(x) {
  if (x === null || x === undefined) return '';
  let s = String(x).slice(0, 3000);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
