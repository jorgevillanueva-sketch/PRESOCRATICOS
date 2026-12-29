/* Escena animada de la app. Es un diálogo imaginado: las ideas salen de las fuentes citadas en «f», no son citas textuales.
   Cada frase tiene su audio en escena/NN.mp3 (herramientas/voces.py). */
const ESCENA = {
  fid: "metodo",
  sitio: "agora",
  t: "¿Qué es ser valiente?",
  lugar: "Ágora de Atenas, hacia el 405 a. C.",
  f: "Platón, Laques 190e-199e (la valentía) y Teeteto 149a-151d (el oficio de la partera).",
  p: "¿Aprendió algo Nati, si al final sabe menos de lo que creía?",
  d: [
    ["nati", "Buenas. Me dijeron que aquí un señor hace preguntas y la gente se enoja."],
    ["platon", "Es él. Se llama Sócrates, y yo escucho para no olvidar nada."],
    ["socrates", "Bienvenida. Tú pareces saber mucho. Dime, ¿qué es ser valiente?"],
    ["nati", "Eso es fácil. Valiente es quien nunca retrocede."],
    ["socrates", "¿Y el soldado que retrocede para salvar a sus compañeros? ¿Es un cobarde?"],
    ["nati", "No, ese también es valiente. Entonces valiente es quien no siente miedo."],
    ["socrates", "¿Y el niño que no ve el peligro y se mete al mar? ¿También es valiente?"],
    ["nati", "No, el niño no sabe lo que hace. ¡Ay! Ya no sé qué es la valentía."],
    ["platon", "Todos llegan a ese punto. Algunos se van furiosos."],
    ["nati", "¿Y tú qué respondes, Sócrates? Dame la definición."],
    ["socrates", "No la tengo. Mi madre era partera: ayudaba a nacer. Yo hago lo mismo con las ideas."],
    ["nati", "O sea que no me quitaste una respuesta. Me quitaste una respuesta mala."],
    ["socrates", "Y ahora puedes buscar una mejor. ¿Empezamos otra vez?"]
  ]
};
