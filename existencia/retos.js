// EXISTENCIA · Preguntas, intuiciones previas y lecturas.
// Cada reto: [pregunta, respuesta correcta, tres distractores, explicación]. La app baraja las opciones.
const RETOS = {
husserl: [
["¿Qué pide «a las cosas mismas»?", "Describir la experiencia antes de explicarla", "Comprar menos objetos y vivir con sencillez", "Estudiar solo lo que se puede medir y pesar", "Tocar las cosas para saber si son reales", "Primero mirar bien; las teorías, después."],
["¿Qué hace la epojé?", "Deja en suspenso si el mundo existe", "Demuestra que el mundo no existe", "Niega todo lo que dicen los sentidos", "Detiene por completo el pensamiento", "No niega ni afirma. ¿Recuerdas a los escépticos de ATARAXÍA? La palabra es suya."],
["¿En qué se diferencia de la duda de Descartes?", "En que no busca probar, sino describir", "En que desconfía más de los sentidos", "En que termina negando la conciencia", "En que solo se aplica a las matemáticas", "Se fija en cómo se nos da lo que aparece."],
["¿Qué es la intencionalidad?", "Que la conciencia siempre apunta a algo", "Que hacemos las cosas a propósito", "Que la buena intención es lo que cuenta", "Que se puede leer la mente de los otros", "No es «hacer algo con intención»."],
["¿Cuál descripción es más fenomenológica?", "«La espera se me alarga y miro la puerta»", "«Esperé en total cuarenta y siete minutos»", "«La espera se debe a la hormona del estrés»", "«Esperar es una pérdida de tiempo»", "Cuenta cómo se vive. La segunda mide, la tercera explica, la cuarta juzga."]
],
stein: [
["¿Qué es la empatía para Edith Stein?", "Captar lo que vive otro como suyo", "Sentir exactamente lo mismo que otro", "Imaginar que yo soy la otra persona", "Tener lástima de la persona que sufre", "Su tristeza se me da como suya, no como mía."],
["En un concierto todos gritan y tú gritas. ¿Qué es?", "Contagio", "Empatía", "Epojé", "Compasión", "El grito pasa a ser mío sin captar a nadie en particular."],
["¿Dónde veo la tristeza de una amiga?", "En su rostro y en sus gestos", "En una deducción que hago después", "En la descripción de un manual", "En ninguna parte: es invisible", "El cuerpo expresa. No la deduzco como un detective."],
["¿Qué cierra la puerta a la empatía?", "Decir «yo sé perfectamente lo que sientes»", "Preguntar «¿quieres que hablemos de eso?»", "Decir «no imagino lo difícil que debe ser»", "Quedarse a su lado un rato sin decir nada", "Borra la diferencia: el otro deja de ser otro."],
["¿Por qué no llegó a ser profesora universitaria?", "Porque la rechazaron por ser mujer", "Porque prefirió dedicarse a la política", "Porque Husserl reprobó su trabajo", "Porque no quiso terminar la tesis", "Reclamó, y el ministerio le dio la razón en principio, pero siguió sin plaza."]
],
heidegger: [
["¿Quién es el «se» de «se dice», «se usa»?", "Todos y nadie en particular", "La persona con más autoridad", "El propio Heidegger en su cabaña", "Un grupo secreto que decide", "Lo impersonal decide y nadie responde."],
["¿Para qué sirve saber que vamos a morir?", "Para tomar en serio la vida como propia", "Para no hacer ningún plan a futuro", "Para vivir con miedo todos los días", "Para dejar de preocuparse por los demás", "Nadie puede morir por mí; tampoco vivir por mí."],
["¿Qué es el Dasein?", "El ente que se pregunta por el ser", "El alma separada de su cuerpo", "El mundo visto desde ninguna parte", "El nombre alemán de la muerte", "«Ser-ahí»: nosotros."],
["Fue rector con los nazis. ¿Qué postura es más rigurosa?", "Leerlo sin callar su responsabilidad", "Leerlo sin mencionar el asunto", "Quemar sus libros para siempre", "Justificarlo: solo cumplía órdenes", "Arendt y Levinas, judíos y lectores suyos, pensaron con él y contra él."],
["Usas el celular sin pensar en él hasta que se daña. ¿Qué quiere mostrar?", "Que vivimos primero entre útiles, no entre objetos", "Que la tecnología siempre termina por fallar", "Que las cosas no existen si no las miramos", "Que habría que volver a vivir sin aparatos", "Solo al romperse lo miramos como «cosa». Heidegger pone el ejemplo del martillo."]
],
cuerpo: [
["«Tengo un cuerpo». ¿Qué corregiría Merleau-Ponty?", "«Soy mi cuerpo»", "«Tengo un alma»", "«Pienso, luego existo»", "«El cuerpo me tiene»", "No soy un piloto dentro de una nave."],
["Escribes en el celular sin mirar las teclas. ¿Quién «sabe»?", "El cuerpo, por el hábito", "La mente, que calcula cada letra", "El celular, que adivina todo", "Nadie: es una casualidad", "Es un saber que no pasa por reglas pensadas."],
["¿Qué enseñan los miembros fantasma?", "Que el cuerpo vivido no es solo el cuerpo físico", "Que los médicos se equivocan al operar", "Que el alma sale del cuerpo herido", "Que los pacientes mienten sobre su dolor", "Se siente un brazo que ya no está."],
["¿Contra quién discute sobre todo?", "Contra Descartes", "Contra Husserl", "Contra Cézanne", "Contra Camus", "Contra la división entre mente y máquina."],
["Una bailadora de cumbia y un manual de pasos. ¿Qué sabe ella que el manual no?", "Lo que solo se comprende moviéndose", "El nombre exacto de todos los pasos", "La historia completa de la cumbia", "La distancia en centímetros de cada paso", "Percibir y moverse ya es comprender."]
],
sartre: [
["El cortapapeles y el ser humano. ¿Qué los diferencia?", "Nosotros existimos antes de tener una definición", "Nosotros servimos para muchas más cosas que él", "El cortapapeles existe y nosotros no del todo", "El cortapapeles fue inventado por los franceses", "Existencia antes que esencia."],
["¿Por qué «condenados» a ser libres?", "Porque no podemos dejar de elegir", "Porque la libertad es un castigo de Dios", "Porque la policía vigila lo que hacemos", "Porque ser libre siempre termina mal", "No elegimos nacer, pero después todo lo que hacemos es nuestro."],
["«Yo soy así, no puedo cambiar». ¿Qué diría?", "Que es una excusa", "Que es una verdad profunda", "Que depende del horóscopo", "Que la naturaleza manda", "Somos lo que hacemos con nosotros."],
["Quien nace en la pobreza no elige igual. ¿Qué objeción plantea?", "Que la libertad tiene condiciones sociales", "Que los pobres no tienen responsabilidad", "Que Sartre no conocía ningún café", "Que solo los ricos pueden ser filósofos", "Beauvoir y Merleau-Ponty la plantearon. Sartre matizó sus ideas después."],
["¿Por qué al elegir para mí elijo una imagen de lo humano?", "Porque muestro qué me parece valioso", "Porque los demás tienen que copiarme", "Porque mis actos quedan grabados", "Porque la ley es igual para todos", "Se parece a la pregunta de Kant: ¿y si todos lo hicieran?"]
],
mirada: [
["¿Qué es la mala fe?", "Mentirse a uno mismo para no ser libre", "Engañar a los demás para sacar ventaja", "No creer en la existencia de Dios", "Hacer daño a propósito a un amigo", "En la mentira común engaño a otro; aquí, a mí."],
["¿En qué falla el camarero?", "En actuar como si solo pudiera ser eso", "En atender mal a los clientes del café", "En querer cambiar de trabajo pronto", "En no usar el uniforme que le dieron", "Se esconde en el papel."],
["Te descubren mirando por una cerradura. ¿Qué te revela la vergüenza?", "Que existo también para la mirada de otro", "Que mirar por las cerraduras es ilegal", "Que los demás son mejores que yo", "Que siempre hay alguien vigilándonos", "Soy visto y no controlo lo que el otro ve."],
["¿Qué quiso decir con «el infierno son los otros»?", "Que es un infierno vivir del juicio ajeno", "Que las demás personas son malvadas", "Que es mejor vivir solo en una isla", "Que los muertos se quedan en un salón", "Él mismo aclaró en 1965 que se había entendido mal."],
["Borras una foto porque tuvo pocos «me gusta». ¿Con qué idea se relaciona?", "Dependo de la mirada de los otros", "Existo antes de tener una esencia", "Pongo el mundo entre paréntesis", "Me rebelo contra el absurdo", "¿Quién decide entonces si la foto valía?"]
],
beauvoir: [
["«No se nace mujer: se llega a serlo». ¿Qué afirma?", "Que lo «femenino» se aprende en una sociedad", "Que no hay ninguna diferencia corporal", "Que las niñas no son personas todavía", "Que cada mujer decide todo desde cero", "No niega el cuerpo: niega que dicte un destino."],
["¿Qué significa que la mujer sea «la Otra»?", "Que se la define a partir del hombre", "Que es una persona desconocida", "Que tiene otra manera de pensar", "Que vive siempre en otro lugar", "Él sería lo normal; ella, lo secundario."],
["¿Cuál frase muestra lo que Beauvoir critica?", "«Conduce bien para ser mujer»", "«Conduce mejor que su hermano»", "«Conduce con mucha prudencia»", "«Aprendió a conducir a los veinte»", "Pone al hombre como la medida."],
["¿Cómo aplica la idea de Sartre?", "Si no hay esencia fija, tampoco esencia femenina", "Si todos son libres, nadie está oprimido hoy", "Si la existencia es absurda, da igual ser mujer", "Si los otros son el infierno, es mejor estar sola", "Y añade algo: la situación social pesa sobre la libertad."],
["¿Qué condición material pide para la libertad?", "La independencia económica", "La soltería obligatoria", "La vida en una gran ciudad", "La renuncia a tener amigos", "Sin dinero propio es difícil decidir."]
],
camus: [
["¿Qué es el absurdo?", "El choque entre pedir sentido y no recibir respuesta", "La certeza de que el mundo es malo y nos odia", "La idea de que todo lo que hacemos es ridículo", "El castigo que los dioses dieron a los humanos", "No está solo en el mundo ni solo en mí, sino entre los dos."],
["¿Por qué hay que imaginar a Sísifo feliz?", "Porque hace suya la tarea con lucidez", "Porque un día la roca se quedará arriba", "Porque no se da cuenta de su castigo", "Porque los dioses terminarán perdonándolo", "«La lucha misma hacia las cumbres…»."],
["«Me rebelo, luego somos». ¿Qué añade a Descartes?", "Que al decir no defiendo algo de todos", "Que pensar es inútil si no se protesta", "Que solo los rebeldes existen de verdad", "Que nadie puede existir sin enemigos", "Del yo al nosotros."],
["¿Aconseja Camus rendirse?", "No: propone vivir con más pasión y lucidez", "Sí: porque nada tiene sentido al final", "No: porque existe un sentido oculto", "Sí: Sísifo se sienta y deja la roca", "El mito de Sísifo es un libro contra la rendición."],
["Un profesor corrige, y cada mes llegan más trabajos. ¿Qué haría de él un Sísifo feliz?", "Encontrar valor en lo que hace cada vez", "Pensar solo en que un día se jubilará", "Hacer su trabajo sin prestar atención", "Convencerse de que no hay más trabajos", "Camus pensaba también en los obreros de una fábrica. ¿Basta con eso, o hay rocas que conviene cambiar?"]
],
unamuno: [
["¿Por dónde debe empezar la filosofía?", "Por la persona de carne y hueso", "Por la definición de «humanidad»", "Por las leyes de la lógica", "Por la historia de Grecia", "La que nace, sufre y muere."],
["¿Cuál es el sentimiento trágico?", "Querer vivir siempre y no poder probarlo", "Llorar con las tragedias en el teatro", "Saber que España perdió sus colonias", "Creer sin ninguna duda en la otra vida", "Razón y corazón en lucha, sin que gane ninguno."],
["¿Qué pasa en Niebla?", "Un personaje visita a su autor para discutir", "Un viajero se pierde en la niebla del monte", "Un autor olvida cómo termina su novela", "Un filósofo descubre que nunca ha nacido", "¿Y si también nosotros fuéramos personajes?"],
["«Venceréis, pero no convenceréis». ¿Cómo la citas?", "Como frase atribuida por testimonios posteriores", "Como cita exacta de la grabación del discurso", "Como una frase de su novela Niebla", "Como un invento sin ninguna relación con él", "Lo que dijo exactamente se discute."],
["¿Qué diferencia hay entre vencer y convencer?", "Una usa la fuerza y otra da razones", "Una es de guerra y otra de comercio", "Una es rápida y otra es imposible", "Ninguna: las dos logran lo mismo", "También en una discusión de curso."]
],
ortega: [
["¿Qué es la circunstancia?", "Todo lo que me rodea y me toca vivir", "Un accidente que pasa por casualidad", "La opinión que otros tienen de mí", "El plan que tengo para el futuro", "País, época, cuerpo, familia, idioma."],
["¿Cómo sigue la frase «yo soy yo y mi circunstancia»?", "«…y si no la salvo a ella no me salvo yo»", "«…y por eso no soy responsable de nada»", "«…y el resto del mundo no me importa»", "«…y nadie puede escapar de su destino»", "La segunda parte se olvida y cambia el sentido: es una tarea, no una excusa."],
["Desde el balcón y desde la calle, el desfile se ve distinto. ¿Qué diría Ortega?", "Que las dos vistas son partes de la verdad", "Que solo es verdadera la vista de arriba", "Que ninguna de las dos vistas es real", "Que cada uno inventa su propio desfile", "Perspectivismo no es «todo vale»: el desfile es uno."],
["¿Quién es el hombre-masa?", "Quien no se exige y quiere imponerse", "Quien es pobre y vive en la ciudad", "Quien va a un estadio con mucha gente", "Quien trabaja en una fábrica grande", "Es una actitud, no una clase social: puede tener doctorado."],
["¿Qué es el raciovitalismo?", "La razón al servicio de la vida", "La vida al servicio de la razón", "El rechazo de toda razón", "La razón de los que viven más", "Ni razón pura ni pura espontaneidad."]
],
zambrano: [
["¿Qué es la razón poética?", "Una razón que acoge también intuición y sueño", "Una manera de escribir filosofía con rimas", "Una defensa de los poetas contra Platón", "Una técnica para memorizar poemas largos", "Más amplia, no menos rigurosa."],
["¿Quién había expulsado a los poetas de su ciudad ideal?", "Platón", "Aristóteles", "Epicuro", "Sócrates", "En la República. Zambrano reabre el caso."],
["«Al claro del bosque no se llega buscando». ¿Qué actitud pide?", "Saber esperar y escuchar", "Correr para llegar antes", "Usar un mapa muy preciso", "No salir nunca al bosque", "Hay cosas que aparecen cuando dejamos de forzarlas."],
["¿Cómo marcó el exilio su pensamiento?", "Pensó en quienes quedan sin un lugar propio", "Dejó de escribir durante cuarenta y cinco años", "Empezó a escribir solamente en francés", "Olvidó por completo a su maestro Ortega", "México, Cuba, Puerto Rico, Roma, el Jura…"],
["¿Cuál tema pide razón poética más que cálculo?", "Entender un duelo", "Medir un terreno", "Pagar un impuesto", "Arreglar un motor", "Los otros piden técnica. Aunque un buen mecánico también intuye."]
],
arendt: [
["¿Qué encontró Arendt en el juicio?", "Un burócrata que no pensaba lo que hacía", "Un monstruo que disfrutaba de la crueldad", "Un inocente condenado por error", "Un filósofo que justificaba el mal", "Por eso habló de «banalidad»."],
["¿Dice que el mal fue poca cosa?", "No: banal era el autor, no el crimen", "Sí: lo llama banal porque fue pequeño", "No: porque niega que hubiera crímenes", "Sí: porque Eichmann solo escribía cartas", "Merecía la condena, escribió. Comprender no es justificar."],
["«Yo solo reenvié el mensaje». ¿Qué te preguntaría?", "¿Pensaste a quién le hacía daño?", "¿A cuántas personas se lo enviaste?", "¿Quién fue el primero en escribirlo?", "¿Desde qué aplicación lo reenviaste?", "No pensar también es una responsabilidad."],
["¿Qué han discutido historiadores posteriores?", "Que Eichmann era más fanático de lo que mostró", "Que el juicio nunca se celebró en Jerusalén", "Que Arendt no asistió a ninguna sesión", "Que los campos de exterminio no existieron", "Bettina Stangneth estudió sus escritos en Argentina. La idea de Arendt puede servir aunque el ejemplo se discuta. Negar el Holocausto es falso."],
["¿Qué es el «derecho a tener derechos»?", "Pertenecer a una comunidad que te reconozca", "Tener más derechos que los extranjeros", "Pagar para recibir una nacionalidad", "Conocer de memoria la Constitución", "Vivió 18 años sin nacionalidad."]
],
natalidad: [
["¿Cuál es una «acción» en su sentido?", "Hablar en la asamblea para cambiar una regla", "Barrer la casa antes de que lleguen visitas", "Fabricar una mesa que durará muchos años", "Preparar el almuerzo como todos los días", "Barrer y cocinar son labor; la mesa, trabajo."],
["¿Por qué piensa desde el nacimiento?", "Porque cada persona puede comenzar algo nuevo", "Porque la muerte no es un tema para filósofos", "Porque los niños son mejores que los adultos", "Porque quería que hubiera más nacimientos", "Responde a Heidegger, que pensó desde la muerte."],
["¿Para qué sirve el perdón?", "Para no quedar atrapados en lo que pasó", "Para olvidar todo lo que nos hicieron", "Para que no haya nunca ningún castigo", "Para quedar por encima del que se equivocó", "Perdonar no borra: permite empezar. En Colombia esa pregunta es muy concreta."],
["¿Y la promesa?", "Da algo de seguridad al futuro", "Elimina por completo el azar", "Obliga a los demás a obedecernos", "Sirve para ganar unas elecciones", "Islas de certeza en un mar incierto."],
["¿Por qué la acción necesita a otros?", "Porque aparece y tiene sentido entre muchos", "Porque uno solo se cansa demasiado pronto", "Porque la ley prohíbe actuar en solitario", "Porque los otros harán el trabajo difícil", "Pluralidad: no «el ser humano», sino los seres humanos."]
],
levinas: [
["¿Qué dice el rostro del otro?", "«No me matarás»", "«Conócete a ti mismo»", "«Atrévete a saber»", "«Yo soy tu espejo»", "Antes de cualquier ley escrita."],
["¿Por qué el otro es «infinito»?", "Porque desborda lo que pienso de él", "Porque hay infinitas personas en el mundo", "Porque su alma no puede morir nunca", "Porque es más grande que yo", "Ninguna etiqueta lo agota."],
["En un pie de foto pone «un migrante más». ¿Qué diría Levinas?", "Que se borró un rostro", "Que la foto tiene poca luz", "Que faltan datos estadísticos", "Que la frase está mal escrita", "La categoría tapa a la persona."],
["¿Qué diferencia hay entre su mirada y la de Sartre?", "En Sartre el otro me juzga; en Levinas me llama", "En Sartre el otro me ayuda; en Levinas me vigila", "En Sartre no hay otros; en Levinas hay demasiados", "Ninguna: los dos hablan de la vergüenza", "De la vergüenza a la responsabilidad."],
["¿Qué objeción se le hace a una responsabilidad sin límites?", "También hay terceros: ¿a quién ayudo primero?", "Nadie tiene un rostro igual al de otra persona", "Levinas tradujo a Husserl antes de criticarlo", "La ética no se puede escribir en un libro", "Por eso él mismo añade la justicia, que compara y reparte."]
]
};

