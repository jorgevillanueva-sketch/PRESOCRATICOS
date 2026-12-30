/* Escena animada de la app. Es un diálogo imaginado: las ideas salen de las fuentes citadas en «f», no son citas textuales.
   Cada frase tiene su audio en escena/NN.mp3 (herramientas/voces.py). */
const ESCENA = {
  fid: "imperativo",
  sitio: "comedor",
  t: "La prueba de Kant",
  lugar: "Comedor de Kant en Königsberg, hacia 1790",
  f: "Kant, Fundamentación de la metafísica de las costumbres (1785), segunda sección. Lampe fue su criado durante unos cuarenta años.",
  p: "Piensa en algo que hiciste hoy. ¿Querrías que todos lo hicieran?",
  d: [
    ["kant", "Siéntate, Mateo. En mi mesa se come despacio y se piensa en voz alta."],
    ["mateo", "Gracias. Tengo un problema. Un amigo me pidió copiar mi trabajo y decir que lo hizo solo."],
    ["lampe", "El profesor tiene una prueba para eso, joven. La he oído mil veces."],
    ["kant", "Convierte tu acción en una regla para todos. Dila completa."],
    ["mateo", "«Cuando a uno le convenga, puede mentir sobre quién hizo el trabajo»."],
    ["kant", "Ahora imagina un mundo donde todos cumplen esa regla."],
    ["mateo", "Nadie creería en ningún trabajo. Ni siquiera serviría mentir."],
    ["kant", "Exacto. Tu regla se destruye sola. Solo funciona si los demás no la siguen."],
    ["mateo", "O sea que mentir es pedir un permiso especial para mí."],
    ["kant", "Y hay otra forma de verlo. Usarías a tu profesor como una cosa, sin decírselo."],
    ["mateo", "¿Y Lampe? Él trabaja para usted. ¿No lo usa?"],
    ["kant", "Me ayuda, y así lo acordamos. Pero nunca es solo un medio. Tiene dignidad, no precio."],
    ["lampe", "Y tiene la sopa lista. Coman antes de que se enfríe."]
  ]
};
