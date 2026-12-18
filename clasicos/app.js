/* PAIDEÍA · Sócrates, Platón y Aristóteles — app hermana de ARJÉ
   Funciona sin conexión. El progreso se guarda en el teléfono y se envía solo
   a la hoja de Google del docente (pestaña propia de PAIDEÍA) cuando hay internet. */
"use strict";

/* ----------------------------- utilidades ----------------------------- */
const $ = (s, el = document) => el.querySelector(s);
const esc = (t) => String(t ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const uuid = () => (crypto.randomUUID ? crypto.randomUUID() : "id-" + Date.now().toString(36) + Math.random().toString(36).slice(2));
const barajar = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const hoy = () => new Date().toLocaleDateString("en-CA");
const P = (id) => PARADAS.find(p => p.id === id);
const color = (p) => SECCIONES[p.seccion]?.color || "#e9b949";
const ESTACIONES = PARADAS.map(p => p.id);
const APP = "paideia";
const CFG = window.PAIDEIA_CONFIG || {};

/* ------------------------------- estado ------------------------------- */
const CLAVE = "paideia_estado_v1";
const estadoInicial = () => ({ perfil: null, xp: 0, estaciones: {}, insignias: {}, reflexiones: [], juegos: {}, cola: [], log: [], tiempo: 0, racha: { ultimo: "", dias: 0 }, ajustes: { sfx: true, musica: false } });
let E = (() => { try { const e = Object.assign(estadoInicial(), JSON.parse(localStorage.getItem(CLAVE)) || {}); e.ajustes ||= { sfx: true, musica: false }; return e; } catch { return estadoInicial(); } })();
const guardar = () => { try { localStorage.setItem(CLAVE, JSON.stringify(E)); } catch { } };
const est = (id) => (E.estaciones[id] ||= { chat: false, ficha: false, griego: false, video: false, quiz: 0, aciertos: 0, intentos: 0, hecha: false });
const urlRegistro = () => CFG.URL_REGISTRO || localStorage.getItem("paideia_url") || "";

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
function revisarInsignias() {
  const h = (id) => E.estaciones[id]?.hecha;
  const de = (s) => PARADAS.filter(p => p.seccion === s).map(p => p.id);
  if (h("atenas")) darInsignia("primer_paso");
  if (de("socrates").every(h)) darInsignia("socratico");
  if (de("platon").every(h)) darInsignia("platonico");
  if (de("aristoteles").every(h)) darInsignia("aristotelico");
  if (E.reflexiones.length >= 3) darInsignia("pensador");
  if (ESTACIONES.every(h)) darInsignia("todos");
}

/* ------------------------- registro y envío automático ------------------
   El registro (Google Apps Script) es el mismo de ARJÉ, versión 3 o mayor,
   que guarda a PAIDEÍA en pestañas propias. Si el docente aún no lo ha
   actualizado, nada se pierde: los registros esperan en el teléfono. */
let cartero = { ok: localStorage.getItem("paideia_cartero") === "3", revisado: 0 };
async function revisarCartero() {
  const url = urlRegistro(); if (!url || !navigator.onLine) return cartero.ok;
  if (cartero.ok || Date.now() - cartero.revisado < 10 * 60e3) return cartero.ok;
  cartero.revisado = Date.now();
  try { const j = await (await fetch(`${url}?accion=version`)).json(); cartero.ok = Number(j.version) >= 3; if (cartero.ok) localStorage.setItem("paideia_cartero", "3"); } catch { }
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
    localStorage.setItem("paideia_ultimo_envio", new Date().toISOString());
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
/* Lira: notas pulsadas en el modo dórico (re mi fa sol la si do), como una cítara */
function lira(f, t, dur = .5, vol = .07, dest) { nota(f, t, dur, "triangle", vol, dest); nota(f * 2, t, dur * .6, "sine", vol * .35, dest); }
function sfx(tipo) {
  if (!E.ajustes.sfx) return;
  try {
    const a = ctx(); if (a.state === "suspended") a.resume();
    const t = a.currentTime;
    if (tipo === "ok") { [587, 740, 880].forEach((f, i) => lira(f, t + i * .07, .3, .08)); }
    else if (tipo === "mal") { nota(196, t, .22, "sawtooth", .045); nota(147, t + .12, .3, "sawtooth", .045); }
    else if (tipo === "tap") { nota(1175, t, .05, "sine", .035); }
    else if (tipo === "msg") { lira(988, t, .12, .05); lira(1318, t + .06, .14, .04); }
    else if (tipo === "combo") { [659, 880, 988, 1318].forEach((f, i) => lira(f, t + i * .05, .2, .06)); }
    else if (tipo === "nivel") { [294, 440, 587, 740, 880, 1175].forEach((f, i) => lira(f, t + i * .1, .5, .07)); }
    else if (tipo === "tic") { nota(1500, t, .03, "square", .02); }
  } catch { }
}
let musicaTimer = null, musicaGain = null;
const MELODIA = [0, 2, 3, 4, 3, 2, 0, -1, 0, 2, 4, 5, 4, 3, 2, 0], BAJO = [0, 0, 4, 4, 3, 3, 0, 0];
function musica(on) {
  clearInterval(musicaTimer); musicaTimer = null;
  if (!on) return;
  try {
    const a = ctx(); if (a.state === "suspended") a.resume();
    musicaGain ||= (() => { const g = a.createGain(); g.gain.value = .45; g.connect(a.destination); return g; })();
    const dor = [293.7, 329.6, 349.2, 392, 440, 493.9, 523.3, 587.3]; // re dórico
    const tono = (n) => n < 0 ? dor[dor.length + n] / 2 : dor[n % dor.length];
    let paso = 0; const pulso = 0.42;
    const tocar = () => {
      const t = a.currentTime + .05;
      for (let k = 0; k < 4; k++) {
        const i = (paso + k) % MELODIA.length;
        lira(tono(MELODIA[i]), t + k * pulso, pulso * 1.6, .04, musicaGain);
        if (i % 2 === 0) nota(tono(BAJO[(i / 2) % BAJO.length]) / 2, t + k * pulso, pulso * 2.4, "sine", .05, musicaGain);
      }
      paso = (paso + 4) % MELODIA.length;
    };
    tocar(); musicaTimer = setInterval(tocar, pulso * 4 * 1000);
  } catch { }
}
function alternar(k) {
  E.ajustes[k] = !E.ajustes[k]; guardar(); pintarBarra();
  if (k === "musica") musica(E.ajustes.musica);
  if (k === "sfx" && E.ajustes.sfx) sfx("tap");
  toast(k === "musica" ? (E.ajustes.musica ? "🎶 Lira encendida" : "Música apagada") : (E.ajustes.sfx ? "🔊 Sonidos encendidos" : "Sonidos apagados"));
}
document.addEventListener("click", (e) => { if (e.target.closest("button,.click")) sfx("tap"); }, true);

/* ------------------------------ efectos ------------------------------- */
function toast(t) { const el = $("#toast"); el.textContent = t; el.classList.add("ver"); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove("ver"), 2300); }
function vibrar(p) { try { navigator.vibrate && navigator.vibrate(p); } catch { } }
function confeti() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const c = $("#confeti"), x = c.getContext("2d"); c.width = innerWidth; c.height = innerHeight;
  const cols = ["#f2c14e", "#ef7a45", "#5b8cff", "#4fc48a", "#f6efe2", "#c43d3d"];
  const p = Array.from({ length: 140 }, () => ({ x: innerWidth / 2, y: innerHeight / 3, vx: (Math.random() - .5) * 14, vy: Math.random() * -11 - 3, s: Math.random() * 7 + 4, c: cols[Math.floor(Math.random() * cols.length)], r: Math.random() * 6, h: Math.random() < .3 }));
  let t = 0;
  (function paso() {
    x.clearRect(0, 0, c.width, c.height);
    p.forEach(q => { q.x += q.vx; q.y += q.vy; q.vy += .32; q.r += .2; x.save(); x.translate(q.x, q.y); x.rotate(q.r); x.fillStyle = q.c; if (q.h) { x.beginPath(); x.ellipse(0, 0, q.s * .9, q.s * .35, 0, 0, 7); x.fill(); } else x.fillRect(-q.s / 2, -q.s / 2, q.s, q.s * .6); x.restore(); });
    if (++t < 110) requestAnimationFrame(paso); else x.clearRect(0, 0, c.width, c.height);
  })();
}
function voces() { try { return speechSynthesis.getVoices(); } catch { return []; } }
function leer(texto, lang = "es") {
  if (!("speechSynthesis" in window)) return toast("Tu teléfono no permite lectura en voz alta");
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(texto); u.lang = lang === "el" ? "el-GR" : "es-ES"; u.rate = lang === "el" ? .8 : .95;
  const v = voces().find(v => new RegExp("^" + lang, "i").test(v.lang));
  if (v) u.voice = v; else if (lang === "el") toast("Tu teléfono no tiene voz griega instalada; puede sonar raro");
  speechSynthesis.speak(u);
}

/* ------------------------------- router ------------------------------- */
function ir(r) { if (location.hash === r) render(); else location.hash = r; }
window.addEventListener("hashchange", render);
function pintarBarra() {
  const n = nivel(), act = NIVELES[n].xp, sig = NIVELES[n + 1]?.xp;
  const pct = sig ? Math.round((E.xp - act) / (sig - act) * 100) : 100;
  $("#yo").innerHTML = E.perfil ? `<span class="av">${esc(E.perfil.avatar || "🦉")}</span><span class="nv"><b>${esc(E.perfil.apodo || E.perfil.nombre.split(" ")[0])}</b>Nv ${n + 1} · ${E.xp} XP<div class="xpbar"><i style="width:${pct}%"></i></div></span>` : `<span class="av">Π</span><span class="nv"><b class="marca">PAIDEÍA</b>Sócrates · Platón · Aristóteles</span>`;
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
  const vistas = { "": vistaInicio, ruta: vistaRuta, f: () => vistaParada(partes[1], partes[2] || "chat"), juegos: vistaJuegos, j: () => vistaJuego(partes[1]), logros: vistaLogros, perfil: vistaPerfil, mapa: vistaMapa, diario: vistaDiario, fuentes: vistaFuentes, certificado: vistaCertificado, master: vistaMaster, ranking: vistaRanking, griego: vistaGlosario };
  (vistas[r] || vistaInicio)();
  window.scrollTo(0, 0);
}
function pinta(html) { $("#app").innerHTML = html; }

