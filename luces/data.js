/* ==========================================================================
   LUCES · La Ilustración (siglo XVIII) — contenidos
   --------------------------------------------------------------------------
   Textos cotejados (fuente en línea indicada en cada nota):
   · Montesquieu, Del espíritu de las leyes XI 6: Wikisource francés (ed. 1777).
   · Voltaire, Tratado sobre la tolerancia, «Oración a Dios» (1763): mediterranees.net.
   · Rousseau, Contrato social (1762): CUHK; Discurso sobre la desigualdad (1755),
     edición en PDF del texto francés; Emilio I (1762): Wikisource (ed. 1852).
   · Beccaria, De los delitos y las penas (1764): LiberLiber.
   · Adam Smith, La riqueza de las naciones I 2 (1776): marxists.org.
   · Olympe de Gouges, Declaración de los derechos de la mujer (1791): texto
     publicado por un liceo de la Academia de Amiens.
   · Mary Wollstonecraft, Vindicación de los derechos de la mujer IV (1792): marxists.org.
   · Nariño, traducción de los Derechos del Hombre (1793-94): Archivo de Bogotá.
   Lo que no pudimos cotejar se da como RESUMEN en español (l: "es").
   Las traducciones son versiones didácticas propias.
   ========================================================================== */

const SECCIONES = {
  razon:      { nombre: "La luz de la razón", color: "#ffcf6b", lema: "¡Atrévete a saber!" },
  poder:      { nombre: "Contra el poder sin límites", color: "#f4a6b8", lema: "Que el poder frene al poder" },
  naturaleza: { nombre: "Naturaleza, sociedad y mercado", color: "#9fd8c4", lema: "El hombre nace libre…" },
  derechos:   { nombre: "Derechos para todos", color: "#b9a7e8", lema: "¿De verdad para todos?" }
};

