/* ==========================================================================
   CRÍTICA · Teoría crítica, posestructuralismo y posmodernidad (1930-2010)
   --------------------------------------------------------------------------
   ¿Quién decide lo que vemos, deseamos y pensamos? La Escuela de Fráncfort
   critica la industria cultural y la razón convertida en dominio; los
   pensadores franceses desarman el autor, el poder y los binarismos; la
   posmodernidad desconfía de los grandes relatos y describe un mundo de
   simulacros, vínculos líquidos y cansancio.
   Textos cotejados (fuente en línea indicada en cada nota):
   · Horkheimer: traducción inglesa citada en la Stanford Encyclopedia.
   · Adorno y Horkheimer, «La industria cultural»: marxists.org.
   · Adorno, Minima Moralia § 18: der Freitag.
   · Benjamin, Tesis VII y IX: material docente de la Burg Giebichenstein
     (Halle).
   · Fromm: citas en The Marginalian. Marcuse: marxists.org.
   · Barthes: dossier de la Academia de Grenoble. Foucault: dossier de la
     Academia de Besançon. Derrida: artículo académico (PhilArchive).
   · Butler: material de la Universidad de Boston. Lyotard: Stanford
     Encyclopedia. Baudrillard: Universidad de Stanford.
   · Han: extracto del editor (Matthes & Seitz).
   Lo que no pudimos cotejar se da como RESUMEN en español (l: "es").
   Las traducciones son versiones didácticas propias.
   ========================================================================== */

const SECCIONES = {
  frankfurt: { nombre: "Número 1: la Escuela de Fráncfort", color: "#ff48b0", lema: "Pensar contra la dominación" },
  poses: { nombre: "Número 2: el pensamiento francés y sus herederos", color: "#0078bf", lema: "Desarmar el autor, el poder y los binarismos" },
  posmo: { nombre: "Número 3: la condición posmoderna", color: "#f2c200", lema: "Simulacros, líquidos y cansancio" }
};

