// COGITO · Preguntas, intuiciones previas y lecturas.
// Cada reto: [pregunta, respuesta correcta, tres distractores, explicación]. La app baraja las opciones.
const RETOS = {
metodo: [
["¿Por qué tomó Descartes las matemáticas como modelo?", "Porque en ellas hay demostraciones seguras", "Porque eran la única materia que le gustaba", "Porque describen lo que ven los sentidos", "Porque así podía escribir en latín para los sabios", "Al salir del colegio, casi todo lo demás le parecía dudoso."],
["Tienes un problema difícil y lo divides en partes. ¿Qué regla aplicas?", "Análisis", "Evidencia", "Enumeración", "Orden", "Después vienen el orden, de lo simple a lo complejo, y la enumeración, para no omitir nada."],
["¿Qué pide la regla de la evidencia?", "No aceptar nada que no sea claro y distinto", "Reunir muchas pruebas a favor de lo que creemos", "Confiar en lo que se ve con los propios ojos", "Aceptar lo que han dicho los autores más respetados", "«Evidente» no significa aquí «visible», sino indudable para la razón."],
["¿Por qué necesita una moral provisional?", "Porque hay que vivir mientras se revisa todo lo que se sabe", "Porque pensaba cambiar de religión al final del viaje", "Porque la moral no tiene importancia para un matemático", "Porque las leyes de Francia cambiaban cada año", "Se puede suspender el juicio, pero no la vida."],
["¿Por qué escribió el Discurso en francés?", "Para que lo leyera cualquiera con buen sentido", "Para esconder sus ideas de la Inquisición", "Para que solo lo entendieran los franceses", "Porque nunca había aprendido latín en el colegio", "Las Meditaciones, en cambio, salieron en latín, para los doctos."]
],
duda: [
["¿Para qué duda Descartes de todo?", "Para encontrar algo de lo que no se pueda dudar", "Para demostrar que no existe la verdad", "Para convencer al lector de que todo es un sueño", "Para no tener que tomar decisiones en la vida diaria", "Es una duda metódica: un camino, no una meta."],
["¿Qué hace el genio maligno que no hacía el argumento del sueño?", "Pone en duda incluso las matemáticas", "Pone en duda lo que vemos de lejos", "Demuestra que los sueños son falsos", "Prueba que existe un ser poderoso y malo", "Dormido o despierto, 2 + 3 son 5; pero un engañador podría hacer que me equivoque siempre."],
["Un palo parece quebrado dentro del agua. ¿De qué nivel de duda es ejemplo?", "La duda sobre los sentidos", "La duda sobre el sueño", "La duda sobre las matemáticas", "La duda sobre la propia existencia", "Quien nos ha engañado alguna vez no merece confianza total."],
["¿Cree Descartes que el genio maligno existe?", "No: es una hipótesis para probar sus ideas", "Sí: afirma haberlo visto en sueños", "Sí: por eso se fue a vivir a los Países Bajos", "No: lo inventó para asustar a los teólogos de París", "Es como llevar un puente al límite de peso para ver si aguanta."],
["¿Qué versión actual repite la misma duda?", "Pensar que podríamos vivir en una simulación", "Pensar que una noticia puede ser falsa", "Pensar que un amigo no dice toda la verdad", "Pensar que las cámaras de los celulares mejoran las fotos", "Las demás dudan de algo concreto; esta duda del mundo entero."]
],
cogito: [
["¿Por qué el cogito resiste al genio maligno?", "Porque para ser engañado hay que existir", "Porque el genio no puede entrar en la mente", "Porque pensar mucho nos hace más fuertes", "Porque Dios castiga a los que engañan", "Dudar ya es pensar, y pensar supone alguien que piensa."],
["¿Cuál es la mejor lectura de «pienso, luego existo»?", "Mientras pienso no puedo dudar de que existo", "Quien piensa más existe más que los demás", "Las cosas que no piensan no existen", "Existo porque los otros piensan en mí", "No dice que una piedra no exista: habla de lo que yo puedo saber con certeza."],
["En este momento, ¿qué sabe Descartes que es?", "Una cosa que piensa", "Un cuerpo que se mueve", "Un ser humano entre otros", "Un alma que vivirá para siempre", "El cuerpo todavía es dudoso: podría ser un sueño."],
["¿En qué se diferencia de «si me engaño, existo» de Agustín?", "En que Descartes funda sobre él todo su sistema", "En que Descartes no admite que podamos engañarnos", "En que Agustín lo dijo después de leer a Descartes", "En que Agustín hablaba solo de la existencia de Dios", "El argumento se parece mucho. Cambia su función."],
["¿Qué objeción apunta al corazón del argumento?", "«Hay pensamiento» no prueba todavía que haya un «yo»", "Hay personas que nunca han leído a Descartes", "La frase original estaba escrita en francés", "Los sentidos también nos ayudan a conocer el mundo", "La planteó Lichtenberg en el siglo XVIII; Hume dirá algo parecido sobre el yo."]
],
dualismo: [
["¿Qué distingue la mente del cuerpo para Descartes?", "La mente piensa y no ocupa espacio; el cuerpo, al revés", "La mente es más pequeña y está dentro del cerebro", "La mente es de los humanos y el cuerpo de los animales", "La mente es eterna y el cuerpo solo una ilusión", "Res cogitans y res extensa."],
["¿Qué consecuencia tuvo ver el cuerpo como una máquina?", "Impulsó la medicina, pero rebajó a los animales a autómatas", "Hizo que se prohibiera estudiar el cuerpo humano", "Demostró que las máquinas podían pensar como nosotros", "Convenció a todos de que no existe la mente", "Una idea fecunda puede tener también consecuencias criticables."],
["¿Cuál es el gran problema del dualismo?", "Explicar cómo actúan una sobre otra", "Explicar por qué hay tantos cuerpos distintos", "Explicar quién construyó la primera máquina", "Explicar por qué los animales no saben hablar", "Si no tienen nada en común, ¿cómo decido mover la mano y la mano se mueve?"],
["¿Por qué la glándula pineal no resuelve el problema?", "Porque sigue siendo un cuerpo y ocupa un lugar", "Porque está demasiado lejos del corazón", "Porque los médicos no la habían descubierto", "Porque solo la tienen las personas muy inteligentes", "Decir dónde se encuentran no explica cómo."],
["Te da miedo un examen y te duele el estómago. ¿A quién le resulta difícil explicarlo?", "A quien separa por completo mente y cuerpo", "A quien cree que solo hay una sustancia", "A quien piensa que todo está vivo en algún grado", "A quien estudia la relación entre emociones y salud", "Isabel de Bohemia le hablaba a Descartes justo de eso."]
],
elisabeth: [
["¿Cuál es la pregunta de Isabel?", "¿Cómo puede algo sin extensión mover un cuerpo?", "¿Por qué los cuerpos caen con igual velocidad?", "¿Cómo sabemos que no estamos soñando?", "¿Qué pruebas hay de que Dios exista?", "Mover supone contacto, y el contacto supone extensión."],
["¿Por qué es una buena objeción?", "Porque usa la propia física de Descartes contra él", "Porque la escribió una persona de la nobleza", "Porque se apoya en la autoridad de Aristóteles", "Porque demuestra que Descartes no sabía geometría", "Muestra una tensión interna: es la objeción más fuerte."],
["¿Qué papel tenían las cartas en la filosofía de su época?", "Permitían filosofar a quien no podía ir a la universidad", "Servían solo para contar noticias de la familia", "Estaban prohibidas y había que quemarlas al leerlas", "Eran un género menor que ningún filósofo tomaba en serio", "También Leibniz pensó por carta."],
["¿Qué responde Descartes al final sobre la unión de alma y cuerpo?", "Que se entiende mejor viviendo que razonando", "Que es un secreto que revelará en otro libro", "Que en realidad el alma ocupa un espacio", "Que las mujeres no necesitan comprenderla", "Algunos lectores ven ahí una confesión de que el problema no tenía solución."],
["Isabel escribe que le sería más fácil dar extensión al alma. ¿Hacia qué postura apunta?", "Hacia el materialismo", "Hacia el inmaterialismo", "Hacia el escepticismo", "Hacia el argumento ontológico", "Si el alma fuera material, podría mover el cuerpo. Ella lo presenta como lo menos difícil, no como su doctrina."]
],
pascal: [
["¿Por qué es grande la «caña que piensa»?", "Porque sabe que es frágil", "Porque resiste cualquier tormenta", "Porque domina la naturaleza con máquinas", "Porque nunca se equivoca al razonar", "El universo podría aplastarla, pero no sabe que lo hace."],
["¿Qué significa «el corazón tiene sus razones»?", "Que hay verdades que se captan sin demostrarlas", "Que hay que decidir siempre según el ánimo del momento", "Que los enamorados no deben escuchar consejos", "Que la razón es inútil y hay que abandonarla", "Corazón es aquí intuición de los primeros principios, no solo sentimentalismo."],
["¿Qué tipo de razonamiento es la apuesta?", "Una decisión con ganancias y pérdidas posibles", "Una demostración de que Dios existe", "Un milagro contado por varios testigos", "Una generalización a partir de muchos casos", "No prueba que Dios exista: dice qué conviene hacer si no lo sabemos."],
["¿Cuál objeción a la apuesta es más fuerte?", "Hay muchas religiones: ¿por cuál se apuesta?", "En la época de Pascal no había casinos", "Los matemáticos no deben hablar de religión", "Pascal murió demasiado joven para saberlo", "Además, ¿vale una fe adoptada por interés? El argumento sigue discutiéndose."],
["¿Cuál tarea pide «espíritu de fineza» más que «de geometría»?", "Notar que un amigo está triste aunque sonría", "Calcular el área de un terreno irregular", "Demostrar un teorema a partir de axiomas", "Ordenar una lista de números de menor a mayor", "Capta muchas señales a la vez, sin pasos separados."]
],
sorjuana: [
["«Si Aristóteles hubiera guisado, mucho más hubiera escrito». ¿Qué defiende?", "Que en la vida diaria también hay conocimiento", "Que los filósofos deberían dedicarse a la cocina", "Que las mujeres deben quedarse en la casa", "Que Aristóteles escribió muy pocos libros", "Observa la física y la química de lo cotidiano, con ironía."],
["¿Por qué entró al convento, según ella?", "Porque era la forma de estudiar sin casarse", "Porque quería alejarse de los libros", "Porque la obligó el virrey de la Nueva España", "Porque deseaba llegar a ser obispa de México", "Había pocas opciones para una mujer que quería estudiar."],
["¿Quién era en realidad «sor Filotea»?", "Un obispo con nombre de monja", "Una hermana de su convento", "Una escritora española muy famosa", "Un personaje de una de sus comedias", "Le aconsejaba dejar los estudios profanos. Ella responde con cortesía e ironía."],
["¿Cómo apoya el derecho de las mujeres a estudiar?", "Con ejemplos de mujeres sabias y con textos sagrados", "Con la amenaza de abandonar para siempre el convento", "Con la idea de que las mujeres son superiores en todo", "Con el argumento de que el rey ya lo había permitido", "Usa las autoridades de sus críticos para responderles."],
["En «Hombres necios» critica que acusen a las mujeres de lo que ellos mismos provocan. ¿Qué error señala?", "Una doble moral", "Una falta de ortografía", "Un argumento de autoridad", "Una ley que nadie cumple", "Juzgar con distinta medida la misma conducta. ¿Dónde lo ves hoy?"]
],
spinoza: [
["¿En qué se opone Spinoza a Descartes?", "En que hay una sola sustancia y no dos", "En que hay tres sustancias y no dos", "En que la razón no sirve para conocer", "En que las matemáticas no enseñan nada de filosofía", "Pensamiento y extensión son atributos de lo mismo."],
["¿Qué quiere decir «Dios o la Naturaleza»?", "Que Dios no es alguien separado del mundo", "Que Dios creó la naturaleza en siete días", "Que hay que escoger entre la fe y la ciencia", "Que los árboles y los ríos son dioses distintos", "Es un solo ser, que actúa por necesidad."],
["¿Por qué rechazó la cátedra de Heidelberg?", "Para no perder su libertad de pensar", "Porque pagaban menos que por pulir lentes", "Porque no sabía hablar en público", "Porque la universidad enseñaba a Descartes", "Le pedían que no perturbara la religión establecida."],
["¿Por qué escribió la Ética como un libro de geometría?", "Para mostrar que sus tesis se siguen unas de otras", "Para que los niños la usaran en la escuela", "Para esconder sus ideas entre figuras", "Porque trata de triángulos, círculos y ángulos", "Definiciones, axiomas, proposiciones y demostraciones."],
["Alguien reza para que Dios cambie el clima. ¿Qué diría Spinoza?", "Que la Naturaleza no cambia por capricho", "Que debe rezar con más fe y paciencia", "Que Dios solo escucha a los sabios", "Que el clima depende de un genio maligno", "Dios no es para él una persona que decide caso por caso. Por eso escandalizó."]
],
afectos: [
["¿Qué es el conatus?", "El esfuerzo de cada cosa por seguir siendo", "El castigo por dejarse llevar por la ira", "El momento en que nace una emoción", "La capacidad de controlar a los demás", "Ética III, proposición 6."],
["¿Qué es la alegría para Spinoza?", "El paso a una mayor capacidad de actuar", "El olvido de los problemas por un rato", "El premio que recibe una persona buena", "La ausencia total de deseos y de emociones", "La tristeza es lo contrario: nuestra potencia disminuye."],
["¿Cómo nos liberamos de una pasión que nos domina?", "Comprendiendo sus causas", "Negando que la sentimos", "Castigándonos por sentirla", "Esperando que otra persona la resuelva", "Entender una emoción ya la transforma."],
["«Lo hice porque quise». ¿Qué pregunta añadiría Spinoza?", "¿Y qué causó que lo quisieras?", "¿Y quién te vio hacerlo?", "¿Y te arrepientes de haberlo hecho?", "¿Y estaba permitido por la ley?", "Conocemos nuestros deseos, pero solemos ignorar sus causas."],
["Estudia las pasiones «como si fueran líneas y planos». ¿Qué actitud es esa?", "Comprender antes que burlarse o condenar", "Ver a las personas como si fueran objetos", "Creer que las emociones son figuras visibles", "Pensar que las emociones no tienen importancia", "No deshumaniza: quiere explicar sin sermones."]
],
libertad: [
["¿Cuál es el fin del Estado, según Spinoza?", "La libertad", "La obediencia", "La riqueza", "La salvación de las almas", "Que los humanos usen su razón con seguridad (TTP XX)."],
["¿Por qué fracasa un Estado que quiere controlar el pensamiento?", "Porque nadie puede entregar su capacidad de juzgar", "Porque los ejércitos cuestan demasiado dinero", "Porque los ciudadanos dejan de pagar impuestos", "Porque los otros países siempre lo invaden", "Puedo callar, pero no dejar de pensar. El intento produce hipocresía y violencia."],
["¿Cómo propone leer la Biblia?", "Con su contexto: autor, época, lengua y público", "Con la interpretación que dé la autoridad", "Con la idea de que contiene toda la ciencia", "Con la sospecha de que no hay nada valioso en ella", "Su mensaje central, dice, es moral: justicia y caridad."],
["¿Qué límite pondrías a la libertad de expresión inspirándote en él?", "Las palabras que son ya un acto contra la paz común", "Las opiniones que molesten al gobernante", "Las ideas que la mayoría considere equivocadas", "Las preguntas sobre asuntos de religión", "Spinoza distingue entre opinar y actuar contra el pacto."],
["Lo de «los últimos de los bárbaros» lo sabemos por Leibniz. ¿Qué clase de fuente es?", "Un testimonio de otra persona", "Un escrito del propio Spinoza", "Un documento de la policía", "Una leyenda sin ningún testigo", "Como en los presocráticos: distingue fragmento y testimonio."]
],
monadas: [
["¿Qué es una mónada?", "Una unidad simple, sin partes, que percibe", "Un átomo de materia muy pequeño", "Una idea que compartimos todos", "Una máquina que calcula sin equivocarse", "No es un átomo físico: no tiene extensión."],
["Las mónadas «no tienen ventanas». ¿Qué problema plantea eso?", "Cómo parecen influirse sin tocarse", "Cómo se pueden ver en la oscuridad", "Cómo caben tantas en un espacio pequeño", "Cómo respiran si están cerradas por completo", "Leibniz responde con la armonía preestablecida."],
["Dos relojes marcan siempre la misma hora sin tocarse. ¿Qué ilustra?", "La armonía preestablecida", "El genio maligno", "La duda metódica", "El conatus de los relojes", "Mente y cuerpo estarían coordinados desde el comienzo."],
["«Nada sucede sin una razón». ¿Qué te autoriza a hacer este principio?", "Preguntar siempre por qué es así y no de otro modo", "Creer que todo lo que pasa es bueno para ti", "Suponer que el destino ya está escrito en los astros", "Aceptar la primera explicación que alguien ofrezca", "Es el principio de razón suficiente. No es lo mismo que «todo pasa por algo bueno»."],
["Una ciudad vista desde distintas calles. ¿Qué compara Leibniz con ella?", "El universo, que cada mónada refleja a su modo", "La sociedad, donde cada uno tiene su oficio", "La memoria, que olvida lo que no le sirve", "La guerra, en la que cada bando ve otro enemigo", "La comparación está en la Monadología § 57."]
],
mejormundo: [
["¿Qué afirma Leibniz con «el mejor de los mundos posibles»?", "Que ningún otro mundo posible tendría mejor balance", "Que en el mundo no hay sufrimiento ni injusticia", "Que el mundo mejora un poco más cada año", "Que Europa era el mejor lugar para vivir", "No niega el mal: dice que cualquier otro conjunto sería peor."],
["¿Qué es una teodicea?", "Una justificación de Dios ante el mal", "Una lista de los dioses de Grecia", "Una oración para evitar los terremotos", "Una crítica a los filósofos ateos", "La palabra la inventó él."],
["¿Contra qué se dirige la burla de Voltaire?", "Contra decir «todo está bien» a quien sufre", "Contra investigar las causas de los terremotos", "Contra la costumbre de escribir novelas filosóficas", "Contra la ayuda que recibieron los habitantes de Lisboa", "Cándido, 1759, después del terremoto de 1755."],
["¿Es Pangloss un retrato justo de Leibniz?", "No: es una caricatura que exagera su tesis", "Sí: repite sus palabras exactas", "Sí: el propio Leibniz ayudó a escribirlo", "No: Pangloss representa en realidad a Newton", "Una sátira puede acertar en algo y ser injusta en los detalles."],
["Las sombras de un cuadro hacen resaltar la luz. ¿Dónde falla esta comparación para el mal?", "En que quien sufre no es una mancha de pintura", "En que los cuadros antiguos no tenían sombras", "En que la luz es siempre más fuerte que la sombra", "En que Leibniz no sabía nada de pintura", "El dolor lo vive alguien. Es una objeción moral, no estética."]
],
calculemus: [
["¿Con qué soñaba Leibniz?", "Con un lenguaje exacto para resolver disputas calculando", "Con una lengua que solo hablaran los reyes de Europa", "Con una máquina que escribiera novelas y poemas", "Con un mundo en el que nadie tuviera que discutir de nada", "La característica universal."],
["¿Cómo se escribe el número cinco en binario?", "101", "110", "11", "1001", "101 = 4 + 0 + 1. El 110 es seis, el 11 es tres y el 1001 es nueve."],
["¿Cuál de estas discusiones se podría resolver «calculando»?", "¿Cuál de los dos planes de datos sale más barato?", "¿Es más valiosa la amistad o la justicia?", "¿Debemos perdonar a quien no se arrepiente?", "¿Qué canción representa mejor a nuestro curso?", "Las otras dependen de valores o de sentidos que hay que interpretar."],
["Una IA decide a quién dar un crédito. ¿Qué pregunta deja abierta el sueño de Leibniz?", "¿Quién eligió los datos y los criterios del cálculo?", "¿Cuántas operaciones hace por segundo la máquina?", "¿En qué país se fabricaron los computadores?", "¿Por qué no usa los números romanos?", "Un cálculo correcto con criterios injustos da un resultado injusto."],
["¿Con qué comparó su sistema binario?", "Con los hexagramas del I Ching", "Con los jeroglíficos de Egipto", "Con las notas de la escala musical", "Con las letras del alfabeto hebreo", "Los conocía por misioneros jesuitas en China."]
],
conway: [
["¿Qué piensa Conway de la materia?", "Que no está muerta: todo tiene vida en algún grado", "Que es una ilusión que crean los sentidos", "Que es una máquina sin vida, como un reloj", "Que es mala y hay que alejarse de ella", "Es un vitalismo: una sola realidad con grados."],
["¿En qué se diferencia de Spinoza?", "En que distingue a Dios de las criaturas", "En que afirma que hay dos sustancias opuestas", "En que niega que exista algún Dios", "En que piensa que los animales no sienten", "Rechaza que Dios y el mundo sean lo mismo."],
["Un perro grita al ser golpeado. ¿Qué diría Conway frente a Descartes?", "Que siente dolor de verdad", "Que suena como un reloj dañado", "Que imita a los seres humanos", "Que grita porque tiene un alma inmortal idéntica a la nuestra", "Para los cartesianos el animal era una máquina compleja."],
["¿Qué ocurrió con su libro?", "Se publicó sin su nombre después de su muerte", "Se quemó en público por orden del rey", "Se vendió mucho y la hizo famosa en vida", "Se perdió y solo queda el título", "En latín en 1690 y en inglés en 1692."],
["¿Por qué es valioso que Leibniz la mencione?", "Porque muestra que influía en el debate de su época", "Porque prueba que él le copió la Monadología", "Porque demuestra que ella fue a la universidad", "Porque confirma que los dos eran de la misma familia", "Dijo que sus ideas se acercaban a las de ella. Hablar de copia sería ir más allá de la prueba."]
]
};

