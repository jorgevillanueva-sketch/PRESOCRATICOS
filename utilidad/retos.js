// UTILIDAD · Preguntas, intuiciones previas y lecturas.
// Cada reto: [pregunta, respuesta correcta, tres distractores, explicación]. La app baraja las opciones.
const RETOS = {
comte: [
["«Truena porque Zeus está enojado». ¿A qué estado corresponde?", "Al teológico", "Al metafísico", "Al positivo", "Al sociológico", "Explica por la voluntad de un dios."],
["«El opio duerme porque tiene poder de dormir». ¿Qué le falla a esta explicación?", "Repite el hecho con una palabra abstracta", "Atribuye el efecto a la voluntad de un dios", "Presenta una ley que nadie ha podido medir", "Observa muy pocos casos antes de concluir", "Es del estado metafísico. El chiste es de Molière."],
["¿A qué renuncia el estado positivo?", "A buscar las causas últimas", "A observar los hechos", "A prever lo que va a ocurrir", "A usar las matemáticas", "Busca leyes: cómo ocurren las cosas, no por qué en último término."],
["¿Qué ciencia nueva propuso?", "La sociología", "La psicología", "La economía", "La antropología", "El nombre lo inventó él."],
["¿Cuál es la mejor objeción a su ley?", "Hoy conviven la ciencia, la fe y la filosofía", "Comte había trabajado antes con Saint-Simon", "El Curso de filosofía positiva es muy largo", "En su época todavía no había computadores", "Si las etapas conviven, quizá no se reemplazan. Además, «solo vale lo comprobable» no se puede comprobar así."]
],
progreso: [
["¿De dónde viene el lema de la bandera de Brasil?", "De la divisa de Comte", "De un discurso de Bolívar", "De la Revolución francesa", "De una canción portuguesa", "«Orden y progreso». Quedó fuera el amor."],
["¿Qué palabra de Comte no pasó a esa bandera?", "Amor", "Orden", "Progreso", "Libertad", "«El amor por principio, el orden por base, el progreso por fin». La libertad no estaba en su divisa; sí en la de Barreda."],
["¿Quiénes eran «los científicos» en México?", "Asesores del gobierno de Porfirio Díaz", "Maestros de las escuelas rurales", "Médicos que combatían una epidemia", "Astrónomos que seguían a Comte en París", "Invocaban la ciencia para sostener un régimen autoritario."],
["Un gobierno dice: «Primero el orden; las libertades, después». ¿Qué hay que preguntarle?", "¿Orden para quién y hasta cuándo?", "¿Cuántos libros ha leído de Comte?", "¿Por qué no cambia la bandera del país?", "¿Qué día del calendario positivista es hoy?", "La historia latinoamericana enseña a preguntar."],
["Llaman «atraso» al modo de vida de un pueblo indígena. ¿Qué supuesto positivista hay detrás?", "Que hay un único camino de progreso", "Que todas las culturas son iguales", "Que la ciencia no sirve para nada", "Que los pueblos antiguos eran más sabios", "Lo discutirás en ABYA YALA."]
],
darwin: [
["¿Por qué cambian las especies, según Darwin?", "Porque unos rasgos dejan más descendencia", "Porque cada animal se esfuerza por mejorar", "Porque la naturaleza quiere llegar al hombre", "Porque los padres heredan lo que aprenden", "Variación, herencia y selección. Sin plan ni meta."],
["«El ser humano viene del mono». ¿Qué está mal?", "Que compartimos antepasados con los simios actuales", "Que en realidad venimos de los pinzones de Galápagos", "Que los seres humanos no han cambiado nunca", "Que Darwin nunca habló del origen del ser humano", "Un chimpancé es como un primo, no como un abuelo."],
["Las bacterias resistentes a un antibiótico se multiplican. ¿Por qué?", "Las que resistían por azar sobreviven y se reproducen", "Las bacterias aprenden a defenderse y lo enseñan", "El antibiótico les da fuerza a las más enfermas", "Las bacterias deciden cambiar para no morir", "Selección natural en vivo. Por eso no se deben tomar antibióticos sin fórmula."],
["¿Quién llegó a la misma idea?", "Alfred Russel Wallace", "Herbert Spencer", "Alexander von Humboldt", "Gregor Mendel", "Presentaron juntos sus trabajos en 1858."],
["¿Prueba la evolución que Dios no existe?", "No: es una teoría sobre la vida, no sobre Dios", "Sí: Darwin lo escribió en la última frase", "No: porque la evolución es solo una opinión", "Sí: porque contradice todas las religiones", "Muchas personas creyentes la aceptan. Y «teoría», en ciencia, no significa «opinión»."]
],
spencer: [
["¿Quién inventó «supervivencia del más apto»?", "Spencer", "Darwin", "Wallace", "Comte", "En 1864. Darwin la adoptó en 1869."],
["¿Quién es «el más apto»?", "El mejor adaptado a su ambiente", "El que tiene mayor fuerza física", "El que vence a todos los demás", "El que tiene más inteligencia", "En una cueva oscura, el pez sin ojos puede ser el más apto."],
["«En la naturaleza gana el fuerte; por eso no hay que ayudar al pobre». ¿Qué salto hace?", "Del ser al deber ser", "De lo particular a lo general", "De la causa al efecto", "De la persona a la idea", "Además, la premisa es falsa: en la naturaleza también hay cooperación."],
["¿Qué se justificó con el darwinismo social?", "El colonialismo y el racismo", "La educación pública gratuita", "El voto de las mujeres", "Los parques naturales", "Como si la desigualdad fuera una ley natural."],
["¿Se debe culpar a Darwin del darwinismo social?", "No del todo: otros lo llevaron de la biología a la sociedad", "Sí: él mismo fundó el partido que lo defendía", "No: porque Darwin nunca habló de las sociedades humanas", "Sí: porque la selección natural es una teoría racista", "En El origen del hombre hay frases discutibles, con prejuicios de su época; también defendió que la simpatía es valiosa. Y era contrario a la esclavitud."]
],
bentham: [
["¿Cuándo es buena una ley para Bentham?", "Cuando aumenta la felicidad de los afectados", "Cuando la hizo un rey con buena intención", "Cuando sigue una tradición muy antigua", "Cuando coincide con la voluntad de Dios", "Principio de utilidad."],
["¿Quién cuenta más en el cálculo?", "Nadie: cada uno cuenta por uno", "Quien paga más impuestos", "Quien tiene más educación", "Quien sufre más que los otros", "Era una idea muy igualitaria para 1789."],
["«¿Pueden sufrir?» ¿Qué consecuencia tiene hoy?", "Pensar en cómo tratamos a los animales", "Pensar si los robots deben trabajar menos", "Pensar en cómo hablan los animales entre sí", "Pensar si los animales deben ir a votar", "En Colombia, la Ley 1774 de 2016 reconoce a los animales como seres sintientes."],
["Para salvar a cinco pacientes, un médico sacrifica a uno sano. ¿Qué problema muestra?", "Que sumar felicidad puede atropellar derechos", "Que los médicos no saben hacer cálculos", "Que la felicidad no le importa a nadie", "Que cinco vidas valen menos que una", "La objeción más seria. Kant diría: lo usaste solo como medio."],
["¿Quién había hablado antes del placer como criterio?", "Epicuro", "Zenón", "Heráclito", "Diógenes", "Pero Epicuro pensaba en la calma de cada uno; Bentham, en todos los afectados."]
],
panoptico: [
["¿Por qué funciona aunque no haya nadie en la torre?", "Porque el preso no sabe si lo miran", "Porque las celdas están cerradas con llave", "Porque los presos se ayudan entre ellos", "Porque la torre tiene una luz muy fuerte", "Acaba vigilándose a sí mismo."],
["¿Qué hizo Foucault con el panóptico?", "Lo usó como imagen del poder moderno", "Lo construyó en las afueras de París", "Lo defendió como la cárcel más humana", "Demostró que Bentham nunca lo diseñó", "Vigilar y castigar, 1975."],
["No publicas una foto por miedo a lo que dirán. ¿Qué tiene de panóptico?", "Te controlas por una mirada posible", "Un guardia te lo ha prohibido", "La foto está guardada en una torre", "Nadie puede verte nunca en las redes", "¿Recuerdas la mirada del otro de Sartre? La verás en EXISTENCIA."],
["Una cámara impone una multa a un carro. ¿Qué pregunta jurídica es clave?", "¿Está probado quién cometió la infracción?", "¿De qué marca y color era el vehículo?", "¿Cuántos carros pasan por ahí al día?", "¿Se ve bonita la cámara en esa esquina?", "La Corte Constitucional, en la sentencia C-038 de 2020, exigió que la responsabilidad sea personal."],
["¿Cuándo puede ser legítima la vigilancia?", "Cuando es necesaria, limitada y alguien la controla", "Cuando la mayoría dice que no tiene nada que ocultar", "Cuando se hace en secreto para que nadie se moleste", "Cuando la tecnología permite hacerla a bajo costo", "«No tengo nada que ocultar» no es una razón: la intimidad es un derecho (artículo 15)."]
],
santander: [
["¿Para qué se usó a Bentham en la Gran Colombia?", "Para enseñar derecho", "Para enseñar química", "Para entrenar al ejército", "Para diseñar iglesias", "Sus Tratados de legislación."],
["¿Quién prohibió enseñarlo en 1828?", "Bolívar", "Santander", "Nariño", "Mosquera", "Tras la conspiración de septiembre."],
["¿Qué se discutía en el fondo?", "Si la moral pública debía fundarse en la religión", "Si los libros ingleses eran mejores que los franceses", "Si Bogotá debía seguir siendo la capital", "Si los estudiantes debían pagar por estudiar", "Estado laico o confesional."],
["«Bentham causó la conspiración». ¿Qué falta para afirmarlo?", "Pruebas de que influyó en quienes conspiraron", "Una firma de Bentham en el plan para matar a Bolívar", "Un testigo que lo viera en Bogotá esa noche", "Una ley que prohibiera leer sus obras", "Que una cosa ocurra después no prueba que la otra la cause. Hume otra vez."],
["¿Qué cambió para la religión con la Constitución de 1991?", "El Estado reconoce libertad de cultos para todos", "El Estado prohíbe las clases de religión", "El Estado adopta la religión de la mayoría", "El Estado elige a los obispos y pastores", "Artículo 19: todas las confesiones son iguales ante la ley."]
],
mill: [
["¿En qué corrige Mill a Bentham?", "En que importa la calidad del placer", "En que la felicidad no tiene valor", "En que solo cuenta la intención", "En que el dolor es mejor que el placer", "Hay placeres superiores e inferiores."],
["¿Quién decide qué placer es superior?", "Quien ha conocido los dos", "Quien ha estudiado más años", "Quien tiene mayor poder", "Quien prefiere el más fácil", "La preferencia de los que comparan con experiencia."],
["«Mejor Sócrates insatisfecho que un necio satisfecho». ¿Qué quiere decir?", "Que sentirse contento no es lo único que importa", "Que las personas inteligentes nunca son felices", "Que es mejor no satisfacer ningún deseo", "Que Sócrates era menos feliz que los demás", "Comprender puede doler, y aun así vale más."],
["Pasas tres horas viendo videos cortos y luego dices que no disfrutaste. ¿Qué te preguntaría Mill?", "¿Qué elegirías si conoces los dos placeres?", "¿Cuántos videos por minuto alcanzaste a ver?", "¿Por qué no viste videos más largos?", "¿Quién te dio permiso para usar el celular?", "Lo fácil no siempre es lo que preferimos al pensarlo."],
["¿Qué objeción se le hace?", "Quizá llama superior a lo que gusta a su clase social", "Quizá los cerdos sean más inteligentes que las personas", "Quizá Sócrates no haya existido como lo cuentan", "Quizá la poesía no le guste a la mayoría de la gente", "¿Es mejor la ópera que la champeta? ¿Quién lo dice?"]
],
libertad: [
["¿Cuándo se puede limitar la libertad de alguien?", "Para evitar que dañe a otros", "Para que sea más feliz", "Para que piense como la mayoría", "Para que no cometa errores", "Principio del daño."],
["Una joven se tiñe el pelo de azul y el colegio lo prohíbe. ¿Qué diría Mill?", "Que no daña a nadie: puede hacerlo", "Que debe obedecer a la mayoría", "Que el azul es un placer inferior", "Que decidan los otros estudiantes", "La Corte Constitucional ha protegido el libre desarrollo de la personalidad en casos parecidos (por ejemplo, SU-641 de 1998, sobre el cabello largo)."],
["¿Por qué dejar hablar a quien se equivoca?", "Porque discutirlo aclara la verdad", "Porque nadie se equivoca nunca", "Porque todas las opiniones son verdad", "Porque así se cansa y se calla", "Y porque el equivocado puedo ser yo."],
["Un motociclista no quiere usar casco. ¿Por qué es un caso difícil?", "Porque su accidente también afecta a otros", "Porque el casco es un objeto muy costoso", "Porque la mayoría de los motociclistas lo usa", "Porque en la época de Mill no había motos", "Familia, hospitales, impuestos: ¿dónde termina lo que «solo me afecta a mí»?"],
["¿Qué es la tiranía de la mayoría?", "La presión social contra quien es diferente", "Que la mayoría gane en unas elecciones", "Que un dictador tenga muchos seguidores", "Que haya más mayores que jóvenes", "Puede oprimir sin ninguna ley. Piensa en una cancelación."]
],
taylor: [
["¿Qué exigía Harriet Taylor en 1851?", "Igualdad en educación, trabajo, ley y voto", "Escuelas de cocina para las mujeres pobres", "Que solo votaran las mujeres casadas", "Que los hombres dejaran de votar", "En La emancipación de las mujeres."],
["«Las mujeres son así por naturaleza». ¿Qué responde este libro?", "Nadie lo sabe: solo las hemos visto oprimidas", "Es cierto, pero hay que tratarlas con cariño", "Es cierto solo para las mujeres inglesas", "Es falso: por naturaleza son superiores", "Se ha tomado por natural lo que produjo la costumbre."],
["¿Qué palabra propuso cambiar Mill en 1867?", "«Hombre» por «persona»", "«Rey» por «presidente»", "«Súbdito» por «ciudadano»", "«Señora» por «señorita»", "Perdió, pero abrió el debate en el Parlamento."],
["Mill dice que sus ideas eran «obra común» con Harriet. ¿Qué problema muestra?", "Que ella casi no aparece como autora", "Que Mill no podía escribir solo una carta", "Que los libros de dos autores valen menos", "Que Harriet quería ocultar su nombre", "¿Cuántas coautoras faltan en las portadas?"],
["¿Qué argumento de utilidad usan?", "Excluir a las mujeres desperdicia talento", "Las mujeres cobran menos por su trabajo", "Las elecciones con más votos son más baratas", "Los matrimonios desiguales duran más", "Pero también dicen que la subordinación es injusta en sí misma."]
],
peirce: [
["¿Qué significa «duro», según la máxima de Peirce?", "Que otras cosas no lo rayarán con facilidad", "Que tiene dentro la esencia de la dureza", "Que alguien decidió llamarlo de esa manera", "Que pesa más que los otros objetos", "El significado está en los efectos que esperaríamos."],
["¿Qué es la duda para él?", "Una incomodidad que nos mueve a investigar", "Un pecado contra la fe de la comunidad", "Un juego de filósofos sin nada que hacer", "Un estado perfecto en el que hay que quedarse", "Una duda real, no «de papel» como la de Descartes."],
["«Todo conocimiento puede corregirse». ¿Es lo mismo que «nada es verdad»?", "No: se corrige porque hay verdad por buscar", "Sí: son dos formas de decir lo mismo", "No: porque la ciencia nunca se equivoca", "Sí: por eso no vale la pena investigar", "Falibilismo no es escepticismo."],
["El humo indica fuego. ¿Qué clase de signo es?", "Un índice", "Un ícono", "Un símbolo", "Un síntoma falso", "Tiene conexión real con lo que señala. Un retrato es ícono; una palabra, símbolo."],
["Dos amigos discuten si «el destino» existe, pero esperan lo mismo de la vida. ¿Qué preguntaría Peirce?", "¿Qué cambiaría en la práctica si existiera?", "¿Cuál de los dos tiene más estudios?", "¿Qué dice el diccionario sobre el destino?", "¿Desde cuándo se conocen los dos amigos?", "Si nada cambia, la discusión es vacía."]
],
james: [
["¿Qué es la verdad para James?", "Lo que nos guía bien en la experiencia", "Lo que cada uno quiera creer", "Lo que dice la mayoría", "Lo que ya estaba escrito antes de nacer", "Le sucede a una idea cuando los hechos la verifican."],
["«Me conviene creer que aprobé, así que es verdad». ¿Es James?", "No: la idea chocará con los hechos", "Sí: lo conveniente es lo verdadero", "No: James dice que nada es verdad", "Sí: basta con creerlo con mucha fuerza", "«Conveniente» a la larga y frente a toda la experiencia."],
["¿Cuándo tenemos derecho a creer sin prueba suficiente?", "Si la decisión es vital y la evidencia no la resuelve", "Si creerlo nos hace sentir mejor que los demás", "Si la prueba en contra es muy difícil de leer", "Si la persona que lo dice nos cae bien", "No sirve para negar hechos comprobados."],
["¿Qué es la «corriente de conciencia»?", "La mente como un flujo continuo", "La electricidad que mueve el cerebro", "La moda de pensar que hay en cada época", "El recuerdo exacto de todo lo vivido", "¿Te suena al río de Heráclito?"],
["¿Cuál es la crítica más fuerte a su idea de verdad?", "Una idea falsa puede funcionar por mucho tiempo", "Su hermano era novelista y no filósofo", "La palabra «verdad» es muy antigua", "En Harvard había otros profesores que no lo leían", "Bertrand Russell insistió en este punto."]
],
dewey: [
["¿Qué clase prefiere Dewey sobre los ríos?", "Analizar el agua del río del pueblo", "Copiar una lista de ríos del mundo", "Escuchar una hora sobre su historia", "Memorizar la longitud del Magdalena", "Investigar un problema real, con otros."],
["¿Qué es una idea para él?", "Una herramienta para resolver problemas", "Una copia perfecta de las cosas", "Un recuerdo de otra vida anterior", "Un adorno de las personas cultas", "Instrumentalismo."],
["«La escuela te prepara para la vida». ¿Qué corregiría?", "Que la escuela ya es vida", "Que la vida no necesita escuela", "Que la escuela prepara para el trabajo", "Que la vida empieza a los dieciocho", "«Un proceso de vida y no una preparación»."],
["¿Cuál curso es más democrático en su sentido?", "El que conversa y decide junto cómo mejorar", "El que vota rápido y no vuelve a hablar del tema", "El que obedece en silencio a su representante", "El que deja que cada uno haga lo que quiera", "Votar es una parte. Lo demás es convivir y comunicarse."],
["«Aprender haciendo» mal entendido puede fallar. ¿Cuándo?", "Cuando se hace mucho y no se piensa lo hecho", "Cuando los estudiantes trabajan en equipo", "Cuando el proyecto trata de un problema real", "Cuando la profesora también aprende algo", "Dewey pedía reflexionar sobre la experiencia. Hacer por hacer no enseña."]
],
addams: [
["¿Qué era Hull-House?", "Una casa donde vecinos y universitarios convivían", "Una universidad privada para familias ricas", "Una cárcel construida según el panóptico", "Una fábrica dirigida por obreras inmigrantes", "En un barrio pobre de Chicago, desde 1889."],
["¿Dónde se pone a prueba una idea sobre la justicia?", "En la vida compartida con la comunidad", "En un debate entre profesores expertos", "En un laboratorio con condiciones controladas", "En la conciencia de cada uno, a solas", "Pragmatismo social."],
["«El bien que aseguro solo para mí está flotando en el aire». ¿Qué ejemplo sirve?", "Me vacuno, pero el virus sigue en el barrio", "Me compro unos zapatos y se me dañan", "Estudio sola y saco una buena nota", "Guardo mi dinero en el banco del pueblo", "Mi bien depende del bien de los demás."],
["¿Por qué perdió popularidad en la Primera Guerra Mundial?", "Por oponerse a la guerra", "Por enviar armas a Europa", "Por cerrar las puertas de Hull-House", "Por apoyar el trabajo infantil", "En 1931 le dieron el Nobel de la Paz."],
["«La cura para los males de la democracia es más democracia». ¿Cómo citarla?", "Como frase atribuida, de formulación dudosa", "Como cita exacta de su discurso del Nobel", "Como una frase de John Dewey sobre ella", "Como un lema anónimo sin relación con ella", "Honestidad con las fuentes: aunque nos guste la frase."]
]
};

