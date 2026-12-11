/* ==========================================================================
   ABYA YALA · Pensamiento latinoamericano (c. 1615-2016) — contenidos
   --------------------------------------------------------------------------
   «Abya Yala» es el nombre que el pueblo guna (Panamá y Colombia) da al
   continente: «tierra en plena madurez» o «tierra viva». Esta app recorre
   cuatro siglos de pensamiento propio: la denuncia colonial, la defensa del
   saber de las mujeres, la independencia de las ideas, las filosofías y
   pedagogías de la liberación, el giro decolonial y dos grandes pensadores
   colombianos: Estanislao Zuleta y Orlando Fals Borda.
   Textos cotejados (fuente en línea indicada en cada nota):
   · Sor Juana: artículo académico en Redalyc. Simón Rodríguez: ensayo de
     Tomás Straka (La Escuela___). Martí: curso de la Universidad de Columbia.
   · Mariátegui: marxists.org. Salazar Bondy: edición digital del archivo
     de Enrique Dussel. Freire: cita en prensa brasileña.
   · Gutiérrez: texto de la PUCP. Dussel: CLACSO. Quijano: CLACSO.
   · Lugones: revista Tabula Rasa (vía UNAM). Constitución del Ecuador:
     Universidad de Georgetown. Zuleta: El Espectador. Fals Borda:
     antología de CLACSO.
   Lo que no pudimos cotejar se da como RESUMEN en español (l: "es").
   ========================================================================== */

const SECCIONES = {
  raices: { nombre: "Tejido 1: raíces y emancipación", color: "#c1440e", lema: "Pensar con voz propia" },
  liberacion: { nombre: "Tejido 2: filosofías de la liberación", color: "#1f7a5c", lema: "Pensar desde los pobres y las víctimas" },
  decolonial: { nombre: "Tejido 3: decolonialidad y pensamiento colombiano", color: "#1d3f8f", lema: "Sentipensar la tierra y la dificultad" }
};

