/* Escena animada de la app. Es un diálogo imaginado: las ideas salen de las fuentes citadas en «f», no son citas textuales.
   Cada frase tiene su audio en escena/NN.mp3 (herramientas/voces.py). */
const ESCENA = {
  fid: "tales",
  sitio: "mileto",
  t: "El que miraba el cielo",
  lugar: "Puerto de Mileto, siglo VI a. C.",
  f: "Platón, Teeteto 174a; Aristóteles, Metafísica I, 3; Simplicio sobre Anaximandro (DK 12 A 9).",
  p: "¿Por qué fue tan importante que Anaximandro pudiera contradecir a Tales?",
  d: [
    ["nati", "¡Hola! Busco a un señor que se cayó a un pozo por mirar las estrellas."],
    ["tales", "Ese soy yo. Eso cuentan, y la muchacha que me vio todavía se ríe."],
    ["anaximandro", "Que se ría. Tales hizo una pregunta que cambió la manera de pensar."],
    ["nati", "¿Cuál pregunta?"],
    ["tales", "De qué está hecho todo. No pregunté quién lo hizo, sino qué es."],
    ["nati", "¿Y qué te respondiste?"],
    ["tales", "El agua. El alimento es húmedo y las semillas son húmedas. Sin agua, nada vive."],
    ["anaximandro", "No estoy de acuerdo. Si todo fuera agua, ¿de dónde saldría el fuego, que es su contrario?"],
    ["nati", "¿Aquí se puede contradecir al maestro?"],
    ["tales", "¡Se debe! Da tus razones, Anaximandro, que te escucho."],
    ["anaximandro", "Digo que el principio no es ninguna de las cosas que vemos. Es lo ilimitado, el ápeiron."],
    ["nati", "Entonces lo nuevo no es solo la respuesta. Lo nuevo es que se puede discutir."],
    ["tales", "Así es. Ahora dinos tú: ¿de qué crees que está hecho todo?"]
  ]
};
