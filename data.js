/* ==========================================================================
   ARJÉ · Contenidos sobre los filósofos presocráticos
   --------------------------------------------------------------------------
   Numeración de fuentes: H. Diels y W. Kranz, Die Fragmente der Vorsokratiker
   (6.ª ed., 1951-1952), abreviado DK. Ejemplo: "22 B12" = capítulo 22
   (Heráclito), sección B (fragmento literal), número 12. "A" = testimonio
   (lo que otros autores cuentan), "B" = fragmento (palabras del propio autor).
   Las traducciones al español son adaptaciones didácticas, cotejadas con
   traducciones académicas (Gredos, Kirk-Raven-Schofield) y con la entrada
   "Presocratic Philosophy" de la Stanford Encyclopedia of Philosophy.
   ========================================================================== */

const ESCUELAS = {
  intro:      { nombre: "Puerta de entrada", color: "#c9a227" },
  milesia:    { nombre: "Escuela de Mileto", color: "#2f8f9d" },
  pitagorica: { nombre: "Pitagóricos", color: "#7b5ea7" },
  jonia:      { nombre: "Pensadores jonios independientes", color: "#d1495b" },
  eleata:     { nombre: "Escuela de Elea", color: "#3d5a80" },
  pluralista: { nombre: "Pluralistas", color: "#4f9d69" },
  atomista:   { nombre: "Atomistas", color: "#b5651d" }
};

