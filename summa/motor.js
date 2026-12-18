/* ==========================================================================
   MOTOR común de la serie de apps de filosofía (ARJÉ, PAIDEÍA, ATARAXÍA…)
   --------------------------------------------------------------------------
   Este archivo es IGUAL en todas las apps nuevas: se copia desde /motor con
   herramientas/construir.py. Lo propio de cada app vive en:
     tema.js   → nombre, textos, música, colores del confeti, ganchos de diseño
     data.js   → SECCIONES, PARADAS, NIVELES, INSIGNIAS, GLOSARIO, CRONO, FUENTES…
     chats.js  → QUIEN, CHATS, AVATARES
     juegos.js → JUEGOS_APP (juegos exclusivos de la app)
     tema.css  → identidad visual (sobre base.css)
   Funciona sin conexión. El progreso se guarda en el teléfono y se envía solo
   a la hoja de Google del docente (pestañas propias de cada app) con internet.
   ========================================================================== */
"use strict";

/* ----------------------------- utilidades ----------------------------- */
const $ = (s, el = document) => el.querySelector(s);
const esc = (t) => String(t ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const uuid = () => (crypto.randomUUID ? crypto.randomUUID() : "id-" + Date.now().toString(36) + Math.random().toString(36).slice(2));
const barajar = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const hoy = () => new Date().toLocaleDateString("en-CA");
const P = (id) => PARADAS.find(p => p.id === id);
const color = (p) => SECCIONES[p.seccion]?.color || "var(--acento)";
const ESTACIONES = PARADAS.map(p => p.id);
const APP = TEMA.app;
const CFG = window.APP_CONFIG || {};
/* El docente decide si los estudiantes ven las otras apps de la serie (config.js: MOSTRAR_SERIE). */
const VER_SERIE = CFG.MOSTRAR_SERIE === true;
const anio = (a) => a < 0 ? `${-a} a. C.` : `${a} d. C.`;
const LENGUA = (l) => (TEMA.lenguas || {})[l] || { tts: "es-ES", n: "español" };
const ORIGINAL = (l) => l && l !== "es";

/* ------------------------------- estado ------------------------------- */
const CLAVE = `${APP}_estado_v1`;
const estadoInicial = () => ({ perfil: null, xp: 0, estaciones: {}, insignias: {}, reflexiones: [], juegos: {}, cola: [], log: [], tiempo: 0, racha: { ultimo: "", dias: 0 }, ajustes: { sfx: true, musica: false }, glosario: {} });
let E = (() => { try { const e = Object.assign(estadoInicial(), JSON.parse(localStorage.getItem(CLAVE)) || {}); e.ajustes ||= { sfx: true, musica: false }; e.glosario ||= {}; return e; } catch { return estadoInicial(); } })();
const guardar = () => { try { localStorage.setItem(CLAVE, JSON.stringify(E)); } catch { } };
const est = (id) => (E.estaciones[id] ||= { chat: false, ficha: false, original: false, video: false, quiz: 0, aciertos: 0, intentos: 0, hecha: false });
const urlRegistro = () => CFG.URL_REGISTRO || localStorage.getItem(`${APP}_url`) || "";

/* ------------------------- nivel, XP e insignias ------------------------ */
function nivel(xp = E.xp) { let n = 0; NIVELES.forEach((l, i) => { if (xp >= l.xp) n = i; }); return n; }
function sumarXP(n, motivo) {
  if (n <= 0) return;
  const antes = nivel();
  E.xp += n; guardar(); pintarBarra();
  toast(`+${n} XP · ${motivo}`);
  if (nivel() > antes) { setTimeout(() => { toast(`🎉 ¡Subiste a: ${NIVELES[nivel()].nombre}!`); confeti(); sfx("nivel"); }, 1300); registrar("nivel", NIVELES[nivel()].nombre, "", null, nivel()); }
}
function darInsignia(id) {
  if (E.insignias[id]) return;
  const b = INSIGNIAS.find(x => x.id === id); if (!b) return;
  E.insignias[id] = new Date().toISOString(); guardar();
  setTimeout(() => { toast(`${b.emoji} ¡Insignia: ${b.nombre}!`); confeti(); sfx("nivel"); vibrar([40, 60, 40]); }, 700);
  registrar("insignia", id, b.nombre);
}
/* Reglas automáticas: insignia con «seccion» → completar esa sección; «primer_paso» → la
   primera estación; «pensador» → 3 reflexiones; «todos» → todas las estaciones. */
function revisarInsignias() {
  const h = (id) => E.estaciones[id]?.hecha;
  INSIGNIAS.forEach(b => {
    if (b.seccion && PARADAS.filter(p => p.seccion === b.seccion).every(p => h(p.id))) darInsignia(b.id);
  });
  if (h(ESTACIONES[0])) darInsignia("primer_paso");
  if (E.reflexiones.length >= 3) darInsignia("pensador");
  if (ESTACIONES.every(h)) darInsignia("todos");
}

/* ------------------------- registro y envío automático ------------------
   El «cartero» (Google Apps Script) es el mismo de ARJÉ. Desde su versión 4
   crea solo las pestañas de cada app nueva. Si el docente aún no lo ha
   actualizado, nada se pierde: los registros esperan en el teléfono. */
const CARTERO_MIN = TEMA.carteroMin || 4;
let cartero = { ok: Number(localStorage.getItem("serie_cartero")) >= CARTERO_MIN, revisado: 0 };
async function revisarCartero() {
  const url = urlRegistro(); if (!url || !navigator.onLine) return cartero.ok;
  if (cartero.ok || Date.now() - cartero.revisado < 10 * 60e3) return cartero.ok;
  cartero.revisado = Date.now();
  try { const j = await (await fetch(`${url}?accion=version`)).json(); cartero.ok = Number(j.version) >= CARTERO_MIN; if (cartero.ok) localStorage.setItem("serie_cartero", String(j.version)); } catch { }
  return cartero.ok;
}
function registrar(tipo, item, detalle = "", correcto = null, puntaje = null) {
  if (!E.perfil) return;
  const ev = {
    id: uuid(), fecha: new Date().toISOString(), estudianteId: E.perfil.id, nombre: E.perfil.nombre, apodo: E.perfil.apodo || "",
    grado: E.perfil.grado, grupo: E.perfil.grupo, codigo: E.perfil.codigo || "", tipo, item, detalle: String(detalle).slice(0, 2000),
    correcto: correcto === null ? "" : (correcto ? 1 : 0), puntaje: puntaje === null ? "" : puntaje, xpTotal: E.xp, nivel: NIVELES[nivel()].nombre
  };
  E.cola.push(ev); E.log.push(ev);
  if (E.log.length > 3000) E.log = E.log.slice(-3000);
  if (E.cola.length > 6000) E.cola = E.cola.slice(-6000);
  guardar(); programarEnvio(["reto", "reflexion", "insignia", "registro", "juego"].includes(tipo) ? 3000 : 45000);
}
let envioTimer = null, enviando = false, proximo = 0;
function programarEnvio(ms = 45000) { const t = Date.now() + ms; if (envioTimer && proximo <= t) return; clearTimeout(envioTimer); proximo = t; envioTimer = setTimeout(() => { envioTimer = null; enviar(); }, ms); }
async function enviar() {
  const url = urlRegistro();
  if (!url || enviando || !E.cola.length || !navigator.onLine) return;
  if (!(await revisarCartero())) return;
  enviando = true;
  const lote = E.cola.slice(0, 150), cuerpo = JSON.stringify({ app: APP, eventos: lote });
  try {
    await fetch(url, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: cuerpo, keepalive: cuerpo.length < 60000 });
    const ids = new Set(lote.map(e => e.id));
    E.cola = E.cola.filter(e => !ids.has(e.id));
    localStorage.setItem(`${APP}_ultimo_envio`, new Date().toISOString());
    guardar();
  } catch (e) { /* sin conexión: se reintenta luego */ }
  enviando = false;
  if (E.cola.length) programarEnvio(20000);
}
window.addEventListener("online", () => enviar());
setInterval(enviar, 90000);

let marca = Date.now();
function cerrarTiempo() {
  const s = Math.round((Date.now() - marca) / 1000); marca = Date.now();
  if (s > 5 && s < 3600 && E.perfil) { E.tiempo += s; guardar(); registrar("tiempo", "sesion", "segundos activos", null, s); }
  enviar();
}
document.addEventListener("visibilitychange", () => { if (document.hidden) { cerrarTiempo(); musica(false); } else { marca = Date.now(); if (E.ajustes.musica) musica(true); } });

function racha() {
  const d = hoy(); if (E.racha.ultimo === d) return;
  const ayer = new Date(Date.now() - 864e5).toLocaleDateString("en-CA");
  E.racha.dias = E.racha.ultimo === ayer ? E.racha.dias + 1 : 1; E.racha.ultimo = d; guardar();
  registrar("ingreso", "app", `racha ${E.racha.dias} días`, null, E.racha.dias);
}

/* ------------------------------ sonido -------------------------------- */
let ac = null;
const ctx = () => (ac ||= new (window.AudioContext || window.webkitAudioContext)());
function nota(f, t0, dur, tipo = "triangle", vol = .06, dest) {
  const a = ctx(), o = a.createOscillator(), g = a.createGain();
  o.type = tipo; o.frequency.setValueAtTime(f, t0);
  g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(vol, t0 + .01); g.gain.exponentialRampToValueAtTime(.0001, t0 + dur);
  o.connect(g); g.connect(dest || a.destination); o.start(t0); o.stop(t0 + dur + .02);
}
/* Timbres: cada app elige el suyo en TEMA.musica.timbre */
const TIMBRES = {
  lira: (f, t, d, v, x) => { nota(f, t, d, "triangle", v, x); nota(f * 2, t, d * .6, "sine", v * .35, x); },
  campana: (f, t, d, v, x) => { nota(f, t, d * 1.8, "sine", v, x); nota(f * 2.76, t, d * .7, "sine", v * .25, x); nota(f * 5.4, t, d * .3, "sine", v * .1, x); },
  organo: (f, t, d, v, x) => { nota(f, t, d, "sine", v * .8, x); nota(f * 2, t, d, "sine", v * .4, x); nota(f * 3, t, d, "sine", v * .2, x); },
  flauta: (f, t, d, v, x) => { nota(f, t, d, "sine", v, x); nota(f * 2, t, d * .5, "triangle", v * .12, x); },
  clave: (f, t, d, v, x) => { nota(f, t, d * .35, "sawtooth", v * .3, x); nota(f, t, d * .5, "square", v * .12, x); nota(f * 2, t, d * .2, "triangle", v * .3, x); },
  marimba: (f, t, d, v, x) => { nota(f, t, d * .45, "sine", v, x); nota(f * 4, t, d * .08, "sine", v * .3, x); nota(f * 10, t, d * .03, "triangle", v * .06, x); },
  laud: (f, t, d, v, x) => { nota(f, t, d * .55, "sawtooth", v * .35, x); nota(f, t, d * .9, "triangle", v * .8, x); nota(f * 2, t, d * .3, "sine", v * .2, x); }
};
const instrumento = (...a) => (TIMBRES[TEMA.musica?.timbre] || TIMBRES.lira)(...a);
function sfx(tipo) {
  if (!E.ajustes.sfx) return;
  try {
    const a = ctx(); if (a.state === "suspended") a.resume();
    const t = a.currentTime, b = TEMA.musica?.base || 587;
    if (tipo === "ok") { [1, 1.26, 1.5].forEach((m, i) => instrumento(b * m, t + i * .07, .3, .08)); }
    else if (tipo === "mal") { nota(196, t, .22, "sawtooth", .04); nota(147, t + .12, .3, "sawtooth", .04); }
    else if (tipo === "tap") { nota(1175, t, .05, "sine", .03); }
    else if (tipo === "msg") { instrumento(b * 1.68, t, .12, .05); instrumento(b * 2.24, t + .06, .14, .04); }
    else if (tipo === "combo") { [1.12, 1.5, 1.68, 2.24].forEach((m, i) => instrumento(b * m, t + i * .05, .2, .06)); }
    else if (tipo === "nivel") { [.5, .75, 1, 1.26, 1.5, 2].forEach((m, i) => instrumento(b * m, t + i * .1, .5, .07)); }
    else if (tipo === "tic") { nota(1500, t, .03, "square", .02); }
  } catch { }
}
let musicaTimer = null, musicaGain = null;
function musica(on) {
  clearInterval(musicaTimer); musicaTimer = null;
  if (!on) return;
  try {
    const a = ctx(); if (a.state === "suspended") a.resume();
    const M = TEMA.musica || {};
    musicaGain ||= (() => { const g = a.createGain(); g.gain.value = .45; g.connect(a.destination); return g; })();
    const esc8 = M.escala || [293.7, 329.6, 349.2, 392, 440, 493.9, 523.3, 587.3];
    const MEL = M.melodia || [0, 2, 3, 4, 3, 2, 0, -1], BAJ = M.bajo || [0, 0, 4, 4];
    const tono = (n) => n < 0 ? esc8[esc8.length + n] / 2 : esc8[n % esc8.length];
    let paso = 0; const pulso = M.pulso || 0.42;
    const tocar = () => {
      const t = a.currentTime + .05;
      for (let k = 0; k < 4; k++) {
        const i = (paso + k) % MEL.length;
        if (MEL[i] !== null) instrumento(tono(MEL[i]), t + k * pulso, pulso * 1.6, .04, musicaGain);
        if (i % 2 === 0) nota(tono(BAJ[(i / 2) % BAJ.length]) / 2, t + k * pulso, pulso * 2.4, "sine", .05, musicaGain);
      }
      paso = (paso + 4) % MEL.length;
    };
    tocar(); musicaTimer = setInterval(tocar, pulso * 4 * 1000);
  } catch { }
}
function alternar(k) {
  E.ajustes[k] = !E.ajustes[k]; guardar(); pintarBarra();
  if (k === "musica") musica(E.ajustes.musica);
  if (k === "sfx" && E.ajustes.sfx) sfx("tap");
  toast(k === "musica" ? (E.ajustes.musica ? `🎶 ${TEMA.musica?.nombre || "Música"} encendida` : "Música apagada") : (E.ajustes.sfx ? "🔊 Sonidos encendidos" : "Sonidos apagados"));
}
document.addEventListener("click", (e) => { if (e.target.closest("button,.click")) sfx("tap"); }, true);

