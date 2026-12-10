/* ==========================================================================
   GEIST · Idealismo alemán y romanticismo (c. 1790-1831) — contenidos
   --------------------------------------------------------------------------
   Textos cotejados (fuente en línea indicada en cada nota):
   · Hegel, Fenomenología del espíritu, Prólogo (1807): marxists.org (alemán).
   · Hegel, Lecciones sobre la filosofía de la historia, Introducción:
     Projekt Gutenberg-DE.
   · Schiller, Cartas sobre la educación estética del hombre, carta 15 (1795):
     PDF de literatursehen.com.
   · Novalis, Granos de polen (1798): Projekt Gutenberg-DE.
   · Fichte, Primera introducción a la Doctrina de la ciencia (1797): PDF de
     muestra de la editorial Meiner.
   Lo que no pudimos cotejar se da como RESUMEN en español (l: "es"),
   incluidas dos frases muy famosas de Hegel (la razón y la realidad, la
   lechuza de Minerva), cuyo texto alemán no logramos abrir en una fuente fiable.
   Las traducciones son versiones didácticas propias.
   ========================================================================== */

const SECCIONES = {
  romanticos: { nombre: "El sueño romántico", color: "#f0a6a0", lema: "Belleza, juego y nostalgia de lo infinito" },
  yo:         { nombre: "El Yo que se pone a sí mismo", color: "#e3735e", lema: "La libertad como punto de partida" },
  naturaleza: { nombre: "Naturaleza y espíritu", color: "#8fc1a9", lema: "Todo está conectado" },
  hegel:      { nombre: "Hegel: la odisea del espíritu", color: "#e8c170", lema: "Lo verdadero es el todo" }
};

