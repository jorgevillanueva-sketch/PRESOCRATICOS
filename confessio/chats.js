/* ==========================================================================
   CONFESSIO · Chats con los Padres de la Iglesia y Boecio
   { f: "texto" } → mensaje del personaje
   { yo: [ { t: "opción", r: "respuesta" }, ... ] } → el estudiante elige
   Tono juvenil, pero cada idea resume lo que dicen los textos citados en data.js.
   ========================================================================== */
const QUIEN = {
  areopago: { n: "Pablo de Tarso", e: "🧔🏽", linea: "de visita en Atenas" },
  justino: { n: "Justino", e: "🧥" }, tertuliano: { n: "Tertuliano", e: "⚖️" },
  alejandria: { n: "Clemente de Alejandría", e: "📚" }, macrina: { n: "Macrina", e: "🕊️" },
  agustin: { n: "Agustín", e: "🧑🏾" }, corazon: { n: "Agustín", e: "🧑🏾" }, tiempo: { n: "Agustín", e: "🧑🏾" }, mal: { n: "Agustín", e: "🧑🏾" }, sifallor: { n: "Agustín", e: "🧑🏾" },
  dosamores: { n: "Agustín, obispo", e: "🧑🏾‍🦳" }, justicia: { n: "El pirata", e: "🏴‍☠️", linea: "capturado por Alejandro" },
  fortuna: { n: "Boecio", e: "⛓️", linea: "escribiendo desde la cárcel" }, eternidad: { n: "Dama Filosofía", e: "👑", linea: "en línea desde siempre" }
};
const CHATS = {
  areopago: [
    { f: "¡Shalom! Soy Pablo. Acabo de llegar a Atenas y estoy impresionado: hay estatuas de dioses en cada esquina 🏛️" },
    { f: "Estuve hablando en el ágora y unos filósofos epicúreos y estoicos me dijeron «spermológos» 🐦" },
    { yo: [
      { t: "¿Qué es eso? 😂", r: "Literalmente, «picoteador de semillas»: como un pájaro que recoge granos sueltos. O sea, me dijeron charlatán 🙃" },
      { t: "¿Te ofendiste?", r: "Un poco, pero me llevaron al Areópago para que les explicara mejor. ¡Querían escuchar algo nuevo!" }
    ] },
    { f: "Vi un altar que decía ΑΓΝΩΣΤΩ ΘΕΩ: «al dios desconocido». Y pensé: ¡por ahí empiezo! 💡" },
    { yo: [
      { t: "¿Por qué empezar por su altar?", r: "Porque es mejor partir de lo que compartimos. Hasta cité a uno de sus poetas, Arato: «somos de su linaje»." },
      { t: "¿Y te creyeron?", r: "Cuando hablé de la resurrección, unos se rieron y otros dijeron «te oímos otro día» 😅 Pero algunos, como Dionisio y una mujer llamada Dámaris, se quedaron conmigo." }
    ] },
    { f: "La gran pregunta de los próximos siglos será: ¿puede la fe conversar con la filosofía griega? Los siguientes vitrales tienen respuestas muy distintas 🔥" }
  ],
  justino: [
    { f: "Hola, soy Justino. Sí, el del manto de filósofo 🧥 No me lo quito ni para dormir (bueno, casi)." },
    { f: "Probé de todo: un estoico, un aristotélico que me quería cobrar antes de enseñar 💸, un pitagórico que me pidió saber música y geometría primero…" },
    { yo: [
      { t: "¿Y el platónico?", r: "¡Ese me encantó! Pero luego conocí el cristianismo y pensé: esta es la filosofía verdadera, la que buscaba." },
      { t: "¿Entonces dejaste la filosofía?", r: "¡Nunca! Para mí el cristianismo ES filosofía. Por eso sigo con mi manto y abrí una escuela en Roma 🏫" }
    ] },
    { f: "Mi idea favorita: el Lógos, la razón divina, siembra semillas en todos. Sócrates y Heráclito vieron partes de la verdad 🌱" },
    { yo: [
      { t: "¿Sócrates era cristiano? 🤯", r: "Digo que quienes vivieron según la razón participaban del Lógos, aunque los llamaran ateos. Sócrates murió por la verdad, como nosotros." },
      { t: "¿Y lo que dicen otros pueblos?", r: "«Todo lo bien dicho por cualquiera nos pertenece». La verdad no tiene dueño 🤝" }
    ] },
    { f: "Escribí defensas públicas para el emperador. Espero que me lean… aunque el juez de mi juicio podría ser un estoico muy serio 😬" }
  ],
  tertuliano: [
    { f: "Tertuliano, de Cartago. Abogado de la fe y enemigo de los filósofos charlatanes ⚖️" },
    { f: "Te hago una pregunta y quiero una respuesta clara: ¿qué tienen que ver Atenas y Jerusalén? ¿La Academia y la Iglesia? 🤨" },
    { yo: [
      { t: "Mucho, como dice Justino", r: "¡Justino es demasiado amable! De la filosofía salen las herejías: cada filósofo inventa su propia doctrina 😤" },
      { t: "Nada, son mundos distintos", r: "¡Exacto! No necesitamos un cristianismo «estoico» o «platónico». Pero ojo: para defenderlo usaré toda la lógica que sé 😏" }
    ] },
    { f: "Y le escribí al gobernador Escápula: obligar a alguien a adorar algo no es religión. Cada uno tiene derecho a adorar lo que considere 🗽" },
    { yo: [
      { t: "¡Eso suena muy moderno!", r: "Lo escribí hacia el 212. La libertad de conciencia es más antigua de lo que creen 😎" },
      { t: "¿Es verdad que dijiste «creo porque es absurdo»?", r: "¡Fake news! 📰 Nunca escribí eso. Escribí que algo tan extraño nadie lo inventaría, y por eso es creíble. Lee las fuentes antes de citar 😉" }
    ] },
    { f: "Cuanto más nos persiguen, más somos. La sangre es semilla 🌱 Pasa al siguiente vitral, que en Alejandría piensan muy distinto a mí." }
  ],
  alejandria: [
    { f: "¡Bienvenido a Alejandría! Soy Clemente. Aquí hay más libros que en ningún otro lugar del mundo 📚" },
    { f: "Tertuliano desconfía de los griegos. Yo no: creo que la filosofía fue como un pedagogo para ellos 🎒" },
    { yo: [
      { t: "¿Un pedagogo?", r: "El paidagōgós era el esclavo que llevaba al niño a la escuela. La filosofía llevó a los griegos hacia la verdad, como la Ley llevó a los judíos." },
      { t: "¿Entonces todas las culturas sirven?", r: "La verdad es un río que nunca se seca, y muchas corrientes desembocan en él desde lugares distintos 🌊" }
    ] },
    { f: "Mi alumno Orígenes es un genio: dicta tanto que necesita siete taquígrafos turnándose ✍️✍️✍️" },
    { yo: [
      { t: "¿Y qué escribe?", r: "Lee la Biblia buscando tres sentidos: literal, moral y espiritual. Como los platónicos leían a Homero buscando significados ocultos." },
      { t: "¿Le fue bien?", r: "Fue torturado en una persecución y murió poco después. Algunas de sus ideas más atrevidas fueron condenadas siglos más tarde. Pensar tiene riesgos 😔" }
    ] },
    { f: "Ahora viaja a Capadocia: allá vive una mujer a la que su hermano, un gran teólogo, llama «la maestra» 🕊️" }
  ],
  macrina: [
    { f: "Paz contigo. Soy Macrina, la mayor de diez hermanos 🕊️" },
    { f: "Mi hermanito Basilio volvió de estudiar en Atenas convencidísimo de que era el mejor orador del mundo 🙄" },
    { yo: [
      { t: "¿Y qué hiciste?", r: "Le hablé de lo que de verdad importa. Dejó la carrera de orador famoso y se dedicó a la «filosofía»: una vida sencilla buscando la verdad y el bien." },
      { t: "¿Te hizo caso?", r: "Al final sí. Hoy lo llaman Basilio el Grande. Las hermanas mayores sabemos cosas 😌" }
    ] },
    { f: "En nuestra finca de Anisa vivimos en comunidad: mi madre, yo y las que antes eran nuestras esclavas. Todas comemos lo mismo y trabajamos igual 🤝" },
    { yo: [
      { t: "¿Por qué hablas de «filosofía»?", r: "Para nosotros la filosofía es una forma de vivir: pensar, orar, compartir, cuidar a los pobres. No solo discutir." },
      { t: "¿Es verdad que tu otro hermano te llama «maestra»?", r: "Gregorio escribió un diálogo como el Fedón de Platón, donde yo le explico qué es el alma. Me puso en el lugar de Sócrates 😊" }
    ] },
    { f: "Un aviso honesto: no dejé nada escrito por mí misma. Todo lo que sabes de mí lo contó Gregorio. Por eso aquí verás resúmenes, no citas literales 📜" }
  ],
  agustin: [
    { f: "Hola, soy Agustín. Nací en el norte de África en el 354 y te advierto: mi juventud fue un desorden 😅" },
    { f: "Robé peras, fui a fiestas, viví con una novia trece años, tuve un hijo, Adeodato, y estuve nueve años en una religión rara, el maniqueísmo 🌀" },
    { yo: [
      { t: "¿Y cuándo te volviste filósofo?", r: "A los 19 leí el Hortensio de Cicerón y me enamoré de la sabiduría. ¡Un libro me cambió la vida! 📖" },
      { t: "¿Tu mamá qué decía?", r: "Mónica rezaba y lloraba por mí todo el tiempo. Me siguió hasta Italia. Un obispo le dijo: «no puede perderse el hijo de tantas lágrimas» 🥲" }
    ] },
    { f: "Yo rezaba: «Dame castidad y continencia… pero todavía no» 😂 Sí, lo confieso en mi libro." },
    { yo: [
      { t: "¿Y qué pasó al final?", r: "En un jardín de Milán, llorando, oí una voz de niño: «toma y lee, toma y lee». Abrí las cartas de Pablo y todo cambió 🌿" },
      { t: "¿Por qué contar todo eso en un libro?", r: "Porque «confessio» es reconocer la verdad sobre uno mismo. Y porque quizá a ti también te sirva 💙" }
    ] },
    { f: "Después fui obispo de Hipona 35 años y escribí más de cien libros. Pero mi tema siempre fue el mismo: el corazón humano ❤️‍🔥" }
  ],
  corazon: [
    { f: "¿Te ha pasado que consigues algo que querías mucho… y al rato ya quieres otra cosa? 🤔" },
    { yo: [
      { t: "Todo el tiempo 😩", r: "A mí también. Por eso empecé mis Confesiones diciendo: nuestro corazón está inquieto hasta que descanse en algo infinito." },
      { t: "No, yo estoy satisfecho", r: "¡Felicidades! 😄 Pero espera a cumplir otro deseo… Yo descubrí que nada finito nos llena del todo." }
    ] },
    { f: "Buscaba la belleza afuera: en cosas, en personas, en el éxito. Y resulta que estaba dentro de mí 🫀" },
    { f: "«Tú estabas dentro y yo fuera». Esa frase la escribí llorando, te lo juro." },
    { yo: [
      { t: "¿Quién soy yo, entonces?", r: "«Me he convertido en una pregunta para mí mismo». No te preocupes si no lo sabes del todo: eso es ser humano." },
      { t: "¿Cómo se entra «dentro»?", r: "Con silencio, memoria y sinceridad. Escribir un diario, como mis Confesiones, ayuda mucho ✍️" }
    ] },
    { f: "Ese giro hacia dentro inspiró a Descartes, Pascal, Kierkegaard… y a muchos psicólogos. No está mal para un africano del siglo IV 😎" }
  ],
  tiempo: [
    { f: "Pregunta rápida: ¿qué es el tiempo? ⏰ Respóndeme sin mirar Google." },
    { yo: [
      { t: "Pues… lo que mide el reloj", r: "¿Y qué mide el reloj? 🤨 ¿El pasado? Ya no existe. ¿El futuro? Todavía no existe. ¿El presente? Dura un instante…" },
      { t: "Ehh… no sé explicarlo", r: "¡Bienvenido al club! Escribí: «si nadie me lo pregunta, lo sé; si quiero explicarlo, no lo sé» 😂" }
    ] },
    { f: "Mi solución: el tiempo existe en el alma. Hay tres presentes 🧠" },
    { f: "Presente del pasado: la memoria 📸. Presente del presente: la atención 👀. Presente del futuro: la expectativa 🔮" },
    { yo: [
      { t: "¿Por eso la clase de 2 horas se siente eterna?", r: "¡Exacto! El tiempo es una «distensión» del alma: se estira según lo que esperas y lo que atiendes 😴" },
      { t: "¿Y qué hacía Dios antes de crear el tiempo?", r: "Pregunta trampa: no había «antes», porque el tiempo empezó con el mundo. (Alguien bromeaba: «preparaba el infierno para los que preguntan eso». ¡Yo no respondo así!) 😅" }
    ] },
    { f: "Vamos al juego «¿Qué es el tiempo?» y clasifica tus propias experiencias en los tres presentes ⏳" }
  ],
  mal: [
    { f: "Te voy a confesar un crimen 🍐 A los 16 robé peras con mis amigos." },
    { yo: [
      { t: "¿Tenías hambre?", r: "¡Para nada! Teníamos mejores peras en casa. Las botamos a los cerdos 🐖 Lo hicimos por el gusto de lo prohibido." },
      { t: "Bah, no es para tanto", r: "Parece poco, pero me hizo pensar: ¿por qué hacemos el mal sabiendo que está mal? Y otra cosa: solo no lo habría hecho. Fue el grupo." }
    ] },
    { f: "Los maniqueos me decían: el mal es una sustancia, una fuerza oscura. «No eres tú, es el mal en ti» 😈" },
    { f: "Pero con los platónicos entendí otra cosa: todo lo que existe es bueno. El mal no es una cosa, es una AUSENCIA 🕳️" },
    { yo: [
      { t: "¿Una ausencia? 🤔", r: "Como la oscuridad: no es algo, es falta de luz. Como la ceguera: falta de vista. El mal es «privación del bien»." },
      { t: "Entonces, ¿de dónde sale el mal que hacemos?", r: "De la voluntad libre que elige un bien menor en lugar de uno mayor. Por eso no puedo echarle la culpa a nadie más 😔" }
    ] },
    { f: "Ponte a prueba en «¿Cosa o ausencia?»: aprenderás a ver el mal como un hueco 🕳️" }
  ],
  sifallor: [
    { f: "Los escépticos de la Academia me decían: «No puedes estar seguro de nada» 🤷" },
    { yo: [
      { t: "Tienen razón, ¿no?", r: "Es verdad que me engaño en muchas cosas. Pero hay una que no puedo dudar… ¿adivinas cuál?" },
      { t: "Pero eso es imposible de refutar", r: "Mira esto: si me engaño, existo. Porque el que no existe ni siquiera puede engañarse 🧠" }
    ] },
    { f: "«Si fallor, sum». Puede que me equivoque en todo… pero hay alguien que se equivoca: yo." },
    { yo: [
      { t: "¡Eso es lo de Descartes!", r: "Descartes lo dijo 1200 años después: «pienso, luego existo». Un amigo suyo, Arnauld, le recordó que yo ya lo había dicho 😏" },
      { t: "¿Y qué más sabes con certeza?", r: "Que existo, que lo sé y que amo existir y saberlo. Ser, conocer y amar. ¡Tres certezas!" }
    ] },
    { f: "Ordena mi argumento en el juego «Si me engaño, existo». ¡No te equivoques… o bueno, si te equivocas, al menos existes! 😂" }
  ],
  dosamores: [
    { f: "Año 410. Me llega una noticia terrible: Alarico y los visigodos saquearon Roma 😱" },
    { f: "Ochocientos años sin que un enemigo entrara a la ciudad. Y los paganos dicen: «es culpa de los cristianos, que abandonaron a los dioses»." },
    { yo: [
      { t: "¿Y qué respondiste?", r: "Escribí 22 libros durante 13 años: La ciudad de Dios. ¡Mi respuesta más larga! 📚" },
      { t: "¿Tenían razón los paganos?", r: "No. Roma ya había sufrido desgracias cuando adoraba a sus dioses. Ninguna ciudad terrena es eterna." }
    ] },
    { f: "Mi tesis: dos amores hicieron dos ciudades. El amor de sí hasta despreciar a Dios hizo la terrena. El amor de Dios hasta olvidarse de sí hizo la celestial 💞" },
    { yo: [
      { t: "¿Dónde quedan esas ciudades?", r: "¡En ningún mapa! 🗺️ Están mezcladas en todas partes, como el trigo y la cizaña. Dime qué amas y te diré a cuál perteneces." },
      { t: "¿Y qué es la paz?", r: "«La tranquilidad del orden»: que cada cosa esté en su lugar, con justicia. No basta con que no haya guerra ☮️" }
    ] },
    { f: "Ve al juego «Dos amores» y descubre qué ciudad construye cada acción 🏙️" }
  ],
  justicia: [
    { f: "Arrr 🏴‍☠️ Soy un pirata. Me acaba de capturar el mismísimo Alejandro Magno." },
    { f: "Me preguntó, muy indignado: «¿Con qué derecho infestas el mar?» 😤" },
    { yo: [
      { t: "¿Y qué le dijiste?", r: "«Con el mismo con que tú infestas el mundo entero. Pero como yo lo hago con un barquito, me llaman ladrón; y como tú lo haces con una gran flota, te llaman emperador» 😏" },
      { t: "¿No te dio miedo?", r: "Un poco… pero tenía razón, ¿no? La única diferencia era el tamaño ⛵ vs 🚢🚢🚢" }
    ] },
    { f: "Agustín, el obispo, contó mi historia (la sacó de Cicerón). Y sacó una conclusión que les dolió a muchos poderosos:" },
    { f: "«Si se quita la justicia, ¿qué son los reinos sino grandes bandas de ladrones?» ⚖️" },
    { yo: [
      { t: "Entonces, ¿qué hace legítimo a un gobierno?", r: "La justicia, no la fuerza ni el tamaño. El poder tiene que someterse al derecho." },
      { t: "¿Eso aplica hoy?", r: "¡Claro! En un Estado de derecho, ninguna autoridad puede sancionar sin debido proceso. En Colombia lo dice el artículo 29 de la Constitución 📜" }
    ] },
    { f: "Ponte la toga en el juego «¿Reino o banda?» y decide caso por caso 🏴‍☠️⚖️" }
  ],
  fortuna: [
    { f: "Hola. Te escribo desde una celda ⛓️ Soy Boecio." },
    { f: "Hace poco era cónsul, ministro del rey Teodorico, mis dos hijos eran cónsules a la vez… Lo tenía todo 👑" },
    { yo: [
      { t: "¿Qué pasó?", r: "Defendí a un senador acusado y me acusaron a mí de traición. Ahora espero la sentencia de muerte 😔" },
      { t: "¡Qué injusticia!", r: "Eso grité yo, llorando y escribiendo poemas tristes… hasta que alguien entró en mi celda." }
    ] },
    { f: "Una mujer majestuosa, con un vestido que ella misma tejió: la Filosofía en persona 👑 Echó a las musas de la poesía triste y se sentó a mi lado." },
    { f: "Me dijo: «¿De qué te quejas? La Fortuna es una rueda. Hace girar a todos: lo de abajo arriba, lo de arriba abajo» 🎡" },
    { yo: [
      { t: "Entonces, ¿no hay nada seguro?", r: "Lo que la Fortuna da, la Fortuna lo quita: dinero, fama, poder. Pero hay bienes que nadie te puede quitar: la virtud, la sabiduría, el amor." },
      { t: "¿Y cómo se aguanta algo así?", r: "Ella me enseñó: «nada es desdichado sino cuando lo crees así». Y añadió: este lugar que tú llamas destierro es patria para quienes viven en él." }
    ] },
    { f: "Gira la rueda en el juego y aprende a distinguir lo que la Fortuna te puede quitar 🎡" }
  ],
  eternidad: [
    { f: "Soy la Filosofía. Visité a Boecio en su celda y hoy te visito a ti 👑" },
    { f: "Boecio me preguntó algo que también te preguntarás: «Si Dios ya sabe lo que voy a hacer, ¿soy libre?» 🤯" },
    { yo: [
      { t: "Pues no, si ya está decidido…", r: "Espera. Saber no es obligar. Si me ves caminar, tu mirada no me obliga a caminar, ¿verdad?" },
      { t: "Sí, Dios sabe pero no obliga", r: "¡Bien! Y además Dios no ve el futuro «antes»: lo ve desde la eternidad, que es un presente total ♾️" }
    ] },
    { f: "La eternidad no es un tiempo muy, muy largo. Es tener toda la vida a la vez, completa y perfecta, sin antes ni después ✨" },
    { yo: [
      { t: "¿Y qué es una persona?", r: "Boecio la definió: «sustancia individual de naturaleza racional». Alguien único que piensa. No una máscara: un alguien 🎭➡️🧑" },
      { t: "¿Por qué importa eso?", r: "Porque si cada persona es única y racional, tiene una dignidad que nadie puede borrar. Esa idea viajará hasta los derechos humanos 🌍" }
    ] },
    { f: "Has llegado al ábside de la catedral. Si completaste todo, tu rosetón está encendido 🌹 ¡Hora del Examen del códice!" }
  ]
};
const AVATARES = ["🕯️", "📖", "🌹", "🕊️", "⚖️", "🎡", "⏳", "🏛️", "📜", "🧠", "❤️‍🔥", "🌱", "🔔", "🗝️", "🍐", "🏴‍☠️"];
