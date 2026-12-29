/* ==========================================================================
   CONFESSIO · Patrística y fin de la Antigüedad (siglos I-VI) — contenidos
   --------------------------------------------------------------------------
   Cómo se citan estas fuentes:
   · Agustín, Confesiones (Conf.): libro (romanos), capítulo y párrafo.
     "Conf. XI 14, 17" = libro XI, capítulo 14, párrafo 17.
   · Agustín, La ciudad de Dios (De civ. Dei): libro y capítulo (XIV 28).
   · Boecio, Consolación de la filosofía: libro y prosa (pr.) o metro (m.).
   · Boecio, Contra Eutiques y Nestorio: capítulo.
   · Nuevo Testamento: libro, capítulo y versículo (Hechos 17, 28).
   · Justino, I y II Apología; Tertuliano, obras por capítulo (y párrafo);
     Clemente de Alejandría, Stromata, por libro y capítulo.
   Textos cotejados:
   · Agustín, Confesiones: ed. J. J. O'Donnell (Oxford 1992, texto en línea
     de la Universidad Estatal de Arizona) y CSEL 33 (Knöll), en la
     Bibliothek der Kirchenväter (BKV, Universidad de Friburgo, Suiza).
   · Agustín, De civitate Dei: CCSL 47-48 (Dombart-Kalb), en la BKV.
   · Boecio, Consolatio y Contra Eutychen; Tertuliano: PerseusDL
     canonical-latinLit.
   · Hechos de los Apóstoles y II Apología de Justino: PerseusDL
     canonical-greekLit; I Apología: First1KGreek; Clemente, Stromata:
     PerseusDL canonical-greekLit.
   Las traducciones al español son versiones didácticas propias.
   ========================================================================== */

const SECCIONES = {
  encuentro: { nombre: "Atenas y Jerusalén", color: "#d64545", lema: "¿Puede la fe conversar con la filosofía?" },
  oriente:   { nombre: "Alejandría y Capadocia", color: "#e0a526", lema: "La filosofía como camino hacia la verdad" },
  agustin:   { nombre: "Agustín: el corazón inquieto", color: "#3a6fd8", lema: "Entra en ti mismo" },
  ciudad:    { nombre: "Las dos ciudades", color: "#2e9e6a", lema: "Dos amores hicieron dos ciudades" },
  boecio:    { nombre: "Boecio: la última luz de Roma", color: "#9b6ae0", lema: "La Filosofía visita al prisionero" }
};