const PARADAS = [
  /* ============================ EL SUEÑO ROMÁNTICO ============================ */
  {
    id: "schiller", seccion: "romanticos", quien: "Friedrich Schiller", nombre: "Schiller: solo es humano quien juega", orig: "Über die ästhetische Erziehung des Menschen", l: "de", emoji: "🎭",
    fechas: "1759 – 1805", lema: "El juego nos hace libres",
    bio: [
      "Friedrich Schiller fue poeta, dramaturgo, historiador y profesor en Jena. De joven escapó de una academia militar donde el duque de Wurtemberg le prohibía escribir, porque su primera obra, Los bandidos (1781), había causado escándalo. Más tarde se hizo amigo íntimo de Goethe en Weimar.",
      "Leyó a Kant con pasión, pero sintió que su moral del deber dejaba al ser humano partido en dos: la razón por un lado y los sentimientos por otro. En las Cartas sobre la educación estética del hombre (1795) propone que el arte y la belleza pueden reconciliarlos.",
      "Su gran idea: además del impulso sensible (que quiere vivir y sentir) y del impulso formal (que busca orden y ley), tenemos un impulso de juego, que une ambos en libertad. Por eso escribió que el ser humano solo es plenamente humano cuando juega. Tras el Terror en Francia, pensaba que antes de una revolución política hacía falta una educación del corazón."
    ],
    ideas: [
      "Educación estética: el arte forma personas libres y completas, que sienten y piensan a la vez.",
      "Impulso de juego: la unión libre de sensibilidad y razón.",
      "Belleza y libertad: lo bello es «libertad en la apariencia».",
      "Su Oda a la alegría (1785) inspiró el final de la Novena sinfonía de Beethoven, hoy himno de la Unión Europea."
    ],
    frases: [
      { o: "der Mensch spielt nur, wo er in voller Bedeutung des Worts Mensch ist, und er ist nur da ganz Mensch, wo er spielt", l: "de", es: "…el ser humano solo juega cuando es humano en el pleno sentido de la palabra, y solo es plenamente humano cuando juega.", ref: "Schiller, Cartas sobre la educación estética del hombre, carta 15 (1795)", nota: "Cotejado con un PDF de la carta 15 (literatursehen.com). El «juego» de Schiller no es solo diversión: es actividad libre, creativa, sin coacción.", autor: "Schiller" },
      { o: "Ästhetische Erziehung, 2. Brief", l: "es", es: "Es la belleza el camino por el que se llega a la libertad.", ref: "Schiller, Cartas sobre la educación estética del hombre, carta 2 (resumen)", nota: "Paráfrasis fiel de una idea central de la carta 2. No la cotejamos aquí con el texto alemán." }
    ],
    videos: [],
    curiosidad: "Este juego que tienes en la mano tiene algo de Schiller: la gamificación parte de la idea de que se aprende mejor jugando. Pero Schiller iba más lejos: para él jugar no es un truco para aprender, sino la forma más alta de libertad humana.",
    reflexion: "¿Cuándo te sientes más tú mismo: cuando trabajas por obligación, cuando haces lo que te piden o cuando juegas, creas o haces música? ¿Por qué crees que Schiller dice que solo somos plenamente humanos cuando jugamos?",
    quiz: [
      { p: "¿Cuándo es el ser humano plenamente humano, según Schiller?", o: ["Cuando juega", "Cuando trabaja", "Cuando duerme", "Cuando obedece"], r: 0, e: "Carta 15." },
      { p: "¿Qué une el impulso de juego?", o: ["El impulso sensible y el impulso formal", "El hambre y la sed", "El rey y el pueblo", "Nada"], r: 0, e: "Sensibilidad y razón en libertad." },
      { p: "¿A qué filósofo leyó Schiller con pasión y quiso completar?", o: ["Kant", "Platón", "Descartes", "Marx"], r: 0, e: "Su moral del deber le parecía demasiado dura." },
      { p: "¿Qué obra suya inspiró a Beethoven?", o: ["La Oda a la alegría", "Los bandidos", "Guillermo Tell", "Fausto"], r: 0, e: "Hoy es el himno de la Unión Europea." },
      { p: "¿Qué pensaba Schiller después del Terror en Francia?", o: ["Que antes de la revolución política hacía falta una educación estética", "Que la guerra era buena", "Que el arte no sirve", "Nada"], r: 0, e: "Educar el corazón." }
    ]
  },
  {
    id: "jena", seccion: "romanticos", quien: "Novalis y el círculo de Jena", nombre: "Jena: Novalis, los Schlegel y Caroline", orig: "Blütenstaub", l: "de", emoji: "🌸",
    fechas: "1796 – 1801", lema: "Buscamos lo incondicionado",
    bio: [
      "A finales del siglo XVIII, la pequeña ciudad universitaria de Jena se convirtió en un hervidero de ideas. Allí enseñaban Fichte y luego Schelling y Hegel, y allí se reunía un grupo de jóvenes escritores: los hermanos August Wilhelm y Friedrich Schlegel, el poeta Novalis, el teólogo Schleiermacher… y dos mujeres brillantes, Caroline Michaelis y Dorothea Veit.",
      "Caroline (1763-1809) fue el alma del grupo: escritora, crítica y colaboradora de las traducciones de Shakespeare de su esposo A. W. Schlegel. En 1793 estuvo presa por su relación con la República de Maguncia, de inspiración revolucionaria. Más tarde se casó con Schelling. El grupo publicó la revista Athenaeum (1798-1800), manifiesto del primer romanticismo.",
      "Novalis (Friedrich von Hardenberg, 1772-1801) estudió filosofía con Fichte y trabajó como inspector de minas. Escribió aforismos, los Himnos a la noche y una novela inacabada cuyo símbolo, la flor azul, representa el anhelo de lo infinito. Murió de tuberculosis a los 28 años."
    ],
    ideas: [
      "Romanticismo: valorar el sentimiento, la imaginación, la naturaleza, lo infinito y lo misterioso, frente a una razón fría.",
      "Fragmento: los románticos pensaban en aforismos, porque la verdad completa nunca se alcanza del todo.",
      "Ironía romántica: el artista crea y a la vez se distancia de lo que crea, consciente de sus límites.",
      "Sinfilosofía: la idea de Friedrich Schlegel de pensar en comunidad, entre amigos, uniendo filosofía y poesía."
    ],
    frases: [
      { o: "Wir suchen überall das Unbedingte, und finden immer nur Dinge.", l: "de", es: "Buscamos por todas partes lo incondicionado, y siempre encontramos solo cosas.", ref: "Novalis, Granos de polen, aforismo 1 (1798)", nota: "Cotejado con Projekt Gutenberg-DE. Juego de palabras: «Unbedingte» (lo incondicionado) contiene «Dinge» (cosas).", autor: "Novalis" },
      { o: "Nach Innen geht der geheimnisvolle Weg.", l: "de", es: "Hacia dentro va el camino misterioso.", ref: "Novalis, Granos de polen, aforismo 16 (1798)", nota: "Cotejado con la misma fuente.", autor: "Novalis" }
    ],
    videos: [],
    curiosidad: "Novalis se enamoró de Sophie von Kühn cuando ella tenía 12 años; él tenía 22. Se comprometieron, pero ella murió de tuberculosis a los 15. Su dolor inspiró los Himnos a la noche. Visto hoy, un compromiso así sería inaceptable: los textos del pasado también se leen con ojos críticos.",
    reflexion: "Novalis dice que buscamos lo absoluto y solo encontramos cosas. ¿Te pasa? ¿Qué buscas tú de verdad cuando compras algo, sigues a alguien o persigues una meta?",
    quiz: [
      { p: "¿Qué ciudad fue el centro del primer romanticismo alemán?", o: ["Jena", "París", "Londres", "Roma"], r: 0, e: "Una pequeña ciudad universitaria." },
      { p: "¿Qué busca el ser humano según el aforismo 1 de Novalis?", o: ["Lo incondicionado", "Dinero", "Fama", "Comida"], r: 0, e: "Y solo encuentra cosas." },
      { p: "¿Qué simboliza la flor azul?", o: ["El anhelo de lo infinito", "La primavera", "La tristeza", "Prusia"], r: 0, e: "De su novela Enrique de Ofterdingen." },
      { p: "¿Quién fue el alma del círculo de Jena?", o: ["Caroline Michaelis (Schlegel, luego Schelling)", "Napoleón", "Kant", "Beethoven"], r: 0, e: "Escritora y crítica." },
      { p: "¿Cómo se llamaba la revista de los románticos de Jena?", o: ["Athenaeum", "Le Monde", "Spiegel", "The Times"], r: 0, e: "1798-1800." }
    ]
  },
  {
    id: "holderlin", seccion: "romanticos", quien: "Friedrich Hölderlin", nombre: "Hölderlin: el poeta de la torre", orig: "Hyperion", l: "es", emoji: "🗼",
    fechas: "1770 – 1843", lema: "Donde hay peligro crece también lo que salva",
    bio: [
      "Friedrich Hölderlin nació en Lauffen, a orillas del río Neckar. En el seminario protestante de Tubinga (el «Stift») compartió habitación con dos compañeros que cambiarían la filosofía: Hegel y Schelling. Los tres soñaban con la Grecia antigua y celebraban la Revolución francesa.",
      "Hölderlin escribió poemas y una novela, Hiperión (1797-1799), sobre un griego que lucha por la libertad de su pueblo. Trabajó como preceptor en Fráncfort, donde se enamoró de Susette Gontard, la madre de su alumno, a quien llamó Diotima, como la sabia del Banquete de Platón.",
      "Hacia 1806 sufrió una grave crisis mental. Pasó los últimos 36 años de su vida en Tubinga, en una torre junto al Neckar, en la casa del carpintero Ernst Zimmer, que lo cuidó con su familia. Siguió escribiendo poemas breves y extraños, que firmaba con nombres inventados. Su obra fue redescubierta en el siglo XX."
    ],
    ideas: [
      "Nostalgia de Grecia: los griegos como modelo de unidad entre ser humano, naturaleza y lo divino.",
      "El poeta como mediador entre los dioses y los seres humanos.",
      "La amistad del Stift: Hölderlin influyó en las primeras ideas de Hegel y Schelling sobre la unidad y la separación.",
      "El cuidado: la familia Zimmer acogió a Hölderlin durante décadas, un ejemplo temprano de cuidado comunitario de la salud mental."
    ],
    frases: [
      { o: "Patmos", l: "es", es: "Cerca está y difícil de captar el dios. Pero donde hay peligro, crece también lo que salva.", ref: "Hölderlin, himno «Patmos», primeros versos (1803) (resumen)", nota: "Traducción de los primeros versos, cotejada solo con una versión inglesa; no cotejamos aquí el texto alemán. El filósofo Heidegger los citó muchas veces." },
      { o: "Hyperion", l: "es", es: "Ser uno con todo lo que vive: ese es el cielo del ser humano.", ref: "Hölderlin, Hiperión, libro I (resumen)", nota: "Paráfrasis fiel de un pasaje célebre. No la cotejamos aquí con el texto alemán." }
    ],
    videos: [],
    curiosidad: "Se cuenta que los tres compañeros de Tubinga, Hölderlin, Hegel y Schelling, plantaron un «árbol de la libertad» para celebrar la Revolución francesa. Es una leyenda muy repetida que no está documentada. Lo que sí es seguro es que juntos leían a Rousseau, a Platón y a Kant.",
    reflexion: "Hölderlin dice que donde hay peligro crece también lo que salva. ¿Recuerdas una situación difícil (personal o del país) en la que surgió algo bueno? ¿Siempre ocurre así?",
    quiz: [
      { p: "¿Con quiénes compartió habitación Hölderlin en Tubinga?", o: ["Hegel y Schelling", "Kant y Hume", "Marx y Engels", "Goethe y Schiller"], r: 0, e: "En el seminario protestante (Stift)." },
      { p: "¿Cómo se llama su novela?", o: ["Hiperión", "Fausto", "Werther", "Emilio"], r: 0, e: "Sobre un griego que lucha por la libertad." },
      { p: "¿A quién llamó Diotima?", o: ["A Susette Gontard", "A su madre", "A Caroline", "A una diosa"], r: 0, e: "Como la sabia del Banquete de Platón." },
      { p: "¿Dónde pasó sus últimos 36 años?", o: ["En una torre junto al Neckar, en Tubinga", "En París", "En Grecia", "En una cárcel"], r: 0, e: "Cuidado por la familia del carpintero Zimmer." },
      { p: "¿Está documentado el «árbol de la libertad» de Tubinga?", o: ["No: es una leyenda muy repetida", "Sí, con fotos", "Sí, en un acta oficial", "Nunca se contó"], r: 0, e: "Verificar también las anécdotas." }
    ]
  },

  /* ============================ EL YO QUE SE PONE A SÍ MISMO ============================ */
  {
    id: "fichte", seccion: "yo", quien: "Johann Gottlieb Fichte", nombre: "Fichte: el Yo y el No-Yo", orig: "Wissenschaftslehre", l: "de", emoji: "🔥",
    fechas: "1762 – 1814", lema: "Qué filosofía eliges depende de qué persona eres",
    bio: [
      "Johann Gottlieb Fichte nació en Rammenau (Sajonia), en una familia pobre de tejedores. Se cuenta que un noble, impresionado porque el niño repitió de memoria un sermón entero, le pagó los estudios. En 1792 publicó un libro sobre la revelación sin su nombre, y el público creyó que era de Kant. Cuando Kant aclaró quién era el autor, Fichte se hizo famoso de golpe.",
      "En Jena (1794) desarrolló su Doctrina de la ciencia. Su punto de partida es la actividad libre del Yo: el Yo se pone a sí mismo, y al hacerlo se encuentra con un límite, el No-Yo (el mundo, los obstáculos). La realidad es el escenario donde la libertad se pone a prueba y se realiza.",
      "Sus clases atraían multitudes. En 1799 tuvo que dejar Jena acusado de ateísmo, por un artículo en el que identificaba a Dios con el orden moral del mundo. En Berlín fue el primer rector elegido de la nueva universidad. Murió en 1814 de tifus, contagiado por su esposa, Johanna, que cuidaba a soldados heridos."
    ],
    ideas: [
      "Idealismo: el punto de partida de la filosofía es la actividad del sujeto, no las cosas.",
      "El Yo y el No-Yo: la conciencia se descubre al chocar con lo que le resiste.",
      "Primado de la práctica: el mundo existe, sobre todo, como campo de acción moral.",
      "Reconocimiento: Fichte fue de los primeros en decir que solo nos hacemos libres cuando otros nos reconocen como libres."
    ],
    frases: [
      { o: "Was für eine Philosophie man wähle, hängt sonach davon ab, was man für ein Mensch ist", l: "de", es: "Qué filosofía se elija depende, pues, de qué clase de persona se es.", ref: "Fichte, Primera introducción a la Doctrina de la ciencia (1797)", nota: "Cotejado con un PDF de muestra de la editorial Meiner. Sigue: «…porque un sistema filosófico no es un mueble muerto que se pueda tomar o dejar a voluntad».", autor: "Fichte" },
      { o: "Grundlage der gesamten Wissenschaftslehre, § 1", l: "es", es: "El Yo se pone originariamente a sí mismo, absolutamente, su propio ser.", ref: "Fichte, Fundamento de toda la Doctrina de la ciencia, § 1 (1794) (resumen)", nota: "Traducción de la fórmula central. No la cotejamos aquí con el texto alemán." }
    ],
    videos: [],
    curiosidad: "Fichte quería empezar la filosofía con un acto: pedía a sus estudiantes «pensar la pared»… y después «pensar en quien piensa la pared». Ese giro de mirar hacia el propio pensar era, para él, el comienzo de toda filosofía.",
    reflexion: "Fichte dice que la filosofía que eliges depende de la persona que eres. ¿Crees que nuestras ideas dependen de nuestro carácter? ¿O podemos llegar a ideas que nos cambien?",
    quiz: [
      { p: "¿Por qué se hizo famoso Fichte de golpe en 1792?", o: ["Porque creyeron que su libro anónimo era de Kant", "Porque ganó un premio", "Porque fue rey", "Porque escribió una novela"], r: 0, e: "Kant aclaró el error." },
      { p: "¿Cuál es el punto de partida de su filosofía?", o: ["La actividad libre del Yo", "Las cosas", "Dios", "La historia"], r: 0, e: "El Yo se pone a sí mismo." },
      { p: "¿Qué es el No-Yo?", o: ["Lo que le pone límite al Yo: el mundo, el obstáculo", "Otra persona", "Un error", "La nada absoluta"], r: 0, e: "Donde la libertad se pone a prueba." },
      { p: "¿Por qué tuvo que dejar Jena en 1799?", o: ["Lo acusaron de ateísmo", "Por deudas", "Por la guerra", "Por enfermedad"], r: 0, e: "La «disputa del ateísmo»." },
      { p: "Según Fichte, ¿de qué depende la filosofía que elegimos?", o: ["De qué clase de persona somos", "Del clima", "Del dinero", "Del azar"], r: 0, e: "Primera introducción (1797)." }
    ]
  },
  {
    id: "nacion", seccion: "yo", quien: "Johann Gottlieb Fichte", nombre: "Discursos a la nación: ¿educar o excluir?", orig: "Reden an die deutsche Nation", l: "es", emoji: "📣",
    fechas: "1807 – 1808", lema: "La educación como proyecto nacional",
    bio: [
      "En 1806 Napoleón derrotó a Prusia y ocupó Berlín. Durante el invierno de 1807-1808, con soldados franceses en la ciudad, Fichte dio catorce Discursos a la nación alemana. En aquella época no existía un Estado alemán unido: había decenas de reinos y principados que compartían una lengua.",
      "Fichte propuso una nueva educación nacional para todos los niños, sin distinción de clase, que formara personas libres, activas y moralmente fuertes. Influido por el pedagogo suizo Pestalozzi, defendía aprender haciendo y desarrollar la propia actividad del niño.",
      "Pero también afirmó que el pueblo alemán, por su lengua «originaria», tenía una misión especial frente a otros pueblos. Esa idea de superioridad nacional fue usada mucho después por el nacionalismo agresivo, incluido el nazismo, que manipuló a Fichte para sus fines. Leerlo hoy exige distinguir su defensa de la educación de su nacionalismo excluyente."
    ],
    ideas: [
      "Educación pública universal: para todos los niños, sin distinción de clase.",
      "Pedagogía activa: formar la voluntad y la acción propia del estudiante (Pestalozzi).",
      "Nación cultural: pueblo unido por la lengua y la cultura, antes de tener un Estado.",
      "Peligro: el nacionalismo que se cree superior a otros pueblos lleva a la exclusión y la violencia."
    ],
    frases: [
      { o: "Reden an die deutsche Nation, 1. Rede", l: "es", es: "Propongo, como único medio de salvación, una educación completamente nueva, que no sea ya de unos pocos, sino de toda la nación.", ref: "Fichte, Discursos a la nación alemana, discurso 1 (1808) (resumen)", nota: "Paráfrasis fiel de su propuesta. No la cotejamos aquí con el texto alemán." },
      { o: "Reden an die deutsche Nation, 4. Rede", l: "es", es: "El alemán habla una lengua viva y originaria; los demás pueblos de origen germánico adoptaron lenguas ajenas.", ref: "Fichte, Discursos a la nación alemana, discurso 4 (resumen)", nota: "Resumen de una tesis discutible, que hoy la lingüística rechaza. La incluimos para pensarla críticamente." }
    ],
    videos: [],
    curiosidad: "Fichte dio sus discursos con espías franceses en el público, y un librero que difundía escritos patrióticos, Johann Philipp Palm, había sido fusilado por orden de Napoleón en 1806. Hablar de nación en Berlín ocupado era arriesgado.",
    reflexion: "¿Qué diferencia hay entre amar tu país y creer que es superior a los demás? Piensa en el fútbol, en la música o en la política: ¿dónde ves orgullo sano y dónde ves desprecio por otros pueblos?",
    quiz: [
      { p: "¿Quién ocupaba Berlín cuando Fichte dio sus discursos?", o: ["El ejército de Napoleón", "Los rusos", "Los ingleses", "Nadie"], r: 0, e: "Invierno de 1807-1808." },
      { p: "¿Qué propuso Fichte para salvar a la nación?", o: ["Una educación nueva para todos los niños, sin distinción de clase", "Una guerra", "Un rey nuevo", "Nada"], r: 0, e: "Discurso 1." },
      { p: "¿Qué pedagogo influyó en Fichte?", o: ["Pestalozzi", "Montessori", "Freire", "Piaget"], r: 0, e: "Aprender haciendo." },
      { p: "¿Existía un Estado alemán unido en 1808?", o: ["No: había decenas de reinos y principados", "Sí, desde siempre", "Sí, una república", "Sí, el Imperio de 1871"], r: 0, e: "Alemania se unificó en 1871." },
      { p: "¿Qué idea de Fichte fue manipulada por el nacionalismo agresivo?", o: ["La misión especial y superior del pueblo alemán", "La educación para todos", "El Yo y el No-Yo", "El reconocimiento"], r: 0, e: "Leer críticamente." }
    ]
  },

  /* ============================ NATURALEZA Y ESPÍRITU ============================ */
  {
    id: "schelling", seccion: "naturaleza", quien: "Friedrich W. J. Schelling", nombre: "Schelling: la naturaleza es espíritu visible", orig: "Naturphilosophie", l: "es", emoji: "🌋",
    fechas: "1775 – 1854", lema: "La naturaleza también piensa",
    bio: [
      "Friedrich Wilhelm Joseph Schelling fue un genio precoz: entró al Stift de Tubinga a los 15 años y fue profesor en Jena a los 23, recomendado por Goethe. Criticó a Fichte: si todo parte del Yo, la naturaleza queda reducida a un simple obstáculo. Para Schelling, la naturaleza está viva y tiene su propia historia.",
      "En su filosofía de la naturaleza, materia y espíritu no son dos mundos separados, sino dos caras de lo mismo, lo Absoluto. La naturaleza es una especie de espíritu dormido que despierta poco a poco: de la luz y el magnetismo a la vida, y de la vida a la conciencia humana. En nosotros, la naturaleza abre los ojos y se ve a sí misma.",
      "En el Sistema del idealismo trascendental (1800) afirmó que el arte es el «órgano» de la filosofía: en la obra de arte, lo consciente y lo inconsciente, la libertad y la naturaleza, se unen. En 1841, ya anciano, dio clases en Berlín a las que asistieron Kierkegaard, Engels y Bakunin. ¡Todos salieron decepcionados!"
    ],
    ideas: [
      "Naturaleza viva: un proceso de desarrollo, no una máquina muerta.",
      "Identidad de naturaleza y espíritu: dos manifestaciones de lo Absoluto.",
      "El arte como órgano de la filosofía: lo que el concepto no alcanza, el arte lo muestra.",
      "Ecología filosófica: muchos pensadores ambientales de hoy releen a Schelling para superar la idea de la naturaleza como simple recurso."
    ],
    frases: [
      { o: "Ideen zu einer Philosophie der Natur, Einleitung", l: "es", es: "La naturaleza debe ser el espíritu visible, y el espíritu, la naturaleza invisible.", ref: "Schelling, Ideas para una filosofía de la naturaleza, Introducción (1797) (resumen)", nota: "Traducción de una frase muy citada. No la cotejamos aquí con el texto alemán." },
      { o: "System des transzendentalen Idealismus", l: "es", es: "El arte es el único órgano verdadero y eterno, y a la vez el documento de la filosofía.", ref: "Schelling, Sistema del idealismo trascendental, parte VI (1800) (resumen)", nota: "Paráfrasis fiel. No la cotejamos aquí con el texto alemán." }
    ],
    videos: [],
    curiosidad: "Hegel y Schelling fueron compañeros de cuarto y amigos, y en Jena publicaron juntos una revista. Pero en el Prólogo de la Fenomenología (1807) Hegel se burló de un Absoluto en el que todo se confunde, «como la noche en la que todas las vacas son negras». Schelling se sintió aludido y la amistad se enfrió para siempre.",
    reflexion: "¿Es la naturaleza solo un recurso para usar (madera, agua, petróleo) o tiene valor propio? Piensa en un páramo o un río de tu región. ¿Qué diría Schelling?",
    quiz: [
      { p: "¿A qué edad fue Schelling profesor en Jena?", o: ["A los 23 años", "A los 50", "A los 15", "Nunca"], r: 0, e: "Recomendado por Goethe." },
      { p: "¿Qué criticó Schelling de Fichte?", o: ["Que reducía la naturaleza a un obstáculo del Yo", "Que era muy optimista", "Que no hablaba del Yo", "Nada"], r: 0, e: "La naturaleza tiene vida propia." },
      { p: "¿Qué es la naturaleza para Schelling?", o: ["Espíritu visible, un proceso vivo", "Una máquina muerta", "Una ilusión", "Solo materia"], r: 0, e: "Naturaleza y espíritu son lo mismo." },
      { p: "¿Qué papel da Schelling al arte en 1800?", o: ["Órgano de la filosofía", "Simple adorno", "Algo peligroso", "Ninguno"], r: 0, e: "Sistema del idealismo trascendental." },
      { p: "¿Quiénes asistieron a sus clases de Berlín en 1841?", o: ["Kierkegaard, Engels y Bakunin", "Kant y Hume", "Platón y Aristóteles", "Nadie"], r: 0, e: "Y salieron decepcionados." }
    ]
  },
  {
    id: "humboldt", seccion: "naturaleza", quien: "Alexander von Humboldt", nombre: "Humboldt: el cosmos llega a los Andes", orig: "Kosmos", l: "es", emoji: "🏔️",
    fechas: "1769 – 1859", lema: "Todo está conectado",
    bio: [
      "Alexander von Humboldt fue naturalista, explorador y amigo de Goethe y Schiller en Jena. Compartía con los románticos la idea de que la naturaleza es un todo vivo, en el que cada parte está conectada con las demás. Pero quería comprobarlo midiendo: llevaba decenas de instrumentos en sus viajes.",
      "Entre 1799 y 1804 recorrió América con el botánico francés Aimé Bonpland. En 1801 estuvo en el Nuevo Reino de Granada: navegó el río Magdalena, llegó a Santafé, donde visitó a José Celestino Mutis y conoció a Francisco José de Caldas, y siguió por los Andes hacia Quito. En 1802 subió el Chimborazo hasta casi 5.900 metros, un récord de altura para la época.",
      "Su famoso «cuadro de la naturaleza» del Chimborazo (1807) mostraba cómo cambian las plantas según la altura, como pisos térmicos. Su obra final, Cosmos, intentó describir el universo entero como un todo armónico. Hoy se le considera precursor de la ecología: advirtió ya en Venezuela que la tala de bosques alteraba el clima y los lagos."
    ],
    ideas: [
      "Naturaleza como red: clima, plantas, animales y seres humanos están interconectados.",
      "Ciencia y belleza: medir con precisión y, a la vez, sentir el asombro ante el paisaje.",
      "Precursor de la ecología: alertó sobre los efectos de la deforestación.",
      "Crítica social: Humboldt condenó la esclavitud que vio en Cuba y América."
    ],
    frases: [
      { o: "Kosmos, Band I", l: "es", es: "La naturaleza es, para la reflexión, la unidad en la diversidad de los fenómenos; un todo animado por el soplo de la vida.", ref: "Humboldt, Cosmos, tomo I (1845) (resumen)", nota: "Paráfrasis fiel de su idea de naturaleza. No la cotejamos aquí con el texto alemán." },
      { o: "Ansichten der Natur", l: "es", es: "Cuando los bosques se destruyen, como hacen en todas partes los colonos europeos con imprudente apresuramiento, las fuentes se secan o disminuyen.", ref: "Humboldt, sobre el lago de Valencia (Venezuela), en sus escritos de viaje (resumen)", nota: "Paráfrasis de su advertencia ecológica. No la cotejamos aquí con el texto original." }
    ],
    videos: [],
    curiosidad: "Simón Bolívar conoció a Humboldt en París en 1804, y más tarde lo llamó «el descubridor del Nuevo Mundo», por haberlo dado a conocer a la ciencia europea. Hay más lugares, plantas y animales con el nombre de Humboldt que con el de casi cualquier otra persona, incluida una corriente marina en el Pacífico.",
    reflexion: "Humboldt vio que todo en la naturaleza está conectado. Elige algo de tu región (un río, un páramo, un bosque) y dibuja con palabras su red de conexiones: ¿qué depende de qué?",
    quiz: [
      { p: "¿En qué año estuvo Humboldt en Santafé?", o: ["1801", "1810", "1783", "1850"], r: 0, e: "Visitó a Mutis." },
      { p: "¿Qué volcán andino escaló hasta casi 5.900 metros?", o: ["El Chimborazo", "El Nevado del Ruiz", "El Everest", "El Galeras"], r: 0, e: "Récord de altura en 1802." },
      { p: "¿Qué mostraba su «cuadro de la naturaleza»?", o: ["Cómo cambian las plantas según la altura", "Un mapa de Europa", "Un retrato de Bolívar", "Las estrellas"], r: 0, e: "Pisos térmicos." },
      { p: "¿Por qué se le considera precursor de la ecología?", o: ["Por ver la naturaleza como red y alertar sobre la deforestación", "Por inventar el reciclaje", "Por plantar árboles", "No se le considera"], r: 0, e: "Lago de Valencia, Venezuela." },
      { p: "¿Cómo llamó Bolívar a Humboldt?", o: ["El descubridor del Nuevo Mundo", "El Libertador", "El Sabio", "El Precursor"], r: 0, e: "Por darlo a conocer a la ciencia." }
    ]
  },
  {
    id: "stael", seccion: "naturaleza", quien: "Germaine de Staël", nombre: "Madame de Staël presenta Alemania al mundo", orig: "De l'Allemagne", l: "es", emoji: "📖",
    fechas: "1766 – 1817", lema: "Las ideas cruzan fronteras",
    bio: [
      "Germaine Necker, madame de Staël, era hija del ministro de finanzas de Luis XVI y creció en el salón literario de su madre, en París. Fue novelista, ensayista y una de las grandes voces del liberalismo. Napoleón la consideraba tan peligrosa que la desterró de París.",
      "Desde su castillo de Coppet, junto al lago de Ginebra, reunió a escritores de toda Europa. Viajó por Alemania, conoció a Goethe, Schiller y Fichte, y contrató a August Wilhelm Schlegel como preceptor de sus hijos y compañero de viaje.",
      "En De Alemania explicó a los franceses la filosofía de Kant, Fichte y Schelling y la poesía romántica alemana. En 1810 la policía de Napoleón destruyó la primera edición, considerándola antifrancesa. Se publicó finalmente en Londres en 1813 y difundió por toda Europa la palabra «romántico» y el prestigio de la filosofía alemana."
    ],
    ideas: [
      "Mediación cultural: traducir y explicar ideas de un país a otro.",
      "Libertad de expresión: su libro fue censurado por un emperador.",
      "Romanticismo europeo: popularizó la oposición entre lo clásico y lo romántico.",
      "Mujeres intelectuales: Staël muestra que la historia de la filosofía no la escribieron solo hombres en universidades."
    ],
    frases: [
      { o: "De l'Allemagne", l: "es", es: "La filosofía alemana considera el pensamiento como algo activo, que da forma al mundo y no solo lo refleja.", ref: "Staël, De Alemania (1813) (resumen)", nota: "Resumen de su presentación del idealismo alemán. No lo cotejamos aquí con el texto francés." },
      { o: "Considérations sur la Révolution française", l: "es", es: "La libertad es antigua; el despotismo es lo moderno.", ref: "Staël, Consideraciones sobre la Revolución francesa (1818) (resumen)", nota: "Traducción de una frase muy citada. No la cotejamos aquí con el texto francés." }
    ],
    videos: [],
    curiosidad: "Cuando la policía destruyó su libro, el ministro le escribió que «el aire de Francia no le convenía» y le ordenó salir del país. Ella huyó por Austria, Rusia y Suecia hasta Inglaterra. ¡Un libro de filosofía y poesía provocó una persecución imperial!",
    reflexion: "Staël explicó a los franceses una filosofía extranjera. ¿Qué idea o cultura de otro país te gustaría explicar a tus compañeros? ¿Qué te ha enseñado conocer otra cultura?",
    quiz: [
      { p: "¿Quién desterró a madame de Staël de París?", o: ["Napoleón", "Luis XVI", "Robespierre", "Kant"], r: 0, e: "La consideraba peligrosa." },
      { p: "¿Dónde estaba su castillo y su círculo intelectual?", o: ["En Coppet, junto al lago de Ginebra", "En Berlín", "En Roma", "En Madrid"], r: 0, e: "El «grupo de Coppet»." },
      { p: "¿Qué explicaba De Alemania?", o: ["La filosofía y la poesía romántica alemanas", "La cocina alemana", "Las guerras de Napoleón", "La economía"], r: 0, e: "Kant, Fichte, Schelling, Goethe, Schiller…" },
      { p: "¿Qué pasó con la primera edición en 1810?", o: ["La policía de Napoleón la destruyó", "Fue un éxito en París", "Se perdió en un incendio", "Nada"], r: 0, e: "Se publicó en Londres en 1813." },
      { p: "¿Qué palabra difundió por Europa?", o: ["«Romántico»", "«Ilustrado»", "«Moderno»", "«Positivo»"], r: 0, e: "Clásico frente a romántico." }
    ]
  },

  /* ============================ HEGEL: LA ODISEA DEL ESPÍRITU ============================ */
  {
    id: "dialectica", seccion: "hegel", quien: "G. W. F. Hegel", nombre: "La dialéctica: el capullo y la flor", orig: "Phänomenologie des Geistes", l: "de", emoji: "🌷",
    fechas: "Fenomenología, 1807", lema: "Lo verdadero es el todo",
    bio: [
      "Georg Wilhelm Friedrich Hegel nació en Stuttgart en 1770. Fue preceptor, profesor en Jena, periodista, director de un colegio en Núremberg y, desde 1818, profesor en Berlín, donde se convirtió en el filósofo más influyente de Alemania. Murió en 1831, durante una epidemia de cólera.",
      "Hegel quiso pensar la realidad como un proceso en movimiento. Su ejemplo: el capullo desaparece cuando brota la flor, y podría decirse que la flor «refuta» al capullo; luego el fruto declara que la flor era una falsa existencia de la planta. Pero estas formas no se destruyen sin más: cada una es necesaria y juntas forman la vida del todo.",
      "Esto es la dialéctica: cada posición, desarrollada a fondo, revela sus contradicciones y se transforma en otra más rica que la conserva. Hegel lo llamó «Aufhebung», que en alemán significa a la vez suprimir, conservar y elevar. Ojo: la fórmula «tesis-antítesis-síntesis» no es de Hegel; viene de Fichte y la popularizó un divulgador posterior."
    ],
    ideas: [
      "Dialéctica: la realidad y el pensamiento avanzan a través de contradicciones que se superan.",
      "Aufhebung (superación): suprimir, conservar y elevar a la vez.",
      "Lo verdadero es el todo: una verdad aislada es abstracta; se entiende en su proceso completo.",
      "Sustancia y sujeto: lo Absoluto no es una cosa quieta, sino un sujeto que se desarrolla y se conoce."
    ],
    frases: [
      { o: "Die Knospe verschwindet in dem Hervorbrechen der Blüte", l: "de", es: "El capullo desaparece al brotar la flor…", ref: "Hegel, Fenomenología del espíritu, Prólogo (1807)", nota: "Cotejado con el texto alemán publicado en marxists.org. Sigue: «…y podría decirse que este refuta a aquel».", autor: "Hegel" },
      { o: "Das Wahre ist das Ganze.", l: "de", es: "Lo verdadero es el todo.", ref: "Hegel, Fenomenología del espíritu, Prólogo (1807)", nota: "Cotejado con la misma fuente.", autor: "Hegel" },
      { o: "nicht als Substanz, sondern ebensosehr als Subjekt", l: "de", es: "…[aprehender y expresar lo verdadero] no como sustancia, sino igualmente como sujeto.", ref: "Hegel, Fenomenología del espíritu, Prólogo (1807)", nota: "Cotejado con la misma fuente.", autor: "Hegel" }
    ],
    videos: [],
    curiosidad: "Hegel tenía fama de dar clases muy difíciles, con muchas pausas, tos y búsqueda de palabras. Y sin embargo sus aulas de Berlín estaban llenas. Se atribuye a Hegel la frase «solo uno me ha entendido, y tampoco ese me ha entendido», pero es una anécdota sin fuente segura.",
    reflexion: "Piensa en algo que creías de niño y que hoy ves distinto. ¿Lo «refutaste» del todo o algo de esa idea sigue en lo que piensas ahora? Eso es la Aufhebung.",
    quiz: [
      { p: "¿Qué ejemplo usa Hegel para explicar el desarrollo?", o: ["El capullo, la flor y el fruto", "Un reloj", "Una escalera", "Un río"], r: 0, e: "Prólogo de la Fenomenología." },
      { p: "¿Qué significa «Aufhebung»?", o: ["Suprimir, conservar y elevar a la vez", "Destruir", "Olvidar", "Repetir"], r: 0, e: "Por eso se traduce «superación»." },
      { p: "¿Es «tesis-antítesis-síntesis» una fórmula de Hegel?", o: ["No: viene de Fichte y la popularizó un divulgador", "Sí, la usa siempre", "Es de Platón", "Es de Kant"], r: 0, e: "Un mito muy extendido." },
      { p: "¿Qué dice Hegel de lo verdadero?", o: ["Que es el todo", "Que no existe", "Que es una parte", "Que es subjetivo"], r: 0, e: "«Das Wahre ist das Ganze»." },
      { p: "¿Cómo debe pensarse lo Absoluto según Hegel?", o: ["No solo como sustancia, sino también como sujeto", "Como una piedra", "Como nada", "Como dinero"], r: 0, e: "Un proceso que se conoce a sí mismo." }
    ]
  },
  {
    id: "napoleon", seccion: "hegel", quien: "G. W. F. Hegel", nombre: "Jena, 1806: el alma del mundo a caballo", orig: "Weltseele", l: "es", emoji: "🐎",
    fechas: "13 de octubre de 1806", lema: "La historia pasa por la ventana",
    bio: [
      "En octubre de 1806, Hegel terminaba en Jena la Fenomenología del espíritu, la obra en la que narra el viaje de la conciencia desde la simple certeza sensible hasta el saber absoluto. Mientras tanto, el ejército de Napoleón llegaba a la ciudad para la batalla contra Prusia.",
      "El 13 de octubre, la víspera de la batalla de Jena, Hegel escribió a su amigo Niethammer que había visto al emperador, «esa alma del mundo», salir a caballo a reconocer el terreno: un individuo que, concentrado en un punto, montado en un caballo, se extiende sobre el mundo y lo domina.",
      "Según una tradición, Hegel tuvo que salir con el manuscrito bajo el brazo mientras los soldados saqueaban la ciudad. Para él, Napoleón representaba la expansión de los principios de la Revolución, como el fin de los privilegios feudales y un código de leyes común, aunque llegara con cañones."
    ],
    ideas: [
      "Fenomenología: la historia del aparecer del espíritu, un viaje de la conciencia por etapas.",
      "Individuos histórico-mundiales: personas que, persiguiendo sus pasiones, realizan sin saberlo fines más grandes.",
      "La astucia de la razón: la razón usa las pasiones humanas para avanzar en la historia.",
      "Pensar críticamente: admirar a un conquistador plantea preguntas éticas sobre la violencia y el «progreso»."
    ],
    frases: [
      { o: "Brief an Niethammer, 13. Oktober 1806", l: "es", es: "He visto al emperador, esa alma del mundo, salir a caballo de la ciudad para reconocer el terreno.", ref: "Hegel, carta a F. I. Niethammer, Jena, 13 de octubre de 1806 (resumen)", nota: "Traducción didáctica, cotejada solo con la versión inglesa de marxists.org." },
      { o: "Phänomenologie des Geistes, Vorrede", l: "es", es: "Nuestro tiempo es un tiempo de nacimiento y de tránsito hacia un nuevo periodo.", ref: "Hegel, Fenomenología del espíritu, Prólogo (1807) (resumen)", nota: "Paráfrasis fiel. No la cotejamos aquí con el texto alemán." }
    ],
    videos: [],
    curiosidad: "Después de la batalla, la universidad de Jena quedó casi vacía y Hegel se quedó sin sueldo. Trabajó como director de un periódico en Bamberg y luego de un colegio en Núremberg, donde enseñó filosofía a adolescentes durante ocho años. ¡Hegel también fue profesor de colegio!",
    reflexion: "Hegel vio pasar la historia por su ventana. ¿Qué acontecimiento histórico has vivido tú (una pandemia, unas elecciones, un acuerdo de paz)? ¿Cómo crees que lo verán dentro de cien años?",
    quiz: [
      { p: "¿Qué obra terminaba Hegel en Jena en 1806?", o: ["La Fenomenología del espíritu", "La Crítica de la razón pura", "El Capital", "Fausto"], r: 0, e: "Publicada en 1807." },
      { p: "¿A quién llamó Hegel «alma del mundo»?", o: ["A Napoleón", "A Kant", "A Goethe", "A Dios"], r: 0, e: "Carta a Niethammer." },
      { p: "¿Qué es la «astucia de la razón»?", o: ["Que la razón usa las pasiones humanas para avanzar en la historia", "Un truco de magia", "Mentir con inteligencia", "Un juego"], r: 0, e: "Lecciones sobre filosofía de la historia." },
      { p: "¿Qué hizo Hegel después de la batalla de Jena?", o: ["Dirigió un periódico y luego un colegio", "Se fue a América", "Se hizo soldado", "Dejó de escribir"], r: 0, e: "Bamberg y Núremberg." },
      { p: "¿Qué narra la Fenomenología?", o: ["El viaje de la conciencia hasta el saber absoluto", "La vida de Napoleón", "Una guerra", "Un viaje en barco"], r: 0, e: "Por etapas." }
    ]
  },
  {
    id: "amo", seccion: "hegel", quien: "G. W. F. Hegel", nombre: "El amo y el esclavo", orig: "Herrschaft und Knechtschaft", l: "es", emoji: "⛓️",
    fechas: "Fenomenología, cap. IV", lema: "Nadie es libre solo",
    bio: [
      "Uno de los pasajes más famosos de la Fenomenología narra el encuentro de dos autoconciencias. Cada una quiere ser reconocida por la otra como libre e independiente. Se enfrentan en una lucha a vida o muerte: quien arriesga la vida se convierte en amo; quien prefiere conservarla y someterse, en esclavo (siervo).",
      "Parece que el amo ganó. Pero la historia da un giro: el amo depende del trabajo del esclavo y recibe el reconocimiento de alguien a quien no reconoce como igual, así que ese reconocimiento vale poco. El esclavo, en cambio, al trabajar transforma la naturaleza, y al ver su obra descubre su propia capacidad. ¡El trabajo lo forma y lo libera interiormente!",
      "La conclusión: la libertad verdadera solo es posible en el reconocimiento mutuo entre iguales. Este pasaje influyó enormemente en Marx (el trabajo), en el existencialismo, en el feminismo de Simone de Beauvoir y en las luchas anticoloniales, por ejemplo en el pensador martiniqués Frantz Fanon."
    ],
    ideas: [
      "Autoconciencia: necesitamos a otro para saber quiénes somos.",
      "Reconocimiento: la identidad y la libertad dependen de que otros nos reconozcan.",
      "Trabajo: el esclavo se forma a sí mismo transformando el mundo.",
      "Reconocimiento mutuo: solo entre iguales hay libertad plena. Base de muchas teorías actuales de la justicia y los derechos."
    ],
    frases: [
      { o: "Phänomenologie des Geistes, IV A", l: "es", es: "La autoconciencia alcanza su satisfacción solo en otra autoconciencia.", ref: "Hegel, Fenomenología del espíritu, cap. IV (resumen)", nota: "Traducción didáctica de una tesis central. No la cotejamos aquí con el texto alemán." },
      { o: "Phänomenologie des Geistes, IV A", l: "es", es: "El trabajo es deseo refrenado, desaparición contenida: el trabajo forma.", ref: "Hegel, Fenomenología del espíritu, cap. IV (resumen)", nota: "Paráfrasis fiel. No la cotejamos aquí con el texto alemán." }
    ],
    videos: [],
    curiosidad: "La filósofa Susan Buck-Morss propuso en el año 2000 que Hegel pudo inspirarse en la Revolución haitiana (1791-1804), en la que personas esclavizadas se liberaron y fundaron una república. Hegel leía periódicos que informaban de Haití. La hipótesis es discutida, pero abrió un debate muy fecundo.",
    reflexion: "¿Necesitas que otros te reconozcan para sentirte valioso? Piensa en los «me gusta» de las redes: ¿es un reconocimiento verdadero? ¿Qué sería un reconocimiento entre iguales?",
    quiz: [
      { p: "¿Qué busca cada autoconciencia en la lucha?", o: ["Ser reconocida como libre", "Dinero", "Comida", "Esconderse"], r: 0, e: "Fenomenología, cap. IV." },
      { p: "¿Por qué el reconocimiento que recibe el amo vale poco?", o: ["Porque viene de alguien a quien no reconoce como igual", "Porque el esclavo miente", "Porque es tarde", "Sí vale mucho"], r: 0, e: "Un giro dialéctico." },
      { p: "¿Qué descubre el esclavo al trabajar?", o: ["Su propia capacidad de transformar el mundo", "Que es inferior", "Nada", "Que debe huir"], r: 0, e: "El trabajo forma." },
      { p: "¿Dónde solo es posible la libertad verdadera?", o: ["En el reconocimiento mutuo entre iguales", "En la soledad", "En la riqueza", "En la guerra"], r: 0, e: "Nadie es libre solo." },
      { p: "¿Qué revolución pudo inspirar a Hegel según Susan Buck-Morss?", o: ["La Revolución haitiana", "La rusa", "La industrial", "La de los comuneros"], r: 0, e: "Hipótesis discutida, pero fecunda." }
    ]
  },
  {
    id: "historia", seccion: "hegel", quien: "G. W. F. Hegel", nombre: "La historia como progreso de la libertad", orig: "Philosophie der Geschichte", l: "de", emoji: "🗺️",
    fechas: "Lecciones, 1822 – 1831", lema: "Uno, algunos, todos",
    bio: [
      "En Berlín, Hegel dio varias veces unas lecciones sobre la filosofía de la historia, publicadas después de su muerte por sus alumnos. Su tesis: la historia universal no es un caos, sino el progreso de la conciencia de la libertad.",
      "Hegel lo resume en tres etapas: en los antiguos imperios orientales, según él, solo se sabía que uno es libre (el déspota); entre griegos y romanos, que algunos son libres (los ciudadanos, no los esclavos); y en el mundo cristiano y moderno, que todos los seres humanos son libres en cuanto tales. La historia es el camino para que esa libertad se haga real.",
      "Pero aquí Hegel muestra sus prejuicios eurocéntricos y racistas: afirmó que África no forma parte de la historia y despreció a los pueblos indígenas de América. Hoy, pensadores latinoamericanos como Enrique Dussel critican este «eurocentrismo» y usan la idea de libertad de Hegel contra sus propias exclusiones."
    ],
    ideas: [
      "Historia universal: un proceso con sentido, el despliegue de la libertad.",
      "Espíritu del pueblo (Volksgeist): cada pueblo expresa una etapa del espíritu en su arte, religión y leyes.",
      "Progreso: de uno libre, a algunos libres, a todos libres.",
      "Crítica: el eurocentrismo de Hegel excluyó a África y América; la filosofía latinoamericana lo cuestiona."
    ],
    frases: [
      { o: "Die Weltgeschichte ist der Fortschritt im Bewußtsein der Freiheit,", l: "de", es: "La historia universal es el progreso en la conciencia de la libertad…", ref: "Hegel, Lecciones sobre la filosofía de la historia, Introducción", nota: "Cotejado con Projekt Gutenberg-DE. Sigue: «…un progreso que tenemos que conocer en su necesidad».", autor: "Hegel" },
      { o: "Die Orientalen wissen es noch nicht, daß der Geist oder der Mensch als solcher an sich frei ist", l: "de", es: "Los orientales aún no saben que el espíritu, o el ser humano como tal, es libre en sí…", ref: "Hegel, Lecciones sobre la filosofía de la historia, Introducción", nota: "Cotejado con la misma fuente. Una generalización eurocéntrica que hoy se critica.", autor: "Hegel" }
    ],
    videos: [],
    curiosidad: "Las lecciones de Hegel sobre la historia no las escribió él como libro: las reconstruyeron sus alumnos y su hijo Karl a partir de apuntes de clase. ¡Un buen recordatorio de que tomar apuntes puede hacer historia!",
    reflexion: "¿Crees que la historia avanza hacia más libertad? Busca un ejemplo a favor (abolición de la esclavitud, voto femenino) y uno en contra. ¿Quién quedó fuera del «progreso» en la historia de Colombia?",
    quiz: [
      { p: "¿Qué es la historia universal para Hegel?", o: ["El progreso en la conciencia de la libertad", "Una sucesión de casualidades", "La historia de los reyes", "Nada"], r: 0, e: "Introducción a las Lecciones." },
      { p: "¿Cuáles son las tres etapas de la libertad?", o: ["Uno libre, algunos libres, todos libres", "Nadie, pocos, muchos", "Rey, nobles, pueblo", "Pasado, presente, futuro"], r: 0, e: "Según Hegel." },
      { p: "¿Qué prejuicio muestra Hegel sobre África y América?", o: ["Eurocentrismo y racismo: los excluye de la historia", "Ninguno", "Los consideraba el centro", "No habló de ellos"], r: 0, e: "Hoy se critica con fuerza." },
      { p: "¿Qué filósofo latinoamericano critica el eurocentrismo?", o: ["Enrique Dussel", "Hegel", "Napoleón", "Fichte"], r: 0, e: "Filosofía de la liberación." },
      { p: "¿Quién publicó las Lecciones sobre la historia?", o: ["Sus alumnos y su hijo, a partir de apuntes", "Hegel en vida", "Napoleón", "Nadie"], r: 0, e: "Tras su muerte en 1831." }
    ]
  },
  {
    id: "estado", seccion: "hegel", quien: "G. W. F. Hegel", nombre: "Familia, sociedad civil y Estado", orig: "Grundlinien der Philosophie des Rechts", l: "es", emoji: "🏛️",
    fechas: "Filosofía del derecho, 1820", lema: "La libertad necesita instituciones",
    bio: [
      "En 1820 Hegel publicó sus Principios de la filosofía del derecho. Para él, la libertad no es hacer lo que uno quiere de forma aislada: se realiza en instituciones. Llama «eticidad» (Sittlichkeit) a la vida ética concreta de una comunidad, con sus costumbres, leyes e instituciones.",
      "La eticidad tiene tres momentos. La familia, unida por el amor. La sociedad civil, el mundo del mercado, el trabajo y los intereses privados, donde cada uno busca lo suyo y que, advierte Hegel, produce riqueza y también pobreza masiva. Y el Estado, que debería integrar a todos en una comunidad racional y libre.",
      "En el prólogo aparece su frase más polémica: lo racional es real y lo real es racional. Unos la leyeron como una justificación de todo lo que existe; otros, como una exigencia de que la realidad se haga racional. Esa disputa dividió a sus discípulos en «hegelianos de derecha» y «de izquierda». Entre estos últimos estaba un joven llamado Karl Marx."
    ],
    ideas: [
      "Eticidad: la libertad vivida en costumbres e instituciones, no solo en la conciencia individual.",
      "Sociedad civil: el espacio del mercado y del trabajo; Hegel vio que genera desigualdad y pobreza.",
      "Estado: para Hegel, la realización de la libertad colectiva (hoy se discute su visión, a veces demasiado elevada del Estado).",
      "Derecha e izquierda hegelianas: la herencia de Hegel se partió en dos, y de la izquierda surgió Marx."
    ],
    frases: [
      { o: "Grundlinien der Philosophie des Rechts, Vorrede", l: "es", es: "Lo que es racional es real, y lo que es real es racional.", ref: "Hegel, Principios de la filosofía del derecho, Prólogo (1820) (resumen)", nota: "Traducción de la frase más discutida de Hegel. No logramos abrir el texto alemán en una fuente fiable; se da como resumen. «Real» traduce «wirklich»: lo efectivamente real, lo que actúa, no cualquier cosa que exista." },
      { o: "Grundlinien der Philosophie des Rechts, § 245", l: "es", es: "A pesar de su exceso de riqueza, la sociedad civil no es lo bastante rica para impedir el exceso de pobreza y la formación de una plebe.", ref: "Hegel, Principios de la filosofía del derecho, § 245 (resumen)", nota: "Paráfrasis fiel. No la cotejamos aquí con el texto alemán." }
    ],
    videos: [],
    curiosidad: "Hegel distinguía entre lo que simplemente existe y lo «wirklich», lo efectivamente real. Un mal gobierno existe, pero no es plenamente «real» en ese sentido, porque no cumple su concepto. ¡Por eso la frase famosa es mucho menos conservadora de lo que parece!",
    reflexion: "Hegel vio que la sociedad de mercado produce riqueza y también pobreza. ¿Ves eso en tu ciudad? ¿Qué instituciones (familia, colegio, Estado, comunidad) deberían ayudar a que nadie quede excluido?",
    quiz: [
      { p: "¿Qué es la eticidad (Sittlichkeit)?", o: ["La libertad vivida en costumbres e instituciones", "Una regla de cortesía", "Un tipo de música", "La moral individual aislada"], r: 0, e: "Filosofía del derecho." },
      { p: "¿Cuáles son los tres momentos de la eticidad?", o: ["Familia, sociedad civil y Estado", "Rey, nobleza y pueblo", "Escuela, iglesia y mercado", "Pasado, presente y futuro"], r: 0, e: "Del amor a la comunidad política." },
      { p: "¿Qué problema vio Hegel en la sociedad civil?", o: ["Que produce riqueza y también pobreza masiva", "Que no tiene mercado", "Que es muy pequeña", "Ninguno"], r: 0, e: "§ 245." },
      { p: "¿Qué frase dividió a los discípulos de Hegel?", o: ["Lo racional es real y lo real es racional", "Pienso, luego existo", "Sapere aude", "Dios ha muerto"], r: 0, e: "Prólogo de 1820." },
      { p: "¿Qué joven estaba entre los «hegelianos de izquierda»?", o: ["Karl Marx", "Kant", "Fichte", "Napoleón"], r: 0, e: "Lo verás en la próxima app." }
    ]
  },
  {
    id: "lechuza", seccion: "hegel", quien: "G. W. F. Hegel", nombre: "La lechuza de Minerva y el espíritu absoluto", orig: "Die Eule der Minerva", l: "es", emoji: "🦉",
    fechas: "1820 – 1831", lema: "La filosofía llega al atardecer",
    bio: [
      "Para Hegel, el espíritu se conoce a sí mismo en tres formas supremas, el «espíritu absoluto»: el arte, que muestra la verdad en imágenes sensibles; la religión, que la presenta en representaciones y sentimientos; y la filosofía, que la piensa en conceptos.",
      "¿Puede la filosofía decir cómo debe ser el mundo? Hegel es modesto: la filosofía llega siempre tarde, cuando una época ya ha madurado. Lo dice con una imagen: la lechuza de Minerva, la diosa de la sabiduría, solo levanta el vuelo al caer el crepúsculo. Comprendemos una época cuando ya está terminando.",
      "Por eso definió la filosofía como «su tiempo captado en pensamientos». Después de Hegel, muchos pensaron que ya no bastaba con comprender el mundo: había que cambiarlo, y otros sospecharon de la razón misma. Esa será la historia de las próximas apps."
    ],
    ideas: [
      "Espíritu absoluto: arte, religión y filosofía, tres formas de conocer la verdad.",
      "La filosofía como su tiempo en pensamientos: pensar la propia época.",
      "La lechuza de Minerva: la comprensión llega cuando una época ha madurado.",
      "Herencia: casi toda la filosofía posterior (Marx, Kierkegaard, el existencialismo, la escuela de Frankfurt) dialoga con Hegel, a favor o en contra."
    ],
    frases: [
      { o: "Grundlinien der Philosophie des Rechts, Vorrede", l: "es", es: "La lechuza de Minerva solo levanta el vuelo al caer el crepúsculo.", ref: "Hegel, Principios de la filosofía del derecho, Prólogo (1820) (resumen)", nota: "Traducción de la imagen célebre. No logramos abrir el texto alemán en una fuente fiable; se da como resumen." },
      { o: "Grundlinien der Philosophie des Rechts, Vorrede", l: "es", es: "La filosofía es su tiempo captado en pensamientos.", ref: "Hegel, Principios de la filosofía del derecho, Prólogo (1820) (resumen)", nota: "Traducción de una definición célebre. No la cotejamos aquí con el texto alemán." }
    ],
    videos: [],
    curiosidad: "En la Antigüedad, la lechuza era el símbolo de Atenea (Minerva para los romanos) y aparecía en las monedas de Atenas. Hoy la lechuza es el símbolo de muchas facultades de filosofía y bibliotecas… y de una aplicación muy conocida para aprender idiomas.",
    reflexion: "Hegel dice que la filosofía es «su tiempo en pensamientos». Si tuvieras que explicar tu época en una sola idea filosófica, ¿cuál sería? ¿Qué entenderán de nosotros dentro de cien años?",
    quiz: [
      { p: "¿Cuáles son las tres formas del espíritu absoluto?", o: ["Arte, religión y filosofía", "Familia, sociedad y Estado", "Tesis, antítesis y síntesis", "Pasado, presente y futuro"], r: 0, e: "Tres maneras de conocer la verdad." },
      { p: "¿Cuándo levanta el vuelo la lechuza de Minerva?", o: ["Al caer el crepúsculo", "Al amanecer", "A mediodía", "Nunca"], r: 0, e: "La filosofía llega tarde." },
      { p: "¿Qué es la filosofía para Hegel?", o: ["Su tiempo captado en pensamientos", "Un juego de palabras", "Una ciencia exacta", "Una religión"], r: 0, e: "Prólogo de 1820." },
      { p: "¿De qué diosa era símbolo la lechuza?", o: ["Atenea o Minerva, diosa de la sabiduría", "Afrodita", "Hera", "Diana"], r: 0, e: "En las monedas de Atenas." },
      { p: "¿Qué hizo la filosofía después de Hegel?", o: ["Dialogó con él, a favor o en contra", "Lo olvidó por completo", "Desapareció", "Nada"], r: 0, e: "Marx, Kierkegaard, el existencialismo…" }
    ]
  }
];

