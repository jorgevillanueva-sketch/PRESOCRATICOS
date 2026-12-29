// CRÍTICA · Preguntas, intuiciones previas y lecturas.
// Cada reto: [pregunta, respuesta correcta, tres distractores, explicación]. La app baraja las opciones.
const RETOS = {
horkheimer: [
["¿Qué pregunta añade la teoría crítica?", "¿A quién sirve este conocimiento?", "¿Quién fue el primero en decirlo?", "¿Cuánto cuesta esta investigación?", "¿En qué lengua se escribió primero?", "El que investiga también está dentro de la sociedad."],
["¿Qué es la razón instrumental?", "Pensar en medios eficaces y olvidar los fines", "Usar la razón para tocar mejor un instrumento", "Buscar los fines sin pensar en los medios", "Razonar con ayuda de aparatos modernos", "«¿Cómo lo hago más rápido?», sin «¿para qué?»."],
["Un estudio dice que madrugar aumenta las ventas. ¿Qué preguntaría Horkheimer?", "¿Y qué pasa con la vida de quienes madrugan?", "¿Y cuántas personas respondieron la encuesta?", "¿Y a qué hora sale el sol en esa ciudad?", "¿Y qué marca vende más por las mañanas?", "No solo si es cierto, también qué vida produce."],
["¿Qué persigue en último término?", "La emancipación", "La neutralidad", "La erudición", "La obediencia", "Que nadie viva bajo condiciones que lo oprimen."],
["¿Qué riesgo tiene una teoría comprometida?", "Ver solo lo que confirma su causa", "Interesarse demasiado por la gente", "Trabajar con psicólogos y economistas", "Escribirse lejos del propio país", "También la crítica necesita autocrítica."]
],
industria: [
["¿Qué caracteriza a la industria cultural?", "Produce entretenimiento en serie", "Produce obras que nadie entiende", "Produce arte sin cobrar por él", "Produce cultura en los barrios", "Como autos en una cadena de montaje."],
["¿Cuál es la tesis de Dialéctica de la Ilustración?", "La razón que liberaba puede dominar", "La razón vence siempre a los mitos", "La razón nació en Alemania en 1944", "La razón es peor que la superstición", "No renuncia a la razón: la critica para salvarla."],
["Diez canciones de moda con el mismo ritmo y la misma historia. ¿Qué diría Adorno?", "Que la fórmula nos acostumbra a no pensar", "Que por fin el pueblo tiene su propio arte", "Que la repetición es lo mejor de la música", "Que hay que prohibir esa clase de música", "Critica, no censura."],
["«No hay vida correcta en la falsa». ¿Qué quiere decir?", "Que ser bueno uno solo no basta si todo está mal", "Que da lo mismo portarse bien que portarse mal", "Que la verdadera vida empieza después de la muerte", "Que en toda vida hay más errores que aciertos", "No es una excusa para rendirse."],
["¿Cuál es la mejor objeción a Adorno?", "El público también transforma lo que consume", "Adorno tocaba el piano y componía música", "El cine de Hollywood gana mucho dinero", "Las fábricas de autos son muy eficientes", "Del jazz al rap, hubo creación crítica dentro del mercado. Se le reprocha cierto elitismo."]
],
benjamin: [
["¿Qué es el aura?", "Lo único e irrepetible de una obra", "La luz que rodea a las personas santas", "El precio que alcanza en una subasta", "La fama que tiene un cuadro en internet", "Estar ante el original, aquí y ahora."],
["¿Qué ve el ángel de la historia?", "Ruinas donde nosotros vemos progreso", "Un futuro brillante que se acerca rápido", "A los vencedores celebrando la victoria", "Un cuadro de Klee colgado en un museo", "La tormenta que lo empuja se llama progreso."],
["Una pirámide es un documento de cultura. ¿Por qué también de barbarie?", "Porque la levantó el trabajo forzado de muchos", "Porque está hecha con piedras sin pulir", "Porque los bárbaros la destruyeron después", "Porque en su interior no había ninguna escritura", "Preguntar quién cargó las piedras. En Egipto se discute cuánto trabajo fue forzado, pero la pregunta de Benjamin vale."],
["¿Qué es leer la historia «a contrapelo»?", "Contarla desde los vencidos", "Leerla del final al principio", "Aprenderse todas las fechas", "Compararla con las novelas", "En Colombia, ¿quiénes no han contado su parte?"],
["¿Qué ventaja ve en la foto y el cine?", "Que acercan el arte a mucha gente", "Que conservan mejor el aura", "Que evitan la manipulación política", "Que cuestan más que una pintura", "Pierde aura, gana público. Benjamin es más esperanzado que Adorno en esto."]
],
fromm: [
["¿En qué se diferencian «libertad de» y «libertad para»?", "Una quita ataduras; la otra crea una vida", "Una es de los jóvenes; la otra, de los adultos", "Una es verdadera; la otra es solo una ilusión", "Una se compra; la otra se hereda en la familia", "Se puede estar sin cadenas y no saber qué hacer."],
["¿Por qué huimos de la libertad?", "Porque nos deja solos y ansiosos", "Porque nos hace trabajar menos", "Porque está prohibida por las leyes", "Porque solo la quieren los ricos", "Kierkegaard ya hablaba de ese vértigo."],
["Haces lo que hace todo el grupo para no sentirte solo. ¿Qué mecanismo es?", "Conformismo", "Autoritarismo", "Destructividad", "Espontaneidad", "Ganas compañía y pierdes tu voz."],
["¿Por qué dice que el amor es un arte?", "Porque se aprende y se practica", "Porque solo lo sienten los artistas", "Porque es bonito, pero no es real", "Porque depende por completo de la suerte", "El arte de amar, 1956. Exige cuidado, responsabilidad, respeto y conocimiento."],
["¿Dónde vivió más de veinte años?", "En México", "En Brasil", "En Colombia", "En Argentina", "Fundó allí el Instituto Mexicano de Psicoanálisis."]
],
marcuse: [
["¿Cómo domina la sociedad «unidimensional»?", "Con comodidad", "Con ejércitos", "Con hambre", "Con religión", "«Una falta de libertad cómoda, suave, razonable y democrática»."],
["¿Qué dimensión se pierde?", "La de imaginar que todo podría ser distinto", "La de calcular bien los gastos de cada mes", "La de recordar cómo vivían los abuelos", "La de comprar los productos más baratos", "Quedan opciones dentro del sistema, no sobre él."],
["Eliges entre treinta marcas de tenis. ¿Qué te preguntaría?", "¿Y puedes elegir no necesitar ninguna?", "¿Y cuál de las treinta marcas dura más?", "¿Y no te alcanza para comprar dos pares?", "¿Y por qué no hay cuarenta en la tienda?", "Muchas opciones no son lo mismo que libertad."],
["¿Quién decide qué necesidad es falsa?", "Es el problema: puede sonar paternalista", "El gobierno, con una lista cada año", "El filósofo, porque ha leído mucho más", "Nadie: todas son igual de verdaderas", "Marcuse responde que, al final, las propias personas, si son libres de verdad para juzgar."],
["¿A quiénes inspiró?", "A los movimientos estudiantiles de 1968", "A los fundadores del Círculo de Viena", "A los asesores de Porfirio Díaz", "A los próceres de la independencia", "Él decía que no quería ser líder de nadie."]
],
habermas: [
["¿Qué debe decidir en un diálogo justo?", "El mejor argumento", "La voz más fuerte", "El cargo más alto", "El mayor número de votos", "Una fuerza que no obliga."],
["¿Cuándo es válida una norma?", "Si todos los afectados podrían aceptarla", "Si la escribió un buen abogado", "Si se ha cumplido durante muchos años", "Si trae un castigo para quien la viole", "Principio del discurso."],
["El rector cambia el horario y luego «escucha» opiniones. ¿Qué falla?", "Ya decidió: no hay diálogo de verdad", "Los horarios no son un asunto filosófico", "Debía preguntar solo a los profesores", "Faltó poner la decisión por escrito", "Acción estratégica con cara de conversación."],
["¿En qué se separa de Adorno?", "Confía en la razón que busca entenderse", "Rechaza todo lo que viene de la Ilustración", "Piensa que la cultura de masas es perfecta", "Cree que solo la ciencia puede razonar", "Razón comunicativa, no solo instrumental."],
["¿Cuál es una buena objeción?", "En la realidad no todos hablan con igual poder", "Los argumentos se inventaron en la Grecia antigua", "Las personas prefieren hablar con sus amigos", "Las asambleas suelen durar demasiado tiempo", "Él lo sabe: el diálogo ideal sirve para medir lo que falta."]
],
barthes: [
["¿Qué significa «la muerte del autor»?", "Que el sentido no depende solo de su intención", "Que hay que esperar a que muera para leerlo", "Que los libros buenos no llevan firma", "Que nadie escribe ya libros originales", "Nace el lector."],
["¿Qué es un mito para Barthes?", "Hacer pasar por natural algo cultural", "Contar la vida de un dios de Grecia", "Mentir a sabiendas en un anuncio", "Recordar mal lo que ocurrió hace años", "«Siempre ha sido así» suele esconder uno."],
["Un anuncio de detergente muestra solo a mamás. ¿Qué mito construye?", "Que lavar es cosa natural de mujeres", "Que ese detergente limpia de verdad", "Que las mamás prefieren esa marca", "Que la ropa blanca es la más elegante", "La imagen lo dice sin decirlo. Beauvoir asentiría."],
["«Entonces un texto puede significar cualquier cosa». ¿Se sigue?", "No: hay lecturas que el texto no permite", "Sí: por eso no tiene caso corregirlas", "No: solo es válida la lectura del autor", "Sí: basta con que al lector le guste", "Umberto Eco habló de los límites de la interpretación."],
["Una cantante aclara: «Mi canción no es de amor». ¿Qué diría Barthes?", "Que su palabra es una lectura más", "Que ya no se puede entender de otra forma", "Que debe cambiar entonces la letra", "Que las canciones no son textos", "Interesante, pero no la última palabra."]
],
foucault: [
["¿Qué une Foucault?", "Saber y poder", "Placer y deber", "Fe y razón", "Arte y ciencia", "Quien define qué es «normal» tiene poder."],
["¿Qué produce el poder disciplinario?", "Cuerpos dóciles y útiles", "Obras de arte sin firma", "Revoluciones violentas", "Leyes que nadie obedece", "No solo prohíbe: fabrica hábitos."],
["¿Cuál es un ejemplo escolar de disciplina en su sentido?", "Filas, timbre, lista y examen", "Una conversación en el recreo", "Un partido con los compañeros", "Un abrazo entre dos amigas", "No dice que la escuela sea mala: muestra cómo organiza los cuerpos."],
["«Donde hay poder…». ¿Cómo termina la idea?", "«…hay resistencia»", "«…hay justicia»", "«…hay silencio»", "«…hay progreso»", "El poder no es una cosa que uno tiene: es una relación."],
["Esta app registra lo que haces para tu nota. ¿Qué preguntaría Foucault?", "¿Quién ve esos datos y para qué se usan?", "¿Cuántas estaciones tiene en total?", "¿Por qué no tiene música de fondo?", "¿Qué color le habría gustado a Bentham?", "Buena pregunta. Hazla en clase: tienes derecho a saberlo (Ley 1581 de 2012)."]
],
derrida: [
["¿Qué es deconstruir?", "Mostrar que una jerarquía no es natural", "Destruir un texto hasta que no quede nada", "Volver a construir un edificio antiguo", "Resumir un libro en una sola frase", "No es demoler: es desmontar para ver cómo está hecho."],
["Civilizado y salvaje. ¿Qué observaría?", "Que uno necesita al otro para definirse", "Que uno es verdadero y el otro es falso", "Que las dos palabras significan lo mismo", "Que habría que invertir el orden y ya está", "Invertir sin más dejaría viva la jerarquía."],
["«No hay fuera-del-texto». ¿Cuál lectura es mala?", "«Solo existen los libros»", "«Todo se interpreta en un contexto»", "«No hay acceso puro a los hechos»", "«El lenguaje está siempre presente»", "Es la caricatura más frecuente."],
["¿Por qué escribió «différance» con a?", "Porque la diferencia se ve, pero no se oye", "Porque cometió un error y no lo corrigió", "Porque así se escribe en el francés antiguo", "Porque quería que se tradujera al español", "La escritura dice algo que la voz no puede."],
["Buscas una palabra en el diccionario y te lleva a otra, y esa a otra más. ¿Qué ilustra?", "Que el sentido siempre se aplaza", "Que el diccionario está mal hecho", "Que las palabras no significan nada", "Que hay que aprender otro idioma", "Diferir: distinguirse y aplazarse."]
],
butler: [
["¿Qué quiere decir que el género sea performativo?", "Que se produce al repetir actos y normas", "Que es una obra de teatro que se elige cada día", "Que es una mentira que se dice a los demás", "Que viene escrito por completo en el cuerpo", "No es un disfraz que me pongo y me quito: la repetición me va haciendo."],
["¿De quién toma la palabra «performativo»?", "De Austin", "De Marx", "De Freud", "De Kant", "Decir «sí, acepto» hace el matrimonio."],
["¿Por qué pueden cambiar las normas?", "Porque dependen de que se repitan", "Porque una ley las cambia cada año", "Porque nadie las ha seguido nunca", "Porque son iguales en todas partes", "Ninguna repetición es idéntica."],
["«Los hombres no lloran». ¿Cómo lo analizaría?", "Como una norma que se aprende repitiéndola", "Como un hecho comprobado por la biología", "Como un consejo útil para los deportistas", "Como una frase sin efecto sobre nadie", "¿Cuántas veces se la dijeron a quien hoy no puede llorar?"],
["¿Cómo se discute con rigor una idea tan debatida?", "Entendiéndola bien antes de criticarla", "Rechazándola si a mi familia no le gusta", "Aceptándola porque la autora es famosa", "Evitando nombrarla delante de los demás", "Hay críticas serias, también feministas: por ejemplo, Martha Nussbaum. En clase, siempre con respeto a las personas."]
],
lyotard: [
["¿Qué es un metarrelato?", "Una gran historia que pretende explicarlo todo", "Un cuento muy largo con varios narradores", "Una noticia falsa que circula en las redes", "Una historia que cuenta cómo se escribió otra", "El progreso, la emancipación, la ciencia salvadora."],
["¿Por qué dejamos de creer en ellos?", "Por los horrores del siglo XX", "Por la llegada de la televisión", "Por la mala calidad de los relatos", "Por la influencia de Aristóteles", "Guerras, campos de exterminio, gulags."],
["¿Qué riesgo ve en la época actual?", "Que el saber valga solo si se vende", "Que haya demasiadas bibliotecas", "Que vuelvan los mitos de los griegos", "Que todos piensen de la misma forma", "«¿Para qué sirve?» reemplaza a «¿es verdadero?»."],
["«Ya no hay grandes relatos». ¿Qué objeción es más aguda?", "Que esa frase parece otro gran relato", "Que los relatos son para los niños", "Que el informe lo encargó un gobierno", "Que Lyotard había vivido en Argelia", "Habermas, además, veía en la modernidad un proyecto por terminar."],
["¿Qué opone a los grandes relatos?", "Muchos relatos pequeños y distintos", "Un único relato, pero mejor contado", "El silencio total sobre la historia", "Los datos sin ninguna interpretación", "Juegos de lenguaje diversos: otra vez Wittgenstein."]
],
baudrillard: [
["¿Qué es un simulacro?", "Una copia que ya no tiene original", "Un ensayo para evacuar en un temblor", "Una mentira que se descubre pronto", "Una copia barata de una marca famosa", "Signos que remiten solo a otros signos."],
["Un restaurante imita «un pueblo colombiano» que nunca existió. ¿Qué es?", "Hiperrealidad", "Aura", "Panóptico", "Deconstrucción", "Más «típico» que cualquier pueblo real."],
["¿Negaba que hubiera muertos en la Guerra del Golfo?", "No: criticaba que se viviera como espectáculo", "Sí: pensaba que las imágenes eran un montaje", "No: porque decía que fue la guerra más limpia", "Sí: porque nunca vio la televisión de esos días", "Un título provocador que hay que leer con cuidado."],
["¿Qué ejemplo actual le interesaría más?", "Una influenciadora creada por computador", "Una carta escrita a mano por una abuela", "Un partido de fútbol entre dos barrios", "Una foto borrosa de unas vacaciones", "Tiene seguidores, contratos… y no existe."],
["Si todo fuera simulacro, ¿qué problema tendría la propia tesis?", "No habría desde dónde distinguirlo", "No se podría filmar ninguna película", "No quedarían parques para divertirse", "No habría palabras para nombrarlo", "Criticar una copia supone alguna idea de lo real."]
],
bauman: [
["¿Por qué «líquida»?", "Porque nada conserva su forma", "Porque todo se puede comprar", "Porque el agua se está acabando", "Porque es clara y transparente", "Como el agua, que toma la forma de cada recipiente."],
["¿Cuál es un rasgo de la modernidad sólida?", "Un empleo para toda la vida", "Un contrato de tres meses", "Una amistad de redes sociales", "Una identidad que se rediseña", "Estructuras firmes, para bien y para mal."],
["«Lo dejamos en visto». ¿Qué diría sobre los vínculos?", "Que se conectan y se desconectan con facilidad", "Que son más profundos que los de antes", "Que las redes impiden que haya amistad", "Que solo valen los vínculos de familia", "Amor líquido, 2003."],
["¿A quién golpea más la incertidumbre?", "A quienes tienen menos", "A quienes viajan más", "A los que tienen más años", "A los que usan redes", "Moverse por gusto no es lo mismo que moverse por necesidad."],
["¿Fue siempre mejor lo sólido?", "No: también podía ser una cárcel", "Sí: antes la gente era más feliz", "Sí: por eso hay que volver atrás", "No: porque nunca existió nada sólido", "Pregunta a quien no podía separarse o cambiar de oficio."]
],
han: [
["¿Qué dice la sociedad del rendimiento?", "«¡Tú puedes!»", "«¡Tú debes!»", "«¡Tú sobras!»", "«¡Tú obedeces!»", "Suena amable, y agota."],
["¿Quién explota al sujeto del rendimiento?", "Él mismo", "El Estado", "Su capataz", "Su familia", "Verdugo y víctima a la vez."],
["Te sientes culpable por descansar un domingo. ¿Qué diría Han?", "Que llevas el capataz por dentro", "Que debes organizar mejor tu tiempo", "Que el domingo es el día más aburrido", "Que te falta motivación para triunfar", "Descansar no es un premio por producir."],
["¿Qué propone?", "Recuperar la contemplación y el aburrimiento", "Trabajar más horas, pero con mejor ánimo", "Volver a las cárceles y a los castigos", "Reemplazar el trabajo por videojuegos", "Saber decir que no."],
["¿Qué le objetaría alguien que trabaja en una obra bajo el sol?", "Que a él sí lo explota otro", "Que el cansancio no existe", "Que los libros son muy cortos", "Que en Corea trabajan menos", "El «¡debes!» no ha desaparecido para todos."]
]
};

