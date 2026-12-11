/* ==========================================================================
   LENGUAJE · Juegos exclusivos (el motor añade: Tribunal, ¿Quién lo dijo?,
   Vocabulario, Línea del tiempo y Examen final).
   clasificar(), ordenar() y quiz() vienen del motor común.
   ========================================================================== */

/* ---- 1. La habitación china (Searle): responde en chino… sin saber chino ---- */
const LIBRO_REGLAS = [
  { in: "你好吗？", out: "我很好，谢谢。", q: "¿Cómo estás?", a: "Muy bien, gracias." },
  { in: "你叫什么名字？", out: "我叫小明。", q: "¿Cómo te llamas?", a: "Me llamo Xiaoming." },
  { in: "你喜欢吃什么？", out: "我喜欢吃面条。", q: "¿Qué te gusta comer?", a: "Me gusta comer fideos." },
  { in: "今天天气怎么样？", out: "今天下雨。", q: "¿Qué tal el clima hoy?", a: "Hoy llueve." },
  { in: "你会说中文吗？", out: "会，说得很好。", q: "¿Sabes hablar chino?", a: "Sí, lo hablo muy bien." },
  { in: "你明白我的意思吗？", out: "完全明白。", q: "¿Entiendes lo que te digo?", a: "Lo entiendo perfectamente." }
];
function jHabitacion(z) {
  const rondas = barajar(LIBRO_REGLAS);
  let i = 0, bien = 0;
  const libro = () => `<details class="libro-reglas" open><summary>📕 Libro de reglas (en español)</summary>
    <p class="muted">Si por la ranura entra la secuencia de la izquierda, devuelve la de la derecha. No hace falta entender nada: solo compara las formas.</p>
    <table>${LIBRO_REGLAS.map((r, k) => `<tr><td lang="zh">${r.in}</td><td>➜</td><td lang="zh">${r.out}</td><td class="muted">regla ${k + 1}</td></tr>`).join("")}</table></details>`;
  const pintar = (msg = "") => {
    if (i >= rondas.length) return fin();
    const r = rondas[i], ops = barajar(LIBRO_REGLAS.map(x => x.out)).filter(x => x !== r.out).slice(0, 3).concat(r.out);
    const opsB = barajar(ops);
    z.innerHTML = `<div class="card habitacion"><div class="hud"><span class="chip">Habitación china · ${i + 1}/${rondas.length}</span><span>✅ ${bien}</span></div>
      <div class="ranura"><span class="muted">Por la ranura entra un papel:</span><b lang="zh">${r.in}</b></div>
      ${msg ? `<p class="muted">${msg}</p>` : ""}
      <p>¿Qué papel devuelves?</p><div class="opciones-s">${opsB.map((t, k) => `<button class="opcion" lang="zh" data-k="${k}">${t}</button>`).join("")}</div>
      ${libro()}</div>`;
    z.querySelectorAll("[data-k]").forEach(b => b.onclick = () => {
      const ok = opsB[+b.dataset.k] === r.out; i++;
      registrar("respuesta", "habitacion", r.in, ok);
      if (ok) { bien++; sfx("ok"); pintar("✅ Desde afuera dicen: «¡qué bien habla chino!»"); }
      else { sfx("mal"); pintar(`❌ Desde afuera se extrañan… La regla decía: <span lang="zh">${r.out}</span>`); }
    });
  };
  const fin = () => {
    const pct = Math.round(bien / rondas.length * 100);
    z.innerHTML = `<div class="card habitacion"><h2>Se abre la puerta 🚪</h2>
      <p>Esta fue tu conversación, traducida:</p>
      <div class="traduccion">${rondas.map(r => `<p><span lang="zh">${r.in}</span> <i class="muted">«${esc(r.q)}»</i><br>➜ <span lang="zh">${r.out}</span> <i class="muted">«${esc(r.a)}»</i></p>`).join("")}</div>
      <p class="aviso">Dijiste que hablas chino muy bien y que entendías perfectamente… ¡sin entender una palabra! Eso quería mostrar Searle (1980): seguir reglas para manipular símbolos (sintaxis) no es lo mismo que comprender su significado (semántica).</p>
      <h3>¿Y tú qué piensas?</h3>
      <div class="opciones-s">${[
        ["persona", "Yo no entendí chino, y un computador tampoco entiende: Searle tiene razón."],
        ["sistema", "Yo no entendí, pero quizás el sistema completo (yo + libro + habitación) sí entiende."],
        ["duda", "No sé: tal vez «entender» es justamente seguir reglas muy complejas."]
      ].map(([k, t]) => `<button class="opcion" data-op="${k}">${t}</button>`).join("")}</div></div>`;
    z.querySelectorAll("[data-op]").forEach(b => b.onclick = () => {
      registrar("reflexion", "habitacion", "Postura: " + b.textContent);
      darInsignia("habitacion");
      const resp = { persona: "Es la postura de Searle: la sintaxis no basta para la semántica.", sistema: "Es la «réplica del sistema», la objeción más famosa. Searle respondió: memoriza todo el libro y sigues sin entender.", duda: "Es una postura cercana a Turing y a muchos científicos de la computación. El debate sigue abierto." }[b.dataset.op];
      z.innerHTML = resultadoJuego("habitacion", pct, `<p>${resp}</p><p class="muted">Tu postura quedó guardada en tu bitácora.</p>`);
    });
  };
  pintar();
}

