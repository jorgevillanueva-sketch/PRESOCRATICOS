/* ==========================================================================
   EXISTENCIA · Conversaciones entre bastidores (chats)
   { f: "texto" } → mensaje del personaje
   { yo: [ { t: "opción", r: "respuesta" }, ... ] } → el estudiante elige
   Tono juvenil; cada idea resume lo que dicen los textos citados en data.js.
   ========================================================================== */
const QUIEN = {
  husserl: { n: "Edmund Husserl", e: "🔎", linea: "Friburgo, en su estudio" },
  stein: { n: "Edith Stein", e: "🤝", linea: "Gotinga, terminando su tesis" },
  heidegger: { n: "Martin Heidegger", e: "🌲", linea: "en su cabaña de la Selva Negra" },
  cuerpo: { n: "Maurice Merleau-Ponty", e: "🖐️", linea: "frente a un cuadro de Cézanne" },
  sartre: { n: "Jean-Paul Sartre", e: "☕", linea: "Café de Flore, París" },
  mirada: { n: "Jean-Paul Sartre", e: "👀", linea: "en un salón sin espejos" },
  beauvoir: { n: "Simone de Beauvoir", e: "♀️", linea: "Café Les Deux Magots, París" },
  camus: { n: "Albert Camus", e: "🪨", linea: "Argel, al sol" },
  unamuno: { n: "Miguel de Unamuno", e: "🦉", linea: "Salamanca, haciendo pajaritas de papel" },
  ortega: { n: "José Ortega y Gasset", e: "🌄", linea: "Madrid, redacción de la Revista de Occidente" },
  zambrano: { n: "María Zambrano", e: "🌅", linea: "en el exilio, Roma" },
  arendt: { n: "Hannah Arendt", e: "⚖️", linea: "Jerusalén, 1961, sala del juicio" },
  natalidad: { n: "Hannah Arendt", e: "🌱", linea: "Nueva York, escribiendo" },
  levinas: { n: "Emmanuel Levinas", e: "🫥", linea: "París, después de la guerra" }
};

