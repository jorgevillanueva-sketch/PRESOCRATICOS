/* ==========================================================================
   ATARAXÍA · Juegos exclusivos (el motor añade: Relámpago, ¿Quién lo dijo?,
   Vocabulario, Línea del tiempo y Examen del Sabio)
   ========================================================================== */

/* Motor de clasificación: cada carta va a una de varias cajas. */
function clasificar(z, cartas, cajas, { id, titulo, intro, insignia, umbral = 80, n = 10 }) {
  const lista = barajar(cartas).slice(0, n);
  let i = 0, bien = 0;
  const paso = () => {
    if (i >= lista.length) {
      const pct = Math.round(bien / lista.length * 100);
      if (insignia && pct >= umbral) darInsignia(insignia);
      z.innerHTML = resultadoJuego(id, pct, `<p>${bien} de ${lista.length} bien clasificadas.</p>`);
      return;
    }
    const c = lista[i];
    z.innerHTML = `${i === 0 && intro ? `<p class="aviso">${intro}</p>` : ""}<div class="progreso"><i style="width:${i / lista.length * 100}%"></i></div>
    <div class="carta-burbuja"><span class="chip">${esc(titulo)} · ${i + 1}/${lista.length}</span><p>${esc(c.t)}</p></div>
    <div class="cajas" style="grid-template-columns:repeat(${cajas.length},minmax(0,1fr))">${cajas.map((b, k) => `<button data-k="${k}" style="--c:${b.c}"><span>${b.e}</span>${esc(b.n)}</button>`).join("")}</div><div id="fb"></div>`;
    z.querySelectorAll("[data-k]").forEach(b => b.onclick = () => {
      const k = +b.dataset.k, ok = k === c.k;
      z.querySelectorAll("[data-k]").forEach(x => { x.disabled = true; if (+x.dataset.k === c.k) x.classList.add("ok-sel"); });
      if (ok) { bien++; sfx("ok"); vibrar(30); } else { b.classList.add("mal-sel"); sfx("mal"); vibrar([60, 30, 60]); }
      registrar("respuesta", id, c.t, ok);
      $("#fb").innerHTML = `<div class="explica">${ok ? "✅ " : "❌ "}${esc(c.e)}</div><button class="btn full" style="margin-top:10px" id="sigC">${i + 1 >= lista.length ? "Ver resultado" : "Siguiente"} ➜</button>`;
      $("#sigC").onclick = () => { i++; paso(); };
    });
  };
  paso();
}

/* ---- 1. ¿Depende de mí? (Epicteto, Enquiridión 1) ---- */
const CONTROL = [
  { t: "Lo que mis compañeros publican sobre mí en redes.", k: 1, e: "No depende de ti: es acción de otros. Sí depende cómo respondes." },
  { t: "Si estudio o no para el examen del viernes.", k: 0, e: "Tu decisión y tu esfuerzo dependen de ti." },
  { t: "Que llueva el día del paseo.", k: 1, e: "El clima no depende de nadie. Puedes llevar sombrilla 😉" },
  { t: "Cómo interpreto un comentario que me pareció ofensivo.", k: 0, e: "Enquiridión 5: nos perturban las opiniones sobre las cosas. Tu juicio depende de ti." },
  { t: "Que mi equipo gane la final.", k: 1, e: "Depende de muchos factores externos. Sí depende de ti entrenar y jugar limpio." },
  { t: "Ser honesto aunque nadie me vea.", k: 0, e: "La elección moral (prohaíresis) es lo más propio de cada uno." },
  { t: "Mi reputación en el colegio.", k: 1, e: "Epicteto pone la fama (dóxa) entre lo que no depende de nosotros: está en la mente de otros." },
  { t: "Pedir perdón cuando me equivoco.", k: 0, e: "Es una acción tuya: depende de ti." },
  { t: "Mi estatura.", k: 1, e: "El cuerpo, dice Epicteto, no depende de nosotros." },
  { t: "Lo que deseo y lo que rechazo.", k: 0, e: "Enquiridión 1: deseo (órexis) y rechazo (ékklisis) dependen de nosotros." },
  { t: "Que mis padres aprueben la carrera que quiero.", k: 1, e: "Su opinión es de ellos. Sí depende de ti explicar tus razones con respeto." },
  { t: "Cuántos «me gusta» recibe mi foto.", k: 1, e: "Depende de otros. Si tu paz depende de eso, se la entregaste a desconocidos." },
  { t: "A qué le dedico mi tiempo libre.", k: 0, e: "Séneca diría: vindica te tibi. Tu tiempo es tuyo." },
  { t: "Que un amigo me traicione.", k: 1, e: "Es acción de otro. Sí depende de ti cómo lo asumes y qué aprendes." }
];
function jControl(z) {
  clasificar(z, CONTROL, [{ n: "Depende de mí", e: "✋", c: "var(--ok)" }, { n: "No depende de mí", e: "🌪️", c: "var(--acento3)" }],
    { id: "control", titulo: "Epicteto", insignia: "control", umbral: 90, intro: "«De las cosas que existen, unas dependen de nosotros y otras no» (Enquiridión 1). Clasifica cada situación." });
}

