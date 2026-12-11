/* ==========================================================================
   LENGUAJE · Filosofía analítica (c. 1879-1980) — contenidos
   --------------------------------------------------------------------------
   El «giro lingüístico»: muchos problemas filosóficos son, en el fondo,
   problemas de lenguaje. De la lógica de Frege y Russell al Wittgenstein de
   los juegos de lenguaje, los actos de habla, la filosofía de la ciencia
   (Popper, Kuhn, Quine) y las preguntas por las máquinas que piensan y la
   justicia (Turing, Searle, Rawls).
   Textos cotejados (fuente en línea indicada en cada nota):
   · Frege, Über Sinn und Bedeutung: cita en material de la Universidad de
     Fráncfort.
   · Russell, On Denoting: edición de la Universidad China de Hong Kong.
   · Wittgenstein, Tractatus: cartel de citas de la Universidad del Ruhr
     (Bochum); Investigaciones filosóficas § 23 y § 43: artículo en CORE.
   · Austin: Universidad de Stanford. Grice: Stanford Encyclopedia.
   · Anscombe, Mr Truman's Degree: Universidad de Utrecht.
   · Popper: material de la Universidad de Düsseldorf. Kuhn, cap. X: London
     School of Economics. Quine, Two Dogmas: Universidad de Nevada.
   · Turing (1950): Universidad de Maryland (UMBC). Searle (1980):
     Universidad de Búfalo. Rawls: Universidad Estatal de California.
   Lo que no pudimos cotejar se da como RESUMEN en español (l: "es").
   Las traducciones son versiones didácticas propias.
   ========================================================================== */

const SECCIONES = {
  logica: { nombre: "Módulo 1: la lógica como lupa", color: "#39d98a", lema: "Aclarar el pensamiento analizando el lenguaje" },
  uso: { nombre: "Módulo 2: el significado es el uso", color: "#ffb000", lema: "Hablar es hacer cosas" },
  ciencia: { nombre: "Módulo 3: ¿qué es la ciencia?", color: "#4cc9f0", lema: "Conjeturas, paradigmas y redes" },
  mente: { nombre: "Módulo 4: máquinas, mentes y justicia", color: "#ff5ca8", lema: "¿Puede pensar una máquina? ¿Qué es una sociedad justa?" }
};

