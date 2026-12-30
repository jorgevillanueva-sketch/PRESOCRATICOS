/* Filosofía · cine: personajes (adaptado del cine de Saray). Muñecos de proporciones cálidas, con párpados, cejas y boca que se mueven al hablar. */
import * as T from './three.module.min.js';
import {Kit, geo} from './kit.js';
const PIEL = new T.MeshStandardMaterial({vertexColors: true, roughness: .62}), TELA = new T.MeshStandardMaterial({vertexColors: true, roughness: .9});
/* piel, pelo, corte, ropa, bajo (pantalón o falda), pie; falda: túnica o vestido largo; barba 1 corta, 2 larga; manga: brazos cubiertos.
   Los rasgos siguen retratos conocidos cuando los hay; los de la Antigüedad son imaginados. */
export const ROL = {
  nati: {piel: '#a86a42', pelo: '#2a1812', corte: 'rizos', melenon: 1, ropa: '#ff5d6c', bajo: '#2f5fb3', pie: '#ffffff', alto: .95, detalle: '#ffd23f'},
  mateo: {piel: '#8a5636', pelo: '#1b1312', corte: 'corto', ropa: '#1fa3a0', bajo: '#39465e', pie: '#ffcf33', alto: .98, detalle: '#ffffff'},
  tales: {piel: '#c98d62', pelo: '#ece7dd', corte: 'calvo', barba: 2, ropa: '#f1e7cf', bajo: '#f1e7cf', falda: 1, pie: '#7b4a2a', alto: 1.02, detalle: '#2a7fb8'},
  anaximandro: {piel: '#c0835a', pelo: '#3b2a20', corte: 'corto', barba: 1, ropa: '#7f4fb0', bajo: '#7f4fb0', falda: 1, pie: '#5a3a2a', alto: 1.05, detalle: '#ffd98a'},
  socrates: {piel: '#cf9468', pelo: '#d8d2c6', corte: 'calvo', barba: 2, nariz: 1.35, ropa: '#e6dcc4', bajo: '#e6dcc4', falda: 1, pie: '#cf9468', alto: .98, detalle: '#a9743f'},
  platon: {piel: '#c98d62', pelo: '#33231b', corte: 'corto', barba: 1, ropa: '#2c6fae', bajo: '#2c6fae', falda: 1, pie: '#5a3a2a', alto: 1.07, detalle: '#ffe08a'},
  epicuro: {piel: '#cf9468', pelo: '#5a4232', corte: 'corto', barba: 2, ropa: '#6fa84f', bajo: '#6fa84f', falda: 1, pie: '#6b4a30', alto: 1.0, detalle: '#fff2c8'},
  zenon: {piel: '#a8704a', pelo: '#4b4a48', corte: 'corto', barba: 1, ropa: '#b5523a', bajo: '#b5523a', falda: 1, pie: '#4a3226', alto: 1.08, detalle: '#e9dcc0'},
  agustin: {piel: '#9a623f', pelo: '#2a201c', corte: 'corto', barba: 1, ropa: '#3b3550', bajo: '#3b3550', falda: 1, manga: 1, pie: '#4a3226', alto: 1.04, detalle: '#d8b25a'},
  posidio: {piel: '#b5794f', pelo: '#3a281e', corte: 'tonsura', ropa: '#8b6b4a', bajo: '#8b6b4a', falda: 1, manga: 1, pie: '#4a3226', alto: 1.0, detalle: '#5a4028'},
  tomas: {piel: '#e0ab82', pelo: '#4a3222', corte: 'tonsura', ropa: '#fbf6ea', bajo: '#fbf6ea', falda: 1, manga: 1, ancho: 1.2, pie: '#3a2a20', alto: 1.1, detalle: '#26222a'},
  alberto: {piel: '#dba274', pelo: '#c9c3b8', corte: 'tonsura', ropa: '#fbf6ea', bajo: '#fbf6ea', falda: 1, manga: 1, saco: '#2b2730', pie: '#3a2a20', alto: .99, detalle: '#2b2730'},
  leonardo: {piel: '#dba881', pelo: '#a9927a', corte: 'melena', barba: 2, ropa: '#c9576f', bajo: '#c9576f', falda: 1, manga: 1, pie: '#4a2c20', alto: 1.07, detalle: '#ffe0b0'},
  maquiavelo: {piel: '#dfae88', pelo: '#2a2020', corte: 'corto', ropa: '#a8232f', saco: '#262230', bajo: '#262230', falda: 1, pie: '#1d1a20', alto: 1.0, detalle: '#ffffff'},
  descartes: {piel: '#e0b18c', pelo: '#33251f', corte: 'melena', bigote: 1, perilla: 1, ropa: '#ffffff', saco: '#25242e', bajo: '#25242e', pie: '#1a1a20', alto: .97, detalle: '#ffffff', cuello: 1},
  elisabeth: {piel: '#f0c6a6', pelo: '#6a4128', corte: 'rizos', melenon: 1, ropa: '#1e6f86', bajo: '#1e6f86', falda: 1, manga: 1, vuelo: 1.25, pie: '#2a2a35', alto: .99, detalle: '#ffe9b8', cuello: 1},
  locke: {piel: '#eac3a2', pelo: '#e4ded2', corte: 'melena', ropa: '#fffaf0', saco: '#6b3f2a', bajo: '#4a2c20', pie: '#26201c', alto: 1.04, detalle: '#fffaf0', cuello: 1},
  molyneux: {piel: '#e8bd98', pelo: '#7a4f30', corte: 'melena', ropa: '#fffaf0', saco: '#2f5d8c', bajo: '#24364d', pie: '#26201c', alto: 1.0, detalle: '#fffaf0', cuello: 1},
  diderot: {piel: '#ecc09c', pelo: '#8a7763', corte: 'calvo', ropa: '#fff7ea', saco: '#3f73b5', bajo: '#39465e', pie: '#2a2420', alto: 1.02, detalle: '#fff7ea', cuello: 1},
  rousseau: {piel: '#e6b48c', pelo: '#e9e4da', corte: 'peluca', ropa: '#fff7ea', saco: '#8a5a3a', bajo: '#5b4632', pie: '#2a2420', alto: 1.0, detalle: '#fff7ea', cuello: 1},
  kant: {piel: '#efc7a6', pelo: '#eeeae0', corte: 'peluca', ropa: '#f4ead0', saco: '#8c7a5a', bajo: '#6d5e45', pie: '#26201c', alto: .9, detalle: '#f4ead0', cuello: 1, ojos: '#2f7fae'},
  lampe: {piel: '#dfae88', pelo: '#b9b3a8', corte: 'peluca', ropa: '#ffd98a', saco: '#4a5a72', bajo: '#33405a', pie: '#1d1a20', alto: 1.08, detalle: '#ffd98a'},
  hegel: {piel: '#ecc09c', pelo: '#8f8577', corte: 'corto', ropa: '#fff7ea', saco: '#4a3f5e', bajo: '#33303f', pie: '#1d1a20', alto: 1.03, detalle: '#fff7ea', cuello: 1},
  nietzsche: {piel: '#e6b48c', pelo: '#3a2a22', corte: 'corto', bigote: 2, ropa: '#fff7ea', saco: '#3b4a3a', bajo: '#2c3430', pie: '#2a1d18', alto: 1.04, detalle: '#b9433a'},
  lou: {piel: '#f2c8a8', pelo: '#a8794a', corte: 'mono', ropa: '#4a3d6b', bajo: '#4a3d6b', falda: 1, manga: 1, vuelo: 1.1, pie: '#2a2028', alto: 1.0, detalle: '#ffd98a', ojos: '#2f7fae'},
  mill: {piel: '#eec5a4', pelo: '#a08a74', corte: 'calvo', patillas: 1, ropa: '#ffffff', saco: '#2b3040', bajo: '#2b3040', pie: '#1a1a20', alto: 1.08, detalle: '#ffffff', cuello: 1},
  harriet: {piel: '#f0c6a6', pelo: '#3b271d', corte: 'mono', ropa: '#a33a5a', bajo: '#a33a5a', falda: 1, manga: 1, vuelo: 1.3, pie: '#2a2028', alto: .98, detalle: '#ffe9d0', cuello: 1},
  sartre: {piel: '#e6b993', pelo: '#4b3a2e', corte: 'corto', gafas: 1, ropa: '#e9e2d2', saco: '#5a5148', bajo: '#3b3a40', pie: '#26201c', alto: .92, detalle: '#7a2f35'},
  beauvoir: {piel: '#f0c6a6', pelo: '#33211a', corte: 'rapado', turbante: '#d8433f', ropa: '#1f4f7a', bajo: '#1f3550', manga: 1, pie: '#1d1a20', alto: 1.0, detalle: '#ffe08a', ojos: '#2f7fae'},
  wittgenstein: {piel: '#dba881', pelo: '#6b5340', corte: 'corto', ropa: '#dfe6ea', saco: '#7a6444', bajo: '#6d6a63', pie: '#4a3226', alto: .99, detalle: '#dfe6ea', ojos: '#2f7fae'},
  turing: {piel: '#eabf9b', pelo: '#2c1f1a', corte: 'corto', ropa: '#ffffff', saco: '#4f6a86', bajo: '#59595f', pie: '#2a1d18', alto: 1.04, detalle: '#9b3a3a', ojos: '#2f7fae'},
  benjamin: {piel: '#dfae88', pelo: '#2f2420', corte: 'rizos', bigote: 1, gafas: 1, ropa: '#efe6d2', saco: '#4d4033', bajo: '#3a3330', pie: '#26201c', alto: 1.0, detalle: '#9b3a3a'},
  adorno: {piel: '#e8bd98', pelo: '#6b5a4c', corte: 'calvo', gafas: 1, ropa: '#ffffff', saco: '#2e3440', bajo: '#2e3440', pie: '#1a1a20', alto: .97, detalle: '#3c5f8a'},
  falsborda: {piel: '#d9a37a', pelo: '#d9d4ca', corte: 'corto', gafas: 1, ropa: '#fdfaf0', bajo: '#8a7a5c', pie: '#5a3a2a', alto: 1.07, detalle: '#fdfaf0'},
  chano: {piel: '#7a4a30', pelo: '#3a302a', corte: 'corto', bigote: 1, sombrero: 1, ropa: '#f2b63c', bajo: '#4d6a78', pie: '#7a4a30', alto: .99, detalle: '#f2b63c'}
};
const torso = (() => { const g = new T.LatheGeometry([[.001, 0], [.15, 0], [.168, .06], [.15, .2], [.172, .38], [.176, .47], [.13, .55], [.066, .59], [.058, .66], [.001, .66]].map(p => new T.Vector2(...p)), 22); g.tipo = 'torso'; return g; })();
const casco = new T.SphereGeometry(1, 24, 14, 0, Math.PI * 2, 0, Math.PI * .56);
const diadema = new T.TorusGeometry(1, .07, 8, 24, Math.PI);
const craneo = (() => { const g = new T.SphereGeometry(1, 32, 24), P = g.attributes.position; for (let i = 0; i < P.count; i++) { let x = P.getX(i), y = P.getY(i), z = P.getZ(i); const t = Math.max(0, -y); x *= .192 * (1 - .16 * t * t); z = z * .188 * (1 - .06 * t) + .012 * t; P.setXYZ(i, x, y * (y < 0 ? .222 : .212), z); } g.computeVertexNormals(); g.tipo = 'craneo'; return g; })();
const sonrisa = new T.TorusGeometry(.058, .0095, 8, 18, Math.PI * .72);
export function persona(id) {
  const r = ROL[id] || ROL.nati, root = new T.Group(), cuerpo = new T.Group(); root.add(cuerpo);
  const grupo = (p, x, y, z) => { const g = new T.Group(); g.position.set(x, y, z); p.add(g); return g; };
  const osc = (c, d) => new T.Color(c).offsetHSL(0, 0, d).getStyle();
  /* tronco */
  const pel = grupo(cuerpo, 0, .8, 0), tr = grupo(pel, 0, 0, 0); let k = new Kit();
  k.pon(torso, r.saco || r.ropa, [0, 0, 0], [1.02 * (r.ancho || 1), .9, .86 * (r.ancho || 1)]).pon('cap', r.bajo, [0, -.01, 0], [.155, .07, .13], [0, 0, 0]);
  if (r.saco) k.pon('bola', r.ropa, [0, .41, .07], [.085, .15, .088]);
  /* túnica o vestido: una falda larga que cubre las piernas; en quien se sienta no se pone */
  let fal = null; if (r.falda) { const w = r.vuelo || 1, a = r.ancho || 1; fal = new Kit().pon('tubo', r.bajo, [0, -.345, 0], [.235 * w * a, .8, .2 * w * a]).pon('cil', r.detalle, [0, -.71, 0], [.236 * w * a, .035, .201 * w * a]).malla(TELA); pel.add(fal); }
  if (r.cuello) k.pon('dona', r.detalle, [0, .545, .005], [.082, .078, .16], [Math.PI / 2, 0, 0]);
  if (r.poncho) k.pon('cono', '#efe6cf', [0, .36, 0], [.33, .5, .26]).pon('cono', r.detalle, [0, .2, 0], [.335, .16, .265]);
  else if (r.corte !== 'rapado') k.pon('cil', r.detalle, [0, .25, 0], [.169 * (r.ancho || 1), .036, .143 * (r.ancho || 1)]);
  if (r.mochila) for (const s of [-1, 1]) k.pon('cap', '#2c5a4a', [s * .1, .33, .125], [.018, .13, .018], [.05, 0, 0]);
  let moch = null; if (r.mochila) { moch = new Kit().pon('cap', '#2c5a4a', [0, .3, -.2], [.15, .14, .1]).malla(TELA); tr.add(moch); }
  tr.add(k.malla(TELA)); k = new Kit().pon('cil', r.piel, [0, .6, 0], [.05, .16, .042]); tr.add(k.malla(PIEL));
  /* brazos: hombro, codo y muñeca, con mano de cuatro dedos y pulgar */
  const brazo = s => {
    const h = grupo(tr, s * .19, .455, 0), c = grupo(h, 0, -.25, 0), w = grupo(c, 0, -.2, 0), manga = r.saco || r.ropa;
    k = new Kit().pon('cap', manga, [0, -.1, 0], [.056, .13, .056]).pon('cap', r.piel, [0, -.2, 0], [.04, .06, .04]); h.add(k.malla(TELA));
    k = new Kit().pon('cap', r.saco || (r.manga ? r.ropa : r.piel), [0, -.1, 0], [.037, .13, .037]); c.add(k.malla(r.saco || r.manga ? TELA : PIEL));
    k = new Kit().pon('bola', r.piel, [0, -.042, 0], [.043, .05, .021]).pon('cap', r.piel, [s * -.043, -.042, .006], [.0125, .03, .0125], [0, 0, s * -.55]);
    for (let i = 0; i < 4; i++) k.pon('cap', r.piel, [(i - 1.5) * .0205, -.093 + Math.abs(i - 1.4) * .005, -.004], [.0105, .032, .0105], [.16, 0, (i - 1.5) * .07]); w.add(k.malla(PIEL));
    return {h, c, w, s, p: new T.Vector3(), v: new T.Vector3(), f: new T.Vector3(), b: new T.Vector3(), o: new T.Vector3()};
  };
  const bi = brazo(1), bd = brazo(-1);
  /* piernas */
  const pierna = s => { const h = grupo(pel, s * .085, -.02, 0), c = grupo(h, 0, -.37, 0); k = new Kit().pon('cap', r.bajo, [0, -.18, 0], [.072, .25, .076]); h.add(k.malla(TELA)); k = new Kit().pon('cap', r.bajo, [0, -.13, 0], [.06, .16, .062]); c.add(k.malla(TELA)); const p = grupo(c, 0, -.35, 0); k = new Kit().pon('cap', r.pie, [0, -.005, .045], [.05, .09, .045], [Math.PI / 2, 0, 0]).pon('box', osc(r.pie, -.15), [0, -.048, .045], [.095, .02, .2]); p.add(k.malla(TELA)); return {h, c, p}; };
  const pi = pierna(1), pd = pierna(-1);
  /* cabeza */
  const cz = grupo(tr, 0, .64, 0), H = grupo(cz, 0, .185, .01); k = new Kit();
  k.pon(craneo, r.piel, [0, 0, 0]);
  for (const s of [-1, 1]) k.pon('bola', r.piel, [s * .19, -.02, -.005], [.03, .046, .036]).pon('bola', new T.Color(r.piel).lerp(new T.Color('#ff5a5a'), .3).getStyle(), [s * .102, -.068, .148], [.034, .024, .016]);
  k.pon('bola', osc(r.piel, -.03), [0, -.032, .192], [.024 * (r.nariz || 1), .026 * (r.nariz || 1), .028]);
  const cab = k.malla(PIEL); cab.receiveShadow = false; H.add(cab);
  k = new Kit(); const p = r.pelo, p2 = osc(p, .05);
  const gorra = (e = 1) => k.pon(casco, p, [0, .012, -.016], [.206 * e, .222 * e, .206 * e], [-.42, 0, 0]);
  if (r.corte === 'corto') { gorra(); for (let i = 0; i < 9; i++) k.pon('bola', i % 2 ? p : p2, [(i - 4) * .04, .17 - Math.abs(i - 4) * .012, .115 - Math.abs(i - 4) * .012], [.045, .04, .05], [.4, 0, (i - 4) * .12]); }
  if (r.corte === 'largo' || r.corte === 'melena') { gorra(1.03); const L = r.corte === 'largo' ? .27 : .13; for (let i = 0; i < 11; i++) { const a = Math.PI * (.06 + i / 10 * .88), x = Math.cos(a) * .185, z = -Math.sin(a) * .16 - .005; k.pon('cap', i % 2 ? p : p2, [x, -.08 - L / 2 + .04, z], [.05, L, .05], [.06, 0, x * .5]); } for (const s of [-1, 1]) k.pon('bola', p2, [s * .095, .142, .125], [.1, .046, .05], [.5, s * .5, s * -.55]); }
  if (r.corte === 'mono') { gorra(1.02); k.pon('bola', p2, [0, .2, -.13], [.09, .085, .09]); for (const s of [-1, 1]) k.pon('bola', p, [s * .1, .14, .12], [.1, .045, .05], [.5, s * .5, s * -.55]); }
  if (r.corte === 'cola') { gorra(1.02); for (let i = 0; i < 5; i++) k.pon('bola', i % 2 ? p : p2, [0, .12 - i * .08, -.23 - Math.sin(i * .8) * .04], [.062 - i * .005, .07, .06]); for (let i = 0; i < 6; i++) k.pon('bola', p, [(i - 2.5) * .05, .135, .135], [.036, .055, .03], [.4, 0, 0]); }
  if (r.corte === 'afro') { gorra(1.03); for (let i = 0; i < 44; i++) { const y = 1 - i / 43 * 1.25, q = Math.sqrt(Math.max(0, 1 - y * y)), a = i * 2.39996, x = Math.cos(a) * q, z = Math.sin(a) * q; if (z > .35 && y < .62) continue; k.pon('roca', i % 3 ? p : p2, [x * .225, y * .23 + .045, z * .22 - .035], .078, [a, y, 0]); } k.pon('dona', r.detalle, [0, .085, -.005], [.205, .2, .24], [Math.PI / 2 - .32, 0, 0]); }
  if (r.corte === 'rizos') { gorra(1); for (let i = 0; i < 30; i++) { const y = 1 - i / 29 * .95, q = Math.sqrt(1 - y * y), a = i * 2.39996, x = Math.cos(a) * q, z = Math.sin(a) * q; if (z > .5 && y < .55) continue; k.pon('roca', i % 2 ? p : p2, [x * .2, y * .21 + .035, z * .195 - .02], .055, [a, 0, y]); } }
  if (r.corte === 'calvo' || r.corte === 'tonsura') for (let i = 0; i < 17; i++) { const a = -.35 + i / 16 * (Math.PI + .7), f = r.corte === 'tonsura' ? .06 : -.005; for (const h of [0, .045]) k.pon('bola', (i + (h ? 1 : 0)) % 2 ? p : p2, [Math.cos(a) * .186, f + h, -Math.sin(a) * .165 - .012], [.034, .05, .034]); }
  if (r.corte === 'tonsura') for (let i = 0; i < 9; i++) k.pon('bola', i % 2 ? p : p2, [(i - 4) * .036, .118, .142 - Math.abs(i - 4) * .011], [.03, .03, .024], [.4, 0, 0]);
  if (r.corte === 'peluca') { gorra(1.04); for (const s of [-1, 1]) for (let i = 0; i < 2; i++) k.pon('cap', i ? p : p2, [s * .2, .03 - i * .062, -.03], [.032, .06, .032], [Math.PI / 2, 0, 0]); k.pon('cap', p2, [0, -.12, -.19], [.045, .14, .04]).pon('box', '#26222a', [0, -.05, -.225], [.11, .04, .03]); for (let i = 0; i < 7; i++) k.pon('bola', i % 2 ? p : p2, [(i - 3) * .045, .16 - Math.abs(i - 3) * .01, .115 - Math.abs(i - 3) * .008], [.04, .04, .04]); }
  if (r.turbante) { k.pon(casco, r.turbante, [0, .035, -.03], [.216, .222, .212], [-.52, 0, 0]).pon('bola', r.turbante, [0, .215, .07], [.055, .04, .045]); }
  if (r.patillas) for (const s of [-1, 1]) for (let i = 0; i < 3; i++) k.pon('bola', p, [s * (.183 - i * .008), -.03 - i * .038, .05 + i * .018], [.022, .034, .034]);
  if (r.perilla) k.pon('bola', p, [0, -.185, .165], [.026, .04, .02]);
  if (r.melenon) { for (let i = 0; i < 34; i++) { const a = -.12 + (i % 12) / 11 * (PI + .24), f = Math.floor(i / 12), q = .2 + f * .012; k.pon('roca', i % 2 ? p : p2, [Math.cos(a) * q, .0 - f * .072 - (i % 3) * .012, -Math.sin(a) * (q - .03) - .012], .06, [a, 0, f]); } for (const s of [-1, 1]) k.pon('bola', r.detalle, [s * .2, -.085, .028], .017); }
  if (r.corte === 'rapado') k.pon(casco, p, [0, .008, -.012], [.196, .216, .195], [-.36, 0, 0]);
  if (r.barba) for (let i = 0; i < 13; i++) { const a = (i - 6) / 6 * 1.35; k.pon('bola', p, [Math.sin(a) * .148, -.135 + Math.abs(a) * .055, .035 + Math.cos(a) * .118], [.036, .046, .03]); }
  if (r.barba === 2) for (let i = 0; i < 9; i++) { const a = (i - 4) / 4; k.pon('bola', i % 2 ? p : p2, [a * .095, -.215 + Math.abs(a) * .05, .125 - Math.abs(a) * .035], [.038, .062 - Math.abs(a) * .012, .036]); }
  if (r.bigote === 2) for (const s of [-1, 1]) k.pon('cap', p, [s * .042, -.088, .188], [.024, .042, .02], [0, 0, s * 1.05]).pon('bola', p, [s * .08, -.112, .172], [.022, .034, .02]);
  else if (r.bigote) for (const s of [-1, 1]) k.pon('cap', p, [s * .036, -.078, .183], [.014, .038, .013], [0, 0, s * 1.25]);
  if (r.sombrero) k.pon('cil', '#f7edd2', [0, .13, -.01], [.34, .018, .32], [-.07, 0, 0]).pon('tubo', '#f7edd2', [0, .22, -.015], [.185, .18, .185], [-.07, 0, 0]).pon('cil', '#26201c', [0, .16, -.012], [.183, .045, .183], [-.07, 0, 0]);
  if (r.gafas) { for (const s of [-1, 1]) k.pon('dona', '#2b2b38', [s * .074, .012, .192], [.044, .044, .03]).pon('box', '#2b2b38', [s * .162, .015, .1], [.012, .012, .19], [0, s * .28, 0]); k.pon('box', '#2b2b38', [0, .018, .2], [.05, .01, .01]); }
  if (r.corte === 'largo') k.pon(diadema, r.detalle, [0, .012, -.03], [.209, .226, .34], [-.16, 0, 0]);
  H.add(k.malla(TELA));
  /* cara que se mueve */
  const ojos = [-1, 1].map(s => { const g = grupo(H, s * .072, .012, .168); k = new Kit().pon('bola', '#ffffff', [0, 0, 0], [.033, .038, .02]); g.add(k.malla(PIEL, false)); const m = grupo(g, 0, 0, .012); k = new Kit().pon('bola', r.ojos || '#4a2a1a', [0, 0, 0], [.02, .023, .012]).pon('bola', '#120c0a', [0, 0, .005], [.011, .013, .01]).pon('bola', '#ffffff', [.007, .009, .012], .0052); m.add(k.malla(PIEL, false)); return {g, m}; });
  const cejas = [-1, 1].map(s => { const g = grupo(H, s * .074, .075, .177); k = new Kit().pon('cap', r.corte === 'rapado' ? '#241a18' : osc(p, -.02), [0, 0, 0], [.0085, .042, .0085], [0, 0, Math.PI / 2 + s * -.1]); g.add(k.malla(TELA, false)); return g; });
  const boca = grupo(H, 0, -.112, .166); k = new Kit().pon(sonrisa, '#a43b44', [0, .034, 0], [1, .8, 1], [.12, 0, Math.PI * 1.14]); const ris = k.malla(PIEL, false); boca.add(ris);
  k = new Kit().pon('bola', '#5d1720', [0, 0, 0], [.041, .034, .012]).pon('bola', '#ff8c94', [0, -.015, .006], [.025, .014, .01]).pon('box', '#ffffff', [0, .021, .009], [.045, .011, .006]); const abre = k.malla(PIEL, false); boca.add(abre); abre.visible = false;
  root.scale.setScalar(r.alto);
  const o = {id, moch, fal, gordo: r.ancho || 1, root, cuerpo, pel, tr, cz, H, bi, bd, pi, pd, ojos, cejas, abre, ris, alto: r.alto, habla: 0, fase: id.charCodeAt(0) * 1.7, gesto: '', gt: 0, mira: null, sit: false, tel: null, amp: 0};
  return o;
}
const PI = Math.PI, V = (x, y, z) => new T.Vector3(x, y, z);
let SOMBRA = null;
function sombra() { if (SOMBRA) return SOMBRA; const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), q = x.createRadialGradient(32, 32, 2, 32, 32, 32); q.addColorStop(0, 'rgba(20,14,30,.62)'); q.addColorStop(.55, 'rgba(20,14,30,.3)'); q.addColorStop(1, 'rgba(20,14,30,0)'); x.fillStyle = q; x.fillRect(0, 0, 64, 64); return SOMBRA = new T.CanvasTexture(c); }
/* Postura base: de pie, o sentado con el muslo sobre el asiento y la planta en el suelo. Con teléfono en la mano si es una llamada.
   pl.apoyos: mesas y atriles cercanos {x, z, w, d, h, ry}; h es la altura de la tapa. Las manos descansan encima y nunca la cruzan. */
