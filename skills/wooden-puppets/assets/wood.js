// wood.js: carved and painted wood, twisted cord and beads, in real 3D. One unit is about 10 cm. The floor is y = 0.
import * as T from './three.js';
import { EM, GLYPHS } from './glyphs.js';
const { sin, cos, PI, abs, floor, max, min, sqrt, hypot } = Math;
let sd = 23; const R = () => { sd = (sd * 16807) % 2147483647; return sd / 2147483647; };
export const rnd = (a = 0, b = 1) => a + (b - a) * R();
export const stage = new T.Scene();
const sheet = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const texture = (c, s, color = 1) => { const t = new T.CanvasTexture(c); if (color) t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(s, s); return t; };

// ---- grain: long lines along y that bend around the knots ----
function grain(g, b, size, base, dark, { knots = 2, strength = 1 } = {}) {
  g.fillStyle = base; g.fillRect(0, 0, size, size); b.fillStyle = '#999'; b.fillRect(0, 0, size, size);
  const K = Array.from({ length: knots }, () => [rnd(0.15, 0.85) * size, rnd(0.15, 0.85) * size, rnd(14, 26)]), f1 = rnd(0, 9), f2 = rnd(0, 9);
  const bend = (x, y) => { let d = 14 * sin(y * PI * 2 / size + f1 + x * 0.004) + 6 * sin(y * PI * 6 / size + f2); for (const [kx, ky, r] of K) { const u = x - kx, v = (y - ky) / 3.4; d += Math.sign(u || 1) * r * 1.5 * Math.exp(-(u * u + v * v) / (r * r * 5)); } return d; };
  const wide = (n, w0, w1, a0, a1) => { for (let i = 0; i < n; i++) { const x = R() * size, a = rnd(a0, a1) * strength, w = rnd(w0, w1), y0 = R() < 0.4 ? 0 : R() * size, L = R() < 0.4 ? size : rnd(120, 600); for (const [c, s] of [[g, dark], [b, '20,20,20']]) { c.strokeStyle = `rgba(${s},${a})`; c.lineWidth = w; c.beginPath(); for (let y = y0; y <= min(size, y0 + L); y += 12) c.lineTo(x + bend(x, y), y); c.stroke(); } } };
  wide(46, 8, 30, 0.03, 0.1); wide(150, 1.5, 4, 0.08, 0.28); wide(700, 0.5, 1.3, 0.08, 0.3);
  for (let i = 0; i < 260; i++) { g.strokeStyle = `rgba(255,238,200,${rnd(0.05, 0.2)})`; g.lineWidth = rnd(0.6, 2.4); const x = R() * size, y0 = R() * size; g.beginPath(); for (let y = y0; y < y0 + rnd(60, 300); y += 14) g.lineTo(x + bend(x, y), y); g.stroke(); }
  for (const [x, y, r] of K) for (let k = 5; k > 0; k--) for (const [c, s] of [[g, dark], [b, '20,20,20']]) { c.fillStyle = `rgba(${s},.2)`; c.beginPath(); c.ellipse(x, y, r * k / 6, r * k / 6 * 1.7, 0.1, 0, 7); c.fill(); }
}
const SIZE = 1024, made = {};
/** Bare wood. tone: pine, oak, cherry, walnut */
const TONES = { pine: ['#e0b878', '130,78,30'], oak: ['#c8924f', '96,52,18'], cherry: ['#b3673a', '84,34,14'], walnut: ['#7a4c2c', '42,20,8'] };
export function wood(tone = 'pine', { knots = 1, gloss = 0.62 } = {}) {
  const key = tone + knots; if (made[key]) return made[key]; const c = sheet(SIZE, SIZE), b = sheet(SIZE, SIZE); grain(c.getContext('2d'), b.getContext('2d'), SIZE, ...TONES[tone], { knots });
  return made[key] = new T.MeshStandardMaterial({ map: texture(c, 0.42), bumpMap: texture(b, 0.42, 0), bumpScale: 2.2, roughness: gloss });
}
/** Hand-painted wood: brush strokes, grain showing through, chips. deco(g, size): pattern on top */
export function paint(color, { worn = 0.5, deco, key = color, gloss = 0.5 } = {}) {
  if (made[key]) return made[key]; const c = sheet(SIZE, SIZE), b = sheet(SIZE, SIZE), g = c.getContext('2d'), h = b.getContext('2d'); grain(g, h, SIZE, ...TONES.pine, { knots: 1 });
  const p = sheet(SIZE, SIZE), q = p.getContext('2d'); q.fillStyle = color; q.fillRect(0, 0, SIZE, SIZE);
  for (let i = 0; i < 520; i++) { const x = R() * SIZE, y = rnd(-100, SIZE), L = rnd(120, 420), l = R() < 0.5; q.strokeStyle = l ? `rgba(255,255,255,${rnd(0.02, 0.1)})` : `rgba(0,0,20,${rnd(0.02, 0.1)})`; q.lineWidth = rnd(1, 9); q.beginPath(); q.moveTo(x, y); q.quadraticCurveTo(x + rnd(-8, 8), y + L / 2, x + rnd(-6, 6), y + L); q.stroke(); }
  if (deco) deco(q, SIZE);
  q.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 240 * worn; i++) { const x = R() * SIZE, y = R() * SIZE; q.globalAlpha = rnd(0.2, 0.9); q.beginPath(); q.ellipse(x, y, rnd(0.8, 3), rnd(3, 26), rnd(-0.1, 0.1), 0, 7); q.fill(); } q.globalAlpha = 1;
  g.drawImage(p, 0, 0); h.globalAlpha = 0.5; h.fillStyle = '#999'; h.fillRect(0, 0, SIZE, SIZE); h.globalAlpha = 1; for (let i = 0; i < 700; i++) { h.strokeStyle = R() < 0.5 ? 'rgba(255,255,255,.12)' : 'rgba(0,0,0,.12)'; h.lineWidth = rnd(1, 4); const x = R() * SIZE, y = R() * SIZE; h.beginPath(); h.moveTo(x, y); h.lineTo(x + rnd(-4, 4), y + rnd(60, 260)); h.stroke(); }
  return made[key] = new T.MeshStandardMaterial({ map: texture(c, 0.42), bumpMap: texture(b, 0.42, 0), bumpScale: 1.8, roughness: gloss });
}
export const flat = (color, roughness = 0.5) => new T.MeshStandardMaterial({ color, roughness });

