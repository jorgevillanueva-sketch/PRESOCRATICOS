/* ==========================================================================
   LUCES · Juegos exclusivos (el motor añade: Salón, ¿Quién lo dijo?,
   Vocabulario, Línea del tiempo y Examen final).
   clasificar(), ordenar() y quiz() vienen del motor común.
   ========================================================================== */

/* ---- 1. ¿Qué poder es? (Montesquieu y la Constitución de 1991) ---- */
const PODERES = [
  { t: "Aprobar una ley que regula el uso de cámaras de tránsito.", k: 0, e: "Hacer las leyes es función del Congreso (art. 150)." },
  { t: "Sancionar una ley u objetarla antes de que entre en vigor.", k: 1, e: "El presidente sanciona u objeta los proyectos de ley (arts. 165-166)." },
  { t: "Declarar que una ley es contraria a la Constitución.", k: 2, e: "La Corte Constitucional (art. 241)." },
  { t: "Dirigir las relaciones internacionales del país.", k: 1, e: "Presidente de la República (art. 189)." },
  { t: "Citar a un ministro a debate y aprobar una moción de censura.", k: 0, e: "Control político del Congreso (art. 135)." },
  { t: "Resolver una acción de tutela que protege un derecho fundamental.", k: 2, e: "Los jueces de la República (art. 86)." },
  { t: "Ejecutar el plan de obras de un departamento.", k: 1, e: "El gobernador es jefe de la administración departamental (art. 303)." },
  { t: "Investigar y acusar ante los jueces a presuntos responsables de delitos.", k: 2, e: "La Fiscalía General forma parte de la rama judicial (arts. 116 y 250)." },
  { t: "Reformar la Constitución mediante un acto legislativo.", k: 0, e: "El Congreso, en dos periodos ordinarios (art. 375)." },
  { t: "Condenar o absolver a una persona acusada de un delito.", k: 2, e: "Juzgar es función judicial." }
];
function jPoderes(z) {
  clasificar(z, PODERES, [{ n: "Legislativo", e: "📜", c: "#ffcf6b" }, { n: "Ejecutivo", e: "🏛️", c: "#f4a6b8" }, { n: "Judicial", e: "⚖️", c: "#b9a7e8" }],
    { id: "poderes", titulo: "¿Qué poder es?", insignia: "poderes", intro: "Montesquieu: que el poder frene al poder. La Constitución colombiana separa tres ramas (art. 113). ¿A cuál corresponde cada función?" });
}

/* ---- 2. ¿Cita real o falsa? (verificar es un deber ilustrado) ---- */
const CITAS = [
  { p: "«No estoy de acuerdo con lo que dices, pero defenderé hasta la muerte tu derecho a decirlo» (Voltaire).", o: ["Falsa: la escribió Evelyn Beatrice Hall en 1906, resumiendo a Voltaire", "Real: está en el Tratado sobre la tolerancia"], r: 0, e: "Una de las citas falsas más famosas del mundo." },
  { p: "«El hombre ha nacido libre, y en todas partes está encadenado» (Rousseau).", o: ["Real: Contrato social I 1", "Falsa: es de Marx"], r: 0, e: "La cotejamos en la estación del contrato social." },
  { p: "«Que coman pasteles» (María Antonieta).", o: ["Falsa: una anécdota parecida ya aparece en las Confesiones de Rousseau sobre «una gran princesa», cuando María Antonieta era una niña en Austria", "Real: lo dijo en 1789"], r: 0, e: "No hay prueba de que ella lo dijera." },
  { p: "«Hay que cultivar nuestro jardín» (Voltaire).", o: ["Real: es la última línea de Cándido", "Falsa: es un refrán popular"], r: 0, e: "Cándido, 1759." },
  { p: "«El Estado soy yo» (Luis XIV).", o: ["Atribuida sin prueba: no aparece en documentos de la época", "Real: la dijo ante el Parlamento y quedó en las actas"], r: 0, e: "Resume bien el absolutismo, pero no está documentada." },
  { p: "«La mujer nace libre y permanece igual al hombre en derechos» (Olympe de Gouges).", o: ["Real: art. 1 de su Declaración (1791)", "Falsa: es del siglo XX"], r: 0, e: "La cotejamos en su estación." },
  { p: "«¡Atrévete a saber!» (Sapere aude) como lema de la Ilustración.", o: ["Real: Kant lo propone en ¿Qué es la Ilustración? (1784), tomándolo del poeta latino Horacio", "Falsa: es un eslogan publicitario"], r: 0, e: "Lo verás en la próxima app: SAPERE AUDE." },
  { p: "«España no necesita sabios» (general Morillo, al fusilar a Caldas).", o: ["Atribuida por la tradición: no hay documento que la pruebe", "Real: está en la sentencia de Caldas"], r: 0, e: "Que una frase sea famosa no la hace auténtica." },
  { p: "«No esperamos nuestra cena de la benevolencia del carnicero…» (Adam Smith).", o: ["Real: La riqueza de las naciones I 2", "Falsa: es de un economista del siglo XX"], r: 0, e: "La cotejamos en marxists.org." },
  { p: "«Y sin embargo, se mueve» (Galileo, ante la Inquisición en 1633).", o: ["Leyenda: aparece impresa por primera vez más de un siglo después, en 1757", "Real: consta en las actas del juicio"], r: 0, e: "Otra frase atribuida, y muy repetida." }
];
function jCitas(z) {
  quiz(z, CITAS, { titulo: "¿Cita real o falsa?", item: "citas", n: 8, alTerminar: (ac, t) => { const pct = Math.round(ac / t * 100); if (pct >= 80) darInsignia("citas"); return resultadoJuego("citas", pct, `<p class="muted">Un ilustrado no repite: verifica. Antes de compartir una frase, busca la obra, el capítulo y el contexto.</p>`); } });
}

