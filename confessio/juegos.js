/* ==========================================================================
   CONFESSIO · Juegos exclusivos (el motor añade: Campanada relámpago,
   ¿Quién lo dijo?, Vocabulario, Línea del tiempo y Examen del códice).
   clasificar() y ordenar() vienen del motor común.
   ========================================================================== */

/* ---- 1. ¿Atenas o Jerusalén? (Justino, Clemente, Tertuliano) ---- */
const ATENAS = [
  { t: "«Todo lo bien dicho por cualquiera nos pertenece a los cristianos».", k: 0, e: "Justino, II Apología 13: la verdad venga de donde venga." },
  { t: "«¿Qué tienen que ver Atenas y Jerusalén?»", k: 1, e: "Tertuliano, Sobre la prescripción 7: desconfía de la filosofía." },
  { t: "La filosofía fue un pedagogo que condujo a los griegos hacia la verdad.", k: 0, e: "Clemente, Stromata I 5, 28." },
  { t: "De la filosofía griega nacen las herejías.", k: 1, e: "Tertuliano, Sobre la prescripción 7: cada filósofo inventa su doctrina." },
  { t: "Sócrates y Heráclito vivieron según el Lógos.", k: 0, e: "Justino, I Apología 46." },
  { t: "No necesitamos un cristianismo «estoico» ni «platónico».", k: 1, e: "Tertuliano rechaza mezclar la fe con escuelas filosóficas." },
  { t: "Muchas corrientes desembocan en el único río de la verdad.", k: 0, e: "Clemente, Stromata I 5." },
  { t: "Orígenes lee la Biblia con el método alegórico de los platónicos.", k: 0, e: "Usa herramientas filosóficas para leer la Escritura." },
  { t: "Pablo cita a un poeta griego, Arato, en el Areópago.", k: 0, e: "Hechos 17, 28: parte de la cultura de su público." },
  { t: "La curiosidad filosófica sobra después de conocer el Evangelio.", k: 1, e: "Es la postura de Tertuliano en Sobre la prescripción 7." },
  { t: "Agustín usa a Plotino para entender que el mal es privación.", k: 0, e: "Confesiones VII: los libros platónicos le ayudan a pensar." },
  { t: "Boecio quiere traducir a Platón y Aristóteles al latín.", k: 0, e: "El último romano quiso salvar la filosofía griega para Occidente." }
];
function jAtenas(z) {
  clasificar(z, ATENAS, [{ n: "Diálogo con la filosofía", e: "🤝", c: "#e0a526" }, { n: "Desconfianza de la filosofía", e: "🛡️", c: "#d64545" }],
    { id: "atenas", titulo: "Atenas y Jerusalén", insignia: "atenas", intro: "¿Esta idea dialoga con la filosofía griega (como Justino y Clemente) o desconfía de ella (como Tertuliano)?" });
}

/* ---- 2. ¿Qué es el tiempo? Los tres presentes (Conf. XI 20, 26) ---- */
const TIEMPOS = [
  { t: "Ver fotos de tu fiesta de quince años.", k: 0, e: "Memoria: el presente del pasado." },
  { t: "Contar los días que faltan para las vacaciones.", k: 2, e: "Expectativa: el presente del futuro." },
  { t: "Concentrarte en el balón durante un penalti.", k: 1, e: "Atención (contuitus): el presente del presente." },
  { t: "Recordar la voz de un abuelo que ya murió.", k: 0, e: "Memoria: el pasado vive en el alma." },
  { t: "Ponerte nervioso la noche antes de un examen.", k: 2, e: "Expectativa: el futuro ya te afecta ahora." },
  { t: "Escuchar con atención cada nota de una canción.", k: 1, e: "Atención: Agustín usa el ejemplo de recitar un salmo (XI 28, 38)." },
  { t: "Saber de memoria la letra de una canción vieja.", k: 0, e: "Memoria." },
  { t: "Imaginar cómo será tu vida a los 30 años.", k: 2, e: "Expectativa." },
  { t: "Mirar el atardecer sin pensar en nada más.", k: 1, e: "Atención al presente." },
  { t: "Arrepentirte de algo que dijiste ayer.", k: 0, e: "Memoria: el pasado regresa al presente del alma." },
  { t: "Esperar la respuesta de un mensaje que enviaste.", k: 2, e: "Expectativa: por eso esos minutos parecen horas." },
  { t: "Leer con atención esta misma frase.", k: 1, e: "Atención: ¡estás en el presente del presente! 😉" }
];
function jTiempo(z) {
  clasificar(z, TIEMPOS, [{ n: "Memoria (pasado)", e: "📸", c: "#9b6ae0" }, { n: "Atención (presente)", e: "👀", c: "#2e9e6a" }, { n: "Expectativa (futuro)", e: "🔮", c: "#3a6fd8" }],
    { id: "tiempo", titulo: "Los tres presentes", insignia: "tiempo", intro: "«El presente del pasado es la memoria; el del presente, la atención; el del futuro, la expectativa» (Conf. XI 20, 26). ¿Qué presente vives en cada caso?" });
}

