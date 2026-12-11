/* ==========================================================================
   ABYA YALA · Conversaciones en la minga (chats)
   { f: "texto" } → mensaje del personaje
   { yo: [ { t: "opción", r: "respuesta" }, ... ] } → el estudiante elige
   Tono juvenil y cercano; cada idea resume lo que dicen los textos citados
   en data.js. Lo que «dicen» los personajes es una recreación didáctica.
   ========================================================================== */
const QUIEN = {
  guaman: { n: "Felipe Guamán Poma de Ayala", e: "📜", linea: "Camino de Lima, con su manuscrito" },
  sorjuana: { n: "Sor Juana Inés de la Cruz", e: "🪶", linea: "Convento de San Jerónimo, Ciudad de México" },
  rodriguez: { n: "Simón Rodríguez", e: "💡", linea: "Una escuela de oficios en Chuquisaca" },
  marti: { n: "José Martí", e: "⭐", linea: "Nueva York, redacción de un periódico" },
  mariategui: { n: "José Carlos Mariátegui", e: "🔥", linea: "Lima, redacción de Amauta" },
  salazar: { n: "Augusto Salazar Bondy", e: "❓", linea: "Lima, Universidad de San Marcos" },
  freire: { n: "Paulo Freire", e: "✏️", linea: "Santiago de Chile, en el exilio" },
  gutierrez: { n: "Gustavo Gutiérrez", e: "✝️", linea: "Parroquia del Rímac, Lima" },
  dussel: { n: "Enrique Dussel", e: "🌎", linea: "Ciudad de México, UNAM" },
  quijano: { n: "Aníbal Quijano", e: "🧭", linea: "Lima, entre mapas y estadísticas" },
  lugones: { n: "María Lugones", e: "🧶", linea: "Nueva York, en un taller con mujeres latinas" },
  buenvivir: { n: "Una abuela kichwa de Otavalo", e: "🌱", linea: "Imbabura, Ecuador, junto a la chacra" },
  zuleta: { n: "Estanislao Zuleta", e: "🧗", linea: "Cali, Universidad del Valle, 1980" },
  falsborda: { n: "Orlando Fals Borda", e: "🛶", linea: "A orillas del río, en la depresión momposina" }
};

