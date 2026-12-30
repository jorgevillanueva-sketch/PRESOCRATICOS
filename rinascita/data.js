/* ==========================================================================
   RINASCITA · Renacimiento, nueva ciencia y Escuela de Salamanca — contenidos
   --------------------------------------------------------------------------
   Textos cotejados (con la fuente en línea indicada en cada nota):
   · Petrarca cita a Agustín, Confesiones X 8, 15: texto de J. J. O'Donnell.
   · Pico, Oratio: edición bilingüe latín-polaco (PhilArchive).
   · Maquiavelo, El príncipe: texto de la Biblioteca Liber Liber / Monoskop.
   · Moro, Utopía: edición latina del Center for Thomas More Studies.
   · Galileo, El ensayador: ed. L. Sosio (Feltrinelli, 1992), citada en apuntes escolares.
   · Montaigne, «De los caníbales»: texto francés en ortografía modernizada.
   · Montesinos: texto del sermón según los Dominicos (transmitido por Las Casas).
   · Las Casas, Apologética historia, cap. XLVIII (Biblioteca Virtual Universal).
   · Vitoria, Relectio de Indis: frases latinas citadas por la edición de
     T. Urdánoz (BAC, 1960) en un artículo académico (core.ac.uk).
   Los pasajes que no pudimos cotejar se dan como RESUMEN en español (l: "es").
   Las traducciones son versiones didácticas propias.
   ========================================================================== */

const SECCIONES = {
  humanismo: { nombre: "El humanismo", color: "#c8452e", lema: "El ser humano, en el centro" },
  poder:     { nombre: "El poder sin máscara", color: "#7a2e8c", lema: "Cómo son las cosas, no cómo deberían ser" },
  cielo:     { nombre: "Un cielo nuevo", color: "#2443a6", lema: "El libro de la naturaleza" },
  yo:        { nombre: "El ensayo de uno mismo", color: "#b8861b", lema: "¿Qué sé yo?" },
  salamanca: { nombre: "Salamanca y América", color: "#2f7d5b", lema: "¿Estos no son hombres?" }
};

