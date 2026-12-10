/* ==========================================================================
   ATARAXÍA · Filosofías helenísticas y romanas — contenidos
   --------------------------------------------------------------------------
   Cómo se citan estas fuentes:
   · Diógenes Laercio (DL), Vidas y opiniones de los filósofos ilustres: libro
     (en romanos) y parágrafo. "DL X 125" = libro X (Epicuro), parágrafo 125.
     Allí se conservan la Carta a Meneceo (X 122-135) y las Máximas capitales.
   · Epicteto: Enquiridión (Manual) por capítulo; Disertaciones por libro,
     capítulo y parágrafo (II 11, 1).
   · Marco Aurelio, Meditaciones: libro y capítulo (IV 3).
   · Sexto Empírico, Esbozos pirrónicos (PH): libro y parágrafo (PH I 10).
   · Plotino, Enéadas: enéada, tratado y capítulo (VI 9, 11).
   · Lucrecio, De rerum natura: libro y verso (III 830).
   · Séneca, Cartas a Lucilio (Ep.): carta y parágrafo (Ep. 47, 1).
   · Cicerón: obra, libro y parágrafo (Tusculanas V 10).
   Textos griegos cotejados con PerseusDL canonical-greekLit (Diógenes Laercio,
   ed. Hicks; Epicteto, ed. Oldfather; Marco Aurelio, ed. Haines) y con
   OpenGreekAndLatin First1KGreek (Sexto Empírico; Plotino). Textos latinos
   cotejados con PerseusDL canonical-latinLit (Lucrecio, Séneca, Cicerón).
   Las traducciones al español son versiones didácticas propias, cotejadas con
   las de la Biblioteca Clásica Gredos. Transliteración académica: ē = eta,
   ō = omega, h = espíritu áspero.
   ========================================================================== */

const SECCIONES = {
  alejandria: { nombre: "El mundo de Alejandro", color: "#e9b44c", lema: "Cuando la pólis se queda pequeña" },
  cinicos:    { nombre: "Los cínicos · el perro", color: "#ef8a72", lema: "Vivir según la naturaleza, sin máscaras" },
  jardin:     { nombre: "Epicuro · el Jardín", color: "#6fae8b", lema: "Placer sereno entre amigos" },
  stoa:       { nombre: "La Stoa · el Pórtico", color: "#4f9ed4", lema: "Lo que depende de ti" },
  escepticos: { nombre: "Los escépticos", color: "#a58fe0", lema: "Suspender el juicio, encontrar la calma" },
  uno:        { nombre: "Alejandría tardía · el Uno", color: "#e27fb3", lema: "Mirar hacia adentro, subir hacia lo alto" }
};

