/* Filosofía · cine: los 17 escenarios. Cada uno devuelve su malla, el lugar de cada personaje, la luz y lo que se mueve (adaptado del cine de Saray). */
import * as T from './three.module.min.js';
import {Kit, P, rng, cielo, LUZ, MATE} from './kit.js';
import {ROL} from './gente.js';
export const LUCES = {
  dia:     {cielo: ['#2f9be8', '#a9e0fb', '#fff3d2'], sol: '#fff1cf', si: 3.1, hc: '#cfeeff', hs: '#7fb26a', hi: 1.35, contra: '#ffd58a', ci: .9, sp: [5, 9, 7], niebla: '#cdeaf3', n: [22, 75], exp: 1.02},
  manana:  {cielo: ['#4aa8ee', '#c7ecff', '#ffe3b8'], sol: '#ffe2ab', si: 3.1, hc: '#dff3ff', hs: '#8fc07a', hi: 1.2, contra: '#ffb86b', ci: 1.2, sp: [-7, 6, 6], niebla: '#e3f1ec', n: [16, 62], exp: 1.02},
  tarde:   {cielo: ['#3a4f9e', '#ff9a6b', '#ffd98a'], sol: '#ffbe78', si: 3.2, hc: '#ffc9b0', hs: '#7b8f6a', hi: 1.05, contra: '#ff6f91', ci: 1.8, sp: [-6, 4.5, 6], niebla: '#ffc79a', n: [18, 80], exp: 1.05},
  noche:   {cielo: ['#0b1440', '#22357c', '#5b57a8'], sol: '#ffd9a0', si: 1.9, hc: '#6f8fe0', hs: '#5a4a6a', hi: .95, contra: '#5fa8ff', ci: 2.2, sp: [3, 6, 6], niebla: '#33417f', n: [20, 80], exp: 1.12},
  interior:{cielo: ['#4aa8ee', '#c7ecff', '#fff0cf'], sol: '#ffe9c4', si: 2.7, hc: '#fff6e6', hs: '#c99a72', hi: 1.35, contra: '#9fdcff', ci: 1, sp: [3.5, 6.5, 7], niebla: '#e8f3ee', n: [22, 80], exp: 1},
  estudio: {cielo: ['#141031', '#2b1f5c', '#3a2a70'], sol: '#ffe0b8', si: 2.4, hc: '#a89bff', hs: '#40306a', hi: .85, contra: '#ff5da2', ci: 1.3, sp: [2.5, 6, 6], niebla: '#241a4d', n: [20, 70], exp: 1.1},
  vela:    {cielo: ['#0b1440', '#22357c', '#5b57a8'], sol: '#ffcf8a', si: 2.5, hc: '#ffcf9a', hs: '#6a4a3a', hi: 1, contra: '#5f8fff', ci: 1.3, sp: [2.5, 5.5, 6.5], niebla: '#3a2c3a', n: [20, 80], exp: 1.08},
  nieve:   {cielo: ['#7fa8d8', '#d3e4f5', '#f4f7fb'], sol: '#fff3df', si: 2.5, hc: '#e6f1ff', hs: '#b7a08c', hi: 1.3, contra: '#a7d3ff', ci: 1.3, sp: [3.5, 6.5, 7], niebla: '#dfeaf5', n: [16, 60], exp: 1}
};
/* Partículas suaves: nieve, pétalos, polvo de luz */
function motas(n, col, tam, caja, vel, rand) {
  const g = new T.BufferGeometry(), p = new Float32Array(n * 3); for (let i = 0; i < n; i++) { p[i * 3] = (rand() - .5) * caja[0]; p[i * 3 + 1] = rand() * caja[1]; p[i * 3 + 2] = (rand() - .5) * caja[2] + (caja[3] || 0); }
  g.setAttribute('position', new T.BufferAttribute(p, 3));
  const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d'), q = x.createRadialGradient(16, 16, 0, 16, 16, 16); q.addColorStop(0, '#fff'); q.addColorStop(.5, '#ffffffcc'); q.addColorStop(1, '#fff0'); x.fillStyle = q; x.fillRect(0, 0, 32, 32);
  const m = new T.Points(g, new T.PointsMaterial({color: col, size: tam, map: new T.CanvasTexture(c), transparent: true, depthWrite: false, opacity: .9}));
  m.userData.paso = (t, dt) => { for (let i = 0; i < n; i++) { p[i * 3 + 1] += vel[1] * dt; p[i * 3] += (vel[0] + Math.sin(t + i) * .12) * dt; if (p[i * 3 + 1] < 0) p[i * 3 + 1] = caja[1]; if (p[i * 3 + 1] > caja[1]) p[i * 3 + 1] = 0; } g.attributes.position.needsUpdate = true; };
  return m;
}
function mariposa(col, cx, cy, cz, f) {
  const g = new T.Group(), as = [-1, 1].map(s => { const k = new Kit().pon('bola', col, [s * .045, 0, 0], [.045, .004, .035]).pon('bola', '#fff6d5', [s * .05, .003, .008], [.014, .003, .012]), h = new T.Group(); h.add(k.malla(LUZ, false)); g.add(h); return h; });
  g.userData.paso = t => { const a = t * .6 + f; g.position.set(cx + Math.sin(a) * 1.1, cy + Math.sin(a * 2.3) * .22, cz + Math.cos(a * .8) * .5); g.rotation.y = -a; as[0].rotation.z = Math.sin(t * 17 + f) * .9; as[1].rotation.z = -as[0].rotation.z; }; return g;
}