const PARADAS = [
  /* ============================ TEJIDO 1: RAÍCES ============================ */
  {
    id: "guaman", seccion: "raices", quien: "Felipe Guamán Poma de Ayala", nombre: "Guamán Poma: el mundo al revés", orig: "Nueva corónica y buen gobierno", l: "es", emoji: "📜",
    fechas: "c. 1535 – c. 1616", lema: "Una carta de 1.200 páginas al rey",
    bio: [
      "Felipe Guamán Poma de Ayala fue un noble indígena andino de la región de Ayacucho (Perú). Hablaba quechua y español, y trabajó con funcionarios y sacerdotes españoles, así que conoció desde dentro el sistema colonial.",
      "Hacia 1615 terminó una obra gigantesca dirigida al rey Felipe III de España: la Nueva corónica y buen gobierno, de unas 1.200 páginas con casi 400 dibujos a pluma. Allí cuenta la historia de los Andes antes de los incas, la organización del Tawantinsuyu y, sobre todo, los abusos de corregidores, encomenderos y curas contra los indígenas.",
      "Para Guamán Poma, la conquista había puesto el «mundo al revés»: los que debían proteger, robaban; los que predicaban, abusaban. Propuso un «buen gobierno» en el que los pueblos andinos se gobernaran con sus propias autoridades. El manuscrito nunca llegó al rey: se redescubrió en 1908 en la Biblioteca Real de Copenhague, donde todavía se conserva."
    ],
    ideas: [
      "Denuncia de los abusos coloniales, contada por un indígena.",
      "El «mundo al revés»: la conquista invirtió el orden justo.",
      "Pensar con imágenes: casi 400 dibujos como argumentos.",
      "Propuesta de un «buen gobierno» con autoridades propias."
    ],
    frases: [
      { o: "Nueva corónica y buen gobierno (c. 1615)", l: "es", es: "El mundo está al revés: los que deben dar ejemplo y justicia son los que roban y maltratan a los pobres indios.", ref: "Guamán Poma, Nueva corónica y buen gobierno (resumen)", nota: "Resumen de una idea que recorre toda la obra; no es cita literal. El manuscrito completo puede verse digitalizado en la Biblioteca Real de Dinamarca." },
      { o: "Nueva corónica y buen gobierno (c. 1615)", l: "es", es: "Guamán Poma se presenta ante el rey como autor y testigo, y le pide que escuche la voz de los pueblos andinos.", ref: "Guamán Poma, Nueva corónica y buen gobierno (resumen)", nota: "Resumen de la presentación de la obra." }
    ],
    videos: [],
    curiosidad: "El manuscrito original está en Copenhague (Dinamarca) y la Biblioteca Real lo publicó completo en internet: cualquiera puede ver hoy, página por página, los dibujos de Guamán Poma.",
    reflexion: "Guamán Poma usó dibujos para que su denuncia se entendiera. Si hoy quisieras denunciar una injusticia de tu barrio, ¿qué imágenes usarías? ¿Un meme, una foto, un mural?",
    quiz: [
      { p: "¿A quién dirigió Guamán Poma su obra?", o: ["Al rey Felipe III de España", "Al papa", "Al virrey de Nueva Granada", "A Simón Bolívar"], r: 0, e: "Nueva corónica y buen gobierno." },
      { p: "¿Qué tiene de especial la Nueva corónica?", o: ["Unas 1.200 páginas con casi 400 dibujos", "Es un poema corto", "Está escrita en latín", "Es una novela"], r: 0, e: "Hacia 1615." },
      { p: "¿Qué denuncia principalmente?", o: ["Los abusos coloniales contra los indígenas", "La pobreza de España", "La piratería inglesa", "Nada"], r: 0, e: "Corregidores, encomenderos y curas." },
      { p: "¿Dónde se conserva hoy el manuscrito?", o: ["En la Biblioteca Real de Copenhague", "En Lima", "En Madrid", "En Bogotá"], r: 0, e: "Redescubierto en 1908." },
      { p: "¿Qué significa el «mundo al revés»?", o: ["Que la conquista invirtió el orden justo", "Que la Tierra gira", "Un juego", "Un error de imprenta"], r: 0, e: "Los que debían proteger, abusaban." }
    ]
  },
  {
    id: "sorjuana", seccion: "raices", quien: "Sor Juana Inés de la Cruz", nombre: "Sor Juana: filosofía de cocina", orig: "Respuesta a sor Filotea de la Cruz", l: "es", emoji: "🪶",
    fechas: "1648 – 1695", lema: "Si Aristóteles hubiera guisado…",
    bio: [
      "Juana Inés de Asbaje nació en Nepantla (Nueva España, hoy México). Aprendió a leer a los tres años y de niña quiso vestirse de hombre para entrar a la universidad, que estaba prohibida a las mujeres. Como no podía estudiar ni casarse sin renunciar a sus libros, entró al convento de San Jerónimo, donde reunió una de las bibliotecas más grandes de América.",
      "Fue poeta, dramaturga, música y científica aficionada. En 1690, un obispo publicó sin su permiso una crítica suya a un famoso sermón y, con el seudónimo de «sor Filotea», le aconsejó dejar las letras profanas. Ella contestó en 1691 con la Respuesta a sor Filotea de la Cruz, una defensa brillante del derecho de las mujeres a estudiar.",
      "En la Respuesta cuenta que, aun cuando le prohibieron leer, siguió investigando en todo: en los juegos de las niñas, en la cocina, en cómo se fríe un huevo. Y lanza una frase llena de ironía: si Aristóteles hubiera cocinado, habría escrito mucho más. Murió en 1695 cuidando a sus hermanas durante una epidemia."
    ],
    ideas: [
      "Derecho de las mujeres al conocimiento.",
      "Se puede filosofar en todas partes, también en la cocina.",
      "Defensa de la razón y la libertad de estudiar frente a la autoridad.",
      "Ironía como arma intelectual."
    ],
    frases: [
      { o: "Si Aristóteles hubiera guisado, mucho más hubiera escrito.", l: "es", es: "Si Aristóteles hubiera cocinado, habría escrito mucho más.", ref: "Sor Juana, Respuesta a sor Filotea de la Cruz (1691)", nota: "Cotejado con la cita en un artículo académico publicado en Redalyc.", autor: "Sor Juana" },
      { o: "¿qué podemos saber las mujeres sino filosofías de cocina?", l: "es", es: "¿Qué podemos saber las mujeres, sino filosofías de cocina?", ref: "Sor Juana, Respuesta a sor Filotea de la Cruz (1691)", nota: "Cotejado con la misma fuente. Es ironía: lo dice para mostrar que en la cocina también hay ciencia.", autor: "Sor Juana" }
    ],
    videos: [],
    curiosidad: "Sor Juana aparece en el billete mexicano de 100 pesos (y antes estuvo en el de 200). Octavio Paz le dedicó un libro entero: Sor Juana Inés de la Cruz o las trampas de la fe (1982).",
    reflexion: "¿En qué lugar inesperado has aprendido algo profundo (la cocina, la cancha, un viaje en bus)? ¿Qué «filosofía de cocina» podrías escribir tú?",
    quiz: [
      { p: "¿Por qué Sor Juana entró al convento?", o: ["Para poder estudiar y tener sus libros", "Para ser rica", "Por castigo", "Para viajar"], r: 0, e: "La universidad estaba prohibida a las mujeres." },
      { p: "¿Qué defendió en la Respuesta a sor Filotea?", o: ["El derecho de las mujeres a estudiar", "La conquista", "La Inquisición", "La monarquía"], r: 0, e: "1691." },
      { p: "Completa: «Si Aristóteles hubiera guisado…»", o: ["…mucho más hubiera escrito", "…se habría quemado", "…sería chef", "…no sería filósofo"], r: 0, e: "Ironía de Sor Juana." },
      { p: "¿Quién era «sor Filotea»?", o: ["Un obispo con seudónimo", "Una monja real", "Su hermana", "Una reina"], r: 0, e: "El obispo de Puebla." },
      { p: "¿En qué billete aparece hoy Sor Juana?", o: ["En el de 100 pesos mexicanos", "En el dólar", "En el euro", "En el peso colombiano"], r: 0, e: "México." }
    ]
  },
  {
    id: "rodriguez", seccion: "raices", quien: "Simón Rodríguez", nombre: "Simón Rodríguez: o inventamos o erramos", orig: "Sociedades americanas", l: "es", emoji: "💡",
    fechas: "1769 – 1854", lema: "La América española es original",
    bio: [
      "Simón Rodríguez fue maestro en Caracas y tuvo un alumno muy especial: un niño llamado Simón Bolívar. Perseguido por participar en una conspiración, viajó durante años por Europa con el nombre de Samuel Robinson. Allí se reencontró con Bolívar y lo acompañó, según la tradición, en el juramento del Monte Sacro en Roma (1805).",
      "Al volver a América, quiso fundar escuelas populares donde estudiaran juntos niños indígenas, mestizos, negros y pobres, y donde aprendieran oficios además de letras. Sus ideas escandalizaron a las élites, y sus proyectos fracasaron una y otra vez. Murió pobre, en Amotape (Perú), a los 84 años.",
      "En Sociedades americanas (1828) escribió su lema: la América española es original; originales deben ser sus instituciones y su gobierno, y originales los medios para fundarlos. No se trata de copiar a Europa ni a Estados Unidos: o inventamos o erramos. Escribía con una ortografía propia y una tipografía revolucionaria, para que se viera el pensamiento en la página."
    ],
    ideas: [
      "Originalidad: América necesita instituciones propias, no copiadas.",
      "Educación popular para todos, incluidos indígenas, negros y pobres.",
      "Unir el estudio con el trabajo y los oficios.",
      "Sin educación popular no hay república verdadera."
    ],
    frases: [
      { o: "O inventamos o erramos.", l: "es", es: "O inventamos, o nos equivocamos.", ref: "Simón Rodríguez, Sociedades americanas (1828)", nota: "Cotejado con el ensayo de Tomás Straka sobre Rodríguez publicado en La Escuela___. Rodríguez escribía con ortografía propia (por ejemplo, «orijinal»).", autor: "Simón Rodríguez" },
      { o: "Sociedades americanas (1828)", l: "es", es: "La América española es original: originales han de ser sus instituciones y su gobierno, y originales los medios de fundar uno y otro.", ref: "Simón Rodríguez, Sociedades americanas (1828) (resumen)", nota: "Paráfrasis fiel del pasaje que precede al lema." }
    ],
    videos: [],
    curiosidad: "Rodríguez diseñaba sus páginas con llaves, columnas y letras de distintos tamaños, como un mapa de ideas. Hay quien lo considera un precursor de la poesía visual y del diseño gráfico.",
    reflexion: "¿Qué copiamos en Colombia de otros países sin preguntarnos si nos sirve (en la moda, la educación, las leyes)? ¿Qué tendríamos que inventar?",
    quiz: [
      { p: "¿Quién fue alumno de Simón Rodríguez?", o: ["Simón Bolívar", "José Martí", "Francisco de Paula Santander", "Antonio Nariño"], r: 0, e: "En Caracas." },
      { p: "¿Cuál es el lema de Rodríguez?", o: ["«O inventamos o erramos»", "«Pienso, luego existo»", "«Libertad o muerte»", "«Orden y progreso»"], r: 0, e: "Sociedades americanas (1828)." },
      { p: "¿Qué tipo de escuelas quería fundar?", o: ["Escuelas populares para todos, con oficios y letras", "Escuelas solo para ricos", "Escuelas militares", "Ninguna"], r: 0, e: "Indígenas, negros, mestizos y pobres juntos." },
      { p: "¿Qué nombre usó en Europa?", o: ["Samuel Robinson", "Simón Europa", "Juan Pérez", "Robinson Crusoe"], r: 0, e: "Perseguido por conspirar." },
      { p: "Según Rodríguez, las instituciones de América deben ser…", o: ["Originales", "Copiadas de Europa", "Copiadas de Estados Unidos", "Iguales a las coloniales"], r: 0, e: "La América española es original." }
    ]
  },
  {
    id: "marti", seccion: "raices", quien: "José Martí", nombre: "Martí: Nuestra América", orig: "Nuestra América", l: "es", emoji: "⭐",
    fechas: "1853 – 1895", lema: "Trincheras de ideas",
    bio: [
      "José Martí fue un poeta, periodista y revolucionario cubano. A los 16 años fue condenado a trabajos forzados por sus ideas independentistas, y pasó gran parte de su vida en el exilio: España, México, Guatemala, Venezuela y, sobre todo, Nueva York, donde vivió quince años.",
      "En 1891 publicó el ensayo «Nuestra América». Allí pide a los pueblos latinoamericanos que se conozcan a sí mismos, que gobiernen según su propia realidad, y que no copien leyes extranjeras que no encajan. Critica a los letrados que desprecian a los indígenas, campesinos y negros, y advierte del peligro de un vecino poderoso: los Estados Unidos.",
      "Martí invierte la famosa oposición de Sarmiento entre «civilización y barbarie»: el verdadero conflicto es entre la falsa erudición, importada y vacía, y la naturaleza de nuestros pueblos. Murió en combate en Dos Ríos (Cuba) en 1895, al comienzo de la guerra de independencia que él mismo organizó."
    ],
    ideas: [
      "Conocer la propia realidad para gobernarla bien.",
      "Contra la copia de modelos extranjeros que no encajan.",
      "Inclusión de indígenas, campesinos y afrodescendientes.",
      "Unidad latinoamericana frente al poder de Estados Unidos."
    ],
    frases: [
      { o: "Trincheras de ideas valen más que trincheras de piedra.", l: "es", es: "Las trincheras de ideas valen más que las trincheras de piedra.", ref: "José Martí, «Nuestra América» (1891)", nota: "Cotejado con el fragmento del ensayo publicado por la Universidad de Columbia.", autor: "Martí" },
      { o: "No hay batalla entre la civilización y la barbarie, sino entre la falsa erudición y la naturaleza.", l: "es", es: "No hay batalla entre la civilización y la barbarie, sino entre la falsa erudición y la naturaleza.", ref: "José Martí, «Nuestra América» (1891)", nota: "Cotejado con la misma fuente. Responde a Facundo (1845), del argentino Domingo Faustino Sarmiento.", autor: "Martí" }
    ],
    videos: [],
    curiosidad: "Martí escribió para niños la revista La Edad de Oro (1889). Y sus Versos sencillos inspiraron la letra de la canción «Guantanamera»: «Yo soy un hombre sincero / de donde crece la palma…».",
    reflexion: "Martí dice que «trincheras de ideas valen más que trincheras de piedra». ¿Qué ideas defenderías tú para proteger a tu comunidad?",
    quiz: [
      { p: "¿De qué país era José Martí?", o: ["Cuba", "México", "Colombia", "Argentina"], r: 0, e: "1853-1895." },
      { p: "Completa: «Trincheras de ideas valen más que…»", o: ["…trincheras de piedra", "…el oro", "…mil soldados", "…los libros"], r: 0, e: "Nuestra América (1891)." },
      { p: "¿A qué oposición responde Martí?", o: ["Civilización y barbarie, de Sarmiento", "Alma y cuerpo, de Descartes", "Ser y nada, de Sartre", "Bien y mal"], r: 0, e: "Falsa erudición frente a naturaleza." },
      { p: "¿Dónde vivió Martí quince años de exilio?", o: ["En Nueva York", "En París", "En Bogotá", "En Lima"], r: 0, e: "Escribía para periódicos de todo el continente." },
      { p: "¿Qué canción famosa usa versos de Martí?", o: ["Guantanamera", "La pollera colorá", "Despacito", "Gracias a la vida"], r: 0, e: "Versos sencillos." }
    ]
  },

  /* ============================ TEJIDO 2: LIBERACIÓN ============================ */
  {
    id: "mariategui", seccion: "liberacion", quien: "José Carlos Mariátegui", nombre: "Mariátegui: creación heroica", orig: "Aniversario y balance", l: "es", emoji: "🔥",
    fechas: "1894 – 1930", lema: "Ni calco ni copia",
    bio: [
      "José Carlos Mariátegui nació en Moquegua (Perú) en una familia pobre. Un accidente de niño le dejó una cojera y, años después, perdió una pierna; pasó sus últimos años en silla de ruedas. Aprendió casi todo por su cuenta, trabajando desde los 14 años en un periódico.",
      "Vivió en Europa entre 1919 y 1923 y volvió a Lima convertido en marxista. Fundó la revista Amauta (1926), palabra quechua que significa «sabio, maestro», y escribió los 7 ensayos de interpretación de la realidad peruana (1928), uno de los libros más influyentes de América Latina.",
      "Para Mariátegui, el «problema del indio» no era racial ni educativo, sino un problema de la tierra: el latifundio heredado de la Colonia. Y sostuvo que el socialismo en América no podía ser una copia de Europa: debía nutrirse de las tradiciones comunitarias andinas, como el ayllu. Murió a los 35 años."
    ],
    ideas: [
      "Interpretar la realidad propia con herramientas propias.",
      "El problema del indio es el problema de la tierra.",
      "Ni calco ni copia: creación heroica.",
      "Valorar las tradiciones comunitarias andinas (el ayllu)."
    ],
    frases: [
      { o: "No queremos, ciertamente, que el socialismo sea en América calco y copia. Debe ser creación heróica.", l: "es", es: "No queremos, ciertamente, que el socialismo sea en América calco y copia. Debe ser creación heroica.", ref: "Mariátegui, «Aniversario y balance», Amauta n.º 17 (1928)", nota: "Cotejado con el texto en marxists.org (que conserva la grafía «heróica»).", autor: "Mariátegui" },
      { o: "7 ensayos de interpretación de la realidad peruana (1928)", l: "es", es: "El problema del indio no es racial ni pedagógico: tiene sus raíces en el régimen de propiedad de la tierra.", ref: "Mariátegui, 7 ensayos, «El problema del indio» (resumen)", nota: "Resumen de la tesis del ensayo." }
    ],
    videos: [],
    curiosidad: "«Amauta» era el nombre de los sabios que educaban a la nobleza inca. Mariátegui eligió esa palabra quechua para su revista, que publicó a artistas e intelectuales de vanguardia de todo el continente.",
    reflexion: "Mariátegui pedía «ni calco ni copia». ¿Qué tradiciones de tu región (minga, convite, mano cambiada) podrían inspirar soluciones a problemas de hoy?",
    quiz: [
      { p: "¿Qué revista fundó Mariátegui?", o: ["Amauta", "Semana", "Cromos", "Mundial"], r: 0, e: "1926." },
      { p: "¿Qué significa «amauta» en quechua?", o: ["Sabio, maestro", "Guerrero", "Montaña", "Sol"], r: 0, e: "Los educadores incas." },
      { p: "Para Mariátegui, el problema del indio es un problema de…", o: ["La tierra", "La raza", "La educación", "El idioma"], r: 0, e: "7 ensayos (1928)." },
      { p: "Completa: «calco y copia… Debe ser…»", o: ["…creación heroica", "…importación", "…traducción", "…imitación"], r: 0, e: "Aniversario y balance (1928)." },
      { p: "¿Qué institución andina valoraba Mariátegui?", o: ["El ayllu, la comunidad", "La encomienda", "El virreinato", "El latifundio"], r: 0, e: "Tradición comunitaria." }
    ]
  },
  {
    id: "salazar", seccion: "liberacion", quien: "Augusto Salazar Bondy", nombre: "Salazar Bondy: ¿existe una filosofía nuestra?", orig: "¿Existe una filosofía de nuestra América?", l: "es", emoji: "❓",
    fechas: "1925 – 1974", lema: "Una pregunta que incomoda",
    bio: [
      "Augusto Salazar Bondy fue un filósofo peruano, profesor de la Universidad de San Marcos y uno de los responsables de una gran reforma educativa en el Perú. En 1968 publicó un libro con una pregunta provocadora: ¿Existe una filosofía de nuestra América?",
      "Su respuesta fue dura: hasta entonces, gran parte de la filosofía latinoamericana había sido imitativa, repetía modas europeas sin pensar la propia realidad. Y eso no era culpa de la falta de talento, sino un síntoma de la dependencia y la dominación: una cultura dominada tiende a pensar con ideas prestadas.",
      "Pero Salazar Bondy no se quedó en el pesimismo: una filosofía auténtica podría nacer si se convertía en reflexión crítica sobre nuestra situación de dominación y ayudaba a superarla. El mexicano Leopoldo Zea le respondió que sí existía una filosofía nuestra. Ese debate abrió el camino a la filosofía de la liberación."
    ],
    ideas: [
      "La filosofía latinoamericana como imitación de modas europeas.",
      "La inautenticidad es síntoma de dependencia y dominación.",
      "Una filosofía auténtica debe pensar y superar la dominación.",
      "Debate con Leopoldo Zea sobre la existencia de una filosofía propia."
    ],
    frases: [
      { o: "importaron con ellos las armas intelectuales de la dominación", l: "es", es: "…importaron con ellos las armas intelectuales de la dominación.", ref: "Salazar Bondy, ¿Existe una filosofía de nuestra América? (1968)", nota: "Cotejado con la edición digital del archivo de Enrique Dussel. Habla de los conquistadores que trajeron la filosofía europea.", autor: "Salazar Bondy" },
      { o: "¿Existe una filosofía de nuestra América? (1968)", l: "es", es: "Nuestra filosofía será auténtica cuando se convierta en conciencia crítica de nuestra situación y en instrumento para superar la dominación.", ref: "Salazar Bondy (resumen)", nota: "Resumen de la tesis final del libro." }
    ],
    videos: [],
    curiosidad: "Leopoldo Zea respondió con otro libro: La filosofía americana como filosofía sin más (1969). Para Zea, lo importante no era imitar o no, sino pensar los problemas humanos desde nuestra situación.",
    reflexion: "¿Lo que aprendes en filosofía te ayuda a pensar los problemas de Colombia? ¿Qué pregunta filosófica nace de tu propia realidad?",
    quiz: [
      { p: "¿Qué pregunta planteó Salazar Bondy en 1968?", o: ["¿Existe una filosofía de nuestra América?", "¿Existe Dios?", "¿Qué es el ser?", "¿Pueden pensar las máquinas?"], r: 0, e: "Lima, 1968." },
      { p: "¿Por qué era imitativa la filosofía latinoamericana, según él?", o: ["Por la dependencia y la dominación", "Por falta de inteligencia", "Por el clima", "No lo era"], r: 0, e: "Síntoma de una cultura dominada." },
      { p: "¿Quién le respondió desde México?", o: ["Leopoldo Zea", "Octavio Paz", "Diego Rivera", "José Vasconcelos"], r: 0, e: "La filosofía americana como filosofía sin más (1969)." },
      { p: "¿Cuándo sería auténtica nuestra filosofía?", o: ["Cuando piense y ayude a superar la dominación", "Cuando copie mejor", "Nunca", "Cuando sea en inglés"], r: 0, e: "Conciencia crítica." },
      { p: "¿A qué corriente abrió camino este debate?", o: ["A la filosofía de la liberación", "Al positivismo", "Al empirismo", "A la escolástica"], r: 0, e: "Años setenta." }
    ]
  },
  {
    id: "freire", seccion: "liberacion", quien: "Paulo Freire", nombre: "Freire: pedagogía del oprimido", orig: "Pedagogia do Oprimido", l: "pt", emoji: "✏️",
    fechas: "1921 – 1997", lema: "Nadie educa a nadie",
    bio: [
      "Paulo Freire nació en Recife (Brasil) y conoció el hambre de niño. Se hizo educador de adultos y en 1963, en el pueblo de Angicos, alfabetizó a unos 300 trabajadores en pocas semanas con un método nuevo: partir de las palabras de su propia vida («ladrillo», «tierra», «salario») para leer a la vez la palabra y el mundo.",
      "Tras el golpe militar de 1964 fue encarcelado y se exilió en Chile, donde escribió Pedagogía del oprimido (publicada en 1970). Allí critica la educación bancaria: el profesor «deposita» conocimientos en estudiantes pasivos, como en una cuenta. Esa educación domestica.",
      "Propone una educación problematizadora y dialógica: profesor y estudiantes aprenden juntos, haciendo preguntas sobre su realidad para transformarla. Freire la llamó concientización. Hoy es uno de los autores más citados en ciencias sociales en el mundo y el patrono de la educación brasileña."
    ],
    ideas: [
      "Educación bancaria: depositar conocimientos en estudiantes pasivos.",
      "Educación problematizadora: dialogar y preguntar sobre la realidad.",
      "Leer la palabra y leer el mundo.",
      "Concientización: comprender para transformar."
    ],
    frases: [
      { o: "Ninguém educa ninguém, ninguém educa a si mesmo, os homens se educam entre si, mediatizados pelo mundo.", l: "pt", es: "Nadie educa a nadie, nadie se educa a sí mismo: los hombres se educan entre sí, con la mediación del mundo.", ref: "Paulo Freire, Pedagogía del oprimido, cap. 2 (1970)", nota: "Cotejado con la cita en la prensa brasileña (O Antagonista). El original está en portugués.", autor: "Freire" },
      { o: "Pedagogia do Oprimido (1970)", l: "es", es: "En la educación bancaria, el educador deposita y los educandos archivan: memorizan sin comprender.", ref: "Freire, Pedagogía del oprimido, cap. 2 (resumen)", nota: "Resumen de la crítica a la educación bancaria." }
    ],
    videos: [],
    curiosidad: "En Angicos, el presidente de Brasil, João Goulart, asistió a la última clase de los trabajadores recién alfabetizados (1963). Meses después, la dictadura encarceló a Freire.",
    reflexion: "Piensa en tus clases (¡incluida esta!). ¿Cuándo has vivido una educación bancaria y cuándo una educación problematizadora? ¿Qué pregunta sobre tu realidad te gustaría investigar en clase?",
    quiz: [
      { p: "¿Qué es la educación bancaria?", o: ["El profesor deposita conocimientos en estudiantes pasivos", "Educar en finanzas", "Estudiar en un banco", "Una beca"], r: 0, e: "Pedagogía del oprimido." },
      { p: "¿Qué propone Freire en su lugar?", o: ["Una educación problematizadora y dialógica", "Más exámenes", "Memorizar más", "Clases sin profesor"], r: 0, e: "Aprender juntos." },
      { p: "¿Dónde escribió Pedagogía del oprimido?", o: ["En el exilio en Chile", "En Recife", "En París", "En Nueva York"], r: 0, e: "Publicada en 1970." },
      { p: "¿Qué pasó en Angicos en 1963?", o: ["Unos 300 trabajadores aprendieron a leer en pocas semanas", "Una guerra", "Un terremoto", "Nada"], r: 0, e: "El método de las palabras generadoras." },
      { p: "¿En qué idioma escribió Freire?", o: ["Portugués", "Español", "Inglés", "Francés"], r: 0, e: "Era brasileño." }
    ]
  },
  {
    id: "gutierrez", seccion: "liberacion", quien: "Gustavo Gutiérrez", nombre: "Gutiérrez: teología de la liberación", orig: "Teología de la liberación", l: "es", emoji: "✝️",
    fechas: "1928 – 2024", lema: "La pobreza es una injusticia",
    bio: [
      "Gustavo Gutiérrez fue un sacerdote y teólogo peruano. De joven pasó años en cama por una enfermedad de los huesos y quería ser médico. Estudió en Europa, pero fue trabajando como párroco en el barrio popular del Rímac, en Lima, donde encontró su gran pregunta: ¿cómo decirle al pobre que Dios lo ama?",
      "En 1971 publicó Teología de la liberación. Perspectivas, que dio nombre a todo un movimiento. Para Gutiérrez, la teología no empieza en los libros, sino en el compromiso con los pobres: es una reflexión crítica sobre esa práctica, a la luz de la fe. La pobreza no es voluntad de Dios ni destino: es una injusticia que tiene causas.",
      "Su idea de la «opción preferencial por los pobres» fue asumida por los obispos latinoamericanos en Medellín (1968) y Puebla (1979), y hoy forma parte del lenguaje de toda la Iglesia. Fue criticado y vigilado durante décadas; en 2018 el papa Francisco lo felicitó públicamente por su aporte. Murió en octubre de 2024."
    ],
    ideas: [
      "La teología como reflexión crítica desde la práctica con los pobres.",
      "La pobreza no es destino ni fatalidad: es injusticia.",
      "Opción preferencial por los pobres.",
      "Liberación integral: económica, social y espiritual."
    ],
    frases: [
      { o: "la pobreza no es un destino, una maldición, una fatalidad, sino una injusticia", l: "es", es: "La pobreza no es un destino, una maldición, una fatalidad, sino una injusticia.", ref: "Gustavo Gutiérrez, «Qué implica vivir en un país pobre» (conferencia)", nota: "Cotejado con un texto de la Pontificia Universidad Católica del Perú (PUCP).", autor: "Gutiérrez" },
      { o: "La teología —nos dice Gustavo Gutiérrez— es un lenguaje sobre Dios.", l: "es", es: "La teología es un lenguaje sobre Dios.", ref: "Gutiérrez, Hablar de Dios desde el sufrimiento del inocente (1986), citado en un texto de la PUCP", nota: "Cotejado con la misma fuente, que lo cita de la edición de 1998.", autor: "Gutiérrez" }
    ],
    videos: [],
    curiosidad: "La II Conferencia del Episcopado Latinoamericano se reunió en Medellín en 1968. Allí los obispos hablaron de una «violencia institucionalizada» que sufrían los pobres: Colombia fue el escenario de un giro histórico.",
    reflexion: "Gutiérrez dice que la pobreza «no es un destino, sino una injusticia». ¿Qué cambia si pensamos así? ¿Qué causas de la pobreza conoces en tu municipio?",
    quiz: [
      { p: "¿Qué libro publicó Gutiérrez en 1971?", o: ["Teología de la liberación", "Cien años de soledad", "Pedagogía del oprimido", "Nuestra América"], r: 0, e: "Dio nombre a un movimiento." },
      { p: "Para Gutiérrez, la pobreza es…", o: ["Una injusticia con causas", "Voluntad de Dios", "Un destino", "Culpa de los pobres"], r: 0, e: "No es fatalidad." },
      { p: "¿En qué ciudad colombiana se reunieron los obispos en 1968?", o: ["Medellín", "Bogotá", "Cali", "Cartagena"], r: 0, e: "II Conferencia del Episcopado." },
      { p: "¿Qué es la «opción preferencial por los pobres»?", o: ["Poner a los pobres en el centro del compromiso cristiano", "Dar limosna", "Un partido político", "Una dieta"], r: 0, e: "Medellín y Puebla." },
      { p: "¿De qué país era Gustavo Gutiérrez?", o: ["Perú", "Brasil", "México", "Colombia"], r: 0, e: "Lima, 1928-2024." }
    ]
  },
  {
    id: "dussel", seccion: "liberacion", quien: "Enrique Dussel", nombre: "Dussel: filosofía de la liberación", orig: "Filosofía de la liberación", l: "es", emoji: "🌎",
    fechas: "1934 – 2023", lema: "Pensar desde la periferia",
    bio: [
      "Enrique Dussel nació en Argentina, estudió filosofía, teología e historia en Europa y vivió dos años en Nazaret trabajando como carpintero junto a pescadores árabes. Allí comprendió que la historia se ve distinta desde abajo. En 1973 un grupo de extrema derecha puso una bomba en su casa; en 1975, expulsado de la universidad, se exilió en México, donde enseñó el resto de su vida.",
      "En Filosofía de la liberación (1977) sostiene que la filosofía europea moderna se pensó desde el centro del mundo: el «yo conquisto» de 1492 vino antes que el «yo pienso» de Descartes. Las víctimas de ese sistema (indígenas, esclavizados, pobres, mujeres, pueblos de la periferia) quedaron fuera, como «no-ser».",
      "Dussel, inspirado en Levinas, propone pensar desde el rostro del Otro excluido. Una filosofía de la liberación parte de las víctimas y busca transformar el sistema que las produce. También propuso la idea de «transmodernidad»: un diálogo entre culturas que no se reduzca a la modernidad europea."
    ],
    ideas: [
      "El centro y la periferia del sistema-mundo.",
      "El «yo conquisto» (1492) antes que el «yo pienso».",
      "Pensar desde las víctimas, desde el rostro del Otro.",
      "Transmodernidad: diálogo de culturas más allá de Europa."
    ],
    frases: [
      { o: "Desde Heráclito hasta von Clausewitz o Kissinger, \"la guerra es el origen de todo\"", l: "es", es: "Desde Heráclito hasta von Clausewitz o Kissinger, «la guerra es el origen de todo»…", ref: "Dussel, Filosofía de la liberación, 1.1.1.1 (1977)", nota: "Cotejado con la edición de CLACSO. Es el comienzo del libro: Dussel critica una filosofía nacida de la guerra y la conquista.", autor: "Dussel" },
      { o: "Filosofía de la liberación (1977)", l: "es", es: "Antes del «yo pienso» de Descartes estuvo el «yo conquisto» de 1492: la modernidad nació de la conquista de América.", ref: "Dussel (resumen)", nota: "Resumen de una tesis central de su obra; no es cita literal." }
    ],
    videos: [],
    curiosidad: "Dussel fue nombrado rector interino de la Universidad Autónoma de la Ciudad de México en 2013. Escribió más de cincuenta libros.",
    reflexion: "Dussel dice que la historia se ve distinta «desde abajo». Cuenta un hecho de la historia de Colombia desde el punto de vista de quienes perdieron.",
    quiz: [
      { p: "¿Desde dónde propone pensar Dussel?", o: ["Desde la periferia y las víctimas", "Desde el centro del poder", "Desde Europa", "Desde ningún lugar"], r: 0, e: "Filosofía de la liberación (1977)." },
      { p: "¿Qué vino antes del «yo pienso», según Dussel?", o: ["El «yo conquisto» de 1492", "El «yo como»", "El «yo duermo»", "Nada"], r: 0, e: "La modernidad nació de la conquista." },
      { p: "¿En qué país vivió Dussel exiliado desde 1975?", o: ["México", "Francia", "Cuba", "España"], r: 0, e: "Dos años antes habían puesto una bomba en su casa." },
      { p: "¿Qué filósofo europeo lo inspiró con la idea del rostro del Otro?", o: ["Emmanuel Levinas", "Hegel", "Kant", "Nietzsche"], r: 0, e: "Recuerda la app EXISTENCIA." },
      { p: "¿Qué es la transmodernidad?", o: ["Un diálogo de culturas más allá de la modernidad europea", "Un tipo de música", "La posmodernidad", "Un transporte"], r: 0, e: "Propuesta de Dussel." }
    ]
  },

  /* ============================ TEJIDO 3: DECOLONIAL Y COLOMBIA ============================ */
  {
    id: "quijano", seccion: "decolonial", quien: "Aníbal Quijano", nombre: "Quijano: la colonialidad del poder", orig: "Colonialidad del poder, eurocentrismo y América Latina", l: "es", emoji: "🧭",
    fechas: "1928 – 2018", lema: "La colonia terminó; la colonialidad no",
    bio: [
      "Aníbal Quijano fue un sociólogo peruano, profesor en la Universidad de San Marcos y en universidades de Estados Unidos. Es el padre de una idea que transformó las ciencias sociales: la colonialidad del poder.",
      "Quijano distingue el colonialismo (la dominación política directa, que terminó con las independencias) de la colonialidad: un patrón de poder que sobrevive hasta hoy. Con la conquista de América nació una clasificación de la población mundial según la idea de raza, que organizó quién trabajaba gratis, quién por salario y quién mandaba.",
      "Esa jerarquía también colonizó el saber: el conocimiento europeo se presentó como el único universal, y los saberes indígenas y afros como superstición. Es el eurocentrismo. Pensar de forma decolonial es desmontar esas jerarquías que todavía organizan nuestra vida, nuestros gustos y nuestra idea de belleza o de progreso."
    ],
    ideas: [
      "Colonialismo (terminó) y colonialidad (sigue).",
      "La idea de raza como eje del poder mundial desde 1492.",
      "Eurocentrismo: el saber europeo como único universal.",
      "Decolonizar el poder, el saber y el ser."
    ],
    frases: [
      { o: "La globalización en curso es, en primer término, la culminación de un proceso que comenzó con la constitución de América", l: "es", es: "La globalización en curso es, en primer término, la culminación de un proceso que comenzó con la constitución de América…", ref: "Quijano, «Colonialidad del poder, eurocentrismo y América Latina» (2000)", nota: "Cotejado con la edición de CLACSO. Es la primera frase del ensayo.", autor: "Quijano" },
      { o: "la clasificación social de la población mundial sobre la idea de raza", l: "es", es: "…la clasificación social de la población mundial sobre la idea de raza.", ref: "Quijano, «Colonialidad del poder…» (2000)", nota: "Cotejado con la misma edición. Es, dice Quijano, uno de los ejes fundamentales del patrón de poder moderno.", autor: "Quijano" }
    ],
    videos: [],
    curiosidad: "El ensayo de Quijano se publicó en el libro La colonialidad del saber (CLACSO, 2000), que se puede descargar gratis. Es uno de los textos de ciencias sociales más leídos de América Latina.",
    reflexion: "¿Dónde ves la colonialidad hoy: en los anuncios, en las telenovelas, en cómo se habla de «buena presencia», en qué acentos se consideran «elegantes»?",
    quiz: [
      { p: "¿Qué diferencia hay entre colonialismo y colonialidad?", o: ["El colonialismo terminó; la colonialidad es un patrón de poder que sigue", "Son lo mismo", "La colonialidad terminó primero", "Ninguna"], r: 0, e: "Quijano (2000)." },
      { p: "¿Sobre qué idea se clasificó a la población mundial, según Quijano?", o: ["La idea de raza", "La idea de clase solamente", "La edad", "El idioma"], r: 0, e: "Desde la conquista de América." },
      { p: "¿Qué es el eurocentrismo?", o: ["Presentar el saber europeo como el único universal", "Usar el euro", "Viajar a Europa", "Estudiar idiomas"], r: 0, e: "Colonialidad del saber." },
      { p: "¿De qué país era Quijano?", o: ["Perú", "Chile", "Ecuador", "Bolivia"], r: 0, e: "1928-2018." },
      { p: "¿Dónde puede leerse gratis su ensayo?", o: ["En la biblioteca digital de CLACSO", "En ningún lado", "Solo en Europa", "En una revista de moda"], r: 0, e: "La colonialidad del saber (2000)." }
    ]
  },
  {
    id: "lugones", seccion: "decolonial", quien: "María Lugones", nombre: "Lugones: colonialidad y género", orig: "Colonialidad y género", l: "es", emoji: "🧶",
    fechas: "1944 – 2020", lema: "Raza y género, entretejidos",
    bio: [
      "María Lugones fue una filósofa argentina que enseñó durante décadas en Estados Unidos. Trabajó con comunidades latinas y con movimientos de mujeres populares, y unió dos conversaciones que casi nunca se encontraban: la crítica decolonial de Quijano y el feminismo.",
      "En «Colonialidad y género» (2008), publicado en la revista colombiana Tabula Rasa, sostiene que no se puede entender la colonialidad sin el género, ni el género sin la colonialidad. La conquista impuso un sistema de género moderno/colonial: las mujeres blancas burguesas fueron vistas como frágiles y puras, mientras las mujeres indígenas y negras fueron tratadas como fuerza de trabajo, sin esa protección.",
      "Lugones habla de un lado «visible/claro» y otro «oculto/oscuro» de ese sistema. Propuso un feminismo decolonial, que escuche a las mujeres de color y de los pueblos colonizados, y que entienda la raza, la clase y el género como hilos entretejidos, no como categorías separadas."
    ],
    ideas: [
      "Sistema de género moderno/colonial.",
      "Raza, clase y género están entretejidos (interseccionalidad).",
      "El lado visible/claro y el lado oculto/oscuro del sistema de género.",
      "Feminismo decolonial desde las mujeres de color y de los pueblos colonizados."
    ],
    frases: [
      { o: "El sistema de género tiene un lado visible/claro y uno oculto/oscuro.", l: "es", es: "El sistema de género tiene un lado visible/claro y uno oculto/oscuro.", ref: "Lugones, «Colonialidad y género», Tabula Rasa n.º 9 (2008), p. 92", nota: "Cotejado con la copia del artículo publicada por la UNAM.", autor: "Lugones" },
      { o: "La lógica de los ejes estructurales muestra al género como constituido por y constituyendo a la colonialidad del poder.", l: "es", es: "La lógica de los ejes estructurales muestra al género como constituido por la colonialidad del poder, y a la vez constituyéndola.", ref: "Lugones, «Colonialidad y género» (2008), p. 82", nota: "Cotejado con la misma fuente.", autor: "Lugones" }
    ],
    videos: [],
    curiosidad: "Tabula Rasa, la revista donde se publicó el artículo en español, la edita la Universidad Colegio Mayor de Cundinamarca, en Bogotá. ¡Un texto clave del feminismo decolonial salió de Colombia!",
    reflexion: "Lugones dice que raza, clase y género son hilos entretejidos. ¿Viven lo mismo una estudiante afro del Pacífico, una estudiante indígena de La Guajira y una estudiante blanca de un barrio rico? ¿Por qué?",
    quiz: [
      { p: "¿Qué unió Lugones en su pensamiento?", o: ["La crítica decolonial y el feminismo", "La física y la química", "El fútbol y la música", "Nada"], r: 0, e: "Colonialidad y género (2008)." },
      { p: "¿Dónde se publicó «Colonialidad y género»?", o: ["En la revista colombiana Tabula Rasa", "En el New York Times", "En una novela", "En la Biblia"], r: 0, e: "Bogotá, 2008." },
      { p: "¿Cómo ve Lugones la raza, la clase y el género?", o: ["Como hilos entretejidos", "Como cosas separadas", "Como inventos recientes", "Como irrelevantes"], r: 0, e: "Interseccionalidad." },
      { p: "¿Qué propuso Lugones?", o: ["Un feminismo decolonial", "Volver a la Colonia", "Eliminar el feminismo", "Un partido político"], r: 0, e: "Desde las mujeres de color." },
      { p: "¿De qué país era Lugones?", o: ["Argentina", "Colombia", "España", "Cuba"], r: 0, e: "1944-2020." }
    ]
  },
  {
    id: "buenvivir", seccion: "decolonial", quien: "Pueblos andinos y la Constitución del Ecuador", nombre: "El buen vivir: sumak kawsay", orig: "Constitución de la República del Ecuador", l: "es", emoji: "🌱",
    fechas: "2008 – hoy", lema: "La naturaleza tiene derechos",
    bio: [
      "El sumak kawsay (en kichwa, «vida en plenitud» o «buen vivir») es una idea de los pueblos andinos: vivir bien no es acumular cada vez más cosas, sino vivir en armonía con la comunidad y con la naturaleza, la Pacha Mama. En aymara se dice suma qamaña, «vivir bien».",
      "En 2008, la Constitución del Ecuador (redactada en Montecristi) incluyó el buen vivir en su preámbulo y fue la primera del mundo en reconocer derechos a la naturaleza: el artículo 71 dice que la Pacha Mama tiene derecho a que se respete integralmente su existencia. Bolivia incluyó el «vivir bien» en su Constitución de 2009.",
      "Colombia siguió el camino por la vía judicial: en la sentencia T-622 de 2016, la Corte Constitucional reconoció al río Atrato como sujeto de derechos, y en 2018 la Corte Suprema de Justicia hizo lo mismo con la Amazonía colombiana, en una tutela presentada por 25 niños y jóvenes. Es un diálogo entre los saberes ancestrales y el derecho moderno."
    ],
    ideas: [
      "Sumak kawsay: vida en plenitud, en armonía con la comunidad y la naturaleza.",
      "Crítica al desarrollo entendido solo como crecimiento económico.",
      "Derechos de la naturaleza: la Pacha Mama como sujeto, no como objeto.",
      "Diálogo entre saberes ancestrales y derecho constitucional."
    ],
    frases: [
      { o: "para alcanzar el buen vivir, el sumak kawsay", l: "es", es: "…para alcanzar el buen vivir, el sumak kawsay.", ref: "Constitución de la República del Ecuador, preámbulo (2008)", nota: "Cotejado con la base de constituciones de la Universidad de Georgetown.", autor: "Constitución del Ecuador" },
      { o: "La naturaleza o Pacha Mama, donde se reproduce y realiza la vida, tiene derecho a que se respete integralmente su existencia", l: "es", es: "La naturaleza o Pacha Mama, donde se reproduce y realiza la vida, tiene derecho a que se respete integralmente su existencia…", ref: "Constitución de la República del Ecuador, art. 71 (2008)", nota: "Cotejado con la misma fuente. El artículo continúa con el mantenimiento de sus ciclos vitales.", autor: "Constitución del Ecuador" }
    ],
    videos: [],
    curiosidad: "Tras la sentencia T-622 de 2016, se nombraron «guardianes del río Atrato»: representantes de las comunidades afro e indígenas del Chocó que, junto con el Estado, velan por los derechos del río.",
    reflexion: "Si el río o la quebrada de tu municipio pudiera hablar en un juicio, ¿de qué se quejaría? ¿Quién debería representarlo?",
    quiz: [
      { p: "¿Qué significa sumak kawsay?", o: ["Vida en plenitud, buen vivir", "Mucho dinero", "Montaña sagrada", "Guerra"], r: 0, e: "Kichwa." },
      { p: "¿Qué Constitución reconoció por primera vez derechos a la naturaleza?", o: ["La del Ecuador (2008)", "La de Estados Unidos", "La de Colombia (1886)", "La de Francia"], r: 0, e: "Artículo 71." },
      { p: "¿Qué río reconoció la Corte Constitucional colombiana como sujeto de derechos en 2016?", o: ["El río Atrato", "El río Magdalena", "El río Cauca", "El río Amazonas"], r: 0, e: "Sentencia T-622 de 2016." },
      { p: "¿Qué reconoció la Corte Suprema de Justicia en 2018?", o: ["La Amazonía colombiana como sujeto de derechos", "Un nuevo departamento", "El derecho al voto a los 14", "Nada"], r: 0, e: "Tutela de 25 niños y jóvenes." },
      { p: "¿Cómo se dice «vivir bien» en aymara?", o: ["Suma qamaña", "Sumak kawsay", "Pacha Mama", "Inti Raymi"], r: 0, e: "Constitución de Bolivia (2009)." }
    ]
  },
  {
    id: "zuleta", seccion: "decolonial", quien: "Estanislao Zuleta", nombre: "Zuleta: elogio de la dificultad", orig: "Elogio de la dificultad", l: "es", emoji: "🧗",
    fechas: "1935 – 1990", lema: "El amor a las cadenas",
    bio: [
      "Estanislao Zuleta nació en Medellín. Abandonó el colegio a los 16 años porque, decía, la escuela le impedía estudiar, y se formó leyendo por su cuenta a Marx, Freud, Nietzsche, Kant, Thomas Mann y Dostoievski. Fue uno de los grandes pensadores colombianos del siglo XX y un maestro legendario en universidades, sindicatos y tertulias.",
      "En 1980, al recibir un doctorado honoris causa de la Universidad del Valle, pronunció el discurso «Elogio de la dificultad». Allí critica nuestros sueños de felicidad fácil: un paraíso donde todo se resuelve sin esfuerzo, un amor donde el otro siempre nos da la razón, una sociedad sin conflictos. Esos sueños, dice, revelan la pobreza de nuestra imaginación.",
      "Para Zuleta, lo valioso es la dificultad: una relación humana compleja, un pensamiento que nos exige, una democracia que acepta el conflicto y el desacuerdo sin convertir al otro en enemigo. Fue asesor de procesos de paz y de la reforma educativa. Sus ensayos sobre la guerra, la educación y la democracia siguen siendo leídos en todo el país."
    ],
    ideas: [
      "Crítica a los sueños de felicidad fácil y sin conflicto.",
      "Elogio de la dificultad: lo valioso exige esfuerzo y riesgo.",
      "Aceptar el conflicto sin convertir al otro en enemigo.",
      "La educación como formación del pensamiento, no como acumulación de datos."
    ],
    frases: [
      { o: "La pobreza y la impotencia de la imaginación nunca se manifiestan de una manera tan clara", l: "es", es: "La pobreza y la impotencia de la imaginación nunca se manifiestan de una manera tan clara…", ref: "Zuleta, «Elogio de la dificultad» (1980)", nota: "Cotejado con el texto publicado por El Espectador. Es el comienzo del discurso: sigue «como cuando se trata de imaginar la felicidad».", autor: "Zuleta" },
      { o: "la dificultad de nuestra liberación procede de nuestro amor a las cadenas", l: "es", es: "…la dificultad de nuestra liberación procede de nuestro amor a las cadenas.", ref: "Zuleta, «Elogio de la dificultad» (1980)", nota: "Cotejado con la misma fuente.", autor: "Zuleta" }
    ],
    videos: [],
    curiosidad: "Zuleta nunca terminó el bachillerato y, sin embargo, recibió un doctorado honoris causa. El discurso que dio ese día, «Elogio de la dificultad», es hoy lectura obligada en muchos colegios de Colombia.",
    reflexion: "Zuleta critica el deseo de «un amor donde el otro siempre nos da la razón». ¿Qué relación (amistad, familia, pareja) te ha hecho crecer justamente porque era difícil?",
    quiz: [
      { p: "¿En qué ciudad nació Zuleta?", o: ["Medellín", "Bogotá", "Cali", "Barranquilla"], r: 0, e: "1935." },
      { p: "¿Qué critica «Elogio de la dificultad»?", o: ["Los sueños de felicidad fácil y sin conflicto", "El estudio", "El deporte", "La lectura"], r: 0, e: "1980, Universidad del Valle." },
      { p: "Completa: «…la dificultad de nuestra liberación procede de nuestro amor a…»", o: ["…las cadenas", "…la patria", "…el dinero", "…la música"], r: 0, e: "Elogio de la dificultad." },
      { p: "¿Qué hizo Zuleta a los 16 años?", o: ["Dejó el colegio para estudiar por su cuenta", "Se graduó de médico", "Se fue a Europa", "Fundó un partido"], r: 0, e: "Autodidacta." },
      { p: "¿Cómo debe tratarse el conflicto en democracia, según Zuleta?", o: ["Aceptarlo sin convertir al otro en enemigo", "Eliminarlo por la fuerza", "Ignorarlo", "Prohibirlo"], r: 0, e: "Elogio de la dificultad." }
    ]
  },
  {
    id: "falsborda", seccion: "decolonial", quien: "Orlando Fals Borda", nombre: "Fals Borda: sentipensar", orig: "Historia doble de la Costa", l: "es", emoji: "🛶",
    fechas: "1925 – 2008", lema: "Investigar con la gente, no sobre la gente",
    bio: [
      "Orlando Fals Borda nació en Barranquilla. En 1959 fundó con el sacerdote Camilo Torres la Facultad de Sociología de la Universidad Nacional de Colombia, la primera de América Latina. En 1962 publicó, con Germán Guzmán y Eduardo Umaña, La violencia en Colombia, el primer gran estudio sobre ese periodo.",
      "Insatisfecho con una ciencia que estudiaba a los campesinos como objetos, creó la investigación-acción participativa (IAP): las comunidades investigan junto con los académicos, deciden qué preguntar y usan el conocimiento para transformar su realidad. Así se mezclan el saber académico y el saber popular.",
      "En su Historia doble de la Costa (1979-1986) contó la historia del Caribe colombiano en dos canales: uno académico y otro narrativo, para que lo leyeran los mismos campesinos. Allí rescató la palabra «sentipensante» de los pescadores del río: la persona que combina la razón y el amor, el cuerpo y el corazón. Eduardo Galeano la hizo famosa en el mundo."
    ],
    ideas: [
      "Investigación-acción participativa: investigar con las comunidades.",
      "Diálogo entre el saber académico y el saber popular.",
      "Sentipensar: unir la razón y el corazón.",
      "Ciencia comprometida con la transformación social."
    ],
    frases: [
      { o: "es también el hombre sentipensante que combina la razón y el amor, el cuerpo y el corazón", l: "es", es: "…es también el hombre sentipensante que combina la razón y el amor, el cuerpo y el corazón.", ref: "Sobre Fals Borda y la cultura ribereña del Magdalena, presentación de la antología de CLACSO (2009)", nota: "Cotejado con la antología de Fals Borda publicada por CLACSO. La palabra proviene de la Historia doble de la Costa.", autor: "Fals Borda" },
      { o: "Investigación-acción participativa", l: "es", es: "La IAP no investiga sobre la gente, sino con la gente: el pueblo pasa de objeto a sujeto del conocimiento.", ref: "Fals Borda (resumen)", nota: "Resumen de la idea central de la IAP; no es cita literal." }
    ],
    videos: [],
    curiosidad: "En 1977, Fals Borda organizó en Cartagena el primer Simposio Mundial sobre Investigación-Acción Participativa. Su método se usa hoy en universidades de todos los continentes.",
    reflexion: "Si investigaras un problema de tu barrio con la IAP, ¿a quiénes invitarías a investigar contigo? ¿Qué sabe tu abuela o tu vecino que no está en los libros?",
    quiz: [
      { p: "¿Qué método creó Fals Borda?", o: ["La investigación-acción participativa (IAP)", "El método científico", "La mayéutica", "El psicoanálisis"], r: 0, e: "Investigar con la gente." },
      { p: "¿Qué significa «sentipensante»?", o: ["Que combina la razón y el corazón", "Que no siente", "Que solo piensa", "Que duerme mucho"], r: 0, e: "Palabra de los pescadores ribereños." },
      { p: "¿Qué fundó con Camilo Torres en 1959?", o: ["La Facultad de Sociología de la Universidad Nacional", "Un periódico", "Un partido", "Un colegio"], r: 0, e: "La primera de América Latina." },
      { p: "¿Por qué la Historia doble de la Costa es «doble»?", o: ["Tiene un canal académico y otro narrativo", "Tiene dos autores", "Tiene dos tomos iguales", "Está en dos idiomas"], r: 0, e: "Para que la leyeran los campesinos." },
      { p: "¿En qué ciudad nació Fals Borda?", o: ["Barranquilla", "Medellín", "Pasto", "Bogotá"], r: 0, e: "1925." }
    ]
  }
];

