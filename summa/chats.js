/* ==========================================================================
   SUMMA · Chats con los maestros medievales
   { f: "texto" } → mensaje del personaje
   { yo: [ { t: "opción", r: "respuesta" }, ... ] } → el estudiante elige
   Tono juvenil; cada idea resume lo que dicen los textos citados en data.js.
   ========================================================================== */
const QUIEN = {
  universidad: { n: "Un estudiante de París", e: "🎒", linea: "en el Barrio Latino, año 1250" },
  anselmo: { n: "Anselmo", e: "🧔🏻", linea: "abad de Bec" },
  abelardo: { n: "Pedro Abelardo", e: "⚔️", linea: "dando clase en la colina de Santa Genoveva" },
  eloisa: { n: "Eloísa", e: "✒️", linea: "abadesa del Paráclito" },
  avicena: { n: "Ibn Sina (Avicena)", e: "🧞", linea: "médico de la corte" },
  averroes: { n: "Ibn Rushd (Averroes)", e: "⚖️", linea: "cadí de Córdoba" },
  maimonides: { n: "Maimónides", e: "🧭", linea: "en Fustat, entre pacientes" },
  toledo: { n: "Gerardo de Cremona", e: "📜", linea: "traduciendo en Toledo" },
  tomas: { n: "Tomás de Aquino", e: "🐂", linea: "en silencio… hasta ahora" },
  cincovias: { n: "Tomás de Aquino", e: "🐂" },
  leynatural: { n: "Tomás de Aquino", e: "🐂" },
  leyinjusta: { n: "Tomás de Aquino", e: "🐂" },
  necesidad: { n: "Tomás de Aquino", e: "🐂" },
  ockham: { n: "Guillermo de Ockham", e: "🪒", linea: "escondido en Múnich" }
};

