/* ==========================================================================
   ATARAXÍA · identidad de la app (textos, música, diseño). Lo lee el motor.
   Idea de diseño: las escuelas helenísticas eran «terapias del alma», así que
   ATARAXÍA se ve como una app de bienestar: luz de amanecer sobre el mar,
   colores pastel, formas orgánicas y una ola que respira.
   ========================================================================== */
const TEMA = {
  app: "ataraxia", carpeta: "ataraxia", nombre: "ATARAXÍA", sigla: "α",
  sub: "Cínicos · Epicúreos · Estoicos · Escépticos",
  original: "ἀταραξία",
  intro: "Del perro Diógenes al emperador Marco Aurelio: <b>14 estaciones</b> con las filosofías que nacieron para calmar el alma en tiempos difíciles. Chats, textos en <b>griego y latín</b>, juegos y una pausa para respirar.",
  botonEntrar: "Empezar el viaje 🌊",
  placeholderApodo: "Ej.: PerroSereno",
  enLinea: "en línea desde hace 2300 años",
  carteroMin: 4,
  fraseDia: "🌅 Máxima del día",
  pasoOriginal: { e: "📜", n: "Original", ir: "Leer el griego y el latín 📜" },
  avisoOriginal: "📜 Frases auténticas en <b>griego antiguo</b> o <b>latín</b>, con su cita exacta. Toca <b>«Descifrar»</b> para ver cómo se lee y qué significa. La cita (por ejemplo, <b>DL X 125</b> o <b>Ep. 1, 3</b>) es la «dirección» del texto: sirve en cualquier edición.",
  notaVoz: "La voz del teléfono lee el griego con pronunciación moderna y el latín con voz italiana: sirve para «oír» el texto, no reproduce la pronunciación antigua.",
  avisoQuien: "Lee la frase en su lengua original (griego o latín), con su traducción, y elige quién la dijo o escribió.",
  lenguas: {
    grc: { tts: "el-GR", n: "griego antiguo", corto: "Griego" },
    la: { tts: "it-IT", n: "latín", corto: "Latín" },
    es: { tts: "es-ES", n: "español", corto: "Español" }
  },
  vidas: ["💧", "🫧"],
  confeti: ["#4f9ed4", "#6fae8b", "#e9b44c", "#ef8a72", "#a58fe0", "#e27fb3", "#ffffff"],
  musica: { nombre: "Olas", timbre: "campana", base: 523.3, pulso: 0.62,
    escala: [261.6, 293.7, 329.6, 392, 440, 523.3, 587.3, 659.3], /* pentatónica mayor: calma */
    melodia: [4, null, 2, 3, null, 1, 0, null, 2, null, 4, 5, null, 3, 2, null], bajo: [0, 0, 3, 3, 4, 4, 0, 0] },
  ruta: {
    titulo: "🌊 La travesía",
    intro: "Navega del mundo de Alejandro al Jardín de Epicuro, al Pórtico de los estoicos, a la duda serena de los escépticos y al Uno de Plotino.",
    cabecera: (S) => `<div class="isla" style="--c:${S.color}"><span class="onda"></span><b>${esc(S.nombre)}</b><small>${esc(S.lema || "")}</small></div>`
  },
  fondosHistoria: (c) => [`linear-gradient(160deg,${c},#2c4a6e)`, "linear-gradient(160deg,#ef8a72,#a24a6b)", "linear-gradient(160deg,#4f9ed4,#3b3f8f)", "linear-gradient(160deg,#6fae8b,#2b6460)"],
  iconosHistoria: ["", "📜", "💡"],
  examen: { id: "examen", e: "🏺", n: "Examen del Sabio", intro: "¿Llegarás a ser un sabio (sophós)?" },
  juegosBase: { arena: { e: "🌊", n: "Marea relámpago" } },
  notaCronos: "Algunas fechas antiguas son aproximadas (por ejemplo, el inicio de las enseñanzas de Zenón, hacia el 300 a. C., o la expulsión de los filósofos de Roma, hacia el 93 d. C.).",
  certificado: {
    titulo: "Certificado de Ataraxía", l: "grc",
    texto: "navegó por las escuelas helenísticas y romanas —cínicos, epicúreos, estoicos, escépticos y neoplatónicos— y superó el Examen del Sabio",
    o: "Μήτε νέος τις ὢν μελλέτω φιλοσοφεῖν", es: "Que nadie, siendo joven, aplace el filosofar", ref: "Epicuro, Carta a Meneceo, DL X 122"
  },
  glosario: {
    titulo: "Glosario greco-latino", corto: "Glosario", icono: "📖",
    intro: "{n} palabras griegas y latinas para cuidar el alma. <b>Toca una piedra</b> para descubrir qué significa, cómo se lee y por qué importa. No necesitas saber griego ni latín.",
    ejemploBusca: "calma, placer, duda…",
    filtros: [["cinicos", "Cínicos", "#ef8a72"], ["jardin", "Epicúreos", "#6fae8b"], ["stoa", "Estoicos", "#4f9ed4"], ["escepticos", "Escépticos", "#a58fe0"], ["uno", "Plotino", "#e27fb3"], ["todos", "Todas las escuelas", "#e9b44c"]]
  },
  mapa: {
    titulo: "El Mediterráneo de los filósofos", corto: "Mapa", alto: 55,
    intro: "Esquema del Mediterráneo con posiciones aproximadas (no es un mapa a escala). Toca un lugar.",
    nota: "Las escuelas helenísticas nacieron sobre todo en <b>Atenas</b>, pero sus filósofos venían de todo el Mediterráneo: Chipre, el mar Negro, Hispania, Egipto, Frigia…",
    fondo: `<defs><linearGradient id="mar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe3f2"/><stop offset="1" stop-color="#86c3e0"/></linearGradient><pattern id="olas" width="6" height="3" patternUnits="userSpaceOnUse"><path d="M0 1.5 Q1.5 0 3 1.5 T6 1.5" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width=".3"/></pattern></defs><rect width="100" height="55" fill="#f6ead6"/><polygon points="0.8,35.8 3.3,33.8 10.4,31.3 11.7,26.1 17.1,20.9 19.2,18.2 23.8,15.7 27.7,14.6 31.0,12.7 34.0,15.1 35.6,18.2 38.1,20.1 42.3,22.6 45.0,24.8 45.2,30.3 47.1,28.9 48.3,23.4 51.0,24.5 47.7,21.7 45.6,19.5 40.6,14.8 38.1,9.9 41.2,9.3 42.7,10.4 46.7,15.1 50.2,17.6 52.9,21.2 53.1,23.4 54.2,25.8 55.6,27.5 57.7,29.7 57.5,33.6 59.4,34.7 60.8,34.7 60.4,31.6 61.9,30.5 62.5,29.7 60.2,26.4 60.2,23.1 63.3,22.3 65.6,22.3 67.5,24.5 68.3,26.4 69.0,29.2 69.6,33.0 71.7,34.1 76.5,33.3 79.2,34.4 84.6,33.6 87.9,34.1 87.1,37.1 86.5,41.5 85.4,44.6 84.2,48.1 79.8,48.7 74.8,49.0 69.2,48.4 62.5,46.5 58.3,44.3 54.4,46.5 52.1,51.4 44.0,45.7 40.0,44.3 33.5,41.5 35.6,37.9 33.8,33.6 35.4,32.7 32.9,32.2 28.8,33.3 18.8,33.6 11.2,36.6 6.5,37.7 0.4,36.3" fill="url(#mar)"/><polygon points="0.8,35.8 3.3,33.8 10.4,31.3 11.7,26.1 17.1,20.9 19.2,18.2 23.8,15.7 27.7,14.6 31.0,12.7 34.0,15.1 35.6,18.2 38.1,20.1 42.3,22.6 45.0,24.8 45.2,30.3 47.1,28.9 48.3,23.4 51.0,24.5 47.7,21.7 45.6,19.5 40.6,14.8 38.1,9.9 41.2,9.3 42.7,10.4 46.7,15.1 50.2,17.6 52.9,21.2 53.1,23.4 54.2,25.8 55.6,27.5 57.7,29.7 57.5,33.6 59.4,34.7 60.8,34.7 60.4,31.6 61.9,30.5 62.5,29.7 60.2,26.4 60.2,23.1 63.3,22.3 65.6,22.3 67.5,24.5 68.3,26.4 69.0,29.2 69.6,33.0 71.7,34.1 76.5,33.3 79.2,34.4 84.6,33.6 87.9,34.1 87.1,37.1 86.5,41.5 85.4,44.6 84.2,48.1 79.8,48.7 74.8,49.0 69.2,48.4 62.5,46.5 58.3,44.3 54.4,46.5 52.1,51.4 44.0,45.7 40.0,44.3 33.5,41.5 35.6,37.9 33.8,33.6 35.4,32.7 32.9,32.2 28.8,33.3 18.8,33.6 11.2,36.6 6.5,37.7 0.4,36.3" fill="url(#olas)"/><polygon points="72.9,21.4 71.0,20.3 69.8,17.9 70.6,15.9 72.1,13.2 74.2,10.2 76.5,6.9 80.2,8.0 82.3,12.4 86.0,11.3 88.5,10.2 91.2,11.8 95.2,14.8 99.2,20.3 95.2,22.0 91.5,22.3 88.1,21.2 85.8,19.2 81.9,19.2 78.8,20.6" fill="url(#mar)"/><polygon points="38.3,30.8 40.4,29.7 45.0,29.4 44.0,33.8 42.3,33.0 38.8,31.3" fill="#f6ead6" stroke="#d8c3a0" stroke-width=".2"/><polygon points="29.6,22.0 32.9,21.7 32.5,27.2 30.0,27.5" fill="#f6ead6" stroke="#d8c3a0" stroke-width=".2"/><polygon points="30.4,16.8 32.1,16.5 32.3,20.6 30.8,20.3" fill="#f6ead6" stroke="#d8c3a0" stroke-width=".2"/><polygon points="61.5,36.8 67.3,37.7 66.9,38.5 61.7,37.9" fill="#f6ead6" stroke="#d8c3a0" stroke-width=".2"/><polygon points="79.8,38.2 84.6,36.6 83.1,38.8 80.4,39.3" fill="#f6ead6" stroke="#d8c3a0" stroke-width=".2"/><polyline points="46.7,2.2 48.1,2.5 51.5,3.3 52.1,4.1 51.9,8.8 55.2,11.6 59.4,12.7 62.5,14.6 66.7,13.8 70.6,13.5 72.1,11.0 74.2,10.2" fill="none" stroke="#86c3e0" stroke-width=".7" stroke-linecap="round"/><text x="20.8" y="27.5" font-size="2.4" fill="#2c6a8a" font-style="italic" opacity=".75">Mare Nostrum</text><text x="76.0" y="15.7" font-size="2" fill="#2c6a8a" font-style="italic" opacity=".75">Ponto Euxino</text><text x="56.2" y="7.4" font-size="1.8" fill="#2c6a8a" font-style="italic" opacity=".75">Danubio</text>`
  },
  notaFuentes: `<p><b>Cómo se citan estas fuentes.</b> Diógenes Laercio (DL) por libro y parágrafo: <i>DL X 125</i>. Epicteto por capítulo del Enquiridión. Marco Aurelio por libro y capítulo: <i>IV 3</i>. Sexto Empírico por libro y parágrafo de los Esbozos pirrónicos: <i>PH I 10</i>. Plotino por enéada, tratado y capítulo: <i>VI 9, 11</i>. Lucrecio por libro y verso; Séneca por carta y parágrafo; Cicerón por obra, libro y parágrafo.</p>
  <p>Cada frase en griego o latín fue cotejada con las ediciones digitales abiertas del <b>Perseus Digital Library</b> y de <b>First1KGreek</b> (Open Greek and Latin). Cuando un texto no estaba disponible allí para verificarlo (Hipatia), lo damos solo en traducción y lo decimos. Las traducciones son versiones didácticas propias, cotejadas con la Biblioteca Clásica Gredos. Los chats presentan las ideas de forma divertida: lo que «dicen» los filósofos resume los pasajes citados.</p>`,
  introDiario: "Como Marco Aurelio, escribe para ti… y para tu profe, que lee tus reflexiones. Di qué piensas y <b>por qué</b>.",
  heroArte: () => `<div class="sol-mar" aria-hidden="true"><svg viewBox="0 0 200 120"><defs><radialGradient id="solg" cx="50%" cy="60%" r="50%"><stop offset="0" stop-color="#fff6d8"/><stop offset=".6" stop-color="#ffc98b"/><stop offset="1" stop-color="#ff9f8a" stop-opacity="0"/></radialGradient></defs>
    <circle class="sol" cx="100" cy="72" r="44" fill="url(#solg)"/><circle cx="100" cy="72" r="22" fill="#fff3cf"/>
    <path class="ola1" d="M0 78 Q25 70 50 78 T100 78 T150 78 T200 78 V120 H0Z" fill="#8fcbe6" opacity=".9"/>
    <path class="ola2" d="M0 88 Q25 80 50 88 T100 88 T150 88 T200 88 V120 H0Z" fill="#5fa8d3" opacity=".85"/>
    <path class="ola3" d="M0 100 Q25 93 50 100 T100 100 T150 100 T200 100 V120 H0Z" fill="#3f86b8"/></svg></div>`,
  tiles: () => `<div class="grid2">
   <div class="card click tile t-respira" onclick="ir('#/j/respira')"><div class="emo">🫁</div><h3>Pausa de ataraxía</h3><div class="muted">1 minuto para respirar</div></div>
   <div class="card click tile t-control" onclick="ir('#/j/control')"><div class="emo">⛓️</div><h3>¿Depende de mí?</h3><div class="muted">El reto de Epicteto</div></div>
   <div class="card click tile t-tiktok" onclick="ir('#/j/tiktok')"><div class="emo">📱</div><h3>¿Estoico o de TikTok?</h3><div class="muted">Caza mitos</div></div>
   <div class="card click tile t-rank" onclick="ir('#/ranking')"><div class="emo">🤝</div><h3>Mi equipo</h3><div class="muted">Tu grupo ${esc(E.perfil.grupo)}</div></div>
  </div>`
};