export function posar(o, m, pl = {}) {
  o.root.position.set(m.x, m.y || 0, m.z); o.root.rotation.y = m.ry || 0; o.sit = !!m.sit; o.ry = m.ry || 0; o.caja = o.sit ? BAJA : 0; o.cadera = !!m.cadera;
  o.cuerpo.position.y = o.caja; o.cara = V(m.x, (m.y || 0) + (1.6 + o.caja) * o.alto, m.z);
  for (const p of [o.pi, o.pd]) { p.h.rotation.x = o.sit ? -1.5 : 0; p.c.rotation.x = o.sit ? 1.5 : 0; }
  o.apoyos = (m.zona ? [] : pl.apoyos || []).filter(a => Math.hypot(a.x - m.x, a.z - m.z) < Math.hypot(a.w, a.d) / 2 + .7); o.mesa = m.apoya === 0 ? null : o.apoyos[0] || null;
  const g = new T.Mesh(new T.CircleGeometry(1, 24), new T.MeshBasicMaterial({map: sombra(), transparent: true, depthWrite: false, toneMapped: false})); g.rotation.x = -Math.PI / 2; g.scale.set(.3, o.sit ? .42 : .27, 1); g.position.set(0, .014, o.sit ? .2 : .03); g.renderOrder = 1; o.root.add(g);
  if (m.tel) { const k = new Kit().pon('box', '#20242c', [0, 0, 0], [.085, .165, .012]).pon('box', '#7fd6ff', [0, 0, .008], [.074, .145, .004]); o.tel = k.malla(TELA); o.cuerpo.add(o.tel); }
  if (o.moch) o.moch.visible = !o.sit; if (o.fal) o.fal.visible = !o.sit;
  o.nueva = true;
}
const BAJA = -.35;
const E = (a, b, k) => a + (b - a) * k;
/* Un paso de animación. t en segundos, dt desde el cuadro anterior */
export function mover(o, t, dt, calma) {
  const f = t + o.fase, k = Math.min(1, dt * 7), v = calma ? .35 : 1, H = o.habla;
  o.amp = E(o.amp, H, Math.min(1, dt * 14));
  o.tr.scale.y = 1 + Math.sin(f * 1.7) * .006; o.tr.rotation.z = Math.sin(f * .55) * .02 * v; o.tr.rotation.x = E(o.tr.rotation.x, (H ? .035 : 0) + (o.sit ? .02 : 0), k); if (!o.sit) { const dx = Math.sin(f * .55) * .014 * v, fl = o.flex = E(o.flex || 0, o.gesto === 'alegre' && o.gt > 0 ? (.5 + .5 * Math.sin(f * 7)) * .2 * v : 0, k); o.pel.position.x = dx; o.cuerpo.position.y = -(1 - Math.cos(fl)) * .74; for (const p of [o.pi, o.pd]) { p.h.rotation.set(-fl, 0, -dx / .77); p.c.rotation.x = fl * 2; p.p.rotation.x = -fl; } }
  /* parpadeo */
  const b = f % 3.7, cierra = b < .13 ? Math.abs(b - .065) / .065 : 1; o.ojos.forEach(e => { e.g.scale.y = .1 + .9 * cierra; });
  /* mirar a quien habla */
  let yaw = 0, pit = 0; if (o.mira) { const dx = o.mira.x - o.root.position.x, dz = o.mira.z - o.root.position.z; yaw = Math.atan2(dx, dz) - o.ry; yaw = Math.atan2(Math.sin(yaw), Math.cos(yaw)); pit = -Math.atan2((o.mira.y || 1.6) - (1.6 + o.caja) * o.alto - o.root.position.y, Math.hypot(dx, dz)) * .7; }
  yaw = Math.max(-1.15, Math.min(1.15, yaw)); o.tr.rotation.y = E(o.tr.rotation.y, yaw * (o.sit ? .12 : .2), k * .35);
  /* quien habla aparta la vista un instante al pensar, como en una charla de verdad */
  const piensa = H && f % 5.3 > 4.5 ? 1 : 0, dy = yaw + piensa * (o.fase % 2 > 1 ? .28 : -.28) * v;
  o.cz.rotation.y = E(o.cz.rotation.y, dy * .6 + (o.niega && H ? Math.sin(f * 8.5) * .13 * v * Math.max(0, 1 - (o.th - .2) / 1.3) : 0) + (H ? Math.sin(f * 2.1) * .06 * v : 0), k * .6); o.cz.rotation.x = E(o.cz.rotation.x, pit + (H ? Math.sin(f * 4.3) * .045 * v : Math.sin(f * 1.1) * .015) + (o.asiente < 0 && o.asiente > -.9 && !H ? Math.max(0, Math.sin(-o.asiente * 10.5)) * .11 * v : 0), k); if (o.asiente > -1) o.asiente -= dt; o.cz.rotation.z = E(o.cz.rotation.z, o.gesto === 'duda' ? .16 : Math.sin(f * .8) * .025, k);
  o.ojos.forEach(e => { e.m.position.x = E(e.m.position.x, Math.max(-.01, Math.min(.01, dy * .014 + Math.sin(Math.floor(f * 1.3) * 12.9) * .0022)), Math.min(1, dt * 16)); e.m.position.y = E(e.m.position.y, piensa * .007, k); });
  /* boca y cejas */
  /* los labios siguen las letras de la frase al paso del audio: m, b y p los cierran; a los abre; o y u los redondean */
  if (H) o.th = (o.th || 0) + dt; let ab = 0, an = 1; if (H && o.labios) { const q = o.voz ? o.voz() : null, x = q == null ? o.th * 13 : q * o.labios.length, L = o.labios[Math.min(o.labios.length - 1, Math.max(0, Math.floor(x)))]; if (x < o.labios.length) { ab = L[0]; an = L[1]; } }
  o.ab = E(o.ab || 0, ab, Math.min(1, dt * 26)); o.an = E(o.an || 1, an, Math.min(1, dt * 20)); o.abre.visible = o.ab > .07; o.ris.visible = !o.abre.visible; o.abre.scale.set(o.an, .2 + o.ab * .95, 1);
  o.cejas.forEach((c, i) => { c.position.y = E(c.position.y, .075 + (o.gesto === 'duda' || o.gesto === 'pide' ? (i ? .022 : .004) : o.gesto === 'alegre' ? .016 : 0) + (H ? Math.max(0, Math.sin(f * 2.3)) * .009 : 0), k); });
  /* manos: cada gesto dice dónde va la mano; el codo y el hombro la siguen */
  o.gt -= dt; const kb = Math.min(1, dt * 6); o.tr.updateMatrix(); INV.makeTranslation(o.pel.position.x, 0, 0).multiply(o.tr.matrix).invert();
  for (const b of [o.bd, o.bi]) {
    meta(o, b, f, v); if (o.nueva) { b.p.copy(G.p); b.f.copy(G.f); b.b.copy(G.b); b.o.copy(G.o); } else {
      /* muelle amortiguado: la mano arranca y frena con suavidad, una un poco después de la otra */
      const w = b.s > 0 ? 9.5 : 8.2, n = Math.max(1, Math.ceil(dt / .02)), h = dt / n; for (let i = 0; i < n; i++) { D.subVectors(G.p, b.p).multiplyScalar(w * w).addScaledVector(b.v, -2 * w); b.v.addScaledVector(D, h); b.p.addScaledVector(b.v, h); }
      b.f.lerp(G.f, kb); b.b.lerp(G.b, kb); b.o.lerp(G.o, kb); }
    /* la mano rodea el cuerpo, nunca lo atraviesa */
    if (b.p.y > -.02 && b.p.y < .56) { const gx = o.gordo * .245, gz = o.gordo * .222, e = Math.hypot(b.p.x / gx, b.p.z / gz); if (e < 1 && e > .01) { b.p.x /= e; b.p.z /= e; } }
    for (const a of o.apoyos) sobre(o, a, b.p, .03 + Math.max(0, -b.f.y) * .1);
    alcanza(b);
  }
  if (o.tel) { const h = o.bd; o.tel.position.set(h.p.x, h.p.y + .8 + .06, h.p.z + .03); o.tel.lookAt(o.cuerpo.localToWorld(PT.set(0, 1.62, .1))); }
  o.nueva = false;
}
const INV = new T.Matrix4(), PT = new T.Vector3(), G = {p: V(0, 0, 0), f: V(0, 0, 0), b: V(0, 0, 0), o: V(0, 0, 0)};
/* Paso entre el mundo y el cuerpo del personaje; el origen es la cadera */
const alCuerpo = (o, x, y, z, r) => { const dx = (x - o.root.position.x) / o.alto, dz = (z - o.root.position.z) / o.alto, c = Math.cos(o.ry), s = Math.sin(o.ry); return r.set(dx * c - dz * s, (y - o.root.position.y) / o.alto - .8 - o.cuerpo.position.y, dx * s + dz * c); };
const alMundo = (o, p, r) => { const c = Math.cos(o.ry), s = Math.sin(o.ry); return r.set(o.root.position.x + (p.x * c + p.z * s) * o.alto, o.root.position.y + (p.y + .8 + o.cuerpo.position.y) * o.alto, o.root.position.z + (p.z * c - p.x * s) * o.alto); };
/* Si la mano está sobre la mesa, no baja de la tapa. Con fija, además la lleva al borde más cercano de la tapa */
function sobre(o, a, p, aire, fija) {
  alMundo(o, p, PT); const c = Math.cos(a.ry || 0), s = Math.sin(a.ry || 0); let x = (PT.x - a.x) * c - (PT.z - a.z) * s, z = (PT.x - a.x) * s + (PT.z - a.z) * c, y = PT.y; const w = a.w / 2, d = a.d / 2;
  if (fija) { x = Math.max(-w + .07, Math.min(w - .07, x)); z = Math.max(-d + .06, Math.min(d - .06, z)); y = a.h + aire; } else if (Math.abs(x) < w + .06 && Math.abs(z) < d + .06) { if (y >= a.h + aire) return; y = a.h + aire; } else return;
  alCuerpo(o, a.x + x * c + z * s, y, a.z + z * c - x * s, p);
}
function meta(o, b, f, v) {
  const s = b.s, H = o.habla, g = o.gt > 0 ? o.gesto : '', izq = s > 0, a = Math.sin(f * 2.6 + (izq ? 0 : .5)), c = Math.sin(f * 3.4 + 1), lat = Math.abs(o.ry) > .3 ? Math.sign(o.ry) : 0; G.o.set(s * .5, -.55, -.5);
  if (o.tel && !izq) { G.p.set(-.2, .4 + a * .004, .3); G.f.set(.1, 1, .1); G.b.set(-.35, 0, 1); G.o.set(-.45, -.8, -.1); return; }
  if (izq && g === 'hola') { const q = Math.sin(f * 10); G.p.set(.37 + q * .025, .66, .1); G.f.set(q * .42, 1, .05); G.b.set(0, 0, -1); G.o.set(.8, -.7, 0); return; }
  if (g === 'yo') { if (izq) { G.p.set(.045, .33, .234); G.f.set(-1, .22, .1); G.b.set(.1, .1, 1); G.o.set(.9, -.5, -.05); return; } }
  if (g === 'tu' && izq !== lat < 0) { G.p.set(s * .17, .27, .37); G.f.set(s * -.1, .12, 1); G.b.set(s * .3, -.9, 0); G.o.set(s * .6, -.8, -.1); if (o.mesa) G.p.y += .06; return; }
  if (g === 'pide') { G.p.set(s * .27, .25 + a * .012 * v, .3); G.f.set(s * .35, .15, .9); G.b.set(s * .25, -.95, 0); G.o.set(s * .55, -.75, -.3); if (o.mesa) { G.p.y += .08; G.o.set(s, -.1, -.2); } return; }
  if (izq && g === 'duda') { G.p.set(.075, .5, .235); G.f.set(-.45, .85, -.12); G.b.set(.3, .1, 1); G.o.set(.35, -.9, .1); return; }
  if (g === 'alegre') { G.p.set(s * .27, .44 + a * .03 * v, .27); G.f.set(s * .25, .95, .2); G.b.set(s * .2, .1, -1); G.o.set(s * .8, -.6, -.1); return; }
  /* al hablar: las dos manos, una sola, o la mano que marca cada idea */
  if (H && (o.est === 0 || (o.est === 1) === izq || (o.est === 2 && izq))) { const q = o.est === 2 ? Math.max(0, Math.sin(f * 4.2)) * .05 : 0; G.p.set(s * (.2 + c * .02 * v), .27 + a * .035 * v - q, .28 + c * .03 * v); G.f.set(s * -.12 + c * .12 * v, .5 + a * .2 * v, .8); G.b.set(s * .75, -.5, .3); G.o.set(s * .65, -.6, -.4); if (o.mesa) { G.p.y += .07; G.o.set(s, -.05, -.25); } return; }
  if (o.mesa) { G.p.set(s * .15, .2, .275); sobre(o, o.mesa, G.p, .046, 1); G.p.y += Math.max(0, Math.sin(f * .9 + s) - .93) * .12; G.f.set(s * -.5, -.24, .85); G.b.set(0, 1, 0); G.o.set(s, .05, -.3); return; }
  if (o.sit) { G.p.set(s * .1, .1, .25); G.f.set(s * -.22, -.12, 1); G.b.set(0, 1, 0); G.o.set(s * .8, -.35, -.6); return; }
  if (o.cadera && izq) { G.p.set(.205, .06, .07); G.f.set(-.45, -.35, .75); G.b.set(.75, .35, .45); G.o.set(1, .1, -.75); return; }
  G.p.set(s * ((.262 + (o.fal ? .02 : 0)) * o.gordo + Math.sin(f * .55) * .004), .055, .035 + Math.sin(f * .9 + s) * .006); G.f.set(s * -.06, -1, .12); G.b.set(s, 0, .1); G.o.set(s * .35, 0, -1);
}
/* Cinemática inversa de dos huesos: dado el punto de la palma, calcula hombro, codo y muñeca */
const L1 = .25, L2 = .2, D = V(0, 0, 0), U = V(0, 0, 0), W = V(0, 0, 0), X = V(0, 0, 0), M1 = new T.Matrix4(), M2 = new T.Matrix4(), Q1 = new T.Quaternion(), Q2 = new T.Quaternion(), EJE = V(1, 0, 0);
function alcanza(b) {
  D.copy(b.f).normalize().multiplyScalar(-.045).add(b.p).applyMatrix4(INV); D.x -= b.s * .19; D.y -= .455;
  const l = Math.max(.12, Math.min(.446, D.length())), g = Math.acos(Math.max(-1, Math.min(1, (l * l - L1 * L1 - L2 * L2) / (2 * L1 * L2)))), sg = Math.sin(g), cg = Math.cos(g);
  U.set(0, -L1 - L2 * cg, L2 * sg).normalize(); W.set(0, -1, 0).addScaledVector(U, U.y).normalize(); X.crossVectors(U, W); M1.makeBasis(U, W, X);
  U.copy(D).normalize(); W.copy(b.o).addScaledVector(U, -b.o.dot(U)).normalize(); X.crossVectors(U, W); M2.makeBasis(U, W, X);
  b.h.quaternion.setFromRotationMatrix(M2.multiply(M1.transpose())); b.c.rotation.set(-g, 0, 0);
  U.copy(b.f).normalize().negate(); W.copy(b.b).addScaledVector(U, -b.b.dot(U)).normalize(); X.crossVectors(U, W); M2.makeBasis(X, U, W);
  Q1.copy(b.h.quaternion).multiply(Q2.setFromAxisAngle(EJE, -g)).invert(); b.w.quaternion.copy(Q1.multiply(Q2.setFromRotationMatrix(M2)));
}

