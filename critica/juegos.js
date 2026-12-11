/* ==========================================================================
   CRÍTICA · Juegos exclusivos (el motor añade: Tribunal, ¿Quién lo dijo?,
   Vocabulario, Línea del tiempo y Examen final).
   clasificar(), ordenar() y quiz() vienen del motor común.
   ========================================================================== */

/* ---- 1. La torre del panóptico: cada acierto abre una celda ---- */
function torreSVG(abiertas, total, vio = false) {
  const cx = 150, cy = 120, R = 88;
  const celdas = Array.from({ length: total }, (_, i) => {
    const a0 = (i / total) * Math.PI * 2 - Math.PI / 2, a1 = ((i + 1) / total) * Math.PI * 2 - Math.PI / 2, r0 = 60;
    const p = (a, r) => `${(cx + Math.cos(a) * r).toFixed(1)} ${(cy + Math.sin(a) * r).toFixed(1)}`;
    const ab = i < abiertas;
    return `<path d="M${p(a0 + .03, r0)} L${p(a0 + .03, R)} A${R} ${R} 0 0 1 ${p(a1 - .03, R)} L${p(a1 - .03, r0)} A${r0} ${r0} 0 0 0 ${p(a0 + .03, r0)} Z" fill="${ab ? "#ff48b0" : "#1d1d1b"}" stroke="#f4efe6" stroke-width="2"/>
      ${ab ? `<text x="${(cx + Math.cos((a0 + a1) / 2) * 74).toFixed(1)}" y="${(cy + Math.sin((a0 + a1) / 2) * 74 + 4).toFixed(1)}" text-anchor="middle" font-size="12">🕊️</text>` : ""}`;
  }).join("");
  const libre = abiertas >= total;
  return `<svg viewBox="0 0 300 240" class="torre-svg" role="img" aria-label="Panóptico: ${abiertas} de ${total} celdas abiertas">
    <rect width="300" height="240" fill="#f4efe6"/>
    <circle cx="${cx}" cy="${cy}" r="${R + 8}" fill="none" stroke="#1d1d1b" stroke-width="2" stroke-dasharray="3 4"/>
    ${celdas}
    ${libre ? "" : `<path d="M${cx} ${cy} L${cx + 120} ${cy - 70} L${cx + 130} ${cy - 30} Z" fill="${vio ? "#ff48b0" : "#ffe800"}" opacity=".55" class="haz"/>`}
    <circle cx="${cx}" cy="${cy}" r="30" fill="${libre ? "#f4efe6" : "#0078bf"}" stroke="#1d1d1b" stroke-width="3"/>
    <text x="${cx}" y="${cy + 6}" text-anchor="middle" font-size="20">${libre ? "🌱" : "👁️"}</text>
    <text x="150" y="232" text-anchor="middle" font-family="'Bricolage Grotesque',sans-serif" font-weight="800" font-size="13" fill="#1d1d1b">${libre ? "¡TODAS LAS CELDAS ABIERTAS!" : `CELDAS ABIERTAS ${abiertas}/${total}`}</text>
  </svg>`;
}
function jTorre(z) {
  const META = 8, preg = barajar(PARADAS.flatMap(p => p.quiz.map(q => ({ ...q, quien: p.quien }))));
  let abiertas = 0, i = 0, intentos = 0;
  const pintar = (msg = "", vio = false) => {
    if (abiertas >= META) return fin();
    const q = preg[i % preg.length], ops = barajar(q.o.map((t, k) => ({ t, ok: k === q.r })));
    z.innerHTML = `<div class="card torre">${torreSVG(abiertas, META, vio)}
      <p class="muted" style="text-align:center;margin:.4rem 0">${msg || "Desde la torre te vigilan. Cada respuesta correcta abre una celda. Ábrelas todas."}</p>
      <span class="chip">${esc(q.quien)}</span><h3>${esc(q.p)}</h3><div class="opciones-s">${ops.map((o, k) => `<button class="opcion" data-k="${k}">${esc(o.t)}</button>`).join("")}</div></div>`;
    z.querySelectorAll("[data-k]").forEach(b => b.onclick = () => {
      const o = ops[+b.dataset.k]; intentos++; i++;
      registrar("respuesta", "torre", q.p, o.ok);
      if (o.ok) { abiertas++; sfx("ok"); pintar(`🔓 ¡Celda abierta! ${esc(q.e)}`); }
      else { sfx("mal"); pintar(`👁️ La torre te vio. Era: «${esc(q.o[q.r])}».`, true); }
    });
  };
  const fin = () => {
    darInsignia("torre");
    const pct = Math.round(META / intentos * 100);
    z.innerHTML = `<div class="card torre">${torreSVG(META, META)}<h2 style="text-align:center">La torre quedó vacía</h2>
      <p>Abriste las ${META} celdas en <b>${intentos}</b> intentos. Foucault diría que el panóptico funciona aunque no haya nadie en la torre, porque lo llevamos dentro. Conocer cómo funciona es el primer paso para no obedecerlo a ciegas.</p></div>` + resultadoJuego("torre", pct);
  };
  pintar();
}

/* ---- 2. Ponte los lentes: ¿qué concepto crítico explica la escena? ---- */
const LENTES = [
  { p: "Una plataforma te recomienda series casi idénticas a la que acabas de ver, y terminas viendo una tras otra sin pensar.", o: ["Industria cultural (Adorno y Horkheimer)", "Modernidad líquida (Bauman)", "Aura (Benjamin)", "Différance (Derrida)"], r: 0, e: "Entretenimiento estandarizado que adapta al público." },
  { p: "Un influencer dice: «Si no logras tus metas es porque no te esforzaste lo suficiente. ¡Tú puedes!».", o: ["Sociedad del rendimiento (Han)", "Panóptico (Foucault)", "Metarrelato (Lyotard)", "Esfera pública (Habermas)"], r: 0, e: "Del «debes» al «puedes»: autoexplotación." },
  { p: "En el colegio instalan cámaras en todos los pasillos; los estudiantes se portan «bien» aunque nadie mire las pantallas.", o: ["Panóptico (Foucault)", "Simulacro (Baudrillard)", "Industria cultural (Adorno)", "Amor líquido (Bauman)"], r: 0, e: "La visibilidad es una trampa." },
  { p: "Una foto con filtros recibe más «me gusta» que una sin filtros, y su autora prefiere su versión editada a su cara real.", o: ["Hiperrealidad y simulacro (Baudrillard)", "Libertad positiva (Fromm)", "Teoría crítica (Horkheimer)", "Muerte del autor (Barthes)"], r: 0, e: "La copia vale más que el original." },
  { p: "Un grupo de amigos decide los planes del fin de semana: gana quien da mejores razones, no quien grita más ni el más popular.", o: ["Acción comunicativa (Habermas)", "Sociedad unidimensional (Marcuse)", "Biopoder (Foucault)", "Simulacro (Baudrillard)"], r: 0, e: "La fuerza sin coacción del mejor argumento." },
  { p: "Alguien cambia de trabajo, de ciudad y de pareja varias veces en pocos años, y siente que nada dura.", o: ["Modernidad líquida (Bauman)", "Aura (Benjamin)", "Deconstrucción (Derrida)", "Dialéctica de la Ilustración"], r: 0, e: "Nada conserva su forma por mucho tiempo." },
  { p: "En una clase, cada estudiante interpreta un poema de forma distinta, y el profe dice que todas valen si se argumentan con el texto.", o: ["Muerte del autor (Barthes)", "Panóptico (Foucault)", "Industria cultural (Adorno)", "Burnout (Han)"], r: 0, e: "El sentido se produce en la lectura." },
  { p: "Una persona dice: «Así son las cosas, siempre ha sido así y no se puede cambiar nada».", o: ["Pensamiento unidimensional (Marcuse)", "Libertad positiva (Fromm)", "Pequeños relatos (Lyotard)", "Aura (Benjamin)"], r: 0, e: "Se pierde la dimensión crítica: imaginar alternativas." },
  { p: "Ante una crisis, mucha gente pide un líder fuerte que decida por todos y castigue a los «culpables».", o: ["Miedo a la libertad (Fromm)", "Hiperrealidad (Baudrillard)", "Modernidad líquida (Bauman)", "Différance (Derrida)"], r: 0, e: "Huir de la libertad hacia el autoritarismo." },
  { p: "Una fila de visitantes se toma selfies frente a la Mona Lisa original, pero casi nadie la mira directamente.", o: ["Aura y reproductibilidad (Benjamin)", "Esfera pública (Habermas)", "Metarrelato (Lyotard)", "Performatividad (Butler)"], r: 0, e: "Lo único e irrepetible frente a la copia infinita." }
];
function jLentes(z) {
  quiz(z, LENTES, { titulo: "Ponte los lentes", item: "lentes", n: 8, alTerminar: (ac, t) => { const pct = Math.round(ac / t * 100); if (pct >= 80) darInsignia("lentes"); return resultadoJuego("lentes", pct, `<p class="muted">La teoría crítica no es un museo de conceptos: es un par de lentes para mirar tu vida diaria.</p>`); } });
}

/* ---- 3. ¿Debes o puedes? (Foucault y Han) ---- */
const RENDIMIENTO = [
  { t: "«Prohibido usar el celular en clase».", k: 0, e: "Disciplina: una prohibición externa." },
  { t: "«Formen filas por estatura antes de entrar».", k: 0, e: "Disciplina: ordenar los cuerpos." },
  { t: "«El que llegue tarde queda anotado en el observador».", k: 0, e: "Disciplina: vigilar y registrar." },
  { t: "«Uniforme completo o no entra».", k: 0, e: "Disciplina: norma con sanción." },
  { t: "«Silencio: el inspector está pasando».", k: 0, e: "Disciplina: la mirada que vigila." },
  { t: "«¡Tú puedes con todo! Duerme menos y rinde más».", k: 1, e: "Rendimiento: la autoexigencia sin límite." },
  { t: "«Sé tu mejor versión todos los días».", k: 1, e: "Rendimiento: optimizarse siempre." },
  { t: "«Si no tienes éxito es porque no quieres lo suficiente».", k: 1, e: "Rendimiento: el fracaso se vuelve culpa propia." },
  { t: "Una app que te felicita por cada racha y te hace sentir mal si la rompes.", k: 1, e: "Rendimiento: motivación que se vuelve presión." },
  { t: "«Emprende, monetiza tus pasatiempos, nunca pares».", k: 1, e: "Rendimiento: hasta el ocio se vuelve trabajo." }
];
function jRendimiento(z) {
  clasificar(z, RENDIMIENTO, [{ n: "«¡Debes!» Disciplina", e: "👁️", c: "#0078bf" }, { n: "«¡Puedes!» Rendimiento", e: "🔋", c: "#ff48b0" }],
    { id: "rendimiento", titulo: "¿Debes o puedes?", insignia: "rendimiento", intro: "Foucault describió la sociedad disciplinaria, que dice «¡debes!». Han describe la sociedad del rendimiento, que dice «¡puedes!». ¿A cuál pertenece cada frase?" });
}

/* ---- 4. ¿Argumento o presión? (Habermas) ---- */
const ARGUMENTO = [
  { t: "«Propongo cambiar la fecha del examen porque coincide con la salida pedagógica».", k: 0, e: "Argumento: da una razón que todos pueden evaluar." },
  { t: "«¿Qué datos tienes? Si me los muestras, cambio de opinión».", k: 0, e: "Argumento: abierto a razones." },
  { t: "«Votemos después de escuchar a los que no han hablado».", k: 0, e: "Diálogo incluyente." },
  { t: "«Mi propuesta beneficia también a los de grado sexto, que no están aquí: preguntémosles».", k: 0, e: "Considera a todos los afectados." },
  { t: "«Tienes razón en eso; ajusto mi idea».", k: 0, e: "La fuerza del mejor argumento." },
  { t: "«Si no votas por mí, te saco del grupo de WhatsApp».", k: 1, e: "Presión: amenaza." },
  { t: "«Hagámoslo así porque yo soy el capitán y punto».", k: 1, e: "Presión: autoridad sin razones." },
  { t: "«Todo el mundo piensa igual que yo; el que no, es un raro».", k: 1, e: "Presión: burla y conformismo." },
  { t: "«Te invito a una gaseosa si apoyas mi idea».", k: 1, e: "Presión: comprar el acuerdo." },
  { t: "Gritar más fuerte hasta que los demás se cansen y acepten.", k: 1, e: "Presión: imponerse por desgaste." }
];
function jArgumento(z) {
  clasificar(z, ARGUMENTO, [{ n: "Argumento", e: "🗣️", c: "#0078bf" }, { n: "Presión", e: "🥊", c: "#1d1d1b" }],
    { id: "argumento", titulo: "¿Argumento o presión?", insignia: "argumento", intro: "Habermas: en un diálogo libre solo debe convencer la fuerza del mejor argumento, sin amenazas, sobornos ni gritos. ¿Qué es cada intervención?" });
}

/* ---- 5. ¿Con aura o sin aura? (Benjamin) ---- */
const AURA = [
  { t: "Ver en vivo un concierto de tu artista favorito.", k: 0, e: "Aquí y ahora irrepetible: aura." },
  { t: "Estar frente a una pintura original en el Museo de Antioquia.", k: 0, e: "La obra única en su lugar." },
  { t: "Una carta escrita a mano por tu abuela.", k: 0, e: "Objeto único con historia." },
  { t: "Una ceremonia indígena en su territorio.", k: 0, e: "Ligada a un lugar y una tradición." },
  { t: "Una obra de teatro esta noche, con estos actores.", k: 0, e: "Nunca será igual dos veces." },
  { t: "El mismo concierto en un video de 30 segundos en redes.", k: 1, e: "Reproducción técnica: se pierde el aura… y llega a millones." },
  { t: "Un afiche impreso de La noche estrellada de van Gogh.", k: 1, e: "Copia en serie." },
  { t: "Una canción en una plataforma de streaming.", k: 1, e: "Reproducción infinita." },
  { t: "Un meme compartido mil veces.", k: 1, e: "Copia de copia." },
  { t: "Una foto de un paisaje vista en el celular.", k: 1, e: "La imagen técnica reemplaza la presencia." }
];
function jAura(z) {
  clasificar(z, AURA, [{ n: "Con aura", e: "✨", c: "#f2c200" }, { n: "Reproducción técnica", e: "📠", c: "#0078bf" }],
    { id: "aura", titulo: "¿Con aura o sin aura?", intro: "Benjamin: el aura es el aquí y ahora único de una obra. La reproducción técnica la pierde, pero acerca el arte a todos. Clasifica cada experiencia." });
}

/* ---- 6. Deconstruye el binarismo (Derrida) ---- */
const PARES = [
  { a: "Razón", b: "Emoción", tit: 0, e: "La filosofía occidental puso la razón por encima de la emoción. Hoy la neurociencia muestra que no decidimos sin emociones." },
  { a: "Habla", b: "Escritura", tit: 0, e: "Derrida mostró que Platón y Rousseau trataron la escritura como copia secundaria del habla." },
  { a: "Civilizado", b: "Salvaje", tit: 0, e: "Los colonizadores se llamaron «civilizados» para justificar la conquista; el «salvaje» era la imagen que necesitaban." },
  { a: "Centro", b: "Periferia", tit: 0, e: "¿Por qué Bogotá es «centro» y una vereda del Chocó es «periferia»? Depende de quién mira y desde dónde." },
  { a: "Cultura", b: "Naturaleza", tit: 0, e: "La cultura se pensó como dominio sobre la naturaleza: Adorno y Horkheimer criticaron esa idea." },
  { a: "Normal", b: "Raro", tit: 0, e: "Lo «normal» necesita a lo «raro» para definirse. ¿Quién fija la norma?" }
];
function jDeconstruir(z) {
  const lista = barajar(PARES); let i = 0;
  const pintar = () => {
    if (i >= lista.length) return final();
    const p = lista[i], lado = Math.random() < .5;
    const [x, y] = lado ? [p.a, p.b] : [p.b, p.a];
    z.innerHTML = `<div class="card decons"><div class="hud"><span class="chip">Binarismo ${i + 1}/${lista.length}</span></div>
      <p class="muted">¿Cuál de los dos términos ha sido tradicionalmente el «superior» en el pensamiento occidental?</p>
      <div class="par"><button class="opcion par-b" data-v="${esc(x)}">${esc(x)}</button><span>/</span><button class="opcion par-b" data-v="${esc(y)}">${esc(y)}</button></div><div id="dex"></div></div>`;
    z.querySelectorAll(".par-b").forEach(b => b.onclick = () => {
      const ok = b.dataset.v === p.a; registrar("respuesta", "deconstruir", `${p.a}/${p.b}`, ok); sfx(ok ? "ok" : "tap");
      z.querySelectorAll(".par-b").forEach(c => { c.disabled = true; if (c.dataset.v === p.a) c.classList.add("ok"); });
      $("#dex").innerHTML = `<div class="explica">${ok ? "Así es. " : "La tradición privilegió «" + esc(p.a) + "». "}${esc(p.e)}<br><b>Deconstruir:</b> mostrar que «${esc(p.a)}» no existe sin «${esc(p.b)}», y que la jerarquía no es natural.</div><button class="btn full" id="sigD" style="margin-top:10px">Siguiente ➜</button>`;
      $("#sigD").onclick = () => { i++; pintar(); };
    });
  };
  const final = () => {
    z.innerHTML = `<div class="card decons"><h3>Tu turno: deconstruye un binarismo</h3><p class="muted">Elige una pareja de opuestos de tu vida (popular/invisible, ciudad/campo, inteligente/vago, ganador/perdedor…). Responde: ¿cuál término se considera superior?, ¿quién lo decidió?, ¿cómo depende uno del otro?</p>
      <input id="dpar" maxlength="60" placeholder="Ej.: popular / invisible"><textarea id="dtxt" rows="4" maxlength="800" placeholder="Escribe tu deconstrucción…"></textarea>
      <button class="btn prim full" id="dok">Publicar en el fanzine 📰</button></div>`;
    $("#dok").onclick = () => {
      const par = $("#dpar").value.trim(), t = $("#dtxt").value.trim();
      if (par.length < 3 || t.length < 30) return toast("Escribe la pareja y al menos un par de frases");
      registrar("reflexion", "deconstruir", `${par}: ${t}`); darInsignia("deconstruir");
      z.innerHTML = `<div class="card recorte"><span class="chip">FANZINE · OPINIÓN</span><h2>${esc(par)}</h2><p>${esc(t)}</p></div>` + resultadoJuego("deconstruir", 100, `<p class="muted">Guardado en tu columna de opinión. Tu profe podrá leerlo.</p>`);
    };
  };
  pintar();
}

/* ---- 7. El fanzine del siglo (ordenar) ---- */
const FANZINE = [
  { t: "Horkheimer: «Teoría tradicional y teoría crítica».", d: "1937." },
  { t: "Fromm: El miedo a la libertad.", d: "1941." },
  { t: "Adorno y Horkheimer: Dialéctica de la Ilustración.", d: "1947." },
  { t: "Marcuse: El hombre unidimensional.", d: "1964." },
  { t: "Barthes: «La muerte del autor».", d: "1967." },
  { t: "Foucault: Vigilar y castigar.", d: "1975." },
  { t: "Lyotard: La condición posmoderna.", d: "1979." },
  { t: "Butler: El género en disputa.", d: "1990." },
  { t: "Bauman: Modernidad líquida.", d: "2000." },
  { t: "Han: La sociedad del cansancio.", d: "2010." }
];
function jFanzine(z) {
  ordenar(z, FANZINE, { id: "fanzine", insignia: "fanzine", intro: "Arma el índice del fanzine: ordena las publicaciones de la más antigua a la más reciente.", cierre: "De la crítica de la industria cultural al cansancio digital: setenta años preguntando quién decide lo que pensamos." });
}

const JUEGOS_APP = [
  { id: "torre", e: "👁️", n: "La torre del panóptico", d: "Abre las celdas respondiendo.", fn: jTorre },
  { id: "lentes", e: "👓", n: "Ponte los lentes", d: "¿Qué concepto explica la escena?", fn: jLentes },
  { id: "rendimiento", e: "🔋", n: "¿Debes o puedes?", d: "Foucault frente a Han.", fn: jRendimiento },
  { id: "argumento", e: "🗣️", n: "¿Argumento o presión?", d: "El diálogo de Habermas.", fn: jArgumento },
  { id: "aura", e: "✨", n: "¿Con aura o sin aura?", d: "La obra de arte según Benjamin.", fn: jAura },
  { id: "deconstruir", e: "🧩", n: "Deconstruye el binarismo", d: "Desarma los opuestos con Derrida.", fn: jDeconstruir },
  { id: "fanzine", e: "📰", n: "El fanzine del siglo", d: "Ordena las publicaciones.", fn: jFanzine }
];
