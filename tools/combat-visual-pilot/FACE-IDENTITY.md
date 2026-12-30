# D-21: Named hero facial customization, native 2D rig

No new generations. All exact IDs for `LOOK.face` (five), `LOOK.eyes` (five), `LOOK.brow` (five), `LOOK.mark` (nine including none), `LOOK.beard` (five including none), and `LOOK.ears` (three including human) are routed to existing male/female portrait plates when visible. Front faces use a tinted jaw/cheek crop of the canonical source plate, with a restrained face-type-dependent projection to strengthen the five different shapes at native sprite scale. The full portrait plate is never pasted into the head; neck/shoulder source art is excluded and the existing rig body/collar and original frame geometry are retained. Brows and beard use actor hair color; skin/elf ears use actor skin color, beast ears use hair color. Local opacity/scale amplification keeps tiny scar, freckles, rune, mole, tattoo and stubble plates from disappearing during reduction. Iris hue/heterochromia, exact lip shape and nose are not claimed here: the remaining eye area is only a few native pixels. The selected eye and brow shapes are represented by their exact source art but differences are intentionally subtle. Beard and ear silhouettes and stronger marks are more readable.

Composition order is scalp -> face/ears/marks/brows/eyes/beard -> front hair -> back hair -> accessories/headwear. That means fringe can naturally conceal marks or brow, a mask can conceal beard, and hood can conceal ears. Rear views show no face plate, eyes, brows, marks or beard. The existing source elf/beast ear silhouettes can remain visible; humans retain the generic ear geometry. This is a credible 96px identity projection rather than a true new angled face illustration. All external layers share the established mask anchor and clipping, cached per actual source/actor colors. It does not alter weapon selection, collision, simulation or gameplay.

## Reproduction

```
CHROMIUM=/tmp/chromium node tools/combat-visual-pilot/prove-face-identity.js
python tools/combat-visual-pilot/make-face-identity-inspection.py
```

Proof uses actual gate state, 64 front/rear view comparisons and two actual opposite-sex companion examples. Bald/neutral headwear isolates the facial features; the same renderer handles covered faces. Pixel QA asserts every visible nondefault choice changes the head region above a six-channel-value threshold, each omitted rear face option changes no head pixels, and lower-body crops have zero changed pixels. The native simulation state remains identical across repeated draws. Three enlarged nearest-neighbor galleries are real screenshots, not mockups. `face-proof-crops` is intermediate output and need not be committed.
