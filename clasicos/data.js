/* ==========================================================================
   PAIDEÍA · Sócrates, Platón y Aristóteles — contenidos
   --------------------------------------------------------------------------
   Cómo se citan los clásicos (así lo hacen los investigadores de todo el mundo):
   · Platón: paginación de Stephanus (edición de Henri Estienne, París, 1578).
     "Apología 38a" = página 38, sección a. Sirve en cualquier traducción.
   · Aristóteles: paginación de Bekker (edición de Immanuel Bekker, Berlín,
     1831). "1098a18" = página 1098, columna a, línea 18.
   El texto griego de cada frase se cotejó con las ediciones digitales del
   Perseus Digital Library (PerseusDL, canonical-greekLit: Burnet para Platón;
   Bywater, Ross y Kassel para Aristóteles). Las traducciones al español son
   versiones didácticas propias, cotejadas con las de Gredos.
   Las transliteraciones siguen el uso académico (ē = eta, ō = omega,
   h = espíritu áspero). La pronunciación que ofrece el teléfono es la del
   griego MODERNO: sirve para "oír" el texto, no reproduce la antigua.
   ========================================================================== */

const SECCIONES = {
  agora:       { nombre: "El Ágora · Atenas", color: "#e9b949", griego: "ἀγορά" },
  socrates:    { nombre: "Sócrates · el tábano", color: "#ef7a45", griego: "Σωκράτης" },
  platon:      { nombre: "Platón · la Academia", color: "#5b8cff", griego: "Πλάτων" },
  aristoteles: { nombre: "Aristóteles · el Liceo", color: "#4fc48a", griego: "Ἀριστοτέλης" }
};