const PARADAS = [
  /* ============================ LA LUZ DE LA RAZÓN ============================ */
  {
    id: "enciclopedia", seccion: "razon", quien: "Denis Diderot", nombre: "Diderot y la Enciclopedia", orig: "Encyclopédie", l: "fr", emoji: "📚",
    fechas: "1713 – 1784", lema: "Reunir todo el saber",
    bio: [
      "Denis Diderot nació en Langres (Francia), hijo de un cuchillero. Estudió en París y vivió de traducciones y encargos. En 1749 pasó varios meses preso en el castillo de Vincennes por un libro sobre los ciegos que ponía en duda las pruebas tradicionales de la existencia de Dios.",
      "Con el matemático Jean le Rond d'Alembert dirigió la Enciclopedia o Diccionario razonado de las ciencias, las artes y los oficios (1751-1772): 17 tomos de texto y 11 de láminas, escritos por más de cien colaboradores. Fue prohibida y perseguida varias veces; Diderot siguió casi solo cuando d'Alembert se retiró.",
      "La Enciclopedia tenía una idea revolucionaria: los oficios de artesanos y trabajadores (tejer, imprimir, fabricar alfileres) merecían tanto respeto como la teología. Sus láminas mostraban talleres y máquinas con todo detalle. Y sus referencias cruzadas escondían críticas: el artículo «Antropófagos» remitía, con ironía, a artículos religiosos."
    ],
    ideas: [
      "Ilustración: confiar en la razón y en la crítica para salir de la ignorancia, la superstición y la tiranía.",
      "Saber para todos: reunir y difundir el conocimiento para que cualquiera pueda usarlo.",
      "Dignidad del trabajo: las artes mecánicas y los oficios son conocimiento tan valioso como las ciencias.",
      "Crítica política: en el artículo «Autoridad política», Diderot afirma que ningún hombre recibió de la naturaleza el derecho de mandar a los demás."
    ],
    frases: [
      { o: "Autorité politique", l: "es", es: "Ningún hombre ha recibido de la naturaleza el derecho de mandar a los demás. La libertad es un regalo del cielo, y cada individuo de la misma especie tiene derecho a gozar de ella en cuanto goza de razón.", ref: "Diderot, Enciclopedia, artículo «Autoridad política» (1751) (resumen)", nota: "Versión cercana al comienzo del artículo, cotejada solo con una traducción inglesa (Liberty Fund). No cotejamos aquí el texto francés." },
      { o: "Encyclopédie, article «Encyclopédie»", l: "es", es: "El fin de una enciclopedia es reunir los conocimientos dispersos sobre la tierra, exponer su sistema a los hombres con quienes vivimos y transmitirlo a quienes vendrán después de nosotros.", ref: "Diderot, Enciclopedia, artículo «Enciclopedia» (1755) (resumen)", nota: "Resumen fiel del propósito que Diderot declara. No cotejamos aquí el texto." }
    ],
    videos: [],
    curiosidad: "Cuando Diderot necesitó dinero para la dote de su hija, la emperatriz Catalina II de Rusia le compró su biblioteca… y le pidió que se la siguiera guardando en París, pagándole además un sueldo como «bibliotecario» de sus propios libros. En 1773 Diderot viajó a San Petersburgo para conversar con ella.",
    reflexion: "Wikipedia es una enciclopedia hecha por miles de personas, como la de Diderot. ¿En qué se parecen y en qué se diferencian? ¿Quién decide hoy qué saber es «digno» de entrar en una enciclopedia?",
    quiz: [
      { p: "¿Qué era la Enciclopedia de Diderot y d'Alembert?", o: ["Un diccionario razonado de ciencias, artes y oficios", "Una novela", "Un periódico", "Una Biblia ilustrada"], r: 0, e: "17 tomos de texto y 11 de láminas." },
      { p: "¿Qué tenía de revolucionario incluir los oficios?", o: ["Daba dignidad al trabajo manual y técnico", "Nada", "Que eran secretos", "Que se vendían caros"], r: 0, e: "Las láminas mostraban talleres y máquinas." },
      { p: "¿Por qué estuvo preso Diderot en 1749?", o: ["Por un libro que ponía en duda pruebas tradicionales de la existencia de Dios", "Por robar", "Por deudas", "Por espía"], r: 0, e: "Carta sobre los ciegos." },
      { p: "¿Qué dice el artículo «Autoridad política»?", o: ["Que nadie recibió de la naturaleza el derecho de mandar a los demás", "Que el rey es divino", "Que hay que obedecer siempre", "Nada sobre política"], r: 0, e: "Una crítica al absolutismo." },
      { p: "¿Qué emperatriz compró la biblioteca de Diderot?", o: ["Catalina II de Rusia", "María Antonieta", "Isabel I", "María Teresa"], r: 0, e: "Y lo nombró su bibliotecario." }
    ]
  },
  {
    id: "voltaire", seccion: "razon", quien: "Voltaire", nombre: "Voltaire y la tolerancia", orig: "Traité sur la tolérance", l: "fr", emoji: "🪶",
    fechas: "1694 – 1778", lema: "¡Aplastad al infame!",
    bio: [
      "François-Marie Arouet, conocido como Voltaire, nació en París. Su ingenio le trajo fama… y problemas: estuvo preso dos veces en la Bastilla y pasó dos años exiliado en Inglaterra (1726-1728), donde admiró la libertad de prensa, a Newton y a Locke. Lo contó en sus Cartas filosóficas (1734), que fueron quemadas en París.",
      "En 1762, en Toulouse, el comerciante protestante Jean Calas fue torturado y ejecutado, acusado sin pruebas de matar a su hijo para impedir que se hiciera católico. Voltaire, desde su casa de Ferney, cerca de Ginebra, investigó el caso, movilizó a la opinión pública y escribió el Tratado sobre la tolerancia (1763). En 1765, Calas fue declarado inocente.",
      "Voltaire luchó con sátira y humor contra el fanatismo y la intolerancia, a los que llamaba «el infame». Su novela Cándido (1759) se burla del optimismo de Leibniz y termina con un consejo: hay que cultivar nuestro jardín. Escribió más de veinte mil cartas."
    ],
    ideas: [
      "Tolerancia: aceptar que otros piensen y crean distinto, sin perseguirlos.",
      "Contra el fanatismo: la violencia en nombre de la religión es el peor enemigo de la razón.",
      "Opinión pública: con escritos y campañas se puede corregir una injusticia del poder.",
      "Deísmo: Voltaire creía en un Dios creador, pero rechazaba los dogmas y las iglesias que persiguen."
    ],
    frases: [
      { o: "Tu ne nous as point donné un cœur pour nous haïr, et des mains pour nous égorger", l: "fr", es: "No nos diste un corazón para odiarnos, ni manos para degollarnos.", ref: "Voltaire, Tratado sobre la tolerancia, cap. XXIII, «Oración a Dios» (1763)", nota: "Cotejado con el texto publicado en mediterranees.net. La oración se dirige a un Dios de todos los seres humanos.", autor: "Voltaire" },
      { o: "il faut cultiver notre jardin", l: "fr", es: "Hay que cultivar nuestro jardín.", ref: "Voltaire, Cándido (1759), última línea", nota: "Lectura estándar, citadísima; no la cotejamos aquí con una edición en línea. Tras tantas desgracias, Cándido propone trabajar y hacer algo útil en lugar de especular." }
    ],
    videos: [],
    curiosidad: "La frase «No estoy de acuerdo con lo que dices, pero defenderé hasta la muerte tu derecho a decirlo» casi siempre se atribuye a Voltaire… pero él nunca la escribió. La inventó en 1906 la escritora inglesa Evelyn Beatrice Hall para resumir su actitud. ¡Verifica siempre las citas! Aquí aplicamos esa regla.",
    reflexion: "Voltaire defendió a un hombre de otra religión condenado injustamente. ¿Conoces un caso de alguien juzgado por su religión, su origen o su forma de pensar? ¿Qué podrías hacer tú, con la razón y la palabra, frente a una injusticia así?",
    quiz: [
      { p: "¿Qué caso llevó a Voltaire a escribir el Tratado sobre la tolerancia?", o: ["El de Jean Calas, protestante ejecutado sin pruebas", "El de Galileo", "El de Sócrates", "El de Juana de Arco"], r: 0, e: "Toulouse, 1762." },
      { p: "¿A qué llamaba Voltaire «el infame»?", o: ["Al fanatismo y la intolerancia", "Al rey", "A Rousseau", "A los ingleses"], r: 0, e: "«¡Écrasez l'infâme!»." },
      { p: "¿Cómo termina Cándido?", o: ["«Hay que cultivar nuestro jardín»", "«Todo está bien»", "«Pienso, luego existo»", "«Fin»"], r: 0, e: "Una invitación a la acción útil." },
      { p: "¿Quién escribió realmente «defenderé hasta la muerte tu derecho a decirlo»?", o: ["Evelyn Beatrice Hall, en 1906, resumiendo a Voltaire", "Voltaire", "Rousseau", "Diderot"], r: 0, e: "Una cita falsa muy famosa." },
      { p: "¿Qué admiró Voltaire en Inglaterra?", o: ["La libertad de prensa, Newton y Locke", "La comida", "El clima", "Al rey absoluto"], r: 0, e: "Cartas filosóficas (1734)." }
    ]
  },
  {
    id: "chatelet", seccion: "razon", quien: "Émilie du Châtelet", nombre: "Émilie du Châtelet traduce a Newton", orig: "Principes mathématiques", l: "fr", emoji: "⚛️",
    fechas: "1706 – 1749", lema: "La física también es cosa de mujeres",
    bio: [
      "Gabrielle Émilie Le Tonnelier de Breteuil, marquesa du Châtelet, nació en París. Su padre le permitió estudiar latín, matemáticas y ciencias. De adulta, para entrar a un café donde se reunían los científicos (y al que no se admitían mujeres), se vistió de hombre.",
      "En su castillo de Cirey, junto a Voltaire, montó un laboratorio y una biblioteca enormes. Escribió las Instituciones de física (1740), donde intentó unir a Newton con ideas de Leibniz, y defendió que la energía de un cuerpo en movimiento depende del cuadrado de su velocidad (lo que hoy llamamos energía cinética, ½ mv²), apoyándose en los experimentos de Willem 's Gravesande.",
      "Su gran obra fue la traducción al francés, con comentarios, de los Principia de Newton. La terminó días antes de morir, en 1749, tras dar a luz. Se publicó años después y sigue siendo la traducción francesa de referencia."
    ],
    ideas: [
      "Ciencia y filosofía: la física necesita principios filosóficos (como el de razón suficiente) además de experimentos.",
      "Energía: la «fuerza viva» de un cuerpo es proporcional a mv², no a mv.",
      "Traducir es crear: sus comentarios explicaban y actualizaban a Newton para el público francés.",
      "Educación de las mujeres: denunció que se las excluyera del saber."
    ],
    frases: [
      { o: "Préface de la Fable des abeilles", l: "es", es: "Si yo fuera rey, repararía un abuso que deja fuera, por así decirlo, a la mitad del género humano: haría participar a las mujeres en todos los derechos de la humanidad, y sobre todo en los del espíritu.", ref: "Émilie du Châtelet, prefacio a su traducción de La fábula de las abejas de Mandeville (c. 1735) (resumen)", nota: "Paráfrasis fiel de su pasaje más citado. No cotejamos aquí el manuscrito francés." },
      { o: "Institutions de physique", l: "es", es: "La fuerza de un cuerpo en movimiento es proporcional a su masa por el cuadrado de su velocidad.", ref: "Émilie du Châtelet, Instituciones de física, cap. XXI (1740) (resumen)", nota: "Resumen de su tesis sobre la «fuerza viva», que anticipa la idea de energía cinética." }
    ],
    videos: [],
    curiosidad: "Voltaire escribió de ella que era «un gran hombre cuyo único defecto fue ser mujer». Hoy nos parece un elogio torpe, pero muestra lo difícil que era para su época reconocer a una mujer científica. Un cráter de Venus y un asteroide llevan su nombre.",
    reflexion: "Émilie tuvo que vestirse de hombre para entrar a un café científico. ¿Hay hoy espacios (carreras, deportes, oficios) donde todavía cuesta que entren las mujeres? ¿Qué harías para cambiarlo?",
    quiz: [
      { p: "¿Qué tradujo Émilie du Châtelet?", o: ["Los Principia de Newton", "La Biblia", "El Quijote", "La Ilíada"], r: 0, e: "Sigue siendo la traducción francesa de referencia." },
      { p: "¿Qué defendió sobre la «fuerza viva»?", o: ["Que es proporcional a mv²", "Que no existe", "Que es mv", "Que depende del color"], r: 0, e: "Lo que hoy llamamos energía cinética." },
      { p: "¿Qué hizo para entrar a un café de científicos?", o: ["Vestirse de hombre", "Pagar más", "Escribir una carta", "Nada"], r: 0, e: "No se admitían mujeres." },
      { p: "¿Con quién vivió y trabajó en Cirey?", o: ["Con Voltaire", "Con Rousseau", "Con Kant", "Con Newton"], r: 0, e: "Montaron un laboratorio." },
      { p: "¿Qué dijo «si yo fuera rey»?", o: ["Que haría participar a las mujeres en los derechos del espíritu", "Que bajaría impuestos", "Que haría una guerra", "Nada"], r: 0, e: "Prefacio a La fábula de las abejas." }
    ]
  },
  {
    id: "condorcet", seccion: "razon", quien: "Condorcet", nombre: "Condorcet y el progreso", orig: "Esquisse d'un tableau historique", l: "fr", emoji: "📈",
    fechas: "1743 – 1794", lema: "La humanidad puede perfeccionarse",
    bio: [
      "Nicolas de Caritat, marqués de Condorcet, nació en Ribemont (Francia). Fue un matemático brillante, secretario de la Academia de Ciencias y colaborador de la Enciclopedia. Estudió matemáticamente las votaciones y descubrió que, con tres opciones, la mayoría puede «preferir» A sobre B, B sobre C… ¡y C sobre A! Es la «paradoja de Condorcet».",
      "Durante la Revolución francesa defendió causas muy adelantadas: la abolición de la esclavitud, el derecho de las mujeres a la ciudadanía (1790) y un plan de educación pública, gratuita y laica para todos (1792).",
      "Perseguido durante el Terror, se escondió en París y allí escribió el Bosquejo de un cuadro histórico de los progresos del espíritu humano: una obra optimista que confiaba en el progreso de la ciencia, la igualdad y la moral. Fue arrestado en marzo de 1794 y apareció muerto en su celda dos días después. El libro se publicó en 1795."
    ],
    ideas: [
      "Progreso: la humanidad avanza gracias a la razón, la ciencia y la educación, y ese avance no tiene un límite fijo.",
      "Educación pública: instruir a todos los ciudadanos es la base de la libertad y la igualdad.",
      "Igualdad: Condorcet defendió los derechos de las mujeres y de las personas esclavizadas.",
      "Matemática social: aplicar el cálculo a las votaciones y a las decisiones colectivas."
    ],
    frases: [
      { o: "Esquisse, dixième époque", l: "es", es: "Nuestras esperanzas sobre el estado futuro de la especie humana se reducen a tres puntos: la destrucción de la desigualdad entre las naciones, el progreso de la igualdad dentro de un mismo pueblo y el perfeccionamiento real del ser humano.", ref: "Condorcet, Bosquejo de un cuadro histórico…, décima época (1795) (resumen)", nota: "Resumen fiel del comienzo de la décima época. No cotejamos aquí el texto francés." },
      { o: "Sur l'admission des femmes au droit de cité", l: "es", es: "O ningún individuo de la especie humana tiene verdaderos derechos, o todos tienen los mismos; y quien vota contra el derecho de otro, por su religión, su color o su sexo, abjura de los suyos.", ref: "Condorcet, Sobre la admisión de las mujeres al derecho de ciudadanía (1790) (resumen)", nota: "Paráfrasis fiel de su argumento central. No cotejamos aquí el texto francés." }
    ],
    videos: [],
    curiosidad: "La paradoja de Condorcet sigue viva: muestra que no existe un sistema de votación perfecto. En el siglo XX, el economista Kenneth Arrow la generalizó en un famoso teorema que le ayudó a ganar el Premio Nobel de Economía en 1972.",
    reflexion: "Condorcet creía que la humanidad progresa gracias a la educación. ¿Crees que el mundo de hoy es mejor que el de hace 200 años? ¿En qué sí y en qué no? ¿El progreso de la tecnología trae siempre progreso moral?",
    quiz: [
      { p: "¿Qué defendió Condorcet durante la Revolución?", o: ["Abolición de la esclavitud, derechos de las mujeres y educación pública", "La monarquía absoluta", "La guerra", "Nada"], r: 0, e: "Causas muy adelantadas para su época." },
      { p: "¿Qué es la paradoja de Condorcet?", o: ["Que la mayoría puede tener preferencias circulares (A>B, B>C, C>A)", "Que nadie vota", "Que el progreso es imposible", "Un juego de cartas"], r: 0, e: "No hay sistema de votación perfecto." },
      { p: "¿Dónde escribió el Bosquejo… de los progresos del espíritu humano?", o: ["Escondido durante el Terror", "En la Bastilla", "En América", "En la universidad"], r: 0, e: "Se publicó en 1795, tras su muerte." },
      { p: "¿Cuáles son las tres esperanzas de Condorcet?", o: ["Igualdad entre naciones, igualdad dentro de cada pueblo y perfeccionamiento humano", "Riqueza, fama y poder", "Guerra, paz y comercio", "Ninguna"], r: 0, e: "Décima época del Bosquejo." },
      { p: "¿Qué economista generalizó la paradoja en el siglo XX?", o: ["Kenneth Arrow", "Adam Smith", "Karl Marx", "Keynes"], r: 0, e: "Premio Nobel de Economía en 1972." }
    ]
  },

  /* ============================ CONTRA EL PODER SIN LÍMITES ============================ */
  {
    id: "montesquieu", seccion: "poder", quien: "Montesquieu", nombre: "Montesquieu y los tres poderes", orig: "De l'esprit des lois", l: "fr", emoji: "⚖️",
    fechas: "1689 – 1755", lema: "Que el poder frene al poder",
    bio: [
      "Charles-Louis de Secondat, barón de Montesquieu, nació en el castillo de La Brède, cerca de Burdeos, donde fue magistrado del Parlamento (un tribunal). Se hizo famoso con las Cartas persas (1721): dos viajeros persas describen con ironía las costumbres de los franceses, que de pronto parecen absurdas.",
      "Viajó por Europa y vivió casi dos años en Inglaterra (1729-1731), cuyo sistema político estudió con atención. Durante veinte años preparó Del espíritu de las leyes (1748), que compara las leyes de muchos pueblos y explica cómo dependen del clima, la religión, la economía y las costumbres.",
      "Su idea más influyente: para que haya libertad, el poder no puede estar concentrado. Hay que separar el poder legislativo (que hace las leyes), el ejecutivo (que las ejecuta) y el judicial (que juzga), de modo que cada uno limite a los otros. La Constitución de Estados Unidos (1787) y casi todas las constituciones modernas siguen esta idea."
    ],
    ideas: [
      "Separación de poderes: legislativo, ejecutivo y judicial, en manos distintas.",
      "Frenos y contrapesos: «que el poder frene al poder», porque todo el que tiene poder tiende a abusar de él.",
      "Espíritu de las leyes: las leyes deben adaptarse a cada pueblo, su clima, su historia y sus costumbres.",
      "En Colombia: el artículo 113 de la Constitución establece las ramas legislativa, ejecutiva y judicial, y órganos autónomos de control."
    ],
    frases: [
      { o: "Il n'y a point encore de liberté, si la puissance de juger n'est pas séparée de la puissance législative & de l'exécutrice.", l: "fr", es: "Tampoco hay libertad si el poder de juzgar no está separado del poder legislativo y del ejecutivo.", ref: "Montesquieu, Del espíritu de las leyes XI, cap. 6", nota: "Cotejado con Wikisource (edición de 1777).", autor: "Montesquieu" },
      { o: "Tout seroit perdu, si le même homme, ou le même corps des principaux, ou des nobles, ou du peuple, exerçoient ces trois pouvoirs", l: "fr", es: "Todo estaría perdido si el mismo hombre, o el mismo cuerpo de los principales, de los nobles o del pueblo, ejerciera estos tres poderes…", ref: "Montesquieu, Del espíritu de las leyes XI, cap. 6", nota: "Cotejado con la misma fuente. «Seroit» es la ortografía antigua de «serait».", autor: "Montesquieu" },
      { o: "le pouvoir arrête le pouvoir", l: "es", es: "Para que no se pueda abusar del poder, es preciso que, por la disposición de las cosas, el poder frene al poder.", ref: "Montesquieu, Del espíritu de las leyes XI, cap. 4 (resumen)", nota: "Fórmula célebre; no pudimos abrir la página de este capítulo para cotejarla, así que la damos como resumen." }
    ],
    videos: [],
    curiosidad: "Montesquieu pasaba muchas horas en su biblioteca de La Brède, que todavía existe. Al final de su vida estaba casi ciego y dictaba a secretarios. Su libro fue incluido en 1751 en el Índice de libros prohibidos de la Iglesia católica… y aun así se convirtió en uno de los más leídos del siglo.",
    reflexion: "Imagina que en tu colegio una sola persona hiciera las reglas, las aplicara y juzgara a quien las rompe. ¿Qué podría salir mal? ¿Qué «contrapesos» existen en tu colegio (consejo estudiantil, personero, comité de convivencia)?",
    quiz: [
      { p: "¿Cuáles son los tres poderes de Montesquieu?", o: ["Legislativo, ejecutivo y judicial", "Rey, nobleza y clero", "Ejército, policía y jueces", "Norte, centro y sur"], r: 0, e: "Del espíritu de las leyes XI 6." },
      { p: "¿Por qué hay que separarlos?", o: ["Porque si se concentran, desaparece la libertad", "Por comodidad", "Para gastar más", "No hay que separarlos"], r: 0, e: "«Todo estaría perdido»." },
      { p: "¿Qué país estudió Montesquieu como modelo?", o: ["Inglaterra", "Rusia", "China", "España"], r: 0, e: "Vivió allí casi dos años." },
      { p: "¿De qué se burlan las Cartas persas?", o: ["De las costumbres francesas, vistas por extranjeros", "De Persia", "De la ciencia", "De los animales"], r: 0, e: "Ver lo propio con ojos ajenos." },
      { p: "¿Qué artículo de la Constitución colombiana recoge las ramas del poder?", o: ["El artículo 113", "El artículo 1", "El artículo 79", "El artículo 300"], r: 0, e: "Legislativa, ejecutiva y judicial." }
    ]
  },
  {
    id: "contrato", seccion: "poder", quien: "Jean-Jacques Rousseau", nombre: "Rousseau y el contrato social", orig: "Du contrat social", l: "fr", emoji: "🤝",
    fechas: "Contrato social, 1762", lema: "El hombre nace libre…",
    bio: [
      "Jean-Jacques Rousseau nació en Ginebra, hijo de un relojero; su madre murió a los pocos días. Tuvo una juventud errante: fue aprendiz, lacayo, secretario y profesor de música. En 1762 publicó El contrato social, que empieza con una frase explosiva.",
      "Rousseau busca una forma de asociación en la que cada uno, uniéndose a todos, siga obedeciéndose solo a sí mismo y quede tan libre como antes. La respuesta es el pacto social: todos ponemos en común nuestra persona bajo la dirección de la voluntad general.",
      "La voluntad general no es la suma de los caprichos de cada uno, sino lo que quiere el pueblo cuando busca el bien común. El pueblo es soberano y la ley debe ser expresión de esa voluntad. Sus ideas inspiraron a los revolucionarios franceses y a muchos próceres de la independencia americana."
    ],
    ideas: [
      "Soberanía popular: el poder legítimo pertenece al pueblo, no al rey.",
      "Voluntad general: lo que el pueblo quiere cuando piensa en el bien común (distinta de la «voluntad de todos», suma de intereses privados).",
      "Libertad como autonomía: obedecer la ley que uno mismo se ha dado es ser libre.",
      "En Colombia: «La soberanía reside exclusivamente en el pueblo, del cual emana el poder público» (artículo 3 de la Constitución)."
    ],
    frases: [
      { o: "L'homme est né libre, et partout il est dans les fers.", l: "fr", es: "El hombre ha nacido libre, y en todas partes está encadenado.", ref: "Rousseau, El contrato social I, cap. 1", nota: "Cotejado con el texto francés en el sitio de la Universidad China de Hong Kong (CUHK).", autor: "Rousseau" },
      { o: "Chacun de nous met en commun sa personne et toute sa puissance sous la suprême direction de la volonté générale;", l: "fr", es: "Cada uno de nosotros pone en común su persona y todo su poder bajo la suprema dirección de la voluntad general…", ref: "Rousseau, El contrato social I, cap. 6", nota: "Cotejado con la misma fuente. Sigue: «…y recibimos a cada miembro como parte indivisible del todo».", autor: "Rousseau" }
    ],
    videos: [{ id: "M8Pp56ARKe4", titulo: "Rousseau: política y filosofía", canal: "El Edén de los Cínicos", idioma: "Español" }],
    curiosidad: "Antonio Nariño y otros próceres neogranadinos leyeron a Rousseau a escondidas, porque sus libros estaban prohibidos en los dominios españoles. Simón Bolívar lo admiraba, y su maestro Simón Rodríguez lo educó siguiendo ideas del Emilio.",
    reflexion: "Rousseau distingue la «voluntad general» (el bien común) de la «voluntad de todos» (la suma de intereses). Piensa en una decisión de tu curso. ¿Votaron pensando en el bien de todos o cada uno en lo suyo? ¿Qué cambiaría?",
    quiz: [
      { p: "¿Cómo empieza El contrato social?", o: ["«El hombre ha nacido libre, y en todas partes está encadenado»", "«Pienso, luego existo»", "«Todo está bien»", "«En un lugar de la Mancha»"], r: 0, e: "Libro I, cap. 1." },
      { p: "¿Qué es la voluntad general?", o: ["Lo que quiere el pueblo cuando busca el bien común", "Lo que quiere el rey", "La suma de caprichos", "La opinión del más fuerte"], r: 0, e: "No es la «voluntad de todos»." },
      { p: "¿Quién es soberano para Rousseau?", o: ["El pueblo", "El rey", "La Iglesia", "Los ricos"], r: 0, e: "Soberanía popular." },
      { p: "¿Qué artículo de la Constitución colombiana dice que la soberanía reside en el pueblo?", o: ["El artículo 3", "El artículo 113", "El artículo 20", "El artículo 1"], r: 0, e: "«…del cual emana el poder público»." },
      { p: "¿Qué es ser libre para Rousseau?", o: ["Obedecer la ley que uno mismo se ha dado", "Hacer lo que quiera", "No tener leyes", "Ser rico"], r: 0, e: "La libertad como autonomía." }
    ]
  },
  {
    id: "beccaria", seccion: "poder", quien: "Cesare Beccaria", nombre: "Beccaria contra la tortura", orig: "Dei delitti e delle pene", l: "it", emoji: "⛓️",
    fechas: "1738 – 1794", lema: "La certeza de la pena, no su crueldad",
    bio: [
      "Cesare Beccaria nació en Milán. Con solo 26 años, animado por sus amigos de la «Academia de los puños», publicó sin su nombre De los delitos y las penas (1764). El librito causó sensación en toda Europa y se tradujo enseguida al francés, con comentarios de Voltaire.",
      "En su época, las penas eran crueles y arbitrarias: se torturaba para obtener confesiones y se ejecutaba por delitos menores. Beccaria propuso algo nuevo: las leyes deben buscar «la máxima felicidad repartida entre el mayor número», y las penas solo se justifican si son necesarias para proteger a la sociedad.",
      "Se opuso a la tortura, que castiga antes de probar la culpa y hace que el fuerte resista y el débil inocente confiese. Y argumentó contra la pena de muerte: lo que frena los delitos no es la crueldad de las penas, sino la certeza de que se aplicarán. En 1786, el Gran Ducado de Toscana fue el primer Estado moderno en abolir la pena de muerte."
    ],
    ideas: [
      "Legalidad: solo las leyes pueden fijar los delitos y las penas, y deben ser claras y públicas.",
      "Proporcionalidad: la pena debe corresponder al daño causado.",
      "Contra la tortura y la pena de muerte: son crueles, inútiles y peligrosas para los inocentes.",
      "Prevención: es mejor prevenir los delitos (con educación y buenas leyes) que castigarlos. En Colombia, el artículo 11 de la Constitución prohíbe la pena de muerte, y el 12, la tortura."
    ],
    frases: [
      { o: "La massima felicità divisa nel maggior numero", l: "it", es: "La máxima felicidad repartida entre el mayor número.", ref: "Beccaria, De los delitos y las penas, Introducción (1764)", nota: "Cotejado con la edición de LiberLiber. Bentham retomará esta idea en el utilitarismo.", autor: "Beccaria" },
      { o: "Uno dei più gran freni dei delitti non è la crudeltà delle pene, ma l'infallibilità di esse.", l: "it", es: "Uno de los mayores frenos de los delitos no es la crueldad de las penas, sino su infalibilidad.", ref: "Beccaria, De los delitos y las penas, «Dulzura de las penas»", nota: "Cotejado con la edición de LiberLiber. Es decir: la seguridad de que habrá castigo disuade más que su dureza.", autor: "Beccaria" }
    ],
    videos: [],
    curiosidad: "Colombia abolió la pena de muerte en 1910 (Acto Legislativo n.º 3), mucho antes que muchos países europeos. Beccaria, por cierto, fue abuelo del gran escritor italiano Alessandro Manzoni.",
    reflexion: "Beccaria dice que lo que evita los delitos no es la crueldad del castigo, sino la certeza de que habrá castigo. ¿Estás de acuerdo? Piensa en las normas de tu colegio o en las de tránsito: ¿funcionan más las multas altas o la seguridad de que habrá sanción (con debido proceso)?",
    quiz: [
      { p: "¿Qué frena más los delitos según Beccaria?", o: ["La certeza de la pena", "La crueldad de la pena", "La suerte", "Nada"], r: 0, e: "«…non è la crudeltà delle pene, ma l'infallibilità di esse»." },
      { p: "¿Qué buscan las leyes según Beccaria?", o: ["La máxima felicidad repartida entre el mayor número", "El placer del rey", "La venganza", "El miedo"], r: 0, e: "Introducción." },
      { p: "¿Por qué rechazaba la tortura?", o: ["Castiga antes de probar la culpa y hace confesar a inocentes débiles", "Por ser cara", "Porque era aburrida", "No la rechazaba"], r: 0, e: "El fuerte resiste; el débil inocente confiesa." },
      { p: "¿Qué Estado abolió primero la pena de muerte, en 1786?", o: ["El Gran Ducado de Toscana", "Francia", "Inglaterra", "España"], r: 0, e: "Bajo Leopoldo de Habsburgo-Lorena." },
      { p: "¿En qué año abolió Colombia la pena de muerte?", o: ["1910", "1991", "1819", "1886"], r: 0, e: "Acto Legislativo n.º 3 de 1910; hoy, artículo 11 de la Constitución." }
    ]
  },

  /* ============================ NATURALEZA, SOCIEDAD Y MERCADO ============================ */
  {
    id: "desigualdad", seccion: "naturaleza", quien: "Jean-Jacques Rousseau", nombre: "¿De dónde viene la desigualdad?", orig: "Discours sur l'inégalité", l: "fr", emoji: "🌲",
    fechas: "1755", lema: "«Esto es mío»",
    bio: [
      "En 1749, caminando hacia Vincennes para visitar a su amigo Diderot en la cárcel, Rousseau leyó que la Academia de Dijon convocaba un concurso: ¿el progreso de las ciencias y las artes ha mejorado las costumbres? Sintió una especie de iluminación. Respondió que no, y ganó el premio con su primer Discurso (1750).",
      "En 1755 publicó el Discurso sobre el origen y los fundamentos de la desigualdad entre los hombres. Imagina al ser humano en el estado de naturaleza: libre, independiente, movido por el amor de sí y por la piedad ante el sufrimiento ajeno. No es malo ni bueno en sentido moral: simplemente no conoce la ambición ni la envidia.",
      "La desigualdad nació con la propiedad privada: cuando alguien cercó un terreno y dijo «esto es mío», y otros fueron tan ingenuos como para creerle. Desde entonces vinieron la competencia, la envidia, la dependencia de unos frente a otros y leyes que protegían a los ricos."
    ],
    ideas: [
      "El «buen salvaje» (expresión que Rousseau no usa): el ser humano natural no es malvado; la sociedad mal organizada lo corrompe.",
      "Piedad natural: un sentimiento que nos hace sufrir al ver sufrir a otros.",
      "Propiedad y desigualdad: la propiedad privada está en el origen de la desigualdad social.",
      "Amor propio: en sociedad empezamos a vivir de la mirada de los otros, comparándonos (¡como en las redes!)."
    ],
    frases: [
      { o: "Le premier qui, ayant enclos un terrain, s'avisa de dire : Ceci est à moi, et trouva des gens assez simples pour le croire, fut le vrai fondateur de la société civile.", l: "fr", es: "El primero que, habiendo cercado un terreno, se le ocurrió decir «esto es mío», y encontró gente lo bastante ingenua para creerle, fue el verdadero fundador de la sociedad civil.", ref: "Rousseau, Discurso sobre la desigualdad, segunda parte (1755)", nota: "Cotejado con una edición del texto francés en PDF.", autor: "Rousseau" },
      { o: "vous êtes perdus, si vous oubliez que les fruits sont à tous, et que la terre n'est à personne.", l: "fr", es: "…estáis perdidos si olvidáis que los frutos son de todos y que la tierra no es de nadie.", ref: "Rousseau, Discurso sobre la desigualdad, segunda parte", nota: "Cotejado con la misma fuente. Es lo que alguien debió gritar al primer propietario.", autor: "Rousseau" }
    ],
    videos: [{ id: "M8Pp56ARKe4", titulo: "Rousseau: política y filosofía", canal: "El Edén de los Cínicos", idioma: "Español" }],
    curiosidad: "Voltaire le respondió con ironía, en una carta de 1755, que leyendo su libro daban ganas de caminar en cuatro patas, pero que él había perdido esa costumbre hacía más de sesenta años. Los dos genios de la Ilustración terminaron enemistados.",
    reflexion: "Rousseau dice que en sociedad vivimos pendientes de la mirada de los demás y nos comparamos sin parar. ¿Pasa eso en las redes sociales? ¿Cómo se relaciona con la desigualdad y la envidia?",
    quiz: [
      { p: "¿Dónde nace la desigualdad según Rousseau?", o: ["En la propiedad privada", "En la naturaleza", "En la música", "En el clima"], r: 0, e: "«Esto es mío»." },
      { p: "¿Cómo es el ser humano en el estado de naturaleza?", o: ["Libre, independiente y con piedad natural", "Malvado y violento", "Rico", "Esclavo"], r: 0, e: "La sociedad mal organizada lo corrompe." },
      { p: "¿Qué es la piedad natural?", o: ["Sufrir al ver sufrir a otros", "Ir a misa", "Tener miedo", "Ser rico"], r: 0, e: "Un sentimiento anterior a la razón." },
      { p: "¿Qué le respondió Voltaire con ironía?", o: ["Que daban ganas de caminar en cuatro patas", "Que tenía toda la razón", "Que lo invitaba a cenar", "Nada"], r: 0, e: "Carta de 1755." },
      { p: "¿Usó Rousseau la expresión «buen salvaje»?", o: ["No: se le atribuye, pero no la usa", "Sí, muchas veces", "Solo en el Emilio", "Es el título del libro"], r: 0, e: "Otro caso de cita atribuida." }
    ]
  },
  {
    id: "emilio", seccion: "naturaleza", quien: "Jean-Jacques Rousseau", nombre: "Emilio: educar según la naturaleza", orig: "Émile, ou De l'éducation", l: "fr", emoji: "🌱",
    fechas: "Emilio, 1762", lema: "Dejar madurar la infancia",
    bio: [
      "En 1762, el mismo año del Contrato social, Rousseau publicó Emilio, o De la educación. Cuenta cómo un preceptor educa a un niño imaginario, Emilio, desde el nacimiento hasta la edad adulta. El libro fue condenado y quemado en París y en Ginebra, y Rousseau tuvo que huir.",
      "Su idea central: el niño no es un adulto pequeño. Cada edad tiene su propia manera de ver, pensar y sentir. Antes de los libros, el niño debe aprender con el cuerpo, los sentidos y la experiencia directa: observar, preguntar, equivocarse y descubrir por sí mismo.",
      "Rousseau quería formar una persona libre, que piense por su cuenta y no dependa de la opinión ajena. Pero el libro V, dedicado a Sofía, la futura esposa de Emilio, propone para ella una educación limitada a agradar y servir al hombre. Mary Wollstonecraft le respondería con dureza."
    ],
    ideas: [
      "Educación natural: respetar el desarrollo propio de cada etapa de la infancia.",
      "Aprender haciendo: la experiencia directa vale más que la memorización.",
      "Educación negativa: al principio, más que enseñar verdades, proteger al niño del vicio y del error.",
      "Contradicciones: Rousseau entregó a sus cinco hijos a un hospicio, y su modelo para Sofía es profundamente desigual. Pensar críticamente incluye ver esto."
    ],
    frases: [
      { o: "Tout est bien sortant des mains de l'Auteur des choses, tout dégénère entre les mains de l'homme.", l: "fr", es: "Todo está bien al salir de las manos del Autor de las cosas; todo degenera en las manos del hombre.", ref: "Rousseau, Emilio, libro I (primera frase)", nota: "Cotejado con Wikisource (edición de 1852).", autor: "Rousseau" },
      { o: "Émile, livre II", l: "es", es: "La naturaleza quiere que los niños sean niños antes de ser hombres. Si queremos pervertir este orden, produciremos frutos precoces, sin madurez ni sabor.", ref: "Rousseau, Emilio, libro II (resumen)", nota: "Paráfrasis fiel de un pasaje célebre. No cotejamos aquí el texto francés." }
    ],
    videos: [],
    curiosidad: "Se cuenta que Kant, tan puntual que los vecinos de Königsberg ajustaban sus relojes con sus paseos, solo se saltó su caminata diaria por quedarse leyendo el Emilio. La anécdota circula desde el siglo XIX y no está probada, pero Kant sí tenía un retrato de Rousseau en su estudio.",
    reflexion: "Rousseau dice que hay que aprender haciendo, no solo memorizando. ¿Qué es lo que mejor has aprendido en tu vida? ¿Lo aprendiste con un libro, con un profesor o haciéndolo tú mismo?",
    quiz: [
      { p: "¿Qué dice la primera frase del Emilio?", o: ["Que todo está bien al salir de las manos de Dios y degenera en las del hombre", "Que el hombre es malo", "Que la escuela es perfecta", "Nada"], r: 0, e: "Libro I." },
      { p: "¿Qué idea central tiene el Emilio?", o: ["El niño no es un adulto pequeño: cada edad tiene su forma de pensar", "Los niños deben trabajar", "Hay que memorizarlo todo", "Los niños no aprenden"], r: 0, e: "Educación natural." },
      { p: "¿Qué pasó con el libro?", o: ["Fue quemado en París y Ginebra", "Fue un premio", "Nadie lo leyó", "Se perdió"], r: 0, e: "Rousseau tuvo que huir." },
      { p: "¿Qué crítica se hace al libro V, sobre Sofía?", o: ["Que propone para la mujer una educación limitada a agradar al hombre", "Que es muy corto", "Que no tiene personajes", "Ninguna"], r: 0, e: "Wollstonecraft lo criticó duramente." },
      { p: "¿Qué hizo Rousseau con sus propios hijos?", o: ["Los entregó a un hospicio", "Los educó como a Emilio", "No tuvo hijos", "Los envió a Ginebra"], r: 0, e: "Una contradicción que él mismo confesó." }
    ]
  },
  {
    id: "smith", seccion: "naturaleza", quien: "Adam Smith", nombre: "Adam Smith: simpatía y mercado", orig: "The Wealth of Nations", l: "en", emoji: "🥖",
    fechas: "1723 – 1790", lema: "No de la benevolencia del panadero",
    bio: [
      "Adam Smith nació en Kirkcaldy (Escocia) y fue profesor de filosofía moral en la Universidad de Glasgow. Amigo íntimo de Hume, primero escribió un libro de ética: La teoría de los sentimientos morales (1759), donde explica la moral por la simpatía y por la figura del «espectador imparcial», una especie de juez interior que mira nuestras acciones desde fuera.",
      "En 1776 publicó La riqueza de las naciones, que lo convirtió en el padre de la economía moderna. Allí explica cómo la división del trabajo multiplica la producción: en una fábrica de alfileres, diez obreros especializados hacen miles de alfileres al día, mientras uno solo apenas haría unos pocos.",
      "Smith observó que en el mercado no esperamos la cena de la benevolencia del carnicero o del panadero, sino de su propio interés; y que, buscando su interés, cada uno puede contribuir sin querer al bien de todos, «guiado por una mano invisible». Pero también advirtió contra los monopolios y los comerciantes que conspiran contra el público, y defendió la educación pública para los trabajadores."
    ],
    ideas: [
      "Simpatía y espectador imparcial: la moral nace de ponernos en el lugar del otro.",
      "División del trabajo: especializarse aumenta la productividad.",
      "Mano invisible: el interés propio, en un mercado con reglas y competencia, puede producir beneficios no buscados para la sociedad. La expresión aparece solo una vez en La riqueza de las naciones.",
      "No es «egoísmo total»: Smith critica los monopolios y pide que el Estado garantice justicia, defensa, obras públicas y educación."
    ],
    frases: [
      { o: "It is not from the benevolence of the butcher, the brewer, or the baker that we expect our dinner, but from their regard to their own interest.", l: "en", es: "No esperamos nuestra cena de la benevolencia del carnicero, del cervecero o del panadero, sino de su preocupación por su propio interés.", ref: "Adam Smith, La riqueza de las naciones I, cap. 2 (1776)", nota: "Cotejado con el texto publicado en marxists.org.", autor: "Smith" },
      { o: "The Theory of Moral Sentiments I 1 1", l: "es", es: "Por egoísta que se suponga al hombre, hay evidentemente en su naturaleza algunos principios que lo hacen interesarse por la suerte de los otros, y que le hacen necesaria su felicidad, aunque no obtenga de ella nada más que el placer de verla.", ref: "Adam Smith, La teoría de los sentimientos morales, primera frase (1759) (resumen)", nota: "Paráfrasis fiel de la primera frase del libro. No cotejamos aquí el texto inglés." }
    ],
    videos: [],
    curiosidad: "A Smith le gustaba caminar distraído, pensando. Se cuenta que una vez, absorto en una conversación, metió pan con mantequilla en la tetera y luego dijo que era el peor té que había probado. Su cara aparece en el billete de 20 libras del Banco de Inglaterra de 2007, junto a la fábrica de alfileres.",
    reflexion: "Smith escribió un libro sobre la simpatía y otro sobre el interés propio. ¿Se contradicen? ¿Puede una sociedad funcionar solo con interés propio? ¿Qué pasa cuando no hay reglas ni competencia (por ejemplo, un monopolio)?",
    quiz: [
      { p: "¿De qué esperamos la cena, según Smith?", o: ["Del interés propio del carnicero, el cervecero y el panadero", "De su benevolencia", "Del rey", "De la suerte"], r: 0, e: "La riqueza de las naciones I 2." },
      { p: "¿Qué ejemplo usa Smith para explicar la división del trabajo?", o: ["Una fábrica de alfileres", "Un barco", "Un ejército", "Una iglesia"], r: 0, e: "Diez obreros, miles de alfileres." },
      { p: "¿Qué es el «espectador imparcial»?", o: ["Un juez interior que mira nuestras acciones desde fuera", "Un árbitro de fútbol", "Un espía", "Un actor"], r: 0, e: "La teoría de los sentimientos morales." },
      { p: "¿Cuántas veces aparece «mano invisible» en La riqueza de las naciones?", o: ["Una sola vez", "En cada página", "Nunca", "Cien veces"], r: 0, e: "Libro IV, cap. 2." },
      { p: "¿Qué criticaba también Smith?", o: ["Los monopolios y los comerciantes que conspiran contra el público", "La educación pública", "La simpatía", "El trabajo"], r: 0, e: "No era un defensor del «egoísmo sin reglas»." }
    ]
  },

  /* ============================ DERECHOS PARA TODOS ============================ */
  {
    id: "gouges", seccion: "derechos", quien: "Olympe de Gouges", nombre: "Olympe de Gouges: la mujer nace libre", orig: "Déclaration des droits de la femme", l: "fr", emoji: "✊",
    fechas: "1748 – 1793", lema: "Mujer, ¡despierta!",
    bio: [
      "Marie Gouze, que firmó como Olympe de Gouges, nació en Montauban, en el sur de Francia. Viuda muy joven, se fue a París y se hizo dramaturga. Una de sus obras denunciaba la esclavitud de los africanos en las colonias francesas, y por eso sufrió ataques de los comerciantes de esclavos.",
      "En 1789, la Revolución proclamó la Declaración de los Derechos del Hombre y del Ciudadano. Pero esos derechos eran, en la práctica, solo para los hombres. En 1791, Olympe publicó la Declaración de los Derechos de la Mujer y de la Ciudadana: copió los 17 artículos de la de 1789, cambiando «hombre» por «mujer» o añadiendo «la mujer y el hombre».",
      "Defendió el divorcio, los derechos de los hijos nacidos fuera del matrimonio y la igualdad política. Por criticar a Robespierre y al Terror fue arrestada y guillotinada el 3 de noviembre de 1793. Había escrito que si la mujer tiene derecho a subir al cadalso, también debe tener el de subir a la tribuna."
    ],
    ideas: [
      "Igualdad de derechos: la mujer nace libre e igual al hombre en derechos.",
      "Crítica de la falsa universalidad: los «derechos del hombre» excluían a la mitad de la humanidad.",
      "Ciudadanía plena: derecho a votar, a participar en política y a hablar en público.",
      "Contra la esclavitud: su lucha incluía a las personas esclavizadas en las colonias."
    ],
    frases: [
      { o: "La Femme naît libre et demeure égale à l'homme en droits.", l: "fr", es: "La mujer nace libre y permanece igual al hombre en derechos.", ref: "Olympe de Gouges, Declaración de los Derechos de la Mujer y de la Ciudadana, art. 1 (1791)", nota: "Cotejado con el texto publicado por un liceo de la Academia de Amiens. Compárala con el art. 1 de 1789: «Los hombres nacen y permanecen libres e iguales en derechos».", autor: "Gouges" },
      { o: "la femme a le droit de monter sur l'échafaud ; elle doit avoir également celui de monter à la Tribune", l: "fr", es: "…la mujer tiene derecho a subir al cadalso; debe tener igualmente el de subir a la tribuna.", ref: "Olympe de Gouges, Declaración…, art. 10", nota: "Cotejado con la misma fuente. Dos años después fue guillotinada.", autor: "Gouges" },
      { o: "Femme, réveille-toi ; le tocsin de la raison se fait entendre dans tout l'univers ; reconnais tes droits.", l: "fr", es: "Mujer, despierta: el toque a rebato de la razón se hace oír en todo el universo; reconoce tus derechos.", ref: "Olympe de Gouges, Declaración…, epílogo", nota: "Cotejado con la misma fuente. El «tocsin» es la campana que llama a la gente en caso de peligro.", autor: "Gouges" }
    ],
    videos: [],
    curiosidad: "Durante casi dos siglos, Olympe de Gouges fue casi olvidada. Hoy hay escuelas, calles y una sala de la Asamblea Nacional francesa con su nombre, y en 2016 se colocó su busto en ese edificio. Las mujeres francesas pudieron votar recién en 1944; en Colombia, en 1957.",
    reflexion: "Olympe vio que los «derechos del hombre» dejaban fuera a las mujeres. ¿Hay hoy derechos que, en la práctica, no son para todos? Piensa en grupos que todavía luchan por ser incluidos de verdad.",
    quiz: [
      { p: "¿Qué hizo Olympe de Gouges en 1791?", o: ["Publicó la Declaración de los Derechos de la Mujer y de la Ciudadana", "Fue reina", "Escribió una novela de amor", "Viajó a América"], r: 0, e: "Respondió a la Declaración de 1789." },
      { p: "¿Qué dice su artículo 1?", o: ["La mujer nace libre y permanece igual al hombre en derechos", "La mujer debe obedecer", "Solo los hombres votan", "Nada"], r: 0, e: "Copia y corrige el de 1789." },
      { p: "¿Qué otra injusticia denunció en su teatro?", o: ["La esclavitud en las colonias", "Los impuestos", "La comida", "El clima"], r: 0, e: "Sufrió ataques por ello." },
      { p: "¿Qué le pasó en 1793?", o: ["Fue guillotinada por criticar al Terror", "Fue elegida diputada", "Huyó a Inglaterra", "Se hizo monja"], r: 0, e: "El 3 de noviembre de 1793." },
      { p: "¿En qué año votaron las mujeres en Colombia por primera vez?", o: ["1957", "1810", "1991", "1886"], r: 0, e: "En el plebiscito del 1 de diciembre de 1957." }
    ]
  },
  {
    id: "wollstonecraft", seccion: "derechos", quien: "Mary Wollstonecraft", nombre: "Mary Wollstonecraft: poder sobre sí mismas", orig: "A Vindication of the Rights of Woman", l: "en", emoji: "🖋️",
    fechas: "1759 – 1797", lema: "Educar a las mujeres como seres racionales",
    bio: [
      "Mary Wollstonecraft nació en Londres. Su padre era violento y despilfarrador, y ella tuvo que ganarse la vida muy joven: fue dama de compañía, fundó una escuela, fue institutriz y luego escritora y traductora profesional, algo muy raro para una mujer.",
      "En 1790 defendió la Revolución francesa en Vindicación de los derechos del hombre. Dos años después publicó su obra más famosa: Vindicación de los derechos de la mujer (1792). Allí sostiene que las mujeres no son inferiores por naturaleza: parecen «frívolas» o «débiles» porque se las educa solo para agradar a los hombres.",
      "Discute directamente con Rousseau y su Sofía del Emilio. Rousseau decía que, si se educa a las mujeres como a los hombres, tendrán menos poder sobre ellos. Wollstonecraft responde que no quiere que las mujeres tengan poder sobre los hombres, sino sobre sí mismas. Murió en 1797, días después de dar a luz a su hija Mary, la futura autora de Frankenstein."
    ],
    ideas: [
      "Las mujeres son seres racionales: su supuesta inferioridad es efecto de la educación, no de la naturaleza.",
      "Educación igual: niñas y niños deberían estudiar juntos, en escuelas públicas.",
      "Autonomía: el objetivo no es dominar a los hombres, sino gobernarse a sí mismas.",
      "Crítica a Rousseau: la razón ilustrada debe ser coherente y aplicarse también a las mujeres."
    ],
    frases: [
      { o: "I do not wish them to have power over men; but over themselves.", l: "en", es: "No deseo que tengan poder sobre los hombres, sino sobre sí mismas.", ref: "Mary Wollstonecraft, Vindicación de los derechos de la mujer, cap. IV (1792)", nota: "Cotejado con el texto publicado en marxists.org. Responde a una frase de Rousseau que cita justo antes.", autor: "Wollstonecraft" },
      { o: "Educate women like men, says Rousseau, and the more they resemble our sex the less power will they have over us.", l: "en", es: "«Educad a las mujeres como a los hombres —dice Rousseau— y cuanto más se parezcan a nuestro sexo, menos poder tendrán sobre nosotros».", ref: "Mary Wollstonecraft, Vindicación…, cap. IV, citando a Rousseau", nota: "Cotejado con la misma fuente. Es la frase de Rousseau a la que Wollstonecraft responde (sin las comillas internas del original).", autor: "Wollstonecraft" }
    ],
    videos: [],
    curiosidad: "Mary Wollstonecraft dedicó su libro a Talleyrand, político francés que había presentado un plan de educación que dejaba a las niñas en casa. Su hija, Mary Shelley, escribió Frankenstein (1818) a los 20 años: una de las primeras novelas de ciencia ficción, sobre los límites de la ciencia y la responsabilidad del creador.",
    reflexion: "Wollstonecraft dice que muchas «diferencias naturales» entre hombres y mujeres son en realidad efecto de la educación. ¿Qué cosas se esperan de una niña y de un niño desde pequeños? ¿Son naturales o aprendidas?",
    quiz: [
      { p: "¿Por qué parecen «débiles» las mujeres según Wollstonecraft?", o: ["Por una educación pensada solo para agradar a los hombres", "Por naturaleza", "Por el clima", "No lo dice"], r: 0, e: "Vindicación de los derechos de la mujer (1792)." },
      { p: "¿Qué poder quiere Wollstonecraft para las mujeres?", o: ["Poder sobre sí mismas", "Poder sobre los hombres", "Ningún poder", "El trono"], r: 0, e: "Cap. IV." },
      { p: "¿Con qué filósofo discute directamente?", o: ["Rousseau", "Kant", "Hume", "Platón"], r: 0, e: "Sobre la Sofía del Emilio." },
      { p: "¿Qué propone para la educación?", o: ["Que niñas y niños estudien juntos en escuelas públicas", "Que las niñas no estudien", "Solo educación en casa", "Nada"], r: 0, e: "Educación igual." },
      { p: "¿Quién fue su hija?", o: ["Mary Shelley, autora de Frankenstein", "Jane Austen", "Olympe de Gouges", "Marie Curie"], r: 0, e: "Nació en 1797." }
    ]
  },
  {
    id: "narino", seccion: "derechos", quien: "Antonio Nariño", nombre: "Nariño imprime los derechos en Santafé", orig: "Los Derechos del Hombre", l: "es", emoji: "🖨️",
    fechas: "1765 – 1823", lema: "La Ilustración llega a la Nueva Granada",
    bio: [
      "Antonio Nariño nació en Santafé de Bogotá. Fue comerciante, funcionario y lector apasionado: reunió una de las mejores bibliotecas del virreinato, con libros prohibidos de Montesquieu, Rousseau, Voltaire y la Enciclopedia. En su casa organizaba tertulias donde se discutían las nuevas ideas.",
      "A finales de 1793 o comienzos de 1794, tradujo del francés la Declaración de los Derechos del Hombre y del Ciudadano de 1789 y la imprimió en secreto en su «Imprenta Patriótica». Se calcula que hizo menos de cien ejemplares, y casi todos fueron destruidos. No se conserva ninguno de los originales.",
      "Fue descubierto, encarcelado y condenado a diez años de presidio en África, con la confiscación de sus bienes. Escapó en España, siguió conspirando y pasó muchos años en prisión. Durante la independencia fue presidente del Estado de Cundinamarca y general. Se le llama «el Precursor»."
    ],
    ideas: [
      "Circulación de las ideas: la Ilustración europea viajó a América en libros prohibidos, tertulias y traducciones.",
      "Derechos universales: libertad, igualdad, propiedad, seguridad y resistencia a la opresión, ahora en español y en Santafé.",
      "Precio de pensar: traducir un texto podía costar la cárcel y la ruina.",
      "Herencia: la Constitución de 1991 reconoce derechos fundamentales (título II) que tienen raíces en estas declaraciones."
    ],
    frases: [
      { o: "Artículo 1º Los hombres nacen y permanecen libres e iguales en derechos.", l: "es", es: "Artículo 1.º Los hombres nacen y permanecen libres e iguales en derechos.", ref: "Los Derechos del Hombre y del Ciudadano, trad. de Antonio Nariño (Santafé, 1793-1794), art. 1", nota: "Texto según la edición del Archivo de Bogotá, que advierte que no se conserva ningún ejemplar original de la impresión de Nariño.", autor: "Nariño" },
      { o: "Déclaration de 1789, article 2", l: "es", es: "El fin de toda asociación política es la conservación de los derechos naturales e imprescriptibles del hombre: la libertad, la propiedad, la seguridad y la resistencia a la opresión.", ref: "Declaración de los Derechos del Hombre y del Ciudadano (1789), art. 2 (resumen)", nota: "Traducción didáctica del artículo 2. No cotejamos aquí el texto francés ni la versión de Nariño." }
    ],
    videos: [],
    curiosidad: "En su defensa ante los jueces, Nariño argumentó con astucia que esas mismas ideas ya circulaban impresas en libros y periódicos autorizados en España. Su abogado, José Antonio Ricaurte, también terminó preso por defenderlo. El juicio de Nariño es una de las grandes historias del derecho colombiano.",
    reflexion: "Nariño arriesgó su libertad por traducir e imprimir una página de derechos. ¿Qué derechos de los que hoy tienes te parecen «normales» pero costaron mucho conseguir? ¿Qué harías si te prohibieran leer o compartir un texto?",
    quiz: [
      { p: "¿Qué tradujo e imprimió Nariño?", o: ["La Declaración de los Derechos del Hombre y del Ciudadano", "El Quijote", "La Biblia", "El Contrato social completo"], r: 0, e: "A finales de 1793 o comienzos de 1794." },
      { p: "¿Cómo se llamaba su imprenta?", o: ["Imprenta Patriótica", "Imprenta Real", "Gaceta de Santafé", "Imprenta del Rey"], r: 0, e: "Montada en Santafé." },
      { p: "¿Qué le pasó por imprimir los derechos?", o: ["Fue encarcelado y condenado a presidio en África", "Lo premiaron", "Lo nombraron virrey", "Nada"], r: 0, e: "Escapó en España." },
      { p: "¿Se conservan ejemplares originales de su impresión?", o: ["No, ninguno", "Sí, miles", "Solo en París", "Sí, en el Museo Nacional"], r: 0, e: "Casi todos fueron destruidos." },
      { p: "¿Cómo se le llama a Nariño en la historia de Colombia?", o: ["El Precursor", "El Libertador", "El Sabio", "El Hombre de las Leyes"], r: 0, e: "Precursor de la independencia." }
    ]
  },
  {
    id: "expedicion", seccion: "derechos", quien: "José Celestino Mutis y Francisco José de Caldas", nombre: "La Expedición Botánica y el sabio Caldas", orig: "Real Expedición Botánica", l: "es", emoji: "🌿",
    fechas: "1783 – 1816", lema: "Conocer nuestra propia tierra",
    bio: [
      "José Celestino Mutis, médico y sacerdote nacido en Cádiz, llegó a Santafé en 1761. Enseñó en el Colegio del Rosario las ideas de Copérnico y Newton, lo que le trajo problemas con la Inquisición. En 1783 empezó a dirigir la Real Expedición Botánica del Nuevo Reino de Granada, que estudió plantas, animales y recursos naturales durante más de treinta años.",
      "Los pintores de la Expedición, muchos de ellos jóvenes de la región, dibujaron miles de láminas de plantas, que hoy se conservan en el Real Jardín Botánico de Madrid. Mutis estudió la quina, contra la malaria, e impulsó el Observatorio Astronómico de Santafé (1803).",
      "Francisco José de Caldas, nacido en Popayán, fue uno de sus discípulos más brillantes. Midió alturas con un método propio basado en la temperatura a la que hierve el agua, levantó mapas, estudió la distribución de las plantas según la altura y publicó el Semanario del Nuevo Reino de Granada (1808-1810). Apoyó la independencia y fue fusilado en Bogotá en 1816."
    ],
    ideas: [
      "Ciencia ilustrada en América: observar, medir y clasificar la naturaleza propia, no solo copiar lo europeo.",
      "Utilidad del saber: conocer la quina, los suelos y los climas para mejorar la vida y la economía.",
      "Ciencia y nación: los científicos de la Expedición formaron una generación que luego impulsó la independencia.",
      "Hoy: Colombia es uno de los países con mayor biodiversidad del mundo; la Expedición fue el primer gran inventario de esa riqueza."
    ],
    frases: [
      { o: "Semanario del Nuevo Reino de Granada", l: "es", es: "El conocimiento de la geografía y de las producciones de nuestro país es la base de toda prosperidad; sin él, las riquezas que nos rodean permanecen inútiles.", ref: "Caldas, Semanario del Nuevo Reino de Granada (1808) (resumen)", nota: "Resumen fiel de la idea con que Caldas abre su estudio sobre la geografía del virreinato. No cotejamos aquí el texto original." },
      { o: "España no necesita sabios", l: "es", es: "«España no necesita sabios».", ref: "Frase atribuida al general Pablo Morillo (1816)", nota: "Según la tradición, la pronunció al negar el indulto a Caldas. No hay documento que la pruebe: es una frase atribuida." }
    ],
    videos: [],
    curiosidad: "Se cuenta que, camino del fusilamiento, Caldas dibujó en la pared una «O» larga y cortada: un «oh, larga y negra partida». La historia es tradición oral, no está documentada, pero muestra cómo el pueblo recordó al sabio. Hoy la Universidad Distrital de Bogotá lleva su nombre.",
    reflexion: "Mutis y Caldas querían conocer la naturaleza propia en lugar de solo repetir lo que venía de Europa. ¿Qué te gustaría investigar de tu región (una planta, un río, una costumbre)? ¿Qué método usarías?",
    quiz: [
      { p: "¿Qué fue la Real Expedición Botánica?", o: ["Un gran estudio científico de la naturaleza del Nuevo Reino de Granada", "Un viaje turístico", "Una guerra", "Una escuela de arte"], r: 0, e: "Desde 1783, dirigida por Mutis." },
      { p: "¿Dónde se conservan hoy las láminas de la Expedición?", o: ["En el Real Jardín Botánico de Madrid", "En el Museo del Louvre", "En la Casa de Nariño", "Se perdieron"], r: 0, e: "Miles de dibujos de plantas." },
      { p: "¿Qué método inventó Caldas para medir alturas?", o: ["Según la temperatura a la que hierve el agua", "Con cuerdas", "Mirando las nubes", "Con un barómetro de oro"], r: 0, e: "A más altura, el agua hierve a menor temperatura." },
      { p: "¿Qué planta estudió Mutis por sus usos contra la malaria?", o: ["La quina", "El café", "La papa", "El maíz"], r: 0, e: "De la quina se extrae la quinina." },
      { p: "¿Qué pasó con Caldas en 1816?", o: ["Fue fusilado en Bogotá", "Fue presidente", "Viajó a Europa", "Fundó una universidad"], r: 0, e: "Durante la reconquista española." }
    ]
  }
];