const CRONO = [
  { t: "Schiller publica la Oda a la alegría", a: 1785 }, { t: "Hegel, Hölderlin y Schelling, juntos en Tubinga", a: 1790 },
  { t: "Fichte publica la Doctrina de la ciencia en Jena", a: 1794 }, { t: "Schiller: Cartas sobre la educación estética", a: 1795 },
  { t: "Primer número del Athenaeum de los Schlegel", a: 1798 }, { t: "Schelling: Sistema del idealismo trascendental", a: 1800 },
  { t: "Humboldt llega a Santafé y visita a Mutis", a: 1801 }, { t: "Hegel ve a Napoleón en Jena", a: 1806 },
  { t: "Hegel publica la Fenomenología del espíritu", a: 1807 }, { t: "Fichte: Discursos a la nación alemana", a: 1808 },
  { t: "Se funda la Universidad de Berlín", a: 1810 }, { t: "Madame de Staël publica De Alemania en Londres", a: 1813 },
  { t: "Hegel llega a Berlín", a: 1818 }, { t: "Hegel publica la Filosofía del derecho", a: 1820 },
  { t: "Muere Hegel en Berlín", a: 1831 }, { t: "Humboldt publica el primer tomo de Cosmos", a: 1845 }
];

/* ---------------- Mapa: las tierras alemanas del idealismo ----------------
   Proyección simple: x = (lon−5.5)/9.7·100 ; y = (54.6−lat)/8.4·130 */
