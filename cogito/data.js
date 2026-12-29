/* ==========================================================================
   COGITO · El racionalismo del siglo XVII — contenidos
   --------------------------------------------------------------------------
   Textos cotejados (fuente en línea indicada en cada nota):
   · Descartes, Discurso del método (1637): texto francés de la edición
     bilingüe de la Universidad de Duke (ortografía antigua: «étoit»).
   · Spinoza, Ética (1677): texto latino en sacred-texts.com.
   · Leibniz, Monadología (1714): texto francés del ILIESI-CNR (Roma).
   · Pascal, Pensamientos: texto francés de apuntes de la Universidad de Stanford.
   · Sor Juana Inés de la Cruz, Respuesta a sor Filotea (1691): marxists.org.
   Lo que no pudimos cotejar se da como RESUMEN en español (l: "es").
   Numeración de Pascal: B = Brunschvicg, L = Lafuma.
   Las traducciones son versiones didácticas propias.
   ========================================================================== */

const SECCIONES = {
  metodo:    { nombre: "Descartes: empezar de cero", color: "#ffd166", lema: "Dudar de todo una vez en la vida" },
  dialogo:   { nombre: "Objeciones y otras razones", color: "#ef6f8c", lema: "El corazón tiene sus razones" },
  sustancia: { nombre: "Spinoza: Dios o la Naturaleza", color: "#7bdcb5", lema: "No reír ni llorar, sino entender" },
  armonia:   { nombre: "Leibniz y la armonía", color: "#7cb8ff", lema: "Nada sucede sin razón" }
};

