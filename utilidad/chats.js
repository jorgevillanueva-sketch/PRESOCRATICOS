/* ==========================================================================
   UTILIDAD · Conversaciones en el andén (chats)
   { f: "texto" } → mensaje del personaje
   { yo: [ { t: "opción", r: "respuesta" }, ... ] } → el estudiante elige
   Tono juvenil; cada idea resume lo que dicen los textos citados en data.js.
   ========================================================================== */
const QUIEN = {
  comte: { n: "Auguste Comte", e: "🔭", linea: "París, en su curso privado" },
  progreso: { n: "Auguste Comte", e: "🇧🇷", linea: "ante el calendario positivista" },
  darwin: { n: "Charles Darwin", e: "🐢", linea: "a bordo del Beagle" },
  spencer: { n: "Herbert Spencer", e: "⚠️", linea: "Londres, entre planos de ferrocarril" },
  bentham: { n: "Jeremy Bentham", e: "🧮", linea: "en su vitrina del University College" },
  panoptico: { n: "Jeremy Bentham", e: "👁️", linea: "desde la torre central" },
  santander: { n: "Francisco de Paula Santander", e: "📜", linea: "Bogotá, década de 1820" },
  mill: { n: "John Stuart Mill", e: "🎓", linea: "leyendo a Wordsworth" },
  libertad: { n: "John Stuart Mill", e: "🗽", linea: "en la Cámara de los Comunes" },
  taylor: { n: "Harriet Taylor Mill", e: "♀️", linea: "escribiendo en Londres, 1851" },
  peirce: { n: "Charles S. Peirce", e: "🧪", linea: "en el Club Metafísico" },
  james: { n: "William James", e: "🧠", linea: "en su laboratorio de Harvard" },
  dewey: { n: "John Dewey", e: "🏫", linea: "en la Escuela Laboratorio de Chicago" },
  addams: { n: "Jane Addams", e: "🏘️", linea: "en Hull-House, Chicago" }
};

