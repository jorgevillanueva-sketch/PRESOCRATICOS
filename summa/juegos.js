/* ==========================================================================
   SUMMA · Juegos exclusivos (el motor añade: Campana de la Sorbona,
   ¿Quién lo dijo?, Vocabulario, Línea del tiempo y Examen de licentia docendi).
   clasificar(), ordenar() y quiz() vienen del motor común.
   ========================================================================== */

/* ---- 1. Disputatio: arma un artículo de la Suma (ST I, q. 2, a. 3) ---- */
const DISPUTATIO = [
  { t: "Quaestio: ¿Existe Dios?", d: "Utrum Deus sit: se plantea la pregunta." },
  { t: "Objeciones: «Parece que Dios no existe», porque hay mal en el mundo y la naturaleza parece explicarse sola.", d: "Videtur quod…: los mejores argumentos contrarios." },
  { t: "Sed contra: en cambio, la Escritura dice «Yo soy el que soy».", d: "Una autoridad en sentido opuesto." },
  { t: "Respondeo: la existencia de Dios puede probarse por cinco vías.", d: "Respondeo dicendum: la respuesta razonada del maestro." },
  { t: "Ad 1: Dios permite los males para sacar de ellos bienes.", d: "Respuesta a la primera objeción (con Agustín)." },
  { t: "Ad 2: también lo que hace la naturaleza debe reducirse a una primera causa.", d: "Respuesta a la segunda objeción." }
];
function jDisputatio(z) {
  ordenar(z, DISPUTATIO, { id: "disputatio", insignia: "disputatio", intro: "Cada artículo de la Suma teológica sigue el orden de una disputa universitaria. Toca las partes en el orden correcto, de la pregunta a la última respuesta.", cierre: "Así es ST I, q. 2, a. 3. Tomás empieza siempre exponiendo, con honestidad, los argumentos contra lo que va a defender." });
}

/* ---- 2. La navaja de Ockham: ¿cuál es la explicación más económica? ---- */
const NAVAJA = [
  { p: "Tu celular no prende. ¿Qué revisas primero?", o: ["Que tenga batería", "Que un hacker ruso lo bloqueó", "Que una tormenta solar lo dañó", "Que es una señal del destino"], r: 0, e: "La explicación que supone menos cosas, y que encaja con los datos, va primero." },
  { p: "Oyes ruidos en el techo de noche. ¿Qué es lo más económico suponer?", o: ["Un gato o una zarigüeya", "Un fantasma", "Un espía con dron", "Extraterrestres"], r: 0, e: "No hay que multiplicar entidades: los animales del techo ya existen." },
  { p: "Un compañero no te responde el mensaje en una hora.", o: ["Está ocupado o sin datos", "Te odia en secreto", "Lo secuestraron", "Hay un complot del grupo contra ti"], r: 0, e: "Antes de suponer intenciones ocultas, prueba lo más simple." },
  { p: "Las plantas de tu casa se secaron durante las vacaciones.", o: ["Nadie las regó", "Una maldición del vecino", "Un virus misterioso", "La luna llena"], r: 0, e: "La causa más simple explica todo lo que se observa." },
  { p: "En un examen, dos estudiantes tienen exactamente los mismos errores raros.", o: ["Probablemente uno copió del otro", "Pura casualidad cósmica", "Telepatía", "El examen estaba hechizado"], r: 0, e: "Ojo: «más simple» no es «culpable seguro». Pero es la hipótesis que hay que investigar primero, con pruebas y escuchando a los dos (debido proceso)." },
  { p: "¿Qué dice realmente la navaja de Ockham?", o: ["Entre explicaciones que funcionan, prefiere la que supone menos cosas", "Lo más simple siempre es verdad", "Nunca hay que suponer nada", "Las explicaciones largas son falsas"], r: 0, e: "Es una regla para elegir hipótesis, no una garantía de verdad." },
  { p: "El médico ve fiebre, tos y dolor de garganta en pleno brote de gripe.", o: ["Gripe", "Tres enfermedades raras distintas al mismo tiempo", "Envenenamiento", "Alergia al colegio"], r: 0, e: "Una sola causa que explica los tres síntomas es más económica que tres causas." },
  { p: "¿Cuándo NO basta la navaja?", o: ["Cuando la explicación simple no encaja con los datos", "Nunca falla", "Cuando es lunes", "Cuando la dice un profesor"], r: 0, e: "Si la explicación simple deja hechos sin explicar, hay que buscar una más compleja." },
  { p: "Un video viral dice que las pirámides las construyeron extraterrestres.", o: ["Las construyeron trabajadores egipcios con técnicas de su época", "Extraterrestres", "Gigantes", "Se formaron solas"], r: 0, e: "Hay pruebas arqueológicas (aldeas de trabajadores, rampas, herramientas). No hace falta suponer visitantes." },
  { p: "¿Quién escribió la frase «non sunt multiplicanda entia sine necessitate»?", o: ["John Punch, en 1639", "Ockham, en Oxford", "Tomás de Aquino", "Aristóteles"], r: 0, e: "La idea es de Ockham; esa fórmula exacta, de Punch." }
];
function jNavaja(z) {
  quiz(z, NAVAJA, { titulo: "La navaja de Ockham", item: "navaja", n: 8, alTerminar: (ac, t) => { const pct = Math.round(ac / t * 100); if (pct >= 80) darInsignia("navaja"); return resultadoJuego("navaja", pct, `<p class="muted">Guillermo de Ockham: no se debe suponer una pluralidad sin necesidad.</p>`); } });
}