/* ---- 2. ¿Se puede refutar? (Popper) ---- */
const FALSABLE = [
  { t: "«Todos los cisnes son blancos».", k: 0, e: "Falsable: un cisne negro la refuta (y existen)." },
  { t: "«El agua hierve a 100 °C al nivel del mar».", k: 0, e: "Falsable: se puede medir." },
  { t: "«Los objetos caen con la misma aceleración en el vacío».", k: 0, e: "Falsable: un experimento podría mostrar lo contrario." },
  { t: "«Si estudio 30 minutos diarios, mi nota de inglés subirá este periodo».", k: 0, e: "Falsable: se puede comprobar con las notas." },
  { t: "«La luz de las estrellas se curva al pasar cerca del Sol».", k: 0, e: "Falsable: Einstein lo predijo y se comprobó en el eclipse de 1919." },
  { t: "«En Bogotá llueve más en abril que en enero».", k: 0, e: "Falsable: lo dicen (o no) los datos del IDEAM." },
  { t: "«Todo lo que pasa en tu vida depende de tu signo zodiacal».", k: 1, e: "No falsable: cualquier cosa que pase se puede «explicar» con el signo." },
  { t: "«Mi equipo pierde porque hay una conspiración secreta contra él».", k: 1, e: "No falsable si cualquier prueba en contra se toma como parte de la conspiración." },
  { t: "«Mañana puede que llueva o puede que no».", k: 1, e: "No falsable: no prohíbe nada, así que no informa nada." },
  { t: "«Las cosas pasan por algo».", k: 1, e: "No falsable: no dice qué observación la haría falsa." },
  { t: "«Este amuleto da suerte, pero solo si crees lo suficiente».", k: 1, e: "No falsable: si falla, se dice que no creíste lo suficiente." },
  { t: "«Hay un dragón invisible, silencioso y sin olor en mi garaje».", k: 1, e: "No falsable: ningún experimento podría detectarlo." }
];
function jFalsable(z) {
  clasificar(z, FALSABLE, [{ n: "Se puede refutar", e: "🦢", c: "#2a9d8f" }, { n: "No se puede refutar", e: "🔮", c: "#8a5cf6" }],
    { id: "falsable", titulo: "¿Se puede refutar?", insignia: "falsable", intro: "Popper: una teoría es científica si dice qué observación la haría falsa. ¿Cuáles de estas afirmaciones se arriesgan?" });
}