const PARADAS = [
  /* ============================ DESCARTES ============================ */
  {
    id: "metodo", seccion: "metodo", quien: "René Descartes", nombre: "Descartes y el método", orig: "Discours de la méthode", l: "fr", emoji: "🧭",
    fechas: "1596 – 1650", lema: "Conducir bien la razón",
    bio: [
      "René Descartes nació en La Haye, en Turena (Francia); hoy el pueblo se llama Descartes. Estudió con los jesuitas en el colegio de La Flèche, uno de los mejores de Europa. Al terminar, sintió que había aprendido mucho, pero que casi nada era seguro… salvo las matemáticas.",
      "Decidió leer «el gran libro del mundo»: viajó, fue soldado voluntario y, según cuenta, el 10 de noviembre de 1619, encerrado en una habitación con estufa en Alemania, tuvo la idea de reconstruir todo el saber sobre bases firmes. Vivió veinte años en los Países Bajos, donde había más libertad para pensar.",
      "En 1637 publicó en francés (no en latín, para que lo leyera cualquiera con «buen sentido») el Discurso del método, junto con tres ensayos científicos. Uno de ellos, La geometría, unió el álgebra con la geometría: de ahí viene el plano cartesiano que usas en matemáticas."
    ],
    ideas: [
      "Racionalismo: la razón, no los sentidos, es la fuente principal del conocimiento seguro, como en las matemáticas.",
      "Las cuatro reglas del método: 1) evidencia (no aceptar nada que no sea claro y distinto); 2) análisis (dividir el problema en partes); 3) orden (de lo simple a lo complejo); 4) enumeración (revisar todo para no omitir nada).",
      "Moral provisional: mientras reconstruye el saber, Descartes se da reglas para vivir: obedecer las leyes y costumbres de su país, ser firme en sus decisiones y cambiarse a sí mismo antes que al mundo.",
      "Plano cartesiano: cada punto se describe con dos números (x, y). Geometría y álgebra quedan unidas."
    ],
    frases: [
      { o: "Le bon sens est la chose du monde la mieux partagée ; car chacun pense en être si bien pourvu", l: "fr", es: "El buen sentido es la cosa mejor repartida del mundo, pues cada cual piensa estar tan bien provisto de él…", ref: "Descartes, Discurso del método, primera parte", nota: "Cotejado con la edición bilingüe de la Universidad de Duke. Hay ironía: todos creen tener suficiente… Lo importante, dice, no es tener buena mente, sino aplicarla bien.", autor: "Descartes" },
      { o: "Le premier étoit de ne recevoir jamais aucune chose pour vraie que je ne la connusse évidemment être telle", l: "fr", es: "La primera (regla) era no aceptar nunca nada como verdadero sin conocer con evidencia que lo era.", ref: "Descartes, Discurso del método, segunda parte", nota: "Primera de las cuatro reglas del método. «Étoit» es la ortografía del siglo XVII (hoy «était»).", autor: "Descartes" }
    ],
    videos: [{ id: "BUJJkB6MYrg", titulo: "René Descartes para principiantes: «Pienso, luego existo»", canal: "Filo News", idioma: "Español" }],
    curiosidad: "De niño, Descartes tenía salud frágil y los jesuitas de La Flèche le permitían quedarse en la cama por las mañanas. Conservó la costumbre toda su vida: pensaba acostado hasta tarde. Irónicamente, murió en Suecia después de dar clases a la reina Cristina… a las cinco de la mañana, en pleno invierno.",
    reflexion: "Descartes dice que lo importante no es ser inteligente, sino usar bien la inteligencia. Elige un problema real (una tarea, una pelea, una decisión) y aplícale las cuatro reglas del método. ¿Te ayudó?",
    quiz: [
      { p: "¿Por qué Descartes escribió el Discurso en francés y no en latín?", o: ["Para que lo leyera cualquiera con buen sentido, no solo los sabios", "Porque no sabía latín", "Porque el rey lo obligó", "Por error"], r: 0, e: "Quería un público amplio." },
      { p: "¿Cuál es la primera regla del método?", o: ["No aceptar nada como verdadero sin evidencia", "Obedecer a los profesores", "Creer en los sentidos", "Memorizar todo"], r: 0, e: "La regla de la evidencia." },
      { p: "¿Qué dice la segunda regla?", o: ["Dividir cada dificultad en tantas partes como sea posible", "Empezar por lo más difícil", "No revisar nada", "Preguntar a otros"], r: 0, e: "Es la regla del análisis." },
      { p: "¿Qué herramienta matemática viene de La geometría de Descartes?", o: ["El plano cartesiano", "El ábaco", "La calculadora", "El compás"], r: 0, e: "Puntos descritos con coordenadas (x, y)." },
      { p: "¿Qué es el racionalismo?", o: ["La idea de que la razón es la fuente principal del conocimiento seguro", "La idea de que todo viene de los sentidos", "Una religión", "Una dieta"], r: 0, e: "Su modelo son las matemáticas." }
    ]
  },
  {
    id: "duda", seccion: "metodo", quien: "René Descartes", nombre: "El genio maligno", orig: "genius malignus", l: "la", emoji: "😈",
    fechas: "Meditaciones metafísicas, 1641", lema: "¿Y si todo fuera un engaño?",
    bio: [
      "En las Meditaciones metafísicas (1641, en latín), Descartes hace un experimento radical: dudar de todo lo que pueda tener la más mínima duda. No porque crea que todo es falso, sino para encontrar algo absolutamente seguro. Es la «duda metódica».",
      "Primero duda de los sentidos: a veces nos engañan (un palo parece quebrado en el agua). Luego del mundo entero: cuando soñamos, creemos que es real; ¿cómo sé que ahora no sueño? Incluso duda de las matemáticas.",
      "Y lleva la duda al extremo: imagina un «genio maligno», muy poderoso y astuto, que dedica toda su energía a engañarlo. Quizá el cielo, la tierra, los colores y su propio cuerpo sean solo ilusiones creadas por ese genio. ¿Queda algo en pie?"
    ],
    ideas: [
      "Duda metódica: no es escepticismo para quedarse en la duda, sino un camino para encontrar la certeza.",
      "Argumento del sueño: no hay señales seguras para distinguir la vigilia del sueño.",
      "Genio maligno: una hipótesis extrema para poner a prueba todo, incluso las verdades matemáticas.",
      "Hoy: la película Matrix (1999) y el experimento del «cerebro en una cubeta» son versiones modernas de esta duda."
    ],
    frases: [
      { o: "genius malignus", l: "es", es: "Supondré que no un Dios óptimo, fuente de la verdad, sino un genio maligno, sumamente poderoso y astuto, ha puesto toda su industria en engañarme.", ref: "Descartes, Meditaciones metafísicas I (resumen)", nota: "Resumen fiel del final de la primera meditación. No cotejamos aquí el texto latino de 1641." },
      { o: "rêve", l: "es", es: "Cuando pienso con atención, veo con claridad que no hay indicios seguros para distinguir la vigilia del sueño.", ref: "Descartes, Meditaciones metafísicas I (resumen)", nota: "El argumento del sueño. Resumen, no cita literal." }
    ],
    videos: [],
    curiosidad: "Descartes también usó su duda para la ciencia: estudió el arcoíris haciendo experimentos con una esfera de vidrio llena de agua, y explicó correctamente por qué el arcoíris principal forma un ángulo de unos 42 grados. Dudar no le impidió experimentar.",
    reflexion: "Hoy existen videos falsos hechos con inteligencia artificial que parecen reales. ¿Es una especie de «genio maligno» moderno? ¿Qué método usarías para no ser engañado?",
    quiz: [
      { p: "¿Para qué duda Descartes de todo?", o: ["Para encontrar algo absolutamente seguro", "Porque es pesimista", "Para no estudiar", "Para molestar a los jesuitas"], r: 0, e: "La duda metódica es un camino, no una meta." },
      { p: "¿Por qué duda de los sentidos?", o: ["Porque a veces nos engañan", "Porque no tiene ojos", "Porque son muy caros", "No duda de ellos"], r: 0, e: "Un palo en el agua parece quebrado." },
      { p: "¿Qué es el «genio maligno»?", o: ["Una hipótesis: un ser poderoso que podría engañarnos en todo", "Un personaje de cuento infantil", "Un profesor de Descartes", "Un demonio real que vio"], r: 0, e: "Es un recurso para llevar la duda al extremo." },
      { p: "¿Qué dice el argumento del sueño?", o: ["Que no hay señales seguras para distinguir vigilia y sueño", "Que hay que dormir ocho horas", "Que los sueños predicen el futuro", "Que nunca soñamos"], r: 0, e: "¿Cómo sabes que ahora no sueñas?" },
      { p: "¿Qué película moderna se inspira en esta duda?", o: ["Matrix", "Frozen", "Toy Story", "El rey león"], r: 0, e: "¿Y si el mundo fuera una simulación?" }
    ]
  },
  {
    id: "cogito", seccion: "metodo", quien: "René Descartes", nombre: "Pienso, luego existo", orig: "je pense, donc je suis", l: "fr", emoji: "💡",
    fechas: "Discurso del método IV (1637)", lema: "La primera certeza",
    bio: [
      "Después de dudar de todo, Descartes se da cuenta de algo: aunque el genio maligno lo engañe en todo, para ser engañado tiene que existir. Mientras duda, piensa; y mientras piensa, existe. Esa verdad resiste cualquier duda.",
      "Lo escribió en francés en el Discurso (1637): «je pense, donc je suis». La fórmula latina «cogito, ergo sum» aparece en los Principios de la filosofía (1644). En las Meditaciones dice que la proposición «yo soy, yo existo» es verdadera cada vez que la pienso.",
      "Pero ¿qué soy yo? Una «cosa que piensa» (res cogitans): que duda, entiende, afirma, niega, quiere, imagina y siente. A partir de esta primera certeza, Descartes intenta reconstruir todo lo demás: la existencia de Dios, la del mundo y la ciencia."
    ],
    ideas: [
      "El cogito: la existencia del sujeto que piensa es la primera verdad indudable.",
      "Criterio de verdad: lo que concibo de forma clara y distinta es verdadero.",
      "El yo como punto de partida: con Descartes, la filosofía moderna empieza por el sujeto que conoce.",
      "Antecedente: Agustín ya había escrito «si me engaño, existo» (La ciudad de Dios XI 26). Descartes lo convierte en el fundamento de todo un sistema."
    ],
    frases: [
      { o: "cette vérité, je pense, donc je suis, étoit si ferme et si assurée", l: "fr", es: "…esta verdad: pienso, luego existo, era tan firme y tan segura…", ref: "Descartes, Discurso del método, cuarta parte", nota: "Cotejado con la edición bilingüe de la Universidad de Duke.", autor: "Descartes" },
      { o: "que toutes les plus extravagantes suppositions des sceptiques n'étoient pas capables de l'ébranler", l: "fr", es: "…que todas las suposiciones más extravagantes de los escépticos no eran capaces de hacerla tambalear…", ref: "Descartes, Discurso del método, cuarta parte", nota: "Y concluye: «juzgué que podía aceptarla sin escrúpulo como el primer principio de la filosofía que buscaba».", autor: "Descartes" }
    ],
    videos: [{ id: "BUJJkB6MYrg", titulo: "René Descartes para principiantes: «Pienso, luego existo»", canal: "Filo News", idioma: "Español" }],
    curiosidad: "En los billetes y monedas, en camisetas y memes, «pienso, luego existo» es quizá la frase filosófica más famosa del mundo. Pero muchas veces se malinterpreta como «si piensas mucho, existes más». Descartes quería decir algo más simple y más profundo: no puedo dudar de que existo mientras pienso.",
    reflexion: "Descartes encontró una sola certeza: existo mientras pienso. ¿Cuál es la cosa de la que estás más seguro en tu vida? ¿Resiste la prueba del «genio maligno»?",
    quiz: [
      { p: "¿Por qué el «pienso, luego existo» resiste la duda?", o: ["Porque para dudar o ser engañado tengo que existir", "Porque lo dice la Biblia", "Porque lo ve con sus ojos", "Porque es una costumbre"], r: 0, e: "Incluso si me engaño, existo." },
      { p: "¿En qué obra aparece por primera vez «je pense, donc je suis»?", o: ["En el Discurso del método (1637)", "En la Ética de Spinoza", "En Utopía", "En la Monadología"], r: 0, e: "En la cuarta parte." },
      { p: "Según Descartes, ¿qué soy yo?", o: ["Una cosa que piensa (res cogitans)", "Un cuerpo nada más", "Un sueño", "Un número"], r: 0, e: "Que duda, entiende, quiere, imagina y siente." },
      { p: "¿Qué filósofo antiguo había dicho algo parecido?", o: ["Agustín: «si me engaño, existo»", "Aristóteles", "Epicuro", "Tales"], r: 0, e: "La ciudad de Dios XI 26." },
      { p: "¿Cuál es el criterio de verdad de Descartes?", o: ["La claridad y distinción", "La opinión de la mayoría", "La tradición", "La fuerza"], r: 0, e: "Lo que concibo clara y distintamente es verdadero." }
    ]
  },
  {
    id: "dualismo", seccion: "metodo", quien: "René Descartes", nombre: "Mente y cuerpo", orig: "res cogitans · res extensa", l: "la", emoji: "🤖",
    fechas: "Meditaciones VI y Las pasiones del alma (1649)", lema: "Dos sustancias",
    bio: [
      "Para Descartes, la realidad tiene dos tipos de sustancias: la «cosa pensante» (res cogitans), que es la mente, y la «cosa extensa» (res extensa), que es la materia: todo lo que ocupa espacio y se puede medir. La mente no ocupa espacio; el cuerpo no piensa.",
      "El cuerpo, para él, funciona como una máquina, igual que un reloj o las fuentes con autómatas de los jardines reales. Los animales serían máquinas muy complejas, sin alma pensante. Esta idea impulsó la medicina y la fisiología, pero también se ha criticado mucho por cómo trata a los animales.",
      "El gran problema: si son tan distintas, ¿cómo se comunican la mente y el cuerpo? Si decido mover la mano, la mano se mueve. Descartes propuso que se unen en la glándula pineal, en el centro del cerebro. Muy pocos quedaron convencidos… empezando por una princesa."
    ],
    ideas: [
      "Dualismo: mente y cuerpo son dos sustancias diferentes.",
      "Mecanicismo: la naturaleza (y el cuerpo) se explica por figura y movimiento, como una máquina.",
      "Glándula pineal: el punto donde, según Descartes, el alma y el cuerpo interactúan.",
      "Hoy: la neurociencia y la filosofía de la mente siguen discutiendo cómo el cerebro produce la conciencia. Es «el problema mente-cuerpo»."
    ],
    frases: [
      { o: "res cogitans", l: "la", es: "Cosa pensante: lo que duda, entiende, afirma, niega, quiere, no quiere, imagina y siente.", ref: "Descartes, Meditaciones metafísicas II (definición)", nota: "Término técnico de Descartes para la mente." },
      { o: "res extensa", l: "la", es: "Cosa extensa: lo que tiene longitud, anchura y profundidad, y se puede dividir y medir.", ref: "Descartes, Meditaciones VI y Principios de la filosofía II", nota: "Término técnico de Descartes para la materia." }
    ],
    videos: [],
    curiosidad: "En 1666, dieciséis años después de su muerte, los restos de Descartes fueron llevados de Estocolmo a París. Su cráneo se separó del resto del cuerpo y pasó por muchas manos. Hoy se exhibe en el Museo del Hombre de París… separado de su cuerpo. ¡Un dualismo literal!",
    reflexion: "Cuando estás nervioso antes de un examen, tu mente afecta a tu cuerpo (te sudan las manos). Cuando no duermes, tu cuerpo afecta a tu mente. ¿Crees que mente y cuerpo son dos cosas distintas o una sola? Da un argumento.",
    quiz: [
      { p: "¿Cuáles son las dos sustancias de Descartes?", o: ["Res cogitans (mente) y res extensa (materia)", "Agua y fuego", "Alma y espíritu", "Luz y sombra"], r: 0, e: "La mente piensa; la materia ocupa espacio." },
      { p: "¿Qué pensaba Descartes de los animales?", o: ["Que son máquinas muy complejas, sin alma pensante", "Que piensan como nosotros", "Que son dioses", "Que no existen"], r: 0, e: "Una tesis muy criticada hoy." },
      { p: "¿Dónde ubicaba la unión entre mente y cuerpo?", o: ["En la glándula pineal", "En el corazón", "En el estómago", "En la sangre"], r: 0, e: "En el centro del cerebro." },
      { p: "¿Qué es el mecanicismo?", o: ["Explicar la naturaleza por figura y movimiento, como una máquina", "Arreglar carros", "Creer en la magia", "Una religión"], r: 0, e: "El cuerpo como un reloj." },
      { p: "¿Qué gran problema deja el dualismo?", o: ["Cómo se comunican la mente y el cuerpo", "Cómo se cocina", "Quién es el rey", "Ninguno"], r: 0, e: "El problema mente-cuerpo." }
    ]
  },

  /* ======================= OBJECIONES Y OTRAS RAZONES ======================= */
  {
    id: "elisabeth", seccion: "dialogo", quien: "Isabel de Bohemia", nombre: "La princesa que objetó a Descartes", orig: "Élisabeth de Bohême", l: "fr", emoji: "👑",
    fechas: "1618 – 1680", lema: "¿Cómo mueve el alma al cuerpo?",
    bio: [
      "Isabel (Élisabeth) nació en Heidelberg, hija de Federico V, el «Rey de Invierno» de Bohemia, que perdió su trono en una guerra. La familia vivió exiliada en La Haya, en los Países Bajos. Isabel estudió lenguas, matemáticas y filosofía, y sus hermanos la apodaban «la Griega».",
      "En mayo de 1643 escribió a Descartes una carta con una pregunta que lo puso en aprietos: si el alma es solo una sustancia que piensa, sin extensión, ¿cómo puede mover el cuerpo? Todo movimiento, según la física de Descartes, supone contacto, y el contacto supone extensión. Así comenzó una correspondencia de siete años.",
      "Descartes le dedicó sus Principios de la filosofía (1644) y escribió Las pasiones del alma en parte para responder a sus preguntas sobre las emociones. Más tarde, Isabel fue abadesa del convento protestante de Herford (Alemania), donde dio refugio a grupos religiosos perseguidos."
    ],
    ideas: [
      "La objeción de Isabel: una sustancia inmaterial no puede mover algo material sin contacto. El problema mente-cuerpo, en su forma más clara.",
      "Filosofía en cartas: en el siglo XVII, la correspondencia era una forma central de hacer filosofía, sobre todo para quienes, como las mujeres, no tenían acceso a la universidad.",
      "Emociones y salud: Isabel le hablaba a Descartes de su tristeza y de su cuerpo enfermo, y lo obligó a pensar cómo las pasiones afectan la salud.",
      "Reconocimiento tardío: sus cartas a Descartes se publicaron completas en 1879. Hoy se estudia como filósofa por derecho propio."
    ],
    frases: [
      { o: "Élisabeth à Descartes, mai 1643", l: "es", es: "Os ruego que me digáis cómo el alma del hombre puede determinar a los espíritus del cuerpo para hacer las acciones voluntarias, siendo solo una sustancia pensante.", ref: "Isabel de Bohemia, carta a Descartes de mayo de 1643 (resumen)", nota: "Resumen fiel de la pregunta central de su primera carta. No cotejamos aquí el texto francés." },
      { o: "Élisabeth à Descartes, juin 1643", l: "es", es: "Me sería más fácil conceder materia y extensión al alma que concederle a un ser inmaterial la capacidad de mover un cuerpo y ser movido por él.", ref: "Isabel de Bohemia, carta a Descartes de junio de 1643 (resumen)", nota: "Resumen fiel. Isabel insiste: la respuesta de Descartes no la convence." }
    ],
    videos: [],
    curiosidad: "Descartes respondió a Isabel que la unión del alma y el cuerpo no se entiende bien con la razón pura, sino «viviendo y conversando», en la vida corriente. Algunos lectores ven en esa respuesta una confesión de que el problema no tenía solución en su sistema.",
    reflexion: "Isabel hizo una pregunta tan buena que el filósofo más famoso de su época no supo responderla bien. ¿Por qué crees que una buena pregunta puede valer tanto como una teoría? ¿Qué pregunta le harías tú a Descartes?",
    quiz: [
      { p: "¿Qué le preguntó Isabel a Descartes?", o: ["Cómo un alma sin extensión puede mover el cuerpo", "Cuál es su color favorito", "Cómo se hace un mapa", "Por qué vive en Holanda"], r: 0, e: "El problema mente-cuerpo." },
      { p: "¿Por qué Isabel vivía en La Haya?", o: ["Su familia estaba exiliada tras perder el trono de Bohemia", "Era holandesa", "Estudiaba allí", "Por vacaciones"], r: 0, e: "Su padre fue el «Rey de Invierno»." },
      { p: "¿Qué obra le dedicó Descartes?", o: ["Los Principios de la filosofía (1644)", "El Discurso del método", "La Ética", "Los Pensamientos"], r: 0, e: "Y escribió Las pasiones del alma pensando en sus preguntas." },
      { p: "¿Qué cargo tuvo Isabel al final de su vida?", o: ["Abadesa del convento protestante de Herford", "Reina de Suecia", "Profesora en París", "Embajadora"], r: 0, e: "Allí protegió a grupos perseguidos." },
      { p: "¿Por qué la correspondencia era importante para las mujeres filósofas del siglo XVII?", o: ["Porque no podían entrar en la universidad", "Porque era más barata", "Porque no sabían hablar", "No era importante"], r: 0, e: "Las cartas eran su espacio de debate." }
    ]
  },
  {
    id: "pascal", seccion: "dialogo", quien: "Blaise Pascal", nombre: "Pascal: la caña que piensa", orig: "roseau pensant", l: "fr", emoji: "🌾",
    fechas: "1623 – 1662", lema: "El corazón tiene sus razones",
    bio: [
      "Blaise Pascal nació en Clermont (Francia). Su padre lo educó en casa. A los 19 años inventó una calculadora mecánica, la «pascalina», para ayudar a su padre con los cálculos de impuestos. Hizo experimentos sobre el vacío y la presión atmosférica, y con Pierre de Fermat fundó el cálculo de probabilidades.",
      "La noche del 23 de noviembre de 1654 tuvo una intensa experiencia religiosa, que anotó en un papel (el «Memorial») y cosió en el forro de su ropa; lo llevó siempre consigo. Desde entonces se dedicó a defender el cristianismo, aunque no abandonó la ciencia.",
      "Murió a los 39 años dejando miles de notas para un gran libro: se publicaron como Pensamientos. Pascal admiraba la razón, pero mostró sus límites: el ser humano es frágil como una caña, pero es una caña que piensa, y conoce la verdad no solo por la razón, sino también por el corazón."
    ],
    ideas: [
      "Grandeza y miseria: el ser humano es el ser más frágil y, a la vez, el único que sabe que es frágil.",
      "Espíritu de geometría y espíritu de fineza: la razón que demuestra paso a paso y la intuición que capta muchas cosas a la vez.",
      "La apuesta: si Dios existe y crees, lo ganas todo; si no existe, pierdes poco. Pascal la presenta como un cálculo de probabilidades para quien no logra decidirse.",
      "El corazón: hay verdades primeras que no se demuestran, se sienten; el corazón tiene razones que la razón no conoce."
    ],
    frases: [
      { o: "L'homme n'est qu'un roseau, le plus faible de la nature, mais c'est un roseau pensant.", l: "fr", es: "El hombre no es más que una caña, la más débil de la naturaleza, pero es una caña que piensa.", ref: "Pascal, Pensamientos B 347 / L 200", nota: "Cotejado con apuntes de la Universidad de Stanford. Pascal sigue: aunque el universo lo aplastara, el hombre sería más noble que el universo, porque sabe que muere.", autor: "Pascal" },
      { o: "Pesons le gain et la perte en prenant croix que Dieu est.", l: "fr", es: "Pesemos la ganancia y la pérdida apostando cara a que Dios existe.", ref: "Pascal, Pensamientos B 233 / L 418 (la apuesta)", nota: "Cotejado con la misma fuente. Poco después: «si ganáis, lo ganáis todo; si perdéis, no perdéis nada».", autor: "Pascal" },
      { o: "Le cœur a ses raisons que la raison ne connaît point.", l: "fr", es: "El corazón tiene sus razones que la razón no conoce.", ref: "Pascal, Pensamientos B 277 / L 423", nota: "Es la lectura estándar de este fragmento, citadísima; no la cotejamos aquí con una edición en línea.", autor: "Pascal" }
    ],
    videos: [],
    curiosidad: "Pascal también inventó el transporte público. En marzo de 1662, pocos meses antes de morir, puso en marcha en París las «carrozas a cinco sueldos»: coches de caballos con rutas y horarios fijos, que cualquiera podía tomar pagando un precio bajo. ¡Fueron el primer sistema de buses urbanos de la historia!",
    reflexion: "Pascal dice que el corazón tiene razones que la razón no conoce. ¿Has tomado alguna decisión importante «con el corazón»? ¿Fue irracional o había otro tipo de razón detrás?",
    quiz: [
      { p: "¿Qué inventó Pascal a los 19 años?", o: ["Una calculadora mecánica, la pascalina", "El telescopio", "La imprenta", "El reloj"], r: 0, e: "Para ayudar a su padre con los impuestos." },
      { p: "¿Qué significa que el hombre es una «caña pensante»?", o: ["Que es frágil, pero sabe que lo es: ahí está su grandeza", "Que es una planta", "Que es muy fuerte", "Que no piensa"], r: 0, e: "Pensamientos B 347 / L 200." },
      { p: "¿Qué rama de las matemáticas fundó Pascal con Fermat?", o: ["El cálculo de probabilidades", "La geometría", "El álgebra", "La trigonometría"], r: 0, e: "A partir de problemas de juegos de azar." },
      { p: "¿Qué es la apuesta de Pascal?", o: ["Un argumento para creer en Dios basado en ganancias y pérdidas", "Un juego de cartas", "Una lotería", "Un experimento físico"], r: 0, e: "«Si ganáis, lo ganáis todo»." },
      { p: "¿Qué servicio público inventó Pascal en 1662?", o: ["Las carrozas a cinco sueldos: el primer transporte urbano", "El correo", "La biblioteca pública", "El alumbrado"], r: 0, e: "Rutas y horarios fijos en París." }
    ]
  },
  {
    id: "sorjuana", seccion: "dialogo", quien: "Sor Juana Inés de la Cruz", nombre: "Sor Juana: estudiar para ignorar menos", orig: "Respuesta a sor Filotea", l: "es", emoji: "📚",
    fechas: "c. 1648 – 1695", lema: "Si Aristóteles hubiera guisado…",
    bio: [
      "Juana Inés de Asbaje nació en San Miguel Nepantla, en la Nueva España (hoy México). Aprendió a leer a los tres años. De niña pidió a su madre que la vistiera de hombre para poder ir a la universidad, cosa prohibida a las mujeres. Leyó toda la biblioteca de su abuelo.",
      "En la corte del virrey en Ciudad de México asombró a todos: un grupo de unos cuarenta sabios la examinó y ella respondió a todo. Para poder seguir estudiando sin casarse, entró al convento de San Jerónimo, donde reunió una de las bibliotecas más grandes de América, instrumentos científicos y musicales. Escribió poesía, teatro, música y filosofía.",
      "En 1690, un obispo publicó una crítica suya a un famoso predicador y, firmando con un nombre falso de monja («sor Filotea»), le aconsejó dejar los estudios profanos. Ella respondió en 1691 con la Respuesta a sor Filotea: una defensa brillante del derecho de las mujeres a estudiar y a pensar, con ejemplos de mujeres sabias de toda la historia."
    ],
    ideas: [
      "Derecho de las mujeres al saber: Sor Juana argumenta con la Biblia, los Padres de la Iglesia y la historia que las mujeres pueden y deben estudiar.",
      "Ciencia en lo cotidiano: observaba la física de un trompo, la química de la cocina, la geometría de una habitación. «Si Aristóteles hubiera guisado…»",
      "Barroco americano: su gran poema Primero sueño cuenta el viaje del alma que intenta conocer todo el universo con la razón… y descubre sus límites.",
      "Crítica social: en sus redondillas «Hombres necios que acusáis» denuncia la doble moral con que los hombres juzgan a las mujeres."
    ],
    frases: [
      { o: "Si Aristóteles hubiera guisado, mucho más hubiera escrito.", l: "es", es: "Si Aristóteles hubiera guisado, mucho más hubiera escrito.", ref: "Sor Juana Inés de la Cruz, Respuesta a sor Filotea (1691)", nota: "Cotejado con el texto publicado en marxists.org. Lo dice después de contar lo que aprendía observando la cocina: cómo el huevo se une y se fríe en la manteca y se despedaza en el almíbar.", autor: "Sor Juana" },
      { o: "Lo que sólo he deseado es estudiar para ignorar menos", l: "es", es: "Lo único que he deseado es estudiar para ignorar menos.", ref: "Sor Juana Inés de la Cruz, Respuesta a sor Filotea (1691)", nota: "Una frase de humildad intelectual que recuerda al «solo sé que no sé nada» de Sócrates.", autor: "Sor Juana" },
      { o: "yo me cortaba de él cuatro o seis dedos", l: "es", es: "Yo me cortaba de él (del cabello) cuatro o seis dedos…", ref: "Sor Juana Inés de la Cruz, Respuesta a sor Filotea (1691)", nota: "De niña se cortaba el pelo y se ponía como plazo aprender algo antes de que volviera a crecer; si no lo lograba, se lo cortaba otra vez: no le parecía bien una cabeza adornada y vacía de noticias.", autor: "Sor Juana" }
    ],
    videos: [],
    curiosidad: "Sor Juana ha aparecido en varios billetes mexicanos, entre ellos el actual de 100 pesos. Murió en 1695 cuidando a sus hermanas del convento durante una epidemia. Para muchos es «la décima musa» y la primera gran filósofa de América.",
    reflexion: "Sor Juana aprendía ciencia en la cocina: «si Aristóteles hubiera guisado, mucho más hubiera escrito». ¿Qué cosa de tu vida diaria (cocina, deporte, música, redes) podría enseñarte filosofía o ciencia si la observaras con atención?",
    quiz: [
      { p: "¿Qué quería hacer Sor Juana de niña para ir a la universidad?", o: ["Vestirse de hombre", "Viajar a España", "Comprar un título", "Nada"], r: 0, e: "La universidad estaba prohibida a las mujeres." },
      { p: "¿Por qué entró al convento?", o: ["Para poder seguir estudiando sin casarse", "Porque la obligaron", "Porque no sabía leer", "Por castigo"], r: 0, e: "Allí reunió una gran biblioteca." },
      { p: "¿Quién era en realidad «sor Filotea»?", o: ["Un obispo que firmó con nombre falso de monja", "Una amiga de Sor Juana", "La reina", "Una alumna"], r: 0, e: "El obispo de Puebla, Manuel Fernández de Santa Cruz." },
      { p: "¿Qué defiende la Respuesta a sor Filotea?", o: ["El derecho de las mujeres a estudiar y pensar", "Que las mujeres no estudien", "Que hay que dejar la poesía", "La conquista"], r: 0, e: "Con ejemplos de mujeres sabias de la historia." },
      { p: "¿Qué decía Sor Juana de Aristóteles y la cocina?", o: ["Que si hubiera guisado, habría escrito mucho más", "Que no sabía cocinar", "Que era su chef favorito", "Nada"], r: 0, e: "La ciencia también se aprende en lo cotidiano." }
    ]
  },

  /* ============================ SPINOZA ============================ */
  {
    id: "spinoza", seccion: "sustancia", quien: "Baruch Spinoza", nombre: "Spinoza: Dios o la Naturaleza", orig: "Deus seu Natura", l: "la", emoji: "🔍",
    fechas: "1632 – 1677", lema: "Todo es una sola sustancia",
    bio: [
      "Baruch (o Benedictus) Spinoza nació en Ámsterdam, en una familia judía de origen portugués que había huido de la Inquisición. Estudió en la escuela de la comunidad y trabajó en el negocio familiar. Pero sus ideas sobre Dios y la Biblia escandalizaron a la sinagoga: en 1656, a los 23 años, fue expulsado de la comunidad con una durísima excomunión (herem).",
      "Vivió de pulir lentes para microscopios y telescopios, en pueblos tranquilos como Rijnsburg y Voorburg, y luego en La Haya. Rechazó una cátedra en la Universidad de Heidelberg para no perder su libertad de pensar. Su sello tenía una rosa y una palabra: «Caute», es decir, «con cautela».",
      "Su gran obra, la Ética, está escrita como un libro de geometría: definiciones, axiomas, proposiciones y demostraciones. Su tesis central: solo hay una sustancia infinita, que puede llamarse «Dios o la Naturaleza». Todo lo que existe (tú, los árboles, las estrellas, tus pensamientos) es un modo de esa única sustancia. Se publicó en 1677, poco después de su muerte."
    ],
    ideas: [
      "Monismo: frente a las dos sustancias de Descartes, una sola sustancia con infinitos atributos, de los que conocemos dos: el pensamiento y la extensión.",
      "Deus sive Natura: Dios no es una persona que está fuera del mundo y decide caprichosamente; es la Naturaleza misma, que actúa por necesidad.",
      "Método geométrico (ordine geometrico): la filosofía demostrada como las matemáticas.",
      "Influencia: Einstein dijo en 1929 que creía «en el Dios de Spinoza, que se revela en la armonía de todo lo que existe»."
    ],
    frases: [
      { o: "æternum namque illud et infinitum Ens quod Deum seu Naturam appellamus, eadem qua existit necessitate agit.", l: "la", es: "Pues ese Ser eterno e infinito, al que llamamos Dios o la Naturaleza, actúa con la misma necesidad con que existe.", ref: "Spinoza, Ética IV, prefacio", nota: "Cotejado con el texto latino de sacred-texts.com. La fórmula «Deus seu Natura» (Dios o la Naturaleza) resume toda su filosofía.", autor: "Spinoza" },
      { o: "Caute", l: "la", es: "Con cautela.", ref: "Lema del sello de Spinoza", nota: "Bajo una rosa con espinas. En una época de persecuciones, pensar libremente exigía prudencia." }
    ],
    videos: [{ id: "PgZ2vv5ARMQ", titulo: "¿Qué es el Dios de Spinoza?", canal: "Dios y la Filosofía", idioma: "Español" }],
    curiosidad: "Spinoza murió a los 44 años, probablemente por una enfermedad pulmonar agravada por el polvo de vidrio que respiraba al pulir lentes. Sus amigos publicaron sus obras póstumas en 1677 sin poner su nombre completo en la portada: solo las iniciales «B. d. S.».",
    reflexion: "Para Spinoza, Dios y la Naturaleza son lo mismo. ¿Te parece una forma de creer en Dios o de no creer? ¿Por qué crees que tanto religiosos como ateos han admirado a Spinoza?",
    quiz: [
      { p: "¿Qué le pasó a Spinoza en 1656?", o: ["Fue expulsado de la comunidad judía de Ámsterdam", "Se casó", "Fue nombrado rabino", "Se fue a América"], r: 0, e: "Por sus ideas sobre Dios y la Biblia." },
      { p: "¿De qué vivía Spinoza?", o: ["De pulir lentes", "De dar clases en la universidad", "Del comercio de especias", "De la política"], r: 0, e: "Rechazó una cátedra en Heidelberg." },
      { p: "¿Qué significa «Deus seu Natura»?", o: ["Dios o la Naturaleza", "Dios contra la Naturaleza", "La naturaleza de los dioses", "Dios sin naturaleza"], r: 0, e: "Son la misma y única sustancia." },
      { p: "¿Cómo está escrita la Ética?", o: ["Como un libro de geometría", "Como una novela", "En verso", "Como un diálogo"], r: 0, e: "Definiciones, axiomas y demostraciones." },
      { p: "¿Qué científico dijo creer en el «Dios de Spinoza»?", o: ["Albert Einstein", "Isaac Newton", "Galileo", "Darwin"], r: 0, e: "En 1929." }
    ]
  },
  {
    id: "afectos", seccion: "sustancia", quien: "Baruch Spinoza", nombre: "El deseo de seguir siendo", orig: "conatus", l: "la", emoji: "🌊",
    fechas: "Ética III-IV", lema: "Entender las pasiones",
    bio: [
      "Spinoza estudió las emociones humanas como un científico estudia los triángulos. En el prefacio de la tercera parte de la Ética anuncia que tratará las acciones y apetitos humanos como si fueran líneas, planos o cuerpos. Nada de sermones: quiere entender.",
      "Todo ser se esfuerza por seguir existiendo: a eso lo llama conatus. Cuando nuestra potencia de existir aumenta, sentimos alegría (laetitia); cuando disminuye, tristeza (tristitia). El deseo (cupiditas) es la esencia misma del ser humano. De estos tres afectos básicos salen todos los demás: amor, odio, envidia, esperanza, miedo…",
      "Somos esclavos cuando las pasiones nos arrastran sin que las entendamos. Nos liberamos cuando comprendemos sus causas: entender una emoción ya la transforma. Por eso la Ética termina con una idea exigente: la libertad y la felicidad son difíciles, pero posibles."
    ],
    ideas: [
      "Conatus: el esfuerzo de cada cosa por perseverar en su ser.",
      "Alegría y tristeza: el aumento o la disminución de nuestra potencia de actuar.",
      "Servidumbre: estar dominado por pasiones que no entendemos.",
      "Libertad: no es hacer lo que quiero sin causa, sino entender las causas de lo que hago. Los hombres se creen libres porque son conscientes de sus deseos, pero ignoran sus causas."
    ],
    frases: [
      { o: "Unaquæque res quantum in se est, in suo esse perseverare conatur.", l: "la", es: "Cada cosa, en cuanto está en ella, se esfuerza por perseverar en su ser.", ref: "Spinoza, Ética III, proposición 6", nota: "Cotejado con el texto latino de sacred-texts.com. Es la definición del conatus.", autor: "Spinoza" },
      { o: "perinde ac si quæstio de lineis, planis aut de corporibus esset", l: "la", es: "…como si se tratara de líneas, planos o cuerpos.", ref: "Spinoza, Ética III, prefacio", nota: "Así anuncia que estudiará las acciones y los apetitos humanos: como un geómetra, sin burlarse ni lamentarse.", autor: "Spinoza" },
      { o: "quandoquidem suarum volitionum suique appetitus sunt conscii", l: "la", es: "…puesto que son conscientes de sus voliciones y de su apetito…", ref: "Spinoza, Ética I, apéndice", nota: "Cotejado con el texto latino de sacred-texts.com. Los seres humanos se creen libres porque conocen sus deseos, pero no las causas que los determinan.", autor: "Spinoza" }
    ],
    videos: [],
    curiosidad: "Muchas ideas de Spinoza sobre las emociones se parecen a las de la psicología actual: por ejemplo, que nombrar y entender una emoción ayuda a regularla. El neurocientífico Antonio Damasio escribió un libro entero sobre él: En busca de Spinoza (2003).",
    reflexion: "Spinoza dice que nos creemos libres porque sabemos lo que deseamos, pero ignoramos por qué lo deseamos. Piensa en algo que quieres mucho (un celular, una marca, un estilo). ¿Sabes por qué lo deseas? ¿Quién o qué influyó en ese deseo?",
    quiz: [
      { p: "¿Qué es el conatus?", o: ["El esfuerzo de cada cosa por perseverar en su ser", "Un tipo de lente", "Una emoción negativa", "Un libro de Spinoza"], r: 0, e: "Ética III, prop. 6." },
      { p: "¿Cuáles son los tres afectos básicos para Spinoza?", o: ["Alegría, tristeza y deseo", "Miedo, ira y asco", "Amor, odio y envidia", "Paz, guerra y calma"], r: 0, e: "De ellos salen todos los demás." },
      { p: "¿Cómo estudia Spinoza las emociones?", o: ["Como si fueran líneas, planos o cuerpos", "Rezando", "Con sermones", "Burlándose de ellas"], r: 0, e: "Con método geométrico." },
      { p: "¿Por qué los humanos se creen libres, según Spinoza?", o: ["Porque conocen sus deseos pero ignoran sus causas", "Porque lo son totalmente", "Porque lo dice la ley", "Porque tienen dinero"], r: 0, e: "Ética I, apéndice." },
      { p: "¿Cómo nos liberamos de las pasiones?", o: ["Entendiendo sus causas", "Ignorándolas", "Obedeciendo a otros", "Durmiendo"], r: 0, e: "Entender una emoción ya la transforma." }
    ]
  },
  {
    id: "libertad", seccion: "sustancia", quien: "Baruch Spinoza", nombre: "La libertad de pensar", orig: "libertas philosophandi", l: "la", emoji: "🗽",
    fechas: "Tratado teológico-político, 1670", lema: "El fin del Estado es la libertad",
    bio: [
      "En 1670, Spinoza publicó sin su nombre el Tratado teológico-político. Su subtítulo anunciaba que demostraría que la libertad de filosofar no solo no daña la piedad ni la paz del Estado, sino que no puede suprimirse sin destruir ambas.",
      "Allí lee la Biblia como un historiador: quién la escribió, cuándo, en qué lengua y para qué público. Concluye que su mensaje central es moral (justicia y caridad), no una enseñanza de física o de política. El libro fue prohibido y atacado como «forjado en el infierno».",
      "Su capítulo final sostiene que el Estado no existe para convertir a los seres humanos en bestias o autómatas, sino para que puedan usar libremente su razón: el fin del Estado es, en verdad, la libertad. En 1672, cuando una multitud linchó en La Haya a los hermanos De Witt, gobernantes republicanos, Spinoza quiso pegar en el lugar un cartel que decía «los últimos de los bárbaros». Su casero lo encerró para salvarle la vida."
    ],
    ideas: [
      "Libertad de pensamiento y de expresión: nadie puede renunciar a su derecho a juzgar y pensar; un Estado que lo intenta se vuelve violento e inestable.",
      "Lectura histórica de la Biblia: interpretar la Escritura por la Escritura, con su contexto, sin imponerle ideas de afuera.",
      "Democracia: Spinoza la considera la forma de gobierno más natural y más cercana a la libertad.",
      "Hoy: la libertad de expresión y de pensamiento está en el artículo 20 de la Constitución colombiana."
    ],
    frases: [
      { o: "Tractatus theologico-politicus XX", l: "es", es: "El fin del Estado no es convertir a los hombres de seres racionales en bestias o autómatas, sino que su mente y su cuerpo funcionen con seguridad y que usen libremente su razón. El fin del Estado es, en verdad, la libertad.", ref: "Spinoza, Tratado teológico-político, cap. XX (resumen)", nota: "Resumen fiel del pasaje más célebre del capítulo final. No cotejamos aquí el latín de la edición de Gebhardt." },
      { o: "ultimi barbarorum", l: "la", es: "Los últimos de los bárbaros.", ref: "Anécdota contada por Leibniz, que visitó a Spinoza en 1676", nota: "El cartel que Spinoza quiso colgar tras el linchamiento de los hermanos De Witt (1672). Lo sabemos por un testimonio de Leibniz, no por un escrito del propio Spinoza." }
    ],
    videos: [],
    curiosidad: "Leibniz, que criticaba duramente a Spinoza en público, viajó en secreto a La Haya en 1676 para conversar con él durante varios días. Durante mucho tiempo, en Europa, llamar a alguien «spinozista» era casi un insulto… mientras muchos lo leían a escondidas.",
    reflexion: "Spinoza dice que un Estado que prohíbe pensar se vuelve violento. ¿Dónde está el límite de la libertad de expresión? ¿Es lo mismo pensar distinto que insultar o amenazar? Relaciónalo con el artículo 20 de la Constitución.",
    quiz: [
      { p: "Según Spinoza, ¿cuál es el fin del Estado?", o: ["La libertad", "La riqueza del rey", "La obediencia ciega", "La guerra"], r: 0, e: "Tratado teológico-político, cap. XX." },
      { p: "¿Cómo leía Spinoza la Biblia?", o: ["Como un historiador: autores, épocas, lenguas y contexto", "Como un libro de física", "Sin leerla", "Como un horóscopo"], r: 0, e: "Interpretar la Escritura por la Escritura." },
      { p: "¿Qué quiso hacer tras el linchamiento de los hermanos De Witt?", o: ["Colgar un cartel que decía «los últimos de los bárbaros»", "Huir a Inglaterra", "Escribir un poema", "Nada"], r: 0, e: "Su casero lo encerró para protegerlo." },
      { p: "¿Qué forma de gobierno consideraba más cercana a la libertad?", o: ["La democracia", "La monarquía absoluta", "La tiranía", "La teocracia"], r: 0, e: "La más natural, decía." },
      { p: "¿Qué artículo de la Constitución colombiana protege la libertad de expresión?", o: ["El artículo 20", "El artículo 7", "El artículo 58", "El artículo 4"], r: 0, e: "«Se garantiza a toda persona la libertad de expresar y difundir su pensamiento…»." }
    ]
  },

  /* ============================ LEIBNIZ Y LA ARMONÍA ============================ */
  {
    id: "monadas", seccion: "armonia", quien: "Gottfried Wilhelm Leibniz", nombre: "Leibniz y las mónadas", orig: "Monadologie", l: "fr", emoji: "✨",
    fechas: "1646 – 1716", lema: "Las mónadas no tienen ventanas",
    bio: [
      "Leibniz nació en Leipzig. A los 8 años aprendió latín solo, con los libros de la biblioteca de su padre. Fue jurista, diplomático, bibliotecario, historiador, inventor y consejero de príncipes en Hannover. Escribió miles de cartas a más de mil corresponsales.",
      "En matemáticas inventó el cálculo infinitesimal (a la vez que Newton, por su cuenta) y la notación que todavía usas: el signo ∫ de la integral y el dx. También diseñó una calculadora que multiplicaba y estudió el sistema binario (unos y ceros), base de los computadores actuales.",
      "En la Monadología (1714) propone que la realidad está hecha de «mónadas»: unidades simples, sin partes, que no son materia sino algo parecido a almas o puntos de fuerza. Cada mónada refleja todo el universo desde su punto de vista, como un espejo viviente. No interactúan entre sí: Dios las sincronizó desde el principio en una «armonía preestablecida», como relojes que marcan la misma hora."
    ],
    ideas: [
      "Mónadas: sustancias simples, sin extensión, con percepción y apetición.",
      "Sin ventanas: nada entra ni sale de una mónada; su cambio viene de dentro.",
      "Armonía preestablecida: así resuelve Leibniz el problema mente-cuerpo de Descartes: no se tocan, pero están coordinadas.",
      "Principio de razón suficiente: nada sucede sin que haya una razón por la que es así y no de otro modo."
    ],
    frases: [
      { o: "Les Monades n'ont point de fenêtres, par lesquelles quelque chose y puisse entrer ou sortir.", l: "fr", es: "Las mónadas no tienen ventanas por las que algo pueda entrar o salir.", ref: "Leibniz, Monadología § 7", nota: "Cotejado con el texto francés del ILIESI-CNR (Roma).", autor: "Leibniz" },
      { o: "sans qu'il y ait une raison suffisante pour quoi il en soit ainsi et non pas autrement.", l: "fr", es: "…sin que haya una razón suficiente por la que sea así y no de otro modo.", ref: "Leibniz, Monadología § 32", nota: "El principio de razón suficiente: ningún hecho es verdadero sin una razón que lo explique.", autor: "Leibniz" }
    ],
    videos: [],
    curiosidad: "Leibniz se peleó durante años con Newton y sus seguidores por quién había inventado primero el cálculo. La Royal Society de Londres, presidida por el propio Newton, publicó en 1712 un informe que daba la razón a Newton. Hoy se reconoce que los dos lo inventaron de forma independiente, y que la notación de Leibniz es la que usamos.",
    reflexion: "Leibniz dice que cada mónada refleja todo el universo desde su propio punto de vista. ¿Crees que cada persona ve el mundo desde una «ventana» única? ¿Cómo podemos entendernos si cada uno ve desde un punto distinto?",
    quiz: [
      { p: "¿Qué son las mónadas?", o: ["Sustancias simples, sin partes, que reflejan el universo", "Átomos de materia", "Monedas antiguas", "Planetas"], r: 0, e: "Parecidas a almas o puntos de fuerza." },
      { p: "¿Qué significa que las mónadas «no tienen ventanas»?", o: ["Que nada entra ni sale de ellas", "Que son oscuras", "Que no existen", "Que son casas"], r: 0, e: "Monadología § 7." },
      { p: "¿Qué es la armonía preestablecida?", o: ["La sincronización de todas las mónadas por Dios desde el principio", "Una canción", "Un tratado de paz", "Una ley de Hannover"], r: 0, e: "Como relojes que marcan la misma hora." },
      { p: "¿Qué dice el principio de razón suficiente?", o: ["Nada sucede sin una razón", "Todo es azar", "La razón no sirve", "Hay que razonar poco"], r: 0, e: "Monadología § 32." },
      { p: "¿Qué sistema numérico estudió Leibniz, base de los computadores?", o: ["El binario", "El romano", "El maya", "El decimal"], r: 0, e: "Solo unos y ceros." }
    ]
  },
  {
    id: "mejormundo", seccion: "armonia", quien: "Gottfried Wilhelm Leibniz", nombre: "¿El mejor de los mundos posibles?", orig: "le meilleur des mondes possibles", l: "fr", emoji: "🌍",
    fechas: "Teodicea, 1710", lema: "¿Por qué existe el mal?",
    bio: [
      "Si Dios es bueno, sabio y todopoderoso, ¿por qué hay terremotos, enfermedades e injusticias? Esta pregunta se llama el problema del mal. Leibniz escribió un libro entero para responderla: la Teodicea (1710), palabra que inventó él y que significa «justificación de Dios».",
      "Su respuesta: Dios, al crear, consideró infinitos mundos posibles y eligió el mejor. No un mundo sin ningún mal, sino el que tiene la mejor combinación posible de bienes y males, de variedad y orden. Algunos males son necesarios para bienes mayores, como las sombras en un cuadro o las disonancias en una música.",
      "En 1755, un terremoto destruyó Lisboa y mató a decenas de miles de personas. Voltaire se burló de Leibniz en su novela Cándido (1759), con el personaje del doctor Pangloss, que repite, ante cada desgracia, que «todo está bien en el mejor de los mundos posibles»."
    ],
    ideas: [
      "Teodicea: la justificación racional de Dios ante el mal.",
      "Optimismo metafísico: este es el mejor mundo posible, aunque no sea perfecto.",
      "Tres males: metafísico (la limitación de las criaturas), físico (el dolor) y moral (el pecado).",
      "La crítica de Voltaire: ¿se puede decir «todo está bien» a quien sufre? La pregunta por el mal sigue abierta."
    ],
    frases: [
      { o: "Et c'est ce qui est la cause de l'Existence du Meilleur, que la Sagesse fait connoître à Dieu", l: "fr", es: "Y esta es la causa de la existencia de lo Mejor, que la Sabiduría da a conocer a Dios…", ref: "Leibniz, Monadología § 55", nota: "Cotejado con el texto francés del ILIESI-CNR. Sigue: «…que su Bondad le hace elegir y que su Poder le hace producir».", autor: "Leibniz" },
      { o: "Candide", l: "es", es: "Pangloss enseñaba que no hay efecto sin causa y que, en este mejor de los mundos posibles, todo está para bien.", ref: "Voltaire, Cándido (1759), cap. I (resumen)", nota: "Resumen de la parodia de Voltaire, no cita literal. Pangloss es una caricatura: Leibniz nunca dijo que el mal no exista." }
    ],
    videos: [],
    curiosidad: "Leibniz contaba que, paseando por los jardines de Herrenhausen con la princesa Sofía, un caballero buscó dos hojas exactamente iguales para refutarlo, y no las encontró. Leibniz defendía que no hay en el mundo dos cosas totalmente idénticas: es el principio de identidad de los indiscernibles.",
    reflexion: "¿Crees que algunos males pueden traer bienes mayores? Piensa en un ejemplo de tu vida. Pero también piensa en un mal que no parece traer ningún bien. ¿Qué le dirías a Leibniz? ¿Y a Voltaire?",
    quiz: [
      { p: "¿Qué significa «teodicea»?", o: ["Justificación de Dios", "Estudio de los dioses griegos", "Odio a Dios", "Una oración"], r: 0, e: "Palabra inventada por Leibniz." },
      { p: "¿Qué dice Leibniz de nuestro mundo?", o: ["Que es el mejor de los mundos posibles, aunque tenga males", "Que es perfecto y sin mal", "Que es el peor", "Que no existe"], r: 0, e: "La mejor combinación posible." },
      { p: "¿Qué terremoto hizo dudar a muchos del optimismo de Leibniz?", o: ["El de Lisboa de 1755", "El de Popayán de 1983", "El de Armenia de 1999", "El de Chile de 1960"], r: 0, e: "Murieron decenas de miles de personas." },
      { p: "¿Quién se burló de Leibniz en Cándido?", o: ["Voltaire", "Kant", "Spinoza", "Descartes"], r: 0, e: "Con el doctor Pangloss." },
      { p: "¿Qué dice el principio de identidad de los indiscernibles?", o: ["No hay dos cosas totalmente idénticas", "Todo es igual", "Las hojas no existen", "Los gemelos son la misma persona"], r: 0, e: "La anécdota de las hojas de Herrenhausen." }
    ]
  },
  {
    id: "calculemus", seccion: "armonia", quien: "Gottfried Wilhelm Leibniz", nombre: "¡Calculemos!", orig: "Calculemus", l: "la", emoji: "🧮",
    fechas: "proyecto de toda una vida", lema: "Resolver disputas calculando",
    bio: [
      "Leibniz soñaba con una «característica universal»: un lenguaje de símbolos tan preciso como el álgebra, en el que se pudieran escribir todos los pensamientos. Con él, las discusiones se resolverían como se resuelve una cuenta.",
      "Escribió que, cuando surgieran controversias, no haría falta más disputa entre dos filósofos que entre dos contadores: bastaría con sentarse ante la pizarra y decirse uno al otro: «¡Calculemos!». Parece un sueño ingenuo… pero inspiró la lógica matemática moderna.",
      "Leibniz también construyó una calculadora mecánica capaz de sumar, restar, multiplicar y dividir (su «rueda escalonada» se usó en calculadoras durante casi tres siglos), y estudió la aritmética binaria. En 1703 publicó un artículo sobre ella, donde la comparó con los hexagramas del I Ching chino, que conocía gracias a misioneros jesuitas. De esos sueños salieron, siglos después, la computación y la inteligencia artificial."
    ],
    ideas: [
      "Característica universal: un lenguaje simbólico para todos los conceptos.",
      "Cálculo lógico (calculus ratiocinator): razonar como se calcula, con reglas mecánicas.",
      "Binario: todo número puede escribirse con 0 y 1. Leibniz veía en ello una imagen de la creación: del uno y la nada.",
      "Diálogo intercultural: Leibniz admiraba la cultura china y escribió sobre su filosofía (Discurso sobre la teología natural de los chinos, 1716)."
    ],
    frases: [
      { o: "Calculemus!", l: "la", es: "¡Calculemos!", ref: "Leibniz, escritos sobre la característica universal (c. 1685)", nota: "La exclamación que, según Leibniz, resolvería las controversias. Es su fórmula más conocida, citada a partir de los textos editados por C. I. Gerhardt (Die philosophischen Schriften, vol. VII); no la cotejamos aquí en línea." },
      { o: "1 + 1 = 10", l: "es", es: "En binario, uno más uno es «uno cero» (dos). Con solo dos signos, 0 y 1, se puede escribir cualquier número.", ref: "Leibniz, Explicación de la aritmética binaria (1703) (resumen)", nota: "Publicado en las memorias de la Academia de Ciencias de París. Resumen didáctico." }
    ],
    videos: [],
    curiosidad: "A pesar de haber sido uno de los mayores genios de la historia, Leibniz murió en Hannover en 1716 casi olvidado por la corte a la que sirvió. Según un testigo, a su entierro solo fue su secretario. Hoy, una de las universidades de Hannover y un famoso premio científico alemán llevan su nombre.",
    reflexion: "Leibniz soñaba con resolver las discusiones calculando. Hoy hay inteligencias artificiales que «razonan» con cálculos. ¿Crees que todas las discusiones humanas se podrían resolver calculando? ¿Cuáles no?",
    quiz: [
      { p: "¿Qué era la «característica universal»?", o: ["Un lenguaje de símbolos para todos los pensamientos", "Una enciclopedia", "Un idioma como el inglés", "Un tipo de letra"], r: 0, e: "Para razonar como se calcula." },
      { p: "¿Qué dirían dos filósofos en desacuerdo, según Leibniz?", o: ["«¡Calculemos!»", "«¡Peleemos!»", "«¡Votemos!»", "«¡Recemos!»"], r: 0, e: "Como dos contadores ante una cuenta." },
      { p: "¿Cuánto es 1 + 1 en binario?", o: ["10", "2", "11", "0"], r: 0, e: "«Uno cero», que vale dos." },
      { p: "¿Con qué texto chino comparó Leibniz el sistema binario?", o: ["Con los hexagramas del I Ching", "Con el Tao Te Ching", "Con Confucio", "Con nada"], r: 0, e: "Lo conoció por misioneros jesuitas." },
      { p: "¿Qué tecnologías actuales vienen, en parte, de estos sueños de Leibniz?", o: ["La computación y la lógica matemática", "La rueda", "La imprenta", "El telescopio"], r: 0, e: "El binario y el cálculo lógico." }
    ]
  },
  {
    id: "conway", seccion: "armonia", quien: "Anne Conway", nombre: "Anne Conway: todo está vivo", orig: "Principia philosophiae antiquissimae et recentissimae", l: "la", emoji: "🌱",
    fechas: "1631 – 1679", lema: "Contra la máquina",
    bio: [
      "Anne Finch, luego vizcondesa de Conway, nació en Londres. No pudo ir a la universidad, pero estudió latín, griego, hebreo, matemáticas y filosofía. Su hermano le presentó a Henry More, filósofo de Cambridge, que fue su maestro y amigo por cartas durante toda su vida.",
      "Sufrió desde joven terribles migrañas que ningún médico pudo curar. Pasó gran parte de su vida enferma en su casa de Ragley Hall, que se convirtió en un centro de discusión filosófica. Leyó a Descartes, a Spinoza y a Hobbes, y escribió un tratado propio en sus cuadernos.",
      "El tratado se publicó después de su muerte, sin su nombre, en latín (1690) y en inglés (1692): Principios de la filosofía más antigua y más moderna. Allí rechaza el dualismo de Descartes: no hay materia muerta y espíritu separado, sino una sola realidad viva, con grados. Leibniz leyó el libro y elogió sus ideas."
    ],
    ideas: [
      "Vitalismo: todo lo creado está vivo y tiene percepción, en distintos grados.",
      "Contra Descartes: los animales no son máquinas; sienten y tienen valor.",
      "Contra Hobbes y Spinoza: rechaza que todo sea materia y que Dios y el mundo sean lo mismo.",
      "Cambio y perfeccionamiento: las criaturas pueden transformarse y mejorar; el dolor puede ser un camino de purificación."
    ],
    frases: [
      { o: "Principia philosophiae", l: "es", es: "Toda criatura tiene vida, sentido y movimiento; la materia y el espíritu no son de naturaleza opuesta, sino grados de una misma sustancia.", ref: "Anne Conway, Principios de la filosofía más antigua y más moderna, caps. VI-IX (resumen)", nota: "Resumen fiel de su tesis central. No cotejamos aquí el texto latino de 1690 ni el inglés de 1692." },
      { o: "Principia philosophiae", l: "es", es: "Conway critica que Descartes haga de los cuerpos algo muerto y sin vida, como si fueran solo máquinas.", ref: "Anne Conway, Principios, cap. IX (resumen)", nota: "Resumen; Conway nombra explícitamente a Descartes, Hobbes y Spinoza." }
    ],
    videos: [],
    curiosidad: "Su amigo, el médico y alquimista Francis Mercurius van Helmont, llevó el manuscrito de Conway al continente y conoció a Leibniz. Años después, Leibniz escribió en una carta que sus propias ideas filosóficas «se acercan un poco» a las de la difunta condesa de Conway.",
    reflexion: "Descartes decía que los animales son máquinas; Conway, que todo está vivo y siente. ¿Qué consecuencias tiene cada idea para cómo tratamos a los animales y a la naturaleza? ¿Con quién estás más de acuerdo?",
    quiz: [
      { p: "¿Qué rechaza Anne Conway?", o: ["El dualismo de Descartes", "La existencia de Dios", "Las matemáticas", "Los libros"], r: 0, e: "Para ella no hay materia muerta." },
      { p: "¿Qué es el vitalismo de Conway?", o: ["La idea de que todo lo creado está vivo, en grados", "Una dieta", "Un tipo de medicina", "Un partido político"], r: 0, e: "Materia y espíritu son grados de lo mismo." },
      { p: "¿Quién fue su maestro y amigo por cartas?", o: ["Henry More, de Cambridge", "Descartes", "Newton", "Spinoza"], r: 0, e: "Toda la vida." },
      { p: "¿Cómo se publicó su tratado?", o: ["Después de su muerte y sin su nombre", "En vida, con su nombre", "Nunca", "En un periódico"], r: 0, e: "En latín (1690) y en inglés (1692)." },
      { p: "¿Qué filósofo alemán elogió sus ideas?", o: ["Leibniz", "Kant", "Hegel", "Marx"], r: 0, e: "Encontró parecidos con sus mónadas." }
    ]
  }
];

