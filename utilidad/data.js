/* ==========================================================================
   UTILIDAD · Positivismo, utilitarismo y pragmatismo (c. 1789-1931) — contenidos
   --------------------------------------------------------------------------
   Tres «líneas» de una misma red: filosofías que juzgan las ideas por sus
   hechos, sus consecuencias o sus efectos prácticos.
   Textos cotejados (fuente en línea indicada en cada nota):
   · Comte, Cours de philosophie positive, 1.ª lección: edición de hurlus.fr.
   · Bentham, Introduction to the Principles of Morals and Legislation
     (cap. I y nota del cap. XVII): edición de la Universidad de Texas.
   · Mill, Utilitarianism (cap. II): marxists.org; On Liberty (cap. I):
     Universidad de Kentucky; The Subjection of Women (cap. I): marxists.org.
   · Darwin, On the Origin of Species (1859), última frase: darwin-online.
   · Peirce, How to Make Our Ideas Clear (1878), § II: Universidad de Stanford.
   · James, Pragmatism (1907), lecciones II y VI: Gutenberg y Standard Ebooks.
   · Dewey, My Pedagogic Creed (1897): Universidad de Lisboa.
   · Addams, The Subjective Necessity for Social Settlements (1892):
     American Yawp.
   Lo que no pudimos cotejar se da como RESUMEN en español (l: "es").
   Las traducciones son versiones didácticas propias.
   ========================================================================== */

const SECCIONES = {
  positivismo:  { nombre: "Línea amarilla: el positivismo", color: "#f2a900", lema: "Orden y progreso" },
  utilitarismo: { nombre: "Línea roja: el utilitarismo", color: "#dc241f", lema: "La mayor felicidad para el mayor número" },
  pragmatismo:  { nombre: "Línea azul: el pragmatismo", color: "#0b6bcb", lema: "Una idea vale por lo que hace" }
};