/* ---- 3. ¿Qué vía es? (ST I, q. 2, a. 3) ---- */
const VIAS_OPS = ["1.ª vía: movimiento", "2.ª vía: causa eficiente", "3.ª vía: contingencia", "4.ª vía: grados de perfección", "5.ª vía: orden y finalidad"];
const VIAS_CASOS = [
  { t: "Una ficha de dominó cae porque la empujó otra, y esa porque la empujó otra… Debe haber un primer empujón que no fue empujado.", k: 0 },
  { t: "El agua se calienta porque el fuego la calienta; el fuego pasa de leña fría a llama. Todo lo que cambia es cambiado por otro.", k: 0 },
  { t: "Tú existes porque te causaron tus padres; ellos, los suyos… Si no hay primera causa, no hay ninguna.", k: 1 },
  { t: "Un efecto sin causa es imposible; nada se causa a sí mismo. Debe haber una causa primera.", k: 1 },
  { t: "Las montañas, las estrellas y tú podrían no haber existido. Si todo pudiera no existir, alguna vez no habría habido nada… y nada vendría a la existencia.", k: 2 },
  { t: "Hay seres que nacen y mueren. Debe haber algo que exista necesariamente, que no dependa de otro.", k: 2 },
  { t: "Decimos que algo es más bueno, más verdadero o más noble que otra cosa. Eso supone un máximo de bondad y verdad.", k: 3 },
  { t: "Comparamos: esta acción es más justa que aquella. Hay grados, y los grados apuntan a algo perfectísimo.", k: 3 },
  { t: "La flecha no sabe adónde va, pero va al blanco porque la dirige el arquero.", k: 4 },
  { t: "Las cosas sin inteligencia, como los cuerpos naturales, actúan casi siempre hacia un fin. Alguien inteligente las ordena.", k: 4 }
];
function jVias(z) {
  const preguntas = VIAS_CASOS.map(c => {
    const otras = barajar(VIAS_OPS.filter((_, i) => i !== c.k)).slice(0, 3);
    return { p: c.t, o: [VIAS_OPS[c.k], ...otras], r: 0, e: `Es la ${VIAS_OPS[c.k]}.` };
  });
  quiz(z, preguntas, { titulo: "¿Qué vía es?", item: "vias", n: 8, alTerminar: (ac, t) => { const pct = Math.round(ac / t * 100); if (pct >= 80) darInsignia("vias"); return resultadoJuego("vias", pct, `<p class="muted">Tomás de Aquino, Suma teológica I, q. 2, a. 3. «Prima autem et manifestior via est, quae sumitur ex parte motus.»</p>`); } });
}

