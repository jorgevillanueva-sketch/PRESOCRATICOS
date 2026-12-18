/* ARJÉ 2.0 · Aprende los presocráticos jugando
   Funciona sin conexión. El progreso se guarda en el teléfono y se envía solo
   a la hoja de Google del docente cuando hay internet. */
"use strict";

/* ----------------------------- utilidades ----------------------------- */
const $ = (s, el = document) => el.querySelector(s);
const esc = (t) => String(t ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const uuid = () => (crypto.randomUUID ? crypto.randomUUID() : "id-" + Date.now().toString(36) + Math.random().toString(36).slice(2));
const barajar = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const hoy = () => new Date().toLocaleDateString("en-CA");
const F = (id) => FILOSOFOS.find(f => f.id === id);
const COLORES = { intro: "#ffd23f", milesia: "#29e7ff", pitagorica: "#b388ff", jonia: "#ff6b8b", eleata: "#5b8cff", pluralista: "#7dff7a", atomista: "#ff8a3d" };
const color = (f) => COLORES[f.escuela] || "#9b5cff";
const ESTACIONES = FILOSOFOS.map(f => f.id);
const CAPITULO = { tales: ["11"], anaximandro: ["12"], anaximenes: ["13"], pitagoras: ["44", "58"], jenofanes: ["21"], heraclito: ["22"], parmenides: ["28"], zenon: ["29"], meliso: ["30"], empedocles: ["31"], anaxagoras: ["59"], leucipo: ["67"], democrito: ["68"] };
const corto = (f) => f.id === "intro" ? "Intro" : f.nombre.split(" ")[0];

/* ------------------------------- estado ------------------------------- */
const CLAVE = "arje_estado_v1";
const estadoInicial = () => ({ perfil: null, xp: 0, estaciones: {}, insignias: {}, reflexiones: [], juegos: {}, cola: [], log: [], tiempo: 0, racha: { ultimo: "", dias: 0 }, ajustes: { sfx: true, musica: false } });
let E = (() => { try { const e = Object.assign(estadoInicial(), JSON.parse(localStorage.getItem(CLAVE)) || {}); e.ajustes ||= { sfx: true, musica: false }; return e; } catch { return estadoInicial(); } })();
const guardar = () => { try { localStorage.setItem(CLAVE, JSON.stringify(E)); } catch { } };
const est = (id) => (E.estaciones[id] ||= { ficha: false, frag: false, chat: false, quiz: 0, aciertos: 0, intentos: 0, hecha: false });
const urlRegistro = () => (window.ARJE_CONFIG && ARJE_CONFIG.URL_REGISTRO) || localStorage.getItem("arje_url") || "";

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
  if (h("intro")) darInsignia("primer_paso");
  if (["tales", "anaximandro", "anaximenes"].every(h)) darInsignia("milesio");
  if (h("pitagoras")) darInsignia("numero");
  if (h("jenofanes")) darInsignia("critico");
  if (h("heraclito")) darInsignia("rio");
  if (["parmenides", "zenon", "meliso"].every(h)) darInsignia("eleata");
  if (["empedocles", "anaxagoras"].every(h)) darInsignia("pluralista");
  if (["leucipo", "democrito"].every(h)) darInsignia("atomista");
  if (E.reflexiones.length >= 3) darInsignia("pensador");
  if (ESTACIONES.every(h)) darInsignia("todos");
}

