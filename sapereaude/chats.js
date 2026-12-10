/* ==========================================================================
   SAPERE AUDE · Chats con Kant (y un invitado)
   { f: "texto" } → mensaje del personaje
   { yo: [ { t: "opción", r: "respuesta" }, ... ] } → el estudiante elige
   Tono juvenil; cada idea resume lo que dicen los textos citados en data.js.
   ========================================================================== */
const QUIEN = {
  konigsberg: { n: "Immanuel Kant", e: "🕰️", linea: "Königsberg, 15:30, saliendo a caminar" },
  aufklarung: { n: "Immanuel Kant", e: "💡", linea: "escribiendo para la Berlinische Monatsschrift" },
  hume: { n: "Immanuel Kant", e: "⏰", linea: "recién despertado por Hume" },
  copernico: { n: "Immanuel Kant", e: "🔄", linea: "dándole la vuelta a la filosofía" },
  espacio: { n: "Immanuel Kant", e: "📐", linea: "con sus gafas a priori" },
  categorias: { n: "Immanuel Kant", e: "🧩", linea: "almorzando con su amigo Green" },
  limites: { n: "Immanuel Kant", e: "🚧", linea: "en la frontera de la razón" },
  voluntad: { n: "Immanuel Kant", e: "💎", linea: "puliendo una joya" },
  imperativo: { n: "Immanuel Kant", e: "⚖️", linea: "probando máximas" },
  dignidad: { n: "Immanuel Kant", e: "🫱🏽‍🫲🏿", linea: "en el reino de los fines" },
  mentira: { n: "Benjamin Constant", e: "🚪", linea: "París, 1797, con una objeción" },
  estrellas: { n: "Immanuel Kant", e: "✨", linea: "mirando el cielo de Prusia" },
  belleza: { n: "Immanuel Kant", e: "🌋", linea: "imaginando un volcán" },
  paz: { n: "Immanuel Kant", e: "🕊️", linea: "redactando un tratado de paz" },
  historia: { n: "Immanuel Kant", e: "🪵", linea: "tallando madera torcida" }
};

