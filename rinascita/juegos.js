/* ==========================================================================
   RINASCITA · Juegos exclusivos (el motor añade: Campanazo del Duomo,
   ¿Quién lo dijo?, Vocabulario, Línea del tiempo y Examen final).
   clasificar(), ordenar() y quiz() vienen del motor común.
   ========================================================================== */

/* ---- 1. ¿Zorro o león? (Maquiavelo, El príncipe XVIII) ---- */
const ZORRO = [
  { t: "Descubrir a tiempo que un aliado planea traicionarte.", k: 0, e: "El zorro conoce las trampas («conoscere e' lacci»)." },
  { t: "Mostrar un ejército poderoso para que los enemigos no se atrevan a atacar.", k: 1, e: "El león asusta a los lobos («sbigottire e' lupi»)." },
  { t: "Negociar en secreto con dos bandos para ver cuál conviene más.", k: 0, e: "Astucia del zorro." },
  { t: "Castigar con dureza una rebelión para que no se repita.", k: 1, e: "Fuerza del león (y Maquiavelo advierte: sin volverse odiado)." },
  { t: "Fingir que no sabes algo para que el otro revele sus planes.", k: 0, e: "Disimulo: el zorro." },
  { t: "Defender las murallas de la ciudad en un asedio.", k: 1, e: "Fuerza abierta: el león." },
  { t: "Cambiar de discurso según el público para ganar apoyos.", k: 0, e: "El zorro sabe «parecer»; Maquiavelo dice que todos ven lo que pareces, pocos tocan lo que eres." },
  { t: "Plantarse ante un rival más fuerte para no parecer débil.", k: 1, e: "El león impone respeto." },
  { t: "Detectar una noticia falsa diseñada para manipularte.", k: 0, e: "¡Ver las trampas! El zorro de hoy revisa las fuentes 🦊" },
  { t: "Enfrentarse directamente a una banda que extorsiona al barrio.", k: 1, e: "Fuerza… que en un Estado de derecho debe ejercerse con la ley y los jueces." }
];
function jZorro(z) {
  clasificar(z, ZORRO, [{ n: "Zorro (astucia)", e: "🦊", c: "#c8452e" }, { n: "León (fuerza)", e: "🦁", c: "#b8861b" }],
    { id: "zorro", titulo: "¿Zorro o león?", insignia: "zorro", intro: "«Hay que ser zorro para conocer las trampas y león para asustar a los lobos» (El príncipe XVIII). ¿Qué cualidad usa cada acción?" });
}

/* ---- 2. ¿Bajar o subir? La libertad según Pico ---- */
const DIGNIDAD = [
  { t: "Pasar seis horas seguidas viendo videos sin pensar en nada.", k: 0, e: "Vivir solo de estímulos: lo que Pico llama «degenerar en lo inferior»." },
  { t: "Aprender un idioma para leer un libro en su lengua original.", k: 1, e: "¡Ad fontes! Formarse a sí mismo: elevarse." },
  { t: "Dejarse llevar por la rabia y responder con insultos.", k: 0, e: "Actuar como un animal movido por el impulso." },
  { t: "Escuchar con respeto a alguien que piensa muy distinto.", k: 1, e: "Pico quería armonizar todas las tradiciones." },
  { t: "Ayudar a un compañero a entender un tema difícil.", k: 1, e: "Usar la libertad para el bien de otros." },
  { t: "Hacer lo que hace el grupo aunque sepas que está mal.", k: 0, e: "Renunciar a decidir es renunciar a la dignidad de elegir." },
  { t: "Practicar un instrumento todos los días aunque cueste.", k: 1, e: "Hacerse a uno mismo con esfuerzo." },
  { t: "Copiar un trabajo sin entenderlo.", k: 0, e: "No te formas: solo aparentas." },
  { t: "Preguntarte qué quieres ser y por qué.", k: 1, e: "El núcleo del discurso de Pico: tú decides qué ser." },
  { t: "Burlarte de alguien por su origen o su forma de hablar.", k: 0, e: "Negar la dignidad del otro te rebaja a ti." }
];
function jDignidad(z) {
  clasificar(z, DIGNIDAD, [{ n: "Bajar a lo bruto", e: "⬇️", c: "#7a2e8c" }, { n: "Subir a lo divino", e: "⬆️", c: "#2443a6" }],
    { id: "dignidad", titulo: "¿Bajar o subir?", insignia: "dignidad", intro: "Pico: «Podrás degenerar en las cosas inferiores… podrás regenerarte en las superiores». ¿Hacia dónde lleva cada uso de la libertad? (Es un juego para pensar: no juzga a nadie.)" });
}