const PARADAS = [
  /* ============================ CONTEXTO ============================ */
  {
    id: "helenismo", seccion: "alejandria", quien: "Alejandría", nombre: "Después de Alejandro", orig: "ἑλληνίζειν", l: "grc", emoji: "🌊",
    fechas: "323 – 31 a. C.", lema: "Un mundo inmenso… y una pregunta íntima: ¿cómo estar en paz?",
    bio: [
      "Alejandro Magno, alumno de Aristóteles, conquistó desde Grecia hasta la India. Murió en Babilonia en el 323 a. C., con 32 años, y sus generales se repartieron el imperio. Así empieza la época helenística: el griego se habla desde Egipto hasta Afganistán.",
      "Las pequeñas ciudades libres (póleis) pierden poder frente a grandes reinos. El ciudadano que decidía en la asamblea se vuelve súbdito de un rey lejano. Muchos se sienten perdidos: ¿qué controlo yo de mi vida?",
      "La filosofía responde como una medicina del alma. Cínicos, epicúreos, estoicos y escépticos discuten mucho entre sí, pero casi todos buscan lo mismo: la tranquilidad interior (ataraxía) y la felicidad (eudaimonía). Roma, que conquista el Mediterráneo, heredará estas escuelas."
    ],
    ideas: [
      "Helenismo: periodo entre la muerte de Alejandro (323 a. C.) y la batalla de Accio (31 a. C.), cuando Roma absorbe el último reino helenístico, el Egipto de Cleopatra.",
      "Alejandría: ciudad fundada por Alejandro en Egipto (331 a. C.). Allí los Ptolomeos crearon el Museo y la gran Biblioteca.",
      "Filosofía como terapia: «es, sin duda, la filosofía una medicina del alma» (Cicerón, Tusculanas III 6).",
      "Cosmopolitismo: si la pólis ya no basta, el ser humano puede sentirse «ciudadano del cosmos» (κοσμοπολίτης)."
    ],
    frases: [
      { o: "est profecto animi medicina, philosophia", l: "la", es: "Es, sin duda, una medicina del alma: la filosofía.", ref: "Cicerón, Tusculanas III 6", nota: "Cicerón escribe en latín para que los romanos tengan su propia filosofía. La idea de la filosofía como medicina es común a todas las escuelas helenísticas.", autor: "Cicerón" },
      { o: "Socrates autem primus philosophiam devocavit e caelo et in urbibus conlocavit", l: "la", es: "Sócrates fue el primero que hizo bajar la filosofía del cielo y la instaló en las ciudades.", ref: "Cicerón, Tusculanas V 10", nota: "Las escuelas helenísticas se consideran herederas de Sócrates: la filosofía es, ante todo, un modo de vivir.", autor: "Cicerón" },
      { o: "κοσμοπολίτης", t: "kosmopolítēs", l: "grc", es: "Ciudadano del cosmos (del universo).", ref: "Diógenes Laercio VI 63", nota: "Respuesta de Diógenes el cínico cuando le preguntaron de dónde era. Es la primera vez que aparece la palabra." }
    ],
    videos: [],
    curiosidad: "La Biblioteca de Alejandría quiso reunir todos los libros del mundo. Según una tradición antigua, los barcos que llegaban al puerto debían dejar copiar sus libros. El famoso «incendio único» que la destruyó de golpe es más leyenda que historia: decayó durante siglos, entre guerras, recortes y abandono.",
    reflexion: "Los helenísticos vivían en un mundo enorme, cambiante y difícil de controlar. ¿Se parece al nuestro (redes, noticias, crisis globales)? ¿Qué sí está en tus manos?",
    quiz: [
      { p: "¿Qué hecho marca el inicio de la época helenística?", o: ["La muerte de Alejandro Magno (323 a. C.)", "La muerte de Sócrates", "La fundación de Roma", "La caída de Troya"], r: 0, e: "Alejandro murió en Babilonia en el 323 a. C. y su imperio se dividió entre sus generales." },
      { p: "¿Qué buscaban casi todas las escuelas helenísticas?", o: ["La tranquilidad del alma (ataraxía) y la felicidad", "Conquistar territorios", "Descubrir el átomo más pequeño", "Ganar debates por dinero"], r: 0, e: "La filosofía se entiende como medicina del alma: el objetivo es vivir sereno y feliz." },
      { p: "¿Qué ciudad fundó Alejandro en Egipto, famosa por su Biblioteca?", o: ["Alejandría", "Atenas", "Babilonia", "Cartago"], r: 0, e: "Alejandría, fundada en el 331 a. C. Los Ptolomeos crearon allí el Museo y la Biblioteca." },
      { p: "Según Cicerón, la filosofía es…", o: ["Una medicina del alma", "Un juego de palabras", "Un oficio para ricos", "Una ciencia inútil"], r: 0, e: "«Est profecto animi medicina, philosophia» (Tusculanas III 6)." },
      { p: "¿Qué significa «cosmopolita» en su origen?", o: ["Ciudadano del cosmos", "Viajero frecuente", "Habitante de una gran ciudad moderna", "Enemigo de la pólis"], r: 0, e: "Kosmopolítēs: así respondió Diógenes cuando le preguntaron de dónde era (DL VI 63)." }
    ]
  },

  /* ============================== CÍNICOS ============================== */
  {
    id: "diogenes", seccion: "cinicos", quien: "Diógenes de Sinope", nombre: "Diógenes, el perro", orig: "Διογένης ὁ κύων", l: "grc", emoji: "🏺",
    fechas: "c. 412/404 – 323 a. C.", lema: "Apártate, que me tapas el sol",
    bio: [
      "Diógenes nació en Sinope, a orillas del mar Negro. Llegó a Atenas desterrado y se hizo discípulo, según la tradición, de Antístenes, alumno de Sócrates. Vivía en la calle y dormía en una gran tinaja de barro (un píthos, no un «tonel» de madera).",
      "Lo llamaban «el perro» (κύων, kýōn): de ahí viene «cínico». Comía, dormía y hablaba en público sin vergüenza, para mostrar que muchas costumbres son pura convención (nómos) y no naturaleza (phýsis).",
      "Su filosofía era una provocación: el «despilfarro» de la moneda falsa de las convenciones. Para él, la libertad está en necesitar poco (autárkeia), entrenarse (áskēsis) y decir la verdad sin miedo (parrhēsía)."
    ],
    ideas: [
      "Autarquía (αὐτάρκεια): bastarse a sí mismo; cuanto menos necesitas, más libre eres.",
      "Ascesis (ἄσκησις): entrenamiento del cuerpo y del carácter para soportar el frío, el hambre y las burlas.",
      "Parresía (παρρησία): hablar con franqueza, decir la verdad aunque incomode al poderoso.",
      "Naturaleza contra convención: lo natural no es vergonzoso; muchas normas sociales son arbitrarias. Ojo: los cínicos llevaban esto a extremos que hoy también discutiríamos."
    ],
    frases: [
      { o: "ἀποσκότησόν μου", t: "aposkótēsón mou", l: "grc", es: "Quítame la sombra (apártate, que me tapas el sol).", ref: "Diógenes Laercio VI 38", nota: "Alejandro Magno se le acercó en el Craneo de Corinto y le dijo: «Pídeme lo que quieras». Esa fue la respuesta.", autor: "Diógenes de Sinope" },
      { o: "λύχνον μεθ’ ἡμέραν ἅψας περιῄει λέγων· ἄνθρωπον ζητῶ", t: "lýchnon meth’ hēméran hápsas periḗiei légōn: ánthrōpon zētô", l: "grc", es: "Encendió una lámpara a pleno día y andaba diciendo: «Busco a un ser humano».", ref: "Diógenes Laercio VI 41", nota: "No buscaba a cualquiera: buscaba a alguien que viviera de verdad como un ser humano, sin máscaras.", autor: "Diógenes de Sinope" },
      { o: "παιδίον με νενίκηκεν εὐτελείᾳ", t: "paidíon me neníkēken euteleíāi", l: "grc", es: "Un niño me ha ganado en sencillez.", ref: "Diógenes Laercio VI 37", nota: "Al ver a un niño beber con las manos, Diógenes tiró su vaso: le sobraba." }
    ],
    videos: [
      { id: "FDFkKph6vp0", titulo: "DIÓGENES: Explicación animada. Toda la Filosofía de Diógenes y los CÍNICOS en 12 minutos", canal: "Filosofía en Minutos", idioma: "Español" },
      { id: "8zrrwNU7tOk", titulo: "Los cínicos - La filosofía de Antístenes y Diógenes de Sinope", canal: "La Travesía", idioma: "Español" }
    ],
    curiosidad: "Platón definió al ser humano como «animal bípedo sin plumas». Diógenes desplumó un gallo, lo llevó a la escuela y dijo: «Este es el ser humano de Platón». Desde entonces añadieron a la definición «de uñas anchas» (DL VI 40).",
    reflexion: "Diógenes tiró su vaso porque le sobraba. ¿Qué cosas que «necesitas» podrías dejar sin perder nada importante? ¿Y cuáles normas sociales sigues solo porque todos las siguen?",
    quiz: [
      { p: "¿De dónde viene la palabra «cínico»?", o: ["Del griego kýōn, «perro»", "De un río de Grecia", "De la palabra «cine»", "Del nombre de un rey"], r: 0, e: "A Diógenes lo llamaban «el perro» por vivir en la calle sin vergüenza." },
      { p: "¿Qué respondió Diógenes cuando Alejandro le ofreció lo que quisiera?", o: ["«Apártate, que me tapas el sol»", "«Dame un palacio»", "«Hazme tu consejero»", "«Libera a los esclavos»"], r: 0, e: "DL VI 38: «aposkótēsón mou», quítame la sombra." },
      { p: "¿Qué es la autarquía (autárkeia) para los cínicos?", o: ["Bastarse a sí mismo, necesitar poco", "Gobernar un reino", "Acumular riquezas", "Obedecer al rey"], r: 0, e: "Cuanto menos necesitas, más libre eres." },
      { p: "¿Qué es la parresía?", o: ["Hablar con franqueza aunque incomode", "Un tipo de poesía", "El silencio absoluto", "Una oración a los dioses"], r: 0, e: "Parrhēsía: decir la verdad sin miedo, incluso al poderoso." },
      { p: "¿Para qué encendía Diógenes una lámpara de día?", o: ["Para buscar a un verdadero ser humano", "Para ver mejor el mercado", "Porque estaba ciego", "Para una ceremonia religiosa"], r: 0, e: "DL VI 41: «Busco a un ser humano»." }
    ]
  },
  {
    id: "hiparquia", seccion: "cinicos", quien: "Hiparquia", nombre: "Crates e Hiparquia", orig: "Ἱππαρχία", l: "grc", emoji: "🧶",
    fechas: "Crates c. 365 – 285 a. C. · Hiparquia fl. c. 300 a. C.", lema: "Prefirió los libros al telar",
    bio: [
      "Crates de Tebas era rico, pero, siguiendo a Diógenes, repartió su fortuna y vivió como cínico. Era tan amable que lo llamaban «el abrepuertas»: entraba en las casas para dar consejo y reconciliar a los que peleaban.",
      "Hiparquia, de una familia acomodada de Maronea, se enamoró de Crates y de su modo de vida. Sus padres se opusieron; ella amenazó con quitarse la vida si no la dejaban casarse con él. Crates le mostró sus pocas pertenencias y le dijo: «Este es el novio; esta, la hacienda» (DL VI 96).",
      "Vivió como cínica, en igualdad con su compañero, iba con él a banquetes y discutía con filósofos. Es una de las pocas mujeres filósofas de la Antigüedad de quien Diógenes Laercio escribe una biografía propia."
    ],
    ideas: [
      "Igualdad: Hiparquia participaba en la vida pública y filosófica, algo muy raro para una mujer griega de su tiempo.",
      "Libertad frente al rol impuesto: el telar (los «trabajos de mujer») contra la educación (paideía).",
      "Crates mostró que el cinismo podía ser amable: ayudar y aconsejar sin humillar.",
      "Fuente: Diógenes Laercio VI 85-98 (Crates, Metrocles e Hiparquia)."
    ],
    frases: [
      { o: "εἰ τὸν χρόνον ὃν ἔμελλον ἱστοῖς προσαναλώσειν, τοῦτον εἰς παιδείαν κατεχρησάμην", t: "ei tòn chrónon hòn émellon histoîs prosanalṓsein, toûton eis paideían katechrēsámēn", l: "grc", es: "[¿Te parece que decidí mal] si el tiempo que iba a gastar en el telar lo dediqué a educarme?", ref: "Diógenes Laercio VI 98", nota: "Respuesta de Hiparquia a Teodoro, que se burló de ella por haber «abandonado la lanzadera».", autor: "Hiparquia" }
    ],
    videos: [],
    curiosidad: "Teodoro, apodado «el Ateo», intentó humillar a Hiparquia en un banquete con un argumento tramposo y luego tirándole del manto. Ella no se alteró y le respondió con la frase sobre el telar. Diógenes Laercio cuenta «muchísimas otras cosas» de ella, pero casi todas se perdieron.",
    reflexion: "Hiparquia rompió con lo que se esperaba de ella para poder estudiar. ¿Qué expectativas sobre ti (por ser hombre, mujer, joven, de cierto barrio…) te gustaría desafiar? ¿Cómo lo harías sin dañar a nadie?",
    quiz: [
      { p: "¿Qué hizo Crates con su fortuna?", o: ["La repartió para vivir como cínico", "La invirtió en barcos", "Compró una escuela", "La donó a Alejandro"], r: 0, e: "Siguiendo a Diógenes, renunció a la riqueza." },
      { p: "¿Qué le respondió Hiparquia a quien se burló de ella por dejar el telar?", o: ["Que dedicó ese tiempo a educarse", "Que el telar era aburrido", "Que no sabía tejer", "Que su esposo se lo prohibía"], r: 0, e: "DL VI 98: el tiempo del telar lo dedicó a la paideía." },
      { p: "¿Por qué es importante Hiparquia en la historia de la filosofía?", o: ["Es una de las pocas filósofas antiguas con biografía propia", "Fundó la Academia", "Escribió la Ilíada", "Fue reina de Egipto"], r: 0, e: "Diógenes Laercio le dedica un capítulo (VI 96-98)." },
      { p: "¿Cómo apodaban a Crates por entrar en las casas a dar consejo?", o: ["El abrepuertas", "El perro rabioso", "El rey del tonel", "El silencioso"], r: 0, e: "Thyrepanoíktēs: «abrepuertas», por su manera amable de ayudar." },
      { p: "¿Qué oponía Hiparquia al telar?", o: ["La educación (paideía)", "La guerra", "La riqueza", "El matrimonio"], r: 0, e: "Para ella, formarse valía más que cumplir el rol impuesto." }
    ]
  },

  /* =============================== JARDÍN =============================== */
  {
    id: "jardin", seccion: "jardin", quien: "Epicuro", nombre: "Epicuro y el Jardín", orig: "ὁ Κῆπος", l: "grc", emoji: "🌿",
    fechas: "341 – 270 a. C.", lema: "Nunca es demasiado pronto ni demasiado tarde para filosofar",
    bio: [
      "Epicuro nació en Samos (341 a. C.). Hacia el 306 a. C. compró en Atenas una casa con huerto: el Jardín (Kêpos). Allí vivía y filosofaba con sus amigos, entre ellos mujeres y esclavos, algo escandaloso para la época.",
      "Escribió muchísimo, pero casi todo se perdió. Conservamos sus ideas gracias a Diógenes Laercio, que copió tres cartas (a Heródoto, a Pítocles y a Meneceo) y las Máximas capitales; a papiros quemados de Herculano y al poeta romano Lucrecio.",
      "Su meta: una vida feliz y serena. Para lograrla propone curar cuatro miedos: a los dioses, a la muerte, al dolor y a no alcanzar el bien. La amistad es, para él, el mayor tesoro."
    ],
    ideas: [
      "Tetrafármaco (cuádruple remedio): no temas a los dioses; no temas a la muerte; el bien es fácil de conseguir; el mal es fácil de soportar. Esta fórmula la conservó el epicúreo Filodemo (papiros de Herculano) y resume las Máximas I-IV.",
      "La amistad (φιλία): «de todo lo que la sabiduría procura para la felicidad, lo más grande es la amistad» (Máxima XXVII).",
      "Los dioses existen, pero son felices e inmortales y no se ocupan de nosotros: no hay que temer castigos divinos (Máxima I).",
      "Vivir retirado del poder y la fama, entre amigos: la tranquilidad vale más que el aplauso."
    ],
    frases: [
      { o: "Μήτε νέος τις ὢν μελλέτω φιλοσοφεῖν, μήτε γέρων ὑπάρχων κοπιάτω φιλοσοφῶν", t: "Mḗte néos tis ṑn mellétō philosopheîn, mḗte gérōn hypárchōn kopiátō philosophôn", l: "grc", es: "Que nadie, siendo joven, aplace el filosofar, ni, siendo viejo, se canse de filosofar.", ref: "Epicuro, Carta a Meneceo (DL X 122)", nota: "Así empieza la carta. Epicuro sigue: nunca es demasiado pronto ni demasiado tarde para cuidar la salud del alma.", autor: "Epicuro" },
      { o: "Ὧν ἡ σοφία παρασκευάζεται εἰς τὴν τοῦ ὅλου βίου μακαριότητα, πολὺ μέγιστόν ἐστιν ἡ τῆς φιλίας κτῆσις", t: "Hôn hē sophía paraskeuázetai eis tḕn toû hólou bíou makariótēta, polỳ mégistón estin hē tês philías ktêsis", l: "grc", es: "De todo lo que la sabiduría procura para la felicidad de la vida entera, lo más grande con mucho es la posesión de la amistad.", ref: "Epicuro, Máximas capitales XXVII (DL X 148)", nota: "Para Epicuro, nadie es feliz solo: la amistad es seguridad, alegría y conversación.", autor: "Epicuro" },
      { o: "Τὸ μακάριον καὶ ἄφθαρτον οὔτε αὐτὸ πράγματα ἔχει οὔτε ἄλλῳ παρέχει", t: "Tò makárion kaì áphtharton oúte autò prágmata échei oúte állōi paréchei", l: "grc", es: "Lo feliz e incorruptible [la divinidad] ni tiene problemas ni se los causa a otro.", ref: "Epicuro, Máximas capitales I (DL X 139)", nota: "Primer remedio: los dioses no se enojan ni castigan; no hay que temerlos." }
    ],
    videos: [
      { id: "UnI8C-1NTEw", titulo: "Epicuro: la filosofía del placer", canal: "GusFai: Filosofía - Psicoanálisis - Psicología", idioma: "Español" }
    ],
    curiosidad: "En la entrada del Jardín, según Séneca (Ep. 21, 10), había una inscripción que invitaba al visitante a quedarse, porque allí el bien supremo era el placer. El anfitrión ofrecía pan y agua, ¡no banquetes! Y en su testamento Epicuro dejó fondos para celebrar cada mes una comida entre amigos.",
    reflexion: "Epicuro dice que la amistad es lo más grande para ser feliz. ¿Qué hace que una amistad sea verdadera y no solo «seguidores» en redes? ¿Qué das tú en tus amistades?",
    quiz: [
      { p: "¿Cómo se llamaba la escuela de Epicuro?", o: ["El Jardín", "El Pórtico", "La Academia", "El Liceo"], r: 0, e: "Kêpos, el Jardín: una casa con huerto en Atenas, desde c. 306 a. C." },
      { p: "Según Epicuro, ¿qué es lo más grande que da la sabiduría para ser feliz?", o: ["La amistad", "La fama", "El dinero", "El poder político"], r: 0, e: "Máxima capital XXVII (DL X 148)." },
      { p: "¿Qué dice Epicuro de los dioses?", o: ["Son felices y no se ocupan de nosotros: no hay que temerlos", "Nos castigan cada día", "No existen de ningún modo", "Son átomos furiosos"], r: 0, e: "Máxima I: lo divino no tiene ni causa problemas." },
      { p: "¿Qué es el tetrafármaco?", o: ["Un cuádruple remedio contra los miedos del alma", "Una medicina de hierbas", "Un tipo de poema", "Un juego de dados"], r: 0, e: "No temer a los dioses ni a la muerte; el bien es fácil de lograr; el mal es fácil de soportar." },
      { p: "¿Quiénes podían estar en el Jardín?", o: ["Amigos, incluidas mujeres y esclavos", "Solo ciudadanos ricos", "Solo soldados", "Solo sacerdotes"], r: 0, e: "Algo escandaloso para la época: el Jardín estaba abierto a mujeres y esclavos." }
    ]
  },
  {
    id: "placer", seccion: "jardin", quien: "Epicuro", nombre: "El placer sereno", orig: "ἡδονή", l: "grc", emoji: "🍞",
    fechas: "Carta a Meneceo", lema: "No son las fiestas sin fin, sino el pensar sobrio",
    bio: [
      "Hoy «epicúreo» suena a glotón y fiestero. ¡Error! Para Epicuro el placer (hēdonḗ) es el principio y el fin de la vida feliz, pero el placer que busca es sobre todo la ausencia de dolor en el cuerpo (aponía) y de turbación en el alma (ataraxía).",
      "Por eso clasifica los deseos: unos son naturales y necesarios (comer, beber, abrigarse, la amistad); otros naturales pero no necesarios (comidas lujosas); y otros vanos, ni naturales ni necesarios (fama, poder, riqueza sin límite). Los vanos nunca se sacian.",
      "El secreto es el cálculo prudente (phrónēsis): a veces conviene evitar un placer que trae más dolor después, o aceptar un dolor que trae un bien mayor."
    ],
    ideas: [
      "Aponía y ataraxía: ausencia de dolor físico y de inquietud del alma. Son placeres «estables» (catastemáticos).",
      "Clasificación de los deseos (Carta a Meneceo, DL X 127): naturales y necesarios / naturales no necesarios / vanos.",
      "Cálculo de placeres: no todo placer debe elegirse ni todo dolor evitarse (DL X 129).",
      "Autarquía epicúrea: acostumbrarse a lo sencillo para disfrutar más lo extraordinario cuando llegue (DL X 130-131)."
    ],
    frases: [
      { o: "τὴν ἡδονὴν ἀρχὴν καὶ τέλος λέγομεν εἶναι τοῦ μακαρίως ζῆν", t: "tḕn hēdonḕn archḕn kaì télos légomen eînai toû makaríōs zên", l: "grc", es: "Decimos que el placer es principio y fin de la vida feliz.", ref: "Epicuro, Carta a Meneceo (DL X 128)", nota: "Lee la frase siguiente antes de pensar en fiestas infinitas…", autor: "Epicuro" },
      { o: "οὐ γὰρ πότοι καὶ κῶμοι συνείροντες […] τὸν ἡδὺν γεννᾷ βίον, ἀλλὰ νήφων λογισμὸς", t: "ou gàr pótoi kaì kômoi syneírontes […] tòn hēdỳn gennâi bíon, allà nḗphōn logismòs", l: "grc", es: "No son las borracheras ni las juergas continuas […] las que producen una vida placentera, sino el razonamiento sobrio.", ref: "Epicuro, Carta a Meneceo (DL X 132)", nota: "El placer epicúreo es tranquilo y lúcido. En la edición de Perseus se lee la errata «ἡδὶν»; la forma correcta es ἡδύν.", autor: "Epicuro" },
      { o: "τῶν ἐπιθυμιῶν αἱ μέν εἰσι φυσικαί, αἱ δὲ κεναί", t: "tôn epithymiôn hai mén eisi physikaí, hai dè kenaí", l: "grc", es: "De los deseos, unos son naturales y otros vanos.", ref: "Epicuro, Carta a Meneceo (DL X 127)", nota: "Y de los naturales, unos son necesarios y otros solo naturales." }
    ],
    videos: [],
    curiosidad: "En una carta, Epicuro pide: «Envíame un tarrito de queso, para darme un banquete cuando quiera» (DL X 11). Su «lujo» era un poco de queso con pan. Según Epicuro, quien se acostumbra a lo sencillo disfruta muchísimo más de los pequeños lujos.",
    reflexion: "Piensa en tres cosas que deseas mucho. Clasifícalas según Epicuro: ¿naturales y necesarias, naturales no necesarias o vanas? ¿Cuál te quita más paz?",
    quiz: [
      { p: "Para Epicuro, el placer más alto es…", o: ["La ausencia de dolor en el cuerpo y de turbación en el alma", "Comer y beber sin límite", "Tener fama", "Ganar todas las competencias"], r: 0, e: "Aponía y ataraxía: placer sereno y estable." },
      { p: "¿Qué tipo de deseo es querer ser famoso en todo el mundo?", o: ["Vano (ni natural ni necesario)", "Natural y necesario", "Natural pero no necesario", "Divino"], r: 0, e: "Los deseos vanos no tienen límite y nunca se sacian." },
      { p: "Comer cuando tienes hambre es un deseo…", o: ["Natural y necesario", "Vano", "Natural no necesario", "Prohibido"], r: 0, e: "Sin él no se puede vivir." },
      { p: "¿Qué produce la vida placentera según la Carta a Meneceo?", o: ["El razonamiento sobrio", "Las fiestas continuas", "Los banquetes lujosos", "El poder político"], r: 0, e: "DL X 132: «nḗphōn logismós», el pensar sobrio." },
      { p: "¿Se debe elegir siempre cualquier placer?", o: ["No: algunos traen más dolor después", "Sí, siempre", "Solo los placeres caros", "Solo los de la noche"], r: 0, e: "DL X 129: no todo placer se elige ni todo dolor se evita. Hay que calcular." }
    ]
  },
  {
    id: "muerte", seccion: "jardin", quien: "Epicuro y Lucrecio", nombre: "La muerte no es nada", orig: "nil igitur mors est ad nos", l: "la", emoji: "⚛️",
    fechas: "Epicuro · Lucrecio (c. 99 – 55 a. C.)", lema: "Donde yo estoy, la muerte no está",
    bio: [
      "El mayor miedo humano es la muerte. Epicuro lo desarma con un argumento: todo bien y todo mal está en la sensación; la muerte es la pérdida de la sensación; por lo tanto, la muerte no es nada para nosotros.",
      "Base científica: Epicuro retoma el atomismo de Demócrito. Todo está hecho de átomos y vacío; el alma también es material y se disuelve al morir. No hay castigos después de la muerte que temer.",
      "Dos siglos después, el poeta romano Lucrecio escribió en latín De rerum natura («Sobre la naturaleza de las cosas»), un poema de 7400 versos que explica la física epicúrea para liberar a los lectores del miedo. Añadió una idea clave: el clinamen, una pequeña desviación de los átomos que rompe la cadena del destino y hace posible la libertad."
    ],
    ideas: [
      "Argumento de la sensación: «cuando nosotros somos, la muerte no está; cuando la muerte está, nosotros ya no somos» (DL X 125).",
      "Átomos y vacío: herencia de Demócrito. El alma es un compuesto de átomos muy finos.",
      "Clinamen (desviación): los átomos se desvían un poco «en tiempo y lugar inciertos» (Lucrecio II 216-220); sin eso no habría choques ni libertad.",
      "Crítica a la religión del miedo: Lucrecio denuncia los crímenes cometidos por superstición, como el sacrificio de Ifigenia (I 80-101)."
    ],
    frases: [
      { o: "ὅταν μὲν ἡμεῖς ὦμεν, ὁ θάνατος οὐ πάρεστιν· ὅταν δ’ ὁ θάνατος παρῇ, τόθ’ ἡμεῖς οὐκ ἐσμέν", t: "hótan mèn hēmeîs ômen, ho thánatos ou párestin; hótan d’ ho thánatos parêi, tóth’ hēmeîs ouk esmén", l: "grc", es: "Cuando nosotros estamos, la muerte no está presente; y cuando la muerte está presente, entonces ya no estamos nosotros.", ref: "Epicuro, Carta a Meneceo (DL X 125)", nota: "Por eso «el más terrible de los males, la muerte, no es nada para nosotros».", autor: "Epicuro" },
      { o: "Nil igitur mors est ad nos neque pertinet hilum", l: "la", es: "La muerte, pues, no es nada para nosotros ni nos importa un ápice.", ref: "Lucrecio, De rerum natura III 830", nota: "«Hilum» es lo mínimo, un pelito. Lucrecio traduce en verso latino la idea de Epicuro.", autor: "Lucrecio" },
      { o: "tantum religio potuit suadere malorum", l: "la", es: "¡A tantos males pudo empujar la religión!", ref: "Lucrecio, De rerum natura I 101", nota: "Lo dice tras narrar el sacrificio de Ifigenia por su padre Agamenón. Lucrecio ataca la religión basada en el miedo, no la serenidad de los dioses epicúreos.", autor: "Lucrecio" }
    ],
    videos: [
      { id: "oh7A8TsCqlQ", titulo: "La Filosofía de Epicuro - Atomismo y búsqueda de la Felicidad", canal: "La Travesía", idioma: "Español" }
    ],
    curiosidad: "El poema de Lucrecio casi desaparece. En 1417 el humanista Poggio Bracciolini encontró una copia en un monasterio alemán. Su redescubrimiento influyó en el Renacimiento y en la ciencia moderna; Stephen Greenblatt lo cuenta en El giro (2011).",
    reflexion: "¿Te convence el argumento de Epicuro? Mucha gente responde: «No temo estar muerto, temo morir y perder a quienes amo». ¿Ese miedo es distinto? ¿Qué le diría Epicuro?",
    quiz: [
      { p: "¿Por qué la muerte «no es nada para nosotros» según Epicuro?", o: ["Porque todo bien y mal está en la sensación, y la muerte es perderla", "Porque somos inmortales", "Porque los dioses nos salvan", "Porque la muerte es un sueño"], r: 0, e: "DL X 124-125: cuando estamos, ella no está; cuando ella está, no estamos." },
      { p: "¿Quién escribió De rerum natura?", o: ["Lucrecio", "Séneca", "Cicerón", "Marco Aurelio"], r: 0, e: "Lucrecio, poeta romano del siglo I a. C., discípulo a distancia de Epicuro." },
      { p: "¿Qué es el clinamen?", o: ["Una pequeña desviación de los átomos que hace posible la libertad", "Un clima frío", "Un dios epicúreo", "Una escuela de Roma"], r: 0, e: "Lucrecio II 216-250: sin desviación, los átomos caerían en línea recta para siempre." },
      { p: "¿De quién toma Epicuro la teoría de los átomos?", o: ["De Demócrito", "De Platón", "De Pitágoras", "De Heráclito"], r: 0, e: "Demócrito y Leucipo fueron los primeros atomistas." },
      { p: "¿Qué critica Lucrecio con «tantum religio potuit suadere malorum»?", o: ["Los males causados por la religión basada en el miedo", "La democracia", "El arte", "La ciencia"], r: 0, e: "I 101, tras el relato del sacrificio de Ifigenia." }
    ]
  },

  /* ================================ STOA ================================ */
  {
    id: "stoa", seccion: "stoa", quien: "Zenón de Citio", nombre: "Zenón y el Pórtico", orig: "ἡ Ποικίλη Στοά", l: "grc", emoji: "🏛️",
    fechas: "Zenón c. 334 – 262 a. C.", lema: "Vivir de acuerdo con la naturaleza",
    bio: [
      "Zenón, de Citio (Chipre), era comerciante. Según la tradición, naufragó cerca de Atenas, entró en una librería, leyó sobre Sócrates y preguntó dónde encontrar a un hombre así. Le señalaron a Crates el cínico. Más tarde dijo: «Tuve una buena navegación cuando naufragué».",
      "Hacia el 300 a. C. empezó a enseñar en la Stoa Poikílē, el «Pórtico Pintado» del ágora, abierto a todo el mundo. De ahí viene «estoico». Sus sucesores, Cleantes y sobre todo Crisipo, organizaron la escuela.",
      "Los estoicos dividen la filosofía en tres partes: lógica, física y ética, como un huerto: la lógica es el muro, la física los árboles y la ética el fruto (DL VII 40). El universo está gobernado por una razón divina (lógos), y ser feliz es vivir de acuerdo con esa razón, es decir, con virtud."
    ],
    ideas: [
      "Fin de la vida: «vivir de acuerdo con la naturaleza», que es «vivir según la virtud» (Zenón, en DL VII 87).",
      "Lógos: razón que ordena el cosmos y que todos los seres humanos compartimos. Por eso todos somos parientes: base del cosmopolitismo estoico.",
      "La virtud es el único bien; el vicio, el único mal. Salud, dinero o fama son «indiferentes» (adiáphora): unos preferibles, otros no, pero no hacen feliz ni infeliz.",
      "Pasiones (páthē) como juicios equivocados: el miedo o la ira nacen de valorar mal las cosas. El sabio busca la apátheia, libertad frente a esas pasiones, no la insensibilidad."
    ],
    frases: [
      { o: "τέλος εἶπε τὸ ὁμολογουμένως τῇ φύσει ζῆν, ὅπερ ἐστὶ κατ’ ἀρετὴν ζῆν", t: "télos eîpe tò homologouménōs têi phýsei zên, hóper estì kat’ aretḕn zên", l: "grc", es: "Dijo que el fin es vivir de acuerdo con la naturaleza, que es vivir según la virtud.", ref: "Zenón, en Diógenes Laercio VII 87", nota: "La «naturaleza» aquí es la razón que ordena el universo y nuestra propia naturaleza racional.", autor: "Zenón de Citio" },
      { o: "δύο ὦτα ἔχομεν, στόμα δὲ ἕν, ἵνα πλείονα μὲν ἀκούωμεν, ἥττονα δὲ λέγωμεν", t: "dýo ôta échomen, stóma dè hén, hína pleíona mèn akoúōmen, hḗttona dè légōmen", l: "grc", es: "Tenemos dos orejas y una sola boca para escuchar más y hablar menos.", ref: "Zenón, en Diógenes Laercio VII 23", nota: "Se lo dijo a un muchacho que hablaba sin parar.", autor: "Zenón de Citio" },
      { o: "ἐν τῇ ποικίλῃ στοᾷ […] διετίθετο τοὺς λόγους", t: "en têi poikílēi stoâi […] dietítheto toùs lógous", l: "grc", es: "En el Pórtico Pintado […] daba sus lecciones.", ref: "Diógenes Laercio VII 5", nota: "El pórtico estaba decorado con pinturas de Polignoto. De «stoá» viene «estoico»." }
    ],
    videos: [
      { id: "_ZjoGOLXSSY", titulo: "La filosofía helenística (III): El estoicismo · La March", canal: "Fundación Juan March", idioma: "Español (conferencia)" }
    ],
    curiosidad: "Cleantes, sucesor de Zenón, era tan pobre que de noche sacaba agua de los pozos de los huertos para pagar sus estudios; de día filosofaba. Lo llevaron ante un tribunal para que explicara de qué vivía, y presentó como testigos al hortelano y a la panadera (DL VII 168-169).",
    reflexion: "Los estoicos dicen que no sufrimos por lo que pasa, sino por cómo lo juzgamos. Recuerda algo que te enojó hace poco: ¿el problema era el hecho o tu interpretación?",
    quiz: [
      { p: "¿De dónde viene la palabra «estoico»?", o: ["De stoá, el pórtico donde enseñaba Zenón", "De un río de Chipre", "De «estómago»", "Del nombre de un rey"], r: 0, e: "La Stoa Poikílē, el Pórtico Pintado del ágora de Atenas." },
      { p: "Según Zenón, ¿cuál es el fin de la vida?", o: ["Vivir de acuerdo con la naturaleza, es decir, según la virtud", "Acumular placer", "Dudar de todo", "Conquistar el mundo"], r: 0, e: "DL VII 87." },
      { p: "En la imagen del huerto, ¿qué es la ética?", o: ["El fruto", "El muro", "Los árboles", "La tierra"], r: 0, e: "La lógica es el muro, la física los árboles, la ética el fruto (DL VII 40)." },
      { p: "Para los estoicos, el dinero y la salud son…", o: ["Indiferentes (preferibles, pero no son el bien)", "El único bien", "Males terribles", "Dioses"], r: 0, e: "Solo la virtud es un bien; lo demás es adiáphoron." },
      { p: "¿Qué es el lógos para los estoicos?", o: ["La razón que ordena el universo y que compartimos", "Un tipo de pórtico", "Un dios del mar", "Una moneda"], r: 0, e: "Por compartir el lógos, todos los seres humanos somos parientes." }
    ]
  },
  {
    id: "epicteto", seccion: "stoa", quien: "Epicteto", nombre: "Epicteto: lo que depende de ti", orig: "τὰ ἐφ’ ἡμῖν", l: "grc", emoji: "⛓️",
    fechas: "c. 50 – c. 135 d. C.", lema: "Un esclavo que enseñó a ser libre",
    bio: [
      "Epicteto nació en Hierápolis (Frigia, actual Turquía) y fue esclavo en Roma de Epafrodito, secretario de Nerón. Su nombre significa «adquirido». Estudió con el estoico Musonio Rufo y, ya liberto, enseñó filosofía.",
      "Cuando el emperador Domiciano expulsó a los filósofos de Roma (c. 93 d. C.), Epicteto fundó una escuela en Nicópolis, en Grecia. Como Sócrates, no escribió nada: su alumno Arriano tomó notas de sus clases (las Disertaciones) y las resumió en un Manual (Enquiridión).",
      "Su enseñanza empieza con una distinción: hay cosas que dependen de nosotros (nuestros juicios, deseos, decisiones) y cosas que no (el cuerpo, la fama, lo que hacen los otros). La libertad consiste en ocuparse de lo primero y aceptar lo segundo."
    ],
    ideas: [
      "Dicotomía del control (Enquiridión 1): lo que depende de nosotros (ἐφ’ ἡμῖν) y lo que no.",
      "Prohaíresis (προαίρεσις): la capacidad de elección moral; nadie puede encadenarla.",
      "Nos perturban los juicios, no las cosas (Enquiridión 5).",
      "Influencia moderna: los creadores de la terapia cognitivo-conductual (Albert Ellis, Aaron Beck) reconocieron esta idea de Epicteto como antecedente."
    ],
    frases: [
      { o: "Τῶν ὄντων τὰ μέν ἐστιν ἐφ’ ἡμῖν, τὰ δὲ οὐκ ἐφ’ ἡμῖν", t: "Tôn óntōn tà mén estin eph’ hēmîn, tà dè ouk eph’ hēmîn", l: "grc", es: "De las cosas que existen, unas dependen de nosotros y otras no dependen de nosotros.", ref: "Epicteto, Enquiridión 1", nota: "Primera línea del Manual. Dependen de nosotros: opinión, impulso, deseo, rechazo. No dependen: cuerpo, posesiones, reputación, cargos.", autor: "Epicteto" },
      { o: "Ταράσσει τοὺς ἀνθρώπους οὐ τὰ πράγματα, ἀλλὰ τὰ περὶ τῶν πραγμάτων δόγματα", t: "Tarássei toùs anthrṓpous ou tà prágmata, allà tà perì tôn pragmátōn dógmata", l: "grc", es: "No perturban a las personas las cosas, sino las opiniones sobre las cosas.", ref: "Epicteto, Enquiridión 5", nota: "Ejemplo del propio Epicteto: la muerte no es terrible (si no, a Sócrates le habría parecido así); lo terrible es la opinión de que es terrible.", autor: "Epicteto" },
      { o: "μὴ ζήτει τὰ γινόμενα γίνεσθαι ὡς θέλεις, ἀλλὰ θέλε τὰ γινόμενα ὡς γίνεται", t: "mḕ zḗtei tà ginómena gínesthai hōs théleis, allà théle tà ginómena hōs gínetai", l: "grc", es: "No pretendas que las cosas sucedan como quieres; quiere que sucedan como suceden, y vivirás en paz.", ref: "Epicteto, Enquiridión 8", nota: "La frase termina: «καὶ εὐροήσεις», «y fluirás bien».", autor: "Epicteto" }
    ],
    videos: [
      { id: "R9OCA6UFE-0", titulo: "The philosophy of Stoicism - Massimo Pigliucci", canal: "TED-Ed", idioma: "Inglés (subtítulos en español)" }
    ],
    curiosidad: "Según contó Celso (citado por Orígenes, Contra Celso VII 53), su amo le retorcía la pierna y Epicteto le advirtió con calma: «Me la vas a romper». Cuando se la rompió, solo dijo: «¿No te lo decía?». Puede ser leyenda, pero Epicteto sí cojeaba (Simplicio lo menciona).",
    reflexion: "Haz dos columnas: «depende de mí» y «no depende de mí» con lo que te preocupa esta semana. ¿Dónde estás gastando más energía?",
    quiz: [
      { p: "¿Cuál era la condición social de Epicteto en su juventud?", o: ["Esclavo", "Emperador", "Senador rico", "General del ejército"], r: 0, e: "Fue esclavo de Epafrodito, en Roma; luego fue liberado." },
      { p: "¿Cuál de estas cosas depende de nosotros, según Epicteto?", o: ["Nuestras opiniones y decisiones", "Lo que otros piensan de nosotros", "El clima", "Nuestra fama"], r: 0, e: "Enquiridión 1: opinión, impulso, deseo y rechazo dependen de nosotros." },
      { p: "Según el Enquiridión 5, ¿qué nos perturba?", o: ["Las opiniones sobre las cosas", "Las cosas mismas", "Los dioses", "Los átomos"], r: 0, e: "«No las cosas, sino las opiniones sobre las cosas»." },
      { p: "¿Quién puso por escrito las enseñanzas de Epicteto?", o: ["Su alumno Arriano", "Él mismo", "Séneca", "Marco Aurelio"], r: 0, e: "Arriano anotó las Disertaciones y compuso el Enquiridión." },
      { p: "¿Qué terapia moderna reconoce a Epicteto como antecedente?", o: ["La terapia cognitivo-conductual", "El psicoanálisis de Freud", "La homeopatía", "La acupuntura"], r: 0, e: "Albert Ellis y Aaron Beck citaron esta idea: lo que sentimos depende de cómo interpretamos." }
    ]
  },
  {
    id: "seneca", seccion: "stoa", quien: "Séneca", nombre: "Séneca: el tiempo es tuyo", orig: "vindica te tibi", l: "la", emoji: "⏳",
    fechas: "c. 4 a. C. – 65 d. C.", lema: "Todo nos es ajeno; solo el tiempo es nuestro",
    bio: [
      "Lucio Anneo Séneca nació en Córdoba (Hispania) y llegó a ser uno de los hombres más ricos y poderosos de Roma: senador, escritor de tragedias y tutor y consejero del joven Nerón.",
      "Escribió en latín tratados (Sobre la ira, Sobre la brevedad de la vida, Sobre la tranquilidad del alma) y 124 cartas a su amigo Lucilio, verdaderos «mensajes de voz» filosóficos sobre el tiempo, la amistad, la muerte y la esclavitud.",
      "Su vida fue contradictoria: predicaba la sencillez siendo millonario, y sirvió a un tirano. En el 65 d. C., acusado de conspirar, Nerón le ordenó quitarse la vida. Según Tácito (Anales XV 62-64), murió con serenidad, conversando con sus amigos."
    ],
    ideas: [
      "El tiempo: es lo único verdaderamente nuestro y lo regalamos sin darnos cuenta (Ep. 1).",
      "Humanidad de los esclavos: «Son esclavos. No: son seres humanos» (Ep. 47). Séneca no abolió la esclavitud, pero exigió tratar al esclavo como persona.",
      "La filosofía se practica: «no está en las palabras, sino en los hechos» (Ep. 16, 3).",
      "Sufrimos más en la imaginación que en la realidad (Ep. 13, 4): muchas preocupaciones nunca llegan a pasar."
    ],
    frases: [
      { o: "Ita fac, mi Lucili: vindica te tibi, et tempus, quod adhuc aut auferebatur aut subripiebatur aut excidebat, collige et serva", l: "la", es: "Hazlo así, querido Lucilio: reclámate para ti mismo, y el tiempo que hasta ahora te quitaban, te robaban o se te escapaba, recógelo y guárdalo.", ref: "Séneca, Cartas a Lucilio 1, 1", nota: "Primera carta. «Vindica te tibi»: ¡libérate y sé dueño de ti!", autor: "Séneca" },
      { o: "Omnia, Lucili, aliena sunt, tempus tantum nostrum est", l: "la", es: "Todo, Lucilio, nos es ajeno; solo el tiempo es nuestro.", ref: "Séneca, Cartas a Lucilio 1, 3", nota: "Antes dice: «Dum differtur, vita transcurrit»: mientras se aplaza, la vida pasa.", autor: "Séneca" },
      { o: "Servi sunt. Immo homines.", l: "la", es: "Son esclavos. No: son seres humanos.", ref: "Séneca, Cartas a Lucilio 47, 1", nota: "Sigue: «Son esclavos. No: compañeros de techo. Son esclavos. No: amigos humildes».", autor: "Séneca" },
      { o: "Plura sunt, Lucili, quae nos terrent quam quae premunt, et saepius opinione quam re laboramus", l: "la", es: "Son más las cosas que nos asustan que las que nos oprimen, Lucilio, y sufrimos más por la opinión que por la realidad.", ref: "Séneca, Cartas a Lucilio 13, 4", nota: "Coincide con Epicteto: el sufrimiento viene sobre todo de nuestros juicios.", autor: "Séneca" }
    ],
    videos: [],
    curiosidad: "Séneca nació en Córdoba, en la actual España: es uno de los grandes escritores latinos nacidos en Hispania. En Córdoba hay una estatua suya junto a la Puerta de Almodóvar.",
    reflexion: "Séneca dice que el tiempo se nos escapa sin notarlo. Calcula cuántas horas usaste ayer en el celular. ¿Ese tiempo te lo «robaron», lo «perdiste» o lo elegiste?",
    quiz: [
      { p: "¿Dónde nació Séneca?", o: ["En Córdoba, Hispania", "En Atenas", "En Alejandría", "En Cartago"], r: 0, e: "Córdoba, en la provincia romana de Hispania." },
      { p: "¿A quién escribió Séneca sus 124 cartas filosóficas?", o: ["A su amigo Lucilio", "A Nerón", "A Epicuro", "A su madre"], r: 0, e: "Las Cartas a Lucilio (Epistulae morales)." },
      { p: "Según Séneca, ¿qué es lo único verdaderamente nuestro?", o: ["El tiempo", "El dinero", "La fama", "El cuerpo"], r: 0, e: "Ep. 1, 3: «tempus tantum nostrum est»." },
      { p: "¿Qué dice Séneca de los esclavos en la carta 47?", o: ["Que son seres humanos y deben ser tratados como tales", "Que no tienen alma", "Que deben ser castigados", "Que no existen"], r: 0, e: "«Servi sunt. Immo homines»." },
      { p: "¿Qué contradicción se le reprocha a Séneca?", o: ["Predicaba la sencillez siendo millonario y consejero de Nerón", "Era epicúreo y estoico a la vez", "Escribía en griego siendo romano", "Nunca escribió nada"], r: 0, e: "Su vida y su doctrina no siempre coincidieron; él mismo lo reconoce en sus textos." }
    ]
  },
  {
    id: "marco", seccion: "stoa", quien: "Marco Aurelio", nombre: "Marco Aurelio: el emperador filósofo", orig: "Τὰ εἰς ἑαυτόν", l: "grc", emoji: "🛡️",
    fechas: "121 – 180 d. C. · emperador 161 – 180", lema: "No discutas cómo es el hombre bueno: sé uno",
    bio: [
      "Marco Aurelio fue emperador de Roma, el hombre más poderoso del mundo. Pasó años en campaña en la frontera del Danubio contra cuados y marcomanos, mientras una gran peste (la «peste antonina») golpeaba el imperio.",
      "En esas tiendas de campaña escribió, en griego, notas para sí mismo: Τὰ εἰς ἑαυτόν, «Para sí mismo», que hoy llamamos Meditaciones. No eran para publicar: son ejercicios para recordarse cada día cómo vivir.",
      "Es la mejor prueba de que el estoicismo no era «aguantarse» en soledad: Marco se sentía ciudadano del cosmos, con deberes hacia todos. Pero también hay sombras: durante su reinado hubo persecuciones de cristianos, y eligió como sucesor a su hijo Cómodo, un gobernante desastroso."
    ],
    ideas: [
      "Ejercicio de la mañana (II 1): prepararse para encontrar gente difícil sin perder la calma, recordando que todos somos parientes por la razón.",
      "Retiro interior (IV 3): no hace falta ir a la playa o a la montaña; puedes retirarte en tu propia alma.",
      "Impermanencia: «el cosmos es cambio, la vida es opinión» (IV 3).",
      "Doble ciudadanía: «como Antonino, mi patria es Roma; como ser humano, el cosmos» (VI 44)."
    ],
    frases: [
      { o: "Μηκέτι ὅλως περὶ τοῦ οἷόν τινα εἶναι τὸν ἀγαθὸν ἄνδρα διαλέγεσθαι, ἀλλὰ εἶναι τοιοῦτον", t: "Mēkéti hólōs perì toû hoîón tina eînai tòn agathòn ándra dialégesthai, allà eînai toioûton", l: "grc", es: "Basta ya de discutir cómo debe ser el hombre bueno: sé uno.", ref: "Marco Aurelio, Meditaciones X 16", nota: "En la edición de Perseus aparece la forma elidida «Μηκέθ’». La filosofía como práctica, no como charla.", autor: "Marco Aurelio" },
      { o: "ὁ κόσμος ἀλλοίωσις, ὁ βίος ὑπόληψις", t: "ho kósmos alloíōsis, ho bíos hypólēpsis", l: "grc", es: "El cosmos es cambio; la vida, opinión.", ref: "Marco Aurelio, Meditaciones IV 3", nota: "Todo lo que ves cambiará pronto; y cómo vives depende de cómo lo juzgas.", autor: "Marco Aurelio" },
      { o: "Ἕωθεν προλέγειν ἑαυτῷ· συντεύξομαι περιέργῳ, ἀχαρίστῳ, ὑβριστῇ, δολερῷ, βασκάνῳ, ἀκοινωνήτῳ", t: "Héōthen prolégein heautôi: synteúxomai periérgōi, acharístōi, hybristêi, dolerôi, baskánōi, akoinōnḗtōi", l: "grc", es: "Desde el amanecer, dite a ti mismo: me encontraré con un entrometido, un ingrato, un insolente, un tramposo, un envidioso, un egoísta.", ref: "Marco Aurelio, Meditaciones II 1", nota: "Y sigue: ninguno puede dañarme, porque son mis parientes; hemos nacido para colaborar, como los pies, las manos y los párpados.", autor: "Marco Aurelio" },
      { o: "Ὅρα μὴ ἀποκαισαρωθῇς", t: "Hóra mḕ apokaisarōthêis", l: "grc", es: "Cuídate de no «cesarizarte».", ref: "Marco Aurelio, Meditaciones VI 30", nota: "Palabra inventada por Marco: no dejarse volver un César arrogante por el poder." }
    ],
    videos: [],
    curiosidad: "Al final del libro I de las Meditaciones Marco anotó «Τὰ ἐν Κουάδοις πρὸς τῷ Γρανούᾳ»: «Escrito entre los cuados, junto al río Gran», un afluente del Danubio en la actual Eslovaquia. ¡Un emperador escribiendo filosofía en una tienda de campaña!",
    reflexion: "En redes abundan los «estoicos» que solo hablan de aguantar, ganar dinero y no sentir. Marco escribe sobre colaborar con los demás y sobre ser justo. ¿Qué crees que pensaría de esos videos?",
    quiz: [
      { p: "¿En qué idioma escribió Marco Aurelio sus Meditaciones?", o: ["En griego", "En latín", "En arameo", "En egipcio"], r: 0, e: "El griego era la lengua de la filosofía, incluso para un emperador romano." },
      { p: "¿Qué título le puso el autor a la obra?", o: ["«Para sí mismo» (Τὰ εἰς ἑαυτόν)", "«Manual del emperador»", "«Cartas a Lucilio»", "«Sobre la naturaleza»"], r: 0, e: "Notas personales, no un libro para publicar." },
      { p: "¿Qué significa «el cosmos es cambio, la vida es opinión»?", o: ["Todo se transforma, y nuestra vida depende de cómo la juzgamos", "Que nada existe", "Que hay que obedecer al emperador", "Que la vida es un sueño"], r: 0, e: "Meditaciones IV 3." },
      { p: "Según Marco, ¿cuál es su patria como ser humano?", o: ["El cosmos", "Roma", "Atenas", "Ninguna"], r: 0, e: "VI 44: como Antonino, Roma; como ser humano, el cosmos." },
      { p: "¿Qué es una sombra en la historia de Marco Aurelio?", o: ["Eligió como sucesor a su hijo Cómodo, un mal gobernante", "Nunca leyó filosofía", "Fue esclavo toda su vida", "Quemó la Biblioteca de Alejandría"], r: 0, e: "Rigor histórico: hasta el «emperador filósofo» tuvo errores." }
    ]
  },

  /* ============================= ESCÉPTICOS ============================= */
  {
    id: "pirron", seccion: "escepticos", quien: "Pirrón y Sexto Empírico", nombre: "Pirrón: suspender el juicio", orig: "ἐποχή", l: "grc", emoji: "⚖️",
    fechas: "Pirrón c. 360 – 270 a. C. · Sexto fl. c. 200 d. C.", lema: "Ni sí ni no… y llega la calma",
    bio: [
      "Pirrón de Élide acompañó a Alejandro Magno hasta la India, donde conoció a los «gimnosofistas» (sabios desnudos) y a los magos persas (DL IX 61). Al volver vivió tranquilo y sencillo. No escribió nada; su alumno Timón difundió sus ideas.",
      "Su idea central: no podemos saber cómo son las cosas en sí mismas. Ante cada argumento hay otro de igual fuerza (isosthéneia). Entonces lo sabio es suspender el juicio (epokhḗ): ni afirmar ni negar.",
      "Siglos después, el médico Sexto Empírico (c. 200 d. C.) explicó el escepticismo en sus Esbozos pirrónicos. Allí cuenta lo sorprendente: al suspender el juicio, como por casualidad, llega la tranquilidad (ataraxía), «como la sombra sigue al cuerpo» (PH I 29)."
    ],
    ideas: [
      "Equipolencia (ἰσοσθένεια): argumentos opuestos con igual fuerza para convencer.",
      "Suspensión del juicio (ἐποχή): «estado de la mente en el que ni afirmamos ni negamos nada» (PH I 10).",
      "Lo que aparece y lo que es: el escéptico acepta que la miel le parece dulce, pero no afirma si es dulce por naturaleza (PH I 19-20).",
      "Los diez modos de Enesidemo (s. I a. C.): razones para dudar, como las diferencias entre animales, personas, sentidos y culturas (PH I 35-163)."
    ],
    frases: [
      { o: "Ἔστι δὲ ἡ σκεπτικὴ δύναμις ἀντιθετικὴ φαινομένων τε καὶ νοουμένων καθ’ οἱονδήποτε τρόπον", t: "Ésti dè hē skeptikḕ dýnamis antithetikḕ phainoménōn te kaì nooménōn kath’ hoiondḗpote trópon", l: "grc", es: "El escepticismo es la capacidad de oponer, de cualquier modo, lo que aparece a los sentidos y lo que se piensa.", ref: "Sexto Empírico, Esbozos pirrónicos I 8", nota: "La definición continúa: por la igual fuerza de los argumentos llegamos primero a la suspensión del juicio y luego a la tranquilidad. (En la edición digital aparece la errata «Ἒστι».)", autor: "Sexto Empírico" },
      { o: "ἀταραξία δέ ἐστι ψυχῆς ἀοχλησία καὶ γαληνότης", t: "ataraxía dé esti psychês aochlēsía kaì galēnótēs", l: "grc", es: "La ataraxía es la ausencia de perturbación y la calma serena del alma.", ref: "Sexto Empírico, Esbozos pirrónicos I 10", nota: "«Galēnótēs» es la calma del mar sin olas. (La edición digital trae la errata «ἀταρακία».)", autor: "Sexto Empírico" },
      { o: "φαίνεται μὲν ἡμῖν γλυκάζειν τὸ μέλι […] εἰ δὲ καὶ γλυκύ ἐστιν, ζητοῦμεν", t: "phaínetai mèn hēmîn glykázein tò méli […] ei dè kaì glyký estin, zētoûmen", l: "grc", es: "Nos parece que la miel endulza […]; pero si es dulce [en sí misma], eso lo investigamos.", ref: "Sexto Empírico, Esbozos pirrónicos I 20", nota: "El escéptico no niega lo que siente: duda de lo que se afirma más allá de lo que aparece.", autor: "Sexto Empírico" }
    ],
    videos: [],
    curiosidad: "Sexto cuenta que el pintor Apeles quería pintar la espuma de un caballo y no lo lograba. Furioso, lanzó la esponja contra el cuadro… y la mancha quedó como espuma perfecta. Así le pasa al escéptico: deja de buscar la calma a la fuerza y la calma llega sola (PH I 28).",
    reflexion: "Piensa en una discusión de tu grupo o en redes donde los dos bandos tengan buenos argumentos. ¿Qué ganarías si suspendieras el juicio un momento antes de tomar partido? ¿Qué podrías perder?",
    quiz: [
      { p: "¿Qué es la epokhḗ?", o: ["La suspensión del juicio: ni afirmar ni negar", "Un periodo histórico", "Una fiesta religiosa", "Una forma de placer"], r: 0, e: "PH I 10: estado de la mente en que ni afirmamos ni negamos." },
      { p: "¿A dónde viajó Pirrón con Alejandro Magno?", o: ["A la India", "A América", "A China", "A Escandinavia"], r: 0, e: "DL IX 61: allí conoció a los gimnosofistas y a los magos." },
      { p: "¿Qué llega, según Sexto, tras suspender el juicio?", o: ["La tranquilidad (ataraxía)", "La riqueza", "La certeza absoluta", "La tristeza"], r: 0, e: "«Como la sombra sigue al cuerpo» (PH I 29)." },
      { p: "Si digo «la miel me parece dulce», ¿qué diría un escéptico?", o: ["Lo acepta: es lo que aparece", "Lo niega rotundamente", "Dice que la miel es amarga", "Dice que la miel no existe"], r: 0, e: "PH I 19-20: acepta lo que aparece; duda de cómo es en sí." },
      { p: "¿Qué es la isosthéneia?", o: ["La igual fuerza de argumentos opuestos", "La fuerza física", "Una virtud estoica", "Un átomo"], r: 0, e: "Por ella se llega a la suspensión del juicio." }
    ]
  },
  {
    id: "academia", seccion: "escepticos", quien: "Carnéades y Cicerón", nombre: "La Academia escéptica y Cicerón", orig: "qualitas", l: "la", emoji: "🗣️",
    fechas: "Carnéades 214 – 129 a. C. · Cicerón 106 – 43 a. C.", lema: "Hoy defiendo la justicia; mañana, lo contrario",
    bio: [
      "La Academia de Platón también se volvió escéptica. Arcesilao (s. III a. C.) volvió al Sócrates que «solo sabe que no sabe» y discutía contra todos. Carnéades llevó este método a su cumbre.",
      "En el 155 a. C. Atenas envió a Roma una embajada de filósofos, entre ellos Carnéades. Un día dio un discurso brillante a favor de la justicia; al día siguiente, otro igual de brillante en contra. Catón el Viejo, escandalizado, pidió que los despacharan pronto para proteger a la juventud romana.",
      "Cicerón, abogado y político romano formado en esa Academia, escribió en latín diálogos filosóficos para que Roma tuviera filosofía propia. Inventó palabras que aún usamos: qualitas (cualidad) traduce el griego poiótēs (Académicos I 25)."
    ],
    ideas: [
      "Escepticismo académico: no hay certeza absoluta, pero podemos guiarnos por lo probable o persuasivo (tò pithanón, en latín probabile).",
      "Argumentar in utramque partem: defender las dos posturas para examinar una cuestión. Hoy se practica en los debates escolares.",
      "Cicerón, puente entre Grecia y Roma: traduce y crea vocabulario filosófico latino (qualitas, y difunde humanitas, moralis…).",
      "La filosofía como guía de la vida: «¡Oh filosofía, guía de la vida!» (Tusculanas V 5)."
    ],
    frases: [
      { o: "qualitates igitur appellavi quas ποιότητας Graeci vocant", l: "la", es: "Así que he llamado «cualidades» a lo que los griegos llaman poiótētas.", ref: "Cicerón, Académicos I 25", nota: "¡El nacimiento de la palabra «cualidad»! Cicerón dice que en griego tampoco era palabra del pueblo, sino de filósofos.", autor: "Cicerón" },
      { o: "o vitae philosophia dux, o virtutis indagatrix expultrixque vitiorum!", l: "la", es: "¡Oh filosofía, guía de la vida, buscadora de la virtud y expulsora de los vicios!", ref: "Cicerón, Tusculanas V 5", nota: "Cicerón escribió las Tusculanas en el 45 a. C., tras la muerte de su hija Tulia: buscaba consuelo en la filosofía.", autor: "Cicerón" }
    ],
    videos: [],
    curiosidad: "El discurso de Carnéades contra la justicia decía, por ejemplo: si los romanos fueran justos de verdad, tendrían que devolver todo lo conquistado y volver a vivir en chozas. Lo conocemos por Lactancio, que lo resume a partir del libro III de La República de Cicerón.",
    reflexion: "Elige un tema polémico (uniforme escolar, redes sociales para menores…) y escribe un argumento a favor y otro en contra, igual de fuertes. ¿Cambió lo que pensabas?",
    quiz: [
      { p: "¿Qué hizo Carnéades en Roma en el 155 a. C.?", o: ["Un discurso a favor de la justicia y otro en contra", "Fundó el Senado", "Quemó libros", "Conquistó Cartago"], r: 0, e: "Argumentar las dos posturas: in utramque partem." },
      { p: "¿Qué palabra inventó Cicerón para traducir el griego poiótēs?", o: ["Qualitas (cualidad)", "Libertas", "Fortuna", "Virtus"], r: 0, e: "Académicos I 25." },
      { p: "¿Qué escuela se volvió escéptica con Arcesilao y Carnéades?", o: ["La Academia de Platón", "El Jardín de Epicuro", "El Liceo", "La Stoa"], r: 0, e: "La llamada Academia «nueva» o escéptica." },
      { p: "Si no hay certeza, ¿por qué se guía el académico?", o: ["Por lo probable o persuasivo", "Por el azar", "Por el oráculo", "Por la fuerza"], r: 0, e: "Tò pithanón, en latín probabile." },
      { p: "¿Por qué escribió Cicerón filosofía en latín?", o: ["Para que Roma tuviera filosofía en su propia lengua", "Porque no sabía griego", "Por orden de Nerón", "Para ocultarla"], r: 0, e: "Cicerón sabía griego muy bien; quería crear una filosofía latina." }
    ]
  },

  /* ================================ EL UNO ================================ */
  {
    id: "plotino", seccion: "uno", quien: "Plotino", nombre: "Plotino y el Uno", orig: "τὸ ἕν", l: "grc", emoji: "✨",
    fechas: "204/205 – 270 d. C.", lema: "Esculpe tu propia estatua",
    bio: [
      "Plotino nació en Egipto y, con 28 años, buscó en Alejandría un maestro. Al escuchar a Amonio Saccas dijo: «Este es el que buscaba», y estudió con él once años (Porfirio, Vida de Plotino 3). Luego se unió a una expedición militar hacia Persia para conocer la filosofía de persas e indios.",
      "Desde el 244 d. C. enseñó en Roma. Su alumno Porfirio ordenó sus 54 tratados en seis grupos de nueve: las Enéadas («novenas»). Plotino renovó a Platón: es el gran maestro del neoplatonismo.",
      "Todo procede del Uno (τὸ ἕν), principio perfecto y más allá de toda palabra, como la luz que se irradia del sol: del Uno surge la Inteligencia (Noûs), de ella el Alma, y del Alma el mundo sensible. El ser humano puede hacer el camino de vuelta: purificarse y mirar hacia dentro para unirse con el Uno."
    ],
    ideas: [
      "Emanación o procesión: el Uno → la Inteligencia (Noûs) → el Alma → el mundo material. El Uno no se agota al dar, como el sol no se apaga al iluminar.",
      "El retorno: purificación, belleza, conocimiento y, al final, una unión mística (ékstasis) con el Uno.",
      "La belleza como camino: amar la belleza de los cuerpos, luego la del alma, hasta la Belleza misma (Enéada I 6).",
      "Gran influencia: Agustín de Hipona, la mística cristiana, judía e islámica y el Renacimiento leyeron a Plotino."
    ],
    frases: [
      { o: "μὴ παύσῃ τεκταίνων τὸ σὸν ἄγαλμα", t: "mḕ paúsēi tektaínōn tò sòn ágalma", l: "grc", es: "No dejes de esculpir tu propia estatua.", ref: "Plotino, Enéadas I 6, 9", nota: "Como el escultor que quita lo que sobra, quita lo superfluo de tu alma, endereza lo torcido y aclara lo oscuro, hasta que brille la virtud.", autor: "Plotino" },
      { o: "φυγὴ μόνου πρὸς μόνον", t: "phygḕ mónou pròs mónon", l: "grc", es: "Huida del solo hacia el Solo.", ref: "Plotino, Enéadas VI 9, 11", nota: "Últimas palabras de las Enéadas tal como las ordenó Porfirio: el alma se retira de todo para encontrarse con el Uno.", autor: "Plotino" }
    ],
    videos: [],
    curiosidad: "Según Porfirio, Plotino «parecía avergonzarse de estar en un cuerpo»: nunca quiso decir cuándo era su cumpleaños ni dejarse pintar. Sus amigos llevaron a escondidas a un pintor a sus clases para que lo retratara de memoria (Vida de Plotino 1).",
    reflexion: "«Esculpe tu propia estatua»: si fueras un escultor de ti mismo, ¿qué «sobra» que te gustaría quitar y qué te gustaría pulir para que brille?",
    quiz: [
      { p: "Para Plotino, ¿de dónde procede todo?", o: ["Del Uno", "De los átomos", "Del agua", "Del azar"], r: 0, e: "Todo procede del Uno por emanación." },
      { p: "¿Cuál es el orden de la emanación?", o: ["Uno → Inteligencia → Alma → mundo material", "Alma → Uno → materia → Inteligencia", "Materia → Alma → Uno", "Inteligencia → materia → Uno"], r: 0, e: "Cada nivel procede del anterior, como la luz del sol." },
      { p: "¿Por qué la obra de Plotino se llama Enéadas?", o: ["Porque tiene seis grupos de nueve tratados", "Porque tiene nueve libros", "Por la ciudad de Enea", "Porque la escribió en nueve días"], r: 0, e: "Ennéa significa «nueve»: 6 × 9 = 54 tratados, ordenados por Porfirio." },
      { p: "¿Qué consejo da Plotino en Enéadas I 6, 9?", o: ["«No dejes de esculpir tu propia estatua»", "«Vive escondido»", "«Busca al ser humano con una lámpara»", "«Suspende el juicio»"], r: 0, e: "Purificar el alma como un escultor que pule la piedra." },
      { p: "¿A qué pensador cristiano influyó mucho Plotino?", o: ["A Agustín de Hipona", "A Diógenes", "A Epicuro", "A Lucrecio"], r: 0, e: "Agustín leyó «libros de los platónicos» (Confesiones VII 9)." }
    ]
  },
  {
    id: "hipatia", seccion: "uno", quien: "Hipatia de Alejandría", nombre: "Hipatia de Alejandría", orig: "Ὑπατία", l: "grc", emoji: "🔭",
    fechas: "c. 355/370 – 415 d. C.", lema: "Matemática, astrónoma y filósofa",
    bio: [
      "Hipatia era hija de Teón, matemático y astrónomo de Alejandría. Superó a su padre: enseñó matemáticas, astronomía y filosofía neoplatónica a alumnos paganos y cristianos, y fue consultada por las autoridades de la ciudad.",
      "Trabajó en ediciones y comentarios de obras matemáticas: según las fuentes antiguas, de Diofanto (aritmética), de las Cónicas de Apolonio y de las tablas astronómicas de Ptolomeo. Su alumno Sinesio de Cirene, luego obispo, le escribía cartas pidiéndole consejo sobre un astrolabio y un hidroscopio.",
      "En marzo del 415, en plena lucha de poder entre el prefecto Orestes y el obispo Cirilo, una turba de cristianos la asesinó brutalmente. El historiador cristiano Sócrates Escolástico condenó el crimen como algo «muy ajeno al espíritu del cristianismo» (Historia eclesiástica VII 15)."
    ],
    ideas: [
      "Una mujer en la cima del saber de su época, en una ciudad donde pocas mujeres podían enseñar en público.",
      "Neoplatonismo y ciencia: para Hipatia, las matemáticas y la astronomía eran caminos para elevar el alma, en la línea de Plotino.",
      "Rigor contra el mito: no murió por defender la Biblioteca (que ya había decaído), ni hay pruebas de que fuera joven al morir; probablemente tenía unos 45 o 60 años.",
      "Su muerte se usó luego como símbolo, a veces exagerado, del choque entre fe y razón. La película Ágora (2009) mezcla historia y ficción."
    ],
    frases: [
      { o: "Hipatia llegó a tal cumbre de saber que superó a todos los filósofos de su tiempo, y sucedió en la escuela platónica […] y explicaba todas las ciencias filosóficas a quienes quisieran.", l: "es", es: "", ref: "Sócrates Escolástico, Historia eclesiástica VII 15 (traducción didáctica)", nota: "Texto griego no cotejado aquí: no está en las bibliotecas digitales abiertas que usamos para verificar. Lo damos en traducción para no inventar el original.", autor: "Sócrates Escolástico" },
      { o: "A la filósofa […]: madre, hermana, maestra y benefactora mía en todo.", l: "es", es: "", ref: "Sinesio de Cirene, Cartas 16 (traducción didáctica)", nota: "Sinesio, alumno de Hipatia, le escribe así ya siendo obispo. También sin cotejo del griego en nuestras fuentes digitales.", autor: "Sinesio de Cirene" }
    ],
    videos: [],
    curiosidad: "En la carta 15, Sinesio le pide a Hipatia ayuda para construir un hidroscopio, un instrumento para medir el peso de los líquidos (un antecesor del densímetro). ¡Un obispo pidiendo ayuda técnica a una filósofa pagana!",
    reflexion: "La historia de Hipatia se cuenta de muchas maneras, a veces con exageraciones. ¿Por qué es importante distinguir entre lo que dicen las fuentes y lo que añaden las películas o los memes?",
    quiz: [
      { p: "¿Qué enseñaba Hipatia?", o: ["Matemáticas, astronomía y filosofía neoplatónica", "Solo retórica", "Medicina militar", "Agricultura"], r: 0, e: "Era una de las grandes maestras de Alejandría." },
      { p: "¿Quién era Teón?", o: ["Su padre, matemático y astrónomo", "Su esposo", "El obispo de Alejandría", "Un emperador"], r: 0, e: "Teón de Alejandría, editor de Euclides." },
      { p: "¿Qué alumno de Hipatia llegó a ser obispo?", o: ["Sinesio de Cirene", "Plotino", "Porfirio", "Cicerón"], r: 0, e: "Sus cartas son una de las mejores fuentes sobre ella." },
      { p: "¿Cuál de estas afirmaciones es un MITO?", o: ["Que murió defendiendo la Biblioteca de Alejandría", "Que enseñaba filosofía", "Que era hija de Teón", "Que vivió en Alejandría"], r: 0, e: "La Biblioteca ya había decaído mucho antes; las fuentes no la relacionan con su muerte." },
      { p: "¿Qué dijo el historiador cristiano Sócrates Escolástico de su asesinato?", o: ["Que fue un crimen ajeno al espíritu del cristianismo", "Que fue justo", "Que nunca ocurrió", "Que fue un accidente"], r: 0, e: "Historia eclesiástica VII 15." }
    ]
  }
];