const PREVIAS = {
metodo: {p: "Ante un problema difícil, ¿qué haces primero?", o: ["Lo divido en partes", "Pruebo algo y veo", "Pido ayuda"]},
duda: {p: "¿Cómo sabes que ahora mismo no estás soñando?", o: ["Es evidente", "No puedo estar del todo seguro", "Tengo una forma de comprobarlo"]},
cogito: {p: "Si dudaras de todo, ¿qué quedaría en pie?", o: ["Nada", "Yo mismo", "Las matemáticas"]},
dualismo: {p: "¿Eres tu cuerpo o tienes un cuerpo?", o: ["Soy mi cuerpo", "Tengo un cuerpo", "Las dos cosas"]},
elisabeth: {p: "¿Cómo logra un pensamiento mover tu mano?", o: ["Por el cerebro", "Nadie lo sabe del todo", "Nunca lo había pensado"]},
pascal: {p: "¿Qué te hace grande: tu fuerza o saber que eres frágil?", o: ["Mi fuerza", "Saberlo", "Ninguna de las dos"]},
sorjuana: {p: "¿Se puede aprender filosofía o ciencia en la cocina?", o: ["Sí", "No", "Depende de cómo mires"]},
spinoza: {p: "¿Todo está conectado o cada cosa va por su lado?", o: ["Todo está conectado", "Cada cosa va por su lado", "Algunas cosas sí y otras no"]},
afectos: {p: "Cuando entiendes por qué estás triste, ¿cambia algo?", o: ["Sí, me alivia", "No, sigo igual", "A veces"]},
libertad: {p: "¿Debe permitirse cualquier opinión?", o: ["Sí, todas", "Todas menos las que hacen daño", "Solo las verdaderas"]},
monadas: {p: "¿Dos personas ven alguna vez exactamente el mismo mundo?", o: ["Sí", "No, cada una desde su punto de vista", "Casi"]},
mejormundo: {p: "¿Podría haber un mundo mejor que este?", o: ["Claro que sí", "No, si miramos todo el conjunto", "Depende de nosotros"]},
calculemus: {p: "¿Podría un computador resolver todas las discusiones?", o: ["Algún día", "No, hay cosas que no se calculan", "Las que tienen datos claros"]},
conway: {p: "¿Sienten los animales como nosotros?", o: ["Sí", "Sienten, pero de otro modo", "No lo podemos saber"]}
};