/* ------------------------------ registro ------------------------------ */
let avatarSel = AVATARES[0];
function perfilArje() { try { return JSON.parse(localStorage.getItem("arje_estado_v1"))?.perfil || null; } catch { return null; } }
function vistaRegistro(editar = false, pre = null) {
  const p = pre || (editar && E.perfil) || {};
  const arje = !editar && !pre && perfilArje();
  return `${editar ? "" : `<div class="hero">${monedas()}<h1 class="titulo">PAIDEÍA</h1><p class="gr-hero">παιδεία</p>
  <p class="muted">Conversa con Sócrates, escapa de la caverna de Platón y razona como Aristóteles. Tres maestros, 2400 años, una sola pregunta: <b>¿cómo vivir bien?</b></p></div>`}
  ${arje ? `<div class="card arje click" onclick="usarArje()"><div class="fila"><span style="font-size:2.2rem">${esc(arje.avatar || "🦉")}</span><div style="flex:1"><b>¡Ya viajaste con ARJÉ!</b><div class="muted">Continúa como <b>${esc(arje.apodo || arje.nombre)}</b> (${esc(arje.grupo)}). Toca para usar tu mismo personaje.</div></div><span class="chip">Usar ➜</span></div></div>` : ""}
  <div class="card"><h2>${editar ? "Editar mi perfil" : "Crea tu personaje"}</h2>
  <form onsubmit="crearPerfil(event, ${editar})">
  <label>Elige tu emblema</label><div class="avatares" id="avatares"></div>
  <label>Tu apodo (lo verán tus compañeros en el ranking)</label><input id="rApodo" required minlength="3" maxlength="14" placeholder="Ej.: TábanoVeloz" value="${esc(p.apodo || "")}">
  <label>Nombres y apellidos (solo los ve tu profe)</label><input id="rNombre" required minlength="3" maxlength="80" autocomplete="name" placeholder="Ej.: Ana María Pérez" value="${esc(p.nombre || "")}">
  <div class="grid2"><div><label>Grado</label><select id="rGrado" required><option value="">Elige</option>${["10", "11", "Otro"].map(g => `<option ${p.grado === g ? "selected" : ""}>${g}</option>`).join("")}</select></div>
  <div><label>Grupo</label><input id="rGrupo" maxlength="10" placeholder="Ej.: 11A" required value="${esc(p.grupo || "")}"></div></div>
  <label>Código o documento (si tu profe lo pide)</label><input id="rCodigo" maxlength="20" value="${esc(p.codigo || "")}">
  <p class="aviso">🔒 Tu nombre y tu avance llegan solo a tu profe, para acompañar tu aprendizaje. En el ranking, tus compañeros ven solo tu apodo y tu XP. No uses tu nombre real como apodo.</p>
  <button class="btn rojo full" style="margin-top:8px">${editar ? "Guardar cambios" : "¡Entrar al ágora! 🏛️"}</button></form></div>
  ${editar ? "" : `<p class="muted" style="text-align:center"><a href="#/master">Soy docente: panel del profe</a> · <a href="../">Ir a ARJÉ (presocráticos)</a></p>`}`;
}
function usarArje() { const a = perfilArje(); if (!a) return; avatarSel = a.avatar || avatarSel; pinta(vistaRegistro(false, a)); armarAvatares(); toast("Revisa tus datos y entra 🏛️"); }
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
  const arje = perfilArje();
  E.perfil = { id: arje && arje.nombre === nombre ? arje.id : uuid(), ...datos, creado: new Date().toISOString() };
  guardar(); registrar("registro", "perfil", "Nuevo estudiante"); racha(); confeti(); sfx("nivel"); ir("#/f/atenas");
}

/* ------------------------------- inicio ------------------------------- */
function monedas() {
  const m = [["socrates", "ΣΩΚΡΑΤΗΣ", "Σ"], ["platon", "ΠΛΑΤΩΝ", "Π"], ["aristoteles", "ΑΡΙΣΤΟΤΕΛΗΣ", "Α"]];
  return `<div class="monedas" aria-hidden="true">${m.map(([s, n, l], i) => `<svg class="moneda m${i}" viewBox="0 0 120 120"><defs><path id="arc${i}" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0"/></defs>
  <circle cx="60" cy="60" r="57" fill="${SECCIONES[s].color}"/><circle cx="60" cy="60" r="52" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="2" stroke-dasharray="3 3"/>
  <text font-size="11" letter-spacing="3" fill="#1a0f0a" font-family="GFS Didot, serif"><textPath href="#arc${i}" startOffset="${i === 2 ? 2 : 10}%">${n} · ${n} ·</textPath></text>
  <circle cx="60" cy="60" r="32" fill="rgba(0,0,0,.18)"/><text x="60" y="76" text-anchor="middle" font-size="46" fill="#1a0f0a" font-family="GFS Didot, serif">${l}</text></svg>`).join("")}</div>`;
}
function siguienteEstacion() { return ESTACIONES.find(id => !E.estaciones[id]?.hecha); }
function vistaInicio() {
  racha();
  const sig = siguienteEstacion(), p = sig ? P(sig) : null;
  const hechas = ESTACIONES.filter(id => E.estaciones[id]?.hecha).length;
  const todas = PARADAS.flatMap(x => x.frases.filter(fr => fr.g.length < 90).map(fr => ({ ...fr, quien: x.quien })));
  const fd = todas[Math.floor(Date.now() / 864e5) % todas.length];
  pinta(`<div class="hero">${monedas()}<p class="muted">🔥 Racha: <b>${E.racha.dias} día(s)</b> · ${hechas}/${ESTACIONES.length} estaciones</p><h1 class="titulo peq">${esc(NIVELES[nivel()].nombre)}</h1></div>
  ${p ? `<div class="card click continuar" style="--c:${color(p)}" onclick="ir('#/f/${p.id}')"><span class="chip osc">▶ Sigue tu camino</span>
  <div class="fila" style="margin-top:8px"><span class="emo">${p.emoji}</span><div><div class="sec-n">${esc(SECCIONES[p.seccion].nombre)}</div><h2 style="margin:0">${esc(p.nombre)}</h2><div class="muted">${esc(p.lema)}</div></div></div></div>`
      : `<div class="card click continuar" onclick="ir('#/j/oraculo')"><span class="chip osc">¡Ruta completa!</span><h2>Enfrenta al Oráculo de Delfos 📜</h2></div>`}
  <div class="card frase-dia"><span class="chip">🏺 Frase griega del día</span><div class="griego">${esc(fd.g)}</div><div class="translit">${esc(fd.t)}</div><q>«${esc(fd.es)}»</q><div class="muted">— ${esc(fd.ref)}</div>
  <div class="fila" style="margin-top:8px"><button class="btn peq sec" onclick='leer(${JSON.stringify(fd.g)},"el")'>🔊 Griego</button><button class="btn peq sec" onclick='leer(${JSON.stringify(fd.es)})'>🔊 Español</button></div></div>
  <div class="grid2">
   <div class="card click tile" onclick="ir('#/j/caverna')" style="background:linear-gradient(160deg,#1b1530,#000)"><div class="emo">🕯️</div><h3>Escapa de la caverna</h3><div class="muted">De las sombras al sol</div></div>
   <div class="card click tile" onclick="ir('#/j/elenchos')" style="background:linear-gradient(160deg,#ef7a45,#8f2d1b)"><div class="emo">❓</div><h3>Duelo con Sócrates</h3><div style="font-size:.85rem">¿Resistirás sus preguntas?</div></div>
   <div class="card click tile" onclick="ir('#/j/arena')" style="background:linear-gradient(160deg,#5b8cff,#22306e)"><div class="emo">⚡</div><h3>Ágora relámpago</h3><div style="font-size:.85rem">3 vidas. ¿Cuántas aguantas?</div></div>
   <div class="card click tile" onclick="ir('#/ranking')" style="background:linear-gradient(160deg,#4fc48a,#1d5c3e)"><div class="emo">🏆</div><h3>Ranking</h3><div style="font-size:.85rem">Tu grupo ${esc(E.perfil.grupo)}</div></div>
  </div>
  <div class="grid2"><div class="card click tile" onclick="ir('#/mapa')"><div class="emo">🗺️</div><h3>Mapa de Atenas</h3></div><div class="card click tile" onclick="ir('#/griego')"><div class="emo">Ω</div><h3>Glosario griego</h3></div></div>
  <div class="grid2"><div class="card click tile" onclick="ir('#/diario')"><div class="emo">🖋️</div><h3>Diario</h3><div class="muted">${E.reflexiones.length} reflexiones</div></div><div class="card click tile" onclick="ir('#/juegos')"><div class="emo">🎲</div><h3>Juegos</h3><div class="muted">${JUEGOS.length} retos</div></div></div>
  <p class="muted" style="text-align:center;margin-top:18px"><a href="#/fuentes">📚 Fuentes académicas</a> · <a href="../">🌀 ARJÉ: presocráticos</a></p>`);
}

/* -------------------------------- ruta -------------------------------- */
function estrellas(pct) { const n = pct >= 90 ? 3 : pct >= 75 ? 2 : pct >= 60 ? 1 : 0; return "★".repeat(n) + "☆".repeat(3 - n); }
function vistaRuta() {
  const sig = siguienteEstacion();
  let html = `<h1 class="titulo peq">🧭 Camino de la Paideía</h1><p class="muted">Del ágora de Sócrates a la Academia de Platón y al Liceo de Aristóteles. Cada estación tiene chat, historias, frases en griego, video y un reto. Pasa con 60 % o más.</p>`;
  let seccion = "", k = 0;
  PARADAS.forEach((p) => {
    if (p.seccion !== seccion) {
      if (seccion) html += `</div>`; seccion = p.seccion; const S = SECCIONES[p.seccion];
      html += `<div class="templo" style="--c:${S.color}"><div class="fronton"><span>${esc(S.griego)}</span></div><div class="friso">${esc(S.nombre)}</div><div class="columnas"><i></i><i></i><i></i><i></i><i></i></div></div><div class="camino">`;
    }
    const s = E.estaciones[p.id] || {}, lado = ["", "izq", "", "der"][k++ % 4];
    html += `<button class="nodo ${lado} ${s.hecha ? "hecha" : ""} ${p.id === sig ? "siguiente" : ""}" onclick="ir('#/f/${p.id}')"><span class="bola" style="--c:${color(p)}">${p.emoji}</span><span class="nn">${esc(p.nombre)}</span><span class="estr">${s.intentos ? estrellas(s.quiz) : p.id === sig ? "¡Aquí!" : ""}</span></button>`;
  });
  pinta(html + `</div>`);
}

