/* ==========================================================================
   GEIST · identidad de la app (textos, música, diseño). Lo lee el motor.
   Idea de diseño: EL CAMINANTE SOBRE EL MAR DE NIEBLA. Un crepúsculo romántico
   (pizarra que se vuelve rosa de amanecer), montañas en capas y bancos de
   niebla; las tarjetas son cristal escarchado. En el inicio, la espiral del
   espíritu: un camino que sube girando sobre las montañas, con una luz por
   cada estación, hasta la lechuza de Minerva en la cima.
   Títulos en Bodoni Moda (la letra de la época de Goethe y Hegel), cuerpo en
   Karla.
   ========================================================================== */
function espiralGeist(tam = 250) {
  const n = PARADAS.length, hechas = ESTACIONES.filter(id => E.estaciones[id]?.hecha).length;
  const cx = 125, y0 = 196, y1 = 70, vueltas = 2.6;
  const pt = t => { const a = Math.PI / 2 + t * vueltas * 2 * Math.PI, r = 86 * (1 - t) + 10; return [cx + Math.cos(a) * r, y0 - (y0 - y1) * t + Math.sin(a) * r * 0.28, Math.sin(a)]; };
  let atras = "", delante = "";
  for (let i = 0; i < 160; i++) { const [xa, ya, za] = pt(i / 160), [xb, yb] = pt((i + 1) / 160); const s = `<line x1="${xa.toFixed(1)}" y1="${ya.toFixed(1)}" x2="${xb.toFixed(1)}" y2="${yb.toFixed(1)}"/>`; if (za < 0) atras += s; else delante += s; }
  const nodos = PARADAS.map((p, i) => {
    const [x, y, z] = pt(i / (n - 1)), h = E.estaciones[p.id]?.hecha, c = SECCIONES[p.seccion].color, r = z < 0 ? 4.6 : 6;
    return `<g opacity="${z < 0 ? .75 : 1}"><title>${esc(p.nombre)}</title>${h ? `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r + 6}" fill="${c}" opacity=".28" class="aura"/>` : ""}<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${h ? c : "#1d2536"}" stroke="${c}" stroke-width="1.4"/>${h ? `<circle cx="${(x - r * .3).toFixed(1)}" cy="${(y - r * .3).toFixed(1)}" r="${(r * .3).toFixed(1)}" fill="#fff" opacity=".7"/>` : ""}</g>`;
  });
  const orden = PARADAS.map((p, i) => [pt(i / (n - 1))[2], nodos[i]]);
  const tras = orden.filter(o => o[0] < 0).map(o => o[1]).join(""), frente = orden.filter(o => o[0] >= 0).map(o => o[1]).join("");
  const sabio = hechas === n;
  return `<svg class="espiral" viewBox="0 0 250 250" width="${tam}" height="${tam}" role="img" aria-label="${hechas} de ${n} estaciones completadas">
   <defs><linearGradient id="g-cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b3550"/><stop offset=".62" stop-color="#7d6b84"/><stop offset="1" stop-color="#f0a6a0"/></linearGradient>
   <filter id="g-bruma"><feGaussianBlur stdDeviation="5"/></filter><radialGradient id="g-sol" cx="50%" cy="100%" r="60%"><stop offset="0" stop-color="#ffe2b0" stop-opacity=".9"/><stop offset="1" stop-color="#ffe2b0" stop-opacity="0"/></radialGradient>
   <clipPath id="g-marco"><circle cx="125" cy="125" r="118"/></clipPath></defs>
   <g clip-path="url(#g-marco)">
    <rect width="250" height="250" fill="url(#g-cielo)"/>
    <ellipse cx="125" cy="246" rx="140" ry="70" fill="url(#g-sol)"/>
    <path d="M0 190 L30 160 L52 176 L86 132 L112 168 L140 140 L168 170 L200 128 L230 162 L250 150 L250 250 L0 250Z" fill="#59506b" opacity=".85"/>
    <ellipse cx="120" cy="196" rx="150" ry="16" fill="#e9e3ee" opacity=".35" filter="url(#g-bruma)" class="niebla n1"/>
    <path d="M0 220 L40 188 L70 206 L108 176 L150 210 L186 186 L222 212 L250 198 L250 250 L0 250Z" fill="#3a3550"/>
    <ellipse cx="135" cy="226" rx="150" ry="14" fill="#f3eef5" opacity=".32" filter="url(#g-bruma)" class="niebla n2"/>
    <path d="M110 250 L125 222 L140 250Z" fill="#1d1b2a"/>
   </g>
   <circle cx="125" cy="125" r="118" fill="none" stroke="#e8c170" stroke-width="1.2" opacity=".7"/>
   <circle cx="125" cy="125" r="122" fill="none" stroke="#e8c170" stroke-width=".5" opacity=".4"/>
   <g stroke="#f3eef5" stroke-width="1.3" stroke-linecap="round" opacity=".35">${atras}</g>
   ${tras}
   <g stroke="#f3eef5" stroke-width="1.6" stroke-linecap="round" opacity=".75">${delante}</g>
   ${frente}
   <g transform="translate(125 48)" class="lechuza ${sabio ? "despierta" : ""}">
    <path d="M-11 6 Q-13 -8 -6 -13 L-8 -20 L-2 -15 Q0 -16 2 -15 L8 -20 L6 -13 Q13 -8 11 6 Q8 15 0 16 Q-8 15 -11 6Z" fill="${sabio ? "#e8c170" : "#d9cfc0"}" stroke="#1d1b2a" stroke-width="1"/>
    <circle cx="-4.6" cy="-6" r="4.2" fill="#fff8e6" stroke="#1d1b2a" stroke-width=".8"/><circle cx="4.6" cy="-6" r="4.2" fill="#fff8e6" stroke="#1d1b2a" stroke-width=".8"/>
    <circle cx="-4.6" cy="-6" r="1.9" fill="#1d1b2a" class="ojo"/><circle cx="4.6" cy="-6" r="1.9" fill="#1d1b2a" class="ojo"/>
    <path d="M-1.6 -2.4 L0 1 L1.6 -2.4Z" fill="#c0703c"/>
    <path d="M-5 4 Q0 7 5 4 M-5 8 Q0 11 5 8" stroke="#1d1b2a" stroke-width=".6" fill="none" opacity=".6"/>
    <path d="M-14 16 L14 16" stroke="#1d1b2a" stroke-width="2" stroke-linecap="round"/>
   </g>
   <g transform="translate(206 210)"><circle r="19" fill="rgba(20,27,43,.75)" stroke="#e8c170" stroke-width="1"/><text y="3" text-anchor="middle" font-family="'Bodoni Moda',serif" font-weight="700" font-size="16" fill="#f3eef5">${hechas}</text><text y="12" text-anchor="middle" font-family="Karla,sans-serif" font-size="6.5" fill="#e8c170">de ${n}</text></g>
  </svg>`;
}
const TEMA = {
  app: "geist", carpeta: "geist", nombre: "GEIST", sigla: "G",
  sub: "Idealismo alemán y romanticismo · 1790-1831",
  original: "Das Wahre ist das Ganze.",
  intro: "Unos jóvenes que compartían cuarto en Tubinga, un círculo de poetas en Jena, un explorador en los Andes y una escritora desterrada por Napoleón soñaron con unir razón, naturaleza, arte y libertad. Y Hegel lo convirtió en la odisea del espíritu. <b>14 estaciones</b> con textos en <b>alemán</b>, chats, juegos y retos.",
  botonEntrar: "Subir por la espiral 🌄",
  placeholderApodo: "Ej.: FlorAzul",
  enLinea: "contemplando el mar de niebla",
  carteroMin: 4,
  fraseDia: "🌄 El aforismo del día",
  pasoOriginal: { e: "📜", n: "Textos", ir: "Ver los textos 📜" },
  avisoOriginal: "📜 Frases auténticas en <b>alemán</b>, con su cita exacta. Toca <b>«Descifrar»</b> para ver la traducción. Cuando no pudimos cotejar un texto con una fuente fiable, damos un <b>resumen en español</b> y lo decimos, aunque la frase sea muy famosa.",
  notaVoz: "La voz del teléfono lee el alemán con pronunciación actual: sirve para «oír» el texto.",
  avisoQuien: "Lee la frase original, con su traducción, y elige quién la escribió: Schiller, Novalis, Fichte o Hegel.",
  lenguas: {
    de: { tts: "de-DE", n: "alemán", corto: "Alemán" },
    fr: { tts: "fr-FR", n: "francés", corto: "Francés" },
    es: { tts: "es-ES", n: "español", corto: "Español" }
  },
  vidas: ["🕯️", "🌫️"],
  confeti: ["#f0a6a0", "#8fb3c9", "#8fc1a9", "#e8c170", "#f3eef5"],
  musica: { nombre: "Nocturno de Jena", timbre: "flauta", base: 220, pulso: 0.62,
    escala: [220, 246.9, 261.6, 293.7, 329.6, 349.2, 392, 440], /* la menor: anhelo romántico */
    melodia: [4, 3, 2, 4, null, 7, 6, 5, 4, null, 2, 3, 4, 5, 4, 2, 1, null, 0, 2, 4, 3, 2, 0, null], bajo: [0, 0, 5, 5, 3, 3, 4, 4] },
  ruta: {
    titulo: "🌄 Las estaciones",
    intro: "Cuatro momentos, como cuatro cumbres sobre la niebla. Cada estación completada enciende una luz en la espiral del espíritu.",
    cabecera: (S, id) => { const i = ["romanticos", "yo", "naturaleza", "hegel"].indexOf(id); return `<div class="cumbre" style="--c:${S.color}"><svg viewBox="0 0 48 30" width="52" height="32"><path d="M0 30 L14 ${12 - i * 2} L22 20 L32 ${6 - i} L48 30Z" fill="${S.color}"/><path d="M0 26 Q24 20 48 26" stroke="#f3eef5" stroke-width="2" fill="none" opacity=".6"/></svg><div><small>${["Primera cumbre", "Segunda cumbre", "Tercera cumbre", "La cima"][i]}</small><b>${esc(S.nombre)}</b><i>${esc(S.lema || "")}</i></div></div>`; }
  },
  fondosHistoria: (c) => [`linear-gradient(180deg,#2b3550,${c})`, "linear-gradient(180deg,#2b3550,#8fb3c9)", "linear-gradient(180deg,#3a3550,#f0a6a0)", "linear-gradient(180deg,#2b3550,#e8c170)"],
  iconosHistoria: ["", "📜", "🌫️"],
  examen: { id: "examen", e: "🦉", n: "El vuelo de la lechuza", intro: "La lechuza de Minerva vuela al atardecer: ahora que recorriste el camino, compréndelo entero." },
  juegosBase: { arena: { e: "🌫️", n: "Contrarreloj en la niebla" } },
  notaCronos: "Las Lecciones de Hegel sobre la historia, la estética o la religión no las publicó él: las reconstruyeron sus alumnos con apuntes de clase después de su muerte (1831).",
  certificado: {
    titulo: "Diploma del saber absoluto", l: "de",
    texto: "recorrió las catorce estaciones del idealismo alemán y del romanticismo —Schiller, el círculo de Jena, Hölderlin, Fichte, Schelling, Humboldt, madame de Staël y la odisea del espíritu de Hegel: la dialéctica, el amo y el esclavo, la historia de la libertad, la eticidad y la lechuza de Minerva— y superó el examen final",
    o: "Das Wahre ist das Ganze.", es: "Lo verdadero es el todo.", ref: "Hegel, Fenomenología del espíritu, Prólogo (1807)"
  },
  glosario: {
    titulo: "Herbario del espíritu", corto: "Glosario", icono: "🌸",
    intro: "{n} palabras alemanas del idealismo y del romanticismo. <b>Toca una flor</b> para descubrir qué significa, cómo se lee y por qué importa hoy.",
    ejemploBusca: "Geist, Aufhebung, Bildung…",
    filtros: [["romanticos", "Románticos", "#f0a6a0"], ["yo", "Fichte", "#e3735e"], ["naturaleza", "Naturaleza", "#8fc1a9"], ["hegel", "Hegel", "#e8c170"]]
  },
  mapa: {
    titulo: "Las tierras del espíritu", corto: "Mapa", alto: 130,
    intro: "Las tierras de lengua alemana hacia 1800, con sus ríos (esquema aproximado). Toca un lugar.",
    nota: "Hacia 1800 no existía Alemania como Estado: había decenas de reinos, ducados y ciudades libres. Aun así, entre <b>Jena</b>, <b>Weimar</b>, <b>Tubinga</b> y <b>Berlín</b> (a pocos días de carruaje) se concentró una de las épocas más creativas de la filosofía. La flecha recuerda que <b>Humboldt</b> llevó esa mirada romántica de la naturaleza hasta los Andes… y a Santafé de Bogotá.",
    fondo: `<defs><linearGradient id="crep" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0a6a0" stop-opacity=".18"/><stop offset=".5" stop-color="#f0a6a0" stop-opacity="0"/><stop offset="1" stop-color="#8fb3c9" stop-opacity=".12"/></linearGradient><filter id="niebla"><feGaussianBlur stdDeviation="2.2"/></filter></defs><rect width="100" height="130" fill="#253047"/><polygon points="0.0,-1.5 0.0,18.6 5.2,17.8 15.5,15.5 21.6,13.9 28.9,16.3 32.0,10.8 35.6,8.5 33.5,4.6 35.1,-1.5" fill="#141b2b" stroke="#8fb3c9" stroke-opacity=".6" stroke-width=".3" stroke-linejoin="round"/><polygon points="46.4,-1.5 46.4,0.0 55.7,7.7 61.9,8.5 71.1,3.1 77.3,3.1 84.5,7.0 89.7,10.1 100.0,7.0 101.0,-1.5" fill="#141b2b" stroke="#8fb3c9" stroke-opacity=".6" stroke-width=".3" stroke-linejoin="round"/><polygon points="6.7,130.0 10.3,126.1 14.4,126.9 13.4,127.7 10.3,128.0 7.7,128.8" fill="#141b2b" stroke="#8fb3c9" stroke-opacity=".8" stroke-width=".3"/><polygon points="36.1,104.9 40.2,106.8 43.8,109.1 41.8,110.2 38.1,108.0" fill="#141b2b" stroke="#8fb3c9" stroke-opacity=".8" stroke-width=".3"/><path d="M38.1 107.6 L32.0 108.3 L21.6 109.0 L21.6 100.6 L23.2 93.2 L27.8 86.7 L30.6 79.1 L28.6 71.2 L21.6 65.6 L15.1 56.6 L13.1 52.2 L6.2 42.6 L0.0 41.8" fill="none" stroke="#8fb3c9" stroke-width="0.8" stroke-opacity=".75" stroke-linejoin="round" stroke-linecap="round"/><path d="M90.7 58.0 L84.9 54.9 L82.2 53.2 L77.3 47.0 L73.7 42.3 L65.5 41.2 L63.2 38.2 L64.4 24.8 L52.6 18.6 L46.3 16.3 L33.0 11.3" fill="none" stroke="#8fb3c9" stroke-width="0.75" stroke-opacity=".75" stroke-linejoin="round" stroke-linecap="round"/><path d="M30.9 102.9 L46.3 96.0 L56.7 90.5 L68.0 86.4 L82.1 93.3 L101.0 99.0" fill="none" stroke="#8fb3c9" stroke-width="0.7" stroke-opacity=".75" stroke-linejoin="round" stroke-linecap="round"/><path d="M30.6 79.1 L32.9 80.3 L38.4 84.5 L37.6 85.6 L38.1 89.8 L36.7 94.1 L32.3 99.5" fill="none" stroke="#8fb3c9" stroke-width="0.5" stroke-opacity=".75" stroke-linejoin="round" stroke-linecap="round"/><path d="M66.2 66.2 L60.4 61.1 L62.8 56.8 L65.1 53.4 L66.7 52.6 L66.7 48.3 L65.5 41.2" fill="none" stroke="#8fb3c9" stroke-width="0.5" stroke-opacity=".75" stroke-linejoin="round" stroke-linecap="round"/><path d="M28.6 71.2 L32.8 69.5 L39.2 72.0 L45.9 74.3 L50.5 71.2 L55.7 72.7 L62.9 69.6" fill="none" stroke="#8fb3c9" stroke-width="0.5" stroke-opacity=".75" stroke-linejoin="round" stroke-linecap="round"/><path d="M93.8 54.2 L91.0 44.0 L86.6 37.1 L81.4 32.2 L79.4 32.0" fill="none" stroke="#8fb3c9" stroke-width="0.4" stroke-opacity=".75" stroke-linejoin="round" stroke-linecap="round"/><ellipse cx="20" cy="40" rx="30" ry="6" fill="#dfe8ef" opacity=".07" filter="url(#niebla)"/><ellipse cx="70" cy="75" rx="34" ry="7" fill="#dfe8ef" opacity=".07" filter="url(#niebla)"/><ellipse cx="40" cy="112" rx="36" ry="6" fill="#dfe8ef" opacity=".07" filter="url(#niebla)"/><ellipse cx="85" cy="110" rx="20" ry="5" fill="#dfe8ef" opacity=".07" filter="url(#niebla)"/><line x1="5.2" y1="0" x2="5.2" y2="130" stroke="#8fb3c9" stroke-opacity=".07" stroke-width=".2"/><line x1="25.8" y1="0" x2="25.8" y2="130" stroke="#8fb3c9" stroke-opacity=".07" stroke-width=".2"/><line x1="46.4" y1="0" x2="46.4" y2="130" stroke="#8fb3c9" stroke-opacity=".07" stroke-width=".2"/><line x1="67.0" y1="0" x2="67.0" y2="130" stroke="#8fb3c9" stroke-opacity=".07" stroke-width=".2"/><line x1="87.6" y1="0" x2="87.6" y2="130" stroke="#8fb3c9" stroke-opacity=".07" stroke-width=".2"/><line x1="0" y1="117.6" x2="100" y2="117.6" stroke="#8fb3c9" stroke-opacity=".07" stroke-width=".2"/><line x1="0" y1="86.7" x2="100" y2="86.7" stroke="#8fb3c9" stroke-opacity=".07" stroke-width=".2"/><line x1="0" y1="55.7" x2="100" y2="55.7" stroke="#8fb3c9" stroke-opacity=".07" stroke-width=".2"/><line x1="0" y1="24.8" x2="100" y2="24.8" stroke="#8fb3c9" stroke-opacity=".07" stroke-width=".2"/><rect width="100" height="130" fill="url(#crep)"/><text x="3.1" y="5.4" font-size="2.1" fill="#8fb3c9" font-style="italic" opacity=".85" transform="rotate(0 3.1 5.4)">Mar del Norte</text><text x="63.9" y="2.3" font-size="2.0" fill="#8fb3c9" font-style="italic" opacity=".85" transform="rotate(0 63.9 2.3)">Mar Báltico</text><text x="16.0" y="59.6" font-size="1.9" fill="#8fb3c9" font-style="italic" opacity=".85" transform="rotate(-55 16.0 59.6)">Rin</text><text x="56.7" y="21.7" font-size="1.9" fill="#8fb3c9" font-style="italic" opacity=".85" transform="rotate(-20 56.7 21.7)">Elba</text><text x="49.5" y="96.7" font-size="1.8" fill="#8fb3c9" font-style="italic" opacity=".85" transform="rotate(14 49.5 96.7)">Danubio</text><text x="40.2" y="86.7" font-size="1.6" fill="#8fb3c9" font-style="italic" opacity=".85" transform="rotate(0 40.2 86.7)">Neckar</text><text x="68.0" y="49.5" font-size="1.6" fill="#8fb3c9" font-style="italic" opacity=".85" transform="rotate(0 68.0 49.5)">Saale</text><text x="41.8" y="71.2" font-size="1.6" fill="#8fb3c9" font-style="italic" opacity=".85" transform="rotate(0 41.8 71.2)">Meno</text><text x="45.9" y="109.1" font-size="1.6" fill="#8fb3c9" font-style="italic" opacity=".85" transform="rotate(0 45.9 109.1)">Lago de Constanza</text><text x="7.2" y="123.5" font-size="1.6" fill="#8fb3c9" font-style="italic" opacity=".85" transform="rotate(0 7.2 123.5)">Lago de Ginebra</text><g opacity=".9"><path d="M14 66 L3 66" fill="none" stroke="#e8c170" stroke-width=".5" stroke-dasharray="1.2 .8"/><path d="M1.5 66 L3.8 64.6 L3.8 67.4 Z" fill="#e8c170"/></g><g transform="translate(70 125)"><rect width="9.6" height=".9" fill="#e8c170"/><rect x="9.6" width="9.6" height=".9" fill="none" stroke="#e8c170" stroke-width=".25"/><text y="-1" font-size="1.7" fill="#e8c170">0</text><text x="19.2" y="-1" font-size="1.7" fill="#e8c170" text-anchor="end">≈ 130 km</text></g>`
  },
  notaFuentes: `<p><b>Cómo se cotejaron estas fuentes.</b> La Fenomenología del espíritu (Prólogo) con el texto alemán de marxists.org; las Lecciones sobre la filosofía de la historia y los Granos de polen de Novalis con Projekt Gutenberg-DE; la carta 15 de Schiller con un PDF del texto alemán; la Primera introducción de Fichte con un PDF de muestra de la editorial Meiner.</p>
  <p>No pudimos abrir en una fuente fiable el texto alemán de dos frases muy famosas de Hegel (la razón y la realidad, la lechuza de Minerva), ni los pasajes de Schelling, Hölderlin, Humboldt y madame de Staël: los damos como <b>resumen en español</b> y lo indicamos. La carta de Hegel sobre Napoleón se tradujo desde la versión inglesa. Las traducciones son versiones didácticas propias. Los chats presentan las ideas de forma divertida: lo que «dicen» los personajes resume los pasajes citados.</p>`,
  introDiario: "Hegel decía que la filosofía es «su tiempo captado en pensamientos». Escribe aquí cómo ves <b>tu</b> tiempo, qué contradicciones encuentras y cómo podrían superarse. Tu profe lee tus reflexiones.",
  heroArte: () => `<div class="hero-espiral">${espiralGeist(272)}</div>`,
  tiles: () => `<div class="grid2">
   <div class="card click tile t-amo" onclick="ir('#/j/amo')"><div class="emo">⛓️</div><h3>Amo y esclavo</h3><div class="muted">El reconocimiento</div></div>
   <div class="card click tile t-pisos" onclick="ir('#/j/pisos')"><div class="emo">🏔️</div><h3>La montaña de Humboldt</h3><div class="muted">Pisos térmicos</div></div>
   <div class="card click tile t-odisea" onclick="ir('#/j/odisea')"><div class="emo">🌷</div><h3>Del capullo al fruto</h3><div class="muted">La dialéctica</div></div>
   <div class="card click tile t-rank" onclick="ir('#/ranking')"><div class="emo">🤝</div><h3>Mi equipo</h3><div class="muted">Tu grupo ${esc(E.perfil.grupo)}</div></div>
  </div>`
};
