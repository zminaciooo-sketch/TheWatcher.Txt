# Skill balance

Made by `node tools/skill-balance.js 5` with the game's own battle engine. Each fight is first made even: the enemy is scaled until the hero, with no skills, wins about half the time. Then one skill is carried alone at level 3 and cast whenever it is ready and useful, and the enemy is made stronger until the fight is even again.

The number is how much stronger an enemy the skill lets you meet evenly. +20% means the skill is worth a fifth more enemy. 5 battles per step, so differences of a few points are noise. Gear rows count both the power a piece adds and its effects.

| Even fights | early field | middle field | late field | early duel | middle duel | late duel |
|---|---|---|---|---|---|---|
| enemy scale | 0.60 | 1.09 | 1.74 | 0.84 | 0.88 | 0.86 |
| seconds, no skills | 35 | 41 | 44 | 14 | 12 | 11 |

## Strikes

| Skill | Element | Rank | Wait | early field | middle field | late field | early duel | middle duel | late duel | Field mean | Duel mean |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Ember Bolt | fire | D | 12s | +101% | +32% | +12% | +13% | +6% | +8% | +48% | +9% |
| Frost Lance | ice | D | 12s | +75% | +22% | +7% | +19% | +10% | +10% | +34% | +13% |
| Crescent Slash | wind | D | 12s | +87% | +32% | +13% | +13% | +6% | +8% | +44% | +9% |
| Hunter's Mark | not on the tree | C | 16s | +37% | +11% | -1% | +38% | +19% | +22% | +16% | +26% |
| Blood Tithe | chaos | C | 12s | +101% | +36% | +21% | +19% | +10% | +11% | +53% | +13% |
| Smite | div | C | 12s | +100% | +31% | +18% | +16% | +7% | +8% | +50% | +10% |
| Storm Tongue | light | C | 12s | +90% | +33% | +13% | +16% | +7% | +8% | +45% | +10% |
| Venom Edge | poison | C | 16s | +36% | +8% | -5% | +34% | +20% | +20% | +13% | +25% |
| Blade Memory | steel | C | 12s | +78% | +26% | +15% | +18% | +7% | +8% | +40% | +11% |
| Loose! | not on the tree | B | 20s | +31% | +4% | -5% | +13% | +2% | +0% | +10% | +5% |
| Hex | chaos | B | 16s | +77% | +21% | +5% | +45% | +27% | +29% | +34% | +34% |
| Radiant Lance | div | B | 16s | +144% | +36% | +23% | +35% | +15% | +16% | +68% | +22% |
| Wildfire | fire | B | 16s | +186% | +60% | +27% | +31% | +12% | +14% | +91% | +19% |
| Whiteout | ice | B | 20s | +92% | +37% | +22% | +26% | +12% | +14% | +50% | +18% |
| Chain Lightning | light | B | 16s | +114% | +29% | +19% | +26% | +11% | +13% | +54% | +17% |
| Miasma | poison | B | 20s | +145% | +49% | +26% | +28% | +11% | +13% | +74% | +17% |
| Whirlwind | steel | B | 16s | +155% | +40% | +18% | +24% | +9% | +9% | +71% | +14% |
| Quickstep | wind | B | 16s | +167% | +38% | +20% | +26% | +12% | +15% | +75% | +18% |
| Grave Whisper | not on the tree | A | 16s | +172% | +34% | +15% | +35% | +12% | +12% | +74% | +20% |
| Headsman's Stroke | not on the tree | A | 16s | +54% | +14% | +1% | +39% | +17% | +17% | +23% | +24% |
| Unmaking | chaos | S | 24s | +77% | +13% | 0% | +63% | +32% | +29% | +30% | +41% |
| Wrath of Heaven | div | S | 28s | +239% | +62% | +29% | +63% | +23% | +22% | +110% | +36% |
| Sun Lance | fire | S | 16s | +253% | +64% | +29% | +62% | +27% | +26% | +115% | +38% |
| Absolute Zero | ice | S | 28s | +237% | +43% | +24% | +63% | +32% | +30% | +102% | +42% |
| Heaven's Judgment | light | S | 24s | +116% | +29% | +14% | +86% | +54% | +52% | +53% | +64% |
| Black Tide | poison | S | 16s | +201% | +50% | +26% | +58% | +23% | +22% | +92% | +34% |
| Thousand Cuts | steel | S | 24s | +305% | +52% | +25% | +56% | +19% | +17% | +127% | +31% |
| Tempest | wind | S | 24s | +226% | +59% | +28% | +54% | +17% | +16% | +104% | +29% |

## Supports

