/* ==========================================================================
   SOSPECHA · Los maestros de la sospecha y sus vecinos (c. 1818-1939) — contenidos
   --------------------------------------------------------------------------
   El nombre viene del filósofo francés Paul Ricoeur (De l'interprétation,
   1965), que llamó a Marx, Nietzsche y Freud «maestros de la sospecha»:
   enseñaron a desconfiar de lo que la conciencia cree de sí misma.
   Textos cotejados (fuente en línea indicada en cada nota):
   · Schopenhauer, El mundo como voluntad y representación I (§ 1, § 57):
     Projekt Gutenberg-DE.
   · Feuerbach, La esencia del cristianismo, cap. 2: Projekt Gutenberg-DE.
   · Marx, Manuscritos de 1844 y Tesis sobre Feuerbach: marxists.org (alemán);
     Prólogo de 1859: Projekt Gutenberg-DE; Manifiesto: marxists.org (alemán);
     Introducción a la Crítica de la filosofía del derecho de Hegel: solo la
     versión inglesa de marxists.org.
   · Nietzsche, La gaya ciencia § 125 y Así habló Zaratustra (Prólogo):
     Projekt Gutenberg-DE; Genealogía de la moral I § 10: edición de 1887 en
     austria-forum.org.
   · Freud, Nuevas lecciones, lección 31: Projekt Gutenberg-DE.
   Lo que no pudimos cotejar (Kierkegaard en danés, Flora Tristán, El
   nacimiento de la tragedia, la «vía regia» de Freud, El malestar en la
   cultura) se da como RESUMEN en español (l: "es").
   Las traducciones son versiones didácticas propias.
   ========================================================================== */

const SECCIONES = {
  individuo:   { nombre: "Expediente A: el individuo", color: "#2f5d8a", lema: "Ni la razón ni el sistema lo explican todo" },
  sociedad:    { nombre: "Expediente B: la sociedad", color: "#c0392b", lema: "Sospechar de la economía y del poder" },
  valores:     { nombre: "Expediente C: los valores", color: "#7b2d5b", lema: "Sospechar de la moral" },
  inconsciente:{ nombre: "Expediente D: el inconsciente", color: "#1f7a6d", lema: "Sospechar de la propia conciencia" }
};

