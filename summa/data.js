/* ==========================================================================
   SUMMA · Escolástica y filosofía medieval de las tres culturas — contenidos
   --------------------------------------------------------------------------
   Cómo se citan estas fuentes:
   · Tomás de Aquino, Suma teológica (ST): parte, cuestión (q.), artículo (a.).
     "ST I-II, q. 94, a. 2" = primera sección de la segunda parte, cuestión 94,
     artículo 2. "ad 2" = respuesta a la segunda objeción.
   · Anselmo, Proslogion: capítulo. Abelardo, Sic et non: prólogo.
   · Eloísa: carta (ep.) según la edición de J. T. Muckle (1953).
   Textos cotejados:
   · Tomás: edición Leonina en aquinas.cc y en la Bibliothek der Kirchenväter
     (BKV, Universidad de Friburgo).
   · Anselmo, Proslogion 2: transcripción latina (ed. Schmitt) en el sitio de
     la Universidad de Stanford sobre el argumento ontológico.
   · Eloísa: proyecto Epistolae (Universidad de Columbia), ed. Muckle.
   · Abelardo: cita secundaria (wist.info, ed. Boyer-McKeon); se indica.
   · Avicena, Averroes y Maimónides escribieron en árabe: se dan RESÚMENES en
     español de pasajes muy estudiados (l: "es"), sin presentarlos como citas.
   Las traducciones al español son versiones didácticas propias.
   ========================================================================== */

const SECCIONES = {
  estudio: { nombre: "Nace la universidad", color: "#b3261e", lema: "La fe que busca entender" },
  paris:   { nombre: "París, siglo XII", color: "#6b3fa0", lema: "Dudar para investigar" },
  tres:    { nombre: "Las tres culturas", color: "#2f6b3a", lema: "Bagdad, Córdoba y Toledo" },
  tomas:   { nombre: "Tomás de Aquino", color: "#1f4e9e", lema: "La gracia no destruye la naturaleza" },
  otono:   { nombre: "El otoño de la Edad Media", color: "#9a6a12", lema: "No multiplicar sin necesidad" }
};

