/* Escena animada de la app. Es un diálogo imaginado: las ideas salen de las fuentes citadas en «f», no son citas textuales.
   Cada frase tiene su audio en escena/NN.mp3 (herramientas/voces.py). */
const ESCENA = {
  fid: "turing",
  sitio: "cambridge",
  t: "¿Entiende la máquina?",
  lugar: "Aula de Cambridge, 1939",
  f: "Wittgenstein, Investigaciones filosóficas §§ 43 y 66; Turing, «Computing Machinery and Intelligence» (1950). Turing asistió a las clases de Wittgenstein en 1939.",
  p: "Cuando un chat con IA te responde, ¿qué te haría decir que entiende?",
  d: [
    ["wittgenstein", "No traigan definiciones. Miren. ¿Qué tienen en común todos los juegos?"],
    ["turing", "En todos se gana o se pierde."],
    ["nati", "¿Y un niño que lanza una pelota contra la pared? Eso es un juego, y nadie gana."],
    ["wittgenstein", "¡Bien! No hay una sola cosa común. Se parecen como se parecen los de una familia."],
    ["nati", "¿Y cómo sabemos, entonces, qué significa «juego»?"],
    ["wittgenstein", "Por el uso. Muchas veces, el significado de una palabra es cómo la usamos."],
    ["turing", "Eso me interesa. Si una máquina usara bien las palabras, ¿diríamos que entiende?"],
    ["nati", "En mi celular hay una que conversa. A veces parece una persona."],
    ["turing", "Entonces háblale sin verla. Si no logras distinguirla de una persona, ¿por qué negar que piensa?"],
    ["wittgenstein", "Despacio, Turing. Usar una palabra es parte de una vida: prometer, doler, pedir pan."],
    ["nati", "La mía dice «te entiendo», pero nunca ha tenido hambre."],
    ["turing", "¿Y cómo sabes tú que yo la tengo?"],
    ["nati", "Buena jugada. Por ahora lo sé porque lleva media clase mirando mi empanada."]
  ]
};