const PARADAS = [
  /* ============================ EXPEDIENTE A: EL INDIVIDUO ============================ */
  {
    id: "schopenhauer", seccion: "individuo", quien: "Arthur Schopenhauer", nombre: "Schopenhauer: el mundo es voluntad", orig: "Die Welt als Wille und Vorstellung", l: "de", emoji: "🌊",
    fechas: "1788 – 1860", lema: "Detrás de todo, un querer ciego",
    bio: [
      "Arthur Schopenhauer nació en Danzig, hijo de un rico comerciante y de Johanna Schopenhauer, una novelista exitosa que tenía un salón literario en Weimar al que iba Goethe. Su padre quería que fuera comerciante; tras su muerte, Arthur se dedicó a la filosofía.",
      "En 1819 publicó El mundo como voluntad y representación. Empieza con Kant: el mundo, tal como lo conocemos, es mi representación, construida por mi mente. Pero, ¿qué hay detrás? Schopenhauer responde: la voluntad, una fuerza ciega, sin meta, que se manifiesta en todo, desde la gravedad hasta el hambre y el deseo humano.",
      "Desafió a Hegel: en Berlín puso sus clases a la misma hora que las de él… y casi nadie fue. Vivió retirado en Fráncfort con sus perros de raza poodle. Fue el primer gran filósofo europeo que estudió con admiración las Upanishads de la India y el budismo. La fama le llegó en la vejez."
    ],
    ideas: [
      "Representación: el mundo que vemos depende de las formas de nuestra mente (herencia de Kant).",
      "Voluntad: la esencia de todo es un impulso ciego e irracional, no la razón.",
      "Primacía del deseo: no queremos algo porque lo pensamos bueno; lo pensamos bueno porque lo queremos.",
      "Diálogo intercultural: abrió la filosofía europea al pensamiento de la India."
    ],
    frases: [
      { o: "»Die Welt ist meine Vorstellung:« – dies ist eine Wahrheit, welche in Beziehung auf jedes lebende und erkennende Wesen gilt;", l: "de", es: "«El mundo es mi representación»: esta es una verdad que vale para todo ser que vive y conoce…", ref: "Schopenhauer, El mundo como voluntad y representación I, § 1 (1819)", nota: "Cotejado con Projekt Gutenberg-DE. Es la primera frase del libro.", autor: "Schopenhauer" },
      { o: "Die Welt als Wille und Vorstellung, § 18", l: "es", es: "Cada acto verdadero de la voluntad es inmediatamente también un movimiento del cuerpo.", ref: "Schopenhauer, El mundo como voluntad y representación I, § 18 (resumen)", nota: "Paráfrasis fiel. No la cotejamos aquí con el texto alemán." }
    ],
    videos: [],
    curiosidad: "Schopenhauer tuvo varios perros de raza poodle a lo largo de su vida, y a uno lo llamó Atma, palabra sánscrita que se suele traducir como «alma» o «sí mismo». ¡Hasta su perro tenía nombre de filosofía india!",
    reflexion: "Schopenhauer dice que primero queremos y después buscamos razones. Piensa en tu última compra o en una discusión: ¿decidiste con la razón o con el deseo… y luego te justificaste?",
    quiz: [
      { p: "¿Cuál es la primera frase de la gran obra de Schopenhauer?", o: ["«El mundo es mi representación»", "«Dios ha muerto»", "«Pienso, luego existo»", "«Lo verdadero es el todo»"], r: 0, e: "§ 1 (1819)." },
      { p: "¿Qué hay detrás de la representación, según él?", o: ["La voluntad, una fuerza ciega", "La razón", "Dios", "La nada"], r: 0, e: "Se manifiesta en toda la naturaleza." },
      { p: "¿Qué pasó cuando dio clases en Berlín a la hora de Hegel?", o: ["Casi nadie fue", "Se llenó el aula", "Hegel lo felicitó", "Lo expulsaron"], r: 0, e: "Hegel era la estrella." },
      { p: "¿Qué tradiciones de Asia estudió con admiración?", o: ["Las Upanishads y el budismo", "El confucianismo y el sintoísmo", "Ninguna", "El islam"], r: 0, e: "Fue pionero en Europa." },
      { p: "¿Qué tiene primacía para Schopenhauer?", o: ["El deseo y la voluntad sobre la razón", "La razón sobre todo", "La lógica", "El Estado"], r: 0, e: "Queremos y luego justificamos." }
    ]
  },
  {
    id: "pendulo", seccion: "individuo", quien: "Arthur Schopenhauer", nombre: "Entre el dolor y el aburrimiento", orig: "Pendel", l: "de", emoji: "🎻",
    fechas: "1819", lema: "La música, la compasión y la calma",
    bio: [
      "Si todo es voluntad, la vida es deseo sin fin. Cuando deseamos algo y no lo tenemos, sufrimos. Cuando lo conseguimos, la satisfacción dura poco y llega el aburrimiento… hasta el siguiente deseo. Por eso Schopenhauer es llamado el gran filósofo del pesimismo.",
      "Pero propone tres salidas. El arte, y sobre todo la música, que según él expresa directamente la voluntad y nos libera un momento del deseo propio. La compasión, porque al sentir el dolor ajeno descubrimos que todos somos manifestaciones de la misma voluntad: la compasión es la base de la moral. Y la negación de la voluntad, el camino de los ascetas y santos, que él comparaba con el budismo.",
      "Su influencia fue enorme en artistas: Wagner, Tolstói, Thomas Mann, Borges. Y en filósofos: Nietzsche lo llamó su «educador», y Freud reconoció que Schopenhauer había anticipado ideas sobre el inconsciente y la sexualidad."
    ],
    ideas: [
      "Pesimismo: la vida oscila entre el sufrimiento del deseo y el aburrimiento de la satisfacción.",
      "La música como lenguaje de la voluntad: el arte más profundo.",
      "Compasión (Mitleid): fundamento de la moral; incluye a los animales.",
      "Influencia: Wagner, Nietzsche, Freud, Borges… y la idea de que no somos dueños de nuestro querer."
    ],
    frases: [
      { o: "Sein Leben schwingt also, gleich einem Pendel, hin und her, zwischen dem Schmerz und der Langenweile,", l: "de", es: "Su vida oscila, pues, como un péndulo, de un lado a otro, entre el dolor y el aburrimiento…", ref: "Schopenhauer, El mundo como voluntad y representación I, § 57 (1819)", nota: "Cotejado con Projekt Gutenberg-DE. «Langenweile» es la grafía de la época de «Langeweile».", autor: "Schopenhauer" },
      { o: "Preisschrift über die Grundlage der Moral", l: "es", es: "La compasión con los animales está tan unida a la bondad de carácter que quien es cruel con ellos no puede ser un buen hombre.", ref: "Schopenhauer, Sobre el fundamento de la moral, § 19 (1840) (resumen)", nota: "Paráfrasis fiel. No la cotejamos aquí con el texto alemán." }
    ],
    videos: [],
    curiosidad: "En 1854 Richard Wagner le envió a Schopenhauer el libreto de El anillo del nibelungo con una dedicatoria de admiración. Schopenhauer, poco amigo de la música de Wagner, prefería a Rossini y a Mozart. Años después, el joven Nietzsche se hizo amigo de Wagner gracias a su admiración común por Schopenhauer.",
    reflexion: "¿Te ha pasado que deseas mucho algo y, cuando lo tienes, pronto te aburre? ¿Qué cosas en tu vida escapan a ese péndulo (la música, la amistad, ayudar a otros…)?",
    quiz: [
      { p: "¿Entre qué dos polos oscila la vida, según el § 57?", o: ["El dolor y el aburrimiento", "La risa y el llanto", "El día y la noche", "La razón y la fe"], r: 0, e: "Como un péndulo." },
      { p: "¿Qué arte expresa directamente la voluntad, según Schopenhauer?", o: ["La música", "La arquitectura", "La pintura", "El teatro"], r: 0, e: "Por eso fascinó a Wagner." },
      { p: "¿Qué es la base de la moral para él?", o: ["La compasión", "El deber", "La utilidad", "La ley"], r: 0, e: "Sentir el dolor ajeno como propio." },
      { p: "¿Incluye Schopenhauer a los animales en la compasión?", o: ["Sí: quien es cruel con ellos no es bueno", "No", "Solo a los perros", "No habla de ellos"], r: 0, e: "Fue pionero de la ética animal." },
      { p: "¿Qué compositor le envió con admiración el libreto de El anillo del nibelungo?", o: ["Richard Wagner", "Mozart", "Beethoven", "Bach"], r: 0, e: "En 1854." }
    ]
  },
  {
    id: "kierkegaard", seccion: "individuo", quien: "Søren Kierkegaard", nombre: "Kierkegaard: ¿o esto o aquello?", orig: "Enten – Eller", l: "es", emoji: "🔀",
    fechas: "1813 – 1855", lema: "Elegir es elegirse",
    bio: [
      "Søren Kierkegaard vivió casi toda su vida en Copenhague. Hijo de un comerciante muy religioso y melancólico, estudió teología. En 1840 se comprometió con Regine Olsen, pero al año rompió el compromiso. Nunca dio del todo sus razones; ese amor marcó toda su obra.",
      "Contra Hegel, que lo explicaba todo en un gran sistema, Kierkegaard defendió al individuo concreto, que tiene que decidir su vida. Ningún sistema puede decidir por ti. Escribió con seudónimos (Víctor Eremita, Johannes de Silentio, Vigilius Haufniensis…) para mostrar diferentes formas de vida desde dentro.",
      "En O lo uno o lo otro (1843) y otras obras describe tres estadios de la existencia: el estético, de quien vive buscando placer y novedad y huye del aburrimiento; el ético, de quien asume compromisos y responsabilidades; y el religioso, de quien se relaciona personalmente con Dios por la fe. Pasar de uno a otro no es un razonamiento: es un salto."
    ],
    ideas: [
      "El individuo: la verdad que importa es la que puedo vivir y por la que puedo morir.",
      "Estadios de la existencia: estético, ético y religioso.",
      "Elección: al elegir, me elijo a mí mismo; no elegir también es elegir.",
      "Comunicación indirecta: escribir con seudónimos para que el lector piense por sí mismo. Padre del existencialismo."
    ],
    frases: [
      { o: "Journalen JJ:167 (1843)", l: "es", es: "Es muy cierto lo que dice la filosofía: que la vida debe comprenderse hacia atrás. Pero se olvida la otra frase: que debe vivirse hacia adelante.", ref: "Kierkegaard, Diarios, JJ:167 (1843) (resumen)", nota: "Traducción de un pasaje muy citado. No logramos abrir el texto danés en la edición crítica (SKS); se da como resumen." },
      { o: "Gilleleje, 1. August 1835", l: "es", es: "Se trata de encontrar una verdad que sea verdad para mí, de encontrar la idea por la que quiero vivir y morir.", ref: "Kierkegaard, apunte de Gilleleje, 1 de agosto de 1835 (resumen)", nota: "Paráfrasis fiel de un apunte de juventud. No la cotejamos aquí con el texto danés." }
    ],
    videos: [],
    curiosidad: "Kierkegaard caminaba tanto por Copenhague, charlando con todo el mundo, que la gente lo veía como un ocioso. En 1846 la revista satírica El Corsario lo ridiculizó con caricaturas de sus pantalones desiguales, y los niños le gritaban por la calle. Él lo vivió como una prueba de la soledad del individuo frente a la multitud.",
    reflexion: "Piensa en una decisión importante que tengas que tomar (carrera, amistad, pareja). ¿Puede alguien, o algún sistema, decidir por ti? ¿En cuál de los tres estadios de Kierkegaard estás viviendo hoy?",
    quiz: [
      { p: "¿Contra qué filósofo escribió Kierkegaard?", o: ["Hegel y su sistema", "Platón", "Marx", "Freud"], r: 0, e: "Defendió al individuo concreto." },
      { p: "¿Cuáles son los tres estadios de la existencia?", o: ["Estético, ético y religioso", "Niño, joven y adulto", "Sensible, racional y absoluto", "Feudal, burgués y socialista"], r: 0, e: "Se pasa de uno a otro por un salto." },
      { p: "¿Por qué usaba seudónimos?", o: ["Para mostrar formas de vida desde dentro y que el lector piense por sí mismo", "Porque lo perseguía la policía", "Por timidez", "Para vender más"], r: 0, e: "La comunicación indirecta." },
      { p: "¿Con quién rompió su compromiso?", o: ["Regine Olsen", "Lou Salomé", "Caroline Schlegel", "Flora Tristán"], r: 0, e: "1841." },
      { p: "Según Kierkegaard, la vida se comprende hacia atrás, pero…", o: ["…se vive hacia adelante", "…se olvida", "…no importa", "…se repite"], r: 0, e: "Diarios, 1843." }
    ]
  },
  {
    id: "angustia", seccion: "individuo", quien: "Søren Kierkegaard", nombre: "La angustia y el salto de la fe", orig: "Frygt og Bæven", l: "es", emoji: "⛰️",
    fechas: "1843 – 1849", lema: "La angustia es el vértigo de la libertad",
    bio: [
      "En Temor y temblor (1843), firmado por «Johannes de Silentio», Kierkegaard medita sobre Abraham, a quien Dios pide sacrificar a su hijo Isaac. ¿Cómo entender a alguien que obedece algo que la ética universal prohíbe? Para Kierkegaard, la fe no es una creencia cómoda: es una paradoja que no se puede explicar con razones, un riesgo absoluto.",
      "En El concepto de la angustia (1844) analiza un sentimiento muy humano: la angustia. No es miedo a algo concreto, sino la experiencia de la propia libertad: ante mí se abren posibilidades, y eso da vértigo. Como quien mira al abismo y siente a la vez temor y atracción.",
      "En La enfermedad mortal (1849) habla de la desesperación: no querer ser uno mismo, o querer serlo a la fuerza, sin fundamento. Sus ideas inspiraron en el siglo XX a Heidegger, Sartre, Camus… y también a la teología y la psicología."
    ],
    ideas: [
      "Angustia: el vértigo ante la posibilidad y la libertad.",
      "Desesperación: la «enfermedad mortal» de no ser verdaderamente uno mismo.",
      "Fe: un salto personal, no una conclusión lógica.",
      "Crítica a la cristiandad oficial: al final de su vida atacó a la Iglesia danesa por volver la fe cómoda y burocrática."
    ],
    frases: [
      { o: "Begrebet Angest", l: "es", es: "La angustia es el vértigo de la libertad.", ref: "Kierkegaard, El concepto de la angustia, cap. II (1844) (resumen)", nota: "Traducción de una fórmula muy citada. No la cotejamos aquí con el texto danés." },
      { o: "Sygdommen til Døden", l: "es", es: "La desesperación es la enfermedad mortal: no querer ser uno mismo, o querer serlo desesperadamente.", ref: "Kierkegaard, La enfermedad mortal (1849) (resumen)", nota: "Resumen de la tesis central. No lo cotejamos aquí con el texto danés." }
    ],
    videos: [],
    curiosidad: "Kierkegaard murió en 1855, a los 42 años, después de desplomarse en la calle. En su diario escribió que le gustaría que en su tumba dijera solo «Aquel individuo». Su vida entera fue una defensa de la persona singular frente a la multitud.",
    reflexion: "¿Has sentido alguna vez ese vértigo ante una elección en la que todo dependía de ti? ¿Era miedo o era libertad? ¿Se pueden separar?",
    quiz: [
      { p: "¿Qué es la angustia para Kierkegaard?", o: ["El vértigo de la libertad", "El miedo a un perro", "Una enfermedad física", "Un pecado"], r: 0, e: "El concepto de la angustia (1844)." },
      { p: "¿Sobre qué personaje bíblico medita Temor y temblor?", o: ["Abraham", "Moisés", "David", "Job"], r: 0, e: "El sacrificio de Isaac." },
      { p: "¿Qué es la fe para Kierkegaard?", o: ["Un salto personal y paradójico", "Una demostración lógica", "Una costumbre", "Una ley del Estado"], r: 0, e: "Un riesgo absoluto." },
      { p: "¿Qué es la «enfermedad mortal»?", o: ["La desesperación", "La tuberculosis", "La muerte", "La tristeza pasajera"], r: 0, e: "1849." },
      { p: "¿A qué pensadores del siglo XX inspiró?", o: ["Heidegger, Sartre y Camus", "Platón y Aristóteles", "Kant y Hume", "Ninguno"], r: 0, e: "Lo verás en EXISTENCIA." }
    ]
  },

  /* ============================ EXPEDIENTE B: LA SOCIEDAD ============================ */
  {
    id: "feuerbach", seccion: "sociedad", quien: "Ludwig Feuerbach", nombre: "Feuerbach: los dioses son espejos", orig: "Das Wesen des Christentums", l: "de", emoji: "🪞",
    fechas: "1804 – 1872", lema: "La teología es antropología",
    bio: [
      "Ludwig Feuerbach fue alumno de Hegel en Berlín, pero pronto se convirtió en uno de los «jóvenes hegelianos» que lo criticaban. En 1841 publicó La esencia del cristianismo, un libro que causó conmoción.",
      "Su tesis: los seres humanos proyectan en Dios sus propias cualidades más altas (el amor, la sabiduría, la bondad), pero las colocan fuera de sí, en un ser separado. Así se empobrecen: todo lo bueno se le atribuye a Dios y al ser humano le queda la miseria. Por eso dice que la teología, el estudio de Dios, es en realidad antropología, el estudio del ser humano.",
      "Para Feuerbach el remedio es que la humanidad recupere lo que proyectó: amar al ser humano concreto, con cuerpo y sentidos. El joven Marx lo leyó con entusiasmo, pero luego le reprochó quedarse en la teoría y no ver las condiciones sociales que producen esas proyecciones."
    ],
    ideas: [
      "Proyección: Dios como imagen idealizada de la esencia humana.",
      "Alienación religiosa: el ser humano se separa de sus propias capacidades.",
      "Humanismo materialista: volver al ser humano concreto, sensible, con cuerpo.",
      "Puente hacia Marx: de la crítica de la religión a la crítica de la sociedad."
    ],
    frases: [
      { o: "Das Bewußtsein Gottes ist das Selbstbewußtsein des Menschen, die Erkenntnis Gottes die Selbsterkenntnis des Menschen.", l: "de", es: "La conciencia de Dios es la autoconciencia del ser humano; el conocimiento de Dios, el autoconocimiento del ser humano.", ref: "Feuerbach, La esencia del cristianismo, cap. 2 (1841)", nota: "Cotejado con Projekt Gutenberg-DE.", autor: "Feuerbach" },
      { o: "Zur Kritik der Hegelschen Rechtsphilosophie, Einleitung (1844)", l: "es", es: "La religión es el suspiro de la criatura oprimida, el corazón de un mundo sin corazón… Es el opio del pueblo.", ref: "Marx, Introducción a la Crítica de la filosofía del derecho de Hegel (1844) (resumen)", nota: "Traducción cotejada solo con la versión inglesa de marxists.org. Ojo: Marx no dice solo «opio»; también llama a la religión «suspiro» y «corazón»." }
    ],
    videos: [],
    curiosidad: "A Feuerbach se le atribuye el juego de palabras «Der Mensch ist, was er isst»: el ser humano es lo que come (en alemán «ist» y «isst» suenan igual). Lo escribió en una reseña de 1850 sobre un libro de química de la alimentación, ¡no en un libro de cocina!",
    reflexion: "Feuerbach dice que proyectamos nuestros ideales fuera de nosotros. ¿Pasa eso hoy con los famosos, los influencers o los equipos de fútbol? ¿Qué cualidades tuyas «entregas» a otros?",
    quiz: [
      { p: "¿De quién fue alumno Feuerbach?", o: ["De Hegel", "De Kant", "De Marx", "De Nietzsche"], r: 0, e: "Luego fue un «joven hegeliano» crítico." },
      { p: "¿Qué hace el ser humano con sus cualidades, según Feuerbach?", o: ["Las proyecta en Dios", "Las esconde", "Las vende", "Las olvida"], r: 0, e: "La proyección religiosa." },
      { p: "Para Feuerbach, la teología es en realidad…", o: ["Antropología", "Astronomía", "Economía", "Política"], r: 0, e: "El estudio del ser humano." },
      { p: "¿Qué completa la famosa frase de Marx sobre la religión además de «opio»?", o: ["«Suspiro de la criatura oprimida» y «corazón de un mundo sin corazón»", "«Mentira de los curas»", "«Cuento para niños»", "Nada más"], r: 0, e: "Leer la cita completa cambia su sentido." },
      { p: "¿Qué le reprochó Marx a Feuerbach?", o: ["Quedarse en la teoría y no ver las condiciones sociales", "Ser religioso", "Escribir poco", "Ser pobre"], r: 0, e: "Tesis sobre Feuerbach (1845)." }
    ]
  },
  {
    id: "alienacion", seccion: "sociedad", quien: "Karl Marx", nombre: "Marx: el trabajo alienado", orig: "Ökonomisch-philosophische Manuskripte", l: "de", emoji: "⚙️",
    fechas: "1818 – 1883 · Manuscritos de 1844", lema: "Cuanto más produce, más pobre es",
    bio: [
      "Karl Marx nació en Tréveris (Renania) en una familia de origen judío. Estudió derecho y filosofía en Bonn y Berlín, donde se unió a los jóvenes hegelianos. Fue periodista; sus artículos críticos le valieron la censura y el exilio: París, Bruselas y, desde 1849, Londres, donde vivió con su esposa Jenny von Westphalen y sus hijos, a menudo en la pobreza. Su amigo Friedrich Engels, hijo de un industrial, lo ayudó económicamente toda la vida.",
      "En París, en 1844, escribió unos cuadernos que solo se publicaron en 1932: los Manuscritos económico-filosóficos. Allí aparece su concepto de trabajo alienado (enajenado). En el capitalismo, el obrero produce objetos que no le pertenecen, hace un trabajo que no elige y que lo agota, y se separa de los demás, que se vuelven competidores.",
      "Lo más humano, el trabajo creativo con el que transformamos el mundo (¿recuerdas el esclavo de Hegel?), se convierte en algo ajeno y hostil. El obrero solo se siente él mismo fuera del trabajo."
    ],
    ideas: [
      "Alienación del producto: lo que el obrero produce le pertenece a otro y lo domina.",
      "Alienación de la actividad: el trabajo se vuelve forzado, un simple medio para sobrevivir.",
      "Alienación de la especie y de los otros: perdemos nuestra capacidad creativa y nos enfrentamos entre nosotros.",
      "Herencia: el concepto se usa hoy para pensar el trabajo precario, las plataformas digitales o el agotamiento."
    ],
    frases: [
      { o: "Der Arbeiter wird um so ärmer, je mehr Reichtum er produziert, je mehr seine Produktion an Macht und Umfang zunimmt.", l: "de", es: "El obrero se vuelve tanto más pobre cuanta más riqueza produce, cuanto más crece su producción en poder y volumen.", ref: "Marx, Manuscritos económico-filosóficos (1844), «El trabajo enajenado»", nota: "Cotejado con marxists.org (alemán), donde la transcripción trae la errata «Arbeiten» por «Arbeiter».", autor: "Marx" },
      { o: "Der Arbeiter fühlt sich daher erst außer der Arbeit bei sich und in der Arbeit außer sich.", l: "de", es: "Por eso el obrero solo se siente en sí mismo fuera del trabajo, y en el trabajo se siente fuera de sí.", ref: "Marx, Manuscritos económico-filosóficos (1844), «El trabajo enajenado»", nota: "Cotejado con la misma fuente.", autor: "Marx" }
    ],
    videos: [],
    curiosidad: "Marx escribió El capital en la sala de lectura del Museo Británico de Londres, adonde iba casi a diario durante años. Sufría de forúnculos dolorosos y le escribió a Engels que la burguesía se acordaría de ellos.",
    reflexion: "¿Has hecho algún trabajo (o tarea escolar) en el que te sentiste «fuera de ti»? ¿Y alguno en el que te sentiste tú mismo? ¿Qué diferencia hay entre los dos?",
    quiz: [
      { p: "¿Dónde nació Marx?", o: ["En Tréveris", "En Berlín", "En Londres", "En Moscú"], r: 0, e: "En Renania, 1818." },
      { p: "¿Cuándo se publicaron los Manuscritos de 1844?", o: ["En 1932", "En 1844", "En 1848", "Nunca"], r: 0, e: "Casi 90 años después." },
      { p: "Según Marx, cuanta más riqueza produce el obrero…", o: ["…más pobre se vuelve", "…más rico es", "…más descansa", "…menos trabaja"], r: 0, e: "La paradoja del trabajo alienado." },
      { p: "¿Dónde se siente el obrero él mismo?", o: ["Fuera del trabajo", "En la fábrica", "En el banco", "En ningún lado"], r: 0, e: "Y en el trabajo, fuera de sí." },
      { p: "¿Quién ayudó económicamente a Marx toda su vida?", o: ["Friedrich Engels", "Hegel", "Feuerbach", "El rey de Prusia"], r: 0, e: "Hijo de un industrial textil." }
    ]
  },
  {
    id: "historia", seccion: "sociedad", quien: "Karl Marx y Friedrich Engels", nombre: "Lucha de clases y materialismo histórico", orig: "Manifest der Kommunistischen Partei", l: "de", emoji: "📕",
    fechas: "1845 – 1867", lema: "No basta interpretar el mundo",
    bio: [
      "En 1845 Marx anotó once tesis breves contra Feuerbach. La última se volvió famosa: los filósofos solo han interpretado el mundo; de lo que se trata es de transformarlo. Es la respuesta directa a la lechuza de Minerva de Hegel.",
      "Con Engels desarrolló el materialismo histórico: no son las ideas las que mueven la historia, sino la forma en que los seres humanos producen su vida (la base económica). Sobre esa base se levantan el derecho, la política, la religión y las ideas (la superestructura). Las ideas dominantes de una época suelen ser las de la clase dominante: eso es la ideología.",
      "En el Manifiesto del Partido Comunista (1848), Marx y Engels afirmaron que la historia es la historia de la lucha de clases: amos y esclavos, señores y siervos, burgueses y proletarios. En El capital (1867) analizó cómo el capitalismo extrae plusvalía del trabajo. Sus ideas inspiraron movimientos obreros, sindicatos y revoluciones, y también regímenes autoritarios que se dijeron marxistas: por eso hay que leerlo con cuidado y espíritu crítico."
    ],
    ideas: [
      "Materialismo histórico: la economía (cómo producimos) condiciona la vida social y las ideas.",
      "Ideología: ideas que presentan como natural y universal lo que favorece a una clase.",
      "Lucha de clases: motor de la historia según el Manifiesto.",
      "Debate: sus críticos señalan errores de predicción y los crímenes de regímenes que se dijeron marxistas; sus lectores rescatan su crítica de la explotación."
    ],
    frases: [
      { o: "Die Philosophen haben die Welt nur verschieden interpretiert, es kömmt drauf an, sie zu verändern.", l: "de", es: "Los filósofos solo han interpretado el mundo de diversas maneras; de lo que se trata es de transformarlo.", ref: "Marx, Tesis sobre Feuerbach, tesis 11 (1845)", nota: "Cotejado con marxists.org (versión original de Marx). «kömmt» es grafía antigua de «kommt».", autor: "Marx" },
      { o: "Es ist nicht das Bewußtsein der Menschen, das ihr Sein, sondern umgekehrt ihr gesellschaftliches Sein, das ihr Bewußtsein bestimmt.", l: "de", es: "No es la conciencia de los seres humanos lo que determina su ser, sino, al contrario, su ser social lo que determina su conciencia.", ref: "Marx, Contribución a la crítica de la economía política, Prólogo (1859)", nota: "Cotejado con Projekt Gutenberg-DE.", autor: "Marx" },
      { o: "Die Geschichte aller bisherigen Gesellschaft ist die Geschichte von Klassenkämpfen.", l: "de", es: "La historia de toda sociedad hasta nuestros días es la historia de luchas de clases.", ref: "Marx y Engels, Manifiesto del Partido Comunista, cap. I (1848)", nota: "Cotejado con marxists.org (alemán).", autor: "Marx y Engels" }
    ],
    videos: [],
    curiosidad: "La tesis 11 está grabada en el vestíbulo de la Universidad Humboldt de Berlín, donde estudió Marx. Y Engels, que publicó las tesis en 1888, retocó el texto de su amigo: añadió un «pero» antes de «de lo que se trata».",
    reflexion: "¿Crees que la economía de tu familia o de tu barrio influye en lo que piensas, en lo que esperas de la vida o en lo que te parece «normal»? Da un ejemplo.",
    quiz: [
      { p: "¿Qué dice la tesis 11 sobre Feuerbach?", o: ["Que no basta interpretar el mundo: hay que transformarlo", "Que hay que contemplar el mundo", "Que el mundo es representación", "Que Dios ha muerto"], r: 0, e: "1845." },
      { p: "Según el Prólogo de 1859, ¿qué determina la conciencia?", o: ["El ser social", "Las ideas", "Dios", "El clima"], r: 0, e: "Materialismo histórico." },
      { p: "¿Qué es la historia según el Manifiesto?", o: ["La historia de luchas de clases", "La historia de los reyes", "El progreso del espíritu", "Una repetición eterna"], r: 0, e: "1848." },
      { p: "¿Qué es la ideología en Marx?", o: ["Ideas que presentan como natural lo que favorece a una clase", "Cualquier idea", "Una ciencia exacta", "Un partido político"], r: 0, e: "Las ideas dominantes son las de la clase dominante." },
      { p: "¿Por qué hay que leer a Marx con espíritu crítico?", o: ["Porque hubo errores de predicción y regímenes autoritarios que se dijeron marxistas", "Porque está prohibido", "Porque es aburrido", "No hace falta"], r: 0, e: "Leer, comprender y evaluar." }
    ]
  },
  {
    id: "tristan", seccion: "sociedad", quien: "Flora Tristán", nombre: "Flora Tristán: la paria que unió a los obreros", orig: "L'Union ouvrière", l: "es", emoji: "✊",
    fechas: "1803 – 1844", lema: "La mujer es la proletaria del proletario",
    bio: [
      "Flora Tristán nació en París, hija de un militar peruano de familia noble de Arequipa y de una madre francesa. Al morir su padre, como el matrimonio no era reconocido en Francia, la familia quedó en la pobreza. Trabajó como obrera colorista y se casó joven con un hombre violento, del que huyó con sus hijos. En aquella Francia el divorcio estaba prohibido.",
      "En 1833 viajó a Perú para reclamar su herencia. No la obtuvo, pero escribió Peregrinaciones de una paria (1838), donde describe la sociedad peruana tras la independencia, la esclavitud y el papel de las mujeres de Lima. Su esposo intentó matarla de un disparo en 1838 y fue condenado.",
      "En La Unión obrera (1843), cinco años antes del Manifiesto de Marx, propuso que los trabajadores de todos los oficios y países se unieran en una gran unión internacional, y que la emancipación de los obreros fuera inseparable de la de las mujeres. Recorrió Francia dando conferencias en fábricas y murió agotada en Burdeos en 1844. Fue la abuela del pintor Paul Gauguin."
    ],
    ideas: [
      "Unión obrera internacional: una idea pionera, anterior al Manifiesto.",
      "Feminismo obrero: la mujer trabajadora sufre una doble opresión.",
      "Educación de las mujeres como condición de la emancipación de todos.",
      "Puente con América Latina: vínculo entre el socialismo europeo y el Perú republicano."
    ],
    frases: [
      { o: "L'Union ouvrière (1843)", l: "es", es: "El hombre más oprimido puede oprimir a otro ser, que es su mujer: ella es la proletaria del proletario mismo.", ref: "Flora Tristán, La Unión obrera (1843) (resumen)", nota: "Traducción de una frase muy citada. No logramos cotejarla en el texto francés ni en la edición española en línea; se da como resumen." },
      { o: "L'Union ouvrière (1843)", l: "es", es: "Obreros: constituyan una unión compacta, sólida e indisoluble de todos los trabajadores.", ref: "Flora Tristán, La Unión obrera (1843) (resumen)", nota: "Paráfrasis de su llamado central. No la cotejamos aquí con el texto francés." }
    ],
    videos: [],
    curiosidad: "El escritor peruano Mario Vargas Llosa contó la vida de Flora Tristán y la de su nieto Paul Gauguin en la novela El paraíso en la otra esquina (2003). ¡Abuela y nieto buscaron, cada uno a su manera, un mundo mejor!",
    reflexion: "Flora Tristán dice que la mujer obrera sufre dos veces la opresión. ¿Ves hoy desigualdades que se suman (por ser mujer, pobre, migrante, indígena o afrodescendiente)? ¿Cómo se podrían enfrentar juntas?",
    quiz: [
      { p: "¿De dónde era el padre de Flora Tristán?", o: ["De Arequipa, Perú", "De Bogotá", "De Madrid", "De Londres"], r: 0, e: "Un militar de familia noble." },
      { p: "¿Qué libro escribió sobre su viaje a Perú?", o: ["Peregrinaciones de una paria", "El capital", "Cosmos", "La Unión obrera"], r: 0, e: "1838." },
      { p: "¿Qué propuso en La Unión obrera (1843)?", o: ["Unir a los trabajadores de todos los oficios y países", "Volver a la monarquía", "Cerrar las fábricas", "Prohibir los sindicatos"], r: 0, e: "Cinco años antes del Manifiesto." },
      { p: "¿Qué relación pensaba Flora entre obreros y mujeres?", o: ["Su emancipación es inseparable", "No tienen relación", "Las mujeres no deben trabajar", "Los obreros deben mandar a las mujeres"], r: 0, e: "Feminismo obrero." },
      { p: "¿De qué pintor fue abuela?", o: ["Paul Gauguin", "Picasso", "Van Gogh", "Botero"], r: 0, e: "Lo cuenta Vargas Llosa." }
    ]
  },

  /* ============================ EXPEDIENTE C: LOS VALORES ============================ */
  {
    id: "tragedia", seccion: "valores", quien: "Friedrich Nietzsche", nombre: "Nietzsche: Apolo y Dioniso", orig: "Die Geburt der Tragödie", l: "es", emoji: "🍇",
    fechas: "1844 – 1900 · El nacimiento de la tragedia, 1872", lema: "La vida como obra de arte",
    bio: [
      "Friedrich Nietzsche nació en Röcken (Sajonia), hijo de un pastor protestante que murió cuando él tenía 4 años. Fue un estudiante brillante de filología clásica, y a los 24 años ya era profesor en la Universidad de Basilea, en Suiza, sin haber terminado el doctorado.",
      "Admiraba a Schopenhauer y al compositor Richard Wagner. En su primer libro, El nacimiento de la tragedia (1872), dice que la tragedia griega nació de la unión de dos fuerzas: lo apolíneo (por Apolo), que es forma, medida, claridad y sueño; y lo dionisíaco (por Dioniso), que es embriaguez, música, desmesura y unión con la vida.",
      "Según Nietzsche, Sócrates y su confianza en la razón mataron la tragedia: quisieron explicarlo todo con conceptos y perdieron la fuerza dionisíaca. Los filólogos de su tiempo criticaron duramente el libro. Una enfermedad le obligó a dejar la cátedra en 1879; desde entonces vivió como un viajero solitario entre Suiza, Italia y el sur de Francia, escribiendo sin parar."
    ],
    ideas: [
      "Lo apolíneo: forma, orden, medida, individualidad.",
      "Lo dionisíaco: embriaguez, música, desbordamiento, unión con la vida.",
      "Crítica a Sócrates: el exceso de racionalismo empobrece la vida.",
      "Justificación estética: para Nietzsche, el arte nos permite decir sí a la vida, incluso a su dolor."
    ],
    frases: [
      { o: "Die Geburt der Tragödie, § 5", l: "es", es: "Solo como fenómeno estético están eternamente justificados la existencia y el mundo.", ref: "Nietzsche, El nacimiento de la tragedia, § 5 (1872) (resumen)", nota: "Traducción de una frase muy citada. No la cotejamos aquí con el texto alemán." },
      { o: "Götzen-Dämmerung, Sprüche 33", l: "es", es: "Sin música, la vida sería un error.", ref: "Nietzsche, Crepúsculo de los ídolos, «Sentencias», 33 (1889) (resumen)", nota: "Traducción de un aforismo muy citado. No lo cotejamos aquí con el texto alemán." }
    ],
    videos: [],
    curiosidad: "Nietzsche también componía música: escribió canciones y piezas para piano. Mandó una a Hans von Bülow, un famoso director de orquesta, que le respondió con dureza que era lo más extremo y antimusical que había visto en mucho tiempo.",
    reflexion: "Piensa en una fiesta, un concierto o un partido: ¿cuándo predomina lo apolíneo (orden, reglas) y cuándo lo dionisíaco (euforia, desborde)? ¿Necesitamos los dos?",
    quiz: [
      { p: "¿A qué edad fue Nietzsche profesor en Basilea?", o: ["A los 24 años", "A los 50", "A los 35", "Nunca lo fue"], r: 0, e: "Sin terminar el doctorado." },
      { p: "¿Qué representa lo apolíneo?", o: ["Forma, medida y claridad", "Embriaguez y desmesura", "Dinero", "Guerra"], r: 0, e: "Por Apolo." },
      { p: "¿Qué representa lo dionisíaco?", o: ["Embriaguez, música y desbordamiento", "Orden y medida", "Cálculo", "Silencio"], r: 0, e: "Por Dioniso." },
      { p: "¿A quién culpa Nietzsche de la muerte de la tragedia?", o: ["A Sócrates y su racionalismo", "A Homero", "A los romanos", "A Wagner"], r: 0, e: "El nacimiento de la tragedia." },
      { p: "¿Qué compositor admiró el joven Nietzsche?", o: ["Richard Wagner", "Mozart", "Bach", "Beethoven"], r: 0, e: "Luego rompió con él." }
    ]
  },
  {
    id: "muerte", seccion: "valores", quien: "Friedrich Nietzsche", nombre: "«Dios ha muerto»", orig: "Die fröhliche Wissenschaft", l: "de", emoji: "🏮",
    fechas: "La gaya ciencia, 1882", lema: "¿Y ahora qué?",
    bio: [
      "En La gaya ciencia (1882), Nietzsche cuenta la historia de un «loco» que enciende una linterna en pleno día y corre al mercado gritando: «¡Busco a Dios!». La gente, que no cree, se ríe de él. Entonces el loco grita: Dios ha muerto, y nosotros lo hemos matado.",
      "No es una frase de burla. Nietzsche describe un acontecimiento cultural: la sociedad europea moderna, con su ciencia y su forma de vida, ya no vive de verdad según la fe que dice tener. Pero no se da cuenta de lo que eso significa: si Dios ya no es el fundamento, ¿qué sostiene los valores, la moral, el sentido de la vida?",
      "El peligro es el nihilismo: la sensación de que nada vale, de que todo da igual. Nietzsche no celebra el nihilismo: quiere superarlo. La pregunta que deja abierta es enorme: ¿podemos crear nosotros nuevos valores?"
    ],
    ideas: [
      "La muerte de Dios: diagnóstico cultural del fin de un fundamento absoluto para los valores.",
      "Nihilismo: la experiencia de que los valores supremos se desvalorizan.",
      "Perspectivismo: no hay hechos, solo interpretaciones (otra idea célebre que Nietzsche desarrolla en sus apuntes).",
      "Responsabilidad: si no hay un fundamento dado, debemos hacernos cargo de crear sentido."
    ],
    frases: [
      { o: "Gott ist todt! Gott bleibt todt! Und wir haben ihn getödtet!", l: "de", es: "¡Dios ha muerto! ¡Dios sigue muerto! ¡Y nosotros lo hemos matado!", ref: "Nietzsche, La gaya ciencia, § 125, «El loco» (1882)", nota: "Cotejado con Projekt Gutenberg-DE, que conserva la grafía antigua «todt», «getödtet».", autor: "Nietzsche" },
      { o: "Die fröhliche Wissenschaft, § 125", l: "es", es: "Vengo demasiado pronto: este acontecimiento enorme todavía está en camino.", ref: "Nietzsche, La gaya ciencia, § 125 (resumen)", nota: "Paráfrasis del final del aforismo. No la cotejamos aquí con el texto alemán." }
    ],
    videos: [],
    curiosidad: "El loco de Nietzsche enciende una linterna en pleno día, igual que Diógenes el cínico, que según la tradición buscaba con una lámpara «un ser humano». ¿Recuerdas a Diógenes en la app ATARAXÍA? Nietzsche era filólogo clásico y conocía bien esa anécdota.",
    reflexion: "Si nadie te dijera qué está bien y qué está mal, ¿de dónde sacarías tus valores? ¿Crees que tu generación vive algún tipo de nihilismo (todo da igual)? ¿Cómo se supera?",
    quiz: [
      { p: "¿Quién grita «Dios ha muerto» en La gaya ciencia?", o: ["Un loco con una linterna en el mercado", "Zaratustra", "Sócrates", "Un sacerdote"], r: 0, e: "§ 125." },
      { p: "¿Es la frase una simple burla?", o: ["No: es un diagnóstico de la cultura moderna", "Sí, es un chiste", "Es una amenaza", "Es una oración"], r: 0, e: "Un acontecimiento cultural." },
      { p: "¿Qué es el nihilismo?", o: ["La sensación de que nada vale", "Una religión", "Un partido", "Un tipo de música"], r: 0, e: "Los valores supremos se desvalorizan." },
      { p: "¿Qué quiere Nietzsche frente al nihilismo?", o: ["Superarlo creando nuevos valores", "Celebrarlo", "Ignorarlo", "Prohibirlo"], r: 0, e: "La gran pregunta." },
      { p: "¿A qué filósofo antiguo recuerda la linterna en pleno día?", o: ["Diógenes el cínico", "Platón", "Tales", "Epicuro"], r: 0, e: "Buscaba «un ser humano»." }
    ]
  },
  {
    id: "genealogia", seccion: "valores", quien: "Friedrich Nietzsche", nombre: "Genealogía: ¿de dónde vienen el bien y el mal?", orig: "Zur Genealogie der Moral", l: "de", emoji: "🔬",
    fechas: "1887", lema: "Los valores también tienen historia",
    bio: [
      "Nietzsche hizo una pregunta incómoda: ¿y si nuestros valores morales (humildad, obediencia, compasión) no hubieran caído del cielo, sino que tuvieran una historia, con intereses y emociones detrás? A ese método de investigar el origen de los valores lo llamó genealogía.",
      "En La genealogía de la moral (1887) contrapone dos tipos de moral. La moral de los señores, de los fuertes, que llaman «bueno» a lo que afirma la vida: fuerza, salud, orgullo. Y la moral de los esclavos, de los débiles, que nace del resentimiento: como no pueden vencer al fuerte, lo llaman «malo» y se llaman «buenos» a sí mismos.",
      "Nietzsche llama a esto «rebelión de los esclavos en la moral». Su análisis es provocador y discutible, y fue manipulado después por ideologías que despreciaban a los débiles. Pero su método, preguntar qué intereses hay detrás de lo que llamamos bueno, influyó en Freud, en Foucault y en toda la crítica cultural."
    ],
    ideas: [
      "Genealogía: investigar el origen histórico y psicológico de los valores.",
      "Resentimiento: el rencor del débil que se convierte en creador de valores.",
      "Moral de señores y moral de esclavos: dos formas de valorar.",
      "Cuidado: su lenguaje sobre «fuertes» y «débiles» fue usado para justificar violencias que él no defendió; su hermana Elisabeth, antisemita, manipuló sus escritos."
    ],
    frases: [
      { o: "Der Sklavenaufstand in der Moral beginnt damit, dass das Ressentiment selbst schöpferisch wird und Werthe gebiert:", l: "de", es: "La rebelión de los esclavos en la moral comienza cuando el resentimiento mismo se vuelve creador y engendra valores…", ref: "Nietzsche, La genealogía de la moral, tratado I, § 10 (1887)", nota: "Cotejado con la edición de 1887 en austria-forum.org («Werthe» es grafía antigua de «Werte»).", autor: "Nietzsche" },
      { o: "Zur Genealogie der Moral, Vorrede § 6", l: "es", es: "Necesitamos una crítica de los valores morales: hay que poner en cuestión el valor mismo de esos valores.", ref: "Nietzsche, La genealogía de la moral, Prólogo, § 6 (resumen)", nota: "Paráfrasis fiel. No la cotejamos aquí con el texto alemán." }
    ],
    videos: [],
    curiosidad: "Nietzsche rompió con Wagner, entre otras razones, por el antisemitismo del compositor, y escribió que los antisemitas le parecían despreciables. Pero su hermana Elisabeth, casada con un antisemita, editó sus papeles a su manera y luego recibió a Hitler en el archivo Nietzsche. Por eso hay que leer las ediciones críticas.",
    reflexion: "Elige un valor que te enseñaron (obedecer, ser humilde, no llorar, competir). Hazle una «genealogía»: ¿de dónde viene? ¿A quién beneficia? ¿Lo conservas después de pensarlo?",
    quiz: [
      { p: "¿Qué es la genealogía para Nietzsche?", o: ["Investigar el origen histórico y psicológico de los valores", "Estudiar los árboles familiares", "Una rama de la biología", "Una religión"], r: 0, e: "1887." },
      { p: "¿Qué sentimiento crea, según él, la moral de los esclavos?", o: ["El resentimiento", "La alegría", "El aburrimiento", "La compasión"], r: 0, e: "Tratado I, § 10." },
      { p: "¿Qué llama «bueno» la moral de los señores?", o: ["Lo que afirma la vida: fuerza, salud, orgullo", "La obediencia", "La humildad", "La pobreza"], r: 0, e: "Una visión provocadora." },
      { p: "¿Quién manipuló los escritos de Nietzsche?", o: ["Su hermana Elisabeth", "Wagner", "Freud", "Marx"], r: 0, e: "Por eso existen ediciones críticas." },
      { p: "¿En quiénes influyó su método?", o: ["Freud y Foucault", "Tomás de Aquino", "Descartes", "Kant"], r: 0, e: "La crítica de la cultura." }
    ]
  },
  {
    id: "zaratustra", seccion: "valores", quien: "Friedrich Nietzsche", nombre: "Zaratustra: el superhombre y el eterno retorno", orig: "Also sprach Zarathustra", l: "de", emoji: "🌟",
    fechas: "1883 – 1885", lema: "Llega a ser el que eres",
    bio: [
      "Así habló Zaratustra es un libro poético, casi una novela, en el que un sabio baja de la montaña después de diez años para enseñar a los seres humanos. Lo primero que anuncia es el superhombre (Übermensch): el ser humano es algo que debe ser superado.",
      "El superhombre no es un superhéroe ni una raza superior. Es la figura de quien, tras la muerte de Dios, es capaz de crear sus propios valores y decir sí a la vida, incluso a su dolor. Zaratustra describe tres transformaciones del espíritu: el camello, que carga deberes; el león, que dice «no» y se libera; y el niño, que juega y crea valores nuevos.",
      "La idea más difícil es el eterno retorno: imagina que tu vida, exactamente igual, se repitiera infinitas veces. ¿Podrías quererla así? Quien puede decir sí a esa pregunta ama su destino (amor fati). En 1889, en Turín, Nietzsche sufrió un colapso mental y pasó sus últimos once años cuidado por su madre y su hermana."
    ],
    ideas: [
      "Superhombre: superar al ser humano actual creando valores propios.",
      "Las tres transformaciones: camello, león y niño.",
      "Eterno retorno: ¿querrías vivir tu vida infinitas veces?",
      "Amor fati: amar el propio destino. Lou Andreas-Salomé, amiga de Nietzsche y luego psicoanalista con Freud, fue una de sus primeras intérpretes."
    ],
    frases: [
      { o: "Ich lehre euch den Übermenschen.", l: "de", es: "Yo os enseño el superhombre.", ref: "Nietzsche, Así habló Zaratustra, Prólogo, § 3 (1883)", nota: "Cotejado con Projekt Gutenberg-DE.", autor: "Nietzsche" },
      { o: "Der Mensch ist ein Seil, geknüpft zwischen Thier und Übermensch, – ein Seil über einem Abgrunde.", l: "de", es: "El ser humano es una cuerda tendida entre el animal y el superhombre: una cuerda sobre un abismo.", ref: "Nietzsche, Así habló Zaratustra, Prólogo, § 4 (1883)", nota: "Cotejado con la misma fuente («Thier» es grafía antigua).", autor: "Nietzsche" },
      { o: "man muss noch Chaos in sich haben, um einen tanzenden Stern gebären zu können.", l: "de", es: "…hay que tener todavía caos dentro de uno para poder dar a luz una estrella danzante.", ref: "Nietzsche, Así habló Zaratustra, Prólogo, § 5 (1883)", nota: "Cotejado con la misma fuente.", autor: "Nietzsche" }
    ],
    videos: [],
    curiosidad: "Se cuenta que en Turín, en enero de 1889, Nietzsche se abrazó llorando a un caballo que un cochero golpeaba, justo antes de su colapso. Es una anécdota famosa, pero las fuentes son tardías y no es segura. ¡Para el filósofo de la sospecha, hasta su leyenda merece sospecha!",
    reflexion: "Si tu vida se repitiera eternamente tal como es, ¿te alegraría o te aterraría? ¿Qué cambiarías hoy para poder decir «¡otra vez!»?",
    quiz: [
      { p: "¿Qué enseña Zaratustra al bajar de la montaña?", o: ["El superhombre", "La ley de Dios", "La lucha de clases", "El inconsciente"], r: 0, e: "Prólogo, § 3." },
      { p: "¿Qué es el ser humano según Zaratustra?", o: ["Una cuerda sobre un abismo, entre el animal y el superhombre", "Un dios", "Una máquina", "Un ciudadano"], r: 0, e: "Prólogo, § 4." },
      { p: "¿Cuáles son las tres transformaciones del espíritu?", o: ["Camello, león y niño", "Gusano, mariposa y águila", "Rey, guerrero y sabio", "Agua, fuego y aire"], r: 0, e: "Del deber a la creación." },
      { p: "¿Qué pregunta plantea el eterno retorno?", o: ["¿Querrías vivir tu vida infinitas veces igual?", "¿Existe Dios?", "¿Cuánto dinero tienes?", "¿Qué hay después de la muerte?"], r: 0, e: "Amor fati." },
      { p: "¿Es el superhombre una raza superior?", o: ["No: es quien crea sus valores y afirma la vida", "Sí", "Es un superhéroe", "Es un dios"], r: 0, e: "Un error de interpretación muy extendido." }
    ]
  },

  /* ============================ EXPEDIENTE D: EL INCONSCIENTE ============================ */
  {
    id: "inconsciente", seccion: "inconsciente", quien: "Sigmund Freud", nombre: "Freud: los sueños y el inconsciente", orig: "Die Traumdeutung", l: "es", emoji: "🛋️",
    fechas: "1856 – 1939 · La interpretación de los sueños, 1900", lema: "El yo no es dueño en su propia casa",
    bio: [
      "Sigmund Freud nació en Freiberg (Moravia, hoy Příbor, República Checa) y vivió en Viena casi toda su vida. Era médico neurólogo. Con su colega Josef Breuer estudió el caso de «Anna O.» (Bertha Pappenheim, que luego fue una pionera del trabajo social y del feminismo judío): al hablar libremente de sus recuerdos, sus síntomas mejoraban. Ella lo llamó «la cura por la palabra».",
      "Freud desarrolló el psicoanálisis: un método para escuchar lo que el paciente dice sin censura (asociación libre) y descubrir deseos y recuerdos reprimidos, que siguen actuando desde el inconsciente. Se manifiestan en síntomas, en lapsus (equivocarse de palabra), en chistes… y sobre todo en los sueños.",
      "En La interpretación de los sueños (publicada a finales de 1899, con fecha de 1900) sostiene que el sueño es la realización disfrazada de un deseo. Y que su interpretación es el camino real, la «vía regia», hacia el conocimiento del inconsciente."
    ],
    ideas: [
      "Inconsciente: una parte de la mente que no conocemos directamente y que influye en lo que hacemos.",
      "Represión: apartamos de la conciencia deseos o recuerdos que nos resultan inaceptables.",
      "Los sueños como realización disfrazada de deseos.",
      "Tres heridas al orgullo humano según Freud: Copérnico (no somos el centro del universo), Darwin (somos animales) y el psicoanálisis (no somos dueños de nuestra mente)."
    ],
    frases: [
      { o: "Die Traumdeutung, Kap. VII", l: "es", es: "La interpretación de los sueños es la vía regia hacia el conocimiento de lo inconsciente en la vida anímica.", ref: "Freud, La interpretación de los sueños, cap. VII (1900; frase de ediciones posteriores) (resumen)", nota: "Traducción de una frase célebre. No logramos localizarla en la transcripción en línea que revisamos; se da como resumen." },
      { o: "Eine Schwierigkeit der Psychoanalyse (1917)", l: "es", es: "El yo no es dueño en su propia casa.", ref: "Freud, Una dificultad del psicoanálisis (1917) (resumen)", nota: "Traducción de una fórmula muy citada. No la cotejamos aquí con el texto alemán." }
    ],
    videos: [],
    curiosidad: "Freud no inventó la palabra «inconsciente»: filósofos como Leibniz, Schelling y Schopenhauer ya hablaban de percepciones o fuerzas inconscientes. Lo que hizo fue proponer un método clínico para investigarlo. Hoy muchas de sus teorías se discuten en la psicología científica, pero su influencia en la cultura es enorme.",
    reflexion: "¿Te has equivocado alguna vez de palabra (un lapsus) y eso dijo más de lo que querías? ¿Crees que hay cosas de ti mismo que no sabes? ¿Cómo podrías conocerlas?",
    quiz: [
      { p: "¿Cómo llamó Bertha Pappenheim («Anna O.») al tratamiento?", o: ["La cura por la palabra", "La terapia del sueño", "La gimnasia mental", "La confesión"], r: 0, e: "Con Breuer." },
      { p: "¿Qué es el sueño para Freud?", o: ["La realización disfrazada de un deseo", "Un mensaje de los dioses", "Ruido del cerebro", "Una predicción del futuro"], r: 0, e: "La interpretación de los sueños." },
      { p: "¿Qué es la «vía regia» hacia el inconsciente?", o: ["La interpretación de los sueños", "La hipnosis", "Las drogas", "La lógica"], r: 0, e: "Cap. VII." },
      { p: "¿Cuáles son las tres heridas al orgullo humano?", o: ["Copérnico, Darwin y el psicoanálisis", "Platón, Kant y Hegel", "La guerra, la peste y el hambre", "Marx, Nietzsche y Freud"], r: 0, e: "Ya no somos el centro, ni distintos de los animales, ni dueños de la mente." },
      { p: "¿Inventó Freud la idea de inconsciente?", o: ["No: ya la habían pensado filósofos; él propuso un método clínico", "Sí, de la nada", "La inventó Marx", "Nadie habla de eso"], r: 0, e: "Leibniz, Schelling, Schopenhauer…" }
    ]
  },
  {
    id: "aparato", seccion: "inconsciente", quien: "Sigmund Freud", nombre: "Ello, yo y superyó", orig: "Es, Ich, Über-Ich", l: "de", emoji: "🧊",
    fechas: "1923 – 1933", lema: "Donde era ello, ha de llegar a ser yo",
    bio: [
      "En El yo y el ello (1923) Freud propuso un nuevo mapa de la mente con tres instancias. El ello (Es) es la fuente de los impulsos y deseos, que buscan satisfacción inmediata y no conocen normas. El superyó (Über-Ich) es la conciencia moral que interiorizamos desde niños, con sus prohibiciones y sus ideales, y que puede ser muy severa.",
      "Entre los dos está el yo (Ich), que tiene que negociar con tres «amos»: los impulsos del ello, las exigencias del superyó y la realidad exterior. Freud lo comparaba con un jinete que intenta guiar a un caballo más fuerte que él, y a veces solo puede llevarlo hacia donde el caballo quiere ir.",
      "Para Freud, la tarea del psicoanálisis es fortalecer el yo, ampliar su campo y hacerlo más independiente del superyó. Lo resumió en una fórmula: donde era ello, ha de llegar a ser yo. Es decir, conocer lo que nos mueve para poder decidir con más libertad."
    ],
    ideas: [
      "Ello: impulsos y deseos inconscientes (principio de placer).",
      "Superyó: la conciencia moral interiorizada, a veces cruel.",
      "Yo: mediador entre el ello, el superyó y la realidad (principio de realidad).",
      "Ilustración del deseo: conocer lo inconsciente para ganar libertad, no para dejarse llevar por él."
    ],
    frases: [
      { o: "Wo Es war, soll Ich werden.", l: "de", es: "Donde era ello, ha de llegar a ser yo.", ref: "Freud, Nuevas lecciones de introducción al psicoanálisis, lección 31, «La descomposición de la personalidad psíquica» (1933)", nota: "Cotejado con Projekt Gutenberg-DE.", autor: "Freud" },
      { o: "Das Ich und das Es (1923)", l: "es", es: "El yo es como un jinete que tiene que refrenar la fuerza superior del caballo.", ref: "Freud, El yo y el ello, cap. II (1923) (resumen)", nota: "Paráfrasis fiel de su comparación. No la cotejamos aquí con el texto alemán." }
    ],
    videos: [],
    curiosidad: "Freud escribía en un alemán tan claro y elegante que en 1930 recibió el Premio Goethe de literatura de la ciudad de Fráncfort. En inglés, sus traductores usaron palabras latinas («Id», «Ego», «Superego»), pero él había usado palabras sencillas del alemán cotidiano: «el Ello», «el Yo».",
    reflexion: "Imagina que quieres seguir jugando en el celular (ello), sientes culpa porque tienes que estudiar (superyó) y mañana hay examen (realidad). ¿Cómo negocia tu yo? ¿Quién suele ganar?",
    quiz: [
      { p: "¿Qué es el ello?", o: ["La fuente de los impulsos y deseos", "La conciencia moral", "La razón", "El cuerpo"], r: 0, e: "Principio de placer." },
      { p: "¿Qué es el superyó?", o: ["La conciencia moral interiorizada", "El deseo", "La realidad", "Un superhéroe"], r: 0, e: "Prohibiciones e ideales." },
      { p: "¿Con qué compara Freud al yo?", o: ["Con un jinete que guía un caballo más fuerte", "Con un rey", "Con un reloj", "Con una isla"], r: 0, e: "El yo y el ello (1923)." },
      { p: "¿Qué significa «Wo Es war, soll Ich werden»?", o: ["Donde era ello, ha de llegar a ser yo", "Yo soy el ello", "El ello debe desaparecer", "No hay yo"], r: 0, e: "Lección 31 (1933)." },
      { p: "¿Qué premio literario recibió Freud?", o: ["El Premio Goethe", "El Nobel de Literatura", "El Cervantes", "Ninguno"], r: 0, e: "1930, Fráncfort." }
    ]
  },
  {
    id: "malestar", seccion: "inconsciente", quien: "Sigmund Freud", nombre: "El malestar en la cultura", orig: "Das Unbehagen in der Kultur", l: "es", emoji: "🌆",
    fechas: "1930 – 1939", lema: "El precio de vivir juntos",
    bio: [
      "En 1930, entre dos guerras mundiales, Freud publicó El malestar en la cultura. Pregunta por qué, a pesar de los avances técnicos, la gente no es más feliz. Su respuesta: la cultura exige renunciar a muchos impulsos (sexuales y agresivos) para que podamos convivir. Esa renuncia produce un malestar, y el superyó lo convierte en sentimiento de culpa.",
      "Freud habla de dos grandes pulsiones: Eros, que une y construye, y una pulsión de muerte y destrucción. La historia de la cultura sería la lucha entre ambas. Al final del libro se pregunta, con preocupación, si la humanidad podrá dominar su agresividad, ahora que tiene medios técnicos para exterminarse.",
      "En 1938 los nazis ocuparon Austria. Quemaron sus libros, y su hija Anna fue interrogada por la Gestapo. Freud, ya muy enfermo de cáncer, huyó a Londres, donde murió en 1939. Cuatro de sus hermanas murieron en campos de concentración. Con Freud se cierra este expediente: Marx, Nietzsche y Freud nos enseñaron a sospechar… pero también a buscar una conciencia más libre."
    ],
    ideas: [
      "Malestar: la convivencia exige renuncias que generan frustración y culpa.",
      "Eros y pulsión de muerte: construir y destruir.",
      "Agresividad: una amenaza para la civilización que hay que encauzar.",
      "Hermenéutica de la sospecha (Ricoeur): Marx, Nietzsche y Freud desenmascaran ilusiones de la conciencia para abrir el camino a una conciencia más verdadera."
    ],
    frases: [
      { o: "Das Unbehagen in der Kultur, VIII", l: "es", es: "La pregunta decisiva para la especie humana es si su desarrollo cultural logrará dominar la perturbación de la convivencia causada por la pulsión humana de agresión y autodestrucción.", ref: "Freud, El malestar en la cultura, cap. VIII (1930) (resumen)", nota: "Paráfrasis fiel del final del libro. No la cotejamos aquí con el texto alemán." },
      { o: "Paul Ricoeur, De l'interprétation (1965)", l: "es", es: "Tres maestros, en apariencia excluyentes entre sí, dominan la escuela de la sospecha: Marx, Nietzsche y Freud.", ref: "Paul Ricoeur, Freud: una interpretación de la cultura (1965) (resumen)", nota: "Paráfrasis de la célebre caracterización. No la cotejamos aquí con el texto francés." }
    ],
    videos: [],
    curiosidad: "En 1932 Albert Einstein le escribió a Freud una carta preguntándole: «¿Por qué la guerra?». Freud respondió que todo lo que impulsa el desarrollo cultural trabaja también contra la guerra. La correspondencia se publicó en 1933, el año en que Hitler llegó al poder.",
    reflexion: "¿Qué impulsos tienes que controlar para convivir en tu colegio o en tu casa? ¿Ese control te hace más libre o menos libre? ¿Cómo podría una sociedad reducir la violencia sin aplastar a las personas?",
    quiz: [
      { p: "¿Qué pregunta El malestar en la cultura?", o: ["Por qué no somos más felices a pesar del progreso", "Cómo hacerse rico", "Cómo interpretar un sueño", "Qué es Dios"], r: 0, e: "1930." },
      { p: "¿Cuáles son las dos grandes pulsiones según Freud?", o: ["Eros y pulsión de muerte", "Hambre y sed", "Razón y fe", "Amor y dinero"], r: 0, e: "Construir y destruir." },
      { p: "¿Qué produce la renuncia a los impulsos?", o: ["Malestar y sentimiento de culpa", "Felicidad total", "Nada", "Riqueza"], r: 0, e: "El precio de la cultura." },
      { p: "¿Adónde huyó Freud en 1938?", o: ["A Londres", "A Nueva York", "A Buenos Aires", "A París"], r: 0, e: "Huyendo de los nazis." },
      { p: "¿Quién llamó a Marx, Nietzsche y Freud «maestros de la sospecha»?", o: ["Paul Ricoeur", "Hegel", "Sartre", "Einstein"], r: 0, e: "1965." }
    ]
  }
];

