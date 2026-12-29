/* ==========================================================================
   COMÚN a las 17 apps de filosofía (ARJÉ, PAIDEÍA y las 15 del motor)
   --------------------------------------------------------------------------
   Lo que comparten todas, en un solo archivo (no se copia: se enlaza):
     quiz con revisión de errores · repaso espaciado · lectura crítica ·
     «¿Tú qué crees?» · diario con guía · equipo (sin tabla de posiciones) ·
     duelo con un compañero · plan semanal · letra grande y sin reloj ·
     copia de seguridad del avance · envío comprobado a la hoja del docente.
   Se carga DESPUÉS de los datos y ANTES del motor (app.js o motor.js).
   Contenido propio de cada app: retos.js → RETOS, PREVIAS y LECTURAS.
   Decisiones: nada al azar como premio, nada que se pierda por faltar un día,
   ninguna tabla pública de posiciones.
   ========================================================================== */
"use strict";

const ESTS = () => typeof PARADAS !== "undefined" ? PARADAS : FILOSOFOS;
const ESTA = (id) => ESTS().find(p => p.id === id);
const NOMBRE_EST = (p) => p.nombre;
const MIAPP = () => typeof APP !== "undefined" ? APP : "arje";
const paraOnclick = (t) => esc(JSON.stringify(t));
const DIA = (d = new Date()) => Math.floor((d - d.getTimezoneOffset() * 6e4) / 864e5);   /* número de día local */
const MOV_REDUCIDO = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Preguntas reescritas de cada app: sustituyen a las de data.js y reciben una clave fija. */
ESTS().forEach(p => {
  if (typeof RETOS !== "undefined" && RETOS[p.id]) p.quiz = RETOS[p.id];
  (p.quiz || []).forEach((q, i) => { q.k = `${p.id}:${i}`; });
});
const LEC = () => typeof LECTURAS !== "undefined" ? LECTURAS : [];