const FILOSOFOS = [
  /* ------------------------------------------------------------------ */
  {
    id: "intro", nombre: "Del mito al logos", griego: "μῦθος → λόγος", emoji: "🏛️",
    escuela: "intro", ciudad: null, fechas: "Siglos VI-V a. C.", nacimiento: -700,
    arje: "¿Qué es la filosofía y cómo sabemos lo que dijeron?",
    bio: [
      "Hacia el siglo VI a. C., en las ciudades griegas de Jonia (costa de la actual Turquía), algunos pensadores empezaron a explicar el mundo de una forma nueva: buscando un principio natural (el arjé) que explicara todo, y dando razones que cualquiera podía discutir.",
      "Antes, los grandes relatos de Homero y Hesíodo explicaban el origen del mundo con dioses. Los primeros filósofos no rompieron de golpe con el mito, pero cambiaron la pregunta: ya no '¿qué dios hizo esto?', sino '¿de qué está hecho todo y por qué cambia?'.",
      "La palabra 'presocráticos' es moderna (siglo XVIII) y se hizo famosa con la edición de Hermann Diels. No es del todo exacta: algunos, como Demócrito, vivieron después de Sócrates. Los antiguos los llamaban physiólogoi: los que estudian la physis, la naturaleza."
    ],
    ideas: [
      "Arjé (ἀρχή): principio, origen y fundamento de todas las cosas.",
      "Physis (φύσις): la naturaleza, lo que nace y crece por sí mismo.",
      "Kosmos (κόσμος): el mundo entendido como un orden bello y racional.",
      "Logos (λόγος): palabra, razón, explicación que se puede argumentar."
    ],
    fragmentos: [
      { dk: "Aristóteles, Metafísica I 2, 982b12", texto: "Los hombres comienzan y comenzaron siempre a filosofar movidos por la admiración (thaumázein).", nota: "Aristóteles explica que la filosofía nace del asombro ante lo que no entendemos." },
      { dk: "Cómo leer una cita DK", texto: "22 B12 → 22 = capítulo de Heráclito en la edición Diels-Kranz · B = fragmento literal · 12 = número del fragmento. Si dice A, es un testimonio: alguien posterior nos cuenta lo que pensaba el filósofo.", nota: "Casi todas las obras presocráticas se perdieron. Las conocemos por citas de autores posteriores: Platón, Aristóteles, Teofrasto, Sexto Empírico, Simplicio, Diógenes Laercio o Hipólito." }
    ],
    curiosidad: "Ninguna obra presocrática se conserva completa. Lo que tenemos es como un rompecabezas: frases citadas siglos después por otros autores, a veces para criticarlas. Por eso, leer a los presocráticos es también un trabajo de detective.",
    reflexion: "Piensa en algo de la naturaleza que te cause asombro. ¿Cómo lo explicaría un mito y cómo lo explicaría un filósofo que busca razones?",
    quiz: [
      { p: "¿Qué significa la palabra griega 'arjé'?", o: ["Principio u origen de todas las cosas", "Dios del Olimpo", "Escuela filosófica", "Poema épico"], r: 0, e: "El arjé es el principio del que todo procede y que explica la realidad." },
      { p: "En la cita '22 B12', ¿qué indica la letra B?", o: ["Que es un fragmento literal del autor", "Que es un testimonio de otro autor", "Que es una imitación posterior", "Que es el segundo libro"], r: 0, e: "En Diels-Kranz, B = fragmento literal; A = testimonio; C = imitación o eco." },
      { p: "¿Cómo llamaban los antiguos a los primeros filósofos?", o: ["Physiólogoi, estudiosos de la naturaleza", "Sofistas", "Escolásticos", "Rapsodas"], r: 0, e: "Aristóteles los llama physiólogoi o physikoí porque investigaban la physis." },
      { p: "¿Por qué el término 'presocráticos' no es del todo exacto?", o: ["Porque algunos vivieron al mismo tiempo o después de Sócrates", "Porque Sócrates fue el primero de ellos", "Porque todos eran romanos", "Porque no hicieron filosofía"], r: 0, e: "Demócrito, por ejemplo, murió décadas después que Sócrates (399 a. C.)." },
      { p: "Según Aristóteles, ¿de dónde nace la filosofía?", o: ["Del asombro o admiración", "Del miedo a los dioses", "De la necesidad de comerciar", "De las leyes de la ciudad"], r: 0, e: "Metafísica I 2: los hombres empezaron a filosofar movidos por el asombro." }
    ]
  },
  /* ------------------------------------------------------------------ */
  {
    id: "tales", nombre: "Tales de Mileto", griego: "Θαλῆς", emoji: "💧",
    escuela: "milesia", ciudad: "Mileto", fechas: "c. 624 – c. 546 a. C.", nacimiento: -624,
    arje: "El agua",
    bio: [
      "Tales es considerado, desde Aristóteles, el primer filósofo de Occidente. Vivió en Mileto, una próspera ciudad comercial de Jonia, abierta al contacto con Egipto y Mesopotamia.",
      "No dejó escritos (o no se conservaron). Lo conocemos por testimonios: según Heródoto, predijo un eclipse de sol que tradicionalmente se fecha en el 585 a. C.; también se le atribuye haber medido la altura de las pirámides por su sombra.",
      "Su gran gesto filosófico fue buscar un único principio natural para explicarlo todo: el agua."
    ],
    ideas: [
      "El arjé es el agua: todo procede de ella (quizá porque el alimento y las semillas son húmedos, conjetura Aristóteles).",
      "La Tierra flota sobre el agua como un tronco.",
      "'Todo está lleno de dioses': la naturaleza tiene un principio de vida y movimiento.",
      "El imán tiene alma porque mueve el hierro."
    ],
    fragmentos: [
      { dk: "11 A12 (Aristóteles, Metafísica I 3, 983b20)", texto: "Tales, el iniciador de este tipo de filosofía, dice que el principio es el agua; por eso también afirmaba que la tierra está sobre el agua.", nota: "Es un testimonio (A), no una cita literal de Tales." },
      { dk: "11 A22 (Aristóteles, Acerca del alma I 5, 411a7)", texto: "Algunos dicen que el alma está mezclada en el universo; por eso quizá también Tales pensó que todo está lleno de dioses.", nota: "" },
      { dk: "11 A22 (Aristóteles, Acerca del alma I 2, 405a19)", texto: "Parece que también Tales, por lo que cuentan, supuso que el alma es algo que mueve, si es que dijo que la piedra [imán] tiene alma porque mueve el hierro.", nota: "" }
    ],
    curiosidad: "Platón cuenta (Teeteto 174a) que Tales, por mirar las estrellas, se cayó en un pozo, y una esclava tracia se burló de él: quería conocer el cielo y no veía lo que tenía a sus pies. Aristóteles, en cambio, cuenta que previó una gran cosecha de aceitunas y se hizo rico alquilando las prensas.",
    reflexion: "Tales dijo que todo es agua. Aunque hoy sabemos que no es así, ¿qué tiene de valioso su forma de pensar comparada con un mito?",
    quiz: [
      { p: "¿Cuál es el arjé según Tales?", o: ["El agua", "El aire", "El fuego", "Lo ilimitado"], r: 0, e: "Aristóteles (Metafísica 983b20) atribuye a Tales la tesis de que el principio es el agua." },
      { p: "¿Qué fenómeno astronómico se dice que predijo Tales?", o: ["Un eclipse de sol", "El paso de un cometa", "Una lluvia de estrellas", "La órbita de Marte"], r: 0, e: "Heródoto (I 74) lo cuenta; suele fecharse en el 585 a. C." },
      { p: "¿Qué quiso decir Tales con 'todo está lleno de dioses'?", o: ["Que la naturaleza tiene en sí un principio de vida y movimiento", "Que hay que rezar a cada objeto", "Que los dioses viven en el agua", "Que el Olimpo está en Mileto"], r: 0, e: "Aristóteles lo relaciona con la idea de un alma o fuerza vital mezclada en el universo." },
      { p: "¿Por qué conocemos a Tales solo por testimonios?", o: ["Porque no se conservan escritos suyos", "Porque escribía en egipcio", "Porque sus libros eran secretos", "Porque fue alumno de Sócrates"], r: 0, e: "Los datos sobre Tales proceden de Heródoto, Platón, Aristóteles y doxógrafos posteriores." }
    ]
  },
  /* ------------------------------------------------------------------ */
  {
    id: "anaximandro", nombre: "Anaximandro de Mileto", griego: "Ἀναξίμανδρος", emoji: "♾️",
    escuela: "milesia", ciudad: "Mileto", fechas: "c. 610 – c. 546 a. C.", nacimiento: -610,
    arje: "El ápeiron (lo ilimitado)",
    bio: [
      "Discípulo y sucesor de Tales. Escribió un libro en prosa, Sobre la naturaleza, del que nos ha llegado una sola frase: el fragmento más antiguo de la filosofía occidental.",
      "Se le atribuye el primer mapa del mundo habitado y un modelo del cosmos en el que la Tierra, con forma de columna, permanece en el centro sin apoyarse en nada.",
      "Su idea más audaz: el principio no puede ser ningún elemento concreto (agua, fuego...), sino algo indeterminado e infinito: el ápeiron."
    ],
    ideas: [
      "El arjé es el ápeiron: ilimitado, indeterminado, eterno y sin vejez.",
      "Del ápeiron se separan los contrarios (caliente/frío, seco/húmedo) que luchan entre sí.",
      "El cosmos funciona como un tribunal: los contrarios 'pagan justicia' unos a otros según el orden del tiempo.",
      "La Tierra está en el centro en equilibrio, sin necesidad de apoyo.",
      "Los primeros seres humanos se formaron dentro de criaturas parecidas a peces (una intuición evolutiva temprana)."
    ],
    fragmentos: [
      { dk: "12 B1 (Simplicio, Física 24, 13)", texto: "…de donde las cosas tienen su origen, hacia allí se produce también su destrucción, según la necesidad; pues se dan mutuamente justicia y reparación de su injusticia según el orden del tiempo.", nota: "Es el fragmento más antiguo conservado de la filosofía griega. Simplicio lo toma de Teofrasto." },
      { dk: "12 B3 (Aristóteles, Física III 4, 203b13)", texto: "[Lo ilimitado es] inmortal e indestructible.", nota: "" },
      { dk: "12 A26 (Aristóteles, Acerca del cielo II 13, 295b10)", texto: "Hay quienes dicen que la Tierra permanece quieta por equilibrio, como Anaximandro entre los antiguos: lo que está en el centro y a igual distancia de los extremos no tiene por qué moverse más hacia arriba que hacia abajo o hacia los lados.", nota: "" }
    ],
    curiosidad: "Anaximandro propuso que la Tierra flota en el centro del cosmos sin apoyarse en nada. Karl Popper consideró esta idea uno de los saltos más audaces de la historia del pensamiento.",
    reflexion: "Anaximandro dice que los contrarios 'se pagan justicia' unos a otros. Busca un ejemplo de equilibrio entre contrarios en la naturaleza o en tu vida.",
    quiz: [
      { p: "¿Qué significa 'ápeiron'?", o: ["Lo ilimitado o indeterminado", "El aire húmedo", "El número perfecto", "El fuego eterno"], r: 0, e: "A-peiron: sin límite (peras = límite)." },
      { p: "¿Por qué el arjé no puede ser un elemento concreto según Anaximandro?", o: ["Porque si fuera uno de los contrarios, destruiría a los demás", "Porque los elementos no existen", "Porque solo los dioses lo saben", "Porque el agua es demasiado pesada"], r: 0, e: "Aristóteles (Física III 5) explica que un elemento infinito habría eliminado a sus contrarios." },
      { p: "¿Qué tiene de especial el fragmento 12 B1?", o: ["Es la frase literal más antigua de la filosofía occidental", "Fue escrito por Sócrates", "Está grabado en una pirámide", "Es un poema de Homero"], r: 0, e: "Simplicio la conserva, citando a Teofrasto." },
      { p: "Según Anaximandro, ¿por qué la Tierra no cae?", o: ["Porque está en el centro, en equilibrio", "Porque flota sobre el agua", "Porque la sostiene Atlas", "Porque el aire la empuja"], r: 0, e: "Testimonio de Aristóteles, Acerca del cielo 295b (DK 12 A26)." }
    ]
  },
  /* ------------------------------------------------------------------ */
  {
    id: "anaximenes", nombre: "Anaxímenes de Mileto", griego: "Ἀναξιμένης", emoji: "🌬️",
    escuela: "milesia", ciudad: "Mileto", fechas: "c. 585 – c. 528 a. C.", nacimiento: -585,
    arje: "El aire",
    bio: [
      "Tercer gran pensador de Mileto y probablemente discípulo de Anaximandro.",
      "Volvió a un principio concreto, el aire, pero con una gran novedad: explicó cómo el aire se convierte en todas las cosas mediante un proceso medible, la rarefacción y la condensación.",
      "Así, las diferencias de calidad (fuego, agua, piedra) se explican por diferencias de cantidad (más o menos denso). Es un paso clave hacia la explicación científica."
    ],
    ideas: [
      "El arjé es el aire, ilimitado y siempre en movimiento.",
      "Rarefacción: el aire, al dilatarse, se vuelve fuego.",
      "Condensación: el aire, al comprimirse, se vuelve viento, nube, agua, tierra y piedra.",
      "Así como el alma (aire) nos mantiene vivos, el aire envuelve y sostiene todo el cosmos."
    ],
    fragmentos: [
      { dk: "13 B2 (Aecio I 3, 4)", texto: "Así como nuestra alma, que es aire, nos mantiene unidos, así también el aliento y el aire envuelven el cosmos entero.", nota: "Muchos estudiosos discuten si la redacción es literal; el pensamiento es de Anaxímenes." },
      { dk: "13 A5 (Simplicio, Física 24, 26, según Teofrasto)", texto: "Al rarificarse se hace fuego; al condensarse, viento, luego nube y, más condensado aún, agua, después tierra y después piedras; y lo demás surge de estas cosas.", nota: "" },
      { dk: "13 B1 (Plutarco, Sobre el principio del frío 7, 947f)", texto: "Lo que se comprime y condensa es frío; lo que se afloja y relaja es caliente.", nota: "Plutarco recuerda el experimento: soplar con los labios apretados da aire frío; con la boca abierta, aire caliente." }
    ],
    curiosidad: "Puedes hacer el experimento de Anaxímenes ahora mismo: sopla sobre tu mano con los labios casi cerrados (aire frío) y luego con la boca abierta, como cuando empañas un vidrio (aire caliente).",
    reflexion: "Anaxímenes explica las cualidades por la cantidad (más o menos denso). ¿Por qué crees que esta idea es importante para la ciencia?",
    quiz: [
      { p: "¿Cuál es el arjé según Anaxímenes?", o: ["El aire", "El agua", "La tierra", "El número"], r: 0, e: "Para Anaxímenes el aire es el principio ilimitado de todo." },
      { p: "¿Qué procesos transforman el aire en las demás cosas?", o: ["Rarefacción y condensación", "Amor y odio", "Mezcla y separación de semillas", "Guerra y paz"], r: 0, e: "Testimonio de Teofrasto en Simplicio (DK 13 A5)." },
      { p: "Si el aire se condensa mucho, ¿en qué se convierte?", o: ["En tierra y piedras", "En fuego", "En alma", "En ápeiron"], r: 0, e: "La escala: fuego ← aire → viento → nube → agua → tierra → piedra." },
      { p: "¿Qué novedad aportó Anaxímenes frente a Tales y Anaximandro?", o: ["Un mecanismo que explica cómo el principio se transforma", "Un dios creador", "La teoría de los átomos", "La idea de que todo es número"], r: 0, e: "Explicó los cambios de cualidad mediante cambios de densidad." }
    ]
  },
  /* ------------------------------------------------------------------ */
  {
    id: "pitagoras", nombre: "Pitágoras y los pitagóricos", griego: "Πυθαγόρας", emoji: "🔺",
    escuela: "pitagorica", ciudad: "Samos → Crotona", fechas: "c. 570 – c. 495 a. C.", nacimiento: -570,
    arje: "El número",
    bio: [
      "Nació en la isla de Samos y hacia el 530 a. C. se estableció en Crotona, en el sur de Italia (la Magna Grecia), donde fundó una comunidad con reglas de vida, silencio, estudio y alimentación.",
      "No dejó escritos, y la tradición lo rodeó de leyendas. Por eso los historiadores distinguen entre Pitágoras y 'los pitagóricos', como Filolao de Crotona (siglo V a. C.), de quien sí conservamos fragmentos.",
      "Su gran intuición: la realidad tiene una estructura matemática. Descubrieron que las consonancias musicales responden a proporciones numéricas simples."
    ],
    ideas: [
      "El número es el principio de todas las cosas: el cosmos es orden y armonía.",
      "Octava = 2:1, quinta = 3:2, cuarta = 4:3: la música revela números en la naturaleza.",
      "La tetraktys (1+2+3+4 = 10) era un símbolo sagrado.",
      "Transmigración de las almas (metempsicosis): el alma pasa por distintos cuerpos.",
      "La filosofía como forma de vida para purificar el alma."
    ],
    fragmentos: [
      { dk: "58 B4 (Aristóteles, Metafísica I 5, 985b23)", texto: "Los llamados pitagóricos, dedicados a las matemáticas, fueron los primeros en hacerlas avanzar y, formados en ellas, creyeron que sus principios eran los principios de todos los entes.", nota: "Aristóteles habla de 'los pitagóricos' en general." },
      { dk: "44 B4 (Filolao, en Estobeo)", texto: "Todas las cosas que se conocen tienen número; pues sin este no sería posible pensar ni conocer nada.", nota: "Filolao de Crotona es el primer pitagórico del que conservamos fragmentos." },
      { dk: "21 B7 (Jenófanes, en Diógenes Laercio VIII 36)", texto: "Dicen que una vez, al pasar junto a un perrito al que estaban golpeando, se compadeció y dijo: 'Deja de pegarle, pues es el alma de un amigo: la reconocí al oír su voz'.", nota: "Jenófanes se burla de la creencia pitagórica en la reencarnación." }
    ],
    curiosidad: "El famoso 'teorema de Pitágoras' ya era conocido en la práctica por los babilonios más de mil años antes. Lo que probablemente aportaron los griegos fue la demostración. Y la leyenda de que los pitagóricos odiaban las habas es tan antigua como misteriosa.",
    reflexion: "Los pitagóricos creían que todo puede expresarse en números. ¿Qué cosas de tu vida diaria se pueden medir con números y cuáles no?",
    quiz: [
      { p: "¿Cuál es el principio de la realidad para los pitagóricos?", o: ["El número", "El aire", "El fuego", "El átomo"], r: 0, e: "Aristóteles (Metafísica 985b) dice que creyeron que los principios matemáticos eran los de todas las cosas." },
      { p: "¿Qué proporción corresponde a la octava musical?", o: ["2:1", "3:2", "4:3", "5:4"], r: 0, e: "Una cuerda de la mitad de longitud suena una octava más aguda." },
      { p: "¿Dónde fundó Pitágoras su comunidad?", o: ["En Crotona, sur de Italia", "En Atenas", "En Mileto", "En Alejandría"], r: 0, e: "Crotona, en la Magna Grecia, hacia el 530 a. C." },
      { p: "¿Qué es la metempsicosis?", o: ["La creencia en que el alma pasa por distintos cuerpos", "Una fórmula para calcular triángulos", "La medida de la sombra", "El estudio de los astros"], r: 0, e: "Jenófanes (21 B7) se burla de ella con la anécdota del perrito." },
      { p: "¿Por qué los historiadores hablan de 'los pitagóricos' y no solo de Pitágoras?", o: ["Porque él no dejó escritos y sus ideas se mezclan con las de sus seguidores", "Porque eran hermanos", "Porque Pitágoras nunca existió con certeza absoluta", "Porque Aristóteles fue pitagórico"], r: 0, e: "Es difícil separar lo que pensó el maestro de lo que desarrolló la escuela." }
    ]
  },
  /* ------------------------------------------------------------------ */
  {
    id: "jenofanes", nombre: "Jenófanes de Colofón", griego: "Ξενοφάνης", emoji: "🐂",
    escuela: "jonia", ciudad: "Colofón", fechas: "c. 570 – c. 475 a. C.", nacimiento: -572,
    arje: "Crítica de los dioses de Homero",
    bio: [
      "Poeta y pensador viajero: abandonó su ciudad, Colofón, y recorrió el mundo griego durante más de sesenta años recitando sus versos.",
      "Es el gran crítico de la religión tradicional: denunció que Homero y Hesíodo atribuían a los dioses los vicios humanos.",
      "También reflexionó sobre los límites del conocimiento humano: podemos acercarnos a la verdad investigando, pero nunca tener certeza absoluta."
    ],
    ideas: [
      "Crítica del antropomorfismo: los humanos imaginan a los dioses a su imagen.",
      "Hay un solo dios, el mayor, distinto de los mortales en figura y en pensamiento.",
      "Los humanos descubren lo mejor buscando con el tiempo (idea de progreso del saber).",
      "Nadie conoce la verdad con certeza: sobre todo hay opinión.",
      "Observó fósiles marinos en tierra y concluyó que el mar cubrió antes la tierra."
    ],
    fragmentos: [
      { dk: "21 B15 (Clemente de Alejandría, Stromata V 109)", texto: "Si los bueyes, los caballos y los leones tuvieran manos y pudieran pintar con ellas y hacer obras como los hombres, los caballos pintarían figuras de dioses semejantes a caballos, y los bueyes, semejantes a bueyes.", nota: "" },
      { dk: "21 B16 (Clemente, Stromata VII 22)", texto: "Los etíopes dicen que sus dioses son chatos y negros; los tracios, que tienen ojos azules y cabello rojizo.", nota: "" },
      { dk: "21 B11 (Sexto Empírico, Contra los matemáticos IX 193)", texto: "Homero y Hesíodo atribuyeron a los dioses todo lo que entre los hombres es vergonzoso y censurable: robar, cometer adulterio y engañarse unos a otros.", nota: "" },
      { dk: "21 B23 (Clemente, Stromata V 109)", texto: "Un solo dios, el mayor entre los dioses y los hombres, no semejante a los mortales ni en figura ni en pensamiento.", nota: "" },
      { dk: "21 B18 (Estobeo)", texto: "No desde el principio revelaron los dioses todas las cosas a los mortales, sino que estos, buscando con el tiempo, encuentran lo mejor.", nota: "" },
      { dk: "21 B34 (Sexto Empírico)", texto: "Ningún hombre ha visto ni verá la verdad clara acerca de los dioses y de todo lo que digo; pues aunque por casualidad dijera lo más perfecto, él mismo no lo sabría: sobre todas las cosas solo hay opinión.", nota: "" }
    ],
    curiosidad: "Según Hipólito (DK 21 A33), Jenófanes encontró conchas en tierra firme e impresiones de peces en las canteras de Siracusa, y dedujo que el mar había cubierto la tierra en el pasado. ¡Paleontología en el siglo VI a. C.!",
    reflexion: "Jenófanes dice que cada pueblo imagina a sus dioses parecidos a sí mismo. ¿Ves este fenómeno hoy en las películas, la publicidad o las redes sociales?",
    quiz: [
      { p: "¿Qué critica Jenófanes de Homero y Hesíodo?", o: ["Que atribuyen a los dioses los vicios humanos", "Que escribían en prosa", "Que no creían en los dioses", "Que eran demasiado breves"], r: 0, e: "DK 21 B11: robar, adulterio y engaño." },
      { p: "Según Jenófanes, si los bueyes pintaran dioses...", o: ["Los pintarían con forma de buey", "No pintarían nada", "Pintarían a Zeus", "Pintarían el mar"], r: 0, e: "DK 21 B15: crítica del antropomorfismo." },
      { p: "¿Qué dice Jenófanes sobre el conocimiento humano?", o: ["Nadie tiene certeza total; sobre todo hay opinión", "Los dioses nos lo revelaron todo", "Solo los sabios conocen la verdad absoluta", "El conocimiento es imposible y no hay que buscarlo"], r: 0, e: "DK 21 B34, aunque B18 dice que buscando se encuentra lo mejor." },
      { p: "¿Qué observó Jenófanes en las canteras?", o: ["Fósiles marinos", "Oro", "Átomos", "Inscripciones egipcias"], r: 0, e: "Testimonio de Hipólito (DK 21 A33)." }
    ]
  },
  /* ------------------------------------------------------------------ */
  {
    id: "heraclito", nombre: "Heráclito de Éfeso", griego: "Ἡράκλειτος", emoji: "🔥",
    escuela: "jonia", ciudad: "Éfeso", fechas: "c. 540 – c. 480 a. C.", nacimiento: -540,
    arje: "El fuego y el logos",
    bio: [
      "Aristócrata de Éfeso, de carácter orgulloso y solitario. Los antiguos lo apodaron 'el Oscuro' por su estilo de aforismos enigmáticos.",
      "Según la tradición, depositó su libro en el templo de Ártemis. Conservamos más de cien fragmentos, breves y poderosos, como frases para pensar.",
      "Su tema central: la realidad es cambio constante y lucha de contrarios, pero ese cambio sigue una ley racional, el logos, común a todos."
    ],
    ideas: [
      "Todo cambia, pero según una medida: el logos ordena el devenir.",
      "El fuego es el símbolo y principio del cosmos: siempre vivo, se enciende y se apaga según medida.",
      "Unidad de los contrarios: día y noche, vida y muerte, subida y bajada forman una unidad.",
      "La guerra (pólemos) es padre de todas las cosas: el conflicto genera la realidad.",
      "Los sentidos engañan a quien no sabe interpretar; hay que comprender el logos."
    ],
    fragmentos: [
      { dk: "22 B50 (Hipólito, Refutación IX 9)", texto: "No escuchándome a mí, sino al logos, es sabio reconocer que todas las cosas son uno.", nota: "" },
      { dk: "22 B12 (Ario Dídimo, en Eusebio)", texto: "A los que entran en los mismos ríos les fluyen aguas distintas y distintas.", nota: "La mayoría de los estudiosos considera esta la versión más fiel del 'fragmento del río'." },
      { dk: "22 B91 (Plutarco, Sobre la E de Delfos 392b)", texto: "No es posible entrar dos veces en el mismo río.", nota: "Es la versión más famosa, pero muchos especialistas creen que es una reformulación de Plutarco (inspirada en Platón, Crátilo 402a)." },
      { dk: "22 B30 (Clemente, Stromata V 104)", texto: "Este cosmos, el mismo para todos, no lo hizo ninguno de los dioses ni de los hombres, sino que siempre fue, es y será fuego siempre vivo, que se enciende según medida y se apaga según medida.", nota: "" },
      { dk: "22 B53 (Hipólito, Refutación IX 9)", texto: "La guerra es padre de todos, rey de todos; a unos los muestra como dioses, a otros como hombres; a unos los hace esclavos, a otros libres.", nota: "" },
      { dk: "22 B60 (Hipólito)", texto: "El camino hacia arriba y hacia abajo es uno y el mismo.", nota: "" },
      { dk: "22 B119 (Estobeo)", texto: "El carácter es para el hombre su destino (daímon).", nota: "" },
      { dk: "22 B123 (Temistio)", texto: "La naturaleza gusta de ocultarse.", nota: "" },
      { dk: "22 B101 (Plutarco)", texto: "Me he investigado a mí mismo.", nota: "" }
    ],
    curiosidad: "La frase 'panta rhei' (todo fluye) es la más famosa de Heráclito… ¡pero no aparece en ninguno de sus fragmentos! Es un resumen posterior de su pensamiento (Platón, Crátilo 402a; Simplicio). Buen ejemplo de por qué hay que verificar las citas.",
    reflexion: "Heráclito dice que nadie se baña dos veces en el mismo río. ¿En qué sentido eres la misma persona que hace cinco años y en qué sentido eres diferente?",
    quiz: [
      { p: "¿Qué elemento simboliza el cosmos para Heráclito?", o: ["El fuego", "El agua", "El aire", "La tierra"], r: 0, e: "DK 22 B30: 'fuego siempre vivo, que se enciende según medida'." },
      { p: "¿Qué es el logos para Heráclito?", o: ["La ley racional común que ordena el cambio", "Un dios del Olimpo", "El nombre de un río", "Un tipo de átomo"], r: 0, e: "DK 22 B1 y B50: el logos es común, aunque la mayoría no lo comprende." },
      { p: "La frase 'panta rhei' (todo fluye)...", o: ["Resume su pensamiento, pero no es un fragmento literal suyo", "Es el fragmento B1", "La escribió Parménides", "Está grabada en su tumba"], r: 0, e: "Es una síntesis posterior; no aparece en los fragmentos conservados." },
      { p: "¿Qué significa 'la guerra es padre de todos'?", o: ["Que la tensión de contrarios genera la realidad", "Que hay que hacer la guerra", "Que Ares es el dios supremo", "Que Éfeso ganó una batalla"], r: 0, e: "Pólemos expresa la lucha de contrarios que produce el orden (B53, B80)." },
      { p: "¿Por qué llamaban a Heráclito 'el Oscuro'?", o: ["Por su estilo enigmático de aforismos", "Porque vivía en una cueva", "Porque escribía de noche", "Porque era ciego"], r: 0, e: "Su estilo breve y paradójico hacía difícil su interpretación." }
    ]
  },
  /* ------------------------------------------------------------------ */
  {
    id: "parmenides", nombre: "Parménides de Elea", griego: "Παρμενίδης", emoji: "⚪",
    escuela: "eleata", ciudad: "Elea", fechas: "c. 515 – después de 450 a. C.", nacimiento: -515,
    arje: "El Ser",
    bio: [
      "Nació en Elea, colonia griega en el sur de Italia. Escribió un poema en versos hexámetros, Sobre la naturaleza, del que se conservan unos 160 versos.",
      "En el poema, un joven viaja en un carro guiado por las hijas del Sol hasta una diosa que le revela dos caminos: el de la Verdad y el de la opinión de los mortales.",
      "Es considerado el padre de la ontología (la reflexión sobre el ser) y de la argumentación lógica rigurosa: llevó el pensamiento hasta sus últimas consecuencias aunque contradijera a los sentidos."
    ],
    ideas: [
      "Solo hay dos caminos: 'lo que es, es' y 'lo que no es, no es'. El no-ser no puede pensarse ni decirse.",
      "Pensar y ser son lo mismo: solo se puede pensar lo que es.",
      "El Ser es ingénito, imperecedero, único, inmóvil, continuo y completo, como una esfera bien redonda.",
      "El cambio y la multiplicidad son apariencias de los sentidos: la razón (logos) debe juzgar.",
      "Distingue la vía de la verdad (alétheia) y la vía de la opinión (dóxa)."
    ],
    fragmentos: [
      { dk: "28 B2 (Proclo; Simplicio)", texto: "El uno: que es y que no es posible que no sea; este es el camino de la persuasión, pues acompaña a la verdad. El otro: que no es y que es necesario que no sea; este, te lo aseguro, es un sendero del todo inescrutable.", nota: "" },
      { dk: "28 B3 (Clemente; Plotino)", texto: "Pues lo mismo es pensar y ser.", nota: "Su interpretación es muy discutida: también puede traducirse 'lo mismo es lo que puede pensarse y lo que puede ser'." },
      { dk: "28 B6 (Simplicio)", texto: "Es necesario decir y pensar que lo que es, es; pues es posible ser, y la nada no es.", nota: "" },
      { dk: "28 B7 (Platón; Sexto Empírico)", texto: "Que no te fuerce la costumbre de la mucha experiencia a dirigir por este camino el ojo que no ve, el oído que resuena y la lengua; juzga con la razón (logos) la muy debatida prueba que te he dado.", nota: "" },
      { dk: "28 B8, 3-4 y 43 (Simplicio)", texto: "Lo que es, es ingénito e imperecedero, completo, único, inmóvil y sin fin… semejante a la masa de una esfera bien redonda.", nota: "Selección de versos del fragmento 8, el más largo." }
    ],
    curiosidad: "Platón escribió un diálogo, el Parménides, donde imagina que Parménides, ya anciano, discute con un joven Sócrates. Platón lo llamó 'venerable y terrible a la vez' (Teeteto 183e).",
    reflexion: "Parménides dice que la razón puede contradecir lo que vemos. ¿Recuerdas algún caso en que tus sentidos te engañaron y la razón te corrigió?",
    quiz: [
      { p: "¿Qué dos caminos presenta la diosa a Parménides?", o: ["El de 'lo que es' (verdad) y el de 'lo que no es'", "El del agua y el del fuego", "El del amor y el del odio", "El del mito y el de la poesía"], r: 0, e: "DK 28 B2: solo el camino de 'lo que es' acompaña a la verdad." },
      { p: "Según Parménides, el Ser es...", o: ["Ingénito, imperecedero, único e inmóvil", "Cambiante como un río", "Hecho de átomos", "Formado por cuatro raíces"], r: 0, e: "DK 28 B8 enumera las 'señales' del Ser." },
      { p: "¿Con qué figura compara Parménides el Ser?", o: ["Con una esfera bien redonda", "Con un río", "Con un triángulo", "Con una llama"], r: 0, e: "DK 28 B8, 43." },
      { p: "¿Qué dice Parménides sobre los sentidos?", o: ["Que engañan; hay que juzgar con la razón", "Que son la única fuente de verdad", "Que los dioses los controlan", "Que el tacto es el más fiable"], r: 0, e: "DK 28 B7: 'juzga con la razón'." },
      { p: "¿En qué forma literaria escribió Parménides?", o: ["Un poema en hexámetros", "Un diálogo", "Una carta", "Aforismos en prosa"], r: 0, e: "Su obra es un poema épico-didáctico." }
    ]
  },
  /* ------------------------------------------------------------------ */
  {
    id: "zenon", nombre: "Zenón de Elea", griego: "Ζήνων", emoji: "🐢",
    escuela: "eleata", ciudad: "Elea", fechas: "c. 490 – c. 430 a. C.", nacimiento: -490,
    arje: "Las paradojas contra el movimiento",
    bio: [
      "Discípulo y defensor de Parménides. Según Platón (Parménides 128c-d), escribió su libro para mostrar que quienes se burlaban de su maestro caían en contradicciones aún peores.",
      "Su método: suponer la tesis del adversario (que hay movimiento y pluralidad) y deducir de ella consecuencias absurdas. Aristóteles lo consideró el inventor de la dialéctica.",
      "Sus paradojas desafiaron a matemáticos y filósofos durante más de dos mil años."
    ],
    ideas: [
      "Aquiles y la tortuga: el más rápido nunca alcanza al más lento si este tiene ventaja.",
      "La dicotomía: para recorrer una distancia hay que recorrer antes la mitad, y la mitad de la mitad... infinitamente.",
      "La flecha: en cada instante la flecha ocupa un espacio igual a sí misma, luego está quieta.",
      "El estadio: paradoja sobre el movimiento relativo.",
      "Reducción al absurdo: método de prueba lógica que se sigue usando en matemáticas."
    ],
    fragmentos: [
      { dk: "29 A26 (Aristóteles, Física VI 9, 239b14)", texto: "El más lento nunca será alcanzado en su carrera por el más rápido, pues el perseguidor tiene que llegar primero al punto de donde partió el perseguido, de modo que el más lento siempre llevará alguna ventaja.", nota: "La tradición puso los nombres de Aquiles y la tortuga." },
      { dk: "29 A25 (Aristóteles, Física VI 9, 239b11)", texto: "No hay movimiento, porque lo que se mueve debe llegar antes a la mitad que al final.", nota: "Paradoja de la dicotomía." },
      { dk: "29 A27 (Aristóteles, Física VI 9, 239b30)", texto: "La flecha en vuelo está en reposo, pues si todo está en reposo cuando ocupa un espacio igual a sí mismo, y lo que se desplaza siempre está en el instante, la flecha que vuela está inmóvil.", nota: "" }
    ],
    curiosidad: "Las matemáticas modernas responden a Aquiles con las series infinitas convergentes: 1/2 + 1/4 + 1/8 + ... = 1. Infinitos pasos pueden sumar una distancia finita. Aun así, algunos filósofos discuten si esto resuelve del todo la paradoja.",
    reflexion: "¿Cómo le explicarías a Zenón que Aquiles sí alcanza a la tortuga? ¿Basta con decir 'pues porque lo veo'?",
    quiz: [
      { p: "¿Qué quería demostrar Zenón con sus paradojas?", o: ["Que la tesis de Parménides era defendible y la de sus críticos absurda", "Que Aquiles era lento", "Que el movimiento es lo único real", "Que todo es número"], r: 0, e: "Platón, Parménides 128c-d." },
      { p: "En la paradoja de Aquiles, ¿por qué nunca alcanza a la tortuga?", o: ["Porque siempre debe llegar primero adonde la tortuga estaba", "Porque se cansa", "Porque la tortuga vuela", "Porque Zeus lo impide"], r: 0, e: "DK 29 A26 (Aristóteles, Física 239b)." },
      { p: "¿Qué método lógico usa Zenón?", o: ["Reducción al absurdo", "Inducción por experimentos", "Revelación divina", "Votación popular"], r: 0, e: "Supone la tesis contraria y muestra que lleva a contradicción." },
      { p: "¿Qué herramienta matemática se usa hoy para responder a Aquiles?", o: ["Las series infinitas convergentes", "El teorema de Pitágoras", "Las fracciones egipcias", "La geometría de Euclides"], r: 0, e: "1/2 + 1/4 + 1/8 + ... = 1." }
    ]
  },
  /* ------------------------------------------------------------------ */
  {
    id: "meliso", nombre: "Meliso de Samos", griego: "Μέλισσος", emoji: "⚓",
    escuela: "eleata", ciudad: "Samos", fechas: "floreció c. 441 a. C.", nacimiento: -480,
    arje: "El Ser infinito",
    bio: [
      "Filósofo y almirante. Plutarco (Vida de Pericles 26) cuenta que, al mando de la flota de Samos, derrotó a los atenienses en el 441/440 a. C.",
      "Seguidor de Parménides, escribió en prosa un tratado que sistematiza la doctrina eleática.",
      "Se separó de su maestro en un punto: para Meliso, el Ser no es una esfera limitada, sino infinito."
    ],
    ideas: [
      "Lo que es, siempre fue y siempre será: nada nace de la nada.",
      "El Ser es infinito en el tiempo y también en magnitud.",
      "No hay vacío; por tanto, no hay movimiento.",
      "Si hubiera muchas cosas, cada una tendría que ser como el Uno.",
      "Su obra influyó directamente en los atomistas, que aceptaron sus premisas pero afirmaron el vacío."
    ],
    fragmentos: [
      { dk: "30 B1 (Simplicio, Física 162, 24)", texto: "Siempre era lo que era y siempre será. Pues si hubiera llegado a ser, necesariamente antes de llegar a ser no sería nada; y si no era nada, de ningún modo podría llegar a ser algo de la nada.", nota: "" },
      { dk: "30 B3 (Simplicio)", texto: "Pero así como es siempre, también tiene que ser siempre infinito en magnitud.", nota: "Aquí se aparta de Parménides, que lo comparaba con una esfera." },
      { dk: "30 B7, 7 (Simplicio)", texto: "Tampoco hay vacío alguno, pues el vacío no es nada, y lo que no es nada no puede ser.", nota: "" }
    ],
    curiosidad: "Meliso es uno de los pocos filósofos que también fue general victorioso. Aristóteles lo trató con dureza, llamando a su razonamiento 'algo burdo', pero los atomistas tomaron muy en serio sus argumentos.",
    reflexion: "Meliso dice que de la nada no puede surgir nada. ¿Conoces algún principio científico actual que se parezca a esta idea?",
    quiz: [
      { p: "¿En qué se diferencia Meliso de Parménides?", o: ["Afirma que el Ser es infinito en magnitud", "Afirma que el Ser cambia", "Afirma que hay cuatro elementos", "Niega el Ser"], r: 0, e: "DK 30 B3." },
      { p: "¿Qué otra actividad destacada realizó Meliso?", o: ["Fue almirante de la flota de Samos", "Fue médico de Pericles", "Fue escultor del Partenón", "Fue atleta olímpico"], r: 0, e: "Plutarco, Vida de Pericles 26." },
      { p: "¿Por qué niega Meliso el movimiento?", o: ["Porque no hay vacío hacia donde moverse", "Porque los dioses lo prohíben", "Porque todo es agua", "Porque el tiempo no existe"], r: 0, e: "DK 30 B7: el vacío no es nada." },
      { p: "¿Qué principio defiende el fragmento 30 B1?", o: ["De la nada, nada surge", "Todo fluye", "Todo es número", "El amor une"], r: 0, e: "Lo que es siempre fue y siempre será." }
    ]
  },
  /* ------------------------------------------------------------------ */
  {
    id: "empedocles", nombre: "Empédocles de Acragante", griego: "Ἐμπεδοκλῆς", emoji: "🌋",
    escuela: "pluralista", ciudad: "Acragante (Sicilia)", fechas: "c. 494 – c. 434 a. C.", nacimiento: -494,
    arje: "Las cuatro raíces + Amor y Odio",
    bio: [
      "Personaje fascinante de Acragante (la actual Agrigento, en Sicilia): poeta, médico, orador, político democrático y, según él mismo, casi un dios que recorría las ciudades venerado por las multitudes.",
      "Escribió dos poemas: Sobre la naturaleza y Purificaciones. En 1999 se publicaron nuevos fragmentos hallados en un papiro de Estrasburgo.",
      "Buscó conciliar a Parménides (nada nace de la nada) con la evidencia del cambio: las cosas no nacen ni mueren, sino que se mezclan y se separan."
    ],
    ideas: [
      "Cuatro raíces eternas: fuego, aire, agua y tierra (más tarde llamadas 'elementos').",
      "Dos fuerzas mueven las raíces: Amor (Philía), que une, y Odio o Discordia (Neîkos), que separa.",
      "El cosmos sigue un ciclo eterno: predominio del Amor (todo unido en una esfera) y del Odio (todo separado).",
      "No hay nacimiento ni muerte absolutos, solo mezcla y separación.",
      "Creía en la transmigración de las almas."
    ],
    fragmentos: [
      { dk: "31 B6 (Sexto Empírico; Aecio)", texto: "Escucha primero las cuatro raíces de todas las cosas: Zeus brillante, Hera dadora de vida, Aidoneo y Nestis, que con sus lágrimas humedece la fuente de los mortales.", nota: "Los dioses representan los elementos; la identificación exacta (cuál es aire, cuál tierra) ya se discutía en la Antigüedad." },
      { dk: "31 B8 (Aecio; Plutarco)", texto: "No hay nacimiento de ninguna de las cosas mortales, ni fin en la muerte funesta, sino solo mezcla y separación de lo mezclado; 'nacimiento' es solo un nombre que le dan los hombres.", nota: "" },
      { dk: "31 B17, 7-8 (Simplicio)", texto: "Unas veces todas las cosas se juntan en una por el Amor, otras veces se separan cada una por el odio de la Discordia.", nota: "" },
      { dk: "31 B117 (Diógenes Laercio VIII 77)", texto: "Pues yo ya fui una vez muchacho y muchacha, arbusto, ave y mudo pez que salta del mar.", nota: "" }
    ],
    curiosidad: "La leyenda (Diógenes Laercio VIII 69) cuenta que Empédocles se arrojó al volcán Etna para que lo creyeran un dios, pero el volcán devolvió una de sus sandalias de bronce. Probablemente es una burla inventada por sus críticos.",
    reflexion: "Empédocles explica el mundo con dos fuerzas: Amor que une y Odio que separa. ¿Ves esas dos fuerzas en tu colegio, tu familia o tu país?",
    quiz: [
      { p: "¿Cuáles son las cuatro raíces de Empédocles?", o: ["Fuego, aire, agua y tierra", "Átomos, vacío, peso y forma", "Número, línea, plano y sólido", "Ser, no ser, pensar y decir"], r: 0, e: "DK 31 B6, expresadas con nombres de dioses." },
      { p: "¿Qué fuerzas mueven las raíces?", o: ["Amor y Odio (Discordia)", "Calor y frío", "Logos y fuego", "Nous y azar"], r: 0, e: "Philía une y Neîkos separa (31 B17)." },
      { p: "Según Empédocles, 'nacer' en realidad es...", o: ["Mezclarse las raíces", "Salir de la nada", "Un regalo de los dioses", "Una ilusión sin causa"], r: 0, e: "DK 31 B8: solo hay mezcla y separación." },
      { p: "¿En qué volcán dice la leyenda que murió Empédocles?", o: ["El Etna", "El Vesubio", "El Nevado del Ruiz", "El Stromboli"], r: 0, e: "Diógenes Laercio VIII 69 recoge la leyenda (probablemente falsa)." }
    ]
  },
  /* ------------------------------------------------------------------ */
  {
    id: "anaxagoras", nombre: "Anaxágoras de Clazómenas", griego: "Ἀναξαγόρας", emoji: "🧠",
    escuela: "pluralista", ciudad: "Clazómenas → Atenas", fechas: "c. 500 – c. 428 a. C.", nacimiento: -500,
    arje: "Las semillas y el Nous (Mente)",
    bio: [
      "Nacido en Jonia, fue el primer filósofo que se estableció en Atenas, donde vivió unos treinta años y fue amigo de Pericles.",
      "Fue acusado de impiedad por afirmar que el Sol es una piedra incandescente más grande que el Peloponeso, y tuvo que abandonar Atenas.",
      "Introdujo en la filosofía el Nous (Mente o Inteligencia) como causa del orden del cosmos. Sócrates, según Platón (Fedón 97b-99c), se entusiasmó al leerlo, aunque luego se decepcionó."
    ],
    ideas: [
      "Al principio todas las cosas estaban juntas en una mezcla infinita.",
      "En todo hay parte de todo: infinitas 'semillas' de cada sustancia (homeomerías, en el vocabulario de Aristóteles).",
      "El Nous (Mente) es ilimitado, autónomo y no mezclado; puso en marcha el giro que ordenó el cosmos.",
      "Nada nace ni perece: nacer es mezclarse, perecer es separarse.",
      "Explicó correctamente que la Luna recibe la luz del Sol y la causa de los eclipses."
    ],
    fragmentos: [
      { dk: "59 B1 (Simplicio, Física 155, 26)", texto: "Todas las cosas estaban juntas, ilimitadas en cantidad y en pequeñez.", nota: "Es el comienzo de su libro." },
      { dk: "59 B12 (Simplicio)", texto: "Las demás cosas participan de una porción de todo, pero el Nous es ilimitado, autónomo y no está mezclado con ninguna cosa, sino que está solo, él por sí mismo… y el Nous ordenó todas las cosas.", nota: "Selección del fragmento, que es largo." },
      { dk: "59 B17 (Simplicio)", texto: "Los griegos no piensan correctamente sobre el nacer y el perecer: ninguna cosa nace ni perece, sino que se mezcla y se separa a partir de las cosas que son. Por eso harían bien en llamar al nacer 'mezclarse' y al perecer 'separarse'.", nota: "" },
      { dk: "59 B10 (Escolio a Gregorio Nacianceno)", texto: "¿Cómo podría nacer el pelo de lo que no es pelo, y la carne de lo que no es carne?", nota: "Argumento para afirmar que en el alimento ya hay partículas de todo." }
    ],
    curiosidad: "Por decir que el Sol era una masa de piedra o metal incandescente (DK 59 A42), Anaxágoras fue juzgado en Atenas. Es uno de los primeros casos conocidos de conflicto entre investigación de la naturaleza y creencias religiosas oficiales.",
    reflexion: "Anaxágoras fue juzgado por una idea científica. ¿Debe haber límites a lo que se puede investigar o decir? Argumenta tu respuesta.",
    quiz: [
      { p: "¿Qué es el Nous para Anaxágoras?", o: ["La Mente o Inteligencia que ordena el cosmos", "El agua primordial", "Un tipo de átomo", "La diosa de la noche"], r: 0, e: "DK 59 B12." },
      { p: "¿Por qué fue acusado de impiedad?", o: ["Por decir que el Sol es una piedra incandescente", "Por negar la existencia de Atenas", "Por robar en el templo", "Por defender a Esparta"], r: 0, e: "Testimonios recogidos en DK 59 A1 y A42." },
      { p: "¿Qué significa 'en todo hay parte de todo'?", o: ["Que cada cosa contiene porciones de todas las sustancias", "Que todo es agua", "Que todo es número", "Que el vacío está en todas partes"], r: 0, e: "Por eso del pan puede formarse carne y pelo (B10)." },
      { p: "¿Con qué famoso político ateniense fue amigo Anaxágoras?", o: ["Pericles", "Solón", "Alejandro Magno", "Julio César"], r: 0, e: "Plutarco, Vida de Pericles." }
    ]
  },
  /* ------------------------------------------------------------------ */
  {
    id: "leucipo", nombre: "Leucipo", griego: "Λεύκιππος", emoji: "⚛️",
    escuela: "atomista", ciudad: "¿Mileto? → Abdera", fechas: "siglo V a. C.", nacimiento: -470,
    arje: "Los átomos y el vacío",
    bio: [
      "Es el fundador del atomismo, aunque sabemos muy poco de su vida: ya en la Antigüedad Epicuro llegó a dudar de que hubiera existido. Hoy se acepta que fue maestro de Demócrito.",
      "Respondió a los eleatas aceptando que el Ser es lleno e indivisible, pero afirmando que también existe el vacío (el no-ser). Así el movimiento vuelve a ser posible.",
      "Su obra se mezcló con la de Demócrito, por eso suele estudiarse a ambos juntos."
    ],
    ideas: [
      "La realidad está formada por átomos (indivisibles) y vacío.",
      "Los átomos son infinitos, eternos, macizos y se diferencian por forma, orden y posición.",
      "El vacío existe tanto como los átomos: permite el movimiento.",
      "Todo ocurre por necesidad, nada por azar."
    ],
    fragmentos: [
      { dk: "67 B2 (Aecio I 25, 4)", texto: "Nada sucede al azar, sino que todo ocurre por una razón y por necesidad.", nota: "Es el único fragmento literal que conservamos de Leucipo." },
      { dk: "67 A6 (Aristóteles, Metafísica I 4, 985b4)", texto: "Leucipo y su compañero Demócrito dicen que los elementos son lo lleno y lo vacío, llamando a lo uno 'ser' y a lo otro 'no-ser'… y que las diferencias son tres: figura, orden y posición.", nota: "" }
    ],
    curiosidad: "Aristóteles explica las tres diferencias de los átomos con letras: A se distingue de N por la figura; AN de NA por el orden; y Z de N por la posición (una N girada parece una Z).",
    reflexion: "Leucipo dice que nada sucede por azar. ¿Estás de acuerdo? ¿Qué consecuencias tendría para la libertad humana?",
    quiz: [
      { p: "¿Qué significa 'átomo'?", o: ["Indivisible", "Pequeño fuego", "Semilla", "Número"], r: 0, e: "A-tomos: que no se puede cortar." },
      { p: "¿Qué agregó Leucipo frente a los eleatas?", o: ["La existencia del vacío", "La existencia de los dioses", "El agua como principio", "Las cuatro raíces"], r: 0, e: "Con el vacío, el movimiento vuelve a ser posible." },
      { p: "¿Qué afirma el fragmento 67 B2?", o: ["Nada sucede al azar, todo ocurre por razón y necesidad", "Todo fluye", "El hombre es la medida", "Todo está lleno de dioses"], r: 0, e: "Único fragmento literal de Leucipo." },
      { p: "¿En qué se diferencian los átomos?", o: ["En figura, orden y posición", "En color, sabor y olor", "En edad, tamaño y alma", "En nada, son idénticos"], r: 0, e: "Aristóteles, Metafísica 985b (DK 67 A6)." }
    ]
  },
  /* ------------------------------------------------------------------ */
  {
    id: "democrito", nombre: "Demócrito de Abdera", griego: "Δημόκριτος", emoji: "😄",
    escuela: "atomista", ciudad: "Abdera (Tracia)", fechas: "c. 460 – c. 370 a. C.", nacimiento: -460,
    arje: "Átomos, vacío y alegría serena",
    bio: [
      "Discípulo de Leucipo, nacido en Abdera. Fue un sabio enciclopédico: Diógenes Laercio le atribuye unas setenta obras sobre física, ética, matemáticas, música y técnica.",
      "Murió después que Sócrates, por eso llamarlo 'presocrático' es más una clasificación temática que cronológica.",
      "La tradición posterior lo llamó 'el filósofo que ríe', frente a Heráclito, 'el que llora'. Su ética propone la euthymía: un ánimo sereno y equilibrado."
    ],
    ideas: [
      "Solo existen realmente átomos y vacío; colores, sabores y temperaturas son 'por convención'.",
      "Dos formas de conocimiento: la 'bastarda' de los sentidos y la 'legítima' de la razón.",
      "La verdad está en lo profundo: el conocimiento humano es limitado.",
      "Ética de la euthymía: la felicidad depende del alma, no de la riqueza.",
      "Influyó en Epicuro, en Lucrecio y, siglos después, en la química moderna (Dalton)."
    ],
    fragmentos: [
      { dk: "68 B125 (Galeno)", texto: "Por convención lo dulce, por convención lo amargo, por convención lo caliente, por convención lo frío, por convención el color; en realidad, átomos y vacío.", nota: "" },
      { dk: "68 B11 (Sexto Empírico)", texto: "Hay dos formas de conocimiento: una legítima y otra bastarda. A la bastarda pertenecen la vista, el oído, el olfato, el gusto y el tacto; la legítima está separada de esta.", nota: "" },
      { dk: "68 B117 (Diógenes Laercio IX 72)", texto: "En realidad no sabemos nada, pues la verdad está en lo profundo.", nota: "" },
      { dk: "68 B171 (Estobeo)", texto: "La felicidad no habita en los rebaños ni en el oro: el alma es la morada del destino (daímon).", nota: "" }
    ],
    curiosidad: "En 1803, el químico John Dalton recuperó la palabra 'átomo' para su teoría química. Aunque los átomos de la ciencia moderna sí se pueden dividir, el nombre honra a Leucipo y Demócrito.",
    reflexion: "Demócrito dice que los colores y sabores existen 'por convención'. ¿Crees que el rojo que tú ves es el mismo que ve tu compañero?",
    quiz: [
      { p: "Según Demócrito, ¿qué existe 'en realidad'?", o: ["Átomos y vacío", "Agua y aire", "Amor y Odio", "Número y armonía"], r: 0, e: "DK 68 B125." },
      { p: "¿Qué es el conocimiento 'bastardo' para Demócrito?", o: ["El de los sentidos", "El de la razón", "El de los dioses", "El de los poetas"], r: 0, e: "DK 68 B11." },
      { p: "¿Qué es la euthymía?", o: ["Un ánimo sereno y equilibrado", "Un tipo de átomo", "Un instrumento musical", "Una escuela de Atenas"], r: 0, e: "Ideal ético de Demócrito." },
      { p: "¿Qué científico del siglo XIX recuperó la palabra 'átomo'?", o: ["John Dalton", "Isaac Newton", "Albert Einstein", "Galileo Galilei"], r: 0, e: "Dalton propuso su teoría atómica a comienzos del siglo XIX." },
      { p: "¿Por qué Demócrito no fue estrictamente 'presocrático' en el tiempo?", o: ["Porque murió después que Sócrates", "Porque nació en Roma", "Porque fue alumno de Platón", "Porque vivió en la Edad Media"], r: 0, e: "Sócrates murió en el 399 a. C.; Demócrito, hacia el 370 a. C." }
    ]
  }
];

