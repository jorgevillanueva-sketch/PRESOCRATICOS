/* ==========================================================================
   EXISTENCIA · Fenomenología y existencialismo (c. 1900-1975) — contenidos
   --------------------------------------------------------------------------
   Del «¡a las cosas mismas!» de Husserl a la libertad de Sartre y Beauvoir,
   el absurdo de Camus, el pensamiento en español (Unamuno, Ortega, Zambrano)
   y la ética después del horror (Arendt, Levinas).
   Textos cotejados (fuente en línea indicada en cada nota):
   · Husserl, Logische Untersuchungen, citado en el curso de fenomenología
     de la Universidad de Bielefeld.
   · Heidegger, Sein und Zeit § 9: Wikibooks alemán (comentario por párrafos).
   · Merleau-Ponty, Phénoménologie de la perception: cita en major-prepa.
   · Sartre, L'existentialisme est un humanisme: versión inglesa de
     marxists.org (el francés no pudo cotejarse).
   · Beauvoir, Le Deuxième Sexe, t. II: extracto del MIT OpenCourseWare.
   · Camus, Le Mythe de Sisyphe, final: extracto de mediterranees.net.
   · Unamuno, Del sentimiento trágico de la vida, cap. I: edición bilingüe
     de la Universidad de Duke.
   · Ortega, Meditaciones del Quijote, «Lector…»: Project Gutenberg.
   · Arendt, Eichmann in Jerusalem y The Human Condition: citas en
     The Marginalian y en un artículo de la Universidad de Malta.
   · Edith Stein y María Zambrano: datos de la Stanford Encyclopedia of
     Philosophy y de Wikipedia.
   Lo que no pudimos cotejar se da como RESUMEN en español (l: "es").
   Las traducciones son versiones didácticas propias.
   ========================================================================== */

const SECCIONES = {
  fenomeno: { nombre: "Acto I: volver a las cosas mismas", color: "#4f7396", lema: "Describir lo que aparece, tal como aparece" },
  libertad: { nombre: "Acto II: condenados a ser libres", color: "#d7263d", lema: "Somos lo que hacemos con lo que hicieron de nosotros" },
  espanol: { nombre: "Acto III: pensar en español", color: "#c0872b", lema: "Yo soy yo y mi circunstancia" },
  otro: { nombre: "Acto IV: el rostro del otro", color: "#2f6b5a", lema: "Pensar después del horror" }
};

