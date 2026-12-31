# ARJÉ · Filósofos presocráticos

App gamificada para que estudiantes de bachillerato aprendan los filósofos presocráticos: 14 estaciones con fichas, fragmentos Diels-Kranz y retos, 7 juegos, diario de reflexiones e insignias. Se instala en Android (Chrome), iPhone (Safari) y computador (Chrome o Edge), y funciona sin internet.

- El estudiante envía su progreso al profe con el botón «Enviar mi progreso a mi profe» (archivo .txt por WhatsApp o Gmail).
- El profe lo carga en el «Panel del profe», protegido con un número secreto, y puede exportar a Excel.
- `apps-script/Code.gs`: envío automático opcional a Google Sheets.

## PAIDEÍA · Sócrates, Platón y Aristóteles (carpeta `clasicos/`)

App hermana de ARJÉ, en `https://jorgevillanueva-sketch.github.io/PRESOCRATICOS/clasicos/`: 14 estaciones (Atenas, 4 de Sócrates, 4 de Platón, 5 de Aristóteles) con chat, historias, frases en griego antiguo (texto cotejado con Perseus, cita Stephanus/Bekker, transliteración y traducción), videos verificados y reto; 11 juegos (Duelo con Sócrates, Escapa de la caverna, La línea dividida, El auriga, Las cuatro causas, Fábrica de silogismos, El justo medio, ¿Quién lo dijo? en griego, Cronos, Ágora relámpago, Examen del Oráculo) y panel del profe.

- Usa el mismo registro (Apps Script) y la misma clave que ARJÉ. Requiere `apps-script/Code.gs` **versión 3**, que guarda PAIDEÍA en las pestañas «PAIDEÍA – Eventos» y «PAIDEÍA – Resumen». Mientras el registro no esté en v3, el progreso se guarda en el teléfono y se envía después.
- Para actualizar la app: subir `VERSION` en `clasicos/config.js` y `clasicos/sw.js`.

## Las 17 apps y lo que comparten

10.º: ARJÉ (raíz), PAIDEÍA (`clasicos/`), ATARAXÍA, CONFESSIO, SUMMA, RINASCITA, COGITO, TABULA RASA, LUCES. 11.º: SAPERE AUDE, GEIST, SOSPECHA, UTILIDAD, EXISTENCIA, LENGUAJE, CRÍTICA, ABYA YALA.

- `motor/`: motor de 15 apps. ARJÉ y PAIDEÍA tienen el suyo (`app.js`).
- `comun/`: lo que usan las 17: repaso espaciado, lecturas con preguntas tipo Saber 11 (práctica sin puntaje oficial), plan del estudiante, copia de seguridad, equipo, retratos y pausa a los 25 minutos. `comun/cine/` es la escena en 3D (three.js, solo se carga al abrirla).
- En cada app: `retos.js` (preguntas y lecturas), `escena.js` (diálogo imaginado y sus fuentes) y `escena/` (voces y cartel).
- No hay tablas públicas de posiciones, rachas que se pierdan ni premios al azar.
- `motor/`, `comun/` y `sw.js` se copian o generan en cada carpeta. No se editan allí: se cambia el original y se corre `python3 herramientas/construir.py todas`.

### Herramientas

- `node herramientas/robot.js todas 390 completo`: juega las apps y avisa de fallas. No envía nada a la hoja de notas.
- `node herramientas/profe.js`: entra como docente en las 17 con datos inventados y revisa el panel.
- `node herramientas/choques.mjs`: mide si los personajes atraviesan algo. Debe dar 0.
- `node herramientas/fotos.js carteles x -1`: rehace los carteles.
- `python3 herramientas/voces.py CARPETA_DEL_MODELO app…`: graba solo las frases que cambiaron (Kokoro-82M, licencia Apache 2.0).

Nunca subir datos reales de estudiantes: el repositorio es público (Ley 1581 de 2012).

## Notas: de la app a la hoja y a Angela

1. Cada acción del estudiante sale sola hacia la hoja de registros (retos, reflexiones y examen a los 3 segundos; el resto a los 45). Sin internet espera en el celular. Los repetidos se descartan por su `id`.
2. `apps-script/Aula.gs` (versión 9) recalcula las notas cada 10 minutos, solo en las apps con registros nuevos. Se enciende ejecutando una vez `activarNotas`. La fórmula sigue en `Code.gs` y no cambió.
3. Las pestañas «Para Angela – 10.º» y «Para Angela – 11.º» juntan, cada una para su grado, las tres notas de Filosofía por estudiante y periodo. «Para Angela – Formación Vital» lleva aparte inglés, latín y griego. El periodo y la casilla de cada app se cambian en «Angela – Casillas».
4. En el modo clase del aula, pestaña 📤 Angela, el docente trae las notas, revisa los nombres, llena la planilla .xlsx y la sube él mismo.

Pruebas, sin tocar la hoja real: `NOTAS=1 node herramientas/robot.js todas 390 corto` (la nota de la hoja debe coincidir con lo jugado), `node herramientas/angela.js 390` (de la hoja a la planilla). Ambas usan `herramientas/registro-falso.js`, que ejecuta el código de `apps-script/` en memoria.

## Carteles de entrada

Cada app tiene su cartel en `carteles/` (se ven en `decimo/`, `undecimo/` y el aula). Los dibujos y las preguntas se cambian en `herramientas/carteles.js` y se rehacen con `node herramientas/carteles.js [app]`.