const CHATS = {
  comte: [
    { f: "¡Bienvenido a bordo! Soy Auguste Comte. Te propongo un viaje en tres paradas por la historia del pensamiento 🚇" },
    { yo: [
      { t: "¿Qué paradas?", r: "Primera: el estado teológico. Los rayos los lanza un dios enojado ⚡. Segunda: el metafísico. Los rayos vienen de «una fuerza oculta de la naturaleza». Tercera: el positivo. Medimos la electricidad y buscamos la ley 📏" },
      { t: "¿Y para qué sirve?", r: "Para prever. Si conoces la ley, sabes lo que pasará y puedes actuar. «Ver para prever», ese es mi lema 🔭" }
    ] },
    { f: "Las ciencias llegaron a la tercera parada en orden: primero la matemática y la astronomía, al final la biología. Falta la más difícil… 🤔" },
    { yo: [
      { t: "¿Cuál?", r: "¡La ciencia de la sociedad! Le inventé un nombre: sociología. Si hay leyes de los planetas, ¿por qué no de las sociedades? 🏙️" },
      { t: "¿Eso no es demasiado?", r: "Muchos me lo dijeron. Y es verdad que la sociedad es más compleja que un planeta. Pero la sociología existe hoy gracias a esa intuición 😉" }
    ] },
    { f: "Un consejo de viaje: antes de creer algo, pregunta «¿qué hechos lo comprueban?». Esa es la actitud positiva ✅" }
  ],
  progreso: [
    { f: "Te voy a contar algo que no esperabas de un científico: me enamoré 💘. Clotilde de Vaux murió muy joven, y entendí que la ciencia sin sentimiento no basta." },
    { yo: [
      { t: "¿Y qué hiciste?", r: "Fundé una religión… sin Dios. La religión de la Humanidad, con santos laicos: científicos, poetas, benefactores. Y un calendario con sus nombres 📅" },
      { t: "¿Eso funcionó?", r: "En Francia, poco. ¡Pero en Brasil tuvo templos! Y la bandera brasileña lleva mi divisa: «Ordem e Progresso» 🇧🇷" }
    ] },
    { f: "En México, Gabino Barreda llevó mis ideas a la educación en 1867. Más ciencia, menos dogma en las aulas 🧪" },
    { yo: [
      { t: "Suena bien", r: "Gracias. Pero sé honesto conmigo: bajo Porfirio Díaz, unos asesores que se hacían llamar «los científicos» usaron el «orden» para justificar la represión 😔" },
      { t: "¿Orden para quién?", r: "Excelente pregunta. El «progreso» a veces se hizo a costa de pueblos indígenas y campesinos. Una buena idea puede usarse para cosas malas ⚠️" }
    ] },
    { f: "Llévate esta pregunta en el viaje: cuando alguien te prometa progreso, pregunta quién gana y quién paga 🎫" }
  ],
  darwin: [
    { f: "¡Hola desde el Beagle! 🚢 Tengo 26 años y acabamos de llegar a unas islas volcánicas en el Pacífico: las Galápagos 🐢" },
    { yo: [
      { t: "¿Qué viste allí?", r: "Tortugas gigantes y unos pinzones pequeñitos. Lo raro es que en cada isla eran un poco diferentes. Al principio no le di importancia 🤷" },
      { t: "¿Por qué serían distintos?", r: "Esa pregunta me acompañó veinte años. Mi respuesta: descienden de antepasados comunes y cambiaron, adaptándose a cada isla 🌋" }
    ] },
    { f: "Mi idea es la selección natural: en cada generación nacen individuos un poco distintos. Los que tienen rasgos útiles en su ambiente sobreviven y tienen más crías 🐣" },
    { yo: [
      { t: "¿Como las bacterias resistentes?", r: "¡Exacto! Si usas mal un antibiótico, sobreviven las bacterias resistentes y se multiplican. Selección natural en vivo 🦠" },
      { t: "¿Y el ser humano?", r: "También somos parte de esa historia. Lo dije en El origen del hombre (1871). A muchos no les gustó nada 😬" }
    ] },
    { f: "Por cierto: Wallace llegó a la misma idea por su cuenta. Lo presentamos juntos en 1858. La ciencia también es trabajo en equipo 🤝" }
  ],
  spencer: [
    { f: "Soy Herbert Spencer. Antes construía ferrocarriles; luego quise construir un sistema que lo explicara todo con una sola ley: la evolución 🛤️" },
    { yo: [
      { t: "¿Todo evoluciona?", r: "Las estrellas, las especies, las mentes, las sociedades… todo pasa de lo simple a lo complejo. ¡Me leyeron en medio mundo! 📚" },
      { t: "¿Qué frase inventaste?", r: "«Supervivencia del más apto», en 1864. Darwin la adoptó después. Ojo: «apto» quiere decir adaptado, no más fuerte 💡" }
    ] },
    { f: "Ahora te confieso el problema. Yo y otros aplicamos esa idea a la sociedad: los ricos serían «los más aptos»… y ayudar a los pobres iría contra la naturaleza 😶" },
    { yo: [
      { t: "¡Eso es injusto!", r: "Hoy lo sabemos: es darwinismo social, y sirvió para justificar el racismo y el colonialismo. Un error científico y moral 🚫" },
      { t: "¿Por qué es un error?", r: "Porque lo que pasa en la naturaleza no dice lo que debe ser. Y además, en la naturaleza la cooperación es clave: abejas, hormigas, lobos… y humanos 🐝" }
    ] },
    { f: "Aprende de mi mal ejemplo: cuidado con convertir una metáfora científica en una ley moral ⚠️" }
  ],
  bentham: [
    { f: "¡Hola! Te hablo desde mi vitrina en Londres 🧮. Sí, pedí que exhibieran mi cuerpo: quería ser útil hasta después de muerto 😅" },
    { yo: [
      { t: "¿Útil para qué?", r: "Para la ciencia y para la causa. Toda mi vida tuve un principio: una acción es buena si aumenta la felicidad y disminuye el dolor de los afectados 😊" },
      { t: "¿Y cómo se sabe?", r: "Calculando: intensidad, duración, certeza, cercanía y cuántas personas afecta. Lo llamé cálculo felicífico 📊" }
    ] },
    { f: "La naturaleza nos puso bajo dos amos: el dolor y el placer. Todo lo que hacemos tiene que ver con ellos 😣😄" },
    { yo: [
      { t: "¿Y los animales?", r: "¡Cuentan! La pregunta no es si pueden razonar o hablar, sino: ¿pueden sufrir? 🐕" },
      { t: "¿Cada persona vale igual?", r: "Sí: cada uno cuenta por uno, y nadie por más de uno. Por eso defendí el voto de las mujeres y la abolición de la esclavitud ⚖️" }
    ] },
    { f: "Un problema que te dejo: ¿y si la felicidad de muchos exige el sufrimiento de pocos? Esa pregunta persigue a mi teoría. Juega «El dilema del tranvía» 🚋" }
  ],
  panoptico: [
    { f: "Mira este plano 📐: un edificio circular, con celdas alrededor y una torre en el centro. Lo llamé panóptico: el que todo lo ve 👁️" },
    { yo: [
      { t: "¿Cómo funciona?", r: "El vigilante ve todas las celdas, pero nadie sabe si lo están mirando. Así cada uno se porta bien por si acaso. ¡Menos guardias, menos castigos! 🧐" },
      { t: "Da un poco de miedo", r: "A mí me parecía humanitario. Pero en 1975 Michel Foucault lo convirtió en el símbolo de una sociedad que vigila y disciplina 😟" }
    ] },
    { f: "Hoy no hacen falta torres: hay cámaras, celulares, datos, redes… 📱📷" },
    { yo: [
      { t: "¿Y las fotomultas?", r: "Buen ejemplo. Una cámara puede salvar vidas si reduce la velocidad. Pero un Estado de derecho exige reglas: señalización, debido proceso y derecho a defenderse ⚖️" },
      { t: "¿Entonces vigilar es malo?", r: "No siempre. La pregunta utilitarista es: ¿aumenta el bienestar de todos? Y la pregunta liberal (Mill) añade: ¿respeta la libertad y los derechos? 🗽" }
    ] },
    { f: "Pregunta para el viaje: ¿te comportas distinto cuando crees que alguien te observa? 🤫" }
  ],
  santander: [
    { f: "Buenas, estudiante neogranadino. Soy Santander. En la década de 1820 quise que nuestros futuros abogados estudiaran las mejores ideas de su tiempo 📜" },
    { yo: [
      { t: "¿Y eligió a Bentham?", r: "Sus Tratados de legislación se usaron para enseñar derecho. Leyes racionales, juzgadas por su utilidad para la felicidad pública ⚖️" },
      { t: "¿A todos les gustó?", r: "¡Para nada! Para la Iglesia y los conservadores, una moral que no se funda en Dios era peligrosa. Empezó una pelea que duró todo el siglo 🔥" }
    ] },
    { f: "En 1828, después de la conspiración contra Bolívar, él prohibió enseñar a Bentham. Pensaba que esas ideas habían influido en los conspiradores 😟" },
    { yo: [
      { t: "¿Y después?", r: "En 1832, ya presidente, lo devolví a las aulas. Liberales y conservadores se turnaron para permitirlo y prohibirlo 🔁" },
      { t: "¿Cuándo terminó?", r: "La Universidad del Rosario levantó su propia prohibición el 22 de febrero de 2002. ¡Casi 175 años después! 😮" }
    ] },
    { f: "Las ideas viajan, chocan y tienen consecuencias reales en un país. Esa es la historia de la filosofía en Colombia 🇨🇴" }
  ],
  mill: [
    { f: "Soy John Stuart Mill. A los 3 años aprendía griego; a los 20 tuve una crisis terrible. Me pregunté: si logro todo lo que quiero, ¿seré feliz? Y la respuesta fue no 😞" },
    { yo: [
      { t: "¿Qué te ayudó?", r: "La poesía de Wordsworth y los sentimientos. Entendí que la felicidad no es solo sumar placeres 📖🌿" },
      { t: "¿Abandonaste a Bentham?", r: "No, lo mejoré. Sigo pensando que las acciones son correctas en la medida en que promueven la felicidad. Pero no todos los placeres valen igual 🎓" }
    ] },
    { f: "Hay placeres superiores (pensar, crear, amar, ayudar) y placeres inferiores (los meramente corporales). Importa la calidad, no solo la cantidad 🎨" },
    { yo: [
      { t: "¿Quién decide cuál es superior?", r: "Quien conoce ambos. Y pocos que han leído un gran libro lo cambiarían por una vida solo de comer y dormir 📚" },
      { t: "¿Mejor un cerdo feliz?", r: "¡Ja! Es mejor ser un ser humano insatisfecho que un cerdo satisfecho; mejor Sócrates insatisfecho que un necio satisfecho 🐷🤔" }
    ] },
    { f: "Te dejo una pregunta: ¿qué placer superior has descubierto que antes no conocías? 💭" }
  ],
  libertad: [
    { f: "Pregunta difícil: ¿cuándo puede el gobierno (o la mayoría) obligarte a hacer algo contra tu voluntad? 🗽" },
    { yo: [
      { t: "¿Nunca?", r: "Casi nunca. Mi respuesta es el principio del daño: solo para evitar un daño a otros. Si algo solo te afecta a ti, tú decides 🙋" },
      { t: "¿Siempre que la mayoría quiera?", r: "¡No! Temo a la tiranía de la mayoría: la presión que aplasta a quien piensa o vive distinto 👥" }
    ] },
    { f: "Sobre sí mismo, sobre su propio cuerpo y su propia mente, el individuo es soberano 👑" },
    { yo: [
      { t: "¿Y la libertad de expresión?", r: "Casi sin límites. Si una opinión es falsa, discutirla nos aclara la verdad. Y si es verdadera, ¡callarla sería perderla! 🗣️" },
      { t: "¿Esto está en Colombia?", r: "Mi idea inspira el «libre desarrollo de la personalidad» del artículo 16 de la Constitución de 1991, con el límite de los derechos de los demás ⚖️" }
    ] },
    { f: "Practica: ¿puede el Estado obligarte a usar casco en moto? ¿A no conducir borracho? Aplica mi principio y discútelo con tu curso 🏍️" }
  ],
  taylor: [
    { f: "Soy Harriet Taylor. Mucha gente conoce a John, pero pocos saben que pensábamos juntos 🖋️" },
    { yo: [
      { t: "¿Qué escribiste?", r: "En 1851, La emancipación de las mujeres: igualdad en la educación, el trabajo, la ley y el voto. Hace casi doscientos años ✊" },
      { t: "¿John lo reconoció?", r: "Sí. Escribió que muchas de sus mejores ideas eran obra común conmigo. ¡Y me dedicó Sobre la libertad! 💌" }
    ] },
    { f: "Decían que las mujeres «por naturaleza» eran más débiles o menos racionales. Nosotros respondimos: eso no es naturaleza, es educación y costumbre 📚" },
    { yo: [
      { t: "¿Qué pasó con el voto?", r: "En 1867, John propuso en el Parlamento cambiar «hombre» por «persona» en la ley electoral. Perdió, pero abrió el debate 🗳️" },
      { t: "¿Y en Colombia?", r: "Las mujeres votaron por primera vez en el plebiscito de 1957. ¡Noventa años después de esa propuesta! 🇨🇴" }
    ] },
    { f: "Una sociedad que excluye a la mitad de sus talentos es menos feliz y menos libre. La igualdad también es útil 🌱" }
  ],
  peirce: [
    { f: "Hola, soy Charles Peirce: químico, lógico, matemático… y algo gruñón 🧪. Con unos amigos hacíamos un «Club Metafísico» en Cambridge" },
    { yo: [
      { t: "¿Qué discutían?", r: "Cómo aclarar nuestras ideas. Mi regla: piensa qué efectos prácticos tendría lo que dices. Esos efectos son todo el significado 🎯" },
      { t: "Dame un ejemplo", r: "¿Qué significa que un diamante sea «duro»? Que no lo raya casi nada. Si no hubiera ninguna diferencia práctica, «duro» no significaría nada 💎" }
    ] },
    { f: "La duda es incómoda: te pica y te obliga a investigar. La creencia es un hábito que te deja actuar tranquilo 😌" },
    { yo: [
      { t: "¿Cómo se sale de la duda?", r: "El mejor método es el científico: pruebas, te corriges y compartes con otros. Todo conocimiento puede estar equivocado: eso es el falibilismo 🔬" },
      { t: "¿Te hiciste famoso?", r: "No en vida 😔. Perdí mi trabajo y viví pobre. Pero hoy me consideran uno de los filósofos más originales de América" }
    ] },
    { f: "Y cuando otros usaron mal «pragmatismo», le cambié el nombre a «pragmaticismo»: tan feo que nadie lo robaría 😂" }
  ],
  james: [
    { f: "¡Hola! William James, desde Harvard. Fui pintor, médico, psicólogo… y ahora filósofo 🧠" },
    { yo: [
      { t: "¿Qué es el pragmatismo?", r: "Un método para resolver discusiones eternas. Pregunta: si esta teoría es verdad, ¿qué cambia en la práctica? Si nada cambia, la discusión es vacía 🤷" },
      { t: "¿Y qué es la verdad?", r: "Una idea es verdadera si nos guía bien en la experiencia. La verdad le sucede a una idea cuando los hechos la confirman ✅" }
    ] },
    { f: "También estudié la mente. No es una cadena de piezas: es un río, una corriente de conciencia 🌊" },
    { yo: [
      { t: "¿Verdadero = útil?", r: "Me lo critican mucho 😅. Yo hablo de lo útil a largo plazo y en toda la experiencia, no de una mentira cómoda. Pero sí, es mi punto más discutido" },
      { t: "¿Y la fe?", r: "En decisiones vitales que la evidencia no resuelve, creo que tenemos derecho a creer. Lo llamé La voluntad de creer (1896) 🙏" }
    ] },
    { f: "Mi hermano Henry escribía novelas. Decían que yo escribía psicología como novela y él novelas como psicología 📚😄" }
  ],
  dewey: [
    { f: "Soy John Dewey. ¿Te gusta memorizar fechas para un examen y olvidarlas al día siguiente? A mí tampoco 😩" },
    { yo: [
      { t: "¿Entonces qué propones?", r: "Aprender haciendo: investigar, experimentar, trabajar en proyectos reales con otros. En 1896 abrí una escuela en Chicago para probarlo 🏫" },
      { t: "¿La escuela no prepara para la vida?", r: "¡No solo! Creo que la educación es un proceso de vida y no una preparación para la vida futura. Se vive ahora 🌱" }
    ] },
    { f: "Para mí las ideas son herramientas para resolver problemas. Por eso llamo a mi filosofía instrumentalismo 🔧" },
    { yo: [
      { t: "¿Y la democracia?", r: "No es solo votar cada cuatro años: es una forma de vida en la que dialogamos, cooperamos y compartimos experiencias. Y se aprende en la escuela 🗳️🤝" },
      { t: "¿Viajaste mucho?", r: "China, Japón, Turquía, la Unión Soviética y México, donde visité las escuelas rurales. ¡Mis ideas inspiraron la escuela activa en América Latina! 🌎" }
    ] },
    { f: "Creo que la educación es el método fundamental del progreso social. Una buena clase cambia una sociedad 🚀" }
  ],
  addams: [
    { f: "¡Bienvenido a Hull-House! 🏘️ Soy Jane Addams. En 1889 vinimos a vivir a un barrio de inmigrantes en Chicago" },
    { yo: [
      { t: "¿Qué hacían aquí?", r: "Guardería, clases nocturnas, biblioteca, teatro, arte, servicios de salud… Y escuchar a los vecinos: ellos sabían lo que necesitaban 👂" },
      { t: "¿Eso es filosofía?", r: "¡Claro! La filosofía no vive solo en la universidad. Las ideas sobre justicia se ponen a prueba en la vida del barrio. Dewey venía a dar charlas aquí 🤝" }
    ] },
    { f: "Lo que conseguimos solo para nosotros está flotando en el aire hasta que se asegura para todos 🎈" },
    { yo: [
      { t: "¿Qué causas defendiste?", r: "Leyes contra el trabajo infantil, el voto femenino y la paz. Durante la Primera Guerra Mundial, por ser pacifista, me llamaron traidora 😔" },
      { t: "¿Te reconocieron después?", r: "En 1931 recibí el Premio Nobel de la Paz, la primera mujer estadounidense en lograrlo 🕊️" }
    ] },
    { f: "Fin del recorrido: positivistas, utilitaristas y pragmatistas querían ideas que sirvieran a la vida. Ahora te toca a ti: ¿qué idea pondrías a funcionar en tu barrio? 🚉" }
  ]
};

const AVATARES = ["🚇", "🎫", "🔭", "🐢", "🧮", "👁️", "📜", "🎓", "🗽", "🖋️", "🧪", "🧠", "🏫", "🏘️", "🚋", "🛤️"];
