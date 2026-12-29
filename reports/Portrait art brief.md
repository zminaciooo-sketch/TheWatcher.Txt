# Portrait art brief: next pictures

For whoever draws the layers. Rules for the files are in `ART.md`. Do the batches in order and stop after batch 1 for a look at
`node tools/portrait-gallery.js`.

## What the game now does by itself

- Colours skin, hair, brows and irises, with real shadows and highlights. Do not redraw existing layers to fix dark skin, black hair or bright eyes.
- Shifts each person's eye spacing, brow height, nose length, mouth, jaw and chin slightly. Do not draw small variations of one face.

## Rules for every picture

- 512 x 512, transparent, front view, lit from the upper left, same linework weight as the v2 set.
- Centre x 257, pupils (217,224) and (297,224), nose base y 277, mouth y 299, chin y 345, neck and ears where the oval plate has them. Ears, hairline and neck must match the oval plate exactly, because hair and outfits are cut to it.
- Skin and hair: neutral grey, mid-tone about #c8c8c8, from dark linework to clean highlights. No paper grain or speckle.
- Files go in `www/art/part/v2/m/<type>/` and `www/art/part/v2/f/<type>/`. Run `node tools/art-manifest.js` afterwards.

## Batch 1: faces and eyes (24 pictures)

Draw each as a different person, not the oval face reshaped. Change the cheekbones, nose bridge, jaw angle and lip shading.

| File, for m and f | Character |
| --- | --- |
| `face/sharp.png` | lean, high cheekbones, narrow bridge, pointed chin |
| `face/round.png` | soft full cheeks, short chin, broad nose |
| `face/square.png` | heavy flat jaw, wide chin, strong brow bone |
| `face/long.png` | long mid-face, hollow cheeks, long straight nose |
| `eyes/round.png` + `round.tint.png` | open, large iris, visible upper lid |
| `eyes/droopy.png` + tint | outer corners low, heavy lids, tired |
| `eyes/narrow.png` + tint | thin, long, little iris showing |
| `eyes/wide.png` + tint | very open, white visible under the iris |

## Batch 2: outfits (10 pictures with 10 cloth tints)

`robe`, `coat`, `cloak`, `rags`, `gown`, for m and f. 8 of the 12 classes wear one of the first four; without them mages, priests, nobles and
farmers appear in a tunic or armour. The neck opening must match the tunic's.

## Batch 3: hair with different outlines

Each must be recognisable as a black silhouette. The current two front styles share about 75% of their outline.

- Front, men first: `buzz`, `slick`, `spiky`, `sidepart`. Women first: `fringe`, `hime`, `sidepart`.
- Back: `bob`, `ponytail`, `braid`, `bun`, `mane`. Keep clear of the face so the front hair decides the look.

## Batch 4: the rest

Brows `arched`, `thick`, `thin`, `slashed`; noses `button`, `hook`; beards; elf ears; marks; accessories; headwear.
The default "exact" setting only shows an illustrated portrait when every part has a picture, so coverage stays low until this batch.
