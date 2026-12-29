// TABULA RASA · Preguntas, intuiciones previas y lecturas.
// Cada reto: [pregunta, respuesta correcta, tres distractores, explicación]. La app baraja las opciones.
const RETOS = {
bacon: [
["¿Por qué elige Bacon a la abeja como modelo?", "Porque recoge materiales y los transforma", "Porque trabaja sin descanso y nunca se queja", "Porque saca todo de sí misma, como la araña", "Porque acumula alimento para los días difíciles", "La hormiga solo junta datos; la araña solo teje teorías."],
["«A la naturaleza solo se la vence obedeciéndola». ¿Qué quiere decir?", "Que para usarla hay que conocer sus leyes", "Que hay que dejarla como está y no tocarla", "Que la naturaleza castiga a quien la estudia", "Que los fenómenos naturales no tienen explicación", "Volamos porque aprendimos las leyes del aire, no porque las rompimos."],
["Has visto cien cisnes blancos. ¿Qué te aconsejaría Bacon antes de concluir?", "Buscar cisnes que no sean blancos", "Contar otros cien cisnes blancos", "Aceptar ya que todos son blancos", "Preguntar a un experto qué dijo Aristóteles", "Los casos negativos valen mucho: uno solo refuta la regla. Hay cisnes negros en Australia."],
["¿Qué desafiaba el título Novum Organum?", "La lógica de Aristóteles que se enseñaba", "La música religiosa de las catedrales", "La autoridad del rey de Inglaterra", "La medicina de Avicena que se usaba en Europa", "Órganon significa instrumento: propone uno nuevo."],
["«Saber es poder». ¿Qué pregunta ética deja abierta?", "¿Para qué y para quién usamos ese poder?", "¿Cuántos libros hay que leer para ser poderoso?", "¿Quién dijo la frase antes que Bacon?", "¿Por qué los sabios no gobiernan todos los países?", "Bacon quería aliviar la vida humana; el mismo saber puede dañar."]
],
idolos: [
["Solo recuerdas las veces que acertó tu horóscopo. ¿Qué ídolo es?", "De la tribu", "De la caverna", "Del foro", "Del teatro", "Es una tendencia de toda la especie: fijarse en los aciertos. Hoy se llama sesgo de confirmación."],
["«Lo dice un filósofo famoso, así que es verdad». ¿Qué ídolo es?", "Del teatro", "De la tribu", "Del foro", "De la caverna", "Teorías aceptadas por autoridad, como obras bien representadas."],
["Dos amigos discuten si algo es «libre» y cada uno entiende otra cosa. ¿Qué ídolo es?", "Del foro", "Del teatro", "De la tribu", "De la caverna", "El lenguaje engaña cuando las palabras son vagas."],
["Una futbolista explica todo con ejemplos de fútbol y no ve otra cosa. ¿Qué ídolo es?", "De la caverna", "De la tribu", "Del teatro", "Del foro", "Viene de la historia y los gustos de cada persona."],
["¿Qué muestra la historia de los náufragos pintados en el templo?", "Que no vemos los casos que contradicen la creencia", "Que quienes rezan se salvan más que los demás", "Que los pintores antiguos no decían la verdad", "Que los viajes por mar eran un castigo", "Faltan los que rezaron y se ahogaron. Es el sesgo del superviviente."]
],
cavendish: [
["¿Qué le reprocha Cavendish al microscopio?", "Que puede deformar y no explica las causas", "Que es demasiado caro para las universidades", "Que lo inventó un científico extranjero", "Que muestra cosas que es pecado mirar", "Ver más grande no es comprender mejor."],
["¿Qué papel da a la razón frente a los experimentos?", "Hace falta para interpretar lo que se observa", "Basta sola: no hace falta observar nada", "Estorba: hay que limitarse a mirar", "Sirve únicamente para escribir obras de ficción", "No rechaza la observación: rechaza que se baste a sí misma."],
["Un filtro cambia tu cara en la pantalla. ¿Por qué se parece a su crítica?", "Porque un instrumento puede fabricar apariencias", "Porque los celulares usan microscopios", "Porque las imágenes nunca muestran nada", "Porque la belleza depende del que mira", "Conviene preguntar qué añade el aparato a lo que muestra."],
["¿Qué dice de su época el escándalo por su visita a la Royal Society?", "Que se consideraba extraña a una mujer en la ciencia", "Que los experimentos se hacían siempre en secreto", "Que ella había insultado a los científicos", "Que las visitas de duquesas estaban prohibidas por la ley", "No hubo mujeres miembros hasta 1945."],
["En El mundo resplandeciente crea un mundo del que es emperatriz. ¿Para qué le sirve la ficción?", "Para pensar lo que su sociedad no le permitía", "Para demostrar que existen otros planetas habitados", "Para escapar de la filosofía natural", "Para contar su viaje real al Polo Norte", "Como la Utopía de Moro: imaginar otro mundo ilumina este."]
],
newton: [
["¿Qué unió por primera vez la gravitación universal?", "La física del cielo y la de la Tierra", "La física y la teología cristiana", "La luz y el sonido en una sola teoría", "La medicina y la astronomía de su tiempo", "La misma ley rige la manzana y la Luna."],
["«No invento hipótesis». ¿Qué admite Newton?", "Que no sabe qué causa la gravedad", "Que la gravedad no existe realmente", "Que sus cálculos pueden estar mal", "Que copió la idea de Robert Hooke", "Describe y predice, aunque ignore la causa."],
["¿Qué lección filosófica deja esa actitud?", "Distinguir lo que se sabe de lo que se supone", "No hacer nunca ninguna suposición en la ciencia", "Dejar de investigar cuando algo es difícil", "Creer solo en lo que se puede tocar", "Reconocer un límite no es rendirse."],
["¿Qué demostró con el prisma?", "Que la luz blanca contiene todos los colores", "Que el vidrio pinta la luz de colores", "Que los colores no existen en realidad en la naturaleza", "Que la luz del Sol es amarilla y muy pesada", "Al recombinar los colores volvió a obtener luz blanca."],
["¿Cuál versión de la anécdota de la manzana está mejor apoyada?", "Que ver caer una le hizo pensar en la gravedad", "Que le cayó en la cabeza y despertó con la fórmula", "Que la lanzó desde una torre para medirla", "Que Voltaire se la inventó y nunca hubo manzano", "Lo contó Stukeley, amigo de Newton. El golpe es un adorno."]
],
hobbes: [
["¿Por qué habría guerra en el estado de naturaleza?", "Porque sin poder común nadie se siente seguro", "Porque los seres humanos nacen malvados", "Porque los reyes obligan a la gente a pelear", "Porque unos pocos son mucho más fuertes que el resto", "Somos iguales en lo esencial: hasta el débil puede matar al fuerte. De ahí el miedo."],
["¿Qué se entrega y qué se recibe en el pacto?", "Libertad a cambio de seguridad", "Dinero a cambio de protección", "Obediencia a cambio de tierras", "Votos a cambio de leyes más justas y humanas", "Es el núcleo del contrato en Hobbes."],
["¿Cuándo puede resistirse el súbdito?", "Cuando el soberano quiere quitarle la vida", "Cuando no está de acuerdo con una ley nueva", "Cuando los impuestos le parecen altos", "Cuando prefiere vivir en otro país", "Nadie pactó para perder lo que quería proteger."],
["¿Qué representa el gigante hecho de personas?", "El Estado, formado por los ciudadanos", "El rey, que devora a su pueblo", "El monstruo que vive en el mar del Norte", "La multitud que se rebela contra el gobierno", "Un «hombre artificial»."],
["¿Existió de verdad el estado de naturaleza?", "Es sobre todo un experimento mental", "Sí: fue la época anterior a la agricultura", "Sí: Hobbes lo vio en sus viajes por América", "No: por eso el argumento no tiene ningún valor", "Sirve para preguntar qué justifica al Estado. Hobbes compara también con la guerra civil."]
],
gobierno: [
["¿En qué se diferencia el estado de naturaleza de Locke del de Hobbes?", "En que ya hay una ley natural y derechos", "En que hay un rey elegido por Dios", "En que nadie posee nada ni trabaja", "En que la guerra es todavía más violenta", "La razón enseña a no dañar a otros."],
["¿Para qué crean las personas el gobierno, según Locke?", "Para proteger mejor derechos que ya tienen", "Para recibir del rey derechos que antes no tenían", "Para que todos piensen de la misma manera", "Para obedecer a quien sea más fuerte", "Los derechos son anteriores al Estado."],
["Un gobierno encierra a sus opositores sin juicio. ¿Qué diría Locke?", "Que pierde legitimidad y se le puede resistir", "Que hay que obedecer, porque peor es la guerra", "Que está en su derecho si ganó las elecciones", "Que solo Dios puede juzgar a los gobernantes", "La segunda respuesta se acerca a Hobbes."],
["¿Qué contradicción muestra su biografía?", "Defendió la libertad y tuvo negocios con la trata", "Defendió la tolerancia y persiguió a los ateos con soldados", "Defendió la experiencia y nunca salió de su casa", "Defendió la propiedad y murió en la pobreza", "Tuvo acciones en la Real Compañía Africana. Conocerlo ayuda a leerlo mejor."],
["¿Por qué el Estado no debe imponer una religión?", "Porque la fuerza no puede cambiar lo que creemos", "Porque todas las religiones son falsas", "Porque el Estado tiene su propia religión", "Porque los templos no pagan impuestos", "Compáralo con Tertuliano y Las Casas. Su tolerancia tenía límites: excluía a los ateos."]
],
locke: [
["¿Qué niega Locke?", "Que nazcamos con ideas ya formadas", "Que tengamos capacidad de aprender", "Que los sentidos sirvan para conocer", "Que exista la mente humana", "Nacemos con facultades, no con contenidos."],
["¿Cuál de sus argumentos ataca las ideas innatas?", "Los niños pequeños no conocen esos principios", "Los filósofos franceses se equivocan siempre", "Los animales tampoco tienen ideas innatas", "Los adultos olvidan lo que aprendieron de niños", "Si fueran innatas, todos las tendrían desde el comienzo."],
["¿De dónde viene la idea de «dudar»?", "De la reflexión sobre nuestra propia mente", "De la sensación, como la idea de rojo", "Del nacimiento, como un reflejo", "De un genio que nos engaña sin que lo sepamos", "Hay dos fuentes: sensación, hacia afuera, y reflexión, hacia adentro."],
["Nunca has visto un dragón, pero puedes imaginarlo. ¿Cómo lo explica Locke?", "Combinas ideas simples que vienen de la experiencia", "Recuerdas una idea que tenías antes de nacer", "Copias un animal que existió de verdad hace millones de años", "Usas una facultad que no depende de los sentidos", "Alas, escamas, fuego: piezas conocidas en un orden nuevo."],
["¿Qué consecuencia educativa tiene la tabula rasa?", "Que la educación y el ambiente pesan mucho", "Que cada niño trae ya su destino escrito", "Que es inútil enseñar a los más pequeños", "Que todos aprenden exactamente a la misma velocidad", "Hoy se discute cuánto aportan la herencia y el ambiente: ni papel en blanco ni destino."]
],
cualidades: [
["¿Cuál es una cualidad primaria?", "La figura", "El sabor", "El olor", "El color", "Está en el objeto y se puede medir; las otras dependen de quien percibe."],
["El agua tibia parece fría a una mano y caliente a la otra. ¿Qué prueba para Locke?", "Que el calor sentido no está tal cual en el agua", "Que el agua tiene dos temperaturas a la vez", "Que una de las dos manos está enferma", "Que los sentidos no sirven para nada", "Una misma agua no puede ser fría y caliente. El experimento lo puedes hacer en casa."],
["¿Qué es entonces el rojo de la manzana?", "Un poder de producir en nosotros esa sensación", "Una pintura natural que cubre la cáscara", "Una ilusión que no depende de la manzana", "Una idea innata que despierta al verla", "Algo hay en la manzana, pero no se parece a lo que sentimos."],
["¿Qué diría un crítico como Berkeley?", "Que también la figura cambia según quien mira", "Que el color sí está dentro de la materia", "Que las manzanas no se pueden percibir", "Que solo la ciencia puede decirnos qué cosa es roja", "De lejos una torre cuadrada parece redonda. Así ataca la distinción."],
["¿A quién recuerda esta distinción?", "A Demócrito: «por convención lo dulce…»", "A Heráclito: todo fluye y nada permanece", "A Platón: aprender es recordar", "A Protágoras: el ser humano es la medida", "También Galileo había dicho algo parecido."]
],
molyneux: [
["¿Qué pregunta Molyneux?", "Si quien recupera la vista reconocería formas que solo tocó", "Si un ciego puede imaginar los colores que nunca vio", "Si la vista es un sentido más importante que el tacto", "Si se puede curar la ceguera de nacimiento", "Un cubo y una esfera, sin tocarlos."],
["¿Por qué responde que no?", "Porque la relación entre ver y tocar se aprende", "Porque los ojos recién operados no ven absolutamente nada", "Porque el cubo y la esfera parecen iguales", "Porque los ciegos no conocen las figuras", "Es una respuesta empirista."],
["¿Qué defendía Leibniz?", "Que razonando sobre la geometría podría distinguirlos", "Que tenemos un recuerdo de las figuras antes de nacer", "Que habría que preguntarle a Dios", "Que la pregunta no tenía sentido", "La esfera se ve igual por todos lados; el cubo tiene puntas."],
["¿Qué encontró el estudio de 2011 en la India?", "No las reconocían al principio, pero aprendían pronto", "Las reconocían enseguida, como decía Leibniz", "Nunca llegaban a reconocerlas por la vista", "Las reconocían solo si se las describían", "Fueron pocos pacientes: apoya la respuesta empirista, sin cerrar el debate."],
["¿Qué relación entre filosofía y ciencia muestra el caso?", "Una pregunta filosófica puede guiar un experimento", "La ciencia demuestra que la filosofía no sirve", "La filosofía responde lo que la ciencia no puede", "Los filósofos deben esperar a los científicos para pensar", "Pasaron más de tres siglos entre la pregunta y la prueba."]
],
berkeley: [
["¿Qué niega Berkeley?", "Que haya materia independiente de toda mente", "Que existan las mesas y los árboles", "Que podamos confiar en la experiencia", "Que Dios se ocupe también de las cosas más pequeñas", "Los árboles existen: son conjuntos de ideas percibidas."],
["Johnson patea una piedra: «Así lo refuto». ¿Por qué no lo refuta?", "Porque la dureza y el dolor también son percepciones", "Porque la piedra era demasiado pequeña", "Porque Berkeley no estaba allí para verlo", "Porque patear piedras no es una manera educada de argumentar", "Johnson supone lo que tenía que probar."],
["¿Qué pasa con el árbol cuando nadie lo ve?", "Sigue existiendo porque Dios lo percibe", "Desaparece hasta que alguien vuelve", "Sigue existiendo porque es materia", "Se convierte en una idea abstracta", "Así explica la constancia del mundo."],
["¿Cómo llega a su tesis desde Locke?", "Aplica a todas las cualidades lo que Locke dijo de algunas", "Rechaza que las ideas vengan de la experiencia", "Añade a las ideas simples las ideas innatas de Descartes", "Demuestra con un experimento que el color no existe", "Si el color está en la mente, ¿por qué no la figura?"],
["¿Cuál es una buena pregunta para Berkeley?", "Si solo hay ideas, ¿cómo distingues lo real de lo soñado?", "Si las cosas existen, ¿por qué son tan caras?", "Si eres obispo, ¿por qué escribes en inglés?", "Si pateo una piedra, ¿por qué se mueve?", "Él responde que lo real es más vivo, ordenado y no depende de mi voluntad."]
],
impresiones: [
["¿Qué diferencia hay entre una impresión y una idea?", "La impresión es viva; la idea, su copia más débil", "La impresión es falsa; la idea, siempre verdadera", "La impresión es de los sabios; la idea, de todos", "La impresión es interna; la idea viene de fuera", "Quemarse es una impresión; recordarlo, una idea."],
["¿Cuál enunciado es una «relación de ideas»?", "Un triángulo tiene tres lados", "En Bogotá llueve mucho en abril", "El café se enfría si lo dejas en la mesa", "El Sol saldrá mañana a las seis", "Se conoce pensando. Los otros son cuestiones de hecho y podrían ser falsos."],
["Encuentras una palabra solemne y confusa. ¿Qué te aconseja Hume?", "Preguntar de qué impresión viene", "Buscar qué autor famoso la usó", "Repetirla hasta comprenderla", "Aceptarla si la usa mucha gente culta", "Si no hay ninguna, sospecha de la palabra."],
["¿Qué muestra el caso del tono de azul que falta?", "Que Hume admite una excepción a su regla", "Que nadie puede imaginar un color nuevo", "Que los colores son ideas innatas", "Que su teoría queda refutada por completo", "Lo presenta él mismo. Piensa que no basta para abandonar la regla."],
["Su primer libro «nació muerto de la imprenta». ¿Qué hizo Hume?", "Lo reescribió de manera más clara", "Dejó de escribir para siempre", "Demandó al editor ante un juez", "Lo publicó con el nombre de un amigo", "La Investigación de 1748. Un fracaso puede ser un borrador."]
],
causalidad: [
["Una bola golpea a otra. ¿Qué NO vemos, según Hume?", "La conexión necesaria entre las dos", "El movimiento de la primera bola antes del choque", "El contacto entre las dos bolas", "El movimiento de la segunda bola", "Vemos que una cosa sigue a otra, no que tenga que seguirla."],
["¿Por qué esperamos que salga el sol?", "Por la costumbre de haberlo visto salir", "Por una demostración como las de geometría", "Por una idea que tenemos al nacer", "Por la confianza en lo que dicen los astrónomos", "No es una crítica a vivir así: la costumbre es la gran guía."],
["¿Qué enseña el pollo de Russell?", "Que muchos casos pasados no garantizan el siguiente", "Que los animales no pueden aprender nada", "Que los granjeros son siempre crueles", "Que nunca hay que confiar en nadie que nos cuide", "Es el problema de la inducción en una granja."],
["«Las leyes de la física lo garantizan». ¿Qué respondería Hume?", "Que confiar en ellas ya supone que el futuro será como el pasado", "Que las leyes de la física cambian cada noche mientras dormimos", "Que la física es una invención sin ninguna utilidad", "Que solo las matemáticas pueden predecir el clima", "El argumento sería circular."],
["Desde que uso esta pulsera gano los partidos. ¿Qué diría un lector de Hume?", "Que una cosa siga a otra no prueba que la cause", "Que la pulsera es la causa, porque se repite", "Que las causas no existen y da igual lo que hagas", "Que hay que comprar una pulsera para todo el equipo", "Habría que probar sin ella y buscar otras explicaciones."]
],
yo: [
["¿Qué encuentra Hume cuando se busca a sí mismo?", "Siempre alguna percepción particular", "Una sustancia que piensa y no cambia", "Un vacío completo y silencioso", "El recuerdo de todas sus vidas anteriores", "Calor, frío, amor, dolor… nunca un yo desnudo."],
["¿Qué es el yo como «haz»?", "Una colección de percepciones que se suceden", "Un rayo de luz que sale de la mente", "Un nudo fuerte que nunca se deshace", "Una máscara que usamos ante los demás", "Haz: como un manojo de leña."],
["¿Contra quién se dirige esta crítica?", "Contra la cosa pensante de Descartes", "Contra los ídolos de Bacon", "Contra el contrato de Hobbes", "Contra la gravitación de Newton", "Pregunta de qué impresión viene la idea de «yo»."],
["¿Por qué confiesa Hume que está en un «laberinto»?", "No logra explicar qué une las percepciones", "No recuerda qué escribió en el Tratado", "No puede probar que otras personas existan", "No encuentra un editor para su libro", "Lo dice en el apéndice. Es honestidad intelectual."],
["Cambiaste de gustos, de amigos y de voz desde los ocho años. ¿Qué pregunta te haría Hume?", "¿Qué es lo que sigue siendo «tú»?", "¿Por qué no volviste a ser el de antes?", "¿Quién te autorizó a cambiar?", "¿Cuál de los dos era el verdadero filósofo?", "La identidad personal sigue siendo un problema abierto."]
],
deber: [
["«La razón es esclava de las pasiones». ¿Qué significa?", "Que la razón halla los medios, pero no pone los fines", "Que hay que obedecer enseguida cualquier impulso que sintamos", "Que las personas inteligentes son menos apasionadas", "Que la esclavitud es una institución razonable", "La razón sola no nos mueve a actuar."],
["«Siempre se ha hecho así; por lo tanto, debe hacerse así». ¿Qué falla?", "Pasa de un hecho a un deber sin explicarlo", "Usa una palabra demasiado antigua", "Generaliza a partir de un solo caso", "Ataca a la persona y no a la idea", "Falta una premisa: que lo tradicional es bueno. Y esa hay que defenderla."],
["¿Cuál razonamiento SÍ evita el salto?", "Fumar enferma; no debemos dañar la salud; no debemos fumar", "Fumar enferma a mucha gente; por lo tanto, no debemos fumar", "Mucha gente fuma; por lo tanto, no puede ser malo", "Mis abuelos fumaban; por lo tanto, yo puedo fumar", "Tiene una premisa con «debemos». Se puede discutir, pero no está escondida."],
["¿En qué se basa la moral para Hume?", "En el sentimiento y la simpatía", "En el cálculo de ganancias", "En la obediencia a la ley", "En unas ideas innatas del bien y el mal", "Simpatía es poder sentir con los demás."],
["Preferir la destrucción del mundo a un rasguño «no es contrario a la razón». ¿Lo aprueba Hume?", "No: muestra que la razón sola no lo condena", "Sí: cree que el mundo no tiene valor", "Sí: piensa que hay que ser egoísta", "No: afirma que es un simple error de matemáticas", "Sería monstruoso, pero no ilógico. Kant no estará de acuerdo."]
]
};

