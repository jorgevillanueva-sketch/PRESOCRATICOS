/* =====================================================================
   PLAN ANUAL 2027 · FILOSOFÍA 10.º Y 11.º
   Fuente: «Ecosistema docente de Filosofía 2027», sección 3 (malla
   curricular aceptada por el docente el 15-12-2026), sección 4.2
   (estrategias) y sección 6.1 (formato institucional de plan de clase).
   - 40 semanas en 3 periodos (13, 13 y 14). 3 horas semanales = 3 sesiones
     de 60 min con 5 min de descanso pedagógico (Decreto 277 de 2025).
   - Cada semana: S1 Exploración (20) + Estructuración (35);
                  S2 Estructuración (15) + Práctica (40);
                  S3 Reto de lectura (20, parte de la práctica) + Evaluación (20)
                     + margen de 15 min (repaso, nivelación o lo que falte).
   - Lo que está en «foco» y «reto» de cada semana es una PROPUESTA de
     reparto de los contenidos de la malla: el docente la ajusta.
   - Las semanas se vuelven fechas con el calendario académico 2027 de la
     Secretaría de Educación del Atlántico (Resolución 5140 de 2026): 40 semanas
     lectivas entre el 1 de febrero y el 5 de diciembre de 2027. Las fechas de los
     3 periodos del SIEE no están en esa resolución: las pone el docente en Ajustes.
   Sin datos de estudiantes.
   ===================================================================== */
