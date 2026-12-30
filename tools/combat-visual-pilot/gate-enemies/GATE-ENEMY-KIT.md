# Gate-enemy kit expansion (D-21 / D-23, 30 December 2026)

This is **experimental animation-ready artwork, not shipped or registered art**. It follows P3's actual gray stone/bone grunt creature direction and leaves that source unchanged. The five base enemy kinds already defined in `SVK` now have two self-consistent painted diagonal views each. No named bosses, player companions, gifts, or gate icons were generated. No extra credits purchased and no changes to simulation.

## Reuse and art direction

- Source A (12 components): a narrow tawny fast runner with swept skull ridge; a heavy slate-purple brute with oversized shoulders; a gray-green amphibian spitter with bright throat sac.
- Source B (12 components): rust-red dash runner with swept-back horns; dark purple crystal-crested elite; thick replacement arms and legs for the brute. Each head and torso has a front and rear view. Original generated transparent atlases and exact prompts kept here.
- Fast/spit/dash re-use P3's original articulated grunt limb segments, tinted to match their bodies; the brute uses new heavy claws and legs. The elite reuses these heavy limbs with a violet tint as well as a unique crystal skull/torso. Torso includes its own waistcloth, avoiding double cloth overlays. Body anchors and parts are explicit in `rig-gate-enemies.py`, not independently handpainted animation frames.
- All clips share the original stable planted-foot anchor (80,116 of 160; runtime compact draw offset remains 116/160). Opposite diagonals mirror. No baked particle, projectile, warning, damage number, or hit radius.

## Proposed read-only renderer mapping

The actual kinds and radii derive from `www/surv.js`; retain existing native hit geometry, telegraph/warning layers, status flash and slow tint, health bars, and elite outline.

| Existing kind | SVK.r | Visual silhouette | Suggested sprite cell world size | Walk clip rate |
|---|---:|---|---:|---:|
| fast | 8 | narrow ochre-gold swept skull, lanky legs | 54 | 17 fps |
| brute | 19 | heavy plated purple-gray shoulders, blunt head and claws | 108 | 7 fps |
| spit | 11 | toothless green throat sac and abdomen; head lifts on casting | 72 | 10 fps |
| dash | 13 | red horn runner, clear crouch and lunge | 84 | 14 fps |
| elite | 26 | towering violet crystal crest, dark heavy limbs | 132 | 9 fps |

These are visual cell sizes, not new world collision radii. Preserve colorblind-readable size/silhouette distinctions and the existing status/telegraph cues. In the compact sheets `<kind>-<front|rear>.png`, all cells are 96×96 and four columns:
- frame 0–7 idle, 8–19 walk, 20–31 attack (384×768 RGBA per view).
- dash only: 32–39 windup (384×960 RGBA per view).
- Contact foes can select attack from existing `hitT` timer; for spit use the existing post-release `cd` (it resets to 2.6 when the actual projectile is emitted; the attack animation plays after that event, not an earlier damage prediction). Retain the real projectile.
- Dash uses actual `st===2` and decreasing `dt` from .7 for windup; st===1 and decreasing dt from .5 for lunge. Retain the true red line warning and status ring unchanged. No draw call advances clocks, enemies, randomness or damage.
- For elite, keep actual health/status outline even when art paints successfully. Missing or pending art must leave the existing glyph.

## Verification and reproduction

336 total 160px rig frames (320 shared idle/walk/attack + 16 dash windup) packed into 10 compact sheets; 234 unique 160px bitmaps across symmetric phases. Looped breathing/stride and in/out recovery intentionally repeat some frames, not a claim of all unique artwork. All 336 96px cells were re-decoded as RGBA, have visible painted interior, and no nontransparent edge over alpha 2; 1080–2193 pixels of meaningful alpha per cell. All front/rear idle, walk and attack frames visually reviewed in `gate-enemy-motion-inspection.jpg`; scale comparisons in `gate-enemy-size-inspection.jpg`, and actual existing floor contrast in `gate-enemies-floor-inspection.jpg`. Silent `gate-enemy-atlas-preview.mp4` (4.8 s, 960×480) demonstrates the five motions and dash windup. This is a draw-only preview, not actual in-game combat footage or phone FPS.

`python tools/combat-visual-pilot/gate-enemies/rig-gate-enemies.py` reproduces the compact atlas and inspection galleries from both new source atlases and the existing parent `gate-grunt-source.png` (Pillow, NumPy, scipy). Optional `--individual` also exports all 160px action strips into `action-strips/`; omitted from Git to avoid storing duplicate resolutions. The original source sheets are sufficient to rebuild them. `python tools/combat-visual-pilot/gate-enemies/preview-gate-enemies.py` builds the preview using the existing parent floor tile (Pillow and ffmpeg).

The unmodified game still uses its glyphs. The separate default-off renderer integration can copy the compact sheets and use the exact mapping above, test render-only state snapshots, native warning/projectile geometry and elite HUD, and keep fallback until loaded. Named boss art and mobile performance remain open.
