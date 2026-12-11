/* ==========================================================================
   COGITO · Chats con los racionalistas (y con quienes les objetaron)
   { f: "texto" } → mensaje del personaje
   { yo: [ { t: "opción", r: "respuesta" }, ... ] } → el estudiante elige
   Tono juvenil; cada idea resume lo que dicen los textos citados en data.js.
   ========================================================================== */
const QUIEN = {
  metodo: { n: "René Descartes", e: "🧭", linea: "escribiendo en su cuarto con estufa" },
  duda: { n: "René Descartes", e: "😈", linea: "dudando de todo (incluso de ti)" },
  cogito: { n: "René Descartes", e: "💡", linea: "pensando… luego en línea" },
  dualismo: { n: "René Descartes", e: "🤖", linea: "diseccionando en Ámsterdam" },
  elisabeth: { n: "Isabel de Bohemia", e: "👑", linea: "La Haya, en el exilio" },
  pascal: { n: "Blaise Pascal", e: "🌾", linea: "en París, con su calculadora" },
  sorjuana: { n: "Sor Juana Inés de la Cruz", e: "📚", linea: "convento de San Jerónimo, México" },
  spinoza: { n: "Baruch Spinoza", e: "🔍", linea: "puliendo lentes en La Haya" },
  afectos: { n: "Baruch Spinoza", e: "🌊", linea: "estudiando emociones como triángulos" },
  libertad: { n: "Baruch Spinoza", e: "🗽", linea: "escribiendo sin firmar" },
  monadas: { n: "Gottfried W. Leibniz", e: "✨", linea: "Hannover, entre mil cartas" },
  mejormundo: { n: "Gottfried W. Leibniz", e: "🌍", linea: "en los jardines de Herrenhausen" },
  calculemus: { n: "Gottfried W. Leibniz", e: "🧮", linea: "construyendo una calculadora" },
  conway: { n: "Anne Conway", e: "🌱", linea: "Ragley Hall, Inglaterra" }
};