const CRONO = [
  { t: "Noche de los sueños de Descartes en Alemania", a: 1619 }, { t: "Descartes publica el Discurso del método", a: 1637 },
  { t: "Descartes publica las Meditaciones metafísicas", a: 1641 }, { t: "Pascal inventa su calculadora", a: 1642 },
  { t: "Isabel de Bohemia escribe su primera carta a Descartes", a: 1643 }, { t: "Muere Descartes en Estocolmo", a: 1650 },
  { t: "Spinoza es expulsado de la comunidad judía", a: 1656 }, { t: "Pascal crea el primer transporte público en París", a: 1662 },
  { t: "Spinoza publica el Tratado teológico-político", a: 1670 }, { t: "Se publica la Ética de Spinoza", a: 1677 },
  { t: "Se publica el tratado de Anne Conway (en latín)", a: 1690 }, { t: "Sor Juana escribe la Respuesta a sor Filotea", a: 1691 },
  { t: "Leibniz publica la Teodicea", a: 1710 }, { t: "Leibniz escribe la Monadología", a: 1714 }
];

/* ---------------------- Mapa como plano cartesiano ----------------------
   ¡Homenaje a Descartes! x = longitud, y = latitud (escala: x = (lon+5)/26·100,
   y = (61−lat)/18·70). Sin costas: solo coordenadas. */
