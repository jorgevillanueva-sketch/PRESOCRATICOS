/* Filosofía · cine (adaptado del cine de Saray): piezas para armar escenarios. Todo lo quieto de una escena se funde en una sola malla con color por vértice, para que vaya fluido en celulares. */
import * as T from './three.module.min.js';
export const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const G = {
  box: new T.BoxGeometry(1, 1, 1), cil: new T.CylinderGeometry(1, 1, 1, 18), cono: new T.ConeGeometry(1, 1, 10), bola: new T.SphereGeometry(1, 18, 12), roca: new T.IcosahedronGeometry(1, 1), hoja: new T.IcosahedronGeometry(1, 2),
  tubo: new T.CylinderGeometry(.75, 1, 1, 10), dona: new T.TorusGeometry(1, .16, 8, 22), cap: new T.CapsuleGeometry(1, 1, 6, 14), disco: new T.CircleGeometry(1, 28)
};
export const geo = G;
const NI = {}; const flat = k => NI[k] = NI[k] || (G[k].index ? G[k].toNonIndexed() : G[k].clone());
export class Kit {
  constructor() { this.p = []; this.n = []; this.c = []; this.m = new T.Matrix4(); this.q = new T.Quaternion(); this.e = new T.Euler(); this.base = new T.Matrix4(); this.z = []; }
  /* pon('box', color, [x,y,z], [sx,sy,sz], [rx,ry,rz]) */
  pon(k, col, at, s = [1, 1, 1], r = [0, 0, 0]) {
    const g = typeof k === 'string' ? flat(k) : k.index ? k.toNonIndexed() : k;
    if (typeof s === 'number') s = [s, s, s];
    this.m.compose(new T.Vector3(...at), this.q.setFromEuler(this.e.set(...r)), new T.Vector3(...s)).premultiply(this.base);
    if (Kit.graba) this.z.push({k: typeof k === 'string' ? k : k.tipo || '', m: this.m.clone(), col});
    const nm = new T.Matrix3().getNormalMatrix(this.m), P = g.attributes.position, N = g.attributes.normal, v = new T.Vector3(), c = new T.Color(col);
    for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i).applyMatrix4(this.m); this.p.push(v.x, v.y, v.z); v.fromBufferAttribute(N, i).applyMatrix3(nm).normalize(); this.n.push(v.x, v.y, v.z); this.c.push(c.r, c.g, c.b); }
    return this;
  }
  en(x, y, z, ry = 0, s = 1) { this.base = new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(0, ry, 0)), new T.Vector3(s, s, s)); return this; }
  casa() { this.base = new T.Matrix4(); return this; }
  malla(mat, sombra = true) {
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(this.n, 3)); g.setAttribute('color', new T.Float32BufferAttribute(this.c, 3));
    const m = new T.Mesh(g, mat || MATE); m.castShadow = sombra; m.receiveShadow = true; if (Kit.graba) m.userData.z = this.z; return m;
  }
}
export const MATE = new T.MeshStandardMaterial({vertexColors: true, roughness: .82, metalness: 0});
export const LUZ = new T.MeshBasicMaterial({vertexColors: true, fog: false, toneMapped: true});

/* ---------- Cielo ---------- */
export function cielo(top, mid, low) {
  const g = new T.SphereGeometry(90, 24, 16), P = g.attributes.position, c = [], a = new T.Color(top), b = new T.Color(mid), d = new T.Color(low), r = new T.Color();
  for (let i = 0; i < P.count; i++) { const h = P.getY(i) / 90; h > .12 ? r.lerpColors(b, a, Math.min(1, (h - .12) / .6)) : r.lerpColors(d, b, Math.max(0, Math.min(1, (h + .05) / .17))); c.push(r.r, r.g, r.b); }
  g.setAttribute('color', new T.Float32BufferAttribute(c, 3));
  return new T.Mesh(g, new T.MeshBasicMaterial({vertexColors: true, side: T.BackSide, fog: false, depthWrite: false}));
}

