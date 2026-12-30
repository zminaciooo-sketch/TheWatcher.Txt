# Art slots for skills and items

Made by `node tools/art-slots.js` from the game's own tables. Run it again after adding skills, items or pictures. Every slot has a fallback drawn in code, so the game works with none of these.

Save pictures under `www/art/` with exactly these names, then run `node tools/art-manifest.js`.

## Skill icons: `skill/<id>.png`, 256 × 256

Shown on the skill tree and wherever a skill is listed. Square, one bold shape on a dark ground, readable at 40 pixels. Use the element's colour as the main colour. A strike should read as an attack and a support as a ward, a light or a banner. Skills are not drawn on characters; they will be animated in battle later.

| File | Skill | Element | Kind | What it does | Drawn |
|---|---|---|---|---|---|
| `skill/drain.png` | Blood Tithe | Chaos #c08bff | lesser strike | Wound them and heal by half of it. | yes |
| `skill/frenzy.png` | Frenzy | Chaos #c08bff | lesser support | You strike faster and harder for ten seconds, and feel nothing. | yes |
| `skill/hex.png` | Hex | Chaos #c08bff | greater strike | Curse a foe. Everything hits it a third harder for ten seconds. | yes |
| `skill/pact.png` | Blood Pact | Chaos #c08bff | greater support | Pay in your own blood. Everyone near you strikes faster and harder. | yes |
| `skill/unmake.png` | Unmaking | Chaos #c08bff | ultimate strike | Whatever is already breaking, you finish. | yes |
| `skill/rebirth.png` | Turn the Wheel | Chaos #c08bff | ultimate support | Those who fled return, and the wounded stand as if the day had just begun. | yes |
| `skill/mend.png` | Mending Hands | Divinity #fff0b0 | lesser support | Close your wounds mid-fight. | yes |
| `skill/smite.png` | Smite | Divinity #fff0b0 | lesser strike | Light, falling like a hammer. | yes |
| `skill/rlance.png` | Radiant Lance | Divinity #fff0b0 | greater strike | A shaft of light through whatever stands in it. | yes |
| `skill/ward.png` | Sanctuary | Divinity #fff0b0 | greater support | A wide circle where blows land soft for eight seconds. | yes |
| `skill/aegis.png` | Heaven's Aegis | Divinity #fff0b0 | ultimate support | Mend almost anything. | yes |
| `skill/wrath.png` | Wrath of Heaven | Divinity #fff0b0 | ultimate strike | Fire from the sky over a wide circle, and silence after. | yes |
| `skill/ember.png` | Ember Bolt | Fire #ff8a3c | lesser strike | A dart of fire. | yes |
| `skill/cauter.png` | Cauterize | Fire #ff8a3c | lesser support | Burn the wounds shut. You and those beside you mend. | yes |
| `skill/burn.png` | Wildfire | Fire #ff8a3c | greater strike | Set the ground alight. They burn for six seconds. | yes |
| `skill/kindle.png` | Kindled Blood | Fire #ff8a3c | greater support | Your side of the field hits a quarter harder for fourteen seconds. | yes |
| `skill/sun.png` | Sun Lance | Fire #ff8a3c | ultimate strike | A spear of noon. | yes |
| `skill/phoenix.png` | Phoenix Heart | Fire #ff8a3c | ultimate support | Your whole company is healed and hits harder, wherever they stand. | yes |
| `skill/frost.png` | Frost Lance | Ice #9fd0ff | lesser strike | A spear of ice. What it hits is slowed to a stop for a moment. | yes |
| `skill/rime.png` | Rime Armour | Ice #9fd0ff | lesser support | Ice closes over you and those beside you. Blows glance off. | yes |
| `skill/blizz.png` | Whiteout | Ice #9fd0ff | greater strike | A blizzard over your target. Nobody in it can act. | yes |
| `skill/mirror.png` | Ice Mirror | Ice #9fd0ff | greater support | A wide ring of ice that takes the blows meant for your people. | yes |
| `skill/zero.png` | Absolute Zero | Ice #9fd0ff | ultimate strike | Everything around you stops. Then it breaks. | yes |
| `skill/winter.png` | The Long Winter | Ice #9fd0ff | ultimate support | Every enemy on the field stops where they stand, and breaks more easily while they do. | yes |
| `skill/static.png` | Static Field | Lightning #ffe27a | lesser support | The air bites. Foes around you seize up, and friends slip their blows. | yes |
| `skill/storm.png` | Storm Tongue | Lightning #ffe27a | lesser strike | Speak, and lightning answers. | yes |
| `skill/chain.png` | Chain Lightning | Lightning #ffe27a | greater strike | Leaps from foe to foe, six deep. | yes |
| `skill/spark.png` | Quickening | Lightning #ffe27a | greater support | Your other skills are ready again almost at once, and your hands move faster. | yes |
| `skill/judg.png` | Heaven's Judgment | Lightning #ffe27a | ultimate strike | One bolt, for one enemy, from a clear sky. | yes |
| `skill/surge.png` | Stormcaller's Surge | Lightning #ffe27a | ultimate support | Every skill you carry is ready at once, and the whole company strikes faster. | yes |
| `skill/antid.png` | Leechcraft | Poison #9be36a | lesser support | Bitter medicine. You and those beside you mend. | yes |
| `skill/venom.png` | Venom Edge | Poison #9be36a | lesser strike | One cut that keeps killing for eight seconds. | yes |
| `skill/smoke.png` | Smoke Bomb | Poison #9be36a | greater support | Foes around you lose their footing. Friends slip their blows. | yes |
| `skill/miasma.png` | Miasma | Poison #9be36a | greater strike | A wide cloud that eats at everything in it for nine seconds. | yes |
| `skill/tide.png` | Black Tide | Poison #9be36a | ultimate strike | Drown them. Drink the tide. | yes |
| `skill/plague.png` | The Pale Court | Poison #9be36a | ultimate support | Every enemy on the field sickens. Everything hits them a third harder. | yes |
| `skill/memory.png` | Blade Memory | Steel #c9ced6 | lesser strike | Every duel you have seen, at once. | yes |
| `skill/rally.png` | Rallying Cry | Steel #c9ced6 | lesser support | Those who fled turn back, the wounded take heart, and for a moment everyone hits harder. | yes |
| `skill/whirl.png` | Whirlwind | Steel #c9ced6 | greater strike | Cut down everything around your target. | yes |
| `skill/drum.png` | War Drum | Steel #c9ced6 | greater support | Everyone near you strikes half again as fast for ten seconds. | yes |
| `skill/glory.png` | Glorious Charge | Steel #c9ced6 | ultimate support | The whole company strikes faster and harder, and nobody runs. | yes |
| `skill/thousand.png` | Thousand Cuts | Steel #c9ced6 | ultimate strike | One strike that does not stop until it has visited twelve of them. | yes |
| `skill/slash.png` | Crescent Slash | Wind #9fe3d0 | lesser strike | A fast arc of steel. | yes |
| `skill/veil.png` | Wind Veil | Wind #9fe3d0 | lesser support | A wall of moving air. Blows slide off you and those beside you. | yes |
| `skill/step.png` | Quickstep | Wind #9fe3d0 | greater strike | Slip behind them. They lose their turn. | yes |
| `skill/gale.png` | Tailwind | Wind #9fe3d0 | greater support | The wind is at your company's back. They strike half again as fast. | yes |
| `skill/tempest.png` | Tempest | Wind #9fe3d0 | ultimate strike | A storm of edges across the whole field in front of you. | yes |
| `skill/eye.png` | Eye of the Storm | Wind #9fe3d0 | ultimate support | Calm falls over your side of the field. Nobody runs, and blows land soft. | yes |
| `skill/iron.png` | Iron Skin | none (grey) | lesser support | Shrug off most of the next blow. | yes |
| `skill/mark.png` | Hunter's Mark | none (grey) | lesser strike | Mark a foe. Everything hits it a third harder for ten seconds. | yes |
| `skill/mist.png` | Mist Veil | none (grey) | greater support | Vanish, then cut from the fog. | yes |
| `skill/volley.png` | Loose! | none (grey) | greater strike | Every archer and mage you have fires at once at your target. | yes |
| `skill/grave.png` | Grave Whisper | none (grey) | greater strike | The dead hold them still. | yes |
| `skill/exec.png` | Headsman's Stroke | none (grey) | greater strike | A killing blow. Far stronger against the wounded. | yes |