/* ------------------------------- motor de quiz ------------------------------- */
/* tiempo: segundos base; crece con lo que hay que leer. Con «sin reloj», no hay límite. */
function quiz(zona, preguntas, { titulo, item, alTerminar, n, tiempo = 0, vidas = 0, enOrden = false, revisar = true }) {
  const mezclar = enOrden ? (x) => x : barajar;
  const preparar = (lista) => lista.map(q => ({ ...q, ops: barajar(q.o.map((t, k) => ({ t, ok: k === q.r }))) }));
  let ps = preparar(mezclar(preguntas).slice(0, n || preguntas.length));
  let i = 0, ac = 0, combo = 0, pts = 0, vida = vidas, reloj = null;
  const fallos = [];
  const [vLlena, vVacia] = (typeof TEMA !== "undefined" && TEMA.vidas) || (MIAPP() === "paideia" ? ["🏺", "⚱️"] : ["❤️", "🖤"]);
  const conReloj = tiempo > 0 && !E.ajustes.sinReloj;
  const paso = () => {
    clearInterval(reloj);
    if (i >= ps.length || (vidas && vida <= 0)) { zona.innerHTML = alTerminar(ac, i, pts) + (revisar ? revisionErrores(fallos) : ""); arribaZona(); return; }
    if (vidas && i === ps.length - 1) ps = ps.concat(preparar(barajar(preguntas)));
    const q = ps[i];
    const letras = (q.txt || q.p).length + q.ops.reduce((s, o) => s + o.t.length, 0);
    const lim = conReloj ? Math.round(Math.max(tiempo, 10 + letras / 11)) : 0;
    zona.innerHTML = `<div class="card"><div class="hud"><span class="chip">${esc(titulo)}</span><span class="combo ${combo >= 3 ? "fuego" : ""}">${combo >= 2 ? `🔥 x${Math.min(combo, 5)}` : ""}</span><span>${vidas ? `<span class="vidas">${vLlena.repeat(vida)}${vVacia.repeat(vidas - vida)}</span>` : `${i + 1}/${ps.length}`}</span></div>
    ${lim ? `<div class="reloj"><i id="rl" style="width:100%"></i></div>` : vidas ? "" : `<div class="progreso"><i style="width:${i / ps.length * 100}%"></i></div>`}
    <div class="muted" style="text-align:right;font-weight:700">⭐ ${pts} pts</div>${q.c ? `<div class="compe">${esc(COMPETENCIAS[q.c] || "")}</div>` : ""}<div class="pregunta">${q.html ? q.p : esc(q.p)}</div>
    ${q.ops.map((o, k) => `<button class="opcion" data-k="${k}">${esc(o.t)}</button>`).join("")}<div id="expl" aria-live="polite"></div></div>`;
    const t0 = Date.now();
    let hecho = false;
    const responder = (k) => {
      if (hecho) return; hecho = true; clearInterval(reloj);
      const ok = k >= 0 && q.ops[k].ok, seg = (Date.now() - t0) / 1000;
      zona.querySelectorAll(".opcion").forEach((x, j) => { x.disabled = true; if (q.ops[j].ok) x.classList.add("ok"); });
      if (k >= 0 && !ok) zona.querySelectorAll(".opcion")[k].classList.add("mal");
      if (ok) { ac++; combo++; const bonus = lim ? Math.max(0, Math.round((1 - seg / lim) * 100)) : 0; pts += (100 + bonus) * Math.min(combo, 5); sfx(combo >= 3 ? "combo" : "ok"); vibrar(30); }
      else { combo = 0; if (vidas) vida--; sfx("mal"); vibrar([80, 40, 80]); fallos.push(q); }
      memoria(q, ok);
      registrar("respuesta", item, q.txt || q.p, ok, Math.round(seg));
      const ultimo = vidas ? vida <= 0 : i + 1 >= ps.length;
      $("#expl", zona).innerHTML = `<div class="explica">${k < 0 ? "⏰ Se acabó el tiempo. " : ok ? (combo >= 3 ? `🔥 ¡Combo x${Math.min(combo, 5)}! ` : "✅ ¡Correcto! ") : "❌ No es esa: mira la marcada en verde. "}${esc(q.e || "")}</div><button class="btn full" style="margin-top:10px" id="sigQ">${ultimo ? "Ver resultado" : "Siguiente"} ➜</button>`;
      const sg = $("#sigQ", zona); sg.onclick = () => { i++; paso(); arribaZona(); };
      try { sg.scrollIntoView({ behavior: MOV_REDUCIDO() ? "auto" : "smooth", block: "nearest" }); } catch { }
    };
    zona.querySelectorAll(".opcion").forEach(b => b.onclick = () => responder(+b.dataset.k));
    if (lim) reloj = setInterval(() => {
      const rl = $("#rl"); if (!rl || !document.body.contains(rl)) return clearInterval(reloj);
      const r = 1 - (Date.now() - t0) / (lim * 1000); rl.style.width = Math.max(0, r * 100) + "%";
      if (r <= 0) responder(-1); else if (r < .2 && Math.round(r * 40) % 2 === 0) sfx("tic");
    }, 100);
  };
  const arribaZona = () => { const y = zona.getBoundingClientRect().top; if (y < 60) window.scrollBy(0, y - 70); };
  paso();
}
function revisionErrores(fallos) {
  if (!fallos.length) return "";
  return `<details class="card revision" open><summary>🔎 Lo que conviene repasar (${fallos.length})</summary>${fallos.map(q => `<div class="err"><div>${q.html ? q.p : esc(q.p)}</div><b>✓ ${esc(q.o[q.r])}</b>${q.e ? `<div class="muted">${esc(q.e)}</div>` : ""}</div>`).join("")}${fallos.some(q => q.k) ? `<p class="muted">Estas preguntas volverán mañana en tu <a href="#/repaso">repaso</a>.</p>` : ""}</details>`;
}
/* Pantalla de entrada al reto de una estación: a tu ritmo o contra reloj. */
function entradaReto(z, p, titulo) {
  const cr = !E.ajustes.sinReloj && E.ajustes.contraReloj === true;
  z.innerHTML = `<div class="card" style="text-align:center">${retratoDe(p.id, 92) || `<div style="font-size:3rem">⚔️</div>`}<h2>Reto: ${esc(titulo)}</h2><p class="muted">${p.quiz.length} preguntas. Léelas con calma: las cuatro respuestas se parecen. Pasas con 60 %.</p>
  <div class="ritmo" role="group" aria-label="Ritmo del reto"><button class="${cr ? "" : "on"}" data-c="0">🌿 A mi ritmo</button><button class="${cr ? "on" : ""}" data-c="1" ${E.ajustes.sinReloj ? "disabled" : ""}>⏱️ Contra reloj</button></div>
  <p class="muted" style="font-size:.85rem">La nota es la misma. Contra reloj solo cambia los puntos del juego.</p>
  <button class="btn prim full" id="go">¡Empezar!</button></div>`;
  z.querySelectorAll("[data-c]").forEach(b => b.onclick = () => { E.ajustes.contraReloj = b.dataset.c === "1"; guardar(); z.querySelectorAll("[data-c]").forEach(x => x.classList.toggle("on", x === b)); });
  $("#go").onclick = () => quiz(z, p.quiz, { titulo, item: p.id, tiempo: E.ajustes.contraReloj ? 20 : 0, alTerminar: (ac, tot, pts) => terminarEstacion(p, ac, tot, pts) });
}