/* ---------- Muebles y naturaleza ---------- */
export const P = {
  piso(k, col, w = 60, d = 60, y = 0) { k.pon('box', col, [0, y - .1, 0], [w, .2, d]); },
  /* Pared del fondo con ventana: [centro x, centro y, ancho, alto] */
  pared(k, col, w, h, z, v, marco = '#fffaf0') {
    if (!v) return k.pon('box', col, [0, h / 2, z], [w, h, .16]);
    const [x, y, a, b] = v, l = x - a / 2 + w / 2, r = w / 2 - x - a / 2;
    if (l > 0) k.pon('box', col, [-w / 2 + l / 2, h / 2, z], [l, h, .16]); if (r > 0) k.pon('box', col, [w / 2 - r / 2, h / 2, z], [r, h, .16]);
    k.pon('box', col, [x, (y - b / 2) / 2, z], [a, y - b / 2, .16]).pon('box', col, [x, (h + y + b / 2) / 2, z], [a, h - y - b / 2, .16]);
    for (const [px, py, sx, sy] of [[x, y - b / 2, a + .16, .09], [x, y + b / 2, a + .16, .09], [x - a / 2, y, .09, b], [x + a / 2, y, .09, b], [x, y, .05, b], [x, y, a, .05]]) k.pon('box', marco, [px, py, z + .03], [sx, sy, .2]);
    k.pon('box', marco, [x, y - b / 2 - .05, z + .16], [a + .3, .06, .26]);
  },
  lados(k, col, w, h, d, z) { for (const s of [-1, 1]) k.pon('box', col, [s * w / 2, h / 2, z + d / 2], [.16, h, d]); },
  mesa(k, x, z, w = 1.4, d = .8, h = .74, col = '#b9763f') { k.pon('box', col, [x, h, z], [w, .07, d]); for (const a of [-1, 1]) for (const b of [-1, 1]) k.pon('box', col, [x + a * (w / 2 - .07), h / 2, z + b * (d / 2 - .07)], [.07, h, .07]); },
  /* Mesa de café con una sola pata: deja sitio a las rodillas */
  velador(k, x, z, w = 1, d = .64, h = .6, col = '#ffffff') { k.pon('box', col, [x, h, z], [w, .06, d]).pon('cil', '#39434d', [x, h / 2, z], [.035, h - .06, .035]).pon('cil', '#39434d', [x, .02, z], [.17, .035, .17]); },
  /* h es la altura del asiento */
  silla(k, x, z, ry = 0, col = '#d9822b', h = .36, y = 0) { k.en(x, y, z, ry); k.pon('box', col, [0, h - .025, -.035], [.42, .05, .45]).pon('box', col, [0, h + .31, -.265], [.42, .18, .04]); for (const a of [-1, 1]) { k.pon('box', col, [a * .185, h + .18, -.265], [.04, .44, .04]); for (const b of [-1, 1]) k.pon('box', col, [a * .185, (h - y) / 2 - y / 2 - .02, -.02 + b * .175], [.04, h + y - .04, .04]); } k.casa(); },
  sofa(k, x, z, w, col, ry = 0) { k.en(x, 0, z, ry); k.pon('box', col, [0, .25, 0], [w, .34, .8]).pon('box', col, [0, .62, -.33], [w, .62, .2]); for (const s of [-1, 1]) k.pon('box', col, [s * (w / 2 + .07), .4, 0], [.2, .56, .84]); const c2 = new T.Color(col).offsetHSL(.03, 0, .1).getStyle(); for (let i = 0; i < 2; i++) k.pon('box', c2, [(i - .5) * w / 2, .47, .05], [w / 2 - .06, .14, .66]); k.casa(); },
  estante(k, x, y, z, w, n, rand) { k.pon('box', '#a4683a', [x, y, z], [w, .05, .28]); let p = x - w / 2 + .06; const cs = ['#e2473f', '#1f7fd1', '#ffc02e', '#12a06a', '#7a4fd8', '#ff7f4a', '#f4efe2']; while (p < x + w / 2 - .1 && n--) { const h = .2 + rand() * .14, t = .04 + rand() * .035; k.pon('box', cs[Math.floor(rand() * cs.length)], [p + t / 2, y + h / 2 + .02, z], [t, h, .2]); p += t + .006; } },
  planta(k, x, z, s = 1, y = 0, maceta = '#d9603b') { k.pon('tubo', maceta, [x, y + .16 * s, z], [.17 * s, .32 * s, .17 * s], [Math.PI, 0, 0]); for (let i = 0; i < 9; i++) { const a = i * 2.4, r = .16 + (i % 3) * .07; k.pon('hoja', i % 2 ? '#1f9d57' : '#37b86b', [x + Math.cos(a) * r * s, y + (.5 + (i % 4) * .12) * s, z + Math.sin(a) * r * s], [.055 * s, .2 * s, .11 * s], [Math.sin(a) * .7, -a, Math.cos(a) * -.7]); } },
  cuadro(k, x, y, z, w, h, c1, c2, c3) { k.pon('box', '#7a4b2a', [x, y, z], [w + .08, h + .08, .04]).pon('box', c1, [x, y, z + .02], [w, h, .03]).pon('box', c2, [x, y - h * .28, z + .035], [w, h * .42, .02]).pon('bola', c3, [x + w * .2, y + h * .16, z + .04], [h * .13, h * .13, .01]); },
  arbol(k, x, z, s = 1, col = '#2fa35a', tr = '#8a5a34') { k.pon('tubo', tr, [x, .7 * s, z], [.13 * s, 1.5 * s, .13 * s]); const c2 = new T.Color(col).offsetHSL(.02, .02, .07).getStyle(); for (const [a, b, c, r, q] of [[0, 1.9, 0, .75, 0], [.5, 1.6, .1, .52, 1], [-.48, 1.65, -.1, .55, 1], [.1, 2.35, -.12, .52, 1], [0, 1.6, .45, .48, 0]]) k.pon('roca', q ? c2 : col, [x + a * s, b * s, z + c * s], [r * s, r * .86 * s, r * s], [a, b, c]); },
  /* Palma de cera del Quindío: tronco altísimo y corona pequeña */
  palma(k, x, z, h = 7, s = 1) { k.pon('cil', '#d9d3c0', [x, h / 2, z], [.1 * s, h, .1 * s]); for (let i = 1; i < h * 1.4; i++) k.pon('cil', '#a89f88', [x, i / 1.4, z], [.106 * s, .03, .106 * s]); for (let i = 0; i < 11; i++) { const a = i / 11 * 6.283; for (let j = 0; j < 3; j++) k.pon('box', j ? '#2c8f55' : '#4db873', [x + Math.cos(a) * (.3 + j * .32) * s, h + (.16 - j * j * .11) * s, z + Math.sin(a) * (.3 + j * .32) * s], [.38 * s, .025, (.2 - j * .04) * s], [0, -a, -.1 - j * .42]); } },
  palmera(k, x, z, h = 4) { for (let i = 0; i < 6; i++) k.pon('cil', i % 2 ? '#a9794c' : '#b98957', [x + i * i * .03, (i + .5) * h / 6, z], [.12, h / 6 + .03, .12], [0, 0, -.05 * i]); const X = x + .95; for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283; for (let j = 0; j < 4; j++) k.pon('box', j % 2 ? '#2a9a58' : '#45b86d', [X + Math.cos(a) * (.25 + j * .4), h + .1 - j * j * .1, z + Math.sin(a) * (.25 + j * .4)], [.46, .03, .3 - j * .05], [0, -a, .1 - j * .32]); } },
  cafeto(k, x, z, s = 1, rand = Math.random) { for (let i = 0; i < 4; i++) k.pon('roca', i % 2 ? '#1d7f45' : '#2a9a55', [x + (rand() - .5) * .3 * s, (.3 + i * .24) * s, z + (rand() - .5) * .3 * s], [(.42 - i * .06) * s, .26 * s, (.42 - i * .06) * s], [rand(), rand(), 0]); for (let i = 0; i < 9; i++) { const a = rand() * 6.28; k.pon('bola', rand() < .75 ? '#e0322f' : '#f3b02b', [x + Math.cos(a) * .4 * s, (.3 + rand() * .7) * s, z + Math.sin(a) * .4 * s], .042 * s); } },
  montanas(k, rand, cols, z0 = -26, n = 3, alto = 1) { for (let f = n - 1; f >= 0; f--) for (let i = -6; i <= 6; i++) { const h = (3.2 + rand() * 3 + f * 2.6) * alto; k.pon('hoja', cols[f % cols.length], [i * 8 + rand() * 4, -1.2, z0 - f * 11 - rand() * 3], [8 + rand() * 4, h, 6], [0, rand(), 0]); } },
  flor(k, x, y, z, col, s = 1) { for (let i = 0; i < 5; i++) { const a = i * 1.2566; k.pon('bola', col, [x + Math.cos(a) * .05 * s, y, z + Math.sin(a) * .05 * s], [.035 * s, .015 * s, .035 * s]); } k.pon('bola', '#ffd23f', [x, y + .01, z], .022 * s); },
  pasto(k, rand, n, w, d, x0 = 0, z0 = 0, flores = ['#ff5d8f', '#ffd23f', '#ffffff', '#b46bff']) { for (let i = 0; i < n; i++) { const x = x0 + (rand() - .5) * w, z = z0 + (rand() - .5) * d; if (Math.abs(x) < 1.5 && z > -1 && z < 5) continue; if (rand() < .3) { k.pon('box', '#2f9b55', [x, .09, z], [.012, .18, .012]); this.flor(k, x, .19, z, flores[Math.floor(rand() * flores.length)], 1.3); } else for (let j = 0; j < 3; j++) k.pon('cono', j % 2 ? '#48b765' : '#5fcb74', [x + (rand() - .5) * .12, .09, z + (rand() - .5) * .1], [.018, .2 + rand() * .1, .018], [(rand() - .5) * .6, 0, (rand() - .5) * .6]); } },
  /* Casa del Eje Cafetero: paredes blancas, zócalo y puertas de colores, balcón y teja de barro */
  colonial(k, x, z, w, c1, c2, ry = 0, pisos = 2) {
    k.en(x, 0, z, ry); const h = pisos * 2.5; k.pon('box', '#fffdf4', [0, h / 2, 0], [w, h, 3]).pon('box', c1, [0, .4, .02], [w + .02, .8, 3.02]);
    const n = Math.max(2, Math.round(w / 1.5));
    for (let i = 0; i < n; i++) { const px = -w / 2 + (i + .5) * w / n; k.pon('box', c2, [px, 1.12, 1.5], [.86, 2.2, .1]).pon('box', c1, [px, 1.1, 1.54], [.66, 2, .08]).pon('box', c2, [px, 1.1, 1.59], [.05, 2, .03]); if (pisos > 1) k.pon('box', c2, [px, 3.6, 1.5], [.86, 1.9, .1]).pon('box', c1, [px, 3.6, 1.54], [.66, 1.7, .08]); }
    if (pisos > 1) { k.pon('box', c2, [0, 2.6, 1.9], [w, .1, .85]).pon('box', c1, [0, 3.45, 2.28], [w, .07, .07]); for (let i = 0; i <= w * 4; i++) k.pon('box', i % 2 ? c1 : c2, [-w / 2 + i / 4, 3.03, 2.28], [.05, .8, .05]); for (let i = 0; i <= n; i++) k.pon('box', c1, [-w / 2 + i * w / n, 3.8, 2.28], [.08, 2.3, .08]); for (let i = 0; i < n; i++) { const px = -w / 2 + (i + .5) * w / n; for (let j = 0; j < 5; j++) k.pon('hoja', ['#ff5d8f', '#37b86b', '#ff9d2e'][j % 3], [px + (j - 2) * .13, 2.86 + (j % 2) * .1, 2.42], .1); } }
    k.pon('box', '#c4562f', [0, h + .3, .95], [w + .5, .12, 2.7], [.3, 0, 0]).pon('box', '#a94525', [0, h + .3, -1], [w + .5, .12, 2.4], [-.3, 0, 0]); for (let i = 0; i < w * 3; i++) k.pon('cil', '#d9693d', [-w / 2 - .1 + i / 3, h + .37, .95], [.06, 2.7, .06], [Math.PI / 2 + .3, 0, 0]);
    k.casa();
  },
  edificio(k, x, z, w, h, d, col, vent = '#ffe9a8', rand = Math.random, prob = .6) { k.pon('box', col, [x, h / 2, z], [w, h, d]); const nx = Math.max(2, Math.floor(w / .8)), ny = Math.floor(h / .9); for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) if (rand() < prob) k.pon('box', vent, [x - w / 2 + (i + .5) * w / nx, .7 + j * .9, z + d / 2 + .01], [w / nx * .55, .5, .03]); },
  mapa(k, x, y, z, w, h) { k.pon('box', '#8a5a34', [x, y, z], [w + .08, h + .08, .03]).pon('box', '#9fd8f0', [x, y, z + .015], [w, h, .03]); for (const [a, b, c, d, q] of [[-.3, .2, .17, .2, '#6cc27a'], [-.2, -.2, .1, .24, '#ffc24a'], [.05, .22, .1, .12, '#ff8f6b'], [.07, -.08, .13, .24, '#8fd06a'], [.28, .18, .22, .2, '#c58bff'], [.36, -.24, .1, .09, '#ff7f9f']]) k.pon('roca', q, [x + a * w, y + b * h, z + .035], [c * w, d * h, .012]); },
  portatil(k, x, y, z, ry = 0) { k.en(x, y, z, ry); k.pon('box', '#c9d3da', [0, .012, 0], [.36, .02, .24]).pon('box', '#c9d3da', [0, .13, -.14], [.36, .24, .015], [-.2, 0, 0]).pon('box', '#43b8f0', [0, .131, -.13], [.33, .21, .012], [-.2, 0, 0]); k.casa(); },
  taza(k, x, y, z, col = '#ffffff') { k.pon('cil', col, [x, y + .045, z], [.04, .09, .04]).pon('cil', '#4a2a18', [x, y + .088, z], [.034, .006, .034]).pon('dona', col, [x + .045, y + .045, z], .024); },
  lampara(k, x, y, z, col = '#ffc02e') { k.pon('box', '#4a3a30', [x, y + .6, z], [.015, 1.2, .015]).pon('cono', col, [x, y, z], [.26, .24, .26]).pon('bola', '#fff6cf', [x, y - .1, z], .07); }
};
