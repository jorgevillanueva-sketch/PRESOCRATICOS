/* ==========================================================================
   TABULA RASA · El empirismo (siglos XVII-XVIII) — contenidos
   --------------------------------------------------------------------------
   Textos cotejados (fuente en línea indicada en cada nota):
   · Bacon, Novum Organum (1620): texto latino en Logic Museum.
   · Hobbes, Leviatán (1651), cap. XIII: Internet Modern History Sourcebook
     (Universidad de Fordham), ortografía modernizada.
   · Locke, Ensayo sobre el entendimiento humano (1690), II 1 2: Hanover College.
   · Locke, Segundo tratado sobre el gobierno (1690), II 6: marxists.org.
   · Newton, Escolio general de los Principia (1713): texto latino de isaacnewton.ca.
   · Berkeley, Principios del conocimiento humano (1710), § 3: CELT (University College Cork).
   · Hume, Tratado (1739-40) e Investigación (1748): Hume Texts Online
     (davidhume.org, ed. P. Millican y A. Coventry), con su numeración (T, E).
   Lo que no pudimos cotejar se da como RESUMEN en español (l: "es").
   Las traducciones son versiones didácticas propias.
   ========================================================================== */

const SECCIONES = {
  experimento: { nombre: "La experiencia como método", color: "#b5532a", lema: "A la naturaleza se la vence obedeciéndola" },
  poder:       { nombre: "El poder y la ley", color: "#2e4a7d", lema: "¿Por qué obedecer?" },
  mente:       { nombre: "Una mente en blanco", color: "#3f6b3a", lema: "Nada hay en la mente que no venga de los sentidos" },
  hume:        { nombre: "Hume: el escéptico amable", color: "#7a3b6b", lema: "La costumbre, gran guía de la vida" }
};