const PARADAS = [
  /* ============================== ÁGORA ============================== */
  {
    id: "atenas", seccion: "agora", quien: "Atenas", nombre: "Atenas, siglo V a. C.", griego: "Ἀθῆναι", emoji: "🏛️",
    fechas: "c. 480 – 322 a. C.", lema: "La ciudad donde la filosofía bajó del cielo a la plaza",
    bio: [
      "Tras vencer a los persas (Maratón, 490 a. C.; Salamina, 480 a. C.), Atenas vivió su «siglo de oro»: democracia, teatro, el Partenón… y una pregunta nueva: ¿cómo debemos vivir juntos?",
      "En la democracia ateniense los ciudadanos votaban en la Asamblea y juzgaban en tribunales enormes, de cientos de jurados. Saber hablar bien daba poder. Por eso llegaron los sofistas, maestros de retórica que cobraban por enseñar a convencer.",
      "Ojo, rigor: esa democracia era directa pero excluyente. No votaban las mujeres, ni los esclavos, ni los extranjeros residentes (metecos). La Guerra del Peloponeso contra Esparta (431-404 a. C.) terminó en derrota, crisis y desconfianza: el escenario del juicio a Sócrates."
    ],
    ideas: [
      "Pólis (πόλις): la ciudad-Estado, comunidad política de ciudadanos.",
      "Ágora (ἀγορά): plaza pública, mercado y lugar de conversación. Allí filosofaba Sócrates.",
      "Sofistas: Protágoras y Gorgias, entre otros, enseñaban retórica. Protágoras: «el ser humano es la medida de todas las cosas» (en Platón, Teeteto 152a).",
      "Del cosmos al ser humano: los presocráticos preguntaban por la naturaleza (phýsis); ahora la pregunta central es el ser humano, la justicia y la virtud."
    ],
    frases: [
      { g: "μάλα γὰρ φιλοσόφου τοῦτο τὸ πάθος, τὸ θαυμάζειν· οὐ γὰρ ἄλλη ἀρχὴ φιλοσοφίας ἢ αὕτη", t: "mála gàr philosóphou toûto tò páthos, tò thaumázein; ou gàr állē archḕ philosophías ḕ haútē", es: "Es muy propio del filósofo esto que sientes: el asombro. La filosofía no tiene otro principio que este.", ref: "Platón, Teeteto 155d", nota: "Sócrates se lo dice a Teeteto, un joven matemático que confiesa sentir vértigo ante un problema." },
      { g: "διὰ γὰρ τὸ θαυμάζειν οἱ ἄνθρωποι καὶ νῦν καὶ τὸ πρῶτον ἤρξαντο φιλοσοφεῖν", t: "dià gàr tò thaumázein hoi ánthrōpoi kaì nŷn kaì tò prôton ḗrxanto philosopheîn", es: "Por el asombro comenzaron los seres humanos, ahora y en el principio, a filosofar.", ref: "Aristóteles, Metafísica I 2, 982b12-13", nota: "Maestro y discípulo coinciden: la filosofía nace del asombro." },
      { g: "Γνῶθι σαυτόν", t: "Gnôthi sautón", es: "Conócete a ti mismo.", ref: "Inscripción del templo de Apolo en Delfos; citada en Platón, Cármides 164d-165a", nota: "σαυτόν es la forma ática abreviada de σεαυτόν. Sócrates hizo de esta máxima su programa de vida." }
    ],
    videos: [],
    curiosidad: "La palabra «idiota» viene del griego idiṓtēs (ἰδιώτης): el particular, el que se ocupa solo de lo suyo y no participa en los asuntos de la pólis. Pericles, en el discurso fúnebre que le atribuye Tucídides (II 40), dice que a quien no participa lo consideran «inútil».",
    reflexion: "Los atenienses decidían todo en asamblea. ¿Qué ventajas y qué peligros ves en que una mayoría decida, si nadie se pregunta antes qué es lo justo?",
    quiz: [
      { p: "¿Qué enseñaban los sofistas a cambio de dinero?", o: ["Retórica: el arte de convencer", "Geometría egipcia", "Medicina", "Navegación"], r: 0, e: "En la democracia ateniense, saber convencer en la Asamblea y en los tribunales daba poder; los sofistas enseñaban ese arte." },
      { p: "¿Quiénes NO podían votar en la Asamblea ateniense?", o: ["Mujeres, esclavos y metecos", "Los hijos de ciudadanos atenienses mayores de edad", "Los soldados", "Los ricos"], r: 0, e: "La democracia ateniense era directa pero excluyente: solo votaban los varones adultos ciudadanos." },
      { p: "¿Qué frase estaba inscrita en el templo de Apolo en Delfos?", o: ["Conócete a ti mismo", "Pienso, luego existo", "Todo fluye", "El ser es y el no ser no es"], r: 0, e: "«Gnôthi sautón». Platón la cita, por ejemplo, en el Cármides 164d-165a." },
      { p: "«El ser humano es la medida de todas las cosas» es una frase de…", o: ["Protágoras", "Aristóteles", "Tales", "Pericles"], r: 0, e: "Protágoras, el más famoso de los sofistas. La conocemos por Platón (Teeteto 152a) y otros autores." },
      { p: "¿Cuál es el gran cambio de tema respecto a los presocráticos?", o: ["Del estudio de la naturaleza al estudio del ser humano y la vida en la ciudad", "De la política a la astronomía", "De la razón al mito", "De la ética a la química"], r: 0, e: "Con los sofistas y Sócrates la filosofía se pregunta por la virtud, la justicia y cómo vivir." }
    ]
  },

  /* ============================= SÓCRATES ============================= */
  {
    id: "tabano", seccion: "socrates", quien: "Sócrates", nombre: "El tábano de Atenas", griego: "μύωψ", emoji: "🦟",
    fechas: "470/469 – 399 a. C.", lema: "Solo sé que no sé… ¿o no dijo eso?",
    bio: [
      "Sócrates nació en Atenas hacia el 470 a. C. Su padre, Sofronisco, era cantero; su madre, Fenáreta, partera. Fue soldado (hoplita) en Potidea, Anfípolis y Delión (Apología 28e), y pasaba el día conversando en el ágora con quien quisiera.",
      "Un amigo suyo, Querefonte, preguntó al oráculo de Delfos si había alguien más sabio que Sócrates. La Pitia respondió que nadie (Apología 21a). Sócrates, desconcertado, salió a interrogar a políticos, poetas y artesanos… y descubrió que creían saber lo que no sabían.",
      "Nunca escribió nada. Lo conocemos por testigos que no siempre coinciden: Platón, Jenofonte, el comediógrafo Aristófanes (Las nubes, 423 a. C.) y Aristóteles. Separar al Sócrates histórico del personaje de Platón es el famoso «problema socrático»."
    ],
    ideas: [
      "Docta ignorancia: es más sabio quien reconoce que no sabe que quien cree saber sin saber (Apología 21d).",
      "El tábano: Sócrates se compara con un insecto que pica a un caballo grande y noble pero perezoso, Atenas, para despertarlo (Apología 30e).",
      "El daímōn: una voz interior que, según él, lo frenaba cuando iba a hacer algo indebido (Apología 31c-d).",
      "Filosofía como misión: examinar la propia vida y la de los demás es un servicio a la ciudad."
    ],
    frases: [
      { g: "ἀνεῖλεν οὖν ἡ Πυθία μηδένα σοφώτερον εἶναι", t: "aneîlen oûn hē Pythía mēdéna sophṓteron eînai", es: "La Pitia respondió que nadie era más sabio [que Sócrates].", ref: "Platón, Apología 21a", nota: "La Pitia era la sacerdotisa de Apolo en Delfos." },
      { g: "ἃ μὴ οἶδα οὐδὲ οἴομαι εἰδέναι", t: "hà mḕ oîda oudè oíomai eidénai", es: "Lo que no sé, tampoco creo saberlo.", ref: "Platón, Apología 21d", nota: "Rigor: la fórmula «solo sé que no sé nada» NO aparece así en Platón. Es una simplificación posterior de esta frase." },
      { g: "μύωψ", t: "mýōps", es: "Tábano (también: espuela).", ref: "Platón, Apología 30e", nota: "«El dios me ha puesto sobre la ciudad como un tábano sobre un caballo grande y noble, pero algo lento por su tamaño, que necesita ser despertado»." }
    ],
    videos: [
      { id: "xTOI-9OJ57g", titulo: "NUNCA Discutas Con Sócrates! ❌😈 (Te explico Por Qué) | Filosofía Antigua", canal: "Adictos a la Filosofía", idioma: "Español" }
    ],
    curiosidad: "Aristófanes se burló de Sócrates en Las nubes (423 a. C.): lo muestra colgado en una canasta «pensando en el aire» y enseñando trucos para ganar discusiones. En la Apología (19c) Sócrates dice que esa caricatura le hizo mucho daño ante los jueces.",
    reflexion: "¿Has conocido a alguien que «cree saber sin saber»? ¿Te ha pasado a ti? ¿Por qué reconocer la propia ignorancia puede ser el comienzo del saber?",
    quiz: [
      { p: "¿Qué respondió el oráculo de Delfos a Querefonte?", o: ["Que nadie era más sabio que Sócrates", "Que Sócrates moriría pronto", "Que Atenas ganaría la guerra", "Que Sócrates debía escribir libros"], r: 0, e: "Apología 21a: la Pitia dijo que nadie era más sabio. Sócrates quiso entender ese enigma." },
      { p: "¿En qué consiste la sabiduría socrática según la Apología?", o: ["En no creer saber lo que no se sabe", "En saber muchas cosas", "En ganar todas las discusiones", "En conocer el futuro"], r: 0, e: "Apología 21d: «lo que no sé, tampoco creo saberlo»." },
      { p: "¿Con qué animal se compara Sócrates en la Apología?", o: ["Con un tábano", "Con un búho", "Con un león", "Con una serpiente"], r: 0, e: "Apología 30e: el tábano que despierta al gran caballo perezoso, Atenas." },
      { p: "¿Cuántos libros escribió Sócrates?", o: ["Ninguno", "Uno: la Apología", "Treinta y cinco diálogos", "Solo poemas"], r: 0, e: "No escribió nada. La Apología la escribió Platón." },
      { p: "¿Qué es el «problema socrático»?", o: ["La dificultad de saber cómo era el Sócrates histórico, pues solo lo conocemos por otros", "Un acertijo matemático", "La pregunta por el origen del cosmos", "Su deuda con un gallo"], r: 0, e: "Platón, Jenofonte, Aristófanes y Aristóteles dan retratos distintos." }
    ]
  },
  {
    id: "metodo", seccion: "socrates", quien: "Sócrates", nombre: "Ironía, élenchos y mayéutica", griego: "ἔλεγχος", emoji: "❓",
    fechas: "El método socrático", lema: "Preguntar hasta que la verdad nazca",
    bio: [
      "Sócrates no daba discursos: preguntaba. Su pregunta favorita era «¿qué es…?»: ¿qué es la valentía?, ¿qué es la justicia?, ¿qué es lo pío? No quería ejemplos sueltos, sino lo que todos los casos tienen en común.",
      "El método tiene momentos: la ironía (se presenta como ignorante y pide que le enseñen), el élenchos o refutación (con preguntas muestra que la definición del otro se contradice) y la mayéutica (ayuda a que el otro «dé a luz» ideas propias).",
      "Muchos diálogos terminan en aporía (ἀπορία): un callejón sin salida en el que nadie sabe la respuesta. Parece un fracaso, pero es una victoria: quien ya no cree saber, por fin puede empezar a buscar."
    ],
    ideas: [
      "Ironía (εἰρωνεία): fingir ignorancia para que el otro exponga lo que cree saber.",
      "Élenchos (ἔλεγχος): examen y refutación por preguntas y respuestas.",
      "Mayéutica (μαιευτική): el arte de la partera aplicado a las almas (Teeteto 149a-151d).",
      "Definición universal: buscar el «qué es» que vale para todos los casos. Aristóteles le atribuye la inducción y la definición universal (Metafísica XIII 4, 1078b27-29)."
    ],
    frases: [
      { g: "ἐγώ εἰμι ὑὸς μαίας μάλα γενναίας τε καὶ βλοσυρᾶς, Φαιναρέτης", t: "egṓ eimi hyòs maías mála gennaías te kaì blosyrâs, Phainarétēs", es: "Soy hijo de una partera muy noble y vigorosa, Fenáreta.", ref: "Platón, Teeteto 149a", nota: "Sócrates dice que, como su madre, es partero: pero de almas, y él mismo no «da a luz» sabiduría." },
      { g: "ἆρα τὸ ὅσιον ὅτι ὅσιόν ἐστιν φιλεῖται ὑπὸ τῶν θεῶν, ἢ ὅτι φιλεῖται ὅσιόν ἐστιν;", t: "âra tò hósion hóti hósión estin phileîtai hypò tôn theôn, ḕ hóti phileîtai hósión estin?", es: "¿Lo pío es amado por los dioses porque es pío, o es pío porque es amado por ellos?", ref: "Platón, Eutifrón 10a", nota: "El «dilema de Eutifrón»: ¿algo es bueno porque alguien poderoso lo quiere, o lo quiere porque es bueno? Se discute hasta hoy." },
      { g: "τούς τ’ ἐπακτικοὺς λόγους καὶ τὸ ὁρίζεσθαι καθόλου", t: "toús t’ epaktikoùs lógous kaì tò horízesthai kathólou", es: "Los razonamientos inductivos y la definición universal.", ref: "Aristóteles, Metafísica XIII 4, 1078b27-29", nota: "Según Aristóteles, son las dos cosas que con justicia pueden atribuirse a Sócrates." }
    ],
    videos: [],
    curiosidad: "En el Laques, dos generales famosos no logran definir la valentía, ¡que era su oficio! Laques propone «quedarse en su puesto sin huir» (190e) y Sócrates le recuerda que los escitas luchan huyendo y regresando (191a-b).",
    reflexion: "Intenta definir algo que crees conocer bien (amistad, justicia, éxito). Luego busca un contraejemplo que rompa tu definición. ¿Qué aprendiste del intento?",
    quiz: [
      { p: "¿Qué es la mayéutica?", o: ["Ayudar a que el otro dé a luz ideas propias mediante preguntas", "Memorizar las respuestas correctas", "Ganar un debate con trampas", "Interpretar sueños"], r: 0, e: "Teeteto 149a-151d: Sócrates, hijo de partera, se dice «partero de almas»." },
      { p: "¿Qué es el élenchos?", o: ["La refutación: mostrar con preguntas que una definición se contradice", "Un discurso largo sin interrupciones", "Una oración a los dioses", "Un tipo de verso"], r: 0, e: "El élenchos examina las creencias del interlocutor hasta mostrar sus contradicciones." },
      { p: "Cuando un diálogo termina sin respuesta, se dice que termina en…", o: ["Aporía", "Catarsis", "Ápeiron", "Anámnesis"], r: 0, e: "Aporía: callejón sin salida. Es el punto de partida de la búsqueda honesta." },
      { p: "¿Cuál es la pregunta típica de Sócrates?", o: ["¿Qué es…? (por ejemplo, ¿qué es la justicia?)", "¿Cuánto cuesta…?", "¿Quién ganó…?", "¿Dónde queda…?"], r: 0, e: "Busca la definición universal, lo común a todos los casos." },
      { p: "En el Laques, ¿qué se intenta definir?", o: ["La valentía", "La piedad", "El amor", "El conocimiento"], r: 0, e: "La valentía (andreía). En el Eutifrón se intenta definir la piedad." }
    ]
  },
  {
    id: "virtud", seccion: "socrates", quien: "Sócrates", nombre: "Virtud es saber", griego: "ἀρετή", emoji: "🧭",
    fechas: "La ética socrática", lema: "Una vida sin examen no merece vivirse",
    bio: [
      "Para Sócrates lo más importante no es el cuerpo ni el dinero, sino el alma (psychḗ): que sea lo mejor posible (Apología 30a-b). A eso lo llamaba «cuidado del alma».",
      "La virtud (aretḗ) es una forma de saber. Quien sabe de verdad qué es el bien, lo hace. Por eso dice que nadie hace el mal voluntariamente: quien obra mal lo hace por ignorancia (Protágoras 345d-e). A esto se le llama «intelectualismo moral».",
      "Una consecuencia sorprendente: es peor cometer una injusticia que sufrirla, porque quien la comete daña lo más valioso que tiene, su propia alma (Gorgias 469c)."
    ],
    ideas: [
      "Aretḗ (ἀρετή): excelencia, virtud. Un cuchillo «virtuoso» corta bien; un ser humano virtuoso vive bien.",
      "Intelectualismo moral: virtud = conocimiento; vicio = ignorancia.",
      "Cuidado del alma (epiméleia tês psychês): la tarea principal de cada persona.",
      "Crítica posible (Aristóteles, Ética a Nicómaco VII 2): a veces sabemos lo que es mejor y no lo hacemos (akrasía, debilidad de la voluntad)."
    ],
    frases: [
      { g: "ὁ δὲ ἀνεξέταστος βίος οὐ βιωτὸς ἀνθρώπῳ", t: "ho dè anexétastos bíos ou biōtòs anthrṓpōi", es: "Una vida sin examen no es digna de ser vivida por el ser humano.", ref: "Platón, Apología 38a", nota: "La dice ante el tribunal, después de ser declarado culpable." },
      { g: "οὐδένα ἀνθρώπων ἑκόντα ἐξαμαρτάνειν", t: "oudéna anthrṓpōn hekónta examartánein", es: "Ningún ser humano yerra voluntariamente.", ref: "Platón, Protágoras 345d-e", nota: "Base del intelectualismo moral socrático." },
      { g: "ἑλοίμην ἂν μᾶλλον ἀδικεῖσθαι ἢ ἀδικεῖν", t: "heloímēn àn mâllon adikeîsthai ḕ adikeîn", es: "Preferiría sufrir la injusticia antes que cometerla.", ref: "Platón, Gorgias 469c", nota: "Polo, su interlocutor, no lo puede creer." },
      { g: "τῆς ψυχῆς ὅπως ὡς ἀρίστη ἔσται", t: "tês psychês hópōs hōs arístē éstai", es: "[Ocuparse] del alma, para que sea lo mejor posible.", ref: "Platón, Apología 30b", nota: "Antes que del cuerpo o del dinero." }
    ],
    videos: [],
    curiosidad: "Aristóteles discutió en serio a su «abuelo» filosófico: en la Ética a Nicómaco (VII 2, 1145b25-28) dice que la tesis de Sócrates, de que nadie actúa contra lo que considera mejor, «contradice claramente los hechos».",
    reflexion: "¿Estás de acuerdo con que «nadie hace el mal voluntariamente»? Piensa en un ejemplo a favor y uno en contra.",
    quiz: [
      { p: "Según Sócrates, ¿por qué alguien obra mal?", o: ["Por ignorancia del verdadero bien", "Porque es malo por naturaleza", "Por culpa de los dioses", "Porque así lo decide la mayoría"], r: 0, e: "Intelectualismo moral: nadie yerra voluntariamente (Protágoras 345d-e)." },
      { p: "¿Qué es peor para Sócrates?", o: ["Cometer una injusticia", "Sufrir una injusticia", "Perder dinero", "Perder una discusión"], r: 0, e: "Gorgias 469c: prefiere sufrirla antes que cometerla, porque cometerla daña el alma." },
      { p: "«Una vida sin examen no merece ser vivida» aparece en…", o: ["La Apología", "La Ética a Nicómaco", "El Timeo", "La Poética"], r: 0, e: "Apología 38a." },
      { p: "¿Qué significa aretḗ?", o: ["Excelencia o virtud", "Principio de todo", "Alma inmortal", "Ciudad-Estado"], r: 0, e: "Aretḗ: excelencia propia de algo; en el ser humano, la virtud." },
      { p: "¿Qué es la akrasía que usa Aristóteles para criticar a Sócrates?", o: ["Saber lo que es mejor y no hacerlo por debilidad", "Un tipo de silogismo", "La ignorancia total", "La felicidad perfecta"], r: 0, e: "Ética a Nicómaco VII: la debilidad de la voluntad pone en duda el intelectualismo moral." }
    ]
  },
  {
    id: "juicio", seccion: "socrates", quien: "Sócrates", nombre: "El juicio y la cicuta", griego: "ἀπολογία", emoji: "⚖️",
    fechas: "399 a. C.", lema: "Morir antes que traicionar la propia conciencia",
    bio: [
      "En el 399 a. C., Meleto, Ánito y Licón acusaron a Sócrates de no reconocer a los dioses de la ciudad, introducir nuevas divinidades y corromper a los jóvenes (Apología 24b-c). Tenía 70 años.",
      "En su defensa (apología) no suplicó ni llevó a sus hijos llorando para conmover al jurado. Fue condenado por un margen estrecho: «si solo treinta votos hubieran cambiado, habría sido absuelto» (Apología 36a). Como «pena» propuso… ¡comer gratis en el Pritaneo, como los campeones olímpicos!",
      "En prisión, su amigo Critón le ofreció escapar. Sócrates se negó: huir sería desobedecer las leyes que lo habían formado (Critón 50a-54d). Murió bebiendo el veneno, rodeado de amigos, como narra Platón en el Fedón (116a-118a)."
    ],
    ideas: [
      "Apología (ἀπολογία) significa «discurso de defensa», no «elogio».",
      "Coherencia: vivir y morir según lo que se piensa.",
      "Las Leyes de Atenas «hablan» con Sócrates en el Critón: obedecer o persuadir, pero no destruir.",
      "Rigor: el Fedón llama al veneno solo «el fármaco» (τὸ φάρμακον). Que fuera cicuta lo indican los síntomas descritos y la práctica ateniense de ejecución."
    ],
    frases: [
      { g: "εἰ τριάκοντα μόναι μετέπεσον τῶν ψήφων, ἀπεπεφεύγη ἄν", t: "ei triákonta mónai metépeson tôn psḗphōn, apepepheúgē án", es: "Si solo treinta votos hubieran cambiado de lado, habría sido absuelto.", ref: "Platón, Apología 36a", nota: "El jurado era de unos 500 ciudadanos; las cifras exactas varían en las fuentes antiguas." },
      { g: "ἐν πρυτανείῳ σιτήσεως", t: "en prytaneíōi sitḗseōs", es: "La manutención en el Pritaneo.", ref: "Platón, Apología 36d-37a", nota: "Era un honor reservado a benefactores y campeones olímpicos. Fue su «contrapropuesta» de pena." },
      { g: "ὦ Κρίτων, […] τῷ Ἀσκληπιῷ ὀφείλομεν ἀλεκτρυόνα· ἀλλὰ ἀπόδοτε καὶ μὴ ἀμελήσητε.", t: "ô Krítōn, […] tôi Asklēpiôi opheílomen alektryóna; allà apódote kaì mḕ amelḗsēte.", es: "Critón, le debemos un gallo a Asclepio. Páguenlo y no lo descuiden.", ref: "Platón, Fedón 118a", nota: "Sus últimas palabras. Asclepio era el dios de la medicina; desde la Antigüedad se discute qué quiso decir." }
    ],
    videos: [
      { id: "co7lKCOzY5o", titulo: "Mataron a Sócrates por Basado ► El Juicio de Sócrates (Explicado en 10 mins.)", canal: "Adictos a la Filosofía", idioma: "Español" },
      { id: "fLJBzhcSWTk", titulo: "Why Socrates Hated Democracy", canal: "The School of Life", idioma: "Inglés (activa los subtítulos en español)" }
    ],
    curiosidad: "El famoso cuadro «La muerte de Sócrates» de Jacques-Louis David (1787, Museo Metropolitano de Nueva York) muestra a Sócrates señalando hacia arriba mientras toma la copa. Platón está sentado al pie de la cama… aunque en el Fedón (59b) se dice que Platón estaba enfermo y no asistió.",
    reflexion: "Sócrates pudo huir y no lo hizo. ¿Fue coherencia admirable o un error? ¿Hay leyes que debamos desobedecer? Argumenta.",
    quiz: [
      { p: "¿De qué acusaron a Sócrates?", o: ["De impiedad y de corromper a los jóvenes", "De robar el tesoro de la ciudad", "De traicionar a Atenas ante Esparta", "De asesinato"], r: 0, e: "Apología 24b-c: no reconocer a los dioses de la ciudad, introducir nuevas divinidades y corromper a los jóvenes." },
      { p: "¿Qué significa «apología» en griego?", o: ["Discurso de defensa", "Elogio", "Pedir perdón", "Oración fúnebre"], r: 0, e: "Apología = defensa ante un tribunal." },
      { p: "¿Por qué Sócrates no escapó de la cárcel?", o: ["Porque huir sería traicionar las leyes de la ciudad", "Porque estaba enfermo", "Porque no tenía amigos", "Porque no tenía dinero"], r: 0, e: "En el Critón las Leyes le hablan: huir sería destruirlas en lo que de él depende." },
      { p: "¿Qué propuso Sócrates como «pena»?", o: ["Ser alimentado gratis en el Pritaneo", "Un exilio de diez años", "Pagar mil dracmas", "Dejar de filosofar"], r: 0, e: "Apología 36d-37a: el honor de los benefactores de la ciudad." },
      { p: "¿Qué diálogo narra la muerte de Sócrates?", o: ["Fedón", "Banquete", "Menón", "Timeo"], r: 0, e: "Fedón 116a-118a. Sus últimas palabras: un gallo para Asclepio." }
    ]
  },

  /* ============================== PLATÓN ============================== */
  {
    id: "academia", seccion: "platon", quien: "Platón", nombre: "Platón y la Academia", griego: "Ἀκαδήμεια", emoji: "🏫",
    fechas: "428/427 – 348/347 a. C.", lema: "El discípulo que convirtió a su maestro en eterno",
    bio: [
      "Platón nació en Atenas en una familia aristocrática. Joven, quiso dedicarse a la política, pero la muerte de Sócrates lo cambió todo: decidió que sin filosofía no habría ciudad justa (así lo cuenta la Carta VII, cuya autenticidad se discute).",
      "Viajó al sur de Italia, donde conoció a pitagóricos, y a Siracusa (Sicilia), donde intentó tres veces educar a gobernantes tiranos… con malos resultados. Hacia el 387 a. C. fundó en Atenas la Academia, en un bosque dedicado al héroe Academo: una de las primeras «universidades» de la historia.",
      "Escribió diálogos, casi siempre con Sócrates como protagonista. Se suelen agrupar en etapas: juventud (Apología, Critón, Laques), madurez (Fedón, Banquete, República) y vejez (Teeteto, Timeo, Leyes). Es el primer filósofo de Occidente del que conservamos toda su obra."
    ],
    ideas: [
      "Diálogo: Platón escribe teatro filosófico; el lector piensa junto a los personajes.",
      "Academia: estudiaban matemáticas, astronomía, dialéctica y política. Aristóteles fue alumno allí durante unos 20 años.",
      "Mito y razón: Platón usa mitos (la caverna, el carro alado, Er) para decir lo que el argumento solo no alcanza.",
      "Su nombre: según Diógenes Laercio (III 4), se llamaba Aristocles y «Platón» (de platýs, ancho) sería un apodo. Es una tradición antigua, no un dato seguro."
    ],
    frases: [
      { g: "τίς οὖν ἡ παιδεία;", t: "tís oûn hē paideía?", es: "¿Cuál será, pues, la educación?", ref: "Platón, República II 376e", nota: "Paideía (παιδεία): educación, formación integral del ser humano. De aquí el nombre de esta app." },
      { g: "ἀγεωμέτρητος μηδεὶς εἰσίτω", t: "ageōmétrētos mēdeìs eisítō", es: "Que no entre nadie que no sepa geometría.", ref: "Tradición tardía (comentaristas neoplatónicos del siglo VI d. C.)", nota: "Rigor: se dice que estaba en la puerta de la Academia, pero la noticia aparece unos 900 años después. No hay prueba de que existiera." }
    ],
    videos: [
      { id: "VDiyQub6vpw", titulo: "PHILOSOPHY - Plato", canal: "The School of Life", idioma: "Inglés (activa los subtítulos en español)" }
    ],
    curiosidad: "En el fresco «La Escuela de Atenas» (Rafael, 1509-1511, Vaticano), Platón señala hacia arriba y lleva el Timeo; Aristóteles extiende la mano hacia el suelo y lleva la Ética. Muchos estudiosos creen que Rafael le dio a Platón el rostro de Leonardo da Vinci.",
    reflexion: "Platón eligió escribir diálogos y no tratados. ¿Por qué crees que el diálogo puede enseñar a pensar mejor que un libro de respuestas?",
    quiz: [
      { p: "¿Qué institución fundó Platón hacia el 387 a. C.?", o: ["La Academia", "El Liceo", "La Stoa", "El Jardín"], r: 0, e: "La Academia. El Liceo fue de Aristóteles; la Stoa, de los estoicos; el Jardín, de Epicuro." },
      { p: "¿Qué hecho cambió la vida de Platón?", o: ["La condena y muerte de Sócrates", "La caída de Troya", "El nacimiento de Alejandro", "La invención de la escritura"], r: 0, e: "Tras el 399 a. C. renunció a la política tradicional y se dedicó a la filosofía." },
      { p: "¿Qué forma literaria usó Platón?", o: ["El diálogo", "El poema épico", "La novela", "El aforismo suelto"], r: 0, e: "Diálogos, casi siempre con Sócrates como protagonista." },
      { p: "¿Qué significa paideía?", o: ["Educación o formación integral", "Juego de niños", "Ciudad", "Pintura"], r: 0, e: "República II 376e: «¿cuál será, pues, la educación?»." },
      { p: "¿A qué ciudad viajó Platón para intentar educar a un gobernante?", o: ["Siracusa", "Esparta", "Roma", "Alejandría"], r: 0, e: "Siracusa, en Sicilia (Dionisio I, Dionisio II y su amigo Dion)." }
    ]
  },
  {
    id: "ideas", seccion: "platon", quien: "Platón", nombre: "El mundo de las Ideas", griego: "ἰδέα", emoji: "💡",
    fechas: "Teoría de las Ideas", lema: "Lo que ves cambia; lo que piensas permanece",
    bio: [
      "Vemos muchas cosas bellas: una flor, una canción, un rostro. Todas cambian y se acaban. Pero entendemos qué es «lo bello» en sí. Para Platón, eso que entendemos existe de verdad: es una Idea o Forma (idéa, eîdos), eterna, inmutable y perfecta.",
      "Hay así dos niveles de realidad: el mundo sensible (lo que percibimos, cambiante, como pensaba Heráclito) y el mundo inteligible (las Ideas, eternas, como el ser de Parménides). Las cosas sensibles «participan» de las Ideas o las imitan.",
      "¿Cómo conocemos las Ideas si nunca las vimos? En el Menón, Sócrates guía a un joven esclavo sin estudios hasta que resuelve un problema de geometría (82b-85b). Conclusión: aprender es recordar (anámnēsis) lo que el alma ya conocía."
    ],
    ideas: [
      "Idea / Forma: la esencia perfecta de cada cosa (la Justicia en sí, el Triángulo en sí…).",
      "Dualismo: mundo sensible (opinión, dóxa) y mundo inteligible (ciencia, epistḗmē).",
      "Participación (méthexis) e imitación (mímēsis): relación entre cosas e Ideas.",
      "Reminiscencia (anámnēsis): el alma, inmortal, recuerda lo que contempló antes de nacer (Menón 81c-d; Fedón 72e-77a)."
    ],
    frases: [
      { g: "τὸ γὰρ ζητεῖν ἄρα καὶ τὸ μανθάνειν ἀνάμνησις ὅλον ἐστίν", t: "tò gàr zēteîn ára kaì tò manthánein anámnēsis hólon estín", es: "Buscar y aprender no son, en definitiva, otra cosa que recordar.", ref: "Platón, Menón 81d", nota: "Por eso, dice Sócrates, no hay que rendirse ni ser perezosos al investigar." },
      { g: "ἰδέαι γέ που περὶ ταῦτα τὰ σκεύη δύο, μία μὲν κλίνης, μία δὲ τραπέζης", t: "idéai gé pou perì taûta tà skeúē dýo, mía mèn klínēs, mía dè trapézēs", es: "De estos muebles hay dos Ideas: una de la cama y otra de la mesa.", ref: "Platón, República X 596b", nota: "Hay muchas camas, pero una sola Idea de cama, a la que mira el carpintero." },
      { g: "ἐπὶ τὸ πολὺ πέλαγος τετραμμένος τοῦ καλοῦ", t: "epì tò polỳ pélagos tetramménos toû kaloû", es: "Vuelto hacia el inmenso océano de la belleza.", ref: "Platón, Banquete 210d", nota: "Discurso de Diotima: el amor (éros) asciende de un cuerpo bello a la Belleza en sí." }
    ],
    videos: [
      { id: "uLaqau9pfv4", titulo: "Platón: Teoría de las Ideas y Mito de la Caverna", canal: "Unboxing Philosophy", idioma: "Español" },
      { id: "05RGv8xHCw8", titulo: "Platón DEMUESTRA que el ALMA es INMORTAL 😱🔥 (con 3+1 Argumentos!!!)", canal: "Adictos a la Filosofía", idioma: "Español" }
    ],
    curiosidad: "Ningún círculo dibujado es perfectamente redondo, y sin embargo los matemáticos demuestran propiedades exactas del círculo. ¿De qué círculo hablan entonces? Esa es, en el fondo, la pregunta de Platón… y siguen discutiéndola los filósofos de las matemáticas.",
    reflexion: "Piensa en «la justicia». Nunca has visto una sociedad perfectamente justa, pero puedes decir cuándo algo es injusto. ¿De dónde sale esa idea? ¿Le darías la razón a Platón?",
    quiz: [
      { p: "Para Platón, ¿qué son las Ideas?", o: ["Realidades eternas, inmutables y perfectas", "Pensamientos que se nos ocurren", "Sueños", "Palabras inventadas"], r: 0, e: "Las Ideas existen por sí mismas, más allá de las cosas sensibles y de nuestra mente." },
      { p: "¿Qué es la anámnēsis?", o: ["La reminiscencia: aprender es recordar", "Olvidar lo aprendido", "Un tipo de gobierno", "La purificación de las emociones"], r: 0, e: "Menón 81d: «buscar y aprender son recordar»." },
      { p: "¿Qué hace Sócrates con el esclavo en el Menón?", o: ["Lo guía con preguntas hasta resolver un problema de geometría", "Le enseña a leer", "Lo libera", "Le cuenta un mito"], r: 0, e: "Menón 82b-85b: el duplicar el área de un cuadrado." },
      { p: "El mundo sensible es…", o: ["Cambiante: lo percibimos con los sentidos", "Eterno e inmutable", "El lugar de las Ideas", "Lo mismo que el Bien"], r: 0, e: "Lo sensible cambia; de él solo hay opinión (dóxa)." },
      { p: "¿Cuántas Ideas de cama hay, según República X?", o: ["Una sola", "Tantas como camas", "Ninguna", "Dos"], r: 0, e: "República X 596b: muchas camas, una sola Idea de cama." }
    ]
  },
  {
    id: "caverna", seccion: "platon", quien: "Platón", nombre: "La caverna y la línea", griego: "σπήλαιον", emoji: "🕯️",
    fechas: "República VI-VII", lema: "Salir de las sombras duele… pero libera",
    bio: [
      "Imagina prisioneros encadenados desde niños en el fondo de una caverna, mirando la pared. Detrás de ellos arde un fuego y pasan figuras cuyas sombras se proyectan en el muro. Para ellos, las sombras son toda la realidad (República VII 514a-515c).",
      "Si uno es liberado, el fuego lo deslumbra; si lo sacan afuera, el sol lo ciega. Poco a poco ve reflejos, luego las cosas, las estrellas y por fin el sol mismo, que hace posible ver y vivir. El sol simboliza la Idea del Bien (517b-c).",
      "Si regresa a contar lo que vio, los demás se reirían de él y, si pudieran, lo matarían (517a). Es una alusión clara a Sócrates. La alegoría trata sobre la educación: no es meter saber en el alma, sino «girarla» hacia la luz (518b-d)."
    ],
    ideas: [
      "La línea dividida (República VI 509d-511e): imágenes (eikasía) → objetos (pístis) = opinión; entidades matemáticas (diánoia) → Ideas (nóēsis) = ciencia.",
      "El Sol y el Bien: como el sol da luz y vida, el Bien da verdad y ser a las Ideas (508a-509b).",
      "Educación como conversión (periagōgḗ): girar todo el ser hacia la luz.",
      "Compromiso: el liberado debe volver a la caverna para ayudar a los demás (519c-520c)."
    ],
    frases: [
      { g: "ἀπείκασον τοιούτῳ πάθει τὴν ἡμετέραν φύσιν παιδείας τε πέρι καὶ ἀπαιδευσίας", t: "apeíkason toioútōi páthei tḕn hēmetéran phýsin paideías te péri kaì apaideusías", es: "Compara nuestra naturaleza, en lo que toca a la educación y a la falta de ella, con una situación como esta.", ref: "Platón, República VII 514a", nota: "Así empieza la alegoría: ¡es un texto sobre la paideía!" },
      { g: "ἰδὲ γὰρ ἀνθρώπους οἷον ἐν καταγείῳ οἰκήσει σπηλαιώδει", t: "idè gàr anthrṓpous hoîon en katageíōi oikḗsei spēlaiṓdei", es: "Mira: hombres como en una morada subterránea en forma de caverna.", ref: "Platón, República VII 514a", nota: "" },
      { g: "ἐπέκεινα τῆς οὐσίας", t: "epékeina tês ousías", es: "Más allá del ser.", ref: "Platón, República VI 509b", nota: "Así describe Platón el Bien: está por encima incluso de las Ideas. Glaucón responde riéndose: «¡Por Apolo, qué exageración divina!»." }
    ],
    videos: [
      { id: "1RWOpQXTltA", titulo: "Plato’s Allegory of the Cave - Alex Gendler", canal: "TED-Ed", idioma: "Inglés (activa los subtítulos en español)" }
    ],
    curiosidad: "Películas como «Matrix» (1999) o «The Truman Show» (1998) se leen a menudo como versiones modernas de la caverna: personajes que descubren que su mundo era una puesta en escena.",
    reflexion: "¿Cuáles serían hoy las «sombras» de nuestra caverna (redes sociales, publicidad, prejuicios…)? ¿Qué te ayudaría a «girar» hacia la luz?",
    quiz: [
      { p: "En la caverna, ¿qué simboliza el sol?", o: ["La Idea del Bien", "El fuego de los dioses", "El poder político", "La riqueza"], r: 0, e: "República VII 517b-c." },
      { p: "¿Qué ven los prisioneros en la pared?", o: ["Sombras de figuras que pasan delante del fuego", "Las Ideas", "Sus propios rostros", "El mundo exterior"], r: 0, e: "Toman las sombras por la única realidad." },
      { p: "¿Qué pasaría si el liberado volviera a la caverna?", o: ["Se burlarían de él y querrían matarlo", "Lo nombrarían rey", "Nadie lo notaría", "Volvería a ser feliz"], r: 0, e: "República VII 517a: alusión a la muerte de Sócrates." },
      { p: "En la línea dividida, el grado más alto de conocimiento es…", o: ["Nóēsis (inteligencia de las Ideas)", "Eikasía (imaginación)", "Pístis (creencia)", "Dóxa (opinión)"], r: 0, e: "República VI 511d-e: eikasía < pístis < diánoia < nóēsis." },
      { p: "Para Platón, educar es…", o: ["Girar el alma hacia la luz", "Llenar la cabeza de datos", "Obedecer sin preguntar", "Repetir lo que dice la mayoría"], r: 0, e: "República VII 518b-d: la educación como conversión." }
    ]
  },
  {
    id: "alma", seccion: "platon", quien: "Platón", nombre: "El alma y la ciudad justa", griego: "ψυχή καὶ πόλις", emoji: "🐎",
    fechas: "República, Fedro", lema: "Un auriga, dos caballos y una ciudad",
    bio: [
      "El alma tiene tres partes (República IV 439d-441c): la razón (logistikón), que piensa; el ánimo o coraje (thymoeidés), que se indigna y se esfuerza; y el apetito (epithymētikón), que desea comida, placer y dinero.",
      "En el Fedro (246a-254e) Platón lo cuenta como un mito: el alma es un auriga (la razón) que conduce un carro alado con dos caballos, uno noble y dócil (el ánimo) y otro rebelde (el apetito). Vivir bien es conducir en armonía.",
      "La ciudad justa refleja el alma justa: gobernantes-filósofos (razón), guardianes (ánimo) y productores (apetito). La justicia es que cada parte haga lo suyo. Y el gran escándalo: o gobiernan los filósofos, o no habrá fin de los males (República V 473c-d)."
    ],
    ideas: [
      "Virtudes: sabiduría (razón), valentía (ánimo), templanza (armonía, sobre todo del apetito); justicia: cada parte en su función.",
      "Rey-filósofo: gobierna quien conoce el Bien, no quien tiene más votos o dinero.",
      "El anillo de Giges (República II 359c-360d): si fueras invisible, ¿seguirías siendo justo?",
      "Crítica a la democracia de su tiempo: el pueblo puede ser manipulado por demagogos, como un barco sin piloto experto (República VI 488a-489a)."
    ],
    frases: [
      { g: "ἐοικέτω δὴ συμφύτῳ δυνάμει ὑποπτέρου ζεύγους τε καὶ ἡνιόχου", t: "eoikétō dḕ symphýtōi dynámei hypoptérou zeúgous te kaì hēniókhou", es: "Compárese [el alma] con la fuerza natural de una yunta alada y su auriga.", ref: "Platón, Fedro 246a", nota: "Inicio del mito del carro alado." },
      { g: "ἐὰν μή, […] ἢ οἱ φιλόσοφοι βασιλεύσωσιν ἐν ταῖς πόλεσιν", t: "eàn mḗ, […] ḕ hoi philósophoi basileúsōsin en taîs pólesin", es: "A menos que los filósofos reinen en las ciudades [o los gobernantes filosofen de verdad, no habrá fin de los males].", ref: "Platón, República V 473c-d", nota: "Sócrates sabe que la propuesta provocará una «ola» de risas." },
      { g: "τὸ δίκαιον οὐκ ἄλλο τι ἢ τὸ τοῦ κρείττονος συμφέρον", t: "tò díkaion ouk állo ti ḕ tò toû kreíttonos symphéron", es: "Lo justo no es otra cosa que lo que conviene al más fuerte.", ref: "Platón, República I 338c", nota: "Tesis del sofista Trasímaco. ¡Toda la República intenta refutarla!" }
    ],
    videos: [],
    curiosidad: "Platón propuso en la República (V 451c-457c) que las mujeres con aptitudes también pudieran ser guardianas y gobernantes, con la misma educación que los varones. Para la Atenas de su tiempo era una idea rarísima.",
    reflexion: "El anillo de Giges: si nadie pudiera verte, ¿actuarías igual? ¿Eres justo por convicción o por miedo a que te descubran?",
    quiz: [
      { p: "¿Cuáles son las tres partes del alma según Platón?", o: ["Razón, ánimo y apetito", "Cuerpo, mente y espíritu", "Agua, aire y fuego", "Memoria, voluntad y fe"], r: 0, e: "República IV 439d-441c: logistikón, thymoeidés, epithymētikón." },
      { p: "En el mito del carro alado, ¿qué representa el auriga?", o: ["La razón", "El apetito", "El cuerpo", "Los dioses"], r: 0, e: "Fedro 246a-254e: el auriga conduce dos caballos." },
      { p: "¿Quiénes deben gobernar la ciudad ideal?", o: ["Los filósofos", "Los más ricos", "Los guerreros más fuertes", "Los sorteados al azar"], r: 0, e: "República V 473c-d: el rey-filósofo." },
      { p: "¿Qué plantea el mito del anillo de Giges?", o: ["Si seguiríamos siendo justos siendo invisibles", "Cómo nace el universo", "Cómo se casaban los reyes", "Por qué hay estaciones"], r: 0, e: "República II 359c-360d, contado por Glaucón." },
      { p: "Para Trasímaco, ¿qué es lo justo?", o: ["Lo que conviene al más fuerte", "Dar a cada uno lo suyo", "Lo que agrada a los dioses", "Decir siempre la verdad"], r: 0, e: "República I 338c." }
    ]
  },

  /* =========================== ARISTÓTELES =========================== */
  {
    id: "liceo", seccion: "aristoteles", quien: "Aristóteles", nombre: "El lector del Liceo", griego: "Λύκειον", emoji: "📚",
    fechas: "384 – 322 a. C.", lema: "Amigo de Platón, pero más amigo de la verdad",
    bio: [
      "Aristóteles nació en Estagira (Calcídica, norte de Grecia). Su padre, Nicómaco, era médico del rey de Macedonia. A los 17 años llegó a la Academia de Platón y se quedó unos 20 años, hasta la muerte de su maestro (347 a. C.).",
      "Luego vivió en Asos y en la isla de Lesbos, donde estudió animales marinos con Teofrasto. Hacia el 343 a. C. el rey Filipo II lo llamó como maestro de su hijo, el futuro Alejandro Magno.",
      "En el 335 a. C. fundó en Atenas su propia escuela, el Liceo. Sus alumnos fueron llamados peripatéticos por el perípatos, el paseo cubierto donde enseñaban. Tras la muerte de Alejandro (323 a. C.) se fue a Calcis, donde murió al año siguiente."
    ],
    ideas: [
      "Crítica a Platón: las Ideas separadas no explican el cambio ni el conocimiento de las cosas (Metafísica I 9). La forma está EN las cosas.",
      "Investigador total: lógica, física, biología, psicología, ética, política, retórica, poética.",
      "Observación: describió unas 500 especies animales; fue pionero de la biología.",
      "Lo que conservamos son sobre todo sus «apuntes de clase»; sus obras pulidas para el público se perdieron."
    ],
    frases: [
      { g: "ἀμφοῖν γὰρ ὄντοιν φίλοιν ὅσιον προτιμᾶν τὴν ἀλήθειαν", t: "amphoîn gàr óntoin phíloin hósion protimân tḕn alḗtheian", es: "Siendo ambos amigos, es sagrado preferir la verdad.", ref: "Aristóteles, Ética a Nicómaco I 6, 1096a16-17", nota: "Lo dice al criticar la Idea del Bien de Platón. De aquí viene el dicho latino posterior «Amicus Plato, sed magis amica veritas», que NO es una cita literal de Aristóteles." },
      { g: "πάντες ἄνθρωποι τοῦ εἰδέναι ὀρέγονται φύσει", t: "pántes ánthrōpoi toû eidénai orégontai phýsei", es: "Todos los seres humanos desean por naturaleza saber.", ref: "Aristóteles, Metafísica I 1, 980a21", nota: "Primera línea de la Metafísica. La prueba: amamos nuestros sentidos, sobre todo la vista, aunque no nos sirvan para nada práctico." },
      { g: "περιπατητικοί", t: "peripatētikoí", es: "Los peripatéticos: los del paseo.", ref: "Diógenes Laercio, Vidas V 2", nota: "Por el perípatos (περίπατος) del Liceo. La anécdota de que enseñaba caminando es antigua, pero quizá exagerada." }
    ],
    videos: [
      { id: "csIW4W_DYX4", titulo: "PHILOSOPHY - Aristotle", canal: "The School of Life", idioma: "Inglés (activa los subtítulos en español)" }
    ],
    curiosidad: "El título «Metafísica» no lo puso Aristóteles. Probablemente viene de la edición de sus obras atribuida a Andrónico de Rodas (siglo I a. C.): eran los libros colocados «después de los de física» (tà metà tà physiká).",
    reflexion: "Aristóteles discrepó de su maestro por amor a la verdad. ¿Cuándo es valioso contradecir a quien admiramos? ¿Cómo hacerlo con respeto?",
    quiz: [
      { p: "¿Dónde nació Aristóteles?", o: ["En Estagira", "En Atenas", "En Mileto", "En Siracusa"], r: 0, e: "Estagira, en la Calcídica; por eso a veces lo llaman «el Estagirita»." },
      { p: "¿A quién educó Aristóteles?", o: ["A Alejandro Magno", "A Pericles", "A Julio César", "A Dionisio de Siracusa"], r: 0, e: "Hacia el 343 a. C., por encargo del rey Filipo II de Macedonia." },
      { p: "¿Cómo se llamaba la escuela de Aristóteles?", o: ["Liceo", "Academia", "Ágora", "Pritaneo"], r: 0, e: "El Liceo (Lýkeion), fundado hacia el 335 a. C." },
      { p: "¿Cuántos años pasó en la Academia de Platón?", o: ["Unos 20", "Uno", "Cinco", "Cincuenta"], r: 0, e: "De los 17 a los 37 años aproximadamente, hasta la muerte de Platón." },
      { p: "¿Qué critica Aristóteles a Platón?", o: ["Que separe las Ideas de las cosas", "Que haga preguntas", "Que escriba diálogos", "Que estudie matemáticas"], r: 0, e: "Para Aristóteles la forma está en las cosas mismas (Metafísica I 9)." }
    ]
  },
  {
    id: "causas", seccion: "aristoteles", quien: "Aristóteles", nombre: "Sustancia, causas y cambio", griego: "οὐσία", emoji: "🌳",
    fechas: "Física y Metafísica", lema: "La bellota ya es, en potencia, un roble",
    bio: [
      "Para Aristóteles lo verdaderamente real son las cosas concretas: este caballo, esta persona. Las llama sustancias (ousía). Cada sustancia es un compuesto de materia (de qué está hecha) y forma (lo que la hace ser lo que es): es el hilemorfismo.",
      "¿Cómo explicar el cambio, que había enfrentado a Heráclito y Parménides? Con acto y potencia: la bellota no es un roble, pero puede llegar a serlo. Cambiar es pasar de la potencia al acto. Así, el cambio no es pasar «de la nada al ser».",
      "Conocer algo es conocer sus causas, que son cuatro (Física II 3, 194b23-195a3): material, formal, eficiente y final. El ejemplo clásico es una estatua: el bronce, la figura, el escultor y el fin para el que se hace."
    ],
    ideas: [
      "Sustancia (ousía): lo que existe por sí mismo; los demás modos de ser (cantidad, cualidad, lugar…) existen en ella. Son las categorías.",
      "Materia (hýlē) y forma (morphḗ, eîdos): inseparables en las cosas.",
      "Acto (enérgeia) y potencia (dýnamis): lo que algo es y lo que puede llegar a ser.",
      "Motor inmóvil: el primer principio del movimiento, que mueve sin ser movido, «como lo amado» (Metafísica XII 7)."
    ],
    frases: [
      { g: "τὸ δὲ ὂν λέγεται μὲν πολλαχῶς", t: "tò dè òn légetai mèn pollakhôs", es: "El ser se dice de muchas maneras.", ref: "Aristóteles, Metafísica IV 2, 1003a33", nota: "Contra Parménides: «ser» no significa una sola cosa." },
      { g: "κινεῖ δὴ ὡς ἐρώμενον", t: "kineî dḕ hōs erṓmenon", es: "Mueve como lo amado.", ref: "Aristóteles, Metafísica XII 7, 1072b3", nota: "El motor inmóvil no empuja: atrae, como lo que se desea atrae a quien lo desea." },
      { g: "ἡ νόησις νοήσεως νόησις", t: "hē nóēsis noḗseōs nóēsis", es: "Su pensar es pensamiento del pensamiento.", ref: "Aristóteles, Metafísica XII 9, 1074b34-35", nota: "Así describe la actividad del primer motor: pensarse a sí mismo." }
    ],
    videos: [
      { id: "PM0V9IuYDj8", titulo: "La Metafísica en Aristóteles", canal: "Unboxing Philosophy", idioma: "Español" }
    ],
    curiosidad: "Que lo «final» sea una causa nos suena raro: ¿cómo puede algo futuro causar algo presente? Aristóteles piensa en la naturaleza: las raíces crecen hacia abajo «para» nutrir la planta (Física II 8, 199a23-30). La biología moderna sigue discutiendo cómo hablar de funciones.",
    reflexion: "Piensa en ti mismo con acto y potencia: ¿qué eres hoy en acto y qué eres en potencia? ¿Qué necesitas para pasar de una cosa a la otra?",
    quiz: [
      { p: "En una estatua de bronce, ¿cuál es la causa material?", o: ["El bronce", "El escultor", "La figura", "Adornar el templo"], r: 0, e: "Física II 3, 194b24: el bronce de la estatua." },
      { p: "¿Qué es el hilemorfismo?", o: ["La tesis de que las sustancias son materia y forma", "El estudio de los astros", "Un tipo de gobierno", "La teoría del alma tripartita"], r: 0, e: "De hýlē (materia) y morphḗ (forma)." },
      { p: "Una bellota es un roble…", o: ["En potencia", "En acto", "En idea", "En ningún sentido"], r: 0, e: "Puede llegar a ser roble: está en potencia." },
      { p: "En una estatua, el escultor es la causa…", o: ["Eficiente", "Material", "Formal", "Final"], r: 0, e: "La causa eficiente es el agente que produce el cambio." },
      { p: "¿Cómo mueve el motor inmóvil?", o: ["Como lo amado: atrayendo", "Empujando con fuerza", "Por azar", "Mediante átomos"], r: 0, e: "Metafísica XII 7, 1072b3." }
    ]
  },
  {
    id: "logica", seccion: "aristoteles", quien: "Aristóteles", nombre: "Lógica: el arte de razonar", griego: "συλλογισμός", emoji: "🧩",
    fechas: "Órganon", lema: "Si las premisas son verdad, la conclusión no puede fallar",
    bio: [
      "Aristóteles fue el primero en estudiar de forma sistemática cómo razonamos bien. Sus obras de lógica se reunieron más tarde con el nombre de Órganon, «instrumento»: la lógica es la herramienta de todas las ciencias.",
      "Su gran invento es el silogismo: un razonamiento en el que, puestas ciertas premisas, se sigue necesariamente una conclusión (Primeros Analíticos I 1, 24b18-20). Ejemplo: «Todo mamífero es animal; todo perro es mamífero; luego todo perro es animal».",
      "Lo importante es la forma: un silogismo es válido si la conclusión se sigue, sean cuales sean los contenidos. Y todo razonamiento descansa en el principio más firme: es imposible que algo sea y no sea a la vez y en el mismo sentido (Metafísica IV 3, 1005b19-20)."
    ],
    ideas: [
      "Premisa mayor, premisa menor y conclusión, unidas por un término medio que desaparece en la conclusión.",
      "Validez ≠ verdad: un argumento puede ser válido con premisas falsas.",
      "Principio de no contradicción: la base de todo diálogo racional.",
      "Categorías (Categorías 4): sustancia, cantidad, cualidad, relación, lugar, tiempo, posición, estado, acción y pasión."
    ],
    frases: [
      { g: "συλλογισμὸς δέ ἐστι λόγος ἐν ᾧ τεθέντων τινῶν ἕτερόν τι τῶν κειμένων ἐξ ἀνάγκης συμβαίνει τῷ ταῦτα εἶναι", t: "syllogismòs dé esti lógos en hôi tethéntōn tinôn héterón ti tôn keiménōn ex anánkēs symbaínei tôi taûta eînai", es: "Un silogismo es un razonamiento en el que, puestas ciertas cosas, se sigue necesariamente algo distinto de lo puesto, por el hecho de ser ellas así.", ref: "Aristóteles, Primeros Analíticos I 1, 24b18-20", nota: "La primera definición de «deducción» de la historia." },
      { g: "τὸ γὰρ αὐτὸ ἅμα ὑπάρχειν τε καὶ μὴ ὑπάρχειν ἀδύνατον τῷ αὐτῷ καὶ κατὰ τὸ αὐτό", t: "tò gàr autò háma hypárkhein te kaì mḕ hypárkhein adýnaton tôi autôi kaì katà tò autó", es: "Es imposible que lo mismo pertenezca y no pertenezca a la vez a lo mismo y en el mismo sentido.", ref: "Aristóteles, Metafísica IV 3, 1005b19-20", nota: "El principio de no contradicción: «el más firme de todos»." }
    ],
    videos: [],
    curiosidad: "El famoso ejemplo «Todos los hombres son mortales; Sócrates es hombre; luego Sócrates es mortal» NO aparece en Aristóteles: es de manuales posteriores. Aristóteles usaba sobre todo letras como variables: «si A se dice de todo B, y B de todo C…» (Primeros Analíticos I 4, 25b37-39). ¡Fue el primero en usar variables en lógica!",
    reflexion: "Busca en redes o noticias un argumento que te parezca tramposo. ¿Falla una premisa o falla la forma del razonamiento?",
    quiz: [
      { p: "¿Qué es un silogismo?", o: ["Un razonamiento en que de unas premisas se sigue necesariamente una conclusión", "Un poema", "Una pregunta sin respuesta", "Una definición de virtud"], r: 0, e: "Primeros Analíticos I 1, 24b18-20." },
      { p: "¿Cómo se llama el conjunto de obras lógicas de Aristóteles?", o: ["Órganon", "Corpus Hippocraticum", "Ilíada", "Enéadas"], r: 0, e: "Órganon = instrumento, herramienta." },
      { p: "Un argumento válido con premisas falsas…", o: ["Puede tener una conclusión falsa", "Siempre tiene conclusión verdadera", "No existe", "Es una falacia siempre"], r: 0, e: "Validez es cuestión de forma; la verdad depende de las premisas." },
      { p: "«Es imposible que algo sea y no sea a la vez en el mismo sentido» es el principio de…", o: ["No contradicción", "Identidad de los indiscernibles", "Causalidad", "Razón suficiente"], r: 0, e: "Metafísica IV 3, 1005b19-20." },
      { p: "¿Aparece en Aristóteles el ejemplo «Sócrates es mortal»?", o: ["No, es de manuales posteriores", "Sí, en la Poética", "Sí, en la Apología", "Sí, en la República"], r: 0, e: "Aristóteles usaba letras como variables." }
    ]
  },
  {
    id: "etica", seccion: "aristoteles", quien: "Aristóteles", nombre: "Felicidad y justo medio", griego: "εὐδαιμονία", emoji: "⚖️",
    fechas: "Ética a Nicómaco", lema: "Somos lo que hacemos repetidamente",
    bio: [
      "Todo lo que hacemos busca un fin, y el fin último que todos buscan es la felicidad (eudaimonía). Pero no es placer, ni fama, ni riqueza: es vivir realizando de manera excelente lo propio del ser humano, la actividad racional (Ética a Nicómaco I 7, 1097b22-1098a20).",
      "La virtud ética no viene de nacimiento ni de leer: se forma con hábitos (II 1). Uno se hace justo haciendo cosas justas, y valiente haciendo cosas valientes. La palabra «ética» viene de êthos, carácter, emparentada con éthos, costumbre.",
      "La virtud es un término medio entre dos vicios, uno por exceso y otro por defecto: la valentía está entre la temeridad y la cobardía (II 7, 1107a33-b4). Pero el medio es «relativo a nosotros», no una media matemática: la comida justa para el luchador Milón no es la de un principiante (II 6, 1106a36-b4)."
    ],
    ideas: [
      "Eudaimonía: plenitud de vida a lo largo de toda una vida, no un instante.",
      "Virtudes éticas (por hábito) y dianoéticas (de la inteligencia, como la prudencia y la sabiduría).",
      "Prudencia (phrónēsis): saber deliberar qué es lo correcto aquí y ahora.",
      "Amistad (philía): por utilidad, por placer y, la más perfecta, por virtud (libros VIII-IX)."
    ],
    frases: [
      { g: "μία γὰρ χελιδὼν ἔαρ οὐ ποιεῖ, οὐδὲ μία ἡμέρα", t: "mía gàr khelidṑn éar ou poieî, oudè mía hēméra", es: "Una golondrina no hace primavera, ni tampoco un solo día.", ref: "Aristóteles, Ética a Nicómaco I 7, 1098a18-19", nota: "En español decimos «no hace verano», ¡pero el griego dice ἔαρ, primavera! La felicidad pide una vida entera." },
      { g: "ἔστιν ἄρα ἡ ἀρετὴ ἕξις προαιρετική, ἐν μεσότητι οὖσα τῇ πρὸς ἡμᾶς", t: "éstin ára hē aretḕ héxis proairetikḗ, en mesótēti oûsa têi pròs hēmâs", es: "La virtud es, pues, un hábito que elige, consistente en un término medio relativo a nosotros.", ref: "Aristóteles, Ética a Nicómaco II 6, 1106b36-1107a1", nota: "La definición sigue: «determinado por la razón, tal como lo determinaría el prudente»." },
      { g: "ἡ δ’ ἠθικὴ ἐξ ἔθους περιγίνεται", t: "hē d’ ēthikḕ ex éthous perigínetai", es: "La virtud ética nace del hábito.", ref: "Aristóteles, Ética a Nicómaco II 1, 1103a17", nota: "Juego de palabras: ēthikḗ (ética) viene de éthos (costumbre)." },
      { g: "ἄνευ γὰρ φίλων οὐδεὶς ἕλοιτ’ ἂν ζῆν, ἔχων τὰ λοιπὰ ἀγαθὰ πάντα", t: "áneu gàr phílōn oudeìs héloit’ àn zên, ékhōn tà loipà agathà pánta", es: "Sin amigos nadie querría vivir, aunque tuviera todos los demás bienes.", ref: "Aristóteles, Ética a Nicómaco VIII 1, 1155a5-6", nota: "" }
    ],
    videos: [
      { id: "ZhN-grPFGQI", titulo: "La ÉTICA de Aristóteles 😎 (FÁCIL y en unos 15 Minutos)", canal: "Adictos a la Filosofía", idioma: "Español" },
      { id: "qYU0hTprTAc", titulo: "La Ética y la Política en Aristóteles", canal: "Unboxing Philosophy", idioma: "Español" }
    ],
    curiosidad: "La frase «Somos lo que hacemos repetidamente; la excelencia no es un acto, sino un hábito» circula como cita de Aristóteles, pero es del escritor Will Durant (1926), que resumía la Ética a Nicómaco II 1-4. ¡Buen resumen, falsa atribución!",
    reflexion: "Elige una virtud que quieras cultivar. ¿Cuáles serían sus dos vicios (exceso y defecto) en tu vida diaria? ¿Qué hábito pequeño podrías empezar hoy?",
    quiz: [
      { p: "Para Aristóteles, ¿qué es la eudaimonía?", o: ["La felicidad como vida plena según la virtud y la razón", "El placer inmediato", "Tener mucho dinero", "La fama"], r: 0, e: "Ética a Nicómaco I 7." },
      { p: "¿Cómo se adquiere la virtud ética?", o: ["Por hábito, practicándola", "De nacimiento", "Leyendo libros", "Por suerte"], r: 0, e: "Ética a Nicómaco II 1: «nos hacemos justos practicando la justicia»." },
      { p: "La valentía es el término medio entre…", o: ["Temeridad y cobardía", "Avaricia y generosidad", "Orgullo y alegría", "Pereza y sueño"], r: 0, e: "Ética a Nicómaco II 7, 1107a33-b4." },
      { p: "¿Por qué el término medio es «relativo a nosotros»?", o: ["Porque depende de la persona y la situación, no es una media matemática", "Porque cada uno inventa su moral", "Porque lo decide la mayoría", "Porque no existe"], r: 0, e: "El ejemplo de Milón: lo justo para un atleta no es lo justo para un principiante." },
      { p: "¿Qué dice el griego en «una golondrina no hace…»?", o: ["Primavera (ἔαρ)", "Verano", "Invierno", "Otoño"], r: 0, e: "Ética a Nicómaco I 7, 1098a18." }
    ]
  },
  {
    id: "polis", seccion: "aristoteles", quien: "Aristóteles", nombre: "Animal político y poeta", griego: "ζῷον πολιτικόν", emoji: "🎭",
    fechas: "Política y Poética", lema: "Solo el ser humano tiene palabra para hablar de lo justo",
    bio: [
      "El ser humano es por naturaleza un animal político (Política I 2, 1253a2-3): solo se realiza plenamente en la pólis. Las abejas viven en grupo, pero solo el ser humano tiene lógos, palabra, para deliberar sobre lo útil y lo justo (1253a9-18).",
      "Con sus alumnos reunió las constituciones de 158 ciudades (solo conservamos la de Atenas). Clasificó los gobiernos según quién manda —uno, pocos o muchos— y para quién: rectos si buscan el bien común (monarquía, aristocracia, politeía) y desviados si buscan el propio (tiranía, oligarquía, democracia en sentido de gobierno de los pobres para sí) (III 7).",
      "En la Poética analizó la tragedia: imita acciones serias y, mediante la compasión y el temor, produce la catarsis, purificación de esas emociones (1449b24-28). Y añadió algo audaz: la poesía es más filosófica que la historia, porque dice lo que podría pasar, lo universal (1451b5-7)."
    ],
    ideas: [
      "Zôion politikón: sin comunidad no hay vida humana plena; quien vive sin ciudad es «bestia o dios» (1253a29).",
      "Bien común: criterio para distinguir buenos y malos gobiernos.",
      "Politeía: régimen mixto, con una amplia clase media, que Aristóteles considera el más estable (IV 11).",
      "Catarsis (κάθαρσις): la tragedia nos hace vivir emociones intensas y salir de ellas transformados."
    ],
    frases: [
      { g: "ὁ ἄνθρωπος φύσει πολιτικὸν ζῷον", t: "ho ánthrōpos phýsei politikòn zôion", es: "El ser humano es por naturaleza un animal político.", ref: "Aristóteles, Política I 2, 1253a2-3", nota: "«Político» = propio de la pólis, de la vida en comunidad." },
      { g: "λόγον δὲ μόνον ἄνθρωπος ἔχει τῶν ζῴων", t: "lógon dè mónon ánthrōpos ékhei tôn zṓiōn", es: "Solo el ser humano, entre los animales, tiene palabra.", ref: "Aristóteles, Política I 2, 1253a9-10", nota: "La voz expresa placer y dolor; la palabra, lo justo y lo injusto." },
      { g: "δι’ ἐλέου καὶ φόβου περαίνουσα τὴν τῶν τοιούτων παθημάτων κάθαρσιν", t: "di’ eléou kaì phóbou peraínousa tḕn tôn toioútōn pathēmátōn kátharsin", es: "Mediante la compasión y el temor, lleva a cabo la purificación de tales emociones.", ref: "Aristóteles, Poética 6, 1449b27-28", nota: "Final de la definición de tragedia. Qué es exactamente la catarsis se discute desde el Renacimiento." },
      { g: "φιλοσοφώτερον καὶ σπουδαιότερον ποίησις ἱστορίας ἐστίν", t: "philosophṓteron kaì spoudaióteron poíēsis historías estín", es: "La poesía es más filosófica y más seria que la historia.", ref: "Aristóteles, Poética 9, 1451b5-6", nota: "La historia cuenta lo que pasó; la poesía, lo que podría pasar: lo universal." }
    ],
    videos: [],
    curiosidad: "La novela «El nombre de la rosa» de Umberto Eco (1980) gira en torno a un libro perdido: el segundo libro de la Poética de Aristóteles, dedicado a la comedia. Que existió lo sugiere la propia Poética (6, 1449b21-22), pero nunca se ha encontrado.",
    reflexion: "¿Una película o serie te ha producido «catarsis»? Cuenta cuál y qué emociones viviste. ¿Saliste distinto?",
    quiz: [
      { p: "¿Qué significa que el ser humano es un «animal político»?", o: ["Que por naturaleza vive y se realiza en comunidad", "Que todos deben ser políticos", "Que le gustan las elecciones", "Que es un animal salvaje"], r: 0, e: "Política I 2, 1253a2-3." },
      { p: "¿Qué tiene el ser humano que no tienen las abejas, según Aristóteles?", o: ["Lógos: palabra para deliberar sobre lo justo", "Vida en grupo", "Voz", "Alas"], r: 0, e: "Política I 2, 1253a9-18." },
      { p: "Un gobierno es recto, según Aristóteles, si…", o: ["Busca el bien común", "Lo gobierna una sola persona", "Lo gobiernan los ricos", "Tiene un gran ejército"], r: 0, e: "Política III 7: rectos (bien común) frente a desviados (bien propio)." },
      { p: "¿Qué produce la tragedia mediante la compasión y el temor?", o: ["La catarsis", "La aporía", "La anámnesis", "La akrasía"], r: 0, e: "Poética 6, 1449b27-28." },
      { p: "¿Por qué la poesía es más filosófica que la historia?", o: ["Porque dice lo universal, lo que podría pasar", "Porque rima", "Porque es más antigua", "Porque la escriben filósofos"], r: 0, e: "Poética 9, 1451b5-7." }
    ]
  }
];

