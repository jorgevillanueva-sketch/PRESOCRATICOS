/**
 * Registro automático de progreso de la serie de apps de filosofía (Google Apps Script independiente)
 * VERSIÓN 4 (universal). Guarda cada acción de los estudiantes en la hoja "ARJÉ – Registro de estudiantes"
 * del Drive del docente y entrega los datos al Panel del profe (solo con la clave).
 * - ARJÉ (presocráticos) usa las pestañas "Eventos" y "Resumen" (igual que antes).
 * - Cada app nueva usa sus propias pestañas, que se crean SOLAS la primera vez que llega un dato:
 *   "PAIDEÍA – Eventos", "ATARAXÍA – Eventos", "SUMMA – Eventos", etc.
 * Misma clave del profe para todas las apps. No hay que volver a pegar este código cuando salga una app nueva.
 * VERSIÓN 5: además calcula una NOTA de 1,0 a 5,0 por estudiante y app, en las pestañas "<APP> – Notas",
 * según las fechas y porcentajes que el docente escribe en la pestaña "Notas – Configuración".
 * BLOQUE DE NOTAS v6 (15/12/2026): columnas "aciertos que cuentan %" y "revisar"; escala del PEI
 * INTECSA 2026-2030 (Superior desde 4,8); reflexiones esperadas = una por estación.
 * VERSIÓN 6 DEL CARTERO (18/12/2026): cuentas del Aula de Filosofía en el archivo aparte Aula.gs.
 * BLOQUE DE NOTAS v7 (17/12/2026): una reflexión cuenta solo si es de un filósofo nuevo Y su texto no
 * repite otra reflexión del mismo estudiante. "revisar" avisa si dos estudiantes entregan el mismo texto.
 */

const VERSION_CARTERO = 6;   // 6 = incluye las cuentas del Aula (archivo Aula.gs)
/** Nombre bonito de cada app (las que no estén aquí también funcionan: se usa su código en mayúsculas). */
const APPS = { arje: 'ARJÉ', paideia: 'PAIDEÍA', ataraxia: 'ATARAXÍA', confessio: 'CONFESSIO', summa: 'SUMMA',
  rinascita: 'RINASCITA', cogito: 'COGITO', tabularasa: 'TABULA RASA', luces: 'LUCES', sapereaude: 'SAPERE AUDE',
  geist: 'GEIST', sospecha: 'SOSPECHA', utilidad: 'UTILIDAD', existencia: 'EXISTENCIA', lenguaje: 'LENGUAJE',
  critica: 'CRÍTICA', abyayala: 'ABYA YALA' };
/** Pestañas y prefijo del ranking de cada app. */
function conf_(app) {
  app = String(app || 'arje').toLowerCase();
  if (app === 'arje' || !/^[a-z]{3,16}$/.test(app)) return { eventos: 'Eventos', resumen: 'Resumen', rk: 'rk_' };
  if (app === 'paideia') return { eventos: 'PAIDEÍA – Eventos', resumen: 'PAIDEÍA – Resumen', rk: 'rkp_' };
  const n = APPS[app] || app.toUpperCase();
  return { eventos: n + ' – Eventos', resumen: n + ' – Resumen', rk: 'rk.' + app + '_' };
}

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
  ['arje', 'paideia'].forEach(a => { hoja_(conf_(a).eventos, COLUMNAS); hoja_(conf_(a).resumen, ENC_RESUMEN); });
  const h1 = libro_().getSheetByName('Hoja 1') || libro_().getSheetByName('Sheet1');
  if (h1 && libro_().getSheets().length > 2 && h1.getLastRow() === 0) libro_().deleteSheet(h1);
  return 'ok';
}
const ENC_RESUMEN = ['nombre', 'apodo', 'grado', 'grupo', 'codigo', 'xp', 'nivel', 'estaciones superadas',
    'respuestas', 'aciertos', '% aciertos', 'reflexiones', 'minutos', 'primer ingreso', 'último ingreso', 'estudianteId'];

