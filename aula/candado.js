/* =====================================================================
   AULA DE FILOSOFÍA · CANDADO
   Decide si un periodo, curso o app está abierto según aperturas.js.
   - En el aula: oculta lo cerrado.
   - Dentro de cada app: si la app está cerrada, muestra un aviso con candado.
   El docente con sesión iniciada en el «Panel del profe» lo ve todo.
   No pide ni envía datos: solo lee el grupo que el estudiante ya escribió en su celular.
   ===================================================================== */
(function () {
  "use strict";
  var yo = document.currentScript && document.currentScript.src;
  var base = yo ? new URL(".", yo).href : "";
  var slug = function (t) { return String(t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]/g, ""); };
  var hoy = function () { var d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
  var normGrupo = function (g) { return String(g || "").toUpperCase().replace(/[^0-9A-Z]/g, ""); };
  var MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
  var fechaLarga = function (f) { var p = String(f).split("-"); return Number(p[2]) + " de " + MESES[Number(p[1]) - 1]; };

  function valor(v) {
    v = String(v).trim().toLowerCase();
    if (v === "siempre" || v === "abierto") return { abierto: true };
    if (/^\d{4}-\d{2}-\d{2}$/.test(v)) return { abierto: v <= hoy(), desde: v };
    return { abierto: false };
  }

  /* curso: "10", "11", "idiomas"…; periodo: 1, 2, 3 (0 si el curso no tiene periodos); id: nombre corto del recurso */
  function estado(curso, periodo, id, grupo) {
    var AP = window.APERTURAS;
    if (!AP) return { abierto: true, sinReglas: true };
    var g = normGrupo(grupo), mg = (g && AP.grupos && AP.grupos[g]) || null, mapas = [mg, AP.abrir || {}];
    var c = String(curso), claves = periodo ? [c + "-P" + periodo + (id ? "-" + id : ""), c + "-P" + periodo, c] : [c + (id ? "-" + id : ""), c];
    if (!id) claves.shift();
    for (var i = 0; i < claves.length; i++) for (var j = 0; j < 2; j++) {
      var m = mapas[j];
      if (m && Object.prototype.hasOwnProperty.call(m, claves[i])) {
        var r = valor(m[claves[i]]); r.clave = claves[i];
        if (r.abierto) { var q = requisito(claves); if (q) return q; }
        return r;
      }
    }
    return { abierto: false };
  }

  /* Avance real de una app de la serie, leído del mismo celular (no se envía nada). */
  var TOTAL = { sapereaude: 15, sospecha: 15 };
  function progreso(id) {
    try {
      var e = JSON.parse(localStorage.getItem(id + "_estado_v1") || "null");
      if (!e) return null;
      var est = e.estaciones || {}, hechas = 0;
      for (var k in est) if (est[k] && est[k].hecha) hechas++;
      var total = TOTAL[id] || 14;
      return { hechas: Math.min(hechas, total), total: total, xp: Number(e.xp) || 0, reflexiones: (e.reflexiones || []).length,
        racha: (e.racha && e.racha.dias) || 0, iniciada: !!e.perfil, terminada: hechas >= total };
    } catch (x) { return null; }
  }
  function nombreDe(id) {
    var A = window.AULA; if (!A) return id.toUpperCase();
    for (var i = 0; i < A.cursos.length; i++) for (var j = 0; j < A.cursos[i].periodos.length; j++) {
      var rs = A.cursos[i].periodos[j].recursos;
      for (var k = 0; k < rs.length; k++) if (slug(rs[k].nombre) === id) return rs[k].nombre;
    }
    return id.toUpperCase();
  }
  /* Requisito previo (como la «restricción por finalización» de Moodle). */
  function requisito(claves) {
    var R = (window.APERTURAS && window.APERTURAS.requisitos) || {};
    for (var i = 0; i < claves.length; i++) if (Object.prototype.hasOwnProperty.call(R, claves[i])) {
      var q = R[claves[i]] || {}, app = slug(q.app), n = Number(q.estaciones) || 1, p = progreso(app);
      if (!p || p.hechas < n) return { abierto: false, falta: "Antes supera " + n + (n === 1 ? " estación" : " estaciones") + " de " + nombreDe(app) + (p ? " (llevas " + p.hechas + ")" : "") + "." };
      return null;
    }
    return null;
  }

  function esProfe() { try { return !!(sessionStorage.getItem("arje_clave") || localStorage.getItem("arje_clave")); } catch (e) { return false; } }

  /* El grupo que el estudiante escribió en sus apps (o el que eligió en el aula). */
  function grupoActual(app) {
    try {
      var g = localStorage.getItem("aula-grupo"); if (g) return normGrupo(g);
      var ks = [app ? app + "_estado_v1" : ""].concat(Object.keys(localStorage).filter(function (k) { return /_estado_v1$/.test(k); }));
      for (var i = 0; i < ks.length; i++) { if (!ks[i]) continue; var p = (JSON.parse(localStorage.getItem(ks[i]) || "null") || {}).perfil; if (p && p.grupo) return normGrupo(p.grupo); }
    } catch (e) { }
    return "";
  }

  window.CANDADO = { estado: estado, progreso: progreso, esProfe: esProfe, grupoActual: grupoActual, slug: slug, fechaLarga: fechaLarga };

  /* ---------- Dentro de una app ---------- */
  function appActual() {
    var s = location.pathname.replace(/index\.html$/, "").split("/").filter(Boolean), u = (s[s.length - 1] || "").toLowerCase();
    if (u === "aula") return null;
    if (!u || u === "presocraticos") return "arje";
    if (u === "clasicos") return "paideia";
    return u;
  }
  function cargar(nombre, variable) {
    if (window[variable]) return Promise.resolve();
    return fetch(base + nombre, { cache: "no-cache" }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
      .then(function (t) { (new Function(t))(); });
  }
  function ubicar(id) {
    var A = window.AULA; if (!A) return null;
    for (var i = 0; i < A.cursos.length; i++) { var c = A.cursos[i];
      for (var j = 0; j < c.periodos.length; j++) { var p = c.periodos[j];
        for (var k = 0; k < p.recursos.length; k++) { var r = p.recursos[k];
          if (r.tipo === "app" && slug(r.nombre) === id && /\/PRESOCRATICOS\//.test(r.url || "")) return { curso: c.id, periodo: p.n, nombre: r.nombre };
        } } }
    return null;
  }
  function aviso(est) {
    var d = document.getElementById("aula-candado");
    var oculto = esProfe() || /^#\/master/.test(location.hash);
    if (oculto) { if (d) d.remove(); return; }
    if (d) return;
    var AP = window.APERTURAS || {};
    d = document.createElement("div"); d.id = "aula-candado"; d.setAttribute("role", "dialog"); d.setAttribute("aria-modal", "true");
    d.style.cssText = "position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;padding:24px;background:rgba(14,6,34,.96);color:#fff7ff;font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;text-align:center";
    var cuando = est.falta || (est.desde ? "Se abre el " + fechaLarga(est.desde) + "." : (AP.mensaje || "Tu profe la abrirá cuando llegue su momento."));
    d.innerHTML = '<div style="max-width:420px"><div style="font-size:64px;line-height:1">🔒</div>' +
      '<h2 style="margin:14px 0 8px;font-size:1.5rem">' + String(est.nombre || "Esta app").replace(/[<>&]/g, "") + ' todavía está cerrada</h2>' +
      '<p style="margin:0 0 20px;color:#c9b8f0;font-size:1.05rem">' + cuando.replace(/[<>&]/g, "") + '</p>' +
      '<a href="' + base + '" style="display:inline-block;background:#ffd23f;color:#2a0f5c;font-weight:700;text-decoration:none;border-radius:16px;padding:14px 22px;box-shadow:0 4px 0 #c49a00">Ir al Aula de Filosofía</a>' +
      '<p style="margin-top:26px;font-size:.85rem"><a href="#/master" style="color:#c9b8f0">Soy docente</a></p></div>';
    document.body.appendChild(d);
  }
  function vigilar() {
    var id = appActual(); if (!id) return;
    var guardado = "aula-candado-" + id;
    Promise.all([cargar("contenido.js", "AULA"), cargar("aperturas.js", "APERTURAS")]).then(function () {
      var u = ubicar(id); if (!u) return null;
      var e = estado(u.curso, u.periodo, id, grupoActual(id)); e.nombre = u.nombre;
      try { localStorage.setItem(guardado, JSON.stringify(e)); } catch (x) { }
      return e;
    }).catch(function () { try { return JSON.parse(localStorage.getItem(guardado) || "null"); } catch (x) { return null; } })
      .then(function (e) {
        if (!e || e.abierto) return;
        aviso(e);
        addEventListener("hashchange", function () { aviso(e); });
        addEventListener("storage", function () { aviso(e); });
        setInterval(function () { aviso(e); }, 3000);
      });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", vigilar); else vigilar();
})();