/* ---------------------- Juego: Duelo con Sócrates (élenchos) ----------------------
   Cada reto reproduce, simplificado, un intento real de definición refutado en un diálogo. */
const ELENCHOS = [
  {
    id: "justicia", tema: "¿Qué es la justicia?", fuente: "República I 331c-339e", emoji: "⚖️",
    rondas: [
      { def: "Decir la verdad y devolver lo que uno ha recibido.", quien: "Céfalo", ref: "331c",
        contra: "Si un amigo te prestó un cuchillo estando cuerdo, y luego enloquece y te lo pide, ¿es justo devolvérselo?",
        buena: "No, sería peligroso: la definición falla.", mala: "Sí, una deuda es una deuda.", porque: "Céfalo mismo admite que no: devolver un arma a un loco no es justo. Una regla fija no basta para definir la justicia." },
      { def: "Dar a cada uno lo que se le debe: hacer bien a los amigos y mal a los enemigos.", quien: "Polemarco", ref: "331e-332d",
        contra: "¿Puede el justo, con su justicia, volver peores a los demás? Dañar a alguien lo hace peor, y la justicia es una virtud humana…",
        buena: "Tienes razón: el justo no daña a nadie.", mala: "Sí, a los enemigos hay que destruirlos.", porque: "Sócrates concluye que no es propio del justo dañar a nadie (335d-e), ni siquiera a sus enemigos." },
      { def: "Lo justo es lo que conviene al más fuerte.", quien: "Trasímaco", ref: "338c",
        contra: "Los gobernantes a veces se equivocan y mandan lo que les perjudica. Si obedecerlos es justo, entonces lo justo sería hacer lo que no les conviene…",
        buena: "Es verdad, me contradigo.", mala: "Los fuertes nunca se equivocan.", porque: "339c-e: si los gobernantes pueden errar, obedecerlos a veces daña al más fuerte. La definición se contradice." }
    ],
    aporia: "La República dedica nueve libros más a buscar la respuesta: la justicia es que cada parte del alma y de la ciudad cumpla su función bajo la guía de la razón."
  },
  {
    id: "valentia", tema: "¿Qué es la valentía?", fuente: "Laques 190e-193d", emoji: "🛡️",
    rondas: [
      { def: "Quedarse en el puesto, defenderse y no huir.", quien: "Laques", ref: "190e",
        contra: "Los escitas luchan huyendo y volviendo, y en Platea los espartanos retrocedieron para luego vencer. ¿No eran valientes?",
        buena: "Sí lo eran: mi definición es demasiado estrecha.", mala: "No, huir siempre es cobardía.", porque: "191a-c: la definición solo cubre un caso (la infantería que resiste) y deja fuera otros casos valientes." },
      { def: "Una cierta firmeza (perseverancia) del alma.", quien: "Laques", ref: "192b-c",
        contra: "¿Y la firmeza insensata? Quien persevera tontamente en algo dañino, ¿es valiente? La valentía es algo bello y bueno…",
        buena: "No: la firmeza insensata no es valentía.", mala: "Sí, toda firmeza es valiente.", porque: "192c-d: la firmeza sin sensatez es dañina, así que no puede ser la valentía, que es algo bueno." },
      { def: "La firmeza sensata.", quien: "Laques", ref: "192d-193d",
        contra: "Quien resiste en la batalla sabiendo que llegan refuerzos y tiene ventaja, ¿es más valiente que quien resiste sin esa ventaja?",
        buena: "Parece más valiente el que no tiene ventaja… estamos confundidos.", mala: "Claro, el que calcula mejor es el más valiente.", porque: "193a-d: el más «sensato» parece menos valiente. Laques queda en aporía y confiesa que no sabe decir lo que cree saber." }
    ],
    aporia: "El Laques termina sin definición. Pero los generales ya no creen saber lo que no saben… y eso es el comienzo de la sabiduría."
  },
  {
    id: "piedad", tema: "¿Qué es la piedad?", fuente: "Eutifrón 5d-11b", emoji: "🏺",
    rondas: [
      { def: "Lo que hago ahora: acusar a quien comete injusticia, aunque sea mi propio padre.", quien: "Eutifrón", ref: "5d-e",
        contra: "Te pedí la forma que hace pías a todas las acciones pías, no un ejemplo. ¿No hay muchas otras cosas pías?",
        buena: "Sí: di un ejemplo, no una definición.", mala: "Mi caso es la definición.", porque: "6d-e: Sócrates no busca ejemplos, sino la Idea (eîdos) común a todos los casos." },
      { def: "Lo pío es lo que agrada a los dioses.", quien: "Eutifrón", ref: "6e-7a",
        contra: "Pero los dioses, según los mitos, discuten entre sí. Lo que agrada a uno disgusta a otro. ¿Lo mismo sería pío e impío?",
        buena: "Sería absurdo: debo corregirla.", mala: "Los dioses nunca discuten.", porque: "7b-8a: si los dioses discrepan, una misma acción sería pía e impía a la vez." },
      { def: "Lo pío es lo que agrada a TODOS los dioses.", quien: "Eutifrón", ref: "9e",
        contra: "¿Lo pío es amado por los dioses porque es pío, o es pío porque lo aman?",
        buena: "Lo aman porque es pío… entonces no dije qué ES.", mala: "Es pío solo porque lo aman, y ya.", porque: "10a-11b: si lo aman porque es pío, «ser amado» es solo un efecto, no su esencia. Eutifrón se marcha apurado sin responder." }
    ],
    aporia: "El dilema de Eutifrón sigue vivo: ¿algo es bueno porque una autoridad lo manda, o la autoridad lo manda porque es bueno?"
  }
];

