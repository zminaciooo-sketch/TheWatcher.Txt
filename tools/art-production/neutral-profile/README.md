# D-50: neutral v2 portrait pack

Cycle 242, owner D-50. Third full `part/v2/n/` profile at the exact 147 m/f file names. 29 newly painted plates (5 faces, 5 eye pairs + their 5 separate iris masks, 7 distinct garments + 7 cloth masks) from three built-in ImageGen sheets; 118 reusable identity-independent files are byte-identical aliases from approved v2 m/f layers, including the complete wearable kit. All 147 images RGBA 512×512, transparent. 7,170,097 runtime bytes; reused content references existing Git blobs, not duplicate generated originals. Every new PNG has a distinct SHA256 and all tint masks are grayscale; no cyan guide residue on opaque pixels.

Source lossless WebP (exact original visible pixels):
- face-source.webp: 71c5cc6606d9ec25002ef0a6ab401950a32ec7a6d536db752c320b0ffb42d578
- eyes-source.webp: 3b5a26c8816b5eb801250012ca55b9d3249eb83997cbcb3ef32b86800ed5deb2
- fit-source.webp: 39f1587f0fa8702b1e3015294ab821a2cde0c490cd71dcd70b9f42d591b0cbec

Exact prompts in prompts.json. Reference assets were existing v2 male/female face oval and master guide; batch1 eye sheet; batch2 robe/coat and cloak/rags/gown sources. Reproduce in a clean output directory from this directory, with Pillow, NumPy, SciPy (use checkout's `www/art/part/v2` as base):

```bash
python face_extract.py face-source.webp /path/to/checkout/www/art/part/v2 /path/to/new/n
python eyes_extract.py eyes-source.webp /path/to/new/n
python fit_extract.py fit-source.webp /path/to/checkout/www/art/part/v2 /path/to/new/n
python reuse.py /path/to/checkout/www/art/part/v2 /path/to/new/n reuse.json
```

Pilot verified new face and eye plates with compatible approved wardrobe, then added 7 unique neutral garments and corrected the bottom-edge shoulder coverage. Face plate anchors (217/297,224 eye sockets; nose y277, mouth y299, chin y345) follow existing common v2 renderer contract; raw source resampled to stable shared head / neck / shoulder geometry. Cloth/iris masks split from distinct cyan guides; no fixed skin, hair, cloth or iris palette imposed. The shared gear/hair/accent layers are intentional reuse, not generated duplicates. `file-audit.json` records exact new file hashes and shared source hashes.

Native compositor review using cycle 242 `9891e7b`: isolated browser server substituted neutral PNGs for the existing m/f asset requests (no game script or playtest edits, no persisted gameplay changes). Its manifest simultaneously included the true n paths, and native partChoose was called on n path for each case. The unchanged native partFace compositor built the portraits using the same v2 geometry and real renderer tints/warp; source alias is test-only until director switches pack. Three generated worlds × nine named neutral people (27 samples, including staged late arrivals) and 35 synthetic face/outfit combinations: 62/62 exact, rendered, zero page errors. Additional staged equipment set: 24 exact simultaneous weapon/armour/trinket combinations covering all 24 weapon, 17 worn-armour and 19 trinket keys (9 named portraits also shown in gear test); 33/33 drawn, zero errors. All samples reviewed visually; hair, headwear, varied skin, marks, eyes and gear retain actual compositor options. Screenshot contact sheets and reports in this folder. This is native compositor proof on browser, not a claim that n is already selected in production or that Android was physically verified.

Director: route sex n to v2/n/ first and retain fallback as appropriate; update the cache name when wiring. No renderer or gameplay scripts modified by Dot. Once routed, independently verify nine actual named people in the production native partFace path. Future changes to existing canonical m/f keys require matching n filename (report generator tracks that).