const PREVIAS = {
horkheimer: {p: "¿Puede haber un conocimiento totalmente neutral?", o: ["Sí", "No", "En algunas ciencias"]},
industria: {p: "¿Eliges la música que oyes o te la eligen?", o: ["La elijo", "Me la eligen", "Las dos cosas"]},
benjamin: {p: "¿Es lo mismo ver un cuadro en el celular que en el museo?", o: ["Sí", "No", "Nunca he ido a comparar"]},
fromm: {p: "¿Da miedo ser libre?", o: ["Sí", "No", "A veces"]},
marcuse: {p: "¿Necesitas todo lo que quieres comprar?", o: ["Sí", "No", "Casi nada"]},
habermas: {p: "En una discusión, ¿quién suele ganar?", o: ["Quien tiene mejores razones", "Quien habla más fuerte", "Quien tiene más poder"]},
barthes: {p: "¿Quién sabe mejor qué significa una canción?", o: ["Quien la escribió", "Quien la escucha", "Los dos"]},
foucault: {p: "¿Te vigilan las redes o te muestras tú?", o: ["Me vigilan", "Me muestro", "Las dos cosas"]},
derrida: {p: "Razón y emoción: ¿una vale más?", o: ["La razón", "La emoción", "Se necesitan"]},
butler: {p: "¿Aprendiste a moverte «como hombre» o «como mujer»?", o: ["Sí", "No, me sale natural", "No me había dado cuenta"]},
lyotard: {p: "¿Crees en alguna gran historia que explique el mundo?", o: ["Sí", "No", "En varias pequeñas"]},
baudrillard: {p: "¿Tu foto de perfil se parece a ti?", o: ["Sí", "No", "A mi mejor versión"]},
bauman: {p: "¿Tus amistades durarán toda la vida?", o: ["Sí", "No", "Algunas"]},
han: {p: "¿Estás cansado de hacer cosas que «quieres» hacer?", o: ["Sí", "No", "Ahora que lo dices…"]}
};

