/* ==========================================================================
   ABYA YALA · Juegos exclusivos (el motor añade: Tribunal, ¿Quién lo dijo?,
   Vocabulario, Línea del tiempo y Examen final).
   clasificar(), ordenar() y quiz() vienen del motor común.
   mochilaSVG() está en tema.js.
   ========================================================================== */

/* ---- 1. Teje la mochila: cada acierto teje una franja ---- */
function jTejido(z) {
  const META = 8, preg = barajar(PARADAS.flatMap(p => p.quiz.map(q => ({ ...q, quien: p.quien, c: SECCIONES[p.seccion].color }))));
  const franjas = []; let i = 0, intentos = 0;
  const pintar = (msg = "") => {
    if (franjas.length >= META) return fin();
    const q = preg[i % preg.length], ops = barajar(q.o.map((t, k) => ({ t, ok: k === q.r })));
    z.innerHTML = `<div class="card telar">${mochilaSVG(franjas, META, { tam: 230, rotulo: `${franjas.length}/${META} FRANJAS` })}
      <p class="muted" style="text-align:center;margin:.4rem 0">${msg || "Cada respuesta correcta teje una franja de la mochila. Un error deja el hilo suelto, pero puedes seguir tejiendo."}</p>
      <span class="chip">${esc(q.quien)}</span><h3>${esc(q.p)}</h3><div class="opciones-s">${ops.map((o, k) => `<button class="opcion" data-k="${k}">${esc(o.t)}</button>`).join("")}</div></div>`;
    z.querySelectorAll("[data-k]").forEach(b => b.onclick = () => {
      const o = ops[+b.dataset.k]; intentos++; i++;
      registrar("respuesta", "tejido", q.p, o.ok);
      if (o.ok) { franjas.push(q.c); sfx("ok"); pintar(`🧶 ¡Franja tejida! ${esc(q.e)}`); }
      else { sfx("mal"); pintar(`🪡 Se soltó el hilo. Era: «${esc(q.o[q.r])}».`); }
    });
  };
  const fin = () => {
    darInsignia("tejido");
    const pct = Math.round(META / intentos * 100);
    z.innerHTML = `<div class="card telar">${mochilaSVG(franjas, META, { tam: 230, rotulo: "¡MOCHILA TEJIDA!" })}<h2 style="text-align:center">Tu mochila está tejida</h2>
      <p>Tejiste las ${META} franjas en <b>${intentos}</b> intentos. En muchos pueblos de Abya Yala, tejer es también pensar: cada figura guarda una historia, una regla de la comunidad o una forma de mirar el mundo. Lugones diría que las ideas, como los hilos, solo tienen sentido entretejidas.</p></div>` + resultadoJuego("tejido", pct);
  };
  pintar();
}

/* ---- 2. ¿Calco o creación? (Rodríguez y Mariátegui) ---- */
const CALCO = [
  { t: "Un colegio adopta un modelo extranjero completo, con el mismo calendario de otro país, aunque aquí las cosechas y las lluvias sean distintas.", k: 0, e: "Calco: se copia sin mirar la realidad propia." },
  { t: "Una ciudad construye una autopista igual a la de una película, aunque la mayoría de sus habitantes se mueve en bus o a pie.", k: 0, e: "Calco: el modelo no responde a la gente de aquí." },
  { t: "Una marca local cambia su nombre a uno en inglés «para que suene más elegante».", k: 0, e: "Calco: la colonialidad del gusto (Quijano)." },
  { t: "Un político copia un discurso de otro país palabra por palabra, sin conocer los problemas del municipio.", k: 0, e: "Calco: la «falsa erudición» que criticaba Martí." },
  { t: "Una clase de filosofía que solo lee autores europeos y nunca pregunta por Colombia.", k: 0, e: "Calco: lo que Salazar Bondy llamó filosofía imitativa." },
  { t: "Una cooperativa de café usa una app hecha por jóvenes de la vereda para vender directo y saltarse a los intermediarios.", k: 1, e: "Creación: tecnología puesta al servicio de la realidad propia." },
  { t: "Un colegio rural organiza su calendario según las cosechas, para que nadie tenga que faltar en tiempo de recolección.", k: 1, e: "Creación: instituciones originales, como pedía Simón Rodríguez." },
  { t: "Una comunidad recupera la minga para construir el acueducto de la vereda.", k: 1, e: "Creación: tradiciones comunitarias, como el ayllu de Mariátegui." },
  { t: "Un grupo de rap del Pacífico mezcla marimba de chonta con beats electrónicos.", k: 1, e: "Creación: usar lo de afuera para inventar algo propio." },
  { t: "Una investigación escolar sobre el río del municipio, hecha con los pescadores y las abuelas del barrio.", k: 1, e: "Creación: la IAP de Fals Borda." }
];
function jInventamos(z) {
  clasificar(z, CALCO, [{ n: "Calco y copia", e: "📠", c: "#6b5a4a" }, { n: "Creación propia", e: "💡", c: "#c1440e" }],
    { id: "inventamos", titulo: "¿Calco o creación?", insignia: "inventamos", intro: "Simón Rodríguez: «O inventamos o erramos». Mariátegui: «ni calco ni copia, sino creación heroica». ¿Qué es cada caso?" });
}