const PARADAS = [
  /* ============================ ACTO I: FENOMENOLOGÍA ============================ */
  {
    id: "husserl", seccion: "fenomeno", quien: "Edmund Husserl", nombre: "Husserl: ¡a las cosas mismas!", orig: "Logische Untersuchungen", l: "de", emoji: "🔎",
    fechas: "1859 – 1938", lema: "Poner el mundo entre paréntesis",
    bio: [
      "Edmund Husserl nació en Prossnitz (Moravia, hoy Prostějov, en Chequia) en una familia judía. Estudió matemáticas antes de pasarse a la filosofía. Fue profesor en Gotinga y en Friburgo, y allí formó a toda una generación: Edith Stein, Martin Heidegger, Emmanuel Levinas…",
      "Husserl fundó la fenomenología: la ciencia de los fenómenos, es decir, de las cosas tal como aparecen a la conciencia. En lugar de construir teorías sobre el mundo, propone describir con cuidado la experiencia. Su lema: volver a las cosas mismas.",
      "Para lograrlo inventó la epojé (palabra griega que significa «suspensión»): poner entre paréntesis nuestras creencias sobre si el mundo existe o no, para fijarnos en cómo se nos da. Así descubrió la intencionalidad: la conciencia siempre es conciencia de algo. Nunca pensamos en el vacío. En 1933, con los nazis en el poder, las leyes antisemitas lo apartaron de la universidad por su origen judío."
    ],
    ideas: [
      "Fenomenología: describir los fenómenos tal como se dan a la conciencia.",
      "«A las cosas mismas»: menos teorías previas, más descripción atenta.",
      "Epojé: suspender el juicio sobre la existencia del mundo para observar la experiencia.",
      "Intencionalidad: toda conciencia es conciencia de algo."
    ],
    frases: [
      { o: "Wir wollen auf die „Sachen selbst“ zurückgehen.", l: "de", es: "Queremos volver a las «cosas mismas».", ref: "Husserl, Investigaciones lógicas, vol. II, Introducción, § 2 (1901)", nota: "Cotejado con la cita en el curso de fenomenología de la Universidad de Bielefeld.", autor: "Husserl" },
      { o: "Ideen I (1913)", l: "es", es: "Toda conciencia es conciencia de algo.", ref: "Husserl, Ideas I (1913) (resumen)", nota: "Fórmula escolar que resume la intencionalidad; no es una cita literal." }
    ],
    videos: [],
    curiosidad: "Husserl dejó unas 40.000 páginas escritas en taquigrafía. Cuando murió en 1938, un sacerdote franciscano belga, Herman Van Breda, las sacó a escondidas de la Alemania nazi y las llevó a Lovaina, donde hoy está el Archivo Husserl.",
    reflexion: "Describe, sin explicar nada, cómo se te aparece una taza de café o un mango: el color, el olor, la parte que no ves pero sabes que está ahí. ¿Qué descubres al «poner entre paréntesis» lo que ya sabías?",
    quiz: [
      { p: "¿Qué es la fenomenología?", o: ["Describir las cosas tal como aparecen a la conciencia", "Estudiar los fenómenos paranormales", "Medir la naturaleza", "Una religión"], r: 0, e: "Fenómeno = lo que aparece." },
      { p: "¿Cuál era el lema de Husserl?", o: ["¡A las cosas mismas!", "Pienso, luego existo", "Atrévete a saber", "Dios ha muerto"], r: 0, e: "Investigaciones lógicas." },
      { p: "¿Qué es la epojé?", o: ["Suspender el juicio sobre la existencia del mundo para observar la experiencia", "Una época histórica", "Un examen", "Un tipo de poema"], r: 0, e: "Poner entre paréntesis." },
      { p: "¿Qué dice la intencionalidad?", o: ["Toda conciencia es conciencia de algo", "Todo lo hacemos a propósito", "La intención es lo que cuenta", "Nada existe"], r: 0, e: "La conciencia apunta siempre a algo." },
      { p: "¿Quién salvó sus manuscritos de los nazis?", o: ["El franciscano Herman Van Breda", "Heidegger", "Sartre", "Nadie"], r: 0, e: "Hoy están en Lovaina." }
    ]
  },
  {
    id: "stein", seccion: "fenomeno", quien: "Edith Stein", nombre: "Edith Stein: la empatía", orig: "Zum Problem der Einfühlung", l: "es", emoji: "🤝",
    fechas: "1891 – 1942", lema: "Sentir la experiencia del otro",
    bio: [
      "Edith Stein nació en Breslau (hoy Wrocław, Polonia) en una familia judía. Fue una de las primeras mujeres doctoradas en filosofía en Alemania: en 1916 terminó su tesis sobre la empatía, con la máxima calificación, bajo la dirección de Husserl, y fue su asistente entre 1916 y 1918.",
      "Su pregunta: ¿cómo puedo conocer lo que vive otra persona? No es lo mismo que sentir lo mismo (contagio) ni que imaginar que soy el otro. La empatía (Einfühlung) es una experiencia propia que me presenta la experiencia ajena como ajena: veo tu tristeza en tu rostro y la capto como tuya, no como mía.",
      "Las universidades le cerraron la puerta a una carrera como profesora por ser mujer. En 1922 se convirtió al catolicismo y en 1934 entró en el Carmelo con el nombre de Teresa Benedicta de la Cruz. En agosto de 1942 la Gestapo la detuvo en Echt (Países Bajos) con su hermana Rosa; ambas fueron asesinadas en Auschwitz. Juan Pablo II la canonizó en 1998."
    ],
    ideas: [
      "Empatía: captar la vivencia del otro como suya, no como mía.",
      "El cuerpo vivido: vemos a los otros como cuerpos que expresan una vida interior.",
      "La persona: unidad de cuerpo, alma y espíritu.",
      "Lucha por el acceso de las mujeres a la universidad y a la vida intelectual."
    ],
    frases: [
      { o: "Zum Problem der Einfühlung (1917)", l: "es", es: "En la empatía, el otro se me da como otro: capto su vivencia sin que se convierta en la mía.", ref: "Edith Stein, Sobre el problema de la empatía (1917) (resumen)", nota: "Resumen de la tesis central. No cotejamos aquí el texto alemán." },
      { o: "Conferencias sobre la mujer (1928-1932)", l: "es", es: "Lo que importa no es si una mujer puede hacer el trabajo de un hombre, sino que cada persona pueda desarrollar todos sus talentos.", ref: "Edith Stein, conferencias sobre la mujer (1928-1932) (resumen)", nota: "Paráfrasis de su posición; no es cita literal." }
    ],
    videos: [],
    curiosidad: "Stein solicitó la habilitación (el permiso para ser profesora universitaria) y fue rechazada. Reclamó ante el Ministerio de Cultura de Prusia, que en 1920 declaró que ser mujer no podía impedir la habilitación… pero ella siguió sin plaza.",
    reflexion: "Piensa en la última vez que entendiste de verdad lo que sentía un amigo. ¿Sentiste lo mismo que él, o comprendiste su sentimiento como suyo? ¿Por qué importa la diferencia?",
    quiz: [
      { p: "¿Sobre qué escribió Edith Stein su tesis?", o: ["La empatía", "La lógica", "Los números", "La guerra"], r: 0, e: "1916, con Husserl." },
      { p: "¿Qué es la empatía para Stein?", o: ["Captar la vivencia del otro como suya, no como mía", "Sentir exactamente lo mismo", "Imaginar que soy el otro", "Tener lástima"], r: 0, e: "El otro se da como otro." },
      { p: "¿De quién fue asistente?", o: ["De Husserl", "De Heidegger", "De Freud", "De Sartre"], r: 0, e: "1916-1918." },
      { p: "¿Dónde murió Edith Stein?", o: ["En Auschwitz, en 1942", "En Roma", "En París", "En Nueva York"], r: 0, e: "Con su hermana Rosa." },
      { p: "¿Qué obstáculo encontró para ser profesora?", o: ["Las universidades rechazaban a las mujeres", "No sabía alemán", "No quiso", "Ninguno"], r: 0, e: "Fue rechazada varias veces." }
    ]
  },
  {
    id: "heidegger", seccion: "fenomeno", quien: "Martin Heidegger", nombre: "Heidegger: ser-en-el-mundo", orig: "Sein und Zeit", l: "de", emoji: "🌲",
    fechas: "1889 – 1976", lema: "La pregunta por el ser",
    bio: [
      "Martin Heidegger nació en Messkirch, un pueblo de la Selva Negra, y fue alumno y luego sucesor de Husserl en Friburgo. En 1927 publicó Ser y tiempo, uno de los libros más influyentes del siglo XX. Su gran pregunta: ¿qué significa «ser»? Para responderla, analiza a ese ente que somos nosotros, al que llama Dasein («ser-ahí»).",
      "El Dasein no es una cosa entre cosas: es ser-en-el-mundo. Siempre estamos ya metidos en un mundo de herramientas, tareas y personas. Además, solemos vivir en el «se» impersonal: se dice, se hace, se piensa. Y somos ser-para-la-muerte: saber que vamos a morir puede despertarnos de lo impersonal y llevarnos a una vida auténtica, que elige su propio camino.",
      "Hay una sombra enorme sobre Heidegger: en 1933 se afilió al partido nazi y fue rector de la Universidad de Friburgo bajo el régimen. Sus Cuadernos negros, publicados en 2014, contienen pasajes antisemitas. Muchos filósofos discuten hasta hoy cómo leer su obra sin olvidar esa responsabilidad."
    ],
    ideas: [
      "Dasein: el ser humano como el ente que se pregunta por el ser.",
      "Ser-en-el-mundo: siempre estamos ya en un mundo de cosas, tareas y otros.",
      "El «se» (das Man): la vida impersonal en la que todos hacen lo que «se» hace.",
      "Ser-para-la-muerte y autenticidad: asumir la finitud para elegir la propia vida."
    ],
    frases: [
      { o: "Das „Wesen“ des Daseins liegt in seiner Existenz.", l: "de", es: "La «esencia» del Dasein está en su existencia.", ref: "Heidegger, Ser y tiempo, § 9 (1927)", nota: "Cotejado con el comentario por párrafos de Wikibooks (alemán).", autor: "Heidegger" },
      { o: "Sein und Zeit, § 27", l: "es", es: "El «se» nos dicta lo que hay que pensar, sentir y hacer, y así nos descarga de la responsabilidad de elegir.", ref: "Heidegger, Ser y tiempo, § 27 (1927) (resumen)", nota: "Resumen del análisis del «das Man». No es cita literal." }
    ],
    videos: [],
    curiosidad: "Heidegger escribía en una cabaña de madera en Todtnauberg, en la Selva Negra. En 1967 lo visitó allí el poeta judío Paul Celan, sobreviviente del Holocausto, y escribió en el libro de visitas la esperanza de una palabra del pensador. Esa palabra, la de un arrepentimiento público, nunca llegó.",
    reflexion: "¿Cuántas cosas haces porque «se hacen» (se usa, se dice, se compra)? Escoge una y pregúntate: ¿la elegiría si fuera solo mi decisión?",
    quiz: [
      { p: "¿Qué significa Dasein?", o: ["«Ser-ahí»: el ser humano que se pregunta por el ser", "Una cosa", "Dios", "La naturaleza"], r: 0, e: "Ser y tiempo (1927)." },
      { p: "¿Qué es el «se» impersonal?", o: ["Vivir haciendo lo que «se» hace, sin elegir", "Un pronombre", "La conciencia", "La muerte"], r: 0, e: "Das Man." },
      { p: "¿Qué puede despertarnos a una vida auténtica, según Heidegger?", o: ["Asumir que vamos a morir", "El dinero", "La fama", "Obedecer"], r: 0, e: "Ser-para-la-muerte." },
      { p: "¿Qué hizo Heidegger en 1933?", o: ["Se afilió al partido nazi y fue rector en Friburgo", "Huyó a América", "Se hizo monje", "Ganó el Nobel"], r: 0, e: "Una sombra sobre su obra." },
      { p: "¿Quién fue su maestro?", o: ["Husserl", "Sartre", "Kant", "Nietzsche"], r: 0, e: "Y luego lo sucedió en Friburgo." }
    ]
  },
  {
    id: "cuerpo", seccion: "fenomeno", quien: "Maurice Merleau-Ponty", nombre: "Merleau-Ponty: soy mi cuerpo", orig: "Phénoménologie de la perception", l: "fr", emoji: "🖐️",
    fechas: "1908 – 1961", lema: "El cuerpo sabe",
    bio: [
      "Maurice Merleau-Ponty estudió en la Escuela Normal Superior de París con Sartre y Beauvoir, y fue profesor en el Collège de France. En 1945 publicó Fenomenología de la percepción, donde pone el cuerpo en el centro de la filosofía.",
      "Descartes había separado la mente (que piensa) del cuerpo (que es una máquina). Merleau-Ponty responde: no tengo un cuerpo, soy mi cuerpo. Antes de pensar el mundo, lo percibimos y lo habitamos con el cuerpo. Cuando montas en bicicleta o escribes en el celular, tu cuerpo «sabe» hacerlo sin que pienses en cada movimiento.",
      "Estudió casos de pacientes con lesiones, de miembros fantasma (personas que sienten un brazo que ya no tienen) y de la percepción del arte. Para él, el pintor Cézanne era un fenomenólogo: pintaba el mundo como aparece antes de que lo ordenemos con conceptos."
    ],
    ideas: [
      "Cuerpo vivido: no tengo un cuerpo, soy mi cuerpo.",
      "Primacía de la percepción: percibimos antes de pensar.",
      "Hábito motor: el cuerpo sabe hacer cosas sin que la mente las calcule.",
      "Crítica al dualismo de Descartes."
    ],
    frases: [
      { o: "Le corps est notre moyen général d'avoir un monde.", l: "fr", es: "El cuerpo es nuestro medio general de tener un mundo.", ref: "Merleau-Ponty, Fenomenología de la percepción, I parte (1945)", nota: "Cotejado con la cita en major-prepa.com.", autor: "Merleau-Ponty" },
      { o: "Le doute de Cézanne (1945)", l: "es", es: "Cézanne quiso pintar el mundo naciente, la materia tomando forma ante nuestros ojos.", ref: "Merleau-Ponty, La duda de Cézanne (1945) (resumen)", nota: "Resumen de la idea central del ensayo." }
    ],
    videos: [],
    curiosidad: "Merleau-Ponty y Sartre fundaron juntos la revista Les Temps Modernes en 1945, pero rompieron su amistad en 1953 por sus diferencias sobre el comunismo soviético.",
    reflexion: "Piensa en algo que tu cuerpo sabe hacer sin que lo pienses (bailar, digitar, patear un balón). ¿Dónde está ese «saber»: en la mente o en el cuerpo?",
    quiz: [
      { p: "¿Qué afirma Merleau-Ponty sobre el cuerpo?", o: ["No tengo un cuerpo, soy mi cuerpo", "El cuerpo es una máquina", "El cuerpo no importa", "El cuerpo es una ilusión"], r: 0, e: "Contra el dualismo." },
      { p: "¿A quién critica principalmente?", o: ["A Descartes", "A Husserl", "A Camus", "A Ortega"], r: 0, e: "La separación mente-cuerpo." },
      { p: "¿Qué ejemplo muestra el saber del cuerpo?", o: ["Montar en bicicleta sin pensar cada movimiento", "Resolver una ecuación", "Leer un libro", "Dormir"], r: 0, e: "El hábito motor." },
      { p: "¿Qué pintor admiraba como «fenomenólogo»?", o: ["Cézanne", "Picasso", "Dalí", "Botero"], r: 0, e: "La duda de Cézanne." },
      { p: "¿Qué revista fundó con Sartre?", o: ["Les Temps Modernes", "Le Monde", "Mito", "Revista de Occidente"], r: 0, e: "1945." }
    ]
  },

  /* ============================ ACTO II: EXISTENCIALISMO ============================ */
  {
    id: "sartre", seccion: "libertad", quien: "Jean-Paul Sartre", nombre: "Sartre: la existencia precede a la esencia", orig: "L'existentialisme est un humanisme", l: "en", emoji: "☕",
    fechas: "1905 – 1980", lema: "Condenados a ser libres",
    bio: [
      "Jean-Paul Sartre fue el filósofo más famoso de su tiempo: novelista (La náusea, 1938), dramaturgo, periodista y activista. Escribía en los cafés de Saint-Germain-des-Prés, en París. En 1943 publicó El ser y la nada, y en 1945 dio una conferencia que llenó la sala hasta el desmayo: El existencialismo es un humanismo.",
      "Su idea central: en el ser humano, la existencia precede a la esencia. Un cortapapeles se fabrica según un plan previo: primero su esencia, luego existe. Pero el ser humano no tiene un plan previo ni una «naturaleza humana» fija: primero existe, y luego se define por lo que hace.",
      "Por eso estamos condenados a ser libres: no elegimos nacer, pero una vez en el mundo somos responsables de todo lo que hacemos. No hay excusas: ni Dios, ni la naturaleza, ni la sociedad deciden por nosotros. Y al elegir, elegimos también una imagen de lo que debería ser el ser humano. En 1964 rechazó el Premio Nobel de Literatura."
    ],
    ideas: [
      "La existencia precede a la esencia: no hay naturaleza humana fija.",
      "Libertad radical: estamos condenados a ser libres.",
      "Responsabilidad: al elegir para mí, elijo una imagen del ser humano.",
      "Angustia: sentir el peso de esa libertad sin excusas."
    ],
    frases: [
      { o: "That is what I mean when I say that man is condemned to be free.", l: "en", es: "Eso es lo que quiero decir cuando digo que el hombre está condenado a ser libre.", ref: "Sartre, El existencialismo es un humanismo (1946), trad. inglesa de Philip Mairet", nota: "Cotejado con la traducción inglesa en marxists.org. No pudimos cotejar el original francés («l'homme est condamné à être libre»).", autor: "Sartre" },
      { o: "Man is nothing else but that which he makes of himself.", l: "en", es: "El hombre no es otra cosa que lo que él se hace.", ref: "Sartre, El existencialismo es un humanismo (1946), trad. inglesa", nota: "Cotejado con la misma traducción en marxists.org.", autor: "Sartre" }
    ],
    videos: [],
    curiosidad: "Sartre rechazó el Nobel en 1964 porque, decía, un escritor no debe dejarse convertir en institución. Antes había rechazado la Legión de Honor.",
    reflexion: "«No tuve opción», «así soy yo», «es culpa de los demás». Sartre llamaría a esas frases excusas. ¿Cuándo las usas? ¿Siempre son excusas, o a veces es verdad que no hay opción?",
    quiz: [
      { p: "¿Qué significa que la existencia precede a la esencia?", o: ["Primero existimos y luego nos definimos por lo que hacemos", "Tenemos una naturaleza fija", "Dios nos hizo según un plan", "Nada existe"], r: 0, e: "El ejemplo del cortapapeles." },
      { p: "¿Por qué estamos «condenados» a ser libres?", o: ["No elegimos nacer, pero somos responsables de todo lo que hacemos", "Porque estamos presos", "Porque es un castigo divino", "No lo estamos"], r: 0, e: "Sin excusas." },
      { p: "¿Qué premio rechazó Sartre en 1964?", o: ["El Nobel de Literatura", "El Óscar", "El Cervantes", "El Pulitzer"], r: 0, e: "No quería ser una institución." },
      { p: "¿Qué novela publicó en 1938?", o: ["La náusea", "El extranjero", "Niebla", "El segundo sexo"], r: 0, e: "Antoine Roquentin y la náusea de existir." },
      { p: "¿Qué sentimos ante la libertad radical, según Sartre?", o: ["Angustia", "Aburrimiento", "Hambre", "Nada"], r: 0, e: "El peso de elegir." }
    ]
  },
  {
    id: "mirada", seccion: "libertad", quien: "Jean-Paul Sartre", nombre: "La mala fe y la mirada del otro", orig: "Huis clos", l: "es", emoji: "👀",
    fechas: "1943 – 1944", lema: "El infierno son los otros",
    bio: [
      "En El ser y la nada (1943), Sartre describe la mala fe: engañarnos a nosotros mismos para no asumir nuestra libertad. Su ejemplo famoso es un camarero de café que actúa como un camarero «de manual», con gestos demasiado perfectos, como si fuera una cosa que solo puede ser camarero. Se esconde en un papel para no ver que podría ser otra cosa.",
      "También describe la mirada: cuando alguien me mira, me convierto en objeto para él. Si me descubren espiando por una cerradura, siento vergüenza: de pronto soy «el que espía», tal como el otro me ve. Los demás me revelan una parte de mí que yo no controlo.",
      "En la obra de teatro A puerta cerrada (1944), tres personas muertas llegan al infierno: un salón sin espejos, sin verdugos, del que no pueden salir. Pronto descubren que el castigo son ellos mismos, condenados a mirarse y juzgarse para siempre. De ahí la frase célebre: «el infierno son los otros». Sartre aclaró después que no quería decir que las relaciones sean siempre infernales, sino que lo son cuando dependemos por completo del juicio de los demás."
    ],
    ideas: [
      "Mala fe: mentirse a sí mismo para huir de la libertad.",
      "El ejemplo del camarero que se esconde en su papel.",
      "La mirada: el otro me convierte en objeto y me revela a mí mismo.",
      "«El infierno son los otros»: el peligro de vivir solo según el juicio ajeno."
    ],
    frases: [
      { o: "Huis clos, scène 5 (1944)", l: "es", es: "No hace falta parrilla: el infierno son los otros.", ref: "Sartre, A puerta cerrada, escena 5 (1944) (resumen)", nota: "Traducción de la réplica de Garcin («l'enfer, c'est les Autres»); no pudimos cotejar el texto francés en línea." },
      { o: "L'être et le néant (1943)", l: "es", es: "El camarero juega a ser camarero de café, como si quisiera ser una cosa.", ref: "Sartre, El ser y la nada, I parte, cap. 2 (1943) (resumen)", nota: "Resumen del ejemplo de la mala fe." }
    ],
    videos: [],
    curiosidad: "Sartre grabó en 1965 una presentación de A puerta cerrada donde explica que la frase «el infierno son los otros» había sido «siempre mal entendida». Lo que quería decir es que los otros son lo más importante que tenemos para conocernos.",
    reflexion: "¿Te has portado distinto en redes sociales que en persona, para encajar en la mirada de los otros? ¿Es eso mala fe? ¿Cómo sería mostrarte en redes con «buena fe»?",
    quiz: [
      { p: "¿Qué es la mala fe para Sartre?", o: ["Mentirse a sí mismo para huir de la libertad", "Mentir a los demás", "No creer en Dios", "Ser pesimista"], r: 0, e: "Huir de la propia libertad." },
      { p: "¿Qué ejemplo usa Sartre para la mala fe?", o: ["Un camarero que actúa como un camarero de manual", "Un rey", "Un perro", "Un soldado"], r: 0, e: "El ser y la nada (1943)." },
      { p: "¿Qué siento cuando me descubren espiando?", o: ["Vergüenza: soy objeto para el otro", "Alegría", "Nada", "Hambre"], r: 0, e: "La mirada." },
      { p: "¿Cómo es el infierno en A puerta cerrada?", o: ["Un salón sin espejos con otras personas, del que no se puede salir", "Un lugar con fuego y diablos", "Una cárcel", "Un desierto"], r: 0, e: "1944." },
      { p: "¿Qué quiso decir Sartre con «el infierno son los otros»?", o: ["Que es infernal depender por completo del juicio ajeno", "Que hay que vivir solo", "Que todos son malos", "Que el infierno no existe"], r: 0, e: "Lo aclaró en 1965." }
    ]
  },
  {
    id: "beauvoir", seccion: "libertad", quien: "Simone de Beauvoir", nombre: "Beauvoir: no se nace mujer", orig: "Le Deuxième Sexe", l: "fr", emoji: "♀️",
    fechas: "1908 – 1986", lema: "Se llega a serlo",
    bio: [
      "Simone de Beauvoir fue filósofa, novelista y una de las pensadoras más influyentes del siglo XX. En 1929 quedó segunda en la oposición nacional de filosofía de Francia (Sartre fue el primero), siendo una de las más jóvenes en aprobarla. Fue compañera de Sartre toda la vida, en una relación libre y sin matrimonio.",
      "En 1949 publicó El segundo sexo, un libro que escandalizó al Vaticano (que lo incluyó en su lista de libros prohibidos) y cambió la historia del feminismo. Su pregunta: ¿qué es una mujer? Su respuesta, aplicando el existencialismo: no hay una «esencia femenina» fija. La sociedad ha definido a la mujer como «la Otra» del hombre: él es lo esencial, ella lo secundario.",
      "Lo que se llama «femenino» (ser dulce, pasiva, dedicada al hogar) no es un destino biológico, sino el resultado de una educación y de una historia. Si es una construcción, puede cambiarse. Beauvoir defendió la independencia económica de las mujeres, el derecho a decidir sobre su cuerpo y una relación entre los sexos basada en la libertad mutua."
    ],
    ideas: [
      "La mujer como «la Otra»: definida siempre en relación con el hombre.",
      "«No se nace mujer: se llega a serlo»: el género es una construcción social e histórica.",
      "Ningún destino biológico define lo que una mujer debe ser.",
      "Libertad e independencia económica como condiciones de la igualdad."
    ],
    frases: [
      { o: "On ne naît pas femme : on le devient.", l: "fr", es: "No se nace mujer: se llega a serlo.", ref: "Beauvoir, El segundo sexo, t. II, comienzo (1949)", nota: "Cotejado con un extracto del MIT OpenCourseWare.", autor: "Beauvoir" },
      { o: "Aucun destin biologique, psychique, économique ne définit la figure que revêt au sein de la société la femelle humaine", l: "fr", es: "Ningún destino biológico, psíquico o económico define la figura que reviste en la sociedad la hembra humana…", ref: "Beauvoir, El segundo sexo, t. II (1949)", nota: "Cotejado con el mismo extracto (se cita el comienzo de la frase).", autor: "Beauvoir" }
    ],
    videos: [],
    curiosidad: "El segundo sexo vendió más de 22.000 ejemplares en su primera semana. El Vaticano lo incluyó en el Índice de libros prohibidos en 1956.",
    reflexion: "Haz una lista de tres cosas que te dijeron que eran «de mujeres» o «de hombres». ¿Vienen de la biología o de la educación? ¿Las cambiarías?",
    quiz: [
      { p: "¿Qué frase célebre abre el tomo II de El segundo sexo?", o: ["No se nace mujer: se llega a serlo", "Pienso, luego existo", "El infierno son los otros", "Yo soy yo y mi circunstancia"], r: 0, e: "1949." },
      { p: "¿Cómo ha definido la sociedad a la mujer, según Beauvoir?", o: ["Como «la Otra» del hombre", "Como igual al hombre", "Como superior", "No la ha definido"], r: 0, e: "Él lo esencial, ella lo secundario." },
      { p: "¿Lo «femenino» es para Beauvoir un destino biológico?", o: ["No: es resultado de la educación y la historia", "Sí, siempre", "Depende del clima", "Nadie lo sabe"], r: 0, e: "Y por eso puede cambiar." },
      { p: "¿Qué hizo el Vaticano con El segundo sexo?", o: ["Lo incluyó en el Índice de libros prohibidos", "Lo premió", "Lo tradujo", "Nada"], r: 0, e: "1956." },
      { p: "¿Qué condición defendió Beauvoir para la igualdad?", o: ["La independencia económica de las mujeres", "El matrimonio obligatorio", "No trabajar", "Obedecer"], r: 0, e: "Libertad real." }
    ]
  },
  {
    id: "camus", seccion: "libertad", quien: "Albert Camus", nombre: "Camus: el absurdo y la rebelión", orig: "Le Mythe de Sisyphe", l: "fr", emoji: "🪨",
    fechas: "1913 – 1960", lema: "Hay que imaginar a Sísifo feliz",
    bio: [
      "Albert Camus nació en Argelia, entonces colonia francesa, en una familia muy pobre: su padre murió en la Primera Guerra Mundial cuando él era un bebé, y su madre, casi sorda y analfabeta, limpiaba casas. Un maestro de escuela, Louis Germain, descubrió su talento y lo ayudó a estudiar. Fue portero de fútbol, periodista y miembro de la Resistencia contra los nazis.",
      "Camus describe el absurdo: el choque entre nuestro deseo de sentido y un mundo que guarda silencio. Lo ilustra con el mito de Sísifo, condenado por los dioses a subir una roca a una montaña; cada vez que llega arriba, la roca vuelve a caer, y debe empezar de nuevo, para siempre.",
      "¿Qué hacer ante el absurdo? Ni huir ni rendirse, sino rebelarse: vivir con lucidez y pasión, sin esperar un sentido dado desde fuera. Sísifo, consciente de su destino, lo hace suyo. Más tarde, en El hombre rebelde (1951), Camus dirá que la rebelión nos une: «Me rebelo, luego somos». Recibió el Nobel de Literatura en 1957, con 44 años, y murió en un accidente de auto en 1960."
    ],
    ideas: [
      "El absurdo: el choque entre nuestro deseo de sentido y el silencio del mundo.",
      "Sísifo: la tarea sin fin, asumida con lucidez.",
      "Rebelión: responder al absurdo viviendo con pasión y dignidad.",
      "«Me rebelo, luego somos»: la rebelión crea solidaridad."
    ],
    frases: [
      { o: "La lutte elle-même vers les sommets suffit à remplir un cœur d'homme.", l: "fr", es: "La lucha misma hacia las cumbres basta para llenar un corazón de hombre.", ref: "Camus, El mito de Sísifo, final (1942)", nota: "Cotejado con un extracto en mediterranees.net.", autor: "Camus" },
      { o: "Il faut imaginer Sisyphe heureux.", l: "fr", es: "Hay que imaginar a Sísifo feliz.", ref: "Camus, El mito de Sísifo, última frase (1942)", nota: "Cotejado con el mismo extracto.", autor: "Camus" }
    ],
    videos: [],
    curiosidad: "Al recibir el Nobel, Camus le escribió a su maestro Louis Germain para decirle que, sin su mano afectuosa tendida al niño pobre que él era, nada de eso habría sucedido. También dijo que lo que más sabía sobre la moral se lo debía al fútbol.",
    reflexion: "¿Qué «roca» subes cada día (tareas, rutinas, el bus, los deberes)? ¿Puedes imaginarte feliz mientras la subes? ¿Qué cambiaría si la hicieras tuya?",
    quiz: [
      { p: "¿Qué es el absurdo para Camus?", o: ["El choque entre nuestro deseo de sentido y el silencio del mundo", "Algo ridículo", "Un chiste", "La locura"], r: 0, e: "El mito de Sísifo (1942)." },
      { p: "¿Cuál es el castigo de Sísifo?", o: ["Subir una roca que siempre vuelve a caer", "Tener sed eterna", "Ser devorado por un águila", "Vagar por el mar"], r: 0, e: "Para siempre." },
      { p: "¿Cómo termina El mito de Sísifo?", o: ["Hay que imaginar a Sísifo feliz", "Sísifo se rinde", "Los dioses lo perdonan", "La roca se rompe"], r: 0, e: "La última frase." },
      { p: "¿Qué propone Camus ante el absurdo?", o: ["Rebelarse: vivir con lucidez y pasión", "Huir", "Rendirse", "Ignorarlo"], r: 0, e: "La rebelión." },
      { p: "¿A quién agradeció Camus al recibir el Nobel?", o: ["A su maestro de escuela, Louis Germain", "A Sartre", "A su entrenador", "A nadie"], r: 0, e: "Una carta famosa." }
    ]
  },

  /* ============================ ACTO III: PENSAR EN ESPAÑOL ============================ */
  {
    id: "unamuno", seccion: "espanol", quien: "Miguel de Unamuno", nombre: "Unamuno: el sentimiento trágico", orig: "Del sentimiento trágico de la vida", l: "es", emoji: "🦉",
    fechas: "1864 – 1936", lema: "El hombre de carne y hueso",
    bio: [
      "Miguel de Unamuno nació en Bilbao y fue catedrático de griego y rector de la Universidad de Salamanca. Novelista, poeta y filósofo, es considerado un precursor del existencialismo. En 1912 publicó Del sentimiento trágico de la vida.",
      "Para Unamuno, la filosofía no debe empezar por ideas abstractas, sino por el ser humano concreto, el de carne y hueso, que nace, sufre y muere. Y lo que más le angustia es la muerte: la razón le dice que quizá todo acaba, y el corazón quiere vivir para siempre. Esa lucha sin solución entre razón y fe es el «sentimiento trágico de la vida».",
      "En su novela Niebla (1914), el protagonista, Augusto Pérez, descubre que es un personaje de ficción y va a visitar a su autor, ¡Unamuno!, para discutir su destino. En 1936, al empezar la Guerra Civil, se enfrentó públicamente en Salamanca a los militares sublevados. Fue destituido y murió en su casa, bajo arresto domiciliario, el 31 de diciembre de ese año."
    ],
    ideas: [
      "El hombre concreto, de carne y hueso, como punto de partida.",
      "El sentimiento trágico: la lucha entre la razón y el deseo de inmortalidad.",
      "La agonía (lucha) como forma de vivir la fe y la duda.",
      "Niebla: la relación entre el autor y sus personajes, entre Dios y el ser humano."
    ],
    frases: [
      { o: "El hombre de carne y hueso, el que nace, sufre y muere —sobre todo muere—, el que come y bebe", l: "es", es: "El hombre de carne y hueso, el que nace, sufre y muere —sobre todo muere—, el que come y bebe…", ref: "Unamuno, Del sentimiento trágico de la vida, cap. I (1912)", nota: "Cotejado con la edición bilingüe de la Universidad de Duke.", autor: "Unamuno" },
      { o: "Salamanca, 12 de octubre de 1936", l: "es", es: "Venceréis, pero no convenceréis.", ref: "Unamuno, discurso en la Universidad de Salamanca (1936) (resumen)", nota: "Frase atribuida según testimonios posteriores; los historiadores discuten sus palabras exactas." }
    ],
    videos: [],
    curiosidad: "Unamuno llamó a Niebla una «nivola», en vez de novela, para que los críticos no pudieran decirle que no respetaba las reglas del género. ¡Inventó un género para él solo!",
    reflexion: "Augusto Pérez discute con su autor. Si tú fueras un personaje de una novela, ¿qué le reclamarías al autor de tu vida? ¿Quién escribe tu historia?",
    quiz: [
      { p: "¿Desde dónde debe empezar la filosofía, según Unamuno?", o: ["Desde el ser humano de carne y hueso", "Desde las ideas abstractas", "Desde las matemáticas", "Desde el Estado"], r: 0, e: "Sentimiento trágico, cap. I." },
      { p: "¿Qué es el sentimiento trágico de la vida?", o: ["La lucha entre la razón y el deseo de inmortalidad", "La tristeza por amor", "Una enfermedad", "Un tipo de teatro"], r: 0, e: "Razón contra corazón." },
      { p: "¿Qué pasa en Niebla?", o: ["El protagonista visita a su autor, Unamuno", "Una guerra", "Un viaje a la Luna", "Un crimen"], r: 0, e: "Augusto Pérez." },
      { p: "¿Cómo llamó Unamuno a su tipo de novela?", o: ["Nivola", "Novelita", "Cuento", "Ensayo"], r: 0, e: "Un género propio." },
      { p: "¿Qué cargo tenía en Salamanca?", o: ["Rector de la universidad", "Alcalde", "Obispo", "General"], r: 0, e: "Y catedrático de griego." }
    ]
  },
  {
    id: "ortega", seccion: "espanol", quien: "José Ortega y Gasset", nombre: "Ortega: yo y mi circunstancia", orig: "Meditaciones del Quijote", l: "es", emoji: "🌄",
    fechas: "1883 – 1955", lema: "La vida es lo que hacemos",
    bio: [
      "José Ortega y Gasset nació en Madrid y estudió en Alemania. Fue catedrático de metafísica, periodista y fundador de la Revista de Occidente (1923), que tradujo al español a los grandes pensadores europeos y circuló por toda América Latina.",
      "En Meditaciones del Quijote (1914) escribe su frase más célebre: «Yo soy yo y mi circunstancia». No existo aislado: soy yo más todo lo que me rodea (mi país, mi época, mi cuerpo, mi familia). Y tengo una tarea: salvar mi circunstancia, es decir, comprenderla y darle sentido. Así, al salvarla, me salvo a mí.",
      "Ortega llamó a su filosofía raciovitalismo: la razón no está por encima de la vida, sino al servicio de ella. Y defendió el perspectivismo: cada persona ve la realidad desde un punto de vista, y la verdad se construye sumando perspectivas. En La rebelión de las masas (1930) advirtió sobre el «hombre-masa», que no se exige nada y quiere imponer su opinión sin pensarla."
    ],
    ideas: [
      "«Yo soy yo y mi circunstancia»: el ser humano unido a su entorno.",
      "Raciovitalismo: la razón al servicio de la vida.",
      "Perspectivismo: cada punto de vista capta una parte de la verdad.",
      "La vida como quehacer: no nos es dada hecha, tenemos que hacerla."
    ],
    frases: [
      { o: "Yo soy yo y mi circunstancia, y si no la salvo a ella no me salvo yo.", l: "es", es: "Yo soy yo y mi circunstancia, y si no la salvo a ella no me salvo yo.", ref: "Ortega y Gasset, Meditaciones del Quijote, «Lector…» (1914)", nota: "Cotejado con la edición de Project Gutenberg.", autor: "Ortega" },
      { o: "El tema de nuestro tiempo (1923)", l: "es", es: "Cada vida es un punto de vista sobre el universo.", ref: "Ortega y Gasset, El tema de nuestro tiempo (1923) (resumen)", nota: "Formulación del perspectivismo; no la cotejamos aquí palabra por palabra." }
    ],
    videos: [],
    curiosidad: "La Revista de Occidente publicó en español a Husserl, Heidegger y muchos otros antes que nadie. Varias generaciones de lectores colombianos y latinoamericanos conocieron así la filosofía europea.",
    reflexion: "Describe tu circunstancia: tu barrio, tu familia, tu época, tu país. ¿Qué significa «salvarla»? ¿Qué parte de ti no se entendería sin ella?",
    quiz: [
      { p: "¿Cuál es la frase más célebre de Ortega?", o: ["Yo soy yo y mi circunstancia", "Pienso, luego existo", "El hombre es un lobo para el hombre", "Conócete a ti mismo"], r: 0, e: "Meditaciones del Quijote (1914)." },
      { p: "¿Qué significa «salvar la circunstancia»?", o: ["Comprenderla y darle sentido", "Huir de ella", "Destruirla", "Ignorarla"], r: 0, e: "Y así salvarse uno mismo." },
      { p: "¿Qué es el raciovitalismo?", o: ["La razón al servicio de la vida", "La vida sin razón", "La razón sin vida", "Una dieta"], r: 0, e: "Ni racionalismo frío ni puro vitalismo." },
      { p: "¿Qué es el perspectivismo?", o: ["Cada persona ve la realidad desde un punto de vista; la verdad suma perspectivas", "Todo es mentira", "Solo hay una verdad absoluta visible para todos", "Una técnica de dibujo"], r: 0, e: "El tema de nuestro tiempo." },
      { p: "¿Qué revista fundó en 1923?", o: ["Revista de Occidente", "Les Temps Modernes", "Mito", "Sur"], r: 0, e: "Circuló por toda América Latina." }
    ]
  },
  {
    id: "zambrano", seccion: "espanol", quien: "María Zambrano", nombre: "María Zambrano: la razón poética", orig: "Filosofía y poesía", l: "es", emoji: "🌅",
    fechas: "1904 – 1991", lema: "Una razón que no deja nada fuera",
    bio: [
      "María Zambrano nació en Vélez-Málaga y fue discípula de Ortega en Madrid. Al terminar la Guerra Civil, en 1939, tuvo que exiliarse: vivió en México (en Morelia), en Cuba, en Puerto Rico, en Roma, en un pueblo del Jura francés y en Ginebra. Pasó 45 años fuera de España y volvió en 1984.",
      "Zambrano propuso la razón poética. La filosofía occidental, decía, separó la razón de la poesía: se quedó con los conceptos y despreció los sentimientos, los sueños, la intuición y lo sagrado. La razón poética quiere una razón más amplia, que acoja todo lo humano y no deje nada fuera.",
      "Su obra mezcla filosofía y poesía, como en Filosofía y poesía (1939) y Claros del bosque (1977). En 1988 fue la primera mujer en recibir el Premio Cervantes, el más importante de la lengua española. Su experiencia del exilio le hizo pensar en quienes viven entre dos mundos, sin un lugar propio."
    ],
    ideas: [
      "Razón poética: una razón que integra sentimiento, intuición y sueño.",
      "Crítica a la separación entre filosofía y poesía.",
      "El exilio como experiencia filosófica.",
      "La palabra que nace del silencio y de la escucha (Claros del bosque)."
    ],
    frases: [
      { o: "Filosofía y poesía (1939)", l: "es", es: "El filósofo quiere poseerlo todo con la razón; el poeta se deja poseer por lo que ama. Hace falta reconciliarlos.", ref: "María Zambrano, Filosofía y poesía (1939) (resumen)", nota: "Resumen de la tesis del libro; no es cita literal." },
      { o: "Claros del bosque (1977)", l: "es", es: "El claro del bosque es un lugar al que no se llega buscando: hay que dejar que aparezca.", ref: "María Zambrano, Claros del bosque (1977) (resumen)", nota: "Resumen de la imagen central del libro." }
    ],
    videos: [],
    curiosidad: "María Zambrano fue la primera mujer en ganar el Premio Cervantes (1988). Cuando volvió del exilio tenía 80 años y vivía rodeada de gatos.",
    reflexion: "¿Hay cosas que entiendes mejor con un poema o una canción que con una explicación? Escribe tres líneas poéticas sobre algo que te cueste explicar con conceptos.",
    quiz: [
      { p: "¿Quién fue maestro de María Zambrano?", o: ["Ortega y Gasset", "Sartre", "Heidegger", "Unamuno"], r: 0, e: "En Madrid." },
      { p: "¿Qué es la razón poética?", o: ["Una razón que integra sentimientos, intuición y sueño", "Escribir poemas con rima", "Una razón sin sentimientos", "Un método matemático"], r: 0, e: "No dejar nada fuera." },
      { p: "¿Cuánto duró su exilio?", o: ["Unos 45 años, de 1939 a 1984", "Un año", "Toda la vida", "No se exilió"], r: 0, e: "México, Cuba, Puerto Rico, Italia, Francia y Suiza." },
      { p: "¿Qué premio recibió en 1988?", o: ["El Premio Cervantes", "El Nobel", "El Óscar", "El Pulitzer"], r: 0, e: "La primera mujer." },
      { p: "¿En qué ciudad mexicana vivió al principio del exilio?", o: ["Morelia", "Guadalajara", "Monterrey", "Cancún"], r: 0, e: "En la Universidad Michoacana." }
    ]
  },

  /* ============================ ACTO IV: EL ROSTRO DEL OTRO ============================ */
  {
    id: "arendt", seccion: "otro", quien: "Hannah Arendt", nombre: "Arendt: la banalidad del mal", orig: "Eichmann in Jerusalem", l: "en", emoji: "⚖️",
    fechas: "1906 – 1975", lema: "El mal de quien no piensa",
    bio: [
      "Hannah Arendt nació en Alemania en una familia judía y estudió filosofía con Heidegger y Jaspers. En 1933 huyó de los nazis a París; en 1940 estuvo internada en un campo en Francia, escapó y en 1941 llegó a Nueva York. Vivió 18 años sin nacionalidad: sabía lo que era no tener «derecho a tener derechos».",
      "En 1961 viajó a Jerusalén para cubrir, como periodista, el juicio a Adolf Eichmann, el funcionario nazi que organizó la deportación de millones de judíos a los campos de exterminio. Esperaba encontrar un monstruo. Encontró a un burócrata gris, que hablaba con frases hechas y decía que solo «cumplía órdenes».",
      "De ahí nació su idea más famosa y polémica: la banalidad del mal. Los peores crímenes pueden cometerlos personas normales que no piensan, que obedecen sin preguntarse qué están haciendo. Para Arendt, pensar (dialogar con uno mismo, ponerse en el lugar del otro) es lo que nos protege de convertirnos en piezas de una máquina de destrucción."
    ],
    ideas: [
      "Banalidad del mal: el mal extremo cometido por personas comunes que no piensan.",
      "Incapacidad de pensar: hablar con clichés y obedecer sin juzgar.",
      "Totalitarismo: sistemas que convierten a las personas en piezas superfluas.",
      "El derecho a tener derechos: pertenecer a una comunidad política."
    ],
    frases: [
      { o: "the lesson of the fearsome, word-and-thought-defying banality of evil", l: "en", es: "…la lección de la temible banalidad del mal, que desafía las palabras y el pensamiento.", ref: "Arendt, Eichmann en Jerusalén, cap. XV (1963)", nota: "Cotejado con la cita en The Marginalian.", autor: "Arendt" },
      { o: "his inability to speak was closely connected with an inability to think", l: "en", es: "…su incapacidad para hablar estaba estrechamente ligada a una incapacidad para pensar…", ref: "Arendt, Eichmann en Jerusalén, cap. III (1963)", nota: "Cotejado con la misma fuente.", autor: "Arendt" }
    ],
    videos: [],
    curiosidad: "El libro de Arendt causó una enorme polémica: muchos la acusaron de minimizar a Eichmann o de culpar a las víctimas. Ella respondió que comprender no es justificar: Eichmann merecía la condena a muerte que recibió.",
    reflexion: "¿Has visto a alguien hacer daño «porque así es la regla» o «porque todos lo hacen»? ¿Qué significa pensar por uno mismo en un grupo? ¿Cuándo hay que desobedecer?",
    quiz: [
      { p: "¿A qué juicio asistió Arendt en 1961?", o: ["Al de Adolf Eichmann en Jerusalén", "Al de Núremberg", "Al de Sócrates", "Al de Galileo"], r: 0, e: "Como periodista." },
      { p: "¿Qué es la banalidad del mal?", o: ["El mal extremo cometido por personas comunes que no piensan", "Un mal pequeño", "Un mal imaginario", "Una película"], r: 0, e: "Eichmann en Jerusalén (1963)." },
      { p: "¿Cómo era Eichmann según Arendt?", o: ["Un burócrata gris que hablaba con frases hechas", "Un monstruo sádico", "Un genio malvado", "Un loco"], r: 0, e: "Eso fue lo inquietante." },
      { p: "¿Qué nos protege del mal, según Arendt?", o: ["Pensar: dialogar con uno mismo y ponerse en el lugar del otro", "Obedecer", "Tener dinero", "No hacer nada"], r: 0, e: "La capacidad de juzgar." },
      { p: "¿Cuántos años vivió Arendt sin nacionalidad?", o: ["Unos 18", "Ninguno", "Uno", "50"], r: 0, e: "De 1933 a 1951." }
    ]
  },
  {
    id: "natalidad", seccion: "otro", quien: "Hannah Arendt", nombre: "Arendt: nacer es empezar algo nuevo", orig: "The Human Condition", l: "en", emoji: "🌱",
    fechas: "1958", lema: "Cada nacimiento es un comienzo",
    bio: [
      "En La condición humana (1958), Arendt distingue tres actividades humanas. La labor: lo que hacemos para sobrevivir (comer, limpiar, trabajar para vivir), que se repite sin fin. El trabajo: fabricar objetos duraderos (casas, mesas, obras de arte). Y la acción: actuar y hablar con otros en el espacio público, la política en sentido profundo.",
      "Muchos filósofos pensaron desde la muerte (Heidegger, por ejemplo). Arendt propone pensar desde la natalidad: cada ser humano que nace trae al mundo algo nuevo, imprevisible. Por eso podemos actuar: comenzar algo que nadie esperaba, romper la cadena de lo previsible.",
      "Para Arendt, la acción es casi un milagro: un acto de valentía, una palabra a tiempo, una protesta pacífica pueden cambiar el curso de la historia. Y necesitamos dos capacidades para vivir juntos: perdonar (para no quedar atrapados en el pasado) y prometer (para dar algo de seguridad al futuro)."
    ],
    ideas: [
      "Labor, trabajo y acción: las tres actividades de la vida activa.",
      "Natalidad: cada nacimiento introduce un comienzo nuevo en el mundo.",
      "La acción como capacidad de iniciar lo imprevisto, junto con otros.",
      "Perdón y promesa: las dos capacidades que hacen posible vivir juntos."
    ],
    frases: [
      { o: "each newcomer possesses the capacity of beginning something anew, that is, of acting", l: "en", es: "…cada recién llegado posee la capacidad de comenzar algo nuevo, es decir, de actuar…", ref: "Arendt, La condición humana, cap. I (1958), p. 9", nota: "Cotejado con la cita en un artículo de la Universidad de Malta (ed. 1998).", autor: "Arendt" },
      { o: "action is, in fact, the one miracle-working faculty of man", l: "en", es: "…la acción es, de hecho, la única facultad del ser humano capaz de hacer milagros…", ref: "Arendt, La condición humana, cap. V (1958), p. 246", nota: "Cotejado con la misma fuente.", autor: "Arendt" }
    ],
    videos: [],
    curiosidad: "Arendt quería titular el libro Amor mundi (amor al mundo). Para ella, la política es una forma de cuidar el mundo común que compartimos con los que vinieron antes y los que vendrán.",
    reflexion: "¿Qué podrías comenzar tú que nadie espera? Piensa en una acción concreta, con otros, que cambie algo pequeño en tu colegio o en tu barrio.",
    quiz: [
      { p: "¿Cuáles son las tres actividades de la vida activa según Arendt?", o: ["Labor, trabajo y acción", "Comer, dormir y jugar", "Pensar, querer y juzgar", "Leer, escribir y contar"], r: 0, e: "La condición humana (1958)." },
      { p: "¿Qué es la natalidad para Arendt?", o: ["La capacidad de comenzar algo nuevo que trae cada nacimiento", "La tasa de nacimientos", "Un día de fiesta", "La infancia"], r: 0, e: "Frente al ser-para-la-muerte." },
      { p: "¿Qué actividad es la más política?", o: ["La acción: actuar y hablar con otros", "La labor", "El trabajo", "El sueño"], r: 0, e: "En el espacio público." },
      { p: "¿Qué dos capacidades permiten vivir juntos?", o: ["Perdonar y prometer", "Mandar y obedecer", "Comprar y vender", "Ganar y perder"], r: 0, e: "Pasado y futuro." },
      { p: "¿Cómo quería titular el libro?", o: ["Amor mundi", "El ser y la nada", "Niebla", "La náusea"], r: 0, e: "Amor al mundo." }
    ]
  },
  {
    id: "levinas", seccion: "otro", quien: "Emmanuel Levinas", nombre: "Levinas: el rostro del otro", orig: "Totalité et infini", l: "es", emoji: "🫥",
    fechas: "1906 – 1995", lema: "La ética es la filosofía primera",
    bio: [
      "Emmanuel Levinas nació en Kaunas (Lituania) en una familia judía. Estudió en Estrasburgo y en Friburgo con Husserl y Heidegger, y tradujo a Husserl al francés. Durante la Segunda Guerra Mundial fue prisionero de guerra como soldado francés; mientras tanto, casi toda su familia en Lituania fue asesinada por los nazis.",
      "Después del horror, Levinas se pregunta: ¿cómo pudo la filosofía occidental olvidarse del otro? Su respuesta: la filosofía quiso entenderlo todo, reducirlo todo a una «totalidad», incluso a las personas. Pero el otro no cabe en mis conceptos: es infinito, siempre me desborda.",
      "Lo que me revela al otro es su rostro: desnudo, vulnerable, frágil. Antes de cualquier ley, el rostro del otro me dice: «No me matarás». Me pide responder por él. Por eso, para Levinas, la ética (la responsabilidad por el otro) es la filosofía primera, antes que la metafísica o el conocimiento. Su gran obra es Totalidad e infinito (1961)."
    ],
    ideas: [
      "El otro no puede reducirse a mis conceptos: es infinito.",
      "El rostro: la vulnerabilidad del otro que me interpela.",
      "«No matarás»: la primera palabra ética del rostro.",
      "La ética como filosofía primera: la responsabilidad antes que el conocimiento."
    ],
    frases: [
      { o: "Totalité et infini (1961)", l: "es", es: "El rostro del otro me habla y me dice: «No me matarás».", ref: "Levinas, Totalidad e infinito, sección III (1961) (resumen)", nota: "Formulación habitual de su tesis; no pudimos cotejar el texto francés." },
      { o: "Éthique et infini (1982)", l: "es", es: "Soy responsable del otro sin esperar reciprocidad.", ref: "Levinas, Ética e infinito, conversaciones con Philippe Nemo (1982) (resumen)", nota: "Resumen de su idea de la responsabilidad asimétrica." }
    ],
    videos: [],
    curiosidad: "Levinas dedicó su libro De otro modo que ser (1974) «a la memoria de los seres más próximos entre los seis millones de asesinados por los nacionalsocialistas» y a los millones de víctimas del mismo odio al otro hombre.",
    reflexion: "Piensa en una persona que ves todos los días pero a la que nunca miras de verdad (el vigilante, la señora del aseo, el compañero callado). ¿Qué cambiaría si vieras su rostro como lo propone Levinas?",
    quiz: [
      { p: "¿Qué es lo que me revela al otro, según Levinas?", o: ["Su rostro", "Su nombre", "Su dinero", "Su ropa"], r: 0, e: "Desnudo y vulnerable." },
      { p: "¿Qué dice el rostro del otro?", o: ["«No me matarás»", "«Obedéceme»", "«Dame dinero»", "Nada"], r: 0, e: "La primera palabra ética." },
      { p: "¿Qué es la filosofía primera para Levinas?", o: ["La ética", "La lógica", "La física", "La política"], r: 0, e: "La responsabilidad por el otro." },
      { p: "¿Por qué el otro es «infinito»?", o: ["Porque no cabe en mis conceptos: siempre me desborda", "Porque vive para siempre", "Porque es muy alto", "Porque es Dios"], r: 0, e: "Totalidad e infinito." },
      { p: "¿Con quién estudió en Friburgo?", o: ["Con Husserl y Heidegger", "Con Sartre", "Con Camus", "Con Ortega"], r: 0, e: "Y tradujo a Husserl al francés." }
    ]
  }
];