const PARADAS = [
  /* ========================= ATENAS Y JERUSALÉN ========================= */
  {
    id: "areopago", seccion: "encuentro", quien: "Pablo de Tarso", nombre: "Pablo en el Areópago", orig: "Ἄρειος Πάγος", l: "grc", emoji: "🏛️",
    fechas: "c. 50 d. C.", lema: "Un altar «al dios desconocido»",
    bio: [
      "Pablo de Tarso era un judío de lengua griega y ciudadano romano. Hacia el año 50 llegó a Atenas, la ciudad de Sócrates, Platón y Epicuro. Según los Hechos de los Apóstoles, discutía en la plaza (el ágora) con todo el que pasaba.",
      "Algunos filósofos epicúreos y estoicos lo escucharon y se burlaron: lo llamaron «spermológos», «picoteador de semillas», es decir, un charlatán que junta ideas sueltas. Lo llevaron al Areópago, la colina donde se reunía el antiguo consejo de Atenas (Hechos 17, 18-19).",
      "Pablo empezó por algo que los atenienses conocían: un altar dedicado «al dios desconocido». Citó a un poeta griego, Arato. Pero cuando habló de la resurrección de los muertos, unos se rieron y otros dijeron «te escucharemos otro día». Ese diálogo difícil entre la fe cristiana y la filosofía griega es el tema de toda esta app."
    ],
    ideas: [
      "Patrística: filosofía y teología de los «Padres» (patres) de la Iglesia, del siglo I al VIII aproximadamente. Usan la filosofía griega para pensar la fe.",
      "Punto de partida común: Pablo no empieza por la Biblia, sino por un altar ateniense y un poeta griego. Busca lo que comparte con su público.",
      "Choque de ideas: para un griego, el alma podía ser inmortal, pero la resurrección del cuerpo parecía absurda. Por eso «unos se burlaban» (Hechos 17, 32).",
      "Personas concretas: entre quienes lo siguieron, los Hechos nombran a Dionisio, miembro del Areópago, y a una mujer llamada Dámaris (Hechos 17, 34)."
    ],
    frases: [
      { o: "ΑΓΝΩΣΤΩ ΘΕΩ", t: "agnṓstōi theōi", l: "grc", es: "Al dios desconocido.", ref: "Hechos de los Apóstoles 17, 23", nota: "Inscripción del altar que, según Pablo, vio en Atenas. Está en mayúsculas porque así se escribían las inscripciones. De «ágnōstos» (desconocido) viene «agnóstico».", autor: "Pablo de Tarso" },
      { o: "ἐν αὐτῷ γὰρ ζῶμεν καὶ κινούμεθα καὶ ἐσμέν", t: "en autō̂i gàr zō̂men kaì kinoúmetha kaì esmén", l: "grc", es: "Porque en él vivimos, nos movemos y existimos.", ref: "Hechos de los Apóstoles 17, 28", nota: "Pablo describe a Dios con un lenguaje que un filósofo estoico podía aceptar: algo en lo que todo existe.", autor: "Pablo de Tarso" },
      { o: "Τοῦ γὰρ καὶ γένος ἐσμέν", t: "toû gàr kaì génos esmén", l: "grc", es: "Porque también somos de su linaje.", ref: "Hechos 17, 28, citando a Arato, Fenómenos 5", nota: "Pablo cita a un poeta griego del siglo III a. C., Arato de Solos. Es una de las pocas citas de literatura pagana en el Nuevo Testamento.", autor: "Pablo de Tarso" }
    ],
    videos: [],
    curiosidad: "Uno de los que siguieron a Pablo se llamaba Dionisio Areopagita. Unos 450 años después, alguien escribió libros de teología mística firmando con su nombre, para darles autoridad. Durante siglos se creyó que eran de verdad del discípulo de Pablo. Hoy lo llamamos «Pseudo-Dionisio».",
    reflexion: "Pablo empezó a hablar desde lo que los atenienses ya conocían (su altar, su poeta). Cuando quieres convencer a alguien que piensa distinto, ¿empiezas por lo que los une o por lo que los separa? ¿Por qué?",
    quiz: [
      { p: "¿Qué estaba escrito en el altar que vio Pablo en Atenas?", o: ["«Al dios desconocido»", "«A Zeus todopoderoso»", "«A la diosa Atenea»", "«Conócete a ti mismo»"], r: 0, e: "ΑΓΝΩΣΤΩ ΘΕΩ, «al dios desconocido» (Hechos 17, 23)." },
      { p: "¿Qué filósofos discutieron con Pablo, según los Hechos?", o: ["Epicúreos y estoicos", "Pitagóricos y eleatas", "Sofistas y cínicos", "Platónicos y aristotélicos"], r: 0, e: "«Algunos de los filósofos epicúreos y estoicos» (Hechos 17, 18)." },
      { p: "¿Qué es el Areópago?", o: ["Una colina de Atenas donde se reunía un antiguo consejo", "Un templo de Roma", "Un libro de Pablo", "Una escuela de filosofía"], r: 0, e: "Ἄρειος Πάγος, la «colina de Ares», sede de un consejo y tribunal ateniense." },
      { p: "¿Por qué algunos atenienses se burlaron de Pablo?", o: ["Porque habló de la resurrección de los muertos", "Porque hablaba mal griego", "Porque criticó a Sócrates", "Porque no sabía filosofía"], r: 0, e: "La resurrección del cuerpo era muy extraña para el pensamiento griego (Hechos 17, 32)." },
      { p: "¿Qué significa «patrística»?", o: ["El pensamiento de los Padres de la Iglesia", "El amor a la patria", "Una escuela griega", "El estudio de los patriarcas de Israel"], r: 0, e: "Viene de patres, «padres»: los primeros grandes pensadores cristianos." }
    ]
  },
  {
    id: "justino", seccion: "encuentro", quien: "Justino Mártir", nombre: "Justino, el filósofo con manto", orig: "λόγος σπερματικός", l: "grc", emoji: "🌱",
    fechas: "c. 100 – c. 165", lema: "Semillas de verdad en todas partes",
    bio: [
      "Justino nació en Flavia Neápolis, en Samaria (la actual Nablus, en Palestina), en una familia pagana. Buscó la verdad en varias escuelas: estoicos, aristotélicos, pitagóricos y platónicos, según él mismo cuenta en su Diálogo con Trifón.",
      "Se hizo cristiano, pero nunca dejó de vestir el manto de los filósofos. Para él, el cristianismo era «la verdadera filosofía». Abrió una escuela en Roma y escribió dos Apologías: defensas públicas dirigidas al emperador Antonino Pío y al Senado.",
      "Hacia el año 165 fue juzgado y ejecutado en Roma por negarse a sacrificar a los dioses. El juez fue el prefecto Junio Rústico, un filósofo estoico que había sido maestro de Marco Aurelio. Por eso lo llamamos Justino Mártir (mártys significa «testigo»)."
    ],
    ideas: [
      "Lógos spermatikós (λόγος σπερματικός): la razón divina siembra «semillas» de verdad en todos los seres humanos. Por eso los filósofos griegos vieron partes de la verdad.",
      "Sócrates y Heráclito como «cristianos antes de Cristo»: quienes vivieron según la razón (lógos), dice Justino, ya participaban de ella (I Apología 46).",
      "Apología (ἀπολογία): discurso de defensa, como el de Sócrates ante sus jueces. Justino escribe apologías para defender a los cristianos perseguidos.",
      "Diálogo, no rechazo: todo lo bien dicho, venga de quien venga, puede ser aceptado (II Apología 13)."
    ],
    frases: [
      { o: "Καὶ οἱ μετὰ λόγου βιώσαντες Χριστιανοί εἰσι, κἂν ἄθεοι ἐνομίσθησαν, οἷον ἐν Ἕλλησι μὲν Σωκράτης καὶ Ἡράκλειτος", l: "grc", es: "Y quienes vivieron según la razón son cristianos, aunque los tuvieran por ateos, como entre los griegos Sócrates y Heráclito.", ref: "Justino, I Apología 46", nota: "Justino juega con la palabra lógos: es la razón humana y, para él, también Cristo, el Lógos divino (Juan 1, 1).", autor: "Justino Mártir" },
      { o: "Ὅσα οὖν παρὰ πᾶσι καλῶς εἴρηται, ἡμῶν τῶν Χριστιανῶν ἐστι", l: "grc", es: "Así pues, todo lo que ha sido bien dicho por cualquiera nos pertenece a los cristianos.", ref: "Justino, II Apología 13", nota: "Lectura de las ediciones críticas. La edición digital de Perseus omite por error la palabra «πᾶσι» (por todos) y escribe «τᾶν» por «τῶν».", autor: "Justino Mártir" },
      { o: "Ἕκαστος γάρ τις ἀπὸ μέρους τοῦ σπερματικοῦ θείου λόγου τὸ συγγενὲς ὁρῶν καλῶς ἐφθέγξατο", l: "grc", es: "Cada uno, viendo lo que le era afín de una parte del Lógos divino que siembra, habló bien.", ref: "Justino, II Apología 13", nota: "Aquí aparece la idea de las «semillas del Lógos»: cada filósofo vio una parte de la verdad.", autor: "Justino Mártir" }
    ],
    videos: [],
    curiosidad: "Ironía histórica: Justino defendió a los cristianos ante un emperador filósofo (Marco Aurelio gobernaba cuando murió) y fue condenado por un juez filósofo, el estoico Junio Rústico. Se conservan las actas de su juicio, que son uno de los documentos más antiguos sobre los mártires.",
    reflexion: "Justino pensaba que hay «semillas de verdad» en personas que piensan muy distinto de nosotros. ¿Has aprendido algo valioso de alguien con quien no estabas de acuerdo? Cuéntalo.",
    quiz: [
      { p: "¿Qué significa «lógos spermatikós»?", o: ["Razón que siembra semillas de verdad", "Palabra prohibida", "Libro sagrado", "Discurso de defensa"], r: 0, e: "La razón divina siembra semillas de verdad en todos los seres humanos." },
      { p: "¿A qué filósofos griegos llama Justino «cristianos» por vivir según la razón?", o: ["Sócrates y Heráclito", "Epicuro y Demócrito", "Diógenes y Crates", "Pirrón y Sexto"], r: 0, e: "I Apología 46: «como entre los griegos Sócrates y Heráclito»." },
      { p: "¿Qué es una «apología» en la Antigüedad?", o: ["Un discurso de defensa", "Una disculpa", "Una oración", "Un poema épico"], r: 0, e: "Ἀπολογία: defensa ante un tribunal, como la Apología de Sócrates." },
      { p: "¿Qué prenda siguió usando Justino después de hacerse cristiano?", o: ["El manto de los filósofos", "La toga de senador", "El uniforme militar", "La túnica de sacerdote egipcio"], r: 0, e: "Se consideraba filósofo: el cristianismo era para él la verdadera filosofía." },
      { p: "¿Qué significa la palabra griega «mártys» (mártir)?", o: ["Testigo", "Víctima", "Santo", "Valiente"], r: 0, e: "El mártir es quien da testimonio, incluso con su vida." }
    ]
  },
  {
    id: "tertuliano", seccion: "encuentro", quien: "Tertuliano", nombre: "Tertuliano: ¿Atenas o Jerusalén?", orig: "Quid Athenis et Hierosolymis?", l: "la", emoji: "⚔️",
    fechas: "c. 160 – c. 220", lema: "El abogado que desconfiaba de los filósofos",
    bio: [
      "Tertuliano nació en Cartago (en la actual Túnez), hijo de un oficial romano, según la tradición. Tenía una enorme formación en retórica y derecho. Fue el primer gran escritor cristiano en latín.",
      "Inventó o fijó palabras que todavía usamos, como «Trinitas» (trinidad) en sentido teológico. Su estilo es afilado, irónico y brillante, como el de un abogado en un juicio.",
      "A diferencia de Justino, desconfiaba de la filosofía griega: pensaba que de ella nacían las herejías. Pero, paradójicamente, usó todas las armas de la razón y del derecho romano para defender la libertad de los cristianos. Al final de su vida se unió a un movimiento rigorista, el montanismo."
    ],
    ideas: [
      "Atenas contra Jerusalén: Atenas simboliza la filosofía (la Academia de Platón); Jerusalén, la fe. Tertuliano pregunta qué tienen en común.",
      "Libertad religiosa: casi 1500 años antes de los derechos humanos modernos, argumenta que obligar a alguien a dar culto no es religión (A Escápula 2).",
      "Mito famoso: nunca escribió «creo porque es absurdo» («credo quia absurdum»). Lo que escribió es más sutil (Sobre la carne de Cristo 5).",
      "La sangre como semilla: la persecución no destruye a los cristianos, los multiplica (Apologético 50)."
    ],
    frases: [
      { o: "Quid ergo Athenis et Hierosolymis? quid academiae et ecclesiae?", l: "la", es: "¿Qué tienen que ver, pues, Atenas y Jerusalén? ¿Qué la Academia y la Iglesia?", ref: "Tertuliano, Sobre la prescripción de los herejes 7", nota: "La pregunta más famosa sobre la relación entre fe y razón. Justino y Clemente responden: mucho. Tertuliano responde: casi nada.", autor: "Tertuliano" },
      { o: "humani iuris et naturalis potestatis est unicuique quod putaverit colere", l: "la", es: "Es un derecho humano y una facultad natural que cada uno adore lo que considere.", ref: "Tertuliano, A Escápula 2", nota: "Escrito hacia el 212 a un gobernador romano. Sigue: «no es propio de la religión obligar a la religión». Es uno de los primeros argumentos a favor de la libertad religiosa.", autor: "Tertuliano" },
      { o: "semen est sanguis Christianorum", l: "la", es: "La sangre de los cristianos es semilla.", ref: "Tertuliano, Apologético 50, 13", nota: "La frase se suele citar como «la sangre de los mártires es semilla de cristianos», pero el texto original es más breve.", autor: "Tertuliano" },
      { o: "prorsus credibile est, quia ineptum est", l: "la", es: "Es del todo creíble, porque es inapropiado (a los ojos del mundo).", ref: "Tertuliano, Sobre la carne de Cristo 5", nota: "De aquí salió, mucho después, el falso resumen «credo quia absurdum». Tertuliano usa un argumento retórico conocido desde Aristóteles: lo que nadie inventaría por ser tan extraño tiene más probabilidad de ser cierto.", autor: "Tertuliano" }
    ],
    videos: [],
    curiosidad: "«Credo quia absurdum» («lo creo porque es absurdo») es una de las frases más citadas de la historia… y Tertuliano nunca la escribió. Es una deformación moderna de Sobre la carne de Cristo 5. Moraleja de investigador: verifica siempre la fuente original.",
    reflexion: "Tertuliano pensaba que obligar a alguien a creer no sirve de nada. ¿Estás de acuerdo? ¿Dónde ves hoy discusiones sobre la libertad de conciencia (en el colegio, en las redes, en la ley)?",
    quiz: [
      { p: "¿Qué representan «Atenas» y «Jerusalén» en la pregunta de Tertuliano?", o: ["La filosofía y la fe", "Grecia y Roma", "La guerra y la paz", "El pasado y el futuro"], r: 0, e: "Atenas = la Academia de Platón (filosofía); Jerusalén = la Iglesia (fe)." },
      { p: "¿Escribió Tertuliano «credo quia absurdum»?", o: ["No, es una deformación posterior", "Sí, en el Apologético", "Sí, en una carta a Agustín", "Sí, en griego"], r: 0, e: "Escribió «prorsus credibile est, quia ineptum est» (Sobre la carne de Cristo 5)." },
      { p: "¿En qué lengua escribió Tertuliano?", o: ["En latín", "En griego", "En hebreo", "En arameo"], r: 0, e: "Fue el primer gran escritor cristiano en latín." },
      { p: "Según A Escápula 2, adorar lo que uno considera es…", o: ["Un derecho humano y una facultad natural", "Un privilegio del emperador", "Una obligación del Estado", "Un pecado"], r: 0, e: "«humani iuris et naturalis potestatis est unicuique quod putaverit colere»." },
      { p: "¿De qué ciudad era Tertuliano?", o: ["Cartago", "Atenas", "Alejandría", "Antioquía"], r: 0, e: "Cartago, en el norte de África, en la actual Túnez." }
    ]
  },

  /* ======================= ALEJANDRÍA Y CAPADOCIA ======================= */
  {
    id: "alejandria", seccion: "oriente", quien: "Clemente de Alejandría", nombre: "Clemente y Orígenes", orig: "παιδαγωγός", l: "grc", emoji: "📚",
    fechas: "c. 150 – c. 254", lema: "La filosofía, maestra que conduce",
    bio: [
      "Alejandría, en Egipto, era la gran ciudad del saber: allí estaba la Biblioteca, allí enseñaría Hipatia casi dos siglos después, allí convivían griegos, judíos y egipcios. Hacia el año 200 tenía también una escuela cristiana famosa.",
      "Clemente de Alejandría (c. 150 – c. 215) conocía de memoria a los poetas y filósofos griegos. En sus Stromata («tapices» o «retazos») defiende que la filosofía fue un regalo para preparar a los griegos, como la Ley de Moisés preparó a los judíos.",
      "Su sucesor, Orígenes (c. 185 – c. 254), fue uno de los sabios más productivos de la Antigüedad. Según Porfirio, oyó en Alejandría a Amonio Saco, el mismo maestro de Plotino. Leía la Biblia buscando varios sentidos (literal, moral, espiritual). Fue torturado en la persecución del emperador Decio y murió poco después en Tiro."
    ],
    ideas: [
      "Paidagōgós (παιδαγωγός): en Grecia era el esclavo que llevaba al niño a la escuela. Para Clemente, la filosofía «llevó» a los griegos hacia Cristo.",
      "Una verdad, muchos ríos: la verdad es una, pero muchas corrientes desembocan en ella (Stromata I 5).",
      "Lectura alegórica: Orígenes busca en los textos un sentido espiritual detrás del literal, como hacían los platónicos con Homero.",
      "Atrevimiento y polémica: algunas ideas de Orígenes (por ejemplo, que al final todo se restauraría, la «apokatástasis») fueron condenadas siglos después, en el 553."
    ],
    frases: [
      { o: "ἐπαιδαγώγει γὰρ καὶ αὕτη τὸ Ἑλληνικὸν ὡς ὁ νόμος τοὺς Ἑβραίους εἰς Χριστόν", l: "grc", es: "Porque también ella (la filosofía) conducía a los griegos, como la Ley a los hebreos, hacia Cristo.", ref: "Clemente de Alejandría, Stromata I 5, 28", nota: "El verbo «paidagōgéō» es «conducir como un pedagogo». De ahí viene nuestra palabra «pedagogía».", autor: "Clemente de Alejandría" },
      { o: "μία μὲν οὖν ἡ τῆς ἀληθείας ὁδός, ἀλλ’ εἰς αὐτὴν καθάπερ εἰς ἀέναον ποταμὸν ἐκρέουσι τὰ ῥεῖθρα ἄλλα ἄλλοθεν", l: "grc", es: "Uno es el camino de la verdad, pero a él, como a un río que nunca se seca, desembocan corrientes desde distintos lugares.", ref: "Clemente de Alejandría, Stromata I 5", nota: "Una imagen para pensar el diálogo entre culturas: muchas fuentes, un solo río.", autor: "Clemente de Alejandría" }
    ],
    videos: [],
    curiosidad: "Orígenes escribió tanto que necesitaba un equipo: según Eusebio, un mecenas le pagaba siete taquígrafos que se turnaban para copiar lo que dictaba, además de copistas y jóvenes calígrafas (Historia eclesiástica VI 23).",
    reflexion: "Clemente compara la filosofía con un «pedagogo» que te acompaña en el camino. ¿Qué personas, libros o materias han sido tus «pedagogos» en la vida? ¿Hacia dónde te llevaron?",
    quiz: [
      { p: "¿Qué era un «paidagōgós» en la antigua Grecia?", o: ["El esclavo que acompañaba al niño a la escuela", "El director de la escuela", "Un tipo de libro", "Un juez"], r: 0, e: "Clemente compara la filosofía con ese acompañante que conduce." },
      { p: "Según Clemente, ¿para qué sirvió la filosofía griega?", o: ["Para preparar a los griegos hacia la verdad cristiana", "Para engañar a la gente", "Solo para ganar debates", "Para nada"], r: 0, e: "Stromata I 5, 28: conducía a los griegos como la Ley a los hebreos." },
      { p: "¿Qué significa «Stromata»?", o: ["Tapices o retazos", "Estrellas", "Leyes", "Batallas"], r: 0, e: "Un libro hecho de muchos temas entretejidos, como un tapiz." },
      { p: "¿Con qué maestro de Plotino estudió Orígenes, según Porfirio?", o: ["Amonio Saco", "Epicteto", "Sexto Empírico", "Zenón"], r: 0, e: "Es un dato que muestra lo cerca que estaban platonismo y cristianismo en Alejandría." },
      { p: "¿Cómo leía Orígenes la Biblia?", o: ["Buscando varios sentidos: literal, moral y espiritual", "Solo palabra por palabra", "Como un libro de historia sin más", "No la leía"], r: 0, e: "La lectura alegórica busca el sentido profundo detrás del literal." }
    ]
  },
  {
    id: "macrina", seccion: "oriente", quien: "Macrina la Joven", nombre: "Macrina, «la maestra»", orig: "Μακρίνα", l: "grc", emoji: "🕊️",
    fechas: "c. 327 – 379", lema: "La filósofa de Capadocia",
    bio: [
      "Macrina nació en Cesarea de Capadocia (actual Kayseri, Turquía), en una familia de diez hijos. Fue la hermana mayor de dos de los grandes pensadores cristianos de Oriente: Basilio de Cesarea y Gregorio de Nisa.",
      "Su hermano Gregorio escribió su biografía, la Vida de Macrina. Cuenta que Basilio volvió de estudiar en Atenas muy orgulloso de su elocuencia, y que fue Macrina quien lo convenció de cambiar de vida y dedicarse a la «filosofía», es decir, a una vida de búsqueda de la verdad y del bien.",
      "Convirtió la finca familiar de Anisa, en el Ponto, en una comunidad donde vivían juntas su madre, ella y las antiguas esclavas de la casa, como iguales. Gregorio escribió también Sobre el alma y la resurrección, un diálogo inspirado en el Fedón de Platón: Macrina, en su lecho de muerte, enseña a su hermano sobre el alma. En ese diálogo, él la llama «la maestra»."
    ],
    ideas: [
      "Una mujer filósofa: en el diálogo de Gregorio, Macrina tiene el papel que Sócrates tiene en el Fedón: la que enseña ante la muerte.",
      "Filosofía como forma de vida: para los Capadocios, «filosofía» no es solo teoría, sino una manera de vivir sencilla, comunitaria y orientada a Dios.",
      "Igualdad en comunidad: Macrina convenció a su madre de vivir al mismo nivel que sus antiguas esclavas, compartiendo trabajo, comida y oración.",
      "Los Padres Capadocios: Basilio, Gregorio de Nisa y Gregorio Nacianceno, que dieron forma a la teología del siglo IV con conceptos filosóficos griegos."
    ],
    frases: [
      { o: "Μακρίνα", t: "Makrína", l: "es", es: "Basilio volvió de las escuelas lleno de orgullo por su elocuencia; Macrina lo atrajo hacia el ideal de la filosofía.", ref: "Gregorio de Nisa, Vida de Macrina 6 (resumen, no cita literal)", nota: "Macrina no dejó escritos. Lo que sabemos de ella viene de su hermano Gregorio. No pudimos cotejar aquí el texto griego, así que damos un resumen fiel y no una cita entre comillas." },
      { o: "ἡ διδάσκαλος", t: "hē didáskalos", l: "es", es: "En el diálogo Sobre el alma y la resurrección, Gregorio llama a su hermana «la maestra» y le da la palabra para explicar qué es el alma.", ref: "Gregorio de Nisa, Sobre el alma y la resurrección (resumen)", nota: "El diálogo imita el Fedón de Platón, donde Sócrates habla del alma el día de su muerte. Aquí la maestra es una mujer." }
    ],
    videos: [],
    curiosidad: "En la historia de la filosofía solemos recordar a muy pocas mujeres antiguas. Macrina es un caso excepcional: su hermano, uno de los grandes teólogos del siglo IV, la presenta como su maestra en filosofía.",
    reflexion: "Basilio era brillante, pero fue su hermana quien le cambió la vida. ¿Quién te ha enseñado algo importante sin ser tu profesor oficial? ¿Por qué crees que la historia ha olvidado a tantas mujeres como Macrina?",
    quiz: [
      { p: "¿Quién escribió la biografía de Macrina?", o: ["Su hermano Gregorio de Nisa", "Ella misma", "Agustín", "Tertuliano"], r: 0, e: "Gregorio escribió la Vida de Macrina y el diálogo Sobre el alma y la resurrección." },
      { p: "¿Qué papel tiene Macrina en el diálogo Sobre el alma y la resurrección?", o: ["Es la maestra que explica qué es el alma", "Es una oyente silenciosa", "Es la acusada en un juicio", "No aparece"], r: 0, e: "Gregorio la llama «la maestra»; el diálogo imita el Fedón de Platón." },
      { p: "¿A qué diálogo de Platón se parece Sobre el alma y la resurrección?", o: ["Al Fedón", "A la República", "Al Banquete", "Al Menón"], r: 0, e: "En el Fedón, Sócrates habla del alma el día de su muerte." },
      { p: "¿Qué hizo Macrina en la finca familiar de Anisa?", o: ["Una comunidad donde vivían como iguales con las antiguas esclavas", "Una escuela de retórica", "Un templo pagano", "Un cuartel"], r: 0, e: "Vivían juntas compartiendo trabajo, comida y oración." },
      { p: "¿Por qué damos las palabras de Macrina solo en resumen?", o: ["Porque no dejó escritos y no pudimos cotejar el texto griego de Gregorio", "Porque escribió en chino", "Porque sus libros están prohibidos", "Porque no existió"], r: 0, e: "Rigor: cuando no se puede verificar una cita, no se pone entre comillas." }
    ]
  },

  /* ============================ AGUSTÍN ============================ */
  {
    id: "agustin", seccion: "agustin", quien: "Agustín de Hipona", nombre: "Agustín: una vida en búsqueda", orig: "tolle lege", l: "la", emoji: "📖",
    fechas: "354 – 430", lema: "Toma y lee",
    bio: [
      "Agustín nació en Tagaste, en Numidia (actual Argelia), en el 354. Su padre, Patricio, era pagano; su madre, Mónica, cristiana. Estudió en Cartago, donde vivió con una compañera durante unos trece años y tuvo un hijo, Adeodato.",
      "A los diecinueve años leyó el Hortensio de Cicerón (un libro perdido que invitaba a la filosofía) y se enamoró de la sabiduría. Pasó nueve años con los maniqueos, una religión que explicaba el mundo como una lucha entre el bien y el mal. Fue profesor de retórica en Cartago, Roma y Milán.",
      "En Milán escuchó al obispo Ambrosio y leyó a los neoplatónicos. En el 386, en un jardín, oyó una voz de niño que cantaba «toma y lee», abrió las cartas de Pablo y decidió cambiar de vida. Fue bautizado en el 387, volvió a África y fue obispo de Hipona desde el 395 hasta su muerte en el 430, mientras los vándalos sitiaban la ciudad."
    ],
    ideas: [
      "Las Confesiones (hacia el 397-400): la primera gran autobiografía de Occidente. «Confessio» significa a la vez confesar los errores y alabar a Dios.",
      "Filosofía y vida: Agustín no busca la verdad como un juego, sino porque está inquieto. Su pensamiento nace de su experiencia.",
      "Influencia de Platón: los libros neoplatónicos (Plotino y Porfirio) le enseñaron a pensar en una realidad no material, interior y superior.",
      "Fe y razón: «cree para entender» y «entiende para creer»: para Agustín, fe y razón se ayudan mutuamente."
    ],
    frases: [
      { o: "ille vero liber mutavit affectum meum, et ad te ipsum, domine, mutavit preces meas", l: "la", es: "Aquel libro cambió mis sentimientos y dirigió hacia ti, Señor, mis oraciones.", ref: "Agustín, Confesiones III 4, 7", nota: "Habla del Hortensio de Cicerón, que leyó a los 19 años. ¡Un libro de filosofía le cambió la vida!", autor: "Agustín de Hipona" },
      { o: "da mihi castitatem et continentiam, sed noli modo", l: "la", es: "Dame castidad y continencia, pero todavía no.", ref: "Agustín, Confesiones VIII 7, 17", nota: "Agustín cuenta con humor y honestidad lo que rezaba de joven. Es una de las frases más humanas de la literatura antigua.", autor: "Agustín de Hipona" },
      { o: "tolle lege, tolle lege", l: "la", es: "Toma y lee, toma y lee.", ref: "Agustín, Confesiones VIII 12, 29", nota: "La voz que oyó en el jardín de Milán: «no sé si de niño o de niña», dice. Abrió las cartas de Pablo al azar y leyó Romanos 13, 13-14.", autor: "Agustín de Hipona" }
    ],
    videos: [{ id: "_6U7Moz9w3o", titulo: "Filosofía para 2.º de Bachillerato: Agustín de Hipona (más fácil de lo que piensas)", canal: "Titi CLB", idioma: "Español" }],
    curiosidad: "Agustín escribió tanto (más de cien obras, unas 300 cartas y casi 400 sermones conservados) que su biógrafo Posidio dijo que nadie podría leerlo todo. Al final de su vida escribió las Retractaciones, donde revisa y corrige sus propios libros: un gran ejemplo de honestidad intelectual.",
    reflexion: "Un libro (el Hortensio) le cambió la vida a Agustín a los 19 años. ¿Hay algún libro, canción, película o conversación que haya cambiado tu manera de ver las cosas? ¿Qué cambió?",
    quiz: [
      { p: "¿Qué libro despertó en Agustín el amor por la filosofía a los 19 años?", o: ["El Hortensio de Cicerón", "La República de Platón", "La Biblia", "Las Meditaciones de Marco Aurelio"], r: 0, e: "Confesiones III 4, 7: «aquel libro cambió mis sentimientos»." },
      { p: "¿Qué oyó Agustín en el jardín de Milán?", o: ["«Toma y lee»", "«Conócete a ti mismo»", "«Ama y haz lo que quieras»", "«Pienso, luego existo»"], r: 0, e: "«Tolle lege, tolle lege» (Confesiones VIII 12, 29)." },
      { p: "¿Dónde fue obispo Agustín?", o: ["Hipona, en el norte de África", "Roma", "Milán", "Atenas"], r: 0, e: "Fue obispo de Hipona (actual Annaba, Argelia) desde el 395." },
      { p: "¿Qué religión siguió Agustín durante nueve años antes de hacerse cristiano?", o: ["El maniqueísmo", "El budismo", "El judaísmo", "El estoicismo"], r: 0, e: "Los maniqueos veían el mundo como una lucha entre un principio del bien y otro del mal." },
      { p: "¿Qué significa «confessio» en el título de su obra?", o: ["Confesar los errores y, a la vez, alabar", "Contar secretos", "Pedir perdón al emperador", "Un juicio"], r: 0, e: "Las Confesiones son autobiografía, examen de conciencia y oración a la vez." }
    ]
  },
  {
    id: "corazon", seccion: "agustin", quien: "Agustín de Hipona", nombre: "El corazón inquieto", orig: "cor inquietum", l: "la", emoji: "❤️‍🔥",
    fechas: "Confesiones, c. 397-400", lema: "Tú estabas dentro y yo fuera",
    bio: [
      "Las Confesiones empiezan con una frase que se volvió famosa en todo el mundo: el ser humano está hecho de tal manera que nada lo llena del todo. Siempre quiere más: más amor, más verdad, más sentido.",
      "Agustín se observa a sí mismo como nadie antes. Se pregunta por qué roba, por qué llora, por qué ama, por qué recuerda. Descubre que el ser humano es un misterio para sí mismo: «me he convertido en una pregunta para mí».",
      "Su gran descubrimiento es la interioridad: buscaba la verdad y la belleza fuera, en las cosas, y las encontró dentro de sí. Este «giro hacia dentro» marcará a Descartes, a Pascal, a Kierkegaard y a buena parte de la psicología moderna."
    ],
    ideas: [
      "Inquietud: el deseo humano es infinito; ninguna cosa finita lo sacia del todo (Confesiones I 1, 1).",
      "Interioridad: la verdad no se encuentra solo mirando afuera, sino entrando en uno mismo.",
      "El yo como pregunta: el ser humano no se conoce del todo; es un abismo para sí mismo (Confesiones X 33, 50).",
      "Amor y conocimiento: para Agustín, conocemos lo que amamos; «mi peso es mi amor», dice en Confesiones XIII 9, 10."
    ],
    frases: [
      { o: "fecisti nos ad te et inquietum est cor nostrum, donec requiescat in te", l: "la", es: "Nos hiciste para ti, y nuestro corazón está inquieto hasta que descanse en ti.", ref: "Agustín, Confesiones I 1, 1", nota: "Primera página de las Confesiones. Es quizá la frase más citada de toda la literatura latina cristiana.", autor: "Agustín de Hipona" },
      { o: "sero te amavi, pulchritudo tam antiqua et tam nova", l: "la", es: "Tarde te amé, belleza tan antigua y tan nueva.", ref: "Agustín, Confesiones X 27, 38", nota: "Agustín se lamenta de haber tardado tanto en encontrar lo que buscaba.", autor: "Agustín de Hipona" },
      { o: "et ecce intus eras et ego foris", l: "la", es: "Y he aquí que tú estabas dentro, y yo fuera.", ref: "Agustín, Confesiones X 27, 38", nota: "La interioridad: buscaba afuera lo que estaba dentro.", autor: "Agustín de Hipona" },
      { o: "mihi quaestio factus sum", l: "la", es: "Me he convertido en una pregunta para mí mismo.", ref: "Agustín, Confesiones X 33, 50", nota: "Una frase que podría firmar cualquier adolescente… o cualquier filósofo existencialista del siglo XX.", autor: "Agustín de Hipona" }
    ],
    videos: [{ id: "XlhHNs7KM6k", titulo: "¿Por qué no encuentras paz? La filosofía de San Agustín", canal: "Juan Miguel Zunzunegui", idioma: "Español" }],
    curiosidad: "Cuando Agustín describe cómo su amigo de la infancia murió y él sintió que «la mitad de su alma» se iba, está citando a un poeta pagano, Horacio, que dijo lo mismo de Virgilio. Agustín mezcla siempre la Biblia y los clásicos.",
    reflexion: "Agustín dice que nuestro corazón está «inquieto»: siempre quiere más. ¿Te pasa? ¿Hay algo que deseabas mucho y que, cuando lo tuviste, no te llenó tanto como esperabas?",
    quiz: [
      { p: "Completa: «Nuestro corazón está inquieto…»", o: ["…hasta que descanse en ti", "…porque no tiene dinero", "…cuando estudia", "…por culpa del destino"], r: 0, e: "«inquietum est cor nostrum, donec requiescat in te» (Conf. I 1, 1)." },
      { p: "¿Qué significa «et ecce intus eras et ego foris»?", o: ["Tú estabas dentro y yo fuera", "Yo estaba dentro y tú fuera", "Todos estamos fuera", "Nadie está dentro"], r: 0, e: "La interioridad: la verdad estaba dentro de Agustín, pero él la buscaba afuera." },
      { p: "¿Qué quiere decir «mihi quaestio factus sum»?", o: ["Me he convertido en una pregunta para mí mismo", "Ya sé todo sobre mí", "Soy una respuesta", "No me importa nada"], r: 0, e: "Confesiones X 33, 50: el ser humano es un misterio para sí mismo." },
      { p: "¿A qué filósofo moderno influyó mucho el «giro hacia dentro» de Agustín?", o: ["Descartes", "Tales", "Aristóteles", "Demócrito"], r: 0, e: "La búsqueda de la verdad en la propia conciencia reaparece en Descartes." },
      { p: "Para Agustín, ¿qué relación hay entre amor y conocimiento?", o: ["Conocemos lo que amamos: el amor nos mueve", "No tienen relación", "El amor impide conocer", "Solo conocemos lo que odiamos"], r: 0, e: "«Mi peso es mi amor» (Conf. XIII 9, 10): el amor nos lleva hacia algo." }
    ]
  },
  {
    id: "tiempo", seccion: "agustin", quien: "Agustín de Hipona", nombre: "¿Qué es el tiempo?", orig: "quid est ergo tempus?", l: "la", emoji: "⏳",
    fechas: "Confesiones XI", lema: "Si nadie me lo pregunta, lo sé",
    bio: [
      "En el libro XI de las Confesiones, Agustín se hace una pregunta que parece fácil: ¿qué es el tiempo? Todos usamos la palabra a cada rato, pero cuando intentamos explicarla… nos quedamos sin palabras.",
      "El pasado ya no existe. El futuro todavía no existe. Y el presente, si durara, ya no sería tiempo sino eternidad. Entonces, ¿cómo podemos medir el tiempo si casi no existe?",
      "La respuesta de Agustín es genial: el tiempo existe en el alma. Recordamos el pasado (memoria), atendemos al presente (atención) y esperamos el futuro (expectativa). El tiempo es una «distensión» del alma, que se estira hacia atrás y hacia adelante."
    ],
    ideas: [
      "La paradoja del tiempo: lo sabemos mientras nadie nos pregunta; cuando queremos explicarlo, no sabemos (Conf. XI 14, 17).",
      "Tres presentes: presente del pasado (memoria), presente del presente (atención) y presente del futuro (expectativa) (Conf. XI 20, 26).",
      "Distentio animi: el tiempo es como un estiramiento del alma (Conf. XI 26, 33). Por eso una clase aburrida «dura» más que un partido emocionante.",
      "Tiempo y eternidad: Dios no está en el tiempo; para él todo es presente. Boecio desarrollará esta idea un siglo después."
    ],
    frases: [
      { o: "quid est ergo tempus? si nemo ex me quaerat, scio; si quaerenti explicare velim, nescio", l: "la", es: "¿Qué es, entonces, el tiempo? Si nadie me lo pregunta, lo sé; si quiero explicárselo a quien me lo pregunta, no lo sé.", ref: "Agustín, Confesiones XI 14, 17", nota: "Una de las frases más citadas por filósofos y físicos. Bertrand Russell y Wittgenstein la comentaron.", autor: "Agustín de Hipona" },
      { o: "praesens de praeteritis memoria, praesens de praesentibus contuitus, praesens de futuris expectatio", l: "la", es: "El presente del pasado es la memoria; el presente del presente, la atención; el presente del futuro, la expectativa.", ref: "Agustín, Confesiones XI 20, 26", nota: "«Contuitus» es la mirada atenta. El tiempo se vive siempre desde el presente del alma.", autor: "Agustín de Hipona" }
    ],
    videos: [],
    curiosidad: "Muchos físicos citan a Agustín cuando hablan del tiempo. Él también se preguntó qué hacía Dios antes de crear el mundo, y respondió que la pregunta no tiene sentido: no había «antes», porque el tiempo empezó con el mundo (Conf. XI 13, 15).",
    reflexion: "¿Por qué una hora en el celular parece cinco minutos y cinco minutos esperando parecen una hora? Explícalo con la idea de Agustín: memoria, atención y expectativa.",
    quiz: [
      { p: "Completa: «Si nadie me lo pregunta, lo sé; si quiero explicarlo…»", o: ["…no lo sé", "…lo sé mejor", "…lo invento", "…pregunto a otro"], r: 0, e: "Conf. XI 14, 17: «si quaerenti explicare velim, nescio»." },
      { p: "¿Qué es el «presente del pasado» para Agustín?", o: ["La memoria", "La atención", "La expectativa", "La eternidad"], r: 0, e: "Conf. XI 20, 26: «praesens de praeteritis memoria»." },
      { p: "¿Qué es el «presente del futuro»?", o: ["La expectativa", "La memoria", "La historia", "El destino"], r: 0, e: "«praesens de futuris expectatio»." },
      { p: "¿Dónde existe el tiempo, según Agustín?", o: ["En el alma", "Solo en los relojes", "En las estrellas", "No existe en ningún lado"], r: 0, e: "El tiempo es una distensión del alma (distentio animi)." },
      { p: "¿Qué había «antes» de la creación del mundo, según Agustín?", o: ["No había «antes»: el tiempo empezó con el mundo", "Un tiempo vacío infinito", "Otro mundo", "Un gran reloj"], r: 0, e: "Conf. XI 13, 15: sin mundo no hay tiempo, así que no hay «antes»." }
    ]
  },
  {
    id: "mal", seccion: "agustin", quien: "Agustín de Hipona", nombre: "¿De dónde viene el mal?", orig: "privatio boni", l: "la", emoji: "🍐",
    fechas: "Confesiones II, III y VII", lema: "El mal no es una cosa, es una ausencia",
    bio: [
      "A los dieciséis años, Agustín y sus amigos robaron peras de un árbol vecino. No tenían hambre: las tiraron a los cerdos. Muchos años después se pregunta: ¿por qué lo hice? Y responde: por el gusto de hacer lo prohibido.",
      "Durante nueve años creyó a los maniqueos, que decían que el mal es una sustancia, una especie de materia oscura que lucha contra el bien. Así uno podía decir: «no fui yo, fue el mal que hay en mí».",
      "Gracias a los platónicos, Agustín descubre otra respuesta: todo lo que existe es bueno, en cuanto existe. El mal no es una cosa, sino una falta, una privación del bien, como la ceguera es falta de vista. Y el mal moral nace de la voluntad libre que se aparta del bien mayor para preferir uno menor."
    ],
    ideas: [
      "Contra el dualismo maniqueo: no hay dos principios (bien y mal) luchando. Solo hay un principio bueno.",
      "Privatio boni: el mal es privación del bien, como el agujero en una media o la oscuridad, que es falta de luz (Conf. III 7, 12).",
      "Todo lo que es, es bueno: «quaecumque sunt, bona sunt» (Conf. VII 12, 18).",
      "Libre albedrío: el mal moral viene de la voluntad que elige mal. Por eso somos responsables (Sobre el libre albedrío)."
    ],
    frases: [
      { o: "nec ea re volebam frui, quam furto appetebam, sed ipso furto et peccato", l: "la", es: "Y no quería disfrutar de lo que buscaba robando, sino del robo mismo y del pecado.", ref: "Agustín, Confesiones II 4, 9", nota: "El famoso robo de las peras. Cita del CSEL; lo que buscaba era la emoción de lo prohibido.", autor: "Agustín de Hipona" },
      { o: "malum non esse nisi privationem boni", l: "la", es: "El mal no es sino privación del bien.", ref: "Agustín, Confesiones III 7, 12", nota: "La idea viene de los platónicos (Plotino) y será clásica en toda la Edad Media.", autor: "Agustín de Hipona" },
      { o: "ergo quaecumque sunt, bona sunt", l: "la", es: "Luego, todo lo que existe es bueno.", ref: "Agustín, Confesiones VII 12, 18", nota: "En el mismo párrafo concluye que el mal que buscaba «no es una sustancia».", autor: "Agustín de Hipona" },
      { o: "et quaesivi quid esset iniquitas et non inveni substantiam", l: "la", es: "Y busqué qué era la maldad, y no encontré una sustancia.", ref: "Agustín, Confesiones VII 16, 22", nota: "Sigue diciendo que la maldad es la perversión de una voluntad que se aparta de lo más alto.", autor: "Agustín de Hipona" }
    ],
    videos: [],
    curiosidad: "El robo de las peras es una de las páginas más comentadas de la literatura. Agustín dedica casi un libro entero a analizar un robo pequeño, porque descubre algo grande: a veces hacemos el mal solo porque está prohibido, y lo hacemos sobre todo en grupo («solo no lo habría hecho», confiesa en II 8, 16).",
    reflexion: "Agustín confiesa que solo no habría robado las peras: lo hizo por estar con el grupo. ¿Crees que el grupo nos hace hacer cosas que solos no haríamos? ¿Quién es responsable entonces?",
    quiz: [
      { p: "¿Por qué robó Agustín las peras?", o: ["Por el gusto de hacer lo prohibido", "Porque tenía mucha hambre", "Para venderlas", "Para regalárselas a su madre"], r: 0, e: "Conf. II 4, 9: no quería las peras, sino el robo mismo." },
      { p: "¿Qué es el mal según Agustín, después de dejar a los maniqueos?", o: ["Una privación del bien", "Una sustancia oscura", "Un dios malvado", "Una enfermedad física"], r: 0, e: "«malum non esse nisi privationem boni» (Conf. III 7, 12)." },
      { p: "¿Qué ejemplo explica mejor la idea de «privación»?", o: ["La oscuridad es falta de luz", "El fuego quema", "El agua moja", "La piedra pesa"], r: 0, e: "La oscuridad no es una cosa: es ausencia de luz. Así el mal es ausencia de bien." },
      { p: "¿De dónde viene el mal moral para Agustín?", o: ["De la voluntad libre que elige mal", "De las estrellas", "Del cuerpo", "De Dios"], r: 0, e: "Por eso somos responsables de nuestros actos." },
      { p: "¿Qué decían los maniqueos sobre el mal?", o: ["Que es una sustancia que lucha contra el bien", "Que no existe", "Que es una ilusión", "Que es bueno"], r: 0, e: "Era una visión dualista: dos principios enfrentados." }
    ]
  },
  {
    id: "sifallor", seccion: "agustin", quien: "Agustín de Hipona", nombre: "Si me engaño, existo", orig: "si fallor, sum", l: "la", emoji: "🧠",
    fechas: "La ciudad de Dios XI 26 (c. 417)", lema: "Una respuesta a los escépticos",
    bio: [
      "Los escépticos de la Academia (¿te acuerdas de Carnéades y Cicerón en ATARAXÍA?) decían que no podemos estar seguros de nada. Agustín, de joven, casi les cree. En el 386 escribió un libro contra ellos: Contra los académicos.",
      "Su respuesta es brillante: puede que me engañe en muchas cosas, pero hay algo de lo que no puedo dudar. Si me engaño, es porque existo: para engañarse, hay que ser. El que no existe ni siquiera puede equivocarse.",
      "Además, sé que existo, sé que lo sé y amo existir y saberlo. Mil doscientos años después, Descartes dirá «pienso, luego existo». Cuando publicó sus Meditaciones, el filósofo Antoine Arnauld le hizo notar que Agustín había dicho algo muy parecido."
    ],
    ideas: [
      "Certeza indudable: incluso si me equivoco, existo. La duda misma prueba que hay alguien que duda.",
      "Contra el escepticismo: Agustín no niega que nos engañemos a menudo; niega que no podamos saber nada.",
      "Ser, conocer, amar: sé que existo, sé que conozco y amo existir y conocer (De civ. Dei XI 26). Para Agustín, es una huella de la Trinidad en el ser humano.",
      "Antecedente de Descartes: el «si fallor, sum» anticipa el «cogito, ergo sum» (Descartes, Discurso del método, 1637)."
    ],
    frases: [
      { o: "si enim fallor, sum", l: "la", es: "Pues, si me engaño, existo.", ref: "Agustín, La ciudad de Dios XI 26", nota: "Texto del CCSL. Es la respuesta de Agustín al escepticismo académico.", autor: "Agustín de Hipona" },
      { o: "nam qui non est, utique nec falli potest: ac per hoc sum, si fallor", l: "la", es: "Porque quien no existe tampoco puede engañarse; por tanto, existo, si me engaño.", ref: "Agustín, La ciudad de Dios XI 26", nota: "El razonamiento completo: para equivocarse, hay que existir.", autor: "Agustín de Hipona" },
      { o: "nulla in his ueris Academicorum argumenta formido", l: "la", es: "Ante estas verdades no temo ningún argumento de los académicos.", ref: "Agustín, La ciudad de Dios XI 26", nota: "Los «académicos» son los escépticos de la Academia de Platón (Arcesilao, Carnéades). La «u» en «ueris» es la grafía de la edición crítica (v = u).", autor: "Agustín de Hipona" }
    ],
    videos: [],
    curiosidad: "Agustín y Descartes no son los únicos: el filósofo persa Avicena (siglo XI) imaginó a un «hombre volante» que flota en el aire sin tocar nada y aun así sabe que existe. Tres culturas, la misma intuición.",
    reflexion: "Agustín dice que, aunque te equivoques en todo, no puedes dudar de que existes. ¿Te convence? ¿De qué otras cosas crees que no puedes dudar?",
    quiz: [
      { p: "¿Qué significa «si fallor, sum»?", o: ["Si me engaño, existo", "Si caigo, me levanto", "Si dudo, no existo", "Si pienso, me equivoco"], r: 0, e: "La ciudad de Dios XI 26." },
      { p: "¿Contra quiénes argumenta Agustín con esta idea?", o: ["Los escépticos de la Academia", "Los epicúreos", "Los cínicos", "Los maniqueos"], r: 0, e: "«nulla … Academicorum argumenta formido»." },
      { p: "¿Por qué el que se engaña existe?", o: ["Porque quien no existe no puede engañarse", "Porque engañarse es bueno", "Porque Dios lo quiere", "Porque lo dice la ley"], r: 0, e: "«qui non est, utique nec falli potest»." },
      { p: "¿Qué filósofo moderno dijo algo muy parecido 1200 años después?", o: ["Descartes: «pienso, luego existo»", "Kant", "Marx", "Nietzsche"], r: 0, e: "Antoine Arnauld le señaló a Descartes el parecido con Agustín." },
      { p: "Según Agustín, además de saber que existo, sé que…", o: ["Conozco y amo existir y conocer", "Soy inmortal", "Soy perfecto", "Nunca me equivoco"], r: 0, e: "Ser, conocer y amar: una tríada en el ser humano (De civ. Dei XI 26)." }
    ]
  },

  /* ========================= LAS DOS CIUDADES ========================= */
  {
    id: "dosamores", seccion: "ciudad", quien: "Agustín de Hipona", nombre: "Dos amores, dos ciudades", orig: "civitas Dei", l: "la", emoji: "🏙️",
    fechas: "La ciudad de Dios, 413 – 426", lema: "Dime qué amas y te diré a qué ciudad perteneces",
    bio: [
      "En el año 410, el rey visigodo Alarico saqueó Roma. Era la primera vez en ochocientos años que un ejército extranjero entraba en la ciudad. El mundo entero quedó en shock. Muchos paganos dijeron: «Roma cae porque abandonó a sus dioses y se hizo cristiana».",
      "Agustín responde con una obra gigantesca: La ciudad de Dios, 22 libros escritos durante trece años. No es un libro sobre una ciudad de piedra, sino sobre dos formas de vivir mezcladas en toda la historia humana.",
      "La «ciudad terrena» es la de quienes se aman a sí mismos por encima de todo; la «ciudad de Dios», la de quienes aman a Dios y a los demás por encima de sí. Las dos están mezcladas en el mundo, como el trigo y la cizaña, y solo se separarán al final de la historia."
    ],
    ideas: [
      "Filosofía de la historia: Agustín es uno de los primeros en pensar la historia humana como un todo con sentido y dirección.",
      "Dos ciudades = dos amores: lo que define a un pueblo no es su territorio, sino lo que ama (De civ. Dei XIX 24).",
      "La paz como orden: la paz es la «tranquilidad del orden», cuando cada cosa está en su lugar (De civ. Dei XIX 13).",
      "Ninguna ciudad terrena es perfecta: ningún Estado, ni siquiera uno cristiano, es la ciudad de Dios en la tierra."
    ],
    frases: [
      { o: "Fecerunt itaque ciuitates duas amores duo, terrenam scilicet amor sui usque ad contemptum dei", l: "la", es: "Dos amores hicieron dos ciudades: la terrena, el amor de sí hasta el desprecio de Dios…", ref: "Agustín, La ciudad de Dios XIV 28", nota: "Texto del CCSL. Es la frase que resume toda la obra.", autor: "Agustín de Hipona" },
      { o: "caelestem uero amor dei usque ad contemptum sui", l: "la", es: "…y la celestial, el amor de Dios hasta el desprecio de sí.", ref: "Agustín, La ciudad de Dios XIV 28", nota: "«Desprecio de sí» no es odiarse, sino no ponerse uno mismo en el centro de todo.", autor: "Agustín de Hipona" },
      { o: "pax omnium rerum tranquillitas ordinis", l: "la", es: "La paz de todas las cosas es la tranquilidad del orden.", ref: "Agustín, La ciudad de Dios XIX 13", nota: "Una de las definiciones de paz más influyentes de la historia del pensamiento político.", autor: "Agustín de Hipona" },
      { o: "pax hominum ordinata concordia", l: "la", es: "La paz entre los seres humanos es la concordia ordenada.", ref: "Agustín, La ciudad de Dios XIX 13", nota: "Para Agustín, la paz no es solo ausencia de guerra, sino acuerdo justo y ordenado.", autor: "Agustín de Hipona" }
    ],
    videos: [],
    curiosidad: "La definición de paz de Agustín, «tranquillitas ordinis», sigue viva en el pensamiento político y la recoge, por ejemplo, el Catecismo de la Iglesia católica (n. 2304). En Colombia, donde se ha discutido tanto qué es construir paz, la pregunta de Agustín sigue viva: ¿basta con que no haya guerra, o hace falta un orden justo?",
    reflexion: "Agustín dice que una comunidad se define por lo que ama. Si miras lo que tu colegio, tu barrio o tu país más valoran, ¿qué «ciudad» ves? ¿Qué te gustaría que amara más?",
    quiz: [
      { p: "¿Qué hecho histórico llevó a Agustín a escribir La ciudad de Dios?", o: ["El saqueo de Roma por Alarico en el 410", "La muerte de Sócrates", "La caída de Constantinopla", "El descubrimiento de América"], r: 0, e: "Los paganos culpaban al cristianismo; Agustín responde con 22 libros." },
      { p: "¿Qué amor hace la ciudad terrena?", o: ["El amor de sí hasta el desprecio de Dios", "El amor a la patria", "El amor a los animales", "El amor al dinero solamente"], r: 0, e: "De civ. Dei XIV 28: «amor sui usque ad contemptum dei»." },
      { p: "¿Cómo define Agustín la paz de todas las cosas?", o: ["La tranquilidad del orden", "La ausencia de ruido", "El triunfo militar", "La obediencia al emperador"], r: 0, e: "«pax omnium rerum tranquillitas ordinis» (XIX 13)." },
      { p: "¿Están separadas las dos ciudades en este mundo?", o: ["No, están mezcladas hasta el final de la historia", "Sí, una es Roma y otra Jerusalén", "Sí, una es el campo y otra la ciudad", "Solo existe una"], r: 0, e: "Como el trigo y la cizaña: mezcladas hasta el final." },
      { p: "¿Puede un Estado ser la ciudad de Dios en la tierra, según Agustín?", o: ["No, ningún Estado terreno es perfecto", "Sí, el Imperio romano", "Sí, cualquier Estado cristiano", "Sí, si tiene un buen rey"], r: 0, e: "Agustín desconfía de identificar cualquier poder político con lo divino." }
    ]
  },
  {
    id: "justicia", seccion: "ciudad", quien: "Agustín de Hipona", nombre: "El pirata y Alejandro", orig: "magna latrocinia", l: "la", emoji: "🏴‍☠️",
    fechas: "La ciudad de Dios IV 4", lema: "Sin justicia, ¿qué es un reino?",
    bio: [
      "En el libro IV de La ciudad de Dios, Agustín cuenta una anécdota que toma de Cicerón: Alejandro Magno capturó a un pirata y le preguntó con qué derecho infestaba el mar.",
      "El pirata le respondió sin miedo: «Con el mismo derecho que tú infestas el mundo entero. Pero como yo lo hago con un barquito, me llaman ladrón; y como tú lo haces con una gran flota, te llaman emperador».",
      "Agustín saca una conclusión que sigue siendo explosiva: si quitas la justicia, un reino no es más que una gran banda de ladrones. El poder no se justifica por ser grande o fuerte, sino por ser justo. Es una de las raíces de la idea de que el poder debe someterse al derecho."
    ],
    ideas: [
      "Poder y justicia: lo que distingue a un Estado de una banda criminal no es el tamaño, sino la justicia.",
      "Crítica al imperialismo: Agustín no idealiza a Roma; muestra que muchas conquistas fueron robo a gran escala.",
      "Raíz del Estado de derecho: el poder legítimo debe estar limitado por la justicia. Esta intuición atraviesa la historia del derecho hasta las constituciones modernas.",
      "Aplicación hoy: en un Estado social de derecho, como el de la Constitución colombiana de 1991, toda autoridad (también la que sanciona o cobra multas) debe respetar el debido proceso (artículo 29)."
    ],
    frases: [
      { o: "Remota itaque iustitia quid sunt regna nisi magna latrocinia?", l: "la", es: "Si se quita la justicia, ¿qué son los reinos sino grandes bandas de ladrones?", ref: "Agustín, La ciudad de Dios IV 4", nota: "Texto del CCSL. Una de las frases más citadas de la filosofía política.", autor: "Agustín de Hipona" },
      { o: "quia et latrocinia quid sunt nisi parua regna?", l: "la", es: "Porque las bandas de ladrones, ¿qué son sino pequeños reinos?", ref: "Agustín, La ciudad de Dios IV 4", nota: "La comparación funciona en las dos direcciones.", autor: "Agustín de Hipona" },
      { o: "sed quia id ego exiguo nauigio facio, latro uocor; quia tu magna classe, imperator", l: "la", es: "Pero como yo lo hago con un barquito, me llaman ladrón; y como tú lo haces con una gran flota, emperador.", ref: "Agustín, La ciudad de Dios IV 4", nota: "La respuesta del pirata a Alejandro, que Agustín toma de Cicerón (República III).", autor: "Agustín de Hipona" }
    ],
    videos: [{ id: "6_QAJOG0cgk", titulo: "Filosofía política de San Agustín", canal: "El Banquete", idioma: "Español" }],
    curiosidad: "La anécdota del pirata y Alejandro viene del libro III de La República de Cicerón, una obra que se perdió casi entera. Conocemos ese pasaje en gran parte porque Agustín lo citó. ¡Los autores antiguos también salvaban libros al citarlos!",
    reflexion: "Según Agustín, lo que hace legítimo a un poder es la justicia, no la fuerza. ¿Conoces casos (en la historia, en Colombia o en tu vida diaria) donde una autoridad actúe sin justicia? ¿Qué se puede hacer, según el derecho?",
    quiz: [
      { p: "Completa: «Si se quita la justicia, los reinos son…»", o: ["…grandes bandas de ladrones", "…grandes imperios", "…ciudades de Dios", "…democracias"], r: 0, e: "«Remota itaque iustitia quid sunt regna nisi magna latrocinia?»" },
      { p: "¿Qué le respondió el pirata a Alejandro?", o: ["Que hacían lo mismo, pero a distinta escala", "Que se arrepentía", "Que trabajaba para Roma", "Que era inocente"], r: 0, e: "«Como yo lo hago con un barquito, me llaman ladrón; tú, con una flota, emperador»." },
      { p: "¿De qué autor tomó Agustín la anécdota?", o: ["Cicerón", "Platón", "Homero", "Plotino"], r: 0, e: "De La República de Cicerón, libro III." },
      { p: "Según Agustín, ¿qué distingue a un Estado legítimo de una banda?", o: ["La justicia", "El tamaño", "El ejército", "La riqueza"], r: 0, e: "El poder se legitima por la justicia, no por la fuerza." },
      { p: "En Colombia, ¿qué artículo de la Constitución de 1991 garantiza el debido proceso en toda actuación judicial y administrativa?", o: ["El artículo 29", "El artículo 1", "El artículo 100", "El artículo 380"], r: 0, e: "Artículo 29: «El debido proceso se aplicará a toda clase de actuaciones judiciales y administrativas»." }
    ]
  },

  /* ============================== BOECIO ============================== */
  {
    id: "fortuna", seccion: "boecio", quien: "Boecio", nombre: "Boecio y la rueda de la Fortuna", orig: "rota Fortunae", l: "la", emoji: "🎡",
    fechas: "c. 480 – 524/525", lema: "Lo de arriba abajo, lo de abajo arriba",
    bio: [
      "Anicio Manlio Severino Boecio nació en Roma hacia el 480, poco después de la caída del Imperio romano de Occidente (476). Era de una familia noble y muy culto: quería traducir al latín todo Platón y todo Aristóteles. Solo alcanzó a traducir y comentar las obras de lógica de Aristóteles, pero gracias a él la Edad Media aprendió lógica.",
      "Llegó a lo más alto: cónsul en el 510 y «maestro de los oficios» (algo así como jefe de gobierno) del rey ostrogodo Teodorico, en Rávena. Sus dos hijos fueron cónsules a la vez en el 522. Todo le sonreía.",
      "Pero lo acusaron de traición por defender a un senador. Fue encarcelado, probablemente en Pavía, y ejecutado. En la cárcel escribió La consolación de la filosofía: se le aparece la Filosofía como una mujer majestuosa y le enseña que la Fortuna es una rueda que gira sin parar."
    ],
    ideas: [
      "La Fortuna como rueda: los bienes externos (dinero, fama, poder) suben y bajan; quien se sube a la rueda debe aceptar que baje.",
      "Bienes verdaderos y falsos: lo que la Fortuna da, la Fortuna lo quita. Solo lo que es nuestro por dentro (virtud, sabiduría, amor) no se lo lleva.",
      "La Filosofía como médica: igual que en el helenismo, la filosofía cura el alma. Boecio une estoicismo, platonismo y cristianismo.",
      "Prosimetrum: la Consolación alterna prosa (diálogo) y metros (poemas), como una ópera filosófica."
    ],
    frases: [
      { o: "adstitisse mihi supra uerticem uisa est mulier reuerendi admodum uultus", l: "la", es: "Me pareció que sobre mi cabeza se presentaba una mujer de aspecto muy venerable.", ref: "Boecio, Consolación de la filosofía I pr. 1", nota: "Así aparece la Filosofía personificada. La edición digital de Perseus tiene aquí una errata («milli» por «mihi»).", autor: "Boecio" },
      { o: "rotam uolubili orbe uersamus, infima summis summa infimis mutare gaudemus", l: "la", es: "Hacemos girar la rueda en su órbita veloz; nos gusta cambiar lo de abajo por lo de arriba y lo de arriba por lo de abajo.", ref: "Boecio, Consolación de la filosofía II pr. 2", nota: "Habla la Fortuna. La imagen de la «rueda de la Fortuna» llenará la Edad Media: catedrales, manuscritos y los Carmina Burana.", autor: "Boecio" },
      { o: "nam in omni aduersitate fortunae infelicissimum est genus infortunii fuisse felicem", l: "la", es: "Porque en toda adversidad de la fortuna, la desgracia más grande es haber sido feliz.", ref: "Boecio, Consolación de la filosofía II pr. 4", nota: "Dante retomará esta idea en el Infierno (canto V): no hay dolor mayor que recordar el tiempo feliz en la miseria.", autor: "Boecio" },
      { o: "adeo nihil est miserum nisi cum putes", l: "la", es: "Hasta tal punto nada es desdichado sino cuando lo crees así.", ref: "Boecio, Consolación de la filosofía II pr. 4", nota: "Eco de Epicteto: no nos perturban las cosas, sino nuestras opiniones sobre ellas.", autor: "Boecio" }
    ],
    videos: [{ id: "hp9j-TIHf7g", titulo: "«La consolación de la filosofía» de Boecio (resumen)", canal: "palabras desde el sótano", idioma: "Español" }],
    curiosidad: "La famosa canción «O Fortuna» de los Carmina Burana (que suena en tráileres de películas y partidos) viene de poemas medievales sobre la rueda de la Fortuna, una imagen que Boecio hizo famosa. Además, el rey Alfredo de Inglaterra tradujo la Consolación al inglés antiguo, y también lo hicieron Chaucer y la reina Isabel I (en 1593).",
    reflexion: "Boecio pasó de ser el hombre más poderoso de Roma a estar preso. ¿Qué cosas de tu vida podría quitarte «la Fortuna» y cuáles no? ¿En cuáles estás poniendo tu felicidad?",
    quiz: [
      { p: "¿Quién se le aparece a Boecio en la cárcel?", o: ["La Filosofía, como una mujer venerable", "Un ángel", "El emperador", "Sócrates"], r: 0, e: "Consolación I pr. 1: «mulier reuerendi admodum uultus»." },
      { p: "¿Qué imagen usa la Fortuna para describirse?", o: ["Una rueda que gira", "Una escalera", "Un río", "Una balanza"], r: 0, e: "«rotam uolubili orbe uersamus» (II pr. 2)." },
      { p: "¿Qué obras de Aristóteles transmitió Boecio a la Edad Media?", o: ["Las de lógica", "Las de biología", "La Política", "Ninguna"], r: 0, e: "Gracias a Boecio, la Edad Media latina aprendió la lógica aristotélica." },
      { p: "¿Cuál es «la desgracia más grande», según Boecio?", o: ["Haber sido feliz", "Ser pobre", "No tener amigos", "Estar enfermo"], r: 0, e: "II pr. 4: «infelicissimum est genus infortunii fuisse felicem»." },
      { p: "¿Qué es un «prosimetrum»?", o: ["Una obra que alterna prosa y poemas", "Una medida de tiempo", "Un tipo de prisión", "Una rueda"], r: 0, e: "La Consolación alterna prosas y metros." }
    ]
  },
  {
    id: "eternidad", seccion: "boecio", quien: "Boecio", nombre: "Persona, libertad y eternidad", orig: "persona", l: "la", emoji: "♾️",
    fechas: "Consolación V; Contra Eutiques (c. 512)", lema: "Una vida entera, toda a la vez",
    bio: [
      "Boecio no solo escribió la Consolación. En un pequeño tratado teológico dio una definición de «persona» que se usó durante mil años: la persona es una sustancia individual de naturaleza racional. No es una máscara ni un papel: es alguien único que piensa.",
      "La palabra «persona», cuenta Boecio, venía del teatro: era la máscara de los actores en las comedias y tragedias. Con el tiempo pasó a significar lo más propio de cada ser humano. Esa idea será clave en la historia de la dignidad humana.",
      "En el último libro de la Consolación, Boecio enfrenta un problema enorme: si Dios sabe todo lo que voy a hacer, ¿soy libre? Su respuesta: Dios no ve el futuro «antes», sino desde la eternidad, que es un presente total. Como cuando ves a alguien caminar: tu mirada no lo obliga a caminar."
    ],
    ideas: [
      "Persona: «sustancia individual de naturaleza racional» (Contra Eutiques 3). Base de muchas teorías posteriores de la dignidad de la persona.",
      "Eternidad no es tiempo infinito: es poseer toda la vida a la vez, sin antes ni después (Consolación V pr. 6).",
      "Presciencia y libertad: que Dios conozca lo que haré no me obliga a hacerlo, porque lo ve como presente, no como causa.",
      "Puente hacia la Edad Media: Boecio deja a la escolástica el vocabulario y los problemas (universales, persona, eternidad, libertad)."
    ],
    frases: [
      { o: "naturae rationabilis indiuidua substantia", l: "la", es: "Sustancia individual de naturaleza racional.", ref: "Boecio, Contra Eutiques y Nestorio 3", nota: "La definición de persona más influyente de la Edad Media. Tomás de Aquino la comentará siglos después.", autor: "Boecio" },
      { o: "Aeternitas igitur est interminabilis uitae tota simul et perfecta possessio", l: "la", es: "La eternidad es, pues, la posesión total, simultánea y perfecta de una vida sin término.", ref: "Boecio, Consolación de la filosofía V pr. 6", nota: "La definición clásica de eternidad. Compárala con el tiempo de Agustín, que se «estira» entre pasado y futuro.", autor: "Boecio" },
      { o: "O felix hominum genus, si uestros animos amor quo caelum regitur regat", l: "la", es: "¡Oh feliz linaje humano, si el amor que gobierna el cielo gobernara vuestras almas!", ref: "Boecio, Consolación de la filosofía II m. 8", nota: "Final de un poema sobre el amor que une el cosmos. Dante cerrará la Divina comedia con una idea parecida: «el amor que mueve el sol y las demás estrellas».", autor: "Boecio" }
    ],
    videos: [],
    curiosidad: "Boecio es llamado a veces «el último de los romanos y el primero de los escolásticos». Después de él, el saber griego casi desaparece de Occidente durante siglos, y sus libros se copian en todos los monasterios. ¡Fue, durante mucho tiempo, el profesor de lógica de Europa!",
    reflexion: "Boecio define la persona como alguien único que razona. ¿Qué crees que nos hace «personas»? ¿Por qué esa idea es importante para defender los derechos humanos?",
    quiz: [
      { p: "¿Cómo define Boecio a la persona?", o: ["Sustancia individual de naturaleza racional", "Una máscara de teatro", "Un cuerpo con alma animal", "Un ciudadano romano"], r: 0, e: "«naturae rationabilis indiuidua substantia» (Contra Eutiques 3)." },
      { p: "¿De dónde viene la palabra «persona»?", o: ["De la máscara de los actores de teatro", "Del nombre de un dios", "De una ley romana", "Del griego «psyché»"], r: 0, e: "Boecio lo explica: el nombre venía de las máscaras de comedias y tragedias." },
      { p: "¿Qué es la eternidad para Boecio?", o: ["Poseer toda la vida a la vez, sin antes ni después", "Un tiempo muy largo", "El futuro", "La muerte"], r: 0, e: "V pr. 6: «interminabilis uitae tota simul et perfecta possessio»." },
      { p: "Si Dios sabe lo que haré, ¿soy libre según Boecio?", o: ["Sí, porque Dios lo ve como presente, sin obligarme", "No, todo está determinado", "Solo los reyes son libres", "Dios no sabe nada del futuro"], r: 0, e: "Como cuando ves a alguien caminar: tu mirada no lo obliga." },
      { p: "¿Por qué llaman a Boecio «el último de los romanos y el primero de los escolásticos»?", o: ["Porque une la cultura romana antigua con la Edad Media", "Porque fue emperador", "Porque murió el último", "Porque inventó la escuela"], r: 0, e: "Fue un puente: transmitió a la Edad Media la lógica y los problemas filosóficos antiguos." }
    ]
  }
];

