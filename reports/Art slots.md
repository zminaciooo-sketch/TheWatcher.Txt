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
| `item/hammer.png` | War Hammer | weapon | a long-hafted war hammer | yes |
| `item/halberd.png` | Halberd | weapon | a halberd: axe blade, spike and hook on a long shaft | yes |
| `item/rapier.png` | Rapier | weapon | a slim thrusting sword with a swept guard | yes |
| `item/crossbow.png` | Crossbow | weapon | a heavy crossbow with a steel prod | yes |
| `item/knives.png` | Throwing Knives | weapon | a bandolier of flat throwing knives | yes |
| `item/wand.png` | Wand | weapon | a short wand of pale wood with a metal cap | yes |
| `item/greataxe.png` | Greataxe | weapon | a two-handed axe with a broad bearded blade | yes |
| `item/whip.png` | Chain Whip | weapon | a segmented chain whip, coiled | yes |
| `item/gambeson.png` | Gambeson | armour | a quilted padded coat | yes |
| `item/brigandine.png` | Brigandine | armour | a riveted coat of plates under cloth | yes |
| `item/lamellar.png` | Lamellar | armour | a coat of laced lamellar plates | yes |
| `item/pilgrimcoat.png` | Pilgrim Coat | armour | a long travelling coat with prayer cords | yes |
| `item/hide.png` | Hide Armour | armour | a heavy coat of furred hide | yes |
| `item/duelcoat.png` | Duelling Coat | armour | a close-cut fencing coat with one padded shoulder | yes |
| `item/brooch.png` | Brooch | trinket | a cloak brooch | yes |
| `item/circlet.png` | Circlet | trinket | a thin metal circlet | yes |
| `item/charm.png` | Charm | trinket | a small carved charm on a cord | yes |
| `item/beads.png` | Prayer Beads | trinket | a loop of prayer beads | yes |
| `item/horn.png` | War Horn | trinket | a banded signal horn | yes |
| `item/compass.png` | Compass | trinket | a brass compass | yes |
| `item/signet.png` | Signet | trinket | a seal stamp worn on a cord | yes |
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
| `wpn/hammer.png` | War Hammer | not shown | yes | yes |
| `wpn/halberd.png` | Halberd | not shown | yes | yes |
| `wpn/rapier.png` | Rapier | not shown | yes | yes |
| `wpn/crossbow.png` | Crossbow | not shown | yes | yes |
| `wpn/knives.png` | Throwing Knives | not shown | yes | yes |
| `wpn/wand.png` | Wand | not shown | yes | yes |
| `wpn/greataxe.png` | Greataxe | not shown | yes | yes |
| `wpn/whip.png` | Chain Whip | not shown | yes | yes |
| `fit/gambeson.png` | Gambeson | outfit `tunic` | yes | yes |
| `fit/brigandine.png` | Brigandine | outfit `armor` | yes | yes |
| `fit/lamellar.png` | Lamellar | outfit `armor` | yes | yes |
| `fit/pilgrimcoat.png` | Pilgrim Coat | outfit `robe` | yes | yes |
| `fit/hide.png` | Hide Armour | outfit `tunic` | yes | yes |
| `fit/duelcoat.png` | Duelling Coat | outfit `cloak` | yes | yes |
| `trk/brooch.png` | Brooch | not shown | yes | yes |
| `trk/circlet.png` | Circlet | not shown | yes | yes |
| `trk/charm.png` | Charm | not shown | yes | yes |
| `trk/beads.png` | Prayer Beads | not shown | yes | yes |
| `trk/horn.png` | War Horn | not shown | yes | yes |
| `trk/compass.png` | Compass | not shown | yes | yes |
| `trk/signet.png` | Signet | not shown | yes | yes |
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

## Signature skills: `skill/sig-<id>.png`, 256 × 256

One named skill that belongs to one foe (`www/sigs.js`). Shown on the person's page and named on screen when it is used. Same rules as the skill icons. These are counted with the slots above.