window.PLAN2027 = {
  fuente: "Ecosistema docente de Filosofía 2027 (malla aceptada el 15-12-2026)",
  /* Resolución 5140 del 17 de diciembre de 2026, Secretaría de Educación del Atlántico
     (modifica la Resolución 4377 de 2026), artículos 3.º, 4.º y 5.º. Copia en docs/calendario/. */
  calendario: {
    fuente: "Resolución 5140 de 2026 de la Secretaría de Educación del Atlántico",
    inicio: "2027-02-01", fin: "2027-12-05",
    semestres: [{ n: 1, desde: "2027-02-01", hasta: "2027-06-27" }, { n: 2, desde: "2027-07-12", hasta: "2027-12-05" }],
    recesos: [
      { nombre: "Semana Santa (receso estudiantil y desarrollo institucional)", desde: "2027-03-22", hasta: "2027-03-28" },
      { nombre: "Receso estudiantil y vacaciones de mitad de año", desde: "2027-06-28", hasta: "2027-07-11" },
      { nombre: "Receso estudiantil de octubre y desarrollo institucional", desde: "2027-10-11", hasta: "2027-10-17" }
    ]
  },
  /* Formato 6.1: Exploración 20, Estructuración 50, Práctica 60 (incluye el
     Reto de lectura de 20 min) y Evaluación 20 = 150 min. Tres sesiones de
     60 min con 5 de descanso dan 165: quedan 15 min de margen en la sesión 3. */
  sesiones: [
    [{ nombre: "Exploración", min: 20, f: "exploracion" }, { nombre: "Estructuración", min: 35, f: "estructuracion" }],
    [{ nombre: "Estructuración", min: 15, f: "estructuracion" }, { nombre: "Práctica o transferencia", min: 40, f: "practica" }],
    [{ nombre: "Práctica: Reto de lectura", min: 20, f: "reto" }, { nombre: "Evaluación", min: 20, f: "evaluacion" }, { nombre: "Margen", min: 15, f: "margen" }]
  ],
  grados: {
    "10": {
      titulo: "El asombro de pensar el mundo",
      periodos: [
        { n: 1, desde: 1, hasta: 13, titulo: "El asombro y el origen del pensamiento", pregunta: "¿Pueden las preguntas de un adolescente cambiar su forma de ver el mundo?" },
        { n: 2, desde: 14, hasta: 26, titulo: "Fe, razón y dignidad humana", pregunta: "¿Pueden dialogar la fe y la razón, y qué hace digno a todo ser humano?" },
        { n: 3, desde: 27, hasta: 40, titulo: "Conocimiento, ciudadanía y derechos", pregunta: "¿Qué podemos conocer con certeza y cómo debemos vivir juntos?" }
      ],
      unidades: [
        { u: 1, s: [1, 2], titulo: "La pregunta filosófica", pregunta: "¿Tus preguntas raras importan?",
          contenidos: "Asombro (Platón, Teeteto; Aristóteles, Metafísica I); pregunta cotidiana, científica y filosófica; pacto de aula; instalación de las apps en el celular",
          desempeno: "Clasifica preguntas y formula una pregunta filosófica propia", evidencia: "Muro de preguntas y pacto de aula firmado", nucleo: "C, Cv",
          icfes: "Identificar y ubicar información local", app: "",
          fases: { exploracion: "Lluvia de preguntas en papelitos: lo que les intriga de la vida, el mundo y el futuro.", estructuracion: "El asombro según Platón y Aristóteles; diferencia entre pregunta cotidiana, científica y filosófica. Comunidad de indagación para clasificar el muro de preguntas.", practica: "Construcción del pacto de aula (sección 6.2) y presentación de la Odisea del Logos; sorteo de escuelas e instalación de las apps.", evaluacion: "Cada estudiante formula una pregunta filosófica propia y la justifica en una línea (criterio Actitud filosófica)." },
          recursos: "Papelitos, marcadores, tablero; pacto de aula impreso; QR del aula", ajuste: "Formular la pregunta de forma oral o con un dibujo",
          focos: { 1: "Asombro y tipos de pregunta; muro de preguntas; presentación del curso, criterios y rúbricas (semana 1 del periodo)", 2: "Pacto de aula firmado; escuelas de la Odisea del Logos; instalación de las apps; diagnóstico de lectura" },
          retos: { 1: "Platón, Teeteto (155d): el asombro como origen de la filosofía", 2: "Aristóteles, Metafísica I (982b): por qué empezaron los seres humanos a filosofar" } },
        { u: 2, s: [3, 4, 5], titulo: "App ARJÉ. Del mito al logos", pregunta: "¿Cómo pasamos de explicar con dioses a explicar con razones?",
          contenidos: "Mito y explicación racional; presocráticos: Mileto, pitagóricos, Jenófanes, Heráclito, Elea, pluralistas y atomistas; mitos indígenas y afrocaribeños",
          desempeno: "Compara una explicación mítica y una racional sobre el origen del mundo", evidencia: "App ARJÉ (nota 1) y cuadro comparativo", nucleo: "C, Cr",
          icfes: "Relacionar e interpretar información", app: "ARJÉ", casilla: "Académica 1",
          fases: { exploracion: "Narración de un mito de origen griego y uno indígena o afrocaribeño; pregunta: ¿cómo pasamos de explicar con dioses a explicar con razones?", estructuracion: "Contexto de los presocráticos y lectura de fragmentos breves; el arjé de cada escuela.", practica: "Estaciones de la app ARJÉ y cuadro comparativo mito/logos en grupos.", evaluacion: "Cuadro comparativo con rúbrica (Comprensión conceptual) y avance en la app." },
          recursos: "App ARJÉ, fragmentos presocráticos impresos, tablero", ajuste: "Cuadro comparativo como dibujo o historieta explicada oralmente",
          focos: { 3: "Mito y logos; la escuela de Mileto (Tales, Anaximandro, Anaxímenes)", 4: "Pitagóricos, Jenófanes y Heráclito (el cambio); Parménides y Zenón (Elea)", 5: "Pluralistas y atomistas; mitos indígenas y afrocaribeños; cierre de la app ARJÉ (nota en la casilla académica 1)" },
          retos: { 3: "Fragmentos de Tales y Anaximandro sobre el principio de todo", 4: "Heráclito: «no es posible bañarse dos veces en el mismo río»", 5: "Fragmento de Demócrito sobre los átomos y el vacío" } },
        { u: 3, s: [6, 7], titulo: "App PAIDEÍA, parte 1. Sócrates y el arte de argumentar", pregunta: "¿Por qué molestaba tanto Sócrates?",
          contenidos: "Atenas del siglo V a. C.; ironía, élenchos y mayéutica; virtud es saber; Apología; argumento, premisa, conclusión; falacias ad hominem, de autoridad y del hombre de paja",
          desempeno: "Identifica tesis, premisas y falacias en un texto breve", evidencia: "Mapa argumental y diálogo socrático", nucleo: "C, Cr, Di",
          objetivo: "Identificar tesis, premisas y falacias en un texto breve y usarlas en un diálogo socrático",
          contenidos61: "Ironía y mayéutica; Apología (fragmento); argumento, premisa, conclusión; falacias ad hominem, de autoridad y del hombre de paja",
          evidencia61: "Mapa argumental de un fragmento de la Apología; participación en el diálogo socrático",
          icfes: "Relacionar e interpretar información; evaluar y reflexionar", app: "PAIDEÍA",
          fases: { exploracion: "Pregunta detonante: «¿Es más sabio quien sabe que no sabe?». Votación con los dedos y tres razones al tablero.", estructuracion: "Lectura guiada de un fragmento de la Apología; mini lección sobre la estructura del argumento; cazador de falacias con tres publicaciones de redes.", practica: "Diálogo socrático por escuelas sobre «¿Qué es la amistad?»: un estudiante hace de Sócrates y otro de observador con lista de chequeo.", evaluacion: "Mapa argumental individual con rúbrica (criterio Pensamiento crítico); puntos de Logos para la escuela." },
          recursos: "Fragmento impreso de la Apología, tablero, cronómetro, tarjetas de falacias; estaciones de Sócrates de la app PAIDEÍA", ajuste: "Fragmento abreviado con glosario y opción de mapa oral",
          focos: { 6: "Atenas del siglo V a. C.; ironía y mayéutica; «solo sé que no sé nada»; Apología", 7: "Argumento, premisa y conclusión; falacias ad hominem, de autoridad y del hombre de paja; diálogo socrático" },
          retos: { 6: "Platón, Apología de Sócrates: el oráculo de Delfos y la sabiduría humana", 7: "Platón, Apología: «una vida sin examen no merece ser vivida»" } },
        { u: 4, s: [8, 9], titulo: "App PAIDEÍA, parte 2. Platón y Aristóteles", pregunta: "¿Estamos viendo solo sombras? ¿Para qué vivimos?",
          contenidos: "Teoría de las Ideas, caverna y línea; el alma y la ciudad justa; sustancia y causas; lógica y silogismo; felicidad y justo medio; el ser humano como animal político",
          desempeno: "Explica la caverna con un ejemplo de redes sociales", evidencia: "App PAIDEÍA (nota 2) y representación o cómic", nucleo: "C, M, Cv",
          icfes: "Relacionar e interpretar información", app: "PAIDEÍA", casilla: "Académica 2",
          fases: { exploracion: "Escena de una película sobre una realidad fabricada (por ejemplo, El show de Truman) y pregunta: ¿estamos viendo solo sombras?", estructuracion: "Lectura guiada de la alegoría de la caverna; mundo sensible e inteligible; Aristóteles: sustancia, cuatro causas, silogismo, felicidad y justo medio.", practica: "«Sal de la caverna»: cómic o meme que explique la caverna con las redes sociales; estaciones de la app PAIDEÍA.", evaluacion: "Rúbrica de Comprensión conceptual y Aplicación y creatividad; cierre de la app PAIDEÍA (casilla académica 2)." },
          recursos: "App PAIDEÍA, fragmento de República VII, video beam", ajuste: "Presentar la caverna moderna como relato oral, dramatización o dibujo",
          focos: { 8: "Platón: teoría de las Ideas, caverna y línea; el alma y la ciudad justa", 9: "Aristóteles: sustancia y causas, lógica y silogismo, felicidad y justo medio, animal político; cierre de PAIDEÍA (casilla académica 2)" },
          retos: { 8: "Platón, República VII: la alegoría de la caverna (fragmento)", 9: "Aristóteles, Ética a Nicómaco II: la virtud como término medio" } },
        { u: 5, s: [10, 11, 12], titulo: "App ATARAXÍA. Filosofías para tiempos difíciles", pregunta: "¿Se puede ser feliz cuando todo va mal?",
          contenidos: "Cínicos (Diógenes, Crates e Hiparquia); Epicuro y Lucrecio; estoicos (Zenón, Epicteto, Séneca, Marco Aurelio); escépticos (Pirrón, Cicerón); Plotino e Hipatia de Alejandría",
          desempeno: "Contrasta dos respuestas antiguas sobre la felicidad", evidencia: "App ATARAXÍA (nota 3) y exposición por grupos", nucleo: "M, Di",
          icfes: "Evaluar y reflexionar sobre forma y contenido", app: "ATARAXÍA", casilla: "Académica 3",
          fases: { exploracion: "Pregunta: ¿se puede ser feliz cuando todo va mal? Cada escuela escribe su receta de la felicidad.", estructuracion: "Las escuelas helenísticas como respuestas a tiempos de crisis: cínicos, epicúreos, estoicos y escépticos; Plotino e Hipatia.", practica: "Estaciones de la app ATARAXÍA; cada escuela prepara la exposición de una filosofía helenística aplicada a un problema actual.", evaluacion: "Exposición por grupos con rúbrica (Actitud filosófica y Pensamiento crítico); cierre de la app (casilla académica 3)." },
          recursos: "App ATARAXÍA, fragmentos impresos, cronómetro", ajuste: "Participación escrita o en grupo pequeño para quien tiene ansiedad al exponer",
          focos: { 10: "Cínicos (Diógenes, Crates e Hiparquia) y Epicuro y Lucrecio", 11: "Estoicos: Zenón, Epicteto, Séneca y Marco Aurelio; lo que depende y no depende de mí", 12: "Escépticos (Pirrón, Cicerón); Plotino e Hipatia; exposiciones; cierre de ATARAXÍA (casilla académica 3)" },
          retos: { 10: "Epicuro, Carta a Meneceo: el placer y la ausencia de dolor", 11: "Epicteto, Enquiridión 1: lo que depende y lo que no depende de nosotros", 12: "Séneca, Cartas a Lucilio 1: sobre el aprovechamiento del tiempo" } },
        { u: 6, s: [13], titulo: "Cierre del periodo 1", pregunta: "¿Qué aprendimos a preguntar?",
          contenidos: "Prueba acumulativa tipo ICFES; autoevaluación; nivelación", desempeno: "Resuelve preguntas de Lectura crítica con textos filosóficos", evidencia: "Prueba y portafolio", nucleo: "Cr",
          icfes: "Las tres competencias de Lectura crítica", app: "", casilla: "Académica 6 (el Juicio)",
          fases: { exploracion: "Repaso por escuelas con la pregunta problema del periodo.", estructuracion: "Instrucciones del Juicio del periodo (prueba acumulativa tipo ICFES).", practica: "El Juicio: prueba acumulativa tipo ICFES; autoevaluación (sección 6.5).", evaluacion: "Revisión de resultados; plan de nivelación para quien queda en Bajo (acta, sección 6.3)." },
          recursos: "Prueba impresa, formato de autoevaluación, acta de nivelación", ajuste: "Prueba en dos bloques y con lectura en voz alta si el PIAR lo indica",
          focos: { 13: "El Juicio del periodo 1 (prueba acumulativa, casilla académica 6), autoevaluación y nivelación; registro en Ángela 1290" },
          retos: { 13: "Repaso: un fragmento de los vistos en el periodo, con preguntas por competencia" } },
        { u: 7, s: [14, 15, 16, 17], titulo: "App CONFESSIO. Atenas y Jerusalén", pregunta: "¿Qué tiene que ver la fe con la razón?",
          contenidos: "Pablo en el Areópago; Justino, Tertuliano, Clemente y Macrina; Agustín: el corazón inquieto, el tiempo, el mal, «si me engaño, existo» y las dos ciudades; Boecio: la Fortuna, la persona y la libertad",
          desempeno: "Explica la respuesta de Agustín o de Boecio a una pregunta propia sobre el tiempo, el mal o la libertad", evidencia: "App CONFESSIO (nota 1) y comentario de un fragmento de las Confesiones", nucleo: "C, M, Cr",
          icfes: "Relacionar e interpretar información", app: "CONFESSIO", casilla: "Académica 1",
          fases: { exploracion: "Pregunta del periodo y del día: ¿qué tiene que ver la fe con la razón? Debate de posiciones rotadas.", estructuracion: "El encuentro de Atenas y Jerusalén; Agustín y Boecio a partir de fragmentos breves.", practica: "Estaciones de la app CONFESSIO; comentario guiado de un fragmento de las Confesiones.", evaluacion: "Comentario de texto con rúbrica (Comprensión conceptual); avance en la app." },
          recursos: "App CONFESSIO, fragmentos impresos", ajuste: "Fragmento de 150 palabras con glosario y audio",
          focos: { 14: "Inicio del periodo 2: criterios y rúbricas; Pablo en el Areópago; Justino, Tertuliano, Clemente y Macrina", 15: "Agustín: el corazón inquieto y el tiempo", 16: "Agustín: el mal, «si me engaño, existo» y las dos ciudades", 17: "Boecio: la Fortuna, la persona y la libertad; cierre de CONFESSIO (casilla académica 1)" },
          retos: { 14: "Hechos de los Apóstoles 17: Pablo en el Areópago", 15: "Agustín, Confesiones XI: «¿Qué es, pues, el tiempo?»", 16: "Agustín, La ciudad de Dios XI, 26: «si me engaño, existo»", 17: "Boecio, La consolación de la filosofía II: la rueda de la Fortuna" } },
        { u: 8, s: [18, 19, 20, 21], titulo: "App SUMMA. Escolástica y tres culturas", pregunta: "¿Se puede demostrar que Dios existe? ¿Obliga una ley injusta?",
          contenidos: "Nace la universidad; Anselmo, Abelardo y Eloísa; Avicena, Averroes y Maimónides; Toledo, ciudad de traductores; Tomás de Aquino: cinco vías, ley, ley injusta y robo por hambre (gancho: el nombre del municipio); Ockham; en clase, la ley injusta y la resistencia sin violencia, de Tomás de Aquino a Martin Luther King y Gandhi (Cátedra de la Paz)",
          desempeno: "Evalúa un argumento de Tomás de Aquino sobre la ley y lo aplica a un caso actual", evidencia: "App SUMMA (nota 2) y disputa en clase", nucleo: "C, M, Di",
          icfes: "Evaluar y reflexionar sobre forma y contenido", app: "SUMMA", casilla: "Académica 2",
          fases: { exploracion: "Gancho: ¿por qué nuestro municipio se llama Santo Tomás? Pregunta: ¿obliga una ley injusta?", estructuracion: "La universidad medieval y las tres culturas; las cinco vías y la teoría de la ley de Tomás de Aquino.", practica: "Estaciones de la app SUMMA; disputa escolástica por escuelas (objeciones, sed contra, respuesta).", evaluacion: "Disputa con rúbrica de debate; aplicación de la ley injusta a un caso actual (Cátedra de la Paz)." },
          recursos: "App SUMMA, fragmentos impresos, tarjetas de disputa", ajuste: "Rol escrito en la disputa para quien no quiere hablar en público",
          focos: { 18: "Nace la universidad; Anselmo; Abelardo y Eloísa", 19: "Avicena, Averroes y Maimónides; Toledo, ciudad de traductores", 20: "Tomás de Aquino: cinco vías; la ley, la ley injusta y el robo por hambre", 21: "Ockham; la resistencia sin violencia (Luther King y Gandhi, Cátedra de la Paz); disputa; cierre de SUMMA (casilla académica 2)" },
          retos: { 18: "Anselmo, Proslogion 2: el argumento ontológico", 19: "Averroes, Tratado decisivo: armonía entre filosofía y religión", 20: "Tomás de Aquino, Suma teológica I-II, q. 96, a. 4: ¿obliga la ley injusta?", 21: "Martin Luther King, Carta desde la cárcel de Birmingham: leyes justas e injustas" } },
        { u: 9, s: [22, 23, 24, 25], titulo: "App RINASCITA. Renacimiento y Escuela de Salamanca", pregunta: "¿Qué nos hace dignos? ¿Tenían derechos los pueblos de América?",
          contenidos: "Petrarca, Pico (dignidad del ser humano), Christine de Pizan y Erasmo; Maquiavelo y Moro; Copérnico, Galileo y Bruno; Montaigne; Montesinos, Vitoria, Las Casas y Suárez",
          desempeno: "Argumenta sobre la dignidad humana y los derechos de los pueblos indígenas a partir del debate de Valladolid", evidencia: "App RINASCITA (nota 3) y debate de Valladolid", nucleo: "M, Di, Cr",
          icfes: "Evaluar y reflexionar sobre forma y contenido", app: "RINASCITA", casilla: "Académica 3",
          fases: { exploracion: "Pregunta: ¿qué nos hace dignos? Cada estudiante escribe una razón y se agrupan en el tablero.", estructuracion: "Humanismo y dignidad (Pico, Christine de Pizan, Erasmo); poder y utopía (Maquiavelo, Moro); revolución científica; Montaigne; Escuela de Salamanca.", practica: "Estaciones de la app RINASCITA; preparación por escuelas del debate de Valladolid (Las Casas y Sepúlveda).", evaluacion: "Debate de Valladolid con rúbrica (Pensamiento crítico y Actitud filosófica); cierre de la app (casilla académica 3)." },
          recursos: "App RINASCITA, fragmentos impresos, tarjetas de roles", ajuste: "Roles con texto de apoyo para leer la intervención",
          focos: { 22: "Petrarca, Pico (dignidad del ser humano), Christine de Pizan y Erasmo", 23: "Maquiavelo y Moro; Copérnico, Galileo y Bruno", 24: "Montaigne; Montesinos, Vitoria, Las Casas y Suárez", 25: "Debate de Valladolid; cierre de RINASCITA (casilla académica 3)" },
          retos: { 22: "Pico della Mirandola, Discurso sobre la dignidad del hombre (fragmento)", 23: "Maquiavelo, El príncipe XVII: si es mejor ser amado o temido", 24: "Montaigne, Ensayos I, 31: «De los caníbales»", 25: "Bartolomé de las Casas, Brevísima relación de la destrucción de las Indias (fragmento)" } },
        { u: 10, s: [26], titulo: "Cierre del periodo 2", pregunta: "¿Pueden dialogar la fe y la razón?",
          contenidos: "Prueba acumulativa; autoevaluación; nivelación", desempeno: "Evalúa la validez de un argumento sobre fe, razón o dignidad", evidencia: "Prueba y portafolio", nucleo: "Cr",
          icfes: "Las tres competencias de Lectura crítica", app: "", casilla: "Académica 6 (el Juicio)",
          fases: { exploracion: "Repaso por escuelas con la pregunta problema del periodo.", estructuracion: "Instrucciones del Juicio del periodo.", practica: "El Juicio: prueba acumulativa; autoevaluación.", evaluacion: "Revisión de resultados y plan de nivelación." },
          recursos: "Prueba impresa, autoevaluación, acta de nivelación", ajuste: "Prueba en dos bloques si el PIAR lo indica",
          focos: { 26: "El Juicio del periodo 2 (casilla académica 6), autoevaluación y nivelación; registro en Ángela 1290" },
          retos: { 26: "Repaso con un fragmento del periodo" } },
        { u: 11, s: [27, 28, 29, 30], titulo: "App COGITO. El racionalismo", pregunta: "¿De qué podemos estar seguros?",
          contenidos: "Descartes: método, genio maligno, «pienso, luego existo», mente y cuerpo; objeciones de Isabel de Bohemia, Pascal y Sor Juana; Spinoza: Dios o la Naturaleza, el deseo y la libertad de pensar; Leibniz y Anne Conway; en clase, la duda metódica aplicada a una noticia falsa: verificarla con al menos dos fuentes y explicar el criterio de verdad usado",
          desempeno: "Aplica la duda metódica a una creencia propia y a una noticia que circula en redes", evidencia: "App COGITO (nota 1) y bitácora de duda", nucleo: "C, Cr",
          icfes: "Evaluar y reflexionar sobre forma y contenido", app: "COGITO", casilla: "Académica 1",
          fases: { exploracion: "Pregunta: ¿cómo sabes que no estás soñando? Lista de cosas de las que estamos seguros.", estructuracion: "Descartes: método, duda, genio maligno y cogito; objeciones; Spinoza, Leibniz y Conway.", practica: "Estaciones de la app COGITO; duda metódica aplicada a una noticia que circula en redes, verificada con al menos dos fuentes (ColombiaCheck).", evaluacion: "Bitácora de duda con rúbrica (Pensamiento crítico); avance en la app." },
          recursos: "App COGITO, fragmentos impresos, celulares para verificar la noticia", ajuste: "Bitácora de duda oral o con palabras clave",
          focos: { 27: "Inicio del periodo 3: criterios y rúbricas; Descartes: método y duda", 28: "Genio maligno, «pienso, luego existo», mente y cuerpo; objeciones de Isabel de Bohemia, Pascal y Sor Juana", 29: "Spinoza: Dios o la Naturaleza, el deseo y la libertad de pensar; Leibniz y Anne Conway", 30: "Duda metódica aplicada a una noticia falsa; cierre de COGITO (casilla académica 1)" },
          retos: { 27: "Descartes, Discurso del método II: las cuatro reglas", 28: "Descartes, Meditaciones metafísicas II: «pienso, existo»", 29: "Spinoza, Tratado teológico-político XX: la libertad de pensar", 30: "Una noticia viral y su verificación: ¿qué criterio de verdad usamos?" } },
        { u: 12, s: [31, 32, 33, 34], titulo: "App TABULA RASA. El empirismo", pregunta: "¿Nacemos con ideas o las construimos? ¿Por qué obedecer al Estado?",
          contenidos: "Bacon y los ídolos de la mente; Cavendish y Newton; Hobbes y el Leviatán; Locke: tabula rasa y vida, libertad y propiedad; Berkeley; Hume: causalidad, el yo y el paso del «es» al «debe»",
          desempeno: "Distingue el conocimiento que viene de la razón del que viene de la experiencia, y compara el contrato social de Hobbes y de Locke", evidencia: "App TABULA RASA (nota 2) y contrato social del curso", nucleo: "C, M, Di",
          icfes: "Relacionar e interpretar información", app: "TABULA RASA", casilla: "Académica 2",
          fases: { exploracion: "Experimento: describir un objeto solo con la razón y solo con los sentidos. Pregunta: ¿nacemos con ideas?", estructuracion: "Bacon, Locke, Berkeley y Hume; Hobbes y Locke sobre el estado de naturaleza y el contrato.", practica: "Estaciones de la app TABULA RASA; redacción por escuelas del contrato social del curso.", evaluacion: "Contrato social del curso con rúbrica (Aplicación y creatividad); cierre de la app (casilla académica 2)." },
          recursos: "App TABULA RASA, objetos cotidianos, papel y marcadores", ajuste: "Roles definidos en el grupo para garantizar la participación",
          focos: { 31: "Bacon y los ídolos de la mente; Cavendish y Newton", 32: "Hobbes y el Leviatán; Locke: tabula rasa; vida, libertad y propiedad", 33: "Berkeley; Hume: causalidad, el yo y el paso del «es» al «debe»", 34: "Contrato social del curso; cierre de TABULA RASA (casilla académica 2)" },
          retos: { 31: "Bacon, Novum Organum I: los ídolos de la mente", 32: "Hobbes, Leviatán XIII: el estado de naturaleza", 33: "Hume, Investigación sobre el entendimiento humano IV: la causalidad", 34: "Locke, Segundo tratado sobre el gobierno civil: el fin del gobierno" } },
        { u: 13, s: [35, 36, 37, 38], titulo: "App LUCES. La Ilustración", pregunta: "¿Qué derechos tenemos todos?",
          contenidos: "Diderot, Voltaire y la tolerancia; Émilie du Châtelet y Condorcet; Montesquieu y la división de poderes; Rousseau: contrato social, desigualdad y educación; Beccaria; Adam Smith; Olympe de Gouges y Mary Wollstonecraft; Nariño y los derechos en Santafé; Mutis y Caldas; Constitución de 1991 como pacto",
          desempeno: "Relaciona un derecho de la Constitución de 1991 con su origen en la Ilustración", evidencia: "App LUCES (nota 3) y cartilla de derechos para el colegio", nucleo: "M, Di, Cv",
          icfes: "Relacionar e interpretar información", app: "LUCES", casilla: "Académica 3",
          fases: { exploracion: "Pregunta: ¿qué derechos tenemos todos y de dónde salieron? Lluvia de derechos que conocen.", estructuracion: "Ilustración: tolerancia, división de poderes, contrato social, derechos de las mujeres; la Ilustración en la Nueva Granada.", practica: "Estaciones de la app LUCES; cartilla de derechos para el colegio por escuelas, con un artículo de la Constitución de 1991.", evaluacion: "Cartilla de derechos con rúbrica (Aplicación y creatividad); cierre de la app (casilla académica 3)." },
          recursos: "App LUCES, Constitución de 1991, papel y colores", ajuste: "Cartilla en formato audiovisual o cartelera",
          focos: { 35: "Diderot, Voltaire y la tolerancia; Émilie du Châtelet y Condorcet", 36: "Montesquieu y la división de poderes; Rousseau: contrato social, desigualdad y educación", 37: "Beccaria y Adam Smith; Olympe de Gouges y Mary Wollstonecraft", 38: "Nariño, Mutis y Caldas; Constitución de 1991 como pacto; cierre de LUCES (casilla académica 3)" },
          retos: { 35: "Voltaire, Tratado sobre la tolerancia (fragmento)", 36: "Rousseau, El contrato social I, 1: «el hombre ha nacido libre»", 37: "Olympe de Gouges, Declaración de los derechos de la mujer y la ciudadana (preámbulo)", 38: "Constitución Política de 1991, preámbulo y artículo 1" } },
        { u: 14, s: [39, 40], titulo: "Cierre del año: foro filosófico", pregunta: "¿Qué postura ética puedo defender con razones?",
          contenidos: "Foro filosófico; prueba acumulativa; proyecto de vida", desempeno: "Sustenta en público una postura ética con razones", evidencia: "Presentación en el foro", nucleo: "Di",
          icfes: "Evaluar y reflexionar sobre forma y contenido", app: "", casilla: "Académica 6 (el Juicio)",
          fases: { exploracion: "Elección de la pregunta del foro por votación.", estructuracion: "Preparación de las intervenciones con mapa argumental.", practica: "Foro filosófico y prueba acumulativa.", evaluacion: "Rúbrica integral (cuatro criterios); autoevaluación; nivelación; Copa del Logos." },
          recursos: "Rúbrica integral, cronómetro, autoevaluación", ajuste: "Intervención grabada o escrita",
          focos: { 39: "Preparación del foro filosófico; prueba acumulativa (casilla académica 6)", 40: "Foro filosófico; proyecto de vida; autoevaluación, nivelación y registro en Ángela 1290" },
          retos: { 39: "Repaso: un fragmento del año, con preguntas por competencia", 40: "Pregunta abierta: ¿qué pregunta de este año te cambió la forma de ver algo?" } }
      ]
    },
    "11": {
      titulo: "Pensamiento crítico para la transformación social",
      periodos: [
        { n: 1, desde: 1, hasta: 13, titulo: "La razón: confianza y sospecha", pregunta: "¿Hasta dónde llega la razón, y qué queda del sujeto cuando se sospecha de ella?" },
        { n: 2, desde: 14, hasta: 26, titulo: "Libertad, responsabilidad y buenas razones", pregunta: "¿Cómo decidir con libertad y con buenas razones en una sociedad herida?" },
        { n: 3, desde: 27, hasta: 40, titulo: "Crítica, emancipación y pensamiento propio", pregunta: "¿Cómo comprender y transformar, desde América Latina, el mundo simbólico y técnico en que vivimos?" }
      ],
      unidades: [
        { u: 1, s: [1, 2], titulo: "Diagnóstico y ruta Saber 11", pregunta: "¿Dónde estoy en Lectura crítica?",
          contenidos: "Prueba diagnóstica de Lectura crítica; pacto de aula; plan personal de mejora; instalación de las apps en el celular",
          desempeno: "Identifica sus fortalezas y debilidades por competencia", evidencia: "Prueba diagnóstica y plan personal", nucleo: "Cr",
          icfes: "Las tres competencias de Lectura crítica", app: "",
          fases: { exploracion: "Presentación del año: Saber 11 hacia agosto y proyecto de investigación; criterios y rúbricas.", estructuracion: "Las tres competencias de Lectura crítica y sus pesos (25 %, 42 % y 33 %).", practica: "Prueba diagnóstica de Lectura crítica; pacto de aula; instalación de las apps.", evaluacion: "Plan personal de mejora por competencia a partir del diagnóstico." },
          recursos: "Prueba diagnóstica impresa, pacto de aula, QR del aula", ajuste: "Prueba en dos bloques de 10 minutos con lista de chequeo",
          focos: { 1: "Criterios, rúbricas y pacto de aula (semana 1 del periodo); escuelas de la Odisea del Logos", 2: "Prueba diagnóstica de Lectura crítica; plan personal de mejora; instalación de las apps" },
          retos: { 1: "Kant, ¿Qué es la Ilustración? (inicio): la minoría de edad", 2: "Fragmento de la prueba diagnóstica con preguntas por competencia" } },
        { u: 2, s: [3, 4, 5, 6], titulo: "App SAPERE AUDE. Kant", pregunta: "¿Qué significa ser mayor de edad en el siglo XXI?",
          contenidos: "¿Qué es la Ilustración?; Hume despierta a Kant; giro copernicano; espacio, tiempo y límites de la razón; buena voluntad, imperativo categórico y dignidad; lo bello y lo sublime; paz perpetua",
          desempeno: "Interpreta un fragmento de Kant y aplica el imperativo categórico a un dilema escolar", evidencia: "App SAPERE AUDE (nota 1) y análisis de dilema", nucleo: "C, M, Cr",
          icfes: "Relacionar e interpretar información", app: "SAPERE AUDE", casilla: "Académica 1",
          fases: { exploracion: "Pregunta: ¿quién piensa por ti cuando usas redes sociales?", estructuracion: "La Ilustración según Kant; el giro copernicano; el imperativo categórico y la dignidad.", practica: "Estaciones de la app SAPERE AUDE; análisis por parejas de un dilema escolar con el imperativo categórico (mentir, copiar, ciberacoso).", evaluacion: "Análisis de dilema con rúbrica (Pensamiento crítico); avance en la app." },
          recursos: "App SAPERE AUDE (15 estaciones), fragmentos impresos, guía de dilemas", ajuste: "Dilemas cercanos a su vida y glosario",
          focos: { 3: "¿Qué es la Ilustración?; Hume despierta a Kant", 4: "Giro copernicano; espacio, tiempo y límites de la razón", 5: "Buena voluntad, imperativo categórico y dignidad; dilema escolar", 6: "Lo bello y lo sublime; paz perpetua; cierre de SAPERE AUDE (casilla académica 1)" },
          retos: { 3: "Kant, ¿Qué es la Ilustración? (plantilla del Reto de lectura, sección 6.4)", 4: "Kant, Crítica de la razón pura, prólogo a la 2.ª edición: el giro copernicano", 5: "Kant, Fundamentación de la metafísica de las costumbres II: la humanidad como fin", 6: "Kant, Sobre la paz perpetua: artículos preliminares" } },
        { u: 3, s: [7, 8, 9], titulo: "App GEIST. Idealismo y romanticismo", pregunta: "¿Avanza la historia hacia la libertad?",
          contenidos: "Schiller y el juego; Novalis, Hölderlin y el círculo de Jena; Fichte; Schelling; Humboldt en los Andes; Madame de Staël; Hegel: dialéctica, amo y esclavo, historia y Estado",
          desempeno: "Explica la dialéctica del amo y el esclavo con un ejemplo de reconocimiento en su entorno", evidencia: "App GEIST (nota 2) y comentario de texto", nucleo: "C, E, Cr",
          icfes: "Relacionar e interpretar información", app: "GEIST", casilla: "Académica 2",
          fases: { exploracion: "Pregunta: ¿necesitamos que otros nos reconozcan para ser alguien?", estructuracion: "Romanticismo e idealismo; Humboldt en los Andes; Hegel: dialéctica, amo y esclavo, historia.", practica: "Estaciones de la app GEIST; comentario guiado de un fragmento sobre el reconocimiento con un ejemplo del entorno.", evaluacion: "Comentario de texto con rúbrica (Comprensión conceptual); cierre de la app (casilla académica 2)." },
          recursos: "App GEIST, fragmentos impresos", ajuste: "Fragmento abreviado con glosario y audio",
          focos: { 7: "Schiller y el juego; Novalis, Hölderlin y el círculo de Jena", 8: "Fichte, Schelling, Humboldt en los Andes y Madame de Staël", 9: "Hegel: dialéctica, amo y esclavo, historia y Estado; cierre de GEIST (casilla académica 2)" },
          retos: { 7: "Schiller, Cartas sobre la educación estética XV: el ser humano solo es plenamente humano cuando juega", 8: "Humboldt, Cuadros de la naturaleza (fragmento sobre los Andes)", 9: "Hegel, Fenomenología del espíritu: el señor y el siervo (fragmento)" } },
        { u: 4, s: [10, 11, 12], titulo: "App SOSPECHA. Los maestros de la sospecha", pregunta: "¿Somos tan libres como creemos?",
          contenidos: "Schopenhauer y Kierkegaard; Feuerbach; Marx (alienación y lucha de clases) y Flora Tristán; Nietzsche (genealogía de la moral, «Dios ha muerto»); Freud (inconsciente, malestar en la cultura); Ricoeur, que les dio el nombre de «maestros de la sospecha»",
          desempeno: "Explica cómo un valor social puede tener un origen oculto", evidencia: "App SOSPECHA (nota 3) y análisis genealógico de un valor", nucleo: "C, M, Cr",
          icfes: "Evaluar y reflexionar sobre forma y contenido", app: "SOSPECHA", casilla: "Académica 3",
          fases: { exploracion: "Pregunta: ¿somos tan libres como creemos? Lista de decisiones del día y quién influyó en ellas.", estructuracion: "Schopenhauer, Kierkegaard y Feuerbach; Marx y Flora Tristán; Nietzsche; Freud; Ricoeur.", practica: "Estaciones de la app SOSPECHA; análisis genealógico por escuelas de un valor social (éxito, belleza, obediencia).", evaluacion: "Análisis genealógico con rúbrica (Pensamiento crítico); cierre de la app (casilla académica 3)." },
          recursos: "App SOSPECHA (15 estaciones), fragmentos impresos", ajuste: "Análisis con un esquema guiado",
          focos: { 10: "Schopenhauer y Kierkegaard; Feuerbach", 11: "Marx (alienación y lucha de clases) y Flora Tristán; Nietzsche (genealogía de la moral, «Dios ha muerto»)", 12: "Freud (inconsciente, malestar en la cultura); Ricoeur; cierre de SOSPECHA (casilla académica 3)" },
          retos: { 10: "Kierkegaard, O lo uno o lo otro (fragmento sobre la elección)", 11: "Marx, Manuscritos económico-filosóficos de 1844: el trabajo enajenado", 12: "Nietzsche, La gaya ciencia, aforismo 125: el loco" } },
        { u: 5, s: [13], titulo: "Cierre del periodo 1", pregunta: "¿Hasta dónde llega la razón?",
          contenidos: "Prueba acumulativa tipo ICFES; autoevaluación; nivelación", desempeno: "Resuelve preguntas de Lectura crítica con textos filosóficos", evidencia: "Prueba y portafolio", nucleo: "Cr",
          icfes: "Las tres competencias de Lectura crítica", app: "", casilla: "Académica 6 (el Juicio)",
          fases: { exploracion: "Repaso por escuelas con la pregunta problema del periodo.", estructuracion: "Instrucciones del Juicio del periodo.", practica: "El Juicio: prueba acumulativa tipo ICFES; autoevaluación.", evaluacion: "Revisión de resultados frente al diagnóstico; plan de nivelación." },
          recursos: "Prueba impresa, autoevaluación, acta de nivelación", ajuste: "Prueba en dos bloques si el PIAR lo indica",
          focos: { 13: "El Juicio del periodo 1 (casilla académica 6), autoevaluación y nivelación; registro en Ángela 1290" },
          retos: { 13: "Repaso con un fragmento del periodo" } },
        { u: 6, s: [14, 15, 16, 17], titulo: "App UTILIDAD. Positivismo, utilitarismo y pragmatismo", pregunta: "¿El fin justifica los medios?",
          contenidos: "Comte y el positivismo en América Latina («Orden y progreso»); Darwin y Spencer; Bentham: cálculo, panóptico y Bentham en la Nueva Granada; Mill: placeres y principio del daño; Harriet Taylor; Peirce, James, Dewey y Jane Addams; en clase, la ética del cuidado de Carol Gilligan como contrapunto al cálculo de consecuencias",
          desempeno: "Compara el cálculo utilitarista y el principio del daño frente a una política pública", evidencia: "App UTILIDAD (nota 1) y debate en parejas", nucleo: "M, Di, Cr",
          icfes: "Evaluar y reflexionar sobre forma y contenido", app: "UTILIDAD", casilla: "Académica 1",
          fases: { exploracion: "Dilema: ¿sacrificarías a uno para salvar a cinco? Votación y razones.", estructuracion: "Positivismo; Bentham y Mill; pragmatismo; la ética del cuidado como contrapunto.", practica: "Estaciones de la app UTILIDAD; debate en parejas sobre una política pública local con el cálculo utilitarista y el principio del daño.", evaluacion: "Debate con rúbrica (Pensamiento crítico); avance en la app." },
          recursos: "App UTILIDAD, fragmentos impresos, noticia sobre una política pública", ajuste: "Política pública cercana (transporte o alimentación escolar)",
          focos: { 14: "Inicio del periodo 2: criterios y rúbricas; Comte y el positivismo en América Latina; Darwin y Spencer. Proyecto: problematización", 15: "Bentham: cálculo, panóptico y Bentham en la Nueva Granada. Proyecto: problematización", 16: "Mill: placeres y principio del daño; Harriet Taylor. Proyecto: pregunta de investigación", 17: "Peirce, James, Dewey y Jane Addams; Gilligan y la ética del cuidado; cierre de UTILIDAD (casilla académica 1). Proyecto: pregunta de investigación" },
          retos: { 14: "Comte, Discurso sobre el espíritu positivo (fragmento)", 15: "Bentham, Introducción a los principios de la moral y la legislación I: el principio de utilidad", 16: "Mill, Sobre la libertad I: el principio del daño", 17: "Carol Gilligan, La moral y la teoría (fragmento)" } },
        { u: 7, s: [18, 19, 20, 21], titulo: "App EXISTENCIA. Fenomenología y existencialismo", pregunta: "¿La existencia precede a la esencia?",
          contenidos: "Husserl, Edith Stein, Heidegger y Merleau-Ponty; Sartre y la mala fe; Beauvoir; Camus; Unamuno, Ortega y Zambrano; Arendt (banalidad del mal) y Levinas (el rostro del otro); en clase, memoria del conflicto colombiano",
          desempeno: "Relaciona libertad y responsabilidad con una decisión propia y con un hecho del conflicto colombiano", evidencia: "App EXISTENCIA (nota 2) y diario existencial", nucleo: "M, Cv, Cr",
          icfes: "Relacionar e interpretar información", app: "EXISTENCIA", casilla: "Académica 2",
          fases: { exploracion: "Pregunta: ¿eres lo que haces o lo que te dicen que eres?", estructuracion: "Fenomenología; Sartre, Beauvoir y Camus; Unamuno, Ortega y Zambrano; Arendt y Levinas.", practica: "Estaciones de la app EXISTENCIA; diario existencial y relato de memoria del conflicto colombiano.", evaluacion: "Diario existencial con rúbrica (Aplicación y creatividad); cierre de la app (casilla académica 2)." },
          recursos: "App EXISTENCIA, fragmentos impresos, material de memoria histórica", ajuste: "Diario en audio o con dibujos",
          focos: { 18: "Husserl, Edith Stein, Heidegger y Merleau-Ponty. Proyecto: estado del arte", 19: "Sartre y la mala fe; Beauvoir; Camus. Proyecto: estado del arte", 20: "Unamuno, Ortega y Zambrano; Arendt (banalidad del mal) y Levinas (el rostro del otro). Proyecto: estado del arte", 21: "Memoria del conflicto colombiano; cierre de EXISTENCIA (casilla académica 2). Proyecto: estado del arte" },
          retos: { 18: "Husserl, La filosofía como ciencia estricta (fragmento)", 19: "Sartre, El existencialismo es un humanismo: la existencia precede a la esencia", 20: "Arendt, Eichmann en Jerusalén: la banalidad del mal (fragmento)", 21: "Camus, El mito de Sísifo (final)" } },
        { u: 8, s: [22, 23, 24, 25], titulo: "App LENGUAJE. Filosofía analítica", pregunta: "¿Qué decimos cuando hablamos? ¿Qué hace científica a una teoría?",
          contenidos: "Frege y Russell; Wittgenstein; Círculo de Viena; Austin y Grice (lo que se dice sin decir); Anscombe; Popper y Kuhn; Quine; Turing y Searle (máquinas que piensan); Rawls (velo de ignorancia)",
          desempeno: "Infiere lo que un texto da a entender sin decirlo y distingue un enunciado científico de uno no falsable", evidencia: "App LENGUAJE (nota 3) y mapa argumental", nucleo: "C, Cr",
          icfes: "Relacionar e interpretar información; evaluar y reflexionar", app: "LENGUAJE", casilla: "Académica 3",
          fases: { exploracion: "Mensajes con doble sentido (indirectas en redes): ¿qué se dice sin decir?", estructuracion: "Frege, Russell y Wittgenstein; Austin y Grice; Popper y Kuhn; Turing y Searle; Rawls.", practica: "Estaciones de la app LENGUAJE; mapas argumentales e inferencias con textos tipo Saber 11 (preparación para el examen).", evaluacion: "Mapa argumental con rúbrica (Pensamiento crítico); cierre de la app (casilla académica 3)." },
          recursos: "App LENGUAJE, cuadernillos de Lectura crítica", ajuste: "Textos de 150 palabras con glosario",
          focos: { 22: "Frege y Russell; Wittgenstein; Círculo de Viena. Proyecto: marco teórico", 23: "Austin y Grice (lo que se dice sin decir); Anscombe. Proyecto: marco teórico", 24: "Popper y Kuhn; Quine; Turing y Searle. Proyecto: marco teórico", 25: "Rawls (velo de ignorancia); cierre de LENGUAJE (casilla académica 3). Proyecto: marco teórico" },
          retos: { 22: "Wittgenstein, Tractatus logico-philosophicus, proposición 7", 23: "Grice, Lógica y conversación: las implicaturas (fragmento)", 24: "Popper, Conjeturas y refutaciones I: la falsabilidad", 25: "Rawls, Teoría de la justicia §24: el velo de ignorancia" } },
        { u: 9, s: [26], titulo: "Simulacro Saber 11 y cierre del periodo 2", pregunta: "¿Cuánto mejoré desde el diagnóstico?",
          contenidos: "Simulacro Saber 11 de Lectura crítica; prueba acumulativa", desempeno: "Mejora su puntaje respecto a la prueba diagnóstica", evidencia: "Simulacro y plan de mejora", nucleo: "Cr",
          icfes: "Las tres competencias de Lectura crítica", app: "", casilla: "Académica 6 (el Juicio)",
          fases: { exploracion: "Estrategias para el examen: tiempo por pregunta y descarte de opciones.", estructuracion: "Instrucciones del simulacro.", practica: "Simulacro Saber 11 de Lectura crítica y prueba acumulativa.", evaluacion: "Comparación con el diagnóstico y plan de mejora; nivelación." },
          recursos: "Simulacro impreso, hoja de respuestas", ajuste: "Tiempo y formato según PIAR",
          focos: { 26: "Simulacro Saber 11 y Juicio del periodo 2 (casilla académica 6); autoevaluación, nivelación y registro en Ángela 1290. La fecha de Saber 11 se confirma con el ICFES" },
          retos: { 26: "Simulacro de Lectura crítica" } },
        { u: 10, s: [27, 28, 29, 30, 31], titulo: "App CRÍTICA. Teoría crítica y posmodernidad", pregunta: "¿La industria cultural nos piensa? ¿Quién vigila a quién?",
          contenidos: "Horkheimer y Adorno (industria cultural); Benjamin (el arte y su reproducción técnica); Fromm y Marcuse; Habermas; Barthes, Foucault (vigilar y castigar), Derrida y Butler; Lyotard, Baudrillard, Bauman y Byung-Chul Han (en clase, ética de la inteligencia artificial, trabajo y automatización); arte y fiesta del Caribe (Carnaval de Barranquilla)",
          desempeno: "Analiza un producto cultural o tecnológico masivo con categorías críticas", evidencia: "App CRÍTICA (nota 1) y reseña crítica", nucleo: "E, C, Cr",
          icfes: "Evaluar y reflexionar sobre forma y contenido", app: "CRÍTICA", casilla: "Académica 1",
          fases: { exploracion: "Un video viral o una canción del momento: ¿quién decidió que te gustara?", estructuracion: "Escuela de Fráncfort; Foucault y la vigilancia; posmodernidad; Byung-Chul Han; el Carnaval como arte y fiesta.", practica: "Estaciones de la app CRÍTICA; reseña crítica de un producto cultural o tecnológico masivo; ética de la inteligencia artificial.", evaluacion: "Reseña crítica con rúbrica (Pensamiento crítico); cierre de la app (casilla académica 1)." },
          recursos: "App CRÍTICA, fragmentos impresos, ejemplos de productos culturales", ajuste: "Reseña oral grabada o mapa argumental",
          focos: { 27: "Inicio del periodo 3: criterios y rúbricas; Horkheimer y Adorno (industria cultural); Benjamin. Proyecto: método (hermenéutica de Gadamer y Ricoeur)", 28: "Fromm y Marcuse; Habermas. Proyecto: método", 29: "Barthes, Foucault (vigilar y castigar), Derrida y Butler. Proyecto: método", 30: "Lyotard, Baudrillard, Bauman y Byung-Chul Han; ética de la inteligencia artificial, trabajo y automatización. Proyecto: método", 31: "Arte y fiesta del Caribe (Carnaval de Barranquilla); reseña crítica; cierre de CRÍTICA (casilla académica 1). Proyecto: método" },
          retos: { 27: "Horkheimer y Adorno, Dialéctica de la Ilustración: la industria cultural (fragmento)", 28: "Fromm, El miedo a la libertad (fragmento)", 29: "Foucault, Vigilar y castigar: el panoptismo (fragmento)", 30: "Byung-Chul Han, La sociedad del cansancio (fragmento)", 31: "Benjamin, La obra de arte en la época de su reproductibilidad técnica (fragmento)" } },
        { u: 11, s: [32, 33, 34, 35, 36], titulo: "App ABYA YALA. Pensamiento latinoamericano", pregunta: "¿Cómo pensar desde aquí?",
          contenidos: "Guamán Poma; Sor Juana; Simón Rodríguez; Martí y Mariátegui; Salazar Bondy; Freire; Gustavo Gutiérrez; Dussel; Quijano y Lugones (colonialidad); buen vivir y derechos de la naturaleza; Zuleta; Fals Borda (sentipensar)",
          desempeno: "Relaciona un concepto latinoamericano con un problema de su municipio o del conflicto colombiano", evidencia: "App ABYA YALA (nota 2) y cartografía de memoria local", nucleo: "M, Cr, Cv",
          icfes: "Relacionar e interpretar información", app: "ABYA YALA", casilla: "Académica 2",
          fases: { exploracion: "Pregunta: ¿existe una filosofía latinoamericana? ¿Cómo pensar desde Santo Tomás y el Caribe?", estructuracion: "De Guamán Poma y Sor Juana a Freire, Dussel, Quijano y Lugones; buen vivir; Zuleta y Fals Borda.", practica: "Estaciones de la app ABYA YALA; cartografía de memoria local por escuelas con un concepto latinoamericano.", evaluacion: "Cartografía de memoria local con rúbrica (Aplicación y creatividad); cierre de la app (casilla académica 2)." },
          recursos: "App ABYA YALA, mapa del municipio, papel y marcadores", ajuste: "Cartografía con fotos o audios",
          focos: { 32: "Guamán Poma; Sor Juana; Simón Rodríguez. Proyecto: desarrollo argumentativo", 33: "Martí y Mariátegui; Salazar Bondy. Proyecto: desarrollo argumentativo", 34: "Freire; Gustavo Gutiérrez; Dussel. Proyecto: desarrollo argumentativo", 35: "Quijano y Lugones (colonialidad); buen vivir y derechos de la naturaleza. Proyecto: desarrollo argumentativo", 36: "Zuleta; Fals Borda (sentipensar); cartografía de memoria local; cierre de ABYA YALA (casilla académica 2). Proyecto: desarrollo argumentativo" },
          retos: { 32: "Sor Juana Inés de la Cruz, Respuesta a sor Filotea de la Cruz (fragmento)", 33: "José Martí, Nuestra América (fragmento)", 34: "Paulo Freire, Pedagogía del oprimido: la educación bancaria (fragmento)", 35: "Constitución del Ecuador de 2008, artículo 71: derechos de la naturaleza", 36: "Estanislao Zuleta, Elogio de la dificultad (fragmento)" } },
        { u: 12, s: [37, 38], titulo: "Ética pública y del trabajo", pregunta: "¿Se puede ser exitoso y honesto?",
          contenidos: "Corrupción y bien común; enfoque de capacidades de Sen y Nussbaum para evaluar una política local; ética empresarial (enlace con la media técnica comercial); avance del proyecto de investigación",
          desempeno: "Propone una norma ética para un emprendimiento", evidencia: "Código de ética de un emprendimiento", nucleo: "M, Cv",
          icfes: "Evaluar y reflexionar sobre forma y contenido", app: "",
          fases: { exploracion: "Pregunta: ¿se puede ser exitoso y honesto? Casos de corrupción conocidos por los estudiantes.", estructuracion: "Bien común; enfoque de capacidades de Sen y Nussbaum; ética empresarial.", practica: "Código de ética de un emprendimiento por escuelas (enlace con la media técnica comercial); avance del proyecto.", evaluacion: "Código de ética con rúbrica (Aplicación y creatividad)." },
          recursos: "Casos impresos, formato de código de ética", ajuste: "Trabajo en grupo pequeño con roles",
          focos: { 37: "Corrupción y bien común; enfoque de capacidades de Sen y Nussbaum. Proyecto: conclusiones", 38: "Ética empresarial y código de ética de un emprendimiento. Proyecto: conclusiones y preparación de la sustentación" },
          retos: { 37: "Amartya Sen, Desarrollo y libertad: el desarrollo como libertad (fragmento)", 38: "Martha Nussbaum, Crear capacidades: las capacidades centrales (fragmento)" } },
        { u: 13, s: [39, 40], titulo: "Proyecto de investigación filosófica y tránsito", pregunta: "¿Qué tesis propia puedo sostener?",
          contenidos: "Sustentación del proyecto; manifiesto vital", desempeno: "Sustenta una tesis propia con al menos tres fuentes filosóficas", evidencia: "Proyecto final (nota 3) y manifiesto", nucleo: "Di, Cv",
          icfes: "Evaluar y reflexionar sobre forma y contenido", app: "", casilla: "Académica 3 (proyecto de investigación)",
          fases: { exploracion: "Orden de las sustentaciones y criterios de la rúbrica.", estructuracion: "Ensayo de la sustentación por escuelas.", practica: "Sustentación pública del proyecto de investigación.", evaluacion: "Rúbrica integral; manifiesto vital; autoevaluación, nivelación y registro en Ángela 1290." },
          recursos: "Rúbrica de sustentación, cronómetro", ajuste: "Sustentación grabada o en grupo pequeño",
          focos: { 39: "Sustentación del proyecto de investigación (casilla académica 3)", 40: "Manifiesto vital; Juicio del periodo 3 (casilla académica 6); autoevaluación, nivelación y registro en Ángela 1290" },
          retos: { 39: "Lectura de pares: la tesis de un compañero y sus fuentes", 40: "Pregunta abierta: ¿qué pensamiento propio te llevas del colegio?" } }
      ]
    }
  }
};