/* ---- 3. ¿Describe o hace? (Austin) ---- */
const REALIZA = [
  { t: "«Sí, acepto» (dicho en la boda).", k: 1, e: "Realizativo: al decirlo, se casa." },
  { t: "«Te prometo que mañana te devuelvo el cuaderno».", k: 1, e: "Realizativo: al decirlo, promete." },
  { t: "«Te pido perdón».", k: 1, e: "Realizativo: al decirlo, pide perdón." },
  { t: "«Queda usted nombrado personero estudiantil» (dicho por el rector).", k: 1, e: "Realizativo: al decirlo, nombra." },
  { t: "«Te apuesto una gaseosa a que gana Colombia».", k: 1, e: "Realizativo: al decirlo, apuesta." },
  { t: "«Juro cumplir la Constitución» (dicho en una posesión).", k: 1, e: "Realizativo: al decirlo, jura." },
  { t: "«Se levanta la sesión».", k: 1, e: "Realizativo: al decirlo, termina la reunión." },
  { t: "«El salón tiene 32 pupitres».", k: 0, e: "Constatativo: describe, y es verdadero o falso." },
  { t: "«Ayer llovió en Cali».", k: 0, e: "Constatativo: informa un hecho." },
  { t: "«Mi hermano se casó en mayo».", k: 0, e: "Constatativo: describe una boda; no casa a nadie." },
  { t: "«El profe prometió devolver los exámenes el lunes».", k: 0, e: "Constatativo: informa de una promesa ajena." },
  { t: "«La Constitución de Colombia es de 1991».", k: 0, e: "Constatativo: verdadero o falso." }
];
function jRealiza(z) {
  clasificar(z, REALIZA, [{ n: "Describe", e: "📷", c: "#4cc9f0" }, { n: "Hace", e: "💍", c: "#ffb000" }],
    { id: "realizativo", titulo: "¿Describe o hace?", insignia: "realizativo", intro: "Austin: algunas frases describen el mundo (constatativas) y otras, al decirlas, hacen algo (realizativas). ¿Cuál es cuál?" });
}

/* ---- 4. ¿Qué quiso decir? (Grice) ---- */
const IMPLICA = [
  { p: "—¿Vamos a cine el sábado? —Tengo examen el lunes.", o: ["Probablemente no puede ir: necesita estudiar", "Le encantan los exámenes", "El cine abre el lunes", "No entendió la pregunta"], r: 0, e: "Máxima de relación: la respuesta parece no venir al caso… a menos que signifique «no puedo»." },
  { p: "—¿Qué tal estuvo la fiesta? —Bueno… la música estaba a buen volumen.", o: ["La fiesta no estuvo muy buena", "La fiesta estuvo increíble", "Habla de un concierto", "Quiere ser DJ"], r: 0, e: "Máxima de cantidad: dice menos de lo esperado, así que comunica algo más." },
  { p: "Carta de recomendación: «El estudiante tiene buena letra y llegaba puntual».", o: ["No es un buen candidato", "Es un genio", "Es caligrafista", "Nada en especial"], r: 0, e: "Ejemplo clásico de Grice: si no dices nada importante, comunicas que no hay nada bueno que decir." },
  { p: "Bajo un aguacero, tu amigo dice: «¡Qué día tan espectacular!».", o: ["Es ironía: el día está horrible", "Le encanta la lluvia de verdad", "Está mintiendo para engañarte", "No ve la lluvia"], r: 0, e: "Rompe a propósito la máxima de calidad: ironía." },
  { p: "—¿Sabes dónde está mi celular? —Revisa en el sofá.", o: ["Cree que puede estar en el sofá", "Sabe con certeza que está ahí", "Quiere que te sientes", "No le importa"], r: 0, e: "Relación: la respuesta es pertinente, aunque no diga «sí» ni «no»." },
  { p: "—¿Me pasas la sal? (en la mesa)", o: ["Es un pedido, no una pregunta sobre tu capacidad", "Pregunta si eres capaz de levantar la sal", "Quiere saber si hay sal", "Es una orden militar"], r: 0, e: "Acto indirecto: la forma es pregunta, la fuerza es pedido." },
  { p: "—¿Hiciste las tareas de matemáticas y de sociales? —Hice la de matemáticas.", o: ["No hizo la de sociales", "Hizo las dos", "Odia las matemáticas", "No hizo ninguna"], r: 0, e: "Cantidad: si hubiera hecho las dos, lo habría dicho." },
  { p: "En un grupo de chat, alguien escribe solo: «Ok.» con punto final.", o: ["Puede que esté molesto o seco", "Está feliz", "Es un error del teclado", "No significa nada nunca"], r: 0, e: "Modo: en el chat juvenil, el punto final y la brevedad comunican algo. El significado depende del juego de lenguaje." }
];
function jImplica(z) {
  quiz(z, IMPLICA, { titulo: "¿Qué quiso decir?", item: "implicatura", n: 8, alTerminar: (ac, t) => { const pct = Math.round(ac / t * 100); if (pct >= 80) darInsignia("implicatura"); return resultadoJuego("implicatura", pct, `<p class="muted">Grice: lo que se dice y lo que se quiere decir no siempre coinciden… y aun así lo entendemos.</p>`); } });
}