const LUGARES = [
  { n: "La Haye (Turena)", x: 23.0, y: 54.9, lado: "izq", d: "Pueblo natal de Descartes, que hoy se llama Descartes en su honor (aquí, aproximado).", p: "metodo" },
  { n: "La Flèche", x: 19.0, y: 51.7, lado: "izq", dy: -2.4, d: "Colegio jesuita donde estudió Descartes.", p: "metodo" },
  { n: "París", x: 28.3, y: 47.2, d: "Pascal vivió y murió aquí; aquí creó el primer transporte urbano en 1662.", p: "pascal" },
  { n: "Clermont", x: 31.1, y: 59.2, d: "Ciudad natal de Pascal.", p: "pascal" },
  { n: "Ulm", x: 57.7, y: 49.0, d: "Cerca de aquí, el 10 de noviembre de 1619, Descartes tuvo sus famosos sueños.", p: "duda" },
  { n: "Ámsterdam", x: 38.1, y: 33.6, lado: "izq", dy: -2.8, d: "Ciudad natal de Spinoza. Descartes vivió también en los Países Bajos unos veinte años.", p: "spinoza" },
  { n: "La Haya", x: 35.8, y: 34.7, lado: "izq", dy: 2.4, d: "Aquí vivió exiliada la familia de Isabel de Bohemia y aquí murió Spinoza en 1677.", p: "elisabeth" },
  { n: "Heidelberg", x: 52.7, y: 45.1, lado: "izq", d: "Ciudad natal de Isabel de Bohemia. Su universidad ofreció una cátedra a Spinoza, que la rechazó.", p: "elisabeth" },
  { n: "Herford", x: 52.6, y: 34.5, dy: -3.6, d: "Isabel fue abadesa de este convento protestante.", p: "elisabeth" },
  { n: "Hannover", x: 56.7, y: 33.6, lado: "izq", dy: 3.4, d: "Leibniz trabajó y murió aquí, al servicio de los duques.", p: "monadas" },
  { n: "Leipzig", x: 66.8, y: 37.6, d: "Ciudad natal de Leibniz.", p: "monadas" },
  { n: "Berlín", x: 70.8, y: 33.1, lado: "der", dy: -2.2, d: "Leibniz fundó y presidió aquí la Academia de Ciencias (1700).", p: "calculemus" },
  { n: "Estocolmo", x: 88.7, y: 6.5, lado: "izq", d: "Descartes murió aquí en 1650, tras dar clases a la reina Cristina.", p: "dualismo" },
  { n: "Ragley Hall", x: 11.9, y: 34.2, d: "La casa de Anne Conway en Inglaterra, centro de discusión filosófica.", p: "conway" }
];