| File | Skill | Whose | What the player sees | Drawn |
|---|---|---|---|---|
| `skill/sig-portcullis.png` | Portcullis | Gate Warden | A wall of force crosses the floor. There is one gap in it. | yes |
| `skill/sig-antler.png` | Antler Rush | Bonewood Stag | Three charges, one after another. Step aside from each. | yes |
| `skill/sig-lastverse.png` | The Last Verse | Drowned Choir | The song turns outward in a spiral. Walk between the notes. | yes |
| `skill/sig-lightsout.png` | Lights Out | Lantern Eater | The lanterns go out one by one, each over your head. | yes |
| `skill/sig-brine.png` | Brine Furrow | Salt Wyrm | Two furrows cross where you stand, then two more. | yes |
| `skill/sig-toground.png` | Run to Ground | Ash Hound | It is behind you. Move before it lands. | yes |
| `skill/sig-oathiron.png` | Oath of Iron | Rust Paladin | The ground round it is about to break. Get clear. | yes |
| `skill/sig-secondself.png` | Second Self | Mirror Fiend | It is behind you, and then it is behind you again. | yes |
| `skill/sig-flies.png` | Benediction of Flies | Carrion Saint | Do not be standing there when it settles: what it takes from you, it keeps. | yes |
| `skill/sig-everyeye.png` | Every Eye Opens | Thousand-Eyed Toad | Three volleys, each aimed where you are. | yes |
| `skill/sig-shatter.png` | Shatter Coil | Glass Serpent | A ring closes round you. Stay in the middle, then leave. | yes |
| `skill/sig-planting.png` | Planting Season | Night Gardener | What it plants comes up all at once. Remember where. | yes |
| `skill/sig-footfall.png` | Footfall | Marrow Colossus | One step breaks the ground near it. The second breaks more. | yes |
| `skill/sig-undertow.png` | Undertow | Laughing Tide | It drags you in. Fight the pull and get out from under it. | yes |
| `skill/sig-breathin.png` | The Gate Breathes In | the Heart of the Gate | Everything is pulled toward the Heart, and then the roof comes down. | yes |
| `skill/sig-oathbound.png` | Two Hundred Years | the oathbound | It has stood guard this long. Its charges do not stop at one. | yes |
| `skill/sig-galelost.png` | The Race Run Again | the gale that lost | The wind crosses the floor twice. Do not be in its lanes. | yes |
| `skill/sig-bowshadow.png` | An Answer With Teeth | the bow's shadow | Three flights of arrows, each where you stand. | yes |
| `skill/sig-archmage.png` | What She Was Casting | the ashen archmage | The spell she died in the middle of, finished at last. | yes |
| `skill/sig-castellan.png` | The Gate Stays Shut | the first castellan | A wall with one gap. He has held it against better than you. | yes |
| `skill/sig-graveless.png` | By What Right | the king without a grave | He calls you to him, and judges what arrives. | yes |
| `skill/sig-firstsmith.png` | The Bellows | the first smith | The forge floor breaks, and breaks wider. | yes |
| `skill/sig-oru.png` | Every Door At Once | oru, keeper of doors | Doors open under your feet, one after another. | yes |
| `skill/sig-selvane.png` | The Kind Lie | selvane, the kind lie | She is not where you see her. | yes |
| `skill/sig-watcher.png` | It Looks Back | the one who watches | You are seen from every side at once. | yes |
| `skill/sig-aldric.png` | The King's Peace | Aldric Vael | A line is drawn across the floor. One place is left to stand. | yes |
| `skill/sig-ysolde.png` | Vael's Daughter | Ysolde Vael | She comes three times. She has practised this since she could walk. | yes |
| `skill/sig-garrick.png` | Twenty Years Unbeaten | Garrick Hale | He is behind you before you saw him move. | yes |
| `skill/sig-veyra.png` | The Spire Falls | Veyra Namgung | Ash rains where you stand. | yes |
| `skill/sig-kael.png` | Dokgo Lattice | Kael Dokgo | Two lines of fire cross, then two more. | yes |
| `skill/sig-hyerin.png` | White Lotus Wheel | Hyerin Baek | A wheel of light turns outward from her. | yes |
| `skill/sig-rurik.png` | Drake Standard | Rurik Drake | He calls the charge three times, and leads each one. | yes |
| `skill/sig-corvin.png` | Ashdown Feint | Corvin Ashdown | He steps out of your sight and into your back. | yes |
| `skill/sig-jaeho.png` | Ten Thousand Steps | Jaeho Kwon | The floor shakes where he lands, and again. | yes |
| `skill/sig-matthias.png` | Fairweather Sermon | Matthias Fairweather | A ring of light closes round you. | yes |
| `skill/sig-liora.png` | Mercy Withheld | Liora Yoon | What her light takes from you mends her. | yes |
| `skill/sig-dorian.png` | Grave Oath | Dorian Graves | The ground round him breaks. | yes |
| `skill/sig-vesna.png` | The Drowned Bell | Vesna Graves | It tolls, and you are pulled toward the sound. | yes |
| `skill/sig-ravenna.png` | Rook's Gambit | Ravenna Rook | She has already left knives where you mean to stand. | yes |
| `skill/sig-cassian.png` | Voss Flourish | Cassian Voss | Three fans of knives, each thrown where you are. | yes |
| `skill/sig-lucan.png` | Plum Blossom Palm | Lucan Moyong | He is behind you. Then he is behind you. | yes |
| `skill/sig-bastien.png` | Kingsgrave Stillness | Bastien Oake | He does not move. The ground does. | yes |
| `skill/sig-kestrel.png` | Salt Market Snare | Kestrel Ryu | Snares, laid where you were going. | yes |
| `skill/sig-c_sword.png` | Cross Cut | anyone who is a sword, blade, warlord | Two cuts cross where you stand. | yes |
| `skill/sig-c_mage.png` | Falling Stars | anyone who is a mage, arcanist | Fire falls where you stand. | yes |
| `skill/sig-c_rogue.png` | Back Step | anyone who is a rogue | They are behind you. | yes |
| `skill/sig-c_priest.png` | Closing Prayer | anyone who is a priest, saint | A ring of light closes round you. | yes |
| `skill/sig-c_monk.png` | Earth Step | anyone who is a monk | The ground round them breaks. | yes |
| `skill/sig-c_hunter.png` | Three Flights | anyone who is a hunter | Three flights of arrows. | yes |
| `skill/sig-c_noble.png` | Stand Aside | anyone who is a noble | A line is drawn across the floor with one gap. | yes |
| `skill/sig-c_scholar.png` | Worked Example | anyone who is a scholar | A spiral of sparks, exactly as written. | yes |
| `skill/sig-c_smith.png` | Hammerfall | anyone who is a smith | The ground round them breaks. | yes |
| `skill/sig-c_farmer.png` | Bull Rush | anyone who is a farmer | They come at you three times. | yes |
| `skill/sig-c_any.png` | All In | anyone who is a person without a calling | They come at you three times. | yes |

