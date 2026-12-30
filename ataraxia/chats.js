/* ==========================================================================
   ATARAXÍA · Chats con los filósofos helenísticos y romanos
   { f: "texto" } → mensaje del personaje
   { yo: [ { t: "opción", r: "respuesta" }, ... ] } → el estudiante elige
   Tono juvenil, pero cada idea resume lo que dicen los textos citados en data.js.
   ========================================================================== */
const QUIEN = {
  helenismo: { n: "Faro de Alejandría", e: "🗼", linea: "encendido desde el siglo III a. C." },
  diogenes: { n: "Diógenes", e: "🐕" }, hiparquia: { n: "Hiparquia", e: "👩‍🦱" },
  jardin: { n: "Epicuro", e: "🧔‍♂️" }, placer: { n: "Epicuro", e: "🧔‍♂️" }, muerte: { n: "Lucrecio", e: "📜" },
  stoa: { n: "Zenón", e: "🧑‍🦳" }, epicteto: { n: "Epicteto", e: "🦯" }, seneca: { n: "Séneca", e: "✍️" }, marco: { n: "Marco Aurelio", e: "👑" },
  pirron: { n: "Pirrón", e: "🤷" }, academia: { n: "Cicerón", e: "🎙️" },
  plotino: { n: "Plotino", e: "🧘" }, hipatia: { n: "Hipatia", e: "🔭" }
};
const CHATS = {
  helenismo: [
    { f: "¡Hola! Soy el Faro de Alejandría, una de las siete maravillas 🗼 Desde aquí veo barcos de todo el Mediterráneo." },
    { f: "Te cuento el chisme del siglo: Alejandro Magno conquistó medio mundo… y murió en el 323 a. C. con 32 años 😳" },
    { yo: [
      { t: "¿Y quién se quedó con todo?", r: "Sus generales se lo repartieron y armaron reinos enormes. Aquí en Egipto mandan los Ptolomeos 👑" },
      { t: "¿Qué tiene que ver eso con filosofía?", r: "¡Todo! Las ciudades ya no deciden nada. La gente se siente pequeña en un mundo gigante… y busca paz interior 🫧" }
    ] },
    { f: "Entonces aparecen escuelas que son como gimnasios del alma: cínicos, epicúreos, estoicos, escépticos 🧘" },
    { f: "Todas prometen lo mismo con recetas distintas: ATARAXÍA, una calma que nadie te puede quitar 🌊" },
    { yo: [
      { t: "Suena a app de meditación 😅", r: "¡Exacto! Cicerón decía que la filosofía es «medicina del alma». Las apps de bienestar le copiaron la idea 😉" },
      { t: "¿Y funciona?", r: "Eso lo vas a juzgar tú, estación por estación. Ojo: no todos estaban de acuerdo entre sí… ¡se peleaban bastante! 🔥" }
    ] },
    { f: "Primera parada: un tipo que vive en una tinaja y le habla feo a Alejandro Magno. Prepárate 🏺" }
  ],
  diogenes: [
    { f: "Guau. Soy Diógenes. Me dicen «el perro» y me encanta 🐕" },
    { f: "Vivo en la calle, duermo en una tinaja y como en público. ¿Por qué? Porque casi todas sus «normas» son puro cuento 🙄" },
    { yo: [
      { t: "¿No te da vergüenza?", r: "¿Vergüenza de qué? Lo natural no es vergonzoso. Lo vergonzoso es mentir, adular al rico y vivir para aparentar 💅" },
      { t: "¿Y no te hace falta nada?", r: "Un día vi a un niño tomar agua con las manos y boté mi vaso. ¡Un niño me ganó en sencillez! 🥤🚮" }
    ] },
    { f: "Una vez vino Alejandro Magno en persona y me dijo: «Pídeme lo que quieras» 👑" },
    { yo: [
      { t: "¡¿Y qué le pediste?!", r: "«Apártate, que me tapas el sol» ☀️ Quien no necesita nada es más libre que un rey." },
      { t: "Seguro le pediste plata 💰", r: "Jajaja, no. Le dije: «Quítame la sombra». La plata es una cadena dorada ⛓️" }
    ] },
    { f: "Y de día ando con una lámpara encendida buscando… un ser humano de verdad 🔦" },
    { f: "¿Te animas a dejar alguna máscara hoy? Tranquilo, no te pido vivir en una tinaja 😏" }
  ],
  hiparquia: [
    { f: "Hola, soy Hiparquia 👋 Nací en Maronea, en una familia con plata. Todo estaba listo: casarme bien y quedarme en casa tejiendo 🧶" },
    { f: "Pero conocí a Crates, un filósofo cínico que había regalado toda su fortuna. Y me enamoré… de él y de su manera de vivir 💘" },
    { yo: [
      { t: "¿Tus papás qué dijeron?", r: "¡Que no! Hasta le pidieron a Crates que me convenciera. Él se quitó el manto, me mostró lo poco que tenía y dijo: «Este es el novio; esta, la hacienda» 😅" },
      { t: "¿Y él cómo era?", r: "Le decían «el abrepuertas»: entraba a las casas a dar consejo y a reconciliar gente peleada. Un cínico buena gente 🚪💛" }
    ] },
    { f: "Elegí esa vida. Iba a banquetes y discutía con filósofos, algo casi prohibido para una mujer en Grecia." },
    { f: "Un tal Teodoro se burló: «¿Esta es la que dejó el telar?» 🙄" },
    { yo: [
      { t: "¿Le respondiste?", r: "Claro: «¿Te parece que decidí mal si el tiempo que iba a gastar en el telar lo dediqué a educarme?» 📚🔥" },
      { t: "Yo me habría puesto brava", r: "Me mantuve tranquila. Discutir con calma también es una forma de ganar 😌" }
    ] },
    { f: "¿Qué esperan de ti que no quieres cumplir? Piénsalo… sin dañar a nadie, ¿eh? 😉" }
  ],
  jardin: [
    { f: "¡Hola! Te doy la bienvenida al Jardín 🌿 Aquí hay pan, agua y buena conversación." },
    { f: "Soy Epicuro. Compré esta casa con huerto en Atenas y vivo aquí con mis amigos. Sí: también mujeres y esclavos. Aquí todos filosofamos 🥖💧" },
    { yo: [
      { t: "¿Para qué filosofar si estoy joven?", r: "«Que nadie, siendo joven, aplace el filosofar». Nunca es demasiado pronto para cuidar la salud del alma 🧠💚" },
      { t: "¿Y qué es lo más importante para ser feliz?", r: "La amistad. De todo lo que da la sabiduría, es lo más grande. Nadie es feliz solo 🤝" }
    ] },
    { f: "Te doy mi receta, el cuádruple remedio 💊💊💊💊" },
    { f: "1) No temas a los dioses: son felices y no se ocupan de castigarte. 2) No temas a la muerte. 3) El bien es fácil de conseguir. 4) El mal es fácil de soportar." },
    { yo: [
      { t: "¿Los dioses no castigan? 😮", r: "Lo divino es feliz e inmortal: ni tiene problemas ni se los causa a otro. Así que vive tranquil@ 😌" },
      { t: "El bien no es fácil, cuesta un montón", r: "¿Seguro? Pan, agua, techo y amigos. Lo demás (fama, lujo) es lo que cuesta… y no llena 🍞" }
    ] },
    { f: "En la próxima estación te explico el placer. Spoiler: no es lo que crees 🍷❌" }
  ],
  placer: [
    { f: "Ya sé lo que dicen de mí: «Epicuro, el de las fiestas» 🥳 ¡Fake news!" },
    { f: "Sí digo que el placer es el principio y el fin de la vida feliz. Pero el placer que yo busco es no sufrir en el cuerpo y no estar angustiado en el alma 🫧" },
    { yo: [
      { t: "Entonces, ¿nada de fiestas?", r: "No son las borracheras ni las juergas lo que da una vida placentera, sino el pensar sobrio. Una fiesta que te deja peor no es buen negocio 🤕" },
      { t: "¿Y si algo me encanta pero me hace daño?", r: "Calcula: hay placeres que traen más dolor después, y dolores que traen un bien mayor. Ese cálculo es la prudencia 🧮" }
    ] },
    { f: "Truco del Jardín: clasifica tus deseos 🗂️" },
    { f: "Naturales y necesarios (comer, abrigo, amigos). Naturales pero no necesarios (un banquete). Y vanos: fama, poder, riqueza sin fin… esos nunca se llenan 🕳️" },
    { yo: [
      { t: "¿Y tú qué te das de lujo?", r: "Escribí a un amigo: «Mándame un tarrito de queso, para darme un banquete cuando quiera» 🧀😋" },
      { t: "Mis deseos vanos son… muchos 😬", r: "¡Normal! El primer paso es notarlo. En los juegos tienes «La despensa de Epicuro» para entrenar 😉" }
    ] }
  ],
  muerte: [
    { f: "Salve! Soy Lucrecio, poeta romano 📜 Escribí 7400 versos para explicar la física de mi maestro Epicuro." },
    { f: "¿Por qué tanto esfuerzo? Para curar el miedo más grande de todos: el miedo a la muerte 💀" },
    { yo: [
      { t: "¿Y cómo se cura eso?", r: "Con el argumento de Epicuro: cuando nosotros estamos, la muerte no está; y cuando la muerte está, ya no estamos nosotros 🤯" },
      { t: "A mí me da miedo perder a la gente que quiero", r: "Ese dolor es real y es amor ❤️. Epicuro hablaba del miedo a estar muerto. Del duelo hablaremos con calma en tu diario." }
    ] },
    { f: "Todo es átomos y vacío ⚛️ El alma también es material: al morir se dispersa. No hay castigos eternos que temer." },
    { f: "Y les cuento mi aporte: los átomos, al caer, se desvían un poquito sin causa: el clinamen ↪️" },
    { yo: [
      { t: "¿Y eso para qué sirve?", r: "Sin esa desviación todo estaría escrito desde siempre, como una cadena de dominós. El clinamen rompe el destino: ¡hay espacio para la libertad! 🕊️" },
      { t: "¿Eso es ciencia de verdad?", r: "Es filosofía antigua, no física actual. Pero la idea de átomos inspiró a científicos modernos siglos después 🔬" }
    ] },
    { f: "En conclusión, en latín: «Nil igitur mors est ad nos». La muerte no es nada para nosotros. Vive 🌅" }
  ],
  stoa: [
    { f: "Saludos. Soy Zenón de Citio. Era comerciante… hasta que naufragué cerca de Atenas 🚢💥" },
    { f: "Entré a una librería, leí sobre Sócrates y pregunté: «¿Dónde encuentro a alguien así?». El librero señaló a Crates el cínico. Ahí empezó todo 📚" },
    { yo: [
      { t: "¡Qué mala suerte el naufragio!", r: "Yo digo: «Tuve una buena navegación cuando naufragué». A veces lo «malo» abre la mejor puerta 🚪" },
      { t: "¿Dónde das clase?", r: "En la Stoa Poikílē, el Pórtico Pintado del ágora. Abierto a todos. Por eso nos llaman estoicos 🏛️" }
    ] },
    { f: "Mi idea central: vive de acuerdo con la naturaleza, o sea, según la razón (lógos) que ordena el universo 🌌" },
    { f: "Solo la virtud es un bien. La plata, la salud, la fama son «indiferentes»: algunas preferibles, pero no te hacen buena persona." },
    { yo: [
      { t: "¿Los estoicos no sienten nada?", r: "¡Mito! Buscamos liberarnos de pasiones dañinas, como la ira, que nacen de juicios equivocados. Tenemos también emociones buenas, como la alegría 😊" },
      { t: "¿Y todos podemos ser sabios?", r: "Todos compartimos el lógos: somos parientes. Hombres, mujeres, esclavos, extranjeros… ciudadanos del cosmos 🌍" }
    ] },
    { f: "Último consejo: tienes dos orejas y una boca. Escucha el doble de lo que hablas 👂👂👄" }
  ],
  epicteto: [
    { f: "Hola. Soy Epicteto. Mi nombre significa «adquirido»… porque fui comprado como esclavo ⛓️" },
    { f: "Pero aprendí algo que ningún amo me pudo quitar. ¿Te lo enseño?" },
    { yo: [
      { t: "Sí, dime", r: "De las cosas que existen, unas dependen de nosotros y otras no. Esa es TODA la clave 🔑" },
      { t: "¿Qué cosas dependen de mí?", r: "Tus opiniones, tus deseos, tus decisiones. No dependen de ti: tu cuerpo, tu fama, lo que hagan los demás." }
    ] },
    { f: "Ejemplo: no controlas si el examen es difícil. Sí controlas si estudias y cómo reaccionas 📝" },
    { f: "No nos perturban las cosas, sino nuestras opiniones sobre las cosas 🧠" },
    { yo: [
      { t: "¿Entonces no debo sentir rabia?", r: "Revisa el juicio que hay detrás: «¡no debió pasar!». Pasó. ¿Qué depende de ti ahora? Ahí pon tu energía ⚡" },
      { t: "¿Eso no es conformismo?", r: "No: es poner toda tu fuerza donde sí sirve. Yo, siendo esclavo, decidí ser libre por dentro. Y luego enseñé a muchos 🎓" }
    ] },
    { f: "No pretendas que las cosas pasen como quieres. Quiere que pasen como pasan, y fluirás 🌊" }
  ],
  seneca: [
    { f: "Ave! Soy Séneca, de Córdoba, en Hispania 🇪🇸 Escritor, senador… y consejero de Nerón (sí, ya sé 😬)" },
    { f: "Te escribo como a mi amigo Lucilio: «Vindica te tibi». Reclámate para ti mismo ✊" },
    { yo: [
      { t: "¿Qué significa eso?", r: "Que recuperes tu tiempo. Nos lo quitan, nos lo roban o se nos escapa. Todo nos es ajeno; solo el tiempo es nuestro ⏳" },
      { t: "Yo tengo tiempo de sobra", r: "Mientras se aplaza, la vida pasa. Mira tu tiempo de pantalla de ayer 📱👀" }
    ] },
    { f: "Otra cosa: sufrimos más en la imaginación que en la realidad. La mayoría de lo que te asusta nunca pasa 👻" },
    { yo: [
      { t: "¿Cómo dejo de imaginar lo peor?", r: "Pregúntate: ¿esto ya está pasando o solo lo temo? Y si pasa, ¿qué depende de mí? 🧘" },
      { t: "¿Y tú eras rico?", r: "Muy rico. Me lo reprochan con razón: predicaba sencillez. Intenté vivir sin depender de la riqueza… No siempre lo logré 🙇" }
    ] },
    { f: "Y una última: «Son esclavos. No: son seres humanos». Nadie es menos persona por su condición 🤝" }
  ],
  marco: [
    { f: "Hola. Soy Marco Aurelio, emperador de Roma 👑 Te escribo desde una tienda de campaña junto al Danubio ⛺" },
    { f: "Cada noche escribo notas para mí. No son para publicar… pero mira, aquí estás leyéndolas 😅" },
    { yo: [
      { t: "¿El hombre más poderoso necesita consejos?", r: "Más que nadie. El poder vuelve arrogante. Me escribí: «Cuídate de no cesarizarte» 😬" },
      { t: "¿Qué te escribes en la mañana?", r: "«Hoy me encontraré con gente entrometida, ingrata, envidiosa». Así no me toma por sorpresa… y recuerdo que son mis parientes 🤝" }
    ] },
    { f: "Hemos nacido para colaborar, como los pies, las manos y los párpados. Hacerse daño entre nosotros va contra la naturaleza 🙌" },
    { f: "Como Antonino, mi patria es Roma. Como ser humano, el cosmos 🌍" },
    { yo: [
      { t: "En TikTok dicen que estoico es no sentir y hacer plata", r: "Mmm 🤨 Yo escribo sobre justicia, bondad y servir a los demás. Un estoico «solo para mí» no entendió nada." },
      { t: "¿Y tú siempre lo cumpliste?", r: "No. Por eso me escribo cada día. Basta de discutir cómo es el hombre bueno: hay que serlo 💪" }
    ] }
  ],
  pirron: [
    { f: "Hola… o tal vez no. No sé. Soy Pirrón 🤷" },
    { f: "Viajé con Alejandro hasta la India y vi a sabios que vivían en calma absoluta. Volví pensando…" },
    { yo: [
      { t: "¿Pensando qué?", r: "Que no podemos saber cómo son las cosas en sí. A cada argumento se le puede oponer otro igual de fuerte ⚖️" },
      { t: "Pero algunas cosas son obvias", r: "¿Obvias? El agua tibia parece caliente si vienes del frío y fría si vienes del calor. ¿Cuál es «la verdad»? 🌡️" }
    ] },
    { f: "Entonces hago algo raro: suspendo el juicio (epokhḗ). Ni sí, ni no ⏸️" },
    { f: "Siglos después, Sexto Empírico contó el truco: cuando suspendes el juicio, llega la calma, como la sombra sigue al cuerpo 🌗" },
    { yo: [
      { t: "¿Entonces no crees en nada?", r: "Acepto lo que me aparece: la miel me parece dulce 🍯. Lo que no afirmo es si es dulce «en sí misma»." },
      { t: "Eso serviría con las noticias falsas", r: "¡Exacto! Antes de compartir algo, pausa. Busca el argumento contrario. Tu mente lo agradecerá 🧘" }
    ] }
  ],
  academia: [
    { f: "Salve! Soy Marco Tulio Cicerón, abogado y cónsul de Roma 🎙️ Y filósofo en mis ratos libres… que no son muchos." },
    { f: "Te cuento algo que vi de niño… bueno, no lo vi: ¡fue en el 155 a. C.! Vino de Atenas el filósofo Carnéades 🏛️" },
    { yo: [
      { t: "¿Y qué hizo?", r: "Un día dio un discurso espectacular a favor de la justicia. Al día siguiente, otro igual de bueno ¡en contra! 😱" },
      { t: "¿No es eso hacer trampa?", r: "Era un método: defender las dos posturas para examinar el problema. Catón el Viejo se escandalizó y pidió devolverlo pronto a Atenas 😂" }
    ] },
    { f: "Yo aprendí de esa Academia: no hay certezas absolutas, pero podemos seguir lo más probable 🧭" },
    { f: "Y me propuse algo grande: que la filosofía hablara latín. ¡Tuve que inventar palabras!" },
    { yo: [
      { t: "¿Cuál inventaste?", r: "«Qualitas», para traducir el griego poiótēs. Cada vez que dices «calidad» o «cualidad», me citas 😎" },
      { t: "¿Por qué tanto esfuerzo?", r: "Porque la filosofía es medicina del alma y guía de la vida. Cuando murió mi hija Tulia, fue lo que me sostuvo 💔📚" }
    ] }
  ],
  plotino: [
    { f: "Hola. Soy Plotino 🧘 Disculpa si no te digo mi cumpleaños; prefiero no hablar del cuerpo." },
    { f: "Busqué maestro en Alejandría hasta que oí a Amonio y dije: «¡Este es el que buscaba!». Me quedé once años." },
    { yo: [
      { t: "¿Qué te enseñó?", r: "A leer a Platón muy a fondo. Y entendí que todo procede de un principio perfecto: el Uno ☀️" },
      { t: "¿Qué es el Uno?", r: "Es tan simple y perfecto que ninguna palabra lo abarca. Como el sol, irradia todo sin gastarse." }
    ] },
    { f: "Del Uno sale la Inteligencia; de la Inteligencia, el Alma; del Alma, el mundo que ves 🌌" },
    { f: "Y el alma puede hacer el camino de vuelta: hacia adentro y hacia arriba 🪜" },
    { yo: [
      { t: "¿Cómo se hace?", r: "Como un escultor: quita lo que sobra, endereza lo torcido, pule lo oscuro. «No dejes de esculpir tu propia estatua» 🗿✨" },
      { t: "¿Eso es religión o filosofía?", r: "Para mí es filosofía. Pero muchos místicos cristianos, judíos y musulmanes la usaron después. Agustín de Hipona me leyó 📖" }
    ] }
  ],
  hipatia: [
    { f: "Hola, soy Hipatia de Alejandría 🔭 Matemática, astrónoma y filósofa." },
    { f: "Mi padre, Teón, me enseñó matemáticas. Luego me dediqué a enseñar a quien quisiera: paganos y cristianos en la misma clase 📐" },
    { yo: [
      { t: "¿Qué enseñabas?", r: "Geometría, astronomía y la filosofía de Platón y Plotino. Para mí, las matemáticas elevan el alma 🌌" },
      { t: "¿Tus alumnos te querían?", r: "Mi alumno Sinesio, que llegó a obispo, me escribía «madre, hermana, maestra y benefactora». ¡Y me pedía ayuda para construir un hidroscopio! 🧪" }
    ] },
    { f: "Viví tiempos violentos: el prefecto Orestes y el obispo Cirilo se disputaban el poder en la ciudad ⚔️" },
    { f: "En el 415 una turba me asesinó. Hasta un historiador cristiano, Sócrates Escolástico, dijo que eso era ajeno al cristianismo." },
    { yo: [
      { t: "En la película Ágora te ves muy joven", r: "Las películas y los memes inventan cosas. Probablemente yo tenía entre 45 y 60 años. Tampoco morí por la Biblioteca 📚" },
      { t: "¿Qué nos dejas?", r: "Pensar con rigor, enseñar sin excluir y distinguir siempre la historia de la leyenda 🧭" }
    ] }
  ]
};
const AVATARES = ["🌿", "🌊", "🏺", "🐕", "🦉", "🫧", "🌅", "🧘", "⚖️", "🔦", "🍯", "✨", "🏛️", "📜", "🔭", "🪷"];