const NIVELES = [
  { xp: 0, nombre: "Punto (0, 0)" },
  { xp: 80, nombre: "Dudador" },
  { xp: 200, nombre: "Cosa que piensa" },
  { xp: 380, nombre: "Geómetra" },
  { xp: 600, nombre: "Corresponsal" },
  { xp: 880, nombre: "Pulidor de lentes" },
  { xp: 1200, nombre: "Calculador" },
  { xp: 1600, nombre: "Mónada lúcida" },
  { xp: 2100, nombre: "Razón universal" }
];

const INSIGNIAS = [
  { id: "primer_paso", emoji: "🧭", nombre: "Primera regla", desc: "Completa la estación del método." },
  { id: "metodo", emoji: "💡", nombre: "Cogito", desc: "Completa las 4 estaciones de Descartes.", seccion: "metodo" },
  { id: "dialogo", emoji: "✉️", nombre: "Gran objeción", desc: "Completa Isabel, Pascal y Sor Juana.", seccion: "dialogo" },
  { id: "sustancia", emoji: "🔍", nombre: "Caute", desc: "Completa las 3 estaciones de Spinoza.", seccion: "sustancia" },
  { id: "armonia", emoji: "✨", nombre: "Armonía preestablecida", desc: "Completa las 4 estaciones de la armonía.", seccion: "armonia" },
  { id: "genio", emoji: "😈", nombre: "Cazagenios", desc: "Logra 80 % o más en «¿Puedo dudar de esto?»." },
  { id: "reglas", emoji: "📐", nombre: "Metódico", desc: "Ordena sin errores el camino de las Meditaciones." },
  { id: "apuesta", emoji: "🎲", nombre: "Apostador racional", desc: "Logra 80 % o más en «La apuesta»." },
  { id: "afectos", emoji: "🌊", nombre: "Geómetra de las pasiones", desc: "Logra 80 % o más en «Alegría o tristeza»." },
  { id: "binario", emoji: "🧮", nombre: "Calculemus", desc: "Logra 80 % o más en «Binario de Leibniz»." },
  { id: "plano", emoji: "📍", nombre: "Cartesiano", desc: "Logra 80 % o más en «Plano cartesiano»." },
  { id: "sorjuana", emoji: "📚", nombre: "Décima musa", desc: "Logra 80 % o más en «La cocina de Sor Juana»." },
  { id: "pensador", emoji: "🖋️", nombre: "Res cogitans", desc: "Escribe 3 reflexiones." },
  { id: "quien", emoji: "🗣️", nombre: "Oído racionalista", desc: "Acierta 8 de 10 en «¿Quién lo dijo?»." },
  { id: "cronos", emoji: "📅", nombre: "Cronista", desc: "Ordena una línea del tiempo sin errores." },
  { id: "lexico", emoji: "📖", nombre: "Diccionario de la razón", desc: "Aprende todas las palabras del glosario." },
  { id: "todos", emoji: "🌌", nombre: "Mejor de los mundos", desc: "Completa las 14 estaciones." },
  { id: "examen", emoji: "🎓", nombre: "Ordine geometrico", desc: "Logra 80 % o más en el examen final." }
];