/* ---- 4. ¿Ley o violencia? (ST I-II, q. 90, a. 4 y q. 96, a. 4) ---- */
const LEYES = [
  { t: "Una norma de tránsito que limita la velocidad cerca de los colegios y se publica en señales visibles.", k: 0, e: "Razón, bien común, autoridad competente y promulgación: tiene las cuatro piezas." },
  { t: "Un decreto que obliga a pagar un impuesto que solo va al bolsillo del gobernante.", k: 1, e: "Busca el beneficio del gobernante, no el bien común: «más violencia que ley»." },
  { t: "Una regla secreta por la que te sancionan sin que nunca te la hayan comunicado.", k: 1, e: "Le falta la promulgación. Además, sancionar sin avisar ni dejar defenderse viola el debido proceso (art. 29 de la Constitución)." },
  { t: "El manual de convivencia de tu colegio, discutido con la comunidad y publicado a todos.", k: 0, e: "Tiene autoridad legítima, fin común y se da a conocer." },
  { t: "Una orden de un alcalde sobre un asunto que la ley reserva al Congreso.", k: 1, e: "Injusta por su autor: excede su autoridad." },
  { t: "Una norma que obliga solo a los barrios pobres a pagar el arreglo de toda la ciudad.", k: 1, e: "Injusta por su forma: reparte las cargas de forma desigual." },
  { t: "Una ley que protege los páramos para que haya agua para todos.", k: 0, e: "Ordenada al bien común y a una inclinación natural: conservar la vida." },
  { t: "Una «ley» que ordena perseguir a un grupo de personas por su origen.", k: 1, e: "Manda algo contra la dignidad humana: nunca debe cumplirse." },
  { t: "Una ley que obliga a que la educación básica sea gratuita en las instituciones del Estado.", k: 0, e: "Responde a la inclinación natural a conocer la verdad y al bien común." },
  { t: "Una multa impuesta por una autoridad que no tiene competencia para imponerla.", k: 1, e: "Por su autor, falla la autoridad legítima: el acto se puede impugnar." },
  { t: "Una ley que obliga a ayudar a una persona herida en un accidente.", k: 0, e: "Vivir en sociedad implica no abandonar al otro: es razonable y busca el bien de todos." },
  { t: "Un reglamento que solo beneficia a la empresa del hermano del gobernante.", k: 1, e: "Fin privado, no bien común." }
];
function jLey(z) {
  clasificar(z, LEYES, [{ n: "Ley (justa)", e: "📜", c: "#1f4e9e" }, { n: "Más violencia que ley", e: "⛓️", c: "#b3261e" }],
    { id: "ley", titulo: "¿Ley o violencia?", insignia: "ley", intro: "Para Tomás, una ley es «una ordenación de la razón al bien común, promulgada por quien tiene a su cargo la comunidad». Las leyes injustas «son más violencias que leyes». Juzga cada caso." });
}

