# Artwork guide

Every picture in the game has a simple drawn-in-code fallback, so the game is playable with no art at all.
To replace a fallback, save a picture with the exact file name below under `www/art/`, then run:

```bash
node tools/art-manifest.js
```

That rewrites `www/art/manifest.json`, the list the game reads to know which slots are filled. The Android and web
builds run it automatically, so pushing the pictures is enough for a build.

## House style (put this at the front of every prompt)

> Manhwa / anime dark-fantasy illustration, refined clean linework, soft painterly cel shading, expressive eyes,
> muted earth palette of leather brown, parchment, iron grey and old gold with deep crimson accents,
> medieval northern-European setting with a hint of the uncanny, no text, no borders, no UI.

## Scenes: `www/art/scene/<name>.jpg`, 1200 × 450, landscape

Shown as the banner at the top of each menu. Keep the focus in the middle third; the sides are cropped on phones.

| File | Shown | Prompt after the house style |
| --- | --- | --- |
| `town.jpg` | Town streets | a walled market town seen from the main gate, timber houses, banners, people and carts |
| `castle.jpg` | Castle courtyard | a grey stone keep on a rise, gatehouse and towers, soldiers on the wall walk |
| `village.jpg` | Village green | a thatched farming village, a well, chickens, wary villagers, fields behind |
| `tavern.jpg` | Tavern | a crowded tavern interior by firelight, mercenaries at long tables, dice and tankards |
| `town-sacked.jpg` | A market town after a raid (registered cycle 234 for DT5-02; one picture for all three market towns; drawn by Dot; town banner fallback preserved) | a small unwalled market town the morning after a raid: shuttered stalls, a barred inn door, an emptied street, an overturned cart; aftermath, no bodies, no banner or insignia |
| `haunted-hall.jpg` | The hall of a place nobody holds, where the dead walk (registered cycle 265 for D-57; one picture for every such hall; drawn by Dot, native crop QA at three phone sizes) | a cold great hall, shutters closed, dust and an empty high seat, pale shapes between the pillars; no living people |
| `grace.jpg` | The Grace that carries a dying hero back, once in a life (registered cycle 267 for D-54; shown on the result card; to be drawn by Dot; the temple picture is shown until then) | a fallen figure lifted from dark ground by a tall shape of pale light with no face, seen from a distance, night, a battlefield or a flooded crypt behind; quiet, not triumphant; no readable faces |
| `market.jpg` | Market | a busy market square, stalls of grain, weapons and cloth under awnings |
| `arena.jpg` | Arena and training yard | a sand fighting pit ringed by a wooden stand full of spectators |
| `temple.jpg` | Temple | a quiet stone temple interior, candles, a healer tending a wounded soldier |
| `hall.jpg` | Lord's hall | a great hall with a high seat, hanging banners, a long table, hounds by the hearth |
| `alley.jpg` | Back alleys | a narrow alley at night, one lantern, cloaked figures |
| `camp.jpg` | Camp and company | a war camp at dusk, tents, a cook fire, soldiers cleaning gear, horses picketed |
| `siege.jpg` | Sieges | a besieging army before castle walls, ladders, mantlets, smoke |
| `field.jpg` | Meeting a party on the road | two armed companies facing each other across open grassland |
| `gate.jpg` | Gates and the calamity | a tall glowing red tear in the air above dead grass, cold mist pouring out |
| `tower.jpg` | The Tower of Trials | an impossibly tall black tower with teal lit windows, vanishing into cloud |
| `victory.jpg` | Reserved | a tired company raising a banner over a won field at sunset |
| `defeat.jpg` | Reserved | a trampled field at dawn, broken spears, a riderless horse |
| `captive.jpg` | Reserved | a dungeon cell, a barred window, a figure in chains |

## Title: `www/art/title/title.jpg`, 1200 × 540

> a vast eye-shaped break in the evening clouds looking down on an island of castles and forests, a lone rider on a ridge in the foreground

## Map icons: `www/art/icon/<name>.png`, 256 × 256, transparent background

Drawn on the campaign map at 30 to 60 pixels, so use bold shapes and a dark outline. Seen from a high three-quarter view.