/* ----------------------------- repaso espaciado ------------------------------ */
const INTERVALOS = [1, 3, 7, 16, 35, 90];
function memoria(q, ok) {
  if (!q.k) return;
  const M0 = (E.repaso ||= {}), h = DIA(), r = M0[q.k];
  if (!ok) M0[q.k] = { c: 0, f: h + 1 };
  else if (!r) M0[q.k] = { c: 1, f: h + INTERVALOS[1] };
  else if (r.f <= h) { const c = Math.min(r.c + 1, INTERVALOS.length - 1); M0[q.k] = { c, f: h + INTERVALOS[c] }; }
  guardar();
}
const preguntaK = (k) => { const [id, i] = k.split(":"), p = ESTA(id), q = p && p.quiz[+i]; return q ? { ...q, e: `${q.e} (${NOMBRE_EST(p)})` } : null; };
const vencidas = () => Object.entries(E.repaso || {}).filter(([k, r]) => r.f <= DIA() && preguntaK(k)).sort((a, b) => a[1].f - b[1].f).map(x => x[0]);
function vistaRepaso() {
  const v = vencidas(), todas = Object.entries(E.repaso || {}).filter(([k]) => preguntaK(k));
  const firmes = todas.filter(([, r]) => r.c >= 3).length, prox = todas.map(x => x[1].f).filter(f => f > DIA()).sort((a, b) => a - b)[0];
  pinta(`<h1 class="titulo peq">🔁 Repaso</h1><div id="zona"><div class="card" style="text-align:center">
  ${v.length ? `<h2>${v.length === 1 ? "Hay 1 pregunta" : `Hay ${v.length} preguntas`} para hoy</h2><p>Recordar algo justo cuando empieza a olvidarse es lo que lo deja en la memoria. ${v.length > 10 ? "Haremos 10; las demás esperan sin problema." : ""}</p><button class="btn prim full" id="go">Repasar</button>`
      : todas.length ? `<h2>Hoy no te toca repasar</h2><p>${prox - DIA() === 1 ? "La próxima vuelve mañana." : `La próxima vuelve en ${prox - DIA()} días.`} Puedes seguir con otra estación.</p><button class="btn full" onclick="ir('#/ruta')">Ir a las estaciones</button>`
        : `<h2>Aún no hay nada que repasar</h2><p>Las preguntas de cada reto que hagas volverán aquí a los 3, 7, 16, 35 y 90 días. Las que falles, al día siguiente.</p><button class="btn full" onclick="ir('#/ruta')">Hacer un reto</button>`}</div>
  ${todas.length ? `<div class="card"><h3>Tu memoria</h3><div class="kpis"><div class="kpi"><b>${todas.length}</b>preguntas vistas</div><div class="kpi"><b>${firmes}</b>ya firmes</div></div><p class="muted">Una pregunta es «firme» cuando la has recordado bien después de una semana o más.</p></div>` : ""}</div>`);
  const go = $("#go"); if (!go) return;
  go.onclick = () => quiz($("#zona"), v.slice(0, 10).map(preguntaK), {
    titulo: "Repaso", item: "repaso", alTerminar: (ac, t) => {
      registrar("juego", "repaso", `Repaso: ${ac} de ${t}`, null, Math.round(ac / t * 100)); sumarXP(ac * 2, "Repaso hecho");
      const q = vencidas().length;
      return `<div class="card" style="text-align:center"><div style="font-size:3rem">🌳</div><h2>Recordaste ${ac} de ${t}</h2><p class="muted">Las que recordaste tardarán más en volver; las demás vuelven mañana.</p>${q ? `<button class="btn" onclick="vistaRepaso()">Repasar ${Math.min(10, q)} más</button> ` : ""}<button class="btn sec" onclick="ir('#/')">Listo</button></div>`;
    }
  });
}

/* ------------------------------ lectura crítica ------------------------------ */
/* Las tres competencias de Lectura Crítica del examen Saber 11 (Icfes). Sin puntaje oficial. */
const COMPETENCIAS = {
  1: "① Identificar lo que el texto dice",
  2: "② Comprender cómo se articulan sus partes",
  3: "③ Reflexionar y evaluar lo que dice"
};
function vistaLecturas() {
  const L = LEC(), h = (E.lecturas ||= {});
  pinta(`<h1 class="titulo peq">📖 Lectura crítica</h1><p class="muted">Textos cortos con preguntas de las tres competencias que evalúa la prueba de Lectura Crítica de Saber 11, donde hoy está la filosofía. Es práctica: no da un puntaje oficial del Icfes.</p>
  ${L.map((l, i) => `<div class="card click juego" onclick="ir('#/lectura/${i}')"><span class="emo">${l.emo || "📄"}</span><div style="flex:1"><h3 style="margin:0">${esc(l.t)}</h3><div class="muted">${esc(l.d)}</div></div>${h[l.id] !== undefined ? `<span class="chip">${h[l.id]}/${l.q.length}</span>` : ""}</div>`).join("")}`);
}
function vistaLectura(i) {
  const l = LEC()[+i]; if (!l) return ir("#/lecturas");
  const texto = `<div class="lectura">${l.x.split("\n").map(p => `<p>${esc(p)}</p>`).join("")}<div class="fuente">${esc(l.f)}</div></div>`;
  pinta(`<button class="btn peq sec no-print" onclick="ir('#/lecturas')">← Lecturas</button><h1 class="titulo peq">${esc(l.t)}</h1>${texto}
  <div class="fila" style="margin:10px 0"><button class="btn peq sec" onclick="leer(${paraOnclick(l.x.replace(/\n/g, " "))})">🔊 Escuchar</button></div><div id="zona"><button class="btn prim full" id="go">Responder ${l.q.length} preguntas</button></div>`);
  $("#go").onclick = () => quiz($("#zona"), l.q, {
    titulo: "Lectura", item: "lectura", enOrden: true, alTerminar: (ac, t) => {
      const h = (E.lecturas ||= {}), antes = h[l.id] || 0; h[l.id] = Math.max(antes, ac); guardar();
      registrar("lectura", l.id, `${l.t}: ${ac}/${t}`, ac / t >= .6, Math.round(ac / t * 100)); sumarXP(Math.max(0, ac - antes) * 8, "Lectura crítica");
      return `<div class="card" style="text-align:center"><h2>${ac} de ${t}</h2><p class="muted">${ac === t ? "Leíste con precisión lo que dice, cómo lo dice y qué supone." : "Vuelve al texto con las explicaciones a la vista: casi siempre la pista está en una sola frase."}</p><div class="fila" style="justify-content:center"><button class="btn" onclick="ir('#/lectura/${(+i + 1) % LEC().length}')">Otra lectura</button><button class="btn sec" onclick="ir('#/lectura/${+i}')">Repetir</button></div></div>`;
    }
  });
}

