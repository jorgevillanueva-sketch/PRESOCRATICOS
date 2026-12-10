/* ==========================================================================
   SOSPECHA · Juegos exclusivos (el motor añade: Tribunal, ¿Quién lo dijo?,
   Vocabulario, Línea del tiempo y Examen final).
   clasificar(), ordenar() y quiz() vienen del motor común.
   ========================================================================== */

/* ---- 1. ¿Quién es el sospechoso? (Marx, Nietzsche o Freud) ---- */
const SOSPECHOSOS = [
  { t: "Sospecha de que las ideas dominantes son las de la clase dominante.", k: 0, e: "Marx: la ideología." },
  { t: "Dice que el obrero, cuanto más produce, más pobre es.", k: 0, e: "Marx, Manuscritos de 1844." },
  { t: "Quiere transformar el mundo, no solo interpretarlo.", k: 0, e: "Marx, tesis 11." },
  { t: "Escribió El capital en el Museo Británico.", k: 0, e: "Marx, en Londres." },
  { t: "Sospecha de que la moral nació del resentimiento.", k: 1, e: "Nietzsche, Genealogía de la moral." },
  { t: "Anuncia que Dios ha muerto y que lo hemos matado.", k: 1, e: "Nietzsche, La gaya ciencia § 125." },
  { t: "Propone el eterno retorno y el amor fati.", k: 1, e: "Nietzsche, Zaratustra." },
  { t: "Fue profesor de filología en Basilea a los 24 años.", k: 1, e: "Nietzsche." },
  { t: "Sospecha de que el yo no es dueño en su propia casa.", k: 2, e: "Freud." },
  { t: "Cree que los sueños realizan deseos disfrazados.", k: 2, e: "Freud, La interpretación de los sueños." },
  { t: "Divide la mente en ello, yo y superyó.", k: 2, e: "Freud, El yo y el ello (1923)." },
  { t: "Huyó de Viena a Londres en 1938.", k: 2, e: "Freud." }
];
function jSospechoso(z) {
  clasificar(z, SOSPECHOSOS, [{ n: "Marx", e: "📕", c: "#c0392b" }, { n: "Nietzsche", e: "🏮", c: "#7b2d5b" }, { n: "Freud", e: "🛋️", c: "#1f7a6d" }],
    { id: "sospechoso", titulo: "¿Quién es el sospechoso?", insignia: "sospechoso", intro: "Paul Ricoeur llamó a Marx, Nietzsche y Freud «maestros de la sospecha». Lee cada pista y señala al sospechoso." });
}

/* ---- 2. Los tres estadios de Kierkegaard ---- */
const ESTADIOS = [
  { t: "Cambia de pareja cada mes para no aburrirse.", k: 0, e: "Estético: placer y novedad." },
  { t: "Vive para la próxima fiesta y odia la rutina.", k: 0, e: "Estético: huir del aburrimiento." },
  { t: "Colecciona experiencias sin comprometerse con ninguna.", k: 0, e: "Estético: el seductor de O lo uno o lo otro." },
  { t: "Se casa y asume las responsabilidades del hogar.", k: 1, e: "Ético: el juez Wilhelm defiende el matrimonio." },
  { t: "Cumple su palabra aunque le cueste.", k: 1, e: "Ético: compromiso y deber." },
  { t: "Elige una profesión para servir a su comunidad.", k: 1, e: "Ético: la vida como tarea." },
  { t: "Arriesga todo por una relación personal con Dios que no puede explicar.", k: 2, e: "Religioso: el salto de la fe." },
  { t: "Abraham sube al monte con Isaac.", k: 2, e: "Religioso: Temor y temblor." },
  { t: "Siente que su fe es una paradoja y no una costumbre cómoda.", k: 2, e: "Religioso: contra la cristiandad oficial." }
];
function jEstadios(z) {
  clasificar(z, ESTADIOS, [{ n: "Estético", e: "🎭", c: "#e0a526" }, { n: "Ético", e: "⚖️", c: "#2f5d8a" }, { n: "Religioso", e: "⛰️", c: "#5c4b8a" }],
    { id: "estadios", titulo: "Los tres estadios", insignia: "estadios", n: 9, intro: "Kierkegaard describe tres formas de existir. ¿En qué estadio vive cada persona? (Pasar de uno a otro exige un salto.)" });
}