const PARADAS = [
  /* ========================= NACE LA UNIVERSIDAD ========================= */
  {
    id: "universidad", seccion: "estudio", quien: "La Universidad", nombre: "Nace la universidad", orig: "universitas", l: "la", emoji: "🎓",
    fechas: "siglos XI – XIII", lema: "Leer, preguntar, disputar",
    bio: [
      "Hacia el año 1100, en ciudades como Bolonia, París y Oxford, maestros y estudiantes empiezan a organizarse en gremios. A ese gremio lo llaman «universitas»: la comunidad de todos los que enseñan y aprenden. Bolonia (tradicionalmente fundada en 1088) se especializa en derecho; París, en teología y artes; Oxford, en lógica y ciencias.",
      "Se estudiaba en latín, la lengua común de toda Europa, desde los 14 o 15 años. Primero las «artes liberales» (gramática, retórica, lógica, aritmética, geometría, música y astronomía) y luego derecho, medicina o teología. Había grados: bachiller, licenciado (licentia docendi, el permiso para enseñar) y maestro o doctor.",
      "El método se llamaba «escolástica» (de schola, escuela) y tenía tres pasos: la lectio (leer y comentar un texto con autoridad), la quaestio (plantear una pregunta) y la disputatio (debatir argumentos a favor y en contra en público). ¡Las universidades donde estudias hoy vienen de aquí!"
    ],
    ideas: [
      "Universitas: comunidad o gremio de maestros y estudiantes, con sus propias reglas y privilegios.",
      "Auctoritas: un texto con autoridad (la Biblia, Aristóteles, Agustín, Boecio) que se cita como apoyo, pero que se puede discutir.",
      "Quaestio y disputatio: cada tema se plantea como pregunta; se exponen las objeciones, la postura contraria, la respuesta y la refutación de cada objeción.",
      "Fe y razón: la gran pregunta de la escolástica es cómo se relacionan. Para Tomás, la razón natural sirve a la fe sin perder su propio valor."
    ],
    frases: [
      { o: "Videtur quod Deus non sit.", l: "la", es: "Parece que Dios no existe.", ref: "Tomás de Aquino, ST I, q. 2, a. 3, objeción 1", nota: "Así empieza el artículo más famoso de la Suma: con la objeción contraria a lo que el autor va a defender. ¡En la universidad medieval había que tomarse en serio al adversario!", autor: "Tomás de Aquino" },
      { o: "Praeterea, quod potest compleri per pauciora principia, non fit per plura.", l: "la", es: "Además, lo que puede explicarse con menos principios no se hace con más.", ref: "Tomás de Aquino, ST I, q. 2, a. 3, objeción 2", nota: "Una objeción que suena a la «navaja de Ockham»… pero escrita décadas antes, por Tomás, para luego responderla.", autor: "Tomás de Aquino" },
      { o: "Cum enim gratia non tollat naturam, sed perficiat, oportet quod naturalis ratio subserviat fidei", l: "la", es: "Puesto que la gracia no destruye la naturaleza, sino que la perfecciona, es necesario que la razón natural sirva a la fe.", ref: "Tomás de Aquino, ST I, q. 1, a. 8, ad 2", nota: "El lema de la escolástica tomista: la fe no anula la razón; la necesita.", autor: "Tomás de Aquino" }
    ],
    videos: [],
    curiosidad: "Las peleas entre estudiantes y vecinos eran frecuentes. En 1229, tras una riña en París, los estudiantes fueron atacados por la guardia y la universidad se declaró en huelga durante dos años. El papa Gregorio IX la terminó con la bula Parens scientiarum (1231), que reconoció la autonomía de la universidad.",
    reflexion: "En la universidad medieval, antes de defender tu idea tenías que exponer con honestidad las mejores objeciones contra ella. ¿Por qué crees que eso es útil? ¿Lo hacemos hoy en las discusiones en redes?",
    quiz: [
      { p: "¿Qué significaba «universitas» en la Edad Media?", o: ["Comunidad o gremio de maestros y estudiantes", "Universo", "Edificio grande", "Biblioteca"], r: 0, e: "La universidad nació como corporación de personas, no como un edificio." },
      { p: "¿En qué lengua se estudiaba en las universidades medievales?", o: ["En latín", "En francés", "En griego", "En árabe"], r: 0, e: "El latín era la lengua común del saber en toda Europa." },
      { p: "¿Cuáles eran los tres pasos del método escolástico?", o: ["Lectio, quaestio y disputatio", "Leer, copiar y memorizar", "Rezar, trabajar y dormir", "Ver, oír y callar"], r: 0, e: "Leer un texto, plantear una pregunta y debatirla públicamente." },
      { p: "¿Qué era la «licentia docendi»?", o: ["El permiso para enseñar", "Una multa", "Un libro prohibido", "Un título nobiliario"], r: 0, e: "De ahí viene nuestra palabra «licenciado»." },
      { p: "¿Cómo empieza el artículo de Tomás sobre si Dios existe?", o: ["Con la objeción contraria: «Parece que Dios no existe»", "Con una oración", "Con una cita de Platón", "Con la conclusión"], r: 0, e: "«Videtur quod Deus non sit»: primero se exponen las objeciones." }
    ]
  },
  {
    id: "anselmo", seccion: "estudio", quien: "Anselmo de Canterbury", nombre: "Anselmo y el argumento ontológico", orig: "quo nihil maius cogitari possit", l: "la", emoji: "💭",
    fechas: "1033 – 1109", lema: "La fe que busca entender",
    bio: [
      "Anselmo nació en Aosta, en los Alpes italianos. Se hizo monje en la abadía de Bec, en Normandía, donde fue abad. En 1093 fue nombrado arzobispo de Canterbury, en Inglaterra, y tuvo fuertes choques con los reyes por defender la independencia de la Iglesia.",
      "Lo llaman «padre de la escolástica». Quería entender con la razón lo que ya creía por la fe. Por eso el primer título de su libro Proslogion era «Fides quaerens intellectum»: la fe que busca entender.",
      "En el Proslogion propone un argumento famosísimo: Dios es «algo mayor que lo cual nada puede pensarse». Si existiera solo en la mente, podríamos pensar algo mayor: lo mismo, pero existiendo también en la realidad. Luego Dios existe en la mente y en la realidad. Un monje, Gaunilón, le respondió con una «isla perfecta», y siglos después Kant lo criticó. El debate sigue vivo."
    ],
    ideas: [
      "Fides quaerens intellectum: la fe busca comprender; no se opone a la razón.",
      "Argumento ontológico (nombre que le dio Kant): de la idea de un ser perfectísimo se concluye que existe.",
      "La objeción de Gaunilón: con ese razonamiento podría «probarse» que existe la isla más perfecta. Anselmo respondió que el argumento solo vale para el ser mayor que todo.",
      "Kant (siglo XVIII): la existencia no es una propiedad más que se añade a un concepto; pensar 100 monedas no las hace existir."
    ],
    frases: [
      { o: "Et quidem credimus te esse aliquid quo nihil maius cogitari possit.", l: "la", es: "Y, en efecto, creemos que tú eres algo mayor que lo cual nada puede pensarse.", ref: "Anselmo, Proslogion 2", nota: "La definición clave del argumento. Cotejada con la transcripción del Proslogion 2 de la Universidad de Stanford (que escribe «majus»; la edición Schmitt escribe «maius»).", autor: "Anselmo de Canterbury" },
      { o: "Existit ergo procul dubio aliquid quo maius cogitari non valet, et in intellectu et in re.", l: "la", es: "Existe, pues, sin duda alguna algo mayor que lo cual nada puede pensarse, tanto en el entendimiento como en la realidad.", ref: "Anselmo, Proslogion 2", nota: "La conclusión del argumento. «In re» significa «en la cosa», es decir, en la realidad.", autor: "Anselmo de Canterbury" },
      { o: "Neque enim quaero intelligere ut credam, sed credo ut intelligam.", l: "la", es: "No busco entender para creer, sino que creo para entender.", ref: "Anselmo, Proslogion 1", nota: "Frase muy citada, según la edición de F. S. Schmitt; no pudimos cotejarla en línea con la edición crítica, así que la damos como lectura estándar.", autor: "Anselmo de Canterbury" }
    ],
    videos: [{ id: "a_MmXpSo_Fc", titulo: "San Anselmo de Canterbury y el argumento ontológico bien explicado", canal: "POLIZONYNAUFRAGO", idioma: "Español" }],
    curiosidad: "Anselmo cuenta que la idea del argumento lo obsesionaba tanto que no lo dejaba comer ni dormir, y que incluso le distraía en la oración. Cuando por fin la encontró, la escribió en tablillas de cera… que se rompieron o se perdieron dos veces antes de pasarlas a pergamino, según su biógrafo Eadmero.",
    reflexion: "¿Te convence el argumento de Anselmo? Piensa en la «isla perfecta» de Gaunilón: ¿por qué no basta imaginar algo perfecto para que exista? ¿O sí hay algo especial en la idea de Dios?",
    quiz: [
      { p: "¿Qué significa «fides quaerens intellectum»?", o: ["La fe que busca entender", "La fe sin razón", "La razón sin fe", "El entendimiento que busca dinero"], r: 0, e: "Era el primer título del Proslogion." },
      { p: "¿Cómo define Anselmo a Dios en el Proslogion?", o: ["Algo mayor que lo cual nada puede pensarse", "El primer motor", "El creador del tiempo", "Una idea de la mente"], r: 0, e: "«aliquid quo nihil maius cogitari possit»." },
      { p: "¿Quién respondió a Anselmo con el ejemplo de la «isla perfecta»?", o: ["Gaunilón", "Tomás de Aquino", "Abelardo", "Ockham"], r: 0, e: "Un monje de Marmoutier escribió «En favor del insensato»." },
      { p: "¿Qué filósofo moderno criticó el argumento diciendo que la existencia no es una propiedad?", o: ["Kant", "Descartes", "Platón", "Averroes"], r: 0, e: "Pensar 100 monedas no hace que existan, dice Kant." },
      { p: "¿De qué ciudad fue arzobispo Anselmo?", o: ["Canterbury", "París", "Roma", "Toledo"], r: 0, e: "Fue arzobispo de Canterbury desde 1093." }
    ]
  },

  /* ============================ PARÍS, SIGLO XII ============================ */
  {
    id: "abelardo", seccion: "paris", quien: "Pedro Abelardo", nombre: "Abelardo: sí y no", orig: "Sic et non", l: "la", emoji: "⚔️",
    fechas: "1079 – 1142", lema: "Dudando llegamos a investigar",
    bio: [
      "Pedro Abelardo nació en Le Pallet, en Bretaña. Era el hijo mayor de un caballero, pero renunció a la herencia para dedicarse a la lógica. Llegó a París y derrotó en debates públicos a sus propios maestros. Sus clases se llenaban: era la estrella de la ciudad.",
      "En su libro Sic et non («Sí y no») reunió frases de la Biblia y de los Padres de la Iglesia que parecían contradecirse sobre 158 cuestiones. No quería burlarse de ellos, sino enseñar a pensar: las contradicciones obligan a distinguir, a buscar el sentido de cada palabra y a investigar.",
      "Participó en la gran «querella de los universales»: ¿existen «el ser humano» o «el caballo» en general, o solo existen individuos concretos? Abelardo pensaba que los universales son palabras con significado, no cosas. Su vida fue muy dura: dos concilios condenaron libros suyos (1121 y 1141), impulsados por el poderoso Bernardo de Claraval."
    ],
    ideas: [
      "La duda como método: preguntar con constancia es la «primera llave de la sabiduría».",
      "Sic et non: poner autoridades enfrentadas para que el estudiante aprenda a resolverlas con distinciones.",
      "Universales: ni puras cosas (realismo extremo) ni puros sonidos (nominalismo extremo). Son palabras que significan algo común a muchos individuos.",
      "Ética de la intención: en Conócete a ti mismo (Scito te ipsum) sostiene que lo que hace bueno o malo un acto es sobre todo la intención con que se hace."
    ],
    frases: [
      { o: "Prima sapientiae clavis definitur, assidua scilicet seu frequens interrogatio", l: "la", es: "La primera llave de la sabiduría es la pregunta constante y frecuente.", ref: "Abelardo, Sic et non, prólogo", nota: "Cotejada en una cita secundaria (wist.info) de la edición de Boyer y McKeon; no la cotejamos directamente con el manuscrito ni con la edición crítica.", autor: "Pedro Abelardo" },
      { o: "Dubitando enim ad inquisitionem venimus; inquirendo veritatem percipimus.", l: "la", es: "Dudando, en efecto, llegamos a investigar; investigando, percibimos la verdad.", ref: "Abelardo, Sic et non, prólogo", nota: "Quizá la frase más moderna de la Edad Media. Misma fuente que la anterior.", autor: "Pedro Abelardo" }
    ],
    videos: [],
    curiosidad: "Abelardo escribió una autobiografía con un título que lo dice todo: Historia calamitatum, «Historia de mis desgracias». Se considera, junto con las Confesiones de Agustín, una de las primeras autobiografías de Occidente.",
    reflexion: "Abelardo dice que dudar nos lleva a investigar. ¿Hay alguna idea que te enseñaron y que ahora te gustaría investigar mejor porque te produce dudas? ¿Cómo lo harías?",
    quiz: [
      { p: "¿Qué hace Abelardo en el libro Sic et non?", o: ["Reúne textos de autoridades que parecen contradecirse", "Narra su vida", "Escribe poemas de amor", "Explica la Biblia palabra por palabra"], r: 0, e: "158 cuestiones con autoridades enfrentadas, para aprender a resolverlas." },
      { p: "Según Abelardo, ¿cuál es «la primera llave de la sabiduría»?", o: ["La pregunta constante", "La obediencia", "El silencio", "La memoria"], r: 0, e: "«assidua scilicet seu frequens interrogatio»." },
      { p: "¿Qué es la «querella de los universales»?", o: ["El debate sobre si existen las ideas generales o solo los individuos", "Una guerra entre universidades", "Una pelea por el Universo", "Un juicio contra Abelardo"], r: 0, e: "¿Existe «el caballo» en general o solo este y aquel caballo?" },
      { p: "¿Quién impulsó la condena de Abelardo en 1141?", o: ["Bernardo de Claraval", "Tomás de Aquino", "Anselmo", "Ockham"], r: 0, e: "Bernardo desconfiaba de su uso de la dialéctica en teología." },
      { p: "¿Cómo se llama la autobiografía de Abelardo?", o: ["Historia de mis desgracias", "Confesiones", "Sic et non", "Proslogion"], r: 0, e: "Historia calamitatum." }
    ]
  },
  {
    id: "eloisa", seccion: "paris", quien: "Eloísa", nombre: "Eloísa, la más sabia de Francia", orig: "Heloisa", l: "la", emoji: "✒️",
    fechas: "c. 1100 – 1164", lema: "No busqué en ti nada sino a ti",
    bio: [
      "Eloísa vivía en París con su tío Fulberto, canónigo de Notre-Dame. Era famosa en toda Francia por su sabiduría en latín y en literatura clásica: algo excepcional para una mujer de su tiempo, que no podía entrar a la universidad.",
      "Abelardo fue contratado como su maestro y se enamoraron. Tuvieron un hijo, al que llamaron Astrolabio (¡como el instrumento astronómico!). Se casaron en secreto, contra la opinión de Eloísa, que argumentaba con Cicerón y otros filósofos que el matrimonio distraía de la filosofía. La familia de Eloísa se vengó atacando brutalmente a Abelardo.",
      "Los dos entraron en la vida religiosa. Eloísa llegó a ser abadesa del Paráclito, una comunidad fundada por Abelardo, que gobernó con enorme inteligencia. Años después se escribieron cartas que se cuentan entre las más famosas de la literatura: en ellas Eloísa piensa sobre el amor, la intención, la sinceridad y la vida de las mujeres en comunidad."
    ],
    ideas: [
      "Una intelectual medieval: Pedro el Venerable, abad de Cluny, elogió su sabiduría en una carta.",
      "Amor desinteresado: Eloísa dice que amó a Abelardo por él mismo, no por lo que podía darle.",
      "Ética de la intención: igual que Abelardo, sostiene que lo que cuenta moralmente es la intención, no solo el acto exterior.",
      "Gobierno de mujeres: como abadesa, pidió a Abelardo una regla de vida adaptada a las mujeres, en lugar de copiar la de los monjes."
    ],
    frases: [
      { o: "Nihil umquam, Deus scit, in te nisi te requisivi, te pure non tua concupiscens.", l: "la", es: "Nunca busqué en ti, Dios lo sabe, nada sino a ti: te deseaba a ti, puramente, no tus cosas.", ref: "Eloísa, Carta 2 (ep. 1 en la edición de Muckle)", nota: "Cotejada con el texto latino del proyecto Epistolae (Universidad de Columbia), ed. J. T. Muckle.", autor: "Eloísa" },
      { o: "relinquisti carmina quae prae nimia suavitate tam dictaminis quam cantus saepius frequentata", l: "la", es: "Dejaste canciones que, por la gran dulzura tanto de la letra como de la música, se repetían a menudo…", ref: "Eloísa, Carta 2 (ed. Muckle)", nota: "Eloísa recuerda que Abelardo componía canciones de amor que todo París cantaba y que mantenían «su nombre en boca de todos».", autor: "Eloísa" }
    ],
    videos: [],
    curiosidad: "Los restos de Eloísa y Abelardo descansan juntos en el cementerio de Père-Lachaise, en París, desde 1817. Todavía hoy muchas parejas dejan cartas y flores en su tumba.",
    reflexion: "Eloísa era una de las personas más sabias de su época, pero no podía estudiar en la universidad por ser mujer. ¿Qué barreras siguen existiendo hoy para que algunas personas puedan estudiar? ¿Qué harías para derribarlas?",
    quiz: [
      { p: "¿Por qué era famosa Eloísa en París?", o: ["Por su sabiduría en latín y literatura clásica", "Por ser reina", "Por sus pinturas", "Por ganar torneos"], r: 0, e: "Su cultura era excepcional para cualquier persona de su tiempo." },
      { p: "¿Cómo se llamaba el hijo de Eloísa y Abelardo?", o: ["Astrolabio", "Tomás", "Bernardo", "Pedro"], r: 0, e: "Un nombre tomado de un instrumento astronómico." },
      { p: "¿Qué cargo tuvo Eloísa en el Paráclito?", o: ["Abadesa", "Profesora universitaria", "Reina", "Jueza"], r: 0, e: "Gobernó la comunidad con gran inteligencia." },
      { p: "¿Qué dice Eloísa que buscaba en Abelardo?", o: ["Nada sino a él mismo", "Su dinero", "Su fama", "Su biblioteca"], r: 0, e: "«nihil … in te nisi te requisivi»." },
      { p: "¿Qué argumento dio Eloísa contra el matrimonio con Abelardo?", o: ["Que distraía de la filosofía, citando a autores clásicos", "Que él era pobre", "Que no lo amaba", "Que la ley lo prohibía"], r: 0, e: "Lo cuenta el propio Abelardo en la Historia de mis desgracias." }
    ]
  },

  /* ============================ LAS TRES CULTURAS ============================ */
  {
    id: "avicena", seccion: "tres", quien: "Avicena (Ibn Sina)", nombre: "Avicena y el hombre volante", orig: "ابن سينا", l: "ar", emoji: "🧞",
    fechas: "980 – 1037", lema: "Sé que existo aunque no sienta nada",
    bio: [
      "Abu Ali al-Husayn ibn Sina, al que los europeos llamaron Avicena, nació cerca de Bujará (en el actual Uzbekistán). Era un niño prodigio: según su autobiografía, a los diez años sabía el Corán de memoria y a los dieciocho dominaba casi todas las ciencias de su tiempo.",
      "Cuenta que leyó la Metafísica de Aristóteles cuarenta veces sin entenderla, hasta que encontró en un mercado un pequeño comentario de al-Farabi que se la aclaró. Fue médico de príncipes y visires, y escribió el Canon de medicina, que se usó como libro de texto en las universidades europeas durante siglos.",
      "En filosofía distinguió entre la esencia de algo (qué es) y su existencia (que es). Y propuso un experimento mental famoso: el «hombre volante», una persona creada de golpe, flotando en el aire, sin ver ni tocar nada. ¿Sabría que existe? Avicena responde que sí: sabría que es, aunque no supiera nada de su cuerpo."
    ],
    ideas: [
      "Esencia y existencia: saber qué es un triángulo no me dice si existe alguno. Solo en Dios esencia y existencia coinciden.",
      "El hombre volante: el alma tiene conciencia de sí misma sin pasar por los sentidos. Recuerda al «si me engaño, existo» de Agustín y anticipa a Descartes.",
      "Medicina y filosofía: para Avicena, el saber es uno; el médico también es filósofo.",
      "Puente con Europa: sus obras se tradujeron al latín en Toledo en el siglo XII e influyeron en Tomás de Aquino y Duns Escoto."
    ],
    frases: [
      { o: "ابن سينا", t: "Ibn Sīnā", l: "es", es: "Imagina a un ser humano creado de golpe, perfecto, con los ojos tapados, flotando en el aire, sin que sus miembros se toquen. Aun así afirmaría que existe, sin afirmar nada de su cuerpo.", ref: "Avicena, Libro del alma (al-Shifāʾ, De anima) I 1 (resumen, no cita literal)", nota: "Avicena escribió en árabe. Damos un resumen fiel del experimento del «hombre volante», muy estudiado, y no una cita entre comillas." },
      { o: "ابن سينا", t: "Ibn Sīnā", l: "es", es: "Leí la Metafísica de Aristóteles cuarenta veces, hasta saberla de memoria, sin entender su intención; hasta que un pequeño libro de al-Farabi, comprado en un mercado, me abrió su sentido.", ref: "Avicena, Autobiografía (resumen)", nota: "Lo cuenta en su autobiografía, completada por su discípulo al-Juzjani. Resumen fiel, no cita literal." }
    ],
    videos: [],
    curiosidad: "El Canon de medicina de Avicena se imprimió en Europa decenas de veces y se estudió en universidades como Montpellier hasta el siglo XVII. Avicena es, probablemente, uno de los autores más leídos de la historia de la medicina.",
    reflexion: "Avicena imagina a alguien que flota sin sentir nada y aun así sabe que existe. ¿Crees que podrías saber quién eres sin tu cuerpo, tus sentidos o tus recuerdos? ¿Qué te queda?",
    quiz: [
      { p: "¿Qué experimento mental propuso Avicena?", o: ["El hombre volante", "La caverna", "El genio maligno", "El barco de Teseo"], r: 0, e: "Un ser humano flotando sin sentir nada sabría igualmente que existe." },
      { p: "¿Qué distinción hizo famosa Avicena?", o: ["Entre esencia (qué es) y existencia (que es)", "Entre cuerpo y sombra", "Entre ricos y pobres", "Entre día y noche"], r: 0, e: "Saber qué es algo no garantiza que exista." },
      { p: "¿Qué libro de Avicena se usó en las universidades europeas durante siglos?", o: ["El Canon de medicina", "La Suma teológica", "La Guía de perplejos", "El Proslogion"], r: 0, e: "Fue un libro de texto de medicina hasta el siglo XVII." },
      { p: "¿Quién le ayudó a entender la Metafísica de Aristóteles?", o: ["Un libro de al-Farabi", "Averroes", "Tomás de Aquino", "Un ángel"], r: 0, e: "La había leído cuarenta veces sin entenderla." },
      { p: "¿En qué lengua escribió Avicena sus grandes obras?", o: ["En árabe (y algunas en persa)", "En latín", "En griego", "En hebreo"], r: 0, e: "El árabe era la lengua científica del mundo islámico." }
    ]
  },
  {
    id: "averroes", seccion: "tres", quien: "Averroes (Ibn Rushd)", nombre: "Averroes, el Comentador", orig: "ابن رشد", l: "ar", emoji: "⚖️",
    fechas: "1126 – 1198", lema: "La verdad no contradice a la verdad",
    bio: [
      "Abu-l-Walid ibn Rushd, Averroes para los latinos, nació en Córdoba, en al-Ándalus, en una familia de juristas. Fue cadí (juez) de Sevilla y de Córdoba, médico del califa y filósofo. ¡Un juez filósofo!",
      "El califa almohade le encargó explicar a Aristóteles, que se consideraba difícil. Averroes escribió comentarios de casi todas sus obras: unos breves, otros medianos y otros enormes. Por eso en la Europa latina lo llamaron simplemente «el Comentador», igual que a Aristóteles lo llamaban «el Filósofo».",
      "En su Tratado decisivo defendió que la religión manda estudiar filosofía y que la verdad demostrada no puede contradecir la verdad revelada. Al final de su vida cayó en desgracia: fue desterrado a Lucena (1195) y se quemaron algunos de sus libros. Murió en Marrakech en 1198. En París, sus lectores latinos (los «averroístas») causaron grandes polémicas."
    ],
    ideas: [
      "Armonía entre religión y filosofía: si las dos son verdaderas, no pueden contradecirse. Cuando parecen hacerlo, hay que interpretar el texto (taʾwīl).",
      "El Comentador: sus comentarios fueron la puerta de entrada de Aristóteles en las universidades europeas.",
      "Mujeres y sociedad: comentando la República de Platón, sostuvo que las mujeres pueden tener las mismas capacidades que los hombres, incluso para la filosofía y el gobierno, y que su sociedad se empobrecía al no aprovecharlas.",
      "¿Doble verdad?: se le atribuyó la idea de que algo puede ser verdad en filosofía y falso en religión, pero él no la defendió."
    ],
    frases: [
      { o: "ابن رشد", t: "Ibn Rushd", l: "es", es: "Puesto que la religión es verdadera y llama al estudio que conduce a la verdad, sabemos que la demostración no lleva a contradecirla: la verdad no se opone a la verdad, sino que concuerda con ella y da testimonio a su favor.", ref: "Averroes, Tratado decisivo (Faṣl al-maqāl) (resumen)", nota: "Escrito en árabe hacia 1179-1180. Damos un resumen fiel del pasaje más famoso, no una cita literal." },
      { o: "ابن رشد", t: "Ibn Rushd", l: "es", es: "En nuestras sociedades no se conocen las capacidades de las mujeres, porque solo se las toma para tener hijos y criarlos; por eso viven como plantas, son una carga para los hombres, y esa es una de las causas de la pobreza de las ciudades.", ref: "Averroes, Exposición de la República de Platón (resumen)", nota: "Pasaje muy estudiado (ediciones de E. I. J. Rosenthal y de M. Cruz Hernández). Es una crítica a su propia sociedad, aunque la comparación con las plantas hoy se discute. Resumen, no cita literal." }
    ],
    videos: [{ id: "9rqUx_UwrpM", titulo: "Averroes, el «comentador»", canal: "SER Podcast", idioma: "Español" }],
    curiosidad: "En el fresco «La escuela de Atenas» de Rafael (1509-1511), entre Platón, Aristóteles, Pitágoras y Euclides, aparece un hombre con turbante que la tradición identifica con Averroes. Y Dante lo puso en el Limbo, junto a los grandes sabios antiguos, como «el que hizo el gran comentario».",
    reflexion: "Averroes era juez y filósofo. ¿Crees que un juez necesita filosofía? ¿Para qué? Piensa en cómo decide un juez cuando la ley parece decir dos cosas distintas.",
    quiz: [
      { p: "¿Por qué los europeos llamaban a Averroes «el Comentador»?", o: ["Porque comentó casi todas las obras de Aristóteles", "Porque narraba partidos", "Porque hablaba mucho", "Porque escribía en los márgenes de la Biblia"], r: 0, e: "Sus comentarios abrieron Aristóteles a las universidades." },
      { p: "¿Qué oficio tuvo Averroes, además de filósofo y médico?", o: ["Cadí (juez)", "Soldado", "Comerciante", "Arquitecto"], r: 0, e: "Fue juez en Sevilla y en Córdoba." },
      { p: "¿Qué defiende el Tratado decisivo?", o: ["Que la verdad no contradice a la verdad: filosofía y religión concuerdan", "Que la filosofía está prohibida", "Que la religión es falsa", "Que hay dos verdades opuestas"], r: 0, e: "Cuando parecen chocar, hay que interpretar." },
      { p: "¿En qué ciudad nació Averroes?", o: ["Córdoba", "Bagdad", "El Cairo", "Toledo"], r: 0, e: "Córdoba, capital cultural de al-Ándalus." },
      { p: "¿Qué dijo Averroes sobre las mujeres al comentar a Platón?", o: ["Que tienen capacidades que su sociedad desaprovechaba", "Que no podían pensar", "Que debían gobernar solas", "Nada"], r: 0, e: "Criticó que solo se las dedicara a criar, lo que empobrecía a las ciudades." }
    ]
  },
  {
    id: "maimonides", seccion: "tres", quien: "Maimónides", nombre: "Maimónides y los perplejos", orig: "מורה נבוכים", l: "he", emoji: "🧭",
    fechas: "1138 – 1204", lema: "Una guía para los que dudan",
    bio: [
      "Moshé ben Maimón, Maimónides, nació en Córdoba, en una familia judía de sabios. Cuando tenía unos diez años, los almohades conquistaron la ciudad y obligaron a judíos y cristianos a convertirse o marcharse. Su familia vagó por al-Ándalus y el norte de África, vivió en Fez y terminó en Egipto.",
      "En Fustat (El Cairo) fue médico de la corte del sultán Saladino y líder de la comunidad judía. Escribió un gran código de la ley judía en hebreo, la Mishné Torá, y su obra filosófica principal en árabe (escrito con letras hebreas): la Guía de perplejos (hacia 1190).",
      "La Guía está escrita para personas «perplejas»: creyentes que han estudiado filosofía y sienten que la razón y la Biblia se contradicen. Maimónides les enseña a leer los textos con cuidado: cuando la Torá habla de Dios con «manos» o «ira», usa el lenguaje de los seres humanos para que todos la entiendan."
    ],
    ideas: [
      "Guía de perplejos: un libro para quienes dudan entre la fe y la razón; no para eliminar la duda, sino para orientarla.",
      "La Torá habla el lenguaje de los hombres: muchas expresiones sobre Dios son metáforas que hay que interpretar.",
      "Teología negativa: de Dios sabemos mejor lo que no es que lo que es; cada negación nos acerca a él.",
      "Influencia cristiana: Tomás de Aquino lo cita con respeto como «Rabbi Moyses»."
    ],
    frases: [
      { o: "מורה נבוכים", t: "Moré nebujim", l: "es", es: "Este libro no está escrito para el pueblo en general ni para principiantes, sino para quien es religioso y ha estudiado filosofía, y está perplejo porque el sentido literal de la Ley parece chocar con la razón.", ref: "Maimónides, Guía de perplejos, introducción (resumen)", nota: "La Guía se escribió en judeoárabe (árabe con letras hebreas). Damos un resumen fiel, no una cita literal. «Moré nebujim» es su título hebreo." },
      { o: "מורה נבוכים", t: "Moré nebujim", l: "es", es: "La Torá habla según el lenguaje de los seres humanos: por eso atribuye a Dios rasgos corporales, para que todos puedan pensar que existe.", ref: "Maimónides, Guía de perplejos I 26 (resumen)", nota: "Maimónides retoma un principio de los sabios del Talmud. Resumen fiel, no cita literal." }
    ],
    videos: [],
    curiosidad: "En el mundo judío se dice: «De Moisés a Moisés no hubo otro como Moisés», comparando a Maimónides con el Moisés de la Biblia. En Córdoba hay hoy una plaza y una estatua dedicadas a él, en la judería, muy cerca de la sinagoga medieval.",
    reflexion: "Maimónides escribió para los «perplejos», personas que dudaban entre lo que creían y lo que aprendían. ¿Alguna vez te has sentido perplejo entre lo que te enseñaron en casa y lo que aprendiste en el colegio? ¿Cómo lo resolviste?",
    quiz: [
      { p: "¿Para quién escribió Maimónides la Guía de perplejos?", o: ["Para creyentes que estudiaron filosofía y sentían contradicciones", "Para niños pequeños", "Para soldados", "Para comerciantes"], r: 0, e: "Para los que estaban «perplejos» entre la razón y el sentido literal de la Ley." },
      { p: "¿Por qué la familia de Maimónides salió de Córdoba?", o: ["Por la persecución de los almohades", "Por una inundación", "Por buscar trabajo", "Por una guerra con Francia"], r: 0, e: "Los almohades obligaron a convertirse o marcharse." },
      { p: "¿Qué significa que «la Torá habla el lenguaje de los hombres»?", o: ["Que usa metáforas humanas para hablar de Dios", "Que fue escrita por hombres sin inspiración", "Que solo la entienden los hombres", "Que está en lengua vulgar"], r: 0, e: "Cuando habla de la «mano» de Dios, es una metáfora." },
      { p: "¿Dónde vivió Maimónides sus últimos años?", o: ["En Fustat (El Cairo)", "En París", "En Roma", "En Toledo"], r: 0, e: "Fue médico de la corte de Saladino." },
      { p: "¿Cómo lo llamaba Tomás de Aquino?", o: ["Rabbi Moyses", "El Comentador", "El Filósofo", "El Doctor Angélico"], r: 0, e: "Tomás lo cita con respeto en varias obras." }
    ]
  },
  {
    id: "toledo", seccion: "tres", quien: "Gerardo de Cremona", nombre: "Toledo, la ciudad de los traductores", orig: "translatio studii", l: "la", emoji: "📜",
    fechas: "siglos XII – XIII", lema: "Del árabe al latín",
    bio: [
      "Cuando Alfonso VI conquistó Toledo en 1085, la ciudad conservaba bibliotecas con libros árabes de filosofía, medicina, matemáticas y astronomía. Allí convivían cristianos, musulmanes, judíos y mozárabes (cristianos que hablaban árabe).",
      "Con el apoyo del arzobispo Raimundo (1125-1152), sabios de toda Europa llegaron a Toledo para traducir. Muchas veces trabajaban en equipo: un sabio judío o mozárabe pasaba el texto árabe a la lengua romance en voz alta, y un clérigo lo ponía por escrito en latín. Así trabajaron Avendaut (Ibn Daud) y Domingo Gundisalvo.",
      "Gerardo de Cremona, un italiano que aprendió árabe en Toledo, tradujo más de setenta obras, entre ellas el Almagesto de Ptolomeo y el Canon de Avicena. En el siglo XIII, el rey Alfonso X el Sabio impulsó traducciones al castellano. Gracias a esta cadena (griego, siríaco, árabe, latín), Aristóteles volvió a Europa."
    ],
    ideas: [
      "La cadena de la traducción: textos griegos traducidos al siríaco y al árabe en Bagdad (siglos VIII-X), comentados en al-Ándalus y traducidos al latín en Toledo.",
      "Trabajo en equipo entre culturas: judíos, mozárabes, musulmanes conversos y cristianos colaboraron en las traducciones.",
      "Sin Toledo no hay escolástica: los grandes textos de Aristóteles, Avicena y Averroes llegaron a París y Oxford en gran parte por esta vía (también por Sicilia y Bizancio).",
      "Palabras que viajaron: álgebra, algoritmo, cifra, cero, alquimia… vienen del árabe a través de estas traducciones."
    ],
    frases: [
      { o: "translatio studii", l: "es", es: "Yo pronunciaba cada palabra en lengua romance, y el arcediano Domingo la convertía al latín.", ref: "Avendaut, prólogo a la traducción latina del Libro del alma de Avicena (resumen)", nota: "Así describe Avendaut (Ibn Daud) su trabajo con Domingo Gundisalvo. Damos un resumen en español; no cotejamos el texto latino del prólogo." },
      { o: "Averroìs, che 'l gran comento feo", l: "es", es: "Dante coloca a Averroes en el Limbo, entre los sabios antiguos, como «el que hizo el gran comentario».", ref: "Dante, Infierno IV 144", nota: "El verso es muy conocido, pero aquí no pudimos cotejarlo con la edición crítica de Petrocchi; por eso lo damos como dato y no como cita del códice." }
    ],
    videos: [],
    curiosidad: "Muchas palabras del español que usas en matemáticas llegaron por esta ruta: «algoritmo» viene del nombre del matemático persa al-Juarismi, y «álgebra», del título de su libro (al-ŷabr). Los números que usas (1, 2, 3…) se llaman «arábigos», aunque nacieron en la India.",
    reflexion: "En Toledo, personas de tres religiones trabajaron juntas para traducir libros. ¿Qué crees que se necesita para colaborar con alguien que piensa muy distinto de ti? ¿Has vivido algo así en tu colegio?",
    quiz: [
      { p: "¿Quién conquistó Toledo en 1085?", o: ["Alfonso VI", "Carlomagno", "Saladino", "Alfonso X"], r: 0, e: "Desde entonces Toledo fue un centro de traducción." },
      { p: "¿Cómo trabajaban a menudo los traductores de Toledo?", o: ["En equipo: uno pasaba el árabe a romance y otro lo escribía en latín", "Solos y en silencio", "Con diccionarios impresos", "Copiando sin entender"], r: 0, e: "Así trabajaron Avendaut y Domingo Gundisalvo." },
      { p: "¿Qué tradujo Gerardo de Cremona?", o: ["Más de setenta obras, como el Almagesto y el Canon de Avicena", "Solo la Biblia", "Novelas de caballería", "Leyes del rey"], r: 0, e: "Fue uno de los traductores más productivos de la Edad Media." },
      { p: "¿Cuál es el orden de la «cadena» de Aristóteles hasta Europa?", o: ["Griego → siríaco/árabe → latín", "Latín → griego → árabe", "Árabe → griego → latín", "Hebreo → latín → griego"], r: 0, e: "Pasó por Bagdad, al-Ándalus y Toledo." },
      { p: "¿De dónde viene la palabra «algoritmo»?", o: ["Del nombre del matemático al-Juarismi", "Del latín «algo»", "Del griego «arithmos»", "De un rey de Toledo"], r: 0, e: "Al-Juarismi trabajó en Bagdad en el siglo IX." }
    ]
  },

  /* ============================ TOMÁS DE AQUINO ============================ */
  {
    id: "tomas", seccion: "tomas", quien: "Tomás de Aquino", nombre: "Tomás, el buey mudo", orig: "Doctor Angelicus", l: "la", emoji: "🐂",
    fechas: "1225 – 1274", lema: "Fe y razón, cada una en su lugar",
    bio: [
      "Tomás nació en el castillo de Roccasecca, cerca de Aquino (Italia), en una familia noble. Su familia quería que fuera abad de un monasterio rico, pero él se hizo fraile dominico, una orden nueva de predicadores pobres. Sus hermanos lo secuestraron y lo encerraron en el castillo familiar durante más de un año para hacerlo desistir. No lo lograron.",
      "Estudió en París y en Colonia con Alberto Magno. Era callado y corpulento, y sus compañeros lo apodaron «el buey mudo». Según la tradición, Alberto les dijo: «Este buey mugirá tan fuerte que se oirá en todo el mundo».",
      "Fue maestro en la Universidad de París y escribió obras gigantescas, como la Suma teológica, con más de 500 cuestiones y unos 2600 artículos. Unió la fe cristiana con la filosofía de Aristóteles. En diciembre de 1273 dejó de escribir: dijo que todo lo que había escrito le parecía «paja» comparado con lo que había visto. Murió en 1274."
    ],
    ideas: [
      "Fe y razón: son dos caminos distintos que no se contradicen. La razón puede demostrar algunas cosas (que Dios existe); otras solo se conocen por la fe (la Trinidad).",
      "Aristóteles cristianizado: Tomás usa conceptos aristotélicos (acto y potencia, materia y forma, causas) para pensar la fe.",
      "La gracia perfecciona la naturaleza: la fe no destruye lo humano, lo lleva a plenitud.",
      "Método: cada artículo de la Suma tiene objeciones, un «en cambio» (sed contra), una respuesta («respondo») y la refutación de cada objeción."
    ],
    frases: [
      { o: "Cum enim gratia non tollat naturam, sed perficiat, oportet quod naturalis ratio subserviat fidei", l: "la", es: "Puesto que la gracia no destruye la naturaleza, sino que la perfecciona, la razón natural debe servir a la fe.", ref: "Tomás de Aquino, ST I, q. 1, a. 8, ad 2", nota: "Cotejado con la edición Leonina en aquinas.cc. Es el principio que guía toda la obra de Tomás.", autor: "Tomás de Aquino" },
      { o: "Respondeo dicendum quod Deum esse quinque viis probari potest.", l: "la", es: "Respondo diciendo que la existencia de Dios puede probarse por cinco vías.", ref: "Tomás de Aquino, ST I, q. 2, a. 3", nota: "«Respondeo dicendum» («respondo diciendo») es la fórmula con que Tomás empieza siempre su respuesta.", autor: "Tomás de Aquino" }
    ],
    videos: [],
    curiosidad: "La Suma teológica quedó sin terminar. Después de su experiencia de diciembre de 1273, Tomás no quiso escribir más, y sus discípulos completaron la última parte (el «Suplemento») con textos de sus obras anteriores.",
    reflexion: "Tomás tenía apodo de «buey mudo» porque era callado, pero resultó ser uno de los pensadores más importantes de la historia. ¿Alguna vez juzgaste mal a alguien por ser callado o diferente? ¿Qué aprendiste?",
    quiz: [
      { p: "¿Qué apodo le pusieron sus compañeros a Tomás?", o: ["El buey mudo", "El león de París", "El ángel caído", "El gigante"], r: 0, e: "Era callado y corpulento. Alberto Magno dijo que ese buey mugiría muy fuerte." },
      { p: "¿Qué hizo su familia cuando se hizo dominico?", o: ["Lo encerraron en el castillo más de un año", "Le hicieron una fiesta", "Lo enviaron a Roma", "Lo desheredaron sin más"], r: 0, e: "No consiguieron que cambiara de idea." },
      { p: "¿Qué filósofo antiguo usó Tomás para pensar la fe cristiana?", o: ["Aristóteles", "Epicuro", "Diógenes", "Pirrón"], r: 0, e: "Lo llamaba simplemente «el Filósofo»." },
      { p: "¿Qué partes tiene un artículo de la Suma teológica?", o: ["Objeciones, sed contra, respondeo y respuestas a las objeciones", "Introducción, cuento y moraleja", "Pregunta y respuesta sin más", "Poema y comentario"], r: 0, e: "Es el método de la disputatio universitaria." },
      { p: "¿Qué dijo Tomás de sus escritos al final de su vida?", o: ["Que le parecían paja comparados con lo que había visto", "Que eran perfectos", "Que había que quemarlos", "Que eran de Aristóteles"], r: 0, e: "Fue en diciembre de 1273; dejó de escribir." }
    ]
  },
  {
    id: "cincovias", seccion: "tomas", quien: "Tomás de Aquino", nombre: "Las cinco vías", orig: "quinque viae", l: "la", emoji: "🛣️",
    fechas: "ST I, q. 2, a. 3 (c. 1266-1268)", lema: "Del mundo hacia su causa",
    bio: [
      "Anselmo intentó probar a Dios desde la idea de Dios. Tomás no está de acuerdo: para él, el camino debe empezar por lo que vemos en el mundo, como enseñaba Aristóteles. Por eso propone cinco «vías» (caminos) que parten de la experiencia.",
      "Primera: todo lo que se mueve es movido por otro; no se puede seguir al infinito; hay un primer motor. Segunda: lo mismo con las causas eficientes; hay una primera causa. Tercera: las cosas pueden existir o no (son contingentes); debe haber algo necesario. Cuarta: hay grados de bondad y verdad; debe haber un máximo. Quinta: las cosas sin inteligencia actúan hacia un fin; alguien inteligente las ordena.",
      "Antes de responder, Tomás expone dos objeciones fuertes: el mal en el mundo (si Dios fuera infinitamente bueno, no habría mal) y que la naturaleza parece explicarse sola. Las cinco vías han sido criticadas (Hume, Kant, la ciencia moderna) y defendidas durante siglos: siguen siendo un tema central de la filosofía de la religión."
    ],
    ideas: [
      "A posteriori: las vías parten de efectos que vemos (movimiento, causas, contingencia, grados, orden) para llegar a su causa.",
      "Imposibilidad de una serie infinita: si no hubiera un primero, no habría tampoco ni intermedios ni últimos.",
      "La «vía» no es la fe: Tomás cree que la razón llega a que Dios existe, pero no a todo lo que la fe dice de él.",
      "Críticas: Kant dirá que la razón no puede ir más allá de la experiencia posible; Darwin ofrecerá otra explicación del orden de los seres vivos (quinta vía)."
    ],
    frases: [
      { o: "Prima autem et manifestior via est, quae sumitur ex parte motus.", l: "la", es: "La primera y más clara vía es la que se toma del movimiento.", ref: "Tomás de Aquino, ST I, q. 2, a. 3", nota: "«Movimiento» (motus) en sentido aristotélico: cualquier cambio, el paso de la potencia al acto.", autor: "Tomás de Aquino" },
      { o: "et hoc omnes intelligunt Deum.", l: "la", es: "Y a esto todos lo llaman Dios.", ref: "Tomás de Aquino, ST I, q. 2, a. 3 (final de la primera vía)", nota: "Cada vía termina con una fórmula parecida: llegamos a un primer motor, «y a esto todos lo entienden como Dios».", autor: "Tomás de Aquino" }
    ],
    videos: [{ id: "Rnq0r4YhGQ0", titulo: "Las 5 vías de Tomás de Aquino, explicación fácil", canal: "Explainerstv", idioma: "Español" }],
    curiosidad: "Tomás escribió que la existencia de Dios no es evidente para nosotros (contra Anselmo) y que por eso necesitamos argumentos. Pero también dijo que la mayoría de las personas llega a Dios por la fe, porque no todos tienen tiempo ni preparación para la filosofía. ¡Muy realista!",
    reflexion: "La quinta vía dice que las cosas sin inteligencia actúan hacia un fin, como una flecha lanzada por un arquero. ¿Te convence? ¿Cómo respondería alguien que conoce la teoría de la evolución?",
    quiz: [
      { p: "¿De dónde parten las cinco vías de Tomás?", o: ["De lo que observamos en el mundo", "De la idea de Dios", "De la Biblia", "De un sueño"], r: 0, e: "Son argumentos a posteriori, desde los efectos." },
      { p: "¿Cuál es la «primera y más clara vía»?", o: ["La del movimiento", "La de los grados de perfección", "La del orden", "La de la contingencia"], r: 0, e: "«Prima autem et manifestior via est, quae sumitur ex parte motus»." },
      { p: "¿Qué objeción plantea Tomás antes de las vías?", o: ["El mal en el mundo", "Que Dios es aburrido", "Que nadie cree", "Que Aristóteles era pagano"], r: 0, e: "Si Dios fuera infinitamente bueno, parece que no habría mal." },
      { p: "¿Qué dice la tercera vía?", o: ["Si todo puede no existir, debe haber algo necesario", "Todo se mueve", "Hay grados de bondad", "La naturaleza tiene fines"], r: 0, e: "Es el argumento de la contingencia." },
      { p: "¿En qué se diferencia Tomás de Anselmo?", o: ["Tomás parte del mundo; Anselmo, de la idea de Dios", "Tomás no cree en Dios", "Anselmo usa a Aristóteles", "No se diferencian"], r: 0, e: "Para Tomás, la existencia de Dios no es evidente para nosotros." }
    ]
  },
  {
    id: "leynatural", seccion: "tomas", quien: "Tomás de Aquino", nombre: "¿Qué es una ley?", orig: "lex naturalis", l: "la", emoji: "📜",
    fechas: "ST I-II, q. 90-97 (Tratado de la ley)", lema: "Hacer el bien, evitar el mal",
    bio: [
      "En el «Tratado de la ley» de la Suma, Tomás se pregunta algo que todo estudiante de derecho debería preguntarse: ¿qué es una ley? Su respuesta es una de las definiciones más influyentes de la historia del derecho.",
      "Una ley es una «ordenación de la razón al bien común, promulgada por quien tiene a su cargo la comunidad». No es solo la voluntad del que manda: tiene que ser razonable, buscar el bien de todos, venir de la autoridad legítima y darse a conocer.",
      "Tomás distingue cuatro leyes: la eterna (el orden de Dios sobre el universo), la natural (la participación de la razón humana en ese orden), la humana (las leyes de cada país) y la divina (la revelada en la Biblia). El primer principio de la ley natural es sencillo: hay que hacer el bien y evitar el mal."
    ],
    ideas: [
      "Cuatro elementos de la ley: razón, bien común, autoridad legítima y promulgación (ST I-II, q. 90, a. 4).",
      "Ley natural: principios que cualquier persona puede conocer con la razón, como no hacer daño injustamente o cuidar la propia vida.",
      "Inclinaciones naturales: conservar la vida, cuidar y educar a los hijos, conocer la verdad y vivir en sociedad (q. 94, a. 2).",
      "Herencia jurídica: la tradición del derecho natural influyó en la Escuela de Salamanca, en los derechos humanos y en el debate actual sobre la relación entre derecho y moral."
    ],
    frases: [
      { o: "quaedam rationis ordinatio ad bonum commune, ab eo qui curam communitatis habet, promulgata", l: "la", es: "Una ordenación de la razón al bien común, promulgada por quien tiene a su cargo la comunidad.", ref: "Tomás de Aquino, ST I-II, q. 90, a. 4", nota: "La definición clásica de ley. Cotejada con la edición Leonina en aquinas.cc.", autor: "Tomás de Aquino" },
      { o: "Hoc est ergo primum praeceptum legis, quod bonum est faciendum et prosequendum, et malum vitandum.", l: "la", es: "Este es, pues, el primer precepto de la ley: hay que hacer y buscar el bien, y evitar el mal.", ref: "Tomás de Aquino, ST I-II, q. 94, a. 2", nota: "Todos los demás preceptos de la ley natural se fundan en este.", autor: "Tomás de Aquino" },
      { o: "ad hoc quod veritatem cognoscat de Deo, et ad hoc quod in societate vivat", l: "la", es: "(El ser humano tiene inclinación natural) a conocer la verdad sobre Dios y a vivir en sociedad.", ref: "Tomás de Aquino, ST I-II, q. 94, a. 2", nota: "Tomás añade que de aquí se sigue, por ejemplo, evitar la ignorancia y no ofender a aquellos con quienes uno debe convivir.", autor: "Tomás de Aquino" }
    ],
    videos: [],
    curiosidad: "La definición de Tomás sigue apareciendo en las primeras clases de muchas facultades de derecho. Y su idea de «bien común» está presente en constituciones de todo el mundo: la colombiana de 1991, por ejemplo, habla de la «prevalencia del interés general» en su artículo 1.",
    reflexion: "Según Tomás, una ley debe ser razonable y buscar el bien común. Piensa en una norma de tu colegio o de tu ciudad: ¿cumple los cuatro elementos (razón, bien común, autoridad legítima, publicación)? ¿Cuál le falta?",
    quiz: [
      { p: "Según Tomás, ¿qué es una ley?", o: ["Una ordenación de la razón al bien común, promulgada por quien cuida la comunidad", "Lo que quiere el rey", "Una costumbre antigua", "Un castigo"], r: 0, e: "ST I-II, q. 90, a. 4." },
      { p: "¿Cuál es el primer precepto de la ley natural?", o: ["Hacer el bien y evitar el mal", "Obedecer siempre", "Pagar impuestos", "No mentir nunca"], r: 0, e: "«bonum est faciendum et prosequendum, et malum vitandum»." },
      { p: "¿Cuáles son las cuatro leyes de Tomás?", o: ["Eterna, natural, humana y divina", "Civil, penal, laboral y comercial", "Antigua, medieval, moderna y actual", "Romana, griega, árabe y judía"], r: 0, e: "Cada una tiene su ámbito." },
      { p: "¿Qué pasa si una norma no se da a conocer (no se promulga)?", o: ["Le falta un elemento esencial de la ley", "Es más fuerte", "Es secreta y vale igual", "Se vuelve ley natural"], r: 0, e: "La promulgación es necesaria para que obligue." },
      { p: "¿A qué inclina la naturaleza humana, según q. 94, a. 2?", o: ["A conocer la verdad y vivir en sociedad, entre otras cosas", "A estar solo", "A no pensar", "A obedecer sin razón"], r: 0, e: "También a conservar la vida y a cuidar a los hijos." }
    ]
  },
  {
    id: "leyinjusta", seccion: "tomas", quien: "Tomás de Aquino", nombre: "¿Obliga una ley injusta?", orig: "lex iniusta", l: "la", emoji: "⚖️",
    fechas: "ST I-II, q. 96, a. 4", lema: "Más violencia que ley",
    bio: [
      "Si una ley es una ordenación de la razón al bien común, ¿qué pasa con una ley que no busca el bien común, que solo beneficia al gobernante o que viola la dignidad de las personas? Tomás se lo pregunta directamente.",
      "Su respuesta: las leyes humanas son justas o injustas. Las injustas (las que buscan el beneficio del gobernante, exceden su autoridad o reparten las cargas de forma desigual) «son más violencias que leyes». Cita a Agustín: «no parece ser ley la que no es justa».",
      "Por eso, dice Tomás, esas leyes no obligan en conciencia, aunque a veces convenga cumplirlas para evitar un escándalo o un desorden mayor. Y si una ley manda algo contra la ley divina, no se debe cumplir nunca. Esta idea inspiró, siglos después, a Martin Luther King en su «Carta desde la cárcel de Birmingham» (1963)."
    ],
    ideas: [
      "Tres formas de injusticia de una ley: por su fin (beneficio privado), por su autor (excede su autoridad) y por su forma (cargas desiguales).",
      "No obligan en conciencia, pero la prudencia puede aconsejar cumplirlas para evitar males mayores.",
      "Límite absoluto: nunca se debe obedecer una ley que mande algo intrínsecamente malo.",
      "Hoy: en Colombia, la Constitución es «norma de normas» (art. 4) y existe la objeción de conciencia (art. 18): son formas jurídicas modernas de esta vieja pregunta."
    ],
    frases: [
      { o: "leges positae humanitus vel sunt iustae, vel iniustae.", l: "la", es: "Las leyes puestas por los seres humanos son justas o injustas.", ref: "Tomás de Aquino, ST I-II, q. 96, a. 4", nota: "Cotejado con la edición Leonina en aquinas.cc. Así empieza la respuesta de Tomás.", autor: "Tomás de Aquino" },
      { o: "magis sunt violentiae quam leges", l: "la", es: "Son más violencias que leyes.", ref: "Tomás de Aquino, ST I-II, q. 96, a. 4", nota: "Lo dice de las leyes injustas contra el bien humano.", autor: "Tomás de Aquino" },
      { o: "lex esse non videtur, quae iusta non fuerit.", l: "la", es: "No parece ser ley la que no es justa.", ref: "Tomás de Aquino, ST I-II, q. 96, a. 4, citando a Agustín, Sobre el libre albedrío I 5", nota: "Tomás apoya su tesis en la autoridad de Agustín, como se hacía en la universidad.", autor: "Tomás de Aquino" },
      { o: "Unde tales leges non obligant in foro conscientiae", l: "la", es: "Por eso, tales leyes no obligan en el fuero de la conciencia.", ref: "Tomás de Aquino, ST I-II, q. 96, a. 4", nota: "«Fuero de la conciencia»: el tribunal interior de cada persona.", autor: "Tomás de Aquino" }
    ],
    videos: [],
    curiosidad: "Martin Luther King Jr., preso en 1963 por manifestarse contra la segregación racial, escribió desde la cárcel citando a Agustín y a Tomás de Aquino: una ley injusta es una ley humana que no está enraizada en la ley eterna ni en la ley natural. Un fraile del siglo XIII ayudó a pensar los derechos civiles del siglo XX.",
    reflexion: "Tomás dice que una ley injusta no obliga en conciencia, pero que a veces conviene cumplirla para evitar un mal mayor. ¿Dónde pondrías el límite? ¿Qué caminos legales existen hoy para enfrentar una norma injusta?",
    quiz: [
      { p: "Según Tomás, las leyes injustas son…", o: ["…más violencias que leyes", "…leyes perfectas", "…leyes divinas", "…costumbres"], r: 0, e: "«magis sunt violentiae quam leges»." },
      { p: "¿A quién cita Tomás para decir que no es ley la que no es justa?", o: ["A Agustín", "A Platón", "A Averroes", "A Ockham"], r: 0, e: "Agustín, Sobre el libre albedrío I 5." },
      { p: "¿Obligan en conciencia las leyes injustas?", o: ["No, aunque a veces conviene cumplirlas para evitar males mayores", "Sí, siempre", "Solo los domingos", "Solo si las aprueba el rey"], r: 0, e: "La prudencia puede aconsejar cumplirlas para evitar escándalo o desorden." },
      { p: "¿Qué líder del siglo XX usó esta idea en una carta desde la cárcel?", o: ["Martin Luther King Jr.", "Napoleón", "Simón Bolívar", "Gandhi"], r: 0, e: "Carta desde la cárcel de Birmingham, 1963." },
      { p: "¿Qué artículo de la Constitución colombiana dice que la Constitución es «norma de normas»?", o: ["El artículo 4", "El artículo 29", "El artículo 100", "El artículo 1"], r: 0, e: "Si una ley contradice la Constitución, se aplica la Constitución." }
    ]
  },
  {
    id: "necesidad", seccion: "tomas", quien: "Tomás de Aquino", nombre: "¿Es robo tomar pan por hambre?", orig: "in necessitate omnia communia", l: "la", emoji: "🥖",
    fechas: "ST II-II, q. 66, a. 7", lema: "En la necesidad, todo es común",
    bio: [
      "Tomás defiende la propiedad privada: es útil porque cada uno cuida mejor lo suyo, hay más orden y menos peleas. Pero añade algo que sorprende a muchos: la propiedad no es absoluta. Los bienes de la tierra existen para el sustento de todos.",
      "Por eso pregunta: ¿es lícito tomar algo ajeno en caso de necesidad? Responde que, cuando la necesidad es urgente y evidente (alguien va a morir de hambre y no hay otra forma de remediarlo), tomar lo necesario no es propiamente robo.",
      "Y va más allá: lo que algunos tienen en abundancia se debe, por derecho natural, al sustento de los pobres. Esta idea, llamada destino universal de los bienes, ha influido en el pensamiento social y en figuras jurídicas como el «estado de necesidad», que existe en muchos códigos penales, también en el colombiano."
    ],
    ideas: [
      "Propiedad privada sí, pero con función social: el uso de los bienes debe beneficiar también a otros.",
      "Necesidad extrema: cuando la vida está en peligro y no hay otro remedio, «todo es común».",
      "No es una excusa para cualquier robo: debe ser una necesidad urgente, evidente y sin otra salida.",
      "Hoy: la Constitución colombiana dice que la propiedad es una función social que implica obligaciones (art. 58), y el Código Penal recoge el estado de necesidad como causa de ausencia de responsabilidad."
    ],
    frases: [
      { o: "in necessitate sunt omnia communia.", l: "la", es: "En la necesidad, todas las cosas son comunes.", ref: "Tomás de Aquino, ST II-II, q. 66, a. 7, sed contra", nota: "Cotejado en la Bibliothek der Kirchenväter (Universidad de Friburgo).", autor: "Tomás de Aquino" },
      { o: "Nec hoc proprie habet rationem furti vel rapinae.", l: "la", es: "Y esto no tiene propiamente carácter de hurto ni de robo.", ref: "Tomás de Aquino, ST II-II, q. 66, a. 7", nota: "Lo dice de quien toma lo ajeno en una necesidad urgente y evidente.", autor: "Tomás de Aquino" },
      { o: "res quas aliqui superabundanter habent, ex naturali iure debentur pauperum sustentationi.", l: "la", es: "Las cosas que algunos tienen en abundancia se deben, por derecho natural, al sustento de los pobres.", ref: "Tomás de Aquino, ST II-II, q. 66, a. 7", nota: "Tomás cita aquí a Ambrosio de Milán: el pan que guardas es del hambriento.", autor: "Tomás de Aquino" }
    ],
    videos: [],
    curiosidad: "La idea de Tomás se discute todavía en los tribunales: en varios países se ha debatido el llamado «hurto famélico» (robar comida por hambre extrema). Es un buen ejemplo de cómo una pregunta de la Suma del siglo XIII sigue viva en el derecho penal.",
    reflexion: "Tomás dice que en la necesidad extrema «todo es común». ¿Estás de acuerdo? ¿Qué condiciones pondrías para que no se convierta en una excusa para cualquier robo?",
    quiz: [
      { p: "¿Defiende Tomás la propiedad privada?", o: ["Sí, pero no como algo absoluto", "No, quiere abolirla", "Sí, sin ningún límite", "No dice nada"], r: 0, e: "Es útil y legítima, pero los bienes sirven al sustento de todos." },
      { p: "Según Tomás, en la necesidad…", o: ["…todas las cosas son comunes", "…hay que esperar", "…solo el rey decide", "…no hay leyes"], r: 0, e: "«in necessitate sunt omnia communia»." },
      { p: "¿Qué condiciones pone Tomás?", o: ["Necesidad urgente, evidente y sin otro remedio", "Cualquier deseo", "Ser amigo del dueño", "Ser noble"], r: 0, e: "No es una licencia general para robar." },
      { p: "¿A quién se deben los bienes que algunos tienen en abundancia?", o: ["Al sustento de los pobres, por derecho natural", "Al rey", "A la Iglesia solamente", "A nadie"], r: 0, e: "ST II-II, q. 66, a. 7." },
      { p: "¿Qué dice el artículo 58 de la Constitución colombiana sobre la propiedad?", o: ["Que es una función social que implica obligaciones", "Que es absoluta", "Que está prohibida", "Que solo es del Estado"], r: 0, e: "Una idea con raíces en esta tradición." }
    ]
  },

  /* ======================= EL OTOÑO DE LA EDAD MEDIA ======================= */
  {
    id: "ockham", seccion: "otono", quien: "Guillermo de Ockham", nombre: "Ockham y su navaja", orig: "novacula Occami", l: "la", emoji: "🪒",
    fechas: "c. 1287 – 1347", lema: "No multiplicar sin necesidad",
    bio: [
      "Guillermo nació en Ockham, un pueblo de Surrey, Inglaterra. Fue fraile franciscano y estudió en Oxford. Era un lógico brillante y crítico: pensaba que muchos filósofos inventaban «entidades» innecesarias para explicar las cosas.",
      "En 1324 fue llamado a Aviñón, donde estaba el papa, para responder por sus ideas. Allí se metió en la gran disputa sobre la pobreza de los franciscanos y criticó al papa Juan XXII. En 1328 huyó de noche con otros frailes y se refugió con el emperador Luis de Baviera. Pasó el resto de su vida en Múnich, escribiendo sobre los límites del poder del papa y del emperador.",
      "Es el gran representante del nominalismo: solo existen cosas individuales; los universales («humanidad», «caballo») son signos en la mente o en el lenguaje, no cosas reales. Su principio de economía (no suponer más cosas de las necesarias) se conoce como «la navaja de Ockham»."
    ],
    ideas: [
      "Navaja de Ockham: entre dos explicaciones que funcionan, prefiere la que supone menos cosas. Ojo: no dice que lo más simple sea siempre verdad.",
      "Nominalismo: solo hay individuos. «Humanidad» es un nombre o concepto que usamos para muchos individuos parecidos.",
      "Fe y razón separadas: muchas verdades de fe no se pueden demostrar; la razón tiene límites. Así empieza a romperse la gran síntesis de Tomás.",
      "Poder limitado: ni el papa ni el emperador tienen poder absoluto. Sus ideas políticas anuncian debates modernos sobre los límites del poder."
    ],
    frases: [
      { o: "Non sunt multiplicanda entia sine necessitate.", l: "la", es: "No hay que multiplicar los entes sin necesidad.", ref: "John Punch (Poncius), comentario a Duns Escoto, ed. Wadding, Lyon/Lovaina 1639", nota: "¡Sorpresa! La famosa «navaja de Ockham» en esta forma no aparece en las obras de Ockham. La escribió el franciscano irlandés John Punch en 1639, como un «axioma común». Ockham expresó la misma idea con otras palabras." },
      { o: "novacula Occami", l: "es", es: "No se debe suponer una pluralidad sin necesidad.", ref: "Guillermo de Ockham, idea que repite en varias obras, como su Comentario a las Sentencias (resumen)", nota: "Es el principio que Ockham usa una y otra vez. No lo cotejamos con la edición crítica (Opera philosophica et theologica, Universidad de San Buenaventura, Nueva York), así que lo damos como resumen." }
    ],
    videos: [{ id: "FD0ZCBRl4L0", titulo: "La navaja de Ockham, o cómo un monje de la Edad Media cortó las barbas al mismísimo Platón", canal: "infoLibre", idioma: "Español" }],
    curiosidad: "Según una leyenda muy repetida, Ockham le dijo al emperador Luis de Baviera: «Defiéndeme con la espada y yo te defenderé con la pluma». No hay pruebas de que lo dijera, pero resume bien su alianza. Y el protagonista de «El nombre de la rosa», de Umberto Eco, se llama Guillermo de Baskerville en homenaje a él.",
    reflexion: "Aplica la navaja de Ockham a un rumor o a una teoría de conspiración que hayas oído. ¿Cuál es la explicación más sencilla que funciona? ¿Por qué a veces preferimos las explicaciones complicadas?",
    quiz: [
      { p: "¿Qué dice la navaja de Ockham?", o: ["Entre explicaciones que funcionan, prefiere la que supone menos cosas", "Lo más simple es siempre verdad", "Hay que afeitarse a diario", "Todo es complicado"], r: 0, e: "Es un principio de economía, no una garantía de verdad." },
      { p: "¿Escribió Ockham «entia non sunt multiplicanda praeter necessitatem»?", o: ["No, esa forma es de John Punch (1639)", "Sí, en su primer libro", "Sí, en una carta al papa", "Sí, en griego"], r: 0, e: "Ockham expresó la idea con otras palabras." },
      { p: "¿Qué sostiene el nominalismo?", o: ["Que solo existen individuos; los universales son signos o nombres", "Que los nombres no existen", "Que las ideas existen fuera de la mente", "Que todo es una sola cosa"], r: 0, e: "«Humanidad» es un concepto para muchos individuos." },
      { p: "¿Con quién se refugió Ockham al huir de Aviñón?", o: ["Con el emperador Luis de Baviera", "Con el rey de Francia", "Con el papa", "Con Tomás de Aquino"], r: 0, e: "Pasó sus últimos años en Múnich." },
      { p: "¿Qué personaje de «El nombre de la rosa» lleva su nombre?", o: ["Guillermo de Baskerville", "Adso de Melk", "Jorge de Burgos", "Bernardo Gui"], r: 0, e: "Umberto Eco le rindió homenaje." }
    ]
  }
];