const PARADAS = [
  /* =============================== HUMANISMO =============================== */
  {
    id: "petrarca", seccion: "humanismo", quien: "Francesco Petrarca", nombre: "Petrarca sube a la montaña", orig: "relinquunt se ipsos", l: "la", emoji: "⛰️",
    fechas: "1304 – 1374", lema: "Volver a los clásicos para volver a uno mismo",
    bio: [
      "Petrarca nació en Arezzo, en la Toscana, y creció en Aviñón, donde estaba entonces la corte del papa. Su padre quería que fuera abogado, pero él prefería a Cicerón y a Virgilio: una vez su padre le echó al fuego sus libros clásicos y solo salvó dos.",
      "Recorrió monasterios buscando manuscritos olvidados de autores antiguos, y en 1345 encontró en Verona cartas de Cicerón que nadie leía desde hacía siglos. Por eso lo llaman «padre del humanismo»: los humanistas querían recuperar las lenguas y los libros de Grecia y Roma, los studia humanitatis (gramática, retórica, poesía, historia y filosofía moral).",
      "En una carta famosa cuenta que subió al monte Ventoux, en Provenza, solo para ver el paisaje. En la cima abrió al azar las Confesiones de Agustín y leyó que los seres humanos admiran las montañas y el mar… y se olvidan de sí mismos. Bajó en silencio, mirando hacia dentro."
    ],
    ideas: [
      "Humanismo: volver a los textos antiguos en su lengua original para formar personas libres, elocuentes y sabias.",
      "Studia humanitatis: las «humanidades» de tu colegio vienen de aquí.",
      "Una nueva idea de la historia: Petrarca veía los siglos anteriores como una época oscura entre la Antigüedad y su tiempo. Así nació la idea de «Edad Media», que hoy los historiadores matizan mucho.",
      "Interioridad: como Agustín, Petrarca enseña que el mayor viaje es el que se hace hacia dentro."
    ],
    frases: [
      { o: "et eunt homines mirari alta montium et ingentes fluctus maris", l: "la", es: "Y van los hombres a admirar las cumbres de los montes y las enormes olas del mar…", ref: "Agustín, Confesiones X 8, 15, leído por Petrarca en la cima del Ventoux (Familiares IV 1)", nota: "Cotejado con el texto latino de J. J. O'Donnell. La frase continúa con los ríos, el océano y las estrellas.", autor: "Agustín (leído por Petrarca)" },
      { o: "et gyros siderum, et relinquunt se ipsos", l: "la", es: "…y el giro de las estrellas, y se abandonan a sí mismos.", ref: "Agustín, Confesiones X 8, 15", nota: "Petrarca cuenta que, al leer esto, se enfadó consigo mismo por admirar las cosas de la tierra y no el alma. Muchos estudiosos creen que la carta, fechada en 1336, se reescribió años después con intención literaria.", autor: "Agustín (leído por Petrarca)" }
    ],
    videos: [],
    curiosidad: "En 1341 Petrarca fue coronado poeta con laurel en el Capitolio de Roma, como los antiguos. Y su Cancionero, dedicado a una mujer llamada Laura, hizo famoso en toda Europa el soneto, la forma poética que luego usaron Garcilaso, Shakespeare y muchos otros.",
    reflexion: "Petrarca subió una montaña para ver el paisaje y terminó mirando hacia dentro. ¿Hay algún lugar donde sientas que piensas mejor sobre ti? ¿Qué te pasa cuando pasas mucho tiempo mirando hacia fuera (por ejemplo, en el celular)?",
    quiz: [
      { p: "¿Por qué llaman a Petrarca «padre del humanismo»?", o: ["Porque buscó y estudió los textos clásicos de Grecia y Roma", "Porque inventó la imprenta", "Porque fue papa", "Porque descubrió América"], r: 0, e: "Recuperó manuscritos como las cartas de Cicerón." },
      { p: "¿Qué montaña subió Petrarca, según su carta famosa?", o: ["El monte Ventoux", "El Everest", "El Vesubio", "El Olimpo"], r: 0, e: "En Provenza, en el sur de Francia." },
      { p: "¿Qué libro abrió en la cima?", o: ["Las Confesiones de Agustín", "La Biblia en griego", "La Divina comedia", "El príncipe"], r: 0, e: "Leyó un pasaje del libro X." },
      { p: "¿Qué eran los studia humanitatis?", o: ["Gramática, retórica, poesía, historia y filosofía moral", "Medicina y cirugía", "Matemáticas y física", "Derecho canónico"], r: 0, e: "De ahí viene nuestra palabra «humanidades»." },
      { p: "¿Qué forma poética hizo famosa Petrarca en Europa?", o: ["El soneto", "El rap", "El haiku", "La décima"], r: 0, e: "Su Cancionero está dedicado a Laura." }
    ]
  },
  {
    id: "pico", seccion: "humanismo", quien: "Giovanni Pico della Mirandola", nombre: "Pico: la dignidad del ser humano", orig: "Oratio de hominis dignitate", l: "la", emoji: "🦎",
    fechas: "1463 – 1494", lema: "Puedes hacerte a ti mismo",
    bio: [
      "Pico era un joven conde de Mirandola, en el norte de Italia, con una memoria prodigiosa. Estudió latín, griego, hebreo, árabe y arameo, y leyó a filósofos de todas las tradiciones: griegos, cristianos, musulmanes, judíos y cabalistas.",
      "A los 23 años publicó 900 tesis filosóficas y desafió a sabios de toda Europa a debatirlas en Roma, ¡pagándoles él el viaje! El papa Inocencio VIII suspendió el debate y condenó algunas tesis. Pico tuvo que huir a Francia, donde fue detenido un tiempo.",
      "Para abrir ese debate escribió un discurso que hoy se conoce como Oración sobre la dignidad del hombre. En él, Dios le dice a Adán que no le ha dado un lugar fijo: el ser humano puede descender a lo animal o elevarse a lo divino según su propia decisión. Murió a los 31 años en Florencia; análisis recientes de sus restos sugieren que fue envenenado con arsénico."
    ],
    ideas: [
      "Dignidad: el ser humano es valioso porque es libre de formarse a sí mismo; no tiene una naturaleza cerrada.",
      "El camaleón: Pico compara al ser humano con un camaleón, capaz de transformarse.",
      "Concordia: todas las tradiciones filosóficas y religiosas tienen algo de verdad; la tarea es armonizarlas.",
      "Hoy: la Constitución colombiana se funda en «el respeto de la dignidad humana» (art. 1) y protege el libre desarrollo de la personalidad (art. 16)."
    ],
    frases: [
      { o: "Nec certam sedem, nec propriam faciem, nec munus ullum peculiare tibi dedimus, o Adam", l: "la", es: "No te dimos, oh Adán, ni un lugar fijo, ni un rostro propio, ni ninguna función peculiar…", ref: "Pico della Mirandola, Oración sobre la dignidad del hombre", nota: "Cotejado con la edición bilingüe latín-polaco disponible en PhilArchive. Dios sigue: «para que tengas y poseas el lugar, el rostro y las funciones que tú mismo elijas».", autor: "Pico della Mirandola" },
      { o: "Poteris in inferiora quae sunt bruta degenerare; poteris in superiora quae sunt divina ex tui animi sententia regenerari.", l: "la", es: "Podrás degenerar en las cosas inferiores, que son brutas; podrás regenerarte, según la decisión de tu ánimo, en las superiores, que son divinas.", ref: "Pico della Mirandola, Oración sobre la dignidad del hombre", nota: "La libertad humana es un riesgo y una oportunidad: la misma elección puede hundirnos o elevarnos.", autor: "Pico della Mirandola" }
    ],
    videos: [],
    curiosidad: "La Oración no tenía título cuando Pico murió. El nombre «sobre la dignidad del hombre» se lo pusieron editores posteriores. ¡Uno de los textos más famosos del Renacimiento nunca se pronunció en público!",
    reflexion: "Pico dice que el ser humano no tiene un lugar fijo: se hace a sí mismo con sus decisiones. ¿Estás de acuerdo? ¿Qué cosas de ti crees que elegiste y cuáles te vinieron dadas (familia, país, época)?",
    quiz: [
      { p: "¿Cuántas tesis quiso debatir Pico en Roma?", o: ["900", "95", "14", "1000"], r: 0, e: "Y ofreció pagar el viaje a quienes vinieran a debatir." },
      { p: "Según la Oración, ¿qué le dice Dios a Adán?", o: ["Que no le dio un lugar fijo y puede elegir lo que será", "Que debe obedecer sin pensar", "Que es un animal más", "Que es un ángel"], r: 0, e: "«Nec certam sedem, nec propriam faciem…»." },
      { p: "¿Con qué animal compara Pico al ser humano?", o: ["Con un camaleón", "Con un león", "Con una hormiga", "Con un águila"], r: 0, e: "Porque puede transformarse." },
      { p: "¿Qué hizo el papa con el debate de Pico?", o: ["Lo suspendió y condenó algunas tesis", "Lo presidió", "Le dio un premio", "Nada"], r: 0, e: "Fue Inocencio VIII, en 1487." },
      { p: "¿Qué artículo de la Constitución colombiana pone la dignidad humana como fundamento?", o: ["El artículo 1", "El artículo 100", "El artículo 58", "El artículo 4"], r: 0, e: "«…fundada en el respeto de la dignidad humana»." }
    ]
  },
  {
    id: "christine", seccion: "humanismo", quien: "Christine de Pizan", nombre: "Christine y la ciudad de las damas", orig: "La Cité des dames", l: "fr", emoji: "🏰",
    fechas: "c. 1364 – c. 1430", lema: "Si enseñaran a las niñas…",
    bio: [
      "Christine nació en Venecia y creció en París, en la corte del rey Carlos V, donde su padre era médico y astrólogo. Él la animó a estudiar, cuando lo habitual era que las niñas no lo hicieran.",
      "Quedó viuda a los 25 años, con tres hijos, su madre y una sobrina a cargo, y con deudas. Decidió vivir de escribir: es considerada una de las primeras personas en Europa, y la primera mujer, que vivió profesionalmente de su pluma. Escribió poesía, historia, política y tratados sobre la guerra.",
      "En 1405 escribió La ciudad de las damas. Cansada de leer libros de hombres que hablaban mal de las mujeres, imagina que tres damas, Razón, Rectitud y Justicia, la ayudan a construir una ciudad fortificada hecha con las historias de mujeres valiosas. Participó en la primera gran polémica literaria sobre las mujeres, la «querella de la Rosa»."
    ],
    ideas: [
      "Crítica de los prejuicios: si muchos autores dicen algo, no por eso es verdad; hay que examinarlo con la razón y la experiencia.",
      "Educación: la diferencia de saber entre hombres y mujeres viene de la educación, no de la naturaleza.",
      "Memoria: rescatar la historia de las mujeres que la tradición había olvidado.",
      "Su último poema (1429) celebra a Juana de Arco, cuando aún vivía."
    ],
    frases: [
      { o: "La Cité des dames", l: "es", es: "Si fuera costumbre mandar a las niñas a la escuela y enseñarles las ciencias como a los niños, aprenderían igual de bien y entenderían las sutilezas de todas las artes y las ciencias.", ref: "Christine de Pizan, La ciudad de las damas I 27 (resumen)", nota: "Es la respuesta de la dama Razón. Damos un resumen fiel en español; no cotejamos aquí el texto en francés medio." },
      { o: "La Cité des dames", l: "es", es: "Christine cuenta que, leyendo a un autor que hablaba mal de las mujeres, empezó a dudar de sí misma; entonces se le aparecen Razón, Rectitud y Justicia y le dicen que examine esas opiniones a la luz de su propia experiencia.", ref: "Christine de Pizan, La ciudad de las damas I 1-2 (resumen)", nota: "El libro empieza con una escena de lectura: el pensamiento crítico nace de comparar lo que dicen los libros con lo que una misma vive." }
    ],
    videos: [],
    curiosidad: "Christine supervisaba ella misma la copia y la ilustración de sus manuscritos y los regalaba a reyes y duques. Algunos de los más bellos se conservan hoy en la Biblioteca Británica, con miniaturas que la muestran escribiendo en su estudio.",
    reflexion: "Christine dudó de sí misma porque muchos libros hablaban mal de las mujeres. ¿Alguna vez un prejuicio te hizo dudar de lo que vales? ¿Cómo lo examinarías con «Razón, Rectitud y Justicia»?",
    quiz: [
      { p: "¿Por qué es famosa Christine de Pizan como escritora?", o: ["Fue una de las primeras personas en Europa en vivir de escribir", "Inventó el alfabeto", "Fue reina de Francia", "Escribió la Biblia en francés"], r: 0, e: "Viuda a los 25 años, mantuvo a su familia con su pluma." },
      { p: "¿Qué tres damas la ayudan a construir la ciudad?", o: ["Razón, Rectitud y Justicia", "Fe, Esperanza y Caridad", "Fortuna, Filosofía y Música", "Las tres Gracias"], r: 0, e: "Son figuras alegóricas." },
      { p: "Según la dama Razón, ¿de dónde viene la diferencia de saber entre hombres y mujeres?", o: ["De la educación, no de la naturaleza", "De la naturaleza", "De la suerte", "Del clima"], r: 0, e: "Si las niñas fueran a la escuela, aprenderían igual de bien." },
      { p: "¿En qué año escribió La ciudad de las damas?", o: ["1405", "1605", "1205", "1905"], r: 0, e: "A comienzos del siglo XV." },
      { p: "¿A qué heroína dedicó su último poema?", o: ["A Juana de Arco", "A Isabel la Católica", "A Eloísa", "A Hipatia"], r: 0, e: "En 1429, cuando Juana todavía vivía." }
    ]
  },
  {
    id: "erasmo", seccion: "humanismo", quien: "Erasmo de Róterdam", nombre: "Erasmo y el elogio de la locura", orig: "Moriae encomium", l: "la", emoji: "🃏",
    fechas: "c. 1466 – 1536", lema: "La guerra es dulce para quien no la conoce",
    bio: [
      "Erasmo nació en Róterdam, hijo no reconocido de un sacerdote. Fue monje agustino, pero prefirió viajar por Europa como sabio independiente: París, Oxford, Cambridge, Venecia, Lovaina, Basilea. Fue el intelectual más famoso de su tiempo, y se escribía con reyes, papas y sabios.",
      "En 1509, en casa de su amigo Tomás Moro en Londres, escribió el Elogio de la locura (Moriae encomium, un juego de palabras con el apellido de Moro). En el libro, la Locura en persona sube a la tribuna y se elogia a sí misma, mientras se burla de teólogos pedantes, comerciantes, reyes, papas y guerreros.",
      "Publicó en 1516 el Nuevo Testamento en griego, con traducción latina nueva, y reunió miles de refranes antiguos en sus Adagios. Defendió la paz, la tolerancia y una religión sencilla y sincera. Debatió con Lutero sobre la libertad humana (1524-1525) y no quiso ponerse del todo de ningún bando."
    ],
    ideas: [
      "Sátira: reírse de los abusos de los poderosos es una forma de pensar críticamente.",
      "Ad fontes («a las fuentes»): volver a los textos originales en griego y hebreo, no solo a las traducciones.",
      "Pacifismo: la guerra es la peor desgracia humana y casi siempre la deciden quienes no la sufren.",
      "Libre albedrío: contra Lutero, Erasmo defendió que el ser humano conserva libertad para cooperar con el bien."
    ],
    frases: [
      { o: "Dulce bellum inexpertis", l: "la", es: "La guerra es dulce para quienes no la han probado.", ref: "Erasmo, Adagios IV, i, 1 (título del adagio, edición de 1515)", nota: "Es el título de uno de sus adagios más largos, un ensayo contra la guerra. El refrán viene de la Antigüedad (Píndaro y Vegecio lo recogen con otras palabras)." },
      { o: "Moriae encomium", l: "es", es: "La Locura dice que, sin ella, no habría amistades, ni matrimonios, ni gobiernos que duren: todos necesitamos un poco de locura para soportarnos unos a otros.", ref: "Erasmo, Elogio de la locura (resumen)", nota: "Damos un resumen fiel en español del argumento de la Locura; no cotejamos aquí el latín de la edición crítica (Opera omnia IV, 3, ed. C. H. Miller, 1979)." }
    ],
    videos: [],
    curiosidad: "Erasmo fue tan famoso que su nombre lo lleva hoy el programa Erasmus, que desde 1987 ha permitido a millones de estudiantes europeos estudiar un tiempo en otro país. Muy apropiado para alguien que vivió viajando de universidad en universidad.",
    reflexion: "Erasmo critica a los poderosos usando el humor. ¿Crees que la sátira (memes, caricaturas, parodias) puede ser una forma seria de pensamiento crítico? ¿Dónde está el límite entre criticar y humillar?",
    quiz: [
      { p: "¿Quién habla en el Elogio de la locura?", o: ["La Locura en persona", "Erasmo", "Tomás Moro", "El papa"], r: 0, e: "La Locura sube a la tribuna y se elogia a sí misma." },
      { p: "¿Qué juego de palabras esconde el título Moriae encomium?", o: ["«Moria» (locura) suena como el apellido de su amigo Moro", "Es el nombre de una ciudad", "Significa «muerte» en latín", "Es un anagrama de Erasmo"], r: 0, e: "Lo escribió en casa de Tomás Moro." },
      { p: "¿Qué significa «Dulce bellum inexpertis»?", o: ["La guerra es dulce para quienes no la han probado", "La guerra es necesaria", "La paz es aburrida", "El dulce es para los expertos"], r: 0, e: "Título de un adagio contra la guerra." },
      { p: "¿Qué texto publicó Erasmo en 1516?", o: ["El Nuevo Testamento en griego", "Utopía", "El príncipe", "Las 95 tesis"], r: 0, e: "Siguiendo el lema humanista «ad fontes»." },
      { p: "¿Qué programa estudiantil lleva hoy su nombre?", o: ["Erasmus", "Fulbright", "Ser Pilo Paga", "Generación E"], r: 0, e: "Intercambios entre universidades europeas." }
    ]
  },

  /* ============================ EL PODER SIN MÁSCARA ============================ */
  {
    id: "maquiavelo", seccion: "poder", quien: "Nicolás Maquiavelo", nombre: "Maquiavelo: zorro y león", orig: "Il Principe", l: "it", emoji: "🦊",
    fechas: "1469 – 1527", lema: "La verdad efectiva de las cosas",
    bio: [
      "Maquiavelo fue durante catorce años (1498-1512) secretario y diplomático de la República de Florencia. Conoció de cerca a reyes, papas y a César Borgia, un príncipe tan astuto como cruel.",
      "Cuando los Médici volvieron al poder en 1512, perdió su cargo; fue acusado de conspirar, encarcelado y torturado. Liberado, se retiró a una pequeña finca cerca de Florencia. Allí, en 1513, escribió El príncipe, que se publicó en 1532, después de su muerte.",
      "Su gran novedad: estudiar la política como es, no como debería ser. Un gobernante que quiera ser bueno en todo, dice, se arruina entre tantos que no lo son. Pero también escribió los Discursos sobre Tito Livio, donde elogia la república y la libertad de los ciudadanos. ¿Era un maestro de tiranos o alguien que desenmascaraba a los poderosos? Se discute hasta hoy."
    ],
    ideas: [
      "Verità effettuale: mirar cómo funciona el poder realmente, sin idealizarlo.",
      "Virtù y fortuna: la virtù es la capacidad del político para aprovechar las ocasiones; la fortuna, lo imprevisible. Para Maquiavelo, la fortuna decide la mitad de nuestras acciones.",
      "Zorro y león: el príncipe necesita la astucia del zorro para ver las trampas y la fuerza del león para asustar a los lobos.",
      "Lo «maquiavélico»: la frase «el fin justifica los medios» no aparece en sus libros; es un resumen popular (y discutible) de su pensamiento."
    ],
    frases: [
      { o: "mi è parso più conveniente andare drieto alla verità effettuale della cosa, che alla immaginazione di essa.", l: "it", es: "Me ha parecido más conveniente ir tras la verdad efectiva de la cosa que tras la imaginación de ella.", ref: "Maquiavelo, El príncipe XV", nota: "Cotejado con el texto italiano de la Biblioteca Liber Liber. Es la declaración de método más famosa de la ciencia política.", autor: "Maquiavelo" },
      { o: "Bisogna, adunque, essere golpe a conoscere e' lacci, e lione a sbigottire e' lupi.", l: "it", es: "Hay que ser, pues, zorro para conocer las trampas y león para asustar a los lobos.", ref: "Maquiavelo, El príncipe XVIII", nota: "«Golpe» es la forma florentina antigua de «volpe» (zorro), y «lione» de «leone».", autor: "Maquiavelo" },
      { o: "è molto più sicuro essere temuto che amato, quando si abbia a mancare dell'uno de' dua.", l: "it", es: "Es mucho más seguro ser temido que amado, cuando haya que prescindir de una de las dos cosas.", ref: "Maquiavelo, El príncipe XVII", nota: "Ojo a la condición: solo si no se pueden tener las dos. Y añade que el príncipe debe evitar a toda costa ser odiado.", autor: "Maquiavelo" },
      { o: "E nelle azioni di tutti li uomini, e massime de' principi, dove non è iudizio da reclamare, si guarda al fine.", l: "it", es: "Y en las acciones de todos los hombres, y sobre todo de los príncipes, donde no hay tribunal al que apelar, se mira al resultado.", ref: "Maquiavelo, El príncipe XVIII", nota: "De aquí sale la frase popular «el fin justifica los medios», que Maquiavelo nunca escribió así. Fíjate en el detalle: «donde no hay tribunal al que apelar». En un Estado de derecho, sí lo hay.", autor: "Maquiavelo" }
    ],
    videos: [{ id: "qsNi39UtSyY", titulo: "El resumen de El Príncipe de Maquiavelo en siete puntos", canal: "Monitor fantasma", idioma: "Español" }],
    curiosidad: "En una carta a su amigo Vettori (10 de diciembre de 1513), Maquiavelo cuenta que de día cazaba pájaros y jugaba a las cartas en la taberna, pero que por la noche se quitaba la ropa sucia, se vestía con ropas elegantes y entraba en su estudio a «conversar» con los autores antiguos. De esas conversaciones nació El príncipe.",
    reflexion: "Maquiavelo dice que hay que ver la política como es, no como debería ser. ¿Crees que un buen gobernante puede ser siempre honesto? ¿Qué papel cumplen los jueces y la Constitución para que el poder no pueda hacer «lo que sea» por un fin?",
    quiz: [
      { p: "¿Qué cargo tuvo Maquiavelo en Florencia?", o: ["Secretario y diplomático de la república", "Príncipe", "Papa", "Banquero de los Médici"], r: 0, e: "Entre 1498 y 1512." },
      { p: "¿Qué animales debe imitar el príncipe?", o: ["El zorro y el león", "La paloma y la serpiente", "El lobo y el cordero", "El águila y el toro"], r: 0, e: "Astucia para ver las trampas, fuerza para asustar a los lobos." },
      { p: "¿Qué es la «verità effettuale»?", o: ["Cómo son realmente las cosas, no cómo las imaginamos", "Una mentira útil", "La verdad revelada", "Una ley de Florencia"], r: 0, e: "El príncipe XV." },
      { p: "¿Escribió Maquiavelo «el fin justifica los medios»?", o: ["No; es un resumen popular de su pensamiento", "Sí, en el capítulo I", "Sí, en una carta al papa", "Sí, en latín"], r: 0, e: "Lo más cercano está en el capítulo XVIII." },
      { p: "¿Qué otra obra suya elogia la república?", o: ["Discursos sobre la primera década de Tito Livio", "Utopía", "Elogio de la locura", "La ciudad de Dios"], r: 0, e: "Por eso muchos lo leen como un pensador republicano." }
    ]
  },
  {
    id: "moro", seccion: "poder", quien: "Tomás Moro", nombre: "Moro y la isla de Utopía", orig: "Utopia", l: "la", emoji: "🏝️",
    fechas: "1478 – 1535", lema: "Las ovejas que devoran hombres",
    bio: [
      "Tomás Moro fue abogado, juez y escritor en Londres, amigo íntimo de Erasmo. Llegó a ser canciller de Inglaterra, el cargo más alto después del rey Enrique VIII.",
      "En 1516 publicó Utopía. La palabra la inventó él: en griego significa «no lugar» (ou-tópos), y suena también como «buen lugar» (eu-tópos). En el libro, un viajero cuenta cómo es una isla donde no existe la propiedad privada, todos trabajan seis horas, hay tolerancia religiosa y el oro se usa para hacer orinales y cadenas de esclavos, para que nadie lo desee.",
      "Antes de describir la isla, Moro critica la Inglaterra de su tiempo: los grandes señores cercaban los campos para criar ovejas por la lana, y echaban a los campesinos, que terminaban robando y en la horca. Cuando Enrique VIII se proclamó jefe de la Iglesia de Inglaterra, Moro se negó a jurarlo por motivos de conciencia. Fue decapitado en 1535."
    ],
    ideas: [
      "Utopía: imaginar una sociedad mejor sirve para criticar la que tenemos.",
      "Causas sociales del delito: castigar con la muerte a los ladrones no sirve si la sociedad los empuja a robar.",
      "Propiedad común: en Utopía todo es de todos; Moro lo presenta, pero el libro deja abierto si él lo aprobaba del todo.",
      "Conciencia: Moro murió por no jurar algo contra su conciencia. Hoy la objeción de conciencia está reconocida en el artículo 18 de la Constitución colombiana."
    ],
    frases: [
      { o: "Oves, inquam, vestrae, quae tam mites esse, tamque exiguo solent ali", l: "la", es: "Vuestras ovejas, digo, que solían ser tan mansas y alimentarse con tan poco…", ref: "Tomás Moro, Utopía, libro I", nota: "Cotejado con la edición latina del Center for Thomas More Studies.", autor: "Tomás Moro" },
      { o: "tam edaces atque indomitae esse coeperunt, ut homines devorent", l: "la", es: "…han empezado a volverse tan voraces y salvajes que devoran a los hombres.", ref: "Tomás Moro, Utopía, libro I", nota: "Una metáfora brutal: el negocio de la lana deja a los campesinos sin tierra ni trabajo.", autor: "Tomás Moro" }
    ],
    videos: [],
    curiosidad: "Antes de morir, según una tradición recogida por sus biógrafos, Moro bromeó con el verdugo y apartó su barba del tajo diciendo que ella no había cometido traición. La Iglesia católica lo declaró santo en 1935, y en el año 2000 fue nombrado patrono de los gobernantes y los políticos.",
    reflexion: "Moro imaginó una isla perfecta para criticar su país. Si diseñaras tu propia «utopía» para Colombia, ¿cuáles serían sus tres primeras leyes? ¿Qué problema real resolvería cada una?",
    quiz: [
      { p: "¿Qué significa «utopía» en griego?", o: ["«No lugar» (y suena a «buen lugar»)", "«Isla feliz»", "«Gobierno del pueblo»", "«Mundo nuevo»"], r: 0, e: "Moro inventó la palabra." },
      { p: "¿Para qué se usa el oro en Utopía?", o: ["Para hacer orinales y cadenas", "Para comprar esclavos", "Para pagar al rey", "Para las iglesias"], r: 0, e: "Así nadie lo desea." },
      { p: "¿Qué significa que «las ovejas devoran a los hombres»?", o: ["Que el negocio de la lana dejaba a los campesinos sin tierra", "Que había ovejas carnívoras", "Que la gente comía mucho cordero", "Que el rey criaba ovejas"], r: 0, e: "Es una crítica social del libro I." },
      { p: "¿Por qué fue ejecutado Moro?", o: ["Por negarse a jurar a Enrique VIII como jefe de la Iglesia de Inglaterra", "Por robar", "Por escribir Utopía", "Por traicionar a Erasmo"], r: 0, e: "Fue una cuestión de conciencia." },
      { p: "¿Qué artículo de la Constitución colombiana reconoce la libertad de conciencia?", o: ["El artículo 18", "El artículo 1", "El artículo 29", "El artículo 58"], r: 0, e: "«Nadie será molestado por razón de sus convicciones…»." }
    ]
  },

  /* ============================== UN CIELO NUEVO ============================== */
  {
    id: "copernico", seccion: "cielo", quien: "Nicolás Copérnico", nombre: "Copérnico mueve la Tierra", orig: "De revolutionibus", l: "la", emoji: "☀️",
    fechas: "1473 – 1543", lema: "En el centro de todo, el Sol",
    bio: [
      "Copérnico nació en Toruń, en Polonia. Estudió en Cracovia y en Italia (Bolonia, Padua y Ferrara) derecho canónico, medicina y astronomía. Fue canónigo de la catedral de Frombork, administrador, médico y hasta experto en monedas.",
      "Desde hacía 1400 años se aceptaba el modelo de Ptolomeo: la Tierra quieta en el centro y el Sol, la Luna y los planetas girando a su alrededor. Para que cuadraran las observaciones, había que añadir círculos y más círculos. Copérnico propuso algo más sencillo: el Sol está en el centro, y la Tierra gira sobre sí misma y alrededor de él.",
      "Tardó décadas en publicarlo. Su libro Sobre las revoluciones de las esferas celestes salió en 1543, el año de su muerte; la tradición dice que le llevaron el primer ejemplar impreso en su lecho de muerte. Un prólogo anónimo, escrito por el teólogo Osiander, presentaba la teoría como una simple hipótesis para calcular. Copérnico no lo había escrito."
    ],
    ideas: [
      "Heliocentrismo: el Sol en el centro; la Tierra es un planeta más que gira.",
      "Revolución copernicana: la expresión hoy significa un cambio radical de punto de vista (Kant la usará para su filosofía).",
      "Simplicidad: Copérnico buscaba un modelo más armonioso, aunque su sistema todavía usaba órbitas circulares y círculos pequeños de ajuste (Kepler descubrirá que son elipses).",
      "¿Hipótesis o realidad? El prólogo de Osiander abrió un gran debate: ¿la ciencia describe la realidad o solo ofrece modelos útiles?"
    ],
    frases: [
      { o: "ἀγεωμέτρητος μηδεὶς εἰσίτω", t: "ageōmétrētos mēdeìs eisítō", l: "grc", es: "Que no entre nadie que no sepa geometría.", ref: "Portada de Sobre las revoluciones (1543)", nota: "Copérnico puso en griego en la portada este lema, que la tradición atribuye a la puerta de la Academia de Platón." },
      { o: "De revolutionibus I 10", l: "es", es: "En medio de todo reposa el Sol. ¿Quién, en este bellísimo templo, pondría esta lámpara en otro lugar mejor que aquel desde donde puede iluminarlo todo a la vez?", ref: "Copérnico, Sobre las revoluciones I 10 (versión en español)", nota: "Traducción propia a partir de la versión inglesa (E. Rosen). No cotejamos aquí el original latino." }
    ],
    videos: [{ id: "gkvr4lRj-2w", titulo: "Renacimiento en el universo · This is Philosophy", canal: "La 2 (RTVE)", idioma: "Español" }],
    curiosidad: "Copérnico también escribió sobre economía: en un tratado sobre la acuñación de moneda explicó, antes que Thomas Gresham, que cuando circulan monedas buenas y malas, la gente guarda las buenas y gasta las malas. Hoy se conoce como «ley de Gresham» (o de Copérnico-Gresham).",
    reflexion: "Durante siglos fue «obvio» que la Tierra estaba quieta: lo veíamos con nuestros ojos. ¿Qué cosas que hoy parecen obvias podrían ser falsas? ¿Cómo lo averiguaríamos?",
    quiz: [
      { p: "¿Qué propuso Copérnico?", o: ["Que el Sol está en el centro y la Tierra gira alrededor", "Que la Tierra es plana", "Que la Luna es el centro", "Que las estrellas no existen"], r: 0, e: "Heliocentrismo." },
      { p: "¿De quién era el modelo anterior, con la Tierra en el centro?", o: ["De Ptolomeo", "De Galileo", "De Kepler", "De Newton"], r: 0, e: "Se aceptó durante unos 1400 años." },
      { p: "¿Cuándo se publicó Sobre las revoluciones?", o: ["En 1543, el año de su muerte", "En 1492", "En 1610", "En 1687"], r: 0, e: "La tradición dice que vio el libro en su lecho de muerte." },
      { p: "¿Quién escribió el prólogo que presentaba la teoría como simple hipótesis?", o: ["Osiander, sin firmar", "Copérnico", "El papa", "Galileo"], r: 0, e: "Copérnico no lo había autorizado." },
      { p: "¿Qué lema puso en griego en la portada?", o: ["Que no entre nadie que no sepa geometría", "Conócete a ti mismo", "Nada en exceso", "Solo sé que no sé nada"], r: 0, e: "El lema que la tradición atribuye a la Academia de Platón." }
    ]
  },
  {
    id: "galileo", seccion: "cielo", quien: "Galileo Galilei", nombre: "Galileo y el libro de la naturaleza", orig: "Il Saggiatore", l: "it", emoji: "🔭",
    fechas: "1564 – 1642", lema: "Escrito en lengua matemática",
    bio: [
      "Galileo nació en Pisa. Fue profesor de matemáticas en Pisa y en Padua. Estudió el movimiento con experimentos: planos inclinados, péndulos, caída de los cuerpos. Mostró que, sin el aire, todos los cuerpos caerían a la misma velocidad.",
      "En 1609 construyó un telescopio y lo apuntó al cielo: vio montañas en la Luna, cuatro lunas girando alrededor de Júpiter y las fases de Venus. Lo publicó en El mensajero sideral (1610). Esas observaciones eran difíciles de explicar con la Tierra en el centro.",
      "Defendió a Copérnico en su Diálogo sobre los dos máximos sistemas del mundo (1632), escrito en italiano para que lo leyera todo el mundo. La Inquisición lo juzgó en 1633 y lo obligó a abjurar de rodillas. Vivió sus últimos años en arresto domiciliario cerca de Florencia, ciego, pero siguió escribiendo. En 1992, el papa Juan Pablo II reconoció los errores cometidos en su caso."
    ],
    ideas: [
      "Método experimental: observar, medir, formular hipótesis matemáticas y comprobarlas con experimentos.",
      "El libro de la naturaleza está escrito en lengua matemática: para entenderlo hay que saber geometría.",
      "Autonomía de la ciencia: la Biblia enseña cómo ir al cielo, no cómo va el cielo (idea que Galileo atribuye al cardenal Baronio).",
      "Cualidades primarias y secundarias: el tamaño, la forma y el movimiento están en las cosas; los colores, sabores y olores, en quien percibe."
    ],
    frases: [
      { o: "La filosofia è scritta in questo grandissimo libro che continuamente ci sta aperto innanzi a gli occhi", l: "it", es: "La filosofía está escrita en este grandísimo libro que continuamente está abierto ante nuestros ojos…", ref: "Galileo, El ensayador (Il Saggiatore), 1623, cap. 6", nota: "Cotejado con la edición de L. Sosio (Feltrinelli, 1992). Para Galileo, «filosofía» incluye lo que hoy llamamos ciencia natural.", autor: "Galileo Galilei" },
      { o: "Egli è scritto in lingua matematica, e i caratteri son triangoli, cerchi, ed altre figure geometriche", l: "it", es: "Está escrito en lengua matemática, y sus caracteres son triángulos, círculos y otras figuras geométricas…", ref: "Galileo, El ensayador, cap. 6", nota: "El libro es «el universo». Sin esas figuras, dice, es imposible entender una palabra: es como «dar vueltas en vano por un oscuro laberinto».", autor: "Galileo Galilei" }
    ],
    videos: [{ id: "gkvr4lRj-2w", titulo: "Renacimiento en el universo · This is Philosophy", canal: "La 2 (RTVE)", idioma: "Español" }],
    curiosidad: "La famosa frase «Eppur si muove» («Y sin embargo, se mueve»), que Galileo habría susurrado tras abjurar, no aparece en ningún documento del juicio. Se publicó por primera vez en 1757, más de un siglo después. Es una leyenda… aunque resume bien su convicción.",
    reflexion: "Galileo dice que el universo está escrito en lengua matemática. ¿Para qué te sirven a ti las matemáticas para entender el mundo? ¿Hay cosas importantes que no se pueden medir?",
    quiz: [
      { p: "¿Qué vio Galileo con su telescopio alrededor de Júpiter?", o: ["Cuatro lunas", "Anillos", "Un cometa", "Nada"], r: 0, e: "Hoy se llaman «lunas galileanas»." },
      { p: "Según Galileo, ¿en qué lengua está escrito el libro de la naturaleza?", o: ["En lengua matemática", "En latín", "En hebreo", "En italiano"], r: 0, e: "Sus caracteres son triángulos, círculos y otras figuras." },
      { p: "¿Qué pasó en 1633?", o: ["La Inquisición lo juzgó y lo obligó a abjurar", "Descubrió América", "Inventó el telescopio", "Fue nombrado papa"], r: 0, e: "Vivió el resto de su vida en arresto domiciliario." },
      { p: "¿Dijo Galileo «Eppur si muove» en el juicio?", o: ["No hay pruebas: la frase aparece por primera vez en 1757", "Sí, en voz alta", "Sí, en latín", "Sí, lo escribió en la sentencia"], r: 0, e: "Es una leyenda posterior." },
      { p: "¿En qué lengua escribió el Diálogo de 1632?", o: ["En italiano, para un público amplio", "En latín", "En griego", "En árabe"], r: 0, e: "Quería que lo leyeran más allá de las universidades." }
    ]
  },
  {
    id: "bruno", seccion: "cielo", quien: "Giordano Bruno", nombre: "Bruno y los mundos infinitos", orig: "De l'infinito universo e mondi", l: "it", emoji: "🔥",
    fechas: "1548 – 1600", lema: "Un universo sin centro",
    bio: [
      "Bruno nació en Nola, cerca de Nápoles, y entró joven en la orden dominica. Tenía una memoria prodigiosa y un carácter rebelde: leía libros prohibidos y discutía con todos. Acusado de herejía, colgó el hábito y huyó.",
      "Vagó por Europa: Ginebra, Toulouse, París, Londres, Wittenberg, Praga, Frankfurt. En Londres, en 1584, publicó en italiano diálogos como Sobre el infinito universo y los mundos. Fue más lejos que Copérnico: el universo es infinito, no tiene centro, y las estrellas son soles con sus propios planetas, quizá habitados.",
      "En 1592 un noble veneciano lo invitó a enseñarle el arte de la memoria y luego lo denunció a la Inquisición. Tras ocho años de proceso en Roma, en los que se negó a retractarse, fue quemado vivo en el Campo de' Fiori el 17 de febrero de 1600. Fue condenado sobre todo por sus tesis teológicas, no solo por su cosmología."
    ],
    ideas: [
      "Universo infinito: no hay un centro privilegiado, ni la Tierra ni el Sol.",
      "Pluralidad de mundos: hay innumerables soles y tierras.",
      "Dios y naturaleza: Bruno pensaba que lo divino está presente en todo el universo infinito, una idea que lo enfrentó con la teología de su tiempo.",
      "Libertad de pensamiento: su muerte se convirtió en símbolo de la lucha contra la censura."
    ],
    frases: [
      { o: "Maiori forsan cum timore sententiam in me fertis quam ego accipiam.", l: "la", es: "Quizá vosotros pronunciáis la sentencia contra mí con más miedo que yo al recibirla.", ref: "Giordano Bruno, ante sus jueces (8 de febrero de 1600), según la carta de Gaspar Schoppe", nota: "Transmitida por un testigo, Gaspar Schoppe, en una carta de 1600. La cotejamos en una fuente secundaria, no en el manuscrito de la carta." },
      { o: "De l'infinito universo e mondi", l: "es", es: "En el universo hay innumerables soles e innumerables tierras que giran alrededor de ellos, como los planetas giran alrededor de nuestro Sol.", ref: "Giordano Bruno, Sobre el infinito universo y los mundos (1584) (resumen)", nota: "Resumen fiel de una de sus tesis centrales; no cotejamos aquí el italiano original." }
    ],
    videos: [],
    curiosidad: "En 1889, en el mismo lugar donde lo quemaron, Roma levantó una estatua de bronce de Bruno, encapuchado y con un libro en las manos, mirando hacia el Vaticano. Y en 1995 se descubrió el primer planeta alrededor de otra estrella parecida al Sol: hoy conocemos miles de «exoplanetas».",
    reflexion: "Bruno prefirió morir antes que retractarse de lo que pensaba. ¿Hay alguna idea por la que estarías dispuesto a pagar un precio muy alto? ¿Qué diferencia hay entre la terquedad y la fidelidad a la propia conciencia?",
    quiz: [
      { p: "¿Qué afirmaba Bruno sobre el universo?", o: ["Que es infinito y no tiene centro", "Que la Tierra es el centro", "Que el Sol es el único", "Que es pequeño"], r: 0, e: "Fue más lejos que Copérnico." },
      { p: "¿Qué pensaba Bruno de las estrellas?", o: ["Que son soles, quizá con planetas", "Que son agujeros en el cielo", "Que son ángeles", "Que no existen"], r: 0, e: "Hoy conocemos miles de exoplanetas." },
      { p: "¿Dónde fue quemado Bruno en 1600?", o: ["En el Campo de' Fiori, Roma", "En París", "En Florencia", "En Londres"], r: 0, e: "Hoy hay allí una estatua suya (1889)." },
      { p: "¿Por qué fue condenado, sobre todo?", o: ["Por sus tesis teológicas, además de su cosmología", "Solo por decir que la Tierra se mueve", "Por robar", "Por escribir en italiano"], r: 0, e: "El proceso incluyó muchas acusaciones teológicas." },
      { p: "¿Quién transmitió la frase de Bruno a sus jueces?", o: ["Gaspar Schoppe, un testigo, en una carta", "Galileo", "El propio Bruno en un libro", "Nadie"], r: 0, e: "Por eso conviene citarla con cautela." }
    ]
  },

  /* =========================== EL ENSAYO DE UNO MISMO =========================== */
  {
    id: "montaigne", seccion: "yo", quien: "Michel de Montaigne", nombre: "Montaigne: ¿qué sé yo?", orig: "Que sais-je ?", l: "fr", emoji: "⚖️",
    fechas: "1533 – 1592", lema: "Yo mismo soy la materia de mi libro",
    bio: [
      "Montaigne nació en un castillo cerca de Burdeos. Su padre hizo que de niño solo le hablaran en latín, ¡antes que en francés! Estudió derecho y fue magistrado en el parlamento de Burdeos. Su gran amigo fue el escritor Étienne de La Boétie, que murió joven.",
      "En 1571, a los 38 años, se retiró a la torre de su castillo, a una biblioteca con frases de filósofos pintadas en las vigas del techo. Allí empezó a escribir unos textos nuevos a los que llamó «ensayos» (essais: intentos, pruebas). Sobre la amistad, el miedo, la muerte, los caníbales, los pulgares, la experiencia… y sobre sí mismo.",
      "Vivió las guerras de religión entre católicos y protestantes en Francia y fue alcalde de Burdeos (1581-1585). Su lema era «¿Qué sé yo?» (Que sais-je ?), que hizo grabar en una medalla con una balanza en equilibrio: el escepticismo como forma de humildad y tolerancia."
    ],
    ideas: [
      "El ensayo: un género nuevo para pensar libremente, probando ideas sin necesidad de sistema.",
      "Escepticismo: la razón humana es frágil y cambiante; por eso conviene suspender el juicio y no matar a nadie por una opinión.",
      "Relativismo cultural: llamamos «bárbaro» a lo que no es costumbre nuestra.",
      "Conocerse a uno mismo: cada persona lleva en sí la forma entera de la condición humana."
    ],
    frases: [
      { o: "chacun appelle barbarie ce qui ne fait pas partie de ses usages.", l: "fr", es: "Cada cual llama barbarie a lo que no forma parte de sus costumbres.", ref: "Montaigne, Ensayos I 31, «De los caníbales»", nota: "Cotejado en una edición en ortografía modernizada (el original de 1580 dice «ce qui n'est pas de son usage»). Montaigne habla de los pueblos tupinambá del Brasil.", autor: "Montaigne" },
      { o: "Nous pouvons donc bien les appeler barbares, par rapport aux règles de la raison", l: "fr", es: "Podemos, pues, llamarlos bárbaros con respecto a las reglas de la razón…", ref: "Montaigne, Ensayos I 31, «De los caníbales»", nota: "…«pero no con respecto a nosotros, que los superamos en toda clase de barbarie». Montaigne acaba de recordar las torturas de las guerras de religión europeas.", autor: "Montaigne" }
    ],
    videos: [],
    curiosidad: "Montaigne conoció en Ruan, en 1562, a tres indígenas tupinambá traídos del Brasil, que conversaron con el rey Carlos IX. Cuenta que les sorprendió que unos hombres pasaran hambre a las puertas de otros que vivían en la abundancia, y que los pobres lo soportaran sin incendiar las casas de los ricos.",
    reflexion: "Montaigne dice que llamamos «bárbaro» a lo que no es costumbre nuestra. Piensa en una costumbre de otra región de Colombia o de otro país que te parezca extraña. ¿Cómo la vería alguien de allí? ¿Qué costumbre nuestra le parecería rara a él?",
    quiz: [
      { p: "¿Qué significa «ensayo» (essai) en Montaigne?", o: ["Intento, prueba de pensamiento", "Ensayo de teatro", "Examen escolar", "Tratado científico"], r: 0, e: "Montaigne inventó el género." },
      { p: "¿Cuál era el lema de Montaigne?", o: ["«¿Qué sé yo?»", "«Pienso, luego existo»", "«Atrévete a saber»", "«Conócete a ti mismo»"], r: 0, e: "Con una balanza en equilibrio." },
      { p: "Según Montaigne, ¿qué llamamos «barbarie»?", o: ["Lo que no es costumbre nuestra", "Lo que es cruel", "Lo que viene de Grecia", "Lo que dice la ley"], r: 0, e: "«De los caníbales», Ensayos I 31." },
      { p: "¿Dónde se retiró a escribir?", o: ["En la torre-biblioteca de su castillo", "En un monasterio", "En una cárcel", "En una universidad"], r: 0, e: "Con frases filosóficas pintadas en las vigas." },
      { p: "¿Qué cargo público tuvo?", o: ["Alcalde de Burdeos", "Rey de Francia", "Obispo", "Embajador en Roma"], r: 0, e: "Entre 1581 y 1585." }
    ]
  },

  /* ============================== SALAMANCA Y AMÉRICA ============================== */
  {
    id: "montesinos", seccion: "salamanca", quien: "Antón de Montesinos", nombre: "El grito de Montesinos", orig: "Ego vox clamantis in deserto", l: "es", emoji: "📣",
    fechas: "sermón del 21 de diciembre de 1511", lema: "¿Estos no son hombres?",
    bio: [
      "En 1510 llegaron a La Española (hoy República Dominicana y Haití) unos frailes dominicos. Vieron cómo los colonos españoles, con el sistema de la encomienda, obligaban a los indígenas taínos a trabajar en minas y campos hasta la muerte.",
      "Decidieron denunciarlo juntos. El cuarto domingo de Adviento de 1511, fray Antón de Montesinos subió al púlpito de la iglesia de Santo Domingo, ante el gobernador Diego Colón y los colonos, y predicó sobre «la voz que clama en el desierto». Les dijo que estaban en pecado mortal por la crueldad con que trataban a los indígenas.",
      "Los colonos se enfurecieron y exigieron que se retractara. El domingo siguiente, Montesinos subió otra vez… y repitió todo con más fuerza. El caso llegó al rey Fernando, y en 1512 se dictaron las Leyes de Burgos, las primeras normas para regular el trato a los indígenas (insuficientes, pero un comienzo). Entre los oyentes estaba un joven encomendero: Bartolomé de las Casas."
    ],
    ideas: [
      "Primer gran alegato por los derechos humanos en América: los indígenas son seres humanos con alma racional y dignidad.",
      "Denuncia profética: decir la verdad al poder aunque cueste.",
      "Trabajo en equipo: el sermón lo escribieron y firmaron todos los frailes de la comunidad, con su superior, Pedro de Córdoba.",
      "Del sermón a la ley: la denuncia moral llevó a un debate jurídico y a las Leyes de Burgos (1512)."
    ],
    frases: [
      { o: "Esta voz os dice que todos estáis en pecado mortal y en él vivís y morís", l: "es", es: "Esta voz os dice que todos estáis en pecado mortal y en él vivís y morís…", ref: "Sermón de Antón de Montesinos (21 de diciembre de 1511), según Las Casas, Historia de las Indias III 4", nota: "Cotejado con el texto del sermón publicado por la Orden de Predicadores (Dominicos), en castellano modernizado. Sigue: «…por la crueldad y tiranía que usáis con estas inocentes gentes».", autor: "Antón de Montesinos" },
      { o: "¿Éstos no son hombres?", l: "es", es: "¿Estos no son hombres?", ref: "Sermón de Antón de Montesinos (1511)", nota: "Sigue: «¿No tienen ánimas racionales? ¿No estáis obligados a amarlos como a vosotros mismos?». Tres preguntas que fundan la discusión moderna sobre la dignidad humana.", autor: "Antón de Montesinos" }
    ],
    videos: [],
    curiosidad: "En Santo Domingo hay hoy una estatua gigante de Montesinos, de 15 metros, frente al mar Caribe, con el brazo levantado como si predicara. Fue un regalo de México a la República Dominicana en 1982.",
    reflexion: "Montesinos dijo una verdad incómoda frente a los poderosos, y cuando le pidieron retractarse, la repitió. ¿Qué injusticia de hoy crees que necesita una «voz que clama en el desierto»? ¿Cómo la dirías tú?",
    quiz: [
      { p: "¿Dónde predicó Montesinos su famoso sermón?", o: ["En Santo Domingo, en la isla La Española", "En Salamanca", "En Cartagena de Indias", "En Roma"], r: 0, e: "En 1511, ante el gobernador y los colonos." },
      { p: "¿Qué preguntó Montesinos a los colonos?", o: ["«¿Estos no son hombres?»", "«¿Dónde está el oro?»", "«¿Quién manda aquí?»", "«¿Qué hora es?»"], r: 0, e: "Y: «¿No tienen ánimas racionales?»." },
      { p: "¿Qué hizo Montesinos cuando le exigieron retractarse?", o: ["Volvió a predicar lo mismo con más fuerza", "Pidió perdón", "Huyó", "Se calló"], r: 0, e: "El domingo siguiente." },
      { p: "¿Qué leyes se dictaron en 1512 como consecuencia?", o: ["Las Leyes de Burgos", "Las Leyes Nuevas", "La Constitución de 1991", "Las Siete Partidas"], r: 0, e: "Fueron las primeras para regular el trato a los indígenas." },
      { p: "¿Qué futuro defensor de los indígenas escuchó el sermón?", o: ["Bartolomé de las Casas", "Francisco de Vitoria", "Cristóbal Colón", "Hernán Cortés"], r: 0, e: "Entonces era encomendero." }
    ]
  },
  {
    id: "vitoria", seccion: "salamanca", quien: "Francisco de Vitoria", nombre: "Vitoria y el derecho de gentes", orig: "ius gentium", l: "la", emoji: "🌍",
    fechas: "c. 1483 – 1546", lema: "El mundo entero es una comunidad",
    bio: [
      "Francisco de Vitoria, fraile dominico, estudió y enseñó en París y desde 1526 ocupó la cátedra principal de teología de la Universidad de Salamanca. Renovó la enseñanza: en lugar de las Sentencias medievales, comentaba la Suma de Tomás de Aquino. Con él nace la llamada Escuela de Salamanca.",
      "En 1539 dio sus «relecciones» (lecciones públicas) Sobre los indios. Allí se preguntó con qué derecho España dominaba América. Su respuesta fue valiente: los indígenas eran verdaderos dueños de sus tierras y tenían gobiernos legítimos antes de la llegada de los españoles. Ni el emperador es señor del mundo, ni el papa tiene poder temporal sobre los no cristianos, ni «descubrir» unas tierras ya habitadas da derecho a apropiárselas.",
      "Propuso un «derecho de gentes» (ius gentium) que vale para todos los pueblos: derecho a viajar, a comerciar, a comunicarse, siempre sin dañar a otros. Por eso es considerado uno de los padres del derecho internacional. El emperador Carlos V llegó a pedir que los frailes no discutieran estos temas en público."
    ],
    ideas: [
      "Dominio de los indígenas: eran dueños legítimos «pública y privadamente»; no perdían ese derecho por no ser cristianos.",
      "Títulos ilegítimos: ni el descubrimiento, ni la autoridad del papa o del emperador, ni la infidelidad justifican la conquista.",
      "Ius gentium: un derecho común a toda la humanidad («totus orbis», el mundo entero como comunidad).",
      "Límites: Vitoria admitió algunos «títulos legítimos» (como defender a inocentes o el derecho a comerciar) que en la práctica sirvieron para justificar la conquista. Se debate mucho hoy."
    ],
    frases: [
      { o: "Quia illi erant in pacifica possessione rerum et publice et privatim.", l: "la", es: "Porque ellos estaban en pacífica posesión de sus cosas, tanto en lo público como en lo privado.", ref: "Francisco de Vitoria, Relección sobre los indios (1539), ed. T. Urdánoz, BAC 1960, p. 651", nota: "Cotejado a partir de la cita de la edición de Urdánoz en un artículo académico. Vitoria concluye: «por tanto, deben ser tenidos por dueños».", autor: "Francisco de Vitoria" },
      { o: "Ergo omnino (nisi contrarium constet) habendi sunt pro dominis.", l: "la", es: "Luego, sin duda (a menos que conste lo contrario), deben ser tenidos por dueños.", ref: "Francisco de Vitoria, Relección sobre los indios, ed. Urdánoz, p. 651", nota: "Un principio que hoy llamaríamos presunción de buena fe en la posesión.", autor: "Francisco de Vitoria" },
      { o: "Omnia licent quae non sunt prohibita aut alias sunt in iniuriam aut detrimentum aliorum.", l: "la", es: "Está permitido todo lo que no está prohibido ni causa injuria o daño a otros.", ref: "Francisco de Vitoria, Relección sobre los indios, ed. Urdánoz, p. 706", nota: "Base de su «derecho de comunicación» entre los pueblos. Compáralo con el principio de libertad de nuestro derecho actual.", autor: "Francisco de Vitoria" }
    ],
    videos: [],
    curiosidad: "Hugo Grocio, el jurista holandés al que muchos llaman padre del derecho internacional, citó a Vitoria con frecuencia en Sobre el derecho de la guerra y de la paz (1625). Las ideas de un fraile de Salamanca llegaron así a los tratados entre Estados modernos.",
    reflexion: "Vitoria dijo que «descubrir» una tierra ya habitada no da derecho a quedársela. ¿Por qué crees que esa idea fue tan revolucionaria en 1539? ¿Qué relación tiene con los derechos de los pueblos indígenas en Colombia hoy (por ejemplo, los resguardos)?",
    quiz: [
      { p: "¿Dónde enseñaba Vitoria?", o: ["En la Universidad de Salamanca", "En la Universidad de París solamente", "En Bogotá", "En Oxford"], r: 0, e: "Desde 1526 ocupó la cátedra de prima de teología." },
      { p: "¿Qué dijo Vitoria de los indígenas americanos?", o: ["Que eran verdaderos dueños de sus tierras y tenían gobiernos legítimos", "Que no tenían derechos", "Que eran esclavos por naturaleza", "Que debían ser expulsados"], r: 0, e: "«…et publice et privatim»." },
      { p: "¿Da derecho el «descubrimiento» a quedarse con una tierra habitada?", o: ["No, según Vitoria", "Sí, siempre", "Solo si lo dice el papa", "Solo si hay oro"], r: 0, e: "Fue uno de los títulos que rechazó." },
      { p: "¿Por qué se considera a Vitoria padre del derecho internacional?", o: ["Por su idea de un derecho de gentes común a todos los pueblos", "Porque fundó la ONU", "Porque escribió la Constitución de España", "Porque fue embajador"], r: 0, e: "El ius gentium." },
      { p: "¿Qué crítica se le hace hoy a Vitoria?", o: ["Que admitió algunos títulos que en la práctica justificaron la conquista", "Que no sabía latín", "Que era protestante", "Ninguna"], r: 0, e: "Su pensamiento tiene luces y sombras." }
    ]
  },
  {
    id: "lascasas", seccion: "salamanca", quien: "Bartolomé de las Casas", nombre: "Las Casas en Valladolid", orig: "todas las naciones del mundo son hombres", l: "es", emoji: "🗣️",
    fechas: "1484 – 1566", lema: "Todas las naciones del mundo son hombres",
    bio: [
      "Bartolomé de las Casas nació en Sevilla y llegó a La Española en 1502. Fue encomendero, sacerdote y capellán en la conquista de Cuba, donde vio matanzas terribles. En 1514, preparando un sermón, leyó un pasaje de la Biblia sobre el pan de los pobres (Eclesiástico 34) y cambió su vida: renunció a sus indígenas encomendados y dedicó los cincuenta años siguientes a defenderlos.",
      "Se hizo dominico, viajó muchas veces entre América y España, fue obispo de Chiapas (México) y consiguió que en 1542 se dictaran las Leyes Nuevas, que prohibían esclavizar a los indígenas. Escribió la Brevísima relación de la destrucción de las Indias (1552), una denuncia que se leyó en toda Europa.",
      "Entre 1550 y 1551 se celebró en Valladolid una gran disputa ante una junta de juristas y teólogos. Juan Ginés de Sepúlveda, usando a Aristóteles, defendía que algunos pueblos eran «siervos por naturaleza» y que la guerra contra ellos era justa. Las Casas respondió, durante cinco días, que todos los pueblos son plenamente humanos y racionales. La junta no dictó un veredicto final claro."
    ],
    ideas: [
      "Unidad del género humano: todas las naciones son humanas, con razón y libertad.",
      "Contra la «servidumbre natural»: ningún pueblo nace para ser esclavo de otro.",
      "Evangelizar sin violencia: la fe solo puede proponerse con razones y ejemplo, nunca con armas (De unico vocationis modo).",
      "Una sombra: al principio, Las Casas propuso traer esclavos africanos para aliviar a los indígenas. Años después se arrepintió y escribió que la esclavitud de los africanos era igual de injusta."
    ],
    frases: [
      { o: "porque todas las naciones del mundo son hombres", l: "es", es: "Porque todas las naciones del mundo son hombres…", ref: "Bartolomé de las Casas, Apologética historia sumaria, cap. XLVIII", nota: "Cotejado con la edición de la Biblioteca Virtual Universal. Las Casas sigue: y de todos los hombres hay una sola definición, que son racionales.", autor: "Bartolomé de las Casas" },
      { o: "Brevísima relación", l: "es", es: "Las Casas escribe que los españoles entraron en aquellas tierras como lobos, tigres y leones crueles entre ovejas mansas, y que en cuarenta años no hicieron otra cosa que despedazarlas.", ref: "Bartolomé de las Casas, Brevísima relación de la destrucción de las Indias, 1552 (resumen)", nota: "Resumen fiel de un pasaje muy conocido; no lo cotejamos aquí con la edición crítica. Sus cifras de víctimas se discuten, pero su denuncia de la violencia está documentada por muchas fuentes." }
    ],
    videos: [],
    curiosidad: "Las Casas cruzó el Atlántico muchas veces, en barcos de madera, para defender a los indígenas ante el rey y el Consejo de Indias. Murió en Madrid a los 82 años, todavía escribiendo y litigando por ellos.",
    reflexion: "En Valladolid se discutió si algunos pueblos eran «inferiores por naturaleza». Hoy nos parece absurdo… pero ¿existen todavía formas de pensar que tratan a algunos grupos como «menos humanos»? ¿Qué diría Las Casas? Relaciónalo con el artículo 7 de la Constitución: «El Estado reconoce y protege la diversidad étnica y cultural de la Nación colombiana».",
    quiz: [
      { p: "¿Qué hizo Las Casas en 1514?", o: ["Renunció a sus indígenas encomendados y empezó a defenderlos", "Conquistó Cuba", "Fundó Bogotá", "Se fue a Salamanca"], r: 0, e: "Tras leer el Eclesiástico 34." },
      { p: "¿Con quién debatió en Valladolid (1550-1551)?", o: ["Con Juan Ginés de Sepúlveda", "Con Vitoria", "Con Montesinos", "Con Maquiavelo"], r: 0, e: "Sepúlveda usaba a Aristóteles para justificar la guerra." },
      { p: "¿Qué sostenía Sepúlveda?", o: ["Que algunos pueblos eran «siervos por naturaleza»", "Que todos somos iguales", "Que había que volver a España", "Que los indígenas eran los dueños"], r: 0, e: "La teoría aristotélica de la servidumbre natural." },
      { p: "¿Qué obra de Las Casas denunció la violencia de la conquista en toda Europa?", o: ["Brevísima relación de la destrucción de las Indias", "Utopía", "El príncipe", "Los Ensayos"], r: 0, e: "Publicada en 1552." },
      { p: "¿De qué se arrepintió Las Casas?", o: ["De haber propuesto traer esclavos africanos", "De ser dominico", "De defender a los indígenas", "De nada"], r: 0, e: "Escribió que esa esclavitud era igual de injusta." }
    ]
  },
  {
    id: "suarez", seccion: "salamanca", quien: "Francisco Suárez", nombre: "Suárez: el poder viene del pueblo", orig: "De legibus", l: "la", emoji: "🗳️",
    fechas: "1548 – 1617", lema: "La comunidad es la sede del poder",
    bio: [
      "Francisco Suárez nació en Granada y fue jesuita. Al principio le costaba tanto estudiar que pensaron en expulsarlo; terminó siendo llamado «Doctor Eximio». Enseñó en Segovia, Roma, Alcalá, Salamanca y sobre todo en Coímbra (Portugal).",
      "Sus Disputaciones metafísicas (1597) fueron el primer gran tratado sistemático de metafísica independiente de los comentarios a Aristóteles. Se estudiaron en universidades católicas y protestantes, y las leyeron Descartes y Leibniz.",
      "En su tratado Sobre las leyes (1612) y en Defensa de la fe (1613) sostuvo que el poder político no viene directamente de Dios al rey: Dios lo da a la comunidad, y la comunidad lo transfiere a los gobernantes. Si el rey se convierte en tirano, el pueblo puede resistirle. El rey Jacobo I de Inglaterra, que creía en el derecho divino de los reyes, mandó quemar su libro en Londres."
    ],
    ideas: [
      "Soberanía de la comunidad: el poder político reside originalmente en el pueblo, no en el rey.",
      "Pacto: los gobernantes reciben el poder de la comunidad, con condiciones.",
      "Resistencia al tirano: contra un tirano que viola gravemente el bien común, la comunidad puede defenderse.",
      "Hoy: «La soberanía reside exclusivamente en el pueblo, del cual emana el poder público» (Constitución colombiana, art. 3). Algunos historiadores ven la huella de Suárez en las juntas de 1810 en América."
    ],
    frases: [
      { o: "De legibus III", l: "es", es: "El poder político no está en ningún hombre en particular por naturaleza, sino en la comunidad de los seres humanos; de ella pasa a los gobernantes.", ref: "Francisco Suárez, Sobre las leyes (De legibus) III 2-4 (resumen)", nota: "Resumen fiel de su tesis central; no cotejamos aquí el latín de la edición crítica." },
      { o: "Defensio fidei", l: "es", es: "Contra el rey Jacobo I, Suárez sostiene que ningún rey recibe su poder inmediatamente de Dios, sino a través del consentimiento del pueblo.", ref: "Francisco Suárez, Defensa de la fe católica (1613), libro III (resumen)", nota: "Resumen; el libro fue quemado públicamente en Londres y también criticado en París." }
    ],
    videos: [],
    curiosidad: "Se cuenta que el joven Suárez, desanimado porque no entendía las clases, pidió permiso para dejar los estudios y ser hermano lego. Su superior le pidió que lo intentara un poco más. Poco después empezó a entender… y escribió obras que ocupan 28 volúmenes.",
    reflexion: "Suárez dice que el poder viene del pueblo. Pero ¿qué significa eso en la vida diaria? Piensa en el consejo estudiantil o en el personero de tu colegio: ¿de dónde viene su autoridad? ¿Qué pasa si la usa mal?",
    quiz: [
      { p: "Según Suárez, ¿de dónde viene el poder político?", o: ["De Dios a la comunidad, y de la comunidad a los gobernantes", "Directamente de Dios al rey", "Del más fuerte", "Del papa"], r: 0, e: "Por eso molestó al rey Jacobo I." },
      { p: "¿Qué hizo Jacobo I con el libro de Suárez?", o: ["Lo mandó quemar en Londres", "Lo tradujo al inglés", "Lo premió", "Lo usó en su coronación"], r: 0, e: "Jacobo creía en el derecho divino de los reyes." },
      { p: "¿Qué obra suya leyeron Descartes y Leibniz?", o: ["Disputaciones metafísicas", "Utopía", "La ciudad de las damas", "El ensayador"], r: 0, e: "De 1597." },
      { p: "¿Qué dice el artículo 3 de la Constitución colombiana?", o: ["Que la soberanía reside exclusivamente en el pueblo", "Que el presidente es soberano", "Que la Iglesia gobierna", "Que no hay soberanía"], r: 0, e: "«…del cual emana el poder público»." },
      { p: "¿Cómo se le apodó a Suárez?", o: ["Doctor Eximio", "Doctor Angélico", "Buey mudo", "El Comentador"], r: 0, e: "Por la excelencia de su obra." }
    ]
  }
];

