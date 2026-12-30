/* Escena animada de la app. Es un diálogo imaginado: las ideas salen de las fuentes citadas en «f», no son citas textuales.
   Cada frase tiene su audio en escena/NN.mp3 (herramientas/voces.py). */
const ESCENA = {
  fid: "libertad",
  sitio: "londres",
  t: "¿A quién le hace daño?",
  lugar: "Salón de los Mill en Londres, hacia 1856",
  f: "John Stuart Mill, Sobre la libertad (1859), caps. 1 y 2. Mill reconoció la parte de Harriet Taylor en esa obra.",
  p: "Busca una norma de tu colegio. ¿Evita un daño o solo una molestia?",
  d: [
    ["nati", "Buenas tardes. Vengo con tres casos y necesito un juez."],
    ["harriet", "Un juez no, dos. Todo lo que escribe John lo discutimos juntos."],
    ["nati", "Primer caso. Mateo se pintó el pelo de verde, y quieren obligarlo a quitárselo."],
    ["mill", "¿A quién le hace daño el pelo verde?"],
    ["nati", "A nadie. Hay gente a la que le parece feo."],
    ["mill", "Que algo disguste no es un daño. En lo que solo le toca a él, él decide."],
    ["nati", "Segundo caso. Alguien publicó sin permiso la foto de una compañera para burlarse."],
    ["harriet", "Eso ya no le toca solo a él. Hay una persona herida."],
    ["mill", "Ahí la sociedad sí puede intervenir: para evitar un daño a otros."],
    ["nati", "Tercer caso. En clase, uno dijo algo que casi todos creemos falso. ¿Lo callamos?"],
    ["harriet", "No. Si tiene razón, perdemos una verdad. Si se equivoca, perdemos la ocasión de pensar por qué."],
    ["nati", "¿Y por qué les importa tanto a ustedes?"],
    ["harriet", "Porque a las mujeres nos callan por costumbre, y a la costumbre casi nadie le pide razones."]
  ]
};