/* ---- 3. Juicio ilustrado (Beccaria aplicado) ---- */
const JUICIO = [
  { p: "Un juez propone torturar a un sospechoso para que confiese. ¿Qué diría Beccaria?", o: ["Que no: castiga antes de probar y hace confesar a inocentes débiles", "Que sí, si el delito es grave", "Que depende del juez", "Que es un buen método"], r: 0, e: "De los delitos y las penas, «De la tortura». Hoy, art. 12 de la Constitución." },
  { p: "Un pueblo castiga el robo de una gallina con la misma pena que un homicidio. ¿Qué principio se viola?", o: ["La proporcionalidad", "La tolerancia", "La división del trabajo", "Ninguno"], r: 0, e: "La pena debe corresponder al daño causado." },
  { p: "Un gobernante castiga una conducta que ninguna ley prohibía cuando se cometió. ¿Qué principio se viola?", o: ["La legalidad: no hay delito ni pena sin ley previa", "La voluntad general", "La división de poderes", "El progreso"], r: 0, e: "En Colombia, art. 29 de la Constitución." },
  { p: "¿Qué disuade más, según Beccaria?", o: ["Una pena moderada pero segura", "Una pena cruel que casi nunca se aplica", "Ninguna pena", "La suerte"], r: 0, e: "«…non è la crudeltà delle pene, ma l'infallibilità di esse»." },
  { p: "Las leyes están escritas en latín y el pueblo no las entiende. ¿Qué critica Beccaria?", o: ["Que las leyes deben ser claras y conocidas por todos", "Que el latín es feo", "Nada", "Que hay que traducirlas al francés"], r: 0, e: "Leyes oscuras dejan al ciudadano en manos del intérprete." },
  { p: "¿Qué es mejor según Beccaria: prevenir los delitos o castigarlos?", o: ["Prevenirlos, con buenas leyes y educación", "Castigarlos siempre más duro", "Da igual", "Ninguna de las dos"], r: 0, e: "Uno de sus últimos capítulos." },
  { p: "Una persona es sancionada sin que nadie le avise y sin poder defenderse. ¿Qué derecho moderno, heredero de estas ideas, se viola?", o: ["El debido proceso", "El derecho al voto", "La libertad de culto", "El derecho a la propiedad"], r: 0, e: "Art. 29: toda persona tiene derecho a defenderse. Vale también para sanciones administrativas." },
  { p: "¿Qué país hispanoamericano abolió la pena de muerte en 1910?", o: ["Colombia", "México", "Argentina", "Perú"], r: 0, e: "Acto Legislativo n.º 3 de 1910. Hoy, art. 11." }
];
function jJuicio(z) {
  quiz(z, JUICIO, { titulo: "Juicio ilustrado", item: "juicio", n: 8, alTerminar: (ac, t) => { const pct = Math.round(ac / t * 100); if (pct >= 80) darInsignia("beccaria"); return resultadoJuego("juicio", pct, `<p class="muted">«La massima felicità divisa nel maggior numero» (Beccaria, 1764).</p>`); } });
}

