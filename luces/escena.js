/* Escena animada de la app. Es un diálogo imaginado: las ideas salen de las fuentes citadas en «f», no son citas textuales.
   Cada frase tiene su audio en escena/NN.mp3 (herramientas/voces.py). */
const ESCENA = {
  fid: "desigualdad",
  sitio: "vincennes",
  t: "¿Progresar nos hace mejores?",
  lugar: "Castillo de Vincennes, cerca de París, 1749",
  f: "Rousseau, Discurso sobre las ciencias y las artes (1750) y Confesiones VIII. Diderot estaba preso allí por una de sus obras.",
  p: "¿El celular nos hizo mejores, peores o solo distintos? Da una razón.",
  d: [
    ["diderot", "¡Jean-Jacques! Viniste a pie desde París, con este calor."],
    ["rousseau", "Vine a verte, y en el camino leí algo que me dejó temblando."],
    ["nati", "¿Qué decía?"],
    ["rousseau", "Una academia pregunta si las ciencias y las artes han mejorado las costumbres."],
    ["diderot", "Yo estoy preso por escribir, y aun así haré una enciclopedia. El saber debe llegar a todos."],
    ["rousseau", "Pues yo voy a responder que no. Sabemos más, y no somos mejores."],
    ["nati", "En mi época llevamos todo el saber en el bolsillo."],
    ["diderot", "¡Mi enciclopedia en un bolsillo! Entonces son un pueblo de sabios."],
    ["nati", "A veces. También lo usamos para compararnos y para burlarnos de otros."],
    ["rousseau", "¿Lo oyes? Vivir pendientes de lo que opinan los demás. Eso es lo que temo."],
    ["diderot", "La culpa no es del libro, Jean-Jacques. Es de quien no enseña a leerlo."],
    ["nati", "Quizá los dos tienen parte de razón. Saber no basta, pero sin saber tampoco se puede."],
    ["rousseau", "Escribiré mi respuesta esta noche. Y tú, escribe la tuya."]
  ]
};