/* ---------------------- Juego: Escapa de la caverna ---------------------- */
const SOMBRAS = [
  { e: "🐎", o: ["Un caballo", "Un perro", "Una vaca", "Un dragón"] },
  { e: "🏺", o: ["Un ánfora", "Una lámpara", "Un casco", "Una copa"] },
  { e: "🦉", o: ["Una lechuza", "Un gato", "Una paloma", "Un murciélago"] },
  { e: "🌳", o: ["Un árbol", "Una nube", "Una antorcha", "Una columna"] },
  { e: "🐟", o: ["Un pez", "Una hoja", "Un barco", "Un pájaro"] },
  { e: "🗡️", o: ["Una espada", "Una cruz", "Una llave", "Una flecha"] },
  { e: "🐢", o: ["Una tortuga", "Una piedra", "Un erizo", "Un escudo"] },
  { e: "🎻", o: ["Un instrumento de cuerda", "Una raqueta", "Una pala", "Un espejo"] }
];
const LINEA = [
  { t: "La sombra de un árbol en el suelo", s: 0 }, { t: "Tu reflejo en un espejo", s: 0 }, { t: "Una foto de un caballo", s: 0 }, { t: "Un video viral editado", s: 0 },
  { t: "Un árbol de tu barrio", s: 1 }, { t: "Tu celular", s: 1 }, { t: "Un caballo real", s: 1 }, { t: "Una mesa de madera", s: 1 },
  { t: "El triángulo que estudia la geometría", s: 2 }, { t: "El número 7", s: 2 }, { t: "El círculo perfecto de una demostración", s: 2 },
  { t: "La Justicia en sí", s: 3 }, { t: "La Belleza en sí", s: 3 }, { t: "La Idea del Bien", s: 3 }
];
const SEGMENTOS = [
  { n: "Eikasía", d: "Imaginación: imágenes, sombras, reflejos", c: "#6b5a8e" },
  { n: "Pístis", d: "Creencia: las cosas sensibles", c: "#8c6bb1" },
  { n: "Diánoia", d: "Razonamiento: entidades matemáticas", c: "#5b8cff" },
  { n: "Nóēsis", d: "Inteligencia: las Ideas", c: "#ffd76a" }
];

