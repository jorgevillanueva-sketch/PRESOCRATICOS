/* Filosofía · cine (adaptado del cine de Saray): proyecta la escena de la app en 3D con cámara, luz, actuación y subtítulos. Se carga solo cuando el estudiante abre una escena. */
import * as T from './three.module.min.js';
import {montar} from './escenas.js';
import {persona, posar, mover, actuar} from './gente.js';

const E = (a, b, k) => a + (b - a) * k, V3 = (x, y, z) => new T.Vector3(x, y, z);
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const IC = {
  x: '<path d="M6 6l12 12M18 6L6 18"/>', ant: '<path d="M18 6l-8 6 8 6zM6 6v12"/>', sig: '<path d="M6 6l8 6-8 6zM18 6v12"/>', pla: '<path d="M8 5l11 7-11 7z" fill="currentColor"/>', pau: '<path d="M8 5v14M16 5v14" stroke-width="3.4"/>', rep: '<path d="M5 12a7 7 0 1 0 2.2-5.1M5 4v4h4"/>'
}, ico = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[k]}</svg>`;
let ABIERTA = null;

function elenco(M) {
  const R = {};
  for (const id in M.pl.marcas) { const m = M.pl.marcas[id], o = persona(id); posar(o, m, M.pl); o.zona = m.zona || 0; M.grupo.children[o.zona].add(o.root); R[id] = o; }
  return R;
}
function luces(L) {
  const g = new T.Group(), fre = new T.DirectionalLight('#fff4e6', .95), sol = new T.DirectionalLight(L.sol, L.si), con = new T.DirectionalLight(L.contra, L.ci), hem = new T.HemisphereLight(L.hc, L.hs, L.hi);
  sol.castShadow = true; sol.shadow.mapSize.set(1024, 1024); sol.shadow.bias = -.0006; sol.shadow.normalBias = .03; sol.shadow.radius = 5;
  const c = sol.shadow.camera; c.left = -5; c.right = 5; c.top = 5; c.bottom = -4; c.near = .5; c.far = 26; c.updateProjectionMatrix();
  g.add(fre, fre.target, sol, sol.target, con, con.target, hem); g.userData.fre = fre; g.userData.en = X => { sol.position.set(X + L.sp[0], L.sp[1], L.sp[2]); sol.target.position.set(X, .8, 0); fre.position.set(X - L.sp[0] * .5, 2.2, 8); fre.target.position.set(X, 1.2, 0); con.position.set(X - L.sp[0] * .8, 4, -5); con.target.position.set(X, 1, 0); }; return g;
}
/* Tomas: devuelve posición y punto de mira en coordenadas de la zona */
function toma(tipo, R, ids, quien, asp, fov) {
  const o = R[quien], c = o.cara, tv = Math.tan(fov * Math.PI / 360), th = tv * asp, lado = Math.sign(o.ry) || 1, dir = a => V3(Math.sin(a), 0, Math.cos(a));
  /* la cámara busca el rostro: quien aprende necesita ver la boca */
  const giro = f => Math.max(-.85, Math.min(.85, o.ry * f));
  const cabe = (alto, ancho) => Math.max(alto / 2 / tv, ancho / 2 / th);
  if (tipo === 'cerca') { const d = cabe(.98, .8), a = giro(.95); return {p: c.clone().addScaledVector(dir(a), d).add(V3(0, .04, 0)), m: c.clone().add(V3(lado * .05 * asp, -.1, 0))}; }
  if (tipo === 'medio') { const d = cabe(1.35, 1.15), a = giro(.8); return {p: c.clone().addScaledVector(dir(a), d).add(V3(0, .1, 0)), m: c.clone().add(V3(lado * .16 * Math.min(1, asp), -.3, 0))}; }
  if (tipo === 'hombro') {
    const otro = ids.map(i => R[i]).filter(x => x !== o && x.zona === o.zona).sort((a, b) => Math.sign(b.cara.x - c.x) * lado - Math.sign(a.cara.x - c.x) * lado || a.cara.distanceTo(c) - b.cara.distanceTo(c)).sort((a, b) => (b.cara === o.mira) - (a.cara === o.mira))[0];
    if (otro) { const q = otro.cara, d = q.clone().sub(c).setY(0).normalize(); return {p: q.clone().addScaledVector(d, .62).add(V3(0, .14, .74)), m: c.clone().add(V3(0, -.1, 0)), h: 1}; }
    return toma('medio', R, ids, quien, asp, fov);
  }
  const g = ids.map(i => R[i]).filter(x => x.zona === o.zona), xs = g.map(x => x.cara.x), a = Math.min(...xs), b = Math.max(...xs), y = Math.max(...g.map(x => x.cara.y));
  const z = g.reduce((s, x) => s + x.cara.z, 0) / g.length, am = tipo === 'amplia', d = cabe(am ? (toma.cartel ? 3.1 : 2.5) : 1.7, b - a + (am ? 1.5 : .95));
  return {p: V3((a + b) / 2 + (am ? .5 : -.25), y + (am ? .28 : .05), z + d), m: V3((a + b) / 2, y - (am ? (toma.cartel ? .22 : .55) : .38), z)};
}

export async function abrir(u, opt) {
  if (ABIERTA) ABIERTA.cerrar();
  const {cast, play, stop, quiet} = opt, S = u.story, M = montar(u.esc), ids = Object.keys(M.pl.marcas), llama = !!M.pl.llama; toma.cartel = !!M.pl.cartel;
  let subs = 1, i = -1, corre = false, papel = '', tk = 0, reloj = 0, vivo = true; try { subs = +(localStorage.getItem('filosofia-cine') ?? 1); } catch (e) {}
  const d = document.createElement('dialog'); d.className = 'cinema'; d.setAttribute('aria-label', 'Escena animada: ' + u.ep);
  d.innerHTML = `<div class="ci-top"><b>${esc(u.ep)}</b><button class="ci-b" data-k="x" aria-label="Cerrar la escena">${ico('x')}</button></div>
