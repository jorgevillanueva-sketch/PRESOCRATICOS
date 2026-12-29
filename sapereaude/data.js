/* ==========================================================================
   SAPERE AUDE · Immanuel Kant (1724-1804) — contenidos
   --------------------------------------------------------------------------
   Textos cotejados (fuente en línea indicada en cada nota):
   · ¿Qué es la Ilustración? (1784): German History in Documents and Images
     (GHDI), en ortografía modernizada.
   · Crítica de la razón pura (2.ª ed., 1787), Prolegómenos (1783), Crítica del
     juicio (1790) y Hacia la paz perpetua (1795): Projekt Gutenberg-DE
     (ortografía modernizada, salvo «seyn» en la paz perpetua).
   · Fundamentación de la metafísica de las costumbres (1785): PDF de la
     Hochschule für Philosophie de Múnich, con paginación de la Academia (AA IV).
   · Crítica de la razón práctica (1788), Conclusión: cita con ortografía de la
     época («Gemüth»), según la referencia AA V 161.
   · Idea de una historia universal (1784): PDF de la Universidad de Wuppertal.
   Lo que no pudimos cotejar se da como RESUMEN en español (l: "es").
   Las traducciones son versiones didácticas propias.
   ========================================================================== */

const SECCIONES = {
  vida:     { nombre: "Un hombre puntual en Königsberg", color: "#f2b705", lema: "¡Atrévete a saber!" },
  conocer:  { nombre: "¿Qué puedo saber?", color: "#1f4fbf", lema: "La razón se examina a sí misma" },
  obrar:    { nombre: "¿Qué debo hacer?", color: "#d9342b", lema: "Obra por deber" },
  esperar:  { nombre: "¿Qué me cabe esperar?", color: "#151515", lema: "Belleza, paz y futuro" }
};