/* ------------------------------ «¿Tú qué crees?» ----------------------------- */
/* Antes del chat: una intuición sin respuesta correcta. Vuelve al final, junto al diario. */
const PRE = (id) => (typeof PREVIAS !== "undefined" && PREVIAS[id]) || null;
function previa(z, p, sigue) {
  const v = PRE(p.id), h = (E.previas ||= {});
  if (!v || h[p.id] !== undefined || est(p.id).chat) return false;
  z.innerHTML = `<div class="card previa"><span class="chip">🤔 Antes de empezar</span><div class="pregunta">${esc(v.p)}</div>${v.o.map((t, k) => `<button class="opcion" data-k="${k}">${esc(t)}</button>`).join("")}<p class="muted">No hay respuesta correcta. Al final verás si sigues pensando lo mismo.</p></div>`;
  z.querySelectorAll("[data-k]").forEach(b => b.onclick = () => { h[p.id] = +b.dataset.k; guardar(); registrar("previa", p.id, `${v.p} ⟶ ${v.o[+b.dataset.k]}`); sigue(z, p); });
  return true;
}
const ecoPrevia = (id) => { const v = PRE(id), k = (E.previas || {})[id]; return v && k !== undefined ? `<p class="eco">Al empezar, ante «${esc(v.p)}» elegiste: <b>${esc(v.o[k])}</b> ¿Sigues pensando igual? Puedes contarlo aquí.</p>` : ""; };

/* ------------------------------- diario guiado ------------------------------- */
const MIN_PALABRAS = 12;
const palabras = (t) => t.trim().split(/\s+/).filter(w => /[a-záéíóúñü]/i.test(w)).length;
const ARRANQUES = ["Pienso que ", "porque ", "Por ejemplo, ", "Alguien podría objetar que ", "Aun así, "];
/* Tarjeta para escribir la reflexión: arranques de argumento y contador. */
function cuadroDiario(id, pregunta) {
  return `<div class="card"><h3>🖋️ Para tu diario (+15 XP)</h3><p>${esc(pregunta)}</p>${ecoPrevia(id)}<textarea id="refl" rows="5" placeholder="Di qué piensas y por qué…" oninput="contarPalabras(this)"></textarea>${ayudaDiario("#refl")}
  <button class="btn sec3 full" style="margin-top:8px" onclick="guardarReflexion('${id}')">Guardar reflexión</button></div>`;
}
const ayudaDiario = (campo) => `<div class="arranques">${ARRANQUES.map(a => `<button type="button" onclick="arranque('${campo}',${paraOnclick(a)})">${esc(a.trim())}…</button>`).join("")}</div><small class="cuenta muted">Mínimo ${MIN_PALABRAS} palabras. Un buen argumento da una razón y responde a una objeción.</small>`;
function arranque(campo, t) { const c = $(campo); c.value = (c.value && !/\s$/.test(c.value) ? c.value + " " : c.value) + t; c.focus(); contarPalabras(c); }
function contarPalabras(c) { const s = c.parentElement.querySelector(".cuenta"), n = palabras(c.value); if (s) s.textContent = n < MIN_PALABRAS ? `${n} de ${MIN_PALABRAS} palabras como mínimo.` : `${n} palabras. ${/porque|ya que|pues|por eso|debido/i.test(c.value) ? "Ya diste una razón 👍" : "¿Y por qué? Da una razón."}`; }
function guardarReflexion(pid, campo = "#refl", pregunta) {
  const c = $(campo), t = c.value.trim();
  if (palabras(t) < MIN_PALABRAS) { toast(`Escribe un poco más: mínimo ${MIN_PALABRAS} palabras ✍️`); return false; }
  const norma = (s) => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9ñ]+/g, " ").trim();
  if (E.reflexiones.some(r => norma(r.texto) === norma(t))) { toast("Esa reflexión ya está en tu diario. Escribe una idea nueva: las repetidas no cuentan ✍️"); return false; }
  const p = ESTA(pid);
  E.reflexiones.push({ id: uuid(), fid: pid, pregunta: pregunta || p?.reflexion || "", texto: t, fecha: new Date().toISOString() }); guardar();
  registrar("reflexion", pid, `${pregunta || p?.reflexion || ""} ⟶ ${t}`);
  sumarXP(15, "Reflexión guardada"); revisarInsignias();
  c.closest(".card").innerHTML = `<h3>✅ Guardada en tu diario</h3><p class="muted">${esc(t)}</p>`;
  return true;
}