/* ---- 3. ¿Cosa o ausencia? (privatio boni, Conf. III 7, 12) ---- */
const PRIVATIO = [
  { t: "La oscuridad.", k: 1, e: "No es una cosa: es falta de luz." },
  { t: "La luz del sol.", k: 0, e: "Es algo real que existe." },
  { t: "La ceguera.", k: 1, e: "Falta de vista en un ojo que debería ver: el ejemplo clásico de privación." },
  { t: "Un hueco en la carretera.", k: 1, e: "Es falta de carretera donde debería haberla." },
  { t: "Una mentira.", k: 1, e: "Para Agustín, es falta de verdad en lo que se dice." },
  { t: "La salud.", k: 0, e: "Es un bien real. La enfermedad sería su privación." },
  { t: "El silencio.", k: 1, e: "Es ausencia de sonido (aunque a veces es un bien 😉)." },
  { t: "Una manzana podrida.", k: 1, e: "Lo podrido es la falta de la forma sana que la manzana debería tener; la manzana en sí es buena." },
  { t: "La amistad.", k: 0, e: "Un bien real y positivo." },
  { t: "La injusticia.", k: 1, e: "Falta de justicia donde debería haberla." },
  { t: "Un árbol de peras.", k: 0, e: "Es bueno en sí. El mal estuvo en la voluntad de quien robó, no en el árbol." },
  { t: "La crueldad.", k: 1, e: "Falta de la compasión y del respeto que debería tener una voluntad." }
];
function jMal(z) {
  clasificar(z, PRIVATIO, [{ n: "Es algo (un bien)", e: "💎", c: "#2e9e6a" }, { n: "Es una ausencia (privación)", e: "🕳️", c: "#d64545" }],
    { id: "privatio", titulo: "Privatio boni", insignia: "privatio", intro: "Agustín: «el mal no es sino privación del bien» (Conf. III 7, 12). ¿Cada caso es algo real o la falta de algo que debería estar? Ojo: el debate sigue abierto en filosofía." });
}