const PARADAS = [
  /* ============================ MÓDULO 1: LÓGICA ============================ */
  {
    id: "frege", seccion: "logica", quien: "Gottlob Frege", nombre: "Frege: sentido y referencia", orig: "Über Sinn und Bedeutung", l: "de", emoji: "⭐",
    fechas: "1848 – 1925", lema: "El lucero de la mañana y el de la tarde",
    bio: [
      "Gottlob Frege fue profesor de matemáticas en la Universidad de Jena (Alemania). En vida casi nadie lo leyó, pero hoy se le considera el padre de la lógica moderna y de la filosofía analítica. En 1879 inventó una escritura lógica (la Begriffsschrift, «escritura de conceptos») que es la base de la lógica que usan los computadores.",
      "Su ejemplo más famoso: los antiguos llamaban «lucero de la mañana» a una luz que brilla al amanecer y «lucero de la tarde» a otra que brilla al anochecer. Luego descubrieron que las dos eran el mismo astro: el planeta Venus. Las dos expresiones tienen la misma referencia (el objeto al que apuntan), pero distinto sentido (el modo como nos presentan ese objeto).",
      "Por eso «el lucero de la mañana es el lucero de la mañana» no informa nada, pero «el lucero de la mañana es el lucero de la tarde» fue un gran descubrimiento astronómico. El significado no es solo la cosa nombrada. Esta distinción cambió la filosofía del lenguaje. Hay que decirlo también: en sus diarios privados de 1924, Frege escribió opiniones antisemitas, que se publicaron en 1994."
    ],
    ideas: [
      "Sentido (Sinn) y referencia (Bedeutung): el modo de presentación y el objeto.",
      "La lógica moderna: una escritura exacta de los conceptos (1879).",
      "Logicismo: el intento de fundar la aritmética en la lógica.",
      "Contra el psicologismo: el significado no es una imagen privada en la mente."
    ],
    frases: [
      { o: "Es würde die Bedeutung von „Abendstern“ und „Morgenstern“ dieselbe sein, aber nicht der Sinn.", l: "de", es: "La referencia de «lucero de la tarde» y de «lucero de la mañana» sería la misma, pero no el sentido.", ref: "Frege, Sobre sentido y referencia (1892)", nota: "Cotejado con la cita en material docente de la Universidad de Fráncfort.", autor: "Frege" },
      { o: "Begriffsschrift (1879)", l: "es", es: "Una escritura de conceptos, formada según el modelo de la aritmética, para el pensamiento puro.", ref: "Frege, Conceptografía, subtítulo (1879) (resumen)", nota: "Traducción aproximada del subtítulo de la obra." }
    ],
    videos: [],
    curiosidad: "En 1902, cuando el segundo tomo de su gran obra estaba en imprenta, Frege recibió una carta de un joven Bertrand Russell que mostraba una contradicción en su sistema. Frege la reconoció honestamente en un apéndice: «A un escritor científico difícilmente puede ocurrirle algo peor…».",
    reflexion: "«Mi profe de filosofía» y «el señor que vive en la casa azul» pueden ser la misma persona. ¿Por qué decir una cosa u otra cambia lo que entiende quien te escucha?",
    quiz: [
      { p: "¿Qué distinguió Frege?", o: ["El sentido y la referencia", "El alma y el cuerpo", "El bien y el mal", "La forma y la materia"], r: 0, e: "Sobre sentido y referencia (1892)." },
      { p: "¿A qué se refieren «lucero de la mañana» y «lucero de la tarde»?", o: ["Al planeta Venus", "Al Sol", "A la Luna", "A dos estrellas distintas"], r: 0, e: "Misma referencia, distinto sentido." },
      { p: "¿Qué inventó Frege en 1879?", o: ["Una escritura lógica, la base de la lógica moderna", "El telescopio", "El computador", "El telégrafo"], r: 0, e: "La Begriffsschrift." },
      { p: "¿Quién le mostró una contradicción en su sistema?", o: ["Bertrand Russell", "Wittgenstein", "Kant", "Popper"], r: 0, e: "En una carta de 1902." },
      { p: "¿Dónde enseñó Frege?", o: ["En Jena", "En Cambridge", "En Viena", "En Harvard"], r: 0, e: "Alemania." }
    ]
  },
  {
    id: "russell", seccion: "logica", quien: "Bertrand Russell", nombre: "Russell: el rey de Francia calvo", orig: "On Denoting", l: "en", emoji: "👑",
    fechas: "1872 – 1970", lema: "La forma lógica escondida",
    bio: [
      "Bertrand Russell fue un aristócrata inglés, matemático, filósofo, activista por la paz y Premio Nobel de Literatura (1950). Escribió con Whitehead los Principia Mathematica, un intento gigantesco de fundar las matemáticas en la lógica. Estuvo preso dos veces por pacifista: en 1918, por oponerse a la Primera Guerra Mundial, y en 1961, a los 89 años, por protestar contra las armas nucleares.",
      "En su artículo Sobre el denotar (1905) plantea un acertijo: «El actual rey de Francia es calvo». Francia no tiene rey. ¿La frase es verdadera o falsa? Si es falsa, parece que «el actual rey de Francia no es calvo» debería ser verdadera… ¡pero tampoco hay rey que tenga pelo!",
      "Su solución: la forma gramatical engaña. La frase en realidad dice tres cosas: hay un rey de Francia; hay uno solo; y ese es calvo. Como la primera parte es falsa, toda la frase es falsa, sin necesidad de suponer reyes fantasmas. El análisis lógico desenmascara la forma escondida del lenguaje."
    ],
    ideas: [
      "Teoría de las descripciones: «el tal y tal» esconde una afirmación de existencia.",
      "Forma gramatical y forma lógica no siempre coinciden.",
      "La paradoja de Russell: el conjunto de todos los conjuntos que no se contienen a sí mismos.",
      "Atomismo lógico: analizar el lenguaje hasta sus piezas más simples."
    ],
    frases: [
      { o: "Hence either `the present King of France is bald' or `the present King of France is not bald' must be true.", l: "en", es: "Por lo tanto, o «el actual rey de Francia es calvo» o «el actual rey de Francia no es calvo» tiene que ser verdadera.", ref: "Russell, Sobre el denotar, Mind (1905)", nota: "Cotejado con la edición en línea de la Universidad China de Hong Kong. Russell plantea el acertijo para luego resolverlo.", autor: "Russell" },
      { o: "Now George IV wished to know whether Scott was the author of Waverley; and in fact Scott was the author of Waverley.", l: "en", es: "Jorge IV quería saber si Scott era el autor de Waverley; y de hecho Scott era el autor de Waverley.", ref: "Russell, Sobre el denotar (1905)", nota: "Cotejado con la misma edición. El acertijo: el rey no quería saber si «Scott era Scott».", autor: "Russell" }
    ],
    videos: [],
    curiosidad: "La paradoja del barbero, una versión popular de la paradoja de Russell: en un pueblo, el barbero afeita a todos los que no se afeitan a sí mismos. ¿Quién afeita al barbero? Si se afeita, no debería; si no se afeita, debería.",
    reflexion: "Las noticias falsas a veces usan frases como «el escándalo del ministro» para dar por hecho que existe un escándalo. ¿Cómo te ayuda Russell a detectar esas trampas?",
    quiz: [
      { p: "¿Cuál es el acertijo famoso de Russell?", o: ["«El actual rey de Francia es calvo»", "«El gato está en la alfombra»", "«Llueve en Bogotá»", "«Pienso, luego existo»"], r: 0, e: "Sobre el denotar (1905)." },
      { p: "¿Qué esconde una frase como «el actual rey de Francia»?", o: ["Una afirmación de que existe un rey, y uno solo", "Nada", "Un chiste", "Una pregunta"], r: 0, e: "Teoría de las descripciones." },
      { p: "¿Por qué fue preso Russell en 1918?", o: ["Por su pacifismo contra la Primera Guerra Mundial", "Por robar", "Por espía", "Nunca estuvo preso"], r: 0, e: "Y otra vez en 1961." },
      { p: "¿Qué premio recibió en 1950?", o: ["El Nobel de Literatura", "El Nobel de Física", "El Óscar", "Ninguno"], r: 0, e: "Por sus escritos humanistas." },
      { p: "¿Quién afeita al barbero?", o: ["Es una paradoja: ninguna respuesta funciona", "Su esposa", "Nadie, tiene barba", "El alcalde"], r: 0, e: "Versión popular de la paradoja de Russell." }
    ]
  },
  {
    id: "tractatus", seccion: "logica", quien: "Ludwig Wittgenstein", nombre: "Wittgenstein I: los límites del lenguaje", orig: "Tractatus logico-philosophicus", l: "de", emoji: "🤐",
    fechas: "1889 – 1951", lema: "De lo que no se puede hablar…",
    bio: [
      "Ludwig Wittgenstein nació en Viena en una de las familias más ricas de Europa. Estudió ingeniería, se apasionó por la lógica y fue a Cambridge a estudiar con Russell, que pronto lo consideró un genio. Durante la Primera Guerra Mundial, como soldado del ejército austriaco, escribió en sus cuadernos el Tractatus logico-philosophicus, publicado en 1921.",
      "El Tractatus es un libro breve de frases numeradas. Dice que el lenguaje funciona como una figura (un retrato) de los hechos: una proposición tiene sentido si muestra un posible estado de cosas. Lo que no puede retratarse (la ética, la estética, el sentido de la vida, Dios) no puede decirse con sentido: solo puede mostrarse.",
      "Creyendo que había resuelto todos los problemas de la filosofía, Wittgenstein la abandonó: regaló su fortuna a sus hermanos, fue maestro de escuela en pueblos de Austria, jardinero de un monasterio y arquitecto de una casa para su hermana. Años después volvió a Cambridge… para criticar su propio libro."
    ],
    ideas: [
      "Teoría figurativa: el lenguaje retrata hechos del mundo.",
      "Los límites del lenguaje son los límites del mundo que puedo pensar.",
      "Decir y mostrar: lo más importante (ética, sentido de la vida) no se dice, se muestra.",
      "La filosofía no es una doctrina, sino una actividad de aclaración."
    ],
    frases: [
      { o: "Die Grenzen meiner Sprache bedeuten die Grenzen meiner Welt.", l: "de", es: "Los límites de mi lenguaje significan los límites de mi mundo.", ref: "Wittgenstein, Tractatus, 5.6 (1921)", nota: "Cotejado con el cartel de citas de la Universidad del Ruhr (Bochum).", autor: "Wittgenstein" },
      { o: "Wovon man nicht sprechen kann, darüber muß man schweigen.", l: "de", es: "De lo que no se puede hablar, hay que callar.", ref: "Wittgenstein, Tractatus, 7 (1921)", nota: "Cotejado con la misma fuente. Es la última proposición del libro.", autor: "Wittgenstein" }
    ],
    videos: [],
    curiosidad: "Cuando defendió el Tractatus como tesis doctoral en Cambridge (1929), los examinadores eran Russell y G. E. Moore. Al final, Wittgenstein les dio una palmada en el hombro y les dijo: «No se preocupen, sé que nunca lo entenderán».",
    reflexion: "¿Hay cosas importantes en tu vida que no puedes explicar con palabras (el amor por alguien, la emoción de una canción)? ¿Se pueden mostrar de otro modo?",
    quiz: [
      { p: "¿Dónde escribió Wittgenstein el Tractatus?", o: ["En sus cuadernos de soldado durante la Primera Guerra Mundial", "En una playa", "En Harvard", "En la cárcel"], r: 0, e: "Publicado en 1921." },
      { p: "¿Qué dice la proposición 5.6?", o: ["Los límites de mi lenguaje significan los límites de mi mundo", "El mundo es infinito", "Dios existe", "Todo es lenguaje"], r: 0, e: "Tractatus 5.6." },
      { p: "¿Cómo termina el Tractatus?", o: ["De lo que no se puede hablar, hay que callar", "Pienso, luego existo", "Fin", "Dios ha muerto"], r: 0, e: "Proposición 7." },
      { p: "¿Qué hizo después de publicarlo?", o: ["Dejó la filosofía y fue maestro de escuela", "Se hizo rey", "Se fue a la Luna", "Siguió escribiendo lo mismo"], r: 0, e: "Creía haberlo resuelto todo." },
      { p: "¿Qué cosas no pueden decirse, según el Tractatus?", o: ["La ética, la estética y el sentido de la vida", "Los hechos del mundo", "Las matemáticas", "El clima"], r: 0, e: "Solo se muestran." }
    ]
  },
  {
    id: "viena", seccion: "logica", quien: "El Círculo de Viena", nombre: "El Círculo de Viena: ¿se puede verificar?", orig: "Wissenschaftliche Weltauffassung", l: "es", emoji: "☕",
    fechas: "1924 – 1938", lema: "Una concepción científica del mundo",
    bio: [
      "En los años veinte, un grupo de filósofos, matemáticos y científicos se reunía los jueves en Viena alrededor del profesor Moritz Schlick: Rudolf Carnap, Otto Neurath, Kurt Gödel, Olga Hahn-Neurath, Herbert Feigl… Leían el Tractatus línea por línea y discutían en cafés. En 1929 publicaron un manifiesto: La concepción científica del mundo.",
      "Su idea central, el positivismo lógico, fue el criterio de verificación: una frase tiene significado solo si puede comprobarse con la experiencia (como «el agua hierve a 100 °C al nivel del mar») o si es verdadera por definición (como «2 + 2 = 4»). Frases como «la Nada nada» o «el Absoluto es perfecto» no serían falsas: serían sin sentido.",
      "El Círculo quería una ciencia unificada al servicio de la sociedad, y muchos de sus miembros eran de izquierda o de origen judío. En 1936, un antiguo estudiante asesinó a Schlick en la escalera de la universidad, y con la llegada de los nazis en 1938 casi todos se exiliaron a Inglaterra y Estados Unidos, donde difundieron sus ideas."
    ],
    ideas: [
      "Positivismo lógico: solo tienen sentido las frases verificables o analíticas.",
      "Crítica a la metafísica: muchas frases filosóficas serían pseudoproblemas.",
      "Ciencia unificada: un solo lenguaje para todas las ciencias.",
      "Filosofía como análisis lógico del lenguaje de la ciencia."
    ],
    frases: [
      { o: "Wissenschaftliche Weltauffassung. Der Wiener Kreis (1929)", l: "es", es: "La concepción científica del mundo no conoce enigmas insolubles.", ref: "Manifiesto del Círculo de Viena (1929) (resumen)", nota: "Paráfrasis de una idea del manifiesto; no la cotejamos con el texto alemán." },
      { o: "Carnap, Überwindung der Metaphysik (1932)", l: "es", es: "Las frases de la metafísica no son falsas: carecen de sentido, porque no pueden verificarse.", ref: "Carnap, La superación de la metafísica mediante el análisis lógico del lenguaje (1932) (resumen)", nota: "Resumen de la tesis del artículo." }
    ],
    videos: [],
    curiosidad: "Kurt Gödel, que asistía al Círculo, demostró en 1931 sus teoremas de incompletitud: en todo sistema matemático suficientemente rico hay verdades que no se pueden demostrar dentro del sistema. ¡Un golpe al sueño de una ciencia sin enigmas!",
    reflexion: "Aplica el criterio de verificación: «Mañana lloverá en Medellín», «Las almas existen», «Este helado es delicioso». ¿Cuál se puede verificar? ¿Las otras no tienen sentido, o tienen otro tipo de sentido?",
    quiz: [
      { p: "¿Qué es el criterio de verificación?", o: ["Una frase tiene sentido solo si puede comprobarse con la experiencia o es verdadera por definición", "Todo es verdad", "Hay que creer sin pruebas", "Las frases bonitas son verdaderas"], r: 0, e: "Positivismo lógico." },
      { p: "¿Qué libro leían línea por línea?", o: ["El Tractatus de Wittgenstein", "La Biblia", "El capital", "El Quijote"], r: 0, e: "En sus reuniones de los jueves." },
      { p: "¿Qué pensaban de la metafísica?", o: ["Que muchas de sus frases no tienen sentido", "Que era la ciencia más alta", "Que era verdadera", "No la conocían"], r: 0, e: "Pseudoproblemas." },
      { p: "¿Qué pasó con el Círculo tras 1938?", o: ["Sus miembros se exiliaron por los nazis", "Ganaron el poder", "Se disolvieron por aburrimiento", "Se mudaron a Bogotá"], r: 0, e: "A Inglaterra y Estados Unidos." },
      { p: "¿Qué demostró Gödel en 1931?", o: ["Que hay verdades matemáticas que no se pueden demostrar dentro del sistema", "Que 2 + 2 = 5", "Que Dios existe", "Que todo es demostrable"], r: 0, e: "Teoremas de incompletitud." }
    ]
  },

  /* ============================ MÓDULO 2: USO ============================ */
  {
    id: "juegos", seccion: "uso", quien: "Ludwig Wittgenstein", nombre: "Wittgenstein II: juegos de lenguaje", orig: "Philosophische Untersuchungen", l: "de", emoji: "🎲",
    fechas: "1929 – 1951", lema: "El significado es el uso",
    bio: [
      "En 1929, Wittgenstein volvió a Cambridge y empezó a criticar su propio Tractatus. Se dio cuenta de que el lenguaje no es solo un retrato de hechos: lo usamos para mil cosas distintas. Sus Investigaciones filosóficas se publicaron en 1953, dos años después de su muerte.",
      "Allí habla de los juegos de lenguaje: dar órdenes, contar un chiste, rezar, saludar, describir, prometer, insultar… Cada uno tiene sus reglas, como los juegos. Y propone: para la mayoría de los casos, el significado de una palabra es su uso en el lenguaje. No busques una definición escondida: mira cómo se usa la palabra.",
      "¿Qué tienen en común todos los «juegos»? El fútbol, el ajedrez, el escondite, los videojuegos… No hay una sola característica compartida por todos, sino un parecido de familia, como entre parientes. También argumentó que no puede existir un lenguaje privado: el significado vive en las prácticas compartidas de una comunidad, en una forma de vida."
    ],
    ideas: [
      "Juegos de lenguaje: muchos usos distintos, cada uno con sus reglas.",
      "El significado es el uso en el lenguaje.",
      "Parecidos de familia: los conceptos no siempre tienen una esencia común.",
      "Formas de vida y crítica al lenguaje privado."
    ],
    frases: [
      { o: "Die Bedeutung eines Wortes ist sein Gebrauch in der Sprache.", l: "de", es: "El significado de una palabra es su uso en el lenguaje.", ref: "Wittgenstein, Investigaciones filosóficas, § 43 (1953)", nota: "Cotejado con la cita en un artículo académico (CORE). Wittgenstein lo dice «para una gran clase de casos».", autor: "Wittgenstein" },
      { o: "Befehlen, und nach Befehlen handeln … Bitten, Danken, Fluchen, Grüßen, Beten", l: "de", es: "Dar órdenes y actuar según órdenes… pedir, agradecer, maldecir, saludar, rezar.", ref: "Wittgenstein, Investigaciones filosóficas, § 23 (1953)", nota: "Fragmento de la lista de juegos de lenguaje, cotejado con la misma fuente.", autor: "Wittgenstein" }
    ],
    videos: [],
    curiosidad: "Wittgenstein dijo que la filosofía debía «mostrarle a la mosca la salida de la botella cazamoscas»: liberarnos de los enredos que el propio lenguaje nos crea.",
    reflexion: "Piensa en la palabra «parce» o «bacano». ¿Tiene una definición fija, o su significado depende de cómo y con quién la usas? ¿Qué juego de lenguaje juegas en el chat de tu curso y cuál en una exposición?",
    quiz: [
      { p: "¿Qué es un juego de lenguaje?", o: ["Un uso del lenguaje con sus propias reglas, como ordenar, saludar o contar un chiste", "Un crucigrama", "Un idioma extranjero", "Un videojuego"], r: 0, e: "Investigaciones filosóficas § 23." },
      { p: "Según el segundo Wittgenstein, ¿qué es el significado de una palabra?", o: ["Su uso en el lenguaje", "Una imagen mental", "Su definición en el diccionario", "Su sonido"], r: 0, e: "§ 43." },
      { p: "¿Qué son los parecidos de familia?", o: ["Semejanzas cruzadas sin una característica común a todos", "Parientes que se parecen", "Una esencia compartida", "Un árbol genealógico"], r: 0, e: "El ejemplo de los juegos." },
      { p: "¿Cuándo se publicaron las Investigaciones?", o: ["En 1953, después de su muerte", "En 1921", "En 1900", "Nunca"], r: 0, e: "Murió en 1951." },
      { p: "¿Qué quería hacer la filosofía con «la mosca»?", o: ["Mostrarle la salida de la botella", "Atraparla", "Estudiarla", "Nada"], r: 0, e: "Liberarnos de los enredos del lenguaje." }
    ]
  },
  {
    id: "austin", seccion: "uso", quien: "J. L. Austin", nombre: "Austin: hacer cosas con palabras", orig: "How to Do Things with Words", l: "en", emoji: "💍",
    fechas: "1911 – 1960", lema: "Decir «sí, acepto» es casarse",
    bio: [
      "John Langshaw Austin fue profesor en Oxford. Durante la Segunda Guerra Mundial trabajó en la inteligencia británica preparando el desembarco de Normandía. Después dio en Harvard (1955) unas conferencias que se publicaron tras su muerte con un título genial: Cómo hacer cosas con palabras (1962).",
      "Los filósofos creían que las frases sirven para describir el mundo y son verdaderas o falsas. Austin señala otras: los enunciados realizativos (performativos). Si en una boda dices «Sí, acepto», no describes tu boda: te casas. Si dices «Te lo prometo», no informas de una promesa: prometes. Si un juez dice «Lo declaro culpable», no describe: condena.",
      "Estos actos no son verdaderos ni falsos, sino afortunados o desafortunados: si quien bautiza un barco no tiene autoridad, o si alguien promete sin intención de cumplir, el acto falla. Austin distinguió además lo que decimos (acto locutivo), lo que hacemos al decirlo (ilocutivo: prometer, advertir) y el efecto que logramos (perlocutivo: asustar, convencer)."
    ],
    ideas: [
      "Enunciados realizativos: al decirlos, hacemos algo.",
      "Condiciones de felicidad: un acto de habla puede salir bien o fallar.",
      "Actos locutivo, ilocutivo y perlocutivo.",
      "El lenguaje como acción social, no solo como descripción."
    ],
    frases: [
      { o: "I do (sc. take this woman to be my lawful wedded wife)", l: "en", es: "Sí, acepto (es decir, tomo a esta mujer como mi legítima esposa).", ref: "Austin, Cómo hacer cosas con palabras, conferencia I (1962)", nota: "Cotejado con la selección de la Universidad de Stanford.", autor: "Austin" },
      { o: "I name this ship the Queen Elizabeth", l: "en", es: "Bautizo este barco con el nombre de Queen Elizabeth.", ref: "Austin, Cómo hacer cosas con palabras, conferencia I (1962)", nota: "Cotejado con la misma selección. Al decirlo, no describo un bautizo: bautizo.", autor: "Austin" }
    ],
    videos: [],
    curiosidad: "En Colombia, el juramento de un presidente al posesionarse, el «sí, acepto» de un matrimonio civil o un notario que «da fe» son actos de habla: las palabras, dichas por la persona correcta en el contexto correcto, cambian la realidad jurídica.",
    reflexion: "¿Cuántos actos de habla haces en un día (prometer, pedir perdón, apostar, insultar, felicitar)? ¿Cuál de ellos cambió algo en el mundo?",
    quiz: [
      { p: "¿Qué es un enunciado realizativo?", o: ["Una frase con la que, al decirla, hacemos algo", "Una descripción", "Una mentira", "Un poema"], r: 0, e: "«Sí, acepto»." },
      { p: "¿Los realizativos son verdaderos o falsos?", o: ["Ni lo uno ni lo otro: son afortunados o desafortunados", "Siempre verdaderos", "Siempre falsos", "Depende del clima"], r: 0, e: "Condiciones de felicidad." },
      { p: "¿Qué es el acto ilocutivo?", o: ["Lo que hacemos al decir algo (prometer, advertir)", "El sonido de las palabras", "El efecto en el oyente", "Callar"], r: 0, e: "Locutivo, ilocutivo, perlocutivo." },
      { p: "¿Qué pasa si alguien sin autoridad bautiza un barco?", o: ["El acto falla", "Se hunde el barco", "Es delito", "Nada"], r: 0, e: "Infortunio." },
      { p: "¿Cómo se llama el libro de Austin?", o: ["Cómo hacer cosas con palabras", "El ser y la nada", "Tractatus", "La náusea"], r: 0, e: "1962." }
    ]
  },
  {
    id: "grice", seccion: "uso", quien: "Paul Grice", nombre: "Grice: lo que se dice sin decir", orig: "Logic and Conversation", l: "en", emoji: "💬",
    fechas: "1913 – 1988", lema: "Leer entre líneas",
    bio: [
      "Paul Grice fue profesor en Oxford y luego en Berkeley (California). En sus conferencias William James de Harvard (1967) explicó algo que todos hacemos sin pensarlo: entender lo que alguien quiere decir aunque no lo diga.",
      "Su propuesta es el principio de cooperación: cuando conversamos, suponemos que el otro coopera. Lo concretó en cuatro máximas: cantidad (di lo necesario, ni más ni menos), cualidad (no digas lo que crees falso), relación (sé pertinente) y modo (sé claro y ordenado).",
      "Cuando alguien parece romper una máxima, buscamos un significado extra: una implicatura. Si preguntas «¿Hay pan?» y te responden «La tienda de la esquina está abierta», entiendes que no hay pan y que puedes ir a comprarlo, aunque nadie lo dijo. La ironía, los indirectos y muchas bromas funcionan así."
    ],
    ideas: [
      "Principio de cooperación en la conversación.",
      "Las cuatro máximas: cantidad, cualidad, relación y modo.",
      "Implicatura: lo que se comunica sin decirlo literalmente.",
      "Distinción entre lo que se dice y lo que se quiere decir."
    ],
    frases: [
      { o: "Make your conversational contribution such as is required, at the stage at which it occurs,", l: "en", es: "Haz que tu contribución a la conversación sea la requerida, en el momento en que ocurre…", ref: "Grice, Lógica y conversación (1975; conferencias de 1967)", nota: "Cotejado con la cita en la Stanford Encyclopedia of Philosophy. Sigue: «…por el propósito o la dirección aceptados del intercambio».", autor: "Grice" },
      { o: "Logic and Conversation (1975)", l: "es", es: "Una carta de recomendación que solo dice «tiene buena letra y asistió puntualmente» comunica, sin decirlo, que el candidato no es bueno.", ref: "Grice, Lógica y conversación (resumen)", nota: "Resumen de un ejemplo clásico de implicatura por la máxima de cantidad." }
    ],
    videos: [],
    curiosidad: "Los ingenieros que diseñan asistentes de voz y chatbots estudian a Grice: una máquina que no entiende las implicaturas responde «Sí» cuando le preguntas «¿Sabes qué hora es?».",
    reflexion: "Cuando tu mamá dice «¡Qué ordenado está tu cuarto!» mirando el desorden, ¿qué máxima rompe? ¿Cómo sabes que es ironía?",
    quiz: [
      { p: "¿Qué es el principio de cooperación?", o: ["Suponer que en una conversación el otro coopera", "Trabajar en equipo", "Obedecer al jefe", "Un contrato"], r: 0, e: "Grice (1967)." },
      { p: "¿Cuáles son las cuatro máximas?", o: ["Cantidad, cualidad, relación y modo", "Fe, esperanza, caridad y amor", "Tierra, agua, aire y fuego", "Sujeto, verbo, objeto y adjetivo"], r: 0, e: "Las máximas conversacionales." },
      { p: "¿Qué es una implicatura?", o: ["Lo que se comunica sin decirlo literalmente", "Una mentira", "Un error gramatical", "Una pregunta"], r: 0, e: "Leer entre líneas." },
      { p: "«¿Hay pan?» «La tienda está abierta». ¿Qué se implica?", o: ["Que no hay pan y que puedes ir a comprarlo", "Que hay mucho pan", "Que la tienda vende ropa", "Nada"], r: 0, e: "Máxima de relación." },
      { p: "¿Por qué estudian a Grice quienes diseñan chatbots?", o: ["Para que entiendan lo que se quiere decir, no solo lo literal", "Porque era ingeniero", "Por moda", "No lo estudian"], r: 0, e: "«¿Sabes qué hora es?»." }
    ]
  },
  {
    id: "anscombe", seccion: "uso", quien: "Elizabeth Anscombe", nombre: "Anscombe: intención y coraje", orig: "Mr Truman's Degree", l: "en", emoji: "🎓",
    fechas: "1919 – 2001", lema: "Matar inocentes es siempre asesinato",
    bio: [
      "Gertrude Elizabeth Margaret Anscombe fue alumna y amiga de Wittgenstein, su traductora al inglés y una de sus herederas literarias. Fue profesora en Oxford y luego en Cambridge, en la misma cátedra que había tenido Wittgenstein. Tuvo siete hijos y a menudo daba clase fumando un puro.",
      "Su libro Intención (1957) fundó la filosofía de la acción: ¿qué significa hacer algo intencionalmente? Un mismo movimiento (mover un brazo) puede ser bombear agua, envenenar a los habitantes de una casa o ganarse un sueldo, según la descripción. Y en «La filosofía moral moderna» (1958) inició el renacimiento de la ética de las virtudes, inspirada en Aristóteles.",
      "En 1956, la Universidad de Oxford decidió dar un doctorado honorario al expresidente estadounidense Harry Truman, que había ordenado lanzar las bombas atómicas sobre Hiroshima y Nagasaki. Anscombe se opuso públicamente y escribió un folleto: El título del señor Truman. Para ella, elegir matar inocentes como medio para un fin es siempre asesinato."
    ],
    ideas: [
      "Filosofía de la acción: una acción es intencional bajo cierta descripción.",
      "Renacimiento de la ética de las virtudes.",
      "Crítica al consecuencialismo: hay actos que nunca son lícitos.",
      "El coraje intelectual: oponerse públicamente a una injusticia."
    ],
    frases: [
      { o: "For men to choose to kill the innocent as a means to their ends is always murder.", l: "en", es: "Que los hombres elijan matar a inocentes como medio para sus fines es siempre asesinato.", ref: "Anscombe, El título del señor Truman (1956)", nota: "Cotejado con la edición en línea de la Universidad de Utrecht.", autor: "Anscombe" },
      { o: "Intention (1957)", l: "es", es: "Un hombre que mueve una bomba de agua puede estar, al mismo tiempo, bombeando agua, reponiendo el suministro de una casa y envenenando a sus habitantes.", ref: "Anscombe, Intención, § 23 (1957) (resumen)", nota: "Resumen del célebre ejemplo de las descripciones de una acción." }
    ],
    videos: [],
    curiosidad: "Anscombe acuñó la palabra «consecuencialismo» en 1958, para nombrar (y criticar) las teorías que juzgan las acciones solo por sus consecuencias. ¿Recuerdas el utilitarismo de la app anterior?",
    reflexion: "¿Hay acciones que nunca deberían hacerse, sean cuales sean las consecuencias? ¿Qué le responderías a Bentham (que sumaba consecuencias) y qué a Anscombe?",
    quiz: [
      { p: "¿A quién tradujo Anscombe al inglés?", o: ["A Wittgenstein", "A Kant", "A Sartre", "A Platón"], r: 0, e: "Investigaciones filosóficas." },
      { p: "¿Contra quién protestó en Oxford en 1956?", o: ["Contra el doctorado honorario a Harry Truman", "Contra la reina", "Contra Churchill", "Contra Russell"], r: 0, e: "Por Hiroshima y Nagasaki." },
      { p: "¿Qué palabra acuñó en 1958?", o: ["Consecuencialismo", "Utilitarismo", "Existencialismo", "Pragmatismo"], r: 0, e: "La filosofía moral moderna." },
      { p: "¿De qué trata su libro Intención?", o: ["De qué significa hacer algo intencionalmente", "De la física", "De la religión", "De la economía"], r: 0, e: "Filosofía de la acción." },
      { p: "¿Qué corriente ética ayudó a renacer?", o: ["La ética de las virtudes", "El utilitarismo", "El egoísmo", "El nihilismo"], r: 0, e: "Inspirada en Aristóteles." }
    ]
  },

  /* ============================ MÓDULO 3: CIENCIA ============================ */
  {
    id: "popper", seccion: "ciencia", quien: "Karl Popper", nombre: "Popper: el cisne negro", orig: "Logik der Forschung", l: "de", emoji: "🦢",
    fechas: "1902 – 1994", lema: "Aprender de los errores",
    bio: [
      "Karl Popper nació en Viena y conoció de cerca al Círculo de Viena, aunque nunca fue miembro: los criticaba. En 1934 publicó La lógica de la investigación científica. En 1937, ante la amenaza nazi (era de origen judío), se exilió en Nueva Zelanda; después enseñó en la London School of Economics.",
      "Su gran idea: la ciencia no avanza verificando, sino falsando. Por muchos cisnes blancos que veas, nunca probarás que «todos los cisnes son blancos»; pero basta un cisne negro (y existen, en Australia) para refutarlo. Una teoría es científica si se arriesga: si dice qué observaciones la harían falsa.",
      "Por eso, para Popper, el conocimiento es una serie de conjeturas y refutaciones: proponemos hipótesis audaces y tratamos de derribarlas. Criticó las teorías que lo explican todo y nunca pueden fallar. Y en La sociedad abierta y sus enemigos (1945) llevó la idea a la política: las sociedades libres pueden corregir sus errores sin violencia."
    ],
    ideas: [
      "Falsacionismo: una teoría es científica si puede ser refutada por la experiencia.",
      "Asimetría: ninguna cantidad de casos verifica; un solo caso puede refutar.",
      "Conjeturas y refutaciones: la ciencia aprende de sus errores.",
      "La sociedad abierta: la democracia como forma de corregir errores sin violencia."
    ],
    frases: [
      { o: "Ein empirisch-wissenschaftliches System muss an der Erfahrung scheitern können.", l: "de", es: "Un sistema científico empírico tiene que poder fracasar ante la experiencia.", ref: "Popper, La lógica de la investigación, § 6 (1934)", nota: "Cotejado con la cita en material docente de la Universidad de Düsseldorf (ortografía actual; el original escribe «muß»).", autor: "Popper" },
      { o: "The Open Society and Its Enemies (1945)", l: "es", es: "Si queremos una sociedad tolerante, no podemos tolerar ilimitadamente a los intolerantes.", ref: "Popper, La sociedad abierta y sus enemigos, nota 4 al cap. 7 (1945) (resumen)", nota: "La «paradoja de la tolerancia». Resumen; no cotejado." }
    ],
    videos: [],
    curiosidad: "En 1946, en Cambridge, Popper y Wittgenstein discutieron tan fuerte que, según varios testigos, Wittgenstein agitó un atizador de chimenea. Nadie se pone de acuerdo sobre lo que pasó exactamente: hay un libro entero sobre esos diez minutos.",
    reflexion: "«Mi equipo pierde porque hay una conspiración contra él». ¿Qué observación podría refutar esa idea? Si ninguna podría, ¿es una teoría científica?",
    quiz: [
      { p: "¿Qué es el falsacionismo?", o: ["Una teoría es científica si puede ser refutada por la experiencia", "Toda teoría es falsa", "Hay que mentir", "La ciencia verifica todo"], r: 0, e: "Popper (1934)." },
      { p: "¿Qué prueba un cisne negro?", o: ["Que «todos los cisnes son blancos» es falso", "Que los cisnes son malos", "Nada", "Que todos los cisnes son negros"], r: 0, e: "Un caso basta para refutar." },
      { p: "¿Dónde se exilió Popper en 1937?", o: ["En Nueva Zelanda", "En Colombia", "En Rusia", "En Japón"], r: 0, e: "Por la amenaza nazi." },
      { p: "¿Cómo avanza la ciencia, según Popper?", o: ["Por conjeturas y refutaciones", "Por revelación", "Por votación", "Por azar"], r: 0, e: "Aprende de los errores." },
      { p: "¿Qué defiende La sociedad abierta?", o: ["Sociedades libres que corrigen sus errores sin violencia", "Una dictadura sabia", "Cerrar fronteras", "La anarquía"], r: 0, e: "1945." }
    ]
  },
  {
    id: "kuhn", seccion: "ciencia", quien: "Thomas Kuhn", nombre: "Kuhn: las revoluciones científicas", orig: "The Structure of Scientific Revolutions", l: "en", emoji: "🔄",
    fechas: "1922 – 1996", lema: "Cambiar de paradigma",
    bio: [
      "Thomas Kuhn estudió física en Harvard, pero al enseñar historia de la ciencia se dio cuenta de que los científicos del pasado no eran «tontos que se equivocaban»: pensaban dentro de otro marco. En 1962 publicó La estructura de las revoluciones científicas, uno de los libros más citados del siglo XX.",
      "Kuhn introdujo la palabra paradigma: el conjunto de teorías, métodos, ejemplos y valores que comparte una comunidad científica. Durante la ciencia normal, los científicos resuelven problemas dentro del paradigma. Pero se acumulan anomalías (cosas que no encajan), hasta que estalla una crisis y llega una revolución científica: un cambio de paradigma, como de Ptolomeo a Copérnico o de Newton a Einstein.",
      "Lo más polémico: después de una revolución, los científicos ven el mundo de otro modo, y los paradigmas rivales son difíciles de comparar con un criterio neutral (inconmensurabilidad). La ciencia no avanza solo acumulando verdades: también cambia de mirada. Popper discutió con él en un famoso congreso en Londres en 1965."
    ],
    ideas: [
      "Paradigma: el marco compartido de una comunidad científica.",
      "Ciencia normal, anomalías, crisis y revolución.",
      "Inconmensurabilidad: paradigmas rivales difíciles de comparar.",
      "La historia y la sociología importan para entender la ciencia."
    ],
    frases: [
      { o: "Led by a new paradigm, scientists adopt new instruments and look in new places.", l: "en", es: "Guiados por un nuevo paradigma, los científicos adoptan nuevos instrumentos y miran en nuevos lugares.", ref: "Kuhn, La estructura de las revoluciones científicas, cap. X (1962)", nota: "Cotejado con el material del curso de la London School of Economics.", autor: "Kuhn" },
      { o: "The Structure of Scientific Revolutions, cap. X", l: "es", es: "Las revoluciones científicas son como cambios en la visión del mundo.", ref: "Kuhn, cap. X, «Las revoluciones como cambios de concepción del mundo» (1962) (resumen)", nota: "Paráfrasis del título y la tesis del capítulo." }
    ],
    videos: [],
    curiosidad: "«Cambio de paradigma» se volvió tan popular que hoy lo usan los publicistas para vender celulares. Kuhn se quejaba de que la palabra se había usado de tantas maneras que ya casi no significaba nada. (¡Wittgenstein diría: mira su uso!)",
    reflexion: "Piensa en un «cambio de paradigma» que hayas vivido: el paso de las clases presenciales a las virtuales, o la llegada de la inteligencia artificial. ¿Qué anomalías lo anunciaban? ¿Qué cambió en la forma de mirar?",
    quiz: [
      { p: "¿Qué es un paradigma para Kuhn?", o: ["El marco de teorías, métodos y valores que comparte una comunidad científica", "Un ejemplo de gramática", "Una teoría falsa", "Un experimento"], r: 0, e: "1962." },
      { p: "¿Qué es una anomalía?", o: ["Algo que no encaja en el paradigma", "Un error de cálculo", "Un animal raro", "Una ley"], r: 0, e: "Su acumulación lleva a la crisis." },
      { p: "¿Qué es una revolución científica?", o: ["Un cambio de paradigma", "Una guerra de científicos", "Un invento", "Una votación"], r: 0, e: "De Ptolomeo a Copérnico." },
      { p: "¿Qué significa inconmensurabilidad?", o: ["Que los paradigmas rivales son difíciles de comparar con un criterio neutral", "Que la ciencia es infinita", "Que no se puede medir nada", "Que todo es igual"], r: 0, e: "Lo más polémico de Kuhn." },
      { p: "¿Con quién discutió Kuhn en Londres en 1965?", o: ["Con Popper", "Con Wittgenstein", "Con Einstein", "Con Turing"], r: 0, e: "Un congreso famoso." }
    ]
  },
  {
    id: "quine", seccion: "ciencia", quien: "W. V. O. Quine", nombre: "Quine: la red de creencias", orig: "Two Dogmas of Empiricism", l: "en", emoji: "🕸️",
    fechas: "1908 – 2000", lema: "Ninguna creencia es intocable",
    bio: [
      "Willard Van Orman Quine estudió y enseñó en Harvard durante toda su carrera. Viajó a Viena en los años treinta, conoció al Círculo y fue amigo de Carnap. Pero en 1951 publicó un artículo que lo cambió todo: Dos dogmas del empirismo.",
      "Quine critica dos ideas del Círculo de Viena. Primera: que hay una separación clara entre verdades por definición y verdades de hecho. Segunda: que cada frase puede comprobarse por separado. Para Quine, nuestras creencias forman una red: lo que sabemos de historia, de física, de matemáticas y de lógica está conectado, y solo toca la experiencia por los bordes.",
      "Cuando un experimento falla, no sabemos de inmediato qué creencia está mal: podemos ajustar distintas partes de la red. Las creencias del centro (la lógica, las matemáticas) son las que menos cambiamos, pero ninguna es inmune a la revisión. El conocimiento es una totalidad que se corrige en conjunto."
    ],
    ideas: [
      "Holismo: las creencias se ponen a prueba en conjunto, no una por una.",
      "La red de creencias: centro estable, bordes en contacto con la experiencia.",
      "Crítica a la distinción tajante entre verdades analíticas y sintéticas.",
      "Ninguna creencia es inmune a la revisión."
    ],
    frases: [
      { o: "The totality of our so-called knowledge or beliefs … is a man-made fabric which impinges on experience only along the edges.", l: "en", es: "La totalidad de nuestro llamado conocimiento o creencias… es un tejido hecho por el hombre que solo toca la experiencia por los bordes.", ref: "Quine, Dos dogmas del empirismo, § 6 (1951)", nota: "Cotejado con la edición en línea de la Universidad de Nevada (se omite una parte central de la frase).", autor: "Quine" },
      { o: "no statement is immune to revision.", l: "en", es: "…ningún enunciado es inmune a la revisión.", ref: "Quine, Dos dogmas del empirismo, § 6 (1951)", nota: "Cotejado con la misma edición.", autor: "Quine" }
    ],
    videos: [],
    curiosidad: "Quine inventó un ejemplo famoso: un explorador oye a un nativo decir «gavagai» mientras pasa un conejo. ¿Significa «conejo», «parte de conejo» o «¡mira, algo que salta!»? Nunca podemos estar del todo seguros de cómo traducir.",
    reflexion: "Si un examen te sale mal, ¿qué creencia revisas: «soy malo en esto», «estudié mal», «el examen era injusto», «dormí poco»? ¿Cómo decides qué parte de tu red cambiar?",
    quiz: [
      { p: "¿Qué es el holismo de Quine?", o: ["Las creencias se ponen a prueba en conjunto, no una por una", "Todo es sagrado", "Hay que comer sano", "Cada frase se verifica sola"], r: 0, e: "Dos dogmas (1951)." },
      { p: "¿Cómo describe Quine nuestro conocimiento?", o: ["Como un tejido o red que toca la experiencia por los bordes", "Como una pirámide", "Como un libro cerrado", "Como un espejo"], r: 0, e: "§ 6." },
      { p: "¿Hay creencias inmunes a la revisión?", o: ["No, ninguna", "Sí, la lógica", "Sí, las religiosas", "Sí, las de la mayoría"], r: 0, e: "Aunque algunas cambian menos." },
      { p: "¿Dónde enseñó Quine?", o: ["En Harvard", "En Oxford", "En Viena", "En Jena"], r: 0, e: "Toda su carrera." },
      { p: "¿Qué ejemplo usó sobre la traducción?", o: ["«Gavagai»", "«Abracadabra»", "«Hola»", "«Eureka»"], r: 0, e: "La indeterminación de la traducción." }
    ]
  },

  /* ============================ MÓDULO 4: MENTES Y JUSTICIA ============================ */
  {
    id: "turing", seccion: "mente", quien: "Alan Turing", nombre: "Turing: ¿pueden pensar las máquinas?", orig: "Computing Machinery and Intelligence", l: "en", emoji: "🤖",
    fechas: "1912 – 1954", lema: "El juego de la imitación",
    bio: [
      "Alan Turing fue un matemático inglés. En 1936 imaginó una máquina abstracta (la máquina de Turing) que, con una cinta, un cabezal y unas reglas simples, puede hacer cualquier cálculo que se pueda describir paso a paso: el modelo teórico de todos los computadores. Durante la Segunda Guerra Mundial, en Bletchley Park, ayudó a descifrar los mensajes de la máquina Enigma de los nazis.",
      "En 1950 publicó en la revista filosófica Mind un artículo que empieza: «Propongo considerar la pregunta: ¿pueden pensar las máquinas?». Como «pensar» es difícil de definir, propone el juego de la imitación (hoy, test de Turing): si una persona conversa por escrito con una máquina y con un humano, y no logra distinguir cuál es cuál, ¿por qué no decir que la máquina piensa?",
      "Turing fue perseguido por ser homosexual, algo que entonces era delito en Inglaterra: en 1952 fue condenado y obligado a un tratamiento hormonal. Murió en 1954, a los 41 años. En 2009 el gobierno británico le pidió perdón públicamente, y en 2013 la reina le concedió un indulto póstumo."
    ],
    ideas: [
      "La máquina de Turing: el modelo teórico de la computación.",
      "El juego de la imitación (test de Turing).",
      "Responder a las objeciones: «las máquinas no pueden ser originales», «no tienen conciencia»…",
      "Las máquinas que aprenden: Turing imaginó máquinas que se educan como niños."
    ],
    frases: [
      { o: "I propose to consider the question, \"Can machines think?\"", l: "en", es: "Propongo considerar la pregunta: «¿Pueden pensar las máquinas?».", ref: "Turing, Maquinaria computacional e inteligencia, Mind (1950), primera frase", nota: "Cotejado con la edición en línea de la Universidad de Maryland (UMBC).", autor: "Turing" },
      { o: "Computing Machinery and Intelligence (1950), § 7", l: "es", es: "En lugar de intentar producir un programa que imite la mente de un adulto, ¿por qué no intentar producir uno que imite la de un niño, y luego educarlo?", ref: "Turing, Maquinaria computacional e inteligencia, § 7 (1950) (resumen)", nota: "Paráfrasis fiel de la idea de las «máquinas que aprenden»." }
    ],
    videos: [],
    curiosidad: "Hoy, los asistentes de inteligencia artificial (como el que ayudó a escribir esta app) conversan de forma tan fluida que el test de Turing se discute otra vez: ¿basta conversar bien para pensar? Turing predijo que hacia el año 2000 se hablaría de máquinas que piensan sin que eso sonara raro.",
    reflexion: "Si chatearas con alguien y no pudieras saber si es humano o IA, ¿importaría? ¿Qué pregunta le harías para descubrirlo?",
    quiz: [
      { p: "¿Cómo empieza el artículo de Turing de 1950?", o: ["«Propongo considerar la pregunta: ¿pueden pensar las máquinas?»", "«Pienso, luego existo»", "«Hola, mundo»", "«Érase una vez»"], r: 0, e: "Revista Mind." },
      { p: "¿Qué es el juego de la imitación?", o: ["Una prueba: si no distinguimos a la máquina del humano al conversar, ¿la máquina piensa?", "Un juego de mímica", "Un concurso de disfraces", "Un videojuego"], r: 0, e: "Hoy, test de Turing." },
      { p: "¿Qué ayudó a descifrar Turing en la guerra?", o: ["Los mensajes de la máquina Enigma", "Jeroglíficos", "El ADN", "El genoma"], r: 0, e: "Bletchley Park." },
      { p: "¿Por qué fue perseguido?", o: ["Por ser homosexual, entonces delito en Inglaterra", "Por espía", "Por robo", "No fue perseguido"], r: 0, e: "Recibió un indulto póstumo en 2013." },
      { p: "¿Qué es la máquina de Turing?", o: ["El modelo teórico de todo computador", "Un robot", "Un auto", "Una calculadora de bolsillo"], r: 0, e: "1936." }
    ]
  },
  {
    id: "searle", seccion: "mente", quien: "John Searle", nombre: "Searle: la habitación china", orig: "Minds, Brains, and Programs", l: "en", emoji: "🀄",
    fechas: "1932 – 2025", lema: "Manipular símbolos no es entender",
    bio: [
      "John Searle fue alumno de Austin en Oxford y desarrolló la teoría de los actos de habla. Fue profesor en Berkeley (California) desde 1959. En 1980 publicó un experimento mental que se volvió el más discutido sobre la inteligencia artificial: la habitación china.",
      "Imagina que te encierran en una habitación con un enorme libro de instrucciones en español. Por una ranura te pasan papeles con símbolos chinos. Tú no sabes chino, pero el libro te dice: «si ves estos garabatos, responde con estos otros». Desde afuera, tus respuestas parecen las de un hablante de chino. Pero tú no entiendes ni una palabra.",
      "Searle concluye: un computador hace lo mismo. Manipula símbolos según reglas (sintaxis), pero eso no basta para entender su significado (semántica). Puede pasar el test de Turing sin comprender nada. Muchos le respondieron: «la persona no entiende, pero el sistema completo sí». El debate sigue vivo hoy con los chatbots."
    ],
    ideas: [
      "La habitación china: seguir reglas no es comprender.",
      "Sintaxis no es semántica.",
      "IA fuerte (la máquina piensa de verdad) frente a IA débil (la máquina simula).",
      "La intencionalidad: los estados mentales tratan de algo."
    ],
    frases: [
      { o: "Suppose that I'm locked in a room and given a large batch of Chinese writing.", l: "en", es: "Supongamos que me encierran en una habitación y me dan un gran fajo de escritos en chino.", ref: "Searle, Mentes, cerebros y programas (1980)", nota: "Cotejado con la edición en línea de la Universidad de Búfalo.", autor: "Searle" },
      { o: "I do not understand a word of the Chinese stories.", l: "en", es: "No entiendo ni una palabra de las historias en chino.", ref: "Searle, Mentes, cerebros y programas (1980)", nota: "Cotejado con la misma edición.", autor: "Searle" }
    ],
    videos: [],
    curiosidad: "Esta app fue escrita con ayuda de una inteligencia artificial y revisada con fuentes. ¿La IA «entendió» a los filósofos, o manipuló símbolos muy bien? Searle diría lo segundo. Tu profe y tú son los que le dan sentido.",
    reflexion: "¿Cuál es la diferencia entre memorizar las respuestas de un examen y entender el tema? ¿Te has sentido alguna vez «dentro de la habitación china»?",
    quiz: [
      { p: "¿Qué pasa en la habitación china?", o: ["Alguien responde en chino siguiendo reglas sin entender nada", "Se aprende chino", "Se juega mahjong", "Se cocina"], r: 0, e: "Searle (1980)." },
      { p: "¿Qué quiere mostrar Searle?", o: ["Que manipular símbolos no es entender", "Que el chino es difícil", "Que las máquinas sienten", "Que Turing tenía razón"], r: 0, e: "Sintaxis no es semántica." },
      { p: "¿De quién fue alumno Searle en Oxford?", o: ["De Austin", "De Wittgenstein", "De Russell", "De Popper"], r: 0, e: "Actos de habla." },
      { p: "¿Qué respuesta le dieron muchos críticos?", o: ["«La persona no entiende, pero el sistema completo sí»", "«Searle no sabe chino»", "«Las habitaciones no existen»", "Ninguna"], r: 0, e: "La réplica del sistema." },
      { p: "¿Qué es la IA fuerte?", o: ["La idea de que una máquina con el programa correcto piensa de verdad", "Un robot musculoso", "Una IA con mucha batería", "Un virus"], r: 0, e: "Searle la rechaza." }
    ]
  },
  {
    id: "rawls", seccion: "mente", quien: "John Rawls", nombre: "Rawls: el velo de ignorancia", orig: "A Theory of Justice", l: "en", emoji: "⚖️",
    fechas: "1921 – 2002", lema: "La justicia como equidad",
    bio: [
      "John Rawls fue profesor en Harvard. Combatió como soldado en el Pacífico durante la Segunda Guerra Mundial y vio las ruinas de Hiroshima poco después de la bomba. En 1971 publicó Una teoría de la justicia, el libro de filosofía política más influyente del siglo XX.",
      "Rawls propone un experimento: imagina que debes elegir las reglas de una sociedad sin saber qué lugar ocuparás en ella. No sabes si serás rico o pobre, hombre o mujer, de qué etnia, religión, región o talento. Estás detrás de un velo de ignorancia. ¿Qué reglas elegirías? Reglas justas para todos, porque podrías ser cualquiera.",
      "Según Rawls, elegiríamos dos principios. Primero: iguales libertades básicas para todos. Segundo: las desigualdades económicas solo son aceptables si hay igualdad de oportunidades y si benefician a los más desfavorecidos (el principio de diferencia). Así respondía al utilitarismo: no se puede sacrificar a unos pocos por la felicidad de la mayoría."
    ],
    ideas: [
      "La posición original y el velo de ignorancia.",
      "Justicia como equidad: reglas que aceptaría cualquiera, sin saber su lugar.",
      "Primer principio: iguales libertades básicas para todos.",
      "Principio de diferencia: desigualdades solo si benefician a los más desfavorecidos."
    ],
    frases: [
      { o: "The principles of justice are chosen behind a veil of ignorance.", l: "en", es: "Los principios de la justicia se eligen tras un velo de ignorancia.", ref: "Rawls, Una teoría de la justicia, § 3 (1971), p. 12", nota: "Cotejado con la selección de la Universidad Estatal de California en Long Beach.", autor: "Rawls" },
      { o: "A Theory of Justice (1971), § 11", l: "es", es: "Primero: cada persona debe tener un derecho igual a las libertades básicas. Segundo: las desigualdades sociales y económicas deben beneficiar a los menos aventajados y ligarse a cargos abiertos a todos.", ref: "Rawls, Una teoría de la justicia, §§ 11-13 (1971) (resumen)", nota: "Resumen de los dos principios de la justicia; no es cita literal." }
    ],
    videos: [],
    curiosidad: "La Constitución colombiana de 1991 define a Colombia como un «Estado social de derecho» y manda proteger especialmente a quienes están en «circunstancias de debilidad manifiesta» (artículo 13). Muchos juristas ven ahí ideas cercanas al principio de diferencia de Rawls.",
    reflexion: "Diseña con tu curso las reglas para repartir los turnos de la cancha del colegio detrás de un velo de ignorancia: no sabes si estarás en 6.º o en 11.º, si juegas bien o mal. ¿Qué reglas eligen?",
    quiz: [
      { p: "¿Qué es el velo de ignorancia?", o: ["Elegir reglas sin saber qué lugar ocuparás en la sociedad", "Un velo de novia", "No estudiar", "Ignorar las leyes"], r: 0, e: "Una teoría de la justicia (1971)." },
      { p: "¿Qué dice el principio de diferencia?", o: ["Las desigualdades solo se aceptan si benefician a los más desfavorecidos", "Todos deben ganar lo mismo", "El más fuerte gana", "Las diferencias no importan"], r: 0, e: "Segundo principio." },
      { p: "¿Qué garantiza el primer principio?", o: ["Iguales libertades básicas para todos", "Riqueza para todos", "Un rey justo", "Nada"], r: 0, e: "Libertad igual." },
      { p: "¿Qué critica Rawls del utilitarismo?", o: ["Que puede sacrificar a unos pocos por la felicidad de la mayoría", "Que es aburrido", "Que es inglés", "Nada"], r: 0, e: "Cada persona es inviolable." },
      { p: "¿Qué artículo de la Constitución colombiana protege a quienes están en debilidad manifiesta?", o: ["El 13", "El 1", "El 100", "El 380"], r: 0, e: "Derecho a la igualdad." }
    ]
  }
];

