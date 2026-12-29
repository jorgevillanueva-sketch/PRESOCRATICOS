// GEIST · Preguntas, intuiciones previas y lecturas.
// Cada reto: [pregunta, respuesta correcta, tres distractores, explicación]. La app baraja las opciones.
const RETOS = {
schiller: [
["¿Qué une el impulso de juego?", "La sensibilidad y la razón", "El deber y la obediencia", "El trabajo y el descanso", "El arte y el dinero", "Vivir y sentir, por un lado; orden y ley, por otro."],
["¿Qué le critica Schiller a la moral de Kant?", "Que parte al ser humano en dos", "Que da demasiada importancia al arte", "Que permite mentir por conveniencia", "Que confunde lo bello con lo útil", "La razón contra los sentimientos. Quiere reconciliarlos."],
["¿Cuál es «juego» en el sentido de Schiller?", "Improvisar música por gusto con unos amigos", "Apostar dinero esperando ganar un premio", "Repetir un nivel solo para no perder la racha", "Entrenar a la fuerza porque lo ordena el entrenador", "Actividad libre y creativa, sin coacción."],
["¿Por qué pensaba en educar el corazón después del Terror?", "Porque cambiar las leyes no basta si no cambian las personas", "Porque el arte sirve para olvidar los problemas de la política", "Porque las revoluciones se hacen mejor con canciones patrióticas", "Porque los artistas deben gobernar en lugar de los políticos", "Una libertad sin personas libres puede volverse violencia."],
["Una app da puntos para que estudies. ¿Qué preguntaría Schiller?", "¿Lo haces por gusto o solo por los puntos?", "¿Cuántos puntos hacen falta para ganar?", "¿Quién va primero en la clasificación?", "¿Se puede jugar también sin conexión a internet?", "Si solo quedan los puntos, el juego dejó de ser libre."]
],
jena: [
["¿Qué simboliza la flor azul?", "El anhelo de lo infinito", "La victoria sobre Napoleón", "La ciencia de las minas", "La amistad con Kant", "Se busca siempre y nunca se posee del todo."],
["¿Por qué escribían en fragmentos?", "Porque la verdad completa nunca se alcanza", "Porque el papel era muy caro en Jena", "Porque la censura quemaba los libros largos", "Porque escribían solo para sus alumnos", "La forma dice algo del fondo."],
["¿Qué es la «sinfilosofía»?", "Pensar en comunidad, entre amigos", "Vivir sin ninguna filosofía", "Poner filosofía a una sinfonía", "Estudiar a los filósofos en silencio", "El prefijo «sin-» significa aquí «con», como en «sinfonía»."],
["«Buscamos lo incondicionado y siempre encontramos solo cosas». ¿Qué expresa?", "Un deseo de absoluto que nada concreto llena", "Un rechazo de los bienes que se compran", "Una queja por la falta de libros en Jena", "Una regla de la ciencia experimental moderna", "«Unbedingte» contiene «Dinge», cosas."],
["Novalis se comprometió con una niña de 12 años. ¿Cómo leer el dato hoy?", "Conocer la época sin dejar de juzgarlo", "Aceptarlo, porque antes todo era distinto", "Callarlo, para no dañar su poesía", "Dejar de leer a todos los románticos", "Comprender no es justificar."]
],
holderlin: [
["¿Con quiénes compartió habitación en Tubinga?", "Con Hegel y Schelling", "Con Kant y Fichte", "Con Goethe y Schiller", "Con Novalis y Schlegel", "Los tres admiraban Grecia y la Revolución francesa."],
["«Donde hay peligro, crece también lo que salva». ¿Cuál es un buen ejemplo?", "Una crisis lleva a un barrio a organizarse", "Una persona se arriesga para ser famosa", "Un paraguas evita que alguien se moje", "Un premio recompensa al más valiente", "En el mismo lugar de la amenaza nace la respuesta."],
["¿Qué hizo la familia Zimmer?", "Lo cuidó en su casa durante décadas", "Lo encerró para que no escribiera más", "Publicó sus poemas y ganó mucho dinero", "Lo llevó de viaje a conocer Grecia", "Un carpintero y su familia, durante 36 años."],
["El «árbol de la libertad» de los tres amigos. ¿Qué sabemos?", "Que es una leyenda sin documentos", "Que se conserva todavía en Tubinga", "Que lo contó Hegel en la Fenomenología", "Que lo mandó cortar Napoleón", "Muy repetida no significa probada."],
["¿Qué veía en la Grecia antigua?", "Una unidad con la naturaleza que se perdió", "Una sociedad sin dioses ni templos", "Un modelo de ejército para Alemania", "Un lugar al que era mejor no volver", "Es una Grecia idealizada: también tenía esclavos."]
],
fichte: [
["¿Qué es el No-Yo?", "El límite con que choca el Yo", "La parte malvada de cada persona", "Un amigo que no nos comprende", "La vida que hay después de morir", "El mundo, los obstáculos, lo que resiste."],
["«La filosofía que eliges depende de la persona que eres». ¿Qué sugiere?", "Que al pensar se compromete la vida entera", "Que todas las filosofías son igual de falsas", "Que la filosofía se hereda de los padres", "Que basta con hacer un test de personalidad", "Un sistema no es «un mueble muerto»."],
["No hay libertad sin obstáculos. ¿Cuál ejemplo lo ilustra?", "La escaladora que crece gracias a la pared", "El niño al que le resuelven todas las tareas", "El río que se detiene al llegar a la presa", "La piedra que cae siempre hacia abajo", "El límite es la ocasión de actuar."],
["¿Por qué dejó Jena en 1799?", "Porque lo acusaron de ateísmo", "Porque perdió su voz en una clase", "Porque Napoleón cerró la ciudad", "Porque Kant pidió que lo echaran", "Identificaba a Dios con el orden moral del mundo."],
["¿Qué dice Fichte sobre los demás?", "Que me hago libre si otros me reconocen", "Que son solo un obstáculo para mi libertad", "Que no puedo saber si existen de verdad", "Que debo vencerlos para ser yo mismo", "Hegel desarrollará la idea en el amo y el esclavo."]
],
nacion: [
["¿Qué propuso para la educación?", "Que fuera para todos, sin distinción de clase", "Que la pagaran las familias más ricas", "Que se diera solo en los cuarteles", "Que se limitara a leer y a escribir", "Era una idea avanzada para su época."],
["¿Dónde está el peligro de los Discursos?", "En creer que un pueblo es superior a otros", "En querer que los niños aprendan haciendo", "En hablar en público durante una ocupación", "En defender la lengua que se habla en casa", "Querer lo propio no exige despreciar lo ajeno."],
["¿Es Fichte culpable del nazismo?", "No, pero algunas de sus ideas sirvieron para él", "Sí, porque fundó el partido en Berlín", "No, y sus textos no contienen nada criticable", "Sí, porque Hitler asistió a sus discursos", "Murió en 1814. Ni culpable directo ni inocente de todo: hay que leer con cuidado."],
["¿Cuál frase es patriotismo sin exclusión?", "Quiero a mi país y quiero que sea más justo", "Mi país vale más que todos los que lo rodean", "Los extranjeros no pueden comprender mi cultura", "Quien critica a mi país es un enemigo", "La primera admite la crítica y no rebaja a nadie."],
["«Nuestra lengua es pura; las demás se mezclaron». ¿Qué responde la lingüística?", "Que ninguna lengua es superior ni pura", "Que el latín es la única lengua pura", "Que solo son puras las lenguas antiguas", "Que las lenguas mezcladas son peores", "El español mezcla latín, árabe, quechua, náhuatl, taíno…"]
],
schelling: [
["¿Qué le reprocha a Fichte?", "Reducir la naturaleza a un obstáculo", "Darle demasiado valor al arte", "Creer que los animales piensan", "Escribir en latín y no en alemán", "Para Schelling, la naturaleza está viva."],
["«La naturaleza es espíritu visible». ¿Qué relación propone?", "Naturaleza y espíritu son dos caras de lo mismo", "El espíritu fabrica la naturaleza como un reloj", "La naturaleza es una ilusión del espíritu", "El espíritu y la naturaleza son enemigos", "¿Te recuerda a Spinoza? También a él lo leyó."],
["¿Por qué es tan importante el arte?", "Porque une lo consciente y lo inconsciente", "Porque enseña a copiar con exactitud la naturaleza", "Porque distrae de los problemas difíciles", "Porque es más fácil que la filosofía", "La artista hace más de lo que se propone."],
["Se quiere convertir un río en canal. ¿Qué pregunta nace de Schelling?", "¿El río es solo un recurso o tiene vida propia?", "¿Cuántos barcos pasarán al día por el canal?", "¿Qué empresa ofrece el precio más bajo?", "¿En qué año se terminarían las obras?", "En Colombia, la Corte reconoció al río Atrato como sujeto de derechos (T-622 de 2016)."],
["«La noche en la que todas las vacas son negras». ¿Qué critica Hegel?", "Un Absoluto en el que no se distingue nada", "Una filosofía que solo habla de animales", "Un poema de Hölderlin sobre el campo", "Una clase que se dio sin encender las velas", "Si todo es uno, ¿qué explica las diferencias?"]
],
humboldt: [
["¿Qué muestra su cuadro del Chimborazo?", "Cómo cambian las plantas con la altura", "Cómo se escala un volcán en invierno", "Dónde se encontraban las minas de oro", "Quiénes vivían en las ciudades andinas", "Los pisos térmicos que conoces bien."],
["¿Qué descubrió sobre los bosques en Venezuela?", "Que talarlos altera el agua y el clima", "Que crecen más rápido si se queman", "Que no tienen relación con los lagos", "Que solo sirven para sacar madera", "Lo observó en el lago de Valencia."],
["¿Qué tenía de romántico este científico?", "Unía la medida exacta con el asombro", "Prefería imaginar las plantas a medirlas", "Escribía solamente poemas de amor", "Rechazaba los instrumentos modernos", "Ciencia y belleza no se excluían."],
["«Humboldt descubrió América para la ciencia». ¿Qué matiz hace falta?", "Que aprendió mucho de sabios de aquí", "Que nunca llegó a salir de Europa", "Que la ciencia no estudia continentes", "Que Colón ya había medido el Chimborazo", "Mutis, Caldas y los guías indígenas sabían cosas que él no."],
["¿A quién visitó en Santafé en 1801?", "A Mutis", "A Bolívar", "A Nariño", "A Goethe", "A Bolívar lo conoció en París en 1804. De Mutis y Caldas hablamos en LUCES."]
],
stael: [
["¿Qué hizo Napoleón con De Alemania?", "Mandó destruir la primera edición", "La tradujo para leerla a sus soldados", "Le dio a la autora un premio", "La publicó con su propio nombre", "En 1810. Salió en Londres en 1813."],
["¿Por qué un libro sobre poesía asustaba a un emperador?", "Porque elogiaba a otro pueblo y a la libertad", "Porque contaba secretos de su ejército", "Porque estaba escrito en una clave secreta", "Porque proponía elegir a una emperatriz", "La policía lo consideró «antifrancés»."],
["¿Qué es una mediadora cultural?", "Quien hace comprensible una cultura a otra", "Quien decide qué cultura es la mejor", "Quien vende objetos de otros países", "Quien arregla los pleitos entre vecinos", "Traducir, explicar, invitar."],
["¿Qué dice su salón de Coppet sobre la historia de las ideas?", "Que también se piensa fuera de la universidad", "Que solo los nobles pueden tener ideas", "Que las mujeres no publicaban nunca libros", "Que los filósofos necesitan un castillo", "Como el convento de sor Juana o las cartas de Isabel."],
["¿Quién haría hoy algo parecido a De Alemania?", "Quien explica en español la música coreana y su contexto", "Quien prohíbe en su colegio la música de otros países", "Quien copia una canción extranjera sin decir de quién es", "Quien solo escucha los éxitos que le propone una aplicación", "Acercar lo ajeno, con respeto y con criterio."]
],
dialectica: [
["¿Qué significa Aufhebung?", "Suprimir, conservar y elevar a la vez", "Destruir algo para empezar de cero", "Volver al punto donde todo comenzó", "Escoger entre dos cosas la mejor", "La flor supera al capullo y lo conserva."],
["«Tesis, antítesis, síntesis» es de Hegel. ¿Verdadero?", "No: viene de Fichte y se le atribuyó después", "Sí: es el título de su primer libro", "Sí: así empieza la Fenomenología", "No: la inventó Marx para burlarse de él", "Una de las atribuciones falsas más repetidas en los manuales."],
["A los 8 años creías todo lo que decían tus padres; a los 13, nada; hoy distingues. ¿Por qué es dialéctico?", "Porque la última etapa conserva algo de las otras", "Porque los hijos siempre terminan obedeciendo", "Porque la última etapa borra las anteriores", "Porque se eligió un punto medio entre las dos", "No es un promedio: es una posición más rica."],
["«Lo verdadero es el todo». ¿Qué error evita?", "Juzgar una parte sacada de su contexto", "Creer que existen verdades parciales", "Estudiar un tema durante demasiado tiempo", "Pensar que las cosas cambian con los años", "Como un video de diez segundos sin lo que pasó antes."],
["¿Cuál es una buena crítica a la dialéctica?", "Puede hacer pasar por necesario lo que fue injusto", "Está escrita en alemán y no en una lengua clásica", "Habla de flores en lugar de hablar de filosofía", "Solo se aplica a las plantas que dan frutos", "«Era una etapa necesaria», se dirá. ¿También para las víctimas?"]
],
napoleon: [
["¿Qué cuenta la Fenomenología del espíritu?", "El viaje de la conciencia hasta el saber", "La vida de Napoleón desde su infancia", "Las batallas de Prusia contra Francia", "Las apariciones de espíritus en Jena", "Fenomenología: estudio de lo que aparece."],
["¿Qué es la «astucia de la razón»?", "Que las pasiones sirven a fines más grandes", "Que los inteligentes engañan a los demás", "Que Napoleón ganaba con trucos militares", "Que la razón nunca se equivoca cuando calcula", "Los individuos buscan lo suyo y, sin saberlo, mueven la historia."],
["¿Qué idea de Smith se le parece?", "La mano invisible", "El espectador imparcial", "La división del trabajo", "La simpatía", "También allí el interés propio produce algo no buscado."],
["¿Por qué admiraba Hegel a Napoleón?", "Veía en él ideas de la Revolución en marcha", "Le había dado un buen puesto en la universidad", "Era un gran lector de la Fenomenología", "Quería que quemara la ciudad de Jena", "Un código común, el fin de privilegios feudales… y cañones."],
["¿Qué respondería una campesina de Jena cuya casa fue saqueada?", "¿Mi dolor cuenta en tu historia universal?", "¿En qué página de tu libro aparece mi casa?", "¿Cuánto mide el caballo del emperador?", "¿Quién ganó la batalla del día siguiente?", "Hegel llamó a la historia un «matadero». Walter Benjamin le pedirá mirar a los vencidos."]
],
amo: [
["¿Por qué queda insatisfecho el amo?", "Lo reconoce alguien a quien él desprecia", "Tiene que trabajar más que el esclavo", "Perdió la lucha y no quiere admitirlo", "No le alcanza el dinero para comprar más", "Un aplauso forzado no vale."],
["¿Cómo se forma el esclavo?", "Transformando el mundo con su trabajo", "Imitando los gustos y modales del amo", "Obedeciendo hasta que lo premien", "Leyendo a escondidas a los filósofos", "Ve en su obra lo que es capaz de hacer."],
["¿Justifica este pasaje la esclavitud?", "No: muestra que esa relación fracasa", "Sí: dice que el trabajo forzado es bueno", "Sí: porque el amo ganó la lucha", "No: porque nunca hubo esclavos reales", "La libertad solo se logra entre iguales."],
["Una influenciadora compra seguidores falsos. ¿Qué diría Hegel?", "Que ese reconocimiento no la puede llenar", "Que así vence a sus rivales en la lucha", "Que tener muchos seguidores es la forma de ser libre", "Que el número prueba que es reconocida", "Hace falta que el otro sea libre y me reconozca de verdad."],
["Buck-Morss relaciona el pasaje con Haití. ¿Qué valor tiene su tesis?", "Es una hipótesis discutida y sugerente", "Es un hecho que Hegel dejó por escrito", "Es falsa: no había periódicos en Jena", "Es una novela sin relación con la historia", "Leía noticias sobre Haití, pero no lo menciona en el pasaje."]
],
historia: [
["¿Cuál es el hilo de la historia, según Hegel?", "La conciencia de la libertad", "El aumento de la riqueza", "La sucesión de las guerras", "El avance de la técnica", "Uno, algunos, todos."],
["¿Por qué en Grecia solo «algunos» son libres?", "Porque había esclavos y otros excluidos", "Porque los griegos no conocían la libertad", "Porque gobernaba siempre un solo rey", "Porque la mayoría prefería obedecer", "También las mujeres quedaban fuera de la ciudadanía."],
["Hegel dejó a África y a los pueblos de América fuera de la historia. ¿Qué responde Dussel?", "Que es eurocentrismo y no historia universal", "Que tenía razón, pero debió decirlo mejor", "Que Europa no ha hecho ningún aporte", "Que la historia no se puede estudiar", "Tomó por universal lo que era su punto de vista."],
["¿Cómo se usa a Hegel contra Hegel?", "Exigiendo que «todos» signifique todos", "Repitiendo sus lecciones sin cambiar nada", "Prohibiendo la lectura de sus libros", "Cambiando la palabra «libertad» por «orden»", "Lo mismo hizo Olympe de Gouges con la Declaración."],
["¿Quién escribió el libro de las Lecciones?", "Sus alumnos, a partir de apuntes", "Hegel, poco antes de morir", "Su amigo Schelling, de memoria", "Un periodista de Bamberg", "Conviene recordarlo al citarlo."]
],
estado: [
["¿Cuáles son los tres momentos de la eticidad?", "Familia, sociedad civil y Estado", "Tesis, antítesis y síntesis", "Arte, religión y filosofía", "Uno, algunos y todos", "Arte, religión y filosofía son el espíritu absoluto."],
["¿Qué peligro ve Hegel en el mercado?", "Que produce a la vez riqueza y pobreza", "Que obliga a todos a ganar lo mismo", "Que acaba con el amor en las familias", "Que hace innecesario cualquier trabajo", "Lo dice en el § 245, antes que Marx."],
["«Lo racional es real». ¿Cuál lectura rescata su sentido crítico?", "La realidad debe llegar a ser racional", "Todo lo que existe está bien como está", "Lo que imagino con fuerza se cumple", "Las leyes de un país nunca son injustas", "«Real» traduce «wirklich»: lo que cumple su concepto."],
["¿Por qué no basta hacer lo que quiero para ser libre?", "Porque la libertad necesita leyes e instituciones", "Porque nadie sabe nunca lo que quiere", "Porque la libertad es solo de los gobernantes", "Porque el que obedece vive más tranquilo", "Tu derecho a estudiar existe si hay escuelas y quien las proteja."],
["¿Qué riesgo tiene su visión del Estado?", "Poner al Estado por encima de las personas", "Dejar que cada familia haga sus leyes", "Eliminar las fronteras entre los países", "Dar demasiado poder a los comerciantes", "Lo criticó Karl Popper, por ejemplo; otros defienden que Hegel protege los derechos."]
],
lechuza: [
["¿Por qué vuela la lechuza al atardecer?", "Porque comprendemos una época cuando termina", "Porque los filósofos trabajan mejor de noche", "Porque la sabiduría es cosa de personas viejas", "Porque Hegel daba sus clases por la tarde", "La filosofía llega tarde, dice con modestia."],
["¿Cuál es la diferencia entre arte y filosofía para Hegel?", "Uno muestra en imágenes; otra piensa en conceptos", "Uno dice mentiras; otra dice la verdad", "Uno es para todos; otra, solo para ricos", "Uno es antiguo; otra apareció hace poco", "La religión, entre las dos, representa y siente."],
["¿Qué le responderá Marx a la lechuza?", "Que no basta comprender: hay que transformar", "Que las lechuzas no vuelan al atardecer", "Que la filosofía debe volver pronto a la religión", "Que es mejor no pensar en el futuro", "Es la tesis 11 sobre Feuerbach."],
["¿Qué significa «su tiempo captado en pensamientos»?", "Que pensar es comprender la propia época", "Que hay que pensar rápido para no perder tiempo", "Que los pensamientos duran poco y se olvidan", "Que solo importan los problemas del pasado", "¿Cuál sería el pensamiento de tu tiempo?"],
["¿Puede la filosofía adelantarse a su época?", "Se discute: Olympe parece un contraejemplo", "No: Hegel lo demostró con un experimento", "Sí: Hegel anunció la fecha de las guerras", "No: porque los filósofos leen solo a los antiguos", "Quien pidió derechos antes de tiempo ayudó a que llegara ese tiempo."]
]
};