const PARADAS = [
  /* ============================ LÍNEA AMARILLA: POSITIVISMO ============================ */
  {
    id: "comte", seccion: "positivismo", quien: "Auguste Comte", nombre: "Comte: la ley de los tres estados", orig: "Cours de philosophie positive", l: "fr", emoji: "🔭",
    fechas: "1798 – 1857", lema: "Ver para prever",
    bio: [
      "Auguste Comte nació en Montpellier y estudió en la Escuela Politécnica de París, la gran escuela de ingenieros. Fue secretario del pensador social Saint-Simon y luego dio cursos privados de filosofía que asistían científicos famosos. Entre 1830 y 1842 publicó los seis tomos del Curso de filosofía positiva.",
      "Su idea central es la ley de los tres estados: cada rama del conocimiento, y la humanidad entera, pasa por tres etapas. En el estado teológico, explica los fenómenos por dioses o espíritus. En el metafísico, por fuerzas abstractas («la naturaleza», «la esencia»). En el positivo, renuncia a preguntar por las causas últimas y busca leyes, observando los hechos y relacionándolos.",
      "«Positivo» significa real, útil, preciso, comprobable. Comte ordenó las ciencias de la más simple a la más compleja (matemáticas, astronomía, física, química, biología) y propuso una nueva, la más compleja de todas, para estudiar la sociedad. Le dio un nombre que inventó él: sociología."
    ],
    ideas: [
      "Ley de los tres estados: teológico, metafísico y positivo.",
      "Positivismo: solo es conocimiento lo que se apoya en hechos observables y en leyes comprobables.",
      "Clasificación de las ciencias, de la matemática a la sociología.",
      "«Saber para prever, prever para poder»: la ciencia como herramienta para organizar la sociedad."
    ],
    frases: [
      { o: "trois états théoriques différents : l'état théologique, ou fictif ; l'état métaphysique, ou abstrait ;", l: "fr", es: "…tres estados teóricos diferentes: el estado teológico, o ficticio; el estado metafísico, o abstracto; [y el estado científico, o positivo].", ref: "Comte, Curso de filosofía positiva, 1.ª lección (1830)", nota: "Cotejado con la edición en línea de hurlus.fr. El final de la frase, «l'état scientifique, ou positif», va entre corchetes en la traducción.", autor: "Comte" },
      { o: "Cours de philosophie positive", l: "es", es: "Saber para prever, a fin de proveer.", ref: "Comte, Curso de filosofía positiva (resumen)", nota: "Fórmula muy citada («Savoir pour prévoir»). No la cotejamos aquí con el texto francés." }
    ],
    videos: [],
    curiosidad: "Comte también inventó la palabra «altruismo» (de alter, «otro» en latín), para nombrar el vivir para los demás, que él consideraba la cima de la moral.",
    reflexion: "Piensa en cómo se explicaba antes un rayo, una enfermedad o una mala cosecha, y cómo se explica hoy. ¿Ves los tres estados de Comte? ¿Hay temas en los que todavía pensamos de forma «teológica» o «metafísica»?",
    quiz: [
      { p: "¿Cuáles son los tres estados de Comte?", o: ["Teológico, metafísico y positivo", "Sólido, líquido y gaseoso", "Estético, ético y religioso", "Feudal, burgués y socialista"], r: 0, e: "1.ª lección del Curso." },
      { p: "¿Qué busca el estado positivo?", o: ["Leyes que relacionan los hechos observados", "Las causas últimas", "Dioses", "Esencias"], r: 0, e: "Renuncia a lo absoluto." },
      { p: "¿Qué ciencia nombró Comte?", o: ["La sociología", "La biología", "La psicología", "La economía"], r: 0, e: "La más compleja de todas, para él." },
      { p: "¿Qué significa «positivo» para Comte?", o: ["Real, útil, preciso y comprobable", "Optimista", "Alegre", "Más que cero"], r: 0, e: "No es «buena onda»." },
      { p: "¿Qué otra palabra inventó Comte?", o: ["Altruismo", "Egoísmo", "Democracia", "Filosofía"], r: 0, e: "Vivir para los demás." }
    ]
  },
  {
    id: "progreso", seccion: "positivismo", quien: "Comte y sus seguidores en América Latina", nombre: "«Orden y progreso»: el positivismo en América Latina", orig: "Ordem e Progresso", l: "es", emoji: "🇧🇷",
    fechas: "1844 – 1910", lema: "El amor por principio, el orden por base, el progreso por fin",
    bio: [
      "En su madurez, Comte se enamoró de Clotilde de Vaux, que murió poco después. Desde entonces quiso completar la ciencia con el sentimiento y fundó una «religión de la Humanidad», sin dioses, con santos laicos (científicos, artistas y benefactores) y un calendario propio. Su lema fue: el amor por principio, el orden por base y el progreso por fin.",
      "El positivismo tuvo enorme influencia en América Latina, que buscaba orden y modernización después de las guerras de independencia. En México, Gabino Barreda organizó en 1867 la Escuela Nacional Preparatoria con un plan positivista. Durante el gobierno de Porfirio Díaz, un grupo de asesores llamados «los científicos» invocaron el orden y el progreso… para justificar un régimen autoritario.",
      "En Brasil, los positivistas participaron en la proclamación de la República (1889). La bandera brasileña lleva desde entonces la divisa «Ordem e Progresso», inspirada en Comte. Todavía existe en Río de Janeiro un templo de la Religión de la Humanidad."
    ],
    ideas: [
      "Religión de la Humanidad: culto laico a la humanidad y a sus benefactores.",
      "Orden y progreso: modernizar con ciencia, educación y estabilidad.",
      "Educación positivista: planes de estudio centrados en las ciencias.",
      "Crítica: el «orden» sirvió a veces para justificar dictaduras y excluir a pueblos indígenas y campesinos en nombre del «progreso»."
    ],
    frases: [
      { o: "L'amour pour principe et l'ordre pour base ; le progrès pour but.", l: "es", es: "El amor por principio y el orden por base; el progreso por fin.", ref: "Comte, divisa del positivismo (Sistema de política positiva, 1851-1854) (resumen)", nota: "La divisa aparece citada así, incluso en su tumba; no la cotejamos en la obra original. De ella viene el «Ordem e Progresso» de la bandera de Brasil (1889)." },
      { o: "Gabino Barreda, Oración cívica (1867)", l: "es", es: "Que en adelante sea nuestra divisa libertad, orden y progreso.", ref: "Gabino Barreda, Oración cívica, Guanajuato (1867) (resumen)", nota: "Paráfrasis de su llamado final. No la cotejamos aquí con el texto original." }
    ],
    videos: [],
    curiosidad: "El calendario positivista de Comte tenía 13 meses de 28 días, cada uno dedicado a un gran personaje: Moisés, Homero, Aristóteles, Arquímedes, César, San Pablo, Carlomagno, Dante, Gutenberg, Shakespeare, Descartes, Federico II y Bichat. ¡Un mes llevaba el nombre de un médico!",
    reflexion: "«Orden y progreso» suena bien. Pero, ¿orden para quién y progreso para quién? Piensa en un proyecto de «progreso» en Colombia (una carretera, una represa, una mina): ¿quién gana y quién pierde?",
    quiz: [
      { p: "¿Qué divisa lleva la bandera de Brasil por influencia de Comte?", o: ["Ordem e Progresso", "Libertad y Orden", "Dios, Patria y Rey", "Paz y Amor"], r: 0, e: "Desde 1889." },
      { p: "¿Qué fundó Comte en su madurez?", o: ["Una religión de la Humanidad", "Un partido político", "Una universidad", "Una empresa"], r: 0, e: "Con santos laicos y calendario propio." },
      { p: "¿Quién llevó el positivismo a la educación mexicana en 1867?", o: ["Gabino Barreda", "Benito Juárez en persona", "Porfirio Díaz", "José Vasconcelos"], r: 0, e: "La Escuela Nacional Preparatoria." },
      { p: "¿Cómo se llamaba el grupo de asesores positivistas de Porfirio Díaz?", o: ["Los científicos", "Los ilustrados", "Los románticos", "Los liberales"], r: 0, e: "Justificaron un régimen autoritario." },
      { p: "¿Cuál es la crítica principal al «orden y progreso»?", o: ["Sirvió para justificar autoritarismos y exclusiones", "Que era muy lento", "Que no usaba ciencia", "Ninguna"], r: 0, e: "¿Progreso para quién?" }
    ]
  },
  {
    id: "darwin", seccion: "positivismo", quien: "Charles Darwin", nombre: "Darwin: el origen de las especies", orig: "On the Origin of Species", l: "en", emoji: "🐢",
    fechas: "1809 – 1882", lema: "Formas infinitas, las más bellas",
    bio: [
      "Charles Darwin estudió medicina y luego teología, pero lo que de verdad le apasionaba era coleccionar escarabajos. A los 22 años se embarcó como naturalista en el Beagle, un barco que dio la vuelta al mundo entre 1831 y 1836. Recorrió Brasil, Argentina, Chile, Perú y las islas Galápagos, donde observó tortugas y pinzones distintos en cada isla.",
      "Durante veinte años reunió pruebas. En 1858 recibió una carta de Alfred Russel Wallace, que había llegado a la misma idea, y ambos la presentaron juntos. En 1859 publicó El origen de las especies: las especies cambian con el tiempo, y la selección natural explica cómo. En cada generación nacen individuos con pequeñas variaciones; los que tienen rasgos más ventajosos en su ambiente sobreviven y se reproducen más, y así las especies se transforman lentamente.",
      "Fue una revolución científica y filosófica. La vida no era un diseño fijo, sino una historia. Y el ser humano, como mostró en El origen del hombre (1871), forma parte de esa historia natural."
    ],
    ideas: [
      "Evolución: las especies cambian y descienden de antepasados comunes.",
      "Selección natural: sobreviven y se reproducen más los mejor adaptados a su ambiente.",
      "Variación: sin diferencias entre individuos no hay evolución.",
      "Impacto filosófico: el ser humano dentro de la naturaleza; el tiempo y el cambio como claves de la vida."
    ],
    frases: [
      { o: "There is grandeur in this view of life, with its several powers, having been originally breathed into a few forms or into one;", l: "en", es: "Hay grandeza en esta visión de la vida, con sus diversas fuerzas, insufladas originalmente en unas pocas formas o en una sola…", ref: "Darwin, El origen de las especies, última frase (1.ª ed., 1859)", nota: "Cotejado con darwin-online. Desde la 2.ª edición (1860), Darwin añadió «by the Creator» (por el Creador). La frase termina: «…se han desarrollado y se están desarrollando formas infinitas, las más bellas y las más maravillosas».", autor: "Darwin" },
      { o: "The Descent of Man (1871)", l: "es", es: "El ser humano, con todas sus nobles cualidades, lleva todavía en su cuerpo la marca indeleble de su origen humilde.", ref: "Darwin, El origen del hombre, conclusión (1871) (resumen)", nota: "Paráfrasis fiel de la última frase. No la cotejamos aquí con el texto inglés." }
    ],
    videos: [],
    curiosidad: "Darwin pasó por las Galápagos en 1835, pero solo se dio cuenta después, en Londres, de que los pinzones de cada isla eran especies distintas. ¡Por suerte otros tripulantes habían anotado de qué isla venía cada pájaro!",
    reflexion: "Darwin cambió la idea de que todo estaba fijo desde el principio. ¿Qué cosas de tu vida o de tu sociedad creías fijas y resultaron ser fruto de un cambio lento?",
    quiz: [
      { p: "¿En qué barco viajó Darwin?", o: ["El Beagle", "El Titanic", "El Mayflower", "La Santa María"], r: 0, e: "1831-1836." },
      { p: "¿Qué islas fueron famosas en su viaje?", o: ["Las Galápagos", "Las Canarias", "San Andrés", "Hawái"], r: 0, e: "Tortugas y pinzones." },
      { p: "¿Quién llegó a la misma idea al mismo tiempo?", o: ["Alfred Russel Wallace", "Comte", "Mill", "Lamarck"], r: 0, e: "Presentaron juntos en 1858." },
      { p: "¿Qué explica la selección natural?", o: ["Cómo cambian las especies: sobreviven y se reproducen más los mejor adaptados", "Cómo se eligen los presidentes", "El origen del universo", "La herencia de los bienes"], r: 0, e: "El mecanismo de la evolución." },
      { p: "¿Qué palabra añadió Darwin a la última frase desde la 2.ª edición?", o: ["«por el Creador»", "«por el azar»", "«por la ciencia»", "Ninguna"], r: 0, e: "Comparado en darwin-online." }
    ]
  },
  {
    id: "spencer", seccion: "positivismo", quien: "Herbert Spencer", nombre: "Spencer y el mal uso de Darwin", orig: "Survival of the fittest", l: "es", emoji: "⚠️",
    fechas: "1820 – 1903", lema: "Cuidado con las metáforas",
    bio: [
      "Herbert Spencer fue un ingeniero de ferrocarriles convertido en filósofo, uno de los pensadores más leídos del siglo XIX, también en América Latina. Quiso unir todo el saber bajo una sola ley: la evolución, que iría de lo simple a lo complejo en las estrellas, los organismos, las mentes y las sociedades.",
      "En 1864, en sus Principios de biología, inventó la expresión «supervivencia del más apto» como otra forma de decir «selección natural». A Darwin le gustó y la usó desde la 5.ª edición de El origen (1869). Pero la frase tenía un peligro: «el más apto» no significa el más fuerte ni el mejor, sino el mejor adaptado a un ambiente concreto.",
      "Spencer y otros aplicaron estas ideas a la sociedad: los ricos serían los «más aptos» y ayudar a los pobres iría contra la naturaleza. A esto se le llamó darwinismo social, y sirvió para justificar la desigualdad, el colonialismo y el racismo. Hoy sabemos que es un error científico y ético: la cooperación es tan importante en la evolución como la competencia."
    ],
    ideas: [
      "Evolucionismo universal: todo evoluciona de lo simple a lo complejo.",
      "«Supervivencia del más apto»: la expresión es de Spencer, no de Darwin.",
      "Darwinismo social: aplicar mal la biología para justificar injusticias.",
      "Falacia naturalista: que algo ocurra en la naturaleza no significa que sea bueno o justo."
    ],
    frases: [
      { o: "Principles of Biology, § 164 (1864)", l: "es", es: "Esta supervivencia del más apto, que he intentado expresar aquí en términos mecánicos, es lo que el señor Darwin ha llamado selección natural.", ref: "Spencer, Principios de biología, vol. I (1864) (resumen)", nota: "Paráfrasis del pasaje donde nace la expresión. El dato de su origen está confirmado por el Darwin Correspondence Project." },
      { o: "Darwin a Wallace, 5 de julio de 1866", l: "es", es: "La expresión de Spencer, «supervivencia del más apto», es excelente.", ref: "Carta de Darwin a Wallace (1866) (resumen)", nota: "Resumen según el Darwin Correspondence Project, que cita a Darwin llamándola «excellent expression»." }
    ],
    videos: [],
    curiosidad: "Spencer fue tan famoso en vida que sus libros vendieron cientos de miles de copias y se tradujeron al español muy pronto. En Colombia y en toda América Latina, muchos políticos del siglo XIX lo citaban. Hoy casi nadie lo lee… ¡la «supervivencia del más apto» también le pasa a las filosofías!",
    reflexion: "¿Has oído frases como «es la ley de la selva» o «el pez grande se come al chico» para justificar algo injusto? ¿Por qué no basta con que algo pase en la naturaleza para que sea correcto?",
    quiz: [
      { p: "¿Quién inventó la expresión «supervivencia del más apto»?", o: ["Herbert Spencer", "Charles Darwin", "Auguste Comte", "Wallace"], r: 0, e: "En 1864." },
      { p: "¿Qué significa «el más apto» en biología?", o: ["El mejor adaptado a un ambiente concreto", "El más fuerte", "El más rico", "El más inteligente"], r: 0, e: "Depende del ambiente." },
      { p: "¿Qué es el darwinismo social?", o: ["Usar mal la biología para justificar la desigualdad", "Una rama de la biología", "Un partido", "La teoría de Darwin"], r: 0, e: "Error científico y ético." },
      { p: "¿Qué es la falacia naturalista?", o: ["Creer que lo natural es por eso bueno o justo", "Creer en la naturaleza", "Estudiar plantas", "Comer sano"], r: 0, e: "De lo que es no se sigue lo que debe ser." },
      { p: "Además de la competencia, ¿qué es clave en la evolución?", o: ["La cooperación", "El dinero", "La guerra", "La suerte únicamente"], r: 0, e: "Hormigas, abejas, humanos…" }
    ]
  },

  /* ============================ LÍNEA ROJA: UTILITARISMO ============================ */
  {
    id: "bentham", seccion: "utilitarismo", quien: "Jeremy Bentham", nombre: "Bentham: dolor, placer y cálculo", orig: "Principles of Morals and Legislation", l: "en", emoji: "🧮",
    fechas: "1748 – 1832", lema: "¿Pueden sufrir?",
    bio: [
      "Jeremy Bentham fue un niño prodigio en Londres: leía latín a los 5 años y entró a Oxford a los 12. Estudió derecho, pero el sistema legal inglés le pareció un caos de tradiciones absurdas. Dedicó su vida a reformarlo con un solo principio: el principio de utilidad.",
      "En su Introducción a los principios de la moral y la legislación (1789) afirma que la naturaleza ha puesto a la humanidad bajo dos amos: el dolor y el placer. Una acción o una ley es buena si aumenta la felicidad de los afectados y disminuye su sufrimiento: «la mayor felicidad del mayor número». Hasta propuso un «cálculo felicífico» para medir los placeres por su intensidad, duración, certeza, cercanía y extensión.",
      "Bentham fue un reformador radical: defendió la libertad de expresión, la separación de Iglesia y Estado, el voto de las mujeres, la abolición de la esclavitud y de la pena de muerte, y la despenalización de la homosexualidad, algo muy adelantado para su época. Y fue de los primeros en decir que los animales cuentan moralmente porque pueden sufrir."
    ],
    ideas: [
      "Principio de utilidad: bueno es lo que aumenta la felicidad y disminuye el dolor.",
      "Hedonismo: el placer y el dolor son lo único valioso en sí mismo.",
      "Cálculo felicífico: medir y sumar placeres y dolores.",
      "Igualdad: «cada uno cuenta por uno, y nadie por más de uno». Los animales también cuentan."
    ],
    frases: [
      { o: "Nature has placed mankind under the governance of two sovereign masters, pain and pleasure.", l: "en", es: "La naturaleza ha puesto a la humanidad bajo el gobierno de dos amos soberanos: el dolor y el placer.", ref: "Bentham, Introducción a los principios de la moral y la legislación, cap. I (1789)", nota: "Cotejado con la edición en línea de la Universidad de Texas.", autor: "Bentham" },
      { o: "the question is not, Can they reason? nor, Can they talk? but, Can they suffer?", l: "en", es: "…la pregunta no es: ¿pueden razonar?, ni: ¿pueden hablar?, sino: ¿pueden sufrir?", ref: "Bentham, Introducción…, cap. XVII, nota (1789)", nota: "Cotejado con la misma edición. Habla de los animales.", autor: "Bentham" }
    ],
    videos: [],
    curiosidad: "Bentham pidió que, al morir, su cuerpo fuera disecado y exhibido. Su esqueleto, vestido con su ropa y con una cabeza de cera, se conserva en una vitrina en el University College de Londres: lo llamó su «auto-icono». La cabeza real, momificada, se guarda aparte.",
    reflexion: "Si tuvieras que decidir una regla para tu colegio, ¿bastaría con sumar cuántos estudiantes quedan felices? ¿Qué pasa con la minoría que sufre? ¿Y los animales: deberían contar en nuestras decisiones?",
    quiz: [
      { p: "¿Cuáles son los dos amos de la humanidad según Bentham?", o: ["El dolor y el placer", "Dios y el rey", "La razón y la fe", "El dinero y el poder"], r: 0, e: "Cap. I (1789)." },
      { p: "¿Cuál es el lema del utilitarismo?", o: ["La mayor felicidad del mayor número", "Pienso, luego existo", "Orden y progreso", "Conócete a ti mismo"], r: 0, e: "Maximizar el bienestar." },
      { p: "¿Qué es el cálculo felicífico?", o: ["Un método para medir y sumar placeres y dolores", "Una calculadora", "Un juego de azar", "Un impuesto"], r: 0, e: "Intensidad, duración, certeza…" },
      { p: "¿Qué pregunta importa sobre los animales, según Bentham?", o: ["¿Pueden sufrir?", "¿Pueden hablar?", "¿Pueden razonar?", "¿Son útiles?"], r: 0, e: "Nota del cap. XVII." },
      { p: "¿Qué es el «auto-icono» de Bentham?", o: ["Su cuerpo vestido, exhibido en una vitrina de su universidad", "Un logo", "Un libro", "Una estatua de bronce"], r: 0, e: "University College de Londres." }
    ]
  },
  {
    id: "panoptico", seccion: "utilitarismo", quien: "Jeremy Bentham", nombre: "El panóptico: ver sin ser visto", orig: "Panopticon", l: "es", emoji: "👁️",
    fechas: "1787 – 1791", lema: "¿Utilidad o vigilancia?",
    bio: [
      "En 1787, visitando a su hermano Samuel en Rusia, Bentham diseñó un edificio que creía genial: el panóptico. Es una construcción circular con celdas en el borde y una torre en el centro. Desde la torre, un vigilante puede ver todas las celdas, pero los presos no pueden ver si alguien los mira.",
      "Para Bentham era una solución útil y humanitaria: menos guardias, menos castigos físicos, más orden. Como nadie sabe si lo observan, cada preso acaba vigilándose a sí mismo. Lo propuso para cárceles, fábricas, hospitales y escuelas, e intentó durante años que el gobierno británico lo construyera. Nunca lo logró en Inglaterra, aunque se hicieron cárceles inspiradas en la idea en otros países.",
      "En 1975 el filósofo francés Michel Foucault, en Vigilar y castigar, hizo del panóptico un símbolo de la sociedad moderna: una sociedad de vigilancia y disciplina, donde el poder funciona porque nos sentimos observados. Hoy la pregunta vuelve con las cámaras, los datos y las redes sociales… ¡y las fotomultas!"
    ],
    ideas: [
      "Panóptico: ver sin ser visto; vigilancia constante posible.",
      "Autodisciplina: quien se cree observado se controla a sí mismo.",
      "Tensión: la utilidad social puede chocar con la libertad y la privacidad.",
      "Foucault: el panoptismo como modelo del poder moderno."
    ],
    frases: [
      { o: "Panopticon, Preface (1791)", l: "es", es: "La moral reformada, la salud preservada, la industria vigorizada, la instrucción difundida… todo por una simple idea de arquitectura.", ref: "Bentham, Panóptico, prefacio (1791) (resumen)", nota: "Paráfrasis del célebre comienzo del prefacio. No la cotejamos aquí con el texto inglés." },
      { o: "Foucault, Surveiller et punir (1975)", l: "es", es: "La visibilidad es una trampa.", ref: "Michel Foucault, Vigilar y castigar, parte III (1975) (resumen)", nota: "Traducción de una frase célebre. No la cotejamos aquí con el texto francés." }
    ],
    videos: [],
    curiosidad: "Una de las cárceles inspiradas en el panóptico fue el Presidio Modelo de Isla de la Juventud, en Cuba (1926-1931), con edificios circulares y una torre central. Fidel Castro estuvo preso allí después del asalto al cuartel Moncada.",
    reflexion: "Las cámaras de tránsito, las cámaras del colegio, los datos del celular… ¿Te comportas distinto cuando crees que te vigilan? ¿Cuándo la vigilancia es útil y justa, y cuándo viola derechos como la intimidad o el debido proceso?",
    quiz: [
      { p: "¿Qué es el panóptico?", o: ["Un edificio circular con una torre central que permite vigilar sin ser visto", "Un telescopio", "Una cámara de fotos", "Un tipo de pan"], r: 0, e: "Bentham, 1787." },
      { p: "¿Por qué funciona el panóptico, según Bentham?", o: ["Porque nadie sabe si lo observan y acaba vigilándose a sí mismo", "Porque hay muchos guardias", "Porque castiga mucho", "Porque es bonito"], r: 0, e: "La autodisciplina." },
      { p: "¿Qué filósofo hizo del panóptico un símbolo de la sociedad moderna?", o: ["Michel Foucault", "Comte", "Mill", "Dewey"], r: 0, e: "Vigilar y castigar (1975)." },
      { p: "¿Se construyó el panóptico de Bentham en Inglaterra?", o: ["No, aunque hubo cárceles inspiradas en él en otros lugares", "Sí, en Londres", "Sí, en Oxford", "Sí, cien"], r: 0, e: "Su gran frustración." },
      { p: "¿Qué tensión muestra el panóptico?", o: ["Entre utilidad social y libertad o privacidad", "Entre placer y dolor", "Entre arte y ciencia", "Ninguna"], r: 0, e: "Una pregunta actual." }
    ]
  },
  {
    id: "santander", seccion: "utilitarismo", quien: "Santander, Bolívar y Bentham", nombre: "Bentham en la Nueva Granada", orig: "Tratados de legislación civil y penal", l: "es", emoji: "📜",
    fechas: "1820 – 2002", lema: "Un filósofo inglés en las aulas de Bogotá",
    bio: [
      "Bentham escribió a Bolívar y a otros líderes de la independencia, y sus obras, traducidas al francés y luego al español, circularon por toda Hispanoamérica. En la década de 1820, bajo el gobierno de Francisco de Paula Santander, los Tratados de legislación de Bentham se usaron para enseñar derecho en los colegios y universidades de la Gran Colombia.",
      "Para los liberales, Bentham representaba la razón, la reforma de las leyes y un Estado laico. Para los conservadores y la Iglesia, su utilitarismo, que no fundaba la moral en Dios, era un peligro. En 1828, después de la conspiración septembrina contra su vida, Bolívar prohibió enseñar a Bentham en las universidades públicas, porque pensaba que había influido en los jóvenes conspiradores.",
      "Cuando Santander volvió a la presidencia en 1832, Bentham regresó a las aulas. Durante buena parte del siglo XIX, los gobiernos liberales lo promovían y los conservadores lo prohibían: era una pelea sobre si el Estado debía ser laico o confesional. El Colegio Mayor de Nuestra Señora del Rosario, en Bogotá, mantuvo su propia prohibición hasta… ¡el 22 de febrero de 2002!, cuando su rector la levantó oficialmente."
    ],
    ideas: [
      "Circulación de ideas: la filosofía europea llegó a Colombia y se debatió con pasión.",
      "Utilitarismo y derecho: leyes juzgadas por sus consecuencias para la felicidad pública.",
      "Laicidad: el debate sobre si la moral y el Estado deben fundarse en la religión.",
      "Memoria: la «polémica benthamista» fue uno de los grandes debates intelectuales del siglo XIX colombiano."
    ],
    frases: [
      { o: "Bentham, Principles of Morals and Legislation, cap. I", l: "es", es: "Por principio de utilidad se entiende el principio que aprueba o desaprueba cualquier acción según su tendencia a aumentar o disminuir la felicidad de aquellos cuyo interés está en juego.", ref: "Bentham, Introducción…, cap. I, § 2 (1789) (resumen)", nota: "Paráfrasis fiel de la definición que se estudiaba en los Tratados. No la cotejamos aquí palabra por palabra." },
      { o: "UCL, Bentham Project (2002)", l: "es", es: "El 22 de febrero de 2002, el rector de la Universidad del Rosario firmó un decreto que levantó la prohibición de estudiar a Bentham.", ref: "University College London, «Bentham Ban Lifted» (resumen)", nota: "Dato tomado de la página del Bentham Project de UCL." }
    ],
    videos: [],
    curiosidad: "Bentham se carteó con varios líderes de la independencia hispanoamericana, entre ellos Bolívar, Santander y el guatemalteco José del Valle, y soñó con redactar códigos de leyes para las nuevas repúblicas.",
    reflexion: "¿Debe un colegio o una universidad prohibir la lectura de un autor porque sus ideas parecen peligrosas? ¿Qué dirían Bentham, Bolívar y Mill (¡mira la siguiente estación!)?",
    quiz: [
      { p: "¿Bajo qué gobierno se enseñó a Bentham en la Gran Colombia en los años 1820?", o: ["El de Santander", "El de Nariño", "El de Núñez", "El de Rojas Pinilla"], r: 0, e: "Para enseñar derecho." },
      { p: "¿Por qué Bolívar prohibió a Bentham en 1828?", o: ["Pensaba que había influido en los jóvenes de la conspiración contra su vida", "Porque era inglés", "Porque era aburrido", "Porque Bentham lo insultó"], r: 0, e: "Tras la conspiración septembrina." },
      { p: "¿Qué estaba en juego en la «polémica benthamista»?", o: ["Si el Estado y la moral debían ser laicos o confesionales", "El precio del café", "El color de la bandera", "Nada importante"], r: 0, e: "Liberales contra conservadores." },
      { p: "¿Qué universidad bogotana levantó su prohibición en 2002?", o: ["El Colegio Mayor de Nuestra Señora del Rosario", "La Nacional", "Los Andes", "La Javeriana"], r: 0, e: "22 de febrero de 2002." },
      { p: "¿Cuándo volvió Bentham a las aulas tras la prohibición de Bolívar?", o: ["En 1832, con Santander presidente", "Nunca", "En 1991", "En 1886"], r: 0, e: "Fuente: Bentham Project, UCL." }
    ]
  },
  {
    id: "mill", seccion: "utilitarismo", quien: "John Stuart Mill", nombre: "Mill: mejor Sócrates insatisfecho", orig: "Utilitarianism", l: "en", emoji: "🎓",
    fechas: "1806 – 1873", lema: "No todos los placeres valen igual",
    bio: [
      "John Stuart Mill recibió de su padre, James Mill, amigo de Bentham, una educación extrema: griego a los 3 años, latín a los 8, lógica y economía antes de los 13. A los 20 años sufrió una profunda crisis depresiva: se preguntó si, aunque se cumplieran todas las reformas por las que luchaba, sería feliz. La respuesta fue no. Lo rescataron la poesía, sobre todo la de Wordsworth, y el cultivo de los sentimientos.",
      "Por eso reformó el utilitarismo de Bentham. En El utilitarismo (1861-1863) mantiene que las acciones son correctas en la medida en que tienden a promover la felicidad. Pero añade algo decisivo: hay placeres superiores (los del intelecto, el arte, la amistad, la moral) y placeres inferiores (los meramente corporales). No basta contar cantidad: importa la calidad.",
      "¿Quién decide qué placer es superior? Quien ha conocido ambos. Y según Mill, casi nadie que conoce los dos cambiaría los superiores por los inferiores, aunque los inferiores sean más fáciles de satisfacer."
    ],
    ideas: [
      "Utilitarismo cualitativo: los placeres se distinguen por su calidad, no solo por su cantidad.",
      "Placeres superiores e inferiores: el criterio es la preferencia de quien conoce ambos.",
      "Felicidad general: no la mía, sino la de todos los afectados, con imparcialidad.",
      "La educación de los sentimientos: la crisis de Mill muestra que la razón sola no basta para vivir."
    ],
    frases: [
      { o: "actions are right in proportion as they tend to promote happiness, wrong as they tend to produce the reverse of happiness.", l: "en", es: "…las acciones son correctas en la medida en que tienden a promover la felicidad, e incorrectas en la medida en que tienden a producir lo contrario de la felicidad.", ref: "Mill, El utilitarismo, cap. II (1863)", nota: "Cotejado con marxists.org (la primera parte; el final sigue el texto conocido).", autor: "Mill" },
      { o: "It is better to be a human being dissatisfied than a pig satisfied; better to be Socrates dissatisfied than a fool satisfied.", l: "en", es: "Es mejor ser un ser humano insatisfecho que un cerdo satisfecho; mejor ser Sócrates insatisfecho que un necio satisfecho.", ref: "Mill, El utilitarismo, cap. II (1863)", nota: "Cotejado con marxists.org.", autor: "Mill" }
    ],
    videos: [],
    curiosidad: "Mill trabajó 35 años en la Compañía Británica de las Indias Orientales, que gobernaba la India. Es una contradicción que hoy se estudia: el gran defensor de la libertad justificó el gobierno colonial sobre pueblos que consideraba «no preparados» para ella.",
    reflexion: "¿Preferirías ser Sócrates insatisfecho o un necio feliz? ¿Hay placeres que valen más que otros (leer, crear, ayudar) aunque cuesten más? ¿Quién debe decidirlo?",
    quiz: [
      { p: "¿Qué rescató a Mill de su crisis a los 20 años?", o: ["La poesía y el cultivo de los sentimientos", "El dinero", "La política", "Los viajes"], r: 0, e: "Wordsworth." },
      { p: "¿Qué añadió Mill al utilitarismo de Bentham?", o: ["La distinción entre placeres superiores e inferiores", "El cálculo felicífico", "El panóptico", "Nada"], r: 0, e: "La calidad de los placeres." },
      { p: "¿Qué es mejor, según Mill?", o: ["Sócrates insatisfecho que un necio satisfecho", "Un cerdo satisfecho", "Un necio feliz", "Da igual"], r: 0, e: "Cap. II." },
      { p: "¿Quién decide qué placer es superior?", o: ["Quien ha conocido ambos", "El gobierno", "La mayoría", "Nadie"], r: 0, e: "El juez competente." },
      { p: "¿Qué contradicción se le critica a Mill?", o: ["Defendió la libertad pero justificó el gobierno colonial en la India", "Que era muy pobre", "Que no escribía", "Ninguna"], r: 0, e: "Trabajó para la Compañía de las Indias Orientales." }
    ]
  },
  {
    id: "libertad", seccion: "utilitarismo", quien: "John Stuart Mill", nombre: "Sobre la libertad: el principio del daño", orig: "On Liberty", l: "en", emoji: "🗽",
    fechas: "1859", lema: "Sobre sí mismo, el individuo es soberano",
    bio: [
      "En Sobre la libertad (1859), Mill pregunta: ¿cuándo puede la sociedad (el gobierno, la ley, la opinión pública) limitar la libertad de una persona? Su respuesta es el principio del daño: solo para evitar un daño a otros. Si algo solo me afecta a mí, aunque sea imprudente, nadie puede obligarme.",
      "Mill temía no solo a los tiranos, sino también a la «tiranía de la mayoría»: la presión social que aplasta a quien piensa o vive distinto. Por eso defendió la libertad de pensamiento y de expresión casi sin límites. Aunque una opinión sea falsa, discutirla nos ayuda a entender mejor la verdad; y si la silenciamos, quizá estemos silenciando una verdad.",
      "También defendió la individualidad: cada persona debe poder hacer «experimentos de vida» y desarrollar su propio carácter. La libertad, para Mill, es útil a largo plazo: una sociedad de personas libres progresa más. Este libro inspiró muchas constituciones liberales, incluido el «libre desarrollo de la personalidad» del artículo 16 de la Constitución colombiana de 1991."
    ],
    ideas: [
      "Principio del daño: la libertad solo se limita para evitar daños a otros.",
      "Tiranía de la mayoría: la presión social también puede oprimir.",
      "Libertad de expresión: incluso las opiniones falsas ayudan a buscar la verdad.",
      "Individualidad y experimentos de vida; en Colombia, el libre desarrollo de la personalidad (art. 16)."
    ],
    frases: [
      { o: "the only purpose for which power can be rightfully exercised over any member of a civilized community, against his will, is to prevent harm to others.", l: "en", es: "…el único propósito por el cual se puede ejercer legítimamente el poder sobre cualquier miembro de una comunidad civilizada, contra su voluntad, es evitar un daño a otros.", ref: "Mill, Sobre la libertad, cap. I (1859)", nota: "Cotejado con la edición de la Universidad de Kentucky (la primera parte; el final, «is to prevent harm to others», según el texto conocido).", autor: "Mill" },
      { o: "Over himself, over his own body and mind, the individual is sovereign.", l: "en", es: "Sobre sí mismo, sobre su propio cuerpo y su propia mente, el individuo es soberano.", ref: "Mill, Sobre la libertad, cap. I (1859)", nota: "Cotejado con la misma edición.", autor: "Mill" }
    ],
    videos: [],
    curiosidad: "Mill dedicó Sobre la libertad a Harriet Taylor, que había muerto el año anterior. Escribió que el libro era tanto de ella como suyo. La conocerás en la próxima estación.",
    reflexion: "¿Debería el Estado prohibir algo que solo te hace daño a ti (por ejemplo, no usar casco en bicicleta)? ¿Y algo que puede dañar a otros (conducir a exceso de velocidad)? Aplica el principio del daño.",
    quiz: [
      { p: "¿Cuándo puede limitarse la libertad de alguien según Mill?", o: ["Solo para evitar un daño a otros", "Siempre que la mayoría quiera", "Nunca", "Cuando el rey lo diga"], r: 0, e: "El principio del daño." },
      { p: "¿Qué es la «tiranía de la mayoría»?", o: ["La presión social que aplasta a quien piensa distinto", "Un gobierno de muchos reyes", "Una ley electoral", "Un juego"], r: 0, e: "No solo los tiranos oprimen." },
      { p: "¿Por qué defender incluso opiniones falsas?", o: ["Discutirlas ayuda a entender mejor la verdad", "Porque son divertidas", "Porque son útiles para mentir", "No hay que defenderlas"], r: 0, e: "Y quizá no sean falsas." },
      { p: "¿Qué artículo de la Constitución de 1991 recoge el libre desarrollo de la personalidad?", o: ["El 16", "El 1", "El 22", "El 79"], r: 0, e: "Inspiración liberal." },
      { p: "¿Sobre qué es soberano el individuo?", o: ["Sobre sí mismo, su cuerpo y su mente", "Sobre los demás", "Sobre el Estado", "Sobre nada"], r: 0, e: "Cap. I." }
    ]
  },
  {
    id: "taylor", seccion: "utilitarismo", quien: "Harriet Taylor y John Stuart Mill", nombre: "Harriet Taylor: la sujeción de las mujeres", orig: "The Subjection of Women", l: "en", emoji: "♀️",
    fechas: "1807 – 1858 · 1869", lema: "Una persona, no un hombre",
    bio: [
      "Harriet Taylor fue una pensadora brillante. Conoció a Mill en 1830, cuando ella estaba casada; durante veinte años fueron amigos íntimos y colaboradores, y se casaron en 1851, tras la muerte del marido de ella. Ese mismo año publicó La emancipación de las mujeres, donde exigía igualdad en la educación, el trabajo, la ley y el voto.",
      "Mill afirmó en su Autobiografía que muchas de sus mejores ideas eran obra común con Harriet. Ella murió en Aviñón (Francia) en 1858. Mill compró una casa frente al cementerio para estar cerca de su tumba. En 1869 publicó La sujeción de las mujeres, escrito con ideas compartidas con Harriet y con la hija de ella, Helen Taylor.",
      "El libro sostiene que la subordinación legal de un sexo al otro es injusta en sí misma y un obstáculo para el progreso humano. Siendo diputado, Mill propuso en 1867 cambiar la palabra «hombre» por «persona» en la ley electoral, para que votaran las mujeres. Perdió la votación, pero fue la primera vez que el tema llegó al Parlamento británico."
    ],
    ideas: [
      "Igualdad de los sexos en educación, trabajo, matrimonio y política.",
      "Crítica a la «naturaleza femenina»: lo que se llama natural es fruto de la educación y la costumbre.",
      "Utilidad de la igualdad: la sociedad pierde la mitad de sus talentos si excluye a las mujeres.",
      "Autoría compartida: reconocer el trabajo de las mujeres en la historia de la filosofía."
    ],
    frases: [
      { o: "the legal subordination of one sex to the other – is wrong itself", l: "en", es: "…la subordinación legal de un sexo al otro es injusta en sí misma…", ref: "Mill, La sujeción de las mujeres, cap. I (1869)", nota: "Cotejado con marxists.org. La frase sigue: «…y ahora uno de los principales obstáculos para el progreso humano».", autor: "Mill" },
      { o: "Enfranchisement of Women (1851)", l: "es", es: "Negamos el derecho de cualquier parte de la especie a decidir por otra cuál es y cuál no es su «esfera propia».", ref: "Harriet Taylor Mill, La emancipación de las mujeres (1851) (resumen)", nota: "Paráfrasis fiel. No la cotejamos aquí con el texto inglés." }
    ],
    videos: [],
    curiosidad: "En Colombia, las mujeres votaron por primera vez en una elección nacional en el plebiscito del 1 de diciembre de 1957, casi noventa años después de que Mill lo propusiera en el Parlamento británico.",
    reflexion: "Mill dice que lo que llamamos «naturaleza» de hombres y mujeres es en gran parte fruto de la educación. ¿Qué cosas te dijeron que eran «de niñas» o «de niños»? ¿Siguen teniendo sentido?",
    quiz: [
      { p: "¿Qué publicó Harriet Taylor en 1851?", o: ["La emancipación de las mujeres", "El capital", "El origen de las especies", "Sobre la libertad"], r: 0, e: "Igualdad en todo." },
      { p: "¿Qué dijo Mill sobre sus ideas y Harriet?", o: ["Que muchas eran obra común con ella", "Que ella no sabía nada", "Que eran solo suyas", "Nada"], r: 0, e: "Autobiografía." },
      { p: "¿Qué propuso Mill en el Parlamento en 1867?", o: ["Cambiar «hombre» por «persona» para que votaran las mujeres", "Prohibir el voto", "Cerrar las escuelas", "Subir los impuestos"], r: 0, e: "Perdió la votación." },
      { p: "Según La sujeción de las mujeres, la subordinación legal de un sexo al otro es…", o: ["Injusta en sí misma y un obstáculo al progreso", "Natural", "Útil", "Inevitable"], r: 0, e: "Cap. I (1869)." },
      { p: "¿Cuándo votaron por primera vez las mujeres en Colombia en una elección nacional?", o: ["En el plebiscito de 1957", "En 1810", "En 1991", "En 1886"], r: 0, e: "1 de diciembre de 1957." }
    ]
  },

  /* ============================ LÍNEA AZUL: PRAGMATISMO ============================ */
  {
    id: "peirce", seccion: "pragmatismo", quien: "Charles S. Peirce", nombre: "Peirce: aclarar las ideas por sus efectos", orig: "How to Make Our Ideas Clear", l: "en", emoji: "🧪",
    fechas: "1839 – 1914", lema: "¿Qué diferencia práctica hace?",
    bio: [
      "Charles Sanders Peirce fue químico, matemático, lógico y científico del servicio geodésico de Estados Unidos. Hacia 1872, en Cambridge (Massachusetts), se reunía con amigos como William James en un grupo al que llamaron, medio en broma, el «Club Metafísico». De esas charlas nació el pragmatismo.",
      "En La fijación de la creencia (1877) explica que la duda es un estado incómodo que nos empuja a investigar, y que el mejor método para salir de ella es el científico, porque se corrige con la experiencia. En Cómo aclarar nuestras ideas (1878) propone su famosa máxima: para saber qué significa una idea, piensa qué efectos prácticos concebibles tendría. Nuestra idea de esos efectos es toda nuestra idea del objeto.",
      "Peirce fue también un pionero de la semiótica, la ciencia de los signos. Pero tuvo una vida difícil: perdió su puesto en la universidad, vivió en la pobreza y muchos de sus escritos se publicaron después de su muerte. Hoy se le considera uno de los filósofos más originales de América."
    ],
    ideas: [
      "Máxima pragmática: el significado de una idea está en sus efectos prácticos concebibles.",
      "Duda y creencia: la duda impulsa la investigación; la creencia es un hábito de acción.",
      "Falibilismo: todo conocimiento puede corregirse; la ciencia avanza en comunidad.",
      "Semiótica: teoría de los signos (íconos, índices y símbolos)."
    ],
    frases: [
      { o: "Consider what effects, that might conceivably have practical bearings, we conceive the object of our conception to have.", l: "en", es: "Considera qué efectos, que puedan tener concebiblemente consecuencias prácticas, concebimos que tiene el objeto de nuestra concepción.", ref: "Peirce, Cómo aclarar nuestras ideas, § II (1878)", nota: "Cotejado con la edición de la Universidad de Stanford.", autor: "Peirce" },
      { o: "Then, our conception of these effects is the whole of our conception of the object.", l: "en", es: "Entonces, nuestra concepción de esos efectos es toda nuestra concepción del objeto.", ref: "Peirce, Cómo aclarar nuestras ideas, § II (1878)", nota: "Cotejado con la misma edición.", autor: "Peirce" }
    ],
    videos: [],
    curiosidad: "Peirce estaba tan molesto con el uso que otros daban a la palabra «pragmatismo» que en 1905 rebautizó su propia teoría como «pragmaticismo», un nombre, decía, «lo bastante feo como para que nadie lo robe».",
    reflexion: "Aplica la máxima de Peirce: ¿qué significa que algo sea «duro»? (Que no lo raya casi nada.) ¿Qué significa que una persona sea «responsable»? Define una palabra por sus efectos prácticos.",
    quiz: [
      { p: "¿Cómo se llamaba el grupo donde nació el pragmatismo?", o: ["El Club Metafísico", "El Círculo de Viena", "La Academia", "El Liceo"], r: 0, e: "Cambridge, hacia 1872." },
      { p: "¿Qué dice la máxima pragmática?", o: ["El significado de una idea está en sus efectos prácticos concebibles", "Todo es relativo", "Lo útil es verdadero siempre", "Dios existe"], r: 0, e: "1878." },
      { p: "¿Qué es la duda para Peirce?", o: ["Un estado incómodo que impulsa a investigar", "Un pecado", "Un error", "Algo inútil"], r: 0, e: "La fijación de la creencia (1877)." },
      { p: "¿De qué ciencia fue pionero Peirce?", o: ["La semiótica", "La genética", "La astronomía", "La economía"], r: 0, e: "La ciencia de los signos." },
      { p: "¿Qué nombre «feo» inventó para su teoría?", o: ["Pragmaticismo", "Pragmatonia", "Utilismo", "Practicología"], r: 0, e: "Para que nadie se lo robara." }
    ]
  },
  {
    id: "james", seccion: "pragmatismo", quien: "William James", nombre: "James: la verdad que funciona", orig: "Pragmatism", l: "en", emoji: "🧠",
    fechas: "1842 – 1910", lema: "La verdad le sucede a una idea",
    bio: [
      "William James estudió pintura y medicina, sufrió una larga crisis depresiva de joven y se convirtió en profesor en Harvard, donde fundó uno de los primeros laboratorios de psicología de Estados Unidos. Sus Principios de psicología (1890) describieron la mente como un «flujo» o «corriente de conciencia», una idea que inspiró también a novelistas.",
      "James hizo famoso el pragmatismo con sus conferencias de 1906-1907. Lo presentó como un método para resolver disputas metafísicas: si dos teorías no producen ninguna diferencia práctica, la discusión es vacía. Y fue más allá de Peirce: llamó verdadera a la idea que nos guía bien en la experiencia, la que «funciona». La verdad no es una copia estática: le sucede a una idea cuando los hechos la verifican.",
      "En La voluntad de creer (1896) defendió que, en ciertas decisiones vitales que la evidencia no puede resolver (como la fe religiosa), tenemos derecho a creer. Y en Las variedades de la experiencia religiosa (1902) estudió la religión por sus efectos en la vida de las personas."
    ],
    ideas: [
      "Método pragmático: preguntar qué diferencia práctica hace una teoría.",
      "Verdad como verificación: la idea verdadera es la que nos guía con éxito en la experiencia.",
      "Corriente de conciencia: la mente como flujo continuo.",
      "Pluralismo: el universo no es un bloque cerrado; está abierto y en construcción."
    ],
    frases: [
      { o: "The pragmatic method is primarily a method of settling metaphysical disputes that otherwise might be interminable.", l: "en", es: "El método pragmático es ante todo un método para zanjar disputas metafísicas que de otro modo podrían ser interminables.", ref: "James, Pragmatismo, lección II (1907)", nota: "Cotejado con Project Gutenberg (vía WebFetch).", autor: "James" },
      { o: "The true, to put it very briefly, is only the expedient in the way of our thinking,", l: "en", es: "Lo verdadero, por decirlo muy brevemente, no es más que lo conveniente en el modo de pensar…", ref: "James, Pragmatismo, lección VI (1907)", nota: "Cotejado con Standard Ebooks. En la misma lección: «Truth happens to an idea» (la verdad le sucede a una idea).", autor: "James" }
    ],
    videos: [],
    curiosidad: "William James era hermano del novelista Henry James. Se decía en broma que William escribía psicología como si fuera una novela, y Henry escribía novelas como si fueran psicología.",
    reflexion: "Piensa en una discusión que tuviste en la que, al final, no cambiaba nada en la práctica. ¿Era una discusión vacía? ¿Y crees que «verdadero» es lo mismo que «útil»? Busca un contraejemplo.",
    quiz: [
      { p: "¿Cómo describió James la mente?", o: ["Como una corriente de conciencia", "Como una piedra", "Como un reloj", "Como un espejo"], r: 0, e: "Principios de psicología (1890)." },
      { p: "¿Para qué sirve el método pragmático según James?", o: ["Para zanjar disputas metafísicas", "Para ganar dinero", "Para hacer magia", "Para nada"], r: 0, e: "Lección II." },
      { p: "¿Qué es la verdad para James?", o: ["Lo que nos guía con éxito en la experiencia; le sucede a una idea", "Una copia exacta y quieta", "Lo que dice la mayoría", "Lo que dice la Biblia"], r: 0, e: "Lección VI." },
      { p: "¿Qué defendió en La voluntad de creer?", o: ["El derecho a creer en decisiones vitales que la evidencia no resuelve", "Que nunca hay que creer", "Que la fe es mala", "Que la ciencia lo resuelve todo"], r: 0, e: "1896." },
      { p: "¿Quién era su hermano?", o: ["El novelista Henry James", "Charles Peirce", "John Dewey", "Mark Twain"], r: 0, e: "Psicología y novela." }
    ]
  },
  {
    id: "dewey", seccion: "pragmatismo", quien: "John Dewey", nombre: "Dewey: aprender haciendo", orig: "My Pedagogic Creed", l: "en", emoji: "🏫",
    fechas: "1859 – 1952", lema: "La educación es vida",
    bio: [
      "John Dewey nació en Burlington (Vermont) y fue profesor en Chicago y en la Universidad de Columbia, en Nueva York. Es probablemente el filósofo más influyente en la historia de la educación moderna. En 1896 fundó en Chicago una escuela experimental, la Escuela Laboratorio, para poner a prueba sus ideas.",
      "Para Dewey, pensar es una herramienta para resolver problemas (por eso llamó a su filosofía «instrumentalismo»). Los niños no son recipientes vacíos: aprenden investigando, experimentando, trabajando juntos en proyectos reales. La escuela no debe ser solo una preparación para la vida futura: debe ser una comunidad donde ya se vive.",
      "En Democracia y educación (1916) une las dos cosas: la democracia no es solo votar, es una forma de vida basada en la comunicación, la cooperación y la experiencia compartida. Y la escuela es el lugar donde se aprende. Sus ideas inspiraron la «escuela activa» o «escuela nueva» en todo el mundo, también en América Latina."
    ],
    ideas: [
      "Instrumentalismo: las ideas son herramientas para resolver problemas.",
      "Aprender haciendo: experiencia, investigación y proyectos.",
      "La escuela como comunidad democrática, no como fábrica de memorización.",
      "Democracia como forma de vida, no solo como sistema electoral."
    ],
    frases: [
      { o: "I believe that education, therefore, is a process of living and not a preparation for future living.", l: "en", es: "Creo que la educación, por tanto, es un proceso de vida y no una preparación para la vida futura.", ref: "Dewey, Mi credo pedagógico, artículo II (1897)", nota: "Cotejado con la edición de la Universidad de Lisboa.", autor: "Dewey" },
      { o: "I believe that education is the fundamental method of social progress and reform.", l: "en", es: "Creo que la educación es el método fundamental del progreso y la reforma social.", ref: "Dewey, Mi credo pedagógico, artículo V (1897)", nota: "Cotejado con la misma edición.", autor: "Dewey" }
    ],
    videos: [],
    curiosidad: "Dewey viajó a China y Japón (1919-1921), a Turquía, a la Unión Soviética y a México (1926), donde conoció las escuelas rurales de la Revolución. En 1937, con 78 años, presidió en México una comisión que investigó las acusaciones de Stalin contra Trotsky.",
    reflexion: "Recuerda algo que aprendiste haciendo (cocinar, montar bicicleta, un proyecto escolar). ¿Lo aprendiste mejor que lo que memorizaste? ¿Cómo sería una clase de filosofía «a lo Dewey»? (Pista: quizá como esta app.)",
    quiz: [
      { p: "¿Qué fundó Dewey en Chicago en 1896?", o: ["Una escuela experimental, la Escuela Laboratorio", "Una fábrica", "Un partido", "Un museo"], r: 0, e: "Para poner a prueba sus ideas." },
      { p: "¿Qué es la educación según Mi credo pedagógico?", o: ["Un proceso de vida, no una preparación para la vida futura", "Memorizar datos", "Obedecer", "Prepararse para el trabajo"], r: 0, e: "Artículo II." },
      { p: "¿Cómo llamó Dewey a su filosofía?", o: ["Instrumentalismo", "Positivismo", "Idealismo", "Existencialismo"], r: 0, e: "Las ideas como herramientas." },
      { p: "¿Qué es la democracia para Dewey?", o: ["Una forma de vida basada en la comunicación y la cooperación", "Solo votar", "Mandar la mayoría", "Un tipo de gobierno antiguo"], r: 0, e: "Democracia y educación (1916)." },
      { p: "¿Qué movimiento pedagógico inspiró?", o: ["La escuela activa o escuela nueva", "La escuela militar", "La memorización", "La educación a distancia"], r: 0, e: "También en América Latina." }
    ]
  },
  {
    id: "addams", seccion: "pragmatismo", quien: "Jane Addams", nombre: "Jane Addams: la filosofía en el barrio", orig: "Hull-House", l: "en", emoji: "🏘️",
    fechas: "1860 – 1935", lema: "El bien es de todos o no es seguro",
    bio: [
      "Jane Addams fue una filósofa y reformadora social de Estados Unidos. En 1889, con Ellen Gates Starr, fundó Hull-House en un barrio pobre de inmigrantes de Chicago: una «casa de asentamiento» (settlement) donde personas con estudios vivían junto a los vecinos y organizaban guarderías, clases nocturnas, bibliotecas, clubes, arte y servicios de salud.",
      "Para Addams, la filosofía no se hace solo en la universidad: se pone a prueba en la vida de la comunidad. Era amiga de Dewey, que daba charlas en Hull-House, y ambos se influyeron mutuamente. Su pragmatismo era social: las ideas sobre la justicia y la democracia se verifican en la experiencia compartida con los más vulnerables.",
      "Luchó por leyes contra el trabajo infantil, por el voto femenino y por la paz, incluso cuando ser pacifista durante la Primera Guerra Mundial la volvió impopular. En 1931 fue la primera mujer estadounidense en recibir el Premio Nobel de la Paz."
    ],
    ideas: [
      "Ética social: el bien individual depende del bien común.",
      "Democracia como experiencia compartida entre clases y culturas.",
      "Filosofía en acción: los asentamientos sociales como laboratorios de ideas.",
      "Pacifismo y derechos de las mujeres y los niños trabajadores."
    ],
    frases: [
      { o: "the good we secure for ourselves is precarious and uncertain, is floating in mid-air, until it is secured for all of us", l: "en", es: "…el bien que aseguramos para nosotros mismos es precario e incierto, está flotando en el aire, hasta que se asegura para todos nosotros…", ref: "Addams, La necesidad subjetiva de los asentamientos sociales (1892)", nota: "Cotejado con American Yawp.", autor: "Addams" },
      { o: "Democracy and Social Ethics (1902)", l: "es", es: "La cura para los males de la democracia es más democracia.", ref: "Addams, Democracia y ética social (1902) (resumen)", nota: "Frase muy atribuida a Addams; no la cotejamos y su formulación exacta es dudosa. Expresa bien su idea." }
    ],
    videos: [],
    curiosidad: "Hull-House llegó a tener más de diez edificios, con un gimnasio, un teatro, una escuela de música y la primera cancha de juegos pública de Chicago. Por allí pasaron miles de inmigrantes italianos, griegos, judíos, mexicanos y muchos más.",
    reflexion: "Addams dice que el bien que logramos solo para nosotros está «flotando en el aire» hasta que es de todos. ¿Qué podría hacer tu curso, como Hull-House, por tu barrio o tu vereda?",
    quiz: [
      { p: "¿Qué fundó Jane Addams en Chicago en 1889?", o: ["Hull-House, una casa de asentamiento social", "Una universidad", "Una fábrica", "Un banco"], r: 0, e: "Con Ellen Gates Starr." },
      { p: "¿Con qué filósofo pragmatista tuvo gran amistad?", o: ["John Dewey", "Comte", "Bentham", "Nietzsche"], r: 0, e: "Se influyeron mutuamente." },
      { p: "Según Addams, el bien que aseguramos para nosotros es precario hasta que…", o: ["…se asegura para todos", "…lo guardamos en un banco", "…lo olvidamos", "…lo vendemos"], r: 0, e: "1892." },
      { p: "¿Qué premio recibió en 1931?", o: ["El Nobel de la Paz", "El Nobel de Literatura", "El Óscar", "El Pulitzer"], r: 0, e: "Primera mujer estadounidense." },
      { p: "¿Por qué fue impopular durante la Primera Guerra Mundial?", o: ["Por su pacifismo", "Por apoyar la guerra", "Por ser rica", "No fue impopular"], r: 0, e: "Defendió la paz." }
    ]
  }
];