const CRONO = [
  { t: "Schopenhauer publica El mundo como voluntad y representación", a: 1819 }, { t: "Flora Tristán viaja a Perú", a: 1833 },
  { t: "Feuerbach publica La esencia del cristianismo", a: 1841 }, { t: "Kierkegaard publica O lo uno o lo otro", a: 1843 },
  { t: "Flora Tristán publica La Unión obrera", a: 1843 }, { t: "Marx escribe en París los Manuscritos", a: 1844 },
  { t: "Marx y Engels publican el Manifiesto", a: 1848 }, { t: "Marx publica el primer tomo de El capital", a: 1867 },
  { t: "Nietzsche publica El nacimiento de la tragedia", a: 1872 }, { t: "Nietzsche publica La gaya ciencia", a: 1882 },
  { t: "Nietzsche publica La genealogía de la moral", a: 1887 }, { t: "Colapso de Nietzsche en Turín", a: 1889 },
  { t: "Freud publica La interpretación de los sueños", a: 1900 }, { t: "Freud publica El yo y el ello", a: 1923 },
  { t: "Freud publica El malestar en la cultura", a: 1930 }, { t: "Freud muere en Londres", a: 1939 }
];

/* ---------------- Mapa: Europa del siglo XIX ----------------
   Proyección simple: x = (lon+5)/24·100 ; y = (58−lat)/15·100 */
