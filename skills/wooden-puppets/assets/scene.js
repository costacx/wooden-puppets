// scene.js: the example. A wooden robot comes down on its strings, wakes up, meets a bird and dances. Then the letters say who made it.
import * as T from './three.js';
import { run, ease, ramp, pop, bounce } from './stage.js';
import { rnd, wood, paint, flat, add, group, cut, block, ball, turned, rod, planks, shaving, cord, thread, string, word } from './wood.js';
const { sin, cos, PI, abs, floor, max, min, sqrt, hypot } = Math, DUR = 10.4, END = 7.35, SKY = 17, mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
const PINE = wood('pine'), OAK = wood('oak'), CHERRY = wood('cherry'), WALNUT = wood('walnut'), RED = paint('#c23a2b'), BLUE = paint('#2f6fa8'), YELLOW = paint('#e8a92c'), GREEN = paint('#4e8a4a'), CREAM = paint('#efe0c0', { worn: 0.8 }), NAVY = paint('#22304f'), BLACK = flat('#17120f', 0.25), WHITE = flat('#f6efe0', 0.35);
const DOTS = paint('#2f6fa8', { key: 'dots', deco: (g, s) => { g.fillStyle = '#f3e6c8'; for (let j = 0; j < 13; j++) for (let i = 0; i < 13; i++) { g.beginPath(); g.arc((i + (j % 2) / 2) * s / 13 + rnd(-3, 3), (j + 0.5) * s / 13 + rnd(-3, 3), 11, 0, 7); g.fill(); } } });

// ---- the workshop ----
add(new T.Mesh(new T.PlaneGeometry(60, 40), new T.MeshStandardMaterial({ color: '#e6b659', roughness: 0.95 })), 0, 12, -4.6); planks(17, 1.4, 18, PINE);
for (let i = 0; i < 9; i++) add(shaving(PINE), i % 2 ? rnd(-3.7, -2.1) : rnd(1.2, 3.2), 0.13, rnd(1.9, 2.75)).rotation.y = rnd(0, 6);
const stool = group(-0.45, 0, 0); add(block(3.3, 0.34, 2.2, OAK, { r: 0.12 }), 0, 2.55, -0.1, stool); add(rod(0.09, 2.5, CHERRY), 0, 0.95, 0.68, stool).rotation.z = PI / 2;
for (const [x, z, a, b] of [[-1.35, 0.6, 0.1, 0.1], [1.35, 0.6, -0.1, 0.1], [-1.35, -0.8, 0.1, -0.1], [1.35, -0.8, -0.1, -0.1]]) add(rod(0.13, 2.5, OAK), x, 1.2, z, stool).rotation.set(-b, 0, -a);

// ---- letters on cords ----
/** Hangs a word: each letter gets its own cord. drop(i): how far above its place */
function hang(text, size, mats, y, { top = 7, width = 8, z = -3.5 } = {}) { const w = add(word(text, size, mats, { width }), 0, y, z), H = size * 0.7; w.letters.forEach((h, i) => { h.children[0].position.y = -H; h.home = H + 0.09 * cos(i * 1.7 + y); h.lean = 0.05 * sin(i * 2.3 + y); add(cord([[0, -0.1, 0.12], [0.03, top / 2, 0.1], [0, top, 0.1]], 0.036), 0, 0, 0, h); }); w.at = (t, drop) => w.letters.forEach((h, i) => { h.position.y = h.home + drop(i); h.rotation.z = h.lean + 0.018 * sin(t * 2.6 + i * 1.9); h.visible = drop(i) < 11; }); return w; }
const TITLE = [hang('WOODEN', 1.42, [RED, YELLOW, BLUE, CREAM, GREEN, RED], 11.5), hang('PUPPETS', 1.28, [BLUE, CREAM, RED, GREEN, YELLOW, CREAM, BLUE], 9.95, { top: 1.0 })];
const SIGN = [hang('MADE BY', 0.95, [CREAM], 12.0, { width: 5 }), hang('COSTACX', 1.55, [RED, YELLOW, BLUE, CREAM, GREEN, RED, BLUE], 10.2, { top: 3 })];
const plank = group(0, 0, 3.0); add(block(6.0, 1.15, 0.24, WALNUT, { r: 0.14, soft: 0.07 }), 0, 0.6, 0, plank); add(word('costacx.com', 1, [CREAM], { width: 5.3, depth: 0.16 }), 0, 0.34, 0.08, plank);