const LUGARES = [
  { n: "Jena", x: 62.8, y: 56.8, d: "La capital del idealismo y del primer romanticismo: aquí enseñaron Fichte, Schelling y Hegel, y se reunieron los Schlegel, Caroline y Novalis. Aquí vio Hegel a Napoleón en 1806.", p: "jena" },
  { n: "Weimar", x: 60.1, y: 56.0, lado: "izq", d: "La ciudad de Goethe y Schiller, a unos 20 km de Jena.", p: "schiller" },
  { n: "Weißenfels", x: 66.7, y: 52.6, dy: -2.6, d: "Novalis vivió aquí y trabajó en la administración de las salinas de Sajonia.", p: "jena" },
  { n: "Tubinga", x: 36.7, y: 94.1, dy: 2.4, d: "En el seminario protestante (Stift) compartieron habitación Hegel, Hölderlin y Schelling. Aquí vivió Hölderlin sus últimos 36 años, en la torre junto al Neckar.", p: "holderlin" },
  { n: "Stuttgart", x: 37.9, y: 90.1, dy: -1.2, d: "Ciudad natal de Hegel (1770).", p: "dialectica" },
  { n: "Leonberg", x: 36.2, y: 89.8, lado: "izq", d: "Ciudad natal de Schelling (1775), muy cerca de Stuttgart.", p: "schelling" },
  { n: "Fráncfort", x: 32.8, y: 69.5, lado: "izq", d: "Hölderlin fue preceptor aquí y conoció a Susette Gontard, su «Diotima». Hegel también trabajó aquí como preceptor (1797-1800).", p: "holderlin" },
  { n: "Núremberg", x: 57.5, y: 79.7, d: "Hegel dirigió aquí un colegio entre 1808 y 1816 y dio clases de filosofía a adolescentes.", p: "napoleon" },
  { n: "Berlín", x: 81.4, y: 32.2, d: "Fichte dio aquí sus Discursos a la nación (1807-1808) y fue rector de la nueva universidad. Hegel enseñó aquí desde 1818 hasta su muerte en 1831. Humboldt nació aquí y escribió Cosmos.", p: "estado" },
  { n: "Rammenau", x: 89.0, y: 53.2, lado: "izq", d: "Pueblo natal de Fichte, en Sajonia, hijo de tejedores.", p: "fichte" },
  { n: "Coppet", x: 7.1, y: 128.3, d: "El castillo de madame de Staël, junto al lago de Ginebra, centro del «grupo de Coppet».", p: "stael" },
  { n: "Hacia Santafé", x: 3, y: 66, lado: "der", dy: -2.5, d: "Alexander von Humboldt partió de La Coruña en 1799. En 1801 llegó a Santafé de Bogotá y visitó a Mutis; en 1802 subió el Chimborazo. De vuelta en Europa escribió Cosmos.", p: "humboldt" }
];

