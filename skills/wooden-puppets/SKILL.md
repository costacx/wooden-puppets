---
name: wooden-puppets
description: >-
  Builds wooden puppet animations, videos, sets and characters in code, in real 3D: carved blocks with visible grain, chipped
  hand-painted wood, limbs of twisted cord with beads, marionette strings, turned pots and letters cut from a plank, exported
  as MP4 (vertical 9:16 or any size). Use when something should look like a wooden toy, a marionette, carved or painted wood,
  or stop-motion with wooden dolls, or when the user asks for marionetas, títeres o muñecos de madera. Not for real
  woodworking plans or for realistic furniture.
license: MIT
metadata:
  author: Ricardo Xalma (CostaCX)
  version: "1.1.0"
---

# Wooden Puppets

A wooden puppet is **a few hard blocks joined by something soft**. The blocks never bend, and the cords do all the moving. This skill builds the workshop in real 3D: `assets/wood.js` carves the pieces, `assets/stage.js` is the studio (camera, light, clock) and `assets/scene.js` a finished example.

Answer, and write the lettering, in the user's language.

## The seven rules

1. **Blocks and cords.** Head, chest, hips, hands and feet are solid. Neck, waist, arms and legs are twisted cord. Leave a gap between blocks so that the cord shows.
2. **Grain everywhere.** It runs along the length of each piece, and it shows through the paint too. Leave a third of the wood bare.
3. **Whittled, not machined.** Rounded corners, faces that are not quite flat, two sides that do not match.
4. **Toy-box paint:** red, blue, yellow, green and cream, a little chipped. One pattern at most, such as dots or stripes.
5. **Big simple faces.** Two round eyes, a nose, a mouth, small wooden eyebrows. Expression comes from the tilt of the head and from where the eyes look.
6. **Warm light from one side,** a plain wall and a clear shadow of the puppet on it.
7. **It moves like a puppet:** 12 poses a second, weight in the feet, hands that arrive late, a small bounce when wood meets wood.

## Steps

1. **List the blocks** of each character, with wood or paint for each one, and the cords that join them.
2. **Copy** `assets/` to a working folder. Rewrite `scene.js` for the user's subject: it is a CostaCX example, so change the character, the words and the signature.
3. **Carve once,** at the top of the file: `block()`, `cut()`, `turned()`, `ball()`. Put each solid part in a `group()`.
4. **Pose in `paint(t)`:** move the groups, then give every cord its new points with `bend()`. What is threaded on a cord follows it.
5. **Contact sheet:** `python3 scripts/capture.py FOLDER sheet 1 3 5`. Look at one frame at full size too: `sheet 3 --size 1080x1920 --stills`.
6. **Video:** `python3 scripts/capture.py FOLDER video` writes `video.mp4` with sound. Without a graphics card, count on a few minutes. Watch it before delivering it.

`MANUAL.md` has every tool, a worked example and ready-made prompts.

`references/style.md` has the numbers behind the look, a palette, times and five subjects: read it before you choose colours and speeds. `examples/dog.js` is a second, shorter scene.

## How it moves

- **On strings:** the puppet comes down limp, with the head forward and the hands held up by two `string()`, and lands sitting.
- **Waking up:** head up first, eyes open next, hands last.
- **Limbs:** decide where the hand or the foot goes, and put the elbow or the knee in the middle, pushed out. `bow()` in the example does it.
- **Dance:** hips from side to side, one foot up at a time, arms up in turn, head tilted the other way.
- **Letters** drop on cords with `bounce()` and keep swinging a little.
- **Flowers** grow by lengthening their stem, and then open petal by petal.

## Before rendering

- [ ] There is cord to be seen at the neck, the waist and every limb.
- [ ] Grain can be seen on the head and through the paint.
- [ ] No hand or foot goes through a block, and the feet touch the floor.
- [ ] Cords do not stretch: elbows and knees bend when the ends come closer.
- [ ] The title reads against the wall and its own shadow.
- [ ] For vertical social video: nothing important against the right edge or in the bottom fifth, except the signature.

## Do not

- Put a wood texture on a smooth cartoon body. Without blocks and cords it is not a puppet.
- Copy a known puppet, toy or film character. Create the user's own.
- Leave "COSTACX", its robot or its website in someone else's video.

## Requirements

`pip install -r scripts/requirements.txt`, Chrome or Chromium, and ffmpeg. The 3D engine and the letters are included, so it works offline.
