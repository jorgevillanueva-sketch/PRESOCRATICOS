/* ==========================================================================
   SAPERE AUDE · Juegos exclusivos (el motor añade: Tribunal de la razón,
   ¿Quién lo dijo?, Vocabulario, Línea del tiempo y Examen final).
   clasificar(), ordenar() y quiz() vienen del motor común.
   ========================================================================== */

/* ---- 1. ¿A priori o a posteriori? (tipos de juicios) ---- */
const JUICIOS = [
  { t: "Todos los cuerpos son extensos.", k: 0, e: "Ejemplo del propio Kant: «extenso» ya está en el concepto de cuerpo. Analítico." },
  { t: "Un triángulo tiene tres ángulos.", k: 0, e: "Basta analizar el concepto: analítico." },
  { t: "Ningún soltero está casado.", k: 0, e: "Analítico: no aprendes nada nuevo." },
  { t: "Llueve en Bogotá esta tarde.", k: 1, e: "Lo sabes mirando: sintético a posteriori." },
  { t: "El agua del mar es salada.", k: 1, e: "Se sabe por experiencia." },
  { t: "Mi perro pesa 12 kilos.", k: 1, e: "Hay que pesarlo: a posteriori." },
  { t: "7 + 5 = 12.", k: 2, e: "El ejemplo de Kant: amplía el concepto de «7 + 5» y es necesario." },
  { t: "La línea recta es la más corta entre dos puntos.", k: 2, e: "Otro ejemplo de Kant (B 16): sintético a priori." },
  { t: "Todo lo que sucede tiene una causa.", k: 2, e: "Para Kant, condición de toda experiencia: sintético a priori." },
  { t: "Algunos cuerpos son pesados.", k: 1, e: "Kant: el peso no está en el concepto de cuerpo; se aprende por experiencia." }
];
function jPriori(z) {
  clasificar(z, JUICIOS, [{ n: "Analítico a priori", e: "🔍", c: "#f2b705" }, { n: "Sintético a posteriori", e: "👀", c: "#1f4fbf" }, { n: "Sintético a priori", e: "⚡", c: "#d9342b" }],
    { id: "priori", titulo: "¿A priori o a posteriori?", insignia: "priori", intro: "Analítico: el predicado ya está en el sujeto. Sintético: añade algo nuevo. A priori: no depende de la experiencia. ¿Dónde va cada juicio?" });
}

/* ---- 2. ¿Y si todos lo hicieran? (prueba de universalización) ---- */
const UNIVERSAL = [
  { p: "Máxima: «Cuando necesite dinero, pediré prestado prometiendo devolverlo, aunque sé que no lo haré». ¿Pasa la prueba?", o: ["No: si todos lo hicieran, nadie creería en promesas", "Sí, si necesito mucho el dinero", "Sí, si nadie se entera", "Depende del banco"], r: 0, e: "El ejemplo del propio Kant (AA IV 422)." },
  { p: "«Cuando no haya estudiado, copiaré en el examen». ¿Pasa la prueba?", o: ["No: si todos copiaran, el examen dejaría de medir algo y copiar perdería sentido", "Sí", "Solo en matemáticas", "Sí, si el profe no ve"], r: 0, e: "La máxima depende de que los demás no la sigan." },
  { p: "«Me colaré en la fila cuando tenga afán». ¿Pasa la prueba?", o: ["No: si todos lo hicieran, no habría fila en la cual colarse", "Sí", "Solo los lunes", "Sí, si es corta"], r: 0, e: "Hacerse una excepción." },
  { p: "«Ayudaré a quien lo necesite cuando pueda hacerlo». ¿Pasa la prueba?", o: ["Sí: puedo querer que todos la sigan", "No", "Solo si me pagan", "Depende de quién sea"], r: 0, e: "Un deber imperfecto de beneficencia." },
  { p: "«Nunca ayudaré a nadie, aunque pueda». ¿Qué dice Kant?", o: ["Podría pensarse universalizada, pero no puedo quererla, porque yo también necesitaré ayuda", "Es perfectamente moral", "Es obligatoria", "No dice nada"], r: 0, e: "El cuarto ejemplo de la Fundamentación." },
  { p: "«Dejaré que mis talentos se oxiden y viviré solo para divertirme». ¿Qué dice Kant?", o: ["Que un ser racional no puede querer eso como ley universal: debemos cultivar nuestras capacidades", "Que es lo mejor", "Que es obligatorio", "Nada"], r: 0, e: "El tercer ejemplo de la Fundamentación." },
  { p: "«No pagaré el pasaje del bus cuando el conductor no mire». ¿Pasa la prueba?", o: ["No: si nadie pagara, no habría buses", "Sí", "Solo si el bus va lleno", "Sí, si es caro"], r: 0, e: "La máxima vive de que los demás sí paguen." },
  { p: "«Diré la verdad aunque me cueste». ¿Pasa la prueba?", o: ["Sí: puede valer como ley para todos", "No", "Solo con amigos", "Nunca"], r: 0, e: "Para Kant, la veracidad es un deber estricto." },
  { p: "¿Qué tienen en común las máximas que fallan la prueba?", o: ["Que quien actúa se hace una excepción a una regla que necesita que los demás cumplan", "Que son ilegales", "Que son aburridas", "Nada"], r: 0, e: "La moral no admite excepciones para mí." },
  { p: "Una máxima pasa la prueba. ¿Ya basta para que la acción tenga valor moral?", o: ["Además hay que actuar por deber, no solo conforme al deber", "Sí, siempre", "No importa", "Solo si sale bien"], r: 0, e: "Recuerda la buena voluntad." }
];
function jUniversal(z) {
  quiz(z, UNIVERSAL, { titulo: "¿Y si todos lo hicieran?", item: "universal", n: 8, alTerminar: (ac, t) => { const pct = Math.round(ac / t * 100); if (pct >= 80) darInsignia("imperativo"); return resultadoJuego("universal", pct, `<p class="muted">«Handle nur nach derjenigen Maxime, durch die du zugleich wollen kannst, daß sie ein allgemeines Gesetz werde» (AA IV 421).</p>`); } });
}