// ---- the robot. Its blocks are placed by hand in every pose, and the cords between them follow ----
const hips = group(), torso = group(), head = group(), RX = -0.45;
add(block(1.55, 0.62, 1.1, NAVY, { taper: 0.85 }), 0, 0, 0, hips); add(block(1.95, 1.62, 1.15, DOTS, { taper: 0.78, r: 0.22 }), 0, 0, 0, torso); add(block(0.62, 0.5, 0.16, YELLOW, { r: 0.1, soft: 0.05 }), 0, 0, 0.62, torso); [-0.13, 0.13].forEach((x) => add(ball(0.055, CHERRY), x, 0, 0.72, torso));
add(block(2.75, 1.95, 1.7, PINE, { r: 0.42, soft: 0.16 }), 0, 0, 0, head); add(block(2.1, 1.22, 0.2, NAVY, { r: 0.3, soft: 0.07 }), 0, -0.02, 0.85, head); add(block(1.5, 0.2, 1.1, RED, { r: 0.09, soft: 0.06 }), 0, 1.02, 0, head);
const EYES = [], LIDS = [], BROWS = [], PUPILS = [], feeler = cord([[0, 0.9, 0], [0.04, 1.2, 0], [0.16, 1.5, 0]], 0.06), knob = ball(0.24, YELLOW); add(feeler, 0, 0, 0, head); thread(feeler, 1, knob);
for (const s of [-1, 1]) {
  const e = group(s * 0.48, 0.1, 0.95, head); add(ball(0.27, WHITE, 1, 1, 0.55), 0, 0, 0, e); PUPILS.push(add(ball(0.12, BLACK, 1, 1, 0.6), 0, 0.02, 0.14, e)); EYES.push(e); LIDS.push(add(block(0.52, 0.09, 0.1, CREAM, { r: 0.04, soft: 0.035 }), s * 0.48, 0.02, 0.99, head)); BROWS.push(add(block(0.42, 0.09, 0.09, WALNUT, { r: 0.04, soft: 0.03 }), s * 0.48, 0.47, 0.98, head));
  add(turned([[0.001, 0], [0.34, 0.02], [0.42, 0.16], [0.36, 0.34], [0.001, 0.38]], RED), s * 1.36, 0, 0, head).rotation.z = -s * PI / 2;
}
const smile = new T.Mesh(new T.TorusGeometry(0.26, 0.055, 10, 24, PI), RED); smile.rotation.z = PI; add(smile, 0, -0.24, 0.98, head); add(ball(0.13, CHERRY), 0, -0.08, 1.03, head);
const start = [[0, 0, 0], [0, 1, 0], [0, 2, 0]], WAIST = [-1, 1].map(() => add(cord(start, 0.085))), NECK = [-1, 1].map(() => add(cord(start, 0.085)));
const ARMS = [-1, 1].map(() => { const c = add(cord([...start, [0, 3, 0]], 0.085)); thread(c, 0.4, block(0.36, 0.6, 0.36, BLUE, { r: 0.1 })); thread(c, 0.72, block(0.32, 0.55, 0.32, BLUE, { r: 0.1 })); return c; });
const HANDS = [-1, 1].map(() => { const h = group(); add(block(0.62, 0.56, 0.36, PINE, { r: 0.16 }), 0, 0.2, 0, h); for (let i = 0; i < 4; i++) { const u = i - 1.5, a = u * 0.36; add(cord([[u * 0.14, 0.46, 0], [u * 0.19 + sin(a) * 0.1, 0.76, 0.03]], 0.035), 0, 0, 0, h); add(ball(0.085, OAK, 0.9, 1.4, 0.9), u * 0.2 + sin(a) * 0.14, 0.84, 0.04, h).rotation.z = -a; } return h; });
const LEGS = [-1, 1].map(() => { const c = [0, 1].map(() => add(cord([...start, [0, 3, 0]], 0.085))); thread(c[0], 0.4, block(0.56, 0.52, 0.52, BLUE, { r: 0.13 }), [0.1, 0, 0]); thread(c[0], 0.75, block(0.5, 0.6, 0.46, PINE, { r: 0.13 }), [0.1, 0, 0]); return c; }), FEET = [-1, 1].map(() => { const f = group(); add(block(0.72, 0.42, 1.15, RED, { r: 0.16, soft: 0.13 }), 0, 0.21, 0.2, f); return f; });
const STRINGS = Array.from({ length: 4 }, () => add(string()));
/** A cord hangs in a bow when its ends are closer than its length */
const bow = (a, b, length, dir) => { const d = hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), n = hypot(...dir), h = 0.5 * sqrt(max(0.02, length * length - d * d)); return a.map((v, i) => (v + b[i]) / 2 + dir[i] / n * h); };
const on = (g, x, y, z) => { g.updateMatrixWorld(true); return new T.Vector3(x, y, z).applyMatrix4(g.matrixWorld).toArray(); };
/** hip, hands, feet: [x, y, z]. lean, tilt, nod, turn: angles. palm: turn of each hand. open: eyes 0..1. look: pupils [x, y] */
function robot({ hip, lean = 0, hands, palm = [0, 0], feet, nod = 0, tilt = 0, turn = 0, open = 1, look = [0, 0], joy = 1, t = 0, strings = -1 }) {
  hips.position.set(...hip); hips.rotation.z = lean * 0.4; torso.position.set(hip[0] - lean * 1.5, hip[1] + 1.59 - abs(lean) * 0.2, hip[2] - 0.05 + nod * 0.25); torso.rotation.set(nod * 0.3, turn * 0.4, lean);
  head.position.set(torso.position.x - sin(lean) * 2 - tilt * 0.5, torso.position.y + 2 - nod * 0.35, torso.position.z + 0.05 + nod * 0.9); head.rotation.set(nod, turn, lean * 0.3 + tilt, 'YXZ');
  WAIST.forEach((c, i) => { const x = i ? 0.25 : -0.25, a = on(hips, x, 0.2, 0), b = on(torso, x, -0.7, 0); c.bend([a, mix(a, b, 0.5), b]); }); NECK.forEach((c, i) => { const x = i ? 0.2 : -0.2, a = on(torso, x, 0.7, 0), b = on(head, x, -0.85, 0); c.bend([a, mix(a, b, 0.5), b]); });
  [-1, 1].forEach((s, i) => {
    const a = on(torso, s * 0.74, 0.52, 0), h = hands[i], e = bow(a, h, 3.1, [s, -0.35, 0.1]); ARMS[i].bend([a, mix(mix(a, e, 0.5), [e[0], a[1], e[2]], 0.35), e, h]); HANDS[i].position.set(...h); HANDS[i].rotation.set(0, 0, palm[i]);
    const f = feet[i], p = on(hips, s * 0.5, -0.02, 0.4), q = [f[0], f[1] + 0.36, f[2]], k = bow(p, q, 3.35, [s * 0.12, 0.35, 1]); LEGS[i].forEach((c, j) => { const o = j ? 0.1 : -0.1, m = ([x, y, z]) => [x + o, y, z]; c.bend([m(p), m(mix(mix(p, k, 0.55), [p[0], k[1], k[2]], 0.12)), m(k), m(q)]); }); FEET[i].position.set(...f); FEET[i].rotation.y = s * 0.16;
    EYES[i].visible = open > 0.3; EYES[i].scale.y = max(0.05, open); LIDS[i].visible = open <= 0.3; PUPILS[i].position.set(0.1 * look[0], 0.02 + 0.09 * look[1], 0.14); BROWS[i].position.y = 0.4 + 0.1 * joy; BROWS[i].rotation.z = -s * 0.16 * joy;
  }); smile.scale.set(0.6 + 0.4 * joy, 0.35 + 0.65 * joy, 1); feeler.bend([[0, 0.9, 0], [0.03, 1.2, 0], [0.12 * sin(t * 7) + 0.06, 1.5, 0.05 * cos(t * 7)]]);
  STRINGS.forEach((m, i) => { m.visible = strings >= 0 && strings < 12; if (!m.visible) return; const a = i < 2 ? on(head, i ? 0.9 : -0.9, 1.0, 0) : [...hands[i - 2]]; a[1] += strings; m.span(a, [a[0] * 0.75, SKY + strings, 0.5]); });
}