/* =====================================================================
   Cálculos: semana del plan, unidad, sesión y plan del día.
   Sin fechas supuestas: las semanas salen de las fechas de los periodos y
   de las semanas sin clase que el docente escribe en Ajustes.
   ===================================================================== */
(function (P) {
  var NUC = { C: "conocimiento", E: "estética", M: "moral, ética y política" };
  var COMP = { Cr: "crítica", Di: "dialógica", D: "dialógica", Cv: "creativa" };
  function f(iso) { var p = String(iso || "").split("-"); return p.length === 3 ? new Date(+p[0], +p[1] - 1, +p[2]) : null; }
  function iso(d) { return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  function lunes(d) { d = new Date(d.getFullYear(), d.getMonth(), d.getDate()); var k = (d.getDay() + 6) % 7; d.setDate(d.getDate() - k); return d; }
  function sumar(d, n) { d = new Date(d); d.setDate(d.getDate() + n); return d; }
  function enReceso(lun, recesos) {
    var a = iso(lun), b = iso(sumar(lun, 4));
    return (recesos || []).some(function (r) { return r.desde && r.hasta && r.desde <= a && r.hasta >= b; });
  }
  P.grado = function (g) { return P.grados[String(g || "").slice(0, 2)] || null; };
  P.unidad = function (g, semana) { var G = P.grado(g); if (!G) return null; return G.unidades.filter(function (u) { return u.s.indexOf(Number(semana)) >= 0; })[0] || null; };
  P.periodoDeSemana = function (g, semana) { var G = P.grado(g); if (!G) return null; return G.periodos.filter(function (p) { return semana >= p.desde && semana <= p.hasta; })[0] || null; };
  P.lineamiento = function (u) {
    var cod = String(u.nucleo || "").split(/[,\s]+/).filter(Boolean);
    var n = cod.filter(function (c) { return NUC[c]; }).map(function (c) { return NUC[c]; });
    var c = cod.filter(function (x) { return COMP[x]; }).map(function (x) { return COMP[x]; });
    return "Documento 14 MEN (2010): núcleo " + (n.join(" y ") || "—") + "; competencia" + (c.length > 1 ? "s " : " ") + (c.join(" y ") || "—");
  };
  function recesosDe(aj) { return P.calendario.recesos.concat((aj && aj.recesos) || []); }
  /* ¿Puso el docente las fechas de los 3 periodos del SIEE? */
  P.calendarioListo = function (aj) { var ps = (aj && aj.periodos) || []; return ps.filter(function (p) { return p.desde && p.hasta; }).length >= 3; };
  /* Semana del plan (1-40) para una fecha, o null si no hay clase ese día (vacaciones o receso).
     Con las fechas de los periodos del colegio, cuenta desde el inicio de cada periodo;
     sin ellas, cuenta las semanas lectivas de la Resolución 5140 de 2026. */
  P.semanaDe = function (fecha, aj, g) {
    var G = P.grado(g || "10"); if (!G) return null;
    var rec = recesosDe(aj), d = lunes(f(fecha)), cuenta = 0, w;
    if (P.calendarioListo(aj)) {
      var ps = aj.periodos.filter(function (p) { return p.desde && p.hasta && fecha >= p.desde && fecha <= p.hasta; })[0];
      if (!ps) return null;
      var def = G.periodos.filter(function (x) { return x.n === Number(ps.n); })[0]; if (!def) return null;
      if (enReceso(d, rec)) return null;
      w = lunes(f(ps.desde));
      while (w < d) { if (!enReceso(w, rec)) cuenta++; w = sumar(w, 7); }
      return Math.min(def.desde + cuenta, def.hasta);
    }
    var C = P.calendario; if (fecha < C.inicio || fecha > C.fin || enReceso(d, rec)) return null;
    w = lunes(f(C.inicio));
    while (w < d) { if (!enReceso(w, rec)) cuenta++; w = sumar(w, 7); }
    return Math.min(cuenta + 1, 40);
  };
  /* Por qué un día no tiene semana: antes de clases, receso (con su nombre) o fin de año. */
  P.estadoFecha = function (fecha, aj) {
    var C = P.calendario;
    if (fecha < C.inicio) return { tipo: "antes", texto: "Las clases de 2027 empiezan el lunes 1 de febrero" };
    if (fecha > C.fin) return { tipo: "despues", texto: "Las clases de 2027 terminaron el 5 de diciembre" };
    var a = iso(lunes(f(fecha))), r = recesosDe(aj).filter(function (x) { return x.desde <= fecha && x.hasta >= fecha || x.desde <= a && x.hasta >= a; })[0];
    var MES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
    var larga = function (x) { var q = String(x).split("-"); return Number(q[2]) + " de " + MES[Number(q[1]) - 1]; };
    if (r) return { tipo: "receso", texto: (r.nombre || "Semana sin clase") + ", del " + larga(r.desde) + " al " + larga(r.hasta) };
    return { tipo: "fuera", texto: "Este día no cae en un periodo de tu calendario" };
  };
  /* Fecha del lunes de una semana del plan. */
  P.lunesDeSemana = function (semana, aj, g) {
    var G = P.grado(g || "10"); if (!G) return "";
    var rec = recesosDe(aj), w, falta, hasta, guard = 0;
    if (P.calendarioListo(aj)) {
      var def = P.periodoDeSemana(g || "10", semana); if (!def) return "";
      var ps = aj.periodos.filter(function (p) { return Number(p.n) === def.n; })[0]; if (!ps || !ps.desde) return "";
      w = lunes(f(ps.desde)); falta = semana - def.desde; hasta = ps.hasta;
    } else { w = lunes(f(P.calendario.inicio)); falta = semana - 1; hasta = P.calendario.fin; }
    while (guard++ < 80) { if (!enReceso(w, rec)) { if (falta === 0) return iso(w) > hasta ? "" : iso(w); falta--; } w = sumar(w, 7); }
    return "";
  };
  /* Plan del día que propone la malla: sesiones = [1], [2], [3] o [1,2]… */
  P.planDelDia = function (g, semana, sesiones) {
    var u = P.unidad(g, semana); if (!u) return null;
    var per = P.periodoDeSemana(g, semana), momentos = [];
    (sesiones || [1]).forEach(function (k) {
      (P.sesiones[k - 1] || []).forEach(function (m) {
        var texto = m.f === "reto" ? "Reto de lectura (250-400 palabras, 4 preguntas tipo Saber 11): " + (u.retos[semana] || "")
          : m.f === "margen" ? "Repaso, nivelación o lo que haya faltado de la semana." : (u.fases[m.f] || "");
        momentos.push({ nombre: m.nombre, min: m.min, texto: texto });
      });
    });
    return {
      semana: semana, sesiones: sesiones, unidad: u.u, periodo: per ? per.n : 1,
      tema: u.titulo + " · " + (u.focos[semana] || ""), proposito: u.desempeno, pregunta: u.pregunta,
      momentos: momentos, app: u.app || "", casilla: u.casilla || "", reto: u.retos[semana] || "", malla: true
    };
  };
})(window.PLAN2027);