const CHATS = {
  universidad: [
    { f: "¡Salve! Soy estudiante de artes en París. Tengo 15 años, como tú más o menos 🎒" },
    { f: "Las clases son en latín. Si te pillan hablando francés en el aula, ¡multa! 😅" },
    { yo: [
      { t: "¿Y cómo es una clase?", r: "Primero la lectio: el maestro lee un libro (Aristóteles, la Biblia…) y lo comenta. Luego viene lo bueno: la disputatio ⚔️" },
      { t: "¿Hay exámenes?", r: "¡Y durísimos! Para ser bachiller tienes que disputar en público. Y para obtener la licentia docendi, el permiso para enseñar, aún más." }
    ] },
    { f: "En una disputatio alguien plantea una pregunta, por ejemplo: «¿existe Dios?». Y lo primero que hay que hacer es… ¡exponer los argumentos de que NO!" },
    { yo: [
      { t: "¿Por qué empezar con el contrario?", r: "Porque si no entiendes las mejores objeciones, tu respuesta no vale nada. Tomás empieza así: «Videtur quod Deus non sit», parece que Dios no existe 🤯" },
      { t: "¿Y quién gana?", r: "No se trata de ganar, sino de llegar a la verdad haciendo distinciones. Bueno… a veces sí hay peleas de verdad 🙃" }
    ] },
    { f: "Por cierto: la universidad se llama «universitas» porque somos un gremio, como los carpinteros. Ojo, no es un edificio 🏫" },
    { f: "Te dejo, que hoy disputa el maestro Tomás y quiero sentarme adelante. ¡Ve a la siguiente quaestio!" }
  ],
  anselmo: [
    { f: "La paz sea contigo. Soy Anselmo, monje de Bec. Llevo días sin dormir bien 😵" },
    { yo: [
      { t: "¿Qué te pasa?", r: "Busco un único argumento, uno solo, que muestre que Dios existe. Mis monjes me lo pidieron, sin citar la Biblia, solo con la razón." },
      { t: "¿No te basta con creer?", r: "Creo, y precisamente por eso quiero entender. Fides quaerens intellectum: la fe que busca entender 💭" }
    ] },
    { f: "¡Creo que lo tengo! 💡 Piensa en «algo mayor que lo cual nada puede pensarse»." },
    { f: "Hasta el insensato que dice «Dios no existe» entiende esa frase. Así que ese «algo» existe al menos en su mente." },
    { yo: [
      { t: "Ok… ¿y?", r: "Si existiera SOLO en la mente, yo podría pensar algo mayor: eso mismo, pero existiendo también en la realidad. ¡Contradicción! Luego existe en la mente y en la realidad." },
      { t: "Eso suena a truco 🤨", r: "Eso mismo dijo el monje Gaunilón: con ese método «probaría» que existe la isla más perfecta 🏝️. Le respondí que solo funciona con el ser mayor que todo." }
    ] },
    { f: "Siglos después un tal Kant dirá que la existencia no es una propiedad más… El debate sigue. ¿Tú qué piensas? 🤔" }
  ],
  abelardo: [
    { f: "Pedro Abelardo. Sí, el mejor lógico de París, no hace falta que lo digas 😎" },
    { f: "Te traigo un libro que va a escandalizar a medio mundo: Sic et non, «Sí y no» 📕" },
    { yo: [
      { t: "¿De qué trata?", r: "Junté 158 preguntas en las que la Biblia y los Padres de la Iglesia parecen decir cosas opuestas. Un lado dice SÍ, el otro dice NO." },
      { t: "¿Quieres burlarte de ellos?", r: "¡No! Quiero que los estudiantes aprendan a pensar: ¿qué significa cada palabra?, ¿en qué contexto?, ¿es auténtico el texto? 🔍" }
    ] },
    { f: "Mi lema: la primera llave de la sabiduría es preguntar sin parar 🗝️ Dudando llegamos a investigar; investigando, a la verdad." },
    { yo: [
      { t: "¿Y los universales?", r: "¿Existe «el perro» en general? Yo digo que solo existen perros concretos, y que «perro» es una palabra con significado, que vale para muchos 🐕" },
      { t: "¿Te ha ido bien con esas ideas?", r: "Pues… dos concilios condenaron libros míos, y Bernardo de Claraval me persigue. Escribí mi autobiografía: «Historia de mis desgracias» 🥲" }
    ] },
    { f: "Pero lo más importante de mi vida no está en mis libros. Pregúntale a Eloísa… 💔" }
  ],
  eloisa: [
    { f: "Soy Eloísa. Antes de que me preguntes: sí, conozco a Abelardo. Y no, no soy «la novia de Abelardo». Soy una filósofa ✒️" },
    { yo: [
      { t: "¡Perdón! ¿Qué estudiaste?", r: "Latín, literatura clásica, filosofía… Toda Francia hablaba de mi sabiduría. Pero las mujeres no podíamos entrar en la universidad 🚫" },
      { t: "¿Cómo aprendiste entonces?", r: "Con mi tío, con libros, con maestros particulares… uno de ellos fue Abelardo. Así empezó todo." }
    ] },
    { f: "Cuando Abelardo quiso casarse conmigo, yo me opuse. Le di argumentos de Cicerón y de otros filósofos: un filósofo con bebés llorando no puede pensar 😅" },
    { yo: [
      { t: "¿Y qué pasó?", r: "Nos casamos en secreto, mi familia se vengó con violencia y los dos entramos en la vida religiosa. Hoy soy abadesa del Paráclito." },
      { t: "¿Lo amabas de verdad?", r: "Le escribí: «nunca busqué en ti nada sino a ti». No su fama, no su dinero. A él 💌" }
    ] },
    { f: "Y como abadesa le pedí una regla pensada para mujeres, no copiada de la de los monjes. Las mujeres también pensamos cómo queremos vivir 💪" },
    { f: "Hoy nuestros restos descansan juntos en París. Y la gente sigue dejando cartas allí. Las palabras duran más que los castillos 🌹" }
  ],
  avicena: [
    { f: "Salam! Soy Ibn Sina. En Europa me dicen Avicena. Médico, filósofo, y un poquito genio, según mi autobiografía 😏" },
    { yo: [
      { t: "¿Qué tan genio?", r: "A los diez años me sabía el Corán. A los dieciocho, casi todas las ciencias. Pero la Metafísica de Aristóteles la leí CUARENTA veces sin entenderla 😩" },
      { t: "¿Y cómo la entendiste?", r: "Un vendedor del mercado me ofreció un librito barato de al-Farabi. ¡Lo leí y se me aclaró todo! Di limosna a los pobres de pura alegría 📗" }
    ] },
    { f: "Te propongo un experimento. Imagina que te crean ahora mismo, de golpe, flotando en el aire 🧞" },
    { f: "Con los ojos tapados, sin tocar nada, sin oír nada, sin que tus brazos se toquen entre sí." },
    { yo: [
      { t: "¿Sabría que existo?", r: "¡Exacto! Yo digo que sí. Sabrías que eres, aunque no supieras nada de tu cuerpo. El alma se conoce a sí misma directamente." },
      { t: "Me recuerda a algo…", r: "Agustín dijo «si me engaño, existo», y Descartes dirá «pienso, luego existo». Mi «hombre volante» está en medio de los dos ✈️" }
    ] },
    { f: "Otra idea mía: una cosa es QUÉ es algo (su esencia) y otra QUE exista. Puedo saber qué es un fénix y no hay ninguno 🐦‍🔥 Solo en Dios ser y esencia son lo mismo." }
  ],
  averroes: [
    { f: "Soy Ibn Rushd, cadí de Córdoba. Por la mañana juzgo pleitos, por la tarde comento a Aristóteles 📚⚖️" },
    { f: "El califa me pidió explicar a Aristóteles, que es difícil. Escribí tantos comentarios que en Europa me llaman simplemente «el Comentador»." },
    { yo: [
      { t: "¿La religión permite la filosofía?", r: "¡La manda! El Corán invita a reflexionar sobre la creación. Y la verdad no puede contradecir a la verdad 🤝" },
      { t: "¿Y si chocan?", r: "Entonces hay que interpretar el texto con cuidado (taʾwīl), como hace un juez cuando una ley parece contradecir a otra." }
    ] },
    { f: "Te cuento algo que escribí comentando a Platón: en nuestras ciudades se desperdician las capacidades de las mujeres 👩‍⚖️" },
    { yo: [
      { t: "¿En pleno siglo XII?", r: "Sí. Platón decía que las mujeres pueden ser guardianas y filósofas. Yo añadí que, si solo las dedicamos a criar, la ciudad se empobrece." },
      { t: "¿Te hicieron caso?", r: "Ni en eso ni en mucho más. Al final me desterraron a Lucena y quemaron algunos de mis libros 🔥 Pero mis comentarios llegaron a París." }
    ] },
    { f: "Ahora pasa con mi paisano Maimónides: también nació en Córdoba, también es médico… ¡y también ama a Aristóteles!" }
  ],
  maimonides: [
    { f: "Shalom. Soy Moshé ben Maimón. Perdona si tardo en responder: atiendo pacientes desde el amanecer 🩺" },
    { f: "Nací en Córdoba, pero de niño tuvimos que huir: los almohades obligaban a convertirse o marcharse. Viví en Fez y terminé en Egipto." },
    { yo: [
      { t: "¿Qué libro escribiste?", r: "La Guía de perplejos 🧭 Para gente que cree y que también estudió filosofía, y siente que las dos cosas se contradicen." },
      { t: "¿Perplejos?", r: "Confundidos, desorientados. No escribo para quitarles las dudas de golpe, sino para orientarlos dentro de ellas." }
    ] },
    { f: "Un ejemplo: la Torá dice que Dios tiene «mano» o que «se enoja». ¿Tiene cuerpo? ¿Tiene mal genio? 😤" },
    { yo: [
      { t: "¿No es así?", r: "La Torá habla el lenguaje de los seres humanos, para que todos la entiendan. Son metáforas. Hay que aprender a leer." },
      { t: "Entonces, ¿qué sabemos de Dios?", r: "Más lo que no es que lo que es. Cada «no es esto» nos acerca un poco más. Es la teología negativa 🌫️" }
    ] },
    { f: "Un fraile italiano, Tomás, me cita como «Rabbi Moyses». Musulmanes, judíos y cristianos leyendo los mismos libros. Eso es Toledo… ¡ve allí!" }
  ],
  toledo: [
    { f: "¡Buenas! Soy Gerardo, de Cremona. Vine a Toledo porque aquí están los libros que en Italia no tenemos 📜" },
    { f: "Lo que buscaba era el Almagesto de Ptolomeo. Para leerlo tuve que aprender árabe. Me quedé décadas 😅" },
    { yo: [
      { t: "¿Cómo traducen?", r: "Muchas veces en equipo: un sabio judío o mozárabe lee el árabe en voz alta en romance, y un clérigo lo escribe en latín ✍️" },
      { t: "¿Cuántos libros tradujiste?", r: "Más de setenta: astronomía, medicina (el Canon de Avicena), geometría, filosofía…" }
    ] },
    { f: "Piensa en el viaje de Aristóteles: escribió en griego en Atenas; en Bagdad lo tradujeron al árabe; en Córdoba lo comentó Averroes; en Toledo lo pasamos al latín… ¡y llegó a París! 🗺️" },
    { yo: [
      { t: "¡Qué viaje!", r: "Más de mil años y cuatro lenguas. Sin esta cadena, Tomás de Aquino no habría leído a Aristóteles como lo leyó." },
      { t: "¿Y yo qué tengo que ver?", r: "Cada vez que dices «álgebra», «algoritmo» o «cero», usas palabras que vinieron por esta ruta 🔢" }
    ] },
    { f: "Ahora sí: el gran lector de todo esto te espera. Es grande, callado… y le dicen «el buey mudo» 🐂" }
  ],
  tomas: [
    { f: "…" },
    { f: "Perdona. Pensaba. Soy Tomás 🐂 Mis compañeros me dicen «el buey mudo»." },
    { yo: [
      { t: "¿Por qué mudo?", r: "Porque hablo poco. Mi maestro Alberto dijo que este buey mugiría tan fuerte que lo oiría el mundo entero. Bueno, eso cuentan 🙈" },
      { t: "¿Es cierto que tu familia te secuestró?", r: "Sí. Querían que fuera abad de un monasterio rico, y yo me hice fraile dominico, pobre y predicador. Me encerraron más de un año. No cambié de idea." }
    ] },
    { f: "Mi trabajo: mostrar que la fe y la razón no pelean. La razón puede llegar a algunas verdades sola; otras las conocemos por la fe. Pero nunca se contradicen." },
    { yo: [
      { t: "¿Y Aristóteles?", r: "Lo llamo «el Filósofo». Uso sus ideas (acto y potencia, causas, materia y forma) para pensar la fe. Muchos se escandalizaron 😬" },
      { t: "¿Cómo es tu Suma?", r: "Más de 500 cuestiones y unos 2600 artículos. Cada uno: objeciones, «sed contra», «respondeo» y respuesta a cada objeción. Disputatio pura ⚔️" }
    ] },
    { f: "Mi lema: la gracia no destruye la naturaleza, la perfecciona. Lo humano no estorba; se lleva a plenitud ✨" },
    { f: "Un día de diciembre de 1273 vi algo que me hizo sentir que todo lo que escribí era paja. Dejé de escribir. Pero tú no dejes de pensar 🙏" }
  ],
  cincovias: [
    { f: "Anselmo quería probar a Dios desde la idea de Dios. Yo prefiero empezar por lo que ves con tus ojos 👀" },
    { f: "Primera vía: todo lo que cambia es cambiado por otro. La pelota se mueve porque la pateas; tu pie, porque se mueven tus músculos… ⚽" },
    { yo: [
      { t: "¿Y así hasta el infinito?", r: "No puede ser: si no hubiera un primero, no habría tampoco segundo ni tercero. Debe haber un primer motor que no es movido. Y a esto todos lo llaman Dios." },
      { t: "¿Por qué no puede haber infinitos?", r: "Es mi punto más discutido 😉 Ojo: hablo de una serie en la que cada uno depende AHORA del anterior, como engranajes, no de una serie de abuelos." }
    ] },
    { f: "Segunda vía: causas. Tercera: cosas que pueden existir o no. Cuarta: grados de bondad. Quinta: el orden de la naturaleza, como una flecha que va al blanco porque alguien la lanzó 🏹" },
    { yo: [
      { t: "¿Y el mal? 😟", r: "Me lo objeté yo mismo, antes de responder. Digo, con Agustín, que Dios permite males para sacar bienes mayores. Es la objeción más fuerte, lo sé." },
      { t: "¿Y la evolución?", r: "No la conocí 😅 Siglos después, la teoría de Darwin explicará el orden de los seres vivos sin diseñador. Hoy los filósofos siguen discutiendo mi quinta vía." }
    ] },
    { f: "Ahora vamos a algo que te sirve todos los días: ¿qué es una ley? 📜" }
  ],
  leynatural: [
    { f: "Pregunta rápida: ¿qué es una ley? Sin buscar en Google 😏" },
    { yo: [
      { t: "Lo que manda el gobierno", r: "Casi. Si el gobierno manda algo absurdo, ¿es ley? Para mí, no basta con que alguien lo quiera: tiene que ser razonable." },
      { t: "Una regla que hay que cumplir", r: "Bien, pero ¿cualquier regla? ¿La que solo beneficia al que manda? Afinemos 🎯" }
    ] },
    { f: "Mi definición: una ordenación de la razón al bien común, promulgada por quien tiene a su cargo la comunidad 📜" },
    { f: "Cuatro piezas: 1) razón, 2) bien común, 3) autoridad legítima, 4) promulgación (que se publique). Si falla una, algo anda mal." },
    { yo: [
      { t: "¿Y la ley natural?", r: "Son principios que cualquiera puede descubrir con su razón. El primero: hay que hacer el bien y evitar el mal." },
      { t: "¿Qué nos inclina a eso?", r: "Tenemos inclinaciones naturales: conservar la vida, cuidar a los hijos, conocer la verdad y vivir en sociedad 🤝" }
    ] },
    { f: "Fíjate en la cuarta pieza: una norma secreta no puede obligarte. Hoy diríamos que nadie puede ser sancionado por una regla que no se publicó ni se le comunicó. Muy medieval y muy actual ⚖️" }
  ],
  leyinjusta: [
    { f: "Ahora la pregunta difícil: ¿qué pasa si una ley es injusta? 😶" },
    { yo: [
      { t: "Hay que cumplirla igual", r: "Hmm. Si una «ley» manda perseguir a un grupo por su raza, ¿hay que cumplirla? Yo digo que eso es más violencia que ley." },
      { t: "No hay que cumplirla", r: "Cuidado, no tan rápido. Si cada uno desobedece lo que no le gusta, todo se derrumba. Hay que distinguir 🧐" }
    ] },
    { f: "Una ley es injusta si: busca el beneficio del gobernante y no el bien común; si el que la da se pasa de su autoridad; o si reparte las cargas de forma desigual." },
    { f: "Esas leyes no obligan en conciencia. Pero a veces conviene cumplirlas para evitar un desorden peor. Y si mandan algo malo en sí, nunca se cumplen." },
    { yo: [
      { t: "¿Alguien usó esta idea?", r: "Martin Luther King, en 1963, desde la cárcel, citó a Agustín y a mí para defender la desobediencia no violenta contra la segregación ✊🏾" },
      { t: "¿Y hoy en Colombia?", r: "Tienen herramientas mejores que las de mi época: la Constitución como «norma de normas» (art. 4), la acción de tutela, la objeción de conciencia (art. 18)…" }
    ] },
    { f: "Lección: antes de desobedecer, piensa, distingue y busca primero los caminos justos para corregir la norma 🧭" }
  ],
  necesidad: [
    { f: "Te planteo un caso real, de todos los tiempos: un padre sin trabajo toma pan de una tienda para que sus hijos no mueran de hambre 🥖" },
    { yo: [
      { t: "Es robo", r: "Tomar lo ajeno contra la voluntad del dueño es, normalmente, hurto. Pero mira la situación con más cuidado…" },
      { t: "No es robo", r: "Interesante. ¿Por qué no? ¿Cualquiera que tenga hambre puede tomar lo que quiera? Pongamos condiciones." }
    ] },
    { f: "Yo defiendo la propiedad privada: cada uno cuida mejor lo suyo, hay más orden y menos peleas. Pero los bienes de la tierra existen para que vivan todos 🌍" },
    { f: "En la necesidad, todo es común. Si la necesidad es urgente, evidente y no hay otra salida, tomar lo necesario no es propiamente hurto." },
    { yo: [
      { t: "¿Y lo que sobra a los ricos?", r: "Lo que algunos tienen en abundancia se debe, por derecho natural, al sustento de los pobres. Lo dijo antes Ambrosio de Milán." },
      { t: "¿Eso existe en las leyes?", r: "En muchos códigos penales hay un «estado de necesidad». Y la Constitución colombiana dice que la propiedad es una función social (art. 58) 📘" }
    ] },
    { f: "Pero ojo: no es una licencia para robar lo que se te antoje. Urgente, evidente, sin otro remedio. Distinguir: esa es la clave de la escolástica ✂️" }
  ],
  ockham: [
    { f: "Psst… Soy Guillermo, de Ockham. Te escribo desde Múnich. Estoy algo así como… prófugo 🏃‍♂️" },
    { yo: [
      { t: "¿Prófugo de quién?", r: "Del papa Juan XXII, en Aviñón. Lo critiqué por la pobreza franciscana y en 1328 me escapé de noche con otros frailes. El emperador me protege." },
      { t: "¿Qué hiciste? 😳", r: "Decir que ni el papa ni el emperador tienen poder absoluto. Al parecer, eso molesta 🙃" }
    ] },
    { f: "Pero seguro vienes por mi navaja 🪒 No es para afeitarse: sirve para cortar las explicaciones que sobran." },
    { yo: [
      { t: "¿Cómo funciona?", r: "Si dos explicaciones funcionan igual, quédate con la que supone menos cosas. Si tu celular no prende, primero revisa la batería antes de pensar en hackers 🔋" },
      { t: "¿Lo más simple es siempre verdad?", r: "¡No! Es una regla para elegir, no una garantía. A veces la realidad es complicada. Pero no inventes cosas sin necesidad." }
    ] },
    { f: "Plot twist: la frase «non sunt multiplicanda entia sine necessitate» no la escribí yo. La escribió John Punch en 1639. Yo dije la idea con otras palabras 🤫" },
    { f: "Y otra cosa: «humanidad» no es una cosa que flote por ahí. Solo existen personas concretas. «Humanidad» es un nombre. Eso se llama nominalismo. Con esto se cierra la Edad Media… y empieza otra historia 🌅" }
  ]
};

const AVATARES = ["🎓", "📜", "🖋️", "🕯️", "🐂", "🪒", "⚖️", "🧭", "🧞", "📚", "🏰", "🔔", "🗝️", "🥖", "✒️", "⚔️"];