const PARADAS = [
  /* ============================ UN HOMBRE PUNTUAL EN KÖNIGSBERG ============================ */
  {
    id: "konigsberg", seccion: "vida", quien: "Immanuel Kant", nombre: "Kant en Königsberg", orig: "Königsberg in Preußen", l: "de", emoji: "🕰️",
    fechas: "1724 – 1804", lema: "Casi nunca salió de su ciudad",
    bio: [
      "Immanuel Kant nació el 22 de abril de 1724 en Königsberg, puerto del Báltico y capital de la Prusia Oriental (hoy Kaliningrado, en Rusia). Era el cuarto de nueve hijos de un talabartero, un artesano que hacía correas y arneses de cuero. Su madre, muy religiosa, lo llevaba a pasear y le enseñaba los nombres de las plantas y las estrellas.",
      "Estudió en un colegio pietista muy estricto y luego en la universidad de su ciudad. Trabajó varios años como preceptor de familias del campo, enseñó durante quince años como profesor «privado», cobrando a cada estudiante, y solo en 1770, a los 46 años, obtuvo la cátedra de lógica y metafísica. Enseñaba de todo: matemáticas, física, geografía, antropología… ¡y hasta fortificación militar!",
      "Nunca se casó y casi nunca salió de los alrededores de Königsberg. Su vida era muy ordenada: se levantaba a las cinco, daba clase, almorzaba largo con amigos (le encantaba conversar) y paseaba cada tarde. A los 57 años publicó su obra más famosa, la Crítica de la razón pura (1781), y siguió escribiendo obras decisivas hasta pasados los setenta. Murió el 12 de febrero de 1804."
    ],
    ideas: [
      "Las tres críticas: Kant revisó qué puede conocer la razón (Crítica de la razón pura), cómo debe obrar (Crítica de la razón práctica) y cómo juzga lo bello y la naturaleza (Crítica del juicio).",
      "Filosofía crítica: antes de afirmar cosas sobre Dios, el alma o el mundo, hay que examinar el instrumento con que pensamos: la razón.",
      "Pensar tarde también vale: sus grandes obras llegaron después de una «década silenciosa» de trabajo, entre 1770 y 1781.",
      "Las cuatro preguntas: ¿qué puedo saber?, ¿qué debo hacer?, ¿qué me cabe esperar? y, resumiendo todas, ¿qué es el ser humano?"
    ],
    frases: [
      { o: "Alles Interesse meiner Vernunft (das spekulative sowohl, als das praktische) vereinigt sich in folgenden drei Fragen:", l: "de", es: "Todo el interés de mi razón (tanto el especulativo como el práctico) se reúne en las tres preguntas siguientes:", ref: "Kant, Crítica de la razón pura, «Canon de la razón pura», sección 2 (A 804 / B 832)", nota: "Cotejado con Projekt Gutenberg-DE (2.ª edición, ortografía modernizada). Las preguntas son: ¿qué puedo saber?, ¿qué debo hacer?, ¿qué me cabe esperar?", autor: "Crítica de la razón pura" },
      { o: "Was kann ich wissen? Was soll ich tun? Was darf ich hoffen?", l: "de", es: "¿Qué puedo saber? ¿Qué debo hacer? ¿Qué me cabe esperar?", ref: "Kant, Crítica de la razón pura (A 805 / B 833)", nota: "Cotejado con la misma fuente. En sus lecciones de Lógica (1800) Kant añade una cuarta: «¿Qué es el ser humano?».", autor: "Crítica de la razón pura" }
    ],
    videos: [{ id: "HK6bbWxXUQQ", titulo: "Filosofía de Kant (español)", canal: "Lluna Pineda", idioma: "Español" }],
    curiosidad: "Se cuenta que los vecinos de Königsberg ponían en hora sus relojes cuando veían pasar a Kant en su paseo de la tarde. Es una leyenda muy repetida (la hizo famosa el poeta Heinrich Heine en 1834), pero su puntualidad sí era real. Según su amigo Wasianski, sus últimas palabras fueron «Es ist gut»: «Está bien».",
    reflexion: "Kant casi no viajó, pero pensó sobre el mundo entero. ¿Se puede conocer mucho del mundo sin moverse de casa? ¿Qué ganarías y qué perderías si vivieras toda tu vida en tu ciudad?",
    quiz: [
      { p: "¿En qué ciudad vivió Kant casi toda su vida?", o: ["Königsberg", "Berlín", "París", "Viena"], r: 0, e: "Hoy se llama Kaliningrado y pertenece a Rusia." },
      { p: "¿Qué oficio tenía el padre de Kant?", o: ["Talabartero (artesano del cuero)", "Rey", "Profesor", "Banquero"], r: 0, e: "Kant venía de una familia humilde." },
      { p: "¿A qué edad obtuvo Kant su cátedra?", o: ["A los 46 años, en 1770", "A los 20", "A los 30", "Nunca"], r: 0, e: "Antes fue profesor «privado» durante quince años." },
      { p: "¿Cuáles son las tres preguntas de la Crítica de la razón pura?", o: ["¿Qué puedo saber? ¿Qué debo hacer? ¿Qué me cabe esperar?", "¿Quién soy? ¿De dónde vengo? ¿Adónde voy?", "¿Qué hora es? ¿Qué día es? ¿Qué año es?", "Ninguna"], r: 0, e: "A 805 / B 833." },
      { p: "¿Es seguro que los vecinos ajustaban sus relojes con el paseo de Kant?", o: ["No: es una leyenda famosa, aunque su puntualidad era real", "Sí, está en las actas de la ciudad", "Sí, lo dice Kant", "Nunca se ha contado"], r: 0, e: "La popularizó Heine en 1834." }
    ]
  },
  {
    id: "aufklarung", seccion: "vida", quien: "Immanuel Kant", nombre: "¿Qué es la Ilustración?", orig: "Was ist Aufklärung?", l: "de", emoji: "💡",
    fechas: "1784", lema: "Sapere aude!",
    bio: [
      "En diciembre de 1783, un pastor de Berlín escribió en una nota al pie, en la revista Berlinische Monatsschrift: «¿Qué es la Ilustración? Esta pregunta… casi tan importante como qué es la verdad, debería responderse». Dos grandes pensadores respondieron en 1784: el filósofo judío Moses Mendelssohn, en septiembre, y Kant, en diciembre.",
      "Kant definió la Ilustración como la salida del ser humano de su «minoría de edad», es decir, de la incapacidad de servirse de su propio entendimiento sin la guía de otro. Y esa minoría es culpa nuestra cuando no se debe a falta de inteligencia, sino a falta de valor. Por eso propuso un lema latino del poeta Horacio: Sapere aude, «¡atrévete a saber!».",
      "¿Por qué seguimos siendo menores de edad? Por pereza y cobardía: es cómodo que un libro piense por mí, que un médico decida mi dieta o que un consejero de conciencia decida por mí. Kant distingue el uso público de la razón, el de quien escribe como intelectual ante todo el público, que debe ser libre, del uso privado, el de quien cumple un cargo, que puede limitarse."
    ],
    ideas: [
      "Minoría de edad: no atreverse a pensar por uno mismo.",
      "Sapere aude: ¡ten el valor de servirte de tu propio entendimiento!",
      "Uso público de la razón: la libertad de expresar públicamente lo que uno piensa es la condición de la Ilustración.",
      "Proceso, no meta: Kant decía que no vivía en una época ilustrada, sino en una época de Ilustración: un camino que aún se recorre."
    ],
    frases: [
      { o: "Aufklärung ist der Ausgang des Menschen aus seiner selbst verschuldeten Unmündigkeit.", l: "de", es: "La Ilustración es la salida del ser humano de su minoría de edad, de la que él mismo es culpable.", ref: "Kant, Respuesta a la pregunta: ¿Qué es la Ilustración? (1784), primera frase", nota: "Cotejado con German History in Documents and Images (ortografía modernizada).", autor: "¿Qué es la Ilustración?" },
      { o: "Sapere aude! Habe Mut, dich deines eigenen Verstandes zu bedienen! ist also der Wahlspruch der Aufklärung.", l: "de", es: "¡Sapere aude! ¡Ten valor para servirte de tu propio entendimiento!: este es, pues, el lema de la Ilustración.", ref: "Kant, ¿Qué es la Ilustración? (1784)", nota: "Cotejado con la misma fuente. «Sapere aude» viene de Horacio, Epístolas I 2 40.", autor: "¿Qué es la Ilustración?" },
      { o: "Faulheit und Feigheit sind die Ursachen, warum ein so großer Teil der Menschen,", l: "de", es: "La pereza y la cobardía son las causas por las que una parte tan grande de los seres humanos… sigue siendo con gusto menor de edad durante toda su vida.", ref: "Kant, ¿Qué es la Ilustración? (1784)", nota: "Cotejado el comienzo de la frase con la misma fuente; el final se da en traducción.", autor: "¿Qué es la Ilustración?" }
    ],
    videos: [],
    curiosidad: "Kant terminó su ensayo firmando «Königsberg en Prusia, 30 de septiembre de 1784». Al leer después el de Mendelssohn, añadió una nota diciendo que no lo conocía al escribir el suyo. Hoy es uno de los textos de filosofía más leídos en los colegios del mundo.",
    reflexion: "¿En qué temas dejas que otros piensen por ti (redes, influencers, amigos, una aplicación)? Elige uno y escribe cómo podrías empezar a pensarlo por tu cuenta.",
    quiz: [
      { p: "¿Qué es la Ilustración para Kant?", o: ["La salida del ser humano de su minoría de edad culpable", "Una lámpara", "Una época de reyes", "Una religión"], r: 0, e: "Primera frase del ensayo." },
      { p: "¿Qué significa «Sapere aude»?", o: ["¡Atrévete a saber!", "Sabe callar", "Sé obediente", "Aprende latín"], r: 0, e: "Un verso de Horacio." },
      { p: "¿Cuáles son las causas de la minoría de edad?", o: ["La pereza y la cobardía", "La pobreza y el clima", "La edad y la estatura", "Ninguna"], r: 0, e: "Es cómodo que otros piensen por mí." },
      { p: "¿Qué otro pensador respondió la misma pregunta en 1784?", o: ["Moses Mendelssohn", "Voltaire", "Hegel", "Descartes"], r: 0, e: "En septiembre; Kant, en diciembre." },
      { p: "¿Qué uso de la razón debe ser siempre libre según Kant?", o: ["El uso público, ante todo el público lector", "El privado, en el cargo", "Ninguno", "Solo el del rey"], r: 0, e: "La libertad de expresión intelectual." }
    ]
  },

  /* ============================ ¿QUÉ PUEDO SABER? ============================ */
  {
    id: "hume", seccion: "conocer", quien: "Immanuel Kant", nombre: "Hume despierta a Kant", orig: "Prolegomena", l: "de", emoji: "⏰",
    fechas: "Prolegómenos, 1783", lema: "El despertador escocés",
    bio: [
      "Durante años, Kant enseñó la metafísica de Leibniz y de Christian Wolff, que pretendía demostrar con la razón pura la existencia de Dios, la inmortalidad del alma y la estructura del mundo. Kant lo llamará después un «sueño dogmático»: afirmar sin haber examinado antes si la razón puede llegar tan lejos.",
      "Leer a David Hume lo despertó. Hume había mostrado que la idea de causa, de que algo produce necesariamente otra cosa, no viene ni de la lógica ni de la experiencia, sino de la costumbre. Si eso era cierto, ¡la ciencia de Newton se quedaba sin fundamento seguro!",
      "Kant no aceptó la conclusión escéptica de Hume, pero sí su desafío: buscar cómo es posible un conocimiento necesario y universal. En 1783 escribió los Prolegómenos a toda metafísica futura, una introducción más breve y clara a su Crítica, porque muchos lectores la habían encontrado muy difícil."
    ],
    ideas: [
      "Dogmatismo: afirmar sin examinar los límites de la razón.",
      "Escepticismo: dudar de que podamos conocer con certeza (Hume).",
      "Criticismo: el camino de Kant, examinar la razón para saber qué puede y qué no puede conocer.",
      "Racionalistas y empiristas: Kant quiso unir lo mejor de ambos: la razón aporta la forma y la experiencia, el contenido."
    ],
    frases: [
      { o: "Ich gestehe frei: die Erinnerung des David Hume war eben dasjenige,", l: "de", es: "Lo confieso con franqueza: la advertencia de David Hume fue precisamente lo que…", ref: "Kant, Prolegómenos (1783), Prefacio (AA IV 260)", nota: "Cotejado con Projekt Gutenberg-DE (ortografía modernizada). La frase continúa en la siguiente cita.", autor: "Prolegómenos" },
      { o: "was mir vor vielen Jahren zuerst den dogmatischen Schlummer unterbrach,", l: "de", es: "…hace muchos años interrumpió por primera vez mi sueño dogmático…", ref: "Kant, Prolegómenos (1783), Prefacio (AA IV 260)", nota: "Cotejado con la misma fuente. Sigue: «…y dio a mis investigaciones en el campo de la filosofía especulativa una dirección completamente distinta».", autor: "Prolegómenos" }
    ],
    videos: [],
    curiosidad: "Kant era tan respetado que, cuando se quejó de que nadie entendía la Crítica, un lector le contestó con una reseña que la comparaba con el idealismo de Berkeley. A Kant le molestó tanto que respondió en los Prolegómenos… ¡y luego reescribió partes de la Crítica en su segunda edición (1787)!",
    reflexion: "Kant dice que una idea de otro (Hume) le cambió la dirección de su pensamiento. ¿Alguna vez una persona, un libro o una conversación te hizo cambiar de opinión? ¿Qué pasó?",
    quiz: [
      { p: "¿Quién despertó a Kant de su «sueño dogmático»?", o: ["David Hume", "Descartes", "Platón", "Newton"], r: 0, e: "Prolegómenos, Prefacio." },
      { p: "¿Qué había dicho Hume sobre la causalidad?", o: ["Que nace de la costumbre, no de la lógica ni de la observación directa", "Que es innata", "Que es falsa", "Que solo Dios la conoce"], r: 0, e: "Por eso Kant temía por la ciencia." },
      { p: "¿Qué es el criticismo?", o: ["Examinar la razón para conocer sus límites", "Criticar a todo el mundo", "Dudar de todo", "Creer sin pensar"], r: 0, e: "Ni dogmatismo ni escepticismo." },
      { p: "¿Por qué escribió Kant los Prolegómenos?", o: ["Para explicar de forma más breve su difícil Crítica", "Para ganar un premio", "Para criticar a Hume", "Para un periódico"], r: 0, e: "1783." },
      { p: "¿Qué quería unir Kant?", o: ["Lo mejor del racionalismo y del empirismo", "La física y la cocina", "Prusia y Francia", "Nada"], r: 0, e: "Razón y experiencia." }
    ]
  },
  {
    id: "copernico", seccion: "conocer", quien: "Immanuel Kant", nombre: "El giro copernicano", orig: "Kritik der reinen Vernunft", l: "de", emoji: "🔄",
    fechas: "Crítica de la razón pura, 1781 / 1787", lema: "Los objetos giran alrededor del sujeto",
    bio: [
      "En el prefacio a la segunda edición de la Crítica de la razón pura (1787), Kant propone un experimento mental. Hasta ahora se suponía que nuestro conocimiento debía ajustarse a los objetos. Pero así nunca se explicaba cómo podemos saber algo de ellos con necesidad, antes de la experiencia.",
      "Su propuesta: ¿y si fueran los objetos los que se ajustan a nuestro modo de conocer? Es lo que hizo Copérnico: como no lograba explicar los movimientos del cielo suponiendo que los astros giraban alrededor del observador, probó a hacer girar al observador. Por eso se habla del «giro copernicano» de Kant.",
      "Imagina unas gafas azules que no te puedes quitar: todo lo que veas será azul. Eso no lo aprendes de cada objeto; lo sabes por las gafas. De modo parecido, todo lo que conocemos pasa por las «gafas» de nuestra sensibilidad (espacio y tiempo) y de nuestro entendimiento (las categorías). Por eso podemos saber algunas cosas a priori."
    ],
    ideas: [
      "Giro copernicano: el sujeto que conoce no es pasivo; ordena lo que recibe.",
      "A priori: lo que se conoce independientemente de la experiencia, de forma necesaria y universal.",
      "A posteriori: lo que se conoce por la experiencia.",
      "Fenómeno: el objeto tal como se nos aparece, ya ordenado por nuestras formas de conocer."
    ],
    frases: [
      { o: "Bisher nahm man an, alle unsere Erkenntnis müsse sich nach den Gegenständen richten,", l: "de", es: "Hasta ahora se suponía que todo nuestro conocimiento debía regirse por los objetos…", ref: "Kant, Crítica de la razón pura, Prefacio a la 2.ª edición (B XVI)", nota: "Cotejado con Projekt Gutenberg-DE (ortografía modernizada).", autor: "Crítica de la razón pura" },
      { o: "Es ist hiermit ebenso, als mit den ersten Gedanken des Kopernikus bewandt,", l: "de", es: "Con esto sucede lo mismo que con los primeros pensamientos de Copérnico…", ref: "Kant, Crítica de la razón pura, Prefacio a la 2.ª edición (B XVI)", nota: "Cotejado con la misma fuente. Kant nunca usa la expresión «giro copernicano»: la acuñaron sus lectores.", autor: "Crítica de la razón pura" }
    ],
    videos: [],
    curiosidad: "Kant también hizo astronomía de verdad. En 1755, en su Historia general de la naturaleza y teoría del cielo, propuso que el sistema solar se formó a partir de una nube de materia en rotación. Décadas después Laplace propuso algo parecido, y hoy se habla de la hipótesis de Kant-Laplace.",
    reflexion: "Piensa en tus «gafas»: ¿qué formas de ver el mundo pones tú, sin darte cuenta, en todo lo que conoces (tu lengua, tu cultura, tus emociones)? ¿Se pueden quitar algunas?",
    quiz: [
      { p: "¿En qué consiste el «giro copernicano» de Kant?", o: ["En suponer que los objetos se ajustan a nuestro modo de conocer", "En estudiar astronomía", "En girar en círculos", "En negar la experiencia"], r: 0, e: "Prefacio a la 2.ª edición." },
      { p: "¿Qué significa «a priori»?", o: ["Independiente de la experiencia, necesario y universal", "Que se aprende viajando", "Primero en una carrera", "Falso"], r: 0, e: "Frente a «a posteriori»." },
      { p: "¿Qué es un fenómeno para Kant?", o: ["El objeto tal como se nos aparece", "Un monstruo", "Algo imposible", "La cosa en sí"], r: 0, e: "Lo que conocemos." },
      { p: "¿Usó Kant la expresión «giro copernicano»?", o: ["No: la acuñaron sus lectores; él se compara con Copérnico", "Sí, es el título del libro", "Sí, en cada página", "No sabía quién era Copérnico"], r: 0, e: "B XVI." },
      { p: "¿Qué propuso Kant en astronomía en 1755?", o: ["Que el sistema solar se formó de una nube en rotación", "Que la Tierra es plana", "Que el Sol gira alrededor de la Tierra", "Nada"], r: 0, e: "Hipótesis de Kant-Laplace." }
    ]
  },
  {
    id: "espacio", seccion: "conocer", quien: "Immanuel Kant", nombre: "Espacio y tiempo: las gafas de la mente", orig: "Transzendentale Ästhetik", l: "de", emoji: "📐",
    fechas: "Crítica de la razón pura, 1781", lema: "Todo empieza con la experiencia… pero no todo viene de ella",
    bio: [
      "La Crítica de la razón pura comienza con una frase que concede mucho a los empiristas: no hay duda de que todo nuestro conocimiento empieza con la experiencia. Pero enseguida añade: eso no significa que todo él provenga de la experiencia. Nuestra mente pone algo de su parte.",
      "Para Kant, el espacio y el tiempo no son cosas que estén «allá afuera» ni conceptos que saquemos de observar objetos. Son las formas de nuestra sensibilidad: el marco en el que necesariamente percibimos todo. No puedes imaginar un objeto fuera del espacio, ni un suceso fuera del tiempo.",
      "Por eso la geometría y la aritmética valen a priori para todo lo que podamos experimentar: estudian las formas de ese marco. Kant llamó «estética trascendental» a esta parte de la obra, usando «estética» en su sentido griego de sensación (aísthesis), no de belleza."
    ],
    ideas: [
      "Sensibilidad: la capacidad de recibir impresiones; sus formas son el espacio (para lo exterior) y el tiempo (para todo).",
      "Intuición: la presentación inmediata de algo a los sentidos.",
      "Juicios sintéticos a priori: amplían nuestro conocimiento y, sin embargo, son necesarios. Ejemplo de Kant: 7 + 5 = 12.",
      "Trascendental: lo que estudia las condiciones que hacen posible el conocimiento."
    ],
    frases: [
      { o: "Daß alle unsere Erkenntnis mit der Erfahrung anfange, daran ist gar kein Zweifel;", l: "de", es: "No hay ninguna duda de que todo nuestro conocimiento comienza con la experiencia…", ref: "Kant, Crítica de la razón pura, Introducción, I (B 1)", nota: "Cotejado con Projekt Gutenberg-DE (2.ª edición, ortografía modernizada).", autor: "Crítica de la razón pura" },
      { o: "Wenn aber gleich alle unsere Erkenntnis mit der Erfahrung anhebt, so entspringt sie darum doch nicht eben alle aus der Erfahrung.", l: "de", es: "Pero, aunque todo nuestro conocimiento comience con la experiencia, no por eso surge todo él de la experiencia.", ref: "Kant, Crítica de la razón pura, Introducción, I (B 1)", nota: "Cotejado con la misma fuente.", autor: "Crítica de la razón pura" },
      { o: "Der Raum ist eine notwendige Vorstellung a priori, die allen äußeren Anschauungen zum Grunde liegt.", l: "de", es: "El espacio es una representación necesaria a priori que está a la base de todas las intuiciones externas.", ref: "Kant, Crítica de la razón pura, Estética trascendental, § 2 (B 38)", nota: "Cotejado con la misma fuente.", autor: "Crítica de la razón pura" }
    ],
    videos: [],
    curiosidad: "En el siglo XIX aparecieron geometrías no euclidianas, y en el XX Einstein mostró que el espacio-tiempo físico se curva. ¿Se equivocó Kant? Los filósofos todavía lo discuten: algunos dicen que Kant hablaba del marco de nuestra percepción, no de la estructura física del universo.",
    reflexion: "Intenta imaginar algo que no esté en ningún lugar ni en ningún momento. ¿Puedes? ¿Qué te dice eso sobre tu mente?",
    quiz: [
      { p: "¿Con qué empieza todo nuestro conocimiento según Kant?", o: ["Con la experiencia", "Con Dios", "Con los libros", "Con nada"], r: 0, e: "Introducción, B 1." },
      { p: "¿Todo el conocimiento procede de la experiencia?", o: ["No: la mente aporta formas a priori", "Sí, todo", "Solo las matemáticas", "No existe el conocimiento"], r: 0, e: "«No por eso surge todo de ella»." },
      { p: "¿Qué son el espacio y el tiempo para Kant?", o: ["Formas a priori de la sensibilidad", "Cosas que existen solas", "Ilusiones", "Inventos de Newton"], r: 0, e: "Estética trascendental." },
      { p: "¿Qué ejemplo da Kant de juicio sintético a priori?", o: ["7 + 5 = 12", "Llueve", "Todos los solteros no están casados", "El café es amargo"], r: 0, e: "Amplía y es necesario." },
      { p: "¿Qué significa «estética» en «estética trascendental»?", o: ["Teoría de la sensibilidad (del griego aísthesis)", "Teoría de la belleza", "Maquillaje", "Arquitectura"], r: 0, e: "No se refiere a lo bello." }
    ]
  },
  {
    id: "categorias", seccion: "conocer", quien: "Immanuel Kant", nombre: "Conceptos e intuiciones", orig: "Transzendentale Logik", l: "de", emoji: "🧩",
    fechas: "Crítica de la razón pura, 1781", lema: "Pensamientos sin contenido son vacíos",
    bio: [
      "Para conocer no basta sentir. La sensibilidad nos da intuiciones (colores, sonidos, formas en el espacio y el tiempo), pero el entendimiento las ordena con conceptos. Una ensalada de sensaciones no es todavía conocimiento: hay que unirla y decir «esto es una manzana que cae».",
      "Kant encontró doce conceptos puros del entendimiento, las categorías, que la mente aplica a toda experiencia posible: unidad, pluralidad, realidad, sustancia, causa, posibilidad, necesidad y otras. La causalidad, que preocupaba a Hume, es una de ellas: no la vemos en las cosas, pero la ponemos para que la experiencia sea un mundo ordenado.",
      "De ahí su frase célebre: los pensamientos sin contenido son vacíos y las intuiciones sin conceptos son ciegas. La razón necesita los datos de los sentidos, y los sentidos necesitan la organización de la razón. Racionalistas y empiristas tenían, cada uno, la mitad de la verdad."
    ],
    ideas: [
      "Entendimiento: la facultad de los conceptos y de los juicios.",
      "Categorías: doce conceptos puros (como sustancia y causa) que hacen posible la experiencia.",
      "Síntesis: el conocimiento une la diversidad de lo sentido en la unidad de un concepto.",
      "Respuesta a Hume: la causalidad no viene de la costumbre, sino que es una condición a priori de toda experiencia de objetos."
    ],
    frases: [
      { o: "Gedanken ohne Inhalt sind leer, Anschauungen ohne Begriffe sind blind.", l: "de", es: "Los pensamientos sin contenido son vacíos; las intuiciones sin conceptos son ciegas.", ref: "Kant, Crítica de la razón pura, Lógica trascendental, Introducción, I (A 51 / B 75)", nota: "Cotejado con Projekt Gutenberg-DE (2.ª edición, ortografía modernizada).", autor: "Crítica de la razón pura" },
      { o: "Daher ist es ebenso notwendig, seine Begriffe sinnlich zu machen,", l: "de", es: "Por eso es tan necesario hacer sensibles los conceptos (darles un objeto en la intuición) como hacer comprensibles las intuiciones (ponerlas bajo conceptos).", ref: "Kant, Crítica de la razón pura (A 51 / B 75)", nota: "Cotejado el comienzo de la frase con la misma fuente; el resto se da en traducción." }
    ],
    videos: [],
    curiosidad: "Kant era un gran conversador de sobremesa y casi siempre invitaba a almorzar a varios amigos, entre ellos comerciantes como el inglés Joseph Green. Se dice que buena parte de la Crítica de la razón pura fue discutida, frase por frase, con Green.",
    reflexion: "Piensa en un video que viste sin saber de qué se trataba: lo veías, pero no lo entendías. Luego alguien te explicó el contexto. ¿Cambió lo que «veías»? ¿Qué te dice eso sobre conceptos e intuiciones?",
    quiz: [
      { p: "¿Cómo son los pensamientos sin contenido según Kant?", o: ["Vacíos", "Ciegos", "Perfectos", "Divinos"], r: 0, e: "A 51 / B 75." },
      { p: "¿Cómo son las intuiciones sin conceptos?", o: ["Ciegas", "Vacías", "Claras", "Verdaderas"], r: 0, e: "Hace falta ordenarlas." },
      { p: "¿Cuántas categorías encontró Kant?", o: ["Doce", "Tres", "Diez", "Cien"], r: 0, e: "Organizadas en cuatro grupos de tres." },
      { p: "¿Cuál de estas es una categoría?", o: ["Causa", "Rojo", "Manzana", "Königsberg"], r: 0, e: "Junto a sustancia, unidad, necesidad…" },
      { p: "¿Qué tenían racionalistas y empiristas según esta idea?", o: ["Cada uno, la mitad de la verdad", "Toda la verdad", "Ninguna verdad", "La misma idea"], r: 0, e: "Razón y experiencia se necesitan." }
    ]
  },
  {
    id: "limites", seccion: "conocer", quien: "Immanuel Kant", nombre: "Los límites de la razón", orig: "Ding an sich", l: "es", emoji: "🚧",
    fechas: "Crítica de la razón pura, 1781", lema: "Hasta aquí puede llegar la razón",
    bio: [
      "Si solo conocemos lo que pasa por las «gafas» del espacio, el tiempo y las categorías, entonces solo conocemos fenómenos, las cosas tal como se nos aparecen. Las cosas tal como son en sí mismas, independientemente de nosotros, quedan fuera de nuestro conocimiento. Kant las llama «cosa en sí» o noúmeno.",
      "Pero la razón quiere ir más allá: pregunta por el alma, por el universo como un todo y por Dios. Cuando intenta demostrar algo sobre ellos, cae en ilusiones y contradicciones. Kant muestra cuatro antinomias: puede «probarse» con igual fuerza que el mundo tuvo un comienzo en el tiempo y que no lo tuvo, que hay libertad y que todo está determinado…",
      "Por eso la metafísica tradicional no puede ser ciencia. Esto no significa que Dios, la libertad o el alma no existan: significa que no se pueden demostrar ni refutar teóricamente. Kant dice en el prefacio de 1787 que tuvo que suprimir el saber para dejar sitio a la fe, y esos temas regresarán en la moral."
    ],
    ideas: [
      "Fenómeno: lo que conocemos, la cosa tal como se nos aparece.",
      "Noúmeno o cosa en sí: la cosa independientemente de nuestro modo de conocer; podemos pensarla, pero no conocerla.",
      "Antinomias: contradicciones en que cae la razón cuando quiere conocer el universo como totalidad.",
      "Ideas de la razón (alma, mundo, Dios): no dan conocimiento, pero orientan la investigación, como un horizonte."
    ],
    frases: [
      { o: "Kritik der reinen Vernunft, Vorrede B XXX", l: "es", es: "Tuve que suprimir el saber para dejar sitio a la fe.", ref: "Kant, Crítica de la razón pura, Prefacio a la 2.ª edición (B XXX) (resumen)", nota: "Traducción de una frase muy conocida; no la cotejamos aquí con el texto alemán. «Fe» se refiere a la fe racional que se apoya en la moral, no a creer cualquier cosa." },
      { o: "Kritik der reinen Vernunft, Antinomie", l: "es", es: "Tesis: el mundo tiene un comienzo en el tiempo y está limitado en el espacio. Antítesis: el mundo no tiene comienzo ni límites; es infinito en el tiempo y en el espacio.", ref: "Kant, Crítica de la razón pura, primera antinomia (A 426 / B 454) (resumen)", nota: "Resumen fiel de la primera antinomia. No cotejamos aquí el texto alemán." }
    ],
    videos: [],
    curiosidad: "El poeta Heinrich von Kleist entró en crisis en 1801 al leer a Kant: escribió a su novia que, si todos viéramos a través de cristales verdes, no podríamos saber si las cosas son verdes o solo lo parecen, y que entonces la verdad absoluta era inalcanzable. Así de fuerte golpeó Kant a su época.",
    reflexion: "¿Hay preguntas que la ciencia nunca podrá responder? Escribe una que te parezca de ese tipo y explica por qué.",
    quiz: [
      { p: "¿Qué conocemos según Kant?", o: ["Fenómenos: las cosas como se nos aparecen", "Las cosas en sí", "Nada", "Solo a Dios"], r: 0, e: "Pasados por nuestras formas de conocer." },
      { p: "¿Qué es el noúmeno?", o: ["La cosa en sí, que podemos pensar pero no conocer", "Un número", "Un fenómeno", "Un sueño"], r: 0, e: "«Ding an sich»." },
      { p: "¿Qué es una antinomia?", o: ["Una contradicción en que cae la razón al querer conocer el todo", "Un antídoto", "Un poema", "Una ley"], r: 0, e: "Kant expone cuatro." },
      { p: "¿Puede la metafísica tradicional demostrar que Dios existe?", o: ["No, según Kant: ni demostrarlo ni refutarlo teóricamente", "Sí, fácilmente", "Solo los domingos", "Sí, con matemáticas"], r: 0, e: "El tema vuelve en la moral." },
      { p: "¿Qué poeta entró en crisis al leer a Kant?", o: ["Heinrich von Kleist", "Goethe", "Shakespeare", "Homero"], r: 0, e: "La «crisis kantiana» de 1801." }
    ]
  },

  /* ============================ ¿QUÉ DEBO HACER? ============================ */
  {
    id: "voluntad", seccion: "obrar", quien: "Immanuel Kant", nombre: "La buena voluntad", orig: "Grundlegung zur Metaphysik der Sitten", l: "de", emoji: "💎",
    fechas: "Fundamentación, 1785", lema: "Lo único bueno sin restricción",
    bio: [
      "En 1785 Kant publicó la Fundamentación de la metafísica de las costumbres, un libro corto que cambió la ética. Empieza con una tesis audaz: lo único que podemos considerar bueno sin ninguna restricción es una buena voluntad.",
      "La inteligencia, el valor, la riqueza, el poder o incluso la felicidad pueden usarse para el mal: un ladrón inteligente es más peligroso que uno torpe. En cambio, la buena voluntad, la intención de hacer lo correcto porque es correcto, brilla «como una joya», aunque no logre su objetivo.",
      "Kant distingue tres casos con un ejemplo: un comerciante que no engaña a los niños porque le conviene a su negocio (actúa conforme al deber, pero por interés); alguien que ayuda porque le nace (es amable, pero lo mueve la inclinación); y quien ayuda aun sin ganas, porque es su deber. Solo esta última acción tiene, para Kant, valor moral propiamente dicho."
    ],
    ideas: [
      "Buena voluntad: querer hacer el bien por deber, no por interés ni por inclinación.",
      "Conforme al deber o por deber: no basta hacer lo correcto; importa por qué se hace.",
      "Ética formal: Kant no da una lista de cosas buenas, sino un criterio para examinar cualquier acción.",
      "Contra el cálculo de consecuencias: el valor moral está en la intención y el principio, no en el resultado."
    ],
    frases: [
      { o: "Es ist überall nichts in der Welt, ja überhaupt auch außer derselben zu denken möglich,", l: "de", es: "En ninguna parte del mundo, ni aun fuera de él, es posible pensar nada que pueda considerarse bueno sin restricción, salvo una buena voluntad.", ref: "Kant, Fundamentación de la metafísica de las costumbres, sección I (AA IV 393)", nota: "Cotejado el comienzo de la frase con el PDF de la Hochschule für Philosophie de Múnich; el final («…als allein ein guter Wille») se da en traducción.", autor: "Fundamentación" },
      { o: "Grundlegung, AA IV 394", l: "es", es: "Aunque no lograra nada, la buena voluntad brillaría por sí misma como una joya, como algo que tiene su pleno valor en sí mismo.", ref: "Kant, Fundamentación…, sección I (AA IV 394) (resumen)", nota: "Paráfrasis fiel del pasaje de la joya. No cotejamos aquí el texto alemán." }
    ],
    videos: [],
    curiosidad: "Kant creía que la moral no depende de ser «buena gente» por carácter. Sus primeros biógrafos cuentan que ayudaba con dinero, sin hacer alarde, a sus hermanos y parientes pobres. ¡Lo bueno no necesita público!",
    reflexion: "Piensa en una buena acción que hiciste. ¿La hiciste por interés, porque te nacía o porque era tu deber? ¿Importa la razón si el resultado es el mismo?",
    quiz: [
      { p: "¿Qué es lo único bueno sin restricción para Kant?", o: ["Una buena voluntad", "La felicidad", "La inteligencia", "El dinero"], r: 0, e: "Fundamentación, sección I." },
      { p: "¿Por qué la inteligencia no es buena sin restricción?", o: ["Porque puede usarse para el mal", "Porque es escasa", "Porque es aburrida", "Sí lo es"], r: 0, e: "Un ladrón inteligente es más peligroso." },
      { p: "El comerciante que no engaña porque le conviene, ¿actúa por deber?", o: ["No: actúa conforme al deber, pero por interés", "Sí, por deber", "Actúa mal", "No hace nada"], r: 0, e: "Ejemplo del propio Kant." },
      { p: "¿Dónde está el valor moral de una acción para Kant?", o: ["En la intención y el principio con que se hace", "En el resultado", "En el aplauso", "En el dinero ganado"], r: 0, e: "Ética de la intención." },
      { p: "¿Con qué compara Kant la buena voluntad?", o: ["Con una joya que brilla por sí misma", "Con una vela", "Con un reloj", "Con una montaña"], r: 0, e: "AA IV 394." }
    ]
  },
  {
    id: "imperativo", seccion: "obrar", quien: "Immanuel Kant", nombre: "El imperativo categórico", orig: "Kategorischer Imperativ", l: "de", emoji: "⚖️",
    fechas: "Fundamentación, 1785", lema: "¿Y si todos hicieran lo mismo?",
    bio: [
      "Kant distingue dos tipos de mandatos. Los imperativos hipotéticos dicen: «si quieres X, haz Y» («si quieres aprobar, estudia»). Solo obligan si quieres el fin. El imperativo categórico, en cambio, manda sin condiciones: es el mandato de la moral.",
      "Su primera formulación es una prueba: actúa solo según la regla (máxima) que puedas querer que se convierta en ley universal. Antes de actuar, pregúntate: «¿qué pasaría si todos hicieran lo mismo? ¿Podría yo querer eso sin contradecirme?».",
      "Ejemplo de Kant: alguien pide dinero prestado prometiendo devolverlo, sabiendo que no lo hará. Si todos hicieran falsas promesas, nadie creería en las promesas… ¡y prometer se volvería imposible! La máxima se destruye a sí misma. Por eso la falsa promesa es inmoral."
    ],
    ideas: [
      "Máxima: la regla personal con que actúo («cuando me convenga, mentiré»).",
      "Imperativo hipotético: manda bajo condición de un fin (técnico o prudencial).",
      "Imperativo categórico: manda incondicionalmente: universaliza tu máxima.",
      "Universalidad: la moral vale para todos por igual; nadie puede hacerse una excepción."
    ],
    frases: [
      { o: "handle nur nach derjenigen Maxime, durch die du zugleich wollen kannst, daß sie ein allgemeines Gesetz werde.", l: "de", es: "Obra solo según aquella máxima por la cual puedas querer al mismo tiempo que se convierta en ley universal.", ref: "Kant, Fundamentación…, sección II (AA IV 421)", nota: "Cotejado con el PDF de la Hochschule für Philosophie de Múnich (con «daß», ortografía de la época).", autor: "Fundamentación" },
      { o: "Handle so, daß die Maxime deines Willens jederzeit zugleich als Prinzip einer allgemeinen Gesetzgebung gelten könne.", l: "de", es: "Obra de tal modo que la máxima de tu voluntad pueda valer siempre, al mismo tiempo, como principio de una legislación universal.", ref: "Kant, Crítica de la razón práctica, § 7 (1788)", nota: "Cotejado con una edición escolar en PDF (lernhelfer.de). Es la «ley fundamental de la razón pura práctica».", autor: "Crítica de la razón práctica" }
    ],
    videos: [{ id: "9HR75xPTW8g", titulo: "El imperativo categórico y la ética kantiana (explicado fácil)", canal: "KANIK TIME", idioma: "Español" }],
    curiosidad: "El imperativo categórico no es la «regla de oro» («no hagas a otro lo que no quieres que te hagan»). Kant mismo lo aclara en una nota de la Fundamentación: la regla de oro depende de lo que cada uno desee, mientras que el imperativo pide una ley que valga para todos.",
    reflexion: "Aplica la prueba a algo de tu vida diaria: copiar en un examen, colarse en una fila, no pagar el pasaje. ¿Qué pasaría si todos lo hicieran? ¿Podrías quererlo sin contradecirte?",
    quiz: [
      { p: "¿Qué manda el imperativo categórico (1.ª formulación)?", o: ["Obrar según máximas que puedas querer como ley universal", "Obedecer al rey", "Buscar la felicidad", "Hacer lo que todos hacen"], r: 0, e: "AA IV 421." },
      { p: "«Si quieres aprobar, estudia» es un imperativo…", o: ["Hipotético", "Categórico", "Moral absoluto", "Ninguno"], r: 0, e: "Depende de querer el fin." },
      { p: "¿Por qué la falsa promesa es inmoral para Kant?", o: ["Porque universalizada destruiría la práctica de prometer", "Porque es ilegal", "Porque a veces falla", "No es inmoral"], r: 0, e: "La máxima se contradice." },
      { p: "¿Qué es una máxima?", o: ["La regla personal con que actúo", "La nota más alta", "Un refrán", "Una ley del Estado"], r: 0, e: "«Cuando me convenga, haré tal cosa»." },
      { p: "¿Es el imperativo categórico lo mismo que la regla de oro?", o: ["No: Kant los distingue expresamente", "Sí, idénticos", "Es más débil", "No tiene relación con la moral"], r: 0, e: "Nota en la Fundamentación." }
    ]
  },
  {
    id: "dignidad", seccion: "obrar", quien: "Immanuel Kant", nombre: "Dignidad: nunca solo un medio", orig: "Zweck an sich selbst", l: "de", emoji: "🫱🏽‍🫲🏿",
    fechas: "Fundamentación, 1785", lema: "Las personas no tienen precio",
    bio: [
      "Kant da otra formulación del imperativo categórico: trata a la humanidad, en ti y en los demás, siempre como un fin y nunca solo como un medio. Las cosas pueden usarse; las personas, no solo usarse.",
      "Ojo con la palabra «solo»: todos nos usamos como medios todo el tiempo. El conductor del bus me sirve para llegar al colegio. Lo inmoral es tratarlo solo como medio: engañarlo, obligarlo o ignorar su voluntad. Respetar a alguien como fin es contar con su consentimiento y su libertad.",
      "Kant explica que en el «reino de los fines» todo tiene o un precio o una dignidad. Lo que tiene precio puede reemplazarse por otra cosa equivalente. Lo que está por encima de todo precio, y no admite equivalente, tiene dignidad. Por eso las personas no se compran ni se venden."
    ],
    ideas: [
      "Fin en sí mismo: la persona racional vale por sí misma, no por su utilidad.",
      "Dignidad frente a precio: las cosas tienen precio; las personas, dignidad.",
      "Consentimiento: tratar a alguien como fin incluye que pueda aceptar libremente lo que hago con él.",
      "En Colombia: el artículo 1 de la Constitución dice que el Estado está fundado en el respeto de la dignidad humana; la Corte Constitucional la invoca constantemente."
    ],
    frases: [
      { o: "Handle so, daß du die Menschheit sowohl in deiner Person, als in der Person eines jeden andern", l: "de", es: "Obra de tal modo que trates a la humanidad, tanto en tu persona como en la de cualquier otro, siempre al mismo tiempo como fin y nunca solo como medio.", ref: "Kant, Fundamentación…, sección II (AA IV 429)", nota: "Cotejado el comienzo de la fórmula con el PDF de la Hochschule für Philosophie de Múnich; el final («…jederzeit zugleich als Zweck, niemals bloß als Mittel brauchest») se da en traducción.", autor: "Fundamentación" },
      { o: "Grundlegung, AA IV 434", l: "es", es: "En el reino de los fines todo tiene o un precio o una dignidad. Lo que tiene precio puede ser sustituido por algo equivalente; lo que está por encima de todo precio, y no admite equivalente, tiene dignidad.", ref: "Kant, Fundamentación…, sección II (AA IV 434) (resumen)", nota: "Paráfrasis fiel del pasaje. No lo cotejamos aquí con el texto alemán." }
    ],
    videos: [{ id: "9HR75xPTW8g", titulo: "El imperativo categórico y la ética kantiana (explicado fácil)", canal: "KANIK TIME", idioma: "Español" }],
    curiosidad: "La Declaración Universal de los Derechos Humanos (1948) empieza hablando de la «dignidad intrínseca» de todos los miembros de la familia humana. No cita a Kant, pero muchos estudiosos ven en esa idea un eco de su filosofía.",
    reflexion: "¿Alguna vez te has sentido usado solo como un medio (por un amigo, una empresa, una red social)? ¿Qué hubiera significado que te trataran también como un fin?",
    quiz: [
      { p: "¿Qué manda la fórmula de la humanidad?", o: ["Tratar a las personas siempre también como fin, nunca solo como medio", "No usar nunca a nadie para nada", "Obedecer siempre", "Buscar la utilidad"], r: 0, e: "AA IV 429." },
      { p: "¿Es inmoral pagarle a un taxista para que te lleve?", o: ["No: lo usas como medio, pero respetas su voluntad y su libertad", "Sí, siempre", "Solo si es caro", "Kant no lo permite"], r: 0, e: "La clave es la palabra «solo»." },
      { p: "¿Qué diferencia hay entre precio y dignidad?", o: ["Lo que tiene precio se reemplaza; lo que tiene dignidad no admite equivalente", "Ninguna", "La dignidad es más barata", "El precio es moral"], r: 0, e: "Reino de los fines." },
      { p: "¿Qué artículo de la Constitución colombiana funda el Estado en la dignidad humana?", o: ["El artículo 1", "El artículo 113", "El artículo 22", "El artículo 300"], r: 0, e: "«…fundada en el respeto de la dignidad humana…»." },
      { p: "Crear un perfil falso para manipular a alguien es tratarlo…", o: ["Solo como medio", "Como fin", "Con dignidad", "Con respeto"], r: 0, e: "Sin su consentimiento ni su libertad." }
    ]
  },
  {
    id: "mentira", seccion: "obrar", quien: "Immanuel Kant", nombre: "Autonomía y el asesino en la puerta", orig: "Über ein vermeintes Recht aus Menschenliebe zu lügen", l: "es", emoji: "🚪",
    fechas: "1797", lema: "Darse a sí mismo la ley",
    bio: [
      "Para Kant, la moral no puede venir de afuera: ni del miedo al castigo, ni de la búsqueda de premios, ni siquiera de la obediencia a una autoridad. Una voluntad es autónoma (del griego autós, «uno mismo», y nómos, «ley») cuando se da a sí misma la ley racional. Si obedece a deseos o presiones, es heterónoma.",
      "En 1797, el escritor francés Benjamin Constant planteó una objeción famosa: si un asesino llega a tu puerta y te pregunta dónde se esconde tu amigo, ¿tampoco puedes mentirle? Constant decía que no le debemos la verdad a quien no tiene derecho a ella.",
      "Kant respondió en un breve ensayo, Sobre un supuesto derecho a mentir por amor a los hombres, que mentir es siempre un mal, porque destruye la confianza de la que depende el derecho. Muchos kantianos de hoy creen que aquí Kant fue demasiado rígido y buscan otras salidas (callar, resistirse, engañar al agresor como legítima defensa). ¡El debate sigue abierto!"
    ],
    ideas: [
      "Autonomía: la voluntad se da a sí misma la ley moral, por razón, no por presión.",
      "Heteronomía: obrar movido por algo externo a la razón (miedo, premio, autoridad, deseo).",
      "Deberes perfectos: obligan siempre, como no mentir; deberes imperfectos: dejan margen, como ayudar a otros.",
      "Rigorismo: la acusación de que Kant no admite excepciones, ni siquiera ante un asesino."
    ],
    frases: [
      { o: "Über ein vermeintes Recht aus Menschenliebe zu lügen", l: "es", es: "La veracidad en las declaraciones que no pueden eludirse es un deber formal del ser humano con respecto a cualquiera, por grande que sea el perjuicio que de ello resulte para él o para otro.", ref: "Kant, Sobre un supuesto derecho a mentir por amor a los hombres (1797) (resumen)", nota: "Paráfrasis fiel de la tesis central. No cotejamos aquí el texto alemán." },
      { o: "Grundlegung, AA IV 440", l: "es", es: "La autonomía de la voluntad es la propiedad de la voluntad por la cual ella es una ley para sí misma.", ref: "Kant, Fundamentación…, sección II (AA IV 440) (resumen)", nota: "Traducción didáctica de una definición clave. No la cotejamos aquí con el texto alemán." }
    ],
    videos: [],
    curiosidad: "En 1794 el rey de Prusia, Federico Guillermo II, ordenó a Kant que no escribiera más sobre religión, por su libro La religión dentro de los límites de la mera razón (1793). Kant obedeció «como el más fiel súbdito de Su Majestad»… y cuando el rey murió, en 1797, se consideró liberado de la promesa, que había hecho solo a él.",
    reflexion: "¿Le mentirías al asesino de la puerta? Si dices que sí, ¿cuál sería tu regla y podrías universalizarla? Si dices que no, ¿qué harías para proteger a tu amigo sin mentir?",
    quiz: [
      { p: "¿Qué significa «autonomía» para Kant?", o: ["Que la voluntad se da a sí misma la ley racional", "Hacer lo que uno quiera", "Vivir solo", "Tener carro propio"], r: 0, e: "Autós + nómos." },
      { p: "Si soy bueno solo por miedo al castigo, mi voluntad es…", o: ["Heterónoma", "Autónoma", "Santa", "Libre"], r: 0, e: "La mueve algo externo." },
      { p: "¿Quién planteó el caso del asesino en la puerta?", o: ["Benjamin Constant", "Hume", "Rousseau", "Hegel"], r: 0, e: "1797." },
      { p: "¿Qué respondió Kant?", o: ["Que mentir es siempre un mal, incluso en ese caso", "Que hay que mentir", "Que no importa", "No respondió"], r: 0, e: "Por eso lo acusan de rigorismo." },
      { p: "¿Qué orden recibió Kant del rey en 1794?", o: ["No escribir más sobre religión", "Dejar de enseñar", "Mudarse a Berlín", "Casarse"], r: 0, e: "Federico Guillermo II." }
    ]
  },

  /* ============================ ¿QUÉ ME CABE ESPERAR? ============================ */
  {
    id: "estrellas", seccion: "esperar", quien: "Immanuel Kant", nombre: "El cielo estrellado y la ley moral", orig: "Kritik der praktischen Vernunft", l: "de", emoji: "✨",
    fechas: "Crítica de la razón práctica, 1788", lema: "Dos cosas llenan el ánimo de admiración",
    bio: [
      "La Crítica de la razón práctica (1788) explica que la ley moral es un «hecho de la razón»: la conciencia del deber que todos sentimos. Y si debo, entonces puedo. La moral nos revela que somos libres, aunque la ciencia no pueda demostrar la libertad.",
      "Kant habla del sumo bien: la unión de la virtud y la felicidad merecida. Como en este mundo los buenos no siempre son felices, la razón práctica nos permite esperar, sin demostrarlo, que el alma sea inmortal y que exista un Dios justo. Son los «postulados» de la razón práctica: lo que esperamos porque la moral lo exige, no lo que sabemos.",
      "El libro termina con una frase tan famosa que se grabó en su tumba: dos cosas llenan el ánimo de admiración y respeto siempre nuevos y crecientes, el cielo estrellado sobre mí y la ley moral en mí. Ante el universo me siento pequeño; ante la ley moral descubro mi dignidad."
    ],
    ideas: [
      "Hecho de la razón: la conciencia inmediata de la ley moral.",
      "Debo, luego puedo: el deber implica la libertad.",
      "Sumo bien: virtud y felicidad unidas en proporción justa.",
      "Postulados: libertad, inmortalidad del alma y existencia de Dios, no como conocimientos, sino como esperanzas racionales que la moral justifica."
    ],
    frases: [
      { o: "Zwei Dinge erfüllen das Gemüth mit immer neuer und zunehmender Bewunderung und Ehrfurcht,", l: "de", es: "Dos cosas llenan el ánimo de admiración y respeto siempre nuevos y crecientes,", ref: "Kant, Crítica de la razón práctica, Conclusión (AA V 161)", nota: "Cotejado con un PDF académico (w-k-essler.de) que cita la edición de la Academia, con la ortografía de la época («Gemüth»).", autor: "Crítica de la razón práctica" },
      { o: "je öfter und anhaltender sich das Nachdenken damit beschäftigt: der bestirnte Himmel über mir und das moralische Gesetz in mir.", l: "de", es: "…cuanto más a menudo y con más constancia se ocupa de ellas la reflexión: el cielo estrellado sobre mí y la ley moral en mí.", ref: "Kant, Crítica de la razón práctica, Conclusión (AA V 161)", nota: "Cotejado con la misma fuente.", autor: "Crítica de la razón práctica" }
    ],
    videos: [],
    curiosidad: "Kant fue enterrado en 1804 en la cripta de profesores de la catedral de Königsberg. La ciudad fue arrasada en 1944 y pasó a ser soviética, pero su tumba sobrevivió junto a la catedral. Allí puede leerse, en alemán y en ruso, la frase del cielo estrellado.",
    reflexion: "Sal una noche a mirar el cielo (o busca una foto de la Vía Láctea). ¿Qué sientes? Luego piensa en una vez en que hiciste lo correcto aunque costara. ¿Por qué Kant pone estas dos experiencias juntas?",
    quiz: [
      { p: "¿Qué dos cosas llenan el ánimo de admiración según Kant?", o: ["El cielo estrellado sobre mí y la ley moral en mí", "El mar y la montaña", "El rey y la Iglesia", "El dinero y la fama"], r: 0, e: "Conclusión de la Crítica de la razón práctica." },
      { p: "¿Qué significa «debo, luego puedo»?", o: ["Que el deber implica que soy libre de cumplirlo", "Que puedo hacer todo", "Que debo dinero", "Nada"], r: 0, e: "La moral revela la libertad." },
      { p: "¿Qué es el sumo bien?", o: ["La unión de virtud y felicidad merecida", "El dinero", "La fama", "El placer"], r: 0, e: "Por eso «esperamos»." },
      { p: "¿Qué son los postulados de la razón práctica?", o: ["Libertad, inmortalidad y Dios como esperanzas racionales, no como conocimientos", "Pruebas científicas", "Leyes de Prusia", "Mandamientos"], r: 0, e: "Lo que la moral nos permite esperar." },
      { p: "¿Dónde está grabada hoy esta frase?", o: ["En la tumba de Kant, junto a la catedral de Kaliningrado", "En Berlín", "En la luna", "En ninguna parte"], r: 0, e: "En alemán y en ruso." }
    ]
  },
  {
    id: "belleza", seccion: "esperar", quien: "Immanuel Kant", nombre: "Lo bello y lo sublime", orig: "Kritik der Urteilskraft", l: "de", emoji: "🌋",
    fechas: "Crítica del juicio, 1790", lema: "Gusto sin concepto",
    bio: [
      "En la Crítica del juicio (1790), Kant estudia nuestro juicio sobre lo bello. Cuando digo «esta flor es bella», no hablo solo de que me guste como me gusta un helado: pretendo que todos deberían estar de acuerdo. Y, sin embargo, no puedo demostrarlo con un concepto o una regla.",
      "Lo bello agrada de forma desinteresada (no quiero poseer ni consumir la flor; me basta contemplarla), universal y sin concepto. En la experiencia de lo bello, la imaginación y el entendimiento juegan libremente, en armonía. Por eso discutimos de arte… ¡aunque no haya una fórmula para ganar la discusión!",
      "Lo sublime es distinto: una tormenta, un volcán, el océano o el cielo infinito nos sobrepasan y casi nos asustan. Pero, desde un lugar seguro, descubrimos en nosotros una razón que piensa lo infinito y una dignidad moral que ninguna fuerza natural puede aplastar. Lo sublime está, en el fondo, en nuestra mente."
    ],
    ideas: [
      "Juicio de gusto: «esto es bello» pretende validez universal, aunque se basa en un sentimiento.",
      "Desinterés: lo bello agrada sin deseo de poseerlo.",
      "Juego libre: imaginación y entendimiento se armonizan sin una regla fija.",
      "Lo sublime: lo inmenso o poderoso que nos supera y, a la vez, nos hace sentir la grandeza de la razón."
    ],
    frases: [
      { o: "Schön ist das, was ohne Begriff allgemein gefällt.", l: "de", es: "Bello es lo que agrada universalmente sin concepto.", ref: "Kant, Crítica del juicio, § 9 (1790)", nota: "Cotejado con Projekt Gutenberg-DE (ortografía modernizada).", autor: "Crítica del juicio" },
      { o: "Erhaben nennen wir das, was schlechthin groß ist.", l: "de", es: "Llamamos sublime a lo que es absolutamente grande.", ref: "Kant, Crítica del juicio, § 25 (1790)", nota: "Cotejado con la misma fuente.", autor: "Crítica del juicio" }
    ],
    videos: [],
    curiosidad: "Kant nunca vio una montaña alta, ni el mar abierto lejos de las costas del Báltico, ni un museo importante. Escribió sobre lo sublime y lo bello leyendo libros de viajes y observando la naturaleza de su región. ¡La imaginación también viaja!",
    reflexion: "Piensa en algo que te parece bello (una canción, un paisaje, un dibujo). ¿Crees que todos deberían estar de acuerdo? ¿Cómo convencerías a alguien sin una regla?",
    quiz: [
      { p: "¿Qué es lo bello según Kant (§ 9)?", o: ["Lo que agrada universalmente sin concepto", "Lo que es caro", "Lo que está de moda", "Lo útil"], r: 0, e: "Crítica del juicio." },
      { p: "¿Qué significa que lo bello agrada «desinteresadamente»?", o: ["Sin deseo de poseerlo o consumirlo", "Que aburre", "Que no importa", "Que es gratis"], r: 0, e: "Basta contemplarlo." },
      { p: "¿Cuál es un ejemplo de lo sublime?", o: ["Una tormenta en el océano vista desde un lugar seguro", "Un helado", "Una moneda", "Una silla"], r: 0, e: "Lo inmenso o poderoso." },
      { p: "¿Dónde está lo sublime, en el fondo, según Kant?", o: ["En nuestra mente, que piensa lo infinito", "En los volcanes", "En los museos", "En el dinero"], r: 0, e: "§ 23 y siguientes." },
      { p: "¿Qué facultades juegan libremente en la experiencia de lo bello?", o: ["La imaginación y el entendimiento", "La vista y el oído", "El estómago y el corazón", "Ninguna"], r: 0, e: "Por eso no hay fórmula." }
    ]
  },
  {
    id: "paz", seccion: "esperar", quien: "Immanuel Kant", nombre: "Hacia la paz perpetua", orig: "Zum ewigen Frieden", l: "de", emoji: "🕊️",
    fechas: "1795", lema: "La paz se construye con instituciones",
    bio: [
      "En 1795, mientras Prusia firmaba con la Francia revolucionaria la paz de Basilea, Kant publicó Hacia la paz perpetua. El título viene, cuenta él con ironía, del letrero de una posada holandesa que mostraba un cementerio: la única «paz perpetua» segura parecía la de los muertos.",
      "Kant escribió el libro como un tratado de paz, con artículos. Algunos preliminares: ningún tratado de paz debe guardar en secreto motivos para una guerra futura; los ejércitos permanentes deben desaparecer con el tiempo; ningún Estado debe intervenir por la fuerza en la constitución de otro.",
      "Y tres artículos definitivos: la constitución de cada Estado debe ser republicana (con separación de poderes y ciudadanos que deciden si van a la guerra); el derecho internacional debe fundarse en una federación de Estados libres; y el derecho cosmopolita debe garantizar la hospitalidad: que un extranjero no sea tratado como enemigo al llegar a otro país."
    ],
    ideas: [
      "Paz como tarea: no es un estado natural; hay que instituirla con leyes y acuerdos.",
      "República: si los ciudadanos deciden la guerra, lo pensarán mucho, porque ellos sufren sus costos.",
      "Federación de pueblos: una alianza de Estados libres; suele verse como antecedente de la Sociedad de Naciones (1920) y de la ONU (1945).",
      "Hospitalidad: el derecho de todo ser humano a no ser tratado con hostilidad en tierra extranjera. En Colombia, el artículo 22: «La paz es un derecho y un deber de obligatorio cumplimiento»."
    ],
    frases: [
      { o: "Die bürgerliche Verfassung in jedem Staat soll republikanisch seyn.", l: "de", es: "La constitución civil de cada Estado debe ser republicana.", ref: "Kant, Hacia la paz perpetua, primer artículo definitivo (1795)", nota: "Cotejado con Projekt Gutenberg-DE, que conserva aquí la grafía antigua «seyn».", autor: "Hacia la paz perpetua" },
      { o: "Zum ewigen Frieden, Erster Definitivartikel", l: "es", es: "Si se requiere el consentimiento de los ciudadanos para decidir si debe haber guerra o no, es natural que se lo piensen mucho antes de empezar un juego tan malo.", ref: "Kant, Hacia la paz perpetua, primer artículo definitivo (resumen)", nota: "Paráfrasis fiel; cotejamos con la misma fuente solo la expresión «sich sehr bedenken werden, ein so schlimmes Spiel anzufangen»." }
    ],
    videos: [],
    curiosidad: "Kant pensaba que incluso un «pueblo de demonios», si son inteligentes, podría organizarse con buenas leyes que los obliguen a convivir. Es decir: la paz no exige que todos sean santos, sino buenas instituciones. ¡Una idea muy útil para pensar los acuerdos de paz!",
    reflexion: "Colombia firmó un acuerdo de paz en 2016 y su Constitución dice que la paz es un derecho y un deber. Según Kant, ¿qué instituciones hacen falta para que una paz dure? ¿Qué puedes hacer tú en tu colegio por la paz?",
    quiz: [
      { p: "¿De dónde sacó Kant el título «Hacia la paz perpetua»?", o: ["Del letrero irónico de una posada holandesa con un cementerio", "De la Biblia", "De un poema de Goethe", "De un tratado romano"], r: 0, e: "La «paz» de los muertos." },
      { p: "¿Qué constitución deben tener los Estados según el primer artículo definitivo?", o: ["Republicana", "Monárquica absoluta", "Militar", "Ninguna"], r: 0, e: "Con separación de poderes." },
      { p: "¿Por qué una república haría menos guerras según Kant?", o: ["Porque los ciudadanos que sufren la guerra deciden si se hace", "Porque es más rica", "Porque no tiene ejército", "No lo dice"], r: 0, e: "Se lo pensarán mucho." },
      { p: "¿Qué organizaciones del siglo XX suelen verse como herederas de su idea?", o: ["La Sociedad de Naciones y la ONU", "La FIFA", "La OPEP", "Ninguna"], r: 0, e: "Federación de Estados libres." },
      { p: "¿Qué dice el artículo 22 de la Constitución colombiana?", o: ["La paz es un derecho y un deber de obligatorio cumplimiento", "La guerra es obligatoria", "No habla de la paz", "La paz es opcional"], r: 0, e: "Constitución de 1991." }
    ]
  },
  {
    id: "historia", seccion: "esperar", quien: "Immanuel Kant", nombre: "Madera torcida: historia y cosmopolitismo", orig: "Idee zu einer allgemeinen Geschichte", l: "de", emoji: "🪵",
    fechas: "1784", lema: "¿Qué es el ser humano?",
    bio: [
      "En 1784, el mismo año de ¿Qué es la Ilustración?, Kant publicó Idea de una historia universal en sentido cosmopolita. Se pregunta si, detrás del caos de guerras y locuras humanas, hay un hilo conductor: un progreso hacia una sociedad civil justa y una paz entre los pueblos.",
      "Su respuesta usa una idea genial: la «insociable sociabilidad». Necesitamos a los demás, pero también queremos imponernos. Esa tensión, con la competencia, la ambición y la vanidad, nos obliga a desarrollar nuestros talentos y a inventar leyes. Como árboles en un bosque que crecen rectos buscando la luz, porque compiten entre sí.",
      "Pero Kant también advierte: de una madera tan torcida como la que está hecho el ser humano no puede tallarse nada del todo recto. Pensar críticamente a Kant exige recordar que él mismo, en textos sobre las razas y en sus lecciones, sostuvo jerarquías racistas y una visión desigual de las mujeres, que hoy los estudiosos discuten y critican. Su universalismo era más grande que algunos de sus prejuicios."
    ],
    ideas: [
      "Insociable sociabilidad: la tensión entre necesitar a los demás y querer imponernos impulsa el progreso.",
      "Cosmopolitismo: pensar como ciudadanos del mundo, no solo de una nación.",
      "Madera torcida: el ser humano es imperfecto; ninguna sociedad será perfecta, pero puede mejorar.",
      "Leer críticamente: los principios universales de Kant sirven también para criticar sus propios prejuicios."
    ],
    frases: [
      { o: "aus so krummem Holze, als woraus der Mensch gemacht ist, kann nichts ganz Gerades gezimmert werden.", l: "de", es: "…de una madera tan torcida como aquella de la que está hecho el ser humano no puede tallarse nada del todo recto.", ref: "Kant, Idea de una historia universal en sentido cosmopolita, sexta proposición (1784)", nota: "Cotejado con un PDF de la Universidad de Wuppertal.", autor: "Historia universal" },
      { o: "Ich verstehe hier unter dem Antagonism die ungesellige Geselligkeit des Menschen,", l: "de", es: "Entiendo aquí por antagonismo la insociable sociabilidad de los seres humanos…", ref: "Kant, Idea de una historia universal…, cuarta proposición (1784)", nota: "Cotejado con la misma fuente. Sigue: «…es decir, su inclinación a entrar en sociedad unida a una resistencia que amenaza constantemente con disolverla».", autor: "Historia universal" }
    ],
    videos: [],
    curiosidad: "El filósofo Isaiah Berlin tituló un libro famoso El fuste torcido de la humanidad (1990), tomando la imagen de esta frase de Kant. La usaba para advertir contra quienes prometen sociedades perfectas a cualquier precio.",
    reflexion: "Kant dice que la competencia y hasta la vanidad nos hacen crecer. ¿Estás de acuerdo? Piensa en un ejemplo en tu vida (deporte, estudio, redes) donde competir te hizo mejorar, y otro donde te hizo daño.",
    quiz: [
      { p: "¿Qué es la «insociable sociabilidad»?", o: ["La tensión entre necesitar a los demás y querer imponernos", "Ser tímido", "No tener amigos", "Una fiesta"], r: 0, e: "Cuarta proposición." },
      { p: "¿Qué dice Kant de la «madera torcida»?", o: ["Que de ella no puede tallarse nada del todo recto", "Que es la mejor madera", "Que hay que quemarla", "Nada"], r: 0, e: "Sexta proposición." },
      { p: "¿Qué es el cosmopolitismo?", o: ["Pensar como ciudadanos del mundo", "Viajar mucho", "Vivir en una ciudad grande", "Leer revistas"], r: 0, e: "Kósmos + polítes." },
      { p: "¿Qué prejuicios de Kant critican hoy los estudiosos?", o: ["Jerarquías racistas y una visión desigual de las mujeres", "Ninguno", "Su amor por la música", "Su puntualidad"], r: 0, e: "Leer críticamente también a los grandes." },
      { p: "¿Qué filósofo del siglo XX usó la imagen del «fuste torcido»?", o: ["Isaiah Berlin", "Nietzsche", "Marx", "Platón"], r: 0, e: "Libro de 1990." }
    ]
  }
];