const CRONO = [
  { t: "Muere Avicena en Hamadán", a: 1037 },
  { t: "Anselmo escribe el Proslogion", a: 1077 }, { t: "Alfonso VI conquista Toledo", a: 1085 }, { t: "Fundación tradicional de la Universidad de Bolonia", a: 1088 },
  { t: "Concilio de Soissons: primera condena de Abelardo", a: 1121 },
  { t: "Averroes escribe el Tratado decisivo", a: 1179 }, { t: "Maimónides termina la Guía de perplejos", a: 1190 }, { t: "Muere Averroes en Marrakech", a: 1198 },
  { t: "Bula Parens scientiarum: autonomía de la Universidad de París", a: 1231 }, { t: "Tomás de Aquino, maestro en París", a: 1256 },
  { t: "Muere Tomás de Aquino", a: 1274 }, { t: "Ockham huye de Aviñón", a: 1328 }, { t: "Muere Ockham en Múnich", a: 1347 }
];

/* ---------------------- Mapa de Europa y el Mediterráneo (esquemático) ----------------------
   x = (lon+10)/60·100, y = (56−lat)/28·62 (calculado en herramientas aparte; esquema, no a escala). */
const LUGARES = [
  { n: "París", x: 20.6, y: 15.8, d: "Universidad de teología y artes. Aquí enseñaron Abelardo y Tomás; aquí vivió Eloísa.", p: "abelardo" },
  { n: "Oxford", x: 14.6, y: 9.4, lado: "izq", d: "Universidad donde estudió Ockham.", p: "ockham" },
  { n: "Canterbury", x: 18.5, y: 10.5, dy: -2.4, d: "Anselmo fue su arzobispo desde 1093.", p: "anselmo" },
  { n: "Bolonia", x: 35.6, y: 25.5, d: "La universidad más antigua de Europa (fundación tradicional en 1088), famosa por el derecho.", p: "universidad" },
  { n: "Aosta", x: 28.9, y: 22.7, lado: "izq", dy: -1.6, d: "Ciudad natal de Anselmo, en los Alpes.", p: "anselmo" },
  { n: "Colonia", x: 28.3, y: 11.2, d: "Tomás estudió aquí con Alberto Magno.", p: "tomas" },
  { n: "Córdoba", x: 8.7, y: 40.1, lado: "izq", dy: 2.6, d: "Capital cultural de al-Ándalus. Ciudad natal de Averroes y Maimónides.", p: "averroes" },
  { n: "Toledo", x: 10.0, y: 35.7, d: "La ciudad de los traductores del árabe al latín (siglos XII-XIII).", p: "toledo" },
  { n: "Fez", x: 8.3, y: 48.6, d: "La familia de Maimónides vivió aquí tras salir de al-Ándalus.", p: "maimonides" },
  { n: "Bagdad", x: 90.7, y: 50.3, lado: "izq", d: "En los siglos VIII-X, en la «Casa de la Sabiduría», se tradujo a Aristóteles y otros griegos al árabe.", p: "toledo" },
  { n: "Hamadán", x: 97.5, y: 46.9, lado: "izq", dy: -2.4, d: "Avicena murió aquí en 1037. Había nacido cerca de Bujará, mucho más al este (fuera del mapa).", p: "avicena" },
  { n: "Fustat (El Cairo)", x: 68.7, y: 57.5, lado: "izq", d: "Maimónides vivió aquí como médico de la corte de Saladino.", p: "maimonides" },
  { n: "Aquino y Nápoles", x: 40.0, y: 32.8, d: "Tomás nació cerca de Aquino (en Roccasecca) y estudió y enseñó en Nápoles.", p: "tomas" },
  { n: "Aviñón", x: 24.7, y: 26.7, lado: "izq", d: "Sede del papado en el siglo XIV. Ockham fue llamado aquí en 1324 y huyó en 1328.", p: "ockham" },
  { n: "Múnich", x: 36.0, y: 17.4, d: "Ockham pasó aquí sus últimos años, protegido por el emperador Luis de Baviera.", p: "ockham" }
];