const CRONO = [
  { t: "Petrarca encuentra cartas perdidas de Cicerón en Verona", a: 1345 }, { t: "Christine de Pizan escribe La ciudad de las damas", a: 1405 },
  { t: "Pico propone sus 900 tesis", a: 1486 }, { t: "Colón llega a América", a: 1492 }, { t: "Erasmo escribe el Elogio de la locura", a: 1509 },
  { t: "Sermón de Montesinos en Santo Domingo", a: 1511 }, { t: "Maquiavelo escribe El príncipe", a: 1513 }, { t: "Moro publica Utopía", a: 1516 },
  { t: "Vitoria pronuncia la relección Sobre los indios", a: 1539 }, { t: "Copérnico publica Sobre las revoluciones", a: 1543 },
  { t: "Disputa de Valladolid", a: 1550 }, { t: "Montaigne publica los primeros Ensayos", a: 1580 }, { t: "Bruno muere en la hoguera en Roma", a: 1600 },
  { t: "Galileo publica El mensajero sideral", a: 1610 }, { t: "Suárez publica Sobre las leyes", a: 1612 }, { t: "Juicio de Galileo", a: 1633 }
];

/* ---------------------- Carta portulana de Europa (esquemática) ----------------------
   x = (lon+10)/32·100, y = (56−lat)/20·80 (esquema, no a escala). */