const CRONO = [
  { t: "Nace Kant en Königsberg", a: 1724 }, { t: "Kant entra a la universidad de Königsberg", a: 1740 },
  { t: "Historia general de la naturaleza y teoría del cielo", a: 1755 }, { t: "Kant obtiene la cátedra de lógica y metafísica", a: 1770 },
  { t: "Crítica de la razón pura (1.ª edición)", a: 1781 }, { t: "Prolegómenos a toda metafísica futura", a: 1783 },
  { t: "¿Qué es la Ilustración? e Idea de una historia universal", a: 1784 }, { t: "Fundamentación de la metafísica de las costumbres", a: 1785 },
  { t: "Crítica de la razón pura (2.ª edición)", a: 1787 }, { t: "Crítica de la razón práctica", a: 1788 },
  { t: "Crítica del juicio", a: 1790 }, { t: "La religión dentro de los límites de la mera razón", a: 1793 },
  { t: "El rey prohíbe a Kant escribir sobre religión", a: 1794 }, { t: "Hacia la paz perpetua", a: 1795 },
  { t: "Sobre un supuesto derecho a mentir", a: 1797 }, { t: "Muere Kant en Königsberg", a: 1804 }
];

/* ---------------- Mapa: Königsberg y sus siete puentes (esquema) ----------------
   Esquema del centro de la ciudad hacia 1780: el río Pregel se divide alrededor
   de la isla de Kneiphof. No es un plano exacto. */