/* ---------------------- Línea del tiempo ---------------------- */
const CRONO = [
  { t: "Alejandro funda Alejandría", a: -331 }, { t: "Muere Alejandro Magno", a: -323 }, { t: "Epicuro funda el Jardín", a: -306 },
  { t: "Zenón empieza a enseñar en la Stoa", a: -300 }, { t: "Muere Epicuro", a: -270 }, { t: "Embajada de Carnéades a Roma", a: -155 },
  { t: "Cicerón escribe las Tusculanas", a: -45 }, { t: "Batalla de Accio: fin del helenismo", a: -31 }, { t: "Muere Séneca por orden de Nerón", a: 65 },
  { t: "Domiciano expulsa a los filósofos de Roma", a: 93 }, { t: "Marco Aurelio, emperador", a: 161 }, { t: "Plotino empieza a enseñar en Roma", a: 244 },
  { t: "Asesinato de Hipatia", a: 415 }
];

/* ---------------------- Mapa del Mediterráneo (esquemático) ----------------------
   x, y calculados a partir de longitud y latitud aproximadas (esquema, no a escala exacta). */
const LUGARES = [
  { n: "Atenas", x: 61.9, y: 30.3, lado: "der", dy: -4, d: "La Stoa Pintada (Zenón) y el Jardín de Epicuro estaban aquí. También la Academia, que se volvió escéptica.", p: "stoa" },
  { n: "Alejandría", x: 74.8, y: 49.0, d: "Fundada por Alejandro en el 331 a. C. Ciudad del Museo, la Biblioteca, Plotino (estudió aquí) e Hipatia.", p: "hipatia" },
  { n: "Roma", x: 38.5, y: 19.5, d: "Capital del imperio. Séneca, Epicteto (siendo esclavo) y Marco Aurelio vivieron aquí; Plotino enseñó aquí desde el 244.", p: "seneca" },
  { n: "Sinope", x: 85.7, y: 19.2, d: "Ciudad a orillas del mar Negro donde nació Diógenes el cínico.", p: "diogenes" },
  { n: "Corinto", x: 60.2, y: 30.5, lado: "der", dy: 3.8, d: "En el Craneo de Corinto, Alejandro se encontró con Diógenes tomando el sol.", p: "diogenes" },
  { n: "Samos", x: 68.3, y: 31.1, dy: -2.6, d: "Isla donde nació Epicuro en el 341 a. C.", p: "jardin" },
  { n: "Citio (Chipre)", x: 82.5, y: 38.8, d: "Ciudad natal de Zenón, fundador del estoicismo.", p: "stoa" },
  { n: "Élide", x: 57.1, y: 30.5, lado: "izq", dy: 3.2, d: "Patria de Pirrón, el primer gran escéptico.", p: "pirron" },
  { n: "Nicópolis", x: 55.6, y: 27.5, lado: "izq", dy: -2, d: "Ciudad de Epiro donde Epicteto abrió su escuela tras la expulsión de los filósofos de Roma.", p: "epicteto" },
  { n: "Hierápolis", x: 73.1, y: 30.5, lado: "der", dy: 3.4, d: "En Frigia (actual Turquía). Aquí nació Epicteto.", p: "epicteto" },
  { n: "Córdoba", x: 2.5, y: 30.5, d: "Ciudad de Hispania donde nació Séneca.", p: "seneca" },
  { n: "Junto al río Gran (Danubio)", x: 51.5, y: 3.3, d: "Allí, entre los cuados, Marco Aurelio escribió parte de sus Meditaciones.", p: "marco" },
  { n: "Maronea", x: 65.6, y: 22.3, d: "Ciudad de Tracia, patria de Hiparquia la cínica.", p: "hiparquia" }
];

