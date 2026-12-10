/* ==========================================================================
   TABULA RASA · Juegos exclusivos (el motor añade: Sesión de la Royal Society,
   ¿Quién lo dijo?, Vocabulario, Línea del tiempo y Examen final).
   clasificar(), ordenar() y quiz() vienen del motor común.
   ========================================================================== */

/* ---- 1. Caza de ídolos (Bacon, Novum Organum I 39-44) ---- */
const IDOLOS = [
  { t: "Crees que tu equipo gana cuando usas la camiseta de la suerte, y olvidas las veces que perdió.", k: 0, e: "Recordar los aciertos y olvidar los fallos: error de toda la especie humana (tribu)." },
  { t: "Solo sigues cuentas que piensan como tú y crees que «todo el mundo» opina lo mismo.", k: 1, e: "Tu burbuja personal: la caverna." },
  { t: "Dos amigos pelean porque para uno «salir» es ir a comer y para el otro es ser novios.", k: 2, e: "Las palabras confunden: el foro." },
  { t: "Aceptas una teoría solo porque la dijo un influencer famoso.", k: 3, e: "Autoridad y sistemas aceptados sin examen: el teatro." },
  { t: "Ves una cara en un enchufe o en las nubes.", k: 0, e: "La mente humana busca patrones en todo (tribu)." },
  { t: "Desprecias la música de otra región porque en tu casa solo se oía otra.", k: 1, e: "Tu educación particular: la caverna." },
  { t: "Una publicidad dice «natural» y crees que significa «saludable».", k: 2, e: "Palabras vagas que engañan: el foro." },
  { t: "Crees algo porque «siempre se ha enseñado así» en tu colegio.", k: 3, e: "La tradición de una escuela: el teatro." },
  { t: "Generalizas: «los de ese barrio son todos así» tras conocer a dos personas.", k: 0, e: "Generalizar demasiado rápido: tribu." },
  { t: "Inventan una palabra para algo que no existe y todos hablan de ello como si existiera.", k: 2, e: "Bacon: hay nombres de cosas que no existen (foro)." }
];
function jIdolos(z) {
  clasificar(z, IDOLOS, [{ n: "Tribu", e: "👥", c: "#b5532a" }, { n: "Caverna", e: "🕳️", c: "#3f6b3a" }, { n: "Foro", e: "🗣️", c: "#2e4a7d" }, { n: "Teatro", e: "🎭", c: "#7a3b6b" }],
    { id: "idolos", titulo: "Caza de ídolos", insignia: "idolos", cols: 2, intro: "Bacon distingue cuatro ídolos que deforman la mente. ¿Cuál está detrás de cada situación?" });
}

/* ---- 2. ¿Primaria o secundaria? (Locke, Ensayo II 8) ---- */
const CUALIDADES = [
  { t: "El rojo de una manzana.", k: 1, e: "Color: secundaria." },
  { t: "La forma redonda de una pelota.", k: 0, e: "Figura: primaria." },
  { t: "El sabor dulce del bocadillo.", k: 1, e: "Sabor: secundaria." },
  { t: "Que haya tres libros sobre la mesa.", k: 0, e: "Número: primaria." },
  { t: "El sonido de una guitarra.", k: 1, e: "Sonido: secundaria." },
  { t: "El tamaño de un cuaderno.", k: 0, e: "Extensión: primaria." },
  { t: "El olor del café.", k: 1, e: "Olor: secundaria." },
  { t: "Que un carro esté en movimiento.", k: 0, e: "Movimiento o reposo: primaria." },
  { t: "Lo caliente del agua tibia (según qué mano la toque).", k: 1, e: "Temperatura sentida: secundaria, como muestra el experimento de las manos." },
  { t: "Que una piedra sea sólida e impenetrable.", k: 0, e: "Solidez: primaria." }
];
function jCualidades(z) {
  clasificar(z, CUALIDADES, [{ n: "Primaria (en el objeto)", e: "📏", c: "#3f6b3a" }, { n: "Secundaria (en mí)", e: "🎨", c: "#b5532a" }],
    { id: "cualidades", titulo: "¿Primaria o secundaria?", insignia: "cualidades", intro: "Para Locke, algunas cualidades están en los objetos (primarias) y otras son sensaciones que los objetos producen en nosotros (secundarias). Clasifica." });
}