/* ------------------------------ estación ------------------------------ */
function pasosDe(p) { return [["chat", "💬", "Chat"], ["historias", "📜", "Historias"], ["griego", "Ω", "Griego"], ...(p.videos.length ? [["video", "🎬", "Video"]] : []), ["reto", "⚔️", "Reto"]]; }
function vistaParada(id, paso) {
  const p = P(id); if (!p) return ir("#/ruta");
  const s = est(id), c = color(p), pasos = pasosDe(p);
  const visto = { chat: s.chat, historias: s.ficha, griego: s.griego, video: s.video, reto: s.intentos > 0 };
  pinta(`<div class="portada" style="--c:${c}"><div class="meandro"></div><div class="ico">${p.emoji}</div><div class="sec-n">${esc(SECCIONES[p.seccion].nombre)}</div><h1 style="margin:.1em 0">${esc(p.nombre)}</h1><div class="gr">${esc(p.griego)} · ${esc(p.fechas)}</div><div class="lema">${esc(p.lema)}</div></div>
  <div class="pasos" style="grid-template-columns:repeat(${pasos.length},minmax(0,1fr))">${pasos.map(([k, e, n]) => `<button class="${k === paso ? "activo" : ""} ${visto[k] ? "visto" : ""}" onclick="ir('#/f/${id}/${k}')"><span>${visto[k] && k !== paso ? "✅" : e}</span>${n}</button>`).join("")}</div><div id="zona"></div>`);
  const z = $("#zona");
  const fn = { chat, historias, griego: griegoVista, video: videoVista, reto: retoTimer }[paso] || chat; fn(z, p);
}
function siguientePaso(p, actual) { const ps = pasosDe(p).map(x => x[0]); return ps[ps.indexOf(actual) + 1] || "reto"; }
const NOMBRE_PASO = { historias: "Ver sus historias 📜", griego: "Leer las frases en griego Ω", video: "Ver el video 🎬", reto: "¡Al reto! ⚔️" };
function chat(z, p) {
  const guion = (CHATS[p.id] || []).slice(), q = QUIEN[p.id] || { n: p.quien, e: p.emoji };
  z.innerHTML = `<div class="chat-top"><span class="mini" style="--c:${color(p)}">${q.e}</span><div><b>${esc(q.n)}</b><div class="muted en-linea">en línea desde hace 2400 años</div></div></div><div class="chat" id="chat"></div><div id="chatFin"></div>`;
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
    $("#chatFin").innerHTML = `<button class="btn full" style="margin-top:10px" onclick="ir('#/f/${p.id}/historias')">${NOMBRE_PASO.historias}</button>`;
  };
  sigue();
}
function historias(z, p) {
  const c = color(p);
  const tarjetas = [
    ...p.bio.map((t, i) => ({ t, e: i === 0 ? p.emoji : i === 1 ? "🏺" : "💡", tit: ["Lo esencial", "La historia", "La gran idea"][i] || "Más" })),
    ...p.ideas.map((t) => ({ t, e: "✦", tit: "Concepto clave" })),
    { t: p.curiosidad, e: "🤯", tit: "¿Sabías que…?" }
  ];
  const fondos = [`linear-gradient(160deg,${c},#1a0f0a)`, "linear-gradient(160deg,#c4552d,#2a120a)", "linear-gradient(160deg,#2b2f6e,#0d0a1a)", "linear-gradient(160deg,#1d5c3e,#0b1a12)"];
  z.innerHTML = `<div class="historias" id="hist">${tarjetas.map((t, i) => `<div class="historia" style="background:${fondos[i % fondos.length]}"><span class="num">${i + 1}/${tarjetas.length} · ${esc(t.tit)}</span><span class="grande">${t.e}</span><div>${esc(t.t)}</div></div>`).join("")}</div>
  <div class="puntos" id="pts">${tarjetas.map((_, i) => `<i class="${i ? "" : "on"}"></i>`).join("")}</div>
  <div class="fila" style="justify-content:space-between;margin-top:12px"><button class="btn sec peq" id="ant" aria-label="Anterior">◀</button><button class="btn peq sec" onclick='leer(${JSON.stringify(tarjetas.map(t => t.t).join(". "))})'>🔊 Escuchar todo</button><button class="btn peq" id="sig" aria-label="Siguiente">▶</button></div><div id="histFin"></div>`;
  const h = $("#hist"), pts = [...$("#pts").children]; let actual = 0;
  const mover = (k) => { k = Math.max(0, Math.min(tarjetas.length - 1, k)); h.scrollTo({ left: h.children[k].offsetLeft - h.offsetLeft - (h.clientWidth - h.children[k].offsetWidth) / 2, behavior: "smooth" }); };
  $("#ant").onclick = () => mover(actual - 1); $("#sig").onclick = () => mover(actual + 1);
  const terminado = () => {
    const s = est(p.id);
    if (!s.ficha) { s.ficha = true; guardar(); registrar("ficha", p.id, "Vio las historias"); sumarXP(10, "Historias vistas"); }
    $("#histFin").innerHTML = `<button class="btn full" style="margin-top:12px" onclick="ir('#/f/${p.id}/griego')">${NOMBRE_PASO.griego}</button>`;
  };
  h.addEventListener("scroll", () => {
    const k = Math.round(h.scrollLeft / (h.children[0].offsetWidth + 12)); if (k === actual) return; actual = k;
    pts.forEach((x, i) => x.classList.toggle("on", i === k)); sfx("tic");
    if (k >= tarjetas.length - 1) terminado();
  }, { passive: true });
  if (est(p.id).ficha) terminado();
}
function griegoVista(z, p) {
  const vistas = new Set();
  z.innerHTML = `<p class="aviso">Ω Frases auténticas en griego antiguo. Toca <b>«Descifrar»</b> para ver cómo se lee y qué significa. La cita (por ejemplo, <b>Apología 38a</b> o <b>1098a18</b>) es la «dirección» del texto: sirve en cualquier edición del mundo.</p>
  ${p.frases.map((fr, i) => `<div class="papiro" id="pap${i}"><div class="ref">${esc(fr.ref)}</div><div class="griego">${esc(fr.g)}</div>
  <div class="oculto"><div class="translit">${esc(fr.t)}</div><blockquote>«${esc(fr.es)}»</blockquote>${fr.nota ? `<div class="nota">${esc(fr.nota)}</div>` : ""}</div>
  <div class="fila"><button class="btn peq oscuro" data-i="${i}">🔓 Descifrar</button><button class="btn peq sec2" onclick='leer(${JSON.stringify(fr.g.replace(/\[…\]/g, ""))},"el")'>🔊 Griego</button><button class="btn peq sec2" onclick='leer(${JSON.stringify(fr.es)})'>🔊 Español</button></div></div>`).join("")}
  <p class="muted" style="font-size:.82rem">La voz del teléfono usa la pronunciación del griego moderno, no la antigua. <a href="#/griego">Ver glosario y alfabeto</a></p>
  <div id="grFin"></div>`;
  const fin = () => {
    const s = est(p.id);
    if (!s.griego) { s.griego = true; guardar(); registrar("griego", p.id, "Descifró las frases en griego"); sumarXP(10, "Frases descifradas"); }
    $("#grFin").innerHTML = `<button class="btn rojo full" onclick="ir('#/f/${p.id}/${siguientePaso(p, "griego")}')">${NOMBRE_PASO[siguientePaso(p, "griego")]}</button>`;
  };
  z.querySelectorAll("[data-i]").forEach(b => b.onclick = () => { const i = +b.dataset.i; $("#pap" + i).classList.add("abierto"); b.remove(); vistas.add(i); sfx("ok"); if (vistas.size === p.frases.length) fin(); });
  if (est(p.id).griego) { z.querySelectorAll(".papiro").forEach(x => x.classList.add("abierto")); z.querySelectorAll("[data-i]").forEach(b => b.remove()); fin(); }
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
    $("#vFin").innerHTML = `<button class="btn rojo full" onclick="ir('#/f/${p.id}/reto')">¡Al reto! ⚔️</button>`;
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
  z.innerHTML = `<div class="card" style="text-align:center"><div style="font-size:3rem">⚔️</div><h2>Reto: ${esc(p.nombre)}</h2><p class="muted">${p.quiz.length} preguntas · 20 segundos cada una · responde rápido y haz combos 🔥</p><button class="btn rojo full" id="go">¡Empezar!</button></div>`;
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
  return `<div class="card" style="text-align:center"><div style="font-size:3.4rem">${pct >= 60 ? "🏅" : "💪"}</div><h2>${ac} de ${tot} · ${pts} puntos</h2><div style="font-size:1.8rem;color:var(--oro)">${estrellas(pct)}</div>
  <p>${pct >= 60 ? "¡Estación superada! 🎉" : "Casi. Necesitas 60 %. Repasa las historias y vuelve 💪"}</p></div>
  <div class="card"><h3>🖋️ Para tu diario (+15 XP)</h3><p>${esc(p.reflexion)}</p><textarea id="refl" rows="4" placeholder="Escribe lo que piensas y por qué (mínimo 20 letras)…"></textarea>
  <button class="btn azul full" style="margin-top:8px" onclick="guardarReflexion('${p.id}')">Guardar reflexión</button></div>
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
function quiz(zona, preguntas, { titulo, item, alTerminar, n, tiempo = 0, vidas = 0, html = false }) {
  const preparar = (lista) => lista.map(q => ({ ...q, ops: barajar(q.o.map((t, k) => ({ t, ok: k === q.r }))) }));
  let ps = preparar(barajar(preguntas).slice(0, n || preguntas.length));
  let i = 0, ac = 0, combo = 0, pts = 0, vida = vidas, reloj = null;
  const paso = () => {
    clearInterval(reloj);
    if (i >= ps.length || (vidas && vida <= 0)) { zona.innerHTML = alTerminar(ac, i, pts); return; }
    if (vidas && i === ps.length - 1) ps = ps.concat(preparar(barajar(preguntas)));
    const q = ps[i];
    zona.innerHTML = `<div class="card"><div class="hud"><span class="chip">${esc(titulo)}</span><span class="combo ${combo >= 3 ? "fuego" : ""}">${combo >= 2 ? `🔥 x${Math.min(combo, 5)}` : ""}</span><span>${vidas ? `<span class="vidas">${"🏺".repeat(vida)}${"⚱️".repeat(vidas - vida)}</span>` : `${i + 1}/${ps.length}`}</span></div>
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
const JUEGOS = [
  { id: "caverna", e: "🕯️", n: "Escapa de la caverna", d: "Adivina las sombras, sube hacia la luz y decide si vuelves." },
  { id: "elenchos", e: "❓", n: "Duelo con Sócrates", d: "Defiende una definición… si puedes. Basado en República I, Laques y Eutifrón." },
  { id: "arena", e: "⚡", n: "Ágora relámpago", d: "Preguntas sin fin, 3 ánforas de vida y 15 segundos." },
  { id: "quien", e: "🏺", n: "¿Quién lo dijo? (en griego)", d: "Lee la frase original y adivina: ¿Sócrates, Platón o Aristóteles?" },
  { id: "linea", e: "📏", n: "La línea dividida", d: "Clasifica cada cosa en el grado de conocimiento que le toca." },
  { id: "auriga", e: "🐎", n: "El auriga", d: "¿Qué parte de tu alma habla? Mantén el carro en equilibrio." },
  { id: "causas", e: "🔎", n: "Las cuatro causas", d: "De la estatua de bronce a tu celular." },
  { id: "silogismos", e: "🧩", n: "Fábrica de silogismos", d: "¿Válido o inválido? Cuidado con las trampas." },
  { id: "medio", e: "⚖️", n: "El justo medio", d: "Encuentra la virtud entre dos vicios." },
  { id: "vocab", e: "Ω", n: "Reto de vocabulario griego", d: "¿Qué significa psychḗ? ¿Y eudaimonía? 10 palabras, 25 segundos." },
  { id: "cronos", e: "⏳", n: "Cronos", d: "Ordena los grandes momentos de Atenas." },
  { id: "oraculo", e: "📜", n: "Examen del Oráculo", d: "15 preguntas. Con 80 % ganas tu certificado." }
];
function vistaJuegos() {
  pinta(`<h1 class="titulo peq">🎲 Juegos</h1><p class="muted">Ganas XP cuando superas tu mejor marca.</p><div class="juegos">` +
    JUEGOS.map(j => { const r = E.juegos[j.id]; return `<div class="card click juego" onclick="ir('#/j/${j.id}')"><span class="emo">${j.e}</span><div style="flex:1"><h3 style="margin:0">${j.n}</h3><div class="muted">${j.d}</div></div>${r ? `<span class="chip">${j.id === "arena" ? `🏆 ${r.mejor} pts` : `Mejor: ${r.mejor}%`}</span>` : ""}</div>`; }).join("") +
    `</div><div class="card click juego" onclick="ir('#/mapa')"><span class="emo">🗺️</span><div><h3 style="margin:0">Mapa de Atenas</h3><div class="muted">El ágora, la Academia, el Liceo y la cárcel de Sócrates.</div></div></div>`);
}
function resultadoJuego(id, pct, extra = "", esPuntos = false) {
  const r = E.juegos[id] ||= { mejor: 0, veces: 0 };
  const mejora = Math.max(0, pct - r.mejor); r.veces++; r.mejor = Math.max(r.mejor, pct); guardar();
  registrar("juego", id, `${JUEGOS.find(j => j.id === id)?.n || id}: ${pct}${esPuntos ? " pts" : "%"}`, null, pct);
  sumarXP(esPuntos ? Math.min(60, Math.round(mejora / 50)) : Math.round(mejora / 2), "¡Nuevo récord!");
  if (mejora > 0 && r.veces > 1) { confeti(); sfx("nivel"); }
  return `<div class="card" style="text-align:center"><div style="font-size:3.4rem">${esPuntos ? "⚡" : pct >= 80 ? "🏆" : pct >= 50 ? "👏" : "💪"}</div><h2>${pct}${esPuntos ? " puntos" : " %"}</h2><p class="muted">Tu récord: ${r.mejor}${esPuntos ? " pts" : " %"}</p>${extra}
  <div class="fila" style="justify-content:center"><button class="btn rojo" onclick="ir('#/j/${id}')">Jugar otra vez</button><button class="btn sec" onclick="ir('#/juegos')">Juegos</button></div></div>`;
}
function vistaJuego(id) {
  const j = JUEGOS.find(x => x.id === id); if (!j) return ir("#/juegos");
  pinta(`<button class="btn peq sec no-print" onclick="ir('#/juegos')">← Juegos</button><h1 class="titulo peq">${j.e} ${j.n}</h1><div id="zona"></div>`);
  ({ arena: jArena, quien: jQuien, elenchos: jElenchos, caverna: jCaverna, linea: jLinea, auriga: jAuriga, causas: jCausas, silogismos: jSilogismos, medio: jMedio, vocab: jVocab, cronos: jCronos, oraculo: jOraculo })[id]($("#zona"));
}
const todasPreguntas = () => PARADAS.flatMap(p => p.quiz.map(q => ({ ...q, e: `${q.e} (${p.quien})` })));
function jArena(z) {
  z.innerHTML = `<div class="card" style="text-align:center"><div style="font-size:3rem">🏺🏺🏺</div><p>Preguntas de <b>todas</b> las estaciones, una tras otra. Tienes <b>3 ánforas de vida</b> y <b>15 segundos</b> por pregunta. Los combos multiplican tus puntos 🔥</p><button class="btn rojo full" id="go">¡Entrar al ágora!</button></div>`;
  $("#go").onclick = () => quiz(z, todasPreguntas(), { titulo: "Ágora", item: "arena", tiempo: 15, vidas: 3, alTerminar: (ac, t, pts) => resultadoJuego("arena", pts, `<p>Respondiste bien ${ac} preguntas.</p>`, true) });
}
function jQuien(z) {
  const autores = ["Sócrates (en boca de Platón)", "Platón", "Aristóteles"];
  const autor = (p, fr) => /^Aristóteles/.test(fr.ref) ? 2 : /^Platón/.test(fr.ref) ? (p.seccion === "socrates" ? 0 : 1) : -1;
  const pool = PARADAS.flatMap(p => p.frases.map(fr => ({ fr, a: autor(p, fr) }))).filter(x => x.a >= 0 && /[α-ω]/.test(x.fr.g));
  const preguntas = barajar(pool).slice(0, 10).map(({ fr, a }) => ({ html: true, txt: fr.g, p: `<div class="griego">${esc(fr.g)}</div><div class="translit">${esc(fr.t)}</div>`, o: [autores[a], ...autores.filter((_, k) => k !== a)], r: 0, e: `«${fr.es}» — ${fr.ref}.` }));
  z.innerHTML = `<p class="aviso">Ojo: Sócrates no escribió nada. Cuando decimos «Sócrates» aquí, es el Sócrates que habla en los diálogos de Platón, sobre todo en la Apología y los diálogos de juventud.</p><div id="zq"></div>`;
  quiz($("#zq"), preguntas, { titulo: "¿Quién lo dijo?", item: "quien", tiempo: 30, alTerminar: (ac, t) => { const pct = Math.round(ac / t * 100); if (ac >= 8) darInsignia("helenista"); return resultadoJuego("quien", pct); } });
}
function jOraculo(z) {
  z.innerHTML = `<div class="card" style="text-align:center"><div style="font-size:3rem">📜</div><p>La Pitia de Delfos te hará <b>15 preguntas</b> sobre todo el camino. Con <b>80 %</b> ganas la insignia y tu <b>certificado</b>.</p><p class="griego" style="font-size:1.4rem">Γνῶθι σαυτόν</p><p class="muted">«Conócete a ti mismo»</p><button class="btn rojo full" id="emp">Consultar al Oráculo</button></div>`;
  $("#emp").onclick = () => quiz(z, todasPreguntas(), {
    titulo: "Oráculo", item: "oraculo", n: 15, tiempo: 25, alTerminar: (ac, t) => {
      const pct = Math.round(ac / t * 100);
      if (pct >= 80) { const primera = !E.insignias.oraculo; darInsignia("oraculo"); E.certificado = { pct, fecha: new Date().toISOString() }; guardar(); if (primera) sumarXP(100, "¡El Oráculo te eligió!"); }
      return resultadoJuego("oraculo", pct, pct >= 80 ? `<p><a class="btn" href="#/certificado">Ver mi certificado 📜</a></p>` : `<p>Necesitas 80 %. ¡Repasa y vuelve!</p>`);
    }
  });
}

/* ---- Duelo con Sócrates ---- */
function jElenchos(z) {
  z.innerHTML = `<p class="muted">Eres el interlocutor de Sócrates. Él te refutará con preguntas, como en los diálogos reales. Ganas puntos de <b>honestidad intelectual</b> cuando reconoces una buena refutación. Elige el tema:</p>
  ${ELENCHOS.map((d, i) => `<div class="card click juego" onclick="duelo(${i})"><span class="emo">${d.emoji}</span><div><h3 style="margin:0">${esc(d.tema)}</h3><div class="muted">Platón, ${esc(d.fuente)}</div></div></div>`).join("")}`;
}
function duelo(n) {
  const d = ELENCHOS[n], z = $("#zona"); let r = 0, honestos = 0;
  const ronda = () => {
    if (r >= d.rondas.length) {
      const pct = Math.round(honestos / d.rondas.length * 100);
      if (pct === 100) darInsignia("aporia");
      z.innerHTML = `<div class="card aporia"><div style="font-size:3rem">🌀</div><h2>¡Aporía!</h2><p>Ninguna definición resistió. Pero ahora ya no crees saber lo que no sabes: <b>ese es el comienzo de la filosofía</b>.</p><p class="muted">${esc(d.aporia)}</p></div>
      <div class="card"><h3>🖋️ Tu propia definición (+15 XP)</h3><p>${esc(d.tema)} Propón una definición mejor e imagina el contraejemplo que te pondría Sócrates.</p><textarea id="reflE" rows="4"></textarea><button class="btn azul full" style="margin-top:8px" onclick="guardarReflexion('metodo','#reflE',${esc(JSON.stringify(d.tema + " (duelo con Sócrates)"))})">Guardar reflexión</button></div>` + resultadoJuego("elenchos", pct);
      return;
    }
    const x = d.rondas[r];
    const ops = barajar([{ t: x.buena, ok: true }, { t: x.mala, ok: false }]);
    z.innerHTML = `<div class="progreso"><i style="width:${r / d.rondas.length * 100}%"></i></div>
    <div class="escena"><div class="burbuja yo grande">«${esc(x.def)}»<small>Tu definición (la de ${esc(x.quien)}, ${esc(d.fuente.split(" ")[0])} ${esc(x.ref)})</small></div>
    <div class="quien"><span class="mini" style="--c:var(--terracota)">🧔</span><div class="burbuja f">${esc(x.contra)}</div></div></div>
    <div class="opciones">${ops.map((o, k) => `<button data-k="${k}">${esc(o.t)}</button>`).join("")}</div><div id="fb"></div>`;
    z.querySelectorAll("[data-k]").forEach(b => b.onclick = () => {
      const o = ops[+b.dataset.k]; z.querySelectorAll("[data-k]").forEach(x => x.disabled = true);
      if (o.ok) { honestos++; sfx("ok"); } else { sfx("mal"); vibrar([60, 30, 60]); }
      registrar("respuesta", "elenchos", `${d.tema}: ${x.def}`, o.ok);
      $("#fb").innerHTML = `<div class="quien" style="margin-top:10px"><span class="mini" style="--c:var(--terracota)">🧔</span><div class="burbuja f">${o.ok ? "¡Excelente, amigo! Reconocer el error es más valioso que ganar. " : "Mmm… ¿seguro? Piénsalo: "}${esc(x.porque)}</div></div><button class="btn full" style="margin-top:12px" id="sigR">${r + 1 < d.rondas.length ? "Probar otra definición ➜" : "Ver el final ➜"}</button>`;
      $("#sigR").onclick = () => { r++; ronda(); };
    });
  };
  ronda();
}

/* ---- Escapa de la caverna ---- */
function jCaverna(z) {
  let etapa = 0, puntos = 0;
  const sombras = barajar(SOMBRAS).slice(0, 4);
  const escena = (fondo, html) => { z.innerHTML = `<div class="cueva ${fondo}"><div class="luz"></div>${html}</div>`; };
  const etapas = [
    () => { // 1. sombras
      let i = 0;
      const sombra = () => {
        if (i >= sombras.length) return siguiente();
        const s = sombras[i], ops = barajar(s.o.map((t, k) => ({ t, ok: k === 0 })));
        escena("e1", `<div class="pared"><span class="sombra">${s.e}</span></div><div class="cadenas">⛓️ ⛓️ ⛓️</div>
        <div class="txt"><b>1 · Eikasía.</b> Estás encadenado mirando la pared. ¿Qué sombra pasa? (${i + 1}/4)</div>
        <div class="opciones centro">${ops.map((o, k) => `<button data-k="${k}">${esc(o.t)}</button>`).join("")}</div>`);
        z.querySelectorAll("[data-k]").forEach(b => b.onclick = () => { const ok = ops[+b.dataset.k].ok; if (ok) { puntos += 10; sfx("ok"); } else sfx("mal"); registrar("respuesta", "caverna", "Sombra: " + s.o[0], ok); toast(ok ? "✅ ¡Bien adivinado!" : `Era: ${s.o[0]}`); i++; setTimeout(sombra, 700); });
      };
      sombra();
    },
    () => escena("e2", `<div class="fuego">🔥</div><div class="muro">${sombras.map(s => `<span>${s.e}</span>`).join("")}</div>
      <div class="txt"><b>2 · Pístis.</b> ¡Te liberaron! Al girar ves el fuego y los objetos que proyectaban las sombras. Te duelen los ojos. ¿Qué es más real?</div>
      <div class="opciones centro"><button data-ok="1">Los objetos: las sombras eran solo sus copias</button><button data-ok="0">Las sombras: siempre las he visto</button></div>`),
    () => escena("e3", `<div class="lago"><span class="reflejo">🌳</span><span class="reflejo">🌙</span></div>
      <div class="txt"><b>3 · Diánoia.</b> Te arrastran afuera. La luz te ciega; primero solo puedes mirar los reflejos en el agua y las estrellas de noche. Como el matemático que razona con figuras para pensar en lo que no se ve… ¿Qué haces?</div>
      <div class="opciones centro"><button data-ok="1">Acostumbro la vista poco a poco</button><button data-ok="0">Corro de vuelta a la cueva: duele demasiado</button></div>`),
    () => escena("e4", `<div class="sol">☀️</div>
      <div class="txt"><b>4 · Nóēsis.</b> Por fin miras el sol, que da luz, calor y vida a todo. En la alegoría simboliza…</div>
      <div class="opciones centro"><button data-ok="1">La Idea del Bien</button><button data-ok="0">El rey de Atenas</button><button data-ok="0">El fuego de la caverna</button></div>`),
    () => escena("e5", `<div class="sol peq">☀️</div><div class="txt"><b>5 · El regreso.</b> Recuerdas a tus compañeros encadenados. Si vuelves, al principio no verás en la oscuridad, se burlarán de ti… y si pudieran, te matarían (República VII 517a). ¿Qué decides?</div>
      <div class="opciones centro"><button data-ok="1" data-v="volver">Vuelvo para liberarlos</button><button data-ok="1" data-v="quedar">Me quedo afuera</button></div>`)
  ];
  const siguiente = () => {
    etapa++;
    if (etapa >= etapas.length) return final();
    etapas[etapa]();
    z.querySelectorAll("[data-ok]").forEach(b => b.onclick = () => {
      const ok = b.dataset.ok === "1"; registrar("respuesta", "caverna", `Etapa ${etapa + 1}`, ok);
      if (b.dataset.v) { decision = b.dataset.v; sfx("ok"); return siguiente(); }
      if (ok) { puntos += 15; sfx("ok"); toast("✅ Subes hacia la luz"); siguiente(); } else { sfx("mal"); toast("La caverna te atrae… intenta otra vez"); b.disabled = true; puntos -= 5; }
    });
  };
  let decision = "";
  const final = () => {
    darInsignia("liberado");
    const pct = Math.max(0, Math.min(100, Math.round(puntos / 85 * 100)));
    z.innerHTML = `<div class="card linea-final"><h2>☀️ ¡Saliste de la caverna!</h2><p>${decision === "volver" ? "Elegiste volver. Es lo que Platón pide al filósofo: bajar de nuevo para ayudar a los demás, aunque sea peligroso (República VII 519c-520c). Como Sócrates." : "Elegiste quedarte. Platón entendería la tentación… pero en su República el que se libera debe volver, porque la ciudad necesita que gobiernen los que han visto la luz (519c-520c)."}</p>
    <h3>Tu viaje fue la línea dividida</h3><div class="linea-svg">${SEGMENTOS.map((s, i) => `<div style="--c:${s.c};flex:${[1, 1.6, 1.6, 2.6][i]}"><b>${s.n}</b><small>${s.d}</small></div>`).join("")}</div>
    <p class="muted">República VI 509d-511e: opinión (eikasía, pístis) y ciencia (diánoia, nóēsis).</p></div>` + resultadoJuego("caverna", pct);
  };
  etapa = 0; etapas[0]();
}

/* ---- La línea dividida ---- */
function jLinea(z) {
  const items = barajar(LINEA).slice(0, 10); let i = 0, ac = 0;
  const paso = () => {
    if (i >= items.length) { const pct = ac * 10; return z.innerHTML = resultadoJuego("linea", pct, `<p class="muted">Abajo, lo visible (opinión); arriba, lo inteligible (ciencia). Cuanto más arriba, más verdad y claridad.</p>`); }
    const it = items[i];
    z.innerHTML = `<div class="progreso"><i style="width:${i * 10}%"></i></div><p class="muted">${i + 1}/10 · ¿En qué segmento de la línea va?</p><div class="carta-linea">${esc(it.t)}</div>
    <div class="linea-btns">${SEGMENTOS.map((s, k) => `<button data-k="${k}" style="--c:${s.c}"><b>${s.n}</b><small>${s.d}</small></button>`).slice().reverse().join("")}</div><div id="fb"></div>`;
    z.querySelectorAll("[data-k]").forEach(b => b.onclick = () => {
      const ok = +b.dataset.k === it.s; if (ok) ac++; sfx(ok ? "ok" : "mal"); vibrar(ok ? 30 : [80, 40, 80]);
      registrar("respuesta", "linea", it.t, ok);
      z.querySelectorAll("[data-k]").forEach(x => { x.disabled = true; if (+x.dataset.k === it.s) x.classList.add("ok"); });
      $("#fb").innerHTML = `<div class="explica">${ok ? "✅ ¡Bien!" : "❌ Va en " + SEGMENTOS[it.s].n + "."}</div>`;
      setTimeout(() => { i++; paso(); }, 1100);
    });
  };
  paso();
}

/* ---- El auriga ---- */
function jAuriga(z) {
  const ps = barajar(AURIGA).slice(0, 10); let i = 0, ac = 0, inclin = 0;
  const paso = () => {
    if (i >= ps.length) { if (ac >= 8) darInsignia("auriga"); return z.innerHTML = resultadoJuego("auriga", ac * 10, `<p class="muted">Fedro 246a-254e y República IV 439d-441c: la razón guía, el ánimo la ayuda, el apetito obedece. Eso es la justicia del alma.</p>`); }
    const q = ps[i];
    z.innerHTML = `<div class="carro" style="--rot:${inclin}deg"><span class="cab">🐎</span><span class="aur">🧑‍✈️</span><span class="cab neg">🐴</span><div class="ruedas">⚙️ ⚙️</div></div>
    <p class="muted" style="text-align:center">${i + 1}/10 · Equilibrio: ${"🟩".repeat(Math.max(0, 5 - Math.abs(inclin) / 6))}${"🟥".repeat(Math.min(5, Math.abs(inclin) / 6))}</p>
    <div class="card"><div class="pregunta">${esc(q.t)}</div><p class="muted">¿Qué parte del alma habla?</p><div class="partes">${PARTES.map((x, k) => `<button data-k="${k}"><span>${x.e}</span><b>${x.n}</b><small class="griego-mini">${x.g}</small></button>`).join("")}</div><div id="fb"></div></div>`;
    z.querySelectorAll("[data-k]").forEach(b => b.onclick = () => {
      const ok = +b.dataset.k === q.p; z.querySelectorAll("[data-k]").forEach(x => { x.disabled = true; if (+x.dataset.k === q.p) x.classList.add("ok"); });
      if (ok) { ac++; inclin = Math.round(inclin * .4); sfx("ok"); } else { inclin += (q.p === 2 ? 1 : -1) * 12; sfx("mal"); vibrar([80, 40, 80]); }
      registrar("respuesta", "auriga", q.t, ok);
      $("#fb").innerHTML = `<div class="explica">${ok ? "✅ ¡Bien conducido!" : "❌ Era: " + PARTES[q.p].n + " (" + PARTES[q.p].d.toLowerCase() + ")."}</div><button class="btn full" style="margin-top:10px" id="sigA">Siguiente ➜</button>`;
      $("#sigA").onclick = () => { i++; paso(); };
    });
  };
  paso();
}

/* ---- Las cuatro causas ---- */
function jCausas(z) {
  const preguntas = [];
  barajar(CAUSAS).slice(0, 4).forEach(c => {
    const k = Math.floor(Math.random() * 4), k2 = (k + 1 + Math.floor(Math.random() * 3)) % 4;
    preguntas.push({ p: `${c.e} ${c.obj}: ¿cuál es su causa ${NOMBRES_CAUSA[k].toLowerCase()}?`, o: [c.c[k], ...c.c.filter((_, j) => j !== k)], r: 0, e: `Material: ${c.c[0]} · Formal: ${c.c[1]} · Eficiente: ${c.c[2]} · Final: ${c.c[3]}. (${c.ref})` });
    preguntas.push({ p: `${c.e} ${c.obj}: «${c.c[k2]}» es la causa…`, o: [NOMBRES_CAUSA[k2], ...NOMBRES_CAUSA.filter((_, j) => j !== k2)], r: 0, e: `Material = de qué; formal = qué es; eficiente = quién o qué lo produce; final = para qué. (${c.ref})` });
  });
  z.innerHTML = `<div class="causas-guia">${NOMBRES_CAUSA.map((n, i) => `<div><b>${n}</b><small>${["¿De qué está hecho?", "¿Qué es? Su forma", "¿Quién lo hizo?", "¿Para qué?"][i]}</small></div>`).join("")}</div><div id="zq"></div>`;
  quiz($("#zq"), preguntas, { titulo: "4 causas", item: "causas", alTerminar: (ac, t) => { const pct = Math.round(ac / t * 100); if (pct >= 80) darInsignia("causas"); return resultadoJuego("causas", pct, `<p class="muted">Física II 3, 194b23-195a3. «Creemos conocer algo cuando conocemos su causa primera» (Física I 1).</p>`); } });
}

/* ---- Fábrica de silogismos ---- */
function jSilogismos(z) {
  const ps = barajar(SILOGISMOS).slice(0, 8); let i = 0, ac = 0;
  const paso = () => {
    if (i >= ps.length) { const pct = Math.round(ac / ps.length * 100); if (pct >= 80) darInsignia("logico"); return z.innerHTML = resultadoJuego("silogismos", pct, `<p class="muted">Recuerda: válido = la conclusión se sigue de las premisas. ¡Un argumento válido puede tener premisas falsas!</p>`); }
    const s = ps[i];
    z.innerHTML = `<div class="progreso"><i style="width:${i / ps.length * 100}%"></i></div><div class="silogismo"><div class="prem">1. ${esc(s.p[0])}</div><div class="prem">2. ${esc(s.p[1])}</div><div class="raya"></div><div class="concl">∴ ${esc(s.c)}</div></div>
    <div class="duelo-btns"><button class="btn verde" data-v="1">✅ Válido</button><button class="btn rojo" data-v="0">❌ Inválido</button></div><div id="fb"></div>`;
    z.querySelectorAll("[data-v]").forEach(b => b.onclick = () => {
      const ok = (b.dataset.v === "1") === s.v; if (ok) ac++; sfx(ok ? "ok" : "mal"); z.querySelectorAll("[data-v]").forEach(x => x.disabled = true);
      registrar("respuesta", "silogismos", `${s.p.join(" ")} ∴ ${s.c}`, ok);
      $("#fb").innerHTML = `<div class="explica" style="margin-top:12px">${ok ? "✅ " : "❌ "}${esc(s.e)}</div><button class="btn full" style="margin-top:10px" id="sigS">Siguiente ➜</button>`;
      $("#sigS").onclick = () => { i++; paso(); };
    });
  };
  paso();
}

/* ---- El justo medio ---- */
function jMedio(z) {
  const ps = barajar(MEDIO).slice(0, 5); let i = 0, total = 0;
  const paso = () => {
    if (i >= ps.length) { const pct = Math.round(total / ps.length); if (pct >= 80) darInsignia("medio"); return z.innerHTML = resultadoJuego("medio", pct, `<p class="muted">Pero cuidado: el término medio es «relativo a nosotros», no la mitad matemática. Lo determina la persona prudente según la situación (EN II 6). Y algunas acciones, como el robo o el asesinato, no tienen término medio: son malas siempre (EN II 6, 1107a8-17).</p>`); }
    const m = ps[i], lados = Math.random() < .5 ? [m.de, m.ex] : [m.ex, m.de];
    z.innerHTML = `<div class="progreso"><i style="width:${i / ps.length * 100}%"></i></div><div class="card"><p class="muted">${i + 1}/${ps.length} · ${esc(m.tema)}</p>
    <div class="balanza"><span>${esc(lados[0])}</span><span>⚖️</span><span>${esc(lados[1])}</span></div>
    <p>Mueve el deslizador hasta donde crees que está la virtud entre estos dos vicios:</p>
    <input type="range" id="sl" min="0" max="100" value="${Math.random() < .5 ? 8 : 92}" aria-label="Posición de la virtud"><div class="pregunta" style="text-align:center" id="lbl">?</div>
    <label>¿Cómo se llama esta virtud?</label><div class="opciones-col" id="ops">${barajar([m.v, ...barajar(MEDIO.filter(x => x !== m).map(x => x.v)).slice(0, 2)]).map(v => `<button class="opcion" data-v="${esc(v)}">${esc(v)}</button>`).join("")}</div><div id="fb"></div></div>`;
    const sl = $("#sl"), lbl = $("#lbl"), etiqueta = () => { const v = +sl.value; lbl.textContent = v < 30 ? lados[0] : v > 70 ? lados[1] : "¿Aquí está la virtud?"; };
    sl.oninput = etiqueta; etiqueta();
    z.querySelectorAll("[data-v]").forEach(b => b.onclick = () => {
      const pos = +sl.value, cerca = Math.max(0, 100 - Math.abs(pos - 50) * 2.5), nombre = b.dataset.v === m.v;
      const pts = Math.round(cerca * .5 + (nombre ? 50 : 0)); total += pts;
      z.querySelectorAll("[data-v]").forEach(x => { x.disabled = true; if (x.dataset.v === m.v) x.classList.add("ok"); else if (x === b) x.classList.add("mal"); });
      sl.disabled = true; sfx(pts >= 70 ? "ok" : "mal"); registrar("respuesta", "medio", `${m.v}: entre ${m.de} y ${m.ex}`, pts >= 70, pts);
      $("#fb").innerHTML = `<div class="explica"><b>${esc(m.v)}</b>: término medio entre la <b>${esc(m.ex.toLowerCase())}</b> (exceso) y la <b>${esc(m.de.toLowerCase())}</b> (defecto). ${esc(m.ref)}. Puntos: ${pts}/100</div><button class="btn full" style="margin-top:10px" id="sigM">Siguiente ➜</button>`;
      $("#sigM").onclick = () => { i++; paso(); };
    });
  };
  paso();
}

/* ---- Cronos ---- */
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
    z.innerHTML = `<div class="card"><h3>Orden correcto</h3>${correcto.map((e, i) => `<div class="fila" style="margin:6px 0"><span class="num" style="${sel[elegidos[i]] === e ? "" : "background:var(--mal);color:#fff"}">${i + 1}</span><b>${esc(e.t)}</b> <span class="muted">${-e.a} a. C.</span></div>`).join("")}
    <p class="muted">Algunas fechas antiguas son aproximadas (por ejemplo, el nacimiento de Sócrates, 470/469 a. C., o la fundación de la Academia, hacia 387 a. C.).</p></div>` + resultadoJuego("cronos", pct);
  };
  pintar();
}

/* ------------------------------ ranking ------------------------------- */
let rkGrupo = null;
async function vistaRanking() {
  if (rkGrupo === null) rkGrupo = E.perfil.grupo;
  pinta(`<h1 class="titulo peq">🏆 Ranking</h1><div class="pasos" style="grid-template-columns:repeat(2,minmax(0,1fr))"><button class="${rkGrupo ? "activo" : ""}" onclick="rkGrupo=E.perfil.grupo;vistaRanking()"><span>👥</span>Mi grupo ${esc(E.perfil.grupo)}</button><button class="${rkGrupo ? "" : "activo"}" onclick="rkGrupo='';vistaRanking()"><span>🌎</span>Todo el colegio</button></div><div id="rk"><div class="card muted" style="text-align:center">Cargando ranking… ⏳</div></div>
  <p class="aviso">Solo se muestran apodos y XP de PAIDEÍA. El ranking se actualiza cada pocos minutos.</p>`);
  const z = $("#rk"), url = urlRegistro();
  enviar();
  if (!url || !navigator.onLine) { z.innerHTML = `<div class="card muted" style="text-align:center">📡 Necesitas internet para ver el ranking.</div>`; return; }
  if (!(await revisarCartero())) { z.innerHTML = `<div class="card muted" style="text-align:center">⏳ El ranking se activará cuando tu profe conecte PAIDEÍA a su hoja de registro. Tu progreso está guardado en tu teléfono y se enviará solo.</div>`; return; }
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
  <h2>Insignias</h2><div class="insignias">${INSIGNIAS.map(b => `<div class="insignia click ${E.insignias[b.id] ? "si" : ""}" onclick="toast('${esc(b.desc)}')"><b>${b.emoji}</b>${esc(b.nombre)}</div>`).join("")}</div>
  <h2 style="margin-top:20px">Niveles</h2><div class="card">${NIVELES.map((l, i) => `<div class="fila" style="margin:5px 0;${i > n ? "opacity:.45" : ""}"><span class="num">${i + 1}</span>${esc(l.nombre)} <span class="muted">(${l.xp} XP)</span></div>`).join("")}</div>
  ${E.certificado ? `<a class="btn full" href="#/certificado">📜 Ver mi certificado</a>` : ""}`);
}
function vistaCertificado() {
  if (!E.certificado) return ir("#/j/oraculo");
  pinta(`<div class="certificado"><div class="meandro"></div><div class="griego" style="font-size:1.6rem">ΠΑΙΔΕΙΑ</div><h1>Certificado de Paideía</h1><p>Se certifica que</p><h2 style="font-size:1.6rem">${esc(E.perfil.nombre)}</h2>
  <p>grado ${esc(E.perfil.grado)} · grupo ${esc(E.perfil.grupo)}${CFG.NOMBRE_COLEGIO ? " · " + esc(CFG.NOMBRE_COLEGIO) : ""}</p>
  <p>recorrió el camino de Sócrates, Platón y Aristóteles y superó el Examen del Oráculo con <b>${E.certificado.pct} %</b>.</p>
  <p class="griego">ὁ δὲ ἀνεξέταστος βίος οὐ βιωτὸς ἀνθρώπῳ</p><p><i>«Una vida sin examen no merece ser vivida»</i> (Platón, Apología 38a)</p><p style="opacity:.75">${new Date(E.certificado.fecha).toLocaleDateString("es-CO", { dateStyle: "long" })} · ${esc(NIVELES[nivel()].nombre)}</p><div class="meandro"></div></div>
  <div class="fila no-print" style="margin-top:12px"><button class="btn" onclick="print()">🖨️ Imprimir o guardar PDF</button><button class="btn sec" onclick="ir('#/logros')">Volver</button></div>`);
}

