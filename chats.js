/* ==========================================================================
   ARJÉ 2.0 · Chats con los filósofos
   Cada filósofo "le escribe" al estudiante. Los pasos son:
   { f: "texto" }  → mensaje del filósofo
   { yo: [ { t: "opción", r: "respuesta del filósofo" }, ... ] } → el estudiante elige
   Las ideas resumen lo que dicen los testimonios y fragmentos de data.js;
   el tono es libre y juvenil, pero sin inventar doctrinas.
   ========================================================================== */
const CHATS = {
  intro: [
    { f: "¡Hola! 👋 Soy la Filosofía. Nací hace unos 2600 años en Grecia." },
    { f: "Antes la gente explicaba todo con mitos: si había un rayo, era Zeus enojado ⚡" },
    { f: "Pero unos tipos curiosos empezaron a preguntar distinto: ¿de qué está hecho TODO? 🤔" },
    { yo: [
      { t: "¿Y eso para qué sirve?", r: "Para buscar razones que cualquiera pueda discutir, no solo creer. ¡Así nació también la ciencia! 🔬" },
      { t: "¡Yo también me pregunto eso!", r: "¡Entonces ya piensas como un filósofo! Aristóteles decía que todo empieza con el asombro ✨" }
    ] },
    { f: "A ese principio de todo lo llamaban ARJÉ (ἀρχή). Por eso la app se llama así 😉" },
    { f: "Ojo: de ellos casi no quedan libros, solo frases sueltas que otros copiaron. Vas a ser detective 🕵️" }
  ],
  tales: [
    { f: "Ey, ¿qué más? Soy Tales, de Mileto 💧 Dicen que soy el primer filósofo." },
    { f: "Te tengo una pregunta: ¿qué tienen en común una semilla, la comida y la vida?" },
    { yo: [
      { t: "¿Que necesitan agua?", r: "¡Exacto! 💦 Por eso pensé que el principio de todo es el AGUA." },
      { t: "Ni idea 😅", r: "¡Todas son húmedas! Por eso pensé que el principio de todo es el AGUA 💦" }
    ] },
    { f: "Y además creo que la Tierra flota sobre el agua, como un tronco 🪵" },
    { f: "Dato curioso: dicen que predije un eclipse de sol. Y que una vez me caí en un pozo por mirar las estrellas 🤦‍♂️" },
    { yo: [
      { t: "Jajaja 😂", r: "Sí, sí, ríete. Pero yo fui el primero en explicar el mundo sin culpar a los dioses 😎" },
      { t: "¿Y tenías razón?", r: "Hoy sabemos que no todo es agua. Pero lo importante fue el método: buscar UNA causa natural 🧠" }
    ] }
  ],
  anaximandro: [
    { f: "Hola, soy Anaximandro, alumno de Tales ♾️" },
    { f: "Te cuento un secreto: mi profe estaba equivocado 🤫" },
    { yo: [
      { t: "¿Por qué?", r: "Si todo fuera agua, ¿de dónde sale el fuego, que es lo contrario del agua? 🔥💧" },
      { t: "¡Qué atrevido!", r: "En filosofía se vale discutir con el profe… con argumentos 😉" }
    ] },
    { f: "Para mí el principio es el ÁPEIRON: algo ilimitado e indeterminado, que no es ni agua, ni fuego, ni nada concreto." },
    { f: "De ahí salen los contrarios: calor y frío, seco y húmedo. Y se 'pagan justicia' unos a otros, como el invierno y el verano ⚖️" },
    { f: "Ah, y dije que la Tierra no necesita apoyarse en nada: flota en el centro, en equilibrio 🌍 ¡Hace 2600 años!" }
  ],
  anaximenes: [
    { f: "¡Buenas! Soy Anaxímenes 🌬️ el tercero de Mileto." },
    { f: "Haz esto ya: sopla sobre tu mano con los labios casi cerrados. Ahora sopla con la boca abierta. 👄" },
    { yo: [
      { t: "¡Uno sale frío y otro caliente!", r: "¡Eso! Aire apretado = frío. Aire suelto = caliente 🌡️" },
      { t: "Lo hice y no noté nada", r: "Inténtalo otra vez despacio: el aire apretado sale frío y el suelto, caliente 🌡️" }
    ] },
    { f: "Para mí el principio de todo es el AIRE." },
    { f: "Si el aire se afloja → fuego 🔥. Si se aprieta → viento, nube, agua, tierra y piedra 🪨" },
    { f: "O sea: las cosas son distintas por la CANTIDAD de aire apretado. ¡Eso es pensar como científico! 🔬" }
  ],
  pitagoras: [
    { f: "Saludos 🔺 Soy Pitágoras. Sí, el del teorema… aunque los babilonios ya lo usaban antes 🤭" },
    { f: "¿Te gusta la música? 🎸" },
    { yo: [
      { t: "¡Obvio!", r: "Entonces te va a encantar esto 🎶" },
      { t: "Más o menos", r: "Igual te va a sorprender esto 🎶" }
    ] },
    { f: "Si tocas una cuerda y luego la mitad de esa cuerda, suena la misma nota pero más aguda: una octava. ¡Proporción 2:1!" },
    { f: "Por eso creo que TODO tiene número. El cosmos es armonía matemática ✨" },
    { f: "En mi comunidad de Crotona creíamos que el alma pasa de un cuerpo a otro. Jenófanes se burlaba de eso… ya lo conocerás 🐶" }
  ],
  jenofanes: [
    { f: "Hola, soy Jenófanes 🐂 poeta, viajero y un poquito polémico." },
    { f: "Pregunta seria: si los caballos pudieran dibujar dioses, ¿cómo los dibujarían?" },
    { yo: [
      { t: "¿Como caballos? 🐴", r: "¡Exacto! Y los humanos dibujamos dioses que parecen humanos. ¿No es sospechoso? 🤨" },
      { t: "Los caballos no dibujan 😂", r: "Jaja, ya sé. Pero si pudieran, los harían con forma de caballo. ¡Como nosotros los hacemos humanos! 🤨" }
    ] },
    { f: "Critiqué a Homero porque ponía a los dioses a robar y a engañar, como gente cualquiera 😤" },
    { f: "Y algo importante: nadie sabe la verdad con total certeza. Pero buscando con el tiempo, encontramos lo mejor 🔎" },
    { f: "Ah, y encontré conchas de mar en las montañas… ¡el mar estuvo ahí antes! 🐚" }
  ],
  heraclito: [
    { f: "…" },
    { f: "Me dicen 'el Oscuro' porque hablo raro. Soy Heráclito 🔥" },
    { f: "Pregunta: ¿eres la misma persona que eras a los 5 años?" },
    { yo: [
      { t: "Sí, soy yo", r: "Pero cambiaste de cuerpo, de gustos, de ideas… 🤯" },
      { t: "No, he cambiado mucho", r: "Y sin embargo sigues llamándote igual. Raro, ¿no? 🤯" }
    ] },
    { f: "A los que entran en los mismos ríos, les llegan aguas distintas 🌊 Todo cambia." },
    { f: "Pero el cambio no es un caos: sigue una ley, el LOGOS. Como el fuego, que se prende y se apaga con medida 🔥" },
    { f: "Spoiler: la frase 'todo fluye' (panta rhei) que me atribuyen en internet… no la escribí así 😏 Verifica tus fuentes." }
  ],
  parmenides: [
    { f: "Soy Parménides ⚪ y vengo a llevarle la contraria a Heráclito." },
    { f: "Una diosa me reveló dos caminos: 'lo que es, es' y 'lo que no es, no es'." },
    { yo: [
      { t: "Eso es obvio…", r: "¿Sí? Entonces el NO-SER no existe. Y si nada viene de la nada… ¡el cambio es imposible! 😱" },
      { t: "No entendí nada 😵", r: "Tranqui: si algo cambia, deja de ser lo que era. Pero 'no ser' es imposible. ¡Entonces nada cambia de verdad! 😱" }
    ] },
    { f: "Para mí el SER es uno, eterno, no nace ni muere, no se mueve. Como una esfera perfecta 🔵" },
    { f: "¿Y lo que ves cambiar? Tus sentidos te engañan. Juzga con la RAZÓN 🧠" }
  ],
  zenon: [
    { f: "¡Hola! Soy Zenón 🐢 alumno de Parménides y maestro de las paradojas." },
    { f: "Reto: Aquiles, el más rápido, corre contra una tortuga que sale con ventaja. ¿Quién gana?" },
    { yo: [
      { t: "Aquiles, obvio 🏃", r: "Ajá… pero cuando llegue adonde estaba la tortuga, ella ya avanzó un poquito. Y luego otro poquito… ¡infinitas veces! 🤯" },
      { t: "¿La tortuga? 🐢", r: "¡Eso digo yo! Cada vez que Aquiles llega adonde ella estaba, ella ya avanzó. ¡Nunca la alcanza! 🤯" }
    ] },
    { f: "Con esto defiendo a mi maestro: si crees en el movimiento, caes en contradicciones 😈" },
    { f: "Hoy las matemáticas responden con series infinitas (1/2 + 1/4 + 1/8… = 1). ¿Me ganaron? Lo verás en el juego 😉" }
  ],
  meliso: [
    { f: "Ahoy ⚓ Soy Meliso de Samos: filósofo y almirante. Sí, gané una batalla naval contra Atenas 😎" },
    { f: "Sigo a Parménides, pero con una diferencia." },
    { yo: [
      { t: "¿Cuál?", r: "Él decía que el Ser es como una esfera. Yo digo que es INFINITO, sin límites ♾️" },
      { t: "¿Otro que dice que nada cambia?", r: "Sí 😅 pero ojo: yo digo que el Ser es INFINITO, no una esfera ♾️" }
    ] },
    { f: "Y como no existe el vacío, nada puede moverse: ¿hacia dónde iría? 🤷" },
    { f: "Dato: los atomistas tomaron mis argumentos… y los voltearon diciendo que el vacío SÍ existe ⚛️" }
  ],
  empedocles: [
    { f: "¡Saludos, mortal! Soy Empédocles 🌋 poeta, médico y… un poquito dramático." },
    { f: "Para mí todo está hecho de 4 raíces: fuego 🔥, aire 🌬️, agua 💧 y tierra 🌍" },
    { f: "Y dos fuerzas las mueven: el AMOR que une ❤️ y el ODIO que separa 💔" },
    { yo: [
      { t: "Suena a novela 😂", r: "¡Es la novela del universo! Unas veces gana el Amor, otras el Odio, en un ciclo eterno ♻️" },
      { t: "¿Y nada nace ni muere?", r: "Exacto: nacer es mezclarse; morir es separarse. 'Nacimiento' es solo un nombre 🌀" }
    ] },
    { f: "La leyenda dice que me tiré al volcán Etna para que creyeran que era un dios… y el volcán escupió mi sandalia 🩴 Seguro es un chisme de mis enemigos." }
  ],
  anaxagoras: [
    { f: "Hola, soy Anaxágoras 🧠 el primer filósofo que se fue a vivir a Atenas." },
    { f: "Pregunta: comes pan y te crece pelo. ¿Cómo sale pelo de algo que no es pelo? 🍞➡️💇" },
    { yo: [
      { t: "¿El pan tiene pelo? 🤢", r: "¡Jaja! Partículas invisibles de todo, sí. En todo hay parte de todo 🌌" },
      { t: "Por la digestión", r: "Bien pensado. Mi explicación: en el pan ya hay partículas diminutas de todo. En todo hay parte de todo 🌌" }
    ] },
    { f: "¿Y quién ordenó esa mezcla? La MENTE (el NOUS) 🧠✨" },
    { f: "Por decir que el Sol es una piedra ardiente me acusaron de impiedad y tuve que irme de Atenas 😬 La ciencia también tiene riesgos." }
  ],
  leucipo: [
    { f: "Hola. Soy Leucipo ⚛️ Hablo poco… de hecho, de mí queda una sola frase." },
    { f: "Nada sucede al azar, sino todo por una razón y por necesidad." },
    { yo: [
      { t: "¿Ni siquiera la lotería? 🎲", r: "Para mí, todo tiene causa. Que no la conozcas no significa que no exista 🤓" },
      { t: "¿Y qué inventaste?", r: "¡Los ÁTOMOS! Partículas indivisibles moviéndose en el VACÍO ⚛️" }
    ] },
    { f: "Los eleatas decían que el vacío no existe. Yo digo: sí existe, y por eso hay movimiento 🚀" },
    { f: "Mi alumno Demócrito te explicará el resto. Es más conversador que yo 😄" }
  ],
  democrito: [
    { f: "¡JAJAJA! Hola 😄 Soy Demócrito, 'el filósofo que ríe'." },
    { f: "Te voy a volar la cabeza: ¿el chocolate es dulce de verdad? 🍫" },
    { yo: [
      { t: "¡Claro que sí!", r: "Mmm… lo dulce es por convención. En realidad solo hay ÁTOMOS y VACÍO ⚛️" },
      { t: "Depende de quién lo pruebe", r: "¡Exacto! Lo dulce es por convención. En realidad solo hay ÁTOMOS y VACÍO ⚛️" }
    ] },
    { f: "Los sentidos dan un conocimiento 'bastardo'. La razón da el conocimiento 'legítimo' 🧠" },
    { f: "Y mi consejo de vida: la felicidad no está en el oro, sino en el alma. Busca la euthymía: el buen ánimo 😌" },
    { f: "Dato: en 1803 el químico Dalton usó mi palabra 'átomo' para la química moderna 🧪" }
  ]
};

/* Avatares para elegir al registrarse */
const AVATARES = ["🦉", "🐬", "🦁", "🐍", "🔥", "🌊", "⚡", "🌙", "🏺", "🎭", "🐢", "🦅", "🐙", "🌋", "🌀", "🚀"];
