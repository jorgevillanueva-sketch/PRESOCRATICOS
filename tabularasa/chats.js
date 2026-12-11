/* ==========================================================================
   TABULA RASA · Chats con los empiristas (y sus vecinos)
   { f: "texto" } → mensaje del personaje
   { yo: [ { t: "opción", r: "respuesta" }, ... ] } → el estudiante elige
   Tono juvenil; cada idea resume lo que dicen los textos citados en data.js.
   ========================================================================== */
const QUIEN = {
  bacon: { n: "Francis Bacon", e: "🧪", linea: "en Gorhambury, entre frascos" },
  idolos: { n: "Francis Bacon", e: "👻", linea: "cazando fantasmas mentales" },
  cavendish: { n: "Margaret Cavendish", e: "🔬", linea: "Welbeck Abbey" },
  newton: { n: "Isaac Newton", e: "🍎", linea: "bajo un manzano en Woolsthorpe" },
  hobbes: { n: "Thomas Hobbes", e: "🐉", linea: "exiliado en París" },
  gobierno: { n: "John Locke", e: "📜", linea: "con nombre falso en Holanda" },
  locke: { n: "John Locke", e: "📄", linea: "escribiendo el Ensayo" },
  cualidades: { n: "John Locke", e: "🍏", linea: "con tres tazones de agua" },
  molyneux: { n: "William Molyneux", e: "👁️", linea: "Dublín, 1688" },
  berkeley: { n: "George Berkeley", e: "🌳", linea: "Trinity College, Dublín" },
  impresiones: { n: "David Hume", e: "🔥", linea: "Edimburgo" },
  causalidad: { n: "David Hume", e: "🌅", linea: "jugando billar" },
  yo: { n: "David Hume", e: "🫧", linea: "buscándose a sí mismo" },
  deber: { n: "David Hume", e: "⚖️", linea: "con Adam Smith, tomando té" }
};

