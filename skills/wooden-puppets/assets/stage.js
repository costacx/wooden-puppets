// stage.js: the studio. Camera, warm lights, the stop-motion clock and the capture hook.
import * as T from './three.js';
import { stage } from './wood.js';
export const ease = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
export const ramp = (t, start, dur) => Math.min(1, Math.max(0, (t - start) / dur));
/** 0 -> 1 with a small overshoot */
export const pop = (t, start, dur = 0.45) => { const k = ramp(t, start, dur), u = k - 1; return k <= 0 ? 0 : 1 + 2.4 * u * u * u + 1.4 * u * u; };
/** 0 -> 1 falling and bouncing twice */
export const bounce = (t, start, dur = 0.7) => { let x = ramp(t, start, dur); if (x < 0.5) return 4 * x * x; if (x < 0.82) { x -= 0.66; return 1 - 0.12 * (1 - (x / 0.16) ** 2); } x -= 0.91; return 1 - 0.03 * (1 - (x / 0.09) ** 2); };

/** paint(t, studio) moves the pieces for one pose. studio: {camera, sun, fill, sky}, in case the light or the camera changes too */
export async function run({ paint, dur = 8, poses = 12, sounds = [], camera = { from: [0.5, 6.6, 23], to: [0, 5.95, 0], lens: 34 }, sun = { at: [-6, 15, 19], to: [0, 5, -1], power: 980, color: '#ffe3b8' }, background = '#d9a850', fog = null }) {
  const Q = new URLSearchParams(location.search), [w, h] = (Q.get('size') || '1080x1920').split('x').map(Number);
  const r = new T.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); r.setPixelRatio(1); r.setSize(w, h); r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap; r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = 1.06; document.body.appendChild(r.domElement);
  stage.background = new T.Color(background); if (fog) stage.fog = new T.Fog(...fog);
  const sky = new T.HemisphereLight('#fff0d8', '#b98448', 1.45), L = new T.SpotLight(sun.color, sun.power, 60, 0.62, 0.5, 1.75), fill = new T.PointLight('#ffb866', 26, 14, 1.8); L.position.set(...sun.at); L.target.position.set(...sun.to); L.castShadow = true; L.shadow.mapSize.set(w > 700 ? 4096 : 2048, w > 700 ? 4096 : 2048); L.shadow.camera.near = 4; L.shadow.camera.far = 45; L.shadow.bias = -0.0006; L.shadow.normalBias = 0.02; L.shadow.radius = 11; fill.position.set(3, 5.5, 4); stage.add(sky, L, L.target, fill);
  const cam = new T.PerspectiveCamera(camera.lens, w / h, 0.1, 90); cam.position.set(...camera.from); cam.lookAt(...camera.to); const studio = { camera: cam, sun: L, fill, sky };
  let t = 0, pose = -1, drawn = -2; const step = () => { const n = Math.floor(t * poses + 1e-4); if (n === pose) return 0; pose = n; return 1; };
  const draw = () => { if (drawn === pose) return; drawn = pose; paint(pose / poses, studio); r.render(stage, cam); };
  const restart = () => { t = 0; pose = -1; drawn = -2; step(); }; restart(); draw();
  window.__stage = { dur, poses, sounds, restart, advance: (x) => { t += x; return step(); }, paint: draw }; window.__ready = 1;
  if (!Q.has('capture')) { let p = 0; const loop = (now) => { t += Math.min(0.1, (now - (p || now)) / 1000); p = now; if (t > dur) restart(); step(); draw(); requestAnimationFrame(loop); }; requestAnimationFrame(loop); }
}