/* ---- 2. La despensa de Epicuro (Carta a Meneceo, DL X 127) ---- */
const DESEOS = [
  { t: "Tomar agua cuando tienes sed.", k: 0, e: "Natural y necesario: sin él no se vive." },
  { t: "Tener amigos de verdad.", k: 0, e: "Para Epicuro la amistad es necesaria para la felicidad (Máxima XXVII)." },
  { t: "Comer una hamburguesa gourmet en vez de arroz con huevo.", k: 1, e: "Natural (es comida), pero no necesario: el lujo varía el placer, no lo aumenta." },
  { t: "Ser famoso en todo el mundo.", k: 2, e: "Vano: no tiene límite y nunca se sacia." },
  { t: "Tener un abrigo cuando hace frío.", k: 0, e: "Natural y necesario: protege el cuerpo del dolor." },
  { t: "Tener el celular más caro del mercado.", k: 2, e: "Vano: nace de la opinión de los demás, no de la naturaleza." },
  { t: "Dormir cuando estás agotado.", k: 0, e: "Natural y necesario." },
  { t: "Un postre especial el domingo.", k: 1, e: "Natural pero no necesario: está bien disfrutarlo, sin depender de él." },
  { t: "Tener más poder que todos en el grupo.", k: 2, e: "Vano: el poder sin límite trae inquietud, no calma." },
  { t: "Ropa de marca para que te acepten.", k: 2, e: "Vano: el deseo nace de la opinión ajena." },
  { t: "Una ducha caliente en vez de fría.", k: 1, e: "Natural, pero no necesario: es un placer variado." },
  { t: "Acumular dinero sin fin «por si acaso».", k: 2, e: "Vano: «la riqueza según la naturaleza es limitada y fácil de conseguir; la de las opiniones vanas, infinita» (Máxima XV)." }
];
function jDespensa(z) {
  clasificar(z, DESEOS, [{ n: "Natural y necesario", e: "🍞", c: "var(--ok)" }, { n: "Natural, no necesario", e: "🧁", c: "var(--acento)" }, { n: "Vano", e: "💨", c: "var(--mal)" }],
    { id: "deseos", titulo: "Epicuro", insignia: "deseos", intro: "Epicuro clasifica los deseos en tres tipos (Carta a Meneceo, DL X 127). Los vanos nunca se llenan. ¿A cuál pertenece cada uno?" });
}

