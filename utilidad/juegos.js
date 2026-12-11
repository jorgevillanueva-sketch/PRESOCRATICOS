/* ==========================================================================
   UTILIDAD · Juegos exclusivos (el motor añade: Tribunal, ¿Quién lo dijo?,
   Vocabulario, Línea del tiempo y Examen final).
   clasificar(), ordenar() y quiz() vienen del motor común.
   ========================================================================== */

/* ---- 1. El dilema del tranvía (sin respuesta «correcta») ----
   Philippa Foot (1967) planteó el caso del conductor del tranvía; Judith
   Jarvis Thomson (1976, 1985) añadió el del puente y otras variantes.
   Aquí se usan para comparar el razonamiento utilitarista (consecuencias)
   con el razonamiento por deberes y derechos (como el de Kant). */
const TRANVIA = [
  { e: "🚋", t: "La palanca", d: "Un tranvía sin frenos va hacia cinco personas atadas a la vía. Puedes mover una palanca y desviarlo a otra vía, donde hay una sola persona.",
    a: "Muevo la palanca", b: "No hago nada", u: "a",
    ua: "Un utilitarista diría: cinco vidas pesan más que una. Es la decisión que más bienestar conserva.",
    db: "Quien razona por deberes duda: desviar el tranvía es causar tú la muerte de alguien. Aun así, muchas personas que razonan por deberes aceptan mover la palanca en este caso." },
  { e: "🌉", t: "El puente", d: "Estás en un puente sobre la vía. La única forma de frenar el tranvía y salvar a las cinco personas es empujar a un desconocido muy corpulento a la vía.",
    a: "Lo empujo", b: "No lo empujo", u: "a",
    ua: "El cálculo es el mismo que en la palanca: una vida contra cinco. Un utilitarista estricto empujaría.",
    db: "Aquí casi todos dicen que no: sería usar a una persona solo como un medio, algo que Kant prohíbe. ¿Por qué cambia tanto nuestra intuición si los números son iguales?" },
  { e: "🏥", t: "El cirujano", d: "Cinco pacientes morirán si no reciben un trasplante hoy. Llega un visitante sano y compatible con todos. Nadie se enteraría si el cirujano lo usara como donante.",
    a: "Usar al visitante", b: "Respetar al visitante", u: "a",
    ua: "Un utilitarista ingenuo diría que sí. Pero Mill y muchos utilitaristas responden que no: si los hospitales hicieran eso, nadie confiaría en ellos y la infelicidad general sería enorme.",
    db: "Su vida y su cuerpo son suyos: tiene derechos que ningún cálculo puede saltarse. Este caso muestra los límites de sumar y restar vidas." },
  { e: "🚑", t: "El conductor de ambulancia", d: "Llevas a un herido grave. Si te pasas un semáforo en rojo a alta velocidad llegas a tiempo, pero pones en riesgo a peatones y otros conductores.",
    a: "Me lo paso", b: "Respeto el semáforo", u: "a",
    ua: "Un utilitarista compara riesgos: si salvar una vida casi segura supera un riesgo pequeño, se justifica. Por eso las leyes de tránsito permiten a las ambulancias, con sirena y precaución, ciertas excepciones.",
    db: "Las normas protegen a todos por igual. Por eso la excepción debe estar prevista por la ley (sirenas, luces, prelación) y no decidirse al capricho de cada conductor." },
  { e: "📷", t: "La cámara de fotomultas", d: "Una ciudad puede poner cámaras que multan automáticamente. Bajan los accidentes, pero algunas no están señalizadas y la multa llega a quien no conducía.",
    a: "Las instalo igual", b: "Solo si respetan el debido proceso", u: "a",
    ua: "El utilitarista mira el resultado: menos muertes en las vías. Pero también cuenta la infelicidad de multas injustas y la desconfianza hacia las autoridades.",
    db: "Un Estado de derecho exige reglas previas, señalización y derecho de defensa. En Colombia, la Corte Constitucional (sentencia C-038 de 2020) dijo que la multa debe imponerse a quien cometió la infracción, no automáticamente al dueño del vehículo." },
  { e: "💊", t: "La vacuna escasa", d: "Hay pocas dosis de una vacuna. Puedes dárselas a los mayores, que corren más riesgo de morir, o a los jóvenes, que contagian más.",
    a: "A quien salva más vidas en total", b: "A quien está en mayor peligro", u: "a",
    ua: "El utilitarista busca el mayor bien: si vacunar a quienes contagian más protege a más gente, esa es la opción.",
    db: "Otra mirada (por deberes o por justicia) prioriza a los más vulnerables: cada persona tiene igual derecho a ser protegida. Muchos países combinaron ambos criterios." }
];
function jTranvia(z) {
  let i = 0, util = 0;
  const pintar = () => {
    const c = TRANVIA[i];
    z.innerHTML = `<div class="tranvia card">
      <div class="tr-cab"><span class="tr-n">Dilema ${i + 1} de ${TRANVIA.length}</span><span class="tr-e">${c.e}</span></div>
      <h3>${esc(c.t)}</h3><p>${esc(c.d)}</p>
      <div class="tr-vias"><button class="btn prim full" data-x="a">${esc(c.a)}</button><button class="btn sec full" data-x="b">${esc(c.b)}</button></div>
      <p class="muted" style="font-size:.8rem;margin-top:.6rem">No hay respuesta correcta: hay razones. Elige y mira cómo pensaría cada tradición.</p></div>`;
    z.querySelectorAll("[data-x]").forEach(b => b.onclick = () => {
      const x = b.dataset.x; if (x === c.u) util++;
      sfx("tic"); registrar("respuesta", "tranvia", c.t + ": " + (x === "a" ? c.a : c.b));
      z.innerHTML = `<div class="tranvia card"><div class="tr-cab"><span class="tr-n">Dilema ${i + 1} de ${TRANVIA.length}</span><span class="tr-e">${c.e}</span></div>
        <h3>${esc(c.t)}</h3><p>Elegiste: <b>${esc(x === "a" ? c.a : c.b)}</b></p>
        <div class="tr-voz u"><b>🔴 Utilitarismo (Bentham, Mill)</b><p>${esc(c.ua)}</p></div>
        <div class="tr-voz d"><b>⚪ Deberes y derechos (Kant)</b><p>${esc(c.db)}</p></div>
        <button class="btn prim full" id="sig">${i + 1 < TRANVIA.length ? "Siguiente dilema 🚋" : "Ver mi perfil"}</button></div>`;
      $("#sig").onclick = () => { i++; if (i < TRANVIA.length) pintar(); else fin(); };
    });
  };
  const fin = () => {
    const pct = Math.round(util / TRANVIA.length * 100);
    darInsignia("tranvia");
    const perfil = pct >= 67 ? "Tu brújula se inclina hacia las <b>consecuencias</b>: piensas como Bentham y Mill." : pct <= 33 ? "Tu brújula se inclina hacia los <b>deberes y derechos</b>: piensas más como Kant." : "Tu brújula está <b>dividida</b>: como casi todo el mundo, a veces cuentas consecuencias y a veces defiendes límites que no se cruzan.";
    z.innerHTML = `<div class="card tranvia"><div style="font-size:3rem;text-align:center">🧭</div><h2 style="text-align:center">Tu perfil moral</h2>
      <div class="tr-barra"><span style="width:${pct}%"></span></div><p class="muted" style="display:flex;justify-content:space-between;font-size:.8rem"><span>⚪ Deberes</span><span>Consecuencias 🔴</span></p>
      <p>${perfil}</p><p class="muted">El dilema del tranvía lo planteó la filósofa británica Philippa Foot en 1967; Judith Jarvis Thomson inventó el caso del puente. Discute tus elecciones con tu curso: ¿qué principio usaste en cada caso?</p></div>` + resultadoJuego("tranvia", 100, `<p class="muted">Completaste los ${TRANVIA.length} dilemas. Aquí no se gana por acertar, sino por pensar.</p>`);
  };
  pintar();
}