const NIVELES = [
  { xp: 0, nombre: "Certeza sensible" },
  { xp: 80, nombre: "Percepción" },
  { xp: 200, nombre: "Entendimiento" },
  { xp: 380, nombre: "Autoconciencia" },
  { xp: 600, nombre: "Razón" },
  { xp: 880, nombre: "Espíritu" },
  { xp: 1200, nombre: "Arte y religión" },
  { xp: 1600, nombre: "Filosofía" },
  { xp: 2100, nombre: "Saber absoluto" }
];

const INSIGNIAS = [
  { id: "primer_paso", emoji: "🎭", nombre: "Jugador libre", desc: "Completa la estación de Schiller." },
  { id: "romanticos", emoji: "🌸", nombre: "Flor azul", desc: "Completa las 3 estaciones del sueño romántico.", seccion: "romanticos" },
  { id: "yo", emoji: "🔥", nombre: "Yo absoluto", desc: "Completa las 2 estaciones de Fichte.", seccion: "yo" },
  { id: "naturaleza", emoji: "🏔️", nombre: "Cosmos", desc: "Completa Schelling, Humboldt y Staël.", seccion: "naturaleza" },
  { id: "hegel", emoji: "🦉", nombre: "Lechuza de Minerva", desc: "Completa las 6 estaciones de Hegel.", seccion: "hegel" },
  { id: "aufhebung", emoji: "🌷", nombre: "Aufhebung", desc: "Ordena sin errores «Del capullo al fruto»." },
  { id: "reconocimiento", emoji: "🤝", nombre: "Reconocimiento mutuo", desc: "Logra 80 % o más en «Amo y esclavo»." },
  { id: "romantico", emoji: "🌙", nombre: "Alma romántica", desc: "Logra 80 % o más en «¿Ilustrado o romántico?»." },
  { id: "pisos", emoji: "🌡️", nombre: "Pisos térmicos", desc: "Logra 80 % o más en «La montaña de Humboldt»." },
  { id: "idealistas", emoji: "🎓", nombre: "Compañero del Stift", desc: "Logra 80 % o más en «¿Fichte, Schelling o Hegel?»." },
  { id: "mitos", emoji: "🕵️", nombre: "Cazamitos", desc: "Logra 80 % o más en «Mitos sobre Hegel»." },
  { id: "eticidad", emoji: "🏛️", nombre: "Eticidad", desc: "Logra 80 % o más en «Familia, sociedad o Estado»." },
  { id: "pensador", emoji: "🖋️", nombre: "Espíritu que se piensa", desc: "Escribe 3 reflexiones." },
  { id: "quien", emoji: "🗣️", nombre: "Oído romántico", desc: "Acierta 8 de 10 en «¿Quién lo dijo?»." },
  { id: "cronos", emoji: "📅", nombre: "Espíritu de la época", desc: "Ordena una línea del tiempo sin errores." },
  { id: "lexico", emoji: "📖", nombre: "Enciclopedia del espíritu", desc: "Aprende todas las palabras del glosario." },
  { id: "todos", emoji: "🌅", nombre: "Saber absoluto", desc: "Completa las 14 estaciones." },
  { id: "examen", emoji: "🏅", nombre: "Espíritu absoluto", desc: "Logra 80 % o más en el examen final." }
];

