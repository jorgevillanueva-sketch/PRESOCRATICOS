/* ==========================================================================
   EXISTENCIA · Juegos exclusivos (el motor añade: Tribunal, ¿Quién lo dijo?,
   Vocabulario, Línea del tiempo y Examen final).
   clasificar(), ordenar() y quiz() vienen del motor común.
   ========================================================================== */

/* ---- 1. La roca de Sísifo: cada acierto sube la roca; cada error la hace rodar ---- */
function montanaSisifo(paso, meta) {
  const t = Math.max(0, Math.min(1, paso / meta));
  /* ladera de (20,190) a (250,40) */
  const x = 20 + t * 230, y = 190 - t * 150, ang = paso * 50;
  return `<svg viewBox="0 0 300 220" class="sisifo-svg" role="img" aria-label="La roca va por el paso ${paso} de ${meta}">
    <rect width="300" height="220" fill="#f3f1ec"/>
    <circle cx="250" cy="34" r="16" fill="none" stroke="#111" stroke-width="1.5" opacity=".5"/>
    <path d="M0 220 L0 196 L20 194 L250 40 L270 44 L300 70 L300 220 Z" fill="#111"/>
    <path d="M20 194 L250 40" stroke="#f3f1ec" stroke-width="1" stroke-dasharray="3 5" opacity=".5"/>
    ${Array.from({ length: meta + 1 }, (_, i) => { const u = i / meta; return `<circle cx="${20 + u * 230}" cy="${190 - u * 150 + 4}" r="1.6" fill="${i <= paso ? "#d7263d" : "#666"}"/>`; }).join("")}
    <g transform="translate(${x} ${y - 13})"><g transform="rotate(${ang})"><circle r="13" fill="#d7263d" stroke="#111" stroke-width="2"/><path d="M-6 -4 L3 -8 M-2 5 L7 2" stroke="#111" stroke-width="1.4" opacity=".6"/></g></g>
    <g transform="translate(${x - 22} ${y + 2}) rotate(-34)" stroke="#f3f1ec" stroke-width="3" stroke-linecap="round" fill="none"><circle cx="0" cy="-22" r="4" fill="#f3f1ec" stroke="none"/><path d="M0 -18 L0 -4 L-6 8 M0 -4 L6 8 M0 -14 L10 -12"/></g>
    ${paso >= meta ? `<text x="150" y="208" text-anchor="middle" font-family="'DM Serif Display',serif" font-style="italic" font-size="15" fill="#f3f1ec">Il faut imaginer Sisyphe heureux.</text>` : ""}
  </svg>`;
}
function jSisifo(z) {
  const META = 10, preg = barajar(PARADAS.flatMap(p => p.quiz.map(q => ({ ...q, quien: p.quien }))));
  let paso = 0, i = 0, intentos = 0, aciertos = 0;
  const pintar = (msg = "") => {
    if (paso >= META) return fin();
    const q = preg[i % preg.length], ops = barajar(q.o.map((t, k) => ({ t, ok: k === q.r })));
    z.innerHTML = `<div class="card sisifo">${montanaSisifo(paso, META)}
      <p class="muted" style="text-align:center;margin:.4rem 0">${msg || "Cada acierto sube la roca un paso. Cada error la hace rodar dos. Llega a la cima."}</p>
      <span class="chip">${esc(q.quien)}</span><h3>${esc(q.p)}</h3><div class="opciones-s">${ops.map((o, k) => `<button class="opcion" data-k="${k}">${esc(o.t)}</button>`).join("")}</div></div>`;
    z.querySelectorAll("[data-k]").forEach(b => b.onclick = () => {
      const o = ops[+b.dataset.k]; intentos++; i++;
      registrar("respuesta", "sisifo", q.p, o.ok);
      if (o.ok) { aciertos++; paso++; sfx("ok"); pintar(`✅ ¡Arriba! ${esc(q.e)}`); }
      else { paso = Math.max(0, paso - 2); sfx("mal"); pintar(`🪨 La roca rueda… Era: «${esc(q.o[q.r])}».`); }
    });
  };
  const fin = () => {
    darInsignia("sisifo");
    const pct = Math.round(aciertos / intentos * 100);
    z.innerHTML = `<div class="card sisifo">${montanaSisifo(META, META)}<h2 style="text-align:center">¡En la cima!</h2>
      <p>Llegaste en <b>${intentos}</b> intentos. Mañana la roca estará otra vez abajo… y eso no es una derrota. «La lucha misma hacia las cumbres basta para llenar un corazón de hombre» (Camus).</p></div>` + resultadoJuego("sisifo", pct);
  };
  pintar();
}

/* ---- 2. ¿Buena o mala fe? (Sartre) ---- */
const MALAFE = [
  { t: "«Así soy yo, no puedo cambiar».", k: 0, e: "Mala fe: se presenta como una cosa con naturaleza fija." },
  { t: "«No estudié porque mis papás no me obligaron».", k: 0, e: "Mala fe: culpa a otros de su propia elección." },
  { t: "«Todos lo hacían, yo solo seguí al grupo».", k: 0, e: "Mala fe: se esconde en el «se» impersonal." },
  { t: "Un estudiante que actúa como el «payaso de la clase» aunque ya no quiere, porque todos lo esperan.", k: 0, e: "Mala fe: como el camarero, se esconde en un papel." },
  { t: "«Es mi signo zodiacal: por eso soy impuntual».", k: 0, e: "Mala fe: atribuye a un destino lo que es elección." },
  { t: "«Me equivoqué al gritarle; fue mi decisión y le voy a pedir perdón».", k: 1, e: "Buena fe: asume la responsabilidad." },
  { t: "«Mis papás querían que fuera médica, pero elijo estudiar música y asumo el riesgo».", k: 1, e: "Autenticidad: elige su proyecto." },
  { t: "«Soy tímido, pero puedo decidir hablar en la exposición».", k: 1, e: "Reconoce su situación sin convertirla en excusa." },
  { t: "«Nadie me obliga a reenviar ese meme ofensivo; si lo hago, es cosa mía».", k: 1, e: "Asume su libertad." },
  { t: "«No tengo todas las opciones, pero entre las que tengo, elijo esta».", k: 1, e: "Libertad en situación." }
];
function jMalafe(z) {
  clasificar(z, MALAFE, [{ n: "Mala fe", e: "🙈", c: "#111111" }, { n: "Buena fe", e: "🗽", c: "#d7263d" }],
    { id: "malafe", titulo: "¿Buena o mala fe?", insignia: "malafe", intro: "Sartre: la mala fe es mentirse a uno mismo para huir de la libertad. ¿Quién asume su libertad y quién se esconde?" });
}

/* ---- 3. Entre paréntesis (Husserl): ¿describe o presupone? ---- */
const EPOJE = [
  { t: "«Veo una mancha roja, brillante, con forma redondeada».", k: 0, e: "Describe lo que aparece." },
  { t: "«La música me llega como una melodía que se va desplegando en el tiempo».", k: 0, e: "Describe la vivencia del tiempo (Husserl la estudió)." },
  { t: "«Del dado solo veo tres caras, pero lo percibo como un cubo entero».", k: 0, e: "Describe la co-percepción de lo no visto." },
  { t: "«Siento el frío del agua en las manos y cómo se me encoge la piel».", k: 0, e: "Describe la experiencia corporal." },
  { t: "«Recuerdo la casa de mi abuela: el olor a café y el patio con matas».", k: 0, e: "Describe un recuerdo como recuerdo." },
  { t: "«El rojo es en realidad una onda de 700 nanómetros».", k: 1, e: "Presupone una teoría física: hay que ponerla entre paréntesis." },
  { t: "«Esa música es mala porque es de otro país».", k: 1, e: "Prejuicio: no describe la experiencia." },
  { t: "«El dado no existe: es una ilusión de mi cerebro».", k: 1, e: "Teoría metafísica, no descripción." },
  { t: "«El agua fría es mala para la salud».", k: 1, e: "Juicio previo que no describe la vivencia." },
  { t: "«Los recuerdos son solo conexiones neuronales».", k: 1, e: "Teoría científica, útil, pero no es la descripción del recuerdo." }
];
function jEpoje(z) {
  clasificar(z, EPOJE, [{ n: "Describe el fenómeno", e: "🔎", c: "#4f7396" }, { n: "Presupone una teoría", e: "📦", c: "#6b6b6b" }],
    { id: "epoje", titulo: "Entre paréntesis", insignia: "epoje", intro: "Husserl: para volver a las cosas mismas, pon entre paréntesis teorías y prejuicios, y describe lo que aparece. ¿Qué frase describe y cuál presupone?" });
}

/* ---- 4. ¿Esencia o existencia? (Sartre: el cortapapeles) ---- */
const ESENCIA = [
  { t: "Un cortapapeles: alguien lo diseñó antes de fabricarlo.", k: 0, e: "Su esencia (para qué sirve) precede a su existencia." },
  { t: "Un celular: el ingeniero hizo el plano antes de producirlo.", k: 0, e: "Objeto fabricado según un plan." },
  { t: "«Naciste para ser obediente: así eres por naturaleza».", k: 0, e: "Esencialismo: supone una naturaleza fija." },
  { t: "«Las mujeres son por naturaleza más débiles».", k: 0, e: "Esencialismo que Beauvoir critica." },
  { t: "«Tu destino ya está escrito».", k: 0, e: "La esencia antes de la existencia." },
  { t: "Una persona que decide cambiar de carrera a los 40 años.", k: 1, e: "Se hace a sí misma con sus actos." },
  { t: "Un joven que, viniendo de un barrio difícil, elige convertirse en líder comunitario.", k: 1, e: "No es lo que hicieron de él: es lo que hace con ello." },
  { t: "«Todavía no sé quién soy: lo voy descubriendo al elegir».", k: 1, e: "La existencia precede a la esencia." },
  { t: "Un exguerrillero que elige firmar la paz y estudiar.", k: 1, e: "Se redefine por sus actos." },
  { t: "«Soy lo que hago, no lo que dicen que soy».", k: 1, e: "Sartre en una frase." }
];
function jEsencia(z) {
  clasificar(z, ESENCIA, [{ n: "Esencia primero", e: "✂️", c: "#6b6b6b" }, { n: "Existencia primero", e: "🚶", c: "#d7263d" }],
    { id: "esencia", titulo: "¿Cortapapeles o persona?", insignia: "esencia", intro: "Sartre: en los objetos fabricados, la esencia precede a la existencia; en el ser humano, la existencia precede a la esencia. ¿Qué es cada caso?" });
}

/* ---- 5. Yo y mi circunstancia (Ortega): reflexión guiada ---- */
const CIRCUNS = [
  ["🏘️", "Mi lugar", "¿Dónde vives? ¿Qué tiene de especial tu barrio, tu pueblo o tu vereda?"],
  ["🕰️", "Mi época", "¿Qué hace distinta a tu generación de la de tus padres o abuelos?"],
  ["👨‍👩‍👧", "Mi gente", "¿Quiénes te formaron? ¿Qué te dejaron?"],
  ["🧭", "Mi proyecto", "Ortega dice que hay que «salvar» la circunstancia: ¿qué harías tú por la tuya?"]
];
function jCircunstancia(z) {
  z.innerHTML = `<div class="card circ"><p class="muted">«Yo soy yo y mi circunstancia, y si no la salvo a ella no me salvo yo» (Ortega, 1914). Responde con una o dos frases en cada casilla. Tu profe podrá leerlo.</p>
    ${CIRCUNS.map(([e, n, p], k) => `<label class="circ-c"><span class="circ-e">${e}</span><b>${n}</b><small class="muted">${p}</small><textarea id="c${k}" rows="2" maxlength="400"></textarea></label>`).join("")}
    <button class="btn prim full" id="hecho">Componer mi circunstancia 🌄</button></div>`;
  $("#hecho").onclick = () => {
    const r = CIRCUNS.map((_, k) => $("#c" + k).value.trim());
    if (r.filter(x => x.length >= 8).length < 3) return toast("Escribe al menos tres respuestas (con algo de detalle)");
    registrar("reflexion", "circunstancia", CIRCUNS.map(([, n], k) => `${n}: ${r[k]}`).join(" | "));
    darInsignia("circunstancia");
    z.innerHTML = `<div class="card circ-final"><div class="circ-sello">YO</div>
      ${CIRCUNS.map(([e, n], k) => r[k] ? `<p><b>${e} ${n}.</b> ${esc(r[k])}</p>` : "").join("")}
      <p class="cita-final">Yo soy yo <i>y</i> todo esto. Y si no lo salvo, no me salvo yo.</p></div>` + resultadoJuego("circunstancia", 100, `<p class="muted">Guardado en tu diario de reflexiones.</p>`);
  };
}

/* ---- 6. ¿Pensar u obedecer? (Arendt) ---- */
const BANAL = [
  { t: "Un funcionario firma una orden injusta porque «el jefe lo mandó».", k: 0, e: "Obediencia sin pensar: el riesgo que Arendt describe." },
  { t: "Un estudiante comparte un rumor humillante porque «todos lo hacen».", k: 0, e: "Se pierde en el grupo sin juzgar." },
  { t: "Un empleado repite «no es mi problema» mientras ve un abuso.", k: 0, e: "Indiferencia: no se pone en el lugar del otro." },
  { t: "Alguien habla solo con frases hechas y lemas que no ha pensado.", k: 0, e: "Clichés: como Eichmann, según Arendt." },
  { t: "Un soldado se niega a disparar contra civiles desarmados.", k: 1, e: "Juzga por sí mismo, aunque desobedezca." },
  { t: "Una estudiante pregunta «¿esto está bien?» antes de unirse a una burla.", k: 1, e: "Dialoga consigo misma: eso es pensar." },
  { t: "Un vecino denuncia una injusticia aunque le traiga problemas.", k: 1, e: "Responsabilidad personal." },
  { t: "Alguien lee varias fuentes antes de reenviar una noticia.", k: 1, e: "Juicio propio frente a la masa." },
  { t: "Una empleada se niega a falsificar un documento aunque se lo ordenen.", k: 1, e: "Pensar puede ser desobedecer." }
];
function jBanal(z) {
  clasificar(z, BANAL, [{ n: "Obediencia sin pensar", e: "🧱", c: "#111111" }, { n: "Pensar por sí mismo", e: "🧠", c: "#2f6b5a" }],
    { id: "banalidad", titulo: "¿Pensar u obedecer?", insignia: "banalidad", n: 9, intro: "Arendt: el mal puede venir de quien no piensa y solo obedece. ¿Quién piensa por sí mismo y quién se convierte en pieza de la máquina?" });
}

/* ---- 7. La obra en cuatro actos (ordenar) ---- */
const OBRA = [
  { t: "Husserl publica las Investigaciones lógicas: «¡a las cosas mismas!».", d: "1900-1901." },
  { t: "Unamuno publica Del sentimiento trágico de la vida.", d: "1912." },
  { t: "Ortega escribe «Yo soy yo y mi circunstancia».", d: "1914." },
  { t: "Heidegger publica Ser y tiempo.", d: "1927." },
  { t: "María Zambrano parte al exilio.", d: "1939." },
  { t: "Camus publica El mito de Sísifo.", d: "1942." },
  { t: "Beauvoir publica El segundo sexo.", d: "1949." },
  { t: "Arendt asiste al juicio de Eichmann en Jerusalén.", d: "1961." },
  { t: "Sartre rechaza el Premio Nobel.", d: "1964." },
  { t: "Zambrano recibe el Premio Cervantes.", d: "1988." }
];
function jObra(z) {
  ordenar(z, OBRA, { id: "obra", insignia: "obra", intro: "Pon en orden las escenas de esta obra en cuatro actos, de la más antigua a la más reciente.", cierre: "Un siglo de pensamiento entre dos guerras mundiales, exilios y revoluciones: la existencia nunca fue un tema abstracto." });
}

const JUEGOS_APP = [
  { id: "sisifo", e: "🪨", n: "La roca de Sísifo", d: "Sube la roca a la cima respondiendo.", fn: jSisifo },
  { id: "malafe", e: "🎭", n: "¿Buena o mala fe?", d: "Sartre y las excusas.", fn: jMalafe },
  { id: "epoje", e: "🔎", n: "Entre paréntesis", d: "Describe como Husserl.", fn: jEpoje },
  { id: "esencia", e: "✂️", n: "¿Cortapapeles o persona?", d: "La existencia precede a la esencia.", fn: jEsencia },
  { id: "circunstancia", e: "🌄", n: "Yo y mi circunstancia", d: "Escribe tu circunstancia con Ortega.", fn: jCircunstancia },
  { id: "banalidad", e: "⚖️", n: "¿Pensar u obedecer?", d: "La lección de Arendt.", fn: jBanal },
  { id: "obra", e: "🎬", n: "La obra en cuatro actos", d: "Ordena las escenas.", fn: jObra }
];