const D2 = [[-.62, .1, .82], [.62, .1, -.82]], D3 = [[-1.05, .12, .75], [0, -.2, .05], [1.05, .12, -.75]];
const VERDES = ['#3fae66', '#6bc48b', '#9bd9b5'], SECOS = ['#b99a5e', '#cdb27a', '#dfcda0'];
const PI = Math.PI;
/* ---------- piezas propias de filosofía ---------- */
const Q = {
  columna(k, x, z, h = 4, col = '#f3ead6', r = .28) { k.pon('box', col, [x, .1, z], [r * 2.7, .2, r * 2.7]).pon('tubo', col, [x, h / 2 + .1, z], [r, h, r]); for (let i = 0; i < 10; i++) { const a = i / 10 * 2 * PI; k.pon('box', '#d8ccb0', [x + Math.cos(a) * r * .88, h / 2 + .1, z + Math.sin(a) * r * .88], [.03, h * .94, .03], [0, -a, 0]); } k.pon('cil', col, [x, h + .14, z], [r * 1.05, .14, r * 1.05]).pon('box', col, [x, h + .28, z], [r * 2.6, .16, r * 2.6]); },
  templo(k, x, z, n = 6, h = 4, s = 1.2, techo = '#d9693d') { const w = (n - 1) * s; k.pon('box', '#e9dfc6', [x, -.1, z], [w + 2, .5, 4.4]); for (let i = 0; i < n; i++) Q.columna(k, x - w / 2 + i * s, z + 1.4, h); k.pon('box', '#efe4c8', [x, h / 2, z - .4], [w - .6, h, 2.2]).pon('box', '#3a2a22', [x, 1.4, z + .72], [1.2, 2.8, .05]).pon('box', '#f6eedb', [x, h + .62, z + .2], [w + 1.3, .55, 3.6]); for (let i = 0; i < 6; i++) k.pon('box', i ? '#f6eedb' : techo, [x, h + 1 + i * .2, z + .2], [(w + 1.5) * (1 - i / 6), .2, 3.4]); },
  anfora(k, x, z, s = 1, col = '#c4693f', y = 0) { k.pon('bola', col, [x, y + .34 * s, z], [.2 * s, .3 * s, .2 * s]).pon('cil', '#2a1c18', [x, y + .36 * s, z], [.203 * s, .07 * s, .203 * s]).pon('tubo', col, [x, y + .68 * s, z], [.075 * s, .2 * s, .075 * s]).pon('cil', col, [x, y + .79 * s, z], [.1 * s, .04 * s, .1 * s]); for (const a of [-1, 1]) k.pon('dona', col, [x + a * .12 * s, y + .62 * s, z], [.075 * s, .1 * s, .1 * s]); },
  cipres(k, x, z, h = 4) { k.pon('tubo', '#7b5534', [x, .3, z], [.09, .6, .09]).pon('bola', '#2b6b47', [x, h * .52, z], [.42, h * .46, .42]).pon('bola', '#37805a', [x + .1, h * .42, z + .12], [.36, h * .34, .36]); },
  olivo(k, x, z, s = 1) { P.arbol(k, x, z, s, '#8aa36a', '#8a7256'); },
  libros(k, r, x, y, z, n = 4) { const c = ['#8c2f39', '#2c5f7c', '#c08a2e', '#3f6b4a', '#6a4a7c']; for (let i = 0; i < n; i++) k.pon('box', c[(i + (r() * 5 | 0)) % 5], [x + (r() - .5) * .04, y + .03 + i * .055, z], [.3, .05, .22], [0, (r() - .5) * .5, 0]).pon('box', '#f4ead0', [x + .01, y + .03 + i * .055, z + .02], [.28, .036, .205], [0, 0, 0]); },
  hoja(k, x, y, z, ry = 0) { k.pon('box', '#fbf3dc', [x, y + .006, z], [.24, .008, .32], [0, ry, 0]); for (let i = 0; i < 6; i++) k.pon('box', '#6a5a4a', [x, y + .012, z - .11 + i * .042], [.17 - (i === 5 ? .07 : 0), .003, .008], [0, ry, 0]); },
  vela(k, x, y, z) { k.pon('cil', '#c79a3a', [x, y + .015, z], [.06, .03, .06]).pon('cil', '#fbf3dc', [x, y + .11, z], [.022, .17, .022]); (k.llamas = k.llamas || []).push([x, y + .235, z]); },
  biblioteca(k, r, x, z, w = 2, h = 2.7, madera = '#7a4a2a') { k.pon('box', madera, [x, h / 2, z - .16], [w, h, .05]); for (const s of [-1, 1]) k.pon('box', madera, [x + s * w / 2, h / 2, z], [.06, h, .34]); const n = Math.round(h / .44); for (let i = 0; i <= n; i++) { const y = i * (h - .06) / n + .03; if (i < n) P.estante(k, x, y, z, w - .06, 60, r); } k.pon('box', madera, [x, h, z], [w + .12, .07, .4]); },
  chimenea(k, x, z) { k.pon('box', '#e6ddcf', [x, .7, z], [1.7, 1.4, .4]).pon('box', '#1c1412', [x, .52, z + .17], [1.05, .86, .1]).pon('box', '#d3c6b2', [x, 1.44, z + .06], [1.95, .1, .56]).pon('box', '#e6ddcf', [x, 2.4, z - .05], [1.3, 1.9, .3]); for (let i = 0; i < 3; i++) k.pon('cil', '#5a3520', [x - .25 + i * .25, .16, z + .26], [.055, .5, .055], [PI / 2, 0, .3 * (i - 1)]); k.fuego = [x, .3, z + .27]; },
  ventana(k, x, y, z, w, h, cielo = '#bfe6fb') { k.pon('box', '#f6efe0', [x, y, z], [w + .16, h + .16, .05]).pon('box', cielo, [x, y, z + .02], [w, h, .04]); for (let i = 1; i < 3; i++) k.pon('box', '#f6efe0', [x - w / 2 + i * w / 3, y, z + .04], [.04, h, .04]); for (let i = 1; i < 4; i++) k.pon('box', '#f6efe0', [x, y - h / 2 + i * h / 4, z + .04], [w, .035, .04]); },
  cortina(k, x, z, h, col) { for (let i = 0; i < 4; i++) k.pon('cil', col, [x + i * .09, h / 2 + .1, z], [.06, h, .06]); },
  globo(k, x, y, z, s = 1) { k.pon('cil', '#7a4a2a', [x, y + .03 * s, z], [.13 * s, .05 * s, .13 * s]).pon('cil', '#c79a3a', [x, y + .13 * s, z], [.02 * s, .2 * s, .02 * s]).pon('bola', '#5aa9c9', [x, y + .37 * s, z], .17 * s).pon('dona', '#c79a3a', [x, y + .37 * s, z], [.2 * s, .2 * s, .12 * s], [0, .4, .3]); for (const [a, b, c] of [[.1, .06, .12], [-.08, -.04, .13], [.02, .11, .1]]) k.pon('bola', '#8fbf6a', [x + a * s, y + (.37 + b) * s, z + c * .85 * s], [.06 * s, .05 * s, .05 * s]); },
  barco(k, x, z, s = 1, vela = '#f6ead0', y = -.25) { k.en(x, y, z, .5, s); k.pon('bola', '#8a5230', [0, .25, 0], [1.5, .4, .45]).pon('box', '#a4683a', [0, .5, 0], [2.4, .08, .6]).pon('cil', '#6b4026', [0, 1.7, 0], [.05, 2.6, .05]).pon('box', vela, [0, 1.9, .06], [1.5, 1.3, .03]).pon('box', '#d8604a', [0, 1.9, .08], [1.5, .22, .03]); k.casa(); },
  casaGriega(k, x, z, w, h, col = '#fdf6e6') { k.pon('box', col, [x, h / 2, z], [w, h, 2.4]).pon('box', '#d9693d', [x, h + .08, z], [w + .3, .16, 2.7]).pon('box', '#2a7fb8', [x - w * .2, .8, z + 1.21], [.6, 1.6, .04]).pon('box', '#2a7fb8', [x + w * .22, h * .66, z + 1.21], [.45, .5, .04]); },
  casaVieja(k, x, z, w, h, c, techo = '#a94f3a', r = Math.random) { k.pon('box', c, [x, h / 2, z], [w, h, 2]); for (let i = 0; i < 7; i++) k.pon('box', techo, [x, h + .12 + i * .2, z], [(w + .3) * (1 - i / 7.5), .21, 2.3]); const n = Math.max(2, Math.round(w / .8)); for (let i = 0; i < n; i++) for (let j = 0; j < Math.floor(h / 1.05); j++) k.pon('box', '#fffaf0', [x - w / 2 + (i + .5) * w / n, .75 + j, z + 1.01], [.42, .62, .03]).pon('box', r() < .3 ? '#ffe39a' : '#4a6f8c', [x - w / 2 + (i + .5) * w / n, .75 + j, z + 1.03], [.32, .52, .03]); },
  pizarra(k, x, y, z, w, h) { k.pon('box', '#7a5230', [x, y, z], [w + .14, h + .14, .05]).pon('box', '#24443a', [x, y, z + .03], [w, h, .03]); },
  suelo(k, a, b, w, d, z0, paso = .8) { P.piso(k, a, w, d); for (let i = 0; i < w / paso; i++) for (let j = 0; j < d / paso; j++) if ((i + j) % 2) k.pon('box', b, [-w / 2 + (i + .5) * paso, .001, z0 + (j + .5) * paso], [paso, .006, paso]); },
  tablas(k, col, osc, w = 9, d = 7) { P.piso(k, col, w, d); for (let i = 0; i < w / .4; i++) k.pon('box', osc, [-w / 2 + i * .4, .002, 0], [.018, .006, d]); }
};
const S = {
  mileto(k, r) {
    P.piso(k, '#e7d3a4', 16, 7); for (let i = 0; i < 15; i++) k.pon('box', '#d6bf8c', [-7.5 + i * 1.07, .002, 0], [.03, .006, 7]);
    k.pon('box', '#2b9fc9', [0, -.55, -32], [160, .3, 56]); for (let i = 0; i < 26; i++) k.pon('box', '#8fdcec', [(r() - .5) * 50, -.385, -6 - r() * 24], [1 + r() * 2, .02, .05]);
    Q.barco(k, -4.2, -8, 1.15); Q.barco(k, 4.8, -13, 1.3, '#ffe0a8'); Q.barco(k, 13, -20, 1.2); P.montanas(k, r, SECOS, -44, 2, .55);
    k.pon('box', '#cdb68a', [0, .16, -3.2], [16, .5, .35]); for (const x of [-2.5, 0, 2.6]) k.pon('cil', '#8a6a48', [x, .55, -3.1], [.11, .5, .11]);
    Q.anfora(k, -2.55, -.9, 1.15); Q.anfora(k, -3.05, -.55, .95, '#d98a55'); Q.anfora(k, -2.9, -1.35, 1.05); Q.anfora(k, 2.7, -1, 1.1, '#d98a55'); Q.casaGriega(k, 7.2, -4.2, 3.2, 2.9); Q.casaGriega(k, -7.4, -4.4, 3, 2.5);
    k.pon('cil', '#cdb68a', [2.55, .35, .25], [.5, .7, .5]).pon('cil', '#1c3a4a', [2.55, .705, .25], [.4, .02, .4]); /* el pozo */
  },
  agora(k, r) {
    P.piso(k, '#e9d8ae', 40, 12); P.pasto(k, r, 30, 22, 3, 0, -4.4, ['#ffffff', '#ffd23f']); Q.templo(k, 1.2, -8.4, 7, 4.2, 1.35); Q.columna(k, -3.4, -2.6, 3.6); Q.columna(k, -5.2, -2.6, 3.6); k.pon('box', '#f6eedb', [-5, 4, -2.6], [5, .4, 1]); Q.columna(k, 4.2, -2.4, 1.5, '#efe4c8'); k.pon('tubo', '#efe4c8', [3.1, .22, -1.9], [.28, 1.3, .28], [0, 0, PI / 2]);
    P.montanas(k, r, SECOS, -34, 2, .8); k.pon('box', '#cbb27c', [-9, 3, -30], [12, 7, 5]); Q.templo(k, -9, -29, 7, 3.6, 1.3); Q.olivo(k, 7, -5, 1.2); Q.olivo(k, -8, -6, 1.3); Q.anfora(k, -2.6, -1.3, 1);
  },
  jardin(k, r) {
    P.piso(k, '#84bd6a', 40, 14); k.pon('box', '#e3cfa0', [0, .01, .3], [4.6, .03, 3]); P.pasto(k, r, 130, 15, 6, 0, -2.6); for (const x of [-3, -1.6, 1.6, 3]) Q.columna(k, x, -2.1, 2.7, '#f6eedb', .15); for (const z of [-2.35, -1.85]) k.pon('box', '#a4683a', [0, 3.12, z], [7, .1, .1]); for (let i = 0; i < 15; i++) k.pon('box', '#a4683a', [-3.3 + i * .47, 3.2, -2.1], [.07, .07, 1.3]);
    for (let i = 0; i < 40; i++) k.pon('hoja', i % 3 ? '#4f9c4a' : '#76b85a', [-3.4 + r() * 6.8, 3.2 + r() * .15, -2.6 + r()], [.2, .06, .18]); for (let i = 0; i < 9; i++) { const x = -3 + i * .75, y = 2.85; for (let j = 0; j < 7; j++) k.pon('bola', '#7b3fa0', [x + (j % 3 - 1) * .045, y - Math.floor(j / 3) * .06, -1.75], .036); }
    Q.cipres(k, -6, -6, 5); Q.cipres(k, 5.6, -6.5, 5.6); Q.cipres(k, 7.2, -7, 4.6); Q.olivo(k, -4.6, -4.6, 1.15); Q.casaGriega(k, 1, -8, 4, 2.6); P.montanas(k, r, VERDES, -28, 2, .7); Q.anfora(k, -2.7, -.9, 1.05); P.planta(k, 2.7, -.9, 1.2);
  },
  hipona(k, r) {
    Q.suelo(k, '#c98d5c', '#b67747', 9, 7.2, -3.6); P.pared(k, '#e9cfa2', 9, 3.4, -2.4, [.2, 1.85, 1.3, 1.5], '#a97a4a'); P.lados(k, '#e2c596', 9, 3.4, 6, -2.4); Q.biblioteca(k, r, -2.7, -2.05, 2.2, 2.6); Q.biblioteca(k, r, 2.9, -2.05, 2, 2.6);
    P.mesa(k, 2.5, -.75, 1.2, .7, .78, '#8a5230'); Q.hoja(k, 2.4, .82, -.7, .2); Q.libros(k, r, 2.85, .815, -.85, 3); Q.vela(k, 2.1, .815, -.85); P.mesa(k, -2.75, -.95, 1, .6, .7, '#8a5230'); Q.vela(k, -2.6, .735, -.9); for (let i = 0; i < 4; i++) k.pon('cil', '#f0dfb4', [-3 + (i % 2) * .1, .78 + (i > 1 ? .08 : 0), -.95 + .02 * i], [.04, .42, .04], [PI / 2, 0, 0]);
    k.pon('box', '#0f2440', [0, -.6, -30], [90, .3, 40]).pon('bola', '#fff6d5', [3.4, 9, -40], 1.5);
  },
  colonia(k, r) {
    Q.suelo(k, '#b9a98f', '#a69578', 10, 7.2, -3.6); P.pared(k, '#d8cbb2', 10, 4, -2.5); P.lados(k, '#cfc1a6', 10, 4, 6, -2.5);
    for (const x of [-2.9, 0, 2.9]) { k.pon('box', '#a3957b', [x, 1.95, -2.42], [1.16, 2, .08]).pon('cono', '#a3957b', [x, 3.25, -2.42], [.6, .8, .05]); const c = ['#d8433f', '#2f7fd0', '#f2b63c', '#2f9b6a', '#7a4fb0']; for (let i = 0; i < 4; i++) for (let j = 0; j < 7; j++) k.pon('box', c[(i * 2 + j * 3 + (x | 0) + 5) % 5], [x - .375 + i * .25, 1.12 + j * .27, -2.37], [.22, .24, .02]); }
    for (const x of [-1.45, 1.45]) { k.pon('cil', '#efe6d2', [x, 1.9, -2.2], [.13, 3.8, .13]); for (const a of [-1, 1]) k.pon('box', '#efe6d2', [x + a * .45, 3.7, -2.2], [1.1, .13, .13], [0, 0, a * .5]); }
    k.pon('box', '#7a4a2a', [-3.3, .5, -.7], [1, 1, .5]).pon('box', '#8a5a34', [-3.3, 1.06, -.66], [1, .05, .5], [.35, 0, 0]).pon('box', '#f6ecd0', [-3.3, 1.1, -.64], [.5, .03, .34], [.35, 0, 0]); k.pon('box', '#7a4a2a', [3.2, .24, -.9], [1.6, .07, .4]); for (const x of [2.55, 3.85]) k.pon('box', '#7a4a2a', [x, .12, -.9], [.07, .24, .36]); Q.libros(k, r, 3, .275, -.9, 4); k.pon('hoja', '#d99a4a', [3.55, .34, -.88], [.15, .08, .1]);
  },
  taller(k, r) {
    Q.tablas(k, '#b98350', '#a06c3c', 10, 7); P.pared(k, '#ecd9b2', 10, 3.6, -2.5, [1.5, 1.9, 1.9, 1.5], '#7a4a2a'); P.lados(k, '#e4cfa4', 10, 3.6, 6, -2.5); P.montanas(k, r, ['#7fae7a', '#a7c59a'], -22, 2, .7); for (let i = 0; i < 5; i++) Q.casaVieja(k, -3 + i * 2.6, -11, 2, 2 + (i % 3) * .8, ['#e9c79a', '#d9a878', '#f0dcb8'][i % 3], '#b5523a', r);
    /* caballete, máquina voladora, mesa de dibujo */
    for (const a of [-.32, .32]) k.pon('box', '#8a5a34', [-2.9 + a, .85, -1.3], [.05, 1.8, .05], [0, 0, -a * .35]); k.pon('box', '#8a5a34', [-2.9, .72, -1.24], [.9, .05, .1]).pon('box', '#f6ecd0', [-2.9, 1.18, -1.22], [.9, .85, .03]); for (let i = 0; i < 9; i++) k.pon('box', '#a4643a', [-3.15 + (i % 3) * .24, .95 + Math.floor(i / 3) * .2, -1.2], [.17, .12, .01], [0, 0, i * .4]); k.pon('dona', '#5a7f9c', [-2.9, 1.18, -1.2], [.38, .36, .04]);
    for (const a of [-1, 1]) for (let i = 0; i < 5; i++) k.pon('box', i % 2 ? '#d9b98a' : '#e9d0a2', [a * (.3 + i * .36), 3.0 - i * .05, -1.5], [.36, .02, .8 - i * .12], [0, a * i * .06, a * -.12]); k.pon('box', '#8a5a34', [0, 3, -1.5], [.1, .1, 1]).pon('box', '#6b4a30', [0, 3.35, -1.5], [.015, .6, .015]);
    P.mesa(k, 2.8, -1, 1.7, .8, .78, '#8a5230'); Q.hoja(k, 2.5, .82, -.9, .3); Q.hoja(k, 2.85, .82, -.95, -.2); Q.libros(k, r, 3.35, .815, -1, 3); k.pon('cil', '#c4693f', [2.15, .9, -1.15], [.06, .16, .06]); for (let i = 0; i < 4; i++) k.pon('cil', '#d9b98a', [2.12 + i * .02, 1.05, -1.15 + i * .01], [.008, .24, .008], [i * .1 - .15, 0, .1 - i * .06]);
  },
  estufa(k, r) {
    Q.suelo(k, '#efe6d4', '#3b3a44', 9, 7.2, -3.6, .6); P.pared(k, '#cfd8cf', 9, 3.4, -2.4); P.lados(k, '#c3cdc4', 9, 3.4, 6, -2.4); Q.chimenea(k, -2.6, -2.1); Q.ventana(k, .7, 1.9, -2.3, 1.3, 1.5); Q.cortina(k, -.42, -2.18, 2.6, '#8c2f39'); Q.cortina(k, 1.52, -2.18, 2.6, '#8c2f39');
    P.cuadro(k, 2.7, 2.3, -2.29, .8, .6, '#a9c7d8', '#6d7f5a', '#f2d9a0'); P.mesa(k, 2.8, -1.1, 1.4, .75, .78, '#6b3f2a'); Q.globo(k, 3.15, .815, -1.15, 1.1); Q.libros(k, r, 2.6, .815, -1.15, 4); Q.vela(k, 2.28, .815, -.95);
  },
  oates(k, r) {
    Q.tablas(k, '#a9744a', '#94613a', 9, 7); P.pared(k, '#dfe6cf', 9, 3.4, -2.4, [-.9, 1.75, 1.9, 1.5]); P.lados(k, '#d4dcc2', 9, 3.4, 6, -2.4); P.montanas(k, r, VERDES, -20, 2, .5); P.arbol(k, -2.4, -7, 1.3); P.arbol(k, .6, -9, 1.2, '#4aa860'); k.pon('box', '#7cc26a', [0, -.2, -14], [50, .3, 20]);
    Q.biblioteca(k, r, 2.4, -2.05, 2.3, 2.7); P.mesa(k, 2.7, -.9, 1.1, .65, .76, '#7a4a2a'); k.pon('box', '#d8433f', [2.5, .88, -.85], [.17, .17, .17], [0, .5, 0]).pon('bola', '#2f7fd0', [2.9, .895, -.82], .1); P.planta(k, -3.1, -1.3, 1.3); k.pon('box', '#fbf3dc', [-3.1, 1.9, -2.3], [.7, .9, .03]);
  },
  vincennes(k, r) {
    P.piso(k, '#8cc26c', 44, 14); k.pon('box', '#e6d3a6', [0, .01, .3], [5, .03, 9]); P.pasto(k, r, 110, 16, 6, 0, -3); k.pon('box', '#e9dfc8', [0, 4.6, -15], [5, 10, 4]); for (const [x, z] of [[-2.7, -13], [2.7, -13]]) { k.pon('cil', '#f1e8d3', [x, 5, z], [.95, 10.4, .95]).pon('cono', '#4a5a72', [x, 11, z], [1.15, 2, 1.15]); }
    for (let i = 0; i < 9; i++) k.pon('box', '#4a5a72', [-1.4 + (i % 3) * 1.4, 2.6 + Math.floor(i / 3) * 2.4, -12.97], [.45, .9, .05]); k.pon('box', '#e2d6bb', [0, 1.4, -13.2], [30, 2.8, .6]); for (let i = 0; i < 24; i++) k.pon('box', '#e2d6bb', [-14.4 + i * 1.25, 3, -13.2], [.6, .5, .6]);
    for (const x of [-6.4, -4.2, 4.2, 6.4]) P.arbol(k, x, -5.5 + (Math.abs(x) > 5 ? .8 : 0), 1.35, '#4aa053'); for (const s of [-1, 1]) for (let i = 0; i < 5; i++) k.pon('hoja', '#3f8f4c', [s * 2.9, .3, .8 - i * .8], [.4, .38, .42]); k.pon('box', '#cbbd9d', [-1.9, .42, -1.9], [1.5, .1, .45]); for (const x of [-2.45, -1.35]) k.pon('box', '#b8a987', [x, .2, -1.9], [.14, .4, .36]);
  },
  comedor(k, r) {
    Q.tablas(k, '#a9744a', '#94613a', 9, 7); P.pared(k, '#c9d9d2', 9, 3.3, -2.4); P.lados(k, '#bccdc6', 9, 3.3, 6, -2.4); Q.ventana(k, -1.5, 1.85, -2.3, 1.1, 1.4); Q.ventana(k, 1.5, 1.85, -2.3, 1.1, 1.4); P.cuadro(k, 0, 2.15, -2.29, .6, .75, '#6b5a4a', '#4a3a30', '#e9c79a'); k.pon('box', '#7a4a2a', [3.3, 1, -2], [.62, 2, .36]).pon('cil', '#fbf3dc', [3.3, 1.62, -1.8], [.22, .03, .22], [PI / 2, 0, 0]).pon('box', '#26222a', [3.3, 1.69, -1.77], [.02, .15, .01]).pon('box', '#26222a', [3.35, 1.62, -1.77], [.1, .02, .01]).pon('cono', '#7a4a2a', [3.3, 2.15, -2], [.4, .4, .2]);
    k.pon('box', '#7a4a2a', [-3.2, .5, -1.95], [1.4, 1, .5]); Q.libros(k, r, -3.4, 1, -1.95, 4); Q.vela(k, -2.8, 1, -1.9);
    P.mesa(k, 0, .55, 1.5, .8, .6, '#fdf8ec'); for (const x of [-.45, .45]) k.pon('cil', '#cfe0ea', [x, .642, .6], [.13, .015, .13]).pon('bola', '#e8a23c', [x, .65, .6], [.075, .025, .075]); k.pon('tubo', '#d9dfe6', [0, .7, .45], [.12, .14, .12], [PI, 0, 0]); Q.vela(k, .0, .635, .78);
  },
  jena(k, r) {
    Q.tablas(k, '#94643c', '#7f5230', 9, 7); P.pared(k, '#d3b98f', 9, 3.4, -2.4, [0, 1.8, 1.7, 1.5], '#6b4a30'); P.lados(k, '#c8ad82', 9, 3.4, 6, -2.4); for (let i = 0; i < 6; i++) Q.casaVieja(k, -6.5 + i * 2.5, -9 - (i % 2) * 2, 2.1, 2.6 + (i % 3) * .7, ['#e6c48f', '#d79a78', '#c9d0b8'][i % 3], '#8c4634', r); k.pon('box', '#cfd0d2', [4.6, 3.6, -14], [1.5, 7.4, 1.5]).pon('cono', '#4a5a72', [4.6, 8.4, -14], [1.2, 2.6, 1.2]);
    Q.biblioteca(k, r, -2.9, -2.05, 1.9, 2.7, '#5f3a22'); Q.chimenea(k, 3, -2.1); P.mesa(k, -3, -.75, 1.2, .7, .76, '#5f3a22'); for (let i = 0; i < 4; i++) Q.hoja(k, -3.3 + i * .17, .8 + i * .004, -.7 - i * .03, i * .3); Q.vela(k, -2.55, .795, -.9);
  },
  bosque(k, r) {
    P.piso(k, '#6da35a', 44, 14); k.pon('box', '#d6bd8a', [0, .008, 0], [3.8, .03, 12]); P.pasto(k, r, 110, 18, 6, 0, -3); for (let i = 0; i < 18; i++) { const x = (i % 2 ? 1 : -1) * (3 + r() * 8), z = -2.6 - r() * 9, h = 3.6 + r() * 2.6; k.pon('tubo', '#7a5436', [x, h * .2, z], [.12, h * .4, .12]); for (let j = 0; j < 4; j++) k.pon('cono', j % 2 ? '#2f7a4f' : '#3a8a58', [x, h * (.34 + j * .19), z], [1.05 - j * .23, h * .32, 1.05 - j * .23]); }
    P.montanas(k, r, ['#6f9fae', '#9dbccb', '#c5d8df'], -24, 3, 1); k.pon('roca', '#b9b4ab', [-2.3, .25, -1], [.65, .45, .5]).pon('roca', '#a7a299', [2.4, .2, -1.3], [.55, .35, .5]).pon('roca', '#8f8a83', [0, 1.6, -13], [2.6, 3.4, 1.8]); 
  },
  londres(k, r) {
    Q.tablas(k, '#8a5638', '#75462c', 9, 7); k.pon('box', '#7a2f3f', [0, .008, .1], [4.6, .02, 2.6]).pon('box', '#c9974a', [0, .012, .1], [4.2, .02, 2.2]).pon('box', '#7a2f3f', [0, .016, .1], [4, .02, 2]); P.pared(k, '#5f8f86', 9, 3.4, -2.4); P.lados(k, '#558079', 9, 3.4, 6, -2.4); for (let i = 0; i < 12; i++) for (let j = 0; j < 4; j++) k.pon('bola', '#77a69c', [-4.1 + i * .75 + (j % 2) * .37, 1.1 + j * .6, -2.31], [.09, .12, .01]);
    k.pon('box', '#f3ead6', [0, .45, -2.3], [9, .9, .06]); Q.ventana(k, 0, 1.95, -2.3, 1.2, 1.6, '#d5dce3'); Q.cortina(k, -1.05, -2.18, 2.8, '#a33a5a'); Q.cortina(k, .78, -2.18, 2.8, '#a33a5a'); Q.biblioteca(k, r, -3, -2.03, 1.9, 2.6); Q.chimenea(k, 3, -2.1); P.velador(k, -2.75, -.85, .8, .6, .66, '#6b3f2a'); P.taza(k, -2.85, .69, -.85); P.taza(k, -2.55, .69, -.78, '#cfe0ea');
  },
  cafe(k, r) {
    Q.suelo(k, '#f4ecd9', '#c9b28a', 10, 7.2, -3.6, .5); P.pared(k, '#9b2f35', 10, 3.4, -2.5); P.lados(k, '#8c282e', 10, 3.4, 6, -2.5); k.pon('box', '#7a4a2a', [0, .5, -2.4], [10, 1, .08]); for (const x of [-2.6, 0, 2.6]) k.pon('box', '#c79a3a', [x, 2, -2.4], [1.9, 1.3, .05]).pon('box', '#c5dbe2', [x, 2, -2.37], [1.75, 1.15, .03]);
    P.sofa(k, -2.9, -1.85, 1.7, '#a33a3f'); P.sofa(k, 2.9, -1.85, 1.7, '#a33a3f'); for (const x of [-2.9, 2.9]) { P.velador(k, x, -.95, .7, .5, .64, '#f6f1e6'); P.taza(k, x - .15, .67, -.95); } for (const x of [-1.3, 1.3]) P.lampara(k, x, 2.6, -1.4, '#f2d9a0');
    P.velador(k, 0, .55, 1.15, .66, .6, '#f6f1e6'); P.taza(k, -.3, .63, .45); P.taza(k, .32, .63, .5); P.taza(k, 0, .63, .72, '#cfe0ea'); 
  },
  cambridge(k, r) {
    Q.tablas(k, '#9a6a42', '#835634', 9, 7); P.pared(k, '#e4dcc6', 9, 3.4, -2.4); P.lados(k, '#d9d0b8', 9, 3.4, 6, -2.4); Q.pizarra(k, 0, 1.95, -2.3, 3, 1.4); k.pon('box', '#7a5230', [0, 1.18, -2.2], [3, .04, .12]); Q.ventana(k, -3, 1.95, -2.3, 1.1, 1.6); Q.ventana(k, 3, 1.95, -2.3, 1.1, 1.6);
    for (const x of [-3, 3]) { P.silla(k, x, -.9, x > 0 ? -.6 : .6, '#4f7f6a', .42); } P.silla(k, 2.1, -1.5, -.4, '#c9574a', .42); P.mesa(k, -2.1, -1.55, 1, .55, .74, '#7a5230'); Q.libros(k, r, -2.3, .775, -1.55, 3); k.pon('hoja', '#e0a64f', [-1.85, .82, -1.5], [.11, .05, .07]); /* la empanada */
  },
  pasaje(k, r) {
    Q.suelo(k, '#efe4cc', '#8a6f5a', 7, 12, -9, .7); for (const s of [-1, 1]) for (let i = 0; i < 5; i++) { const z = -1.6 - i * 2, c = ['#2f5d5a', '#7a2f3f', '#3b4a72', '#8a5a2a', '#4a3a5e'][(i + (s > 0 ? 2 : 0)) % 5]; k.pon('box', '#e6d8ba', [s * 3.3, 2.2, z], [.6, 4.4, 2]).pon('box', c, [s * 2.98, 1.15, z], [.08, 2.1, 1.6]).pon('box', '#ffe6a8', [s * 2.93, 1.35, z], [.04, 1.35, 1.35]).pon('box', c, [s * 2.9, 2.45, z], [.14, .36, 1.7]).pon('box', '#ffd98a', [s * 2.82, 2.45, z], [.02, .1, 1.1]); for (let j = 0; j < 3; j++) k.pon('box', ['#d8433f', '#2f7fd0', '#2f9b6a', '#f2b63c'][(i + j) % 4], [s * 2.88, .95 + (j % 2) * .1, z - .4 + j * .4], [.05, .35, .2]); k.pon('box', '#4a5a5a', [s * 1.5, 4.9, z], [3.1, .07, .07], [0, 0, s * -.32]); }
    for (let i = 0; i < 4; i++) k.pon('bola', '#fff2c4', [0, 3.6, -2 - i * 2], .16).pon('box', '#4a5a5a', [0, 4.5, -2 - i * 2], [.02, 1.7, .02]); k.pon('box', '#cfe3ea', [0, 2.6, -11], [7, 5.2, .1]); P.planta(k, -2.3, -.8, 1.2, 0, '#7a4a2a'); P.planta(k, 2.3, -.8, 1.2, 0, '#7a4a2a');
  },
  cienaga(k, r) {
    P.piso(k, '#d9b476', 34, 5); k.pon('box', '#4fb0b8', [0, -.25, -20], [120, .3, 35]); for (let i = 0; i < 24; i++) k.pon('box', '#9fe0dd', [(r() - .5) * 44, -.085, -4 - r() * 18], [.8 + r() * 1.6, .02, .05]); for (let i = 0; i < 26; i++) { const x = (r() - .5) * 30, z = -3.4 - r() * 6; k.pon('cil', '#5fae5a', [x, -.07, z], [.3, .02, .24]); if (i % 3 === 0) P.flor(k, x, -.03, z, '#e58ad0', 2.2); }
    for (let i = 0; i < 22; i++) k.pon('hoja', i % 2 ? '#3f8f4c' : '#5aa85f', [-34 + i * 3.2, .8, -34 - r() * 3], [2.6, 2 + r(), 1.4]); P.palmera(k, -4.6, -2, 4.6); P.palmera(k, 4.6, -2.1, 4);
    /* canoa, atarraya y rancho */
    k.en(1.6, -.05, -3.6, .25).pon('bola', '#8a5230', [0, .1, 0], [1.7, .28, .36]).pon('bola', '#5f3a22', [0, .27, 0], [1.45, .14, .25]).pon('cil', '#c9a06a', [.4, .5, 0], [.025, 2.4, .025], [0, 0, 1.25]).casa();
    for (const x of [-3.4, -1.8]) k.pon('cil', '#7a5436', [x, .95, -1.5], [.05, 1.9, .05]); for (let i = 0; i < 9; i++) k.pon('box', '#e9dfc6', [-3.3 + i * .175, 1.15 - Math.sin(i / 8 * PI) * .1, -1.5], [.012, 1.15, .012], [0, 0, i % 2 ? .12 : -.12]); for (let j = 0; j < 6; j++) k.pon('box', '#e9dfc6', [-2.6, .72 + j * .17, -1.5], [1.45, .012, .012]);
    Q.hicotea(k, 1.95, -.7); k.pon('box', '#a9794c', [3.2, .22, -.95], [.7, .4, .45]).pon('hoja', '#8fc7d8', [3.1, .46, -.95], [.2, .06, .09]).pon('hoja', '#a9d8e2', [3.32, .47, -.88], [.2, .06, .09], [0, .5, 0]);
  }
};
Q.hicotea = (k, x, z) => { k.pon('bola', '#5a6b34', [x, .13, z], [.2, .13, .24]).pon('bola', '#d8b84a', [x, .07, z], [.19, .06, .23]).pon('bola', '#7f9248', [x, .13, z + .27], [.06, .055, .08]); for (const s of [-1, 1]) for (const q of [-1, 1]) k.pon('bola', '#7f9248', [x + s * .17, .04, z + q * .14], [.07, .035, .05]).pon('bola', '#111111', [x + s * .035, .155, z + .325], .011); for (let i = 0; i < 5; i++) k.pon('bola', '#75893f', [x + (i % 2 ? .07 : -.07) * (i < 4 ? 1 : 0), .235 - (i > 3 ? -.015 : .012), z + (i < 2 ? .08 : i < 4 ? -.08 : 0)], [.05, .02, .055]); };