/* ------------------------------ efectos ------------------------------- */
function toast(t) { const el = $("#toast"); el.textContent = t; el.classList.add("ver"); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove("ver"), 2300); }
function vibrar(p) { try { navigator.vibrate && navigator.vibrate(p); } catch { } }
function confeti() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const c = $("#confeti"), x = c.getContext("2d"); c.width = innerWidth; c.height = innerHeight;
  const cols = TEMA.confeti || ["#f2c14e", "#ef7a45", "#5b8cff", "#4fc48a", "#f6efe2"];
  const p = Array.from({ length: 140 }, () => ({ x: innerWidth / 2, y: innerHeight / 3, vx: (Math.random() - .5) * 14, vy: Math.random() * -11 - 3, s: Math.random() * 7 + 4, c: cols[Math.floor(Math.random() * cols.length)], r: Math.random() * 6, h: Math.random() < .3 }));
  let t = 0;
  (function paso() {
    x.clearRect(0, 0, c.width, c.height);
    p.forEach(q => { q.x += q.vx; q.y += q.vy; q.vy += .32; q.r += .2; x.save(); x.translate(q.x, q.y); x.rotate(q.r); x.fillStyle = q.c; if (q.h) { x.beginPath(); x.ellipse(0, 0, q.s * .9, q.s * .35, 0, 0, 7); x.fill(); } else x.fillRect(-q.s / 2, -q.s / 2, q.s, q.s * .6); x.restore(); });
    if (++t < 110) requestAnimationFrame(paso); else x.clearRect(0, 0, c.width, c.height);
  })();
}
function voces() { try { return speechSynthesis.getVoices(); } catch { return []; } }
/* lang: "es" o un código de TEMA.lenguas (grc, la…) */
function leer(texto, lang = "es") {
  if (!("speechSynthesis" in window)) return toast("Tu teléfono no permite lectura en voz alta");
  speechSynthesis.cancel();
  const L = lang === "es" ? { tts: "es-ES" } : LENGUA(lang);
  const u = new SpeechSynthesisUtterance(texto); u.lang = L.tts; u.rate = lang === "es" ? .95 : .8;
  const v = voces().find(v => new RegExp("^" + L.tts.slice(0, 2), "i").test(v.lang));
  if (v) u.voice = v; else if (lang !== "es") toast(`Tu teléfono no tiene voz para ${L.n}; puede sonar raro`);
  speechSynthesis.speak(u);
}
const botonOir = (texto, lang, rotulo) => `<button class="btn peq sec2" onclick='leer(${JSON.stringify(texto)},"${lang}")'>🔊 ${rotulo || (lang === "es" ? "Español" : LENGUA(lang).corto || LENGUA(lang).n)}</button>`;

/* ------------------------------- router ------------------------------- */
function ir(r) { if (location.hash === r) render(); else location.hash = r; }
window.addEventListener("hashchange", render);
function pintarBarra() {
  const n = nivel(), act = NIVELES[n].xp, sig = NIVELES[n + 1]?.xp;
  const pct = sig ? Math.round((E.xp - act) / (sig - act) * 100) : 100;
  $("#yo").innerHTML = E.perfil ? `<span class="av">${esc(E.perfil.avatar || "🙂")}</span><span class="nv"><b>${esc(E.perfil.apodo || E.perfil.nombre.split(" ")[0])}</b>Nv ${n + 1} · ${E.xp} XP<div class="xpbar"><i style="width:${pct}%"></i></div></span>` : `<span class="av">${esc(TEMA.sigla)}</span><span class="nv"><b class="marca">${esc(TEMA.nombre)}</b>${esc(TEMA.sub)}</span>`;
  $("#btnSfx").classList.toggle("off", !E.ajustes.sfx); $("#btnMusica").classList.toggle("off", !E.ajustes.musica);
}
function render() {
  try { speechSynthesis.cancel(); } catch { }
  document.body.classList.remove("sin-scroll"); G.abierta = -1; const hz0 = $("#hoja"); if (hz0) hz0.innerHTML = "";
  const partes = (location.hash || "#/").slice(2).split("/");
  const r = partes[0] || "";
  document.querySelectorAll(".tabbar button").forEach(b => b.classList.toggle("activo", b.dataset.r === "#/" + r || (r === "" && b.dataset.r === "#/")));
  $("#tabbar").style.display = r === "master" || !E.perfil ? "none" : "";
  document.body.dataset.vista = r || "inicio";
  pintarBarra();
  if (!E.perfil && r !== "master") { $("#app").innerHTML = vistaRegistro(); armarAvatares(); return; }
  const vistas = { "": vistaInicio, ruta: vistaRuta, f: () => vistaParada(partes[1], partes[2] || "chat"), juegos: vistaJuegos, j: () => vistaJuego(partes[1]), logros: vistaLogros, perfil: vistaPerfil, mapa: vistaMapa, diario: vistaDiario, fuentes: vistaFuentes, certificado: vistaCertificado, master: vistaMaster, ranking: vistaRanking, glosario: vistaGlosario, serie: vistaSerie, ...(TEMA.vistas || {}) };
  (vistas[r] || vistaInicio)(partes);
  window.scrollTo(0, 0);
}
function pinta(html) { $("#app").innerHTML = html; }

/* ------------------------------ registro ------------------------------ */
let avatarSel = AVATARES[0];
/* Todas las apps de la serie viven en el mismo sitio: si el estudiante ya usó otra, se ofrece su perfil. */
function perfilPrevio() {
  const claves = ["arje_estado_v1", "paideia_estado_v1", ...Object.keys(localStorage).filter(k => /_estado_v1$/.test(k))];
  for (const k of [...new Set(claves)]) { if (k === CLAVE) continue; try { const p = JSON.parse(localStorage.getItem(k))?.perfil; if (p && p.nombre) return { ...p, _app: k.split("_")[0] }; } catch { } }
  return null;
}
const NOMBRE_APP = (k) => (window.SERIE || []).find(a => a.id === k)?.nombre || k.toUpperCase();
function vistaRegistro(editar = false, pre = null) {
  const p = pre || (editar && E.perfil) || {};
  const prev = !editar && !pre && perfilPrevio();
  return `${editar ? "" : `<div class="hero">${TEMA.heroArte ? TEMA.heroArte() : ""}<h1 class="titulo">${esc(TEMA.nombre)}</h1>${TEMA.original ? `<p class="hero-orig">${esc(TEMA.original)}</p>` : ""}
  <p class="muted">${TEMA.intro}</p></div>`}
  ${prev ? `<div class="card previo click" onclick="usarPrevio()"><div class="fila"><span style="font-size:2.2rem">${esc(prev.avatar || "🙂")}</span><div style="flex:1"><b>¡Ya viajaste con ${esc(NOMBRE_APP(prev._app))}!</b><div class="muted">Continúa como <b>${esc(prev.apodo || prev.nombre)}</b> (${esc(prev.grupo)}). Toca para usar tu mismo personaje.</div></div><span class="chip">Usar ➜</span></div></div>` : ""}
  <div class="card"><h2>${editar ? "Editar mi perfil" : "Crea tu personaje"}</h2>
  <form onsubmit="crearPerfil(event, ${editar})">
  <label>Elige tu emblema</label><div class="avatares" id="avatares"></div>
  <label>Tu apodo (lo verán tus compañeros en el ranking)</label><input id="rApodo" required minlength="3" maxlength="14" placeholder="${esc(TEMA.placeholderApodo || "Ej.: Pensador")}" value="${esc(p.apodo || "")}">
  <label>Nombres y apellidos (solo los ve tu profe)</label><input id="rNombre" required minlength="3" maxlength="80" autocomplete="name" placeholder="Ej.: Ana María Pérez" value="${esc(p.nombre || "")}">
  <div class="grid2"><div><label>Grado</label><select id="rGrado" required><option value="">Elige</option>${["10", "11", "Otro"].map(g => `<option ${p.grado === g ? "selected" : ""}>${g}</option>`).join("")}</select></div>
  <div><label>Grupo</label><input id="rGrupo" maxlength="10" placeholder="Ej.: 11A" required value="${esc(p.grupo || "")}"></div></div>
  <label>Código o documento (si tu profe lo pide)</label><input id="rCodigo" maxlength="20" value="${esc(p.codigo || "")}">
  <p class="aviso">🔒 Tu nombre y tu avance llegan solo a tu profe, para acompañar tu aprendizaje. En el ranking, tus compañeros ven solo tu apodo y tu XP. No uses tu nombre real como apodo.</p>
  <button class="btn prim full" style="margin-top:8px">${editar ? "Guardar cambios" : esc(TEMA.botonEntrar || "¡Entrar!")}</button></form></div>
  ${editar ? "" : `<p class="muted" style="text-align:center"><a href="#/master">Soy docente: panel del profe</a>${VER_SERIE ? ` · <a href="#/serie">Otras apps de la serie</a>` : ""}</p>`}`;
}
function usarPrevio() { const a = perfilPrevio(); if (!a) return; avatarSel = AVATARES.includes(a.avatar) ? a.avatar : avatarSel; pinta(vistaRegistro(false, a)); armarAvatares(); toast("Revisa tus datos y entra ✨"); }
function armarAvatares() {
  const z = $("#avatares"); if (!z) return;
  avatarSel = E.perfil?.avatar || avatarSel;
  const lista = AVATARES.includes(avatarSel) ? AVATARES : [avatarSel, ...AVATARES.slice(0, 15)];
  z.innerHTML = lista.map(a => `<button type="button" class="${a === avatarSel ? "sel" : ""}" data-a="${a}" aria-label="Emblema ${a}">${a}</button>`).join("");
  z.querySelectorAll("button").forEach(b => b.onclick = () => { avatarSel = b.dataset.a; z.querySelectorAll("button").forEach(x => x.classList.toggle("sel", x === b)); });
}
function crearPerfil(ev, editar) {
  ev.preventDefault();
  const apodo = $("#rApodo").value.trim().replace(/\s+/g, " "), nombre = $("#rNombre").value.trim();
  if (nombre.toLowerCase().split(/\s+/).some(w => w.length > 2 && apodo.toLowerCase().includes(w))) return toast("Tu apodo no debe incluir tu nombre real 😉");
  const datos = { nombre, apodo, avatar: avatarSel, grado: $("#rGrado").value, grupo: $("#rGrupo").value.trim().toUpperCase().replace(/\s+/g, ""), codigo: $("#rCodigo").value.trim() };
  if (editar) { Object.assign(E.perfil, datos); guardar(); registrar("perfil", "editar", "Actualizó su perfil"); toast("✅ Perfil actualizado"); ir("#/perfil"); return; }
  const prev = perfilPrevio();
  E.perfil = { id: prev && prev.nombre === nombre && prev.id ? prev.id : uuid(), ...datos, creado: new Date().toISOString() };
  guardar(); registrar("registro", "perfil", "Nuevo estudiante"); racha(); confeti(); sfx("nivel"); ir(`#/f/${ESTACIONES[0]}`);
}

