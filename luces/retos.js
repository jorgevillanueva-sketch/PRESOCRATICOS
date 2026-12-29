// LUCES · Preguntas, intuiciones previas y lecturas.
// Cada reto: [pregunta, respuesta correcta, tres distractores, explicación]. La app baraja las opciones.
const RETOS = {
enciclopedia: [
["¿Qué tenía de revolucionario dibujar talleres y máquinas?", "Daba a los oficios la dignidad del saber", "Reemplazaba los textos para quienes no leían", "Demostraba que las máquinas harían todo el trabajo", "Enseñaba a los nobles a trabajar con las manos", "Tejer o imprimir merecían tanto estudio como la teología."],
["El artículo «Antropófagos» remitía a artículos religiosos. ¿Para qué?", "Para criticar sin decirlo abiertamente", "Para que el lector aprendiera teología", "Para llenar más páginas del diccionario", "Para corregir un error de los editores", "Con censura, la ironía viaja en las referencias cruzadas."],
["Según «Autoridad política», ¿de dónde no viene el derecho a mandar?", "De la naturaleza", "Del consentimiento", "De las leyes acordadas", "De un pacto entre personas", "Ningún ser humano nace con derecho a mandar a los demás."],
["¿En qué se parece Wikipedia al proyecto de Diderot?", "En reunir y abrir a todos el conocimiento", "En que la escriben solo especialistas pagados", "En que un rey autoriza cada uno de sus artículos", "En que no se puede corregir después de publicada", "Diderot tenía más de cien colaboradores. En Wikipedia puede editar casi cualquiera."],
["¿Cuál es una buena objeción a confiar en que el saber nos hace libres?", "Se puede saber mucho y seguir obedeciendo por miedo", "Los libros de aquella época eran demasiado grandes", "Diderot necesitó vender su biblioteca a una emperatriz", "En el siglo XVIII no existían todavía los computadores", "El saber ayuda, pero también hace falta valor. Kant lo dirá con «atrévete a saber»."]
],
voltaire: [
["¿Qué hizo Voltaire en el caso Calas?", "Investigó y movilizó a la opinión pública", "Defendió a Calas como abogado en el juicio", "Escondió a la familia de Calas en su castillo", "Escribió una novela sin mencionar el caso", "Calas ya había sido ejecutado. En 1765 lo declararon inocente."],
["«Defenderé hasta la muerte tu derecho a decirlo». ¿Quién lo escribió?", "Evelyn Beatrice Hall, en 1906", "Voltaire, en el Tratado sobre la tolerancia", "Voltaire, en una carta a Rousseau", "Nadie lo sabe: es una frase anónima medieval", "Ella resumía así la actitud de Voltaire. La frase no es suya."],
["¿Qué era «el infame» para Voltaire?", "El fanatismo que persigue", "Un rey de Francia", "La creencia en Dios", "Su rival Leibniz", "Era deísta: creía en Dios y combatía la persecución."],
["¿Qué es tolerar, en su sentido?", "No perseguir a quien piensa distinto", "Pensar que todas las ideas son iguales", "Cambiar de opinión para evitar peleas", "Callar lo que uno cree delante de los demás", "Tolerar no es estar de acuerdo ni dejar de criticar."],
["Hoy una campaña en redes acusa a alguien sin pruebas. ¿Qué enseña el caso Calas?", "Que la opinión pública puede corregir o cometer injusticias", "Que la mayoría casi siempre termina teniendo la razón al final", "Que los jueces nunca se equivocan cuando hay un muerto", "Que es mejor no opinar jamás sobre un caso judicial", "A Calas lo condenó también el rumor. Voltaire venció con una investigación."]
],
chatelet: [
["¿Por qué su traducción de Newton fue más que una traducción?", "Porque la explicó y la actualizó con comentarios", "Porque cambió las conclusiones de Newton por otras", "Porque la escribió en verso para que se recordara", "Porque fue el primer libro de física impreso en París", "Sigue siendo la versión francesa de referencia."],
["Una moto duplica su velocidad. Según la idea que defendió, ¿qué pasa con su «fuerza viva»?", "Se multiplica por cuatro", "Se duplica también", "Se multiplica por ocho", "Se mantiene igual", "Depende del cuadrado de la velocidad. Por eso un choque a 80 km/h es mucho peor que a 40."],
["¿Qué quería unir en las Instituciones de física?", "La física de Newton con principios de Leibniz", "La Biblia con la astronomía de Copérnico", "La poesía de Voltaire con la geometría", "La medicina griega con la química francesa", "Pensaba que la física necesita principios filosóficos."],
["Voltaire dijo que era «un gran hombre cuyo único defecto fue ser mujer». ¿Qué supuesto revela?", "Que la inteligencia se consideraba cosa de hombres", "Que ella ocultó siempre su nombre al publicar", "Que Voltaire no había leído ninguno de sus libros", "Que en Francia había más científicas que científicos", "Un elogio también puede llevar un prejuicio adentro."],
["¿Qué abuso repararía ella «si fuera rey»?", "La exclusión de las mujeres de los derechos del espíritu", "Los impuestos que pagaban los científicos por sus libros", "La costumbre de publicar los libros de física en latín", "El castigo a quienes criticaban las obras de Newton", "Deja fuera, dice, a la mitad del género humano."]
],
condorcet: [
["Ana prefiere A, B, C; Beto prefiere B, C, A; Caro prefiere C, A, B. ¿Qué pasa al comparar de dos en dos?", "A gana a B, B gana a C y C gana a A", "A gana a todos y es la preferida", "B y C empatan y A queda de última", "Nadie prefiere nada: el voto queda en blanco", "Es la paradoja de Condorcet: cada persona es coherente, pero el grupo da vueltas."],
["¿En qué se basa su esperanza de progreso?", "En la razón, la ciencia y la educación", "En la llegada de un gobernante sabio", "En la fuerza de los ejércitos revolucionarios", "En la voluntad de Dios escrita en la historia", "Y en la igualdad entre las naciones y dentro de cada pueblo."],
["Condorcet dice que todos tienen los mismos derechos o ninguno los tiene. ¿Qué denuncia?", "Que unos derechos «universales» excluyan a muchos", "Que nadie haya logrado todavía escribir una ley", "Que las leyes sean diferentes en cada provincia", "Que los reyes tengan los mismos derechos que todos", "Lo aplica a las mujeres en 1790."],
["¿Cuál hecho pone más a prueba su confianza en el progreso?", "La ciencia moderna también sirvió para fabricar armas masivas", "Los libros se imprimen hoy más rápido que en su época", "Condorcet era matemático antes de dedicarse a la política", "La esclavitud fue abolida después en muchos países del mundo", "El avance técnico no trae solo el avance moral. Él diría que falta igualdad y educación."],
["¿Por qué su propia vida impresiona al leer el Bosquejo?", "Porque escribió con esperanza mientras lo perseguían", "Porque nunca había salido de su pueblo natal", "Porque lo dictó a su hijo desde un hospital", "Porque lo terminó siendo ministro de educación", "Estaba escondido durante el Terror. Murió en prisión."]
],
montesquieu: [
["¿Por qué hay que separar los poderes?", "Porque quien tiene poder tiende a abusar de él", "Porque así se crean más empleos en el Estado", "Porque un solo gobernante trabaja demasiado", "Porque cada región necesita su propio rey", "Que el poder frene al poder."],
["Un presidente quiere nombrar y destituir jueces a su gusto. ¿Qué diría Montesquieu?", "Que deja de haber libertad", "Que gana rapidez la justicia", "Que cumple la voluntad general", "Que solo importa si es un buen presidente", "Lo decisivo no es la bondad de la persona, sino el límite."],
["¿Quién hace las leyes en Colombia?", "La rama legislativa", "La rama judicial", "La rama ejecutiva", "Los órganos de control", "El Congreso. El artículo 113 establece las tres ramas."],
["¿Para qué usa dos viajeros persas en su novela?", "Para mirar con ojos extraños lo que parece normal", "Para enseñar a los franceses la lengua persa", "Para demostrar que Persia era un país mejor", "Para contar un viaje que él mismo había hecho", "Como Montaigne con los caníbales: la distancia ayuda a criticar lo propio."],
["Las leyes dependen, dice, del clima y las costumbres. ¿Qué riesgo tiene esa idea?", "Justificar injusticias diciendo «aquí es así»", "Obligar a todos los países a tener las mismas leyes", "Impedir que se estudien las leyes de otros pueblos", "Hacer que los jueces decidan según la temperatura", "Comprender una costumbre no es aprobarla. ¿Recuerdas el salto del «es» al «debe»?"]
],
contrato: [
["¿Qué problema quiere resolver el pacto social?", "Unirse a los demás sin dejar de ser libre", "Conseguir que el más fuerte gobierne mejor", "Volver a vivir en los bosques como antes", "Repartir las tierras en partes iguales", "Que cada uno siga obedeciéndose solo a sí mismo."],
["¿Cuál se acerca más a la voluntad general?", "Lo que conviene al curso como grupo", "Lo que pide el estudiante más popular", "La suma de lo que quiere cada uno para sí", "Lo que ordena el director sin consultar", "La suma de caprichos es la «voluntad de todos»."],
["¿Cómo puedo obedecer una ley y ser libre?", "Si es una ley que yo mismo ayudé a darnos", "Si la ley me permite hacer lo que quiera", "Si nadie me ve cuando la incumplo", "Si el castigo por violarla es pequeño", "Libertad como autonomía. Kant tomará la idea."],
["¿Cuál es el peligro más discutido de la voluntad general?", "Que alguien diga conocerla y aplaste a quien disiente", "Que los ciudadanos se reúnan con demasiada frecuencia", "Que el pueblo elija siempre a los más preparados", "Que ya no se necesite escribir ninguna ley", "Rousseau llega a decir que se «obligará a ser libre» a quien no obedezca (I, 7)."],
["¿Qué artículo colombiano suena a Rousseau?", "«La soberanía reside exclusivamente en el pueblo»", "«La paz es un derecho y un deber de obligatorio cumplimiento»", "«El derecho a la vida es inviolable. No habrá pena de muerte»", "«Se garantiza la libertad de conciencia»", "Es el artículo 3. Los otros son el 22, el 11 y el 18."]
],
beccaria: [
["¿Qué frena más los delitos, según Beccaria?", "La seguridad de que habrá un castigo", "La crueldad ejemplar de los castigos", "El miedo a lo que digan los vecinos", "La vigilancia constante de los sacerdotes", "Infalibilidad, no dureza."],
["¿Por qué la tortura no sirve para hallar la verdad?", "Porque el inocente débil confiesa y el culpable fuerte resiste", "Porque los verdugos olvidaban escribir las respuestas", "Porque solo se aplicaba a los que ya habían confesado", "Porque los jueces no asistían nunca a los interrogatorios", "Mide el aguante, no la culpa. Y castiga antes de probar."],
["Una multa fija de tránsito, la misma falta y un cobro sin prueba. ¿Qué principio pediría Beccaria respetar primero?", "Que la ley sea clara y la falta esté probada", "Que la multa sea tan alta que asuste a todos", "Que decida cada agente según le parezca", "Que pague primero y reclame después", "Legalidad y prueba. En Colombia, el artículo 29 garantiza el debido proceso, también en lo administrativo."],
["Robar un pan y matar tienen el mismo castigo. ¿Qué regla se rompe?", "Proporcionalidad", "Publicidad", "Certeza", "Prevención", "La pena debe corresponder al daño."],
["¿Cuándo eliminó Colombia la pena de muerte?", "En 1910", "En 1991", "En 1886", "En 1819", "La Constitución de 1991 mantuvo la prohibición, en el artículo 11."]
],
desigualdad: [
["¿Qué distingue a la piedad natural?", "Nos hace sufrir al ver sufrir a otro", "Nos lleva a compararnos con los demás", "Nos obliga a rezar por los que mueren", "Nos convence de que somos superiores", "Es anterior a la razón, dice Rousseau."],
["Subes una foto y revisas cuántos «me gusta» tiene. ¿Qué concepto lo describe?", "El amor propio", "El amor de sí", "La piedad natural", "La voluntad general", "El amor de sí es cuidarse; el amor propio, vivir de la mirada ajena."],
["¿Qué hizo el «verdadero fundador de la sociedad civil»?", "Cercó un terreno y lo llamó suyo", "Firmó con otros el contrato social", "Ganó una guerra contra sus vecinos", "Construyó la primera escuela pública", "Y encontró gente lo bastante ingenua para creerle."],
["¿Propone Rousseau volver a la selva?", "No: critica la sociedad para poder transformarla", "Sí: él mismo se fue a vivir solo al bosque", "Sí: es lo que pide en El contrato social", "No: piensa que la sociedad de su época es justa", "La broma de Voltaire, caminar en cuatro patas, exagera lo que dijo."],
["¿Qué diría Hobbes de este ser humano natural?", "Que olvida el miedo que nos tendríamos", "Que exagera lo violentos que somos", "Que describe la guerra mejor que él", "Que confunde la propiedad con el Estado", "Uno ve guerra donde el otro ve paz. ¿Quién proyecta más su propia época?"]
],
emilio: [
["«Dejar que los niños sean niños». ¿Qué pide a los adultos?", "Respetar la manera de pensar de cada edad", "No poner ningún límite hasta los dieciocho", "Tratarlos como adultos de menor estatura", "Enseñarles a leer lo antes posible", "No es abandono: el preceptor acompaña con cuidado."],
["¿Qué es la «educación negativa»?", "Proteger del error antes que llenar de lecciones", "Castigar cada vez que el niño se equivoca", "Enseñar solo lo malo que hay en el mundo", "Decir que no a todo lo que el niño pida", "Dejar madurar antes de enseñar verdades."],
["¿Cuál clase le gustaría más a Rousseau?", "Buscar el norte con el Sol en el patio", "Copiar del tablero la definición de «norte»", "Recitar de memoria los puntos cardinales", "Ver un video sobre la historia de la brújula", "Primero la experiencia, después la palabra."],
["¿Qué contradicción señaló Wollstonecraft?", "Educa libre a Emilio y sumisa a Sofía", "Escribió sobre niños sin ser profesor", "Defiende los libros y luego los prohíbe", "Alaba la ciudad y manda al niño al campo", "Está en el libro V."],
["Rousseau entregó a sus hijos a un hospicio. ¿Invalida eso el Emilio?", "No por sí solo: las ideas se evalúan por sus razones", "Sí: quien falla en su vida no puede tener razón", "No: porque los hechos de su vida son todos falsos", "Sí: porque nadie más ha defendido esas ideas", "Descartar la idea por la persona es una falacia. Conocer el dato, en cambio, es honesto."]
],
smith: [
["¿Quién es el «espectador imparcial»?", "Un juez interior que mira lo que hacemos", "Un funcionario que vigila los precios", "Un cliente que compara dos tiendas", "Un Dios que castiga a los comerciantes", "Nos ayuda a vernos desde fuera."],
["¿Por qué diez obreros hacen miles de alfileres?", "Porque cada uno se especializa en una parte", "Porque trabajan muchas más horas al día", "Porque les pagan por cada alfiler vendido", "Porque compiten entre ellos por un premio", "División del trabajo."],
["¿Es Smith el defensor del «todo vale» en los negocios?", "No: ataca los monopolios y pide justicia y educación", "Sí: dice que la codicia es la mayor de las virtudes", "Sí: quiere que el Estado desaparezca por completo", "No: propone que el Estado sea dueño de las fábricas", "Escribió primero un libro sobre la simpatía."],
["¿Qué significa la «mano invisible»?", "Buscar lo propio puede beneficiar a otros sin querer", "Dios fija en secreto los precios de las cosas", "Los ricos manejan el mercado sin que se note", "El Estado ayuda a los pobres sin decirlo", "Con competencia y reglas; no siempre ocurre. La expresión aparece una vez en ese libro."],
["Unos comerciantes acuerdan en secreto subir el precio del pan. ¿Qué diría Smith?", "Que conspiran contra el público", "Que es la mano invisible en acción", "Que es su derecho de propiedad", "Que la gente debe hacer su propio pan", "Él mismo advirtió contra esas reuniones. Hoy se llama cartel y es ilegal."]
],
gouges: [
["¿Qué logra al copiar los 17 artículos de 1789 cambiando las palabras?", "Muestra a quiénes habían dejado por fuera", "Demuestra que los hombres no saben escribir", "Se burla de la idea de tener derechos", "Evita que la policía descubra a la autora", "Al decir «mujer» se nota que «hombre» no incluía a todos."],
["«Si la mujer puede subir al cadalso, debe poder subir a la tribuna». ¿Qué argumento es?", "Si tiene los mismos deberes y penas, debe tener los mismos derechos", "Si la mujer es más débil que el hombre, no se la debe castigar", "Si los hombres hablan demasiado, deben callarse por un tiempo", "Si la Revolución es violenta, hay que volver a tener un rey", "Es una exigencia de coherencia."],
["¿Qué pasó con ella en 1793?", "Fue guillotinada por criticar al Terror", "Fue elegida diputada en la Asamblea", "Se exilió en Londres y siguió escribiendo", "Recibió un homenaje de Robespierre", "Subió al cadalso sin haber podido subir a la tribuna."],
["¿Cuándo votaron por primera vez las colombianas en todo el país?", "En 1957", "En 1944", "En 1991", "En 1910", "En el plebiscito del 1 de diciembre. En Francia pudieron votar desde 1944."],
["¿Qué otra exclusión denunció en su teatro?", "La esclavitud en las colonias", "La pobreza de los reyes", "La censura contra Newton", "La educación de los príncipes", "Le trajo ataques de quienes vivían de la trata."]
],
wollstonecraft: [
["«No deseo que tengan poder sobre los hombres, sino sobre sí mismas». ¿Qué pide?", "Autonomía", "Venganza", "Privilegios", "Obediencia", "No se trata de cambiar de amo, sino de no tenerlo."],
["Las mujeres parecen frívolas, le dicen. ¿Cómo responde?", "Que es efecto de la educación que reciben", "Que es su naturaleza y no se puede cambiar", "Que los hombres son todavía más frívolos", "Que la frivolidad es una gran virtud", "Se toma por causa lo que es consecuencia."],
["¿Qué tipo de escuela propone?", "Una donde niños y niñas aprendan juntos", "Una solo para niñas con clases de costura", "Una en casa, con la madre como maestra", "Una religiosa y separada de la ciudad", "Pensaba en un sistema nacional de escuelas."],
["¿Contra qué autor discute sobre todo la educación de Sofía?", "Contra Rousseau", "Contra Montesquieu", "Contra Condorcet", "Contra Beccaria", "Condorcet, en cambio, defendía a las mujeres."],
["¿Qué principio de la Ilustración usa como arma?", "Si la razón es de todos, también es de ellas", "Si la ciencia avanza, la moral sobra", "Si el pueblo manda, la mayoría no se equivoca", "Si hay mercado, cada una gana lo que merece", "Le pide a la Ilustración que cumpla su palabra."]
],
narino: [
["¿Qué tradujo e imprimió Nariño?", "La Declaración de los Derechos de 1789", "El contrato social de Rousseau", "Del espíritu de las leyes completo", "La Constitución de Estados Unidos", "Hacia finales de 1793 o comienzos de 1794, en Santafé."],
["¿Cuántos ejemplares originales se conservan?", "Ninguno", "Uno, en Bogotá", "Menos de cien", "Tres, en España", "Lo advierte el Archivo de Bogotá: conocemos el texto por otras ediciones."],
["¿Cómo se defendió ante los jueces?", "Diciendo que esas ideas ya circulaban en España", "Diciendo que alguien había robado su imprenta", "Diciendo que no sabía hablar en francés", "Diciendo que el rey le había dado permiso", "Mostraba la incoherencia de castigarlo solo a él."],
["¿Por qué puede ser peligroso traducir?", "Porque una idea en tu lengua puede mover a tu pueblo", "Porque los traductores siempre cambian el sentido", "Porque los libros extranjeros valían mucho dinero", "Porque la ley prohibía aprender otros idiomas", "Traducir también es actuar."],
["Los derechos de 1789 llegaron a una sociedad con esclavitud. ¿Qué pregunta crítica surge?", "¿A quiénes incluía «los hombres» en la Nueva Granada?", "¿Por qué los franceses no escribieron en español?", "¿Cuánto cobró Nariño por imprimir la Declaración?", "¿Quién era el dueño de la imprenta de Santafé?", "La esclavitud se abolió en 1851, con efecto desde 1852. Es la misma pregunta de Olympe."]
],
expedicion: [
["¿Cómo medía Caldas la altura de un lugar?", "Con la temperatura a la que hierve el agua", "Con el tiempo que tarda en caer una piedra", "Con la sombra que da un árbol a mediodía", "Con el número de pasos hasta la cima", "A mayor altura hay menos presión y el agua hierve antes. En Bogotá, cerca de los 92 °C."],
["«España no necesita sabios». ¿Qué sabemos de esta frase?", "Que se atribuye a Morillo sin documento que la pruebe", "Que está escrita en la sentencia contra Caldas", "Que la dijo el rey de España en una carta a Mutis", "Que la inventó el propio Caldas antes de morir", "Como en los presocráticos: distingue testimonio y tradición."],
["¿Qué cambió con la Expedición Botánica?", "Se empezó a estudiar la naturaleza propia", "Se dejó de cultivar plantas europeas", "Se prohibió enseñar las ideas de Newton", "Se trasladó la universidad a la selva", "Observar, medir y clasificar desde aquí."],
["Los herbolarios indígenas ya conocían muchas plantas. ¿Qué pregunta le hacemos a esta historia?", "¿Se reconoció de quiénes venía ese saber?", "¿Por qué no pintaron animales marinos?", "¿Cuánto costaron los colores de las láminas?", "¿Quién fue el primero en llegar a Santafé?", "Hoy se habla de saberes ancestrales y de su reconocimiento. ABYA YALA sigue el tema en 11.º."],
["¿Qué relación tuvo con la independencia?", "Formó una generación que se unió a ella", "La impidió durante más de cincuenta años", "Ninguna: los científicos no opinaban nunca", "Fue creada por los patriotas para combatir", "Conocer el territorio ayudó a imaginarlo como país."]
]
};