const PREVIAS = {
husserl: {p: "¿Has mirado de verdad algo que ves todos los días?", o: ["Sí", "Creo que no", "Voy a probarlo hoy"]},
stein: {p: "¿Puedes saber lo que siente otra persona?", o: ["Sí", "No", "Me acerco, pero no del todo"]},
heidegger: {p: "¿Cuánto de lo que haces es porque «todo el mundo lo hace»?", o: ["Casi nada", "Bastante", "Más de lo que creía"]},
cuerpo: {p: "¿Dónde estás tú: en la cabeza o en todo el cuerpo?", o: ["En la cabeza", "En todo el cuerpo", "En ninguna parte en concreto"]},
sartre: {p: "¿Ya eres alguien o te estás haciendo?", o: ["Ya soy", "Me estoy haciendo", "Las dos cosas"]},
mirada: {p: "¿Eres igual cuando nadie te ve?", o: ["Sí", "No", "Casi"]},
beauvoir: {p: "¿Quién te enseñó cómo «debe ser» una mujer o un hombre?", o: ["La familia", "Los medios y las redes", "Nadie, es natural"]},
camus: {p: "¿La vida tiene un sentido?", o: ["Sí, uno dado", "No", "El que yo le dé"]},
unamuno: {p: "¿Te gustaría vivir para siempre?", o: ["Sí", "No", "Depende de cómo"]},
ortega: {p: "¿Serías tú si hubieras nacido en otro país?", o: ["Sí", "No", "Una parte de mí"]},
zambrano: {p: "¿Entiendes cosas que no puedes explicar?", o: ["Sí", "No", "Con la música, sí"]},
arendt: {p: "¿Puede una persona normal hacer algo terrible?", o: ["Sí", "No", "Si deja de pensar"]},
natalidad: {p: "¿Puede una sola persona empezar algo que cambie el mundo?", o: ["Sí", "No", "Solo con otras"]},
levinas: {p: "¿Eres responsable de un desconocido?", o: ["Sí", "No", "Si lo tengo delante, sí"]}
};

