// SOSPECHA · Preguntas, intuiciones previas y lecturas.
// Cada reto: [pregunta, respuesta correcta, tres distractores, explicación]. La app baraja las opciones.
const RETOS = {
schopenhauer: [
["¿Qué es la voluntad para Schopenhauer?", "Un impulso ciego que está en todo", "La fuerza para cumplir lo que uno promete", "La decisión que se toma pensando con calma", "El plan de Dios para cada ser humano", "No es la «fuerza de voluntad» de todos los días."],
["¿Qué toma de Kant?", "Que el mundo que conozco depende de mi mente", "Que la historia avanza hacia la libertad", "Que hay que obrar siempre por deber", "Que la razón gobierna los deseos", "«El mundo es mi representación»."],
["Quieres unos tenis y luego buscas razones para comprarlos. ¿Qué tesis ilustra?", "Primero deseamos y después justificamos", "Primero razonamos y después deseamos", "Nunca sabemos de verdad lo que cuesta algo", "Las razones siempre vencen a los deseos", "Lo vemos bueno porque lo queremos."],
["¿Contra quién dictaba sus clases en Berlín a la misma hora?", "Contra Hegel", "Contra Nietzsche", "Contra Feuerbach", "Contra Kant", "Y casi nadie fue a las suyas."],
["¿Qué aportó su lectura de las Upanishads?", "Un diálogo de Europa con el pensamiento de la India", "Una prueba de que la India copió a Kant", "Una nueva religión con templos en Fráncfort", "Un método para calcular el futuro de Europa", "Pocos filósofos europeos lo habían hecho con tanta admiración."]
],
pendulo: [
["¿Entre qué polos oscila la vida?", "Entre el dolor y el aburrimiento", "Entre el amor y el odio", "Entre el bien y el mal", "Entre la vida y la muerte", "Deseo que duele, satisfacción que cansa."],
["Esperaste meses un celular y a los quince días ya querías otro. ¿Qué parte del péndulo es?", "La satisfacción que dura poco", "La compasión que sentimos por los demás", "La negación de la voluntad", "La contemplación del arte", "Y el deseo comienza otra vez."],
["¿Por qué es especial la música?", "Porque expresa la voluntad misma", "Porque imita los sonidos de la naturaleza", "Porque enseña matemáticas sin darnos cuenta", "Porque la pueden tocar todos sin estudiar", "No copia cosas del mundo, como un retrato."],
["¿En qué se funda la moral?", "En la compasión", "En el deber", "En la utilidad", "En la ley", "Se opone a Kant. Incluye a los animales."],
["¿Cuál es una buena objeción a su pesimismo?", "También hay alegrías que no cansan, como la amistad", "Tenía dinero, así que no podía hablar del sufrimiento", "Nadie que tenga perros puede ser un pesimista", "Nunca llegó a conocer personalmente a Nietzsche", "Discute la tesis. Lo del dinero y los perros apunta a la persona."]
],
kierkegaard: [
["Andrés cambia de plan, de pareja y de pasatiempo apenas se aburre. ¿En qué estadio vive?", "Estético", "Ético", "Religioso", "Absoluto", "Busca novedad y huye del aburrimiento."],
["¿Qué le reprocha a Hegel?", "Que su sistema olvida a quien tiene que decidir", "Que sus libros son demasiado cortos y simples de leer", "Que no creía en la existencia de Dios", "Que defendía demasiado al individuo", "Ningún sistema vive tu vida por ti."],
["¿Por qué escribía con seudónimos?", "Para que el lector piense por sí mismo", "Para cobrar varias veces por cada libro", "Para que no lo encontrara Regine Olsen", "Para no pagar impuestos en Dinamarca", "Cada voz muestra una forma de vida desde dentro."],
["«No voy a decidir todavía». ¿Qué respondería?", "Que eso también es una elección", "Que así evita cualquier responsabilidad", "Que otro decidirá mejor que él", "Que el tiempo resuelve todos los problemas", "El tiempo pasa y elige por ti."],
["«Se comprende hacia atrás, se vive hacia adelante». ¿Qué dificultad señala?", "Decidir sin saber cómo saldrá", "Recordar lo que pasó hace años", "Vivir sin tener ningún recuerdo", "Aprender historia en el colegio", "¿Te recuerda a la lechuza de Hegel? Aquí le falta la segunda mitad."]
],
angustia: [
["¿En qué se distinguen miedo y angustia?", "El miedo es a algo; la angustia, a las posibilidades", "El miedo es de niños; la angustia, de adultos", "El miedo es malo; la angustia siempre es buena", "El miedo dura poco; la angustia no termina nunca", "Temo a un perro. Me angustia qué hacer con mi vida."],
["¿Por qué la compara con el vértigo?", "Porque da temor y atracción a la vez", "Porque solo se siente en lugares altos", "Porque es una enfermedad del oído", "Porque desaparece cerrando los ojos", "El abismo son mis propias posibilidades."],
["¿Qué es la desesperación?", "No llegar a ser uno mismo", "Perder un examen importante", "Estar triste durante unos días", "Tener miedo a la oscuridad", "La «enfermedad mortal» del espíritu, no del cuerpo."],
["¿Qué hace tan difícil la historia de Abraham?", "La fe le pide lo que la ética prohíbe", "Isaac no era en realidad su hijo", "La Biblia no cuenta cómo terminó", "Abraham no creía en ningún Dios", "Y Kierkegaard no la suaviza: tiembla ante ella."],
["Una amiga lleva semanas angustiada y no duerme. ¿Qué haces con esta filosofía?", "Escucharla y buscar con ella ayuda de un adulto", "Decirle que la angustia es buena y que aguante", "Prestarle el libro y esperar a que lo termine", "Explicarle que en realidad no le pasa nada", "La filosofía ayuda a pensar la vida; no reemplaza la ayuda profesional. En Colombia, la línea 106 de salud mental atiende gratis las 24 horas."]
],
feuerbach: [
["¿Qué es la «proyección»?", "Poner fuera de nosotros lo mejor de nosotros", "Planear con cuidado lo que haremos en los próximos años", "Culpar a los demás de nuestros errores", "Imaginar cómo era el mundo antes de nacer", "En Dios pondríamos nuestro amor y nuestra sabiduría."],
["¿Por qué «la teología es antropología»?", "Porque al hablar de Dios hablamos de nosotros", "Porque los teólogos estudian pueblos antiguos", "Porque Dios creó a los antropólogos", "Porque las dos se estudian en la universidad", "Es la tesis de La esencia del cristianismo."],
["¿Qué presocrático dijo algo parecido?", "Jenófanes", "Tales", "Parménides", "Pitágoras", "Los caballos, si pudieran, pintarían dioses con forma de caballo."],
["Explicar cómo nace una creencia, ¿demuestra que es falsa?", "No: el origen y la verdad son asuntos distintos", "Sí: si tiene un origen humano, es falsa", "No: porque nadie puede explicar una creencia", "Sí: pero solo si se trata de una religión", "Confundirlos es la falacia genética. Un creyente puede aceptar la crítica como purificación de su idea de Dios."],
["¿Qué le reprocha Marx?", "Que no busca las causas sociales de la proyección", "Que critica a la religión de su propio país", "Que defiende a los reyes y a los sacerdotes", "Que confía demasiado en la acción política", "¿Qué clase de mundo necesita ese consuelo?"]
],
alienacion: [
["¿Cuál es un ejemplo de alienación del producto?", "Cosen camisas que nunca podrán comprar", "Cosen camisas para regalarlas a su familia", "Cosen camisas que ellas mismas diseñan", "Cosen camisas para venderlas en su propia tienda", "El producto pertenece a otro y se les enfrenta como ajeno."],
["¿Cuándo se siente uno mismo el obrero de Marx?", "Fuera del trabajo", "Durante el trabajo", "Cuando recibe órdenes", "Cuando compite con otros", "Lo más humano se volvió ajeno."],
["¿Qué idea de Hegel retoma?", "Que el trabajo nos forma", "Que la historia ya terminó", "Que el Estado es divino", "Que el arte es superior", "Pero bajo ciertas condiciones, dice, nos deforma."],
["Un repartidor de una aplicación recibe órdenes de un algoritmo. ¿Qué preguntaría Marx?", "¿Quién decide las reglas y quién gana con ellas?", "¿Qué marca de bicicleta usa para repartir?", "¿Cuántas estrellas le pusieron los clientes?", "¿Le gusta la comida que entrega cada noche?", "El concepto sirve para pensar trabajos que él no conoció."],
["¿Qué objeción es razonable?", "Hay quien encuentra sentido en un trabajo asalariado", "Marx recibió ayuda económica de su amigo Engels", "Los Manuscritos se publicaron muchísimos años después de escritos", "Las fábricas producen cosas que son necesarias", "Discute el alcance de la tesis. Los otros datos son ciertos, pero no la refutan."]
],
historia: [
["¿Qué mueve la historia, según Marx?", "La manera de producir la vida", "Las ideas de los grandes filósofos", "La voluntad ciega de la naturaleza", "La providencia que guía a los pueblos", "La base económica condiciona lo demás."],
["¿Qué es ideología en este sentido?", "Ideas que hacen ver natural lo que favorece a unos", "Cualquier opinión política que alguien defienda", "El conjunto de los ideales más nobles de una persona", "La ciencia que estudia cómo nacen las ideas", "«Siempre ha habido ricos y pobres; es natural»."],
["¿Qué responde la tesis 11 a Hegel?", "Que comprender no basta: hay que transformar", "Que la filosofía llega siempre demasiado tarde", "Que es mejor no interpretar nunca el mundo", "Que solo los obreros pueden ser filósofos", "La lechuza espera; Marx quiere actuar."],
["Unos regímenes que se dijeron marxistas cometieron crímenes. ¿Cómo tratarlo?", "Reconocerlo y evaluar qué relación tiene con sus ideas", "Ocultarlo para no dañar la reputación del autor", "Concluir de ahí que ninguna crítica al capitalismo es válida", "Decir que los hechos no importan en filosofía", "Ni borrar los hechos ni cerrar con ellos la discusión."],
["«El ser social determina la conciencia». ¿Qué problema crea para el propio Marx?", "¿También sus ideas dependen de su posición social?", "¿Por qué escribió casi siempre en alemán si vivía en Londres?", "¿Cómo pudo leer tantos libros en el museo?", "¿Quién corrigió las pruebas de El capital?", "La sospecha puede volverse contra quien sospecha."]
],
tristan: [
["¿Qué propuso cinco años antes del Manifiesto?", "Una unión internacional de trabajadores", "Una guerra para liberar al Perú", "Un partido solo para mujeres nobles", "Una huelga general en toda Europa", "En La Unión obrera, 1843."],
["¿Qué significa «la proletaria del proletario»?", "Que el oprimido puede oprimir en su casa", "Que las obreras ganaban más que sus maridos", "Que todos los obreros estaban casados", "Que la mujer es dueña de la fábrica", "Doble opresión: por la clase y por ser mujer."],
["¿Por qué se llamó a sí misma «paria»?", "Porque se sentía excluida en todas partes", "Porque había nacido en la India", "Porque así se llamaba el barrio de París donde vivió", "Porque quería ser reina del Perú", "Sin herencia en el Perú, sin derechos en Francia."],
["¿Qué muestra su vida sobre las leyes de la época?", "Que casarse podía dejar a una mujer sin salida", "Que las mujeres heredaban siempre la mitad", "Que el divorcio era fácil para las obreras", "Que la justicia nunca castigó a su marido", "El divorcio estaba prohibido. A él lo condenaron por dispararle."],
["¿Por qué pocos libros la mencionan junto a Marx?", "Por la costumbre de dejar fuera a las mujeres", "Porque sus obras se perdieron por completo", "Porque Marx pidió que no la nombraran", "Porque vivió dos siglos después que él", "Es una explicación probable. Recuperarla cambia el mapa."]
],
tragedia: [
["¿Cuál es más dionisíaco?", "Un carnaval en el que todos se funden bailando", "Una escultura de proporciones perfectas", "Un plano dibujado con regla y compás", "Un soneto con las sílabas bien contadas", "Embriaguez, música, desborde. ¿Has estado en el Carnaval de Barranquilla?"],
["¿De qué nació la tragedia griega, según él?", "De la unión de lo apolíneo y lo dionisíaco", "Del triunfo de Apolo sobre Dioniso", "De las enseñanzas morales de Sócrates", "De una fiesta militar en honor de los emperadores", "Forma y embriaguez a la vez."],
["¿De qué acusa a Sócrates?", "De querer explicarlo todo con la razón", "De beber demasiado vino en los banquetes", "De inventar dioses para la ciudad", "De escribir malas obras de teatro", "Es una interpretación provocadora, muy criticada por los filólogos."],
["«Sin música, la vida sería un error». ¿Con quién coincide?", "Con Schopenhauer", "Con Marx", "Con Feuerbach", "Con Freud", "Pero Nietzsche la quiere para decir sí a la vida."],
["¿Puede el arte «justificar» el dolor?", "Es discutible: ayuda a vivirlo, no lo vuelve justo", "Sí: el dolor de los demás es siempre un bello espectáculo", "No: porque el arte es solo un pasatiempo", "Sí: porque los artistas no sufren nunca", "Compáralo con la teodicea de Leibniz."]
],
muerte: [
["¿Qué significa «Dios ha muerto»?", "Que la fe ya no sostiene la vida de Europa", "Que Nietzsche logró demostrar que no existe", "Que Jesús murió y no resucitó", "Que hay que perseguir a los creyentes", "Es un diagnóstico cultural, no una prueba."],
["¿De quién se burla en realidad el pasaje?", "De los que no creen y no ven las consecuencias", "De los creyentes que rezan en el mercado", "Del loco, porque busca con una linterna", "De los sacerdotes que cierran los templos", "«Vengo demasiado pronto», dice el loco."],
["¿Qué es el nihilismo?", "La sensación de que nada tiene valor", "La costumbre de decir a todo que no", "La alegría de vivir sin ninguna regla", "La creencia en muchos dioses a la vez", "Nietzsche no lo celebra: quiere superarlo."],
["¿A qué filósofo antiguo recuerda la linterna?", "A Diógenes", "A Epicuro", "A Zenón", "A Pirrón", "Buscaba «un ser humano» en pleno día."],
["¿Qué respondería una persona creyente con buenos argumentos?", "Que la fe sigue dando sentido a millones de personas", "Que Nietzsche enfermó y por eso no hay que leerlo", "Que la palabra «muerte» no se debe usar en filosofía", "Que en su época nadie había dejado de creer", "Es una réplica al diagnóstico. Lo de la enfermedad ataca a la persona, no a la idea."]
],
genealogia: [
["¿Qué pregunta hace la genealogía?", "¿De dónde salió este valor y a quién sirve?", "¿Quiénes fueron mis antepasados nobles?", "¿Qué valor es el más antiguo del mundo?", "¿Cuántas personas comparten este valor?", "Los valores tienen historia."],
["«Las uvas estaban verdes», dice la zorra que no las alcanzó. ¿Qué concepto ilustra?", "El resentimiento", "El eterno retorno", "La compasión", "El amor fati", "Rebaja lo que no puede tener. La comparación es nuestra."],
["¿Qué hizo Elisabeth, su hermana?", "Editó sus papeles según sus propias ideas", "Escribió en secreto La genealogía de la moral", "Quemó todos los manuscritos de Nietzsche", "Defendió a su hermano contra los nazis", "Por eso se usan ediciones críticas."],
["Hablar de «fuertes» y «débiles» fue usado para justificar violencias. ¿Qué hace un lector riguroso?", "Critica ese lenguaje y revisa qué dijo el autor", "Prohíbe el libro para que nadie más lo lea", "Afirma que Nietzsche fue miembro del partido nazi", "Repite las frases más duras sin explicarlas", "Murió en 1900, antes del nazismo, y despreciaba el antisemitismo. Pero su lenguaje sigue siendo discutible."],
["Descubro que la humildad nació del resentimiento. ¿Deja de ser valiosa?", "No necesariamente: el origen no decide el valor", "Sí: lo que nace mal no puede llegar a ser bueno", "Sí: porque Nietzsche demostró que es mala", "No: porque los valores no tienen ningún origen", "Otra vez la falacia genética. Él mismo pedía examinar el valor, no solo el origen."]
],
zaratustra: [
["¿En qué orden van las transformaciones?", "Camello, león, niño", "León, camello, niño", "Niño, camello, león", "Camello, niño, león", "Cargar, liberarse, crear."],
["¿Qué hace el niño que el león no puede?", "Crear valores nuevos", "Decir que no", "Cargar los deberes", "Vencer al dragón", "El león se libera, pero todavía no crea."],
["¿Qué es el superhombre?", "Quien crea sus valores y dice sí a la vida", "Quien tiene poderes y vence a los malos", "Quien pertenece a una raza superior", "Quien gobierna a los demás por la fuerza y el miedo", "La lectura racial es una manipulación."],
["¿Para qué sirve pensar en el eterno retorno?", "Para preguntarme si quiero la vida que llevo", "Para predecir lo que ocurrirá mañana", "Para creer que nacemos en otro cuerpo", "Para recordar mejor lo que ya pasó", "Funciona como prueba. No es reencarnación: es esta misma vida."],
["El abrazo al caballo en Turín. ¿Cómo lo cuentas?", "Como una anécdota famosa y poco segura", "Como el hecho mejor probado de su vida", "Como una escena de su libro Zaratustra", "Como un invento de Freud para su teoría", "Las fuentes son tardías."]
],
inconsciente: [
["¿Qué es la represión?", "Apartar de la conciencia algo inaceptable", "Contener la risa en una situación muy seria", "Castigar a alguien por sus ideas", "Olvidar un número de teléfono viejo", "Lo reprimido no desaparece: vuelve disfrazado."],
["Quieres decir «clausura» y dices «clase dura». ¿Cómo lo llamaría Freud?", "Lapsus", "Sueño", "Síntoma", "Proyección", "Para él, los errores pueden decir algo. No todos lo dicen."],
["¿Quién habló de «la cura por la palabra»?", "Bertha Pappenheim, la paciente", "Freud, en su primer libro", "Breuer, en una carta a Freud", "Lou Andreas-Salomé, su alumna", "«Anna O.». Fue después pionera del trabajo social."],
["¿Cuál es la tercera herida al orgullo humano?", "No somos dueños de nuestra propia mente", "La Tierra no es el centro del universo", "Descendemos de otros animales", "Vamos a morir y no lo podemos evitar", "Copérnico, Darwin y el psicoanálisis."],
["Si niegas la interpretación, es que la reprimes. ¿Qué criticó Popper?", "Que así ninguna prueba podría refutarla", "Que los sueños no existen en realidad", "Que Freud no había estudiado medicina", "Que las palabras no pueden aliviar a nadie", "Una teoría que siempre gana no se puede poner a prueba."]
],
aparato: [
["«¡Cómetelo ya!», «¡Qué vergüenza, no!», «Guarda la mitad para luego». ¿Quiénes hablan?", "Ello, superyó y yo", "Yo, ello y superyó", "Superyó, yo y ello", "Ello, yo y superyó", "Deseo, prohibición y negociación."],
["¿Quién es el jinete en su comparación?", "El yo", "El ello", "El superyó", "La realidad", "Y a veces solo lleva al caballo adonde el caballo quiere ir."],
["«Donde era ello, ha de llegar a ser yo». ¿Qué propone?", "Conocer lo que nos mueve para ser más libres", "Hacer sin demora todo lo que deseamos", "Acabar con todos los deseos hasta no sentir nada", "Obedecer siempre a la conciencia moral", "Es una ilustración del deseo."],
["¿Puede hacer daño el superyó?", "Sí: puede ser demasiado severo", "No: la conciencia nunca se equivoca", "No: porque solo existe en los niños", "Sí: porque nos empuja a los placeres", "Nadie nos regaña como nosotros mismos."],
["¿A qué se parece el alma de Platón?", "A la carroza: un auriga y dos caballos", "A la caverna: sombras en una pared", "A la línea: cuatro tipos de saber", "Al anillo: un pastor invisible", "Está en el Fedro. El parecido no quiere decir que sean lo mismo."]
],
malestar: [
["¿De dónde viene el malestar?", "De renunciar a impulsos para poder convivir", "De no tener todavía suficientes avances técnicos", "De vivir en ciudades con mucho ruido", "De leer demasiadas malas noticias", "Es el precio de vivir juntos."],
["¿Cuáles son las dos pulsiones?", "Eros y la de muerte", "El amo y el esclavo", "Apolo y Dioniso", "La culpa y el miedo", "Unir y destruir."],
["¿Por qué son «maestros de la sospecha»?", "Porque desconfían de lo que la conciencia cree de sí", "Porque creían que todos los demás conspiraban contra ellos", "Porque fueron sospechosos ante la policía", "Porque negaban que se pueda saber algo", "El nombre es de Ricoeur, 1965."],
["¿Qué oculta la conciencia según cada uno?", "Marx, la clase; Nietzsche, el resentimiento; Freud, el deseo", "Marx, el deseo; Nietzsche, la clase; Freud, el resentimiento", "Marx, el resentimiento; Nietzsche, el deseo; Freud, la clase", "Marx, el deseo; Nietzsche, el resentimiento; Freud, la clase", "Tres máscaras distintas."],
["Alguien sospecha de todo y no cree en nada ni en nadie. ¿Sigue a estos maestros?", "No: ellos sospechan para ver mejor", "Sí: eso es exactamente lo que enseñaron", "No: ellos no dudaban de ninguna cosa", "Sí: porque la verdad no les importaba", "Pensamiento crítico no es teoría de la conspiración: busca razones y acepta pruebas."]
]
};