const PARADAS = [
  /* ============================ NÚMERO 1: FRÁNCFORT ============================ */
  {
    id: "horkheimer", seccion: "frankfurt", quien: "Max Horkheimer", nombre: "Horkheimer: ¿para qué sirve la teoría?", orig: "Traditionelle und kritische Theorie", l: "en", emoji: "🔍",
    fechas: "1895 – 1973", lema: "Una teoría que quiere cambiar la sociedad",
    bio: [
      "Max Horkheimer fue el director del Instituto de Investigación Social de Fráncfort desde 1930. Reunió allí a filósofos, sociólogos, economistas y psicoanalistas para entender por qué la sociedad moderna, tan rica en ciencia y técnica, producía crisis, miseria y fascismo. A ese grupo se le llama hoy Escuela de Fráncfort.",
      "Cuando los nazis llegaron al poder en 1933, cerraron el Instituto: casi todos sus miembros eran judíos o de izquierda. Horkheimer lo trasladó a Ginebra y luego, en 1934, a la Universidad de Columbia, en Nueva York. Volvió a Fráncfort después de la guerra.",
      "En 1937 escribió «Teoría tradicional y teoría crítica». La teoría tradicional describe el mundo como si el científico estuviera fuera de él. La teoría crítica sabe que está dentro de la sociedad, pregunta a quién sirve el conocimiento y busca la emancipación: que las personas dejen de vivir bajo condiciones que las oprimen."
    ],
    ideas: [
      "Teoría crítica: el conocimiento no es neutral; pregunta a quién sirve.",
      "Interdisciplinariedad: filosofía, sociología, economía y psicoanálisis juntos.",
      "La meta es la emancipación, no solo describir.",
      "La razón instrumental: pensar solo en medios eficaces, olvidando los fines."
    ],
    frases: [
      { o: "a human activity which has society itself for its object", l: "en", es: "…una actividad humana que tiene por objeto a la sociedad misma.", ref: "Horkheimer, Teoría tradicional y teoría crítica (1937), trad. inglesa p. 206", nota: "Cotejado en la traducción inglesa citada por la Stanford Encyclopedia of Philosophy (el original es alemán). Así define el comportamiento crítico.", autor: "Horkheimer" },
      { o: "drives humanity into a new barbarism", l: "en", es: "…empuja a la humanidad hacia una nueva barbarie.", ref: "Horkheimer, Teoría tradicional y teoría crítica (1937), trad. inglesa p. 227", nota: "Cotejado en la misma fuente. Habla de la economía basada en mercancías, en vísperas de la Segunda Guerra Mundial.", autor: "Horkheimer" }
    ],
    videos: [],
    curiosidad: "El Instituto se fundó en 1923 con el dinero de Felix Weil, hijo de un rico comerciante de granos. Sus enemigos lo apodaron «Café Marx».",
    reflexion: "Piensa en una noticia o un estudio que hayas visto esta semana. ¿Quién lo produjo? ¿A quién beneficia que lo creas? ¿Qué pregunta crítica le harías?",
    quiz: [
      { p: "¿Qué dirigió Horkheimer desde 1930?", o: ["El Instituto de Investigación Social de Fráncfort", "La Universidad de Oxford", "Un partido político", "Un periódico"], r: 0, e: "La Escuela de Fráncfort." },
      { p: "¿Qué busca la teoría crítica?", o: ["La emancipación de las personas", "Solo describir el mundo", "Ganar dinero", "Defender el orden existente"], r: 0, e: "Teoría tradicional y teoría crítica (1937)." },
      { p: "¿A dónde se trasladó el Instituto en 1934?", o: ["A la Universidad de Columbia, en Nueva York", "A Moscú", "A Bogotá", "A Tokio"], r: 0, e: "Huyendo del nazismo." },
      { p: "¿Qué pregunta hace siempre la teoría crítica al conocimiento?", o: ["¿A quién sirve?", "¿Cuánto cuesta?", "¿Es bonito?", "¿Es antiguo?"], r: 0, e: "El conocimiento no es neutral." },
      { p: "¿Qué es la razón instrumental?", o: ["Pensar solo en medios eficaces, olvidando los fines", "Tocar instrumentos", "La razón musical", "La lógica formal"], r: 0, e: "Una crítica central de la Escuela." }
    ]
  },
  {
    id: "industria", seccion: "frankfurt", quien: "Theodor W. Adorno", nombre: "Adorno: la industria cultural", orig: "Dialektik der Aufklärung", l: "en", emoji: "📺",
    fechas: "1903 – 1969", lema: "No hay vida correcta en la falsa",
    bio: [
      "Theodor W. Adorno fue filósofo, sociólogo y compositor. Exiliado en Estados Unidos, escribió con Horkheimer Dialéctica de la Ilustración (1944-1947): la razón que prometía liberarnos de los mitos se convirtió en un instrumento para dominar la naturaleza y a las personas. El horror del nazismo no era lo contrario de la modernidad, sino uno de sus productos posibles.",
      "En Los Ángeles, rodeados por Hollywood, describieron la industria cultural: el cine, la radio y las revistas fabrican entretenimiento en serie, como autos en una cadena de montaje. Todo se parece, todo es previsible, y el público, en lugar de pensar, consume y se adapta. La diversión se vuelve una prolongación del trabajo.",
      "En Minima Moralia (1951), un libro de aforismos, escribió una de sus frases más famosas: en una sociedad falsa no es posible vivir una vida completamente correcta. Adorno volvió a Fráncfort, donde fue profesor; murió en 1969, poco después de enfrentamientos con los estudiantes del movimiento de 1968."
    ],
    ideas: [
      "Dialéctica de la Ilustración: la razón puede volverse dominio.",
      "Industria cultural: la cultura producida en serie como mercancía.",
      "El entretenimiento estandarizado adapta al público en vez de despertarlo.",
      "No hay vida correcta en la falsa: la ética individual tiene límites sociales."
    ],
    frases: [
      { o: "Movies and radio need no longer pretend to be art.", l: "en", es: "El cine y la radio ya no necesitan fingir que son arte.", ref: "Horkheimer y Adorno, «La industria cultural», Dialéctica de la Ilustración (1944-1947)", nota: "Cotejado con la traducción inglesa en marxists.org (el original es alemán). La frase sigue: ahora son simplemente negocio.", autor: "Adorno" },
      { o: "Es gibt kein richtiges Leben im falschen.", l: "de", es: "No hay vida correcta en la falsa.", ref: "Adorno, Minima Moralia, § 18 (1951)", nota: "Cotejado con la cita en el semanario der Freitag. Es la última frase del aforismo 18, «Asilo para desamparados».", autor: "Adorno" }
    ],
    videos: [],
    curiosidad: "Adorno escribió en 1949 que escribir poesía después de Auschwitz era un acto de barbarie. Años después matizó la idea: el sufrimiento también tiene derecho a expresarse.",
    reflexion: "Piensa en la última serie, canción o video viral que consumiste. ¿Se parecía a otros? ¿Te hizo pensar o solo te entretuvo? ¿Estaría de acuerdo Adorno contigo?",
    quiz: [
      { p: "¿Qué es la industria cultural?", o: ["La cultura producida en serie como mercancía", "Las fábricas de libros", "El Ministerio de Cultura", "Los museos"], r: 0, e: "Dialéctica de la Ilustración." },
      { p: "¿Qué dice la Dialéctica de la Ilustración sobre la razón?", o: ["Que puede convertirse en instrumento de dominio", "Que siempre libera", "Que no existe", "Que es divina"], r: 0, e: "Horkheimer y Adorno." },
      { p: "¿Dónde vivía Adorno cuando estudió la industria cultural?", o: ["En Los Ángeles, cerca de Hollywood", "En Roma", "En Bogotá", "En París"], r: 0, e: "Exilio en Estados Unidos." },
      { p: "Completa: «No hay vida correcta…»", o: ["…en la falsa", "…sin dinero", "…sin fútbol", "…en el campo"], r: 0, e: "Minima Moralia § 18." },
      { p: "Para Adorno, la diversión estandarizada…", o: ["Prolonga el trabajo y adapta al público", "Libera siempre", "Es arte puro", "No existe"], r: 0, e: "Crítica del entretenimiento." }
    ]
  },
  {
    id: "benjamin", seccion: "frankfurt", quien: "Walter Benjamin", nombre: "Benjamin: el ángel de la historia", orig: "Über den Begriff der Geschichte", l: "de", emoji: "👼",
    fechas: "1892 – 1940", lema: "Cada documento de cultura lo es también de barbarie",
    bio: [
      "Walter Benjamin fue crítico, traductor y filósofo, amigo de Adorno y colaborador del Instituto. Le fascinaban las ciudades, los pasajes comerciales de París, los juguetes, los libros viejos. En 1935 escribió «La obra de arte en la época de su reproductibilidad técnica»: la fotografía y el cine hacen que el arte pierda su aura, ese aire único de lo irrepetible, pero también lo acercan a las masas.",
      "Huyendo de los nazis, vivió en París. Cuando Francia cayó en 1940, intentó cruzar los Pirineos hacia España para llegar a América. En el pueblo fronterizo de Portbou le dijeron que podían devolverlo a Francia; esa noche murió, al parecer quitándose la vida. Al día siguiente, su grupo pudo pasar.",
      "Poco antes había escrito las tesis «Sobre el concepto de historia». Describe un cuadro de Paul Klee, el Angelus Novus, que él mismo había comprado: un ángel que mira hacia atrás y ve las ruinas del pasado amontonarse, mientras una tormenta, el progreso, lo empuja hacia el futuro. La historia, dice, la escriben los vencedores; hay que contarla también desde los vencidos."
    ],
    ideas: [
      "El aura: lo único e irrepetible de una obra de arte original.",
      "La reproducción técnica (foto, cine) transforma el arte y la percepción.",
      "Crítica del progreso: el ángel de la historia ve ruinas.",
      "Leer la historia «a contrapelo», desde los vencidos."
    ],
    frases: [
      { o: "Es gibt ein Bild von Klee, das Angelus Novus heißt.", l: "de", es: "Hay un cuadro de Klee que se llama Angelus Novus.", ref: "Benjamin, Sobre el concepto de historia, tesis IX (1940)", nota: "Cotejado con el texto alemán en material docente de la Burg Giebichenstein (Halle).", autor: "Benjamin" },
      { o: "Es ist niemals ein Dokument der Kultur, ohne zugleich ein solches der Barbarei zu sein.", l: "de", es: "No hay documento de cultura que no sea a la vez un documento de barbarie.", ref: "Benjamin, Sobre el concepto de historia, tesis VII (1940)", nota: "Cotejado con la misma fuente.", autor: "Benjamin" }
    ],
    videos: [],
    curiosidad: "En Portbou hay hoy un monumento del artista israelí Dani Karavan, «Pasajes»: un túnel de acero que baja por el acantilado hacia el mar, en homenaje a Benjamin.",
    reflexion: "Piensa en un monumento o una fiesta de tu ciudad. ¿Qué historia cuenta? ¿Quiénes quedaron por fuera de esa historia? ¿Cómo la contarían ellos?",
    quiz: [
      { p: "¿Qué es el aura para Benjamin?", o: ["Lo único e irrepetible de una obra original", "Una luz mística", "Un color", "Una marca de ropa"], r: 0, e: "La obra de arte en la época de su reproductibilidad técnica." },
      { p: "¿Qué cuadro describe en la tesis IX?", o: ["El Angelus Novus de Paul Klee", "La Gioconda", "El grito", "Guernica"], r: 0, e: "El ángel de la historia." },
      { p: "¿Qué ve el ángel de la historia?", o: ["Ruinas que se amontonan, mientras el progreso lo empuja", "Un paraíso", "El futuro brillante", "Nada"], r: 0, e: "Crítica del progreso." },
      { p: "¿Dónde murió Benjamin en 1940?", o: ["En Portbou, en la frontera entre Francia y España", "En Nueva York", "En Berlín", "En Jerusalén"], r: 0, e: "Huyendo de los nazis." },
      { p: "¿Desde dónde propone contar la historia?", o: ["También desde los vencidos", "Solo desde los reyes", "Desde los ganadores", "Desde nadie"], r: 0, e: "Leer «a contrapelo»." }
    ]
  },
  {
    id: "fromm", seccion: "frankfurt", quien: "Erich Fromm", nombre: "Fromm: el miedo a la libertad", orig: "Escape from Freedom", l: "en", emoji: "🕊️",
    fechas: "1900 – 1980", lema: "¿Por qué huimos de ser libres?",
    bio: [
      "Erich Fromm nació en Fráncfort, fue psicoanalista y sociólogo, y trabajó en el Instituto en sus primeros años. Exiliado en Estados Unidos, publicó en 1941 El miedo a la libertad, una pregunta urgente en plena guerra: ¿por qué millones de personas apoyaron a dictadores como Hitler?",
      "Su respuesta: la modernidad nos liberó de las ataduras tradicionales (la aldea, la Iglesia, el gremio), pero nos dejó solos, ansiosos e inseguros. Esa «libertad de» puede ser tan angustiosa que preferimos huir de ella: sometiéndonos a un líder autoritario, destruyendo, o adaptándonos ciegamente a lo que todos hacen.",
      "La salida no es volver atrás, sino la «libertad para»: la libertad positiva de una persona que se une al mundo por medio del amor y del trabajo creativo. Fromm vivió más de veinte años en México (1950-1973), donde fundó el Instituto Mexicano de Psicoanálisis. Su libro El arte de amar (1956) fue un éxito mundial."
    ],
    ideas: [
      "Libertad negativa («libertad de») y libertad positiva («libertad para»).",
      "Mecanismos de huida: autoritarismo, destructividad y conformismo.",
      "El carácter social: la sociedad moldea nuestra psicología.",
      "El amor como arte que se aprende y se practica."
    ],
    frases: [
      { o: "Modern man still is anxious and tempted to surrender his freedom to dictators of all kinds", l: "en", es: "El hombre moderno sigue ansioso y tentado a entregar su libertad a dictadores de todo tipo.", ref: "Fromm, El miedo a la libertad (1941)", nota: "Cotejado con la cita en The Marginalian.", autor: "Fromm" },
      { o: "his active solidarity with all men and his spontaneous activity, love and work, which unite him again with the world", l: "en", es: "…su solidaridad activa con todos los hombres y su actividad espontánea, el amor y el trabajo, que lo unen de nuevo con el mundo.", ref: "Fromm, El miedo a la libertad (1941)", nota: "Cotejado con la misma fuente. Así describe la libertad positiva.", autor: "Fromm" }
    ],
    videos: [],
    curiosidad: "Fromm propuso distinguir entre «tener» y «ser» (¿Tener o ser?, 1976): vivir para acumular cosas o vivir para crecer como persona. ¿Qué diría de las compras compulsivas en línea?",
    reflexion: "¿Alguna vez preferiste que otros decidieran por ti para no cargar con la responsabilidad? ¿Qué te da miedo de ser libre?",
    quiz: [
      { p: "¿Qué pregunta responde El miedo a la libertad?", o: ["¿Por qué tantas personas apoyaron a dictadores?", "¿Cómo ganar dinero?", "¿Existe Dios?", "¿Qué es el tiempo?"], r: 0, e: "1941." },
      { p: "¿Qué es la «libertad para»?", o: ["La libertad positiva de unirse al mundo con amor y trabajo creativo", "Hacer lo que sea", "No tener reglas", "Obedecer"], r: 0, e: "Frente a la «libertad de»." },
      { p: "¿Cuál NO es un mecanismo de huida según Fromm?", o: ["El amor creativo", "El autoritarismo", "El conformismo", "La destructividad"], r: 0, e: "El amor es la salida, no la huida." },
      { p: "¿En qué país vivió Fromm más de veinte años?", o: ["México", "Japón", "Rusia", "Egipto"], r: 0, e: "1950-1973." },
      { p: "¿Qué libro de Fromm fue un éxito mundial en 1956?", o: ["El arte de amar", "El capital", "El ser y la nada", "La náusea"], r: 0, e: "El amor se aprende." }
    ]
  },
  {
    id: "marcuse", seccion: "frankfurt", quien: "Herbert Marcuse", nombre: "Marcuse: el hombre unidimensional", orig: "One-Dimensional Man", l: "en", emoji: "🛒",
    fechas: "1898 – 1979", lema: "Una cómoda falta de libertad",
    bio: [
      "Herbert Marcuse nació en Berlín, estudió con Heidegger en Friburgo y se unió al Instituto de Fráncfort. Se quedó en Estados Unidos después de la guerra y enseñó en varias universidades. Entre sus estudiantes estuvo la activista Angela Davis.",
      "En El hombre unidimensional (1964) sostiene que la sociedad industrial avanzada no necesita reprimir con violencia: nos domina con comodidad. Crea necesidades falsas (comprar, consumir, tener lo último) y nos da lo necesario para satisfacerlas. Así perdemos la «segunda dimensión»: la capacidad de imaginar que las cosas podrían ser de otro modo.",
      "Para Marcuse, elegir libremente entre productos o entre candidatos no basta para ser libres, si no podemos cuestionar el sistema mismo. Sus libros inspiraron a los movimientos estudiantiles de 1968 en Estados Unidos y Europa, que lo llamaron uno de sus maestros."
    ],
    ideas: [
      "Sociedad unidimensional: se pierde la capacidad de pensar alternativas.",
      "Necesidades falsas: deseos fabricados por la sociedad de consumo.",
      "Control por comodidad, no solo por represión.",
      "El Gran Rechazo: negarse a aceptar lo dado como lo único posible."
    ],
    frases: [
      { o: "A comfortable, smooth, reasonable, democratic unfreedom prevails in advanced industrial civilization", l: "en", es: "En la civilización industrial avanzada prevalece una falta de libertad cómoda, suave, razonable y democrática.", ref: "Marcuse, El hombre unidimensional, cap. 1 (1964)", nota: "Cotejado con la edición en marxists.org. Es la primera frase del capítulo.", autor: "Marcuse" },
      { o: "Free election of masters does not abolish the masters or the slaves.", l: "en", es: "La libre elección de los amos no suprime ni a los amos ni a los esclavos.", ref: "Marcuse, El hombre unidimensional, cap. 1 (1964)", nota: "Cotejado con la misma edición.", autor: "Marcuse" }
    ],
    videos: [],
    curiosidad: "En 1968, en París y en Berlín, algunos estudiantes pintaban en los muros «Marx, Mao, Marcuse». Marcuse decía que nunca había querido ser el líder de nadie.",
    reflexion: "Haz una lista de tres cosas que «necesitas». ¿Las necesitas de verdad, o alguien te enseñó a desearlas? ¿Cómo lo sabes?",
    quiz: [
      { p: "¿Qué describe El hombre unidimensional?", o: ["Una sociedad que domina con comodidad y consumo", "Un hombre de una sola dimensión física", "Un cómic", "La geometría"], r: 0, e: "1964." },
      { p: "¿Qué son las necesidades falsas?", o: ["Deseos fabricados por la sociedad de consumo", "Necesidades biológicas", "Mentiras", "Enfermedades"], r: 0, e: "Comprar lo último." },
      { p: "¿Qué dimensión se pierde?", o: ["La capacidad de imaginar que las cosas podrían ser de otro modo", "La altura", "El tiempo", "La memoria"], r: 0, e: "La dimensión crítica." },
      { p: "¿A qué movimientos inspiró Marcuse?", o: ["A los movimientos estudiantiles de 1968", "A las Cruzadas", "A la Revolución francesa", "A ninguno"], r: 0, e: "«Marx, Mao, Marcuse»." },
      { p: "¿Quién fue alumna de Marcuse?", o: ["Angela Davis", "Hannah Arendt", "Simone de Beauvoir", "Edith Stein"], r: 0, e: "Activista estadounidense." }
    ]
  },
  {
    id: "habermas", seccion: "frankfurt", quien: "Jürgen Habermas", nombre: "Habermas: la fuerza del mejor argumento", orig: "Theorie des kommunikativen Handelns", l: "es", emoji: "🗣️",
    fechas: "1929 – 2026", lema: "Dialogar sin coacción",
    bio: [
      "Jürgen Habermas fue el gran heredero de la Escuela de Fráncfort. De adolescente vivió el final del nazismo, y dedicó su vida a pensar cómo construir una democracia que no volviera a caer en la barbarie. Fue profesor en Fráncfort y director de un instituto Max Planck en Starnberg. Murió en marzo de 2026, a los 96 años.",
      "A diferencia de Adorno y Horkheimer, Habermas no creía que la razón moderna estuviera perdida. Distinguió la razón instrumental (que busca éxito y eficacia) de la razón comunicativa: la que usamos cuando intentamos entendernos con otros dando razones. Su obra mayor es Teoría de la acción comunicativa (1981).",
      "Para él, una norma es justa si todos los afectados podrían aceptarla en un diálogo libre, donde nadie es excluido ni presionado y solo cuenta la fuerza del mejor argumento. También estudió la esfera pública: los cafés, periódicos y espacios donde los ciudadanos discuten los asuntos comunes."
    ],
    ideas: [
      "Razón comunicativa: entenderse dando razones, no imponiéndose.",
      "Ética del discurso: es válida la norma que todos los afectados podrían aceptar.",
      "La «fuerza sin coacción del mejor argumento».",
      "La esfera pública como corazón de la democracia."
    ],
    frases: [
      { o: "Theorie des kommunikativen Handelns (1981)", l: "es", es: "En un diálogo libre, lo único que debe convencer es la coacción sin coacciones del mejor argumento.", ref: "Habermas, idea del «zwangloser Zwang des besseren Arguments» (resumen)", nota: "Resumen de una expresión famosa de Habermas; no cotejamos el pasaje exacto." },
      { o: "Faktizität und Geltung (1992)", l: "es", es: "Son válidas solo las normas de acción que todos los posibles afectados podrían aceptar como participantes en discursos racionales.", ref: "Habermas, Facticidad y validez (1992), principio del discurso (resumen)", nota: "Resumen fiel del «principio D»; la Stanford Encyclopedia lo formula de modo semejante." }
    ],
    videos: [],
    curiosidad: "Habermas nació con labio leporino y tuvo que operarse de niño; él mismo contó que esa experiencia le hizo sentir pronto lo importante que es la comunicación y lo doloroso que es no ser entendido.",
    reflexion: "Recuerda una discusión en tu curso o en tu familia. ¿Ganó el mejor argumento, o el que gritó más fuerte, el que tenía más poder o el más popular?",
    quiz: [
      { p: "¿Qué es la razón comunicativa?", o: ["Entenderse con otros dando razones", "Hablar mucho", "Usar redes sociales", "Ganar discusiones a gritos"], r: 0, e: "Teoría de la acción comunicativa (1981)." },
      { p: "Según la ética del discurso, una norma es válida si…", o: ["Todos los afectados podrían aceptarla en un diálogo libre", "La decide el más fuerte", "Es antigua", "La dice la televisión"], r: 0, e: "Principio del discurso." },
      { p: "¿Qué debe convencer en un diálogo libre?", o: ["El mejor argumento", "El más rico", "El más popular", "El que grita"], r: 0, e: "Sin coacción." },
      { p: "¿Qué es la esfera pública?", o: ["Los espacios donde los ciudadanos discuten los asuntos comunes", "Un planeta", "Una pelota", "El Congreso solamente"], r: 0, e: "Cafés, periódicos, foros." },
      { p: "¿En qué año murió Habermas?", o: ["2026", "1969", "1940", "2000"], r: 0, e: "A los 96 años." }
    ]
  },

  /* ============================ NÚMERO 2: PENSAMIENTO FRANCÉS ============================ */
  {
    id: "barthes", seccion: "poses", quien: "Roland Barthes", nombre: "Barthes: la muerte del autor", orig: "La mort de l'auteur", l: "fr", emoji: "✒️",
    fechas: "1915 – 1980", lema: "El nacimiento del lector",
    bio: [
      "Roland Barthes fue un crítico y semiólogo francés: estudiaba los signos de la vida diaria. En Mitologías (1957) analizó la lucha libre, los anuncios de detergente, el bistec con papas fritas o el nuevo Citroën como si fueran mitos modernos que hacen pasar por «natural» lo que es una construcción cultural.",
      "En 1967 publicó un ensayo provocador: «La muerte del autor». Durante siglos se explicó una obra por la vida y las intenciones de su autor. Barthes dice: un texto es un tejido de citas de mil culturas, y su unidad no está en quien lo escribió, sino en quien lo lee.",
      "No se trata de matar a nadie, sino de liberar al lector: cada lectura produce sentido. Barthes enseñó en el Collège de France desde 1977 y murió en 1980, atropellado por una camioneta de lavandería cuando cruzaba una calle de París."
    ],
    ideas: [
      "Semiología: estudiar los signos y mitos de la vida cotidiana.",
      "Mito: hacer pasar por natural lo que es cultural.",
      "La muerte del autor: el sentido no depende solo de la intención del autor.",
      "El texto como tejido de citas; el lector produce el sentido."
    ],
    frases: [
      { o: "La naissance du lecteur doit se payer de la mort de l'Auteur.", l: "fr", es: "El nacimiento del lector debe pagarse con la muerte del Autor.", ref: "Barthes, «La muerte del autor» (1967), en El susurro del lenguaje", nota: "Cotejado con el dossier de textos de la Academia de Grenoble. Es la última frase del ensayo.", autor: "Barthes" },
      { o: "L'unité d'un texte n'est pas dans son origine, mais dans sa destination", l: "fr", es: "La unidad de un texto no está en su origen, sino en su destino.", ref: "Barthes, «La muerte del autor» (1967)", nota: "Cotejado con la misma fuente.", autor: "Barthes" }
    ],
    videos: [],
    curiosidad: "En Mitologías, Barthes analiza una portada de la revista Paris Match: un joven soldado negro saluda a la bandera francesa. La imagen, dice, «cuenta» sin palabras un mito: que el imperio colonial francés era bueno para todos.",
    reflexion: "Escoge una canción que te guste. ¿Lo que significa para ti es lo mismo que quiso decir el artista? ¿Importa? ¿Quién tiene la última palabra?",
    quiz: [
      { p: "¿Qué estudia la semiología?", o: ["Los signos", "Las semillas", "Los planetas", "Los números"], r: 0, e: "Mitologías (1957)." },
      { p: "¿Qué propone «La muerte del autor»?", o: ["Que el sentido de un texto se produce en la lectura", "Que hay que matar a los escritores", "Que no hay que leer", "Que el autor siempre tiene razón"], r: 0, e: "1967." },
      { p: "Según Barthes, la unidad de un texto está en…", o: ["Su destino, el lector", "Su origen, el autor", "Su precio", "Su portada"], r: 0, e: "La muerte del autor." },
      { p: "¿Qué hace un mito moderno, según Barthes?", o: ["Hace pasar por natural lo que es cultural", "Cuenta historias de dioses", "Es siempre falso", "No existe"], r: 0, e: "Mitologías." },
      { p: "¿Dónde enseñó Barthes desde 1977?", o: ["En el Collège de France", "En Harvard", "En Fráncfort", "En Oxford"], r: 0, e: "París." }
    ]
  },
  {
    id: "foucault", seccion: "poses", quien: "Michel Foucault", nombre: "Foucault: vigilar y castigar", orig: "Surveiller et punir", l: "fr", emoji: "👁️",
    fechas: "1926 – 1984", lema: "La visibilidad es una trampa",
    bio: [
      "Michel Foucault nació en Poitiers y fue uno de los pensadores más influyentes del siglo XX. Investigó la historia de la locura, de la clínica, de la sexualidad y de las prisiones para mostrar que muchas cosas que parecen naturales o eternas tienen una historia, y que el saber y el poder van siempre juntos.",
      "En Vigilar y castigar (1975) estudia el panóptico, una cárcel ideal diseñada por Jeremy Bentham: una torre central desde la que un vigilante puede ver todas las celdas sin ser visto. Como los presos nunca saben si los miran, terminan vigilándose a sí mismos. El poder funciona solo.",
      "Foucault mostró que esta lógica se extendió a escuelas, fábricas, cuarteles y hospitales: horarios, filas, exámenes, registros. Es el poder disciplinario, que no solo prohíbe, sino que produce cuerpos dóciles y útiles. Y donde hay poder, decía, también hay resistencias."
    ],
    ideas: [
      "Saber y poder van juntos.",
      "El panóptico: ser visto sin ver hace que nos vigilemos a nosotros mismos.",
      "Poder disciplinario: horarios, exámenes y registros que producen cuerpos dóciles.",
      "El poder no solo reprime: produce comportamientos e identidades."
    ],
    frases: [
      { o: "La visibilité est un piège.", l: "fr", es: "La visibilidad es una trampa.", ref: "Foucault, Vigilar y castigar, III, cap. 3 (1975)", nota: "Cotejado con el extracto en un dossier de la Academia de Besançon.", autor: "Foucault" },
      { o: "induire chez le détenu un état conscient et permanent de visibilité", l: "fr", es: "…inducir en el detenido un estado consciente y permanente de visibilidad.", ref: "Foucault, Vigilar y castigar, III, cap. 3 (1975)", nota: "Cotejado con la misma fuente. Es, dice Foucault, el efecto mayor del panóptico.", autor: "Foucault" }
    ],
    videos: [],
    curiosidad: "Hoy muchos investigadores hablan de un «panóptico digital»: cámaras, celulares y redes sociales registran lo que hacemos. La diferencia: ahora muchas veces nos exhibimos voluntariamente. (Recuerda el panóptico de Bentham en la app UTILIDAD.)",
    reflexion: "¿Cambias tu comportamiento cuando crees que te están mirando (una cámara, el profe, tus seguidores)? ¿En qué lugares de tu colegio funciona algo parecido al panóptico?",
    quiz: [
      { p: "¿Qué es el panóptico?", o: ["Una cárcel con una torre central para ver todas las celdas sin ser visto", "Un telescopio", "Una panadería", "Un museo"], r: 0, e: "Diseño de Bentham, analizado por Foucault." },
      { p: "¿Por qué los presos del panóptico se vigilan a sí mismos?", o: ["Porque nunca saben si los están mirando", "Porque les pagan", "Porque son buenos", "No se vigilan"], r: 0, e: "La visibilidad es una trampa." },
      { p: "¿Qué produce el poder disciplinario?", o: ["Cuerpos dóciles y útiles", "Libertad total", "Caos", "Nada"], r: 0, e: "Escuelas, fábricas, cuarteles." },
      { p: "¿Qué relación hay entre saber y poder para Foucault?", o: ["Van juntos", "Son enemigos", "No tienen relación", "El saber elimina el poder"], r: 0, e: "Saber/poder." },
      { p: "¿En qué año publicó Vigilar y castigar?", o: ["1975", "1848", "1900", "2010"], r: 0, e: "Surveiller et punir." }
    ]
  },
  {
    id: "derrida", seccion: "poses", quien: "Jacques Derrida", nombre: "Derrida: deconstruir", orig: "De la grammatologie", l: "fr", emoji: "🧩",
    fechas: "1930 – 2004", lema: "No hay fuera-del-texto",
    bio: [
      "Jacques Derrida nació en El Biar, cerca de Argel, cuando Argelia era colonia francesa. De niño fue expulsado de su colegio por las leyes antisemitas del régimen de Vichy. Estudió y enseñó en París, y en 1967 publicó tres libros que lo hicieron famoso, entre ellos De la gramatología.",
      "Su método se llama deconstrucción. Derrida observa que el pensamiento occidental está lleno de parejas de opuestos donde un término vale más que el otro: habla/escritura, razón/emoción, hombre/mujer, presencia/ausencia, civilizado/salvaje. Deconstruir es mostrar que esa jerarquía no es natural, que cada término depende del otro, y desestabilizarla.",
      "Su frase más citada, «no hay fuera-del-texto», no significa que solo existan libros, sino que nunca accedemos a la realidad sin pasar por el lenguaje, la interpretación y el contexto. Inventó también la palabra «différance»: el sentido nunca está presente del todo; siempre se difiere, remite a otras palabras."
    ],
    ideas: [
      "Deconstrucción: desarmar las jerarquías de los opuestos.",
      "Los binarismos (habla/escritura, hombre/mujer) no son naturales.",
      "«No hay fuera-del-texto»: todo se interpreta desde un contexto.",
      "Différance: el sentido siempre se aplaza y remite a otros signos."
    ],
    frases: [
      { o: "Il n'y a pas de hors-texte.", l: "fr", es: "No hay fuera-del-texto.", ref: "Derrida, De la gramatología, II parte, cap. 2 (1967)", nota: "Cotejado con la cita en un artículo académico de PhilArchive (que remite a la p. 158 de la traducción inglesa).", autor: "Derrida" },
      { o: "La différance (1968)", l: "es", es: "La «différance», con a, no es ni una palabra ni un concepto: nombra el movimiento por el cual el sentido se difiere y se distingue de otros signos.", ref: "Derrida, «La différance» (1968) (resumen)", nota: "Resumen de la idea central de la conferencia; no es cita literal." }
    ],
    videos: [],
    curiosidad: "«Différance» y «différence» suenan igual en francés: solo se distinguen por escrito. Derrida eligió esa palabra justamente para mostrar que la escritura no es una simple copia del habla.",
    reflexion: "Piensa en la pareja «normal/raro» en tu colegio. ¿Quién decide qué es lo normal? ¿Podría existir lo «normal» sin lo «raro»? Eso es empezar a deconstruir.",
    quiz: [
      { p: "¿Qué es deconstruir para Derrida?", o: ["Mostrar que las jerarquías de los opuestos no son naturales", "Destruir edificios", "Reciclar", "Hacer resúmenes"], r: 0, e: "De la gramatología (1967)." },
      { p: "¿Qué significa «no hay fuera-del-texto»?", o: ["Que no accedemos a la realidad sin interpretación y contexto", "Que solo existen libros", "Que no hay que salir", "Que el texto es falso"], r: 0, e: "Frase muy malinterpretada." },
      { p: "¿Dónde nació Derrida?", o: ["Cerca de Argel, en Argelia", "En Berlín", "En Nueva York", "En Roma"], r: 0, e: "El Biar, 1930." },
      { p: "¿Qué pareja de opuestos analiza Derrida?", o: ["Habla/escritura", "Fútbol/baloncesto", "Café/té", "Norte/sur solamente"], r: 0, e: "Y muchas más." },
      { p: "¿Qué palabra inventó Derrida?", o: ["Différance", "Paradigma", "Panóptico", "Simulacro"], r: 0, e: "Con a." }
    ]
  },
  {
    id: "butler", seccion: "poses", quien: "Judith Butler", nombre: "Butler: el género como actuación", orig: "Gender Trouble", l: "en", emoji: "🎭",
    fechas: "1956 –", lema: "Lo que hacemos nos hace",
    bio: [
      "Judith Butler (Estados Unidos, 1956) ha enseñado filosofía durante décadas en la Universidad de California en Berkeley. Leyó a Beauvoir, Foucault, Derrida y Austin (sí, el de los actos de habla de la app LENGUAJE) para preguntarse: ¿qué es el género?",
      "En El género en disputa (1990) propone que el género no es una esencia interior que luego se expresa, sino algo performativo: se produce repitiendo actos, gestos, palabras y estilos que la sociedad reconoce como «masculinos» o «femeninos». Lo que hacemos, una y otra vez, nos hace.",
      "Como toda repetición puede variar, las normas no son eternas: pueden desplazarse y cambiar. Butler también ha escrito sobre las vidas «precarias», las que una sociedad no llora ni protege. Sus ideas han sido muy influyentes y también muy debatidas; conocer el argumento es la base para discutirlo con rigor."
    ],
    ideas: [
      "Performatividad: el género se produce al repetir actos y normas.",
      "No hay una esencia previa detrás de las expresiones de género.",
      "Las normas pueden desplazarse porque dependen de la repetición.",
      "Vidas precarias: ¿qué vidas cuenta una sociedad como dignas de duelo?"
    ],
    frases: [
      { o: "There is no gender identity behind the expressions of gender", l: "en", es: "No hay identidad de género detrás de las expresiones de género.", ref: "Butler, El género en disputa, cap. 1 (1990)", nota: "Cotejado con la cita en material docente de la Universidad de Boston. La frase continúa en el libro; aquí va solo su primera parte.", autor: "Butler" },
      { o: "Gender Trouble (1990)", l: "es", es: "El género es la repetición estilizada de actos: no lo que somos, sino algo que hacemos y que, al hacerlo, nos constituye.", ref: "Butler, El género en disputa (1990) (resumen)", nota: "Resumen de la tesis central; no es cita literal." }
    ],
    videos: [],
    curiosidad: "Butler toma la palabra «performativo» de J. L. Austin: así como decir «sí, acepto» en una boda hace el matrimonio, repetir ciertas normas hace el género. Las apps de esta serie se conectan.",
    reflexion: "¿Qué gestos, colores, juegos o palabras te enseñaron que eran «de niños» o «de niñas»? ¿Quién lo decidió? (Escucha con respeto las opiniones distintas de tus compañeros.)",
    quiz: [
      { p: "¿Qué significa que el género es performativo para Butler?", o: ["Que se produce al repetir actos y normas", "Que es una obra de teatro falsa", "Que no existe", "Que es solo biológico"], r: 0, e: "El género en disputa (1990)." },
      { p: "¿De qué filósofo toma Butler la palabra «performativo»?", o: ["J. L. Austin", "Platón", "Kant", "Popper"], r: 0, e: "Actos de habla." },
      { p: "¿Por qué las normas de género pueden cambiar, según Butler?", o: ["Porque dependen de la repetición, que puede variar", "Porque lo dice la ley", "No pueden cambiar", "Por la moda"], r: 0, e: "Desplazamiento de las normas." },
      { p: "¿Dónde enseñó Butler durante décadas?", o: ["En la Universidad de California en Berkeley", "En la Sorbona", "En Fráncfort", "En Oxford"], r: 0, e: "Estados Unidos." },
      { p: "¿Qué son las vidas «precarias»?", o: ["Las que una sociedad no protege ni llora", "Las de los ricos", "Las de los animales", "Las de los famosos"], r: 0, e: "Vida precaria (2004)." }
    ]
  },

  /* ============================ NÚMERO 3: POSMODERNIDAD ============================ */
  {
    id: "lyotard", seccion: "posmo", quien: "Jean-François Lyotard", nombre: "Lyotard: el fin de los grandes relatos", orig: "La condition postmoderne", l: "en", emoji: "📚",
    fechas: "1924 – 1998", lema: "Incredulidad ante los metarrelatos",
    bio: [
      "Jean-François Lyotard fue profesor en Argelia, militante político y luego profesor de filosofía en la Universidad de París VIII. En 1979 el gobierno de Quebec (Canadá) le encargó un informe sobre el saber en las sociedades más desarrolladas. Así nació La condición posmoderna, el libro que hizo popular la palabra «posmoderno».",
      "La modernidad, dice Lyotard, se legitimaba con grandes relatos o metarrelatos: historias que daban sentido a todo, como el progreso de la razón que nos hará libres, o la emancipación de los trabajadores, o la ciencia que traerá la felicidad. Después de las guerras, los campos de exterminio y los gulags, ya no creemos en esas promesas totales.",
      "Lo posmoderno es esa incredulidad. En su lugar quedan muchos pequeños relatos, juegos de lenguaje distintos (Wittgenstein otra vez) que no pueden unificarse. Lyotard ve en ello un riesgo, que el saber se mida solo por su eficacia y su rentabilidad, y una oportunidad: respetar la diferencia."
    ],
    ideas: [
      "Metarrelatos: grandes historias que pretenden explicarlo y justificarlo todo.",
      "Lo posmoderno es la incredulidad ante los metarrelatos.",
      "Pequeños relatos y juegos de lenguaje múltiples.",
      "Riesgo: medir el saber solo por su rendimiento."
    ],
    frases: [
      { o: "I define postmodern as incredulity toward metanarratives.", l: "en", es: "Defino lo posmoderno como la incredulidad ante los metarrelatos.", ref: "Lyotard, La condición posmoderna, introducción (1979), trad. inglesa pp. xxiii-xxiv", nota: "Cotejado en la traducción inglesa citada por la Stanford Encyclopedia of Philosophy (el original es francés).", autor: "Lyotard" },
      { o: "La condition postmoderne (1979)", l: "es", es: "El saber ya no se pregunta «¿es verdadero?» ni «¿es justo?», sino cada vez más «¿para qué sirve?» y «¿se puede vender?».", ref: "Lyotard, La condición posmoderna (resumen)", nota: "Resumen de su análisis de la legitimación del saber por el rendimiento." }
    ],
    videos: [],
    curiosidad: "La condición posmoderna fue un informe encargado por el Consejo de Universidades de Quebec. ¡Uno de los libros de filosofía más discutidos del siglo nació como un documento técnico!",
    reflexion: "¿Crees en algún «gran relato» que lo explique todo (la ciencia, una religión, una ideología, el éxito personal)? ¿O vives entre muchos pequeños relatos? ¿Qué se gana y qué se pierde?",
    quiz: [
      { p: "¿Cómo define Lyotard lo posmoderno?", o: ["Como la incredulidad ante los metarrelatos", "Como lo más nuevo", "Como el arte moderno", "Como el futuro"], r: 0, e: "La condición posmoderna (1979)." },
      { p: "¿Qué es un metarrelato?", o: ["Una gran historia que pretende explicarlo y justificarlo todo", "Un cuento corto", "Un chiste", "Una novela"], r: 0, e: "El progreso, la emancipación…" },
      { p: "¿Quién encargó La condición posmoderna?", o: ["El gobierno de Quebec (Canadá)", "La ONU", "Una editorial", "Nadie"], r: 0, e: "Un informe sobre el saber." },
      { p: "¿Qué riesgo ve Lyotard en el saber posmoderno?", o: ["Medirlo solo por su eficacia y rentabilidad", "Que desaparezcan los libros", "Que todo sea verdad", "Ninguno"], r: 0, e: "Legitimación por el rendimiento." },
      { p: "¿Qué quedan tras los grandes relatos?", o: ["Muchos pequeños relatos", "Nada", "Un solo relato", "Las matemáticas"], r: 0, e: "Juegos de lenguaje múltiples." }
    ]
  },
  {
    id: "baudrillard", seccion: "posmo", quien: "Jean Baudrillard", nombre: "Baudrillard: el simulacro", orig: "Simulacres et simulation", l: "en", emoji: "🪞",
    fechas: "1929 – 2007", lema: "El desierto de lo real",
    bio: [
      "Jean Baudrillard nació en Reims y fue sociólogo y filósofo. Estudió la sociedad de consumo y los medios de comunicación, y llegó a una tesis inquietante: vivimos rodeados de copias, imágenes y signos que ya no remiten a nada real.",
      "En Simulacros y simulación (1981) distingue etapas: primero la imagen refleja la realidad; luego la deforma; luego oculta que falta la realidad; y al final ya no tiene relación con ninguna realidad: es un simulacro puro. Lo llamó lo hiperreal: algo «más real que lo real», como un parque temático, una foto con filtros o un mundo virtual.",
      "Su ejemplo famoso es Disneylandia: se presenta como imaginaria para hacernos creer que el resto del país es real. Baudrillard también provocó al escribir que la Guerra del Golfo de 1991 «no tuvo lugar»: no negaba las muertes, sino que criticaba una guerra vivida por el público como un espectáculo televisado."
    ],
    ideas: [
      "Simulacro: una copia sin original.",
      "Hiperrealidad: lo simulado se vuelve más real que lo real.",
      "Los medios y el consumo producen signos que reemplazan la realidad.",
      "El espectáculo: vivir los acontecimientos como imágenes."
    ],
    frases: [
      { o: "The simulacrum is never that which conceals the truth--it is the truth which conceals that there is none.", l: "en", es: "El simulacro nunca es lo que oculta la verdad: es la verdad la que oculta que no hay ninguna.", ref: "Baudrillard, Simulacros y simulación (1981), epígrafe", nota: "Cotejado con la traducción inglesa en material de la Universidad de Stanford (el original es francés). Baudrillard atribuye el epígrafe al Eclesiastés, pero no está en ese libro bíblico: es suyo.", autor: "Baudrillard" },
      { o: "The desert of the real itself.", l: "en", es: "El desierto de lo real mismo.", ref: "Baudrillard, Simulacros y simulación (1981)", nota: "Cotejado con la misma fuente. La película Matrix (1999) retomó la frase: «Bienvenido al desierto de lo real».", autor: "Baudrillard" }
    ],
    videos: [],
    curiosidad: "En la película Matrix (1999), Neo esconde discos en un libro hueco de Simulacros y simulación. Baudrillard dijo después que la película había entendido mal su teoría.",
    reflexion: "Compara tu cara en una foto con filtro y tu cara en el espejo. ¿Cuál te parece más «real»? ¿Por qué a veces preferimos la versión simulada?",
    quiz: [
      { p: "¿Qué es un simulacro para Baudrillard?", o: ["Una copia sin original que ya no remite a ninguna realidad", "Un simulacro de incendio", "Una mentira", "Una foto antigua"], r: 0, e: "Simulacros y simulación (1981)." },
      { p: "¿Qué es lo hiperreal?", o: ["Lo simulado que se vuelve «más real que lo real»", "Lo muy grande", "Lo natural", "Lo antiguo"], r: 0, e: "Parques temáticos, filtros." },
      { p: "¿Qué película usó la frase «el desierto de lo real»?", o: ["Matrix", "Titanic", "Toy Story", "Encanto"], r: 0, e: "1999." },
      { p: "¿Qué ejemplo usa Baudrillard para la hiperrealidad?", o: ["Disneylandia", "Las pirámides", "El Partenón", "Un bosque"], r: 0, e: "Se presenta como imaginaria." },
      { p: "¿Qué criticaba al decir que la Guerra del Golfo «no tuvo lugar»?", o: ["Que la guerra se vivió como espectáculo televisado", "Que no murió nadie", "Que era un videojuego", "Nada"], r: 0, e: "Provocación crítica." }
    ]
  },
  {
    id: "bauman", seccion: "posmo", quien: "Zygmunt Bauman", nombre: "Bauman: la modernidad líquida", orig: "Liquid Modernity", l: "es", emoji: "💧",
    fechas: "1925 – 2017", lema: "Nada conserva su forma",
    bio: [
      "Zygmunt Bauman nació en Poznań (Polonia) en una familia judía. Huyó de los nazis, luchó en la Segunda Guerra Mundial y fue profesor en Varsovia, hasta que en 1968 una campaña antisemita del gobierno comunista lo obligó a exiliarse. Enseñó en la Universidad de Leeds (Inglaterra) desde 1971.",
      "En Modernidad líquida (2000) compara dos épocas. La modernidad «sólida» buscaba estructuras firmes: un trabajo para toda la vida, una sola pareja, instituciones estables. La modernidad «líquida» es la de hoy: todo cambia de forma rápidamente, como el agua, que no conserva ninguna forma por mucho tiempo.",
      "Empleos temporales, amores líquidos que se conectan y desconectan como en una red, identidades que se rediseñan, consumo que nunca se sacia. Bauman no lo celebra: ve libertad, pero también miedo, soledad e incertidumbre, sobre todo para los más pobres."
    ],
    ideas: [
      "Modernidad sólida frente a modernidad líquida.",
      "Lo líquido: nada conserva su forma por mucho tiempo.",
      "Amor líquido: vínculos que se conectan y desconectan.",
      "Incertidumbre y miedo como experiencia contemporánea."
    ],
    frases: [
      { o: "Liquid Modernity (2000), prólogo", l: "es", es: "Los fluidos se mueven con facilidad: fluyen, se derraman, gotean, se filtran. No conservan una forma por mucho tiempo.", ref: "Bauman, Modernidad líquida, prólogo (2000) (resumen)", nota: "Paráfrasis del prólogo, cotejada con la traducción portuguesa (Zahar) en material de la Universidad Federal de Río de Janeiro, no con el original inglés." },
      { o: "Liquid Love (2003)", l: "es", es: "En la era de las redes, las relaciones tienden a ser «conexiones»: tan fáciles de hacer como de deshacer con un clic.", ref: "Bauman, Amor líquido (2003) (resumen)", nota: "Resumen de una idea central del libro." }
    ],
    videos: [],
    curiosidad: "Bauman escribió la mayor parte de su obra después de jubilarse en Leeds, en 1990, y siguió dando conferencias hasta poco antes de morir, a los 91 años.",
    reflexion: "¿Qué cosas de tu vida son «sólidas» y cuáles «líquidas» (amistades, gustos, planes, identidad)? ¿Te da libertad o ansiedad que todo cambie tan rápido?",
    quiz: [
      { p: "¿Qué caracteriza a la modernidad líquida?", o: ["Que nada conserva su forma por mucho tiempo", "Que hay mucha agua", "Que todo es estable", "Que no hay tecnología"], r: 0, e: "Modernidad líquida (2000)." },
      { p: "¿Cómo era la modernidad «sólida»?", o: ["Con estructuras firmes: trabajos y vínculos para toda la vida", "Hecha de piedra", "Sin reglas", "Digital"], r: 0, e: "La contraparte." },
      { p: "¿Qué es el amor líquido?", o: ["Vínculos que se conectan y desconectan fácilmente", "Un perfume", "Un amor muy intenso", "Un poema"], r: 0, e: "Amor líquido (2003)." },
      { p: "¿Por qué se exilió Bauman de Polonia en 1968?", o: ["Por una campaña antisemita del gobierno comunista", "Por turismo", "Por trabajo", "No se exilió"], r: 0, e: "Se fue a Leeds." },
      { p: "¿Qué ve Bauman en lo líquido, además de libertad?", o: ["Miedo, soledad e incertidumbre", "Solo alegría", "Riqueza para todos", "Nada"], r: 0, e: "Sobre todo para los más pobres." }
    ]
  },
  {
    id: "han", seccion: "posmo", quien: "Byung-Chul Han", nombre: "Han: la sociedad del cansancio", orig: "Müdigkeitsgesellschaft", l: "de", emoji: "🔋",
    fechas: "1959 –", lema: "Del «debes» al «puedes»",
    bio: [
      "Byung-Chul Han nació en Seúl (Corea del Sur), estudió metalurgia y luego se fue a Alemania a estudiar filosofía. Escribe en alemán libros muy breves que se leen en todo el mundo, y es profesor en la Universidad de las Artes de Berlín.",
      "En La sociedad del cansancio (2010) dialoga con Foucault: la sociedad disciplinaria de cárceles y fábricas decía «¡debes!» y producía locos y criminales. La sociedad de hoy dice «¡puedes!», «¡tú puedes lograrlo todo!», y produce personas agotadas, deprimidas, con burnout. Ya no nos explota un amo: nos explotamos a nosotros mismos creyendo que somos libres.",
      "Han habla de una violencia de la positividad: exceso de rendimiento, de producción, de comunicación, de estímulos. Propone recuperar la contemplación, el aburrimiento profundo, el tiempo libre de verdad: saber decir que no."
    ],
    ideas: [
      "De la sociedad disciplinaria («debes») a la sociedad del rendimiento («puedes»).",
      "Autoexplotación: el sujeto se explota creyéndose libre.",
      "Violencia de la positividad: exceso de rendimiento y comunicación.",
      "Recuperar la contemplación y el aburrimiento profundo."
    ],
    frases: [
      { o: "Die Gewalt der Positivität, die von der Überproduktion, Überleistung oder Überkommunikation herrührt", l: "de", es: "La violencia de la positividad, que proviene de la superproducción, el superrendimiento o la supercomunicación…", ref: "Han, La sociedad del cansancio, p. 12 (2010)", nota: "Cotejado con el extracto publicado por la editorial Matthes & Seitz. Es un fragmento de una frase más larga.", autor: "Han" },
      { o: "Müdigkeitsgesellschaft (2010)", l: "es", es: "El sujeto del rendimiento se explota a sí mismo hasta quemarse: es a la vez verdugo y víctima.", ref: "Han, La sociedad del cansancio (resumen)", nota: "Resumen de la tesis central; no es cita literal." }
    ],
    videos: [],
    curiosidad: "Han casi no da entrevistas en video, no usa redes sociales y dice que cultiva un jardín en Berlín. Escribió un libro sobre eso: Loa a la tierra (2018).",
    reflexion: "¿Sientes la presión de rendir siempre: notas, deportes, seguidores, «ser tu mejor versión»? ¿Quién te exige? ¿Tú mismo? ¿Cuándo fue la última vez que te aburriste de verdad?",
    quiz: [
      { p: "¿Qué dice la sociedad del rendimiento, según Han?", o: ["«¡Tú puedes!»", "«¡Debes obedecer!»", "«¡No hagas nada!»", "«¡Calla!»"], r: 0, e: "La sociedad del cansancio (2010)." },
      { p: "¿Qué es la autoexplotación?", o: ["Explotarse a sí mismo creyéndose libre", "Explotar a otros", "Hacer ejercicio", "Ahorrar"], r: 0, e: "Verdugo y víctima a la vez." },
      { p: "¿Con qué filósofo dialoga Han sobre la sociedad disciplinaria?", o: ["Foucault", "Platón", "Kant", "Turing"], r: 0, e: "Del «debes» al «puedes»." },
      { p: "¿Qué propone Han recuperar?", o: ["La contemplación y el aburrimiento profundo", "Más productividad", "Más redes", "Nada"], r: 0, e: "Saber decir que no." },
      { p: "¿Dónde nació Han?", o: ["En Seúl, Corea del Sur", "En Berlín", "En Tokio", "En París"], r: 0, e: "1959." }
    ]
  }
];