/* Un escenario por app. sentados: el velador o la mesa de adelante es suyo */
const CAFE = {x: 0, z: .55, w: 1.15, d: .66, h: .63}, COMEDOR = {x: 0, z: .55, w: 1.5, d: .8, h: .635};
export const PLAN = {
  mileto: {luz: 'manana'}, agora: {luz: 'dia'}, jardin: {luz: 'tarde'}, hipona: {luz: 'vela', noche: 1}, colonia: {luz: 'interior'}, taller: {luz: 'interior'}, estufa: {luz: 'interior'}, oates: {luz: 'interior'}, vincennes: {luz: 'dia'}, jena: {luz: 'vela'}, bosque: {luz: 'manana'}, londres: {luz: 'interior'}, cambridge: {luz: 'interior', tiza: ['¿juego?', 'significado = uso']}, pasaje: {luz: 'tarde'}, cienaga: {luz: 'tarde'},
  comedor: {luz: 'interior', apoyos: [COMEDOR], silla: '#7a4a2a', tabla: [[-1.02, .42, 1.1], [1.75, -.35, -.6], [1.02, .42, -1.1]], sit: [1, 0, 1]},
  cafe: {luz: 'interior', apoyos: [CAFE], silla: '#6b3f2a', tabla: [[-.86, .32, 1], [0, -.18, 0], [.86, .32, -1]], sit: [1, 1, 1]}
};
/* Coloca a los personajes: Nati o Mateo a un lado y quien más discute con ellos al otro */
export function plan(E) {
  const pl = Object.assign({apoyos: []}, PLAN[E.sitio]), jovenes = ['mateo', 'nati'], todos = [...new Set(E.d.map(l => l[0]))], j = todos.filter(x => jovenes.includes(x)), a = todos.filter(x => !jovenes.includes(x));
  const ord = j.length > 1 ? [j[0], a[0], j[1]] : a.length > 1 ? (E.sitio === 'comedor' ? [a[0], a[1], j[0]] : [a[0], j[0], a[1]]) : [a[0], j[0]], tabla = pl.tabla || (ord.length > 2 ? D3 : D2);
  pl.marcas = Object.fromEntries(ord.map((id, i) => [id, {x: tabla[i][0], z: tabla[i][1], ry: tabla[i][2], sit: pl.sit ? pl.sit[i] : 0, y: ['jardin', 'vincennes', 'bosque', 'londres'].includes(E.sitio) ? .024 : 0}])); return pl;
}
export function montar(E) {
  const pl = plan(E), g = new T.Group(), pasos = [], r = rng([...E.sitio].reduce((a, c) => a * 31 + c.charCodeAt(0), 7)), L = LUCES[pl.luz], k = new Kit(), h = new T.Group();
  S[E.sitio](k, r);
  /* cada silla se hace a la medida de quien se sienta */
  for (const id in pl.marcas) { const m = pl.marcas[id]; if (m.sit) P.silla(k, m.x, m.z, m.ry, pl.silla, .338 * ROL[id].alto, m.y || 0); }
  h.add(k.malla(MATE)); g.add(h);
  if (k.llamas) { const m = new Kit(); for (const q of k.llamas) m.pon('bola', '#ffd36b', q, [.018, .042, .018]).pon('bola', '#fff6d5', [q[0], q[1] - .008, q[2]], [.01, .022, .01]); const f = m.malla(LUZ, false); h.add(f); pasos.push(t => { f.position.x = Math.sin(t * 9) * .0015; }); }
  if (k.fuego) { const [x, y, z] = k.fuego; for (let i = 0; i < 5; i++) { const f = new Kit().pon('cono', ['#ff7a2f', '#ffb13b', '#ffe08a'][i % 3], [0, .16, 0], [.09 - i * .008, .34, .06]).malla(LUZ, false); f.position.set(x - .24 + i * .12, y - .06, z + (i % 2) * .03); h.add(f); pasos.push(t => { f.scale.y = .8 + Math.sin(t * (7 + i) + i) * .25; }); } }
  if (pl.tiza) h.add(tiza(pl.tiza, [0, 1.95, -2.255, 2.9, 1.3]));
  if (['agora', 'jardin', 'vincennes', 'bosque', 'cienaga'].includes(E.sitio)) for (let j = 0; j < 3; j++) { const m = mariposa(['#ffcf33', '#1fa3e0', '#ff7f4a'][j], (j - 1) * 1.7, 1.25 + j * .3, -.9 - j * .3, j * 2.1); h.add(m); pasos.push(m.userData.paso); }
  if (pl.noche) { const k2 = new Kit(); for (let j = 0; j < 130; j++) { const a = -PI * (.12 + r() * .76), e = .1 + r() * .9; k2.pon('roca', '#ffffff', [Math.cos(a) * Math.cos(e) * 80, Math.sin(e) * 80, Math.sin(a) * Math.cos(e) * 80], .1 + r() * .16); } h.add(k2.malla(LUZ, false)); }
  h.add(cielo(...L.cielo)); if (['tarde', 'manana', 'vela'].includes(pl.luz)) { const m = motas(46, '#fff2b8', .04, [7, 3, 4, -.6], [.04, .07], r); h.add(m); pasos.push(m.userData.paso); }
  return {grupo: g, pl, luz: L, pasos};
}
function tiza(ls, [x, y, z, w, h]) {
  const c = document.createElement('canvas'); c.width = 1024; c.height = Math.round(1024 * h / w); const q = c.getContext('2d'); q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillStyle = '#f4f1e6'; q.font = `600 ${c.height / 4}px "Segoe Print", "Comic Sans MS", cursive`;
  ls.forEach((l, i) => q.fillText(l, 512, c.height * (i + .6) / (ls.length + .2))); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace;
  const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({map: t, transparent: true})); m.position.set(x, y, z); return m;
}