const CRONO = [
  { t: "Pablo habla en el Areópago de Atenas", a: 50 }, { t: "Justino es ejecutado en Roma", a: 165 }, { t: "Tertuliano escribe el Apologético", a: 197 },
  { t: "Muere Orígenes, tras la persecución de Decio", a: 254 }, { t: "Edicto de Milán: libertad para los cristianos", a: 313 }, { t: "Concilio de Nicea", a: 325 },
  { t: "Muere Macrina en Anisa", a: 379 }, { t: "Conversión de Agustín en Milán", a: 386 }, { t: "Alarico saquea Roma", a: 410 },
  { t: "Muere Agustín durante el sitio de Hipona", a: 430 }, { t: "Fin del Imperio romano de Occidente", a: 476 }, { t: "Boecio es ejecutado", a: 524 },
  { t: "Justiniano cierra la escuela de Atenas (fecha tradicional)", a: 529 }
];

/* ---------------------- Mapa del Mediterráneo (esquemático) ----------------------
   x, y calculados a partir de longitud y latitud aproximadas: x = (lon+6)/48·100, y = (49−lat)/20·55. */
const LUGARES = [
  { n: "Atenas", x: 61.9, y: 30.3, d: "Pablo habló en el Areópago hacia el año 50. Basilio y Gregorio Nacianceno estudiaron aquí. En el 529, según la tradición, Justiniano cerró su escuela filosófica.", p: "areopago" },
  { n: "Roma y Ostia", x: 38.5, y: 19.5, d: "Justino enseñó y murió aquí. Agustín fue profesor en Roma; en Ostia, junto al mar, vivió con su madre Mónica la experiencia que cuenta en Confesiones IX, poco antes de que ella muriera (387). Boecio nació en Roma.", p: "justino" },
  { n: "Cartago", x: 34.0, y: 33.4, lado: "der", dy: 2.6, d: "Patria de Tertuliano. Agustín estudió y enseñó retórica aquí.", p: "tertuliano" },
  { n: "Hipona y Tagaste", x: 28.7, y: 33.3, lado: "izq", dy: 2.6, d: "Agustín nació en Tagaste (actual Souk Ahras, Argelia) y fue obispo de Hipona (actual Annaba) desde el 395 hasta su muerte en el 430.", p: "agustin" },
  { n: "Milán y Pavía", x: 31.6, y: 9.7, lado: "izq", d: "En Milán, Agustín escuchó a Ambrosio y se convirtió en el 386. En Pavía, según la tradición, estuvo preso Boecio y escribió la Consolación.", p: "agustin" },
  { n: "Rávena", x: 37.9, y: 12.7, d: "Capital del rey ostrogodo Teodorico, a quien sirvió Boecio como magister officiorum.", p: "fortuna" },
  { n: "Alejandría", x: 74.8, y: 49.0, lado: "izq", d: "Ciudad de la Biblioteca y de la escuela cristiana de Clemente y Orígenes.", p: "alejandria" },
  { n: "Cesarea de Capadocia", x: 86.4, y: 28.3, lado: "izq", dy: -2.6, d: "Actual Kayseri (Turquía). Ciudad natal de Macrina y Basilio, del que fue obispo.", p: "macrina" },
  { n: "Flavia Neápolis", x: 85.9, y: 46.1, lado: "izq", d: "Actual Nablus (Palestina), en Samaria. Ciudad natal de Justino.", p: "justino" }
];