const LECTURAS = [
{id: "sisifo", t: "La vuelta de Sísifo", d: "La hora de la conciencia", emo: "🪨",
 x: "Los dioses condenaron a Sísifo a empujar sin descanso una roca hasta la cima de una montaña, desde donde volvía a caer por su propio peso. A Camus le interesa el regreso: Sísifo baja con paso lento hacia el tormento cuyo fin no conocerá. Esa hora, que vuelve siempre igual que su desdicha, es la hora de la conciencia. En cada instante en que deja la cima, Sísifo es superior a su destino.\n«La lucha misma hacia las cumbres basta para llenar un corazón de hombre. Hay que imaginar a Sísifo feliz».",
 f: "Paráfrasis de Camus, El mito de Sísifo (1942), con sus dos últimas frases citadas en español para esta app.",
 q: [
 ["¿Qué momento le interesa más a Camus?", "La bajada, mientras vuelve a buscar la roca", "La subida, mientras empuja con todas sus fuerzas", "El instante en que los dioses lo condenan", "El día en que la roca se queda en la cima", "«A Camus le interesa el regreso».", 1],
 ["¿Por qué es «superior a su destino»?", "Porque lo conoce y no se engaña", "Porque es más fuerte que la roca", "Porque logra escapar de los dioses", "Porque descansa mientras baja", "La clave es «la hora de la conciencia».", 2],
 ["¿Qué objeción es más seria para aplicarlo a un trabajo injusto?", "Que puede llevar a aceptar rocas que deberíamos quitar", "Que las rocas de las montañas pesan menos de lo que dice", "Que Sísifo es un personaje de un mito y no una persona", "Que Camus nunca trabajó cargando piedras en una montaña", "El propio Camus escribió después El hombre rebelde.", 3]]},
{id: "ordenes", t: "Yo solo hacía mi trabajo", d: "Pensar o cumplir", emo: "📎",
 x: "Oficina de Admisiones, colegio imaginario. Una circular ordena: «No recibir solicitudes de estudiantes sin documentos». Llega una niña migrante con su abuela.\nMarta, secretaria: «La norma es la norma. Yo no la hice».\nJulio, secretario: «Déjeme anotar su nombre. No puedo inscribirla hoy, pero voy a escribir a la rectora que esta circular deja por fuera a una niña, y le digo a quién acudir».\nLos dos trabajan en la misma oficina, con el mismo sueldo y la misma circular.",
 f: "Situación inventada para esta app. En Colombia, la educación es un derecho fundamental de los niños (artículo 44 de la Constitución), sin distinción de nacionalidad.",
 q: [
 ["¿Qué hacen los dos ese día?", "Ninguno inscribe a la niña", "Los dos rompen la circular", "Marta la inscribe y Julio no", "Julio la inscribe y Marta no", "«No puedo inscribirla hoy», dice Julio.", 1],
 ["¿Para qué dice el texto que tienen el mismo sueldo y la misma circular?", "Para mostrar que la diferencia está en pensar", "Para mostrar que los dos ganan muy poco", "Para mostrar que la rectora es muy estricta", "Para mostrar que los dos hicieron lo mismo", "Mismas condiciones, distinta actitud.", 2],
 ["¿Qué diría un lector cuidadoso de Arendt sobre Marta?", "Que no es Eichmann, pero que obedecer sin pensar es un riesgo", "Que es igual de culpable que Eichmann y merece el mismo castigo", "Que no hizo nada malo, porque quien obedece nunca es responsable", "Que es una persona malvada que odia a los niños migrantes", "Comparar no es igualar. La idea sirve para alertar, no para insultar.", 3]]},
{id: "camarero", t: "El papel perfecto", d: "¿Mala fe o buen trabajo?", emo: "🎭",
 x: "Sebas es capitán del equipo, «el fuerte». Nunca dice que algo le duele. Cuando su abuelo murió, volvió a entrenar al día siguiente. «Es que yo soy así», explica, y sonríe con la sonrisa de siempre.\nUn día su hermana le pregunta: «¿Así cómo? ¿Quién lo decidió?». Sebas abre la boca para dar la respuesta de siempre. Por primera vez no le sale.",
 f: "Relato inventado para esta app, a partir de la idea de mala fe de Sartre.",
 q: [
 ["¿Qué frase usa Sebas para explicarse?", "«Es que yo soy así»", "«Hoy no quiero entrenar»", "«¿Quién lo decidió?»", "«Me duele mucho»", "Es la excusa que critica Sartre.", 1],
 ["¿Qué sugiere que la respuesta «no le sale»?", "Que empieza a verse como alguien que elige", "Que está enfermo y perdió la voz", "Que no quiere hablar con su hermana", "Que ya no le gusta jugar al fútbol", "Se abre una grieta en el papel.", 2],
 ["¿Qué diferencia hay entre tener un papel y la mala fe?", "En la mala fe olvido que podría ser de otra manera", "En la mala fe hago mi trabajo con mucho cuidado", "En la mala fe miento a los demás sobre mi sueldo", "Ninguna: todo papel social es siempre una mentira", "Ser capitán no es el problema. Creer que solo se puede ser eso, sí.", 3]]},
{id: "comienzo", t: "Lo que nadie esperaba", d: "Arendt y los milagros humanos", emo: "🌱",
 x: "Si miramos solo las probabilidades, todo lo nuevo parece imposible hasta que ocurre. Arendt escribe que cada recién llegado posee la capacidad de comenzar algo nuevo, es decir, de actuar. Por eso, dice, el hecho de la natalidad es el milagro que salva al mundo de su ruina normal. No habla de magia. Una maestra abre una biblioteca en un garaje. Unos vecinos se sientan a hablar después de años de no saludarse. Nadie lo había calculado. Tampoco nadie puede saber cómo terminará.",
 f: "Texto didáctico de esta app a partir de La condición humana (1958), cap. I y V. Los ejemplos son nuestros.",
 q: [
 ["¿Qué ejemplos de comienzo da el texto?", "Una biblioteca y una conversación entre vecinos", "Un nacimiento y una ceremonia religiosa", "Un cálculo de probabilidades y una apuesta", "Una elección y una nueva Constitución", "Son pequeños y cotidianos a propósito.", 1],
 ["¿Por qué aclara «no habla de magia»?", "Para que «milagro» se entienda como algo humano", "Para que el lector deje de creer en los milagros", "Para mostrar que Arendt era una persona muy seria", "Para decir que la biblioteca nunca existió", "Milagro es aquí lo inesperado que empezamos.", 2],
 ["¿Qué riesgo de la acción reconoce el propio texto?", "Que no controlamos adónde llevará lo que empezamos", "Que cuesta demasiado dinero abrir una biblioteca", "Que los vecinos no quieren hablar unos con otros", "Que las probabilidades siempre terminan cumpliéndose", "Por eso Arendt habla de perdón y de promesa.", 3]]}
];

for (const k in RETOS) RETOS[k] = RETOS[k].map(([p, a, b, c, d, e]) => ({p, o: [a, b, c, d], r: 0, e}));
LECTURAS.forEach(l => l.q = l.q.map(([p, a, b, c, d, e, n]) => ({p, o: [a, b, c, d], r: 0, e, c: n})));
