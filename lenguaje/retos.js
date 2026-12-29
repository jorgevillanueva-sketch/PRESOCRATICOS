// LENGUAJE · Preguntas, intuiciones previas y lecturas.
// Cada reto: [pregunta, respuesta correcta, tres distractores, explicación]. La app baraja las opciones.
const RETOS = {
frege: [
["Lucero de la mañana y lucero de la tarde. ¿Qué comparten?", "La referencia", "El sentido", "El sonido", "La definición", "Las dos nombran a Venus."],
["¿Por qué «el lucero de la mañana es el de la tarde» enseña algo?", "Porque une dos sentidos de un mismo objeto", "Porque repite dos veces la misma palabra", "Porque nombra dos planetas diferentes", "Porque los poetas la usaban con frecuencia", "«A es A» no informa. «A es B» puede ser un descubrimiento."],
["«Gabo» y «el autor de Cien años de soledad». ¿Qué relación tienen?", "Misma referencia, distinto sentido", "Mismo sentido, distinta referencia", "Mismo sentido y misma referencia", "Distinto sentido y distinta referencia", "Alguien puede conocer uno y no el otro."],
["¿Qué es el sentido?", "El modo de presentar un objeto", "La imagen que tengo en mi mente", "La emoción que produce una palabra", "La intención oculta de quien habla", "Las imágenes son privadas; el sentido se puede compartir."],
["Frege escribió opiniones antisemitas en su diario. ¿Qué hacemos con su lógica?", "Se evalúa aparte, sin ocultar el dato", "Se rechaza, porque su autor era así", "Se acepta y se guarda silencio del resto", "Se corrige para que no sea antisemita", "La lógica no depende de su vida, y su vida no se borra por su lógica."]
],
russell: [
["«El actual rey de Francia es calvo». Según Russell, la frase es…", "falsa", "verdadera", "sin sentido", "una pregunta", "Afirma que hay un rey, y no lo hay."],
["¿Cuántas cosas dice en realidad esa frase?", "Tres: hay uno, es uno solo y es calvo", "Una: que cierto rey no tiene pelo", "Dos: que hay reyes y que hay calvos", "Ninguna: porque no se puede analizar", "La gramática las esconde en una sola."],
["«Mi novio imaginario es alto». ¿Qué trampa ayuda a ver Russell?", "Que nombrar algo no prueba que exista", "Que las personas altas no son reales", "Que las mentiras no tienen gramática", "Que los adjetivos siempre son falsos", "La forma de la frase no garantiza el objeto."],
["El barbero afeita solo a quienes no se afeitan a sí mismos. ¿Quién lo afeita a él?", "No hay respuesta: ese barbero no puede existir", "Se afeita él mismo, porque es el único barbero", "Lo afeita otro barbero de un pueblo cercano", "Nadie lo afeita, y por eso tiene barba", "Si se afeita, no debe; si no se afeita, debe. La descripción se contradice."],
["Estuvo preso a los 89 años. ¿Por qué?", "Por protestar contra las armas nucleares", "Por escribir que Dios no existe", "Por negarse a pagar sus impuestos", "Por atacar al rey de Francia", "En 1961. En 1918 lo fue por pacifista."]
],
tractatus: [
["¿Cómo funciona el lenguaje según el Tractatus?", "Como un retrato de los hechos", "Como un juego con muchas reglas", "Como un contrato entre personas", "Como una red de creencias", "Los juegos llegarán después."],
["¿Qué queda fuera de lo que se puede decir?", "La ética y el sentido de la vida", "Las leyes de la física de Newton", "Las descripciones de un paisaje", "Las frases que resultan ser falsas", "Una frase falsa sí tiene sentido: retrata algo posible."],
["¿Pensaba que la ética no importa?", "No: era lo más importante, pero se muestra", "Sí: por eso recomienda callar sobre ella", "No: por eso escribió un tratado de moral", "Sí: solo le interesaba la ingeniería", "El Círculo de Viena lo leyó de otra manera."],
["«Los límites de mi lenguaje son los límites de mi mundo». ¿Cuál lectura abusa de la frase?", "«Quien habla dos idiomas vive en dos planetas»", "«Solo puedo pensar lo que se puede decir»", "«Lo que se puede decir tiene un límite lógico»", "«El lenguaje y el mundo tienen la misma forma»", "La frase habla de lógica, no de motivar a estudiar idiomas, aunque se use así."],
["¿Qué hizo cuando creyó resolver la filosofía?", "La dejó y se fue a enseñar a niños", "Fundó una universidad en Viena", "Escribió la segunda parte del libro", "Se dedicó a la política en Londres", "Volvió en 1929 para criticarse a sí mismo."]
],
viena: [
["¿Cuándo tiene significado una frase, según el Círculo?", "Si se puede verificar o es analítica", "Si la dice un científico con título", "Si la mayoría de la gente la entiende", "Si está escrita en un buen alemán", "Lo demás no sería falso, sino sin sentido."],
["¿Cuál frase rechazaría?", "«La Nada nada»", "«La Luna es de queso»", "«2 + 2 = 4»", "«En Bogotá llueve»", "La segunda es falsa, pero se puede comprobar."],
["¿Qué problema tiene el criterio de verificación?", "Que él mismo no se puede verificar", "Que solo funciona con la física", "Que ya lo había usado Aristóteles", "Que nadie sabe quién lo propuso", "Tampoco es verdad por definición. ¿Entonces no tiene sentido?"],
["¿A quién se parece su confianza en la ciencia?", "A Comte", "A Pascal", "A Kierkegaard", "A Zambrano", "Por eso se llama positivismo lógico."],
["¿Por qué se dispersó el grupo?", "Por la persecución de los nazis", "Por una pelea sobre el Tractatus", "Porque resolvieron todos los enigmas", "Porque la universidad cerró por falta de dinero", "Sus ideas viajaron con ellos al exilio."]
],
juegos: [
["Para saber qué significa «parche», ¿qué aconseja?", "Mirar cómo se usa la palabra", "Buscar la esencia de lo «parche»", "Preguntar a la Real Academia", "Traducirla primero al alemán", "En Colombia: grupo de amigos, plan, y también parche de tela."],
["¿Qué tienen en común todos los juegos?", "Nada único: se parecen como una familia", "Que siempre hay un ganador y un perdedor", "Que todos se juegan con más de una persona", "Que todos sirven para divertirse", "Piensa en un solitario, en una ronda infantil o en un torneo."],
["«¡Agua!» puede ser un pedido, un aviso o una respuesta. ¿Qué muestra?", "Que el sentido depende del juego en que se usa", "Que las palabras cortas no significan nada", "Que falta un verbo para que la frase sea correcta", "Que el agua es distinta según quien la nombra", "Una palabra, muchos usos."],
["¿Qué critica de su propio Tractatus?", "Reducir el lenguaje a describir hechos", "Haber hablado demasiado de los juegos", "Decir que hay un lenguaje privado", "Escribir las frases sin numerarlas", "También saludamos, prometemos, rezamos, bromeamos."],
["¿Por qué no hay lenguaje privado?", "Porque sin otros no hay regla que corregir", "Porque los secretos siempre se descubren", "Porque nadie habla consigo mismo nunca", "Porque la ley prohíbe inventar idiomas", "Si solo yo decido, creer que acierto y acertar serían lo mismo."]
],
austin: [
["¿Cuál es un enunciado realizativo?", "«Te pido perdón»", "«Ayer pidió perdón»", "«Pedir perdón cuesta»", "«Nadie pide perdón»", "Al decirlo, lo hago. Las otras describen."],
["Un niño dice «los declaro marido y mujer» en un juego. ¿Por qué no los casa?", "Porque falta autoridad y contexto", "Porque pronunció mal las palabras", "Porque la frase es falsa", "Porque olvidó decir la fecha", "El acto falla: es «desafortunado», no falso."],
["«Hay un perro bravo», y tú te detienes asustado. ¿Cuál es el acto perlocutivo?", "Haberte asustado", "Haber advertido", "Haber hablado", "Haber mentido", "Ilocutivo: advertir. Perlocutivo: el efecto que produce."],
["Prometo pagarte y no pienso hacerlo. ¿Qué diría Austin?", "Que prometí, pero es un abuso de la promesa", "Que no prometí, porque mentía al hablar", "Que la promesa es falsa como una noticia", "Que solo cuenta lo que pensaba en silencio", "La promesa se hizo y me obliga. Eso protege a quien confió."],
["¿Por qué importa esto en internet?", "Porque un insulto no solo dice: también hace", "Porque las redes tienen mala ortografía", "Porque escribir no es un acto de habla", "Porque los emojis no significan nada", "Amenazar, humillar, disculparse: son acciones."]
],
grice: [
["—¿Vienes a la fiesta? —Mañana tengo examen. ¿Qué entendiste?", "Que no va, aunque no lo dijo", "Que quiere cambiar de tema", "Que la fiesta es un examen", "Que no oyó la pregunta", "Implicatura: suponemos que la respuesta es pertinente."],
["—¿Sabes qué hora es? —Sí. ¿Por qué suena mal?", "No da la información que se necesita", "No dice la verdad sobre la hora", "No es una frase correcta en español", "No está claro quién habla con quién", "Máxima de cantidad."],
["Sale mal y dices: «¡Qué brillante idea!». ¿Qué máxima rompes a propósito?", "Cualidad", "Modo", "Relación", "Cantidad", "Digo lo que no creo, y lo notas: ironía."],
["Una noticia dice: «El alcalde no estaba borracho hoy». ¿Qué insinúa?", "Que otros días sí lo está", "Que nunca toma licor", "Que hoy no fue a trabajar", "Que el periodista es su amigo", "Se puede hacer daño con una frase verdadera."],
["¿Se puede negar una implicatura?", "Sí: «no dije eso», aunque se entendiera", "No: lo que se insinúa queda probado", "Sí: porque insinuar nunca comunica nada", "No: porque todo está dicho en la frase", "Por eso la publicidad y la política la usan tanto."]
],
anscombe: [
["Un hombre bombea agua envenenada y lo sabe. ¿Qué hace?", "Varias acciones, según cómo se describa", "Una sola: mover el brazo arriba y abajo", "Ninguna: solo cumple con su trabajo", "Tantas acciones como personas haya en la casa", "«Solo movía el brazo» es verdad y no lo excusa."],
["¿Por qué se opuso al doctorado de Truman?", "Porque ordenó matar a inocentes como medio", "Porque no tenía estudios de filosofía", "Porque prefería a otro candidato inglés", "Porque perdió la guerra contra Japón", "Hiroshima y Nagasaki."],
["«Así terminó antes la guerra». ¿Qué respondería?", "Que un buen fin no permite matar inocentes", "Que habría que contar mejor los muertos", "Que el fin de la guerra no era importante", "Que nadie sabía que la bomba explotaría", "Critica el consecuencialismo, palabra que ella acuñó."],
["¿A quién recuerda su «nunca»?", "A Kant", "A Bentham", "A Spencer", "A Maquiavelo", "Aunque ella criticó también a Kant y prefirió a Aristóteles."],
["Rompes un vaso jugando y dices «no fue mi intención». ¿Qué pregunta ayuda a aclararlo?", "¿Sabías que podía pasar y seguiste?", "¿Cuánto costaba el vaso que rompiste?", "¿Quién más estaba jugando contigo?", "¿Alguien te vio en ese momento?", "No querer algo no es lo mismo que no saberlo."]
],
popper: [
["¿Cuándo es científica una teoría?", "Cuando se podría demostrar falsa", "Cuando ya se demostró verdadera", "Cuando explica todo lo que ocurre", "Cuando la acepta la mayoría", "Tiene que arriesgarse."],
["¿Cuál predicción es más arriesgada?", "«Mañana a las 3:15 habrá un eclipse»", "«Pronto tendrás una noticia importante»", "«Lloverá o no lloverá esta semana»", "«Alguien que conoces piensa en ti»", "Si a las 3:15 no hay eclipse, falló. Las otras nunca fallan."],
["¿Por qué un cisne negro vale más que mil blancos?", "Porque uno solo basta para refutar", "Porque los cisnes negros son más raros", "Porque mil cisnes nadie los puede contar", "Porque los blancos pueden estar pintados", "Ya lo sospechaba Bacon."],
["«Popper permite prohibir a quien piense distinto». ¿Qué dice de verdad la paradoja de la tolerancia?", "Que se limite a los que usan la fuerza y rechazan discutir", "Que se prohíban las ideas que a la mayoría le molestan", "Que se tolere todo, incluso la violencia contra otros", "Que los intolerantes sean siempre los del otro partido", "Prefiere combatirlas con argumentos; el límite es para quien responde con violencia. Un meme muy difundido lo simplifica."],
["Un experimento falla. ¿Abandona siempre el científico su teoría?", "No: puede haber fallado otra cosa", "Sí: un fallo basta y hay que empezar", "No: las teorías nunca se abandonan", "Sí: pero solo si es una teoría antigua", "Quine y Kuhn insistirán en esto."]
],
kuhn: [
["¿Qué es un paradigma?", "El marco que comparte una comunidad científica", "Una teoría que todavía no se ha comprobado", "Un aparato que permite ver cosas nuevas", "Un científico que sirve de ejemplo a los demás", "Teorías, métodos, ejemplos y valores."],
["¿Qué es una anomalía?", "Algo que no encaja en el paradigma", "Un científico que no sigue las normas", "Un error al copiar los resultados", "Una enfermedad de laboratorio", "Cuando se acumulan, llega la crisis."],
["El dibujo que es pato y es conejo. ¿Para qué sirve?", "Para mostrar que se puede ver lo mismo de otro modo", "Para mostrar que los científicos inventan los datos", "Para mostrar que los animales evolucionan rápido", "Para mostrar que los dibujos no son útiles en ciencia", "Las líneas no cambian; cambia lo que vemos."],
["¿Dice Kuhn que la ciencia es solo una opinión?", "No: resuelve problemas cada vez mejor", "Sí: cada quien elige su paradigma", "No: porque la ciencia nunca cambia", "Sí: por eso no hay que estudiarla", "Él rechazó esa lectura. Cambiar no es ser arbitrario."],
["¿En qué discrepa de Popper?", "La ciencia normal no vive intentando refutarse", "La ciencia normal rechaza todos los experimentos", "La ciencia avanza sin que existan las teorías", "La ciencia debe verificar en vez de refutar", "La mayor parte del tiempo se resuelven problemas dentro del marco."]
],
quine: [
["¿A qué compara el conocimiento?", "A una red que toca la experiencia en los bordes", "A una escalera que se sube peldaño a peldaño", "A un edificio sobre un cimiento que no se mueve", "A una bodega donde se guardan datos sueltos", "En el centro, lógica y matemáticas."],
["El termómetro marca 60 °C en una nevera. ¿Qué cambias primero?", "La creencia en ese termómetro", "Las leyes de la termodinámica", "Las reglas de la aritmética", "La idea de que existen las neveras", "Tocamos primero los bordes de la red."],
["¿Qué significa «ningún enunciado es inmune a la revisión»?", "Que todo podría cambiar si hiciera falta", "Que todo es falso y no hay nada seguro", "Que hay que cambiar de ideas a diario", "Que los científicos no revisan bien", "Podría, no que convenga hacerlo sin razones."],
["«Gavagai», dice alguien al pasar un conejo. ¿Qué problema muestra?", "Que un gesto no fija una única traducción", "Que hay lenguas sin palabras para animales", "Que los exploradores no saben de conejos", "Que solo se puede traducir el latín", "¿Conejo, parte de conejo, conejear?"],
["Un conspiranoico ajusta todo para no cambiar su idea. ¿Qué enseña eso sobre la red?", "Que siempre se puede salvar una creencia, pero a un costo", "Que su idea tiene que ser verdadera porque resiste todo", "Que las creencias no tienen ninguna relación entre ellas", "Que los experimentos sirven para demostrar cualquier idea", "Quine pide preferir la red más simple y la que menos deforma lo demás."]
],
turing: [
["¿Por qué cambia la pregunta «¿pueden pensar?» por un juego?", "Porque «pensar» es difícil de definir", "Porque los juegos son más divertidos", "Porque ya sabía que la respuesta es sí", "Porque las máquinas no saben jugar", "Lo reemplaza por algo que se puede probar."],
["¿Qué pasa si la máquina supera el juego?", "Conversa de forma que no se distingue", "Demuestra que tiene sentimientos", "Demuestra que es más inteligente", "Aprende a jugar al ajedrez sola", "Qué conclusión sacar es justo lo que se discute."],
["¿Qué es la máquina de Turing?", "Un modelo abstracto de todo cálculo", "El aparato alemán que cifraba mensajes", "El primer teléfono con pantalla táctil", "Un robot que se construyó en 1936", "Enigma era la máquina de los nazis."],
["Su país lo condenó por ser homosexual y en 2009 pidió perdón. ¿Qué clase de acto fue pedirlo?", "Un acto de habla: algo que se hace al decirlo", "Una descripción de lo que pasó en los años 50", "Una implicatura que nadie logró entender", "Una frase sin sentido, pues no se verifica", "¿Basta con las palabras? Austin preguntaría si se cumplen las condiciones."],
["Un chatbot dice «te entiendo». ¿Qué conviene recordar?", "Que hablar bien no prueba que entienda", "Que las máquinas nunca dan datos útiles", "Que siempre responde una persona oculta", "Que si lo dice, tiene que ser verdad", "Ni probado que sí ni probado que no. Sigue Searle."]
],
searle: [
["¿Qué le falta a la persona en la habitación?", "Comprender lo que significan los símbolos", "Un libro con instrucciones más completas", "Rapidez para devolver las respuestas", "Permiso para salir de la habitación", "Tiene sintaxis, no semántica."],
["¿Contra quién se dirige?", "Contra la idea de que simular es pensar", "Contra el uso de computadores en la escuela", "Contra la dificultad de escribir en chino", "Contra la teoría de los actos de habla", "Contra la IA «fuerte»."],
["«La persona no entiende, pero el sistema completo sí». ¿Qué es esto?", "Una de las réplicas más conocidas", "La conclusión a la que llega Searle", "Una frase sacada del libro chino", "Un resumen del test de Turing", "Searle respondió: si memorizo todo el libro, tampoco entiendo."],
["Memorizas fórmulas y apruebas sin saber qué significan. ¿Qué eres?", "Un poco como la habitación china", "Un poco como el cisne de Popper", "Un poco como el rey de Francia", "Un poco como la red de Quine", "¿Cómo podría notarlo tu profe?"],
["¿Demuestra el argumento que ninguna máquina pensará jamás?", "No: dice que seguir un programa no basta", "Sí: y casi todos los filósofos lo aceptan", "No: porque Searle creía que ya piensan", "Sí: porque solo los humanos son materia", "Searle pensaba que el cerebro causa la mente y no excluía otras «máquinas» con los mismos poderes."]
],
rawls: [
["¿Qué ignoro detrás del velo?", "Qué lugar me tocará en la sociedad", "Qué reglas de justicia son posibles", "Cómo funcionan la economía y la política", "Que las personas tienen necesidades", "Sé cosas generales; no sé quién seré."],
["¿Por qué elegiría reglas que protejan al más pobre?", "Porque podría ser yo", "Porque lo manda la religión", "Porque los pobres son más", "Porque es lo más barato", "La ignorancia nos obliga a ser imparciales."],
["Un salario muy alto para una cirujana, ¿es justo según Rawls?", "Si mejora también la situación de los que tienen menos", "Nunca: la justicia exige que todos ganen lo mismo", "Siempre: cada uno merece todo lo que logre cobrar", "Solo si ella nació en una familia que era pobre", "Principio de diferencia, con igualdad de oportunidades."],
["¿Qué le critica al utilitarismo?", "Que sacrifica a unos por la suma total", "Que no le importa la felicidad de nadie", "Que piensa demasiado en los más pobres", "Que defiende los derechos sin excepción", "No toma en serio que somos personas distintas."],
["Robert Nozick objetó: si lo gané limpiamente, ¿por qué quitármelo? ¿Qué valor defiende?", "La propiedad y la libertad individual", "La felicidad del mayor número", "La igualdad total de los ingresos", "La tradición de cada comunidad", "Anarquía, Estado y utopía, 1974. El debate está en cada reforma tributaria."]
]
};