const CRONO = [
  { t: "Husserl publica las Investigaciones lógicas", a: 1900 }, { t: "Unamuno publica Del sentimiento trágico de la vida", a: 1912 },
  { t: "Ortega publica Meditaciones del Quijote", a: 1914 }, { t: "Edith Stein publica Sobre el problema de la empatía", a: 1917 },
  { t: "Ortega funda la Revista de Occidente", a: 1923 }, { t: "Heidegger publica Ser y tiempo", a: 1927 },
  { t: "Sartre publica La náusea", a: 1938 }, { t: "María Zambrano parte al exilio y publica Filosofía y poesía", a: 1939 },
  { t: "Camus publica El mito de Sísifo", a: 1942 }, { t: "Sartre publica El ser y la nada", a: 1943 },
  { t: "Merleau-Ponty publica Fenomenología de la percepción", a: 1945 }, { t: "Beauvoir publica El segundo sexo", a: 1949 },
  { t: "Arendt publica La condición humana", a: 1958 }, { t: "Levinas publica Totalidad e infinito", a: 1961 },
  { t: "Arendt publica Eichmann en Jerusalén", a: 1963 }, { t: "Sartre rechaza el Premio Nobel", a: 1964 }
];

/* ---------------- Mapa: Europa, el Mediterráneo y el exilio americano ---------------- */
const LUGARES = [
  { n: "Prossnitz", x: 74.0, y: 30.6, d: "Hoy Prostějov (Chequia). Aquí nació Edmund Husserl en 1859.", p: "husserl" },
  { n: "Gotinga", x: 55.1, y: 22.7, d: "Husserl enseñó aquí; Edith Stein llegó en 1913 para estudiar con él.", p: "stein" },
  { n: "Breslau", x: 73.8, y: 24.4, lado: "der", d: "Hoy Wrocław (Polonia). Ciudad natal de Edith Stein (1891).", p: "stein" },
  { n: "Echt", x: 44.4, y: 24.4, lado: "izq", d: "Carmelo de los Países Bajos donde la Gestapo detuvo a Edith Stein y a su hermana Rosa (2 de agosto de 1942).", p: "stein" },
  { n: "Auschwitz", x: 79.5, y: 28.5, lado: "der", d: "Campo de exterminio nazi donde fueron asesinadas Edith Stein y su hermana (agosto de 1942).", p: "stein" },
  { n: "Friburgo", x: 49.6, y: 36.3, d: "Universidad donde enseñaron Husserl y Heidegger; Levinas estudió aquí con ambos. Heidegger fue rector en 1933.", p: "heidegger" },
  { n: "París", x: 35.1, y: 32.9, d: "Saint-Germain-des-Prés: los cafés de Sartre, Beauvoir y Merleau-Ponty. Levinas enseñó aquí; Arendt vivió aquí exiliada (1933-1940).", p: "sartre" },
  { n: "Argel", x: 37.0, y: 79.1, d: "Camus creció en un barrio pobre de esta ciudad, entonces colonia francesa.", p: "camus" },
  { n: "Salamanca", x: 14.1, y: 63.0, dy: -2.6, d: "Unamuno fue catedrático de griego y rector de su universidad. Aquí se enfrentó a los militares sublevados en 1936.", p: "unamuno" },
  { n: "Madrid", x: 19.2, y: 65.1, d: "Ciudad natal de Ortega y sede de la Revista de Occidente. María Zambrano estudió aquí con él.", p: "ortega" },
  { n: "Vélez-Málaga", x: 18.2, y: 79.0, dy: 2.8, d: "Ciudad natal de María Zambrano (1904).", p: "zambrano" },
  { n: "Roma", x: 61.8, y: 59.5, d: "Zambrano vivió aquí parte de su largo exilio (años 1950 y 1960).", p: "zambrano" },
  { n: "Ginebra", x: 45.1, y: 43.1, d: "Última etapa del exilio de Zambrano antes de volver a España en 1984.", p: "zambrano" },
  { n: "Königsberg", x: 82.9, y: 10.7, d: "Hoy Kaliningrado (Rusia). Hannah Arendt pasó aquí su infancia.", p: "arendt" },
  { n: "Kaunas", x: 91.8, y: 9.9, dy: -2.6, d: "Lituania. Ciudad natal de Emmanuel Levinas (1906).", p: "levinas" }
];