const CRONO = [
  { t: "Bentham publica la Introducción a los principios de la moral", a: 1789 }, { t: "Bolívar prohíbe enseñar a Bentham en las universidades", a: 1828 },
  { t: "Comte publica el primer tomo del Curso de filosofía positiva", a: 1830 }, { t: "Darwin parte en el Beagle", a: 1831 },
  { t: "Harriet Taylor publica La emancipación de las mujeres", a: 1851 }, { t: "Darwin publica El origen de las especies", a: 1859 },
  { t: "Mill publica Sobre la libertad", a: 1859 }, { t: "Spencer acuña «supervivencia del más apto»", a: 1864 },
  { t: "Barreda funda la Escuela Nacional Preparatoria en México", a: 1867 }, { t: "Mill publica La sujeción de las mujeres", a: 1869 },
  { t: "Peirce publica Cómo aclarar nuestras ideas", a: 1878 }, { t: "Brasil adopta «Ordem e Progresso» en su bandera", a: 1889 },
  { t: "Jane Addams funda Hull-House", a: 1889 }, { t: "Dewey publica Mi credo pedagógico", a: 1897 },
  { t: "James publica Pragmatismo", a: 1907 }, { t: "Dewey publica Democracia y educación", a: 1916 }
];

/* ---------------- Mapa esquemático (estilo plano de metro, no a escala) ---------------- */
const LUGARES = [
  { n: "Montpellier", x: 80, y: 50, d: "Ciudad natal de Auguste Comte (1798).", p: "comte" },
  { n: "París", x: 84, y: 34, d: "Comte enseñó aquí su filosofía positiva y fundó la religión de la Humanidad.", p: "comte" },
  { n: "Londres", x: 76, y: 16, d: "Ciudad de Bentham y de Mill. El «auto-icono» de Bentham está en el University College.", p: "bentham" },
  { n: "Down House", x: 90, y: 22, d: "Casa de campo de Darwin en Kent, donde escribió El origen de las especies.", p: "darwin" },
  { n: "Aviñón", x: 92, y: 46, d: "Harriet Taylor murió aquí en 1858; Mill vivió cerca de su tumba y murió aquí en 1873.", p: "taylor" },
  { n: "Cambridge (EE. UU.)", x: 30, y: 26, d: "Harvard: aquí se reunía el Club Metafísico de Peirce y James.", p: "peirce" },
  { n: "Chicago", x: 14, y: 22, dy: -2.6, d: "Dewey fundó aquí su Escuela Laboratorio (1896) y Jane Addams, Hull-House (1889).", p: "addams" },
  { n: "Ciudad de México", x: 12, y: 40, dy: -2.6, d: "Gabino Barreda fundó aquí la Escuela Nacional Preparatoria con un plan positivista (1867).", p: "progreso" },
  { n: "Bogotá", x: 24, y: 58, d: "Los Tratados de Bentham se enseñaron aquí en la década de 1820; la Universidad del Rosario levantó su prohibición en 2002.", p: "santander" },
  { n: "Islas Galápagos", x: 6, y: 66, d: "Darwin pasó por aquí en 1835 durante el viaje del Beagle.", p: "darwin" },
  { n: "Río de Janeiro", x: 40, y: 84, lado: "izq", d: "Capital de Brasil en 1889, cuando la República adoptó «Ordem e Progresso». Aquí sigue el Templo de la Humanidad.", p: "progreso" }
];

