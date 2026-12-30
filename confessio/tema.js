/* ==========================================================================
   CONFESSIO · identidad de la app (textos, música, diseño). Lo lee el motor.
   Idea de diseño: los Padres de la Iglesia y Agustín escriben cuando el mundo
   antiguo se apaga y nace la Edad Media. CONFESSIO se ve como una catedral
   de noche iluminada desde dentro: vitrales de colores puros (rubí, ámbar,
   cobalto, esmeralda, amatista) unidos por plomo negro, un rosetón que se
   enciende pétalo a pétalo con cada estación y letras unciales de códice.
   ========================================================================== */
const ROSETON_COLORES = ["#d64545", "#e0a526", "#3a6fd8", "#2e9e6a", "#9b6ae0"];
function roseton(tam = 260) {
  const n = PARADAS.length, R = 92, r0 = 34;
  const pet = PARADAS.map((p, i) => {
    const a0 = (i / n) * Math.PI * 2 - Math.PI / 2, a1 = ((i + 1) / n) * Math.PI * 2 - Math.PI / 2, am = (a0 + a1) / 2;
    const P = (r, a) => `${(100 + r * Math.cos(a)).toFixed(2)},${(100 + r * Math.sin(a)).toFixed(2)}`;
    const hecha = E.estaciones[p.id]?.hecha, c = hecha ? SECCIONES[p.seccion].color : "#2b2540";
    return `<path d="M${P(r0, a0)} L${P(R, a0)} A${R} ${R} 0 0 1 ${P(R, a1)} L${P(r0, a1)} A${r0} ${r0} 0 0 0 ${P(r0, a0)}Z" fill="${c}" class="${hecha ? "luz" : ""}" style="--d:${i * 0.15}s"/>
    <circle cx="${(100 + (R - 16) * Math.cos(am)).toFixed(2)}" cy="${(100 + (R - 16) * Math.sin(am)).toFixed(2)}" r="7" fill="${hecha ? "#fff3c4" : "#3a3355"}" opacity="${hecha ? .9 : .7}"/>`;
  }).join("");
  return `<svg viewBox="0 0 200 200" width="${tam}" height="${tam}" class="roseton" role="img" aria-label="Rosetón: se enciende un pétalo por cada estación completada">
  <defs><radialGradient id="rosC" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff6d6"/><stop offset=".7" stop-color="#e0a526"/><stop offset="1" stop-color="#9a5b12"/></radialGradient>
  <filter id="brillo" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
  <circle cx="100" cy="100" r="99" fill="#0b0912"/>
  <g stroke="#0b0912" stroke-width="3" filter="url(#brillo)">${pet}</g>
  <circle cx="100" cy="100" r="${r0 - 2}" fill="url(#rosC)" stroke="#0b0912" stroke-width="3"/>
  <text x="100" y="112" text-anchor="middle" font-family="Uncial Antiqua,serif" font-size="34" fill="#2a1a05">C</text>
  <circle cx="100" cy="100" r="96" fill="none" stroke="#c99a3a" stroke-width="1.5" opacity=".6"/></svg>`;
}
const TEMA = {
  app: "confessio", carpeta: "confessio", nombre: "CONFESSIO", sigla: "C",
  sub: "Patrística · Agustín · Boecio",
  original: "inquietum est cor nostrum",
  intro: "De Pablo en el Areópago a Boecio en la cárcel: <b>14 vitrales</b> sobre el encuentro entre la filosofía griega y el cristianismo, del siglo I al VI. Chats, textos en <b>latín y griego</b>, juegos y un rosetón que se enciende con cada estación.",
  botonEntrar: "Entrar a la catedral 🕯️",
  placeholderApodo: "Ej.: CorazónInquieto",
  enLinea: "escribiendo desde el siglo V",
  carteroMin: 4,
  fraseDia: "🕯️ Lectio del día",
  pasoOriginal: { e: "📜", n: "Códice", ir: "Abrir el códice 📜" },
  avisoOriginal: "📜 Frases auténticas en <b>latín</b> o <b>griego</b>, copiadas de ediciones críticas, con su cita exacta. Toca <b>«Descifrar»</b> para ver la traducción. La cita (por ejemplo, <b>Conf. XI 14, 17</b>) es la «dirección» del texto: libro, capítulo y párrafo, igual en cualquier edición.",
  notaVoz: "La voz del teléfono lee el latín con voz italiana y el griego con pronunciación moderna: sirve para «oír» el texto, no reproduce la pronunciación antigua.",
  avisoQuien: "Lee la frase en latín o griego, con su traducción, y elige quién la escribió.",
  lenguas: {
    la: { tts: "it-IT", n: "latín", corto: "Latín" },
    grc: { tts: "el-GR", n: "griego antiguo", corto: "Griego" },
    es: { tts: "es-ES", n: "español", corto: "Español" }
  },
  vidas: ["🕯️", "💨"],
  confeti: ROSETON_COLORES.concat(["#fff3c4", "#c99a3a"]),
  musica: { nombre: "Canto llano", timbre: "organo", base: 293.7, pulso: 0.9,
    escala: [146.8, 164.8, 174.6, 196, 220, 246.9, 261.6, 293.7], /* modo dórico (re): sabor de canto gregoriano */
    melodia: [0, 2, 3, null, 4, null, 3, 2, 3, null, 1, 0, null, 0, null, null], bajo: [0, 0, 0, 0, 4, 4, 0, 0] },
  ruta: {
    titulo: "🕯️ La nave de los vitrales",
    intro: "Recorre la catedral desde la puerta (Atenas y Jerusalén) hasta el ábside (Boecio): cada vitral es un pensador.",
    cabecera: (S) => `<div class="vitral-cab" style="--c:${S.color}"><span class="arco"></span><b>${esc(S.nombre)}</b><small>${esc(S.lema || "")}</small></div>`
  },
  fondosHistoria: (c) => [`linear-gradient(160deg,${c},#1a1426)`, "linear-gradient(160deg,#d64545,#4a1020)", "linear-gradient(160deg,#3a6fd8,#141a40)", "linear-gradient(160deg,#2e9e6a,#0f2e24)"],
  iconosHistoria: ["", "📜", "💡"],
  examen: { id: "examen", e: "⛪", n: "Examen del códice", intro: "¿Podrás copiar el códice entero sin un error?" },
  juegosBase: { arena: { e: "🔔", n: "Campanada relámpago" } },
  notaCronos: "Varias fechas son aproximadas (por ejemplo, la llegada de Pablo a Atenas, hacia el 50, o la muerte de Boecio, en 524 o 525). El cierre de la escuela de Atenas por Justiniano en 529 es la fecha tradicional, que hoy se discute.",
  certificado: {
    titulo: "Diploma del Scriptorium", l: "la",
    texto: "recorrió los vitrales de la patrística —de Pablo y Justino a Agustín y Boecio— y copió sin errores el Examen del códice",
    o: "fecisti nos ad te et inquietum est cor nostrum, donec requiescat in te", es: "Nos hiciste para ti, y nuestro corazón está inquieto hasta que descanse en ti", ref: "Agustín, Confesiones I 1, 1"
  },
  glosario: {
    titulo: "Glosario latino-griego", corto: "Glosario", icono: "📖",
    intro: "{n} palabras latinas y griegas de los Padres. <b>Toca un vidrio</b> para descubrir qué significa, cómo se lee y por qué importa. No necesitas saber latín ni griego.",
    ejemploBusca: "tiempo, persona, paz…",
    filtros: [["encuentro", "Atenas y Jerusalén", "#d64545"], ["oriente", "Alejandría y Capadocia", "#e0a526"], ["agustin", "Agustín", "#3a6fd8"], ["ciudad", "Las dos ciudades", "#2e9e6a"], ["boecio", "Boecio", "#9b6ae0"]]
  },
  mapa: {
    titulo: "El Mediterráneo de los Padres", corto: "Mapa", alto: 55,
    intro: "Esquema del Mediterráneo con posiciones aproximadas (no es un mapa a escala). Toca un lugar.",
    nota: "La patrística es un pensamiento <b>africano, asiático y europeo</b> a la vez: Agustín y Tertuliano eran del norte de África; Clemente y Orígenes, de Alejandría (Egipto); Justino, de Samaria; Macrina, de Capadocia (actual Turquía).",
    fondo: `<defs><linearGradient id="mar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d2f63"/><stop offset="1" stop-color="#16224a"/></linearGradient><pattern id="olas" width="6" height="3" patternUnits="userSpaceOnUse"><path d="M0 1.5 Q1.5 0 3 1.5 T6 1.5" fill="none" stroke="#5a78c8" stroke-opacity=".35" stroke-width=".3"/></pattern></defs><rect width="100" height="55" fill="#231d30"/><polygon points="0.8,35.8 3.3,33.8 10.4,31.3 11.7,26.1 17.1,20.9 19.2,18.2 23.8,15.7 27.7,14.6 31.0,12.7 34.0,15.1 35.6,18.2 38.1,20.1 42.3,22.6 45.0,24.8 45.2,30.3 47.1,28.9 48.3,23.4 51.0,24.5 47.7,21.7 45.6,19.5 40.6,14.8 38.1,9.9 41.2,9.3 42.7,10.4 46.7,15.1 50.2,17.6 52.9,21.2 53.1,23.4 54.2,25.8 55.6,27.5 57.7,29.7 57.5,33.6 59.4,34.7 60.8,34.7 60.4,31.6 61.9,30.5 62.5,29.7 60.2,26.4 60.2,23.1 63.3,22.3 65.6,22.3 67.5,24.5 68.3,26.4 69.0,29.2 69.6,33.0 71.7,34.1 76.5,33.3 79.2,34.4 84.6,33.6 87.9,34.1 87.1,37.1 86.5,41.5 85.4,44.6 84.2,48.1 79.8,48.7 74.8,49.0 69.2,48.4 62.5,46.5 58.3,44.3 54.4,46.5 52.1,51.4 44.0,45.7 40.0,44.3 33.5,41.5 35.6,37.9 33.8,33.6 35.4,32.7 32.9,32.2 28.8,33.3 18.8,33.6 11.2,36.6 6.5,37.7 0.4,36.3" fill="url(#mar)"/><polygon points="0.8,35.8 3.3,33.8 10.4,31.3 11.7,26.1 17.1,20.9 19.2,18.2 23.8,15.7 27.7,14.6 31.0,12.7 34.0,15.1 35.6,18.2 38.1,20.1 42.3,22.6 45.0,24.8 45.2,30.3 47.1,28.9 48.3,23.4 51.0,24.5 47.7,21.7 45.6,19.5 40.6,14.8 38.1,9.9 41.2,9.3 42.7,10.4 46.7,15.1 50.2,17.6 52.9,21.2 53.1,23.4 54.2,25.8 55.6,27.5 57.7,29.7 57.5,33.6 59.4,34.7 60.8,34.7 60.4,31.6 61.9,30.5 62.5,29.7 60.2,26.4 60.2,23.1 63.3,22.3 65.6,22.3 67.5,24.5 68.3,26.4 69.0,29.2 69.6,33.0 71.7,34.1 76.5,33.3 79.2,34.4 84.6,33.6 87.9,34.1 87.1,37.1 86.5,41.5 85.4,44.6 84.2,48.1 79.8,48.7 74.8,49.0 69.2,48.4 62.5,46.5 58.3,44.3 54.4,46.5 52.1,51.4 44.0,45.7 40.0,44.3 33.5,41.5 35.6,37.9 33.8,33.6 35.4,32.7 32.9,32.2 28.8,33.3 18.8,33.6 11.2,36.6 6.5,37.7 0.4,36.3" fill="url(#olas)"/><polygon points="72.9,21.4 71.0,20.3 69.8,17.9 70.6,15.9 72.1,13.2 74.2,10.2 76.5,6.9 80.2,8.0 82.3,12.4 86.0,11.3 88.5,10.2 91.2,11.8 95.2,14.8 99.2,20.3 95.2,22.0 91.5,22.3 88.1,21.2 85.8,19.2 81.9,19.2 78.8,20.6" fill="url(#mar)"/><polygon points="38.3,30.8 40.4,29.7 45.0,29.4 44.0,33.8 42.3,33.0 38.8,31.3" fill="#231d30" stroke="#4a3f5e" stroke-width=".2"/><polygon points="29.6,22.0 32.9,21.7 32.5,27.2 30.0,27.5" fill="#231d30" stroke="#4a3f5e" stroke-width=".2"/><polygon points="30.4,16.8 32.1,16.5 32.3,20.6 30.8,20.3" fill="#231d30" stroke="#4a3f5e" stroke-width=".2"/><polygon points="61.5,36.8 67.3,37.7 66.9,38.5 61.7,37.9" fill="#231d30" stroke="#4a3f5e" stroke-width=".2"/><polygon points="79.8,38.2 84.6,36.6 83.1,38.8 80.4,39.3" fill="#231d30" stroke="#4a3f5e" stroke-width=".2"/><polyline points="46.7,2.2 48.1,2.5 51.5,3.3 52.1,4.1 51.9,8.8 55.2,11.6 59.4,12.7 62.5,14.6 66.7,13.8 70.6,13.5 72.1,11.0 74.2,10.2" fill="none" stroke="#16224a" stroke-width=".7" stroke-linecap="round"/><text x="20.8" y="27.5" font-size="2.4" fill="#c99a3a" font-style="italic" opacity=".75">Mare Nostrum</text><text x="76.0" y="15.7" font-size="2" fill="#c99a3a" font-style="italic" opacity=".75">Ponto Euxino</text>`
  },
  notaFuentes: `<p><b>Cómo se citan estas fuentes.</b> Las <i>Confesiones</i> de Agustín (Conf.) por libro, capítulo y párrafo: <i>XI 14, 17</i>. <i>La ciudad de Dios</i> (De civ. Dei) por libro y capítulo: <i>XIV 28</i>. Boecio, <i>Consolación de la filosofía</i>, por libro y prosa (pr.) o metro (m.): <i>II pr. 2</i>. El Nuevo Testamento por libro, capítulo y versículo: <i>Hechos 17, 28</i>. Justino y Tertuliano por obra y capítulo; Clemente, <i>Stromata</i>, por libro y capítulo.</p>
  <p>Los textos latinos de Agustín se cotejaron con la edición de J. J. O'Donnell (Oxford, 1992) y con el CSEL y el CCSL, en la Bibliothek der Kirchenväter de la Universidad de Friburgo (Suiza). Boecio, Tertuliano, Justino, Clemente y los Hechos de los Apóstoles, con el Perseus Digital Library y First1KGreek. De Macrina no se conserva nada escrito por ella: lo que aparece son resúmenes de lo que cuenta su hermano Gregorio de Nisa, y así se indica. Las traducciones son versiones didácticas propias. Los chats presentan las ideas de forma divertida: lo que «dicen» los personajes resume los pasajes citados.</p>`,
  introDiario: "Como Agustín en sus <i>Confesiones</i>, escribe para conocerte… y para tu profe, que lee tus reflexiones. Di qué piensas y <b>por qué</b>.",
  heroArte: () => `<div class="hero-roseton" aria-hidden="false">${roseton(240)}</div>`,
  tiles: () => `<div class="grid2">
   <div class="card click tile t-rueda" onclick="ir('#/j/rueda')"><div class="emo">🎡</div><h3>La rueda de la Fortuna</h3><div class="muted">Gira con Boecio</div></div>
   <div class="card click tile t-pirata" onclick="ir('#/j/pirata')"><div class="emo">🏴‍☠️</div><h3>¿Reino o banda?</h3><div class="muted">El pirata y Alejandro</div></div>
   <div class="card click tile t-tiempo" onclick="ir('#/j/tiempo')"><div class="emo">⏳</div><h3>¿Qué es el tiempo?</h3><div class="muted">Los tres presentes</div></div>
   <div class="card click tile t-rank" onclick="ir('#/ranking')"><div class="emo">🤝</div><h3>Mi equipo</h3><div class="muted">Tu grupo ${esc(E.perfil.grupo)}</div></div>
  </div>`
};