const NIVELES = [
  { xp: 0, nombre: "Extra" },
  { xp: 80, nombre: "Espectador" },
  { xp: 200, nombre: "Apuntador" },
  { xp: 380, nombre: "Actor de reparto" },
  { xp: 600, nombre: "Protagonista" },
  { xp: 880, nombre: "Autor de su papel" },
  { xp: 1200, nombre: "Director de escena" },
  { xp: 1600, nombre: "Sísifo lúcido" },
  { xp: 2100, nombre: "Sísifo feliz" }
];

const INSIGNIAS = [
  { id: "primer_paso", emoji: "🔎", nombre: "A las cosas mismas", desc: "Completa la estación de Husserl." },
  { id: "fenomeno", emoji: "🔵", nombre: "Acto I", desc: "Completa las 4 estaciones de la fenomenología.", seccion: "fenomeno" },
  { id: "libertad", emoji: "🔴", nombre: "Acto II", desc: "Completa las 4 estaciones del existencialismo francés.", seccion: "libertad" },
  { id: "espanol", emoji: "🟠", nombre: "Acto III", desc: "Completa las 3 estaciones del pensamiento en español.", seccion: "espanol" },
  { id: "otro", emoji: "🟢", nombre: "Acto IV", desc: "Completa las 3 estaciones sobre el otro.", seccion: "otro" },
  { id: "malafe", emoji: "🎭", nombre: "Sin excusas", desc: "Logra 80 % o más en «¿Buena o mala fe?»." },
  { id: "epoje", emoji: "🔎", nombre: "Fenomenólogo", desc: "Logra 80 % o más en «Entre paréntesis»." },
  { id: "esencia", emoji: "✂️", nombre: "Existencia primero", desc: "Logra 80 % o más en «¿Cortapapeles o persona?»." },
  { id: "sisifo", emoji: "🪨", nombre: "Sísifo feliz", desc: "Sube la roca hasta la cima en «La roca de Sísifo»." },
  { id: "circunstancia", emoji: "🌄", nombre: "Mi circunstancia", desc: "Completa «Yo y mi circunstancia»." },
  { id: "banalidad", emoji: "⚖️", nombre: "Pensar por sí mismo", desc: "Logra 80 % o más en «¿Pensar u obedecer?»." },
  { id: "obra", emoji: "🎬", nombre: "Guion completo", desc: "Ordena sin errores «La obra en cuatro actos»." },
  { id: "pensador", emoji: "🖋️", nombre: "Diario de existencia", desc: "Escribe 3 reflexiones." },
  { id: "quien", emoji: "🗣️", nombre: "Oído atento", desc: "Acierta 8 de 10 en «¿Quién lo dijo?»." },
  { id: "cronos", emoji: "📅", nombre: "Cartelera", desc: "Ordena una línea del tiempo sin errores." },
  { id: "lexico", emoji: "📖", nombre: "Libreto", desc: "Aprende todas las palabras del glosario." },
  { id: "todos", emoji: "🎭", nombre: "Telón final", desc: "Completa las 14 estaciones." },
  { id: "examen", emoji: "🏅", nombre: "Ovación", desc: "Logra 80 % o más en el examen final." }
];