/* ---- 3. ¿Bancaria o liberadora? (Freire) ---- */
const BANCARIA = [
  { t: "El profe dicta y los estudiantes copian sin preguntar.", k: 0, e: "Bancaria: el educador deposita, el educando archiva." },
  { t: "«Memoricen estas veinte fechas para el examen del viernes».", k: 0, e: "Bancaria: datos sin sentido para la vida." },
  { t: "«Aquí el que sabe soy yo; ustedes escuchen».", k: 0, e: "Bancaria: el educador lo sabe todo, el educando nada." },
  { t: "Un examen que solo pide repetir la definición del cuaderno.", k: 0, e: "Bancaria: se premia la repetición, no la comprensión." },
  { t: "Se castiga al estudiante que pregunta «¿y esto para qué sirve?».", k: 0, e: "Bancaria: la pregunta incomoda." },
  { t: "La clase empieza con una pregunta sobre un problema del barrio y todos opinan.", k: 1, e: "Liberadora: se parte de la realidad de los estudiantes." },
  { t: "El profe dice: «No sé la respuesta; investiguémosla juntos».", k: 1, e: "Liberadora: educador y educando aprenden juntos." },
  { t: "Para aprender a leer, se usan palabras de la vida de los estudiantes: «cosecha», «bus», «salario».", k: 1, e: "Liberadora: las palabras generadoras de Angicos." },
  { t: "Los estudiantes escriben una propuesta a la alcaldía sobre las basuras del barrio.", k: 1, e: "Liberadora: comprender para transformar (concientización)." },
  { t: "Un debate donde el profe también cambia de opinión al escuchar un buen argumento.", k: 1, e: "Liberadora: nadie educa a nadie; nos educamos juntos." }
];
function jBancaria(z) {
  clasificar(z, BANCARIA, [{ n: "Educación bancaria", e: "🏦", c: "#6b5a4a" }, { n: "Educación liberadora", e: "✏️", c: "#1f7a5c" }],
    { id: "bancaria", titulo: "¿Bancaria o liberadora?", insignia: "bancaria", intro: "Freire: la educación bancaria deposita datos en estudiantes pasivos; la educación problematizadora dialoga sobre la realidad para transformarla. Clasifica cada escena." });
}

/* ---- 4. ¿Paraíso o dificultad? (Zuleta) ---- */
const DIFICULTAD = [
  { t: "Un amigo que siempre te da la razón, digas lo que digas.", k: 0, e: "Paraíso: el deseo de un otro que nunca nos contradice." },
  { t: "Una app que promete «aprende inglés en 7 días sin esfuerzo».", k: 0, e: "Paraíso: la ilusión de lo valioso sin trabajo." },
  { t: "Soñar con un país donde todos piensen igual y no haya debates.", k: 0, e: "Paraíso: una sociedad sin conflicto es una sociedad sin libertad." },
  { t: "Leer solo resúmenes para no enfrentarse nunca a un libro completo.", k: 0, e: "Paraíso: evitar lo que exige." },
  { t: "Buscar un líder que «arregle todo» y nos libre de pensar.", k: 0, e: "Paraíso: el amor a las cadenas." },
  { t: "Una amistad en la que se pueden discutir los desacuerdos sin romperse.", k: 1, e: "Dificultad: una relación humana compleja, que nos hace crecer." },
  { t: "Terminar un libro difícil que al principio no entendías.", k: 1, e: "Dificultad: el pensamiento que nos exige." },
  { t: "Un consejo estudiantil que escucha a quien piensa distinto y busca acuerdos.", k: 1, e: "Dificultad: aceptar el conflicto sin hacer del otro un enemigo." },
  { t: "Aprender a tocar un instrumento practicando todos los días, con errores.", k: 1, e: "Dificultad: lo valioso cuesta." },
  { t: "Reconocer que estabas equivocado y cambiar de opinión.", k: 1, e: "Dificultad: pensar contra uno mismo." }
];
function jDificultad(z) {
  clasificar(z, DIFICULTAD, [{ n: "Sueño de paraíso fácil", e: "🏝️", c: "#6b5a4a" }, { n: "Elogio de la dificultad", e: "🧗", c: "#1d3f8f" }],
    { id: "dificultad", titulo: "¿Paraíso o dificultad?", insignia: "dificultad", intro: "Zuleta: soñamos con una felicidad sin esfuerzo y sin conflicto, y eso revela la pobreza de nuestra imaginación. ¿Qué expresa cada caso?" });
}