const NIVELES = [
  { xp: 0, nombre: "Pasajero" },
  { xp: 80, nombre: "Viajero frecuente" },
  { xp: 200, nombre: "Revisor" },
  { xp: 380, nombre: "Maquinista" },
  { xp: 600, nombre: "Jefe de estación" },
  { xp: 880, nombre: "Ingeniero de rutas" },
  { xp: 1200, nombre: "Director de la red" },
  { xp: 1600, nombre: "Gran calculador" },
  { xp: 2100, nombre: "Máxima utilidad" }
];

const INSIGNIAS = [
  { id: "primer_paso", emoji: "🔭", nombre: "Primera parada", desc: "Completa la estación de Comte." },
  { id: "positivismo", emoji: "🟡", nombre: "Línea amarilla", desc: "Completa las 4 estaciones del positivismo.", seccion: "positivismo" },
  { id: "utilitarismo", emoji: "🔴", nombre: "Línea roja", desc: "Completa las 6 estaciones del utilitarismo.", seccion: "utilitarismo" },
  { id: "pragmatismo", emoji: "🔵", nombre: "Línea azul", desc: "Completa las 4 estaciones del pragmatismo.", seccion: "pragmatismo" },
  { id: "tranvia", emoji: "🚋", nombre: "Guardagujas", desc: "Termina «El dilema del tranvía»." },
  { id: "estados", emoji: "🔭", nombre: "Tres estados", desc: "Logra 80 % o más en «¿Teológico, metafísico o positivo?»." },
  { id: "calculo", emoji: "🧮", nombre: "Calculador felicífico", desc: "Logra 80 % o más en «La calculadora de la felicidad»." },
  { id: "dano", emoji: "🗽", nombre: "Principio del daño", desc: "Logra 80 % o más en «¿Se puede prohibir?»." },
  { id: "pragmatico", emoji: "🧪", nombre: "Máxima pragmática", desc: "Logra 80 % o más en «¿Qué diferencia hace?»." },
  { id: "evolucion", emoji: "🐢", nombre: "Bien adaptado", desc: "Logra 80 % o más en «Darwin, ¿mito o realidad?»." },
  { id: "recorrido", emoji: "🛤️", nombre: "Recorrido completo", desc: "Ordena sin errores «El viaje de las ideas»." },
  { id: "pensador", emoji: "🖋️", nombre: "Bitácora de viaje", desc: "Escribe 3 reflexiones." },
  { id: "quien", emoji: "🗣️", nombre: "Oído atento", desc: "Acierta 8 de 10 en «¿Quién lo dijo?»." },
  { id: "cronos", emoji: "📅", nombre: "Horario de trenes", desc: "Ordena una línea del tiempo sin errores." },
  { id: "lexico", emoji: "📖", nombre: "Guía de la red", desc: "Aprende todas las palabras del glosario." },
  { id: "todos", emoji: "🚉", nombre: "Toda la red", desc: "Completa las 14 estaciones." },
  { id: "examen", emoji: "🏅", nombre: "Máxima utilidad", desc: "Logra 80 % o más en el examen final." }
];