/* ------------------------- registro y envío automático ------------------ */
function registrar(tipo, item, detalle = "", correcto = null, puntaje = null) {
  if (!E.perfil) return;
  const ev = {
    id: uuid(), fecha: new Date().toISOString(), estudianteId: E.perfil.id, nombre: E.perfil.nombre, apodo: E.perfil.apodo || "",
    grado: E.perfil.grado, grupo: E.perfil.grupo, codigo: E.perfil.codigo || "", tipo, item, detalle: String(detalle).slice(0, 2000),
    correcto: correcto === null ? "" : (correcto ? 1 : 0), puntaje: puntaje === null ? "" : puntaje, xpTotal: E.xp, nivel: NIVELES[nivel()].nombre
  };
  E.cola.push(ev); E.log.push(ev);
  if (E.log.length > 3000) E.log = E.log.slice(-3000);
  guardar(); programarEnvio(["reto", "reflexion", "insignia", "registro", "juego"].includes(tipo) ? 3000 : 45000);
}
let envioTimer = null, enviando = false, proximo = 0;
function programarEnvio(ms = 45000) { const t = Date.now() + ms; if (envioTimer && proximo <= t) return; clearTimeout(envioTimer); proximo = t; envioTimer = setTimeout(() => { envioTimer = null; enviar(); }, ms); }
async function enviar() {
  const url = urlRegistro();
  if (!url || enviando || !E.cola.length || !navigator.onLine) return;
  enviando = true;
  const lote = E.cola.slice(0, 150), cuerpo = JSON.stringify({ eventos: lote });
  try {
    await fetch(url, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: cuerpo, keepalive: cuerpo.length < 60000 });
    const ids = new Set(lote.map(e => e.id));
    E.cola = E.cola.filter(e => !ids.has(e.id));
    localStorage.setItem("arje_ultimo_envio", new Date().toISOString());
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
function nota(f, t0, dur, tipo = "square", vol = .06, dest) {
  const a = ctx(), o = a.createOscillator(), g = a.createGain();
  o.type = tipo; o.frequency.setValueAtTime(f, t0);
  g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(vol, t0 + .01); g.gain.exponentialRampToValueAtTime(.0001, t0 + dur);
  o.connect(g); g.connect(dest || a.destination); o.start(t0); o.stop(t0 + dur + .02);
}
function sfx(tipo) {
  if (!E.ajustes.sfx) return;
  try {
    const a = ctx(); if (a.state === "suspended") a.resume();
    const t = a.currentTime;
    if (tipo === "ok") { [523, 659, 784].forEach((f, i) => nota(f, t + i * .07, .18, "triangle", .09)); }
    else if (tipo === "mal") { nota(196, t, .22, "sawtooth", .05); nota(147, t + .12, .3, "sawtooth", .05); }
    else if (tipo === "tap") { nota(880, t, .05, "sine", .04); }
    else if (tipo === "msg") { nota(1046, t, .07, "sine", .05); nota(1318, t + .06, .08, "sine", .04); }
    else if (tipo === "combo") { [659, 784, 988, 1318].forEach((f, i) => nota(f, t + i * .05, .12, "square", .05)); }
    else if (tipo === "nivel") { [523, 659, 784, 1046, 784, 1046].forEach((f, i) => nota(f, t + i * .1, .22, "square", .06)); }
    else if (tipo === "tic") { nota(1500, t, .03, "square", .02); }
  } catch { }
}
/* Música: bucle "chiptune" suave en escala pentatónica, generado en el teléfono */
let musicaTimer = null, musicaGain = null;
const MELODIA = [0, 2, 4, 7, 4, 2, 9, 7, 0, 4, 7, 9, 7, 4, 2, 0], BAJO = [0, 0, 5, 5, 7, 7, 3, 3];
function musica(on) {
  clearInterval(musicaTimer); musicaTimer = null;
  if (!on) return;
  try {
    const a = ctx(); if (a.state === "suspended") a.resume();
    musicaGain ||= (() => { const g = a.createGain(); g.gain.value = .5; g.connect(a.destination); return g; })();
    const escala = [261.6, 293.7, 329.6, 392, 440, 523.3, 587.3, 659.3, 784, 880], semi = (n) => 130.8 * Math.pow(2, n / 12);
    let paso = 0; const pulso = 0.28;
    const tocar = () => {
      const t = a.currentTime + .05;
      for (let k = 0; k < 4; k++) {
        const i = (paso + k) % MELODIA.length;
        nota(escala[MELODIA[i] % escala.length], t + k * pulso, pulso * .9, "triangle", .035, musicaGain);
        if (i % 2 === 0) nota(semi(BAJO[(i / 2) % BAJO.length]), t + k * pulso, pulso * 1.8, "sine", .05, musicaGain);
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
  toast(k === "musica" ? (E.ajustes.musica ? "🎵 Música encendida" : "Música apagada") : (E.ajustes.sfx ? "🔊 Sonidos encendidos" : "Sonidos apagados"));
}
document.addEventListener("click", (e) => { if (e.target.closest("button,.click")) sfx("tap"); }, true);

/* ------------------------------ efectos ------------------------------- */
function toast(t) { const el = $("#toast"); el.textContent = t; el.classList.add("ver"); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove("ver"), 2300); }
function vibrar(p) { try { navigator.vibrate && navigator.vibrate(p); } catch { } }
function confeti() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const c = $("#confeti"), x = c.getContext("2d"); c.width = innerWidth; c.height = innerHeight;
  const cols = ["#ffd23f", "#ff4fa3", "#29e7ff", "#7dff7a", "#9b5cff", "#ff8a3d"];
  const p = Array.from({ length: 140 }, () => ({ x: innerWidth / 2, y: innerHeight / 3, vx: (Math.random() - .5) * 14, vy: Math.random() * -11 - 3, s: Math.random() * 7 + 4, c: cols[Math.floor(Math.random() * cols.length)], r: Math.random() * 6 }));
  let t = 0;
  (function paso() {
    x.clearRect(0, 0, c.width, c.height);
    p.forEach(q => { q.x += q.vx; q.y += q.vy; q.vy += .32; q.r += .2; x.save(); x.translate(q.x, q.y); x.rotate(q.r); x.fillStyle = q.c; x.fillRect(-q.s / 2, -q.s / 2, q.s, q.s * .6); x.restore(); });
    if (++t < 110) requestAnimationFrame(paso); else x.clearRect(0, 0, c.width, c.height);
  })();
}
function leer(texto) {
  if (!("speechSynthesis" in window)) return toast("Tu teléfono no permite lectura en voz alta");
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(texto); u.lang = "es-ES"; u.rate = .95;
  const v = speechSynthesis.getVoices().find(v => /^es/i.test(v.lang)); if (v) u.voice = v;
  speechSynthesis.speak(u);
}

/* ------------------------------- router ------------------------------- */
function ir(r) { if (location.hash === r) render(); else location.hash = r; }
window.addEventListener("hashchange", render);
function pintarBarra() {
  const n = nivel(), act = NIVELES[n].xp, sig = NIVELES[n + 1]?.xp;
  const pct = sig ? Math.round((E.xp - act) / (sig - act) * 100) : 100;
  $("#yo").innerHTML = E.perfil ? `<span class="av">${esc(E.perfil.avatar || "🦉")}</span><span class="nv"><b>${esc(E.perfil.apodo || E.perfil.nombre.split(" ")[0])}</b>Nv ${n + 1} · ${E.xp} XP<div class="xpbar"><i style="width:${pct}%"></i></div></span>` : `<span class="av">🏛️</span><span class="nv"><b>ARJÉ</b>Presocráticos</span>`;
  $("#btnSfx").classList.toggle("off", !E.ajustes.sfx); $("#btnMusica").classList.toggle("off", !E.ajustes.musica);
}
function render() {
  try { speechSynthesis.cancel(); } catch { }
  const partes = (location.hash || "#/").slice(2).split("/");
  const r = partes[0] || "";
  document.querySelectorAll(".tabbar button").forEach(b => b.classList.toggle("activo", b.dataset.r === "#/" + r || (r === "" && b.dataset.r === "#/")));
  $("#tabbar").style.display = r === "master" || !E.perfil ? "none" : "";
  pintarBarra();
  if (!E.perfil && r !== "master") { $("#app").innerHTML = vistaRegistro(); armarAvatares(); return; }
  const vistas = { "": vistaInicio, ruta: vistaRuta, f: () => vistaFilosofo(partes[1], partes[2] || "chat"), juegos: vistaJuegos, j: () => vistaJuego(partes[1]), logros: vistaLogros, perfil: vistaPerfil, mapa: vistaMapa, diario: vistaDiario, fuentes: vistaFuentes, certificado: vistaCertificado, master: vistaMaster, ranking: vistaRanking };
  (vistas[r] || vistaInicio)();
  window.scrollTo(0, 0);
}
function pinta(html) { $("#app").innerHTML = html; }

/* ------------------------------ registro ------------------------------ */
let avatarSel = AVATARES[0];
function vistaRegistro(editar = false) {
  const p = (editar && E.perfil) || {};
  return `${editar ? "" : `<div class="hero"><div class="big">🏛️</div><h1>¡Bienvenid@ a ARJÉ!</h1>
  <p class="muted">Viaja 2600 años atrás, chatea con los primeros filósofos y descubre de qué está hecho TODO.</p></div>`}
  <div class="card"><h2>${editar ? "Editar mi perfil" : "Crea tu personaje"}</h2>
  <form onsubmit="crearPerfil(event, ${editar})">
  <label>Elige tu avatar</label><div class="avatares" id="avatares"></div>
  <label>Tu apodo (lo verán tus compañeros en el ranking)</label><input id="rApodo" required minlength="3" maxlength="14" placeholder="Ej.: LaReinaDelLogos" value="${esc(p.apodo || "")}">
  <label>Nombres y apellidos (solo los ve tu profe)</label><input id="rNombre" required minlength="3" maxlength="80" autocomplete="name" placeholder="Ej.: Ana María Pérez" value="${esc(p.nombre || "")}">
  <div class="grid2"><div><label>Grado</label><select id="rGrado" required><option value="">Elige</option>${["10", "11", "Otro"].map(g => `<option ${p.grado === g ? "selected" : ""}>${g}</option>`).join("")}</select></div>
  <div><label>Grupo</label><input id="rGrupo" maxlength="10" placeholder="Ej.: 10A" required value="${esc(p.grupo || "")}"></div></div>
  <label>Código o documento (si tu profe lo pide)</label><input id="rCodigo" maxlength="20" value="${esc(p.codigo || "")}">
  <p class="aviso">🔒 Tu nombre y tu avance llegan solo a tu profe, para acompañar tu aprendizaje. En el ranking, tus compañeros ven solo tu apodo y tu XP. No uses tu nombre real como apodo.</p>
  <button class="btn rosa full" style="margin-top:8px">${editar ? "Guardar cambios" : "¡Empezar la aventura! 🚀"}</button></form></div>
  ${editar ? "" : `<p class="muted" style="text-align:center"><a href="#/master">Soy docente: panel del profe</a></p>`}`;
}
function armarAvatares() {
  const z = $("#avatares"); if (!z) return;
  avatarSel = E.perfil?.avatar || avatarSel;
  z.innerHTML = AVATARES.map(a => `<button type="button" class="${a === avatarSel ? "sel" : ""}" data-a="${a}" aria-label="Avatar ${a}">${a}</button>`).join("");
  z.querySelectorAll("button").forEach(b => b.onclick = () => { avatarSel = b.dataset.a; z.querySelectorAll("button").forEach(x => x.classList.toggle("sel", x === b)); });
}
function crearPerfil(ev, editar) {
  ev.preventDefault();
  const apodo = $("#rApodo").value.trim().replace(/\s+/g, " "), nombre = $("#rNombre").value.trim();
  if (nombre.toLowerCase().split(/\s+/).some(w => w.length > 2 && apodo.toLowerCase().includes(w))) return toast("Tu apodo no debe incluir tu nombre real 😉");
  const datos = { nombre, apodo, avatar: avatarSel, grado: $("#rGrado").value, grupo: $("#rGrupo").value.trim().toUpperCase().replace(/\s+/g, ""), codigo: $("#rCodigo").value.trim() };
  if (editar) { Object.assign(E.perfil, datos); guardar(); registrar("perfil", "editar", "Actualizó su perfil"); toast("✅ Perfil actualizado"); ir("#/perfil"); return; }
  E.perfil = { id: uuid(), ...datos, creado: new Date().toISOString() };
  guardar(); registrar("registro", "perfil", "Nuevo estudiante"); racha(); confeti(); sfx("nivel"); ir("#/f/intro");
}

/* ------------------------------- inicio ------------------------------- */
function siguienteEstacion() { return ESTACIONES.find(id => !E.estaciones[id]?.hecha); }
function vistaInicio() {
  racha();
  const sig = siguienteEstacion(), f = sig ? F(sig) : null;
  const hechas = ESTACIONES.filter(id => E.estaciones[id]?.hecha).length;
  const todos = FILOSOFOS.filter(x => x.id !== "intro").flatMap(x => x.fragmentos.filter(fr => (CAPITULO[x.id] || []).some(c => fr.dk.startsWith(c + " B"))).map(fr => ({ ...fr, quien: x.nombre })));
  const fd = todos[Math.floor(Date.now() / 864e5) % todos.length];
  pinta(`<div class="hero"><p class="muted">🔥 Racha: <b>${E.racha.dias} día(s)</b> · ${hechas}/${ESTACIONES.length} estaciones</p><h1>${esc(NIVELES[nivel()].nombre)}</h1></div>
  ${f ? `<div class="card click continuar" onclick="ir('#/f/${f.id}')"><span class="chip" style="background:rgba(255,255,255,.2);color:#fff">▶ Sigue tu aventura</span>
  <div class="fila" style="margin-top:8px"><span style="font-size:3rem">${f.emoji}</span><div><h2 style="margin:0">${esc(f.nombre)}</h2><div class="muted">${esc(f.arje)}</div></div></div></div>`
      : `<div class="card click continuar" onclick="ir('#/j/oraculo')"><span class="chip">¡Ruta completa!</span><h2>Enfrenta al Oráculo 🏺</h2></div>`}
  <div class="grid2">
   <div class="card click" onclick="ir('#/j/arena')" style="background:linear-gradient(135deg,#ff8a3d,#ff4fa3)"><div style="font-size:2.2rem">⚡</div><h3>Arena</h3><div style="font-size:.85rem">3 vidas. ¿Cuántas aguantas?</div></div>
   <div class="card click" onclick="ir('#/ranking')" style="background:linear-gradient(135deg,#29e7ff,#5b8cff);color:#0d1b3d"><div style="font-size:2.2rem">🏆</div><h3>Ranking</h3><div style="font-size:.85rem">Tu grupo ${esc(E.perfil.grupo)}</div></div>
   <div class="card click" onclick="ir('#/juegos')"><div style="font-size:2.2rem">🎲</div><h3>Juegos</h3><div class="muted">8 retos</div></div>
   <div class="card click" onclick="ir('#/diario')"><div style="font-size:2.2rem">🖋️</div><h3>Diario</h3><div class="muted">${E.reflexiones.length} reflexiones</div></div>
  </div>
  <div class="card fragdia"><span class="chip" style="background:rgba(41,231,255,.2);color:var(--cian)">💬 Frase del día</span><q>«${esc(fd.texto)}»</q><div class="muted">— ${esc(fd.quien)} · ${esc(fd.dk.split(" (")[0])}</div>
  <div class="fila" style="margin-top:8px"><button class="btn peq sec" onclick='leer(${JSON.stringify(fd.texto)})'>🔊 Escuchar</button></div></div>
  <div class="grid2"><div class="card click" onclick="ir('#/mapa')"><div style="font-size:2rem">🗺️</div><h3>Mapa griego</h3></div><div class="card click" onclick="ir('#/perfil')"><div style="font-size:2rem">${esc(E.perfil.avatar || "👤")}</div><h3>Mi perfil</h3></div></div>
  <p class="muted" style="text-align:center;margin-top:18px"><a href="#/fuentes">📚 Fuentes académicas</a></p>`);
}

/* -------------------------------- ruta -------------------------------- */
function estrellas(pct) { const n = pct >= 90 ? 3 : pct >= 75 ? 2 : pct >= 60 ? 1 : 0; return "★".repeat(n) + "☆".repeat(3 - n); }
function vistaRuta() {
  const sig = siguienteEstacion();
  let html = `<h1>🧭 La Ruta del Logos</h1><p class="muted">Toca un filósofo. Cada estación tiene chat, historias, frases y un reto. Pasa con 60 % o más.</p>`;
  let escuela = "", k = 0;
  FILOSOFOS.forEach((f) => {
    if (f.escuela !== escuela) { if (escuela) html += `</div>`; escuela = f.escuela; html += `<div style="text-align:center"><div class="escuela-titulo" style="background:${color(f)}">${ESCUELAS[f.escuela].nombre}</div></div><div class="camino">`; }
    const s = E.estaciones[f.id] || {}, lado = ["", "izq", "", "der"][k++ % 4];
    html += `<button class="nodo ${lado} ${s.hecha ? "hecha" : ""} ${f.id === sig ? "siguiente" : ""}" onclick="ir('#/f/${f.id}')"><span class="bola" style="background:${color(f)}">${f.emoji}</span>${esc(corto(f))}<span class="estr">${s.intentos ? estrellas(s.quiz) : f.id === sig ? "¡Aquí!" : ""}</span></button>`;
  });
  pinta(html + `</div>`);
}

/* ------------------------------ filósofo ------------------------------ */
const PASOS = [["chat", "💬", "Chat"], ["historias", "📸", "Historias"], ["fragmentos", "📜", "Frases"], ["reto", "⚔️", "Reto"]];
function vistaFilosofo(id, paso) {
  const f = F(id); if (!f) return ir("#/ruta");
  const s = est(id), c = color(f);
  const visto = { chat: s.chat, historias: s.ficha, fragmentos: s.frag, reto: s.intentos > 0 };
  pinta(`<div class="portada" style="background:linear-gradient(135deg,${c},#2b1763)"><div class="ico">${f.emoji}</div><h1 style="margin:.1em 0">${esc(f.nombre)}</h1><div class="gr">${esc(f.griego)} · ${esc(f.fechas)}</div><div style="margin-top:6px;font-weight:700">${esc(f.arje)}</div></div>
  <div class="pasos">${PASOS.map(([k, e, n]) => `<button class="${k === paso ? "activo" : ""} ${visto[k] ? "visto" : ""}" onclick="ir('#/f/${id}/${k}')"><span>${visto[k] && k !== paso ? "✅" : e}</span>${n}</button>`).join("")}</div><div id="zona"></div>`);
  const z = $("#zona");
  if (paso === "chat") chat(z, f);
  else if (paso === "historias") historias(z, f);
  else if (paso === "fragmentos") fragmentos(z, f);
  else retoTimer(z, f);
}
function chat(z, f) {
  const guion = (CHATS[f.id] || []).slice();
  z.innerHTML = `<div class="chat" id="chat"></div><div id="chatFin"></div>`;
  const cont = $("#chat"); let i = 0;
  const bajar = (el) => { try { el.scrollIntoView({ behavior: "smooth", block: "end" }); } catch { } };
  const burbuja = (t, quien) => { const d = document.createElement("div"); if (quien === "f") { d.className = "quien"; d.innerHTML = `<span class="mini" style="background:${color(f)}">${f.emoji}</span><div class="burbuja f">${esc(t)}</div>`; } else { d.className = "burbuja yo"; d.textContent = t; } cont.appendChild(d); bajar(d); };
  const sigue = () => {
    if (!document.body.contains(cont)) return;
    if (i >= guion.length) return fin();
    const p = guion[i++];
    if (p.f) {
      const tip = document.createElement("div"); tip.className = "escribiendo"; tip.innerHTML = "<i></i><i></i><i></i>"; cont.appendChild(tip); bajar(tip);
      setTimeout(() => { tip.remove(); burbuja(p.f, "f"); sfx("msg"); setTimeout(sigue, 450); }, Math.min(1500, 450 + p.f.length * 14));
    } else if (p.yo) {
      const op = document.createElement("div"); op.className = "opciones";
      op.innerHTML = p.yo.map((o, k) => `<button data-k="${k}">${esc(o.t)}</button>`).join(""); cont.appendChild(op); bajar(op);
      op.querySelectorAll("button").forEach(b => b.onclick = () => { const o = p.yo[+b.dataset.k]; op.remove(); burbuja(o.t, "yo"); registrar("chat", f.id, `Respondió: ${o.t}`); guion.splice(i, 0, { f: o.r }); setTimeout(sigue, 300); });
    }
  };
  const fin = () => {
    const s = est(f.id);
    if (!s.chat) { s.chat = true; guardar(); registrar("chat", f.id, "Completó el chat"); sumarXP(10, "Chat completado"); }
    $("#chatFin").innerHTML = `<button class="btn full" style="margin-top:10px" onclick="ir('#/f/${f.id}/historias')">Ver sus historias 📸</button>`;
  };
  sigue();
}
function historias(z, f) {
  const c = color(f);
  const tarjetas = [
    ...f.bio.map((p, i) => ({ t: p, e: i === 0 ? f.emoji : i === 1 ? "📍" : "💡", tit: i === 0 ? "¿Quién era?" : i === 1 ? "Su historia" : "Su gran idea" })),
    ...f.ideas.map((p) => ({ t: p, e: "✦", tit: "Idea clave" })),
    { t: f.curiosidad, e: "🤯", tit: "¿Sabías que…?" }
  ];
  const fondos = [`linear-gradient(160deg,${c},#2b1763)`, "linear-gradient(160deg,#ff4fa3,#7b2ff7)", "linear-gradient(160deg,#29e7ff,#3d3dbd)", "linear-gradient(160deg,#ff8a3d,#c2185b)"];
  z.innerHTML = `<div class="historias" id="hist">${tarjetas.map((t, i) => `<div class="historia" style="background:${fondos[i % fondos.length]}"><span class="num">${i + 1}/${tarjetas.length} · ${esc(t.tit)}</span><span class="grande">${t.e}</span><div>${esc(t.t)}</div></div>`).join("")}</div>
  <div class="puntos" id="pts">${tarjetas.map((_, i) => `<i class="${i ? "" : "on"}"></i>`).join("")}</div>
  <div class="fila" style="justify-content:space-between;margin-top:12px"><button class="btn sec peq" id="ant" aria-label="Anterior">◀</button><button class="btn peq sec" onclick='leer(${JSON.stringify(tarjetas.map(t => t.t).join(". "))})'>🔊 Escuchar todo</button><button class="btn peq" id="sig" aria-label="Siguiente">▶</button></div><div id="histFin"></div>`;
  const h = $("#hist"), pts = [...$("#pts").children]; let actual = 0;
  const mover = (k) => { k = Math.max(0, Math.min(tarjetas.length - 1, k)); h.scrollTo({ left: h.children[k].offsetLeft - h.offsetLeft - (h.clientWidth - h.children[k].offsetWidth) / 2, behavior: "smooth" }); };
  $("#ant").onclick = () => mover(actual - 1); $("#sig").onclick = () => mover(actual + 1);
  const terminado = () => {
    const s = est(f.id);
    if (!s.ficha) { s.ficha = true; guardar(); registrar("ficha", f.id, "Vio las historias"); sumarXP(10, "Historias vistas"); }
    $("#histFin").innerHTML = `<button class="btn full" style="margin-top:12px" onclick="ir('#/f/${f.id}/fragmentos')">Leer sus frases reales 📜</button>`;
  };
  h.addEventListener("scroll", () => {
    const k = Math.round(h.scrollLeft / (h.children[0].offsetWidth + 12)); if (k === actual) return; actual = k;
    pts.forEach((p, i) => p.classList.toggle("on", i === k)); sfx("tic");
    if (k >= tarjetas.length - 1) terminado();
  }, { passive: true });
  if (est(f.id).ficha) terminado();
}
function fragmentos(z, f) {
  const s = est(f.id);
  if (!s.frag) { s.frag = true; guardar(); registrar("fragmentos", f.id, "Leyó los fragmentos"); sumarXP(10, "Frases leídas"); }
  z.innerHTML = `<p class="aviso">📜 Frases reales que nos llegaron de hace unos 2500 años. <b>B</b> = palabras del filósofo. <b>A</b> = lo que otro autor contó de él. El número es la «dirección» del texto en la edición Diels-Kranz (DK).</p>
  ${f.fragmentos.map(fr => `<div class="frag"><button class="oir" aria-label="Escuchar" onclick='leer(${JSON.stringify(fr.texto)})'>🔊</button><div class="dk">${esc(fr.dk)}</div><blockquote>«${esc(fr.texto)}»</blockquote>${fr.nota ? `<div class="nota">${esc(fr.nota)}</div>` : ""}</div>`).join("")}
  <button class="btn rosa full" onclick="ir('#/f/${f.id}/reto')">¡Al reto! ⚔️</button>`;
}
function retoTimer(z, f) {
  z.innerHTML = `<div class="card" style="text-align:center"><div style="font-size:3rem">⚔️</div><h2>Reto: ${esc(corto(f))}</h2><p class="muted">${f.quiz.length} preguntas · 20 segundos cada una · responde rápido y haz combos 🔥 para ganar más puntos</p><button class="btn rosa full" id="go">¡Empezar!</button></div>`;
  $("#go").onclick = () => quiz(z, f.quiz, { titulo: corto(f), item: f.id, tiempo: 20, alTerminar: (ac, tot, pts) => terminarEstacion(f, ac, tot, pts) });
}
function terminarEstacion(f, ac, tot, pts) {
  const s = est(f.id), pct = Math.round(ac / tot * 100);
  const mejora = Math.max(0, ac - s.aciertos);
  s.intentos++; s.quiz = Math.max(s.quiz, pct); s.aciertos = Math.max(s.aciertos, ac);
  const primera = !s.hecha && pct >= 60; if (primera) s.hecha = true; guardar();
  registrar("reto", f.id, `Reto ${f.nombre}: ${ac}/${tot} · ${pts} puntos`, pct >= 60, pct);
  sumarXP(mejora * 10 + (primera ? 30 : 0), primera ? "¡Estación superada!" : "Reto");
  if (pct >= 60) { confeti(); sfx("nivel"); }
  revisarInsignias();
  const sig = ESTACIONES[ESTACIONES.indexOf(f.id) + 1];
  return `<div class="card" style="text-align:center"><div style="font-size:3.4rem">${pct >= 60 ? "🏅" : "💪"}</div><h2>${ac} de ${tot} · ${pts} puntos</h2><div style="font-size:1.8rem;color:var(--amarillo)">${estrellas(pct)}</div>
  <p>${pct >= 60 ? "¡Estación superada! 🎉" : "Casi. Necesitas 60 %. Repasa las historias y vuelve 💪"}</p></div>
  <div class="card"><h3>🖋️ Para tu diario (+15 XP)</h3><p>${esc(f.reflexion)}</p><textarea id="refl" rows="4" placeholder="Escribe lo que piensas y por qué (mínimo 20 letras)…"></textarea>
  <button class="btn cian full" style="margin-top:8px" onclick="guardarReflexion('${f.id}')">Guardar reflexión</button></div>
  <div class="fila"><button class="btn sec" onclick="ir('#/f/${f.id}/reto')">🔁 Repetir</button>${sig && pct >= 60 ? `<button class="btn" style="flex:1" onclick="ir('#/f/${sig}')">Siguiente: ${F(sig).emoji} ${esc(corto(F(sig)))} ➜</button>` : `<button class="btn" onclick="ir('#/f/${f.id}/historias')">Repasar</button>`}</div>`;
}
function guardarReflexion(fid, campo = "#refl", pregunta) {
  const t = $(campo).value.trim();
  if (t.length < 20) return toast("Escribe un poquito más (mínimo 20 letras) ✍️");
  const norma = (s) => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9ñ]+/g, " ").trim();
  if (E.reflexiones.some(r => norma(r.texto) === norma(t))) return toast("Esa reflexión ya está en tu diario. Escribe una idea nueva: las repetidas no cuentan ✍️");
  const f = F(fid);
  E.reflexiones.push({ id: uuid(), fid, pregunta: pregunta || f?.reflexion || "", texto: t, fecha: new Date().toISOString() }); guardar();
  registrar("reflexion", fid, `${pregunta || f?.reflexion || ""} ⟶ ${t}`);
  sumarXP(15, "Reflexión guardada"); revisarInsignias();
  $(campo).closest(".card").innerHTML = `<h3>✅ ¡Guardada en tu diario!</h3><p class="muted">${esc(t)}</p>`;
}

