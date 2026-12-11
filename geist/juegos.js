/* ==========================================================================
   GEIST · Juegos exclusivos (el motor añade: Tribunal de la razón,
   ¿Quién lo dijo?, Vocabulario, Línea del tiempo y Examen final).
   clasificar(), ordenar() y quiz() vienen del motor común.
   ========================================================================== */

/* ---- 1. Del capullo al fruto (ordenar la odisea de la conciencia) ---- */
const ODISEA = [
  { t: "Certeza sensible: «esto, aquí, ahora».", d: "La forma más simple de saber, que parece la más rica y resulta la más pobre." },
  { t: "Percepción: cosas con propiedades.", d: "La sal es blanca, salada, cúbica… ¿cómo es una y muchas a la vez?" },
  { t: "Entendimiento: fuerzas y leyes detrás de lo que aparece.", d: "La ciencia busca lo que está detrás del fenómeno." },
  { t: "Autoconciencia: el deseo y la lucha por el reconocimiento.", d: "Aquí aparecen el amo y el esclavo." },
  { t: "Razón: la conciencia busca encontrarse en el mundo.", d: "Observa, actúa, legisla." },
  { t: "Espíritu: la vida ética de los pueblos y la historia.", d: "De la polis griega a la Revolución francesa." },
  { t: "Religión: lo absoluto en representaciones.", d: "Imágenes, relatos, culto." },
  { t: "Saber absoluto: el espíritu se comprende a sí mismo.", d: "El final del viaje… que recoge todo el camino." }
];
function jOdisea(z) {
  ordenar(z, ODISEA, { id: "odisea", insignia: "aufhebung", intro: "La Fenomenología del espíritu (1807) es un viaje por etapas. Ordénalas de la más simple a la más completa.", cierre: "Cada etapa supera a la anterior conservándola: eso es la Aufhebung. «Das Wahre ist das Ganze»: lo verdadero es el todo." });
}

/* ---- 2. Amo y esclavo (quiz) ---- */
const AMO = [
  { p: "¿Qué quiere cada autoconciencia cuando se encuentra con otra?", o: ["Ser reconocida como libre", "Hacerse invisible", "Comer", "Huir"], r: 0, e: "La lucha por el reconocimiento." },
  { p: "¿Quién se convierte en amo en la lucha?", o: ["Quien arriesga la vida", "El más alto", "El más rico", "El más joven"], r: 0, e: "Prefiere la libertad a la vida." },
  { p: "¿Quién se convierte en esclavo (siervo)?", o: ["Quien prefiere conservar la vida y someterse", "Quien gana", "Quien no lucha nunca", "Quien es extranjero"], r: 0, e: "Teme a la muerte, «el señor absoluto»." },
  { p: "¿Por qué el reconocimiento que recibe el amo es pobre?", o: ["Viene de alguien a quien él no reconoce como igual", "Porque es falso", "Porque llega tarde", "No es pobre"], r: 0, e: "Un reconocimiento unilateral." },
  { p: "¿De quién depende el amo para vivir?", o: ["Del trabajo del esclavo", "De nadie", "Del rey", "De la suerte"], r: 0, e: "El amo se vuelve dependiente." },
  { p: "¿Qué le da el trabajo al esclavo?", o: ["La experiencia de su propia capacidad: el trabajo forma", "Solo cansancio", "Riqueza", "Nada"], r: 0, e: "Al transformar el mundo se descubre a sí mismo." },
  { p: "¿Cuál es la salida que propone Hegel?", o: ["El reconocimiento mutuo entre iguales", "Que el esclavo se vuelva amo", "Que no haya relaciones", "La guerra eterna"], r: 0, e: "Nadie es libre solo." },
  { p: "¿Qué pensador anticolonial martiniqués releyó esta dialéctica?", o: ["Frantz Fanon", "Napoleón", "Fichte", "Humboldt"], r: 0, e: "En Piel negra, máscaras blancas (1952)." },
  { p: "¿Qué filósofa feminista usó la idea del reconocimiento?", o: ["Simone de Beauvoir", "Madame de Staël", "Caroline Schlegel", "Hipatia"], r: 0, e: "En El segundo sexo (1949)." },
  { p: "¿Qué tomó Marx de este pasaje, sobre todo?", o: ["La importancia del trabajo en la formación humana", "La idea del rey", "La lechuza", "Nada"], r: 0, e: "Lo verás en la próxima app." }
];
function jAmo(z) {
  quiz(z, AMO, { titulo: "Amo y esclavo", item: "amo", n: 8, alTerminar: (ac, t) => { const pct = Math.round(ac / t * 100); if (pct >= 80) darInsignia("reconocimiento"); return resultadoJuego("amo", pct, `<p class="muted">Nadie es libre solo: la libertad plena exige reconocerse entre iguales.</p>`); } });
}