// ---- the bird ----
const bird = group(), body = group(0, 0, 0, bird); [-0.13, 0.13].forEach((x) => { add(cord([[x, 0.12, 0], [x, 0.4, 0.03], [x, 0.78, 0]], 0.04), 0, 0, 0, bird); add(block(0.2, 0.1, 0.36, RED, { r: 0.04, soft: 0.04 }), x, 0.06, 0.08, bird); });
add(cut([[-0.75, 0.3], [-0.2, -0.38], [0.42, -0.3], [0.62, 0.25], [0.5, 0.78], [0.1, 0.8], [-0.1, 0.3]], 0.7, YELLOW, { r: 0.26, soft: 0.15 }), 0, 1.12, 0, body); const wing = add(cut([[-0.6, 0.02], [0.2, 0], [0, -0.42]], 0.12, RED, { r: 0.12, soft: 0.04 }), -0.05, 1.27, 0.42, body), beaks = [0, 1].map((k) => { const g = group(0.56, 1.62 - k * 0.09, 0, body); add(block(0.13, k ? 0.32 : 0.42, 0.2, RED, { taper: 0.4, r: 0.04, soft: 0.04 }), k ? 0.12 : 0.17, 0, 0, g).rotation.z = -PI / 2; return g; }); add(ball(0.1, WHITE, 1, 1, 0.5), 0.34, 1.68, 0.35, body); add(ball(0.05, BLACK), 0.37, 1.68, 0.4, body);