const PREVIAS = {
enciclopedia: {p: "Si todo el mundo pudiera saberlo todo, ¿seríamos más libres?", o: ["Sí", "No necesariamente", "Depende de lo que hagamos con eso"]},
voltaire: {p: "¿Debemos respetar a quien piensa lo contrario de nosotros?", o: ["Siempre a la persona, no siempre la idea", "Siempre las dos", "Solo si nos respeta"]},
chatelet: {p: "Si vas al doble de velocidad, ¿el golpe es…", o: ["El doble de fuerte", "Más del doble", "Igual de fuerte"]},
condorcet: {p: "¿El mundo está mejor que hace doscientos años?", o: ["Sí", "No", "En unas cosas sí y en otras no"]},
montesquieu: {p: "¿Le darías todo el poder a una persona muy buena?", o: ["Sí", "No, a nadie", "Solo por un tiempo"]},
contrato: {p: "¿Se puede ser libre obedeciendo?", o: ["Sí, si la regla es de todos", "No", "Depende de la regla"]},
beccaria: {p: "¿Qué evita más los delitos?", o: ["Castigos muy duros", "Saber que siempre habrá castigo", "Educación y oportunidades"]},
desigualdad: {p: "¿De dónde viene la desigualdad?", o: ["De la naturaleza", "De la propiedad", "Del esfuerzo de cada uno"]},
emilio: {p: "¿Cómo aprendes mejor?", o: ["Haciendo", "Escuchando", "Leyendo"]},
smith: {p: "Si cada uno busca su interés, ¿gana la sociedad?", o: ["Sí", "No", "Solo con reglas justas"]},
gouges: {p: "Si una ley dice «todos los hombres», ¿a quién incluye?", o: ["A todas las personas", "Solo a los varones", "Depende de quién la aplique"]},
wollstonecraft: {p: "¿Nos educan distinto por ser hombres o mujeres?", o: ["Sí, todavía", "Ya no", "En algunas cosas"]},
narino: {p: "¿Te arriesgarías a ir a la cárcel por publicar una idea?", o: ["Sí", "No", "Depende de la idea"]},
expedicion: {p: "¿Conoces las plantas que crecen cerca de tu casa?", o: ["Varias", "Muy pocas", "Ninguna, pero me gustaría"]}
};