// ---- putting things on the set ----
export const add = (o, x = 0, y = 0, z = 0, parent = stage) => { o.position.set(x, y, z); o.traverse((m) => { if (m.isMesh) m.castShadow = m.receiveShadow = true; }); parent.add(o); return o; };
export const group = (x = 0, y = 0, z = 0, parent = stage) => add(new T.Group(), x, y, z, parent);

/** Takes the grain from another part of the plank, so that no two pieces are alike */
const slide = (geo) => { const uv = geo.attributes.uv, a = rnd(0, 2.4), b = rnd(0, 2.4); for (let k = 0; k < uv.count; k++) uv.setXY(k, uv.getX(k) + a, uv.getY(k) + b); return geo; };
// ---- whittling: every corner is rounded by hand, and no face is quite flat ----
function whittle(geo, amount) { const p = geo.attributes.position, s = rnd(0, 99); for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), n = sin(x * 2.3 + y * 1.7 + s) * cos(z * 2.1 + y * 1.3 + s * 2) + 0.5 * sin(x * 5.1 - z * 4.3 + y * 3.7 + s); p.setXYZ(i, x * (1 + amount * n), y * (1 + amount * 0.6 * sin(n * 2 + s)), z * (1 + amount * n)); } geo.computeVertexNormals(); return geo; }
const outline = (pts, r) => { const s = new T.Shape(), n = pts.length; pts.forEach((p, i) => { const a = pts[(i + n - 1) % n], b = pts[(i + 1) % n], ua = [a[0] - p[0], a[1] - p[1]], ub = [b[0] - p[0], b[1] - p[1]], la = hypot(...ua), lb = hypot(...ub), q = min(r, la / 2.05, lb / 2.05), A = [p[0] + ua[0] / la * q, p[1] + ua[1] / la * q], B = [p[0] + ub[0] / lb * q, p[1] + ub[1] / lb * q]; i ? s.lineTo(...A) : s.moveTo(...A); s.quadraticCurveTo(p[0], p[1], ...B); }); s.closePath(); return s; };
/** Block cut to any outline [[x, y], ...], depth d, with soft edges */
export function cut(pts, d, mat, { r = 0.16, soft = 0.09, rough = 0.012 } = {}) { const g = new T.ExtrudeGeometry(outline(pts, r), { depth: max(0.01, d - 2 * soft), bevelEnabled: true, bevelThickness: soft, bevelSize: soft * 0.9, bevelOffset: -soft * 0.9, bevelSegments: 4, curveSegments: 6 }); g.translate(0, 0, -d / 2 + soft); return new T.Mesh(slide(rough ? whittle(g, rough) : g), mat); }
/** Rectangular block; taper: width at the top compared with the bottom */
export const block = (w, h, d, mat, o = {}) => { const k = o.taper ?? 1; return cut([[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2 * k, h / 2], [-w / 2 * k, h / 2]], d, mat, o); };
export const ball = (r, mat, sx = 1, sy = 1, sz = 1) => { const m = new T.Mesh(whittle(new T.SphereGeometry(r, 28, 20), 0.015), mat); m.scale.set(sx, sy, sz); return m; };
/** Turned on a lathe: profile [[radius, y], ...] */
export const turned = (profile, mat) => new T.Mesh(new T.LatheGeometry(new T.SplineCurve(profile.map((p) => new T.Vector2(...p))).getPoints(profile.length * 8), 40), mat);
export const rod = (r, h, mat) => new T.Mesh(slide(new T.CylinderGeometry(r, r, h, 20)), mat);
/** Floor of planks */
export function planks(n, w, length, mat, y = 0) { const G = group(0, y, 0); for (let i = 0; i < n; i++) { const geo = new T.BoxGeometry(w - 0.06, 0.2, length), uv = geo.attributes.uv, o = rnd(0, 3); for (let k = 0; k < uv.count; k++) uv.setXY(k, uv.getX(k) * w + o, uv.getY(k) * length * 0.6 + o); add(new T.Mesh(geo, mat), (i - (n - 1) / 2) * w, -0.1, 0, G); } return G; }
/** Curl of wood left by the plane */
export function shaving(mat, turns = 2) { const c = new T.CatmullRomCurve3(Array.from({ length: 8 * turns }, (_, k) => new T.Vector3(k * 0.035, (0.1 + k * 0.006) * cos(k * 0.8), (0.1 + k * 0.006) * sin(k * 0.8)))), v = (a, b) => new T.Vector2(a, b); return new T.Mesh(new T.ExtrudeGeometry(new T.Shape([v(-0.012, -0.07), v(0.012, -0.07), v(0.012, 0.07), v(-0.012, 0.07)]), { steps: 30 * turns, extrudePath: c, bevelEnabled: false }), mat); }