/* El gesto acompaña el sentido: saludar, señalarse al decir «yo», ofrecer la mano al decir «tú», abrir las palmas o pensar al preguntar */
const llano = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const gestoDe = (t, i) => { const n = llano(t); return /\b(hola|buenas|bienvenid[oa]|adelante|adios)\b/.test(n) ? 'hola' : /\?\s*$/.test(n) ? (i % 3 === 0 ? 'duda' : /\b(tu|te|usted|ustedes|ti)\b/.test(n) && i % 3 === 1 ? 'tu' : 'pide') : /^[¡«]?(yo|mi|me|soy|digo|pienso|vengo|vine|dude)\b/.test(n) ? 'yo' : /!/.test(n) ? 'alegre' : /\b(tu|te|usted|ustedes|ti|imagina|piensa|dime)\b/.test(n) ? 'tu' : ''; };
const LETRA = {a: [.95, 1], e: [.55, 1.12], i: [.42, 1.16], o: [.8, .72], u: [.45, .6], w: [.3, .55], y: [.35, 1.1], m: [0, 1], b: [0, 1], p: [0, 1], f: [.1, 1], v: [.1, 1], ' ': [.16, 1], ',': [0, 1], '.': [0, 1], '?': [0, 1], '!': [0, 1]};
const labios = t => [...llano(t)].flatMap(c => /[,.?!:;]/.test(c) ? [[0, 1], [0, 1], [0, 1]] : /["'’«»¿¡h]/.test(c) ? [] : [LETRA[c] || [.27, 1.03]]);
/* Quién habla, a quién mira cada uno y con qué gesto acompaña la frase i */
export function actuar(R, S, i, llama, voz) {
  const [q, en] = S[i], o = R[q], ids = Object.keys(R), g = gestoDe(en, i);
  for (const k in R) { R[k].habla = 0; R[k].gesto = ''; R[k].mira = R[k].zona === o.zona && k !== q ? o.cara : null; }
  const oye = S[i - 1] && S[i - 1][0] !== q && R[S[i - 1][0]].zona === o.zona ? R[S[i - 1][0]] : ids.map(k => R[k]).find(x => x !== o && x.zona === o.zona); if (!llama && oye) o.mira = oye.cara;
  /* quien escucha asiente de vez en cuando */
  for (const k in R) if (k !== q) R[k].asiente = (i * 5 + k.charCodeAt(0)) % 3 ? .9 + (k.charCodeAt(0) % 5) * .25 : 0;
  if (llama) for (const k in R) if (k === q || R[k].zona !== o.zona) R[k].mira = new T.Vector3(0, 1.45, 3);
  o.gesto = g; o.gt = {hola: 1.7, duda: 2.2, yo: 1.5, tu: 1.7, pide: 2.4}[g] || 1.1; o.labios = labios(en); o.th = 0; o.voz = voz || null; o.niega = /\b(no|nunca|nadie|ni)\b/.test(llano(en)); o.habla = 1; o.est = (i * 7 + en.length) % 3;
}