/* ------------------------------- diario ------------------------------- */
function vistaDiario() {
  const pendientes = PARADAS.filter(p => !E.reflexiones.some(r => r.fid === p.id));
  pinta(`<h1 class="titulo peq">🖋️ Diario filosófico</h1><p class="muted">Tu profe lee tus reflexiones. Di qué piensas y <b>por qué</b>.</p>
  <div class="card"><label>Elige una pregunta</label><select id="dSel">${pendientes.concat(PARADAS.filter(p => !pendientes.includes(p))).map(p => `<option value="${p.id}">${p.emoji} ${esc(p.nombre)}</option>`).join("")}</select>
  <p id="dPreg" style="font-size:1.05rem;font-weight:600"></p><textarea id="dTxt" rows="4" placeholder="Tu reflexión…"></textarea><button class="btn azul full" style="margin-top:8px" id="dBtn">Guardar (+15 XP)</button></div>
  ${E.reflexiones.slice().reverse().map(r => `<div class="card"><span class="chip">${esc(P(r.fid)?.nombre || r.fid)}</span> <span class="muted">${new Date(r.fecha).toLocaleDateString("es-CO")}</span><p class="muted"><i>${esc(r.pregunta)}</i></p><p>${esc(r.texto)}</p></div>`).join("") || `<p class="muted" style="text-align:center">Aún no tienes reflexiones.</p>`}`);
  const act = () => $("#dPreg").textContent = P($("#dSel").value).reflexion;
  $("#dSel").onchange = act; act();
  $("#dBtn").onclick = () => { if ($("#dTxt").value.trim().length < 20) return toast("Escribe un poquito más (mínimo 20 letras) ✍️"); guardarReflexion($("#dSel").value, "#dTxt"); setTimeout(() => render(), 1300); };
}