const CRONO = [
  { t: "Se funda el Instituto de Investigación Social de Fráncfort", a: 1923 }, { t: "Horkheimer escribe «Teoría tradicional y teoría crítica»", a: 1937 },
  { t: "Benjamin escribe las tesis sobre la historia y muere en Portbou", a: 1940 }, { t: "Fromm publica El miedo a la libertad", a: 1941 },
  { t: "Adorno y Horkheimer publican Dialéctica de la Ilustración", a: 1947 }, { t: "Barthes publica Mitologías", a: 1957 },
  { t: "Marcuse publica El hombre unidimensional", a: 1964 }, { t: "Barthes publica «La muerte del autor»; Derrida, De la gramatología", a: 1967 },
  { t: "Foucault publica Vigilar y castigar", a: 1975 }, { t: "Lyotard publica La condición posmoderna", a: 1979 },
  { t: "Baudrillard publica Simulacros y simulación; Habermas, Teoría de la acción comunicativa", a: 1981 }, { t: "Butler publica El género en disputa", a: 1990 },
  { t: "Bauman publica Modernidad líquida", a: 2000 }, { t: "Han publica La sociedad del cansancio", a: 2010 }
];

const LUGARES = [
  { n: "Fráncfort", x: 61.2, y: 34.7, d: "Aquí se fundó en 1923 el Instituto de Investigación Social, cuna de la Escuela de Fráncfort. Horkheimer lo dirigió desde 1930 y lo refundó aquí después de la guerra.", p: "horkheimer" },
  { n: "Ginebra", x: 50.6, y: 59.3, lado: "der", d: "Cuando los nazis cerraron el Instituto en 1933, Horkheimer lo trasladó a su oficina de Ginebra; en 1934 siguió hacia Nueva York.", p: "horkheimer" },
  { n: "Friburgo", x: 57.7, y: 48.0, lado: "izq", d: "Marcuse estudió aquí con Heidegger (1928-1932) antes de unirse al Instituto de Fráncfort.", p: "marcuse" },
  { n: "Starnberg", x: 72.2, y: 48.0, d: "Junto a este lago bávaro, Habermas dirigió un instituto Max Planck (1971-1983).", p: "habermas" },
  { n: "Berlín", x: 80.8, y: 19.4, lado: "izq", d: "Ciudad natal de Benjamin y de Marcuse. Hoy Byung-Chul Han enseña aquí, en la Universidad de las Artes.", p: "han" },
  { n: "Portbou", x: 38.1, y: 83.1, lado: "izq", d: "Pueblo de la frontera entre Francia y España donde murió Walter Benjamin en septiembre de 1940, huyendo de los nazis.", p: "benjamin" },
  { n: "París", x: 34.8, y: 42.5, lado: "izq", d: "Benjamin vivió aquí su exilio. Aquí enseñaron Barthes y Foucault (Collège de France), Derrida (Escuela Normal Superior) y Lyotard (Universidad de París VIII).", p: "lyotard" },
  { n: "Cherburgo", x: 18.2, y: 37.6, lado: "izq", dy: -2.4, d: "Puerto de Normandía donde nació Roland Barthes en 1915.", p: "barthes" },
  { n: "Poitiers", x: 26.4, y: 56.9, lado: "izq", d: "Ciudad natal de Michel Foucault (1926), hijo de un cirujano.", p: "foucault" },
  { n: "Reims", x: 41.8, y: 40.0, d: "Ciudad natal de Jean Baudrillard (1929), hijo de funcionarios y nieto de campesinos.", p: "baudrillard" },
  { n: "Leeds", x: 18.5, y: 11.4, d: "Bauman enseñó sociología en la Universidad de Leeds desde 1971, tras su exilio de Polonia.", p: "bauman" },
  { n: "Poznań", x: 95.5, y: 20.2, lado: "izq", dy: 3, d: "Ciudad polaca donde nació Zygmunt Bauman en 1925, en una familia judía.", p: "bauman" }
];