/** Recibe los registros que envía la app de cada estudiante. */
function doPost(e) {
  try {
    const datos = JSON.parse(e.postData.contents);
    if (String(datos.accion || '').indexOf('aula_') === 0) return aula_(datos);   // AULA (archivo Aula.gs)
    const eventos = (datos.eventos || []).slice(0, 200);
    const C = conf_(datos.app);
    const h = hoja_(C.eventos, COLUMNAS);
    const ahora = new Date();
    const filas = eventos.filter(ev => ev && ev.id && ev.estudianteId)
      .map(ev => COLUMNAS.map(c => c === 'recibido' ? ahora : limpiar_(ev[c])));
    if (filas.length) {
      const lock = LockService.getScriptLock();
      lock.waitLock(25000);
      try {
        h.getRange(h.getLastRow() + 1, 1, filas.length, COLUMNAS.length).setValues(filas);
        actualizarRanking_(eventos, C.rk);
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
  if (p.accion === 'aula_config') return aula_(p);   // AULA (archivo Aula.gs)
  const C = conf_(p.app);
  if (p.accion === 'version') return json_({ ok: true, version: VERSION_CARTERO, apps: Object.keys(APPS) });
  if (p.accion === 'ranking') return json_({ ok: true, ranking: ranking_(p.grupo || '', C.rk) });
  if (p.clave !== CLAVE_MASTER) return json_({ ok: false, error: 'Clave incorrecta' });
  if (p.accion === 'ping') return json_({ ok: true });
  if (p.accion === 'estudiante') return json_({ ok: true, eventos: eventosDe_(p.id || '', C.eventos) });
  const r = calcular_(C.eventos);
  escribirResumen_(r.estudiantes, C.resumen);
  try { escribirNotas_(String(p.app || 'arje').toLowerCase()); } catch (err) { }
  return json_({ ok: true, estudiantes: r.estudiantes, filosofos: r.filosofos, preguntas: r.preguntas, total: r.total, actualizado: new Date().toISOString() });
}

function filas_(pestana) {
  const h = hoja_(pestana || 'Eventos', COLUMNAS);
  const n = h.getLastRow() - 1;
  return n > 0 ? h.getRange(2, 1, n, COLUMNAS.length).getValues() : [];
}

function calcular_(pestana) {
  const I = {}; COLUMNAS.forEach((c, i) => I[c] = i);
  const vistos = {}, est = {}, fil = {}, pre = {};
  const v = filas_(pestana);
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

function escribirResumen_(lista, pestana) {
  const h = hoja_(pestana || 'Resumen', ENC_RESUMEN);
  if (h.getLastRow() > 1) h.getRange(2, 1, h.getLastRow() - 1, Math.max(16, h.getLastColumn())).clearContent();
  const filas = lista.sort((a, b) => (a.grupo + a.nombre).localeCompare(b.grupo + b.nombre)).map(s =>
    [s.nombre, s.apodo, s.grado, s.grupo, s.codigo, s.xp, s.nivel, s.estaciones.length, s.resp, s.ok,
      s.resp ? Math.round(s.ok / s.resp * 100) : '', s.refl, s.minutos, s.primero, s.ultimo, s.id]);
  if (filas.length) h.getRange(2, 1, filas.length, 16).setValues(filas);
}

function eventosDe_(id, pestana) {
  if (!id) return [];
  const h = hoja_(pestana || 'Eventos', COLUMNAS);
  const celdas = h.getRange(2, 3, Math.max(1, h.getLastRow() - 1), 1).createTextFinder(id).matchEntireCell(true).findAll();
  return celdas.slice(-400).map(c => {
    const r = h.getRange(c.getRow(), 1, 1, COLUMNAS.length).getValues()[0];
    const o = {}; COLUMNAS.forEach((k, i) => o[k] = r[i] instanceof Date ? r[i].toISOString() : r[i]);
    return o;
  });
}

/** Ranking: solo apodo, grupo y XP. Se guarda por grupo en las propiedades del script,
 *  así no hay que leer toda la hoja cada vez (rápido aunque haya 300 estudiantes). */
function actualizarRanking_(eventos, pref) {
  pref = pref || 'rk_';
  const props = PropertiesService.getScriptProperties();
  const cambios = {};
  eventos.forEach(ev => {
    if (!ev || !ev.estudianteId) return;
    const g = String(ev.grupo || '').slice(0, 20), xp = Number(ev.xpTotal) || 0;
    const t = cambios[g] || (cambios[g] = JSON.parse(props.getProperty(pref + g) || '{}'));
    const prev = t[ev.estudianteId];
    if (!prev || xp >= prev[1]) t[ev.estudianteId] = [String(ev.apodo || 'Anónimo').slice(0, 20), xp];
  });
  Object.keys(cambios).forEach(g => props.setProperty(pref + g, JSON.stringify(cambios[g])));
}

function ranking_(grupo, pref) {
  pref = pref || 'rk_';
  const cache = CacheService.getScriptCache();
  const clave = 'rk3_' + pref + grupo;
  const c = cache.get(clave); if (c) return JSON.parse(c);
  const todas = PropertiesService.getScriptProperties().getProperties();
  const lista = [];
  Object.keys(todas).forEach(k => {
    if (k.indexOf(pref) !== 0) return;
    const g = k.slice(pref.length); if (grupo && g !== grupo) return;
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
  Object.keys(APPS).forEach(a => {
    const C = conf_(a);
    Object.keys(props.getProperties()).forEach(k => { if (k.indexOf(C.rk) === 0) props.deleteProperty(k); });
    const ev = filas_(C.eventos).map(r => { const o = {}; COLUMNAS.forEach((c, i) => o[c] = r[i]); return o; });
    for (let i = 0; i < ev.length; i += 5000) actualizarRanking_(ev.slice(i, i + 5000), C.rk);
  });
  return 'ok';
}

/* ============================== NOTAS (1,0 a 5,0) ==============================
 * El docente edita la pestaña "Notas – Configuración" (se crea sola): para cada app, la fecha de inicio,
 * la fecha límite y el peso de cada parte. La nota se calcula así:
 *   estaciones superadas / estaciones de la app ........ peso «estaciones»
 *   % de respuestas correctas en retos y juegos ......... peso «aciertos»
 *     (proporcional a cuánto respondió: se esperan al menos 5 respuestas por estación)
 *   reflexiones escritas / reflexiones esperadas ........ peso «reflexiones»
 *   mejor resultado en el examen final .................. peso «examen»
 *   nota = 1 + 4 × (promedio ponderado)   → 1,0 si no hizo nada; 5,0 si lo hizo todo y bien.
 * Solo cuenta lo que el estudiante hizo entre la fecha de inicio y la fecha límite (si están escritas).
 * Las notas se actualizan solas cada vez que el docente abre el Panel del profe de esa app,
 * y también al ejecutar actualizarNotas() (o cada hora, si se ejecutó una vez activarNotasCadaHora()).
 */
const CONF_NOTAS = 'Notas – Configuración';
const ENC_CONF = ['app', 'nombre', 'estaciones de la app', 'id del examen', 'fecha de inicio', 'fecha límite',
  'peso estaciones %', 'peso aciertos %', 'peso reflexiones %', 'peso examen %', 'reflexiones esperadas'];
const ESTACIONES = { arje: 14, paideia: 14, ataraxia: 14, confessio: 14, summa: 14, rinascita: 14, cogito: 14, tabularasa: 14,
  luces: 14, sapereaude: 15, geist: 14, sospecha: 15, utilidad: 14, existencia: 14, lenguaje: 14, critica: 14, abyayala: 14 };
/* Escala de valoración institucional, PEI INTECSA 2026-2030 (V.08-03-2026). */
const DESEMPENOS = [['Superior', 4.8], ['Alto', 4.0], ['Básico', 3.0], ['Bajo', 1.0]];

function confNotas_() {
  const l = libro_();
  let h = l.getSheetByName(CONF_NOTAS);
  if (!h) {
    h = l.insertSheet(CONF_NOTAS);
    h.getRange(1, 1, 1, ENC_CONF.length).setValues([ENC_CONF]).setFontWeight('bold').setBackground('#2b1055').setFontColor('#ffd166');
    const filas = Object.keys(ESTACIONES).map(a => [a, APPS[a] || a.toUpperCase(), ESTACIONES[a],
      (a === 'arje' || a === 'paideia') ? 'oraculo' : 'examen', '', '', 50, 30, 10, 10, ESTACIONES[a]]);
    h.getRange(2, 1, filas.length, ENC_CONF.length).setValues(filas);
    h.getRange(2, 5, filas.length, 2).setNumberFormat('dd/mm/yyyy');
    h.setFrozenRows(1);
    const c = ENC_CONF.length + 2;
    h.getRange(1, c, 1, 2).setValues([['desempeño', 'desde la nota']]).setFontWeight('bold').setBackground('#2b1055').setFontColor('#ffd166');
    h.getRange(2, c, DESEMPENOS.length, 2).setValues(DESEMPENOS);
    h.getRange(DESEMPENOS.length + 3, c, 3, 1).setValues([['Ajuste los desempeños al SIEE de su colegio.'],
      ['Escriba las fechas como 15/02/2027.'], ['Si deja las fechas vacías, cuenta todo.']]).setFontStyle('italic');
  }
  return h;
}

function leerConf_(app) {
  const h = confNotas_();
  const v = h.getRange(2, 1, Math.max(1, h.getLastRow() - 1), ENC_CONF.length).getValues();
  const f = v.find(r => String(r[0]).trim().toLowerCase() === app);
  const c = ENC_CONF.length + 2;
  const d = h.getRange(2, c, DESEMPENOS.length, 2).getValues().filter(r => r[0] !== '' && r[1] !== '')
    .map(r => [String(r[0]), Number(String(r[1]).replace(',', '.'))]).sort((a, b) => b[1] - a[1]);
  const num = (x, def) => { const n = Number(String(x).replace(',', '.')); return isNaN(n) || x === '' ? def : n; };
  const fecha = (x, fin) => { if (!x) return null; const t = x instanceof Date ? new Date(x) : new Date(String(x)); if (isNaN(t)) return null; if (fin) t.setHours(23, 59, 59, 999); return t; };
  if (!f) return { estaciones: ESTACIONES[app] || 14, examen: 'examen', ini: null, fin: null, pe: 50, pa: 30, pr: 10, px: 10, refl: ESTACIONES[app] || 14, desempenos: d.length ? d : DESEMPENOS };
  return { estaciones: num(f[2], 14), examen: String(f[3] || 'examen'), ini: fecha(f[4], false), fin: fecha(f[5], true),
    pe: num(f[6], 50), pa: num(f[7], 30), pr: num(f[8], 10), px: num(f[9], 10), refl: Math.max(1, num(f[10], ESTACIONES[app] || 14)), desempenos: d.length ? d : DESEMPENOS };
}

function notasDe_(app) {
  const K = leerConf_(app), C = conf_(app);
  const I = {}; COLUMNAS.forEach((c, i) => I[c] = i);
  const gracia = K.fin ? new Date(K.fin.getTime() + 48 * 3600 * 1000) : null; /* 2 días para que lleguen datos guardados sin internet */
  const norma = t => String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9ñ]+/g, ' ').trim();
  const vistos = {}, est = {}, autores = {};
  filas_(C.eventos).forEach(r => {
    const idEv = r[I.id]; if (vistos[idEv]) return; vistos[idEv] = 1;
    const f = r[I.fecha] instanceof Date ? r[I.fecha] : new Date(String(r[I.fecha]));
    const rec = r[I.recibido] instanceof Date ? r[I.recibido] : new Date(String(r[I.recibido]));
    const id = String(r[I.estudianteId]);
    const s = est[id] || (est[id] = { nombre: '', grado: '', grupo: '', codigo: '', est: {}, resp: 0, ok: 0, refl: 0, exa: 0, rItem: {}, rTexto: {}, repetidas: 0 });
    s.nombre = r[I.nombre]; s.grado = String(r[I.grado]); s.grupo = String(r[I.grupo]); s.codigo = String(r[I.codigo]);
    if (K.ini && f < K.ini) return;
    if (K.fin && (f > K.fin || (!isNaN(rec) && rec > gracia))) return;
    const tipo = r[I.tipo], item = String(r[I.item]), ok = String(r[I.correcto]) === '1';
    if (tipo === 'reto' && ok) s.est[item] = 1;
    if (tipo === 'respuesta') { s.resp++; if (ok) s.ok++; }
    if (tipo === 'reflexion') {
      const det = String(r[I.detalle]), k = norma(det.indexOf('⟶') >= 0 ? det.split('⟶').pop() : det);
      if (s.rTexto[k]) s.repetidas++;                       /* texto repetido: no cuenta */
      else if (!s.rItem[item]) { s.rItem[item] = 1; s.refl++; } /* cada filósofo cuenta una sola vez */
      s.rTexto[k] = 1;
      if (k.length >= 20) (autores[k] || (autores[k] = {}))[id] = 1;
    }
    if (tipo === 'juego' && item === K.examen) s.exa = Math.max(s.exa, Number(r[I.puntaje]) || 0);
    if (tipo === 'insignia' && item === K.examen) s.exa = Math.max(s.exa, 80);
  });
  const copiados = {};
  Object.keys(autores).forEach(k => { const ids = Object.keys(autores[k]); if (ids.length > 1) ids.forEach(x => copiados[x] = (copiados[x] || 0) + 1); });
  const total = K.pe + K.pa + K.pr + K.px || 1;
  return Object.keys(est).map(id => {
    const s = est[id], ne = Object.keys(s.est).length;
    const pe = Math.min(1, ne / K.estaciones), pa = s.resp ? (s.ok / s.resp) * Math.min(1, s.resp / (5 * K.estaciones)) : 0, pr = Math.min(1, s.refl / K.refl), px = Math.min(1, s.exa / 100);
    const nota = Math.round((1 + 4 * (K.pe * pe + K.pa * pa + K.pr * pr + K.px * px) / total) * 10) / 10;
    const d = (K.desempenos.find(x => nota >= x[1]) || K.desempenos[K.desempenos.length - 1])[0];
    const alertas = [];
    if (s.exa > 0 && s.resp < 5) alertas.push('examen sin actividad');
    if (ne > 0 && s.resp < ne * 3) alertas.push('estaciones con pocas respuestas');
    if (s.repetidas) alertas.push(s.repetidas + ' reflexión(es) repetida(s), no cuentan');
    if (copiados[id]) alertas.push(copiados[id] + ' reflexión(es) igual(es) a la de otro estudiante');
    return [s.grupo, s.nombre, s.codigo, s.grado, ne + ' de ' + K.estaciones, s.resp ? Math.round(s.ok / s.resp * 100) : 0, s.refl, Math.round(s.exa), nota, d,
      Math.round(pa * 100), alertas.join('; ')];
  }).sort((a, b) => (a[0] + a[1]).localeCompare(b[0] + b[1]));
}

const ENC_NOTAS = ['grupo', 'nombre', 'código', 'grado', 'estaciones', '% aciertos', 'reflexiones', 'examen %', 'NOTA', 'desempeño',
  'aciertos que cuentan %', 'revisar'];
function escribirNotas_(app) {
  const filas = notasDe_(app);
  const n = APPS[app] || (app === 'arje' ? 'ARJÉ' : app.toUpperCase());
  const h = hoja_(n + ' – Notas', ENC_NOTAS);
  h.getRange(1, 1, 1, Math.max(ENC_NOTAS.length + 2, h.getLastColumn())).clearContent();
  h.getRange(1, 1, 1, ENC_NOTAS.length).setValues([ENC_NOTAS]).setFontWeight('bold').setBackground('#2b1055').setFontColor('#ffd166');
  if (h.getLastRow() > 1) h.getRange(2, 1, h.getLastRow() - 1, Math.max(ENC_NOTAS.length, h.getLastColumn())).clearContent();
  if (filas.length) { h.getRange(2, 1, filas.length, ENC_NOTAS.length).setValues(filas); h.getRange(2, 9, filas.length, 1).setNumberFormat('0.0').setFontWeight('bold'); }
  h.getRange(1, ENC_NOTAS.length + 2).setValue('Actualizado: ' + Utilities.formatDate(new Date(), 'America/Bogota', 'dd/MM/yyyy HH:mm'));
  return filas.length;
}

/** Ejecútela a mano para calcular las notas de todas las apps que ya tienen estudiantes. */
function actualizarNotas() {
  confNotas_();
  const l = libro_(); const r = [];
  Object.keys(ESTACIONES).forEach(a => { if (l.getSheetByName(conf_(a).eventos)) r.push(a + ': ' + escribirNotas_(a)); });
  return r.join(' · ');
}

/** Ejecútela UNA vez si quiere que las notas se actualicen solas cada hora. */
function activarNotasCadaHora() {
  ScriptApp.getProjectTriggers().filter(t => t.getHandlerFunction() === 'actualizarNotas').forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('actualizarNotas').timeBased().everyHours(1).create();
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