const FUENTES = [
  { t: "Comte, Cours de philosophie positive, 1.ª lección (hurlus.fr).", u: "https://hurlus.fr/comte1830_cours-philosophie-positive/comte1830_cours-philosophie-positive.pdf" },
  { t: "Bentham, Introduction to the Principles of Morals and Legislation, cap. I (Universidad de Texas).", u: "https://laits.utexas.edu/poltheory/bentham/ipml/ipml.c01.html" },
  { t: "Bentham, nota del cap. XVII sobre los animales (Universidad de Texas).", u: "https://www.laits.utexas.edu/poltheory/bentham/ipml/ipml.c17.s01.n02.html" },
  { t: "UCL, Bentham Project: «Bentham Ban Lifted» (Universidad del Rosario, 2002).", u: "https://www.ucl.ac.uk/laws/bentham-ban-lifted" },
  { t: "Mill, Utilitarianism, cap. II (marxists.org).", u: "https://www.marxists.org/reference/archive/mill-john-stuart/1863/utility/ch02.htm" },
  { t: "Mill, On Liberty (Universidad de Kentucky).", u: "https://www.uky.edu/~dsvoss/docs/ps461/mill.htm" },
  { t: "Mill, The Subjection of Women, cap. I (marxists.org).", u: "https://www.marxists.org/reference/archive/mill-john-stuart/1869/subjection-women/ch01.htm" },
  { t: "Darwin, On the Origin of Species, variantes de la última frase (darwin-online).", u: "https://darwin-online.org.uk/Variorum/1859/1859-490-c-1869.html" },
  { t: "Darwin Correspondence Project: «Survival of the fittest».", u: "https://darwinproject.ac.uk/survival-of-the-fittest" },
  { t: "Peirce, How to Make Our Ideas Clear (Universidad de Stanford).", u: "https://web.stanford.edu/class/history34q/readings/Peirce/Peirce_MakeOurIdeasClear.html" },
  { t: "James, Pragmatism, lección VI (Standard Ebooks).", u: "https://standardebooks.org/ebooks/william-james/pragmatism/text/chapter-6" },
  { t: "Dewey, My Pedagogic Creed (Universidad de Lisboa).", u: "https://webpages.ciencias.ulisboa.pt/~ommartins/images/hfe/dewey/index.htm" },
  { t: "Addams, The Subjective Necessity for Social Settlements (American Yawp).", u: "https://www.americanyawp.com/reader/20-the-progressive-era/jane-addams-the-subjective-necessity-for-social-settlements-1" }
];