const LUGARES = [
  { n: "Danzig", x: 98.5, y: 24.3, lado: "izq", d: "Hoy Gdańsk (Polonia). Aquí nació Schopenhauer en 1788.", p: "schopenhauer" },
  { n: "Fráncfort", x: 57.0, y: 52.6, dy: -1.2, d: "Schopenhauer vivió aquí sus últimos 27 años, retirado con sus perros.", p: "pendulo" },
  { n: "Copenhague", x: 73.2, y: 15.5, d: "La ciudad de Kierkegaard, que vivió y escribió casi siempre aquí.", p: "kierkegaard" },
  { n: "Tréveris", x: 48.5, y: 55.0, lado: "izq", d: "Ciudad natal de Karl Marx (1818).", p: "alienacion" },
  { n: "Berlín", x: 76.7, y: 36.5, d: "Hegel enseñaba aquí; Schopenhauer compitió con él en vano, y Feuerbach y Marx estudiaron aquí.", p: "feuerbach" },
  { n: "París", x: 30.6, y: 60.9, lado: "izq", d: "Marx escribió aquí los Manuscritos de 1844. Flora Tristán nació aquí en 1803.", p: "tristan" },
  { n: "Bruselas", x: 39.0, y: 47.7, lado: "izq", d: "Marx y Engels escribieron aquí el Manifiesto (publicado en Londres en 1848).", p: "historia" },
  { n: "Londres", x: 20.3, y: 43.3, lado: "izq", d: "Marx vivió aquí desde 1849 y escribió El capital en el Museo Británico. Freud murió aquí en 1939.", p: "historia" },
  { n: "Burdeos", x: 18.4, y: 87.7, lado: "izq", d: "Flora Tristán murió aquí en 1844, en plena gira por la unión obrera.", p: "tristan" },
  { n: "Röcken", x: 71.3, y: 45.3, d: "Pueblo natal de Nietzsche (1844), en Sajonia.", p: "tragedia" },
  { n: "Basilea", x: 52.5, y: 69.6, d: "Nietzsche fue profesor de filología aquí entre 1869 y 1879.", p: "tragedia" },
  { n: "Sils Maria", x: 61.5, y: 77.1, d: "Pueblo de los Alpes donde Nietzsche pasaba los veranos y donde, según contó, le llegó la idea del eterno retorno.", p: "zaratustra" },
  { n: "Turín", x: 52.9, y: 86.2, d: "Aquí Nietzsche sufrió su colapso mental en enero de 1889.", p: "muerte" },
  { n: "Viena", x: 89.0, y: 65.3, d: "Freud vivió aquí casi toda su vida, en la Berggasse 19, hasta que huyó de los nazis en 1938.", p: "aparato" },
  { n: "Příbor", x: 96.1, y: 55.7, lado: "izq", dy: -2, d: "Antigua Freiberg, en Moravia (hoy República Checa). Ciudad natal de Freud (1856).", p: "inconsciente" },
  { n: "Hacia Arequipa", x: 2.5, y: 96, lado: "der", dy: .6, d: "Flora Tristán viajó a Perú en 1833 para reclamar la herencia de su familia paterna en Arequipa, y escribió Peregrinaciones de una paria.", p: "tristan" }
];

