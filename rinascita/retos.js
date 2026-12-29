// RINASCITA · Preguntas, intuiciones previas y lecturas.
// Cada reto: [pregunta, respuesta correcta, tres distractores, explicación]. La app baraja las opciones.
const RETOS = {
petrarca: [
["¿Qué buscaban los humanistas?", "Recuperar las lenguas y los textos de la Antigüedad", "Reemplazar la religión cristiana por la griega", "Descubrir medicinas en los libros antiguos", "Ayudar a los pobres con donaciones a los hospitales", "«Humanista» no significaba entonces «persona bondadosa»: venía de los studia humanitatis."],
["¿Qué le hace pensar la frase de Agustín en la cima del Ventoux?", "Que admiramos el mundo y nos olvidamos de nosotros", "Que subir montañas es peligroso para el alma", "Que el paisaje es más importante que los libros", "Que la naturaleza es una ilusión de los sentidos", "Baja en silencio, mirando hacia dentro."],
["Llamó «oscuros» a los siglos anteriores. ¿Qué piensan hoy los historiadores?", "Que esa imagen es injusta y hay que matizarla", "Que tenía razón: no se escribió nada valioso", "Que esos siglos no existieron: son un error de calendario", "Que la época más oscura fue la del propio Petrarca", "Universidades, catedrales, Toledo, Tomás… Ya lo viste en SUMMA."],
["¿Qué sospechan muchos estudiosos sobre la carta del Ventoux?", "Que la reescribió años después con intención literaria", "Que la escribió otro autor después de su muerte", "Que nunca hubo ninguna montaña con ese nombre", "Que copió la subida de una novela de Boccaccio", "No tiene por qué ser mentira; tampoco es un simple diario."],
["¿Qué significa «humanidades» en tu colegio, según este origen?", "Los saberes que forman personas: lengua, historia, filosofía", "Las obras de caridad que organiza la institución", "Las ciencias que estudian el cuerpo humano", "Las materias que se dejan para quien no entiende matemáticas", "Studia humanitatis: gramática, retórica, poesía, historia y filosofía moral."]
],
pico: [
["¿Por qué es digno el ser humano, según Pico?", "Porque puede decidir qué llegar a ser", "Porque es el animal más fuerte", "Porque ocupa el centro del universo", "Porque obedece mejor que los ángeles las órdenes de Dios", "No tiene un lugar fijo: esa apertura es su grandeza y su riesgo."],
["¿Qué quiere decir al compararlo con un camaleón?", "Que puede transformarse", "Que engaña a los demás", "Que se esconde del peligro", "Que cambia de opinión para agradar", "La imagen es positiva: no está encerrado en una naturaleza."],
["¿Qué proponía con sus 900 tesis?", "Que las distintas tradiciones se pueden armonizar", "Que solo la filosofía griega dice la verdad", "Que el papa no debía intervenir en Florencia", "Que las religiones debían desaparecer con el tiempo", "Reunió ideas griegas, cristianas, judías, árabes y cabalistas."],
["«Puedes hacerte a ti mismo». ¿Qué objeción se le puede hacer?", "Que nadie elige desde cero: cuentan la familia, el dinero y la época", "Que los seres humanos somos incapaces de cambiar", "Que Pico era muy joven cuando escribió el discurso", "Que los animales también deciden libremente cómo quieren vivir", "Un buen debate: la libertad es real, pero no todos parten del mismo lugar."],
["¿Qué dato sorprende sobre la Oración?", "Nunca se pronunció y el título no es de Pico", "Se pronunció ante el papa, que la aplaudió", "Se escribió en italiano y se tradujo al latín", "Se perdió durante cuatro siglos en un monasterio", "El debate fue suspendido; el título lo pusieron editores posteriores."]
],
christine: [
["¿Qué hace Christine ante tantos libros que hablan mal de las mujeres?", "Los contrasta con su experiencia y con la razón", "Los quema en la plaza delante de la universidad", "Los acepta, porque los escribieron sabios famosos", "Escribe un libro que habla mal de todos los hombres", "Que muchos lo digan no lo hace verdadero."],
["¿Cómo explica que haya menos mujeres sabias?", "Por falta de educación, no de capacidad", "Por voluntad de las propias mujeres", "Por una diferencia natural en la inteligencia", "Por un castigo que viene desde el origen del mundo", "Si las niñas fueran a la escuela, aprenderían igual (I 27)."],
["¿Con qué construye la ciudad de las damas?", "Con historias de mujeres valiosas", "Con las piedras de un castillo de París", "Con el dinero de los reyes de Francia", "Con las leyes que escribió su padre para la corte", "Es una alegoría: cada historia es una piedra."],
["¿Quiénes la ayudan en el libro?", "Razón, Rectitud y Justicia", "Fe, Esperanza y Caridad", "Locura, Fortuna y Virtud", "Juana de Arco, Laura y Beatriz", "Son figuras alegóricas, como la Filosofía de Boecio."],
["Un compañero dice: «Si fueran tan capaces, habría más filósofas en el libro». ¿Qué respondería ella?", "Que mires quién pudo estudiar y quién escribió la historia", "Que los libros de texto siempre dicen toda la verdad", "Que la filosofía no es una actividad para las mujeres", "Que el número de autoras depende solo del talento", "La ausencia tiene causas. Rescatar nombres es parte de la tarea."]
],
erasmo: [
["¿Quién habla en el Elogio de la locura?", "La Locura, que se alaba a sí misma", "Erasmo, que confiesa sus errores", "Tomás Moro, que defiende a su amigo", "Un loco que huyó del hospital de Róterdam", "La sátira permite decir verdades incómodas con risa."],
["«La guerra es dulce para quien no la ha probado». ¿A quién critica?", "A quien la decide o la aplaude sin sufrirla", "Al soldado que tiene miedo de combatir", "A quien estudia la historia de las batallas", "Al pueblo que no quiere defender su país", "Dulce bellum inexpertis. ¿Dónde se ve hoy?"],
["¿Qué significa volver «a las fuentes»?", "Leer los textos en su lengua original", "Vivir en el campo, cerca del agua", "Repetir lo que enseñaron los abuelos", "Abandonar los libros y confiar en la experiencia", "Ad fontes. Por eso editó el Nuevo Testamento en griego."],
["¿En qué discrepó de Lutero?", "En que el ser humano conserva libertad para el bien", "En que la Iglesia no necesitaba ningún cambio", "En que la Biblia no debía leerse nunca", "En que la guerra era la mejor manera de resolver el conflicto", "Fue el debate sobre el libre albedrío (1524-1525)."],
["¿Qué caracteriza su posición en los conflictos religiosos?", "Criticó abusos sin entregarse a un bando", "Cambió de bando según quién le pagara", "Evitó escribir sobre asuntos de religión", "Apoyó que se castigara con la muerte a los herejes", "Por eso recibió críticas de los dos lados."]
],
maquiavelo: [
["¿Cuál es la novedad de su método?", "Estudia la política como es, no como debería ser", "Describe un Estado ideal gobernado por sabios", "Deduce la política de los mandamientos religiosos", "Escribe la política en forma de fábulas de animales", "La «verdad efectiva de la cosa» (El príncipe XV)."],
["¿Qué dice exactamente sobre ser temido o amado?", "Que, si no se puede ser ambas cosas, es más seguro ser temido", "Que un gobernante debe procurar que todos lo odien y le teman", "Que ser amado es lo único que garantiza conservar el poder", "Que da igual, porque la fortuna lo decide todo", "Y añade que hay que evitar ser odiado (XVII)."],
["«El fin justifica los medios» suele llevar su firma. ¿Qué es más exacto?", "Es un resumen popular: él no lo escribió así", "Es la primera frase de El príncipe", "Es una frase que usó en una carta a su amigo Vettori", "Es un invento de los Médici para desprestigiarlo en Florencia", "Escribió que «se mira al fin» donde no hay tribunal al que reclamar (XVIII)."],
["¿Qué es la virtù?", "La capacidad de actuar bien ante cada ocasión política", "La bondad moral de quien nunca hace daño", "La suerte que acompaña a los poderosos", "La obediencia del pueblo a su príncipe", "No es la virtud cristiana ni la de Aristóteles."],
["¿Qué obra complica la imagen de Maquiavelo como maestro de tiranos?", "Los Discursos, donde elogia la república", "La Utopía, donde elimina la propiedad", "El Elogio de la locura, donde se burla del poder", "La Oración, donde defiende la dignidad", "Las otras son de Moro, Erasmo y Pico."]
],
moro: [
["¿Qué quiere decir «utopía»?", "No lugar", "Isla feliz", "Sociedad perfecta", "Sueño imposible", "Ou-tópos, con un juego con eu-tópos, «buen lugar». Los otros sentidos vinieron después."],
["Las ovejas «devoran a los hombres». ¿Qué denuncia?", "Que el negocio de la lana expulsa a los campesinos", "Que una plaga de animales salvajes ataca los pueblos", "Que los pobres comen demasiada carne", "Que los pastores maltratan a sus animales en el campo", "Se cercaban las tierras comunes para criar ovejas."],
["¿Qué dice sobre ahorcar a los ladrones?", "Que no sirve si la sociedad los empuja a robar", "Que es justo, porque robar es siempre una elección libre", "Que debería aplicarse también a los pobres sin trabajo", "Que es la única pena que respetan los delincuentes", "Pide mirar las causas sociales del delito."],
["¿Por qué usan el oro para hacer orinales y cadenas?", "Para que nadie lo desee", "Para mostrar su riqueza", "Porque es más barato que el barro", "Porque así pagan menos impuestos al rey", "Muestra que el valor del oro es una convención."],
["En Utopía hay esclavos. ¿Qué nos enseña ese detalle?", "Que hasta el ideal de una época tiene límites que hoy vemos", "Que el libro defiende una sociedad que nadie debería leer", "Que Moro quería hacerse rico con la esclavitud", "Que la isla existía y Moro la visitó de verdad", "Leer críticamente es ver la crítica que hace el autor y también lo que no ve."]
],
copernico: [
["¿Qué propuso Copérnico?", "Que la Tierra gira sobre sí misma y alrededor del Sol", "Que la Tierra es redonda y no plana", "Que los planetas giran en órbitas elípticas", "Que el universo no tiene centro ni límites", "Que era redonda ya se sabía; las elipses son de Kepler y el universo sin centro, de Bruno."],
["¿Qué hizo el prólogo de Osiander?", "Presentó la teoría como un simple cálculo", "Demostró la teoría con un telescopio", "Acusó a Copérnico de copiar a Ptolomeo", "Pidió al papa que prohibiera el libro", "Era anónimo, y muchos creyeron que lo había escrito Copérnico."],
["¿Qué pregunta filosófica abre ese prólogo?", "Si la ciencia describe la realidad o da modelos útiles", "Si los astrónomos deben cobrar por sus libros", "Si el Sol tiene vida propia como los animales", "Si la Tierra fue creada antes o después del Sol", "Realismo o instrumentalismo: el debate sigue."],
["Decimos que algo fue una «revolución copernicana». ¿Qué significa?", "Un cambio radical de punto de vista", "Una guerra que cambia el gobierno", "Un invento que se vende en todo el mundo", "Una idea que vuelve al lugar de donde salió", "Kant usará esa comparación para su propia filosofía."],
["Vemos salir el Sol cada mañana. ¿Por qué es interesante filosóficamente?", "Porque lo que vemos admite explicaciones opuestas", "Porque prueba que Ptolomeo tenía razón", "Porque muestra que los ojos siempre mienten", "Porque demuestra que el Sol gira muy despacio", "Se vería igual si se mueve el Sol o si gira la Tierra. Hay que buscar más pruebas."]
],
galileo: [
["¿Qué vio con el telescopio que complicaba el modelo de Ptolomeo?", "Lunas que giraban alrededor de Júpiter", "Montañas en la superficie del Sol", "Planetas alrededor de otras estrellas", "El borde donde termina el universo", "No todo gira en torno a la Tierra. También vio las fases de Venus."],
["«El libro de la naturaleza está escrito en lengua matemática». ¿Qué implica?", "Que para entender el mundo hay que medir y calcular", "Que los números son dioses que gobiernan el mundo", "Que quien no estudia geometría no puede vivir bien", "Que la Biblia contiene fórmulas matemáticas secretas", "El ensayador, capítulo 6."],
["¿Qué distinción prepara el camino a la filosofía moderna?", "Las cualidades de las cosas y las que pone quien percibe", "Los cuerpos pesados de la Tierra y los ligeros del cielo", "Las verdades de los sabios y las del pueblo", "El tiempo de los relojes y el tiempo del alma", "El tamaño está en la cosa; el sabor, en quien prueba. Lo retomará Locke."],
["«Y sin embargo, se mueve». ¿Qué sabemos de esa frase?", "Que no consta en el juicio y aparece en 1757", "Que está en las actas que firmó la Inquisición", "Que la escribió Copérnico antes de morir", "Que la dijo un amigo suyo para defenderlo", "Leyenda más de un siglo posterior."],
["¿Qué defendía al decir que la Biblia enseña «cómo ir al cielo, no cómo va el cielo»?", "Que religión y ciencia responden a preguntas distintas", "Que la Biblia es un libro lleno de errores", "Que los científicos deben mandar sobre los obispos", "Que el cielo de los astrónomos no existe", "Él mismo atribuye la frase a un cardenal, Baronio."]
],
bruno: [
["¿En qué va más lejos que Copérnico?", "Afirma un universo infinito y sin centro", "Coloca a Júpiter en el centro de todo", "Demuestra que la Tierra tiene dos lunas", "Sostiene que el Sol gira alrededor de la Tierra", "Copérnico mantenía el Sol en el centro."],
["«Lo quemaron por ser científico». ¿Qué matiz hace falta?", "Pesaron sobre todo sus tesis teológicas", "Murió en realidad en un accidente", "Lo quemaron por defender a Ptolomeo", "Nunca escribió nada sobre el universo", "Eso no hace menos injusto que lo mataran por sus ideas."],
["«Pronunciáis la sentencia con más miedo que yo al recibirla». ¿Qué transmite?", "Que se siente más firme que sus jueces", "Que pide perdón para salvar su vida", "Que no ha comprendido la sentencia", "Que cree que los jueces son sus amigos y quieren salvarlo", "La conocemos por un testigo, Gaspar Schoppe."],
["Hoy conocemos miles de planetas alrededor de otras estrellas. ¿Demuestra eso que Bruno era un científico moderno?", "No: acertó en una idea, pero no la probó con observaciones", "Sí: fue el primero en verlos con su propio telescopio", "Sí: calculó cuántos planetas hay en cada estrella", "No: porque Bruno decía que no había más estrellas que el Sol", "Una intuición genial no es lo mismo que una prueba."],
["¿Por qué Bruno se volvió un símbolo?", "Porque prefirió morir a renunciar a sus ideas", "Porque convenció a la Inquisición de cambiar", "Porque dirigió una revolución en las calles de Roma", "Porque fue el primer astrónomo nombrado por el papa", "Tras ocho años de proceso se negó a retractarse."]
],
montaigne: [
["¿Qué es un «ensayo» en su origen?", "Un intento de pensar algo probando ideas", "Un trabajo con portada, normas y conclusiones", "Una práctica antes de una obra de teatro", "Una demostración que no deja lugar a dudas", "Essai: prueba, tentativa."],
["«Cada cual llama barbarie a lo que no es de sus costumbres». ¿Qué error denuncia?", "Tomar lo propio como medida de lo normal", "Estudiar las costumbres de otros pueblos", "Viajar a países que no se conocen bien", "Respetar las tradiciones de los antepasados", "Hoy lo llamamos etnocentrismo."],
["¿Defiende Montaigne que toda costumbre es igual de buena?", "No: dice que la razón puede juzgar, y empieza por juzgarnos", "Sí: por eso no critica a ningún pueblo ni a su propia época", "Sí: sostiene que la razón no sirve para comparar", "No: afirma que las costumbres europeas son las mejores", "Pueden ser bárbaros según la razón, «pero no con respecto a nosotros»."],
["¿Qué sorprendió a los tupinambá en Francia?", "Que hubiera pobres hambrientos junto a ricos que tenían de todo", "Que los europeos comieran con cubiertos y mantel", "Que el rey fuera un hombre viejo y con barba", "Que las casas estuvieran hechas de piedra y no de madera", "Mirar lo propio con ojos ajenos es un ejercicio filosófico."],
["Su medalla muestra una balanza en equilibrio. ¿Qué expresa?", "Prudencia para juzgar", "Amor por el comercio", "Justicia de los tribunales", "Indiferencia ante todo lo que ocurre", "«¿Qué sé yo?»: escepticismo como humildad, en la línea de Sexto Empírico."]
],
montesinos: [
["¿Qué denuncia el sermón de 1511?", "La crueldad del trabajo forzado de los taínos", "La falta de oro en las minas de la isla", "La poca asistencia de los colonos a misa", "La llegada de piratas a las costas de Santo Domingo", "El sistema de la encomienda."],
["«¿Estos no son hombres?». ¿Qué tipo de pregunta es?", "Una pregunta retórica que acusa", "Una duda sincera sobre los indígenas", "Una pregunta de examen para los colonos", "Una consulta que se debía enviar al rey Fernando", "La respuesta es evidente y deja en evidencia a los oyentes."],
["Le exigen retractarse y el domingo siguiente repite todo con más fuerza. ¿Qué valor muestra?", "La coherencia ante la presión", "La desobediencia por capricho", "La paciencia para esperar una mejor ocasión", "La astucia para que nadie supiera qué pensaba", "Recuerda la parresía griega: decir la verdad con riesgo."],
["¿Por qué fue una acción colectiva?", "Porque lo escribieron y firmaron todos los frailes", "Porque lo pronunciaron todos a la vez en el púlpito", "Porque los colonos ayudaron a redactarlo", "Porque el gobernador lo aprobó antes de la misa", "Con su superior, Pedro de Córdoba."],
["¿Qué relación hay entre el sermón y las Leyes de Burgos?", "La denuncia abrió un debate que llevó a unas primeras normas", "Las leyes ya existían y el sermón las explicaba", "Las leyes prohibieron para siempre la encomienda", "Ninguna: se dictaron un siglo después", "1512. Fueron insuficientes: regularon la encomienda, no la abolieron."]
],
vitoria: [
["¿Qué sostiene Vitoria sobre las tierras de América?", "Que ya tenían dueños legítimos", "Que no eran de nadie hasta 1492", "Que pertenecían al papa", "Que eran del primero que llegara con una bandera", "«Pública y privadamente» eran dueños."],
["¿Cuál de estos títulos rechaza?", "El papa donó esas tierras al rey", "Los pueblos pueden viajar y comerciar", "Se puede defender a personas inocentes", "Las naciones pueden aliarse entre ellas", "También rechaza el descubrimiento y la autoridad universal del emperador."],
["¿Qué idea anuncia el derecho internacional?", "Hay normas comunes a todos los pueblos", "Cada reino hace la ley que quiera en el mundo", "Los pueblos fuertes deben educar a los débiles", "Las guerras se ganan con la ayuda de los juristas", "Ius gentium y totus orbis."],
["¿Qué crítica se hace hoy a sus «títulos legítimos»?", "Que en la práctica sirvieron para justificar la conquista", "Que obligaron a España a devolver las tierras", "Que prohibían a los indígenas defenderse en los tribunales", "Que se escribieron en una lengua que nadie entendía", "Un argumento puede ser valiente en su tiempo y tener consecuencias problemáticas."],
["«Está permitido todo lo que no está prohibido ni daña a otros». ¿A quién protege hoy este principio?", "A los particulares, frente a la autoridad", "A la autoridad, frente a los particulares", "Solo a quienes conocen todas las leyes", "A quien daña a otro si no hay una ley que lo prohíba", "En nuestro derecho los servidores públicos solo pueden hacer lo que la ley les autoriza (Constitución, art. 6)."]
],
lascasas: [
["¿Qué defendía Sepúlveda en Valladolid?", "Que algunos pueblos son siervos por naturaleza", "Que ningún pueblo puede gobernar a otro", "Que América debía ser independiente", "Que los colonos debían volver a España", "Se apoyaba en un pasaje de la Política de Aristóteles."],
["¿Qué responde Las Casas?", "Que todas las naciones son humanas y racionales", "Que los indígenas debían aprender primero a leer", "Que Aristóteles nunca habló de la esclavitud", "Que solo son humanos los pueblos bautizados", "«Todas las naciones del mundo son hombres»."],
["Al principio propuso traer esclavos africanos y luego se arrepintió. ¿Cómo contarlo con rigor?", "Contando el error y también el arrepentimiento", "Ocultándolo para no manchar su figura", "Usándolo para negar todo lo que hizo después", "Diciendo que en su época nadie sabía que era malo", "Escribió que la esclavitud de los africanos era igual de injusta."],
["¿Cómo debía proponerse la fe, según él?", "Con razones y ejemplo, nunca por la fuerza", "Con leyes que castigaran a quien no creyera", "Con ejércitos que protegieran a los misioneros", "Con regalos, para que la gente aceptara más rápido", "De unico vocationis modo. Compáralo con Tertuliano."],
["Algunas cifras de la Brevísima relación se discuten. ¿Qué se sigue de eso?", "Que hay que revisar los números sin negar la violencia", "Que la violencia de la conquista no ocurrió", "Que Las Casas inventó todo lo que contó", "Que los números de una denuncia nunca importan", "La violencia está documentada por muchas otras fuentes."]
],
suarez: [
["¿Cómo llega el poder al gobernante, según Suárez?", "Dios lo da a la comunidad y ella lo entrega", "Dios lo da directamente al rey al nacer", "El rey lo conquista con su ejército", "El papa lo presta por un tiempo limitado a cada rey", "Por eso Jacobo I mandó quemar su libro."],
["¿Qué consecuencia tiene esta idea si el rey se vuelve tirano?", "La comunidad puede resistirle", "Hay que esperar a que muera", "El rey vecino debe ocupar su lugar", "Los súbditos tienen que obedecer con más fidelidad", "Si el poder viene de la comunidad, se entrega con condiciones."],
["¿Con qué artículo de la Constitución de 1991 se puede comparar?", "El 3: la soberanía reside en el pueblo", "El 18: libertad de conciencia", "El 29: debido proceso", "El 58: función social de la propiedad", "«…del cual emana el poder público»."],
["¿Qué teoría rechaza?", "El derecho divino directo de los reyes", "La existencia de una ley natural", "El origen de la sociedad en la familia", "La necesidad de que haya un gobierno", "Suárez no niega que el poder venga de Dios: niega que vaya directo al rey."],
["Pensaron en expulsarlo porque no entendía las clases. ¿Qué lectura es más sensata?", "Las dificultades al comienzo no deciden lo que puedes llegar a ser", "Quien no entiende rápido debe dedicarse a otra cosa", "Los profesores se equivocan siempre con los alumnos", "El esfuerzo garantiza que cualquiera escriba veintiocho volúmenes", "Persistir ayuda, aunque no asegura un resultado. En términos de Aristóteles: potencia y acto."]
]
};