| File | What |
| --- | --- |
| `town.png` | a cluster of red-roofed houses inside a low wall |
| `castle.png` | a stone castle with two towers and a gate |
| `village.png` | three thatched huts |
| `tower.png` | a thin black tower with teal windows |
| `gate.png` | a glowing oval rift (white, so the game can show it over any ground) |
| `party_me.png` | a mounted knight with a gold banner |
| `party_lord.png` | a mounted knight with a plain white banner |
| `party_bandit.png` | a hooded rider with a club, no banner |
| `party_mon.png` | a hunched purple beast |
| `party_caravan.png` | a covered wagon |
| `party_cal.png` | a towering spiked shadow with red eyes |

## Troop cards: `www/art/troop/<id>.png`, 256 × 256

Shown in the company screen. One per troop; the ids are in `www/troops.js`. Prompt pattern:

> head-and-shoulders portrait of a `<troop name>`, `<culture notes>`, plain dark background

Culture notes:

| Ids | Culture | Look |
| --- | --- | --- |
| `c1` … `c5c` | Halvern (kingdoms) | blue and white surcoats, kettle helms, longbows, heavy knights |
| `a1` … `a5b` | Ashen (mage circles) | grey robes over mail, rune-etched blades, staff-bearing battle mages |
| `r1` … `r5` (including `r4c`) | Red Banner (mercenaries) | red brigandines, crossbows, pragmatic mixed gear |
| `d1` … `d5c` | Dawn (the faith) | white and gold tabards, halberds, mounted templars |
| `h1` … `h4b` | Hollow (thieves and cults) | dark leathers, hoods, knives, slings |
| `f1` … `f4` (including `f3c`) | Free folk | farm clothes, spears, hunting bows |
| `x2`, `x3`, `x3c` | Hired swords | mismatched veteran gear |
| `b1`, `b2`, `b2m`, `b3`, `b3c`, `b4` | Bandits | rags, furs, stolen armour |
| `m1` … `m5` | Gate-spawn | pale, wrong-jointed monsters with lantern eyes |
| `sh` | Shade | spectral fallen warrior with ember-like eyes |

## Battlefield ground: `www/art/battle/<name>.jpg`, 1024 × 1488, portrait

Laid flat over the battlefield. It must be a straight top-down texture with no perspective and no objects that stand up.

| File | Ground |
| --- | --- |
| `plain.jpg` | summer grass with a few dirt tracks |
| `forest.jpg` | forest floor, moss, leaf litter |
| `hill.jpg` | dry upland grass and stone |
| `ruin.jpg` | cracked flagstones and weeds |
| `siege.jpg` | churned mud and trampled grass before a wall |
| `arena.jpg` | raked sand |

## Characters

Portraits and full figures are drawn by the game from each character's look (hair, eyes, marks, outfit, body),
so every person in a generated world has a face without any files.

## Portrait layers: `www/art/part/<type>/<name>.png`, 512 × 512, transparent

A character's portrait is stacked from these layers when every part of their look has a picture. Until then the
portrait drawn in code is used, so the set can be filled in a little at a time. `www/parts.js` does the stacking.
The menu setting "Illustrated portraits" chooses between off, only where the art fits a character exactly, and
everyone (any available hair, face, eyes and outfit stands in; useful while the set is small).

Every layer is the same front-facing bust in the same pose, lit from the upper left, with only its own part on it.

**Current v1 pilot:** `tools/part-guide.png` shows the active anchor points to trace over:

- eye line at y = 230, pupils at x = 206 and x = 306
- top of the skull at y = 95, chin at y = 345
- shoulders run off the bottom edge
- the game shows the full height and crops the sides to x = 37…474, so nothing important goes outside that

**Approved v2 master:** `www/art/part/preview.png` is the refined standalone art-direction preview, not a layer composite. The old composite is preserved as `tools/portrait-pilot-v1.png`. See `tools/portrait-master-guide-v2.png` and `reports/Portrait art direction v2.md` for the revised, approximately measured landmarks and anatomy research. The feminine master is `tools/portrait-master-female.png`. The refined editable pilot is deployed in `www/art/part/v2/m/<type>/<name>.png` and `www/art/part/v2/f/<type>/<name>.png`; files use the same type/name rules below. The renderer selects a whole v2 profile, otherwise falls back to the whole v1 set and then the original procedural face. Do not mix the two generations. See `tools/portrait-v2-combinations.jpg` for actual rendered combinations. The older v1 guide and layer files remain valid for v1. The v2 master landmarks are approximate: pupils (218,224) and (297,224), nose base y274, mouth y298, chin y345. Two independent iris colors share the same grayscale iris mask, divided at canvas center.