/* --------------------------------------------------------------------------
   Juego "Duelo": ¿Heráclito o Parménides?
   -------------------------------------------------------------------------- */
const DUELO = [
  { t: "Todo cambia constantemente.", lado: "heraclito" },
  { t: "El cambio es una ilusión de los sentidos.", lado: "parmenides" },
  { t: "Los contrarios forman una unidad: día y noche, vida y muerte.", lado: "heraclito" },
  { t: "Lo que es, es; y lo que no es, no es.", lado: "parmenides" },
  { t: "El cosmos es un fuego siempre vivo.", lado: "heraclito" },
  { t: "El Ser es como una esfera bien redonda.", lado: "parmenides" },
  { t: "La guerra es padre de todas las cosas.", lado: "heraclito" },
  { t: "Pensar y ser son lo mismo.", lado: "parmenides" },
  { t: "El Ser no nace ni perece, es inmóvil.", lado: "parmenides" },
  { t: "A los que entran en los mismos ríos les fluyen aguas distintas.", lado: "heraclito" },
  { t: "No te fíes del ojo que no ve ni del oído que resuena: juzga con la razón.", lado: "parmenides" },
  { t: "El camino hacia arriba y hacia abajo es uno y el mismo.", lado: "heraclito" },
  { t: "La naturaleza gusta de ocultarse.", lado: "heraclito" },
  { t: "El no-ser no puede pensarse ni decirse.", lado: "parmenides" }
];