const NIVELES = [
  { xp: 0, nombre: "Escolar" },
  { xp: 80, nombre: "Estudiante de artes" },
  { xp: 200, nombre: "Bachiller" },
  { xp: 380, nombre: "Copista de Toledo" },
  { xp: 600, nombre: "Disputador" },
  { xp: 880, nombre: "Licenciado" },
  { xp: 1200, nombre: "Maestro en artes" },
  { xp: 1600, nombre: "Doctor" },
  { xp: 2100, nombre: "Doctor Angélico" }
];

const INSIGNIAS = [
  { id: "primer_paso", emoji: "🎓", nombre: "Matriculado", desc: "Completa la estación «Nace la universidad»." },
  { id: "estudio", emoji: "💭", nombre: "Fe que busca entender", desc: "Completa las estaciones de la universidad y Anselmo.", seccion: "estudio" },
  { id: "paris", emoji: "✒️", nombre: "Escuela de París", desc: "Completa las estaciones de Abelardo y Eloísa.", seccion: "paris" },
  { id: "tres", emoji: "🧭", nombre: "Puente de tres culturas", desc: "Completa las 4 estaciones de las tres culturas.", seccion: "tres" },
  { id: "tomista", emoji: "🐂", nombre: "Mugido del buey", desc: "Completa las 5 estaciones de Tomás.", seccion: "tomas" },
  { id: "otono", emoji: "🪒", nombre: "Navaja afilada", desc: "Completa la estación de Ockham.", seccion: "otono" },
  { id: "disputatio", emoji: "⚔️", nombre: "Disputador", desc: "Arma sin errores un artículo de la Suma." },
  { id: "navaja", emoji: "🪒", nombre: "Barbero de Ockham", desc: "Logra 80 % o más en «La navaja de Ockham»." },
  { id: "vias", emoji: "🛣️", nombre: "Caminante de las cinco vías", desc: "Logra 80 % o más en «¿Qué vía es?»." },
  { id: "ley", emoji: "⚖️", nombre: "Jurista escolástico", desc: "Logra 80 % o más en «¿Ley o violencia?»." },
  { id: "sicetnon", emoji: "🔀", nombre: "Maestro de distinciones", desc: "Logra 80 % o más en «Sic et non»." },
  { id: "traductores", emoji: "📜", nombre: "Traductor de Toledo", desc: "Ordena sin errores el viaje de Aristóteles." },
  { id: "pan", emoji: "🥖", nombre: "Juez de la necesidad", desc: "Logra 80 % o más en «¿Robo o necesidad?»." },
  { id: "pensador", emoji: "🖋️", nombre: "Autor de quaestiones", desc: "Escribe 3 reflexiones." },
  { id: "quien", emoji: "🗣️", nombre: "Oído de la Sorbona", desc: "Acierta 8 de 10 en «¿Quién lo dijo?»." },
  { id: "cronos", emoji: "📅", nombre: "Cronista medieval", desc: "Ordena una línea del tiempo sin errores." },
  { id: "lexico", emoji: "📖", nombre: "Políglota de Toledo", desc: "Aprende todas las palabras del glosario." },
  { id: "todos", emoji: "🏵️", nombre: "Catorce sellos", desc: "Completa las 14 estaciones." },
  { id: "examen", emoji: "🎓", nombre: "Licentia docendi", desc: "Logra 80 % o más en el examen final." }
];