/* ---- 3. ¿Ilustrado o romántico? ---- */
const ROMA = [
  { t: "«¡Ten el valor de servirte de tu propio entendimiento!»", k: 0, e: "El lema de la Ilustración según Kant." },
  { t: "La razón debe aclarar todo con conceptos precisos.", k: 0, e: "Ideal ilustrado de claridad." },
  { t: "La naturaleza funciona como una gran máquina.", k: 0, e: "Imagen mecánica, heredera de Newton y Descartes." },
  { t: "Una enciclopedia ordena todo el saber humano.", k: 0, e: "El proyecto de Diderot y D'Alembert." },
  { t: "El progreso de las ciencias hará mejor a la humanidad.", k: 0, e: "Optimismo ilustrado (Condorcet)." },
  { t: "Buscamos lo infinito y solo encontramos cosas.", k: 1, e: "Novalis: la nostalgia de lo absoluto." },
  { t: "La naturaleza está viva y es espíritu visible.", k: 1, e: "Schelling." },
  { t: "La verdad completa solo cabe en fragmentos.", k: 1, e: "El fragmento romántico (Athenaeum)." },
  { t: "La noche, los sueños y el misterio revelan lo profundo.", k: 1, e: "Novalis, Himnos a la noche." },
  { t: "Cada pueblo tiene un espíritu propio en su lengua y su poesía.", k: 1, e: "Herder y los románticos: el Volksgeist." },
  { t: "El arte une lo que la razón separa.", k: 1, e: "Schiller y Schelling." },
  { t: "Las leyes deben ser iguales para todos los ciudadanos.", k: 0, e: "Universalismo ilustrado (Rousseau, Kant)." }
];
function jRoma(z) {
  clasificar(z, ROMA, [{ n: "Ilustrado", e: "💡", c: "#e8c170" }, { n: "Romántico", e: "🌙", c: "#f0a6a0" }],
    { id: "romantico", titulo: "¿Ilustrado o romántico?", insignia: "romantico", intro: "La Ilustración confía en la razón clara; el romanticismo añade sentimiento, misterio y anhelo de lo infinito. ¿De qué lado está cada frase? (Ojo: muchos pensadores tienen un pie en cada lado.)" });
}

/* ---- 4. La montaña de Humboldt (pisos térmicos de Colombia) ---- */
const PISOS = [
  { t: "Cartagena, a nivel del mar.", k: 0, e: "Clima cálido: más de 24 °C de media." },
  { t: "Cultivos de cacao y banano en Urabá.", k: 0, e: "Plantas de tierra caliente." },
  { t: "Manglares de la costa pacífica.", k: 0, e: "Al nivel del mar." },
  { t: "Medellín, la «ciudad de la eterna primavera» (≈1.500 m).", k: 1, e: "Piso templado." },
  { t: "Las fincas del Eje Cafetero, cultivo de café de montaña.", k: 1, e: "Entre unos 1.200 y 1.800 m, en su mayoría." },
  { t: "Popayán, la ciudad blanca (≈1.700 m).", k: 1, e: "Piso templado." },
  { t: "Bogotá, la antigua Santafé que visitó Humboldt (≈2.600 m).", k: 2, e: "Piso frío." },
  { t: "Cultivos de papa en Boyacá.", k: 2, e: "Tierra fría." },
  { t: "La palma de cera del Quindío, árbol nacional.", k: 2, e: "Crece en bosques andinos altos, en buena parte entre 2.000 y 3.000 m." },
  { t: "Frailejones, que capturan agua de la niebla.", k: 3, e: "Páramo: por encima de unos 3.000 m." },
  { t: "El páramo de Sumapaz, el más grande del mundo.", k: 3, e: "Fábrica de agua de Bogotá." },
  { t: "Lagunas de Chingaza, de donde sale agua para Bogotá.", k: 3, e: "Páramo." }
];
function jPisos(z) {
  clasificar(z, PISOS, [{ n: "Cálido (0-1.000 m)", e: "🌴", c: "#e3735e" }, { n: "Templado (1.000-2.000 m)", e: "☕", c: "#e8c170" }, { n: "Frío (2.000-3.000 m)", e: "🥔", c: "#8fc1a9" }, { n: "Páramo (más de 3.000 m)", e: "🌿", c: "#8fb3c9" }],
    { id: "pisos", titulo: "La montaña de Humboldt", insignia: "pisos", cols: 2, intro: "Humboldt dibujó cómo cambian las plantas según la altura en los Andes. Clasifica cada lugar o planta de Colombia en su piso térmico. (Las alturas son aproximadas.)" });
}

