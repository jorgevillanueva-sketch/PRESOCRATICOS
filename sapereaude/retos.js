// SAPERE AUDE · Preguntas, intuiciones previas y lecturas.
// Cada reto: [pregunta, respuesta correcta, tres distractores, explicación]. La app baraja las opciones.
const RETOS = {
konigsberg: [
["¿Qué significa «crítica» en los títulos de Kant?", "Examinar hasta dónde llega la razón", "Hablar mal de los filósofos anteriores", "Señalar los errores de los políticos", "Rechazar todo lo que no sea ciencia", "Es un examen, como el de un juez: qué puede y qué no puede."],
["Empareja: ¿qué pregunta responde la Crítica de la razón práctica?", "¿Qué debo hacer?", "¿Qué puedo saber?", "¿Qué es lo bello?", "¿Qué me cabe esperar?", "La primera Crítica responde a qué puedo saber; la esperanza une moral y religión."],
["¿Qué pregunta resume a las otras tres?", "¿Qué es el ser humano?", "¿Cómo ser feliz?", "¿Existe Dios?", "¿Qué es la Ilustración?", "La añade en sus lecciones de Lógica."],
["Publicó su obra más famosa a los 57 años. ¿Qué sugiere la «década silenciosa»?", "Que pensar a fondo puede tomar años", "Que antes no le interesaba la filosofía", "Que la universidad le prohibió publicar", "Que otro escribió la Crítica en su nombre", "Entre 1770 y 1781 publicó muy poco, pero trabajó mucho."],
["Los vecinos ajustaban sus relojes al verlo pasar. ¿Cómo hay que contarlo?", "Como leyenda sobre un rasgo real: era puntual", "Como un hecho probado por un documento", "Como una mentira sin relación con su vida", "Como una burla que escribió el propio Kant", "La hizo famosa Heine en 1834, treinta años después de su muerte."]
],
aufklarung: [
["¿Por qué la minoría de edad es «culpable»?", "Porque falta valor, no inteligencia", "Porque los menores cometen delitos", "Porque la escuela no enseña lo suficiente", "Porque solo la sufren los que no estudian", "Pereza y cobardía, dice Kant."],
["Una soldado cumple una orden y luego publica un artículo criticándola. ¿Qué distinción ilustra?", "Uso privado y uso público de la razón", "Conocimiento a priori y conocimiento a posteriori", "Fenómeno y cosa en sí", "Imperativo hipotético y categórico", "En el cargo se puede exigir obediencia; ante el público, libertad para argumentar."],
["¿Cuál es hoy un ejemplo de minoría de edad?", "Compartir algo solo porque lo dijo un influenciador", "Consultar a una médica y preguntarle sus razones", "Leer dos opiniones contrarias antes de decidir", "Reconocer que uno no sabe lo suficiente para opinar de un tema", "Pedir ayuda no es minoría de edad; renunciar a pensar, sí."],
["Le pides a una IA que haga tu ensayo. ¿Qué diría Kant?", "Que otro está pensando en tu lugar", "Que las máquinas son mayores de edad", "Que es el uso público de la razón", "Que solo importa que el ensayo sea bueno", "«Es tan cómodo ser menor de edad», escribió. Distinto es usarla para discutir tus razones."],
["¿Vivía Kant en una época ilustrada, según él?", "No: en una época de Ilustración, un camino en marcha", "Sí: gracias al rey Federico todos eran ya libres", "No: en una época oscura, sin ninguna esperanza", "Sí: porque la imprenta había llegado a Prusia", "Es un proceso, no una meta alcanzada."]
],
hume: [
["¿De qué «sueño» lo despertó Hume?", "Del dogmatismo: afirmar sin examinar la razón", "Del escepticismo: dudar de que haya alguna verdad", "Del empirismo: creer solo en los sentidos", "Del sueño de volver a enseñar geografía", "La metafísica de Leibniz y Wolff."],
["¿Qué amenaza veía Kant en la tesis de Hume?", "Que la ciencia de Newton quedara sin base segura", "Que las universidades prohibieran enseñar metafísica", "Que los estudiantes dejaran de leer a Leibniz", "Que se olvidara la lengua latina en las clases", "Si la causa es solo costumbre, no hay leyes necesarias."],
["Empareja: ¿quién dice «examinemos primero qué puede la razón»?", "El criticismo", "El dogmatismo", "El escepticismo", "El empirismo", "Es el tercer camino de Kant."],
["¿Refutó Kant a Hume?", "Dio una respuesta que todavía se discute", "Sí, y Hume lo reconoció en una carta", "No: aceptó todas sus conclusiones", "No: nunca llegó a leer nada de Hume", "Hume murió en 1776, antes de la Crítica."],
["¿Qué enseña sobre el desacuerdo?", "Que un buen adversario puede hacernos pensar mejor", "Que hay que evitar los libros de quienes nos contradicen", "Que todos los filósofos dicen al final lo mismo", "Que gana la discusión el que publica de último", "Kant agradece a quien puso en crisis sus ideas."]
],
copernico: [
["¿En qué consiste el giro de Kant?", "Los objetos se ajustan a nuestro modo de conocer", "La Tierra gira alrededor del Sol y no al contrario", "Los objetos son un invento de nuestra imaginación", "La mente copia con fidelidad las cosas del mundo", "Hasta entonces se pensaba que el conocimiento se ajustaba a los objetos."],
["¿Cuál es un conocimiento a priori?", "Todo cambio tiene una causa", "El hielo se derrite al calentarlo", "Esta mesa es de madera de cedro", "En Santo Tomás hoy hizo calor", "Los otros hay que averiguarlos por experiencia. El primero es un ejemplo de Kant."],
["¿Qué error hay en decir «para Kant cada quien ve su propia realidad»?", "Las «gafas» son las mismas para todos los humanos", "Las gafas se pueden quitar cuando uno quiera", "Kant dice que no vemos absolutamente nada", "Kant piensa que solo ven los que estudian", "No es relativismo: la estructura es común y por eso hay ciencia."],
["¿Usó Kant la expresión «giro copernicano»?", "No: la pusieron sus lectores", "Sí: es el título del prefacio", "Sí: en una carta a Copérnico", "No: la inventó Hume contra él", "Kant solo compara su idea con la de Copérnico."],
["Un detector de metales no encuentra madera. ¿Qué ilustra de Kant?", "Que lo que conocemos depende de cómo conocemos", "Que la madera en realidad no existe en el mundo", "Que los aparatos son mejores que los sentidos", "Que nunca podemos conocer nada con certeza", "Que no la encuentre no prueba que no haya. ¿Recuerdas la cosa en sí?"]
],
espacio: [
["¿Qué son espacio y tiempo para Kant?", "Formas de nuestra sensibilidad", "Cosas que existen sin nosotros", "Ideas que aprendemos en la escuela", "Palabras inventadas por los físicos", "Son el marco, no algo que esté dentro del marco."],
["Intenta imaginar un objeto que no esté en ningún lugar. ¿Qué quiere mostrar Kant?", "Que el espacio es condición para representarlo", "Que la imaginación es más débil que los ojos", "Que los objetos solo existen mientras los estás mirando", "Que hay lugares a los que nadie puede llegar", "Puedes imaginar un espacio vacío, pero no un objeto sin espacio."],
["«Todo conocimiento empieza con la experiencia». ¿Qué añade enseguida?", "Que no por eso surge todo de ella", "Que por eso Locke tenía toda la razón", "Que la razón no aporta nada nuevo", "Que los niños conocen más que los adultos", "Empezar con no es lo mismo que provenir de."],
["¿Por qué 7 + 5 = 12 es sintético a priori, según Kant?", "Amplía lo que sé y es necesario", "Se aprende contando muchas manzanas", "Solo repite lo que ya dice el siete", "Vale únicamente en algunos países", "Frege y otros lo negarán después: para ellos la aritmética es analítica."],
["La física de Einstein curva el espacio-tiempo. ¿Qué efecto tuvo en Kant?", "Abrió un debate que sigue: ¿hablaba del mismo espacio?", "Ninguno: nadie ha relacionado nunca a los dos autores", "Demostró sin discusión que Kant acertó en todo", "Hizo que se dejara de leer la Crítica en las universidades", "Unos ven una refutación; otros distinguen espacio físico y espacio de la percepción."]
],
categorias: [
["¿Qué es una intuición «ciega»?", "Sentir algo sin concepto que lo ordene", "Tener un presentimiento equivocado", "Hablar de lo que nunca se ha visto", "Cerrar los ojos para pensar mejor", "Recibo datos, pero no sé qué son."],
["Una teoría sin ningún dato que la apoye. ¿Cómo la llamaría Kant?", "Vacía", "Ciega", "Sublime", "Empírica", "Pensamientos sin contenido son vacíos."],
["¿Cómo responde a Hume sobre la causa?", "Es una condición que ponemos para tener experiencia", "Es una costumbre que se forma por la repetición", "Es algo que se ve directamente en los objetos", "Es una idea de Dios que recibimos al nacer", "Sin ella no habría un mundo ordenado, solo un revoltijo de sensaciones."],
["¿Qué aporta cada corriente a la síntesis de Kant?", "La experiencia da contenido y la razón da forma", "La experiencia da forma y la razón da contenido", "El empirismo acierta y el racionalismo sobra", "El racionalismo acierta y el empirismo sobra", "Cada una tenía la mitad de la verdad."],
["Escuchas una lengua desconocida y solo oyes ruido. ¿Qué ilustra?", "Intuiciones sin conceptos", "Conceptos sin intuiciones", "La cosa en sí", "Una antinomia", "Los sonidos llegan, pero faltan los conceptos para unirlos."]
],
limites: [
["¿Qué es la cosa en sí?", "La cosa aparte de nuestro modo de conocerla", "La cosa cuando la vemos muy de cerca", "La parte invisible que muestra el microscopio", "La idea perfecta que está en otro mundo", "Se puede pensar, pero no conocer. No es la Idea de Platón."],
["¿Dice Kant que Dios no existe?", "No: dice que no se puede demostrar ni refutar", "Sí: lo prueba en la primera antinomia", "No: lo demuestra con el argumento de san Anselmo", "Sí: por eso el rey le prohibió escribir", "Y critica las pruebas tradicionales, incluida la ontológica."],
["¿Qué es una antinomia?", "Dos tesis opuestas que parecen igual de probadas", "Una palabra que significa exactamente lo contrario de otra", "Un error de cálculo que se puede corregir", "Una ley natural que admite excepciones", "Señal de que la razón salió de su terreno. La palabra de significado contrario es un antónimo."],
["Alguien afirma: «La ciencia demostró que no hay alma». ¿Qué respondería Kant?", "Que la ciencia solo conoce fenómenos", "Que tiene razón y no hay más que hablar", "Que la ciencia nunca demuestra nada", "Que el alma se puede ver y medir", "Tampoco podría demostrar que sí la hay. El límite vale para los dos lados."],
["¿Cómo se debe entender «suprimir el saber para dejar sitio a la fe»?", "Limitar la metafísica y apoyar la fe en la moral", "Dejar de estudiar para dedicarse a rezar", "Creer cualquier cosa que no esté refutada", "Reemplazar la física por la religión", "Es una fe racional y práctica."]
],
voluntad: [
["¿Por qué la inteligencia no es buena sin restricción?", "Porque puede ponerse al servicio del mal", "Porque muy pocas personas la tienen", "Porque se pierde con los años", "Porque es menos útil que la fuerza", "Un ladrón inteligente es más peligroso."],
["El tendero no engaña al niño para conservar clientes. ¿Cómo actúa?", "Conforme al deber, pero no por deber", "Por deber, con pleno valor moral", "Contra el deber, aunque el niño no lo note", "Por inclinación hacia los niños", "Hace lo correcto por interés."],
["¿Dónde está el valor moral, según Kant?", "En el principio con que se actúa", "En el resultado que se consigue al final", "En el aplauso de los demás", "En la alegría que se siente", "Por eso la buena voluntad brilla aunque fracase."],
["Una enfermera cuida a un paciente antipático y está agotada. ¿Por qué le interesa a Kant?", "Porque se ve que actúa por deber", "Porque trabajar cansado es un error", "Porque nadie más quiere hacerlo", "Porque recibe un salario por ello", "Sin ganas, el motivo del deber queda a la vista."],
["¿Qué objeción se le ha hecho?", "¿No es también valioso ayudar con cariño?", "¿No es imposible que alguien sea bueno?", "¿No es más fácil hacer lo que da la gana?", "¿No es aburrido hablar de ética?", "Schiller lo ironizó: ayudo a mis amigos con gusto, y me remuerde no ser virtuoso. Kant no condena el cariño: dice que no es él la medida."]
],
imperativo: [
["«Si quieres aprobar, estudia». ¿Qué imperativo es?", "Hipotético", "Categórico", "Universal", "Autónomo", "Solo obliga a quien quiere aprobar."],
["¿Por qué falla la promesa falsa al universalizarla?", "Porque nadie creería ya en promesas", "Porque el banco descubriría el engaño", "Porque quien miente se siente culpable", "Porque la ley castiga a los que mienten", "La máxima se destruye a sí misma. No se trata de malas consecuencias para mí."],
["«Copio en el examen cuando me conviene». ¿Qué muestra la prueba?", "Que si todos copiaran, la nota no significaría nada", "Que copiar está mal porque la profesora se da cuenta", "Que copiar es correcto si uno estudió un poco antes", "Que la regla vale solo para los que no estudian", "Me aprovecho de que los demás no hagan lo mismo que yo."],
["¿En qué se diferencia de la regla de oro?", "En que no depende de lo que a mí me guste", "En que solo vale para personas religiosas", "En que permite hacer excepciones conmigo", "En que mira únicamente los resultados", "Un delincuente podría decirle al juez: «no me castigue, usted tampoco querría»."],
["¿Cuál es la dificultad de esta prueba?", "Decidir con qué detalle se formula la máxima", "Encontrar un calendario para ponerla en práctica", "Saber alemán para entender la palabra «máxima»", "Conseguir que todo el mundo la acepte por escrito", "«Mentir» y «mentir para salvar una vida» dan resultados distintos. Se discute mucho."]
],
dignidad: [
["Pago un taxi para llegar al colegio. ¿Uso al conductor como medio?", "Sí, pero no solo como medio: acordamos y lo respeto", "No: pagar convierte a cualquier persona en un fin", "Sí, y por eso Kant prohibiría todos los trabajos", "No: porque el taxi es una cosa y no una persona", "La clave es la palabra «solo»."],
["¿Qué diferencia hay entre precio y dignidad?", "Lo que tiene precio se reemplaza; lo digno, no", "El precio es de los ricos y la dignidad de los pobres", "La dignidad se gana con buenas acciones", "El precio cambia y la dignidad se compra", "Vale también para quien ha obrado mal."],
["¿Cuál trata a alguien solo como medio?", "Publicar un video humillante para ganar seguidores", "Pedir a una amiga que te explique matemáticas", "Contratar a una persona con un salario justo", "Pedir permiso antes de subir una foto del grupo", "Se usa a una persona sin su consentimiento y contra ella."],
["¿Por qué dice «en tu persona»?", "Porque también hay deberes con uno mismo", "Porque lo propio vale siempre más que lo ajeno", "Porque nadie puede juzgar a los demás", "Porque el cuerpo es una cosa que poseo", "Tampoco yo puedo tratarme como una simple cosa."],
["¿Dónde aparece la dignidad en la Constitución de 1991?", "En el artículo 1, como fundamento del Estado", "En el preámbulo de cada ley de tránsito", "En ninguna parte: es solo una idea filosófica", "En el himno, que se aprobó el mismo año", "La Corte Constitucional la usa para decidir casos concretos."]
],
mentira: [
["¿Quién actúa de manera autónoma?", "Quien no roba porque comprende que está mal", "Quien no roba porque lo pueden grabar", "Quien no roba porque se lo ordenaron", "Quien roba porque nadie puede decirle qué hacer", "Autonomía es darse la ley, no carecer de ley."],
["¿Qué objetó Constant?", "Que no le debemos la verdad a quien va a matar", "Que mentir es bueno siempre que nos convenga", "Que la verdad no existe para ningún filósofo", "Que nadie debe esconder en su casa a un amigo perseguido", "No hay deber de verdad ante quien no tiene derecho a ella."],
["¿Cuál es la razón principal de Kant?", "Mentir daña la confianza que sostiene el derecho", "El asesino podría descubrir luego que le han mentido", "Los amigos se deben contar siempre la verdad", "La religión prohíbe la mentira sin excepciones", "Piensa en la humanidad en general, no solo en ese caso."],
["Buscas una salida kantiana ante el asesino. ¿Cuál no exige mentir?", "Negarte a contestar y cerrar la puerta", "Decir que tu amigo se fue a otra ciudad", "Inventar que nunca lo conociste", "Señalar una casa donde no está", "Kant habla de declaraciones que no se pueden eludir. Callar no es mentir."],
["¿Cómo obedeció la orden del rey de no escribir sobre religión?", "Calló hasta que murió el rey al que se lo prometió", "Publicó en secreto con el nombre de otro autor", "Se fue de Prusia y continuó escribiendo en París", "Rompió la promesa el mismo día que la hizo", "¿Fidelidad a la palabra o astucia? Puedes discutirlo."]
],
estrellas: [
["¿Qué quiere decir «debo, luego puedo»?", "Que el deber supone que soy libre", "Que puedo hacer todo lo que quiera", "Que solo debo hacer lo que es fácil", "Que la fuerza da derecho a mandar", "No tendría sentido exigirme algo si no pudiera elegir."],
["¿Qué son los postulados?", "Esperanzas racionales que la moral justifica", "Verdades demostradas por la ciencia de Newton", "Reglas de conducta que hay que memorizar", "Hipótesis que la experiencia puede confirmar", "Libertad, inmortalidad y Dios: no son conocimientos."],
["Los buenos no siempre son felices. ¿Qué concepto responde a eso?", "El sumo bien", "La cosa en sí", "El juicio de gusto", "La minoría de edad", "Virtud y felicidad unidas en justa proporción."],
["¿Qué dos sentimientos despierta el final del libro?", "Pequeñez ante el universo y dignidad ante la ley moral", "Miedo ante el universo y vergüenza ante la ley moral", "Orgullo ante el universo y tristeza ante la ley moral", "Aburrimiento ante el universo y alegría por acabar", "Uno está sobre mí; la otra, en mí."],
["¿Prueba la moral que Dios existe, para Kant?", "No: permite esperarlo, sin saberlo", "Sí: es la mejor demostración posible", "No: prueba más bien que no existe", "Sí: pero solo para los creyentes", "Kant separa con cuidado saber y esperar."]
],
belleza: [
["«Me gusta el helado de coco» y «esta flor es bella». ¿Qué cambia?", "Lo segundo pretende que otros estén de acuerdo", "Lo segundo se puede demostrar con una regla", "Lo primero vale para todos y lo segundo no", "Nada: son dos maneras de decir lo mismo", "Agradable frente a bello."],
["¿Qué significa que lo bello agrade «sin interés»?", "Que gusta sin querer poseerlo ni usarlo", "Que es aburrido para la mayoría", "Que no importa si existe el arte", "Que solo gusta a quien no tiene dinero para comprar", "Desinterés no es indiferencia."],
["Ves una tormenta enorme desde una ventana segura. ¿Qué sientes, según Kant?", "Lo sublime", "Lo agradable", "Lo útil", "Lo bueno", "Nos supera y a la vez nos hace sentir la grandeza de la razón."],
["Kant dice que lo bello no tiene regla. ¿Por qué seguimos discutiendo de arte?", "Porque pedimos a otros que lo vean, aunque no se pruebe", "Porque los críticos conocen la regla y no la quieren decir", "Porque discutir sirve para fijar el precio de los cuadros", "Porque el arte no tiene relación con los sentimientos", "Discutir no es demostrar: es invitar a mirar."],
["¿Qué objeción se puede hacer a la universalidad del gusto?", "Que muchos gustos cambian con la cultura y la clase social", "Que las flores se marchitan antes de poder estudiarlas", "Que Kant no visitó ningún museo importante en su vida", "Que hay personas que prefieren la música a la pintura", "La desarrolló, por ejemplo, Pierre Bourdieu. Lo de los museos es un dato sobre Kant, no una razón."]
],
paz: [
["¿Por qué pide que los Estados sean repúblicas?", "Porque quienes sufren la guerra deciden si la hay", "Porque los reyes no saben firmar tratados", "Porque las repúblicas no tienen ejército", "Porque así habría un solo país en el mundo", "Pensarían mucho antes de empezar «un juego tan malo»."],
["¿Qué es el derecho de hospitalidad?", "No ser tratado como enemigo al llegar a otro país", "Recibir comida y hotel gratis durante un viaje", "Tener la nacionalidad de cualquier país del mundo", "Que un ejército amigo pueda cruzar las fronteras", "Es un derecho a presentarse, no a quedarse para siempre. Piensa en los migrantes."],
["«Un pueblo de demonios» podría vivir en paz. ¿Qué quiere decir?", "Que bastan buenas instituciones, no gente santa", "Que los malos gobiernan mejor que los buenos", "Que la paz es imposible entre seres humanos", "Que hay que castigar con mucha dureza a los malvados", "Si son inteligentes, les conviene la ley."],
["Dos países firman la paz y guardan en secreto un plan de ataque. ¿Qué diría Kant?", "Que es una tregua, no una paz", "Que es prudente estar preparado", "Que la paz depende del más fuerte", "Que los secretos evitan las guerras", "Es su primer artículo preliminar."],
["¿Qué propone para unir a los Estados?", "Una federación de Estados libres", "Un imperio con un solo gobernante", "Una guerra final que acabe con todas", "Un ejército que ocupe los países débiles", "Suele verse como antecedente de la ONU."]
],
historia: [
["¿Qué es la «insociable sociabilidad»?", "Necesitar a los demás y querer imponerse a ellos", "Preferir estar solo y no hablar con nadie nunca", "Llevarse bien con todos sin tener conflictos", "Fingir amistad para conseguir lo que se quiere", "La tensión impulsa los talentos y las leyes."],
["¿Por qué crecen rectos los árboles del bosque?", "Porque compiten entre sí por la luz", "Porque un jardinero los endereza", "Porque ninguno de ellos molesta a los demás", "Porque crecen en tierra muy fértil", "La comparación explica cómo la competencia nos hace desarrollarnos."],
["«De madera tan torcida no se talla nada recto». ¿Qué consecuencia sacó Berlin?", "Desconfiar de quien promete una sociedad perfecta", "Renunciar a cualquier intento de mejorar el mundo", "Buscar un gobernante sin ningún defecto humano", "Separar a las personas rectas de las torcidas", "Imperfecto no significa que no se pueda mejorar."],
["Kant escribió jerarquías racistas. ¿Qué lectura es más rigurosa?", "Criticarlas, también con sus propios principios", "Ocultarlas para que no pierda prestigio", "Descartar toda su obra sin leerla nunca", "Justificarlas porque así pensaban todos", "No todos pensaban así: Herder y Condorcet, por ejemplo, defendieron posturas distintas."],
["¿Qué es pensar como cosmopolita?", "Verse también como ciudadano del mundo", "Viajar mucho y hablar varios idiomas", "Despreciar las costumbres del propio país", "Querer que todos vivan de la misma manera", "Los estoicos ya lo decían. ¿Lo recuerdas de ATARAXÍA?"]
]
};