/* --------------------------- glosario griego --------------------------- */
const ALFABETO = [["Α α", "alfa", "a"], ["Β β", "beta", "b"], ["Γ γ", "gamma", "g"], ["Δ δ", "delta", "d"], ["Ε ε", "épsilon", "e"], ["Ζ ζ", "dseta", "z"], ["Η η", "eta", "ē"], ["Θ θ", "theta", "th"], ["Ι ι", "iota", "i"], ["Κ κ", "kappa", "k"], ["Λ λ", "lambda", "l"], ["Μ μ", "mi", "m"], ["Ν ν", "ni", "n"], ["Ξ ξ", "xi", "x"], ["Ο ο", "ómicron", "o"], ["Π π", "pi", "p"], ["Ρ ρ", "rho", "r"], ["Σ σ ς", "sigma", "s"], ["Τ τ", "tau", "t"], ["Υ υ", "ípsilon", "y"], ["Φ φ", "phi", "ph"], ["Χ χ", "khi", "kh"], ["Ψ ψ", "psi", "ps"], ["Ω ω", "omega", "ō"]];
const QUIEN_G = { socrates: ["Sócrates", "var(--terracota)"], platon: ["Platón", "var(--azul)"], aristoteles: ["Aristóteles", "var(--verde)"], todos: ["Los tres", "var(--oro)"] };
let G = { filtro: "", busca: "", abierta: -1 };
const aprendidas = () => (E.glosario ||= {});
function glosarioFiltrado() {
  const b = G.busca.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const n = (x) => String(x).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  return GLOSARIO.map((w, i) => ({ w, i })).filter(({ w }) => (!G.filtro || w.quien === G.filtro) && (!b || n(`${w.g} ${w.t} ${w.lit} ${w.def} ${w.deriv.join(" ")}`).includes(b)));
}
function vistaGlosario() {
  const total = GLOSARIO.length, ya = GLOSARIO.filter(w => aprendidas()[w.t]).length, pct = Math.round(ya / total * 100);
  pinta(`<div class="glos-hero"><div><h1 class="titulo peq">Ω Glosario griego</h1><p class="muted">30 palabras que pensaron el mundo. <b>Toca un óstracon</b> para descubrir qué significa, cómo se lee y por qué importa. No necesitas saber griego: ¡para eso está!</p></div>
  <div class="anillo" style="--p:${pct}"><b>${ya}</b><small>de ${total}<br>aprendidas</small></div></div>
  <div class="glos-barra"><input id="gBusca" type="search" placeholder="🔎 Busca: alma, felicidad, psicología…" value="${esc(G.busca)}" aria-label="Buscar en el glosario">
  <div class="filtros">${[["", "Todas"], ["socrates", "Sócrates"], ["platon", "Platón"], ["aristoteles", "Aristóteles"], ["todos", "Los tres"]].map(([k, n]) => `<button class="${G.filtro === k ? "on" : ""}" data-f="${k}" style="--c:${k ? QUIEN_G[k][1] : "var(--oro)"}">${n}</button>`).join("")}</div></div>
  <div class="ostraka" id="ostraka"></div>
  <button class="btn rojo full" style="margin-top:16px" onclick="ir('#/j/vocab')">🎯 Pon a prueba tu vocabulario griego</button>
  <details class="card alfa"><summary><b>🔤 El alfabeto griego</b> <span class="muted">(toca para abrir)</span></summary><p class="muted">Transliteración académica: ē = eta (e larga), ō = omega (o larga); el espíritu áspero (῾) se escribe «h». La χ suena como nuestra «j»; la θ, como la «th» inglesa de <i>think</i>.</p><div class="alfabeto">${ALFABETO.map(([l, n, t]) => `<div><b class="griego">${l}</b><small>${n} · ${t}</small></div>`).join("")}</div></details>`);
  pintarOstraka();
  $("#gBusca").oninput = (e) => { G.busca = e.target.value; pintarOstraka(); };
  document.querySelectorAll("[data-f]").forEach(b => b.onclick = () => { G.filtro = b.dataset.f; document.querySelectorAll("[data-f]").forEach(x => x.classList.toggle("on", x === b)); pintarOstraka(); });
}
function pintarOstraka() {
  const L = glosarioFiltrado(), z = $("#ostraka"); if (!z) return;
  z.innerHTML = L.map(({ w, i }) => `<button class="ostracon f${i % 5} ${aprendidas()[w.t] ? "ya" : ""}" style="--c:${QUIEN_G[w.quien][1]};--d:${(i % 7) * 40}ms" onclick="abrirPalabra(${i})" aria-label="${esc(w.t)}: ${esc(w.lit)}"><span class="pt"></span><span class="griego">${esc(w.g)}</span><span class="tr">${esc(w.t)}</span>${aprendidas()[w.t] ? `<span class="visto">✓</span>` : ""}</button>`).join("") || `<p class="muted" style="grid-column:1/-1;text-align:center">No encontré esa palabra. Prueba con otra 🤔</p>`;
}
function abrirPalabra(i) {
  const L = glosarioFiltrado().map(x => x.i), w = GLOSARIO[i]; G.abierta = i;
  const pos = L.indexOf(i), ant = L[pos - 1], sig = L[pos + 1], [qn, qc] = QUIEN_G[w.quien];
  const silabas = w.lee.split(" · ").map(p => p.split("-").map(s => `<span class="${s === s.toUpperCase() && /[A-ZÁÉÍÓÚ]/.test(s) ? "ton" : ""}">${esc(s.toLowerCase())}</span>`).join("")).join(`<span class="sep">·</span>`);
  let hz = $("#hoja"); if (!hz) { hz = document.createElement("div"); hz.id = "hoja"; document.body.appendChild(hz); }
  hz.innerHTML = `<div class="velo" onclick="cerrarPalabra()"></div><div class="hoja" role="dialog" aria-modal="true" aria-label="${esc(w.t)}" style="--c:${qc}">
  <div class="hoja-top"><button class="cerrar" onclick="cerrarPalabra()" aria-label="Cerrar">✕</button><span class="chip osc">${esc(qn)}</span>
  <div class="griego grande">${esc(w.g)}</div><div class="translit">${esc(w.t)}</div><button class="btn peq oscuro" onclick='leer(${JSON.stringify(w.g.split(" · ")[0])},"el")'>🔊 Oír en griego</button></div>
  <div class="hoja-cuerpo">
   <div class="bloque"><span class="ic">🗣️</span><div><h4>Se lee más o menos así</h4><div class="silabas">${silabas}</div><small class="muted">La sílaba resaltada lleva el acento.</small></div></div>
   <div class="bloque"><span class="ic">📖</span><div><h4>Significa literalmente</h4><p class="lit">${esc(w.lit)}</p></div></div>
   <div class="bloque destaca"><span class="ic">🧠</span><div><h4>En filosofía</h4><p>${esc(w.def)}</p><small class="ref">📜 ${esc(w.ref)}</small></div></div>
   <div class="bloque"><span class="ic">📱</span><div><h4>Míralo en tu vida</h4><p>${esc(w.hoy)}</p></div></div>
   ${w.deriv.length ? `<div class="bloque"><span class="ic">🌱</span><div><h4>Palabras del español que vienen de aquí</h4><div class="hijas">${w.deriv.map(d => `<span>${esc(d)}</span>`).join("")}</div></div></div>` : ""}
  </div>
  <div class="hoja-pie"><button class="btn sec peq" ${ant === undefined ? "disabled" : `onclick="abrirPalabra(${ant})"`} aria-label="Palabra anterior">◀</button>
  <button class="btn ${aprendidas()[w.t] ? "sec" : "verde"}" style="flex:1" onclick="aprenderPalabra(${i})">${aprendidas()[w.t] ? "✓ Ya la aprendiste" : "✓ ¡Ya la aprendí!"}</button>
  <button class="btn sec peq" ${sig === undefined ? "disabled" : `onclick="abrirPalabra(${sig})"`} aria-label="Palabra siguiente">▶</button></div></div>`;
  document.body.classList.add("sin-scroll"); sfx("msg");
  registrar("glosario", w.t, "Abrió la palabra");
}
function cerrarPalabra() { const h = $("#hoja"); if (!h) return; h.innerHTML = ""; G.abierta = -1; document.body.classList.remove("sin-scroll"); pintarOstraka(); const ya = GLOSARIO.filter(w => aprendidas()[w.t]).length, a = $(".anillo"); if (a) { a.style.setProperty("--p", Math.round(ya / GLOSARIO.length * 100)); a.querySelector("b").textContent = ya; } }
function aprenderPalabra(i) {
  const w = GLOSARIO[i];
  if (!aprendidas()[w.t]) { aprendidas()[w.t] = new Date().toISOString(); guardar(); sumarXP(3, `Aprendiste «${w.t}»`); sfx("ok"); if (GLOSARIO.every(x => aprendidas()[x.t])) darInsignia("lexico"); }
  const L = glosarioFiltrado().map(x => x.i), sig = L[L.indexOf(i) + 1];
  if (sig !== undefined && !aprendidas()[GLOSARIO[sig].t]) abrirPalabra(sig); else abrirPalabra(i);
}
document.addEventListener("keydown", (e) => { if (G.abierta < 0 || !$("#hoja .hoja")) return; if (e.key === "Escape") cerrarPalabra(); const L = glosarioFiltrado().map(x => x.i), p = L.indexOf(G.abierta); if (e.key === "ArrowRight" && L[p + 1] !== undefined) abrirPalabra(L[p + 1]); if (e.key === "ArrowLeft" && L[p - 1] !== undefined) abrirPalabra(L[p - 1]); });
function jVocab(z) {
  const ps = barajar(GLOSARIO).slice(0, 10).map(w => ({ html: true, txt: w.t, p: `<div class="griego" style="font-size:1.8rem">${esc(w.g)}</div><div class="translit">${esc(w.t)}</div><div style="font-size:1rem;margin-top:6px">¿Qué significa?</div>`, o: [w.lit, ...barajar(GLOSARIO.filter(x => x !== w)).slice(0, 3).map(x => x.lit)], r: 0, e: w.def }));
  quiz(z, ps, { titulo: "Vocabulario", item: "vocab", tiempo: 25, alTerminar: (ac, t) => resultadoJuego("vocab", Math.round(ac / t * 100), `<p><a class="btn sec" href="#/griego">Repasar el glosario Ω</a></p>`) });
}