const PARADAS = [
  /* ============================ LA EXPERIENCIA ============================ */
  {
    id: "bacon", seccion: "experimento", quien: "Francis Bacon", nombre: "Bacon: saber es poder", orig: "Novum Organum", l: "la", emoji: "🧪",
    fechas: "1561 – 1626", lema: "Un nuevo instrumento para la ciencia",
    bio: [
      "Francis Bacon nació en Londres. Fue abogado, político y llegó a ser lord canciller de Inglaterra, el cargo judicial más alto del reino. En 1621 fue acusado de recibir regalos de personas que tenían pleitos ante él; lo reconoció, perdió su cargo y pasó un breve tiempo en la Torre de Londres.",
      "Retirado de la política, se dedicó a lo que llamaba la «gran restauración» de las ciencias. En 1620 publicó el Novum Organum, el «nuevo instrumento»: un título que desafiaba al Órganon de Aristóteles, la lógica que se enseñaba en todas las universidades.",
      "Bacon criticaba a los filósofos que, como arañas, sacan sus teorías de sí mismos, y a los que, como hormigas, solo acumulan datos. Proponía ser como la abeja: recoger materiales de la experiencia y transformarlos con la razón. En La nueva Atlántida (1627) imaginó una isla gobernada por un gran centro de investigación científica."
    ],
    ideas: [
      "Empirismo: el conocimiento viene de la experiencia, y la ciencia debe partir de la observación y el experimento.",
      "Inducción: subir con paciencia de los casos particulares a las leyes generales, buscando también los casos negativos que podrían refutarlas.",
      "Saber es poder: conocer las causas permite producir efectos; la ciencia debe mejorar la vida humana.",
      "Ciencia colectiva: la Royal Society de Londres (1660) se inspiró en sus ideas sobre la investigación en equipo."
    ],
    frases: [
      { o: "Scientia et potentia humana in idem coincidunt, quia ignoratio causae destituit effectum.", l: "la", es: "La ciencia y el poder humano coinciden, porque ignorar la causa nos priva del efecto.", ref: "Bacon, Novum Organum I, aforismo 3", nota: "Cotejado con el texto latino de Logic Museum. De aquí viene la fórmula «saber es poder».", autor: "Bacon" },
      { o: "Natura enim non nisi parendo vincitur", l: "la", es: "Pues a la naturaleza solo se la vence obedeciéndola.", ref: "Bacon, Novum Organum I, aforismo 3", nota: "Cotejado con la misma fuente. Para dominar la naturaleza hay que conocer y respetar sus leyes.", autor: "Bacon" }
    ],
    videos: [],
    curiosidad: "Según contó John Aubrey años después, Bacon murió en 1626 tras un experimento: en pleno invierno quiso comprobar si la nieve conservaba la carne, bajó del carruaje, compró una gallina y la rellenó de nieve. Cogió un resfriado que lo llevó a la muerte. Muchos historiadores dudan de los detalles, pero la historia muestra cuánto se asoció su nombre con el experimento.",
    reflexion: "Bacon dice que hay que ser como la abeja, no como la araña ni como la hormiga. ¿Cómo estudias tú? ¿Eres más araña (todo de tu cabeza), hormiga (memorizar datos) o abeja (recoger y transformar)?",
    quiz: [
      { p: "¿Qué significa «Novum Organum»?", o: ["Nuevo instrumento", "Nuevo órgano del cuerpo", "Nueva música", "Nuevo reino"], r: 0, e: "Un nuevo método, frente al Órganon de Aristóteles." },
      { p: "¿Qué animal representa al buen científico según Bacon?", o: ["La abeja", "La araña", "La hormiga", "El león"], r: 0, e: "Recoge de la experiencia y transforma con la razón." },
      { p: "¿Qué es la inducción?", o: ["Pasar de casos particulares a leyes generales", "Deducir de principios", "Adivinar", "Copiar a Aristóteles"], r: 0, e: "Con paciencia y buscando los casos negativos." },
      { p: "¿Qué significa «saber es poder»?", o: ["Conocer las causas permite producir efectos", "Los sabios deben gobernar", "Estudiar da dinero", "Nada"], r: 0, e: "Novum Organum I, aforismo 3." },
      { p: "¿Qué institución científica se inspiró en Bacon?", o: ["La Royal Society de Londres", "La NASA", "La Universidad de Salamanca", "La Academia de Platón"], r: 0, e: "Fundada en 1660." }
    ]
  },
  {
    id: "idolos", seccion: "experimento", quien: "Francis Bacon", nombre: "Los ídolos de la mente", orig: "idola", l: "la", emoji: "👻",
    fechas: "Novum Organum I, 38-68", lema: "Lo que nos impide ver",
    bio: [
      "Antes de observar la naturaleza, dice Bacon, hay que limpiar la mente. Porque está llena de «ídolos»: falsas imágenes, prejuicios y errores que deforman lo que vemos, como un espejo curvo.",
      "Bacon distingue cuatro tipos. Los ídolos de la tribu son comunes a toda la especie humana: por ejemplo, ver patrones donde no los hay o recordar solo los aciertos. Los ídolos de la caverna son personales: vienen de nuestra educación, carácter y gustos (el nombre recuerda la caverna de Platón).",
      "Los ídolos del foro (o del mercado) nacen del lenguaje: palabras vagas o que nombran cosas que no existen. Y los ídolos del teatro vienen de las teorías y sistemas filosóficos aceptados por autoridad, que son como obras de teatro: mundos inventados."
    ],
    ideas: [
      "Ídolos de la tribu: errores de la naturaleza humana (generalizar demasiado rápido, fijarnos solo en lo que confirma lo que creemos).",
      "Ídolos de la caverna: errores de cada individuo (su educación, sus lecturas, su carácter).",
      "Ídolos del foro: errores del lenguaje y la comunicación entre las personas.",
      "Ídolos del teatro: errores que vienen de las escuelas, los sistemas y la autoridad. Hoy: la psicología estudia los «sesgos cognitivos», como el sesgo de confirmación."
    ],
    frases: [
      { o: "Quatuor sunt genera idolorum, quae mentes humanas obsident.", l: "la", es: "Cuatro son los géneros de ídolos que asedian las mentes humanas.", ref: "Bacon, Novum Organum I, aforismo 39", nota: "Cotejado con el texto latino de Logic Museum.", autor: "Bacon" },
      { o: "ut primum genus, idola tribus ; secundum, idola specus ; tertium, idola fori ; quartum, idola theatri, vocentur.", l: "la", es: "…de modo que el primer género se llame ídolos de la tribu; el segundo, ídolos de la caverna; el tercero, ídolos del foro; el cuarto, ídolos del teatro.", ref: "Bacon, Novum Organum I, aforismo 39", nota: "Cotejado con la misma fuente. «Forum» es la plaza pública o el mercado, donde la gente conversa.", autor: "Bacon" }
    ],
    videos: [],
    curiosidad: "Bacon cuenta una anécdota antigua: a un hombre le mostraron en un templo los retratos de quienes se habían salvado de naufragios tras rezar, y le preguntaron si no reconocía el poder de los dioses. Él respondió: «¿Y dónde están pintados los que rezaron y se ahogaron?». Es el ídolo de la tribu: recordar los aciertos y olvidar los fallos.",
    reflexion: "Piensa en un rumor o una noticia falsa que hayas creído. ¿Qué ídolo te engañó? ¿El de la tribu (te gustaba lo que decía), el de la caverna (tu grupo lo creía), el del foro (las palabras confundían) o el del teatro (lo dijo alguien con autoridad)?",
    quiz: [
      { p: "¿Qué son los «ídolos» para Bacon?", o: ["Prejuicios y errores que deforman lo que vemos", "Estatuas de dioses", "Cantantes famosos", "Experimentos"], r: 0, e: "Como un espejo curvo." },
      { p: "Ver solo las noticias que confirman lo que ya crees es un ídolo de…", o: ["La tribu", "El teatro", "El foro", "Ninguno"], r: 0, e: "Es un error común a la naturaleza humana." },
      { p: "Los errores que vienen de tu educación y carácter son ídolos de…", o: ["La caverna", "La tribu", "El foro", "El teatro"], r: 0, e: "Cada uno vive en su propia caverna." },
      { p: "Discutir horas porque cada uno entiende distinto una palabra es un ídolo de…", o: ["El foro", "La caverna", "La tribu", "El teatro"], r: 0, e: "Errores del lenguaje." },
      { p: "Creer algo solo porque lo dijo un filósofo famoso es un ídolo de…", o: ["El teatro", "El foro", "La tribu", "La caverna"], r: 0, e: "Los sistemas aceptados por autoridad." }
    ]
  },
  {
    id: "cavendish", seccion: "experimento", quien: "Margaret Cavendish", nombre: "Margaret Cavendish desafía al microscopio", orig: "Observations upon Experimental Philosophy", l: "en", emoji: "🔬",
    fechas: "1623 – 1673", lema: "No todo se ve con lentes",
    bio: [
      "Margaret Lucas nació en Colchester (Inglaterra). Durante la guerra civil inglesa se fue al exilio en París con la reina, y allí se casó con William Cavendish, marqués y luego duque de Newcastle. En el círculo de su esposo conoció a Hobbes y a Descartes.",
      "Publicó con su propio nombre (algo muy raro para una mujer de su época) poemas, obras de teatro, cartas y tratados de filosofía natural. En 1666 publicó Observaciones sobre la filosofía experimental, una crítica a la confianza total en el microscopio, y junto con ella El mundo resplandeciente, una de las primeras obras de ciencia ficción.",
      "En 1667 fue la primera mujer invitada a asistir a una sesión de la Royal Society de Londres, donde le mostraron experimentos. Su visita causó tanto revuelo que la sociedad no volvió a admitir mujeres como miembros hasta 1945."
    ],
    ideas: [
      "Crítica a los instrumentos: las lentes pueden deformar lo que vemos; un microscopio muestra la superficie, pero no explica la causa.",
      "Razón y sentidos: la observación necesita del razonamiento; los experimentos solos no bastan.",
      "Materialismo vitalista: toda la naturaleza está hecha de materia que se mueve y percibe por sí misma.",
      "Ciencia ficción: en El mundo resplandeciente, una mujer llega a otro mundo, se convierte en emperatriz y organiza sociedades de sabios."
    ],
    frases: [
      { o: "Observations upon Experimental Philosophy", l: "es", es: "El arte de los microscopios puede producir apariencias engañosas; las lentes no muestran la naturaleza tal como es, sino que a menudo la deforman.", ref: "Margaret Cavendish, Observaciones sobre la filosofía experimental (1666) (resumen)", nota: "Resumen fiel de su crítica a la Micrographia de Robert Hooke (1665). No cotejamos aquí el texto inglés." },
      { o: "The Blazing World", l: "es", es: "Si no puedo ser Enrique V o Carlos II, me esforzaré por ser Margarita I; y aunque no tengo poder para conquistar el mundo, me he hecho un mundo propio.", ref: "Margaret Cavendish, prefacio de El mundo resplandeciente (1666) (resumen)", nota: "Paráfrasis de su célebre prefacio, no cita literal." }
    ],
    videos: [],
    curiosidad: "En la Inglaterra de su tiempo le pusieron el apodo de «Mad Madge» («Margarita la loca») por su forma extravagante de vestir y por atreverse a escribir de filosofía. Hoy se la estudia como una filósofa original que se adelantó a preguntas actuales sobre los límites de la tecnología para conocer.",
    reflexion: "Cavendish desconfiaba de que un instrumento nos muestre «la verdad». Hoy vemos el mundo a través de pantallas, filtros y algoritmos. ¿Nos acercan o nos alejan de la realidad? Da un ejemplo.",
    quiz: [
      { p: "¿Qué criticó Margaret Cavendish?", o: ["La confianza total en el microscopio y los experimentos", "La poesía", "La religión", "La música"], r: 0, e: "Las lentes pueden deformar lo que vemos." },
      { p: "¿Qué obra suya es una de las primeras de ciencia ficción?", o: ["El mundo resplandeciente", "Leviatán", "Utopía", "Novum Organum"], r: 0, e: "Publicada en 1666." },
      { p: "¿Qué hizo en 1667?", o: ["Fue la primera mujer invitada a una sesión de la Royal Society", "Fundó una universidad", "Viajó a América", "Se hizo reina"], r: 0, e: "Causó gran revuelo." },
      { p: "¿A quién conoció en el exilio en París?", o: ["A Hobbes y a Descartes", "A Hume", "A Kant", "A Newton"], r: 0, e: "En el círculo de su esposo." },
      { p: "¿Qué pensaba de la materia?", o: ["Que se mueve y percibe por sí misma", "Que está muerta", "Que no existe", "Que es una ilusión"], r: 0, e: "Un materialismo vitalista." }
    ]
  },
  {
    id: "newton", seccion: "experimento", quien: "Isaac Newton", nombre: "Newton: no invento hipótesis", orig: "Hypotheses non fingo", l: "la", emoji: "🍎",
    fechas: "1643 – 1727", lema: "De los fenómenos a las leyes",
    bio: [
      "Isaac Newton nació en Woolsthorpe (Inglaterra) el día de Navidad de 1642 según el calendario inglés de la época (4 de enero de 1643 en el nuestro). Estudió en Cambridge. Cuando la peste cerró la universidad (1665-1666), volvió a casa y allí trabajó en el cálculo, la luz y la gravedad.",
      "En 1687 publicó los Principios matemáticos de la filosofía natural (los Principia), con las tres leyes del movimiento y la ley de la gravitación universal: la misma fuerza explica la caída de una manzana y la órbita de la Luna. Por primera vez, el cielo y la tierra obedecían las mismas leyes.",
      "A quienes le preguntaban qué es la gravedad, respondió en la segunda edición (1713): no he podido deducir de los fenómenos la causa de estas propiedades, y no invento hipótesis. Lo importante es que la ley describe y predice con exactitud. Fue presidente de la Royal Society y está enterrado en la abadía de Westminster."
    ],
    ideas: [
      "Método experimental-matemático: observar, medir, formular leyes matemáticas y comprobarlas.",
      "Gravitación universal: todos los cuerpos se atraen con una fuerza proporcional a sus masas e inversamente proporcional al cuadrado de su distancia.",
      "«No invento hipótesis»: la ciencia describe cómo ocurren los fenómenos aunque no sepa todavía por qué.",
      "Óptica: descompuso la luz blanca con un prisma y mostró que está hecha de todos los colores."
    ],
    frases: [
      { o: "Rationem vero harum Gravitatis proprietatum ex Phænomenis nondum potui deducere, & Hypotheses non fingo.", l: "la", es: "Pero la razón de estas propiedades de la gravedad no he podido aún deducirla de los fenómenos, y no invento hipótesis.", ref: "Newton, Principia (2.ª ed., 1713), Escolio general", nota: "Cotejado con el texto latino de 1713 publicado en isaacnewton.ca.", autor: "Newton" },
      { o: "If I have seen further…", l: "es", es: "Si he visto más lejos, es por estar sobre hombros de gigantes.", ref: "Newton, carta a Robert Hooke (1675/1676) (resumen)", nota: "Frase muy citada; la imagen viene de Bernardo de Chartres (siglo XII). No cotejamos aquí el manuscrito de la carta." }
    ],
    videos: [],
    curiosidad: "La historia de la manzana tiene una fuente: William Stukeley, amigo de Newton, contó que el anciano Newton le dijo que la idea de la gravitación le vino al ver caer una manzana en su jardín de Woolsthorpe. Que le cayera en la cabeza es un adorno posterior. Además, Newton dedicó muchísimo tiempo a la alquimia y al estudio de la Biblia.",
    reflexion: "Newton dijo que no inventaba hipótesis: describía cómo funciona la gravedad aunque no supiera qué es. ¿Basta con que algo funcione para aceptarlo? Piensa en algo que usas todos los días sin saber cómo funciona.",
    quiz: [
      { p: "¿Qué unificó Newton con la ley de la gravitación?", o: ["La física del cielo y la de la tierra", "La química y la biología", "La música y la luz", "Nada"], r: 0, e: "La manzana y la Luna obedecen la misma ley." },
      { p: "¿Qué significa «Hypotheses non fingo»?", o: ["No invento hipótesis", "No tengo hipótesis", "Me gustan las hipótesis", "Las hipótesis son verdad"], r: 0, e: "Escolio general de los Principia (1713)." },
      { p: "¿Qué hizo Newton con un prisma?", o: ["Descompuso la luz blanca en colores", "Midió la Tierra", "Hizo un telescopio", "Nada"], r: 0, e: "La luz blanca contiene todos los colores." },
      { p: "¿Qué pasó en 1665-1666?", o: ["La peste cerró Cambridge y Newton trabajó en casa", "Newton se casó", "Newton viajó a Italia", "Murió Newton"], r: 0, e: "Fueron años muy fecundos." },
      { p: "¿De dónde viene la imagen de «hombros de gigantes»?", o: ["De Bernardo de Chartres, en el siglo XII", "De Newton mismo", "De Hume", "De Platón"], r: 0, e: "Newton la retomó." }
    ]
  },

  /* ============================ EL PODER Y LA LEY ============================ */
  {
    id: "hobbes", seccion: "poder", quien: "Thomas Hobbes", nombre: "Hobbes y el Leviatán", orig: "Leviathan", l: "en", emoji: "🐉",
    fechas: "1588 – 1679", lema: "Guerra de todos contra todos",
    bio: [
      "Thomas Hobbes nació en Westport, junto a Malmesbury (Inglaterra), en 1588, cuando la Armada española amenazaba a Inglaterra. En una autobiografía en verso latino escribió que su madre dio a luz gemelos: él y el miedo. Fue preceptor de la familia Cavendish, trabajó como secretario de Bacon y conoció a Galileo en Italia.",
      "Era materialista: para él todo, incluso el pensamiento, es materia en movimiento. Durante la guerra civil inglesa vivió exiliado en París, donde escribió el Leviatán (1651), uno de los libros de filosofía política más influyentes de la historia.",
      "Su pregunta: ¿qué pasaría si no hubiera Estado? En ese «estado de naturaleza», todos seríamos iguales y tendríamos derecho a todo; viviríamos con miedo, en guerra de todos contra todos. Para salir de ahí, las personas hacen un pacto: entregan su poder a un soberano fuerte, el Leviatán, que garantice la paz."
    ],
    ideas: [
      "Estado de naturaleza: sin un poder común, la vida humana sería solitaria, pobre, desagradable, brutal y corta.",
      "Contrato social: los individuos acuerdan renunciar a parte de su libertad a cambio de seguridad.",
      "Soberano absoluto: para Hobbes, el poder del soberano debe ser muy fuerte; si no, volvemos a la guerra.",
      "Derecho a la vida: el súbdito puede resistirse si el soberano intenta quitarle la vida; la seguridad es la razón de ser del Estado."
    ],
    frases: [
      { o: "such a war as is of every man against every man", l: "en", es: "…una guerra tal que es de todos contra todos.", ref: "Hobbes, Leviatán I, cap. XIII", nota: "Cotejado con el Internet Modern History Sourcebook (Universidad de Fordham), en ortografía modernizada.", autor: "Hobbes" },
      { o: "and the life of man, solitary, poor, nasty, brutish, and short.", l: "en", es: "…y la vida del hombre, solitaria, pobre, desagradable, brutal y corta.", ref: "Hobbes, Leviatán I, cap. XIII", nota: "Cotejado con la misma fuente. Así describe la vida en el estado de naturaleza, sin Estado.", autor: "Hobbes" },
      { o: "Homo homini lupus", l: "la", es: "El hombre es un lobo para el hombre.", ref: "Hobbes, Sobre el ciudadano (De cive, 1642), dedicatoria", nota: "Hobbes la toma de Plauto y la pone junto a otra: «el hombre es un dios para el hombre». No cotejamos aquí el texto latino." }
    ],
    videos: [],
    curiosidad: "La portada original del Leviatán (1651) es famosa: un gigante coronado, con espada y báculo, se alza sobre un paisaje. Si miras de cerca, su cuerpo está hecho de cientos de personas pequeñitas. Es el Estado: un «hombre artificial» formado por todos los ciudadanos.",
    reflexion: "Hobbes dice que sin Estado viviríamos con miedo. Piensa en una situación sin reglas (un partido sin árbitro, un grupo de chat sin moderador). ¿Pasa lo que Hobbes predice? ¿Cuánta libertad darías a cambio de seguridad?",
    quiz: [
      { p: "¿Qué es el estado de naturaleza para Hobbes?", o: ["La situación humana sin un poder común: guerra de todos contra todos", "Un parque natural", "La vida en el campo", "El paraíso"], r: 0, e: "Leviatán, cap. XIII." },
      { p: "¿Cómo describe Hobbes la vida sin Estado?", o: ["Solitaria, pobre, desagradable, brutal y corta", "Feliz y libre", "Aburrida", "Igual que ahora"], r: 0, e: "Una de las frases más famosas de la filosofía política." },
      { p: "¿Qué es el contrato social?", o: ["Un acuerdo para entregar poder a un soberano a cambio de seguridad", "Un contrato de trabajo", "Una ley de tránsito", "Un tratado de paz entre reyes"], r: 0, e: "Así nace el Estado, según Hobbes." },
      { p: "¿Qué representa la portada del Leviatán?", o: ["Un gigante formado por muchas personas: el Estado", "Un dragón marino", "Un rey solo", "Una batalla"], r: 0, e: "El «hombre artificial»." },
      { p: "¿Qué decía Hobbes sobre su nacimiento?", o: ["Que su madre dio a luz gemelos: él y el miedo", "Que nació rico", "Que nació en París", "Nada"], r: 0, e: "Nació mientras se temía la Armada española." }
    ]
  },
  {
    id: "gobierno", seccion: "poder", quien: "John Locke", nombre: "Locke: vida, libertad y propiedad", orig: "Two Treatises of Government", l: "en", emoji: "📜",
    fechas: "Dos tratados sobre el gobierno, 1689", lema: "El gobierno existe para proteger derechos",
    bio: [
      "Locke también imaginó un estado de naturaleza, pero muy distinto del de Hobbes: allí ya existe una ley natural, que la razón enseña a todos, y que prohíbe dañar a los demás en su vida, salud, libertad o posesiones.",
      "Las personas crean el gobierno para proteger mejor esos derechos, con jueces imparciales y leyes claras. Por eso el poder no es absoluto: si un gobierno viola los derechos que debía proteger, el pueblo tiene derecho a resistirse y a cambiarlo. Locke separó además el poder legislativo del ejecutivo.",
      "En su Carta sobre la tolerancia (1689) defendió que el Estado no debe imponer una religión, porque la fe no puede forzarse. Sus ideas inspiraron la Declaración de Independencia de Estados Unidos (1776). Pero hay sombras: Locke tuvo acciones en la Real Compañía Africana, que traficaba esclavos, y colaboró en una constitución para la colonia de Carolina que admitía la esclavitud."
    ],
    ideas: [
      "Derechos naturales: vida, libertad y propiedad son anteriores al Estado.",
      "Gobierno por consentimiento: el poder legítimo nace del acuerdo de los gobernados.",
      "Derecho de resistencia: un gobierno que viola los derechos pierde su legitimidad.",
      "Tolerancia religiosa: separar la Iglesia y el Estado. Hoy: la Constitución colombiana (art. 19) garantiza la libertad de cultos."
    ],
    frases: [
      { o: "being all equal and independent, no one ought to harm another in his life, health, liberty, or possessions", l: "en", es: "…siendo todos iguales e independientes, nadie debe dañar a otro en su vida, salud, libertad o posesiones.", ref: "Locke, Segundo tratado sobre el gobierno civil, cap. II, § 6", nota: "Cotejado con el texto publicado en marxists.org.", autor: "Locke" },
      { o: "A Letter concerning Toleration", l: "es", es: "El cuidado de las almas no corresponde al magistrado civil, porque la verdadera religión consiste en la persuasión interior de la mente, y la mente no puede ser obligada por la fuerza.", ref: "Locke, Carta sobre la tolerancia (1689) (resumen)", nota: "Resumen fiel del argumento central. No cotejamos aquí el texto." }
    ],
    videos: [{ id: "DU-h3MRy7Bw", titulo: "Locke · La aventura del pensamiento (cap. 6)", canal: "Canal Filosofía", idioma: "Español" }],
    curiosidad: "Locke escribió los Dos tratados en tiempos peligrosos y los publicó sin su nombre. Pasó varios años exiliado en los Países Bajos (1683-1689), donde a veces usó nombres falsos. Solo reconoció ser el autor en su testamento.",
    reflexion: "Locke dice que si un gobierno viola los derechos que debía proteger, el pueblo puede resistirse. ¿Qué formas de resistencia son legítimas hoy en un Estado social de derecho? Piensa en la tutela, la protesta pacífica y el voto.",
    quiz: [
      { p: "¿Cómo es el estado de naturaleza para Locke?", o: ["Hay una ley natural que prohíbe dañar a otros", "Guerra de todos contra todos", "No hay razón", "Es el paraíso"], r: 0, e: "Segundo tratado, cap. II, § 6." },
      { p: "¿Para qué existe el gobierno según Locke?", o: ["Para proteger la vida, la libertad y la propiedad", "Para enriquecer al rey", "Para imponer una religión", "Para hacer la guerra"], r: 0, e: "Gobierno por consentimiento." },
      { p: "¿Qué puede hacer el pueblo si el gobierno viola sus derechos?", o: ["Resistirse y cambiarlo", "Nada", "Solo obedecer", "Emigrar a la Luna"], r: 0, e: "El derecho de resistencia." },
      { p: "¿Qué defiende la Carta sobre la tolerancia?", o: ["Que el Estado no imponga una religión", "Que todos sean de la misma religión", "Que se prohíban las religiones", "Nada"], r: 0, e: "La fe no puede forzarse." },
      { p: "¿Qué sombra hay en la biografía de Locke?", o: ["Invirtió en una compañía que traficaba esclavos", "Fue rey", "Nunca escribió", "Era analfabeto"], r: 0, e: "Pensar críticamente incluye ver las contradicciones de los grandes." }
    ]
  },

  /* ============================ UNA MENTE EN BLANCO ============================ */
  {
    id: "locke", seccion: "mente", quien: "John Locke", nombre: "Locke y la tabula rasa", orig: "white paper", l: "en", emoji: "📄",
    fechas: "1632 – 1704", lema: "Todo viene de la experiencia",
    bio: [
      "John Locke nació en Wrington (Inglaterra), estudió en Oxford y fue médico. Trabajó como secretario y médico de lord Shaftesbury, un político poderoso; incluso dirigió una operación de hígado que le salvó la vida.",
      "Un día, discutiendo con amigos sobre moral y religión, se dio cuenta de que primero había que preguntar algo más básico: ¿qué puede conocer la mente humana y cuáles son sus límites? Pasó casi veinte años escribiendo su respuesta: el Ensayo sobre el entendimiento humano (1690).",
      "Contra Descartes, Locke niega que tengamos ideas innatas. Al nacer, la mente es como un papel en blanco (o una tabula rasa, una tablilla de cera sin escribir). Todas las ideas vienen de la experiencia: de la sensación (lo que vemos, oímos, tocamos…) y de la reflexión (lo que observamos en nuestra propia mente)."
    ],
    ideas: [
      "No hay ideas innatas: si las hubiera, los niños y todas las culturas las tendrían, y no es así.",
      "Tabula rasa: la mente al nacer no tiene contenidos; la experiencia escribe en ella.",
      "Dos fuentes de ideas: la sensación (externa) y la reflexión (interna).",
      "Ideas simples y complejas: la mente combina ideas simples (rojo, dulce, redondo) para formar ideas complejas (manzana)."
    ],
    frases: [
      { o: "Let us then suppose the mind to be, as we say, white paper, void of all characters, without any ideas", l: "en", es: "Supongamos, pues, que la mente es, como decimos, un papel en blanco, vacío de todo carácter, sin ninguna idea…", ref: "Locke, Ensayo sobre el entendimiento humano II, cap. 1, § 2", nota: "Cotejado con los extractos de Hanover College. Locke no usa aquí la expresión latina «tabula rasa», pero la idea es la misma.", autor: "Locke" },
      { o: "To this I answer, in one word, from EXPERIENCE", l: "en", es: "A esto respondo en una palabra: de la EXPERIENCIA.", ref: "Locke, Ensayo II, cap. 1, § 2", nota: "Responde a la pregunta: ¿de dónde saca la mente todos los materiales de la razón y el conocimiento? Mayúsculas del original.", autor: "Locke" },
      { o: "In that all our knowledge is founded; and from that it ultimately derives itself.", l: "en", es: "En ella se funda todo nuestro conocimiento, y de ella se deriva en último término.", ref: "Locke, Ensayo II, cap. 1, § 2", nota: "Cotejado con la misma fuente.", autor: "Locke" }
    ],
    videos: [{ id: "DU-h3MRy7Bw", titulo: "Locke · La aventura del pensamiento (cap. 6)", canal: "Canal Filosofía", idioma: "Español" }],
    curiosidad: "La imagen de la tablilla en blanco es antigua: Aristóteles comparó el intelecto con una tablilla en la que no hay nada escrito (Sobre el alma III 4), y los escolásticos hablaban de «tabula rasa». Locke la hizo famosa con otra metáfora: el papel en blanco.",
    reflexion: "Si la mente es un papel en blanco, ¿quién escribió lo que hoy piensas? Haz una lista de tres ideas tuyas importantes y anota de qué experiencia vino cada una (familia, colegio, redes, amigos…).",
    quiz: [
      { p: "¿Qué niega Locke contra Descartes?", o: ["Que existan ideas innatas", "Que exista el mundo", "Que exista Dios", "Que pensemos"], r: 0, e: "Libro I del Ensayo." },
      { p: "¿Con qué compara Locke la mente al nacer?", o: ["Con un papel en blanco", "Con una biblioteca", "Con un espejo", "Con una máquina"], r: 0, e: "«White paper, void of all characters»." },
      { p: "¿Cuáles son las dos fuentes de las ideas?", o: ["Sensación y reflexión", "Sueños e imaginación", "Libros y profesores", "Dios y el rey"], r: 0, e: "Lo externo y lo interno." },
      { p: "¿Qué es una idea compleja?", o: ["Una combinación de ideas simples", "Una idea difícil", "Una idea innata", "Un error"], r: 0, e: "Rojo + dulce + redondo = manzana." },
      { p: "¿Qué profesión tenía Locke?", o: ["Médico", "Pintor", "Marino", "Comerciante de lentes"], r: 0, e: "Fue médico de lord Shaftesbury." }
    ]
  },
  {
    id: "cualidades", seccion: "mente", quien: "John Locke", nombre: "¿El color está en la manzana?", orig: "primary and secondary qualities", l: "en", emoji: "🍏",
    fechas: "Ensayo II, cap. 8", lema: "Lo que es y lo que parece",
    bio: [
      "Locke se pregunta: cuando veo una manzana roja, dulce y redonda, ¿todas esas cualidades están en la manzana? Su respuesta, muy influida por la nueva ciencia de Boyle y Newton, es que no todas.",
      "Las cualidades primarias están en los objetos mismos, se pueden medir y nunca se separan de ellos: solidez, extensión, figura, movimiento o reposo, y número. Si partes la manzana en mil pedazos, cada pedazo sigue teniendo figura y tamaño.",
      "Las cualidades secundarias (colores, sonidos, sabores, olores, temperatura) no están en el objeto tal como las sentimos: son poderes que tienen los objetos de producir en nosotros esas sensaciones, por el movimiento de sus partículas. El rojo, tal como lo vemos, está en nuestra mente."
    ],
    ideas: [
      "Cualidades primarias: solidez, extensión, figura, movimiento y número. Son objetivas y medibles.",
      "Cualidades secundarias: color, sonido, sabor, olor y temperatura. Dependen de quien percibe.",
      "Experimento del agua: si una mano está fría y la otra caliente, la misma agua tibia parece caliente a una y fría a la otra. El calor, como lo sentimos, no está en el agua.",
      "Hoy: la ciencia explica el color por longitudes de onda de la luz y por cómo el ojo y el cerebro la procesan."
    ],
    frases: [
      { o: "Essay II 8 9-10", l: "es", es: "Las cualidades primarias, como la solidez, la extensión, la figura, el movimiento o el reposo y el número, son inseparables del cuerpo; las secundarias, como los colores, sonidos y sabores, no son nada en los objetos mismos sino poderes de producir en nosotros diversas sensaciones.", ref: "Locke, Ensayo II, cap. 8, §§ 9-10 (resumen)", nota: "Resumen fiel. No cotejamos aquí el texto inglés." },
      { o: "Essay II 8 21", l: "es", es: "La misma agua puede parecer fría a una mano y caliente a la otra al mismo tiempo; pero la figura no parece nunca cuadrada a una mano y redonda a la otra.", ref: "Locke, Ensayo II, cap. 8, § 21 (resumen)", nota: "Resumen del experimento de las dos manos. Puedes hacerlo en casa con tres tazones de agua." }
    ],
    videos: [],
    curiosidad: "¿Recuerdas el vestido que en 2015 media internet veía azul y negro y la otra media blanco y dorado? Era la misma foto, con los mismos píxeles. La diferencia estaba en cómo cada cerebro interpretaba la luz. Locke habría dicho: el color es una cualidad secundaria.",
    reflexion: "Haz el experimento de Locke: tres tazones con agua fría, tibia y caliente. Mete una mano en el frío y otra en el caliente un minuto, y luego las dos en el tibio. ¿Qué sientes? ¿Qué demuestra?",
    quiz: [
      { p: "¿Cuál es una cualidad primaria?", o: ["La figura", "El color", "El sabor", "El olor"], r: 0, e: "Se puede medir y está en el objeto." },
      { p: "¿Cuál es una cualidad secundaria?", o: ["El sonido", "La extensión", "El número", "El movimiento"], r: 0, e: "Depende de quien percibe." },
      { p: "¿Qué demuestra el experimento del agua tibia?", o: ["Que el calor, como lo sentimos, no está en el agua", "Que el agua está loca", "Que las manos mienten siempre", "Nada"], r: 0, e: "Ensayo II, cap. 8, § 21." },
      { p: "¿Qué son, para Locke, las cualidades secundarias en el objeto?", o: ["Poderes de producir sensaciones en nosotros", "Pinturas", "Ilusiones sin causa", "Almas"], r: 0, e: "Por el movimiento de sus partículas." },
      { p: "¿Qué científicos influyeron en esta teoría?", o: ["Boyle y Newton", "Darwin y Einstein", "Platón y Aristóteles", "Ninguno"], r: 0, e: "La nueva ciencia corpuscular." }
    ]
  },
  {
    id: "molyneux", seccion: "mente", quien: "William Molyneux y John Locke", nombre: "El problema de Molyneux", orig: "Molyneux's problem", l: "en", emoji: "👁️",
    fechas: "1688 · Ensayo II 9 8 (2.ª ed., 1694)", lema: "¿Ver es lo mismo que tocar?",
    bio: [
      "William Molyneux era un científico de Dublín. Su esposa había quedado ciega poco después de casarse. En 1688 le escribió a Locke una pregunta que se volvió uno de los problemas más famosos de la filosofía.",
      "Imagina una persona ciega de nacimiento que ha aprendido a distinguir con el tacto un cubo y una esfera del mismo metal y tamaño. Supón que de pronto recupera la vista. Sin tocarlos, solo mirándolos, ¿podría decir cuál es el cubo y cuál la esfera?",
      "Molyneux respondió que no, y Locke estuvo de acuerdo: la persona aún no sabría que lo que afecta su tacto de cierto modo afecta su vista de cierto modo; eso se aprende con la experiencia. Leibniz, en cambio, pensaba que con un poco de razonamiento geométrico sí podría. Locke incluyó el problema en la segunda edición de su Ensayo (1694)."
    ],
    ideas: [
      "El problema: ¿las ideas de figura que nos dan la vista y el tacto son las mismas, o hay que aprender a conectarlas?",
      "Respuesta empirista (Molyneux, Locke, Berkeley): no; la conexión se aprende con la experiencia.",
      "Respuesta racionalista (Leibniz): sí, con razonamiento.",
      "Un experimento real: en 2011, un estudio con niños de la India operados de cataratas congénitas (Proyecto Prakash) encontró que, justo después de la operación, no reconocían a la vista las formas que conocían por el tacto, pero aprendían a hacerlo en pocos días."
    ],
    frases: [
      { o: "Essay II 9 8", l: "es", es: "Supongamos un hombre ciego de nacimiento, ahora adulto, que ha aprendido por el tacto a distinguir un cubo de una esfera. Supongamos que recupera la vista: ¿podría, solo con verlos, decir cuál es el cubo y cuál la esfera?", ref: "Molyneux, citado por Locke en el Ensayo II, cap. 9, § 8 (resumen)", nota: "Resumen fiel de la pregunta. No cotejamos aquí el texto inglés." },
      { o: "Essay II 9 8", l: "es", es: "Respondo que no: aunque ha aprendido cómo afectan su tacto el cubo y la esfera, todavía no sabe que lo que afecta así su tacto afectará así su vista.", ref: "Locke y Molyneux, Ensayo II, cap. 9, § 8 (resumen)", nota: "Resumen de la respuesta de Molyneux, que Locke aprueba." }
    ],
    videos: [],
    curiosidad: "El problema de Molyneux pasó más de tres siglos discutiéndose solo como un experimento mental. El estudio de 2011, publicado en la revista Nature Neuroscience por Richard Held y colaboradores, fue uno de los primeros intentos de responderlo con pacientes reales. ¡La filosofía hizo una pregunta que la ciencia tardó 323 años en poner a prueba!",
    reflexion: "¿Qué responderías a Molyneux? ¿Crees que la vista y el tacto nos dan la misma idea de «cubo»? Piensa en cómo reconoces en la oscuridad un objeto que conoces de vista.",
    quiz: [
      { p: "¿Qué pregunta Molyneux?", o: ["Si un ciego que recupera la vista reconocería a simple vista un cubo y una esfera", "Si los ciegos sueñan", "Cuántos sentidos hay", "Si la Tierra gira"], r: 0, e: "Un experimento mental famoso." },
      { p: "¿Qué respondió Locke?", o: ["Que no: la conexión entre vista y tacto se aprende", "Que sí, de inmediato", "Que es imposible saberlo", "No respondió"], r: 0, e: "Respuesta empirista." },
      { p: "¿Qué pensaba Leibniz?", o: ["Que sí podría, razonando", "Que no", "Que el ciego nunca vería", "Nada"], r: 0, e: "Respuesta racionalista." },
      { p: "¿Qué encontró el estudio de 2011?", o: ["Recién operados no reconocían las formas a la vista, pero aprendían en pocos días", "Que todos las reconocían", "Que nadie aprendía nunca", "Nada"], r: 0, e: "Proyecto Prakash, India." },
      { p: "¿Dónde vivía Molyneux?", o: ["En Dublín", "En París", "En Bogotá", "En Edimburgo"], r: 0, e: "Era un científico irlandés." }
    ]
  },
  {
    id: "berkeley", seccion: "mente", quien: "George Berkeley", nombre: "Berkeley: ser es ser percibido", orig: "esse est percipi", l: "la", emoji: "🌳",
    fechas: "1685 – 1753", lema: "¿Existe lo que nadie ve?",
    bio: [
      "George Berkeley nació cerca de Kilkenny, en Irlanda, y estudió en el Trinity College de Dublín. Muy joven, con solo 25 años, publicó su obra principal: el Tratado sobre los principios del conocimiento humano (1710). Más tarde fue obispo anglicano de Cloyne.",
      "Berkeley llevó el empirismo de Locke hasta el final. Si las cualidades secundarias (color, sabor) están en la mente, ¿por qué no también las primarias? Nunca percibimos una «materia» detrás de lo que vemos y tocamos; solo percibimos ideas. Entonces, para las cosas sensibles, existir es ser percibidas.",
      "¿Y qué pasa con el árbol cuando nadie lo mira? Berkeley responde que siempre hay alguien que lo percibe: Dios. No negaba que el mundo fuera real; negaba que existiera una materia independiente de toda mente. A esto se le llama inmaterialismo o idealismo."
    ],
    ideas: [
      "Esse est percipi: para las cosas sensibles, ser es ser percibido.",
      "Inmaterialismo: no existe una materia independiente de las mentes; existen mentes (espíritus) e ideas.",
      "Crítica a las ideas abstractas: no podemos imaginar un triángulo que no sea ni equilátero, ni isósceles, ni escaleno.",
      "Dios como garantía: el orden y la constancia del mundo se deben a que Dios percibe todo y produce en nosotros las ideas."
    ],
    frases: [
      { o: "Their esse is percipi, nor is it possible they should have any existence out of the minds or thinking things which perceive them.", l: "en", es: "Su ser es ser percibidas, y no es posible que tengan existencia alguna fuera de las mentes o cosas pensantes que las perciben.", ref: "Berkeley, Principios del conocimiento humano, § 3", nota: "Cotejado con la edición del CELT (University College Cork), que imprime «percepi» por «percipi» (errata). Berkeley escribe en inglés, pero usa la fórmula latina «esse… percipi».", autor: "Berkeley" },
      { o: "esse est percipi", l: "la", es: "Ser es ser percibido.", ref: "Fórmula que resume la tesis de Berkeley (Principios, § 3)", nota: "Así se cita tradicionalmente. Para los espíritus, que perciben, Berkeley añade en otros textos: «esse est percipere», ser es percibir." }
    ],
    videos: [],
    curiosidad: "Cuenta James Boswell que, en 1763, comentó con el escritor Samuel Johnson que era imposible refutar a Berkeley. Johnson pateó con fuerza una piedra y dijo: «Así lo refuto». ¿Lo refutó? Berkeley diría que la dureza de la piedra y el dolor en el pie también son percepciones… La ciudad de Berkeley, en California, lleva su nombre.",
    reflexion: "«Si un árbol cae en el bosque y nadie lo oye, ¿hace ruido?». Es una pregunta inspirada en Berkeley. ¿Qué responderías tú? Distingue entre las ondas en el aire y el sonido que se oye.",
    quiz: [
      { p: "¿Qué significa «esse est percipi»?", o: ["Ser es ser percibido", "Ser es pensar", "Ser es comer", "Ser es poder"], r: 0, e: "Principios, § 3." },
      { p: "¿Qué niega Berkeley?", o: ["Que exista una materia independiente de toda mente", "Que exista el mundo", "Que exista Dios", "Que existan las mentes"], r: 0, e: "Es el inmaterialismo." },
      { p: "¿Quién percibe el árbol cuando nadie lo mira?", o: ["Dios", "Nadie", "Los animales", "El árbol mismo"], r: 0, e: "Así garantiza Berkeley la constancia del mundo." },
      { p: "¿Qué hizo Samuel Johnson para «refutar» a Berkeley?", o: ["Patear una piedra", "Escribir un libro", "Gritar", "Rezar"], r: 0, e: "Según Boswell, en 1763." },
      { p: "¿De qué país era Berkeley?", o: ["Irlanda", "Escocia", "Francia", "Alemania"], r: 0, e: "Fue obispo de Cloyne." }
    ]
  },

  /* ============================ HUME ============================ */
  {
    id: "impresiones", seccion: "hume", quien: "David Hume", nombre: "Hume: impresiones e ideas", orig: "impressions and ideas", l: "en", emoji: "🔥",
    fechas: "1711 – 1776", lema: "Toda idea es copia de una impresión",
    bio: [
      "David Hume nació en Edimburgo (Escocia). Su familia quería que fuera abogado, pero él solo quería estudiar filosofía. A los 23 años se fue a Francia y escribió, en La Flèche (¡donde había estudiado Descartes!), su Tratado de la naturaleza humana (1739-1740).",
      "El libro fracasó. Hume escribió que «nació muerto de la imprenta». Entonces lo reescribió de forma más sencilla en la Investigación sobre el entendimiento humano (1748). Fue bibliotecario, diplomático en París y amigo de Adam Smith. Nunca consiguió una cátedra universitaria, en parte por su fama de escéptico en religión.",
      "Hume divide las percepciones en dos tipos: las impresiones (lo que sentimos al ver, oír, amar o enojarnos: son vivas y fuertes) y las ideas (copias débiles de las impresiones, cuando recordamos o imaginamos). Su regla: toda idea viene de una impresión. Si una palabra no corresponde a ninguna impresión, quizá no significa nada."
    ],
    ideas: [
      "Impresiones: percepciones vivas (sensaciones, emociones). Ideas: copias más débiles de las impresiones.",
      "Principio de copia: toda idea simple viene de una impresión simple.",
      "Prueba de significado: pregunta de qué impresión viene una idea; si no la hay, sospecha de ella.",
      "Dos tipos de conocimiento: relaciones de ideas (matemáticas, seguras) y cuestiones de hecho (lo que sabemos por experiencia, que siempre podría ser de otro modo)."
    ],
    frases: [
      { o: "all our ideas or more feeble perceptions are copies of our impressions or more lively ones", l: "en", es: "…todas nuestras ideas, o percepciones más débiles, son copias de nuestras impresiones, o percepciones más vivas.", ref: "Hume, Investigación sobre el entendimiento humano, E 2.5", nota: "Cotejado con Hume Texts Online (davidhume.org).", autor: "Hume" },
      { o: "All the objects of human reason or enquiry may naturally be divided into two kinds", l: "en", es: "Todos los objetos de la razón o investigación humana pueden dividirse naturalmente en dos clases…", ref: "Hume, Investigación, E 4.1", nota: "Cotejado con la misma fuente. Las dos clases: relaciones de ideas y cuestiones de hecho. Es la llamada «horquilla de Hume».", autor: "Hume" }
    ],
    videos: [{ id: "wnpGmg8a760", titulo: "David Hume: aproximación a su teoría del conocimiento", canal: "Educatina", idioma: "Español" }],
    curiosidad: "Hume propone un desafío: imagina una persona que ha visto todos los tonos de azul menos uno. Si le muestras la escala con un hueco, ¿podría imaginar el tono que falta sin haberlo visto nunca? Hume admite que probablemente sí… y que sería una excepción a su propia regla. Un filósofo honesto también muestra los puntos débiles de su teoría.",
    reflexion: "Hume diría: ¿de qué impresión viene la idea de «alma», de «suerte» o de «destino»? Elige una de esas palabras y busca la impresión de la que vendría. ¿La encontraste?",
    quiz: [
      { p: "¿Qué es una impresión para Hume?", o: ["Una percepción viva, como sentir calor o enojo", "Una idea débil", "Un libro", "Una ilusión"], r: 0, e: "Las ideas son sus copias débiles." },
      { p: "¿Qué dice el principio de copia?", o: ["Toda idea simple viene de una impresión", "Copiar está bien", "Las ideas son innatas", "Nada"], r: 0, e: "E 2.5." },
      { p: "¿Qué pasó con el Tratado de Hume?", o: ["Fracasó: «nació muerto de la imprenta»", "Fue un éxito inmediato", "Fue prohibido", "Se perdió"], r: 0, e: "Luego lo reescribió en la Investigación." },
      { p: "¿Cuáles son las dos clases de conocimiento?", o: ["Relaciones de ideas y cuestiones de hecho", "Verdades y mentiras", "Ciencia y religión", "Libros y experiencias"], r: 0, e: "La «horquilla de Hume», E 4.1." },
      { p: "¿Dónde escribió Hume su Tratado?", o: ["En La Flèche, Francia", "En Londres", "En Bogotá", "En Roma"], r: 0, e: "Donde Descartes había estudiado." }
    ]
  },
  {
    id: "causalidad", seccion: "hume", quien: "David Hume", nombre: "¿Saldrá el sol mañana?", orig: "custom", l: "en", emoji: "🌅",
    fechas: "Investigación, secciones 4-7", lema: "La costumbre, gran guía de la vida",
    bio: [
      "Cuando una bola de billar golpea a otra, decimos que la primera «causa» el movimiento de la segunda. Pero, pregunta Hume, ¿qué vemos realmente? Una bola que se mueve, el contacto, y otra bola que se mueve después. Nunca vemos la «conexión necesaria» entre ambas.",
      "Si la hemos visto muchas veces, esperamos que ocurra de nuevo. Pero eso no es un razonamiento: es un hábito, una costumbre de la mente. Que el sol no salga mañana es una proposición tan comprensible, y tan poco contradictoria, como que salga.",
      "Este es el famoso problema de la inducción: no hay un argumento racional que garantice que el futuro se parecerá al pasado. Aun así, Hume no nos pide dejar de vivir: la costumbre es la gran guía de la vida humana, y sin ella no sabríamos actuar. Años después, Kant escribiría que Hume lo despertó de su «sueño dogmático»."
    ],
    ideas: [
      "Causalidad: solo observamos sucesión y conjunción constante, nunca la conexión necesaria.",
      "Costumbre o hábito: la repetición nos hace esperar el efecto cuando vemos la causa.",
      "Problema de la inducción: no se puede demostrar que el futuro será como el pasado.",
      "Escepticismo moderado: dudar de las pretensiones de la razón, pero seguir viviendo y aprendiendo de la experiencia."
    ],
    frases: [
      { o: "That the sun will not rise to-morrow is no less intelligible a proposition", l: "en", es: "Que el sol no saldrá mañana no es una proposición menos inteligible…", ref: "Hume, Investigación sobre el entendimiento humano, E 4.2", nota: "Cotejado con Hume Texts Online (davidhume.org). Continúa: «…y no implica más contradicción que la afirmación de que saldrá».", autor: "Hume" },
      { o: "Custom, then, is the great guide of human life.", l: "en", es: "La costumbre es, pues, la gran guía de la vida humana.", ref: "Hume, Investigación, E 5.6", nota: "Cotejado con la misma fuente.", autor: "Hume" },
      { o: "It is that principle alone, which renders our experience useful to us, and makes us expect, for the future,", l: "en", es: "Es el único principio que hace útil nuestra experiencia y nos hace esperar, para el futuro…", ref: "Hume, Investigación, E 5.6", nota: "Continúa: «…una serie de acontecimientos semejantes a los que han aparecido en el pasado».", autor: "Hume" }
    ],
    videos: [{ id: "wnpGmg8a760", titulo: "David Hume: aproximación a su teoría del conocimiento", canal: "Educatina", idioma: "Español" }],
    curiosidad: "El filósofo Bertrand Russell ilustró el problema de Hume con un pollo: cada mañana el granjero le da de comer, y el pollo, por inducción, espera lo mismo para mañana… hasta el día en que el granjero viene a sacrificarlo. ¡Cuidado con generalizar a partir de la experiencia!",
    reflexion: "Hume dice que esperamos que el futuro sea como el pasado por costumbre. Busca un ejemplo en tu vida en que esa costumbre te falló. ¿Qué aprendiste? ¿Qué tiene que ver con los estereotipos?",
    quiz: [
      { p: "¿Qué observamos realmente cuando una bola de billar golpea a otra?", o: ["Una sucesión de hechos, no la conexión necesaria", "La fuerza misma", "La causa invisible", "Nada"], r: 0, e: "La conexión necesaria no se ve." },
      { p: "¿De dónde viene, según Hume, la idea de causa?", o: ["De la costumbre o hábito", "De la razón pura", "De Dios", "De los libros"], r: 0, e: "La repetición crea la expectativa." },
      { p: "¿Es contradictorio pensar que el sol no saldrá mañana?", o: ["No: es tan inteligible como pensar que saldrá", "Sí, es imposible", "Sí, es absurdo", "Depende del día"], r: 0, e: "E 4.2." },
      { p: "¿Qué es el problema de la inducción?", o: ["Que no se puede demostrar que el futuro será como el pasado", "Que la electricidad es peligrosa", "Que nadie estudia", "Que la ciencia es falsa"], r: 0, e: "Uno de los grandes problemas de la filosofía." },
      { p: "¿Qué filósofo dijo que Hume lo despertó de su «sueño dogmático»?", o: ["Kant", "Descartes", "Platón", "Locke"], r: 0, e: "En los Prolegómenos (1783). ¡Es la próxima app de la serie!" }
    ]
  },
  {
    id: "yo", seccion: "hume", quien: "David Hume", nombre: "¿Quién soy yo?", orig: "bundle of perceptions", l: "en", emoji: "🫧",
    fechas: "Tratado 1.4.6", lema: "Un haz de percepciones",
    bio: [
      "Descartes estaba seguro de que existe un «yo», una cosa que piensa. Hume aplica su regla: ¿de qué impresión viene la idea de «yo»? Debería ser una impresión constante, que dure toda la vida. Pero no encontramos ninguna así.",
      "Cuando Hume entra en lo más íntimo de sí mismo, siempre tropieza con alguna percepción particular: calor o frío, luz o sombra, amor u odio, dolor o placer. Nunca se atrapa a sí mismo sin una percepción, ni observa otra cosa que percepciones.",
      "Por eso concluye que el yo no es más que un haz o colección de percepciones diferentes, que se suceden con rapidez y están en perpetuo movimiento. La mente es como un teatro donde las percepciones aparecen, pasan y vuelven… aunque, aclara, no sabemos dónde está el teatro ni de qué está hecho."
    ],
    ideas: [
      "Crítica al yo sustancial: no tenemos ninguna impresión de un yo permanente.",
      "Teoría del haz: el yo es una colección de percepciones en cambio constante.",
      "La mente como teatro: las percepciones entran y salen de escena.",
      "Hoy: el budismo (la doctrina del «no-yo») y algunas teorías de la neurociencia tienen ideas parecidas."
    ],
    frases: [
      { o: "For my part, when I enter most intimately into what I call myself, I always stumble on some particular perception or other,", l: "en", es: "Por mi parte, cuando entro más íntimamente en lo que llamo «yo mismo», siempre tropiezo con alguna percepción particular…", ref: "Hume, Tratado de la naturaleza humana, T 1.4.6.3", nota: "Cotejado con Hume Texts Online (davidhume.org). Sigue: «de calor o frío, luz o sombra, amor u odio, dolor o placer».", autor: "Hume" },
      { o: "I never can catch myself at any time without a perception", l: "en", es: "Nunca puedo atraparme a mí mismo, en ningún momento, sin una percepción…", ref: "Hume, Tratado, T 1.4.6.3", nota: "Cotejado con la misma fuente.", autor: "Hume" },
      { o: "nothing but a bundle or collection of different perceptions", l: "en", es: "…nada más que un haz o colección de percepciones diferentes…", ref: "Hume, Tratado, T 1.4.6.4", nota: "Cotejado con la misma fuente. Así define al ser humano.", autor: "Hume" }
    ],
    videos: [],
    curiosidad: "En el apéndice del Tratado, Hume confesó que no estaba satisfecho con su propia teoría del yo: no lograba explicar qué une todas esas percepciones. Escribió que se encontraba en un «laberinto». Es una muestra rara y valiosa de honestidad intelectual.",
    reflexion: "¿Eres la misma persona que a los 5 años? Tus gustos, tu cuerpo y tus ideas cambiaron. ¿Qué te hace ser «tú»? ¿Tus recuerdos, tu cuerpo, tu nombre, o nada fijo, como dice Hume?",
    quiz: [
      { p: "¿Qué encuentra Hume cuando busca su «yo»?", o: ["Solo percepciones particulares", "Un alma eterna", "Su cerebro", "Nada en absoluto"], r: 0, e: "T 1.4.6.3." },
      { p: "¿Cómo define Hume el yo?", o: ["Un haz o colección de percepciones", "Una cosa que piensa", "Un alma inmortal", "Un cuerpo"], r: 0, e: "T 1.4.6.4." },
      { p: "¿Con qué compara Hume la mente?", o: ["Con un teatro", "Con una caja", "Con un reloj", "Con un río seco"], r: 0, e: "Las percepciones entran y salen de escena." },
      { p: "¿A quién critica con esta teoría?", o: ["A Descartes y su «cosa que piensa»", "A Bacon", "A Newton", "A Hobbes"], r: 0, e: "No hay impresión de un yo permanente." },
      { p: "¿Qué tradición oriental tiene una idea parecida?", o: ["El budismo", "El confucianismo", "El sintoísmo", "Ninguna"], r: 0, e: "La doctrina del «no-yo» (anatta)." }
    ]
  },
  {
    id: "deber", seccion: "hume", quien: "David Hume", nombre: "Del «es» al «debe»", orig: "is and ought", l: "en", emoji: "⚖️",
    fechas: "Tratado 2.3.3 y 3.1.1", lema: "La razón, esclava de las pasiones",
    bio: [
      "Hume tenía una idea escandalosa para los racionalistas: la razón sola no nos mueve a actuar. La razón nos dice cómo son las cosas y qué medios llevan a qué fines; pero los fines los ponen las pasiones: el deseo, el amor, la compasión, el miedo.",
      "Por eso escribió que la razón es, y solo debe ser, la esclava de las pasiones. Y llegó a una frase provocadora: no es contrario a la razón preferir la destrucción del mundo entero a un rasguño en mi dedo. ¡Sería monstruoso, pero no ilógico! La moral, para Hume, se basa en los sentimientos, sobre todo en la simpatía.",
      "Además, notó un salto que hacen muchos autores: hablan de cómo son las cosas («es», «no es») y, de repente, sin explicar por qué, pasan a decir cómo deben ser («debe», «no debe»). De hechos solos no se deducen deberes. A esto se le llama la «guillotina de Hume» o el problema del ser y el deber ser."
    ],
    ideas: [
      "La razón es instrumental: calcula medios, pero no pone los fines.",
      "Las pasiones mueven a actuar; la moral nace del sentimiento y de la simpatía con los demás.",
      "Ser y deber ser: de «así son las cosas» no se sigue lógicamente «así deben ser».",
      "Hoy: «siempre se ha hecho así» no prueba que deba hacerse así. Útil en ética, derecho y debates públicos."
    ],
    frases: [
      { o: "Reason is, and ought only to be the slave of the passions,", l: "en", es: "La razón es, y solo debe ser, esclava de las pasiones…", ref: "Hume, Tratado de la naturaleza humana, T 2.3.3.4", nota: "Cotejado con Hume Texts Online. Continúa: «…y no puede aspirar a otro oficio que servirlas y obedecerlas».", autor: "Hume" },
      { o: "'Tis not contrary to reason to prefer the destruction of the whole world to the scratching of my finger.", l: "en", es: "No es contrario a la razón preferir la destrucción del mundo entero a un rasguño en mi dedo.", ref: "Hume, Tratado, T 2.3.3.6", nota: "Cotejado con la misma fuente. Hume no lo recomienda: muestra que la razón sola no decide los fines.", autor: "Hume" },
      { o: "instead of the usual copulations of propositions, is, and is not, I meet with no proposition that is not connected with an ought, or an ought not", l: "en", es: "…en lugar de las cópulas habituales de las proposiciones, «es» y «no es», no encuentro ninguna proposición que no esté unida a un «debe» o un «no debe».", ref: "Hume, Tratado, T 3.1.1.27", nota: "Cotejado con la misma fuente. Hume pide que se explique cómo se pasa de una cosa a la otra.", autor: "Hume" }
    ],
    videos: [],
    curiosidad: "Hume murió en Edimburgo en 1776 con una serenidad que asombró a sus amigos. Adam Smith contó que, enfermo, bromeaba diciendo que le pediría a Caronte, el barquero de los muertos, un poco más de tiempo para ver caer algunas supersticiones… y que Caronte le respondería que eso no pasaría en muchos siglos.",
    reflexion: "«En mi colegio siempre se ha hecho así, entonces debe seguir así». ¿Qué le diría Hume a esa frase? Busca otro ejemplo de un salto del «es» al «debe» en una discusión que hayas tenido o escuchado.",
    quiz: [
      { p: "Según Hume, ¿qué papel tiene la razón?", o: ["Es esclava de las pasiones: calcula medios, no pone fines", "Manda sobre todo", "No sirve para nada", "Es una pasión"], r: 0, e: "T 2.3.3.4." },
      { p: "¿En qué se basa la moral para Hume?", o: ["En los sentimientos, sobre todo la simpatía", "En la razón pura", "En las leyes del Estado", "En el miedo"], r: 0, e: "Por eso se le llama sentimentalismo moral." },
      { p: "¿Qué es la «guillotina de Hume»?", o: ["La idea de que de hechos solos no se deducen deberes", "Un instrumento de la Revolución francesa", "Una ley penal", "Un juego"], r: 0, e: "T 3.1.1.27." },
      { p: "«Todos copian en los exámenes, así que copiar está bien». ¿Qué error comete?", o: ["Salta del «es» al «debe»", "Ninguno", "Es un argumento perfecto", "Es un error de cálculo"], r: 0, e: "Que algo ocurra no prueba que deba ocurrir." },
      { p: "¿Qué frase provocadora escribió Hume sobre la razón?", o: ["Que no es contrario a la razón preferir la destrucción del mundo a un rasguño en el dedo", "Que la razón es divina", "Que pienso, luego existo", "Que saber es poder"], r: 0, e: "T 2.3.3.6." }
    ]
  }
];