const LUGARES = [
  { n: "Catedral y tumba de Kant", x: 52, y: 55, lado: "izq", dy: 13, d: "Kant fue enterrado en 1804 en la cripta de profesores de la catedral, en la isla de Kneiphof. Su tumba actual, junto a la catedral, es de 1924 y sobrevivió a la Segunda Guerra Mundial.", p: "estrellas" },
  { n: "Antigua universidad (Albertina)", x: 45, y: 45, lado: "izq", dy: -13, d: "La universidad fundada en 1544 tenía su edificio antiguo junto a la catedral, en Kneiphof. Allí estudió Kant y luego fue profesor y rector.", p: "konigsberg" },
  { n: "Casa de Kant", x: 40, y: 22, d: "En 1783 Kant compró una casa cerca del castillo. Allí escribió la mayor parte de sus grandes obras y recibía a sus amigos a almorzar.", p: "categorias" },
  { n: "Castillo de Königsberg", x: 56, y: 20, d: "Castillo de los duques de Prusia, en la colina sobre el río. En él se coronaron reyes de Prusia. Fue demolido en 1968.", p: "aufklarung" },
  { n: "Barrio natal de Kant", x: 36, y: 80, d: "Kant nació el 22 de abril de 1724 en el barrio de los artesanos, al sur del río, hijo de un talabartero.", p: "konigsberg" },
  { n: "Lomse", x: 88, y: 50, lado: "izq", d: "La otra isla del Pregel. Con Kneiphof y las dos orillas forma las cuatro zonas que unían los siete puentes del problema de Euler.", p: "limites" },
  { n: "El paseo de la tarde", x: 12, y: 24, d: "Kant paseaba cada tarde, casi siempre por la misma ruta, a veces por la orilla del río. Su puntualidad se volvió leyenda.", p: "hume" },
  { n: "Puerto del Báltico (hacia Pillau)", x: 8, y: 58, d: "Königsberg era un puerto comercial: por el Pregel llegaban barcos y noticias de Inglaterra, Holanda y Francia. Por eso Kant, sin viajar, estaba al tanto del mundo.", p: "historia" }
];