/* ---- 4. Dos amores (De civ. Dei XIV 28) ---- */
const AMORES = [
  { t: "Hacer trampa en el examen para quedar como el mejor.", k: 0, e: "Amor de sí: ponerse en el centro aunque sea injusto." },
  { t: "Ayudar a un compañero a entender un tema, aunque nadie lo sepa.", k: 1, e: "Amor que sale de sí hacia el otro." },
  { t: "Un gobernante que cambia la ley para quedarse en el poder.", k: 0, e: "Agustín llama a esto «libido dominandi»: el deseo de dominar." },
  { t: "Perdonar a quien te ofendió.", k: 1, e: "No ponerse a uno mismo por encima de todo." },
  { t: "Publicar fotos solo para recibir likes y sentirse superior.", k: 0, e: "Amor de sí y búsqueda de gloria (gloria hominum)." },
  { t: "Donar tiempo en un comedor comunitario.", k: 1, e: "Amor que construye comunidad." },
  { t: "Humillar a alguien para ser popular.", k: 0, e: "Amor de sí hasta el desprecio de los demás." },
  { t: "Reconocer un error y pedir perdón.", k: 1, e: "Humildad: lo contrario de la soberbia, que para Agustín es la raíz de la ciudad terrena." },
  { t: "Una empresa que contamina un río porque es más barato.", k: 0, e: "Amor de sí (ganancia) por encima del bien común." },
  { t: "Cuidar a un familiar enfermo.", k: 1, e: "Amor que sale de sí." },
  { t: "Compartir tu almuerzo con alguien que no trajo.", k: 1, e: "Un pequeño ladrillo de la otra ciudad." },
  { t: "Acumular cosas solo para presumirlas.", k: 0, e: "Usar las cosas para la propia gloria." }
];
function jAmores(z) {
  clasificar(z, AMORES, [{ n: "Amor de sí (ciudad terrena)", e: "🏰", c: "#d64545" }, { n: "Amor que sale de sí (ciudad de Dios)", e: "🕊️", c: "#2e9e6a" }],
    { id: "amores", titulo: "Dos amores", insignia: "amores", intro: "«Dos amores hicieron dos ciudades» (De civ. Dei XIV 28). ¿Qué amor construye cada acción? Recuerda: las dos ciudades están mezcladas en cada persona." });
}