## Arena logical visual coverage (separate from skill/item counts)

The optional illustrated combat mode uses packed animated art, not duplicate one-off static files at the historical logical names. Gift cards use existing skill icons or six new icons and are available in either render mode. The table maps each logical slot to actual physical files; pending rows retain native fallback.

| Logical slot | What it is | Actual art (representative atlas or alias) | Status |
|---|---|---|---|
| `gate/player.png` | You, generic weapon families | `combat/directional-front-red.png`, `combat/directional-rear-red.png` | illustrated |
| `gate/duellist.png` | Named human duellist; nonhuman/unknown retains fallback | `combat/directional-front-red.png`, `combat/directional-rear-red.png` | illustrated |
| `gate/companion.png` | Named companion, role-specific art | `combat/ranged-bow-front-red.png`, `combat/ranged-staff-front-red.png`, `combat/ranged-wand-front-red.png` | illustrated |
| `gate/enemy-grunt.png` | Enemy kind: grunt | `combat/grunt-front.png`, `combat/grunt-rear.png` | illustrated |
| `gate/enemy-fast.png` | Enemy kind: fast | `combat/fast-front.png`, `combat/fast-rear.png` | illustrated |
| `gate/enemy-brute.png` | Enemy kind: brute | `combat/brute-front.png`, `combat/brute-rear.png` | illustrated |
| `gate/enemy-spit.png` | Enemy kind: spit | `combat/spit-front.png`, `combat/spit-rear.png` | illustrated |
| `gate/enemy-dash.png` | Enemy kind: dash | `combat/dash-front.png`, `combat/dash-rear.png` | illustrated |
| `gate/enemy-elite.png` | Enemy kind: elite | `combat/elite-front.png`, `combat/elite-rear.png` | illustrated |
| `gate/enemy-boss.png` | Enemy kind: boss, exact named models; unknown entities retain glyph | `combat/boss-portcullis-front.png`, `combat/boss-breathin-front.png` | illustrated |
| `gate/lord-gate-warden.png` | Gate lord: Gate Warden | `combat/boss-portcullis-front.png`, `combat/boss-portcullis-rear.png` | illustrated |
| `gate/lord-bonewood-stag.png` | Gate lord: Bonewood Stag | `combat/boss-antler-front.png`, `combat/boss-antler-rear.png` | illustrated |
| `gate/lord-drowned-choir.png` | Gate lord: Drowned Choir | `combat/boss-lastverse-front.png`, `combat/boss-lastverse-rear.png` | illustrated |
| `gate/lord-lantern-eater.png` | Gate lord: Lantern Eater | `combat/boss-lightsout-front.png`, `combat/boss-lightsout-rear.png` | illustrated |
| `gate/lord-salt-wyrm.png` | Gate lord: Salt Wyrm | `combat/boss-brine-front.png`, `combat/boss-brine-rear.png` | illustrated |
| `gate/lord-ash-hound.png` | Gate lord: Ash Hound | `combat/boss-toground-front.png`, `combat/boss-toground-rear.png` | illustrated |
| `gate/lord-rust-paladin.png` | Gate lord: Rust Paladin | `combat/boss-oathiron-front.png`, `combat/boss-oathiron-rear.png` | illustrated |
| `gate/lord-mirror-fiend.png` | Gate lord: Mirror Fiend | `combat/boss-secondself-front.png`, `combat/boss-secondself-rear.png` | illustrated |
| `gate/lord-carrion-saint.png` | Gate lord: Carrion Saint | `combat/boss-flies-front.png`, `combat/boss-flies-rear.png` | illustrated |
| `gate/lord-thousand-eyed-toad.png` | Gate lord: Thousand-Eyed Toad | `combat/boss-everyeye-front.png`, `combat/boss-everyeye-rear.png` | illustrated |
| `gate/lord-glass-serpent.png` | Gate lord: Glass Serpent | `combat/boss-shatter-front.png`, `combat/boss-shatter-rear.png` | illustrated |
| `gate/lord-night-gardener.png` | Gate lord: Night Gardener | `combat/boss-planting-front.png`, `combat/boss-planting-rear.png` | illustrated |
| `gate/lord-marrow-colossus.png` | Gate lord: Marrow Colossus | `combat/boss-footfall-front.png`, `combat/boss-footfall-rear.png` | illustrated |
| `gate/lord-laughing-tide.png` | Gate lord: Laughing Tide | `combat/boss-undertow-front.png`, `combat/boss-undertow-rear.png` | illustrated |
| `gate/lord-heart.png` | The Heart of the Gate | `combat/boss-breathin-front.png`, `combat/boss-breathin-rear.png` | illustrated |
| `gate/gift-might.png` | Gift: Might. Your blows and skills hit 20% harder | `skill/smite.png` | illustrated |
| `gate/gift-haste.png` | Gift: Quick hands. You strike 12% more often | `skill/frenzy.png` | illustrated |
| `gate/gift-reach.png` | Gift: Long reach. Everything you do reaches 15% further | `skill/rlance.png` | illustrated |
| `gate/gift-swift.png` | Gift: Fleet. You move 10% faster | `skill/step.png` | illustrated |
| `gate/gift-vigor.png` | Gift: Vigour. Health +20%, and you are healed that much | `gate/gift-vigor.png` | illustrated |
| `gate/gift-mend.png` | Gift: Second breath. You mend every second, once four seconds have passed without being hit | `skill/mend.png` | illustrated |
| `gate/gift-magnet.png` | Gift: Gathering. Shards come to you from further away | `gate/gift-magnet.png` | illustrated |
| `gate/gift-guard.png` | Gift: Thick hide. Blows hurt 8% less | `skill/iron.png` | illustrated |
| `gate/gift-keen.png` | Gift: Keen eye. Critical hits +10%, and they hit harder | `skill/mark.png` | illustrated |
| `gate/gift-multi.png` | Gift: Twin stroke. Your weapon strikes once more each time | `gate/gift-multi.png` | illustrated |
| `gate/gift-orbit.png` | Gift: Circling blades. A blade circles you and cuts what it touches. One more each level | `skill/whirl.png` | illustrated |
| `gate/gift-storm.png` | Gift: Calling storm. Lightning falls on something near you. One more bolt each level | `skill/storm.png` | illustrated |
| `gate/gift-nova.png` | Gift: Winter ring. A ring of cold bursts from you, hurting and slowing | `skill/winter.png` | illustrated |
| `gate/gift-arcane.png` | Gift: Open channels. Your battle skills come 15% sooner | `skill/spark.png` | illustrated |
| `gate/pair-tempest.png` | Pairing: Tempest. Every bolt leaps on to a second enemy | `skill/chain.png` | illustrated |
| `gate/pair-wheel.png` | Pairing: Great wheel. Your blades turn twice as fast and cut twice as deep | `gate/pair-wheel.png` | illustrated |
| `gate/pair-winter.png` | Pairing: Deep winter. The ring comes twice as often, and each one mends you | `gate/pair-winter.png` | illustrated |
| `gate/pair-reaper.png` | Pairing: Reaping. Blows hit twice as hard against anything under a third of its health | `skill/exec.png` | illustrated |
| `gate/pair-bulwark.png` | Pairing: Bulwark. When you are hurt, the blow bursts back at everything near you | `gate/pair-bulwark.png` | illustrated |