const PREVIAS = {
konigsberg: {p: "¿Hay que viajar mucho para entender el mundo?", o: ["Sí", "No", "Ayuda, pero no basta"]},
aufklarung: {p: "¿Cuántas de tus opiniones las pensaste tú?", o: ["Casi todas", "Algunas", "Muy pocas, creo"]},
hume: {p: "¿Has cambiado de idea gracias a alguien que te contradijo?", o: ["Sí", "No", "Casi nunca lo reconozco"]},
copernico: {p: "¿Vemos las cosas como son o como somos?", o: ["Como son", "Como somos", "Un poco de las dos"]},
espacio: {p: "Si no hubiera nadie en el universo, ¿pasaría el tiempo?", o: ["Sí", "No", "No lo podemos saber"]},
categorias: {p: "¿Se puede ver algo sin saber qué es?", o: ["Sí", "No del todo", "Nunca lo había pensado"]},
limites: {p: "¿Se puede demostrar que Dios existe o que no existe?", o: ["Que existe, sí", "Que no existe, sí", "Ninguna de las dos"]},
voluntad: {p: "Ayudas a alguien para que te vean. ¿Es una buena acción?", o: ["Sí, la ayuda es la misma", "No", "Es útil, pero le falta algo"]},
imperativo: {p: "¿Y si todos hicieran lo que tú hiciste ayer?", o: ["El mundo iría bien", "Habría problemas", "Depende de qué cosa"]},
dignidad: {p: "¿Toda persona merece respeto, haga lo que haga?", o: ["Sí", "No", "Respeto sí, aprobación no"]},
mentira: {p: "¿Mentirías para salvar a un amigo?", o: ["Sí", "No", "Buscaría otra salida"]},
estrellas: {p: "¿Qué te asombra más?", o: ["El cielo de noche", "Que podamos hacer el bien", "Las dos cosas"]},
belleza: {p: "«Sobre gustos no hay disputas». ¿De acuerdo?", o: ["Sí", "No, se puede discutir", "Depende: comida sí, arte no"]},
paz: {p: "¿Es posible que un día no haya guerras?", o: ["Sí", "No", "Solo si cambiamos las instituciones"]},
historia: {p: "¿La competencia nos hace mejores o peores?", o: ["Mejores", "Peores", "Las dos cosas"]}
};

