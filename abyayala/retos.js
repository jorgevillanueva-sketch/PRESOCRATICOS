// ABYA YALA · Preguntas, intuiciones previas y lecturas.
// Cada reto: [pregunta, respuesta correcta, tres distractores, explicación]. La app baraja las opciones.
const RETOS = {
guaman: [
["¿Qué es el «mundo al revés»?", "Que robaban los que debían proteger", "Que en el sur las estaciones cambian", "Que los incas caminaban hacia atrás", "Que el rey vivía lejos de sus tierras", "La conquista invirtió el orden justo."],
["¿Por qué incluyó casi 400 dibujos?", "Porque también con imágenes se argumenta", "Porque no sabía escribir en español", "Porque el rey prefería los libros con arte", "Porque eran un adorno que estaba de moda", "Un dibujo de un abuso es una denuncia."],
["¿Le llegó la carta al rey?", "No: apareció en Copenhague en 1908", "Sí: y el rey le respondió en 1616", "No: la quemaron los corregidores", "Sí: por eso se hicieron nuevas leyes", "Tres siglos sin lectores."],
["¿Quién habla en la obra?", "Un indígena que conoce los dos mundos", "Un sacerdote español que defiende a los indios", "Un historiador europeo que nunca viajó", "Un inca que gobernó antes de la conquista", "Quechua y español. Las Casas, en cambio, denunciaba desde el otro lado."],
["Guamán Poma defendía a los pueblos andinos, pero también jerarquías y separaciones. ¿Cómo leerlo?", "Como un pensador complejo, no como un santo", "Como un traidor, porque escribía al rey", "Como un moderno que pensaba igual que hoy", "Como un autor sin interés para la filosofía", "Desconfiaba, por ejemplo, del mestizaje. Entenderlo es no idealizarlo."]
],
sorjuana: [
["¿Qué pide sor Juana en la Respuesta?", "Que las mujeres puedan estudiar", "Que cierren todos los conventos", "Que la nombren obispa de Puebla", "Que se prohíban los sermones", "Con razones, ejemplos y mucha ironía."],
["«Filosofías de cocina» suena a poca cosa. ¿Qué hace ella con esa idea?", "Le da la vuelta: allí también hay ciencia", "La acepta y deja de escribir ese mismo día", "La usa para enseñar recetas a las monjas", "La critica porque nunca le gustó cocinar", "Vuelve elogio lo que era desprecio."],
["¿Por qué está en ABYA YALA y también en COGITO?", "Porque es filosofía del Barroco y es americana", "Porque hubo dos autoras con el mismo nombre", "Porque estudió en Europa y murió en América", "Porque fue alumna de Descartes en México", "Los mapas de la filosofía suelen olvidarla."],
["El obispo firmó con nombre de monja. ¿Qué pretendía?", "Dar un consejo que sonara de igual a igual", "Hacerle una broma por su cumpleaños", "Esconderse de los jueces de la Inquisición española", "Vender más ejemplares de la carta", "Un poder que se disfraza de amistad."],
["¿Quién la habría entendido mejor?", "Olympe de Gouges", "Auguste Comte", "Herbert Spencer", "Gottlob Frege", "Las dos usan las palabras del poder para responderle."]
],
rodriguez: [
["¿Qué significa «o inventamos o erramos»?", "Que copiar modelos ajenos nos hará fallar", "Que equivocarse es peor que no hacer nada", "Que hay que inventar máquinas para vender", "Que los inventores nunca se equivocan", "Instituciones originales para una América original."],
["¿Quiénes debían ir juntos a su escuela?", "Todos: indígenas, negros, mestizos y pobres", "Solo los hijos de los héroes de la guerra", "Solo los niños, porque las niñas trabajaban", "Solo quienes pudieran pagar el maestro", "Y aprender oficios además de letras."],
["¿Por qué fracasaron sus escuelas?", "Porque las élites se escandalizaron", "Porque los niños no querían estudiar", "Porque Bolívar mandó cerrarlas todas", "Porque se escribían los libros en francés", "Ideas adelantadas y pocos aliados."],
["Un país copia una ley extranjera sin adaptarla. ¿Qué le diría?", "«Originales han de ser las instituciones»", "«Copien mejor y no habrá problemas»", "«Las leyes no sirven en América»", "«Hay que volver a obedecer a España»", "Montesquieu también pedía leyes a la medida de cada pueblo."],
["¿Rechazaba todo lo europeo?", "No: aprendió de Europa para crear algo propio", "Sí: nunca leyó un libro escrito en Europa", "No: quería que América fuera en todo igual a Francia", "Sí: por eso no salió jamás de Caracas", "Vivió allá más de veinte años. Inventar no es ignorar."]
],
marti: [
["«Trincheras de ideas valen más que trincheras de piedra». ¿Qué defiende?", "Que pensar también es luchar", "Que la guerra es siempre inútil", "Que las murallas son más seguras", "Que los poetas no deben pelear", "Y él mismo murió en combate."],
["¿Qué opone a «civilización y barbarie»?", "Falsa erudición y naturaleza", "Riqueza y pobreza", "Ciudad y campo", "Norte y sur", "Responde a Sarmiento."],
["¿Qué debe conocer quien gobierna?", "Su propio país", "La historia de Grecia", "Las leyes de Francia", "La lengua inglesa", "«El buen gobernante en América no es el que sabe cómo se gobierna el alemán o el francés», escribió, sino el que conoce los elementos de su país."],
["Un colegio enseña los ríos de Europa y no el arroyo del pueblo. ¿Qué diría Martí?", "Que se empiece por conocer lo propio", "Que se dejen de estudiar otros países", "Que los ríos no son un tema importante", "Que se estudien en el idioma original", "Lo propio primero; no lo propio únicamente. «Injértese en nuestras repúblicas el mundo; pero el tronco ha de ser el de nuestras repúblicas»."],
["¿De qué peligro advertía?", "Del poder de Estados Unidos", "Del regreso de los incas", "De la llegada de poetas europeos", "De la falta de trincheras", "Vivió allí quince años y lo conocía por dentro."]
],
mariategui: [
["¿Cuál era la raíz del «problema del indio»?", "La propiedad de la tierra", "La falta de escuelas", "La diferencia de razas", "La distancia con Lima", "No basta educar a quien no tiene dónde vivir."],
["¿Qué quería decir con «creación heroica»?", "Que el socialismo debía hacerse a la peruana", "Que hacían falta héroes militares en el Perú", "Que los artistas debían pintar a los incas", "Que había que obedecer a los líderes de Europa", "«Ni calco ni copia»."],
["¿Qué era el ayllu?", "Una comunidad andina de trabajo y tierra", "Una revista de arte fundada en Lima", "Un impuesto que cobraban los españoles", "Un tejido que usaban los sabios incas", "Mariátegui vio allí una semilla para el futuro."],
["¿Qué frase le habría gustado más?", "«O inventamos o erramos»", "«Orden y progreso»", "«El Estado soy yo»", "«Solo sobreviven los más aptos»", "Es de Simón Rodríguez."],
["¿Qué crítica se le puede hacer?", "Que a veces idealizó el pasado de los incas", "Que no leyó nunca a ningún autor europeo", "Que escribió desde una silla de ruedas", "Que publicó poemas y dibujos en una revista política", "El Imperio inca también tenía dominación. Los otros datos no son críticas."]
],
salazar: [
["¿Por qué decía que nuestra filosofía era inauténtica?", "Porque repetía ideas ajenas a su realidad", "Porque se escribía en español y portugués", "Porque los filósofos no tenían talento", "Porque no había universidades en América", "Síntoma de la dominación, no falta de capacidad."],
["¿Qué respondió Leopoldo Zea?", "Que pensar desde aquí ya es filosofía", "Que la filosofía es solo de los griegos", "Que hay que esperar mil años más", "Que era mejor dedicarse a la poesía", "«La filosofía americana como filosofía sin más», 1969."],
["¿Cómo podría ser auténtica, según él?", "Siendo conciencia crítica de la dominación", "Olvidando a todos los autores de Europa", "Escribiéndose solo en lenguas indígenas", "Imitando mejor lo que se hace en París", "Pensar para superarla."],
["Un estudiante de Santo Tomás escribe sobre su barrio usando a Kant. ¿Qué lo haría auténtico?", "Que piense su problema y no solo repita", "Que no mencione el nombre de Kant", "Que use palabras difíciles de entender", "Que su profesor sea extranjero", "Lo decisivo no es de dónde viene la idea, sino qué haces con ella."],
["¿Se aplica su sospecha a él mismo?", "Sí: usa ideas europeas para hacer su crítica", "No: porque escribió el libro en Lima", "No: porque la crítica solo vale para los demás autores", "Sí: porque era un profesor extranjero", "Una buena crítica se deja aplicar a quien la hace."]
],
freire: [
["¿Qué es la educación bancaria?", "Depositar datos en estudiantes pasivos", "Enseñar a los jóvenes a ahorrar dinero", "Pagar por estudiar en un buen colegio", "Guardar los libros en un lugar seguro", "El estudiante archiva y no pregunta."],
["¿Por qué empezaba por palabras como «ladrillo» o «salario»?", "Porque eran de la vida de quienes aprendían", "Porque son palabras cortas y muy fáciles", "Porque las escogía el gobierno de Brasil", "Porque todas ellas empiezan con letras distintas", "Leer la palabra y leer el mundo."],
["¿Cuál pregunta es más problematizadora?", "«¿Por qué falta el agua en el barrio?»", "«¿Cuál es la fórmula química del agua?»", "«¿En qué página está la palabra agua?»", "«¿Cuántas letras tiene la palabra agua?»", "Parte de la realidad y pide comprenderla para cambiarla."],
["«Nadie educa a nadie». ¿Sobra entonces el profesor?", "No: enseña y aprende en diálogo", "Sí: cada uno aprende por su cuenta", "No: porque él es quien pone la nota", "Sí: basta con un buen computador", "Freire criticó también el dejar hacer sin guía."],
["¿Con quién comparte más ideas?", "Con Dewey", "Con Comte", "Con Spencer", "Con Bentham", "Experiencia, diálogo y democracia. Freire añade la lucha contra la opresión."]
],
gutierrez: [
["¿Qué es la pobreza para Gutiérrez?", "Una injusticia con causas", "Un destino que hay que aceptar", "Una prueba que envía Dios", "Un castigo por no trabajar", "«No es un destino, una maldición, una fatalidad»."],
["¿Qué viene primero en su teología?", "El compromiso con los pobres", "La lectura de los tratados", "La autorización de los obispos", "El debate en la universidad", "Después, la reflexión crítica a la luz de la fe."],
["¿Qué significa opción «preferencial»?", "Que los pobres van primero, sin excluir a nadie", "Que Dios solo ama a quienes no tienen dinero", "Que los pobres pueden elegir su propia religión", "Que cada parroquia escoge a quién ayudar", "Preferencia no es exclusividad."],
["¿Qué ciudad colombiana fue clave en 1968?", "Medellín", "Bogotá", "Cartagena", "Barranquilla", "II Conferencia del Episcopado Latinoamericano."],
["Regalas mercados cada diciembre. ¿Qué te preguntaría?", "¿Y por qué siguen faltando en enero?", "¿Y qué productos pusiste en la bolsa?", "¿Y quién tomó las fotos de la entrega?", "¿Y cuántas personas te lo agradecieron?", "La ayuda alivia; además hay que ir a las causas."]
],
dussel: [
["¿Qué viene antes del «yo pienso»?", "El «yo conquisto»", "El «yo dudo»", "El «yo trabajo»", "El «yo existo»", "1492 antes que 1637."],
["¿Desde dónde propone pensar?", "Desde las víctimas del sistema", "Desde el centro de Europa", "Desde ningún lugar concreto", "Desde el poder del Estado", "La periferia ve lo que el centro no quiere ver."],
["¿A quién debe la idea del rostro del Otro?", "A Levinas", "A Hegel", "A Hobbes", "A Comte", "Levinas pensaba en el Otro; Dussel lo busca en América Latina."],
["¿Qué es la transmodernidad?", "Un diálogo entre culturas sin que una mande", "Una época en la que ya no hay ninguna ciencia", "Un regreso a la vida antes de 1492", "Una moda que viene después de lo moderno", "No rechaza lo moderno: no acepta que sea lo único."],
["¿Niega Dussel el valor de Descartes?", "No: pide ver el mundo que lo hizo posible", "Sí: dice que nunca se debe volver a leer", "No: lo considera el primer latinoamericano", "Sí: porque Descartes fue un conquistador", "Situar no es censurar."]
],
quijano: [
["¿En qué se diferencian colonialismo y colonialidad?", "Uno terminó; la otra continúa", "Uno es bueno; la otra es mala", "Uno es de España; la otra, de Francia", "Uno es una teoría; la otra, un país", "Se fueron los virreyes, quedaron las jerarquías."],
["¿Qué papel tuvo la idea de «raza»?", "Repartir quién manda y quién trabaja", "Describir bien cómo somos por dentro", "Unir a todos los pueblos del mundo", "Explicar el clima de cada continente", "Es una clasificación social, no un hecho de la biología."],
["«Pelo malo». ¿Por qué es colonialidad en una frase?", "Porque toma como bueno un modelo europeo", "Porque habla de una enfermedad del cabello", "Porque es una frase que se usa muy poco", "Porque viene de una lengua indígena", "Nadie la inventó ayer, y sigue doliendo hoy."],
["¿Qué es el eurocentrismo?", "Creer que solo lo europeo es universal", "Vivir en el centro de una ciudad europea", "Estudiar la historia de los europeos", "Usar el euro para comparar los precios", "Estudiar a Europa no es eurocentrismo. Tomarla por medida de todo, sí."],
["Decir que un saber es ancestral, ¿basta para saber que es verdadero?", "No: también merece ser estudiado y discutido", "Sí: lo antiguo siempre es más verdadero", "No: porque solo la ciencia europea dice la verdad", "Sí: discutirlo sería una falta de respeto", "Respetar un saber es tomarlo en serio, y eso incluye hacerle preguntas."]
],
lugones: [
["¿Qué une Lugones?", "La crítica colonial y el feminismo", "La religión y la economía", "La física y la poesía", "El arte y la guerra", "Dos conversaciones que casi no se hablaban."],
["¿Qué diferencia hizo el sistema colonial entre las mujeres?", "Blancas frágiles; las demás, fuerza de trabajo", "Todas fueron tratadas exactamente igual", "Las indígenas tuvieron más derechos", "Las blancas trabajaban más en las minas", "El lado «claro» y el lado «oscuro» del sistema."],
["Una mujer afro es rechazada en un empleo. ¿Qué evita hacer Lugones?", "Separar si fue por ser mujer o por ser negra", "Preguntar qué le dijeron en la entrevista", "Buscar otras mujeres con la misma historia", "Pensar que hubo alguna discriminación", "Los hilos están entretejidos."],
["¿Dónde se publicó en español «Colonialidad y género»?", "En una revista de Bogotá", "En una editorial de París", "En un periódico de Lima", "En un blog de Nueva York", "Tabula Rasa, de la Universidad Colegio Mayor de Cundinamarca."],
["¿Qué le diría a Beauvoir?", "Que «la mujer» no es una sola experiencia", "Que las mujeres nacen y no se hacen", "Que el feminismo no sirve en América", "Que hay que olvidar para siempre la palabra «género»", "Pregunta: ¿qué mujer tienes en mente cuando dices «la mujer»?"]
],
buenvivir: [
["¿Qué es el sumak kawsay?", "Vivir en armonía con otros y con la naturaleza", "Tener cada año más dinero que el anterior", "Vivir tranquilo sin tener que trabajar nunca", "Hacer ejercicio y comer de forma saludable", "En kichwa, «vida en plenitud»."],
["¿Qué hizo primero el Ecuador en 2008?", "Reconocer derechos a la naturaleza", "Prohibir que se cortaran los árboles", "Abolir la propiedad de la tierra", "Declarar oficial la lengua inglesa", "Artículo 71 de su Constitución."],
["¿Qué reconoció la sentencia T-622 de 2016?", "Al río Atrato como sujeto de derechos", "Al río Magdalena como el más largo", "A la Amazonía como parque de Brasil", "A la minería como un derecho humano", "Con guardianes de las comunidades."],
["«Un río no puede tener derechos: no es una persona». ¿Qué respuesta es buena?", "Una empresa tampoco lo es y los tiene", "Los ríos hablan, pero no los entendemos", "Los jueces no saben qué es una persona", "Los derechos no sirven para nada", "Ser sujeto de derechos es una decisión jurídica, con razones que se pueden discutir."],
["¿Qué dificultad real hay?", "Que se escriba en la ley y no se cumpla", "Que la palabra es difícil de pronunciar", "Que los pueblos andinos no la conocen", "Que la naturaleza no necesita cuidados", "El Atrato sigue contaminado. Reconocer es un comienzo."]
],
zuleta: [
["¿Qué critica Zuleta?", "Nuestros sueños de una felicidad fácil", "Nuestra costumbre de leer novelas", "Nuestro deseo de tener amigos", "Nuestro interés por la política", "Un paraíso sin preguntas ni conflicto."],
["¿Cuál relación elegiría?", "Una que me discute y me hace crecer", "Una que siempre me da la razón", "Una en la que nunca se habla", "Una en la que yo mando", "Lo difícil no es un defecto del amor."],
["Pides a una aplicación el resumen para no leer. ¿Qué diría?", "Que evitas justo lo que te formaría", "Que haces bien: lo difícil es inútil", "Que la aplicación debe leer más despacio", "Que los libros ya no tienen lectores", "«Nuestro amor a las cadenas»: la comodidad también ata."],
["¿Qué pide de una democracia?", "Discutir sin volver enemigo al que discrepa", "Que todos lleguen a pensar lo mismo", "Que gobierne quien tenga más estudios", "Que se eviten los temas que dividen", "Un conflicto sin exterminio: urgente en Colombia."],
["Zuleta dejó el colegio. ¿Es un argumento para dejarlo?", "No: él estudió toda la vida y con rigor", "Sí: los mejores siempre abandonan", "No: porque nunca llegó a ser una persona conocida", "Sí: porque la escuela impide pensar", "¿Recuerdas los náufragos de Bacon? Falta contar a quienes lo dejaron y no fueron Zuleta."]
],
falsborda: [
["¿Con quién se investiga en la IAP?", "Con la comunidad", "Con los ministros", "Con los periodistas", "Con otros expertos", "La gente pasa de objeto a sujeto."],
["¿De dónde viene «sentipensante»?", "De los pescadores del Caribe colombiano", "De un poema de Eduardo Galeano", "De un manual de sociología alemán", "De una lengua hablada en los Andes", "Galeano la hizo famosa; Fals Borda la recogió."],
["¿Por qué escribió en dos canales la Historia doble de la Costa?", "Para que la leyeran académicos y campesinos", "Para que pareciera más larga e importante", "Para que se vendiera en dos países a la vez", "Para que nadie supiera cuál era la verdadera", "Un canal cuenta; el otro explica."],
["Tu curso quiere estudiar la basura del barrio. ¿Qué haría Fals Borda primero?", "Preguntar a los vecinos qué quieren saber", "Escribir las conclusiones y repartirlas por las casas", "Medir la basura sin hablar con nadie", "Buscar un estudio hecho en otro país", "Investigar juntos también es decidir juntos la pregunta."],
["¿Qué riesgo debe cuidar esta forma de investigar?", "Que el compromiso no impida ver lo que incomoda", "Que los campesinos aprendan demasiado sobre el tema estudiado", "Que los académicos salgan de la universidad", "Que se mezclen la historia y la sociología", "Sentir y pensar: ninguno de los dos puede faltar."]
]
};

