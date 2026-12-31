/**
 * AULA DE FILOSOFÍA · CUENTAS DE ESTUDIANTES (versión 6 del cartero, 18/12/2026)
 * Va en el MISMO proyecto de Apps Script que Code.gs, como un archivo aparte llamado "Aula".
 * Usa la misma hoja (ID_HOJA) y la misma clave del profe (CLAVE_MASTER) de Code.gs.
 *
 * Qué hace:
 *  - Cada estudiante crea su cuenta en el aula (usuario + clave) y elige su grado y grupo.
 *  - La clave NUNCA se guarda: en la hoja queda solo una "huella" cifrada que no se puede revertir.
 *  - El aula muestra a cada estudiante solo lo de su grado (10.º o 11.º).
 *  - El profe controla todo desde estas pestañas, que se crean solas:
 *      "Aula – Estudiantes"     → cuentas. Puede cambiar el grado o el grupo, pausar una cuenta
 *                                 (estado = bloqueado) o reiniciar una clave olvidada (reiniciar clave = SÍ).
 *      "Aula – Avance"          → avance de cada estudiante en cada app (se actualiza cuando entra al aula).
 *      "Aula – Aperturas"       → qué se abre y desde cuándo (curso, periodo, app, grupo, se abre).
 *      "Aula – Avisos"          → avisos que el aula muestra a cada curso.
 *      "Aula – Configuración"   → si las cuentas nuevas necesitan aprobación del profe.
 *
 * VERSIÓN 7 (21/12/2026) · MODO CLASE del profe (página aula/clase/, solo con la clave del profe):
 *      "Clase – Listas"         → listas de cada grupo (cargadas de la planilla de Angela o escritas a mano).
 *      "Clase – Asistencia"     → una fila por cada llamada a lista (presentes, ausentes, tarde, excusa).
 *      "Clase – Plan del día"   → tema, propósito, pregunta y recursos de cada clase (y la bitácora de cierre).
 *      "Clase – Tareas"         → tareas de cada grupo; las publicadas las ve el estudiante en el aula.
 *      "Clase – Entregas"       → revisión de cada tarea por estudiante (entregó, nota, comentario).
 *      "Clase – Participación"  → puntos de participación (apoyo para la nota actitudinal).
 *      "Clase – Convivencia"    → anotaciones rápidas de convivencia (las actas formales van en la app de actas).
 *      "Clase – Ajustes"        → horario, fechas de periodos y enlaces del modo clase.
 *
 * VERSIÓN 9 (29/12/2026) · NOTAS AL DÍA Y PASO A ANGELA (al final de este archivo; Code.gs no cambia):
 *      Las notas se calculan solas cada 10 minutos, únicamente en las apps donde alguien trabajó.
 *      Para encenderlo, ejecute UNA vez la función activarNotas.
 *      "Angela – Casillas"      → a qué periodo y casilla va cada app. La puede cambiar el profe.
 *      "Para Angela – 10.º"     → Filosofía de décimo, agrupada por curso (10A, 10B, 10C, 10D): una fila por
 *                                 estudiante y periodo, con las notas 1, 2 y 3, y un título antes de cada curso.
 *      "Para Angela – 11.º"     → Filosofía de undécimo, en su propia pestaña (pedido del docente, 31/12/2026).
 *      "Para Angela – Formación Vital" → aparte, el centro de interés: inglés, latín y griego.
 *      Cada app conserva además su propia pestaña de registro y de notas ("<APP> – Eventos", "<APP> – Notas").
 *      ARCHIVOS APARTE (pedido del docente, 31/12/2026): además, el código llena archivos de hoja de cálculo
 *      separados, que se crean solos la primera vez en el Drive de la cuenta dueña de este Apps Script:
 *        "Notas Filosofía 10.º" y "Notas Filosofía 11.º" → un curso por pestaña (A, B, C, D) y el registro de cada app del grado.
 *        "Notas SARAY (inglés)", "Notas LUCERNA (latín)", "Notas ARJÉ (griego)" → uno por app de idiomas.
 *      La pestaña "Archivos de notas" de esta hoja guarda el enlace de cada uno. Las apps siguen enviando aquí.
 * La última columna de cada pestaña "Clase – …" es técnica (está oculta): no la borre.
 * Estas pestañas tienen datos de menores de edad: no comparta la hoja (Ley 1581 de 2012).
 */

const AULA_VERSION = 9;
const AULA_EST = 'Aula – Estudiantes', AULA_AV = 'Aula – Avance', AULA_AP = 'Aula – Aperturas',
  AULA_AVI = 'Aula – Avisos', AULA_CONF = 'Aula – Configuración';
const ENC_AULA_EST = ['usuario', 'nombres y apellidos', 'grado', 'grupo', 'código', 'apodo', 'estado',
  'reiniciar clave', 'cuenta creada', 'último ingreso', 'ingresos', 'huella (no tocar)', 'sesiones (no tocar)'];
const ENC_AULA_AP = ['curso', 'periodo', 'app', 'grupo', 'se abre', 'nota para mí'];
const ENC_AULA_AVI = ['se muestra desde', 'curso', 'título', 'texto', 'fecha importante (opcional)'];
const C_EST = { usuario: 0, nombre: 1, grado: 2, grupo: 3, codigo: 4, apodo: 5, estado: 6, reiniciar: 7,
  creada: 8, ultimo: 9, ingresos: 10, huella: 11, sesiones: 12 };

/** Punto de entrada: lo llaman doPost (todas las acciones) y doGet (solo aula_config). */
function aula_(d) {
  try {
    const a = String(d.accion || '');
    if (a === 'aula_config') return json_(Object.assign({ ok: true, version: AULA_VERSION }, aulaConfig_()));
    if (a === 'aula_registro') return aulaRegistro_(d);
    if (a === 'aula_entrar') return aulaEntrar_(d);
    if (a === 'aula_sesion') return aulaSesion_(d);
    if (a === 'aula_clase_estado' || a === 'aula_clase_sync' || a === 'aula_clase_notas') return clase_(d);
    return json_({ ok: false, error: 'Acción desconocida.' });
  } catch (err) {
    return json_({ ok: false, error: 'El aula tuvo un problema. Intenta de nuevo en un momento.' });
  }
}