const CRONO = [
  { t: "Bacon publica el Novum Organum", a: 1620 }, { t: "Hobbes publica el Leviatán", a: 1651 },
  { t: "Se funda la Royal Society de Londres", a: 1660 }, { t: "Hooke publica la Micrographia (las «células» del corcho)", a: 1665 },
  { t: "Margaret Cavendish publica sus Observaciones y El mundo resplandeciente", a: 1666 }, { t: "Newton publica los Principia", a: 1687 },
  { t: "Molyneux escribe a Locke su famoso problema", a: 1688 }, { t: "Locke publica los Dos tratados y la Carta sobre la tolerancia", a: 1689 },
  { t: "Locke publica el Ensayo sobre el entendimiento humano (fechado en 1690)", a: 1690 }, { t: "Berkeley publica los Principios del conocimiento humano", a: 1710 },
  { t: "Newton publica el Escolio general: «Hypotheses non fingo»", a: 1713 }, { t: "Hume publica el Tratado de la naturaleza humana (libros I y II)", a: 1739 },
  { t: "Hume publica la Investigación sobre el entendimiento humano", a: 1748 }, { t: "Muere Hume en Edimburgo", a: 1776 }
];

/* ------------------- Mapa: Islas Británicas y costa vecina -------------------
   Proyección simple: x = (lon+11)/17·100 ; y = (58.8−lat)/11.8·115 */
