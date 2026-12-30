/* ==========================================================================
   TABULA RASA · identidad de la app (textos, música, diseño). Lo lee el motor.
   Idea de diseño: el GABINETE DE LA ROYAL SOCIETY. Papel de trapo color
   crema, tinta sepia, etiquetas de especímenes atadas con hilo y la letra
   IM Fell (copia de los tipos que imprimieron libros ingleses del XVII).
   En el inicio, una lente de microscopio muestra las «células» del corcho
   que Robert Hooke dibujó en su Micrographia (1665): cada estación es una
   celda que se llena de color cuando la experiencia la «escribe».
   ========================================================================== */
function lenteHooke(tam = 240) {
  const n = PARADAS.length, cx = 120, cy = 118, r = 21, w = Math.sqrt(3) * r, filas = [2, 3, 4, 3, 2];
  const centros = []; filas.forEach((k, f) => { for (let j = 0; j < k; j++) centros.push([cx + (j - (k - 1) / 2) * w, cy + (f - 2) * 1.5 * r]); });
  const hex = (x, y, s) => Array.from({ length: 6 }, (_, k) => { const a = Math.PI / 3 * k + Math.PI / 6; return `${(x + s * Math.cos(a)).toFixed(1)},${(y + s * Math.sin(a)).toFixed(1)}`; }).join(" ");
  const celdas = PARADAS.map((p, i) => {
    const [x, y] = centros[i], h = E.estaciones[p.id]?.hecha, c = SECCIONES[p.seccion].color;
    return `<polygon points="${hex(x, y, r - 1.2)}" fill="${h ? c : "#efe2c4"}" fill-opacity="${h ? .88 : 1}" stroke="#5a4630" stroke-width="${h ? 2 : 1.4}" stroke-linejoin="round" class="${h ? "luz" : ""}"><title>${esc(p.nombre)}</title></polygon>
     ${h ? `<text x="${x.toFixed(1)}" y="${(y + 5.5).toFixed(1)}" text-anchor="middle" font-size="16">${p.emoji}</text>` : `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="1.6" fill="#5a4630" opacity=".35"/>`}`;
  }).join("");
  const hechas = ESTACIONES.filter(id => E.estaciones[id]?.hecha).length;
  return `<svg class="lente" viewBox="0 0 240 240" width="${tam}" height="${tam}" role="img" aria-label="${hechas} de ${n} estaciones completadas">
   <defs><radialGradient id="vig" cx="50%" cy="45%" r="55%"><stop offset="60%" stop-color="#f8efda"/><stop offset="100%" stop-color="#cdb98f"/></radialGradient>
   <clipPath id="cl"><circle cx="${cx}" cy="${cy}" r="96"/></clipPath></defs>
   <circle cx="${cx}" cy="${cy}" r="112" fill="#a8823f"/><circle cx="${cx}" cy="${cy}" r="112" fill="none" stroke="#5a4630" stroke-width="2"/>
   <circle cx="${cx}" cy="${cy}" r="104" fill="#c9a35a" stroke="#5a4630" stroke-width="1.2"/>
   <circle cx="${cx}" cy="${cy}" r="96" fill="url(#vig)" stroke="#5a4630" stroke-width="1.6"/>
   <g clip-path="url(#cl)"><g stroke="#5a4630" stroke-width=".5" opacity=".18">${Array.from({ length: 24 }, (_, k) => `<line x1="${k * 10}" y1="0" x2="${k * 10 - 60}" y2="240"/>`).join("")}</g>${celdas}</g>
   <text x="${cx}" y="226" text-anchor="middle" font-family="'IM Fell English',serif" font-style="italic" font-size="10.5" fill="#2b2118">Schem. XI · Micrographia</text>
   <g transform="translate(206 30)"><circle r="20" fill="#2b2118"/><text y="6" text-anchor="middle" font-family="'IM Fell English',serif" font-size="17" fill="#f6efe0">${hechas}</text><text y="15" text-anchor="middle" font-family="'Libre Franklin',sans-serif" font-size="6" fill="#e7dcc4">DE ${n}</text></g>
  </svg>`;
}
const TEMA = {
  app: "tabularasa", carpeta: "tabularasa", nombre: "TABULA RASA", sigla: "T",
  sub: "Empirismo · siglos XVII y XVIII",
  original: "nihil est in intellectu quod non prius fuerit in sensu",
  intro: "Bacon caza los ídolos de la mente, Hobbes imagina un monstruo llamado Estado, Locke dice que nacemos como un papel en blanco, Berkeley pregunta si existe lo que nadie ve y Hume se atreve a dudar de que el sol salga mañana. <b>14 estaciones</b> con textos en <b>inglés y latín</b>, chats, experimentos y retos.",
  botonEntrar: "Abrir el gabinete 🔬",
  placeholderApodo: "Ej.: AbejaDeBacon",
  enLinea: "observando, experimentando y dudando",
  carteroMin: 4,
  fraseDia: "🏷️ Espécimen del día",
  pasoOriginal: { e: "🏷️", n: "Textos", ir: "Ver los textos 🏷️" },
  avisoOriginal: "🏷️ Frases auténticas en <b>inglés y latín</b>, con su cita exacta, como especímenes con su etiqueta. Toca <b>«Descifrar»</b> para ver la traducción. Cuando no pudimos cotejar un texto, damos un <b>resumen en español</b> y lo decimos: los empiristas solo creían lo que podían comprobar.",
  notaVoz: "La voz del teléfono lee el inglés con acento británico actual y el latín con voz italiana: sirven para «oír» el texto, no reproducen la pronunciación del siglo XVII.",
  avisoQuien: "Lee la frase original, con su traducción, y elige quién la escribió.",
  lenguas: {
    en: { tts: "en-GB", n: "inglés", corto: "Inglés" },
    la: { tts: "it-IT", n: "latín", corto: "Latín" },
    es: { tts: "es-ES", n: "español", corto: "Español" }
  },
  vidas: ["🐝", "🕸️"],
  confeti: ["#b5532a", "#2e4a7d", "#3f6b3a", "#7a3b6b", "#c9a35a", "#2b2118"],
  musica: { nombre: "Air inglés", timbre: "laud", base: 293.7, pulso: 0.5,
    escala: [196, 220, 246.9, 261.6, 293.7, 329.6, 349.2, 392], /* sol mixolidio, al estilo de las danzas inglesas del XVII */
    melodia: [4, 5, 6, 7, 6, 4, null, 3, 4, 2, 1, null, 4, 6, 7, 6, 5, 4, 3, null], bajo: [0, 0, 3, 3, 4, 4, 0, 0, 4, 0] },
  ruta: {
    titulo: "🔬 Las estaciones",
    intro: "Cuatro vitrinas del gabinete. Cada estación es un espécimen con su etiqueta; al completarlas, se llenan de color las celdas del corcho en la lente del inicio.",
    cabecera: (S, id) => `<div class="vitrina" style="--c:${S.color}"><span class="hilo"></span><small>Vitrina ${["experimento", "poder", "mente", "hume"].indexOf(id) + 1}</small><b>${esc(S.nombre)}</b><i>${esc(S.lema || "")}</i></div>`
  },
  fondosHistoria: (c) => [`linear-gradient(135deg,${c},#2b2118)`, "linear-gradient(135deg,#7a5a3a,#2b2118)", "linear-gradient(135deg,#2e4a7d,#141f36)", "linear-gradient(135deg,#3f6b3a,#1a2d18)"],
  iconosHistoria: ["", "🏷️", "💡"],
  examen: { id: "examen", e: "🎓", n: "Examen de la Royal Society", intro: "Nullius in verba: no aceptes nada por la palabra de nadie. Demuéstralo con la experiencia." },
  juegosBase: { arena: { e: "🔔", n: "Sesión de la Royal Society" } },
  notaCronos: "El Ensayo de Locke salió a la venta a finales de 1689, aunque su portada dice 1690. El Tratado de Hume se publicó en dos entregas: libros I y II en 1739, libro III en 1740.",
  certificado: {
    titulo: "Diploma de empirista", l: "la",
    texto: "recorrió las catorce estaciones del empirismo —de Bacon y Hobbes a Locke, Berkeley y Hume, con Margaret Cavendish, Newton y el problema de Molyneux— y superó el examen final",
    o: "Nullius in verba", es: "En palabras de nadie (no aceptar nada solo por autoridad)", ref: "Lema de la Royal Society de Londres (1663), tomado de Horacio, Epístolas I 1 14"
  },
  glosario: {
    titulo: "Glosario de la experiencia", corto: "Glosario", icono: "📖",
    intro: "{n} palabras latinas e inglesas del empirismo. <b>Toca una etiqueta</b> para descubrir qué significa, cómo se lee y por qué importa hoy.",
    ejemploBusca: "tabula rasa, custom, ídolos…",
    filtros: [["experimento", "Experiencia", "#b5532a"], ["poder", "Poder", "#2e4a7d"], ["mente", "Mente", "#3f6b3a"], ["hume", "Hume", "#7a3b6b"]]
  },
  mapa: {
    titulo: "La carta del Almirantazgo", corto: "Mapa", alto: 115,
    intro: "Esquema de las Islas Británicas y la costa vecina (no es un mapa exacto). Toca un lugar.",
    nota: "El empirismo es, sobre todo, <b>británico</b>: inglés (Bacon, Hobbes, Locke, Newton), irlandés (Berkeley, Molyneux) y escocés (Hume). Pero se alimentó del <b>exilio</b>: Hobbes y Cavendish en París, Locke en los Países Bajos, y Hume escribiendo en La Flèche.",
    fondo: `<rect width="100" height="115" fill="#e7dcc4"/><line x1="0" y1="0" x2="100" y2="0" stroke="#2b2118" stroke-opacity=".05" stroke-width=".25"/><line x1="0" y1="6" x2="100" y2="6" stroke="#2b2118" stroke-opacity=".05" stroke-width=".25"/><line x1="0" y1="12" x2="100" y2="12" stroke="#2b2118" stroke-opacity=".05" stroke-width=".25"/><line x1="0" y1="18" x2="100" y2="18" stroke="#2b2118" stroke-opacity=".05" stroke-width=".25"/><line x1="0" y1="24" x2="100" y2="24" stroke="#2b2118" stroke-opacity=".05" stroke-width=".25"/><line x1="0" y1="30" x2="100" y2="30" stroke="#2b2118" stroke-opacity=".05" stroke-width=".25"/><line x1="0" y1="36" x2="100" y2="36" stroke="#2b2118" stroke-opacity=".05" stroke-width=".25"/><line x1="0" y1="42" x2="100" y2="42" stroke="#2b2118" stroke-opacity=".05" stroke-width=".25"/><line x1="0" y1="48" x2="100" y2="48" stroke="#2b2118" stroke-opacity=".05" stroke-width=".25"/><line x1="0" y1="54" x2="100" y2="54" stroke="#2b2118" stroke-opacity=".05" stroke-width=".25"/><line x1="0" y1="60" x2="100" y2="60" stroke="#2b2118" stroke-opacity=".05" stroke-width=".25"/><line x1="0" y1="66" x2="100" y2="66" stroke="#2b2118" stroke-opacity=".05" stroke-width=".25"/><line x1="0" y1="72" x2="100" y2="72" stroke="#2b2118" stroke-opacity=".05" stroke-width=".25"/><line x1="0" y1="78" x2="100" y2="78" stroke="#2b2118" stroke-opacity=".05" stroke-width=".25"/><line x1="0" y1="84" x2="100" y2="84" stroke="#2b2118" stroke-opacity=".05" stroke-width=".25"/><line x1="0" y1="90" x2="100" y2="90" stroke="#2b2118" stroke-opacity=".05" stroke-width=".25"/><line x1="0" y1="96" x2="100" y2="96" stroke="#2b2118" stroke-opacity=".05" stroke-width=".25"/><line x1="0" y1="102" x2="100" y2="102" stroke="#2b2118" stroke-opacity=".05" stroke-width=".25"/><line x1="0" y1="108" x2="100" y2="108" stroke="#2b2118" stroke-opacity=".05" stroke-width=".25"/><line x1="0" y1="114" x2="100" y2="114" stroke="#2b2118" stroke-opacity=".05" stroke-width=".25"/><polygon points="31.2,85.3 40.0,82.4 47.1,79.4 57.1,78.5 66.5,78.5 72.9,74.6 70.0,71.1 74.1,65.3 75.0,59.9 70.0,57.0 66.5,55.6 65.3,50.7 62.4,45.8 57.6,40.9 55.3,31.2 52.4,28.3 49.4,26.8 48.2,24.4 50.0,21.4 54.1,12.7 52.4,10.7 43.5,10.7 41.2,7.8 46.5,1.9 35.3,1.9 33.5,5.8 31.2,12.7 31.8,18.5 28.2,21.4 31.8,24.4 32.9,29.2 30.0,34.1 35.9,37.0 34.7,40.4 38.8,38.5 45.3,37.5 44.1,42.9 47.1,47.3 47.1,52.6 37.6,53.6 40.6,57.5 36.5,59.0 40.6,63.3 33.5,67.7 41.2,70.2 47.1,71.1 44.1,74.1 37.6,75.5 32.9,79.9" fill="#f6efe0" stroke="#2b2118" stroke-opacity=".75" stroke-width=".3" stroke-linejoin="round"/><polygon points="31.2,85.3 40.0,82.4 47.1,79.4 57.1,78.5 66.5,78.5 72.9,74.6 70.0,71.1 74.1,65.3 75.0,59.9 70.0,57.0 66.5,55.6 65.3,50.7 62.4,45.8 57.6,40.9 55.3,31.2 52.4,28.3 49.4,26.8 48.2,24.4 50.0,21.4 54.1,12.7 52.4,10.7 43.5,10.7 41.2,7.8 46.5,1.9 35.3,1.9 33.5,5.8 31.2,12.7 31.8,18.5 28.2,21.4 31.8,24.4 32.9,29.2 30.0,34.1 35.9,37.0 34.7,40.4 38.8,38.5 45.3,37.5 44.1,42.9 47.1,47.3 47.1,52.6 37.6,53.6 40.6,57.5 36.5,59.0 40.6,63.3 33.5,67.7 41.2,70.2 47.1,71.1 44.1,74.1 37.6,75.5 32.9,79.9" fill="none" stroke="#2b2118" stroke-opacity=".18" stroke-width="1.4" stroke-linejoin="round" transform="translate(0 0)"/><polygon points="29.4,64.8 28.8,56.5 28.2,50.7 31.8,43.9 29.4,37.0 21.8,33.6 15.9,36.1 14.1,43.9 5.9,44.8 6.5,52.6 10.6,56.5 6.5,64.3 4.1,67.2 8.2,71.1 16.5,68.7 23.5,65.3" fill="#f6efe0" stroke="#2b2118" stroke-opacity=".75" stroke-width=".3" stroke-linejoin="round"/><polygon points="29.4,64.8 28.8,56.5 28.2,50.7 31.8,43.9 29.4,37.0 21.8,33.6 15.9,36.1 14.1,43.9 5.9,44.8 6.5,52.6 10.6,56.5 6.5,64.3 4.1,67.2 8.2,71.1 16.5,68.7 23.5,65.3" fill="none" stroke="#2b2118" stroke-opacity=".18" stroke-width="1.4" stroke-linejoin="round" transform="translate(0 0)"/><polygon points="51.8,112.6 47.1,109.6 38.8,107.2 36.5,101.4 41.2,98.4 47.1,97.5 52.9,98.9 55.3,98.9 53.5,88.7 57.4,89.2 58.2,92.1 65.9,91.1 65.9,88.7 73.5,84.8 74.1,77.0 79.4,75.0 85.9,72.6 88.2,67.2 91.2,62.4 92.6,57.0 94.7,53.1 100.0,52.1 102.9,51.7 102.9,119.9 51.2,119.9" fill="#f6efe0" stroke="#2b2118" stroke-opacity=".75" stroke-width=".3" stroke-linejoin="round"/><polygon points="51.8,112.6 47.1,109.6 38.8,107.2 36.5,101.4 41.2,98.4 47.1,97.5 52.9,98.9 55.3,98.9 53.5,88.7 57.4,89.2 58.2,92.1 65.9,91.1 65.9,88.7 73.5,84.8 74.1,77.0 79.4,75.0 85.9,72.6 88.2,67.2 91.2,62.4 92.6,57.0 94.7,53.1 100.0,52.1 102.9,51.7 102.9,119.9 51.2,119.9" fill="none" stroke="#2b2118" stroke-opacity=".18" stroke-width="1.4" stroke-linejoin="round" transform="translate(0 0)"/><text x="76.5" y="31.2" font-size="2.2" fill="#2e4a7d" font-style="italic" opacity=".8">Mare Germanicum</text><text x="2.4" y="89.7" font-size="2.1" fill="#2e4a7d" font-style="italic" opacity=".8">Oceanus Atlanticus</text><text x="31.8" y="47.8" font-size="1.7" fill="#2e4a7d" font-style="italic" opacity=".8">Mare Hibernicum</text><text x="55.3" y="85.8" font-size="1.6" fill="#2e4a7d" font-style="italic" opacity=".8">Fretum Gallicum</text><g transform="translate(6 108)"><rect width="8.25" height="1" fill="#2b2118"/><rect x="8.25" width="8.25" height="1" fill="none" stroke="#2b2118" stroke-width=".25"/><text y="-1" font-size="1.7" fill="#2b2118">0</text><text x="16.5" y="-1" font-size="1.7" fill="#2b2118" text-anchor="end">≈ 200 km</text></g>`
  },
  notaFuentes: `<p><b>Cómo se cotejaron estas fuentes.</b> El latín de Bacon con Logic Museum; el de Newton con el texto de 1713 de isaacnewton.ca. El Leviatán de Hobbes con el Internet Modern History Sourcebook (Fordham), en <b>ortografía modernizada</b> (el original de 1651 escribe «warre», «poore»…). Locke con los extractos de Hanover College y con marxists.org; Berkeley con el CELT de University College Cork; Hume con <b>Hume Texts Online</b> (davidhume.org), cuya numeración (T = Tratado, E = Investigación) usamos.</p>
  <p>Cuando no pudimos cotejar el original (Margaret Cavendish, la Carta sobre la tolerancia, las cualidades primarias y secundarias, el problema de Molyneux, «homo homini lupus», la carta de Newton a Hooke), damos un <b>resumen en español</b> y lo indicamos. Las traducciones son versiones didácticas propias. Los chats presentan las ideas de forma divertida: lo que «dicen» los personajes resume los pasajes citados.</p>`,
  introDiario: "Locke dice que la mente es un papel en blanco donde escribe la experiencia. Escribe en el tuyo: qué observaste, qué piensas, <b>por qué</b> y qué duda te queda. Tu profe lee tus reflexiones.",
  heroArte: () => `<div class="hero-lente">${lenteHooke(240)}</div>`,
  tiles: () => `<div class="grid2">
   <div class="card click tile t-idolos" onclick="ir('#/j/idolos')"><div class="emo">👻</div><h3>Caza de ídolos</h3><div class="muted">Los prejuicios de Bacon</div></div>
   <div class="card click tile t-pollo" onclick="ir('#/j/induccion')"><div class="emo">🐔</div><h3>El pollo inductivista</h3><div class="muted">¿Saldrá el sol mañana?</div></div>
   <div class="card click tile t-lev" onclick="ir('#/j/leviatan')"><div class="emo">🐉</div><h3>¿Hobbes o Locke?</h3><div class="muted">Dos ideas del Estado</div></div>
   <div class="card click tile t-rank" onclick="ir('#/ranking')"><div class="emo">🤝</div><h3>Mi equipo</h3><div class="muted">Tu grupo ${esc(E.perfil.grupo)}</div></div>
  </div>`
};