const FUENTES = [
  { t: "Husserl, cita de las Investigaciones lógicas en el curso «Phänomenologie II» (Universidad de Bielefeld).", u: "https://uni-bielefeld.de/fakultaeten/philosophie/personen/frank/Phaenomenologie-II.pdf" },
  { t: "Stanford Encyclopedia of Philosophy: «Edith Stein».", u: "https://plato.stanford.edu/entries/stein/" },
  { t: "Wikibooks (alemán): comentario de Ser y tiempo, §§ 9-11.", u: "https://de.wikibooks.org/wiki/Martin_Heidegger_%E2%80%9ESein_und_Zeit%E2%80%9C/_Erstes_Kapitel_%C2%A7%C2%A7_9%E2%80%9311" },
  { t: "Merleau-Ponty, cita de la Fenomenología de la percepción (major-prepa).", u: "https://major-prepa.com/culture-generale/le-monde-dans-la-phenomenologie-de-la-perception/" },
  { t: "Sartre, Existentialism is a Humanism, trad. de Philip Mairet (marxists.org).", u: "https://www.marxists.org/reference/archive/sartre/works/exist/sartre.htm" },
  { t: "Beauvoir, extracto de Le Deuxième Sexe (MIT OpenCourseWare).", u: "https://ocw.mit.edu/courses/21g-311-introduction-to-french-culture-spring-2014/666a43874b8e3c2f2feb54f7184d9cd5_MIT21G_311S14_Extrait_de.pdf" },
  { t: "Camus, final de Le Mythe de Sisyphe (mediterranees.net).", u: "https://mediterranees.net/arago/latin_2019-20/premiere/docs/SISYPHE_Camus.pdf" },
  { t: "Unamuno, Del sentimiento trágico de la vida, edición bilingüe (Universidad de Duke).", u: "https://people.duke.edu/~garci/cibertextos/bilingues/UNAMUNO-MD/SENTIMIENTO-TRAGICO.HTM" },
  { t: "Ortega y Gasset, Meditaciones del Quijote (Project Gutenberg).", u: "https://www.gutenberg.org/ebooks/57448" },
  { t: "Arendt, citas de Eichmann in Jerusalem (The Marginalian).", u: "https://www.themarginalian.org/2017/02/07/hannah-arendt-the-banality-of-evil/" },
  { t: "Arendt, citas de The Human Condition, en «The Capacity to Begin» (Universidad de Malta)." },
  { t: "Wikipedia (inglés): «María Zambrano».", u: "https://en.wikipedia.org/wiki/Mar%C3%ADa_Zambrano" }
];

