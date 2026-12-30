# Four more named gate-lord boss models — batch C (D-21 / D-23, 30 December 2026)

**Animation-ready test-only artwork, not shipped or registered portrait/skill/static boss icon slots.** Names are the existing exact entries of `MON` and `SIG_MON` from `www/data.js` / `www/sigs.js`; no gameplay or actual attack timing is authored here.

| Exact MON name | Type in MON | Existing SIG_MON key | Painted body | Suggested world-cell size |
|---|---|---|---|---:|
| Mirror Fiend | demon | `secondself` | tall slender faceted black/silver/violet demon and sharp split mirror mask | 198 |
| Carrion Saint | demon | `flies` | tarnished spiked halo, hooded insectoid face, torn priest robe, green chitin claws | 200 |
| Night Gardener | wraith | `planting` | green leaf mask, root tendrils, thorny vines and dark seed pods | 200 |
| Marrow Colossus | golem | `footfall` | enormous pale ivory ribbed shell, thick plated bone limbs, blunt skull with amber eye | 220 |

Eight front (southeast)/rear (northeast) directional sheets, opposite diagonals mirror. Same exact boss A 160px cells, 4 columns, 640×1280 RGBA; frame 0–7 idle, 8–19 walk/hover, 20–31 attack/cast. Same planted ground anchor (80,116 of 160). World sizes are visual only and preserve SVK boss 44 radius. All other unsupported bosses stay native glyphs until exact match and asset readiness.

- One original 4×4 alpha atlas painted 16 unique head+torso components and reused all earlier limb art. Extractor measures real alpha gutters [0,272,628,891,1254] instead of cutting through neck sockets on nominal row boundaries.
- Mirror Fiend uses P3 grunt limb segments tinted silver-violet, streamlined body and illustrative feint strike. It is not the elite's heavy shoulder/crystal body. No phantom clone is prepainted.
- Saint and Gardener use the new floating body rig from batch B with separately colored reused Choir arms and Lantern Eater non-lantern claw art respectively. Distinct saint bronze halo/green hands and Gardener thorn/root robe. Saint opens hands, Gardener reaches downward. No baked fly/projectile/mines.
- Colossus uses prior heavy brute limbs remapped from violet to pale ivory/brown, unique giant head/body, and two staggered foot-lift poses. Art does not predict actual second quake timing.
- Native signature skills remain `Second Self` (blink2), `Benediction of Flies` (drain), `Planting Season` (mines), `Footfall` (quake2). The actual boss opening deadline `e.oa` is not a universal damage moment. Real projectiles, dash, telegraph nodes, signature pattern, health bars, outlines and status effects remain driven by existing game state and must retain native visibility. Exact identity rule: `e.k==='boss' && !e.duel && !SV.deep`, `String(e.n).replace(/^Gate Lord: /,'')` equals an exact named boss above and expected `e.sig` when available. Do not assign by broad creature type.

## Verification

256 frames (4 exact gate lords × 2 views × [8 idle,12 walk,12 attack]), 196 globally distinct decoded 160px bitmaps (symmetric cycles repeat intentionally). Eight 640×1280 RGBA sheets decoded and visually reviewed. All 256 cells have alpha-zero borders and meaningful visible alpha >2 area 3733–6171 pixels. Front/rear poses inspected in `gate-boss-c-motion-inspection.jpg`, scale and visual contrast on actual prior slate floor in `gate-boss-c-floor-inspection.jpg`. Silent `gate-boss-c-atlas-preview.mp4`: 4.8 s, 960×560, draw-only proof, not game play or mobile FPS. No game state, shipped manifest, or art-slot report changed in this stage. No additional credits purchased.

Reproduce from repository root with `python tools/combat-visual-pilot/gate-bosses-c/rig-gate-bosses-c.py` (Pillow, NumPy, scipy) and `python tools/combat-visual-pilot/gate-bosses-c/preview-gate-bosses-c.py` (Pillow, ffmpeg). Existing relative inputs `../gate-grunt-source.png`, `../gate-enemies/gate-enemy-kit-b.png`, `../gate-bosses-b/drowned-choir-lantern-eater-source.png` and `../gate-floor/floor-tile.png` required. Original atlas, exact built-in prompts, articulation scripts and QA retained under tools.