const NIVELES = [
  { xp: 0, nombre: "Lector distraído" },
  { xp: 80, nombre: "Espectador" },
  { xp: 200, nombre: "Lector atento" },
  { xp: 380, nombre: "Sospechoso de pensar" },
  { xp: 600, nombre: "Fanzinero" },
  { xp: 880, nombre: "Crítico cultural" },
  { xp: 1200, nombre: "Deconstructor" },
  { xp: 1600, nombre: "Teórico crítico" },
  { xp: 2100, nombre: "Pensamiento libre" }
];

const INSIGNIAS = [
  { id: "primer_paso", emoji: "🔍", nombre: "Primera sospecha", desc: "Completa la estación de Horkheimer." },
  { id: "frankfurt", emoji: "🩷", nombre: "Número 1", desc: "Completa las 6 estaciones de la Escuela de Fráncfort.", seccion: "frankfurt" },
  { id: "poses", emoji: "💙", nombre: "Número 2", desc: "Completa las 4 estaciones del pensamiento francés.", seccion: "poses" },
  { id: "posmo", emoji: "💛", nombre: "Número 3", desc: "Completa las 4 estaciones de la posmodernidad.", seccion: "posmo" },
  { id: "torre", emoji: "👁️", nombre: "Fuera de la torre", desc: "Libera todas las celdas en «La torre del panóptico»." },
  { id: "lentes", emoji: "👓", nombre: "Lentes críticos", desc: "Logra 80 % o más en «Ponte los lentes»." },
  { id: "rendimiento", emoji: "🔋", nombre: "Sin burnout", desc: "Logra 80 % o más en «¿Debes o puedes?»." },
  { id: "argumento", emoji: "🗣️", nombre: "Mejor argumento", desc: "Logra 80 % o más en «¿Argumento o presión?»." },
  { id: "deconstruir", emoji: "🧩", nombre: "Deconstructor", desc: "Termina «Deconstruye el binarismo»." },
  { id: "fanzine", emoji: "📰", nombre: "Edición completa", desc: "Ordena sin errores «El fanzine del siglo»." },
  { id: "pensador", emoji: "🖊️", nombre: "Columna de opinión", desc: "Escribe 3 reflexiones." },
  { id: "quien", emoji: "🗣️", nombre: "Oído crítico", desc: "Acierta 8 de 10 en «¿Quién lo dijo?»." },
  { id: "cronos", emoji: "📅", nombre: "Hemeroteca", desc: "Ordena una línea del tiempo sin errores." },
  { id: "lexico", emoji: "📖", nombre: "Glosario crítico", desc: "Aprende todas las palabras del glosario." },
  { id: "todos", emoji: "✊", nombre: "Colección completa", desc: "Completa las 14 estaciones." },
  { id: "examen", emoji: "🏅", nombre: "Pensamiento libre", desc: "Logra 80 % o más en el examen final." }
];