const LUGARES = [
  { n: "Florencia", x: 66.4, y: 48.9, dy: 0.6, d: "Cuna del Renacimiento. Aquí vivieron Maquiavelo y Pico, y aquí murió Galileo (en Arcetri).", p: "maquiavelo" },
  { n: "Arezzo", x: 68.4, y: 50.2, dy: 4.2, d: "Ciudad natal de Petrarca.", p: "petrarca" },
  { n: "Pisa", x: 63.7, y: 49.1, lado: "izq", dy: 1.6, d: "Ciudad natal de Galileo, donde fue profesor.", p: "galileo" },
  { n: "Mirandola", x: 65.8, y: 44.4, lado: "izq", dy: -1.4, d: "El pequeño condado de la familia de Pico.", p: "pico" },
  { n: "Venecia", x: 69.8, y: 42.2, dy: -1.6, d: "Ciudad natal de Christine de Pizan. Aquí denunciaron a Bruno ante la Inquisición en 1592.", p: "christine" },
  { n: "Roma", x: 70.3, y: 56.4, d: "Pico quiso debatir aquí sus tesis; Bruno fue quemado en el Campo de' Fiori; Galileo fue juzgado en 1633.", p: "bruno" },
  { n: "Nola", x: 76.7, y: 60.3, d: "Ciudad natal de Giordano Bruno, cerca de Nápoles.", p: "bruno" },
  { n: "Mont Ventoux", x: 47.8, y: 47.3, lado: "izq", d: "La montaña de Provenza que subió Petrarca.", p: "petrarca" },
  { n: "París", x: 38.6, y: 28.6, d: "Christine de Pizan escribió aquí; Vitoria estudió en su universidad.", p: "christine" },
  { n: "Londres", x: 30.8, y: 18.0, lado: "izq", d: "Ciudad de Tomás Moro. Erasmo escribió aquí el Elogio de la locura; Bruno publicó aquí sus diálogos.", p: "moro" },
  { n: "Rotterdam", x: 45.2, y: 16.3, d: "Ciudad natal de Erasmo.", p: "erasmo" },
  { n: "Lovaina", x: 45.9, y: 20.5, dy: 2.6, d: "Aquí se imprimió Utopía en 1516.", p: "moro" },
  { n: "Toruń", x: 89.4, y: 12.0, lado: "izq", dy: 2.4, d: "Ciudad natal de Copérnico.", p: "copernico" },
  { n: "Frombork", x: 92.8, y: 6.6, lado: "izq", d: "Copérnico fue canónigo aquí y observó el cielo desde su torre.", p: "copernico" },
  { n: "Burdeos", x: 29.4, y: 44.6, lado: "izq", d: "Montaigne fue magistrado y alcalde de esta ciudad; su castillo está cerca.", p: "montaigne" },
  { n: "Salamanca", x: 13.6, y: 60.1, lado: "izq", d: "Su universidad fue el centro de la Escuela de Salamanca: Vitoria, Domingo de Soto, Suárez.", p: "vitoria" },
  { n: "Valladolid", x: 16.5, y: 57.4, dy: -2.4, d: "Sede de la gran disputa entre Las Casas y Sepúlveda (1550-1551).", p: "lascasas" },
  { n: "Sevilla", x: 12.6, y: 74.4, lado: "izq", d: "Ciudad natal de Las Casas y puerto hacia América.", p: "lascasas" },
  { n: "Granada", x: 20.0, y: 75.3, d: "Ciudad natal de Francisco Suárez.", p: "suarez" },
  { n: "Coímbra", x: 4.9, y: 63.2, dy: 2.8, d: "Suárez enseñó muchos años en su universidad.", p: "suarez" }
];