/* -------------------------------- mapa -------------------------------- */
function vistaMapa() {
  pinta(`<h1 class="titulo peq">🗺️ Atenas de los filósofos</h1><p class="muted">Mapa esquemático (no a escala). Toca un lugar.</p>
  <div class="mapa"><svg viewBox="0 0 100 100" role="img" aria-label="Mapa esquemático de Atenas antigua">
  <defs><pattern id="olivos" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".7" fill="rgba(79,196,138,.35)"/></pattern></defs>
  <rect width="100" height="100" fill="url(#olivos)"/>
  <path d="M28,30 C36,22 60,22 70,30 C78,38 76,58 70,70 C62,80 40,80 32,72 C24,62 22,40 28,30Z" fill="rgba(242,193,78,.08)" stroke="rgba(242,193,78,.55)" stroke-width=".6" stroke-dasharray="2 1.2"/>
  <path d="M30,74 L18,88" stroke="rgba(242,193,78,.4)" stroke-width=".5" stroke-dasharray="1.5 1"/><path d="M36,76 L24,92" stroke="rgba(242,193,78,.4)" stroke-width=".5" stroke-dasharray="1.5 1"/>
  <text x="50" y="27" text-anchor="middle" font-size="2.6" fill="rgba(255,255,255,.4)" letter-spacing=".6">MURALLAS</text><text x="21" y="96" font-size="2.4" fill="rgba(255,255,255,.4)">MUROS LARGOS →</text>
  <path d="M56,58 m-6,0 a6,3.5 0 1,0 12,0 a6,3.5 0 1,0 -12,0" fill="rgba(255,255,255,.12)"/>
  ${LUGARES.map((l, i) => `<g class="lugar" onclick="verLugar(${i})"><circle cx="${l.x}" cy="${l.y}" r="2.4" fill="${SECCIONES[P(l.p).seccion].color}" stroke="#140d0b" stroke-width=".6"/><circle cx="${l.x}" cy="${l.y}" r="4" fill="none" stroke="${SECCIONES[P(l.p).seccion].color}" stroke-width=".4" opacity=".6"/><text x="${l.x + (l.x > 75 ? -4 : 4)}" y="${l.y + 1}" font-size="3" font-weight="700" fill="#fff" text-anchor="${l.x > 75 ? "end" : "start"}">${esc(l.n)}</text></g>`).join("")}
  </svg></div><div id="lugar"><div class="card muted">La Academia y el Liceo estaban <b>fuera</b> de las murallas, en gimnasios rodeados de árboles. El ágora era el corazón de la ciudad.</div></div>`);
}
function verLugar(i) {
  const l = LUGARES[i], p = P(l.p);
  $("#lugar").innerHTML = `<div class="card" style="border-left:6px solid ${color(p)}"><h2>📍 ${esc(l.n)}</h2><p>${esc(l.d)}</p><button class="btn peq" onclick="ir('#/f/${p.id}')">${p.emoji} Ir a: ${esc(p.nombre)}</button></div>`;
  registrar("mapa", l.n, "Exploró el lugar");
}