/* -------------------------- días de estudio y plan --------------------------- */
/* Los días se suman y nunca se pierden: faltar un día no borra nada. */
function racha() {
  const d = hoy(); (E.dias ||= {}); if (E.dias[d]) return;
  if (!Object.keys(E.dias).length && E.racha.ultimo) E.dias[E.racha.ultimo] = 1;
  const previos = Math.max(E.racha.dias || 0, Object.keys(E.dias).length);
  E.dias[d] = 1; E.racha.dias = E.racha.ultimo === d ? previos : previos + 1; E.racha.ultimo = d; guardar();
  registrar("ingreso", "app", `día de estudio ${E.racha.dias}`, null, E.racha.dias);
}
const textoDias = () => `🗓️ <b>${E.racha.dias}</b> ${E.racha.dias === 1 ? "día" : "días"} de estudio`;
const PORQUES = ["Quiero entenderme mejor", "Quiero argumentar mejor", "Quiero prepararme para Saber 11", "Me da curiosidad", "Quiero sacar buena nota"];
function semana() {
  const h = new Date(), lun = new Date(h); lun.setDate(h.getDate() - (h.getDay() + 6) % 7);
  return Array.from({ length: 7 }, (_, i) => { const d = new Date(lun); d.setDate(lun.getDate() + i); const k = d.toLocaleDateString("en-CA"); return { l: "LMXJVSD"[i], si: !!(E.dias || {})[k], hoy: k === hoy() }; });
}
function tarjetaPlan() {
  const p = E.plan;
  if (!p) return `<div class="card plan click" onclick="ir('#/plan')"><b>🧭 Haz tu plan</b><div class="muted">Elige tu porqué, cuántos días y a qué hora. Toma un minuto.</div></div>`;
  const s = semana(), n = s.filter(x => x.si).length;
  return `<div class="card plan click" onclick="ir('#/plan')"><div class="semana" aria-label="${n} días esta semana">${s.map(x => `<span class="${x.si ? "si" : ""} ${x.hoy ? "hoy" : ""}">${x.l}</span>`).join("")}</div><div class="muted">${n >= p.dias ? `Cumpliste tu meta de ${p.dias} días esta semana 👏` : `Llevas ${n} de ${p.dias} días esta semana.`} ${esc(p.porque)}.</div></div>`;
}
function vistaPlan() {
  const p = E.plan || { porque: PORQUES[0], dias: 3, cuando: "" };
  pinta(`<h1 class="titulo peq">🧭 Mi plan</h1><div class="card"><label>¿Para qué quiero esto?</label><div class="eleg" id="plP">${PORQUES.map(x => `<button type="button" class="${x === p.porque ? "on" : ""}">${esc(x)}</button>`).join("")}</div>
  <label>¿Cuántos días por semana?</label><div class="eleg" id="plD">${[2, 3, 4, 5].map(x => `<button type="button" class="${x === p.dias ? "on" : ""}">${x}</button>`).join("")}</div>
  <label for="plC">¿Cuándo y dónde? (ayuda a cumplirlo)</label><input id="plC" maxlength="80" placeholder="Ej.: después del almuerzo, en la sala" value="${esc(p.cuando)}">
  <p class="muted">Con 15 minutos por día basta. Si un día no puedes, no pierdes nada.</p><button class="btn prim full" id="plG">Guardar mi plan</button></div>`);
  ["#plP", "#plD"].forEach(s => $(s).onclick = (e) => { const b = e.target.closest("button"); if (b) [...$(s).children].forEach(x => x.classList.toggle("on", x === b)); });
  $("#plG").onclick = () => { E.plan = { porque: $("#plP .on").textContent, dias: +$("#plD .on").textContent, cuando: $("#plC").value.trim() }; guardar(); registrar("plan", "semana", `${E.plan.porque} · ${E.plan.dias} días · ${E.plan.cuando}`); toast("🧭 Plan guardado"); ir("#/"); };
}
/* Lo que se ve en el inicio, debajo de «Sigue tu camino». */
function inicioComun() {
  const v = vencidas().length, L = LEC(), hechas = L.filter(l => (E.lecturas || {})[l.id] !== undefined).length;
  const estreno = typeof ESCENA !== "undefined" && !E.escena ? `<div class="card click estreno" onclick="ir('#/escena')"><img src="escena/cartel.jpg" alt="" width="960" height="600"><div><span>🎬 Escena de un minuto</span><b>${esc(ESCENA.t)}</b></div></div>` : "";
  return `${estreno}${tarjetaPlan()}<div class="grid2"><div class="card click tile" onclick="ir('#/repaso')"><div class="emo">🔁</div><h3>Repaso</h3><div class="muted">${v ? `${v} para hoy` : "Al día"}</div></div>
  ${L.length ? `<div class="card click tile" onclick="ir('#/lecturas')"><div class="emo">📖</div><h3>Lectura crítica</h3><div class="muted">${hechas}/${L.length} · tipo Saber 11</div></div>` : ""}
  ${typeof ESCENA !== "undefined" && E.escena ? `<div class="card click tile" onclick="ir('#/escena')"><div class="emo">🎬</div><h3>Escena</h3><div class="muted">${esc(ESCENA.t)}</div></div>` : ""}
  <div class="card click tile" onclick="ir('#/duelo')"><div class="emo">🤝</div><h3>Duelo</h3><div class="muted">Con un compañero</div></div></div>`;
}
/* Pausa: una sola vez por sesión, a los 25 minutos de uso. */
let usoSesion = 0;
setInterval(() => {
  if (document.hidden || !E.perfil) return;
  usoSesion += 30; if (usoSesion !== 1500) return;
  const d = document.createElement("div"); d.className = "pausa"; d.setAttribute("role", "status");
  d.innerHTML = `<b>☕ Llevas 25 minutos</b><span>Buen momento para mirar lejos y estirarte. Todo queda guardado.</span><button class="btn peq">Entendido</button>`;
  d.querySelector("button").onclick = () => d.remove(); document.body.appendChild(d);
}, 30000);

