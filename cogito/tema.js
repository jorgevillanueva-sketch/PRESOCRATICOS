/* ==========================================================================
   COGITO · identidad de la app (textos, música, diseño). Lo lee el motor.
   Idea de diseño: la PIZARRA del siglo XVII. Fondo verde pizarra, trazos de
   tiza (Kalam, letra a mano), cuadrícula de geómetra y un plano cartesiano:
   homenaje a La geometría de Descartes (1637), que unió álgebra y geometría.
   En el inicio, las 14 estaciones son puntos sobre la espiral equiangular,
   una curva que Descartes estudió en 1638: se unen al completarlas.
   ========================================================================== */
function planoCogito(tam = 250) {
  const n = PARADAS.length, cx = 128, cy = 124;
  /* espiral equiangular r = a·e^(bθ) */
  const pto = i => { const th = 0.6 + i * 0.55, r = 14 * Math.exp(0.26 * th); return [cx + r * Math.cos(th), cy - r * Math.sin(th)]; };
  const curva = Array.from({ length: 120 }, (_, k) => { const th = 0.2 + k * 0.068, r = 14 * Math.exp(0.26 * th); return `${(cx + r * Math.cos(th)).toFixed(1)},${(cy - r * Math.sin(th)).toFixed(1)}`; }).join(" ");
  const hechos = PARADAS.map((p, i) => E.estaciones[p.id]?.hecha ? i : -1).filter(i => i >= 0);
  const traza = hechos.length > 1 ? `<polyline points="${hechos.map(i => pto(i).map(v => v.toFixed(1)).join(",")).join(" ")}" fill="none" stroke="#ffd166" stroke-width="2" stroke-linejoin="round" stroke-dasharray="4 2" class="tiza"/>` : "";
  const puntos = PARADAS.map((p, i) => {
    const [x, y] = pto(i), h = E.estaciones[p.id]?.hecha, c = SECCIONES[p.seccion].color;
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${h ? 6 : 4}" fill="${h ? c : "#22332c"}" stroke="${h ? "#fff" : c}" stroke-width="1.6" class="${h ? "luz" : ""}"><title>${esc(p.nombre)}</title></circle>`;
  }).join("");
  const rejilla = Array.from({ length: 13 }, (_, k) => k * 20 + 8).map(v => `<line x1="${v}" y1="0" x2="${v}" y2="250" /><line x1="0" y1="${v}" x2="250" y2="${v}" />`).join("");
  const hechas = hechos.length;
  return `<svg class="plano" viewBox="0 0 250 250" width="${tam}" height="${tam}" role="img" aria-label="${hechas} de ${n} estaciones completadas">
   <g stroke="#e8efe9" stroke-opacity=".08" stroke-width=".8">${rejilla}</g>
   <line x1="8" y1="${cy}" x2="244" y2="${cy}" stroke="#e8efe9" stroke-opacity=".55" stroke-width="1.3"/>
   <line x1="${cx}" y1="244" x2="${cx}" y2="8" stroke="#e8efe9" stroke-opacity=".55" stroke-width="1.3"/>
   <path d="M238 ${cy - 4} l7 4 l-7 4 M${cx - 4} 14 l4 -7 l4 7" fill="none" stroke="#e8efe9" stroke-opacity=".6" stroke-width="1.3"/>
   <text x="240" y="${cy + 15}" text-anchor="end" font-family="Kalam,cursive" font-size="13" fill="#e8efe9" opacity=".7">x</text>
   <text x="${cx + 8}" y="18" font-family="Kalam,cursive" font-size="13" fill="#e8efe9" opacity=".7">y</text>
   <polyline points="${curva}" fill="none" stroke="#e8efe9" stroke-opacity=".22" stroke-width="1.2"/>
   ${traza}${puntos}
   <text x="14" y="236" font-family="Kalam,cursive" font-size="12.5" fill="#e8efe9" opacity=".75">r = a·e^(bθ)</text>
   <text x="236" y="236" text-anchor="end" font-family="Kalam,cursive" font-weight="700" font-size="22" fill="#ffd166">${hechas}/${n}</text>
  </svg>`;
}
const TEMA = {
  app: "cogito", carpeta: "cogito", nombre: "COGITO", sigla: "C",
  sub: "Racionalismo · siglo XVII",
  original: "cogito, ergo sum",
  intro: "Descartes duda de todo y encuentra una certeza; una princesa le hace la pregunta que no sabe responder; Pascal le pone corazón a la razón; Sor Juana estudia «para ignorar menos»; Spinoza ve a Dios en la Naturaleza y Leibniz sueña con resolver las discusiones calculando. <b>14 estaciones</b> con textos en <b>francés y latín</b>, chats y retos.",
  botonEntrar: "Tomar la tiza ✏️",
  placeholderApodo: "Ej.: GenioBenigno",
  enLinea: "dudando, demostrando y calculando",
  carteroMin: 4,
  fraseDia: "✏️ Frase del día",
  pasoOriginal: { e: "📐", n: "Textos", ir: "Leer los textos 📐" },
  avisoOriginal: "📐 Frases auténticas en <b>francés y latín</b>, con su cita exacta (el francés del siglo XVII escribía «étoit» donde hoy se escribe «était»). Toca <b>«Descifrar»</b> para ver la traducción. Cuando no pudimos cotejar un texto con una edición fiable, damos un <b>resumen en español</b> y lo decimos: regla de la evidencia, como pedía Descartes.",
  notaVoz: "La voz del teléfono lee el latín con voz italiana: sirve para «oír» el texto, no reproduce la pronunciación del siglo XVII.",
  avisoQuien: "Lee la frase original, con su traducción, y elige quién la escribió.",
  lenguas: {
    fr: { tts: "fr-FR", n: "francés", corto: "Francés" },
    la: { tts: "it-IT", n: "latín", corto: "Latín" },
    es: { tts: "es-ES", n: "español", corto: "Español" }
  },
  vidas: ["💡", "🌑"],
  confeti: ["#ffd166", "#ef6f8c", "#7bdcb5", "#7cb8ff", "#f4f1e8"],
  musica: { nombre: "Minueto", timbre: "clave", base: 293.7, pulso: 0.4,
    escala: [220, 246.9, 261.6, 293.7, 329.6, 349.2, 392, 440], /* re menor natural sobre la: minueto barroco al clavecín */
    melodia: [3, 5, 4, 3, 2, 3, 1, 0, 1, 2, 3, null, 5, 6, 7, 5, 4, 3, 2, null], bajo: [3, 3, 6, 6, 4, 4, 0, 0, 3, 3] },
  ruta: {
    titulo: "📐 Las estaciones",
    intro: "Cuatro teoremas en la pizarra. Cada estación es un punto del plano: complétalas y verás cómo se traza la curva en el inicio.",
    cabecera: (S, id) => `<div class="teorema" style="--c:${S.color}"><small>Teorema ${["metodo", "dialogo", "sustancia", "armonia"].indexOf(id) + 1}</small><b>${esc(S.nombre)}</b><i>${esc(S.lema || "")}</i></div>`
  },
  fondosHistoria: (c) => [`linear-gradient(135deg,${c},#22332c)`, "linear-gradient(135deg,#2b4a3e,#142019)", "linear-gradient(135deg,#3b3f6b,#17192e)", "linear-gradient(135deg,#6b3b4a,#2a141c)"],
  iconosHistoria: ["", "📐", "💡"],
  examen: { id: "examen", e: "🎓", n: "Examen more geometrico", intro: "Demuestra lo aprendido, paso a paso, como en la Ética de Spinoza. Q. E. D." },
  juegosBase: { arena: { e: "⚡", n: "Duelo de demostraciones" } },
  notaCronos: "Algunas fechas son de redacción y otras de publicación: la Ética de Spinoza se escribió durante años y se publicó en 1677, tras su muerte; la Monadología se escribió en 1714 y se publicó después de morir Leibniz.",
  certificado: {
    titulo: "Diploma de la razón", l: "fr",
    texto: "recorrió las catorce estaciones del racionalismo —de la duda de Descartes a las mónadas de Leibniz, con Isabel de Bohemia, Pascal, Sor Juana, Spinoza y Anne Conway— y superó el examen final",
    o: "je pense, donc je suis", es: "Pienso, luego existo", ref: "Descartes, Discurso del método, cuarta parte"
  },
  glosario: {
    titulo: "Glosario de la razón", corto: "Glosario", icono: "📖",
    intro: "{n} palabras latinas y francesas del siglo XVII. <b>Toca una ficha</b> para descubrir qué significa, cómo se lee y por qué importa hoy.",
    ejemploBusca: "cogito, conatus, mónada…",
    filtros: [["metodo", "Descartes", "#ffd166"], ["dialogo", "Objeciones", "#ef6f8c"], ["sustancia", "Spinoza", "#7bdcb5"], ["armonia", "Leibniz y Conway", "#7cb8ff"]]
  },
  mapa: {
    titulo: "El plano de la razón", corto: "Plano", alto: 70,
    intro: "Un mapa sin costas, al estilo de Descartes: cada lugar es solo un punto con coordenadas, <b>x = longitud</b> e <b>y = latitud</b>. Toca un punto.",
    nota: "Fíjate en la nube de puntos: casi todo pasa en los <b>Países Bajos</b>, el país más libre de Europa para pensar e imprimir. Descartes vivió allí unos veinte años, y allí nació Spinoza. Las ideas viajaban por <b>cartas</b>: de La Haya a Estocolmo, de Hannover a París… y hasta Ciudad de México.",
    fondo: `<rect width="100" height="70" fill="#22332c"/><line x1="0.00" y1="0" x2="0.00" y2="70" stroke="#e8efe9" stroke-opacity="0.16" stroke-width="0.18"/><line x1="3.85" y1="0" x2="3.85" y2="70" stroke="#e8efe9" stroke-opacity="0.06" stroke-width="0.1"/><line x1="7.69" y1="0" x2="7.69" y2="70" stroke="#e8efe9" stroke-opacity="0.06" stroke-width="0.1"/><line x1="11.54" y1="0" x2="11.54" y2="70" stroke="#e8efe9" stroke-opacity="0.06" stroke-width="0.1"/><line x1="15.38" y1="0" x2="15.38" y2="70" stroke="#e8efe9" stroke-opacity="0.06" stroke-width="0.1"/><line x1="19.23" y1="0" x2="19.23" y2="70" stroke="#e8efe9" stroke-opacity="0.16" stroke-width="0.18"/><line x1="23.08" y1="0" x2="23.08" y2="70" stroke="#e8efe9" stroke-opacity="0.06" stroke-width="0.1"/><line x1="26.92" y1="0" x2="26.92" y2="70" stroke="#e8efe9" stroke-opacity="0.06" stroke-width="0.1"/><line x1="30.77" y1="0" x2="30.77" y2="70" stroke="#e8efe9" stroke-opacity="0.06" stroke-width="0.1"/><line x1="34.62" y1="0" x2="34.62" y2="70" stroke="#e8efe9" stroke-opacity="0.06" stroke-width="0.1"/><line x1="38.46" y1="0" x2="38.46" y2="70" stroke="#e8efe9" stroke-opacity="0.16" stroke-width="0.18"/><line x1="42.31" y1="0" x2="42.31" y2="70" stroke="#e8efe9" stroke-opacity="0.06" stroke-width="0.1"/><line x1="46.15" y1="0" x2="46.15" y2="70" stroke="#e8efe9" stroke-opacity="0.06" stroke-width="0.1"/><line x1="50.00" y1="0" x2="50.00" y2="70" stroke="#e8efe9" stroke-opacity="0.06" stroke-width="0.1"/><line x1="53.85" y1="0" x2="53.85" y2="70" stroke="#e8efe9" stroke-opacity="0.06" stroke-width="0.1"/><line x1="57.69" y1="0" x2="57.69" y2="70" stroke="#e8efe9" stroke-opacity="0.16" stroke-width="0.18"/><line x1="61.54" y1="0" x2="61.54" y2="70" stroke="#e8efe9" stroke-opacity="0.06" stroke-width="0.1"/><line x1="65.38" y1="0" x2="65.38" y2="70" stroke="#e8efe9" stroke-opacity="0.06" stroke-width="0.1"/><line x1="69.23" y1="0" x2="69.23" y2="70" stroke="#e8efe9" stroke-opacity="0.06" stroke-width="0.1"/><line x1="73.08" y1="0" x2="73.08" y2="70" stroke="#e8efe9" stroke-opacity="0.06" stroke-width="0.1"/><line x1="76.92" y1="0" x2="76.92" y2="70" stroke="#e8efe9" stroke-opacity="0.16" stroke-width="0.18"/><line x1="80.77" y1="0" x2="80.77" y2="70" stroke="#e8efe9" stroke-opacity="0.06" stroke-width="0.1"/><line x1="84.62" y1="0" x2="84.62" y2="70" stroke="#e8efe9" stroke-opacity="0.06" stroke-width="0.1"/><line x1="88.46" y1="0" x2="88.46" y2="70" stroke="#e8efe9" stroke-opacity="0.06" stroke-width="0.1"/><line x1="92.31" y1="0" x2="92.31" y2="70" stroke="#e8efe9" stroke-opacity="0.06" stroke-width="0.1"/><line x1="96.15" y1="0" x2="96.15" y2="70" stroke="#e8efe9" stroke-opacity="0.16" stroke-width="0.18"/><line x1="100.00" y1="0" x2="100.00" y2="70" stroke="#e8efe9" stroke-opacity="0.06" stroke-width="0.1"/><line x1="0" y1="70.00" x2="100" y2="70.00" stroke="#e8efe9" stroke-opacity="0.06" stroke-width="0.1"/><line x1="0" y1="66.11" x2="100" y2="66.11" stroke="#e8efe9" stroke-opacity="0.06" stroke-width="0.1"/><line x1="0" y1="62.22" x2="100" y2="62.22" stroke="#e8efe9" stroke-opacity="0.16" stroke-width="0.18"/><line x1="0" y1="58.33" x2="100" y2="58.33" stroke="#e8efe9" stroke-opacity="0.06" stroke-width="0.1"/><line x1="0" y1="54.44" x2="100" y2="54.44" stroke="#e8efe9" stroke-opacity="0.06" stroke-width="0.1"/><line x1="0" y1="50.56" x2="100" y2="50.56" stroke="#e8efe9" stroke-opacity="0.06" stroke-width="0.1"/><line x1="0" y1="46.67" x2="100" y2="46.67" stroke="#e8efe9" stroke-opacity="0.06" stroke-width="0.1"/><line x1="0" y1="42.78" x2="100" y2="42.78" stroke="#e8efe9" stroke-opacity="0.16" stroke-width="0.18"/><line x1="0" y1="38.89" x2="100" y2="38.89" stroke="#e8efe9" stroke-opacity="0.06" stroke-width="0.1"/><line x1="0" y1="35.00" x2="100" y2="35.00" stroke="#e8efe9" stroke-opacity="0.06" stroke-width="0.1"/><line x1="0" y1="31.11" x2="100" y2="31.11" stroke="#e8efe9" stroke-opacity="0.06" stroke-width="0.1"/><line x1="0" y1="27.22" x2="100" y2="27.22" stroke="#e8efe9" stroke-opacity="0.06" stroke-width="0.1"/><line x1="0" y1="23.33" x2="100" y2="23.33" stroke="#e8efe9" stroke-opacity="0.16" stroke-width="0.18"/><line x1="0" y1="19.44" x2="100" y2="19.44" stroke="#e8efe9" stroke-opacity="0.06" stroke-width="0.1"/><line x1="0" y1="15.56" x2="100" y2="15.56" stroke="#e8efe9" stroke-opacity="0.06" stroke-width="0.1"/><line x1="0" y1="11.67" x2="100" y2="11.67" stroke="#e8efe9" stroke-opacity="0.06" stroke-width="0.1"/><line x1="0" y1="7.78" x2="100" y2="7.78" stroke="#e8efe9" stroke-opacity="0.06" stroke-width="0.1"/><line x1="0" y1="3.89" x2="100" y2="3.89" stroke="#e8efe9" stroke-opacity="0.16" stroke-width="0.18"/><line x1="0" y1="0.00" x2="100" y2="0.00" stroke="#e8efe9" stroke-opacity="0.06" stroke-width="0.1"/><line x1="19.23" y1="0" x2="19.23" y2="70" stroke="#ffd166" stroke-opacity=".55" stroke-width=".3"/><line x1="0" y1="62.22" x2="100" y2="62.22" stroke="#ffd166" stroke-opacity=".55" stroke-width=".3"/><text x="0.50" y="61.62" font-size="1.7" fill="#ffd166" fill-opacity=".8">-5°</text><text x="19.73" y="61.62" font-size="1.7" fill="#ffd166" fill-opacity=".8">0°</text><text x="38.96" y="61.62" font-size="1.7" fill="#ffd166" fill-opacity=".8">5°</text><text x="58.19" y="61.62" font-size="1.7" fill="#ffd166" fill-opacity=".8">10°</text><text x="77.42" y="61.62" font-size="1.7" fill="#ffd166" fill-opacity=".8">15°</text><text x="96.65" y="61.62" font-size="1.7" fill="#ffd166" fill-opacity=".8">20°</text><text x="19.73" y="61.72" font-size="1.7" fill="#ffd166" fill-opacity=".8">45°N</text><text x="19.73" y="42.28" font-size="1.7" fill="#ffd166" fill-opacity=".8">50°N</text><text x="19.73" y="22.83" font-size="1.7" fill="#ffd166" fill-opacity=".8">55°N</text><text x="98.5" y="64.62" font-size="1.9" fill="#ffd166" text-anchor="end" font-style="italic">x = longitud →</text><text x="19.83" y="2.4" font-size="1.9" fill="#ffd166" font-style="italic">↑ y = latitud</text><g opacity=".9"><path d="M3 64.5 l-2.2 1.4 l2.2 1.4" fill="none" stroke="#ef6f8c" stroke-width=".5"/><text x="3.6" y="66.5" font-size="1.7" fill="#ef6f8c" font-style="italic">a Ciudad de México (Sor Juana): (−99°, 19°N), fuera del plano</text></g>`
  },
  notaFuentes: `<p><b>Cómo se cotejaron estas fuentes.</b> El francés del Discurso del método con una edición bilingüe en línea de la Universidad de Duke (ortografía de 1637: «étoit»). El latín de la Ética de Spinoza con el texto de sacred-texts.com. El francés de la Monadología con la edición del ILIESI-CNR de Roma. Los Pensamientos de Pascal con una selección francesa en línea de la Universidad de Stanford, con la numeración de Brunschvicg (B) y Lafuma (L). La Respuesta a sor Filotea con el texto publicado en marxists.org.</p>
  <p>Cuando no pudimos cotejar el original (las Meditaciones en latín, las cartas de Isabel de Bohemia, el Tratado teológico-político, Anne Conway, «Calculemus»), damos un <b>resumen en español</b> y lo indicamos. «El corazón tiene sus razones» de Pascal se da en su lectura estándar, sin cotejo en línea. Las traducciones son versiones didácticas propias. Los chats presentan las ideas de forma divertida: lo que «dicen» los personajes resume los pasajes citados.</p>`,
  introDiario: "Descartes escribió sus Meditaciones en primera persona: «yo». Escribe tú también tu meditación: qué piensas, <b>por qué</b> y qué duda te queda. Tu profe lee tus reflexiones.",
  heroArte: () => `<div class="hero-plano">${planoCogito(250)}</div>`,
  tiles: () => `<div class="grid2">
   <div class="card click tile t-genio" onclick="ir('#/j/genio')"><div class="emo">😈</div><h3>¿Puedo dudar?</h3><div class="muted">Contra el genio maligno</div></div>
   <div class="card click tile t-bin" onclick="ir('#/j/binario')"><div class="emo">🧮</div><h3>Binario</h3><div class="muted">Calcula como Leibniz</div></div>
   <div class="card click tile t-plano" onclick="ir('#/j/plano')"><div class="emo">📍</div><h3>Plano cartesiano</h3><div class="muted">Puntos y filósofos</div></div>
   <div class="card click tile t-rank" onclick="ir('#/ranking')"><div class="emo">🤝</div><h3>Mi equipo</h3><div class="muted">Tu grupo ${esc(E.perfil.grupo)}</div></div>
  </div>`
};