const FUENTES = [
  { t: "Stanford Encyclopedia of Philosophy: «Max Horkheimer».", u: "https://plato.stanford.edu/entries/horkheimer/" },
  { t: "Horkheimer y Adorno, «The Culture Industry» (marxists.org).", u: "https://www.marxists.org/reference/archive/adorno/1944/culture-industry.htm" },
  { t: "Adorno, Minima Moralia § 18, citado en der Freitag.", u: "https://www.freitag.de/autoren/michael-jaeger/43-kein-richtiges-leben-im-falschen" },
  { t: "Benjamin, Über den Begriff der Geschichte (Burg Giebichenstein, Halle).", u: "https://www.burg-halle.de/home/129_baetzner/SoSe_2017/benjamin_Ueber_den_Begriff_der_Geschichte.pdf" },
  { t: "Fromm, Escape from Freedom, citas en The Marginalian.", u: "https://www.themarginalian.org/2018/04/17/erich-fromm-escape-from-freedom/" },
  { t: "Marcuse, One-Dimensional Man (marxists.org).", u: "https://www.marxists.org/ebooks/marcuse/one-dimensional-man.pdf" },
  { t: "Barthes, «La mort de l'auteur», dossier de la Academia de Grenoble.", u: "https://dgemc.web.ac-grenoble.fr/sites/default/files/Media/document/9-textes_mort_auteur.pdf" },
  { t: "Foucault, el panóptico en Surveiller et punir, dossier de la Academia de Besançon.", u: "https://ts2i.site.ac-besancon.fr/wp-content/uploads/sites/36/2023/10/Michel-Foucault-dans-Surveiller-et-punir-le-Panopticon-de-Bentham.pdf" },
  { t: "Derrida, «il n'y a pas de hors-texte», citado en un artículo de PhilArchive.", u: "https://philarchive.org/archive/DEUINA-2" },
  { t: "Butler, cita de Gender Trouble (Universidad de Boston).", u: "https://cs-webapps.bu.edu/alaprade/ws200/quotes/" },
  { t: "Stanford Encyclopedia of Philosophy: «Jean François Lyotard».", u: "https://plato.stanford.edu/entries/lyotard/" },
  { t: "Baudrillard, Simulacra and Simulations (Universidad de Stanford).", u: "https://web.stanford.edu/class/history34q/readings/Baudrillard/Baudrillard_Simulacra.html" },
  { t: "Bauman, Modernidade líquida, prefacio en portugués (UFRJ).", u: "https://direito.ufrj.br/wp-content/uploads/2025/09/Modernidade-Liquida-cap.01-Emancipacao-Bauman.pdf" },
  { t: "Han, Müdigkeitsgesellschaft, extracto del editor (Matthes & Seitz).", u: "https://www.matthes-seitz-berlin.de/fs/products/muedigkeitsgesellschaft/000409.etext.pdf" }
];

