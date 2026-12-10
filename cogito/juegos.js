/* ==========================================================================
   COGITO · Juegos exclusivos (el motor añade: Duelo de demostraciones,
   ¿Quién lo dijo?, Vocabulario, Línea del tiempo y Examen final).
   clasificar(), ordenar() y quiz() vienen del motor común.
   ========================================================================== */

/* ---- 1. ¿Puedo dudar de esto? (Descartes, Meditaciones I-II) ---- */
const GENIO = [
  { t: "Que el lápiz dentro del vaso de agua está quebrado.", k: 0, e: "Los sentidos engañan: es solo la refracción de la luz." },
  { t: "Que ahora estoy despierto y no soñando.", k: 0, e: "El argumento del sueño: no hay señales seguras para distinguirlos." },
  { t: "Que tengo manos y un cuerpo.", k: 0, e: "En la primera meditación, incluso esto cae bajo la duda: podría soñarlo o ser engañado." },
  { t: "Que 2 + 3 = 5.", k: 0, e: "Parece seguro… pero el genio maligno podría engañarme al sumar. Por eso Descartes duda incluso de las matemáticas." },
  { t: "Que existe el mundo exterior.", k: 0, e: "Podría ser una ilusión creada por el genio maligno." },
  { t: "Que yo, que estoy dudando, existo mientras dudo.", k: 1, e: "¡El cogito! Para dudar o ser engañado, tengo que existir." },
  { t: "Que estoy pensando ahora mismo.", k: 1, e: "Dudar ya es pensar: no puedo dudar de que pienso." },
  { t: "Que el video viral que vi ayer es auténtico.", k: 0, e: "¡Muy dudoso! Hoy hay videos falsos hechos con inteligencia artificial. Un genio maligno moderno." },
  { t: "Que lo que veo en la pantalla es como se ve.", k: 0, e: "Filtros, ediciones, pantallas: más motivos para la duda metódica." },
  { t: "Que, si me engañan, entonces yo soy algo.", k: 1, e: "Descartes: que me engañe cuanto quiera, nunca hará que yo no sea nada mientras pienso que soy algo." }
];
function jGenio(z) {
  clasificar(z, GENIO, [{ n: "Puedo dudarlo", e: "😈", c: "#ef6f8c" }, { n: "Indudable", e: "💡", c: "#ffd166" }],
    { id: "genio", titulo: "¿Puedo dudar de esto?", insignia: "genio", intro: "Haz el experimento de Descartes: imagina un genio maligno que te engaña en todo lo que puede. ¿Qué resiste la duda?" });
}

/* ---- 2. El camino de las Meditaciones (1641) ---- */
const MEDITACIONES = [
  { t: "Dudo de los sentidos, porque a veces me engañan.", d: "Meditación primera." },
  { t: "Dudo de si estoy despierto o soñando.", d: "El argumento del sueño." },
  { t: "Imagino un genio maligno que me engaña incluso en las matemáticas.", d: "La duda llega al extremo." },
  { t: "Descubro que, mientras pienso, existo: soy una cosa que piensa.", d: "Meditación segunda: el cogito." },
  { t: "Demuestro que Dios existe y no es engañador.", d: "Meditaciones tercera y quinta." },
  { t: "Recupero la confianza en el mundo exterior y distingo mente y cuerpo.", d: "Meditación sexta." }
];
function jMeditaciones(z) {
  ordenar(z, MEDITACIONES, { id: "meditaciones", insignia: "reglas", intro: "Descartes derriba todo y lo reconstruye en seis meditaciones. Ordena los pasos de su camino, del primero al último.", cierre: "Sin Dios, Descartes no podría salir de su mente para volver al mundo. Por eso muchos críticos dicen que el cogito es firme… pero el puente hacia el mundo es frágil." });
}

