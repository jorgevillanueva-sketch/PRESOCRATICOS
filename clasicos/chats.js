/* ==========================================================================
   PAIDEÍA · Chats con Sócrates, Platón y Aristóteles
   { f: "texto" } → mensaje del personaje
   { yo: [ { t: "opción", r: "respuesta" }, ... ] } → el estudiante elige
   Tono juvenil, pero cada idea resume lo que dicen los textos citados en data.js.
   ========================================================================== */
const QUIEN = {
  atenas: { n: "Atenea", e: "🦉" },
  tabano: { n: "Sócrates", e: "🧔" }, metodo: { n: "Sócrates", e: "🧔" }, virtud: { n: "Sócrates", e: "🧔" }, juicio: { n: "Sócrates", e: "🧔" },
  academia: { n: "Platón", e: "🧑‍🦱" }, ideas: { n: "Platón", e: "🧑‍🦱" }, caverna: { n: "Platón", e: "🧑‍🦱" }, alma: { n: "Platón", e: "🧑‍🦱" },
  liceo: { n: "Aristóteles", e: "🧑‍🏫" }, causas: { n: "Aristóteles", e: "🧑‍🏫" }, logica: { n: "Aristóteles", e: "🧑‍🏫" }, etica: { n: "Aristóteles", e: "🧑‍🏫" }, polis: { n: "Aristóteles", e: "🧑‍🏫" }
};
const CHATS = {
  atenas: [
    { f: "¡Χαῖρε! (Khaîre, «¡alégrate!», así se saludaban los griegos) 👋 Soy la lechuza de Atenea, la diosa de la sabiduría 🦉" },
    { f: "Te doy la bienvenida a Atenas, siglo V antes de Cristo. Aquí hay democracia, teatro y discusiones en cada esquina 🏛️" },
    { f: "Los presocráticos preguntaban «¿de qué está hecho todo?». Aquí la pregunta cambió…" },
    { yo: [
      { t: "¿Cuál es la nueva pregunta?", r: "«¿Cómo debemos vivir?». ¿Qué es la justicia, la valentía, la amistad? 🤔 Preguntas para la plaza, no solo para el cielo." },
      { t: "¿Y quién manda aquí?", r: "Los ciudadanos votan en la Asamblea. Ojo: solo varones adultos atenienses. Mujeres, esclavos y extranjeros no votaban 😬" }
    ] },
    { f: "Como en la Asamblea gana quien convence, unos profesores llamados sofistas cobran por enseñar a hablar bonito 💬💰" },
    { f: "Pero un hombre bajito, descalzo y preguntón va a ponerlo todo patas arriba. Se llama Sócrates. ¿Lo conocemos? 🦟" }
  ],
  tabano: [
    { f: "Hola, ¿cómo estás? Soy Sócrates. No te preocupes, no vengo a darte clase… yo no sé nada 😇" },
    { f: "Bueno, eso dicen. Mi amigo Querefonte fue a Delfos y le preguntó al oráculo si había alguien más sabio que yo." },
    { yo: [
      { t: "¿Y qué respondió?", r: "¡Que nadie! 😳 Yo quedé confundido, porque sé que no soy sabio. Así que salí a buscar a alguien más sabio para refutar al dios." },
      { t: "Seguro que eras el más sabio", r: "Eso pensé que era imposible 😅 Así que salí a buscar a alguien más sabio que yo." }
    ] },
    { f: "Hablé con políticos, poetas y artesanos. Todos creían saber cosas importantes… y cuando les preguntaba, no sabían 🫠" },
    { f: "Entonces entendí: soy un poquito más sabio solo porque lo que no sé, no creo saberlo (Apología 21d)." },
    { yo: [
      { t: "¿Entonces sí dijiste «solo sé que no sé nada»?", r: "Así lo resumen hoy, pero Platón no lo escribe con esas palabras. Lo exacto es: «lo que no sé, tampoco creo saberlo» 📜" },
      { t: "¿Y eso no molestaba a la gente?", r: "¡Muchísimo! Me gané enemigos. Yo me veía como un tábano que pica a un caballo grande y perezoso: Atenas 🦟🐎" }
    ] },
    { f: "Mi misión es preguntar. ¿Te atreves a dejar que te pregunte? 😏" }
  ],
  metodo: [
    { f: "Te voy a contar mi truco. Mi mamá, Fenáreta, era partera 👶" },
    { f: "Yo también lo soy… ¡pero de almas! Ayudo a que la gente «dé a luz» las ideas que lleva dentro. Se llama mayéutica." },
    { yo: [
      { t: "¿Y cómo lo haces?", r: "Solo con preguntas. Primero me hago el que no sabe (ironía). Luego pregunto «¿qué es…?» y examino la respuesta (élenchos)." },
      { t: "Suena a que te gusta ganar discusiones 🙄", r: "No busco ganar: busco la verdad. Si me refutan a mí, ¡mejor! Me libran de un error 🙌" }
    ] },
    { f: "Ejemplo. Dime: ¿qué es la valentía?" },
    { yo: [
      { t: "No huir ante el enemigo", r: "Eso dijo el general Laques. Pero los escitas luchan huyendo y regresando… ¿no son valientes? 🤔" },
      { t: "Enfrentar lo que te da miedo", r: "Interesante. ¿Y si alguien enfrenta un peligro por pura terquedad, sin sentido? ¿Es valiente o imprudente? 🤔" }
    ] },
    { f: "¿Ves? Cada definición tiene un contraejemplo. Así llegamos a la aporía: no sabemos la respuesta 😵" },
    { f: "Pero ahora ya no crees saber lo que no sabes. ¡Ese es el primer paso para aprender de verdad! 🚀" }
  ],
  virtud: [
    { f: "Pregunta seria: ¿qué es lo más valioso que tienes? 💎" },
    { yo: [
      { t: "Mi celular 📱", r: "Jaja, se daña y se cambia. Yo digo que lo más valioso es tu alma: lo que piensas, eliges y eres." },
      { t: "Mi familia ❤️", r: "Muy bien. Y para cuidarlos bien necesitas algo: un alma buena, sabia y justa. Eso es lo que más hay que cuidar." }
    ] },
    { f: "Por eso andaba por Atenas diciendo: no te preocupes tanto por el cuerpo y el dinero, sino por que tu alma sea lo mejor posible (Apología 30b)." },
    { f: "Y tengo una tesis polémica: nadie hace el mal queriendo. Quien obra mal, lo hace por ignorancia 🤯" },
    { yo: [
      { t: "Pues yo a veces sé que algo está mal y lo hago igual", r: "¡Objeción poderosa! Aristóteles me criticará justo por eso: la llamará akrasía, debilidad de la voluntad. ¿Será que no lo sabías del todo?" },
      { t: "Tiene sentido: nadie quiere hacerse daño", r: "Exacto. Si de verdad supieras qué es bueno para ti, lo harías. Por eso la virtud es una forma de saber 🧭" }
    ] },
    { f: "Y otra más: es peor cometer una injusticia que sufrirla (Gorgias 469c). Porque quien la comete se daña a sí mismo por dentro." },
    { f: "Una vida sin examen no merece vivirse. ¿Cuándo fue la última vez que te preguntaste por qué haces lo que haces? 🪞" }
  ],
  juicio: [
    { f: "Año 399 a. C. Tengo 70 años y me acusan ante 500 jurados ⚖️" },
    { f: "Dicen que no creo en los dioses de la ciudad y que corrompo a los jóvenes." },
    { yo: [
      { t: "¡Eso es injusto!", r: "Gracias 🙏 Creo que me acusaron porque mis preguntas dejaban en ridículo a gente poderosa. Y Atenas venía de perder una guerra; había mucho miedo." },
      { t: "¿Y era verdad?", r: "Yo dije que obedecía al dios de Delfos y que nunca le cobré a nadie por enseñar. Que juzgaran ellos 🤷‍♂️" }
    ] },
    { f: "Me declararon culpable por poquito: si treinta votos hubieran cambiado, me absuelven (Apología 36a)." },
    { f: "Me pidieron proponer una pena. Propuse… ¡comer gratis en el Pritaneo, como los campeones olímpicos! 🏅😂" },
    { yo: [
      { t: "¡Jajaja, qué valiente!", r: "Pensé que era lo justo para alguien que solo quería que la ciudad fuera mejor. Al jurado no le hizo gracia: me condenaron a muerte." },
      { t: "¿No era mejor suplicar?", r: "No iba a rebajarme ni a traicionar lo que pienso. Prefiero morir siendo coherente que vivir mintiendo." }
    ] },
    { f: "En la cárcel, mi amigo Critón me ofreció escapar. Le dije que no: las leyes de Atenas me formaron, no las iba a destruir huyendo." },
    { f: "Mis últimas palabras: «Critón, le debemos un gallo a Asclepio. No lo olviden» 🐓 Platón lo contó todo en el Fedón." }
  ],
  academia: [
    { f: "Hola, soy Platón. Fui alumno de Sócrates y lo vi morir injustamente. Eso me cambió la vida 💔" },
    { f: "Pensé: si el gobierno de Atenas mató al mejor de los hombres, la política está enferma. Solo la filosofía puede curarla." },
    { yo: [
      { t: "¿Y qué hiciste?", r: "Viajé: Italia, Sicilia… Conocí pitagóricos y aprendí matemáticas. Intenté educar a un tirano en Siracusa y casi termino vendido como esclavo 😬" },
      { t: "¿Te volviste político?", r: "Lo intenté a mi manera: quise educar a los gobernantes de Siracusa. Salió fatal 😅 Así que mejor fundé una escuela." }
    ] },
    { f: "Hacia el 387 a. C. fundé la Academia, en un bosque dedicado al héroe Academo 🌳 Allí se estudiaba geometría, astronomía, dialéctica…" },
    { f: "Y escribí diálogos, como obras de teatro, con mi maestro Sócrates como protagonista 🎭 Así él sigue preguntando a través de los siglos." },
    { yo: [
      { t: "¿Por qué diálogos y no libros normales?", r: "Porque pensar es conversar. Al leer un diálogo, tú también discutes con los personajes 🗣️" },
      { t: "¿Es cierto lo del cartel de la geometría?", r: "¿«Que no entre quien no sepa geometría»? Lo cuentan autores 900 años después de mí. Bonita leyenda, sin pruebas 🕵️" }
    ] },
    { f: "Ah, y más adelante te espera mi alumno estrella: Aristóteles estudió conmigo unos 20 años 😉" }
  ],
  ideas: [
    { f: "Te hago una pregunta rara: ¿has visto alguna vez un círculo perfecto? ⭕" },
    { yo: [
      { t: "¡Claro! La rueda, una moneda…", r: "Míralos con lupa: tienen imperfecciones 🔍 Y sin embargo sabes perfectamente qué es un círculo perfecto." },
      { t: "Mmm… creo que no", r: "¡Exacto! Ninguno dibujado es perfecto. Pero tú sabes qué es un círculo perfecto. ¿De dónde lo sacas? 🤔" }
    ] },
    { f: "Para mí, ese círculo perfecto existe de verdad. Es una Idea: eterna, perfecta, que no cambia ✨" },
    { f: "Hay dos mundos: el sensible, lo que ves y tocas, que cambia sin parar 🌊, y el inteligible, el de las Ideas, que solo alcanzas pensando 💡" },
    { yo: [
      { t: "¿Y cómo conozco las Ideas si nunca las vi?", r: "¡Las recuerdas! Tu alma las contempló antes de nacer. Aprender es recordar: anámnesis 🧠" },
      { t: "¿Las cosas son falsas, entonces?", r: "No del todo: son copias que participan de las Ideas. Una flor bella participa de la Belleza en sí 🌸" }
    ] },
    { f: "En el Menón le hice preguntas a un joven esclavo sin estudios… ¡y resolvió un problema de geometría! Lo sabía sin saber que lo sabía 😮" },
    { f: "Así que no te rindas al investigar. Tu alma sabe más de lo que crees 😉" }
  ],
  caverna: [
    { f: "Cierra los ojos un segundo. Imagina que vives desde niño encadenado en una cueva, mirando una pared 🕯️" },
    { f: "Detrás de ti hay un fuego, y pasan figuras. Solo ves sus sombras en la pared." },
    { yo: [
      { t: "Pensaría que las sombras son lo real", r: "¡Exacto! Los prisioneros discuten sobre sombras y premian a quien adivina cuál sigue 🏆" },
      { t: "Qué aburrido 😴", r: "Para ellos no: no conocen otra cosa. Hasta hacen concursos de sombras 🏆" }
    ] },
    { f: "Ahora alguien te libera y te arrastra afuera. La luz del sol te ciega 😵 Primero ves sombras, luego reflejos en el agua, luego las cosas, las estrellas… y al fin el sol ☀️" },
    { f: "El sol es la Idea del Bien: lo que hace que todo se vea y tenga sentido." },
    { yo: [
      { t: "¿Y volvería a la cueva?", r: "Deberías, para liberar a los demás. Pero ojo: se reirán de ti, y si pudieran, te matarían… como a Sócrates 😔" },
      { t: "Yo me quedo afuera feliz", r: "Tentador 😏 Pero en mi República el que sale debe volver a ayudar. La filosofía no es egoísta." }
    ] },
    { f: "Educar no es meter datos en la cabeza. Es girar el alma hacia la luz 🔄 ¿Te atreves a escapar? Hay un juego esperándote 😉" }
  ],
  alma: [
    { f: "¿Alguna vez una parte de ti quiere algo y otra parte dice «¡no!»? 🤯" },
    { yo: [
      { t: "Todo el tiempo 😩", r: "¡Es porque tu alma tiene tres partes! Razón 🧠, ánimo 🔥 y apetito 🍔." },
      { t: "No, yo soy muy decidido", r: "Hmm, ¿ni siquiera a la 1 a. m. con un video más? 😏 Tu alma tiene tres partes: razón, ánimo y apetito." }
    ] },
    { f: "Imagínalo así: un auriga (la razón) conduce un carro alado con dos caballos 🐎🐴" },
    { f: "Uno es noble y obediente: el ánimo, que se indigna ante la injusticia. El otro es terco y salvaje: el apetito." },
    { f: "Ser justo por dentro es que la razón guíe, el ánimo la ayude y el apetito obedezca ⚖️" },
    { yo: [
      { t: "¿Y qué tiene que ver con la política?", r: "¡Todo! La ciudad es como un alma en grande: gobernantes sabios, guardianes valientes y productores. Y deben gobernar los filósofos 👑" },
      { t: "¿Y si nadie me viera, para qué ser justo?", r: "¡La pregunta del anillo de Giges! 💍 Mi respuesta: porque la injusticia te desordena el alma, aunque nadie lo vea." }
    ] },
    { f: "Por cierto: en mi ciudad ideal las mujeres capaces también serían gobernantes. En mi época, eso sonaba a locura 😉" }
  ],
  liceo: [
    { f: "¡Saludos! Soy Aristóteles, de Estagira 🧑‍🏫 Pasé 20 años en la Academia de Platón." },
    { f: "Admiro a mi maestro… pero no estoy de acuerdo con él en todo 😬" },
    { yo: [
      { t: "¿En qué no estás de acuerdo?", r: "Las Ideas separadas en otro mundo no me convencen. La forma de un caballo está EN el caballo, no en un cielo aparte 🐴" },
      { t: "¿No es irrespetuoso contradecirlo?", r: "Escribí: «siendo ambos amigos, es sagrado preferir la verdad» (Ética a Nicómaco I 6). Respeto a Platón… y a la verdad más 🤝" }
    ] },
    { f: "Después fui maestro de un niño difícil: Alejandro, el que luego sería Alejandro Magno 👑" },
    { f: "En el 335 a. C. fundé mi escuela, el Liceo. Enseñábamos en un paseo cubierto, el perípatos: por eso nos dicen peripatéticos 🚶" },
    { yo: [
      { t: "¿Qué estudiaban?", r: "¡Todo! Lógica, física, animales, el alma, ética, política, poesía… Abrí peces y observé pulpos en la isla de Lesbos 🐙" },
      { t: "¿Por qué estudiar tanto?", r: "Porque todos los seres humanos desean por naturaleza saber. Es la primera línea de mi Metafísica 📚" }
    ] },
    { f: "Vamos: te enseño a mirar el mundo con ojos de investigador 🔎" }
  ],
  causas: [
    { f: "Mira esta bellota 🌰 ¿Es un roble?" },
    { yo: [
      { t: "No, es una semilla", r: "En acto, no. ¡Pero en potencia sí! Puede llegar a ser un roble 🌳" },
      { t: "Sí, más o menos", r: "¡Bien visto! En potencia es un roble, aunque en acto todavía es una bellota 🌳" }
    ] },
    { f: "Con acto y potencia resuelvo el pleito entre Heráclito (todo cambia) y Parménides (nada cambia): cambiar es pasar de la potencia al acto 🔄" },
    { f: "Y cada cosa es materia + forma. Una estatua: el bronce es la materia; la figura, la forma." },
    { yo: [
      { t: "¿Y por qué existe la estatua?", r: "¡Pregunta de investigador! Para conocer algo hay que conocer sus 4 causas: material, formal, eficiente y final." },
      { t: "¿Para qué sirve saber eso?", r: "Para entender de verdad: saber algo es conocer sus causas. ¡Son 4!" }
    ] },
    { f: "Estatua 🗿 → material: bronce · formal: su figura · eficiente: el escultor · final: honrar a un dios." },
    { f: "Y todo el universo se mueve hacia un primer motor que no se mueve: mueve «como lo amado», atrayendo 💫 ¡Ahora juega a cazar causas!" }
  ],
  logica: [
    { f: "¿Te ha pasado que alguien gana una discusión con un argumento tramposo? 😤" },
    { yo: [
      { t: "¡Siempre en las redes!", r: "Por eso inventé la lógica: una herramienta (órganon) para distinguir razonamientos buenos de los tramposos 🧰" },
      { t: "A veces gano yo así 😈", r: "¡Jaja! Con mi lógica podrán descubrirte 🕵️ Es una herramienta (órganon) para razonar bien." }
    ] },
    { f: "Mi invento estrella: el silogismo. Puestas ciertas premisas, la conclusión se sigue necesariamente." },
    { f: "Todo mamífero es animal 🐾. Todo perro es mamífero 🐕. Luego, todo perro es animal ✅" },
    { yo: [
      { t: "¿Y el de «Sócrates es mortal»?", r: "Ese no es mío 😅 Lo inventaron manuales posteriores. Yo usaba letras: «si A se dice de todo B, y B de todo C…»" },
      { t: "¿Y si una premisa es falsa?", r: "El razonamiento puede ser válido igual. Validez es forma; verdad es contenido. ¡No los confundas!" }
    ] },
    { f: "Y la base de todo: algo no puede ser y no ser a la vez en el mismo sentido. Quien niega eso… ¡no puede ni discutir! 🤐" }
  ],
  etica: [
    { f: "Pregunta directa: ¿qué quieres en la vida? 🎯" },
    { yo: [
      { t: "Ser feliz", r: "¡Todos! Pero ¿qué es la felicidad? ¿Placer, fama, dinero? Ninguno basta por sí solo 🤔" },
      { t: "Plata 💸", r: "¿Y para qué la plata? Para otra cosa. Al final todo lo queremos para ser felices (eudaimonía)." }
    ] },
    { f: "Para mí, la felicidad es vivir desplegando lo mejor de lo humano —la razón— con excelencia, a lo largo de toda una vida 🌱" },
    { f: "Una golondrina no hace primavera (en griego decimos primavera, ¡no verano!) 🐦 Un día bueno no te hace feliz." },
    { yo: [
      { t: "¿Y cómo se llega a ser virtuoso?", r: "Con hábitos. Te haces valiente haciendo cosas valientes, como te haces guitarrista tocando guitarra 🎸" },
      { t: "Yo nací así, no puedo cambiar", r: "La naturaleza te da la capacidad, pero el carácter se forma con la práctica. ¡Siempre puedes entrenar! 💪" }
    ] },
    { f: "Y la virtud es un término medio: valentía entre temeridad y cobardía ⚖️ Pero no es una media matemática: depende de la persona y la situación." },
    { f: "Ah, y sin amigos nadie querría vivir, aunque tuviera todo lo demás 🤝 ¿A tus amigos los quieres por utilidad, por placer… o por lo que son?" }
  ],
  polis: [
    { f: "Las abejas viven en grupo 🐝. ¿En qué nos diferenciamos de ellas?" },
    { yo: [
      { t: "Nosotros hablamos", r: "¡Exacto! Las abejas zumban; nosotros tenemos lógos, palabra, para discutir qué es justo e injusto 🗣️" },
      { t: "Ellas trabajan más 😅", r: "Jaja, puede ser. Pero solo nosotros tenemos lógos: palabra para deliberar qué es justo." }
    ] },
    { f: "Por eso el ser humano es un animal político: se realiza en la comunidad. Quien vive sin ciudad es «bestia o dios» 🏛️" },
    { f: "Estudié con mis alumnos 158 constituciones. Un gobierno es bueno si busca el bien común, y malo si gobierna para sí mismo." },
    { yo: [
      { t: "¿Y cuál es el mejor?", r: "Depende de la ciudad, pero valoro mucho la politeía: un régimen mixto con una gran clase media, que es más estable ⚖️" },
      { t: "¿La democracia no es buena?", r: "Uso «democracia» para el gobierno de los pobres para sí mismos, sin bien común. Lo que hoy llamamos democracia se parece más a mi politeía." }
    ] },
    { f: "Y sobre el teatro 🎭: la tragedia te hace sentir compasión y temor… y sales purificado. A eso le llamo catarsis." },
    { f: "Último secreto: la poesía es más filosófica que la historia, porque cuenta lo que podría pasar, lo universal ✨" }
  ]
};

const AVATARES = ["🦉", "🏺", "🏛️", "🎭", "🫒", "🐎", "⚖️", "📜", "🕯️", "☀️", "🌊", "🦁", "🐬", "🍇", "⚔️", "🌿"];