const PREVIAS = {
bacon: {p: "¿Qué convence más?", o: ["Un buen razonamiento", "Un buen experimento", "Los dos juntos"]},
idolos: {p: "¿Eres imparcial cuando juzgas?", o: ["Sí", "Trato de serlo", "Nadie lo es del todo"]},
cavendish: {p: "Si una cámara muestra algo, ¿es verdad?", o: ["Sí", "No siempre", "Depende de la cámara"]},
newton: {p: "¿Se puede entender algo sin saber por qué ocurre?", o: ["Sí, si puedo predecirlo", "No", "En parte"]},
hobbes: {p: "Si mañana no hubiera leyes ni policía, ¿qué pasaría?", o: ["Caos", "La gente se organizaría", "Un poco de las dos cosas"]},
gobierno: {p: "¿Tus derechos te los da el Estado?", o: ["Sí", "No, los tengo por ser persona", "El Estado los reconoce y los protege"]},
locke: {p: "¿Nacemos sabiendo algo?", o: ["Sí", "No, todo se aprende", "Nacemos con capacidades"]},
cualidades: {p: "Si nadie la ve, ¿la manzana sigue siendo roja?", o: ["Sí", "No", "Depende de qué llames rojo"]},
molyneux: {p: "Quien nunca vio y de pronto ve, ¿reconocería un cubo sin tocarlo?", o: ["Sí", "No", "Con un poco de tiempo"]},
berkeley: {p: "¿Existe el árbol que nadie mira?", o: ["Claro que sí", "¿Cómo podríamos saberlo?", "No"]},
impresiones: {p: "¿Puedes imaginar un color que nunca hayas visto?", o: ["Sí", "No", "Solo mezclando los que conozco"]},
causalidad: {p: "¿Estás completamente seguro de que mañana saldrá el sol?", o: ["Sí, completamente", "Casi", "No se puede estar seguro"]},
yo: {p: "Quita tus recuerdos, tus gustos y tu cuerpo. ¿Queda algo de ti?", o: ["Sí, mi yo", "No queda nada", "No lo sé"]},
deber: {p: "Al decidir, ¿manda la cabeza o manda lo que sientes?", o: ["La cabeza", "Lo que siento", "La cabeza busca cómo, el corazón decide qué"]}
};

