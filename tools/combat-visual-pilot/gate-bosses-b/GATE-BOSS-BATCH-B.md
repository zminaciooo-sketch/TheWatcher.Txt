# Four more named gate-lord boss models — batch B (D-21 / D-23, 30 December 2026)

**Animation-ready test-only artwork, not shipped or registered portrait/skill/static boss icon slots.** Names are the existing exact entries of `MON` and `SIG_MON` from `www/data.js` / `www/sigs.js`; no gameplay or actual attack timing is authored here.

| Exact MON name | Type in MON | Existing SIG_MON key | Painted body | Suggested world-cell size |
|---|---|---|---|---:|
| Rust Paladin | golem | `oathiron` | corroded plate sentinel, thorn visor crown, battered sun-emblem breastplate, heavy rust-tinted claws | 198 |
| Ash Hound | beast | `toground` | low charcoal wolf body, embers in bark/stone cracks, four articulated paws, bushy ash tail | 205 |
| Drowned Choir | wraith | `lastverse` | three luminous teal faces under seaweed hoods, bell-hung flowing robe, spectral arms | 200 |
| Lantern Eater | wraith | `lightsout` | smoky hood and ember eyes, charcoal robe, carried extinguished bronze lantern | 200 |

Eight front (southeast)/rear (northeast) directional sheets, opposite diagonals mirror. Same exact boss A 160px cells, 4 columns, 640×1280 RGBA; frame 0–7 idle, 8–19 walk/hover, 20–31 attack/cast. Same planted ground anchor (80,116 of 160). World sizes are visual only and preserve SVK boss 44 radius. All other unsupported bosses stay native glyphs until exact match and asset readiness.

- Source A (4×4 alpha atlas): original Rust Paladin head/armor plus 12 Ash Hound modular painted parts. Paladin reuses heavy limb art from basic enemy kit B with warm rust tint; unlike the Warden's grille, torso has a faded sun and circular plate. Ash Hound uses the previous quadruped articulation logic but new low wolf profile, four new independently posed legs, and tail.
- Source B (4×4 alpha atlas): unique head+robe and near/far arms for both wraiths per view. The pale translucent source matte was isolated by alpha/luminance/saturation masks before connected-component extraction; the final glow is limited to spectral silhouette. The new shared floating wraith rig uses gentle hover and cast flourish while preserving a stable ground anchor. Lantern Eater's lantern is held in its painted arm, not a projectile or a warning.
- Rust Paladin has an arm-lift/ground-slam illustrative cast, Ash Hound a pounce, Drowned Choir spreads spectral arms, Lantern Eater raises its carried lantern. These are visual poses, not authoritative skill effects. Their exact native signature skills remain `Oath of Iron` (quake), `Run to Ground` (blink), `The Last Verse` (spiral), `Lights Out` (rain).
- The actual boss opening deadline `e.oa` is not a universal damage moment. Real projectiles, dash, telegraph nodes, signature pattern, health bars, outlines and status effects remain driven by the existing game state and must retain native visibility. Exact identity rule: `e.k==='boss' && !e.duel && !SV.deep`, `String(e.n).replace(/^Gate Lord: /,'')` equals an exact named boss above and expected `e.sig` when available. Do not assign boss art to ordinary troop m2 or m4; the field work is a separate roster/fallback.

## Verification

256 frames (4 exact gate lords × 2 views × [8 idle,12 walk,12 attack]), 196 globally distinct decoded 160px bitmaps (symmetric cycles repeat intentionally). Eight 640×1280 RGBA sheets decoded and visually reviewed. All 256 cells have alpha-zero borders and meaningful visible alpha >2 area 4102–6383 pixels. Front/rear poses inspected in `gate-boss-b-motion-inspection.jpg`, scale and visual contrast on actual prior slate floor in `gate-boss-b-floor-inspection.jpg`. Silent `gate-boss-b-atlas-preview.mp4`: 4.8 s, 960×560, draw-only proof, not game play or mobile FPS. No game state, shipped manifest, or art-slot report changed in this stage. No additional credits purchased.

Reproduce from repository root with `python tools/combat-visual-pilot/gate-bosses-b/rig-gate-bosses-b.py` (Pillow, NumPy, scipy) and `python tools/combat-visual-pilot/gate-bosses-b/preview-gate-bosses-b.py` (Pillow, ffmpeg). Existing relative inputs `../gate-enemies/gate-enemy-kit-b.png` and `../gate-floor/floor-tile.png` required. Both new original atlases, exact built-in prompts, articulation scripts and QA retained under tools.