/* ------------------------------- inicio ------------------------------- */
function siguienteEstacion() { return ESTACIONES.find(id => !E.estaciones[id]?.hecha); }
function fraseDelDia() {
  const todas = PARADAS.flatMap(x => x.frases.filter(fr => ORIGINAL(fr.l) && fr.o.length < 110).map(fr => ({ ...fr, quien: x.quien })));
  return todas[Math.floor(Date.now() / 864e5) % todas.length];
}
function vistaInicio() {
  racha();
  const sig = siguienteEstacion(), p = sig ? P(sig) : null;
  const hechas = ESTACIONES.filter(id => E.estaciones[id]?.hecha).length, fd = fraseDelDia();
  pinta(`<div class="hero">${TEMA.heroArte ? TEMA.heroArte() : ""}<p class="muted">🔥 Racha: <b>${E.racha.dias} día(s)</b> · ${hechas}/${ESTACIONES.length} estaciones</p><h1 class="titulo peq">${esc(NIVELES[nivel()].nombre)}</h1></div>
  ${p ? `<div class="card click continuar" style="--c:${color(p)}" onclick="ir('#/f/${p.id}')"><span class="chip osc">▶ Sigue tu camino</span>
  <div class="fila" style="margin-top:8px"><span class="emo">${p.emoji}</span><div><div class="sec-n">${esc(SECCIONES[p.seccion].nombre)}</div><h2 style="margin:0">${esc(p.nombre)}</h2><div class="muted">${esc(p.lema)}</div></div></div></div>`
      : `<div class="card click continuar" onclick="ir('#/j/${TEMA.examen.id}')"><span class="chip osc">¡Ruta completa!</span><h2>${esc(TEMA.examen.n)} ${TEMA.examen.e}</h2></div>`}
  <div class="card frase-dia"><span class="chip">${esc(TEMA.fraseDia || "Frase del día")}</span><div class="original l-${fd.l}" lang="${fd.l}">${esc(fd.o)}</div>${fd.t ? `<div class="translit">${esc(fd.t)}</div>` : ""}<q>«${esc(fd.es)}»</q><div class="muted">— ${esc(fd.ref)}</div>
  <div class="fila" style="margin-top:8px">${botonOir(fd.o, fd.l)}${botonOir(fd.es, "es")}</div></div>
  ${TEMA.tiles ? TEMA.tiles() : ""}
  <div class="grid2">${TEMA.mapa ? `<div class="card click tile" onclick="ir('#/mapa')"><div class="emo">🗺️</div><h3>${esc(TEMA.mapa.corto)}</h3></div>` : ""}<div class="card click tile" onclick="ir('#/glosario')"><div class="emo">${esc(TEMA.glosario.icono)}</div><h3>${esc(TEMA.glosario.corto)}</h3></div>
  <div class="card click tile" onclick="ir('#/diario')"><div class="emo">🖋️</div><h3>Diario</h3><div class="muted">${E.reflexiones.length} reflexiones</div></div><div class="card click tile" onclick="ir('#/juegos')"><div class="emo">🎲</div><h3>Juegos</h3><div class="muted">${JUEGOS.length} retos</div></div></div>
  <p class="muted" style="text-align:center;margin-top:18px"><a href="#/fuentes">📚 Fuentes académicas</a>${VER_SERIE ? ` · <a href="#/serie">🧭 Otras apps de la serie</a>` : ""}</p>`);
}

/* -------------------------------- ruta -------------------------------- */
function estrellas(pct) { const n = pct >= 90 ? 3 : pct >= 75 ? 2 : pct >= 60 ? 1 : 0; return "★".repeat(n) + "☆".repeat(3 - n); }
function vistaRuta() {
  const sig = siguienteEstacion();
  let html = `<h1 class="titulo peq">${esc(TEMA.ruta.titulo)}</h1><p class="muted">${TEMA.ruta.intro} Cada estación tiene chat, historias, textos originales, video y un reto. Pasa con 60 % o más.</p>`;
  let seccion = "", k = 0;
  PARADAS.forEach((p) => {
    if (p.seccion !== seccion) {
      if (seccion) html += `</div>`; seccion = p.seccion; const S = SECCIONES[p.seccion];
      html += TEMA.ruta.cabecera ? TEMA.ruta.cabecera(S, p.seccion) : `<div class="seccion-cab" style="--c:${S.color}"><b>${esc(S.nombre)}</b><small>${esc(S.lema || "")}</small></div>`;
      html += `<div class="camino">`;
    }
    const s = E.estaciones[p.id] || {}, lado = ["", "izq", "", "der"][k++ % 4];
    html += `<button class="nodo ${lado} ${s.hecha ? "hecha" : ""} ${p.id === sig ? "siguiente" : ""}" onclick="ir('#/f/${p.id}')" style="--c:${color(p)}"><span class="bola">${p.emoji}</span><span class="nn">${esc(p.nombre)}</span><span class="estr">${s.intentos ? estrellas(s.quiz) : p.id === sig ? "¡Aquí!" : ""}</span></button>`;
  });
  pinta(html + `</div>`);
}

/* ------------------------------ estación ------------------------------ */
const PASO_ORIG = () => TEMA.pasoOriginal || { e: "📜", n: "Original", ir: "Leer los textos originales 📜" };
function pasosDe(p) { return [["chat", "💬", "Chat"], ["historias", "📖", "Historias"], ["original", PASO_ORIG().e, PASO_ORIG().n], ...(p.videos.length ? [["video", "🎬", "Video"]] : []), ["reto", "⚔️", "Reto"]]; }
function vistaParada(id, paso) {
  const p = P(id); if (!p) return ir("#/ruta");
  const s = est(id), c = color(p), pasos = pasosDe(p);
  const visto = { chat: s.chat, historias: s.ficha, original: s.original, video: s.video, reto: s.intentos > 0 };
  pinta(`<div class="portada" style="--c:${c}"><div class="deco"></div><div class="ico">${p.emoji}</div><div class="sec-n">${esc(SECCIONES[p.seccion].nombre)}</div><h1 style="margin:.1em 0">${esc(p.nombre)}</h1><div class="gr"><span class="l-${p.l || ""}">${esc(p.orig || "")}</span>${p.orig ? " · " : ""}${esc(p.fechas)}</div><div class="lema">${esc(p.lema)}</div></div>
  <div class="pasos" style="grid-template-columns:repeat(${pasos.length},minmax(0,1fr))">${pasos.map(([k, e, n]) => `<button class="${k === paso ? "activo" : ""} ${visto[k] ? "visto" : ""}" onclick="ir('#/f/${id}/${k}')"><span>${visto[k] && k !== paso ? "✅" : e}</span>${n}</button>`).join("")}</div><div id="zona"></div>`);
  const z = $("#zona");
  const fn = { chat, historias, original: originalVista, video: videoVista, reto: retoTimer }[paso] || chat; fn(z, p);
}
function siguientePaso(p, actual) { const ps = pasosDe(p).map(x => x[0]); return ps[ps.indexOf(actual) + 1] || "reto"; }
const NOMBRE_PASO = (k) => ({ historias: "Ver sus historias 📖", original: PASO_ORIG().ir, video: "Ver el video 🎬", reto: "¡Al reto! ⚔️" })[k];
function chat(z, p) {
  const guion = (CHATS[p.id] || []).slice(), q = QUIEN[p.id] || { n: p.quien, e: p.emoji };
  z.innerHTML = `<div class="chat-top"><span class="mini" style="--c:${color(p)}">${q.e}</span><div><b>${esc(q.n)}</b><div class="muted en-linea">${esc(q.linea || TEMA.enLinea || "en línea")}</div></div></div><div class="chat" id="chat"></div><div id="chatFin"></div>`;
  const cont = $("#chat"); let i = 0;
  const bajar = (el) => { try { el.scrollIntoView({ behavior: "smooth", block: "end" }); } catch { } };
  const burbuja = (t, quien) => { const d = document.createElement("div"); if (quien === "f") { d.className = "quien"; d.innerHTML = `<span class="mini" style="--c:${color(p)}">${q.e}</span><div class="burbuja f">${esc(t)}</div>`; } else { d.className = "burbuja yo"; d.textContent = t; } cont.appendChild(d); bajar(d); };
  const sigue = () => {
    if (!document.body.contains(cont)) return;
    if (i >= guion.length) return fin();
    const g = guion[i++];
    if (g.f) {
      const tip = document.createElement("div"); tip.className = "escribiendo"; tip.innerHTML = "<i></i><i></i><i></i>"; cont.appendChild(tip); bajar(tip);
      setTimeout(() => { tip.remove(); burbuja(g.f, "f"); sfx("msg"); setTimeout(sigue, 450); }, Math.min(1500, 450 + g.f.length * 14));
    } else if (g.yo) {
      const op = document.createElement("div"); op.className = "opciones";
      op.innerHTML = g.yo.map((o, k) => `<button data-k="${k}">${esc(o.t)}</button>`).join(""); cont.appendChild(op); bajar(op);
      op.querySelectorAll("button").forEach(b => b.onclick = () => { const o = g.yo[+b.dataset.k]; op.remove(); burbuja(o.t, "yo"); registrar("chat", p.id, `Respondió: ${o.t}`); guion.splice(i, 0, { f: o.r }); setTimeout(sigue, 300); });
    }
  };
  const fin = () => {
    const s = est(p.id);
    if (!s.chat) { s.chat = true; guardar(); registrar("chat", p.id, "Completó el chat"); sumarXP(10, "Chat completado"); }
    $("#chatFin").innerHTML = `<button class="btn full" style="margin-top:10px" onclick="ir('#/f/${p.id}/historias')">${NOMBRE_PASO("historias")}</button>`;
  };
  sigue();
}
function historias(z, p) {
  const tarjetas = [
    ...p.bio.map((t, i) => ({ t, e: i === 0 ? p.emoji : (TEMA.iconosHistoria || ["", "📜", "💡"])[i] || "✦", tit: ["Lo esencial", "La historia", "La gran idea"][i] || "Más" })),
    ...p.ideas.map((t) => ({ t, e: "✦", tit: "Concepto clave" })),
    { t: p.curiosidad, e: "🤯", tit: "¿Sabías que…?" }
  ];
  const fondos = TEMA.fondosHistoria ? TEMA.fondosHistoria(color(p)) : [`linear-gradient(160deg,${color(p)},#111)`];
  z.innerHTML = `<div class="historias" id="hist">${tarjetas.map((t, i) => `<div class="historia h${i % 4}" style="background:${fondos[i % fondos.length]}"><span class="num">${i + 1}/${tarjetas.length} · ${esc(t.tit)}</span><span class="grande">${t.e}</span><div>${esc(t.t)}</div></div>`).join("")}</div>
  <div class="puntos" id="pts">${tarjetas.map((_, i) => `<i class="${i ? "" : "on"}"></i>`).join("")}</div>
  <div class="fila" style="justify-content:space-between;margin-top:12px"><button class="btn sec peq" id="ant" aria-label="Anterior">◀</button><button class="btn peq sec" onclick='leer(${JSON.stringify(tarjetas.map(t => t.t).join(". "))})'>🔊 Escuchar todo</button><button class="btn peq" id="sig" aria-label="Siguiente">▶</button></div><div id="histFin"></div>`;
  const h = $("#hist"), pts = [...$("#pts").children]; let actual = 0;
  const mover = (k) => { k = Math.max(0, Math.min(tarjetas.length - 1, k)); h.scrollTo({ left: h.children[k].offsetLeft - h.offsetLeft - (h.clientWidth - h.children[k].offsetWidth) / 2, behavior: "smooth" }); };
  $("#ant").onclick = () => mover(actual - 1); $("#sig").onclick = () => mover(actual + 1);
  const terminado = () => {
    const s = est(p.id);
    if (!s.ficha) { s.ficha = true; guardar(); registrar("ficha", p.id, "Vio las historias"); sumarXP(10, "Historias vistas"); }
    $("#histFin").innerHTML = `<button class="btn full" style="margin-top:12px" onclick="ir('#/f/${p.id}/original')">${NOMBRE_PASO("original")}</button>`;
  };
  h.addEventListener("scroll", () => {
    const k = Math.round(h.scrollLeft / (h.children[0].offsetWidth + 12)); if (k === actual) return; actual = k;
    pts.forEach((x, i) => x.classList.toggle("on", i === k)); sfx("tic");
    if (k >= tarjetas.length - 1) terminado();
  }, { passive: true });
  if (est(p.id).ficha) terminado();
}
function originalVista(z, p) {
  const vistas = new Set();
  z.innerHTML = `<p class="aviso">${TEMA.avisoOriginal || "📜 Frases auténticas en su lengua original. Toca «Descifrar» para ver cómo se lee y qué significa."}</p>
  ${p.frases.map((fr, i) => `<div class="pergamino l-${fr.l}" id="pap${i}"><div class="ref">${esc(fr.ref)}${ORIGINAL(fr.l) ? ` <span class="lengua">${esc(LENGUA(fr.l).n)}</span>` : ""}</div><div class="original l-${fr.l}" lang="${fr.l}">${esc(fr.o)}</div>
  <div class="oculto">${fr.t ? `<div class="translit">${esc(fr.t)}</div>` : ""}${ORIGINAL(fr.l) ? `<blockquote>«${esc(fr.es)}»</blockquote>` : ""}${fr.nota ? `<div class="nota">${esc(fr.nota)}</div>` : ""}</div>
  <div class="fila"><button class="btn peq oscuro" data-i="${i}">🔓 ${ORIGINAL(fr.l) ? "Descifrar" : "Comentario"}</button>${botonOir(fr.o.replace(/\[…\]/g, ""), fr.l)}${ORIGINAL(fr.l) ? botonOir(fr.es, "es") : ""}</div></div>`).join("")}
  <p class="muted" style="font-size:.82rem">${TEMA.notaVoz || ""} <a href="#/glosario">Ver glosario</a></p>
  <div id="grFin"></div>`;
  const fin = () => {
    const s = est(p.id);
    if (!s.original) { s.original = true; guardar(); registrar("original", p.id, "Descifró los textos originales"); sumarXP(10, "Textos descifrados"); }
    $("#grFin").innerHTML = `<button class="btn prim full" onclick="ir('#/f/${p.id}/${siguientePaso(p, "original")}')">${NOMBRE_PASO(siguientePaso(p, "original"))}</button>`;
  };
  z.querySelectorAll("[data-i]").forEach(b => b.onclick = () => { const i = +b.dataset.i; $("#pap" + i).classList.add("abierto"); b.remove(); vistas.add(i); sfx("ok"); if (vistas.size === p.frases.length) fin(); });
  if (est(p.id).original) { z.querySelectorAll(".pergamino").forEach(x => x.classList.add("abierto")); z.querySelectorAll("[data-i]").forEach(b => b.remove()); fin(); }
}
function videoVista(z, p) {
  z.innerHTML = `<p class="aviso">🎬 Videos seleccionados y comprobados (título y canal verificados en YouTube). Se necesita internet. ${p.videos.some(v => /Inglés/.test(v.idioma)) ? "En los videos en inglés, activa los subtítulos (⚙️ → Subtítulos → Español)." : ""}</p>
  ${p.videos.map((v, i) => `<div class="video card"><div class="marco" id="vid${i}"><button class="play" data-i="${i}" aria-label="Reproducir ${esc(v.titulo)}"><img loading="lazy" alt="" src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg"><span>▶</span></button></div>
  <h3>${esc(v.titulo)}</h3><div class="muted">${esc(v.canal)} · ${esc(v.idioma)} · <a href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener">Abrir en YouTube</a></div></div>`).join("")}
  <div class="card"><h3>👀 Mientras ves el video</h3><ul class="ideas"><li>Anota una idea que <b>ya conocías</b> de esta estación.</li><li>Anota una idea <b>nueva</b>.</li><li>¿El video dice algo que <b>no coincide</b> con las fuentes de la app? Los divulgadores también simplifican: ¡sé detective!</li></ul></div>
  <div id="vFin"></div>`;
  const fin = () => {
    const s = est(p.id);
    if (!s.video) { s.video = true; guardar(); sumarXP(10, "Video visto"); }
    $("#vFin").innerHTML = `<button class="btn prim full" onclick="ir('#/f/${p.id}/reto')">¡Al reto! ⚔️</button>`;
  };
  z.querySelectorAll(".play").forEach(b => b.onclick = () => {
    const v = p.videos[+b.dataset.i];
    if (!navigator.onLine) return toast("📡 Necesitas internet para ver el video");
    $("#vid" + b.dataset.i).innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0&cc_lang_pref=es&hl=es" title="${esc(v.titulo)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe>`;
    registrar("video", p.id, v.titulo); musica(false); setTimeout(fin, 1500);
  });
  if (est(p.id).video) fin();
}
function retoTimer(z, p) {
  z.innerHTML = `<div class="card" style="text-align:center"><div style="font-size:3rem">⚔️</div><h2>Reto: ${esc(p.nombre)}</h2><p class="muted">${p.quiz.length} preguntas · 20 segundos cada una · responde rápido y haz combos 🔥</p><button class="btn prim full" id="go">¡Empezar!</button></div>`;
  $("#go").onclick = () => quiz(z, p.quiz, { titulo: p.quien, item: p.id, tiempo: 20, alTerminar: (ac, tot, pts) => terminarEstacion(p, ac, tot, pts) });
}
function terminarEstacion(p, ac, tot, pts) {
  const s = est(p.id), pct = Math.round(ac / tot * 100);
  const mejora = Math.max(0, ac - s.aciertos);
  s.intentos++; s.quiz = Math.max(s.quiz, pct); s.aciertos = Math.max(s.aciertos, ac);
  const primera = !s.hecha && pct >= 60; if (primera) s.hecha = true; guardar();
  registrar("reto", p.id, `Reto ${p.nombre}: ${ac}/${tot} · ${pts} puntos`, pct >= 60, pct);
  sumarXP(mejora * 10 + (primera ? 30 : 0), primera ? "¡Estación superada!" : "Reto");
  if (pct >= 60) { confeti(); sfx("nivel"); }
  revisarInsignias();
  const sig = ESTACIONES[ESTACIONES.indexOf(p.id) + 1];
  return `<div class="card" style="text-align:center"><div style="font-size:3.4rem">${pct >= 60 ? "🏅" : "💪"}</div><h2>${ac} de ${tot} · ${pts} puntos</h2><div class="estrellas-gr">${estrellas(pct)}</div>
  <p>${pct >= 60 ? "¡Estación superada! 🎉" : "Casi. Necesitas 60 %. Repasa las historias y vuelve 💪"}</p></div>
  <div class="card"><h3>🖋️ Para tu diario (+15 XP)</h3><p>${esc(p.reflexion)}</p><textarea id="refl" rows="4" placeholder="Escribe lo que piensas y por qué (mínimo 20 letras)…"></textarea>
  <button class="btn sec3 full" style="margin-top:8px" onclick="guardarReflexion('${p.id}')">Guardar reflexión</button></div>
  <div class="fila"><button class="btn sec" onclick="ir('#/f/${p.id}/reto')">🔁 Repetir</button>${sig && pct >= 60 ? `<button class="btn" style="flex:1" onclick="ir('#/f/${sig}')">Siguiente: ${P(sig).emoji} ${esc(P(sig).nombre)} ➜</button>` : `<button class="btn" onclick="ir('#/f/${p.id}/historias')">Repasar</button>`}</div>`;
}
function guardarReflexion(pid, campo = "#refl", pregunta) {
  const t = $(campo).value.trim();
  if (t.length < 20) return toast("Escribe un poquito más (mínimo 20 letras) ✍️");
  const norma = (s) => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9ñ]+/g, " ").trim();
  if (E.reflexiones.some(r => norma(r.texto) === norma(t))) return toast("Esa reflexión ya está en tu diario. Escribe una idea nueva: las repetidas no cuentan ✍️");
  const p = P(pid);
  E.reflexiones.push({ id: uuid(), fid: pid, pregunta: pregunta || p?.reflexion || "", texto: t, fecha: new Date().toISOString() }); guardar();
  registrar("reflexion", pid, `${pregunta || p?.reflexion || ""} ⟶ ${t}`);
  sumarXP(15, "Reflexión guardada"); revisarInsignias();
  $(campo).closest(".card").innerHTML = `<h3>✅ ¡Guardada en tu diario!</h3><p class="muted">${esc(t)}</p>`;
}