| Skill | Element | Rank | Wait | early field | middle field | late field | early duel | middle duel | late duel | Field mean | Duel mean |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Cauterize | fire | D | 16s | +104% | +27% | +23% | +25% | +20% | +20% | +51% | +22% |
| Static Field | light | D | 20s | +47% | +12% | +3% | +14% | +15% | +14% | +21% | +14% |
| Leechcraft | poison | D | 16s | +173% | +26% | +20% | +25% | +20% | +20% | +73% | +22% |
| Wind Veil | wind | D | 16s | +61% | +14% | +11% | +28% | +24% | +29% | +29% | +27% |
| Iron Skin | not on the tree | C | 12s | +61% | +18% | +11% | +39% | +24% | +29% | +30% | +31% |
| Frenzy | chaos | C | 20s | +77% | +21% | +10% | +64% | +44% | +42% | +36% | +50% |
| Mending Hands | div | C | 16s | +143% | +27% | +17% | +27% | +21% | +20% | +62% | +23% |
| Rime Armour | ice | C | 16s | +66% | +15% | +4% | +30% | +24% | +29% | +28% | +28% |
| Rallying Cry | steel | C | 20s | +58% | +20% | +6% | +33% | +26% | +21% | +28% | +26% |
| Mist Veil | not on the tree | B | 12s | +92% | +23% | +7% | +43% | +24% | +25% | +41% | +31% |
| Blood Pact | chaos | B | 24s | +81% | +29% | +16% | +44% | +17% | +17% | +42% | +26% |
| Kindled Blood | fire | B | 20s | +72% | +18% | +6% | +38% | +13% | +14% | +32% | +21% |
| Ice Mirror | ice | B | 24s | +79% | +31% | +15% | +43% | +28% | +31% | +42% | +34% |
| Quickening | light | B | 24s | +38% | +10% | -3% | +41% | +23% | +19% | +15% | +28% |
| Smoke Bomb | poison | B | 20s | +78% | +30% | +15% | +34% | +26% | +26% | +41% | +29% |
| War Drum | steel | B | 20s | +86% | +30% | +13% | +45% | +23% | +19% | +43% | +29% |
| Tailwind | wind | B | 20s | +79% | +25% | +15% | +45% | +23% | +21% | +40% | +30% |
| Sanctuary | div | A | 24s | +73% | +29% | +18% | +48% | +31% | +31% | +40% | +37% |
| Turn the Wheel | chaos | S | 36s | +87% | +21% | +5% | +52% | +27% | +25% | +37% | +35% |
| Heaven's Aegis | div | S | 20s | +180% | +26% | +20% | +53% | +27% | +26% | +75% | +35% |
| Phoenix Heart | fire | S | 32s | +150% | +35% | +22% | +72% | +42% | +33% | +69% | +49% |
| The Long Winter | ice | S | 36s | +92% | +27% | +22% | +64% | +27% | +24% | +47% | +39% |
| Stormcaller's Surge | light | S | 36s | +99% | +31% | +18% | +64% | +26% | +21% | +49% | +37% |
| The Pale Court | poison | S | 32s | +95% | +21% | +12% | +61% | +20% | +19% | +43% | +33% |
| Glorious Charge | steel | S | 28s | +131% | +33% | +23% | +83% | +29% | +28% | +62% | +46% |
| Eye of the Storm | wind | S | 32s | +79% | +21% | +13% | +62% | +32% | +32% | +38% | +42% |

## By rank (tree skills)

| Kind | Rank group | Skills | Field mean | Duel mean | Weakest | Strongest |
|---|---|---|---|---|---|---|
| Strike | lesser | 8 | +41% | +13% | Venom Edge +25% | Blood Tithe +53% |
| Strike | greater | 8 | +65% | +20% | Hex +34% | Wildfire +91% |
| Strike | ultimate | 8 | +92% | +39% | Unmaking +41% | Thousand Cuts +127% |
| Support | lesser | 8 | +41% | +26% | Static Field +21% | Leechcraft +73% |
| Support | greater | 8 | +37% | +29% | Quickening +28% | War Drum +43% |
| Support | ultimate | 8 | +53% | +40% | Turn the Wheel +37% | Heaven's Aegis +75% |

## Whole builds

| Build | early field | middle field | late field | early duel | middle duel | late duel |
|---|---|---|---|---|---|---|
| Two lesser skills (Ember Bolt, Cauterize) | +250% | +58% | +28% | +32% | +25% | +20% |
| Quickening with Chain Lightning | +202% | +53% | +23% | +84% | +46% | +44% |
| Two synergies (four ultimates held), no skills cast | +213% | +60% | +29% | +102% | +77% | +76% |
| Two greater and two ultimate skills | +595% | +104% | +44% | +341% | +166% | +150% |
| Whole tree taken, no skills cast | +175% | +52% | +27% | +85% | +68% | +68% |
| Whole tree, four synergies, mastery | +727% | +255% | +128% | +377% | +296% | +299% |
| Mastery with a full kit | over +770% | over +679% | over +635% | over +656% | over +661% | over +658% |
| Three companions with no battle skill | +641% | +132% | +61% | +163% | +119% | +116% |
| Three companions with Chain Lightning, Sanctuary, Mending Hands | +739% | +161% | +75% | +244% | +159% | +157% |
| Three companions with ultimates | over +770% | +195% | +70% | +339% | +164% | +159% |
| Gear: three Common pieces | +26% | +7% | -3% | +13% | +13% | +13% |
| Gear: three Rare pieces | +51% | +10% | +4% | +33% | +29% | +30% |
| Gear: three Epic pieces | +69% | +19% | +5% | +47% | +45% | +44% |
| Relics: three Legendary (Oathkeeper, Warden's Plate, Lantern Heart) | +213% | +71% | +39% | +100% | +82% | +93% |
| Relics: three Mythic (Skysplitter, Plate of the Deep Road, Heart of the Calamity) | +315% | +86% | +44% | +223% | +216% | +221% |
| Relics for the company (Seal of the Last King alone) | +38% | +11% | +3% | +8% | +5% | +7% |
