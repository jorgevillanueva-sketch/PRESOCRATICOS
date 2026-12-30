/* Escena animada de la app. Es un diálogo imaginado: las ideas salen de las fuentes citadas en «f», no son citas textuales.
   Cada frase tiene su audio en escena/NN.mp3 (herramientas/voces.py). */
const ESCENA = {
  fid: "molyneux",
  sitio: "oates",
  t: "El cubo y la esfera",
  lugar: "Casa de campo de Oates, Inglaterra, 1698",
  f: "Locke, Ensayo sobre el entendimiento humano II, 1 y II, 9, 8; Held y otros, Nature Neuroscience 14 (2011).",
  p: "¿Qué otras cosas crees «ver», pero en realidad aprendiste?",
  d: [
    ["locke", "Adelante. Mi amigo Molyneux cruzó el mar desde Dublín para conversar."],
    ["molyneux", "Y traje un problema. Señorita, tome este cubo y esta esfera. Cierre los ojos."],
    ["nati", "El cubo tiene puntas. La esfera es lisa. Es facilísimo."],
    ["molyneux", "Imagine a un ciego de nacimiento que los distingue así, tocando. Un día recupera la vista."],
    ["nati", "¡Qué alegría!"],
    ["molyneux", "Los ve sobre la mesa y no puede tocarlos. ¿Sabrá cuál es el cubo?"],
    ["nati", "Yo digo que sí. ¡Tiene puntas!"],
    ["locke", "Yo digo que no. Las puntas que conoce son de la mano. Las del ojo todavía no las conoce."],
    ["nati", "¿O sea que ver también se aprende?"],
    ["locke", "Eso pienso. Al nacer, la mente es como un papel en blanco. La experiencia escribe en él."],
    ["nati", "En mi época lo probaron con jóvenes operados en la India. Recién operados, casi no acertaban."],
    ["molyneux", "¿Y después?"],
    ["nati", "En pocos días mejoraron muchísimo. Señor Locke, en esto la experiencia le dio la razón."]
  ]
};