/* ---- 5. Sic et non: resolver contradicciones con distinciones ---- */
const SICETNON = [
  { p: "Un texto dice «Ama a tu prójimo» y otro «Odia el mal». ¿Se contradicen?", o: ["No: se ama a la persona y se odia el mal que hace", "Sí: uno de los dos es falso", "Sí: hay que elegir uno", "No se puede saber"], r: 0, e: "Distinguir entre la persona y sus actos resuelve la contradicción." },
  { p: "Un autor dice «la ley obliga» y otro «la ley injusta no obliga». ¿Cómo lo resuelve Tomás?", o: ["Distinguiendo leyes justas e injustas", "Diciendo que ninguna ley obliga", "Diciendo que todas obligan", "Quemando uno de los libros"], r: 0, e: "La palabra «ley» se usa de dos formas: así se resuelve." },
  { p: "Un texto dice «es malo tomar lo ajeno» y otro «en la necesidad todo es común». ¿Contradicción?", o: ["No: el segundo trata un caso extremo y distinto", "Sí: hay que robar siempre", "Sí: hay que prohibir todo", "No importa"], r: 0, e: "Distinguir la situación normal de la necesidad urgente." },
  { p: "Según Abelardo, ¿qué es lo PRIMERO que hay que revisar ante dos citas que se contradicen?", o: ["Si el texto es auténtico y qué significa cada palabra en su contexto", "Cuál autor es más famoso", "Cuál cita es más corta", "Cuál me gusta más"], r: 0, e: "Autenticidad, contexto y sentido de las palabras: así enseña el prólogo de Sic et non." },
  { p: "Un texto dice «Dios tiene mano poderosa» y otro «Dios no tiene cuerpo». ¿Cómo lo resolvería Maimónides?", o: ["El primero es una metáfora en lenguaje humano", "Dios tiene cuerpo", "El segundo es falso", "No tiene solución"], r: 0, e: "«La Torá habla el lenguaje de los hombres»." },
  { p: "La filosofía dice X y la religión parece decir lo contrario. ¿Qué haría Averroes?", o: ["Interpretar el texto (taʾwīl), porque la verdad no contradice a la verdad", "Abandonar la filosofía", "Abandonar la religión", "Decir que hay dos verdades opuestas"], r: 0, e: "Para Averroes, si la demostración es sólida, hay que interpretar." },
  { p: "Alguien dice «el ser humano es animal» y otro «el ser humano no es animal». ¿Qué distinción ayuda?", o: ["«Animal» en sentido biológico vs. «animal» como insulto (sin razón)", "No hay distinción posible", "Los dos mienten", "Depende del clima"], r: 0, e: "Muchas disputas se resuelven al aclarar en qué sentido se usa una palabra." },
  { p: "Un autor dice «la duda es mala» y Abelardo «dudando llegamos a investigar». ¿Cómo distinguir?", o: ["Hay una duda que paraliza y otra que impulsa a buscar", "La duda siempre es mala", "La duda siempre es buena", "Abelardo se equivoca"], r: 0, e: "La duda metódica lleva a la investigación." },
  { p: "¿Cuál es la herramienta principal del método de Sic et non?", o: ["La distinción", "La obediencia", "La fuerza", "La memoria"], r: 0, e: "Distinguir sentidos, contextos y casos." },
  { p: "Tomás dice «la razón puede probar que Dios existe» y también «la Trinidad solo se conoce por la fe». ¿Se contradice?", o: ["No: distingue verdades accesibles a la razón y verdades de fe", "Sí, se contradice", "No: para él todo es fe", "No: para él todo es razón"], r: 0, e: "Fe y razón tienen ámbitos distintos que no chocan." }
];
function jSicEtNon(z) {
  quiz(z, SICETNON, { titulo: "Sic et non", item: "sicetnon", n: 8, alTerminar: (ac, t) => { const pct = Math.round(ac / t * 100); if (pct >= 80) darInsignia("sicetnon"); return resultadoJuego("sicetnon", pct, `<p class="muted">«Dubitando enim ad inquisitionem venimus; inquirendo veritatem percipimus» (Abelardo, Sic et non, prólogo).</p>`); } });
}

/* ---- 6. El viaje de Aristóteles (la cadena de traducciones) ---- */
const VIAJE = [
  { t: "Atenas, siglo IV a. C.: Aristóteles escribe en griego.", d: "El punto de partida." },
  { t: "Bagdad, siglos VIII-X: sus obras se traducen al árabe (a menudo a través del siríaco).", d: "La «Casa de la Sabiduría» y los traductores como Hunayn ibn Ishaq." },
  { t: "Bujará e Isfahán, siglo XI: Avicena lo reinterpreta.", d: "Esencia y existencia, el hombre volante." },
  { t: "Córdoba, siglo XII: Averroes escribe sus grandes comentarios.", d: "Por eso lo llaman «el Comentador»." },
  { t: "Toledo, siglos XII-XIII: se traduce del árabe al latín.", d: "Gerardo de Cremona, Gundisalvo, Avendaut, Miguel Escoto." },
  { t: "París, siglo XIII: Tomás de Aquino lo comenta en la universidad.", d: "Aristóteles se vuelve «el Filósofo» de la escolástica." }
];
function jTraductores(z) {
  ordenar(z, VIAJE, { id: "traductores", insignia: "traductores", intro: "Aristóteles tardó más de 1500 años en llegar a la Universidad de París. Ordena su viaje, de la primera estación a la última.", cierre: "Ojo: también hubo traducciones directas del griego al latín (por ejemplo, las de Guillermo de Moerbeke, amigo de Tomás). La ruta árabe fue una de las grandes vías, no la única." });
}