/* --------------------------------------------------------------------------
   Taller del investigador: leer citas DK
   -------------------------------------------------------------------------- */
const TALLER = [
  { p: "La cita '22 B30' corresponde a…", o: ["Un fragmento literal de Heráclito", "Un testimonio sobre Heráclito", "Un fragmento de Parménides", "Una imitación posterior de Tales"], r: 0, e: "22 = Heráclito, B = fragmento literal." },
  { p: "La cita '11 A12' corresponde a…", o: ["Un testimonio sobre Tales", "Un fragmento literal de Tales", "Un verso de Parménides", "Una carta de Pitágoras"], r: 0, e: "11 = Tales; A = testimonio (aquí, Aristóteles)." },
  { p: "¿Qué número de capítulo tiene Parménides en Diels-Kranz?", o: ["28", "22", "68", "31"], r: 0, e: "28 = Parménides; 22 = Heráclito; 68 = Demócrito; 31 = Empédocles." },
  { p: "¿Qué número de capítulo corresponde a Demócrito?", o: ["68", "59", "12", "44"], r: 0, e: "68 = Demócrito; 59 = Anaxágoras; 12 = Anaximandro; 44 = Filolao." },
  { p: "Si un texto es una 'fuente secundaria antigua', significa que…", o: ["Un autor posterior cita o resume al filósofo", "El filósofo lo escribió en su juventud", "Es un libro moderno de texto", "Es una inscripción en piedra del filósofo"], r: 0, e: "Los presocráticos nos llegan a través de citadores como Simplicio o Sexto Empírico." },
  { p: "¿Quién conservó el fragmento de Anaximandro (12 B1)?", o: ["Simplicio, siguiendo a Teofrasto", "Homero", "Sócrates", "Cicerón"], r: 0, e: "Simplicio (s. VI d. C.) lo copia de Teofrasto (s. IV a. C.)." },
  { p: "¿Qué es la 'doxografía'?", o: ["La recopilación antigua de las opiniones de los filósofos", "El arte de escribir poemas", "La ciencia de los sueños", "Un tipo de mapa"], r: 0, e: "De dóxa (opinión) + graphein (escribir). Su gran estudio moderno es de H. Diels (1879)." },
  { p: "Encuentras en Internet: 'Panta rhei' — Heráclito, fragmento B1. ¿Qué haces como investigador?", o: ["Verifico: no es un fragmento literal, es una síntesis posterior", "Lo copio en mi trabajo sin más", "Supongo que es correcto porque es famoso", "Le pongo otro número"], r: 0, e: "Rigor: contrastar con la edición DK o con fuentes académicas." },
  { p: "¿Qué indica la letra C en Diels-Kranz?", o: ["Imitaciones o ecos posteriores", "Fragmentos completos", "Cartas auténticas", "Comentarios de Aristóteles"], r: 0, e: "C = imitaciones; se usan poco." },
  { p: "¿Por qué un testimonio de Aristóteles debe leerse con cuidado?", o: ["Porque interpreta a los presocráticos desde su propia filosofía", "Porque Aristóteles mentía siempre", "Porque no sabía griego", "Porque vivió antes que ellos"], r: 0, e: "Aristóteles lee a sus predecesores buscando sus 'causas', lo que puede deformarlos." }
];

