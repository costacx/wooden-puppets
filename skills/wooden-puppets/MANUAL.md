# Mini manual

## 1. Make your first wooden puppet

Copy the `assets` folder, and replace `scene.js` with this:

```js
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
```

Look at it: `python3 scripts/capture.py FOLDER sheet 0.8 1.6 2.6`. Render it: `python3 scripts/capture.py FOLDER video`.

The floor is `y = 0`, `x` goes to the right and `z` comes towards the camera. In a vertical video you see about 8 units across and 13 up at `z = 0`. Pieces are ordinary three.js objects, so `position`, `rotation` (radians) and `scale` work as usual.

## 2. The tools

**Wood**

| Tool | What it makes |
|---|---|
| `wood(tone)` | bare wood: `pine`, `oak`, `cherry` or `walnut` |
| `paint(color, {worn, deco, key})` | hand-painted wood. `worn` 0 to 1: chips. `deco(g, size)` draws a pattern on it; give each pattern its own `key` |
| `flat(color, roughness)` | plain colour, for pupils and thread |

**Pieces**

| Tool | What it makes |
|---|---|
| `block(w, h, d, wood, {taper, r, soft})` | rectangular block. `taper`: width at the top compared with the bottom. `r`: corners, `soft`: edges |
| `cut([[x, y], …], d, wood, {r, soft})` | block cut to any outline: ears, wings, petals, animals in profile |
| `ball(r, wood, sx, sy, sz)` | ball or bead, stretched if you like |
| `turned([[radius, y], …], wood)` | piece turned on a lathe: pots, legs of a table, hats |
| `rod(r, h, wood)` | round stick |
| `planks(n, w, length, wood)` · `shaving(wood)` | floor · curl of wood |
| `word(text, size, [paints], {width, depth})` | letters cut from a plank; they are in `.letters` |

**Soft things**

| Tool | What it does |
|---|---|
| `cord([[x, y, z], …], r)` | twisted cord. `bend(points)` changes its shape in every pose |
| `thread(cord, k, piece, offset)` | bead or block on the cord, at `k` from 0 to 1 |
| `string()` | string of a marionette; `span(from, to)` moves its ends |

**Placing:** `add(piece, x, y, z, parent)` · `group(x, y, z, parent)`

**Time:** `ramp(t, start, length)` 0 to 1 · `ease(x)` · `pop(t, start)` with overshoot · `bounce(t, start)` falls and bounces

`run({ camera: {from, to, lens}, sun: {at, to, power, color}, background })` changes the point of view and the light.

## 3. Choose the piece

| For | Use |
|---|---|
| Heads, chests, hands, shoes | `block`, with `r` about a fifth of the width |
| Necks, waists, arms, legs, stems, tails | `cord`, with one or two blocks threaded on it |
| Eyes, noses, buttons, fingertips | `ball` |
| Birds, fish, leaves, petals, ears | `cut` |
| Pots, wheels, candlesticks, ears of a robot | `turned` |
| Hair | a block, a few cords, or shavings |

**Proportions of a person:** the head is as tall as the chest and wider than it. Hands are half as wide as the chest, and shoes even bigger. The cord between two blocks is a third to a half of a block long.

## 4. Prompts to copy

**A character**
> Use the wooden-puppets skill. Vertical 8-second video: a wooden dog made of blocks and cord trots across a workshop, stops, wags its tail and barks. Title "WOOF!" in hanging wooden letters.

**A shop**
> Use the wooden-puppets skill. I sell wooden toys. A carpenter puppet opens a box, and a duck, a train and a rocket come out one by one. End with the words "MADE BY HAND". 10 seconds, warm light.

**A logo**
> Use the wooden-puppets skill. Cut my logo out of a plank, paint it red, and let two puppets pull it up on cords. 4 seconds, 1080x1920.

**A story**
> Use the wooden-puppets skill. Tell this in three scenes of 4 seconds each: a puppet plants a seed, waters it with a wooden can, and a cord flower grows taller than the puppet.

**A still**
> Use the wooden-puppets skill. One vertical poster for a puppet festival: a king and a dragon on their strings, seen from the front, with the words "PUPPET WEEK".

To correct a result, name the piece and the change: "more bare wood", "longer arms", "tilt the head to the left", "chip the paint more".

## 5. If it does not look right

| You see | Do this |
|---|---|
| A plastic toy | More bare wood, `worn` higher, and corners with a smaller `r` |
| A robot instead of a puppet | Longer cords between the blocks, and tilt the parts against each other |
| Limbs like rubber | Keep the cord the same length: move the elbow out when the hand comes closer |
| A block that floats off its cord | Use `thread()`, not `add()` |
| Washed-out paint | Use darker, stronger colours: the lamp is warm and bright |
| Slow render | Try `--size 540x960` first |