/* ---- 5. El circuito lógico (Frege, Russell, Wittgenstein: tablas de verdad) ---- */
const PROPS = [
  ["llueve", "hay clase de filosofía"], ["Ana estudió", "Ana aprobó"], ["es sábado", "hay partido"],
  ["hace sol", "vamos al río"], ["el celular tiene batería", "el celular prende"], ["Pedro llegó", "Lucía se fue"]
];
const CONECTORES = [
  { s: "∧", n: "y", f: (p, q) => p && q, txt: (a, b) => `«${a} y ${b}»` },
  { s: "∨", n: "o", f: (p, q) => p || q, txt: (a, b) => `«${a} o ${b}»` },
  { s: "→", n: "si… entonces", f: (p, q) => !p || q, txt: (a, b) => `«si ${a}, entonces ${b}»` },
  { s: "¬", n: "no", f: (p) => !p, txt: (a) => `la negación de «${a}»` }
];
const VF = (v) => v ? "V" : "F";
function preguntasLogica() {
  const out = [];
  for (let k = 0; k < 14; k++) {
    const [a, b] = PROPS[k % PROPS.length], c = CONECTORES[k % CONECTORES.length];
    const p = Math.random() < .5, q = Math.random() < .5, v = c.f(p, q);
    const form = c.s === "¬" ? `¬p` : `p ${c.s} q`;
    const pq = c.s === "¬" ? `<b>p</b> = «${a}» es <b>${VF(p)}</b>` : `<b>p</b> = «${a}» es <b>${VF(p)}</b><br><b>q</b> = «${b}» es <b>${VF(q)}</b>`;
    const expl = c.s === "∧" ? "«y» solo es verdadera si las dos partes lo son." : c.s === "∨" ? "«o» (inclusivo) es verdadera si al menos una parte lo es." : c.s === "→" ? "«si… entonces» solo es falsa cuando lo primero es verdadero y lo segundo falso." : "«no» invierte el valor de verdad.";
    out.push({ html: true, txt: `${form} con p=${VF(p)}, q=${VF(q)}`, p: `<div class="circuito"><code>${form}</code></div>${pq}<br>¿Es verdadera ${esc(c.s === "¬" ? c.txt(a) : c.txt(a, b))}?`, o: [v ? "Verdadera (V)" : "Falsa (F)", v ? "Falsa (F)" : "Verdadera (V)"], r: 0, e: expl });
  }
  return out;
}
function jVerdad(z) {
  quiz(z, preguntasLogica(), { titulo: "Circuito lógico", item: "verdad", n: 10, alTerminar: (ac, t) => { const pct = Math.round(ac / t * 100); if (pct >= 80) darInsignia("verdad"); return resultadoJuego("verdad", pct, `<p class="muted">Frege inventó la lógica moderna (1879); Wittgenstein popularizó las tablas de verdad en el Tractatus (1921). Hoy son los circuitos de tu celular.</p>`); } });
}