const NIVELES = [
  { xp: 0, nombre: "Menor de edad" },
  { xp: 80, nombre: "Despierto" },
  { xp: 200, nombre: "Lector de la Crítica" },
  { xp: 380, nombre: "Pensador a priori" },
  { xp: 600, nombre: "Ciudadano autónomo" },
  { xp: 880, nombre: "Legislador universal" },
  { xp: 1200, nombre: "Miembro del reino de los fines" },
  { xp: 1600, nombre: "Cosmopolita" },
  { xp: 2100, nombre: "Mayor de edad" }
];

const INSIGNIAS = [
  { id: "primer_paso", emoji: "🕰️", nombre: "Puntual", desc: "Completa la estación de Kant en Königsberg." },
  { id: "vida", emoji: "💡", nombre: "Sapere aude", desc: "Completa las 2 estaciones de la vida de Kant.", seccion: "vida" },
  { id: "conocer", emoji: "📐", nombre: "Crítico de la razón pura", desc: "Completa las 5 estaciones del conocimiento.", seccion: "conocer" },
  { id: "obrar", emoji: "⚖️", nombre: "Legislador moral", desc: "Completa las 4 estaciones de la moral.", seccion: "obrar" },
  { id: "esperar", emoji: "✨", nombre: "Cielo estrellado", desc: "Completa las 4 estaciones de la esperanza.", seccion: "esperar" },
  { id: "priori", emoji: "🧪", nombre: "Analista de juicios", desc: "Logra 80 % o más en «¿A priori o a posteriori?»." },
  { id: "imperativo", emoji: "🌐", nombre: "Universalizador", desc: "Logra 80 % o más en «¿Y si todos lo hicieran?»." },
  { id: "fines", emoji: "🫱🏽‍🫲🏿", nombre: "Reino de los fines", desc: "Logra 80 % o más en «¿Medio o fin?»." },
  { id: "categorico", emoji: "📏", nombre: "Sin condiciones", desc: "Logra 80 % o más en «¿Hipotético o categórico?»." },
  { id: "puentes", emoji: "🌉", nombre: "Paseante de Euler", desc: "Logra 80 % o más en «Los siete puentes»." },
  { id: "criticas", emoji: "📚", nombre: "Las tres críticas", desc: "Ordena sin errores «La vida de un profesor»." },
  { id: "paz", emoji: "🕊️", nombre: "Constructor de paz", desc: "Logra 80 % o más en «Hacia la paz perpetua»." },
  { id: "pensador", emoji: "🖋️", nombre: "Uso público de la razón", desc: "Escribe 3 reflexiones." },
  { id: "quien", emoji: "🗣️", nombre: "Oído crítico", desc: "Acierta 8 de 10 en «¿Quién lo dijo?»." },
  { id: "cronos", emoji: "📅", nombre: "Reloj de Königsberg", desc: "Ordena una línea del tiempo sin errores." },
  { id: "lexico", emoji: "📖", nombre: "Diccionario trascendental", desc: "Aprende todas las palabras del glosario." },
  { id: "todos", emoji: "🎓", nombre: "Mayor de edad", desc: "Completa las 15 estaciones." },
  { id: "examen", emoji: "🏛️", nombre: "Tribunal de la razón", desc: "Logra 80 % o más en el examen final." }
];