const CRONO = [
  { t: "Montesquieu publica las Cartas persas", a: 1721 }, { t: "Voltaire publica las Cartas filosóficas", a: 1734 },
  { t: "Émilie du Châtelet publica las Instituciones de física", a: 1740 }, { t: "Montesquieu publica Del espíritu de las leyes", a: 1748 },
  { t: "Sale el primer tomo de la Enciclopedia", a: 1751 }, { t: "Rousseau publica el Discurso sobre la desigualdad", a: 1755 },
  { t: "Smith publica La teoría de los sentimientos morales", a: 1759 }, { t: "Rousseau publica El contrato social y el Emilio", a: 1762 },
  { t: "Voltaire publica el Tratado sobre la tolerancia", a: 1763 }, { t: "Beccaria publica De los delitos y las penas", a: 1764 },
  { t: "Smith publica La riqueza de las naciones", a: 1776 }, { t: "Mutis empieza a dirigir la Expedición Botánica", a: 1783 },
  { t: "Declaración de los Derechos del Hombre y del Ciudadano", a: 1789 }, { t: "Olympe de Gouges publica la Declaración de los Derechos de la Mujer", a: 1791 },
  { t: "Mary Wollstonecraft publica la Vindicación de los derechos de la mujer", a: 1792 }, { t: "Nariño traduce los Derechos del Hombre en Santafé", a: 1793 }
];