const PREVIAS = {
petrarca: {p: "¿Para qué sirve leer algo escrito hace dos mil años?", o: ["Para entenderme mejor", "Para saber historia", "No lo tengo claro"]},
pico: {p: "¿Nacemos siendo alguien o nos hacemos?", o: ["Nacemos así", "Nos hacemos", "Un poco de cada cosa"]},
christine: {p: "Si todos los libros dicen lo mismo, ¿es verdad?", o: ["Probablemente", "No necesariamente", "Depende de quién los escribió"]},
erasmo: {p: "¿Se puede decir algo serio con humor?", o: ["Sí, y a veces llega más lejos", "No, pierde fuerza", "Depende del tema"]},
maquiavelo: {p: "¿Puede una persona buena gobernar bien?", o: ["Sí", "Tendrá que ensuciarse las manos", "No"]},
moro: {p: "¿Sirve de algo imaginar una sociedad perfecta?", o: ["Sí, para mejorar la nuestra", "No, es perder el tiempo", "Es peligroso"]},
copernico: {p: "¿Sientes que la Tierra se mueve?", o: ["No, y me cuesta creerlo", "No, pero sé que se mueve", "Nunca lo había pensado"]},
galileo: {p: "Si te obligan a negar lo que sabes, ¿qué haces?", o: ["Lo niego y sigo en silencio", "No lo niego", "No sé qué haría"]},
bruno: {p: "¿Vale la pena arriesgar la vida por una idea?", o: ["Sí", "No", "Por algunas"]},
montaigne: {p: "¿Hay costumbres mejores que otras?", o: ["Sí", "No, solo diferentes", "Algunas sí, pero hay que dar razones"]},
montesinos: {p: "Todos callan ante una injusticia. ¿Qué haces?", o: ["Hablo", "Busco a otros para hablar juntos", "Callo, por miedo"]},
vitoria: {p: "Quien «descubre» un lugar habitado, ¿se vuelve dueño?", o: ["Sí", "No", "Depende de las leyes de la época"]},
lascasas: {p: "¿Se puede admirar a alguien que cometió un error grave?", o: ["Sí, si lo reconoció", "No", "Se puede admirar una parte"]},
suarez: {p: "¿De dónde sale el derecho a mandar?", o: ["De la fuerza", "De la gente", "De la ley"]}
};

