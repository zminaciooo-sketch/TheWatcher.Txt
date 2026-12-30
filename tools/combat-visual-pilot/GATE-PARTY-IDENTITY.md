# D-21: actual gate companions and back-hair shape proof

Builds on `HERO-IDENTITY.md` and the existing 34 semantic masks. No new asset generation, no new runtime bitmaps, no additional credits. Existing art `www/art/part/hb/long.png` and `ponytail.png` is reused by its exact `look.hb` selection, cropped to the lower strands, tinted through the existing portrait `partTone` hair palette, and attached to the visible head mask's bounding box in every animation frame. A gentle walk-cycle offset keeps strand movement aligned with the head. Front and rear placements are separate; the hair falls over or behind the shoulder as appropriate. Base short/unsupported styles remain the existing illustrated silhouette. This is proof of back-hair length, **not** replacement of the actual fringe/face geometry, full hairstyles, body shapes, beard, headwear, or complete equipment layering.

The hairstyle identifier is part of the bounded identity-atlas cache key when the source image is available. The expensive recolour and 44-frame composition occurs once per identity combination, not during each draw. Missing artwork keeps an unchanged base palette atlas until ready. The companion visuals also share this cache.

## Gate party rendering

- Fresh native `SV.pals` entries now have their actual `c.id` (existing party membership and role calculations are unchanged). The native shot branch records the time/angle at which a companion really fires, purely for rendering. Existing projectile damage, speed (460), targeting, cooldown, wards and simulation remain unchanged.
- `gatePal` chooses bow for existing `shot`, staff for `blast`, and wand for `ward`, using the actual companion's look and faction palette. These are semantic visual representations of the native roles, not a new character equipment simulation. It tracks position deltas in a renderer-only WeakMap, and reacts to the native firing timestamp/angle; it cannot emit attacks or alter gameplay. Existing off mode and missing assets retain circles. Legacy in-progress gate snapshots without actor IDs safely retain their circles instead of guessing the wrong character.
- No change to `svStep` computations, collision, outcomes, damage, pathing, or balance; the only additional native state fields are visual actor identity and latest native attack timestamp/angle. They are backward-compatible optional fields in gate snapshots.

## Actual game verification

Run `CHROMIUM=/tmp/chromium node tools/combat-visual-pilot/prove-gate-party-identity.js`.
- Actual new player with fixed palette was rendered with `none`, `long`, and `ponytail` in identical stationary gate state. Each supported shape created a distinct cached atlas; representative screenshot comparison shows both lengths distinctly at the same scale. Existing real characters Emeric Vael (scholar/blast), Jaeho Kwon (monk/ward), and Aldric Vael (noble/shot) enter the actual party from stored character IDs and looks.
- Native movement was stepped for 32 frames: companions moved 205.38, 189.39, and 173.33 world units; real renderer walked. Native firing emitted three shots at speed 460 with original native damage and cooldown. Twelve repeated draws produced 36 attack animation draws (three companions), 48 identity cache hits (player plus companions), zero additional builds, and exact unchanged simulation snapshot. No page errors.
- `gate-party-identity-test-result.json`, four actual gate screenshots and one enlarged stationary comparison capture the verification. The existing named field/gate identity test remains the regression check for palette changes and unchanged native state.

## Remaining identity work

Different fringe and face shapes, short/bob/bun/braided lengths, body/gender geometry, accessory/headwear and full outfit silhouettes remain open. Existing shape layering is conservative and may need a full articulated hair layer for complex weapons that overlap shoulders. No mass-generated replacement is needed for this demonstrated two-style proof. Gate companion roles have visuals now, but actual combat equipment silhouette mapping remains a later design task only if native companion mechanics represent those weapon families.