const LECTURAS = [
{id: "naufragos", t: "Los que no están en la foto", d: "Un ídolo que sigue vivo", emo: "🚢",
 x: "«El entendimiento humano, una vez que algo le ha gustado, arrastra todo lo demás para que lo apoye y esté de acuerdo. Y aunque sean más los casos contrarios, o no los ve, o los desprecia, o los aparta con alguna distinción. […] Por eso respondió bien aquel a quien le mostraron en un templo los cuadros de quienes habían cumplido sus votos por salvarse de un naufragio, y le preguntaron si no reconocía el poder de los dioses. “¿Y dónde están pintados —preguntó— los que murieron después de hacer sus votos?”».",
 f: "Bacon, Novum Organum I, aforismo 46 (versión en español para esta app).",
 q: [
 ["Según Bacon, ¿qué hacemos con los casos contrarios?", "No verlos, despreciarlos o apartarlos", "Contarlos con más cuidado que los otros", "Pintarlos en los templos", "Usarlos para corregir nuestras ideas", "Son las tres reacciones que enumera.", 1],
 ["¿Qué función tiene la historia del templo?", "Dar un ejemplo de la tendencia que acaba de describir", "Defender que los dioses salvan a los marineros", "Criticar la calidad de los cuadros antiguos", "Contar un episodio de la vida del autor", "Idea general primero, ejemplo después.", 2],
 ["Un video dice: «Diez jóvenes dejaron el colegio y hoy son millonarios». ¿Qué pregunta haría Bacon?", "¿Cuántos dejaron el colegio y no lo son?", "¿Cuánto dinero tiene cada uno de los diez?", "¿Qué estudiaban esos jóvenes en el colegio?", "¿Quién grabó el video y con qué cámara?", "Pregunta por los que no están pintados.", 3]]},
{id: "leviatan", t: "Sin un poder común", d: "Hobbes frente a Locke", emo: "🐉",
 x: "Hobbes: «En una situación así no hay lugar para la industria, porque su fruto es incierto; […] ni artes, ni letras, ni sociedad; y, lo peor de todo, hay miedo continuo y peligro de muerte violenta; y la vida del hombre es solitaria, pobre, desagradable, brutal y corta».\nLocke: «El estado de naturaleza tiene una ley de naturaleza que lo gobierna y que obliga a todos; y la razón, que es esa ley, enseña a todos los que quieran consultarla que, siendo todos iguales e independientes, nadie debe dañar a otro en su vida, salud, libertad o posesiones».",
 f: "Hobbes, Leviatán, cap. XIII (con omisiones), y Locke, Segundo tratado sobre el gobierno civil § 6. Versión en español para esta app.",
 q: [
 ["¿Qué es «lo peor de todo» para Hobbes?", "El miedo continuo y el peligro de muerte", "La falta de letras y de artes", "La pobreza de los campesinos", "La soledad de los gobernantes", "Lo dice con esas palabras.", 1],
 ["¿Qué hay en el estado de naturaleza de Locke que falta en el de Hobbes?", "Una ley que la razón enseña", "Un soberano que castiga", "Una industria con frutos seguros", "Una igualdad entre los seres humanos", "Los dos parten de la igualdad; solo Locke pone una ley moral que obliga.", 2],
 ["Tras un apagón largo, unos vecinos saquean y otros organizan una olla común. ¿Qué muestra?", "Que cada autor destaca una parte de lo que ocurre", "Que Hobbes tenía razón y Locke estaba equivocado", "Que Locke tenía razón y Hobbes estaba equivocado", "Que ninguna teoría sirve para comprender un hecho real", "Un caso mixto no decide el debate: obliga a afinarlo.", 3]]},
{id: "guillotina", t: "¿De dónde salió ese «debe»?", d: "Caza el salto", emo: "🪓",
 x: "Mensaje 1: «Los leones machos no cuidan a las crías. Por lo tanto, es normal que los papás no ayuden».\nMensaje 2: «El 70 % de los estudiantes copia. Por lo tanto, copiar no puede estar mal».\nMensaje 3: «El tabaco causa cáncer y queremos cuidar la salud de los niños. Por lo tanto, debemos prohibir que les vendan cigarrillos».\nHume diría: antes de aceptar cada «por lo tanto», busca de dónde salió el «debe».",
 f: "Mensajes inventados para esta app. El porcentaje es un ejemplo, no un dato real.",
 q: [
 ["¿Cuál mensaje dice expresamente qué se quiere cuidar?", "El 3", "El 1", "El 2", "Ninguno", "«Queremos cuidar la salud de los niños» es una premisa de valor.", 1],
 ["¿Qué error comparten los mensajes 1 y 2?", "Convierten lo que ocurre en lo que está bien", "Usan animales para hablar de personas", "Dan cifras que nadie puede comprobar", "Exageran un problema que en realidad no es importante", "Uno usa la naturaleza y el otro la mayoría; el salto es el mismo.", 2],
 ["¿Se puede discutir el mensaje 3?", "Sí: hay que evaluar si prohibir es un buen medio", "No: si evita el salto de Hume, es verdadero", "No: porque habla de la salud de los niños", "Sí: porque el tabaco no causa ningún daño", "Evitar un error lógico no garantiza que la conclusión sea la mejor.", 3]]},
{id: "teatro", t: "El teatro de la mente", d: "Hume se busca a sí mismo", emo: "🎭",
 x: "«La mente es una especie de teatro donde varias percepciones aparecen sucesivamente: pasan, vuelven a pasar, se deslizan y se mezclan en una infinita variedad de posturas y situaciones. […] La comparación con el teatro no debe engañarnos. Son solo las percepciones sucesivas las que constituyen la mente; no tenemos ni la más remota noción del lugar donde se representan esas escenas ni de los materiales de que está hecho».",
 f: "Hume, Tratado de la naturaleza humana I 4, 6 (T 1.4.6.4), versión en español para esta app.",
 q: [
 ["¿Qué constituye la mente, según el texto?", "Solo las percepciones sucesivas", "El lugar donde se representan las escenas", "Los materiales con que está hecho el teatro", "Un actor que interpreta todos los papeles", "Lo dice en la última frase.", 1],
 ["¿Por qué añade «no debe engañarnos»?", "Porque un teatro real existe aunque esté vacío", "Porque los actores siempre dicen mentiras", "Porque en su época el teatro estaba muy mal visto", "Porque la mente es más grande que un teatro", "Corrige su propia imagen: no hay un escenario detrás de las percepciones.", 2],
 ["¿Cuál réplica obliga a Hume a responder?", "¿Quién nota que las percepciones pasan y vuelven?", "¿Por qué no usó la comparación con el cine?", "¿Cuántas percepciones caben en un minuto?", "¿Le gustaba a Hume ir los domingos al teatro en Edimburgo?", "Si alguien nota la sucesión, parece que hay un yo. Es la objeción que retomará Kant.", 3]]}
];

for (const k in RETOS) RETOS[k] = RETOS[k].map(([p, a, b, c, d, e]) => ({p, o: [a, b, c, d], r: 0, e}));
LECTURAS.forEach(l => l.q = l.q.map(([p, a, b, c, d, e, n]) => ({p, o: [a, b, c, d], r: 0, e, c: n})));