const NIVELES = [
  { xp: 0, nombre: "Alma inquieta" },
  { xp: 80, nombre: "Visitante del Jardín" },
  { xp: 200, nombre: "Cachorro cínico" },
  { xp: 380, nombre: "Oyente del Pórtico" },
  { xp: 600, nombre: "Suspensor de juicios" },
  { xp: 880, nombre: "Amigo de Epicuro" },
  { xp: 1200, nombre: "Ciudadano del cosmos" },
  { xp: 1600, nombre: "Escultor de sí mismo" },
  { xp: 2100, nombre: "Alma serena (ataraxía)" }
];

const INSIGNIAS = [
  { id: "primer_paso", emoji: "🌊", nombre: "Navegante helenístico", desc: "Completa la estación «Después de Alejandro»." },
  { id: "cinico", emoji: "🏺", nombre: "Perro de Diógenes", desc: "Completa las estaciones de los cínicos.", seccion: "cinicos" },
  { id: "epicureo", emoji: "🌿", nombre: "Jardinero de Epicuro", desc: "Completa las 3 estaciones del Jardín.", seccion: "jardin" },
  { id: "estoico", emoji: "🏛️", nombre: "Ciudadano del Pórtico", desc: "Completa las 4 estaciones de la Stoa.", seccion: "stoa" },
  { id: "esceptico", emoji: "⚖️", nombre: "Maestro de la epokhḗ", desc: "Completa las estaciones de los escépticos.", seccion: "escepticos" },
  { id: "unificado", emoji: "✨", nombre: "Hacia el Uno", desc: "Completa las estaciones de Plotino e Hipatia.", seccion: "uno" },
  { id: "control", emoji: "⛓️", nombre: "Libre como Epicteto", desc: "Logra 90 % o más en «¿Depende de mí?»." },
  { id: "deseos", emoji: "🍞", nombre: "Pan y queso", desc: "Logra 80 % o más en «La despensa de Epicuro»." },
  { id: "tiktok", emoji: "📱", nombre: "Detector de falso estoicismo", desc: "Logra 80 % o más en «¿Estoico de verdad o de TikTok?»." },
  { id: "miel", emoji: "🍯", nombre: "La miel de Sexto", desc: "Logra 80 % o más en «¿Fenómeno o dogma?»." },
  { id: "respira", emoji: "🫁", nombre: "Respiración del Pórtico", desc: "Completa una pausa de ataraxía." },
  { id: "physis", emoji: "🔦", nombre: "Linterna de Diógenes", desc: "Logra 80 % o más en «Phýsis o nómos»." },
  { id: "escalera", emoji: "🪜", nombre: "La escalera de Plotino", desc: "Ordena sin errores la procesión desde el Uno." },
  { id: "pensador", emoji: "🖋️", nombre: "Diario de Marco", desc: "Escribe 3 reflexiones." },
  { id: "quien", emoji: "🗣️", nombre: "Oído helenístico", desc: "Acierta 8 de 10 en «¿Quién lo dijo?»." },
  { id: "cronos", emoji: "⏳", nombre: "Señor del tiempo", desc: "Ordena una línea del tiempo sin errores." },
  { id: "lexico", emoji: "📖", nombre: "Políglota antiguo", desc: "Aprende todas las palabras del glosario." },
  { id: "todos", emoji: "🌅", nombre: "Ataraxía", desc: "Completa las 14 estaciones." },
  { id: "examen", emoji: "🏺", nombre: "Sabio (sophós)", desc: "Logra 80 % o más en el Examen del Sabio." }
];