const CHATS = {
  husserl: [
    { f: "Se abre el telón. Soy Edmund Husserl y te propongo un ejercicio raro: mira lo que tienes enfrente… sin dar nada por sabido 🔎" },
    { yo: [
      { t: "¿Cómo así?", r: "Normalmente vemos el mundo a través de teorías y costumbres. Yo digo: ¡volvamos a las cosas mismas! Describe lo que aparece, tal como aparece 👁️" },
      { t: "Veo mi celular", r: "¿Ves todo el celular? Ves una cara. La parte de atrás no la ves, pero la «co-percibes». Tu conciencia completa lo que falta. ¡Interesante, ¿no?! 📱" }
    ] },
    { f: "Mi truco es la epojé: pongo entre paréntesis la pregunta «¿existe realmente el mundo?» para fijarme en cómo se me da ⏸️" },
    { yo: [
      { t: "¿Y qué descubriste?", r: "Que la conciencia siempre es conciencia de algo. Siempre apunta a algo: un recuerdo, un deseo, un objeto. Lo llamo intencionalidad 🎯" },
      { t: "¿Para qué sirve eso?", r: "Para hacer filosofía con rigor, como una ciencia de la experiencia. Mis alumnos lo llevaron a la ética, al arte, a la psicología… 📚" }
    ] },
    { f: "Mis alumnos: Edith Stein, Heidegger, Levinas… Cada uno hizo su camino. Algunos me dolieron mucho. Pero eso viene en los próximos actos 🎭" }
  ],
  stein: [
    { f: "Hola, soy Edith Stein. Mi pregunta te va a sonar conocida: ¿cómo sé lo que siente otra persona? 🤝" },
    { yo: [
      { t: "¿Porque siento lo mismo?", r: "No siempre. Si tu amigo está triste porque perdió a su perro, no necesitas estar triste tú para entenderlo. Captas su tristeza como suya 💙" },
      { t: "¿Porque me lo imagino?", r: "No exactamente. No me convierto en el otro. La empatía es una experiencia mía que me presenta la vivencia del otro… como de otro 🪞" }
    ] },
    { f: "La empatía empieza por el cuerpo: veo tu rostro, tus manos, tu forma de caminar, y ahí percibo una vida interior que no es la mía 👀" },
    { yo: [
      { t: "¿Fue fácil ser filósofa?", r: "No. Las universidades rechazaban a las mujeres como profesoras. Reclamé ante el Ministerio, y aun así me quedé sin plaza 😤" },
      { t: "¿Qué pasó después?", r: "Me hice carmelita. Pero los nazis me persiguieron por ser de origen judío. En 1942 me llevaron a Auschwitz con mi hermana Rosa 🕯️" }
    ] },
    { f: "Te dejo mi tema: la empatía no es un sentimiento bonito, es una forma de conocimiento. Y quizá la más necesaria para que no se repita el horror 🌿" }
  ],
  heidegger: [
    { f: "Soy Martin Heidegger. Te hago la pregunta más vieja y más olvidada de la filosofía: ¿qué significa «ser»? 🌲" },
    { yo: [
      { t: "¿Qué cosa es «ser»?", r: "Ahí está el error: creer que el ser es una cosa. Para buscarlo, empiezo por ti, el único ente que se pregunta por el ser. Te llamo Dasein, «ser-ahí» 📍" },
      { t: "¿Y qué soy yo?", r: "No eres una cosa entre cosas. Eres ser-en-el-mundo: siempre estás metido en un mundo de herramientas, tareas y personas 🔨" }
    ] },
    { f: "Casi siempre vivimos en el «se»: se dice, se usa, se piensa. Hacemos lo que hace todo el mundo sin elegirlo 🐑" },
    { yo: [
      { t: "¿Cómo salgo de eso?", r: "Asumiendo que vas a morir. No para deprimirte, sino para tomar tu vida en tus manos y elegir tu camino. Eso es la autenticidad ⏳" },
      { t: "¿Y tu pasado nazi?", r: "Es verdad: en 1933 me afilié al partido y fui rector. Nunca pedí perdón públicamente. Que lo sepas al leerme: pensar no te vuelve automáticamente justo ⚠️" }
    ] },
    { f: "Y que esa sombra te sirva de lección: la filosofía más profunda no sustituye la responsabilidad moral 🕯️" }
  ],
  cuerpo: [
    { f: "Hola, soy Maurice Merleau-Ponty. Una pregunta: ¿piensas en cada tecla cuando escribes en tu celular? 🖐️" },
    { yo: [
      { t: "No, me sale solo", r: "¡Exacto! Tu cuerpo «sabe» dónde están las letras. Es un saber que no pasa por la mente. Por eso digo: no tengo un cuerpo, soy mi cuerpo 💡" },
      { t: "¿Y Descartes?", r: "Descartes separó la mente y el cuerpo, como un piloto y su máquina. Yo digo que somos una sola cosa: un cuerpo que siente, se mueve y piensa 🤸" }
    ] },
    { f: "Antes de pensar el mundo, lo percibimos y lo habitamos con el cuerpo. El cuerpo es nuestro medio general de tener un mundo 🌍" },
    { yo: [
      { t: "¿Y el arte?", r: "Cézanne pintaba el mundo como aparece antes de ordenarlo con conceptos: las montañas temblando de luz. ¡Era un fenomenólogo con pincel! 🎨" },
      { t: "¿Algún ejemplo raro?", r: "El miembro fantasma: personas que sienten un brazo que ya no tienen. El cuerpo vivido no es igual al cuerpo de las radiografías 🦾" }
    ] },
    { f: "La próxima vez que bailes o patees un balón, piensa que estás haciendo filosofía con los pies ⚽" }
  ],
  sartre: [
    { f: "Bonjour. Soy Sartre, desde el Café de Flore ☕. Tengo una mala noticia y una buena: estás condenado a ser libre" },
    { yo: [
      { t: "¿Cuál es la mala?", r: "No tienes excusas. Ni Dios, ni la naturaleza, ni tus padres deciden por ti. Eres responsable de todo lo que haces 😬" },
      { t: "¿Y la buena?", r: "¡Que puedes hacerte! No naciste con una esencia fija. Primero existes y luego te defines por tus actos. Eres lo que haces de ti 🛠️" }
    ] },
    { f: "Piensa en un cortapapeles: alguien lo diseñó antes de fabricarlo. Su esencia precede a su existencia. Contigo pasa al revés ✂️" },
    { yo: [
      { t: "Eso me angustia", r: "Normal: la angustia es sentir el peso de la libertad. Cuando eliges, eliges también qué es ser humano. Es mucha responsabilidad 😰" },
      { t: "¿Y si no elijo?", r: "No elegir también es elegir. No puedes escapar de tu libertad, solo esconderte de ella. Eso se llama mala fe… mira el siguiente acto 🎭" }
    ] },
    { f: "Por cierto: rechacé el Nobel en 1964. Un escritor no debe convertirse en estatua. ¡Aunque mi editor no estaba feliz! 😅" }
  ],
  mirada: [
    { f: "Te presento a un personaje: un camarero de café. Mira sus gestos demasiado perfectos, como de robot 🤵" },
    { yo: [
      { t: "¿Qué tiene de malo?", r: "Juega a ser camarero como si fuera una cosa que solo puede ser eso. Se esconde en su papel para no ver que podría ser otra cosa. Eso es mala fe 🎭" },
      { t: "¿Yo hago eso?", r: "Todos lo hacemos a veces. «Así soy yo», «es que soy tímido», «no puedo cambiar»… son formas de huir de la libertad 🙈" }
    ] },
    { f: "Ahora imagina que estás espiando por una cerradura… y escuchas pasos. ¡Alguien te ve! 👀" },
    { yo: [
      { t: "¡Qué vergüenza!", r: "Exacto: en ese instante te ves como el otro te ve, «el que espía». La mirada del otro me convierte en objeto y me revela a mí mismo 😳" },
      { t: "¿Y el infierno?", r: "En mi obra A puerta cerrada, tres muertos se torturan solo mirándose y juzgándose. «El infierno son los otros»… si vives solo para su juicio 🔥" }
    ] },
    { f: "Ojo: no digo que los demás sean malos. Son lo más importante para conocerte. El problema es entregarles el control de quién eres 📵" }
  ],
  beauvoir: [
    { f: "Soy Simone de Beauvoir. Te hago una pregunta que parece fácil: ¿qué es una mujer? ♀️" },
    { yo: [
      { t: "¿Una persona del sexo femenino?", r: "Esa es la biología. Pero la sociedad dice mucho más: que debe ser dulce, callada, dedicada al hogar… ¿eso también viene en los genes? 🧬" },
      { t: "No sé", r: "Mi respuesta: no se nace mujer, se llega a serlo. Lo «femenino» se aprende con la educación, los juguetes, los cuentos, las expectativas 🎀" }
    ] },
    { f: "La sociedad trató a la mujer como «la Otra»: el hombre es lo principal y ella lo secundario, definida siempre en relación con él 📏" },
    { yo: [
      { t: "¿Y cómo se cambia?", r: "Si es una construcción, se puede reconstruir. Empieza por la independencia económica, la educación y la libertad de decidir sobre la propia vida 🔑" },
      { t: "¿Tu libro gustó?", r: "Se vendió muchísimo… ¡y el Vaticano lo prohibió en 1956! Me insultaron mucho. Pero cambió la vida de millones de mujeres 📚" }
    ] },
    { f: "La libertad no es un regalo: es una conquista. Y la conquistamos juntas y juntos 🤝" }
  ],
  camus: [
    { f: "Salut! Albert Camus desde Argel ☀️. Fui portero de fútbol, ¿sabías? Lo que sé de moral lo aprendí en la cancha ⚽" },
    { yo: [
      { t: "¿Qué es el absurdo?", r: "Es el choque entre lo que pedimos (que la vida tenga sentido) y lo que el mundo responde: silencio. No es la vida la absurda, es ese choque 🌌" },
      { t: "¿Y qué se hace?", r: "Ni huir ni rendirse: rebelarse. Vivir con lucidez y con pasión, aunque nadie te garantice un sentido desde arriba 🔥" }
    ] },
    { f: "Te cuento el mito de Sísifo: los dioses lo condenaron a subir una roca a una montaña. Arriba, la roca vuelve a caer. Y otra vez. Para siempre 🪨" },
    { yo: [
      { t: "¡Qué horror!", r: "Pero mira a Sísifo cuando baja a buscar su roca: es consciente de su destino, y lo hace suyo. La lucha misma hacia las cumbres basta para llenar un corazón 💪" },
      { t: "¿Feliz? ¡Imposible!", r: "Hay que imaginar a Sísifo feliz. No porque la tarea sea fácil, sino porque la asume con dignidad. ¿Tus rutinas son tu roca? 🙂" }
    ] },
    { f: "Y la rebelión no es individual: me rebelo, luego somos. Cuando me niego a aceptar la injusticia, me uno a los demás ✊" }
  ],
  unamuno: [
    { f: "¡Hola! Don Miguel de Unamuno, rector de Salamanca. Perdona que hable mientras hago pajaritas de papel: es mi pasatiempo 🐦" },
    { yo: [
      { t: "¿De qué trata tu filosofía?", r: "Del hombre de carne y hueso, el que nace, sufre y muere, sobre todo muere. No de «la humanidad» abstracta, sino de ti y de mí 🫀" },
      { t: "¿Por qué tanto la muerte?", r: "Porque la razón me dice que quizá todo acaba, y el corazón me grita que quiere vivir para siempre. Esa lucha es el sentimiento trágico de la vida ⚔️" }
    ] },
    { f: "Escribí una novela, Niebla, donde el protagonista descubre que es un personaje… ¡y viene a mi despacho a reclamarme! 📖" },
    { yo: [
      { t: "¿Qué le dijiste?", r: "Que yo era su autor y decidía su destino. Y él me respondió que quizá yo también era personaje de otro autor… ¡Me dejó pensando! 😵" },
      { t: "¿Y en 1936?", r: "Al empezar la guerra, en la universidad, me enfrenté a los militares sublevados. Me destituyeron y morí en mi casa ese mismo año 🕯️" }
    ] },
    { f: "No quiero darte respuestas tranquilas. Quiero que vivas la pregunta. La duda también es una forma de fe ❓" }
  ],
  ortega: [
    { f: "¿Qué tal? José Ortega y Gasset. Te regalo una frase para la vida: yo soy yo y mi circunstancia 🌄" },
    { yo: [
      { t: "¿Qué es mi circunstancia?", r: "Todo lo que te rodea: tu barrio, tu familia, tu país, tu época, hasta tu cuerpo. No existes aislado: eres tú con todo eso 🏘️" },
      { t: "¿Y lo de «salvarla»?", r: "Si no la salvo a ella, no me salvo yo. Salvar la circunstancia es comprenderla y darle sentido. No huir de ella, sino hacerla parte de tu proyecto 💡" }
    ] },
    { f: "Mi filosofía es el raciovitalismo: la razón no está por encima de la vida, está a su servicio. Pensamos para vivir mejor 🧭" },
    { yo: [
      { t: "¿Quién tiene la verdad?", r: "Cada uno ve el mundo desde su punto de vista. La verdad se construye sumando perspectivas. Por eso hay que escuchar a los demás 👓" },
      { t: "¿Qué es el hombre-masa?", r: "El que no se exige nada y quiere imponer su opinión sin pensarla. Lo escribí en 1930… y en la época de las redes sociales sigue vigente 📱" }
    ] },
    { f: "La vida no nos es dada hecha: tenemos que hacerla. Es un quehacer. ¿Cuál es el tuyo? 🛠️" }
  ],
  zambrano: [
    { f: "Hola, soy María Zambrano. Te escribo desde el exilio: llevo muchos años lejos de España, viviendo entre dos mundos 🌅" },
    { yo: [
      { t: "¿Por qué te fuiste?", r: "En 1939, al terminar la Guerra Civil, tuvimos que huir. Viví en México, Cuba, Puerto Rico, Roma, Francia, Suiza… Volví 45 años después ✈️" },
      { t: "¿Qué aprendiste allá?", r: "Que quien no tiene lugar ve lo que otros no ven. El exilio me enseñó a escuchar lo que está en los márgenes 👂" }
    ] },
    { f: "Mi maestro Ortega me enseñó la razón vital. Yo fui más allá: propongo la razón poética 📜" },
    { yo: [
      { t: "¿Qué es eso?", r: "La filosofía separó la razón de la poesía: se quedó con los conceptos y despreció sueños, sentimientos e intuiciones. Yo quiero una razón que no deje nada fuera 🌙" },
      { t: "¿Te reconocieron?", r: "En 1988 fui la primera mujer en recibir el Premio Cervantes. Tarde, pero llegó 🏅" }
    ] },
    { f: "Te dejo una imagen: el claro del bosque. No se llega buscándolo con prisa; hay que dejar que aparezca. Así llegan las ideas más hondas 🌳" }
  ],
  arendt: [
    { f: "Soy Hannah Arendt. Es 1961 y estoy en Jerusalén, en el juicio contra Adolf Eichmann, el que organizó los trenes de deportación de los nazis ⚖️" },
    { yo: [
      { t: "¿Era un monstruo?", r: "Eso esperaba encontrar. Pero vi a un burócrata gris, que hablaba con frases hechas y repetía que solo cumplía órdenes 😶" },
      { t: "¿Y eso qué significa?", r: "Que el mal más terrible puede venir de personas comunes que no piensan. Lo llamé la banalidad del mal. Banal no quiere decir pequeño: quiere decir sin profundidad 🕳️" }
    ] },
    { f: "Su incapacidad para hablar estaba ligada a una incapacidad para pensar. No se ponía en el lugar de nadie 🧱" },
    { yo: [
      { t: "¿Lo justificas?", r: "¡Jamás! Comprender no es justificar. Eichmann era responsable y merecía su condena. Lo que me asusta es lo fácil que puede repetirse 🚨" },
      { t: "¿Qué nos protege?", r: "Pensar: dialogar con uno mismo, preguntarse «¿qué estoy haciendo?». Y juzgar por uno mismo, aunque todos obedezcan 🧠" }
    ] },
    { f: "Yo misma huí de los nazis y viví 18 años sin nacionalidad. Sé lo que es no tener derecho a tener derechos 🛂" }
  ],
  natalidad: [
    { f: "Hola de nuevo. Muchos filósofos piensan desde la muerte. Yo prefiero pensar desde el nacimiento 🌱" },
    { yo: [
      { t: "¿Por qué?", r: "Porque cada ser humano que nace trae algo nuevo al mundo, imprevisible. Cada recién llegado puede comenzar algo nuevo, es decir, actuar 👶" },
      { t: "¿Qué es actuar?", r: "Distingo tres cosas: la labor (sobrevivir), el trabajo (fabricar cosas) y la acción (hablar y actuar con otros en lo público). La acción es la más política 🗣️" }
    ] },
    { f: "La acción es casi un milagro: una protesta pacífica, una palabra valiente, una iniciativa en tu barrio pueden cambiar la historia ✨" },
    { yo: [
      { t: "¿Y si me equivoco?", r: "Para eso existe el perdón: nos libera del pasado para empezar de nuevo. Y la promesa nos da algo de seguridad sobre el futuro 🤝" },
      { t: "¿Cómo lo aplico?", r: "Empieza algo con otros: un club, una campaña, una huerta escolar. La política, en su sentido más profundo, es cuidar el mundo que compartimos 🌍" }
    ] },
    { f: "Quería titular mi libro Amor mundi: amor al mundo. Ese es mi consejo final 💚" }
  ],
  levinas: [
    { f: "Soy Emmanuel Levinas. Casi toda mi familia fue asesinada por los nazis. Después de eso, me pregunté: ¿en qué se equivocó la filosofía? 🕯️" },
    { yo: [
      { t: "¿En qué se equivocó?", r: "Quiso entenderlo todo, encerrarlo todo en un sistema, en una totalidad. Incluso a las personas. Pero el otro no cabe en mis conceptos: siempre me desborda ♾️" },
      { t: "¿Y entonces?", r: "Hay que empezar por la ética, no por el conocimiento. La responsabilidad por el otro es la filosofía primera 🫶" }
    ] },
    { f: "Mira un rostro de verdad: es desnudo, frágil, vulnerable. Antes de cualquier ley, ese rostro me dice: «No me matarás» 🫥" },
    { yo: [
      { t: "¿Y si el otro no me ayuda a mí?", r: "Mi responsabilidad no espera reciprocidad. No es un negocio de «te doy si me das». El rostro del otro me llama, y yo respondo 📣" },
      { t: "¿Cómo lo vivo hoy?", r: "Mira a la persona que nadie mira: el vigilante, la señora del aseo, el compañero callado. Ahí empieza la ética 👁️" }
    ] },
    { f: "Telón. Del «¡a las cosas mismas!» llegamos al rostro del otro. Ahora te toca a ti: ¿qué harás con tu libertad y con tus otros? 🎭" }
  ]
};

const AVATARES = ["🎭", "🪨", "🔎", "🤝", "🌲", "🖐️", "🎬", "👀", "♀️", "🦉", "🌄", "🌅", "⚖️", "🌱", "🫥", "☕"];
