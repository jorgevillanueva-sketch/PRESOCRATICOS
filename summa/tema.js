/* ==========================================================================
   SUMMA · identidad de la app (textos, música, diseño). Lo lee el motor.
   Idea de diseño: la escolástica nace en las universidades medievales. SUMMA
   se ve como un manuscrito universitario: pergamino claro, tinta sepia,
   rúbricas en rojo y azul lapislázuli, letra gótica en los títulos, glosas
   en los márgenes y sellos de cera que se estampan al completar cada
   estación. Cada estación es una «quaestio»; cada reto, una «disputatio».
   ========================================================================== */
function inicial(letra = "S") {
  const hechas = ESTACIONES.filter(id => E.estaciones[id]?.hecha).length;
  const sellos = PARADAS.map((p, i) => `<span class="sello-mini ${E.estaciones[p.id]?.hecha ? "si" : ""}" title="${esc(p.nombre)}" style="--c:${SECCIONES[p.seccion].color}"></span>`).join("");
  return `<div class="iluminada" aria-label="${hechas} de ${ESTACIONES.length} quaestiones resueltas">
   <svg viewBox="0 0 120 120" class="capitular" aria-hidden="true">
    <rect x="4" y="4" width="112" height="112" rx="6" fill="#1f4e9e" stroke="#7a5a1c" stroke-width="3"/>
    <rect x="11" y="11" width="98" height="98" rx="3" fill="none" stroke="#c9a13b" stroke-width="1.5" stroke-dasharray="3 2"/>
    <g fill="none" stroke="#b3261e" stroke-width="2.2" stroke-linecap="round" opacity=".9"><path d="M18 100 C30 80 20 60 34 48"/><path d="M102 20 C90 40 100 60 86 72"/><circle cx="24" cy="26" r="6"/><circle cx="96" cy="94" r="6"/></g>
    <text x="60" y="88" text-anchor="middle" font-family="Grenze Gotisch,serif" font-weight="700" font-size="80" fill="#e6c25a" stroke="#7a5a1c" stroke-width="1.5">${letra}</text>
   </svg>
   <div class="sellos-fila">${sellos}</div></div>`;
}
const TEMA = {
  app: "summa", carpeta: "summa", nombre: "SUMMA", sigla: "S",
  sub: "Escolástica · tres culturas · universidad",
  original: "fides quaerens intellectum",
  intro: "De Anselmo a Ockham, pasando por Eloísa, Averroes, Maimónides y Tomás de Aquino: <b>14 quaestiones</b> sobre la gran pregunta medieval, cómo se llevan la fe y la razón. Chats, textos en <b>latín</b>, juegos de disputa y un sello de cera por cada estación.",
  botonEntrar: "Matricularme en la universidad 🎓",
  placeholderApodo: "Ej.: BueyMudo",
  enLinea: "disputando desde el siglo XIII",
  carteroMin: 4,
  fraseDia: "🖋️ Auctoritas del día",
  pasoOriginal: { e: "📜", n: "Auctoritas", ir: "Leer las fuentes 📜" },
  avisoOriginal: "📜 Frases auténticas en <b>latín</b>, con su cita exacta, como se hacía en la universidad medieval: cada argumento se apoya en una <b>auctoritas</b> (un texto con autoridad). Toca <b>«Descifrar»</b> para ver la traducción. Los autores que escribieron en árabe se dan en traducción, y se indica.",
  notaVoz: "La voz del teléfono lee el latín con voz italiana: sirve para «oír» el texto, no reproduce la pronunciación medieval.",
  avisoQuien: "Lee la frase en latín, con su traducción, y elige quién la escribió.",
  lenguas: {
    la: { tts: "it-IT", n: "latín", corto: "Latín" },
    ar: { tts: "ar-SA", n: "árabe", corto: "Árabe" },
    he: { tts: "he-IL", n: "hebreo", corto: "Hebreo" },
    es: { tts: "es-ES", n: "español", corto: "Español" }
  },
  vidas: ["🕯️", "💨"],
  confeti: ["#b3261e", "#1f4e9e", "#c9a13b", "#2f6b3a", "#6b3fa0", "#efe3c8"],
  musica: { nombre: "Organum", timbre: "organo", base: 261.6, pulso: 0.75,
    escala: [196, 220, 261.6, 293.7, 329.6, 392, 440, 523.3], /* quintas y cuartas paralelas: sabor del organum de Notre Dame */
    melodia: [2, 3, 4, null, 3, 2, 1, null, 2, null, 4, 5, 4, 3, 2, null], bajo: [0, 0, 3, 3, 0, 0, 2, 2] },
  ruta: {
    titulo: "📚 Las quaestiones",
    intro: "Recorre la Edad Media como un estudiante de la universidad: cada estación es una <i>quaestio</i>, y al resolverla se estampa su sello de cera.",
    cabecera: (S, id) => `<div class="rubrica" style="--c:${S.color}"><span class="cap">${esc(S.nombre[0])}</span><div><b>${esc(S.nombre)}</b><small>${esc(S.lema || "")}</small></div></div>`
  },
  fondosHistoria: (c) => [`linear-gradient(160deg,${c},#3b2a14)`, "linear-gradient(160deg,#b3261e,#5a120d)", "linear-gradient(160deg,#1f4e9e,#0f2650)", "linear-gradient(160deg,#2f6b3a,#14321b)"],
  iconosHistoria: ["", "📜", "💡"],
  examen: { id: "examen", e: "🎓", n: "Examen de licentia docendi", intro: "¿Obtendrás la licencia para enseñar en la universidad?" },
  juegosBase: { arena: { e: "🔔", n: "Campana de la Sorbona" } },
  notaCronos: "Algunas fechas son aproximadas o discutidas (por ejemplo, la fundación de la Universidad de Bolonia, tradicionalmente en 1088, o la redacción del Proslogion, hacia 1077-1078).",
  certificado: {
    titulo: "Licentia docendi", l: "la",
    texto: "resolvió las catorce quaestiones de la escolástica —de Anselmo a Ockham, pasando por las tres culturas de Córdoba y Toledo— y superó la disputa final",
    o: "gratia non tollat naturam, sed perficiat", es: "La gracia no destruye la naturaleza, sino que la perfecciona", ref: "Tomás de Aquino, Suma teológica I, q. 1, a. 8, ad 2"
  },
  glosario: {
    titulo: "Glosario escolástico", corto: "Glosario", icono: "📖",
    intro: "{n} palabras latinas, árabes y hebreas de la escolástica. <b>Toca una ficha</b> para descubrir qué significa, cómo se lee y por qué importa. No necesitas saber latín.",
    ejemploBusca: "ley, esencia, universal…",
    filtros: [["estudio", "Universidad y Anselmo", "#b3261e"], ["paris", "París del siglo XII", "#6b3fa0"], ["tres", "Tres culturas", "#2f6b3a"], ["tomas", "Tomás de Aquino", "#1f4e9e"], ["otono", "Ockham", "#9a6a12"]]
  },
  mapa: {
    titulo: "El mapa de la escolástica", corto: "Mapa", alto: 62,
    intro: "Esquema de Europa y el Mediterráneo con posiciones aproximadas (no es un mapa a escala). Toca un lugar.",
    nota: "La filosofía medieval viajó de <b>Bagdad</b> a <b>Córdoba</b> y <b>Toledo</b>, y de allí a <b>París</b> y <b>Oxford</b>. Musulmanes, judíos y cristianos leyeron y comentaron a Aristóteles: sin esa cadena de traductores, no habría escolástica.",
    fondo: `<defs><pattern id="rayado" width="2" height="2" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><line x1="0" y1="0" x2="0" y2="2" stroke="#1f4e9e" stroke-opacity=".18" stroke-width=".35"/></pattern></defs><rect width="100" height="62" fill="#efe3c8"/><polygon points="7.3,44.3 9.3,42.7 15.0,40.7 16.0,36.5 20.3,32.3 22.0,30.1 25.7,28.1 28.8,27.2 31.5,25.7 33.8,27.7 35.2,30.1 37.2,31.7 40.5,33.7 42.7,35.4 42.8,39.9 44.3,38.8 45.3,34.3 47.5,35.2 44.8,33.0 43.2,31.2 39.2,27.5 37.2,23.5 39.7,23.0 40.8,23.9 44.0,27.7 46.8,29.7 49.0,32.6 49.2,34.3 50.0,36.3 51.2,37.6 52.8,39.4 52.7,42.5 54.2,43.4 55.3,43.4 55.0,41.0 56.2,40.1 56.7,39.4 54.8,36.8 54.8,34.1 57.3,33.4 59.2,33.4 60.7,35.2 61.3,36.8 61.8,39.0 62.3,42.1 64.0,43.0 67.8,42.3 70.0,43.2 74.3,42.5 77.0,43.0 76.3,45.4 75.8,48.9 75.0,51.4 74.0,54.2 70.5,54.7 66.5,54.9 62.0,54.5 56.7,52.9 53.3,51.2 50.2,52.9 48.3,56.9 41.8,52.3 38.7,51.2 33.5,48.9 35.2,46.1 33.7,42.5 35.0,41.8 33.0,41.4 29.7,42.3 21.7,42.5 15.7,44.9 11.8,45.8 7.0,44.7" fill="#c9d9e6"/><polygon points="7.3,44.3 9.3,42.7 15.0,40.7 16.0,36.5 20.3,32.3 22.0,30.1 25.7,28.1 28.8,27.2 31.5,25.7 33.8,27.7 35.2,30.1 37.2,31.7 40.5,33.7 42.7,35.4 42.8,39.9 44.3,38.8 45.3,34.3 47.5,35.2 44.8,33.0 43.2,31.2 39.2,27.5 37.2,23.5 39.7,23.0 40.8,23.9 44.0,27.7 46.8,29.7 49.0,32.6 49.2,34.3 50.0,36.3 51.2,37.6 52.8,39.4 52.7,42.5 54.2,43.4 55.3,43.4 55.0,41.0 56.2,40.1 56.7,39.4 54.8,36.8 54.8,34.1 57.3,33.4 59.2,33.4 60.7,35.2 61.3,36.8 61.8,39.0 62.3,42.1 64.0,43.0 67.8,42.3 70.0,43.2 74.3,42.5 77.0,43.0 76.3,45.4 75.8,48.9 75.0,51.4 74.0,54.2 70.5,54.7 66.5,54.9 62.0,54.5 56.7,52.9 53.3,51.2 50.2,52.9 48.3,56.9 41.8,52.3 38.7,51.2 33.5,48.9 35.2,46.1 33.7,42.5 35.0,41.8 33.0,41.4 29.7,42.3 21.7,42.5 15.7,44.9 11.8,45.8 7.0,44.7" fill="url(#rayado)" stroke="#1f4e9e" stroke-opacity=".45" stroke-width=".25"/><polygon points="65.0,32.8 63.5,31.9 62.5,29.9 63.2,28.3 64.3,26.1 66.0,23.7 67.8,21.0 70.8,21.9 72.5,25.5 75.5,24.6 77.5,23.7 79.7,25.0 82.8,27.5 86.0,31.9 82.8,33.2 79.8,33.4 77.2,32.6 75.3,31.0 72.2,31.0 69.7,32.1" fill="#c9d9e6"/><polygon points="65.0,32.8 63.5,31.9 62.5,29.9 63.2,28.3 64.3,26.1 66.0,23.7 67.8,21.0 70.8,21.9 72.5,25.5 75.5,24.6 77.5,23.7 79.7,25.0 82.8,27.5 86.0,31.9 82.8,33.2 79.8,33.4 77.2,32.6 75.3,31.0 72.2,31.0 69.7,32.1" fill="url(#rayado)" stroke="#1f4e9e" stroke-opacity=".45" stroke-width=".25"/><polygon points="0.0,62.0 0.7,57.8 0.3,54.2 2.5,50.3 5.3,48.5 6.8,44.7 6.2,43.0 4.3,41.6 1.8,42.1 2.0,38.3 0.8,37.6 2.0,33.4 1.8,30.8 1.2,28.3 3.3,27.2 7.0,27.5 10.3,27.7 13.7,27.9 14.7,21.7 12.5,19.3 9.0,16.8 14.0,16.2 14.5,13.9 17.0,14.2 19.3,11.3 20.8,10.8 23.7,8.9 24.7,6.6 28.3,5.3 31.0,4.4 30.8,1.1 30.3,0.0 0.0,0.0" fill="#c9d9e6"/><polygon points="0.0,62.0 0.7,57.8 0.3,54.2 2.5,50.3 5.3,48.5 6.8,44.7 6.2,43.0 4.3,41.6 1.8,42.1 2.0,38.3 0.8,37.6 2.0,33.4 1.8,30.8 1.2,28.3 3.3,27.2 7.0,27.5 10.3,27.7 13.7,27.9 14.7,21.7 12.5,19.3 9.0,16.8 14.0,16.2 14.5,13.9 17.0,14.2 19.3,11.3 20.8,10.8 23.7,8.9 24.7,6.6 28.3,5.3 31.0,4.4 30.8,1.1 30.3,0.0 0.0,0.0" fill="url(#rayado)" stroke="#1f4e9e" stroke-opacity=".45" stroke-width=".25"/><polygon points="33.3,0.0 34.7,3.5 37.5,3.8 40.3,4.7 43.3,3.8 47.5,2.7 51.7,1.6 52.0,0.0" fill="#c9d9e6"/><polygon points="33.3,0.0 34.7,3.5 37.5,3.8 40.3,4.7 43.3,3.8 47.5,2.7 51.7,1.6 52.0,0.0" fill="url(#rayado)" stroke="#1f4e9e" stroke-opacity=".45" stroke-width=".25"/><polygon points="71.0,57.8 72.3,62.0 75.0,62.0 74.3,58.9" fill="#c9d9e6"/><polygon points="71.0,57.8 72.3,62.0 75.0,62.0 74.3,58.9" fill="url(#rayado)" stroke="#1f4e9e" stroke-opacity=".45" stroke-width=".25"/><polygon points="96.7,57.6 100.0,59.3 100.0,62.0 97.5,62.0 96.5,58.7" fill="#c9d9e6"/><polygon points="96.7,57.6 100.0,59.3 100.0,62.0 97.5,62.0 96.5,58.7" fill="url(#rayado)" stroke="#1f4e9e" stroke-opacity=".45" stroke-width=".25"/><polygon points="37.3,40.3 39.0,39.4 42.7,39.2 41.8,42.7 40.5,42.1 37.7,40.7" fill="#efe3c8" stroke="#1f4e9e" stroke-opacity=".5" stroke-width=".25"/><polygon points="30.3,33.2 33.0,33.0 32.7,37.4 30.7,37.6" fill="#efe3c8" stroke="#1f4e9e" stroke-opacity=".5" stroke-width=".25"/><polygon points="31.0,29.0 32.3,28.8 32.5,32.1 31.3,31.9" fill="#efe3c8" stroke="#1f4e9e" stroke-opacity=".5" stroke-width=".25"/><polygon points="55.8,45.2 60.5,45.8 60.2,46.5 56.0,46.1" fill="#efe3c8" stroke="#1f4e9e" stroke-opacity=".5" stroke-width=".25"/><polygon points="70.5,46.3 74.3,44.9 73.2,46.7 71.0,47.2" fill="#efe3c8" stroke="#1f4e9e" stroke-opacity=".5" stroke-width=".25"/><polygon points="7.2,13.1 11.7,12.0 19.0,10.6 19.5,7.3 17.0,5.5 16.3,3.3 14.0,0.9 13.3,0.0 6.7,0.0 8.3,2.2 11.7,2.7 11.3,5.8 9.2,6.0 9.7,8.4 8.0,9.5 11.3,10.2" fill="#efe3c8" stroke="#1f4e9e" stroke-opacity=".5" stroke-width=".25"/><polygon points="6.7,8.6 6.3,6.0 6.7,4.4 4.2,1.8 0.0,4.0 0.0,9.7 3.3,9.7" fill="#efe3c8" stroke="#1f4e9e" stroke-opacity=".5" stroke-width=".25"/><polyline points="66.0,23.7 63.3,26.6 56.7,27.2 50.8,24.8 48.3,22.6 48.3,18.8 45.2,17.5 44.0,17.3 39.2,16.6 35.8,16.4 33.3,16.8 30.8,17.9" fill="none" stroke="#1f4e9e" stroke-opacity=".5" stroke-width=".45"/><polyline points="90.7,50.3 88.7,46.5 90.0,48.9 92.5,52.0 95.8,56.2 96.7,57.6" fill="none" stroke="#1f4e9e" stroke-opacity=".5" stroke-width=".45"/><text x="21.7" y="38.5" font-size="2.4" fill="#1f4e9e" font-style="italic" opacity=".8">Mare Nostrum</text><text x="1.0" y="19.9" font-size="2.3" fill="#1f4e9e" font-style="italic" opacity=".8">Oceanus</text><text x="67.5" y="27.5" font-size="1.9" fill="#1f4e9e" font-style="italic" opacity=".8">Pontus</text>`
  },
  notaFuentes: `<p><b>Cómo se citan estas fuentes.</b> La <i>Suma teológica</i> de Tomás de Aquino por parte, cuestión (q.) y artículo (a.): <i>I-II, q. 94, a. 2</i> es la «primera de la segunda» parte, cuestión 94, artículo 2; «ad 2» es la respuesta a la segunda objeción. Anselmo, <i>Proslogion</i>, por capítulo. Las cartas de Eloísa y Abelardo por número de carta.</p>
  <p>El latín de Tomás se cotejó con el texto de la edición Leonina en aquinas.cc y en la Bibliothek der Kirchenväter (Universidad de Friburgo); el de Anselmo, con la edición de F. S. Schmitt (transcripción del Proslogion 2 en la Universidad de Stanford); el de Eloísa, con J. T. Muckle (<i>Mediaeval Studies</i> 15, 1953) en el proyecto Epistolae de la Universidad de Columbia. Avicena, Averroes y Maimónides escribieron en árabe: damos <b>resúmenes en español</b> de pasajes muy estudiados, sin comillas, y lo indicamos. Las traducciones son versiones didácticas propias. Los chats presentan las ideas de forma divertida: lo que «dicen» los personajes resume los pasajes citados.</p>`,
  introDiario: "En la universidad medieval se aprendía discutiendo. Escribe tu propia <i>quaestio</i>: qué piensas, <b>por qué</b> y qué te objetarían. Tu profe lee tus reflexiones.",
  heroArte: () => inicial("S"),
  tiles: () => `<div class="grid2">
   <div class="card click tile t-disputa" onclick="ir('#/j/disputatio')"><div class="emo">⚔️</div><h3>Disputatio</h3><div class="muted">Arma un artículo de Tomás</div></div>
   <div class="card click tile t-ley" onclick="ir('#/j/ley')"><div class="emo">⚖️</div><h3>¿Ley o violencia?</h3><div class="muted">Juzga con Tomás</div></div>
   <div class="card click tile t-navaja" onclick="ir('#/j/navaja')"><div class="emo">🪒</div><h3>La navaja de Ockham</h3><div class="muted">Corta lo que sobra</div></div>
   <div class="card click tile t-rank" onclick="ir('#/ranking')"><div class="emo">🤝</div><h3>Mi equipo</h3><div class="muted">Tu grupo ${esc(E.perfil.grupo)}</div></div>
  </div>`
};