/* ------------------------------- fuentes ------------------------------ */
function vistaFuentes() {
  pinta(`<h1 class="titulo peq">📚 Fuentes</h1><div class="card"><p><b>Cómo se cita a los clásicos.</b> Platón se cita por la paginación de Stephanus (1578): <i>Apología 38a</i>. Aristóteles, por la de Bekker (1831): <i>Ética a Nicómaco 1098a18</i> = página 1098, columna a, línea 18. Así cualquier persona, en cualquier idioma y edición, encuentra el mismo pasaje.</p>
  <p>El texto griego de cada frase fue cotejado con las ediciones del Perseus Digital Library. Las traducciones son versiones didácticas cotejadas con las de la Biblioteca Clásica Gredos. Los chats presentan las ideas de forma divertida: lo que «dicen» los filósofos resume los pasajes citados.</p>
  <p><b>Videos:</b> enlaces a YouTube de canales de divulgación (Unboxing Philosophy, Adictos a la Filosofía, TED-Ed, The School of Life); se comprobó que existen y su título y canal. Son divulgación, no fuentes académicas.</p></div>
  <div class="card"><ul class="ideas">${FUENTES.map(f => `<li>${esc(f.t)}${f.u ? ` <a href="${f.u}" target="_blank" rel="noopener">Abrir</a>` : ""}</li>`).join("")}</ul></div>`);
}

