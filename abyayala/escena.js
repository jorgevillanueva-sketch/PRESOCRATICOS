/* Escena animada de la app. Es un diálogo imaginado: las ideas salen de las fuentes citadas en «f», no son citas textuales.
   Cada frase tiene su audio en escena/NN.mp3 (herramientas/voces.py). */
const ESCENA = {
  fid: "falsborda",
  sitio: "cienaga",
  t: "Pensar con el corazón",
  lugar: "Una ciénaga del Caribe colombiano, años setenta",
  f: "Orlando Fals Borda, Historia doble de la Costa (1979-1986). Contó que aprendió la palabra «sentipensante» de pescadores de la región. Don Chano es un personaje inventado.",
  p: "¿Qué sabe tu familia o tu barrio que no está en ningún libro?",
  d: [
    ["nati", "¡Buenas! ¿Usted es el profesor que vino a dar clases?"],
    ["falsborda", "Soy Orlando, y vine a aprender. El que está dando clase es don Chano."],
    ["chano", "Yo no fui a la universidad, niña. Yo sé de pesca y de agua."],
    ["falsborda", "Cuéntele lo de la hicotea, don Chano."],
    ["chano", "Cuando viene el verano, la hicotea se entierra en el barro y aguanta. Cuando llueve, vuelve a salir."],
    ["falsborda", "Así ha aguantado la gente de estos pueblos. Eso no lo encontré en ningún libro de Europa."],
    ["nati", "¿Y eso es ciencia, o es un cuento bonito?"],
    ["falsborda", "Se investiga con rigor: se pregunta, se compara y se revisa. Pero la gente no es un objeto. Investiga conmigo."],
    ["chano", "Y cuando termina, nos trae lo que escribió. Si está mal, se lo decimos."],
    ["nati", "En el colegio me dicen que para pensar bien hay que dejar afuera los sentimientos."],
    ["chano", "Aquí actuamos con el corazón, pero también usamos la cabeza."],
    ["falsborda", "A eso le dicen ser sentipensante. La palabra es de ellos, no mía."],
    ["nati", "Voy a empezar por mi abuela. Ella sabe cosas de este pueblo que nadie ha escrito."]
  ]
};
