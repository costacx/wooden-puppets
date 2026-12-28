// dog.js: second example. A wooden dog walks on the spot and wags its tail. Copy it over assets/scene.js to see it.
import { run, ramp, pop, bounce } from './stage.js';
import { wood, paint, flat, add, group, block, cut, ball, turned, planks, cord, thread, word } from './wood.js';
const { sin, abs, PI } = Math, PINE = wood('pine'), RED = paint('#c23a2b'), BLUE = paint('#2f6fa8'), CREAM = paint('#efe0c0'), BLACK = flat('#17120f', 0.25);

// 1. the floor and the title
planks(17, 1.4, 18, PINE);
const title = add(word('WOOF!', 2, [RED, BLUE, CREAM], { width: 6.5 }), 0, 9.4, -2);

// 2. the dog: solid parts, each one in a group
const hips = group(), chest = group(), head = group();
add(block(1.4, 1.3, 1.5, BLUE, { r: 0.25 }), 0, 0, 0, hips); add(block(1.5, 1.6, 1.6, RED, { r: 0.25 }), 0, 0, 0, chest);
add(block(1.7, 1.5, 1.4, PINE, { r: 0.35, soft: 0.14 }), 0, 0, 0, head); add(block(1.2, 0.7, 0.9, PINE, { r: 0.25, soft: 0.12 }), 0.95, -0.3, 0, head); add(ball(0.2, BLACK), 1.55, -0.05, 0, head);
[0.45, 1.0].forEach((x) => { add(ball(0.2, CREAM, 1, 1, 0.6), x - 0.35, 0.3, 0.72, head); add(ball(0.09, BLACK), x - 0.3, 0.3, 0.84, head); });
const ear = add(cut([[-0.3, 0], [0.3, 0], [0.4, -1.2], [-0.2, -1.3]], 0.16, RED, { r: 0.2, soft: 0.06 }), -0.55, 0.7, 0.8, head);

// 3. the soft parts: cords, with blocks threaded on them
const rest = [[0, 0, 0], [0, 1, 0], [0, 2, 0]], back = add(cord(rest, 0.12)), neck = add(cord(rest, 0.12)), tail = add(cord(rest, 0.08));
thread(tail, 1, ball(0.2, RED)); thread(back, 0.5, block(0.7, 0.4, 0.9, CREAM, { r: 0.12 }));
const legs = [[-1.6, 0.5], [-1.6, -0.5], [1.1, 0.5], [1.1, -0.5]].map(([x, z]) => { const c = add(cord(rest, 0.09)); thread(c, 0.55, block(0.4, 0.5, 0.4, PINE, { r: 0.1 })); return { c, x, z, paw: add(block(0.75, 0.36, 0.6, RED, { r: 0.12, soft: 0.1 })) }; });

// 4. every pose: move the solid parts, then bend the cords between them
function paintPose(t) {
  title.letters.forEach((h, i) => { h.position.y = 7 * (1 - bounce(t, i * 0.08, 0.6)); h.rotation.z = 0.04 * sin(t * 3 + i); });
  const w = t * 7, up = (k) => Math.max(0, sin(w + k)), y = 3 + 0.12 * abs(sin(w));
  hips.position.set(-1.6, y, 0); chest.position.set(1.1, y + 0.2, 0); head.position.set(2.0, y + 2.3 + 0.1 * sin(w * 2), 0.1); head.rotation.z = 0.1 * sin(w); ear.rotation.z = 0.3 * sin(w - 0.6);
  back.bend([[-1.0, y, 0], [-0.25, y + 0.15, 0], [0.5, y + 0.2, 0]]); neck.bend([[1.4, y + 0.8, 0], [1.6, y + 1.2, 0], [1.8, y + 1.7, 0]]);
  tail.bend([[-2.2, y + 0.4, 0], [-2.8, y + 1, 0.3 * sin(w * 2)], [-2.9, y + 1.9, 0.9 * sin(w * 2)]]);
  legs.forEach(({ c, x, z, paw }, i) => { const k = i === 0 || i === 3 ? 0 : PI, fx = x + 0.5 * sin(w + k + PI / 2) * -1, fy = 0.5 * up(k); paw.position.set(fx + 0.12, fy + 0.18, z); c.bend([[x, y - 0.4, z], [(x + fx) / 2 - 0.2 - 0.3 * up(k), (y + fy) / 2, z], [fx, fy + 0.3, z]]); });
}
run({ paint: paintPose, dur: 4, sounds: [0.4, 0.5, 0.6, 0.7, 0.8].map((a) => [a, 'tick']).concat([[1.5, 'blip'], [1.7, 'blip'], [3, 'blip'], [3.2, 'blip']]) });
