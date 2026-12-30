# D-21: named combat identity proof (palette first)

The approved generic 2D rig now has an optional, renderer-only identity layer for real characters. It reads actual `S.chars[u.id].look` in field battles (only actors flagged `hero`) and `me().look` in gates, uses `look.skin`, `look.hair` (including existing age-greying), and `look.fitc` or the character's faction colour. No simulation input changes. The same source weapon family, direction, timing, ground anchor and equipment-class choice are retained. The generic troop atlases remain completely unchanged. Named fighters deliberately use the uncovered-head red-base art with their own cloth colour; this is a visual palette proof, not an equipment geometry simulation.

## Implementation

- 34 RGB masks, 17 existing humanoid families × front/rear, 44 frames each (1496 total). Red=skin, green=hair, blue=cloth. Derived from the original rig's semantic part transforms and visible draw order. Foreground equipment occludes masks; direct bowstring, projectile glint and whip chain draw calls are black mask coverage. No new generation/credits or duplicate base art. Current source skin mask covers the exposed face/neck; hands are covered by existing rig gloves.
- `rig-identity-masks.py` rebuilds all masks from current published rig source. `verify-identity-masks.py` verifies size/material presence for all 1496 mask frames and produces a representative palette comparison.
- Tinted atlas is computed once per family/direction/skin/hair/cloth combination. Bounded LRU (20 × 384×1056, approximately 32 MB decoded RGBA, plus original ART cache); a 36 ms minimum gap between new builds keeps first-load rendering bounded. Cache hits draw without readback or recolour. Missing/unloaded masks or invalid look fields fall back to existing art. Runtime remains opt-in via existing `combat2d` setting. Regenerate `www/art/manifest.json` to list masks (existing offline service-worker policy caches manifest-listed assets; bump its version for rollout).

## Validation

`CHROMIUM=/tmp/chromium node tools/combat-visual-pilot/prove-hero-identity.js` opens the actual game, new save, named player with edited look and real named Aldric Vael with stored appearance. The real field actor IDs, palette inputs, sprites and native movement are verified. In the final run both heroes moved in four native simulation seconds (~150 and 36 world units), all eight actors illustrated after lazy load, repeated draws hit cache without additional builds or simulation mutations. The actual gate equipped Longsword retained its native attack arc and 12/12 subsequent draws hit cached identity art with no simulation mutation. No page errors. Screenshots and machine-readable test results are alongside this document.

## Next

Hair style, beard/face accessories, distinct gender/body geometry and actual outfit silhouettes are **not** claimed complete by this proof. User-approved shared motion skeleton remains the path to those reusable layers. Gate companions continue to use existing legacy render and should receive character identity treatment in a later dedicated task once their actor/equipment mapping is verified. Full visual identity must still cover hair shape and clothing/armor variants; no extra AI image generation was required for this palette milestone.