/* ---- 3. La disputa de Valladolid (1550-1551) ---- */
const VALLADOLID = [
  { t: "Algunos pueblos son siervos por naturaleza, como enseña Aristóteles.", k: 1, e: "Es la tesis central de Sepúlveda (Demócrates segundo)." },
  { t: "Todas las naciones del mundo son hombres, y todos son racionales.", k: 0, e: "Las Casas, Apologética historia, cap. XLVIII." },
  { t: "La fe solo se puede proponer con razones y ejemplo, nunca con armas.", k: 0, e: "Las Casas, Del único modo de atraer a todos los pueblos a la verdadera religión." },
  { t: "La guerra es justa para quitar costumbres que se consideran contrarias a la ley natural.", k: 1, e: "Uno de los argumentos de Sepúlveda." },
  { t: "Los pueblos indígenas tenían ciudades, leyes y gobiernos propios.", k: 0, e: "Las Casas describe sus formas de organización para mostrar su racionalidad." },
  { t: "Los pueblos más «prudentes» tienen derecho a gobernar a los menos «prudentes».", k: 1, e: "Sepúlveda, siguiendo a Aristóteles, Política I." },
  { t: "Es peor el daño de una guerra que el bien que se pretende lograr con ella.", k: 0, e: "Las Casas insiste en las matanzas causadas por la conquista." },
  { t: "Ningún pueblo pierde sus derechos por no ser cristiano.", k: 0, e: "Las Casas (y antes Vitoria)." },
  { t: "Someter primero por las armas facilita después la evangelización.", k: 1, e: "Sepúlveda justificaba así la conquista previa." },
  { t: "Los encomenderos deben devolver lo que tomaron injustamente.", k: 0, e: "Las Casas exigía la restitución a los indígenas." }
];
function jValladolid(z) {
  clasificar(z, VALLADOLID, [{ n: "Las Casas", e: "🗣️", c: "#2f7d5b" }, { n: "Sepúlveda", e: "📕", c: "#7a2e8c" }],
    { id: "valladolid", titulo: "La disputa de Valladolid", insignia: "valladolid", intro: "En Valladolid se enfrentaron dos visiones de América. ¿Quién defendería cada idea: Las Casas o Sepúlveda?" });
}

/* ---- 4. ¿Título justo? (Vitoria, Relección sobre los indios, 1539) ---- */
const TITULOS = [
  { t: "«Las tierras son nuestras porque las descubrimos.»", k: 0, e: "Vitoria lo rechaza: el descubrimiento solo da derecho sobre tierras sin dueño, y estas lo tenían." },
  { t: "«El emperador es señor de todo el mundo.»", k: 0, e: "Vitoria: el emperador no es señor del orbe." },
  { t: "«El papa nos dio estas tierras, porque tiene poder sobre todo el mundo.»", k: 0, e: "Vitoria: el papa no tiene poder temporal sobre los que no son cristianos." },
  { t: "«No son cristianos, así que no son dueños de sus cosas.»", k: 0, e: "Vitoria: la infidelidad no quita el dominio." },
  { t: "«Rechazaron la fe que les predicamos.»", k: 0, e: "Vitoria: no creer no es causa de guerra justa." },
  { t: "«Tenemos derecho a viajar y a comerciar pacíficamente con ellos.»", k: 1, e: "Vitoria lo admite como ius communicationis… y aquí empiezan las discusiones, porque fue usado para justificar la presencia armada." },
  { t: "«Hay que defender a personas inocentes de un sacrificio humano.»", k: 1, e: "Vitoria lo admite como título (defensa de inocentes). Hoy se compara con el debate sobre la «intervención humanitaria»." },
  { t: "«Ellos mismos eligieron libremente al rey de España como su soberano.»", k: 1, e: "Vitoria lo admite si la elección es verdaderamente libre (algo muy dudoso en la práctica)." },
  { t: "«Son pecadores, porque tienen costumbres contrarias a nuestra moral.»", k: 0, e: "Vitoria rechaza que los pecados contra la ley natural den título a los príncipes cristianos." },
  { t: "«Un pueblo aliado nos pidió ayuda en una guerra justa.»", k: 1, e: "Vitoria lo admite (ayuda a aliados)." }
];
function jTitulos(z) {
  clasificar(z, TITULOS, [{ n: "Vitoria lo rechaza", e: "🚫", c: "#c8452e" }, { n: "Vitoria lo admite (con condiciones)", e: "⚖️", c: "#2f7d5b" }],
    { id: "titulos", titulo: "¿Título justo?", insignia: "titulos", intro: "En 1539, Vitoria examinó los «títulos» con que España justificaba su dominio en América. ¿Cuáles rechazó y cuáles admitió? Ojo: admitir uno en teoría no significa que se cumpliera en la práctica." });
}