const FUENTES = [
  { t: "Hegel, Phänomenologie des Geistes, Vorrede (marxists.org, alemán).", u: "https://www.marxists.org/deutsch/philosophie/hegel/phaenom/vorrede.htm" },
  { t: "Hegel, Vorlesungen über die Philosophie der Geschichte (Projekt Gutenberg-DE).", u: "https://www.projekt-gutenberg.org/hegel/vorphilo/chap017.html" },
  { t: "Hegel, carta a Niethammer del 13 de octubre de 1806 (traducción inglesa en marxists.org, sección Hegel)." },
  { t: "Schiller, Über die ästhetische Erziehung des Menschen, carta 15 (PDF en literatursehen.com)." },
  { t: "Novalis, Blütenstaub (Projekt Gutenberg-DE).", u: "https://www.projekt-gutenberg.org/novalis/aphorism/chap001.html" },
  { t: "Fichte, Erste Einleitung in die Wissenschaftslehre (PDF de muestra de la editorial Meiner)." },
  { t: "Stanford Encyclopedia of Philosophy: Hegel, Fichte, Schelling, Novalis, Friedrich Schlegel, Schiller.", u: "https://plato.stanford.edu/entries/hegel/" }
];

/* ---------------------- Glosario: alemán ---------------------- */
const GLOSARIO = [
  { o: "Geist", l: "de", t: "Geist", lee: "GAIST", lit: "Espíritu, mente", def: "Para Hegel, la vida de la razón que se desarrolla en la historia, la cultura y las instituciones, y se conoce a sí misma.", ref: "Hegel, Fenomenología del espíritu", hoy: "«Zeitgeist»: el espíritu de la época.", deriv: ["Zeitgeist"], quien: "hegel" },
  { o: "Aufhebung", l: "de", t: "Aufhebung", lee: "AUF-je-bung", lit: "Levantamiento", def: "Superación dialéctica: suprimir, conservar y elevar a la vez.", ref: "Hegel, Ciencia de la lógica", hoy: "Crecer sin olvidar de dónde vienes.", deriv: [], quien: "hegel" },
  { o: "Dialektik", l: "de", t: "Dialektik", lee: "dia-LEK-tik", lit: "Arte de dialogar (del griego)", def: "Movimiento del pensamiento y de la realidad a través de contradicciones que se superan.", ref: "Hegel", hoy: "Un debate que hace avanzar a ambos lados.", deriv: ["dialéctica"], quien: "hegel" },
  { o: "Anerkennung", l: "de", t: "Anerkennung", lee: "AN-er-ke-nung", lit: "Reconocimiento", def: "Ser visto y aceptado por otro como libre; condición de la autoconciencia.", ref: "Hegel, Fenomenología, cap. IV; Fichte", hoy: "Las luchas por el reconocimiento de derechos.", deriv: [], quien: "hegel" },
  { o: "Herr und Knecht", l: "de", t: "Herr und Knecht", lee: "JER unt KNEJT", lit: "Señor y siervo", def: "Figura de la Fenomenología: la lucha por el reconocimiento entre amo y esclavo.", ref: "Hegel, Fenomenología, cap. IV A", hoy: "Relaciones de poder en el trabajo.", deriv: [], quien: "hegel" },
  { o: "Sittlichkeit", l: "de", t: "Sittlichkeit", lee: "SIT-lij-kait", lit: "Eticidad, costumbre", def: "La vida ética concreta de una comunidad: familia, sociedad civil y Estado.", ref: "Hegel, Filosofía del derecho", hoy: "Las normas no escritas de tu comunidad.", deriv: [], quien: "hegel" },
  { o: "bürgerliche Gesellschaft", l: "de", t: "bürgerliche Gesellschaft", lee: "BÜR-guer-li-je gue-SEL-shaft", lit: "Sociedad civil (o burguesa)", def: "El ámbito del mercado, el trabajo y los intereses privados.", ref: "Hegel, Filosofía del derecho, §§ 182 y ss.", hoy: "Empresas, gremios, ONG.", deriv: [], quien: "hegel" },
  { o: "Weltgeist", l: "de", t: "Weltgeist", lee: "VELT-gaist", lit: "Espíritu del mundo", def: "El espíritu en cuanto se realiza en la historia universal.", ref: "Hegel, Lecciones sobre la filosofía de la historia", hoy: "«El curso de la historia».", deriv: [], quien: "hegel" },
  { o: "Volksgeist", l: "de", t: "Volksgeist", lee: "FOLKS-gaist", lit: "Espíritu del pueblo", def: "El carácter de un pueblo expresado en su arte, religión, leyes y costumbres.", ref: "Herder; Hegel", hoy: "La identidad cultural… y el riesgo del nacionalismo.", deriv: [], quien: "yo" },
  { o: "Ich", l: "de", t: "Ich", lee: "IJ", lit: "Yo", def: "Para Fichte, la actividad libre que se pone a sí misma y es el punto de partida de la filosofía.", ref: "Fichte, Doctrina de la ciencia (1794)", hoy: "El «yo» de la psicología.", deriv: [], quien: "yo" },
  { o: "Nicht-Ich", l: "de", t: "Nicht-Ich", lee: "NIJT-ij", lit: "No-Yo", def: "Para Fichte, lo que se opone al Yo y le pone límite: el mundo.", ref: "Fichte, Doctrina de la ciencia", hoy: "Los obstáculos que te hacen crecer.", deriv: [], quien: "yo" },
  { o: "Wissenschaftslehre", l: "de", t: "Wissenschaftslehre", lee: "VI-sen-shafts-le-re", lit: "Doctrina de la ciencia", def: "Nombre que Fichte dio a su filosofía: la ciencia del saber en general.", ref: "Fichte (1794)", hoy: "«Teoría del conocimiento».", deriv: [], quien: "yo" },
  { o: "Naturphilosophie", l: "de", t: "Naturphilosophie", lee: "na-TUR-fi-lo-so-fí", lit: "Filosofía de la naturaleza", def: "Para Schelling, el estudio de la naturaleza como proceso vivo que despierta al espíritu.", ref: "Schelling (1797)", hoy: "La ecología profunda.", deriv: [], quien: "naturaleza" },
  { o: "das Absolute", l: "de", t: "das Absolute", lee: "das ap-so-LU-te", lit: "Lo desligado, lo incondicionado", def: "La realidad última y total, sin dependencia de otra cosa.", ref: "Schelling; Hegel", hoy: "«Absolutamente»: sin condiciones.", deriv: ["absoluto"], quien: "naturaleza" },
  { o: "Kosmos", l: "de", t: "Kosmos", lee: "KOS-mos", lit: "Orden, mundo ordenado (del griego)", def: "Para Humboldt, el universo como un todo armónico e interconectado.", ref: "Humboldt, Cosmos (1845-1862)", hoy: "«Cosmético» viene de la misma raíz: ordenar, adornar.", deriv: ["cosmos", "cosmético"], quien: "naturaleza" },
  { o: "Naturgemälde", l: "de", t: "Naturgemälde", lee: "na-TUR-gue-mel-de", lit: "Pintura de la naturaleza", def: "El gráfico de Humboldt que muestra la vegetación según la altura en los Andes.", ref: "Humboldt, Ensayo sobre la geografía de las plantas (1807)", hoy: "Las infografías.", deriv: [], quien: "naturaleza" },
  { o: "Spieltrieb", l: "de", t: "Spieltrieb", lee: "SHPÍL-trip", lit: "Impulso de juego", def: "Para Schiller, el impulso que une sensibilidad y razón en libertad.", ref: "Schiller, carta 14-15 (1795)", hoy: "La gamificación… en su mejor versión.", deriv: [], quien: "romanticos" },
  { o: "Sehnsucht", l: "de", t: "Sehnsucht", lee: "ZEN-zujt", lit: "Anhelo, nostalgia", def: "El deseo romántico de lo infinito, que nunca se satisface del todo.", ref: "Novalis; los románticos", hoy: "La «saudade» portuguesa se le parece.", deriv: [], quien: "romanticos" },
  { o: "blaue Blume", l: "de", t: "blaue Blume", lee: "BLAU-e BLU-me", lit: "Flor azul", def: "Símbolo romántico del anhelo de lo infinito y de la poesía.", ref: "Novalis, Enrique de Ofterdingen", hoy: "Una meta que da sentido a la búsqueda.", deriv: [], quien: "romanticos" },
  { o: "Fragment", l: "de", t: "Fragment", lee: "frag-MENT", lit: "Pedazo", def: "Forma de escritura breve de los románticos: la verdad entera nunca se alcanza.", ref: "F. Schlegel, Athenaeum (1798)", hoy: "Un buen tuit… o un aforismo.", deriv: ["fragmento"], quien: "romanticos" },
  { o: "Bildung", l: "de", t: "Bildung", lee: "BIL-dung", lit: "Formación (de Bild, imagen)", def: "La formación integral de la persona: cultura, carácter y libertad.", ref: "Humboldt; Hegel; Schiller", hoy: "La educación como formación de toda la persona.", deriv: [], quien: "romanticos" }
];
