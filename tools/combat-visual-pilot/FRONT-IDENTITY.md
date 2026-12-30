# D-21: Named hero fringe and head-accessory proof

Adds named actor customization to the existing shared 2D rig. Every exact `LOOK.hf` option (short, messy, sidepart, curtain, fringe, swept, spiky, slick, hime, buzz, bald) is represented. Both portrait sex sets use existing layered alpha artwork. Bald uses the per-frame old-hair mask to replace hair with shaded scalp and suppresses back length, matching the portrait editor. Rear hairstyles use only the external crown/crest of the existing portrait art over the original tinted rear base; they are not new dedicated rear hairstyle art. Existing back-hair lengths remain intact on all non-bald styles.

All six exact face accessory IDs are reused for the front view (glasses, monocle, eyepatch, blindfold, mask, earring). They do not appear on the rear. All nine headwear IDs are reused on front; rear supports the eight with credible rear silhouettes (circlet omitted). The rear hood gets a continuous shaded fabric back so the front opening is not mirrored. Small accessories are naturally tiny at native battle scale; they are not intended to read as portrait-resolution details. Hats and ornaments retain the existing portrait source colours; only hair and scalp use actor colour here. Source art is unchanged. No new generations.

Composition uses the existing 44-frame head mask bounds, per-frame clipping, the same native weapon atlas, and the same LRU cap/rate limit. Cache keys encode available exact hair/ornament sources; pending image loads fall back naturally and are refreshed once present. All 17 existing weapon-family identity atlases share the same 96px grid. The existing outfit composition remains independent; if merging outfit routing, keep the same cache key additions and compose fringe before the back-hair layer, ornaments after it. No simulation, weapon choice, or hitbox code changes.

## Proof

From the repository root with Playwright and Chromium available:

```
CHROMIUM=/tmp/chromium node tools/combat-visual-pilot/prove-front-identity.js
python tools/combat-visual-pilot/make-front-identity-inspection.py
```

The scripts render actual gate game state for 22 front/rear hairstyle combinations, 34 ornament combinations and opposite-sex companion examples. Pixel QA compares head and lower-body crops and explicitly verifies appropriate rear omissions. The JSON includes cache usage, native simulation state equality during repeated rendering and actual requested artwork IDs. The three committed galleries are crops of actual rendered game screenshots enlarged nearest-neighbor for inspection. `front-proof-crops/` is generated intermediate evidence and need not be committed.
