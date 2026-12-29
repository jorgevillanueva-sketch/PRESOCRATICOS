/* ==========================================================================
   LUCES · identidad de la app (textos, música, diseño). Lo lee el motor.
   Idea de diseño: un SALÓN PARISINO DE NOCHE. Azul medianoche, dorado de
   vela y acentos rococó en rosa, menta y lavanda. Títulos en Playfair
   Display, textos originales en Libre Baskerville (heredera del tipógrafo
   John Baskerville, contemporáneo de las Luces) y cuerpo en Source Sans 3.
   En el inicio, una araña de cristal con 14 velas: cada estación completada
   enciende una vela. Ilustrarse es, literalmente, encender luces.
   ========================================================================== */
function aranaLuces(tam = 240) {
  const n = PARADAS.length, cx = 120;
  /* 8 velas abajo y 6 arriba, sobre dos elipses */
  const pos = [];
  for (let k = 0; k < 8; k++) { const a = Math.PI * (0.06 + 0.88 * k / 7); pos.push([cx - Math.cos(a) * 98, 150 + Math.sin(a) * 14]); }
  for (let k = 0; k < 6; k++) { const a = Math.PI * (0.1 + 0.8 * k / 5); pos.push([cx - Math.cos(a) * 62, 96 + Math.sin(a) * 9]); }
  const orden = PARADAS.map((_, i) => i); /* abajo: estaciones 1-8; arriba: 9-14 */
  const brazos = pos.map(([x, y], i) => {
    const base = i < 8 ? 176 : 118, ctrl = i < 8 ? 182 : 124;
    return `<path d="M${cx} ${base} Q${((x + cx) / 2).toFixed(1)} ${ctrl} ${x.toFixed(1)} ${(y + 14).toFixed(1)}" fill="none" stroke="#c99a3c" stroke-width="2.2" stroke-linecap="round"/>`;
  }).join("");
  const velas = orden.map(i => {
    const p = PARADAS[i], [x, y] = pos[i], h = E.estaciones[p.id]?.hecha, c = SECCIONES[p.seccion].color;
    const d = (i * 0.37 % 1.6).toFixed(2);
    return `<g><title>${esc(p.nombre)}</title>
     <ellipse cx="${x.toFixed(1)}" cy="${(y + 14).toFixed(1)}" rx="7" ry="2.4" fill="#c99a3c"/>
     <rect x="${(x - 3.2).toFixed(1)}" y="${y.toFixed(1)}" width="6.4" height="14" rx="1.4" fill="${h ? "#fff6e0" : "#9aa0b8"}" stroke="${h ? c : "#5d6488"}" stroke-width=".8"/>
     <line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${x.toFixed(1)}" y2="${(y - 2.5).toFixed(1)}" stroke="#2a2a2a" stroke-width=".8"/>
     ${h ? `<circle cx="${x.toFixed(1)}" cy="${(y - 6).toFixed(1)}" r="11" fill="url(#halo-${p.seccion})"/>
     <path class="llama" style="animation-delay:-${d}s" d="M${x.toFixed(1)} ${(y - 13).toFixed(1)} C${(x + 4.2).toFixed(1)} ${(y - 7).toFixed(1)} ${(x + 3.2).toFixed(1)} ${(y - 2.2).toFixed(1)} ${x.toFixed(1)} ${(y - 2.2).toFixed(1)} C${(x - 3.2).toFixed(1)} ${(y - 2.2).toFixed(1)} ${(x - 4.2).toFixed(1)} ${(y - 7).toFixed(1)} ${x.toFixed(1)} ${(y - 13).toFixed(1)} Z" fill="url(#llama)"/>` : ""}
    </g>`;
  }).join("");
  const gotas = [36, 58, 82, 104, 136, 158, 182, 204].map((x, k) => `<g><line x1="${x}" y1="${k % 2 ? 172 : 168}" x2="${x}" y2="${k % 2 ? 182 : 186}" stroke="#d7e3ff" stroke-opacity=".45" stroke-width=".6"/><path d="M${x} ${k % 2 ? 182 : 186} l2.4 4 l-2.4 5 l-2.4 -5 Z" fill="#e9f0ff" fill-opacity=".75" stroke="#9fb4e8" stroke-width=".4"/></g>`).join("");
  const halos = Object.entries(SECCIONES).map(([k, s]) => `<radialGradient id="halo-${k}"><stop offset="0" stop-color="${s.color}" stop-opacity=".75"/><stop offset="1" stop-color="${s.color}" stop-opacity="0"/></radialGradient>`).join("");
  const hechas = ESTACIONES.filter(id => E.estaciones[id]?.hecha).length;
  const brillo = (0.12 + 0.5 * hechas / n).toFixed(2);
  return `<svg class="arana" viewBox="0 0 240 240" width="${tam}" height="${tam}" role="img" aria-label="${hechas} de ${n} velas encendidas">
   <defs>${halos}
    <radialGradient id="aura" cx="50%" cy="55%" r="50%"><stop offset="0" stop-color="#ffcf6b" stop-opacity="${brillo}"/><stop offset="1" stop-color="#ffcf6b" stop-opacity="0"/></radialGradient>
    <linearGradient id="llama" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3c4"/><stop offset=".55" stop-color="#ffcf6b"/><stop offset="1" stop-color="#ff8a3d"/></linearGradient>
    <linearGradient id="oro" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8a6420"/><stop offset=".5" stop-color="#f2cd73"/><stop offset="1" stop-color="#8a6420"/></linearGradient></defs>
   <circle cx="120" cy="128" r="118" fill="url(#aura)"/>
   <line x1="120" y1="0" x2="120" y2="40" stroke="url(#oro)" stroke-width="2"/>
   <circle cx="120" cy="44" r="5" fill="none" stroke="#c99a3c" stroke-width="1.6"/>
   <path d="M120 50 C112 62 128 72 120 84 C112 96 128 106 120 118 C110 132 132 150 120 176 C116 186 124 192 120 204" fill="none" stroke="url(#oro)" stroke-width="5" stroke-linecap="round"/>
   <ellipse cx="120" cy="118" rx="14" ry="4" fill="#c99a3c"/><ellipse cx="120" cy="176" rx="20" ry="5" fill="#c99a3c"/>
   ${brazos}${gotas}${velas}
   <path d="M120 204 l5 8 l-5 10 l-5 -10 Z" fill="#e9f0ff" fill-opacity=".8" stroke="#9fb4e8" stroke-width=".5"/>
   <g transform="translate(208 30)"><circle r="20" fill="#ffcf6b"/><text y="6" text-anchor="middle" font-family="'Playfair Display',serif" font-weight="700" font-size="17" fill="#141a33">${hechas}</text><text y="15" text-anchor="middle" font-family="'Source Sans 3',sans-serif" font-size="6" fill="#141a33">DE ${n}</text></g>
  </svg>`;
}
const TEMA = {
  app: "luces", carpeta: "luces", nombre: "LUCES", sigla: "L",
  sub: "La Ilustración · siglo XVIII",
  original: "Sapere aude!",
  intro: "Diderot reúne todo el saber, Voltaire defiende a un inocente, Montesquieu divide el poder, Rousseau sueña un pacto entre libres, Beccaria se enfrenta a la tortura, Olympe de Gouges reclama los derechos de la mujer… y en Santafé, Nariño imprime los Derechos del Hombre. <b>14 estaciones</b> con textos en <b>francés, italiano e inglés</b>, chats, juegos y retos.",
  botonEntrar: "Entrar al salón 🕯️",
  placeholderApodo: "Ej.: VelaDeDiderot",
  enLinea: "conversando en el salón",
  carteroMin: 4,
  fraseDia: "🕯️ La luz del día",
  pasoOriginal: { e: "📜", n: "Textos", ir: "Ver los textos 📜" },
  avisoOriginal: "📜 Frases auténticas en <b>francés, italiano e inglés</b>, con su cita exacta. Toca <b>«Descifrar»</b> para ver la traducción. Cuando no pudimos cotejar un texto, damos un <b>resumen en español</b> y lo decimos: los ilustrados querían que todo pasara por el examen de la razón, también las citas.",
  notaVoz: "La voz del teléfono lee el francés, el italiano y el inglés con pronunciación actual: sirve para «oír» el texto, no reproduce la del siglo XVIII.",
  avisoQuien: "Lee la frase original, con su traducción, y elige quién la escribió.",
  lenguas: {
    fr: { tts: "fr-FR", n: "francés", corto: "Francés" },
    it: { tts: "it-IT", n: "italiano", corto: "Italiano" },
    en: { tts: "en-GB", n: "inglés", corto: "Inglés" },
    es: { tts: "es-ES", n: "español", corto: "Español" }
  },
  vidas: ["🕯️", "💨"],
  confeti: ["#ffcf6b", "#f4a6b8", "#9fd8c4", "#b9a7e8", "#fff6e0", "#c99a3c"],
  musica: { nombre: "Gavota de salón", timbre: "flauta", base: 293.7, pulso: 0.42,
    escala: [293.7, 329.6, 370, 392, 440, 493.9, 554.4, 587.3], /* re mayor, la tonalidad de las flautas del XVIII */
    melodia: [4, 4, 5, 4, 3, 2, null, 2, 3, 4, 2, 0, null, 4, 5, 6, 7, 6, 4, 5, 3, 4, null], bajo: [0, 0, 4, 4, 3, 3, 4, 0] },
  ruta: {
    titulo: "🕯️ Las estaciones",
    intro: "Cuatro salones de la Ilustración. Cada estación completada enciende una vela de la araña del inicio. ¡Ilumina las catorce!",
    cabecera: (S, id) => `<div class="salon-cab" style="--c:${S.color}"><span class="numero">${["I", "II", "III", "IV"][["razon", "poder", "naturaleza", "derechos"].indexOf(id)]}</span><div><b>${esc(S.nombre)}</b><i>${esc(S.lema || "")}</i></div></div>`
  },
  fondosHistoria: (c) => [`radial-gradient(circle at 50% 0%,${c}55,#141a33 70%)`, "radial-gradient(circle at 50% 0%,#c99a3c55,#141a33 70%)", "radial-gradient(circle at 50% 0%,#b9a7e855,#0b1029 70%)", "radial-gradient(circle at 50% 0%,#9fd8c455,#0b1029 70%)"],
  iconosHistoria: ["", "📜", "💡"],
  examen: { id: "examen", e: "🎓", n: "Examen del salón", intro: "¡Atrévete a servirte de tu propia razón! Demuestra lo que aprendiste en el Siglo de las Luces." },
  juegosBase: { arena: { e: "🔔", n: "Tocsin: preguntas a rebato" } },
  notaCronos: "Muchas obras de la Ilustración se publicaron sin nombre de autor o con un lugar de impresión falso, para escapar de la censura. Las fechas que damos son las de la primera edición conocida. La impresión de Nariño se fecha a finales de 1793 o comienzos de 1794.",
  certificado: {
    titulo: "Diploma de ciudadanía ilustrada", l: "la",
    texto: "recorrió las catorce estaciones de la Ilustración —de Diderot, Voltaire y Montesquieu a Rousseau, Beccaria, Adam Smith, Olympe de Gouges, Mary Wollstonecraft, Nariño y la Expedición Botánica— y superó el examen final",
    o: "Sapere aude!", es: "¡Atrévete a saber!", ref: "Horacio, Epístolas I 2 40; lema de la Ilustración según Kant, ¿Qué es la Ilustración? (1784)"
  },
  glosario: {
    titulo: "Diccionario razonado", corto: "Glosario", icono: "📖",
    intro: "{n} palabras de la Ilustración en francés, inglés, italiano y español. <b>Toca una tarjeta</b> para descubrir qué significa, cómo se lee y por qué importa hoy.",
    ejemploBusca: "tolérance, volonté générale, pena…",
    filtros: [["razon", "Razón", "#ffcf6b"], ["poder", "Poder", "#f4a6b8"], ["naturaleza", "Naturaleza", "#9fd8c4"], ["derechos", "Derechos", "#b9a7e8"]]
  },
  mapa: {
    titulo: "La Europa de las Luces", corto: "Mapa", alto: 105,
    intro: "Esquema de Europa occidental de noche (no es un mapa exacto). Toca un lugar.",
    nota: "La Ilustración tuvo su capital en <b>París</b>, pero fue una red: Ginebra y Ferney, Milán, Edimburgo, Londres… Las ideas viajaban por cartas, libros prohibidos y salones. Y cruzaron el Atlántico hasta <b>Santafé de Bogotá</b>, donde Nariño las tradujo y Mutis y Caldas hicieron ciencia ilustrada.",
    fondo: `<defs><radialGradient id="halo" cx="47%" cy="56%" r="60%"><stop offset="0" stop-color="#ffcf6b" stop-opacity=".16"/><stop offset="1" stop-color="#ffcf6b" stop-opacity="0"/></radialGradient></defs><rect width="100" height="105" fill="#1c2448"/><polygon points="-9.1,111.8 -4.1,111.8 -4.1,104.3 -5.9,96.9 0.0,93.5 10.0,94.2 19.1,94.8 28.2,95.5 30.5,88.1 30.9,76.5 26.4,69.4 22.7,67.4 16.4,65.7 14.5,61.6 18.2,59.6 22.7,58.9 27.3,60.0 29.1,60.0 27.7,52.8 30.7,53.2 31.4,55.2 37.3,54.5 37.3,52.8 43.2,50.1 43.6,44.7 47.7,43.4 52.7,41.7 54.5,37.9 56.8,34.5 58.0,30.8 59.5,28.1 63.6,27.4 68.2,26.4 75.5,23.7 76.8,21.0 75.5,13.5 73.6,6.8 75.5,2.7 84.5,-1.4 84.5,-10.2 -9.1,-10.2" fill="#0b1029" stroke="#ffcf6b" stroke-opacity=".55" stroke-width=".3" stroke-linejoin="round"/><polygon points="84.5,-1.4 84.1,2.0 83.2,5.4 85.9,7.5 85.0,10.8 82.7,13.5 81.4,16.9 81.8,19.6 85.9,23.0 92.7,21.0 100.9,24.0 104.5,22.4 104.5,14.2 100.9,14.2 95.0,14.2 93.6,10.2 90.9,6.1 90.5,0.7 89.1,-10.2 84.5,-10.2" fill="#0b1029" stroke="#ffcf6b" stroke-opacity=".55" stroke-width=".3" stroke-linejoin="round"/><polygon points="50.9,111.8 50.9,102.3 50.2,98.9 52.7,96.2 58.2,95.5 60.9,96.9 64.5,97.5 69.5,93.5 73.6,92.1 76.8,88.7 80.9,90.8 83.2,94.8 84.1,98.6 86.8,102.3 90.0,104.7 91.8,107.0 91.8,111.8" fill="#0b1029" stroke="#ffcf6b" stroke-opacity=".55" stroke-width=".3" stroke-linejoin="round"/><polygon points="92.3,90.1 92.7,82.0 95.5,79.9 99.1,80.6 98.2,84.0 101.4,83.3 104.5,88.1 104.5,111.8 103.6,105.0 100.9,102.3 98.2,94.8 93.6,91.5" fill="#0b1029" stroke="#ffcf6b" stroke-opacity=".55" stroke-width=".3" stroke-linejoin="round"/><polygon points="64.3,76.5 65.9,74.9 67.7,75.2 67.3,75.5 65.9,75.5 64.8,75.9" fill="#0b1029" stroke="#ffcf6b" stroke-opacity=".55" stroke-width=".3" stroke-linejoin="round"/><polygon points="10.5,50.5 17.3,48.4 22.7,46.4 30.5,45.7 37.7,45.7 42.7,43.0 40.5,40.6 43.6,36.6 44.3,32.9 40.5,30.8 37.7,29.8 36.8,26.4 34.5,23.0 30.9,19.6 29.1,12.9 26.8,10.8 24.5,9.8 23.6,8.1 25.0,6.1 28.2,0.0 26.8,-1.4 20.0,-1.4 18.2,-3.4 22.3,-7.5 13.6,-7.5 12.3,-4.7 10.5,0.0 10.9,4.1 8.2,6.1 10.9,8.1 11.8,11.5 9.5,14.9 14.1,16.9 13.2,19.3 16.4,18.0 21.4,17.3 20.5,21.0 22.7,24.0 22.7,27.8 15.5,28.5 17.7,31.2 14.5,32.2 17.7,35.2 12.3,38.3 18.2,40.0 22.7,40.6 20.5,42.7 15.5,43.7 11.8,46.7" fill="#1c2448" stroke="#ffcf6b" stroke-opacity=".55" stroke-width=".3" stroke-linejoin="round"/><polygon points="9.1,36.2 8.6,30.5 8.2,26.4 10.9,21.7 9.1,16.9 3.2,14.6 -1.4,16.3 -2.7,21.7 -9.1,22.4 -8.6,27.8 -5.5,30.5 -8.6,35.9 -10.5,37.9 -7.3,40.6 -0.9,39.0 4.5,36.6" fill="#1c2448" stroke="#ffcf6b" stroke-opacity=".55" stroke-width=".3" stroke-linejoin="round"/><polygon points="86.8,12.2 90.0,10.2 93.6,10.2 92.7,14.2 90.9,17.3 87.3,15.6" fill="#1c2448" stroke="#ffcf6b" stroke-opacity=".55" stroke-width=".3" stroke-linejoin="round"/><polygon points="75.5,98.9 79.1,98.2 79.5,108.4 76.4,107.7" fill="#1c2448" stroke="#ffcf6b" stroke-opacity=".55" stroke-width=".3" stroke-linejoin="round"/><line x1="13.6" y1="0" x2="13.6" y2="105" stroke="#ffcf6b" stroke-opacity=".08" stroke-width=".2"/><line x1="36.4" y1="0" x2="36.4" y2="105" stroke="#ffcf6b" stroke-opacity=".08" stroke-width=".2"/><line x1="59.1" y1="0" x2="59.1" y2="105" stroke="#ffcf6b" stroke-opacity=".08" stroke-width=".2"/><line x1="81.8" y1="0" x2="81.8" y2="105" stroke="#ffcf6b" stroke-opacity=".08" stroke-width=".2"/><line x1="0" y1="84.7" x2="100" y2="84.7" stroke="#ffcf6b" stroke-opacity=".08" stroke-width=".2"/><line x1="0" y1="50.8" x2="100" y2="50.8" stroke="#ffcf6b" stroke-opacity=".08" stroke-width=".2"/><line x1="0" y1="16.9" x2="100" y2="16.9" stroke="#ffcf6b" stroke-opacity=".08" stroke-width=".2"/><rect width="100" height="105" fill="url(#halo)"/><circle cx="10.4" cy="6.9" r="0.3" fill="#fff6d8" opacity="0.35"/><circle cx="3.1" cy="21.9" r="0.2" fill="#fff6d8" opacity="0.7"/><circle cx="2.7" cy="20.8" r="0.15" fill="#fff6d8" opacity="0.35"/><circle cx="13.6" cy="3.7" r="0.15" fill="#fff6d8" opacity="0.7"/><circle cx="13.3" cy="33.2" r="0.15" fill="#fff6d8" opacity="0.35"/><circle cx="19.3" cy="23.7" r="0.15" fill="#fff6d8" opacity="0.7"/><circle cx="18.0" cy="2.9" r="0.15" fill="#fff6d8" opacity="0.35"/><circle cx="17.1" cy="6.2" r="0.2" fill="#fff6d8" opacity="0.35"/><circle cx="16.7" cy="23.3" r="0.3" fill="#fff6d8" opacity="0.7"/><circle cx="6.2" cy="23.7" r="0.3" fill="#fff6d8" opacity="0.35"/><circle cx="11.8" cy="22.4" r="0.15" fill="#fff6d8" opacity="0.7"/><circle cx="2.7" cy="9.0" r="0.3" fill="#fff6d8" opacity="0.7"/><circle cx="13.4" cy="13.3" r="0.3" fill="#fff6d8" opacity="0.5"/><circle cx="11.5" cy="10.7" r="0.15" fill="#fff6d8" opacity="0.7"/><circle cx="23.6" cy="4.2" r="0.2" fill="#fff6d8" opacity="0.7"/><circle cx="15.4" cy="14.4" r="0.2" fill="#fff6d8" opacity="0.5"/><circle cx="18.7" cy="3.9" r="0.3" fill="#fff6d8" opacity="0.5"/><circle cx="5.8" cy="14.3" r="0.2" fill="#fff6d8" opacity="0.5"/><circle cx="2.1" cy="27.1" r="0.3" fill="#fff6d8" opacity="0.7"/><circle cx="10.9" cy="14.7" r="0.2" fill="#fff6d8" opacity="0.7"/><circle cx="24.1" cy="3.7" r="0.15" fill="#fff6d8" opacity="0.5"/><circle cx="14.7" cy="26.9" r="0.15" fill="#fff6d8" opacity="0.7"/><circle cx="9.3" cy="16.0" r="0.3" fill="#fff6d8" opacity="0.5"/><circle cx="1.7" cy="19.0" r="0.15" fill="#fff6d8" opacity="0.7"/><circle cx="4.4" cy="3.3" r="0.2" fill="#fff6d8" opacity="0.35"/><circle cx="5.8" cy="16.7" r="0.2" fill="#fff6d8" opacity="0.35"/><circle cx="9.1" cy="17.2" r="0.2" fill="#fff6d8" opacity="0.7"/><circle cx="5.4" cy="7.9" r="0.15" fill="#fff6d8" opacity="0.7"/><circle cx="7.8" cy="19.9" r="0.3" fill="#fff6d8" opacity="0.35"/><circle cx="8.6" cy="1.2" r="0.2" fill="#fff6d8" opacity="0.7"/><circle cx="11.7" cy="23.1" r="0.15" fill="#fff6d8" opacity="0.7"/><circle cx="20.0" cy="29.9" r="0.2" fill="#fff6d8" opacity="0.7"/><text x="1.8" y="76.5" font-size="2.2" fill="#ffcf6b" font-style="italic" opacity=".7">Océano Atlántico</text><text x="50.0" y="12.9" font-size="2.1" fill="#ffcf6b" font-style="italic" opacity=".7">Mar del Norte</text><text x="55.9" y="102.3" font-size="1.9" fill="#ffcf6b" font-style="italic" opacity=".7">Mar Mediterráneo</text><text x="20.0" y="53.5" font-size="1.5" fill="#ffcf6b" font-style="italic" opacity=".7">Canal de la Mancha</text><g opacity=".9"><path d="M14 96 Q8 99 2.5 101.5" fill="none" stroke="#ffcf6b" stroke-width=".5" stroke-dasharray="1.2 .8"/><path d="M2.2 101.6 L4.4 99.9 L4.6 102.2 Z" fill="#ffcf6b"/></g><g transform="translate(70 101)"><rect width="10.1" height=".9" fill="#ffcf6b"/><rect x="10.1" width="10.1" height=".9" fill="none" stroke="#ffcf6b" stroke-width=".25"/><text y="-1" font-size="1.7" fill="#ffcf6b">0</text><text x="20.2" y="-1" font-size="1.7" fill="#ffcf6b" text-anchor="end">≈ 400 km</text></g>`
  },
  notaFuentes: `<p><b>Cómo se cotejaron estas fuentes.</b> Montesquieu con Wikisource (edición de 1777, con su ortografía antigua: «seroit»); Rousseau con el texto francés del Contrato social (CUHK), del Discurso sobre la desigualdad (edición en PDF) y del Emilio (Wikisource, 1852); Voltaire con la «Oración a Dios» publicada en mediterranees.net; Beccaria con la edición de 1764 de LiberLiber; Adam Smith y Mary Wollstonecraft con marxists.org; Olympe de Gouges con el texto publicado por un liceo de la Academia de Amiens; Nariño con la edición del Archivo de Bogotá, que advierte que no se conserva ningún ejemplar de la impresión original.</p>
  <p>Cuando no pudimos cotejar el original (Diderot, Émilie du Châtelet, Condorcet, «le pouvoir arrête le pouvoir», el Emilio II, la primera frase de la Teoría de los sentimientos morales, Caldas), damos un <b>resumen en español</b> y lo indicamos. También señalamos las <b>citas falsas o atribuidas</b> («defenderé hasta la muerte tu derecho a decirlo», «España no necesita sabios»). Las traducciones son versiones didácticas propias. Los chats presentan las ideas de forma divertida: lo que «dicen» los personajes resume los pasajes citados.</p>`,
  introDiario: "Kant dirá que la Ilustración es atreverse a pensar por uno mismo. Escribe aquí lo que piensas tú: qué te convenció, qué no y <b>por qué</b>. Tu profe lee tus reflexiones.",
  heroArte: () => `<div class="hero-arana">${aranaLuces(270)}</div>`,
  tiles: () => `<div class="grid2">
   <div class="card click tile t-poder" onclick="ir('#/j/poderes')"><div class="emo">🏛️</div><h3>¿Qué poder es?</h3><div class="muted">Montesquieu en Colombia</div></div>
   <div class="card click tile t-citas" onclick="ir('#/j/citas')"><div class="emo">🕵️</div><h3>¿Cita real o falsa?</h3><div class="muted">Caza frases atribuidas</div></div>
   <div class="card click tile t-juicio" onclick="ir('#/j/juicio')"><div class="emo">⛓️</div><h3>Juicio ilustrado</h3><div class="muted">Juzga como Beccaria</div></div>
   <div class="card click tile t-rank" onclick="ir('#/ranking')"><div class="emo">🤝</div><h3>Mi equipo</h3><div class="muted">Tu grupo ${esc(E.perfil.grupo)}</div></div>
  </div>`
};