/* ------------------------------ utilidades ------------------------------ */
function aulaUsuario_(u) { u = String(u || '').trim().toLowerCase(); return /^[a-z0-9._]{4,24}$/.test(u) ? u : ''; }
function aulaHash_(h) { h = String(h || ''); return /^[a-f0-9]{64}$/.test(h) ? h : ''; }
function aulaSecreto_() {
  const pr = PropertiesService.getScriptProperties();
  let s = pr.getProperty('AULA_SECRETO');
  if (!s) { s = Utilities.getUuid() + Utilities.getUuid(); pr.setProperty('AULA_SECRETO', s); }
  return s;
}
function aulaHuella_(h) { return Utilities.base64Encode(Utilities.computeHmacSha256Signature(String(h), aulaSecreto_())); }
function aulaError_(t) { return json_({ ok: false, error: t }); }
function aulaFecha_(v) {
  if (v instanceof Date) return Utilities.formatDate(v, Session.getScriptTimeZone(), 'yyyy-MM-dd');
  return String(v || '').trim();
}

function aulaHojaEst_() {
  const nueva = !libro_().getSheetByName(AULA_EST);
  const h = hoja_(AULA_EST, ENC_AULA_EST);
  if (nueva) {
    h.hideColumns(C_EST.huella + 1, 2);
    h.getRange('G2:G2000').setDataValidation(SpreadsheetApp.newDataValidation()
      .requireValueInList(['activo', 'pendiente', 'bloqueado'], true).setAllowInvalid(false).build());
    h.getRange('H2:H2000').setDataValidation(SpreadsheetApp.newDataValidation()
      .requireValueInList(['SÍ', ''], true).setAllowInvalid(true).build());
    h.getRange('C2:D2000').setNumberFormat('@');
  }
  return h;
}
function aulaBuscar_(h, u) {
  const n = h.getLastRow(); if (n < 2) return null;
  const v = h.getRange(2, 1, n - 1, ENC_AULA_EST.length).getValues();
  for (let i = 0; i < v.length; i++) if (String(v[i][0]).trim().toLowerCase() === u) return { fila: i + 2, v: v[i] };
  return null;
}
function aulaPerfil_(r) {
  return { usuario: String(r[C_EST.usuario]), nombre: String(r[C_EST.nombre]), grado: String(r[C_EST.grado]).replace(/\D/g, ''),
    grupo: String(r[C_EST.grupo]).toUpperCase(), codigo: String(r[C_EST.codigo]), apodo: String(r[C_EST.apodo]) };
}
function aulaConfSi_(fila) {
  const nueva = !libro_().getSheetByName(AULA_CONF);
  const h = hoja_(AULA_CONF, ['ajuste', 'valor (SÍ o NO)', 'explicación']);
  if (nueva) h.appendRow(['Aprobar cuentas nuevas', 'NO',
    'Si escribe SÍ, cada cuenta nueva queda "pendiente" hasta que usted cambie su estado a "activo" en "Aula – Estudiantes".']);
  return /^s[ií]/i.test(String(h.getRange(fila, 2).getValue()));
}
function aulaNuevaSesion_(viejas) {
  const t = Utilities.getUuid();
  const lista = String(viejas || '').split(' ').filter(Boolean).slice(-2);   // hasta 3 celulares a la vez
  lista.push(t);
  return { token: t, todas: lista.join(' ') };
}

/* ------------------------------ configuración ------------------------------ */
function aulaConfig_() {
  const cache = CacheService.getScriptCache(), c = cache.get('aula_conf');
  if (c) return JSON.parse(c);
  const pr = PropertiesService.getScriptProperties();
  const hAp = hoja_(AULA_AP, ENC_AULA_AP);
  if (!pr.getProperty('AULA_AP_LISTA')) {
    hAp.getRange(2, 1, 3, ENC_AULA_AP.length).setValues([
      ['10', 1, '', '', 'siempre', 'Periodo 1 de 10.º abierto'],
      ['11', 1, '', '', 'siempre', 'Periodo 1 de 11.º abierto'],
      ['idiomas', '', '', '', 'siempre', 'Idiomas abierto para todos']]);
    hAp.getRange('E2:E500').setNumberFormat('@');
    pr.setProperty('AULA_AP_LISTA', '1');
  }
  const hAv = hoja_(AULA_AVI, ENC_AULA_AVI);
  const leer = (h, n) => h.getLastRow() < 2 ? [] : h.getRange(2, 1, h.getLastRow() - 1, n).getValues();
  const aperturas = leer(hAp, 5).filter(r => String(r[0]).trim() && String(r[4]).trim()).map(r => ({
    curso: String(r[0]).trim().toLowerCase(), periodo: String(r[1]).replace(/\D/g, ''), app: String(r[2]).trim(),
    grupo: String(r[3]).toUpperCase().replace(/[^0-9A-Z]/g, ''), abre: aulaFecha_(r[4]).toLowerCase() }));
  const avisos = leer(hAv, 5).filter(r => String(r[2]).trim() || String(r[3]).trim()).map(r => ({
    desde: aulaFecha_(r[0]), curso: String(r[1]).trim().toLowerCase(), titulo: String(r[2]).trim().slice(0, 120),
    texto: String(r[3]).trim().slice(0, 600), fecha: aulaFecha_(r[4]) }));
  const pub = clasePublico_();
  const out = { aperturas: aperturas, avisos: avisos, aprobar: aulaConfSi_(2), hoy: pub.hoy, tareas: pub.tareas, calendario: pub.calendario, leido: new Date().toISOString() };
  cache.put('aula_conf', JSON.stringify(out), 120);
  return out;
}