/* ---- 3. ¿Estoico de verdad o de TikTok? ---- */
const TIKTOK = [
  { t: "«Un verdadero estoico no siente nada: reprime todas sus emociones».", k: 1, e: "Distorsión. Los estoicos buscan liberarse de pasiones dañinas revisando los juicios, y admiten emociones buenas (eupátheiai), como la alegría." },
  { t: "«Distingue lo que depende de ti de lo que no».", k: 0, e: "Auténtico: Epicteto, Enquiridión 1." },
  { t: "«Sé un lobo solitario: no necesitas a nadie».", k: 1, e: "Distorsión. Marco Aurelio: «hemos nacido para colaborar» (II 1). Somos ciudadanos del cosmos." },
  { t: "«El dinero es un indiferente: puede ser preferible, pero no te hace bueno».", k: 0, e: "Auténtico: doctrina de los indiferentes (DL VII 102-105)." },
  { t: "«El estoicismo es la mentalidad para hacerte millonario».", k: 1, e: "Distorsión. Para los estoicos solo la virtud es un bien; la riqueza no es la meta." },
  { t: "«No te perturban las cosas, sino tus juicios sobre ellas».", k: 0, e: "Auténtico: Enquiridión 5." },
  { t: "«Domina a los demás antes de que te dominen».", k: 1, e: "Distorsión. El estoico se domina a sí mismo y trata al otro como pariente." },
  { t: "«Cuídate de que el poder no te vuelva arrogante».", k: 0, e: "Auténtico: Marco Aurelio, «no te cesarices» (VI 30)." },
  { t: "«La justicia y el bien común son parte de la virtud».", k: 0, e: "Auténtico: la justicia es una de las cuatro virtudes cardinales estoicas." },
  { t: "«Llorar es de débiles».", k: 1, e: "Distorsión. Séneca escribe que en el duelo es natural llorar, sin dejarse arrastrar (Ep. 63 y 99)." },
  { t: "«Trata a todos, incluso a los esclavos, como seres humanos».", k: 0, e: "Auténtico: Séneca, Ep. 47, 1." },
  { t: "«Basta de hablar de cómo ser bueno: sé bueno».", k: 0, e: "Auténtico: Marco Aurelio, X 16." }
];
function jTiktok(z) {
  clasificar(z, TIKTOK, [{ n: "Estoico de verdad", e: "🏛️", c: "var(--ok)" }, { n: "Estoico de TikTok", e: "📱", c: "var(--mal)" }],
    { id: "tiktok", titulo: "Detector", insignia: "tiktok", intro: "En redes circula un «estoicismo» de frases motivacionales que a veces dice lo contrario de los estoicos. ¿Qué frase es fiel a las fuentes?" });
}

/* ---- 4. ¿Fenómeno o dogma? (Sexto Empírico, PH I 19-20) ---- */
const MIEL = [
  { t: "«La miel me parece dulce».", k: 0, e: "Fenómeno: el escéptico lo acepta (PH I 20)." },
  { t: "«La miel es dulce por naturaleza, en sí misma».", k: 1, e: "Dogma: afirma cómo es la cosa más allá de lo que aparece." },
  { t: "«Ahora siento frío».", k: 0, e: "Fenómeno: describe lo que te aparece." },
  { t: "«Este helado es objetivamente el mejor del mundo».", k: 1, e: "Dogma: pretende verdad absoluta sobre algo discutible." },
  { t: "«Esta torre, de lejos, me parece redonda».", k: 0, e: "Fenómeno (ejemplo clásico de los modos de la duda: de cerca puede parecer cuadrada)." },
  { t: "«La torre ES redonda, digan lo que digan».", k: 1, e: "Dogma." },
  { t: "«A mí esta canción me suena triste».", k: 0, e: "Fenómeno." },
  { t: "«Los dioses existen y gobiernan todo» (afirmado como verdad demostrada).", k: 1, e: "Dogma en sentido escéptico: afirmación sobre lo no evidente. Sexto, por su parte, dice que en la vida diaria sigue las costumbres religiosas sin dogmatizar (PH I 23-24; III 2)." },
  { t: "«El remo dentro del agua se ve quebrado».", k: 0, e: "Fenómeno: así aparece." },
  { t: "«El remo está realmente quebrado».", k: 1, e: "Dogma: y además probablemente falso. El escéptico no lo afirma." },
  { t: "«Esta noticia me parece verosímil».", k: 0, e: "Fenómeno: describes tu impresión, sin afirmarla como verdad." },
  { t: "«Esta noticia es 100 % cierta: no hace falta verificar».", k: 1, e: "Dogma… y riesgo de desinformación." }
];
function jMiel(z) {
  clasificar(z, MIEL, [{ n: "Fenómeno (me aparece)", e: "🍯", c: "var(--ok)" }, { n: "Dogma (afirmo cómo es)", e: "🗿", c: "var(--acento3)" }],
    { id: "miel", titulo: "Sexto", insignia: "miel", intro: "El escéptico acepta lo que le aparece («la miel me parece dulce»), pero suspende el juicio sobre cómo son las cosas en sí (PH I 19-20)." });
}