const NIVELES = [
  { xp: 0, nombre: "Testigo" },
  { xp: 80, nombre: "Curioso" },
  { xp: 200, nombre: "Aprendiz de detective" },
  { xp: 380, nombre: "Investigador" },
  { xp: 600, nombre: "Sabueso" },
  { xp: 880, nombre: "Detective" },
  { xp: 1200, nombre: "Inspector" },
  { xp: 1600, nombre: "Comisario de la sospecha" },
  { xp: 2100, nombre: "Maestro de la sospecha" }
];

const INSIGNIAS = [
  { id: "primer_paso", emoji: "🌊", nombre: "Primera pista", desc: "Completa la estación de Schopenhauer." },
  { id: "individuo", emoji: "🔀", nombre: "Expediente A cerrado", desc: "Completa las 4 estaciones del individuo.", seccion: "individuo" },
  { id: "sociedad", emoji: "✊", nombre: "Expediente B cerrado", desc: "Completa las 4 estaciones de la sociedad.", seccion: "sociedad" },
  { id: "valores", emoji: "🌟", nombre: "Expediente C cerrado", desc: "Completa las 4 estaciones de Nietzsche.", seccion: "valores" },
  { id: "inconsciente", emoji: "🛋️", nombre: "Expediente D cerrado", desc: "Completa las 3 estaciones de Freud.", seccion: "inconsciente" },
  { id: "sospechoso", emoji: "🕵️", nombre: "Ojo de sabueso", desc: "Logra 80 % o más en «¿Quién es el sospechoso?»." },
  { id: "estadios", emoji: "🎭", nombre: "Saltador", desc: "Logra 80 % o más en «Los tres estadios»." },
  { id: "aparato", emoji: "🧊", nombre: "Iceberg", desc: "Logra 80 % o más en «¿Ello, yo o superyó?»." },
  { id: "ideologia", emoji: "🔍", nombre: "Detector de ideología", desc: "Logra 80 % o más en «¿Base o superestructura?»." },
  { id: "dioniso", emoji: "🍇", nombre: "Dionisíaco", desc: "Logra 80 % o más en «¿Apolo o Dioniso?»." },
  { id: "retorno", emoji: "♾️", nombre: "Amor fati", desc: "Ordena sin errores «La vida de Nietzsche»." },
  { id: "pistas", emoji: "🧩", nombre: "Caso resuelto", desc: "Logra 80 % o más en «Interroga al sospechoso»." },
  { id: "pensador", emoji: "🖋️", nombre: "Diario del detective", desc: "Escribe 3 reflexiones." },
  { id: "quien", emoji: "🗣️", nombre: "Oído fino", desc: "Acierta 8 de 10 en «¿Quién lo dijo?»." },
  { id: "cronos", emoji: "📅", nombre: "Cronología del caso", desc: "Ordena una línea del tiempo sin errores." },
  { id: "lexico", emoji: "📖", nombre: "Archivo completo", desc: "Aprende todas las palabras del glosario." },
  { id: "todos", emoji: "📁", nombre: "Todos los expedientes", desc: "Completa las 15 estaciones." },
  { id: "examen", emoji: "🏅", nombre: "Maestro de la sospecha", desc: "Logra 80 % o más en el examen final." }
];