/* Preguntas del examen final: se toman aleatoriamente de todos los quices. */
const NIVELES = [
  { xp: 0, nombre: "Curioso del asombro" },
  { xp: 120, nombre: "Aprendiz de Mileto" },
  { xp: 300, nombre: "Physiólogos" },
  { xp: 550, nombre: "Oyente del Logos" },
  { xp: 850, nombre: "Guardián del Ser" },
  { xp: 1250, nombre: "Sabio de la Magna Grecia" },
  { xp: 1800, nombre: "Maestro del Arjé" }
];

const INSIGNIAS = [
  { id: "primer_paso", nombre: "Primer asombro", emoji: "✨", desc: "Completa la Puerta de entrada." },
  { id: "milesio", nombre: "Ciudadano de Mileto", emoji: "⛵", desc: "Completa Tales, Anaximandro y Anaxímenes." },
  { id: "numero", nombre: "Armonía del número", emoji: "🎵", desc: "Completa a los pitagóricos." },
  { id: "critico", nombre: "Crítico de los dioses", emoji: "🐂", desc: "Completa a Jenófanes." },
  { id: "rio", nombre: "Nadador del río", emoji: "🌊", desc: "Completa a Heráclito." },
  { id: "eleata", nombre: "Guardián de Elea", emoji: "🛡️", desc: "Completa Parménides, Zenón y Meliso." },
  { id: "pluralista", nombre: "Mezclador cósmico", emoji: "🌈", desc: "Completa Empédocles y Anaxágoras." },
  { id: "atomista", nombre: "Cazador de átomos", emoji: "⚛️", desc: "Completa Leucipo y Demócrito." },
  { id: "detective", nombre: "Detective de fragmentos", emoji: "🔎", desc: "Acierta 8 de 10 en '¿Quién lo dijo?'." },
  { id: "memoria", nombre: "Memoria de Mnemósine", emoji: "🧩", desc: "Completa el juego de parejas del arjé." },
  { id: "cronos", nombre: "Señor de Cronos", emoji: "⏳", desc: "Ordena una línea del tiempo sin errores." },
  { id: "aquiles", nombre: "Alcanzaste a la tortuga", emoji: "🐢", desc: "Explora la paradoja de Aquiles." },
  { id: "duelista", nombre: "Árbitro del duelo", emoji: "⚔️", desc: "Logra 90 % en el Duelo Heráclito vs. Parménides." },
  { id: "investigador", nombre: "Investigador DK", emoji: "📜", desc: "Logra 80 % en el Taller del investigador." },
  { id: "pensador", nombre: "Pensador del diario", emoji: "🖋️", desc: "Escribe 3 reflexiones." },
  { id: "oraculo", nombre: "Elegido del Oráculo", emoji: "🏺", desc: "Aprueba el Examen del Oráculo (80 % o más)." },
  { id: "todos", nombre: "Ruta completa", emoji: "🏆", desc: "Completa las 14 estaciones de la Ruta." }
];