const LUGARES = [
  { n: "Londres", x: 63.9, y: 71.1, dy: 1.6, d: "Bacon nació aquí; aquí se fundó la Royal Society (1660), y Newton fue su presidente.", p: "bacon" },
  { n: "Malmesbury", x: 52.4, y: 70.4, lado: "izq", dy: -0.8, d: "Hobbes nació en Westport, junto a esta ciudad, en 1588.", p: "hobbes" },
  { n: "Oxford", x: 57.3, y: 68.7, lado: "izq", dy: -1.2, d: "Locke estudió y enseñó aquí, en Christ Church.", p: "locke" },
  { n: "Wrington", x: 48.5, y: 72.5, lado: "izq", dy: 1.8, d: "Pueblo natal de Locke (1632).", p: "gobierno" },
  { n: "Cambridge", x: 65.4, y: 64.3, dy: -1.2, d: "Newton estudió y fue profesor en el Trinity College.", p: "newton" },
  { n: "Woolsthorpe", x: 61.0, y: 58.4, lado: "izq", d: "Casa natal de Newton. Aquí, según Stukeley, vio caer la famosa manzana.", p: "newton" },
  { n: "Colchester", x: 70.0, y: 67.3, dy: 0.2, d: "Ciudad natal de Margaret Cavendish.", p: "cavendish" },
  { n: "Welbeck", x: 57.9, y: 54.0, dy: -0.4, d: "Welbeck Abbey, casa de los Cavendish, donde Margaret escribió buena parte de su obra.", p: "cavendish" },
  { n: "Edimburgo", x: 45.9, y: 27.8, d: "Ciudad de Hume: nació, vivió y murió aquí. Hoy tiene una estatua suya en la Royal Mile.", p: "impresiones" },
  { n: "Dublín", x: 27.9, y: 53.1, d: "Molyneux vivía aquí; Berkeley estudió en el Trinity College.", p: "molyneux" },
  { n: "Kilkenny", x: 22.1, y: 59.9, lado: "izq", d: "Berkeley nació cerca de aquí, en 1685.", p: "berkeley" },
  { n: "Cloyne", x: 16.9, y: 67.6, lado: "izq", d: "Berkeley fue obispo de Cloyne desde 1734; poco antes de morir se trasladó a Oxford.", p: "berkeley" },
  { n: "Ámsterdam", x: 93.5, y: 62.7, lado: "izq", d: "Locke vivió exiliado en los Países Bajos (1683-1689), entre Ámsterdam, Utrecht y Róterdam.", p: "gobierno" },
  { n: "París", x: 78.5, y: 96.9, d: "Hobbes escribió aquí el Leviatán durante su exilio; Margaret Cavendish se casó aquí. Hume fue diplomático en París (1763-1765).", p: "hobbes" },
  { n: "La Flèche", x: 64.3, y: 108.2, d: "Hume escribió aquí el Tratado (1734-1737), en el pueblo del colegio donde estudió Descartes.", p: "causalidad" }
];