/* ---------------------- Juego: El auriga (alma tripartita) ---------------------- */
const AURIGA = [
  { t: "Tienes mucha sed y ves agua, pero sabes que está contaminada. Algo en ti dice: «¡Bébela ya!».", p: 2 },
  { t: "…y otra cosa en ti te detiene: «No, te va a enfermar».", p: 0 },
  { t: "Ves que humillan a un compañero y sientes indignación: quieres defenderlo.", p: 1 },
  { t: "Calculas cuántas horas necesitas estudiar para el examen del viernes.", p: 0 },
  { t: "Quieres comprarte otra camiseta aunque ya gastaste toda la mesada.", p: 2 },
  { t: "Te da rabia contigo mismo por haber cedido a la pereza.", p: 1 },
  { t: "Te esfuerzas en el entrenamiento porque no quieres rendirte.", p: 1 },
  { t: "Piensas si una noticia es verdadera antes de compartirla.", p: 0 },
  { t: "Te provoca seguir viendo videos a la 1 de la mañana.", p: 2 },
  { t: "Leoncio quiere mirar unos cadáveres y se enfurece consigo mismo por desearlo (República IV 439e-440a).", p: 1 }
];
const PARTES = [
  { n: "Razón", g: "λογιστικόν", e: "🧑‍✈️", d: "El auriga" },
  { n: "Ánimo", g: "θυμοειδές", e: "🐎", d: "Caballo blanco" },
  { n: "Apetito", g: "ἐπιθυμητικόν", e: "🐴", d: "Caballo negro" }
];