const CRONO = [
  { t: "Frege publica la Conceptografía", a: 1879 }, { t: "Frege publica Sobre sentido y referencia", a: 1892 },
  { t: "Russell publica Sobre el denotar", a: 1905 }, { t: "Wittgenstein publica el Tractatus", a: 1921 },
  { t: "El Círculo de Viena publica su manifiesto", a: 1929 }, { t: "Popper publica La lógica de la investigación", a: 1934 },
  { t: "Turing describe su máquina universal", a: 1936 }, { t: "Turing publica «¿Pueden pensar las máquinas?»", a: 1950 },
  { t: "Quine publica Dos dogmas del empirismo", a: 1951 }, { t: "Se publican las Investigaciones filosóficas", a: 1953 },
  { t: "Anscombe protesta contra el título de Truman", a: 1956 }, { t: "Se publica Cómo hacer cosas con palabras de Austin", a: 1962 },
  { t: "Kuhn publica La estructura de las revoluciones científicas", a: 1962 }, { t: "Rawls publica Una teoría de la justicia", a: 1971 },
  { t: "Searle publica la habitación china", a: 1980 }
];

const LUGARES = [
  { n: "Jena", x: 77.1, y: 70.1, d: "Frege enseñó matemáticas en la Universidad de Jena durante más de cuarenta años. Aquí escribió la Conceptografía (1879) y Sobre sentido y referencia (1892).", p: "frege" },
  { n: "Trellech", x: 26.0, y: 65.2, lado: "izq", d: "Pueblo de Gales donde nació Bertrand Russell en 1872, en una familia aristocrática: su abuelo había sido primer ministro.", p: "russell" },
  { n: "Skjolden", x: 62.9, y: 6.2, d: "Pueblo junto a un fiordo de Noruega. En 1913 Wittgenstein se retiró aquí, solo, a pensar en la lógica; se hizo construir una cabaña frente al lago.", p: "tractatus" },
  { n: "Viena", x: 94.2, y: 86.5, d: "Ciudad natal de Wittgenstein y de Popper. Aquí se reunió el Círculo de Viena (1924-1936) alrededor de Moritz Schlick.", p: "viena" },
  { n: "Praga", x: 87.2, y: 75.1, d: "Rudolf Carnap, del Círculo de Viena, fue profesor en la universidad alemana de Praga (1931-1935) antes de exiliarse en Estados Unidos.", p: "viena" },
  { n: "Cambridge", x: 36.1, y: 62.4, d: "Aquí enseñaron Russell y Wittgenstein; aquí estudió Turing. Wittgenstein volvió en 1929 y enseñó hasta 1947: de esas clases nacieron las Investigaciones filosóficas.", p: "juegos" },
  { n: "Oxford", x: 31.2, y: 65.1, lado: "izq", dy: 3, d: "La «filosofía del lenguaje ordinario»: aquí enseñaron Austin, Grice y Anscombe. En 1956 Anscombe protestó aquí contra el doctorado honorario de Truman.", p: "austin" },
  { n: "Birmingham", x: 28.9, y: 60.7, lado: "izq", dy: -1.5, d: "Ciudad inglesa donde nació Paul Grice en 1913.", p: "grice" },
  { n: "Limerick", x: 4.9, y: 59.6, dy: 2.6, d: "Ciudad de Irlanda donde nació Elizabeth Anscombe en 1919.", p: "anscombe" },
  { n: "Londres", x: 35.2, y: 66.5, dy: 2.6, d: "Popper enseñó en la London School of Economics desde 1946. Russell estuvo preso en la cárcel londinense de Brixton en 1918, y allí escribió un libro de lógica.", p: "popper" },
  { n: "Mánchester", x: 27.7, y: 54.6, lado: "izq", d: "Desde 1948, Turing trabajó en la Universidad de Mánchester con uno de los primeros computadores electrónicos. Antes, en la guerra, había descifrado Enigma en Bletchley Park, cerca de Londres.", p: "turing" }
];