/* ---------------------- Glosario: alemán, francés y español ---------------------- */
const GLOSARIO = [
  { o: "Phänomen", l: "de", t: "Phänomen", lee: "fe-no-MÉN", lit: "Lo que aparece (griego phainómenon)", def: "Lo que se muestra a la conciencia, tal como se muestra.", ref: "Husserl", hoy: "«Fenómeno viral»: algo que aparece en todas partes.", deriv: ["fenómeno", "fenomenología"], quien: "fenomeno" },
  { o: "Epoché", l: "de", t: "Epoché", lee: "e-po-JÉ", lit: "Suspensión (griego epokhé)", def: "Poner entre paréntesis la creencia en el mundo para describir la experiencia.", ref: "Husserl, Ideas I (1913)", hoy: "Escuchar sin prejuzgar.", deriv: [], quien: "fenomeno" },
  { o: "Intentionalität", l: "de", t: "Intentionalität", lee: "in-ten-tsio-na-li-TÉT", lit: "Intencionalidad", def: "La conciencia siempre es conciencia de algo.", ref: "Brentano; Husserl", hoy: "No hay pensamiento «vacío».", deriv: [], quien: "fenomeno" },
  { o: "Einfühlung", l: "de", t: "Einfühlung", lee: "ÁIN-fü-lung", lit: "Sentir dentro", def: "Empatía: captar la vivencia del otro como suya.", ref: "Edith Stein (1917)", hoy: "La empatía en la convivencia escolar.", deriv: ["empatía"], quien: "fenomeno" },
  { o: "Dasein", l: "de", t: "Dasein", lee: "DÁ-sain", lit: "Ser-ahí", def: "El ser humano como el ente que se pregunta por el ser.", ref: "Heidegger (1927)", hoy: "Se usa sin traducir en filosofía.", deriv: [], quien: "fenomeno" },
  { o: "das Man", l: "de", t: "das Man", lee: "das MAN", lit: "El «se» impersonal", def: "La vida impersonal donde hacemos lo que «se» hace.", ref: "Heidegger, § 27", hoy: "Seguir la tendencia sin pensarla.", deriv: [], quien: "fenomeno" },
  { o: "corps propre", l: "fr", t: "corps propre", lee: "kor PROPR", lit: "Cuerpo propio", def: "El cuerpo vivido, no como objeto sino como mi manera de estar en el mundo.", ref: "Merleau-Ponty (1945)", hoy: "La conciencia corporal en el deporte y la danza.", deriv: [], quien: "fenomeno" },
  { o: "existence", l: "fr", t: "existence", lee: "eg-sis-TANS", lit: "Existencia (latín ex-sistere, «salir fuera»)", def: "Para el existencialismo: el modo de ser humano, que se proyecta y se hace.", ref: "Sartre (1946)", hoy: "«Crisis existencial».", deriv: ["existencialismo"], quien: "libertad" },
  { o: "angoisse", l: "fr", t: "angoisse", lee: "an-GUÁS", lit: "Angustia", def: "Lo que sentimos ante la libertad y la responsabilidad sin excusas.", ref: "Kierkegaard; Sartre", hoy: "Distinta de la ansiedad clínica.", deriv: [], quien: "libertad" },
  { o: "mauvaise foi", l: "fr", t: "mauvaise foi", lee: "mo-VES FUÁ", lit: "Mala fe", def: "Engañarse a uno mismo para huir de la libertad.", ref: "Sartre (1943)", hoy: "«Así soy yo, no puedo cambiar».", deriv: [], quien: "libertad" },
  { o: "le regard", l: "fr", t: "le regard", lee: "le re-GAR", lit: "La mirada", def: "La mirada del otro, que me convierte en objeto y me revela a mí mismo.", ref: "Sartre (1943)", hoy: "Los «me gusta» en redes.", deriv: [], quien: "libertad" },
  { o: "l'Autre", l: "fr", t: "l'Autre", lee: "LOTR", lit: "El Otro / la Otra", def: "Para Beauvoir, la mujer ha sido definida como «la Otra» del hombre.", ref: "Beauvoir (1949)", hoy: "Estudios de género.", deriv: [], quien: "libertad" },
  { o: "l'absurde", l: "fr", t: "l'absurde", lee: "lab-SÜRD", lit: "Lo absurdo", def: "El choque entre nuestro deseo de sentido y el silencio del mundo.", ref: "Camus (1942)", hoy: "El teatro del absurdo.", deriv: [], quien: "libertad" },
  { o: "révolte", l: "fr", t: "révolte", lee: "re-VOLT", lit: "Rebelión", def: "Responder al absurdo con lucidez, pasión y solidaridad.", ref: "Camus (1951)", hoy: "«Me rebelo, luego somos».", deriv: [], quien: "libertad" },
  { o: "agonía", l: "es", t: "agonía", lee: "a-go-NÍ-a", lit: "Lucha (griego agón)", def: "Para Unamuno, la lucha interior entre fe y razón, no el momento de morir.", ref: "Unamuno, La agonía del cristianismo (1925)", hoy: "«Agonizar» = luchar.", deriv: [], quien: "espanol" },
  { o: "nivola", l: "es", t: "nivola", lee: "NÍ-vo-la", lit: "Palabra inventada por Unamuno", def: "Una novela que rompe las reglas del género.", ref: "Unamuno, Niebla (1914)", hoy: "La metaficción.", deriv: [], quien: "espanol" },
  { o: "circunstancia", l: "es", t: "circunstancia", lee: "cir-cuns-TAN-sia", lit: "Lo que está alrededor (latín circum-stare)", def: "Todo lo que rodea al yo y forma parte de su vida.", ref: "Ortega (1914)", hoy: "Tu contexto: barrio, época, familia.", deriv: [], quien: "espanol" },
  { o: "razón vital", l: "es", t: "razón vital", lee: "ra-SÓN vi-TAL", lit: "Razón al servicio de la vida", def: "Raciovitalismo: la razón como función de la vida.", ref: "Ortega", hoy: "Pensar para vivir mejor.", deriv: [], quien: "espanol" },
  { o: "razón poética", l: "es", t: "razón poética", lee: "ra-SÓN po-É-ti-ca", lit: "Razón poética", def: "Una razón que integra sentimiento, intuición y sueño.", ref: "María Zambrano", hoy: "Filosofía y literatura juntas.", deriv: [], quien: "espanol" },
  { o: "banality of evil", l: "en", t: "banality of evil", lee: "ba-NÁ-li-ti of Í-vol", lit: "Banalidad del mal", def: "El mal extremo cometido por personas comunes que no piensan.", ref: "Arendt (1963)", hoy: "«Solo cumplía órdenes».", deriv: [], quien: "otro" },
  { o: "natality", l: "en", t: "natality", lee: "na-TÁ-li-ti", lit: "Natalidad", def: "La capacidad de comenzar algo nuevo que trae cada nacimiento.", ref: "Arendt (1958)", hoy: "Cada generación puede cambiar el mundo.", deriv: [], quien: "otro" },
  { o: "visage", l: "fr", t: "visage", lee: "vi-SASH", lit: "Rostro", def: "La vulnerabilidad del otro que me pide responder por él.", ref: "Levinas (1961)", hoy: "Mirar a los ojos.", deriv: [], quien: "otro" }
];