/* ---- 2. ¿Teológico, metafísico o positivo? (Comte) ---- */
const ESTADOS = [
  { t: "«El trueno es la voz de un dios enojado».", k: 0, e: "Teológico: un ser sobrenatural lo causa." },
  { t: "«La enfermedad es un castigo divino».", k: 0, e: "Teológico." },
  { t: "«El volcán hace erupción porque los espíritus de la montaña están furiosos».", k: 0, e: "Teológico." },
  { t: "«La planta crece porque tiene una fuerza vital oculta».", k: 1, e: "Metafísico: una entidad abstracta." },
  { t: "«El opio duerme porque tiene una virtud dormitiva».", k: 1, e: "Metafísico: Molière se burló de esta explicación." },
  { t: "«La naturaleza aborrece el vacío».", k: 1, e: "Metafísico: se atribuye una intención a «la naturaleza»." },
  { t: "«La lluvia cae cuando el vapor de agua se enfría y se condensa».", k: 2, e: "Positivo: una ley comprobable." },
  { t: "«La enfermedad la causa una bacteria que se ve al microscopio».", k: 2, e: "Positivo: hecho observable." },
  { t: "«Los accidentes aumentan un 30 % cuando llueve, según los datos de tránsito».", k: 2, e: "Positivo: relaciona hechos medidos." },
  { t: "«El volcán hace erupción por la presión del magma, que medimos con sismógrafos».", k: 2, e: "Positivo." }
];
function jEstados(z) {
  clasificar(z, ESTADOS, [{ n: "Teológico", e: "⛪", c: "#8a6d1f" }, { n: "Metafísico", e: "🌀", c: "#6b6b8a" }, { n: "Positivo", e: "🔬", c: "#f2a900" }],
    { id: "estados", titulo: "¿Teológico, metafísico o positivo?", insignia: "estados", intro: "Comte dice que todo saber pasa por tres estados. ¿En qué estado está cada explicación?" });
}