/* ---- 5. La rueda de la Fortuna (Boecio, Consolación II) ---- */
const RUEDA = [
  { t: "Tus seguidores en redes sociales.", k: 0, e: "La fama depende de otros: la Fortuna la da y la quita." },
  { t: "Tu honestidad.", k: 1, e: "Es un bien interior: nadie te la quita si tú no la entregas." },
  { t: "Tu celular nuevo.", k: 0, e: "Se pierde, se roba, se daña: es de la Fortuna." },
  { t: "Lo que has aprendido de verdad.", k: 1, e: "La sabiduría es tuya; Boecio la conservó incluso en la cárcel." },
  { t: "Ser el más popular del colegio.", k: 0, e: "Popularidad = fama: gira con la rueda." },
  { t: "Tu capacidad de amar y ser amigo.", k: 1, e: "Boecio: el amor que gobierna el cielo puede gobernar tu alma (II m. 8)." },
  { t: "El dinero de tu familia.", k: 0, e: "Boecio era rico y lo perdió todo." },
  { t: "Tu valentía para decir la verdad.", k: 1, e: "Boecio perdió su poder por defender a un inocente, pero no perdió su valentía." },
  { t: "Un cargo importante en el gobierno.", k: 0, e: "Boecio fue cónsul y ministro… y terminó preso." },
  { t: "Tu belleza física.", k: 0, e: "La edad y la enfermedad la cambian: es un bien de Fortuna." },
  { t: "Tu manera de enfrentar las desgracias.", k: 1, e: "«Nada es desdichado sino cuando lo crees así» (II pr. 4)." },
  { t: "Tu paz interior.", k: 1, e: "La meta de la Consolación: un bien que la Fortuna no alcanza." }
];
function jRueda(z) {
  const lista = barajar(RUEDA).slice(0, 8);
  let i = 0, bien = 0, giro = 0;
  const rueda = () => `<svg viewBox="0 0 200 200" class="rueda-svg" id="rueda" style="transform:rotate(${giro}deg)">${Array.from({ length: 8 }, (_, k) => { const a0 = k * 45 * Math.PI / 180, a1 = (k + 1) * 45 * Math.PI / 180; return `<path d="M100,100 L${100 + 92 * Math.cos(a0)},${100 + 92 * Math.sin(a0)} A92 92 0 0 1 ${100 + 92 * Math.cos(a1)},${100 + 92 * Math.sin(a1)}Z" fill="${ROSETON_COLORES[k % 5]}" stroke="#0b0912" stroke-width="3"/>`; }).join("")}<circle cx="100" cy="100" r="22" fill="#c99a3a" stroke="#0b0912" stroke-width="3"/><text x="100" y="108" text-anchor="middle" font-size="22">👑</text></svg>`;
  const paso = () => {
    if (i >= lista.length) {
      const pct = Math.round(bien / lista.length * 100);
      if (pct >= 80) darInsignia("rueda");
      z.innerHTML = resultadoJuego("rueda", pct, `<p>${bien} de ${lista.length}. «Lo que la Fortuna da, la Fortuna lo quita»: lo que es tuyo por dentro, no.</p>`);
      return;
    }
    z.innerHTML = `${i === 0 ? `<p class="aviso">Habla la Fortuna: «hacemos girar la rueda; nos gusta cambiar lo de abajo por lo de arriba» (Consolación II pr. 2). Gira y decide: ¿te lo puede quitar la Fortuna?</p>` : ""}
      <div class="progreso"><i style="width:${i / lista.length * 100}%"></i></div>
      <div class="rueda-caja"><span class="puntero">▼</span>${rueda()}</div>
      <button class="btn prim full" id="girar">Girar la rueda 🎡</button><div id="zonaR"></div>`;
    $("#girar").onclick = () => {
      $("#girar").remove(); giro += 720 + Math.floor(Math.random() * 360); $("#rueda").style.transform = `rotate(${giro}deg)`; sfx("tic");
      setTimeout(() => {
        const c = lista[i];
        $("#zonaR").innerHTML = `<div class="carta-burbuja"><span class="chip">La Fortuna trae · ${i + 1}/${lista.length}</span><p>${esc(c.t)}</p></div>
        <div class="cajas" style="grid-template-columns:repeat(2,minmax(0,1fr))"><button data-k="0" style="--c:#d64545"><span>🎡</span>Me lo puede quitar</button><button data-k="1" style="--c:#2e9e6a"><span>🛡️</span>No me lo puede quitar</button></div><div id="fb"></div>`;
        z.querySelectorAll("[data-k]").forEach(b => b.onclick = () => {
          const k = +b.dataset.k, ok = k === c.k;
          z.querySelectorAll("[data-k]").forEach(x => { x.disabled = true; if (+x.dataset.k === c.k) x.classList.add("ok-sel"); });
          if (ok) { bien++; sfx("ok"); vibrar(30); } else { b.classList.add("mal-sel"); sfx("mal"); vibrar([60, 30, 60]); }
          registrar("respuesta", "rueda", c.t, ok);
          $("#fb").innerHTML = `<div class="explica">${ok ? "✅ " : "❌ "}${esc(c.e)}</div><button class="btn full" style="margin-top:10px" id="sigR">${i + 1 >= lista.length ? "Ver resultado" : "Girar otra vez"} ➜</button>`;
          $("#sigR").onclick = () => { i++; paso(); };
        });
      }, matchMedia("(prefers-reduced-motion: reduce)").matches ? 50 : 2200);
    };
  };
  paso();
}