const NIVELES = [
  { xp: 0, nombre: "Hola, mundo" },
  { xp: 80, nombre: "Variable" },
  { xp: 200, nombre: "Función" },
  { xp: 380, nombre: "Algoritmo" },
  { xp: 600, nombre: "Compilador" },
  { xp: 880, nombre: "Máquina de Turing" },
  { xp: 1200, nombre: "Analista lógico" },
  { xp: 1600, nombre: "Juego de lenguaje" },
  { xp: 2100, nombre: "Claridad total" }
];

const INSIGNIAS = [
  { id: "primer_paso", emoji: "⭐", nombre: "Lucero de la mañana", desc: "Completa la estación de Frege." },
  { id: "logica", emoji: "🟢", nombre: "Módulo 1", desc: "Completa las 4 estaciones de la lógica.", seccion: "logica" },
  { id: "uso", emoji: "🟠", nombre: "Módulo 2", desc: "Completa las 4 estaciones del uso.", seccion: "uso" },
  { id: "ciencia", emoji: "🔵", nombre: "Módulo 3", desc: "Completa las 3 estaciones de la ciencia.", seccion: "ciencia" },
  { id: "mente", emoji: "🟣", nombre: "Módulo 4", desc: "Completa las 3 estaciones de mentes y justicia.", seccion: "mente" },
  { id: "habitacion", emoji: "🀄", nombre: "Dentro de la habitación", desc: "Termina «La habitación china»." },
  { id: "falsable", emoji: "🦢", nombre: "Cazador de cisnes", desc: "Logra 80 % o más en «¿Se puede refutar?»." },
  { id: "realizativo", emoji: "💍", nombre: "Palabras que hacen", desc: "Logra 80 % o más en «¿Describe o hace?»." },
  { id: "implicatura", emoji: "💬", nombre: "Entre líneas", desc: "Logra 80 % o más en «¿Qué quiso decir?»." },
  { id: "verdad", emoji: "🔢", nombre: "Tabla de verdad", desc: "Logra 80 % o más en «El circuito lógico»." },
  { id: "velo", emoji: "⚖️", nombre: "Tras el velo", desc: "Termina «El velo de ignorancia»." },
  { id: "compilar", emoji: "🧾", nombre: "Compilado sin errores", desc: "Ordena sin errores «El registro de versiones»." },
  { id: "pensador", emoji: "🖋️", nombre: "Bitácora del sistema", desc: "Escribe 3 reflexiones." },
  { id: "quien", emoji: "🗣️", nombre: "Oído atento", desc: "Acierta 8 de 10 en «¿Quién lo dijo?»." },
  { id: "cronos", emoji: "📅", nombre: "Línea de tiempo", desc: "Ordena una línea del tiempo sin errores." },
  { id: "lexico", emoji: "📖", nombre: "Diccionario de datos", desc: "Aprende todas las palabras del glosario." },
  { id: "todos", emoji: "💾", nombre: "Programa completo", desc: "Completa las 14 estaciones." },
  { id: "examen", emoji: "🏅", nombre: "Claridad total", desc: "Logra 80 % o más en el examen final." }
];