const PREVIAS = {
frege: {p: "¿Dos nombres de lo mismo dicen siempre lo mismo?", o: ["Sí", "No", "Depende"]},
russell: {p: "«El rey de Colombia es calvo». ¿Verdadero o falso?", o: ["Falso", "Ni lo uno ni lo otro", "La pregunta está mal hecha"]},
tractatus: {p: "¿Hay cosas importantes que no se pueden decir?", o: ["Sí", "No", "Se muestran de otra forma"]},
viena: {p: "Si algo no se puede comprobar, ¿tiene sentido hablar de ello?", o: ["Sí", "No", "Depende de qué sea"]},
juegos: {p: "¿Quién decide lo que significa una palabra?", o: ["El diccionario", "Quienes la usan", "Quien la inventó"]},
austin: {p: "¿Decir algo puede ser hacer algo?", o: ["Sí", "No", "Solo a veces"]},
grice: {p: "«No digo nada…». ¿Eso ya dice algo?", o: ["Sí", "No", "Depende del tono"]},
anscombe: {p: "¿El fin justifica los medios?", o: ["Sí", "No", "Depende del fin"]},
popper: {p: "¿Qué enseña más?", o: ["Acertar", "Equivocarse y corregir", "Las dos cosas"]},
kuhn: {p: "¿Avanza la ciencia sumando verdades?", o: ["Sí, una tras otra", "No, a veces cambia todo", "Un poco de las dos"]},
quine: {p: "¿Hay algo en lo que jamás cambiarías de idea?", o: ["Sí", "No", "Me costaría mucho"]},
turing: {p: "¿Puede pensar una máquina?", o: ["Sí", "No", "Depende de qué sea pensar"]},
searle: {p: "¿Se puede responder bien sin entender?", o: ["Sí", "No", "Me ha pasado"]},
rawls: {p: "Si no supieras quién vas a ser, ¿qué país elegirías?", o: ["El más rico", "El más igualitario", "El más libre"]}
};

