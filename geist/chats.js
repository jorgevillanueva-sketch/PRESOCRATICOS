/* ==========================================================================
   GEIST · Chats con idealistas y románticos
   { f: "texto" } → mensaje del personaje
   { yo: [ { t: "opción", r: "respuesta" }, ... ] } → el estudiante elige
   Tono juvenil; cada idea resume lo que dicen los textos citados en data.js.
   ========================================================================== */
const QUIEN = {
  schiller: { n: "Friedrich Schiller", e: "🎭", linea: "Jena, 1795, entre cartas y ensayos de teatro" },
  jena: { n: "Novalis", e: "🌸", linea: "en el salón de Caroline, con la flor azul" },
  holderlin: { n: "Friedrich Hölderlin", e: "🗼", linea: "en la torre junto al Neckar" },
  fichte: { n: "J. G. Fichte", e: "🔥", linea: "dando clase en Jena, aula llena" },
  nacion: { n: "J. G. Fichte", e: "📣", linea: "Berlín ocupado, invierno de 1808" },
  schelling: { n: "F. W. J. Schelling", e: "🌋", linea: "oyendo hablar a la naturaleza" },
  humboldt: { n: "Alexander von Humboldt", e: "🏔️", linea: "en el río Magdalena, rumbo a Santafé" },
  stael: { n: "Germaine de Staël", e: "📖", linea: "en Coppet, junto al lago de Ginebra" },
  dialectica: { n: "G. W. F. Hegel", e: "🌷", linea: "mirando un capullo en el jardín" },
  napoleon: { n: "G. W. F. Hegel", e: "🐎", linea: "Jena, 13 de octubre de 1806" },
  amo: { n: "G. W. F. Hegel", e: "⛓️", linea: "pensando en el reconocimiento" },
  historia: { n: "G. W. F. Hegel", e: "🗺️", linea: "dictando lecciones en Berlín" },
  estado: { n: "G. W. F. Hegel", e: "🏛️", linea: "profesor en Berlín, 1820" },
  lechuza: { n: "G. W. F. Hegel", e: "🦉", linea: "al caer el crepúsculo" }
};