/* ---- 4. Tertulia de las Luces: ¿quién lo diría? ---- */
const TERTULIA = [
  { t: "Defendí a un protestante ejecutado injustamente en Toulouse.", k: 0, e: "Voltaire y el caso Calas." },
  { t: "Que el poder frene al poder.", k: 1, e: "Montesquieu." },
  { t: "El primero que cercó un terreno y dijo «esto es mío» fundó la sociedad civil.", k: 2, e: "Rousseau, Discurso sobre la desigualdad." },
  { t: "En una fábrica de alfileres, diez obreros especializados hacen miles al día.", k: 3, e: "Smith, La riqueza de las naciones I 1." },
  { t: "Hay que cultivar nuestro jardín.", k: 0, e: "Voltaire, Cándido." },
  { t: "Las leyes dependen del clima, la religión y las costumbres de cada pueblo.", k: 1, e: "Montesquieu, Del espíritu de las leyes." },
  { t: "El niño no es un adulto pequeño: cada edad tiene su forma de pensar.", k: 2, e: "Rousseau, Emilio." },
  { t: "Llevamos dentro un «espectador imparcial» que juzga nuestras acciones.", k: 3, e: "Smith, La teoría de los sentimientos morales." },
  { t: "Dos viajeros persas se burlan de las costumbres francesas.", k: 1, e: "Montesquieu, Cartas persas." },
  { t: "La voluntad general busca el bien común.", k: 2, e: "Rousseau, Contrato social." },
  { t: "Me burlé del optimismo de Leibniz en una novela.", k: 0, e: "Voltaire, Cándido." },
  { t: "Los monopolios y los comerciantes que conspiran perjudican al público.", k: 3, e: "Smith tampoco era amigo del «todo vale»." }
];
function jTertulia(z) {
  clasificar(z, TERTULIA, [{ n: "Voltaire", e: "🪶", c: "#ffcf6b" }, { n: "Montesquieu", e: "⚖️", c: "#f4a6b8" }, { n: "Rousseau", e: "🌲", c: "#9fd8c4" }, { n: "Adam Smith", e: "🥖", c: "#b9a7e8" }],
    { id: "tertulia", titulo: "Tertulia de las Luces", insignia: "salon", cols: 2, intro: "Cuatro invitados en el salón. ¿Quién dijo o hizo cada cosa?" });
}

/* ---- 5. ¿1789 o 1791? (las dos declaraciones) ---- */
const DECLARACIONES = [
  { t: "Los hombres nacen y permanecen libres e iguales en derechos.", k: 0, e: "Declaración de 1789, art. 1." },
  { t: "La mujer nace libre y permanece igual al hombre en derechos.", k: 1, e: "Gouges, 1791, art. 1." },
  { t: "La mujer tiene derecho a subir al cadalso; debe tener también el de subir a la tribuna.", k: 1, e: "Gouges, 1791, art. 10." },
  { t: "Mujer, despierta: reconoce tus derechos.", k: 1, e: "Gouges, 1791, epílogo." },
  { t: "La ley es la expresión de la voluntad general.", k: 0, e: "Declaración de 1789, art. 6 (¡se nota Rousseau!)." },
  { t: "Nadie debe ser molestado por sus opiniones, incluso religiosas, mientras no altere el orden público.", k: 0, e: "Declaración de 1789, art. 10 (resumen)." },
  { t: "La libre comunicación de los pensamientos y opiniones es uno de los derechos más preciosos.", k: 0, e: "Declaración de 1789, art. 11 (resumen). Gouges lo reescribe para incluir a las madres." },
  { t: "Todas las ciudadanas y todos los ciudadanos deben participar en la formación de la ley.", k: 1, e: "Gouges, 1791, art. 6 (resumen): incluye expresamente a las mujeres." },
  { t: "La propiedad es un derecho inviolable y sagrado.", k: 0, e: "Declaración de 1789, art. 17 (resumen)." },
  { t: "El fin de toda asociación política es conservar los derechos naturales de la mujer y del hombre.", k: 1, e: "Gouges, 1791, art. 2 (resumen): añade a la mujer." }
];
function jDeclaraciones(z) {
  clasificar(z, DECLARACIONES, [{ n: "1789: Derechos del Hombre", e: "📜", c: "#ffcf6b" }, { n: "1791: Derechos de la Mujer", e: "✊", c: "#b9a7e8" }],
    { id: "declaraciones", titulo: "¿1789 o 1791?", insignia: "declaraciones", intro: "Olympe de Gouges reescribió la Declaración de 1789 para incluir a las mujeres. ¿De cuál viene cada frase? (Algunas son resúmenes.)" });
}

/* ---- 6. La era de las revoluciones (de las ideas a los hechos) ---- */
const REVOLUCION = [
  { t: "Montesquieu publica Del espíritu de las leyes.", d: "1748." },
  { t: "Sale el primer tomo de la Enciclopedia.", d: "1751." },
  { t: "Rousseau publica El contrato social.", d: "1762." },
  { t: "Beccaria publica De los delitos y las penas.", d: "1764." },
  { t: "Independencia de Estados Unidos; Smith publica La riqueza de las naciones.", d: "1776." },
  { t: "Declaración de los Derechos del Hombre y del Ciudadano.", d: "Agosto de 1789." },
  { t: "Nariño imprime los Derechos del Hombre en Santafé.", d: "Finales de 1793 o comienzos de 1794." },
  { t: "Grito de independencia en Santafé.", d: "20 de julio de 1810." }
];
function jRevolucion(z) {
  ordenar(z, REVOLUCION, { id: "revolucion", insignia: "revolucion", intro: "Las ideas de las Luces se convirtieron en revoluciones. Ordena, del más antiguo al más reciente.", cierre: "Primero los libros, luego las declaraciones, después las independencias. Las ideas también cruzan el océano." });
}