const FUENTES = [
  { t: "Tomás de Aquino, Suma teológica. Texto latino de la edición Leonina con traducción, en aquinas.cc.", u: "https://aquinas.cc/" },
  { t: "Tomás de Aquino, Summa theologiae, en la Bibliothek der Kirchenväter (Universidad de Friburgo, Suiza).", u: "https://bkv.unifr.ch/" },
  { t: "Anselmo, Proslogion 2, texto latino y traducción de J. Barnes (Universidad de Stanford).", u: "https://mally.stanford.edu/cm/ontological-argument/old/barnes-translation.html" },
  { t: "Eloísa, carta a Abelardo (ed. J. T. Muckle, Mediaeval Studies 15, 1953), en Epistolae, Universidad de Columbia.", u: "https://epistolae.ctl.columbia.edu/letter/175.html" },
  { t: "Averroes, Exposición de la República de Platón, trad. M. Cruz Hernández, Tecnos; y Sobre filosofía y religión (Tratado decisivo), trad. M. Cruz Hernández, Alianza." },
  { t: "Maimónides, Guía de perplejos, trad. D. Gonzalo Maeso, Trotta." },
  { t: "Avicena, Sobre el alma y Autobiografía (en antologías de filosofía islámica medieval)." },
  { t: "Étienne Gilson, La filosofía en la Edad Media, Gredos." },
  { t: "Rafael Ramón Guerrero, Historia de la filosofía medieval, Akal (con especial atención a la filosofía árabe y judía)." },
  { t: "Josef Pieper, Introducción a Tomás de Aquino, Rialp." },
  { t: "Stanford Encyclopedia of Philosophy: Anselm, Abelard, Heloise, Ibn Sina, Ibn Rushd, Maimonides, Aquinas, Ockham.", u: "https://plato.stanford.edu/" }
];

