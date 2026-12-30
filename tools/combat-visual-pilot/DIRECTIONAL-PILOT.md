# Directional rig pilot, 30 December (main / director cycle 26)

D-21, D-22, D-23. This is a self-contained, **test-only** art/animation batch, not a released renderer. The original source, pilot, and clips remain unchanged. The new atlas is a true elevated three-quarter rear view of the same original knight; horizontal reflection makes the opposite side. Both body kits share skeleton timing. Red cloth tint is more conservative than the first test, and gold/metal receive less colour bleed. The rear shield uses back straps, not the shield's painted front.

## Files
- `knight-rear-source.png`: built-in imagegen 4×4 RGBA original (reference: `knight-rig-source.png`), rear head, torso, cape, eight limb parts, sword, shield, helmet, sash. The generator returned translucent grey matte instead of zero alpha, so `rig-directional.py` extracts high-alpha component masks and remaps only edge alpha, eliminating visible grey background.
- `rig-directional.py`: two-anchor cutout rig, shared 12-frame idle, 16-frame walk and 16-frame attack per kit and direction. Smoothstep attack transitions and alternate lift/stride; fixed foot anchor. Revised sword extent avoids outer-cell clipping. Front SE and rear NE projection; same animation timing; opposite views mirror.
- `directional-{front,rear}-{red,blue}-{idle,walk,attack}.png`: 12 transparent sheets at 160×160 cells, 4 columns. Total 176 frames.
- `verify-directional-atlases.py`: all 176 cells decode, nonempty alpha, no opaque pixels touching any cell edge.
- `directional-rig-inspection.jpg`: matching kit/facing comparison, visually reviewed.
- `prove-directional.js`: Playwright on the real main engine; battle painter replaced in memory. Gate local test server replaces *only* the old player glyph in its render section, preserving simulation, enemies, telegraphs, and existing attack effects.
- `actual-battle-directional.jpg`, `actual-battle-directional-2.jpg`: actual simulation at 100+1 per side, two real orientations, all ten squads per team; HUD already comes from main.
- `actual-gate-hero-rear.jpg`, `actual-gate-hero-front.jpg`, `actual-gate-hero-attack.jpg`, `actual-gate-hero-directional.mp4`: actual gate proof, not a scene mockup. Player moves through real simulation, body turns, and a nearby real enemy triggers Longsword's arc.
- `directional-test-result.json`: raw test measurements.

## Run
From repository root, `python tools/combat-visual-pilot/rig-directional.py && python tools/combat-visual-pilot/verify-directional-atlases.py` (Pillow, NumPy, scipy). `CHROMIUM=/path/to/chromium node tools/combat-visual-pilot/prove-directional.js` needs Playwright and local Chromium. Optional RECORD=1 saves 48 frames for video; convert with ffmpeg at 15 fps. No shipping assets, manifests, caches, or gameplay files touched.

## Results / caveats
- All 176 transparent atlas frames have clean cell borders and stable frame dimensions; no image clipping found in final QA.
- 202 actors, squads [10,10], actual battle reached contact, 180 unchanged draw-only simulation snapshots, both front and rear rendered; no JS errors. Latest headless Canvas draw-submission median 1.0 ms / p95 1.7 ms; not total frame time/Android measurement.
- Actual gate, 7 active enemies, 120 unchanged draw-only snapshots. Longsword attack produced its real radius-112 arc against a nearby enemy (fixture uses existing svSpawn). Front/rear screenshots and 3.2-second clip.
- Still needs real phone performance/legibility, independent exact left/right gear handedness (mirror currently swaps them), additional weapon motions and creature/dungeon art. Gate hero only: original circles for monsters and existing ground/glyphs remain. Attack visuals respond to real FX, but anticipation/recovery timing is provisional; no changes to attack/damage timing. Fixed practice battle zoom, not final camera/tap integration. No general character customization mapping yet.
- Do not interpret the experimental image sheets as 12 shipped registered artwork slots. The 117 new skill/item slots are a separate batch.

Generation prompt: "Create an exact matching NORTH EAST-facing (three-quarter rear facing upper right, looking away from viewer) version of this original game character cutout atlas. Camera elevated downward by 40 degrees... EXACT same knight with dark brown tousled hair, steel armor and muted crimson cape with subtle gold ornament... strictly square 4 columns by 4 rows grid of 16 equal-sized invisible cells ... row 1 assembled rear reference, rear head, back torso, cape; row 2 two upper arms and two forearms; row 3 two upper legs and two greaves; row 4 sword, back of shield, rear helmet, sash. Alpha transparency; no painted environment, UI, border, letters." Built-in generator, no extra credits purchased.