const NIVELES = [
  { xp: 0, nombre: "Aprendiz de taller" },
  { xp: 80, nombre: "Copista" },
  { xp: 200, nombre: "Lector de clásicos" },
  { xp: 380, nombre: "Humanista" },
  { xp: 600, nombre: "Cartógrafo" },
  { xp: 880, nombre: "Astrónomo" },
  { xp: 1200, nombre: "Ensayista" },
  { xp: 1600, nombre: "Maestro de Salamanca" },
  { xp: 2100, nombre: "Uomo universale" }
];

const INSIGNIAS = [
  { id: "primer_paso", emoji: "⛰️", nombre: "En la cima", desc: "Completa la estación de Petrarca." },
  { id: "humanismo", emoji: "📚", nombre: "Ad fontes", desc: "Completa las 4 estaciones del humanismo.", seccion: "humanismo" },
  { id: "poder", emoji: "🦊", nombre: "Zorro y león", desc: "Completa Maquiavelo y Moro.", seccion: "poder" },
  { id: "cielo", emoji: "🔭", nombre: "Mensajero sideral", desc: "Completa las 3 estaciones del cielo nuevo.", seccion: "cielo" },
  { id: "yo", emoji: "⚖️", nombre: "¿Qué sé yo?", desc: "Completa la estación de Montaigne.", seccion: "yo" },
  { id: "salamanca", emoji: "🌍", nombre: "Ius gentium", desc: "Completa las 4 estaciones de Salamanca y América.", seccion: "salamanca" },
  { id: "zorro", emoji: "🦁", nombre: "¿Zorro o león?", desc: "Logra 80 % o más en «¿Zorro o león?»." },
  { id: "telescopio", emoji: "🔭", nombre: "Ojo de Galileo", desc: "Logra 80 % o más en «Mira por el telescopio»." },
  { id: "dignidad", emoji: "🦎", nombre: "Camaleón de Pico", desc: "Logra 80 % o más en «¿Bajar o subir?»." },
  { id: "valladolid", emoji: "🗣️", nombre: "Voz de Valladolid", desc: "Logra 80 % o más en «La disputa de Valladolid»." },
  { id: "titulos", emoji: "📜", nombre: "Jurista de Salamanca", desc: "Logra 80 % o más en «¿Título justo?»." },
  { id: "barbarie", emoji: "🪞", nombre: "Espejo de Montaigne", desc: "Logra 80 % o más en «¿Quién es el bárbaro?»." },
  { id: "imprenta", emoji: "🖨️", nombre: "Impresor", desc: "Ordena sin errores el camino de la revolución científica." },
  { id: "pensador", emoji: "🖋️", nombre: "Ensayista", desc: "Escribe 3 reflexiones." },
  { id: "quien", emoji: "🗣️", nombre: "Oído humanista", desc: "Acierta 8 de 10 en «¿Quién lo dijo?»." },
  { id: "cronos", emoji: "📅", nombre: "Cronista", desc: "Ordena una línea del tiempo sin errores." },
  { id: "lexico", emoji: "📖", nombre: "Políglota", desc: "Aprende todas las palabras del glosario." },
  { id: "todos", emoji: "🎨", nombre: "Uomo universale", desc: "Completa las 14 estaciones." },
  { id: "examen", emoji: "🏛️", nombre: "Doctor en humanidades", desc: "Logra 80 % o más en el examen final." }
];