/* -------------------------- equipo y duelo entre pares ------------------------ */
async function vistaRanking() {
  pinta(`<h1 class="titulo peq">🤝 Mi equipo</h1><div id="eq"><div class="card muted" style="text-align:center">Buscando a tu grupo… ⏳</div></div>
  <div class="card click juego" onclick="ir('#/duelo')"><span class="emo">⚔️</span><div><h3 style="margin:0">Duelo con un compañero</h3><div class="muted">Las mismas 7 preguntas para los dos.</div></div></div>`);
  const z = $("#eq"), url = urlRegistro(), aviso = (t) => { if (document.body.contains(z)) z.innerHTML = `<div class="card" style="text-align:center"><h2>${E.xp} XP</h2><p class="muted">es lo que aportas a tu grupo ${esc(E.perfil.grupo)}.</p><p class="muted">${t}</p></div>`; };
  enviar();
  if (!url || !navigator.onLine) return aviso("📡 Con internet verás la suma de todo el grupo.");
  if (typeof revisarCartero === "function" && !(await revisarCartero())) return aviso("La suma del grupo aparecerá cuando tu profe conecte esta app a su hoja. Tu avance está guardado.");
  try {
    const r = await (await fetch(`${url}?accion=ranking&app=${MIAPP()}&grupo=${encodeURIComponent(E.perfil.grupo)}`)).json(), L = r.ranking || [];
    if (!document.body.contains(z)) return;
    const mio = L.some(x => x.apodo === E.perfil.apodo), total = L.reduce((s, x) => s + (Number(x.xp) || 0), 0) + (mio ? 0 : E.xp), n = L.length + (mio ? 0 : 1);
    const meta = Math.max(1000, Math.ceil((total + 1) / 2500) * 2500), pct = Math.round(total / meta * 100);
    z.innerHTML = `<div class="card" style="text-align:center"><h2>Grupo ${esc(E.perfil.grupo)}: ${total} XP</h2><div class="progreso grueso"><i style="width:${pct}%"></i></div><p>Próxima meta del grupo: <b>${meta} XP</b></p><p class="muted">Tú has aportado ${E.xp}. ${n >= 20 ? "Se suma el avance de hasta 20 compañeros." : `Suman ${n} ${n === 1 ? "persona" : "personas"}.`} Aquí no hay puestos: cuenta lo que juntan entre todos.</p></div>`;
  } catch { aviso("No se pudo consultar la hoja. Intenta más tarde."); }
}
const LETRAS = "ABCDEFGHJKMNPQRSTUVWXYZ";
function azar(semilla) { let h = 2166136261; for (const c of semilla) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; }; }
function vistaDuelo(cod) {
  cod = String(cod || "").toUpperCase().replace(/[^A-Z]/g, "").slice(0, 4);
  if (cod.length !== 4) {
    const nuevo = Array.from({ length: 4 }, () => LETRAS[Math.floor(Math.random() * LETRAS.length)]).join("");
    pinta(`<h1 class="titulo peq">⚔️ Duelo</h1><div class="card" style="text-align:center"><p>Dicta este código a un compañero. Los dos reciben las mismas 7 preguntas.</p><div class="codigo">${nuevo}</div><button class="btn prim full" onclick="ir('#/duelo/${nuevo}')">Empezar con este código</button></div>
    <div class="card"><label for="dC">¿Te dieron un código?</label><input id="dC" maxlength="4" autocapitalize="characters" autocomplete="off" placeholder="4 letras"><button class="btn full" style="margin-top:8px" onclick="$('#dC').value.replace(/[^a-z]/gi,'').length===4?ir('#/duelo/'+$('#dC').value.toUpperCase()):toast('El código tiene 4 letras')">Entrar</button></div>`);
    return;
  }
  const r = azar(cod + MIAPP()), todas = ESTS().flatMap(p => p.quiz.map(q => ({ ...q }))), sel = [];
  while (sel.length < 7) { const q = todas.splice(Math.floor(r() * todas.length), 1)[0]; sel.push(q); }
  pinta(`<h1 class="titulo peq">⚔️ Duelo ${cod}</h1><div id="zona"></div>`);
  quiz($("#zona"), sel, { titulo: `Duelo ${cod}`, item: "duelo_pares", enOrden: true, alTerminar: (ac, t) => `<div class="card" style="text-align:center"><div style="font-size:3rem">🤝</div><h2>${ac} de ${t}</h2><p>Compara con quien jugó el código <b>${cod}</b>. En las que fallaron distinto, que cada uno explique por qué eligió su respuesta.</p><button class="btn" onclick="ir('#/duelo')">Otro duelo</button></div>` });
}