const LECTURAS = [
{id: "angel", t: "El ángel que mira atrás", d: "Benjamin ante un cuadro", emo: "🪽",
 x: "«Hay un cuadro de Klee que se llama Angelus Novus. […] El ángel de la historia debe de tener ese aspecto. Ha vuelto el rostro hacia el pasado. Donde a nosotros se nos presenta una cadena de acontecimientos, él ve una única catástrofe, que amontona sin cesar ruina sobre ruina y se las arroja a los pies. Querría detenerse, despertar a los muertos y recomponer lo destrozado. Pero desde el Paraíso sopla una tormenta […] que lo empuja irresistiblemente hacia el futuro, al que da la espalda […]. Eso que llamamos progreso es esa tormenta».",
 f: "Benjamin, Sobre el concepto de historia, tesis IX (1940), con omisiones señaladas. Versión en español para esta app.",
 q: [
 ["¿Qué querría hacer el ángel?", "Recomponer lo destrozado", "Volar más rápido al futuro", "Olvidar lo que ha pasado", "Regresar al cuadro de Klee", "Y despertar a los muertos.", 1],
 ["¿Con qué contrasta «una única catástrofe»?", "Con la cadena de hechos que vemos nosotros", "Con el Paraíso del que viene la tormenta", "Con el futuro que el ángel puede ver", "Con el cuadro que Benjamin había comprado", "«Donde a nosotros…, él ve…».", 2],
 ["¿Qué visión de la historia queda puesta en duda?", "La que la ve como un avance hacia algo mejor", "La que se interesa por las víctimas del pasado", "La que usa imágenes para explicar sus ideas", "La que piensa que el pasado aún nos importa", "Recuerda a Condorcet y a Comte.", 3]]},
{id: "domingo", t: "Lista para el domingo", d: "El descanso como tarea", emo: "✅",
 x: "6:00 Rutina para ser mi mejor versión.\n7:00 Pódcast de productividad (a velocidad 2x).\n9:00 Descansar (con aplicación que mide mi descanso).\n11:00 Leer 30 páginas. Subir foto del libro.\n2:00 Tiempo de calidad con mi abuela (20 min).\n8:00 Escribir tres cosas por las que agradezco.\n9:00 Sentirme mal porque faltó la meditación.",
 f: "Texto inventado para esta app a partir de ideas de Byung-Chul Han.",
 q: [
 ["¿Cuánto tiempo tiene la abuela en la lista?", "Veinte minutos", "Dos horas", "Una hora", "Toda la tarde", "Menos que la rutina de la mañana.", 1],
 ["¿Qué recurso usa el texto para criticar?", "La ironía de convertir el descanso en deber", "La cita de un filósofo muy conocido", "Una explicación científica del cansancio", "Un consejo directo a quienes trabajan", "Nadie critica nada: la lista se delata sola.", 2],
 ["¿Qué defensa de la lista sería razonable?", "Organizarse puede ayudar si uno decide para qué", "Toda persona exitosa se siente mal al terminar el día", "Medir el descanso es la única forma de descansar", "Las abuelas prefieren siempre las visitas cortas", "Han exagera a propósito. La pregunta es quién sirve a quién: la lista o yo.", 3]]},
{id: "asamblea", t: "Acta de una asamblea", d: "¿Diálogo o teatro?", emo: "📋",
 x: "Tema: uso del celular. Asisten: 32 estudiantes, 2 profesores.\nLa coordinadora explica que la prohibición «ya está decidida», pero que quiere escuchar.\nValeria propone usarlo en clase solo con permiso y da tres razones. Nadie las responde.\nAndrés dice que Valeria «siempre está en el celular». Risas.\nUna estudiante sorda pide que alguien le escriba lo que se dijo. Se le contesta que no hay tiempo.\nSe vota por la prohibición: 20 a favor, 12 en contra. Se anota: «Decisión democrática».",
 f: "Acta inventada para esta app.",
 q: [
 ["¿Qué respuesta recibieron las razones de Valeria?", "Ninguna", "Tres razones en contra", "Una promesa de estudiarlas", "Una sanción", "«Nadie las responde».", 1],
 ["¿Qué hace el comentario de Andrés?", "Ataca a la persona y no a su propuesta", "Añade un dato a favor de la propuesta", "Resume bien lo que Valeria dijo", "Pide que se repita la votación", "Falacia contra la persona.", 2],
 ["Según Habermas, ¿por qué no basta el 20 a 12?", "Porque hubo exclusión y no se respondieron razones", "Porque para prohibir algo hace falta que voten todos", "Porque la votación debió ser secreta y no fue pública", "Porque los profesores no pueden asistir a una asamblea", "Contar votos no reemplaza dar razones ni incluir a los afectados.", 3]]},
{id: "filtro", t: "La cara de nadie", d: "Baudrillard en un salón de belleza", emo: "🪞",
 x: "—Quiero quedar así —dijo, y mostró una foto.\nLa estilista la reconoció: era ella misma, con un filtro.\n—Esta no eres tú.\n—Soy yo mejorada.\n—Es que esta nariz no la tiene nadie. La aplicación les pone la misma a todas.\nLas dos miraron el espejo y luego la pantalla. Por un momento, la del espejo pareció la copia.",
 f: "Relato inventado para esta app.",
 q: [
 ["¿De quién es la foto?", "De ella misma con un filtro", "De una actriz muy famosa", "De la estilista cuando era joven", "De una clienta anterior", "La estilista la reconoció.", 1],
 ["¿Qué significa que «la del espejo pareció la copia»?", "Que la imagen editada tomó el lugar de lo real", "Que el espejo estaba sucio y deformaba la cara", "Que la estilista ya le había cambiado la nariz", "Que las dos mujeres se parecían demasiado", "Lo hiperreal: más real que lo real.", 2],
 ["¿Qué frase del relato muestra mejor un simulacro?", "«Esta nariz no la tiene nadie»", "«Quiero quedar así»", "«Esta no eres tú»", "«Las dos miraron el espejo»", "Una copia repetida mil veces y sin original.", 3]]}
];

for (const k in RETOS) RETOS[k] = RETOS[k].map(([p, a, b, c, d, e]) => ({p, o: [a, b, c, d], r: 0, e}));
LECTURAS.forEach(l => l.q = l.q.map(([p, a, b, c, d, e, n]) => ({p, o: [a, b, c, d], r: 0, e, c: n})));