**D-50 (cycle 242): third v2 neutral profile.** `www/art/part/v2/n/<type>/<name>.png` has the same 147 exact filenames and 512 × 512 RGBA layer contract as both m and f profiles. It has five newly painted neutral anatomical face plates, five eye pairs with independent iris tint plates, and seven neutral everyday garments with cloth tint plates (29 original PNGs). 118 identity-independent hair, accessories, facial details and wearable equipment layers deliberately reuse compatible previously approved artwork with byte-identical Git blobs. All three profiles retain independent names, look seeds, body attributes, colours and pronouns. The director wired native `sex:'n'` to `v2/n/` in cycle 243 (fallback retained). Dot independently confirmed 27/27 named neutral renders across three worlds and actual ordinary Sable/Nim pages; no renderer scripts were changed by Dot. See `tools/art-production/neutral-profile/` for sources, exact prompts, extraction and native compositor proof. The 147 new path entries are tracked separately in the backlog, not duplicate generation requests.

**Colour.** Skin and hair layers are read as light, not multiplied: the game maps the darkest paint to a
shadow colour, the mid-tone to the character's own colour and the brightest to a highlight. Paint a full range from
dark linework to clean highlights, without paper grain, which would show as blotches.

**Personal features.** The game bends each face a little per person (eye spacing and opening, brows, nose, mouth, jaw,
chin), so draw every face at rest, symmetrical and on the anchors. Leave the jaw outline, nose shading and lip shading
on the plate; keep eyes and brows off it. `node tools/portrait-gallery.js` renders galleries to judge the result.
The next pictures wanted are listed in `reports/Portrait art brief.md`.

Two kinds of file:

- `<name>.png` is drawn as it is. For the types marked "tinted whole" below, it is painted in **light grey**
  (mid-tone about #c8c8c8, with shading and dark linework) and the game colours all of it.
- `<name>.tint.png` is optional and sits on top of the first. It holds only the areas the game should colour, in
  the same light grey: the irises of an eye set, the cloth of an outfit, the gem of a crown.

| Type | Names | Colour |
| --- | --- | --- |
| `hb` back hair | bob, long, wavy, ponytail, twin, braid, bun, mane, cascade | tinted whole, hair colour |
| `face` head, neck, bare shoulders, human ears | oval, sharp, round, square, long | tinted whole, skin colour |
| `ears` | elf, beast | tinted whole, skin colour |
| `fit` outfit | tunic, robe, armor, coat, cloak, rags, gown | real colour, cloth in `.tint.png` |
| `mark` | scar, cheekscar, freckles, mole, tattoo, warpaint, rune, blush | real colour |
| `nose` | line, button, hook | real colour (dark linework) |
| `lips` | neutral | real colour, or `.tint.png` for lip colour |
| `eyes` whites, lashes, lids | sharp, round, droopy, narrow, wide | real colour, irises in `.tint.png` |
| `brow` | arched, straight, thick, thin, slashed | tinted whole, dark hair colour |
| `beard` | stubble, mustache, goatee, full | tinted whole, hair colour |
| `hf` front hair | short, messy, sidepart, curtain, fringe, swept, spiky, slick, hime, buzz | tinted whole, hair colour |
| `acc` | glasses, monocle, eyepatch, blindfold, mask, earring | real colour |
| `head` | circlet, crown, horns, demonhorns, halo, hood, hat, headband, hairpin | real colour, cloth or gem in `.tint.png` |

Layers stack in the order of the table, back hair at the bottom. A portrait needs `face`, `eyes`, `hf`, `hb`
and `fit`; the rest are left off if there is no picture. Expressions and the full-body figure are still drawn in code.

## Skills and items

Every battle skill, every kind of item and every relic has a picture slot. The full list, with what to draw for each and
which are already filled, is `reports/Art slots.md`; `node tools/art-slots.js` rebuilds it from the game's tables.

| Slot | Size | Shown |
| --- | --- | --- |
| `skill/<id>.png` | 256 × 256 | Skill tree and skill lists. Skills are not drawn on characters; they will be animated in battle later |
| `item/<key>.png` | 256 × 256 | Pack, market and relic list, inside a frame in the rarity's colour |
| `part/v2/<m or f>/wpn/<key>.png` | 512 × 512 layer | The player's weapon on their portrait, behind the shoulders |
| `part/v2/<m or f>/fit/<key>.png` | 512 × 512 layer | The player's armour on their portrait, in place of the outfit |
| `part/v2/<m or f>/trk/<key>.png` | 512 × 512 layer | The player's trinket on their portrait |

`<key>` is the kind of item (`longsword`, `plate`, `amulet`, ...) or a relic's own id (`oathkeeper`). A relic uses its own
picture when there is one and the picture of its kind otherwise. Until an armour has a layer of its own, the portrait
shows the general outfit it resembles (plate, mail and scale show `armor`, a battle robe `robe`, a shadow wrap `cloak`,
leathers `tunic`). In battle the 3D figure already shows the kind of weapon and armour and tints the weapon by rarity.

## Current artwork pack

The manhwa-inspired campaign pack fills the title, all 14 active scene slots, 11 campaign map icons, all 67 troop IDs (including the shade), and all six battlefield ground textures. The reserved victory, defeat and captive banners retain their fallback until they are used. Map icons use transparent PNG; all troop cards are square PNG. Generated character portraits and body customisation still use the original procedural renderer.

## Experimental illustrated combat: compact runtime art

Enabled by the optional Menu → Illustrated combat (experimental), off by default. It uses transparent 96px animation cells (4 columns) in art/combat/, with a fixed planted-foot anchor. Existing 3D/flat and gate glyphs remain for disabled or unsupported art. Source cutout atlases and packers are under tools/combat-visual-pilot; read reports/2D combat art and animation brief.md before expanding.

- directional, spear, levy-sword, levy-spear: each front/rear and red/blue, 12 idle + 16 walk + 16 attack (44 cells).
- ranged-bow, ranged-staff, ranged-crossbow, ranged-wand: same directional, palette and frame contract; weapon families use original inventory sprites. Generic troops not exact named-person customization.
- grunt, fast, brute, spit, dash, elite: front/rear, 8 idle + 12 walk + 12 attack (32 cells), dash adds 8 windup cells (40 total).
- gate-floor.png: mirrored repeatable 512px ground; vfx.png: 4×3 atlas with 128px cells, cosmetic effects only.
- 46 compact files in this first opt-in runtime batch. Render sizes remain independent from collision radii, and existing warning geometry is preserved. Named bosses, cavalry, sling/wraith and unsupported weapon families retain fallback until their art is verified. For each new component, update actual manifest and cache only when it is wired into the runtime.

Runtime expansion: melee-dagger, melee-hammer, melee-axe, line-rapier, line-halberd, line-glaive, melee-fan, melee-whip, ranged-knives use the same humanoid frame grid (four 96px columns; idle 12, walk and attack 16 each). All 16 current arena weapon kinds have generic visual motion (Saber and Longsword share sword art). gate-props.png is 4×2 with 128px cells: closed/open chest, rune, altar, cyan/purple XP, heart, coin. boss-portcullis, boss-antler, boss-shatter each front/rear 160px cells, 8/12/12 frames; match exact named gate lord and signature ID only. Current compact runtime: 89 files. Other named lord bodies, mounted units, full equipment/face identity and performance remain under development; leave fallback rather than silently misassigning portraits.

Runtime roster complete at the generic-motion level: mounted-sword and mounted-lance (same 44-cell human-motion sheet contract); ranged-sling; field-hound, field-wraith and field-shade (32 creature cells). Field troop routing audit maps all 67 TR records across front/rear and two team palettes, with appropriate shared skeletal species art and fallback for unknown/transient creatures. All 14 exact named gate lords and deep Heart now have front/rear 160px boss sheets; unknown boss or invalid/mismatched identity still uses native glyph. Named human duels and role-specific named companions draw the shared body with real character identity. 34 identity materials masks for the 17 humanoid families encode skin/hair/cloth separately and reuse existing portrait long/ponytail strands to alter hairstyle silhouette. Palette/shape and role-art choices are generic first passes, not complete per-person head, body or item geometry. Four additional exactly periodic 512px floors match actual beast, wraith, wyrm and demon gate types; golem and deep use slate. All 19 logical gate gift/pairing pictures are wired; 13 aliases point to existing skill pictures and six new gate PNGs are kept under art/gate. Do not duplicate aliases just to satisfy historical placeholder paths. Current runtime count 169 combat files plus six new gate gift icons, separate from 460 original registered art files.

Named humanoid outfit routing now covers all 16 native arena weapon names × three shared light/heavy/robe body kits (45 distinct animation families); retain existing body and family motions, exact individual garment and relic geometry not claimed. Current compact art count 311, 896 total manifest entries. The 30 new generic troop cloth masks and 18 reused red material masks tint only current allegiance cloth, preserving original kit geometry; bounded 24-entry field tint cache. Front hairstyle, back hairstyle, face accessories and headwear reuse canonical portrait layers, composed at each animated head anchor; rear-facing fringe and rear hood are approximations, face-only ornaments omitted on rear. Shared 96px grid, identity cache capped at 20, decoded image eviction only for inactive combat assets. See the latest handoff and combat pilot documentation.

Exact weapon layer milestone: all eight actual weapon relics plus five base item art IDs use shared weaponless articulated layers in four native motion families and across the three outfit classes; 66 reusable PNGs, not per-relic spritesheets, same native grip/tip, foreground-limb and dynamic bowstring/arrow geometry. Existing character face/brow/mark/beard/ear layers are projected at the head anchor; small iris/lip/nose geometry remains generic. P16 distinct elemental VFX reuses the existing 12-cell atlas, preserving native warnings. Current compact combat count 377, manifest 962; see latest HANDOFF.

## Town and tavern variation scenes (cycle 31)

Seven trade scenes (`scene/town-{smith,loom,charm,grain,herb,salt,book}.jpg`) and five mood scenes (`scene/tavern-{rough,merry,quiet,sharp,old}.jpg`) are now active optional picture slots via actual TWN_TRADE and TWN_MOOD tables. 1200×450 JPEG landscape banners, same illustrated treatment as original town/tavern. Original scene images remain fallback until each variation loads. No pictures yet assigned for sights or house customs. The generated Art slots and Artwork production backlog reports track these separately from legacy skill/item/arena slots.

The 12 town/tavern variants are now all present (seven trades/five moods), reviewed and tested in the actual 360px game UI including original fallback. See tools/art-production/town-scenes, tavern-moods and location-scenes; original source sheets, prompts and reproducible conversions included. Updated manifest holds 974 pictures.

### Settlement identity scenes (cycles 69–70)

Use the canonical `scene/village-<kind>.jpg` and `scene/castle-<kind>.jpg` paths (1200 × 450) instead of a separate site folder. The same house style and center-third composition apply. Native keys come from `VIL_KIND` and `CAS_KIND`; only ordinary village/castle main pages receive the variation. Raided villages, hostile castle gates, siege/subpages and absent artwork retain their appropriate original banners.

| Village key | Subject | Castle key | Subject |
| --- | --- | --- | --- |
| orchard | cider press, apple orchards | yard | training and sparring |
| sheep | dry-stone wool pastures | armoury | armour-work and weapons |
| bees | straw skeps and honey | table | lord's high table |
| river | eel traps, flat boats, smokehouse | chapel | stone vigil chapel |
| charcoal | smoking charcoal stacks | stables | grooms and mounts |
| shrine | ancient stone and flowers | watch | parapet and roads |
| horses | farrier and paddocks | | |
| hops | brewhouse and hop vines | | |

Source sheets and extraction layout: `tools/art-production/settlement-scenes/`.

### Short landscape scene focus (director cycles 81 and 85)
The 52px modal and 84px page strips use the per-key subject focus in `SCENE_FOCUS` (`www/town.js`), applied only at viewport heights ≤430px. All 40 existing scene images remain unchanged, and upright banners retain the original centered 118px presentation. New scene images should have their focus reviewed at both compact heights; the shared `scenePicture` helper handles both native and optional settlement art. See `tools/art-production/banner-focus/`.

## Skill tree steps (owner direction D-30, for Dot)

The owner: "The skill tree looks good, but there should be unique icons made by artwork from chat gpt on them."

**What the tree shows now.** Every step is a small round or diamond node, 28 to 48 pixels across on a phone. The 24 skill steps already show `skill/<id>.png` (the skill chosen there, or the first of the two on offer), cut to a circle. The 40 steps that give a boon instead of a skill show a plain "+" until they have a picture of their own.

**Wanted: 40 pictures, `www/art/tree/<element>.<step>.png`, 256 × 256, PNG.** Same style as the skill icons: one bold shape on a dark ground, readable at 30 pixels, in the element's colour. The game cuts it to a circle, so keep the subject inside the middle 80%. Drop the file in, run `node tools/art-manifest.js` as for any new picture, and it shows.

| File | Element | Name | What it gives |
| --- | --- | --- | --- |
| `tree/fire.t1.png` | Fire | Fire affinity | Strength +6 |
| `tree/fire.t3.png` | Fire | Hot blood | Attack +6% |
| `tree/fire.t5.png` | Fire | Forge heart | Attack +10% |
| `tree/fire.s1.png` | Fire | Searing | Critical hits +6% |
| `tree/fire.s2.png` | Fire | Embers | Skills hit 6% harder |
| `tree/light.t1.png` | Lightning | Lightning affinity | Magic +6 |
| `tree/light.t3.png` | Lightning | Charged | Skills hit 10% harder |
| `tree/light.t5.png` | Lightning | Live wire | Skills are ready 10% sooner |
| `tree/light.s1.png` | Lightning | Overload | Skills hit 8% harder |
| `tree/light.s2.png` | Lightning | Crackle | Critical hits +6% |
| `tree/wind.t1.png` | Wind | Wind affinity | Agility +6 |
| `tree/wind.t3.png` | Wind | Fleet | You move 8% faster in battle |
| `tree/wind.t5.png` | Wind | Gale hands | You attack 8% faster |
| `tree/wind.s1.png` | Wind | Sharp air | Critical hits +6% |
| `tree/wind.s2.png` | Wind | Featherstep | You move 6% faster in battle |
| `tree/div.t1.png` | Divinity | Divinity affinity | Charm +6 |
| `tree/div.t3.png` | Divinity | Blessed | Health +10% |
| `tree/div.t5.png` | Divinity | Anointed | Blows hurt 5% less |
| `tree/div.s1.png` | Divinity | Shepherd | Your side starts every battle with better morale |
| `tree/div.s2.png` | Divinity | Vigil | Your soldiers have 8% more health |
| `tree/ice.t1.png` | Ice | Ice affinity | Wit +6 |
| `tree/ice.t3.png` | Ice | Cold skin | Blows hurt 5% less |
| `tree/ice.t5.png` | Ice | Glacier | Blows hurt 8% less |
| `tree/ice.s1.png` | Ice | Winter heart | Health +8% |
| `tree/ice.s2.png` | Ice | Clear head | Skills are ready 8% sooner |
| `tree/steel.t1.png` | Steel | Steel affinity | Strength +6 |
| `tree/steel.t3.png` | Steel | Drilled | Your soldiers hit 6% harder |
| `tree/steel.t5.png` | Steel | Veterans | Your soldiers have 10% more health |
| `tree/steel.s1.png` | Steel | Quartermaster | Room for 6 more in the company |
| `tree/steel.s2.png` | Steel | Whetstone | Attack +6% |
| `tree/poison.t1.png` | Poison | Poison affinity | Luck +6 |
| `tree/poison.t3.png` | Poison | Patient | Critical hits +6% |
| `tree/poison.t5.png` | Poison | Virulent | Skills hit 8% harder |
| `tree/poison.s1.png` | Poison | Bitter | Attack +5% |
| `tree/poison.s2.png` | Poison | Mithridate | Blows hurt 4% less |
| `tree/chaos.t1.png` | Chaos | Chaos affinity | Magic +6 |
| `tree/chaos.t3.png` | Chaos | Unbound | Skills hit 8% harder |
| `tree/chaos.t5.png` | Chaos | Ruinous | Attack +8% |
| `tree/chaos.s1.png` | Chaos | Wild | Critical hits +8% |
| `tree/chaos.s2.png` | Chaos | Thick blood | Health +8% |

**Ways of life (D-31): 40 more, same size and rules.** Colours: Command amber, Trade pale gold, Shadow dusk violet, Crown muted red, Fellowship sea green. These are not battle skills, so draw objects and gestures (a ledger, a banner, a clasped hand), not attacks.

| File | Way | Name | What it gives |
| --- | --- | --- | --- |
| `tree/command.t1.png` | Command | Sergeant | Room for 4 more in the company |
| `tree/command.t2.png` | Command | Drillmaster | Your soldiers hit 6% harder |
| `tree/command.t3.png` | Command | Paymaster | Wages cost 10% less |
| `tree/command.t4.png` | Command | Standard-bearer | Your side starts every battle with better morale |
| `tree/command.t5.png` | Command | Captain of hundreds | Room for 10 more in the company |
| `tree/command.s1.png` | Command | Field surgeon | Your soldiers have 8% more health |
| `tree/command.s2.png` | Command | Iron discipline | Your soldiers hit 6% harder and have 6% more health |
| `tree/command.u.png` | Command | Grand Marshal | Room for 20 more in the company. Your soldiers hit 15% harder and have 15% more health |
| `tree/trade.t1.png` | Trade | Sharp eye | Everything you buy costs 6% less |
| `tree/trade.t2.png` | Trade | Haggler | Everything you sell fetches 15% more |
| `tree/trade.t3.png` | Trade | Ledger | Wages cost 8% less |
| `tree/trade.t4.png` | Trade | Caravan friend | Everything you buy costs 10% less |
| `tree/trade.t5.png` | Trade | Factor | Everything you sell fetches 25% more |
| `tree/trade.s1.png` | Trade | Trusted customer | Everything you buy costs 5% less |
| `tree/trade.s2.png` | Trade | Silver tongue | Chance to talk your way out +8% |
| `tree/trade.u.png` | Trade | Merchant Prince | You buy 15% cheaper, sell 40% dearer, and wages cost 15% less |
| `tree/shadow.t1.png` | Shadow | Soft step | Chance to slip away +8% |
| `tree/shadow.t2.png` | Shadow | Knife work | Critical hits +6% |
| `tree/shadow.t3.png` | Shadow | Liar | Chance to talk your way out +8% |
| `tree/shadow.t4.png` | Shadow | Night eyes | Chance to slip away or rob by night +12% |
| `tree/shadow.t5.png` | Shadow | Throat-cutter | Critical hits +10% |
| `tree/shadow.s1.png` | Shadow | Quick hands | Attack speed +5% |
| `tree/shadow.s2.png` | Shadow | Light feet | Speed +6% |
| `tree/shadow.u.png` | Shadow | Unseen | Chance to slip away +25%, to talk your way out +10%, and critical hits +12% |
| `tree/crown.t1.png` | Crown | Steward's ear | Your land pays 10% more |
| `tree/crown.t2.png` | Crown | Banner | Your side starts every battle with better morale |
| `tree/crown.t3.png` | Crown | Tax rolls | Your land pays 15% more |
| `tree/crown.t4.png` | Crown | Levy | Room for 8 more in the company |
| `tree/crown.t5.png` | Crown | Granaries | Your land pays 25% more |
| `tree/crown.s1.png` | Crown | Presence | Chance to talk your way out +6% |
| `tree/crown.s2.png` | Crown | Household guard | Your soldiers have 8% more health |
| `tree/crown.u.png` | Crown | Sovereign | Your land pays 60% more. Room for 12 more in the company, and better morale |
| `tree/fellow.t1.png` | Fellowship | Open hand | A fourth companion can travel with you |
| `tree/fellow.t2.png` | Fellowship | Shared fire | Your side starts every battle with better morale |
| `tree/fellow.t3.png` | Fellowship | Shield-mate | Blows hurt you 5% less |
| `tree/fellow.t4.png` | Fellowship | Second wind | Health +8% |
| `tree/fellow.t5.png` | Fellowship | Band of five | A fifth companion can travel with you |
| `tree/fellow.s1.png` | Fellowship | Good word | Chance to talk your way out +6% |
| `tree/fellow.s2.png` | Fellowship | Watchful friends | Chance to slip away +8% |
| `tree/fellow.u.png` | Fellowship | Sworn Company | A sixth companion can travel with you. Health +10% and attack +10% |

## The world map (owner direction D-32, for Dot)

The owner: "The map needs to be revised, we've overhauled the other graphics, I think the map should look more in tune with it (chat gpt for the artwork)".

**What is drawn today.** Seeded country/coastline, roads and borders remain native. Since cycle 129 the land and sea masks are painted with the supplied terrain textures, with illustrated tree, peak and field stamps. Flat colours, triangles and hatching remain fallback. Places and riding parties already use pictures (`icon/<name>.png`, listed above under "Map icons").

**What the map could take, in the order that would change its look most.** **The six land ground slots are read by the game now** (cycle 116): put `map/ground-wood.jpg` in, run `node tools/art-manifest.js`, and the woods are painted with it, tiled, with the code's shading showing through a little. Since cycle 129 the sea texture and all three stamp atlases are also read. Native dashed roads are retained and the optional frame is not used on phones. Say in `HANDOFF.md` which you start with.

| Slot | Size | What |
| --- | --- | --- |
| `map/ground-<kind>.jpg` for `wood`, `peak`, `ruin`, `town`, `port`, `keep`, plus `sea` | 512 × 512, must tile on all four edges | The ground of each kind of country, seen from above, in the painted style of the scenes. Low contrast: names and icons sit on top |
| `map/trees.png`, `map/peaks.png`, `map/fields.png` | 512 × 512, transparent, 4 × 4 grid of 128-pixel stamps | Small stamps scattered over the ground in place of the triangles and hatching: sixteen variants each |
| `map/road.png` | 256 × 64, transparent, tiles left to right | A dirt road drawn along its length |
| `map/frame.png` | 1600 × 720, transparent middle | An optional aged-paper edge laid over the map's border |
| `icon/<name>.png` (existing) | 256 × 256 | Redraw only if the new ground makes the old icons look out of place |

Questions for Dot to answer in `HANDOFF.md` before drawing: whether tiling ground textures or one large painted island suits the style better (the island's shape is made from a seed, so one fixed painting cannot be used as it is; a painted texture set can).


### Dot production status: skill tree and world map
All 80 new boon slots are drawn (40 elemental, 40 Ways of Life). The 24 active-skill nodes reuse their existing exact skill artwork; selected boon cards now reuse the full-color icon at 40px, preserving the original locked/owned states, fallback glyphs and learning actions. Sources, contact sheets at actual icon sizes, exact prompts, conversion and QA are in `tools/art-production/tree-elements/`, `tree-ways/`, `tree-proof/`.

The seven trade goods icons (ironware, cloth, charms, grain, herbs, salt, books), `item/good-<id>.png`, are drawn and wired into existing market buy/sell rows with no price, stock or gameplay changes. Transparent 256px illustrations, source and proof in `tools/art-production/trade-goods/`.

All 12 mapped world-map files are ready, including 7 seamless ground materials, 3 4×4 stamp atlases, horizontal road strip and optional frame. All seven ground materials and the three stamp atlases now appear through the director's cycle 129 native mask renderer; road and frame remain available but intentionally unused (native dashed roads and the phone HUD). The stamp anchors are (64,116) in each 128px cell, with ≥10px transparent gutters, maximum 106px visible image; select 0–15 deterministically within each atlas without changing native simulation RNG. The road is exactly horizontally periodic and frame centre is transparent. No new fixed island art. See `tools/art-production/world-map/` and `map-stamps/`. Current registration includes 733/733 exact production backlog files, 1235 runtime pictures; reports distinguish art presence from native wiring.