// ---- twisted cord: two strands around a curve ----
class Strand extends T.Curve { constructor(c, r, turns, a, n = 200) { super(); this.c = c; this.r = r; this.turns = turns; this.a = a; this.n = n; this.f = c.computeFrenetFrames(n); } getPoint(t, o = new T.Vector3()) { const i = min(this.n, max(0, t * this.n)), j = min(this.n, floor(i)), a = this.a + t * this.turns * PI * 2; this.c.getPointAt(min(1, max(0, t)), o); return o.addScaledVector(this.f.normals[j], cos(a) * this.r).addScaledVector(this.f.binormals[j], sin(a) * this.r); } }
export const CORD = flat('#3a2a22', 0.9);
/** Cord through [x, y, z] points. bend(points) gives it another shape, and whatever is threaded on it follows */
export function cord(points, r = 0.075, mat = CORD) {
  const g = new T.Group(), strands = [0, PI].map((a) => add(new T.Mesh(new T.BufferGeometry(), mat), 0, 0, 0, g)); g.beads = []; let turns = 0;
  g.bend = (pts) => {
    const c = g.curve = new T.CatmullRomCurve3(pts.map((p) => new T.Vector3(...p)), false, 'catmullrom', 0.5), L = c.getLength(); turns ||= L / (r * 6.7);
    strands.forEach((m, i) => { m.geometry.dispose(); m.geometry = new T.TubeGeometry(new Strand(c, r * 0.62, turns, i * PI), floor(max(20, min(180, L * 34))), r * 0.72, 6); });
    for (const [k, piece, off] of g.beads) { const p = c.getPointAt(k); piece.position.set(p.x + off[0], p.y + off[1], p.z + off[2]); piece.quaternion.setFromUnitVectors(new T.Vector3(0, -1, 0), c.getTangentAt(k)); }
    return g;
  };
  return g.bend(points);
}
/** Threads a bead or a block on a cord, at k (0 to 1). offset: a little to one side */
export function thread(c, k, piece, offset = [0, 0, 0]) { add(piece, 0, 0, 0, c); c.beads.push([k, piece, offset]); return piece; }
/** Straight thin line, for the strings of a marionette. span(from, to) moves its ends */
export function string(mat = flat('#efe2c4', 0.9), r = 0.018) { const m = new T.Mesh(new T.CylinderGeometry(r, r, 1, 6), mat); m.span = (a, b) => { const A = new T.Vector3(...a), B = new T.Vector3(...b), d = B.clone().sub(A), L = d.length(); m.position.copy(A).addScaledVector(d, 0.5); m.scale.set(1, L, 1); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()); return m; }; return m; }