## Location scenes (towns, taverns, villages, castles)

1200 × 450 JPG, consistent with the existing scene/town and scene/tavern illustrations. Cycles 69–70 exposed eight village livelihoods and six castle identities. Each route uses its native stable key, with generic fallback if missing; the sacked-market variant is a shared mapped scene. These newly assigned slots are counted separately from 288 skill/item/worn slots.

| File | Scene brief | Drawn |
|---|---|---|
| `scene/town-smith.jpg` | its smiths. Hammers from first light. Half the swords in the realm were born in this smoke. | yes |
| `scene/town-loom.jpg` | its looms and tanneries. The river runs three colours below the dye works, and the whole town smells of oak bark. | yes |
| `scene/town-charm.jpg` | its charm-makers. Every second door has a bead curtain and somebody behind it who can fix your luck for a price. | yes |
| `scene/town-grain.jpg` | its granaries. Wagons queue at the weigh-house from dawn. Bread here is the cheapest you will ever eat. | yes |
| `scene/town-herb.jpg` | its apothecaries. Drying racks on every roof, and a smell that is half kitchen and half sickroom. | yes |
| `scene/town-salt.jpg` | its salt pans and fish sheds. Gulls, nets, and white pans to the horizon. Everything is a little damp and a little salted. | yes |
| `scene/town-book.jpg` | its copyists. Quiet streets, ink-stained thumbs, and more people who can read than anywhere else you have been. | yes |
| `scene/town-sacked.jpg` | Small unwalled market town after a raid: shuttered stalls, barred inn door, emptied street and overturned cart. | yes |
| `scene/tavern-rough.jpg` | Sawdust, a cracked mirror, and a landlord who keeps a cudgel where you can see it. | yes |
| `scene/tavern-merry.jpg` | A fiddle that never stops, a fire too big for the room, and somebody always halfway through a song. | yes |
| `scene/tavern-quiet.jpg` | Low voices, high-backed settles, and a pot of something that has been on the fire since last winter. | yes |
| `scene/tavern-sharp.jpg` | Clean tables, quick eyes, and a board by the hearth with a knife stuck in the middle of it. | yes |
| `scene/tavern-old.jpg` | Smoke-black beams and a corner by the fire that belongs to whoever has the longest story. | yes |
| `scene/village-orchard.jpg` | Apple trees right up to the doors, and a press that has not been dry since harvest. | yes |
| `scene/village-sheep.jpg` | Dry-stone walls, more sheep than people, and dogs that watch you the whole way in. | yes |
| `scene/village-bees.jpg` | Straw hives along every south wall. The honey is famous and so is the mead. | yes |
| `scene/village-river.jpg` | Eel traps and flat boats. The smokehouse is the biggest building in the place. | yes |
| `scene/village-charcoal.jpg` | Stacks smouldering in the trees and a whole village with soot to the elbows. | yes |
| `scene/village-shrine.jpg` | A stone older than the village with fresh flowers on it every morning. | yes |
| `scene/village-horses.jpg` | Paddocks, a farrier, and children who ride before they walk. | yes |
| `scene/village-hops.jpg` | Poles in rows up the hillside and a brewhouse that scents the whole valley. | yes |
| `scene/castle-yard.jpg` | The yard is never empty. Somebody is always being knocked down in it, and somebody else is always laughing. | yes |
| `scene/castle-armoury.jpg` | The armourer here will tell you what is wrong with your company's kit before you have dismounted. | yes |
| `scene/castle-table.jpg` | The hall keeps an open table, and a seat at it says a good deal about where you stand. | yes |
| `scene/castle-chapel.jpg` | A chapel is cut into the rock under the keep, cold in summer and quiet always. | yes |
| `scene/castle-stables.jpg` | The stables are finer than the hall, and the grooms know it. | yes |
| `scene/castle-watch.jpg` | From the watchtower you can see two days' ride in every direction, and the watch misses nothing. | yes |