/* ---- 3. La apuesta de Pascal y el cálculo de probabilidades ---- */
const APUESTA = [
  { p: "Lanzas una moneda normal. ¿Cuál es la probabilidad de que salga cara?", o: ["1/2", "1/3", "1", "0"], r: 0, e: "Dos resultados igual de probables: 1 de 2. Pascal y Fermat fundaron este cálculo en 1654." },
  { p: "Lanzas un dado normal. ¿Probabilidad de sacar un 6?", o: ["1/6", "1/2", "6", "1/3"], r: 0, e: "Seis caras, una favorable." },
  { p: "Un juego: pagas 1 punto; si sale cara ganas 10 y si sale sello nada. ¿Conviene jugar?", o: ["Sí: en promedio ganas 5 por cada punto pagado", "No: siempre pierdes", "Da igual", "Solo si llueve"], r: 0, e: "Valor esperado: ½·10 = 5, mayor que el 1 que pagas." },
  { p: "En la apuesta de Pascal, ¿qué gana quien cree, si Dios existe?", o: ["Una felicidad infinita: lo gana todo", "Nada", "Un poco de dinero", "Un premio en la tierra"], r: 0, e: "«Si ganáis, lo ganáis todo»." },
  { p: "Y si Dios no existe, ¿qué pierde quien creyó, según Pascal?", o: ["Poco: algunos placeres finitos", "Todo", "Una fortuna infinita", "Su alma"], r: 0, e: "Una pérdida finita frente a una ganancia infinita posible." },
  { p: "¿Qué hace especial a la apuesta frente a un juego de dados?", o: ["Que una de las ganancias posibles es infinita", "Que no hay probabilidades", "Que es obligatoria", "Que es un juego de cartas"], r: 0, e: "Por eso, dice Pascal, conviene apostar aunque la probabilidad sea pequeña." },
  { p: "Una objeción clásica a la apuesta es…", o: ["Que con el mismo argumento se podría apostar por muchos dioses distintos", "Que las monedas no existen", "Que Pascal no sabía matemáticas", "Ninguna"], r: 0, e: "Es la objeción de los «muchos dioses»." },
  { p: "Otra objeción: ¿se puede creer algo solo porque conviene?", o: ["Es dudoso: la fe no parece algo que se decida como una apuesta", "Sí, siempre", "Solo los lunes", "Pascal no habla de eso"], r: 0, e: "Pascal responde que se puede empezar actuando «como si» se creyera; los críticos no quedan convencidos." },
  { p: "¿Qué disciplina actual usa la lógica de la apuesta (probabilidad × valor)?", o: ["La teoría de la decisión, usada en economía y seguros", "La poesía", "La gramática", "La historia del arte"], r: 0, e: "Decidir con incertidumbre: también lo hacen los algoritmos de IA." },
  { p: "Para Pascal, además de la razón que calcula, conocemos por…", o: ["El corazón", "Los sueños", "La suerte", "El dinero"], r: 0, e: "«El corazón tiene sus razones que la razón no conoce»." }
];
function jApuesta(z) {
  quiz(z, APUESTA, { titulo: "La apuesta", item: "apuesta", n: 8, alTerminar: (ac, t) => { const pct = Math.round(ac / t * 100); if (pct >= 80) darInsignia("apuesta"); return resultadoJuego("apuesta", pct, `<p class="muted">Pascal, Pensamientos B 233 / L 418: «Pesons le gain et la perte en prenant croix que Dieu est».</p>`); } });
}

/* ---- 4. ¿Alegría o tristeza? (Spinoza, Ética III) ---- */
const AFECTOS = [
  { t: "Por fin entiendes un problema de matemáticas que te costaba.", k: 0, e: "Tu potencia de pensar aumenta: alegría (laetitia)." },
  { t: "Te sientes incapaz de levantarte de la cama para hacer algo que te gusta.", k: 1, e: "Tu potencia de actuar disminuye: tristeza (tristitia)." },
  { t: "Terminas de entrenar y sientes que tu cuerpo puede más.", k: 0, e: "Más potencia corporal: alegría." },
  { t: "Te comparas en redes con otros y te sientes menos.", k: 1, e: "La envidia, para Spinoza, es tristeza por el bien ajeno." },
  { t: "Un amigo te explica algo y lo entiendes mejor que antes.", k: 0, e: "Y además sientes amor: alegría acompañada de la idea de su causa (tu amigo)." },
  { t: "Tienes miedo de lo que pueda pasar mañana en el examen.", k: 1, e: "Para Spinoza, el miedo es una tristeza inconstante, nacida de una cosa dudosa." },
  { t: "Ayudas a alguien y ves que le va mejor.", k: 0, e: "Spinoza: nada es más útil al ser humano que otro ser humano guiado por la razón." },
  { t: "Te burlan y no puedes dejar de pensar en eso.", k: 1, e: "Tristeza con la idea de su causa: puede volverse odio. Entender sus causas ayuda a soltarla." },
  { t: "Comprendes POR QUÉ estabas tan enojado ayer.", k: 0, e: "¡Entender una pasión ya la transforma! Es el camino de la libertad en Spinoza." },
  { t: "Haces algo solo por presión del grupo, contra lo que piensas.", k: 1, e: "Servidumbre: estar arrastrado por causas externas que no entiendes." }
];
function jAfectos(z) {
  clasificar(z, AFECTOS, [{ n: "Alegría (sube mi potencia)", e: "⬆️", c: "#7bdcb5" }, { n: "Tristeza (baja mi potencia)", e: "⬇️", c: "#7cb8ff" }],
    { id: "afectos", titulo: "Alegría o tristeza", insignia: "afectos", intro: "Para Spinoza, la alegría es el aumento de nuestra potencia de actuar y la tristeza, su disminución. Clasifica cada situación como lo haría un «geómetra de las emociones». (Es para pensar: no juzga a nadie.)" });
}