const NIVELES = [
  { xp: 0, nombre: "Corazón inquieto" },
  { xp: 80, nombre: "Oyente del Areópago" },
  { xp: 200, nombre: "Catecúmeno de la razón" },
  { xp: 380, nombre: "Copista del scriptorium" },
  { xp: 600, nombre: "Lector de códices" },
  { xp: 880, nombre: "Apologista" },
  { xp: 1200, nombre: "Ciudadano de las dos ciudades" },
  { xp: 1600, nombre: "Discípulo de la Filosofía" },
  { xp: 2100, nombre: "Padre (o Madre) de la Iglesia" }
];

const INSIGNIAS = [
  { id: "primer_paso", emoji: "🏛️", nombre: "Subiste al Areópago", desc: "Completa la estación «Pablo en el Areópago»." },
  { id: "encuentro", emoji: "⚔️", nombre: "Entre Atenas y Jerusalén", desc: "Completa las 3 estaciones de Atenas y Jerusalén.", seccion: "encuentro" },
  { id: "oriente", emoji: "📚", nombre: "Escuela de Alejandría", desc: "Completa las estaciones de Alejandría y Capadocia.", seccion: "oriente" },
  { id: "agustiniano", emoji: "❤️‍🔥", nombre: "Corazón de Agustín", desc: "Completa las 5 estaciones de Agustín.", seccion: "agustin" },
  { id: "ciudadano", emoji: "🏙️", nombre: "Ciudadano de las dos ciudades", desc: "Completa las 2 estaciones de La ciudad de Dios.", seccion: "ciudad" },
  { id: "boeciano", emoji: "🎡", nombre: "Consolado por la Filosofía", desc: "Completa las 2 estaciones de Boecio.", seccion: "boecio" },
  { id: "atenas", emoji: "🏛️", nombre: "Puente entre fe y razón", desc: "Logra 80 % o más en «¿Atenas o Jerusalén?»." },
  { id: "tiempo", emoji: "⏳", nombre: "Medidor del alma", desc: "Logra 80 % o más en «¿Qué es el tiempo?»." },
  { id: "privatio", emoji: "🕳️", nombre: "Cazador de sombras", desc: "Logra 80 % o más en «¿Cosa o ausencia?»." },
  { id: "amores", emoji: "💞", nombre: "Lector de corazones", desc: "Logra 80 % o más en «Dos amores»." },
  { id: "rueda", emoji: "🎡", nombre: "Más fuerte que la Fortuna", desc: "Logra 80 % o más en «La rueda de la Fortuna»." },
  { id: "pirata", emoji: "🏴‍☠️", nombre: "Juez justo", desc: "Logra 80 % o más en «¿Reino o banda?»." },
  { id: "fallor", emoji: "🧠", nombre: "Si fallor, sum", desc: "Ordena sin errores el argumento contra los escépticos." },
  { id: "pensador", emoji: "🖋️", nombre: "Confesiones propias", desc: "Escribe 3 reflexiones." },
  { id: "quien", emoji: "🗣️", nombre: "Oído de copista", desc: "Acierta 8 de 10 en «¿Quién lo dijo?»." },
  { id: "cronos", emoji: "📅", nombre: "Cronista", desc: "Ordena una línea del tiempo sin errores." },
  { id: "lexico", emoji: "📖", nombre: "Políglota de los Padres", desc: "Aprende todas las palabras del glosario." },
  { id: "todos", emoji: "🌹", nombre: "Rosetón encendido", desc: "Completa las 14 estaciones." },
  { id: "examen", emoji: "⛪", nombre: "Maestro del scriptorium", desc: "Logra 80 % o más en el Examen del códice." }
];