const NIVELES = [
  { xp: 0, nombre: "Papel en blanco" },
  { xp: 80, nombre: "Primera impresión" },
  { xp: 200, nombre: "Observador" },
  { xp: 380, nombre: "Coleccionista de datos" },
  { xp: 600, nombre: "Experimentador" },
  { xp: 880, nombre: "Cazador de ídolos" },
  { xp: 1200, nombre: "Miembro de la Royal Society" },
  { xp: 1600, nombre: "Escéptico amable" },
  { xp: 2100, nombre: "Haz de sabiduría" }
];

const INSIGNIAS = [
  { id: "primer_paso", emoji: "🧪", nombre: "Primer experimento", desc: "Completa la estación de Bacon." },
  { id: "experimento", emoji: "🔬", nombre: "Método experimental", desc: "Completa Bacon, los ídolos, Cavendish y Newton.", seccion: "experimento" },
  { id: "poder", emoji: "🐉", nombre: "Contrato firmado", desc: "Completa Hobbes y Locke político.", seccion: "poder" },
  { id: "mente", emoji: "📄", nombre: "Tabula rasa", desc: "Completa las 4 estaciones de la mente.", seccion: "mente" },
  { id: "hume", emoji: "🌅", nombre: "Sol de mañana", desc: "Completa las 4 estaciones de Hume.", seccion: "hume" },
  { id: "idolos", emoji: "👻", nombre: "Cazaídolos", desc: "Logra 80 % o más en «Caza de ídolos»." },
  { id: "cualidades", emoji: "🍏", nombre: "Ojo de Locke", desc: "Logra 80 % o más en «¿Primaria o secundaria?»." },
  { id: "leviatan", emoji: "⚖️", nombre: "Constituyente", desc: "Logra 80 % o más en «¿Hobbes o Locke?»." },
  { id: "induccion", emoji: "🐔", nombre: "Pollo de Russell", desc: "Logra 80 % o más en «El pollo inductivista»." },
  { id: "guillotina", emoji: "🪓", nombre: "Guillotina de Hume", desc: "Logra 80 % o más en «¿Es o debe?»." },
  { id: "laboratorio", emoji: "🧫", nombre: "Bitácora", desc: "Ordena sin errores «El laboratorio de Bacon»." },
  { id: "molyneux", emoji: "👁️", nombre: "Ojos nuevos", desc: "Logra 80 % o más en «Experimentos mentales»." },
  { id: "pensador", emoji: "🖋️", nombre: "Ensayista", desc: "Escribe 3 reflexiones." },
  { id: "quien", emoji: "🗣️", nombre: "Oído empirista", desc: "Acierta 8 de 10 en «¿Quién lo dijo?»." },
  { id: "cronos", emoji: "📅", nombre: "Cronista", desc: "Ordena una línea del tiempo sin errores." },
  { id: "lexico", emoji: "📖", nombre: "Diccionario de la experiencia", desc: "Aprende todas las palabras del glosario." },
  { id: "todos", emoji: "🐝", nombre: "Abeja de Bacon", desc: "Completa las 14 estaciones." },
  { id: "examen", emoji: "🎓", nombre: "Fellow de la Royal Society", desc: "Logra 80 % o más en el examen final." }
];

