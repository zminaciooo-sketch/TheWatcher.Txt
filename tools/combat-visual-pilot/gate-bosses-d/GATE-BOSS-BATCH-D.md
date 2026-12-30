# Final three named gate lords — batch D (D-21 / D-23, 30 December 2026)

**Animation-ready test-only artwork, not shipped or registered portrait/skill/static boss icon slots.** Names come from existing MON and SIG_MON entries. No gameplay or attack timing is authored here.

| Exact MON name | Type | Existing SIG_MON | Painted body | Suggested world-cell size |
|---|---|---|---|---:|
| Salt Wyrm | wyrm | brine | white salt-crusted serpent with broad spiky fins | 205 |
| Laughing Tide | wyrm | undertow | blue aqueous long-necked sea beast with open fang silhouette | 205 |
| Thousand-Eyed Toad | beast | everyeye | ochre mottled squat toad with numerous amber eyes | 218 |

Six directional front/rear sheets, opposite diagonals mirrored. Same 160px cells, four columns, 640×1280 RGBA; frame 0–7 idle, 8–19 walk/hover, 20–31 attack/cast. Stable anchor (80,116). World-cell sizes solely affect visuals, not SVK boss radius 44. Exact identity rule: e.k==='boss' && !e.duel && !SV.deep and String(e.n).replace(/^Gate Lord: /,'') equals exact names above, plus expected e.sig when available. Nonmatches use native fallback.

One generated 16-part image atlas includes unique serpent heads and coils and all toad front/rear head/torso/fore/hind segments. Serpents reuse the prior Glass Serpent tail, tinted by body palette, alpha-faded at the cut root and overlapped behind coils. Toad uses separate layered near/far legs from the same source, squat hop and crouch/cast. Native signature semantics remain Brine Furrow (cross), Undertow (pull), Every Eye Opens (volley); art does not predict actual damage or effect timing. Native warnings, projectiles, damage, HP and status remain visible and gameplay-driven.

## Verification

192 frames (three exact names × two views × 32), 156 distinct decoded frames; all six 640×1280 RGBA sheets decoded successfully. All 192 cells have zero-alpha borders and meaningful visible alpha >2 area 3421–5789 pixels. Front/rear poses inspected in gate-boss-d-motion-inspection.jpg; floor contrast in gate-boss-d-floor-inspection.jpg. Silent draw-only atlas preview MP4 is 4.8 s, 960×560. Not a game or mobile FPS test. No gameplay, manifest or art-slot changes. No credits purchased.

Run rig-gate-bosses-d.py (Pillow, NumPy, scipy) and preview-gate-bosses-d.py (Pillow, ffmpeg). Existing relative inputs ../gate-bosses/glass-serpent-source.png and ../gate-floor/floor-tile.png required. Original atlas, exact prompt, script and QA retained. All 14 current named MON bosses now have candidate art across batches A–D, 896 frames / 28 directional sheets; independent renderer integration remains separate.
