/* =====================================================================
   AULA DE FILOSOFÍA — CONTENIDO
   Este es el ÚNICO archivo que se edita para agregar cosas al aula.
   Tipos de recurso: "app", "lectura", "audio", "video", "enlace".
   Para agregar una lectura, copia una línea de ejemplo y cambia los datos.
   Qué está abierto y desde cuándo se decide en aperturas.js.
   NUNCA pongas aquí nombres, notas ni datos de estudiantes.
   ===================================================================== */
const P = "https://jorgevillanueva-sketch.github.io/PRESOCRATICOS/";
const I = "https://jorgevillanueva-sketch.github.io/ceiba/";

window.AULA = {
  version: "2027.5",
  // Dirección del registro del profe (Apps Script). Es la misma que usan las apps de la serie.
  registro: "https://script.google.com/macros/s/AKfycbztmd3rnNhapeJqKe3Pj_JeeRHqg7rQR3MrSxHpG4IwFG8lpSwZEViNtR2CsylwcTUz4Q/exec",
  // Enlaces de Classroom (se llenan cuando crees las clases). Vacío = no se muestra.
  classroom: { "10": "", "11": "", "idiomas": "", "etica": "", "religion": "" },

  cursos: [
    {
      id: "10", nombre: "Filosofía 10.º", emoji: "🏛️",
      periodos: [
        { n: 1, tema: "El asombro y el origen del pensamiento", recursos: [
          { tipo: "app", nombre: "ARJÉ", desc: "Los presocráticos: el origen de todo", url: P, icono: P + "icons/icon-192.png", color: "#ff4fa3" },
          { tipo: "app", nombre: "PAIDEÍA", desc: "Sócrates, Platón y Aristóteles", url: P + "clasicos/", icono: P + "clasicos/icons/icon-192.png", color: "#29e7ff" },
          { tipo: "app", nombre: "ATARAXÍA", desc: "Helenismo y Roma: cínicos, epicúreos, estoicos, escépticos y Plotino", url: P + "ataraxia/", icono: P + "ataraxia/icons/icon-192.png", color: "#ffd23f" }
        ]},
        { n: 2, tema: "Fe, razón y dignidad humana", recursos: [
          { tipo: "app", nombre: "CONFESSIO", desc: "Patrística: Agustín de Hipona y Boecio", url: P + "confessio/", icono: P + "confessio/icons/icon-192.png", color: "#9b5cff" },
          { tipo: "app", nombre: "SUMMA", desc: "Escolástica: Anselmo, Abelardo, Tomás de Aquino y Ockham", url: P + "summa/", icono: P + "summa/icons/icon-192.png", color: "#ff4fa3" },
          { tipo: "app", nombre: "RINASCITA", desc: "Renacimiento y Escuela de Salamanca", url: P + "rinascita/", icono: P + "rinascita/icons/icon-192.png", color: "#29e7ff" }
        ]},
        { n: 3, tema: "Conocimiento, ciudadanía y derechos", recursos: [
          { tipo: "app", nombre: "COGITO", desc: "Racionalismo: Descartes, Spinoza y Leibniz", url: P + "cogito/", icono: P + "cogito/icons/icon-192.png", color: "#ffd23f" },
          { tipo: "app", nombre: "TABULA RASA", desc: "Empirismo: Bacon, Hobbes, Locke, Berkeley y Hume", url: P + "tabularasa/", icono: P + "tabularasa/icons/icon-192.png", color: "#9b5cff" },
          { tipo: "app", nombre: "LUCES", desc: "Ilustración y contrato social", url: P + "luces/", icono: P + "luces/icons/icon-192.png", color: "#ff4fa3" }
        ]}
      ]
    },
    {
      id: "11", nombre: "Filosofía 11.º", emoji: "🦉",
      periodos: [
        { n: 1, tema: "La razón: confianza y sospecha", recursos: [
          { tipo: "app", nombre: "SAPERE AUDE", desc: "Immanuel Kant", url: P + "sapereaude/", icono: P + "sapereaude/icons/icon-192.png", color: "#29e7ff" },
          { tipo: "app", nombre: "GEIST", desc: "Romanticismo e idealismo alemán: Hegel", url: P + "geist/", icono: P + "geist/icons/icon-192.png", color: "#ffd23f" },
          { tipo: "app", nombre: "SOSPECHA", desc: "Schopenhauer, Kierkegaard, Marx, Nietzsche y Freud", url: P + "sospecha/", icono: P + "sospecha/icons/icon-192.png", color: "#9b5cff" }
        ]},
        { n: 2, tema: "Libertad, responsabilidad y buenas razones", recursos: [
          { tipo: "app", nombre: "UTILIDAD", desc: "Positivismo, utilitarismo y pragmatismo", url: P + "utilidad/", icono: P + "utilidad/icons/icon-192.png", color: "#ff4fa3" },
          { tipo: "app", nombre: "EXISTENCIA", desc: "Fenomenología y existencialismo", url: P + "existencia/", icono: P + "existencia/icons/icon-192.png", color: "#29e7ff" },
          { tipo: "app", nombre: "LENGUAJE", desc: "Filosofía analítica y del lenguaje", url: P + "lenguaje/", icono: P + "lenguaje/icons/icon-192.png", color: "#ffd23f" }
        ]},
        { n: 3, tema: "Crítica, emancipación y pensamiento propio", recursos: [
          { tipo: "app", nombre: "CRÍTICA", desc: "Teoría crítica, pensamiento francés y posmodernidad", url: P + "critica/", icono: P + "critica/icons/icon-192.png", color: "#9b5cff" },
          { tipo: "app", nombre: "ABYA YALA", desc: "Pensamiento latinoamericano", url: P + "abyayala/", icono: P + "abyayala/icons/icon-192.png", color: "#ff4fa3" },
          { tipo: "enlace", nombre: "Proyecto final", desc: "Tercera nota del periodo: tu profe publica las instrucciones en Classroom", url: "", color: "#29e7ff" }
        ]}
      ]
    },
    {
      id: "idiomas", nombre: "Formación Vital", emoji: "🌎",
      periodos: [
        { n: 0, tema: "Centro de interés: inglés, latín y griego", recursos: [
          { tipo: "app", nombre: "Saray", desc: "Inglés de A1 a C1, con vuelos sobre paisajes, audios y escenas", url: I, icono: I + "icons/icon-192.png", color: "#29e7ff" },
          { tipo: "app", nombre: "Lucerna", desc: "Latín clásico con el método natural", url: I + "lucerna/", icono: I + "lucerna/icons/icon-192.png", color: "#ffd23f" },
          { tipo: "app", nombre: "Arjé griego", desc: "Griego bíblico desde el alfabeto", url: I + "arje/", icono: I + "arje/icons/icon-192.png", color: "#ff4fa3" }
        ]}
      ]
    },
    { id: "etica", nombre: "Ética", emoji: "⚖️", periodos: [ { n: 0, tema: "Muy pronto: dilemas, valores y convivencia", recursos: [] } ] },
    { id: "religion", nombre: "Religión", emoji: "🕊️", periodos: [ { n: 0, tema: "Muy pronto: fe, cultura y sentido", recursos: [] } ] }
  ],

  // Avisos del profe (como el tablón de Moodle). Se muestran desde la fecha «desde».
  // curso: "10", "11", "idiomas", "etica", "religion" o "todos". Ejemplo:
  // { desde: "2027-02-01", curso: "todos", titulo: "¡Bienvenidos al Aula!", texto: "Empieza por ARJÉ y escribe tu nombre con apellidos primero." },
  // { desde: "2027-03-01", curso: "10", titulo: "Entrega de PAIDEÍA", texto: "Cierra el 15 de marzo.", fecha: "2027-03-15" },
  //   (con «fecha», el aviso también aparece en «Próximas fechas»)
  avisos: [],

  // Biblioteca común (lecturas, audios y videos). Ejemplo de cómo agregar:
  // { curso: "10", periodo: 1, tipo: "lectura", nombre: "Fragmentos de Heráclito", desc: "PDF de 3 páginas", url: "lecturas/heraclito.pdf" },
  // Cualquier recurso puede llevar «entrega: "2027-03-15"» y aparece en «Próximas fechas».
  // { curso: "11", periodo: 2, tipo: "audio", nombre: "Podcast: Sartre en 5 minutos", desc: "MP3", url: "audios/sartre.mp3" },
  biblioteca: []
};