const FUENTES = [
  { t: "Diógenes Laercio, Vidas y opiniones de los filósofos ilustres, libros VI (cínicos), VII (estoicos), IX (Pirrón) y X (Epicuro). Texto griego: PerseusDL (ed. R. D. Hicks).", u: "https://github.com/PerseusDL/canonical-greekLit/tree/master/data/tlg0004/tlg001" },
  { t: "Epicteto, Enquiridión y Disertaciones (Arriano). Texto griego: PerseusDL (ed. W. A. Oldfather).", u: "https://github.com/PerseusDL/canonical-greekLit/tree/master/data/tlg0557" },
  { t: "Marco Aurelio, Meditaciones (Τὰ εἰς ἑαυτόν). Texto griego: PerseusDL (ed. C. R. Haines).", u: "https://github.com/PerseusDL/canonical-greekLit/tree/master/data/tlg0562/tlg001" },
  { t: "Sexto Empírico, Esbozos pirrónicos. Texto griego: OpenGreekAndLatin, First1KGreek.", u: "https://github.com/OpenGreekAndLatin/First1KGreek/tree/master/data/tlg0544/tlg001" },
  { t: "Plotino, Enéadas. Texto griego: OpenGreekAndLatin, First1KGreek.", u: "https://github.com/OpenGreekAndLatin/First1KGreek/tree/master/data/tlg2000/tlg001" },
  { t: "Lucrecio, De rerum natura. Texto latino: PerseusDL.", u: "https://github.com/PerseusDL/canonical-latinLit/tree/master/data/phi0550/phi001" },
  { t: "Séneca, Cartas a Lucilio (Epistulae morales). Texto latino: PerseusDL.", u: "https://github.com/PerseusDL/canonical-latinLit/tree/master/data/phi1017/phi015" },
  { t: "Cicerón, Tusculanas y Académicos. Texto latino: PerseusDL.", u: "https://github.com/PerseusDL/canonical-latinLit/tree/master/data/phi0474" },
  { t: "Traducciones de referencia: Biblioteca Clásica Gredos (Diógenes Laercio, Epicteto, Marco Aurelio, Sexto Empírico, Plotino, Lucrecio, Séneca, Cicerón)." },
  { t: "A. A. Long y D. N. Sedley, The Hellenistic Philosophers, Cambridge University Press, 1987 (la antología de referencia sobre el helenismo)." },
  { t: "Carlos García Gual, Epicuro, Alianza; y La secta del perro, Alianza (sobre los cínicos)." },
  { t: "Pierre Hadot, ¿Qué es la filosofía antigua?, FCE (la filosofía como forma de vida y ejercicios espirituales)." },
  { t: "Martha C. Nussbaum, La terapia del deseo, Paidós (las escuelas helenísticas como medicina del alma)." },
  { t: "Maria Dzielska, Hipatia de Alejandría, Siruela (biografía crítica que separa historia y leyenda)." },
  { t: "Stanford Encyclopedia of Philosophy: Cynics, Epicurus, Stoicism, Ancient Skepticism, Plotinus, Hypatia (artículos de acceso libre).", u: "https://plato.stanford.edu/" }
];