/* --------------------------- motor de quiz ---------------------------- */
function quiz(zona, preguntas, { titulo, item, alTerminar, n, tiempo = 0, vidas = 0 }) {
  const preparar = (lista) => lista.map(q => ({ ...q, ops: barajar(q.o.map((t, k) => ({ t, ok: k === q.r }))) }));
  let ps = preparar(barajar(preguntas).slice(0, n || preguntas.length));
  let i = 0, ac = 0, combo = 0, pts = 0, vida = vidas, reloj = null;
  const paso = () => {
    clearInterval(reloj);
    if (i >= ps.length || (vidas && vida <= 0)) { zona.innerHTML = alTerminar(ac, i, pts); return; }
    if (vidas && i === ps.length - 1) ps = ps.concat(preparar(barajar(preguntas)));
    const q = ps[i];
    zona.innerHTML = `<div class="card"><div class="hud"><span class="chip">${esc(titulo)}</span><span class="combo ${combo >= 3 ? "fuego" : ""}">${combo >= 2 ? `🔥 x${Math.min(combo, 5)}` : ""}</span><span>${vidas ? `<span class="vidas">${"❤️".repeat(vida)}${"🖤".repeat(vidas - vida)}</span>` : `${i + 1}/${ps.length}`}</span></div>
    ${tiempo ? `<div class="reloj"><i id="rl" style="width:100%"></i></div>` : `<div class="progreso"><i style="width:${i / ps.length * 100}%"></i></div>`}
    <div class="muted" style="text-align:right;font-weight:700">⭐ ${pts} pts</div><div class="pregunta">${esc(q.p)}</div>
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
      registrar("respuesta", item, q.p, ok, Math.round(seg));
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
  { id: "arena", e: "⚡", n: "Arena", d: "Preguntas sin fin, 3 vidas y 15 segundos. ¡Bate tu récord!" },
  { id: "quien", e: "🔎", n: "¿Quién lo dijo?", d: "Lee una frase real y adivina el filósofo." },
  { id: "duelo", e: "⚔️", n: "Duelo: Heráclito vs. Parménides", d: "¿Todo cambia o nada cambia? Elige bando." },
  { id: "memoria", e: "🧩", n: "Parejas del arjé", d: "Une cada filósofo con su principio." },
  { id: "cronos", e: "⏳", n: "Cronos", d: "Ordena a los filósofos en el tiempo." },
  { id: "aquiles", e: "🐢", n: "Aquiles y la tortuga", d: "Vive la paradoja de Zenón paso a paso." },
  { id: "taller", e: "🕵️", n: "Detective de fuentes", d: "Aprende a verificar citas como un investigador." },
  { id: "oraculo", e: "🏺", n: "Examen del Oráculo", d: "15 preguntas. Con 80 % ganas tu certificado." }
];
function vistaJuegos() {
  pinta(`<h1>🎲 Juegos</h1><p class="muted">Ganas XP cuando superas tu mejor marca.</p>` +
    JUEGOS.map(j => { const r = E.juegos[j.id]; return `<div class="card click" onclick="ir('#/j/${j.id}')"><div class="fila"><span style="font-size:2.4rem">${j.e}</span><div style="flex:1"><h3 style="margin:0">${j.n}</h3><div class="muted">${j.d}</div></div>${r ? `<span class="chip">${j.id === "arena" ? `🏆 ${r.mejor} pts` : `Mejor: ${r.mejor}%`}</span>` : ""}</div></div>`; }).join("") +
    `<div class="card click" onclick="ir('#/mapa')"><div class="fila"><span style="font-size:2.4rem">🗺️</span><div><h3 style="margin:0">Mapa del mundo griego</h3><div class="muted">Explora las ciudades de los filósofos.</div></div></div></div>`);
}
function resultadoJuego(id, pct, extra = "", esPuntos = false) {
  const r = E.juegos[id] ||= { mejor: 0, veces: 0 };
  const mejora = Math.max(0, pct - r.mejor); r.veces++; r.mejor = Math.max(r.mejor, pct); guardar();
  registrar("juego", id, `${JUEGOS.find(j => j.id === id)?.n || id}: ${pct}${esPuntos ? " pts" : "%"}`, null, pct);
  sumarXP(esPuntos ? Math.min(60, Math.round(mejora / 50)) : Math.round(mejora / 2), "¡Nuevo récord!");
  if (mejora > 0 && r.veces > 1) { confeti(); sfx("nivel"); }
  return `<div class="card" style="text-align:center"><div style="font-size:3.4rem">${esPuntos ? "⚡" : pct >= 80 ? "🏆" : pct >= 50 ? "👏" : "💪"}</div><h2>${pct}${esPuntos ? " puntos" : " %"}</h2><p class="muted">Tu récord: ${r.mejor}${esPuntos ? " pts" : " %"}</p>${extra}
  <div class="fila" style="justify-content:center"><button class="btn rosa" onclick="ir('#/j/${id}')">Jugar otra vez</button><button class="btn sec" onclick="ir('#/juegos')">Juegos</button></div></div>`;
}
function vistaJuego(id) {
  const j = JUEGOS.find(x => x.id === id); if (!j) return ir("#/juegos");
  pinta(`<button class="btn peq sec no-print" onclick="ir('#/juegos')">← Juegos</button><h1>${j.e} ${j.n}</h1><div id="zona"></div>`);
  ({ arena: jArena, quien: jQuien, duelo: jDuelo, memoria: jMemoria, cronos: jCronos, aquiles: jAquiles, taller: jTaller, oraculo: jOraculo })[id]($("#zona"));
}
function jArena(z) {
  const todas = FILOSOFOS.flatMap(f => f.quiz.map(q => ({ ...q, e: `${q.e} (${corto(f)})` })));
  z.innerHTML = `<div class="card" style="text-align:center"><div style="font-size:3rem">❤️❤️❤️</div><p>Preguntas de <b>todos</b> los filósofos, una tras otra. Tienes <b>3 vidas</b> y <b>15 segundos</b> por pregunta. Los combos multiplican tus puntos 🔥</p><button class="btn rosa full" id="go">¡Entrar a la Arena!</button></div>`;
  $("#go").onclick = () => quiz(z, todas, { titulo: "Arena", item: "arena", tiempo: 15, vidas: 3, alTerminar: (ac, t, pts) => resultadoJuego("arena", pts, `<p>Respondiste bien ${ac} preguntas.</p>`, true) });
}
function jQuien(z) {
  const pool = [];
  FILOSOFOS.forEach(f => (CAPITULO[f.id] || []).forEach(cap => f.fragmentos.forEach(fr => { if (fr.dk.startsWith(cap + " ")) pool.push({ fr, f }); })));
  const nombres = FILOSOFOS.filter(f => f.id !== "intro");
  const preguntas = barajar(pool).slice(0, 10).map(({ fr, f }) => ({ p: `«${fr.texto}»`, o: [f.nombre, ...barajar(nombres.filter(x => x.id !== f.id)).slice(0, 3).map(x => x.nombre)], r: 0, e: `${fr.dk}.` }));
  quiz(z, preguntas, { titulo: "¿Quién lo dijo?", item: "quien", tiempo: 25, alTerminar: (ac, t) => { const pct = Math.round(ac / t * 100); if (ac >= 8) darInsignia("detective"); return resultadoJuego("quien", pct); } });
}
function jTaller(z) {
  quiz(z, TALLER, { titulo: "Detective", item: "taller", alTerminar: (ac, t) => { const pct = Math.round(ac / t * 100); if (pct >= 80) darInsignia("investigador"); return resultadoJuego("taller", pct); } });
}
function jOraculo(z) {
  const todas = FILOSOFOS.flatMap(f => f.quiz.map(q => ({ ...q, e: `${q.e} (${corto(f)})` })));
  z.innerHTML = `<div class="card" style="text-align:center"><div style="font-size:3rem">🏺</div><p>La pitonisa de Delfos te hará <b>15 preguntas</b> sobre toda la ruta. Con <b>80 %</b> ganas la insignia y tu <b>certificado</b>.</p><p class="muted">«Conócete a ti mismo» (templo de Apolo en Delfos)</p><button class="btn rosa full" id="emp">Consultar al Oráculo</button></div>`;
  $("#emp").onclick = () => quiz(z, todas, {
    titulo: "Oráculo", item: "oraculo", n: 15, tiempo: 25, alTerminar: (ac, t) => {
      const pct = Math.round(ac / t * 100);
      if (pct >= 80) { const primera = !E.insignias.oraculo; darInsignia("oraculo"); E.certificado = { pct, fecha: new Date().toISOString() }; guardar(); if (primera) sumarXP(100, "¡El Oráculo te eligió!"); }
      return resultadoJuego("oraculo", pct, pct >= 80 ? `<p><a class="btn" href="#/certificado">Ver mi certificado 📜</a></p>` : `<p>Necesitas 80 %. ¡Repasa y vuelve!</p>`);
    }
  });
}
function jDuelo(z) {
  const ps = barajar(DUELO).slice(0, 10); let i = 0, ac = 0;
  const paso = () => {
    if (i >= ps.length) { const pct = ac * 10; if (pct >= 90) darInsignia("duelista"); z.innerHTML = resultadoJuego("duelo", pct, `<p class="muted">Heráclito y Parménides dieron dos respuestas opuestas al problema del cambio. ¡Toda la filosofía después intentó unirlas!</p>`); return; }
    z.innerHTML = `<div class="progreso"><i style="width:${i * 10}%"></i></div><p class="muted">${i + 1}/10 · ¿Quién diría esto?</p><div class="duelo-carta" id="dc">«${esc(ps[i].t)}»</div>
    <div class="duelo-btns"><button class="btn rosa" data-l="heraclito">🔥<br>Heráclito</button><button class="btn cian" data-l="parmenides">⚪<br>Parménides</button></div><div id="fb"></div>`;
    z.querySelectorAll("[data-l]").forEach(b => b.onclick = () => {
      const ok = b.dataset.l === ps[i].lado; if (ok) ac++; sfx(ok ? "ok" : "mal"); vibrar(ok ? 30 : [80, 40, 80]);
      registrar("respuesta", "duelo", ps[i].t, ok);
      z.querySelectorAll("[data-l]").forEach(x => x.disabled = true);
      $("#dc").style.transform = `translateX(${b.dataset.l === "heraclito" ? -30 : 30}px) rotate(${b.dataset.l === "heraclito" ? -5 : 5}deg)`;
      $("#fb").innerHTML = `<div class="explica" style="margin-top:12px">${ok ? "✅ ¡Bien!" : "❌ Esa idea es de " + (ps[i].lado === "heraclito" ? "Heráclito" : "Parménides")}</div>`;
      setTimeout(() => { i++; paso(); }, 1100);
    });
  };
  paso();
}
function jMemoria(z) {
  const pares = barajar([["Tales", "💧 Agua"], ["Anaximandro", "♾️ Ápeiron"], ["Anaxímenes", "🌬️ Aire"], ["Pitagóricos", "🔺 Número"], ["Heráclito", "🔥 Fuego / Logos"], ["Parménides", "⚪ El Ser inmóvil"], ["Empédocles", "🌋 4 raíces"], ["Anaxágoras", "🧠 Nous"], ["Demócrito", "⚛️ Átomos y vacío"]]).slice(0, 6);
  const cartas = barajar(pares.flatMap((p, i) => [{ t: p[0], k: i }, { t: p[1], k: i }]));
  let abiertas = [], hechas = 0, intentos = 0, bloqueo = false;
  z.innerHTML = `<p class="muted">Toca dos cartas: un filósofo y su arjé. Intentos: <b id="int">0</b></p><div class="memoria">${cartas.map((c, i) => `<div class="carta" data-i="${i}">${esc(c.t)}</div>`).join("")}</div>`;
  z.querySelectorAll(".carta").forEach(el => el.onclick = () => {
    if (bloqueo || el.classList.contains("vista") || el.classList.contains("par")) return;
    el.classList.add("vista"); abiertas.push(el); sfx("tic");
    if (abiertas.length === 2) {
      intentos++; $("#int").textContent = intentos;
      const [a, b] = abiertas, ok = cartas[a.dataset.i].k === cartas[b.dataset.i].k;
      if (ok) { a.classList.add("par"); b.classList.add("par"); hechas++; sfx("ok"); abiertas = []; if (hechas === 6) setTimeout(() => { darInsignia("memoria"); const pct = Math.max(30, Math.round(100 - (intentos - 6) * 6)); z.innerHTML = resultadoJuego("memoria", pct, `<p class="muted">Lo lograste en ${intentos} intentos.</p>`); }, 600); }
      else { bloqueo = true; sfx("mal"); setTimeout(() => { a.classList.remove("vista"); b.classList.remove("vista"); abiertas = []; bloqueo = false; }, 900); }
    }
  });
}
function jCronos(z) {
  const candidatos = FILOSOFOS.filter(f => !["intro", "leucipo", "meliso"].includes(f.id));
  let sel; do { sel = barajar(candidatos).slice(0, 5); } while (new Set(sel.map(s => s.nacimiento)).size < 5);
  const correcto = sel.slice().sort((a, b) => a.nacimiento - b.nacimiento);
  let elegidos = [];
  const pintar = () => {
    z.innerHTML = `<p class="muted">Toca del <b>más antiguo</b> al <b>más reciente</b>.</p>
    <div class="lista-orden">${sel.map(f => { const k = elegidos.indexOf(f.id); return `<button data-id="${f.id}" class="${k >= 0 ? "elegido" : ""}">${k >= 0 ? `<span class="num">${k + 1}</span>` : `<span class="num" style="background:rgba(255,255,255,.1);color:var(--suave)">?</span>`}<span style="font-size:1.5rem">${f.emoji}</span>${esc(f.nombre)}</button>`; }).join("")}</div>
    <button class="btn sec peq" id="reset">Reiniciar</button>`;
    z.querySelectorAll("[data-id]").forEach(b => b.onclick = () => { if (elegidos.includes(b.dataset.id)) return; elegidos.push(b.dataset.id); if (elegidos.length === 5) fin(); else pintar(); });
    $("#reset").onclick = () => { elegidos = []; pintar(); };
  };
  const fin = () => {
    const bien = elegidos.filter((id, i) => id === correcto[i].id).length, pct = bien * 20;
    if (bien === 5) darInsignia("cronos");
    z.innerHTML = `<div class="card"><h3>Orden correcto</h3>${correcto.map((f, i) => `<div class="fila" style="margin:6px 0"><span class="num" style="${elegidos[i] === f.id ? "" : "background:var(--mal);color:#fff"}">${i + 1}</span>${f.emoji} <b>${esc(f.nombre)}</b> <span class="muted">${esc(f.fechas)}</span></div>`).join("")}
    <p class="muted">Las fechas antiguas son aproximadas: muchas se calculan a partir del «florecimiento» (akmé, hacia los 40 años) que daban cronistas antiguos como Apolodoro.</p></div>` + resultadoJuego("cronos", pct);
  };
  pintar();
}
function jAquiles(z) {
  let a = 0, t = 50, paso = 0; const filas = [];
  const pos = (m) => 6 + (m / 60) * 88;
  const pintar = () => {
    z.innerHTML = `<div class="card"><p>Aquiles corre <b>10 veces más rápido</b> que la tortuga, pero le da <b>50 metros</b> de ventaja. Cada vez que Aquiles llega adonde estaba la tortuga, ella ya avanzó un poco más… <b>¿la alcanzará?</b></p>
    <div class="pista"><div class="linea"></div>${[0, 10, 20, 30, 40, 50, 60].map(m => `<div class="marca" style="left:${pos(m)}%"></div>`).join("")}
    <div class="corredor" style="left:${pos(a)}%">🏃</div><div class="corredor" style="left:${pos(t)}%;top:52%">🐢</div></div>
    <div class="fila" style="justify-content:space-between"><span>Paso: <b>${paso}</b></span><span>Distancia: <b>${(t - a).toFixed(6).replace(/\.?0+$/, "")} m</b></span></div>
    <table class="tabla" style="margin-top:8px"><tr><th>Paso</th><th>Aquiles</th><th>Tortuga</th></tr>${filas.map(f => `<tr><td>${f[0]}</td><td>${f[1]} m</td><td>${f[2]} m</td></tr>`).join("")}</table>
    <div class="fila" style="margin-top:12px">${paso < 6 ? `<button class="btn rosa" id="avz">Siguiente paso ➜</button>` : ""}<button class="btn sec" id="rei">Reiniciar</button></div></div><div id="sol"></div>`;
    $("#rei").onclick = () => { a = 0; t = 50; paso = 0; filas.length = 0; pintar(); };
    const b = $("#avz"); if (b) b.onclick = () => { const d = t - a; a = t; t = t + d / 10; paso++; filas.push([paso, +a.toFixed(5), +t.toFixed(5)]); pintar(); if (paso === 6) solucion(); };
  };
  const solucion = () => {
    darInsignia("aquiles"); registrar("juego", "aquiles", "Exploró la paradoja", null, 100);
    $("#sol").innerHTML = `<div class="card fragdia"><h3>¿Qué descubriste? 🤯</h3><p>Los pasos son infinitos, pero cada vez más pequeños: 50 + 5 + 0,5 + 0,05 + … Esta <b>serie infinita converge</b>: suma <b>55,555… m</b> (exactamente 500/9). Ahí Aquiles alcanza a la tortuga.</p>
    <p class="muted">Aristóteles respondió (Física VI 2 y VIII 8) distinguiendo lo infinito «en acto» y «en potencia». Las matemáticas del siglo XIX (límites) dieron otra respuesta. Algunos filósofos aún discuten si quedó del todo resuelto.</p></div>
    <div class="card"><h3>🖋️ Tu turno</h3><p>¿Por qué crees que la paradoja parece convincente aunque sabemos que Aquiles sí alcanza a la tortuga?</p><textarea id="reflA" rows="3"></textarea><button class="btn cian full" style="margin-top:8px" onclick="guardarReflexion('zenon','#reflA','Aquiles y la tortuga: ¿por qué la paradoja parece convincente?')">Guardar reflexión (+15 XP)</button></div>`;
    const r = E.juegos.aquiles ||= { mejor: 0, veces: 0 }; r.veces++; if (r.mejor < 100) { r.mejor = 100; sumarXP(40, "Paradoja explorada"); } guardar();
  };
  pintar();
}

/* ------------------------------ ranking ------------------------------- */
let rkGrupo = null;
async function vistaRanking() {
  if (rkGrupo === null) rkGrupo = E.perfil.grupo;
  pinta(`<h1>🏆 Ranking</h1><div class="pasos" style="grid-template-columns:repeat(2,minmax(0,1fr))"><button class="${rkGrupo ? "activo" : ""}" onclick="rkGrupo=E.perfil.grupo;vistaRanking()"><span>👥</span>Mi grupo ${esc(E.perfil.grupo)}</button><button class="${rkGrupo ? "" : "activo"}" onclick="rkGrupo='';vistaRanking()"><span>🌎</span>Todo el colegio</button></div><div id="rk"><div class="card muted" style="text-align:center">Cargando ranking… ⏳</div></div>
  <p class="aviso">Solo se muestran apodos y XP. El ranking se actualiza cada pocos minutos.</p>`);
  const z = $("#rk"), url = urlRegistro();
  enviar();
  if (!url || !navigator.onLine) { z.innerHTML = `<div class="card muted" style="text-align:center">📡 Necesitas internet para ver el ranking.</div>`; return; }
  try {
    const r = await (await fetch(`${url}?accion=ranking&grupo=${encodeURIComponent(rkGrupo)}`)).json();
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
  pinta(`<h1>🏅 Logros</h1><div class="card"><h3>Nivel ${n + 1}: ${esc(NIVELES[n].nombre)}</h3><p class="muted">${E.xp} XP${NIVELES[n + 1] ? ` · te faltan ${NIVELES[n + 1].xp - E.xp} XP para «${esc(NIVELES[n + 1].nombre)}»` : " · ¡Nivel máximo!"}</p>
  <div class="kpis"><div class="kpi"><b>${ESTACIONES.filter(id => E.estaciones[id]?.hecha).length}/${ESTACIONES.length}</b>estaciones</div><div class="kpi"><b>${Object.keys(E.insignias).length}/${INSIGNIAS.length}</b>insignias</div><div class="kpi"><b>${E.reflexiones.length}</b>reflexiones</div><div class="kpi"><b>${E.racha.dias}🔥</b>racha</div></div></div>
  <h2>Insignias</h2><div class="insignias">${INSIGNIAS.map(b => `<div class="insignia click ${E.insignias[b.id] ? "si" : ""}" onclick="toast('${esc(b.desc)}')"><b>${b.emoji}</b>${esc(b.nombre)}</div>`).join("")}</div>
  <h2 style="margin-top:20px">Niveles</h2><div class="card">${NIVELES.map((l, i) => `<div class="fila" style="margin:5px 0;${i > n ? "opacity:.45" : ""}"><span class="num">${i + 1}</span>${esc(l.nombre)} <span class="muted">(${l.xp} XP)</span></div>`).join("")}</div>
  ${E.certificado ? `<a class="btn full" href="#/certificado">📜 Ver mi certificado</a>` : ""}`);
}
function vistaCertificado() {
  if (!E.certificado) return ir("#/j/oraculo");
  pinta(`<div class="certificado"><div style="font-size:3rem">🏺</div><h1>Certificado del Oráculo</h1><p>Se certifica que</p><h2 style="color:#2b1a4a;font-size:1.6rem">${esc(E.perfil.nombre)}</h2>
  <p>grado ${esc(E.perfil.grado)} · grupo ${esc(E.perfil.grupo)}${ARJE_CONFIG.NOMBRE_COLEGIO ? " · " + esc(ARJE_CONFIG.NOMBRE_COLEGIO) : ""}</p>
  <p>completó la travesía por el pensamiento presocrático y superó el Examen del Oráculo con <b>${E.certificado.pct} %</b>.</p>
  <p><i>«Es sabio reconocer que todas las cosas son uno»</i> (Heráclito, DK 22 B50)</p><p style="color:#6a5480">${new Date(E.certificado.fecha).toLocaleDateString("es-CO", { dateStyle: "long" })} · ${esc(NIVELES[nivel()].nombre)}</p></div>
  <div class="fila no-print" style="margin-top:12px"><button class="btn" onclick="print()">🖨️ Imprimir o guardar PDF</button><button class="btn sec" onclick="ir('#/logros')">Volver</button></div>`);
}

/* ------------------------------- diario ------------------------------- */
function vistaDiario() {
  const pendientes = FILOSOFOS.filter(f => !E.reflexiones.some(r => r.fid === f.id));
  pinta(`<h1>🖋️ Diario filosófico</h1><p class="muted">Tu profe lee tus reflexiones. Di qué piensas y <b>por qué</b>.</p>
  <div class="card"><label>Elige una pregunta</label><select id="dSel">${pendientes.concat(FILOSOFOS.filter(f => !pendientes.includes(f))).map(f => `<option value="${f.id}">${f.emoji} ${esc(f.nombre)}</option>`).join("")}</select>
  <p id="dPreg" style="font-size:1.05rem;font-weight:600"></p><textarea id="dTxt" rows="4" placeholder="Tu reflexión…"></textarea><button class="btn cian full" style="margin-top:8px" id="dBtn">Guardar (+15 XP)</button></div>
  ${E.reflexiones.slice().reverse().map(r => `<div class="card"><span class="chip">${esc(F(r.fid)?.nombre || r.fid)}</span> <span class="muted">${new Date(r.fecha).toLocaleDateString("es-CO")}</span><p class="muted"><i>${esc(r.pregunta)}</i></p><p>${esc(r.texto)}</p></div>`).join("") || `<p class="muted" style="text-align:center">Aún no tienes reflexiones.</p>`}`);
  const act = () => $("#dPreg").textContent = F($("#dSel").value).reflexion;
  $("#dSel").onchange = act; act();
  $("#dBtn").onclick = () => { if ($("#dTxt").value.trim().length < 20) return toast("Escribe un poquito más (mínimo 20 letras) ✍️"); guardarReflexion($("#dSel").value, "#dTxt"); setTimeout(() => render(), 1300); };
}

/* -------------------------------- mapa -------------------------------- */
function vistaMapa() {
  const ETQ = { "Clazómenas": [-10, -6, "end"], "Colofón": [10, -4, "start"], "Éfeso": [10, 6, "start"], "Mileto": [10, 16, "start"], "Samos": [-10, 12, "end"], "Atenas": [-10, 4, "end"] };
  const W = 400, H = 260, lon0 = 12, lon1 = 31, lat0 = 36.3, lat1 = 41.8;
  const px = (lon) => (lon - lon0) / (lon1 - lon0) * W, py = (lat) => (lat1 - lat) / (lat1 - lat0) * H;
  const regiones = [["MAGNA GRECIA", 16, 40.9], ["SICILIA", 13.2, 37.9], ["JONIA", 28.6, 39.3], ["TRACIA", 25.5, 41.4], ["MAR EGEO", 24.8, 38.8], ["MAR JÓNICO", 18.5, 37.6], ["GRECIA", 21.6, 39.6]];
  pinta(`<h1>🗺️ Mapa del mundo griego</h1><p class="muted">Mapa esquemático: ciudades ubicadas por sus coordenadas reales. Toca una ciudad.</p>
  <div class="mapa"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Mapa esquemático de las ciudades presocráticas">
  ${regiones.map(r => `<text x="${px(r[1])}" y="${py(r[2])}" fill="rgba(255,255,255,.3)" font-size="10" text-anchor="middle" letter-spacing="2">${r[0]}</text>`).join("")}
  ${CIUDADES.map((c, i) => `<g style="cursor:pointer" onclick="verCiudad(${i})"><circle cx="${px(c.lon)}" cy="${py(c.lat)}" r="7" fill="#ffd23f" stroke="#160933" stroke-width="2"/><circle cx="${px(c.lon)}" cy="${py(c.lat)}" r="12" fill="none" stroke="#ff4fa3" opacity=".6"/>
  <text x="${px(c.lon) + (ETQ[c.n]?.[0] ?? 10)}" y="${py(c.lat) + (ETQ[c.n]?.[1] ?? -6)}" fill="#fff" font-size="10" font-weight="700" text-anchor="${ETQ[c.n]?.[2] || "start"}">${c.n}</text></g>`).join("")}
  </svg></div><div id="ciudad"><div class="card muted">La filosofía nace en <b>Jonia</b> (costa de la actual Turquía) y florece también en el <b>sur de Italia y Sicilia</b>. Atenas se vuelve el centro solo en el siglo V a. C.</div></div>`);
}
function verCiudad(i) {
  const c = CIUDADES[i];
  $("#ciudad").innerHTML = `<div class="card"><h2>📍 ${c.n}</h2>${c.f.map(id => { const f = F(id); return `<div class="card click" onclick="ir('#/f/${id}')" style="margin:8px 0;border-left:6px solid ${color(f)}"><div class="fila"><span style="font-size:1.8rem">${f.emoji}</span><div><b>${esc(f.nombre)}</b><div class="muted">${esc(f.arje)}</div></div></div></div>`; }).join("")}</div>`;
  registrar("mapa", c.n, "Exploró la ciudad");
}

/* ------------------------------- fuentes ------------------------------ */
function vistaFuentes() {
  pinta(`<h1>📚 Fuentes</h1><div class="card"><p>Los fragmentos se citan según la edición de Diels y Kranz (DK). Las traducciones al español son adaptaciones didácticas cotejadas con ediciones académicas. Los chats presentan las ideas de forma divertida: lo que «dicen» los filósofos resume sus fragmentos y testimonios.</p></div>
  <div class="card"><ul class="ideas">${FUENTES.map(f => `<li>${esc(f.t)}${f.u ? ` <a href="${f.u}" target="_blank" rel="noopener">Abrir</a>` : ""}</li>`).join("")}</ul></div>`);
}

/* ------------------------------- perfil ------------------------------- */
function vistaPerfil() {
  const ult = localStorage.getItem("arje_ultimo_envio");
  pinta(`<h1>${esc(E.perfil.avatar || "👤")} Mi perfil</h1><div class="card"><h2 style="margin:0">${esc(E.perfil.apodo || "")}</h2><p class="muted">${esc(E.perfil.nombre)} · Grado ${esc(E.perfil.grado)} · Grupo ${esc(E.perfil.grupo)}${E.perfil.codigo ? " · Código " + esc(E.perfil.codigo) : ""}</p>
  <button class="btn sec peq" onclick="editarPerfil()">✏️ Editar perfil</button></div>
  <div class="card"><h3>☁️ Mi progreso llega solo a mi profe</h3><p class="muted">${E.cola.length ? `Pendientes por enviar: ${E.cola.length} (se envían solos cuando hay internet).` : "✅ Todo enviado."}${ult ? ` Último envío: ${new Date(ult).toLocaleString("es-CO")}` : ""}</p>
  <button class="btn peq" onclick="enviar().then(()=>{toast('☁️ Sincronizado');render()})">Enviar ahora</button></div>
  <div class="card"><h3>🔊 Sonido</h3><div class="fila"><button class="btn peq ${E.ajustes.sfx ? "" : "sec"}" onclick="alternar('sfx');render()">Efectos: ${E.ajustes.sfx ? "sí" : "no"}</button><button class="btn peq ${E.ajustes.musica ? "" : "sec"}" onclick="alternar('musica');render()">Música: ${E.ajustes.musica ? "sí" : "no"}</button></div></div>
  <div class="card"><h3>📲 Instalar en tu teléfono</h3><p class="muted">En Chrome: menú ⋮ → <b>Instalar aplicación</b>. Funciona sin internet.</p>${instalable ? `<button class="btn peq" onclick="instalar()">Instalar ARJÉ</button>` : ""}</div>
  <div class="card"><p class="muted">ARJÉ v${esc(ARJE_CONFIG.VERSION)} · <a href="#/fuentes">Fuentes</a> · <a href="#/diario">Diario</a> · <a href="#/master">Panel del profe</a></p></div>`);
}
function editarPerfil() { pinta(vistaRegistro(true)); armarAvatares(); }
function descargar(blob, nombre) { const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = nombre; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500); }

let instalable = null;
window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); instalable = e; });
function instalar() { if (!instalable) return; instalable.prompt(); instalable.userChoice.finally(() => { instalable = null; render(); }); }
if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => { });

/* ========================== PANEL DEL PROFE =========================== */
let M = { datos: null, filtroGrado: "", filtroGrupo: "", busca: "", orden: "grupo" };
const claveProfe = () => sessionStorage.getItem("arje_clave") || localStorage.getItem("arje_clave") || "";
function vistaMaster() {
  if (!claveProfe()) {
    pinta(`<button class="btn peq sec" onclick="ir('#/')">← Salir</button><h1>🔑 Panel del profe</h1><div class="card"><p>Escriba la <b>clave del profe</b>. Solo se pide una vez en este teléfono.</p>
    <label>Clave del profe</label><input id="mClave" type="password" autocomplete="current-password" onkeydown="if(event.key==='Enter')entrarProfe()">
    <label style="display:flex;gap:8px;align-items:center;font-weight:600"><input type="checkbox" id="mRec" checked style="width:auto"> Recordarme en este teléfono</label>
    <button class="btn rosa full" style="margin-top:12px" onclick="entrarProfe()">Entrar</button></div>`);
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
  pinta(`<div class="fila" style="justify-content:space-between"><h1>🔑 Panel del profe</h1><button class="btn peq sec" onclick="ir('#/')">Salir</button></div><div class="card muted" style="text-align:center">Trayendo los datos de su hoja de Google… ⏳<br>Con muchos estudiantes puede tardar unos segundos.</div>`);
  try {
    const j = await (await fetch(`${urlRegistro()}?clave=${encodeURIComponent(claveProfe())}`)).json();
    if (!j.ok) { localStorage.removeItem("arje_clave"); sessionStorage.removeItem("arje_clave"); toast("La clave ya no sirve"); return vistaMaster(); }
    M.datos = j; dibujarPanel();
  } catch { pinta(`<h1>🔑 Panel del profe</h1><div class="card">📡 No se pudo conectar con su hoja. Revise el internet. <button class="btn peq" onclick="panelMaster()">Reintentar</button></div>`); }
}
function lista() {
  const b = M.busca.toLowerCase();
  const L = (M.datos?.estudiantes || []).filter(s => (!M.filtroGrado || s.grado === M.filtroGrado) && (!M.filtroGrupo || s.grupo === M.filtroGrupo) && (!b || `${s.nombre} ${s.apodo} ${s.codigo}`.toLowerCase().includes(b)));
  const o = { grupo: (a, c) => (a.grupo + a.nombre).localeCompare(c.grupo + c.nombre), xp: (a, c) => c.xp - a.xp, aciertos: (a, c) => (a.resp ? a.ok / a.resp : 0) - (c.resp ? c.ok / c.resp : 0), ultimo: (a, c) => String(c.ultimo).localeCompare(String(a.ultimo)) };
  return L.sort(o[M.orden]);
}
function dibujarPanel() {
  const D = M.datos, T = D.estudiantes, R = lista();
  const grupos = [...new Set(T.map(s => s.grupo))].sort(), grados = [...new Set(T.map(s => s.grado))].sort();
  const prom = R.length ? Math.round(R.reduce((s, r) => s + (r.resp ? r.ok / r.resp : 0), 0) / R.length * 100) : 0;
  const activos7 = R.filter(s => Date.now() - new Date(s.ultimo) < 7 * 864e5).length;
  const porF = FILOSOFOS.map(f => { const x = D.filosofos[f.id]; return { f, n: x?.n || 0, pct: x?.n ? Math.round(x.ok / x.n * 100) : null }; });
  const fecha = (d) => d ? new Date(d).toLocaleString("es-CO", { dateStyle: "short", timeStyle: "short" }) : "";
  pinta(`<div class="fila" style="justify-content:space-between"><h1>🔑 Panel del profe</h1><button class="btn peq sec" onclick="ir('#/')">Salir</button></div>
  <div class="fila"><button class="btn peq" onclick="panelMaster()">🔄 Actualizar</button><button class="btn peq cian" onclick="exportarCSV()">📊 Descargar para Excel</button>${ARJE_CONFIG.URL_HOJA ? `<a class="btn peq sec" href="${ARJE_CONFIG.URL_HOJA}" target="_blank" rel="noopener">📄 Abrir mi hoja de Google</a>` : ""}</div>
  <p class="muted">Actualizado: ${fecha(D.actualizado)} · ${D.total} registros en total</p>
  <div class="kpis"><div class="kpi"><b>${R.length}</b>estudiantes</div><div class="kpi"><b>${activos7}</b>activos (7 días)</div><div class="kpi"><b>${prom}%</b>aciertos promedio</div><div class="kpi"><b>${R.reduce((s, r) => s + r.refl, 0)}</b>reflexiones</div></div>
  <div class="card"><div class="grid2"><div><label>Grado</label><select onchange="M.filtroGrado=this.value;dibujarPanel()"><option value="">Todos</option>${grados.map(g => `<option ${g === M.filtroGrado ? "selected" : ""}>${esc(g)}</option>`).join("")}</select></div>
  <div><label>Grupo</label><select onchange="M.filtroGrupo=this.value;dibujarPanel()"><option value="">Todos</option>${grupos.map(g => `<option ${g === M.filtroGrupo ? "selected" : ""}>${esc(g)}</option>`).join("")}</select></div></div>
  <div class="grid2"><div><label>Buscar</label><input id="mBusca" value="${esc(M.busca)}" placeholder="Nombre, apodo o código" oninput="M.busca=this.value;clearTimeout(window._mb);window._mb=setTimeout(()=>{dibujarPanel();const i=document.getElementById('mBusca');i.focus();i.setSelectionRange(i.value.length,i.value.length)},350)"></div>
  <div><label>Ordenar por</label><select onchange="M.orden=this.value;dibujarPanel()">${[["grupo", "Grupo y nombre"], ["xp", "Más XP"], ["aciertos", "Menos aciertos"], ["ultimo", "Último ingreso"]].map(([k, n]) => `<option value="${k}" ${M.orden === k ? "selected" : ""}>${n}</option>`).join("")}</select></div></div></div>
  <div class="card"><h2>Estudiantes (${R.length})</h2><p class="muted">Toque un estudiante para ver su trazabilidad completa.</p><div class="scroll-x"><table class="tabla"><tr><th>Estudiante</th><th>Grupo</th><th>XP</th><th>Estac.</th><th>Aciertos</th><th>Refl.</th><th>Min</th><th>Último</th></tr>
  ${R.map(r => `<tr class="click" onclick="verEstudiante('${esc(r.id)}')"><td><b>${esc(r.nombre)}</b><div class="muted">${esc(r.apodo)}</div></td><td>${esc(r.grupo)}</td><td class="n">${esc(r.xp)}</td><td class="n">${r.estaciones.length}/${ESTACIONES.length}</td><td class="n" style="color:${!r.resp ? "inherit" : r.ok / r.resp < .6 ? "var(--mal)" : "var(--ok)"}">${r.resp ? Math.round(r.ok / r.resp * 100) + "%" : "—"}</td><td class="n">${esc(r.refl)}</td><td class="n">${esc(r.minutos)}</td><td class="muted">${fecha(r.ultimo)}</td></tr>`).join("") || `<tr><td colspan="8" class="muted">Aún no hay datos. Cuando los estudiantes usen la app, aparecerán aquí solos.</td></tr>`}</table></div></div>
  <div class="card"><h2>Aciertos por filósofo</h2><p class="muted">Rojo: menos de 60 % · Amarillo: 60 a 79 % · Verde: 80 % o más.</p><div class="barras">${porF.map(x => `<div class="b"><span>${x.f.emoji} ${esc(corto(x.f))}</span><div class="t"><i style="width:${x.pct ?? 0}%;background:${x.pct === null ? "transparent" : x.pct < 60 ? "var(--mal)" : x.pct < 80 ? "var(--amarillo)" : "var(--ok)"}"></i></div><span>${x.pct === null ? "—" : x.pct + "%"}</span></div>`).join("")}</div></div>
  ${D.preguntas.length ? `<div class="card"><h2>Preguntas más difíciles</h2>${D.preguntas.map(p => `<div style="margin:10px 0"><b style="color:var(--mal)">${Math.round(p.mal / p.n * 100)}% de error</b> <span class="muted">(${esc(p.n)} respuestas · ${esc(F(p.item) ? corto(F(p.item)) : p.item)})</span><div>${esc(p.p)}</div></div>`).join("")}</div>` : ""}
  <p class="muted" style="text-align:center"><a href="#" onclick="localStorage.removeItem('arje_clave');sessionStorage.removeItem('arje_clave');ir('#/');return false">Cerrar sesión del profe en este teléfono</a></p>`);
}
async function verEstudiante(id) {
  const r = M.datos.estudiantes.find(s => s.id === id); if (!r) return;
  pinta(`<button class="btn peq sec" onclick="dibujarPanel()">← Panel</button><h1>${esc(r.nombre)}</h1><p class="muted">Apodo: ${esc(r.apodo)} · Grado ${esc(r.grado)} · Grupo ${esc(r.grupo)}${r.codigo ? " · Código " + esc(r.codigo) : ""} · ${esc(r.nivel)}</p>
  <div class="kpis"><div class="kpi"><b>${esc(r.xp)}</b>XP</div><div class="kpi"><b>${r.estaciones.length}/${ESTACIONES.length}</b>estaciones</div><div class="kpi"><b>${r.resp ? Math.round(r.ok / r.resp * 100) : 0}%</b>aciertos (${r.ok}/${r.resp})</div><div class="kpi"><b>${esc(r.minutos)}</b>minutos</div></div>
  <div class="card"><h3>Estaciones superadas</h3><p>${FILOSOFOS.map(f => `<span class="chip" style="margin:2px;${r.estaciones.includes(f.id) ? "" : "opacity:.3"}">${f.emoji} ${esc(corto(f))}</span>`).join("")}</p>
  <h3>Insignias</h3><p>${INSIGNIAS.filter(b => r.insignias.includes(b.id)).map(b => `${b.emoji} ${esc(b.nombre)}`).join(" · ") || "—"}</p></div><div id="det"><div class="card muted" style="text-align:center">Cargando su historial… ⏳</div></div>`);
  window.scrollTo(0, 0);
  try {
    const j = await (await fetch(`${urlRegistro()}?accion=estudiante&id=${encodeURIComponent(id)}&clave=${encodeURIComponent(claveProfe())}`)).json();
    const ev = (j.eventos || []).sort((a, b) => String(b.fecha).localeCompare(String(a.fecha)));
    const et = { registro: "📝 Registro", chat: "💬 Chat", ficha: "📸 Historias", fragmentos: "📜 Frases", respuesta: "❓ Respuesta", reto: "⚔️ Reto", juego: "🎲 Juego", reflexion: "🖋️ Reflexión", insignia: "🏅 Insignia", nivel: "⬆️ Nivel", tiempo: "⏱️ Tiempo", ingreso: "🔥 Ingreso", mapa: "🗺️ Mapa", perfil: "✏️ Perfil" };
    const z = $("#det"); if (!z) return;
    z.innerHTML = `<div class="card"><h3>🖋️ Reflexiones</h3>${ev.filter(e => e.tipo === "reflexion").map(e => `<div style="margin:10px 0;border-left:3px solid var(--amarillo);padding-left:10px"><span class="muted">${new Date(e.fecha).toLocaleString("es-CO")} · ${esc(F(e.item)?.nombre || e.item)}</span><p>${esc(e.detalle)}</p></div>`).join("") || `<p class="muted">Sin reflexiones.</p>`}</div>
    <div class="card"><h3>🧾 Trazabilidad (últimos ${ev.length} registros)</h3><div class="scroll-x"><table class="tabla"><tr><th>Fecha</th><th>Acción</th><th>Detalle</th><th></th></tr>
    ${ev.map(e => `<tr><td class="muted">${new Date(e.fecha).toLocaleString("es-CO", { dateStyle: "short", timeStyle: "short" })}</td><td>${et[e.tipo] || esc(e.tipo)}</td><td>${esc(F(e.item)?.nombre || e.item)}${e.detalle && e.tipo !== "reflexion" ? `<div class="muted">${esc(String(e.detalle).slice(0, 140))}</div>` : ""}</td><td>${String(e.correcto) === "1" ? "✅" : String(e.correcto) === "0" ? "❌" : ""}</td></tr>`).join("")}</table></div></div>`;
  } catch { const z = $("#det"); if (z) z.innerHTML = `<div class="card muted">No se pudo cargar el historial.</div>`; }
}
function csv(filas) { return "﻿" + filas.map(f => f.map(v => `"${String(v ?? "").replace(/"/g, '""')}"`).join(";")).join("\r\n"); }
function exportarCSV() {
  const filas = [["Estudiante", "Apodo", "Grado", "Grupo", "Código", "XP", "Nivel", "Estaciones superadas", "Respuestas", "Aciertos", "% aciertos", "Reflexiones", "Minutos", "Primer ingreso", "Último ingreso"]];
  lista().forEach(r => filas.push([r.nombre, r.apodo, r.grado, r.grupo, r.codigo, r.xp, r.nivel, r.estaciones.length, r.resp, r.ok, r.resp ? Math.round(r.ok / r.resp * 100) : "", r.refl, r.minutos, r.primero, r.ultimo]));
  descargar(new Blob([csv(filas)], { type: "text/csv;charset=utf-8" }), `ARJE_notas_${hoy()}.csv`);
}

/* -------------------------------- inicio ------------------------------ */
render();
enviar();
