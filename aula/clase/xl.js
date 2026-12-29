/* =====================================================================
   MODO CLASE · planilla de Angela (Excel .xlsx)
   Lee la lista de estudiantes de la hoja «Calificaciones» y escribe las
   inasistencias en su columna «Inas.» SIN tocar nada más del archivo:
   formatos, colores y fórmulas quedan como estaban.
   Todo pasa dentro del navegador: el archivo no se sube a ningún lado.
   Usa JSZip (MIT), incluido en esta carpeta.
   ===================================================================== */
(function () {
  "use strict";
  var NS = "http://schemas.openxmlformats.org/spreadsheetml/2006/main";
  var RNS = "http://schemas.openxmlformats.org/officeDocument/2006/relationships";

  function col(ref) { var m = /^([A-Z]+)/.exec(ref || ""), n = 0; if (!m) return 0; for (var i = 0; i < m[1].length; i++) n = n * 26 + m[1].charCodeAt(i) - 64; return n; }
  function letras(n) { var s = ""; while (n > 0) { var r = (n - 1) % 26; s = String.fromCharCode(65 + r) + s; n = Math.floor((n - 1) / 26); } return s; }
  function norm(t) { return String(t || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase().replace(/[^A-Z0-9Ñ ]/g, " ").replace(/\s+/g, " ").trim(); }
  function xml(t) { return new DOMParser().parseFromString(t, "application/xml"); }
  function hijos(el, nombre) { var out = []; for (var c = el.firstChild; c; c = c.nextSibling) if (c.nodeType === 1 && c.localName === nombre) out.push(c); return out; }
  function ruta(base, target) {
    if (target.charAt(0) === "/") return target.slice(1);
    var p = base.split("/"); p.pop();
    target.split("/").forEach(function (x) { if (x === "..") p.pop(); else if (x !== ".") p.push(x); });
    return p.join("/");
  }

  /* Abre el archivo y ubica la hoja de calificaciones. */
  function abrir(archivo) {
    if (!window.JSZip) return Promise.reject(new Error("Falta el lector de Excel."));
    return archivo.arrayBuffer().then(function (buf) {
      var u8 = new Uint8Array(buf.slice(0, 4));
      if (!(u8[0] === 0x50 && u8[1] === 0x4b)) throw new Error("xls");
      return JSZip.loadAsync(new Uint8Array(buf));
    }).then(function (zip) {
      var wbF = zip.file("xl/workbook.xml"), relF = zip.file("xl/_rels/workbook.xml.rels");
      if (!wbF || !relF) throw new Error("No parece un archivo de Excel (.xlsx).");
      return Promise.all([wbF.async("string"), relF.async("string"), zip.file("xl/sharedStrings.xml") ? zip.file("xl/sharedStrings.xml").async("string") : ""]).then(function (t) {
        var wb = xml(t[0]), rels = xml(t[1]);
        var hojas = Array.prototype.slice.call(wb.getElementsByTagNameNS(NS, "sheet"));
        if (!hojas.length) throw new Error("El archivo no tiene hojas.");
        var h = hojas.filter(function (s) { return norm(s.getAttribute("name")) === "CALIFICACIONES"; })[0] || hojas[0];
        var rid = h.getAttributeNS(RNS, "id") || h.getAttribute("r:id");
        var rel = Array.prototype.slice.call(rels.getElementsByTagName("Relationship")).filter(function (r) { return r.getAttribute("Id") === rid; })[0];
        if (!rel) throw new Error("No encontré la hoja dentro del archivo.");
        var camino = ruta("xl/workbook.xml", rel.getAttribute("Target"));
        var compartidos = [];
        if (t[2]) {
          var ss = xml(t[2]);
          Array.prototype.forEach.call(ss.getElementsByTagNameNS(NS, "si"), function (si) {
            compartidos.push(Array.prototype.map.call(si.getElementsByTagNameNS(NS, "t"), function (x) { return x.textContent; }).join(""));
          });
        }
        return zip.file(camino).async("string").then(function (s) {
          return { zip: zip, camino: camino, hoja: h.getAttribute("name"), doc: xml(s), compartidos: compartidos, esCalificaciones: norm(h.getAttribute("name")) === "CALIFICACIONES" };
        });
      });
    });
  }

  function valor(c, compartidos) {
    var t = c.getAttribute("t"), v = hijos(c, "v")[0];
    if (t === "s") return v ? (compartidos[Number(v.textContent)] || "") : "";
    if (t === "inlineStr") { var is = hijos(c, "is")[0]; return is ? Array.prototype.map.call(is.getElementsByTagNameNS(NS, "t"), function (x) { return x.textContent; }).join("") : ""; }
    return v ? v.textContent : "";
  }

  /* Lee filas: {fila: {A: "...", B: "...", ...}} */
  function tabla(h) {
    var out = {};
    Array.prototype.forEach.call(h.doc.getElementsByTagNameNS(NS, "row"), function (r) {
      var n = Number(r.getAttribute("r")), f = out[n] = {};
      hijos(r, "c").forEach(function (c) { var ref = c.getAttribute("r"); if (ref) f[letras(col(ref))] = String(valor(c, h.compartidos)).trim(); });
    });
    return out;
  }

  /* Encabezados: busca la fila que dice «Nombre» y la columna de «Inas.» */
  function estructura(t) {
    var filaEnc = 0, colNombre = "C", colNo = "B", colMat = "A", colInas = "AB";
    Object.keys(t).map(Number).sort(function (a, b) { return a - b; }).some(function (n) {
      if (n > 20) return true;
      var f = t[n], k = Object.keys(f).filter(function (c) { return /^NOMBRE/.test(norm(f[c])); })[0];
      if (k) {
        filaEnc = n; colNombre = k;
        Object.keys(f).forEach(function (c) {
          var v = norm(f[c]);
          if (/^INAS/.test(v)) colInas = c;
          if (/^NO\b|^N O\b|^NUM/.test(v)) colNo = c;
          if (/^MAT/.test(v)) colMat = c;
        });
        return true;
      }
      return false;
    });
    return { filaEnc: filaEnc, inicio: filaEnc ? filaEnc + 1 : 11, nombre: colNombre, no: colNo, mat: colMat, inas: colInas };
  }

  function grupoSugerido(t, hasta) {
    for (var n = 1; n < hasta; n++) {
      var f = t[n] || {};
      for (var c in f) { var m = /\b(1[01])\s*[-°º.]?\s*([A-F])\b/.exec(norm(f[c]).replace(/\s+(?=[A-F]\b)/, "")); if (m) return m[1] + m[2]; }
    }
    return "";
  }

  /* Columnas a la derecha del nombre, con lo que dice su encabezado, y cuáles parecen las notas 1, 2 y 3. */
  function columnas(t, e, lista) {
    var primera = lista.length ? lista[0].fila : e.inicio, filas = [], usadas = {}, out = [], notas = ["", "", ""];
    Object.keys(t).map(Number).forEach(function (n) { if (n >= Math.max(1, (e.filaEnc || primera) - 2) && n < primera) filas.push(n); });
    filas.sort(function (a, b) { return a - b; });
    Object.keys(t).forEach(function (n) { Object.keys(t[n]).forEach(function (c) { usadas[c] = 1; }); });
    ["I", "J", "K"].forEach(function (c) { usadas[c] = 1; });
    Object.keys(usadas).map(col).sort(function (a, b) { return a - b; }).forEach(function (n) {
      if (n <= col(e.nombre)) return;
      var c = letras(n), titulos = filas.map(function (f) { return t[f][c] || ""; }).filter(Boolean);
      out.push({ col: c, titulo: titulos.join(" / ") });
    });
    /* la 1 más cercana al nombre que tenga la 2 y la 3 enseguida */
    var es = function (c, k) { return !!c && c.titulo.split(" / ").some(function (x) { return new RegExp("^(NOTA|N)? ?0?" + k + "$").test(norm(x)); }); };
    for (var i = 0; i < out.length; i++) if (es(out[i], 1) && es(out[i + 1], 2) && es(out[i + 2], 3)) { notas = [out[i].col, out[i + 1].col, out[i + 2].col]; break; }
    return { todas: out, notas: notas };
  }

  /* Devuelve la lista de estudiantes de la planilla. */
  function leer(archivo) {
    return abrir(archivo).then(function (h) {
      var t = tabla(h), e = estructura(t), lista = [];
      Object.keys(t).map(Number).sort(function (a, b) { return a - b; }).forEach(function (n) {
        if (n < e.inicio) return;
        var f = t[n], nombre = (f[e.nombre] || "").replace(/\s+/g, " ").trim();
        if (nombre.length < 5 || !/[A-Za-zÁÉÍÓÚÑáéíóúñ]{2}/.test(nombre)) return;
        lista.push({ fila: n, mat: f[e.mat] || "", no: f[e.no] || "", nombre: nombre });
      });
      return { hoja: h.hoja, esCalificaciones: h.esCalificaciones, estructura: e, estudiantes: lista, grupo: grupoSugerido(t, e.inicio), celdas: t, columnas: columnas(t, e, lista) };
    });
  }

  /* Escribe un número en una celda, conservando su estilo. Devuelve true si quitó una fórmula. */
  function poner(h, filaN, letra, numero) {
    var doc = h.doc, data = doc.getElementsByTagNameNS(NS, "sheetData")[0], filas = hijos(data, "row"), r = null, quito = false;
    for (var i = 0; i < filas.length; i++) { var k = Number(filas[i].getAttribute("r")); if (k === filaN) { r = filas[i]; break; } if (k > filaN) { r = doc.createElementNS(NS, "row"); r.setAttribute("r", filaN); data.insertBefore(r, filas[i]); break; } }
    if (!r) { r = doc.createElementNS(NS, "row"); r.setAttribute("r", filaN); data.appendChild(r); }
    var ref = letra + filaN, cn = col(ref), celdas = hijos(r, "c"), c = null, antes = null;
    for (var j = 0; j < celdas.length; j++) { var cc = col(celdas[j].getAttribute("r")); if (cc === cn) { c = celdas[j]; break; } if (cc > cn) { antes = celdas[j]; break; } }
    if (!c) { c = doc.createElementNS(NS, "c"); c.setAttribute("r", ref); if (antes) r.insertBefore(c, antes); else r.appendChild(c); }
    while (c.firstChild) { if (c.firstChild.localName === "f") quito = true; c.removeChild(c.firstChild); }
    c.removeAttribute("t");
    var v = doc.createElementNS(NS, "v"); v.textContent = String(numero); c.appendChild(v);
    var spans = r.getAttribute("spans");
    if (spans) { var p = spans.split(":"); if (cn > Number(p[1])) r.setAttribute("spans", p[0] + ":" + cn); }
    return quito;
  }

  /* valores: { fila: número }. Devuelve el mismo archivo con la columna Inas. llena. */
  function escribirInasistencias(archivo, valores) {
    return escribir(archivo, function (e) { return Object.keys(valores).map(function (f) { return { fila: Number(f), col: e.inas, n: valores[f] }; }); })
      .then(function (o) { return { blob: o.blob, columna: o.estructura.inas, hoja: o.hoja }; });
  }
  /* celdas: [{ fila, col, n }]. Cambia solo esas celdas. */
  function escribirNotas(archivo, celdas) { return escribir(archivo, function () { return celdas; }); }
  function escribir(archivo, cuales) {
    return abrir(archivo).then(function (h) {
      var e = estructura(tabla(h)), quito = false;
      cuales(e).forEach(function (x) { if (poner(h, x.fila, x.col, x.n)) quito = true; });
      var zip = h.zip;
      var txt = new XMLSerializer().serializeToString(h.doc);
      if (txt.indexOf("<?xml") !== 0) txt = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n' + txt;
      zip.file(h.camino, txt);
      var listo = Promise.resolve();
      if (quito && zip.file("xl/calcChain.xml")) {
        zip.remove("xl/calcChain.xml");
        listo = Promise.all([zip.file("[Content_Types].xml").async("string"), zip.file("xl/_rels/workbook.xml.rels").async("string")]).then(function (t) {
          zip.file("[Content_Types].xml", t[0].replace(/<Override[^>]*calcChain[^>]*\/>/g, ""));
          zip.file("xl/_rels/workbook.xml.rels", t[1].replace(/<Relationship[^>]*calcChain[^>]*\/>/g, ""));
        });
      }
      return listo.then(function () {
        return zip.generateAsync({ type: "blob", compression: "DEFLATE", mimeType: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
      }).then(function (blob) { return { blob: blob, estructura: e, hoja: h.hoja }; });
    });
  }

  window.PLANILLA = { leer: leer, escribirInasistencias: escribirInasistencias, escribirNotas: escribirNotas, norm: norm };
})();