/* ---------------------- Glosario ---------------------- */
const GLOSARIO = [
  { o: "kritische Theorie", l: "de", t: "kritische Theorie", lee: "KRÍ-ti-she te-o-RÍ", lit: "Teoría crítica", def: "Teoría que pregunta a quién sirve el saber y busca la emancipación.", ref: "Horkheimer (1937)", hoy: "Preguntar quién gana con una noticia.", deriv: [], quien: "frankfurt" },
  { o: "Kulturindustrie", l: "de", t: "Kulturindustrie", lee: "kul-TUR-in-dus-tri", lit: "Industria cultural", def: "La cultura producida en serie como mercancía.", ref: "Horkheimer y Adorno (1947)", hoy: "Las plataformas que te recomiendan «más de lo mismo».", deriv: [], quien: "frankfurt" },
  { o: "Aura", l: "de", t: "Aura", lee: "ÁU-ra", lit: "Aura (latín aura, «brisa»)", def: "Lo único e irrepetible de una obra original.", ref: "Benjamin (1935)", hoy: "Ver un concierto en vivo frente a verlo en el celular.", deriv: [], quien: "frankfurt" },
  { o: "Angelus Novus", l: "de", t: "Angelus Novus", lee: "ÁN-ge-lus NÓ-vus", lit: "Ángel nuevo (latín)", def: "El cuadro de Klee que Benjamin convirtió en el ángel de la historia.", ref: "Benjamin, tesis IX", hoy: "Mirar el progreso con sus ruinas.", deriv: [], quien: "frankfurt" },
  { o: "freedom from / freedom to", l: "en", t: "freedom from / freedom to", lee: "FRÍ-dom from / FRÍ-dom tu", lit: "Libertad de / libertad para", def: "Libertad negativa (sin ataduras) y positiva (para crear y amar).", ref: "Fromm (1941)", hoy: "Salir de casa de tus papás no basta: ¿libre para qué?", deriv: [], quien: "frankfurt" },
  { o: "one-dimensional", l: "en", t: "one-dimensional", lee: "uan-di-MÉN-sho-nal", lit: "Unidimensional", def: "Que perdió la capacidad de imaginar alternativas.", ref: "Marcuse (1964)", hoy: "«Así son las cosas, no hay nada que hacer».", deriv: [], quien: "frankfurt" },
  { o: "Öffentlichkeit", l: "de", t: "Öffentlichkeit", lee: "Ö-fent-lij-kait", lit: "Esfera pública", def: "Los espacios donde los ciudadanos discuten los asuntos comunes.", ref: "Habermas (1962)", hoy: "Foros, periódicos, redes… y sus problemas.", deriv: [], quien: "frankfurt" },
  { o: "mythologie", l: "fr", t: "mythologie", lee: "mi-to-lo-YÍ", lit: "Mitología", def: "Signos que hacen pasar por natural lo que es cultural.", ref: "Barthes (1957)", hoy: "Los anuncios que venden un estilo de vida.", deriv: [], quien: "poses" },
  { o: "panoptique", l: "fr", t: "panoptique", lee: "pa-nop-TÍK", lit: "Panóptico (griego: «que lo ve todo»)", def: "Dispositivo de vigilancia: ver sin ser visto.", ref: "Bentham; Foucault (1975)", hoy: "Cámaras y redes sociales.", deriv: [], quien: "poses" },
  { o: "discipline", l: "fr", t: "discipline", lee: "di-si-PLÍN", lit: "Disciplina", def: "Técnicas de poder que producen cuerpos dóciles y útiles.", ref: "Foucault (1975)", hoy: "Horarios, filas, exámenes.", deriv: [], quien: "poses" },
  { o: "déconstruction", l: "fr", t: "déconstruction", lee: "de-kons-truk-SIÓN", lit: "Deconstrucción", def: "Desarmar las jerarquías de los opuestos.", ref: "Derrida (1967)", hoy: "Preguntar quién decide qué es «normal».", deriv: ["deconstruir"], quien: "poses" },
  { o: "différance", l: "fr", t: "différance", lee: "di-fe-RÁNS", lit: "Diferancia", def: "El sentido que siempre se aplaza y remite a otros signos.", ref: "Derrida (1968)", hoy: "Buscar una palabra en el diccionario y encontrar más palabras.", deriv: [], quien: "poses" },
  { o: "performativity", l: "en", t: "performativity", lee: "per-for-ma-TÍ-vi-ti", lit: "Performatividad", def: "Producir algo al repetir actos y normas.", ref: "Butler (1990)", hoy: "Las normas que aprendemos al imitar.", deriv: [], quien: "poses" },
  { o: "métarécit", l: "fr", t: "métarécit", lee: "me-ta-re-SÍ", lit: "Metarrelato", def: "Gran historia que pretende explicarlo y justificarlo todo.", ref: "Lyotard (1979)", hoy: "«El progreso nos hará felices».", deriv: [], quien: "posmo" },
  { o: "simulacre", l: "fr", t: "simulacre", lee: "si-mu-LÁKR", lit: "Simulacro", def: "Copia sin original.", ref: "Baudrillard (1981)", hoy: "Filtros, avatares, mundos virtuales.", deriv: [], quien: "posmo" },
  { o: "hyperréalité", l: "fr", t: "hyperréalité", lee: "i-per-re-a-li-TÉ", lit: "Hiperrealidad", def: "Lo simulado que parece más real que lo real.", ref: "Baudrillard", hoy: "Un parque temático de un pueblo «típico».", deriv: [], quien: "posmo" },
  { o: "liquid modernity", l: "en", t: "liquid modernity", lee: "LÍ-kuid mo-DÉR-ni-ti", lit: "Modernidad líquida", def: "Época en que nada conserva su forma por mucho tiempo.", ref: "Bauman (2000)", hoy: "Trabajos, modas y vínculos que cambian rápido.", deriv: [], quien: "posmo" },
  { o: "Leistungsgesellschaft", l: "de", t: "Leistungsgesellschaft", lee: "LÁIS-tungs-ge-zel-shaft", lit: "Sociedad del rendimiento", def: "Sociedad que dice «tú puedes» y produce autoexplotación.", ref: "Han (2010)", hoy: "«Sé tu mejor versión» todos los días.", deriv: [], quien: "posmo" },
  { o: "Burnout", l: "de", t: "Burnout", lee: "BÉRN-aut", lit: "Agotamiento («quemarse»)", def: "Agotamiento extremo por exceso de exigencia.", ref: "Han (2010)", hoy: "Cansancio que no se cura con un fin de semana.", deriv: [], quien: "posmo" }
];
