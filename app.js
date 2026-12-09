/* ARJÉ · Aplicación de aprendizaje gamificado sobre los presocráticos
   Todo funciona sin conexión. El progreso se guarda en el teléfono y, si el
   docente configuró su hoja de Google, se envía allí automáticamente. */
"use strict";

/* ----------------------------- utilidades ----------------------------- */
const $ = (s, el = document) => el.querySelector(s);
const esc = (t) => String(t ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const uuid = () => (crypto.randomUUID ? crypto.randomUUID() : "id-" + Date.now().toString(36) + Math.random().toString(36).slice(2));
const barajar = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const hoy = () => new Date().toLocaleDateString("en-CA");
const F = (id) => FILOSOFOS.find(f => f.id === id);
const color = (f) => ESCUELAS[f.escuela].color;
const ESTACIONES = FILOSOFOS.map(f => f.id);
const CAPITULO = { tales: ["11"], anaximandro: ["12"], anaximenes: ["13"], pitagoras: ["44", "58"], jenofanes: ["21"], heraclito: ["22"], parmenides: ["28"], zenon: ["29"], meliso: ["30"], empedocles: ["31"], anaxagoras: ["59"], leucipo: ["67"], democrito: ["68"] };

/* ------------------------------- estado ------------------------------- */
const CLAVE = "arje_estado_v1";
const estadoInicial = () => ({ perfil: null, xp: 0, estaciones: {}, insignias: {}, reflexiones: [], juegos: {}, cola: [], log: [], tiempo: 0, racha: { ultimo: "", dias: 0 } });
let E = (() => { try { return Object.assign(estadoInicial(), JSON.parse(localStorage.getItem(CLAVE)) || {}); } catch { return estadoInicial(); } })();
const guardar = () => localStorage.setItem(CLAVE, JSON.stringify(E));
const est = (id) => (E.estaciones[id] ||= { ficha: false, frag: false, quiz: 0, aciertos: 0, intentos: 0, hecha: false });

function urlRegistro() { return localStorage.getItem("arje_url") || (window.ARJE_CONFIG && ARJE_CONFIG.URL_REGISTRO) || ""; }

/* Enlace de invitación del docente: ?clase=<url en base64> */
(function leerInvitacion() {
  const p = new URLSearchParams(location.search).get("clase");
  if (!p) return;
  try {
    const u = decodeURIComponent(escape(atob(p)));
    if (/^https:\/\/script\.google(usercontent)?\.com\//.test(u)) { localStorage.setItem("arje_url", u); setTimeout(() => toast("✅ Conectado con la clase de tu profe"), 600); }
  } catch { }
  history.replaceState(null, "", location.pathname + location.hash);
})();

/* ------------------------- nivel, XP e insignias ------------------------ */
function nivel(xp = E.xp) { let n = 0; NIVELES.forEach((l, i) => { if (xp >= l.xp) n = i; }); return n; }
function sumarXP(n, motivo) {
  if (n <= 0) return;
  const antes = nivel();
  E.xp += n; guardar(); pintarBarra();
  toast(`+${n} XP · ${motivo}`);
  if (nivel() > antes) { setTimeout(() => { toast(`🎉 ¡Nuevo nivel: ${NIVELES[nivel()].nombre}!`); confeti(); }, 1300); registrar("nivel", NIVELES[nivel()].nombre, "", null, nivel()); }
}
function darInsignia(id) {
  if (E.insignias[id]) return;
  const b = INSIGNIAS.find(x => x.id === id); if (!b) return;
  E.insignias[id] = new Date().toISOString(); guardar();
  setTimeout(() => { toast(`${b.emoji} Insignia: ${b.nombre}`); confeti(); vibrar([40, 60, 40]); }, 700);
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

/* ------------------------- registro y envío ---------------------------- */
function registrar(tipo, item, detalle = "", correcto = null, puntaje = null) {
  if (!E.perfil) return;
  const ev = {
    id: uuid(), fecha: new Date().toISOString(), estudianteId: E.perfil.id, nombre: E.perfil.nombre,
    grado: E.perfil.grado, grupo: E.perfil.grupo, codigo: E.perfil.codigo || "", tipo, item, detalle: String(detalle).slice(0, 2000),
    correcto: correcto === null ? "" : (correcto ? 1 : 0), puntaje: puntaje === null ? "" : puntaje, xpTotal: E.xp, nivel: NIVELES[nivel()].nombre
  };
  E.cola.push(ev); E.log.push(ev);
  if (E.log.length > 3000) E.log = E.log.slice(-3000);
  guardar(); programarEnvio();
}
let envioTimer = null, enviando = false;
function programarEnvio() { clearTimeout(envioTimer); envioTimer = setTimeout(enviar, 2500); }
async function enviar() {
  const url = urlRegistro();
  if (!url || enviando || !E.cola.length || !navigator.onLine) return;
  enviando = true;
  const lote = E.cola.slice(0, 100);
  try {
    await fetch(url, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ eventos: lote }) });
    const ids = new Set(lote.map(e => e.id));
    E.cola = E.cola.filter(e => !ids.has(e.id));
    localStorage.setItem("arje_ultimo_envio", new Date().toISOString());
    guardar();
  } catch (e) { /* sin conexión: se reintenta luego */ }
  enviando = false;
  if (E.cola.length) programarEnvio();
}
window.addEventListener("online", enviar);
setInterval(enviar, 30000);

/* tiempo de uso */
let marca = Date.now();
function cerrarTiempo() {
  const s = Math.round((Date.now() - marca) / 1000); marca = Date.now();
  if (s > 5 && s < 3600 && E.perfil) { E.tiempo += s; guardar(); registrar("tiempo", "sesion", "segundos activos", null, s); enviar(); }
}
document.addEventListener("visibilitychange", () => { if (document.hidden) cerrarTiempo(); else marca = Date.now(); });

function racha() {
  const d = hoy(); if (E.racha.ultimo === d) return;
  const ayer = new Date(Date.now() - 864e5).toLocaleDateString("en-CA");
  E.racha.dias = E.racha.ultimo === ayer ? E.racha.dias + 1 : 1; E.racha.ultimo = d; guardar();
  registrar("ingreso", "app", `racha ${E.racha.dias} días`, null, E.racha.dias);
}