**27/27 location scene variations drawn.**

## Elemental boon icons (D-30)

256 × 256 PNG, central circle-safe subject. Drawn is manifest presence, not a physical phone test.

| File | Branch | Boon | Effect | Drawn |
|---|---|---|---|---|
| `tree/fire.t1.png` | Fire | Fire affinity | Strength +6 | yes |
| `tree/fire.t3.png` | Fire | Hot blood | Attack +6% | yes |
| `tree/fire.t5.png` | Fire | Forge heart | Attack +10% | yes |
| `tree/fire.s1.png` | Fire | Searing | Critical hits +6% | yes |
| `tree/fire.s2.png` | Fire | Embers | Skills hit 6% harder | yes |
| `tree/light.t1.png` | Lightning | Lightning affinity | Magic +6 | yes |
| `tree/light.t3.png` | Lightning | Charged | Skills hit 10% harder | yes |
| `tree/light.t5.png` | Lightning | Live wire | Skills are ready 10% sooner | yes |
| `tree/light.s1.png` | Lightning | Overload | Skills hit 8% harder | yes |
| `tree/light.s2.png` | Lightning | Crackle | Critical hits +6% | yes |
| `tree/wind.t1.png` | Wind | Wind affinity | Agility +6 | yes |
| `tree/wind.t3.png` | Wind | Fleet | You move 8% faster in battle | yes |
| `tree/wind.t5.png` | Wind | Gale hands | You attack 8% faster | yes |
| `tree/wind.s1.png` | Wind | Sharp air | Critical hits +6% | yes |
| `tree/wind.s2.png` | Wind | Featherstep | You move 6% faster in battle | yes |
| `tree/div.t1.png` | Divinity | Divinity affinity | Charm +6 | yes |
| `tree/div.t3.png` | Divinity | Blessed | Health +10% | yes |
| `tree/div.t5.png` | Divinity | Anointed | Blows hurt 5% less | yes |
| `tree/div.s1.png` | Divinity | Shepherd | Your side starts every battle with better morale | yes |
| `tree/div.s2.png` | Divinity | Vigil | Your soldiers have 8% more health | yes |
| `tree/ice.t1.png` | Ice | Ice affinity | Wit +6 | yes |
| `tree/ice.t3.png` | Ice | Cold skin | Blows hurt 5% less | yes |
| `tree/ice.t5.png` | Ice | Glacier | Blows hurt 8% less | yes |
| `tree/ice.s1.png` | Ice | Winter heart | Health +8% | yes |
| `tree/ice.s2.png` | Ice | Clear head | Skills are ready 8% sooner | yes |
| `tree/steel.t1.png` | Steel | Steel affinity | Strength +6 | yes |
| `tree/steel.t3.png` | Steel | Drilled | Your soldiers hit 6% harder | yes |
| `tree/steel.t5.png` | Steel | Veterans | Your soldiers have 10% more health | yes |
| `tree/steel.s1.png` | Steel | Quartermaster | Room for 6 more in the company | yes |
| `tree/steel.s2.png` | Steel | Whetstone | Attack +6% | yes |
| `tree/poison.t1.png` | Poison | Poison affinity | Luck +6 | yes |
| `tree/poison.t3.png` | Poison | Patient | Critical hits +6% | yes |
| `tree/poison.t5.png` | Poison | Virulent | Skills hit 8% harder | yes |
| `tree/poison.s1.png` | Poison | Bitter | Attack +5% | yes |
| `tree/poison.s2.png` | Poison | Mithridate | Blows hurt 4% less | yes |
| `tree/chaos.t1.png` | Chaos | Chaos affinity | Magic +6 | yes |
| `tree/chaos.t3.png` | Chaos | Unbound | Skills hit 8% harder | yes |
| `tree/chaos.t5.png` | Chaos | Ruinous | Attack +8% | yes |
| `tree/chaos.s1.png` | Chaos | Wild | Critical hits +8% | yes |
| `tree/chaos.s2.png` | Chaos | Thick blood | Health +8% | yes |