const LECTURAS = [
{id: "atrevete", t: "Es tan cómodo", d: "Kant contra la pereza", emo: "🕯️",
 x: "«La pereza y la cobardía son las causas por las que una parte tan grande de los seres humanos […] sigue siendo con gusto menor de edad durante toda su vida, y por las que resulta tan fácil a otros convertirse en sus tutores. ¡Es tan cómodo ser menor de edad! Si tengo un libro que piensa por mí, un director espiritual que tiene conciencia por mí, un médico que decide mi dieta, y así sucesivamente, no necesito esforzarme».",
 f: "Kant, Respuesta a la pregunta: ¿Qué es la Ilustración? (1784), con una omisión señalada. Versión en español para esta app.",
 q: [
 ["Según el texto, ¿qué ganan los «tutores» con nuestra pereza?", "Les resulta fácil dirigirnos", "Reciben un salario del Estado", "Aprenden a pensar por sí mismos", "Quedan libres de responsabilidades", "«Resulta tan fácil a otros convertirse en sus tutores».", 1],
 ["«Un libro que piensa por mí». ¿Qué tono tiene?", "Irónico: imita la excusa del perezoso", "Agradecido: elogia a los buenos libros", "Triste: lamenta que falten buenos médicos", "Neutral: describe varios oficios de la época", "La frase habla en primera persona para que nos reconozcamos.", 2],
 ["¿Cuál conclusión sería exagerada a partir de este texto?", "Nunca hay que seguir el consejo de un médico", "Leer no sirve si uno no piensa lo que lee", "Pensar por cuenta propia exige esfuerzo", "Quien no piensa se deja dirigir con facilidad", "Kant critica renunciar a pensar, no consultar a quien sabe.", 3]]},
{id: "tendero", t: "Tres vueltos", d: "¿Quién actúa por deber?", emo: "🪙",
 x: "Tres tenderos reciben del mismo niño un billete de veinte mil por una compra de cuatro mil. Los tres le devuelven dieciséis mil.\nDon Raúl: «Si lo engaño y se sabe, pierdo clientes».\nDoña Inés: «Este niño me cae muy bien, me recuerda a mi nieto».\nDon Efraín: «Hoy estoy apretado de plata y nadie se daría cuenta. Pero es suyo».",
 f: "Situación inventada para esta app, inspirada en el ejemplo del comerciante de la Fundamentación, sección I.",
 q: [
 ["¿Quién devuelve el dinero por interés?", "Don Raúl", "Doña Inés", "Don Efraín", "Ninguno de los tres", "Teme perder clientes.", 1],
 ["¿Para qué dice el texto que don Efraín está «apretado de plata»?", "Para que se vea que no lo mueven ni el interés ni el gusto", "Para que sintamos lástima por él y le compremos más", "Para mostrar que es peor comerciante que los otros dos", "Para explicar por qué los precios de su tienda son los más altos", "Si todo lo empuja a quedarse el dinero, el motivo es el deber.", 2],
 ["Alguien objeta: «El niño recibe lo mismo de los tres». ¿Qué respuesta es la más kantiana?", "Es cierto, pero solo de Efraín me fiaría si cambia lo que le conviene", "Es falso, porque Efraín le devolvió más dinero que los otros dos", "Es cierto, y por eso las tres acciones valen moralmente lo mismo", "Es falso, porque a Inés le importaba el niño más que a ninguno", "Quien actúa por principio no depende de que el interés o el cariño lo acompañen.", 3]]},
{id: "puerta", t: "Dos cartas sobre una puerta", d: "Constant y Kant", emo: "🚪",
 x: "Benjamin Constant (1797): Decir la verdad es un deber solo con quien tiene derecho a ella. Pero ningún ser humano tiene derecho a una verdad que perjudica a otros.\nKant (1797): Quien miente, por buena que sea su intención, debe responder de las consecuencias, aunque fueran imprevistas. Ser veraz en las declaraciones es un mandato de la razón que no admite que ninguna conveniencia lo limite.",
 f: "Resumen didáctico de las posiciones de Constant y de Kant (Sobre un supuesto derecho a mentir por amor a los hombres, 1797). No son citas literales.",
 q: [
 ["Para Constant, ¿con quién hay deber de decir la verdad?", "Con quien tiene derecho a ella", "Con cualquier persona, siempre", "Con los amigos, nunca con extraños", "Con nadie, si perjudica a uno mismo", "Es la condición que pone.", 1],
 ["¿Qué supuesto separa a los dos autores?", "Si el deber de ser veraz admite condiciones", "Si está permitido matar a un amigo", "Si las consecuencias se pueden prever", "Si la gente suele decir mentiras", "Para uno depende del otro; para Kant, no.", 2],
 ["¿Qué caso pone en mayor aprieto a la postura de Kant?", "Una familia que esconde perseguidos y oculta la verdad a la policía", "Un vendedor que dice que su producto usado es completamente nuevo", "Una estudiante que inventa una enfermedad para no hacer un examen", "Un político que promete obras que sabe que no va a poder cumplir", "En los otros tres casi todos aceptamos que mentir está mal.", 3]]},
{id: "gafas", t: "Las gafas verdes", d: "La crisis de un poeta", emo: "🟢",
 x: "Si todas las personas tuvieran cristales verdes en lugar de ojos, tendrían que juzgar que los objetos que ven son verdes, y nunca podrían decidir si sus ojos les muestran las cosas como son o si les añaden algo que no les pertenece a ellas, sino al ojo. Lo mismo pasa con el entendimiento: no podemos decidir si lo que llamamos verdad es de veras verdad o solo nos lo parece.",
 f: "Adaptación didáctica de una carta de Heinrich von Kleist a Wilhelmine von Zenge (22 de marzo de 1801).",
 q: [
 ["¿Qué no podrían decidir las personas de cristales verdes?", "Si el verde es de las cosas o de sus ojos", "Si los objetos que ven se mueven o no", "Si las demás personas también ven todo de color verde", "Si prefieren el verde a otros colores", "Lo dice la primera frase.", 1],
 ["¿Con qué compara Kleist los cristales?", "Con el entendimiento", "Con los objetos", "Con la mentira", "Con la oscuridad", "«Lo mismo pasa con el entendimiento».", 2],
 ["¿En qué se aparta Kleist de Kant?", "Kant no dice que la verdad de la ciencia sea solo apariencia", "Kant niega que nuestra mente ponga algo al conocer", "Kant cree que podemos quitarnos los cristales estudiando", "Kant piensa que las cosas en sí mismas son de color verde", "Para Kant los fenómenos son objetivos y comunes a todos. Kleist lo lee como una pérdida total.", 3]]}
];

for (const k in RETOS) RETOS[k] = RETOS[k].map(([p, a, b, c, d, e]) => ({p, o: [a, b, c, d], r: 0, e}));
LECTURAS.forEach(l => l.q = l.q.map(([p, a, b, c, d, e, n]) => ({p, o: [a, b, c, d], r: 0, e, c: n})));