const FUENTES = [
  { t: "Kant, Beantwortung der Frage: Was ist Aufklärung? (German History in Documents and Images).", u: "https://germanhistorydocs.org/de/das-heilige-roemische-reich-1648-1815/immanuel-kant-beantwortung-der-frage-was-ist-aufklaerung-1784.pdf" },
  { t: "Kant, Kritik der reinen Vernunft, 2.ª ed. (Projekt Gutenberg-DE).", u: "https://projekt-gutenberg.org/authors/immanuel-kant/books/immanuel-kant-kritik-der-reinen-vernunft-2-auflage/chapter/22" },
  { t: "Kant, Prolegomena (Projekt Gutenberg-DE).", u: "https://projekt-gutenberg.org/authors/immanuel-kant/books/prolegomena-zu-einer-jeden-kuenftigen-metaphysik-die-als-wissenschaft-wird-auftreten-koennen" },
  { t: "Kant, Grundlegung zur Metaphysik der Sitten (PDF, Hochschule für Philosophie München).", u: "https://hfph.de/studierende/archiv-lehrveranstaltungen/wintersemester-2014-15/kategorischer-imperativ-ii-selbstzweck-autonomie-und-reich-der-zwecke-formel/gms.pdf" },
  { t: "Kant, Kritik der Urteilskraft § 9 (Projekt Gutenberg-DE).", u: "https://projekt-gutenberg.org/authors/immanuel-kant/books/immanuel-kant-kritik-der-urteilskraft/chapter/17" },
  { t: "Kant, Zum ewigen Frieden (Projekt Gutenberg-DE).", u: "https://projekt-gutenberg.org/authors/immanuel-kant/books/zum-ewigen-frieden/chapter/5" },
  { t: "Kant, Idee zu einer allgemeinen Geschichte in weltbürgerlicher Absicht (PDF, Universität Wuppertal).", u: "https://www.philosophie.uni-wuppertal.de/fileadmin/philosophie/PDFs_allg/Seminarmaterialien/Grohmann/Kant_Idee_zu_einer_allgemeinen_Geschichte_in_weltb%C3%BCrgerlicher_Absicht.pdf" },
  { t: "Stanford Encyclopedia of Philosophy: Immanuel Kant; Kant's Moral Philosophy; Kant's Aesthetics; Kant's Social and Political Philosophy.", u: "https://plato.stanford.edu/entries/kant/" }
];