const CHATS = {
  konigsberg: [
    { f: "Guten Tag. Soy Immanuel Kant. Son las tres y media: hora de mi paseo. ¿Me acompañas? 🚶‍♂️🕰️" },
    { yo: [
      { t: "¿Siempre a la misma hora?", r: "Casi siempre. Me levanto a las cinco, tomo té, fumo una pipa, preparo clase, enseño, almuerzo largo con amigos… y camino. El orden me libera la cabeza para pensar 🧠" },
      { t: "¿Es verdad que los vecinos ponían su reloj contigo?", r: "Ja, ja. Eso cuentan… pero es una leyenda que se hizo famosa después de mi muerte. Puntual sí soy, ¡eso no lo niego! 😄" }
    ] },
    { f: "Soy hijo de un talabartero. Mi familia era humilde. Estudié gracias a becas y a la ayuda de mi madre, que me enseñaba las plantas y las estrellas 🌿⭐" },
    { yo: [
      { t: "¿Y nunca viajaste?", r: "Muy poco. Pero Königsberg es un puerto: aquí llegan barcos, comerciantes y noticias de todo el mundo. Leí cientos de libros de viajes. ¡Di clases de geografía sin salir de casa! 🌍" },
      { t: "¿Cuándo te volviste famoso?", r: "Tarde. Publiqué la Crítica de la razón pura a los 57 años. Nunca es tarde para pensar en grande 💪" }
    ] },
    { f: "Toda mi filosofía cabe en tres preguntas: ¿qué puedo saber?, ¿qué debo hacer?, ¿qué me cabe esperar? Y una que las resume: ¿qué es el ser humano? Vamos por ellas, una a una 🗝️" }
  ],
  aufklarung: [
    { f: "Te hago una pregunta: ¿en qué temas dejas que otros piensen por ti? 🤔" },
    { yo: [
      { t: "En ninguno, yo pienso solo", r: "¿Seguro? ¿Y cuando el celular te dice qué ver, qué comprar o qué opinar? Es tan cómodo ser menor de edad… 😏" },
      { t: "En varios, la verdad", r: "Gracias por la sinceridad. Ese es el primer paso para salir de la minoría de edad 👏" }
    ] },
    { f: "La Ilustración es la salida del ser humano de su minoría de edad, de la que él mismo es culpable. No es falta de inteligencia: ¡es falta de valor! 🦁" },
    { yo: [
      { t: "¿Y por qué no nos atrevemos?", r: "Por pereza y cobardía. Si tengo un libro que piensa por mí, un médico que decide mi dieta… ¡para qué pensar! Y los «tutores» se encargan de que parezca peligroso caminar solo 🚸" },
      { t: "¿Cuál es el lema?", r: "Sapere aude! ¡Ten el valor de servirte de tu propio entendimiento! Lo tomé del poeta romano Horacio 📜" }
    ] },
    { f: "Para ilustrarse hace falta libertad: la libertad de hacer uso público de la razón, de expresar lo que piensas ante el público. Tu tarea de hoy: pensar por tu cuenta un tema y argumentarlo 🗣️" }
  ],
  hume: [
    { f: "Te confieso algo: durante años fui un dormilón filosófico 😴" },
    { yo: [
      { t: "¿Cómo así?", r: "Enseñaba una metafísica que «demostraba» a Dios, el alma y el mundo… sin preguntarse si la razón podía llegar tan lejos. Un sueño dogmático 💤" },
      { t: "¿Y quién te despertó?", r: "¡Un escocés! David Hume. Su argumento sobre la causalidad fue como un despertador a todo volumen ⏰" }
    ] },
    { f: "Hume decía que nunca vemos la conexión necesaria entre causa y efecto: solo vemos que una cosa sigue a otra, y la costumbre hace el resto. ¡Eso dejaba a la física de Newton sin fundamento! 😱" },
    { yo: [
      { t: "¿Y le diste la razón?", r: "En el problema, sí. En la solución, no. Mi pregunta fue: ¿cómo es posible un conocimiento necesario y universal? Ahí nace mi filosofía crítica 🔍" },
      { t: "¿Qué es eso de «crítica»?", r: "No es «criticar» en el sentido de quejarse. Es examinar la razón: qué puede conocer y qué no. Como un tribunal donde la razón se juzga a sí misma ⚖️" }
    ] },
    { f: "Moraleja: los buenos adversarios te despiertan. Lee a quien piensa distinto. ¡Puede ser tu despertador! 📚" }
  ],
  copernico: [
    { f: "Te propongo un experimento mental. ¿Listo? 🧪" },
    { yo: [
      { t: "Listo", r: "Hasta ahora todos creían que el conocimiento se ajusta a los objetos. Pero así no se explica cómo sabemos cosas con total necesidad. ¿Y si fuera al revés?" },
      { t: "¿Al revés cómo?", r: "¡Que los objetos se ajusten a nuestra forma de conocer! Como Copérnico, que puso a girar al observador en vez de a los astros 🌍☀️" }
    ] },
    { f: "Imagina que llevas unas gafas azules pegadas a la cara desde que naciste. Sin mirar nada, ya sabes algo: todo lo que veas será azul 🥽💙" },
    { yo: [
      { t: "¿Y cuáles son nuestras gafas?", r: "El espacio y el tiempo, para la sensibilidad; y las categorías, como la causalidad, para el entendimiento. Por eso podemos saber algunas cosas a priori, antes de cada experiencia." },
      { t: "Entonces, ¿no vemos las cosas como son?", r: "Vemos los fenómenos: las cosas como se nos aparecen. Cómo son en sí mismas… eso es otra historia (y te la cuento en la estación de los límites) 🚧" }
    ] },
    { f: "Ojo: yo nunca dije «giro copernicano». Solo me comparé con Copérnico. ¡El nombre se lo pusieron mis lectores! 😉" }
  ],
  espacio: [
    { f: "Primera frase de mi Crítica: no hay ninguna duda de que todo nuestro conocimiento empieza con la experiencia. ¡Punto para los empiristas! 🎯" },
    { yo: [
      { t: "Entonces, ¿Locke tenía razón?", r: "Solo en parte. Que todo empiece con la experiencia no significa que todo venga de ella. La mente pone algo de su parte 🧠" },
      { t: "¿Qué pone la mente?", r: "Para empezar, el espacio y el tiempo. No son cosas allá afuera: son el marco en el que percibes todo." }
    ] },
    { f: "Haz la prueba: imagina un objeto que no esté en ningún lugar. O un suceso que no pase en ningún momento. ¿Puedes? 🤯" },
    { yo: [
      { t: "No puedo", r: "¡Exacto! Puedes imaginar el espacio vacío, pero no un objeto sin espacio. Por eso el espacio es una representación a priori que está a la base de toda intuición externa 📐" },
      { t: "¿Y las matemáticas?", r: "7 + 5 = 12 es un juicio sintético a priori: amplía lo que sé y, sin embargo, es necesario. Funciona para todo lo que puedas experimentar porque estudia las formas de tu marco ⏱️" }
    ] },
    { f: "Ah, y «estética» aquí no significa «belleza»: viene del griego aísthesis, sensación. ¡Mi estética trascendental estudia la sensibilidad, no los cuadros! 🖼️❌" }
  ],
  categorias: [
    { f: "¿Sabes cuál es mi frase más citada sobre el conocimiento? Te la dejo: los pensamientos sin contenido son vacíos; las intuiciones sin conceptos son ciegas 👁️" },
    { yo: [
      { t: "Explícamela con un ejemplo", r: "Si piensas en «quark» pero nunca tienes ningún dato, tu pensamiento está vacío. Si ves manchas de colores sin entender qué son, tu visión está ciega. ¡Conocer necesita las dos cosas! 🧩" },
      { t: "¿Por qué es tan famosa?", r: "Porque resume mi idea: racionalistas y empiristas tenían cada uno la mitad de la verdad. Razón y experiencia se necesitan 🤝" }
    ] },
    { f: "Mi entendimiento ordena las intuiciones con doce conceptos puros: las categorías. Unidad, pluralidad, sustancia, causa, posibilidad, necesidad…" },
    { yo: [
      { t: "¿Y la causa de Hume?", r: "¡Es una categoría! No la sacamos de la costumbre: es una condición a priori para que haya experiencia de un mundo ordenado. Esa es mi respuesta a mi despertador escocés ⏰" },
      { t: "¿Doce? ¿Y cómo las encontraste?", r: "A partir de las formas de los juicios de la lógica. Muchos filósofos discuten si la lista es completa… ¡hasta yo la revisé mucho!" }
    ] },
    { f: "Por cierto, discutí mi Crítica frase por frase con mi amigo Joseph Green, un comerciante inglés. ¡Los amigos también son filosofía! 🍽️" }
  ],
  limites: [
    { f: "Hoy te muestro un mapa con una frontera. Al otro lado dice: «Aquí no llega el conocimiento» 🗺️🚧" },
    { yo: [
      { t: "¿Qué hay al otro lado?", r: "La cosa en sí: el mundo tal como es independientemente de nosotros. Podemos pensarla, pero no conocerla. Conocemos fenómenos, las cosas como se nos aparecen 👓" },
      { t: "¿Y por qué no podemos cruzar?", r: "Porque todo conocimiento pasa por las formas de nuestra sensibilidad y de nuestro entendimiento. No podemos quitarnos las gafas para comparar." }
    ] },
    { f: "Pero la razón es curiosa y quiere cruzar: pregunta por el alma, por el universo entero y por Dios. Y cuando lo intenta, se enreda en antinomias 🌀" },
    { yo: [
      { t: "¿Qué es una antinomia?", r: "Un empate de argumentos. Puedo «demostrar» que el mundo tuvo un comienzo en el tiempo… ¡y con igual fuerza que no lo tuvo! Señal de que la razón se pasó de su frontera ⚠️" },
      { t: "Entonces, ¿Dios no existe?", r: "No dije eso. Digo que no se puede demostrar ni refutar teóricamente. Tuve que poner límites al saber para dejar sitio a la fe… una fe que se apoya en la moral 🙏" }
    ] },
    { f: "Saber hasta dónde llegas también es sabiduría. ¿Sabías que el poeta Kleist entró en crisis al leerme? ¡Mis límites asustan! 😅" }
  ],
  voluntad: [
    { f: "Adivina: ¿qué es lo único bueno sin ninguna restricción, en el mundo y fuera de él? 🎁" },
    { yo: [
      { t: "La felicidad", r: "La felicidad puede volver arrogante a alguien. Un tirano feliz… ¿es bueno? 🤨 Intenta otra vez." },
      { t: "La inteligencia", r: "¡Un ladrón inteligente es más peligroso que uno torpe! La inteligencia puede usarse para el mal 🦹" },
      { t: "No sé", r: "Te lo digo: una buena voluntad. Querer hacer lo correcto porque es correcto 💎" }
    ] },
    { f: "La buena voluntad brilla como una joya, por sí misma, aunque no logre lo que se propone. Lo importante es el principio con que actúas." },
    { yo: [
      { t: "¿Y si ayudo porque me gusta ayudar?", r: "¡Qué bien que te guste! Pero tu acción, aunque correcta, la mueve la inclinación. Tiene valor moral pleno cuando la harías aunque no tuvieras ganas, solo por deber 🫡" },
      { t: "¿Y si ayudo para que me vean?", r: "Entonces actúas conforme al deber, pero por interés, como el comerciante que no engaña porque le conviene al negocio. Lo correcto por las razones equivocadas 🤑" }
    ] },
    { f: "No te pido que seas un robot sin emociones. Te pido que, cuando el deber y las ganas no coincidan, gane el deber. ¡Eso es carácter! 💪" }
  ],
  imperativo: [
    { f: "Te regalo una prueba moral portátil. Sirve para cualquier situación. ¿La quieres? 🧰" },
    { yo: [
      { t: "¡Sí!", r: "Antes de actuar, pregúntate: ¿puedo querer que la regla de lo que voy a hacer se vuelva ley universal, para todos? Si no puedes, no lo hagas ⚖️" },
      { t: "¿Es la regla de oro?", r: "¡No! La regla de oro depende de lo que tú desees que te hagan. Mi imperativo pide una ley que pueda valer para todos, quieras lo que quieras 🌐" }
    ] },
    { f: "Ejemplo: pides dinero prestado prometiendo devolverlo, sabiendo que no lo harás. ¿Qué pasaría si todos hicieran falsas promesas? 💸" },
    { yo: [
      { t: "Nadie creería en promesas", r: "¡Exacto! Prometer se volvería imposible. Tu regla se destruye a sí misma. Por eso es inmoral: no puedes universalizarla sin contradicción 🧨" },
      { t: "Pero solo lo haría yo…", r: "Ahí está la trampa: hacerte una excepción. La moral vale para todos por igual. Nadie es la excepción 🚫" }
    ] },
    { f: "Hay mandatos condicionados («si quieres aprobar, estudia»): son imperativos hipotéticos. Y hay uno sin condiciones: el categórico. ¡La moral no dice «si quieres»! 🙅" }
  ],
  dignidad: [
    { f: "Pregunta rápida: ¿cuánto cuesta una persona? 🏷️" },
    { yo: [
      { t: "¡Nada! No tiene precio", r: "¡Exacto! En el reino de los fines, todo tiene un precio o una dignidad. Lo que tiene precio se puede cambiar por otra cosa. Lo que tiene dignidad, no 💎" },
      { t: "Depende…", r: "¡No depende! Las cosas tienen precio; las personas, dignidad. No se compran, no se venden, no se reemplazan." }
    ] },
    { f: "De ahí otra forma de mi imperativo: trata a la humanidad, en ti y en los demás, siempre también como fin y nunca solo como medio 🤝" },
    { yo: [
      { t: "¿Y si uso al chofer del bus para llegar?", r: "¡Está bien! Lo usas como medio, pero respetas su libertad: él acepta su trabajo y le pagas. Lo inmoral es tratarlo SOLO como medio: engañarlo, obligarlo, ignorarlo 🚌" },
      { t: "¿Y uno mismo?", r: "También. Humillarte, venderte, dejarte usar… la dignidad empieza en tu propia persona 🪞" }
    ] },
    { f: "Tu Constitución empieza diciendo que Colombia está fundada en el respeto de la dignidad humana. ¡Ahí está mi idea, trabajando en tu país! 🇨🇴" }
  ],
  mentira: [
    { f: "Bonjour. Soy Benjamin Constant, escritor francés. Vengo a ponerle un problema a Monsieur Kant 😈" },
    { yo: [
      { t: "¿Qué problema?", r: "Un asesino toca a tu puerta y pregunta dónde está tu amigo, que se esconde en tu casa. ¿Le dices la verdad? 🔪🚪" },
      { t: "¡Le miento, obvio!", r: "¡Yo también! Digo que solo le debemos la verdad a quien tiene derecho a ella. Pero Kant… no está de acuerdo." }
    ] },
    { f: "[Kant entra al chat] Monsieur Constant, mentir es siempre un mal. Destruye la confianza en las declaraciones, de la que depende todo el derecho. Y si mientes y algo sale mal, tú eres responsable 📜" },
    { yo: [
      { t: "Kant, ¡eso es muy rígido!", r: "Muchos de mis lectores de hoy opinan como tú. Proponen callar, negarse a responder o tratar al asesino como un agresor del que es legítimo defenderse. ¡El debate sigue abierto! 🤔" },
      { t: "¿Por qué tanta importancia a la verdad?", r: "Porque la moral debe ser autónoma: me doy a mí mismo la ley de la razón. Si la cambio cuando me conviene, ya no es ley, sino capricho ⚖️" }
    ] },
    { f: "Autonomía: darte a ti mismo la ley racional. Heteronomía: obedecer al miedo, al premio o a la presión. ¿Tus buenas acciones de esta semana fueron autónomas? 🧭" }
  ],
  estrellas: [
    { f: "Esta noche el cielo de Königsberg está despejado. Mira hacia arriba conmigo ✨🌌" },
    { yo: [
      { t: "¡Cuántas estrellas!", r: "Ante ese cielo infinito me siento diminuto: una partícula en un universo inmenso. Y, sin embargo, hay algo en mí igual de grande…" },
      { t: "¿Qué es?", r: "La ley moral. Dos cosas llenan mi ánimo de admiración y respeto: el cielo estrellado sobre mí y la ley moral en mí 💫" }
    ] },
    { f: "Por la moral descubro que soy libre: si debo, entonces puedo. La ciencia no puede probar la libertad, pero la conciencia del deber me la revela 🕊️" },
    { yo: [
      { t: "¿Y si soy bueno y no soy feliz?", r: "Pasa mucho en este mundo, y es injusto. Por eso la razón práctica nos permite esperar: que el alma sea inmortal y que exista un Dios justo que una virtud y felicidad. No lo sé; lo espero 🙏" },
      { t: "¿Por qué está esa frase en tu tumba?", r: "Porque resume mi vida: entre la astronomía y la moral. Hoy está en alemán y en ruso, junto a la catedral de Kaliningrado 🪦" }
    ] },
    { f: "¿Sabías que a los 31 años propuse que el sistema solar nació de una nube giratoria? El cielo me acompañó siempre ☄️" }
  ],
  belleza: [
    { f: "Te muestro una flor 🌸 ¿Es bella?" },
    { yo: [
      { t: "Sí, mucho", r: "Fíjate: no quieres comértela ni venderla. Te basta mirarla. Lo bello agrada de forma desinteresada 😌" },
      { t: "Bueno, es solo una flor", r: "Entonces discutiremos. ¡Y eso es lo interesante! Cuando digo «es bella», pretendo que todos deberían estar de acuerdo, aunque no pueda probarlo con una regla 🗣️" }
    ] },
    { f: "Bello es lo que agrada universalmente sin concepto. En la belleza, la imaginación y el entendimiento juegan libres, en armonía 🎨🎶" },
    { yo: [
      { t: "¿Y lo sublime?", r: "Imagina una tormenta en el mar, un volcán en erupción, el cielo infinito. Nos sobrepasan y casi asustan 🌋🌊" },
      { t: "¿Qué tiene de bueno asustarse?", r: "Desde un lugar seguro, descubres que tu razón puede pensar lo infinito, y que ninguna fuerza natural puede aplastar tu dignidad moral. Lo sublime está, en el fondo, en ti 💥" }
    ] },
    { f: "Confesión: nunca vi el mar abierto ni una montaña alta. ¡Escribí de lo sublime con libros de viaje y mucha imaginación! 📖🏔️" }
  ],
  paz: [
    { f: "En una posada holandesa había un letrero irónico: «A la paz perpetua»… con un cementerio dibujado 🪦 ¿Solo los muertos viven en paz?" },
    { yo: [
      { t: "Ojalá que no", r: "¡Eso pienso! Por eso escribí un tratado de paz para la humanidad, con artículos, como los que firman los diplomáticos 🕊️📜" },
      { t: "¿Y qué propones?", r: "Tres artículos definitivos. Primero: la constitución de cada Estado debe ser republicana." }
    ] },
    { f: "Si los ciudadanos deben decidir si hay guerra, lo pensarán mucho, porque ellos pagan los impuestos, pelean y reconstruyen. Un rey absoluto, en cambio, decide la guerra como quien decide una fiesta 🎯" },
    { yo: [
      { t: "¿Y los otros artículos?", r: "Segundo: una federación de Estados libres (algunos ven ahí la semilla de la ONU). Tercero: hospitalidad: ningún extranjero debe ser tratado como enemigo al llegar 🌍" },
      { t: "¿Y si los humanos son malos?", r: "¡Hasta un pueblo de demonios, si son inteligentes, podría vivir en paz con buenas leyes! La paz no exige santos, sino buenas instituciones 🏛️" }
    ] },
    { f: "Tu Constitución dice en su artículo 22: la paz es un derecho y un deber de obligatorio cumplimiento. ¿Qué institución de tu colegio ayuda a la paz? 🤝" }
  ],
  historia: [
    { f: "¿La historia humana tiene sentido, o es solo una sucesión de guerras y locuras? 🤷" },
    { yo: [
      { t: "Parece puro caos", r: "Visto de cerca, sí. Pero si miras siglos enteros, quizás haya un hilo: un lento progreso hacia sociedades más justas y la paz entre los pueblos 🧵" },
      { t: "¿Cómo podría haber progreso?", r: "Con una paradoja: nuestra insociable sociabilidad. Necesitamos a los demás, pero queremos imponernos. Esa tensión nos obliga a crecer y a inventar leyes ⚔️🤝" }
    ] },
    { f: "Como los árboles de un bosque: compiten por la luz y por eso crecen rectos. El árbol solo en el campo crece torcido 🌲🌲🌲" },
    { yo: [
      { t: "¿Y lo de la madera torcida?", r: "De una madera tan torcida como la del ser humano no puede tallarse nada del todo recto. Nunca habrá sociedad perfecta. Pero podemos mejorar 🪵" },
      { t: "¿Tú también eras «madera torcida»?", r: "Sí. Mis lectores de hoy critican con razón que escribí jerarquías racistas y tuve una visión desigual de las mujeres. Usa mis propios principios, la dignidad de toda persona, para criticarme 🔍" }
    ] },
    { f: "Última lección: piensa como ciudadano del mundo. Y atrévete a saber, incluso contra tus maestros. ¡También contra mí! Sapere aude! 💡" }
  ]
};

const AVATARES = ["🕰️", "💡", "⏰", "🔄", "📐", "🧩", "🚧", "💎", "⚖️", "🚪", "✨", "🌋", "🕊️", "🪵", "🌉", "🎓"];