const CRONO = [
  { t: "Guamán Poma termina la Nueva corónica y buen gobierno", a: 1615 }, { t: "Sor Juana escribe la Respuesta a sor Filotea", a: 1691 },
  { t: "Simón Rodríguez publica Sociedades americanas", a: 1828 }, { t: "Martí publica «Nuestra América»", a: 1891 },
  { t: "Mariátegui publica los 7 ensayos", a: 1928 }, { t: "Fals Borda y Camilo Torres fundan la Facultad de Sociología de la Universidad Nacional", a: 1959 },
  { t: "Salazar Bondy pregunta: ¿existe una filosofía de nuestra América?", a: 1968 }, { t: "Freire publica Pedagogía del oprimido", a: 1970 },
  { t: "Gutiérrez publica Teología de la liberación", a: 1971 }, { t: "Dussel publica Filosofía de la liberación", a: 1977 },
  { t: "Zuleta pronuncia «Elogio de la dificultad»", a: 1980 }, { t: "Quijano publica «Colonialidad del poder»", a: 2000 },
  { t: "Lugones publica «Colonialidad y género» en Bogotá", a: 2008 }, { t: "La Corte Constitucional reconoce al río Atrato como sujeto de derechos", a: 2016 }
];

const LUGARES = [
  { n: "Ciudad de México", x: 22.2, y: 27.7, lado: "der", d: "Sor Juana nació en Nepantla, al sureste de la ciudad, y vivió en el convento de San Jerónimo. Aquí enseñó Enrique Dussel desde su exilio en 1975 hasta su muerte en 2023.", p: "sorjuana" },
  { n: "La Habana", x: 41.9, y: 23.4, lado: "der", dy: -1.2, d: "Ciudad natal de José Martí (1853). A los 16 años fue condenado a trabajos forzados por sus ideas independentistas.", p: "marti" },
  { n: "Nueva York", x: 51.8, y: 2.7, lado: "der", dy: 1.6, d: "Martí vivió aquí unos quince años de exilio y escribió para periódicos de todo el continente. En el estado de Nueva York enseñó también María Lugones, en la Universidad de Binghamton.", p: "marti" },
  { n: "Caracas", x: 60.1, y: 38.3, lado: "der", d: "Simón Rodríguez fue maestro de escuela en Caracas, donde tuvo como alumno al niño Simón Bolívar.", p: "rodriguez" },
  { n: "Barranquilla", x: 50.8, y: 37.7, lado: "izq", d: "Ciudad natal de Orlando Fals Borda (1925). Su Historia doble de la Costa cuenta la historia del Caribe colombiano y de los pescadores del río, de quienes tomó la palabra «sentipensante».", p: "falsborda" },
  { n: "Medellín", x: 49.9, y: 43.3, lado: "izq", d: "Ciudad natal de Estanislao Zuleta (1935). En 1968 los obispos latinoamericanos se reunieron aquí y hablaron de la opción por los pobres, una idea clave de la teología de la liberación.", p: "zuleta" },
  { n: "Bogotá", x: 51.7, y: 45.1, lado: "der", d: "Fals Borda y Camilo Torres fundaron en 1959 la Facultad de Sociología de la Universidad Nacional. Aquí se publicó en 2008, en la revista Tabula Rasa, «Colonialidad y género» de María Lugones.", p: "falsborda" },
  { n: "Montecristi", x: 44.2, y: 51.8, lado: "izq", d: "En esta ciudad de la costa del Ecuador se redactó la Constitución de 2008, la primera del mundo que reconoció derechos a la naturaleza, la Pacha Mama. En Colombia, el río Atrato (Chocó) fue reconocido como sujeto de derechos en 2016.", p: "buenvivir" },
  { n: "Lima", x: 48.2, y: 64.8, lado: "izq", d: "Aquí escribieron Mariátegui (revista Amauta), Salazar Bondy y Aníbal Quijano (Universidad de San Marcos), y Gustavo Gutiérrez fue párroco en el barrio del Rímac.", p: "mariategui" },
  { n: "Ayacucho", x: 51.5, y: 66.1, lado: "der", d: "Región andina de donde era Felipe Guamán Poma de Ayala, autor de la Nueva corónica y buen gobierno.", p: "guaman" },
  { n: "Recife", x: 97.8, y: 60.1, lado: "izq", d: "Ciudad natal de Paulo Freire (1921). Cerca de aquí, en Angicos, alfabetizó a unos 300 trabajadores en 1963.", p: "freire" },
  { n: "Santiago de Chile", x: 55.7, y: 90.0, lado: "izq", dy: 1.2, d: "Freire se exilió aquí tras el golpe militar de 1964 en Brasil, y aquí escribió Pedagogía del oprimido.", p: "freire" },
  { n: "Mendoza", x: 57.8, y: 89.3, lado: "der", dy: -1.6, d: "Enrique Dussel nació en la provincia de Mendoza (1934) y enseñó en su universidad. En 1973 pusieron una bomba en su casa y en 1975 se exilió en México.", p: "dussel" },
  { n: "Buenos Aires", x: 70.1, y: 91.3, lado: "der", dy: 1, d: "Ciudad natal de María Lugones (1944), filósofa del feminismo decolonial.", p: "lugones" }
];