/* ---------------------- Glosario: inglés, francés y portugués ---------------------- */
const GLOSARIO = [
  { o: "positif", l: "fr", t: "positif", lee: "po-si-TIF", lit: "Puesto, dado", def: "Para Comte: real, útil, preciso, comprobable; lo que se apoya en hechos.", ref: "Comte (1830)", hoy: "«Ciencias positivas».", deriv: ["positivismo"], quien: "positivismo" },
  { o: "sociologie", l: "fr", t: "sociologie", lee: "so-sio-lo-YÍ", lit: "Ciencia de la sociedad (latín socius + griego logos)", def: "Ciencia de las leyes de la vida social, nombrada por Comte.", ref: "Comte (1838)", hoy: "Una carrera universitaria.", deriv: ["sociología"], quien: "positivismo" },
  { o: "altruisme", l: "fr", t: "altruisme", lee: "al-tru-ISM", lit: "De alter, «el otro»", def: "Vivir para los demás; palabra creada por Comte.", ref: "Comte", hoy: "Voluntariado, solidaridad.", deriv: ["altruismo"], quien: "positivismo" },
  { o: "Ordem e Progresso", l: "pt", t: "Ordem e Progresso", lee: "ÓR-dein i pro-GRÉ-su", lit: "Orden y progreso", def: "Divisa positivista de la bandera de Brasil (1889).", ref: "Comte; Teixeira Mendes", hoy: "Mírala en la bandera brasileña.", deriv: [], quien: "positivismo" },
  { o: "natural selection", l: "en", t: "natural selection", lee: "NÁ-chu-ral se-LÉK-shon", lit: "Selección natural", def: "Los individuos mejor adaptados sobreviven y se reproducen más; así cambian las especies.", ref: "Darwin (1859)", hoy: "Las bacterias resistentes a antibióticos.", deriv: [], quien: "positivismo" },
  { o: "survival of the fittest", l: "en", t: "survival of the fittest", lee: "ser-VÁI-val of de FÍ-test", lit: "Supervivencia del más apto", def: "Expresión de Spencer (1864): el mejor adaptado, no el más fuerte.", ref: "Spencer; Darwin desde 1869", hoy: "Mal usada en «la ley de la selva».", deriv: [], quien: "positivismo" },
  { o: "utility", l: "en", t: "utility", lee: "iu-TÍ-li-ti", lit: "Utilidad", def: "La capacidad de una acción para producir felicidad y evitar dolor.", ref: "Bentham (1789)", hoy: "«Utilidades» de una empresa (otro sentido).", deriv: ["utilitarismo"], quien: "utilitarismo" },
  { o: "felicific calculus", l: "en", t: "felicific calculus", lee: "fe-li-SÍ-fik KÁL-kiu-lus", lit: "Cálculo felicífico", def: "Método de Bentham para medir placeres y dolores (intensidad, duración, certeza…).", ref: "Bentham (1789)", hoy: "El análisis costo-beneficio.", deriv: [], quien: "utilitarismo" },
  { o: "greatest happiness", l: "en", t: "greatest happiness", lee: "GRÉI-test JÁ-pi-nes", lit: "La mayor felicidad", def: "El principio de buscar la mayor felicidad del mayor número.", ref: "Bentham; Mill", hoy: "Políticas públicas de bienestar.", deriv: [], quien: "utilitarismo" },
  { o: "panopticon", l: "en", t: "panopticon", lee: "pa-NÓP-ti-kon", lit: "Que lo ve todo (griego pan + optikós)", def: "Edificio de vigilancia en el que se ve sin ser visto.", ref: "Bentham (1787-1791); Foucault (1975)", hoy: "La sociedad de las cámaras.", deriv: ["panóptico"], quien: "utilitarismo" },
  { o: "harm principle", l: "en", t: "harm principle", lee: "JARM PRÍN-si-pol", lit: "Principio del daño", def: "Solo se puede limitar la libertad de alguien para evitar daños a otros.", ref: "Mill, Sobre la libertad (1859)", hoy: "Debates sobre libertad individual y leyes.", deriv: [], quien: "utilitarismo" },
  { o: "tyranny of the majority", l: "en", t: "tyranny of the majority", lee: "TÍ-ra-ni of de ma-YÓ-ri-ti", lit: "Tiranía de la mayoría", def: "La opresión que la mayoría ejerce sobre las minorías, por ley o por presión social.", ref: "Tocqueville; Mill", hoy: "El matoneo de grupo, también en redes.", deriv: [], quien: "utilitarismo" },
  { o: "higher pleasures", l: "en", t: "higher pleasures", lee: "JÁI-er PLÉ-yers", lit: "Placeres superiores", def: "Los placeres del intelecto, el arte y la moral, que Mill considera de mayor calidad.", ref: "Mill, El utilitarismo (1863)", hoy: "¿Netflix o una buena novela?", deriv: [], quien: "utilitarismo" },
  { o: "subjection", l: "en", t: "subjection", lee: "sab-YÉK-shon", lit: "Sujeción, sometimiento", def: "La subordinación legal y social de las mujeres que Mill y Taylor denunciaron.", ref: "Mill (1869)", hoy: "Las brechas de género.", deriv: [], quien: "utilitarismo" },
  { o: "pragmatism", l: "en", t: "pragmatism", lee: "PRÁG-ma-tism", lit: "De pragma, «acción» en griego", def: "Filosofía que juzga las ideas por sus efectos prácticos.", ref: "Peirce; James (1907)", hoy: "«Sé práctico» (aunque no es lo mismo).", deriv: ["pragmatismo"], quien: "pragmatismo" },
  { o: "fallibilism", l: "en", t: "fallibilism", lee: "FÁ-li-bi-lism", lit: "Falibilismo", def: "La idea de que todo conocimiento puede estar equivocado y corregirse.", ref: "Peirce", hoy: "La ciencia que se actualiza.", deriv: [], quien: "pragmatismo" },
  { o: "stream of consciousness", l: "en", t: "stream of consciousness", lee: "STRIM of KÓN-shos-nes", lit: "Corriente de conciencia", def: "La mente como un flujo continuo de pensamientos y sensaciones.", ref: "James (1890)", hoy: "Una técnica de novela (Woolf, Joyce).", deriv: [], quien: "pragmatismo" },
  { o: "learning by doing", l: "en", t: "learning by doing", lee: "LÉR-ning bai DÚ-ing", lit: "Aprender haciendo", def: "Aprender mediante la experiencia, la investigación y los proyectos.", ref: "Dewey", hoy: "El aprendizaje basado en proyectos.", deriv: [], quien: "pragmatismo" },
  { o: "settlement", l: "en", t: "settlement", lee: "SÉ-tel-ment", lit: "Asentamiento", def: "Casa comunitaria donde voluntarios viven y trabajan con los vecinos pobres.", ref: "Addams, Hull-House (1889)", hoy: "Los centros comunitarios.", deriv: [], quien: "pragmatismo" },
  { o: "instrumentalism", l: "en", t: "instrumentalism", lee: "ins-tru-MÉN-ta-lism", lit: "Instrumentalismo", def: "Para Dewey, las ideas son herramientas para resolver problemas.", ref: "Dewey", hoy: "«¿Para qué me sirve esto?».", deriv: [], quien: "pragmatismo" }
];
