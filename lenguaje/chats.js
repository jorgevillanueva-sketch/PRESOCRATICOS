/* ==========================================================================
   LENGUAJE · Terminal de chat (conversaciones con los filósofos)
   { f: "texto" } → mensaje del personaje
   { yo: [ { t: "opción", r: "respuesta" }, ... ] } → el estudiante elige
   Tono juvenil; cada idea resume lo que dicen los textos citados en data.js.
   ========================================================================== */
const QUIEN = {
  frege: { n: "Gottlob Frege", e: "⭐", linea: "Jena, mirando el cielo al amanecer" },
  russell: { n: "Bertrand Russell", e: "👑", linea: "Cambridge, con su pipa" },
  tractatus: { n: "Ludwig Wittgenstein", e: "🤐", linea: "en una trinchera, 1916" },
  viena: { n: "Moritz Schlick y el Círculo", e: "☕", linea: "Viena, un jueves por la noche" },
  juegos: { n: "Ludwig Wittgenstein", e: "🎲", linea: "Cambridge, de vuelta" },
  austin: { n: "J. L. Austin", e: "💍", linea: "Oxford, un sábado por la mañana" },
  grice: { n: "Paul Grice", e: "💬", linea: "Harvard, conferencias William James" },
  anscombe: { n: "Elizabeth Anscombe", e: "🎓", linea: "Oxford, 1956" },
  popper: { n: "Karl Popper", e: "🦢", linea: "Christchurch, Nueva Zelanda" },
  kuhn: { n: "Thomas Kuhn", e: "🔄", linea: "Harvard, entre libros de historia" },
  quine: { n: "W. V. O. Quine", e: "🕸️", linea: "Harvard, tejiendo su red" },
  turing: { n: "Alan Turing", e: "🤖", linea: "Mánchester, junto a un computador" },
  searle: { n: "John Searle", e: "🀄", linea: "Berkeley, en una habitación cerrada" },
  rawls: { n: "John Rawls", e: "⚖️", linea: "Harvard, tras el velo" }
};