/* ---------------------- Juego: Las cuatro causas ---------------------- */
const CAUSAS = [
  { obj: "Una estatua de bronce", e: "🗿", c: ["El bronce", "La figura de la estatua", "El escultor", "Honrar al dios"], ref: "Física II 3, 194b24-26" },
  { obj: "Una casa", e: "🏠", c: ["Ladrillos y madera", "El plano de la casa", "El constructor", "Proteger y dar refugio"], ref: "Física II 3; Metafísica VIII 2" },
  { obj: "Un roble", e: "🌳", c: ["La madera y la savia", "La forma propia del roble", "El roble que dio la bellota", "Llegar a ser un roble pleno"], ref: "Física II 7-8" },
  { obj: "Un cuchillo", e: "🔪", c: ["El hierro", "La forma de hoja con filo", "El herrero", "Cortar"], ref: "Ejemplo didáctico" },
  { obj: "Tu celular", e: "📱", c: ["Vidrio, metal y silicio", "Su diseño", "La fábrica y sus técnicos", "Comunicarte"], ref: "Ejemplo actual" },
  { obj: "Un hijo", e: "👶", c: ["Lo que aporta el cuerpo de la madre", "La forma humana", "El padre (según Aristóteles)", "Llegar a ser adulto"], ref: "Física II 3, 194b30; Generación de los animales I 20" }
];
const NOMBRES_CAUSA = ["Material", "Formal", "Eficiente", "Final"];