/* ---------------------- Glosario: griego y latín ---------------------- */
const GLOSARIO = [
  { o: "ἀταραξία", l: "grc", t: "ataraxía", lee: "a-ta-rak-SÍ-a", lit: "Ausencia de turbación", def: "Calma del alma que no se deja agitar. Meta de epicúreos y escépticos; Sexto la define como «calma serena del alma» (PH I 10).", ref: "Sexto Empírico, PH I 10; Epicuro, DL X 128", hoy: "Ese estado en que, aunque el grupo de WhatsApp arda, tú respiras y no te enganchas.", deriv: ["ataraxia"], quien: "todos" },
  { o: "εὐδαιμονία", l: "grc", t: "eudaimonía", lee: "eu-dai-mo-NÍ-a", lit: "Tener un buen daímōn (buen espíritu)", def: "Felicidad entendida como vida lograda y plena, no como euforia pasajera. Todas las escuelas la buscan por caminos distintos.", ref: "DL VII 87-89; X 128", hoy: "No es «estar feliz» un rato: es sentir que tu vida va por buen camino.", deriv: ["eudemonismo"], quien: "todos" },
  { o: "κυνικός", l: "grc", t: "kynikós", lee: "ky-ni-KÓS", lit: "Perruno, como un perro", def: "Nombre de los seguidores de Diógenes, que vivían sin vergüenza ante las convenciones, como perros, y «ladraban» la verdad.", ref: "DL VI", hoy: "Hoy «cínico» es quien miente sin vergüenza; el cínico antiguo era lo contrario: alguien brutalmente sincero.", deriv: ["cínico", "cinismo"], quien: "cinicos" },
  { o: "κοσμοπολίτης", l: "grc", t: "kosmopolítēs", lee: "kos-mo-po-LÍ-tēs", lit: "Ciudadano del cosmos", def: "Quien se siente ciudadano del universo entero, no solo de su ciudad. Lo dijo Diógenes; los estoicos lo convirtieron en ética universal.", ref: "DL VI 63; Marco Aurelio VI 44", hoy: "Sentirte responsable por un migrante o por el planeta, aunque no sean «de tu barrio».", deriv: ["cosmopolita", "cosmopolitismo"], quien: "cinicos" },
  { o: "αὐτάρκεια", l: "grc", t: "autárkeia", lee: "au-TÁR-kei-a", lit: "Bastarse a sí mismo", def: "Independencia interior: necesitar poco para ser libre. Ideal cínico, epicúreo y estoico.", ref: "DL VI; DL X 130", hoy: "Pasarla bien sin necesitar lo último en tenis o en celular.", deriv: ["autarquía"], quien: "cinicos" },
  { o: "παρρησία", l: "grc", t: "parrhēsía", lee: "pa-rrē-SÍ-a", lit: "Decirlo todo", def: "Franqueza: decir la verdad aunque sea peligroso, sobre todo ante el poderoso. Rasgo típico de Diógenes.", ref: "DL VI 69", hoy: "Decirle a un amigo, con respeto, que se está equivocando… aunque te cueste.", deriv: ["parresía"], quien: "cinicos" },
  { o: "ἄσκησις", l: "grc", t: "áskēsis", lee: "ÁS-kē-sis", lit: "Entrenamiento, ejercicio", def: "Práctica constante para fortalecer el carácter, como el atleta entrena el cuerpo.", ref: "DL VI 70-71", hoy: "Hábitos: guardar el celular una hora para estudiar es «áskēsis».", deriv: ["ascesis", "ascético", "ascetismo"], quien: "cinicos" },
  { o: "ἡδονή", l: "grc", t: "hēdonḗ", lee: "hē-do-NḖ", lit: "Placer, gusto", def: "Para Epicuro, principio y fin de la vida feliz; sobre todo, ausencia de dolor y de turbación, no desenfreno.", ref: "Carta a Meneceo, DL X 128-132", hoy: "El placer de una conversación tranquila con amigos, más que el de una fiesta que te deja mal.", deriv: ["hedonismo", "hedonista"], quien: "jardin" },
  { o: "ἀπονία", l: "grc", t: "aponía", lee: "a-po-NÍ-a", lit: "Sin dolor", def: "Ausencia de dolor en el cuerpo. Junto con la ataraxía, forma el placer estable que busca Epicuro.", ref: "DL X 136", hoy: "Estar sano y sin dolor ya es, según Epicuro, un enorme placer que olvidamos valorar.", deriv: [], quien: "jardin" },
  { o: "φιλία", l: "grc", t: "philía", lee: "phi-LÍ-a", lit: "Amistad, afecto", def: "Para Epicuro, el mayor bien que procura la sabiduría para la felicidad.", ref: "Máximas capitales XXVII (DL X 148)", hoy: "Tu parche de amigos de verdad, los que están cuando las cosas van mal.", deriv: ["filial", "filantropía", "-filia"], quien: "jardin" },
  { o: "ἄτομος", l: "grc", t: "átomos", lee: "Á-to-mos", lit: "Que no se puede cortar", def: "Partícula indivisible de la que todo está hecho, según Demócrito y Epicuro.", ref: "Carta a Heródoto, DL X 41-44", hoy: "La ciencia moderna tomó la palabra, aunque descubrió que el átomo sí se divide.", deriv: ["átomo", "atómico"], quien: "jardin" },
  { o: "clinamen", l: "la", t: "clīnāmen", lee: "cli-NA-men", lit: "Inclinación, desviación", def: "Pequeño desvío de los átomos en su caída que, según Lucrecio, permite los choques y la libertad.", ref: "Lucrecio, De rerum natura II 216-293", hoy: "Ese giro inesperado que cambia el rumbo de tu día.", deriv: ["inclinación", "declinar"], quien: "jardin" },
  { o: "λόγος", l: "grc", t: "lógos", lee: "LÓ-gos", lit: "Palabra, razón", def: "Para los estoicos, la razón divina que ordena el cosmos y que todos compartimos.", ref: "DL VII 134-136; Marco Aurelio IV 4", hoy: "La idea de que el universo tiene un orden que podemos comprender.", deriv: ["lógica", "biología", "diálogo"], quien: "stoa" },
  { o: "ἀπάθεια", l: "grc", t: "apátheia", lee: "a-PÁ-thei-a", lit: "Sin pasión", def: "Libertad frente a las pasiones dañinas (ira, miedo, envidia), que son juicios equivocados. No es insensibilidad.", ref: "DL VII 117", hoy: "No «no sentir nada», sino que la rabia no te maneje como a un títere.", deriv: ["apatía", "apático"], quien: "stoa" },
  { o: "ἀδιάφορα", l: "grc", t: "adiáphora", lee: "a-di-Á-pho-ra", lit: "Cosas indiferentes", def: "Lo que no es virtud ni vicio (salud, dinero, fama). Algunas son «preferibles», pero no hacen buena ni mala la vida.", ref: "DL VII 102-105", hoy: "Tener la mejor nota es preferible, pero no te hace mejor persona.", deriv: ["indiferente"], quien: "stoa" },
  { o: "τὰ ἐφ’ ἡμῖν", l: "grc", t: "tà eph’ hēmîn", lee: "tà eph-hē-MÎN", lit: "Lo que está en nosotros", def: "Lo que depende de nosotros: juicios, deseos, decisiones. Base de la ética de Epicteto.", ref: "Epicteto, Enquiridión 1", hoy: "No controlas si el profe pone examen; sí controlas si estudias.", deriv: [], quien: "stoa" },
  { o: "προαίρεσις", l: "grc", t: "prohaíresis", lee: "pro-HAÍ-re-sis", lit: "Elección previa", def: "Facultad de elegir moralmente; para Epicteto, lo único que nadie puede encadenar.", ref: "Epicteto, Disertaciones I 1; Enquiridión 9", hoy: "Pueden quitarte el celular, pero no tu decisión de ser honesto.", deriv: [], quien: "stoa" },
  { o: "virtus", l: "la", t: "virtūs", lee: "VIR-tus", lit: "Valor, excelencia (de vir, varón)", def: "Traducción latina de aretḗ: la excelencia moral. Para los estoicos, el único bien verdadero.", ref: "Cicerón, Tusculanas V; Séneca, Cartas", hoy: "Hacer lo correcto cuando nadie te ve.", deriv: ["virtud", "virtuoso"], quien: "stoa" },
  { o: "ἐποχή", l: "grc", t: "epokhḗ", lee: "e-po-KHḖ", lit: "Detención, pausa", def: "Suspensión del juicio: ni afirmar ni negar cuando los argumentos tienen igual fuerza.", ref: "Sexto Empírico, PH I 10", hoy: "No compartir un rumor hasta verificarlo.", deriv: ["época"], quien: "escepticos" },
  { o: "σκέψις", l: "grc", t: "sképsis", lee: "SKÉP-sis", lit: "Examen, observación", def: "Investigación que no se cierra en un dogma. De ahí «escéptico»: el que sigue examinando.", ref: "Sexto Empírico, PH I 1-7", hoy: "El fact-checking es una forma moderna de sképsis.", deriv: ["escéptico", "escepticismo"], quien: "escepticos" },
  { o: "ἰσοσθένεια", l: "grc", t: "isosthéneia", lee: "i-sos-THÉ-nei-a", lit: "Igualdad de fuerza", def: "Situación en que argumentos opuestos tienen la misma fuerza para convencer.", ref: "Sexto Empírico, PH I 8-10", hoy: "Cuando en un debate los dos lados te parecen igual de razonables.", deriv: [], quien: "escepticos" },
  { o: "δόγμα", l: "grc", t: "dógma", lee: "DÓG-ma", lit: "Lo que parece, opinión fijada", def: "Afirmación sobre cómo son las cosas en sí. El escéptico evita los dogmas, no las apariencias.", ref: "Sexto Empírico, PH I 13", hoy: "Decir «eso es así y punto» sin dar razones.", deriv: ["dogma", "dogmático"], quien: "escepticos" },
  { o: "qualitas", l: "la", t: "quālitās", lee: "QUA-li-tas", lit: "Cómo es algo (de qualis, «cuál»)", def: "Palabra inventada por Cicerón para traducir el griego poiótēs.", ref: "Cicerón, Académicos I 25", hoy: "Cada vez que hablas de la «calidad» de algo, usas una palabra de Cicerón.", deriv: ["cualidad", "calidad", "cualitativo"], quien: "escepticos" },
  { o: "τὸ ἕν", l: "grc", t: "tò hén", lee: "tò HÉN", lit: "Lo Uno", def: "Primer principio en Plotino: perfecto, simple, más allá de todo concepto; todo procede de él.", ref: "Plotino, Enéadas VI 9", hoy: "La experiencia de sentir que todo está conectado.", deriv: [], quien: "uno" },
  { o: "νοῦς", l: "grc", t: "noûs", lee: "NÛS", lit: "Mente, inteligencia", def: "Segundo nivel en Plotino: la Inteligencia que contiene las Ideas y procede del Uno.", ref: "Plotino, Enéadas V", hoy: "En inglés coloquial, «nous» todavía significa sentido común.", deriv: [], quien: "uno" },
  { o: "ἔκστασις", l: "grc", t: "ékstasis", lee: "ÉK-sta-sis", lit: "Salir de sí", def: "Experiencia de unión con el Uno, en la que el alma sale de sí misma.", ref: "Plotino, Enéadas VI 9, 11", hoy: "Hoy «éxtasis» es una gran alegría; en Plotino es una experiencia mística.", deriv: ["éxtasis", "extático"], quien: "uno" },
  { o: "humanitas", l: "la", t: "hūmānitās", lee: "hu-MA-ni-tas", lit: "Humanidad", def: "En Cicerón y Séneca, la cualidad del ser humano cultivado y benévolo con los demás: educación más bondad.", ref: "Cicerón; Séneca, Cartas 47 y 95", hoy: "Las «humanidades» que estudias vienen de esta idea romana.", deriv: ["humanidad", "humanidades", "humanismo"], quien: "todos" }
];