/* ---- 7. Expedición Botánica ---- */
const BOTANICA = [
  { p: "¿En qué año llegó José Celestino Mutis a Santafé?", o: ["1761", "1810", "1700", "1783"], r: 0, e: "Como médico del virrey. En 1783 empezó a dirigir la Expedición." },
  { p: "¿Qué enseñó Mutis en el Colegio del Rosario que le trajo problemas con la Inquisición?", o: ["El sistema de Copérnico y la física de Newton", "El latín", "La teología", "La música"], r: 0, e: "La Tierra gira alrededor del Sol." },
  { p: "¿Qué planta estudió Mutis por su uso contra la malaria?", o: ["La quina", "El cacao", "El tabaco", "La coca"], r: 0, e: "De su corteza se obtiene la quinina." },
  { p: "¿Dónde se conservan hoy las láminas de la Expedición?", o: ["En el Real Jardín Botánico de Madrid", "En el Museo Nacional de Colombia", "En el Louvre", "Se perdieron todas"], r: 0, e: "Fueron llevadas a España tras la reconquista." },
  { p: "¿Qué sabio alemán visitó a Mutis en Santafé en 1801?", o: ["Alexander von Humboldt", "Immanuel Kant", "Goethe", "Karl Marx"], r: 0, e: "Viajaba con el botánico francés Aimé Bonpland." },
  { p: "¿Cómo midió Caldas la altura de las montañas?", o: ["Por la temperatura a la que hierve el agua", "Con una cuerda larga", "Por el color del cielo", "Contando pasos"], r: 0, e: "A más altura, menor presión y menor punto de ebullición." },
  { p: "¿Qué observatorio impulsó Mutis, terminado en 1803?", o: ["El Observatorio Astronómico de Santafé", "El de Greenwich", "El de París", "El de Popayán"], r: 0, e: "Caldas fue su director." },
  { p: "¿Qué estudió Caldas sobre las plantas?", o: ["Su distribución según la altura (los pisos térmicos)", "Su sabor", "Solo las flores", "Su precio"], r: 0, e: "Por eso medía alturas." },
  { p: "¿Qué periódico científico publicó Caldas?", o: ["El Semanario del Nuevo Reino de Granada", "El Tiempo", "La Gaceta de París", "El Espectador"], r: 0, e: "1808-1810." },
  { p: "¿Qué ocurrió con Caldas en 1816?", o: ["Fue fusilado en Bogotá durante la reconquista", "Fue nombrado virrey", "Se fue a Europa", "Fundó la Universidad Nacional"], r: 0, e: "La Universidad Distrital lleva su nombre." }
];
function jBotanica(z) {
  quiz(z, BOTANICA, { titulo: "Expedición Botánica", item: "botanica", n: 8, alTerminar: (ac, t) => { const pct = Math.round(ac / t * 100); if (pct >= 80) darInsignia("botanica"); return resultadoJuego("botanica", pct, `<p class="muted">La Ilustración también se hizo aquí: midiendo, dibujando y clasificando nuestra naturaleza.</p>`); } });
}

const JUEGOS_APP = [
  { id: "poderes", e: "🏛️", n: "¿Qué poder es?", d: "Montesquieu y la Constitución de 1991.", fn: jPoderes },
  { id: "citas", e: "🕵️", n: "¿Cita real o falsa?", d: "Caza las frases atribuidas.", fn: jCitas },
  { id: "juicio", e: "⛓️", n: "Juicio ilustrado", d: "Juzga como Beccaria.", fn: jJuicio },
  { id: "tertulia", e: "🫖", n: "Tertulia de las Luces", d: "Voltaire, Montesquieu, Rousseau y Smith.", fn: jTertulia },
  { id: "declaraciones", e: "📜", n: "¿1789 o 1791?", d: "Derechos del Hombre o de la Mujer.", fn: jDeclaraciones },
  { id: "revolucion", e: "🗓️", n: "La era de las revoluciones", d: "De los libros a las independencias.", fn: jRevolucion },
  { id: "botanica", e: "🌿", n: "Expedición Botánica", d: "Mutis, Caldas y la ciencia en casa.", fn: jBotanica }
];