/* ---- 5. Binario de Leibniz ---- */
const BINARIO = [
  { p: "En binario, ¿cómo se escribe el número 2?", o: ["10", "2", "11", "01"], r: 0, e: "1·2 + 0·1 = 2." },
  { p: "¿Cuánto vale el binario 11?", o: ["3", "11", "2", "1"], r: 0, e: "1·2 + 1·1 = 3." },
  { p: "¿Cómo se escribe 4 en binario?", o: ["100", "4", "11", "1000"], r: 0, e: "1·4 + 0·2 + 0·1." },
  { p: "¿Cuánto vale 101?", o: ["5", "101", "3", "6"], r: 0, e: "4 + 0 + 1 = 5." },
  { p: "¿Cuánto vale 111?", o: ["7", "3", "111", "8"], r: 0, e: "4 + 2 + 1 = 7." },
  { p: "¿Cómo se escribe 8 en binario?", o: ["1000", "111", "100", "10000"], r: 0, e: "Cada lugar vale el doble del anterior: 8, 4, 2, 1." },
  { p: "¿Cuánto es 1 + 1 en binario?", o: ["10", "2", "11", "0"], r: 0, e: "«Uno cero»: dos." },
  { p: "¿Cuánto vale 1010?", o: ["10", "1010", "5", "12"], r: 0, e: "8 + 0 + 2 + 0 = 10." },
  { p: "¿Qué veía Leibniz en el 1 y el 0?", o: ["Una imagen de la creación: todo a partir del uno y la nada", "Un juego de dados", "Un error", "Nada especial"], r: 0, e: "Por eso le fascinaba el binario." },
  { p: "¿Por qué los computadores usan binario?", o: ["Porque dos estados (encendido/apagado) son fáciles de representar con electricidad", "Por tradición china", "Porque Leibniz lo ordenó", "Porque es más bonito"], r: 0, e: "Cada bit es un 0 o un 1." }
];
function jBinario(z) {
  quiz(z, BINARIO, { titulo: "Binario de Leibniz", item: "binario", n: 8, alTerminar: (ac, t) => { const pct = Math.round(ac / t * 100); if (pct >= 80) darInsignia("binario"); return resultadoJuego("binario", pct, `<p class="muted">Leibniz, Explicación de la aritmética binaria (1703). ¡Calculemus!</p>`); } });
}

/* ---- 6. Plano cartesiano ---- */
const PLANO = [
  { p: "En el punto (3, 2), ¿qué indica el 3?", o: ["La coordenada x (horizontal)", "La coordenada y (vertical)", "La distancia al origen", "El cuadrante"], r: 0, e: "Primero x, luego y." },
  { p: "¿Cómo se llama el punto (0, 0)?", o: ["El origen", "El centro de gravedad", "El vértice", "El infinito"], r: 0, e: "Como el cogito: el punto firme desde el que se mide todo." },
  { p: "¿En qué cuadrante está el punto (−2, 5)?", o: ["Segundo", "Primero", "Tercero", "Cuarto"], r: 0, e: "x negativa, y positiva." },
  { p: "En el «plano de la razón» de esta app, x es la longitud. Si Ámsterdam está a 5° E y París a 2° E, ¿cuál está más al este?", o: ["Ámsterdam", "París", "Están igual", "No se puede saber"], r: 0, e: "Mayor longitud este, más a la derecha en el plano." },
  { p: "¿Qué unió Descartes en La geometría (1637)?", o: ["El álgebra y la geometría", "La física y la química", "La música y el arte", "La filosofía y la religión"], r: 0, e: "Una curva se describe con una ecuación." },
  { p: "La ecuación y = x describe…", o: ["Una recta que pasa por el origen", "Un círculo", "Una parábola", "Un punto"], r: 0, e: "Todos los puntos con x igual a y." },
  { p: "¿Qué tiene que ver el método cartesiano con el plano cartesiano?", o: ["Ambos dividen lo complejo en elementos simples y medibles", "Nada", "Ambos los inventó Spinoza", "Son lo mismo"], r: 0, e: "Análisis: reducir un punto a dos números, un problema a sus partes." },
  { p: "Según una anécdota famosa (no comprobada), ¿qué inspiró a Descartes el plano cartesiano?", o: ["Una mosca en el techo de su cuarto", "Una manzana", "Un barco", "Un sueño con números"], r: 0, e: "Se cuenta que, acostado, quiso describir la posición de una mosca con dos distancias. Es una leyenda: tómala con duda metódica 🪰" }
];
function jPlano(z) {
  quiz(z, PLANO, { titulo: "Plano cartesiano", item: "plano", n: 8, alTerminar: (ac, t) => { const pct = Math.round(ac / t * 100); if (pct >= 80) darInsignia("plano"); return resultadoJuego("plano", pct, `<p class="muted">Descartes, La geometría (apéndice del Discurso del método, 1637).</p>`); } });
}

