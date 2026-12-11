/* ==========================================================================
   LUCES · Chats en el salón de la Ilustración
   { f: "texto" } → mensaje del personaje
   { yo: [ { t: "opción", r: "respuesta" }, ... ] } → el estudiante elige
   Tono juvenil; cada idea resume lo que dicen los textos citados en data.js.
   ========================================================================== */
const QUIEN = {
  enciclopedia: { n: "Denis Diderot", e: "📚", linea: "en la imprenta, a medianoche" },
  voltaire: { n: "Voltaire", e: "🪶", linea: "en Ferney, escribiendo cartas" },
  chatelet: { n: "Émilie du Châtelet", e: "⚛️", linea: "en su laboratorio de Cirey" },
  condorcet: { n: "Condorcet", e: "📈", linea: "escondido en París" },
  montesquieu: { n: "Montesquieu", e: "⚖️", linea: "en su biblioteca de La Brède" },
  contrato: { n: "Jean-Jacques Rousseau", e: "🤝", linea: "ciudadano de Ginebra" },
  beccaria: { n: "Cesare Beccaria", e: "⛓️", linea: "Milán, 1764" },
  desigualdad: { n: "Jean-Jacques Rousseau", e: "🌲", linea: "paseando solo por el bosque" },
  emilio: { n: "Jean-Jacques Rousseau", e: "🌱", linea: "pensando en la infancia" },
  smith: { n: "Adam Smith", e: "🥖", linea: "en Kirkcaldy, distraído" },
  gouges: { n: "Olympe de Gouges", e: "✊", linea: "París, 1791" },
  wollstonecraft: { n: "Mary Wollstonecraft", e: "🖋️", linea: "Londres, 1792" },
  narino: { n: "Antonio Nariño", e: "🖨️", linea: "Santafé, en la Imprenta Patriótica" },
  expedicion: { n: "Francisco José de Caldas", e: "🌿", linea: "midiendo montañas" }
};