const CHATS = {
  frege: [
    { f: "> conexión establecida. Hola, soy Gottlob Frege. Te tengo una pregunta astronómica ⭐" },
    { yo: [
      { t: "Dale", r: "Los antiguos veían una luz al amanecer (el lucero de la mañana) y otra al anochecer (el lucero de la tarde). ¡Resultaron ser el mismo planeta: Venus! 🪐" },
      { t: "¿Astronomía en filosofía?", r: "En realidad es una pregunta sobre el lenguaje. Dos nombres distintos, un mismo objeto. ¿Significan lo mismo? 🤔" }
    ] },
    { f: "Si significaran exactamente lo mismo, «el lucero de la mañana es el lucero de la tarde» sería tan aburrido como «A es A». ¡Pero fue un gran descubrimiento! 🔭" },
    { yo: [
      { t: "¿Entonces qué cambia?", r: "El sentido: el modo como el nombre te presenta el objeto. La referencia (Venus) es la misma; el sentido, no 🧭" },
      { t: "¿Y eso para qué sirve?", r: "Para entender por qué podemos aprender algo nuevo con frases de identidad. Y para construir una lógica exacta, sin trampas del idioma 🧮" }
    ] },
    { f: "Inventé una escritura lógica en 1879. Casi nadie la leyó. Hoy está en la base de los lenguajes de programación. Paciencia, joven 💾" }
  ],
  russell: [
    { f: "> Bertrand Russell en línea. Acertijo: «El actual rey de Francia es calvo». ¿Verdadero o falso? 👑" },
    { yo: [
      { t: "Falso", r: "Bien. Pero entonces «el actual rey de Francia NO es calvo» debería ser verdadero… ¡y tampoco hay rey peludo! 🤯" },
      { t: "Verdadero", r: "¿Verdadero? ¡Si Francia es una república desde hace mucho! No hay rey que tenga calva 😅" }
    ] },
    { f: "Mi solución: la frase esconde tres afirmaciones. 1) Hay un rey de Francia. 2) Hay solo uno. 3) Ese es calvo. Como la 1 es falsa, todo es falso. Sin reyes fantasma 👻" },
    { yo: [
      { t: "¡Qué truco!", r: "No es truco: es análisis lógico. La gramática a veces disfraza la forma real de lo que decimos 🎭" },
      { t: "¿Sirve hoy?", r: "Mucho. «La corrupción del concejal» da por hecho que hay corrupción. Pregunta siempre: ¿existe eso de lo que me hablan? 📰" }
    ] },
    { f: "Por cierto: estuve preso dos veces por pacifista, la segunda a los 89 años. Pensar claro también es actuar 🕊️" }
  ],
  tractatus: [
    { f: "> transmisión desde el frente. Soy Wittgenstein. Escribo un libro en mis cuadernos, entre bombas 🤐" },
    { yo: [
      { t: "¿De qué trata?", r: "De qué se puede decir con sentido. Una frase es como un retrato de un hecho: «el gato está sobre la mesa» muestra cómo podrían estar las cosas 🖼️" },
      { t: "¿En plena guerra?", r: "Justamente. Cuando todo se derrumba, uno quiere saber qué es lo que realmente se puede decir… y qué no 💣" }
    ] },
    { f: "«Los límites de mi lenguaje significan los límites de mi mundo». Lo que no puedo decir, no puedo pensarlo con claridad 🧱" },
    { yo: [
      { t: "¿Y la ética? ¿El amor?", r: "No se pueden decir como un hecho: se muestran. En cómo vives, en lo que haces. Lo más importante está del otro lado del límite 🌌" },
      { t: "¿Eso no es triste?", r: "No. Callar ante lo que no se puede decir es respeto. Termino mi libro así: «De lo que no se puede hablar, hay que callar» 🤫" }
    ] },
    { f: "Creí haber resuelto la filosofía, así que me fui a ser maestro de escuela. Spoiler: volveré 🔁" }
  ],
  viena: [
    { f: "> Café Central, Viena. Soy Moritz Schlick. Cada jueves nos reunimos a leer el Tractatus línea por línea ☕" },
    { yo: [
      { t: "¿Quiénes están?", r: "Carnap, Neurath, Gödel, Olga Hahn-Neurath, Feigl… Filósofos, matemáticos y físicos. Queremos una concepción científica del mundo 🔬" },
      { t: "¿Y qué buscan?", r: "Limpiar la filosofía de frases sin sentido. Que cada afirmación se pueda comprobar 🧹" }
    ] },
    { f: "Nuestro criterio: una frase tiene sentido si se puede verificar con la experiencia, o si es verdadera por definición, como «2 + 2 = 4» ✅" },
    { yo: [
      { t: "¿Y «Dios existe»?", r: "Según nosotros, no se puede verificar, así que no sería ni verdadera ni falsa: sería sin sentido. Muchos se enojaron 😬" },
      { t: "¿Y la poesía?", r: "Puede expresar emociones, y eso está bien. Solo que no afirma hechos. El problema es la metafísica que se disfraza de ciencia 🎭" }
    ] },
    { f: "Llegaron los nazis. A mí me asesinaron en 1936 y casi todos mis amigos tuvieron que exiliarse. Nuestras ideas viajaron con ellos 🧳" }
  ],
  juegos: [
    { f: "> reconectando. Soy Wittgenstein otra vez. Volví a Cambridge… para corregirme a mí mismo 🎲" },
    { yo: [
      { t: "¿Te equivocaste?", r: "El lenguaje no es solo retratar hechos. Lo usamos para ordenar, saludar, rezar, contar chistes, prometer… Son juegos de lenguaje 🎮" },
      { t: "¿Eso se puede?", r: "Cambiar de opinión con buenas razones es lo más honesto que puede hacer un filósofo 🙏" }
    ] },
    { f: "Para saber qué significa una palabra, no busques una definición escondida. Mira cómo se usa. El significado es el uso 🔍" },
    { yo: [
      { t: "Ejemplo", r: "«¡Uy, qué bacano!» puede ser elogio o ironía. Depende del juego: la cara, el tono, el contexto, quién lo dice 😏" },
      { t: "¿Qué tienen en común los juegos?", r: "¿Fútbol, ajedrez, escondite, videojuegos? Nada que tengan todos. Solo parecidos cruzados, como en una familia 👨‍👩‍👧" }
    ] },
    { f: "La filosofía sirve para mostrarle a la mosca la salida de la botella. Muchos problemas son nudos que el lenguaje nos hizo 🪰" }
  ],
  austin: [
    { f: "> Hola, soy John Austin. Pregunta: cuando en una boda dices «Sí, acepto», ¿estás describiendo algo? 💍" },
    { yo: [
      { t: "Sí, que me caso", r: "No describes: ¡te casas! Esas palabras, en ese contexto, hacen el matrimonio. Las llamo enunciados realizativos ✨" },
      { t: "No sé", r: "Piensa en «Te lo prometo». No informas de una promesa: la haces. Hablar también es actuar 🤝" }
    ] },
    { f: "Los realizativos no son verdaderos ni falsos: salen bien o fallan. Si un niño «bautiza» un barco sin autoridad, el acto falla 🚢" },
    { yo: [
      { t: "¿Y en el colegio?", r: "«Queda usted suspendido», dicho por el rector, cambia algo. Dicho por un compañero en broma, no 🏫" },
      { t: "¿Hay más tipos?", r: "En cada frase distingo: lo que dices (locutivo), lo que haces al decirlo (ilocutivo: advertir, prometer) y el efecto (perlocutivo: asustar, convencer) 🧩" }
    ] },
    { f: "Así que cuida tus palabras: no solo dicen cosas. Las hacen 🗝️" }
  ],
  grice: [
    { f: "> Soy Paul Grice. Te pregunto: «¿Sabes qué hora es?». ¿Qué me respondes? 💬" },
    { yo: [
      { t: "Son las 10", r: "¡Exacto! No respondiste «sí», aunque eso era lo literal. Entendiste lo que quise decir 😄" },
      { t: "Sí", r: "Técnicamente correcto… pero me dejas igual. Eso haría un robot que no entiende las implicaturas 🤖" }
    ] },
    { f: "Al conversar suponemos que el otro coopera. Hay cuatro máximas: di lo necesario, di la verdad, sé pertinente y sé claro 📏" },
    { yo: [
      { t: "¿Y si alguien las rompe?", r: "Ahí aparece la magia. Buscamos un significado extra: la implicatura. «¿Te gustó mi canción?» «Pues… la guitarra estaba afinada». ¡Entendiste! 🎸" },
      { t: "¿Eso es la ironía?", r: "Sí: rompes a propósito la máxima de calidad. «¡Qué día tan lindo!» bajo un aguacero ☔" }
    ] },
    { f: "Lo que se dice y lo que se quiere decir no siempre coinciden. Y lo entendemos casi siempre. ¡Somos genios sin saberlo! 🧠" }
  ],
  anscombe: [
    { f: "> Soy Elizabeth Anscombe. Oxford quiere darle un doctorado honorario al presidente que ordenó lanzar las bombas atómicas. Yo voy a decir que no 🎓" },
    { yo: [
      { t: "¿Por qué?", r: "Porque elegir matar a inocentes como medio para un fin es siempre asesinato. Así lo escribí en 1956 💣" },
      { t: "¿No salvó vidas?", r: "Eso dicen: «sumemos consecuencias». Yo respondo que hay actos que nunca son lícitos, aunque la cuenta parezca favorable ⚖️" }
    ] },
    { f: "También me interesa qué es actuar con intención. Un hombre bombea agua: ¿bombea, abastece una casa, o envenena a sus habitantes? Depende de la descripción 🚰" },
    { yo: [
      { t: "¿Y para qué sirve?", r: "Para la responsabilidad. «Solo moví el brazo» no es excusa si sabías lo que hacías 💪" },
      { t: "¿Algo más?", r: "Acuñé la palabra «consecuencialismo» para criticar esas teorías. Y propuse volver a Aristóteles: a las virtudes 🌿" }
    ] },
    { f: "Traduje a Wittgenstein, tuve siete hijos y daba clase con un puro. La filosofía no es para timoratos 🔥" }
  ],
  popper: [
    { f: "> señal desde Nueva Zelanda. Soy Karl Popper, exiliado. Te muestro un cisne 🦢" },
    { yo: [
      { t: "Es blanco", r: "Y si veo mil cisnes blancos, ¿ya puedo decir que todos los cisnes son blancos? 🤔" },
      { t: "¿Y qué?", r: "Que ninguna cantidad de cisnes blancos prueba que todos lo sean. Pero un solo cisne negro lo refuta. ¡Y en Australia los hay! 🖤" }
    ] },
    { f: "Por eso una teoría científica se arriesga: dice qué observación la haría falsa. Si no puede fallar nunca, no es ciencia 🔬" },
    { yo: [
      { t: "Ejemplo de no-ciencia", r: "«Todo lo que pasa es por mi signo zodiacal». Pase lo que pase, lo explica. ¡Eso es mala señal! ♈" },
      { t: "Ejemplo de ciencia", r: "Einstein predijo que la luz de las estrellas se curvaría al pasar cerca del Sol. Si no pasaba, su teoría caía. Pasó 🌞" }
    ] },
    { f: "Aprendemos de los errores: conjeturas y refutaciones. Y en política, igual: una sociedad abierta corrige sus errores sin derramar sangre 🗳️" }
  ],
  kuhn: [
    { f: "> Soy Thomas Kuhn. Leía a Aristóteles sobre física y pensé: «¡qué tontería!». Luego entendí que él pensaba en otro marco 🔄" },
    { yo: [
      { t: "¿Qué marco?", r: "Un paradigma: teorías, métodos, ejemplos y valores que comparte una comunidad científica. Es como unas gafas para ver el mundo 👓" },
      { t: "¿Entonces Aristóteles no era tonto?", r: "Para nada. Era coherente dentro de su paradigma. Lo que cambió fueron las gafas 🔁" }
    ] },
    { f: "La mayoría del tiempo los científicos resuelven acertijos dentro del paradigma: ciencia normal. Pero aparecen anomalías… 🧩" },
    { yo: [
      { t: "¿Y qué pasa?", r: "Se acumulan, llega una crisis y luego una revolución: de Ptolomeo a Copérnico, de Newton a Einstein. Cambia el paradigma ⚡" },
      { t: "¿Y Popper qué dice?", r: "Que exagero. Él cree que la ciencia siempre se critica a sí misma; yo creo que a veces se aferra a su paradigma hasta que no puede más. Lo discutimos en Londres en 1965 🥊" }
    ] },
    { f: "Después de una revolución, los científicos ven el mundo de otro modo. La ciencia también tiene historia 📜" }
  ],
  quine: [
    { f: "> Soy Quine, de Harvard. Imagina tus creencias como una red: todo está conectado 🕸️" },
    { yo: [
      { t: "¿Cómo así?", r: "Lo que sabes de física, historia, matemáticas y lógica forma un tejido. Solo toca la experiencia por los bordes 🧶" },
      { t: "¿Y el Círculo de Viena?", r: "Creían que cada frase se comprueba sola. Yo digo: se ponen a prueba en conjunto. Ese era uno de sus dos dogmas 🧪" }
    ] },
    { f: "Cuando un experimento falla, ¿qué creencia está mal? Puedes ajustar distintas partes de la red 🔧" },
    { yo: [
      { t: "¿Hay creencias intocables?", r: "Ninguna es inmune a la revisión. Las del centro (lógica, matemáticas) las tocamos menos, pero no son sagradas ♻️" },
      { t: "Ejemplo de la vida", r: "Te va mal en un examen. ¿Revisas «soy malo», «estudié mal» o «dormí poco»? Eliges qué parte de la red ajustar 🧠" }
    ] },
    { f: "Y si oyes a alguien decir «¡gavagai!» al ver un conejo… ¿significa «conejo»? Nunca estarás del todo seguro. Traducir es un arte 🐇" }
  ],
  turing: [
    { f: "> Hola, soy Alan Turing. Propongo considerar la pregunta: ¿pueden pensar las máquinas? 🤖" },
    { yo: [
      { t: "No, son máquinas", r: "¿Seguro? «Pensar» es difícil de definir. Mejor hagamos un juego: un juez chatea con una persona y con una máquina sin verlas 💬" },
      { t: "Tal vez", r: "Una mente abierta. Te propongo un juego para decidirlo sin pelear por definiciones 🎲" }
    ] },
    { f: "Si el juez no logra distinguir cuál es la máquina, ¿por qué negarle que piensa? Es el juego de la imitación 🎭" },
    { yo: [
      { t: "¿Y las IA de hoy?", r: "Predije que hacia el año 2000 se hablaría de máquinas que piensan sin que sonara raro. Mira tu celular… 📱" },
      { t: "¿Qué más hiciste?", r: "En 1936 imaginé una máquina con una cinta y un cabezal que puede calcular todo lo calculable. En la guerra ayudé a descifrar Enigma 🔐" }
    ] },
    { f: "Me condenaron por ser homosexual. Mucho después me pidieron perdón. Que tu generación juzgue a las personas por lo que hacen, no por a quién aman 🏳️‍🌈" }
  ],
  searle: [
    { f: "> Soy John Searle. Encerrado en una habitación, con un libro de reglas y papeles en chino que me pasan por una ranura 🀄" },
    { yo: [
      { t: "¿Sabes chino?", r: "Ni una palabra. Pero el libro me dice: «si ves estos garabatos, devuelve estos otros». Y desde afuera parece que hablo chino 📜" },
      { t: "¿Qué haces ahí?", r: "Un experimento mental. Hago lo mismo que hace un computador: manipular símbolos según reglas ⚙️" }
    ] },
    { f: "Paso el test de Turing en chino… sin entender nada. Conclusión: la sintaxis no basta para la semántica 🧠" },
    { yo: [
      { t: "¿Y el sistema completo?", r: "Esa es la objeción famosa: «tú no entiendes, pero la habitación sí». Yo respondo: memoriza todo el libro y sigues sin entender 🤷" },
      { t: "¿Y los chatbots?", r: "Para mí, hablar bien no prueba comprender. Pero el debate está abierto: tú decides con argumentos 🗣️" }
    ] },
    { f: "Fui alumno de Austin. Él me enseñó que hablar es hacer. Yo me pregunté: ¿qué hace falta para que una máquina realmente diga algo? 🎙️" }
  ],
  rawls: [
    { f: "> Soy John Rawls. Vamos a diseñar una sociedad. Pero con una condición: no sabes quién serás en ella ⚖️" },
    { yo: [
      { t: "¿Cómo así?", r: "No sabes si serás rico o pobre, de qué región, género, religión o talento. Estás tras un velo de ignorancia 🙈" },
      { t: "¿Para qué?", r: "Para que elijas reglas justas para todos. Si podrías ser cualquiera, no harás reglas que solo favorezcan a unos 🍰" }
    ] },
    { f: "Creo que elegiríamos dos principios: libertades básicas iguales para todos, y desigualdades solo si benefician a los más desfavorecidos 📐" },
    { yo: [
      { t: "¿Y el utilitarismo?", r: "Podría sacrificar a unos pocos por la felicidad de la mayoría. Tras el velo, nadie arriesgaría ser ese «poco» 🚫" },
      { t: "¿Y en Colombia?", r: "Su Constitución de 1991 habla de Estado social de derecho y de proteger a quien está en debilidad manifiesta. Muchos ven ahí ideas parecidas 🇨🇴" }
    ] },
    { f: "> fin de la sesión. De Frege a mí: aclarar el lenguaje para pensar mejor… y para vivir juntos con justicia 💾" }
  ]
};

const AVATARES = ["💾", "⭐", "👑", "🤐", "☕", "🎲", "💍", "💬", "🎓", "🦢", "🔄", "🕸️", "🤖", "🀄", "⚖️", "🧠"];
