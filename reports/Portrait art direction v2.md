# Portrait art direction — master study v2 (proposed)

The layered portrait pilot established technical feasibility. It should not be used as the final anatomy model. This study proposes a mature semi-realistic webcomic portrait to match the project's existing troop cards; it is not a new game asset set.

## Research

- Stan Prokopenko, [How to Draw the Head — Front View](https://www.proko.com/course-lesson/how-to-draw-the-head-front-view): construct a cranial ball with flattened side planes, establish the centerline and the jaw independently, and place hairline, brow, nose and chin in roughly equal facial thirds. In front view, the ears approximately span the brow–nose interval.
- [Drawing Faces in Different Angles](https://tips.clip-studio.com/en-us/articles/7494), Clip Studio Tips: eyes approximately central vertically, with about one eye width between them; the mouth sits somewhat above halfway from the base of the nose to the chin. These are construction starting points and vary across individuals.
- Clip Studio Official / Yatomi, [Drawing Male Characters: Face, Hair, Body](https://tips.clip-studio.com/en-us/articles/1597): an adult masculine design can be communicated through stronger jaw planes and eyebrow shape, neck and trapezius anatomy, not exaggerated eye or forehead size.
- SIENNAMI, [Work Like a Real Webtoon Studio](https://tips.clip-studio.com/en-us/articles/11512): use aligned character sheets and reusable feature assets; establish a consistent face and palette before extracting parts.
- [How to draw anime-styled portraits](https://tips.clip-studio.com/en-us/articles/4035): anime styling can preserve the Loomis structure while simplifying individual features and wrapping them around head volume.

## Design brief

Keep the dark fantasy troop cards' crisp silhouettes, angular shadow shapes, subtle texture, subdued leather/burgundy/iron palette, and restrained anatomy. Keep human adult proportions rather than large anime eyes or a pointed chin. Do not copy any existing webtoon character. The front-view orthographic pose is a mechanical compatibility requirement, not a general illustration rule.

### Intended coordinate targets (512 × 512)

These are proposed art-direction targets, not a claim that every generated pixel aligns or that one set of proportions is universal.

| Landmark | Original pilot guide | Study targets |
| --- | --- | --- |
| center | x256 | x256 |
| skull top (not hair) | y95 | y90–95 |
| pupil centers | (206,230), (306,230) | (216,220), (296,220) |
| eyes | unspecified | width 42–45 each, near one eye-width apart |
| brow | unspecified | y203 |
| hairline | unspecified | approx y137 (varies by style) |
| nose base | unspecified | y275–280 |
| mouth seam | unspecified | y307–310 |
| chin | y345 | y345 |
| ears | unspecified | approx y203–280 |
| neck and shoulders | shoulders off bottom | strong jaw-to-neck transition, collar y375–390; shoulders broaden toward y420 |
| crop safe range | x37…474 | unchanged |

## Production rule

Keep the v1 active layers and its tested guide intact until the refined master is approved. After approval, trace the actual master landmarks, then isolate the face, hair, eye/iris, brow, nose/lips, and outfit/cloth masks on the same canvas. All variants must use the chosen anchor standard. Verify exact alignment and tint behavior with parts.js before replacing the current pilot. A standalone illustration is not proof of layer compatibility.

## Master v2 visual check

The new master was drawn as one continuous illustration, using the original pilot for continuity and two existing troop cards as the project's art-direction references. It was resized to 512 × 512 and shifted down by 26 px to register the chin with the previous canvas. No face-warp, feature cutout, or change to active game layers was made.

Approximate measured image landmarks (visual inspection, ±3–5 px; hidden skull/hairline are estimates):

| Landmark | Master v2 |
|---|---|
| hair silhouette | y51 |
| pupils | left (218,224), right (297,224) |
| eyebrows | y208 |
| nose base | y274 |
| lip seam | y298 |
| chin | y345 |
| ears | visible from ~y220 to y280 |
| face width | ~170–184 px excluding ears, depending on height |
| collar | ~y365–404 |

The lip seam is intentionally slightly higher than the initial target: this follows the common placement above halfway down the nose-to-chin section. The revised pupil distance is 79 px versus 100 px in the old guide. The narrowed spacing, realistic eye scale, larger jaw planes, defined neck musculature and consistent shading improve the mature appearance. The style is more detailed and has more contrast than the pilot. Some forehead/ear anchors are partially hidden by hair, and hair strands and cloth texture still need a clean tint-compatible extraction test.

The proposed master is `www/art/part/preview.png`; it is a standalone concept, not a composited layer render. The original verified flat composite is retained at `tools/portrait-pilot-v1.png`. The current `tools/part-guide.png` stays in effect for the still-active v1 layers.