const PREVIAS = {
schiller: {p: "¿Cuándo eres más tú?", o: ["Cuando juego o creo", "Cuando cumplo con mi deber", "Cuando descanso"]},
jena: {p: "¿Hay cosas que solo se pueden decir con poesía?", o: ["Sí", "No, todo se puede explicar", "Quizá"]},
holderlin: {p: "¿Un peligro te ha hecho más fuerte?", o: ["Sí", "No", "Todavía no lo sé"]},
fichte: {p: "¿Serías más libre si no tuvieras ningún obstáculo?", o: ["Sí", "No", "No me haría falta ser libre"]},
nacion: {p: "¿Se puede querer al propio país sin creerlo mejor que otros?", o: ["Sí", "No", "Es difícil"]},
schelling: {p: "¿La naturaleza está viva o es un conjunto de cosas?", o: ["Viva", "Un conjunto de cosas", "Una parte viva y otra no"]},
humboldt: {p: "Si se tala un bosque en la montaña, ¿te afecta a ti?", o: ["Sí", "No", "Solo si vivo cerca"]},
stael: {p: "¿Conoces otra cultura gracias a alguien que te la contó?", o: ["Sí", "No", "Por internet"]},
dialectica: {p: "Cuando cambias de opinión, ¿la anterior era un error?", o: ["Sí", "No, era un paso", "Depende"]},
napoleon: {p: "¿La historia la hacen los grandes personajes?", o: ["Sí", "No, la hace todo el mundo", "Las dos cosas"]},
amo: {p: "¿Necesitas que otros te reconozcan para saber quién eres?", o: ["Sí", "No", "Más de lo que quisiera"]},
historia: {p: "¿Tiene la historia un sentido o es puro azar?", o: ["Tiene un sentido", "Es azar", "El sentido se lo damos nosotros"]},
estado: {p: "¿Serías más libre si no existiera el Estado?", o: ["Sí", "No", "Depende del Estado"]},
lechuza: {p: "¿Entiendes mejor las cosas cuando ya pasaron?", o: ["Sí", "No", "A veces es tarde"]}
};