const FUENTES = [
  { t: "Frege, cita de Über Sinn und Bedeutung (Universidad de Fráncfort).", u: "https://user.uni-frankfurt.de/~seel/material/vor_ws0405/Folien_Frege.pdf" },
  { t: "Russell, On Denoting (Universidad China de Hong Kong).", u: "https://humanum.arts.cuhk.edu.hk/humftp/E-text/Russell/denoting.htm" },
  { t: "Wittgenstein, citas del Tractatus (Universidad del Ruhr, Bochum).", u: "https://ruhr-uni-bochum.de/phil-alt/tagungen/wittgenstein/poster/TractatusZitate.pdf" },
  { t: "Wittgenstein, Investigaciones filosóficas §§ 23 y 43, citadas en un artículo académico (CORE).", u: "https://core.ac.uk/download/42153399.pdf" },
  { t: "Austin, How to Do Things with Words, selección (Universidad de Stanford).", u: "https://web.stanford.edu/class/ihum54/Austin_on_speech_acts.htm" },
  { t: "Stanford Encyclopedia of Philosophy: «Paul Grice».", u: "https://plato.stanford.edu/archives/fall2013/entries/grice/" },
  { t: "Anscombe, Mr Truman's Degree (Universidad de Utrecht).", u: "https://staticweb.hum.uu.nl/susanne.k.langer/anscombetrumansdegree.html" },
  { t: "Popper, cita de Logik der Forschung (Universidad de Düsseldorf).", u: "https://user.phil-fak.uni-duesseldorf.de/~petersen/WiSe1516_InfowiColl/popper.pdf" },
  { t: "Kuhn, The Structure of Scientific Revolutions, cap. X (London School of Economics).", u: "https://personal.lse.ac.uk/ROBERT49/teaching/ph201/Week04_Kuhn.pdf" },
  { t: "Quine, Two Dogmas of Empiricism (Universidad de Nevada, Las Vegas).", u: "https://beisecker.faculty.unlv.edu/Courses/Phi-425/Quine-Two_Dogmas_of_Empiricism.html" },
  { t: "Turing, Computing Machinery and Intelligence (UMBC).", u: "https://courses.cs.umbc.edu/471/papers/turing.shtml" },
  { t: "Searle, Minds, Brains, and Programs (Universidad de Búfalo).", u: "https://cse.buffalo.edu/~rapaport/Papers/Papers.by.Others/Searle/searle80.html" },
  { t: "Rawls, A Theory of Justice, selección (Universidad Estatal de California, Long Beach).", u: "https://home.csulb.edu/~cwallis/382/readings/160/TheoryofJustice.html" }
];