/* ---- 3. ¿Medio o fin? (la fórmula de la humanidad) ---- */
const FINES = [
  { t: "Le pagas al tendero y le das las gracias al comprar el pan.", k: 1, e: "Lo usas como medio, pero respetas su libertad: también como fin." },
  { t: "Te haces amigo de alguien solo para que te pase las tareas.", k: 0, e: "Lo tratas solo como instrumento." },
  { t: "Creas un perfil falso para que alguien te cuente sus secretos.", k: 0, e: "Engaño: anula su consentimiento." },
  { t: "Le preguntas a tu compañero si quiere hacer el trabajo contigo y repartes las tareas.", k: 1, e: "Cuentas con su voluntad." },
  { t: "Una empresa paga a sus trabajadores menos de lo acordado y los amenaza si reclaman.", k: 0, e: "Los trata solo como medios de ganancia." },
  { t: "Un médico explica un tratamiento y pide el consentimiento del paciente.", k: 1, e: "El consentimiento informado respeta al paciente como fin." },
  { t: "Te burlas de alguien en redes para ganar seguidores.", k: 0, e: "Usas su humillación como medio para tu fama." },
  { t: "Le pides a un desconocido que te indique una calle y aceptas si te dice que no tiene tiempo.", k: 1, e: "Respetas su libertad de decir no." },
  { t: "Te dejas humillar a cambio de dinero o de aceptación.", k: 0, e: "La dignidad también incluye tu propia persona." },
  { t: "Un profesor escucha el argumento de un estudiante aunque no esté de acuerdo.", k: 1, e: "Lo trata como ser racional, como fin." }
];
function jFines(z) {
  clasificar(z, FINES, [{ n: "Solo como medio", e: "🔧", c: "#d9342b" }, { n: "También como fin", e: "🫱🏽‍🫲🏿", c: "#1f4fbf" }],
    { id: "fines", titulo: "¿Medio o fin?", insignia: "fines", intro: "Kant: trata a la humanidad, en ti y en los demás, siempre también como fin y nunca solo como medio. ¿Qué pasa en cada caso?" });
}

/* ---- 4. ¿Hipotético o categórico? ---- */
const MANDATOS = [
  { t: "Si quieres aprobar física, estudia.", k: 0, e: "Depende de querer aprobar." },
  { t: "No mientas.", k: 1, e: "Sin condiciones." },
  { t: "Si quieres estar en forma, haz ejercicio.", k: 0, e: "Consejo de prudencia." },
  { t: "Trata a las personas con respeto.", k: 1, e: "Vale para todos, siempre." },
  { t: "Si quieres que el pastel suba, pon levadura.", k: 0, e: "Regla técnica." },
  { t: "Cumple tus promesas.", k: 1, e: "Deber moral." },
  { t: "Si quieres caer bien, sé amable.", k: 0, e: "Ojo: ser amable solo para caer bien es hipotético." },
  { t: "No humilles a nadie.", k: 1, e: "La dignidad no tiene condición." },
  { t: "Si quieres ganar el partido, entrena.", k: 0, e: "Medio para un fin deseado." },
  { t: "Ayuda a quien lo necesita, si puedes hacerlo.", k: 1, e: "Aunque dice «si puedes», no depende de lo que tú desees: es un deber (imperfecto)." }
];
function jMandatos(z) {
  clasificar(z, MANDATOS, [{ n: "Hipotético («si quieres…»)", e: "🔀", c: "#f2b705" }, { n: "Categórico (sin condición)", e: "📏", c: "#d9342b" }],
    { id: "mandatos", titulo: "¿Hipotético o categórico?", insignia: "categorico", intro: "Los imperativos hipotéticos mandan si quieres un fin. El categórico manda sin condiciones. ¿Cuál es cada uno?" });
}

