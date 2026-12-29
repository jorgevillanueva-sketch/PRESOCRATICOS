/* Escena animada de la app. Es un diálogo imaginado: las ideas salen de las fuentes citadas en «f», no son citas textuales.
   Cada frase tiene su audio en escena/NN.mp3 (herramientas/voces.py). */
const ESCENA = {
  fid: "sartre",
  sitio: "cafe",
  t: "No elegir también es elegir",
  lugar: "Café de Flore, París, 1945",
  f: "Sartre, El existencialismo es un humanismo (1946); Beauvoir, Para una moral de la ambigüedad (1947).",
  p: "¿Qué decisión estás dejando que otros tomen por ti?",
  d: [
    ["mateo", "Perdón, ¿puedo sentarme? Me gradúo este año y no sé qué hacer con mi vida."],
    ["sartre", "Siéntate. Hace poco otro muchacho vino a preguntarme algo parecido."],
    ["mateo", "¿Y qué le dijo?"],
    ["sartre", "Que era libre. Que eligiera, es decir, que inventara."],
    ["mateo", "Qué ayuda. Mejor que decidan mis papás, y así no me equivoco."],
    ["sartre", "Dejar que decidan por ti también es una elección tuya."],
    ["beauvoir", "No lo asustes. Mateo, ¿qué te gusta hacer?"],
    ["mateo", "Arreglar motores. Pero en la casa dicen que nací para ser abogado."],
    ["sartre", "Nadie nace para algo, como una tijera. Primero existes, y con tus actos te vas haciendo."],
    ["beauvoir", "Y no eliges en el vacío. Cuentan el dinero, el lugar y si eres hombre o mujer."],
    ["mateo", "¿Entonces no soy tan libre?"],
    ["beauvoir", "Eres libre dentro de una situación. Y querer tu libertad es querer también la de los demás."],
    ["mateo", "Hoy hablo con mis papás. No para pedir permiso, sino para contarles lo que pienso."]
  ]
};
