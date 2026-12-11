/* ==========================================================================
   CRÍTICA · Entrevistas del fanzine (chats)
   { f: "texto" } → mensaje del personaje
   { yo: [ { t: "opción", r: "respuesta" }, ... ] } → el estudiante elige
   Tono juvenil; cada idea resume lo que dicen los textos citados en data.js.
   ========================================================================== */
const QUIEN = {
  horkheimer: { n: "Max Horkheimer", e: "🔍", linea: "Nueva York, Universidad de Columbia, 1937" },
  industria: { n: "Theodor W. Adorno", e: "📺", linea: "Los Ángeles, cerca de Hollywood" },
  benjamin: { n: "Walter Benjamin", e: "👼", linea: "París, en la Biblioteca Nacional" },
  fromm: { n: "Erich Fromm", e: "🕊️", linea: "Ciudad de México" },
  marcuse: { n: "Herbert Marcuse", e: "🛒", linea: "California, 1968" },
  habermas: { n: "Jürgen Habermas", e: "🗣️", linea: "Fráncfort, en un seminario" },
  barthes: { n: "Roland Barthes", e: "✒️", linea: "París, leyendo revistas" },
  foucault: { n: "Michel Foucault", e: "👁️", linea: "París, Collège de France" },
  derrida: { n: "Jacques Derrida", e: "🧩", linea: "París, entre libros subrayados" },
  butler: { n: "Judith Butler", e: "🎭", linea: "Berkeley, California" },
  lyotard: { n: "Jean-François Lyotard", e: "📚", linea: "París VIII, Vincennes" },
  baudrillard: { n: "Jean Baudrillard", e: "🪞", linea: "en un parque temático" },
  bauman: { n: "Zygmunt Bauman", e: "💧", linea: "Leeds, con su pipa" },
  han: { n: "Byung-Chul Han", e: "🔋", linea: "Berlín, en su jardín" }
};

