/* =====================================================================
   AULA DE FILOSOFÍA · MODO CLASE (solo para el profe)
   Lista y asistencia, plan del día, tareas, convivencia, herramientas
   de aula y paso de inasistencias a la planilla de Angela.
   - Todo se guarda primero en ESTE celular (sirve sin internet) y luego
     viaja a la hoja de Google del profe (Apps Script, archivo Aula.gs).
   - Este archivo NO contiene datos de estudiantes: llegan de la planilla
     de Angela, de las cuentas del aula o de lo que el profe escribe.
   Marco: Ley 1581 de 2012, Ley 1620 de 2013 (DUR 1075 de 2015,
   arts. 2.3.5.4.2.6 a 2.3.5.4.2.10), Decreto 1290 de 2009 y SIEE.
   ===================================================================== */
(function () {
  "use strict";
  var A = window.AULA || { cursos: [] };
  var LS = "clase_v1", CLAVE = "arje_clave";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (t) { return String(t == null ? "" : t).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var norm = function (t) { return String(t || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase().replace(/[^A-Z0-9Ñ ]/g, " ").replace(/\s+/g, " ").trim(); };
  var hash = function (t) { var h = 5381; t = norm(t); for (var i = 0; i < t.length; i++) h = ((h << 5) + h + t.charCodeAt(i)) >>> 0; return h.toString(36); };
  var hoyISO = function (d) { d = d || new Date(); return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); };
  var hhmm = function (d) { d = d || new Date(); return ("0" + d.getHours()).slice(-2) + ":" + ("0" + d.getMinutes()).slice(-2); };
  var fechaLarga = function (iso) { if (!iso) return ""; var p = iso.split("-"); var d = new Date(+p[0], +p[1] - 1, +p[2]); return d.toLocaleDateString("es-CO", { weekday: "long", day: "numeric", month: "long" }); };
  var gradoDe = function (g) { return String(g || "").slice(0, 2); };
  var DIAS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
  var EST = { P: "Presente", A: "Ausente", T: "Llegó tarde", E: "Ausente con excusa" };

  /* ---------------- Estado guardado en este celular ---------------- */
  var S = (function () {
    try { var s = JSON.parse(localStorage.getItem(LS) || "null"); if (s && s.reg) return s; } catch (e) { }
    return { reg: {}, cola: {}, ajustes: { horario: [], periodos: [], actas: "https://claude.ai/artifact/9vVoUpDDcfADzAtbh3Sqx3", grupoInicial: "" }, cuentas: [], avance: [], servidor: "", ultimaSync: "" };
  })();
  if (!S.ajustes) S.ajustes = { horario: [], periodos: [], actas: "", grupoInicial: "" };
  var V = { tab: "lista", grupo: "", fecha: hoyISO(), bloque: "", tarea: "", red: navigator.onLine !== false };
  function guardarLocal() { try { localStorage.setItem(LS, JSON.stringify(S)); } catch (e) { aviso("⚠️ Este celular no tiene espacio para guardar. Libera espacio."); } }

  /* Un registro: {id, tipo, d, t}. Cada cambio entra en la cola para la hoja. */
  function poner(id, tipo, d) { S.reg[id] = { id: id, tipo: tipo, d: d, t: Date.now() }; S.cola[id] = tipo; guardarLocal(); pintarSync(); programarSync(); }
  function quitar(id) { var r = S.reg[id]; if (!r) return; delete S.reg[id]; S.cola[id] = "-" + r.tipo; guardarLocal(); pintarSync(); programarSync(); }
  function regs(tipo, filtro) { return Object.keys(S.reg).map(function (k) { return S.reg[k]; }).filter(function (r) { return r.tipo === tipo && (!filtro || filtro(r.d)); }); }

  /* ---------------- Conexión con la hoja del profe ---------------- */
  function clave() { try { return sessionStorage.getItem(CLAVE) || localStorage.getItem(CLAVE) || ""; } catch (e) { return ""; } }
  function post(datos) {
    if (window.AULA_DEMO_CLASE) return window.AULA_DEMO_CLASE(datos);
    if (!A.registro) return Promise.reject(new Error("sin-url"));
    return fetch(A.registro, { method: "POST", redirect: "follow", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(datos) }).then(function (r) { return r.json(); });
  }
  function ping(c) {
    if (window.AULA_DEMO_CLASE) return window.AULA_DEMO_CLASE({ accion: "ping", clave: c });
    return fetch(A.registro + "?accion=ping&clave=" + encodeURIComponent(c)).then(function (r) { return r.json(); });
  }
  var tSync = 0, enviando = false;
  function programarSync() { clearTimeout(tSync); tSync = setTimeout(sincronizar, 2500); }
  function sincronizar() {
    var ids = Object.keys(S.cola);
    if (!ids.length || enviando || !clave() || S.servidor === "viejo") return Promise.resolve();
    if (navigator.onLine === false) { pintarSync(); return Promise.resolve(); }
    enviando = true;
    var lote = ids.slice(0, 150), cambios = lote.map(function (id) {
      var t = S.cola[id];
      return t.charAt(0) === "-" ? { id: id, tipo: t.slice(1), borrado: true } : { id: id, tipo: t, datos: (S.reg[id] || {}).d || {} };
    });
    var mandadas = {}; lote.forEach(function (id) { mandadas[id] = S.reg[id] ? S.reg[id].t : -1; });
    return post({ accion: "aula_clase_sync", clave: clave(), cambios: cambios }).then(function (r) {
      enviando = false;
      if (r && r.ok && Number(r.version) >= 7) {
        lote.forEach(function (id) { var ahora = S.reg[id] ? S.reg[id].t : -1; if (ahora === mandadas[id]) delete S.cola[id]; });
        S.servidor = "clase"; S.ultimaSync = new Date().toISOString(); guardarLocal(); pintarSync();
        if (Object.keys(S.cola).length) programarSync();
      } else if (r && r.clave === false) { olvidarClave(); aviso("Tu clave del profe cambió: sigo guardando en este celular. Entra de nuevo como profe en el aula."); pintarSync(); }
      else if (r && (/desconocida/i.test(r.error || "") || (r.ok && !(Number(r.version) >= 7)))) { S.servidor = "viejo"; guardarLocal(); pintarSync(); }
      else pintarSync();
    }).catch(function () { enviando = false; pintarSync(); });
  }
  function traer() {
    if (!clave() || navigator.onLine === false) return Promise.resolve(false);
    return post({ accion: "aula_clase_estado", clave: clave() }).then(function (r) {
      if (r && r.ok && Number(r.version) >= 7) {
        S.servidor = "clase";
        (r.registros || []).forEach(function (x) { if (!S.cola[x.id]) S.reg[x.id] = { id: x.id, tipo: x.tipo, d: x.datos, t: (S.reg[x.id] && S.reg[x.id].t) || 0 }; });
        var ids = {}; (r.registros || []).forEach(function (x) { ids[x.id] = 1; });
        Object.keys(S.reg).forEach(function (k) { if (!ids[k] && !S.cola[k] && S.reg[k].t === 0) delete S.reg[k]; });
        var aj = S.reg["ajus|1"]; if (aj && !S.cola["ajus|1"]) S.ajustes = Object.assign({}, S.ajustes, aj.d);
        S.cuentas = r.cuentas || []; S.avance = r.avance || []; S.ultimaSync = new Date().toISOString();
        guardarLocal(); return true;
      }
      if (r && (/desconocida/i.test(r.error || "") || (r.ok && !(Number(r.version) >= 7)))) { S.servidor = "viejo"; guardarLocal(); }
      if (r && r.clave === false) { olvidarClave(); aviso("Tu clave del profe cambió: sigo guardando en este celular. Entra de nuevo como profe en el aula."); pintarSync(); }
      return false;
    }).catch(function () { return false; });
  }
  function pintarSync() {
    var el = $("#sync"); if (!el) return;
    var n = Object.keys(S.cola).length;
    if (!clave()) { el.className = "sync local"; el.textContent = "📱 En este celular"; el.title = "Todo queda guardado en este celular. Para copiarlo también en tu hoja de Google, entra como profe en el aula (una sola vez)."; return; }
    if (S.servidor === "viejo") { el.className = "sync local"; el.textContent = "📱 Solo en este celular"; el.title = "Tu hoja aún no tiene el modo clase. Actualiza el archivo Aula.gs (ver la guía)."; return; }
    if (n) { el.className = "sync pend"; el.textContent = (navigator.onLine === false ? "📴 " : "⏳ ") + n + " por enviar"; el.title = "Se guardó en este celular. Se enviará a tu hoja cuando haya internet."; return; }
    el.className = "sync"; el.textContent = "☁️ Al día"; el.title = S.ultimaSync ? "Última vez: " + new Date(S.ultimaSync).toLocaleString("es-CO") : "";
  }
  window.addEventListener("online", function () { pintarSync(); sincronizar(); });
  window.addEventListener("offline", pintarSync);

  /* ---------------- Grupos, listas y periodos ---------------- */
  function grupos() {
    var g = {};
    regs("est").forEach(function (r) { g[r.d.grupo] = 1; });
    (S.ajustes.horario || []).forEach(function (h) { if (h.grupo) g[h.grupo] = 1; });
    (S.cuentas || []).forEach(function (c) { if (/^1[01][A-Z0-9]{1,2}$/.test(c.grupo)) g[c.grupo] = 1; });
    return Object.keys(g).sort();
  }
  function lista(grupo) {
    return regs("est", function (d) { return d.grupo === grupo; }).map(function (r) { return Object.assign({ id: r.id }, r.d); })
      .sort(function (a, b) { return (Number(a.no) || 999) - (Number(b.no) || 999) || a.nombre.localeCompare(b.nombre, "es"); });
  }
  function estId(grupo, nombre) { return "est|" + grupo + "|" + hash(nombre); }
  function guardarLista(grupo, estudiantes, fuente) {
    var antes = {}; lista(grupo).forEach(function (e) { antes[e.id] = e; });
    var nuevos = 0;
    estudiantes.forEach(function (e, i) {
      var id = estId(grupo, e.nombre);
      var d = { grupo: grupo, no: String(e.no || (i + 1)), mat: String(e.mat || ""), nombre: e.nombre.replace(/\s+/g, " ").trim(), usuario: e.usuario || (antes[id] && antes[id].usuario) || "", fuente: fuente };
      if (!antes[id]) nuevos++;
      delete antes[id];
      poner(id, "est", d);
    });
    return { nuevos: nuevos, sobran: Object.keys(antes).map(function (k) { return antes[k]; }) };
  }
  function periodoDe(fecha) {
    var p = (S.ajustes.periodos || []).filter(function (x) { return x.desde && x.hasta && fecha >= x.desde && fecha <= x.hasta; })[0];
    return p ? Number(p.n) : 0;
  }
  function rangoPeriodo(n) { var p = (S.ajustes.periodos || []).filter(function (x) { return Number(x.n) === Number(n); })[0]; return p ? { desde: p.desde, hasta: p.hasta } : null; }
  function recursosDe(grupo) { var c = (A.cursos || []).filter(function (x) { return x.id === gradoDe(grupo); })[0]; return c ? c.periodos : []; }

  /* ---------------- Horario: ¿qué clase tengo ahora? ---------------- */
  function claseAhora() {
    var ahora = new Date(), dia = ahora.getDay(), h = hhmm(ahora);
    var deHoy = (S.ajustes.horario || []).filter(function (b) { return Number(b.dia) === dia && b.ini && b.fin && b.grupo; }).sort(function (a, b) { return a.ini < b.ini ? -1 : 1; });
    var en = deHoy.filter(function (b) { return h >= b.ini && h < b.fin; })[0];
    if (en) return { b: en, estado: "ahora" };
    var prox = deHoy.filter(function (b) { return b.ini > h; })[0];
    return prox ? { b: prox, estado: "luego" } : null;
  }

  /* ---------------- Asistencia ---------------- */
  function idSesion(grupo, fecha, bloque) { return "asis|" + grupo + "|" + fecha + "|" + (bloque || "1"); }
  function sesion(grupo, fecha, bloque) { var r = S.reg[idSesion(grupo, fecha, bloque)]; return r ? r.d : null; }
  function marcar(estudiante, valor) {
    var id = idSesion(V.grupo, V.fecha, V.bloque), r = S.reg[id];
    var d = r ? JSON.parse(JSON.stringify(r.d)) : { grupo: V.grupo, fecha: V.fecha, bloque: V.bloque || "1", horas: horasBloque(), marcas: {}, obs: "" };
    if (valor) d.marcas[estudiante] = valor; else delete d.marcas[estudiante];
    resumirSesion(d);
    poner(id, "asis", d);
  }
  function resumirSesion(d) {
    var L = lista(d.grupo), nombre = {}; L.forEach(function (e) { nombre[e.id] = e.nombre; });
    var por = { P: [], A: [], T: [], E: [] };
    Object.keys(d.marcas).forEach(function (k) { if (por[d.marcas[k]] && nombre[k]) por[d.marcas[k]].push(nombre[k]); });
    d.nP = por.P.length + por.T.length; d.ausentes = por.A; d.tarde = por.T; d.excusa = por.E;
  }
  function horasBloque() { var b = (S.ajustes.horario || []).filter(function (x) { return x.ini === V.bloque && x.grupo === V.grupo; })[0]; return b ? Number(b.horas) || 1 : 1; }

  /* ---------------- Participación ---------------- */
  function sumarParticipacion(e, puntos, motivo) {
    var id = "part|" + V.grupo + "|" + V.fecha + "|" + e.id.split("|").pop() + "|" + Date.now().toString(36);
    poner(id, "part", { fecha: V.fecha, grupo: V.grupo, est: e.id, nombre: e.nombre, puntos: puntos, motivo: motivo || "Participación en clase" });
    aviso("⭐ +" + puntos + " para " + primerNombre(e.nombre));
  }
  function participacion(estIdx, desde, hasta) {
    return regs("part", function (d) { return d.est === estIdx && (!desde || d.fecha >= desde) && (!hasta || d.fecha <= hasta); }).reduce(function (s, r) { return s + (Number(r.d.puntos) || 0); }, 0);
  }
  function primerNombre(n) {
    var p = String(n || "").split(" ");
    return p.length >= 3 ? p[p.length - 2] : p[p.length - 1] || n;
  }
  /* En Angela el nombre va «APELLIDOS NOMBRES»: mostramos «Nombre Apellido» para llamar a lista. */
  function nombreCorto(n) {
    var p = String(n || "").split(" ").filter(Boolean);
    if (p.length >= 4) return cap(p[2]) + " " + cap(p[0]);
    if (p.length === 3) return cap(p[2]) + " " + cap(p[0]);
    return p.map(cap).join(" ");
  }
  function cap(w) { w = String(w || "").toLowerCase(); return w.charAt(0).toUpperCase() + w.slice(1); }

  /* ---------------- Avisos cortos ---------------- */
  var tAviso = 0;
  function aviso(t) {
    var el = $("#toast"); if (!el) { el = document.createElement("div"); el.id = "toast"; el.className = "toast"; el.setAttribute("role", "status"); document.body.appendChild(el); }
    el.textContent = t; el.classList.remove("oculto"); clearTimeout(tAviso); tAviso = setTimeout(function () { el.classList.add("oculto"); }, 2600);
  }

  /* =================================================================
     SIN CLAVE NUEVA: el modo clase entra directo. Si en este celular ya
     entraste como profe en el aula, además se copia en tu hoja de Google;
     si no, todo queda guardado en este celular. Los datos de la hoja solo
     se leen con la clave del profe (la revisa el Apps Script).
     ================================================================= */
  function olvidarClave() { try { localStorage.removeItem(CLAVE); sessionStorage.removeItem(CLAVE); } catch (e) { } }
  function salir() { olvidarClave(); location.href = "../"; }

  /* =================================================================
     PANTALLA PRINCIPAL
     ================================================================= */
  var TABS = [["lista", "📋", "Lista"], ["ano", "🗓️", "Mi año"], ["hoy", "📚", "Hoy"], ["tareas", "✅", "Tareas"], ["conv", "🤝", "Convivencia"], ["herr", "🎲", "Herramientas"], ["angela", "📤", "Angela"]];
  function armar() {
    $("#app").innerHTML =
      '<header class="top"><span class="logo">🎌 <i>Modo</i> clase</span><select id="selGrupo" aria-label="Grupo"></select><span class="esp"></span>' +
      '<span id="sync" class="sync"></span><button class="ico" id="bProy" title="Proyectar en el tablero">📽️</button><a class="ico" href="../" title="Volver al aula">🏯</a><button class="ico" id="bAjustes" title="Ajustes">⚙️</button></header>' +
      '<nav class="tabs" role="tablist">' + TABS.map(function (t) { return '<button role="tab" data-tab="' + t[0] + '"><span>' + t[1] + '</span>' + t[2] + '</button>'; }).join("") + '</nav>' +
      '<main><section id="ahora"></section><section id="panel"></section></main>';
    $("#selGrupo").addEventListener("change", function (e) { if (e.target.value === "+") { e.target.value = V.grupo; nuevoGrupo(); return; } V.grupo = e.target.value; V.tarea = ""; pintar(); });
    $(".tabs").addEventListener("click", function (e) { var b = e.target.closest("[data-tab]"); if (b) { V.tab = b.dataset.tab; V.tarea = ""; try { history.replaceState(null, "", "#" + V.tab); } catch (x) { } pintar(); window.scrollTo(0, 0); } });
    $("#bAjustes").addEventListener("click", ajustes);
    $("#sync").addEventListener("click", function () {
      if (!clave()) hoja('<h2>📱 Guardado en este celular</h2><p>Todo lo que haces aquí queda guardado en este celular, aunque no haya internet.</p><p>Para que también se copie en tu hoja de Google (y no se pierda si cambias de celular), abre el aula, toca <b>Soy docente</b> y escribe tu clave del Panel del profe <b>una sola vez</b>. Desde ahí el modo clase entra solo.</p><div class="fila fin"><a class="btn b" href="../">Ir al aula</a><button class="btn" data-cerrar>Entendido</button></div>');
      else sincronizar();
    });
    $("#bProy").addEventListener("click", function () { proyectar("clase"); });
    setInterval(pintarAhora, 30000);
  }
  function pintarGrupos() {
    var gs = grupos(), sel = $("#selGrupo");
    if (!V.grupo) { var a = claseAhora(); V.grupo = (a && a.b.grupo) || S.ajustes.grupoInicial || gs[0] || ""; if (a && a.estado === "ahora") V.bloque = a.b.ini; }
    if (V.grupo && gs.indexOf(V.grupo) < 0) gs.push(V.grupo);
    sel.innerHTML = (gs.length ? "" : '<option value="">Sin grupos</option>') + gs.map(function (g) { return '<option' + (g === V.grupo ? " selected" : "") + '>' + esc(g) + '</option>'; }).join("") + '<option value="+">+ Grupo</option>';
  }
  function nuevoGrupo() {
    hoja('<h2>Agregar un grupo</h2><label class="campo" for="ng">Nombre del grupo</label><input class="t" id="ng" maxlength="4" placeholder="10B" style="text-transform:uppercase"><p class="nota">Empieza por el grado: 10A, 10B, 11A…</p><div class="fila fin"><button class="btn" id="okG">Agregar</button></div>');
    $("#okG").onclick = function () {
      var g = $("#ng").value.toUpperCase().replace(/[^0-9A-Z]/g, "");
      if (!/^1[01][A-Z0-9]{1,2}$/.test(g)) { aviso("Escribe un grupo como 10B u 11A."); return; }
      V.grupo = g; cerrarHoja(); pintar();
    };
  }
  function pintarAhora() {
    var el = $("#ahora"); if (!el) return;
    var a = claseAhora(), ses = V.grupo ? sesion(V.grupo, V.fecha, V.bloque || "1") : null, L = V.grupo ? lista(V.grupo) : [];
    var marcados = ses ? Object.keys(ses.marcas).length : 0, aus = ses ? ses.ausentes.length + ses.excusa.length : 0;
    var txt = a ? (a.estado === "ahora" ? "Ahora: <b>" + esc(a.b.grupo) + "</b> · " + a.b.ini + "–" + a.b.fin : "Próxima: <b>" + esc(a.b.grupo) + "</b> a las " + a.b.ini) : (S.ajustes.horario && S.ajustes.horario.length ? "No tienes más clases hoy en tu horario." : "Pon tu horario en ⚙️ y el modo clase abrirá solo el grupo de cada hora.");
    var p = periodoDe(V.fecha);
    el.innerHTML = '<div class="ahora"><span class="reloj">' + hhmm() + '</span><span class="meta">' + txt + '<span class="fase">' + esc(V.grupo || "Elige un grupo") + ' · ' + esc(fechaLarga(V.fecha)) + (p ? " · Periodo " + p : "") +
      (L.length ? " · Lista: " + marcados + " de " + L.length + (aus ? " · " + aus + " ausentes" : "") : "") + '</span></span>' +
      (a && a.b.grupo !== V.grupo ? '<button class="btn b s" id="irAhora">Ir a ' + esc(a.b.grupo) + '</button>' : "") + '</div>';
    var b = $("#irAhora"); if (b) b.onclick = function () { V.grupo = a.b.grupo; V.bloque = a.estado === "ahora" ? a.b.ini : V.bloque; pintar(); };
  }
  function pintar() {
    pintarGrupos(); pintarAhora(); pintarSync();
    $$(".tabs [data-tab]").forEach(function (b) { b.setAttribute("aria-selected", b.dataset.tab === V.tab); });
    $("#panel").onclick = null;
    var f = { lista: vLista, ano: vAno, hoy: vHoy, tareas: vTareas, conv: vConv, herr: vHerr, angela: vAngela }[V.tab];
    if (!V.grupo && V.tab !== "herr") { $("#panel").innerHTML = '<div class="card"><h2>Empecemos</h2><p>Agrega tu primer grupo con el selector de arriba (<b>+ Grupo</b>) y luego carga su lista desde la planilla de Angela.</p><button class="btn" id="pg">+ Agregar un grupo</button></div>'; $("#pg").onclick = nuevoGrupo; return; }
    f();
  }

  /* =================================================================
     📋 LISTA Y ASISTENCIA
     ================================================================= */
  function vLista() {
    var L = lista(V.grupo), ses = sesion(V.grupo, V.fecha, V.bloque || "1") || { marcas: {}, obs: "" };
    if (!L.length) { $("#panel").innerHTML = sinLista(); conectarSinLista(); return; }
    var c = { P: 0, A: 0, T: 0, E: 0, N: 0 }; L.forEach(function (e) { c[ses.marcas[e.id] || "N"]++; });
    var bloques = (S.ajustes.horario || []).filter(function (b) { return b.grupo === V.grupo; }).map(function (b) { return b.ini; }).filter(function (x, i, a) { return a.indexOf(x) === i; });
    var partHoy = {}; regs("part", function (d) { return d.grupo === V.grupo && d.fecha === V.fecha; }).forEach(function (r) { partHoy[r.d.est] = (partHoy[r.d.est] || 0) + (Number(r.d.puntos) || 0); });
    $("#panel").innerHTML = '<div class="grid2"><div class="card"><div class="fila" style="justify-content:space-between"><h2>📋 Llamar a lista · ' + esc(V.grupo) + '</h2>' +
      '<div class="fila"><input class="t" type="date" id="fFecha" value="' + V.fecha + '" style="width:auto;min-height:40px">' +
      (bloques.length > 1 ? '<select class="t" id="fBloque" style="width:auto;min-height:40px">' + bloques.map(function (b) { return '<option' + (b === V.bloque ? " selected" : "") + '>' + b + '</option>'; }).join("") + '</select>' : "") + '</div></div>' +
      '<div class="chips" style="margin:6px 0 10px"><span class="chip P">✓ ' + c.P + ' presentes</span><span class="chip A">✗ ' + c.A + ' ausentes</span><span class="chip T">⏰ ' + c.T + ' tarde</span><span class="chip E">📄 ' + c.E + ' con excusa</span>' + (c.N ? '<span class="chip N">' + c.N + ' sin marcar</span>' : "") + '</div>' +
      '<div class="fila" style="margin-bottom:8px">' + (c.N ? '<button class="btn v" id="todosP">✅ Marcar a los ' + c.N + ' que faltan como presentes</button>' : '<span class="ok">✔ Lista completa. Quedó guardada.</span>') + '</div>' +
      '<ul class="lista">' + L.map(function (e) {
        var m = ses.marcas[e.id] || "";
        return '<li><span class="no">' + esc(e.no) + '</span><button class="nom" data-ficha="' + esc(e.id) + '">' + esc(e.nombre) + '<small>' + esc(nombreCorto(e.nombre)) + '</small></button>' +
          '<button class="estrella" data-estrella="' + esc(e.id) + '" title="Sumar participación">⭐' + (partHoy[e.id] ? partHoy[e.id] : "") + '</button>' +
          '<button class="est ' + m + '" data-marca="' + esc(e.id) + '" aria-label="Asistencia de ' + esc(e.nombre) + ': ' + (EST[m] || "sin marcar") + '">' + (m || "—") + '</button></li>';
      }).join("") + '</ul><p class="leyenda">Toca el cuadro de la derecha para cambiar: <b>P</b> presente → <b>A</b> ausente → <b>T</b> tarde → <b>E</b> excusa. Toca el nombre para ver su ficha. ⭐ suma participación.</p>' +
      '<label class="campo" for="obsS">Observación de la clase (opcional)</label><textarea class="t" id="obsS" placeholder="Ej.: salida pedagógica de 3 estudiantes a las 9:00">' + esc(ses.obs || "") + '</textarea></div>' +
      '<div>' + panelResumenHoy() + '</div></div>';
    $("#fFecha").onchange = function (e) { V.fecha = e.target.value || hoyISO(); pintar(); };
    var fb = $("#fBloque"); if (fb) fb.onchange = function (e) { V.bloque = e.target.value; pintar(); };
    var tp = $("#todosP"); if (tp) tp.onclick = function () {
      var id = idSesion(V.grupo, V.fecha, V.bloque || "1"), r = S.reg[id];
      var d = r ? JSON.parse(JSON.stringify(r.d)) : { grupo: V.grupo, fecha: V.fecha, bloque: V.bloque || "1", horas: horasBloque(), marcas: {}, obs: "" };
      L.forEach(function (e) { if (!d.marcas[e.id]) d.marcas[e.id] = "P"; }); resumirSesion(d); poner(id, "asis", d); pintar(); aviso("Lista completa ✔");
    };
    $(".lista").addEventListener("click", function (e) {
      var m = e.target.closest("[data-marca]"), f = e.target.closest("[data-ficha]"), s = e.target.closest("[data-estrella]");
      if (m) { var ord = ["", "P", "A", "T", "E"], act = (sesion(V.grupo, V.fecha, V.bloque || "1") || { marcas: {} }).marcas[m.dataset.marca] || ""; var sig = ord[(ord.indexOf(act) + 1) % ord.length] || "P"; if (act === "E") sig = "P"; marcar(m.dataset.marca, sig); m.className = "est " + sig; m.textContent = sig; actualizarChips(); pintarAhora(); }
      if (f) ficha(f.dataset.ficha);
      if (s) { var est = lista(V.grupo).filter(function (x) { return x.id === s.dataset.estrella; })[0]; if (est) { sumarParticipacion(est, 1); s.textContent = "⭐" + (Number(s.textContent.replace(/\D/g, "")) + 1); } }
    });
    var t = 0; $("#obsS").addEventListener("input", function (e) { clearTimeout(t); var v = e.target.value; t = setTimeout(function () { var id = idSesion(V.grupo, V.fecha, V.bloque || "1"), r = S.reg[id]; var d = r ? JSON.parse(JSON.stringify(r.d)) : { grupo: V.grupo, fecha: V.fecha, bloque: V.bloque || "1", horas: horasBloque(), marcas: {} }; d.obs = v.slice(0, 600); resumirSesion(d); poner(id, "asis", d); }, 700); });
    conectarResumenHoy();
  }
  function actualizarChips() {
    var L = lista(V.grupo), ses = sesion(V.grupo, V.fecha, V.bloque || "1") || { marcas: {} }, c = { P: 0, A: 0, T: 0, E: 0, N: 0 };
    L.forEach(function (e) { c[ses.marcas[e.id] || "N"]++; });
    var ch = $(".chips"); if (ch) ch.innerHTML = '<span class="chip P">✓ ' + c.P + ' presentes</span><span class="chip A">✗ ' + c.A + ' ausentes</span><span class="chip T">⏰ ' + c.T + ' tarde</span><span class="chip E">📄 ' + c.E + ' con excusa</span>' + (c.N ? '<span class="chip N">' + c.N + ' sin marcar</span>' : "");
  }
  function panelResumenHoy() {
    var plan = S.reg["plan|" + V.grupo + "|" + V.fecha], tareas = regs("tarea", function (d) { return d.grupo === V.grupo && d.entrega && d.entrega >= V.fecha; }).sort(function (a, b) { return a.d.entrega < b.d.entrega ? -1 : 1; });
    var conv = regs("conv", function (d) { return d.grupo === V.grupo && d.acta && !d.actaHecha; });
    return '<div class="card"><h2>🗓️ Esta clase</h2>' + (plan ? '<p><b>' + esc(plan.d.tema || "Sin tema") + '</b>' + (plan.d.pregunta ? '<br><span class="nota">❓ ' + esc(plan.d.pregunta) + '</span>' : "") + '</p><div class="fila"><button class="btn c s" data-ir="hoy">Ver el plan</button><button class="btn s" data-proy="clase">📽️ Proyectar</button></div>'
      : '<p class="nota">Todavía no hay plan para hoy.</p><button class="btn s" data-ir="hoy">📚 Preparar la clase de hoy</button>') +
      '<h3>✅ Tareas por entregar</h3>' + (tareas.length ? '<ul style="margin:0;padding-left:18px">' + tareas.slice(0, 4).map(function (t) { return '<li>' + esc(t.d.titulo) + ' · <span class="nota">' + esc(fechaLarga(t.d.entrega)) + '</span></li>'; }).join("") + '</ul>' : '<p class="nota">Ninguna pendiente.</p>') +
      (conv.length ? '<div class="alerta amarilla">🤝 ' + conv.length + ' anotación(es) de convivencia esperan su acta. <a href="#" data-ir="conv">Ver</a></div>' : "") +
      '<h3>🎲 Rápido</h3><div class="fila"><button class="btn s" data-herr="ruleta">🎲 ¿Quién responde?</button><button class="btn s" data-herr="timer">⏱️ Temporizador</button><button class="btn s" data-herr="pregunta">💭 Pregunta</button></div></div>';
  }
  function conectarResumenHoy() {
    $$("[data-ir]").forEach(function (b) { b.onclick = function (e) { e.preventDefault(); V.tab = b.dataset.ir; pintar(); }; });
    $$("[data-proy]").forEach(function (b) { b.onclick = function () { proyectar(b.dataset.proy); }; });
    $$("[data-herr]").forEach(function (b) { b.onclick = function () { V.tab = "herr"; pintar(); var c = $("#h-" + b.dataset.herr); if (c) c.scrollIntoView({ behavior: "smooth" }); if (b.dataset.herr === "ruleta") girar(); }; });
  }
  function sinLista() {
    var cs = (S.cuentas || []).filter(function (c) { return c.grupo === V.grupo && c.estado !== "bloqueado"; });
    return '<div class="card"><h2>📋 ' + esc(V.grupo) + ' todavía no tiene lista</h2><p>Elige cómo traerla. Solo se hace una vez por grupo.</p>' +
      '<h3>1. Desde la planilla de Angela (recomendado)</h3><p class="nota">Descarga de Angela la planilla de calificaciones de Filosofía de este grupo (archivo .xlsx) y elígela aquí. El archivo se lee en este celular; no se sube a ningún lado.</p><input type="file" id="fPlan" accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" class="t">' +
      (cs.length ? '<h3>2. Con las cuentas del aula</h3><p class="nota">' + cs.length + ' estudiantes de ' + esc(V.grupo) + ' ya crearon su cuenta.</p><button class="btn c" id="deCuentas">Usar las ' + cs.length + ' cuentas</button>' : "") +
      '<h3>' + (cs.length ? "3" : "2") + '. Pegar o escribir los nombres</h3><p class="nota">Un estudiante por línea, como en Angela: apellidos y nombres.</p><textarea class="t" id="pegar" placeholder="ACOSTA PÉREZ ANA MARÍA&#10;BARRIOS DÍAZ LUIS CARLOS"></textarea><div class="fila fin" style="margin-top:8px"><button class="btn" id="dePegar">Guardar lista</button></div></div>';
  }
  function conectarSinLista() {
    $("#fPlan").onchange = function (e) { if (e.target.files[0]) cargarPlanilla(e.target.files[0], V.grupo); };
    var dc = $("#deCuentas"); if (dc) dc.onclick = function () {
      var cs = (S.cuentas || []).filter(function (c) { return c.grupo === V.grupo && c.estado !== "bloqueado"; }).sort(function (a, b) { return a.nombre.localeCompare(b.nombre, "es"); });
      guardarLista(V.grupo, cs.map(function (c, i) { return { no: i + 1, nombre: c.nombre, usuario: c.usuario }; }), "cuentas del aula"); aviso("Lista guardada ✔"); pintar();
    };
    $("#dePegar").onclick = function () {
      var ns = $("#pegar").value.split(/\n/).map(function (x) { return x.replace(/^\s*\d+[.)\-\s]+/, "").replace(/\t+/g, " ").trim(); }).filter(function (x) { return x.length >= 5; });
      if (!ns.length) { aviso("Escribe al menos un nombre."); return; }
      guardarLista(V.grupo, ns.map(function (n, i) { return { no: i + 1, nombre: n.toUpperCase() }; }), "escrita a mano"); aviso("Lista guardada ✔"); pintar();
    };
  }
  function cargarPlanilla(archivo, grupo, despues) {
    aviso("Leyendo la planilla…");
    window.PLANILLA.leer(archivo).then(function (r) {
      if (!r.estudiantes.length) { hoja('<h2>No encontré estudiantes</h2><p>Revisé la hoja «' + esc(r.hoja) + '» y no vi nombres desde la fila ' + r.estructura.inicio + '. ¿Es la planilla de calificaciones de Angela?</p><div class="fila fin"><button class="btn" data-cerrar>Entendido</button></div>'); return; }
      var otro = r.grupo && r.grupo !== grupo;
      hoja('<h2>Lista de ' + esc(grupo) + '</h2>' + (otro ? '<div class="alerta amarilla">La planilla parece ser del grupo <b>' + esc(r.grupo) + '</b>, no de ' + esc(grupo) + '. Revisa antes de guardar.</div>' : "") +
        (r.esCalificaciones ? "" : '<div class="alerta amarilla">No hay una hoja llamada «Calificaciones»; leí «' + esc(r.hoja) + '».</div>') +
        '<p>Encontré <b>' + r.estudiantes.length + ' estudiantes</b>:</p><div style="max-height:40vh;overflow:auto"><table class="tabla"><tr><th>N.º</th><th>Nombre</th></tr>' +
        r.estudiantes.map(function (e) { return '<tr><td>' + esc(e.no) + '</td><td>' + esc(e.nombre) + '</td></tr>'; }).join("") + '</table></div>' +
        '<div class="fila fin" style="margin-top:12px"><button class="btn b" data-cerrar>Cancelar</button><button class="btn v" id="okLista">Guardar esta lista</button></div>');
      $("#okLista").onclick = function () {
        var res = guardarLista(grupo, r.estudiantes, "planilla de Angela");
        cerrarHoja(); aviso("Lista de " + grupo + " guardada ✔ (" + r.estudiantes.length + ")");
        if (res.sobran.length) hoja('<h2>Revisa estos nombres</h2><p>Ya estaban en tu lista de ' + esc(grupo) + ' pero no aparecen en la planilla nueva (¿retiros o cambios de nombre?):</p><ul>' + res.sobran.map(function (e) { return '<li>' + esc(e.nombre) + '</li>'; }).join("") + '</ul><div class="fila fin"><button class="btn b" data-cerrar>Dejarlos</button><button class="btn r" id="quitarSobran">Quitarlos de la lista</button></div>'),
          $("#quitarSobran").onclick = function () { res.sobran.forEach(function (e) { quitar(e.id); }); cerrarHoja(); pintar(); };
        pintar(); if (despues) despues();
      };
    }).catch(function (e) {
      hoja('<h2>No pude leer ese archivo</h2><p>' + (e && e.message === "xls" ? "Es un Excel antiguo (.xls). Ábrelo en Excel o en Google Hojas y guárdalo como <b>.xlsx</b>; luego elígelo de nuevo." : "Asegúrate de que sea la planilla de Angela en formato <b>.xlsx</b>.") + '</p><div class="fila fin"><button class="btn" data-cerrar>Entendido</button></div>');
    });
  }

  /* ---------------- Ficha del estudiante ---------------- */
  function ficha(id) {
    var e = lista(V.grupo).filter(function (x) { return x.id === id; })[0]; if (!e) return;
    var p = periodoDe(V.fecha), rg = p ? rangoPeriodo(p) : null, desde = rg ? rg.desde : "", hasta = rg ? rg.hasta : "";
    var c = conteoAsistencia(V.grupo, desde, hasta)[id] || { P: 0, A: 0, T: 0, E: 0, clases: 0 };
    var ents = regs("ent", function (d) { return d.est === id; }), tars = regs("tarea", function (d) { return d.grupo === V.grupo; });
    var conv = regs("conv", function (d) { return d.est === id; }).sort(function (a, b) { return a.d.fecha < b.d.fecha ? 1 : -1; });
    var av = avanceDe(e), ses = sesion(V.grupo, V.fecha, V.bloque || "1") || { marcas: {} }, m = ses.marcas[id] || "";
    hoja('<button class="btn b s cerrar" data-cerrar>✕</button><h2>' + esc(e.nombre) + '</h2><p class="nota">N.º ' + esc(e.no) + ' · ' + esc(V.grupo) + (e.mat ? ' · Matrícula ' + esc(e.mat) : "") + (rg ? ' · Periodo ' + p : "") + '</p>' +
      '<div class="seg" role="group" aria-label="Asistencia de hoy">' + ["P", "A", "T", "E"].map(function (k) { return '<button class="' + k + '" data-m="' + k + '" aria-pressed="' + (m === k) + '">' + k + '</button>'; }).join("") + '</div> <span class="nota">' + (EST[m] || "Sin marcar hoy") + '</span>' +
      '<div class="cifras"><div class="cifra"><b>' + c.A + '</b><span>ausencias</span></div><div class="cifra"><b>' + c.E + '</b><span>con excusa</span></div><div class="cifra"><b>' + c.T + '</b><span>tarde</span></div><div class="cifra"><b>' + participacion(id, desde, hasta) + '</b><span>⭐ participación</span></div><div class="cifra"><b>' + ents.filter(function (x) { return x.d.estado !== "No"; }).length + '/' + tars.length + '</b><span>tareas</span></div></div>' +
      '<div class="fila"><button class="btn" id="fP">⭐ +1 participación</button><button class="btn c" id="fC">🤝 Anotar convivencia</button></div>' +
      (av ? '<h3>📱 Avance en las apps</h3><p class="nota">' + av.xp + ' XP · ' + av.estaciones + ' estaciones superadas</p><div class="chips">' + Object.keys(av.apps).map(function (k) { return '<span class="chip">' + esc(k) + ': ' + esc(av.apps[k]) + '</span>'; }).join("") + '</div>' : '<p class="nota">📱 Aún no hay avance de apps con este nombre. Llega cuando el estudiante entra al aula con su cuenta.</p>') +
      (ents.length ? '<h3>✅ Notas de tareas</h3><table class="tabla">' + ents.map(function (x) { return '<tr><td>' + esc(x.d.tarea) + '</td><td>' + esc(x.d.estado === "No" ? "No entregó" : x.d.estado === "T" ? "Tarde" : "Entregó") + '</td><td><b>' + esc(x.d.nota || "") + '</b></td></tr>'; }).join("") + '</table>' : "") +
      (conv.length ? '<h3>🤝 Convivencia</h3><ul style="padding-left:18px;margin:0">' + conv.map(function (x) { return '<li><b>' + esc(x.d.tipo) + '</b> · ' + esc(x.d.fecha) + ': ' + esc(x.d.descripcion) + '</li>'; }).join("") + '</ul>' : ""));
    $$("[data-m]").forEach(function (b) { b.onclick = function () { marcar(id, b.dataset.m); cerrarHoja(); pintar(); }; });
    $("#fP").onclick = function () { sumarParticipacion(e, 1); cerrarHoja(); pintar(); };
    $("#fC").onclick = function () { cerrarHoja(); V.tab = "conv"; pintar(); var s = $("#cEst"); if (s) { s.value = id; s.dispatchEvent(new Event("change")); } };
  }
  function avanceDe(e) {
    var n = norm(e.nombre), t = n.split(" ").sort().join(" ");
    return (S.avance || []).filter(function (a) { return (e.usuario && a.usuario === e.usuario) || (a.grupo === V.grupo && (norm(a.nombre) === n || norm(a.nombre).split(" ").sort().join(" ") === t)); })[0] || null;
  }
  function conteoAsistencia(grupo, desde, hasta, porHoras) {
    var out = {};
    regs("asis", function (d) { return d.grupo === grupo && (!desde || d.fecha >= desde) && (!hasta || d.fecha <= hasta); }).forEach(function (r) {
      var peso = porHoras ? (Number(r.d.horas) || 1) : 1;
      Object.keys(r.d.marcas || {}).forEach(function (k) { var o = out[k] = out[k] || { P: 0, A: 0, T: 0, E: 0, clases: 0 }; o[r.d.marcas[k]] += peso; o.clases += peso; });
    });
    return out;
  }

  /* =================================================================
     📚 HOY: PLAN DE LA CLASE
     ================================================================= */
  var PREGUNTAS = {
    "10": {
      1: ["¿Por qué existe algo en vez de nada?", "Si todo cambia, ¿sigues siendo la misma persona que eras a los 5 años?", "¿Es posible saber que no sabemos nada?", "¿Qué es más real: lo que ves o lo que piensas?", "¿Se puede ser feliz sin depender de nada externo?"],
      2: ["¿Puede la razón demostrar lo que la fe cree?", "Si un algoritmo decide por ti, ¿sigues siendo libre?", "¿Hay derechos que ninguna ley puede quitar?", "¿Qué hace digna a una persona?", "¿Existe el bien aunque nadie lo vea?"],
      3: ["¿Cómo sabes que no estás soñando ahora mismo?", "¿Todo lo que sabes viene de tus sentidos?", "¿Por qué obedecemos las leyes?", "¿Qué significa pensar por uno mismo?", "¿Un pueblo puede equivocarse al votar?"]
    },
    "11": {
      1: ["¿Atreverse a pensar puede traer problemas?", "¿La historia avanza hacia algo mejor?", "¿Qué te hace creer lo que crees?", "¿Es posible no tener máscaras sociales?", "¿Quién decide lo que es normal?"],
      2: ["¿Está bien sacrificar a uno para salvar a cinco?", "¿Eres responsable de lo que haces con tu libertad?", "¿Las palabras cambian la realidad?", "¿Un emoji dice más que una frase?", "¿La vida tiene sentido o se lo damos nosotros?"],
      3: ["¿Quién se beneficia de que pensemos igual?", "¿Qué saberes de nuestros pueblos ancestrales olvidamos?", "¿Puede la tecnología ser neutral?", "¿Qué es lo que vale la pena defender?", "¿Qué le preguntarías a un filósofo si lo tuvieras enfrente?"]
    }
  };
  function preguntaAzar(grupo, periodo) {
    var g = PREGUNTAS[gradoDe(grupo)] || PREGUNTAS["10"], lista = g[periodo] || g[1].concat(g[2], g[3]);
    return lista[Math.floor(Math.random() * lista.length)];
  }
  /* =================================================================
     📅 PLAN ANUAL 2027 (malla del Ecosistema): semana, sesión y plan del día
     ================================================================= */
  var PL = window.PLAN2027 || null;
  function lunesISO(iso) { var p = iso.split("-"), d = new Date(+p[0], +p[1] - 1, +p[2]); d.setDate(d.getDate() - (d.getDay() + 6) % 7); return hoyISO(d); }
  function semanasEntre(a, b) { var pa = lunesISO(a).split("-"), pb = lunesISO(b).split("-"); return Math.round((new Date(+pb[0], +pb[1] - 1, +pb[2]) - new Date(+pa[0], +pa[1] - 1, +pa[2])) / 6048e5); }
  /* { n, fuente } o null si ese día no hay clase según el calendario 2027 (Resolución 5140 de 2026) */
  function semanaDe(grupo, fecha) {
    if (!PL || !grupo) return null;
    var n = PL.semanaDe(fecha, S.ajustes, grupo);
    return n ? { n: n, fuente: PL.calendarioListo(S.ajustes) ? "calendario" : "oficial" } : null;
  }
  /* Qué sesiones de la semana (1, 2, 3) son las de esta clase, según tu horario o según las clases ya planeadas esta semana. */
  function sesionesDe(grupo, fecha, bloque) {
    var p = fecha.split("-"), dia = new Date(+p[0], +p[1] - 1, +p[2]).getDay();
    var bs = (S.ajustes.horario || []).filter(function (b) { return b.grupo === grupo && b.ini; }).sort(function (a, b) { return (a.dia - b.dia) || (a.ini < b.ini ? -1 : 1); });
    var hoyB = bs.filter(function (b) { return Number(b.dia) === dia; });
    if (hoyB.length) {
      var este = hoyB.filter(function (b) { return b.ini === bloque; })[0] || hoyB[0], antes = 0;
      for (var i = 0; i < bs.length && bs[i] !== este; i++) antes += Number(bs[i].horas) || 1;
      var out = []; for (var k = 0; k < (Number(este.horas) || 1); k++) if (antes + k + 1 <= 3) out.push(antes + k + 1);
      return out.length ? out : [3];
    }
    var lun = lunesISO(fecha), ya = regs("plan", function (d) { return d.grupo === grupo && d.fecha >= lun && d.fecha < fecha; }).length;
    return [Math.min(3, ya + 1)];
  }
  var FIJO = {};   /* semana o sesión elegidas a mano para un grupo y fecha, antes de guardar */
  function recursoApp(grupo, app) {
    if (!app) return [];
    var r = recursosDe(grupo).reduce(function (a, p) { return a.concat(p.recursos); }, []).filter(function (x) { return norm(x.nombre) === norm(app); })[0];
    return r ? [{ nombre: r.nombre, url: r.url }] : [];
  }
  function planMalla(grupo, fecha, sem, ses) {
    if (!PL) return null;
    var m = PL.planDelDia(grupo, sem, ses); if (!m) return null;
    return { grupo: grupo, fecha: fecha, periodo: m.periodo, tema: m.tema, proposito: m.proposito, pregunta: m.pregunta, momentos: m.momentos,
      recursos: recursoApp(grupo, m.app), publicado: false, cierre: "", semana: sem, sesiones: ses, unidad: m.unidad, malla: true };
  }
  function planActual() {
    var id = "plan|" + V.grupo + "|" + V.fecha, r = S.reg[id];
    if (r) return JSON.parse(JSON.stringify(r.d));
    var fijo = FIJO[V.grupo + "|" + V.fecha], sem = fijo ? { n: fijo.sem, fuente: "mano" } : semanaDe(V.grupo, V.fecha);
    var ses = fijo && fijo.ses ? fijo.ses : sesionesDe(V.grupo, V.fecha, V.bloque);
    var m = sem ? planMalla(V.grupo, V.fecha, sem.n, ses) : null;
    if (m) { m.fuenteSemana = sem.fuente; return m; }
    return { grupo: V.grupo, fecha: V.fecha, periodo: periodoDe(V.fecha) || 1, tema: "", proposito: "", pregunta: "", momentos: [{ nombre: "Inicio", min: 10, texto: "" }, { nombre: "Desarrollo", min: 30, texto: "" }, { nombre: "Cierre", min: 10, texto: "" }], recursos: [], publicado: false, cierre: "" };
  }
  var FUENTE = { calendario: "según las fechas de tus periodos y el calendario 2027", oficial: "según el calendario 2027 (Resolución 5140 de 2026)", mano: "elegida por ti" };
  function cajaMalla(p) {
    if (!PL || !V.grupo) return "";
    var g = gradoDe(V.grupo), sem = p.semana || (semanaDe(V.grupo, V.fecha) || {}).n, u = sem ? PL.unidad(g, sem) : null;
    var fuera = !p.semana && !semanaDe(V.grupo, V.fecha);
    var ses = p.sesiones || sesionesDe(V.grupo, V.fecha, V.bloque), sesTxt = ses.join("-");
    var opS = ["1", "2", "3", "1-2", "2-3"]; if (opS.indexOf(sesTxt) < 0) opS.push(sesTxt);
    return '<div class="malla"><div class="fila" style="justify-content:space-between"><b>📅 Plan anual 2027</b>' + (p.malla ? '<span class="chip P">Tomado de la malla</span>' : (p.semana ? '<span class="chip">Ajustado por ti</span>' : "")) + '</div>' +
      (fuera ? '<p class="nota">📌 ' + esc(PL.estadoFecha(V.fecha, S.ajustes).texto) + '. Si vas a preparar una clase, elige la semana a mano.</p>' : "") +
      '<div class="fila"><label class="nota">Semana <select class="t mini" id="pSem">' + (fuera ? '<option value="">—</option>' : "") + Array.apply(null, Array(40)).map(function (x, i) { return '<option' + (sem === i + 1 && !fuera ? " selected" : "") + '>' + (i + 1) + '</option>'; }).join("") + '</select> de 40</label>' +
      '<label class="nota">Sesión <select class="t mini" id="pSes">' + opS.map(function (o) { return '<option' + (o === sesTxt ? " selected" : "") + '>' + o + '</option>'; }).join("") + '</select> de 3</label></div>' +
      (u ? '<p style="margin:6px 0 2px"><b>Unidad ' + u.u + ':</b> ' + esc(u.titulo) + (u.app ? ' · <span class="chip">📱 ' + esc(u.app) + (u.casilla ? " → " + esc(u.casilla) : "") + '</span>' : (u.casilla ? ' · <span class="chip">' + esc(u.casilla) + '</span>' : "")) + '</p>' +
        '<p class="nota" style="margin:2px 0">' + (p.fuenteSemana ? esc(FUENTE[p.fuenteSemana] || "") + ". " : "") + 'Evidencia: ' + esc(u.evidencia) + '. Competencia ICFES: ' + esc(u.icfes) + '.</p>' : "") +
      '<div class="fila"><button type="button" class="btn s" id="pMalla">🔄 Llenar con la malla</button>' + (u ? '<a class="btn s b" target="_blank" rel="noopener" href="plan-clase.html?g=' + g + '&u=' + u.u + '">🖨️ Plan de clase de la unidad</a>' : "") + '<button type="button" class="btn s b" id="pAno">🗓️ Ver el año</button></div></div>';
  }
  function conectarMalla(leer) {
    function elegir() {
      var sem = Number($("#pSem").value), ses = $("#pSes").value.split("-").map(Number); if (!sem) return;
      var id = "plan|" + V.grupo + "|" + V.fecha;
      if (S.reg[id]) {
        if (!confirm("¿Cambiar el plan de hoy por el de la semana " + sem + ", sesión " + ses.join(" y ") + ", de la malla? Lo que escribiste en este plan se reemplaza.")) { pintar(); return; }
        var q = planMalla(V.grupo, V.fecha, sem, ses), viejo = S.reg[id].d; q.publicado = viejo.publicado; q.cierre = viejo.cierre; poner(id, "plan", q); aviso("Plan de la semana " + sem + " ✔");
      } else FIJO[V.grupo + "|" + V.fecha] = { sem: sem, ses: ses };
      pintar();
    }
    var a = $("#pSem"), b = $("#pSes"); if (a) a.onchange = elegir; if (b) b.onchange = elegir;
    var m = $("#pMalla"); if (m) m.onclick = function () {
      var sem = Number($("#pSem").value), ses = $("#pSes").value.split("-").map(Number); if (!sem) { aviso("Elige primero la semana."); return; }
      var id = "plan|" + V.grupo + "|" + V.fecha;
      if (S.reg[id] && !confirm("Esto reemplaza lo que escribiste en el plan de hoy por el de la malla. ¿Seguir?")) return;
      var q = planMalla(V.grupo, V.fecha, sem, ses), viejo = S.reg[id] ? S.reg[id].d : {}; q.publicado = !!viejo.publicado; q.cierre = viejo.cierre || "";
      poner(id, "plan", q); aviso("Plan lleno con la malla ✔"); pintar();
    };
    var y = $("#pAno"); if (y) y.onclick = function () { V.tab = "ano"; pintar(); };
  }

  /* =================================================================
     🗓️ MI AÑO: todo el plan anual en orden, semana por semana
     ================================================================= */
  function vAno() {
    if (!PL) { $("#panel").innerHTML = '<div class="card"><p>No se pudo cargar el plan anual.</p></div>'; return; }
    var g = gradoDe(V.grupo), G = PL.grado(g);
    if (!G) { $("#panel").innerHTML = '<div class="card"><h2>🗓️ Mi año</h2><p class="nota">El plan anual es de Filosofía 10.º y 11.º. Elige un grupo de 10 u 11 arriba.</p></div>'; return; }
    var cal = PL.calendarioListo(S.ajustes), act = semanaDe(V.grupo, hoyISO()), actN = act ? act.n : 0;
    var dadas = {}; regs("plan", function (d) { return d.grupo === V.grupo && d.semana; }).forEach(function (r) { dadas[r.d.semana] = (dadas[r.d.semana] || 0) + 1; });
    var tareas = regs("tarea", function (d) { return d.grupo === V.grupo && d.entrega; });
    var html = '<div class="card"><div class="fila" style="justify-content:space-between"><h2 style="margin:0">🗓️ Mi año con ' + esc(V.grupo) + '</h2><span class="nota">' + esc(G.titulo) + '</span></div>' +
      '<p class="nota">📅 Fechas del calendario académico 2027 (Resolución 5140 de 2026 de la Secretaría de Educación del Atlántico): 40 semanas de clase del 1 de febrero al 5 de diciembre, sin clase en Semana Santa (22 al 28 de marzo), del 28 de junio al 11 de julio y del 11 al 17 de octubre.</p>' +
      (cal ? '<p class="nota">Las semanas cuentan desde las fechas de tus periodos en ⚙️ Ajustes.</p>' : '<div class="alerta">📌 La resolución fija semestres, no los 3 periodos del SIEE. Cuando el colegio fije las fechas de los periodos, ponlas en ⚙️ Ajustes. Mientras tanto, las semanas siguen el calendario oficial y los periodos son los de la malla (semanas 1-13, 14-26 y 27-40).</div>') +
      '<p class="nota">Fuente: ' + esc(PL.fuente) + '. Las actividades de cada momento y los retos de lectura son una propuesta para ajustar.</p></div>';
    G.periodos.forEach(function (per) {
      html += '<div class="card periodo"><h2>Periodo ' + per.n + ' · ' + esc(per.titulo) + '</h2><p class="nota">❓ ' + esc(per.pregunta) + ' · semanas ' + per.desde + '-' + per.hasta + '</p>' +
        '<a class="btn s b" target="_blank" rel="noopener" href="plan-clase.html?g=' + g + '&p=' + per.n + '">🖨️ Planes de clase del periodo</a><ol class="semanas">';
      for (var w = per.desde; w <= per.hasta; w++) {
        var u = PL.unidad(g, w), lun = PL.lunesDeSemana(w, S.ajustes, g), primera = u && u.s[0] === w;
        var tw = lun ? tareas.filter(function (t) { return t.d.entrega >= lun && t.d.entrega <= hoyISO(new Date(new Date(lun + "T12:00").getTime() + 6 * 864e5)); }) : [];
        html += (primera ? '<li class="unidad"><b>Unidad ' + u.u + ': ' + esc(u.titulo) + '</b>' + (u.app ? ' <span class="chip">📱 ' + esc(u.app) + '</span>' : "") + (u.casilla ? ' <span class="chip N">' + esc(u.casilla) + '</span>' : "") + '<br><span class="nota">' + esc(u.pregunta) + ' · Evidencia: ' + esc(u.evidencia) + '</span> <a target="_blank" rel="noopener" href="plan-clase.html?g=' + g + '&u=' + u.u + '">🖨️ plan</a></li>' : "") +
          '<li class="sem' + (w === actN ? " ahora" : "") + '" data-sem="' + w + '"><div class="fila" style="justify-content:space-between"><b>Semana ' + w + (lun ? ' · <span class="nota">' + esc(fechaLarga(lun)) + '</span>' : "") + '</b>' +
          (w === actN ? '<span class="chip P">Esta semana</span>' : dadas[w] ? '<span class="chip">✔ ' + dadas[w] + ' plan' + (dadas[w] > 1 ? "es" : "") + '</span>' : "") + '</div>' +
          '<div>' + esc(u ? u.focos[w] || "" : "") + '</div>' + (u && u.retos[w] ? '<div class="nota">📖 ' + esc(u.retos[w]) + '</div>' : "") +
          tw.map(function (t) { return '<div class="nota">✅ Entrega: ' + esc(t.d.titulo) + ' (' + esc(fechaLarga(t.d.entrega)) + ')</div>'; }).join("") +
          '<button class="btn s" data-usar="' + w + '">📚 Usar en la clase de hoy</button></li>';
      }
      html += '</ol></div>';
    });
    $("#panel").innerHTML = html;
    $("#panel").onclick = function (e) {
      var b = e.target.closest("[data-usar]"); if (!b) return;
      var sem = Number(b.dataset.usar), id = "plan|" + V.grupo + "|" + V.fecha, ses = sesionesDe(V.grupo, V.fecha, V.bloque);
      if (S.reg[id]) { if (!confirm("Ya tienes un plan para el " + fechaLarga(V.fecha) + ". ¿Cambiarlo por el de la semana " + sem + "?")) return; var q = planMalla(V.grupo, V.fecha, sem, ses), v = S.reg[id].d; q.publicado = v.publicado; q.cierre = v.cierre; poner(id, "plan", q); }
      else FIJO[V.grupo + "|" + V.fecha] = { sem: sem, ses: ses };
      V.tab = "hoy"; pintar(); window.scrollTo(0, 0);
    };
    var ya = $(".sem.ahora"); if (ya && ya.scrollIntoView) ya.scrollIntoView({ block: "center" });
  }
  function vHoy() {
    var p = planActual(), pers = recursosDe(V.grupo), sel = {}; (p.recursos || []).forEach(function (r) { sel[r.nombre] = 1; });
    var anterior = regs("plan", function (d) { return d.grupo === V.grupo && d.fecha < V.fecha; }).sort(function (a, b) { return a.d.fecha < b.d.fecha ? 1 : -1; })[0];
    $("#panel").innerHTML = '<div class="grid2"><form class="card" id="fPlan"><div class="fila" style="justify-content:space-between"><h2>📚 Clase de ' + esc(V.grupo) + '</h2><input class="t" type="date" id="pFecha" value="' + V.fecha + '" style="width:auto;min-height:40px"></div>' + cajaMalla(p) +
      (anterior && !p.tema ? '<div class="alerta">La clase anterior fue el ' + esc(fechaLarga(anterior.d.fecha)) + ': «' + esc(anterior.d.tema || "sin tema") + '». <a href="#" id="copiarAnt">Partir de ese plan</a></div>' : "") +
      '<label class="campo">Periodo</label><select class="t" id="pPer">' + [1, 2, 3, 4].map(function (n) { return '<option' + (Number(p.periodo) === n ? " selected" : "") + '>' + n + '</option>'; }).join("") + '</select>' +
      '<label class="campo" for="pTema">Tema</label><input class="t" id="pTema" value="' + esc(p.tema) + '" placeholder="Ej.: Heráclito y el cambio">' +
      '<label class="campo" for="pProp">Propósito o desempeño</label><textarea class="t" id="pProp" placeholder="Ej.: Explica con un ejemplo de su vida la idea de cambio en Heráclito.">' + esc(p.proposito) + '</textarea>' +
      '<label class="campo" for="pPreg">Pregunta para abrir la clase</label><div class="fila"><input class="t" id="pPreg" value="' + esc(p.pregunta) + '" style="flex:1"><button type="button" class="btn s" id="sugerir">💡 Sugerir</button></div>' +
      '<h3>⏱️ Momentos</h3>' + p.momentos.map(function (m, i) { return '<div class="fila" style="margin-bottom:6px"><input class="t" data-mn="' + i + '" value="' + esc(m.nombre) + '" style="width:120px"><input class="t" type="number" min="1" max="120" data-mm="' + i + '" value="' + esc(m.min) + '" style="width:76px" aria-label="minutos"><input class="t" data-mt="' + i + '" value="' + esc(m.texto) + '" placeholder="Qué se hace" style="flex:1;min-width:160px"></div>'; }).join("") +
      '<h3>📦 Recursos de la clase</h3>' + pers.map(function (per) { return '<details' + (Number(per.n) === Number(p.periodo) ? " open" : "") + '><summary>Periodo ' + per.n + ' · ' + esc(per.tema) + '</summary>' + per.recursos.map(function (r) { return '<label class="rec"><input type="checkbox" data-rec="' + esc(r.nombre) + '" data-url="' + esc(r.url || "") + '"' + (sel[r.nombre] ? " checked" : "") + '><span><b>' + esc(r.nombre) + '</b> <span class="nota">' + esc(r.desc || "") + '</span></span>' + (r.url ? '<a href="' + esc(r.url) + '" target="_blank" rel="noopener" class="btn s b">Abrir</a>' : "") + '</label>'; }).join("") + '</details>'; }).join("") +
      '<label class="campo" for="pExtra">Otro enlace (lectura, video…)</label><div class="fila"><input class="t" id="pExtraN" placeholder="Nombre" style="flex:1;min-width:120px"><input class="t" id="pExtraU" placeholder="https://…" style="flex:2;min-width:160px"></div>' +
      (p.recursos || []).filter(function (r) { return r.extra; }).map(function (r) { return '<div class="chip" style="margin-top:6px">🔗 ' + esc(r.nombre) + '</div>'; }).join(" ") +
      '<label class="rec" style="margin-top:12px"><input type="checkbox" id="pPub"' + (p.publicado ? " checked" : "") + '><span><b>Mostrar «Hoy en clase» a ' + esc(V.grupo) + ' en el aula</b><br><span class="nota">Verán el tema, la pregunta y los recursos solo durante este día.</span></span></label>' +
      '<div class="fila fin" style="margin-top:12px"><button type="button" class="btn c" id="pProy">📽️ Proyectar</button><button class="btn v">💾 Guardar plan</button></div></form>' +
      '<div><div class="card"><h2>📝 Cierre y bitácora</h2><p class="nota">Al terminar: qué se logró, qué faltó, qué ajustar. Queda en tu bitácora (sirve como evidencia para tu evaluación de desempeño).</p><textarea class="t" id="pCierre" placeholder="Ej.: Se logró el propósito con 28 de 32. Faltó el cierre; retomar el jueves.">' + esc(p.cierre) + '</textarea><div class="fila fin" style="margin-top:8px"><button class="btn s" id="gCierre">Guardar cierre</button></div></div>' +
      '<div class="card blanca"><h2>🧭 Los cuatro momentos del formato institucional</h2><p class="nota"><b>Exploración</b> 20 min · <b>Estructuración</b> 50 · <b>Práctica o transferencia</b> 60, con el Reto de lectura de 20 · <b>Evaluación</b> 20. Se reparten en las 3 sesiones de la semana y dejan 15 min de margen. El cierre escrito de cada clase sirve como evidencia de proceso (Decreto 1290 y tu SIEE).</p></div></div></div>';
    function leer() {
      var q = planActual();
      q.fecha = V.fecha; q.periodo = Number($("#pPer").value); q.tema = $("#pTema").value.trim(); q.proposito = $("#pProp").value.trim(); q.pregunta = $("#pPreg").value.trim();
      q.momentos = q.momentos.map(function (m, i) { return { nombre: $('[data-mn="' + i + '"]').value.trim() || m.nombre, min: Math.max(1, Math.min(120, Number($('[data-mm="' + i + '"]').value) || m.min)), texto: $('[data-mt="' + i + '"]').value.trim() }; });
      var extras = (q.recursos || []).filter(function (r) { return r.extra; });
      q.recursos = $$("[data-rec]").filter(function (x) { return x.checked; }).map(function (x) { return { nombre: x.dataset.rec, url: x.dataset.url }; }).concat(extras);
      var en = $("#pExtraN").value.trim(), eu = $("#pExtraU").value.trim();
      if (en && /^https:\/\//.test(eu)) q.recursos.push({ nombre: en, url: eu, extra: true });
      else if (en || eu) aviso("El enlace debe empezar por https://");
      q.publicado = $("#pPub").checked; q.cierre = $("#pCierre").value.trim();
      var sv = $("#pSem"), ss = $("#pSes"); if (sv && sv.value) { q.semana = Number(sv.value); q.sesiones = ss.value.split("-").map(Number); var u = PL && PL.unidad(gradoDe(V.grupo), q.semana); if (u) q.unidad = u.u; }
      if (q.malla) { var m = PL && q.semana ? PL.planDelDia(V.grupo, q.semana, q.sesiones) : null; q.malla = !!m && m.tema === q.tema && m.proposito === q.proposito && m.pregunta === q.pregunta && JSON.stringify(m.momentos.map(function (x) { return [x.nombre, x.min, x.texto]; })) === JSON.stringify(q.momentos.map(function (x) { return [x.nombre, x.min, x.texto]; })); }
      delete q.fuenteSemana;
      return q;
    }
    $("#pFecha").onchange = function (e) { V.fecha = e.target.value || hoyISO(); pintar(); };
    conectarMalla();
    $("#sugerir").onclick = function () { $("#pPreg").value = preguntaAzar(V.grupo, Number($("#pPer").value)); };
    var ca = $("#copiarAnt"); if (ca) ca.onclick = function (e) { e.preventDefault(); var q = JSON.parse(JSON.stringify(anterior.d)); q.fecha = V.fecha; q.publicado = false; q.cierre = ""; poner("plan|" + V.grupo + "|" + V.fecha, "plan", q); pintar(); };
    $("#fPlan").addEventListener("submit", function (e) { e.preventDefault(); poner("plan|" + V.grupo + "|" + V.fecha, "plan", leer()); aviso("Plan guardado ✔" + ($("#pPub").checked ? " · " + V.grupo + " lo verá en el aula" : "")); pintar(); });
    $("#pProy").onclick = function () { poner("plan|" + V.grupo + "|" + V.fecha, "plan", leer()); proyectar("clase"); };
    $("#gCierre").onclick = function () { poner("plan|" + V.grupo + "|" + V.fecha, "plan", leer()); aviso("Cierre guardado en tu bitácora ✔"); };
  }

  /* =================================================================
     ✅ TAREAS Y REVISIÓN
     ================================================================= */
  function sugerenciaTarea() {
    if (!PL || !V.grupo) return "";
    var sem = (semanaDe(V.grupo, V.fecha) || {}).n, u = sem ? PL.unidad(gradoDe(V.grupo), sem) : null; if (!u) return "";
    var x = u.app ? { titulo: "App " + u.app + ": completar las estaciones", ins: "Desarrolla la app " + u.app + " en el celular hasta superar todas sus estaciones. Es la nota de la " + (u.casilla || "casilla académica") + " en Ángela 1290.", app: u.app }
      : { titulo: u.evidencia, ins: "Evidencia de la semana " + sem + ": " + u.desempeno + ".", app: "" };
    return '<div class="alerta">💡 Según la malla (semana ' + sem + '): <b>' + esc(x.titulo) + '</b> <button type="button" class="btn s" id="tSug" data-s="' + esc(JSON.stringify(x)) + '">Usar</button></div>';
  }
  function vTareas() {
    if (V.tarea && S.reg[V.tarea]) return vRevisar(S.reg[V.tarea]);
    var ts = regs("tarea", function (d) { return d.grupo === V.grupo; }).sort(function (a, b) { return (b.d.entrega || "") < (a.d.entrega || "") ? -1 : 1; }), L = lista(V.grupo);
    var opts = recursosDe(V.grupo).reduce(function (a, p) { return a.concat(p.recursos.filter(function (r) { return r.url; })); }, []);
    $("#panel").innerHTML = '<div class="grid2"><div>' + (ts.length ? ts.map(function (t) {
      var ents = regs("ent", function (d) { return d.tareaId === t.id; }), rev = ents.length, entregaron = ents.filter(function (x) { return x.d.estado !== "No"; }).length;
      var vencida = t.d.entrega && t.d.entrega < hoyISO();
      return '<div class="card tarea"><div class="fila" style="justify-content:space-between"><h2 style="margin:0">' + esc(t.d.titulo) + '</h2>' + (t.d.publicada ? '<span class="chip P">En el aula</span>' : '<span class="chip N">Solo para ti</span>') + '</div>' +
        '<p class="nota">Entrega: ' + (t.d.entrega ? esc(fechaLarga(t.d.entrega)) + (vencida ? " (ya pasó)" : "") : "sin fecha") + '</p>' + (t.d.instrucciones ? '<p>' + esc(t.d.instrucciones) + '</p>' : "") +
        '<div class="barra"><i style="width:' + (L.length ? Math.round(rev / L.length * 100) : 0) + '%"></i></div><p class="nota">' + rev + ' de ' + L.length + ' revisadas · ' + entregaron + ' entregaron</p>' +
        '<div class="fila"><button class="btn v" data-rev="' + esc(t.id) + '">✔ Revisar</button><button class="btn b s" data-edit="' + esc(t.id) + '">Editar</button></div></div>';
    }).join("") : '<div class="card"><h2>✅ Tareas de ' + esc(V.grupo) + '</h2><p class="nota">Aún no hay tareas. Crea la primera a la derecha.</p></div>') + '</div>' +
      '<form class="card" id="fTarea"><h2>➕ Nueva tarea</h2><input type="hidden" id="tId">' + sugerenciaTarea() + '<label class="campo" for="tTit">Título</label><input class="t" id="tTit" required maxlength="120" placeholder="Ej.: Misión 3 de ARJÉ">' +
      '<label class="campo" for="tIns">Instrucciones</label><textarea class="t" id="tIns" placeholder="Qué deben hacer, cómo y dónde lo entregan"></textarea>' +
      '<label class="campo" for="tEnt">Fecha de entrega</label><input class="t" type="date" id="tEnt">' +
      '<label class="campo" for="tEnl">App o enlace (opcional)</label><select class="t" id="tEnlS"><option value="">— Ninguno —</option>' + opts.map(function (r) { return '<option value="' + esc(r.url) + '">' + esc(r.nombre) + '</option>'; }).join("") + '<option value="otro">Otro enlace…</option></select><input class="t oculto" id="tEnl" placeholder="https://…" style="margin-top:6px">' +
      '<label class="rec" style="margin-top:10px"><input type="checkbox" id="tPub" checked><span><b>Mostrarla a ' + esc(V.grupo) + ' en el aula</b></span></label>' +
      '<div class="fila fin" style="margin-top:10px"><button type="button" class="btn b oculto" id="tBorrar">Borrar</button><button class="btn v">Guardar tarea</button></div></form></div>';
    $("#tEnlS").onchange = function (e) { $("#tEnl").classList.toggle("oculto", e.target.value !== "otro"); };
    var su = $("#tSug"); if (su) su.onclick = function () {
      var x = JSON.parse(su.dataset.s); $("#tTit").value = x.titulo; $("#tIns").value = x.ins;
      var op = $$("#tEnlS option").filter(function (o) { return norm(o.textContent) === norm(x.app); })[0]; if (op) $("#tEnlS").value = op.value;
    };
    $("#panel").onclick = function (e) {
      var r = e.target.closest("[data-rev]"), ed = e.target.closest("[data-edit]");
      if (r) { V.tarea = r.dataset.rev; pintar(); window.scrollTo(0, 0); }
      if (ed) { var t = S.reg[ed.dataset.edit].d; $("#tId").value = ed.dataset.edit; $("#tTit").value = t.titulo; $("#tIns").value = t.instrucciones || ""; $("#tEnt").value = t.entrega || ""; $("#tPub").checked = !!t.publicada;
        var opt = $$("#tEnlS option").filter(function (o) { return o.value === t.enlace; })[0]; if (opt) $("#tEnlS").value = t.enlace; else if (t.enlace) { $("#tEnlS").value = "otro"; $("#tEnl").classList.remove("oculto"); $("#tEnl").value = t.enlace; } else $("#tEnlS").value = "";
        $("#tBorrar").classList.remove("oculto"); $("#fTarea h2").textContent = "✏️ Editar tarea"; $("#fTarea").scrollIntoView({ behavior: "smooth" }); }
    };
    $("#tBorrar").onclick = function () {
      var id = $("#tId").value; if (!id || !confirm("¿Borrar esta tarea y sus revisiones? No se puede deshacer.")) return;
      regs("ent", function (d) { return d.tareaId === id; }).forEach(function (x) { quitar(x.id); }); quitar(id); pintar();
    };
    $("#fTarea").addEventListener("submit", function (e) {
      e.preventDefault();
      var enl = $("#tEnlS").value === "otro" ? $("#tEnl").value.trim() : $("#tEnlS").value;
      if (enl && !/^https:\/\//.test(enl)) { aviso("El enlace debe empezar por https://"); return; }
      var id = $("#tId").value || ("tarea|" + V.grupo + "|" + Date.now().toString(36)), prev = S.reg[id];
      poner(id, "tarea", { grupo: V.grupo, titulo: $("#tTit").value.trim(), instrucciones: $("#tIns").value.trim().slice(0, 1200), entrega: $("#tEnt").value, enlace: enl, publicada: $("#tPub").checked, creada: prev ? prev.d.creada : hoyISO() });
      aviso("Tarea guardada ✔"); pintar();
    });
  }
  function vRevisar(t) {
    var L = lista(V.grupo), ents = {}; regs("ent", function (d) { return d.tareaId === t.id; }).forEach(function (x) { ents[x.d.est] = x; });
    var esApp = /PRESOCRATICOS|ceiba/.test(t.d.enlace || ""), nombreApp = "";
    if (esApp) recursosDe(V.grupo).forEach(function (p) { p.recursos.forEach(function (r) { if (r.url === t.d.enlace) nombreApp = r.nombre; }); });
    $("#panel").innerHTML = '<div class="card"><div class="fila" style="justify-content:space-between"><h2>✔ Revisar: ' + esc(t.d.titulo) + '</h2><button class="btn b s" id="volver">← Tareas</button></div>' +
      '<p class="nota">Marca quién entregó y pon la nota de 1,0 a 5,0 (escala de tu SIEE). Se guarda sola.' + (nombreApp ? ' Al lado ves el avance de cada uno en ' + esc(nombreApp) + '.' : "") + '</p>' +
      '<div class="fila" style="margin:6px 0 10px"><button class="btn s" id="csv">⬇️ Descargar notas (CSV)</button></div>' +
      '<ul class="lista">' + L.map(function (e) {
        var x = ents[e.id] ? ents[e.id].d : {}, av = nombreApp ? avanceDe(e) : null, ap = av && (av.apps[nombreApp] || av.apps[nombreApp.toUpperCase()]);
        return '<li data-e="' + esc(e.id) + '" style="flex-wrap:wrap"><span class="no">' + esc(e.no) + '</span><span class="nom" style="flex:1 1 180px">' + esc(e.nombre) + (ap ? '<small>📱 ' + esc(ap) + ' estaciones</small>' : "") + '</span>' +
          '<span class="seg">' + [["E", "Entregó"], ["T", "Tarde"], ["No", "No"]].map(function (k) { return '<button class="' + k[0] + '" data-es="' + k[0] + '" aria-pressed="' + (x.estado === k[0]) + '">' + k[1] + '</button>'; }).join("") + '</span>' +
          '<input class="t" inputmode="decimal" data-nota placeholder="Nota" value="' + esc(x.nota || "") + '" style="width:76px;min-height:40px"><input class="t" data-com placeholder="Comentario" value="' + esc(x.comentario || "") + '" style="flex:1 1 140px;min-height:40px"></li>';
      }).join("") + '</ul></div>';
    $("#volver").onclick = function () { V.tarea = ""; pintar(); };
    function guardar(li, cambio) {
      var e = L.filter(function (x) { return x.id === li.dataset.e; })[0], id = "ent|" + t.id.split("|").slice(1).join("_") + "|" + e.id.split("|").pop();
      var prev = S.reg[id] ? S.reg[id].d : { tareaId: t.id, tarea: t.d.titulo, grupo: V.grupo, est: e.id, nombre: e.nombre, estado: "", nota: "", comentario: "" };
      var d = Object.assign({}, prev, cambio, { fecha: hoyISO(), tarea: t.d.titulo });
      if (!d.estado && !d.nota && !d.comentario) quitar(id); else poner(id, "ent", d);
    }
    $(".lista").addEventListener("click", function (ev) {
      var b = ev.target.closest("[data-es]"); if (!b) return; var li = b.closest("li");
      $$("[data-es]", li).forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
      if (b.dataset.es === "No") { var n = $("[data-nota]", li); if (!n.value) n.value = ""; }
      guardar(li, { estado: b.dataset.es });
    });
    $(".lista").addEventListener("change", function (ev) {
      var li = ev.target.closest("li"); if (!li) return;
      if (ev.target.matches("[data-nota]")) {
        var v = ev.target.value.replace(",", ".").trim();
        if (v && !(/^\d(\.\d)?$/.test(v) && Number(v) >= 1 && Number(v) <= 5)) { aviso("La nota va de 1,0 a 5,0 con un decimal."); ev.target.value = ""; return; }
        ev.target.value = v ? v.replace(".", ",") : "";
        var seg = $("[aria-pressed='true']", li); guardar(li, { nota: ev.target.value, estado: seg ? seg.dataset.es : (v ? "E" : "") });
        if (!seg && v) $('[data-es="E"]', li).setAttribute("aria-pressed", "true");
      }
      if (ev.target.matches("[data-com]")) guardar(li, { comentario: ev.target.value.trim().slice(0, 300) });
    });
    $("#csv").onclick = function () {
      var filas = [["N.º", "Estudiante", "Estado", "Nota", "Comentario"]];
      L.forEach(function (e) { var id = "ent|" + t.id.split("|").slice(1).join("_") + "|" + e.id.split("|").pop(), x = S.reg[id] ? S.reg[id].d : {}; filas.push([e.no, e.nombre, x.estado === "No" ? "No entregó" : x.estado === "T" ? "Tarde" : x.estado === "E" ? "Entregó" : "", x.nota || "", x.comentario || ""]); });
      descargarCSV(filas, "notas-" + V.grupo + "-" + t.d.titulo);
    };
  }

  /* =================================================================
     🤝 CONVIVENCIA (Ley 1620 de 2013 · DUR 1075 de 2015)
     ================================================================= */
  var TIPOS = {
    "Reconocimiento": { ico: "🌟", ayuda: "Un buen acto merece quedar escrito: ayudó a un compañero, medió un conflicto, lideró. Reconocerlo fortalece la convivencia.", acta: false },
    "Tipo I": { ico: "🟡", ayuda: "Conflicto manejado de forma inadecuada o situación esporádica sin daño al cuerpo ni a la salud (DUR 1075 de 2015, art. 2.3.5.4.2.6). Protocolo (art. 2.3.5.4.2.8): reunir de inmediato a las partes y mediar; acordar una solución justa y dejar constancia; hacer seguimiento a los compromisos.", acta: false },
    "Posible Tipo II": { ico: "🟠", ayuda: "Agresión, acoso o ciberacoso repetido o sistemático, o que causa daño al cuerpo o a la salud sin incapacidad (art. 2.3.5.4.2.6). Protocolo (art. 2.3.5.4.2.9): atención en salud si hay daño; proteger a los involucrados; informar de inmediato a los acudientes; remitir al Comité Escolar de Convivencia; dejar todo en acta.", acta: true },
    "Posible Tipo III": { ico: "🔴", ayuda: "Agresión que puede ser un delito (art. 2.3.5.4.2.6). Protocolo (art. 2.3.5.4.2.10): atención en salud si hay daño; informar de inmediato a los acudientes; el presidente del Comité informa a la Policía Nacional; proteger a la víctima y a quienes informaron. Avisa YA a coordinación o rectoría. Escribe aquí solo lo indispensable: los detalles van en el acta.", acta: true }
  };
  function vConv() {
    var L = lista(V.grupo), recientes = regs("conv", function (d) { return d.grupo === V.grupo; }).sort(function (a, b) { return (a.d.fecha + a.d.hora) < (b.d.fecha + b.d.hora) ? 1 : -1; });
    $("#panel").innerHTML = '<div class="grid2"><form class="card" id="fConv"><h2>🤝 Anotación de convivencia</h2><p class="nota">Registro rápido de aula. El acta formal se hace en tu app de actas de convivencia.</p>' +
      '<label class="campo" for="cEst">Estudiante</label><select class="t" id="cEst" required><option value="">— Elige —</option>' + L.map(function (e) { return '<option value="' + esc(e.id) + '">' + esc(e.no + ". " + e.nombre) + '</option>'; }).join("") + '</select>' +
      '<label class="campo">Tipo</label><div class="tipos">' + Object.keys(TIPOS).map(function (k, i) { return '<label><input type="radio" name="cTipo" value="' + k + '"' + (i === 0 ? " checked" : "") + '>' + TIPOS[k].ico + " " + k + '</label>'; }).join("") + '</div>' +
      '<div id="cAyuda" class="alerta"></div>' +
      '<label class="campo" for="cDesc">¿Qué pasó? (hechos, sin juicios)</label><textarea class="t" id="cDesc" required maxlength="900" placeholder="Ej.: Durante el trabajo en grupos tomó el cuaderno de un compañero y no lo devolvió al pedírselo."></textarea>' +
      '<label class="campo" for="cAcc">¿Qué se hizo?</label><textarea class="t" id="cAcc" maxlength="600" placeholder="Ej.: Diálogo con ambos; devolvió el cuaderno y se disculpó."></textarea>' +
      '<label class="rec"><input type="checkbox" id="cActa"><span><b>Necesita acta</b> (se queda pendiente hasta que la hagas)</span></label>' +
      '<div class="fila fin" style="margin-top:10px"><button class="btn v">Guardar anotación</button></div></form>' +
      '<div><div class="card blanca"><h2>📄 App de actas</h2><p class="nota">Para un acta formal (Tipo I con acuerdos, Tipo II o III), abre tu app de actas. Con «Copiar para el acta» te llevas los datos escritos aquí.</p><a class="btn c" href="' + esc(S.ajustes.actas || "#") + '" target="_blank" rel="noopener">Abrir Actas de convivencia</a></div>' +
      '<div class="card"><h2>🗂️ Anotaciones de ' + esc(V.grupo) + '</h2>' + (recientes.length ? recientes.slice(0, 30).map(function (r) {
        var d = r.d; return '<div style="border-bottom:2px dashed rgba(255,255,255,.15);padding:8px 0"><b>' + (TIPOS[d.tipo] ? TIPOS[d.tipo].ico : "") + ' ' + esc(d.tipo) + '</b> · ' + esc(d.nombre) + '<br><span class="nota">' + esc(d.fecha) + ' ' + esc(d.hora || "") + '</span><br>' + esc(d.descripcion) +
          (d.accion ? '<br><span class="nota">Se hizo: ' + esc(d.accion) + '</span>' : "") +
          '<div class="fila" style="margin-top:6px">' + (d.acta ? (d.actaHecha ? '<span class="chip P">Acta hecha</span>' : '<span class="chip T">Acta pendiente</span><button class="btn s" data-hecha="' + esc(r.id) + '">Marcar acta hecha</button>') : "") + '<button class="btn s c" data-copiar="' + esc(r.id) + '">Copiar para el acta</button><button class="btn s b" data-borrar="' + esc(r.id) + '">Borrar</button></div></div>';
      }).join("") : '<p class="nota">Sin anotaciones todavía.</p>') + '</div></div></div>';
    function ayuda() { var k = ($("input[name=cTipo]:checked") || {}).value || "Reconocimiento", el = $("#cAyuda"); el.className = "alerta " + (k === "Posible Tipo III" ? "roja" : k === "Posible Tipo II" ? "amarilla" : k === "Reconocimiento" ? "verde" : ""); el.textContent = TIPOS[k].ayuda; $("#cActa").checked = TIPOS[k].acta; }
    $$("input[name=cTipo]").forEach(function (x) { x.onchange = ayuda; }); ayuda();
    $("#fConv").addEventListener("submit", function (e) {
      e.preventDefault();
      var est = L.filter(function (x) { return x.id === $("#cEst").value; })[0]; if (!est) { aviso("Elige el estudiante."); return; }
      var tipo = $("input[name=cTipo]:checked").value, ahora = new Date();
      poner("conv|" + V.grupo + "|" + Date.now().toString(36), "conv", { fecha: hoyISO(ahora), hora: hhmm(ahora), grupo: V.grupo, est: est.id, nombre: est.nombre, tipo: tipo, descripcion: $("#cDesc").value.trim(), accion: $("#cAcc").value.trim(), acta: $("#cActa").checked, actaHecha: false });
      aviso("Anotación guardada ✔"); if (tipo === "Posible Tipo III") alert("Recuerda: en un posible Tipo III avisa de inmediato a coordinación o rectoría (DUR 1075 de 2015, art. 2.3.5.4.2.10)."); pintar();
    });
    $("#panel").onclick = function (e) {
      var h = e.target.closest("[data-hecha]"), c = e.target.closest("[data-copiar]"), b = e.target.closest("[data-borrar]");
      if (h) { var d = JSON.parse(JSON.stringify(S.reg[h.dataset.hecha].d)); d.actaHecha = true; poner(h.dataset.hecha, "conv", d); pintar(); }
      if (c) { var x = S.reg[c.dataset.copiar].d, txt = "Fecha: " + x.fecha + " " + (x.hora || "") + "\nGrupo: " + x.grupo + "\nEstudiante: " + x.nombre + "\nTipo: " + x.tipo + "\nQué pasó: " + x.descripcion + "\nQué se hizo: " + (x.accion || "");
        (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(function () { aviso("Copiado. Pégalo en el acta ✔"); }).catch(function () { prompt("Copia este texto:", txt); }); }
      if (b && confirm("¿Borrar esta anotación?")) { quitar(b.dataset.borrar); pintar(); }
    };
  }

  /* =================================================================
     🎲 HERRAMIENTAS DE AULA
     ================================================================= */
  var ULTIMO = null;
  function presentes() {
    var L = lista(V.grupo), ses = sesion(V.grupo, V.fecha, V.bloque || "1");
    return L.filter(function (e) { var m = ses && ses.marcas[e.id]; return !m || m === "P" || m === "T"; });
  }
  function vHerr() {
    $("#panel").innerHTML = '<div class="herr">' +
      '<div class="card" id="h-ruleta"><h2>🎲 ¿Quién responde?</h2><p class="nota">Elige al azar entre los presentes y le da más chance a quien ha participado menos hoy.</p><div class="grande" id="rNombre">' + (ULTIMO ? esc(nombreCorto(ULTIMO.nombre)) : "…") + '</div><div class="fila"><button class="btn" id="rGirar">🎲 Girar</button><button class="btn v" id="rPunto"' + (ULTIMO ? "" : " disabled") + '>⭐ Participó</button><button class="btn b s" id="rProy">📽️</button></div></div>' +
      '<div class="card" id="h-grupos"><h2>👥 Grupos al azar</h2><div class="fila"><label>Integrantes por grupo <input class="t" type="number" id="gN" min="2" max="10" value="4" style="width:80px"></label><button class="btn" id="gHacer">Armar</button><button class="btn b s" id="gProy">📽️</button></div><div id="gOut" style="margin-top:8px"></div></div>' +
      '<div class="card" id="h-timer"><h2>⏱️ Temporizador</h2><div class="grande" id="tVer">' + fmt(T.resta()) + '</div><div class="fila">' + [1, 3, 5, 10, 15].map(function (m) { return '<button class="btn s" data-min="' + m + '">' + m + ' min</button>'; }).join("") + '<button class="btn s b" id="tPausa">⏯️</button><button class="btn s b" id="tProy">📽️</button></div></div>' +
      '<div class="card" id="h-ruido"><h2>🔊 Ruidómetro</h2><p class="nota">Mide el volumen del salón con el micrófono. No graba nada.</p><div class="ruido"><i id="rBar"></i></div><div class="grande" id="rCara" style="font-size:2.4rem">🤫</div><div class="fila"><button class="btn" id="rIni">Encender</button><label class="nota">Límite <input type="range" id="rLim" min="20" max="95" value="65"></label></div></div>' +
      '<div class="card" id="h-pregunta"><h2>💭 Pregunta para pensar</h2><div class="grande" id="qVer" style="font-size:1.5rem">' + esc(preguntaAzar(V.grupo || "10B", periodoDe(V.fecha) || 0)) + '</div><div class="fila"><button class="btn" id="qOtra">Otra</button><button class="btn b s" id="qProy">📽️</button></div></div>' +
      '<div class="card" id="h-qr"><h2>📱 Código QR del aula</h2><p class="nota">Para que entren al aula desde el celular.</p><img src="qr-aula.svg" alt="Código QR del Aula de Filosofía" style="width:180px;background:#fff;border:3px solid var(--tinta);border-radius:12px;padding:6px"><div class="fila"><button class="btn b s" id="qrProy">📽️ Proyectar</button></div></div>' +
      '</div>';
    $("#rGirar").onclick = girar; $("#rProy").onclick = function () { proyectar("ruleta"); };
    $("#rPunto").onclick = function () { if (ULTIMO) { sumarParticipacion(ULTIMO, 1); $("#rPunto").disabled = true; } };
    $("#gHacer").onclick = function () { armarGrupos(Number($("#gN").value) || 4); $("#gOut").innerHTML = GRUPOS.map(function (g, i) { return '<p><b>Grupo ' + (i + 1) + ':</b> ' + g.map(function (e) { return esc(nombreCorto(e.nombre)); }).join(", ") + '</p>'; }).join(""); };
    $("#gProy").onclick = function () { if (!GRUPOS.length) armarGrupos(Number($("#gN").value) || 4); proyectar("grupos"); };
    $$("[data-min]").forEach(function (b) { b.onclick = function () { T.iniciar(Number(b.dataset.min) * 60); }; });
    $("#tPausa").onclick = function () { T.pausar(); }; $("#tProy").onclick = function () { proyectar("timer"); };
    $("#rIni").onclick = ruidometro;
    $("#qOtra").onclick = function () { $("#qVer").textContent = preguntaAzar(V.grupo || "10B", periodoDe(V.fecha) || 0); };
    $("#qProy").onclick = function () { proyectar("pregunta", $("#qVer").textContent); };
    $("#qrProy").onclick = function () { proyectar("qr"); };
  }
  function girar() {
    var ps = presentes(); if (!ps.length) { aviso("No hay estudiantes presentes en la lista."); return; }
    var hoy = {}; regs("part", function (d) { return d.grupo === V.grupo && d.fecha === V.fecha; }).forEach(function (r) { hoy[r.d.est] = (hoy[r.d.est] || 0) + 1; });
    var pesos = ps.map(function (e) { return 1 / (1 + (hoy[e.id] || 0) * 2) * (ULTIMO && ULTIMO.id === e.id ? 0.1 : 1); }), total = pesos.reduce(function (a, b) { return a + b; }, 0), x = Math.random() * total, elegido = ps[0];
    for (var i = 0; i < ps.length; i++) { x -= pesos[i]; if (x <= 0) { elegido = ps[i]; break; } }
    var el = $("#rNombre") || $("#pNombre"), vueltas = 0;
    var iv = setInterval(function () {
      var t = ps[Math.floor(Math.random() * ps.length)]; [$("#rNombre"), $("#pNombre")].forEach(function (n) { if (n) n.textContent = nombreCorto(t.nombre); });
      if (++vueltas > 14) { clearInterval(iv); ULTIMO = elegido; [$("#rNombre"), $("#pNombre")].forEach(function (n) { if (n) { n.textContent = nombreCorto(elegido.nombre); n.classList.remove("flash"); void n.offsetWidth; n.classList.add("flash"); } }); var rp = $("#rPunto"); if (rp) rp.disabled = false; }
    }, 70 + vueltas * 4);
    return el;
  }
  var GRUPOS = [];
  function armarGrupos(n) {
    var ps = presentes().slice(); for (var i = ps.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = ps[i]; ps[i] = ps[j]; ps[j] = t; }
    var k = Math.max(1, Math.round(ps.length / n)); GRUPOS = []; for (var g = 0; g < k; g++) GRUPOS.push([]);
    ps.forEach(function (e, i) { GRUPOS[i % k].push(e); });
  }
  var T = (function () {
    var fin = 0, pausa = 0, iv = 0;
    function resta() { return pausa ? pausa : fin ? Math.max(0, Math.round((fin - Date.now()) / 1000)) : 0; }
    function tic() { var s = resta(); [$("#tVer"), $("#pTiempo")].forEach(function (el) { if (el) { el.textContent = fmt(s); el.classList.toggle("fin", s === 0 && fin > 0); } }); if (s === 0 && fin && !pausa) { clearInterval(iv); iv = 0; fin = 0; campana(); } }
    return { resta: resta, iniciar: function (seg) { pausa = 0; fin = Date.now() + seg * 1000; clearInterval(iv); iv = setInterval(tic, 250); tic(); },
      pausar: function () { if (pausa) { fin = Date.now() + pausa * 1000; pausa = 0; iv = setInterval(tic, 250); } else if (fin) { pausa = resta(); clearInterval(iv); iv = 0; } tic(); } };
  })();
  function fmt(s) { return Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2); }
  function campana() { try { var c = new (window.AudioContext || window.webkitAudioContext)(); [0, .35, .7].forEach(function (d, i) { var o = c.createOscillator(), g = c.createGain(); o.frequency.value = [880, 660, 990][i]; g.gain.setValueAtTime(.25, c.currentTime + d); g.gain.exponentialRampToValueAtTime(.001, c.currentTime + d + .6); o.connect(g); g.connect(c.destination); o.start(c.currentTime + d); o.stop(c.currentTime + d + .6); }); } catch (e) { } }
  var MIC = null;
  function ruidometro() {
    if (MIC) { MIC.stop(); MIC = null; $("#rIni").textContent = "Encender"; return; }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { aviso("Este navegador no permite usar el micrófono."); return; }
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (st) {
      var c = new (window.AudioContext || window.webkitAudioContext)(), src = c.createMediaStreamSource(st), an = c.createAnalyser(); an.fftSize = 1024; src.connect(an);
      var buf = new Uint8Array(an.fftSize), vivo = true;
      (function loop() { if (!vivo) return; an.getByteTimeDomainData(buf); var s = 0; for (var i = 0; i < buf.length; i++) { var v = (buf[i] - 128) / 128; s += v * v; } var nivel = Math.min(100, Math.round(Math.sqrt(s / buf.length) * 320)); var b = $("#rBar"), cara = $("#rCara"), lim = Number(($("#rLim") || {}).value || 65); if (b) b.style.width = nivel + "%"; if (cara) cara.textContent = nivel > lim ? "😵 ¡Shhh!" : nivel > lim * .6 ? "🙂" : "🤫"; requestAnimationFrame(loop); })();
      MIC = { stop: function () { vivo = false; st.getTracks().forEach(function (t) { t.stop(); }); c.close(); } };
      $("#rIni").textContent = "Apagar";
    }).catch(function () { aviso("No diste permiso para el micrófono."); });
  }

  /* ---------------- Proyector (pantalla completa en el tablero) ---------------- */
  function proyectar(modo, extra) {
    var plan = V.grupo ? S.reg["plan|" + V.grupo + "|" + V.fecha] : null, html = "";
    if (modo === "clase") {
      if (!plan) { aviso("Primero prepara el plan de hoy en 📚 Hoy."); V.tab = "hoy"; pintar(); return; }
      var d = plan.d, ac = 0, mins = d.momentos.map(function (m) { var a = ac; ac += Number(m.min) || 0; return a; });
      html = '<div class="chico">' + esc(V.grupo) + ' · ' + esc(fechaLarga(V.fecha)) + '</div><h1>' + esc(d.tema || "Clase de filosofía") + '</h1>' + (d.pregunta ? '<div class="preg">' + esc(d.pregunta) + '</div>' : "") +
        '<div class="mom">' + d.momentos.map(function (m, i) { return '<div data-i="' + i + '" data-desde="' + mins[i] + '">' + esc(m.nombre) + ' · ' + esc(m.min) + ' min' + (m.texto ? '<br><small>' + esc(m.texto) + '</small>' : "") + '</div>'; }).join("") + '</div>' +
        (d.recursos && d.recursos.length ? '<div class="recs">📦 ' + d.recursos.map(function (r) { return esc(r.nombre); }).join(" · ") + '</div>' : "") +
        '<div class="fila" style="margin-top:3vh;justify-content:center"><button class="btn" id="pIniciar">▶️ Empezar la clase</button></div><div class="tiempo" id="pTiempo" style="font-size:clamp(2rem,6vw,4rem)"></div>';
    }
    if (modo === "ruleta") html = '<div class="chico">🎲 ¿Quién responde? · ' + esc(V.grupo) + '</div><div class="nombre" id="pNombre">' + (ULTIMO ? esc(nombreCorto(ULTIMO.nombre)) : "…") + '</div><div class="fila" style="margin-top:4vh;justify-content:center"><button class="btn" id="pGirar">🎲 Girar</button><button class="btn v" id="pPunto">⭐ Participó</button></div>';
    if (modo === "grupos") html = '<div class="chico">👥 Grupos · ' + esc(V.grupo) + '</div><div class="grupos">' + GRUPOS.map(function (g, i) { return '<div><b>Grupo ' + (i + 1) + '</b><br>' + g.map(function (e) { return esc(nombreCorto(e.nombre)); }).join("<br>") + '</div>'; }).join("") + '</div>';
    if (modo === "timer") html = '<div class="chico">⏱️ Temporizador</div><div class="tiempo" id="pTiempo">' + fmt(T.resta()) + '</div><div class="fila" style="justify-content:center">' + [1, 3, 5, 10].map(function (m) { return '<button class="btn" data-pmin="' + m + '">' + m + ' min</button>'; }).join("") + '<button class="btn b" id="pPausa">⏯️</button></div>';
    if (modo === "pregunta") html = '<div class="chico">💭 Pregunta para pensar</div><div class="preg" style="font-size:clamp(2rem,5vw,4rem)">' + esc(extra || "") + '</div>';
    if (modo === "qr") html = '<div class="chico">📱 Entra al Aula de Filosofía</div><img class="qr" src="qr-aula.svg" alt="Código QR del aula"><h1 style="font-size:clamp(1.4rem,3vw,2.4rem)">jorgevillanueva-sketch.github.io/PRESOCRATICOS/aula</h1>';
    var capa = document.createElement("div"); capa.className = "proy"; capa.id = "proy"; capa.innerHTML = '<button class="ico salir" id="pSalir" title="Salir">✕</button>' + html;
    document.body.appendChild(capa);
    try { if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(function () { }); } catch (e) { }
    $("#pSalir").onclick = function () { capa.remove(); clearInterval(capa._iv); try { if (document.fullscreenElement) document.exitFullscreen(); } catch (e) { } };
    var pg = $("#pGirar"); if (pg) pg.onclick = girar;
    var pp = $("#pPunto"); if (pp) pp.onclick = function () { if (ULTIMO) sumarParticipacion(ULTIMO, 1); };
    $$("[data-pmin]", capa).forEach(function (b) { b.onclick = function () { T.iniciar(Number(b.dataset.pmin) * 60); }; });
    var pz = $("#pPausa"); if (pz) pz.onclick = T.pausar;
    var pi = $("#pIniciar"); if (pi) pi.onclick = function () {
      var t0 = Date.now(); pi.remove();
      capa._iv = setInterval(function () { var min = (Date.now() - t0) / 60000; $$(".mom div", capa).forEach(function (m, i, todos) { var sig = todos[i + 1]; m.classList.toggle("ya", min >= Number(m.dataset.desde) && (!sig || min < Number(sig.dataset.desde))); }); var el = $("#pTiempo"); if (el) el.textContent = "⏱️ " + fmt(Math.floor((Date.now() - t0) / 1000)); }, 1000);
    };
  }

  /* =================================================================
     📤 ANGELA, RESUMEN Y BITÁCORA
     ================================================================= */
  function vAngela() {
    var L = lista(V.grupo), per = periodoDe(V.fecha) || 1, rg = rangoPeriodo(per) || { desde: "", hasta: "" };
    var desde = V.desde || rg.desde, hasta = V.hasta || rg.hasta;
    var c = conteoAsistencia(V.grupo, desde, hasta), sesiones = regs("asis", function (d) { return d.grupo === V.grupo && (!desde || d.fecha >= desde) && (!hasta || d.fecha <= hasta); }).length;
    $("#panel").innerHTML = '<div class="card" id="notasApps"></div><div class="grid2"><div class="card"><h2>📤 Inasistencias a Angela · ' + esc(V.grupo) + '</h2>' +
      '<p class="nota">Tu planilla de Angela trae la columna <b>Inas.</b> El modo clase la llena por ti con lo que marcaste al llamar a lista. Tú solo subes el archivo a Angela.</p>' +
      '<div class="fila"><label class="nota">Desde <input class="t" type="date" id="aDesde" value="' + esc(desde) + '" style="width:auto"></label><label class="nota">Hasta <input class="t" type="date" id="aHasta" value="' + esc(hasta) + '" style="width:auto"></label></div>' +
      (!rg.desde ? '<p class="nota">💡 Pon las fechas de cada periodo en ⚙️ Ajustes y este rango se llena solo.</p>' : "") +
      '<label class="rec"><input type="checkbox" id="aExc"' + (V.contarExcusa === false ? "" : " checked") + '><span>Contar también las ausencias <b>con excusa</b> (revisa qué dice tu SIEE)</span></label>' +
      '<label class="rec"><input type="checkbox" id="aHoras"' + (V.porHoras ? " checked" : "") + '><span>Contar por <b>horas</b> de clase (bloques de 2 horas cuentan 2), no por clases</span></label>' +
      '<h3>Paso 1 · Descarga de Angela la planilla de Filosofía de ' + esc(V.grupo) + ' (.xlsx)</h3><h3>Paso 2 · Elígela aquí</h3><input type="file" id="aFile" class="t" accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"><div id="aRes"></div>' +
      '<p class="nota" style="margin-top:10px">El archivo se lee y se llena dentro de este celular; no se sube a ningún lado. Solo se cambia la columna Inas.; lo demás queda igual.</p></div>' +
      '<div><div class="card"><h2>📊 Asistencia del periodo</h2><p class="nota">' + sesiones + ' llamadas a lista' + (desde ? ' entre ' + esc(desde) + ' y ' + esc(hasta || "hoy") : "") + '.</p><div style="max-height:50vh;overflow:auto"><table class="tabla"><tr><th>N.º</th><th>Estudiante</th><th>Aus.</th><th>Exc.</th><th>Tarde</th><th>⭐</th></tr>' +
      L.map(function (e) { var x = c[e.id] || { A: 0, E: 0, T: 0 }; return '<tr><td>' + esc(e.no) + '</td><td>' + esc(e.nombre) + '</td><td' + (x.A >= 3 ? ' class="mal"' : "") + '>' + x.A + '</td><td>' + x.E + '</td><td>' + x.T + '</td><td>' + participacion(e.id, desde, hasta) + '</td></tr>'; }).join("") + '</table></div>' +
      '<div class="fila" style="margin-top:8px"><button class="btn s" id="csvAs">⬇️ Asistencia (CSV)</button><button class="btn s" id="csvPart">⬇️ Participación (CSV)</button></div></div>' +
      '<div class="card"><h2>📒 Bitácora de clases</h2><p class="nota">Fecha, tema, propósito, asistencia y cierre de cada clase. Útil como evidencia de tu práctica (evaluación de desempeño, Decreto 1278).</p><div class="fila"><button class="btn s" id="csvBit">⬇️ Bitácora (CSV)</button><button class="btn s b" id="impBit">🖨️ Ver para imprimir</button></div></div>' +
      '<div class="card"><h2>📋 Volver a cargar la lista</h2><p class="nota">Si hubo ingresos o retiros, carga otra vez la planilla de Angela.</p><input type="file" id="reLista" class="t" accept=".xlsx"></div></div></div>';
    vNotas(per);
    $("#aDesde").onchange = function (e) { V.desde = e.target.value; vAngela(); };
    $("#aHasta").onchange = function (e) { V.hasta = e.target.value; vAngela(); };
    $("#aExc").onchange = function (e) { V.contarExcusa = e.target.checked; };
    $("#aHoras").onchange = function (e) { V.porHoras = e.target.checked; };
    $("#reLista").onchange = function (e) { if (e.target.files[0]) cargarPlanilla(e.target.files[0], V.grupo); };
    $("#aFile").onchange = function (e) { if (e.target.files[0]) llenarAngela(e.target.files[0]); };
    $("#csvAs").onclick = function () { descargarCSV([["N.º", "Estudiante", "Ausencias", "Con excusa", "Tarde", "Clases registradas"]].concat(L.map(function (e) { var x = c[e.id] || { A: 0, E: 0, T: 0, clases: 0 }; return [e.no, e.nombre, x.A, x.E, x.T, x.clases]; })), "asistencia-" + V.grupo); };
    $("#csvPart").onclick = function () { descargarCSV([["Fecha", "Estudiante", "Puntos", "Motivo"]].concat(regs("part", function (d) { return d.grupo === V.grupo && (!desde || d.fecha >= desde) && (!hasta || d.fecha <= hasta); }).sort(function (a, b) { return a.d.fecha < b.d.fecha ? -1 : 1; }).map(function (r) { return [r.d.fecha, r.d.nombre, r.d.puntos, r.d.motivo]; })), "participacion-" + V.grupo); };
    $("#csvBit").onclick = function () { descargarCSV([["Fecha", "Grupo", "Periodo", "Tema", "Propósito", "Pregunta", "Recursos", "Presentes", "Ausentes", "Cierre"]].concat(bitacora(desde, hasta).map(function (b) { return [b.fecha, V.grupo, b.periodo, b.tema, b.proposito, b.pregunta, b.recursos, b.presentes, b.ausentes, b.cierre]; })), "bitacora-" + V.grupo); };
    $("#impBit").onclick = function () { var bs = bitacora(desde, hasta); hoja('<button class="btn b s cerrar" data-cerrar>✕</button><h2>Bitácora de clases · ' + esc(V.grupo) + '</h2><table class="tabla"><tr><th>Fecha</th><th>Tema y propósito</th><th>Asist.</th><th>Cierre</th></tr>' + bs.map(function (b) { return '<tr><td>' + esc(b.fecha) + '</td><td><b>' + esc(b.tema) + '</b><br>' + esc(b.proposito) + '</td><td>' + esc(b.presentes) + ' / ' + esc(b.ausentes) + ' aus.</td><td>' + esc(b.cierre) + '</td></tr>'; }).join("") + '</table><div class="fila fin"><button class="btn" onclick="window.print()">🖨️ Imprimir</button></div>'); };
  }
  /* ---------------- Notas de las apps a la planilla de Angela ---------------- */
  var N = { asig: "Filosofía", per: 0, datos: null, col: null, reemplazar: false, archivo: null, r: null };
  function claveNombre(t) { return norm(t).split(" ").sort().join(" "); }
  function coma(n) { return n === "" || n == null ? "—" : Number(n).toFixed(1).replace(".", ","); }
  function numero(t) { var n = Number(String(t).replace(",", ".")); return String(t).trim() === "" || isNaN(n) ? "" : n; }
  function vNotas(per) {
    var el = $("#notasApps"); if (!el) return;
    N.archivo = N.r = N.col = null;
    if (!N.per) N.per = per;
    var h = '<h2>🎓 Notas de las apps a Angela · ' + esc(V.grupo) + '</h2>';
    if (!clave()) { el.innerHTML = h + '<p class="nota">Las notas están en tu hoja de Google. Entra una vez como profe en el aula («Soy docente») y vuelve aquí.</p>'; return; }
    el.innerHTML = h + '<p class="nota">Las notas salen de tu hoja de registros. Aquí las revisas y llenas la planilla; tú la subes a Angela.</p>' +
      '<div class="fila"><label class="nota">Asignatura <select class="t" id="nAsig" style="width:auto">' + ["Filosofía", "Formación Vital"].map(function (a) { return '<option' + (a === N.asig ? " selected" : "") + '>' + a + '</option>'; }).join("") + '</select></label>' +
      '<label class="nota">Periodo <select class="t" id="nPer" style="width:auto">' + [1, 2, 3].map(function (n) { return '<option' + (n === Number(N.per) ? " selected" : "") + '>' + n + '</option>'; }).join("") + '</select></label>' +
      '<button class="btn s" id="nTraer">🔄 Traer notas</button></div><div id="nRes"></div>';
    $("#nAsig").onchange = function (e) { N.asig = e.target.value; pintarNotas(); };
    $("#nPer").onchange = function (e) { N.per = Number(e.target.value); pintarNotas(); };
    $("#nTraer").onclick = traerNotas;
    if (N.datos) pintarNotas();
  }
  function traerNotas() {
    var res = $("#nRes"); res.innerHTML = '<p class="nota">Calculando las notas en tu hoja… puede tardar un minuto.</p>';
    post({ accion: "aula_clase_notas", clave: clave() }).then(function (r) {
      if (r && r.ok && Array.isArray(r.notas)) { N.datos = r; pintarNotas(); return; }
      if (r && r.clave === false) { olvidarClave(); vNotas(N.per); return; }
      res.innerHTML = '<div class="alerta amarilla">' + (r && /desconocida/i.test(r.error || "") ? "A tu hoja le falta la versión 9 del archivo Aula. Pégala siguiendo la guía y vuelve a intentarlo." : esc((r && r.error) || "La hoja no respondió bien. Intenta de nuevo.")) + '</div>';
    }).catch(function () { res.innerHTML = '<div class="alerta roja">No pude llegar a tu hoja. Revisa el internet e intenta de nuevo.</div>'; });
  }
  function notasGrupo() { return (N.datos ? N.datos.notas : []).filter(function (x) { return x.grupo === V.grupo && x.asignatura === N.asig && String(x.periodo) === String(N.per) && (!x.grado || x.grado === String(V.grupo).slice(0, 2)); }); }
  function pintarNotas() {
    var res = $("#nRes"); if (!res || !N.datos) return;
    var ns = notasGrupo(), sinFechas = N.asig === "Formación Vital" && N.datos.notas.some(function (x) { return x.periodo === "sin fechas"; });
    N.archivo = N.r = N.col = null;
    res.innerHTML = (N.datos.automatico ? "" : '<div class="alerta amarilla">El cálculo automático está apagado. Ejecuta una vez <b>activarNotas</b> en el Apps Script (está en la guía).</div>') +
      (sinFechas ? '<div class="alerta amarilla">Formación Vital necesita las fechas de los periodos. Escríbelas en ⚙️ Ajustes y trae las notas otra vez.</div>' : "") +
      (!ns.length ? '<p>No hay notas de ' + esc(N.asig) + ' para ' + esc(V.grupo) + ' en el periodo ' + N.per + '.</p>' :
      '<div style="max-height:40vh;overflow:auto"><table class="tabla"><tr><th>Estudiante</th><th>1</th><th>2</th><th>3</th><th>Revisar</th></tr>' + ns.map(function (x) {
        return '<tr><td>' + esc(x.nombre) + '</td>' + x.notas.map(function (n, i) { return '<td title="' + esc(x.apps[i]) + '"><b>' + coma(n) + '</b></td>'; }).join("") + '<td class="nota">' + esc(x.revisar.join("; ")) + '</td></tr>';
      }).join("") + '</table></div><p class="nota">' + leyendaApps(ns) + ' Una raya significa que no hay registro: esa casilla no se toca.</p>' +
      '<h3>Elige la planilla de ' + esc(N.asig) + ' de ' + esc(V.grupo) + ' (.xlsx, descargada de Angela)</h3><input type="file" id="nFile" class="t" accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"><div id="nPlan"></div>');
    var f = $("#nFile"); if (f) f.onchange = function (e) { if (e.target.files[0]) leerPlanillaNotas(e.target.files[0]); };
  }
  function leyendaApps(ns) {
    return [0, 1, 2].map(function (i) { var a = ns.map(function (x) { return x.apps[i]; }).filter(Boolean)[0]; return a ? "Nota " + (i + 1) + ": " + esc(a) + "." : ""; }).filter(Boolean).join(" ");
  }
  function leerPlanillaNotas(archivo) {
    var el = $("#nPlan"); el.innerHTML = '<p class="nota">Leyendo la planilla…</p>';
    window.PLANILLA.leer(archivo).then(function (r) {
      N.archivo = archivo; N.r = r; N.reemplazar = false; N.pares = {};
      N.hallada = !!r.columnas.notas[0]; N.col = N.hallada ? r.columnas.notas.slice() : ["I", "J", "K"];
      cruzarNotas();
    }).catch(function (e) { el.innerHTML = '<div class="alerta roja">' + (e && e.message === "xls" ? "Ese archivo es .xls (Excel antiguo). Guárdalo como .xlsx y vuelve a elegirlo." : "No pude leer el archivo. ¿Es la planilla de Angela en .xlsx?") + '</div>'; });
  }
  function cruzarNotas() {
    var el = $("#nPlan"), r = N.r, ns = notasGrupo(), por = {}, dobles = {}, usados = {}, celdas = [], choques = 0;
    ns.forEach(function (x) { por[claveNombre(x.nombre)] = x; });
    r.estudiantes.forEach(function (p) { var k = claveNombre(p.nombre); dobles[k] = (dobles[k] || 0) + 1; });
    var usa = [0, 1, 2].map(function (i) { return ns.some(function (x) { return x.notas[i] !== ""; }); });
    var filas = r.estudiantes.map(function (p) {
      var k = claveNombre(p.nombre), x = dobles[k] > 1 ? null : por[N.pares[k] || k]; if (x) usados[claveNombre(x.nombre)] = 1;
      return { p: p, x: x, c: [0, 1, 2].map(function (i) {
        var hay = (r.celdas[p.fila] || {})[N.col[i]] || "", n = x ? x.notas[i] : "", vieja = numero(hay);
        if (!usa[i] || n === "") return { hay: hay, n: "" };
        if (hay !== "" && vieja !== n) { choques++; if (!N.reemplazar) return { hay: hay, n: n, choque: true }; }
        if (vieja !== n) celdas.push({ fila: p.fila, col: N.col[i], n: n });
        return { hay: hay, n: n, va: true };
      }) };
    });
    var sin = filas.filter(function (f) { return !f.x; }), sobran = ns.filter(function (x) { return !usados[claveNombre(x.nombre)]; });
    /* nombres parecidos: comparten al menos dos palabras. Solo se unen si el profe toca «Sí, es». */
    var dudas = []; sin.forEach(function (f) { var k = claveNombre(f.p.nombre), a = k.split(" "); if (dobles[k] > 1) return; sobran.forEach(function (x) { var b = claveNombre(x.nombre).split(" "); if (a.filter(function (w) { return w.length > 2 && b.indexOf(w) >= 0; }).length >= 2) dudas.push({ k: k, p: f.p.nombre, x: x.nombre }); }); });
    var otro = r.grupo && r.grupo !== V.grupo, repetidas = N.col.filter(function (c, i) { return usa[i] && N.col.some(function (d, j) { return j !== i && usa[j] && d === c; }); }).length;
    el.innerHTML = (otro ? '<div class="alerta roja">La planilla parece ser de ' + esc(r.grupo) + ', y estás en ' + esc(V.grupo) + '. Revisa antes de seguir.</div>' : "") +
      '<h3>Revisa a qué columna va cada nota</h3>' + (N.hallada ? "" : '<div class="alerta amarilla">No reconocí las casillas 1, 2 y 3 en los títulos. Propuse I, J y K: compáralas con tu planilla.</div>') +
      '<div class="fila">' + [0, 1, 2].map(function (i) { return !usa[i] ? "" : '<label class="nota">Nota ' + (i + 1) + ' <select class="t" data-ncol="' + i + '" style="width:auto;max-width:210px">' + r.columnas.todas.map(function (c) { return '<option value="' + c.col + '"' + (c.col === N.col[i] ? " selected" : "") + '>' + c.col + (c.titulo ? " · " + esc(c.titulo.slice(0, 40)) : "") + '</option>'; }).join("") + '</select></label>'; }).join("") + '</div>' +
      (repetidas ? '<div class="alerta roja">Dos notas van a la misma columna. Corrígelo para poder descargar.</div>' : "") +
      (sin.length ? '<div class="alerta amarilla"><b>Sin registro en las apps, o con el nombre distinto (' + sin.length + '):</b> ' + sin.map(function (f) { return esc(f.p.nombre); }).join(", ") + '. Sus casillas no se tocan.</div>' : "") +
      (sobran.length ? '<div class="alerta amarilla"><b>Tienen nota, pero ese nombre no está en la planilla (' + sobran.length + '):</b> ' + sobran.map(function (x) { return esc(x.nombre); }).join(", ") + '. Corrige el nombre en la hoja «Aula – Estudiantes» o pon la nota a mano.</div>' : "") +
      dudas.map(function (q, i) { return '<div class="alerta">¿<b>' + esc(q.p) + '</b> de la planilla es <b>' + esc(q.x) + '</b> de las apps? <button class="btn s" data-par="' + i + '">Sí, es</button></div>'; }).join("") +
      (choques ? '<label class="rec"><input type="checkbox" id="nReem"' + (N.reemplazar ? " checked" : "") + '><span>La planilla ya tiene ' + choques + (choques === 1 ? ' nota distinta' : ' notas distintas') + '. Reemplazarlas por las de las apps</span></label>' : "") +
      '<div style="max-height:40vh;overflow:auto"><table class="tabla"><tr><th>Fila</th><th>Estudiante</th>' + [0, 1, 2].map(function (i) { return usa[i] ? '<th>' + (i + 1) + ' (' + esc(N.col[i]) + ')</th>' : ""; }).join("") + '</tr>' + filas.map(function (f) {
        return '<tr><td>' + f.p.fila + '</td><td>' + esc(f.p.nombre) + '</td>' + f.c.map(function (c, i) { return !usa[i] ? "" : '<td>' + (c.choque ? '<span class="mal">queda ' + esc(c.hay) + '</span><br><small>app: ' + coma(c.n) + '</small>' : c.va ? '<b>' + coma(c.n) + '</b>' + (c.hay !== "" && numero(c.hay) !== c.n ? '<br><small>antes ' + esc(c.hay) + '</small>' : "") : esc(c.hay || "—")) + '</td>'; }).join("") + '</tr>';
      }).join("") + '</table></div>' +
      '<div class="fila" style="margin-top:8px"><button class="btn v" id="nBajar"' + (repetidas || !celdas.length ? " disabled" : "") + '>⬇️ Descargar planilla con ' + celdas.length + (celdas.length === 1 ? ' nota' : ' notas') + '</button></div><p class="nota">Solo cambian esas casillas. Después sube el archivo a Angela y compara allí un par de estudiantes antes de guardar.</p>';
    $$("[data-ncol]", el).forEach(function (s) { s.onchange = function () { N.col[Number(s.dataset.ncol)] = s.value; N.hallada = true; cruzarNotas(); }; });
    $$("[data-par]", el).forEach(function (s) { s.onclick = function () { var d = dudas[Number(s.dataset.par)]; N.pares[d.k] = claveNombre(d.x); cruzarNotas(); }; });
    var q = $("#nReem"); if (q) q.onchange = function () { N.reemplazar = q.checked; cruzarNotas(); };
    $("#nBajar").onclick = function () {
      window.PLANILLA.escribirNotas(N.archivo, celdas).then(function (o) {
        bajar(o.blob, N.archivo.name.replace(/\.xlsx$/i, "") + " - con notas de las apps.xlsx"); aviso("Planilla lista ✔ Súbela a Angela.");
      }).catch(function () { aviso("No pude escribir la planilla. Intenta de nuevo."); });
    };
  }
  function bitacora(desde, hasta) {
    var fechas = {};
    regs("plan", function (d) { return d.grupo === V.grupo; }).forEach(function (r) { fechas[r.d.fecha] = { plan: r.d }; });
    regs("asis", function (d) { return d.grupo === V.grupo; }).forEach(function (r) { (fechas[r.d.fecha] = fechas[r.d.fecha] || {}).asis = r.d; });
    return Object.keys(fechas).filter(function (f) { return (!desde || f >= desde) && (!hasta || f <= hasta); }).sort().map(function (f) {
      var p = fechas[f].plan || {}, a = fechas[f].asis || {};
      return { fecha: f, periodo: p.periodo || "", tema: p.tema || "", proposito: p.proposito || "", pregunta: p.pregunta || "", recursos: (p.recursos || []).map(function (r) { return r.nombre; }).join(", "), presentes: a.nP || 0, ausentes: ((a.ausentes || []).length + (a.excusa || []).length), cierre: p.cierre || "" };
    });
  }
  function llenarAngela(archivo) {
    var res = $("#aRes"); res.innerHTML = '<p class="nota">Leyendo la planilla…</p>';
    var desde = $("#aDesde").value, hasta = $("#aHasta").value, exc = $("#aExc").checked, horas = $("#aHoras").checked;
    var c = conteoAsistencia(V.grupo, desde, hasta, horas), L = lista(V.grupo), porNombre = {}, porOrden = {};
    L.forEach(function (e) { porNombre[norm(e.nombre)] = e; porOrden[norm(e.nombre).split(" ").sort().join(" ")] = e; });
    window.PLANILLA.leer(archivo).then(function (r) {
      var valores = {}, filas = [], usados = {};
      r.estudiantes.forEach(function (p) {
        var e = porNombre[norm(p.nombre)] || porOrden[norm(p.nombre).split(" ").sort().join(" ")];
        if (e) { usados[e.id] = 1; var x = c[e.id] || { A: 0, E: 0 }, n = x.A + (exc ? x.E : 0); valores[p.fila] = n; filas.push({ p: p, n: n, ok: true }); }
        else filas.push({ p: p, ok: false });
      });
      var faltan = L.filter(function (e) { return !usados[e.id]; }), malos = filas.filter(function (f) { return !f.ok; });
      res.innerHTML = '<h3>Paso 3 · Revisa</h3><p>' + (filas.length - malos.length) + ' de ' + filas.length + ' estudiantes de la planilla coinciden con tu lista. Columna que se llena: <b>' + esc(r.estructura.inas) + '</b> (hoja «' + esc(r.hoja) + '»).</p>' +
        (malos.length ? '<div class="alerta amarilla">No encontré en tu lista a: ' + malos.map(function (f) { return esc(f.p.nombre); }).join(", ") + '. A ellos no les cambio nada.</div>' : "") +
        (faltan.length ? '<div class="alerta">De tu lista no están en la planilla: ' + faltan.map(function (e) { return esc(e.nombre); }).join(", ") + '.</div>' : "") +
        '<div style="max-height:36vh;overflow:auto"><table class="tabla"><tr><th>Fila</th><th>Estudiante</th><th>Inas.</th></tr>' + filas.map(function (f) { return '<tr><td>' + f.p.fila + '</td><td>' + esc(f.p.nombre) + '</td><td>' + (f.ok ? '<b>' + f.n + '</b>' : '<span class="mal">—</span>') + '</td></tr>'; }).join("") + '</table></div>' +
        '<h3>Paso 4 · Descarga la planilla llena y súbela a Angela</h3><button class="btn v" id="aBajar">⬇️ Descargar planilla con inasistencias</button>';
      $("#aBajar").onclick = function () {
        window.PLANILLA.escribirInasistencias(archivo, valores).then(function (o) {
          var nombre = archivo.name.replace(/\.xlsx$/i, "") + " - con inasistencias.xlsx";
          bajar(o.blob, nombre); aviso("Planilla lista ✔ Súbela a Angela.");
        }).catch(function () { aviso("No pude escribir la planilla. Intenta de nuevo."); });
      };
    }).catch(function (e) { res.innerHTML = '<div class="alerta roja">' + (e && e.message === "xls" ? "Ese archivo es .xls (Excel antiguo). Guárdalo como .xlsx y vuelve a elegirlo." : "No pude leer el archivo. ¿Es la planilla de Angela en .xlsx?") + '</div>'; });
  }

  /* ---------------- Utilidades de archivos ---------------- */
  function descargarCSV(filas, nombre) {
    var csv = "\ufeff" + filas.map(function (f) { return f.map(function (x) { x = String(x == null ? "" : x); if (/^[=+\-@]/.test(x)) x = "'" + x; return /[";\n]/.test(x) ? '"' + x.replace(/"/g, '""') + '"' : x; }).join(";"); }).join("\r\n");
    bajar(new Blob([csv], { type: "text/csv;charset=utf-8" }), nombre.replace(/[^\wÁÉÍÓÚÑáéíóúñ .-]/g, "") + ".csv");
  }
  function bajar(blob, nombre) { if (window.AULA_BAJAR) return window.AULA_BAJAR(blob, nombre); var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = nombre; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500); }

  /* ---------------- Hoja inferior ---------------- */
  function hoja(html) {
    cerrarHoja();
    var v = document.createElement("div"); v.className = "velo"; v.id = "velo"; v.innerHTML = '<div class="hoja" role="dialog" aria-modal="true">' + html + '</div>';
    v.addEventListener("click", function (e) { if (e.target === v || e.target.closest("[data-cerrar]")) cerrarHoja(); });
    document.body.appendChild(v);
  }
  function cerrarHoja() { var v = $("#velo"); if (v) v.remove(); }
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { cerrarHoja(); var p = $("#pSalir"); if (p) p.click(); } });

  /* =================================================================
     ⚙️ AJUSTES: horario, periodos, enlaces, datos
     ================================================================= */
  function ajustes() {
    var a = S.ajustes, rec = (a.recesos || []).slice(), hor = (a.horario || []).slice(), per = (a.periodos || []).length ? a.periodos.slice() : [{ n: 1, desde: "", hasta: "" }, { n: 2, desde: "", hasta: "" }, { n: 3, desde: "", hasta: "" }];
    hoja('<button class="btn b s cerrar" data-cerrar>✕</button><h2>⚙️ Ajustes del modo clase</h2>' +
      '<h3>🗓️ Mi horario</h3><p class="nota">Con tu horario, el modo clase abre solo el grupo de cada hora.</p><div id="hor"></div><button class="btn s" id="addH">+ Agregar clase</button>' +
      '<h3>📅 Fechas de los periodos</h3><p class="nota">Las de los 3 periodos del SIEE, cuando el colegio las fije (la Resolución 5140 de 2026 solo fija semestres). Sirven para contar inasistencias, para el resumen y para ajustar las semanas del plan anual.</p>' + per.map(function (p, i) { return '<div class="fila" style="margin-bottom:6px"><b>P' + p.n + '</b><input class="t" type="date" data-pd="' + i + '" value="' + esc(p.desde) + '" style="width:auto"> a <input class="t" type="date" data-ph="' + i + '" value="' + esc(p.hasta) + '" style="width:auto"></div>'; }).join("") +
      '<h3>🏖️ Otras semanas sin clase</h3><p class="nota">Los recesos del calendario 2027 (Resolución 5140 de 2026) ya están incluidos: Semana Santa, 28 de junio al 11 de julio y 11 al 17 de octubre. Agrega aquí solo otra semana completa sin clase que fije el colegio.</p><div id="rec"></div><button class="btn s" id="addR">+ Agregar semanas sin clase</button>' +
      '<h3>📄 App de actas de convivencia</h3><input class="t" id="ajActas" value="' + esc(a.actas || "") + '" placeholder="https://…">' +
      '<div class="fila fin" style="margin-top:12px"><button class="btn v" id="ajGuardar">Guardar ajustes</button></div>' +
      '<h3>☁️ Tu hoja de Google</h3><p class="nota">' + (!clave() ? "Por ahora todo queda en este celular. Para copiarlo en tu hoja, entra una vez como profe en el aula (Soy docente)." : S.servidor === "viejo" ? "Tu hoja aún no tiene el modo clase. Todo queda en este celular hasta que actualices el archivo Aula.gs (pasos en tu guía)." : "Lo que haces aquí se guarda también en tu hoja, en las pestañas «Clase – …».") + (S.ultimaSync ? " Última vez: " + esc(new Date(S.ultimaSync).toLocaleString("es-CO")) + "." : "") + '</p><div class="fila"><button class="btn s c" id="ajSync">🔄 Sincronizar ahora</button></div>' +
      '<h3>🔒 Este celular</h3><p class="nota">Aquí se guardan listas y anotaciones de tus estudiantes. Si prestas o cambias de celular, bórralas.</p><div class="fila">' + (clave() ? '<button class="btn s b" id="ajSalir">Dejar de ser profe en este celular</button>' : "") + '<button class="btn s r" id="ajBorrar">Borrar los datos de este celular</button></div>');
    function pintarH() {
      $("#hor").innerHTML = hor.map(function (h, i) { return '<div class="fila" style="margin-bottom:6px"><select class="t" data-hd="' + i + '" style="width:auto">' + [1, 2, 3, 4, 5, 6].map(function (d) { return '<option value="' + d + '"' + (Number(h.dia) === d ? " selected" : "") + '>' + DIAS[d] + '</option>'; }).join("") + '</select><input class="t" type="time" data-hi="' + i + '" value="' + esc(h.ini) + '" style="width:auto"><input class="t" type="time" data-hf="' + i + '" value="' + esc(h.fin) + '" style="width:auto"><input class="t" data-hg="' + i + '" value="' + esc(h.grupo) + '" placeholder="10B" maxlength="4" style="width:70px;text-transform:uppercase"><input class="t" type="number" min="1" max="4" data-hh="' + i + '" value="' + esc(h.horas || 1) + '" title="horas" style="width:60px"><button class="btn s b" data-hx="' + i + '">✕</button></div>'; }).join("") || '<p class="nota">Sin clases todavía.</p>';
    }
    function leerH() { hor = hor.map(function (h, i) { return { dia: Number($('[data-hd="' + i + '"]').value), ini: $('[data-hi="' + i + '"]').value, fin: $('[data-hf="' + i + '"]').value, grupo: $('[data-hg="' + i + '"]').value.toUpperCase().replace(/[^0-9A-Z]/g, ""), horas: Number($('[data-hh="' + i + '"]').value) || 1 }; }); }
    function pintarR() { $("#rec").innerHTML = rec.map(function (r, i) { return '<div class="fila" style="margin-bottom:6px"><input class="t" data-rn="' + i + '" value="' + esc(r.nombre || "") + '" placeholder="Ej.: Semana Santa" style="flex:1;min-width:120px"><input class="t" type="date" data-rd="' + i + '" value="' + esc(r.desde) + '" style="width:auto"> a <input class="t" type="date" data-rh="' + i + '" value="' + esc(r.hasta) + '" style="width:auto"><button class="btn s b" data-rx="' + i + '" aria-label="Quitar">✕</button></div>'; }).join(""); }
    function leerR() { rec = rec.map(function (r, i) { return { nombre: $('[data-rn="' + i + '"]').value.trim().slice(0, 60), desde: $('[data-rd="' + i + '"]').value, hasta: $('[data-rh="' + i + '"]').value }; }); }
    pintarR();
    $("#addR").onclick = function () { leerR(); rec.push({ nombre: "", desde: "", hasta: "" }); pintarR(); };
    $("#rec").addEventListener("click", function (e) { var x = e.target.closest("[data-rx]"); if (x) { leerR(); rec.splice(Number(x.dataset.rx), 1); pintarR(); } });
    pintarH();
    $("#addH").onclick = function () { leerH(); hor.push({ dia: new Date().getDay() || 1, ini: "07:00", fin: "08:00", grupo: V.grupo, horas: 1 }); pintarH(); };
    $("#hor").addEventListener("click", function (e) { var x = e.target.closest("[data-hx]"); if (x) { leerH(); hor.splice(Number(x.dataset.hx), 1); pintarH(); } });
    $("#ajGuardar").onclick = function () {
      leerH();
      var malos = hor.filter(function (h) { return !/^1[01][A-Z0-9]{1,2}$/.test(h.grupo) || !h.ini || !h.fin || h.fin <= h.ini; });
      if (malos.length) { aviso("Revisa el horario: cada clase necesita grupo (ej. 10B) y una hora final mayor que la inicial."); return; }
      per = per.map(function (p, i) { return { n: p.n, desde: $('[data-pd="' + i + '"]').value, hasta: $('[data-ph="' + i + '"]').value }; });
      var actas = $("#ajActas").value.trim(); if (actas && !/^https:\/\//.test(actas)) { aviso("El enlace de actas debe empezar por https://"); return; }
      leerR(); rec = rec.filter(function (r) { return r.desde || r.hasta; });
      if (rec.some(function (r) { return !r.desde || !r.hasta || r.hasta < r.desde; })) { aviso("Revisa las semanas sin clase: cada una necesita fecha de inicio y de fin."); return; }
      var pm = per.filter(function (p) { return (p.desde && !p.hasta) || (!p.desde && p.hasta) || (p.desde && p.hasta < p.desde); });
      if (pm.length) { aviso("Revisa las fechas del periodo " + pm[0].n + "."); return; }
      S.ajustes = { horario: hor, periodos: per, recesos: rec, actas: actas, grupoInicial: S.ajustes.grupoInicial || "" };
      poner("ajus|1", "ajus", S.ajustes); cerrarHoja(); aviso("Ajustes guardados ✔"); pintar();
    };
    $("#ajSync").onclick = function () { aviso("Sincronizando…"); sincronizar().then(traer).then(function () { pintar(); aviso("Listo ✔"); }); };
    var aS = $("#ajSalir"); if (aS) aS.onclick = function () { cerrarHoja(); salir(); };
    $("#ajBorrar").onclick = function () {
      var n = Object.keys(S.cola).length;
      if (!confirm((n ? "⚠️ Hay " + n + " cambios que todavía no llegan a tu hoja y se perderían.\n\n" : "") + "¿Borrar listas, asistencia y anotaciones de ESTE celular? Lo que ya está en tu hoja de Google se conserva.")) return;
      localStorage.removeItem(LS); location.reload();
    };
  }

  /* =================================================================
     ARRANQUE
     ================================================================= */
  function arrancar() {
    var h = (location.hash || "").slice(1); if (TABS.some(function (t) { return t[0] === h; })) V.tab = h;
    armar(); pintar();
    traer().then(function (ok) { if (ok) pintar(); else pintarSync(); return sincronizar(); });
  }
  window.MODO_CLASE = { S: S, V: V, pintar: pintar, sincronizar: sincronizar, traer: traer, guardarLista: guardarLista, conteo: conteoAsistencia, marcar: marcar, girar: girar };
  arrancar();
})();