/* ---- 3. ¿Hobbes o Locke? ---- */
const LEVIATAN = [
  { t: "Sin gobierno, la vida sería solitaria, pobre, desagradable, brutal y corta.", k: 0, e: "Hobbes, Leviatán XIII." },
  { t: "En el estado de naturaleza ya hay una ley natural: nadie debe dañar a otro.", k: 1, e: "Locke, Segundo tratado II 6." },
  { t: "El soberano debe tener un poder muy fuerte, casi absoluto.", k: 0, e: "Hobbes: si no, volvemos a la guerra." },
  { t: "Si el gobierno viola los derechos, el pueblo puede resistirse y cambiarlo.", k: 1, e: "Locke: el derecho de resistencia." },
  { t: "El hombre es un lobo para el hombre.", k: 0, e: "Hobbes, De cive (tomado de Plauto)." },
  { t: "El gobierno existe para proteger la vida, la libertad y la propiedad.", k: 1, e: "Locke." },
  { t: "El Estado es un «hombre artificial», un gigante hecho de ciudadanos.", k: 0, e: "La portada del Leviatán." },
  { t: "El Estado no debe imponer una religión, porque la fe no se fuerza.", k: 1, e: "Locke, Carta sobre la tolerancia." },
  { t: "El miedo a la muerte violenta lleva a las personas a buscar la paz.", k: 0, e: "Hobbes: el miedo es la pasión que nos hace pactar." },
  { t: "El poder legislativo y el ejecutivo deben estar separados.", k: 1, e: "Locke, Segundo tratado XII. Montesquieu lo desarrollará en la Ilustración." }
];
function jLeviatan(z) {
  clasificar(z, LEVIATAN, [{ n: "Hobbes", e: "🐉", c: "#2e4a7d" }, { n: "Locke", e: "📜", c: "#3f6b3a" }],
    { id: "leviatan", titulo: "¿Hobbes o Locke?", insignia: "leviatan", intro: "Dos ingleses, dos ideas del Estado. ¿Quién diría cada frase?" });
}

/* ---- 4. El pollo inductivista (Hume y el problema de la inducción) ---- */
const INDUCCION = [
  { p: "Un pollo recibe comida del granjero 300 días seguidos. ¿Qué puede concluir con certeza sobre el día 301?", o: ["Nada con certeza: el pasado no garantiza el futuro", "Que recibirá comida", "Que el granjero lo quiere", "Que es inmortal"], r: 0, e: "El pollo de Russell: ilustración del problema de Hume." },
  { p: "Según Hume, ¿por qué esperamos que el sol salga mañana?", o: ["Por costumbre: lo hemos visto salir siempre", "Porque lo demuestra la lógica", "Porque es imposible lo contrario", "Porque lo dice el calendario"], r: 0, e: "«La costumbre es la gran guía de la vida humana» (E 5.6)." },
  { p: "¿Es contradictorio decir «el sol no saldrá mañana»?", o: ["No: es tan comprensible como decir que saldrá", "Sí, es absurdo", "Sí, viola las matemáticas", "Depende del clima"], r: 0, e: "E 4.2." },
  { p: "¿Qué tipo de conocimiento es «2 + 2 = 4»?", o: ["Una relación de ideas: necesaria", "Una cuestión de hecho", "Una costumbre", "Una opinión"], r: 0, e: "La horquilla de Hume, E 4.1." },
  { p: "¿Qué tipo de conocimiento es «el agua hierve a 100 °C al nivel del mar»?", o: ["Una cuestión de hecho: se sabe por experiencia", "Una relación de ideas", "Una verdad innata", "Una superstición"], r: 0, e: "Podría (lógicamente) ser de otro modo; lo sabemos por experiencia." },
  { p: "Todos los cisnes vistos en Europa durante siglos eran blancos. En 1697 se vieron cisnes negros en Australia. ¿Qué enseña?", o: ["Que una generalización inductiva puede caer con un solo caso", "Que los cisnes cambiaron de color", "Que Australia no existe", "Nada"], r: 0, e: "Bacon ya pedía buscar los casos negativos." },
  { p: "En la bola de billar, ¿qué no podemos observar según Hume?", o: ["La conexión necesaria entre causa y efecto", "El movimiento de las bolas", "El contacto", "La mesa"], r: 0, e: "Solo vemos sucesión y conjunción constante." },
  { p: "Un estudiante dice: «los tres últimos profes de matemáticas fueron estrictos, así que el próximo también». ¿Qué hace?", o: ["Una inducción que puede fallar", "Una deducción segura", "Una relación de ideas", "Un experimento"], r: 0, e: "¡Y muchos estereotipos funcionan igual!" },
  { p: "¿Qué actitud recomienda Hume ante el problema?", o: ["Un escepticismo moderado: dudar sin dejar de vivir", "No creer en nada", "Dejar la ciencia", "Creer en todo"], r: 0, e: "La naturaleza es más fuerte que el escepticismo." },
  { p: "¿A qué filósofo «despertó» Hume de su «sueño dogmático»?", o: ["A Kant", "A Descartes", "A Bacon", "A Hobbes"], r: 0, e: "Kant, Prolegómenos (1783)." }
];
function jInduccion(z) {
  quiz(z, INDUCCION, { titulo: "El pollo inductivista", item: "induccion", n: 8, alTerminar: (ac, t) => { const pct = Math.round(ac / t * 100); if (pct >= 80) darInsignia("induccion"); return resultadoJuego("induccion", pct, `<p class="muted">«Custom, then, is the great guide of human life» (Hume, Investigación, E 5.6).</p>`); } });
}

