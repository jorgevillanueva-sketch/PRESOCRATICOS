/* Escena animada de la app. Es un diálogo imaginado: las ideas salen de las fuentes citadas en «f», no son citas textuales.
   Cada frase tiene su audio en escena/NN.mp3 (herramientas/voces.py). */
const ESCENA = {
  fid: "elisabeth",
  sitio: "estufa",
  t: "La princesa que preguntó",
  lugar: "La Haya, 1643",
  f: "Descartes, Meditaciones I y II; carta de Elisabeth de Bohemia a Descartes, 6 (16) de mayo de 1643.",
  p: "¿Cómo le responderías tú a Elisabeth?",
  d: [
    ["nati", "Señor Descartes, ¿es verdad que usted duda de todo?"],
    ["descartes", "Dudé una vez, y a fondo. ¿Cómo sabes que ahora mismo no estás soñando?"],
    ["nati", "Porque lo veo todo muy claro."],
    ["descartes", "También en los sueños ves claro. Hasta podría engañarte un genio muy astuto."],
    ["nati", "Entonces, ¿no queda nada seguro?"],
    ["descartes", "Queda algo. Si me engaña, es que pienso. Y si pienso, existo."],
    ["elisabeth", "Hasta ahí lo sigo. Pero tengo una pregunta que no me deja dormir."],
    ["descartes", "Princesa Elisabeth, sus preguntas son las mejores que recibo."],
    ["elisabeth", "Usted dice que la mente no ocupa lugar. ¿Cómo puede, entonces, mover mi brazo?"],
    ["nati", "¡Claro! Para empujar algo hay que tocarlo."],
    ["descartes", "Diré que hay una unión de las dos, y que la conocemos al vivirla más que al pensarla."],
    ["elisabeth", "Con respeto, eso nombra el problema. No lo resuelve."],
    ["nati", "Yo creía que filosofar era tener la respuesta. A veces es hacer la pregunta que falta."]
  ]
};