/* --------------------------- motor de quiz ---------------------------- */
function quiz(zona, preguntas, { titulo, item, alTerminar, n, tiempo = 0, vidas = 0 }) {
  const preparar = (lista) => lista.map(q => ({ ...q, ops: barajar(q.o.map((t, k) => ({ t, ok: k === q.r }))) }));
  let ps = preparar(barajar(preguntas).slice(0, n || preguntas.length));
  let i = 0, ac = 0, combo = 0, pts = 0, vida = vidas, reloj = null;
  const [vLlena, vVacia] = TEMA.vidas || ["❤️", "🖤"];
  const paso = () => {
    clearInterval(reloj);
    if (i >= ps.length || (vidas && vida <= 0)) { zona.innerHTML = alTerminar(ac, i, pts); return; }
    if (vidas && i === ps.length - 1) ps = ps.concat(preparar(barajar(preguntas)));
    const q = ps[i];
    zona.innerHTML = `<div class="card"><div class="hud"><span class="chip">${esc(titulo)}</span><span class="combo ${combo >= 3 ? "fuego" : ""}">${combo >= 2 ? `🔥 x${Math.min(combo, 5)}` : ""}</span><span>${vidas ? `<span class="vidas">${vLlena.repeat(vida)}${vVacia.repeat(vidas - vida)}</span>` : `${i + 1}/${ps.length}`}</span></div>
    ${tiempo ? `<div class="reloj"><i id="rl" style="width:100%"></i></div>` : `<div class="progreso"><i style="width:${i / ps.length * 100}%"></i></div>`}
    <div class="muted" style="text-align:right;font-weight:700">⭐ ${pts} pts</div><div class="pregunta">${q.html ? q.p : esc(q.p)}</div>
    ${q.ops.map((o, k) => `<button class="opcion" data-k="${k}">${esc(o.t)}</button>`).join("")}<div id="expl"></div></div>`;
    const t0 = Date.now();
    let hecho = false;
    const responder = (k) => {
      if (hecho) return; hecho = true; clearInterval(reloj);
      const ok = k >= 0 && q.ops[k].ok, seg = (Date.now() - t0) / 1000;
      zona.querySelectorAll(".opcion").forEach((x, j) => { x.disabled = true; if (q.ops[j].ok) x.classList.add("ok"); });
      if (k >= 0 && !ok) zona.querySelectorAll(".opcion")[k].classList.add("mal");
      if (ok) { ac++; combo++; const bonus = tiempo ? Math.max(0, Math.round((tiempo - seg) * 5)) : 0; pts += (100 + bonus) * Math.min(combo, 5); sfx(combo >= 3 ? "combo" : "ok"); vibrar(30); }
      else { combo = 0; if (vidas) vida--; sfx("mal"); vibrar([80, 40, 80]); }
      registrar("respuesta", item, q.txt || q.p, ok, Math.round(seg));
      const ultimo = vidas ? vida <= 0 : i + 1 >= ps.length;
      $("#expl", zona).innerHTML = `<div class="explica">${k < 0 ? "⏰ ¡Se acabó el tiempo! " : ok ? (combo >= 3 ? `🔥 ¡Combo x${Math.min(combo, 5)}! ` : "✅ ¡Correcto! ") : "❌ Casi. "}${esc(q.e || "")}</div><button class="btn full" style="margin-top:10px" id="sigQ">${ultimo ? "Ver resultado" : "Siguiente"} ➜</button>`;
      $("#sigQ", zona).onclick = () => { i++; paso(); };
    };
    zona.querySelectorAll(".opcion").forEach(b => b.onclick = () => responder(+b.dataset.k));
    if (tiempo) reloj = setInterval(() => {
      const rl = $("#rl"); if (!rl || !document.body.contains(rl)) return clearInterval(reloj);
      const r = 1 - (Date.now() - t0) / (tiempo * 1000); rl.style.width = Math.max(0, r * 100) + "%";
      if (r <= 0) responder(-1); else if (r < .25 && Math.round(r * 40) % 2 === 0) sfx("tic");
    }, 100);
  };
  paso();
}

