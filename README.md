# ARJÉ · Filósofos presocráticos

App gamificada para que estudiantes de bachillerato aprendan los filósofos presocráticos: 14 estaciones con fichas, fragmentos Diels-Kranz y retos, 7 juegos, diario de reflexiones e insignias. Se instala en Android desde Chrome y funciona sin internet.

- El estudiante envía su progreso al profe con el botón «Enviar mi progreso a mi profe» (archivo .txt por WhatsApp o Gmail).
- El profe lo carga en el «Panel del profe», protegido con un número secreto, y puede exportar a Excel.
- `apps-script/Code.gs`: envío automático opcional a Google Sheets.

## PAIDEÍA · Sócrates, Platón y Aristóteles (carpeta `clasicos/`)

App hermana de ARJÉ, en `https://jorgevillanueva-sketch.github.io/PRESOCRATICOS/clasicos/`: 14 estaciones (Atenas, 4 de Sócrates, 4 de Platón, 5 de Aristóteles) con chat, historias, frases en griego antiguo (texto cotejado con Perseus, cita Stephanus/Bekker, transliteración y traducción), videos verificados y reto; 11 juegos (Duelo con Sócrates, Escapa de la caverna, La línea dividida, El auriga, Las cuatro causas, Fábrica de silogismos, El justo medio, ¿Quién lo dijo? en griego, Cronos, Ágora relámpago, Examen del Oráculo) y panel del profe.

- Usa el mismo registro (Apps Script) y la misma clave que ARJÉ. Requiere `apps-script/Code.gs` **versión 3**, que guarda PAIDEÍA en las pestañas «PAIDEÍA – Eventos» y «PAIDEÍA – Resumen». Mientras el registro no esté en v3, el progreso se guarda en el teléfono y se envía después.
- Para actualizar la app: subir `VERSION` en `clasicos/config.js` y `clasicos/sw.js`.
