/* Escena animada de la app. Es un diálogo imaginado: las ideas salen de las fuentes citadas en «f», no son citas textuales.
   Cada frase tiene su audio en escena/NN.mp3 (herramientas/voces.py). */
const ESCENA = {
  fid: "placer",
  sitio: "jardin",
  t: "Dos maneras de estar en calma",
  lugar: "El Jardín de Epicuro, Atenas, hacia el 300 a. C.",
  f: "Epicuro, Carta a Meneceo 127-132; Diógenes Laercio, Vidas VII (Zenón) y X (Epicuro).",
  p: "Para el examen de mañana, ¿te sirve más el consejo de Epicuro o el de Zenón?",
  d: [
    ["nati", "Hola. Mañana tengo examen y no logro calmarme. ¿Aquí enseñan a estar tranquila?"],
    ["epicuro", "Bienvenida al Jardín. Aquí entran todos, también las mujeres y los esclavos."],
    ["zenon", "Yo enseño allá, en el Pórtico Pintado. Pero ese problema también es mío."],
    ["nati", "Me dijeron que tú, Epicuro, solo buscas el placer. ¿Hacemos una fiesta?"],
    ["epicuro", "Eso dicen quienes no me leyeron. El mayor placer es que no duela el cuerpo ni se agite el alma."],
    ["nati", "¿Y qué hace falta para eso?"],
    ["epicuro", "Poco. Pan, agua, buenos amigos y pensar bien. Lo demás se desea sin fin."],
    ["zenon", "Yo perdí mi carga en un naufragio, y así llegué a la filosofía. El único bien es la virtud."],
    ["nati", "¿O sea que la nota no importa?"],
    ["zenon", "Preferirla está bien. Pero ni la nota ni la fama te hacen mejor persona. Estudiar con honradez, sí."],
    ["epicuro", "Yo te diría: estudia un rato, cena con tus amigos y duerme."],
    ["nati", "No piensan igual, pero los dos buscan lo mismo: que no me gobierne el miedo."],
    ["zenon", "Eso lo firmaríamos los dos. Aunque mañana seguiremos discutiendo."]
  ]
};