/* ---- 5. La naturaleza en el tribunal (derechos de la naturaleza) ---- */
const TRIBUNAL_N = [
  { p: "La minería ilegal con mercurio contamina el río Atrato y enferma a las comunidades del Chocó. ¿Qué decidió la Corte Constitucional en la sentencia T-622 de 2016?", o: ["Reconocer al río como sujeto de derechos y ordenar protegerlo", "Que el río es propiedad privada", "Que no podía hacer nada", "Prohibir la pesca para siempre"], r: 0, e: "Además ordenó nombrar «guardianes del río» con las comunidades." },
  { p: "Veinticinco niños y jóvenes demandan al Estado colombiano porque la deforestación de la Amazonía amenaza su futuro. ¿Qué decidió la Corte Suprema de Justicia en 2018?", o: ["Reconocer a la Amazonía colombiana como sujeto de derechos", "Que los niños no pueden demandar", "Que la deforestación es legal", "Archivar el caso"], r: 0, e: "Sentencia STC4360 de 2018: ordenó planes para frenar la deforestación." },
  { p: "Según el artículo 71 de la Constitución del Ecuador (2008), ¿quién puede exigir a las autoridades que se cumplan los derechos de la naturaleza?", o: ["Toda persona, comunidad, pueblo o nacionalidad", "Solo el presidente", "Solo los dueños de la tierra", "Nadie"], r: 0, e: "La Pacha Mama no puede hablar: cualquiera puede defenderla." },
  { p: "¿Qué derecho reconoce el artículo 72 de la Constitución del Ecuador a la naturaleza dañada?", o: ["El derecho a la restauración", "El derecho al voto", "El derecho a la propiedad", "El derecho a la herencia"], r: 0, e: "Además de indemnizar a las personas afectadas, hay que restaurar el ecosistema." },
  { p: "En la tradición andina del sumak kawsay, la naturaleza es ante todo…", o: ["Madre y comunidad de la que hacemos parte", "Una bodega de recursos", "Un paisaje para fotos", "Un obstáculo para el progreso"], r: 0, e: "Pacha Mama: no es objeto, es sujeto." },
  { p: "Una empresa quiere desviar la quebrada de tu vereda para un proyecto. Con el enfoque de los derechos de la naturaleza, la primera pregunta sería…", o: ["¿Se respetan la existencia y los ciclos vitales de la quebrada?", "¿Cuánto dinero deja?", "¿Quién es el dueño del terreno?", "¿Es bonito el proyecto?"], r: 0, e: "Art. 71: respeto integral de su existencia y de sus ciclos vitales." },
  { p: "¿Qué diferencia hay entre el «buen vivir» y el desarrollo entendido solo como crecimiento económico?", o: ["El buen vivir busca la armonía con la comunidad y la naturaleza, no acumular sin fin", "Ninguna", "El buen vivir es vivir sin trabajar", "El buen vivir es solo para indígenas"], r: 0, e: "Vivir bien no es vivir mejor que el otro." },
  { p: "En la tutela de la Amazonía, ¿por qué fue importante que demandaran niños y jóvenes?", o: ["Porque el daño ambiental afecta a las generaciones futuras", "Porque los adultos no pueden demandar", "Porque era un juego escolar", "No fue importante"], r: 0, e: "La Corte habló de los derechos de las generaciones futuras." }
];
function jNaturaleza(z) {
  quiz(z, TRIBUNAL_N, { titulo: "La naturaleza en el tribunal", item: "naturaleza", n: 6, alTerminar: (ac, t) => { const pct = Math.round(ac / t * 100); if (pct >= 80) darInsignia("naturaleza"); return resultadoJuego("naturaleza", pct, `<p class="muted">Del sumak kawsay andino a las cortes colombianas: los saberes ancestrales también transforman el derecho. ¿Qué río, páramo o bosque de tu región merecería un guardián?</p>`); } });
}