/* ---------------- Mapa: la Europa de las Luces (y un puente a Santafé) ----------------
   Proyección simple: x = (lon+8)/22·100 ; y = (57.5−lat)/15.5·105 */
const LUGARES = [
  { n: "París", x: 47.0, y: 58.5, d: "Capital de las Luces: aquí se hizo la Enciclopedia, brillaron los salones y estalló la Revolución de 1789.", p: "enciclopedia" },
  { n: "Langres", x: 60.6, y: 65.3, d: "Ciudad natal de Diderot, hijo de un cuchillero.", p: "enciclopedia" },
  { n: "Ginebra", x: 64.3, y: 76.5, lado: "izq", d: "Rousseau nació aquí («ciudadano de Ginebra», firmaba). Voltaire vivió muy cerca, en Ferney, desde 1759.", p: "contrato" },
  { n: "Toulouse", x: 42.9, y: 94.2, d: "Aquí fue ejecutado Jean Calas en 1762. Voltaire lo defendió desde Ferney.", p: "voltaire" },
  { n: "Cirey", x: 58.9, y: 61.4, dy: -2.2, d: "El castillo de Émilie du Châtelet y Voltaire, con su laboratorio y su gran biblioteca.", p: "chatelet" },
  { n: "Ribemont", x: 52.1, y: 52.2, d: "Pueblo natal de Condorcet.", p: "condorcet" },
  { n: "La Brède", x: 34.0, y: 86.8, lado: "izq", d: "El castillo de Montesquieu, cerca de Burdeos, donde aún se conserva su biblioteca.", p: "montesquieu" },
  { n: "Milán", x: 78.1, y: 81.6, d: "Ciudad de Beccaria, donde escribió De los delitos y las penas (1764).", p: "beccaria" },
  { n: "Florencia", x: 87.5, y: 93.0, lado: "izq", d: "Capital del Gran Ducado de Toscana, el primer Estado moderno que abolió la pena de muerte (1786).", p: "beccaria" },
  { n: "Montauban", x: 42.5, y: 91.3, lado: "izq", dy: -1.4, d: "Ciudad natal de Olympe de Gouges.", p: "gouges" },
  { n: "Londres", x: 35.8, y: 40.6, d: "Ciudad de Mary Wollstonecraft. Voltaire vivió aquí su exilio (1726-1728).", p: "wollstonecraft" },
  { n: "Edimburgo", x: 21.9, y: 10.5, d: "Capital de la Ilustración escocesa: Hume y Adam Smith vivieron aquí. Smith nació muy cerca, en Kirkcaldy, al otro lado del estuario.", p: "smith" },
  { n: "Santafé de Bogotá", x: 2.5, y: 101.5, lado: "der", dy: -1.5, d: "A unos 8 600 km de París. Aquí Nariño imprimió los Derechos del Hombre (1793-94) y Mutis dirigió la Expedición Botánica desde 1783. Las ideas de las Luces cruzaron el océano en libros prohibidos.", p: "narino" },
];