**40/40 boon icons drawn.**

## Ways of life boon icons (D-31)

256 × 256 PNG, central circle-safe subject. Drawn is manifest presence, not a physical phone test.

| File | Branch | Boon | Effect | Drawn |
|---|---|---|---|---|
| `tree/command.t1.png` | Command | Sergeant | Room for 4 more in the company | yes |
| `tree/command.t2.png` | Command | Drillmaster | Your soldiers hit 6% harder | yes |
| `tree/command.t3.png` | Command | Paymaster | Wages cost 10% less | yes |
| `tree/command.t4.png` | Command | Standard-bearer | Your side starts every battle with better morale | yes |
| `tree/command.t5.png` | Command | Captain of hundreds | Room for 10 more in the company | yes |
| `tree/command.s1.png` | Command | Field surgeon | Your soldiers have 8% more health | yes |
| `tree/command.s2.png` | Command | Iron discipline | Your soldiers hit 6% harder and have 6% more health | yes |
| `tree/command.u.png` | Command | Grand Marshal | Room for 20 more in the company. Your soldiers hit 15% harder and have 15% more health | yes |
| `tree/trade.t1.png` | Trade | Sharp eye | Everything you buy costs 6% less | yes |
| `tree/trade.t2.png` | Trade | Haggler | Everything you sell fetches 15% more | yes |
| `tree/trade.t3.png` | Trade | Ledger | Wages cost 8% less | yes |
| `tree/trade.t4.png` | Trade | Caravan friend | Everything you buy costs 10% less | yes |
| `tree/trade.t5.png` | Trade | Factor | Everything you sell fetches 25% more | yes |
| `tree/trade.s1.png` | Trade | Trusted customer | Everything you buy costs 5% less | yes |
| `tree/trade.s2.png` | Trade | Silver tongue | Chance to talk your way out +8% | yes |
| `tree/trade.u.png` | Trade | Merchant Prince | You buy 15% cheaper, sell 40% dearer, and wages cost 15% less | yes |
| `tree/shadow.t1.png` | Shadow | Soft step | Chance to slip away +8% | yes |
| `tree/shadow.t2.png` | Shadow | Knife work | Critical hits +6% | yes |
| `tree/shadow.t3.png` | Shadow | Liar | Chance to talk your way out +8% | yes |
| `tree/shadow.t4.png` | Shadow | Night eyes | Chance to slip away or rob by night +12% | yes |
| `tree/shadow.t5.png` | Shadow | Throat-cutter | Critical hits +10% | yes |
| `tree/shadow.s1.png` | Shadow | Quick hands | Attack speed +5% | yes |
| `tree/shadow.s2.png` | Shadow | Light feet | Speed +6% | yes |
| `tree/shadow.u.png` | Shadow | Unseen | Chance to slip away +25%, to talk your way out +10%, and critical hits +12% | yes |
| `tree/crown.t1.png` | Crown | Steward's ear | Your land pays 10% more | yes |
| `tree/crown.t2.png` | Crown | Banner | Your side starts every battle with better morale | yes |
| `tree/crown.t3.png` | Crown | Tax rolls | Your land pays 15% more | yes |
| `tree/crown.t4.png` | Crown | Levy | Room for 8 more in the company | yes |
| `tree/crown.t5.png` | Crown | Granaries | Your land pays 25% more | yes |
| `tree/crown.s1.png` | Crown | Presence | Chance to talk your way out +6% | yes |
| `tree/crown.s2.png` | Crown | Household guard | Your soldiers have 8% more health | yes |
| `tree/crown.u.png` | Crown | Sovereign | Your land pays 60% more. Room for 12 more in the company, and better morale | yes |
| `tree/fellow.t1.png` | Fellowship | Open hand | A fourth companion can travel with you | yes |
| `tree/fellow.t2.png` | Fellowship | Shared fire | Your side starts every battle with better morale | yes |
| `tree/fellow.t3.png` | Fellowship | Shield-mate | Blows hurt you 5% less | yes |
| `tree/fellow.t4.png` | Fellowship | Second wind | Health +8% | yes |
| `tree/fellow.t5.png` | Fellowship | Band of five | A fifth companion can travel with you | yes |
| `tree/fellow.s1.png` | Fellowship | Good word | Chance to talk your way out +6% | yes |
| `tree/fellow.s2.png` | Fellowship | Watchful friends | Chance to slip away +8% | yes |
| `tree/fellow.u.png` | Fellowship | Sworn Company | A sixth companion can travel with you. Health +10% and attack +10% | yes |

