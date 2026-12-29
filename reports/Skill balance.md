# Skill balance

Made by `node tools/skill-balance.js 5` with the game's own battle engine. Each fight is first made even: the enemy is scaled until the hero, with no skills, wins about half the time. Then one skill is carried alone at level 3 and cast whenever it is ready and useful, and the enemy is made stronger until the fight is even again.

The number is how much stronger an enemy the skill lets you meet evenly. +20% means the skill is worth a fifth more enemy. 5 battles per step, so differences of a few points are noise. Gear rows count both the power a piece adds and its effects.

| Even fights | early field | middle field | late field | early duel | middle duel | late duel |
|---|---|---|---|---|---|---|
| enemy scale | 0.63 | 1.13 | 1.62 | 0.84 | 0.88 | 0.86 |
| seconds, no skills | 35 | 41 | 51 | 14 | 12 | 11 |

## Strikes

| Skill | Element | Rank | Wait | early field | middle field | late field | early duel | middle duel | late duel | Field mean | Duel mean |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Ember Bolt | fire | D | 12s | +78% | +26% | +25% | +12% | +6% | +8% | +43% | +9% |
| Frost Lance | ice | D | 12s | +35% | +25% | +16% | +19% | +10% | +10% | +25% | +13% |
| Crescent Slash | wind | D | 12s | +79% | +27% | +22% | +12% | +6% | +8% | +43% | +9% |
| Hunter's Mark | not on the tree | C | 16s | +39% | +7% | +9% | +38% | +20% | +23% | +18% | +27% |
| Blood Tithe | chaos | C | 12s | +92% | +25% | +23% | +18% | +10% | +11% | +47% | +13% |
| Smite | div | C | 12s | +102% | +29% | +22% | +15% | +6% | +8% | +51% | +10% |
| Storm Tongue | light | C | 12s | +74% | +28% | +21% | +15% | +6% | +8% | +41% | +10% |
| Venom Edge | poison | C | 16s | +42% | +8% | +3% | +33% | +20% | +20% | +18% | +24% |
| Blade Memory | steel | C | 12s | +84% | +28% | +16% | +15% | +6% | +8% | +43% | +10% |
| Loose! | not on the tree | B | 20s | +17% | -1% | +9% | +13% | +2% | +1% | +8% | +5% |
| Hex | chaos | B | 16s | +62% | +17% | +13% | +45% | +26% | +29% | +31% | +33% |
| Radiant Lance | div | B | 16s | +160% | +33% | +26% | +34% | +14% | +16% | +73% | +22% |
| Wildfire | fire | B | 16s | +176% | +52% | +31% | +31% | +12% | +14% | +86% | +19% |
| Whiteout | ice | B | 20s | +73% | +28% | +18% | +25% | +13% | +14% | +40% | +18% |
| Chain Lightning | light | B | 16s | +97% | +24% | +25% | +25% | +10% | +13% | +48% | +16% |
| Miasma | poison | B | 20s | +157% | +43% | +30% | +27% | +11% | +13% | +76% | +17% |
| Whirlwind | steel | B | 16s | +134% | +42% | +26% | +23% | +8% | +9% | +67% | +13% |
| Quickstep | wind | B | 16s | +157% | +32% | +25% | +26% | +13% | +14% | +71% | +18% |
| Grave Whisper | not on the tree | A | 16s | +155% | +31% | +22% | +35% | +13% | +12% | +69% | +20% |
| Headsman's Stroke | not on the tree | A | 16s | +48% | +11% | +11% | +39% | +16% | +16% | +23% | +24% |
| Unmaking | chaos | S | 24s | +53% | +6% | +3% | +62% | +31% | +29% | +20% | +41% |
| Wrath of Heaven | div | S | 28s | +218% | +51% | +37% | +63% | +23% | +22% | +102% | +36% |
| Sun Lance | fire | S | 16s | +249% | +50% | +36% | +62% | +26% | +26% | +112% | +38% |
| Absolute Zero | ice | S | 28s | +206% | +40% | +34% | +62% | +33% | +31% | +93% | +42% |
| Heaven's Judgment | light | S | 24s | +119% | +19% | +19% | +86% | +55% | +52% | +52% | +64% |
| Black Tide | poison | S | 16s | +173% | +41% | +32% | +58% | +23% | +22% | +82% | +34% |
| Thousand Cuts | steel | S | 24s | +204% | +42% | +30% | +56% | +19% | +18% | +92% | +31% |
| Tempest | wind | S | 24s | +204% | +48% | +39% | +54% | +15% | +16% | +97% | +28% |

## Supports

