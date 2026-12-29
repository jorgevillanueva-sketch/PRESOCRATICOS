/* ==========================================================================
   RINASCITA · identidad de la app (textos, música, diseño). Lo lee el motor.
   Idea de diseño: el taller del Renacimiento. Blanco de mármol y de papel de
   imprenta, capitales romanas como las que copiaron los humanistas (Cinzel),
   letra Garamond (¡del siglo XVI!), bermellón y azul ultramar de los pintores,
   un suelo en perspectiva con punto de fuga y la figura de Vitruvio: un
   círculo y un cuadrado que se completan con cada estación.
   ========================================================================== */
function vitruvio(tam = 230) {
  const n = PARADAS.length, cx = 120, cy = 112, R = 92;
  const puntos = PARADAS.map((p, i) => {
    const a = i / n * 2 * Math.PI - Math.PI / 2, x = cx + R * Math.cos(a), y = cy + R * Math.sin(a), h = E.estaciones[p.id]?.hecha;
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${h ? 7 : 5}" fill="${h ? SECCIONES[p.seccion].color : "#fbfaf7"}" stroke="#1b1b1b" stroke-width="1.4" class="${h ? "luz" : ""}"><title>${esc(p.nombre)}</title></circle>
     ${h ? `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="${SECCIONES[p.seccion].color}" stroke-width="1.2" opacity=".55"/>` : ""}`;
  }).join("");
  const suelo = Array.from({ length: 9 }, (_, i) => `<line x1="120" y1="188" x2="${(i - 4) * 70 + 120}" y2="240" stroke="#1b1b1b" stroke-width=".6" opacity=".35"/>`).join("")
    + [196, 206, 220, 240].map(y => `<line x1="0" y1="${y}" x2="240" y2="${y}" stroke="#1b1b1b" stroke-width=".6" opacity=".35"/>`).join("");
  const hechas = ESTACIONES.filter(id => E.estaciones[id]?.hecha).length;
  return `<svg class="vitruvio" viewBox="0 0 240 240" width="${tam}" height="${tam}" role="img" aria-label="${hechas} de ${n} estaciones completadas">
   <rect x="0" y="0" width="240" height="240" fill="none"/>
   ${suelo}
   <rect x="${cx - 80}" y="${cy - 80}" width="160" height="160" fill="none" stroke="#2443a6" stroke-width="1.6"/>
   <circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#c8452e" stroke-width="1.6"/>
   <line x1="${cx - 80}" y1="${cy - 80}" x2="${cx + 80}" y2="${cy + 80}" stroke="#1b1b1b" stroke-width=".5" opacity=".3"/>
   <line x1="${cx + 80}" y1="${cy - 80}" x2="${cx - 80}" y2="${cy + 80}" stroke="#1b1b1b" stroke-width=".5" opacity=".3"/>
   <line x1="${cx}" y1="${cy - R}" x2="${cx}" y2="${cy + R}" stroke="#1b1b1b" stroke-width=".5" opacity=".3"/>
   ${puntos}
   <text x="${cx}" y="${cy + 16}" text-anchor="middle" font-family="Cinzel,serif" font-size="46" font-weight="700" fill="#1b1b1b">${hechas}</text>
   <text x="${cx}" y="${cy + 34}" text-anchor="middle" font-family="Cinzel,serif" font-size="10" letter-spacing="2" fill="#6b6257">DE ${n}</text>
  </svg>`;
}
const TEMA = {
  app: "rinascita", carpeta: "rinascita", nombre: "RINASCITA", sigla: "R",
  sub: "Renacimiento · nueva ciencia · Escuela de Salamanca",
  original: "ad fontes",
  intro: "De Petrarca a Galileo, de Maquiavelo a Montaigne, y de Santo Domingo a Salamanca: <b>14 estaciones</b> sobre el momento en que Europa volvió a los clásicos, miró el cielo con telescopio y discutió por primera vez la dignidad de los pueblos de América. Textos en <b>latín, italiano y francés</b>, chats y retos.",
  botonEntrar: "Entrar al taller 🎨",
  placeholderApodo: "Ej.: ZorroLeón",
  enLinea: "pintando, imprimiendo y discutiendo",
  carteroMin: 4,
  fraseDia: "🖋️ Frase del día",
  pasoOriginal: { e: "📜", n: "Fuentes", ir: "Leer las fuentes 📜" },
  avisoOriginal: "📜 Frases auténticas en <b>latín, italiano y francés</b>, con su cita exacta: el lema del humanismo era <b>«ad fontes»</b>, volver a las fuentes. Toca <b>«Descifrar»</b> para ver la traducción. Cuando no pudimos cotejar un texto, damos un resumen en español y lo decimos.",
  notaVoz: "La voz del teléfono lee el latín con voz italiana: sirve para «oír» el texto, no reproduce la pronunciación del siglo XVI.",
  avisoQuien: "Lee la frase original, con su traducción, y elige quién la escribió.",
  lenguas: {
    la: { tts: "it-IT", n: "latín", corto: "Latín" },
    it: { tts: "it-IT", n: "italiano", corto: "Italiano" },
    fr: { tts: "fr-FR", n: "francés", corto: "Francés" },
    grc: { tts: "el-GR", n: "griego antiguo", corto: "Griego" },
    es: { tts: "es-ES", n: "español", corto: "Español" }
  },
  vidas: ["🎨", "🫙"],
  confeti: ["#c8452e", "#2443a6", "#b8861b", "#2f7d5b", "#7a2e8c", "#1b1b1b"],
  musica: { nombre: "Pavana", timbre: "laud", base: 293.7, pulso: 0.62,
    escala: [220, 246.9, 277.2, 293.7, 329.6, 370, 415.3, 440], /* modo mayor de danza renacentista (pavana) */
    melodia: [3, 4, 5, 4, 3, null, 2, 3, 4, null, 5, 7, 5, 4, 3, null], bajo: [3, 3, 0, 0, 4, 4, 3, 3] },
  ruta: {
    titulo: "🎨 Las estaciones",
    intro: "Recorre el Renacimiento como un aprendiz de taller: cada estación es un cuadro en perspectiva. Al completarlas, se ilumina la figura de Vitruvio del inicio.",
    cabecera: (S, id) => `<div class="cartela" style="--c:${S.color}"><b>${esc(S.nombre)}</b><small>${esc(S.lema || "")}</small></div>`
  },
  fondosHistoria: (c) => [`linear-gradient(135deg,${c},#1b1b1b)`, "linear-gradient(135deg,#2443a6,#0e1d4d)", "linear-gradient(135deg,#c8452e,#5a1a10)", "linear-gradient(135deg,#2f7d5b,#123526)"],
  iconosHistoria: ["", "📜", "💡"],
  examen: { id: "examen", e: "🏛️", n: "Examen de la Academia florentina", intro: "¿Serás admitido en el círculo de los humanistas?" },
  juegosBase: { arena: { e: "🔔", n: "Campanazo del Duomo" } },
  notaCronos: "Algunas fechas son aproximadas (por ejemplo, La ciudad de las damas, hacia 1405) y otras discutidas (la carta del Ventoux está fechada en 1336, pero quizá se escribió después).",
  certificado: {
    titulo: "Diploma de humanista", l: "la",
    texto: "recorrió las catorce estaciones del Renacimiento —del humanismo de Petrarca a la Escuela de Salamanca, pasando por Maquiavelo, Galileo y Montaigne— y superó el examen final",
    o: "poteris in superiora quae sunt divina … regenerari", es: "Podrás regenerarte en las cosas superiores, que son divinas", ref: "Pico della Mirandola, Oración sobre la dignidad del hombre"
  },
  glosario: {
    titulo: "Glosario del Renacimiento", corto: "Glosario", icono: "📖",
    intro: "{n} palabras latinas, italianas, francesas y españolas del Renacimiento. <b>Toca una ficha</b> para descubrir qué significa, cómo se lee y por qué importa hoy.",
    ejemploBusca: "dignidad, utopía, fortuna…",
    filtros: [["humanismo", "Humanismo", "#c8452e"], ["poder", "Poder", "#7a2e8c"], ["cielo", "Cielo nuevo", "#2443a6"], ["yo", "Montaigne", "#b8861b"], ["salamanca", "Salamanca y América", "#2f7d5b"]]
  },
  mapa: {
    titulo: "La carta portulana", corto: "Mapa", alto: 80,
    intro: "Esquema de Europa al estilo de las cartas de navegación del siglo XVI, con sus líneas de rumbo (no es un mapa a escala). Toca un lugar.",
    nota: "Las ideas del Renacimiento viajaron de <b>Florencia</b> a <b>Londres</b>, <b>Róterdam</b> y <b>París</b> gracias a la imprenta. Y cruzaron el Atlántico: lo que se predicó en <b>Santo Domingo</b> en 1511 se discutió en <b>Salamanca</b> y <b>Valladolid</b>.",
    fondo: `<rect width="100" height="80" fill="#fbfaf7"/><polygon points="13.8,80.0 17.5,77.2 28.1,73.6 30.0,66.0 38.1,58.4 41.2,54.4 48.1,50.8 54.1,49.2 59.1,46.4 63.4,50.0 65.9,54.4 69.7,57.2 75.9,60.8 80.0,64.0 80.3,72.0 83.1,70.0 85.0,62.0 89.1,63.6 84.1,59.6 80.9,56.4 73.4,49.6 69.7,42.4 74.4,41.6 76.6,43.2 82.5,50.0 87.8,53.6 91.9,58.8 92.2,62.0 93.8,65.6 95.9,68.0 99.1,71.2 98.8,76.8 101.6,78.4 103.8,78.4 103.1,74.0 105.3,72.4 106.2,71.2 102.8,66.4 102.8,61.6 107.5,60.4 110.9,60.4 113.8,63.6 115.0,66.4 115.9,70.4 116.9,76.0 120.0,77.6 127.2,76.4 131.2,78.0 139.4,76.8 144.4,77.6 143.1,82.0 142.2,88.4 140.6,92.8 138.8,98.0 132.2,98.8 124.7,99.2 116.3,98.4 106.2,95.6 100.0,92.4 94.1,95.6 90.6,102.8 78.4,94.4 72.5,92.4 62.8,88.4 65.9,83.2 63.1,76.8 65.6,75.6 61.9,74.8 55.6,76.4 40.6,76.8 29.4,81.2 22.2,82.8 13.1,80.8" fill="#e9eef4" stroke="#1b1b1b" stroke-opacity=".7" stroke-width=".22"/><polygon points="121.9,59.2 119.1,57.6 117.2,54.0 118.4,51.2 120.6,47.2 123.8,42.8 127.2,38.0 132.8,39.6 135.9,46.0 141.6,44.4 145.3,42.8 149.4,45.2 155.3,49.6 161.2,57.6 155.3,60.0 149.7,60.4 144.7,58.8 141.2,56.0 135.3,56.0 130.6,58.0" fill="#e9eef4" stroke="#1b1b1b" stroke-opacity=".7" stroke-width=".22"/><polygon points="0.0,112.0 1.3,104.4 0.6,98.0 4.7,90.8 10.0,87.6 12.8,80.8 11.6,77.6 8.1,75.2 3.4,76.0 3.7,69.2 1.6,68.0 3.7,60.4 3.4,55.6 2.2,51.2 6.2,49.2 13.1,49.6 19.4,50.0 25.6,50.4 27.5,39.2 23.4,34.8 16.9,30.4 26.2,29.2 27.2,25.2 31.9,25.6 36.2,20.4 39.1,19.6 44.4,16.0 46.2,12.0 53.1,9.6 58.1,8.0 57.8,2.0 56.9,0.0 0.0,0.0" fill="#e9eef4" stroke="#1b1b1b" stroke-opacity=".7" stroke-width=".22"/><polygon points="62.5,0.0 65.0,6.4 70.3,6.8 75.6,8.4 81.2,6.8 89.1,4.8 96.9,2.8 97.5,0.0" fill="#e9eef4" stroke="#1b1b1b" stroke-opacity=".7" stroke-width=".22"/><line x1="10.9" y1="38.0" x2="170.9" y2="38.0" stroke="#c8452e" stroke-opacity=".32" stroke-width=".16"/><line x1="10.9" y1="38.0" x2="167.9" y2="69.2" stroke="#8a8a8a" stroke-opacity=".32" stroke-width=".16"/><line x1="10.9" y1="38.0" x2="158.8" y2="99.2" stroke="#2443a6" stroke-opacity=".32" stroke-width=".16"/><line x1="10.9" y1="38.0" x2="144.0" y2="126.9" stroke="#8a8a8a" stroke-opacity=".32" stroke-width=".16"/><line x1="10.9" y1="38.0" x2="124.1" y2="151.1" stroke="#c8452e" stroke-opacity=".32" stroke-width=".16"/><line x1="10.9" y1="38.0" x2="99.8" y2="171.0" stroke="#8a8a8a" stroke-opacity=".32" stroke-width=".16"/><line x1="10.9" y1="38.0" x2="72.2" y2="185.8" stroke="#2443a6" stroke-opacity=".32" stroke-width=".16"/><line x1="10.9" y1="38.0" x2="42.2" y2="194.9" stroke="#8a8a8a" stroke-opacity=".32" stroke-width=".16"/><line x1="10.9" y1="38.0" x2="10.9" y2="198.0" stroke="#c8452e" stroke-opacity=".32" stroke-width=".16"/><line x1="10.9" y1="38.0" x2="-20.3" y2="194.9" stroke="#8a8a8a" stroke-opacity=".32" stroke-width=".16"/><line x1="10.9" y1="38.0" x2="-50.3" y2="185.8" stroke="#2443a6" stroke-opacity=".32" stroke-width=".16"/><line x1="10.9" y1="38.0" x2="-78.0" y2="171.0" stroke="#8a8a8a" stroke-opacity=".32" stroke-width=".16"/><line x1="10.9" y1="38.0" x2="-102.2" y2="151.1" stroke="#c8452e" stroke-opacity=".32" stroke-width=".16"/><line x1="10.9" y1="38.0" x2="-122.1" y2="126.9" stroke="#8a8a8a" stroke-opacity=".32" stroke-width=".16"/><line x1="10.9" y1="38.0" x2="-136.9" y2="99.2" stroke="#2443a6" stroke-opacity=".32" stroke-width=".16"/><line x1="10.9" y1="38.0" x2="-146.0" y2="69.2" stroke="#8a8a8a" stroke-opacity=".32" stroke-width=".16"/><line x1="10.9" y1="38.0" x2="-149.1" y2="38.0" stroke="#c8452e" stroke-opacity=".32" stroke-width=".16"/><line x1="10.9" y1="38.0" x2="-146.0" y2="6.8" stroke="#8a8a8a" stroke-opacity=".32" stroke-width=".16"/><line x1="10.9" y1="38.0" x2="-136.9" y2="-23.2" stroke="#2443a6" stroke-opacity=".32" stroke-width=".16"/><line x1="10.9" y1="38.0" x2="-122.1" y2="-50.9" stroke="#8a8a8a" stroke-opacity=".32" stroke-width=".16"/><line x1="10.9" y1="38.0" x2="-102.2" y2="-75.1" stroke="#c8452e" stroke-opacity=".32" stroke-width=".16"/><line x1="10.9" y1="38.0" x2="-78.0" y2="-95.0" stroke="#8a8a8a" stroke-opacity=".32" stroke-width=".16"/><line x1="10.9" y1="38.0" x2="-50.3" y2="-109.8" stroke="#2443a6" stroke-opacity=".32" stroke-width=".16"/><line x1="10.9" y1="38.0" x2="-20.3" y2="-118.9" stroke="#8a8a8a" stroke-opacity=".32" stroke-width=".16"/><line x1="10.9" y1="38.0" x2="10.9" y2="-122.0" stroke="#c8452e" stroke-opacity=".32" stroke-width=".16"/><line x1="10.9" y1="38.0" x2="42.2" y2="-118.9" stroke="#8a8a8a" stroke-opacity=".32" stroke-width=".16"/><line x1="10.9" y1="38.0" x2="72.2" y2="-109.8" stroke="#2443a6" stroke-opacity=".32" stroke-width=".16"/><line x1="10.9" y1="38.0" x2="99.8" y2="-95.0" stroke="#8a8a8a" stroke-opacity=".32" stroke-width=".16"/><line x1="10.9" y1="38.0" x2="124.1" y2="-75.1" stroke="#c8452e" stroke-opacity=".32" stroke-width=".16"/><line x1="10.9" y1="38.0" x2="144.0" y2="-50.9" stroke="#8a8a8a" stroke-opacity=".32" stroke-width=".16"/><line x1="10.9" y1="38.0" x2="158.8" y2="-23.2" stroke="#2443a6" stroke-opacity=".32" stroke-width=".16"/><line x1="10.9" y1="38.0" x2="167.9" y2="6.8" stroke="#8a8a8a" stroke-opacity=".32" stroke-width=".16"/><polygon points="70.0,72.8 73.1,71.2 80.0,70.8 78.4,77.2 75.9,76.0 70.6,73.6" fill="#fbfaf7" stroke="#1b1b1b" stroke-opacity=".7" stroke-width=".22"/><polygon points="56.9,60.0 61.9,59.6 61.3,67.6 57.5,68.0" fill="#fbfaf7" stroke="#1b1b1b" stroke-opacity=".7" stroke-width=".22"/><polygon points="58.1,52.4 60.6,52.0 60.9,58.0 58.8,57.6" fill="#fbfaf7" stroke="#1b1b1b" stroke-opacity=".7" stroke-width=".22"/><polygon points="104.7,81.6 113.4,82.8 112.8,84.0 105.0,83.2" fill="#fbfaf7" stroke="#1b1b1b" stroke-opacity=".7" stroke-width=".22"/><polygon points="132.2,83.6 139.4,81.2 137.2,84.4 133.1,85.2" fill="#fbfaf7" stroke="#1b1b1b" stroke-opacity=".7" stroke-width=".22"/><polygon points="13.4,23.6 21.9,21.6 35.6,19.2 36.6,13.2 31.9,10.0 30.6,6.0 26.2,1.6 25.0,0.0 12.5,0.0 15.6,4.0 21.9,4.8 21.2,10.4 17.2,10.8 18.1,15.2 15.0,17.2 21.2,18.4" fill="#fbfaf7" stroke="#1b1b1b" stroke-opacity=".7" stroke-width=".22"/><polygon points="12.5,15.6 11.9,10.8 12.5,8.0 7.8,3.2 0.0,7.2 0.0,17.6 6.2,17.6" fill="#fbfaf7" stroke="#1b1b1b" stroke-opacity=".7" stroke-width=".22"/><g transform="translate(10.9 38.0)"><circle r="4.2" fill="#fbfaf7" stroke="#1b1b1b" stroke-width=".25"/><polygon points="0,-4 0.8,0 0,4 -0.8,0" fill="#c8452e" transform="rotate(0)" opacity=".9"/><polygon points="0,-4 0.8,0 0,4 -0.8,0" fill="#c8452e" transform="rotate(90)" opacity=".9"/><polygon points="0,-2.8 0.6,0 0,2.8 -0.6,0" fill="#2443a6" transform="rotate(45)" opacity=".9"/><polygon points="0,-2.8 0.6,0 0,2.8 -0.6,0" fill="#2443a6" transform="rotate(135)" opacity=".9"/><text y="-4.9" font-size="1.8" text-anchor="middle" fill="#1b1b1b">N</text></g><text x="42.2" y="70.8" font-size="1.9" fill="#2443a6" font-style="italic" opacity=".85">Mare Mediterraneum</text><text x="1.3" y="43.2" font-size="1.8" fill="#2443a6" font-style="italic" opacity=".85">Oceanus Atlanticus</text><text x="41.2" y="2.8" font-size="1.7" fill="#2443a6" font-style="italic" opacity=".85">Mare Germanicum</text><g opacity=".9"><path d="M3 22.5 l-2.2 1.4 l2.2 1.4" fill="none" stroke="#c8452e" stroke-width=".5"/><text x="3.6" y="24.5" font-size="1.7" fill="#c8452e" font-style="italic">a La Española (Santo Domingo), 6000 km </text></g>`
  },
  notaFuentes: `<p><b>Cómo se cotejaron estas fuentes.</b> El latín de Pico con una edición bilingüe (PhilArchive); el de Moro con la edición latina del Center for Thomas More Studies; el pasaje de Agustín que leyó Petrarca con el texto de J. J. O'Donnell. El italiano de Maquiavelo con la Biblioteca Liber Liber, y el de Galileo con la edición de L. Sosio (Feltrinelli, 1992). El francés de Montaigne aparece en <b>ortografía modernizada</b>. El sermón de Montesinos sigue el texto publicado por los Dominicos (transmitido por Las Casas, Historia de las Indias III 4), y Las Casas, la Apologética historia, cap. XLVIII. Las frases latinas de Vitoria vienen de la edición de T. Urdánoz (BAC, 1960), citada en un artículo académico.</p>
  <p>Cuando no pudimos cotejar el original (Christine de Pizan, parte de Erasmo, Copérnico I 10, Bruno, Suárez, la Brevísima de Las Casas), damos un <b>resumen en español</b> y lo indicamos. Las traducciones son versiones didácticas propias. Los chats presentan las ideas de forma divertida: lo que «dicen» los personajes resume los pasajes citados.</p>`,
  introDiario: "Montaigne inventó el ensayo: pensar por escrito, con libertad. Escribe tu propio ensayo breve: qué piensas, <b>por qué</b> y qué duda te queda. Tu profe lee tus reflexiones.",
  heroArte: () => `<div class="hero-vitruvio">${vitruvio(230)}</div>`,
  tiles: () => `<div class="grid2">
   <div class="card click tile t-zorro" onclick="ir('#/j/zorro')"><div class="emo">🦊</div><h3>¿Zorro o león?</h3><div class="muted">Piensa como Maquiavelo</div></div>
   <div class="card click tile t-valla" onclick="ir('#/j/valladolid')"><div class="emo">🗣️</div><h3>Valladolid</h3><div class="muted">¿Las Casas o Sepúlveda?</div></div>
   <div class="card click tile t-tele" onclick="ir('#/j/telescopio')"><div class="emo">🔭</div><h3>Telescopio</h3><div class="muted">Mira con Galileo</div></div>
   <div class="card click tile t-rank" onclick="ir('#/ranking')"><div class="emo">🤝</div><h3>Mi equipo</h3><div class="muted">Tu grupo ${esc(E.perfil.grupo)}</div></div>
  </div>`
};