const NIVELES = [
  { xp: 0, nombre: "Semilla" },
  { xp: 80, nombre: "Hilo" },
  { xp: 200, nombre: "Trenza" },
  { xp: 380, nombre: "Tejedor de preguntas" },
  { xp: 600, nombre: "Caminante" },
  { xp: 880, nombre: "Sentipensante" },
  { xp: 1200, nombre: "Amauta" },
  { xp: 1600, nombre: "Maestro de la dificultad" },
  { xp: 2100, nombre: "Tejido completo" }
];

const INSIGNIAS = [
  { id: "primer_paso", emoji: "📜", nombre: "Primera página", desc: "Completa la estación de Guamán Poma." },
  { id: "raices", emoji: "🟠", nombre: "Tejido 1", desc: "Completa las 4 estaciones de raíces y emancipación.", seccion: "raices" },
  { id: "liberacion", emoji: "🟢", nombre: "Tejido 2", desc: "Completa las 5 estaciones de la liberación.", seccion: "liberacion" },
  { id: "decolonial", emoji: "🔵", nombre: "Tejido 3", desc: "Completa las 5 estaciones decoloniales y colombianas.", seccion: "decolonial" },
  { id: "tejido", emoji: "🧶", nombre: "Mochila tejida", desc: "Completa «Teje la mochila»." },
  { id: "inventamos", emoji: "💡", nombre: "Inventor", desc: "Logra 80 % o más en «¿Calco o creación?»." },
  { id: "bancaria", emoji: "✏️", nombre: "Educador popular", desc: "Logra 80 % o más en «¿Bancaria o liberadora?»." },
  { id: "dificultad", emoji: "🧗", nombre: "Amante de la dificultad", desc: "Logra 80 % o más en «¿Paraíso o dificultad?»." },
  { id: "naturaleza", emoji: "🌊", nombre: "Guardián del río", desc: "Logra 80 % o más en «La naturaleza en el tribunal»." },
  { id: "iap", emoji: "🛶", nombre: "Investigador sentipensante", desc: "Logra 80 % o más en «¿Sobre la gente o con la gente?»." },
  { id: "cronica", emoji: "📅", nombre: "Cronista de Abya Yala", desc: "Ordena sin errores «La nueva crónica»." },
  { id: "pensador", emoji: "🖋️", nombre: "Palabra propia", desc: "Escribe 3 reflexiones." },
  { id: "quien", emoji: "🗣️", nombre: "Oído latinoamericano", desc: "Acierta 8 de 10 en «¿Quién lo dijo?»." },
  { id: "cronos", emoji: "⏳", nombre: "Memoria larga", desc: "Ordena una línea del tiempo sin errores." },
  { id: "lexico", emoji: "📖", nombre: "Palabras de Abya Yala", desc: "Aprende todas las palabras del glosario." },
  { id: "todos", emoji: "🌎", nombre: "Tejido completo", desc: "Completa las 14 estaciones." },
  { id: "examen", emoji: "🏅", nombre: "Amauta", desc: "Logra 80 % o más en el examen final." }
];