const CHATS = {
  enciclopedia: [
    { f: "Bonsoir! Soy Denis Diderot. Llevo veinte años haciendo un libro… bueno, 28 tomos 📚😅" },
    { yo: [
      { t: "¿28 tomos? ¿Para qué?", r: "¡Para reunir TODO el saber humano y que cualquiera pueda usarlo! Ciencias, artes… y oficios: cómo se hace el papel, el vidrio, los alfileres 📌" },
      { t: "Eso es como Wikipedia", r: "¿Wiki… qué? Si es un saber hecho entre muchos y abierto a todos, ¡me encanta! Nosotros fuimos más de cien autores ✍️" }
    ] },
    { f: "¿Sabes qué es lo más revolucionario? Poner al zapatero y al tejedor al mismo nivel que al teólogo. El trabajo de las manos también es conocimiento 🧵🔨" },
    { yo: [
      { t: "¿Y por qué los perseguían?", r: "Porque criticábamos la superstición, la intolerancia y el poder absoluto. A veces escondíamos la crítica en las referencias cruzadas: buscabas un artículo inocente y te mandaba a uno muy picante 😏" },
      { t: "¿Te metieron preso?", r: "Sí, en 1749, en Vincennes, por un libro sobre los ciegos. Mi amigo Rousseau caminaba a visitarme… y en ese camino tuvo su gran idea. ¡Pero esa es otra historia!" }
    ] },
    { f: "Te dejo una idea de mi artículo «Autoridad política»: ningún ser humano recibió de la naturaleza el derecho de mandar a los demás. Piénsalo la próxima vez que alguien te diga «porque lo digo yo» 👑❌" }
  ],
  voltaire: [
    { f: "Salut! Soy Voltaire. Bueno, me llamo François-Marie Arouet, pero «Voltaire» suena mejor, ¿no? 😎🪶" },
    { yo: [
      { t: "¿A qué te dedicas?", r: "A escribir… y a meterme en problemas. Dos veces en la Bastilla, exilio en Inglaterra, libros quemados. ¡Pero también más de veinte mil cartas!" },
      { t: "¿Por qué te persiguieron?", r: "Por burlarme del fanatismo. El humor es un arma: un tirano soporta un argumento, pero no soporta que se rían de él 😂" }
    ] },
    { f: "Te cuento algo serio. En 1762, en Toulouse, ejecutaron a Jean Calas, un comerciante protestante, acusado sin pruebas de matar a su hijo. Lo torturaron y lo mataron 😢" },
    { yo: [
      { t: "¿Y qué hiciste?", r: "Investigué, escribí, moví a media Europa con cartas y folletos… y publiqué el Tratado sobre la tolerancia. En 1765, Calas fue declarado inocente. Tarde para él, pero no para su familia ni para la justicia ✊" },
      { t: "¿Por qué te importaba si no era de tu religión?", r: "¡Precisamente por eso! La tolerancia no es defender a los que piensan como tú. Es defender a los que piensan distinto 🤝" }
    ] },
    { f: "Ah, y una confesión: yo NUNCA dije «no estoy de acuerdo con lo que dices, pero defenderé hasta la muerte tu derecho a decirlo». ¡Me la inventaron en 1906! Verifica siempre las citas, mon ami 🕵️" }
  ],
  chatelet: [
    { f: "Bonjour! Soy Émilie du Châtelet. Matemática, física, traductora de Newton… y jugadora apasionada de cartas 🃏⚛️" },
    { yo: [
      { t: "¿Física en el siglo XVIII siendo mujer?", r: "¡Exacto! Para entrar al café donde se reunían los científicos, me vestí de hombre. Todos sabían quién era, pero entré igual 😏" },
      { t: "¿Qué estudiabas?", r: "La fuerza de los cuerpos en movimiento. Apoyándome en experimentos con bolas que caen sobre arcilla (los de Willem 's Gravesande), defendí que esa fuerza depende del CUADRADO de la velocidad: ½mv² 🎳" }
    ] },
    { f: "Si una bola cae con el doble de velocidad, no se hunde el doble en la arcilla… ¡se hunde cuatro veces más! Hoy le llaman energía cinética. Pregúntale a tu profe de física 😉" },
    { yo: [
      { t: "¿Y Newton?", r: "Traduje al francés sus Principia, con mis comentarios. Lo terminé días antes de morir, en 1749. Sigue siendo la traducción francesa de referencia 📖" },
      { t: "¿Vivías con Voltaire?", r: "En mi castillo de Cirey. Montamos un laboratorio y una biblioteca enorme. Él escribía tragedias; yo, ecuaciones. ¡Buen equipo!" }
    ] },
    { f: "Si yo fuera rey, haría participar a las mujeres en todos los derechos de la humanidad, sobre todo en los del espíritu. ¿Te parece mucho pedir? 👑" }
  ],
  condorcet: [
    { f: "Psst… habla bajito. Soy Condorcet, y me estoy escondiendo del Terror revolucionario 🤫" },
    { yo: [
      { t: "¿Por qué te persiguen?", r: "Por criticar una constitución hecha a las carreras. En revolución, a veces los revolucionarios se comen entre ellos 😰" },
      { t: "¿Y qué haces aquí escondido?", r: "Escribo un libro sobre el progreso de la humanidad. Sí: perseguido, y aun así optimista 📈" }
    ] },
    { f: "Creo que la humanidad puede mejorar sin límite fijo: con ciencia, con educación pública, gratuita y para todos… y con igualdad entre naciones, entre clases y entre hombres y mujeres 🌍" },
    { yo: [
      { t: "¿Igualdad para las mujeres en 1790?", r: "¡Claro! O nadie tiene verdaderos derechos, o todos tienen los mismos. Quien niega los derechos de otro por su sexo, su color o su religión, renuncia a los suyos." },
      { t: "Cuéntame lo de las votaciones", r: "¡Mi paradoja! Con tres opciones, la mayoría puede preferir A a B, B a C… ¡y C a A! Un círculo 🔄. Ningún sistema de votación es perfecto." }
    ] },
    { f: "Prueba mi paradoja en clase: tres amigos votan entre pizza 🍕, hamburguesa 🍔 y tacos 🌮. Te sorprenderá lo que pasa." }
  ],
  montesquieu: [
    { f: "Bienvenue à La Brède. Soy Montesquieu, magistrado, viajero… y lector compulsivo 📚⚖️" },
    { yo: [
      { t: "¿Qué descubriste?", r: "Que todo el que tiene poder tiende a abusar de él, hasta que encuentra límites. ¡Hasta la virtud necesita límites!" },
      { t: "¿Y cómo se le pone límite?", r: "¡Con más poder! Que el poder frene al poder. Separa tres funciones: hacer las leyes, ejecutarlas y juzgar 🏛️🏛️🏛️" }
    ] },
    { f: "Si el mismo que hace la ley la ejecuta y además juzga a quien la incumple… todo está perdido. Sería un déspota con toga 😬" },
    { yo: [
      { t: "¿Eso existe en Colombia?", r: "Tu Constitución, en el artículo 113, separa las ramas legislativa, ejecutiva y judicial. Y añade órganos de control. ¡Me siento citado! 😊" },
      { t: "¿Y lo de las Cartas persas?", r: "Inventé dos viajeros persas que miraban a los franceses y les parecían absurdos. A veces hay que mirar tu propio mundo con ojos de extranjero para verlo de verdad 👀" }
    ] },
    { f: "Ejercicio: ¿quién hace las reglas en tu colegio? ¿Quién las aplica? ¿Quién decide si alguien las rompió? Si es la misma persona… ¡Houston, tenemos un problema! 🚀" }
  ],
  contrato: [
    { f: "L'homme est né libre, et partout il est dans les fers. El hombre ha nacido libre, y en todas partes está encadenado ⛓️ Soy Rousseau. ¿Hablamos?" },
    { yo: [
      { t: "¿Encadenado? ¿Por qué?", r: "Por leyes injustas, reyes que se creen dueños del pueblo, dependencias de unos frente a otros. Mi pregunta es: ¿puede haber un orden legítimo?" },
      { t: "¿Y lo hay?", r: "Sí: un pacto en el que cada uno se une a todos y, sin embargo, solo se obedece a sí mismo. El contrato social 🤝" }
    ] },
    { f: "Todos ponemos en común nuestra persona bajo la dirección de la voluntad general. ¡Ojo! No es «lo que quiere la mayoría»: es lo que quiere el pueblo cuando piensa en el bien común 🌍" },
    { yo: [
      { t: "¿Cuál es la diferencia?", r: "Si cada uno vota pensando solo en su bolsillo, obtienes la «voluntad de todos»: una suma de egoísmos. La voluntad general mira lo que nos conviene a TODOS 💡" },
      { t: "¿Entonces quién manda?", r: "El pueblo es el soberano. Los gobernantes son solo sus empleados 😉 Tu Constitución lo dice en el artículo 3." }
    ] },
    { f: "Ser libre no es hacer lo que te da la gana: es obedecer la ley que tú mismo te has dado. Piénsalo con el manual de convivencia… ¿lo hicieron entre todos? 📘" }
  ],
  beccaria: [
    { f: "Buongiorno! Soy Cesare Beccaria. Tengo 26 años y acabo de publicar un librito que va a sacudir Europa 📕⚡" },
    { yo: [
      { t: "¿De qué trata?", r: "De los delitos y las penas. En mi época se torturaba para obtener confesiones y se ejecutaba por robar. ¡Una barbaridad! 😠" },
      { t: "¿Y qué propones?", r: "Que las leyes busquen la máxima felicidad repartida entre el mayor número. Y que los castigos sean necesarios, proporcionales y fijados por la ley." }
    ] },
    { f: "Contra la tortura: castiga antes de probar la culpa. El fuerte culpable aguanta el dolor y sale libre; el débil inocente confiesa lo que sea para que pare 😢" },
    { yo: [
      { t: "¿Y la pena de muerte?", r: "Inútil y peligrosa. Lo que frena los delitos no es la crueldad de la pena, sino la certeza de que habrá castigo ⚖️" },
      { t: "¿Te hicieron caso?", r: "En 1786, Toscana fue el primer Estado moderno en abolir la pena de muerte. ¡Y tu Colombia la abolió en 1910! Hoy lo dice el artículo 11 de su Constitución 🇨🇴" }
    ] },
    { f: "Pregunta para el debate: ¿qué funciona mejor, multas altísimas que casi nunca se cobran, o multas razonables que se aplican siempre y con debido proceso? 🤔" }
  ],
  desigualdad: [
    { f: "Te cuento algo que me pasó en 1749. Iba caminando a visitar a Diderot a la cárcel, leí una pregunta en un periódico… y casi me desmayo de la emoción 😵‍💫" },
    { yo: [
      { t: "¿Qué pregunta?", r: "Si el progreso de las ciencias y las artes había mejorado las costumbres. Y yo vi claro que NO: nos hizo más refinados, pero también más falsos y desiguales 🎭" },
      { t: "¿Y entonces?", r: "Escribí mi respuesta, gané el premio de Dijon y me hice famoso. Luego fui más lejos: ¿de dónde viene la desigualdad entre los seres humanos?" }
    ] },
    { f: "Imagina a los humanos antes de la sociedad: libres, sencillos, sin envidia. Con una sola emoción social: la piedad, que nos duele cuando otro sufre 🌲" },
    { yo: [
      { t: "¿Y qué lo arruinó?", r: "El primero que cercó un terreno y dijo «esto es mío»… y encontró gente tan ingenua que le creyó. ¡Ese fue el fundador de la sociedad civil! 🚧" },
      { t: "¿La propiedad es mala?", r: "Digo que con ella vinieron la competencia, la envidia y leyes que protegían a los ricos. Alguien debió gritar: ¡los frutos son de todos y la tierra no es de nadie! 🍎" }
    ] },
    { f: "Y otra cosa: en sociedad vivimos de la mirada de los otros. Nos comparamos, queremos parecer más. A eso le llamo amor propio. ¿Te suena… de las redes? 📱" }
  ],
  emilio: [
    { f: "Hoy hablamos de educación. Escribí un libro, Emilio, sobre cómo educar a un niño. Lo quemaron en París y en Ginebra 🔥📗" },
    { yo: [
      { t: "¿Qué tenía de peligroso?", r: "Decía que el niño no es un adulto pequeño. Que cada edad tiene su forma de ver y sentir. Y que primero hay que aprender con el cuerpo y los sentidos, no con libros 🌱" },
      { t: "¿Nada de libros?", r: "Al principio, casi nada. ¡Que Emilio aprenda geografía perdiéndose en el bosque y buscando el camino con el sol! 🧭☀️" }
    ] },
    { f: "Todo está bien al salir de las manos del Autor de las cosas; todo degenera en las manos del hombre. Por eso quiero proteger la naturaleza del niño 🧒" },
    { yo: [
      { t: "¿Y las niñas?", r: "Ahí… me equivoqué. Para Sofía, la compañera de Emilio, propuse una educación para agradar al hombre. Mary Wollstonecraft me lo reprochó con toda razón 😔" },
      { t: "¿Tú educaste a tus hijos así?", r: "Te seré sincero, como en mis Confesiones: entregué a mis cinco hijos a un hospicio. Es la gran contradicción de mi vida 💔" }
    ] },
    { f: "Pensar críticamente también es ver las contradicciones de los grandes autores. Tómame lo bueno, critícame lo malo. ¡Eso es ilustrarse! 💡" }
  ],
  smith: [
    { f: "Hello! Soy Adam Smith, profesor de filosofía moral en Glasgow. Sí, de filosofía, ¡aunque me conozcan como economista! 🥖📖" },
    { yo: [
      { t: "¿Filosofía moral?", r: "Mi primer libro trata de la simpatía: la capacidad de ponernos en el lugar del otro. Y de un «espectador imparcial» que llevamos dentro y que juzga lo que hacemos 🪞" },
      { t: "¿Y la economía?", r: "Luego me pregunté por qué unas naciones son ricas y otras pobres. La riqueza de las naciones, 1776 💰" }
    ] },
    { f: "Imagina una fábrica de alfileres. Un obrero solo apenas hace unos pocos al día. Diez obreros, cada uno haciendo una parte… ¡miles! Es la división del trabajo 📌📌📌" },
    { yo: [
      { t: "¿Y lo del panadero?", r: "No esperamos la cena de la benevolencia del carnicero o del panadero, sino de su propio interés. Él quiere vender; tú quieres comer. ¡Y los dos ganan! 🥖" },
      { t: "¿Entonces el egoísmo es bueno?", r: "¡No tan rápido! Sin reglas ni competencia, los comerciantes conspiran contra el público. Por eso critico los monopolios y pido educación pública para los trabajadores." }
    ] },
    { f: "La famosa «mano invisible» solo aparece UNA vez en La riqueza de las naciones. ¡No me conviertan en el santo patrono de la codicia! 😅" }
  ],
  gouges: [
    { f: "¡Ciudadana, ciudadano! Soy Olympe de Gouges. Dramaturga, panfletista… y muy, muy molesta con la Revolución 😤" },
    { yo: [
      { t: "¿Molesta? ¿No era la revolución de la libertad?", r: "Para los hombres. En 1789 declararon los «Derechos del Hombre». ¿Y las mujeres? Ni votar, ni hablar en la Asamblea, ni nada 🙅‍♀️" },
      { t: "¿Y qué hiciste?", r: "En 1791 escribí la Declaración de los Derechos de la Mujer y de la Ciudadana. Copié sus 17 artículos… ¡y los corregí! ✍️" }
    ] },
    { f: "Artículo 1: la mujer nace libre y permanece igual al hombre en derechos. ¿Ves qué fácil era? 😏" },
    { yo: [
      { t: "¿Y lo del cadalso?", r: "La mujer tiene derecho a subir al cadalso; debe tener también el de subir a la tribuna. Si nos pueden castigar como ciudadanas, ¡que nos dejen hablar como ciudadanas! 🎤" },
      { t: "¿Solo luchabas por las mujeres?", r: "No: también escribí teatro contra la esclavitud en las colonias. Los traficantes me odiaban. La libertad es para todos o no es libertad ⛓️‍💥" }
    ] },
    { f: "Mujer, ¡despierta! El toque a rebato de la razón se hace oír en todo el universo: reconoce tus derechos 🔔 (Me guillotinaron en 1793 por criticar al Terror. Pero mis palabras siguieron vivas.)" }
  ],
  wollstonecraft: [
    { f: "Good day. Soy Mary Wollstonecraft. Me gano la vida escribiendo, algo que en 1792 muchos creen imposible para una mujer 🖋️" },
    { yo: [
      { t: "¿Qué defiendes?", r: "Que las mujeres somos seres racionales. Si parecemos «frívolas» es porque nos educan solo para agradar: bordar, bailar, sonreír. ¡Educadnos y veréis! 📚" },
      { t: "¿Contra quién escribes?", r: "Contra Rousseau, entre otros. Lo admiro, pero en el Emilio dice que Sofía debe ser educada para el hombre. ¡Qué contradicción en un filósofo de la libertad!" }
    ] },
    { f: "Rousseau dice: «Educad a las mujeres como a los hombres, y cuanto más se parezcan a nosotros, menos poder tendrán sobre nosotros». Y yo respondo…" },
    { yo: [
      { t: "¿Qué respondes?", r: "No deseo que tengan poder sobre los hombres, sino sobre sí mismas. ¡Autonomía, no dominio! 💪" },
      { t: "¿Y cómo se logra?", r: "Con educación igual: niñas y niños estudiando juntos, en escuelas públicas, las mismas materias. ¡Tu salón de clases mixto habría sido mi sueño! 🏫" }
    ] },
    { f: "Por cierto, mi hija se llamará Mary, como yo. Escribirá una novela sobre un científico que crea un ser y lo abandona. Se llamará Frankenstein 🧟 ¿Ves? La educación da frutos." }
  ],
  narino: [
    { f: "¡Buenas noches, paisano! Soy Antonio Nariño, de Santafé. Hablemos bajito: en mi biblioteca hay libros prohibidos 🤫📚" },
    { yo: [
      { t: "¿Qué libros?", r: "Montesquieu, Rousseau, Voltaire, la Enciclopedia… En mi casa hacemos tertulias para discutirlos. Aquí la Ilustración llega en barco, de contrabando 🚢" },
      { t: "¿Y no te da miedo?", r: "Mucho. Pero más miedo me da que mi pueblo no conozca sus derechos." }
    ] },
    { f: "Conseguí un texto francés: la Declaración de los Derechos del Hombre y del Ciudadano. Lo traduje… y lo imprimí en secreto en mi Imprenta Patriótica 🖨️" },
    { yo: [
      { t: "¿Qué decía?", r: "Artículo 1: los hombres nacen y permanecen libres e iguales en derechos. ¡En español y en Santafé! Imagínate el escándalo 😮" },
      { t: "¿Qué te pasó?", r: "Me descubrieron, me encarcelaron, me quitaron mis bienes y me condenaron a diez años de presidio en África. Me escapé en España… y seguí luchando ✊" }
    ] },
    { f: "Hoy tus derechos fundamentales están en la Constitución de 1991. Alguien se jugó la vida por traducir esas palabras. ¡Úsalas bien! 🇨🇴" }
  ],
  expedicion: [
    { f: "¡Hola! Soy Francisco José de Caldas, de Popayán. Mido montañas con agua hirviendo. Sí, como lo oyes 🏔️💧" },
    { yo: [
      { t: "¿Cómo así, con agua hirviendo?", r: "¡A más altura, el agua hierve a menor temperatura! Si mido a cuántos grados hierve, puedo calcular la altura. Lo descubrí cuando se me rompió el barómetro 🌡️" },
      { t: "¿Para qué medías montañas?", r: "Para saber qué plantas crecen a cada altura. Cada piso térmico tiene su vegetación: café abajo, papa arriba, frailejones en el páramo 🌿" }
    ] },
    { f: "Trabajé con José Celestino Mutis en la Real Expedición Botánica. Durante más de treinta años estudiamos las plantas, los animales y las riquezas de esta tierra 🌺" },
    { yo: [
      { t: "¿Qué descubrieron?", r: "Miles de plantas, dibujadas en láminas preciosas por pintores de aquí. Mutis estudió la quina, contra la malaria. Y fundamos el Observatorio Astronómico de Santafé en 1803 🔭" },
      { t: "¿Y qué te pasó a ti?", r: "Apoyé la independencia. En 1816 me fusilaron en Bogotá. Dicen que alguien dijo: «España no necesita sabios». No está probado… pero duele igual 💔" }
    ] },
    { f: "Vives en uno de los países con más biodiversidad del planeta. ¿Qué planta, río o montaña de tu región te gustaría investigar? ¡Sé el próximo sabio! 🔬" }
  ]
};

const AVATARES = ["🕯️", "📚", "🪶", "⚛️", "📈", "⚖️", "🤝", "⛓️", "🌲", "🌱", "🥖", "✊", "🖋️", "🖨️", "🌿", "💡"];