/* Mapa: coordenadas reales aproximadas (latitud, longitud) */
const CIUDADES = [
  { n: "Mileto", lat: 37.53, lon: 27.28, f: ["tales", "anaximandro", "anaximenes"] },
  { n: "Éfeso", lat: 37.94, lon: 27.34, f: ["heraclito"] },
  { n: "Colofón", lat: 38.12, lon: 27.14, f: ["jenofanes"] },
  { n: "Samos", lat: 37.70, lon: 26.94, f: ["pitagoras", "meliso"] },
  { n: "Clazómenas", lat: 38.36, lon: 26.77, f: ["anaxagoras"] },
  { n: "Abdera", lat: 40.95, lon: 24.98, f: ["democrito", "leucipo"] },
  { n: "Atenas", lat: 37.98, lon: 23.73, f: ["anaxagoras"] },
  { n: "Elea", lat: 40.16, lon: 15.15, f: ["parmenides", "zenon"] },
  { n: "Crotona", lat: 39.08, lon: 17.12, f: ["pitagoras"] },
  { n: "Acragante", lat: 37.29, lon: 13.59, f: ["empedocles"] }
];

const FUENTES = [
  { t: "Curd, P. (2020). Presocratic Philosophy. Stanford Encyclopedia of Philosophy.", u: "https://plato.stanford.edu/entries/presocratics/" },
  { t: "Internet Encyclopedia of Philosophy: Presocratics.", u: "https://iep.utm.edu/presocra/" },
  { t: "Diels, H. y Kranz, W. (1951-1952). Die Fragmente der Vorsokratiker (6.ª ed.). Berlín: Weidmann.", u: "" },
  { t: "Kirk, G. S., Raven, J. E. y Schofield, M. (2014). Los filósofos presocráticos (2.ª ed.). Madrid: Gredos.", u: "" },
  { t: "Eggers Lan, C., Juliá, V. y otros (1978-1980). Los filósofos presocráticos I-III. Madrid: Gredos.", u: "" },
  { t: "Huffman, C. Philolaus. Stanford Encyclopedia of Philosophy.", u: "https://plato.stanford.edu/entries/philolaus/" },
  { t: "Graham, D. W. Heraclitus. Stanford Encyclopedia of Philosophy.", u: "https://plato.stanford.edu/entries/heraclitus/" },
  { t: "Palmer, J. Parmenides. Stanford Encyclopedia of Philosophy.", u: "https://plato.stanford.edu/entries/parmenides/" }
];