const PREVIAS = {
schopenhauer: {p: "¿Decides con la razón o buscas razones para lo que ya querías?", o: ["Con la razón", "Busco razones después", "Un poco de todo"]},
pendulo: {p: "Cuando consigues lo que querías, ¿cuánto dura la alegría?", o: ["Mucho", "Poco", "Enseguida quiero otra cosa"]},
kierkegaard: {p: "¿Prefieres decidir o que decidan por ti?", o: ["Decidir", "Que decidan", "Depende de lo que esté en juego"]},
angustia: {p: "¿Qué da más vértigo?", o: ["No tener opciones", "Tener demasiadas", "Equivocarme"]},
feuerbach: {p: "¿Lo que admiras en otros dice algo de ti?", o: ["Sí", "No", "Nunca lo había pensado"]},
alienacion: {p: "¿Trabajarías en algo que odias si pagan bien?", o: ["Sí", "No", "Por un tiempo"]},
historia: {p: "¿Pensarías lo mismo si hubieras nacido en otra familia?", o: ["Sí", "No", "Solo en algunas cosas"]},
tristan: {p: "¿Puede alguien ser oprimido y opresor a la vez?", o: ["Sí", "No", "Conozco casos"]},
tragedia: {p: "¿Qué te acerca más a otros?", o: ["Conversar con calma", "Bailar o cantar juntos", "Las dos cosas"]},
muerte: {p: "Sin religión, ¿habría un bien y un mal?", o: ["Sí", "No", "Habría que construirlos"]},
genealogia: {p: "¿De dónde sacaste tu idea de lo bueno?", o: ["De mi familia", "De mi propia reflexión", "No lo sé"]},
zaratustra: {p: "¿Repetirías tu vida exactamente igual?", o: ["Sí", "No", "Cambiaría algunas cosas"]},
inconsciente: {p: "¿Haces cosas sin saber por qué?", o: ["Muchas veces", "Nunca", "A veces"]},
aparato: {p: "¿Has sentido una discusión dentro de ti?", o: ["Sí, seguido", "No", "Cuando tengo que decidir"]},
malestar: {p: "¿La tecnología nos ha hecho más felices?", o: ["Sí", "No", "Más cómodos, no más felices"]}
};