const FUENTES = [
  { t: "Bacon, Novum Organum, texto latino e inglés (Logic Museum).", u: "https://www.logicmuseum.com/authors/baconfrancis/novumorganum-I-1-68.htm" },
  { t: "Hobbes, Leviatán, cap. XIII (Internet Modern History Sourcebook, Universidad de Fordham).", u: "https://sourcebooks.web.fordham.edu/mod/hobbes-lev13.asp" },
  { t: "Locke, Ensayo sobre el entendimiento humano, extractos (Hanover College).", u: "https://history.hanover.edu/courses/excerpts/161locke.html" },
  { t: "Locke, Segundo tratado sobre el gobierno civil, cap. II (marxists.org).", u: "https://www.marxists.org/reference/subject/politics/locke/ch02.htm" },
  { t: "Newton, Escolio general (1713), texto latino (isaacnewton.ca).", u: "https://isaacnewton.ca/wp-content/uploads/2013/06/newton-general-scholium-1713-latin-text-letter-size.pdf" },
  { t: "Berkeley, Principios del conocimiento humano (CELT, University College Cork).", u: "https://celt.ucc.ie/published/E710001-001/text004.html" },
  { t: "Hume Texts Online, ed. P. Millican y A. Coventry (Tratado e Investigación).", u: "https://davidhume.org/" },
  { t: "Margaret Cavendish, Observations upon Experimental Philosophy, ed. E. O'Neill, Cambridge University Press, 2001." },
  { t: "R. Held et al., «The newly sighted fail to match seen with felt», Nature Neuroscience 14 (2011)." },
  { t: "Stanford Encyclopedia of Philosophy: Bacon, Hobbes, Locke, Berkeley, Hume, Margaret Cavendish, Molyneux's Problem.", u: "https://plato.stanford.edu/" }
];