const LECTURAS = [
{id: "capullo", t: "La flor que contradice", d: "Una planta explica la historia", emo: "🌸",
 x: "El capullo desaparece al brotar la flor, y podría decirse que aquel es refutado por esta; del mismo modo, el fruto declara a la flor una falsa existencia de la planta. Estas formas no solo se distinguen: se desplazan unas a otras como incompatibles. Pero su naturaleza fluida las hace a la vez momentos de una unidad en la que no solo no se combaten, sino que cada una es tan necesaria como la otra; y solo esta igual necesidad constituye la vida del todo.",
 f: "Hegel, Fenomenología del espíritu, Prólogo (1807). Versión abreviada en español para esta app.",
 q: [
 ["¿Qué dice el fruto de la flor, según el texto?", "Que es una falsa existencia de la planta", "Que es más hermosa que el capullo", "Que debe volver a ser capullo", "Que no pertenece a la misma planta", "Habla como si cada etapa negara la anterior.", 1],
 ["¿Qué función tiene la palabra «Pero» en el texto?", "Pasa de la oposición a la unidad de las etapas", "Añade otro ejemplo de una planta diferente", "Corrige un error sobre la vida de las flores", "Anuncia que las etapas se destruyen del todo", "Es el giro del argumento.", 2],
 ["Hegel aplica la imagen a la historia de la filosofía. ¿Qué se sigue?", "Que un sistema superado sigue siendo parte de la verdad", "Que el último filósofo en publicar siempre tiene razón", "Que las teorías antiguas no merecen que se las estudie", "Que los filósofos deberían estudiar botánica primero", "Lo superado se conserva. ¿Lo has notado en el camino desde Tales?", 3]]},
{id: "haiti", t: "La carta de un general", d: "Libertad en una colonia", emo: "🇭🇹",
 x: "Agosto de 1791: las personas esclavizadas de Saint-Domingue, la colonia más rica de Francia, se levantan. Uno de sus jefes, Toussaint Louverture, había nacido esclavo. Doce años de guerra derrotan también al ejército de Napoleón. El 1 de enero de 1804 nace Haití, donde la esclavitud queda abolida para siempre.\nPor esos años, en Jena, un profesor sin sueldo fijo lee los periódicos cada mañana. En 1807 publica un capítulo sobre un amo y un esclavo. No nombra a Haití.",
 f: "Texto didáctico de esta app a partir de hechos conocidos y de la hipótesis de Susan Buck-Morss (2000).",
 q: [
 ["¿A qué ejército derrotaron, además, según el texto?", "Al de Napoleón", "Al de Prusia", "Al de Hegel", "Al de Toussaint", "Lo dice la tercera frase.", 1],
 ["¿Qué efecto busca la última frase, «No nombra a Haití»?", "Dejar abierta una sospecha sin afirmarla", "Probar que Hegel copió a Toussaint", "Mostrar que Hegel no sabía nada de Haití", "Cerrar la discusión con un dato definitivo", "El silencio se puede leer de dos maneras.", 2],
 ["¿Qué prueba reforzaría más la hipótesis?", "Una nota de Hegel que una los dos temas", "Un mapa de Haití impreso en Alemania", "Una biografía moderna de Toussaint", "Una traducción de Hegel al criollo haitiano", "La conexión directa es justo lo que falta.", 3]]},
{id: "lago", t: "El lago que baja", d: "Humboldt en Venezuela", emo: "🌊",
 x: "Los habitantes del valle le preguntaron por qué bajaba cada año el nivel del lago. Unos creían que el agua se escapaba por un túnel secreto. Humboldt midió, preguntó y miró las montañas: habían talado los árboles para sembrar añil y cacao. Sin raíces ni sombra, explicó, la lluvia corre de golpe por la ladera, arrastra la tierra, y las fuentes se secan el resto del año. Bosque, lluvia, suelo y lago formaban una sola cadena.",
 f: "Relato didáctico de esta app, a partir de las observaciones de Humboldt sobre el lago de Valencia (1800).",
 q: [
 ["¿Qué explicación daban algunos habitantes?", "Un túnel por donde salía el agua", "Una maldición de los antiguos dioses", "Un robo de agua para las siembras", "Un verano más largo que los otros", "Humboldt la reemplaza por otra basada en lo observado.", 1],
 ["¿Cómo se relacionan los hechos de la explicación?", "Como una cadena de causas y efectos", "Como una lista sin orden necesario", "Como dos opiniones que se contradicen", "Como una comparación entre dos lagos", "Tala, lluvia que corre, tierra arrastrada, fuentes secas.", 2],
 ["¿Qué dato pondría a prueba su explicación?", "Comparar con un valle parecido que no se haya talado", "Contar cuántos barcos navegaban cada día por el lago de Valencia", "Preguntar a los habitantes si les gusta el cacao", "Averiguar en qué año nació exactamente Humboldt", "Un caso de comparación: lo que habría pedido Bacon.", 3]]},
{id: "discurso", t: "Dos maneras de decir «nosotros»", d: "Nación que abraza o que excluye", emo: "🗣️",
 x: "Orador A: «Nosotros somos quienes vivimos aquí, trabajamos aquí y nos cuidamos. Quien llega y comparte ese esfuerzo también es de los nuestros. Por eso necesitamos escuelas para todos».\nOrador B: «Nosotros somos los de siempre, los de sangre limpia. Los que llegaron después hablan mal nuestra lengua y dañan lo nuestro. Por eso necesitamos escuelas para los nuestros».",
 f: "Discursos inventados para esta app, para comparar dos ideas de nación.",
 q: [
 ["¿Qué piden los dos oradores?", "Escuelas", "Trabajo", "Fronteras", "Elecciones", "Los dos lo dicen al final, pero no para las mismas personas.", 1],
 ["¿En qué funda cada uno el «nosotros»?", "A, en lo que se comparte; B, en el origen", "A, en el origen; B, en lo que se comparte", "A, en la lengua; B, en el trabajo diario", "A y B lo fundan en las mismas escuelas", "Vivir, trabajar y cuidarse, frente a sangre y antigüedad.", 2],
 ["¿Qué parte de Fichte se acerca más a cada orador?", "Su escuela para todos, a A; su pueblo superior, a B", "Su acusación de ateísmo, a A; su muerte por tifus, a B", "Su amistad con Schelling, a A; su crítica a Kant, a B", "Su origen humilde, a A; sus clases en Jena, a B", "Un mismo texto puede contener las dos cosas. Por eso se lee con cuidado.", 3]]}
];

for (const k in RETOS) RETOS[k] = RETOS[k].map(([p, a, b, c, d, e]) => ({p, o: [a, b, c, d], r: 0, e}));
LECTURAS.forEach(l => l.q = l.q.map(([p, a, b, c, d, e, n]) => ({p, o: [a, b, c, d], r: 0, e, c: n})));
