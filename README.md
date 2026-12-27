# Wooden Puppets

**A wooden puppet animation skill for AI agents.** Carved blocks with real grain, chipped toy-box paint and limbs of twisted cord, in a small 3D workshop. All in code: no image generator, no filter, no footage.

<p align="center"><img src="media/demo.webp" width="300" alt="A wooden robot comes down on marionette strings, wakes up on a stool, waves, meets a yellow bird and dances under hanging wooden letters"></p>

<p align="center"><a href="media/demo.mp4">Watch the full video with sound</a></p>

<p align="center"><img src="media/storyboard.jpg" width="800" alt="Ten frames of the example video"></p>

The storyboard reads from left to right, top row first. The puppet comes down on its strings, asleep, and lands on a stool. The strings leave, it wakes up and waves, flowers grow in the pot and a bird hops in for a chat. In the second row it jumps to its feet and dances. The letters fly away, and new ones drop in for the signature.

## Install

```bash
npx skills add costacx/wooden-puppets
```

Or copy `skills/wooden-puppets/` into your agent's skills folder. In the Claude app, zip that folder and upload it as a skill.

## Ask for it

> Use the wooden-puppets skill. Vertical 8-second video: a wooden dog made of blocks and cord trots across a workshop, stops, wags its tail and barks. Title "WOOF!" in hanging wooden letters.

> Use the wooden-puppets skill. I sell wooden toys. A carpenter puppet opens a box, and a duck, a train and a rocket come out one by one. End with the words "MADE BY HAND". 10 seconds, warm light.

More prompts, and a step-by-step guide, in the [mini manual](skills/wooden-puppets/MANUAL.md).

## What it does

- **Whittled blocks** in pine, oak, cherry or walnut, with rounded corners and faces that are never quite flat.
- **Paint that lets the grain through,** with brush strokes, chips and patterns such as dots or stripes.
- **Twisted cord that bends:** arms, legs, necks and stems change shape in every pose, and carry their beads and blocks with them.
- **Marionette strings,** for puppets that come down from above.
- **Turned and cut pieces:** pots, stools, birds, leaves and flowers with separate petals.
- **Letters cut from a plank,** hanging on cords or standing on the floor, accents included.
- **MP4 export** in any size, with simple synthesised sounds.

## Frames

| | | |
|---|---|---|
| ![The puppet asleep on its strings](media/frame-1.jpg) | ![The puppet dancing with the bird](media/frame-2.jpg) | ![The signature, with a sign made of walnut](media/frame-3.jpg) |

## Try it without an agent

You need Python, Chrome and ffmpeg.

```bash
pip install -r skills/wooden-puppets/scripts/requirements.txt
python3 skills/wooden-puppets/scripts/capture.py skills/wooden-puppets/assets sheet   # contact sheet
python3 skills/wooden-puppets/scripts/capture.py skills/wooden-puppets/assets video   # 1080x1920 MP4
```

To play it live, run `python3 -m http.server -d skills/wooden-puppets/assets` and open `http://localhost:8000`.

## More animation skills

| Skill | Look |
|---|---|
| [claymation](https://github.com/costacx/claymation) | plasticine sculpted by hand, fingerprints included |
| [cubism](https://github.com/costacx/cubism) | front and profile at once, in bold colour planes |
| [linocut](https://github.com/costacx/linocut) | white cuts carved into black ink |
| [pixel-art](https://github.com/costacx/pixel-art) | a true 180x320 grid, dithering and sprites |
| [needle-felting](https://github.com/costacx/needle-felting) | soft wool, fuzzy edges and felt leaves |
| [cardboard](https://github.com/costacx/cardboard) | boxes, tape and corrugated edges in 3D |

They install the same way: `npx skills add costacx/<name>`.

## Credits

Made by Ricardo Xalma, [CostaCX](https://costacx.com), with [three.js](https://threejs.org).

MIT licensed. See [NOTICE](NOTICE.md) for three.js, the font and the CostaCX brand.