const NIVELES = [
  { xp: 0, nombre: "Vela apagada" },
  { xp: 80, nombre: "Chispa" },
  { xp: 200, nombre: "Lector clandestino" },
  { xp: 380, nombre: "Contertulio" },
  { xp: 600, nombre: "Enciclopedista" },
  { xp: 880, nombre: "Ciudadano" },
  { xp: 1200, nombre: "Filósofo de salón" },
  { xp: 1600, nombre: "Precursor" },
  { xp: 2100, nombre: "Siglo de las Luces" }
];

const INSIGNIAS = [
  { id: "primer_paso", emoji: "🕯️", nombre: "Primera vela", desc: "Completa la estación de la Enciclopedia." },
  { id: "razon", emoji: "📚", nombre: "Enciclopedista", desc: "Completa Diderot, Voltaire, Émilie du Châtelet y Condorcet.", seccion: "razon" },
  { id: "poder", emoji: "⚖️", nombre: "Contrapeso", desc: "Completa Montesquieu, el contrato social y Beccaria.", seccion: "poder" },
  { id: "naturaleza", emoji: "🌲", nombre: "Paseante solitario", desc: "Completa las 3 estaciones de naturaleza y mercado.", seccion: "naturaleza" },
  { id: "derechos", emoji: "✊", nombre: "Derechos para todos", desc: "Completa Gouges, Wollstonecraft, Nariño y la Expedición.", seccion: "derechos" },
  { id: "poderes", emoji: "🏛️", nombre: "Tres ramas", desc: "Logra 80 % o más en «¿Qué poder es?»." },
  { id: "citas", emoji: "🕵️", nombre: "Cazador de citas falsas", desc: "Logra 80 % o más en «¿Cita real o falsa?»." },
  { id: "beccaria", emoji: "⛓️", nombre: "Penalista ilustrado", desc: "Logra 80 % o más en «Juicio ilustrado»." },
  { id: "salon", emoji: "🫖", nombre: "Anfitrión del salón", desc: "Logra 80 % o más en «Tertulia de las Luces»." },
  { id: "declaraciones", emoji: "📜", nombre: "Declarante", desc: "Logra 80 % o más en «1789 o 1791»." },
  { id: "revolucion", emoji: "🗓️", nombre: "Revolucionario", desc: "Ordena sin errores «La era de las revoluciones»." },
  { id: "botanica", emoji: "🌿", nombre: "Pintor de la Expedición", desc: "Logra 80 % o más en «Expedición Botánica»." },
  { id: "pensador", emoji: "🖋️", nombre: "Pluma ilustrada", desc: "Escribe 3 reflexiones." },
  { id: "quien", emoji: "🗣️", nombre: "Oído ilustrado", desc: "Acierta 8 de 10 en «¿Quién lo dijo?»." },
  { id: "cronos", emoji: "📅", nombre: "Cronista", desc: "Ordena una línea del tiempo sin errores." },
  { id: "lexico", emoji: "📖", nombre: "Diccionario razonado", desc: "Aprende todas las palabras del glosario." },
  { id: "todos", emoji: "💡", nombre: "Siglo de las Luces", desc: "Completa las 14 estaciones." },
  { id: "examen", emoji: "🎓", nombre: "Ciudadano ilustrado", desc: "Logra 80 % o más en el examen final." }
];