/* ---------------------- Glosario: alemán e inglés ---------------------- */
const GLOSARIO = [
  { o: "Sinn", l: "de", t: "Sinn", lee: "ZIN", lit: "Sentido", def: "El modo en que una expresión presenta su objeto.", ref: "Frege (1892)", hoy: "«El profe» y «mi vecino» pueden ser la misma persona.", deriv: [], quien: "logica" },
  { o: "Bedeutung", l: "de", t: "Bedeutung", lee: "be-DÓI-tung", lit: "Referencia (literalmente, «significado»)", def: "El objeto al que se refiere una expresión.", ref: "Frege (1892)", hoy: "Venus, para los dos luceros.", deriv: [], quien: "logica" },
  { o: "Begriffsschrift", l: "de", t: "Begriffsschrift", lee: "be-GRIFS-shrift", lit: "Escritura de conceptos", def: "El lenguaje lógico inventado por Frege.", ref: "Frege (1879)", hoy: "La lógica de los lenguajes de programación.", deriv: [], quien: "logica" },
  { o: "definite description", l: "en", t: "definite description", lee: "DÉ-fi-nit dis-KRÍP-shon", lit: "Descripción definida", def: "Una expresión de la forma «el tal y tal», que esconde una afirmación de existencia.", ref: "Russell (1905)", hoy: "«El ganador del concurso»… ¿y si no hubo ganador?", deriv: [], quien: "logica" },
  { o: "Sachverhalt", l: "de", t: "Sachverhalt", lee: "SAJ-fer-jalt", lit: "Estado de cosas", def: "Una combinación posible de objetos que una proposición retrata.", ref: "Tractatus", hoy: "«El gato está sobre la mesa».", deriv: [], quien: "logica" },
  { o: "Verifikation", l: "de", t: "Verifikation", lee: "fe-ri-fi-ka-TSIÓN", lit: "Verificación", def: "Comprobar una frase con la experiencia.", ref: "Círculo de Viena", hoy: "El «fact-checking» de las noticias.", deriv: ["verificar"], quien: "logica" },
  { o: "Sprachspiel", l: "de", t: "Sprachspiel", lee: "SHPRAJ-shpil", lit: "Juego de lenguaje", def: "Un uso del lenguaje con sus propias reglas.", ref: "Wittgenstein, IF § 23", hoy: "El chat del curso y la exposición: dos juegos distintos.", deriv: [], quien: "uso" },
  { o: "Familienähnlichkeit", l: "de", t: "Familienähnlichkeit", lee: "fa-MÍ-lien-en-lij-kait", lit: "Parecido de familia", def: "Semejanzas cruzadas entre casos, sin una esencia común.", ref: "Wittgenstein, IF § 67", hoy: "¿Qué tienen en común todos los «juegos»?", deriv: [], quien: "uso" },
  { o: "performative", l: "en", t: "performative", lee: "per-FÓR-ma-tiv", lit: "Realizativo", def: "Un enunciado con el que, al decirlo, se hace algo.", ref: "Austin (1962)", hoy: "«Sí, acepto»; «Te lo prometo».", deriv: ["performativo"], quien: "uso" },
  { o: "speech act", l: "en", t: "speech act", lee: "SPICH akt", lit: "Acto de habla", def: "Una acción que se realiza hablando: prometer, ordenar, preguntar.", ref: "Austin; Searle", hoy: "Pedir perdón por chat también es un acto.", deriv: [], quien: "uso" },
  { o: "implicature", l: "en", t: "implicature", lee: "IM-pli-ka-chur", lit: "Implicatura", def: "Lo que se comunica sin decirlo literalmente.", ref: "Grice (1967)", hoy: "Los «indirectos».", deriv: [], quien: "uso" },
  { o: "consequentialism", l: "en", t: "consequentialism", lee: "kon-se-KUÉN-shal-ism", lit: "Consecuencialismo", def: "Teorías que juzgan las acciones solo por sus consecuencias (palabra de Anscombe).", ref: "Anscombe (1958)", hoy: "«El fin justifica los medios».", deriv: [], quien: "uso" },
  { o: "Falsifizierbarkeit", l: "de", t: "Falsifizierbarkeit", lee: "fal-si-fi-TSÍR-bar-kait", lit: "Falsabilidad", def: "Que una teoría pueda ser refutada por la experiencia.", ref: "Popper (1934)", hoy: "La prueba de una buena hipótesis escolar.", deriv: [], quien: "ciencia" },
  { o: "paradigm", l: "en", t: "paradigm", lee: "PÁ-ra-daim", lit: "Paradigma (griego parádeigma, «modelo»)", def: "El marco compartido de una comunidad científica.", ref: "Kuhn (1962)", hoy: "«Cambio de paradigma».", deriv: [], quien: "ciencia" },
  { o: "anomaly", l: "en", t: "anomaly", lee: "a-NÓ-ma-li", lit: "Anomalía", def: "Un resultado que no encaja en el paradigma.", ref: "Kuhn (1962)", hoy: "El dato raro que nadie explica.", deriv: [], quien: "ciencia" },
  { o: "web of belief", l: "en", t: "web of belief", lee: "UEB of bi-LIF", lit: "Red de creencias", def: "Nuestras creencias conectadas, que se ponen a prueba en conjunto.", ref: "Quine", hoy: "Por qué es difícil cambiar de opinión.", deriv: [], quien: "ciencia" },
  { o: "imitation game", l: "en", t: "imitation game", lee: "i-mi-TÉI-shon guéim", lit: "Juego de la imitación", def: "Prueba en la que un juez intenta distinguir a la máquina del humano al conversar.", ref: "Turing (1950)", hoy: "Los chatbots.", deriv: [], quien: "mente" },
  { o: "algorithm", l: "en", t: "algorithm", lee: "ÁL-go-ri-dzem", lit: "Algoritmo (del matemático persa al-Juarismi)", def: "Una serie finita de pasos precisos para resolver un problema.", ref: "Turing (1936)", hoy: "El «algoritmo» de las redes.", deriv: [], quien: "mente" },
  { o: "Chinese room", l: "en", t: "Chinese room", lee: "chai-NÍS rum", lit: "Habitación china", def: "Experimento mental: seguir reglas no es comprender.", ref: "Searle (1980)", hoy: "¿Entiende la IA lo que dice?", deriv: [], quien: "mente" },
  { o: "veil of ignorance", l: "en", t: "veil of ignorance", lee: "VÉIL of ÍG-no-rans", lit: "Velo de ignorancia", def: "Elegir reglas sin saber qué lugar ocuparás en la sociedad.", ref: "Rawls (1971)", hoy: "Repartir un pastel sin saber qué pedazo te toca.", deriv: [], quien: "mente" }
];