const LECTURAS = [
{id: "carta", t: "Dos cartas de 1643", d: "Una princesa y un filósofo", emo: "✉️",
 x: "Isabel: Os ruego que me digáis cómo puede el alma mover el cuerpo si es solo una sustancia que piensa. Lo que mueve a un cuerpo debe tocarlo, y para tocar hace falta tener superficie. Pero vos excluís del alma toda extensión.\nDescartes: Lo que preguntáis es lo que con más razón se me puede preguntar. En el alma hay dos cosas: que piensa y que, unida al cuerpo, puede actuar y padecer con él. De la segunda casi no he dicho nada. Quizá lo entendemos al modo en que creemos que el peso mueve a una piedra sin tocarla.",
 f: "Adaptación didáctica de las cartas de Isabel de Bohemia (6 de mayo de 1643) y de Descartes (21 de mayo de 1643). No son citas literales.",
 q: [
 ["¿Qué reconoce Descartes en su respuesta?", "Que casi no ha tratado la unión del alma y el cuerpo", "Que el alma tiene en realidad una superficie", "Que la pregunta no tiene ninguna importancia", "Que nunca ha pensado qué es el alma humana", "«De la segunda casi no he dicho nada».", 1],
 ["¿Cómo está construido el argumento de Isabel?", "Une una regla sobre el movimiento con la definición de alma", "Cuenta una experiencia personal y saca una enseñanza", "Cita a una autoridad para rechazar lo que dice Descartes", "Da muchos ejemplos de cuerpos que se mueven solos", "Regla: mover exige contacto. Definición: el alma no tiene extensión. Conclusión: no puede mover.", 2],
 ["¿Convence la comparación con el peso?", "Es discutible: compara un misterio con otro que tampoco explica", "Sí: demuestra con un experimento que el alma pesa", "No: porque las piedras no tienen ninguna relación con la física", "Sí: porque Descartes era un matemático muy respetado", "Isabel respondió que no le bastaba. Evaluar una analogía es ver qué explica de verdad.", 3]]},
{id: "cocina", t: "Filosofías de cocina", d: "Sor Juana observa un huevo", emo: "🍳",
 x: "«¿Qué os pudiera contar, Señora, de los secretos naturales que he descubierto estando guisando? Ver que un huevo se une y fríe en la manteca o aceite y, por contrario, se despedaza en el almíbar […]. Por no cansaros con tales frialdades […]. Pero, Señora, ¿qué podemos saber las mujeres sino filosofías de cocina? Bien dijo Lupercio Leonardo, que bien se puede filosofar y aderezar la cena. Y yo suelo decir viendo estas cosillas: Si Aristóteles hubiera guisado, mucho más hubiera escrito».",
 f: "Sor Juana Inés de la Cruz, Respuesta a sor Filotea de la Cruz (1691), con omisiones señaladas.",
 q: [
 ["¿Qué le pasa al huevo en el almíbar?", "Se despedaza", "Se une y se fríe", "Se vuelve dulce", "Se endurece", "Lo de unirse y freírse le pasa en la manteca.", 1],
 ["«¿Qué podemos saber las mujeres sino filosofías de cocina?». ¿Cómo hay que leerlo?", "Como ironía: repite el prejuicio para ponerlo en ridículo", "Como una confesión: cree que las mujeres saben poco", "Como un consejo: pide a las monjas que cocinen más", "Como una duda: no sabe si la cocina es un arte", "Acaba de mostrar que en la cocina hay ciencia.", 2],
 ["¿Qué conclusión se apoya mejor en el texto?", "Un saber no vale menos por nacer en un oficio cotidiano", "Los libros no sirven y basta con la experiencia", "Aristóteles se equivocó porque no sabía cocinar", "Solo quien cocina puede llegar a ser filósofo", "Las otras exageran: ella defiende las dos fuentes, libros y experiencia.", 3]]},
{id: "apuesta", t: "La apuesta en una tabla", d: "Calcula con Pascal", emo: "🎲",
 x: "Pascal imagina una apuesta que no podemos evitar: vivir ya es apostar.\nSi crees y Dios existe: ganas un bien infinito.\nSi crees y Dios no existe: pierdes algo finito.\nSi no crees y Dios existe: pierdes un bien infinito.\nSi no crees y Dios no existe: ganas algo finito.\nPor pequeña que sea la probabilidad de que Dios exista, dice, un premio infinito pesa más que cualquier pérdida finita.",
 f: "Resumen didáctico del fragmento «Infinito nada» de los Pensamientos (B 233 / L 418).",
 q: [
 ["Según la tabla, ¿qué pierde quien cree si Dios no existe?", "Algo finito", "Un bien infinito", "Nada en absoluto", "La posibilidad de apostar", "Es la segunda línea.", 1],
 ["¿Sobre qué idea se sostiene todo el argumento?", "Un bien infinito pesa más que cualquier cantidad finita", "La mayoría de las personas cree en algún dios", "Es más probable que Dios exista a que no exista", "Quien apuesta casi siempre termina perdiendo", "No dice que sea probable: dice que basta con que sea posible.", 2],
 ["¿Qué objeción ataca un supuesto oculto de la tabla?", "Que da por hecho que solo hay dos opciones posibles", "Que Pascal era creyente cuando escribió la tabla", "Que apostar dinero es una mala costumbre", "Que los Pensamientos quedaron sin terminar", "Hay muchas ideas de Dios y muchas religiones. Que el autor sea creyente no refuta nada.", 3]]},
{id: "lisboa", t: "Después del terremoto", d: "Dos maneras de hablar del mal", emo: "🌍",
 x: "El 1 de noviembre de 1755 un terremoto, un maremoto y los incendios destruyeron gran parte de Lisboa.\nVoz A. Las leyes que producen un terremoto son las mismas que sostienen la vida en el planeta. Un mundo sin esas leyes sería peor. El mal particular pertenece a un orden mejor.\nVoz B. Dile eso a quien busca a su hija entre las piedras. No discuto tus leyes: discuto que llames «bien» a esto. Prefiero que digas «no sé» y me ayudes a levantar la viga.",
 f: "Diálogo didáctico de esta app. La voz A resume una idea de Leibniz; la voz B, el tono de Voltaire.",
 q: [
 ["¿Qué pide la voz B?", "Que reconozca su ignorancia y ayude", "Que explique mejor las leyes naturales", "Que castigue a los culpables del terremoto", "Que construya casas más resistentes", "«Prefiero que digas “no sé” y me ayudes».", 1],
 ["¿En qué punto discrepan de verdad?", "En si puede llamarse bien a un orden que incluye ese dolor", "En si los terremotos tienen causas naturales", "En si el terremoto ocurrió en la ciudad de Lisboa", "En si las leyes de la naturaleza pueden cambiarse", "B dice que no discute las leyes.", 2],
 ["Tras un desastre alguien publica: «Todo pasa por algo». ¿Qué usaría de este texto un lector crítico?", "Que explicar un mal no es lo mismo que consolar a quien lo sufre", "Que los desastres no tienen ninguna causa que se pueda estudiar", "Que nunca se debe hablar de filosofía después de una tragedia", "Que quien sufre siempre tiene la razón en cualquier discusión", "El texto no prohíbe pensar: pide hacerlo sin pasar por encima del que sufre.", 3]]}
];

for (const k in RETOS) RETOS[k] = RETOS[k].map(([p, a, b, c, d, e]) => ({p, o: [a, b, c, d], r: 0, e}));
LECTURAS.forEach(l => l.q = l.q.map(([p, a, b, c, d, e, n]) => ({p, o: [a, b, c, d], r: 0, e, c: n})));