/* ---- 3. ¿Ello, yo o superyó? ---- */
const APARATO = [
  { t: "«¡Quiero comerme todo el pastel ya!»", k: 0, e: "Ello: satisfacción inmediata." },
  { t: "«Quiero dormir y no ir al colegio».", k: 0, e: "Ello: principio de placer." },
  { t: "Un impulso de gritarle a alguien que te molestó.", k: 0, e: "Ello: agresividad." },
  { t: "«Como un pedazo ahora y guardo el resto para mañana».", k: 1, e: "Yo: negocia con la realidad." },
  { t: "«Estudio una hora y después juego un rato».", k: 1, e: "Yo: mediador." },
  { t: "«Respiro antes de responder».", k: 1, e: "Yo: controla el impulso sin negarlo." },
  { t: "«Eres un desastre, nunca haces nada bien».", k: 2, e: "Superyó severo: la culpa." },
  { t: "«Un buen hijo nunca debe enojarse».", k: 2, e: "Superyó: norma interiorizada." },
  { t: "La voz de tus padres que oyes aunque no estén.", k: 2, e: "Superyó: herencia de la infancia." }
];
function jAparato(z) {
  clasificar(z, APARATO, [{ n: "Ello", e: "🍫", c: "#c0392b" }, { n: "Yo", e: "🧭", c: "#1f7a6d" }, { n: "Superyó", e: "👮", c: "#2f5d8a" }],
    { id: "aparato", titulo: "¿Ello, yo o superyó?", insignia: "aparato", n: 9, intro: "Freud dividió la mente en tres instancias. ¿Quién habla en cada caso?" });
}

/* ---- 4. ¿Base o superestructura? ---- */
const BASE = [
  { t: "Las máquinas de una fábrica textil.", k: 0, e: "Fuerzas productivas." },
  { t: "Quién es dueño de la tierra y de las fábricas.", k: 0, e: "Relaciones de producción: propiedad." },
  { t: "El salario de los trabajadores.", k: 0, e: "Relaciones de producción." },
  { t: "Las herramientas y la tecnología disponibles.", k: 0, e: "Fuerzas productivas." },
  { t: "El trabajo en las plataformas de reparto.", k: 0, e: "Una forma actual de organizar la producción." },
  { t: "Las leyes que protegen la propiedad privada.", k: 1, e: "Superestructura jurídica." },
  { t: "Una religión que pide resignación a los pobres.", k: 1, e: "Superestructura ideológica, según Marx." },
  { t: "La idea de que «el que es pobre es porque quiere».", k: 1, e: "Ideología: naturaliza la desigualdad." },
  { t: "El Estado y sus instituciones políticas.", k: 1, e: "Superestructura política." },
  { t: "La publicidad que te hace desear marcas.", k: 1, e: "Cultura e ideología del consumo." }
];
function jBase(z) {
  clasificar(z, BASE, [{ n: "Base económica", e: "🏭", c: "#c0392b" }, { n: "Superestructura", e: "🏛️", c: "#2f5d8a" }],
    { id: "ideologia", titulo: "¿Base o superestructura?", insignia: "ideologia", intro: "Para Marx, la base (cómo se produce y quién es dueño de qué) condiciona la superestructura (derecho, política, religión, ideas). ¿Dónde va cada cosa? (Un esquema: en la realidad, ambas se influyen.)" });
}

/* ---- 5. ¿Apolo o Dioniso? ---- */
const DIONISO = [
  { t: "Una catedral con proporciones perfectas.", k: 0, e: "Forma y medida." },
  { t: "Una escultura griega serena.", k: 0, e: "La bella apariencia." },
  { t: "Las reglas claras de un partido de ajedrez.", k: 0, e: "Orden y límites." },
  { t: "Un sueño con imágenes bellas y nítidas.", k: 0, e: "Nietzsche asocia a Apolo con el sueño." },
  { t: "Una ordenada coreografía de ballet clásico.", k: 0, e: "Medida y forma." },
  { t: "Un concierto donde el público salta y canta en masa.", k: 1, e: "Embriaguez colectiva." },
  { t: "Un carnaval con disfraces y fiesta en la calle.", k: 1, e: "Desborde y fiesta." },
  { t: "Una música que te hace perder la noción del tiempo.", k: 1, e: "La música, arte dionisíaco por excelencia." },
  { t: "La euforia de un estadio cuando su equipo marca un gol.", k: 1, e: "La disolución del individuo en la masa." },
  { t: "El coro trágico griego cantando y bailando.", k: 1, e: "Según Nietzsche, el origen de la tragedia." }
];
function jDioniso(z) {
  clasificar(z, DIONISO, [{ n: "Apolíneo", e: "☀️", c: "#e0a526" }, { n: "Dionisíaco", e: "🍇", c: "#7b2d5b" }],
    { id: "dioniso", titulo: "¿Apolo o Dioniso?", insignia: "dioniso", intro: "Nietzsche: lo apolíneo es forma, medida y sueño; lo dionisíaco, embriaguez, música y desborde. ¿Qué predomina en cada caso?" });
}