const FUENTES = [
  { t: "Biblioteca Real de Dinamarca: Guamán Poma, Nueva corónica y buen gobierno (manuscrito digitalizado).", u: "https://poma.kb.dk" },
  { t: "Sor Juana, Respuesta a sor Filotea, citada en un artículo académico (Redalyc).", u: "https://www.redalyc.org/journal/5138/513852524005/513852524005.pdf" },
  { t: "Tomás Straka, «The Naked Teacher: Simón Rodríguez» (La Escuela___).", u: "https://laescuela.art/en/campus/library/essays/the-naked-teacher-simon-rodriguez-tomas-straka" },
  { t: "José Martí, «Nuestra América», fragmento (Universidad de Columbia).", u: "https://www.columbia.edu/cu/spanish/courses/spanish3350/04modernidadhispano/nuestraamerica.html" },
  { t: "Mariátegui, «Aniversario y balance» (marxists.org).", u: "https://www.marxists.org/espanol/mariateg/1928/sep/aniv.htm" },
  { t: "Salazar Bondy, ¿Existe una filosofía de nuestra América? (archivo de Enrique Dussel).", u: "https://docs.enriquedussel.com/txt/Textos_200_Obras/Filosofos_Peru/Existe_filosofia_America-Salazar_Bondy.pdf" },
  { t: "Freire, cita de Pedagogia do Oprimido (O Antagonista).", u: "https://oantagonista.com.br/ladooa/entretenimento/paulo-freire-os-homens-se-educam-entre-si-mediatizados-pelo-mundo-o-livro-mais-citado-do-brasileiro-mais-citado-nas-ciencias-sociais/" },
  { t: "Texto sobre Gustavo Gutiérrez (Pontificia Universidad Católica del Perú).", u: "https://textos.pucp.edu.pe/textos/descargar/884" },
  { t: "Dussel, Filosofía de la liberación (CLACSO).", u: "https://biblioteca.clacso.edu.ar/clacso/otros/20120227024607/filosofia.pdf" },
  { t: "Quijano, «Colonialidad del poder, eurocentrismo y América Latina» (CLACSO).", u: "https://biblioteca-repositorio.clacso.edu.ar/bitstream/CLACSO/14099/1/11_quijano.pdf" },
  { t: "Lugones, «Colonialidad y género», Tabula Rasa (copia en la UNAM).", u: "https://pueaa.unam.mx/uploads/materials/Lugones.pdf" },
  { t: "Constitución de la República del Ecuador 2008 (Universidad de Georgetown).", u: "https://pdba.georgetown.edu/Constitutions/Ecuador/ecuador08.html" },
  { t: "Zuleta, «Elogio de la dificultad» (El Espectador).", u: "https://www.elespectador.com/el-magazin-cultural/elogio-de-la-dificultad-por-estanislao-zuleta-article/" },
  { t: "Antología de Orlando Fals Borda (CLACSO).", u: "https://iisue.unam.mx/la-educacion-que-queremos-las-mujeres/assets/doc/libros/FalsBordaOrlandoAntologiaCLACSO.pdf" }
];