/* ---------------------- Glosario: latín, árabe y hebreo ---------------------- */
const GLOSARIO = [
  { o: "universitas", l: "la", t: "ūniversitās", lee: "u-ni-VER-si-tas", lit: "Totalidad, comunidad", def: "Gremio o corporación de maestros y estudiantes con sus propias reglas.", ref: "Bula Parens scientiarum (1231)", hoy: "Tu futura universidad sigue llamándose así.", deriv: ["universidad", "universitario"], quien: "estudio" },
  { o: "quaestio", l: "la", t: "quaestiō", lee: "QUAES-ti-o", lit: "Pregunta, búsqueda", def: "Tema planteado como pregunta que se discute con argumentos a favor y en contra.", ref: "Tomás, Suma teológica", hoy: "Una «cuestión» es algo que se puede discutir.", deriv: ["cuestión", "cuestionario"], quien: "estudio" },
  { o: "disputatio", l: "la", t: "disputātiō", lee: "dis-pu-TA-ti-o", lit: "Discusión, examen", def: "Debate público y reglado entre maestros y estudiantes sobre una quaestio.", ref: "Estatutos universitarios del siglo XIII", hoy: "Un debate académico o un foro con réplicas.", deriv: ["disputa", "disputar"], quien: "estudio" },
  { o: "auctoritas", l: "la", t: "auctōritās", lee: "auc-TO-ri-tas", lit: "Autoridad, garantía", def: "Texto de un autor reconocido que se cita para apoyar un argumento.", ref: "Abelardo, Sic et non", hoy: "Citar fuentes confiables en un trabajo de investigación.", deriv: ["autoridad", "autor"], quien: "estudio" },
  { o: "fides quaerens intellectum", l: "la", t: "fidēs quaerēns intellēctum", lee: "FI-des QUAE-rens in-tel-LEC-tum", lit: "Fe que busca entender", def: "Lema de Anselmo: la fe no teme a la razón, sino que quiere comprender.", ref: "Anselmo, Proslogion, proemio", hoy: "Hacer preguntas sobre lo que crees no es traicionarlo.", deriv: ["fidelidad", "intelecto"], quien: "estudio" },
  { o: "dubitatio", l: "la", t: "dubitātiō", lee: "du-bi-TA-ti-o", lit: "Duda", def: "Para Abelardo, la duda es el comienzo de la investigación.", ref: "Abelardo, Sic et non, prólogo", hoy: "Dudar de una noticia antes de compartirla.", deriv: ["duda", "dudoso", "indudable"], quien: "paris" },
  { o: "universalia", l: "la", t: "ūniversālia", lee: "u-ni-ver-SA-li-a", lit: "Lo universal", def: "Conceptos generales como «ser humano» o «caballo». ¿Son cosas, palabras o conceptos?", ref: "Porfirio, Isagoge, traducida por Boecio; Abelardo; Ockham", hoy: "Cuando dices «los adolescentes son…», hablas de un universal.", deriv: ["universal", "universo"], quien: "paris" },
  { o: "intentio", l: "la", t: "intentiō", lee: "in-TEN-ti-o", lit: "Tensión hacia algo", def: "Para Abelardo y Eloísa, lo que hace moralmente bueno o malo un acto.", ref: "Abelardo, Conócete a ti mismo; cartas de Eloísa", hoy: "«No lo hice con mala intención» importa… pero no lo es todo.", deriv: ["intención", "intencional"], quien: "paris" },
  { o: "فلسفة", l: "ar", t: "falsafa", lee: "FAL-sa-fa", lit: "Filosofía (del griego philosophía)", def: "Nombre árabe de la filosofía de tradición griega, cultivada por al-Farabi, Avicena y Averroes.", ref: "Averroes, Tratado decisivo", hoy: "Muestra cómo las palabras viajan entre lenguas.", deriv: [], quien: "tres" },
  { o: "وجود", l: "ar", t: "wujūd", lee: "wu-ŶÚD", lit: "Existencia, ser encontrado", def: "Para Avicena, la existencia, distinta de la esencia (qué es algo).", ref: "Avicena, Metafísica del Shifāʾ", hoy: "Saber qué es un unicornio no hace que exista.", deriv: [], quien: "tres" },
  { o: "ماهية", l: "ar", t: "māhiyya", lee: "MA-hiy-ya", lit: "Lo que es (quididad)", def: "La esencia: lo que algo es. Los latinos la tradujeron como quidditas.", ref: "Avicena, Metafísica del Shifāʾ", hoy: "La «esencia» de una persona: lo que la hace ser quien es.", deriv: ["quididad"], quien: "tres" },
  { o: "تأويل", l: "ar", t: "taʾwīl", lee: "ta-UÍL", lit: "Interpretación, llevar al origen", def: "Para Averroes, interpretar un texto revelado cuando su sentido literal parece contradecir la demostración.", ref: "Averroes, Tratado decisivo", hoy: "Interpretar una ley según su espíritu, no solo según su letra.", deriv: [], quien: "tres" },
  { o: "قاضي", l: "ar", t: "qāḍī", lee: "QA-di", lit: "Juez", def: "Juez en el mundo islámico. Averroes fue cadí de Sevilla y Córdoba.", ref: "Biografías de Averroes", hoy: "El castellano tomó la palabra: «alcalde» y «cadí» vienen del árabe.", deriv: ["cadí", "alcalde"], quien: "tres" },
  { o: "מורה נבוכים", l: "he", t: "Moré nebujim", lee: "mo-RÉ ne-vu-JÍM", lit: "Guía de los perplejos", def: "Título hebreo de la obra de Maimónides para quienes dudan entre fe y razón.", ref: "Maimónides, Guía de perplejos", hoy: "Un buen consejero no elimina tus dudas: te orienta en ellas.", deriv: [], quien: "tres" },
  { o: "translatio", l: "la", t: "trānslātiō", lee: "trans-LA-ti-o", lit: "Traslado", def: "Traducción: llevar un texto de una lengua a otra, como en Toledo.", ref: "Escuela de Traductores de Toledo", hoy: "Cada vez que usas un traductor, haces una pequeña «translatio».", deriv: ["traducción", "translación"], quien: "tres" },
  { o: "actus et potentia", l: "la", t: "āctus et potentia", lee: "AC-tus et po-TEN-ti-a", lit: "Acto y potencia", def: "Pareja aristotélica: lo que algo es ya (acto) y lo que puede llegar a ser (potencia).", ref: "Tomás, ST I, q. 2, a. 3 (primera vía)", hoy: "Una semilla es árbol en potencia.", deriv: ["actual", "potencial"], quien: "tomas" },
  { o: "via", l: "la", t: "via", lee: "VI-a", lit: "Camino", def: "Cada uno de los cinco argumentos de Tomás que llevan del mundo a Dios.", ref: "Tomás, ST I, q. 2, a. 3", hoy: "«Vía» sigue significando camino.", deriv: ["vía", "viaje", "viable"], quien: "tomas" },
  { o: "lex", l: "la", t: "lēx", lee: "LEKS", lit: "Ley", def: "Ordenación de la razón al bien común, promulgada por quien tiene a su cargo la comunidad.", ref: "Tomás, ST I-II, q. 90, a. 4", hoy: "Una ley que no busca el bien común falla en lo esencial.", deriv: ["ley", "legal", "legislar"], quien: "tomas" },
  { o: "bonum commune", l: "la", t: "bonum commūne", lee: "BO-num com-MU-ne", lit: "Bien común", def: "El bien de toda la comunidad, no solo de unos pocos. Fin de toda ley justa.", ref: "Tomás, ST I-II, q. 90", hoy: "Un parque, un hospital público, la paz: bienes de todos.", deriv: ["bien común", "comunidad"], quien: "tomas" },
  { o: "synderesis", l: "la", t: "synderēsis", lee: "sin-DE-re-sis", lit: "Conciencia de los primeros principios", def: "Hábito natural por el que conocemos el primer principio moral: hacer el bien y evitar el mal.", ref: "Tomás, ST I, q. 79, a. 12", hoy: "Esa voz que te dice «esto está mal» antes de pensarlo mucho.", deriv: ["sindéresis"], quien: "tomas" },
  { o: "forum conscientiae", l: "la", t: "forum cōnscientiae", lee: "FO-rum cons-ci-EN-ti-ae", lit: "Tribunal de la conciencia", def: "El juicio interior de cada persona, distinto del tribunal exterior.", ref: "Tomás, ST I-II, q. 96, a. 4", hoy: "La objeción de conciencia protege ese «tribunal» interior.", deriv: ["foro", "conciencia"], quien: "tomas" },
  { o: "necessitas", l: "la", t: "necessitās", lee: "ne-CES-si-tas", lit: "Necesidad", def: "Situación extrema en la que, para Tomás, los bienes vuelven a ser comunes.", ref: "Tomás, ST II-II, q. 66, a. 7", hoy: "El «estado de necesidad» del derecho penal.", deriv: ["necesidad", "necesario"], quien: "tomas" },
  { o: "nomen", l: "la", t: "nōmen", lee: "NO-men", lit: "Nombre", def: "Para los nominalistas, los universales son nombres o signos, no cosas.", ref: "Ockham, Suma de lógica", hoy: "Ponerle nombre a algo no lo hace existir… ¿o sí?", deriv: ["nombre", "nominal", "nominalismo"], quien: "otono" },
  { o: "novacula", l: "la", t: "novācula", lee: "no-VA-cu-la", lit: "Navaja de afeitar", def: "Imagen moderna para el principio de economía de Ockham: cortar lo innecesario.", ref: "Expresión posterior (siglos XVII-XIX)", hoy: "Si tu celular no prende, revisa la batería antes de pensar en hackers.", deriv: ["navaja"], quien: "otono" }
];