/* ---- 6. La vida de Nietzsche (ordenar) ---- */
const VIDA_N = [
  { t: "Nace en Röcken, hijo de un pastor protestante.", d: "15 de octubre de 1844." },
  { t: "Es nombrado profesor en Basilea con 24 años.", d: "1869." },
  { t: "Publica El nacimiento de la tragedia.", d: "1872." },
  { t: "Deja la cátedra por enfermedad.", d: "1879." },
  { t: "En Sils Maria le llega la idea del eterno retorno.", d: "Verano de 1881, según su propio relato." },
  { t: "Publica La gaya ciencia: «Dios ha muerto».", d: "1882." },
  { t: "Publica Así habló Zaratustra (primera parte).", d: "1883." },
  { t: "Publica La genealogía de la moral.", d: "1887." },
  { t: "Sufre un colapso mental en Turín.", d: "Enero de 1889." },
  { t: "Muere en Weimar.", d: "25 de agosto de 1900." }
];
function jVidaN(z) {
  ordenar(z, VIDA_N, { id: "retorno", insignia: "retorno", intro: "Ordena la vida de Nietzsche, de lo más antiguo a lo más reciente. (¿Y si se repitiera eternamente?)", cierre: "Diez años de lucidez creativa entre la enfermedad y el colapso. «Llega a ser el que eres»." });
}

/* ---- 7. Interroga al sospechoso (pistas) ---- */
const PISTAS = [
  { p: "Pista: vive en Fráncfort con un poodle, admira las Upanishads y dice que la vida es un péndulo. ¿Quién es?", o: ["Schopenhauer", "Marx", "Freud", "Kierkegaard"], r: 0, e: "El mundo como voluntad y representación." },
  { p: "Pista: escribe con seudónimos, rompió su compromiso con Regine y critica a Hegel por olvidar al individuo.", o: ["Kierkegaard", "Nietzsche", "Feuerbach", "Engels"], r: 0, e: "Copenhague." },
  { p: "Pista: dice que Dios es la imagen idealizada del ser humano y que la teología es antropología.", o: ["Feuerbach", "Hegel", "Freud", "Tristán"], r: 0, e: "La esencia del cristianismo (1841)." },
  { p: "Pista: hija de un peruano, propuso unir a los obreros de todos los países antes del Manifiesto.", o: ["Flora Tristán", "Rosa Luxemburgo", "Lou Salomé", "Madame de Staël"], r: 0, e: "La Unión obrera (1843)." },
  { p: "Pista: financió durante décadas a un amigo exiliado en Londres y firmó con él un manifiesto.", o: ["Engels", "Feuerbach", "Wagner", "Breuer"], r: 0, e: "Friedrich Engels." },
  { p: "Pista: una paciente llamó a su método «la cura por la palabra».", o: ["Freud y Breuer", "Marx", "Kierkegaard", "Schopenhauer"], r: 0, e: "Bertha Pappenheim, «Anna O.»." },
  { p: "Pista: un sabio baja de la montaña tras diez años y enseña el superhombre.", o: ["Zaratustra, de Nietzsche", "Moisés", "Sócrates", "Abraham"], r: 0, e: "Así habló Zaratustra (1883)." },
  { p: "Pista: manipuló los escritos de su hermano y recibió a Hitler en su archivo.", o: ["Elisabeth Förster-Nietzsche", "Anna Freud", "Jenny Marx", "Regine Olsen"], r: 0, e: "Por eso existen ediciones críticas." },
  { p: "Pista: amiga de Nietzsche, luego psicoanalista cercana a Freud.", o: ["Lou Andreas-Salomé", "Flora Tristán", "Caroline Schlegel", "Bertha Pappenheim"], r: 0, e: "Une los expedientes C y D." },
  { p: "Pista: en 1965 agrupó a Marx, Nietzsche y Freud bajo un solo nombre.", o: ["Paul Ricoeur", "Sartre", "Einstein", "Hegel"], r: 0, e: "La escuela de la sospecha." }
];
function jPistas(z) {
  quiz(z, PISTAS, { titulo: "Interroga al sospechoso", item: "pistas", n: 8, alTerminar: (ac, t) => { const pct = Math.round(ac / t * 100); if (pct >= 80) darInsignia("pistas"); return resultadoJuego("pistas", pct, `<p class="muted">Un buen detective no acusa sin pruebas. Un buen filósofo, tampoco.</p>`); } });
}

const JUEGOS_APP = [
  { id: "sospechoso", e: "🕵️", n: "¿Quién es el sospechoso?", d: "Marx, Nietzsche o Freud.", fn: jSospechoso },
  { id: "pistas", e: "🧩", n: "Interroga al sospechoso", d: "Adivina por las pistas.", fn: jPistas },
  { id: "estadios", e: "🎭", n: "Los tres estadios", d: "Estético, ético o religioso.", fn: jEstadios },
  { id: "ideologia", e: "🏭", n: "¿Base o superestructura?", d: "El esquema de Marx.", fn: jBase },
  { id: "dioniso", e: "🍇", n: "¿Apolo o Dioniso?", d: "Las dos fuerzas de Nietzsche.", fn: jDioniso },
  { id: "retorno", e: "♾️", n: "La vida de Nietzsche", d: "Ordénala… otra vez.", fn: jVidaN },
  { id: "aparato", e: "🧊", n: "¿Ello, yo o superyó?", d: "Las tres voces de Freud.", fn: jAparato }
];