/* ------------------------------- juegos ------------------------------- */
/* Motor de clasificación: cada carta va a una de varias cajas. */
function clasificar(z, cartas, cajas, { id, titulo, intro, insignia, umbral = 80, n = 10, cols }) {
  const lista = barajar(cartas).slice(0, n);
  let i = 0, bien = 0;
  const paso = () => {
    if (i >= lista.length) {
      const pct = Math.round(bien / lista.length * 100);
      if (insignia && pct >= umbral) darInsignia(insignia);
      z.innerHTML = resultadoJuego(id, pct, `<p>${bien} de ${lista.length} bien clasificadas.</p>`);
      return;
    }
    const c = lista[i];
    z.innerHTML = `${i === 0 && intro ? `<p class="aviso">${intro}</p>` : ""}<div class="progreso"><i style="width:${i / lista.length * 100}%"></i></div>
    <div class="carta-burbuja"><span class="chip">${esc(titulo)} · ${i + 1}/${lista.length}</span><p>${esc(c.t)}</p></div>
    <div class="cajas" style="grid-template-columns:repeat(${cols || cajas.length},minmax(0,1fr))">${cajas.map((b, k) => `<button data-k="${k}" style="--c:${b.c}"><span>${b.e}</span>${esc(b.n)}</button>`).join("")}</div><div id="fb"></div>`;
    z.querySelectorAll("[data-k]").forEach(b => b.onclick = () => {
      const k = +b.dataset.k, ok = k === c.k;
      z.querySelectorAll("[data-k]").forEach(x => { x.disabled = true; if (+x.dataset.k === c.k) x.classList.add("ok-sel"); });
      if (ok) { bien++; sfx("ok"); vibrar(30); } else { b.classList.add("mal-sel"); sfx("mal"); vibrar([60, 30, 60]); }
      registrar("respuesta", id, c.t, ok);
      $("#fb").innerHTML = `<div class="explica">${ok ? "✅ " : "❌ "}${esc(c.e)}</div><button class="btn full" style="margin-top:10px" id="sigC">${i + 1 >= lista.length ? "Ver resultado" : "Siguiente"} ➜</button>`;
      $("#sigC").onclick = () => { i++; paso(); };
    });
  };
  paso();
}

/* Motor de orden: tocar los elementos en el orden correcto (items ya en orden). */
function ordenar(z, items, { id, intro, insignia, cierre = "" }) {
  const sel = barajar(items); let elegidos = [];
  const pintar = () => {
    z.innerHTML = `<p class="muted">${intro}</p>
    <div class="lista-orden">${sel.map((e, k) => { const n = elegidos.indexOf(k); return `<button data-k="${k}" class="${n >= 0 ? "elegido" : ""}"><span class="num ${n >= 0 ? "" : "vacio"}">${n >= 0 ? n + 1 : "?"}</span><span>${esc(e.t)}${e.d ? `<br><small class="muted">${esc(e.d)}</small>` : ""}</span></button>`; }).join("")}</div>
    <button class="btn sec peq" id="reset">Reiniciar</button>`;
    z.querySelectorAll("[data-k]").forEach(b => b.onclick = () => { const k = +b.dataset.k; if (elegidos.includes(k)) return; elegidos.push(k); sfx("tic"); if (elegidos.length === sel.length) fin(); else pintar(); });
    $("#reset").onclick = () => { elegidos = []; pintar(); };
  };
  const fin = () => {
    const bien = elegidos.filter((k, i) => sel[k] === items[i]).length, pct = Math.round(bien / items.length * 100);
    if (insignia && bien === items.length) darInsignia(insignia);
    registrar("respuesta", id, "Orden", bien === items.length);
    z.innerHTML = `<div class="card escalera">${items.map((e, i) => `<div class="peldano" style="--i:${i}"><span class="num" style="${sel[elegidos[i]] === e ? "" : "background:var(--mal);color:#fff"}">${i + 1}</span><b>${esc(e.t)}</b></div>`).join("")}${cierre ? `<p class="muted">${cierre}</p>` : ""}</div>` + resultadoJuego(id, pct);
  };
  pintar();
}