/* ---- 5. Mira por el telescopio (Galileo, 1609-1610) ---- */
const TELESCOPIO = [
  { p: "Galileo ve que la Luna tiene montañas y cráteres. ¿Qué idea antigua pone en duda?", o: ["Que los cuerpos celestes son perfectos e inalterables", "Que la Luna existe", "Que la Tierra es redonda", "Que el Sol calienta"], r: 0, e: "Para Aristóteles, el cielo era perfecto; la Luna resultó «parecida a la Tierra»." },
  { p: "Ve cuatro «estrellas» que cambian de posición junto a Júpiter noche tras noche. ¿Qué son?", o: ["Lunas que giran alrededor de Júpiter", "Estrellas fugaces", "Defectos del lente", "Planetas lejanos"], r: 0, e: "Y si algo gira alrededor de Júpiter, no todo gira alrededor de la Tierra." },
  { p: "Venus muestra fases completas, como la Luna (llena, creciente, menguante…). ¿Qué indica?", o: ["Que Venus gira alrededor del Sol", "Que Venus gira alrededor de la Tierra", "Que Venus se apaga", "Que hay dos Venus"], r: 0, e: "Las fases completas no encajan con el modelo de Ptolomeo." },
  { p: "La Vía Láctea, vista con el telescopio, resulta ser…", o: ["Muchísimas estrellas", "Una nube de vapor", "Leche derramada", "Un reflejo del Sol"], r: 0, e: "Lo describió en El mensajero sideral (1610)." },
  { p: "Galileo ve manchas que se mueven sobre el Sol. ¿Qué concluye?", o: ["Que el Sol gira sobre sí mismo", "Que el Sol está sucio", "Que son pájaros", "Que el Sol se apaga"], r: 0, e: "Otra prueba de que el cielo no es inmutable." },
  { p: "¿Por qué fue importante que Galileo escribiera el Diálogo en italiano?", o: ["Para que lo leyera un público amplio, no solo los académicos", "Porque no sabía latín", "Porque lo prohibió el papa", "Para que no lo entendieran"], r: 0, e: "La ciencia salía de las universidades." },
  { p: "¿Qué método usaba Galileo?", o: ["Observar, medir, formular leyes matemáticas y experimentar", "Leer solo a Aristóteles", "Adivinar", "Votar"], r: 0, e: "Por eso se le considera padre de la ciencia moderna." },
  { p: "Según Galileo, ¿qué enseña la Biblia?", o: ["Cómo se va al cielo, no cómo va el cielo", "Astronomía exacta", "Física", "Nada"], r: 0, e: "Fe y ciencia responden preguntas distintas." },
  { p: "¿Qué pasó con Galileo en 1633?", o: ["Fue juzgado por la Inquisición y obligado a abjurar", "Ganó un premio", "Fue nombrado cardenal", "Descubrió Neptuno"], r: 0, e: "Pasó sus últimos años en arresto domiciliario." },
  { p: "¿Cuándo reconoció la Iglesia oficialmente los errores en el caso Galileo?", o: ["En 1992, con Juan Pablo II", "En 1700", "En 1633", "Nunca"], r: 0, e: "Tras el trabajo de una comisión de estudio." }
];
function jTelescopio(z) {
  quiz(z, TELESCOPIO, { titulo: "Mira por el telescopio", item: "telescopio", n: 8, alTerminar: (ac, t) => { const pct = Math.round(ac / t * 100); if (pct >= 80) darInsignia("telescopio"); return resultadoJuego("telescopio", pct, `<p class="muted">«La filosofia è scritta in questo grandissimo libro che continuamente ci sta aperto innanzi a gli occhi» (Il Saggiatore, 1623).</p>`); } });
}