const CHATS = {
  bacon: [
    { f: "Good morrow! Soy Francis Bacon, lord canciller de Inglaterra… bueno, excanciller 😬" },
    { yo: [
      { t: "¿Qué pasó?", r: "Me acusaron de aceptar regalos de gente con pleitos ante mí. Lo reconocí. Perdí el cargo. Pero gané tiempo para lo que de verdad me importa: la ciencia 🧪" },
      { t: "¿Qué te importa?", r: "Que el conocimiento sirva para mejorar la vida humana. Las universidades repiten a Aristóteles hace siglos… ¡y no inventan nada!" }
    ] },
    { f: "Te explico con tres bichos 🕷️🐜🐝 La araña saca la tela de sí misma: así son los filósofos que solo piensan. La hormiga solo amontona: así son los que acumulan datos sin entenderlos." },
    { yo: [
      { t: "¿Y la abeja?", r: "¡La abeja recoge de las flores y lo transforma en miel! Así debe ser la ciencia: experiencia + razón 🍯" },
      { t: "Yo soy más hormiga 😅", r: "Es un comienzo. Ahora transforma lo que recoges: pregúntate qué significa y qué ley hay detrás." }
    ] },
    { f: "Mi método: observar muchos casos, comparar, buscar también los casos que NO cumplen la regla, y solo entonces subir a una ley general. Se llama inducción 📈" },
    { f: "Y recuerda: saber es poder. Si conoces la causa, puedes producir el efecto. A la naturaleza se la vence obedeciéndola 🌱" }
  ],
  idolos: [
    { f: "Antes de mirar la naturaleza, hay que limpiar el espejo de la mente 🪞 Está lleno de ídolos: fantasmas que deforman lo que ves 👻" },
    { yo: [
      { t: "¿Fantasmas?", r: "Prejuicios. Te presento cuatro. Primero, los ídolos de la tribu: errores de TODOS los humanos. Ver caras en las nubes, recordar solo cuando el horóscopo acierta…" },
      { t: "Yo no tengo prejuicios", r: "Eso que acabas de decir… ¡es un ídolo de la tribu! 😏 Todos los tenemos." }
    ] },
    { f: "Segundo: los ídolos de la caverna. Cada uno vive en su cuevita: tu educación, tu grupo, tus gustos. Si solo sigues cuentas que piensan como tú, te quedas en tu caverna 🕳️" },
    { f: "Tercero: los ídolos del foro, la plaza donde la gente habla. Las palabras confunden: discutimos horas porque cada uno entiende otra cosa 🗣️" },
    { yo: [
      { t: "¿Y el cuarto?", r: "Los ídolos del teatro: las teorías que aceptamos porque las dijo una autoridad. Son como obras de teatro: mundos bonitos… pero inventados 🎭" },
      { t: "¿Cómo me libro de ellos?", r: "Primero, sabiendo que existen. Después, con método: observar, contrastar, buscar los casos contrarios. Y algo de humildad 🙏" }
    ] }
  ],
  cavendish: [
    { f: "Soy Margaret Cavendish, duquesa de Newcastle. Escribo poemas, teatro, cartas… y filosofía natural. Con mi nombre, gracias ✍️" },
    { yo: [
      { t: "¿Era raro en tu época?", r: "Rarísimo. Me llaman «Mad Madge», Margarita la loca 🙄 Pero conocí a Hobbes y a Descartes, y tengo mis propias ideas." },
      { t: "¿Sobre qué escribes?", r: "Hoy, sobre una moda: el microscopio 🔬 Todos están fascinados con los dibujos de Robert Hooke." }
    ] },
    { f: "Hooke dibujó una pulga gigante y las celditas del corcho. ¡Precioso! Pero yo pregunto: ¿la lente muestra la pulga como ES… o la deforma? 🤔" },
    { yo: [
      { t: "¿La deforma?", r: "Una lente puede crear apariencias engañosas. Y aunque viera bien la superficie, el microscopio no me dice la CAUSA de nada. Para eso hace falta razonar." },
      { t: "Pero la ciencia necesita instrumentos", r: "Claro. Solo digo que no confíes ciegamente en ellos. Los sentidos y la razón deben trabajar juntos 🤝" }
    ] },
    { f: "En 1667 me invitaron a una sesión de la Royal Society. ¡La primera mujer! Me mostraron experimentos y medio Londres salió a verme pasar 👑" },
    { f: "Ah, y escribí El mundo resplandeciente: una mujer viaja a otro mundo y se convierte en emperatriz. Si no puedo conquistar este mundo, me invento uno propio 🌍✨" }
  ],
  newton: [
    { f: "Isaac Newton. Profesor en Cambridge. Un poco gruñón, me dicen 😑" },
    { yo: [
      { t: "¿Lo de la manzana es cierto?", r: "Le conté a mi amigo Stukeley que la idea me vino al ver caer una manzana en el jardín. ¿Que me cayó en la cabeza? Eso lo inventaron otros 🍎" },
      { t: "¿Qué descubriste?", r: "Que la misma fuerza que hace caer la manzana mantiene a la Luna en su órbita. El cielo y la tierra obedecen las mismas leyes 🌍🌙" }
    ] },
    { f: "Lo escribí en los Principia (1687), con matemáticas: toda masa atrae a toda masa, con una fuerza que disminuye con el cuadrado de la distancia 📐" },
    { yo: [
      { t: "¿Y qué ES la gravedad?", r: "No lo sé. No he podido deducir su causa de los fenómenos, y no invento hipótesis. Hypotheses non fingo 🧐" },
      { t: "¿Eso no es hacer trampa?", r: "Al contrario: es honestidad. La ley describe y predice con exactitud. Las fantasías sobre «causas ocultas» no tienen lugar en la ciencia experimental." }
    ] },
    { f: "Si he visto más lejos, es porque estoy sobre hombros de gigantes: Copérnico, Kepler, Galileo… 🧍‍♂️🧍‍♂️🧍‍♂️" }
  ],
  hobbes: [
    { f: "Thomas Hobbes. Nací en 1588, cuando la Armada española venía hacia Inglaterra. Mi madre tuvo gemelos: yo y el miedo 😨" },
    { yo: [
      { t: "¡Qué intenso!", r: "Es que vivo en tiempos de guerra civil. Por eso estoy en París, exiliado. Y pienso: ¿qué pasaría si no hubiera gobierno?" },
      { t: "¿Qué pasaría?", r: "Todos seríamos más o menos iguales. Hasta el más débil puede matar al más fuerte, con astucia o con ayuda. Así que todos desconfiaríamos de todos 😬" }
    ] },
    { f: "Sería una guerra de todos contra todos. Nadie cultivaría la tierra, no habría ciencia, ni arte, ni comercio. Solo miedo." },
    { f: "Y la vida del hombre sería solitaria, pobre, desagradable, brutal y corta 💀" },
    { yo: [
      { t: "¿Cómo se sale de ahí?", r: "Con un pacto: todos entregamos nuestro poder a un soberano que garantice la paz. Ese soberano es el Leviatán, un gigante hecho de todos nosotros 🐉" },
      { t: "¿Y si el soberano abusa?", r: "Para mí, un soberano malo es mejor que la guerra civil. Pero si intenta quitarte la vida, puedes resistirte: para eso hiciste el pacto." }
    ] },
    { f: "Locke no está de acuerdo conmigo. Pregúntale a él a ver qué te dice 🙄" }
  ],
  gobierno: [
    { f: "Hola, soy John Locke. Hobbes exagera: el estado de naturaleza no es una guerra 🕊️" },
    { yo: [
      { t: "¿Entonces qué es?", r: "Un estado de libertad e igualdad, con una ley natural que la razón nos enseña: nadie debe dañar a otro en su vida, salud, libertad o posesiones." },
      { t: "¿Para qué el gobierno, entonces?", r: "Porque sin jueces imparciales, cada uno es juez de su propio caso, y eso trae conflictos. El gobierno existe para proteger los derechos, no para quitarlos ⚖️" }
    ] },
    { f: "Y si un gobierno viola esos derechos, rompe el pacto. El pueblo tiene derecho a resistirse y a cambiarlo ✊" },
    { yo: [
      { t: "¡Eso es revolucionario!", r: "Por eso publiqué sin mi nombre y viví años exiliado en Holanda 🤫 Mis ideas inspiraron después la independencia de Estados Unidos." },
      { t: "¿Y la religión?", r: "El Estado no debe imponerla. La fe es una persuasión interior: la fuerza no puede crearla. Por eso defiendo la tolerancia." }
    ] },
    { f: "Pero te debo una confesión 😔 Invertí en una compañía que traficaba esclavos. Defendí la libertad… y no fui coherente. Júzgame con espíritu crítico." }
  ],
  locke: [
    { f: "Te cuento cómo empezó todo. Estaba con amigos discutiendo de moral y religión, y no avanzábamos 🤯" },
    { f: "Entonces dije: antes de discutir esto, averigüemos qué puede conocer la mente humana y qué no. Ese «antes» me tomó casi veinte años 😅" },
    { yo: [
      { t: "¿Y qué encontraste?", r: "Que no hay ideas innatas. Si las hubiera, los bebés y todos los pueblos las tendrían. Y no es así 👶" },
      { t: "¿Y Descartes?", r: "Respeto a Descartes, pero no creo que nazcamos con ideas de Dios o de verdades matemáticas. Las aprendemos." }
    ] },
    { f: "Imagina la mente como un papel en blanco 📄 ¿De dónde le llegan todas las ideas? En una palabra: de la EXPERIENCIA." },
    { yo: [
      { t: "¿Solo de los sentidos?", r: "De dos fuentes: la sensación (lo que vemos, oímos, tocamos) y la reflexión (cuando observamos nuestra propia mente: pensar, dudar, querer)." },
      { t: "¿Y las ideas complicadas?", r: "La mente combina ideas simples. Rojo + redondo + dulce + crujiente = «manzana» 🍎" }
    ] },
    { f: "Así que piensa: ¿quién escribió en tu papel lo que hoy crees? 🖋️" }
  ],
  cualidades: [
    { f: "Experimento rápido 🧪 Toma una manzana. Es roja, dulce, redonda, dura y pesa unos 150 gramos." },
    { yo: [
      { t: "Ok, ¿y?", r: "¿Todas esas cualidades están EN la manzana? ¿O algunas están en ti?" },
      { t: "Todas están en la manzana", r: "Hmm… hagamos otro experimento antes de decidir 😏" }
    ] },
    { f: "Pon una mano en agua fría y otra en agua caliente. Luego mete las dos en agua tibia. ¿Qué sientes? 💧" },
    { yo: [
      { t: "¡Una la siente caliente y la otra fría!", r: "Exacto. La misma agua. Entonces el calor, tal como lo sientes, no está en el agua: está en ti." },
      { t: "Mis manos están locas", r: "No: así funcionan los sentidos. Pero fíjate: la forma del tazón nunca te parece cuadrada con una mano y redonda con la otra." }
    ] },
    { f: "Por eso distingo: cualidades primarias (figura, tamaño, solidez, movimiento, número), que están en los objetos; y secundarias (color, sabor, olor, sonido, temperatura), que son poderes de producir sensaciones en ti 🎨" },
    { f: "Un amigo irlandés, Berkeley, me llevará la contraria y dirá que TODAS están en la mente. ¡Ya verás! 🌳" }
  ],
  molyneux: [
    { f: "Hola, soy William Molyneux, de Dublín. Le escribí al señor Locke una pregunta que no me deja dormir 🌙" },
    { f: "Mi esposa quedó ciega poco después de casarnos. Desde entonces pienso mucho en cómo se conoce el mundo sin la vista 👁️" },
    { yo: [
      { t: "¿Cuál es la pregunta?", r: "Un ciego de nacimiento aprende a distinguir con el tacto un cubo y una esfera. De pronto recupera la vista. Sin tocarlos, solo mirándolos: ¿sabría cuál es cuál? 🧊⚪" },
      { t: "¡Obvio que sí!", r: "¿Seguro? Nunca ha visto nada. ¿Cómo sabría que esa mancha con esquinas es lo mismo que sentía con los dedos?" }
    ] },
    { yo: [
      { t: "Creo que no sabría", r: "¡Eso respondí yo! Y Locke está de acuerdo: la conexión entre vista y tacto se aprende con la experiencia." },
      { t: "Creo que podría razonarlo", r: "Eso piensa Leibniz, el alemán. Contando esquinas, diría. ¡Buen punto racionalista! 🤓" }
    ] },
    { f: "Dato del futuro: en 2011, unos científicos estudiaron a niños de la India operados de cataratas. Recién operados, no reconocían a la vista las formas que conocían con el tacto… pero aprendían en pocos días. ¡Gana mi respuesta! 🎉" }
  ],
  berkeley: [
    { f: "Hola, soy George Berkeley, irlandés. Tengo 25 años y una idea que te va a volar la cabeza 🤯" },
    { yo: [
      { t: "A ver…", r: "Locke dice que los colores y sabores están en la mente. Yo digo: ¡todo lo que percibes está en la mente! También la forma y el tamaño." },
      { t: "Eso es absurdo", r: "Piénsalo: ¿alguna vez has percibido algo que no sea una percepción? Ves colores, tocas durezas… ¿Dónde está esa «materia» de la que hablan? Nunca la has visto 🤷" }
    ] },
    { f: "Para las cosas sensibles, ser es ser percibido. Esse est percipi 🌳" },
    { yo: [
      { t: "¿Y el árbol cuando nadie lo mira?", r: "Siempre hay alguien que lo percibe: Dios. Por eso el mundo es estable y ordenado, aunque tú cierres los ojos 👁️" },
      { t: "¿Entonces nada es real?", r: "¡No! El mundo es perfectamente real. Lo que niego es que exista una «materia» independiente de toda mente. Eso es lo que no tiene sentido." }
    ] },
    { f: "Un señor llamado Samuel Johnson pateó una piedra y dijo: «¡así lo refuto!» 🦶🪨 ¿Lo refutó? La dureza y el dolor también son percepciones… 😏" }
  ],
  impresiones: [
    { f: "Hola, soy David Hume. Escocés, de buen humor y algo escéptico 😊" },
    { yo: [
      { t: "¿Qué es ser escéptico?", r: "Dudar de lo que la razón dice saber. Pero tranquilo: dudo con moderación. Después de filosofar, ceno, juego una partida de backgammon y converso con mis amigos 🎲" },
      { t: "¿Qué escribiste?", r: "Un Tratado de la naturaleza humana. Fracasó tanto que «nació muerto de la imprenta» 💀 Lo reescribí más sencillo y ahí sí lo leyeron." }
    ] },
    { f: "Mi idea base: todo lo que hay en tu mente son percepciones. Las vivas son impresiones (ver un fuego, sentir rabia 🔥). Las débiles son ideas (recordar el fuego, imaginarlo)." },
    { f: "Y toda idea es copia de una impresión. Puedes imaginar una montaña de oro, pero solo porque has visto montañas y has visto oro ⛰️✨" },
    { yo: [
      { t: "¿Y si una idea no viene de ninguna impresión?", r: "¡Sospecha de ella! Pregunta: ¿de qué impresión viene esta palabra? Si no hay ninguna, quizá no significa nada 🕵️" },
      { t: "¿Para qué sirve eso?", r: "Para limpiar la filosofía de palabras vacías. Prueba con «destino» o «suerte»…" }
    ] }
  ],
  causalidad: [
    { f: "¿Juegas billar? 🎱 Mira: esta bola golpea a esa otra, y la otra se mueve. ¿Por qué?" },
    { yo: [
      { t: "Porque la primera la empujó", r: "Ajá. Pero ¿viste el «empujón»? Viste una bola moverse, un contacto, y otra bola moverse después. Nada más 👀" },
      { t: "Por la ley de la física", r: "La ley resume lo que hemos visto muchas veces. Pero ¿viste alguna vez la conexión NECESARIA entre causa y efecto?" }
    ] },
    { f: "Lo que pasa es esto: como lo has visto mil veces, tu mente se acostumbra y espera que ocurra otra vez. La causalidad es un hábito, una costumbre ✨" },
    { f: "Y ojo: que el sol no salga mañana no es contradictorio. Es tan comprensible como que salga 🌅" },
    { yo: [
      { t: "¡Eso me da miedo!", r: "Tranquilo: la costumbre es la gran guía de la vida. Sin ella no sabríamos ni que el pan alimenta 🍞 Solo digo que no es una demostración racional." },
      { t: "Entonces, ¿la ciencia no sirve?", r: "Sirve, y mucho. Pero se basa en la experiencia, que siempre puede sorprendernos. Por eso la ciencia debe ser humilde y revisable 🔬" }
    ] },
    { f: "Dicen que un tal Kant, en Alemania, leerá esto y despertará de su «sueño dogmático». ¡Lo conocerás en la próxima app! 😴➡️😳" }
  ],
  yo: [
    { f: "Hagamos algo: cierra los ojos y busca tu «yo» 🫧" },
    { yo: [
      { t: "Ya…", r: "¿Qué encontraste? ¿Un «yo» puro? ¿O un pensamiento, una sensación de hambre, un recuerdo, una canción en tu cabeza? 🎵" },
      { t: "No encuentro nada", r: "¡Exacto! Yo tampoco. Siempre tropiezo con alguna percepción: calor o frío, luz o sombra, amor u odio…" }
    ] },
    { f: "Nunca me atrapo a mí mismo sin una percepción. Así que concluyo: el yo es un haz de percepciones que pasan rapidísimo, en movimiento constante 🌀" },
    { f: "La mente es como un teatro 🎭 donde las percepciones entran, salen, vuelven… Aunque no sé dónde está ese teatro ni de qué está hecho." },
    { yo: [
      { t: "¿Entonces no existo?", r: "Existes, pero no como una «cosa» fija. Eres un proceso, como un río: siempre cambia y sigue siendo «el río» 🏞️" },
      { t: "¿Y Descartes?", r: "Descartes estaba seguro de su «cosa que piensa». Yo busqué la impresión de esa cosa y no la encontré. Confieso que tampoco estoy del todo satisfecho con mi respuesta 😅" }
    ] }
  ],
  deber: [
    { f: "Hoy te digo algo que escandaliza a los racionalistas: la razón sola no te mueve a hacer nada 😮" },
    { yo: [
      { t: "¿Cómo así?", r: "La razón te dice cómo son las cosas y qué medios sirven para qué fines. Pero los fines los ponen tus pasiones: deseo, amor, compasión, miedo ❤️" },
      { t: "¿Y la moral?", r: "Nace del sentimiento, sobre todo de la simpatía: sentimos el dolor y la alegría de los demás. Por eso nos importa ser justos 🤝" }
    ] },
    { f: "La razón es, y solo debe ser, esclava de las pasiones. Y una frase que te va a impactar: no es contrario a la razón preferir la destrucción del mundo a un rasguño en mi dedo 🌍💥☝️" },
    { yo: [
      { t: "¡¿Qué?!", r: "Sería monstruoso, pero no ILÓGICO. Lo que lo hace terrible es lo que sentimos, no un error de cálculo. ¡Por eso los sentimientos importan tanto!" },
      { t: "Ya entiendo el punto", r: "¡Bien! La razón calcula; el corazón decide hacia dónde." }
    ] },
    { f: "Otra trampa: muchos hablan de cómo SON las cosas y de pronto dicen cómo DEBEN ser, sin explicar el salto. «Siempre ha sido así, así que debe seguir así». ¡Ojo con ese salto! 🪓" }
  ]
};

const AVATARES = ["🐝", "🔬", "🧪", "🍎", "📄", "🌳", "👁️", "🐉", "📜", "🌅", "🫧", "⚖️", "🎱", "🐔", "🍏", "🏷️"];