const JB = TEMA.juegosBase || {};
const JUEGOS = [
  ...JUEGOS_APP,
  { id: "arena", e: JB.arena?.e || "⚡", n: JB.arena?.n || "Relámpago", d: "Preguntas sin fin, 3 vidas y 15 segundos.", fn: jArena },
  { id: "quien", e: JB.quien?.e || "🗣️", n: JB.quien?.n || "¿Quién lo dijo?", d: JB.quien?.d || "Lee la frase original y adivina su autor.", fn: jQuien },
  { id: "vocab", e: TEMA.glosario.icono, n: "Reto de vocabulario", d: "10 palabras clave, 25 segundos cada una.", fn: jVocab },
  { id: "cronos", e: "⏳", n: "Línea del tiempo", d: "Ordena los grandes momentos de la época.", fn: jCronos },
  { id: TEMA.examen.id, e: TEMA.examen.e, n: TEMA.examen.n, d: "15 preguntas. Con 80 % ganas tu certificado.", fn: jExamen }
];
function vistaJuegos() {
  pinta(`<h1 class="titulo peq">🎲 Juegos</h1><p class="muted">Ganas XP cuando superas tu mejor marca.</p><div class="juegos">` +
    JUEGOS.map(j => { const r = E.juegos[j.id]; return `<div class="card click juego" onclick="ir('#/j/${j.id}')"><span class="emo">${j.e}</span><div style="flex:1"><h3 style="margin:0">${esc(j.n)}</h3><div class="muted">${esc(j.d)}</div></div>${r ? `<span class="chip">${j.puntos ? `🏆 ${r.mejor} pts` : `Mejor: ${r.mejor}%`}</span>` : ""}</div>`; }).join("") + `</div>`);
}
function resultadoJuego(id, pct, extra = "", esPuntos = false) {
  const r = E.juegos[id] ||= { mejor: 0, veces: 0 };
  const mejora = Math.max(0, pct - r.mejor); r.veces++; r.mejor = Math.max(r.mejor, pct); guardar();
  registrar("juego", id, `${JUEGOS.find(j => j.id === id)?.n || id}: ${pct}${esPuntos ? " pts" : "%"}`, null, pct);
  sumarXP(esPuntos ? Math.min(60, Math.round(mejora / 50)) : Math.round(mejora / 2), "¡Nuevo récord!");
  if (mejora > 0 && r.veces > 1) { confeti(); sfx("nivel"); }
  return `<div class="card" style="text-align:center"><div style="font-size:3.4rem">${esPuntos ? "⚡" : pct >= 80 ? "🏆" : pct >= 50 ? "👏" : "💪"}</div><h2>${pct}${esPuntos ? " puntos" : " %"}</h2><p class="muted">Tu récord: ${r.mejor}${esPuntos ? " pts" : " %"}</p>${extra}
  <div class="fila" style="justify-content:center"><button class="btn prim" onclick="ir('#/j/${id}')">Jugar otra vez</button><button class="btn sec" onclick="ir('#/juegos')">Juegos</button></div></div>`;
}
function vistaJuego(id) {
  const j = JUEGOS.find(x => x.id === id); if (!j) return ir("#/juegos");
  pinta(`<button class="btn peq sec no-print" onclick="ir('#/juegos')">← Juegos</button><h1 class="titulo peq">${j.e} ${esc(j.n)}</h1><div id="zona"></div>`);
  j.fn($("#zona"));
}
const todasPreguntas = () => PARADAS.flatMap(p => p.quiz.map(q => ({ ...q, e: `${q.e} (${p.quien})` })));
function jArena(z) {
  z.innerHTML = `<div class="card" style="text-align:center"><div style="font-size:3rem">${(TEMA.vidas || ["❤️"])[0].repeat(3)}</div><p>Preguntas de <b>todas</b> las estaciones, una tras otra. Tienes <b>3 vidas</b> y <b>15 segundos</b> por pregunta. Los combos multiplican tus puntos 🔥</p><button class="btn prim full" id="go">¡Empezar!</button></div>`;
  $("#go").onclick = () => quiz(z, todasPreguntas(), { titulo: JUEGOS.find(j => j.id === "arena").n, item: "arena", tiempo: 15, vidas: 3, alTerminar: (ac, t, pts) => resultadoJuego("arena", pts, `<p>Respondiste bien ${ac} preguntas.</p>`, true) });
}
JUEGOS.find(j => j.id === "arena").puntos = true;
/* ¿Quién lo dijo?: usa el campo «autor» de cada frase */
function jQuien(z) {
  const pool = PARADAS.flatMap(p => p.frases.filter(fr => fr.autor && ORIGINAL(fr.l)).map(fr => ({ fr })));
  const autores = [...new Set(pool.map(x => x.fr.autor))];
  const preguntas = barajar(pool).slice(0, 10).map(({ fr }) => ({ html: true, txt: fr.o, p: `<div class="original l-${fr.l}" lang="${fr.l}">${esc(fr.o)}</div>${fr.t ? `<div class="translit">${esc(fr.t)}</div>` : ""}<div class="muted" style="margin-top:6px">«${esc(fr.es)}»</div>`, o: [fr.autor, ...barajar(autores.filter(a => a !== fr.autor)).slice(0, 3)], r: 0, e: `${fr.ref}.` }));
  z.innerHTML = `<p class="aviso">${TEMA.avisoQuien || "Lee la frase en su lengua original (con su traducción) y elige quién la dijo o escribió."}</p><div id="zq"></div>`;
  quiz($("#zq"), preguntas, { titulo: JB.quien?.n || "¿Quién lo dijo?", item: "quien", tiempo: 30, alTerminar: (ac, t) => { const pct = Math.round(ac / t * 100); if (ac >= 8) darInsignia("quien"); return resultadoJuego("quien", pct); } });
}
function jExamen(z) {
  const X = TEMA.examen;
  z.innerHTML = `<div class="card" style="text-align:center"><div style="font-size:3rem">${X.e}</div><p>${X.intro} Te haré <b>15 preguntas</b> sobre todo el camino. Con <b>80 %</b> ganas la insignia y tu <b>certificado</b>.</p><button class="btn prim full" id="emp">Empezar</button></div>`;
  $("#emp").onclick = () => quiz(z, todasPreguntas(), {
    titulo: X.n, item: X.id, n: 15, tiempo: 25, alTerminar: (ac, t) => {
      const pct = Math.round(ac / t * 100);
      if (pct >= 80) { const primera = !E.insignias[X.id]; darInsignia(X.id); E.certificado = { pct, fecha: new Date().toISOString() }; guardar(); if (primera) sumarXP(100, "¡Examen superado!"); }
      return resultadoJuego(X.id, pct, pct >= 80 ? `<p><a class="btn" href="#/certificado">Ver mi certificado 📜</a></p>` : `<p>Necesitas 80 %. ¡Repasa y vuelve!</p>`);
    }
  });
}
function jCronos(z) {
  const sel = barajar(CRONO).slice(0, 6), correcto = sel.slice().sort((a, b) => a.a - b.a);
  let elegidos = [];
  const pintar = () => {
    z.innerHTML = `<p class="muted">Toca del <b>más antiguo</b> al <b>más reciente</b>.</p>
    <div class="lista-orden">${sel.map((e, k) => { const n = elegidos.indexOf(k); return `<button data-k="${k}" class="${n >= 0 ? "elegido" : ""}"><span class="num ${n >= 0 ? "" : "vacio"}">${n >= 0 ? n + 1 : "?"}</span>${esc(e.t)}</button>`; }).join("")}</div>
    <button class="btn sec peq" id="reset">Reiniciar</button>`;
    z.querySelectorAll("[data-k]").forEach(b => b.onclick = () => { const k = +b.dataset.k; if (elegidos.includes(k)) return; elegidos.push(k); if (elegidos.length === sel.length) fin(); else pintar(); });
    $("#reset").onclick = () => { elegidos = []; pintar(); };
  };
  const fin = () => {
    const bien = elegidos.filter((k, i) => sel[k] === correcto[i]).length, pct = Math.round(bien / sel.length * 100);
    if (bien === sel.length) darInsignia("cronos");
    z.innerHTML = `<div class="card"><h3>Orden correcto</h3>${correcto.map((e, i) => `<div class="fila" style="margin:6px 0"><span class="num" style="${sel[elegidos[i]] === e ? "" : "background:var(--mal);color:#fff"}">${i + 1}</span><b>${esc(e.t)}</b> <span class="muted">${anio(e.a)}</span></div>`).join("")}
    <p class="muted">${TEMA.notaCronos || "Algunas fechas antiguas son aproximadas."}</p></div>` + resultadoJuego("cronos", pct);
  };
  pintar();
}

/* ------------------------------ ranking ------------------------------- */
let rkGrupo = null;
async function vistaRanking() {
  if (rkGrupo === null) rkGrupo = E.perfil.grupo;
  pinta(`<h1 class="titulo peq">🏆 Ranking</h1><div class="pasos" style="grid-template-columns:repeat(2,minmax(0,1fr))"><button class="${rkGrupo ? "activo" : ""}" onclick="rkGrupo=E.perfil.grupo;vistaRanking()"><span>👥</span>Mi grupo ${esc(E.perfil.grupo)}</button><button class="${rkGrupo ? "" : "activo"}" onclick="rkGrupo='';vistaRanking()"><span>🌎</span>Todo el colegio</button></div><div id="rk"><div class="card muted" style="text-align:center">Cargando ranking… ⏳</div></div>
  <p class="aviso">Solo se muestran apodos y XP de ${esc(TEMA.nombre)}. El ranking se actualiza cada pocos minutos.</p>`);
  const z = $("#rk"), url = urlRegistro();
  enviar();
  if (!url || !navigator.onLine) { z.innerHTML = `<div class="card muted" style="text-align:center">📡 Necesitas internet para ver el ranking.</div>`; return; }
  if (!(await revisarCartero())) { z.innerHTML = `<div class="card muted" style="text-align:center">⏳ El ranking se activará cuando tu profe conecte ${esc(TEMA.nombre)} a su hoja de registro. Tu progreso está guardado en tu teléfono y se enviará solo.</div>`; return; }
  try {
    const r = await (await fetch(`${url}?accion=ranking&app=${APP}&grupo=${encodeURIComponent(rkGrupo)}`)).json();
    const L = r.ranking || [];
    if (!document.body.contains(z)) return;
    if (!L.length) { z.innerHTML = `<div class="card muted" style="text-align:center">Todavía no hay nadie. ¡Sé el primero! 🚀</div>`; return; }
    const mio = (x) => x.apodo === E.perfil.apodo && x.grupo === E.perfil.grupo;
    const p = [L[1], L[0], L[2]];
    z.innerHTML = `<div class="podio">${p.map((x, k) => x ? `<div class="p${[2, 1, 3][k]}"><span class="e">${["🥈", "🥇", "🥉"][k]}</span>${esc(x.apodo)}<br><small>${esc(x.xp)} XP</small></div>` : "<div></div>").join("")}</div>
    ${L.map((x, i) => `<div class="rk ${mio(x) ? "yo2" : ""}"><span class="pos">${i + 1}</span><b>${esc(x.apodo)}</b>${rkGrupo ? "" : `<span class="muted">${esc(x.grupo)}</span>`}<span class="xp">${esc(x.xp)} XP</span></div>`).join("")}`;
  } catch { if (document.body.contains(z)) z.innerHTML = `<div class="card muted" style="text-align:center">No se pudo cargar el ranking. Intenta más tarde.</div>`; }
}

/* ------------------------------ logros -------------------------------- */
function vistaLogros() {
  const n = nivel();
  pinta(`<h1 class="titulo peq">🏅 Logros</h1><div class="card"><h3>Nivel ${n + 1}: ${esc(NIVELES[n].nombre)}</h3><p class="muted">${E.xp} XP${NIVELES[n + 1] ? ` · te faltan ${NIVELES[n + 1].xp - E.xp} XP para «${esc(NIVELES[n + 1].nombre)}»` : " · ¡Nivel máximo!"}</p>
  <div class="kpis"><div class="kpi"><b>${ESTACIONES.filter(id => E.estaciones[id]?.hecha).length}/${ESTACIONES.length}</b>estaciones</div><div class="kpi"><b>${Object.keys(E.insignias).length}/${INSIGNIAS.length}</b>insignias</div><div class="kpi"><b>${E.reflexiones.length}</b>reflexiones</div><div class="kpi"><b>${E.racha.dias}🔥</b>racha</div></div></div>
  <h2>Insignias</h2><div class="insignias">${INSIGNIAS.map(b => `<div class="insignia click ${E.insignias[b.id] ? "si" : ""}" onclick="toast('${esc(b.desc).replace(/'/g, "\\'")}')"><b>${b.emoji}</b>${esc(b.nombre)}</div>`).join("")}</div>
  <h2 style="margin-top:20px">Niveles</h2><div class="card">${NIVELES.map((l, i) => `<div class="fila" style="margin:5px 0;${i > n ? "opacity:.45" : ""}"><span class="num">${i + 1}</span>${esc(l.nombre)} <span class="muted">(${l.xp} XP)</span></div>`).join("")}</div>
  ${E.certificado ? `<a class="btn full" href="#/certificado">📜 Ver mi certificado</a>` : ""}`);
}
function vistaCertificado() {
  if (!E.certificado) return ir(`#/j/${TEMA.examen.id}`);
  const C = TEMA.certificado;
  pinta(`<div class="certificado"><div class="deco"></div><div class="original l-${C.l}" lang="${C.l}" style="font-size:1.5rem">${esc(TEMA.nombre)}</div><h1>${esc(C.titulo)}</h1><p>Se certifica que</p><h2 style="font-size:1.6rem">${esc(E.perfil.nombre)}</h2>
  <p>grado ${esc(E.perfil.grado)} · grupo ${esc(E.perfil.grupo)}${CFG.NOMBRE_COLEGIO ? " · " + esc(CFG.NOMBRE_COLEGIO) : ""}</p>
  <p>${C.texto} con <b>${E.certificado.pct} %</b>.</p>
  <p class="original l-${C.l}" lang="${C.l}">${esc(C.o)}</p><p><i>«${esc(C.es)}»</i> (${esc(C.ref)})</p><p style="opacity:.75">${new Date(E.certificado.fecha).toLocaleDateString("es-CO", { dateStyle: "long" })} · ${esc(NIVELES[nivel()].nombre)}</p><div class="deco"></div></div>
  <div class="fila no-print" style="margin-top:12px"><button class="btn" onclick="print()">🖨️ Imprimir o guardar PDF</button><button class="btn sec" onclick="ir('#/logros')">Volver</button></div>`);
}

/* ------------------------------- diario ------------------------------- */
function vistaDiario() {
  const pendientes = PARADAS.filter(p => !E.reflexiones.some(r => r.fid === p.id));
  pinta(`<h1 class="titulo peq">🖋️ Diario filosófico</h1><p class="muted">${TEMA.introDiario || "Tu profe lee tus reflexiones. Di qué piensas y <b>por qué</b>."}</p>
  <div class="card"><label>Elige una pregunta</label><select id="dSel">${pendientes.concat(PARADAS.filter(p => !pendientes.includes(p))).map(p => `<option value="${p.id}">${p.emoji} ${esc(p.nombre)}</option>`).join("")}</select>
  <p id="dPreg" style="font-size:1.05rem;font-weight:600"></p><textarea id="dTxt" rows="4" placeholder="Tu reflexión…"></textarea><button class="btn sec3 full" style="margin-top:8px" id="dBtn">Guardar (+15 XP)</button></div>
  ${E.reflexiones.slice().reverse().map(r => `<div class="card"><span class="chip">${esc(P(r.fid)?.nombre || r.fid)}</span> <span class="muted">${new Date(r.fecha).toLocaleDateString("es-CO")}</span><p class="muted"><i>${esc(r.pregunta)}</i></p><p>${esc(r.texto)}</p></div>`).join("") || `<p class="muted" style="text-align:center">Aún no tienes reflexiones.</p>`}`);
  const act = () => $("#dPreg").textContent = P($("#dSel").value).reflexion;
  $("#dSel").onchange = act; act();
  $("#dBtn").onclick = () => { if ($("#dTxt").value.trim().length < 20) return toast("Escribe un poquito más (mínimo 20 letras) ✍️"); guardarReflexion($("#dSel").value, "#dTxt"); setTimeout(() => render(), 1300); };
}

/* ------------------------------ glosario ------------------------------ */
let G = { filtro: "", busca: "", abierta: -1 };
const aprendidas = () => (E.glosario ||= {});
const FILTRO = (k) => (TEMA.glosario.filtros || []).find(f => f[0] === k) || [k, k, "var(--acento)"];
function glosarioFiltrado() {
  const n = (x) => String(x).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const b = n(G.busca);
  return GLOSARIO.map((w, i) => ({ w, i })).filter(({ w }) => (!G.filtro || w.quien === G.filtro) && (!b || n(`${w.o} ${w.t} ${w.lit} ${w.def} ${w.deriv.join(" ")}`).includes(b)));
}
function vistaGlosario() {
  const total = GLOSARIO.length, ya = GLOSARIO.filter(w => aprendidas()[w.t]).length, pct = Math.round(ya / total * 100), Gl = TEMA.glosario;
  pinta(`<div class="glos-hero"><div><h1 class="titulo peq">${esc(Gl.icono)} ${esc(Gl.titulo)}</h1><p class="muted">${Gl.intro.replace("{n}", total)}</p></div>
  <div class="anillo" style="--p:${pct}"><b>${ya}</b><small>de ${total}<br>aprendidas</small></div></div>
  <div class="glos-barra"><input id="gBusca" type="search" placeholder="🔎 Busca: ${esc(Gl.ejemploBusca || "una palabra")}" value="${esc(G.busca)}" aria-label="Buscar en el glosario">
  <div class="filtros">${[["", "Todas", "var(--acento)"], ...(Gl.filtros || [])].map(([k, n, c]) => `<button class="${G.filtro === k ? "on" : ""}" data-f="${k}" style="--c:${c}">${esc(n)}</button>`).join("")}</div></div>
  <div class="fichas" id="fichas"></div>
  <button class="btn prim full" style="margin-top:16px" onclick="ir('#/j/vocab')">🎯 Pon a prueba tu vocabulario</button>
  ${Gl.extra ? Gl.extra() : ""}`);
  pintarFichas();
  $("#gBusca").oninput = (e) => { G.busca = e.target.value; pintarFichas(); };
  document.querySelectorAll("[data-f]").forEach(b => b.onclick = () => { G.filtro = b.dataset.f; document.querySelectorAll("[data-f]").forEach(x => x.classList.toggle("on", x === b)); pintarFichas(); });
}
function pintarFichas() {
  const L = glosarioFiltrado(), z = $("#fichas"); if (!z) return;
  z.innerHTML = L.map(({ w, i }) => `<button class="ficha f${i % 5} ${aprendidas()[w.t] ? "ya" : ""}" style="--c:${FILTRO(w.quien)[2]};--d:${(i % 7) * 40}ms" onclick="abrirPalabra(${i})" aria-label="${esc(w.t)}: ${esc(w.lit)}"><span class="pt"></span><span class="original l-${w.l}" lang="${w.l}">${esc(w.o)}</span><span class="tr">${esc(w.t)}</span>${aprendidas()[w.t] ? `<span class="visto">✓</span>` : ""}</button>`).join("") || `<p class="muted" style="grid-column:1/-1;text-align:center">No encontré esa palabra. Prueba con otra 🤔</p>`;
}
function abrirPalabra(i) {
  const L = glosarioFiltrado().map(x => x.i), w = GLOSARIO[i]; G.abierta = i;
  const pos = L.indexOf(i), ant = L[pos - 1], sig = L[pos + 1], [, qn, qc] = FILTRO(w.quien);
  const silabas = w.lee.split(" · ").map(p => p.split("-").map(s => `<span class="${s === s.toUpperCase() && /[A-ZÁÉÍÓÚ]/.test(s) ? "ton" : ""}">${esc(s.toLowerCase())}</span>`).join("")).join(`<span class="sep">·</span>`);
  let hz = $("#hoja"); if (!hz) { hz = document.createElement("div"); hz.id = "hoja"; document.body.appendChild(hz); }
  hz.innerHTML = `<div class="velo" onclick="cerrarPalabra()"></div><div class="hoja" role="dialog" aria-modal="true" aria-label="${esc(w.t)}" style="--c:${qc}">
  <div class="hoja-top"><button class="cerrar" onclick="cerrarPalabra()" aria-label="Cerrar">✕</button><span class="chip osc">${esc(qn)} · ${esc(LENGUA(w.l).n)}</span>
  <div class="original grande l-${w.l}" lang="${w.l}">${esc(w.o)}</div><div class="translit">${esc(w.t)}</div><button class="btn peq oscuro" onclick='leer(${JSON.stringify(w.o.split(" · ")[0])},"${w.l}")'>🔊 Oír en ${esc(LENGUA(w.l).n)}</button></div>
  <div class="hoja-cuerpo">
   <div class="bloque"><span class="ic">🗣️</span><div><h4>Se lee más o menos así</h4><div class="silabas">${silabas}</div><small class="muted">La sílaba resaltada lleva el acento.</small></div></div>
   <div class="bloque"><span class="ic">📖</span><div><h4>Significa literalmente</h4><p class="lit">${esc(w.lit)}</p></div></div>
   <div class="bloque destaca"><span class="ic">🧠</span><div><h4>En filosofía</h4><p>${esc(w.def)}</p><small class="ref">📜 ${esc(w.ref)}</small></div></div>
   <div class="bloque"><span class="ic">📱</span><div><h4>Míralo en tu vida</h4><p>${esc(w.hoy)}</p></div></div>
   ${w.deriv.length ? `<div class="bloque"><span class="ic">🌱</span><div><h4>Palabras del español que vienen de aquí</h4><div class="hijas">${w.deriv.map(d => `<span>${esc(d)}</span>`).join("")}</div></div></div>` : ""}
  </div>
  <div class="hoja-pie"><button class="btn sec peq" ${ant === undefined ? "disabled" : `onclick="abrirPalabra(${ant})"`} aria-label="Palabra anterior">◀</button>
  <button class="btn ${aprendidas()[w.t] ? "sec" : "prim"}" style="flex:1" onclick="aprenderPalabra(${i})">${aprendidas()[w.t] ? "✓ Ya la aprendiste" : "✓ ¡Ya la aprendí!"}</button>
  <button class="btn sec peq" ${sig === undefined ? "disabled" : `onclick="abrirPalabra(${sig})"`} aria-label="Palabra siguiente">▶</button></div></div>`;
  document.body.classList.add("sin-scroll"); sfx("msg");
  registrar("glosario", w.t, "Abrió la palabra");
}
function cerrarPalabra() { const h = $("#hoja"); if (!h) return; h.innerHTML = ""; G.abierta = -1; document.body.classList.remove("sin-scroll"); pintarFichas(); const ya = GLOSARIO.filter(w => aprendidas()[w.t]).length, a = $(".anillo"); if (a) { a.style.setProperty("--p", Math.round(ya / GLOSARIO.length * 100)); a.querySelector("b").textContent = ya; } }
function aprenderPalabra(i) {
  const w = GLOSARIO[i];
  if (!aprendidas()[w.t]) { aprendidas()[w.t] = new Date().toISOString(); guardar(); sumarXP(3, `Aprendiste «${w.t}»`); sfx("ok"); if (GLOSARIO.every(x => aprendidas()[x.t])) darInsignia("lexico"); }
  const L = glosarioFiltrado().map(x => x.i), sig = L[L.indexOf(i) + 1];
  if (sig !== undefined && !aprendidas()[GLOSARIO[sig].t]) abrirPalabra(sig); else abrirPalabra(i);
}
document.addEventListener("keydown", (e) => { if (G.abierta < 0 || !$("#hoja .hoja")) return; if (e.key === "Escape") cerrarPalabra(); const L = glosarioFiltrado().map(x => x.i), p = L.indexOf(G.abierta); if (e.key === "ArrowRight" && L[p + 1] !== undefined) abrirPalabra(L[p + 1]); if (e.key === "ArrowLeft" && L[p - 1] !== undefined) abrirPalabra(L[p - 1]); });
function jVocab(z) {
  const ps = barajar(GLOSARIO).slice(0, 10).map(w => ({ html: true, txt: w.t, p: `<div class="original l-${w.l}" lang="${w.l}" style="font-size:1.8rem">${esc(w.o)}</div><div class="translit">${esc(w.t)}</div><div style="font-size:1rem;margin-top:6px">¿Qué significa?</div>`, o: [w.lit, ...barajar(GLOSARIO.filter(x => x !== w)).slice(0, 3).map(x => x.lit)], r: 0, e: w.def }));
  quiz(z, ps, { titulo: "Vocabulario", item: "vocab", tiempo: 25, alTerminar: (ac, t) => resultadoJuego("vocab", Math.round(ac / t * 100), `<p><a class="btn sec" href="#/glosario">Repasar el glosario</a></p>`) });
}

/* -------------------------------- mapa -------------------------------- */
function vistaMapa() {
  const M = TEMA.mapa; if (!M) return ir("#/");
  pinta(`<h1 class="titulo peq">🗺️ ${esc(M.titulo)}</h1><p class="muted">${M.intro}</p>
  <div class="mapa"><svg viewBox="0 0 100 ${M.alto || 100}" role="img" aria-label="${esc(M.titulo)}">${M.fondo}
  ${LUGARES.map((l, i) => { const c = color(P(l.p)), izq = l.lado ? l.lado === "izq" : l.x > 70; return `<g class="lugar" onclick="verLugar(${i})"><circle cx="${l.x}" cy="${l.y}" r="1.6" fill="${c}" stroke="#0008" stroke-width=".4"/><circle cx="${l.x}" cy="${l.y}" r="2.8" fill="none" stroke="${c}" stroke-width=".4" opacity=".6"/><text x="${l.x + (izq ? -3 : 3)}" y="${l.y + 0.9 + (l.dy || 0)}" font-size="2.4" font-weight="700" text-anchor="${izq ? "end" : "start"}" class="rot">${esc(l.n)}</text></g>`; }).join("")}
  </svg></div><div id="lugar"><div class="card muted">${M.nota}</div></div>`);
}
function verLugar(i) {
  const l = LUGARES[i], p = P(l.p);
  $("#lugar").innerHTML = `<div class="card" style="border-left:6px solid ${color(p)}"><h2>📍 ${esc(l.n)}</h2><p>${esc(l.d)}</p><button class="btn peq" onclick="ir('#/f/${p.id}')">${p.emoji} Ir a: ${esc(p.nombre)}</button></div>`;
  registrar("mapa", l.n, "Exploró el lugar");
}

/* ------------------------------- fuentes ------------------------------ */
function vistaFuentes() {
  pinta(`<h1 class="titulo peq">📚 Fuentes</h1><div class="card">${TEMA.notaFuentes}
  <p><b>Videos:</b> enlaces a YouTube de canales de divulgación; se comprobó que existen y su título y canal. Son divulgación, no fuentes académicas.</p></div>
  <div class="card"><ul class="ideas">${FUENTES.map(f => `<li>${esc(f.t)}${f.u ? ` <a href="${f.u}" target="_blank" rel="noopener">Abrir</a>` : ""}</li>`).join("")}</ul></div>`);
}

/* -------------------------- la serie completa -------------------------- */
function vistaSerie() {
  if (!VER_SERIE) return ir("#/");
  const S = window.SERIE || [];
  pinta(`<h1 class="titulo peq">🧭 La serie</h1><p class="muted">Una app por cada gran época de la filosofía, en orden cronológico. Tu personaje viaja contigo de una a otra.</p>
  ${S.map((a, i) => `<a class="card click serie-item ${a.id === APP ? "aqui" : ""}" href="${a.id === APP ? "#/" : esc(a.ruta)}" style="--c:${a.color}"><span class="num">${i + 1}</span><div style="flex:1"><b>${esc(a.nombre)}</b><div class="muted">${esc(a.tema)}</div></div>${a.id === APP ? `<span class="chip">Estás aquí</span>` : "<span>➜</span>"}</a>`).join("") || `<p class="muted">Sin conexión: la lista de la serie no se pudo cargar.</p>`}`);
}

/* ------------------------------- perfil ------------------------------- */
function vistaPerfil() {
  const ult = localStorage.getItem(`${APP}_ultimo_envio`);
  pinta(`<h1 class="titulo peq">${esc(E.perfil.avatar || "👤")} Mi perfil</h1><div class="card"><h2 style="margin:0">${esc(E.perfil.apodo || "")}</h2><p class="muted">${esc(E.perfil.nombre)} · Grado ${esc(E.perfil.grado)} · Grupo ${esc(E.perfil.grupo)}${E.perfil.codigo ? " · Código " + esc(E.perfil.codigo) : ""}</p>
  <button class="btn sec peq" onclick="editarPerfil()">✏️ Editar perfil</button></div>
  <div class="card"><h3>☁️ Mi progreso llega solo a mi profe</h3><p class="muted">${E.cola.length ? `Pendientes por enviar: ${E.cola.length} (se envían solos cuando hay internet${cartero.ok ? "" : ` y tu profe active el registro de ${esc(TEMA.nombre)}`}).` : "✅ Todo enviado."}${ult ? ` Último envío: ${new Date(ult).toLocaleString("es-CO")}` : ""}</p>
  <button class="btn peq" onclick="enviar().then(()=>{toast('☁️ Sincronizado');render()})">Enviar ahora</button></div>
  <div class="card"><h3>🔊 Sonido</h3><div class="fila"><button class="btn peq ${E.ajustes.sfx ? "" : "sec"}" onclick="alternar('sfx');render()">Efectos: ${E.ajustes.sfx ? "sí" : "no"}</button><button class="btn peq ${E.ajustes.musica ? "" : "sec"}" onclick="alternar('musica');render()">${esc(TEMA.musica?.nombre || "Música")}: ${E.ajustes.musica ? "sí" : "no"}</button></div></div>
  <div class="card"><h3>📲 Instalar en tu teléfono</h3><p class="muted">Android (Chrome): menú ⋮ → <b>Instalar aplicación</b>. iPhone (Safari): botón Compartir → <b>Agregar a inicio</b>. Funciona sin internet.</p>${instalable ? `<button class="btn peq" onclick="instalar()">Instalar ${esc(TEMA.nombre)}</button>` : ""}</div>
  <div class="card"><p class="muted">${esc(TEMA.nombre)} v${esc(CFG.VERSION || "")} · <a href="#/fuentes">Fuentes</a> · <a href="#/diario">Diario</a> · <a href="#/glosario">Glosario</a>${VER_SERIE ? ` · <a href="#/serie">La serie</a>` : ""} · <a href="#/master">Panel del profe</a></p></div>`);
}
function editarPerfil() { pinta(vistaRegistro(true)); armarAvatares(); }
function descargar(blob, nombre) { const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = nombre; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500); }

let instalable = null;
window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); instalable = e; });
function instalar() { if (!instalable) return; instalable.prompt(); instalable.userChoice.finally(() => { instalable = null; render(); }); }
if ("serviceWorker" in navigator && location.protocol === "https:" && location.pathname.includes(`/${TEMA.carpeta}/`)) navigator.serviceWorker.register("sw.js").catch(() => { });