/* ---------------------- Juego: Fábrica de silogismos ---------------------- */
const SILOGISMOS = [
  { p: ["Todo mamífero es vertebrado.", "Toda ballena es mamífero."], c: "Toda ballena es vertebrada.", v: true, e: "Válido (modo Barbara): el término medio «mamífero» une los extremos." },
  { p: ["Ningún reptil tiene plumas.", "Toda serpiente es reptil."], c: "Ninguna serpiente tiene plumas.", v: true, e: "Válido (modo Celarent)." },
  { p: ["Todo filósofo es curioso.", "Algunos estudiantes son filósofos."], c: "Algunos estudiantes son curiosos.", v: true, e: "Válido (modo Darii)." },
  { p: ["Todo perro es mamífero.", "Todo gato es mamífero."], c: "Todo gato es perro.", v: false, e: "Inválido: el término medio «mamífero» no está tomado en toda su extensión (término medio no distribuido)." },
  { p: ["Todo pez vive en el agua.", "Todo delfín vive en el agua."], c: "Todo delfín es pez.", v: false, e: "Inválido: compartir un rasgo no hace a uno parte del otro." },
  { p: ["Todo lo que vuela es ave.", "Todo avión vuela."], c: "Todo avión es ave.", v: true, e: "¡Trampa! Es VÁLIDO en su forma, aunque la primera premisa es falsa. Validez no es verdad." },
  { p: ["Ningún ateniense es espartano.", "Ningún espartano es persa."], c: "Ningún ateniense es persa.", v: false, e: "Inválido: de dos premisas negativas no se sigue nada (regla clásica)." },
  { p: ["Algunos griegos son filósofos.", "Algunos filósofos son matemáticos."], c: "Algunos griegos son matemáticos.", v: false, e: "Inválido: de dos premisas particulares no se sigue nada." },
  { p: ["Todo ser humano es mortal.", "Ningún dios es mortal."], c: "Ningún dios es ser humano.", v: true, e: "Válido (modo Camestres, segunda figura)." },
  { p: ["Si llueve, la calle se moja.", "La calle está mojada."], c: "Luego llovió.", v: false, e: "Inválido: «afirmación del consecuente». La calle puede mojarse por otras causas (lógica estoica posterior, pero útil)." }
];

/* ---------------------- Juego: El justo medio ---------------------- */
const MEDIO = [
  { v: "Valentía", ex: "Temeridad", de: "Cobardía", tema: "ante el miedo y el peligro", ref: "EN II 7, 1107a33-b4" },
  { v: "Templanza", ex: "Desenfreno", de: "Insensibilidad", tema: "ante los placeres", ref: "EN II 7, 1107b4-8" },
  { v: "Liberalidad (generosidad)", ex: "Prodigalidad", de: "Avaricia", tema: "al dar y usar el dinero", ref: "EN II 7, 1107b8-14" },
  { v: "Mansedumbre", ex: "Irascibilidad", de: "Impasibilidad", tema: "ante la ira", ref: "EN II 7, 1108a4-9" },
  { v: "Veracidad", ex: "Jactancia", de: "Falsa modestia (ironía)", tema: "al hablar de uno mismo", ref: "EN II 7, 1108a19-23" },
  { v: "Buen humor (eutrapelia)", ex: "Bufonería", de: "Rusticidad (aburrimiento)", tema: "en las bromas", ref: "EN II 7, 1108a23-26" },
  { v: "Amabilidad", ex: "Adulación", de: "Hosquedad", tema: "en el trato con los demás", ref: "EN II 7, 1108a26-30" },
  { v: "Magnanimidad", ex: "Vanidad", de: "Pusilanimidad", tema: "ante los grandes honores", ref: "EN II 7, 1107b21-23" }
];

/* ---------------------- Juego: Cronos ---------------------- */
const CRONO = [
  { t: "Batalla de Maratón", a: -490 }, { t: "Nace Sócrates", a: -470 }, { t: "Empieza la Guerra del Peloponeso", a: -431 },
  { t: "Nace Platón", a: -428 }, { t: "Aristófanes estrena Las nubes", a: -423 }, { t: "Muere Sócrates", a: -399 },
  { t: "Platón funda la Academia", a: -387 }, { t: "Nace Aristóteles", a: -384 }, { t: "Aristóteles entra en la Academia", a: -367 },
  { t: "Muere Platón", a: -347 }, { t: "Aristóteles, maestro de Alejandro", a: -343 }, { t: "Aristóteles funda el Liceo", a: -335 },
  { t: "Muere Alejandro Magno", a: -323 }, { t: "Muere Aristóteles", a: -322 }
];

/* ---------------------- Mapa de Atenas (esquemático) ---------------------- */
const LUGARES = [
  { n: "Acrópolis", x: 56, y: 58, d: "La colina sagrada con el Partenón (447-432 a. C.).", p: "atenas" },
  { n: "Ágora", x: 44, y: 44, d: "Plaza pública y mercado. Aquí conversaba Sócrates con todo el que quisiera.", p: "tabano" },
  { n: "Pnyx", x: 37, y: 60, d: "Colina donde se reunía la Asamblea (ekklēsía) de los ciudadanos.", p: "atenas" },
  { n: "Pórtico Real", x: 40, y: 38, d: "Aquí Sócrates acudió para la acusación de impiedad (Eutifrón 2a).", p: "juicio" },
  { n: "Cárcel (desmōtḗrion)", x: 38, y: 51, d: "Lugar probable de la prisión donde murió Sócrates. Su identificación arqueológica se discute.", p: "juicio" },
  { n: "Academia", x: 14, y: 14, d: "Bosque del héroe Academo, a unos 1,5 km de las murallas. Escuela de Platón desde c. 387 a. C.", p: "academia" },
  { n: "Liceo", x: 86, y: 40, d: "Gimnasio consagrado a Apolo Liceo, al este de la ciudad. Escuela de Aristóteles desde 335 a. C.", p: "liceo" },
  { n: "Teatro de Dioniso", x: 62, y: 66, d: "Donde se estrenaban las tragedias y comedias que estudia la Poética.", p: "polis" },
  { n: "El Pireo (hacia)", x: 18, y: 88, d: "El puerto de Atenas. Allí empieza la conversación de la República (327a).", p: "alma" }
];

const NIVELES = [
  { xp: 0, nombre: "Prisionero de la caverna" },
  { xp: 80, nombre: "Curioso del ágora" },
  { xp: 200, nombre: "Interlocutor de Sócrates" },
  { xp: 380, nombre: "Partero de ideas" },
  { xp: 600, nombre: "Alumno de la Academia" },
  { xp: 880, nombre: "Dialéctico" },
  { xp: 1200, nombre: "Peripatético" },
  { xp: 1600, nombre: "Amigo de la verdad" },
  { xp: 2100, nombre: "Filósofo-rey (o reina)" }
];

const INSIGNIAS = [
  { id: "primer_paso", emoji: "🏛️", nombre: "Ciudadano del ágora", desc: "Completa la estación de Atenas." },
  { id: "socratico", emoji: "🦟", nombre: "Tábano", desc: "Completa las 4 estaciones de Sócrates." },
  { id: "platonico", emoji: "💡", nombre: "Habitante de las Ideas", desc: "Completa las 4 estaciones de Platón." },
  { id: "aristotelico", emoji: "🌳", nombre: "Peripatético", desc: "Completa las 5 estaciones de Aristóteles." },
  { id: "aporia", emoji: "❓", nombre: "Amante de la aporía", desc: "Gana un duelo con Sócrates reconociendo todas las refutaciones." },
  { id: "liberado", emoji: "☀️", nombre: "Liberado de la caverna", desc: "Escapa de la caverna hasta ver el sol." },
  { id: "auriga", emoji: "🐎", nombre: "Buen auriga", desc: "Logra 8 o más en El auriga." },
  { id: "causas", emoji: "🔎", nombre: "Cazador de causas", desc: "Logra 80 % o más en Las cuatro causas." },
  { id: "logico", emoji: "🧩", nombre: "Lógico del Órganon", desc: "Logra 80 % o más en la Fábrica de silogismos." },
  { id: "medio", emoji: "⚖️", nombre: "Justo medio", desc: "Logra 80 % o más en El justo medio." },
  { id: "helenista", emoji: "🏺", nombre: "Helenista", desc: "Logra 8 de 10 en ¿Quién lo dijo? en griego." },
  { id: "cronos", emoji: "⏳", nombre: "Señor del tiempo", desc: "Ordena perfecto en Cronos." },
  { id: "lexico", emoji: "Ω", nombre: "Lexicógrafo", desc: "Aprende las 30 palabras del glosario griego." },
  { id: "pensador", emoji: "🖋️", nombre: "Pensador", desc: "Escribe 3 reflexiones." },
  { id: "todos", emoji: "🌟", nombre: "Paideía completa", desc: "Completa las 13 estaciones." },
  { id: "oraculo", emoji: "📜", nombre: "Elegido del Oráculo", desc: "Aprueba el examen final con 80 %." }
];

const FUENTES = [
  { t: "Platón. Diálogos (9 vols.). Madrid: Gredos, Biblioteca Clásica Gredos, 1981-2008." },
  { t: "Aristóteles. Ética a Nicómaco; Metafísica; Política; Poética; Física. Madrid: Gredos, Biblioteca Clásica Gredos." },
  { t: "Texto griego: Perseus Digital Library (Tufts University), canonical-greekLit (Burnet, Platonis Opera; Bywater, Ross, Kassel).", u: "https://github.com/PerseusDL/canonical-greekLit" },
  { t: "Perseus Digital Library: textos griegos con traducción y diccionario.", u: "https://www.perseus.tufts.edu/hopper/" },
  { t: "Stanford Encyclopedia of Philosophy: «Socrates» (D. Nails).", u: "https://plato.stanford.edu/entries/socrates/" },
  { t: "Stanford Encyclopedia of Philosophy: «Plato» (R. Kraut).", u: "https://plato.stanford.edu/entries/plato/" },
  { t: "Stanford Encyclopedia of Philosophy: «Aristotle» (C. Shields).", u: "https://plato.stanford.edu/entries/aristotle/" },
  { t: "Guthrie, W. K. C. Historia de la filosofía griega, vols. III-VI. Madrid: Gredos." },
  { t: "Jaeger, W. Paideia: los ideales de la cultura griega. México: Fondo de Cultura Económica." },
  { t: "Diógenes Laercio. Vidas de los filósofos ilustres, libros II, III y V." }
];

/* ---------------------- Glosario griego ----------------------
   g: palabra · t: transliteración · lee: lectura aproximada en español (la sílaba en MAYÚSCULAS lleva el acento)
   lit: traducción literal · def: sentido filosófico · quien: socrates | platon | aristoteles | todos
   ref: dónde aparece · hoy: ejemplo actual · deriv: palabras del español emparentadas */