| Skill | Element | Rank | Wait | early field | middle field | late field | early duel | middle duel | late duel | Field mean | Duel mean |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Cauterize | fire | D | 16s | +90% | +18% | +25% | +24% | +20% | +20% | +44% | +21% |
| Static Field | light | D | 20s | +24% | +8% | +10% | +13% | +16% | +14% | +14% | +14% |
| Leechcraft | poison | D | 16s | +72% | +19% | +16% | +24% | +20% | +20% | +36% | +21% |
| Wind Veil | wind | D | 16s | +55% | +12% | +19% | +27% | +24% | +29% | +29% | +27% |
| Iron Skin | not on the tree | C | 12s | +48% | +10% | +22% | +39% | +24% | +29% | +27% | +31% |
| Frenzy | chaos | C | 20s | +75% | +16% | +14% | +64% | +44% | +42% | +35% | +50% |
| Mending Hands | div | C | 16s | +161% | +21% | +28% | +26% | +20% | +20% | +70% | +22% |
| Rime Armour | ice | C | 16s | +63% | +15% | +15% | +28% | +24% | +29% | +31% | +27% |
| Rallying Cry | steel | C | 20s | +48% | +12% | +20% | +32% | +23% | +20% | +27% | +25% |
| Mist Veil | not on the tree | B | 12s | +79% | +18% | +19% | +42% | +23% | +26% | +39% | +30% |
| Blood Pact | chaos | B | 24s | +65% | +21% | +17% | +44% | +17% | +17% | +34% | +26% |
| Kindled Blood | fire | B | 20s | +49% | +14% | +18% | +37% | +11% | +14% | +27% | +21% |
| Ice Mirror | ice | B | 24s | +76% | +20% | +24% | +42% | +27% | +31% | +40% | +33% |
| Quickening | light | B | 24s | +23% | +7% | +10% | +40% | +23% | +19% | +13% | +27% |
| Smoke Bomb | poison | B | 20s | +56% | +21% | +19% | +33% | +26% | +26% | +32% | +29% |
| War Drum | steel | B | 20s | +77% | +18% | +18% | +44% | +23% | +19% | +38% | +29% |
| Tailwind | wind | B | 20s | +77% | +21% | +23% | +44% | +23% | +19% | +40% | +29% |
| Sanctuary | div | A | 24s | +90% | +21% | +21% | +48% | +29% | +31% | +44% | +36% |
| Turn the Wheel | chaos | S | 36s | +72% | +8% | +18% | +52% | +27% | +25% | +33% | +35% |
| Heaven's Aegis | div | S | 20s | +162% | +23% | +18% | +53% | +27% | +26% | +68% | +35% |
| Phoenix Heart | fire | S | 32s | +99% | +22% | +31% | +71% | +42% | +33% | +51% | +49% |
| The Long Winter | ice | S | 36s | +60% | +17% | +22% | +64% | +27% | +24% | +33% | +38% |
| Stormcaller's Surge | light | S | 36s | +93% | +21% | +24% | +64% | +26% | +21% | +46% | +37% |
| The Pale Court | poison | S | 32s | +68% | +18% | +22% | +61% | +20% | +19% | +36% | +33% |
| Glorious Charge | steel | S | 28s | +96% | +28% | +31% | +82% | +29% | +28% | +52% | +46% |
| Eye of the Storm | wind | S | 32s | +83% | +24% | +24% | +62% | +32% | +32% | +43% | +42% |

## By rank (tree skills)

| Kind | Rank group | Skills | Field mean | Duel mean | Weakest | Strongest |
|---|---|---|---|---|---|---|
| Strike | lesser | 8 | +39% | +12% | Venom Edge +24% | Smite +51% |
| Strike | greater | 8 | +62% | +19% | Hex +33% | Wildfire +86% |
| Strike | ultimate | 8 | +81% | +39% | Unmaking +41% | Sun Lance +112% |
| Support | lesser | 8 | +36% | +26% | Static Field +14% | Mending Hands +70% |
| Support | greater | 8 | +34% | +29% | Kindled Blood +27% | Sanctuary +44% |
| Support | ultimate | 8 | +45% | +39% | Turn the Wheel +35% | Heaven's Aegis +68% |

## Whole builds

| Build | early field | middle field | late field | early duel | middle duel | late duel |
|---|---|---|---|---|---|---|
| Two lesser skills (Ember Bolt, Cauterize) | +234% | +50% | +36% | +32% | +25% | +20% |
| Quickening with Chain Lightning | +211% | +42% | +34% | +83% | +46% | +44% |
| Two synergies (four ultimates held), no skills cast | +166% | +50% | +35% | +93% | +70% | +69% |
| Two greater and two ultimate skills | +594% | +96% | +43% | +306% | +120% | +115% |
| Whole tree taken, no skills cast | +147% | +41% | +34% | +84% | +68% | +68% |
| Whole tree, two synergies | +265% | +74% | +43% | +154% | +137% | +137% |
| Whole tree, four synergies, mastery | +443% | +125% | +67% | +243% | +191% | +192% |
| Four ultimates cast, no tree | +470% | +79% | +43% | +218% | +70% | +54% |
| Mastery with a full kit | over +1333% | +457% | +218% | +1134% | +585% | +540% |
| Three companions with no battle skill | +589% | +113% | +70% | +161% | +120% | +116% |
| Three companions with Chain Lightning, Sanctuary, Mending Hands | +763% | +180% | +82% | +242% | +161% | +157% |
| Three companions with ultimates | +881% | +180% | +84% | +337% | +164% | +158% |
| The same three with greater skills, each in three Epic pieces | +843% | +203% | +96% | +341% | +241% | +238% |
| Gear: three Common pieces | +17% | -4% | +10% | +13% | +14% | +13% |
| Gear: three Rare pieces | +44% | +3% | +10% | +32% | +30% | +30% |
| Gear: three Epic pieces | +55% | +5% | +5% | +45% | +45% | +44% |
| Relics: three Legendary (Oathkeeper, Warden's Plate, Lantern Heart) | +214% | +70% | +41% | +99% | +83% | +93% |
| Relics: three Mythic (Skysplitter, Plate of the Deep Road, Heart of the Calamity) | +289% | +79% | +57% | +222% | +216% | +221% |
| Relics for the company (Seal of the Last King alone) | +36% | +6% | +11% | +7% | +6% | +7% |