<div class="ci-vista"><canvas aria-hidden="true"></canvas><div class="ci-tit"><b>${esc(u.ep)}</b><span>${esc(u.scene)}</span></div><div class="ci-fin" hidden></div></div>
<div class="ci-sub" aria-live="polite"></div>
<div class="ci-man"><div class="ci-pas" aria-hidden="true">${S.map(() => '<i></i>').join('')}</div><div class="ci-fila"><button class="ci-b" data-k="ant" aria-label="Frase anterior">${ico('ant')}</button><button class="ci-b ci-g" data-k="pla" autofocus aria-label="Pausar">${ico('pau')}</button><button class="ci-b" data-k="sig" aria-label="Frase siguiente">${ico('sig')}</button></div>
<div class="ci-op"><label>Subtítulos <select data-k="subs"><option value="1">Sí</option><option value="0">No</option></select></label><label>Actúa <select data-k="papel"><option value="">Solo mirar</option>${ids.filter(k => S.some(l => l[0] === k)).map(k => `<option value="${k}">${esc(cast[k].name)}</option>`).join('')}</select></label></div></div>`;
  const $ = q => d.querySelector(q), cv = $('canvas'); let ren;
  try { ren = new T.WebGLRenderer({canvas: cv, antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: !!opt.foto}); } catch (e) { throw e; }
  ren.shadowMap.enabled = true; ren.shadowMap.type = T.PCFSoftShadowMap; ren.toneMapping = T.NeutralToneMapping; ren.toneMappingExposure = M.luz.exp; ren.autoClear = false;
  let dpr = Math.min(2, window.devicePixelRatio || 1); ren.setPixelRatio(dpr);
  const esco = new T.Scene(); esco.add(M.grupo); esco.fog = new T.Fog(M.luz.niebla, ...M.luz.n); const lz = luces(M.luz); esco.add(lz);
  const R = elenco(M), FOV = 30, cams = M.grupo.children.map(() => { const c = new T.PerspectiveCamera(FOV, 1, .08, 130); c.userData = {p: V3(0, 1.5, 5), m: V3(0, 1.4, 0), de: null, t: 0}; return c; });
    let W = 0, H = 0, reparte = .5, meta = .5;
  const vertical = () => W < H, panel = z => !llama ? [0, 0, W, H] : vertical() ? (z ? [0, 0, W, H * (1 - reparte)] : [0, H * (1 - reparte), W, H * reparte]) : (z ? [W * reparte, 0, W * (1 - reparte), H] : [0, 0, W * reparte, H]);
  const medir = () => { const r = $('.ci-vista').getBoundingClientRect(); W = Math.max(2, Math.round(r.width)); H = Math.max(2, Math.round(r.height)); ren.setSize(W, H, false); };
  const corte = (z, tipo, quien) => { const c = cams[z], P = llama ? (meta = quienZona(quien) ? .4 : .6, vertical() ? W / (H * .6) : W * .6 / H) : W / H, s = toma(tipo, R, ids, quien, P, FOV); c.userData.p.copy(s.p); c.userData.m.copy(s.m); c.userData.t = 0; c.userData.dir = (i % 2 ? 1 : -1); c.userData.tipo = tipo; c.userData.quien = quien; };
  const quienZona = q => R[q] ? R[q].zona : 0;
  const primero = z => ids.find(k => R[k].zona === z);
  function encuadre() {
    const q = i >= 0 ? S[i][0] : ids[0], prev = i > 0 ? S[i - 1][0] : '';
    if (llama) { for (const z of [0, 1]) { const g = ids.filter(k => R[k].zona === z), k = quienZona(q) === z && i >= 0 ? q : primero(z); corte(z, g.length > 1 ? 'dos' : 'medio', k); } if (i < 0) meta = .5; else meta = quienZona(q) ? .42 : .58; return; }
    const n = S.length, lista = i < 0 ? 'amplia' : i === 0 ? 'dos' : i === n - 1 ? 'dos' : q === prev ? 'cerca' : ['hombro', 'cerca', 'medio', 'hombro', 'dos', 'cerca'][i % 6];
    const tipo = lista === 'dos' && ids.length > 2 && i > 0 && i < n - 1 ? 'medio' : lista === 'hombro' && W / H < .8 ? 'medio' : lista;
    corte(0, tipo, q);
  }
  const sub = () => {
    const c = $('.ci-sub'); if (i < 0 || i >= S.length) return void (c.innerHTML = '');
    const [q, en] = S[i], mio = papel === q; c.style.setProperty('--c', cast[q].color);
    c.innerHTML = `<b class="q">${mio ? 'Tu turno: ' : ''}${esc(cast[q].name)}</b>${subs || mio ? `<p>${esc(en)}</p>` : '<p class="oido">Escucha y mira</p>'}${mio ? '<button class="ci-ya">Ya lo dije</button>' : ''}`;
    const y = c.querySelector('.ci-ya'); if (y) y.onclick = () => seguir();
  };
  const pinta = () => { d.querySelectorAll('.ci-pas i').forEach((x, k) => x.className = k < i ? 'y' : k === i ? 'on' : ''); const b = $('[data-k=pla]'); b.innerHTML = ico(corre ? 'pau' : 'pla'); b.setAttribute('aria-label', corre ? 'Pausar' : 'Reproducir'); };
  const calla = () => { clearTimeout(reloj); tk++; stop(); for (const k in R) R[k].habla = 0; };
  function decir() {
    calla(); const my = tk, [q, en] = S[i]; $('.ci-tit').classList.add('fuera'); $('.ci-fin').hidden = true;
    actuar(R, S, i, llama, opt.voz); encuadre(); sub(); pinta();     const o = R[q]; if (papel === q) return void (o.habla = 0);
    const fin = () => { if (my !== tk) return; o.habla = 0; clearTimeout(reloj); if (corre) reloj = setTimeout(() => my === tk && seguir(), 380 + (i * 137 % 5) * 90); };
    if (opt.mudo) return; play(i, q, {onend: fin}); reloj = setTimeout(fin, 4500 + en.length * 125);
  }
  function seguir() { if (i + 1 < S.length) { i++; decir(); } else acaba(); }
  function acaba() {
    calla(); corre = false; i = S.length; encuadreFin(); pinta(); sub(); const f = $('.ci-fin'); f.hidden = false;
    f.innerHTML = `<b>${papel ? '¡Buena actuación!' : 'Para pensar'}</b><p>${esc(u.p)}</p><p class="ci-fu">Diálogo imaginado a partir de: ${esc(u.f)}</p><div class="row"><button class="btn" data-f="ir">Ir a la estación</button><button class="btn alt" data-f="act">${papel ? 'Repetir' : 'Actuar una parte'}</button><button class="btn alt" data-f="x">Cerrar</button></div>`;
    f.querySelector('.btn').focus(); f.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { const k = b.dataset.f; if (k === 'x') return cerrar(); if (k === 'ir') { cerrar(); return opt.ir(); } if (!papel) { papel = ids.find(q => q === 'nati' || q === 'mateo') || S[0][0]; $('[data-k=papel]').value = papel; } empezar(); });
    if (opt.alfin) opt.alfin(papel);
  }
  const encuadreFin = () => { if (!llama) corte(0, 'amplia', ids[0]); };
  const pon = v => { subs = v; $('[data-k=subs]').value = v; try { localStorage.setItem('filosofia-cine', v); } catch (e) {} sub(); };
  function empezar() { calla(); i = -1; corre = true; $('.ci-fin').hidden = true; $('.ci-tit').classList.remove('fuera'); encuadre(); sub(); pinta(); const my = tk; reloj = setTimeout(() => my === tk && corre && seguir(), quiet ? 1400 : 2900); }
  function cerrar() { if (!vivo) return; vivo = false; calla(); obs.disconnect(); esco.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material && o.material.map) o.material.map.dispose(); }); ren.dispose(); ren.forceContextLoss(); d.close(); d.remove(); ABIERTA = null; if (opt.alcerrar) opt.alcerrar(); }
  d.addEventListener('cancel', e => { e.preventDefault(); cerrar(); });
  $('[data-k=x]').onclick = cerrar; $('[data-k=ant]').onclick = () => { corre = true; i = Math.max(0, Math.min(S.length, i) - 1); decir(); }; $('[data-k=sig]').onclick = () => { corre = true; seguir(); };
  $('[data-k=pla]').onclick = () => { if (corre) { corre = false; calla(); pinta(); } else if (i >= S.length || i < 0) empezar(); else { corre = true; decir(); } };
  $('[data-k=subs]').onchange = e => pon(+e.target.value); $('[data-k=subs]').value = subs; $('[data-k=papel]').onchange = e => { papel = e.target.value; empezar(); };
  document.body.append(d); d.showModal(); medir(); const obs = new ResizeObserver(() => { medir(); if (opt.foto) return pintar(2.2, .001); if (vivo) i >= S.length ? encuadreFin() : encuadre(); }); obs.observe($('.ci-vista'));
  /* --- bucle --- */
  let ult = performance.now(), t0 = ult, lento = 0, cuadros = 0; const tmp = V3(), tm2 = V3();
  function cuadro(ms) {
    if (!vivo) return; const dt = Math.min(.05, (ms - ult) / 1000), t = (ms - t0) / 1000; ult = ms;
    /* si el teléfono va lento, baja la resolución antes que la fluidez */
    if (!opt.foto && t > 1 && cuadros++ < 400) { lento = E(lento, ms - cuadro.a, .06); if (cuadros > 40 && lento > 36 && dpr > .8) { dpr = Math.max(.8, dpr * .8); ren.setPixelRatio(dpr); medir(); cuadros = 0; lento = 0; } } cuadro.a = ms;
    pintar(t, dt); requestAnimationFrame(cuadro);
  }
  function pintar(t, dt) {
    for (const k in R) mover(R[k], t, dt, quiet); if (!quiet) M.pasos.forEach(f => f(t, dt));
    reparte = E(reparte, meta, quiet ? 1 : Math.min(1, dt * 3.2)); ren.setScissorTest(false); ren.clear(); ren.setScissorTest(true);
    cams.forEach((c, z) => {
      const [x, y, w, h] = panel(z), g = c.userData; g.t += dt; const X = M.grupo.children[z].position.x, k = quiet ? 0 : Math.min(1, g.t / 9), am = g.tipo === 'amplia';
      tmp.copy(g.m).sub(g.p); tm2.copy(g.p).addScaledVector(tmp, am ? k * .16 : g.tipo === 'cerca' ? k * .07 : k * .05); tm2.x += (g.dir || 1) * k * (am ? .35 : .09); if (!quiet) { tm2.y += Math.sin(t * .7) * .006; tm2.x += Math.sin(t * .53) * .006; }
      c.position.set(tm2.x + X, tm2.y, tm2.z); c.aspect = w / h; c.updateProjectionMatrix(); c.lookAt(g.m.x + X, g.m.y, g.m.z);
      M.grupo.children.forEach((q, j) => { q.visible = j === z; }); lz.userData.en(X); /* una luz suave acompaña a la cámara, para que el rostro nunca quede a oscuras */ lz.userData.fre.position.copy(c.position); lz.userData.fre.target.position.set(g.m.x + X, g.m.y, g.m.z); lz.updateMatrixWorld(true);
      ren.setViewport(x, y, w, h); ren.setScissor(x, y, w, h); ren.render(esco, c);
    });
  }
  ABIERTA = {cerrar, get i() { return i; }, get corre() { return corre; }, ir: (k, quieto) => { calla(); corre = !quieto; if (k < 0) { i = -1; encuadre(); } else { i = k; decir(); } }, foto: (k, t = 2.2) => { calla(); i = k; if (k < 0) { encuadre(); sub(); } else decir(); reparte = meta; for (let q = 0; q < 40; q++) pintar(t - 1 + q / 40, .025); return cv; }, empezar, pon, fin: acaba, d};
  if (opt.foto) vivo = true; else { empezar(); requestAnimationFrame(cuadro); }
  return ABIERTA;
}