## Item icons: `item/<key>.png`, 256 × 256

Shown in the pack, the market and the relic list, inside a frame in the colour of the item's rarity, so draw the item itself in neutral steel, leather and cloth without a coloured glow. A relic uses its own picture if there is one, and the picture of its kind otherwise.

| File | Item | Slot | Draw | Drawn |
|---|---|---|---|---|
| `item/saber.png` | Saber | weapon | a curved single-edged sword | yes |
| `item/spear.png` | Spear | weapon | a leaf-bladed spear | yes |
| `item/longsword.png` | Longsword | weapon | a straight two-handed sword | yes |
| `item/daggers.png` | Twin Daggers | weapon | a pair of matched daggers | yes |
| `item/bow.png` | War Bow | weapon | a tall war bow | yes |
| `item/staff.png` | Staff | weapon | a mage's staff with a bound crystal | yes |
| `item/glaive.png` | Glaive | weapon | a long-hafted glaive | yes |
| `item/fan.png` | Iron Fan | weapon | a folding war fan of iron ribs | yes |
| `item/leathers.png` | Leathers | armour | a boiled leather jerkin | yes |
| `item/chainmail.png` | Chainmail | armour | a mail hauberk | yes |
| `item/scale.png` | Scale Coat | armour | a coat of overlapping scales | yes |
| `item/battlerobe.png` | Battle Robe | armour | a mage's robe over light mail | yes |
| `item/plate.png` | Plate | armour | full plate harness | yes |
| `item/wrap.png` | Shadow Wrap | armour | dark layered wrappings with a hood | yes |
| `item/ring.png` | Ring | trinket | a heavy signet ring | yes |
| `item/amulet.png` | Amulet | trinket | an amulet on a chain | yes |
| `item/talisman.png` | Talisman | trinket | a paper and bone talisman | yes |
| `item/bracer.png` | Bracer | trinket | an engraved bracer | yes |
| `item/earring.png` | Earring | trinket | a single long earring | yes |
| `item/seal.png` | Jade Seal | trinket | a carved jade seal | yes |
| `item/oathkeeper.png` | Oathkeeper (Legendary relic) | weapon | a straight two-handed sword. A sword that was sworn on so often the oaths wore into the steel. | yes |
| `item/windreaver.png` | Windreaver (Legendary relic) | weapon | a curved single-edged sword. Light as a held breath. It has never been parried twice by the same hand. | yes |
| `item/heartstring.png` | Heartstring (Legendary relic) | weapon | a tall war bow. Strung with something that still remembers being loved. | yes |
| `item/ashenmantle.png` | The Ashen Mantle (Legendary relic) | armour | a mage's robe over light mail. Woven from what was left of a circle of mages. It is always faintly warm. | yes |
| `item/wardenplate.png` | Warden's Plate (Legendary relic) | armour | full plate harness. The harness of the first castellan, who never once opened a gate he did not choose to. | yes |
| `item/kingsseal.png` | Seal of the Last King (Legendary relic) | trinket | a carved jade seal. Whoever holds it is obeyed a moment before they speak. | yes |
| `item/stairbrand.png` | Stairbrand (Legendary relic) | weapon | a long-hafted glaive. Left on the thirtieth landing by someone who went on without it. | yes |
| `item/wardeneye.png` | The Warden's Eye (Legendary relic) | trinket | a paper and bone talisman. It blinks, slowly, when you are about to make a mistake. | yes |
| `item/gatefang.png` | Gatefang (Legendary relic) | weapon | a leaf-bladed spear. Pulled from the jaw of something under a gate. It has not finished biting. | yes |
| `item/hollowshroud.png` | The Hollow Shroud (Legendary relic) | armour | dark layered wrappings with a hood. It casts no shadow, and neither do you while you wear it. | yes |
| `item/lanternheart.png` | Lantern Heart (Legendary relic) | trinket | an amulet on a chain. A small light that drinks from every wound you make. | yes |
| `item/worldsedge.png` | World's Edge (Mythic relic) | weapon | a curved single-edged sword. The last thing made by the first smith. It was meant to cut the island free. | yes |
| `item/skysplitter.png` | Skysplitter (Mythic relic) | weapon | a straight two-handed sword. The Tower gives it only to those who no longer need it. | yes |
| `item/laststair.png` | Crown of the Last Stair (Mythic relic) | trinket | a single long earring. There is no floor above the hundredth. This is what is there instead. | yes |
| `item/deeproad.png` | Plate of the Deep Road (Mythic relic) | armour | full plate harness. Forged by the gate itself, for the one who walked all the way down. | yes |
| `item/calamityheart.png` | Heart of the Calamity (Mythic relic) | trinket | an amulet on a chain. It beats once a day. You have learned not to count. | yes |
| `item/firstsilence.png` | Shroud of the First Silence (Mythic relic) | armour | a mage's robe over light mail. A god wore this before there were words to pray with. | yes |
| `item/prayerspear.png` | The Spear That Was a Prayer (Mythic relic) | weapon | a leaf-bladed spear. Every prayer ever aimed at heaven, sharpened. | yes |
| `item/emptythrone.png` | The Empty Throne (Mythic relic) | trinket | a carved jade seal. A seal for a seat nobody is left to fill. | yes |