/* ---- 5. Phýsis o nómos (los cínicos) ---- */
const PHYSIS = [
  { t: "Comer cuando tienes hambre.", k: 0, e: "Naturaleza (phýsis)." },
  { t: "Usar ropa de marca para ser aceptado.", k: 1, e: "Convención (nómos): el valor de la marca es una opinión social." },
  { t: "Que el dinero valga más que el pan.", k: 1, e: "Convención: Diógenes hablaba de «invalidar la moneda» de los valores sociales." },
  { t: "Dormir cuando estás cansado.", k: 0, e: "Naturaleza." },
  { t: "Despreciar a alguien por su acento o su barrio.", k: 1, e: "Convención: Diógenes se declaraba ciudadano del cosmos." },
  { t: "Protegerte del frío.", k: 0, e: "Naturaleza." },
  { t: "Medir tu valor por los títulos de nobleza.", k: 1, e: "Convención: Diógenes se burlaba de la «buena cuna» (DL VI 72)." },
  { t: "Sentir afecto por quienes te cuidan.", k: 0, e: "Naturaleza (también para un cínico, los vínculos naturales importan)." },
  { t: "Seguir una moda solo porque todos la siguen.", k: 1, e: "Convención." },
  { t: "Beber agua con las manos.", k: 0, e: "Naturaleza: el niño que «le ganó en sencillez» a Diógenes (DL VI 37)." }
];
function jPhysis(z) {
  clasificar(z, PHYSIS, [{ n: "Phýsis (naturaleza)", e: "🌱", c: "var(--ok)" }, { n: "Nómos (convención)", e: "🎭", c: "var(--acento2)" }],
    { id: "physis", titulo: "Diógenes", insignia: "physis", intro: "Los cínicos querían vivir según la naturaleza (phýsis) y desenmascarar las convenciones (nómos). ¿Qué es cada cosa, según un cínico? Ojo: no todo lo convencional es malo; el ejercicio es aprender a distinguir." });
}

/* ---- 6. Pausa de ataraxía (ejercicio de respiración guiada) ---- */
const MAXIMAS = [
  ["Lo que depende de ti…", "Epicteto, Enquiridión 1"],
  ["…y lo que no depende de ti.", "Epicteto, Enquiridión 1"],
  ["Solo el tiempo es nuestro.", "Séneca, Ep. 1, 3"],
  ["El cosmos es cambio; la vida, opinión.", "Marco Aurelio IV 3"],
  ["Retírate en ti mismo.", "Marco Aurelio IV 3"],
  ["No dejes de esculpir tu propia estatua.", "Plotino, Enéadas I 6, 9"]
];
function jRespira(z) {
  const ciclos = 3, fases = [["Inhala", 4000, "in"], ["Sostén", 4000, "hold"], ["Exhala", 6000, "out"]];
  z.innerHTML = `<p class="aviso">Ejercicio de calma inspirado en los ejercicios espirituales antiguos (Pierre Hadot): respira mientras lees una máxima. Tres ciclos, menos de un minuto. Si te mareas, respira normal.</p>
  <div class="respira"><div class="ola" id="ola"><span id="fase">Toca para empezar</span></div><p class="maxima" id="max"></p><small class="muted" id="ref"></small></div>
  <button class="btn prim full" id="go">Empezar 🫁</button>`;
  const ola = $("#ola"), fase = $("#fase");
  $("#go").onclick = () => {
    $("#go").remove(); musica(false);
    let c = 0, f = 0, timer;
    const sig = () => {
      if (!document.body.contains(ola)) return clearTimeout(timer);
      if (c >= ciclos) {
        darInsignia("respira");
        z.innerHTML = `<div class="card" style="text-align:center"><div style="font-size:3rem">🌊</div><h2>Ataraxía</h2><p>«La ataraxía es la calma serena del alma» (Sexto Empírico, PH I 10). Vuelve aquí cuando lo necesites.</p></div>` + resultadoJuego("respira", 100);
        return;
      }
      const [n, ms, cls] = fases[f];
      if (f === 0) { const m = MAXIMAS[(c * 2 + Math.floor(Math.random() * 2)) % MAXIMAS.length]; $("#max").textContent = m[0]; $("#ref").textContent = m[1]; }
      fase.textContent = n; ola.className = "ola " + cls; ola.style.transitionDuration = ms + "ms";
      if (E.ajustes.sfx) try { instrumento(cls === "in" ? 392 : cls === "out" ? 294 : 330, ctx().currentTime, .9, .04); } catch { }
      f++; if (f >= fases.length) { f = 0; c++; }
      timer = setTimeout(sig, ms);
    };
    sig();
  };
}