/* ------------------------------ envío comprobado ------------------------------ */
/* Pide respuesta a la hoja: solo borra de la cola lo que el registro confirma haber guardado.
   Si el navegador no deja leer la respuesta, se envía como antes (sin confirmación). La hoja
   descarta los repetidos por su id, así que reenviar no duplica la nota. */
let sinLectura = false;
async function enviarLote(url, cuerpo) {
  const op = { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: cuerpo, keepalive: cuerpo.length < 60000 };
  let r;
  try { if (sinLectura) throw 0; r = await fetch(url, op); } catch { await fetch(url, { ...op, mode: "no-cors" }); sinLectura = true; return true; }
  try { return (await r.json()).ok === true; } catch { return false; }
}

/* --------------------------- accesibilidad y copia ---------------------------- */
function aplicarAjustes() { document.documentElement.classList.toggle("letra-g", !!E.ajustes.letraG); }
function perfilComun() {
  const a = E.ajustes, b = (k, t) => `<button class="btn peq ${a[k] ? "" : "sec"}" aria-pressed="${!!a[k]}" onclick="E.ajustes.${k}=!E.ajustes.${k};guardar();aplicarAjustes();render()">${t}: ${a[k] ? "sí" : "no"}</button>`;
  return `<div class="card"><h3>👁️ Para leer y pensar mejor</h3><div class="fila">${b("letraG", "Letra grande")}${b("sinReloj", "Sin reloj")}</div><p class="muted">«Sin reloj» quita el límite de tiempo en todos los juegos y en el examen. No cambia la nota.</p></div>
  <div class="card"><h3>💾 Copia de mi avance</h3><p class="muted">Si cambias de celular, guarda una copia y ábrela en el nuevo.</p><div class="fila"><button class="btn peq sec" onclick="guardarCopia()">Guardar copia</button><label class="btn peq sec">Abrir copia<input type="file" accept=".json,application/json" hidden onchange="abrirCopia(this)"></label></div></div>`;
}
function guardarCopia() { descargar(new Blob([JSON.stringify({ app: MIAPP(), estado: E })], { type: "application/json" }), `${MIAPP()}_mi_avance_${hoy()}.json`); toast("💾 Copia guardada en tus descargas"); }
async function abrirCopia(inp) {
  try {
    const j = JSON.parse(await inp.files[0].text()), e = j.estado;
    if (j.app !== MIAPP()) return toast("Esa copia es de otra app");
    if (!e || !e.perfil || typeof e.estaciones !== "object" || !Array.isArray(e.cola)) throw 0;
    if (!confirm(`¿Reemplazar el avance de este celular (${E.xp} XP) por el de la copia (${Number(e.xp) || 0} XP)?`)) return;
    localStorage.setItem(CLAVE, JSON.stringify(e)); location.reload();
  } catch { toast("Ese archivo no es una copia válida"); }
}

