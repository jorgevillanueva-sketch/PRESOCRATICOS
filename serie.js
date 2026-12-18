/* Lista de apps publicadas de la serie (la leen todas las apps en «Otras apps de la serie»).
   Solo deben aparecer aquí las apps ya publicadas en GitHub Pages. */
window.SERIE = [
  { id: "arje", nombre: "ARJÉ", tema: "Los presocráticos: el origen de todo", ruta: "../", color: "#7b5cff" },
  { id: "paideia", nombre: "PAIDEÍA", tema: "Sócrates, Platón y Aristóteles", ruta: "../clasicos/", color: "#ef7a45" },
  { id: "ataraxia", nombre: "ATARAXÍA", tema: "Helenismo y Roma: cínicos, epicúreos, estoicos, escépticos y Plotino", ruta: "../ataraxia/", color: "#fbf6ef" },
  { id: "confessio", nombre: "CONFESSIO", tema: "Patrística: Agustín de Hipona y Boecio", ruta: "../confessio/", color: "#110d1a" },
  { id: "summa", nombre: "SUMMA", tema: "Escolástica: Anselmo, Abelardo, Tomás de Aquino y Ockham", ruta: "../summa/", color: "#efe3c8" },
  { id: "rinascita", nombre: "RINASCITA", tema: "Renacimiento y Escuela de Salamanca", ruta: "../rinascita/", color: "#fbfaf7" },
  { id: "cogito", nombre: "COGITO", tema: "Racionalismo: Descartes, Spinoza y Leibniz", ruta: "../cogito/", color: "#22332c" },
  { id: "tabularasa", nombre: "TABULA RASA", tema: "Empirismo: Bacon, Hobbes, Locke, Berkeley y Hume", ruta: "../tabularasa/", color: "#f3ead8" },
  { id: "luces", nombre: "LUCES", tema: "Ilustración y contrato social", ruta: "../luces/", color: "#141a33" },
  { id: "sapereaude", nombre: "SAPERE AUDE", tema: "Immanuel Kant", ruta: "../sapereaude/", color: "#f4efe4" },
  { id: "geist", nombre: "GEIST", tema: "Romanticismo e idealismo alemán: Hegel", ruta: "../geist/", color: "#1a2133" },
  { id: "sospecha", nombre: "SOSPECHA", tema: "Schopenhauer, Kierkegaard, Marx, Nietzsche y Freud", ruta: "../sospecha/", color: "#e9dfcb" },
  { id: "utilidad", nombre: "UTILIDAD", tema: "Positivismo, utilitarismo y pragmatismo", ruta: "../utilidad/", color: "#0d1b2a" },
  { id: "existencia", nombre: "EXISTENCIA", tema: "Fenomenología y existencialismo", ruta: "../existencia/", color: "#161616" },
  { id: "lenguaje", nombre: "LENGUAJE", tema: "Filosofía analítica y del lenguaje", ruta: "../lenguaje/", color: "#06100b" },
  { id: "critica", nombre: "CRÍTICA", tema: "Teoría crítica, pensamiento francés y posmodernidad", ruta: "../critica/", color: "#1d1d1b" },
  { id: "abyayala", nombre: "ABYA YALA", tema: "Pensamiento latinoamericano", ruta: "../abyayala/", color: "#2a1a12" }
];

/* Candado del Aula de Filosofía: si el docente aún no abre esta app, muestra un aviso (ver aula/aperturas.js). */
(function () {
  try {
    var s = document.currentScript; if (!s || !s.src) return;
    var c = document.createElement("script"); c.src = new URL("aula/candado.js", s.src).href; c.async = true;
    document.head.appendChild(c);
  } catch (e) { }
})();