/* ---- 5. ¿Fichte, Schelling o Hegel? ---- */
const IDEALISTAS = [
  { t: "El Yo se pone a sí mismo y se encuentra con el No-Yo.", k: 0, e: "Fichte, Doctrina de la ciencia." },
  { t: "Qué filosofía elijas depende de qué persona eres.", k: 0, e: "Fichte, Primera introducción (1797)." },
  { t: "Una educación nueva para toda la nación.", k: 0, e: "Fichte, Discursos a la nación alemana." },
  { t: "Lo acusaron de ateísmo y tuvo que dejar Jena en 1799.", k: 0, e: "Fichte." },
  { t: "La naturaleza es espíritu visible.", k: 1, e: "Schelling, Ideas para una filosofía de la naturaleza." },
  { t: "El arte es el órgano de la filosofía.", k: 1, e: "Schelling, Sistema del idealismo trascendental (1800)." },
  { t: "Fue profesor en Jena a los 23 años y se casó con Caroline.", k: 1, e: "Schelling." },
  { t: "Lo verdadero es el todo.", k: 2, e: "Hegel, Fenomenología (1807)." },
  { t: "La historia universal es el progreso en la conciencia de la libertad.", k: 2, e: "Hegel, Lecciones sobre la filosofía de la historia." },
  { t: "La lechuza de Minerva vuela al atardecer.", k: 2, e: "Hegel, Filosofía del derecho (1820)." },
  { t: "Vio a Napoleón, «el alma del mundo», a caballo.", k: 2, e: "Hegel, carta de 1806." },
  { t: "Se burló de un Absoluto «en que todas las vacas son negras».", k: 2, e: "Hegel, contra Schelling." }
];
function jIdealistas(z) {
  clasificar(z, IDEALISTAS, [{ n: "Fichte", e: "🔥", c: "#e3735e" }, { n: "Schelling", e: "🌋", c: "#8fc1a9" }, { n: "Hegel", e: "🦉", c: "#e8c170" }],
    { id: "idealistas", titulo: "¿Fichte, Schelling o Hegel?", insignia: "idealistas", intro: "Los tres grandes del idealismo alemán. ¿De quién es cada idea o cada anécdota?" });
}

/* ---- 6. Mitos sobre Hegel (y otros) ---- */
const MITOS = [
  { p: "«Hegel resumió la dialéctica en tesis, antítesis y síntesis». ¿Verdadero o mito?", o: ["Mito: esa fórmula viene de Fichte y de un divulgador", "Verdadero: es su fórmula central", "Verdadero: la inventó en 1806", "Mito: la inventó Marx"], r: 0, e: "Hegel casi no la usa y critica el formalismo." },
  { p: "«Lo real es racional» significa que todo lo que existe está bien. ¿Verdadero o mito?", o: ["Mito: «wirklich» es lo efectivamente real, lo que cumple su concepto", "Verdadero, sin matices", "Verdadero: Hegel defendía todo", "No dijo nada parecido"], r: 0, e: "Por eso se dividieron derecha e izquierda hegelianas." },
  { p: "«Hegel dijo: solo uno me ha entendido, y tampoco ese me entendió». ¿Qué sabemos?", o: ["Es una anécdota sin fuente segura", "Está en la Fenomenología", "Lo dijo en su testamento", "Lo escribió Kant"], r: 0, e: "Desconfía de las frases célebres sin fuente." },
  { p: "«Hegel, Hölderlin y Schelling plantaron un árbol de la libertad». ¿Qué sabemos?", o: ["Es una leyenda muy repetida, no documentada", "Hay un acta oficial", "Lo cuenta Hegel en una carta", "Hay una foto"], r: 0, e: "Pero sí está probado que compartieron cuarto en Tubinga." },
  { p: "«Hegel pensaba que todos los pueblos participaban por igual en la historia». ¿Verdadero o falso?", o: ["Falso: excluyó a África y despreció a América; era eurocéntrico", "Verdadero", "No habló de otros pueblos", "Solo habló de Asia"], r: 0, e: "Hoy esto se critica abiertamente." },
  { p: "«La Fenomenología se terminó en plena guerra». ¿Verdadero o falso?", o: ["Verdadero: Hegel la acababa en Jena en octubre de 1806", "Falso: la escribió en París", "Falso: se escribió en 1831", "No hubo guerra"], r: 0, e: "La batalla de Jena fue el 14 de octubre de 1806." },
  { p: "«Hegel nunca enseñó en un colegio». ¿Verdadero o falso?", o: ["Falso: dirigió un colegio en Núremberg y dio clases a adolescentes", "Verdadero", "Falso: enseñó en Colombia", "No se sabe"], r: 0, e: "Entre 1808 y 1816." },
  { p: "«Los nazis interpretaron fielmente a Fichte». ¿Qué decir?", o: ["Manipularon parte de sus ideas; su nacionalismo sí tenía rasgos excluyentes que hay que criticar", "Lo entendieron perfectamente", "Nunca lo leyeron", "Fichte era nazi"], r: 0, e: "Ni absolver ni anacronismo: leer con espíritu crítico." },
  { p: "«Humboldt descubrió América del Sur». ¿Qué decir?", o: ["Exploró y describió para la ciencia europea un mundo ya habitado y estudiado (Mutis, Caldas…)", "Lo descubrió en 1801", "Llegó antes que Colón", "Nunca vino"], r: 0, e: "Bolívar lo llamó así, pero hoy matizamos esa idea." },
  { p: "«El romanticismo rechazaba toda razón». ¿Verdadero o falso?", o: ["Falso: los románticos querían ampliar la razón con sentimiento, arte e imaginación", "Verdadero", "Solo rechazaba las matemáticas", "No tenía ideas"], r: 0, e: "Novalis estudió ciencias de minas, Schlegel filosofía." }
];
function jMitos(z) {
  quiz(z, MITOS, { titulo: "Cazamitos", item: "mitos", n: 8, alTerminar: (ac, t) => { const pct = Math.round(ac / t * 100); if (pct >= 80) darInsignia("mitos"); return resultadoJuego("mitos", pct, `<p class="muted">Un buen filósofo verifica antes de repetir. Hegel también es víctima de frases que nunca dijo.</p>`); } });
}