/* ------------------------------ cuentas ------------------------------ */
function aulaRegistro_(d) {
  const u = aulaUsuario_(d.usuario), hash = aulaHash_(d.h);
  if (!u) return aulaError_('El usuario debe tener de 4 a 24 letras o números, sin espacios ni tildes (ej.: ana.perez).');
  if (!hash) return aulaError_('La clave no llegó bien. Intenta de nuevo.');
  const grado = String(d.grado || '');
  if (grado !== '10' && grado !== '11') return aulaError_('Elige tu grado: 10 u 11.');
  const grupo = String(d.grupo || '').toUpperCase().replace(/[^0-9A-Z]/g, '').slice(0, 4);
  if (grupo.indexOf(grado) !== 0 || grupo.length < 3) return aulaError_('Tu grupo debe empezar por tu grado, por ejemplo ' + grado + 'B.');
  const nombre = String(d.nombre || '').trim().replace(/\s+/g, ' ').slice(0, 80);
  if (nombre.length < 5 || nombre.split(' ').length < 2) return aulaError_('Escribe tus nombres y apellidos completos.');
  if (d.acepta !== true) return aulaError_('Falta marcar que leíste el aviso de privacidad con tu acudiente.');
  const apodo = String(d.apodo || '').trim().slice(0, 14), codigo = String(d.codigo || '').trim().slice(0, 20);
  const lock = LockService.getScriptLock(); lock.waitLock(25000);
  try {
    const h = aulaHojaEst_();
    if (aulaBuscar_(h, u)) return aulaError_('Ese usuario ya existe. Si es tuyo, entra con tu clave; si no, elige otro.');
    const pend = aulaConfSi_(2), s = aulaNuevaSesion_('');
    const fila = [u, limpiar_(nombre), grado, grupo, limpiar_(codigo), limpiar_(apodo), pend ? 'pendiente' : 'activo', '',
      new Date(), pend ? '' : new Date(), pend ? 0 : 1, aulaHuella_(hash), pend ? '' : s.todas];
    h.appendRow(fila);
    if (pend) return json_({ ok: true, pendiente: true });
    return json_({ ok: true, perfil: aulaPerfil_(fila), token: s.token, config: aulaConfig_() });
  } finally { lock.releaseLock(); }
}

function aulaEntrar_(d) {
  const u = aulaUsuario_(d.usuario), hash = aulaHash_(d.h), malo = 'Usuario o clave incorrectos.';
  if (!u || !hash) return aulaError_(malo);
  const cache = CacheService.getScriptCache(), kf = 'aulaf_' + u, fallos = Number(cache.get(kf)) || 0;
  if (fallos >= 5) return aulaError_('Hubo muchos intentos fallidos. Espera 15 minutos o pide ayuda a tu profe.');
  const lock = LockService.getScriptLock(); lock.waitLock(25000);
  try {
    const h = aulaHojaEst_(), r = aulaBuscar_(h, u);
    const fallo = () => { cache.put(kf, String(fallos + 1), 900); return aulaError_(malo); };
    if (!r) return fallo();
    const reiniciar = /^s[ií]/i.test(String(r.v[C_EST.reiniciar]));
    if (!reiniciar && String(r.v[C_EST.huella]) !== aulaHuella_(hash)) return fallo();
    cache.remove(kf);
    const estado = String(r.v[C_EST.estado]).trim().toLowerCase();
    if (estado === 'bloqueado') return aulaError_('Tu cuenta está en pausa. Habla con tu profe.');
    if (reiniciar) {
      h.getRange(r.fila, C_EST.reiniciar + 1).setValue('');
      h.getRange(r.fila, C_EST.huella + 1).setValue(aulaHuella_(hash));
    }
    if (estado === 'pendiente') return json_({ ok: true, pendiente: true, claveNueva: reiniciar });
    const s = aulaNuevaSesion_(r.v[C_EST.sesiones]);
    h.getRange(r.fila, C_EST.ultimo + 1, 1, 1).setValue(new Date());
    h.getRange(r.fila, C_EST.ingresos + 1).setValue((Number(r.v[C_EST.ingresos]) || 0) + 1);
    h.getRange(r.fila, C_EST.sesiones + 1).setValue(s.todas);
    return json_({ ok: true, perfil: aulaPerfil_(r.v), token: s.token, config: aulaConfig_(), claveNueva: reiniciar });
  } finally { lock.releaseLock(); }
}

/** Cada vez que el estudiante abre el aula con internet: revisa su cuenta y guarda su avance. */
function aulaSesion_(d) {
  const u = aulaUsuario_(d.usuario), t = String(d.token || '');
  if (!u || !/^[0-9a-f-]{36}$/.test(t)) return json_({ ok: false, salir: true, error: 'Vuelve a entrar con tu usuario y clave.' });
  const h = aulaHojaEst_(), r = aulaBuscar_(h, u);
  if (!r || String(r.v[C_EST.sesiones]).split(' ').indexOf(t) < 0)
    return json_({ ok: false, salir: true, error: 'Vuelve a entrar con tu usuario y clave.' });
  const estado = String(r.v[C_EST.estado]).trim().toLowerCase();
  if (estado !== 'activo') return json_({ ok: false, salir: true, error: estado === 'bloqueado' ? 'Tu cuenta está en pausa. Habla con tu profe.' : 'Tu cuenta espera la aprobación de tu profe.' });
  const perfil = aulaPerfil_(r.v);
  if (d.apps && typeof d.apps === 'object') aulaGuardarAvance_(perfil, d.apps);
  h.getRange(r.fila, C_EST.ultimo + 1).setValue(new Date());
  return json_({ ok: true, perfil: perfil, config: aulaConfig_() });
}

function aulaGuardarAvance_(p, apps) {
  const ids = Object.keys(APPS);
  const enc = ['usuario', 'nombres y apellidos', 'grado', 'grupo', 'último reporte', 'XP total', 'estaciones superadas',
    'apps terminadas', 'reflexiones', 'días de racha (máx.)'].concat(ids.map(k => APPS[k]));
  const h = hoja_(AULA_AV, enc);
  let xp = 0, est = 0, term = 0, refl = 0, racha = 0;
  const cols = ids.map(k => {
    const a = apps[k]; if (!a || typeof a !== 'object') return '';
    const hechas = Math.max(0, Math.min(99, Number(a.hechas) || 0)), total = Math.max(1, Math.min(99, Number(a.total) || 14));
    xp += Math.max(0, Math.min(100000, Number(a.xp) || 0)); est += hechas; if (hechas >= total) term++;
    refl += Math.max(0, Math.min(999, Number(a.reflexiones) || 0)); racha = Math.max(racha, Math.min(999, Number(a.racha) || 0));
    return hechas + ' de ' + total;
  });
  const fila = [p.usuario, p.nombre, p.grado, p.grupo, new Date(), xp, est, term, refl, racha].concat(cols);
  const lock = LockService.getScriptLock(); lock.waitLock(25000);
  try {
    const r = aulaBuscar_(h, p.usuario);
    if (r) h.getRange(r.fila, 1, 1, fila.length).setValues([fila]);
    else h.appendRow(fila);
  } finally { lock.releaseLock(); }
}


/* ============================================================================
 * MODO CLASE (versión 7). Todo pide la clave del profe (CLAVE_MASTER de Code.gs).
 * El celular del profe guarda primero en su memoria (sirve sin internet) y luego
 * manda aquí los cambios. Cada registro tiene un id; si llega otra vez, se reemplaza.
 * ========================================================================== */