/* ---- 3. La calculadora de la felicidad (Bentham y Mill) ---- */
const CALCULO = [
  { p: "Según Bentham, ¿cuál de estas NO es una dimensión del cálculo felicífico?", o: ["La belleza", "La intensidad", "La duración", "La certeza"], r: 0, e: "Bentham mide intensidad, duración, certeza, cercanía, fecundidad, pureza y extensión." },
  { p: "Un placer de un minuto muy intenso y uno suave que dura un año. Bentham diría que hay que considerar…", o: ["La intensidad y la duración", "Solo la intensidad", "Solo lo que diga la ley", "Nada: los placeres no se comparan"], r: 0, e: "Ambas cuentan en el cálculo." },
  { p: "¿Qué significa la «extensión» de un placer?", o: ["A cuántas personas afecta", "Cuánto mide", "Cuánto cuesta", "Cuánto dura"], r: 0, e: "La mayor felicidad del mayor número." },
  { p: "Una fiesta que te divierte hoy, pero te deja enfermo mañana, tiene poca…", o: ["Pureza: trae dolores después", "Intensidad", "Cercanía", "Extensión"], r: 0, e: "Un placer «puro» no viene seguido de dolor." },
  { p: "Para Mill, ¿qué vale más: un placer intelectual o uno corporal de la misma cantidad?", o: ["El intelectual: es de mayor calidad", "El corporal", "Valen lo mismo", "Ninguno"], r: 0, e: "Placeres superiores (El utilitarismo, cap. II)." },
  { p: "Una nueva carretera beneficia a 100.000 personas, pero desplaza a 50 familias sin compensarlas. ¿Qué crítica se le hace al utilitarismo con este caso?", o: ["Puede sacrificar a minorías por la mayoría", "Que es muy caro", "Que no usa números", "Ninguna"], r: 0, e: "Por eso Mill añadió derechos y el principio del daño." },
  { p: "«Cada uno cuenta por uno, y nadie por más de uno». ¿Qué principio expresa?", o: ["Igualdad o imparcialidad", "Egoísmo", "Jerarquía", "Azar"], r: 0, e: "Tu felicidad no vale más que la de otro." },
  { p: "¿Qué herramienta actual de los gobiernos se parece al cálculo felicífico?", o: ["El análisis costo-beneficio", "El horóscopo", "La lotería", "El himno nacional"], r: 0, e: "Se usa para evaluar obras y políticas públicas." },
  { p: "Bentham incluye a los animales en el cálculo porque…", o: ["Pueden sufrir", "Pueden hablar", "Son útiles", "Votan"], r: 0, e: "IPML, cap. XVII, nota." },
  { p: "¿Quién decide si un placer es superior, según Mill?", o: ["Quien ha conocido ambos", "La mayoría", "El gobierno", "El mercado"], r: 0, e: "El juez competente." }
];
function jCalculo(z) {
  quiz(z, CALCULO, { titulo: "La calculadora de la felicidad", item: "calculo", n: 8, alTerminar: (ac, t) => { const pct = Math.round(ac / t * 100); if (pct >= 80) darInsignia("calculo"); return resultadoJuego("calculo", pct, `<p class="muted">Bentham soñaba con medir la felicidad. ¿Se puede? Los economistas del bienestar todavía lo intentan.</p>`); } });
}

