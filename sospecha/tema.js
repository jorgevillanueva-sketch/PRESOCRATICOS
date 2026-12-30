/* ==========================================================================
   SOSPECHA · identidad de la app (textos, música, diseño). Lo lee el motor.
   Idea de diseño: EL TABLERO DEL DETECTIVE. Paul Ricoeur llamó a Marx,
   Nietzsche y Freud «maestros de la sospecha»: aquí el estudiante investiga
   un caso. Corcho, fichas de archivo mecanografiadas, carpetas de manila,
   sellos de «CONFIDENCIAL», chinchetas e hilo rojo. En el inicio, el tablero
   de pruebas: cada estación completada revela la foto de un sospechoso y la
   une con hilo rojo a las demás.
   Títulos en Anton (cartel de periódico), fichas en Special Elite (máquina
   de escribir), lectura en Work Sans.
   ========================================================================== */
function tableroSospecha(tam = 250) {
  const n = PARADAS.length, hechas = ESTACIONES.filter(id => E.estaciones[id]?.hecha).length;
  const filas = {}; PARADAS.forEach(p => (filas[p.seccion] = filas[p.seccion] || []).push(p));
  const orden = ["individuo", "sociedad", "valores", "inconsciente"], pos = {};
  orden.forEach((s, r) => { const f = filas[s] || [], ini = f.length < 4 ? 18 : 125 - (f.length * 56 - 12) / 2; f.forEach((p, i) => { pos[p.id] = [ini + i * 56, 12 + r * 58]; }); });
  const rot = i => [-4, 3, -2, 5, -3, 2, -5, 4, -1, 3, -4, 2, 5, -3, 1][i % 15];
  const corto = q => q.replace("Arthur ", "").replace("Søren ", "").replace("Ludwig ", "").replace("Karl Marx y Friedrich Engels", "Marx y Engels").replace("Karl ", "").replace("Friedrich ", "").replace("Sigmund ", "").replace("Flora ", "F. ");
  const done = PARADAS.filter(p => E.estaciones[p.id]?.hecha);
  let hilos = "";
  for (let i = 1; i < done.length; i++) { const [x1, y1] = pos[done[i - 1].id], [x2, y2] = pos[done[i].id]; const ax = x1 + 22, ay = y1 + 3, bx = x2 + 22, by = y2 + 3; hilos += `<path d="M${ax} ${ay} Q${(ax + bx) / 2} ${Math.max(ay, by) + 18} ${bx} ${by}" fill="none" stroke="#c0392b" stroke-width="1.3" opacity=".9"/>`; }
  const fotos = PARADAS.map((p, i) => {
    const [x, y] = pos[p.id], h = E.estaciones[p.id]?.hecha, c = SECCIONES[p.seccion].color;
    return `<g transform="translate(${x} ${y}) rotate(${rot(i)} 22 25)"><title>${esc(p.nombre)}</title>
     <rect x="1.5" y="2" width="44" height="50" fill="#000" opacity=".18"/>
     <rect width="44" height="50" fill="#fbf8f1"/>
     <rect x="3" y="3" width="38" height="33" fill="${h ? c : "#3b3a36"}"/>
     ${h ? `<text x="22" y="25.5" text-anchor="middle" font-size="17">${p.emoji}</text>` : `<circle cx="22" cy="15" r="6" fill="#55534d"/><path d="M11 36 Q22 20 33 36Z" fill="#55534d"/><text x="22" y="18.5" text-anchor="middle" font-family="Anton,sans-serif" font-size="10" fill="#8b887f">?</text>`}
     <text x="22" y="45.5" text-anchor="middle" font-family="'Special Elite',monospace" font-size="6" fill="#1b1b1b">${esc(h ? corto(p.quien) : "N.º " + (i + 1))}</text>
    </g>`;
  }).join("");
  const pins = PARADAS.map(p => { const [x, y] = pos[p.id]; return `<circle cx="${x + 22}" cy="${y + 3}" r="2.6" fill="${E.estaciones[p.id]?.hecha ? "#c0392b" : "#d9b44a"}" stroke="#5a1a12" stroke-width=".6"/>`; }).join("");
  const cerrado = hechas === n;
  return `<svg class="tablero" viewBox="0 0 250 250" width="${tam}" height="${tam}" role="img" aria-label="${hechas} de ${n} estaciones completadas">
   <defs><pattern id="corcho" width="9" height="9" patternUnits="userSpaceOnUse"><rect width="9" height="9" fill="#b88a5a"/><circle cx="2" cy="3" r=".9" fill="#9c6f42"/><circle cx="6.5" cy="7" r=".7" fill="#caa06f"/><circle cx="7" cy="1.5" r=".5" fill="#8f633a"/><circle cx="3.5" cy="7.5" r=".4" fill="#d1aa7a"/></pattern></defs>
   <rect x="0" y="0" width="250" height="250" rx="6" fill="#6b4a2b"/>
   <rect x="6" y="6" width="238" height="238" rx="3" fill="url(#corcho)"/>
   ${fotos}${hilos}${pins}
   <g transform="translate(206 214) rotate(-12)" opacity=".92"><rect x="-34" y="-12" width="68" height="24" rx="3" fill="none" stroke="#c0392b" stroke-width="2.2"/><text y="-1" text-anchor="middle" font-family="Anton,sans-serif" font-size="10" letter-spacing="1" fill="#c0392b">${cerrado ? "CASO CERRADO" : "CASO ABIERTO"}</text><text y="9" text-anchor="middle" font-family="'Special Elite',monospace" font-size="7.5" fill="#c0392b">${hechas} / ${n} pruebas</text></g>
  </svg>`;
}
const TEMA = {
  app: "sospecha", carpeta: "sospecha", nombre: "SOSPECHA", sigla: "S",
  sub: "Los maestros de la sospecha · 1818-1939",
  original: "Gott ist todt!",
  intro: "Un caso abierto: ¿podemos confiar en lo que creemos de nosotros mismos? Schopenhauer y Kierkegaard sospecharon de la razón; Feuerbach, Marx y Flora Tristán, de la economía y el poder; Nietzsche, de la moral; Freud, de la propia conciencia. <b>15 expedientes</b> con textos en <b>alemán</b> cotejados, interrogatorios, juegos y retos.",
  botonEntrar: "Abrir el expediente 🕵️",
  placeholderApodo: "Ej.: SabuesoDeViena",
  enLinea: "investigando el caso",
  carteroMin: 4,
  fraseDia: "🔍 La pista del día",
  pasoOriginal: { e: "🗂️", n: "Pruebas", ir: "Ver las pruebas 🗂️" },
  avisoOriginal: "🗂️ <b>Pruebas documentales</b>: frases auténticas en <b>alemán</b>, con su cita exacta. Toca <b>«Descifrar»</b> para ver la traducción. Un buen detective no inventa pruebas: cuando no pudimos cotejar un texto (Kierkegaard en danés, Flora Tristán, algunas frases famosas), damos un <b>resumen en español</b> y lo decimos.",
  notaVoz: "La voz del teléfono lee el alemán con pronunciación actual. Algunos textos conservan la ortografía del siglo XIX («todt», «Thier»): la voz los lee igual.",
  avisoQuien: "Lee la frase original con su traducción y señala al autor: Schopenhauer, Feuerbach, Marx, Nietzsche o Freud.",
  lenguas: {
    de: { tts: "de-DE", n: "alemán", corto: "Alemán" },
    da: { tts: "da-DK", n: "danés", corto: "Danés" },
    fr: { tts: "fr-FR", n: "francés", corto: "Francés" },
    es: { tts: "es-ES", n: "español", corto: "Español" }
  },
  vidas: ["🔍", "📎"],
  confeti: ["#c0392b", "#2f5d8a", "#7b2d5b", "#1f7a6d", "#e0a526"],
  musica: { nombre: "Blues del detective", timbre: "campana", base: 196, pulso: 0.5,
    escala: [196, 233.1, 261.6, 277.2, 293.7, 349.2, 392, 466.2], /* escala de blues en sol */
    melodia: [0, null, 1, 2, 3, 4, null, 4, 3, 1, null, 0, 1, 0, null, 5, 4, 3, 4, null, 2, 1, 0, null], bajo: [0, 0, 2, 2, 0, 0, 4, 2] },
  ruta: {
    titulo: "🗂️ Los expedientes",
    intro: "Cuatro carpetas, cuatro sospechas. Cada estación completada revela la foto de un sospechoso en el tablero.",
    cabecera: (S, id) => { const i = ["individuo", "sociedad", "valores", "inconsciente"].indexOf(id); return `<div class="carpeta" style="--c:${S.color}"><span class="pestana">EXP. ${"ABCD"[i]}</span><div><b>${esc(S.nombre.replace(/^Expediente [A-D]: (.)/, (m, c) => c.toUpperCase()))}</b><i>${esc(S.lema || "")}</i></div><span class="sello">CONFIDENCIAL</span></div>`; }
  },
  fondosHistoria: (c) => [`linear-gradient(135deg,${c},#1b1b1b)`, "linear-gradient(135deg,#2f5d8a,#1b1b1b)", "linear-gradient(135deg,#c0392b,#1b1b1b)", "linear-gradient(135deg,#7b2d5b,#1b1b1b)"],
  iconosHistoria: ["", "🗂️", "🔍"],
  examen: { id: "examen", e: "⚖️", n: "El juicio final del caso", intro: "Todas las pruebas están sobre la mesa. Demuestra que sabes distinguir sospechas, hechos y leyendas." },
  juegosBase: { arena: { e: "⏱️", n: "Interrogatorio contrarreloj" } },
  notaCronos: "Muchas obras clave se publicaron tarde: los Manuscritos de Marx de 1844 salieron en 1932, y los apuntes de Nietzsche fueron editados (y manipulados) por su hermana. Por eso los investigadores usan ediciones críticas.",
  certificado: {
    titulo: "Placa de maestro de la sospecha", l: "de",
    texto: "investigó los quince expedientes de la sospecha —la voluntad y el pesimismo de Schopenhauer, la angustia de Kierkegaard, la crítica de la religión de Feuerbach, la alienación y la lucha de clases de Marx, la unión obrera de Flora Tristán, la muerte de Dios, la genealogía y el superhombre de Nietzsche, y el inconsciente, el ello y el malestar de Freud— y superó el examen final",
    o: "Wo Es war, soll Ich werden.", es: "Donde era ello, ha de llegar a ser yo.", ref: "Freud, Nuevas lecciones, lección 31 (1933)"
  },
  glosario: {
    titulo: "Archivo de términos", corto: "Glosario", icono: "🗃️",
    intro: "{n} palabras clave en alemán, danés y francés. <b>Toca una ficha</b> para descubrir qué significa, cómo se lee y por qué importa hoy.",
    ejemploBusca: "Wille, Übermensch, Es…",
    filtros: [["individuo", "Individuo", "#2f5d8a"], ["sociedad", "Sociedad", "#c0392b"], ["valores", "Valores", "#7b2d5b"], ["inconsciente", "Inconsciente", "#1f7a6d"]]
  },
  mapa: {
    titulo: "El mapa del caso", corto: "Mapa", alto: 100,
    intro: "Europa en el siglo XIX: dónde nacieron, vivieron y escribieron los sospechosos (esquema aproximado). Toca un lugar.",
    nota: "El <b>hilo rojo</b> sigue tres recorridos: Marx (Tréveris, París, Bruselas, Londres), Nietzsche (Röcken, Basilea, Sils Maria, Turín) y Freud (Příbor, Viena, Londres). Casi todos fueron <b>exiliados o errantes</b>: la sospecha rara vez dejó vivir tranquilo a quien la practicaba. La flecha recuerda el viaje de Flora Tristán a <b>Perú</b>.",
    fondo: `<defs><pattern id="olas" width="3" height="3" patternUnits="userSpaceOnUse"><path d="M0 1.5 Q.75 .8 1.5 1.5 T3 1.5" fill="none" stroke="#7d9692" stroke-width=".18" opacity=".7"/></pattern></defs><rect width="100" height="100" fill="#efe6d2"/><polygon points="-4.2,113.3 -4.2,96.7 5.0,96.7 13.3,97.3 15.4,90.0 15.8,78.7 11.7,71.7 8.3,69.7 2.5,68.0 0.8,64.0 4.2,62.0 8.3,61.3 12.5,62.3 14.2,62.3 12.9,55.3 15.6,55.7 16.2,57.7 21.7,57.0 21.7,55.3 27.1,52.7 27.5,47.3 31.2,46.0 35.8,44.3 37.5,40.7 39.6,37.3 40.6,33.7 42.1,31.0 45.8,30.3 50.0,29.3 56.7,26.7 57.9,24.0 56.7,16.7 55.0,10.0 56.7,6.0 65.0,2.0 65.0,-6.7 -4.2,-6.7" fill="#c9d6d3" stroke="#3b3a36" stroke-width=".35" stroke-linejoin="round"/><polygon points="-4.2,113.3 -4.2,96.7 5.0,96.7 13.3,97.3 15.4,90.0 15.8,78.7 11.7,71.7 8.3,69.7 2.5,68.0 0.8,64.0 4.2,62.0 8.3,61.3 12.5,62.3 14.2,62.3 12.9,55.3 15.6,55.7 16.2,57.7 21.7,57.0 21.7,55.3 27.1,52.7 27.5,47.3 31.2,46.0 35.8,44.3 37.5,40.7 39.6,37.3 40.6,33.7 42.1,31.0 45.8,30.3 50.0,29.3 56.7,26.7 57.9,24.0 56.7,16.7 55.0,10.0 56.7,6.0 65.0,2.0 65.0,-6.7 -4.2,-6.7" fill="url(#olas)"/><polygon points="65.0,2.0 64.6,5.3 63.8,8.7 66.2,10.7 65.4,14.0 63.3,16.7 62.1,20.0 62.5,22.7 66.2,26.0 72.5,24.0 80.0,27.0 89.6,23.0 98.3,21.7 102.5,24.0 102.5,-6.7 90.4,-6.7 90.4,0.0 90.0,4.7 89.2,9.3 87.1,12.7 82.1,12.3 80.0,17.3 74.6,17.3 73.3,13.3 70.8,9.3 70.4,4.0 69.2,-6.7 65.0,-6.7" fill="#c9d6d3" stroke="#3b3a36" stroke-width=".35" stroke-linejoin="round"/><polygon points="65.0,2.0 64.6,5.3 63.8,8.7 66.2,10.7 65.4,14.0 63.3,16.7 62.1,20.0 62.5,22.7 66.2,26.0 72.5,24.0 80.0,27.0 89.6,23.0 98.3,21.7 102.5,24.0 102.5,-6.7 90.4,-6.7 90.4,0.0 90.0,4.7 89.2,9.3 87.1,12.7 82.1,12.3 80.0,17.3 74.6,17.3 73.3,13.3 70.8,9.3 70.4,4.0 69.2,-6.7 65.0,-6.7" fill="url(#olas)"/><polygon points="32.9,113.3 33.3,103.3 33.5,100.7 35.8,98.0 40.8,97.3 43.3,98.7 46.7,99.3 51.3,95.3 55.0,94.0 57.9,90.7 61.7,92.7 63.8,96.7 64.6,100.3 67.1,104.0 69.2,113.3" fill="#c9d6d3" stroke="#3b3a36" stroke-width=".35" stroke-linejoin="round"/><polygon points="32.9,113.3 33.3,103.3 33.5,100.7 35.8,98.0 40.8,97.3 43.3,98.7 46.7,99.3 51.3,95.3 55.0,94.0 57.9,90.7 61.7,92.7 63.8,96.7 64.6,100.3 67.1,104.0 69.2,113.3" fill="url(#olas)"/><polygon points="72.1,92.0 72.5,84.0 75.0,82.0 78.3,82.7 77.5,86.0 80.4,85.3 83.3,90.0 87.1,96.0 93.3,100.0 97.9,103.3 102.5,106.7 102.5,113.3 87.5,113.3 87.1,107.3 82.5,106.7 80.0,104.0 77.5,96.7 73.3,93.3" fill="#c9d6d3" stroke="#3b3a36" stroke-width=".35" stroke-linejoin="round"/><polygon points="72.1,92.0 72.5,84.0 75.0,82.0 78.3,82.7 77.5,86.0 80.4,85.3 83.3,90.0 87.1,96.0 93.3,100.0 97.9,103.3 102.5,106.7 102.5,113.3 87.5,113.3 87.1,107.3 82.5,106.7 80.0,104.0 77.5,96.7 73.3,93.3" fill="url(#olas)"/><polygon points="46.5,78.7 47.9,77.0 49.6,77.3 49.2,77.7 47.9,77.7 46.9,78.0" fill="#c9d6d3" stroke="#3b3a36" stroke-width=".35" stroke-linejoin="round"/><polygon points="46.5,78.7 47.9,77.0 49.6,77.3 49.2,77.7 47.9,77.7 46.9,78.0" fill="url(#olas)"/><polygon points="-2.9,53.0 3.3,51.0 8.3,49.0 15.4,48.3 22.1,48.3 26.7,45.7 24.6,43.3 27.5,39.3 28.1,35.7 24.6,33.7 22.1,32.7 21.2,29.3 19.2,26.0 15.8,22.7 14.2,16.0 12.1,14.0 10.0,13.0 9.2,11.3 10.4,9.3 13.3,3.3 12.1,2.0 5.8,2.0 4.2,0.0 7.9,-4.0 0.0,-4.0 -1.2,-1.3 -2.9,3.3 -2.5,7.3 -5.0,9.3 -2.5,11.3 -1.7,14.7 -3.8,18.0 0.4,20.0 -0.4,22.3 2.5,21.0 7.1,20.3 6.2,24.0 8.3,27.0 8.3,30.7 1.7,31.3 3.8,34.0 0.8,35.0 3.8,38.0 -1.2,41.0 4.2,42.7 8.3,43.3 6.2,45.3 1.7,46.3 -1.7,49.3" fill="#efe6d2" stroke="#3b3a36" stroke-width=".35" stroke-linejoin="round"/><polygon points="67.1,15.3 70.0,13.3 73.3,13.3 72.5,17.3 70.8,20.3 67.5,18.7" fill="#efe6d2" stroke="#3b3a36" stroke-width=".35" stroke-linejoin="round"/><polygon points="56.7,100.7 60.0,100.0 60.4,110.0 57.5,109.3" fill="#efe6d2" stroke="#3b3a36" stroke-width=".35" stroke-linejoin="round"/><line x1="20.8" y1="0" x2="20.8" y2="100" stroke="#3b3a36" stroke-opacity=".12" stroke-width=".2" stroke-dasharray="1 1"/><line x1="41.7" y1="0" x2="41.7" y2="100" stroke="#3b3a36" stroke-opacity=".12" stroke-width=".2" stroke-dasharray="1 1"/><line x1="62.5" y1="0" x2="62.5" y2="100" stroke="#3b3a36" stroke-opacity=".12" stroke-width=".2" stroke-dasharray="1 1"/><line x1="83.3" y1="0" x2="83.3" y2="100" stroke="#3b3a36" stroke-opacity=".12" stroke-width=".2" stroke-dasharray="1 1"/><line x1="0" y1="86.7" x2="100" y2="86.7" stroke="#3b3a36" stroke-opacity=".12" stroke-width=".2" stroke-dasharray="1 1"/><line x1="0" y1="53.3" x2="100" y2="53.3" stroke="#3b3a36" stroke-opacity=".12" stroke-width=".2" stroke-dasharray="1 1"/><line x1="0" y1="20.0" x2="100" y2="20.0" stroke="#3b3a36" stroke-opacity=".12" stroke-width=".2" stroke-dasharray="1 1"/><polyline points="48.5,55.0 30.6,60.9 39.0,47.7 20.3,43.3" fill="none" stroke="#c0392b" stroke-width=".45" stroke-opacity=".75" stroke-dasharray="2 .8"/><polyline points="71.3,45.3 52.5,69.6 61.5,77.1 52.9,86.2" fill="none" stroke="#c0392b" stroke-width=".45" stroke-opacity=".75" stroke-dasharray="2 .8"/><polyline points="96.1,55.7 89.0,65.3 20.3,43.3" fill="none" stroke="#c0392b" stroke-width=".45" stroke-opacity=".75" stroke-dasharray="2 .8"/><text x="31.7" y="16.0" font-size="2.2" fill="#4f6b67" font-style="italic" font-family="Special Elite,monospace">Mar del Norte</text><text x="85.4" y="20.0" font-size="2.0" fill="#4f6b67" font-style="italic" font-family="Special Elite,monospace">Mar Báltico</text><text x="1.7" y="80.0" font-size="2.0" fill="#4f6b67" font-style="italic" font-family="Special Elite,monospace">Océano Atlántico</text><text x="37.5" y="106.7" font-size="1.9" fill="#4f6b67" font-style="italic" font-family="Special Elite,monospace">Mar Mediterráneo</text><text x="80.0" y="97.3" font-size="1.7" fill="#4f6b67" font-style="italic" font-family="Special Elite,monospace">Mar Adriático</text><g opacity=".9"><path d="M14 88 Q8 92 2 95" fill="none" stroke="#c0392b" stroke-width=".55" stroke-dasharray="1.2 .8"/><path d="M1.6 95.2 L3.8 93.3 L4.2 95.6 Z" fill="#c0392b"/></g><g transform="translate(4 4)"><rect width="30" height="7" fill="#f6efe0" stroke="#3b3a36" stroke-width=".3" transform="rotate(-2)"/><text x="2" y="4.6" font-size="2.6" fill="#c0392b" font-family="Special Elite,monospace" transform="rotate(-2)">EVIDENCIA N.º 12</text></g><g transform="translate(72 96)"><rect width="8.3" height=".9" fill="#3b3a36"/><rect x="8.3" width="8.3" height=".9" fill="none" stroke="#3b3a36" stroke-width=".25"/><text y="-1" font-size="1.7" fill="#3b3a36">0</text><text x="16.6" y="-1" font-size="1.7" fill="#3b3a36" text-anchor="end">≈ 280 km</text></g>`
  },
  notaFuentes: `<p><b>Cómo se cotejaron las pruebas.</b> Schopenhauer, Feuerbach, Nietzsche (La gaya ciencia y Zaratustra), el Prólogo de 1859 de Marx y la lección 31 de Freud, con Projekt Gutenberg-DE; los Manuscritos de 1844, las Tesis sobre Feuerbach (versión original) y el Manifiesto, con el archivo alemán de marxists.org; la Genealogía de la moral, con la edición de 1887 en austria-forum.org. Se conserva la ortografía antigua de las fuentes («todt», «Thier», «Werthe», «kömmt»).</p>
  <p>No pudimos cotejar en el original a Kierkegaard (danés), Flora Tristán, El nacimiento de la tragedia, la «vía regia» de Freud, El malestar en la cultura ni la frase de Marx sobre el «opio del pueblo» (solo la versión inglesa): van como <b>resumen en español</b> y lo indicamos. Las anécdotas dudosas (el caballo de Turín) se señalan como tales. Las traducciones son versiones didácticas propias. Los interrogatorios presentan las ideas de forma divertida: lo que «dicen» los personajes resume los pasajes citados.</p>`,
  introDiario: "Tu <b>diario de detective</b>: anota qué sospechas has descubierto en tu propia vida (una idea que creías natural, un deseo escondido, un valor heredado), qué pruebas tienes y qué conclusión sacas. Tu profe lee tus reflexiones.",
  heroArte: () => `<div class="hero-tablero">${tableroSospecha(272)}</div>`,
  tiles: () => `<div class="grid2">
   <div class="card click tile t-sosp" onclick="ir('#/j/sospechoso')"><div class="emo">🕵️</div><h3>¿Quién es el sospechoso?</h3><div class="muted">Marx, Nietzsche o Freud</div></div>
   <div class="card click tile t-pistas" onclick="ir('#/j/pistas')"><div class="emo">🧩</div><h3>Interroga al sospechoso</h3><div class="muted">Pistas</div></div>
   <div class="card click tile t-aparato" onclick="ir('#/j/aparato')"><div class="emo">🧊</div><h3>¿Ello, yo o superyó?</h3><div class="muted">Freud</div></div>
   <div class="card click tile t-rank" onclick="ir('#/ranking')"><div class="emo">🤝</div><h3>Mi equipo</h3><div class="muted">Tu grupo ${esc(E.perfil.grupo)}</div></div>
  </div>`
};
