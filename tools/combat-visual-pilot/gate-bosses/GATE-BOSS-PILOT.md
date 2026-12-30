# Three actual gate-lord boss models — small pilot (D-21 / D-23, 30 December 2026)

**Animation-ready test-only art, not shipped or registered portrait/skill/static boss icon slots.** This pilot reads the current `MON` and `SIG_MON` from `www/data.js` / `www/sigs.js`: the three exact supported gate lord names correspond to the existing keys below. No new gameplay, hitbox, warning, damage timing, particle/projectile or skill is created. No other named boss is visually represented by these assets; retain the native glyph unless exact match and asset readiness are confirmed.

| Exact MON name | Type in MON | Existing SIG_MON key | Painted body | Suggested world-cell size |
|---|---|---|---|---:|
| Gate Warden | golem | `portcullis` | heavy iron-banded stone humanoid with a portcullis grille embedded in chest | 198 |
| Bonewood Stag | beast | `antler` | four independently animated hooved legs, ribbed bone/bark hide, broad ivory antlers | 210 |
| Glass Serpent | wyrm | `shatter` | pale violet/blue faceted glass coils, neck and tapered tail with continuous overlapping sockets | 205 |

Each type has distinct front (southeast) and rear (northeast) painted diagonal views; opposite sides mirror. 32 frames per view packed in a transparent 640×1280 sheet: 160px cells, 4 columns. Offsets idle 0–7, walk/slither 8–19, attack/cast 20–31. Same planted-foot/ground anchor as prior rig (80,116). **160px vs basic mob 96px** is intentional so a large named boss retains detail; renderer must select the correct cell size. Suggested cell sizes are purely visual and leave SVK boss radius 44 untouched.

## Reuse and art direction

- `gate-warden-stag-source.png`: original 4×4 alpha atlas generated in one call. Warden's head and torso are unique, reusing the newly drawn basic brute arms/legs with a rust tint. Stag's head, torso and all four separate legs are newly painted per direction, then reused for diagonal trot and antler dip/charge. No extra credits purchased.
- `glass-serpent-source.png`: newly painted six components (3 per direction: head/neck, S-coil body, tail). The body sockets share overlapping points across each animation; slight articulated sway and tail flex, head lunge. No phantom separate collision.
- `rig-gate-bosses.py`: two-anchor affine assembly, all painted body parts remain editable; render cycles programmatically. `gate-boss-prompts.json` preserves exact built-in prompts.
- Pose timing is an artwork-only generic loop. Current boss actions can set `b.oa` to an opening deadline (not a single universal damage time); `SIGP` schedules real projectile/line/circle effects in existing game state. Integration can choose an attack clip from **known actual attack state** without advancing any simulation clocks or claiming damage is timed to the illustrative sprite. Keep all existing boss health bars/outline/status tint and true warning geometry. For Bonewood Stag's Antler Rush, three charges remain those from SIGP charge3; art only dips the antlers. Glass Serpent's native cage rings and Warden's wall-with-gap remain the existing engine logic, not baked art.
- Exact matching suggestion: for `e.k==='boss'`, require `!e.duel && !SV.deep` and exact name `String(e.n).replace(/^Gate Lord: /,'')` mapping to expected `e.sig` (where available). Thus unsupported Gate Lords, duellists, the Heart of the Gate, named guardians and gods retain their current fallback. No cross-assignment based only on golem/beast/wyrm type.

## Verification

192 frames (3 exact gate lord IDs × 2 views × [8 idle,12 walk,12 attack]); 144 globally distinct bitmaps (symmetric cycles repeat intentionally). All 192 have been decoded as RGBA from exact 640×1280 atlases, alpha at all cell borders 0, visible area 3405–5482 alpha>2 pixels per 160px cell. All front/rear motion contacts and actual prior slate floor contrast reviewed. `gate-boss-atlas-preview.mp4`: 4.8 s, 960×560, silent draw-only animation proof. This does **not** show actual game combat, validate mobile FPS, or prove warning visibility in a real encounter—those require the renderer integration tests.

Reproduce from repository root with `python tools/combat-visual-pilot/gate-bosses/rig-gate-bosses.py` (Pillow, NumPy, scipy) and `python tools/combat-visual-pilot/gate-bosses/preview-gate-bosses.py` (Pillow, ffmpeg, existing slate floor). Existing relative inputs `../gate-enemies/gate-enemy-kit-b.png` and `../gate-floor/floor-tile.png` required. All outputs live under tools until tested and intentionally registered. No changes to www or gameplay from this stage.
