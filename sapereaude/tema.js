/* ==========================================================================
   SAPERE AUDE · identidad de la app (textos, música, diseño). Lo lee el motor.
   Idea de diseño: LA ARQUITECTÓNICA DE LA RAZÓN. Un cartel de vanguardia
   (cuadrícula, círculo, cuadrado y triángulo; amarillo, azul, rojo y negro
   sobre papel) para la filosofía más «constructiva» de la modernidad. Los
   originales alemanes van en letra gótica (Fraktur), como se imprimieron los
   libros de Kant. En el inicio, el reloj de Königsberg: cada estación
   completada marca una hora de color y adelanta la aguja.
   Títulos en Space Grotesk, cuerpo en IBM Plex Sans.
   ========================================================================== */
function relojKant(tam = 250) {
  const n = PARADAS.length, cx = 125, cy = 125, R = 92;
  const hechas = ESTACIONES.filter(id => E.estaciones[id]?.hecha).length;
  const marcas = PARADAS.map((p, i) => {
    const a = -Math.PI / 2 + 2 * Math.PI * i / n, h = E.estaciones[p.id]?.hecha, c = SECCIONES[p.seccion].color;
    const x1 = cx + Math.cos(a) * (R - 16), y1 = cy + Math.sin(a) * (R - 16), x2 = cx + Math.cos(a) * (R - 2), y2 = cy + Math.sin(a) * (R - 2);
    const xe = cx + Math.cos(a) * (R + 16), ye = cy + Math.sin(a) * (R + 16);
    return `<g><title>${esc(p.nombre)}</title><line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${h ? c : "#c9c2b2"}" stroke-width="${h ? 7 : 4}" stroke-linecap="butt"/>
     ${h ? `<text x="${xe.toFixed(1)}" y="${(ye + 4.5).toFixed(1)}" text-anchor="middle" font-size="13">${p.emoji}</text>` : `<circle cx="${xe.toFixed(1)}" cy="${ye.toFixed(1)}" r="2" fill="#151515" opacity=".25"/>`}</g>`;
  }).join("");
  const ang = 360 * hechas / n;
  return `<svg class="reloj-k" viewBox="0 0 250 250" width="${tam}" height="${tam}" role="img" aria-label="${hechas} de ${n} estaciones completadas">
   <polygon points="18,232 76,128 134,232" fill="#f2b705"/>
   <rect x="160" y="150" width="78" height="78" fill="#d9342b"/>
   <circle cx="${cx}" cy="${cy}" r="${R + 6}" fill="#1f4fbf"/>
   <circle cx="${cx}" cy="${cy}" r="${R}" fill="#f4efe4" stroke="#151515" stroke-width="2"/>
   ${marcas}
   <text x="${cx}" y="${cy - 30}" text-anchor="middle" font-family="'UnifrakturMaguntia',serif" font-size="17" fill="#151515">Königsberg</text>
   <text x="${cx}" y="${cy + 60}" text-anchor="middle" font-family="'Space Grotesk',sans-serif" font-weight="700" font-size="9.5" letter-spacing="2.5" fill="#151515">SAPERE AUDE</text>
   <g transform="rotate(${ang.toFixed(1)} ${cx} ${cy})"><rect x="${cx - 2.5}" y="${cy - 62}" width="5" height="66" fill="#151515"/><polygon points="${cx - 6},${cy - 60} ${cx + 6},${cy - 60} ${cx},${cy - 74}" fill="#d9342b"/></g>
   <g class="segundero" style="transform-origin:${cx}px ${cy}px"><line x1="${cx}" y1="${cy + 10}" x2="${cx}" y2="${cy - 80}" stroke="#d9342b" stroke-width="1.2"/></g>
   <circle cx="${cx}" cy="${cy}" r="6" fill="#151515"/><circle cx="${cx}" cy="${cy}" r="2" fill="#f2b705"/>
   <g transform="translate(206 8)"><rect width="38" height="38" fill="#151515"/><text x="19" y="22" text-anchor="middle" font-family="'Space Grotesk',sans-serif" font-weight="700" font-size="18" fill="#f4efe4">${hechas}</text><text x="19" y="32" text-anchor="middle" font-family="'IBM Plex Sans',sans-serif" font-size="6.5" fill="#f2b705">DE ${n}</text></g>
  </svg>`;
}
const TEMA = {
  app: "sapereaude", carpeta: "sapereaude", nombre: "SAPERE AUDE", sigla: "S",
  sub: "Immanuel Kant · 1724-1804",
  original: "Habe Mut, dich deines eigenen Verstandes zu bedienen!",
  intro: "Un profesor puntual de Königsberg que casi no viajó cambió para siempre la filosofía: examinó qué puede saber la razón, descubrió una ley moral que no admite excepciones, pensó la belleza, lo sublime y la paz entre los pueblos. <b>15 estaciones</b> con textos en <b>alemán</b> (en letra gótica, como se imprimieron) y latín, chats, juegos y retos.",
  botonEntrar: "¡Atrévete a saber! ⏱️",
  placeholderApodo: "Ej.: RelojDeKant",
  enLinea: "paseando a las 15:30",
  carteroMin: 4,
  fraseDia: "⏱️ La máxima del día",
  pasoOriginal: { e: "📜", n: "Textos", ir: "Ver los textos 📜" },
  avisoOriginal: "📜 Frases auténticas en <b>alemán</b>, en letra gótica (Fraktur), como se imprimieron los libros de Kant, con su cita exacta. Toca <b>«Descifrar»</b> para ver la traducción. Cuando no pudimos cotejar un texto, damos un <b>resumen en español</b> y lo decimos: el tribunal de la razón exige pruebas.",
  notaVoz: "La voz del teléfono lee el alemán con pronunciación actual: sirve para «oír» el texto. La letra gótica es solo la forma de las letras; las palabras son las mismas.",
  avisoQuien: "Todas las frases son de Kant. Lee la frase original, con su traducción, y elige de qué obra viene.",
  lenguas: {
    de: { tts: "de-DE", n: "alemán", corto: "Alemán" },
    la: { tts: "it-IT", n: "latín", corto: "Latín" },
    es: { tts: "es-ES", n: "español", corto: "Español" }
  },
  vidas: ["⏱️", "⌛"],
  confeti: ["#f2b705", "#1f4fbf", "#d9342b", "#151515", "#f4efe4"],
  musica: { nombre: "Minueto de Königsberg", timbre: "clave", base: 261.6, pulso: 0.46,
    escala: [261.6, 293.7, 329.6, 349.2, 392, 440, 493.9, 523.3], /* do mayor, ordenado como una demostración */
    melodia: [0, 2, 4, 7, 4, 2, null, 1, 3, 5, 3, 1, null, 2, 4, 6, 4, 5, 3, 4, 2, 0, null], bajo: [0, 0, 3, 3, 4, 4, 0, 4] },
  ruta: {
    titulo: "⏱️ Las estaciones",
    intro: "Las cuatro preguntas de Kant, como los cuatro módulos de un edificio. Cada estación completada marca una hora de color en el reloj de Königsberg.",
    cabecera: (S, id) => { const i = ["vida", "conocer", "obrar", "esperar"].indexOf(id); const fig = ["<circle cx='14' cy='14' r='12'/>", "<rect x='2' y='2' width='24' height='24'/>", "<polygon points='14,2 26,26 2,26'/>", "<rect x='2' y='9' width='24' height='10'/>"][i]; return `<div class="modulo" style="--c:${S.color}"><svg viewBox="0 0 28 28" width="34" height="34" fill="${S.color}">${fig}</svg><div><small>${["Prólogo", "Pregunta I", "Pregunta II", "Pregunta III"][i]}</small><b>${esc(S.nombre)}</b><i>${esc(S.lema || "")}</i></div></div>`; }
  },
  fondosHistoria: (c) => [`linear-gradient(135deg,${c} 0 55%,#151515 55%)`, "linear-gradient(135deg,#1f4fbf 0 55%,#151515 55%)", "linear-gradient(135deg,#d9342b 0 55%,#151515 55%)", "linear-gradient(135deg,#f2b705 0 55%,#151515 55%)"],
  iconosHistoria: ["", "📜", "💡"],
  examen: { id: "examen", e: "🏛️", n: "El tribunal de la razón", intro: "La razón se juzga a sí misma. Demuestra que eres mayor de edad: piensa por tu cuenta." },
  juegosBase: { arena: { e: "⏱️", n: "Contrarreloj de Königsberg" }, quien: { e: "📚", n: "¿De qué obra es?", d: "Lee la frase original y adivina de qué libro de Kant viene." } },
  notaCronos: "La Crítica de la razón pura tiene dos ediciones (1781 y 1787) con cambios importantes; por eso se cita como «A» y «B». Las demás obras se citan por la edición de la Academia de Berlín (AA), con tomo y página.",
  certificado: {
    titulo: "Diploma de mayoría de edad", l: "la",
    texto: "recorrió las quince estaciones de la filosofía de Immanuel Kant —la Ilustración, el giro copernicano, los límites de la razón, la buena voluntad, el imperativo categórico, la dignidad, lo bello y lo sublime, la paz perpetua y la historia cosmopolita— y superó el examen final",
    o: "Sapere aude!", es: "¡Atrévete a saber!", ref: "Horacio, Epístolas I 2 40; Kant, ¿Qué es la Ilustración? (1784)"
  },
  glosario: {
    titulo: "Diccionario trascendental", corto: "Glosario", icono: "📖",
    intro: "{n} palabras alemanas y latinas de Kant. <b>Toca una pieza</b> para descubrir qué significa, cómo se lee y por qué importa hoy.",
    ejemploBusca: "a priori, Würde, Pflicht…",
    filtros: [["vida", "Vida", "#f2b705"], ["conocer", "Saber", "#1f4fbf"], ["obrar", "Hacer", "#d9342b"], ["esperar", "Esperar", "#151515"]]
  },
  mapa: {
    titulo: "Königsberg y sus siete puentes", corto: "Mapa", alto: 100,
    intro: "Esquema del centro de Königsberg hacia 1780, con el río Pregel y sus islas (no es un plano exacto). Toca un lugar.",
    nota: "Kant casi nunca salió de su ciudad. Pero Königsberg era un <b>puerto</b> abierto al mundo y tenía un enigma famoso: ¿se puede pasear cruzando cada uno de sus <b>siete puentes</b> una sola vez? El matemático Leonhard <b>Euler</b> demostró hacia 1736 que no, y así nació la teoría de grafos. Hoy la ciudad se llama <b>Kaliningrado</b> y pertenece a Rusia.",
    fondo: `<rect width="100" height="100" fill="#f4efe4"/><line x1="0" y1="0" x2="0" y2="100" stroke="#151515" stroke-opacity=".05" stroke-width=".2"/><line x1="0" y1="0" x2="100" y2="0" stroke="#151515" stroke-opacity=".05" stroke-width=".2"/><line x1="10" y1="0" x2="10" y2="100" stroke="#151515" stroke-opacity=".05" stroke-width=".2"/><line x1="0" y1="10" x2="100" y2="10" stroke="#151515" stroke-opacity=".05" stroke-width=".2"/><line x1="20" y1="0" x2="20" y2="100" stroke="#151515" stroke-opacity=".05" stroke-width=".2"/><line x1="0" y1="20" x2="100" y2="20" stroke="#151515" stroke-opacity=".05" stroke-width=".2"/><line x1="30" y1="0" x2="30" y2="100" stroke="#151515" stroke-opacity=".05" stroke-width=".2"/><line x1="0" y1="30" x2="100" y2="30" stroke="#151515" stroke-opacity=".05" stroke-width=".2"/><line x1="40" y1="0" x2="40" y2="100" stroke="#151515" stroke-opacity=".05" stroke-width=".2"/><line x1="0" y1="40" x2="100" y2="40" stroke="#151515" stroke-opacity=".05" stroke-width=".2"/><line x1="50" y1="0" x2="50" y2="100" stroke="#151515" stroke-opacity=".05" stroke-width=".2"/><line x1="0" y1="50" x2="100" y2="50" stroke="#151515" stroke-opacity=".05" stroke-width=".2"/><line x1="60" y1="0" x2="60" y2="100" stroke="#151515" stroke-opacity=".05" stroke-width=".2"/><line x1="0" y1="60" x2="100" y2="60" stroke="#151515" stroke-opacity=".05" stroke-width=".2"/><line x1="70" y1="0" x2="70" y2="100" stroke="#151515" stroke-opacity=".05" stroke-width=".2"/><line x1="0" y1="70" x2="100" y2="70" stroke="#151515" stroke-opacity=".05" stroke-width=".2"/><line x1="80" y1="0" x2="80" y2="100" stroke="#151515" stroke-opacity=".05" stroke-width=".2"/><line x1="0" y1="80" x2="100" y2="80" stroke="#151515" stroke-opacity=".05" stroke-width=".2"/><line x1="90" y1="0" x2="90" y2="100" stroke="#151515" stroke-opacity=".05" stroke-width=".2"/><line x1="0" y1="90" x2="100" y2="90" stroke="#151515" stroke-opacity=".05" stroke-width=".2"/><line x1="100" y1="0" x2="100" y2="100" stroke="#151515" stroke-opacity=".05" stroke-width=".2"/><line x1="0" y1="100" x2="100" y2="100" stroke="#151515" stroke-opacity=".05" stroke-width=".2"/><path d="M100 26 Q84 32 68 50" fill="none" stroke="#1f4fbf" stroke-width="6.5" stroke-linecap="round" stroke-opacity=".9"/><path d="M100 74 Q84 68 68 50" fill="none" stroke="#1f4fbf" stroke-width="6.5" stroke-linecap="round" stroke-opacity=".9"/><path d="M60 50 Q46 22 30 50" fill="none" stroke="#1f4fbf" stroke-width="6.5" stroke-linecap="round" stroke-opacity=".9"/><path d="M60 50 Q46 78 30 50" fill="none" stroke="#1f4fbf" stroke-width="6.5" stroke-linecap="round" stroke-opacity=".9"/><path d="M60 50 L68 50" fill="none" stroke="#1f4fbf" stroke-width="6.5" stroke-linecap="round" stroke-opacity=".9"/><path d="M30 50 Q15 51 0 53" fill="none" stroke="#1f4fbf" stroke-width="6.5" stroke-linecap="round" stroke-opacity=".9"/><path d="M100 26 Q84 32 68 50" fill="none" stroke="#ffffff" stroke-width=".35" stroke-dasharray="1.4 2.2" stroke-opacity=".6"/><path d="M100 74 Q84 68 68 50" fill="none" stroke="#ffffff" stroke-width=".35" stroke-dasharray="1.4 2.2" stroke-opacity=".6"/><path d="M60 50 Q46 22 30 50" fill="none" stroke="#ffffff" stroke-width=".35" stroke-dasharray="1.4 2.2" stroke-opacity=".6"/><path d="M60 50 Q46 78 30 50" fill="none" stroke="#ffffff" stroke-width=".35" stroke-dasharray="1.4 2.2" stroke-opacity=".6"/><path d="M60 50 L68 50" fill="none" stroke="#ffffff" stroke-width=".35" stroke-dasharray="1.4 2.2" stroke-opacity=".6"/><path d="M30 50 Q15 51 0 53" fill="none" stroke="#ffffff" stroke-width=".35" stroke-dasharray="1.4 2.2" stroke-opacity=".6"/><g transform="translate(51.4 38.2) rotate(-142.5)"><rect x="-1.1" y="-5" width="2.2" height="10" fill="#151515"/><circle cx="0" cy="0" r="2.1" fill="#f2b705" stroke="#151515" stroke-width=".4"/><text y="1" text-anchor="middle" font-size="2.6" font-weight="700" fill="#151515" transform="rotate(142.5)">1</text></g><g transform="translate(40.0 37.8) rotate(146.7)"><rect x="-1.1" y="-5" width="2.2" height="10" fill="#151515"/><circle cx="0" cy="0" r="2.1" fill="#f2b705" stroke="#151515" stroke-width=".4"/><text y="1" text-anchor="middle" font-size="2.6" font-weight="700" fill="#151515" transform="rotate(-146.7)">2</text></g><g transform="translate(51.4 61.8) rotate(142.5)"><rect x="-1.1" y="-5" width="2.2" height="10" fill="#151515"/><circle cx="0" cy="0" r="2.1" fill="#f2b705" stroke="#151515" stroke-width=".4"/><text y="1" text-anchor="middle" font-size="2.6" font-weight="700" fill="#151515" transform="rotate(-142.5)">3</text></g><g transform="translate(40.0 62.2) rotate(-146.7)"><rect x="-1.1" y="-5" width="2.2" height="10" fill="#151515"/><circle cx="0" cy="0" r="2.1" fill="#f2b705" stroke="#151515" stroke-width=".4"/><text y="1" text-anchor="middle" font-size="2.6" font-weight="700" fill="#151515" transform="rotate(146.7)">4</text></g><g transform="translate(84.0 35.0) rotate(143.1)"><rect x="-1.1" y="-5" width="2.2" height="10" fill="#151515"/><circle cx="0" cy="0" r="2.1" fill="#f2b705" stroke="#151515" stroke-width=".4"/><text y="1" text-anchor="middle" font-size="2.6" font-weight="700" fill="#151515" transform="rotate(-143.1)">5</text></g><g transform="translate(84.0 65.0) rotate(-143.1)"><rect x="-1.1" y="-5" width="2.2" height="10" fill="#151515"/><circle cx="0" cy="0" r="2.1" fill="#f2b705" stroke="#151515" stroke-width=".4"/><text y="1" text-anchor="middle" font-size="2.6" font-weight="700" fill="#151515" transform="rotate(143.1)">6</text></g><g transform="translate(64.0 50.0) rotate(0.0)"><rect x="-1.1" y="-5" width="2.2" height="10" fill="#151515"/><circle cx="0" cy="0" r="2.1" fill="#f2b705" stroke="#151515" stroke-width=".4"/><text y="1" text-anchor="middle" font-size="2.6" font-weight="700" fill="#151515" transform="rotate(0.0)">7</text></g><text x="5" y="47.5" font-size="2.6" fill="#1f4fbf" font-style="italic" opacity=".85">Pregel</text><text x="39" y="51.2" font-size="2.3" fill="#151515" font-style="italic" opacity=".85">Kneiphof</text><g transform="translate(92 9)"><circle r="4.5" fill="none" stroke="#151515" stroke-width=".4"/><path d="M0 -4 L1.4 0 L0 4 L-1.4 0 Z" fill="#151515"/><text y="-5.4" text-anchor="middle" font-size="2.4" font-weight="700" fill="#151515">N</text></g><text x="2" y="97" font-size="2.2" fill="#151515" opacity=".7">Los números 1-7 son los siete puentes del problema de Euler (1736)</text>`
  },
  notaFuentes: `<p><b>Cómo se cotejaron estas fuentes.</b> ¿Qué es la Ilustración? con German History in Documents and Images; la Crítica de la razón pura (2.ª edición), los Prolegómenos, la Crítica del juicio y Hacia la paz perpetua con Projekt Gutenberg-DE, que moderniza la ortografía (salvo la grafía antigua «seyn» de la paz perpetua); la Fundamentación con un PDF de la Hochschule für Philosophie de Múnich, con paginación de la Academia (AA IV), y la Crítica de la razón práctica (§ 7) con una edición escolar; la Conclusión de la Crítica de la razón práctica, con la ortografía de la época («Gemüth»), según un PDF académico que cita AA V 161; la Idea de una historia universal con un PDF de la Universidad de Wuppertal.</p>
  <p>Cuando no pudimos cotejar el original (la frase sobre el saber y la fe, la primera antinomia, la joya de la buena voluntad, precio y dignidad, la autonomía, la respuesta a Constant), damos un <b>resumen en español</b> y lo indicamos. Las traducciones son versiones didácticas propias. Los chats presentan las ideas de forma divertida: lo que «dicen» los personajes resume los pasajes citados.</p>`,
  introDiario: "Kant pide hacer «uso público de la razón»: pensar por cuenta propia y argumentarlo. Escribe aquí qué piensas tú, <b>por qué</b> y qué objeción te harías. Tu profe lee tus reflexiones.",
  heroArte: () => `<div class="hero-reloj">${relojKant(270)}</div>`,
  tiles: () => `<div class="grid2">
   <div class="card click tile t-univ" onclick="ir('#/j/universal')"><div class="emo">🌐</div><h3>¿Y si todos lo hicieran?</h3><div class="muted">La prueba moral</div></div>
   <div class="card click tile t-priori" onclick="ir('#/j/priori')"><div class="emo">⚡</div><h3>¿A priori?</h3><div class="muted">Tipos de juicios</div></div>
   <div class="card click tile t-puentes" onclick="ir('#/j/puentes')"><div class="emo">🌉</div><h3>Los siete puentes</h3><div class="muted">Euler en Königsberg</div></div>
   <div class="card click tile t-rank" onclick="ir('#/ranking')"><div class="emo">🤝</div><h3>Mi equipo</h3><div class="muted">Tu grupo ${esc(E.perfil.grupo)}</div></div>
  </div>`
};
