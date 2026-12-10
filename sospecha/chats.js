/* ==========================================================================
   SOSPECHA · Interrogatorios (chats) con los sospechosos
   { f: "texto" } → mensaje del personaje
   { yo: [ { t: "opción", r: "respuesta" }, ... ] } → el estudiante elige
   Tono juvenil; cada idea resume lo que dicen los textos citados en data.js.
   ========================================================================== */
const QUIEN = {
  schopenhauer: { n: "Arthur Schopenhauer", e: "🌊", linea: "Fráncfort, paseando con su poodle" },
  pendulo: { n: "Arthur Schopenhauer", e: "🎻", linea: "escuchando a Rossini" },
  kierkegaard: { n: "Søren Kierkegaard", e: "🔀", linea: "caminando por Copenhague" },
  angustia: { n: "Søren Kierkegaard", e: "⛰️", linea: "al borde del abismo" },
  feuerbach: { n: "Ludwig Feuerbach", e: "🪞", linea: "frente a un espejo" },
  alienacion: { n: "Karl Marx", e: "⚙️", linea: "París, 1844, entre cuadernos" },
  historia: { n: "Karl Marx", e: "📕", linea: "en la sala de lectura del Museo Británico" },
  tristan: { n: "Flora Tristán", e: "✊", linea: "de gira por las fábricas de Francia" },
  tragedia: { n: "Friedrich Nietzsche", e: "🍇", linea: "Basilea, profesor de filología" },
  muerte: { n: "Friedrich Nietzsche", e: "🏮", linea: "con una linterna en pleno día" },
  genealogia: { n: "Friedrich Nietzsche", e: "🔬", linea: "excavando el origen de los valores" },
  zaratustra: { n: "Zaratustra", e: "🌟", linea: "bajando de la montaña" },
  inconsciente: { n: "Sigmund Freud", e: "🛋️", linea: "Viena, Berggasse 19" },
  aparato: { n: "Sigmund Freud", e: "🧊", linea: "dibujando un iceberg" },
  malestar: { n: "Sigmund Freud", e: "🌆", linea: "Londres, 1939" }
};