/* ------------------------------- perfil ------------------------------- */
function vistaPerfil() {
  const ult = localStorage.getItem("paideia_ultimo_envio");
  pinta(`<h1 class="titulo peq">${esc(E.perfil.avatar || "👤")} Mi perfil</h1><div class="card"><h2 style="margin:0">${esc(E.perfil.apodo || "")}</h2><p class="muted">${esc(E.perfil.nombre)} · Grado ${esc(E.perfil.grado)} · Grupo ${esc(E.perfil.grupo)}${E.perfil.codigo ? " · Código " + esc(E.perfil.codigo) : ""}</p>
  <button class="btn sec peq" onclick="editarPerfil()">✏️ Editar perfil</button></div>
  <div class="card"><h3>☁️ Mi progreso llega solo a mi profe</h3><p class="muted">${E.cola.length ? `Pendientes por enviar: ${E.cola.length} (se envían solos cuando hay internet${cartero.ok ? "" : " y tu profe active el registro de PAIDEÍA"}).` : "✅ Todo enviado."}${ult ? ` Último envío: ${new Date(ult).toLocaleString("es-CO")}` : ""}</p>
  <button class="btn peq" onclick="enviar().then(()=>{toast('☁️ Sincronizado');render()})">Enviar ahora</button></div>
  <div class="card"><h3>🔊 Sonido</h3><div class="fila"><button class="btn peq ${E.ajustes.sfx ? "" : "sec"}" onclick="alternar('sfx');render()">Efectos: ${E.ajustes.sfx ? "sí" : "no"}</button><button class="btn peq ${E.ajustes.musica ? "" : "sec"}" onclick="alternar('musica');render()">Lira: ${E.ajustes.musica ? "sí" : "no"}</button></div></div>
  <div class="card"><h3>📲 Instalar en tu teléfono</h3><p class="muted">En Chrome: menú ⋮ → <b>Instalar aplicación</b> (o «Agregar a la pantalla principal»). Funciona sin internet.</p>${instalable ? `<button class="btn peq" onclick="instalar()">Instalar PAIDEÍA</button>` : ""}</div>
  <div class="card"><p class="muted">PAIDEÍA v${esc(CFG.VERSION || "")} · <a href="#/fuentes">Fuentes</a> · <a href="#/diario">Diario</a> · <a href="#/griego">Glosario</a> · <a href="#/master">Panel del profe</a> · <a href="../">ARJÉ</a></p></div>`);
}
function editarPerfil() { pinta(vistaRegistro(true)); armarAvatares(); }
function descargar(blob, nombre) { const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = nombre; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500); }

let instalable = null;
window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); instalable = e; });
function instalar() { if (!instalable) return; instalable.prompt(); instalable.userChoice.finally(() => { instalable = null; render(); }); }
if ("serviceWorker" in navigator && location.protocol === "https:" && /\/clasicos\//.test(location.pathname)) navigator.serviceWorker.register("sw.js").catch(() => { });

/* ========================== PANEL DEL PROFE =========================== */
let M = { datos: null, filtroGrado: "", filtroGrupo: "", busca: "", orden: "grupo" };
const claveProfe = () => sessionStorage.getItem("arje_clave") || localStorage.getItem("arje_clave") || "";
function avisoCartero() {
  return `<button class="btn peq sec" onclick="ir('#/')">← Salir</button><h1 class="titulo peq">🔑 Panel del profe</h1><div class="card"><h2>Falta un paso: actualizar el «cartero»</h2>
  <p>PAIDEÍA usa la <b>misma hoja de Google y la misma clave</b> que ARJÉ, pero guarda a sus estudiantes en <b>pestañas propias</b>. Para eso, el Apps Script del registro debe estar en la <b>versión 3</b>.</p>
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
    <button class="btn rojo full" style="margin-top:12px" onclick="entrarProfe()">Entrar</button></div>`);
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
  pinta(`<div class="fila" style="justify-content:space-between"><h1 class="titulo peq">🔑 Panel del profe</h1><button class="btn peq sec" onclick="ir('#/')">Salir</button></div><div class="card muted" style="text-align:center">Trayendo los datos de PAIDEÍA desde su hoja de Google… ⏳</div>`);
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
  const items = [...PARADAS.map(p => ({ id: p.id, n: `${p.emoji} ${p.nombre}` })), ...JUEGOS.filter(j => j.id !== "oraculo" && j.id !== "arena").map(j => ({ id: j.id, n: `${j.e} ${j.n}` }))];
  const porI = items.map(x => { const d = D.filosofos[x.id]; return { ...x, pct: d?.n ? Math.round(d.ok / d.n * 100) : null }; }).filter(x => x.pct !== null || PARADAS.some(p => p.id === x.id));
  const fecha = (d) => d ? new Date(d).toLocaleString("es-CO", { dateStyle: "short", timeStyle: "short" }) : "";
  pinta(`<div class="fila" style="justify-content:space-between"><h1 class="titulo peq">🔑 Panel del profe · PAIDEÍA</h1><button class="btn peq sec" onclick="ir('#/')">Salir</button></div>
  <div class="fila"><button class="btn peq" onclick="panelMaster()">🔄 Actualizar</button><button class="btn peq azul" onclick="exportarCSV()">📊 Descargar para Excel</button>${CFG.URL_HOJA ? `<a class="btn peq sec" href="${CFG.URL_HOJA}" target="_blank" rel="noopener">📄 Abrir mi hoja de Google</a>` : ""}</div>
  <p class="muted">Actualizado: ${fecha(D.actualizado)} · ${D.total} registros de PAIDEÍA (pestaña «PAIDEÍA – Eventos»)</p>
  <div class="kpis"><div class="kpi"><b>${R.length}</b>estudiantes</div><div class="kpi"><b>${activos7}</b>activos (7 días)</div><div class="kpi"><b>${prom}%</b>aciertos promedio</div><div class="kpi"><b>${R.reduce((s, r) => s + r.refl, 0)}</b>reflexiones</div></div>
  <div class="card"><div class="grid2"><div><label>Grado</label><select onchange="M.filtroGrado=this.value;dibujarPanel()"><option value="">Todos</option>${grados.map(g => `<option ${g === M.filtroGrado ? "selected" : ""}>${esc(g)}</option>`).join("")}</select></div>
  <div><label>Grupo</label><select onchange="M.filtroGrupo=this.value;dibujarPanel()"><option value="">Todos</option>${grupos.map(g => `<option ${g === M.filtroGrupo ? "selected" : ""}>${esc(g)}</option>`).join("")}</select></div></div>
  <div class="grid2"><div><label>Buscar</label><input id="mBusca" value="${esc(M.busca)}" placeholder="Nombre, apodo o código" oninput="M.busca=this.value;clearTimeout(window._mb);window._mb=setTimeout(()=>{dibujarPanel();const i=document.getElementById('mBusca');i.focus();i.setSelectionRange(i.value.length,i.value.length)},350)"></div>
  <div><label>Ordenar por</label><select onchange="M.orden=this.value;dibujarPanel()">${[["grupo", "Grupo y nombre"], ["xp", "Más XP"], ["aciertos", "Menos aciertos"], ["ultimo", "Último ingreso"]].map(([k, n]) => `<option value="${k}" ${M.orden === k ? "selected" : ""}>${n}</option>`).join("")}</select></div></div></div>
  <div class="card"><h2>Estudiantes (${R.length})</h2><p class="muted">Toque un estudiante para ver su trazabilidad completa.</p><div class="scroll-x"><table class="tabla"><tr><th>Estudiante</th><th>Grupo</th><th>XP</th><th>Estac.</th><th>Aciertos</th><th>Refl.</th><th>Min</th><th>Último</th></tr>
  ${R.map(r => `<tr class="click" onclick="verEstudiante('${esc(r.id)}')"><td><b>${esc(r.nombre)}</b><div class="muted">${esc(r.apodo)}</div></td><td>${esc(r.grupo)}</td><td class="n">${esc(r.xp)}</td><td class="n">${r.estaciones.length}/${ESTACIONES.length}</td><td class="n" style="color:${!r.resp ? "inherit" : r.ok / r.resp < .6 ? "var(--mal)" : "var(--ok)"}">${r.resp ? Math.round(r.ok / r.resp * 100) + "%" : "—"}</td><td class="n">${esc(r.refl)}</td><td class="n">${esc(r.minutos)}</td><td class="muted">${fecha(r.ultimo)}</td></tr>`).join("") || `<tr><td colspan="8" class="muted">Aún no hay estudiantes en PAIDEÍA.</td></tr>`}</table></div></div>
  <div class="card"><h2>Aciertos por estación y juego</h2><p class="muted">Rojo: menos de 60 % · Amarillo: 60 a 79 % · Verde: 80 % o más.</p><div class="barras">${porI.map(x => `<div class="b"><span>${esc(x.n)}</span><div class="t"><i style="width:${x.pct ?? 0}%;background:${x.pct === null ? "transparent" : x.pct < 60 ? "var(--mal)" : x.pct < 80 ? "var(--oro)" : "var(--ok)"}"></i></div><span>${x.pct === null ? "—" : x.pct + "%"}</span></div>`).join("")}</div></div>
  ${D.preguntas.length ? `<div class="card"><h2>Preguntas más difíciles</h2>${D.preguntas.map(q => `<div style="margin:10px 0"><b style="color:var(--mal)">${Math.round(q.mal / q.n * 100)}% de error</b> <span class="muted">(${esc(q.n)} respuestas · ${esc(NOMBRE_ITEM(q.item))})</span><div class="${/[α-ω]/.test(q.p) ? "griego" : ""}">${esc(q.p)}</div></div>`).join("")}</div>` : ""}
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
    const et = { glosario: "Ω Glosario", registro: "📝 Registro", chat: "💬 Chat", ficha: "📜 Historias", griego: "Ω Griego", video: "🎬 Video", respuesta: "❓ Respuesta", reto: "⚔️ Reto", juego: "🎲 Juego", reflexion: "🖋️ Reflexión", insignia: "🏅 Insignia", nivel: "⬆️ Nivel", tiempo: "⏱️ Tiempo", ingreso: "🔥 Ingreso", mapa: "🗺️ Mapa", perfil: "✏️ Perfil" };
    const z = $("#det"); if (!z) return;
    z.innerHTML = `<div class="card"><h3>🖋️ Reflexiones</h3>${ev.filter(e => e.tipo === "reflexion").map(e => `<div style="margin:10px 0;border-left:3px solid var(--oro);padding-left:10px"><span class="muted">${new Date(e.fecha).toLocaleString("es-CO")} · ${esc(NOMBRE_ITEM(e.item))}</span><p>${esc(e.detalle)}</p></div>`).join("") || `<p class="muted">Sin reflexiones.</p>`}</div>
    <div class="card"><h3>🧾 Trazabilidad (últimos ${ev.length} registros)</h3><div class="scroll-x"><table class="tabla"><tr><th>Fecha</th><th>Acción</th><th>Detalle</th><th></th></tr>
    ${ev.map(e => `<tr><td class="muted">${new Date(e.fecha).toLocaleString("es-CO", { dateStyle: "short", timeStyle: "short" })}</td><td>${et[e.tipo] || esc(e.tipo)}</td><td>${esc(NOMBRE_ITEM(e.item))}${e.detalle && e.tipo !== "reflexion" ? `<div class="muted">${esc(String(e.detalle).slice(0, 140))}</div>` : ""}</td><td>${String(e.correcto) === "1" ? "✅" : String(e.correcto) === "0" ? "❌" : ""}</td></tr>`).join("")}</table></div></div>`;
  } catch { const z = $("#det"); if (z) z.innerHTML = `<div class="card muted">No se pudo cargar el historial.</div>`; }
}
function csv(filas) { return "﻿" + filas.map(f => f.map(v => `"${String(v ?? "").replace(/"/g, '""')}"`).join(";")).join("\r\n"); }
function exportarCSV() {
  const filas = [["Estudiante", "Apodo", "Grado", "Grupo", "Código", "XP", "Nivel", "Estaciones superadas", "Respuestas", "Aciertos", "% aciertos", "Reflexiones", "Minutos", "Primer ingreso", "Último ingreso"]];
  lista().forEach(r => filas.push([r.nombre, r.apodo, r.grado, r.grupo, r.codigo, r.xp, r.nivel, r.estaciones.length, r.resp, r.ok, r.resp ? Math.round(r.ok / r.resp * 100) : "", r.refl, r.minutos, r.primero, r.ultimo]));
  descargar(new Blob([csv(filas)], { type: "text/csv;charset=utf-8" }), `PAIDEIA_notas_${hoy()}.csv`);
}

/* -------------------------------- inicio ------------------------------ */
render();
enviar();