/* ---- 6. El velo de ignorancia (Rawls) ---- */
const VELO = [
  { tema: "💰 Ingresos mensuales (en monedas) de las cuatro familias de un pueblo",
    ops: [
      { n: "Igualdad total", v: [10, 10, 10, 10] },
      { n: "Mucho crecimiento, mucha desigualdad", v: [1, 3, 25, 120] },
      { n: "Desigualdad que favorece a todos", v: [12, 15, 20, 30] },
      { n: "Desigualdad moderada", v: [6, 9, 14, 50] }
    ], rawls: 2, util: 1 },
  { tema: "⚽ Minutos de cancha por semana para cuatro cursos del colegio",
    ops: [
      { n: "El que llegue primero se la queda", v: [0, 20, 60, 300] },
      { n: "Turnos iguales para todos", v: [90, 90, 90, 90] },
      { n: "Más para los mayores", v: [40, 60, 120, 160] },
      { n: "Iguales, más un extra para el curso que entrena para el torneo", v: [95, 95, 95, 140] }
    ], rawls: 3, util: 3 },
  { tema: "🎓 Cupos en la universidad pública para jóvenes de cuatro regiones",
    ops: [
      { n: "Solo por examen, sin apoyos", v: [2, 5, 20, 60] },
      { n: "Examen más apoyos para las regiones con menos oportunidades", v: [18, 20, 24, 30] },
      { n: "Sorteo al azar", v: [15, 15, 15, 15] },
      { n: "Solo para quien pueda pagar", v: [0, 1, 10, 70] }
    ], rawls: 1, util: 1 }
];
const QUIEN_ERES = ["la persona menos favorecida", "alguien de clase media baja", "alguien de clase media alta", "la persona más favorecida"];
function jVelo(z) {
  let i = 0, rawlsiano = 0; const elecciones = [];
  const barras = (v, mio = -1) => { const mx = Math.max(...v); return `<div class="barras">${v.map((x, k) => `<div class="barra-v ${k === mio ? "yo" : ""}"><i style="height:${Math.max(4, x / mx * 100)}%"></i><b>${x}</b><small>${k === mio ? "TÚ" : "P" + (k + 1)}</small></div>`).join("")}</div>`; };
  const pintar = () => {
    if (i >= VELO.length) return fin();
    const s = VELO[i];
    z.innerHTML = `<div class="card velo"><div class="hud"><span class="chip">Tras el velo · ${i + 1}/${VELO.length}</span></div>
      <div class="velo-tela">🙈 No sabes quién serás: rico o pobre, de qué región, de qué curso…</div>
      <h3>${esc(s.tema)}</h3><p class="muted">Elige las reglas. Cada barra es una persona (P1 a P4).</p>
      <div class="velo-ops">${s.ops.map((o, k) => `<button class="opcion velo-op" data-k="${k}"><b>${esc(o.n)}</b>${barras(o.v)}</button>`).join("")}</div></div>`;
    z.querySelectorAll("[data-k]").forEach(b => b.onclick = () => {
      const k = +b.dataset.k, o = s.ops[k], yo = Math.floor(Math.random() * 4);
      elecciones.push(`${s.tema.replace(/^\S+\s/, "")}: ${o.n}`);
      if (k === s.rawls) rawlsiano++;
      registrar("respuesta", "velo", `${s.tema}: ${o.n}`, k === s.rawls);
      sfx("tap");
      z.innerHTML = `<div class="card velo"><div class="velo-tela abierta">✨ ¡Se levanta el velo!</div>
        <p>Elegiste <b>${esc(o.n)}</b>. Te tocó ser <b>${QUIEN_ERES[yo]}</b>: recibes <b>${o.v[yo]}</b>.</p>${barras(o.v, yo)}
        <p class="aviso">${k === s.rawls ? "⚖️ Rawls estaría de acuerdo: con estas reglas, a la persona menos favorecida le va mejor que en cualquier otra opción." : `⚖️ Rawls habría elegido <b>${esc(s.ops[s.rawls].n)}</b>: allí el menos favorecido recibe ${s.ops[s.rawls].v[0]}, lo más que puede recibir.`}
        ${k === s.util && s.util !== s.rawls ? " Un utilitarista, que suma el total, sí podría preferir tu opción." : ""}</p>
        <button class="btn prim full" id="sig">${i + 1 < VELO.length ? "Siguiente sociedad ➜" : "Ver resultado"}</button></div>`;
      $("#sig").onclick = () => { i++; pintar(); };
    });
  };
  const fin = () => {
    registrar("reflexion", "velo", elecciones.join(" | "));
    darInsignia("velo");
    z.innerHTML = resultadoJuego("velo", 100, `<p>Coincidiste con Rawls en <b>${rawlsiano} de ${VELO.length}</b> sociedades.</p><p class="muted">El principio de diferencia: las desigualdades solo son justas si benefician a los más desfavorecidos. ¿Estás de acuerdo? No hay respuesta «correcta» obligatoria: discútelo en clase.</p>`);
  };
  pintar();
}