const CHATS = {
  schiller: [
    { f: "¡Hola! Soy Friedrich Schiller. Pregunta seria: ¿cuándo fue la última vez que jugaste de verdad? 🎭" },
    { yo: [
      { t: "Hoy, en el celular", r: "Bien. Pero piensa: ¿jugabas tú… o el juego jugaba contigo? Para mí, jugar es actividad libre, sin que nadie te empuje 🙃" },
      { t: "Hace rato, ya no tengo tiempo", r: "¡Ahí está el problema! Una vida solo de deberes nos deja partidos en dos. Me pasó: de joven, en una academia militar, me prohibían escribir. Me escapé 🏃‍♂️" }
    ] },
    { f: "Leí a Kant y lo admiro. Pero su moral del deber me parece muy dura: como si los sentimientos fueran enemigos. Yo creo que podemos hacer el bien con gusto 💛" },
    { yo: [
      { t: "¿Y cómo se unen razón y sentimiento?", r: "Con la belleza. Tenemos un impulso sensible, que quiere sentir, y uno formal, que busca orden. El impulso de juego une los dos en libertad. Por eso el ser humano solo es plenamente humano cuando juega ✨" },
      { t: "¿Para qué sirve el arte, entonces?", r: "Para educar personas libres. Tras el Terror en Francia pensé: antes de cambiar el Estado, hay que educar el corazón. Arte primero, revolución después 🎨" }
    ] },
    { f: "Por cierto, escribí una Oda a la alegría. Beethoven le puso música en su Novena sinfonía. Si la tarareas, ¡estás jugando conmigo! 🎶" }
  ],
  jena: [
    { f: "Hola, soy Novalis. Mi nombre real es Friedrich von Hardenberg, pero firmo así: «el que abre tierra nueva» 🌱" },
    { yo: [
      { t: "¿Quiénes son tus amigos?", r: "Los hermanos Schlegel, Schleiermacher, Dorothea… y Caroline, el alma del grupo: brillante, valiente, ¡hasta estuvo presa por sus ideas republicanas! Hacemos una revista: Athenaeum 📰" },
      { t: "¿A qué te dedicas?", r: "Estudié filosofía con Fichte y trabajo en las salinas y minas de Sajonia. De día bajo a la tierra; de noche escribo poemas a la noche 🌙⛏️" }
    ] },
    { f: "Te dejo mi primer aforismo: buscamos por todas partes lo incondicionado, y siempre encontramos solo cosas. En alemán es un juego de palabras: Unbedingte / Dinge 🌀" },
    { yo: [
      { t: "¿Qué es lo incondicionado?", r: "Lo absoluto, lo infinito, lo que no depende de nada. Lo buscamos en el amor, en el arte, en la naturaleza… y nos topamos con cosas sueltas. Por eso anhelamos: Sehnsucht 💙" },
      { t: "¿Y dónde lo encuentro?", r: "Hacia dentro va el camino misterioso. Mira en tu interior: ahí están los mundos que buscas afuera 🔮" }
    ] },
    { f: "Escribimos en fragmentos porque la verdad completa nunca se alcanza del todo. Tu reto: escribe un aforismo de una sola línea sobre lo que buscas 🌸" }
  ],
  holderlin: [
    { f: "Buenos días. Soy Hölderlin. Desde esta torre veo pasar el Neckar desde hace muchos años 🌊" },
    { yo: [
      { t: "¿Con quién estudiaste?", r: "En Tubinga compartí habitación con Hegel y Schelling. Leíamos a Platón, a Rousseau y a Kant, y celebrábamos la Revolución francesa. ¡Qué cuarto aquel! 📚" },
      { t: "¿Por qué vives en una torre?", r: "Sufrí una crisis profunda del espíritu. La familia del carpintero Zimmer me acogió aquí y me ha cuidado. Cuidar a alguien así es también un acto de libertad y de amor 🤍" }
    ] },
    { f: "Soñaba con Grecia: un mundo donde los humanos, la naturaleza y lo divino estaban unidos. Hoy todo parece separado 🏛️" },
    { yo: [
      { t: "¿Y no hay esperanza?", r: "Escribí: donde hay peligro, crece también lo que salva. Lo que nos amenaza puede despertar lo que nos rescata 🌱" },
      { t: "¿Quién era Diotima?", r: "Susette, a quien amé. Le di el nombre de la sabia del Banquete de Platón, la que enseñó a Sócrates sobre el amor 💌" }
    ] },
    { f: "Cuéntame tú: ¿en qué momento difícil viste crecer algo bueno? Piénsalo, que yo sigo mirando el río 🌿" }
  ],
  fichte: [
    { f: "¡Atención, clase! Piensen en la pared. ¿Ya? Ahora piensen en quien piensa la pared 🧱👀" },
    { yo: [
      { t: "Pienso en… ¿mí mismo?", r: "¡Exacto! Ese giro hacia el propio pensar es el comienzo de la filosofía. Ahí aparece el Yo: actividad pura, libertad 🔥" },
      { t: "Esto es muy raro, profe", r: "Raro, sí. Mis clases son así: les pido que hagan el acto de pensar, no que memoricen. La filosofía se hace, no se recita 💪" }
    ] },
    { f: "El Yo se pone a sí mismo. Pero al actuar choca con algo que le resiste: el No-Yo, el mundo. ¡Sin obstáculos no habría libertad que ejercer! 🧗" },
    { yo: [
      { t: "¿Entonces el mundo es mi gimnasio moral?", r: "¡Buena imagen! El mundo es el escenario donde la libertad se pone a prueba. Y otra cosa: solo soy libre si otros me reconocen como libre. La libertad es asunto de comunidad 🤝" },
      { t: "¿Cómo te hiciste famoso?", r: "Por accidente: publiqué un libro sin mi nombre y todos creyeron que era de Kant. Cuando Kant dijo «no es mío, es de Fichte»… ¡boom! 😅" }
    ] },
    { f: "Escribí que la filosofía que eliges depende de qué clase de persona eres. ¿Qué filosofía elegirías tú, y qué dice eso de ti? 🤔" }
  ],
  nacion: [
    { f: "Berlín, 1808. Hay soldados franceses en la calle. Y yo voy a hablar de la nación. Arriesgado, ¿no? 😬" },
    { yo: [
      { t: "¿Por qué lo haces?", r: "Porque mi pueblo está derrotado y desanimado. Propongo algo: una educación nueva para TODOS los niños, sin distinción de clase, que forme personas libres y activas 📚" },
      { t: "¿Qué es «la nación alemana» si no hay Alemania?", r: "Buena pregunta: hoy hay decenas de reinos y principados. Yo hablo de una comunidad de lengua y cultura que todavía no tiene Estado 🗺️" }
    ] },
    { f: "Pero te debo una advertencia sobre mí mismo: también dije que el alemán es una lengua «originaria» y que mi pueblo tiene una misión especial frente a otros 😕" },
    { yo: [
      { t: "Eso suena peligroso", r: "Lo es. Mucho después, nacionalistas agresivos, incluidos los nazis, usaron mis palabras para justificar el desprecio a otros pueblos. Léeme con espíritu crítico: quédate con la educación, desconfía de la superioridad ⚠️" },
      { t: "Pero amar tu país no es malo", r: "No lo es. La diferencia está entre amar lo propio y creerse superior. El orgullo que necesita despreciar a otros ya no es amor: es exclusión ❤️🚫" }
    ] },
    { f: "Pregunta para tu clase: ¿qué tendría que enseñar una educación nacional en Colombia para unir sin excluir? 🇨🇴" }
  ],
  schelling: [
    { f: "¡Saludos! Soy Schelling. Profesor en Jena a los 23 años. Y tengo una objeción para mi amigo Fichte 😏" },
    { yo: [
      { t: "¿Cuál?", r: "Si todo parte del Yo, la naturaleza queda como simple obstáculo. ¡Pero la naturaleza está viva! Tiene su propia historia: de la luz y el magnetismo a la vida… y de la vida a ti 🌋🌱" },
      { t: "¿La naturaleza piensa?", r: "Digamos que es espíritu dormido que despierta poco a poco. En el ser humano, la naturaleza abre los ojos y se ve a sí misma 👁️" }
    ] },
    { f: "Mi fórmula: la naturaleza es el espíritu visible, y el espíritu, la naturaleza invisible. Dos caras de lo mismo: lo Absoluto 🌗" },
    { yo: [
      { t: "¿Y el arte?", r: "El arte es el órgano de la filosofía: en una obra de arte se unen lo consciente y lo inconsciente, la libertad y la naturaleza. Lo que el concepto no alcanza, el arte lo muestra 🎨" },
      { t: "¿Es cierto que te peleaste con Hegel?", r: "Ay… Hegel se burló en su Fenomenología de un Absoluto «como la noche en que todas las vacas son negras». Me sentí aludido. Fuimos compañeros de cuarto, ¿sabes? 🐄🌑" }
    ] },
    { f: "Reto ecológico: piensa en un río o un páramo de tu región. ¿Es solo un recurso… o tiene vida y valor propio? 🏞️" }
  ],
  humboldt: [
    { f: "¡Hola desde el río Magdalena! Soy Alexander von Humboldt. Llevo barómetros, termómetros, sextantes… y muchísima curiosidad 🧭" },
    { yo: [
      { t: "¿Qué haces en Colombia?", r: "Es 1801 y voy a Santafé a visitar al sabio José Celestino Mutis y su Expedición Botánica. ¡Qué colección de plantas! Ahí conocí también al joven Caldas 🌿" },
      { t: "¿Por qué tantos instrumentos?", r: "Porque quiero comprobar algo que siento como poeta: que todo en la naturaleza está conectado. ¡Hay que medirlo! 📏" }
    ] },
    { f: "En 1802 subí el Chimborazo hasta casi 5.900 metros. Y vi algo maravilloso: las plantas cambian por pisos según la altura, como un edificio de climas 🏔️🌡️" },
    { yo: [
      { t: "¡Los pisos térmicos!", r: "¡Eso! Lo dibujé en mi «cuadro de la naturaleza». Ciencia y belleza en una sola imagen 🖼️" },
      { t: "¿Te preocupaba el medio ambiente?", r: "Mucho. En Venezuela vi que talar los bosques secaba las fuentes y bajaba el nivel de los lagos. Y vi la esclavitud en Cuba: la condené sin rodeos ⛓️❌" }
    ] },
    { f: "Bolívar, al que conocí en París, me llamó «el descubridor del Nuevo Mundo». Pero ustedes ya estaban aquí: yo solo lo conté a Europa. Ahora cuéntame tú qué conexiones ves en tu paisaje 🌎" }
  ],
  stael: [
    { f: "Bonjour! Soy Germaine de Staël. Napoleón me desterró de París. Para él, una mujer con ideas es un peligro 😤" },
    { yo: [
      { t: "¿Qué hiciste?", r: "Me fui a mi castillo de Coppet, junto al lago de Ginebra, y reuní a escritores de toda Europa. ¡Las ideas no se destierran! 🏰" },
      { t: "¿Conociste a los alemanes?", r: "A Goethe, a Schiller, a Fichte… Y August Wilhelm Schlegel viajaba conmigo como preceptor de mis hijos. ¡Charlas interminables! ☕" }
    ] },
    { f: "Escribí De Alemania para explicar a los franceses a Kant, a Fichte, a Schelling y la poesía romántica. En 1810 la policía de Napoleón destruyó la edición entera 🔥📚" },
    { yo: [
      { t: "¿Por qué tanto miedo a un libro?", r: "Porque mostraba que otra cultura pensaba con libertad, y eso al emperador no le gustaba. Lo publiqué en Londres en 1813 y Europa entera empezó a decir «romántico» 🌍" },
      { t: "¿Qué ganaste con eso?", r: "Que las ideas cruzaran fronteras. Traducir y explicar a otros también es filosofía 🌉" }
    ] },
    { f: "Tu turno: ¿qué idea de otra cultura te gustaría explicar en tu colegio? Hazte mediador como yo 📖" }
  ],
  dialectica: [
    { f: "Guten Tag. Soy Hegel. Mira este jardín: un capullo, una flor, un fruto 🌷🍎" },
    { yo: [
      { t: "Bonito. ¿Y?", r: "El capullo desaparece cuando brota la flor; podría decirse que la flor «refuta» al capullo. Luego el fruto hace lo mismo con la flor. ¿Se destruyen? No: todos son necesarios para la vida de la planta 🌱" },
      { t: "¿Eso es la dialéctica?", r: "¡Esa es la intuición! Cada etapa, llevada a fondo, muestra sus límites y se transforma en otra más rica que la conserva 🔄" }
    ] },
    { f: "Tengo una palabra favorita: Aufhebung. Significa a la vez suprimir, conservar y elevar. Así crece el pensamiento 🪜" },
    { yo: [
      { t: "¿Tesis, antítesis, síntesis?", r: "Ja… esa fórmula no es mía. Viene de Fichte y la popularizó un divulgador. Yo hablo de movimiento, de negación y de superación. ¡No me pongas palabras en la boca! 😅" },
      { t: "¿Y qué es la verdad?", r: "Lo verdadero es el todo. Una frase suelta es abstracta; la verdad está en el proceso completo 🧩" }
    ] },
    { f: "Piensa en algo que creías de niño y hoy ves distinto. ¿Lo borraste o lo superaste conservando algo? Eso es Aufhebung ✨" }
  ],
  napoleon: [
    { f: "13 de octubre de 1806. ¡Acabo de ver al emperador salir a caballo a reconocer el terreno! 🐎" },
    { yo: [
      { t: "¿Y qué sentiste?", r: "Escribí a mi amigo Niethammer que vi «esa alma del mundo»: un solo individuo, en un caballo, que se extiende sobre el mundo y lo domina 🌍" },
      { t: "¿No era un invasor?", r: "Lo era, y mañana habrá batalla. Pero también llevaba el fin de privilegios feudales y un código de leyes común. La historia es contradictoria, como todo lo vivo ⚔️📜" }
    ] },
    { f: "Mientras tanto, yo termino la Fenomenología del espíritu: el viaje de la conciencia desde lo más simple hasta el saber absoluto 📖" },
    { yo: [
      { t: "¿Y el manuscrito se salvó?", r: "Sí, aunque la ciudad fue saqueada. Después me quedé sin sueldo: dirigí un periódico en Bamberg y un colegio en Núremberg. ¡Fui profe de adolescentes ocho años! 🏫" },
      { t: "¿Qué es la «astucia de la razón»?", r: "Que los grandes personajes persiguen sus pasiones… y sin saberlo hacen avanzar algo mayor. Pero ojo: admirar a un conquistador plantea preguntas éticas serias 🤔" }
    ] },
    { f: "Pregunta: ¿qué acontecimiento histórico has visto pasar por tu ventana? ¿Cómo lo contarán en cien años? 🪟" }
  ],
  amo: [
    { f: "Te cuento una historia en mi Fenomenología. Dos conciencias se encuentran. Cada una quiere que la otra la reconozca como libre 👥" },
    { yo: [
      { t: "¿Y qué pasa?", r: "Luchan a vida o muerte. Quien arriesga la vida se vuelve amo; quien prefiere vivir y someterse, esclavo ⛓️" },
      { t: "Entonces gana el amo", r: "Eso parece… pero espera el giro dialéctico 😉" }
    ] },
    { f: "El amo depende del trabajo del esclavo. Y recibe reconocimiento de alguien a quien no reconoce como igual: ¡ese reconocimiento vale poco! 🤷" },
    { yo: [
      { t: "¿Y el esclavo?", r: "Al trabajar, transforma la naturaleza y ve en su obra su propia capacidad. El trabajo forma. Por dentro, empieza a liberarse 🔨✨" },
      { t: "¿Cuál es la moraleja?", r: "Que nadie es libre solo. La libertad plena exige reconocimiento mutuo entre iguales. Marx, Beauvoir y Fanon leyeron esta página con mucha atención 📚" }
    ] },
    { f: "Para pensar: ¿los «me gusta» de las redes son reconocimiento verdadero? ¿Qué sería reconocerse entre iguales en tu salón? 🤝" }
  ],
  historia: [
    { f: "¿La historia es un caos de guerras y casualidades? Yo digo que no 🗺️" },
    { yo: [
      { t: "¿Entonces qué es?", r: "La historia universal es el progreso en la conciencia de la libertad. Primero, se sabía que uno es libre; luego, que algunos; al fin, que todos los seres humanos son libres 🕊️" },
      { t: "¿Y quiénes eran los «algunos»?", r: "Los ciudadanos griegos y romanos… que tenían esclavos. Libertad para unos pocos 🏛️" }
    ] },
    { f: "Debo ser honesto con lo que dije: afirmé que África no formaba parte de la historia y desprecié a los pueblos de América. Hoy eso se reconoce como eurocentrismo y racismo 😔" },
    { yo: [
      { t: "¿Y por qué seguir leyéndote?", r: "Porque mi idea de libertad sirve para criticar mis propias exclusiones. Pensadores como Enrique Dussel lo hacen desde América Latina. Úsame contra mí 💥" },
      { t: "¿Quién quedó fuera en Colombia?", r: "Piénsalo tú: pueblos indígenas, afrodescendientes esclavizados, campesinos, mujeres… La historia de la libertad todavía se está escribiendo ✍️" }
    ] },
    { f: "Dato curioso: estas lecciones las publicaron mis alumnos con sus apuntes. ¡Tomar buenos apuntes también hace historia! 📝" }
  ],
  estado: [
    { f: "¿La libertad es hacer lo que quieras? Para mí, no basta. La libertad necesita instituciones 🏛️" },
    { yo: [
      { t: "¿Qué instituciones?", r: "La eticidad tiene tres momentos: la familia, unida por el amor; la sociedad civil, donde trabajamos y comerciamos; y el Estado, que debería integrar a todos 🧱" },
      { t: "¿Qué tiene de malo el mercado?", r: "Nada y mucho: produce riqueza enorme… y también pobreza masiva. Escribí que, con todo su exceso de riqueza, la sociedad civil no es lo bastante rica para impedir la pobreza 💸" }
    ] },
    { f: "Y aquí va mi frase más famosa: lo racional es real y lo real es racional 😏" },
    { yo: [
      { t: "¿O sea que todo lo que existe está bien?", r: "¡No! «Real» traduce «wirklich»: lo efectivamente real, lo que cumple su concepto. Un mal gobierno existe, pero no es plenamente real en ese sentido 🧐" },
      { t: "¿Y qué pasó con tus alumnos?", r: "Se dividieron: unos leyeron la frase como «todo está bien», la derecha hegeliana; otros como «hay que volver racional el mundo», la izquierda. Entre estos, un tal Karl Marx 👀" }
    ] },
    { f: "Para tu cuaderno: ¿qué institución de tu barrio ayuda a que nadie quede excluido? ¿Cuál falta? 🏘️" }
  ],
  lechuza: [
    { f: "Ya cae la tarde. Es la hora de la lechuza 🦉🌅" },
    { yo: [
      { t: "¿Qué lechuza?", r: "La de Minerva, diosa de la sabiduría. Solo levanta el vuelo al caer el crepúsculo. Así es la filosofía: llega tarde, cuando una época ya maduró 🌇" },
      { t: "¿Entonces la filosofía no cambia el mundo?", r: "Yo dije que comprende su tiempo. Otros, después de mí, dirán que hay que transformarlo. ¡Esa pelea la verás en la próxima app! ⚡" }
    ] },
    { f: "El espíritu se conoce en tres formas supremas: el arte, en imágenes; la religión, en representaciones; la filosofía, en conceptos 🎨🙏🧠" },
    { yo: [
      { t: "¿Qué es filosofía, en una línea?", r: "Su tiempo captado en pensamientos. Tu época, pensada a fondo 💭" },
      { t: "¿Y ahora qué?", r: "Ahora vienen los que sospechan de mí: Schopenhauer, Kierkegaard, Marx, Nietzsche… Todos tuvieron que pasar por Hegel para ir más allá. Aufhebung, ¿ves? 😄" }
    ] },
    { f: "Último reto: resume tu época en una sola idea filosófica. Cuando la lechuza vuele sobre tu siglo, ¿qué verá? 🌙" }
  ]
};

const AVATARES = ["🎭", "🌸", "🗼", "🔥", "📣", "🌋", "🏔️", "📖", "🌷", "🐎", "⛓️", "🗺️", "🏛️", "🦉", "🌙", "🌫️"];
