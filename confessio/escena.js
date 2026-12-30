/* Escena animada de la app. Es un diálogo imaginado: las ideas salen de las fuentes citadas en «f», no son citas textuales.
   Cada frase tiene su audio en escena/NN.mp3 (herramientas/voces.py). */
const ESCENA = {
  fid: "tiempo",
  sitio: "hipona",
  t: "¿Dónde está el ayer?",
  lugar: "Biblioteca de Agustín en Hipona, hacia el año 397",
  f: "Agustín, Confesiones XI, 14-28.",
  p: "Cuando esperas un mensaje, ¿el tiempo está en el reloj o en ti?",
  d: [
    ["nati", "Buenas noches. Perdón por la hora. ¿Interrumpo?"],
    ["agustin", "Pasa. Justamente escribo sobre la hora, y no logro terminar la página."],
    ["posidio", "Lleva toda la noche con la misma pregunta: ¿qué es el tiempo?"],
    ["nati", "Pero eso lo sabe todo el mundo."],
    ["agustin", "Yo también creía saberlo. Si nadie me lo pregunta, lo sé. Si quiero explicarlo, no lo sé."],
    ["nati", "A ver. El tiempo es el pasado, el presente y el futuro."],
    ["agustin", "El pasado ya no es. El futuro todavía no es. ¿Dónde están, entonces?"],
    ["nati", "Queda el presente. Pero apenas digo «ahora», ya pasó."],
    ["posidio", "Por eso no terminamos la página."],
    ["agustin", "Piensa en una canción que sabes de memoria. Una parte la recuerdas, otra la escuchas y otra la esperas."],
    ["nati", "Todo eso pasa dentro de mí."],
    ["agustin", "Eso creo yo. La memoria guarda el pasado, la atención mira el presente y la espera adelanta el futuro."],
    ["nati", "Con razón una hora de clase es larguísima, y una hora con mis amigas se va volando."]
  ]
};