/* ---- 7. ¿Familia, sociedad civil o Estado? ---- */
const ETICIDAD = [
  { t: "Una madre y su hijo se cuidan por amor.", k: 0, e: "Familia: unidad por el sentimiento." },
  { t: "Los hermanos reparten la herencia de sus padres.", k: 0, e: "Hegel trata el patrimonio familiar en la familia." },
  { t: "Una pareja decide casarse y formar un hogar.", k: 0, e: "El matrimonio inicia la familia." },
  { t: "Una tienda de barrio compite con un supermercado.", k: 1, e: "Sociedad civil: mercado y competencia." },
  { t: "Un sindicato o gremio defiende a sus trabajadores.", k: 1, e: "Hegel habla de las corporaciones dentro de la sociedad civil." },
  { t: "Un juez resuelve un pleito por un contrato.", k: 1, e: "Hegel sitúa la administración de justicia en la sociedad civil." },
  { t: "Crece la pobreza en los barrios aunque la ciudad se enriquece.", k: 1, e: "Hegel, § 245: la sociedad civil produce pobreza." },
  { t: "El Congreso aprueba una ley para todo el país.", k: 2, e: "El poder legislativo, parte del Estado." },
  { t: "La Constitución organiza los poderes públicos.", k: 2, e: "El Estado como totalidad ética." },
  { t: "Los ciudadanos se sienten parte de una comunidad política común.", k: 2, e: "El Estado como libertad realizada, según Hegel." }
];
function jEticidad(z) {
  clasificar(z, ETICIDAD, [{ n: "Familia", e: "🏡", c: "#f0a6a0" }, { n: "Sociedad civil", e: "🏪", c: "#8fb3c9" }, { n: "Estado", e: "🏛️", c: "#e8c170" }],
    { id: "eticidad", titulo: "Familia, sociedad o Estado", insignia: "eticidad", intro: "Para Hegel, la libertad se vive en tres momentos de la eticidad. ¿Dónde ubicarías cada situación? (Sigue la Filosofía del derecho de 1820.)" });
}

const JUEGOS_APP = [
  { id: "odisea", e: "🌷", n: "Del capullo al fruto", d: "La odisea de la conciencia.", fn: jOdisea },
  { id: "amo", e: "⛓️", n: "Amo y esclavo", d: "La lucha por el reconocimiento.", fn: jAmo },
  { id: "romantico", e: "🌙", n: "¿Ilustrado o romántico?", d: "Razón clara o anhelo infinito.", fn: jRoma },
  { id: "pisos", e: "🏔️", n: "La montaña de Humboldt", d: "Pisos térmicos de Colombia.", fn: jPisos },
  { id: "idealistas", e: "🎓", n: "¿Fichte, Schelling o Hegel?", d: "Los tres del Stift y Jena.", fn: jIdealistas },
  { id: "mitos", e: "🕵️", n: "Cazamitos", d: "Frases y leyendas sin fuente.", fn: jMitos },
  { id: "eticidad", e: "🏛️", n: "Familia, sociedad o Estado", d: "La eticidad de Hegel.", fn: jEticidad }
];