/* ---- 6. ¿Reino o banda? (De civ. Dei IV 4) ---- */
const PIRATA = [
  { t: "Un gobierno que cobra impuestos aprobados por ley y rinde cuentas de cómo los gasta.", k: 0, e: "Hay ley, control y fin público: poder con justicia." },
  { t: "Un grupo armado que cobra «vacunas» a los comerciantes de un barrio.", k: 1, e: "Es el ejemplo perfecto de latrocinio: fuerza sin justicia." },
  { t: "Una autoridad que impone una sanción sin avisar a la persona ni dejarla defenderse.", k: 1, e: "Sin debido proceso, la sanción se parece a un cobro arbitrario. En Colombia, el artículo 29 de la Constitución exige el debido proceso en toda actuación administrativa." },
  { t: "Un juez que escucha a las dos partes antes de decidir.", k: 0, e: "Audiatur et altera pars: escuchar a la otra parte es justicia básica." },
  { t: "Un imperio que conquista pueblos solo para quedarse con sus riquezas.", k: 1, e: "Para Agustín, es lo mismo que el pirata, pero a gran escala." },
  { t: "Una ley aprobada por el Congreso y revisada por la Corte Constitucional.", k: 0, e: "Poder sometido a reglas y a control: Estado de derecho." },
  { t: "Un funcionario que pide dinero por debajo para hacer un trámite.", k: 1, e: "Corrupción: usar el poder público como botín privado." },
  { t: "Un gobierno que respeta las decisiones de los jueces aunque no le gusten.", k: 0, e: "Someterse al derecho es lo que distingue a un reino de una banda." },
  { t: "Un dictador que cierra los periódicos que lo critican.", k: 1, e: "Poder sin límites ni justicia." },
  { t: "Un consejo estudiantil elegido que rinde cuentas a sus compañeros.", k: 0, e: "Autoridad legítima en pequeño: elegida, limitada y responsable." },
  { t: "Una pandilla que decide quién puede pasar por una calle.", k: 1, e: "Se arroga una autoridad que nadie le dio y que no busca justicia." },
  { t: "Una alcaldía que permite apelar una multa y la anula si se demuestra un error.", k: 0, e: "Hay recursos y corrección de errores: así funciona la justicia administrativa." }
];
function jPirata(z) {
  clasificar(z, PIRATA, [{ n: "Reino (poder con justicia)", e: "⚖️", c: "#2e9e6a" }, { n: "Banda (poder sin justicia)", e: "🏴‍☠️", c: "#d64545" }],
    { id: "pirata", titulo: "El pirata y Alejandro", insignia: "pirata", intro: "«Si se quita la justicia, ¿qué son los reinos sino grandes bandas de ladrones?» (De civ. Dei IV 4). Juzga cada caso como Agustín." });
}

/* ---- 7. Si me engaño, existo (De civ. Dei XI 26) ---- */
const FALLOR = [
  { t: "Los escépticos dicen: quizá te engañas en todo.", d: "Punto de partida: la duda de la Academia." },
  { t: "Supongamos que me engaño.", d: "Agustín acepta la hipótesis." },
  { t: "Pero quien no existe no puede engañarse.", d: "«qui non est, utique nec falli potest»." },
  { t: "Luego, si me engaño, existo.", d: "«si fallor, sum»." },
  { t: "Por tanto, sé con certeza que existo.", d: "Una verdad que ningún argumento escéptico derriba." },
  { t: "Y sé que lo sé, y amo existir y saberlo.", d: "Ser, conocer y amar: la tríada de De civ. Dei XI 26." }
];
function jFallor(z) {
  ordenar(z, FALLOR, { id: "fallor", insignia: "fallor", intro: "Ordena el argumento de Agustín contra los escépticos, del primer paso al último. Toca las piezas en orden.", cierre: "Mil doscientos años después, Descartes hará un camino parecido en sus Meditaciones metafísicas (1641)." });
}

const JUEGOS_APP = [
  { id: "atenas", e: "🏛️", n: "¿Atenas o Jerusalén?", d: "¿Diálogo o desconfianza hacia la filosofía griega?", fn: jAtenas },
  { id: "tiempo", e: "⏳", n: "¿Qué es el tiempo?", d: "Memoria, atención y expectativa: los tres presentes de Agustín.", fn: jTiempo },
  { id: "privatio", e: "🕳️", n: "¿Cosa o ausencia?", d: "Aprende a ver el mal como privación del bien.", fn: jMal },
  { id: "amores", e: "💞", n: "Dos amores", d: "¿Qué ciudad construye cada acción?", fn: jAmores },
  { id: "rueda", e: "🎡", n: "La rueda de la Fortuna", d: "Gira con Boecio: ¿te lo puede quitar la Fortuna?", fn: jRueda },
  { id: "pirata", e: "🏴‍☠️", n: "¿Reino o banda?", d: "El pirata y Alejandro: juzga el poder con la vara de la justicia.", fn: jPirata },
  { id: "fallor", e: "🧠", n: "Si me engaño, existo", d: "Ordena el argumento de Agustín contra los escépticos.", fn: jFallor }
];