/* ------------------------------ efectos ------------------------------- */
function toast(t) { const el = $("#toast"); el.textContent = t; el.classList.add("ver"); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove("ver"), 2200); }
function vibrar(p) { try { navigator.vibrate && navigator.vibrate(p); } catch { } }
let audio;
function sonido(ok) {
  try {
    audio ||= new (window.AudioContext || window.webkitAudioContext)();
    const o = audio.createOscillator(), g = audio.createGain();
    o.type = "sine"; o.frequency.value = ok ? 660 : 200; g.gain.value = .08;
    o.connect(g); g.connect(audio.destination); o.start();
    if (ok) o.frequency.setValueAtTime(880, audio.currentTime + .09);
    g.gain.exponentialRampToValueAtTime(.0001, audio.currentTime + .25); o.stop(audio.currentTime + .26);
  } catch { }
}
function confeti() {
  const c = $("#confeti"), x = c.getContext("2d"); c.width = innerWidth; c.height = innerHeight;
  const cols = ["#e9c46a", "#d1603d", "#4fbf7f", "#7b5ea7", "#2f8f9d", "#fff"];
  let p = Array.from({ length: 120 }, () => ({ x: innerWidth / 2, y: innerHeight / 3, vx: (Math.random() - .5) * 12, vy: Math.random() * -10 - 3, s: Math.random() * 6 + 3, c: cols[Math.floor(Math.random() * cols.length)], r: Math.random() * 6 }));
  let t = 0;
  (function paso() {
    x.clearRect(0, 0, c.width, c.height);
    p.forEach(q => { q.x += q.vx; q.y += q.vy; q.vy += .3; q.r += .2; x.save(); x.translate(q.x, q.y); x.rotate(q.r); x.fillStyle = q.c; x.fillRect(-q.s / 2, -q.s / 2, q.s, q.s * .6); x.restore(); });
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
  $("#barraXP").innerHTML = E.perfil ? `<span>Nv ${n + 1} · ${E.xp} XP</span><div class="xpbar"><i style="width:${pct}%"></i></div>` : "";
}
function render() {
  speechSynthesis?.cancel?.();
  const partes = (location.hash || "#/").slice(2).split("/");
  const r = partes[0] || "";
  document.querySelectorAll(".tabbar button").forEach(b => b.classList.toggle("activo", b.dataset.r === "#/" + r || (r === "" && b.dataset.r === "#/")));
  $("#tabbar").style.display = r === "master" ? "none" : "";
  pintarBarra();
  const app = $("#app");
  if (!E.perfil && r !== "master") { app.innerHTML = vistaRegistro(); return; }
  const vistas = { "": vistaInicio, ruta: vistaRuta, f: () => vistaFilosofo(partes[1], partes[2] || "ficha"), juegos: vistaJuegos, j: () => vistaJuego(partes[1]), logros: vistaLogros, perfil: vistaPerfil, mapa: vistaMapa, diario: vistaDiario, fuentes: vistaFuentes, certificado: vistaCertificado, master: vistaMaster };
  (vistas[r] || vistaInicio)(app);
  if (typeof app.innerHTML === "string" && !app._custom) { }
  window.scrollTo(0, 0);
}
function pinta(html) { $("#app").innerHTML = html; }

/* ------------------------------ registro ------------------------------ */
function vistaRegistro() {
  return `<div class="hero"><div class="big">🏛️</div><h1>Bienvenido a ARJÉ</h1>
  <p>Viaja a la antigua Grecia y descubre a los primeros filósofos: los que se atrevieron a preguntar <em>¿de qué está hecho todo?</em></p></div>
  <div class="card"><h2>Tu pasaporte de filósofo</h2>
  <form onsubmit="crearPerfil(event)">
  <label>Nombres y apellidos</label><input id="rNombre" required minlength="3" maxlength="80" autocomplete="name" placeholder="Ej.: Ana María Pérez">
  <div class="grid2"><div><label>Grado</label><select id="rGrado" required><option value="">Elige</option><option>10</option><option>11</option><option>Otro</option></select></div>
  <div><label>Grupo / curso</label><input id="rGrupo" maxlength="10" placeholder="Ej.: 10A" required></div></div>
  <label>Código o documento (opcional)</label><input id="rCodigo" maxlength="20" placeholder="Lo indica tu docente">
  <p class="muted">Tu progreso se guarda en este teléfono. Con un botón se lo envías a tu profe por WhatsApp. Solo se guardan tu nombre, grado, grupo y lo que hagas en la app.</p>
  <button class="btn full">Comenzar la aventura ➜</button></form></div>
  <p class="muted" style="text-align:center"><a href="#/master">Soy docente: panel del profe</a></p>`;
}
function crearPerfil(ev) {
  ev.preventDefault();
  E.perfil = { id: uuid(), nombre: $("#rNombre").value.trim(), grado: $("#rGrado").value, grupo: $("#rGrupo").value.trim().toUpperCase(), codigo: $("#rCodigo").value.trim(), creado: new Date().toISOString() };
  guardar(); registrar("registro", "perfil", "Nuevo estudiante"); racha(); confeti(); ir("#/");
}

/* ------------------------------- inicio ------------------------------- */
function siguienteEstacion() { return ESTACIONES.find(id => !E.estaciones[id]?.hecha); }
function vistaInicio() {
  racha();
  const sig = siguienteEstacion(), f = sig ? F(sig) : null;
  const hechas = ESTACIONES.filter(id => E.estaciones[id]?.hecha).length;
  const todos = FILOSOFOS.filter(x => x.id !== "intro").flatMap(x => x.fragmentos.map(fr => ({ ...fr, quien: x.nombre })));
  const idx = Math.floor(Date.now() / 864e5) % todos.length, fd = todos[idx];
  pinta(`<div class="hero"><p>Χαῖρε, <b>${esc(E.perfil.nombre.split(" ")[0])}</b> · 🔥 racha de ${E.racha.dias} día(s)</p>
  <h1>${esc(NIVELES[nivel()].nombre)}</h1><p>${hechas} de ${ESTACIONES.length} estaciones completadas</p></div>
  ${f ? `<div class="card click" onclick="ir('#/f/${f.id}')" style="border-left:6px solid ${color(f)}"><span class="chip">Continúa tu ruta</span>
  <div class="fila" style="margin-top:8px"><span style="font-size:2.4rem">${f.emoji}</span><div><h3 style="margin:0">${esc(f.nombre)}</h3><div class="muted">${esc(f.arje)}</div></div></div></div>`
      : `<div class="card click" onclick="ir('#/j/oraculo')"><span class="chip">¡Ruta completa!</span><h3>Presenta el Examen del Oráculo 🏺</h3></div>`}
  <div class="card click" onclick="exportarProgreso()" style="border:2px solid var(--oro)"><div class="fila"><span style="font-size:2.2rem">📤</span><div style="flex:1"><h3 style="margin:0">Enviar mi progreso a mi profe</h3><div class="muted">Toca aquí y elige WhatsApp o Gmail. Envíalo al final de cada clase.</div></div></div></div>
  <div class="card oraculo"><span class="chip">Fragmento del día</span><q>${esc(fd.texto)}</q><div class="muted" style="color:#e8d6a8">— ${esc(fd.quien)} · ${esc(fd.dk)}</div>
  <div class="fila" style="margin-top:8px"><button class="btn peq sec" onclick='leer(${JSON.stringify(fd.texto)})'>🔊 Escuchar</button></div></div>
  <div class="grid2">
   <div class="card click" onclick="ir('#/ruta')"><div style="font-size:2rem">🧭</div><h3>Ruta del Logos</h3><div class="muted">14 estaciones</div></div>
   <div class="card click" onclick="ir('#/juegos')"><div style="font-size:2rem">🎲</div><h3>Juegos</h3><div class="muted">Retos y duelos</div></div>
   <div class="card click" onclick="ir('#/mapa')"><div style="font-size:2rem">🗺️</div><h3>Mapa griego</h3><div class="muted">¿Dónde vivían?</div></div>
   <div class="card click" onclick="ir('#/diario')"><div style="font-size:2rem">🖋️</div><h3>Diario</h3><div class="muted">${E.reflexiones.length} reflexiones</div></div>
  </div>
  <p class="muted" style="text-align:center;margin-top:20px"><a href="#/fuentes">📚 Fuentes académicas de esta app</a></p>`);
}

/* -------------------------------- ruta -------------------------------- */
function estrellas(pct) { const n = pct >= 90 ? 3 : pct >= 75 ? 2 : pct >= 60 ? 1 : 0; return "★".repeat(n) + "☆".repeat(3 - n); }
function vistaRuta() {
  let html = `<h1>Ruta del Logos</h1><p class="muted">Recorre las estaciones en orden histórico. Cada una tiene Ficha, Fragmentos y un Reto. Superas la estación con 60 % o más en el reto.</p>`;
  let esc_ = "";
  FILOSOFOS.forEach((f, i) => {
    if (f.escuela !== esc_) { if (esc_) html += `</div>`; esc_ = f.escuela; html += `<div class="escuela-titulo" style="color:${ESCUELAS[f.escuela].color}">${ESCUELAS[f.escuela].nombre}</div><div class="ruta">`; }
    const s = E.estaciones[f.id] || {};
    html += `<div class="card click estacion ${s.hecha ? "hecha" : ""}" onclick="ir('#/f/${f.id}')"><div class="nodo">${s.hecha ? "✓" : i}</div>
    <div class="ico">${f.emoji}</div><div style="flex:1"><h3 style="margin:0">${esc(f.nombre)}</h3><div class="muted">${esc(f.arje)}</div></div>
    <div class="estrellitas">${s.intentos ? estrellas(s.quiz) : ""}</div></div>`;
  });
  pinta(html + `</div>`);
}

/* ------------------------------ filósofo ------------------------------ */
function vistaFilosofo(id, tab) {
  const f = F(id); if (!f) return ir("#/ruta");
  const s = est(id);
  if (tab === "ficha" && !s.ficha) { s.ficha = true; guardar(); registrar("ficha", id, "Leyó la ficha"); sumarXP(10, "Ficha leída"); }
  if (tab === "fragmentos" && !s.frag) { s.frag = true; guardar(); registrar("fragmentos", id, "Leyó los fragmentos"); sumarXP(10, "Fragmentos leídos"); }
  const c = color(f);
  let cuerpo = "";
  if (tab === "ficha") {
    cuerpo = `<div class="card"><div class="fila"><span class="chip">${esc(f.fechas)}</span>${f.ciudad ? `<span class="chip">📍 ${esc(f.ciudad)}</span>` : ""}</div>
    ${f.bio.map(p => `<p>${esc(p)}</p>`).join("")}<button class="btn peq sec" onclick='leer(${JSON.stringify(f.bio.join(" "))})'>🔊 Escuchar</button></div>
    <div class="card"><h2>Ideas clave</h2><ul class="ideas">${f.ideas.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>
    <div class="card oraculo"><span class="chip">¿Sabías que…?</span><p>${esc(f.curiosidad)}</p></div>
    <button class="btn full" onclick="ir('#/f/${id}/fragmentos')">Leer los fragmentos 📜</button>`;
  } else if (tab === "fragmentos") {
    cuerpo = `<p class="muted">Las fuentes se citan con la numeración Diels-Kranz (DK). <b>B</b> = palabras del filósofo; <b>A</b> = testimonio de otro autor. Traducción adaptada al español.</p>
    ${f.fragmentos.map(fr => `<div class="frag"><button class="oir" aria-label="Escuchar" onclick='leer(${JSON.stringify(fr.texto)})'>🔊</button><div class="dk">${esc(fr.dk)}</div><blockquote>«${esc(fr.texto)}»</blockquote>${fr.nota ? `<div class="nota">${esc(fr.nota)}</div>` : ""}</div>`).join("")}
    <button class="btn full" onclick="ir('#/f/${id}/reto')">¡Al reto! ⚔️</button>`;
  } else {
    cuerpo = `<div id="zonaQuiz"></div>`;
  }
  pinta(`<div class="portada" style="background:linear-gradient(135deg,${c},${c}99)"><div class="ico">${f.emoji}</div><h1 style="margin:.1em 0">${esc(f.nombre)}</h1><div class="gr">${esc(f.griego)}</div><div style="margin-top:6px;font-weight:600">${esc(f.arje)}</div></div>
  <div class="tabs"><button class="${tab === "ficha" ? "activo" : ""}" onclick="ir('#/f/${id}')">Ficha</button><button class="${tab === "fragmentos" ? "activo" : ""}" onclick="ir('#/f/${id}/fragmentos')">Fragmentos</button><button class="${tab === "reto" ? "activo" : ""}" onclick="ir('#/f/${id}/reto')">Reto ${s.intentos ? estrellas(s.quiz) : ""}</button></div>${cuerpo}`);
  if (tab === "reto") quiz($("#zonaQuiz"), f.quiz, { titulo: `Reto: ${f.nombre}`, item: id, alTerminar: (ac, tot) => terminarEstacion(f, ac, tot) });
}
function terminarEstacion(f, ac, tot) {
  const s = est(f.id), pct = Math.round(ac / tot * 100);
  const mejora = Math.max(0, ac - s.aciertos);
  s.intentos++; s.quiz = Math.max(s.quiz, pct); s.aciertos = Math.max(s.aciertos, ac);
  const primera = !s.hecha && pct >= 60; if (primera) s.hecha = true; guardar();
  registrar("reto", f.id, `Reto ${f.nombre}: ${ac}/${tot}`, pct >= 60, pct);
  sumarXP(mejora * 10 + (primera ? 30 : 0), primera ? "¡Estación superada!" : "Reto");
  revisarInsignias();
  const sig = ESTACIONES[ESTACIONES.indexOf(f.id) + 1];
  return `<div class="card" style="text-align:center"><div style="font-size:3rem">${pct >= 60 ? "🏅" : "🔁"}</div><h2>${ac} de ${tot} (${pct} %)</h2><div class="estrellitas" style="font-size:1.6rem">${estrellas(pct)}</div>
  <p>${pct >= 60 ? "¡Superaste la estación!" : "Necesitas 60 % para superar la estación. Repasa los fragmentos y vuelve a intentarlo."}</p></div>
  <div class="card"><h3>🖋️ Para tu diario</h3><p>${esc(f.reflexion)}</p><textarea id="refl" rows="4" placeholder="Escribe tu reflexión (mínimo 20 caracteres)…"></textarea>
  <button class="btn full" style="margin-top:8px" onclick="guardarReflexion('${f.id}')">Guardar reflexión (+15 XP)</button></div>
  <button class="btn full sec" style="margin-bottom:10px" onclick="exportarProgreso()">📤 Enviar mi progreso a mi profe</button>
  <div class="fila"><button class="btn sec" onclick="ir('#/f/${f.id}/reto')">Repetir</button>${sig && pct >= 60 ? `<button class="btn" onclick="ir('#/f/${sig}')">Siguiente estación ➜</button>` : `<button class="btn" onclick="ir('#/f/${f.id}/fragmentos')">Repasar</button>`}</div>`;
}
function guardarReflexion(fid, campo = "#refl", pregunta) {
  const t = $(campo).value.trim();
  if (t.length < 20) return toast("Escribe un poco más (mínimo 20 caracteres)");
  const f = F(fid);
  E.reflexiones.push({ id: uuid(), fid, pregunta: pregunta || f?.reflexion || "", texto: t, fecha: new Date().toISOString() }); guardar();
  registrar("reflexion", fid, `${pregunta || f?.reflexion || ""} ⟶ ${t}`);
  sumarXP(15, "Reflexión guardada"); revisarInsignias();
  $(campo).closest(".card").innerHTML = `<h3>✅ Reflexión guardada en tu diario</h3><p class="muted">${esc(t)}</p>`;
}

/* --------------------------- motor de quiz ---------------------------- */
function quiz(zona, preguntas, { titulo, item, alTerminar, n }) {
  const ps = barajar(preguntas).slice(0, n || preguntas.length).map(q => {
    const ops = barajar(q.o.map((t, i) => ({ t, ok: i === q.r })));
    return { ...q, ops };
  });
  let i = 0, ac = 0;
  const paso = () => {
    if (i >= ps.length) { zona.innerHTML = alTerminar(ac, ps.length); return; }
    const q = ps[i];
    zona.innerHTML = `<div class="card"><div class="fila" style="justify-content:space-between"><span class="chip">${esc(titulo)}</span><span class="muted">${i + 1}/${ps.length}</span></div>
    <div class="progreso"><i style="width:${i / ps.length * 100}%"></i></div><div class="pregunta">${esc(q.p)}</div>
    ${q.ops.map((o, k) => `<button class="opcion" data-k="${k}">${esc(o.t)}</button>`).join("")}<div id="expl"></div></div>`;
    zona.querySelectorAll(".opcion").forEach(b => b.onclick = () => {
      const k = +b.dataset.k, ok = q.ops[k].ok;
      zona.querySelectorAll(".opcion").forEach((x, j) => { x.disabled = true; if (q.ops[j].ok) x.classList.add("ok"); });
      if (!ok) b.classList.add("mal"); else ac++;
      sonido(ok); vibrar(ok ? 30 : [80, 40, 80]);
      registrar("respuesta", item, q.p, ok);
      $("#expl", zona).innerHTML = `<div class="explica">${ok ? "✅ ¡Correcto! " : "❌ No exactamente. "}${esc(q.e || "")}</div><button class="btn full" style="margin-top:10px" id="sigQ">${i + 1 < ps.length ? "Siguiente" : "Ver resultado"} ➜</button>`;
      $("#sigQ", zona).onclick = () => { i++; paso(); };
    });
  };
  paso();
}

/* ------------------------------- juegos ------------------------------- */
const JUEGOS = [
  { id: "quien", e: "🔎", n: "¿Quién lo dijo?", d: "Lee un fragmento y descubre a su autor." },
  { id: "duelo", e: "⚔️", n: "Duelo: Heráclito vs. Parménides", d: "¿Todo cambia o nada cambia? Elige el bando." },
  { id: "memoria", e: "🧩", n: "Parejas del arjé", d: "Une cada filósofo con su principio." },
  { id: "cronos", e: "⏳", n: "Cronos", d: "Ordena a los filósofos en la línea del tiempo." },
  { id: "aquiles", e: "🐢", n: "Aquiles y la tortuga", d: "Vive la paradoja de Zenón paso a paso." },
  { id: "taller", e: "📜", n: "Taller del investigador", d: "Aprende a leer y verificar citas DK." },
  { id: "oraculo", e: "🏺", n: "Examen del Oráculo", d: "Prueba final: 15 preguntas. Con 80 % ganas tu certificado." }
];
function vistaJuegos() {
  pinta(`<h1>Juegos</h1><p class="muted">Gana XP e insignias. Solo suma XP cuando mejoras tu mejor marca.</p>` +
    JUEGOS.map(j => { const r = E.juegos[j.id]; return `<div class="card click" onclick="ir('#/j/${j.id}')"><div class="fila"><span style="font-size:2.2rem">${j.e}</span><div style="flex:1"><h3 style="margin:0">${j.n}</h3><div class="muted">${j.d}</div></div>${r ? `<span class="chip">Mejor: ${r.mejor}%</span>` : ""}</div></div>`; }).join("") +
    `<div class="card click" onclick="ir('#/mapa')"><div class="fila"><span style="font-size:2.2rem">🗺️</span><div><h3 style="margin:0">Mapa del mundo griego</h3><div class="muted">Explora las ciudades de los presocráticos.</div></div></div></div>`);
}
function resultadoJuego(id, pct, extra = "") {
  const r = E.juegos[id] ||= { mejor: 0, veces: 0 };
  const mejora = Math.max(0, pct - r.mejor); r.veces++; r.mejor = Math.max(r.mejor, pct); guardar();
  registrar("juego", id, `${JUEGOS.find(j => j.id === id)?.n || id}: ${pct}%`, null, pct);
  sumarXP(Math.round(mejora / 2), "Nueva mejor marca");
  return `<div class="card" style="text-align:center"><div style="font-size:3rem">${pct >= 80 ? "🏆" : pct >= 50 ? "👏" : "💪"}</div><h2>${pct} %</h2><p class="muted">Tu mejor marca: ${r.mejor} %</p>${extra}
  <div class="fila" style="justify-content:center"><button class="btn" onclick="ir('#/j/${id}')">Jugar otra vez</button><button class="btn sec" onclick="ir('#/juegos')">Juegos</button></div></div>`;
}
function vistaJuego(id) {
  const j = JUEGOS.find(x => x.id === id); if (!j) return ir("#/juegos");
  pinta(`<button class="btn peq sec no-print" onclick="ir('#/juegos')">← Juegos</button><h1>${j.e} ${j.n}</h1><div id="zona"></div>`);
  const z = $("#zona");
  ({ quien: jQuien, duelo: jDuelo, memoria: jMemoria, cronos: jCronos, aquiles: jAquiles, taller: jTaller, oraculo: jOraculo })[id](z);
}
function jQuien(z) {
  const pool = [];
  FILOSOFOS.forEach(f => (CAPITULO[f.id] || []).forEach(cap => f.fragmentos.forEach(fr => { if (fr.dk.startsWith(cap + " ")) pool.push({ fr, f }); })));
  const nombres = FILOSOFOS.filter(f => f.id !== "intro");
  const preguntas = barajar(pool).slice(0, 10).map(({ fr, f }) => {
    const otros = barajar(nombres.filter(x => x.id !== f.id)).slice(0, 3);
    return { p: `«${fr.texto}»`, o: [f.nombre, ...otros.map(x => x.nombre)], r: 0, e: `${fr.dk}.` };
  });
  quiz(z, preguntas, { titulo: "¿Quién lo dijo?", item: "quien", alTerminar: (ac, t) => { const pct = Math.round(ac / t * 100); if (ac >= 8) darInsignia("detective"); return resultadoJuego("quien", pct); } });
}
function jTaller(z) {
  quiz(z, TALLER, { titulo: "Taller DK", item: "taller", alTerminar: (ac, t) => { const pct = Math.round(ac / t * 100); if (pct >= 80) darInsignia("investigador"); return resultadoJuego("taller", pct); } });
}
function jOraculo(z) {
  const todas = FILOSOFOS.flatMap(f => f.quiz.map(q => ({ ...q, e: `${q.e} (${f.nombre})` })));
  z.innerHTML = `<div class="card"><p>La pitonisa de Delfos te hará <b>15 preguntas</b> al azar sobre toda la ruta. Si logras <b>80 %</b> o más, obtienes la insignia del Oráculo y tu <b>certificado</b>.</p><p class="muted">«Conócete a ti mismo» (inscripción del templo de Apolo en Delfos).</p><button class="btn full" id="emp">Consultar al Oráculo</button></div>`;
  $("#emp").onclick = () => quiz(z, todas, {
    titulo: "Oráculo", item: "oraculo", n: 15, alTerminar: (ac, t) => {
      const pct = Math.round(ac / t * 100);
      if (pct >= 80) { const primera = !E.insignias.oraculo; darInsignia("oraculo"); E.certificado = { pct, fecha: new Date().toISOString() }; guardar(); if (primera) sumarXP(100, "¡El Oráculo te ha elegido!"); }
      return resultadoJuego("oraculo", pct, pct >= 80 ? `<p><a class="btn" href="#/certificado">Ver mi certificado 📜</a></p>` : `<p>Necesitas 80 %. ¡Repasa la ruta y vuelve!</p>`);
    }
  });
}
function jDuelo(z) {
  const ps = barajar(DUELO).slice(0, 10); let i = 0, ac = 0;
  const paso = () => {
    if (i >= ps.length) { const pct = ac * 10; if (pct >= 90) darInsignia("duelista"); z.innerHTML = resultadoJuego("duelo", pct, `<p class="muted">Heráclito y Parménides representan dos grandes respuestas al problema del cambio. ¡Toda la filosofía posterior intentó conciliarlas!</p>`); return; }
    z.innerHTML = `<div class="progreso"><i style="width:${i * 10}%"></i></div><p class="muted">${i + 1}/10 · ¿Quién diría esto?</p><div class="duelo-carta" id="dc">«${esc(ps[i].t)}»</div>
    <div class="duelo-btns"><button class="btn" style="background:#d1495b;color:#fff" data-l="heraclito">🔥<br>Heráclito</button><button class="btn" style="background:#3d5a80;color:#fff" data-l="parmenides">⚪<br>Parménides</button></div><div id="fb"></div>`;
    z.querySelectorAll("[data-l]").forEach(b => b.onclick = () => {
      const ok = b.dataset.l === ps[i].lado; if (ok) ac++; sonido(ok); vibrar(ok ? 30 : [80, 40, 80]);
      registrar("respuesta", "duelo", ps[i].t, ok);
      z.querySelectorAll("[data-l]").forEach(x => x.disabled = true);
      $("#dc").style.transform = `translateX(${b.dataset.l === "heraclito" ? -30 : 30}px) rotate(${b.dataset.l === "heraclito" ? -4 : 4}deg)`;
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
    el.classList.add("vista"); abiertas.push(el);
    if (abiertas.length === 2) {
      intentos++; $("#int").textContent = intentos;
      const [a, b] = abiertas, ok = cartas[a.dataset.i].k === cartas[b.dataset.i].k;
      if (ok) { a.classList.add("par"); b.classList.add("par"); hechas++; sonido(true); abiertas = []; if (hechas === 6) setTimeout(() => { darInsignia("memoria"); const pct = Math.max(30, Math.round(100 - (intentos - 6) * 6)); z.innerHTML = resultadoJuego("memoria", pct, `<p class="muted">Lo lograste en ${intentos} intentos.</p>`); }, 600); }
      else { bloqueo = true; setTimeout(() => { a.classList.remove("vista"); b.classList.remove("vista"); abiertas = []; bloqueo = false; }, 900); }
    }
  });
}
function jCronos(z) {
  const candidatos = FILOSOFOS.filter(f => !["intro", "leucipo", "meliso"].includes(f.id));
  let sel;
  do { sel = barajar(candidatos).slice(0, 5); } while (new Set(sel.map(s => s.nacimiento)).size < 5);
  const correcto = sel.slice().sort((a, b) => a.nacimiento - b.nacimiento);
  let elegidos = [];
  const pintar = () => {
    z.innerHTML = `<p class="muted">Toca a los filósofos del <b>más antiguo</b> al <b>más reciente</b> (por fecha aproximada de nacimiento).</p>
    <div class="lista-orden">${sel.map(f => { const k = elegidos.indexOf(f.id); return `<button data-id="${f.id}" class="${k >= 0 ? "elegido" : ""}">${k >= 0 ? `<span class="num">${k + 1}</span>` : `<span class="num" style="background:#0a1226;color:var(--suave)">?</span>`}<span style="font-size:1.5rem">${f.emoji}</span>${esc(f.nombre)}</button>`; }).join("")}</div>
    <button class="btn sec peq" id="reset">Reiniciar</button>`;
    z.querySelectorAll("[data-id]").forEach(b => b.onclick = () => { if (elegidos.includes(b.dataset.id)) return; elegidos.push(b.dataset.id); if (elegidos.length === 5) fin(); else pintar(); });
    $("#reset").onclick = () => { elegidos = []; pintar(); };
  };
  const fin = () => {
    const bien = elegidos.filter((id, i) => id === correcto[i].id).length, pct = bien * 20;
    if (bien === 5) darInsignia("cronos");
    z.innerHTML = `<div class="card"><h3>Orden correcto</h3>${correcto.map((f, i) => `<div class="fila" style="margin:6px 0"><span class="num" style="${elegidos[i] === f.id ? "" : "background:var(--mal);color:#fff"}">${i + 1}</span>${f.emoji} <b>${esc(f.nombre)}</b> <span class="muted">${esc(f.fechas)}</span></div>`).join("")}
    <p class="muted">Las fechas antiguas son aproximadas: muchas se calculan a partir del 'florecimiento' (akmé, hacia los 40 años) que daban los cronógrafos antiguos como Apolodoro.</p></div>` + resultadoJuego("cronos", pct);
  };
  pintar();
}
function jAquiles(z) {
  let a = 0, t = 50, paso = 0; const filas = [];
  const pos = (m) => 6 + (m / 60) * 88;
  const pintar = () => {
    z.innerHTML = `<div class="card"><p>Aquiles corre <b>10 veces más rápido</b> que la tortuga, pero le da <b>50 metros</b> de ventaja. Zenón dice: cada vez que Aquiles llega adonde estaba la tortuga, ella ya avanzó un poco más… <b>¿la alcanzará?</b></p>
    <div class="pista"><div class="linea"></div>${[0, 10, 20, 30, 40, 50, 60].map(m => `<div class="marca" style="left:${pos(m)}%"></div>`).join("")}
    <div class="corredor" style="left:${pos(a)}%">🏃</div><div class="corredor" style="left:${pos(t)}%;top:52%">🐢</div></div>
    <div class="fila" style="justify-content:space-between"><span>Paso de Zenón: <b>${paso}</b></span><span>Distancia entre ambos: <b>${(t - a).toFixed(6).replace(/\.?0+$/, "")} m</b></span></div>
    <table class="tabla" style="margin-top:8px"><tr><th>Paso</th><th>Aquiles</th><th>Tortuga</th></tr>${filas.map(f => `<tr><td>${f[0]}</td><td>${f[1]} m</td><td>${f[2]} m</td></tr>`).join("")}</table>
    <div class="fila" style="margin-top:12px">${paso < 6 ? `<button class="btn" id="avz">Siguiente paso de Zenón ➜</button>` : ""}<button class="btn sec" id="rei">Reiniciar</button></div></div><div id="sol"></div>`;
    $("#rei").onclick = () => { a = 0; t = 50; paso = 0; filas.length = 0; pintar(); };
    const b = $("#avz"); if (b) b.onclick = () => { const d = t - a; a = t; t = t + d / 10; paso++; filas.push([paso, +a.toFixed(5), +t.toFixed(5)]); pintar(); if (paso === 6) solucion(); };
  };
  const solucion = () => {
    darInsignia("aquiles"); registrar("juego", "aquiles", "Exploró la paradoja", null, 100);
    $("#sol").innerHTML = `<div class="card oraculo"><h3>¿Qué descubriste?</h3><p>Los pasos son infinitos, pero las distancias se hacen cada vez más pequeñas: 50 + 5 + 0,5 + 0,05 + … Esta <b>serie infinita converge</b>: su suma es <b>55,555… m</b> (exactamente 500/9). En ese punto Aquiles alcanza a la tortuga.</p>
    <p class="muted" style="color:#e8d6a8">Aristóteles respondió (Física VI 2 y VIII 8) distinguiendo lo infinito 'en acto' de lo infinito 'en potencia'. Las matemáticas del siglo XIX (límites) dieron otra respuesta. Hay filósofos que aún discuten si el problema está del todo resuelto.</p></div>
    <div class="card"><h3>🖋️ Tu turno</h3><p>¿Por qué crees que la paradoja nos parece convincente aunque sabemos que Aquiles sí alcanza a la tortuga?</p><textarea id="reflA" rows="3"></textarea><button class="btn full" style="margin-top:8px" onclick="guardarReflexion('zenon','#reflA','Aquiles y la tortuga: ¿por qué la paradoja parece convincente?')">Guardar reflexión (+15 XP)</button></div>`;
    const r = E.juegos.aquiles ||= { mejor: 0, veces: 0 }; r.veces++; if (r.mejor < 100) { r.mejor = 100; sumarXP(40, "Paradoja explorada"); } guardar();
  };
  pintar();
}

/* ------------------------------ logros -------------------------------- */
function vistaLogros() {
  const n = nivel();
  pinta(`<h1>Logros</h1><div class="card"><h3>Nivel ${n + 1}: ${esc(NIVELES[n].nombre)}</h3><p class="muted">${E.xp} XP${NIVELES[n + 1] ? ` · faltan ${NIVELES[n + 1].xp - E.xp} XP para "${esc(NIVELES[n + 1].nombre)}"` : " · ¡Nivel máximo!"}</p>
  <div class="kpis"><div class="kpi"><b>${ESTACIONES.filter(id => E.estaciones[id]?.hecha).length}/${ESTACIONES.length}</b>estaciones</div><div class="kpi"><b>${Object.keys(E.insignias).length}/${INSIGNIAS.length}</b>insignias</div><div class="kpi"><b>${E.reflexiones.length}</b>reflexiones</div><div class="kpi"><b>${Math.round(E.tiempo / 60)}</b>minutos</div></div></div>
  <h2>Insignias</h2><div class="insignias">${INSIGNIAS.map(b => `<div class="insignia ${E.insignias[b.id] ? "si" : ""}" onclick="toast('${esc(b.desc)}')"><b>${b.emoji}</b>${esc(b.nombre)}</div>`).join("")}</div>
  <h2 style="margin-top:20px">Niveles</h2><div class="card">${NIVELES.map((l, i) => `<div class="fila" style="margin:4px 0;${i > n ? "opacity:.45" : ""}"><span class="num">${i + 1}</span>${esc(l.nombre)} <span class="muted">(${l.xp} XP)</span></div>`).join("")}</div>
  ${E.certificado ? `<a class="btn full" href="#/certificado">📜 Ver mi certificado</a>` : ""}`);
}
function vistaCertificado() {
  if (!E.certificado) return ir("#/j/oraculo");
  pinta(`<div class="certificado"><div style="font-size:3rem">🏺</div><h1>Certificado del Oráculo</h1><p>Se certifica que</p><h2 style="color:#2b2118;font-size:1.6rem">${esc(E.perfil.nombre)}</h2>
  <p>grado ${esc(E.perfil.grado)} · grupo ${esc(E.perfil.grupo)}${ARJE_CONFIG.NOMBRE_COLEGIO ? " · " + esc(ARJE_CONFIG.NOMBRE_COLEGIO) : ""}</p>
  <p>ha completado la travesía por el pensamiento presocrático y superó el Examen del Oráculo con <b>${E.certificado.pct} %</b>.</p>
  <p><i>«Es sabio reconocer que todas las cosas son uno»</i> (Heráclito, DK 22 B50)</p><p class="muted" style="color:#5b4a36">${new Date(E.certificado.fecha).toLocaleDateString("es-CO", { dateStyle: "long" })} · Nivel: ${esc(NIVELES[nivel()].nombre)}</p></div>
  <div class="fila no-print" style="margin-top:12px"><button class="btn" onclick="print()">🖨️ Imprimir o guardar PDF</button><button class="btn sec" onclick="ir('#/logros')">Volver</button></div>`);
}

/* ------------------------------- diario ------------------------------- */
function vistaDiario() {
  const pendientes = FILOSOFOS.filter(f => !E.reflexiones.some(r => r.fid === f.id));
  pinta(`<h1>🖋️ Diario filosófico</h1><p class="muted">Tus reflexiones también las lee tu docente. Escribe con argumentos: ¿qué piensas y por qué?</p>
  <div class="card"><label>Elige una pregunta</label><select id="dSel">${pendientes.concat(FILOSOFOS.filter(f => !pendientes.includes(f))).map(f => `<option value="${f.id}">${f.emoji} ${esc(f.nombre)}</option>`).join("")}</select>
  <p id="dPreg" style="font-family:var(--serif);font-size:1.05rem"></p><textarea id="dTxt" rows="4" placeholder="Tu reflexión…"></textarea><button class="btn full" style="margin-top:8px" id="dBtn">Guardar (+15 XP)</button></div>
  ${E.reflexiones.slice().reverse().map(r => `<div class="card"><span class="chip">${esc(F(r.fid)?.nombre || r.fid)}</span> <span class="muted">${new Date(r.fecha).toLocaleDateString("es-CO")}</span><p class="muted"><i>${esc(r.pregunta)}</i></p><p>${esc(r.texto)}</p></div>`).join("") || `<p class="muted" style="text-align:center">Aún no tienes reflexiones.</p>`}`);
  const act = () => $("#dPreg").textContent = F($("#dSel").value).reflexion;
  $("#dSel").onchange = act; act();
  $("#dBtn").onclick = () => { guardarReflexion($("#dSel").value, "#dTxt"); setTimeout(() => render(), 1200); };
}

/* -------------------------------- mapa -------------------------------- */
function vistaMapa() {
  const ETQ = { "Clazómenas": [-10, -6, "end"], "Colofón": [10, -4, "start"], "Éfeso": [10, 6, "start"], "Mileto": [10, 16, "start"], "Samos": [-10, 12, "end"], "Atenas": [-10, 4, "end"] };
  const W = 400, H = 260, lon0 = 12, lon1 = 31, lat0 = 36.3, lat1 = 41.8;
  const px = (lon) => (lon - lon0) / (lon1 - lon0) * W, py = (lat) => (lat1 - lat) / (lat1 - lat0) * H;
  const regiones = [["MAGNA GRECIA", 16, 40.9], ["SICILIA", 13.2, 37.9], ["JONIA", 28.6, 39.3], ["TRACIA", 25.5, 41.4], ["MAR EGEO", 24.8, 38.8], ["MAR JÓNICO", 18.5, 37.6], ["GRECIA", 21.6, 39.6]];
  pinta(`<h1>🗺️ Mapa del mundo griego</h1><p class="muted">Mapa esquemático: las ciudades están ubicadas según sus coordenadas reales, sin dibujar las costas. Toca una ciudad.</p>
  <div class="mapa"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Mapa esquemático de las ciudades presocráticas">
  ${regiones.map(r => `<text x="${px(r[1])}" y="${py(r[2])}" fill="rgba(255,255,255,.28)" font-size="10" text-anchor="middle" letter-spacing="2">${r[0]}</text>`).join("")}
  ${CIUDADES.map((c, i) => `<g style="cursor:pointer" onclick="verCiudad(${i})"><circle cx="${px(c.lon)}" cy="${py(c.lat)}" r="7" fill="#e9c46a" stroke="#0f1a33" stroke-width="2"/><circle cx="${px(c.lon)}" cy="${py(c.lat)}" r="12" fill="none" stroke="#e9c46a" opacity=".4"/>
  <text x="${px(c.lon) + (ETQ[c.n]?.[0] ?? 10)}" y="${py(c.lat) + (ETQ[c.n]?.[1] ?? -6)}" fill="#fff" font-size="10" font-weight="700" text-anchor="${ETQ[c.n]?.[2] || "start"}">${c.n}</text></g>`).join("")}
  </svg></div><div id="ciudad"><div class="card muted">Fíjate: la filosofía nace en <b>Jonia</b> (Asia Menor) y luego florece también en el <b>sur de Italia y Sicilia</b>. Atenas solo se convierte en centro filosófico en el siglo V a. C.</div></div>`);
}
function verCiudad(i) {
  const c = CIUDADES[i];
  $("#ciudad").innerHTML = `<div class="card"><h2>📍 ${c.n}</h2>${c.f.map(id => { const f = F(id); return `<div class="card click" onclick="ir('#/f/${id}')" style="margin:8px 0;border-left:5px solid ${color(f)}"><div class="fila"><span style="font-size:1.8rem">${f.emoji}</span><div><b>${esc(f.nombre)}</b><div class="muted">${esc(f.arje)}</div></div></div></div>`; }).join("")}</div>`;
  registrar("mapa", c.n, "Exploró la ciudad");
}

/* ------------------------------- fuentes ------------------------------ */
function vistaFuentes() {
  pinta(`<h1>📚 Fuentes</h1><div class="card"><p>Los fragmentos se citan según la edición de Diels y Kranz (DK). Las traducciones al español son adaptaciones didácticas cotejadas con ediciones académicas. Para trabajos escritos, consulta siempre una traducción publicada.</p></div>
  <div class="card"><ul class="ideas">${FUENTES.map(f => `<li>${esc(f.t)}${f.u ? ` <a href="${f.u}" target="_blank" rel="noopener">Abrir</a>` : ""}</li>`).join("")}</ul></div>`);
}

/* ------------------------------- perfil ------------------------------- */
function vistaPerfil() {
  const url = urlRegistro(), ult = localStorage.getItem("arje_ultimo_envio");
  pinta(`<h1>👤 Mi perfil</h1><div class="card"><h3>${esc(E.perfil.nombre)}</h3><p class="muted">Grado ${esc(E.perfil.grado)} · Grupo ${esc(E.perfil.grupo)}${E.perfil.codigo ? " · Código " + esc(E.perfil.codigo) : ""}</p></div>
  <div class="card" style="border:2px solid var(--oro)"><h3>📤 Entregar mi progreso</h3><p>Toca el botón, elige <b>WhatsApp</b> (o Gmail) y envíaselo a tu profe. Se envía un archivo con todo lo que has hecho.</p><button class="btn full" onclick="exportarProgreso()">Enviar mi progreso a mi profe</button></div>
  <div class="card"><h3>☁️ Envío automático (opcional)</h3>${url ? `<p>✅ Conectado con el registro de tu docente.</p><p class="muted">Pendientes por enviar: ${E.cola.length}${ult ? ` · Último envío: ${new Date(ult).toLocaleString("es-CO")}` : ""}</p><button class="btn peq" onclick="enviar().then(()=>{toast('Sincronizado');render()})">Sincronizar ahora</button>`
      : `<p class="muted">No está activado. Si tu profe lo activa, te dará un enlace especial.</p>`}</div>
  <div class="card"><h3>📲 Instalar en tu teléfono</h3><p class="muted">En Chrome para Android: toca el menú ⋮ y elige <b>Instalar aplicación</b> o <b>Agregar a la pantalla principal</b>. Funciona sin internet.</p>${instalable ? `<button class="btn peq" onclick="instalar()">Instalar ARJÉ</button>` : ""}</div>
  <div class="card"><p class="muted">ARJÉ v${esc(ARJE_CONFIG.VERSION)} · <a href="#/fuentes">Fuentes</a> · <a href="#/master">Panel del profe</a></p></div>`);
}
function exportarProgreso() {
  const datos = { app: "ARJE", version: ARJE_CONFIG.VERSION, exportado: new Date().toISOString(), perfil: E.perfil, xp: E.xp, estaciones: E.estaciones, insignias: E.insignias, juegos: E.juegos, reflexiones: E.reflexiones, eventos: E.log };
  const limpio = (t) => String(t).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^A-Za-z0-9]+/g, "_");
  const nombre = `ARJE_${limpio(E.perfil.grupo)}_${limpio(E.perfil.nombre)}.txt`;
  const blob = new Blob([JSON.stringify(datos)], { type: "text/plain" });
  const file = new File([blob], nombre, { type: "text/plain" });
  if (navigator.canShare && navigator.canShare({ files: [file] })) navigator.share({ files: [file], title: `Progreso ARJÉ de ${E.perfil.nombre}`, text: `Progreso ARJÉ de ${E.perfil.nombre} (${E.perfil.grupo})` }).catch(e => { if (e.name !== "AbortError") descargar(blob, nombre); });
  else descargar(blob, nombre);
  registrar("exportar", "progreso", "Exportó su archivo de progreso");
}
function descargar(blob, nombre) { const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = nombre; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500); }

/* instalación PWA */
let instalable = null;
window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); instalable = e; });
function instalar() { if (!instalable) return; instalable.prompt(); instalable.userChoice.finally(() => { instalable = null; render(); }); }
if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => { });

/* =============================== MASTER =============================== */
let M = { eventos: [], filtroGrado: "", filtroGrupo: "", detalle: null };
const mConf = () => { try { return JSON.parse(localStorage.getItem("arje_master")) || {}; } catch { return {}; } };
const hashPin = async (t) => { const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("arje:" + t)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join(""); };
function cargarClase() { try { M.eventos = JSON.parse(localStorage.getItem("arje_clase")) || []; } catch { M.eventos = []; } }
function guardarClase() { try { localStorage.setItem("arje_clase", JSON.stringify(M.eventos)); } catch { toast("El teléfono no tiene espacio: guarda una copia de la clase"); } }
function vistaMaster() {
  const pin = localStorage.getItem("arje_pin");
  if (!pin) {
    pinta(`<button class="btn peq sec" onclick="ir('#/')">← Salir</button><h1>🔑 Panel del profe</h1><div class="card"><p>Bienvenido, profe. Primero <b>inventa un número secreto</b> (mínimo 4 números). Lo pedirá la app cada vez que entres aquí, para que los estudiantes no vean el panel.</p>
    <label>Tu número secreto</label><input id="pin1" type="password" inputmode="numeric" minlength="4" autocomplete="new-password">
    <label>Escríbelo otra vez</label><input id="pin2" type="password" inputmode="numeric" autocomplete="new-password">
    <button class="btn full" style="margin-top:12px" onclick="crearPin()">Guardar y entrar</button></div>`);
    return;
  }
  if (!sessionStorage.getItem("arje_master_ok")) {
    pinta(`<button class="btn peq sec" onclick="ir('#/')">← Salir</button><h1>🔑 Panel del profe</h1><div class="card"><label>Tu número secreto</label><input id="pinE" type="password" inputmode="numeric" onkeydown="if(event.key==='Enter')entrarPin()">
    <button class="btn full" style="margin-top:12px" onclick="entrarPin()">Entrar</button></div>`);
    return;
  }
  panelMaster();
}
async function crearPin() {
  const a = $("#pin1").value.trim(), b = $("#pin2").value.trim();
  if (a.length < 4) return toast("Usa mínimo 4 números"); if (a !== b) return toast("Los dos números no son iguales");
  localStorage.setItem("arje_pin", await hashPin(a)); sessionStorage.setItem("arje_master_ok", "1"); render();
}
async function entrarPin() {
  if (await hashPin($("#pinE").value.trim()) === localStorage.getItem("arje_pin")) { sessionStorage.setItem("arje_master_ok", "1"); render(); }
  else { toast("Número secreto incorrecto"); vibrar([80, 40, 80]); }
}
async function conectarMaster() {
  const url = $("#mUrl").value.trim(), clave = $("#mClave").value;
  if (!/^https:\/\/script\.google\.com\//.test(url)) return toast("La URL debe empezar por https://script.google.com/");
  toast("Conectando…");
  try {
    const r = await fetch(`${url}?accion=ping&clave=${encodeURIComponent(clave)}`); const j = await r.json();
    if (!j.ok) return toast("Clave incorrecta");
    localStorage.setItem("arje_master", JSON.stringify({ ok: true, url, clave })); localStorage.setItem("arje_url", url);
    panelMaster(true);
  } catch (e) { toast("No se pudo conectar. Revisa la URL y que la implementación sea 'Cualquier persona'."); }
}
async function cargarNube() {
  const c = mConf(); if (!c.url) return;
  const r = await fetch(`${c.url}?accion=datos&clave=${encodeURIComponent(c.clave)}`); const j = await r.json();
  if (!j.ok) throw new Error(j.error || "Error");
  fusionar(j.eventos);
}
function fusionar(evs) { let n = 0; const ids = new Set(M.eventos.map(e => e.id)); evs.forEach(e => { if (e && e.id && e.estudianteId && !ids.has(e.id)) { M.eventos.push(e); ids.add(e.id); n++; } }); guardarClase(); return n; }
async function panelMaster(recargar = true) {
  const c = mConf();
  pinta(`<div class="fila" style="justify-content:space-between"><h1>🔑 Panel del profe</h1><button class="btn peq sec" onclick="ir('#/')">Salir</button></div><div class="card muted">Cargando datos…</div>`);
  cargarClase();
  if (recargar && c.url) { try { await cargarNube(); } catch (e) { toast("No se pudieron leer los datos de la hoja"); } }
  dibujarPanel();
}
function resumen(evs) {
  const est = {};
  evs.forEach(e => {
    const s = est[e.estudianteId] ||= { id: e.estudianteId, nombre: e.nombre, grado: String(e.grado), grupo: e.grupo, codigo: e.codigo, xp: 0, nivel: "", estaciones: new Set(), resp: 0, ok: 0, refl: 0, insignias: new Set(), seg: 0, ultimo: "", primero: e.fecha, eventos: [] };
    s.eventos.push(e); s.nombre = e.nombre || s.nombre;
    if (+e.xpTotal >= s.xp) { s.xp = +e.xpTotal; s.nivel = e.nivel; }
    if (e.tipo === "reto" && String(e.correcto) === "1") s.estaciones.add(e.item);
    if (e.tipo === "respuesta") { s.resp++; if (String(e.correcto) === "1") s.ok++; }
    if (e.tipo === "reflexion") s.refl++;
    if (e.tipo === "insignia") s.insignias.add(e.item);
    if (e.tipo === "tiempo") s.seg += +e.puntaje || 0;
    if (!s.ultimo || e.fecha > s.ultimo) s.ultimo = e.fecha;
    if (e.fecha < s.primero) s.primero = e.fecha;
  });
  return Object.values(est).sort((a, b) => (a.grupo + a.nombre).localeCompare(b.grupo + b.nombre));
}
function filtrados() { return M.eventos.filter(e => (!M.filtroGrado || String(e.grado) === M.filtroGrado) && (!M.filtroGrupo || e.grupo === M.filtroGrupo)); }
function dibujarPanel() {
  const c = mConf(), evs = filtrados(), R = resumen(evs);
  const grupos = [...new Set(M.eventos.map(e => e.grupo))].sort(), grados = [...new Set(M.eventos.map(e => String(e.grado)))].sort();
  const resp = evs.filter(e => e.tipo === "respuesta" && FILOSOFOS.some(f => f.id === e.item));
  const porF = FILOSOFOS.map(f => { const r = resp.filter(e => e.item === f.id); return { f, n: r.length, pct: r.length ? Math.round(r.filter(e => String(e.correcto) === "1").length / r.length * 100) : null }; });
  const porP = {}; resp.forEach(e => { const p = porP[e.detalle] ||= { p: e.detalle, n: 0, mal: 0 }; p.n++; if (String(e.correcto) !== "1") p.mal++; });
  const dificiles = Object.values(porP).filter(p => p.n >= 3).sort((a, b) => b.mal / b.n - a.mal / a.n).slice(0, 6);
  const tot = R.length, prom = tot ? Math.round(R.reduce((s, r) => s + (r.resp ? r.ok / r.resp : 0), 0) / tot * 100) : 0;
  const invit = c.url ? `${location.origin}${location.pathname}?clase=${btoa(unescape(encodeURIComponent(c.url)))}` : "";
  pinta(`<div class="fila" style="justify-content:space-between"><h1>🔑 Panel del profe</h1><button class="btn peq sec" onclick="ir('#/')">Salir</button></div>
  <div class="card" id="zonaRecibir" style="border:2px dashed var(--oro);text-align:center"><div style="font-size:2.4rem">📥</div><h3 style="margin:.2em 0">Recibir archivos de estudiantes</h3>
  <p class="muted">Toca el botón y elige los archivos <b>ARJE_….txt</b> que te llegaron por WhatsApp o Gmail. Puedes elegir varios a la vez. En computador también puedes arrastrarlos aquí.</p>
  <label class="btn" style="margin:0">Elegir archivos<input type="file" accept=".txt,.json,text/plain,application/json" multiple hidden onchange="importarArchivos(this.files)"></label></div>
  <div class="fila">${c.url ? `<button class="btn peq" onclick="panelMaster(true)">🔄 Traer de Google</button>` : ""}<button class="btn peq sec" onclick="guardarCopiaClase()">💾 Guardar archivo de la clase</button>
  <button class="btn peq sec" onclick="exportarCSV('resumen')">📊 Notas para Excel</button><button class="btn peq sec" onclick="exportarCSV('eventos')">🧾 Trazabilidad para Excel</button></div>
  <div class="grid2" style="margin-top:12px"><div><label>Grado</label><select onchange="M.filtroGrado=this.value;dibujarPanel()"><option value="">Todos</option>${grados.map(g => `<option ${g === M.filtroGrado ? "selected" : ""}>${esc(g)}</option>`).join("")}</select></div>
  <div><label>Grupo</label><select onchange="M.filtroGrupo=this.value;dibujarPanel()"><option value="">Todos</option>${grupos.map(g => `<option ${g === M.filtroGrupo ? "selected" : ""}>${esc(g)}</option>`).join("")}</select></div></div>
  <div class="kpis" style="margin-top:12px"><div class="kpi"><b>${tot}</b>estudiantes</div><div class="kpi"><b>${prom}%</b>aciertos promedio</div><div class="kpi"><b>${evs.filter(e => e.tipo === "reflexion").length}</b>reflexiones</div><div class="kpi"><b>${Math.round(R.reduce((s, r) => s + r.seg, 0) / 60)}</b>minutos de uso</div></div>
  <div class="card"><h2>Estudiantes</h2><p class="muted">Toca un estudiante para ver su trazabilidad completa.</p><div class="scroll-x"><table class="tabla"><tr><th>Estudiante</th><th>Grupo</th><th>XP</th><th>Estaciones</th><th>Aciertos</th><th>Refl.</th><th>Último ingreso</th></tr>
  ${R.map(r => `<tr class="click" onclick="verEstudiante('${esc(r.id)}')"><td><b>${esc(r.nombre)}</b><div class="muted">${esc(r.nivel || "")}</div></td><td>${esc(r.grupo)}</td><td>${r.xp}</td><td>${r.estaciones.size}/${ESTACIONES.length}</td><td>${r.resp ? Math.round(r.ok / r.resp * 100) + "%" : "—"}</td><td>${r.refl}</td><td>${r.ultimo ? new Date(r.ultimo).toLocaleString("es-CO", { dateStyle: "short", timeStyle: "short" }) : ""}</td></tr>`).join("") || `<tr><td colspan="7" class="muted">Aún no hay datos. Pide a tus estudiantes que toquen «Enviar mi progreso a mi profe» y recibe aquí sus archivos.</td></tr>`}</table></div></div>
  <div class="card"><h2>Aciertos por filósofo</h2><p class="muted">Te muestra qué temas necesitan refuerzo en clase.</p><div class="barras">${porF.map(x => `<div class="b"><span>${x.f.emoji} ${x.f.id === "intro" ? "Introducción" : esc(x.f.nombre.split(" ")[0])}</span><div class="t"><i style="width:${x.pct ?? 0}%;background:${x.pct === null ? "transparent" : x.pct < 60 ? "#e05a5a" : x.pct < 80 ? "#e9c46a" : "#4fbf7f"}"></i></div><span>${x.pct === null ? "—" : x.pct + "%"}</span></div>`).join("")}</div></div>
  ${dificiles.length ? `<div class="card"><h2>Preguntas más difíciles</h2>${dificiles.map(p => `<div style="margin:8px 0"><b>${Math.round(p.mal / p.n * 100)}% de error</b> <span class="muted">(${p.n} respuestas)</span><div>${esc(p.p)}</div></div>`).join("")}</div>` : ""}
  ${invit ? `<div class="card"><h2>📨 Enlace de invitación</h2><p class="muted">Compártelo por WhatsApp o Classroom. Al abrirlo, la app del estudiante queda conectada con tu hoja.</p><input readonly value="${esc(invit)}" onclick="this.select()"><div class="fila" style="margin-top:8px"><button class="btn peq" onclick='compartirInvitacion(${JSON.stringify(invit)})'>Compartir</button></div></div>` : ""}
  <details class="card"><summary><b>⚙️ Opciones avanzadas</b></summary>
  <p class="muted">Envío automático con Google Sheets (opcional, no es necesario). Si algún día lo quieres activar, pide ayuda a Claude.</p>
  <label>URL de la aplicación web (Apps Script)</label><input id="mUrl" placeholder="https://script.google.com/macros/s/…/exec" value="${esc(c.url || "")}">
  <label>Clave</label><input id="mClave" type="password"><button class="btn peq" style="margin-top:8px" onclick="conectarMaster()">Conectar</button>
  <hr style="border-color:rgba(255,255,255,.1);margin:16px 0"><button class="btn peq sec" onclick="if(confirmarBorrado())render()">🗑️ Borrar los datos de la clase en este teléfono</button>
  <p class="muted"><a href="#" onclick="localStorage.removeItem('arje_pin');sessionStorage.removeItem('arje_master_ok');render();return false">Cambiar mi número secreto</a></p></details>`);
  const z = $("#zonaRecibir");
  if (z) { z.ondragover = (e) => { e.preventDefault(); z.style.background = "rgba(233,196,106,.1)"; }; z.ondragleave = () => z.style.background = ""; z.ondrop = (e) => { e.preventDefault(); z.style.background = ""; importarArchivos(e.dataTransfer.files); }; }
}
function verEstudiante(id) {
  const r = resumen(M.eventos.filter(e => e.estudianteId === id))[0]; if (!r) return;
  const ev = r.eventos.slice().sort((a, b) => b.fecha.localeCompare(a.fecha));
  const etiqueta = { registro: "📝 Registro", ficha: "📖 Ficha", fragmentos: "📜 Fragmentos", respuesta: "❓ Respuesta", reto: "⚔️ Reto", juego: "🎲 Juego", reflexion: "🖋️ Reflexión", insignia: "🏅 Insignia", nivel: "⬆️ Nivel", tiempo: "⏱️ Tiempo", ingreso: "🔥 Ingreso", mapa: "🗺️ Mapa", exportar: "📤 Exportó" };
  pinta(`<button class="btn peq sec" onclick="dibujarPanel()">← Panel</button><h1>${esc(r.nombre)}</h1><p class="muted">Grado ${esc(r.grado)} · Grupo ${esc(r.grupo)}${r.codigo ? " · Código " + esc(r.codigo) : ""} · ${esc(r.nivel)}</p>
  <div class="kpis"><div class="kpi"><b>${r.xp}</b>XP</div><div class="kpi"><b>${r.estaciones.size}/${ESTACIONES.length}</b>estaciones</div><div class="kpi"><b>${r.resp ? Math.round(r.ok / r.resp * 100) : 0}%</b>aciertos (${r.ok}/${r.resp})</div><div class="kpi"><b>${Math.round(r.seg / 60)}</b>minutos</div></div>
  <div class="card"><h3>Estaciones superadas</h3><p>${FILOSOFOS.map(f => `<span class="chip" style="margin:2px;${r.estaciones.has(f.id) ? "" : "opacity:.3"}">${f.emoji} ${f.id === "intro" ? "Intro" : esc(f.nombre.split(" ")[0])}</span>`).join("")}</p>
  <h3>Insignias</h3><p>${INSIGNIAS.filter(b => r.insignias.has(b.id)).map(b => `${b.emoji} ${esc(b.nombre)}`).join(" · ") || "—"}</p></div>
  <div class="card"><h3>🖋️ Reflexiones</h3>${ev.filter(e => e.tipo === "reflexion").map(e => `<div style="margin:10px 0;border-left:3px solid var(--oro);padding-left:10px"><span class="muted">${new Date(e.fecha).toLocaleString("es-CO")} · ${esc(F(e.item)?.nombre || e.item)}</span><p>${esc(e.detalle)}</p></div>`).join("") || `<p class="muted">Sin reflexiones.</p>`}</div>
  <div class="card"><h3>🧾 Trazabilidad (últimos 150 eventos)</h3><div class="scroll-x"><table class="tabla"><tr><th>Fecha</th><th>Acción</th><th>Detalle</th><th></th></tr>
  ${ev.slice(0, 150).map(e => `<tr><td class="muted">${new Date(e.fecha).toLocaleString("es-CO", { dateStyle: "short", timeStyle: "short" })}</td><td>${etiqueta[e.tipo] || esc(e.tipo)}</td><td>${esc(F(e.item)?.nombre || e.item)}${e.detalle && e.tipo !== "reflexion" ? `<div class="muted">${esc(String(e.detalle).slice(0, 140))}</div>` : ""}</td><td>${String(e.correcto) === "1" ? "✅" : String(e.correcto) === "0" ? "❌" : e.puntaje !== "" && e.puntaje != null ? esc(e.puntaje) : ""}</td></tr>`).join("")}</table></div></div>`);
  window.scrollTo(0, 0);
}
async function importarArchivos(files) {
  let n = 0, nuevos = 0, malos = 0;
  for (const f of files) { try { const d = JSON.parse(await f.text()); if (d.app === "ARJE" && Array.isArray(d.eventos)) { nuevos += fusionar(d.eventos); n++; } else malos++; } catch { malos++; } }
  toast(`✅ ${n} archivo(s) recibido(s) · ${nuevos} registros nuevos${malos ? ` · ${malos} no eran de ARJÉ` : ""}`); dibujarPanel();
}
function guardarCopiaClase() {
  const blob = new Blob([JSON.stringify({ app: "ARJE", tipo: "clase", exportado: new Date().toISOString(), eventos: M.eventos })], { type: "text/plain" });
  descargar(blob, `ARJE_CLASE_${hoy()}.txt`); toast("Copia guardada en Descargas");
}
let borrarArmado = 0;
function confirmarBorrado() {
  if (Date.now() - borrarArmado > 4000) { borrarArmado = Date.now(); toast("Toca otra vez para borrar. Guarda antes una copia."); return false; }
  M.eventos = []; guardarClase(); toast("Datos borrados"); return true;
}
function csv(filas) { return "﻿" + filas.map(f => f.map(v => `"${String(v ?? "").replace(/"/g, '""')}"`).join(";")).join("\r\n"); }
function exportarCSV(tipo) {
  const evs = filtrados(); let filas;
  if (tipo === "resumen") {
    filas = [["Estudiante", "Grado", "Grupo", "Código", "XP", "Nivel", "Estaciones superadas", "Respuestas", "Aciertos", "% aciertos", "Reflexiones", "Insignias", "Minutos", "Primer ingreso", "Último ingreso"]];
    resumen(evs).forEach(r => filas.push([r.nombre, r.grado, r.grupo, r.codigo, r.xp, r.nivel, r.estaciones.size, r.resp, r.ok, r.resp ? Math.round(r.ok / r.resp * 100) : "", r.refl, r.insignias.size, Math.round(r.seg / 60), r.primero, r.ultimo]));
  } else {
    filas = [["Fecha", "Estudiante", "Grado", "Grupo", "Código", "Tipo", "Ítem", "Detalle", "Correcto", "Puntaje", "XP total", "Nivel", "ID estudiante"]];
    evs.slice().sort((a, b) => a.fecha.localeCompare(b.fecha)).forEach(e => filas.push([e.fecha, e.nombre, e.grado, e.grupo, e.codigo, e.tipo, e.item, e.detalle, e.correcto, e.puntaje, e.xpTotal, e.nivel, e.estudianteId]));
  }
  descargar(new Blob([csv(filas)], { type: "text/csv;charset=utf-8" }), `ARJE_${tipo}_${hoy()}.csv`);
}
function compartirInvitacion(u) {
  const t = "Instala ARJÉ, la app de filosofía presocrática, y conéctate a nuestra clase con este enlace:";
  if (navigator.share) navigator.share({ title: "ARJÉ", text: t, url: u }).catch(() => { });
  else { navigator.clipboard?.writeText(u); toast("Enlace copiado"); }
}

/* -------------------------------- inicio ------------------------------ */
render();
enviar();