/* ---------------------- Glosario: palabras de Abya Yala ---------------------- */
const GLOSARIO = [
  { o: "Abya Yala", l: "es", t: "Abya Yala", lee: "Á-bia YÁ-la", lit: "«Tierra en plena madurez» (lengua guna)", def: "Nombre del continente americano usado por muchos pueblos indígenas.", ref: "Pueblo guna (Panamá y Colombia)", hoy: "Nombrar el continente desde sus pueblos originarios.", deriv: [], quien: "raices" },
  { o: "Tawantinsuyu", l: "es", t: "Tawantinsuyu", lee: "ta-uan-tin-SÚ-yu", lit: "«Las cuatro regiones unidas» (quechua)", def: "Nombre del Estado inca.", ref: "Guamán Poma", hoy: "Los Andes de Colombia a Chile.", deriv: [], quien: "raices" },
  { o: "corónica", l: "es", t: "corónica", lee: "co-RÓ-ni-ca", lit: "Crónica (forma antigua)", def: "Relato histórico; Guamán Poma escribió una «nueva corónica».", ref: "Guamán Poma (c. 1615)", hoy: "Las crónicas periodísticas.", deriv: [], quien: "raices" },
  { o: "criollo", l: "es", t: "criollo", lee: "CRIÓ-yo", lit: "Nacido en América de padres europeos", def: "Grupo social que lideró las independencias.", ref: "Época colonial", hoy: "«Comida criolla», «criollismo».", deriv: [], quien: "raices" },
  { o: "Nuestra América", l: "es", t: "Nuestra América", lee: "", lit: "Expresión de Martí", def: "La América Latina que se piensa a sí misma frente a los poderes externos.", ref: "Martí (1891)", hoy: "Integración latinoamericana.", deriv: [], quien: "raices" },
  { o: "amauta", l: "es", t: "amauta", lee: "a-MÁU-ta", lit: "«Sabio, maestro» (quechua)", def: "Educador de la nobleza inca; nombre de la revista de Mariátegui.", ref: "Mariátegui (1926)", hoy: "Maestro comprometido.", deriv: [], quien: "liberacion" },
  { o: "ayllu", l: "es", t: "ayllu", lee: "ÁI-yu", lit: "Comunidad (quechua)", def: "Comunidad andina de parentesco que trabaja la tierra en común.", ref: "Mariátegui", hoy: "La minga y el trabajo comunitario.", deriv: [], quien: "liberacion" },
  { o: "concientização", l: "pt", t: "concientização", lee: "kon-si-en-ti-za-SÁUN", lit: "Concientización (portugués)", def: "Comprender críticamente la realidad para transformarla.", ref: "Freire", hoy: "Educación popular.", deriv: [], quien: "liberacion" },
  { o: "educação bancária", l: "pt", t: "educação bancária", lee: "e-du-ka-SÁUN ban-KÁ-ria", lit: "Educación bancaria", def: "Educación que deposita datos en estudiantes pasivos.", ref: "Freire (1970)", hoy: "Memorizar para el examen y olvidar.", deriv: [], quien: "liberacion" },
  { o: "opción por los pobres", l: "es", t: "opción por los pobres", lee: "", lit: "Opción preferencial por los pobres", def: "Poner a los pobres en el centro del compromiso cristiano.", ref: "Medellín (1968); Gutiérrez", hoy: "Doctrina social de la Iglesia.", deriv: [], quien: "liberacion" },
  { o: "periferia", l: "es", t: "periferia", lee: "", lit: "Lo que está en el borde", def: "Los pueblos y personas excluidos del centro del sistema-mundo.", ref: "Dussel", hoy: "Barrios periféricos, regiones olvidadas.", deriv: [], quien: "liberacion" },
  { o: "colonialidad", l: "es", t: "colonialidad", lee: "", lit: "Colonialidad", def: "Patrón de poder colonial que sobrevive después de las independencias.", ref: "Quijano (2000)", hoy: "La «buena presencia» en los avisos de empleo.", deriv: [], quien: "decolonial" },
  { o: "eurocentrismo", l: "es", t: "eurocentrismo", lee: "", lit: "Europa en el centro", def: "Presentar el saber europeo como el único universal.", ref: "Quijano", hoy: "Mapas con Europa en el centro.", deriv: [], quien: "decolonial" },
  { o: "feminismo decolonial", l: "es", t: "feminismo decolonial", lee: "", lit: "", def: "Feminismo que entiende raza, clase y género como hilos entretejidos.", ref: "Lugones (2008)", hoy: "Mujeres indígenas y afro organizadas.", deriv: [], quien: "decolonial" },
  { o: "sumak kawsay", l: "es", t: "sumak kawsay", lee: "SÚ-mak KÁU-sai", lit: "«Vida en plenitud» (kichwa)", def: "Buen vivir en armonía con la comunidad y la naturaleza.", ref: "Constitución del Ecuador (2008)", hoy: "Derechos de la naturaleza.", deriv: [], quien: "decolonial" },
  { o: "Pacha Mama", l: "es", t: "Pacha Mama", lee: "PA-cha MA-ma", lit: "«Madre Tierra» (quechua)", def: "La naturaleza como madre y sujeto de derechos.", ref: "Constitución del Ecuador, art. 71", hoy: "Ofrendas a la tierra en los Andes.", deriv: [], quien: "decolonial" },
  { o: "sentipensante", l: "es", t: "sentipensante", lee: "", lit: "Que siente y piensa a la vez", def: "Persona que combina la razón y el corazón.", ref: "Fals Borda; pescadores del Caribe colombiano", hoy: "Popularizada por Eduardo Galeano.", deriv: [], quien: "decolonial" },
  { o: "IAP", l: "es", t: "IAP", lee: "", lit: "Investigación-acción participativa", def: "Investigar con las comunidades para transformar su realidad.", ref: "Fals Borda", hoy: "Proyectos comunitarios de investigación.", deriv: [], quien: "decolonial" },
  { o: "sujeto de derechos", l: "es", t: "sujeto de derechos", lee: "", lit: "", def: "Quien puede tener derechos y exigir que se respeten.", ref: "Corte Constitucional, T-622 de 2016", hoy: "El río Atrato.", deriv: [], quien: "decolonial" }
];