// ---- the pot: stems of cord, petals cut one by one ----
const pot = group(2.85, 0, -0.5); add(turned([[0.001, 0.02], [0.72, 0.02], [0.78, 0.2], [1.0, 0.95], [1.05, 1.05], [0.98, 1.12], [0.86, 1.05], [0.001, 0.98]], CHERRY), 0, 0, 0, pot);
function flower(pts, m, s, leaves) {
  const stem = add(cord(pts, 0.07), 0, 0, 0, pot), g = group(0, 0, 0, pot), petals = []; add(turned([[0.001, -0.1], [0.12, -0.05], [0.26, 0.22], [0.2, 0.36], [0.001, 0.4]], GREEN), 0, 0, 0, g); add(ball(0.16, WALNUT), 0, 0.72, 0, g);
  for (const [n, r, h, y] of [[6, 0.34, 0.72, 0.3], [5, 0.18, 0.62, 0.42]]) for (let i = 0; i < n; i++) { const a = i / n * PI * 2 + r * 4, p = add(cut([[0, 0], [0.26, 0.3], [0.2, 0.62], [0, h + 0.1], [-0.2, 0.62], [-0.26, 0.3]], 0.09, m, { r: 0.12, soft: 0.035 }), sin(a) * r * 0.5, y, cos(a) * r * 0.5, g); petals.push([p, a, r / 0.34]); }
  const L = leaves.map(([k, r, z]) => [thread(stem, k, group()), add(cut([[0, 0], [0.24, 0.35], [0, 0.95], [-0.24, 0.35]], 0.09, GREEN, { r: 0.14, soft: 0.035 })), k, r, z]);
  L.forEach((l) => pot.add(l[1]));
  return (up, bloom, sway) => { const y0 = pts[0][1], P = pts.map(([x, y, z]) => [x * (0.4 + 0.6 * up) + sway * (y - y0) * 0.16, y0 + (y - y0) * max(0.03, up), z]); stem.bend(P); g.position.set(...P[P.length - 1]); g.scale.setScalar(s * max(0.01, min(1.1, bloom * 1.4))); g.rotation.set(0.25, 0, -0.1 - sway * 0.6); petals.forEach(([p, a, r]) => p.rotation.set((0.1 + 0.42 * bloom) * r, a, 0, 'YXZ')); L.forEach(([a, l, , r, z]) => { l.position.copy(a.position); l.rotation.z = r - sway * 0.4; l.scale.setScalar(max(0.01, z * bloom)); }); g.visible = up > 0.02; };
}
const FLOWERS = [flower([[-0.2, 1.0, 0], [-0.5, 1.8, 0.1], [-0.25, 2.6, 0], [-0.4, 3.3, 0.1]], YELLOW, 1, [[0.3, 0.9, 0.9], [0.55, -0.9, 0.8]]), flower([[0.25, 1.0, 0], [0.55, 1.6, 0], [0.2, 2.2, 0.1], [0.4, 2.55, 0.2]], RED, 0.82, [[0.4, -1, 0.8]])];

