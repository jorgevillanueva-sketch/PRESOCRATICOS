/**
 * ARJÉ · Registro de progreso en Google Sheets
 * ------------------------------------------------------------
 * Cómo usarlo (resumen; la guía completa está en GUIA_DOCENTE):
 * 1. Crea una hoja de cálculo nueva en Google Drive.
 * 2. Menú Extensiones > Apps Script. Borra lo que haya y pega este código.
 * 3. Cambia la CLAVE_MASTER de abajo por una clave tuya (no la compartas).
 * 4. Ejecuta una vez la función "configurar" y acepta los permisos.
 * 5. Implementar > Nueva implementación > Tipo: Aplicación web
 *      Ejecutar como: Yo · Quién tiene acceso: Cualquier persona
 * 6. Copia la URL que termina en /exec y pégala en el Modo Master de ARJÉ.
 */

const CLAVE_MASTER = 'CAMBIA-ESTA-CLAVE';

const COLUMNAS = ['id', 'fecha', 'estudianteId', 'nombre', 'grado', 'grupo', 'codigo',
  'tipo', 'item', 'detalle', 'correcto', 'puntaje', 'xpTotal', 'nivel', 'recibido'];

function hoja_(nombre, encabezados) {
  const libro = SpreadsheetApp.getActiveSpreadsheet();
  let h = libro.getSheetByName(nombre);
  if (!h) {
    h = libro.insertSheet(nombre);
    h.appendRow(encabezados);
    h.setFrozenRows(1);
    h.getRange(1, 1, 1, encabezados.length).setFontWeight('bold').setBackground('#14213d').setFontColor('#e9c46a');
  }
  return h;
}

/** Ejecútala una vez para crear las pestañas. */
function configurar() {
  hoja_('Eventos', COLUMNAS);
  hoja_('Resumen', ['estudianteId', 'nombre', 'grado', 'grupo', 'codigo', 'xp', 'nivel',
    'estaciones superadas', 'respuestas', 'aciertos', '% aciertos', 'reflexiones', 'minutos', 'último ingreso']);
  SpreadsheetApp.getActiveSpreadsheet().toast('ARJÉ listo. Ahora: Implementar > Nueva implementación.');
}

/** Recibe los eventos que envía la app de los estudiantes. */
function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const datos = JSON.parse(e.postData.contents);
    const eventos = (datos.eventos || []).slice(0, 200);
    const h = hoja_('Eventos', COLUMNAS);
    // Evita duplicados si la app reenvía un lote
    const ultimas = Math.min(h.getLastRow() - 1, 5000);
    const existentes = new Set(ultimas > 0 ? h.getRange(h.getLastRow() - ultimas + 1, 1, ultimas, 1).getValues().map(r => r[0]) : []);
    const ahora = new Date();
    const filas = eventos
      .filter(ev => ev && ev.id && !existentes.has(ev.id))
      .map(ev => COLUMNAS.map(c => c === 'recibido' ? ahora : limpiar_(ev[c])));
    if (filas.length) h.getRange(h.getLastRow() + 1, 1, filas.length, COLUMNAS.length).setValues(filas);
    if (filas.length) actualizarResumen_();
    return json_({ ok: true, guardados: filas.length });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

/** Entrega los datos al panel Master (solo con la clave correcta). */
function doGet(e) {
  const p = e.parameter || {};
  if (p.clave !== CLAVE_MASTER) return json_({ ok: false, error: 'Clave incorrecta' });
  if (p.accion === 'ping') return json_({ ok: true });
  const h = hoja_('Eventos', COLUMNAS);
  const n = h.getLastRow() - 1;
  const valores = n > 0 ? h.getRange(2, 1, n, COLUMNAS.length).getValues() : [];
  const eventos = valores.map(r => {
    const o = {};
    COLUMNAS.forEach((c, i) => o[c] = r[i] instanceof Date ? r[i].toISOString() : r[i]);
    return o;
  });
  return json_({ ok: true, eventos: eventos });
}

function actualizarResumen_() {
  const h = hoja_('Eventos', COLUMNAS);
  const n = h.getLastRow() - 1;
  if (n <= 0) return;
  const v = h.getRange(2, 1, n, COLUMNAS.length).getValues();
  const idx = {}; COLUMNAS.forEach((c, i) => idx[c] = i);
  const est = {};
  v.forEach(r => {
    const id = r[idx.estudianteId];
    const s = est[id] || (est[id] = { nombre: '', grado: '', grupo: '', codigo: '', xp: 0, nivel: '', est: {}, resp: 0, ok: 0, refl: 0, seg: 0, ultimo: '' });
    s.nombre = r[idx.nombre]; s.grado = r[idx.grado]; s.grupo = r[idx.grupo]; s.codigo = r[idx.codigo];
    if (Number(r[idx.xpTotal]) >= s.xp) { s.xp = Number(r[idx.xpTotal]); s.nivel = r[idx.nivel]; }
    const tipo = r[idx.tipo];
    if (tipo === 'reto' && String(r[idx.correcto]) === '1') s.est[r[idx.item]] = true;
    if (tipo === 'respuesta') { s.resp++; if (String(r[idx.correcto]) === '1') s.ok++; }
    if (tipo === 'reflexion') s.refl++;
    if (tipo === 'tiempo') s.seg += Number(r[idx.puntaje]) || 0;
    const f = String(r[idx.fecha]); if (f > s.ultimo) s.ultimo = f;
  });
  const filas = Object.keys(est).map(id => {
    const s = est[id];
    return [id, s.nombre, s.grado, s.grupo, s.codigo, s.xp, s.nivel, Object.keys(s.est).length, s.resp, s.ok,
      s.resp ? Math.round(s.ok / s.resp * 100) : '', s.refl, Math.round(s.seg / 60), s.ultimo];
  });
  const r = hoja_('Resumen', []);
  if (r.getLastRow() > 1) r.getRange(2, 1, r.getLastRow() - 1, r.getLastColumn()).clearContent();
  if (filas.length) r.getRange(2, 1, filas.length, filas[0].length).setValues(filas);
}

function limpiar_(x) {
  if (x === null || x === undefined) return '';
  let s = String(x).slice(0, 3000);
  if (/^[=+\-@]/.test(s)) s = "'" + s; // evita fórmulas inyectadas en la hoja
  return s;
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
