/* =====================================================================
   AULA DE FILOSOFÍA · CUENTAS
   Cada estudiante entra con su usuario y su clave. La clave nunca sale del celular tal cual:
   se envía solo una huella cifrada (SHA-256) y la hoja del profe guarda otra huella encima.
   La cuenta dice el grado y el grupo; el aula muestra solo lo de ese grado.
   Los datos van únicamente a la hoja de Google del profe (Apps Script, archivo Aula.gs).
   ===================================================================== */
(function () {
  "use strict";
  var LS = "aula_sesion", CONF = "aula-config";
  var leer = function (k) { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch (e) { return null; } };
  var poner = function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } };
  var url = function () { return (window.AULA && window.AULA.registro) || ""; };

  function hex(buf) { return Array.prototype.map.call(new Uint8Array(buf), function (b) { return ("0" + b.toString(16)).slice(-2); }).join(""); }
  function huella(usuario, clave) {
    var t = new TextEncoder().encode("aula|" + usuario + "|" + clave);
    return crypto.subtle.digest("SHA-256", t).then(hex);
  }
  function enviar(datos) {
    if (window.AULA_DEMO) return window.AULA_DEMO(datos);
    if (!url()) return Promise.reject(new Error("sin-url"));
    return fetch(url(), { method: "POST", redirect: "follow", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(datos) })
      .then(function (r) { return r.json(); });
  }

  function sesion() { var s = leer(LS); return s && s.usuario && s.perfil ? s : null; }
  function guardarConfig(c) { if (c && Array.isArray(c.aperturas)) { poner(CONF, c); if (window.CANDADO) window.CANDADO.aplicarConfig(c); } }

  /* Las apps de la serie reciben el mismo perfil, así el avance llega a la hoja con el mismo nombre. */
  function perfilParaApps(p) {
    var ahora = leer("aula_estado_v1") || {};
    ahora.perfil = { id: "aula-" + p.usuario, nombre: p.nombre, apodo: p.apodo || p.usuario, avatar: (ahora.perfil && ahora.perfil.avatar) || "🦉",
      grado: p.grado, grupo: p.grupo, codigo: p.codigo || "", creado: (ahora.perfil && ahora.perfil.creado) || new Date().toISOString() };
    poner("aula_estado_v1", ahora);
    try { localStorage.setItem("aula-grupo", p.grupo); } catch (e) { }
  }
  function iniciar(r, usuario) {
    var s = { usuario: usuario, token: r.token, perfil: r.perfil, desde: new Date().toISOString() };
    poner(LS, s); perfilParaApps(r.perfil); guardarConfig(r.config);
    return s;
  }

  function registrar(d) {
    var u = String(d.usuario || "").trim().toLowerCase();
    return huella(u, d.clave).then(function (h) {
      return enviar({ accion: "aula_registro", usuario: u, h: h, nombre: d.nombre, grado: d.grado, grupo: d.grupo,
        codigo: d.codigo || "", apodo: d.apodo || "", acepta: d.acepta === true });
    }).then(function (r) { if (r && r.ok && r.token) iniciar(r, u); return r; });
  }
  function entrar(usuario, clave) {
    var u = String(usuario || "").trim().toLowerCase();
    return huella(u, clave).then(function (h) { return enviar({ accion: "aula_entrar", usuario: u, h: h }); })
      .then(function (r) { if (r && r.ok && r.token) iniciar(r, u); return r; });
  }
  function salir() { try { localStorage.removeItem(LS); } catch (e) { } }

  /* Avance de cada app de la serie, leído de este celular, para la hoja del profe. */
  function avance() {
    var K = window.CANDADO, out = {}; if (!K) return out;
    Object.keys(localStorage).forEach(function (k) {
      var m = /^([a-z]{3,16})_estado_v1$/.exec(k); if (!m || m[1] === "aula") return;
      var p = K.progreso(m[1]); if (p && p.iniciada) out[m[1]] = { hechas: p.hechas, total: p.total, xp: p.xp, reflexiones: p.reflexiones, racha: p.racha };
    });
    return out;
  }
  /* Al abrir el aula con internet: confirma la cuenta (el profe pudo cambiar grado, grupo o pausarla) y envía el avance. */
  function revisar() {
    var s = sesion(); if (!s || !navigator.onLine) return Promise.resolve(null);
    return enviar({ accion: "aula_sesion", usuario: s.usuario, token: s.token, apps: avance() }).then(function (r) {
      if (!r) return null;
      if (r.ok) { s.perfil = r.perfil; s.revisado = new Date().toISOString(); poner(LS, s); perfilParaApps(r.perfil); guardarConfig(r.config); }
      else if (r.salir) salir();
      return r;
    }).catch(function () { return null; });
  }
  function profe(clave) {
    if (window.AULA_DEMO) return window.AULA_DEMO({ accion: "ping", clave: clave });
    return fetch(url() + "?accion=ping&clave=" + encodeURIComponent(clave)).then(function (r) { return r.json(); });
  }

  /* ¿La hoja del profe ya tiene activadas las cuentas (Aula.gs, versión 6)? */
  function activas() { return window.AULA_DEMO ? true : Number(localStorage.getItem("aula-cuentas")) >= 6; }
  function listo() {
    if (window.AULA_DEMO) return Promise.resolve(true);
    if (!url() || !navigator.onLine) return Promise.resolve(activas());
    return fetch(url() + "?accion=version").then(function (r) { return r.json(); }).then(function (j) {
      try { localStorage.setItem("aula-cuentas", String(Number(j.version) || 0)); } catch (e) { }
      return activas();
    }).catch(function () { return activas(); });
  }

  window.CUENTA = { activas: activas, listo: listo, sesion: sesion, registrar: registrar, entrar: entrar, salir: salir, revisar: revisar, profe: profe };
})();