const FUENTES = [
  { t: "Descartes, Discurso del método, edición bilingüe francés-inglés en línea (Universidad de Duke)." },
  { t: "Descartes, Meditaciones metafísicas, trad. V. Peña, Alfaguara / Gredos." },
  { t: "Spinoza, Ethica, texto latino (sacred-texts.com)." },
  { t: "Spinoza, Tratado teológico-político, trad. A. Domínguez, Alianza." },
  { t: "Leibniz, Monadologie, texto francés (ILIESI-CNR, Roma).", u: "https://www.iliesi.cnr.it/Leibniz/monfr.pdf" },
  { t: "Pascal, Pensées, selección en francés (apuntes en línea, Universidad de Stanford); ed. Brunschvicg y Lafuma." },
  { t: "Sor Juana Inés de la Cruz, Respuesta a sor Filotea (texto en marxists.org, sección en español)." },
  { t: "Isabel de Bohemia y Descartes, Correspondencia, trad. M. T. Gallego, Alba." },
  { t: "Anne Conway, The Principles of the Most Ancient and Modern Philosophy, ed. A. P. Coudert y T. Corse, Cambridge University Press, 1996." },
  { t: "Stanford Encyclopedia of Philosophy: Descartes, Elisabeth of Bohemia, Pascal, Spinoza, Leibniz, Anne Conway, Juana Inés de la Cruz.", u: "https://plato.stanford.edu/" }
];

