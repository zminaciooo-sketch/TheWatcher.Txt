# D-21: actual armour/appearance outfit kit mapping

Small reusable third body kit, no image generation or credits. Existing light traveller and heavy knight illustrations are now selected for real named fighters according to actual appearance/equipment, rather than always heavy by hero flag. A long cloth robe variant is derived from existing approved artwork: front collar/upper cloth from `part/v2/m/fit/robe.png` + `robe.tint.png`, rear cloth and lower skirt from the original levy cape folds, original light-kit arms/legs/head, original native weapons and joints. The skirt attaches to the existing torso axis from waist to hem and leaves boots and collision unchanged. This is a shared robe silhouette, not full exact inventory/sex-specific armour anatomy. The existing actual stored body-proportion proof still applies.

## Selection

Read the character's actual armor item (`S.p.eq` for player, `c.eq` for actual party members only), using the existing `itemBase`/`ARMFIT` portrait classification. This is a read-only lookup, avoiding `eqOf()`'s lazy NPC equipment initialisation. An equipped armour family takes precedence over `look.fit`; without armour, use the stored outfit style.

- Heavy: actual armor fit (Chainmail/Scale Coat/Plate/Brigandine/Lamellar) → existing heavy knight kit for sword/spear.
- Light: actual tunic/cloak fit (Gambeson/Leathers/Hide Armour/Shadow Wrap/Duelling Coat) or unequipped tunic/coat/cloak/rags → existing light traveller kit for sword/spear.
- Robe: Battle Robe/Pilgrim Coat or unequipped robe/gown → the new robe sword/spear/staff variants; field named caster, gate staff player and native blast companion use robe-staff when appropriate.

Other weapon silhouettes keep existing correct weapon art and prior body kit when the relevant alternate body is not present. No substitution of a different weapon family for visual convenience. Generic troop tiers/team kits stay exactly as before. Full armour geometry across every weapon and exact individual artifact/relic clothing are still open; do not claim finished by this bounded proof.

## Reusable assets

`rig-outfit-robe.py` reuses existing source art and common directional/ranged pose functions to generate 6 base atlases and 6 exact material masks, 3 native weapon families × 2 views × 44 poses = 264 frames. Existing skin/hair/cloth palette, back-hair overlay and bounded atlas-cache pipeline works unchanged. No new source art credits. `verify-robe-outfit.py` validates every frame dimensions, alpha gutters and visible semantic channel coverage; source inspection compares heavy/light/robe kit at both angles and idle/attack. Regenerate art manifest and bump service-worker version for release. Existing original 34-mask verification excludes this separately validated 6-mask extension.

## Actual game verification

`CHROMIUM=/tmp/chromium node tools/combat-visual-pilot/prove-identity-outfits.js` opens the actual game and real player. Six gate cases exercise appearance-only robe, actual Gambeson overriding robe look, actual Plate overriding robe look, actual Battle Robe overriding armor look, and native Battle Robe Staff and Spear. Native Longsword arc remained R=112 in all four cases, Staff emitted native shot speed 380, Spear retained native line R=170. Native collision radius and world position stayed unchanged (r=12, x/y=1300). All six cases rendered 12 repeated cached draws with no extra builds and unchanged native snapshot. Actual field named player Alaric Fairweather and real equipped Aldric Vael use distinct robe/heavy body kits even though both have robe look; both retain native hero radius 8; all eight field actors illustrated with zero fallback after lazy load, 24 repeated cache hits, unchanged native snapshot. No page errors.

The prior named movement/identity regression and gate-party regression reran successfully. Original mask verification still passes 34/1496 plus separate robe 6/264. The older test expected three separate mask requests; actual light body reuse can now correctly share two front/rear masks, so that assertion now verifies both directions while retaining actual cache, movement and simulation checks.

## Remaining

Full alternate armour/body kit support across bow, crossbow, wand, throwing knives, all heavy/special melee and mounted families requires subsequent bounded rig work. Distinct articulated torso anatomy, true face/fringe morphology, beard/headwear/accessories and individual equipment/relic silhouettes remain open.