/* ========================== PANEL DEL PROFE =========================== */
let M = { datos: null, filtroGrado: "", filtroGrupo: "", busca: "", orden: "grupo" };
const claveProfe = () => sessionStorage.getItem("arje_clave") || localStorage.getItem("arje_clave") || "";
function avisoCartero() {
  return `<button class="btn peq sec" onclick="ir('#/')">← Salir</button><h1 class="titulo peq">🔑 Panel del profe</h1><div class="card"><h2>Falta un paso: actualizar el «cartero»</h2>
  <p>${esc(TEMA.nombre)} usa la <b>misma hoja de Google y la misma clave</b> que ARJÉ, pero guarda a sus estudiantes en <b>pestañas propias</b>. Para eso, el Apps Script del registro debe estar en la <b>versión ${CARTERO_MIN}</b> o mayor (una sola vez sirve para todas las apps de la serie).</p>
  <p class="muted">Mientras tanto, nada se pierde: el progreso de cada estudiante queda guardado en su teléfono y se enviará solo en cuanto el registro esté actualizado.</p>
  <button class="btn" onclick="cartero.revisado=0;revisarCartero().then(ok=>ok?vistaMaster():toast('Aún no está actualizado'))">🔄 Ya lo actualicé: comprobar</button></div>`;
}
async function vistaMaster() {
  if (!urlRegistro()) { pinta(`<h1 class="titulo peq">🔑 Panel del profe</h1><div class="card">No hay dirección de registro configurada.</div>`); return; }
  if (navigator.onLine && !(await revisarCartero())) { pinta(avisoCartero()); return; }
  if (!claveProfe()) {
    pinta(`<button class="btn peq sec" onclick="ir('#/')">← Salir</button><h1 class="titulo peq">🔑 Panel del profe</h1><div class="card"><p>Escriba la <b>clave del profe</b> (la misma de ARJÉ). Solo se pide una vez en este teléfono.</p>
    <label>Clave del profe</label><input id="mClave" type="password" autocomplete="current-password" onkeydown="if(event.key==='Enter')entrarProfe()">
    <label style="display:flex;gap:8px;align-items:center;font-weight:600"><input type="checkbox" id="mRec" checked style="width:auto"> Recordarme en este teléfono</label>
    <button class="btn prim full" style="margin-top:12px" onclick="entrarProfe()">Entrar</button></div>`);
    return;
  }
  panelMaster();
}
async function entrarProfe() {
  const c = $("#mClave").value.trim(); if (!c) return;
  toast("Comprobando… ⏳");
  try {
    const j = await (await fetch(`${urlRegistro()}?accion=ping&clave=${encodeURIComponent(c)}`)).json();
    if (!j.ok) { sfx("mal"); return toast("Clave incorrecta"); }
    ($("#mRec").checked ? localStorage : sessionStorage).setItem("arje_clave", c); sfx("ok"); panelMaster();
  } catch { toast("Sin conexión con el registro. Revise el internet."); }
}
async function panelMaster() {
  pinta(`<div class="fila" style="justify-content:space-between"><h1 class="titulo peq">🔑 Panel del profe</h1><button class="btn peq sec" onclick="ir('#/')">Salir</button></div><div class="card muted" style="text-align:center">Trayendo los datos de ${esc(TEMA.nombre)} desde su hoja de Google… ⏳</div>`);
  try {
    const j = await (await fetch(`${urlRegistro()}?app=${APP}&clave=${encodeURIComponent(claveProfe())}`)).json();
    if (!j.ok) { localStorage.removeItem("arje_clave"); sessionStorage.removeItem("arje_clave"); toast("La clave ya no sirve"); return vistaMaster(); }
    M.datos = j; dibujarPanel();
  } catch { pinta(`<h1 class="titulo peq">🔑 Panel del profe</h1><div class="card">📡 No se pudo conectar con su hoja. Revise el internet. <button class="btn peq" onclick="panelMaster()">Reintentar</button></div>`); }
}
function lista() {
  const b = M.busca.toLowerCase();
  const L = (M.datos?.estudiantes || []).filter(s => (!M.filtroGrado || s.grado === M.filtroGrado) && (!M.filtroGrupo || s.grupo === M.filtroGrupo) && (!b || `${s.nombre} ${s.apodo} ${s.codigo}`.toLowerCase().includes(b)));
  const o = { grupo: (a, c) => (a.grupo + a.nombre).localeCompare(c.grupo + c.nombre), xp: (a, c) => c.xp - a.xp, aciertos: (a, c) => (a.resp ? a.ok / a.resp : 0) - (c.resp ? c.ok / c.resp : 0), ultimo: (a, c) => String(c.ultimo).localeCompare(String(a.ultimo)) };
  return L.sort(o[M.orden]);
}
const NOMBRE_ITEM = (id) => P(id)?.nombre || JUEGOS.find(j => j.id === id)?.n || id;
function dibujarPanel() {
  const D = M.datos, T = D.estudiantes, R = lista();
  const grupos = [...new Set(T.map(s => s.grupo))].sort(), grados = [...new Set(T.map(s => s.grado))].sort();
  const prom = R.length ? Math.round(R.reduce((s, r) => s + (r.resp ? r.ok / r.resp : 0), 0) / R.length * 100) : 0;
  const activos7 = R.filter(s => Date.now() - new Date(s.ultimo) < 7 * 864e5).length;
  const items = [...PARADAS.map(p => ({ id: p.id, n: `${p.emoji} ${p.nombre}` })), ...JUEGOS.filter(j => j.id !== TEMA.examen.id && j.id !== "arena").map(j => ({ id: j.id, n: `${j.e} ${j.n}` }))];
  const porI = items.map(x => { const d = D.filosofos[x.id]; return { ...x, pct: d?.n ? Math.round(d.ok / d.n * 100) : null }; }).filter(x => x.pct !== null || PARADAS.some(p => p.id === x.id));
  const fecha = (d) => d ? new Date(d).toLocaleString("es-CO", { dateStyle: "short", timeStyle: "short" }) : "";
  pinta(`<div class="fila" style="justify-content:space-between"><h1 class="titulo peq">🔑 Panel del profe · ${esc(TEMA.nombre)}</h1><button class="btn peq sec" onclick="ir('#/')">Salir</button></div>
  <div class="fila"><button class="btn peq" onclick="panelMaster()">🔄 Actualizar</button><button class="btn peq sec3" onclick="exportarCSV()">📊 Descargar para Excel</button>${CFG.URL_HOJA ? `<a class="btn peq sec" href="${CFG.URL_HOJA}" target="_blank" rel="noopener">📄 Abrir mi hoja de Google</a>` : ""}</div>
  <p class="muted" style="font-size:.9rem">📝 <b>Notas de 1,0 a 5,0:</b> al tocar «Actualizar», su hoja calcula la nota de cada estudiante en la pestaña <b>«${esc(TEMA.nombre)} – Notas»</b>. Las fechas y los porcentajes se cambian en la pestaña «Notas – Configuración».</p>
  <p class="muted">Actualizado: ${fecha(D.actualizado)} · ${D.total} registros de ${esc(TEMA.nombre)} (pestaña «${esc(TEMA.nombre)} – Eventos»)</p>
  <div class="kpis"><div class="kpi"><b>${R.length}</b>estudiantes</div><div class="kpi"><b>${activos7}</b>activos (7 días)</div><div class="kpi"><b>${prom}%</b>aciertos promedio</div><div class="kpi"><b>${R.reduce((s, r) => s + r.refl, 0)}</b>reflexiones</div></div>
  <div class="card"><div class="grid2"><div><label>Grado</label><select onchange="M.filtroGrado=this.value;dibujarPanel()"><option value="">Todos</option>${grados.map(g => `<option ${g === M.filtroGrado ? "selected" : ""}>${esc(g)}</option>`).join("")}</select></div>
  <div><label>Grupo</label><select onchange="M.filtroGrupo=this.value;dibujarPanel()"><option value="">Todos</option>${grupos.map(g => `<option ${g === M.filtroGrupo ? "selected" : ""}>${esc(g)}</option>`).join("")}</select></div></div>
  <div class="grid2"><div><label>Buscar</label><input id="mBusca" value="${esc(M.busca)}" placeholder="Nombre, apodo o código" oninput="M.busca=this.value;clearTimeout(window._mb);window._mb=setTimeout(()=>{dibujarPanel();const i=document.getElementById('mBusca');i.focus();i.setSelectionRange(i.value.length,i.value.length)},350)"></div>
  <div><label>Ordenar por</label><select onchange="M.orden=this.value;dibujarPanel()">${[["grupo", "Grupo y nombre"], ["xp", "Más XP"], ["aciertos", "Menos aciertos"], ["ultimo", "Último ingreso"]].map(([k, n]) => `<option value="${k}" ${M.orden === k ? "selected" : ""}>${n}</option>`).join("")}</select></div></div></div>
  <div class="card"><h2>Estudiantes (${R.length})</h2><p class="muted">Toque un estudiante para ver su trazabilidad completa.</p><div class="scroll-x"><table class="tabla"><tr><th>Estudiante</th><th>Grupo</th><th>XP</th><th>Estac.</th><th>Aciertos</th><th>Refl.</th><th>Min</th><th>Último</th></tr>
  ${R.map(r => `<tr class="click" onclick="verEstudiante('${esc(r.id)}')"><td><b>${esc(r.nombre)}</b><div class="muted">${esc(r.apodo)}</div></td><td>${esc(r.grupo)}</td><td class="n">${esc(r.xp)}</td><td class="n">${r.estaciones.length}/${ESTACIONES.length}</td><td class="n" style="color:${!r.resp ? "inherit" : r.ok / r.resp < .6 ? "var(--mal)" : "var(--ok)"}">${r.resp ? Math.round(r.ok / r.resp * 100) + "%" : "—"}</td><td class="n">${esc(r.refl)}</td><td class="n">${esc(r.minutos)}</td><td class="muted">${fecha(r.ultimo)}</td></tr>`).join("") || `<tr><td colspan="8" class="muted">Aún no hay estudiantes en ${esc(TEMA.nombre)}.</td></tr>`}</table></div></div>
  <div class="card"><h2>Aciertos por estación y juego</h2><p class="muted">Rojo: menos de 60 % · Amarillo: 60 a 79 % · Verde: 80 % o más.</p><div class="barras">${porI.map(x => `<div class="b"><span>${esc(x.n)}</span><div class="t"><i style="width:${x.pct ?? 0}%;background:${x.pct === null ? "transparent" : x.pct < 60 ? "var(--mal)" : x.pct < 80 ? "#e9b949" : "var(--ok)"}"></i></div><span>${x.pct === null ? "—" : x.pct + "%"}</span></div>`).join("")}</div></div>
  ${D.preguntas.length ? `<div class="card"><h2>Preguntas más difíciles</h2>${D.preguntas.map(q => `<div style="margin:10px 0"><b style="color:var(--mal)">${Math.round(q.mal / q.n * 100)}% de error</b> <span class="muted">(${esc(q.n)} respuestas · ${esc(NOMBRE_ITEM(q.item))})</span><div>${esc(q.p)}</div></div>`).join("")}</div>` : ""}
  <p class="muted" style="text-align:center"><a href="#" onclick="localStorage.removeItem('arje_clave');sessionStorage.removeItem('arje_clave');ir('#/');return false">Cerrar sesión del profe en este teléfono</a></p>`);
}
async function verEstudiante(id) {
  const r = M.datos.estudiantes.find(s => s.id === id); if (!r) return;
  pinta(`<button class="btn peq sec" onclick="dibujarPanel()">← Panel</button><h1>${esc(r.nombre)}</h1><p class="muted">Apodo: ${esc(r.apodo)} · Grado ${esc(r.grado)} · Grupo ${esc(r.grupo)}${r.codigo ? " · Código " + esc(r.codigo) : ""} · ${esc(r.nivel)}</p>
  <div class="kpis"><div class="kpi"><b>${esc(r.xp)}</b>XP</div><div class="kpi"><b>${r.estaciones.length}/${ESTACIONES.length}</b>estaciones</div><div class="kpi"><b>${r.resp ? Math.round(r.ok / r.resp * 100) : 0}%</b>aciertos (${r.ok}/${r.resp})</div><div class="kpi"><b>${esc(r.minutos)}</b>minutos</div></div>
  <div class="card"><h3>Estaciones superadas</h3><p>${PARADAS.map(p => `<span class="chip" style="margin:2px;${r.estaciones.includes(p.id) ? "" : "opacity:.3"}">${p.emoji} ${esc(p.nombre)}</span>`).join("")}</p>
  <h3>Insignias</h3><p>${INSIGNIAS.filter(b => r.insignias.includes(b.id)).map(b => `${b.emoji} ${esc(b.nombre)}`).join(" · ") || "—"}</p></div><div id="det"><div class="card muted" style="text-align:center">Cargando su historial… ⏳</div></div>`);
  window.scrollTo(0, 0);
  try {
    const j = await (await fetch(`${urlRegistro()}?accion=estudiante&app=${APP}&id=${encodeURIComponent(id)}&clave=${encodeURIComponent(claveProfe())}`)).json();
    const ev = (j.eventos || []).sort((a, b) => String(b.fecha).localeCompare(String(a.fecha)));
    const et = { glosario: "📖 Glosario", registro: "📝 Registro", chat: "💬 Chat", ficha: "📖 Historias", original: "📜 Textos originales", video: "🎬 Video", respuesta: "❓ Respuesta", reto: "⚔️ Reto", juego: "🎲 Juego", reflexion: "🖋️ Reflexión", insignia: "🏅 Insignia", nivel: "⬆️ Nivel", tiempo: "⏱️ Tiempo", ingreso: "🔥 Ingreso", mapa: "🗺️ Mapa", perfil: "✏️ Perfil" };
    const z = $("#det"); if (!z) return;
    z.innerHTML = `<div class="card"><h3>🖋️ Reflexiones</h3>${ev.filter(e => e.tipo === "reflexion").map(e => `<div style="margin:10px 0;border-left:3px solid var(--acento);padding-left:10px"><span class="muted">${new Date(e.fecha).toLocaleString("es-CO")} · ${esc(NOMBRE_ITEM(e.item))}</span><p>${esc(e.detalle)}</p></div>`).join("") || `<p class="muted">Sin reflexiones.</p>`}</div>
    <div class="card"><h3>🧾 Trazabilidad (últimos ${ev.length} registros)</h3><div class="scroll-x"><table class="tabla"><tr><th>Fecha</th><th>Acción</th><th>Detalle</th><th></th></tr>
    ${ev.map(e => `<tr><td class="muted">${new Date(e.fecha).toLocaleString("es-CO", { dateStyle: "short", timeStyle: "short" })}</td><td>${et[e.tipo] || esc(e.tipo)}</td><td>${esc(NOMBRE_ITEM(e.item))}${e.detalle && e.tipo !== "reflexion" ? `<div class="muted">${esc(String(e.detalle).slice(0, 140))}</div>` : ""}</td><td>${String(e.correcto) === "1" ? "✅" : String(e.correcto) === "0" ? "❌" : ""}</td></tr>`).join("")}</table></div></div>`;
  } catch { const z = $("#det"); if (z) z.innerHTML = `<div class="card muted">No se pudo cargar el historial.</div>`; }
}
function csv(filas) { return "\ufeff" + filas.map(f => f.map(v => `"${String(v ?? "").replace(/"/g, '""')}"`).join(";")).join("\r\n"); }
function exportarCSV() {
  const filas = [["Estudiante", "Apodo", "Grado", "Grupo", "Código", "XP", "Nivel", "Estaciones superadas", "Respuestas", "Aciertos", "% aciertos", "Reflexiones", "Minutos", "Primer ingreso", "Último ingreso"]];
  lista().forEach(r => filas.push([r.nombre, r.apodo, r.grado, r.grupo, r.codigo, r.xp, r.nivel, r.estaciones.length, r.resp, r.ok, r.resp ? Math.round(r.ok / r.resp * 100) : "", r.refl, r.minutos, r.primero, r.ultimo]));
  descargar(new Blob([csv(filas)], { type: "text/csv;charset=utf-8" }), `${TEMA.nombre.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, "_")}_notas_${hoy()}.csv`);
}

/* -------------------------------- inicio ------------------------------ */
if (TEMA.alIniciar) TEMA.alIniciar();
render();
enviar();
