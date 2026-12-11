/* ==========================================================================
   RINASCITA · Chats con humanistas, científicos y maestros de Salamanca
   { f: "texto" } → mensaje del personaje
   { yo: [ { t: "opción", r: "respuesta" }, ... ] } → el estudiante elige
   Tono juvenil; cada idea resume lo que dicen los textos citados en data.js.
   ========================================================================== */
const QUIEN = {
  petrarca: { n: "Petrarca", e: "🧑🏻‍🎨", linea: "en la cima del monte Ventoux" },
  pico: { n: "Pico della Mirandola", e: "🦎", linea: "preparando 900 tesis" },
  christine: { n: "Christine de Pizan", e: "🏰", linea: "construyendo una ciudad" },
  erasmo: { n: "Erasmo", e: "🃏", linea: "de viaje, como siempre" },
  maquiavelo: { n: "Maquiavelo", e: "🦊", linea: "desde su finca, en el exilio" },
  moro: { n: "Tomás Moro", e: "🏝️", linea: "canciller de Inglaterra" },
  copernico: { n: "Copérnico", e: "☀️", linea: "en la torre de Frombork" },
  galileo: { n: "Galileo", e: "🔭", linea: "mirando por el telescopio" },
  bruno: { n: "Giordano Bruno", e: "🔥", linea: "en algún lugar de Europa" },
  montaigne: { n: "Montaigne", e: "⚖️", linea: "en su torre-biblioteca" },
  montesinos: { n: "Fray Antón de Montesinos", e: "📣", linea: "Santo Domingo, 1511" },
  vitoria: { n: "Francisco de Vitoria", e: "🌍", linea: "cátedra de prima, Salamanca" },
  lascasas: { n: "Bartolomé de las Casas", e: "🗣️", linea: "camino de Valladolid" },
  suarez: { n: "Francisco Suárez", e: "🗳️", linea: "enseñando en Coímbra" }
};