const CHATS = {
  schopenhauer: [
    { f: "Expediente abierto. Sospechoso n.º 1: yo, Arthur Schopenhauer. Mi delito: decir que el mundo no es racional 🌊" },
    { yo: [
      { t: "¿Cómo así?", r: "Primera frase de mi libro: «El mundo es mi representación». Lo que ves lo construye tu mente, como decía Kant. Pero detrás hay algo más oscuro… 🌑" },
      { t: "¿Qué hay detrás?", r: "La voluntad: un impulso ciego, sin meta, que empuja todo. La gravedad, el hambre, el amor, la ambición. ¡Todo quiere, quiere y quiere! 🔥" }
    ] },
    { f: "Ustedes creen que primero piensan y luego desean. Es al revés: primero desean y luego la razón busca excusas 😏" },
    { yo: [
      { t: "Eso me pasa con las compras", r: "¡Exacto! Quieres las zapatillas… y después te convences de que «las necesitas». La razón es la abogada del deseo ⚖️" },
      { t: "¿Y Hegel qué decía?", r: "Que la historia es razón. ¡Ja! Puse mis clases a la misma hora que las suyas en Berlín para demostrarlo… y casi nadie vino. Bueno, la voluntad de los estudiantes eligió a Hegel 😅" }
    ] },
    { f: "Te dejo una pista: lee también las Upanishads de la India. Allí encontré ideas parecidas a las mías. La filosofía no es solo europea 🕉️" }
  ],
  pendulo: [
    { f: "Pregunta de interrogatorio: ¿qué deseabas mucho el año pasado y ya no te importa? 🤔" },
    { yo: [
      { t: "Un celular nuevo", r: "Y cuando lo tuviste, a las semanas ya era normal. Así funciona: deseo = sufrimiento; satisfacción = aburrimiento. Y vuelta a empezar 🔁" },
      { t: "No sé, muchas cosas", r: "Justamente. La vida oscila como un péndulo entre el dolor y el aburrimiento. Por eso me llaman el filósofo del pesimismo 🕰️" }
    ] },
    { f: "Pero hay salidas. Tres, para ser exacto 🗝️" },
    { yo: [
      { t: "¿Cuáles?", r: "Uno: el arte, sobre todo la música, que te libera un rato del deseo. Dos: la compasión, sentir el dolor del otro como propio. Tres: la calma de los santos y ascetas, como en el budismo 🎻🤝🧘" },
      { t: "¿La compasión incluye a los animales?", r: "¡Claro! Quien es cruel con los animales no puede ser buena persona. Mi poodle Atma está de acuerdo 🐩" }
    ] },
    { f: "Reto: escucha una pieza de música que te guste con los ojos cerrados. ¿Sentiste por un momento que el péndulo se detenía? 🎶" }
  ],
  kierkegaard: [
    { f: "Hola, soy Søren. Bueno, a veces me llamo Víctor Eremita, o Johannes de Silentio… Escribo con seudónimos 🎭" },
    { yo: [
      { t: "¿Por qué?", r: "Para que veas formas de vida desde dentro y decidas tú. No quiero que me obedezcas: quiero que pienses. Eso es comunicación indirecta ✉️" },
      { t: "¿No es un poco raro?", r: "Raro es Hegel, que mete toda la existencia en un sistema y se olvida de ti, el individuo concreto que tiene que decidir su vida 😤" }
    ] },
    { f: "Hay tres maneras de vivir. Estética: buscar placer y novedad, huir del aburrimiento. Ética: comprometerse, ser responsable. Religiosa: una relación personal con Dios 🪜" },
    { yo: [
      { t: "¿Y cómo se pasa de una a otra?", r: "No con un razonamiento: con un salto. Nadie puede saltar por ti. Elegir es elegirte a ti mismo 🦘" },
      { t: "¿Tú en cuál estás?", r: "Ay… Rompí mi compromiso con Regine, a quien amaba. Toda mi obra gira en torno a esa decisión. No es fácil saber dónde está uno 💔" }
    ] },
    { f: "Apunté en mi diario: la vida se comprende hacia atrás, pero se vive hacia adelante. Tú, ¿qué decisión estás viviendo hacia adelante? ➡️" }
  ],
  angustia: [
    { f: "¿Has mirado alguna vez hacia abajo desde un lugar muy alto? ¿Qué sentiste? 🏔️" },
    { yo: [
      { t: "Miedo", r: "Sí… pero también una atracción extraña, ¿verdad? Esa mezcla es la angustia. No es miedo a algo concreto: es el vértigo de la libertad 🌀" },
      { t: "Ganas de saltar, raro", r: "No es raro: es humano. Ante ti se abren posibilidades y todo depende de ti. Eso da vértigo. La angustia es el vértigo de la libertad 🌀" }
    ] },
    { f: "Escribí sobre Abraham, a quien Dios le pidió sacrificar a su hijo. ¿Cómo entender a alguien así? 😰" },
    { yo: [
      { t: "No lo entiendo", r: "¡Yo tampoco! Por eso escribí «temor y temblor». La fe no es cómoda ni lógica: es una paradoja, un riesgo absoluto. Quien la vuelve fácil no sabe de qué habla ⚡" },
      { t: "¿Y la desesperación?", r: "Es la enfermedad mortal: no querer ser uno mismo, o querer serlo a la fuerza. Curarse es aceptar ser quien eres, con un fundamento más hondo que tú 🌱" }
    ] },
    { f: "Ojo con la multitud: en la masa nadie es responsable. Tú eres un individuo. Esa es tu dignidad y tu tarea 👤" }
  ],
  feuerbach: [
    { f: "Te traigo un espejo 🪞 ¿Qué ves?" },
    { yo: [
      { t: "A mí", r: "Bien. Ahora imagina tus mejores cualidades: amor, sabiduría, bondad… elevadas al infinito. ¿Dónde las pone la gente? 👀" },
      { t: "Un espejo, ¿y qué?", r: "Mi tesis: cuando los humanos imaginan a Dios, ven su propia esencia idealizada, pero la ponen fuera, como si fuera de otro 🔮" }
    ] },
    { f: "La conciencia de Dios es la autoconciencia del ser humano. La teología, en el fondo, es antropología 📚" },
    { yo: [
      { t: "¿Y qué tiene de malo?", r: "Que al entregarle todo lo bueno a otro ser, el humano se queda pobre y pequeño. Eso es alienación religiosa. Hay que recuperar lo nuestro y amar al ser humano concreto ❤️" },
      { t: "¿Marx estaba de acuerdo?", r: "Al principio, ¡muchísimo! Luego me criticó: dijo que hay que preguntar qué condiciones sociales hacen que la gente necesite consuelo. Y llamó a la religión «suspiro de la criatura oprimida»… y «opio del pueblo» 😬" }
    ] },
    { f: "Por cierto, el ser humano es lo que come. En alemán suena igual: ist / isst. ¡Un filósofo también tiene hambre! 🥨" }
  ],
  alienacion: [
    { f: "Soy Karl Marx. Tengo una pregunta incómoda: ¿quién se queda con lo que produces? 🤨" },
    { yo: [
      { t: "Yo, supongo", r: "Si trabajas en una fábrica, no. El producto es del dueño. Y cuanto más riqueza produces, más pobre te quedas tú. ¿Raro? Es el trabajo alienado ⚙️" },
      { t: "¿Qué es alienado?", r: "Que se vuelve extraño, ajeno. Lo que haces no es tuyo, la actividad no la eliges, tus compañeros se vuelven competidores… y tú te sientes fuera de ti 🤖" }
    ] },
    { f: "Lo escribí en 1844: el obrero solo se siente él mismo fuera del trabajo, y en el trabajo, fuera de sí 😔" },
    { yo: [
      { t: "Como estudiar solo por la nota", r: "Buena comparación: si solo trabajas por la nota, la tarea se vuelve ajena. ¡Por eso un trabajo creativo, que elijas, es tan distinto! 🎨" },
      { t: "¿Y cómo se arregla?", r: "Para mí, cambiando las relaciones de propiedad, para que el trabajo vuelva a ser expresión humana. Pero eso ya es otro expediente 📕" }
    ] },
    { f: "¿Recuerdas al esclavo de Hegel, que se formaba trabajando? Yo me pregunté: ¿y si el trabajo, en vez de liberar, encadena? Esa fue mi sospecha 🔗" }
  ],
  historia: [
    { f: "Hegel decía que la filosofía llega al atardecer, como la lechuza. Yo digo: ¡basta de contemplar! 🦉❌" },
    { yo: [
      { t: "¿Entonces qué?", r: "Los filósofos solo han interpretado el mundo; de lo que se trata es de transformarlo. Tesis 11 💥" },
      { t: "¿Y cómo funciona la historia para ti?", r: "No son las ideas las que la mueven, sino cómo producimos la vida: herramientas, trabajo, propiedad. Tu ser social determina tu conciencia 🏭" }
    ] },
    { f: "Con mi amigo Engels escribimos en 1848: la historia de toda sociedad es la historia de luchas de clases. Amos y esclavos, señores y siervos, burgueses y proletarios ⚔️" },
    { yo: [
      { t: "¿Qué es ideología?", r: "Las ideas que hacen parecer natural lo que beneficia a unos pocos. Como «siempre ha sido así» o «el que es pobre es porque quiere». ¡Sospecha de esas frases! 🔍" },
      { t: "Pero hubo dictaduras marxistas", r: "Es cierto, y es justo criticarlas: hubo regímenes que se dijeron marxistas y oprimieron a millones. Léeme con espíritu crítico: quédate con la pregunta por la explotación y examina mis errores 🧐" }
    ] },
    { f: "Pregunta para el cuaderno: ¿qué cosa de tu sociedad parece «natural» pero quizá fue construida por alguien con intereses? 📝" }
  ],
  tristan: [
    { f: "Bonjour, soy Flora Tristán. Mi padre era de Arequipa, en Perú. ¡Tengo un pie en cada continente! 🌎" },
    { yo: [
      { t: "¿Qué hiciste en Perú?", r: "Fui a reclamar la herencia de mi familia. No me dieron nada… pero escribí un libro: Peregrinaciones de una paria. Conté la vida de Lima, la esclavitud y la fuerza de sus mujeres 📖" },
      { t: "¿Por qué «paria»?", r: "Porque era mujer, pobre y separada de un marido violento, en un país donde el divorcio estaba prohibido. Él incluso me disparó. Sobreviví y seguí luchando 💪" }
    ] },
    { f: "En 1843 propuse algo que nadie había propuesto así: una Unión Obrera de todos los trabajadores, de todos los oficios y países 🤝" },
    { yo: [
      { t: "¿Antes que Marx?", r: "¡Cinco años antes del Manifiesto! Y añadí algo que muchos olvidaban: sin la liberación de las mujeres, no habrá liberación obrera ♀️✊" },
      { t: "¿Por qué las mujeres?", r: "Porque hasta el hombre más oprimido puede oprimir a otra persona: su mujer. Ella es la proletaria del proletario. Y sin educación para las mujeres, no hay futuro para nadie 📚" }
    ] },
    { f: "Recorrí Francia hablando en las fábricas hasta agotarme. Mi nieto fue el pintor Paul Gauguin. ¿Qué causa recorrerías tú hasta el cansancio? 🔥" }
  ],
  tragedia: [
    { f: "Guten Tag. Soy Friedrich Nietzsche, profesor de filología en Basilea a los 24 años. Hoy te hablo de dos dioses griegos 🏛️" },
    { yo: [
      { t: "¿Cuáles?", r: "Apolo: forma, medida, claridad, el sueño de las bellas imágenes ☀️. Y Dioniso: embriaguez, música, desborde, la unión con la vida 🍇" },
      { t: "¿Y para qué sirven?", r: "La tragedia griega nació de la unión de ambos. Una vida solo apolínea es rígida; solo dionisíaca, caótica. ¡Se necesitan los dos! ⚖️" }
    ] },
    { f: "¿Y sabes quién mató a la tragedia? Sócrates. Quiso explicarlo todo con razones y conceptos 😤" },
    { yo: [
      { t: "¡Pero Sócrates era genial!", r: "Lo era, y por eso fue tan poderoso. Pero su optimismo racional, «el que sabe es feliz», nos hizo olvidar el lado oscuro y musical de la vida 🎵" },
      { t: "¿Te gusta la música?", r: "¡Sin música, la vida sería un error! Hasta compuse piezas… aunque un famoso director me dijo que eran horribles 😅" }
    ] },
    { f: "Para mí, la vida solo se justifica como obra de arte. Pregunta: ¿qué harías de tu vida si fuera una obra que tú creas? 🎨" }
  ],
  muerte: [
    { f: "Te cuento una escena. Un loco enciende una linterna en pleno día y corre al mercado gritando: «¡Busco a Dios!» 🏮" },
    { yo: [
      { t: "¿Y la gente?", r: "Se burlan: «¿Se perdió? ¿Se fue de viaje?». No creen en Dios, pero no se toman en serio lo que eso significa 😏" },
      { t: "¿Qué grita después?", r: "¡Dios ha muerto! ¡Dios sigue muerto! ¡Y nosotros lo hemos matado! 💥" }
    ] },
    { f: "No es un insulto. Es un diagnóstico: la cultura moderna ya no vive según la fe que dice tener. Pero si se cae ese fundamento, ¿qué sostiene los valores? 🏚️" },
    { yo: [
      { t: "Nada, todo da igual", r: "Eso es el nihilismo, el gran peligro. Yo no lo celebro: quiero superarlo. Que todo dé igual es la peor de las salidas 🕳️" },
      { t: "Pues los creamos nosotros", r: "¡Ahí está la tarea! Si nadie nos los regala, debemos crear valores. Pero eso exige una fuerza enorme. ¿Estás listo? 🔥" }
    ] },
    { f: "El loco termina diciendo: «He llegado demasiado pronto». Pregunta: ¿crees que su noticia ya llegó a tu época? 🕰️" }
  ],
  genealogia: [
    { f: "Hoy hago de detective de la moral. Pregunta: ¿por qué crees que la humildad es buena? 🔬" },
    { yo: [
      { t: "Porque sí, siempre ha sido así", r: "¡Mi frase favorita para sospechar! Los valores también tienen historia. Investigar su origen es la genealogía 🧬" },
      { t: "Porque lo dice la religión", r: "Buena pista. Ahora pregunta: ¿a quién le convenía que esos valores fueran «buenos»? ¿Quién ganaba con ellos? 🕵️" }
    ] },
    { f: "Mi hipótesis, provocadora: los débiles, que no podían vencer a los fuertes, sintieron resentimiento. Y ese rencor se volvió creador: llamaron «malo» al fuerte y «bueno» a sí mismos 😈" },
    { yo: [
      { t: "Eso suena injusto con los débiles", r: "Es una tesis discutible, sí. Y fue manipulada por ideologías crueles, incluida la de mi hermana Elisabeth, que era antisemita. ¡Yo despreciaba a los antisemitas! Lee mis ediciones críticas ⚠️" },
      { t: "¿Y para qué sirve tu método?", r: "Para preguntar qué intereses y emociones se esconden detrás de lo que llamamos «bueno». Freud y Foucault aprendieron mucho de esto 🔍" }
    ] },
    { f: "Tarea: elige un valor que te enseñaron y hazle una genealogía. ¿Lo conservas después de investigarlo? 📝" }
  ],
  zaratustra: [
    { f: "Soy Zaratustra. Pasé diez años en la montaña y bajo con un regalo para ustedes 🎁⛰️" },
    { yo: [
      { t: "¿Qué regalo?", r: "Yo os enseño el superhombre. El ser humano es algo que debe ser superado 🌟" },
      { t: "¿Como Superman?", r: "¡No! Ni superhéroe ni raza superior. Es quien, tras la muerte de Dios, crea sus propios valores y dice sí a la vida, incluso al dolor 🌅" }
    ] },
    { f: "El ser humano es una cuerda tendida entre el animal y el superhombre: una cuerda sobre un abismo 🪢" },
    { yo: [
      { t: "¿Cómo se cruza?", r: "Con tres transformaciones: el camello, que carga deberes 🐫; el león, que dice «no» y se libera 🦁; y el niño, que juega y crea algo nuevo 👶" },
      { t: "Me da miedo el abismo", r: "Bien: hay que tener caos dentro de uno para dar a luz una estrella danzante ✨" }
    ] },
    { f: "Última prueba: imagina que tu vida se repite infinitas veces, igualita. ¿Gritarías «¡otra vez!»? Si sí, amas tu destino: amor fati ♾️" }
  ],
  inconsciente: [
    { f: "Pase, siéntese en el diván. Soy el doctor Freud. Diga lo primero que se le ocurra 🛋️" },
    { yo: [
      { t: "Eh… ¿cualquier cosa?", r: "Cualquier cosa, sin censura. Se llama asociación libre. Lo que parece absurdo a veces es la mejor pista ✍️" },
      { t: "Me da pena", r: "Esa pena ya es interesante. ¿Qué es lo que no quiere decir? Ahí, en lo que apartamos, actúa el inconsciente 🕳️" }
    ] },
    { f: "Todo empezó con una paciente, Bertha Pappenheim. Al hablar de sus recuerdos, sus síntomas mejoraban. Ella lo llamó «la cura por la palabra» 🗣️" },
    { yo: [
      { t: "¿Y los sueños?", r: "Son la realización disfrazada de un deseo. Interpretarlos es la vía regia hacia el inconsciente 🌙" },
      { t: "¿Y los lapsus?", r: "Equivocarse de palabra, olvidar un nombre… no son casualidad. A veces el inconsciente habla por la boca 👄" }
    ] },
    { f: "Tres golpes al orgullo humano: Copérnico nos sacó del centro del universo, Darwin nos hizo primos de los simios, y yo digo que el yo no es dueño en su propia casa 🏠" }
  ],
  aparato: [
    { f: "Imagina tu mente como una casa con tres habitantes 🏠" },
    { yo: [
      { t: "¿Quiénes?", r: "El ello: quiere todo ya, no conoce reglas 🍫. El superyó: la voz severa que prohíbe y exige 👮. Y el yo, en medio, negociando con los dos… y con la realidad 🌍" },
      { t: "¿Quién manda?", r: "¡Ojalá el yo! Pero es como un jinete con un caballo más fuerte: a veces solo puede llevarlo hacia donde el caballo quiere ir 🐎" }
    ] },
    { f: "Ejemplo: quieres seguir jugando (ello), sientes culpa porque tienes que estudiar (superyó), y mañana hay examen (realidad) 🎮📚" },
    { yo: [
      { t: "¡Me pasa todos los días!", r: "Normal: es la vida psíquica. El problema es cuando el superyó es demasiado cruel o el ello se desborda. Ahí aparece el sufrimiento 😣" },
      { t: "¿Y qué propones?", r: "Fortalecer el yo. Mi fórmula: donde era ello, ha de llegar a ser yo. Conocer lo que te mueve para decidir con más libertad 🔑" }
    ] },
    { f: "Dato: en alemán usé palabras sencillas, «das Es», «das Ich». Los traductores al inglés pusieron latín, «Id» y «Ego», ¡y sonaron más difíciles de lo que son! 😄" }
  ],
  malestar: [
    { f: "Es 1930. Tenemos trenes, electricidad, cine, medicina… ¿Por qué la gente no es más feliz? 🌆" },
    { yo: [
      { t: "¿Por el estrés?", r: "En parte. Para convivir, la cultura nos exige renunciar a muchos impulsos. Esa renuncia produce malestar, y el superyó lo convierte en culpa 😔" },
      { t: "¿Entonces la cultura es mala?", r: "No: sin ella nos destruiríamos. Pero tiene un precio. Hay que encontrar un equilibrio entre la libertad de cada uno y la convivencia ⚖️" }
    ] },
    { f: "Veo dos fuerzas en lucha: Eros, que une y construye, y una pulsión de destrucción. La historia es su batalla 💞💥" },
    { yo: [
      { t: "¿Quién va ganando?", r: "No lo sé. Ahora tenemos medios técnicos para exterminarnos. Esa es la pregunta decisiva para la humanidad. Einstein me escribió preguntando «¿por qué la guerra?» ✉️" },
      { t: "¿Qué te pasó después?", r: "En 1938 los nazis ocuparon Viena y quemaron mis libros. Huí a Londres, ya muy enfermo. Mis hermanas no pudieron salir… 🕯️" }
    ] },
    { f: "Expediente cerrado. Marx sospechó de la economía, Nietzsche de la moral y yo de la conciencia. Pero sospechar no es destruir: es buscar una verdad más honda. Ahora te toca a ti investigar 🕵️" }
  ]
};

const AVATARES = ["🕵️", "🔍", "🌊", "🎻", "🔀", "⛰️", "🪞", "⚙️", "📕", "✊", "🍇", "🏮", "🔬", "🌟", "🛋️", "🧊"];