/* ---- 7. ¿Robo o necesidad? (ST II-II, q. 66, a. 7) ---- */
const PAN = [
  { t: "Una madre toma comida de una bodega abandonada durante una inundación, cuando su hijo lleva dos días sin comer y no hay ayuda cerca.", k: 1, e: "Necesidad urgente, evidente y sin otro remedio: el caso de Tomás." },
  { t: "Alguien toma unos tenis de marca porque «los necesita» para la fiesta.", k: 0, e: "No es necesidad vital: es un deseo." },
  { t: "Un excursionista perdido entra a un refugio vacío en la montaña y toma agua y comida para sobrevivir.", k: 1, e: "Su vida está en peligro y no hay otra salida." },
  { t: "Una persona con dinero se lleva comida de un supermercado sin pagar porque le da pereza hacer la fila.", k: 0, e: "No hay ninguna necesidad: es hurto." },
  { t: "Alguien toma medicamentos de un botiquín ajeno para atender a una persona que se desmayó, mientras llega la ambulancia.", k: 1, e: "Necesidad urgente de otra persona: Tomás dice que también vale para socorrer al prójimo." },
  { t: "Una persona toma comida «por si acaso» le da hambre mañana.", k: 0, e: "No es urgente ni evidente: Tomás exige necesidad presente." },
  { t: "Un grupo saquea una tienda de electrodomésticos durante un apagón.", k: 0, e: "Los televisores no remedian ninguna necesidad vital." },
  { t: "Un padre sin recursos toma pan cuando ya pidió ayuda y nadie se la dio, y sus hijos están desnutridos.", k: 1, e: "Agotó otras vías: el caso clásico del «hurto famélico»." },
  { t: "Alguien se lleva dinero de la caja «porque el dueño es rico y le sobra».", k: 0, e: "Que al otro le sobre no autoriza a cualquiera a tomarlo: el deber de compartir lo abundante no es licencia para robar." },
  { t: "Un náufrago llega a una isla y come la fruta del huerto de alguien que no está.", k: 1, e: "Necesidad extrema y sin otro remedio." }
];
function jPan(z) {
  clasificar(z, PAN, [{ n: "Robo", e: "🚫", c: "#b3261e" }, { n: "Necesidad: todo es común", e: "🥖", c: "#2f6b3a" }],
    { id: "pan", titulo: "¿Robo o necesidad?", insignia: "pan", intro: "Tomás: «in necessitate sunt omnia communia», pero la necesidad debe ser urgente, evidente y sin otro remedio. Juzga cada caso. (Para un caso real en Colombia, un juez analizaría el estado de necesidad del Código Penal: esto es un ejercicio filosófico.)" });
}

const JUEGOS_APP = [
  { id: "disputatio", e: "⚔️", n: "Disputatio", d: "Arma un artículo de la Suma en el orden correcto.", fn: jDisputatio },
  { id: "navaja", e: "🪒", n: "La navaja de Ockham", d: "Elige la explicación que no multiplica entes sin necesidad.", fn: jNavaja },
  { id: "vias", e: "🛣️", n: "¿Qué vía es?", d: "Reconoce cada una de las cinco vías de Tomás.", fn: jVias },
  { id: "ley", e: "⚖️", n: "¿Ley o violencia?", d: "Juzga normas con la definición de ley de Tomás.", fn: jLey },
  { id: "sicetnon", e: "🔀", n: "Sic et non", d: "Resuelve contradicciones como Abelardo: distinguiendo.", fn: jSicEtNon },
  { id: "traductores", e: "📜", n: "El viaje de Aristóteles", d: "De Atenas a París pasando por Bagdad, Córdoba y Toledo.", fn: jTraductores },
  { id: "pan", e: "🥖", n: "¿Robo o necesidad?", d: "En la necesidad, ¿todo es común?", fn: jPan }
];