/* ---------------------- Glosario: alemán y latín ---------------------- */
const GLOSARIO = [
  { o: "Aufklärung", l: "de", t: "Aufklärung", lee: "AUF-klé-rung", lit: "Aclaración, despeje (como cuando el cielo se aclara)", def: "La salida del ser humano de su minoría de edad: atreverse a pensar por sí mismo.", ref: "Kant, ¿Qué es la Ilustración? (1784)", hoy: "Pensar antes de compartir.", deriv: ["Ilustración"], quien: "vida" },
  { o: "Unmündigkeit", l: "de", t: "Unmündigkeit", lee: "ÚN-mun-dij-kait", lit: "Minoría de edad (no tener «boca» propia ante la ley)", def: "Incapacidad de servirse del propio entendimiento sin la guía de otro.", ref: "Kant, ¿Qué es la Ilustración?", hoy: "Dejar que el algoritmo decida por ti.", deriv: [], quien: "vida" },
  { o: "Sapere aude", l: "la", t: "sapere aude", lee: "SA-pe-re ÁU-de", lit: "Atrévete a saber", def: "Lema de la Ilustración según Kant, tomado de Horacio.", ref: "Horacio, Epístolas I 2 40", hoy: "Lema de muchas universidades y colegios.", deriv: [], quien: "vida" },
  { o: "a priori", l: "la", t: "a priori", lee: "a pri-Ó-ri", lit: "Desde lo anterior", def: "Conocimiento independiente de la experiencia, necesario y universal.", ref: "Crítica de la razón pura, Introducción", hoy: "«A priori» también significa «de entrada».", deriv: ["apriorismo"], quien: "conocer" },
  { o: "a posteriori", l: "la", t: "a posteriori", lee: "a pos-te-ri-Ó-ri", lit: "Desde lo posterior", def: "Conocimiento que procede de la experiencia.", ref: "Crítica de la razón pura, Introducción", hoy: "Evaluar algo «a posteriori», después de verlo.", deriv: [], quien: "conocer" },
  { o: "Erscheinung", l: "de", t: "Erscheinung", lee: "er-SHÁI-nung", lit: "Aparición", def: "El fenómeno: el objeto tal como se nos aparece, ordenado por nuestras formas de conocer.", ref: "Crítica de la razón pura, Estética trascendental", hoy: "Las «apariencias».", deriv: ["fenómeno"], quien: "conocer" },
  { o: "Ding an sich", l: "de", t: "Ding an sich", lee: "DING an SIJ", lit: "Cosa en sí", def: "La cosa independientemente de nuestro modo de conocerla; pensable, pero no cognoscible.", ref: "Crítica de la razón pura", hoy: "¿Cómo es el mundo cuando nadie lo mira?", deriv: ["noúmeno"], quien: "conocer" },
  { o: "Anschauung", l: "de", t: "Anschauung", lee: "ÁN-shau-ung", lit: "Mirada, contemplación", def: "Intuición: la presentación inmediata de algo a la sensibilidad.", ref: "Crítica de la razón pura (A 51 / B 75)", hoy: "«Weltanschauung»: visión del mundo.", deriv: [], quien: "conocer" },
  { o: "Begriff", l: "de", t: "Begriff", lee: "be-GRIF", lit: "Lo que se agarra", def: "Concepto: representación general con que el entendimiento ordena las intuiciones.", ref: "Crítica de la razón pura (A 51 / B 75)", hoy: "«Captar» una idea.", deriv: ["concepto"], quien: "conocer" },
  { o: "Kategorie", l: "de", t: "Kategorie", lee: "ka-te-go-RÍ", lit: "Predicado (del griego)", def: "Cada uno de los doce conceptos puros del entendimiento, como sustancia o causa.", ref: "Crítica de la razón pura, Analítica", hoy: "Categorías de un concurso.", deriv: ["categoría", "categórico"], quien: "conocer" },
  { o: "transzendental", l: "de", t: "transzendental", lee: "trans-tsen-den-TAL", lit: "Que va más allá", def: "Lo que estudia las condiciones que hacen posible el conocimiento.", ref: "Crítica de la razón pura, Introducción", hoy: "No confundir con «trascendente».", deriv: ["trascendental"], quien: "conocer" },
  { o: "guter Wille", l: "de", t: "guter Wille", lee: "GU-ter VÍ-le", lit: "Buena voluntad", def: "Lo único bueno sin restricción: querer el bien por deber.", ref: "Fundamentación, sección I", hoy: "Las «buenas intenciones»… pero con principio.", deriv: [], quien: "obrar" },
  { o: "Pflicht", l: "de", t: "Pflicht", lee: "PFLIJT", lit: "Deber", def: "La necesidad de una acción por respeto a la ley moral.", ref: "Fundamentación, sección I", hoy: "«Pflicht» es también la materia obligatoria en el colegio alemán.", deriv: [], quien: "obrar" },
  { o: "Maxime", l: "de", t: "Maxime", lee: "mak-SÍ-me", lit: "Regla máxima", def: "El principio subjetivo con que alguien actúa.", ref: "Fundamentación (AA IV 421)", hoy: "Tu «regla personal».", deriv: ["máxima"], quien: "obrar" },
  { o: "kategorischer Imperativ", l: "de", t: "kategorischer Imperativ", lee: "ka-te-GÓ-ri-sher im-pe-ra-TIF", lit: "Mandato incondicionado", def: "Obra solo según la máxima que puedas querer como ley universal.", ref: "Fundamentación (AA IV 421)", hoy: "La prueba de «¿y si todos lo hicieran?».", deriv: [], quien: "obrar" },
  { o: "Würde", l: "de", t: "Würde", lee: "VÚR-de", lit: "Dignidad", def: "Valor que está por encima de todo precio y no admite equivalente.", ref: "Fundamentación (AA IV 434)", hoy: "Artículo 1 de la Ley Fundamental alemana: «La dignidad humana es intangible».", deriv: [], quien: "obrar" },
  { o: "Autonomie", l: "de", t: "Autonomie", lee: "au-to-no-MÍ", lit: "Darse la propia ley (del griego)", def: "Propiedad de la voluntad de ser ley para sí misma.", ref: "Fundamentación (AA IV 440)", hoy: "Autonomía universitaria; autonomía personal.", deriv: ["autonomía", "autónomo"], quien: "obrar" },
  { o: "das Erhabene", l: "de", t: "das Erhabene", lee: "das er-JÁ-be-ne", lit: "Lo elevado", def: "Lo absolutamente grande o poderoso que nos supera y nos revela la grandeza de la razón.", ref: "Crítica del juicio, § 25", hoy: "Ver un volcán, un huracán o la Vía Láctea.", deriv: ["sublime"], quien: "esperar" },
  { o: "das Schöne", l: "de", t: "das Schöne", lee: "das SHÖ-ne", lit: "Lo bello", def: "Lo que agrada universalmente sin concepto.", ref: "Crítica del juicio, § 9", hoy: "¿Hay gustos que «no se discuten»?", deriv: [], quien: "esperar" },
  { o: "ewiger Friede", l: "de", t: "ewiger Friede", lee: "É-vi-guer FRÍ-de", lit: "Paz eterna", def: "La paz duradera entre los pueblos, fundada en repúblicas, una federación y la hospitalidad.", ref: "Hacia la paz perpetua (1795)", hoy: "La ONU; el artículo 22 de la Constitución.", deriv: [], quien: "esperar" },
  { o: "Weltbürger", l: "de", t: "Weltbürger", lee: "VELT-bür-guer", lit: "Ciudadano del mundo", def: "Quien se piensa como miembro de la comunidad de todos los seres humanos.", ref: "Idea de una historia universal en sentido cosmopolita (1784)", hoy: "Los derechos de los migrantes.", deriv: ["cosmopolita"], quien: "esperar" }
];