/* ------------------------------ escena animada -------------------------------- */
/* El cine (three.js, comun/cine/) se carga solo aquí. Si el equipo no puede con 3D, quedan el texto y la voz. */
const CINE = new URL("cine/", document.currentScript.src).href;
const VOCES_ESCENA = {}; let vozEscena = null;
function nombreEscena(q) { return { nati: "Nati", mateo: "Mateo", socrates: "Sócrates", platon: "Platón", zenon: "Zenón", agustin: "Agustín", tomas: "Fray Tomás", alberto: "Alberto Magno", falsborda: "Orlando Fals Borda", chano: "Don Chano", lou: "Lou Salomé", harriet: "Harriet Taylor" }[q] || q[0].toUpperCase() + q.slice(1); }
function callarEscena() { if (vozEscena) { vozEscena.onended = vozEscena.onerror = null; vozEscena.pause(); vozEscena = null; } }
async function decirEscena(i, _q, { onend } = {}) {
  callarEscena(); const a = vozEscena = new Audio(); a.onended = () => onend && onend(); a.onerror = () => { };  /* sin audio: el cine avanza solo por tiempo */
  try { const n = `escena/${String(i + 1).padStart(2, "0")}.mp3`; VOCES_ESCENA[i] = VOCES_ESCENA[i] || URL.createObjectURL(await (await fetch(n)).blob()); if (vozEscena !== a) return; a.src = VOCES_ESCENA[i]; await a.play(); } catch { }
}
function vistaEscena() {
  if (typeof ESCENA === "undefined") return ir("#/");
  const S = ESCENA, vista = !!E.escena, quienes = [...new Set(S.d.map(l => l[0]))].map(nombreEscena);
  pinta(`<h1 class="titulo peq">🎬 ${esc(S.t)}</h1><div class="card cartel"><img src="escena/cartel.jpg" alt="${esc(quienes.join(", "))} en la escena" width="960" height="600"><div><b>${esc(S.lugar)}</b><p class="muted">Con ${esc(quienes.slice(0, -1).join(", "))} y ${esc(quienes.at(-1))}. Dura cerca de un minuto.</p><button class="btn prim full" id="verE">▶ ${vista ? "Ver otra vez" : "Ver la escena"}</button><p class="muted" id="avE" role="status"></p></div></div>
  <div class="card"><h3>Para pensar</h3><p>${esc(S.p)}</p><button class="btn sec" onclick="ir('#/f/${S.fid}')">Ir a la estación</button></div>
  <details class="card"><summary><b>Leer el diálogo</b></summary>${S.d.map(([q, t], i) => `<p><button class="btn peq sec" onclick="decirEscena(${i})" aria-label="Escuchar la frase ${i + 1}">🔊</button> <b>${esc(nombreEscena(q))}:</b> ${esc(t)}</p>`).join("")}</details>
  <p class="muted">Es un diálogo imaginado: los personajes no dijeron estas frases así. Las ideas salen de: ${esc(S.f)}</p>`);
  $("#verE").onclick = async (ev) => {
    const b = ev.currentTarget, av = $("#avE"); b.disabled = true; av.textContent = "Preparando la escena…";
    const color = { nati: "#ff8a93", mateo: "#5fd6d2" }, tonos = ["#ffd23f", "#b9a2ff", "#9be08a"], cast = {}; [...new Set(S.d.map(l => l[0]))].forEach((q, i) => cast[q] = { name: nombreEscena(q), color: color[q] || tonos[i % 3] });
    const musica = E.ajustes.musica; if (musica) alternar("musica");
    try {
      const { abrir } = await import(CINE + "cine.js");
      await abrir({ id: MIAPP(), ep: S.t, scene: S.lugar, story: S.d, esc: S, p: S.p, f: S.f }, { cast, play: decirEscena, stop: callarEscena, quiet: matchMedia("(prefers-reduced-motion: reduce)").matches, voz: () => vozEscena && vozEscena.duration ? vozEscena.currentTime / Math.max(.2, vozEscena.duration - .25) : null,
        ir: () => ir(`#/f/${S.fid}`), alcerrar: () => { if (musica && !E.ajustes.musica) alternar("musica"); },
        alfin: (papel) => { if (!E.escena) { E.escena = 1; sumarXP(10, "Escena vista"); } registrar("escena", S.fid, papel ? `Actuó como ${nombreEscena(papel)}` : `Vio «${S.t}»`); guardar(); } });
      av.textContent = "";
    } catch (e) { console.warn(e); if (musica && !E.ajustes.musica) alternar("musica"); av.textContent = "Este equipo no pudo mostrar la escena en 3D. Puedes leerla y escucharla aquí abajo."; const d = document.querySelector("#app details"); if (d) d.open = true; }
    b.disabled = false;
  };
}

/* ----------------------------- rutas compartidas ------------------------------ */
const VISTAS_COMUN = { repaso: vistaRepaso, lecturas: vistaLecturas, lectura: (p) => vistaLectura(p[1]), plan: vistaPlan, duelo: (p) => vistaDuelo(p[1]), escena: (p) => vistaEscena(p) };
addEventListener("DOMContentLoaded", aplicarAjustes);   /* el motor ya creó el estado (E) */