const CHATS = {
  guaman: [
    { f: "Allillanchu, ¿cómo estás? Soy Felipe Guamán Poma. Llevo años escribiendo una carta al rey de España. Ya va por… unas mil doscientas páginas 📜" },
    { yo: [
      { t: "¿¡Mil doscientas!?", r: "Es que hay mucho que contar. Los corregidores, los encomenderos y hasta algunos curas abusan de los pobres indios. Alguien tiene que decírselo al rey ✍️" },
      { t: "¿Por qué una carta?", r: "Porque soy testigo. He visto con mis ojos cómo se roba y se maltrata. Y el rey está lejísimos: si nadie le cuenta, nunca sabrá 👀" }
    ] },
    { f: "También hice casi cuatrocientos dibujos. Un dibujo convence a quien no lee castellano, y al que lee le entra por los ojos 🖋️" },
    { yo: [
      { t: "Como un meme de denuncia", r: "¡Algo así! Imágenes que cuentan una injusticia en un segundo. El mundo está al revés, y hay que mostrarlo 🙃" },
      { t: "¿Qué propones?", r: "Un buen gobierno: que los pueblos andinos se gobiernen con sus propias autoridades y que los abusadores sean castigados ⚖️" }
    ] },
    { f: "Mi carta nunca llegó al rey. Se encontró en Copenhague en 1908. Pero tú ya la estás leyendo: la palabra viaja más lejos que el que la escribe 🌎" }
  ],
  sorjuana: [
    { f: "Saludos desde mi celda… que más parece biblioteca. Soy Juana Inés. Una pregunta: ¿alguna vez te dijeron que algo no era para ti? 🪶" },
    { yo: [
      { t: "Sí, varias veces", r: "A mí me dijeron que la universidad no era para mujeres. De niña quise vestirme de hombre para entrar. Al final entré al convento: aquí al menos tengo libros 📚" },
      { t: "No, nunca", r: "¡Qué bien! A mí me lo dijeron muchas veces. Hasta un obispo me escribió con nombre de monja, «sor Filotea», para aconsejarme que dejara las letras 🙄" }
    ] },
    { f: "Una vez me prohibieron leer. ¿Y sabes qué hice? Seguí estudiando en todo: en los trompos de las niñas, en la cocina, en cómo un huevo se une en la manteca y se despedaza en el almíbar 🍳" },
    { yo: [
      { t: "Ciencia en la cocina 🧪", r: "¡Exacto! Por eso digo: si Aristóteles hubiera guisado, mucho más hubiera escrito. Se puede filosofar en cualquier parte 😏" },
      { t: "¿Y le respondiste al obispo?", r: "Con una carta larguísima: la Respuesta a sor Filotea. Defendí el derecho de las mujeres a estudiar con argumentos, con la Biblia y con mucha ironía ✒️" }
    ] },
    { f: "Hoy hay más mujeres que hombres en muchas universidades de América Latina. Algo de esa victoria se escribió en esta celda. No dejes que nadie te diga qué no es para ti 💜" }
  ],
  rodriguez: [
    { f: "¡Hola, joven! Simón Rodríguez, maestro. Mi alumno más famoso fue un niño llamado Simón Bolívar. Pero hoy el alumno eres tú 💡" },
    { yo: [
      { t: "¿Cómo era Bolívar de niño?", r: "Inquieto, preguntón, difícil. Lo mejor que le enseñé fue a pensar por su cuenta. Años después lo acompañé en Roma cuando juró liberar a América 🏛️" },
      { t: "¿Qué enseñas?", r: "Letras y oficios: carpintería, albañilería, herrería. Una república necesita ciudadanos que piensen y sepan trabajar 🔨" }
    ] },
    { f: "Muchos quieren copiar las leyes de Francia, Inglaterra o Estados Unidos. ¡Error! La América española es original. Originales deben ser sus instituciones 🌱" },
    { yo: [
      { t: "¿Y si lo de afuera funciona?", r: "Funciona allá, con su historia y su gente. Aquí hay indígenas, negros, mestizos, pobres que nadie educa. O inventamos o erramos 🎯" },
      { t: "¿Qué inventarías?", r: "Escuelas para todos, sin distinción de color ni de fortuna. Sin educación popular no hay república: hay súbditos con otro nombre 🏫" }
    ] },
    { f: "Las élites se escandalizaron y mis escuelas fracasaron. Pero la idea sigue viva. Inventa algo hoy, aunque sea una forma nueva de estudiar ✨" }
  ],
  marti: [
    { f: "¡Saludos, joven de nuestra América! Soy José Martí, cubano, escribiendo desde Nueva York. ¿Conoces bien tu país? ⭐" },
    { yo: [
      { t: "Más o menos", r: "Como casi todos. Sabemos más de Europa o de Estados Unidos que de nuestros pueblos indígenas o campesinos. ¡Así no se puede gobernar bien! 🗺️" },
      { t: "Sí, bastante", r: "¡Bien! Entonces ya sabes que el buen gobernante no es el que sabe cómo se gobierna en Alemania, sino el que conoce los elementos de su propio país 📚" }
    ] },
    { f: "Sarmiento dijo que nuestra lucha era entre civilización y barbarie. Yo digo que no: la batalla es entre la falsa erudición y la naturaleza 🌿" },
    { yo: [
      { t: "¿Qué es la falsa erudición?", r: "El letrado que repite libros extranjeros y desprecia al indio, al negro y al campesino. Sabe muchas citas y no conoce a su gente 🎩" },
      { t: "¿Y qué propones?", r: "Que la universidad europea ceda ante la universidad americana. Enseñar nuestra historia, de los incas acá. Y unirnos frente a vecinos poderosos 🤝" }
    ] },
    { f: "Recuerda: trincheras de ideas valen más que trincheras de piedra. Tu mejor defensa es pensar con cabeza propia 🧠" }
  ],
  mariategui: [
    { f: "Hola, soy José Carlos Mariátegui. Te escribo desde la redacción de Amauta, en Lima. Escribo desde mi silla de ruedas, pero mis ideas viajan por todo el continente 🔥" },
    { yo: [
      { t: "¿Qué es Amauta?", r: "Mi revista. «Amauta» significa sabio o maestro en quechua. Publicamos arte de vanguardia, política, poesía y debates sobre el Perú 📰" },
      { t: "¿Por qué silla de ruedas?", r: "Una enfermedad me quitó una pierna. Pero el pensamiento no necesita piernas para caminar lejos 💪" }
    ] },
    { f: "Muchos dicen que el «problema del indio» se arregla con educación o mezclando razas. Están equivocados: es un problema de la tierra 🌾" },
    { yo: [
      { t: "¿De la tierra?", r: "Sí. Unos pocos latifundistas tienen casi toda la tierra desde la Colonia, y los indígenas trabajan para ellos. Sin tierra no hay libertad 🏞️" },
      { t: "¿Y la solución?", r: "Aprender de nuestras propias tradiciones, como el ayllu, la comunidad andina que trabaja la tierra en común. No queremos calco ni copia: queremos creación heroica 🎨" }
    ] },
    { f: "Pensé con Marx, pero desde los Andes. Esa es la lección: usa las herramientas de afuera, pero crea algo tuyo con ellas ✊" }
  ],
  salazar: [
    { f: "Hola. Augusto Salazar Bondy, profesor de filosofía en Lima. Te traigo una pregunta incómoda: ¿existe una filosofía de nuestra América? ❓" },
    { yo: [
      { t: "¡Claro que sí!", r: "Eso piensa mi colega mexicano Leopoldo Zea. Pero yo sospecho que mucha de nuestra filosofía ha sido imitación de modas europeas 🤔" },
      { t: "No lo sé", r: "Buena actitud. Revisemos juntos: ¿en tus clases de filosofía has leído más autores europeos o latinoamericanos? 📚" }
    ] },
    { f: "No es falta de talento. Es que una cultura dominada tiende a pensar con ideas prestadas. Los conquistadores importaron con ellos las armas intelectuales de la dominación ⚔️" },
    { yo: [
      { t: "Entonces, ¿no hay esperanza?", r: "¡Sí la hay! Nuestra filosofía será auténtica cuando piense críticamente nuestra situación y ayude a superar la dominación 🌅" },
      { t: "¿Y qué pasó con el debate?", r: "Zea me respondió con otro libro, y la discusión abrió el camino a la filosofía de la liberación. Las buenas preguntas producen movimientos 🌊" }
    ] },
    { f: "Hazte tú la pregunta: ¿qué problema de Colombia merece una filosofía propia? Ahí empieza el pensamiento auténtico 💭" }
  ],
  freire: [
    { f: "Olá! Soy Paulo Freire, educador brasileño, exiliado en Chile. ¿Cómo son tus clases? ✏️" },
    { yo: [
      { t: "El profe habla y copiamos", r: "Eso lo llamo educación bancaria: el profe deposita datos en tu cabeza como en una cuenta, y tú los guardas hasta el examen 🏦" },
      { t: "Hablamos y preguntamos", r: "¡Qué buena noticia! Eso se parece a la educación problematizadora: se aprende dialogando sobre la propia realidad 💬" }
    ] },
    { f: "En Angicos, Brasil, enseñamos a leer a unos trescientos trabajadores en pocas semanas. No empezamos con «mi mamá me mima», sino con palabras de su vida: ladrillo, tierra, salario 🧱" },
    { yo: [
      { t: "¿Por qué esas palabras?", r: "Porque al leer «salario» también empiezan a preguntarse por qué ganan tan poco. Leer la palabra es leer el mundo 🌍" },
      { t: "¿Y por qué te exiliaron?", r: "Porque un pueblo que lee su realidad empieza a querer cambiarla. A los militares que dieron el golpe de 1964 eso les dio miedo 🚫" }
    ] },
    { f: "Ninguém educa ninguém: nadie educa a nadie, nadie se educa solo. Nos educamos juntos, mediados por el mundo. Tú también enseñas a tu profe 🤝" }
  ],
  gutierrez: [
    { f: "Paz y bien. Soy Gustavo Gutiérrez, sacerdote en un barrio popular de Lima. Mi gran pregunta es: ¿cómo decirle al pobre que Dios lo ama? ✝️" },
    { yo: [
      { t: "¿Por qué es difícil?", r: "Porque el pobre vive en una realidad que parece decirle lo contrario: hambre, enfermedad, desprecio. Hablar de amor sin hacer nada sería una burla 🍞" },
      { t: "¿Eres filósofo o teólogo?", r: "Teólogo. Pero la teología, para mí, es una reflexión crítica sobre lo que hacemos por los demás, a la luz de la fe. Primero el compromiso, después el libro 📖" }
    ] },
    { f: "Muchos creen que la pobreza es voluntad de Dios o mala suerte. Yo digo que la pobreza no es un destino, ni una maldición, ni una fatalidad: es una injusticia ⚖️" },
    { yo: [
      { t: "¿Qué cambia si es injusticia?", r: "¡Todo! Si es una injusticia, tiene causas, y lo que tiene causas se puede transformar. Ya no basta la limosna: hay que cambiar las estructuras 🔧" },
      { t: "¿Qué es la opción por los pobres?", r: "Poner a los pobres en el centro del compromiso cristiano, como hizo Jesús. Los obispos la asumieron en Medellín, Colombia, en 1968 🇨🇴" }
    ] },
    { f: "Viví 96 años y vi cómo esa idea llegó a toda la Iglesia. Mira a tu alrededor: ¿quiénes son los invisibles de tu barrio? 👣" }
  ],
  dussel: [
    { f: "¡Hola! Enrique Dussel. Argentino. En 1973 pusieron una bomba en mi casa y en 1975 tuve que exiliarme en México. Te propongo un ejercicio: ¿quién descubrió América? 🌎" },
    { yo: [
      { t: "Cristóbal Colón", r: "Eso cuentan los libros escritos desde Europa. Pero aquí vivían millones de personas que no necesitaban ser descubiertas. Fue un encubrimiento del otro 🙈" },
      { t: "Nadie, ya estaba aquí", r: "¡Exacto! Para los pueblos que vivían aquí, 1492 no fue un descubrimiento sino una invasión. Todo depende de dónde te pares 📍" }
    ] },
    { f: "Descartes dijo «pienso, luego existo» en 1637. Pero antes, desde 1492, Europa ya había dicho «yo conquisto». La modernidad nació con la conquista de América ⚔️" },
    { yo: [
      { t: "¿Y qué hacemos con eso?", r: "Pensar desde las víctimas: el indígena, el esclavizado, la mujer, el pobre, el migrante. Desde el rostro del Otro que el sistema excluye 👤" },
      { t: "¿Rechazamos a Europa?", r: "No. Propongo la transmodernidad: un diálogo entre todas las culturas, donde Europa sea una voz más, no la única 🗣️" }
    ] },
    { f: "Viví dos años como carpintero en Nazaret, con pescadores árabes. Allí aprendí que la historia se ve distinta desde abajo. Mírala tú también desde abajo 🔨" }
  ],
  quijano: [
    { f: "Hola. Aníbal Quijano, sociólogo peruano. Te pregunto: ¿la Colonia terminó? 🧭" },
    { yo: [
      { t: "Sí, con la independencia", r: "El colonialismo político terminó. Pero algo sobrevivió: la colonialidad, un patrón de poder que sigue organizando nuestra vida 🕸️" },
      { t: "Creo que no del todo", r: "¡Buen olfato! A eso lo llamo colonialidad del poder: la dominación colonial cambió de forma, pero no desapareció 🕸️" }
    ] },
    { f: "Con la conquista se inventó una clasificación de la población mundial según la idea de raza. Esa clasificación decidió quién mandaba y quién trabajaba gratis 📊" },
    { yo: [
      { t: "¿Y hoy?", r: "Mira los avisos que piden «buena presencia», los acentos que se consideran «elegantes» o las caras de las telenovelas. Ahí sigue 📺" },
      { t: "¿Y el saber?", r: "También se colonizó: el saber europeo se volvió el único «universal», y el de los pueblos indígenas y afros, «superstición». Es el eurocentrismo 📚" }
    ] },
    { f: "Decolonizar no es volver al pasado: es desmontar esas jerarquías para que todos los saberes y todas las personas valgan lo mismo 🌱" }
  ],
  lugones: [
    { f: "Hola, querida persona. Soy María Lugones, filósofa argentina. Trabajo en talleres con mujeres latinas, negras e indígenas. ¿Te puedo hacer una pregunta? 🧶" },
    { yo: [
      { t: "Claro", r: "¿Crees que todas las mujeres viven la misma opresión? 🤔" },
      { t: "Mejor cuéntame tú", r: "Te cuento: durante mucho tiempo, el feminismo habló de «la mujer» como si todas fueran blancas y burguesas. Y muchas quedaron por fuera 👥" }
    ] },
    { f: "La colonia creó un sistema de género con dos lados. En el lado visible, la mujer blanca era vista como frágil y pura. En el lado oculto, la mujer indígena y la negra eran tratadas como fuerza de trabajo, sin esa protección 🌗" },
    { yo: [
      { t: "Raza y género juntos", r: "¡Eso! No son categorías separadas: son hilos del mismo tejido. Si sacas uno, el dibujo no se entiende 🧵" },
      { t: "¿Qué propones?", r: "Un feminismo decolonial: escuchar a las mujeres de los pueblos colonizados, aprender de sus formas de resistir y tejer comunidad 🤲" }
    ] },
    { f: "Mi texto más conocido se publicó en Bogotá, en la revista Tabula Rasa. Colombia también teje estas ideas. Ahora sigue tú el hilo 🪡" }
  ],
  buenvivir: [
    { f: "Alli puncha, buenos días, wawa. Te escribo desde mi chacra, junto al lago. Dime una cosa: ¿qué necesitas para vivir bien? 🌱" },
    { yo: [
      { t: "Plata y un buen celular", r: "Jajay. La plata ayuda, wawa. Pero si tienes mucha plata y el río está muerto, el aire sucio y estás solo… ¿vives bien? 🤔" },
      { t: "Familia, comida y paz", r: "Eso, wawa. Para nosotros, el sumak kawsay es vivir en plenitud: en armonía con la comunidad y con la Pacha Mama 🌽" }
    ] },
    { f: "En 2008, el Ecuador escribió en su Constitución que la naturaleza, la Pacha Mama, tiene derechos. Fue el primer país del mundo en hacerlo 📜" },
    { yo: [
      { t: "¿Un río con derechos?", r: "Sí. En tu país, Colombia, la Corte Constitucional declaró al río Atrato sujeto de derechos en 2016. Y la Corte Suprema hizo lo mismo con la Amazonía en 2018 🌊" },
      { t: "¿No es exagerado?", r: "Para la ciudad, quizás. Para nosotros, la montaña y el río son familia, no mercancía. Si los matas, te matas tú 🏔️" }
    ] },
    { f: "Vivir bien no es vivir mejor que el otro, acumulando sin fin. Es vivir bien con el otro y con la tierra. Cuida tu quebrada, wawa 💧" }
  ],
  zuleta: [
    { f: "Hola. Estanislao Zuleta. Dejé el colegio a los 16 porque no me dejaba estudiar… y hoy me dan un doctorado honoris causa. La vida es irónica 🧗" },
    { yo: [
      { t: "¿No te dejaba estudiar?", r: "Me obligaba a memorizar en vez de pensar. Así que me fui a leer por mi cuenta a Marx, Freud, Nietzsche, Dostoievski. El que quiere aprender, encuentra cómo 📚" },
      { t: "¿Qué vas a decir hoy?", r: "Un elogio de la dificultad. Te adelanto: vamos a hablar de lo que soñamos cuando soñamos con ser felices 💭" }
    ] },
    { f: "Imaginamos la felicidad como un paraíso sin esfuerzo, un amor donde el otro siempre nos da la razón, una sociedad sin conflictos. ¡Qué pobreza de imaginación! 🏝️" },
    { yo: [
      { t: "Pero eso suena bien", r: "Suena bien, pero es una trampa. Una relación donde el otro nunca nos contradice no nos hace crecer. Lo valioso es complejo, inquietante, perdible 💎" },
      { t: "¿Y en la sociedad?", r: "Una democracia de verdad no elimina el conflicto: lo acepta sin convertir al otro en enemigo. En Colombia nos ha costado mucho aprenderlo 🕊️" }
    ] },
    { f: "La dificultad de nuestra liberación procede de nuestro amor a las cadenas. Atrévete con lo difícil: un libro que te exija, una amistad que te discuta 💪" }
  ],
  falsborda: [
    { f: "¡Ajá, qué más pues! Orlando Fals Borda, barranquillero, sociólogo. Estoy aquí con los pescadores del río. ¿Has investigado alguna vez sobre tu comunidad? 🛶" },
    { yo: [
      { t: "Sí, para una tarea", r: "¿Y tu comunidad participó o solo la observaste? La ciencia tradicional estudia a la gente como si fuera un objeto. Yo propongo otra cosa 🔬" },
      { t: "Nunca", r: "Pues empieza. Pero no como un turista con libreta: como uno más, que aprende y enseña a la vez 📓" }
    ] },
    { f: "Se llama investigación-acción participativa: la comunidad decide qué investigar, investiga con nosotros y usa lo que aprende para transformar su realidad 🤝" },
    { yo: [
      { t: "¿La gente sabe investigar?", r: "¡Claro! El pescador sabe del río lo que ningún libro sabe. Juntamos su saber con el académico y sale algo mejor que los dos por separado 🐟" },
      { t: "¿Y para qué sirve?", r: "Para defender la tierra, organizar cooperativas, recuperar la memoria. El conocimiento que no transforma nada se queda en el estante 📚" }
    ] },
    { f: "Los pescadores me enseñaron una palabra: sentipensante. El que combina la razón y el amor, el cuerpo y el corazón. Así quiero que investigues: sentipensando 💛" }
  ]
};

const AVATARES = ["🌎", "📜", "🪶", "💡", "⭐", "🔥", "❓", "✏️", "✝️", "🧭", "🧶", "🌱", "🧗", "🛶", "🌽", "🦙"];