const CHATS = {
  horkheimer: [
    { f: "Hola. Soy Max Horkheimer. Dirijo un instituto de investigadores que tuvo que huir de los nazis. Primera pregunta para ti: ¿el conocimiento es neutral? 🔍" },
    { yo: [
      { t: "Sí, la ciencia es objetiva", r: "Los datos pueden serlo. Pero ¿quién elige qué se investiga, quién paga, quién se beneficia? Eso nunca es neutral 💸" },
      { t: "No sé", r: "Buena respuesta para empezar. La duda es el primer paso de la teoría crítica 🤔" }
    ] },
    { f: "La teoría tradicional describe el mundo como si el investigador estuviera afuera. La teoría crítica sabe que está adentro, y quiere que la sociedad cambie 🔧" },
    { yo: [
      { t: "¿Cambiar para qué?", r: "Para la emancipación: que las personas dejen de vivir bajo condiciones que las oprimen. No basta con entender la injusticia 🕊️" },
      { t: "¿Y cómo se hace?", r: "Juntando disciplinas: filosofía, sociología, economía, psicoanálisis. La realidad no viene separada por materias como tu horario 📚" }
    ] },
    { f: "En este fanzine vas a conocer a mis colegas y a los que vinieron después. Ponte los lentes críticos 👓" }
  ],
  industria: [
    { f: "Soy Theodor Adorno. Vivo en Los Ángeles, a unos kilómetros de Hollywood. ¿Qué viste anoche? 📺" },
    { yo: [
      { t: "Una serie", r: "¿Y se parecía a otras? Mismos giros, mismos personajes, mismo final feliz. Es la industria cultural: entretenimiento en cadena de montaje 🏭" },
      { t: "Videos en el celular", r: "Uno tras otro, todos parecidos, sin pausa para pensar. Horkheimer y yo lo llamamos industria cultural 🔁" }
    ] },
    { f: "El cine y la radio ya no necesitan fingir que son arte: son negocio. Y la diversión se vuelve una prolongación del trabajo 💼" },
    { yo: [
      { t: "¿Entonces no puedo divertirme?", r: "Claro que sí. Pero pregúntate si te divierte o te adormece. El arte de verdad incomoda, pregunta, abre mundos 🎻" },
      { t: "¿Por qué es peligroso?", r: "Porque nos adapta: aprendemos a desear lo que nos ofrecen y a no imaginar otra cosa. Venimos de ver cómo la propaganda movió a millones 📣" }
    ] },
    { f: "Te dejo mi frase más dura: no hay vida correcta en la falsa. Nadie se salva solo en una sociedad injusta 🖤" }
  ],
  benjamin: [
    { f: "Hola, soy Walter Benjamin. Coleccionista de libros, paseante de pasajes comerciales… y exiliado 👼" },
    { yo: [
      { t: "¿Qué estás escribiendo?", r: "Sobre el arte y la fotografía. Una obra original tiene aura: estar frente a ella es único. Una foto la puede copiar mil veces 📸" },
      { t: "¿Por qué exiliado?", r: "Soy judío y crítico. En Alemania mis libros eran peligrosos. Ahora vivo en París… mientras pueda 🧳" }
    ] },
    { f: "La copia mata el aura, pero también acerca el arte a las masas. No todo es pérdida: el cine puede despertar a la gente 🎞️" },
    { yo: [
      { t: "¿Y el progreso?", r: "Tengo un cuadro de Klee: un ángel que mira hacia atrás y ve ruinas amontonándose. Una tormenta lo empuja al futuro. Esa tormenta es lo que llamamos progreso 🌪️" },
      { t: "¿Y la historia?", r: "La escriben los vencedores. No hay documento de cultura que no sea también de barbarie. Hay que leerla a contrapelo 🪶" }
    ] },
    { f: "Si no vuelves a saber de mí: le entregué a mi amiga Hannah Arendt el manuscrito de mis tesis sobre la historia, para que lo lleve a Nueva York 📜" }
  ],
  fromm: [
    { f: "Hola, soy Erich Fromm, psicoanalista. Te hago una pregunta incómoda: ¿quieres ser libre? 🕊️" },
    { yo: [
      { t: "¡Claro!", r: "Todos decimos que sí. Pero la libertad también da miedo: elegir solo, sin nadie que te diga qué hacer 😰" },
      { t: "Depende", r: "Respuesta honesta. Mucha gente prefiere que otros decidan, para no cargar con la responsabilidad 🎒" }
    ] },
    { f: "Por ese miedo, millones aplaudieron a dictadores. Huyeron de la libertad: sometiéndose, destruyendo o copiando lo que hacía todo el mundo 👥" },
    { yo: [
      { t: "¿Cuál es la salida?", r: "No volver atrás, sino pasar de la «libertad de» a la «libertad para»: unirte al mundo con amor y con trabajo creativo 🌱" },
      { t: "¿Y el amor qué tiene que ver?", r: "Todo. Escribí El arte de amar: el amor no es solo algo que te pasa; es un arte que se aprende y se practica ❤️" }
    ] },
    { f: "Te escribo desde México, donde viví más de veinte años. ¡Un saludo para Colombia! 🌮" }
  ],
  marcuse: [
    { f: "Hola, soy Herbert Marcuse. Los estudiantes de 1968 me llaman su maestro… aunque yo nunca quise ser el líder de nadie 🛒" },
    { yo: [
      { t: "¿Qué enseñas?", r: "Que hoy no hace falta reprimirnos con violencia: nos dominan con comodidad. Una falta de libertad cómoda, suave, democrática 🛋️" },
      { t: "¿Por qué los estudiantes?", r: "Porque todavía se atreven a imaginar que las cosas podrían ser distintas. Eso es lo que más escasea ✨" }
    ] },
    { f: "La sociedad crea necesidades falsas: el celular nuevo, la marca de moda. Y nos da justo lo necesario para satisfacerlas 🛍️" },
    { yo: [
      { t: "¿Y votar no es ser libre?", r: "La libre elección de los amos no suprime ni a los amos ni a los esclavos. Elegir entre opciones que no puedes cuestionar no basta 🗳️" },
      { t: "¿Qué hago entonces?", r: "Recupera la segunda dimensión: la capacidad de decir «esto podría ser de otro modo». Es el Gran Rechazo ✊" }
    ] },
    { f: "Una persona unidimensional dice «así son las cosas». Tú puedes preguntar «¿por qué?» 🔦" }
  ],
  habermas: [
    { f: "Hola, soy Jürgen Habermas. Mis maestros de Fráncfort eran muy pesimistas con la razón. Yo creo que todavía podemos salvarla 🗣️" },
    { yo: [
      { t: "¿Cómo?", r: "Distinguiendo dos razones: la instrumental, que busca éxito, y la comunicativa, que busca entenderse con otros dando razones 🤝" },
      { t: "¿Qué tiene de malo la razón?", r: "Nada, si no la reducimos a cálculo. El problema es usar a las personas como instrumentos 🔧" }
    ] },
    { f: "En un diálogo libre, nadie es excluido ni presionado, y lo único que debe convencer es la fuerza del mejor argumento ⚖️" },
    { yo: [
      { t: "Eso no pasa en la vida real", r: "Tienes razón: casi nunca pasa del todo. Pero sirve como ideal para criticar los diálogos reales: ¿quién quedó por fuera?, ¿quién presionó? 🔍" },
      { t: "¿Y una norma justa?", r: "Es la que todos los afectados podrían aceptar en ese diálogo libre. ¿Cómo se decidió el manual de convivencia de tu colegio? 📘" }
    ] },
    { f: "La democracia vive de la esfera pública: ciudadanos que discuten con argumentos. Cuídala 🏛️" }
  ],
  barthes: [
    { f: "Bonjour. Soy Roland Barthes. Me encanta leer… anuncios de detergente, revistas y luchas libres ✒️" },
    { yo: [
      { t: "¿Por qué eso?", r: "Porque ahí están los mitos modernos: signos que hacen pasar por natural lo que es cultural. Un anuncio no vende jabón: vende pureza 🧼" },
      { t: "¿Eso es filosofía?", r: "Es semiología: estudiar los signos de la vida diaria. La filosofía también está en el supermercado 🛒" }
    ] },
    { f: "Ahora mi tesis más polémica: el autor ha muerto 💀" },
    { yo: [
      { t: "¡¿Qué?!", r: "Tranquilo, nadie murió. Digo que el sentido de un texto no está encerrado en la intención del autor. Un texto es un tejido de mil citas 🧶" },
      { t: "¿Y quién decide qué significa?", r: "El lector. La unidad de un texto no está en su origen sino en su destino. El nacimiento del lector se paga con la muerte del Autor 📖" }
    ] },
    { f: "Así que tu interpretación cuenta. Eso sí: argumenta con el texto en la mano 😉" }
  ],
  foucault: [
    { f: "Hola. Soy Michel Foucault. Mira esta torre: desde ella un vigilante puede ver todas las celdas sin ser visto 🗼" },
    { yo: [
      { t: "¿Y si no hay nadie?", r: "¡Esa es la clave! Los presos nunca saben si los miran, así que se vigilan a sí mismos. La visibilidad es una trampa 🪤" },
      { t: "¿Quién la inventó?", r: "Jeremy Bentham, el utilitarista, la llamó panóptico. Yo la estudié como modelo de toda una sociedad 🏛️" }
    ] },
    { f: "Escuelas, fábricas, cuarteles, hospitales: horarios, filas, exámenes, registros. Es el poder disciplinario: produce cuerpos dóciles y útiles ⏰" },
    { yo: [
      { t: "¿Mi colegio es una cárcel?", r: "No digo eso. Digo que comparten técnicas: vigilar, examinar, clasificar. Fíjate en ellas: el poder no solo prohíbe, también te forma 📋" },
      { t: "¿Y las redes sociales?", r: "Muchos hablan de un panóptico digital. Con una diferencia: ahí nos exhibimos voluntariamente 📱" }
    ] },
    { f: "Y recuerda: donde hay poder, hay resistencias. Saber cómo funciona el poder es empezar a resistir ✊" }
  ],
  derrida: [
    { f: "Salut. Soy Jacques Derrida. Nací en Argelia y de niño me expulsaron del colegio por ser judío. Desde entonces desconfío de las jerarquías 🧩" },
    { yo: [
      { t: "¿Qué jerarquías?", r: "Las parejas de opuestos: habla/escritura, razón/emoción, hombre/mujer, civilizado/salvaje. Siempre uno vale más que el otro ⚖️" },
      { t: "¿Y qué haces con ellas?", r: "Las deconstruyo: muestro que no son naturales y que cada término necesita del otro para existir 🔧" }
    ] },
    { f: "¿Podría existir lo «normal» sin lo «raro»? ¿Lo «civilizado» sin un «salvaje» con quien compararse? 🤔" },
    { yo: [
      { t: "¿No hay fuera-del-texto?", r: "¡Mi frase más malinterpretada! No digo que solo existan libros. Digo que nunca llegamos a la realidad sin interpretación, lenguaje y contexto 📜" },
      { t: "¿Deconstruir es destruir?", r: "No. Es leer con muchísimo cuidado para ver dónde un texto se contradice o excluye algo. Es casi un acto de justicia 🔍" }
    ] },
    { f: "Te regalo una palabra: différance, con a. En francés suena igual que «différence». Solo se nota al escribir ✍️" }
  ],
  butler: [
    { f: "Hola, soy Judith Butler. ¿Te acuerdas de Austin, el de «sí, acepto»? Voy a usar su idea para pensar algo muy cercano a ti 🎭" },
    { yo: [
      { t: "¿Qué cosa?", r: "El género. Normalmente creemos que es una esencia interior que luego se expresa. Yo propongo mirarlo al revés 🔄" },
      { t: "¿Austin otra vez?", r: "Sí: algunas palabras hacen lo que dicen. Algunas normas, repetidas una y otra vez, hacen lo que parecen describir 🗣️" }
    ] },
    { f: "Gestos, ropa, colores, juegos, formas de hablar: los aprendemos repitiendo. Esa repetición es performativa: produce lo que llamamos género 🔁" },
    { yo: [
      { t: "¿Entonces no es real?", r: "Es muy real: tiene efectos sociales enormes. Lo que digo es que no es eterno ni natural: se produce, y por eso puede cambiar 🌱" },
      { t: "Hay gente que no está de acuerdo", r: "Por supuesto, y es un debate serio. Lo importante es discutir con argumentos y respeto, sin humillar a nadie 🤝" }
    ] },
    { f: "Pregunta final: ¿qué vidas cuenta tu sociedad como dignas de ser lloradas, y cuáles olvida? 🕯️" }
  ],
  lyotard: [
    { f: "Bonjour. Soy Jean-François Lyotard. El gobierno de Quebec me pidió un informe sobre el saber… y terminé inventando una época 📚" },
    { yo: [
      { t: "¿Cuál época?", r: "La posmoderna: la de la incredulidad ante los metarrelatos, esas grandes historias que lo explicaban y justificaban todo 📖" },
      { t: "¿Qué es un metarrelato?", r: "«La razón nos hará libres», «la ciencia traerá la felicidad», «la historia avanza hacia la emancipación»… Promesas totales 🌍" }
    ] },
    { f: "Después de las guerras mundiales, los campos de exterminio y los gulags, ¿quién puede creer en esas promesas sin dudar? 🕳️" },
    { yo: [
      { t: "¿Y qué queda?", r: "Muchos pequeños relatos, juegos de lenguaje distintos que no se pueden unificar. Wittgenstein estaría contento 🎲" },
      { t: "¿Eso es bueno o malo?", r: "Las dos cosas. Riesgo: que el saber solo se mida por si sirve y se vende. Oportunidad: respetar la diferencia ⚖️" }
    ] },
    { f: "Mi consejo: desconfía de quien te ofrece una sola historia que lo explica todo 🧐" }
  ],
  baudrillard: [
    { f: "Bienvenido al desierto de lo real. Soy Jean Baudrillard. ¿Qué es más real: tu cara en el espejo o tu foto con filtro? 🪞" },
    { yo: [
      { t: "El espejo", r: "¿Seguro? Muchos se sienten más «ellos mismos» en la foto. La copia empieza a valer más que el original 📸" },
      { t: "La foto", r: "Ya ves: lo simulado se vuelve más real que lo real. Lo llamo hiperrealidad 🌐" }
    ] },
    { f: "Un simulacro es una copia sin original. Disneylandia se presenta como imaginaria para que creamos que el resto del país es real 🎢" },
    { yo: [
      { t: "¿Y las noticias?", r: "Vivimos los acontecimientos como imágenes. Por eso provoqué diciendo que la Guerra del Golfo «no tuvo lugar»: la vimos como un espectáculo en la televisión 📺" },
      { t: "¿Y Matrix?", r: "La película puso mi libro en pantalla. Pero creo que no me entendió: ahí todavía hay una realidad afuera. Yo no estoy tan seguro 😏" }
    ] },
    { f: "El simulacro nunca oculta la verdad: es la verdad la que oculta que no hay ninguna. Piénsalo la próxima vez que hagas scroll 🌀" }
  ],
  bauman: [
    { f: "Hola, soy Zygmunt Bauman. Mi abuelo tuvo un oficio para toda la vida. ¿Tú sabes en qué trabajarás dentro de diez años? 💧" },
    { yo: [
      { t: "Ni idea", r: "No te preocupes: casi nadie lo sabe. Vivimos en una modernidad líquida, donde nada conserva su forma por mucho tiempo 🌊" },
      { t: "Sí, ya lo tengo claro", r: "¡Qué bien! Pero prepárate: ese trabajo puede cambiar varias veces. Lo sólido se derrite rápido hoy 🧊" }
    ] },
    { f: "Antes: un empleo, una pareja, una ciudad para toda la vida. Ahora: contratos temporales, amores que se conectan y desconectan, identidades que se rediseñan 🔄" },
    { yo: [
      { t: "¿Y no es más libre?", r: "Hay más libertad, sí. Pero también miedo, soledad e incertidumbre. Y los más pobres son los que menos flotan en lo líquido 🛟" },
      { t: "¿Y el amor?", r: "En la era de las redes, las relaciones se vuelven «conexiones»: fáciles de hacer y de deshacer con un clic. ¿Eso es amor? 💔" }
    ] },
    { f: "No te pido volver a lo sólido. Te pido cuidar lo que de verdad importa en medio de la corriente 🫶" }
  ],
  han: [
    { f: "Hola. Soy Byung-Chul Han. Te escribo desde mi jardín en Berlín, sin redes sociales. ¿Cuántas notificaciones tienes ahora? 🔋" },
    { yo: [
      { t: "Muchas", r: "Exceso de estímulos, exceso de comunicación. Es la violencia de la positividad: no te prohíben nada, te saturan 📳" },
      { t: "Pocas", r: "Bien. Pero quizás sientes otra presión: rendir, ser tu mejor versión, nunca parar 🏃" }
    ] },
    { f: "Foucault describió una sociedad que decía «¡debes!». La de hoy dice «¡tú puedes!». Suena mejor… pero produce agotamiento, depresión y burnout 😮‍💨" },
    { yo: [
      { t: "¿Por qué?", r: "Porque ya no te explota un amo: te explotas a ti mismo creyendo que eres libre. Eres verdugo y víctima a la vez 🔁" },
      { t: "¿Qué hago?", r: "Recupera la contemplación, el aburrimiento profundo, el tiempo libre de verdad. Aprende a decir que no 🌿" }
    ] },
    { f: "Fin del fanzine. De Horkheimer a mí: pensar críticamente es la forma más profunda de cuidar tu libertad ✊" }
  ]
};

const AVATARES = ["✊", "🔍", "📺", "👼", "🕊️", "🛒", "🗣️", "✒️", "👁️", "🧩", "🎭", "📚", "🪞", "💧", "🔋", "📰"];