const FUENTES = [
  { t: "Agustín, Confesiones. Texto latino y comentario de James J. O'Donnell (Oxford University Press, 1992), en línea.", u: "https://www.asu.edu/lib/jod/conf/text1.html" },
  { t: "Agustín, Confessiones (CSEL 33) y De civitate Dei (CCSL 47-48), en la Bibliothek der Kirchenväter, Universidad de Friburgo (Suiza).", u: "https://bkv.unifr.ch/" },
  { t: "Boecio, De consolatione philosophiae y Contra Eutychen et Nestorium. Texto latino: PerseusDL.", u: "https://github.com/PerseusDL/canonical-latinLit/tree/master/data/stoa0058" },
  { t: "Tertuliano, Apologeticum, De praescriptione haereticorum, Ad Scapulam, De carne Christi. Texto latino: PerseusDL.", u: "https://github.com/PerseusDL/canonical-latinLit/tree/master/data/stoa0275" },
  { t: "Hechos de los Apóstoles, Justino (Apologías) y Clemente de Alejandría (Stromata). Texto griego: PerseusDL y First1KGreek.", u: "https://github.com/PerseusDL/canonical-greekLit" },
  { t: "Gregorio de Nisa, Vida de Macrina y Sobre el alma y la resurrección (citados en resumen; no se cotejó el texto griego)." },
  { t: "Peter Brown, Agustín de Hipona, Acento (la biografía clásica)." },
  { t: "Étienne Gilson, La filosofía en la Edad Media, Gredos (visión de conjunto de la patrística a la escolástica)." },
  { t: "Henry Chadwick, Boecio: la consolación de la música, la lógica, la teología y la filosofía, Oxford (estudio de referencia)." },
  { t: "Pierre Hadot, ¿Qué es la filosofía antigua?, FCE (el paso de la filosofía antigua al cristianismo)." },
  { t: "Stanford Encyclopedia of Philosophy: Saint Augustine, Boethius, Gregory of Nyssa (artículos de acceso libre).", u: "https://plato.stanford.edu/" }
];

