# Layered portrait alignment pilot

This is deliberately a small test, not the complete editor asset library. All 13 individual parts and `preview.png` are transparent 512 × 512 RGBA PNGs. Nose and lips were delivered separately so both can be swapped independently.

## Composition order (bottom to top)

1. `hb/long.png` or `hb/ponytail.png`
2. `face/oval.png`
3. `fit/tunic.png` or `fit/armor.png`
4. `eyes/sharp.png` or `eyes/round.png`
5. `brow/straight.png`
6. `nose/line.png`
7. `lips/neutral.png`
8. `hf/short.png`, `hf/fringe.png`, or `hf/swept.png`

Draw every layer at (0,0) on the same square canvas; do not independently fit transparent images to their visible bounds. The face is fitted to skull top y=95 and chin y=345; both iris-centre targets are (206,230) and (306,230). The eye sprites were independently aligned against these anchors using the master reference.

`preview.png` is the actual alpha-composite of long back hair, oval face, tunic, sharp eyes, straight brows, line nose, neutral lips and short front hair. It is not a separate generated portrait.

All 24 combinations of the provided eye, hair and outfit alternatives were composited and inspected, and all parts have verified RGBA dimensions and transparency. This tests static alignment only, not the in-game renderer or colour-tinting. Hair, skin, brows, nose and lips are grayscale; the clothing and eyes retain subtle warm shading. Selective tint masks would be useful for the next iteration to preserve leather, metal and sclera while recolouring the cloth and irises. No rendering code was changed.