const LECTURAS = [
{id: "tribuna", t: "Dos artículos primeros", d: "1789 y 1791 frente a frente", emo: "📜",
 x: "Declaración de los Derechos del Hombre y del Ciudadano (1789), art. 1: «Los hombres nacen y permanecen libres e iguales en derechos».\nDeclaración de los Derechos de la Mujer y de la Ciudadana (1791), art. 1: «La mujer nace libre y permanece igual al hombre en derechos».\nArt. 10: «…la mujer tiene derecho a subir al cadalso; debe tener igualmente el de subir a la tribuna».",
 f: "Declaración de 1789 y Olympe de Gouges, Declaración de los Derechos de la Mujer y de la Ciudadana (1791), arts. 1 y 10.",
 q: [
 ["¿Qué derecho pide el artículo 10?", "Hablar en público sobre los asuntos de todos", "No ser condenada nunca a la pena de muerte", "Subir a los mismos barcos que los hombres", "Elegir a los jueces que dictan las condenas", "La tribuna es el lugar desde donde se habla en la asamblea.", 1],
 ["¿Qué efecto produce que el segundo texto imite al primero?", "Deja ver que el primero no incluía a las mujeres", "Muestra que la autora no tenía ideas propias", "Hace pensar que los dos textos dicen lo mismo", "Prueba que el primero fue escrito después", "La imitación es la crítica.", 2],
 ["Alguien dice: «“Hombre” siempre ha significado “ser humano”, así que ella exageraba». ¿Qué dato lo pone en duda?", "Que en 1789 las mujeres no pudieron votar ni ser elegidas", "Que la palabra «hombre» tiene seis letras en español", "Que Olympe escribía obras de teatro además de política", "Que la Declaración de 1789 tenía diecisiete artículos", "Para saber qué significaba, hay que mirar cómo se aplicaba.", 3]]},
{id: "poderes", t: "El alcalde, el juez y el concejo", d: "Montesquieu en un pueblo imaginario", emo: "⚖️",
 x: "En Villa Clara, el alcalde dicta las normas de tránsito, instala las cámaras, cobra las multas y nombra a quien decide los reclamos. «Así es más rápido», explica. «Además, soy honrado».\nUna concejala responde: «Le creo. Pero el próximo alcalde usará la misma llave que usted dejó en la puerta».\nMontesquieu había escrito: «Todo estaría perdido si el mismo hombre […] ejerciera estos tres poderes: el de hacer las leyes, el de ejecutar las resoluciones públicas y el de juzgar los crímenes o las diferencias de los particulares».",
 f: "Situación inventada para esta app. La cita es de Montesquieu, Del espíritu de las leyes XI, 6, en español para esta app.",
 q: [
 ["¿Qué poderes reúne el alcalde en el relato?", "Hacer la norma, aplicarla y juzgar los reclamos", "Solo cobrar las multas que decide el concejo", "Hacer la norma, pero no aplicarla ni juzgar", "Juzgar los reclamos y elegir a los concejales", "Los tres que Montesquieu quería separados.", 1],
 ["¿Qué quiere decir la concejala con «la misma llave»?", "Que un poder sin límites quedará para quien venga después", "Que el alcalde olvidó cerrar la oficina donde trabaja", "Que el próximo alcalde será más honrado que el actual", "Que las cámaras de tránsito se abren con una llave especial", "No acusa a la persona: critica el diseño.", 2],
 ["«Soy honrado», dice el alcalde. ¿Por qué no basta como argumento?", "Porque la separación protege aunque cambie la persona", "Porque los alcaldes honrados no existen en ningún lugar", "Porque decir que uno es honrado siempre es una mentira", "Porque la rapidez vale más que la honradez en un gobierno", "Habla de su carácter cuando se discutía una regla para todos.", 3]]},
{id: "calas", t: "Un rumor en Toulouse", d: "Beccaria y Voltaire ante un caso", emo: "🕯️",
 x: "Octubre de 1761. Marc-Antoine Calas aparece muerto en su casa. En la calle alguien grita que su padre, protestante, lo mató porque quería hacerse católico. El rumor corre. Nadie vio el crimen. En marzo de 1762 torturan a Jean Calas para que confiese; repite que es inocente. Lo ejecutan.\nVoltaire investiga: ¿cómo pudo un hombre de más de sesenta años vencer solo a un joven fuerte? ¿Por qué nadie oyó nada? En 1765 los jueces reconocen la inocencia de Calas.",
 f: "Relato didáctico de esta app a partir de los hechos conocidos del caso Calas.",
 q: [
 ["¿Qué hizo Calas durante la tortura?", "Sostuvo que era inocente", "Confesó para que terminara", "Acusó a otro miembro de la familia", "Guardó silencio y no dijo nada", "Y aun así lo ejecutaron.", 1],
 ["¿Qué función cumplen las preguntas de Voltaire?", "Señalar que la acusación no encaja con los hechos", "Mostrar que él conocía en persona al verdadero culpable", "Pedir a los lectores que recen por la familia", "Explicar las diferencias entre las dos religiones", "Busca lo que la versión del rumor no puede explicar.", 2],
 ["¿Qué tesis de Beccaria respalda mejor este caso?", "La tortura no permite descubrir la verdad", "Las leyes deben escribirse en la lengua del pueblo", "Es mejor prevenir los delitos que castigarlos", "Las penas deben ser proporcionales al daño causado", "Las cuatro son de Beccaria, pero el caso apoya directamente la primera.", 3]]},
{id: "cerca", t: "La cerca", d: "Rousseau y Smith miran un terreno", emo: "🚧",
 x: "Rousseau (1755): «El primero que, habiendo cercado un terreno, se le ocurrió decir “esto es mío”, y encontró gente lo bastante ingenua para creerle, fue el verdadero fundador de la sociedad civil».\nSmith (1776): «No esperamos nuestra cena de la benevolencia del carnicero, del cervecero o del panadero, sino de su preocupación por su propio interés».",
 f: "Rousseau, Discurso sobre la desigualdad, segunda parte; Smith, La riqueza de las naciones I, 2.",
 q: [
 ["Según Rousseau, ¿qué hizo falta además de la cerca?", "Que otros creyeran que el terreno era suyo", "Que el terreno diera una buena cosecha", "Que un juez firmara la escritura del terreno", "Que los vecinos recibieran un pago por él", "La propiedad necesita que los demás la reconozcan.", 1],
 ["¿Qué supone Smith que Rousseau pone en duda?", "Que intercambiar lo propio puede beneficiar a todos", "Que los seres humanos necesitan alimentarse a diario", "Que el panadero siempre es una persona generosa", "Que antes de la sociedad no existía la propiedad", "Smith parte de que cada uno tiene algo suyo que ofrecer.", 2],
 ["Una empresa cerca una playa que usaba el pueblo y ofrece empleos. ¿Qué lectura es más completa?", "Preguntar quién gana, quién pierde y quién lo decidió", "Aceptarla, porque el interés propio siempre ayuda a todos", "Rechazarla, porque toda propiedad privada es un robo", "No opinar, porque los dos autores son de hace siglos", "Cada autor ilumina una parte. En Colombia, además, las playas marítimas son bienes de uso público.", 3]]}
];

for (const k in RETOS) RETOS[k] = RETOS[k].map(([p, a, b, c, d, e]) => ({p, o: [a, b, c, d], r: 0, e}));
LECTURAS.forEach(l => l.q = l.q.map(([p, a, b, c, d, e, n]) => ({p, o: [a, b, c, d], r: 0, e, c: n})));