**40/40 boon icons drawn.**

## Trade goods (cycle 119)

256 × 256 PNG. Each is a native sack/crate of goods.

| File | Good | Drawn |
|---|---|---|
| `item/good-ironware.png` | Ironware | yes |
| `item/good-cloth.png` | Cloth | yes |
| `item/good-charms.png` | Charms | yes |
| `item/good-grain.png` | Grain | yes |
| `item/good-herbs.png` | Herbs | yes |
| `item/good-salt.png` | Salt | yes |
| `item/good-books.png` | Books | yes |

**7/7 goods icons drawn.**

## World map artwork (D-32)

Seeded geography stays in code. Prepared assets are separate from the renderer, do not claim a slot is shown until wired.

| File | Spec | Runtime status | Drawn |
|---|---|---|---|
| `map/ground-wood.jpg` | 512 × 512 seamless land texture | live | yes |
| `map/ground-peak.jpg` | 512 × 512 seamless land texture | live | yes |
| `map/ground-ruin.jpg` | 512 × 512 seamless land texture | live | yes |
| `map/ground-town.jpg` | 512 × 512 seamless land texture | live | yes |
| `map/ground-port.jpg` | 512 × 512 seamless land texture | live | yes |
| `map/ground-keep.jpg` | 512 × 512 seamless land texture | live | yes |
| `map/ground-sea.jpg` | 512 × 512 seamless sea texture | live | yes |
| `map/trees.png` | 512 × 512 atlas, 16 transparent stamps | live | yes |
| `map/peaks.png` | 512 × 512 atlas, 16 transparent stamps | live | yes |
| `map/fields.png` | 512 × 512 atlas, 16 transparent stamps | live | yes |
| `map/road.png` | 256 × 64 horizontal repeat | prepared; native dashed roads retained | yes |
| `map/frame.png` | 1600 × 720 optional transparent edge | optional, not wired | yes |