/* ---- 5. Los siete puentes de Königsberg (Euler) ---- */
const PUENTES = [
  { p: "¿Cuántos puentes unían las orillas y las islas del Pregel en el problema famoso de Königsberg?", o: ["Siete", "Tres", "Doce", "Uno"], r: 0, e: "Unían cuatro zonas: dos orillas y dos islas." },
  { p: "¿Qué preguntaba el problema?", o: ["Si se puede pasear cruzando cada puente una sola vez", "Cuál es el puente más largo", "Quién construyó los puentes", "Cuánto pesaban"], r: 0, e: "Un enigma de los paseantes de la ciudad." },
  { p: "¿Qué matemático lo resolvió hacia 1736?", o: ["Leonhard Euler", "Kant", "Newton", "Pitágoras"], r: 0, e: "Kant tenía entonces 12 años." },
  { p: "¿Cuál fue la respuesta de Euler?", o: ["Que es imposible", "Que es fácil", "Que hay que nadar", "Que depende del día"], r: 0, e: "Las cuatro zonas tienen un número impar de puentes." },
  { p: "¿Por qué es imposible?", o: ["Porque un paseo así solo es posible si como mucho dos zonas tienen un número impar de puentes", "Porque los puentes estaban cerrados", "Porque el río era muy ancho", "Porque Kant lo prohibió"], r: 0, e: "La regla de los grados impares." },
  { p: "¿Qué rama de las matemáticas nació con este problema?", o: ["La teoría de grafos", "La geometría euclidiana", "El cálculo", "La estadística"], r: 0, e: "Hoy la usan los mapas, las redes sociales y el GPS." },
  { p: "¿Qué importa en un grafo, según la idea de Euler?", o: ["Qué está conectado con qué, no las distancias ni las formas", "El color de los puentes", "El tamaño de las islas", "La hora del paseo"], r: 0, e: "Una abstracción genial." },
  { p: "¿Cómo se llama hoy la ciudad de Königsberg?", o: ["Kaliningrado (Rusia)", "Berlín", "Varsovia", "Riga"], r: 0, e: "Pasó a la Unión Soviética en 1945." },
  { p: "¿Dónde está la tumba de Kant?", o: ["Junto a la catedral, en la antigua isla de Kneiphof", "En Berlín", "En el mar", "Se perdió"], r: 0, e: "La isla de los puentes." },
  { p: "¿Qué tienen en común Euler y Kant según este juego?", o: ["Pensar la estructura que hace posible algo, más allá de los detalles", "Que eran hermanos", "Que vivían juntos", "Nada"], r: 0, e: "Abstraer para entender: matemáticas y filosofía." }
];
function jPuentes(z) {
  quiz(z, PUENTES, { titulo: "Los siete puentes", item: "puentes", n: 8, alTerminar: (ac, t) => { const pct = Math.round(ac / t * 100); if (pct >= 80) darInsignia("puentes"); return resultadoJuego("puentes", pct, `<p class="muted">En Königsberg nacieron a la vez la teoría de grafos y la filosofía crítica. Mira el mapa: ahí están los puentes.</p>`); } });
}

/* ---- 6. La vida de un profesor (ordenar) ---- */
const VIDA = [
  { t: "Nace en Königsberg, hijo de un talabartero.", d: "22 de abril de 1724." },
  { t: "Propone que el sistema solar nació de una nube en rotación.", d: "Historia general de la naturaleza, 1755." },
  { t: "Obtiene la cátedra de lógica y metafísica.", d: "1770, a los 46 años." },
  { t: "Publica la Crítica de la razón pura.", d: "1781." },
  { t: "Responde: ¿qué es la Ilustración?", d: "1784." },
  { t: "Publica la Crítica de la razón práctica.", d: "1788." },
  { t: "Publica la Crítica del juicio.", d: "1790." },
  { t: "Publica Hacia la paz perpetua.", d: "1795." },
  { t: "Muere en Königsberg: «Está bien».", d: "12 de febrero de 1804." }
];
function jVida(z) {
  ordenar(z, VIDA, { id: "vida", insignia: "criticas", intro: "Ordena la vida de Kant, de lo más antiguo a lo más reciente.", cierre: "Las tres críticas en nueve años (1781-1790), después de cumplir 57. ¡Nunca es tarde para tu obra maestra!" });
}