const FUENTES = [
  { t: "Schopenhauer, Die Welt als Wille und Vorstellung I, § 1 (Projekt Gutenberg-DE).", u: "https://projekt-gutenberg.org/authors/arthur-schopenhauer/books/die-welt-als-wille-und-vorstellung-band-i/chapter/3" },
  { t: "Schopenhauer, Die Welt als Wille und Vorstellung I, § 57 (Projekt Gutenberg-DE).", u: "https://projekt-gutenberg.org/authors/arthur-schopenhauer/books/die-welt-als-wille-und-vorstellung-band-i/chapter/59" },
  { t: "Feuerbach, Das Wesen des Christentums (Projekt Gutenberg-DE).", u: "https://projekt-gutenberg.org/authors/ludwig-feuerbach/books/das-wesen-des-christentums/chapter/4" },
  { t: "Marx, Ökonomisch-philosophische Manuskripte, «Die entfremdete Arbeit» (marxists.org).", u: "https://www.marxists.org/deutsch/archiv/marx-engels/1844/oek-phil/1-4_frem.htm" },
  { t: "Marx, Thesen über Feuerbach, versión original (marxists.org).", u: "https://www.marxists.org/deutsch/archiv/marx-engels/1845/thesen/thesfeue-or.htm" },
  { t: "Marx, Zur Kritik der Politischen Ökonomie, Vorwort (Projekt Gutenberg-DE).", u: "https://www.projekt-gutenberg.org/marx/politoek/politoek.html" },
  { t: "Marx y Engels, Manifest der Kommunistischen Partei, cap. I (marxists.org).", u: "https://www.marxists.org/deutsch/archiv/marx-engels/1848/manifest/1-bourprol.htm" },
  { t: "Marx, Critique of Hegel's Philosophy of Right, Introduction (marxists.org, inglés).", u: "https://www.marxists.org/archive/marx/works/1844/df-jahrbucher/law-abs.htm" },
  { t: "Nietzsche, Die fröhliche Wissenschaft, libro III (Projekt Gutenberg-DE).", u: "https://projekt-gutenberg.org/authors/friedrich-wilhelm-nietzsche/books/die-froehliche-wissenschaft/chapter/6" },
  { t: "Nietzsche, Also sprach Zarathustra, Vorrede (Projekt Gutenberg-DE).", u: "https://projekt-gutenberg.org/authors/friedrich-wilhelm-nietzsche/books/also-sprach-zarathustra-ein-buch-fuer-alle-und-keinen/chapter/2" },
  { t: "Nietzsche, Zur Genealogie der Moral, edición de 1887 (austria-forum.org).", u: "https://austria-forum.org/web-books/nietzschemoralde1887isds/000023" },
  { t: "Freud, Neue Folge der Vorlesungen, lección 31 (Projekt Gutenberg-DE).", u: "https://projekt-gutenberg.org/authors/sigmund-freud/books/sigmund-freud-neue-folge-der-vorlesungen-zur-einfuehrung-in-die-psychoanalyse/chapter/3" },
  { t: "Flora Tristán, La Unión obrera, edición en español (marxists.org).", u: "https://www.marxists.org/espanol/tristan/1843/la-union-obrera.pdf" }
];