const FUENTES = [
  { t: "Montesquieu, De l'esprit des lois XI 6 (Wikisource, ed. 1777).", u: "https://fr.wikisource.org/wiki/Esprit_des_lois_(1777)/L11/C6" },
  { t: "Voltaire, «Prière à Dieu», Traité sur la tolérance (mediterranees.net).", u: "https://mediterranees.net/geographie/egypte/docs/Priere_Voltaire.pdf" },
  { t: "Rousseau, Du contrat social (CUHK).", u: "https://humanum.arts.cuhk.edu.hk/humftp/E-text/Rousseau/contract/jjr_cont.html" },
  { t: "Rousseau, Discours sur l'origine de l'inégalité (texto francés en PDF).", u: "https://kuai-sama.github.io/ACF/PDF/rousseau_discours_inegalite.pdf" },
  { t: "Rousseau, Émile, livre I (Wikisource, ed. 1852).", u: "https://fr.wikisource.org/wiki/%C3%89mile,_ou_De_l%E2%80%99%C3%A9ducation/%C3%89dition_1852/Livre_I" },
  { t: "Beccaria, Dei delitti e delle pene, ed. 1764 (LiberLiber).", u: "https://liberliber.classicistranieri.com/b/beccaria/dei_delitti_e_delle_pene_edizione_1764/pdf/beccaria_dei_delitti_e_delle_pene.pdf" },
  { t: "Adam Smith, The Wealth of Nations I 2 (marxists.org).", u: "https://www.marxists.org/reference/archive/smith-adam/works/wealth-of-nations/book01/ch02.htm" },
  { t: "Olympe de Gouges, Déclaration des droits de la femme et de la citoyenne (Academia de Amiens).", u: "https://charles-de-gaulle-compiegne.ac-amiens.fr/matieres/philosophie/guyon/doc/DDFC_1792.pdf" },
  { t: "Mary Wollstonecraft, A Vindication of the Rights of Woman, cap. IV (marxists.org).", u: "https://www.marxists.org/reference/archive/wollstonecraft-mary/1792/vindication-rights-woman/ch04.htm" },
  { t: "Archivo de Bogotá, Los Derechos del Hombre y del Ciudadano (edición conmemorativa).", u: "https://archivobogota.secretariageneral.gov.co/sites/default/files/documentos_secretaria_general/libro_derechos.pdf" },
  { t: "Stanford Encyclopedia of Philosophy: Enlightenment, Montesquieu, Rousseau, Voltaire, Condorcet, Émilie du Châtelet, Mary Wollstonecraft.", u: "https://plato.stanford.edu/" }
];