/* ---------------------- Glosario: latín y francés ---------------------- */
const GLOSARIO = [
  { o: "méthode", l: "fr", t: "méthode", lee: "me-TOD", lit: "Camino (del griego méthodos)", def: "Para Descartes, un conjunto de reglas seguras para conducir bien la razón y buscar la verdad.", ref: "Descartes, Discurso del método", hoy: "El método científico de tus clases de ciencias.", deriv: ["método", "metódico"], quien: "metodo" },
  { o: "evidentia", l: "la", t: "ēvidentia", lee: "e-vi-DEN-ti-a", lit: "Lo que se ve claramente", def: "Primera regla del método: aceptar solo lo que se presenta de modo claro y distinto.", ref: "Descartes, Discurso, II parte", hoy: "«Es evidente»: no necesita prueba porque se ve.", deriv: ["evidencia", "evidente"], quien: "metodo" },
  { o: "dubitatio", l: "la", t: "dubitātiō", lee: "du-bi-TA-ti-o", lit: "Duda", def: "La duda metódica: dudar de todo lo dudable para hallar una certeza.", ref: "Descartes, Meditaciones I", hoy: "Verificar antes de creer un rumor.", deriv: ["duda", "dubitativo"], quien: "metodo" },
  { o: "cogito", l: "la", t: "cōgitō", lee: "CO-gi-to", lit: "Pienso", def: "La primera certeza de Descartes: mientras pienso, existo.", ref: "Descartes, Principios I 7 («cogito, ergo sum»)", hoy: "El nombre de esta app 😉", deriv: ["cogitar", "cogitación"], quien: "metodo" },
  { o: "res cogitans", l: "la", t: "rēs cōgitāns", lee: "RES CO-gi-tans", lit: "Cosa pensante", def: "La mente, para Descartes: lo que duda, entiende, quiere, imagina y siente.", ref: "Descartes, Meditaciones II", hoy: "El «yo» que piensa mientras lees esto.", deriv: [], quien: "metodo" },
  { o: "res extensa", l: "la", t: "rēs extēnsa", lee: "RES ex-TEN-sa", lit: "Cosa extensa", def: "La materia, para Descartes: lo que ocupa espacio y se puede medir.", ref: "Descartes, Meditaciones VI", hoy: "Todo lo que puedes medir con una regla.", deriv: ["extensión", "extenso"], quien: "metodo" },
  { o: "glande pinéale", l: "fr", t: "glande pinéale", lee: "GLAND pi-ne-AL", lit: "Glándula en forma de piña", def: "Lugar del cerebro donde, según Descartes, se unen el alma y el cuerpo.", ref: "Descartes, Las pasiones del alma I 31-32", hoy: "Existe de verdad: produce melatonina, que regula el sueño.", deriv: [], quien: "metodo" },
  { o: "objection", l: "fr", t: "objection", lee: "ob-zhek-SIÓN", lit: "Lo que se pone delante", def: "Argumento contra una tesis. Isabel de Bohemia hizo la objeción más famosa a Descartes.", ref: "Correspondencia Isabel-Descartes (1643)", hoy: "«Objeción, señoría», en los juicios.", deriv: ["objeción", "objetar"], quien: "dialogo" },
  { o: "esprit de finesse", l: "fr", t: "esprit de finesse", lee: "es-PRÍ de fi-NÉS", lit: "Espíritu de fineza", def: "Para Pascal, la intuición que capta muchas cosas a la vez, frente al espíritu de geometría que demuestra paso a paso.", ref: "Pascal, Pensamientos B 1 / L 512", hoy: "Entender a un amigo sin que te lo explique.", deriv: ["fineza", "fino"], quien: "dialogo" },
  { o: "pari", l: "fr", t: "pari", lee: "pa-RÍ", lit: "Apuesta", def: "Argumento de Pascal: apostar por Dios tiene más que ganar que perder.", ref: "Pascal, Pensamientos B 233 / L 418", hoy: "La teoría de decisiones usa la misma lógica.", deriv: [], quien: "dialogo" },
  { o: "roseau pensant", l: "fr", t: "roseau pensant", lee: "ro-SÓ pan-SÁN", lit: "Caña pensante", def: "Imagen de Pascal: el ser humano es frágil, pero sabe que lo es.", ref: "Pascal, Pensamientos B 347 / L 200", hoy: "La grandeza de reconocer los propios límites.", deriv: [], quien: "dialogo" },
  { o: "conatus", l: "la", t: "cōnātus", lee: "co-NA-tus", lit: "Esfuerzo, impulso", def: "El esfuerzo de cada cosa por perseverar en su ser.", ref: "Spinoza, Ética III, prop. 6", hoy: "El instinto de supervivencia… y las ganas de seguir.", deriv: [], quien: "sustancia" },
  { o: "substantia", l: "la", t: "substantia", lee: "subs-TAN-ti-a", lit: "Lo que está debajo", def: "Lo que existe en sí y no necesita de otra cosa. Para Spinoza, solo hay una: Dios o la Naturaleza.", ref: "Spinoza, Ética I, def. 3", hoy: "«La sustancia del asunto»: lo esencial.", deriv: ["sustancia", "sustancial"], quien: "sustancia" },
  { o: "laetitia", l: "la", t: "laetitia", lee: "lae-TI-ti-a", lit: "Alegría", def: "Paso a una mayor perfección o potencia de actuar.", ref: "Spinoza, Ética III, definiciones de los afectos", hoy: "La alegría de lograr algo que te costó.", deriv: ["Leticia"], quien: "sustancia" },
  { o: "tristitia", l: "la", t: "tristitia", lee: "tris-TI-ti-a", lit: "Tristeza", def: "Paso a una menor perfección o potencia de actuar.", ref: "Spinoza, Ética III, definiciones de los afectos", hoy: "Sentir que «no puedes» con algo.", deriv: ["tristeza", "triste"], quien: "sustancia" },
  { o: "libertas philosophandi", l: "la", t: "lībertās philosophandī", lee: "LI-ber-tas fi-lo-so-FAN-di", lit: "Libertad de filosofar", def: "La libertad de pensar y expresarse, que Spinoza considera necesaria para la paz del Estado.", ref: "Spinoza, Tratado teológico-político", hoy: "Artículo 20 de la Constitución colombiana.", deriv: ["libertad"], quien: "sustancia" },
  { o: "monade", l: "fr", t: "monade", lee: "mo-NAD", lit: "Unidad (del griego monás)", def: "Sustancia simple, sin partes, que refleja todo el universo desde su punto de vista.", ref: "Leibniz, Monadología § 1", hoy: "Cada persona como un punto de vista único del mundo.", deriv: ["mónada"], quien: "armonia" },
  { o: "harmonie préétablie", l: "fr", t: "harmonie préétablie", lee: "ar-mo-NÍ pre-e-ta-BLÍ", lit: "Armonía establecida de antemano", def: "Coordinación de todas las mónadas dispuesta por Dios desde el principio.", ref: "Leibniz, Monadología § 78", hoy: "Dos relojes que marcan la misma hora sin tocarse.", deriv: [], quien: "armonia" },
  { o: "raison suffisante", l: "fr", t: "raison suffisante", lee: "re-SÓN su-fi-SANT", lit: "Razón suficiente", def: "Principio de Leibniz: nada sucede sin una razón que explique por qué es así y no de otro modo.", ref: "Leibniz, Monadología § 32", hoy: "Preguntar «¿por qué?» hasta el fondo.", deriv: [], quien: "armonia" },
  { o: "théodicée", l: "fr", t: "théodicée", lee: "te-o-di-SÉ", lit: "Justificación de Dios", def: "Intento de explicar por qué un Dios bueno permite el mal.", ref: "Leibniz, Teodicea (1710)", hoy: "La pregunta «¿por qué a mí?» ante una desgracia.", deriv: ["teodicea"], quien: "armonia" },
  { o: "calculus", l: "la", t: "calculus", lee: "CAL-cu-lus", lit: "Piedrecita (para contar)", def: "Para Leibniz, cálculo matemático y también razonamiento con reglas exactas.", ref: "Leibniz, Nova methodus (1684)", hoy: "El cálculo de tus clases de matemáticas… y los «cálculos» del riñón 😅", deriv: ["cálculo", "calculadora", "calcular"], quien: "armonia" },
  { o: "vitalismus", l: "la", t: "vītālismus", lee: "vi-ta-LIS-mus", lit: "Doctrina de la vida", def: "Idea de Anne Conway: todo lo creado está vivo y percibe, en distintos grados.", ref: "Conway, Principios de la filosofía", hoy: "El respeto por la naturaleza como algo vivo.", deriv: ["vital", "vitalidad"], quien: "armonia" }
];