/* ---- 6. ¿Quién es el bárbaro? (Montaigne, «De los caníbales») ---- */
const BARBARIE = [
  { p: "Un turista se burla de que en otro país se coma con las manos. ¿Qué diría Montaigne?", o: ["Que llama barbarie a lo que no es su costumbre", "Que tiene razón", "Que deben cambiar", "Nada"], r: 0, e: "«Chacun appelle barbarie ce qui ne fait pas partie de ses usages.»" },
  { p: "Montaigne compara a los caníbales con los europeos de su tiempo. ¿Qué conclusión saca?", o: ["Que los europeos los superan en barbarie, torturando a los vivos", "Que los caníbales son peores", "Que todos son iguales de buenos", "Que no se puede comparar"], r: 0, e: "Lo dice pensando en las guerras de religión francesas." },
  { p: "¿Qué sorprendió a los tupinambá en Francia?", o: ["Que unos pasaran hambre junto a otros que vivían en la abundancia", "Los castillos", "La comida", "El frío"], r: 0, e: "Y que los pobres no se rebelaran." },
  { p: "¿Significa esto que, para Montaigne, todo vale igual?", o: ["No: dice que hay reglas de la razón con las que sí se puede juzgar", "Sí, todo da igual", "Sí, no hay verdad", "No dice nada"], r: 0, e: "«Podemos llamarlos bárbaros con respecto a las reglas de la razón, pero no con respecto a nosotros»." },
  { p: "¿Qué actitud recomienda Montaigne ante otras culturas?", o: ["Curiosidad, viaje y conversación para «pulir el cerebro»", "Desprecio", "Indiferencia", "Miedo"], r: 0, e: "«Frotar y limar nuestro cerebro contra el de otros»." },
  { p: "¿Por qué el lema de Montaigne es «¿Qué sé yo?»?", o: ["Porque dudar de las propias certezas lleva a la tolerancia", "Porque no sabía nada", "Porque era perezoso", "Por moda"], r: 0, e: "En plena guerra religiosa, dudar salvaba vidas." },
  { p: "En el colegio, alguien dice que la música de otra región «es de salvajes». ¿Qué le responderías con Montaigne?", o: ["Que solo es distinta de la suya, y que podría escucharla con curiosidad", "Que tiene razón", "Que la prohíban", "Que no importa"], r: 0, e: "El etnocentrismo es juzgar a todos con la vara propia." },
  { p: "¿Qué artículo de la Constitución colombiana protege la diversidad étnica y cultural?", o: ["El artículo 7", "El artículo 18", "El artículo 3", "El artículo 100"], r: 0, e: "«El Estado reconoce y protege la diversidad étnica y cultural de la Nación colombiana»." }
];
function jBarbarie(z) {
  quiz(z, BARBARIE, { titulo: "¿Quién es el bárbaro?", item: "barbarie", n: 8, alTerminar: (ac, t) => { const pct = Math.round(ac / t * 100); if (pct >= 80) darInsignia("barbarie"); return resultadoJuego("barbarie", pct, `<p class="muted">Montaigne, Ensayos I 31, «De los caníbales» (1580).</p>`); } });
}

/* ---- 7. La imprenta de la revolución científica ---- */
const REVOLUCION = [
  { t: "1543 · Copérnico publica Sobre las revoluciones: el Sol en el centro.", d: "Nuremberg; con el prólogo anónimo de Osiander." },
  { t: "1584 · Bruno publica en Londres Sobre el infinito universo y los mundos.", d: "Un universo sin centro." },
  { t: "1609 · Kepler publica la Astronomía nueva: las órbitas son elipses.", d: "Johannes Kepler, en Praga." },
  { t: "1610 · Galileo publica El mensajero sideral: lunas de Júpiter.", d: "Venecia; observaciones con telescopio." },
  { t: "1623 · Galileo publica El ensayador: el libro de la naturaleza en lengua matemática.", d: "Roma." },
  { t: "1633 · Juicio de Galileo en Roma.", d: "Abjuración del 22 de junio." }
];
function jImprenta(z) {
  ordenar(z, REVOLUCION, { id: "imprenta", insignia: "imprenta", intro: "Gracias a la imprenta, las ideas nuevas viajaron por Europa como nunca. Ordena estos libros y hechos de la revolución científica, del más antiguo al más reciente.", cierre: "En 1687, Newton publicará los Principia y unirá la física del cielo y la de la Tierra. Esa historia sigue en la próxima app de la serie." });
}

const JUEGOS_APP = [
  { id: "zorro", e: "🦊", n: "¿Zorro o león?", d: "Astucia o fuerza: piensa como Maquiavelo.", fn: jZorro },
  { id: "dignidad", e: "🦎", n: "¿Bajar o subir?", d: "La libertad según Pico della Mirandola.", fn: jDignidad },
  { id: "valladolid", e: "🗣️", n: "La disputa de Valladolid", d: "¿Las Casas o Sepúlveda?", fn: jValladolid },
  { id: "titulos", e: "📜", n: "¿Título justo?", d: "Juzga la conquista con Francisco de Vitoria.", fn: jTitulos },
  { id: "telescopio", e: "🔭", n: "Mira por el telescopio", d: "Lo que vio Galileo y lo que significaba.", fn: jTelescopio },
  { id: "barbarie", e: "🪞", n: "¿Quién es el bárbaro?", d: "Montaigne y el espejo de las culturas.", fn: jBarbarie },
  { id: "imprenta", e: "🖨️", n: "La imprenta de la ciencia", d: "Ordena la revolución científica.", fn: jImprenta }
];