// ---- letters cut from a plank ----
const glyph = (ch, size) => { const [w, d] = GLYPHS[ch], k = size / EM, p = new T.ShapePath(); let x = 0, y = 0; for (const m of d.matchAll(/([MLHVQZ])([^MLHVQZ]*)/g)) { const n = (m[2].match(/-?[\d.]+/g) || []).map((v) => v * k); if (m[1] === 'M' || m[1] === 'L') for (let i = 0; i < n.length; i += 2) { x = n[i]; y = n[i + 1]; if (m[1] === 'M' && !i) p.moveTo(x, y); else p.lineTo(x, y); } else if (m[1] === 'H') for (const v of n) p.lineTo(x = v, y); else if (m[1] === 'V') for (const v of n) p.lineTo(x, y = v); else if (m[1] === 'Q') for (let i = 0; i < n.length; i += 4) { p.quadraticCurveTo(n[i], n[i + 1], x = n[i + 2], y = n[i + 3]); } } return { shapes: p.toShapes(), w: w * k }; };
/** Word cut from a plank, one piece per letter, in .letters. mats: paints, in turn. width: shrinks it to fit. They stand on y = 0 */
export function word(text, size, mats, { depth = 0.34, gap = 0.05, width } = {}) {
  const L = [...text].map((c) => c === ' ' ? { w: size * 0.3 } : glyph(c, size)), W = L.reduce((a, l) => a + l.w + gap, -gap); if (width && W > width * 1.001) return word(text, size * width / W, mats, { depth: depth * width / W, gap: gap * width / W, width });
  const g = new T.Group(), b = min(0.05, size * 0.034); let x = -W / 2, n = 0; g.letters = [];
  for (const l of L) { if (l.shapes) { const geo = new T.ExtrudeGeometry(l.shapes, { depth: depth - 2 * b, bevelEnabled: true, bevelThickness: b, bevelSize: b * 0.7, bevelOffset: -b * 0.4, bevelSegments: 3, curveSegments: 8 }); geo.translate(-l.w / 2, 0, 0); const h = group(x + l.w / 2, 0, 0, g); add(new T.Mesh(slide(geo), mats[n++ % mats.length]), 0, 0, 0, h); h.w = l.w; g.letters.push(h); } x += l.w + gap; }
  return g;
}