/* ---------------------- Glosario: latín e inglés ---------------------- */
const GLOSARIO = [
  { o: "experientia", l: "la", t: "experientia", lee: "ex-pe-RIEN-ti-a", lit: "Prueba, ensayo", def: "Para los empiristas, la fuente de todo conocimiento: lo que nos llega por los sentidos y por la reflexión.", ref: "Locke, Ensayo II 1 2", hoy: "«Tener experiencia» en un trabajo.", deriv: ["experiencia", "experimento", "experto"], quien: "experimento" },
  { o: "inductio", l: "la", t: "inductiō", lee: "in-DUC-ti-o", lit: "Conducir hacia", def: "Razonamiento que va de casos particulares a una ley general.", ref: "Bacon, Novum Organum", hoy: "«Todos los cisnes que he visto son blancos…» (¡hasta que ves uno negro!).", deriv: ["inducción", "inductivo"], quien: "experimento" },
  { o: "idola", l: "la", t: "īdōla", lee: "I-do-la", lit: "Imágenes, fantasmas", def: "Prejuicios que deforman la mente: de la tribu, de la caverna, del foro y del teatro.", ref: "Bacon, Novum Organum I 39", hoy: "Los sesgos cognitivos de la psicología.", deriv: ["ídolo", "idolatría"], quien: "experimento" },
  { o: "experimentum crucis", l: "la", t: "experīmentum crucis", lee: "ex-pe-ri-MEN-tum CRU-cis", lit: "Experimento de la cruz (de la encrucijada)", def: "Experimento decisivo que permite elegir entre dos hipótesis. Bacon habló de «instancias de la cruz»; Newton usó la expresión para su experimento con prismas.", ref: "Bacon, Novum Organum II 36; Newton (1672)", hoy: "La «prueba de fuego» de una teoría.", deriv: ["crucial"], quien: "experimento" },
  { o: "hypothesis", l: "la", t: "hypothesis", lee: "i-PO-te-sis", lit: "Lo que se pone debajo (del griego)", def: "Suposición que se propone para explicar algo. Newton desconfiaba de las hipótesis que no se deducen de los fenómenos.", ref: "Newton, Escolio general (1713)", hoy: "La hipótesis de tu informe de laboratorio.", deriv: ["hipótesis", "hipotético"], quien: "experimento" },
  { o: "Leviathan", l: "en", t: "Leviathan", lee: "le-VÁI-a-zan", lit: "Monstruo marino de la Biblia (Job 41)", def: "Para Hobbes, el Estado: un «hombre artificial» poderoso formado por todos los ciudadanos.", ref: "Hobbes, Leviatán (1651)", hoy: "Se usa para hablar de un Estado demasiado grande o poderoso.", deriv: ["leviatán"], quien: "poder" },
  { o: "state of nature", l: "en", t: "state of nature", lee: "STÉIT ov NÉI-cher", lit: "Estado de naturaleza", def: "Situación hipotética de los seres humanos sin gobierno. Para Hobbes, guerra; para Locke, libertad bajo la ley natural.", ref: "Hobbes, Leviatán XIII; Locke, Segundo tratado II", hoy: "Las películas de «fin del mundo» imaginan un estado de naturaleza.", deriv: [], quien: "poder" },
  { o: "consent", l: "en", t: "consent", lee: "kon-SÉNT", lit: "Sentir con, estar de acuerdo", def: "El acuerdo de los gobernados, que da legitimidad al poder según Locke.", ref: "Locke, Segundo tratado VIII", hoy: "El consentimiento informado en medicina; el voto.", deriv: ["consentimiento", "consenso"], quien: "poder" },
  { o: "toleration", l: "en", t: "toleration", lee: "to-le-RÉI-shon", lit: "Soportar, aguantar", def: "No perseguir a quien tiene otra religión u opinión. Locke la defendió para varias confesiones cristianas (aunque no la extendió a todos).", ref: "Locke, Carta sobre la tolerancia (1689)", hoy: "Artículos 18 y 19 de la Constitución colombiana.", deriv: ["tolerancia", "tolerar"], quien: "poder" },
  { o: "tabula rasa", l: "la", t: "tabula rāsa", lee: "TA-bu-la RA-sa", lit: "Tablilla raspada (de cera, sin escribir)", def: "La mente al nacer, sin ideas innatas, antes de que la experiencia escriba en ella.", ref: "Aristóteles, Sobre el alma III 4; Locke, Ensayo II 1 2 («white paper»)", hoy: "«Hacer tabla rasa»: empezar de cero.", deriv: ["raso", "rasar"], quien: "mente" },
  { o: "sensation", l: "en", t: "sensation", lee: "sen-SÉI-shon", lit: "Sensación", def: "Primera fuente de ideas para Locke: lo que recibimos por los sentidos.", ref: "Locke, Ensayo II 1 3", hoy: "«Causar sensación»: impresionar.", deriv: ["sensación", "sensible", "sentido"], quien: "mente" },
  { o: "reflection", l: "en", t: "reflection", lee: "ri-FLÉK-shon", lit: "Doblarse hacia atrás", def: "Segunda fuente de ideas para Locke: la mente observando sus propias operaciones.", ref: "Locke, Ensayo II 1 4", hoy: "Reflexionar antes de responder.", deriv: ["reflexión", "reflejo"], quien: "mente" },
  { o: "primary qualities", l: "en", t: "primary qualities", lee: "PRÁI-ma-ri KUÓ-li-tis", lit: "Cualidades primarias", def: "Solidez, extensión, figura, movimiento y número: están en los objetos.", ref: "Locke, Ensayo II 8 9", hoy: "Lo que mide una regla o una balanza.", deriv: [], quien: "mente" },
  { o: "secondary qualities", l: "en", t: "secondary qualities", lee: "SÉ-kon-da-ri KUÓ-li-tis", lit: "Cualidades secundarias", def: "Color, sonido, sabor, olor y temperatura: dependen de quien percibe.", ref: "Locke, Ensayo II 8 10", hoy: "El famoso vestido azul o dorado de internet.", deriv: [], quien: "mente" },
  { o: "esse est percipi", l: "la", t: "esse est percipī", lee: "E-se est PER-ci-pi", lit: "Ser es ser percibido", def: "Tesis de Berkeley: las cosas sensibles existen en cuanto son percibidas.", ref: "Berkeley, Principios § 3", hoy: "«Si no está en redes, no existe» (versión moderna y exagerada 😅).", deriv: ["percibir", "percepción"], quien: "mente" },
  { o: "impression", l: "en", t: "impression", lee: "im-PRÉ-shon", lit: "Huella, sello", def: "Para Hume, percepción viva y fuerte (sensación, emoción).", ref: "Hume, Investigación E 2.3", hoy: "«Me dio una buena impresión».", deriv: ["impresión", "imprimir"], quien: "hume" },
  { o: "custom", l: "en", t: "custom", lee: "KÁS-tom", lit: "Costumbre", def: "Hábito de la mente que, tras la repetición, nos hace esperar el efecto al ver la causa.", ref: "Hume, Investigación E 5.6", hoy: "Las rutinas que haces sin pensar.", deriv: ["costumbre", "acostumbrar"], quien: "hume" },
  { o: "bundle", l: "en", t: "bundle", lee: "BÁN-dol", lit: "Haz, manojo", def: "El yo según Hume: un haz de percepciones en movimiento.", ref: "Hume, Tratado T 1.4.6.4", hoy: "Un «combo» o paquete de cosas distintas.", deriv: [], quien: "hume" },
  { o: "sympathy", l: "en", t: "sympathy", lee: "SÍM-pa-zi", lit: "Sentir con (del griego)", def: "Para Hume, la capacidad de compartir los sentimientos de otros; base de la moral.", ref: "Hume, Tratado T 2.1.11", hoy: "Lo que hoy llamamos empatía.", deriv: ["simpatía", "simpático"], quien: "hume" },
  { o: "ought", l: "en", t: "ought", lee: "OT", lit: "Debe, debería", def: "El «deber ser». Hume advirtió que no se deduce del «es».", ref: "Hume, Tratado T 3.1.1.27", hoy: "«Siempre ha sido así» no prueba que «debe ser así».", deriv: [], quien: "hume" },
  { o: "scepticism", l: "en", t: "scepticism", lee: "SKÉP-ti-si-sm", lit: "Examinar (del griego sképsis)", def: "Actitud de duda ante las pretensiones de la razón. El de Hume es moderado: dudar sin dejar de vivir.", ref: "Hume, Investigación, sección 12", hoy: "Ser escéptico ante una publicidad milagrosa.", deriv: ["escepticismo", "escéptico"], quien: "hume" }
];