const PREVIAS = {
comte: {p: "¿Qué merece llamarse conocimiento?", o: ["Solo lo que se puede comprobar", "También la fe y el arte", "Lo que me sirve"]},
progreso: {p: "¿Qué necesita primero un país?", o: ["Orden", "Libertad", "Igualdad"]},
darwin: {p: "¿La naturaleza tiene un propósito?", o: ["Sí", "No", "No lo podemos saber"]},
spencer: {p: "«La vida es una competencia». ¿De acuerdo?", o: ["Sí", "No, también es cooperar", "Solo a veces"]},
bentham: {p: "¿Harías sufrir a uno para que muchos sean felices?", o: ["Sí", "No", "Depende de cuánto"]},
panoptico: {p: "¿Te portas igual cuando sabes que hay una cámara?", o: ["Sí", "No", "Ni me fijo"]},
santander: {p: "¿Debe el Estado prohibir un libro?", o: ["Nunca", "Si es peligroso", "Solo para menores"]},
mill: {p: "¿Todos los placeres valen lo mismo?", o: ["Sí", "No", "Depende de quién"]},
libertad: {p: "¿Puede el Estado obligarte a cuidarte?", o: ["Sí", "No", "Solo si afecto a otros"]},
taylor: {p: "¿Hombres y mujeres piensan distinto por naturaleza?", o: ["Sí", "No", "¿Cómo lo sabríamos?"]},
peirce: {p: "¿Vale la pena discutir algo que no cambia nada?", o: ["Sí", "No", "Por gusto, sí"]},
james: {p: "Si una creencia te ayuda a vivir, ¿es verdadera?", o: ["Sí", "No", "Es útil, y eso es distinto"]},
dewey: {p: "¿Dónde has aprendido más?", o: ["En clase", "Haciendo cosas", "Con otras personas"]},
addams: {p: "¿Puedes estar bien si tu barrio está mal?", o: ["Sí", "No", "Por un tiempo"]}
};