/* ---- 5. ¿Es o debe? (la guillotina de Hume, T 3.1.1.27) ---- */
const GUILLOTINA = [
  { t: "La mayoría de los estudiantes usa el celular en clase.", k: 0, e: "Describe un hecho." },
  { t: "Los estudiantes no deberían usar el celular en clase.", k: 1, e: "Norma: dice cómo debe ser." },
  { t: "En Colombia, la jornada escolar dura unas seis horas.", k: 0, e: "Hecho." },
  { t: "Es injusto que algunos colegios no tengan internet.", k: 1, e: "Juicio de valor." },
  { t: "Los seres humanos sienten dolor.", k: 0, e: "Hecho. (De él solo no se sigue cómo debemos actuar: hace falta un principio moral.)" },
  { t: "No se debe causar dolor innecesario.", k: 1, e: "Principio moral." },
  { t: "Las cámaras de fotomultas registran a los vehículos.", k: 0, e: "Hecho." },
  { t: "Una multa solo debería imponerse con debido proceso.", k: 1, e: "Norma (artículo 29 de la Constitución: el debido proceso)." },
  { t: "Siempre se ha celebrado así el día del colegio.", k: 0, e: "Hecho histórico… del que no se sigue que «debe» seguir así." },
  { t: "Deberíamos respetar las tradiciones del colegio.", k: 1, e: "Norma. ¿Con qué argumento la defenderías, además del «siempre ha sido así»?" }
];
function jGuillotina(z) {
  clasificar(z, GUILLOTINA, [{ n: "ES (hecho)", e: "🔎", c: "#2e4a7d" }, { n: "DEBE (norma o valor)", e: "⚖️", c: "#7a3b6b" }],
    { id: "guillotina", titulo: "¿Es o debe?", insignia: "guillotina", intro: "Hume advierte: de cómo SON las cosas no se deduce cómo DEBEN ser. Clasifica cada frase: ¿describe un hecho o expresa una norma?" });
}

/* ---- 6. El laboratorio de Bacon (inducción paso a paso) ---- */
const LABORATORIO = [
  { t: "Limpiar la mente de ídolos y prejuicios.", d: "Antes de observar: la pars destruens (parte destructiva)." },
  { t: "Observar y registrar muchos casos con cuidado.", d: "Historia natural y experimental." },
  { t: "Ordenar los casos en tablas: donde el fenómeno aparece, donde falta y donde varía.", d: "Las «tablas» de Bacon (Novum Organum II)." },
  { t: "Excluir las explicaciones que no encajan con algún caso.", d: "Buscar los casos negativos." },
  { t: "Proponer una primera ley general.", d: "Bacon la llama «primera vendimia»." },
  { t: "Ponerla a prueba con nuevos experimentos.", d: "Si falla, se corrige: la ciencia es revisable." }
];
function jLaboratorio(z) {
  ordenar(z, LABORATORIO, { id: "laboratorio", insignia: "laboratorio", intro: "Bacon quería una ciencia con método, no de adivinanzas. Ordena los pasos de su «nuevo instrumento», del primero al último.", cierre: "Bacon estudió así el calor, en el libro II del Novum Organum. Hoy el método científico es más complejo, pero conserva su espíritu: observar, comparar, descartar y comprobar." });
}