/* ---------------------- Glosario: alemán, danés y francés ---------------------- */
const GLOSARIO = [
  { o: "Wille", l: "de", t: "Wille", lee: "VI-le", lit: "Voluntad", def: "Para Schopenhauer, la fuerza ciega e irracional que es la esencia de todo.", ref: "Schopenhauer (1819)", hoy: "«Fuerza de voluntad»… aunque para él no la controlamos del todo.", deriv: [], quien: "individuo" },
  { o: "Vorstellung", l: "de", t: "Vorstellung", lee: "FOR-shte-lung", lit: "Representación, lo puesto delante", def: "El mundo tal como aparece a un sujeto que conoce.", ref: "Schopenhauer, § 1", hoy: "La «imagen» que te haces de algo.", deriv: [], quien: "individuo" },
  { o: "Mitleid", l: "de", t: "Mitleid", lee: "MIT-lait", lit: "Sufrir con", def: "Compasión: sentir como propio el dolor ajeno; base de la moral para Schopenhauer.", ref: "Schopenhauer (1840)", hoy: "La empatía.", deriv: [], quien: "individuo" },
  { o: "Angest", l: "da", t: "Angest", lee: "ÁN-guest", lit: "Angustia", def: "Para Kierkegaard, el vértigo ante la propia libertad y sus posibilidades.", ref: "Kierkegaard (1844)", hoy: "La ansiedad ante decisiones importantes.", deriv: ["Angst (alemán, inglés)"], quien: "individuo" },
  { o: "Enten – Eller", l: "da", t: "Enten – Eller", lee: "EN-ten E-ler", lit: "O esto, o aquello", def: "Título de la obra de 1843: la existencia exige elegir entre formas de vida.", ref: "Kierkegaard (1843)", hoy: "Las decisiones que no admiten término medio.", deriv: [], quien: "individuo" },
  { o: "den Enkelte", l: "da", t: "den Enkelte", lee: "den EN-kel-te", lit: "El individuo singular", def: "La persona concreta que existe y decide, frente a la multitud y al sistema.", ref: "Kierkegaard", hoy: "Pensar por ti mismo frente a la masa.", deriv: [], quien: "individuo" },
  { o: "Entfremdung", l: "de", t: "Entfremdung", lee: "ent-FREM-dung", lit: "Volverse extraño", def: "Alienación: el ser humano se vuelve ajeno a su trabajo, a su producto, a sí mismo y a los otros.", ref: "Marx (1844)", hoy: "«Me siento un robot en este trabajo».", deriv: [], quien: "sociedad" },
  { o: "Klassenkampf", l: "de", t: "Klassenkampf", lee: "KLA-sen-kampf", lit: "Lucha de clases", def: "El conflicto entre grupos sociales con intereses opuestos, motor de la historia según Marx.", ref: "Manifiesto (1848)", hoy: "Debates sobre desigualdad y salarios.", deriv: [], quien: "sociedad" },
  { o: "Mehrwert", l: "de", t: "Mehrwert", lee: "MER-vert", lit: "Valor de más", def: "Plusvalía: el valor que produce el trabajador por encima de lo que se le paga.", ref: "Marx, El capital (1867)", hoy: "¿Quién se queda con la ganancia?", deriv: [], quien: "sociedad" },
  { o: "Ideologie", l: "de", t: "Ideologie", lee: "i-de-o-lo-GUÍ", lit: "Ciencia de las ideas", def: "Para Marx, ideas que presentan como natural lo que favorece a la clase dominante.", ref: "Marx y Engels, La ideología alemana", hoy: "«Siempre ha sido así».", deriv: ["ideología"], quien: "sociedad" },
  { o: "Proletarier", l: "de", t: "Proletarier", lee: "pro-le-TA-ri-er", lit: "Proletario (del latín proles, prole)", def: "Quien solo posee su fuerza de trabajo. En Roma, el que solo aportaba hijos.", ref: "Manifiesto (1848)", hoy: "Los trabajadores asalariados.", deriv: ["proletariado"], quien: "sociedad" },
  { o: "paria", l: "fr", t: "paria", lee: "pa-RIÁ", lit: "Paria (de una casta de la India)", def: "Persona excluida. Flora Tristán se llamó así a sí misma por ser mujer separada y pobre.", ref: "Tristán, Peregrinaciones de una paria (1838)", hoy: "Los excluidos de la sociedad.", deriv: [], quien: "sociedad" },
  { o: "Übermensch", l: "de", t: "Übermensch", lee: "Ü-ber-mensh", lit: "Sobre-humano", def: "El superhombre: quien supera al ser humano actual creando valores propios.", ref: "Nietzsche, Zaratustra (1883)", hoy: "Ojo: no es Superman ni una raza.", deriv: [], quien: "valores" },
  { o: "Wille zur Macht", l: "de", t: "Wille zur Macht", lee: "VI-le tsur MAJT", lit: "Voluntad de poder", def: "Para Nietzsche, el impulso de toda vida a crecer, expandirse y superarse.", ref: "Nietzsche, Zaratustra", hoy: "Las ganas de superarte.", deriv: [], quien: "valores" },
  { o: "ewige Wiederkunft", l: "de", t: "ewige Wiederkunft", lee: "E-vi-gue VÍ-der-kunft", lit: "Eterno retorno", def: "La idea de que todo se repite infinitas veces; prueba para saber si amas tu vida.", ref: "Nietzsche, La gaya ciencia § 341", hoy: "«Si pudiera repetir este día…».", deriv: [], quien: "valores" },
  { o: "Ressentiment", l: "de", t: "Ressentiment", lee: "re-san-ti-MÁN", lit: "Resentimiento (del francés)", def: "El rencor del débil que inventa valores para vengarse del fuerte.", ref: "Nietzsche, Genealogía I § 10", hoy: "La envidia disfrazada de moral.", deriv: ["resentimiento"], quien: "valores" },
  { o: "Nihilismus", l: "de", t: "Nihilismus", lee: "ni-hi-LIS-mus", lit: "De nihil, nada", def: "La experiencia de que los valores supremos pierden su valor: nada tiene sentido.", ref: "Nietzsche", hoy: "«Todo da igual».", deriv: ["nihilismo"], quien: "valores" },
  { o: "das Unbewusste", l: "de", t: "das Unbewusste", lee: "das UN-be-vus-te", lit: "Lo no sabido", def: "La parte de la mente que no conocemos directamente y que influye en nosotros.", ref: "Freud (1900)", hoy: "«Lo hice sin darme cuenta».", deriv: [], quien: "inconsciente" },
  { o: "Es", l: "de", t: "Es", lee: "ES", lit: "Ello (eso)", def: "La instancia de los impulsos y deseos inconscientes.", ref: "Freud, El yo y el ello (1923)", hoy: "Los antojos.", deriv: ["Id (latín, en inglés)"], quien: "inconsciente" },
  { o: "Über-Ich", l: "de", t: "Über-Ich", lee: "Ü-ber-IJ", lit: "Sobre-yo", def: "La conciencia moral interiorizada, con sus prohibiciones e ideales.", ref: "Freud (1923)", hoy: "La voz que te dice «deberías…».", deriv: ["superyó"], quien: "inconsciente" },
  { o: "Verdrängung", l: "de", t: "Verdrängung", lee: "fer-DREN-gung", lit: "Desplazamiento a la fuerza", def: "Represión: apartar de la conciencia deseos o recuerdos inaceptables.", ref: "Freud", hoy: "«No quiero ni pensarlo».", deriv: [], quien: "inconsciente" },
  { o: "Unbehagen", l: "de", t: "Unbehagen", lee: "UN-be-ja-guen", lit: "Malestar, incomodidad", def: "El malestar que produce la renuncia a los impulsos exigida por la cultura.", ref: "Freud (1930)", hoy: "El estrés de la vida moderna.", deriv: [], quien: "inconsciente" }
];