/* ---- 7. La cocina de Sor Juana ---- */
const COCINA = [
  { p: "¿Qué observó Sor Juana del huevo en la cocina?", o: ["Que se une y se fríe en la manteca, pero se despedaza en el almíbar", "Que no se puede cocinar", "Que es redondo", "Nada"], r: 0, e: "Respuesta a sor Filotea: ciencia en lo cotidiano." },
  { p: "Completa: «Si Aristóteles hubiera guisado…»", o: ["…mucho más hubiera escrito", "…se habría quemado", "…no habría filosofado", "…sería chef"], r: 0, e: "Una de sus frases más célebres." },
  { p: "¿Qué hacía Sor Juana de niña cuando no aprendía algo a tiempo?", o: ["Se volvía a cortar el pelo", "Dejaba de comer", "Lloraba", "Se rendía"], r: 0, e: "No le parecía bien una cabeza adornada y vacía de noticias." },
  { p: "¿Qué estudiaba Sor Juana cuando le prohibieron leer libros?", o: ["Todo lo que veía: un trompo, la cocina, una habitación", "Nada", "Solo la Biblia", "Música"], r: 0, e: "Cuenta que, sin libros, estudiaba en todas las cosas que Dios crió: hasta en un trompo o en la cocina." },
  { p: "¿Qué defiende la Respuesta a sor Filotea?", o: ["El derecho de las mujeres a estudiar y a pensar", "Que las mujeres no estudien", "La conquista", "El racionalismo de Descartes"], r: 0, e: "Con ejemplos de mujeres sabias de la Biblia y de la historia." },
  { p: "¿Qué tiene en común Sor Juana con Descartes?", o: ["Confían en la observación y el razonamiento propio", "Vivieron en la misma ciudad", "Fueron amigos", "Nada"], r: 0, e: "Aunque no hay pruebas de que lo leyera, comparte el espíritu de su siglo: pensar por cuenta propia." },
  { p: "¿Qué tiene en común con Sócrates la frase «estudiar para ignorar menos»?", o: ["La humildad intelectual: reconocer lo que no se sabe", "Que ambos eran monjes", "Que ambos eran ricos", "Nada"], r: 0, e: "«Solo sé que no sé nada»." },
  { p: "¿Quién era «sor Filotea»?", o: ["Un obispo que firmó con nombre falso de monja", "Su madre", "Una reina", "Una alumna"], r: 0, e: "El obispo de Puebla, Manuel Fernández de Santa Cruz." }
];
function jCocina(z) {
  quiz(z, COCINA, { titulo: "La cocina de Sor Juana", item: "cocina", n: 8, alTerminar: (ac, t) => { const pct = Math.round(ac / t * 100); if (pct >= 80) darInsignia("sorjuana"); return resultadoJuego("cocina", pct, `<p class="muted">Sor Juana Inés de la Cruz, Respuesta a sor Filotea (1691).</p>`); } });
}

const JUEGOS_APP = [
  { id: "genio", e: "😈", n: "¿Puedo dudar de esto?", d: "Pon todo a prueba contra el genio maligno.", fn: jGenio },
  { id: "meditaciones", e: "🧭", n: "El camino de las Meditaciones", d: "Ordena cómo Descartes derriba y reconstruye todo.", fn: jMeditaciones },
  { id: "apuesta", e: "🎲", n: "La apuesta", d: "Probabilidades con Pascal.", fn: jApuesta },
  { id: "afectos", e: "🌊", n: "Alegría o tristeza", d: "Las emociones según Spinoza.", fn: jAfectos },
  { id: "binario", e: "🧮", n: "Binario de Leibniz", d: "Cuenta solo con 0 y 1.", fn: jBinario },
  { id: "plano", e: "📍", n: "Plano cartesiano", d: "Coordenadas, curvas y filosofía.", fn: jPlano },
  { id: "cocina", e: "🍳", n: "La cocina de Sor Juana", d: "Ciencia y filosofía en lo cotidiano.", fn: jCocina }
];