/* ---- 7. Experimentos mentales ---- */
const MENTALES = [
  { p: "Problema de Molyneux: un ciego de nacimiento recupera la vista. ¿Reconocerá a simple vista el cubo y la esfera que conocía por el tacto? ¿Qué respondió Locke?", o: ["No: hay que aprender a conectar vista y tacto", "Sí, de inmediato", "Que es imposible recuperar la vista", "No respondió"], r: 0, e: "Ensayo II 9 8." },
  { p: "¿Qué encontró el estudio de 2011 con niños operados de cataratas?", o: ["Que al principio no reconocían las formas, pero aprendían en pocos días", "Que todos las reconocían", "Que ninguno aprendió", "Que no veían colores"], r: 0, e: "Held y colaboradores, Nature Neuroscience." },
  { p: "Tres tazones de agua (fría, tibia, caliente). ¿Qué demuestra el experimento de Locke?", o: ["Que el calor sentido depende de quien percibe", "Que el agua cambia sola", "Que las manos son iguales", "Nada"], r: 0, e: "Ensayo II 8 21." },
  { p: "«Si un árbol cae en el bosque y nadie lo oye, ¿hace ruido?». ¿Qué diría Berkeley?", o: ["Que Dios lo percibe, así que existe", "Que no existe el árbol", "Que sí, porque hay materia", "Nada"], r: 0, e: "Esse est percipi, y Dios percibe todo." },
  { p: "Hume y el tono de azul que falta: ¿qué muestra?", o: ["Una posible excepción a su regla de que toda idea viene de una impresión", "Que el azul no existe", "Que Hume era daltónico", "Nada"], r: 0, e: "Hume reconoce honestamente el contraejemplo." },
  { p: "Hume busca su «yo» y solo encuentra…", o: ["Percepciones particulares", "Un alma eterna", "Su cerebro", "Su nombre"], r: 0, e: "T 1.4.6.3." },
  { p: "Hobbes imagina la vida sin Estado. ¿Cómo se llama ese experimento mental?", o: ["Estado de naturaleza", "Utopía", "Caverna", "Genio maligno"], r: 0, e: "Un recurso para pensar por qué obedecemos." },
  { p: "¿Qué tienen en común todos estos experimentos mentales?", o: ["Usan situaciones imaginadas para poner a prueba ideas", "Se hicieron en laboratorios", "Son falsos", "Los inventó Newton"], r: 0, e: "La filosofía también experimenta… con la imaginación." }
];
function jMentales(z) {
  quiz(z, MENTALES, { titulo: "Experimentos mentales", item: "mentales", n: 8, alTerminar: (ac, t) => { const pct = Math.round(ac / t * 100); if (pct >= 80) darInsignia("molyneux"); return resultadoJuego("mentales", pct, `<p class="muted">Molyneux, Locke, Berkeley, Hume y Hobbes: la imaginación como laboratorio.</p>`); } });
}

const JUEGOS_APP = [
  { id: "idolos", e: "👻", n: "Caza de ídolos", d: "Los cuatro prejuicios de Bacon.", fn: jIdolos },
  { id: "cualidades", e: "🍏", n: "¿Primaria o secundaria?", d: "¿Está en el objeto o en ti?", fn: jCualidades },
  { id: "leviatan", e: "🐉", n: "¿Hobbes o Locke?", d: "Dos ideas del Estado.", fn: jLeviatan },
  { id: "induccion", e: "🐔", n: "El pollo inductivista", d: "Hume y el problema de la inducción.", fn: jInduccion },
  { id: "guillotina", e: "🪓", n: "¿Es o debe?", d: "La guillotina de Hume.", fn: jGuillotina },
  { id: "laboratorio", e: "🧫", n: "El laboratorio de Bacon", d: "Ordena el método inductivo.", fn: jLaboratorio },
  { id: "mentales", e: "💭", n: "Experimentos mentales", d: "Molyneux, Berkeley, Hume y compañía.", fn: jMentales }
];