**12/12 map art files drawn.**

## Neutral portrait profile (D-50)

512 × 512 RGBA, matching every existing v2 m/f filename. Artwork files only; routing belongs to the director.

| Layer | Drawn | Mapped |
|---|---:|---:|
| acc | 6 | 6 |
| beard | 4 | 4 |
| brow | 5 | 5 |
| ears | 2 | 2 |
| eyes | 10 | 10 |
| face | 5 | 5 |
| fit | 31 | 31 |
| hb | 9 | 9 |
| head | 9 | 9 |
| hf | 10 | 10 |
| lips | 2 | 2 |
| mark | 8 | 8 |
| nose | 3 | 3 |
| trk | 19 | 19 |
| wpn | 24 | 24 |

**147/147 neutral profile files drawn.**

## In battle

Existing 3D fallback remains optional. Illustrated combat (experimental) maps real troop IDs to reuseable animated weapon families and creature atlases in art/combat; see ART.md and the 2D brief. Exact character shape/gear mapping remains work in progress.

## Reserved, not shown yet

These names are set aside so pictures can be made ahead of the code: element emblems `skill/el-<element>.png` (fire, light, wind, div, ice, steel, poison, chaos) and synergy emblems `skill/syn-<a>+<b>.png` (28 pairs, such as `skill/syn-fire+ice.png` for Frostfire).

**288 of 288 slots drawn.** 44 logical arena slots mapped to real art, 0 still pending (separate from above).
