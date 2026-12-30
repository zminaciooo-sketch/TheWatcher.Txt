# Cycle 31: seven trade-town banners

Canonical director handoff c3d7ab8 adds optional town trade artwork slots. Checked actual www/towns.js: on a main town site sheet (tt==='' with existing sgo links), it requests artUrl('scene/town-'+t.trade) and swaps the existing leading scene only when loaded, so old town.jpg remains the fallback. No trade/site/tavern/sight gameplay changes in this stage. Existing ART.md contract: 1200×450 JPEG landscape, center-third focal details.

| Trade | File | Distinguishing visual |
| --- | --- | --- |
| smith | www/art/scene/town-smith.jpg | open fire, anvil, steel rack, smoky roofs |
| loom | www/art/scene/town-loom.jpg | loom and dyed cloth, riverside vats |
| charm | www/art/scene/town-charm.jpg | purple bead curtains and copper charms |
| grain | www/art/scene/town-grain.jpg | weighhouse, wheat, grain wagons |
| herb | www/art/scene/town-herb.jpg | medicinal plants hanging from houses, apothecary |
| salt | www/art/scene/town-salt.jpg | fish nets, sailing vessels, bright salt pans |
| book | www/art/scene/town-book.jpg | centered open scriptorium, copyists, book carrier |

All 7 distinct illustrations use existing town.jpg as visual style reference. Three and four bands generated in two original built-in imagegen source atlases; measured horizontal art boundaries exact at 480/960 and 384/768/1152. Because the first book town's central-third crop underemphasized manuscript making, a separate original 2048×768 banner was generated for that slot; the first atlas remains archived. Split/fit reproduces outputs with Pillow Lanczos resampling, quality 85 optimized progressive JPEG 4:2:0, no stretch. Three source strips are 1092×480 (trimmed to target aspect), three 1024×384 (mild 17.2% upscale), book 2048×768 downsampled. All source PNGs, prompts, crop definitions, full and center-third galleries and exact hashes included. No extra credits purchased.

Run python tools/art-production/town-scenes/split.py from repo root. All seven exact output files RGB 1200×450 decode successfully, unique SHA256, inspected full and central-third crop. No borders, inter-panel contamination, labels or watermarks. Runtime manifest regeneration, first-load/reopen and game tests belong to integration owner; no manifest/HANDOFF or gameplay modifications here.
