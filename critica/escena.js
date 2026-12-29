/* Escena animada de la app. Es un diálogo imaginado: las ideas salen de las fuentes citadas en «f», no son citas textuales.
   Cada frase tiene su audio en escena/NN.mp3 (herramientas/voces.py). */
const ESCENA = {
  fid: "industria",
  sitio: "pasaje",
  t: "La canción que eligió por ti",
  lugar: "Un pasaje de París, 1936",
  f: "Benjamin, La obra de arte en la época de su reproductibilidad técnica; carta de Adorno a Benjamin, 18 de marzo de 1936; Horkheimer y Adorno, Dialéctica de la Ilustración.",
  p: "¿Tu última canción favorita la buscaste tú o te la pusieron?",
  d: [
    ["mateo", "Buenas. ¿Quieren oír algo? Mi aplicación me recomienda canciones."],
    ["benjamin", "¿Una orquesta que cabe en la mano? Quiero verla de cerca."],
    ["adorno", "Yo quiero saber quién elige. ¿Tú o el aparato?"],
    ["mateo", "Yo. Bueno, me pone lo que se parece a lo que ya oí."],
    ["adorno", "Ahí está el truco. Te venden lo mismo, con un sombrero distinto."],
    ["benjamin", "Teddy, no todo es tan oscuro. Antes, para oír un concierto había que ser rico."],
    ["mateo", "Es verdad. En mi barrio, una amiga graba canciones con el celular y la oye medio mundo."],
    ["benjamin", "¿Lo ves? Cuando la técnica copia el arte, también puede pasar a manos de todos."],
    ["adorno", "Puede. Pero mira quién gana el dinero, y cuántas canciones suenan iguales."],
    ["mateo", "¿Y no me puede gustar una canción pegajosa?"],
    ["adorno", "Puedes. Solo pregúntate si te gusta, o si ya la reconoces de tanto oírla."],
    ["benjamin", "Y yo te pregunto qué podrías crear tú con ese aparato."],
    ["mateo", "Hoy voy a buscar una canción que nadie me recomendó. Y después les cuento."]
  ]
};