/* ---- 4. ¿Se puede prohibir? (principio del daño de Mill) ---- */
const DANO = [
  { t: "Conducir a 120 km/h en una zona escolar.", k: 0, e: "Pone en riesgo a otros: se puede prohibir." },
  { t: "Conducir después de beber alcohol.", k: 0, e: "Daño probable a terceros." },
  { t: "Fumar dentro de un bus lleno de gente.", k: 0, e: "El humo afecta a los demás." },
  { t: "Difundir fotos íntimas de otra persona sin su permiso.", k: 0, e: "Daño grave a otro." },
  { t: "Poner música a todo volumen a las 3 a. m. en un edificio.", k: 0, e: "Afecta el descanso de los vecinos." },
  { t: "Teñirte el pelo de azul.", k: 1, e: "Solo te afecta a ti: libre desarrollo de la personalidad." },
  { t: "Leer un libro que a muchos les parece escandaloso.", k: 1, e: "Libertad de pensamiento." },
  { t: "Practicar una religión minoritaria (o ninguna).", k: 1, e: "Libertad de conciencia." },
  { t: "Comer mucha comida chatarra en tu casa.", k: 1, e: "Puede dañarte a ti, pero según Mill no justifica obligarte (sí aconsejarte)." },
  { t: "Expresar en público una opinión política impopular.", k: 1, e: "Libertad de expresión: ni la mayoría puede silenciarla." }
];
function jDano(z) {
  clasificar(z, DANO, [{ n: "Se puede limitar", e: "🚫", c: "#dc241f" }, { n: "Es asunto tuyo", e: "🗽", c: "#0b6bcb" }],
    { id: "dano", titulo: "¿Se puede prohibir?", insignia: "dano", intro: "Mill: el poder solo puede limitar la libertad de alguien para evitar un daño a otros. Aplica el principio del daño (y luego discute los casos difíciles)." });
}

/* ---- 5. ¿Qué diferencia hace? (máxima pragmática) ---- */
const PRAGMA = [
  { t: "Discutir si un medicamento cura la gripe más rápido que otro.", k: 0, e: "Diferencia práctica: se puede probar y cambia lo que haces." },
  { t: "Discutir si conviene estudiar con pausas cada 25 minutos.", k: 0, e: "Se puede ensayar y medir resultados." },
  { t: "Decidir si una ruta de bus es más rápida por la avenida o por la carrera.", k: 0, e: "Los efectos se comprueban." },
  { t: "Saber si un material es «duro»: si casi nada lo raya.", k: 0, e: "El ejemplo de Peirce." },
  { t: "Debatir si el sol sale porque gira la Tierra o porque gira el sol, para planear un viaje espacial.", k: 0, e: "Para la navegación espacial, sí hace diferencia." },
  { t: "Discutir si una ardilla que gira alrededor de un árbol «da la vuelta» a un hombre que también gira.", k: 1, e: "El famoso ejemplo de James (Pragmatismo, lección II): depende solo de qué entiendas por «dar la vuelta»." },
  { t: "Discutir si tu rojo es «el mismo» rojo que ve tu amigo, si ambos llaman rojo a las mismas cosas.", k: 1, e: "Para un pragmatista, si no cambia nada en la práctica, la disputa es verbal." },
  { t: "Pelear sobre si es «galleta» o «galletica» lo que se comen igual.", k: 1, e: "Disputa de palabras." },
  { t: "Debatir si el mundo fue creado hace cinco minutos con todos nuestros recuerdos incluidos.", k: 1, e: "Ningún hecho posible lo distinguiría (ejemplo de Russell)." }
];
function jPragma(z) {
  clasificar(z, PRAGMA, [{ n: "Hace diferencia práctica", e: "🧪", c: "#0b6bcb" }, { n: "Disputa vacía", e: "💨", c: "#8b95a3" }],
    { id: "pragmatico", titulo: "¿Qué diferencia hace?", insignia: "pragmatico", n: 9, intro: "Peirce y James: si una discusión no produce ninguna diferencia práctica concebible, es vacía. ¿Cuál es cada una? (Ojo: algunas dependen del contexto.)" });
}