const CLASE_TIPOS = {
  est:   { hoja: 'Clase – Listas', enc: ['grupo', 'N.º', 'matrícula', 'nombres y apellidos', 'usuario del aula', 'fuente'],
           fila: d => [d.grupo, d.no, d.mat, d.nombre, d.usuario, d.fuente] },
  asis:  { hoja: 'Clase – Asistencia', enc: ['fecha', 'grupo', 'bloque', 'horas', 'presentes', 'ausentes', 'llegaron tarde', 'ausentes con excusa', 'observaciones'],
           fila: d => [d.fecha, d.grupo, d.bloque, d.horas, d.nP, (d.ausentes || []).join(', '), (d.tarde || []).join(', '), (d.excusa || []).join(', '), d.obs] },
  plan:  { hoja: 'Clase – Plan del día', enc: ['fecha', 'grupo', 'periodo', 'tema', 'propósito', 'pregunta', 'momentos', 'recursos', 'publicado para estudiantes', 'cierre / bitácora'],
           fila: d => [d.fecha, d.grupo, d.periodo, d.tema, d.proposito, d.pregunta, (d.momentos || []).map(m => m.nombre + ' (' + m.min + ' min): ' + m.texto).join(' | '),
             (d.recursos || []).map(r => r.nombre).join(', '), d.publicado ? 'SÍ' : 'NO', d.cierre] },
  tarea: { hoja: 'Clase – Tareas', enc: ['grupo', 'título', 'instrucciones', 'fecha de entrega', 'enlace', 'publicada para estudiantes', 'creada'],
           fila: d => [d.grupo, d.titulo, d.instrucciones, d.entrega, d.enlace, d.publicada ? 'SÍ' : 'NO', d.creada] },
  ent:   { hoja: 'Clase – Entregas', enc: ['grupo', 'tarea', 'estudiante', 'estado', 'nota', 'comentario', 'revisada'],
           fila: d => [d.grupo, d.tarea, d.nombre, d.estado, d.nota, d.comentario, d.fecha] },
  part:  { hoja: 'Clase – Participación', enc: ['fecha', 'grupo', 'estudiante', 'puntos', 'motivo'],
           fila: d => [d.fecha, d.grupo, d.nombre, d.puntos, d.motivo] },
  conv:  { hoja: 'Clase – Convivencia', enc: ['fecha', 'hora', 'grupo', 'estudiante', 'tipo', 'qué pasó', 'qué se hizo', 'necesita acta', 'acta hecha'],
           fila: d => [d.fecha, d.hora, d.grupo, d.nombre, d.tipo, d.descripcion, d.accion, d.acta ? 'SÍ' : 'NO', d.actaHecha ? 'SÍ' : 'NO'] },
  ajus:  { hoja: 'Clase – Ajustes', enc: ['ajuste', 'resumen'],
           fila: d => ['ajustes del modo clase', 'Horario: ' + (d.horario || []).length + ' bloques · periodos: ' + (d.periodos || []).length + ' · semanas sin clase: ' + (d.recesos || []).length] }
};

function clase_(d) {
  const cache = CacheService.getScriptCache(), kf = 'clasef';
  if ((Number(cache.get(kf)) || 0) >= 8) return aulaError_('Muchos intentos con clave equivocada. Espera 15 minutos.');
  if (String(d.clave || '') !== CLAVE_MASTER) {
    cache.put(kf, String((Number(cache.get(kf)) || 0) + 1), 900);
    Utilities.sleep(600);
    return json_({ ok: false, clave: false, error: 'Clave del profe incorrecta.' });
  }
  if (d.accion === 'aula_clase_estado') return json_(claseEstado_());
  if (d.accion === 'aula_clase_notas') return json_(notasParaClase_());
  return json_(claseSync_(d.cambios));
}

function claseHoja_(t) {
  const T = CLASE_TIPOS[t], nueva = !libro_().getSheetByName(T.hoja);
  const h = hoja_(T.hoja, T.enc.concat(['id (no tocar)', 'datos (no tocar)']));
  if (nueva) { h.hideColumns(T.enc.length + 1, 2); h.getRange(1, 1, 1000, T.enc.length).setNumberFormat('@'); }
  return h;
}
function claseFilas_(h, n) { return h.getLastRow() < 2 ? [] : h.getRange(2, 1, h.getLastRow() - 1, n).getValues(); }
function claseTexto_(v) {
  if (v === null || v === undefined) return '';
  if (typeof v === 'number') return isFinite(v) ? v : '';
  return limpiar_(String(v).slice(0, 2000));
}

function claseSync_(cambios) {
  if (!Array.isArray(cambios)) return { ok: false, error: 'No llegaron cambios.' };
  if (cambios.length > 400) return { ok: false, error: 'Demasiados cambios de una vez.' };
  const lock = LockService.getScriptLock(); lock.waitLock(28000);
  let guardados = 0; const rechazados = [];
  try {
    const porTipo = {};
    cambios.forEach(c => {
      const id = String((c && c.id) || ''), t = String((c && c.tipo) || '');
      if (!CLASE_TIPOS[t] || !/^[A-Za-z0-9|_.:\-]{3,120}$/.test(id)) { rechazados.push(id); return; }
      const json = c.borrado ? '' : JSON.stringify(c.datos || {});
      if (json.length > 45000) { rechazados.push(id); return; }
      (porTipo[t] = porTipo[t] || []).push({ id: id, datos: c.datos || {}, borrado: !!c.borrado, json: json });
    });
    Object.keys(porTipo).forEach(t => {
      const T = CLASE_TIPOS[t], h = claseHoja_(t), n = T.enc.length, idCol = n + 1;
      const ids = claseFilas_(h, idCol).map(r => String(r[n]));
      const borrar = [];
      porTipo[t].forEach(c => {
        const i = ids.indexOf(c.id);
        if (c.borrado) { if (i >= 0) borrar.push(i + 2); guardados++; return; }
        const fila = T.fila(c.datos).map(claseTexto_).concat([c.id, c.json]);
        if (i >= 0) h.getRange(i + 2, 1, 1, fila.length).setValues([fila]);
        else { h.appendRow(fila); ids.push(c.id); }
        guardados++;
      });
      borrar.sort((a, b) => b - a).forEach(f => h.deleteRow(f));
    });
  } finally { lock.releaseLock(); }
  CacheService.getScriptCache().remove('aula_conf');
  return { ok: true, version: AULA_VERSION, guardados: guardados, rechazados: rechazados };
}