/* ---------------------- Glosario: latín y griego ---------------------- */
const GLOSARIO = [
  { o: "ἄγνωστος", l: "grc", t: "ágnōstos", lee: "ÁG-nōs-tos", lit: "Desconocido", def: "Lo que no se conoce. Pablo lo vio en un altar de Atenas «al dios desconocido».", ref: "Hechos 17, 23", hoy: "Un agnóstico dice que no se puede saber si Dios existe.", deriv: ["agnóstico", "diagnóstico"], quien: "encuentro" },
  { o: "λόγος σπερματικός", l: "grc", t: "lógos spermatikós", lee: "LÓ-gos sper-ma-ti-KÓS", lit: "Razón que siembra", def: "Para Justino, la razón divina siembra semillas de verdad en todos los seres humanos y culturas.", ref: "Justino, II Apología 13", hoy: "Pensar que en culturas muy distintas hay verdades valiosas.", deriv: ["esperma", "lógica"], quien: "encuentro" },
  { o: "ἀπολογία", l: "grc", t: "apología", lee: "a-po-lo-GÍ-a", lit: "Discurso de defensa", def: "Defensa razonada ante un tribunal o ante la opinión pública. Justino y Tertuliano escriben apologías del cristianismo.", ref: "Justino, I y II Apología; Tertuliano, Apologético", hoy: "Hoy «apología» puede ser elogio; en origen era defensa.", deriv: ["apología", "apologista", "apologético"], quien: "encuentro" },
  { o: "μάρτυς", l: "grc", t: "mártys", lee: "MÁR-tys", lit: "Testigo", def: "Quien da testimonio de lo que cree, incluso con su vida.", ref: "Actas del martirio de Justino", hoy: "Un testigo en un juicio también «da testimonio».", deriv: ["mártir", "martirio"], quien: "encuentro" },
  { o: "Trinitas", l: "la", t: "Trīnitās", lee: "TRI-ni-tas", lit: "Grupo de tres, trinidad", def: "Palabra fijada por Tertuliano en latín para hablar de un solo Dios en tres personas.", ref: "Tertuliano, Contra Práxeas", hoy: "Muchas palabras de la teología latina las acuñó Tertuliano.", deriv: ["trinidad", "trino"], quien: "encuentro" },
  { o: "libertas religionis", l: "la", t: "lībertās religiōnis", lee: "LI-ber-tas re-li-gi-O-nis", lit: "Libertad de religión", def: "Tertuliano defiende que nadie puede ser obligado a dar culto: la religión debe aceptarse libremente.", ref: "Tertuliano, Apologético 24, 6; A Escápula 2", hoy: "Artículo 19 de la Constitución de Colombia: se garantiza la libertad de cultos.", deriv: ["libertad", "religión"], quien: "encuentro" },
  { o: "παιδαγωγός", l: "grc", t: "paidagōgós", lee: "pai-da-gō-GÓS", lit: "El que conduce al niño", def: "Esclavo que acompañaba al niño a la escuela. Clemente compara la filosofía con un pedagogo hacia la verdad.", ref: "Clemente, Stromata I 5, 28; El Pedagogo", hoy: "Tus profes son, literalmente, tus «pedagogos».", deriv: ["pedagogo", "pedagogía"], quien: "oriente" },
  { o: "ἀλληγορία", l: "grc", t: "allēgoría", lee: "a-llē-go-RÍ-a", lit: "Decir otra cosa", def: "Lectura que busca un sentido profundo detrás del literal. Orígenes la usa para leer la Biblia.", ref: "Orígenes, Sobre los principios IV", hoy: "Cuando entiendes que una película de zombis habla en realidad del consumismo.", deriv: ["alegoría", "alegórico"], quien: "oriente" },
  { o: "ἀποκατάστασις", l: "grc", t: "apokatástasis", lee: "a-po-ka-TÁS-ta-sis", lit: "Restauración", def: "Idea atribuida a Orígenes de que al final todo será restaurado en el bien. Fue condenada en el 553.", ref: "Orígenes, Sobre los principios", hoy: "La esperanza de que al final todo se arreglará.", deriv: [], quien: "oriente" },
  { o: "φιλοσοφία", l: "grc", t: "philosophía", lee: "phi-lo-so-PHÍ-a", lit: "Amor a la sabiduría", def: "Para Justino, Clemente y los Capadocios (como Macrina), no solo teoría sino una forma de vida orientada a la verdad.", ref: "Gregorio de Nisa, Vida de Macrina", hoy: "La filosofía no es solo una materia: es una manera de vivir pensando.", deriv: ["filosofía", "filósofo"], quien: "oriente" },
  { o: "confessio", l: "la", t: "cōnfessiō", lee: "con-FES-si-o", lit: "Confesión, reconocimiento", def: "Para Agustín: reconocer los propios errores y, a la vez, alabar a Dios. Título de su autobiografía.", ref: "Agustín, Confesiones", hoy: "Escribir un diario sincero es una pequeña «confessio».", deriv: ["confesión", "confesar"], quien: "agustin" },
  { o: "cor inquietum", l: "la", t: "cor inquiētum", lee: "COR in-qui-E-tum", lit: "Corazón inquieto", def: "El deseo humano que nada finito sacia del todo.", ref: "Agustín, Confesiones I 1, 1", hoy: "Esa sensación de «quiero algo más» aunque lo tengas todo.", deriv: ["inquieto", "inquietud", "cordial"], quien: "agustin" },
  { o: "memoria", l: "la", t: "memoria", lee: "ME-mo-ri-a", lit: "Memoria", def: "Para Agustín, un «palacio» inmenso del alma y el «presente del pasado».", ref: "Agustín, Confesiones X 8, 12; XI 20, 26", hoy: "Tu galería de fotos es una memoria externa; Agustín hablaba de la interior.", deriv: ["memoria", "memorizar", "memorial"], quien: "agustin" },
  { o: "distentio animi", l: "la", t: "distentiō animī", lee: "dis-TEN-ti-o A-ni-mi", lit: "Estiramiento del alma", def: "Definición agustiniana del tiempo: el alma se extiende hacia el pasado (memoria) y el futuro (expectativa).", ref: "Agustín, Confesiones XI 26, 33", hoy: "Por eso el tiempo «vuela» cuando te diviertes y «se arrastra» cuando esperas.", deriv: ["distensión"], quien: "agustin" },
  { o: "privatio boni", l: "la", t: "prīvātiō bonī", lee: "pri-VA-ti-o BO-ni", lit: "Privación del bien", def: "El mal no es una cosa, sino la falta de un bien que debería estar.", ref: "Agustín, Confesiones III 7, 12", hoy: "Un hueco en la carretera no es «algo»: es falta de carretera.", deriv: ["privación", "privar"], quien: "agustin" },
  { o: "liberum arbitrium", l: "la", t: "līberum arbitrium", lee: "LI-be-rum ar-BI-tri-um", lit: "Libre juicio", def: "Capacidad de la voluntad de elegir. Para Agustín, origen del mal moral y base de la responsabilidad.", ref: "Agustín, Sobre el libre albedrío", hoy: "Decir «el grupo me obligó» no borra tu libre albedrío.", deriv: ["albedrío", "arbitrio", "árbitro"], quien: "agustin" },
  { o: "si fallor, sum", l: "la", t: "sī fallor, sum", lee: "si FAL-lor SUM", lit: "Si me engaño, existo", def: "Argumento de Agustín contra los escépticos: el que se engaña existe.", ref: "Agustín, La ciudad de Dios XI 26", hoy: "Aunque dudes de todo, hay alguien que duda: tú.", deriv: ["falla", "falaz", "falible"], quien: "agustin" },
  { o: "civitas", l: "la", t: "cīvitās", lee: "CI-vi-tas", lit: "Ciudadanía, ciudad", def: "Comunidad de personas unidas por lo que aman. Agustín distingue la ciudad terrena y la ciudad de Dios.", ref: "Agustín, La ciudad de Dios XIV 28; XIX 24", hoy: "Las «competencias ciudadanas» que ves en el colegio vienen de esta palabra.", deriv: ["ciudad", "ciudadano", "civil", "civismo"], quien: "ciudad" },
  { o: "pax", l: "la", t: "pāx", lee: "PAKS", lit: "Paz, acuerdo", def: "«Tranquilidad del orden»: no solo ausencia de guerra, sino orden justo y concordia.", ref: "Agustín, La ciudad de Dios XIX 13", hoy: "Construir paz no es solo dejar de pelear, sino arreglar lo injusto.", deriv: ["paz", "pacífico", "pacto"], quien: "ciudad" },
  { o: "ordo", l: "la", t: "ōrdō", lee: "OR-do", lit: "Orden, fila", def: "Disposición que da a cada cosa su lugar. Base de la definición agustiniana de paz.", ref: "Agustín, La ciudad de Dios XIX 13", hoy: "«Ordenar» tu cuarto es dar a cada cosa su lugar.", deriv: ["orden", "ordenar", "ordinario"], quien: "ciudad" },
  { o: "iustitia", l: "la", t: "iūstitia", lee: "ius-TI-ti-a", lit: "Justicia", def: "Lo que distingue a un reino de una banda de ladrones. Sin ella, el poder no es legítimo.", ref: "Agustín, La ciudad de Dios IV 4; XIX 21", hoy: "La «Jurisdicción», el «juez» y lo «justo» vienen de ius, el derecho.", deriv: ["justicia", "justo", "ajustar"], quien: "ciudad" },
  { o: "latrocinium", l: "la", t: "latrōcinium", lee: "la-tro-CI-ni-um", lit: "Bandolerismo, robo organizado", def: "Banda de ladrones. Agustín compara un reino sin justicia con un gran latrocinio.", ref: "Agustín, La ciudad de Dios IV 4", hoy: "Cuando alguien abusa del poder, decimos que es un «robo».", deriv: ["latrocinio", "ladrón"], quien: "ciudad" },
  { o: "Fortuna", l: "la", t: "Fortūna", lee: "for-TU-na", lit: "Suerte, azar", def: "Diosa romana del azar. En Boecio, una rueda que sube y baja los bienes externos.", ref: "Boecio, Consolación II pr. 2", hoy: "«Fortuna» es también riqueza: lo que la suerte da y quita.", deriv: ["fortuna", "afortunado", "infortunio"], quien: "boecio" },
  { o: "consolatio", l: "la", t: "cōnsōlātiō", lee: "con-so-LA-ti-o", lit: "Consuelo", def: "Género antiguo de textos que consuelan en la desgracia. Boecio escribe la más famosa.", ref: "Boecio, Consolación de la filosofía", hoy: "El «premio de consolación» es lo que recibes cuando no ganas.", deriv: ["consolación", "consuelo"], quien: "boecio" },
  { o: "persona", l: "la", t: "persōna", lee: "per-SO-na", lit: "Máscara de teatro", def: "Para Boecio, «sustancia individual de naturaleza racional»: alguien único que piensa.", ref: "Boecio, Contra Eutiques y Nestorio 3", hoy: "La Constitución protege la «dignidad humana» de toda persona.", deriv: ["persona", "personal", "personaje", "personalidad"], quien: "boecio" },
  { o: "aeternitas", l: "la", t: "aeternitās", lee: "ae-TER-ni-tas", lit: "Eternidad", def: "Posesión total, simultánea y perfecta de una vida sin término: no un tiempo muy largo, sino un presente pleno.", ref: "Boecio, Consolación V pr. 6", hoy: "Cuando un momento feliz se siente «eterno», sin antes ni después.", deriv: ["eternidad", "eterno"], quien: "boecio" },
  { o: "providentia", l: "la", t: "prōvidentia", lee: "pro-vi-DEN-ti-a", lit: "Ver antes, previsión", def: "El plan con que Dios gobierna todo. Boecio discute si es compatible con la libertad humana.", ref: "Boecio, Consolación IV pr. 6; V", hoy: "«Ser previsivo» es pensar antes en lo que puede pasar.", deriv: ["providencia", "prever", "proveedor"], quien: "boecio" }
];