const LECTURAS = [
{id: "sermon", t: "La voz en el desierto", d: "Santo Domingo, 1511", emo: "📢",
 x: "«Esta voz os dice que todos estáis en pecado mortal y en él vivís y morís, por la crueldad y tiranía que usáis con estas inocentes gentes. Decid, ¿con qué derecho y con qué justicia tenéis en tan cruel y horrible servidumbre a estos indios? […] ¿Cómo los tenéis tan opresos y fatigados, sin darles de comer ni curarlos en sus enfermedades? […] ¿Estos no son hombres? ¿No tienen ánimas racionales? ¿No sois obligados a amarlos como a vosotros mismos?».",
 f: "Sermón de fray Antón de Montesinos, según Bartolomé de las Casas, Historia de las Indias III 4 (castellano modernizado, con omisiones señaladas).",
 q: [
 ["¿Qué falta de cuidado menciona el texto?", "No darles de comer ni curarlos", "No enseñarles a leer ni a escribir", "No dejarlos entrar en la iglesia", "No pagarles con monedas de oro", "Está en la segunda serie de preguntas.", 1],
 ["¿Qué hace el predicador al preguntar «con qué derecho y con qué justicia»?", "Lleva la denuncia del terreno religioso al jurídico", "Reconoce que no sabe nada de leyes", "Pide a los colonos que le muestren sus documentos", "Defiende el derecho de los colonos a gobernar la isla", "Pasa del pecado a la legitimidad: la pregunta que retomará Vitoria.", 2],
 ["No conservamos el sermón de puño y letra de Montesinos. ¿Qué precaución conviene?", "Decir que lo transmite Las Casas y no el propio autor", "No usarlo, porque un texto transmitido por otro no vale nada", "Citarlo sin aclarar nada, porque es muy conocido", "Suponer que Las Casas lo inventó para hacerse famoso", "Es una fuente valiosa e indirecta. Las Casas estaba en la isla.", 3]]},
{id: "canibales", t: "¿Quién es el bárbaro?", d: "Montaigne da la vuelta al espejo", emo: "🪞",
 x: "Montaigne leyó y escuchó relatos sobre los tupinambá del Brasil, que comían a sus enemigos muertos como venganza. No lo aprueba. Pero escribe que le duele otra cosa: que, juzgando bien sus faltas, seamos tan ciegos para las nuestras. Le parece más bárbaro desgarrar con tormentos un cuerpo que todavía siente, como lo había visto hacer entre vecinos en Francia con pretexto de religión, que comerlo después de muerto. Y concluye: podemos llamarlos bárbaros con respecto a las reglas de la razón, pero no con respecto a nosotros.",
 f: "Paráfrasis de Montaigne, Ensayos I 31, «De los caníbales», para esta app.",
 q: [
 ["¿Qué había visto Montaigne en Francia?", "Torturas entre vecinos con pretexto de religión", "Indígenas que comían a sus enemigos", "Médicos que estudiaban cuerpos muertos", "Vecinos que ayudaban a los perseguidos", "Se refiere a las guerras de religión.", 1],
 ["¿Para qué compara las dos conductas?", "Para que el lector examine su propia sociedad", "Para demostrar que comer enemigos es correcto", "Para convencer al rey de conquistar el Brasil", "Para mostrar que los europeos son más civilizados", "«No lo aprueba»: el blanco de la crítica es la ceguera propia.", 2],
 ["¿Qué lectura traiciona el texto?", "«Todo vale: ninguna costumbre se puede criticar»", "«Antes de juzgar a otros, revisa lo que haces tú»", "«La razón puede señalar faltas en cualquier cultura»", "«La crueldad también existe entre los que se creen cultos»", "Montaigne sí juzga, con las reglas de la razón.", 3]]},
{id: "principe", t: "Donde no hay tribunal", d: "La frase que casi dijo Maquiavelo", emo: "🦊",
 x: "Texto 1. «En las acciones de todos los hombres, y sobre todo de los príncipes, donde no hay tribunal al que apelar, se mira al resultado» (El príncipe XVIII).\nTexto 2. «El fin justifica los medios» (frase popular).\nEl primer texto describe cómo suele juzgar la gente a los poderosos cuando nadie puede pedirles cuentas. El segundo da un permiso general. Entre describir y aprobar hay una gran distancia, aunque los estudiosos discuten cuánto aprobaba Maquiavelo lo que describía.",
 f: "Maquiavelo, El príncipe XVIII, y comentario didáctico de esta app.",
 q: [
 ["Según el comentario, ¿qué hace el texto 1?", "Describe cómo se juzga a los poderosos", "Da un permiso para hacer cualquier cosa", "Pide que se castigue a los príncipes", "Explica cómo funciona un tribunal", "Está dicho al comienzo del comentario.", 1],
 ["¿Qué importancia tiene «donde no hay tribunal al que apelar»?", "Limita la observación a cuando no hay control", "Es un adorno que no cambia el sentido", "Indica que Maquiavelo quería cerrar los tribunales", "Muestra que los príncipes siempre ganaban los juicios", "Es una condición: el popular «fin y medios» la borra.", 2],
 ["Un alcalde dice: «Robé, pero hice obras». ¿Qué respuesta aprovecha mejor el texto?", "Aquí sí hay jueces, y las obras no borran el delito", "Tiene razón, porque Maquiavelo lo autoriza", "No importa, porque todos los políticos son iguales", "Hay que mirar si las obras quedaron bonitas", "En un Estado de derecho hay ante quién reclamar.", 3]]},
{id: "cielo", t: "La tabla de los cielos", d: "Compara cuatro modelos", emo: "🪐",
 x: "Ptolomeo (siglo II): la Tierra, quieta en el centro. Círculos sobre círculos.\nCopérnico (1543): el Sol en el centro. También usa círculos, y también necesita algunos círculos pequeños de ajuste.\nBruno (1584): sin centro. Infinitos soles y mundos. No ofrece cálculos.\nKepler (1609): el Sol en un foco. Órbitas elípticas, calculadas con las observaciones de Tycho Brahe.",
 f: "Cuadro didáctico elaborado para esta app.",
 q: [
 ["¿Quién propone órbitas elípticas?", "Kepler", "Copérnico", "Ptolomeo", "Bruno", "Dato explícito de la última línea.", 1],
 ["¿Qué tienen en común Ptolomeo y Copérnico, según la tabla?", "Los dos usan círculos", "Los dos ponen el Sol en el centro", "Los dos rechazan los cálculos", "Los dos vivieron en el siglo XVI", "Cambia el centro, pero se mantiene la figura circular.", 2],
 ["«Bruno tenía razón y Copérnico no». ¿Qué evaluación es más justa?", "Bruno intuyó algo importante, pero Copérnico dio un modelo que se podía calcular y corregir", "Bruno demostró su teoría con las observaciones de Tycho Brahe, y Copérnico solo opinó", "Copérnico tenía toda la razón, porque su modelo ya no necesitó ninguna corrección", "Ninguno vale nada, porque los dos vivieron antes de que existieran los satélites", "Una teoría científica vale también por permitir comprobaciones. Copérnico fue corregido por Kepler.", 3]]}
];

for (const k in RETOS) RETOS[k] = RETOS[k].map(([p, a, b, c, d, e]) => ({p, o: [a, b, c, d], r: 0, e}));
LECTURAS.forEach(l => l.q = l.q.map(([p, a, b, c, d, e, n]) => ({p, o: [a, b, c, d], r: 0, e, c: n})));