function claseEstado_() {
  const registros = [];
  Object.keys(CLASE_TIPOS).forEach(t => {
    const T = CLASE_TIPOS[t], sh = libro_().getSheetByName(T.hoja);
    if (!sh) return;
    claseFilas_(sh, T.enc.length + 2).forEach(r => {
      const id = String(r[T.enc.length]), j = String(r[T.enc.length + 1]);
      if (!id || !j) return;
      try { registros.push({ id: id, tipo: t, datos: JSON.parse(j) }); } catch (e) { }
    });
  });
  const cuentas = [], hE = libro_().getSheetByName(AULA_EST);
  if (hE) claseFilas_(hE, 7).forEach(r => { if (String(r[0]).trim()) cuentas.push({ usuario: String(r[0]), nombre: String(r[1]), grado: String(r[2]), grupo: String(r[3]).toUpperCase(), estado: String(r[6]) }); });
  const avance = [], hA = libro_().getSheetByName(AULA_AV);
  if (hA && hA.getLastRow() > 1) {
    const enc = hA.getRange(1, 1, 1, hA.getLastColumn()).getValues()[0].map(String);
    hA.getRange(2, 1, hA.getLastRow() - 1, enc.length).getValues().forEach(r => {
      const apps = {}; for (let i = 10; i < enc.length; i++) if (String(r[i])) apps[enc[i]] = String(r[i]);
      avance.push({ usuario: String(r[0]), nombre: String(r[1]), grupo: String(r[3]).toUpperCase(), xp: Number(r[5]) || 0, estaciones: Number(r[6]) || 0, apps: apps });
    });
  }
  return { ok: true, version: AULA_VERSION, registros: registros, cuentas: cuentas, avance: avance, leido: new Date().toISOString() };
}