## Worn on the portrait: `part/v2/<m or f>/<layer>/<key>.png`, 512 × 512, transparent

The player's gear shows on their portrait. Same canvas, pose and anchors as the other portrait layers (see `ART.md`). One file for the masculine set and one for the feminine. The game looks for the relic's own picture first, then the picture of its kind; if neither exists it shows nothing for weapons and trinkets, and for armour the general outfit named below.

- `wpn`: the weapon carried on the back, drawn behind the head and shoulders and above the back hair. Only the part that shows over the shoulders: a hilt, a bow limb, a spear head.
- `fit`: armour, replacing the outfit layer. Cloth that should take the faction colour goes in `<key>.tint.png`.
- `trk`: the trinket, drawn over the outfit: at the throat, the ear or the collar.

| File (under `part/v2/m/` and `part/v2/f/`) | Item | Until drawn | Drawn m | Drawn f |
|---|---|---|---|---|
| `wpn/saber.png` | Saber | not shown | yes | yes |
| `wpn/spear.png` | Spear | not shown | yes | yes |
| `wpn/longsword.png` | Longsword | not shown | yes | yes |
| `wpn/daggers.png` | Twin Daggers | not shown | yes | yes |
| `wpn/bow.png` | War Bow | not shown | yes | yes |
| `wpn/staff.png` | Staff | not shown | yes | yes |
| `wpn/glaive.png` | Glaive | not shown | yes | yes |
| `wpn/fan.png` | Iron Fan | not shown | yes | yes |
| `fit/leathers.png` | Leathers | outfit `tunic` | yes | yes |
| `fit/chainmail.png` | Chainmail | outfit `armor` | yes | yes |
| `fit/scale.png` | Scale Coat | outfit `armor` | yes | yes |
| `fit/battlerobe.png` | Battle Robe | outfit `robe` | yes | yes |
| `fit/plate.png` | Plate | outfit `armor` | yes | yes |
| `fit/wrap.png` | Shadow Wrap | outfit `cloak` | yes | yes |
| `trk/ring.png` | Ring | not shown | yes | yes |
| `trk/amulet.png` | Amulet | not shown | yes | yes |
| `trk/talisman.png` | Talisman | not shown | yes | yes |
| `trk/bracer.png` | Bracer | not shown | yes | yes |
| `trk/earring.png` | Earring | not shown | yes | yes |
| `trk/seal.png` | Jade Seal | not shown | yes | yes |
| `wpn/oathkeeper.png` | Oathkeeper (Legendary relic) | `wpn/longsword.png` | yes | yes |
| `wpn/windreaver.png` | Windreaver (Legendary relic) | `wpn/saber.png` | yes | yes |
| `wpn/heartstring.png` | Heartstring (Legendary relic) | `wpn/bow.png` | yes | yes |
| `fit/ashenmantle.png` | The Ashen Mantle (Legendary relic) | `fit/battlerobe.png` | yes | yes |
| `fit/wardenplate.png` | Warden's Plate (Legendary relic) | `fit/plate.png` | yes | yes |
| `trk/kingsseal.png` | Seal of the Last King (Legendary relic) | `trk/seal.png` | yes | yes |
| `wpn/stairbrand.png` | Stairbrand (Legendary relic) | `wpn/glaive.png` | yes | yes |
| `trk/wardeneye.png` | The Warden's Eye (Legendary relic) | `trk/talisman.png` | yes | yes |
| `wpn/gatefang.png` | Gatefang (Legendary relic) | `wpn/spear.png` | yes | yes |
| `fit/hollowshroud.png` | The Hollow Shroud (Legendary relic) | `fit/wrap.png` | yes | yes |
| `trk/lanternheart.png` | Lantern Heart (Legendary relic) | `trk/amulet.png` | yes | yes |
| `wpn/worldsedge.png` | World's Edge (Mythic relic) | `wpn/saber.png` | yes | yes |
| `wpn/skysplitter.png` | Skysplitter (Mythic relic) | `wpn/longsword.png` | yes | yes |
| `trk/laststair.png` | Crown of the Last Stair (Mythic relic) | `trk/earring.png` | yes | yes |
| `fit/deeproad.png` | Plate of the Deep Road (Mythic relic) | `fit/plate.png` | yes | yes |
| `trk/calamityheart.png` | Heart of the Calamity (Mythic relic) | `trk/amulet.png` | yes | yes |
| `fit/firstsilence.png` | Shroud of the First Silence (Mythic relic) | `fit/battlerobe.png` | yes | yes |
| `wpn/prayerspear.png` | The Spear That Was a Prayer (Mythic relic) | `wpn/spear.png` | yes | yes |
| `trk/emptythrone.png` | The Empty Throne (Mythic relic) | `trk/seal.png` | yes | yes |

## In battle

The 3D figure of the player already shows the kind of weapon and armour worn (sword, spear, daggers, bow or staff; plate, scale, mail, leather, robe or wrap) and tints the weapon by rarity. That needs no pictures. Relics use the shape of their kind.

## Reserved, not shown yet

These names are set aside so pictures can be made ahead of the code: element emblems `skill/el-<element>.png` (fire, light, wind, div, ice, steel, poison, chaos) and synergy emblems `skill/syn-<a>+<b>.png` (28 pairs, such as `skill/syn-fire+ice.png` for Frostfire).

**171 of 171 slots drawn.**