/* ---- 6. Darwin: ¿mito o realidad? ---- */
const EVOLUCION = [
  { t: "Darwin viajó en el Beagle y pasó por las Galápagos.", k: 0, e: "Realidad: 1835." },
  { t: "Wallace llegó a la idea de la selección natural por su cuenta.", k: 0, e: "Realidad: lo presentaron juntos en 1858." },
  { t: "Las bacterias pueden volverse resistentes a los antibióticos por selección natural.", k: 0, e: "Realidad: evolución observable hoy." },
  { t: "La expresión «supervivencia del más apto» la acuñó Herbert Spencer.", k: 0, e: "Realidad: en 1864." },
  { t: "Los seres humanos compartimos antepasados con los demás primates.", k: 0, e: "Realidad: antepasados comunes." },
  { t: "Darwin dijo que los humanos descienden de los chimpancés actuales.", k: 1, e: "Mito: compartimos un antepasado común; no venimos de los chimpancés de hoy." },
  { t: "«El más apto» significa el más fuerte o el más agresivo.", k: 1, e: "Mito: significa el mejor adaptado al ambiente." },
  { t: "La evolución tiene una meta: llegar al ser humano.", k: 1, e: "Mito: la evolución no tiene un plan predeterminado." },
  { t: "La teoría de Darwin justifica que los ricos dominen a los pobres.", k: 1, e: "Mito: eso es darwinismo social, una mala aplicación." },
  { t: "Un animal cambia en vida y pasa ese cambio a sus crías (la jirafa estira el cuello).", k: 1, e: "Mito: es la idea de Lamarck, no la selección natural." }
];
function jEvolucion(z) {
  clasificar(z, EVOLUCION, [{ n: "Realidad", e: "✅", c: "#2e7d32" }, { n: "Mito", e: "❌", c: "#dc241f" }],
    { id: "evolucion", titulo: "Darwin: ¿mito o realidad?", insignia: "evolucion", intro: "Sobre Darwin circulan muchas ideas falsas. Separa lo que dicen los hechos de lo que dice el mito." });
}

/* ---- 7. El viaje de las ideas (ordenar) ---- */
const VIAJE = [
  { t: "Bentham publica su Introducción a los principios de la moral y la legislación.", d: "1789." },
  { t: "Bolívar prohíbe enseñar a Bentham en las universidades.", d: "1828." },
  { t: "Comte publica el primer tomo del Curso de filosofía positiva.", d: "1830." },
  { t: "Darwin publica El origen de las especies.", d: "1859." },
  { t: "Barreda funda la Escuela Nacional Preparatoria en México.", d: "1867." },
  { t: "Peirce publica Cómo aclarar nuestras ideas.", d: "1878." },
  { t: "Jane Addams funda Hull-House en Chicago.", d: "1889." },
  { t: "James publica Pragmatismo.", d: "1907." },
  { t: "Addams recibe el Premio Nobel de la Paz.", d: "1931." },
  { t: "La Universidad del Rosario levanta su prohibición de Bentham.", d: "2002." }
];
function jViaje(z) {
  ordenar(z, VIAJE, { id: "recorrido", insignia: "recorrido", intro: "Ordena las paradas del viaje de las ideas, de la más antigua a la más reciente.", cierre: "De Londres a Bogotá, de París a Río, de Cambridge a Chicago: las ideas también viajan en red." });
}

const JUEGOS_APP = [
  { id: "tranvia", e: "🚋", n: "El dilema del tranvía", d: "Seis dilemas sin respuesta fácil.", fn: jTranvia },
  { id: "estados", e: "🔭", n: "¿Teológico, metafísico o positivo?", d: "Los tres estados de Comte.", fn: jEstados },
  { id: "calculo", e: "🧮", n: "La calculadora de la felicidad", d: "Bentham contra Mill.", fn: jCalculo },
  { id: "dano", e: "🗽", n: "¿Se puede prohibir?", d: "El principio del daño.", fn: jDano },
  { id: "pragmatico", e: "🧪", n: "¿Qué diferencia hace?", d: "La máxima pragmática.", fn: jPragma },
  { id: "evolucion", e: "🐢", n: "Darwin: ¿mito o realidad?", d: "Separa los hechos de los mitos.", fn: jEvolucion },
  { id: "recorrido", e: "🛤️", n: "El viaje de las ideas", d: "Ordena las paradas.", fn: jViaje }
];
