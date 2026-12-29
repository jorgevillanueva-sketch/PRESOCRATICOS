/* ==========================================================================
   UTILIDAD · identidad de la app (textos, música, diseño). Lo lee el motor.
   Idea de diseño: LA RED DE METRO DE LAS IDEAS. Positivistas, utilitaristas
   y pragmatistas juzgan las ideas por sus hechos, sus consecuencias o sus
   efectos prácticos: son tres líneas de una misma red que se cruzan en una
   estación central, la utilidad. Señalética de transporte público: blanco,
   azul marino, círculos de línea (L1, L2, L3), andenes, boletos perforados
   y paneles de próxima salida. En el inicio, el plano de la red: cada
   estación completada se ilumina y el tren avanza a la siguiente.
   Títulos en Barlow Condensed (rótulos de estación), lectura en Barlow,
   textos originales en Source Serif 4.
   ========================================================================== */
const LINEAS_U = { positivismo: "L1", utilitarismo: "L2", pragmatismo: "L3" };
const CORTO_U = { comte: "Comte", progreso: "Orden y progreso", darwin: "Darwin", spencer: "Spencer", bentham: "Bentham", panoptico: "Panóptico", santander: "Santander", mill: "Mill", libertad: "Libertad", taylor: "H. Taylor", peirce: "Peirce", james: "James", dewey: "Dewey", addams: "Addams" };
function planoMetro(tam = 300) {
  const n = PARADAS.length, hechas = ESTACIONES.filter(id => E.estaciones[id]?.hecha).length;
  const sig = PARADAS.find(p => !E.estaciones[p.id]?.hecha);
  /* Posiciones esquemáticas (líneas a 0°, 45° y 90°, como un plano de metro) */
  const pos = {
    comte: [34, 46], progreso: [76, 46], darwin: [118, 46], spencer: [156, 84],
    bentham: [30, 138], panoptico: [70, 138], santander: [110, 138], mill: [196, 138], libertad: [236, 138], taylor: [276, 138],
    peirce: [156, 172], james: [196, 212], dewey: [236, 212], addams: [276, 212]
  };
  const lab = { comte: "a", progreso: "b", darwin: "a", spencer: "d", bentham: "a", panoptico: "a", santander: "a", mill: "a", libertad: "a", taylor: "a", peirce: "d", james: "b", dewey: "b", addams: "b" };
  const C = SECCIONES;
  const linea = (d, c) => `<path d="${d}" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;
  const lineas = linea("M18 46 H118 L156 84 V138", C.positivismo.color) + linea("M14 138 H290", C.utilitarismo.color) + linea("M156 138 V172 L196 212 H290", C.pragmatismo.color);
  const est = PARADAS.map(p => {
    const [x, y] = pos[p.id], h = E.estaciones[p.id]?.hecha, c = C[p.seccion].color, s = sig && sig.id === p.id;
    const l = lab[p.id], txt = esc(CORTO_U[p.id] || p.quien);
    const tx = l === "i" ? x - 10 : l === "d" ? x + 10 : x, ty = l === "a" ? y - 12 : l === "b" ? y + 20 : y + 4, an = l === "i" ? "end" : l === "d" ? "start" : "middle";
    return `<g><title>${esc(p.nombre)}</title>
      ${s ? `<circle cx="${x}" cy="${y}" r="11" fill="none" stroke="${c}" stroke-width="2" class="pulso"/>` : ""}
      <circle cx="${x}" cy="${y}" r="6.4" fill="${h ? c : "#fff"}" stroke="${h ? "#0d1b2a" : c}" stroke-width="${h ? 2.4 : 2.6}"/>
      ${h ? `<path d="M${x - 2.8} ${y} l2 2.2 l3.8 -4.2" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>` : ""}
      <text x="${tx}" y="${ty}" text-anchor="${an}" font-family="'Barlow Condensed',sans-serif" font-weight="600" font-size="10.5" fill="${h || s ? "#0d1b2a" : "#6b7785"}">${txt}</text></g>`;
  }).join("");
  /* Estación central de transbordo: las tres líneas se cruzan en la utilidad */
  const central = `<g><title>Estación central: la utilidad</title><rect x="146" y="128" width="20" height="20" rx="10" fill="#fff" stroke="#0d1b2a" stroke-width="3"/><text x="144" y="160" text-anchor="end" font-family="'Barlow Condensed',sans-serif" font-weight="800" font-size="9" letter-spacing=".6" fill="#0d1b2a">CENTRAL</text></g>`;
  const tren = sig ? (() => { const [x, y] = pos[sig.id]; const l = lab[sig.id]; return `<text x="${l === "d" ? x - 18 : x}" y="${l === "d" ? y + 5 : l === "a" ? y + 26 : y - 14}" text-anchor="middle" font-size="14" class="tren">🚋</text>`; })() : "";
  const insig = (k, x, y) => `<g transform="translate(${x} ${y})"><circle r="9" fill="${C[k].color}"/><text y="3.6" text-anchor="middle" font-family="'Barlow Condensed',sans-serif" font-weight="800" font-size="10" fill="${k === "positivismo" ? "#0d1b2a" : "#fff"}">${LINEAS_U[k]}</text></g>`;
  const lleno = hechas === n;
  return `<svg class="plano" viewBox="0 0 300 250" width="${tam}" height="${tam * 250 / 300}" role="img" aria-label="Plano de la red: ${hechas} de ${n} estaciones">
   <rect width="300" height="250" rx="14" fill="#f7f8fa"/>
   <g stroke="#e4e8ee" stroke-width=".6">${Array.from({ length: 14 }, (_, i) => `<line x1="${i * 22 + 7}" y1="0" x2="${i * 22 + 7}" y2="250"/>`).join("")}</g>
   ${lineas}${central}${est}${tren}
   ${insig("positivismo", 18, 22)}<text x="31" y="25.5" font-family="'Barlow Condensed',sans-serif" font-weight="600" font-size="9.5" fill="#0d1b2a">Positivismo</text>
   ${insig("utilitarismo", 18, 110)}<text x="31" y="113.5" font-family="'Barlow Condensed',sans-serif" font-weight="600" font-size="9.5" fill="#0d1b2a">Utilitarismo</text>
   ${insig("pragmatismo", 236, 184)}<text x="249" y="187.5" font-family="'Barlow Condensed',sans-serif" font-weight="600" font-size="9.5" fill="#0d1b2a">Pragmatismo</text>
   <g transform="translate(14 168) rotate(-4)">
     <rect width="116" height="62" rx="5" fill="#0d1b2a"/>
     <rect x="84" y="0" width="32" height="62" rx="5" fill="#f2a900"/><line x1="84" y1="5" x2="84" y2="57" stroke="#0d1b2a" stroke-width="1.4" stroke-dasharray="2.4 2.4"/>
     <text x="9" y="15" font-family="'Barlow Condensed',sans-serif" font-weight="600" font-size="8.5" letter-spacing=".8" fill="#9fb3c8">BOLETO · UTILIDAD</text>
     <text x="9" y="44" font-family="'Barlow Condensed',sans-serif" font-weight="800" font-size="27" fill="#fff">${hechas}<tspan font-size="15" fill="#9fb3c8"> / ${n}</tspan></text>
     <text x="9" y="55" font-family="'Barlow Condensed',sans-serif" font-weight="600" font-size="8" fill="#9fb3c8">${lleno ? "RECORRIDO COMPLETO" : "estaciones visitadas"}</text>
     <text x="100" y="36" text-anchor="middle" font-size="16">${lleno ? "🏁" : "🎫"}</text>
   </g>
  </svg>`;
}
const TEMA = {
  app: "utilidad", carpeta: "utilidad", nombre: "UTILIDAD", sigla: "U",
  sub: "Positivismo, utilitarismo y pragmatismo · 1789-1931",
  original: "Can they suffer?",
  intro: "Un viaje por la red de las ideas útiles. Comte quiso una ciencia de la sociedad; Bentham y Mill, leyes que hicieran feliz a la mayoría; Peirce, James, Dewey y Jane Addams, ideas que se pongan a prueba en la vida. <b>14 estaciones</b> en <b>tres líneas</b>, con textos en <b>inglés y francés</b> cotejados, conversaciones, dilemas y retos. Con parada en Bogotá: la gran polémica por Bentham.",
  botonEntrar: "Subir al tren 🚋",
  placeholderApodo: "Ej.: PasajeroDeLaL2",
  enLinea: "viajando por la red",
  carteroMin: 4,
  fraseDia: "📢 Aviso del día en el andén",
  pasoOriginal: { e: "📜", n: "Original", ir: "Leer el original 📜" },
  avisoOriginal: "📜 <b>Textos originales</b> en <b>inglés y francés</b>, con su cita exacta. Toca <b>«Traducir»</b> para ver la versión en español. Cuando no pudimos cotejar un texto en el original (Barreda, el Panóptico, Foucault, Harriet Taylor, algunas frases famosas), damos un <b>resumen en español</b> y lo decimos.",
  notaVoz: "La voz del teléfono lee el inglés y el francés con pronunciación actual.",
  avisoQuien: "Lee la frase original con su traducción y señala al autor: Comte, Darwin, Bentham, Mill, Peirce, James, Dewey o Addams.",
  lenguas: {
    en: { tts: "en-GB", n: "inglés", corto: "Inglés" },
    fr: { tts: "fr-FR", n: "francés", corto: "Francés" },
    pt: { tts: "pt-BR", n: "portugués", corto: "Portugués" },
    es: { tts: "es-ES", n: "español", corto: "Español" }
  },
  vidas: ["🎫", "🚋"],
  confeti: ["#f2a900", "#dc241f", "#0b6bcb", "#0d1b2a", "#ffffff"],
  musica: { nombre: "Hora punta", timbre: "marimba", base: 220, pulso: 0.32,
    escala: [220, 246.9, 277.2, 293.7, 329.6, 370, 415.3, 440], /* la mayor: tono alegre de anuncio de estación */
    melodia: [4, 2, 0, null, 4, 5, 4, null, 2, 3, 4, 7, null, 6, 4, null, 0, 2, 4, 5, 4, 2, 0, null], bajo: [0, 0, 3, 3, 4, 4, 0, 4] },
  ruta: {
    titulo: "🗺️ Las tres líneas",
    intro: "Tres líneas que se cruzan en una misma estación central: juzgar las ideas por sus efectos. Cada estación completada se marca en el plano de la red.",
    cabecera: (S, id) => `<div class="letrero" style="--c:${S.color}"><span class="circ">${LINEAS_U[id]}</span><div><b>${esc(S.nombre.replace(/^Línea [a-z]+: (.)/, (m, c) => c.toUpperCase()))}</b><i>${esc(S.lema || "")}</i></div><span class="flecha">→</span></div>`
  },
  fondosHistoria: (c) => [`linear-gradient(135deg,${c},#0d1b2a)`, "linear-gradient(135deg,#f2a900,#0d1b2a)", "linear-gradient(135deg,#dc241f,#0d1b2a)", "linear-gradient(135deg,#0b6bcb,#0d1b2a)"],
  iconosHistoria: ["", "🚇", "🎫"],
  examen: { id: "examen", e: "🏁", n: "La última estación", intro: "Fin del recorrido: preguntas de las tres líneas. Demuestra que sabes distinguir hechos, consecuencias y efectos prácticos." },
  juegosBase: { arena: { e: "⏱️", n: "Hora punta" } },
  notaCronos: "Las ideas no viajaron en línea recta: Bentham llegó a Bogotá antes que a muchas universidades inglesas, y Comte tuvo templos en Brasil, no en Francia. La historia de las ideas también es una red.",
  certificado: {
    titulo: "Pase de director de la red", l: "en",
    texto: "recorrió las tres líneas de la red —la ley de los tres estados de Comte y el positivismo latinoamericano, la evolución de Darwin y la crítica al darwinismo social, el principio de utilidad y el panóptico de Bentham, la polémica benthamista en la Nueva Granada, los placeres superiores y la libertad de Mill, la igualdad de Harriet Taylor, y el pragmatismo de Peirce, James, Dewey y Jane Addams— y superó el examen final",
    o: "Over himself, over his own body and mind, the individual is sovereign.", es: "Sobre sí mismo, sobre su propio cuerpo y su propia mente, el individuo es soberano.", ref: "Mill, Sobre la libertad, cap. I (1859)"
  },
  glosario: {
    titulo: "Guía de la red", corto: "Glosario", icono: "🧭",
    intro: "{n} palabras clave en inglés, francés y portugués. <b>Toca una tarjeta</b> para ver qué significa, cómo se lee y dónde la encuentras hoy.",
    ejemploBusca: "utility, harm principle, positif…",
    filtros: [["positivismo", "Positivismo", "#f2a900"], ["utilitarismo", "Utilitarismo", "#dc241f"], ["pragmatismo", "Pragmatismo", "#0b6bcb"]]
  },
  mapa: {
    titulo: "La red mundial", corto: "Mapa", alto: 100,
    intro: "Un esquema tipo mapa de metro: <b>no está a escala</b>. Muestra por dónde viajaron estas ideas entre Europa y América. Toca una estación.",
    nota: "La <b>L1 amarilla</b> lleva el positivismo de París a México y a Río de Janeiro; el ramal del Beagle une la casa de Darwin con las Galápagos. La <b>L2 roja</b> lleva a Bentham de Londres a Bogotá y a Mill de Londres a Aviñón. La <b>L3 azul</b> une Cambridge y Chicago, la casa del pragmatismo. El océano Atlántico no fue una barrera: fue el andén.",
    fondo: `<rect width="100" height="100" fill="#f7f8fa"/><g stroke="#e4e8ee" stroke-width=".25">${Array.from({ length: 11 }, (_, i) => `<line x1="${i * 10}" y1="0" x2="${i * 10}" y2="100"/><line x1="0" y1="${i * 10}" x2="100" y2="${i * 10}"/>`).join("")}</g>
    <path d="M48 -2 C52 20 46 40 52 60 C56 78 50 90 54 102 L64 102 C60 88 66 74 62 58 C58 40 64 22 60 -2 Z" fill="#dcebf7"/>
    <text x="56" y="76" font-size="2.6" fill="#5b86ad" font-family="'Barlow Condensed',sans-serif" font-weight="600" letter-spacing=".5" transform="rotate(-90 56 76)" text-anchor="middle">OCÉANO ATLÁNTICO</text>
    <text x="20" y="4.6" font-size="2.8" fill="#9aa5b1" font-family="'Barlow Condensed',sans-serif" font-weight="800" letter-spacing=".8">AMÉRICA</text>
    <text x="96" y="4.6" font-size="2.8" fill="#9aa5b1" font-family="'Barlow Condensed',sans-serif" font-weight="800" letter-spacing=".8" text-anchor="end">EUROPA</text>
    <g fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="M90 22 L84 8 H4 V66 H6" stroke="#fff" stroke-width="2.2"/><path d="M90 22 L84 8 H4 V66 H6" stroke="#f2a900" stroke-width="1.3" stroke-dasharray="2.2 1"/>
      <path d="M80 50 V38 L84 34" stroke="#fff" stroke-width="2.2"/><path d="M80 50 V38 L84 34" stroke="#f2a900" stroke-width="1.3"/>
      <path d="M84 34 L76 42 H62 L46 58 V78 L40 84" stroke="#fff" stroke-width="2.2"/><path d="M84 34 L76 42 H62 L46 58 V78 L40 84" stroke="#f2a900" stroke-width="1.3"/>
      <path d="M62 42 L58 46 H18 L12 40" stroke="#fff" stroke-width="2.2"/><path d="M62 42 L58 46 H18 L12 40" stroke="#f2a900" stroke-width="1.3"/>
      <path d="M76 16 V26 L70 32 V64 H30 L24 58" stroke="#fff" stroke-width="2.2"/><path d="M76 16 V26 L70 32 V64 H30 L24 58" stroke="#dc241f" stroke-width="1.3"/>
      <path d="M76 16 L80 12 H96 V46 H92" stroke="#fff" stroke-width="2.2"/><path d="M76 16 L80 12 H96 V46 H92" stroke="#dc241f" stroke-width="1.3"/>
      <path d="M30 26 L26 22 H14" stroke="#fff" stroke-width="2.2"/><path d="M30 26 L26 22 H14" stroke="#0b6bcb" stroke-width="1.3"/>
    </g>
    <text x="36" y="11.6" font-size="1.9" fill="#8a6d1f" font-family="'Barlow Condensed',sans-serif" font-weight="600">ramal del Beagle (1831-1836)</text>
    <g transform="translate(62 88)"><rect width="34" height="10" rx="1.6" fill="#0d1b2a"/><circle cx="4" cy="5" r="2.2" fill="#f2a900"/><text x="4" y="5.8" font-size="2" text-anchor="middle" fill="#0d1b2a" font-weight="800">L1</text><circle cx="9.5" cy="5" r="2.2" fill="#dc241f"/><text x="9.5" y="5.8" font-size="2" text-anchor="middle" fill="#fff" font-weight="800">L2</text><circle cx="15" cy="5" r="2.2" fill="#0b6bcb"/><text x="15" y="5.8" font-size="2" text-anchor="middle" fill="#fff" font-weight="800">L3</text><text x="19" y="5.9" font-size="2.3" fill="#fff" font-family="'Barlow Condensed',sans-serif" font-weight="600">no a escala</text></g>`
  },
  notaFuentes: `<p><b>Cómo se cotejaron los textos.</b> Comte, con la edición del Curso de filosofía positiva en hurlus.fr; Bentham, con la edición de la Introducción de la Universidad de Texas; Mill, con marxists.org (El utilitarismo y La sujeción de las mujeres) y la Universidad de Kentucky (Sobre la libertad); Darwin, con las variantes de darwin-online; Peirce, con la Universidad de Stanford; James, con Project Gutenberg y Standard Ebooks; Dewey, con la Universidad de Lisboa; Jane Addams, con American Yawp. El origen de «supervivencia del más apto» se tomó del Darwin Correspondence Project; la historia de Bentham en la Nueva Granada, del Bentham Project del University College de Londres.</p>
  <p>No pudimos cotejar en el original a Barreda, el prefacio del Panóptico, Foucault, Harriet Taylor, El origen del hombre ni algunas frases famosas («saber para prever», la divisa de Comte, «la cura de la democracia es más democracia»): van como <b>resumen en español</b> y lo indicamos. Las traducciones son versiones didácticas propias. Las conversaciones presentan las ideas de forma divertida: lo que «dicen» los personajes resume los pasajes citados.</p>`,
  introDiario: "Tu <b>bitácora de viaje</b>: anota qué decisión de tu vida o de tu comunidad analizarías por sus consecuencias, qué libertad defenderías con el principio del daño, o qué idea pondrías a prueba en la práctica. Tu profe lee tus reflexiones.",
  heroArte: () => `<div class="hero-plano">${planoMetro(300)}</div>`,
  tiles: () => `<div class="grid2">
   <div class="card click tile t-tranvia" onclick="ir('#/j/tranvia')"><div class="emo">🚋</div><h3>El dilema del tranvía</h3><div class="muted">Seis dilemas</div></div>
   <div class="card click tile t-dano" onclick="ir('#/j/dano')"><div class="emo">🗽</div><h3>¿Se puede prohibir?</h3><div class="muted">Mill</div></div>
   <div class="card click tile t-estados" onclick="ir('#/j/estados')"><div class="emo">🔭</div><h3>Los tres estados</h3><div class="muted">Comte</div></div>
   <div class="card click tile t-rank" onclick="ir('#/ranking')"><div class="emo">🤝</div><h3>Mi equipo</h3><div class="muted">Tu grupo ${esc(E.perfil.grupo)}</div></div>
  </div>`
};