/* ---------------------- Glosario: francés, inglés, italiano ---------------------- */
const GLOSARIO = [
  { o: "Lumières", l: "fr", t: "Lumières", lee: "lu-MIER", lit: "Luces", def: "Movimiento intelectual del siglo XVIII que confía en la razón para criticar la superstición, la intolerancia y el poder absoluto.", ref: "Siglo de las Luces", hoy: "«Ilustrar»: iluminar, explicar.", deriv: ["ilustración", "lucidez"], quien: "razon" },
  { o: "philosophe", l: "fr", t: "philosophe", lee: "fi-lo-SOF", lit: "Filósofo", def: "En el XVIII, el intelectual comprometido que usa la razón para criticar y reformar la sociedad.", ref: "Enciclopedia, artículo «Philosophe»", hoy: "Un influencer… pero con argumentos 😉", deriv: [], quien: "razon" },
  { o: "encyclopédie", l: "fr", t: "encyclopédie", lee: "an-si-klo-pe-DÍ", lit: "Ciclo completo de la enseñanza (del griego)", def: "Obra que reúne y ordena todo el saber, con referencias cruzadas.", ref: "Diderot y d'Alembert (1751-1772)", hoy: "Wikipedia.", deriv: ["enciclopedia", "enciclopédico"], quien: "razon" },
  { o: "tolérance", l: "fr", t: "tolérance", lee: "to-le-RANS", lit: "Soportar", def: "Respetar a quienes piensan o creen distinto, sin perseguirlos.", ref: "Voltaire, Tratado sobre la tolerancia (1763)", hoy: "El 16 de noviembre es el Día Internacional para la Tolerancia (UNESCO).", deriv: ["tolerancia"], quien: "razon" },
  { o: "fanatisme", l: "fr", t: "fanatisme", lee: "fa-na-TISM", lit: "Inspirado por el templo (del latín fanum)", def: "Adhesión ciega y violenta a una idea, que no admite crítica.", ref: "Voltaire, Diccionario filosófico", hoy: "Las «barras bravas» o los extremismos.", deriv: ["fanático", "fan"], quien: "razon" },
  { o: "progrès", l: "fr", t: "progrès", lee: "pro-GRÉ", lit: "Avance", def: "Mejora continua de la humanidad gracias a la razón, la ciencia y la educación.", ref: "Condorcet, Bosquejo… (1795)", hoy: "¿Todo avance tecnológico es progreso?", deriv: ["progreso", "progresista"], quien: "razon" },
  { o: "séparation des pouvoirs", l: "fr", t: "séparation des pouvoirs", lee: "se-pa-ra-SIÓN de pu-VUAR", lit: "Separación de poderes", def: "Dividir el poder en legislativo, ejecutivo y judicial para que se limiten mutuamente.", ref: "Montesquieu, Del espíritu de las leyes XI 6", hoy: "Artículo 113 de la Constitución colombiana.", deriv: [], quien: "poder" },
  { o: "volonté générale", l: "fr", t: "volonté générale", lee: "vo-lon-TÉ zhe-ne-RAL", lit: "Voluntad general", def: "Lo que quiere el pueblo cuando busca el bien común, no la suma de intereses privados.", ref: "Rousseau, Contrato social II 3", hoy: "Pensar en el bien común al votar.", deriv: [], quien: "poder" },
  { o: "souveraineté", l: "fr", t: "souveraineté", lee: "su-ver-en-TÉ", lit: "Poder supremo", def: "Para Rousseau, pertenece al pueblo y es inalienable.", ref: "Rousseau, Contrato social II 1", hoy: "Artículo 3 de la Constitución: la soberanía reside en el pueblo.", deriv: ["soberanía", "soberano"], quien: "poder" },
  { o: "pena", l: "it", t: "pena", lee: "PE-na", lit: "Castigo", def: "Para Beccaria, solo se justifica si es necesaria, proporcional y establecida por la ley.", ref: "Beccaria, De los delitos y las penas (1764)", hoy: "El principio de legalidad: «no hay pena sin ley».", deriv: ["pena", "penal", "penitenciaría"], quien: "poder" },
  { o: "tortura", l: "it", t: "tortura", lee: "tor-TU-ra", lit: "Torcedura", def: "Dolor infligido para obtener una confesión. Beccaria la consideró cruel e inútil.", ref: "Beccaria, «Della tortura»", hoy: "Prohibida por el artículo 12 de la Constitución.", deriv: ["tortura", "torcer"], quien: "poder" },
  { o: "état de nature", l: "fr", t: "état de nature", lee: "e-TA de na-TUR", lit: "Estado de naturaleza", def: "Para Rousseau, la vida humana antes de la sociedad: libre, sencilla y sin desigualdad.", ref: "Rousseau, Discurso sobre la desigualdad", hoy: "Las ganas de «desconectarse» e irse al campo.", deriv: [], quien: "naturaleza" },
  { o: "pitié", l: "fr", t: "pitié", lee: "pi-TIÉ", lit: "Piedad", def: "Sentimiento natural que nos hace sufrir al ver sufrir a otro.", ref: "Rousseau, Discurso sobre la desigualdad, I", hoy: "La empatía.", deriv: ["piedad", "piadoso"], quien: "naturaleza" },
  { o: "amour-propre", l: "fr", t: "amour-propre", lee: "a-MUR PROPR", lit: "Amor propio", def: "Para Rousseau, el amor de sí que depende de la comparación con los demás; fuente de envidia y vanidad.", ref: "Rousseau, Discurso sobre la desigualdad, nota XV", hoy: "Contar los «me gusta».", deriv: [], quien: "naturaleza" },
  { o: "invisible hand", l: "en", t: "invisible hand", lee: "in-VÍ-si-bol JAND", lit: "Mano invisible", def: "Imagen de Smith: buscando su interés, cada uno puede contribuir sin quererlo al bien común.", ref: "Smith, La riqueza de las naciones IV 2", hoy: "Muy citada… y muchas veces exagerada.", deriv: [], quien: "naturaleza" },
  { o: "division of labour", l: "en", t: "division of labour", lee: "di-VÍ-zhon ov LÉI-bor", lit: "División del trabajo", def: "Repartir una tarea en operaciones especializadas para producir más.", ref: "Smith, La riqueza de las naciones I 1", hoy: "La cadena de montaje de una fábrica.", deriv: [], quien: "naturaleza" },
  { o: "citoyenne", l: "fr", t: "citoyenne", lee: "si-tua-IEN", lit: "Ciudadana", def: "Olympe de Gouges reclamó que la mujer fuera ciudadana con plenos derechos políticos.", ref: "Gouges, Declaración de los Derechos de la Mujer y de la Ciudadana (1791)", hoy: "El voto femenino en Colombia (1957).", deriv: ["ciudadana", "ciudad"], quien: "derechos" },
  { o: "vindication", l: "en", t: "vindication", lee: "vin-di-KÉI-shon", lit: "Reivindicación, defensa", def: "Defensa razonada de un derecho negado.", ref: "Wollstonecraft, Vindicación de los derechos de la mujer (1792)", hoy: "Reivindicar los derechos en una marcha.", deriv: ["vindicar", "reivindicación"], quien: "derechos" },
  { o: "droits de l'homme", l: "fr", t: "droits de l'homme", lee: "DRUA de LOM", lit: "Derechos del hombre", def: "Derechos naturales e imprescriptibles: libertad, propiedad, seguridad y resistencia a la opresión.", ref: "Declaración de 1789; trad. de Nariño (1793-94)", hoy: "Hoy decimos «derechos humanos», para incluir a todas las personas.", deriv: ["derechos humanos"], quien: "derechos" },
  { o: "tertulia", l: "es", t: "tertulia", lee: "ter-TU-lia", lit: "Reunión para conversar", def: "En Santafé, reuniones donde se leían y discutían libros ilustrados, a veces prohibidos.", ref: "Tertulias de Nariño y del Buen Gusto", hoy: "Un club de lectura.", deriv: ["contertulio"], quien: "derechos" },
  { o: "quina", l: "es", t: "quina", lee: "KI-na", lit: "Corteza (del quechua)", def: "Corteza del árbol de la quina, de la que se obtiene la quinina contra la malaria. Mutis la estudió a fondo.", ref: "Expedición Botánica del Nuevo Reino de Granada", hoy: "La quinina da el sabor amargo al agua tónica.", deriv: ["quinina"], quien: "derechos" }
];