/* ---- 6. ¿Sobre la gente o con la gente? (Fals Borda) ---- */
const IAP = [
  { t: "Un investigador llega, hace una encuesta, se va y nunca devuelve los resultados.", k: 0, e: "Sobre la gente: la comunidad es solo objeto de estudio." },
  { t: "Se decide desde una oficina en la capital qué necesita una vereda, sin preguntarle.", k: 0, e: "Sobre la gente: el saber viene solo de arriba." },
  { t: "Se publica un informe en inglés que nadie de la comunidad puede leer.", k: 0, e: "Sobre la gente: el conocimiento no vuelve a quien lo produjo." },
  { t: "Se graba a los mayores sin su permiso para un documental.", k: 0, e: "Sobre la gente: se extrae su saber sin respeto." },
  { t: "La comunidad decide qué problema investigar en una asamblea.", k: 1, e: "Con la gente: la comunidad pasa de objeto a sujeto." },
  { t: "Los pescadores y los académicos hacen juntos el mapa del río y de sus cambios.", k: 1, e: "Con la gente: se unen el saber popular y el académico." },
  { t: "Los resultados se presentan en la plaza con teatro, música y dibujos, como en la Historia doble de la Costa.", k: 1, e: "Con la gente: devolución sistemática del conocimiento." },
  { t: "Los estudiantes entrevistan a sus abuelos sobre la historia del barrio y escriben juntos un libro.", k: 1, e: "Con la gente: memoria colectiva." },
  { t: "Lo investigado sirve para que la junta de acción comunal pida un acueducto.", k: 1, e: "Con la gente: investigar para transformar." }
];
function jIAP(z) {
  clasificar(z, IAP, [{ n: "Sobre la gente", e: "🔬", c: "#6b5a4a" }, { n: "Con la gente (IAP)", e: "🛶", c: "#1d3f8f" }],
    { id: "iap", titulo: "¿Sobre la gente o con la gente?", insignia: "iap", intro: "Fals Borda: la investigación-acción participativa no estudia a las comunidades como objetos, sino que investiga con ellas para transformar su realidad. Clasifica cada caso." });
}

/* ---- 7. La nueva crónica (ordenar) ---- */
const CRONICA = [
  { t: "Guamán Poma termina su Nueva corónica y buen gobierno.", d: "c. 1615." },
  { t: "Sor Juana responde a «sor Filotea».", d: "1691." },
  { t: "Simón Rodríguez: «O inventamos o erramos».", d: "1828." },
  { t: "Martí publica «Nuestra América».", d: "1891." },
  { t: "Mariátegui publica los 7 ensayos.", d: "1928." },
  { t: "Los obispos latinoamericanos se reúnen en Medellín.", d: "1968." },
  { t: "Freire publica Pedagogía del oprimido.", d: "1970." },
  { t: "Zuleta pronuncia «Elogio de la dificultad».", d: "1980." },
  { t: "Ecuador reconoce derechos a la naturaleza.", d: "2008." },
  { t: "El río Atrato es reconocido como sujeto de derechos.", d: "2016." }
];
function jCronica(z) {
  ordenar(z, CRONICA, { id: "cronica", insignia: "cronica", intro: "Escribe tu propia «nueva crónica», como Guamán Poma: ordena los hechos del más antiguo al más reciente.", cierre: "Cuatro siglos de pensamiento propio: de la carta al rey a los ríos con derechos." });
}

const JUEGOS_APP = [
  { id: "tejido", e: "🧶", n: "Teje la mochila", d: "Cada acierto teje una franja.", fn: jTejido },
  { id: "inventamos", e: "💡", n: "¿Calco o creación?", d: "O inventamos o erramos.", fn: jInventamos },
  { id: "bancaria", e: "✏️", n: "¿Bancaria o liberadora?", d: "La pedagogía de Freire.", fn: jBancaria },
  { id: "dificultad", e: "🧗", n: "¿Paraíso o dificultad?", d: "El elogio de Zuleta.", fn: jDificultad },
  { id: "naturaleza", e: "🌊", n: "La naturaleza en el tribunal", d: "Ríos y selvas con derechos.", fn: jNaturaleza },
  { id: "iap", e: "🛶", n: "¿Sobre la gente o con la gente?", d: "La IAP de Fals Borda.", fn: jIAP },
  { id: "cronica", e: "📜", n: "La nueva crónica", d: "Ordena cuatro siglos.", fn: jCronica }
];
