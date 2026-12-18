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
 */

const AULA_VERSION = 6;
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
  const out = { aperturas: aperturas, avisos: avisos, aprobar: aulaConfSi_(2), leido: new Date().toISOString() };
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
