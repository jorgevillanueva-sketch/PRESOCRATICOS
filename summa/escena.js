/* Escena animada de la app. Es un diálogo imaginado: las ideas salen de las fuentes citadas en «f», no son citas textuales.
   Cada frase tiene su audio en escena/NN.mp3 (herramientas/voces.py). */
const ESCENA = {
  fid: "necesidad",
  sitio: "colonia",
  t: "El pan y el ladrón",
  lugar: "Escuela de los dominicos en Colonia, hacia 1250",
  f: "Tomás de Aquino, Suma de teología II-II, q. 66, a. 7. El apodo de «buey mudo» lo cuenta Guillermo de Tocco.",
  p: "¿Estás de acuerdo con Tomás? Busca primero la mejor razón en contra.",
  d: [
    ["alberto", "Silencio, por favor. Hoy responde fray Tomás, a quien algunos llaman «el buey mudo»."],
    ["nati", "¿Por qué le dicen así?"],
    ["alberto", "Porque es grande y callado. Pero yo digo que su mugido se oirá en todo el mundo."],
    ["nati", "Tengo un caso, fray Tomás. Una mujer sin dinero toma un pan para sus hijos. ¿Es un robo?"],
    ["tomas", "Buena pregunta. Empecemos por la razón contraria. Parece que sí: tomó lo ajeno a escondidas."],
    ["nati", "¿Empiezas por lo que dicen los que no piensan como tú?"],
    ["tomas", "Siempre. Si no entiendo la mejor objeción, no entiendo mi propia respuesta."],
    ["alberto", "Continúa. ¿Y en contra de eso?"],
    ["tomas", "Los bienes de la tierra existen para remediar la necesidad de todos. Repartirlos es un acuerdo humano."],
    ["nati", "¿Y si la necesidad es grave y no hay otra salida?"],
    ["tomas", "Entonces puede tomar lo que necesita para vivir. En ese caso, no es propiamente un robo."],
    ["nati", "¿Eso vale para mí si quiero unos zapatos nuevos?"],
    ["tomas", "No. Hablo de necesidad urgente y evidente. Distinguir es la mitad de pensar."]
  ]
};