const GLOSARIO = [
  { g: "φιλοσοφία", t: "philosophía", lee: "fi-lo-so-FÍ-a", lit: "Amor (philía) a la sabiduría (sophía).", def: "No es tener la sabiduría, sino desearla y buscarla. Platón dice que el filósofo está «en medio»: no es un sabio completo (como los dioses) ni un ignorante que cree saberlo todo.", quien: "todos", ref: "Platón, Banquete 203e-204a", hoy: "Cuando preguntas «¿y por qué creo esto?», ya estás filosofando.", deriv: ["filosofía", "filántropo", "sofisticado"] },
  { g: "θαυμάζειν", t: "thaumázein", lee: "thau-MÁ-dsein", lit: "Asombrarse, maravillarse.", def: "El punto de partida de la filosofía: sorprenderse ante algo que parecía obvio y darse cuenta de que no lo entendemos.", quien: "todos", ref: "Platón, Teeteto 155d; Aristóteles, Metafísica I 2, 982b12", hoy: "Mirar el cielo de noche y preguntarte por qué hay algo en lugar de nada.", deriv: ["taumaturgo (el que hace maravillas)"] },
  { g: "ἀρετή", t: "aretḗ", lee: "a-re-TÉ", lit: "Excelencia: lo mejor que algo puede ser.", def: "La cualidad que hace que algo cumpla bien su función: la aretḗ del ojo es ver bien. En el ser humano es la virtud. Para Sócrates es una forma de saber; para Aristóteles, un hábito que se entrena.", quien: "todos", ref: "Platón, República I 352e-353c", hoy: "La aretḗ de una arquera es dar en el blanco; la de una amiga, ser leal.", deriv: [] },
  { g: "ψυχή", t: "psychḗ", lee: "psi-JÉ", lit: "Aliento, soplo de vida; alma.", def: "Sócrates: lo más valioso de ti, lo que hay que cuidar antes que el cuerpo o el dinero. Platón: inmortal y con tres partes. Aristóteles: lo que hace que un cuerpo esté vivo, su «forma».", quien: "todos", ref: "Apología 30b; República IV 439d; Aristóteles, Acerca del alma II 1", hoy: "Cuando decimos que alguien «puso el alma» en algo.", deriv: ["psicología", "psiquiatra", "psique"] },
  { g: "λόγος", t: "lógos", lee: "LÓ-gos", lit: "Palabra, razón, cuenta, argumento.", def: "La capacidad de dar razones y de hablar con sentido. Aristóteles dice que solo el ser humano tiene lógos: no solo expresa dolor o placer, sino que discute qué es justo.", quien: "todos", ref: "Aristóteles, Política I 2, 1253a9-10", hoy: "Defender tu opinión con argumentos, no a gritos.", deriv: ["lógica", "diálogo", "biología (-logía)"] },
  { g: "δαιμόνιον", t: "daimónion", lee: "dai-MÓ-ni-on", lit: "Algo divino, una señal de un daímōn (espíritu).", def: "La voz interior que, según Sócrates, lo detenía cuando iba a hacer algo indebido. Nunca le decía qué hacer, solo qué NO hacer.", quien: "socrates", ref: "Platón, Apología 31c-d", hoy: "Esa «vocecita» que te frena justo antes de mandar un mensaje del que te arrepentirías.", deriv: ["demonio (al principio, sin sentido malo)"] },
  { g: "εἰρωνεία", t: "eirōneía", lee: "ei-ro-NÉI-a", lit: "Disimulo: fingir que se sabe menos de lo que se sabe.", def: "El primer paso del método socrático: Sócrates se presenta como ignorante y pide que le enseñen. Así el otro expone lo que cree saber… y queda listo para ser examinado.", quien: "socrates", ref: "Platón, República I 337a", hoy: "El profe que pregunta «¿me explicas cómo funciona?» aunque ya lo sabe.", deriv: ["ironía", "irónico"] },
  { g: "ἔλεγχος", t: "élenchos", lee: "É-len-jos", lit: "Prueba, examen, refutación.", def: "Examinar una creencia con preguntas hasta ver si se sostiene o se contradice. No busca humillar, sino librarnos de creencias falsas.", quien: "socrates", ref: "Platón, Laques 190e-193d; Eutifrón 5d-11b", hoy: "Revisar una noticia viral preguntando: ¿quién lo dice?, ¿cómo lo sabe?", deriv: [] },
  { g: "μαιευτική", t: "maieutikḗ", lee: "mai-eu-ti-KÉ", lit: "El arte de la partera.", def: "Sócrates, hijo de partera, ayuda a que las personas «den a luz» las ideas que llevan dentro, solo con preguntas. Él no pone el conocimiento: lo ayuda a nacer.", quien: "socrates", ref: "Platón, Teeteto 149a-151d", hoy: "Un buen tutor que no te da la respuesta, sino la pregunta que te la hace descubrir.", deriv: ["mayéutica"] },
  { g: "ἀπορία", t: "aporía", lee: "a-po-RÍ-a", lit: "Sin camino, sin salida (a- = sin; póros = paso).", def: "El momento en que ninguna respuesta resiste y nadie sabe cómo seguir. Parece un fracaso, pero es el comienzo de la búsqueda honesta.", quien: "socrates", ref: "Platón, Laques 194c; Menón 80a", hoy: "Ese «no sé qué pensar» después de un buen debate.", deriv: ["aporía", "poro (un pequeño paso)"] },
  { g: "ἰδέα · εἶδος", t: "idéa · eîdos", lee: "i-DÉ-a · ÉI-dos", lit: "Aspecto, forma visible (del verbo idéin, ver).", def: "Platón: la realidad perfecta y eterna de cada cosa (la Justicia en sí, el Círculo en sí), que no se ve con los ojos sino con la inteligencia. Aristóteles usa eîdos para la forma que está DENTRO de las cosas.", quien: "platon", ref: "Platón, República X 596a-b; Fedón 74a-75d", hoy: "Nunca viste un círculo perfecto, pero sabes exactamente qué es.", deriv: ["idea", "ideal", "caleidoscopio (ver formas bellas)"] },
  { g: "ἀνάμνησις", t: "anámnēsis", lee: "a-NÁM-ne-sis", lit: "Volver a traer a la memoria; recuerdo.", def: "Para Platón, aprender es recordar lo que el alma conoció antes de nacer, cuando contemplaba las Ideas. Por eso el esclavo del Menón «sabía» geometría sin haberla estudiado.", quien: "platon", ref: "Platón, Menón 81c-86b; Fedón 72e-77a", hoy: "Ese «¡ah, claro!» cuando entiendes algo, como si siempre lo hubieras sabido.", deriv: ["amnesia (sin memoria)", "mnemotecnia", "anamnesis (lo que pregunta el médico)"] },
  { g: "δόξα", t: "dóxa", lee: "DÓK-sa", lit: "Opinión, parecer, lo que a uno le parece.", def: "El conocimiento inestable de lo que cambia, basado en los sentidos o en lo que se dice. Puede acertar, pero no sabe dar razón de por qué. En la línea dividida, es la parte de abajo.", quien: "platon", ref: "Platón, República VI 509d-511e", hoy: "«Yo leí por ahí que…»: eso es dóxa.", deriv: ["paradoja (contra la opinión)", "ortodoxo (opinión recta)"] },
  { g: "ἐπιστήμη", t: "epistḗmē", lee: "e-pis-TÉ-me", lit: "Conocimiento firme, ciencia.", def: "El saber que puede dar razones y no cambia con el viento. Para Platón es conocimiento de las Ideas; para Aristóteles, conocer algo por sus causas.", quien: "platon", ref: "Platón, República V 477a-478d; Aristóteles, Analíticos segundos I 2", hoy: "No solo saber que el agua hierve a 100 °C, sino entender por qué.", deriv: ["epistemología (estudio del conocimiento)"] },
  { g: "παιδεία", t: "paideía", lee: "pai-DÉI-a", lit: "Crianza y educación del niño (país = niño).", def: "La formación completa del ser humano: cuerpo, carácter e inteligencia. Para Platón, educar es «girar el alma hacia la luz», como al salir de la caverna. ¡Le da nombre a esta app!", quien: "platon", ref: "Platón, República VII 514a y 518b-d", hoy: "Todo lo que te forma como persona, dentro y fuera del colegio.", deriv: ["pedagogía", "pediatra", "enciclopedia"] },
  { g: "πόλις", t: "pólis", lee: "PÓ-lis", lit: "Ciudad (con sus ciudadanos y sus leyes).", def: "No solo un lugar con edificios: la comunidad política donde los ciudadanos deciden juntos. Para Platón y Aristóteles, la vida humana plena solo es posible en la pólis.", quien: "todos", ref: "Aristóteles, Política I 2, 1252b27-1253a3", hoy: "Tu barrio, tu colegio y tu país como comunidades donde se decide juntos.", deriv: ["política", "policía", "metrópolis", "cosmopolita"] },
  { g: "οὐσία", t: "ousía", lee: "u-SÍ-a", lit: "Lo que uno es o tiene (del verbo «ser»).", def: "Para Aristóteles, la sustancia: lo que existe por sí mismo, como este caballo o esta persona. El color, el tamaño o el lugar existen EN la sustancia, no solos.", quien: "aristoteles", ref: "Aristóteles, Categorías 5, 2a11-19", hoy: "Puedes cambiar de peinado y de ropa, pero sigues siendo tú: eso es tu ousía.", deriv: ["en latín se tradujo «substantia» y «essentia»: sustancia, esencia"] },
  { g: "ὕλη", t: "hýlē", lee: "JÍ-le", lit: "Bosque, madera.", def: "Aristóteles tomó la palabra «madera» para nombrar la materia: aquello de lo que algo está hecho y que puede recibir distintas formas, como la madera puede ser mesa o silla.", quien: "aristoteles", ref: "Aristóteles, Física II 3, 194b24; Metafísica VII 3", hoy: "El plástico de una botella antes de que la fábrica le dé forma.", deriv: ["hilemorfismo (materia + forma)"] },
  { g: "μορφή", t: "morphḗ", lee: "mor-FÉ", lit: "Forma, figura.", def: "Lo que hace que una cosa sea lo que es. La materia y la forma no se pueden separar: en una estatua, el bronce es la materia y la figura es la forma.", quien: "aristoteles", ref: "Aristóteles, Física II 1, 193a28-b8", hoy: "La misma masa de plastilina puede ser un perro o un barco: cambia la forma.", deriv: ["metamorfosis", "morfología", "amorfo"] },
  { g: "δύναμις", t: "dýnamis", lee: "DÍ-na-mis", lit: "Fuerza, capacidad, poder.", def: "La potencia: lo que algo puede llegar a ser. La semilla es árbol en potencia. Con esta idea Aristóteles explica el cambio sin caer en las paradojas de Parménides.", quien: "aristoteles", ref: "Aristóteles, Metafísica IX 1-8", hoy: "Eres, en potencia, médico, músico o ingeniera.", deriv: ["dinámica", "dinamita", "dinamo"] },
  { g: "ἐνέργεια", t: "enérgeia", lee: "e-NÉR-gei-a", lit: "Estar en obra, en actividad (en = en; érgon = obra).", def: "El acto: lo que algo ya es realmente. Cambiar es pasar de la potencia al acto. Muchos estudiosos creen que Aristóteles inventó esta palabra.", quien: "aristoteles", ref: "Aristóteles, Metafísica IX 6, 1048a25-b9", hoy: "Cuando por fin tocas la canción que practicaste: tu capacidad se volvió acto.", deriv: ["energía", "enérgico"] },
  { g: "τέλος", t: "télos", lee: "TÉ-los", lit: "Fin, meta, cumplimiento.", def: "El «para qué» de las cosas: la causa final. Aristóteles piensa que la naturaleza no hace nada en vano: los dientes, las raíces, los ojos tienen una función.", quien: "aristoteles", ref: "Aristóteles, Física II 8; Política I 2, 1253a9", hoy: "¿Cuál es el télos de estudiar? ¿Una nota o llegar a ser alguien?", deriv: ["teleología (estudio de los fines)"] },
  { g: "εὐδαιμονία", t: "eudaimonía", lee: "eu-dai-mo-NÍ-a", lit: "Tener un buen daímōn: buena suerte, buen espíritu.", def: "La felicidad como vida lograda y plena, no como emoción pasajera. Para Aristóteles es vivir desplegando lo mejor de lo humano, la razón y la virtud, a lo largo de toda una vida.", quien: "aristoteles", ref: "Aristóteles, Ética a Nicómaco I 7, 1097b22-1098a20", hoy: "No es el subidón de un «me gusta», sino sentir que tu vida tiene sentido.", deriv: ["demonio (daímōn: divinidad)"] },
  { g: "ἀκρασία", t: "akrasía", lee: "a-kra-SÍ-a", lit: "Falta de dominio (a- = sin; krátos = poder).", def: "Saber qué es lo mejor y, aun así, no hacerlo por debilidad. Aristóteles la usa para discutir la idea de Sócrates de que nadie obra mal sabiéndolo.", quien: "aristoteles", ref: "Aristóteles, Ética a Nicómaco VII 1-10", hoy: "«Mañana empiezo a estudiar»… dicho por quinta vez.", deriv: ["democracia", "aristocracia (krátos = poder)"] },
  { g: "φρόνησις", t: "phrónēsis", lee: "FRÓ-ne-sis", lit: "Sensatez, buen juicio (de phrḗn, mente).", def: "La prudencia o sabiduría práctica: saber qué conviene hacer aquí y ahora, con estas personas. Es la que encuentra el término medio en cada situación.", quien: "aristoteles", ref: "Aristóteles, Ética a Nicómaco VI 5, 1140a24-b6", hoy: "Saber cuándo hablar y cuándo callar con un amigo que sufre.", deriv: ["frenético y frenesí (de la misma raíz phrḗn)"] },
  { g: "μεσότης", t: "mesótēs", lee: "me-SÓ-tes", lit: "El medio, lo que está en el centro.", def: "La virtud es un término medio entre dos vicios: la valentía entre la cobardía y la temeridad. Pero no es una media matemática: depende de la persona y la situación.", quien: "aristoteles", ref: "Aristóteles, Ética a Nicómaco II 6, 1106a26-1107a2", hoy: "Ni dejarte pisar ni pelear por todo: firmeza tranquila.", deriv: ["Mesopotamia (entre ríos)", "mesozoico"] },
  { g: "φιλία", t: "philía", lee: "fi-LÍ-a", lit: "Amistad, afecto, cariño.", def: "Aristóteles distingue tres amistades: por utilidad, por placer y por virtud. Solo la última es perfecta y duradera, porque quieres al otro por lo que es.", quien: "aristoteles", ref: "Aristóteles, Ética a Nicómaco VIII 3, 1156a6-b12", hoy: "¿Tu amigo lo es porque te ayuda con tareas, porque se divierten… o por quien es?", deriv: ["filial", "cinéfilo", "-filia"] },
  { g: "ζῷον πολιτικόν", t: "zôion politikón", lee: "DSÓ-ion po-li-ti-KÓN", lit: "Animal de la pólis.", def: "El ser humano, por naturaleza, necesita vivir en comunidad para realizarse. Quien puede vivir solo, sin ciudad, dice Aristóteles, «es una bestia o un dios».", quien: "aristoteles", ref: "Aristóteles, Política I 2, 1253a2-29", hoy: "Hasta el más solitario necesita a otros para aprender a hablar.", deriv: ["zoología", "zoológico", "política"] },
  { g: "συλλογισμός", t: "syllogismós", lee: "si-lo-gis-MÓS", lit: "Razonar juntando (syn = con; lógos = razón).", def: "Un razonamiento en el que, puestas unas premisas, la conclusión se sigue por necesidad. Es la base de la lógica de Aristóteles.", quien: "aristoteles", ref: "Aristóteles, Primeros Analíticos I 1, 24b18-20", hoy: "Si todos los del grupo pasaron y tú eres del grupo… ¡pasaste!", deriv: ["silogismo"] },
  { g: "κάθαρσις", t: "kátharsis", lee: "KÁ-thar-sis", lit: "Limpieza, purificación.", def: "Lo que produce la tragedia: al vivir compasión y temor con los personajes, esas emociones se «purifican» en nosotros. Qué significa exactamente se discute hace siglos.", quien: "aristoteles", ref: "Aristóteles, Poética 6, 1449b27-28", hoy: "Llorar con una película y salir sintiéndote más liviano.", deriv: ["catarsis", "catártico"] }
];