/** Lo que el aula muestra a los estudiantes: el plan de hoy y las tareas publicadas (sin datos personales). */
function clasePublico_() {
  const out = { hoy: [], tareas: [], calendario: null };
  const fecha = v => /^\d{4}-\d{2}-\d{2}$/.test(String(v || '')) ? String(v) : '';
  try {
    const hoy = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd');
    /* Calendario del plan anual: solo las fechas de los periodos y de las semanas sin clase (sin datos de estudiantes). */
    const TA = CLASE_TIPOS.ajus, sa = libro_().getSheetByName(TA.hoja);
    if (sa) claseFilas_(sa, TA.enc.length + 2).forEach(r => {
      let d; try { d = JSON.parse(String(r[TA.enc.length + 1])); } catch (e) { return; }
      if (!d) return;
      out.calendario = {
        periodos: (d.periodos || []).slice(0, 4).map(p => ({ n: Number(p.n) || 0, desde: fecha(p.desde), hasta: fecha(p.hasta) })),
        recesos: (d.recesos || []).slice(0, 12).map(x => ({ desde: fecha(x.desde), hasta: fecha(x.hasta) })).filter(x => x.desde && x.hasta)
      };
    });
    [['plan', 'hoy'], ['tarea', 'tareas']].forEach(par => {
      const T = CLASE_TIPOS[par[0]], sh = libro_().getSheetByName(T.hoja);
      if (!sh) return;
      claseFilas_(sh, T.enc.length + 2).forEach(r => {
        let d; try { d = JSON.parse(String(r[T.enc.length + 1])); } catch (e) { return; }
        if (!d) return;
        if (par[0] === 'plan' && d.publicado && d.fecha === hoy)
          out.hoy.push({ grupo: String(d.grupo || ''), fecha: d.fecha, tema: String(d.tema || '').slice(0, 160), proposito: String(d.proposito || '').slice(0, 400),
            pregunta: String(d.pregunta || '').slice(0, 400), recursos: (d.recursos || []).slice(0, 12).map(x => ({ nombre: String(x.nombre || '').slice(0, 80), url: /^https:\/\//.test(x.url || '') ? String(x.url) : '' })) });
        if (par[0] === 'tarea' && d.publicada && (!d.entrega || d.entrega >= hoy))
          out.tareas.push({ grupo: String(d.grupo || ''), titulo: String(d.titulo || '').slice(0, 160), instrucciones: String(d.instrucciones || '').slice(0, 1200),
            entrega: String(d.entrega || ''), enlace: /^https:\/\//.test(d.enlace || '') ? String(d.enlace) : '' });
      });
    });
  } catch (e) { }
  return out;
}

/* ============================================================================
 * NOTAS AL DÍA Y PASO A ANGELA (versión 9)
 * Usa el cálculo de Code.gs (notasDe_ y escribirNotas_): la fórmula y los pesos no cambian.
 * ========================================================================== */
const ANG_CAS = 'Angela – Casillas', ANG_FIL = 'Filosofía', ANG_FV = 'Formación Vital';
/* Filosofía va en una pestaña por grado (10.º y 11.º); Formación Vital, aparte. */
const ANG_GRADOS = ['10', '11'];
function angHoja_(asignatura, grado) {
  if (asignatura === ANG_FV) return 'Para Angela – Formación Vital';
  return 'Para Angela – ' + (ANG_GRADOS.indexOf(String(grado)) >= 0 ? grado + '.º' : 'otros grados');
}
const ENC_ANG_CAS = ['app', 'nombre', 'asignatura', 'grado', 'periodo', 'casilla de la nota (1 a 3)'];
const ENC_ANG = ['grupo', 'apellidos y nombres', 'periodo', 'nota 1', 'nota 2', 'nota 3', 'apps de cada nota', 'revisar antes de pasarla'];
/* Mallas 2027: [app, grado, periodo, casilla]. En el periodo 3 de 11.º la casilla 3 es el proyecto y se pone a mano. */
const ANG_INICIAL = [['arje', 10, 1, 1], ['paideia', 10, 1, 2], ['ataraxia', 10, 1, 3], ['confessio', 10, 2, 1], ['summa', 10, 2, 2],
  ['rinascita', 10, 2, 3], ['cogito', 10, 3, 1], ['tabularasa', 10, 3, 2], ['luces', 10, 3, 3], ['sapereaude', 11, 1, 1], ['geist', 11, 1, 2],
  ['sospecha', 11, 1, 3], ['utilidad', 11, 2, 1], ['existencia', 11, 2, 2], ['lenguaje', 11, 2, 3], ['critica', 11, 3, 1], ['abyayala', 11, 3, 2],
  /* Formación Vital: cursos largos y de todos los grados; dan una nota en cada periodo («actual»). */
  ['saray', '', 'actual', 1], ['lucerna', '', 'actual', 2], ['griego', '', 'actual', 3]];
/* Apps nuevas que comparten este registro: se agregan solas a «Notas – Configuración» si faltan.
   [app, nombre, estaciones, id del examen, pesos: estaciones, aciertos, reflexiones, examen; reflexiones esperadas] */
const APPS_NUEVAS = [['saray', 'SARAY (inglés)', 15, 'examen', 50, 30, 10, 10, 5], ['lucerna', 'LUCERNA (latín)', 25, 'examen', 50, 30, 10, 10, 8],
  ['griego', 'ARJÉ (griego)', 12, 'examen', 50, 30, 10, 10, 4]];

/** Ejecútela UNA sola vez. Deja encendido el cálculo automático y calcula todo por primera vez. */
function activarNotas() {
  ScriptApp.getProjectTriggers().filter(t => ['actualizarNotas', 'notasAlDia'].indexOf(t.getHandlerFunction()) >= 0).forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('notasAlDia').timeBased().everyMinutes(10).create();
  const r = notasAlDia(true);
  return 'Listo: las notas se actualizan solas cada 10 minutos. ' + r;
}

/** Recalcula solo las apps con registros nuevos (o todas, si todo === true). La llama el activador. */
function notasAlDia(todo) {
  todo = todo === true;   /* el activador manda su propio objeto: eso no es «todo» */
  const lock = LockService.getUserLock();
  if (!lock.tryLock(1000)) return 'Ya se estaba calculando.';
  try {
    const l = libro_(), pr = PropertiesService.getScriptProperties(), hechas = [], fallas = [];
    const confH = notasCompletarConf_();
    notasPeriodo_(confH);
    /* si el profe cambia un peso o una fecha, todas se recalculan */
    const huella = JSON.stringify(confH.getDataRange().getValues()), hc = notasHuella_(huella);
    if (pr.getProperty('NOTAS_CONF') !== hc) todo = true;
    /* una app nueva que llegó sin configuración también se calcula, con los valores por defecto */
    notasApps_(confH).forEach(app => {
      const h = l.getSheetByName(conf_(app).eventos);
      if (!h || h.getLastRow() < 2) return;
      const n = String(h.getLastRow());
      if (!todo && pr.getProperty('NOTAS_N_' + app) === n) return;
      try { escribirNotas_(app); pr.setProperty('NOTAS_N_' + app, n); hechas.push(app); } catch (e) { fallas.push(app); }
    });
    if (!fallas.length) pr.setProperty('NOTAS_CONF', hc);
    if (hechas.length || todo || ANG_GRADOS.some(g => !l.getSheetByName(angHoja_(ANG_FIL, g)))) {
      escribirAngela_();
      /* los archivos aparte nunca frenan el cálculo: si fallan, se anota y se intenta en la próxima vuelta */
      try { escribirArchivos_(); } catch (e) { fallas.push('archivos aparte: ' + e.message); }
    }
    return (hechas.length ? 'Actualizadas: ' + hechas.join(', ') + '.' : 'No había registros nuevos.') + (fallas.length ? ' Con problemas: ' + fallas.join(', ') + '.' : '');
  } finally { lock.releaseLock(); }
}
function notasHuella_(t) { return Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, t, Utilities.Charset.UTF_8)); }

/** Agrega a la configuración las apps nuevas que falten, sin tocar lo que el profe ya escribió. */
function notasCompletarConf_() {
  const h = confNotas_(), n = Math.max(1, h.getLastRow() - 1);
  const ya = h.getRange(2, 1, n, 1).getValues().map(r => String(r[0]).trim().toLowerCase());
  APPS_NUEVAS.filter(a => ya.indexOf(a[0]) < 0).forEach(a => {
    h.getRange(h.getLastRow() + 1, 1, 1, 11).setValues([[a[0], a[1], a[2], a[3], '', '', a[4], a[5], a[6], a[7], a[8]]]);
  });
  return h;
}
/* Fechas de los periodos que el profe escribió en ⚙️ Ajustes del modo clase. El periodo que termina
   sigue siendo el actual dos días más, para que alcance a llegar lo guardado sin internet. */
function notasPeriodoActual_() {
  const c = clasePublico_().calendario, ps = ((c && c.periodos) || []).filter(p => p.n && p.desde && p.hasta).sort((a, b) => a.desde < b.desde ? -1 : 1);
  const dia = n => Utilities.formatDate(new Date(Date.now() - n * 864e5), 'America/Bogota', 'yyyy-MM-dd');
  return ps.find(p => p.desde <= dia(0) && p.hasta >= dia(2)) || null;
}
/** A las apps de Formación Vital les pone las fechas del periodo actual, salvo que el profe haya escrito otras. */
function notasPeriodo_(confH) {
  const p = notasPeriodoActual_(); if (!p) return;
  const pr = PropertiesService.getScriptProperties(), f = t => { const x = t.split('-').map(Number); return new Date(x[0], x[1] - 1, x[2]); };
  const texto = v => v instanceof Date ? Utilities.formatDate(v, Session.getScriptTimeZone(), 'yyyy-MM-dd') : String(v).trim();
  const actuales = angCasillas_().filter(c => c.periodo === 'actual').map(c => c.app);
  confH.getRange(2, 1, Math.max(1, confH.getLastRow() - 1), 6).getValues().forEach((r, i) => {
    const app = String(r[0]).trim().toLowerCase(); if (actuales.indexOf(app) < 0) return;
    const hay = texto(r[4]) + '|' + texto(r[5]), quiero = p.desde + '|' + p.hasta;
    if (hay === quiero || (hay !== '|' && hay !== pr.getProperty('NOTAS_F_' + app))) return;
    confH.getRange(i + 2, 5, 1, 2).setValues([[f(p.desde), f(p.hasta)]]).setNumberFormat('dd/mm/yyyy');
    pr.setProperty('NOTAS_F_' + app, quiero);
  });
}
function notasApps_(confH) {
  const v = confH.getRange(2, 1, Math.max(1, confH.getLastRow() - 1), 1).getValues().map(r => String(r[0]).trim().toLowerCase());
  return v.filter((a, i) => /^[a-z]{3,16}$/.test(a) && v.indexOf(a) === i);
}

/* Mismo estudiante aunque cambien tildes, mayúsculas o el orden de nombres y apellidos. */
function angClave_(nombre) {
  return String(nombre).normalize('NFD').replace(/n\u0303/gi, 'ñ').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/[^A-ZÑ0-9 ]/g, ' ').trim().split(/\s+/).sort().join(' ');
}
function angCasillas_() {
  const nueva = !libro_().getSheetByName(ANG_CAS), h = hoja_(ANG_CAS, ENC_ANG_CAS);
  if (nueva) h.getRange(2, 1, ANG_INICIAL.length, 6).setValues(ANG_INICIAL.map(a => {
    const n = APPS_NUEVAS.find(x => x[0] === a[0]);
    return [a[0], n ? n[1] : APPS[a[0]], n ? ANG_FV : ANG_FIL, a[1], a[2], a[3]];
  }));
  if (h.getLastRow() < 2) return [];
  return h.getRange(2, 1, h.getLastRow() - 1, 6).getValues()
    .map(r => ({ app: String(r[0]).trim().toLowerCase(), nombre: String(r[1]).trim(), asignatura: String(r[2]).trim() || ANG_FIL, grado: String(r[3]).replace(/\D/g, ''),
      periodo: /^act/i.test(String(r[4]).trim()) ? 'actual' : Number(r[4]) || 0, casilla: Number(r[5]) || 0 }))
    .filter(c => c.app && c.periodo && c.casilla >= 1 && c.casilla <= 3);
}

/** Junta las pestañas «… – Notas» en una fila por estudiante y periodo. */
function angFilas_() {
  const l = libro_(), out = {}, pa = notasPeriodoActual_();
  angCasillas_().forEach(c => {
    const periodo = c.periodo === 'actual' ? (pa ? pa.n : 'sin fechas') : c.periodo;
    const h = l.getSheetByName((APPS[c.app] || c.app.toUpperCase()) + ' – Notas');
    if (!h || h.getLastRow() < 2) return;
    h.getRange(2, 1, h.getLastRow() - 1, ENC_NOTAS.length).getValues().forEach(r => {
      const grupo = String(r[0]).toUpperCase().replace(/[^0-9A-Z]/g, ''), nombre = String(r[1]).trim().replace(/\s+/g, ' '), nota = Number(r[8]);
      if (!nombre || !(nota >= 1 && nota <= 5) || /\bprueba\b/i.test(nombre)) return;   /* salta al estudiante de prueba */
      /* grado de la fila: el de la app; si la app no lo dice, el del grupo del estudiante */
      const grado = c.asignatura === ANG_FV ? '' : (c.grado || grupo.slice(0, 2));
      const k = c.asignatura + '|' + grado + '|' + grupo + '|' + angClave_(nombre) + '|' + periodo;
      const s = out[k] || (out[k] = { asignatura: c.asignatura, grado: grado, grupo: grupo, nombre: nombre, periodo: periodo, notas: ['', '', ''], apps: ['', '', ''], revisar: [[], [], []] });
      const i = c.casilla - 1, m = /^(\d+) de (\d+)$/.exec(String(r[4])), av = [], doble = s.notas[i] !== '';
      const dos = c.nombre + ': tiene dos registros, va la nota más alta';
      if (doble && nota <= s.notas[i]) { if (s.revisar[i].indexOf(dos) < 0) s.revisar[i].push(dos); return; }
      if (doble) av.push(dos);
      if (c.grado && grupo.indexOf(c.grado) !== 0) av.push(c.nombre + ' no es de su grado');
      if (m && Number(m[1]) < Number(m[2])) av.push(c.nombre + ' sin terminar (' + r[4] + ')');
      if (String(r[11] || '')) av.push(c.nombre + ': ' + r[11]);
      s.notas[i] = nota; s.apps[i] = c.nombre; s.revisar[i] = av;
    });
  });
  return Object.keys(out).map(k => Object.assign(out[k], { revisar: [].concat.apply([], out[k].revisar) }))
    .sort((a, b) => String(a.periodo).localeCompare(String(b.periodo)) || (a.grupo + a.nombre).localeCompare(b.grupo + b.nombre));
}
function escribirAngela_() {
  const todas = angFilas_(), pa = notasPeriodoActual_(), l = libro_();
  const destinos = {};
  ANG_GRADOS.forEach(g => { destinos[angHoja_(ANG_FIL, g)] = []; });
  destinos[angHoja_(ANG_FV)] = [];
  todas.forEach(s => { const n = angHoja_(s.asignatura, s.grado); (destinos[n] = destinos[n] || []).push(s); });
  Object.keys(destinos).forEach(nombre => {
    const lista = destinos[nombre];
    if (!lista.length && /otros grados$/.test(nombre) && !l.getSheetByName(nombre)) return;
    const h = hoja_(nombre, ENC_ANG);
    const fila = s => [s.grupo, limpiar_(s.nombre), s.periodo, s.notas[0], s.notas[1], s.notas[2], s.apps.map(a => a || '—').join(' · '), limpiar_(s.revisar.join('; '))];
    let filas;
    if (nombre === angHoja_(ANG_FV)) filas = lista.map(fila);
    else {
      /* Filosofía: dentro del grado, agrupada por curso (10A, 10B, 10C…), con un título antes de cada curso */
      filas = [];
      lista.slice().sort((a, b) => a.grupo.localeCompare(b.grupo) || String(a.periodo).localeCompare(String(b.periodo)) || a.nombre.localeCompare(b.nombre))
        .forEach((s, i, t) => { if (!i || t[i - 1].grupo !== s.grupo) filas.push([s.grupo, '── Curso ' + s.grupo + ' ──', '', '', '', '', '', '']); filas.push(fila(s)); });
    }
    /* Formación Vital: las notas de los periodos que ya terminaron se conservan como quedaron */
    if (nombre === angHoja_(ANG_FV)) filas = angCerradas_(pa).concat(filas);
    if (h.getLastRow() > 1) h.getRange(2, 1, h.getLastRow() - 1, ENC_ANG.length).clearContent();
    if (filas.length) {
      h.getRange(2, 1, filas.length, ENC_ANG.length).setValues(filas);
      h.getRange(2, 4, filas.length, 3).setNumberFormat('0.0');
    }
    h.getRange(1, ENC_ANG.length + 2).setValue('Actualizado: ' + Utilities.formatDate(new Date(), 'America/Bogota', 'dd/MM/yyyy HH:mm'));
  });
}
/* ============================================================================
 * ARCHIVOS DE NOTAS APARTE (pedido del docente, 31/12/2026)
 * Copia lo de esta hoja en archivos separados: uno por grado de Filosofía (un curso por pestaña)
 * y uno por app de idiomas. Se rehacen cada vez que cambian las notas. No los edite a mano:
 * lo que escriba ahí se borra en la próxima vuelta (edite esta hoja o las casillas).
 * ========================================================================== */
const ARCH_HOJA = 'Archivos de notas', ARCH_PROP = 'aula_archivos_notas', ARCH_CURSOS = ['A', 'B', 'C', 'D'];
const ENC_ARCH = ['archivo', 'enlace', 'qué trae', 'actualizado'];
function archivosPlan_() {
  const l = libro_(), cas = angCasillas_(), plan = [];
  const leer = n => { const h = l.getSheetByName(n); return h && h.getLastRow() >= 1 ? h.getDataRange().getValues() : null; };
  const corta = r => r.slice(0, ENC_ANG.length);
  const notasApp = c => { const n = (APPS[c.app] || c.app.toUpperCase()) + ' – Notas', v = leer(n); return v ? { nombre: n, valores: v } : null; };
  ANG_GRADOS.forEach(g => {
    const filas = (leer(angHoja_(ANG_FIL, g)) || [ENC_ANG]).slice(1).filter(r => r[1] && !/^── Curso/.test(String(r[1])));
    const cursos = ARCH_CURSOS.map(c => g + c);
    filas.forEach(r => { const gr = String(r[0]); if (gr.indexOf(g) === 0 && cursos.indexOf(gr) < 0) cursos.push(gr); });
    cursos.sort();
    const pest = cursos.map(cu => ({ nombre: cu, valores: [ENC_ANG].concat(filas.filter(r => String(r[0]) === cu).map(corta)) }));
    const otros = filas.filter(r => String(r[0]).indexOf(g) !== 0);
    if (otros.length) pest.push({ nombre: 'Otros grados', valores: [ENC_ANG].concat(otros.map(corta)) });
    cas.filter(c => c.asignatura === ANG_FIL && c.grado === g).forEach(c => { const p = notasApp(c); if (p && !pest.some(x => x.nombre === p.nombre)) pest.push(p); });
    plan.push({ clave: 'fil' + g, titulo: 'Notas Filosofía ' + g + '.º', trae: 'Un curso por pestaña y el registro de cada app de ' + g + '.º', pestanas: pest });
  });
  const fv = (leer(angHoja_(ANG_FV)) || [ENC_ANG]).slice(1).filter(r => r[1]);
  cas.filter(c => c.asignatura === ANG_FV).forEach(c => {
    if (plan.some(x => x.clave === c.app)) return;
    const pest = [{ nombre: 'Para Angela', valores: [ENC_ANG].concat(fv.filter(r => String(r[6]).split(' · ').indexOf(c.nombre) >= 0).map(corta)) }];
    const p = notasApp(c); if (p) pest.push(p);
    plan.push({ clave: c.app, titulo: 'Notas ' + c.nombre, trae: 'Notas para Angela (Formación Vital) y registro de ' + c.nombre, pestanas: pest });
  });
  return plan;
}
function escribirArchivos_() {
  const pr = PropertiesService.getScriptProperties();
  let ids = {}; try { ids = JSON.parse(pr.getProperty(ARCH_PROP) || '{}'); } catch (e) { ids = {}; }
  const hora = Utilities.formatDate(new Date(), 'America/Bogota', 'dd/MM/yyyy HH:mm'), indice = [];
  archivosPlan_().forEach(a => {
    let ss = null;
    if (ids[a.clave]) { try { ss = SpreadsheetApp.openById(ids[a.clave]); } catch (e) { ss = null; } }
    if (!ss) {
      ss = SpreadsheetApp.create(a.titulo);
      ss.getSheets()[0].setName(a.pestanas[0].nombre);
      ids[a.clave] = ss.getId(); pr.setProperty(ARCH_PROP, JSON.stringify(ids));
    }
    a.pestanas.forEach(p => {
      const h = ss.getSheetByName(p.nombre) || ss.insertSheet(p.nombre);
      h.clearContents();
      const w = Math.max.apply(null, p.valores.map(r => r.length));
      const v = p.valores.map(r => r.concat(Array(w - r.length).fill('')));
      if (v.length && w) {
        h.getRange(1, 1, v.length, w).setValues(v);
        h.getRange(1, 1, 1, w).setFontWeight('bold').setBackground('#2b1055').setFontColor('#ffd166');
        h.setFrozenRows(1);
      }
    });
    indice.push([a.titulo, ss.getUrl(), a.trae, hora]);
  });
  const h = hoja_(ARCH_HOJA, ENC_ARCH);
  if (h.getLastRow() > 1) h.getRange(2, 1, h.getLastRow() - 1, ENC_ARCH.length).clearContent();
  if (indice.length) h.getRange(2, 1, indice.length, ENC_ARCH.length).setValues(indice);
  return indice.length;
}
/** Ejecútela solo si borró uno de los archivos aparte: los vuelve a crear desde cero en la próxima vuelta. */
function rehacerArchivosNotas() {
  PropertiesService.getScriptProperties().deleteProperty(ARCH_PROP);
  return 'Listo: ' + escribirArchivos_() + ' archivos de notas creados de nuevo.';
}
function angCerradas_(pa) {
  const h = libro_().getSheetByName(angHoja_(ANG_FV)); if (!h || h.getLastRow() < 2) return [];
  return h.getRange(2, 1, h.getLastRow() - 1, ENC_ANG.length).getValues().filter(r => Number(r[2]) && !(pa && Number(r[2]) === pa.n));
}
/** Para el modo clase (solo con la clave del profe): calcula lo pendiente y entrega las notas. */
function notasParaClase_() {
  notasAlDia();
  const cerradas = angCerradas_(notasPeriodoActual_()).map(r => ({ asignatura: ANG_FV, grupo: String(r[0]), nombre: String(r[1]), periodo: Number(r[2]),
    notas: [r[3], r[4], r[5]], apps: String(r[6]).split(' · ').map(a => a === '—' ? '' : a), revisar: r[7] ? [String(r[7])] : [] }));
  return { ok: true, version: AULA_VERSION, notas: angFilas_().concat(cerradas), automatico: ScriptApp.getProjectTriggers().some(t => t.getHandlerFunction() === 'notasAlDia'), leido: new Date().toISOString() };
}