const LECTURAS = [
{id: "chat", t: "Conversación con una máquina", d: "¿Entiende o encaja palabras?", emo: "🤖",
 x: "—Hoy se murió mi perro.\n—Lamento mucho tu pérdida. Perder a un compañero así es muy doloroso.\n—¿Tú sabes lo que es perder a alguien?\n—No tengo experiencias como las tuyas. Aprendí a responder a partir de muchos textos escritos por personas.\n—Entonces, ¿por qué me ayudó lo que dijiste?\nLa pantalla tardó un segundo. —Quizá porque esas palabras las escribió antes alguien que sí lo sabía.",
 f: "Diálogo inventado para esta app.",
 q: [
 ["¿De dónde dice la máquina que aprendió?", "De muchos textos escritos por personas", "De sus propias experiencias de dolor", "De un perro que tuvo hace tiempo", "De una conversación anterior contigo", "Lo dice en su segunda respuesta.", 1],
 ["¿Qué efecto tiene la última respuesta?", "Lleva el sentido de las palabras a quienes las vivieron", "Demuestra que la máquina siente lo mismo que una persona", "Muestra que la persona no necesitaba ningún consuelo", "Cambia de tema para no tener que contestar la pregunta", "Ni presume de sentir ni niega que el consuelo exista.", 2],
 ["¿Qué diría Searle de esta conversación?", "Que la máquina acierta sin comprender lo que dice", "Que la máquina comprende, porque responde con amabilidad", "Que la persona se equivoca al tener un perro como amigo", "Que las palabras no pueden ayudar a nadie que sufre", "Es la habitación china con otro decorado. ¿Le crees?", 3]]},
{id: "velo", t: "El curso sin nombres", d: "Repartir sin saber quién eres", emo: "🎭",
 x: "La profe propuso un juego: «Van a escribir las reglas del curso para el próximo año. Pero habrá un sorteo: a cada quien le tocará ser otra persona. Puede ser quien vive más lejos, quien no oye bien, quien trabaja por la tarde o quien siempre saca cinco».\nHubo un silencio. Camilo borró su primera propuesta, «el que llegue tarde no entra», y preguntó: «¿Y si me toca vivir en la vereda?».",
 f: "Situación inventada para esta app, inspirada en Rawls, Una teoría de la justicia, § 24.",
 q: [
 ["¿Qué regla borró Camilo?", "La de no dejar entrar a quien llegue tarde", "La de sortear quién será cada persona", "La de trabajar por las tardes", "La de sacar siempre cinco", "Está entre comillas.", 1],
 ["¿Para qué sirve el sorteo en el juego de la profe?", "Para que nadie haga reglas a su medida", "Para que gane el que tenga más suerte", "Para que todos lleguen a clase temprano", "Para que Camilo pierda la discusión", "Es el velo de ignorancia.", 2],
 ["¿Qué objeción se puede hacer al juego?", "Que a lo mejor imaginarse ser otro no basta para conocerlo", "Que un sorteo da siempre la razón a los que son mayoría", "Que en un curso no hacen falta reglas de ninguna clase", "Que Camilo no debió cambiar de opinión delante de todos", "¿No habría que preguntarle también a quien vive en la vereda? Habermas diría que sí.", 3]]},
{id: "carta", t: "Una recomendación muy educada", d: "Lo que se dice al callar", emo: "✉️",
 x: "Señores Universidad del Río:\nRecomiendo a Tomás Gil para el puesto de profesor de filosofía. El señor Gil tiene una letra muy clara y siempre llegó puntual a mis clases. Saluda con cortesía.\nAtentamente,\nDra. Luz Peña.",
 f: "Carta inventada para esta app a partir de un ejemplo clásico de Grice (Lógica y conversación).",
 q: [
 ["¿Qué cualidades menciona la carta?", "Letra clara, puntualidad y cortesía", "Buena memoria y capacidad de análisis", "Conocimiento de Grice y puntualidad", "Experiencia como profesor y cortesía", "Ninguna es sobre filosofía.", 1],
 ["¿Qué comunica sin decirlo?", "Que no es buen candidato para enseñar filosofía", "Que es el mejor estudiante que ha tenido", "Que ella no conoce a Tomás Gil en persona", "Que la universidad tiene ya otro profesor", "Falta lo que se esperaba: máxima de cantidad.", 2],
 ["Tomás reclama: «Usted no dijo nada malo de mí». ¿Qué respuesta es más completa?", "Es verdad, pero lo que se calla también comunica", "Es verdad, así que la carta le ayudará a conseguir el puesto", "Es falso, porque llamar cortés a alguien es un insulto", "Es falso, porque la carta dice que no sabe filosofía", "Distingue lo dicho de lo implicado. ¿Habría sido más honesto decirlo?", 3]]},
{id: "horoscopo", t: "La teoría que nunca pierde", d: "Popper contra lo que explica todo", emo: "🔮",
 x: "—Eres de Escorpio: eres muy intenso.\n—Pero si soy tranquilísimo.\n—Claro, porque lo reprimes. Típico de Escorpio.\n—¿Y si fuera intenso de vez en cuando?\n—Ahí te sale el Escorpio.\n—Dime algo que yo pudiera hacer y que te mostrara que te equivocas.\n—… Preguntar eso es muy de Escorpio.",
 f: "Diálogo inventado para esta app.",
 q: [
 ["¿Cómo explica que él sea tranquilo?", "Diciendo que reprime su intensidad", "Diciendo que en realidad es de Libra", "Diciendo que no se conoce muy bien", "Diciendo que hoy no hay luna llena", "«Claro, porque lo reprimes».", 1],
 ["¿Qué pide la pregunta sobre equivocarse?", "Un hecho que podría refutar la idea", "Una prueba más a favor de la idea", "Una disculpa por haberlo ofendido", "Una definición de la palabra «intenso»", "Es la pregunta de Popper.", 2],
 ["¿Por qué que lo explique todo es un defecto?", "Porque si nada puede contradecirla, no informa de nada", "Porque una buena teoría tiene que ser difícil de entender", "Porque los horóscopos se publican también en los periódicos", "Porque la astronomía es una ciencia más antigua", "Una teoría arriesgada prohíbe que pasen ciertas cosas.", 3]]}
];

for (const k in RETOS) RETOS[k] = RETOS[k].map(([p, a, b, c, d, e]) => ({p, o: [a, b, c, d], r: 0, e}));
LECTURAS.forEach(l => l.q = l.q.map(([p, a, b, c, d, e, n]) => ({p, o: [a, b, c, d], r: 0, e, c: n})));