const CHATS = {
  metodo: [
    { f: "Bonjour. Soy René Descartes. Acabo de terminar el colegio con los jesuitas, el mejor de Francia 🎓" },
    { f: "Y tengo un problema: aprendí muchísimo… pero casi nada me parece seguro. Cada filósofo dice una cosa distinta 😩" },
    { yo: [
      { t: "¿Nada te parece seguro?", r: "Solo las matemáticas: ahí 2 + 3 siempre es 5, digan lo que digan. ¿Por qué no construir todo el saber así, paso a paso?" },
      { t: "¿Y qué hiciste?", r: "Dejé los libros y me fui a leer «el gran libro del mundo»: viajé, fui soldado, conocí gente de todas partes 🌍" }
    ] },
    { f: "Un día de invierno, en Alemania, me encerré en un cuarto con estufa y pensé todo el día. Ahí decidí: voy a buscar un método." },
    { f: "Cuatro reglas: 1️⃣ no aceptar nada que no sea evidente. 2️⃣ dividir cada problema en partes. 3️⃣ ir de lo simple a lo complejo. 4️⃣ revisar todo para no olvidar nada." },
    { yo: [
      { t: "¡Parece un método para hacer tareas!", r: "¡Exacto! 😄 Sirve para la filosofía, para la física… y para tus tareas de matemáticas. Pruébalo." },
      { t: "¿Por qué escribiste en francés?", r: "Porque el buen sentido es lo mejor repartido del mundo. No hace falta saber latín para pensar bien 💪" }
    ] },
    { f: "Por cierto: en mi libro de geometría inventé una forma de dibujar las ecuaciones con dos ejes, x e y. Creo que tus profes de matemáticas la usan 😉📈" }
  ],
  duda: [
    { f: "Hoy voy a hacer algo radical. Voy a dudar de TODO lo que pueda tener la más mínima duda 🤔" },
    { yo: [
      { t: "¿De todo todo?", r: "De todo. No porque crea que todo es falso, sino para ver si queda algo que resista. Si una casa tiene malas bases, hay que derribarla y empezar de cero 🏚️" },
      { t: "¿No es un poco exagerado?", r: "Una vez en la vida, sí. Es como revisar todas las manzanas de un canasto para sacar las podridas 🍎" }
    ] },
    { f: "Primero: los sentidos. A veces me engañan. Un remo en el agua parece quebrado. ¿Por qué confiar en lo que me ha engañado aunque sea una vez?" },
    { f: "Segundo: anoche soñé que estaba aquí, sentado junto al fuego… y estaba en la cama 😳 ¿Cómo sé que ahora no estoy soñando?" },
    { yo: [
      { t: "Porque me pellizco 🤏", r: "¡También puedes soñar que te pellizcas! 😅 No hay señales seguras para distinguir el sueño de la vigilia." },
      { t: "Pero 2 + 2 = 4 incluso en sueños", r: "Buen punto. Por eso necesito una duda aún más fuerte…" }
    ] },
    { f: "Imagina un genio maligno, muy poderoso y astuto, que dedica toda su energía a engañarme. Me hace ver un cielo que no existe… y me hace equivocarme incluso al sumar 😈" },
    { f: "¿Queda algo en pie? Te lo cuento en la próxima estación 😏" }
  ],
  cogito: [
    { f: "¡Lo encontré! 💡 Aunque el genio maligno me engañe en todo…" },
    { yo: [
      { t: "¿Qué encontraste?", r: "Para que me engañe, yo tengo que existir. Si dudo, pienso. Si pienso, existo. Je pense, donc je suis. Pienso, luego existo." },
      { t: "¿Y si también te engaña en eso?", r: "Que me engañe todo lo que quiera: nunca hará que yo no sea nada mientras pienso que soy algo. Esa verdad aguanta cualquier duda." }
    ] },
    { f: "Ni los escépticos más extravagantes pueden tumbarla. Es mi primer principio, mi punto firme. Como el punto (0, 0) de un plano 📍" },
    { yo: [
      { t: "Pero ¿qué eres tú?", r: "Una cosa que piensa: que duda, entiende, afirma, niega, quiere, imagina y siente. De mi cuerpo todavía no estoy seguro 😬" },
      { t: "¿Y ahora qué?", r: "Ahora reconstruyo todo desde ahí: Dios, el mundo, la ciencia. Lo claro y distinto será mi criterio de verdad." }
    ] },
    { f: "Dato: Agustín escribió algo parecido hace más de mil años: «si me engaño, existo». Los grandes se leen entre sí 📚" }
  ],
  dualismo: [
    { f: "Hoy te hablo de mi teoría más famosa… y más discutida 😅" },
    { f: "Hay dos tipos de cosas en el mundo: la cosa que piensa (tu mente) y la cosa extensa (todo lo que ocupa espacio: tu cuerpo, las piedras, los planetas) 🧠📏" },
    { yo: [
      { t: "¿Mi cuerpo no piensa?", r: "Para mí, el cuerpo es como una máquina maravillosa: un reloj muy complejo, con tubos, cuerdas y resortes. ¡Como las estatuas mecánicas de las fuentes de los jardines reales! ⚙️" },
      { t: "¿Y los animales?", r: "Pensaba que eran máquinas muy complejas, sin alma pensante. Hoy casi nadie está de acuerdo conmigo en eso, y con razón 🐶" }
    ] },
    { f: "La pregunta del millón: si la mente no ocupa espacio, ¿cómo mueve el brazo? 🤔" },
    { yo: [
      { t: "¿Cómo?", r: "Mi respuesta: se encuentran en una glándula pequeñita en el centro del cerebro, la glándula pineal." },
      { t: "Eso suena raro…", r: "Ya me lo dijeron 😓 Una princesa me escribió una carta que me dejó pensando mucho tiempo. Pregúntale a ella." }
    ] }
  ],
  elisabeth: [
    { f: "Soy Isabel, princesa de Bohemia. Bueno, princesa sin reino: mi padre lo perdió en una guerra y vivimos exiliados en La Haya 👑" },
    { yo: [
      { t: "¿Qué haces en el exilio?", r: "Estudio: lenguas, matemáticas, filosofía. Mis hermanos me llaman «la Griega» 🤓" },
      { t: "¿Por qué no fuiste a la universidad?", r: "Las mujeres no podemos entrar. Así que hago filosofía por cartas ✉️" }
    ] },
    { f: "En 1643 le escribí a Descartes. Le pregunté algo muy simple: si el alma es solo una cosa que piensa, sin extensión, ¿cómo mueve el cuerpo?" },
    { f: "Porque para mover algo hay que empujarlo, tocarlo. ¡Y para tocar algo hay que ocupar espacio! 🤷‍♀️" },
    { yo: [
      { t: "¿Y qué te respondió?", r: "Algo sobre «nociones primitivas»… Muy elegante, pero no me convenció. Le dije que me sería más fácil darle materia al alma que imaginar algo inmaterial moviendo un cuerpo." },
      { t: "¡Lo dejaste sin respuesta!", r: "Digamos que lo puse a pensar 😏 Seguimos escribiéndonos siete años. Me dedicó un libro y escribió otro sobre las pasiones pensando en mis preguntas." }
    ] },
    { f: "Mis cartas se publicaron completas más de doscientos años después. Pero mi pregunta sigue viva: hoy los neurocientíficos aún discuten cómo el cerebro produce la mente 🧠" }
  ],
  pascal: [
    { f: "Salut! Blaise Pascal. A los 19 inventé una calculadora para ayudar a mi papá con los impuestos 🧮" },
    { yo: [
      { t: "¡Genio!", r: "También estudié el vacío y la presión del aire, y con mi amigo Fermat inventé el cálculo de probabilidades… a partir de un problema de apuestas 🎲" },
      { t: "¿Para qué sirve eso?", r: "Hoy lo usan los seguros, el clima, los juegos, la inteligencia artificial… ¡casi todo!" }
    ] },
    { f: "Pero un día entendí algo: el ser humano es frágil como una caña. Un vapor, una gota de agua basta para matarlo 🌾" },
    { f: "Pero es una caña que PIENSA. Aunque el universo lo aplaste, el ser humano es más noble, porque sabe que muere. El universo no sabe nada 🌌" },
    { yo: [
      { t: "¿Y la razón lo puede todo?", r: "No. El corazón tiene sus razones que la razón no conoce ❤️ Hay verdades que se sienten antes de demostrarse." },
      { t: "¿Y la famosa apuesta?", r: "Si apuestas a que Dios existe y ganas, lo ganas todo; si pierdes, no pierdes casi nada. Es un cálculo de probabilidades… para quien no logra decidirse." }
    ] },
    { f: "Ah, y antes de morir monté un negocio: coches de caballos con rutas fijas por París, a cinco sueldos el viaje. ¡El primer transporte público! 🐴🚌" }
  ],
  sorjuana: [
    { f: "Soy Juana Inés. Te escribo desde mi celda en el convento de San Jerónimo, en México, rodeada de libros 📚" },
    { yo: [
      { t: "¿Por qué eres monja?", r: "Para poder estudiar. Casarme me habría quitado el tiempo, y la universidad no aceptaba mujeres. De niña hasta quise ir vestida de hombre 😤" },
      { t: "¿Desde cuándo estudias?", r: "Aprendí a leer a los tres años, a escondidas, siguiendo a mi hermana a la escuela." }
    ] },
    { f: "Te cuento un truco: de niña me cortaba el pelo cuatro o seis dedos y me ponía una meta: aprender algo antes de que creciera. Si no lo lograba, ¡tijera otra vez! ✂️" },
    { f: "Una vez me prohibieron leer. Entonces estudié todo lo que veía: el trompo que bailan las niñas, la cocina… El huevo se une y se fríe en la manteca, pero se despedaza en el almíbar 🍳" },
    { yo: [
      { t: "¿Filosofía en la cocina?", r: "¡Claro! Si Aristóteles hubiera guisado, mucho más hubiera escrito 😄" },
      { t: "¿Por qué tanto estudiar?", r: "Lo único que he deseado es estudiar para ignorar menos. No para presumir, sino para entender." }
    ] },
    { f: "Un obispo, disfrazado de «sor Filotea», me aconsejó dejar los estudios. Le respondí con una carta defendiendo el derecho de todas las mujeres a pensar ✍️💜" }
  ],
  spinoza: [
    { f: "Hola. Soy Baruch Spinoza. Vivo en una pieza alquilada y me gano la vida puliendo lentes para microscopios 🔍" },
    { yo: [
      { t: "¿No eras filósofo?", r: "Sí, pero prefiero no depender de nadie. Me ofrecieron ser profesor en Heidelberg y dije que no: quería ser libre para pensar." },
      { t: "¿Por qué vives solo?", r: "A los 23 años me expulsaron de mi comunidad judía en Ámsterdam por mis ideas sobre Dios. Fue muy duro 💔" }
    ] },
    { f: "Mi idea central: solo hay UNA sustancia. Infinita. Puedes llamarla Dios… o Naturaleza. Deus sive Natura 🌌" },
    { yo: [
      { t: "¿Dios es la naturaleza?", r: "Dios no es un rey sentado en una nube que se enoja o premia. Es la Naturaleza misma, que actúa con la misma necesidad con que existe." },
      { t: "¿Y yo qué soy?", r: "Un «modo» de esa sustancia: como una ola es un modo del mar 🌊 Tus pensamientos y tu cuerpo son dos caras de lo mismo." }
    ] },
    { f: "Escribí mi Ética como un libro de geometría: definiciones, axiomas, demostraciones. Q. E. D. 📐" },
    { f: "Mi lema está en mi sello, bajo una rosa: «Caute». Con cautela 🌹 En mi época, pensar libremente era peligroso." }
  ],
  afectos: [
    { f: "¿Sabes cómo estudio las emociones? Como si fueran triángulos 📐" },
    { yo: [
      { t: "¿No es muy frío?", r: "Al contrario: no me burlo de ellas ni las lloro. Quiero entenderlas. Entender una emoción ya es empezar a transformarla 🧘" },
      { t: "¿Cuál es la primera emoción?", r: "Antes que todas está el conatus: el esfuerzo de cada cosa por seguir existiendo. Tú, una planta, un gato: todos queremos seguir siendo 🌱" }
    ] },
    { f: "Cuando tu potencia de actuar aumenta, sientes alegría 😊 Cuando disminuye, tristeza 😔 Y el deseo es tu esencia misma." },
    { f: "Todas las demás emociones salen de ahí. El amor es alegría acompañada de la idea de su causa. El odio, tristeza con la idea de su causa." },
    { yo: [
      { t: "¿Y soy libre?", r: "La gente se cree libre porque conoce sus deseos… pero ignora sus causas. Como una piedra que, al caer, pensara que cae porque quiere 🪨" },
      { t: "Entonces, ¿cómo ser libre?", r: "Entendiendo las causas de lo que sientes. ¿Por qué quieres ese celular? ¿Quién te hizo desearlo? Ahí empieza la libertad 🔓" }
    ] }
  ],
  libertad: [
    { f: "Hoy publico un libro… sin poner mi nombre 🤫 Se llama Tratado teológico-político." },
    { yo: [
      { t: "¿Por qué sin nombre?", r: "Porque defiendo algo peligroso: la libertad de pensar y de expresarse. Y porque leo la Biblia como un historiador: quién la escribió, cuándo, para quién." },
      { t: "¿Qué dice?", r: "Que un Estado no puede prohibir pensar. Si lo intenta, se vuelve violento y la gente vive con miedo." }
    ] },
    { f: "El fin del Estado no es convertir a las personas en bestias o en máquinas. Es que puedan usar libremente su razón. El fin del Estado es la libertad 🗽" },
    { f: "Lo atacaron muchísimo. Un crítico dijo que había sido «forjado en el infierno» 🔥😅" },
    { yo: [
      { t: "¿Te metiste en problemas?", r: "En 1672 una multitud asesinó en La Haya a los hermanos De Witt, gobernantes republicanos. Quise pegar un cartel: «los últimos de los bárbaros»." },
      { t: "¿Y lo pegaste?", r: "Mi casero me encerró con llave para que no me mataran. Hizo bien 😬" }
    ] },
    { f: "Hoy tu Constitución, en el artículo 20, garantiza la libertad de expresar tu pensamiento. Defiéndela con razones, no con gritos 💬" }
  ],
  monadas: [
    { f: "Guten Tag! Leibniz. Abogado, diplomático, bibliotecario, matemático, inventor… y escribo unas cuantas cartas: a más de mil personas ✉️😅" },
    { yo: [
      { t: "¿Tú inventaste el cálculo?", r: "Sí, y Newton también, cada uno por su lado. Peleamos años por eso 🙄 Pero el ∫ y el dx que usarás en la universidad son míos 😎" },
      { t: "¿De qué está hecho el mundo?", r: "De mónadas: unidades simples, sin partes, que no son materia. Algo parecido a pequeñas almas o puntos de fuerza ✨" }
    ] },
    { f: "Cada mónada refleja el universo entero desde su punto de vista, como un espejo vivo 🪞" },
    { f: "Y las mónadas no tienen ventanas: nada entra ni sale de ellas." },
    { yo: [
      { t: "¿Entonces cómo se coordinan?", r: "Dios las sincronizó desde el principio, como relojes que marcan la misma hora sin tocarse ⏰⏰ Es la armonía preestablecida." },
      { t: "¿Y la mente y el cuerpo?", r: "Así resuelvo el problema de Descartes: no se tocan, pero van perfectamente coordinados. ¡Elegante! ¿No?" }
    ] },
    { f: "Y una regla de oro: nada sucede sin una razón suficiente. Siempre puedes preguntar «¿por qué así y no de otro modo?» 🧐" }
  ],
  mejormundo: [
    { f: "Te hago una pregunta difícil: si Dios es bueno, sabio y todopoderoso… ¿por qué existe el mal? 😟" },
    { yo: [
      { t: "No sé…", r: "Es la pregunta más dura de la filosofía. Le dediqué un libro entero, la Teodicea: la «justificación de Dios»." },
      { t: "Quizá Dios no existe", r: "Esa es una respuesta posible, y muchos la dan. Yo intento otra. Escúchala y luego juzga 🤝" }
    ] },
    { f: "Dios, antes de crear, vio infinitos mundos posibles. Y eligió el mejor. No uno sin ningún mal, sino el que tiene la mejor combinación de bien, variedad y orden 🌍" },
    { f: "Piensa en un cuadro: sin sombras no se verían las luces. O en una canción: a veces una disonancia hace más bella la melodía 🎵" },
    { yo: [
      { t: "¿Y un terremoto?", r: "Esa objeción me la hicieron después de mi muerte. En 1755 un terremoto destruyó Lisboa, y Voltaire se burló de mí en su novela Cándido 😬" },
      { t: "Me convence", r: "Gracias. Pero escucha también a Voltaire: decirle «todo está bien» a quien sufre puede ser cruel. Piensa con los dos." }
    ] }
  ],
  calculemus: [
    { f: "Tengo un sueño: un lenguaje de símbolos tan exacto como el álgebra, donde se pueda escribir cualquier pensamiento 🔣" },
    { yo: [
      { t: "¿Para qué?", r: "Para que las discusiones se resuelvan como cuentas. Dos filósofos en desacuerdo tomarían el lápiz y dirían: ¡Calculemus! ¡Calculemos! 🧮" },
      { t: "¿No suena aburrido?", r: "Suena a paz 😄 Imagina: menos peleas y más razones." }
    ] },
    { f: "También construí una calculadora que multiplica y divide. Y estudié un sistema con solo dos números: 0 y 1 💡" },
    { yo: [
      { t: "¿Solo 0 y 1?", r: "Sí: 1 es 1, 10 es dos, 11 es tres, 100 es cuatro… Con dos signos escribes cualquier número." },
      { t: "¡Así funcionan los computadores!", r: "¿De verdad? 🤩 Yo lo comparé con los hexagramas del I Ching, un libro chino que conocí gracias a misioneros jesuitas en China." }
    ] },
    { f: "Admiro mucho la cultura china. Creo que Europa y China deberían intercambiar sabiduría, no solo mercancías 🤝🇨🇳" }
  ],
  conway: [
    { f: "Hello. Soy Anne Conway. Escribo desde mi casa, Ragley Hall, en Inglaterra 🌱" },
    { yo: [
      { t: "¿Fuiste a la universidad?", r: "No: estaba prohibida para las mujeres. Estudié latín, griego, hebreo y filosofía, y tuve como amigo por cartas a Henry More, de Cambridge ✉️" },
      { t: "¿Cómo te va?", r: "Sufro migrañas terribles desde joven. Ningún médico ha podido curarme 😣 Pero el dolor me hizo pensar mucho." }
    ] },
    { f: "Leí a Descartes. Él dice que la materia está muerta, que el cuerpo es una máquina y los animales también 🤖" },
    { f: "Yo creo lo contrario: TODO está vivo y siente, en distintos grados. Materia y espíritu no son opuestos, sino grados de una misma realidad 🌿" },
    { yo: [
      { t: "¿Los animales sienten?", r: "Por supuesto. Tratarlos como máquinas es un error… y una crueldad 🐾" },
      { t: "¿Y Spinoza?", r: "Tampoco estoy de acuerdo con él: Dios no es lo mismo que el mundo. Pero el mundo sí está lleno de vida." }
    ] },
    { f: "Mi libro se publicó después de mi muerte, sin mi nombre. Leibniz lo leyó y escribió que sus ideas se parecían un poco a las mías 😊" }
  ]
};

const AVATARES = ["💡", "📐", "🧭", "😈", "🌾", "📚", "🔍", "🌊", "✨", "🧮", "🌱", "👑", "🤖", "🎲", "📍", "✏️"];