/* ---- 7. Hacia la paz perpetua ---- */
const PAZ = [
  { p: "¿Qué dice uno de los artículos preliminares sobre los ejércitos?", o: ["Que los ejércitos permanentes deben desaparecer con el tiempo", "Que hay que aumentarlos", "Que deben ser secretos", "Nada"], r: 0, e: "Tercer artículo preliminar." },
  { p: "¿Qué no debe contener un tratado de paz según Kant?", o: ["Motivos ocultos para una guerra futura", "Firmas", "Fechas", "Artículos"], r: 0, e: "Primer artículo preliminar." },
  { p: "¿Qué dice Kant de intervenir por la fuerza en la constitución de otro Estado?", o: ["Que ningún Estado debe hacerlo", "Que es obligatorio", "Que es recomendable", "Nada"], r: 0, e: "Quinto artículo preliminar." },
  { p: "Primer artículo definitivo: la constitución de cada Estado debe ser…", o: ["Republicana", "Monárquica", "Militar", "Religiosa"], r: 0, e: "«…soll republikanisch seyn»." },
  { p: "Segundo artículo definitivo: el derecho internacional debe fundarse en…", o: ["Una federación de Estados libres", "Un imperio mundial", "La ley del más fuerte", "El comercio"], r: 0, e: "Kant prefiere una federación a un Estado mundial." },
  { p: "Tercer artículo definitivo: el derecho cosmopolita se limita a…", o: ["La hospitalidad: no tratar como enemigo al extranjero que llega", "La conquista", "Cerrar fronteras", "El turismo"], r: 0, e: "Hoy se piensa en los derechos de los migrantes." },
  { p: "¿Qué decía Kant de un «pueblo de demonios»?", o: ["Que, si son inteligentes, podrían convivir con buenas leyes", "Que es imposible que vivan en paz", "Que hay que expulsarlos", "Nada"], r: 0, e: "La paz necesita instituciones, no santos." },
  { p: "¿Qué organización internacional se creó en 1945 y suele verse como heredera de su idea?", o: ["La ONU", "La OTAN", "La FIFA", "La OEA"], r: 0, e: "Antes, la Sociedad de Naciones (1920)." },
  { p: "¿Qué artículo de la Constitución colombiana dice que la paz es un derecho y un deber?", o: ["El artículo 22", "El artículo 1", "El artículo 113", "El artículo 79"], r: 0, e: "«…de obligatorio cumplimiento»." },
  { p: "¿En qué año publicó Kant Hacia la paz perpetua?", o: ["1795", "1781", "1804", "1919"], r: 0, e: "Tras la paz de Basilea entre Prusia y Francia." }
];
function jPaz(z) {
  quiz(z, PAZ, { titulo: "Hacia la paz perpetua", item: "paz", n: 8, alTerminar: (ac, t) => { const pct = Math.round(ac / t * 100); if (pct >= 80) darInsignia("paz"); return resultadoJuego("paz", pct, `<p class="muted">«Die bürgerliche Verfassung in jedem Staat soll republikanisch seyn» (1795).</p>`); } });
}

const JUEGOS_APP = [
  { id: "priori", e: "⚡", n: "¿A priori o a posteriori?", d: "Analíticos y sintéticos.", fn: jPriori },
  { id: "universal", e: "🌐", n: "¿Y si todos lo hicieran?", d: "La prueba del imperativo categórico.", fn: jUniversal },
  { id: "fines", e: "🫱🏽‍🫲🏿", n: "¿Medio o fin?", d: "La dignidad en la vida diaria.", fn: jFines },
  { id: "mandatos", e: "📏", n: "¿Hipotético o categórico?", d: "Dos tipos de mandatos.", fn: jMandatos },
  { id: "puentes", e: "🌉", n: "Los siete puentes", d: "Euler, Kant y Königsberg.", fn: jPuentes },
  { id: "vida", e: "📚", n: "La vida de un profesor", d: "Ordena la vida de Kant.", fn: jVida },
  { id: "paz", e: "🕊️", n: "Hacia la paz perpetua", d: "Los artículos de Kant.", fn: jPaz }
];