const LECTURAS = [
{id: "camara", t: "La cámara de la esquina", d: "Seguridad, privacidad y prueba", emo: "📷",
 x: "En la avenida pusieron una cámara. «Desde entonces hay menos choques», dice la secretaria de Tránsito. «Y quien no debe, no teme».\nDon Álvaro recibió una multa por correo: ese día el carro lo manejaba su sobrino. «Yo no discuto la cámara», responde. «Discuto que me condenen sin preguntar quién iba al volante».\nUna estudiante anota: «Ella habla de lo que la cámara logra. Él habla de lo que la cámara no sabe».",
 f: "Situación inventada para esta app. La Corte Constitucional trató el tema de la responsabilidad personal en la sentencia C-038 de 2020.",
 q: [
 ["¿Qué reclama don Álvaro?", "Que lo sancionen sin saber quién manejaba", "Que haya una cámara en la avenida", "Que la multa haya llegado por correo", "Que su sobrino conduzca sin permiso", "«Yo no discuto la cámara».", 1],
 ["¿Qué hace la nota de la estudiante?", "Muestra que hablan de asuntos distintos", "Demuestra que la secretaria no dice la verdad", "Propone quitar todas las cámaras del pueblo", "Resuelve quién de los dos tiene la razón", "Una habla de resultados; el otro, de prueba y culpa.", 2],
 ["«Quien no debe, no teme». ¿Qué debilidad tiene en este caso?", "Don Álvaro no debía y aun así fue sancionado", "Las cámaras no bajan nunca el número de choques", "La secretaria trabaja para la oficina de Tránsito", "El refrán es muy antiguo y nadie sabe quién lo dijo", "El propio relato ofrece el contraejemplo.", 3]]},
{id: "socrates", t: "El cerdo, el necio y Sócrates", d: "Mill compara placeres", emo: "🐷",
 x: "«Es mejor ser un ser humano insatisfecho que un cerdo satisfecho; mejor ser Sócrates insatisfecho que un necio satisfecho. Y si el necio o el cerdo son de otra opinión, es porque solo conocen su propio lado de la cuestión. El otro miembro de la comparación conoce los dos lados».",
 f: "Mill, El utilitarismo, cap. II (1863). Versión en español para esta app.",
 q: [
 ["Según Mill, ¿por qué el necio opina distinto?", "Porque solo conoce uno de los lados", "Porque es más feliz que Sócrates", "Porque Sócrates no lo deja hablar", "Porque prefiere la compañía del cerdo", "«Solo conocen su propio lado de la cuestión».", 1],
 ["¿Qué papel tiene la última frase?", "Da la razón para confiar en Sócrates como juez", "Añade un nuevo animal a la comparación", "Reconoce que el necio podría tener razón", "Cambia de tema y pasa a hablar de justicia", "Quien conoce ambos puede comparar.", 2],
 ["¿Qué objeción apunta al supuesto del argumento?", "¿De verdad Sócrates sabe cómo se vive siendo necio?", "¿Es cierto que los cerdos comen todo el día?", "¿Por qué Mill no menciona también a Platón?", "¿Cuántos necios había en la Atenas de esa época?", "Todo depende de que el juez conozca bien los dos lados.", 3]]},
{id: "apto", t: "El vendedor de aptitudes", d: "Cuando Darwin sale en un anuncio", emo: "📣",
 x: "Anuncio: «Es ciencia: solo sobreviven los fuertes. La naturaleza elimina a los débiles. ¡No seas débil! Compra nuestro curso y gana».\nRespuesta de una bióloga: «En biología, apto no quiere decir fuerte: quiere decir ajustado a un ambiente y capaz de dejar descendencia. Hormigas, lobos y seres humanos han sobrevivido cooperando. Y aunque la naturaleza fuera cruel, de ahí no se sigue que nosotros debamos serlo».",
 f: "Textos inventados para esta app, a partir de ideas aceptadas en biología evolutiva.",
 q: [
 ["¿Qué significa «apto» para la bióloga?", "Ajustado a un ambiente y capaz de reproducirse", "Más fuerte que todos los otros de su especie", "Dispuesto a comprar un curso para ganar", "Cruel con los más débiles de su grupo", "Lo define en su primera frase.", 1],
 ["¿Cuántas objeciones distintas hace?", "Tres: de concepto, de hechos y de moral", "Una sola, repetida de tres maneras", "Dos: una sobre hormigas y otra sobre lobos", "Ninguna: está de acuerdo con el anuncio", "Qué es «apto», qué pasa de verdad y qué debemos hacer.", 2],
 ["¿Cuál objeción seguiría en pie aunque la naturaleza fuera cruel?", "La que separa lo que ocurre de lo que debemos hacer", "La que explica qué significa «apto» en biología", "La que cuenta que hay animales que cooperan", "La que critica el precio del curso del anuncio", "«Aunque la naturaleza fuera cruel…»: es la guillotina de Hume.", 3]]},
{id: "ardilla", t: "La ardilla de James", d: "Una pelea que se resuelve sola", emo: "🐿️",
 x: "De paseo por el monte, unos amigos discuten. Una ardilla está pegada a un tronco; un hombre camina alrededor del árbol, pero la ardilla se mueve siempre por el lado contrario, de modo que él nunca la ve. ¿Da el hombre vueltas alrededor de la ardilla o no?\n«Depende», dice James, «de qué entendéis en la práctica por “dar vueltas alrededor”. Si es pasar por el norte, el este, el sur y el oeste de ella, sí. Si es estar primero delante de ella, luego a su derecha, detrás y a su izquierda, no. Haced la distinción y no habrá más disputa».",
 f: "Adaptación didáctica de la anécdota con que William James abre la lección II de Pragmatismo (1907).",
 q: [
 ["¿Por qué el hombre no ve la ardilla?", "Porque ella se mueve por el lado contrario", "Porque ella se esconde dentro del tronco", "Porque él camina mirando hacia el suelo", "Porque ella corre hacia otro árbol", "Lo cuenta la segunda frase.", 1],
 ["¿Cómo disuelve James la disputa?", "Distinguiendo dos sentidos de una expresión", "Midiendo con cuidado la velocidad de la ardilla", "Dándole la razón al grupo que era mayoría", "Preguntando a un experto en animales", "Los hechos eran los mismos para todos.", 2],
 ["¿Con cuál discusión funcionaría mejor este método?", "Si una hamburguesa es o no es un sándwich", "Si hay vida en alguno de los otros planetas", "Si se debe abolir la pena de muerte en un país", "Si esta medicina cura o no cura la malaria", "Las otras no dependen solo de definir una palabra: piden hechos o valores.", 3]]}
];

for (const k in RETOS) RETOS[k] = RETOS[k].map(([p, a, b, c, d, e]) => ({p, o: [a, b, c, d], r: 0, e}));
LECTURAS.forEach(l => l.q = l.q.map(([p, a, b, c, d, e, n]) => ({p, o: [a, b, c, d], r: 0, e, c: n})));