const LECTURAS = [
{id: "loco", t: "La linterna del mediodía", d: "Nietzsche en el mercado", emo: "🏮",
 x: "«¿No habéis oído hablar de aquel loco que en pleno día encendió una linterna, corrió al mercado y gritaba sin parar: “¡Busco a Dios! ¡Busco a Dios!”? Como allí había muchos que no creían en Dios, provocó grandes risas. “¿Es que se ha perdido?”, decía uno. “¿Se ha ido de viaje? ¿Tiene miedo de nosotros?”. […] El loco saltó en medio de ellos y los atravesó con la mirada. “¿Adónde se ha ido Dios?”, gritó. “¡Os lo voy a decir! ¡Lo hemos matado, vosotros y yo!”».",
 f: "Nietzsche, La gaya ciencia, § 125 (1882). Versión abreviada en español para esta app.",
 q: [
 ["¿Quiénes se ríen del loco?", "Personas que no creen en Dios", "Sacerdotes que pasan por el mercado", "Niños que juegan con la linterna", "Creyentes ofendidos por sus gritos", "«Había muchos que no creían en Dios».", 1],
 ["¿Qué contraste construye el texto?", "Ellos se burlan de algo que a él le parece terrible", "Ellos tienen miedo de algo que a él le causa risa", "Ellos creen en un Dios del que él se quiere burlar", "Ellos buscan de noche lo que él busca de día", "El que se toma en serio la noticia es el loco.", 2],
 ["«Nietzsche celebra aquí que Dios no exista». ¿Qué elemento del texto lo pone en duda?", "La desesperación con que grita el personaje", "La hora del día en que enciende la linterna", "El número de personas que hay en el mercado", "El uso de signos de admiración en español", "Una celebración no suena así.", 3]]},
{id: "opio", t: "La frase completa", d: "Lo que se corta al citar", emo: "✂️",
 x: "En una camiseta: «La religión es el opio del pueblo». Karl Marx.\nEn el texto de 1844: «La miseria religiosa es, a la vez, la expresión de la miseria real y la protesta contra la miseria real. La religión es el suspiro de la criatura oprimida, el corazón de un mundo sin corazón […]. Es el opio del pueblo».",
 f: "Marx, Introducción a la Crítica de la filosofía del derecho de Hegel (1844), con una omisión señalada. Versión en español para esta app.",
 q: [
 ["Según el texto de 1844, ¿contra qué protesta la miseria religiosa?", "Contra la miseria real", "Contra el opio", "Contra los filósofos", "Contra el corazón", "Expresión y protesta a la vez.", 1],
 ["¿Qué cambia al leer la frase completa?", "La religión aparece también como consuelo y protesta", "La religión deja de ser criticada por el autor", "El opio pasa a ser una medicina recomendada", "La culpa de la miseria recae ahora sobre los propios creyentes", "En su época el opio era también un calmante. La crítica sigue, pero es más compleja.", 2],
 ["¿Qué regla de lectura enseña el ejemplo?", "Buscar el contexto antes de usar una cita corta", "Desconfiar de todo lo que aparece en una camiseta", "Citar siempre a los autores en su lengua original", "Preferir las frases largas porque son verdaderas", "Lo verdadero es el todo, habría dicho Hegel.", 3]]},
{id: "turno", t: "El turno de Yuli", d: "Alienación en una aplicación", emo: "🛵",
 x: "Yuli reparte comida. Una pantalla le dice a quién recoger, por dónde ir y en cuántos minutos. Si rechaza dos pedidos, la aplicación la «descansa» una hora. No conoce a su jefe: «Es un mapa que me regaña», bromea.\nSu hermano, carpintero, tarda tres días en una mesa. Gana menos este mes, pero le puso su nombre por debajo.\n—¿Y tú dónde firmas? —le pregunta.\nYuli mira la moto.",
 f: "Relato inventado para esta app.",
 q: [
 ["¿Qué pasa si Yuli rechaza dos pedidos?", "La aplicación la deja sin pedidos una hora", "Pierde el trabajo de manera definitiva", "Le cobran una multa en dinero", "Su jefe la llama para hablar", "«La “descansa” una hora»: las comillas marcan la ironía.", 1],
 ["¿Qué quiere hacer notar la pregunta del hermano?", "Que ella no ve nada propio en lo que hace", "Que debería comprar pronto una moto más nueva", "Que un carpintero vale más que ella", "Que en su contrato de trabajo falta una firma", "Firmar es reconocerse en la obra.", 2],
 ["¿Qué idea del relato complica la tesis de Marx?", "Que el trabajo con sentido paga menos este mes", "Que la aplicación decide la ruta de los pedidos", "Que Yuli no conoce a la persona que la dirige", "Que los minutos de entrega están contados", "Las otras tres la apoyan. ¿Qué elegirías tú?", 3]]},
{id: "carta", t: "¿Por qué la guerra?", d: "Einstein pregunta, Freud responde", emo: "✉️",
 x: "En 1932 Einstein le pregunta a Freud si hay alguna manera de librar a los seres humanos de la guerra. Freud responde que en nosotros hay una pulsión que quiere unir y otra que quiere destruir, y que no es posible eliminar la segunda. Pero sí se puede desviar: todo lo que cree lazos de sentimiento entre las personas trabaja contra la guerra. También la cultura, que fortalece el entendimiento y hace que nos horrorice. Mientras tanto, añade, podemos decir esto: todo lo que impulsa el desarrollo de la cultura trabaja también contra la guerra.",
 f: "Resumen didáctico de la carta de Freud a Einstein (septiembre de 1932), publicada en ¿Por qué la guerra? (1933).",
 q: [
 ["Según Freud, ¿qué no es posible?", "Eliminar la pulsión de destrucción", "Crear lazos entre las personas", "Impulsar el desarrollo de la cultura", "Responder a la carta de Einstein", "Se puede desviar, no eliminar.", 1],
 ["¿Cómo avanza el argumento?", "Reconoce un límite y luego ofrece una salida", "Ofrece una salida y luego la rechaza por ingenua", "Presenta dos guerras y luego las compara", "Cuenta un sueño y luego lo interpreta", "El «pero» marca el paso.", 2],
 ["La carta apareció el año en que Hitler llegó al poder. ¿Qué pregunta crítica permite hacer?", "Alemania era muy culta: ¿basta la cultura contra la guerra?", "Einstein era físico: ¿podía hacer preguntas sobre la guerra?", "Freud era médico: ¿por qué contestó por carta y no en persona?", "La carta es de 1932: ¿por qué no se publicó ese mismo año?", "Adorno y Horkheimer se harán esa pregunta. La verás en CRÍTICA.", 3]]}
];

for (const k in RETOS) RETOS[k] = RETOS[k].map(([p, a, b, c, d, e]) => ({p, o: [a, b, c, d], r: 0, e}));
LECTURAS.forEach(l => l.q = l.q.map(([p, a, b, c, d, e, n]) => ({p, o: [a, b, c, d], r: 0, e, c: n})));