const PREVIAS = {
guaman: {p: "¿Le escribirías a un presidente para denunciar una injusticia?", o: ["Sí", "No serviría", "Con otros, sí"]},
sorjuana: {p: "¿Te han dicho que algo «no es para ti»?", o: ["Sí", "No", "Me lo he dicho yo"]},
rodriguez: {p: "¿Es mejor copiar lo que funciona o inventar?", o: ["Copiar", "Inventar", "Adaptar"]},
marti: {p: "¿Qué conoces mejor?", o: ["La historia de mi país", "La de otros países", "Ninguna de las dos"]},
mariategui: {p: "¿Por qué hay pueblos más pobres que otros?", o: ["Por falta de educación", "Por cómo se repartió la tierra", "Por muchas causas"]},
salazar: {p: "¿Hay filosofía colombiana?", o: ["Sí", "No", "No conozco ninguna"]},
freire: {p: "¿Cuándo aprendes más?", o: ["Cuando pregunto", "Cuando copio", "Cuando enseño a otro"]},
gutierrez: {p: "¿La pobreza se puede acabar?", o: ["Sí", "No", "Si cambian las causas"]},
dussel: {p: "¿Se ve distinta la historia desde abajo?", o: ["Sí", "No", "Nunca lo había pensado"]},
quijano: {p: "¿Se juzga a la gente por su color de piel en tu ciudad?", o: ["Sí", "No", "Se niega, pero pasa"]},
lugones: {p: "¿Todas las mujeres viven los mismos problemas?", o: ["Sí", "No", "Algunos en común"]},
buenvivir: {p: "¿Puede un río tener derechos?", o: ["Sí", "No", "Depende de para qué"]},
zuleta: {p: "¿Te gustaría una vida sin ninguna dificultad?", o: ["Sí", "No", "Por unos días"]},
falsborda: {p: "¿Quién sabe más del río?", o: ["Quien lo estudia", "Quien pesca en él", "Los dos, juntos"]}
};

