/* =====================================================================
   AULA DE FILOSOFÍA · QUÉ ESTÁ ABIERTO (dosificación del profe)
   Aquí decide el docente qué pueden abrir los estudiantes y desde cuándo.
   Todo lo que NO aparezca aquí queda CERRADO (con candado 🔒).

   Cómo se escribe cada línea:
     "10"            → todo Filosofía 10.º
     "10-P2"         → el periodo 2 de 10.º
     "10-P2-summa"   → solo la app SUMMA del periodo 2 de 10.º
     "idiomas-saray" → solo Saray en Formación Vital (los cursos sin periodos no llevan -P)
   Valores:
     "siempre"       → abierto desde ya
     "2027-04-12"    → se abre solo ese día (año-mes-día)
     "cerrado"       → cerrado, aunque algo más general esté abierto
   Manda la línea más precisa: "10-P2-summa" gana sobre "10-P2", y esta sobre "10".
   En "grupos" van excepciones para un solo grupo (por ejemplo, uno que va adelantado);
   el grupo es el que el estudiante escribió en sus apps (10A, 10B, 11A…).
   NUNCA pongas aquí nombres ni datos de estudiantes.
   ===================================================================== */
window.APERTURAS = {
  actualizado: "2026-12-18",

  abrir: {
    "10-P1": "siempre",
    "11-P1": "siempre",
    "idiomas": "siempre"
  },

  grupos: {
    // "10B": { "10-P2": "siempre" }
  },

  /* Requisito previo (opcional): una app solo se abre cuando el estudiante supera
     cierto número de estaciones de otra. Ejemplo:
     "10-P1-paideia": { app: "arje", estaciones: 7 }   → PAIDEÍA se abre tras 7 estaciones de ARJÉ */
  requisitos: {
  },

  mensaje: "Tu profe la abrirá cuando llegue su momento. ¡Sigue con lo que ya está abierto!"
};