const FUENTES = [
  { t: "Agustín, Confesiones, texto latino de J. J. O'Donnell (el pasaje que leyó Petrarca).", u: "https://www.asu.edu/lib/jod/conf/text10.html" },
  { t: "Pico della Mirandola, Oratio de hominis dignitate, edición bilingüe latín-polaco (PhilArchive).", u: "https://philarchive.org/archive/NERGPD" },
  { t: "Maquiavelo, Il Principe, texto italiano (Biblioteca Liber Liber).", u: "https://www.liberliber.it/" },
  { t: "Tomás Moro, Utopia, texto latino (Center for Thomas More Studies).", u: "https://thomasmorestudies.org/wp-content/uploads/2021/09/Utopia-Latin-CTMS-edition.pdf" },
  { t: "Galileo, Il Saggiatore, ed. L. Sosio, Feltrinelli, Milán, 1992." },
  { t: "Montaigne, Ensayos, trad. J. Bayod Brau, Acantilado (en español)." },
  { t: "Sermón de Antón de Montesinos (1511), Orden de Predicadores.", u: "https://www2.dominicos.org/kit_upload/file/especial-montesino/sermon.pdf" },
  { t: "Bartolomé de las Casas, Apologética historia y Brevísima relación (Biblioteca Virtual Universal).", u: "https://biblioteca.org.ar/libros/132.pdf" },
  { t: "Francisco de Vitoria, Obras. Relecciones teológicas, ed. T. Urdánoz, BAC, Madrid, 1960." },
  { t: "Francisco Suárez, De legibus, ed. crítica L. Pereña, CSIC (Corpus Hispanorum de Pace)." },
  { t: "Christine de Pizan, La ciudad de las damas, ed. y trad. M.-J. Lemarchand, Siruela." },
  { t: "Stanford Encyclopedia of Philosophy: Petrarch, Pico, Christine de Pizan, Erasmus, Machiavelli, More, Copernicus, Galileo, Bruno, Montaigne, Vitoria, Las Casas, Suárez.", u: "https://plato.stanford.edu/" }
];