const LECTURAS = [
{id: "dificultad", t: "Un paraíso aburrido", d: "Zuleta y la imaginación pobre", emo: "🏝️",
 x: "«La pobreza y la impotencia de la imaginación nunca se manifiestan de una manera tan clara como cuando se trata de imaginar la felicidad».\nZuleta explica que entonces inventamos paraísos: islas afortunadas, un país donde nada cuesta. Una vida sin riesgos, sin lucha, sin búsqueda de superación y sin muerte; y, por tanto, también sin carencias y sin deseo. El problema, dice, no es solo que no consigamos lo que deseamos: es que deseamos mal. En lugar de una relación humana inquietante, compleja y perdible, que nos anime a cambiar, deseamos un idilio sin sombras y sin peligros.",
 f: "Zuleta, Elogio de la dificultad (1980): primera frase citada; el resto es paráfrasis cercana para esta app.",
 q: [
 ["¿Qué le falta al paraíso que imaginamos?", "Riesgo, lucha y deseo", "Islas, sol y descanso", "Amor, amigos y familia", "Dinero, salud y trabajo", "Sin carencias, dice, tampoco hay deseo.", 1],
 ["«Es que deseamos mal». ¿Qué cambia esta frase?", "Lleva el problema de lo que falta a lo que queremos", "Lleva el problema de la felicidad al dinero que cuesta", "Lleva la culpa de nosotros a quienes nos gobiernan", "Lleva el tema del amor a los viajes por islas lejanas", "No es que no llegue el paraíso: es que era un mal paraíso.", 2],
 ["¿Cuál caso NO sirve para defender la dificultad de la que habla?", "Una familia que no tiene agua potable", "Una amistad que sobrevive a un desacuerdo", "Una novela larga que obliga a releer", "Un debate en el que hay que cambiar de idea", "Zuleta elogia la dificultad que hace crecer, no la injusticia. Confundirlas sería cruel.", 3]]},
{id: "rio", t: "Habla el guardián", d: "Un río ante los jueces", emo: "🌊",
 x: "Juez: ¿Usted a quién representa?\nGuardiana: Al río, señoría.\nAbogado de la empresa: Un río es una cosa. No sufre, no vota, no paga impuestos.\nGuardiana: Mi abuela no decía «el río». Decía «el que nos cría». Pero, si prefiere sus palabras: su empresa tampoco sufre ni vota, y aquí está usted hablando por ella.\nEl juez dejó de escribir.\nGuardiana: No le pido que crea lo que creía mi abuela. Le pido que el agua no traiga mercurio.",
 f: "Escena inventada para esta app, inspirada en la sentencia T-622 de 2016 de la Corte Constitucional (río Atrato). No reproduce palabras del proceso.",
 q: [
 ["¿Qué pide en concreto la guardiana?", "Que el agua no lleve mercurio", "Que la empresa pague más impuestos", "Que el juez crea en su abuela", "Que el río pueda votar", "Está en la última línea.", 1],
 ["¿Cómo responde al abogado?", "Usa su propio criterio contra él", "Cambia de tema para no contestar", "Repite que el río es sagrado", "Lo insulta por defender a la empresa", "Tampoco la empresa sufre ni vota, y tiene quien hable por ella.", 2],
 ["¿Qué muestra que ella use los dos lenguajes?", "Que saberes distintos pueden apoyar un mismo derecho", "Que las creencias de los abuelos son prueba científica", "Que el derecho moderno no sirve para cuidar los ríos", "Que hay que escoger entre la tradición y los jueces", "Diálogo de saberes: ni imponer la creencia ni despreciarla.", 3]]},
{id: "banco", t: "Dos clases sobre el agua", d: "Depositar o preguntar", emo: "💧",
 x: "Clase 1. El profesor dicta: «El agua potable es la que se puede beber sin riesgo». Los estudiantes copian. En el examen escriben lo mismo. Todos sacan cinco.\nClase 2. La profesora pregunta: «¿Quién hierve el agua en su casa?». Levantan la mano diecinueve. «¿Por qué ustedes y no los del barrio del centro?». Hay un silencio, después muchas voces. Al final también copian la definición. Y escriben una carta al acueducto.",
 f: "Situación inventada para esta app a partir de Freire, Pedagogía del oprimido, cap. 2.",
 q: [
 ["¿Qué tienen en común las dos clases?", "En las dos se aprende la definición", "En las dos se escribe una carta", "En las dos todos sacan cinco", "En las dos se habla del centro", "«Al final también copian la definición».", 1],
 ["¿Qué función tiene la segunda pregunta de la profesora?", "Pasar de un hecho a buscar sus causas", "Comprobar cuántos hicieron la tarea", "Hacer que los estudiantes sientan vergüenza", "Cambiar de tema para descansar un poco", "Problematizar: ¿por qué unos sí y otros no?", 2],
 ["«La clase 2 es política y no educación». ¿Qué respondería Freire?", "Que callar las causas también es tomar partido", "Que tiene razón y se debe volver a la clase 1", "Que en la escuela solo hay que hablar de política", "Que la definición de agua potable es una mentira", "Para Freire no hay educación neutral. Es una tesis discutible, y se puede discutir.", 3]]},
{id: "indio", t: "Dos explicaciones", d: "Mariátegui frente a un discurso", emo: "🌄",
 x: "Un senador, 1920: «El atraso del indio se debe a su raza y a su ignorancia. Hay que educarlo, y con el tiempo se civilizará».\nUna mujer de la comunidad: «Mi abuelo tenía papa, llamas y agua. La hacienda corrió la cerca tres veces. Ahora trabajamos para pagar la papa que antes sembrábamos. Mándenos escuela, sí. Pero devuelvan la tierra».",
 f: "Voces inventadas para esta app a partir de los 7 ensayos de interpretación de la realidad peruana (1928) de Mariátegui.",
 q: [
 ["Según la mujer, ¿qué hizo la hacienda?", "Correr la cerca y quedarse con su tierra", "Construir una escuela para la comunidad", "Comprar la papa a un precio muy justo", "Regalar llamas a los más ancianos", "Tres veces.", 1],
 ["¿En qué coinciden los dos?", "En que haga falta una escuela", "En la causa de la pobreza", "En la solución del problema", "En lo que significa ser indio", "«Mándenos escuela, sí. Pero…».", 2],
 ["¿Qué tesis de Mariátegui confirma el relato de la mujer?", "Que el problema tiene su raíz en la propiedad de la tierra", "Que el socialismo debe copiar los modelos de Europa", "Que los pueblos indígenas rechazan toda educación", "Que la diferencia entre las razas explica la pobreza", "El senador pone la causa en la persona; ella, en lo que le quitaron.", 3]]}
];

for (const k in RETOS) RETOS[k] = RETOS[k].map(([p, a, b, c, d, e]) => ({p, o: [a, b, c, d], r: 0, e}));
LECTURAS.forEach(l => l.q = l.q.map(([p, a, b, c, d, e, n]) => ({p, o: [a, b, c, d], r: 0, e, c: n})));