/* ---- 7. La escalera de Plotino (procesión desde el Uno) ---- */
const ESCALERA = [
  { t: "El Uno (τὸ ἕν)", d: "Principio perfecto, más allá de todo." },
  { t: "La Inteligencia (νοῦς)", d: "Piensa las Ideas; procede del Uno." },
  { t: "El Alma (ψυχή)", d: "Procede de la Inteligencia y anima el mundo." },
  { t: "La naturaleza y los cuerpos", d: "El mundo sensible, ordenado por el Alma." },
  { t: "La materia (ὕλη)", d: "El último grado, casi sin ser: donde la luz se apaga." }
];
function jEscalera(z) {
  const sel = barajar(ESCALERA); let elegidos = [];
  const pintar = () => {
    z.innerHTML = `<p class="muted">Ordena la <b>procesión</b> desde lo más alto hasta lo más bajo, como la luz que se aleja del sol (Enéadas V 1-2).</p>
    <div class="lista-orden">${sel.map((e, k) => { const n = elegidos.indexOf(k); return `<button data-k="${k}" class="${n >= 0 ? "elegido" : ""}"><span class="num ${n >= 0 ? "" : "vacio"}">${n >= 0 ? n + 1 : "?"}</span><span>${esc(e.t)}<br><small class="muted">${esc(e.d)}</small></span></button>`; }).join("")}</div>
    <button class="btn sec peq" id="reset">Reiniciar</button>`;
    z.querySelectorAll("[data-k]").forEach(b => b.onclick = () => { const k = +b.dataset.k; if (elegidos.includes(k)) return; elegidos.push(k); sfx("tic"); if (elegidos.length === sel.length) fin(); else pintar(); });
    $("#reset").onclick = () => { elegidos = []; pintar(); };
  };
  const fin = () => {
    const bien = elegidos.filter((k, i) => sel[k] === ESCALERA[i]).length, pct = Math.round(bien / ESCALERA.length * 100);
    if (bien === ESCALERA.length) darInsignia("escalera");
    registrar("respuesta", "escalera", "Orden de la procesión", bien === ESCALERA.length);
    z.innerHTML = `<div class="card escalera">${ESCALERA.map((e, i) => `<div class="peldano" style="--i:${i}"><span class="num" style="${sel[elegidos[i]] === e ? "" : "background:var(--mal);color:#fff"}">${i + 1}</span><b>${esc(e.t)}</b></div>`).join("")}
    <p class="muted">Y el alma humana puede hacer el camino inverso: subir de los cuerpos a la Belleza, a la Inteligencia y al Uno (Enéadas I 6).</p></div>` + resultadoJuego("escalera", pct);
  };
  pintar();
}

const JUEGOS_APP = [
  { id: "control", e: "⛓️", n: "¿Depende de mí?", d: "La dicotomía de Epicteto: separa lo que controlas de lo que no.", fn: jControl },
  { id: "deseos", e: "🍞", n: "La despensa de Epicuro", d: "¿Deseo natural y necesario, natural o vano?", fn: jDespensa },
  { id: "tiktok", e: "📱", n: "¿Estoico de verdad o de TikTok?", d: "Detecta las frases que traicionan a los estoicos.", fn: jTiktok },
  { id: "miel", e: "🍯", n: "¿Fenómeno o dogma?", d: "Piensa como Sexto Empírico: lo que aparece y lo que se afirma.", fn: jMiel },
  { id: "physis", e: "🔦", n: "Phýsis o nómos", d: "Con la linterna de Diógenes: ¿naturaleza o convención?", fn: jPhysis },
  { id: "escalera", e: "🪜", n: "La escalera de Plotino", d: "Ordena la procesión desde el Uno hasta la materia.", fn: jEscalera },
  { id: "respira", e: "🫁", n: "Pausa de ataraxía", d: "Un minuto de respiración guiada con máximas antiguas.", fn: jRespira }
];
