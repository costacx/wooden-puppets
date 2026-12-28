# Wooden Puppets

**A wooden puppet animation skill for AI agents.** Carved blocks with real grain, chipped toy-box paint and limbs of twisted cord, in a small 3D workshop. All in code: no image generator, no filter, no footage.

<p align="center"><a href="https://skillshubmcp.com/en/skill/videos/"><img src="https://raw.githubusercontent.com/costacx/claymation/main/media/skillshub-videos-en.jpg" width="800" alt="SkillsHub MCP: Claude skills for making videos. Styles, skills and tools to create, animate and edit"></a></p>

<p align="center"><b>Looking for many more styles?</b> Visit <a href="https://skillshubmcp.com/en/skill/videos/">SkillsHub MCP</a>: visual styles, skills and tools to create, animate and edit videos with Claude, each one with its own page.</p>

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

## Second example: dog

<p align="center"><img src="media/example-2.jpg" width="800" alt="Five frames of the second example. A wooden dog walks on the spot and wags its tail"></p>

A wooden dog walks on the spot and wags its tail. It is short on purpose, so that you can read all its code in one minute: [`dog.js`](skills/wooden-puppets/examples/dog.js). [Watch it with sound](media/example-2.mp4). To see it move, copy it over `assets/scene.js`.

## Near the surface

<p align="center"><img src="media/details.jpg" width="800" alt="Four details of the example video at full size"></p>

Four details of the main example at full size, to see how it is made. The numbers behind it, a palette and five ways to begin are in the [style reference](skills/wooden-puppets/references/style.md).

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
| [embroidery](https://github.com/costacx/embroidery) | satin stitch, frayed patches and a needle that sews |
| [cutout](https://github.com/costacx/cutout) | magazine cuttings, halftone dots and ransom-note letters |
| [origami](https://github.com/costacx/origami) | sheets that really fold, cranes and pleated forests |
| [surrealism](https://github.com/costacx/surrealism) | melting shapes, impossible objects and old varnish |
| [post-impressionism](https://github.com/costacx/post-impressionism) | thick strokes that follow a current, painted live |
| [pop-art](https://github.com/costacx/pop-art) | thick ink, dot screens and a big "POW!" |
| [bauhaus](https://github.com/costacx/bauhaus) | circles, squares and triangles that build a poster |
| [ukiyo-e](https://github.com/costacx/ukiyo-e) | a Japanese print, made colour by colour, that comes alive |
| [rubber-hose](https://github.com/costacx/rubber-hose) | a 1930s cartoon, with its worn film and its own band |
| [watercolor](https://github.com/costacx/watercolor) | a storybook page that takes colour where drops fall |
| [charcoal](https://github.com/costacx/charcoal) | a raw drawing that remembers every former pose |
| [shadow-puppetry](https://github.com/costacx/shadow-puppetry) | leather lace, a trembling flame and soft shadows |
| [german-expressionism](https://github.com/costacx/german-expressionism) | crooked painted streets and a shadow with its own will |
| [sand-animation](https://github.com/costacx/sand-animation) | sand on a lit glass, drawn and swept by a hand |
| [miniature-diorama](https://github.com/costacx/miniature-diorama) | a tiny painted town on a table, under a macro lens |
| [stained-glass](https://github.com/costacx/stained-glass) | coloured glass, lead and a sun that rises behind |
| [mosaic](https://github.com/costacx/mosaic) | small stones that fly in and make a picture |
| [chalkboard](https://github.com/costacx/chalkboard) | chalk, dust and a duster that never cleans well |
| [flipbook](https://github.com/costacx/flipbook) | pencil drawings on paper that a thumb makes run |
| [low-poly](https://github.com/costacx/low-poly) | a faceted world of flat triangles and clean light |
| [kinetic-typography](https://github.com/costacx/kinetic-typography) | words that act what they say |
| [oil-painting](https://github.com/costacx/oil-painting) | thick paint, canvas and a visible brush |
| [ink-wash](https://github.com/costacx/ink-wash) | black ink that spreads on wet rice paper |
| [psychedelic](https://github.com/costacx/psychedelic) | melting posters, liquid letters and colours that vibrate |
| [blacklight](https://github.com/costacx/blacklight) | fluorescent paint that only glows in the dark |
| [steampunk-puppetry](https://github.com/costacx/steampunk-puppetry) | brass, gears, steam and strings |
| [pointillism](https://github.com/costacx/pointillism) | thousands of dots that mix in your eye |
| [art-nouveau](https://github.com/costacx/art-nouveau) | whiplash lines, flowers and golden halos |
| [paper-quilling](https://github.com/costacx/paper-quilling) | rolled strips of paper standing on their edge |
| [voxel-art](https://github.com/costacx/voxel-art) | a world of little cubes, built block by block |

They install the same way: `npx skills add costacx/<name>`.

## Credits

Made by Ricardo Xalma, [CostaCX](https://costacx.com), with [three.js](https://threejs.org).

MIT licensed. See [NOTICE](NOTICE.md) for three.js, the font and the CostaCX brand.

## ¿Hablas español?

<p align="center"><a href="https://skillshubmcp.com/skill/videos/"><img src="https://raw.githubusercontent.com/costacx/claymation/main/media/skillshub-videos-es.jpg" width="800" alt="SkillsHub MCP: skills de Claude para hacer vídeos. Estilos, skills y herramientas para crear, animar y editar"></a></p>

<p align="center"><b>¿Buscas muchos más estilos?</b> Entra en <a href="https://skillshubmcp.com/skill/videos/">SkillsHub MCP</a>: estilos visuales, skills y herramientas para crear, animar y editar vídeos con Claude, cada uno con su ficha.</p>