const CHATS = {
  petrarca: [
    { f: "Ciao! Soy Francesco Petrarca. Te escribo desde la cima de una montaña ⛰️" },
    { f: "Subí al monte Ventoux con mi hermano solo por ver el paisaje. ¡Nadie hace eso! La gente cree que estoy loco 😅" },
    { yo: [
      { t: "¿Y qué tal la vista?", r: "Increíble: los Alpes, el mar, las nubes a mis pies… Pero entonces saqué un librito que llevo siempre: las Confesiones de Agustín 📖" },
      { t: "¿Para qué subir sin motivo?", r: "Por la experiencia misma de verlo. Eso es muy nuevo: mirar el mundo con ojos propios." }
    ] },
    { f: "Lo abrí al azar y leí: «van los hombres a admirar las cumbres de los montes… y se abandonan a sí mismos» 😶" },
    { yo: [
      { t: "¡Qué coincidencia!", r: "Me quedé callado. Había subido tanto para ver fuera… y lo importante estaba dentro. Bajé sin decir palabra." },
      { t: "¿Te arruinó el paseo?", r: "Me lo cambió. El mejor paisaje era mi alma, que tenía muy descuidada 🙃" }
    ] },
    { f: "Mi otra obsesión: los libros antiguos. Busco manuscritos de Cicerón en bibliotecas olvidadas. ¡En Verona encontré sus cartas perdidas! 📜" },
    { f: "Siento que vivimos después de una época oscura y que hay que volver a la luz de Grecia y Roma. A eso le llamarán «humanismo» 🌅" }
  ],
  pico: [
    { f: "Soy Giovanni Pico, conde de Mirandola. Tengo 23 años y acabo de publicar 900 tesis 📜" },
    { yo: [
      { t: "¿¿900??", r: "Sí 😎 Y invité a sabios de toda Europa a debatirlas en Roma. Yo les pago el viaje." },
      { t: "¿Sobre qué?", r: "Sobre todo: Platón, Aristóteles, teólogos cristianos, filósofos árabes, cábala judía… Creo que todas las tradiciones tienen algo de verdad 🤝" }
    ] },
    { f: "Escribí un discurso para abrir el debate. Imagina: Dios crea a todos los seres y a cada uno le da un lugar fijo. Al pez, el agua; al ave, el aire; al león, su fuerza…" },
    { f: "Pero al ser humano le dice: «No te di un lugar fijo, ni un rostro propio. Tú decidirás qué ser» 🦎" },
    { yo: [
      { t: "¿Entonces puedo ser lo que quiera?", r: "Puedes bajar hasta lo animal o subir hasta lo divino. La libertad es tu dignidad… y tu responsabilidad." },
      { t: "Eso da un poco de miedo", r: "¡Claro! Es como un camaleón: te transformas según lo que eliges. Elige bien 🌈" }
    ] },
    { f: "El papa suspendió mi debate y condenó algunas tesis. Tuve que huir a Francia 😬 Pero la idea ya se escapó: el ser humano se hace a sí mismo." }
  ],
  christine: [
    { f: "Bonjour. Soy Christine de Pizan. Vivo de escribir. Sí, soy mujer, y sí, me pagan por mis libros 💼" },
    { yo: [
      { t: "¿Cómo empezaste?", r: "Quedé viuda a los 25, con tres hijos, mi madre y una sobrina a cargo, y deudas. Sabía escribir… así que escribí 🖋️" },
      { t: "¿Quién te enseñó?", r: "Mi padre, médico del rey de Francia. Me animó a estudiar cuando casi nadie dejaba estudiar a las niñas." }
    ] },
    { f: "Un día leía un libro que decía horrores de las mujeres. Y empecé a pensar: ¿será verdad? ¿Seremos tan malas como dicen todos esos autores? 😔" },
    { f: "Entonces se me aparecieron tres damas: Razón, Rectitud y Justicia ✨ Y me dijeron: «¿Por qué crees a los libros más que a tu propia experiencia?»" },
    { yo: [
      { t: "¿Y qué hiciste?", r: "Con ellas construí una ciudad amurallada 🏰 Cada piedra es la historia de una mujer valiosa: reinas, sabias, inventoras, santas." },
      { t: "¿Por qué las mujeres sabían menos?", r: "La dama Razón me lo dijo: si mandaran a las niñas a la escuela como a los niños, aprenderían igual de bien. Es educación, no naturaleza." }
    ] },
    { f: "Ojalá en tu época todas las niñas puedan estudiar. Si no es así… construye tú también tu ciudad 💪" }
  ],
  erasmo: [
    { f: "Salve! Erasmo de Róterdam, ciudadano del mundo. Hoy en Basilea, mañana quién sabe 🧳" },
    { f: "Te presento a mi mejor amiga: la Locura 🃏 Escribí un libro donde ella habla y se elogia a sí misma." },
    { yo: [
      { t: "¿Por qué la Locura?", r: "Porque así puedo burlarme de todos sin que me quemen: de teólogos pedantes, de reyes, de papas que hacen guerras… ¡Lo dice la Locura, no yo! 😏" },
      { t: "¿Es un libro de chistes?", r: "Es sátira: risa que piensa. Detrás de cada broma hay una crítica seria." }
    ] },
    { f: "Lo escribí en casa de mi amigo Tomás Moro. El título, Moriae encomium, es un guiño a su apellido 😉" },
    { yo: [
      { t: "¿Qué más defiendes?", r: "La paz. «Dulce bellum inexpertis»: la guerra es dulce para quienes no la conocen. Los que la deciden casi nunca la sufren ⚔️" },
      { t: "¿Y la religión?", r: "Ad fontes: volver a las fuentes. Publiqué el Nuevo Testamento en griego para que se lea el original, no solo traducciones." }
    ] },
    { f: "Lutero quiso que me pusiera de su lado; el papa, del suyo. Yo defendí la libertad humana y no quise ser fanático de nadie. Me criticaron todos 🙃" }
  ],
  maquiavelo: [
    { f: "Nicolás Maquiavelo. Ex secretario de la República de Florencia. Ex preso. Ex torturado. Hoy, escritor en el exilio 🦊" },
    { yo: [
      { t: "¿Qué te pasó?", r: "Volvieron los Médici al poder, me acusaron de conspirar y me aplicaron la «cuerda». Sobreviví. Ahora escribo sobre cómo funciona el poder… de verdad." },
      { t: "¿De verdad?", r: "Sí. Muchos imaginaron repúblicas perfectas que nunca existieron. Yo prefiero ir tras la «verità effettuale»: cómo son las cosas, no cómo deberían ser." }
    ] },
    { f: "Un príncipe que quiera ser bueno en todo se arruina entre tantos que no lo son. Debe aprender a no ser bueno… cuando haga falta 😶" },
    { f: "Tiene que ser zorro para ver las trampas y león para asustar a los lobos 🦊🦁 Solo león, cae en las trampas; solo zorro, se lo comen los lobos." },
    { yo: [
      { t: "¿Mejor ser amado o temido?", r: "Lo ideal, las dos cosas. Pero si hay que elegir, es más seguro ser temido. Eso sí: nunca odiado." },
      { t: "Entonces, ¿el fin justifica los medios?", r: "Yo nunca escribí eso 🙄 Dije que en política, donde no hay tribunal al que apelar, la gente mira el resultado. Por eso son tan importantes los tribunales…" }
    ] },
    { f: "Por cierto, también escribí un libro elogiando la república y la libertad. Pero nadie lo cita en los memes 😒" }
  ],
  moro: [
    { f: "Soy Tomás Moro, canciller de Inglaterra. Y autor de un libro sobre una isla que no existe 🏝️" },
    { f: "Primero te cuento algo de mi país: los señores cercan los campos para criar ovejas por la lana, que da mucho dinero 🐑" },
    { yo: [
      { t: "¿Y eso qué tiene de malo?", r: "Echan a los campesinos. Sin tierra ni trabajo, roban para comer. Y luego los ahorcamos. ¡Nuestras ovejas devoran a los hombres! 😠" },
      { t: "¿Por qué no los castigan más?", r: "La pena de muerte no sirve si la sociedad empuja a la gente a robar. Hay que cambiar las causas." }
    ] },
    { f: "Ahora sí, la isla: Utopía. Allí no hay propiedad privada, todos trabajan seis horas y estudian en su tiempo libre 📚" },
    { yo: [
      { t: "¿Y el oro?", r: "Con el oro hacen orinales y cadenas para los condenados 😂 Así nadie lo desea." },
      { t: "¿Crees que es posible?", r: "Utopía significa «ningún lugar». Imaginar lo que no existe nos ayuda a ver los defectos de lo que sí existe." }
    ] },
    { f: "Mi rey quiere que jure que él es el jefe de la Iglesia. Mi conciencia no me lo permite. Puede costarme la cabeza… literalmente 😟" }
  ],
  copernico: [
    { f: "Dzień dobry. Soy Nicolás Copérnico, canónigo, médico, economista… y astrónomo en mis ratos libres 🔭" },
    { f: "Llevo años haciendo cálculos. El modelo de Ptolomeo, con la Tierra quieta en el centro, funciona… pero necesita círculos sobre círculos sobre círculos 🌀" },
    { yo: [
      { t: "¿Y tu idea?", r: "¿Y si el Sol está en el centro y la Tierra gira a su alrededor, y además sobre sí misma? Todo se vuelve más armonioso ☀️🌍" },
      { t: "¡Pero yo veo el Sol moverse!", r: "Igual que cuando vas en un bus y parece que los árboles corren hacia atrás 🚌 El que se mueve eres tú." }
    ] },
    { f: "En medio de todo reposa el Sol. ¿Quién pondría esa lámpara en otro lugar del templo, sino donde lo ilumina todo a la vez?" },
    { yo: [
      { t: "¿Por qué no lo publicaste antes?", r: "Miedo a las burlas, perfeccionismo… Mi alumno Rético me convenció. Va a salir en 1543. Quizá lo vea en mi lecho de muerte 😔" },
      { t: "¿Te van a creer?", r: "Un tal Osiander le puso un prólogo diciendo que es solo una hipótesis para calcular. ¡Yo no escribí eso! Para mí, la Tierra se mueve de verdad." }
    ] },
    { f: "Siglos después, «revolución copernicana» significará cambiar de golpe el punto de vista. Quién lo diría: todo empezó con la palabra «revolución», giro 🌀" }
  ],
  galileo: [
    { f: "¡Galileo Galilei! Acabo de mirar el cielo con mi telescopio y no vas a creer lo que vi 🤩" },
    { yo: [
      { t: "¿Qué viste?", r: "Montañas en la Luna (¡no es perfecta!), cuatro lunas girando alrededor de Júpiter y las fases de Venus. ¡No todo gira alrededor de la Tierra! 🪐" },
      { t: "¿Un telescopio? ¿Lo inventaste?", r: "Lo inventaron en Holanda. Yo lo mejoré y fui de los primeros en apuntarlo al cielo con método 🔭" }
    ] },
    { f: "Mi gran idea: la filosofía está escrita en el gran libro del universo, que está siempre abierto ante nuestros ojos… pero escrito en lengua matemática 📐" },
    { f: "Sus letras son triángulos, círculos y otras figuras. Sin ellas, das vueltas en un laberinto oscuro." },
    { yo: [
      { t: "¿Y la Biblia?", r: "La Biblia enseña cómo se va al cielo, no cómo va el cielo. Ciencia y fe responden preguntas distintas." },
      { t: "¿Te metiste en problemas?", r: "En 1633 la Inquisición me juzgó. Tuve que abjurar de rodillas. Tenía casi 70 años 😞" }
    ] },
    { f: "Dicen que susurré «Eppur si muove», «y sin embargo, se mueve». Es leyenda… pero la Tierra, eso sí, se sigue moviendo 🌍" }
  ],
  bruno: [
    { f: "Soy Giordano Bruno. Fraile fugitivo, filósofo errante, enemigo de los límites 🔥" },
    { f: "Copérnico puso el Sol en el centro. Yo voy más lejos: el universo no tiene centro. Es infinito ♾️" },
    { yo: [
      { t: "¿Y las estrellas?", r: "Son soles, como el nuestro. Con sus propios planetas. Quizá con habitantes 👽" },
      { t: "¿Cómo sabes eso?", r: "No tengo telescopio: lo pienso. Si Dios es infinito, ¿por qué su obra sería pequeña?" }
    ] },
    { f: "He vivido en Ginebra, París, Londres, Praga… En todas partes discuto con todos. No tengo pelos en la lengua 😅" },
    { yo: [
      { t: "¿Eso te trajo problemas?", r: "Un noble veneciano me denunció a la Inquisición. Llevo ocho años preso en Roma. Me piden que me retracte." },
      { t: "¿Y lo harás?", r: "No. Les dije: quizá ustedes pronuncian la sentencia con más miedo que yo al recibirla." }
    ] },
    { f: "El 17 de febrero de 1600 me quemarán en el Campo de' Fiori. Hoy hay allí una estatua mía. Y ya se han descubierto miles de planetas alrededor de otras estrellas 🌌" }
  ],
  montaigne: [
    { f: "Bonjour. Soy Michel de Montaigne. Me retiré a la torre de mi castillo para escribir sobre… mí mismo 🏰" },
    { yo: [
      { t: "¿Eso no es egocéntrico?", r: "Ja, ja. Si me conozco a mí, conozco algo de todos: cada persona lleva en sí la forma entera de la condición humana." },
      { t: "¿Qué escribes?", r: "Ensayos: intentos. Sobre el miedo, la amistad, la muerte, los pulgares, los olores… Pienso por escrito, sin sistema 🖋️" }
    ] },
    { f: "Mi lema es «Que sais-je?», «¿qué sé yo?». Lo grabé en una medalla con una balanza en equilibrio ⚖️" },
    { f: "En mi país, católicos y protestantes se matan por tener razón. Si dudáramos un poco más de nuestras certezas, quemaríamos menos gente 🔥" },
    { yo: [
      { t: "¿Y los caníbales?", r: "Conocí en Ruan a tres indígenas tupinambá del Brasil. Les sorprendió ver a unos pasando hambre en la puerta de otros que vivían en la abundancia." },
      { t: "¿Son bárbaros?", r: "Cada uno llama barbarie a lo que no es su costumbre. Ellos comen a sus enemigos muertos; nosotros torturamos a los vivos por religión. ¿Quién es el bárbaro? 🪞" }
    ] },
    { f: "Mi consejo: viaja, conversa con gente distinta y frota tu cerebro contra el de otros. Se pule 💎" }
  ],
  montesinos: [
    { f: "Soy fray Antón de Montesinos, dominico. Estoy en Santo Domingo, en la isla La Española. Es diciembre de 1511 📣" },
    { f: "Hemos visto cómo los colonos tratan a los taínos: los obligan a trabajar en las minas hasta morir, sin comida ni descanso 😢" },
    { yo: [
      { t: "¿Y qué van a hacer?", r: "Hablar. Escribimos un sermón entre todos los frailes y lo firmamos todos. Me tocó a mí predicarlo." },
      { t: "¿Ante quién?", r: "Ante el gobernador Diego Colón, hijo del almirante, y todos los encomenderos de la isla. En la iglesia, el domingo de Adviento." }
    ] },
    { f: "Les dije: «Soy la voz que clama en el desierto de esta isla. Todos estáis en pecado mortal por la crueldad que usáis con estas inocentes gentes» ⚡" },
    { f: "Y les pregunté: «¿Estos no son hombres? ¿No tienen ánimas racionales? ¿No estáis obligados a amarlos como a vosotros mismos?»" },
    { yo: [
      { t: "¿Cómo reaccionaron?", r: "¡Furiosos! Exigieron que me retractara el domingo siguiente. Subí al púlpito… y repetí todo con más fuerza 💪" },
      { t: "¿Sirvió de algo?", r: "El caso llegó al rey y en 1512 se dictaron las Leyes de Burgos. No bastaron, pero abrieron un debate que llega hasta tu Constitución." }
    ] },
    { f: "Entre los que me escucharon había un joven encomendero furioso conmigo. Se llamaba Bartolomé de las Casas. Ya verás qué fue de él 😉" }
  ],
  vitoria: [
    { f: "Fray Francisco de Vitoria, catedrático de Salamanca. Hoy doy una lección pública incómoda 🌍" },
    { f: "La pregunta: ¿con qué derecho dominamos los españoles las tierras de América?" },
    { yo: [
      { t: "Porque las descubrieron", r: "¿Descubrir? Esas tierras ya tenían dueños. Si un indígena llegara a España, ¿sería dueño de España por «descubrirla»? 🤨" },
      { t: "Porque el papa se las dio", r: "El papa no tiene poder temporal sobre los que no son cristianos. Y el emperador no es señor del mundo entero." }
    ] },
    { f: "Los indígenas estaban en pacífica posesión de sus cosas, en lo público y en lo privado. Eran verdaderos dueños, con gobiernos legítimos." },
    { yo: [
      { t: "¿Y si no son cristianos?", r: "No ser cristiano no quita el derecho de propiedad ni el de gobierno. La fe no se impone con la espada." },
      { t: "¿Hay alguna regla para todos?", r: "Sí: el derecho de gentes. Todos los pueblos pueden viajar, comerciar y comunicarse… sin dañar a los demás. El mundo entero es como una gran comunidad 🤝" }
    ] },
    { f: "Al emperador no le gustó que discutiéramos esto en público 😬 Y te seré honesto: algunos de mis «títulos legítimos» se usaron después para justificar la conquista. Piénsalo con espíritu crítico." }
  ],
  lascasas: [
    { f: "Soy Bartolomé de las Casas. Fui encomendero. Tuve indígenas trabajando para mí. No me enorgullece 😔" },
    { yo: [
      { t: "¿Qué te hizo cambiar?", r: "Vi matanzas en Cuba. Y en 1514, preparando un sermón, leí en la Biblia que quitarle el pan al pobre es como matarlo. Renuncié a todo." },
      { t: "¿Escuchaste a Montesinos?", r: "Sí, y al principio me molestó. Tardé años en entender que tenía razón." }
    ] },
    { f: "Desde entonces he cruzado el Atlántico muchas veces para defender a los indígenas ante el rey 🚢 Conseguí las Leyes Nuevas de 1542." },
    { f: "Ahora voy a Valladolid. Debato contra Juan Ginés de Sepúlveda. Él dice, citando a Aristóteles, que hay pueblos «siervos por naturaleza» 😤" },
    { yo: [
      { t: "¿Qué le vas a responder?", r: "Que todas las naciones del mundo son hombres. Y de todos los hombres hay una sola definición: son racionales. Nadie nace para ser esclavo." },
      { t: "¿Y quién ganó?", r: "La junta de jueces nunca dio un veredicto claro 🙄 Pero el debate quedó para la historia como uno de los primeros sobre derechos humanos." }
    ] },
    { f: "Te confieso algo: al principio propuse traer esclavos africanos para aliviar a los indígenas. Fue un error terrible. Luego escribí que su esclavitud era igual de injusta. Reconocer los errores también es filosofía 🙏" }
  ],
  suarez: [
    { f: "Francisco Suárez, jesuita, de Granada. De joven era tan mal estudiante que casi me sacan 😅" },
    { yo: [
      { t: "¿Y luego?", r: "Seguí intentándolo. Terminé escribiendo una metafísica que leyeron Descartes y Leibniz. Nunca te rindas 💪" },
      { t: "¿De qué escribes?", r: "De metafísica, de leyes y de política. Hoy te hablo de política, que tiene que ver contigo." }
    ] },
    { f: "Pregunta: ¿de dónde viene el poder del rey? El rey Jacobo I de Inglaterra dice que directamente de Dios 👑" },
    { yo: [
      { t: "¿Y no es así?", r: "Dios da el poder a la comunidad, al pueblo. Y la comunidad se lo transfiere a los gobernantes, con condiciones." },
      { t: "¿Y si el rey abusa?", r: "Si se vuelve tirano contra el bien común, la comunidad puede defenderse. El poder no es propiedad del que manda." }
    ] },
    { f: "A Jacobo I no le gustó nada: mandó quemar mi libro en Londres 🔥📕" },
    { f: "Siglos después, tu Constitución dirá: «La soberanía reside exclusivamente en el pueblo, del cual emana el poder público». Me suena 😉" }
  ]
};

const AVATARES = ["🎨", "🔭", "📜", "🦊", "🦁", "🦎", "🏝️", "⚖️", "🌍", "📣", "🖋️", "🏛️", "☀️", "🪐", "📐", "🖨️"];