/* ---------------------- Glosario: latín, italiano y francés ---------------------- */
const GLOSARIO = [
  { o: "humanitas", l: "la", t: "hūmānitās", lee: "hu-MA-ni-tas", lit: "Humanidad, cultura", def: "Lo que nos hace plenamente humanos: la formación en lenguas, literatura, historia y filosofía moral.", ref: "Cicerón; Petrarca", hoy: "Las «humanidades» de tu colegio.", deriv: ["humanidad", "humanismo", "humano"], quien: "humanismo" },
  { o: "ad fontes", l: "la", t: "ad fontēs", lee: "ad FON-tes", lit: "A las fuentes", def: "Lema humanista: leer los textos en su lengua original, no solo en traducciones o resúmenes.", ref: "Erasmo", hoy: "Leer la noticia completa, no solo el titular.", deriv: ["fuente"], quien: "humanismo" },
  { o: "dignitas", l: "la", t: "dīgnitās", lee: "DIG-ni-tas", lit: "Valor, mérito", def: "Para Pico, el valor del ser humano por ser libre de formarse a sí mismo.", ref: "Pico, Oración sobre la dignidad del hombre", hoy: "La dignidad humana es la base de la Constitución (art. 1).", deriv: ["dignidad", "digno"], quien: "humanismo" },
  { o: "rinascita", l: "it", t: "rinascita", lee: "ri-NA-shi-ta", lit: "Renacimiento", def: "Palabra usada por Giorgio Vasari (1550) para el «renacer» de las artes tras la Antigüedad.", ref: "Vasari, Vidas de los artistas", hoy: "Renacer: empezar de nuevo con lo mejor del pasado.", deriv: ["renacimiento", "renacer"], quien: "humanismo" },
  { o: "uomo universale", l: "it", t: "uomo universale", lee: "UO-mo u-ni-ver-SA-le", lit: "Hombre universal", def: "Ideal renacentista de la persona que cultiva muchas artes y ciencias, como Leonardo da Vinci.", ref: "Leon Battista Alberti; Leonardo", hoy: "Alguien que juega fútbol, toca guitarra y le encanta la física.", deriv: ["universal"], quien: "humanismo" },
  { o: "querelle des femmes", l: "fr", t: "querelle des femmes", lee: "ke-REL de FAM", lit: "Querella de las mujeres", def: "Gran debate de varios siglos sobre el valor y la educación de las mujeres, que Christine de Pizan impulsó.", ref: "Christine de Pizan, La ciudad de las damas", hoy: "El debate sobre la igualdad de género tiene raíces muy antiguas.", deriv: ["querella"], quien: "humanismo" },
  { o: "stultitia", l: "la", t: "stultitia", lee: "stul-TI-ti-a", lit: "Necedad, locura", def: "La Locura, que en el libro de Erasmo se elogia a sí misma y se burla de los poderosos.", ref: "Erasmo, Elogio de la locura", hoy: "Los bufones y humoristas que dicen verdades riéndose.", deriv: ["estulticia"], quien: "humanismo" },
  { o: "virtù", l: "it", t: "virtù", lee: "vir-TÚ", lit: "Capacidad, energía", def: "Para Maquiavelo, la habilidad del político para dominar las circunstancias y aprovechar la ocasión.", ref: "Maquiavelo, El príncipe XXV", hoy: "Un buen capitán de equipo que sabe cuándo arriesgar.", deriv: ["virtuoso"], quien: "poder" },
  { o: "fortuna", l: "it", t: "fortuna", lee: "for-TU-na", lit: "Suerte, azar", def: "Lo imprevisible. Maquiavelo dice que decide la mitad de nuestras acciones y la compara con un río desbordado.", ref: "Maquiavelo, El príncipe XXV", hoy: "Prepararse para lo inesperado: «construir diques antes de la creciente».", deriv: ["fortuna", "afortunado"], quien: "poder" },
  { o: "stato", l: "it", t: "stato", lee: "STA-to", lit: "Estado, situación", def: "Maquiavelo fue de los primeros en usar «stato» en el sentido moderno de organización política.", ref: "Maquiavelo, El príncipe I", hoy: "El «Estado» colombiano.", deriv: ["Estado", "estatal"], quien: "poder" },
  { o: "utopia", l: "la", t: "ūtopia", lee: "u-TO-pi-a", lit: "No lugar / buen lugar", def: "Sociedad ideal imaginada para criticar la real. Palabra inventada por Tomás Moro.", ref: "Moro, Utopía (1516)", hoy: "«Eso es una utopía»: algo deseable que parece imposible.", deriv: ["utopía", "utópico", "distopía"], quien: "poder" },
  { o: "revolutio", l: "la", t: "revolūtiō", lee: "re-vo-LU-ti-o", lit: "Vuelta completa, giro", def: "En Copérnico, el giro de los astros. Después pasó a significar un cambio radical.", ref: "Copérnico, Sobre las revoluciones", hoy: "Revolución industrial, revolución digital…", deriv: ["revolución", "revolver"], quien: "cielo" },
  { o: "heliocentrismo", l: "la", t: "hēlios + centrum", lee: "e-lio-cen-TRIS-mo", lit: "Sol en el centro", def: "Modelo en que el Sol ocupa el centro y la Tierra gira a su alrededor.", ref: "Copérnico (1543)", hoy: "Lo que aprendes en ciencias naturales.", deriv: ["heliocéntrico"], quien: "cielo" },
  { o: "esperimento", l: "it", t: "esperimento", lee: "es-pe-ri-MEN-to", lit: "Prueba, experiencia", def: "Para Galileo, la prueba controlada que confirma o refuta una hipótesis matemática.", ref: "Galileo, Discursos sobre dos nuevas ciencias (1638)", hoy: "El laboratorio de química de tu colegio.", deriv: ["experimento", "experimental"], quien: "cielo" },
  { o: "infinito", l: "it", t: "infinito", lee: "in-fi-NI-to", lit: "Sin fin", def: "Para Bruno, el universo no tiene límites ni centro.", ref: "Bruno, Sobre el infinito universo y los mundos", hoy: "La cosmología actual discute si el universo es finito o infinito.", deriv: ["infinito", "infinitud"], quien: "cielo" },
  { o: "essai", l: "fr", t: "essai", lee: "e-SÉ", lit: "Intento, prueba", def: "Género que inventó Montaigne: pensar por escrito, con libertad, poniendo a prueba las propias ideas.", ref: "Montaigne, Ensayos (1580)", hoy: "El ensayo argumentativo que te piden en clase.", deriv: ["ensayo", "ensayar"], quien: "yo" },
  { o: "Que sais-je ?", l: "fr", t: "que sais-je", lee: "ke se-ZHE", lit: "¿Qué sé yo?", def: "Lema escéptico de Montaigne: dudar de las propias certezas, como forma de humildad.", ref: "Montaigne, Apología de Raimundo Sabunde", hoy: "Antes de pelear por una opinión, preguntarte qué sabes realmente.", deriv: [], quien: "yo" },
  { o: "barbarie", l: "fr", t: "barbarie", lee: "bar-ba-RÍ", lit: "Barbarie", def: "Para Montaigne, solemos llamar así a lo que no es costumbre nuestra.", ref: "Montaigne, «De los caníbales»", hoy: "Pensar dos veces antes de llamar «salvaje» a otra cultura.", deriv: ["bárbaro", "barbarie"], quien: "yo" },
  { o: "encomienda", l: "es", t: "encomienda", lee: "en-co-MIEN-da", lit: "Encargo", def: "Sistema colonial por el que se «encomendaba» un grupo de indígenas a un español, que recibía su trabajo o tributo.", ref: "Leyes de Burgos (1512); Leyes Nuevas (1542)", hoy: "Un ejemplo de cómo una palabra amable puede esconder un abuso.", deriv: ["encomendar", "encomendero"], quien: "salamanca" },
  { o: "ius gentium", l: "la", t: "iūs gentium", lee: "IUS GEN-ti-um", lit: "Derecho de gentes", def: "Derecho común a todos los pueblos. Vitoria lo pensó para toda la humanidad.", ref: "Vitoria, Relección sobre los indios", hoy: "El derecho internacional y los tratados de derechos humanos.", deriv: ["gentes", "gentil"], quien: "salamanca" },
  { o: "dominium", l: "la", t: "dominium", lee: "do-MI-ni-um", lit: "Propiedad, señorío", def: "Derecho de propiedad y de gobierno. Vitoria afirmó que los indígenas lo tenían legítimamente.", ref: "Vitoria, Relección sobre los indios", hoy: "El «dominio» de un bien en el Código Civil.", deriv: ["dominio", "dominar"], quien: "salamanca" },
  { o: "servus a natura", l: "la", t: "servus ā nātūrā", lee: "SER-vus a na-TU-ra", lit: "Siervo por naturaleza", def: "Idea de Aristóteles que Sepúlveda usó para justificar la conquista y que Las Casas rechazó.", ref: "Aristóteles, Política I; disputa de Valladolid", hoy: "Toda forma de racismo repite, de algún modo, esta idea.", deriv: ["siervo", "servidumbre"], quien: "salamanca" },
  { o: "potestas", l: "la", t: "potestās", lee: "po-TES-tas", lit: "Poder", def: "Para Suárez, el poder político reside en la comunidad, que lo transfiere a los gobernantes.", ref: "Suárez, Sobre las leyes III", hoy: "«El poder público emana del pueblo» (art. 3 de la Constitución).", deriv: ["potestad", "potente"], quien: "salamanca" },
  { o: "tyrannus", l: "la", t: "tyrannus", lee: "ti-RAN-nus", lit: "Tirano", def: "Gobernante que usa el poder para su beneficio y contra el bien común. Suárez admite la resistencia contra él.", ref: "Suárez, Defensa de la fe VI", hoy: "Por eso existen controles al poder: jueces, Congreso, elecciones.", deriv: ["tirano", "tiranía"], quien: "salamanca" }
];