// ---- the story ----
const LAND = 1.75, WAKE = 2.45, STAND = 4.75, BEAT = 0.42;
function paintPose(t) {
  TITLE.forEach((w, j) => w.at(t, (i) => 9 * (1 - bounce(t, 0.05 + j * 0.3 + i * 0.05, 0.6)) + 12 * ease(ramp(t, END - 0.5 + i * 0.03, 0.4)))); SIGN.forEach((w, j) => { w.visible = t > END - 0.2; w.at(t, (i) => 9 * (1 - bounce(t, END - 0.05 + j * 0.25 + i * 0.05, 0.6))); });
  { const k = pop(t, END + 1.0, 0.45); plank.visible = k > 0; plank.rotation.x = -PI / 2 * (1 - min(1.06, k)); }
  const down = ease(ramp(t, 0.55, LAND - 0.55)), high = 9 * (1 - down), sit = ease(ramp(t, LAND - 0.3, 0.3)), awake = ease(ramp(t, WAKE, 0.45)), hop = ramp(t, STAND, 0.42), bump = t > LAND && t < LAND + 0.17 ? 0.12 : 0, free = t < WAKE - 0.2 ? 0 : 11 * ramp(t, WAKE - 0.2, 0.5);
  const swing = 0.16 * sin(t * 5) * (1 - sit), chat = ramp(t, 3.95, 0.3) * (1 - ramp(t, STAND - 0.1, 0.2)); let p;
  if (t < STAND) {
    const hip = mix([RX + swing, 4.1 + high, 1.7], [RX, 3.03 - bump, 0.05], sit), greet = ease(ramp(t, 2.95, 0.25)) * (1 - ease(ramp(t, 4.0, 0.3))), limp = 1 - awake, y = hip[1];
    const held = [-1, 1].map((s) => [hip[0] + s * 1.75, y + 2.1 - 0.35 * sit, hip[2] + 0.7]), rest = [[RX - 1.35, 2.85, 1.25], [RX + 1.35, 2.85, 1.25]], up = [RX + 2.35, 6.0, 0.9]; const L = mix(rest[0], held[0], limp), R = mix(mix(rest[1], up, greet), held[1], limp);
    p = { hip, lean: 0.5 * swing + 0.03 * sin(t * 3) * awake, hands: [L, R], palm: [PI * (1 - limp * 0.15), PI * (1 - limp * 0.15) * (1 - greet) + greet * (0.35 * sin(t * 13) - 0.1)], feet: [-1, 1].map((s) => mix([hip[0] + s * 0.55 + swing * 0.5, max(0.03, y - 3.55), hip[2] + 0.1], [RX + s * 0.84, 0, 1.55], sit)), nod: 0.62 * limp - 0.04 * greet + 0.1 * chat, tilt: 0.12 * swing - 0.07 * awake + 0.05 * sin(t * 4) * greet, turn: -0.42 * chat + 0.08 * awake, open: t < WAKE + 0.15 ? 0 : (t % 1.7 > 1.58 ? 0 : 1), look: [-1.1 * chat, -0.9 * chat], joy: awake };
  } else {
    const go = ease(hop), n = (t - STAND - 0.42) / BEAT, w = hop < 1 ? 0 : sin(n * PI), b = hop < 1 ? 0 : abs(cos(n * PI)), land = t - STAND - 0.42, sq = land >= 0 && land < 0.12 ? 0.25 : 0, calm = ease(ramp(t, END + 0.4, 0.6)), S = 1 - 0.45 * calm, a = 0.5 + 0.5 * w;
    const hip = mix([RX, 3.03, 0.05], [RX + 0.32 * w * S, 3.28 + 0.16 * b * S - sq, 1.5], go); hip[1] += 0.75 * sin(PI * hop); const X = hip[0], Y = hip[1];
    const left = mix([X - 1.75, Y + 0.5, 2.0], [X - 2.3, Y + 2.9, 1.9], hop < 1 ? sin(PI * hop) * 0.7 : a * (1 - calm)), right = mix([X + 1.75, Y + 0.5, 2.0], [X + 2.35, Y + 2.9, 1.9], hop < 1 ? sin(PI * hop) * 0.7 : (1 - a) * (1 - calm) + calm);
    const turnOf = (y) => PI * (1 - ease(ramp(y, Y + 0.9, 1.3)));
    p = { hip, lean: -0.13 * w * S, hands: [left, right], palm: [turnOf(left[1]) + 0.2 * w, turnOf(right[1]) + (calm ? 0.35 * sin(t * 12) * calm : 0.2 * w)], feet: [-1, 1].map((s) => { const up = hop < 1 ? 0 : max(0, s * w) * 0.42 * S; return [mix([RX + s * 0.84], [RX + s * 0.72], go)[0], up + 0.65 * sin(PI * hop), mix([1.55], [1.65], go)[0] + up * 0.5]; }), nod: -0.05 * b, tilt: 0.12 * w * S, turn: 0.2 * w * S * (1 - calm) + 0.05, open: t % 1.7 > 1.58 ? 0 : 1, look: [0.4 * w * (1 - calm), 0.2], joy: 1 };
  }
  robot({ ...p, t, strings: free });
  // the bird hops in, talks, and dances from side to side
  { const k = ramp(t, 3.0, 1.0), n = k * 4, up = k < 1 ? abs(sin(n * PI)) * 0.5 : 0, d = t > STAND + 0.42 ? (t - STAND - 0.42) / BEAT : 0, j = d ? abs(sin(d * PI)) * 0.42 * (t > END + 0.4 ? 0.5 : 1) : 0, says = t > 4.1 && t < STAND && floor(t * 8) % 2; bird.position.set(-6.4 + 3.45 * k, up + j, 1.0); bird.visible = k > 0; bird.rotation.y = -0.3 + (d && t < END ? 0.7 * sin(d * PI / 2) : 0); body.rotation.z = 0.12 * sin(t * 9) * (k < 1 || d ? 1 : 0.3) + (says ? 0.14 : 0); wing.rotation.x = up + j > 0.12 ? -0.9 : 0; beaks[0].rotation.z = says ? 0.35 : 0; beaks[1].rotation.z = says ? -0.35 : 0; }
  FLOWERS.forEach((f, i) => f(pop(t, 3.15 + i * 0.25, 0.7), pop(t, 3.6 + i * 0.25, 0.5), t > STAND + 0.4 ? 0.8 * sin((t - STAND - 0.42) / BEAT * PI) * (t > END + 0.4 ? 0.45 : 1) : 0.2 * sin(t * 2 + i)));
}
const every = (n, f) => Array.from({ length: n }, (_, i) => f(i));
const sounds = [...every(9, (i) => [0.4 + i * 0.09, 'tick', 0.6]), [0.6, 'whoosh', 0.4], [LAND, 'thud', 1], [LAND + 0.05, 'tick', 0.8], [WAKE - 0.15, 'whoosh', 0.5], [WAKE + 0.15, 'pop', 0.6], [WAKE + 0.45, 'pop', 0.6], ...every(4, (i) => [3.25 + i * 0.25, 'tick', 0.6]), [3.6, 'pop', 0.5], [3.85, 'pop', 0.5], [4.15, 'blip', 0.5], [4.4, 'blip', 0.5], [STAND, 'whoosh', 0.5], [STAND + 0.42, 'thud', 0.9], ...every(5, (i) => [STAND + 0.42 + (i + 1) * BEAT, i % 2 ? 'thud' : 'tick', 0.7]), [END - 0.5, 'whoosh', 0.7], ...every(7, (i) => [END + 0.5 + i * 0.05, 'tick', 0.6]), [END + 1.25, 'thud', 0.9], [END + 1.5, 'chime', 0.7]];   // [second, type, volume]
run({ paint: paintPose, dur: DUR, sounds });