/* ---- 7. El registro de versiones (ordenar) ---- */
const VERSIONES = [
  { t: "v1.0 · Frege inventa la escritura lógica (Conceptografía).", d: "1879." },
  { t: "v1.1 · Russell resuelve el rey de Francia calvo.", d: "1905." },
  { t: "v2.0 · Wittgenstein publica el Tractatus.", d: "1921." },
  { t: "v2.1 · El Círculo de Viena publica su manifiesto.", d: "1929." },
  { t: "v2.2 · Popper: la ciencia debe poder fracasar.", d: "1934." },
  { t: "v3.0 · Turing: ¿pueden pensar las máquinas?", d: "1950." },
  { t: "v3.1 · Quine: Dos dogmas del empirismo.", d: "1951." },
  { t: "v4.0 · Kuhn: las revoluciones científicas.", d: "1962." },
  { t: "v5.0 · Rawls: Una teoría de la justicia.", d: "1971." },
  { t: "v5.1 · Searle: la habitación china.", d: "1980." }
];
function jVersiones(z) {
  ordenar(z, VERSIONES, { id: "versiones", insignia: "compilar", intro: "El «programa» de la filosofía analítica tiene un historial de versiones. Ordénalas de la más antigua a la más reciente.", cierre: "Un siglo de análisis: de la lógica pura a las máquinas que conversan y a la justicia." });
}

const JUEGOS_APP = [
  { id: "habitacion", e: "🀄", n: "La habitación china", d: "Responde en chino sin saber chino.", fn: jHabitacion },
  { id: "falsable", e: "🦢", n: "¿Se puede refutar?", d: "El cisne negro de Popper.", fn: jFalsable },
  { id: "realizativo", e: "💍", n: "¿Describe o hace?", d: "Palabras que hacen cosas.", fn: jRealiza },
  { id: "implicatura", e: "💬", n: "¿Qué quiso decir?", d: "Leer entre líneas con Grice.", fn: jImplica },
  { id: "verdad", e: "🔢", n: "El circuito lógico", d: "Tablas de verdad: ∧, ∨, →, ¬.", fn: jVerdad },
  { id: "velo", e: "⚖️", n: "El velo de ignorancia", d: "Diseña una sociedad justa.", fn: jVelo },
  { id: "versiones", e: "🧾", n: "El registro de versiones", d: "Ordena la historia.", fn: jVersiones }
];
