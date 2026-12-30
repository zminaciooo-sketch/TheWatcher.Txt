# Handoff notes

Read `DIRECTIONS.md` first: it holds the owner's standing indications, and every one that matches your task applies to you, whichever assistant you are. Add new ones there when the owner gives them. Then read this before changing anything. `README.md` describes the game for players and `ART.md` lists the artwork slots and the portrait layer rules.

## Start here (state on 29 December 2026)

**Where the work is.** Everything is on branch `claude/amazing-wozniak-0h0mwd`. It has not been merged to `main` and no pull request is open; the owner has not asked for one. Claude's sessions work on their own `claude/...` branch and merge into this one when the owner says so; the portrait colouring and personal features were merged this way on 29 December. Two assistants push to this branch: Claude (code) and ChatGPT (portrait artwork and the notes in the last three sections of this file). Fetch and merge before pushing, and do not rewrite history.

**What the owner asked for, in order of weight.**

1. The game should look, feel and play well on a phone. The study behind the polish pass is `reports/Mobile game quality study.md`; its findings are the standing brief.
2. Graphics are parked for now. The owner is content with low-poly battle units as long as characters are recognisable and show their equipment. Portraits are moving to layered illustrated parts that ChatGPT is drawing. The owner reviewed the v2 pilot and agreed the order of work: colouring and per-person features in code (done, see the last section), then new faces and eyes, then outfits, then hair. **ChatGPT: your next pictures are in `reports/Portrait art brief.md`. Do not redraw existing layers to fix dark skin, black hair or bright eyes; the code now handles those.**
3. Current focus is systems: equipment, stats, effects, and above all the skill tree. The owner's rules for the tree, all implemented:
   - A diagram, not a list. The starting gift is the centre; elements grow outward by compass direction.
   - Every branch has a lesser skill, a greater skill and an ultimate. Each of the three is a choice between a strike and a support, so six unique skills per element.
   - Four skills are carried into battle, two strikes and two supports at most. Outside battle every known skill can be used in interactions.
   - Skills must matter in battle and unlock options in encounters, camp and towns.
   - Before the Calamity falls: about 80% of the tree is affordable near the endgame, four ultimates can be held and two carried.
   - Above the ultimates sit synergies: hidden until two ultimates are held, each a strong always-on passive that joins two elements whichever version of the ultimate was taken. They are drawn on the corners of an unseen polygon around the tree, one corner per option, with no connecting lines, each filled half and half in its two elements' colours.
   - With all eight ultimates and four synergies, whichever pairings, the character becomes Master of All Elements.
   - Respec exists through events.

**Choices made without the owner, worth confirming.**

- Steel was added as the eighth element (weapon skill and leading the company). The owner named fire, ice, wind, lightning, chaos, divinity and poison.
- The cap of four ultimates before the Calamity was kept after the owner said "scratch what I said earlier, you can unlock 4 ultimates". If they meant no cap at all, change `ULT_HOLD` in `www/skills.js`.
- A synergy costs 6 points (`SYN_COST`); killing the Calamity grants 70 points, enough to finish the tree and four synergies.
- Some battle skills are not on the tree (ids `mark`, `exec`, `volley`, `guard`, `mist` and others from the original game). They still exist in `SK` and come from mentors, tomes and events.

**Not done, and known weak spots.**

- Nothing has been played on a real phone. All checks are headless Chromium with software WebGL.
- Skill and synergy numbers are untested by long play. A mastered character has roughly +80% attack and +90% skill power plus eight on-hit marks.
- The tree, loadout and equipment effects apply to the player only. Companions and lords have no tree and no gear effects.
- Written story events (`www/events.js`) do not check tree skills. Skill-gated options exist only in `skEnc`, `skCamp` and `skSite`.
- Hero proportions in 3D are plain.
- Portraits: with one face plate per sex, people with the same hair and colours still look like siblings (`tools/portrait-features.jpg`). Only new face art fixes that. A portrait now takes about twice as long to build as before (roughly 40 ms on a desktop); check long character lists on a phone.
- `www/art/part/preview.png` is a sample, not a renderer slot, and ships in the app. It could move to `tools/`.
- On hold by the owner's choice: parchment restyle of the campaign map, the three.js upgrade needed for glTF models.
- Old `.tn` rules in `www/index.html` are unused since the tree became a diagram.

**Balance and art tools.** `node tools/skill-balance.js` measures every skill, build and gear set with the real battle engine and writes `reports/Skill balance.md` (about eight minutes). `node tools/art-slots.js` lists every skill and item picture slot in `reports/Art slots.md`. Run the first after changing skill, gear or battle numbers, the second after adding skills, items or pictures.

**How to check work.** `node tools/smoke.js` plays a short game headless and must print "All checks passed". It also runs on every push. `node tools/art-manifest.js` must be run after adding or removing pictures. Bump the cache name in `www/sw.js` (now `ww-14`) when shipped files change.

## What the game is now

The original life sim (stats, tiers, SSS skill, paths, bonds, written scenes, gates, the Tower, calamity, gods) is unchanged underneath. It now plays out on a campaign map with a company of soldiers, towns/castles/villages, lord AI, sieges, and a battle engine with a deployment phase.

Plain JavaScript in `www/`, no build step, global scripts. Capacitor wraps `www/` for Android.

## Load order and what each file owns

**The passing of a day is no longer wrapped (30 Dec, cycle 56).** `campDaily()` in `camp.js` runs `campDay0()` and then every rule registered with `dayRule(function name(){...})`, in load order: `dayStragglers`, `dayCooling`, `dayHunters` (`town.js`), `dayHermit` (`skills.js`), `dayStrain` (`unrest.js`), `dayCalls` (`tidings.js`). To add something that happens each day, register a rule; do not wrap `campDaily`.

**A site's page is no longer wrapped (30 Dec, cycle 57).** `SH.site` in `town.js` builds the page, then every rule registered with `siteRule(function name(sh,r){...return r})` adds to it, in load order: `siteSkills` (`skills.js`), `siteLegend` (`items.js`), `siteLife` (`life.js`), `siteTown`, `siteBackRoom` (`towns.js`). To add to a town, castle or village page, register a rule; do not wrap `SH.site`.

Order matters: later files reassign functions defined in earlier ones (`doAct`, `soc`, `season`, `worldTick`, `draw`, `topV`, `botV`, `modalV`, `battleV`, `become`, `step`, `genGates`, several `A.*` and `SH.*`).

`core.js` → `art.js` → `data.js` → `portrait.js` → `sim.js` → `events.js` → `player.js` → `depth.js` → `ui.js` → `depthui.js` → `three.min.js` → `troops.js` → `camp.js` → `realm.js` → `battle.js` → `battle3d.js` → `mapview.js` → `town.js` → `skills.js` → `items.js` → `life.js` → `parts.js` → `unrest.js` → `guide.js`

| File | Owns |
| --- | --- |
| `art.js` | `artImg(key)`, `artUrl(key)`. Reads `art/manifest.json`; only listed files are requested. Must load before `ui.js` (the title screen uses it). |
| `troops.js` | `TR` troop table, cultures (`CULT`, `cultOf`), stack helpers (`stAdd`, `stTake`, `stLose`, `stN`, `stStr`), `mkHost`, `mkBand`, the player's company (`coInit`, `partyCap`, `weekWage`, `foodUse`, `myStr`, `recruit`, `promote`, `coDay`, `coXp`). |
| `camp.js` | `S.camp` state, sites (`campSites`, `site`, `sst`), pathfinding (`route`), parties and their AI (`aiDay`, `clash`), sieges (`siteDay`, `capture`), the clock (`campStep`, `campDaily`, `stirWar`), player movement (`goSite`, `goParty`, `goGate`, `goPoint`). |
| `realm.js` | Region wealth/walls/buildings (`RB`, `regInit`, `SH.region`), Watcher battle (`A.wbattle`). |
| `battle.js` | `btOpen(spec)`, deployment, orders, formations, the simulation (`btStep`), morale, siege walls, enemy commander AI, flat fallback renderer, the shared overlay. |
| `battle3d.js` | three.js field with instanced soldiers. If it throws, `battle.js` falls back to the flat field. |
| `mapview.js` | Campaign map canvas (`mvBase`, `mvDraw`), HUD, the frame loop that advances time (`mvFrame`), map taps. |
| `skills.js` | Extra skills, the skill tree (`ELEM`, `TNODE`, `SH.tree`), synergies, loadout, equipment effects (`IFX`), the battle skill handler (`btSkill`, `btProc`, `btDots`), skills used outside battle. Wraps `heroUnit`, `btOpen`, `btMorale`, `encV`, `SH.camp`, `SH.site`, `draw`, `campDaily`. |
| `items.js` | Item kinds and art keys (`ITEMK`), rarities, relics (`RELIC`), legends (`LEGEND`, `A.rq`, `SH.relics`), the depths under gates, item and skill icons, worn gear on portraits (`gearLook`). Wraps `mkItem`, `itemFx`, `sell`, `heroUnit`, `btAdd`, `btDown`, `face`, `prog`, `cont`, `nextRoom`, `roomAct`, `finishRun`, `SH.site`, `SH.bag`. |
| `life.js` | Food rules for training and hunger, guilds (`GUILD`, `guildHalls`, `A.guild`), the starting family and age (`START_AGE`, `FAMILY`, `mkFamily`). Wraps `doAct`, `coDay`, `season`, `sell`, `itemFx`, `heroMods`, `prog`, `SH.site`. |
| `parts.js` | Layered portrait renderer. Wraps `face(c)`; falls back to the drawn face when layers are missing. Setting `META.set.ill`: 0 off, 1 exact matches only, 2 everyone. |
| `unrest.js` | Late-game strain on large realms: unrest, revolts, coalition war (`strainLim`, `coalLim`, `revolt`). Wraps `campDaily`. |
| `guide.js` | One-time tips (`TIPS`, `tip`) and ambitions (`AMB`, `SH.amb`). Loaded last. |
| `town.js` | Main screen layout (`mainV`, top and bottom bars), site menus (`SH.site`, `siteAct`), encounters (`encV`, `A.enc`), field battles (`fieldBattle`, `spoils`, `routed`, `freed`), story fights (`fightOpen`), company and camp sheets, pit and tournament. |

## Design decisions that are not obvious from the code

- **Time.** 28 days per season. `campDaily` calls `season()` (player) or `worldTick()` (Watcher) every 28 days with `S.mapWar=1`. While that flag is set, the abstract war resolution in `sim.js` is skipped, because map sieges decide wars. Watcher "Next season/year/decade" still uses the abstract logic, then `campSync()` tidies the map.
- **Actions cost days, not a per-season budget.** `timed()` in `town.js` refills `p.acts` before each action and calls `passNow(days)` after. Costs are in `ACTD` and `SOCD`. Training is 5 days on purpose: at 2 days, stats grew about 4× faster than the tiers were balanced for.
- **Reach.** `nearMe(c)` decides whether you can deal with a person: companions, someone in the same site, or a lord whose party you have met. `soc` refuses otherwise.
- **All fights use one engine.** Story fights still go through `startB` and `S.p.battle`; the `draw` hook in `town.js` opens `fightOpen()` for them, and the old win card (spare/kill/devour/raise) follows. Field battles and sieges use `fieldBattle()` and never set `S.p.battle`, except to show the captured-lord card (`holdLord`).
- **Era scaling.** Soldier strength on both sides is multiplied by `ERA[tier]` so armies stay relevant as the hero's power grows exponentially.
- **Heroes are champions, not armies.** In `btHit`, a hero can remove at most 55% of an ordinary soldier's health per hit, and soldiers do a minimum share of a hero's health scaled by their tier. Without this, one lord killed 20 soldiers in three seconds.
- **Battle pace.** Soldier health is `(44+P*0.7)*type` and attack intervals are about 1.4 to 3.4 seconds. This gives roughly 40 to 90 seconds per battle at ×1. Earlier values ended battles in 15 seconds.
- **Losing in the field** means capture (`p.jail` days, then `freed()`) or being left for dead, not death, except a 20% chance against bandits or monsters on Brutal. Duels and gate fights can still kill through the old `lose()`.
- **Player hostility.** `facHostile(fid)`: your faction is at war with them, or your personal standing `p.fh[fid]` is −40 or lower. `angerFac` lowers it and may start a war or get you expelled.
- **Taking a place.** If you lead a faction it becomes yours; if you are sworn to one it goes to them and you become its lord (`g.lord`, rents each season); if you have no banner, a new faction is founded.
- **Art.** Every slot has a drawn fallback. `tools/art-manifest.js` rewrites `www/art/manifest.json`; both workflows run it.

## Tested, and not

- Headless Chromium (Playwright, software WebGL): new game, riding, town/village/castle menus, recruiting, encounters, field battle, duel, siege and capture, gate run, save and load, Watcher mode and a watched battle. Random-play runs of up to 260 actions produced no script errors.
- A 1,200-day unattended simulation: wars start, sieges happen, places change hands, a faction was destroyed.
- **Not tested on a real phone.** Performance of the 3D field, touch feel, and pinch zoom are unverified.
- Old saves load (missing fields are created lazily) but this was only checked for saves made by the new code.

## Open items

- Balance is a first pass: starting gold, troop costs and wages, loot, bandit strength by tier, garrison sizes, how often wars start (`stirWar`).
- Artwork: the dark-fantasy pack (99 pictures) is merged. Portrait layers are in progress; see the last sections.
- Not built: joining a battle already in progress between two other parties, holding lords as long-term prisoners, giving orders to allied lords, garrisoning your own troops in a fief, trade goods.
- The "Web app" workflow fails on every push to `main` because GitHub Pages is not enabled for this private repository. It is harmless. Enable Pages, make the repository public, or remove `pages.yml`.
- The Android workflow retries the Gradle build twice, because Maven sometimes answers 429. APKs are signed with the committed debug key so each installs over the last.

## Working on it

```bash
npm run serve
```

Syntax check everything except three.js:

```bash
for f in www/*.js; do [ "$f" != www/three.min.js ] && node --check "$f"; done
```

Build the APK from any branch:

```bash
gh workflow run android.yml --ref <branch>
```

## Polish pass (branch `claude/amazing-wozniak-0h0mwd`)

Built on top of the campaign overhaul, with the artwork pack (`art/dark-fantasy-pack`) merged in.
The research behind it is in `reports/Mobile game quality study.md`.

What changed:

- **Battle soldiers** (`www/battle3d.js`, rewritten): units are built from parts (legs, torso, arms, head, helm, shield, weapon, horse) with gear chosen by troop type and tier in `b3Kit`. Each unit only takes slots for the parts it wears (`u.p3`). Resolution drops by itself when frames get slow (`B3Q`).
- **Named characters in battle** (`b3Hero` in `www/battle3d.js`): heroes are dressed from their look (hair style and colour, skin, beard, crown, horns, halo, hood, hat, outfit, build). The player's equipped weapon and armour show too: the weapon's base name picks sword, spear or daggers, its rarity tints it, and the armour's base name sets limbs, pauldrons, robe or cape.
- **Skill tree, loadout and equipment effects** (`www/skills.js`): the tree is a compass diagram. The character's starting gift is the centre and eight elements grow outward (`ELEM`: fire, lightning, wind, divinity, ice, steel, poison, chaos), each a trunk of five steps, two side gifts and an ultimate (`TNODE`, 64 steps). Every skill step, the ultimate included, is a choice between a strike and a support (`n.opts`, the choice is in `S.p.tree.pick`); 48 skills in all. Each branch has a lesser skill (t2), a greater skill (t4) and an ultimate, so six skills per element; ranks and power are set from the tier. Above the ultimates are synergies, drawn on the corners of an unseen polygon around the tree with no connecting lines (`synSpots`) (`S.p.tree.syn`, pairs of elements, names in `SYN_N`): hidden until two ultimates are held, each a lasting gift that adds both elements' boons (`ELEM[e][8]`) and both of their marks on every blow (`ELEM[e][9]`, applied in `btProc`). An ultimate joins one synergy only; four synergies become Master of All Elements (`MASTER`). Points are worked out from rank, victories, gates, quests and Tower floors (`treeEarned`), tuned so a near-endgame character can afford about 80% of the 64 steps. While the Calamity lives a character can hold 4 ultimates and carry 2 into battle (`ULT_HOLD`, `ULT_CARRY`); killing it lifts both limits and grants the points for the rest. The loadout is `S.p.load` (four at most, two strikes and two supports). Respec uses a draught of forgetting (`S.p.respec`), found from a hermit event, every tenth Tower floor and the Calamity. Skill kinds are handled in the `btSkill` defined there. Equipment effects come from the item's base name and rarity (`IFX`). Skills used outside battle are in `skEnc`, `skCamp`, `skSite` and `A.skuse`, each with a cooldown in days (`S.p.skd`).
- **Battle feel** (`www/battle.js`): sounds, hit-stop, screen shake, vibration, morale words in the header, and time slows while an order is being chosen.
- **Interface** (`www/index.html`, `www/ui.js`): bundled fonts in `www/fonts/` (Cinzel, Alegreya, Atkinson Hyperlegible Next, all under the Open Font License, licence files alongside), a text size setting (`--ts`), buttons at least 44px, Android back button, save when the app is hidden.
- **Map** (`www/mapview.js`): first tap marks a route, second tap rides. Labels move out of each other's way.
- **Guidance** (`www/guide.js`, loaded last): one-time tips and player-chosen ambitions. It wraps `draw`, `mvHud`, `btOpen`, `btBegin`, `btClose` and `spoils`.
- **Settings** live in `META.set`: `sfx music diff hap shake slow ts confirm tips ill`. They are 1 or 0, so test them for truth, not `!==false`.
- **Build**: Capacitor 9 (Node 24, Java 21). `tools/debug.keystore` is a throwaway debug key kept in the repo so every APK installs over the last one. It is not a release key.
- **Tests**: `node tools/smoke.js` plays a short game in a headless browser. It runs on every push (`.github/workflows/test.yml`).

- **Late-game strain** (`www/unrest.js`): realms above about a third of the map suffer unrest and revolts, and above 45% the others make common cause. See ChatGPT's stress test below for how it behaves and the coalition caveat.

Skill tree internals, for whoever edits it next:

- State is `S.p.tree = {got, pick, add, syn, seen, told}`. `got` is step ids like `fire.t4`; `pick` maps a skill step to the skill chosen; `add` records whether the step taught the skill or raised its level, so respec can undo it; `syn` is a list of element pairs. `treeSt()` clears the tree and returns the points if it meets ids or shapes it does not know, which is how older saves migrate.
- `ELEM[el]` is `[name, colour, stat, [[strike, support] × 3], gift t3, gift t5, gift s1, gift s2, synergy boon, on-hit mark, mark text]`. Skill ranks and strike power are set from the tier in the loop just after `MODN`.
- Slots: `t1` stat, `t2` lesser skill, `t3` gift, `t4` greater skill, `t5` gift, `s1` and `s2` side gifts, `u` ultimate. Costs in `TCOSTS`; 144 points for all 64 steps.
- Support skill kinds are listed in `SK_SUP`; anything else with a battle kind is a strike. A new skill kind needs a branch in `btSkill`.
- On-hit marks run from `btHit` in `www/battle.js` through `btProc`; hits made by marks carry `o.proc` so they cannot trigger marks or crits again.
- `partyCap` in `www/troops.js` is a `const` arrow and cannot be wrapped; it calls `treeCap()` directly.

Still open: the three.js upgrade needed for glTF models, the gameplay gaps listed above, and a test on a real phone.

## Real-art portrait pilot and realm strain stress test

- The alignment pilot is now in `www/art/part/`: 17 transparent 512 × 512 layer files (the 13 original parts, splitting nose and lips, plus four iris/cloth tint masks). `preview.png` is a flattened sample, not a renderer slot. The existing 99 pictures remain intact; `node tools/art-manifest.js` lists 117 PNG/JPG files.
- All 24 combinations of the available three front hairs, two back hairs, two eye shapes and two outfits rendered in the actual `parts.js` compositor using a Node canvas adapter. Off, exact-match, everyone, dead and calamity fallback paths passed. Nose/lips use transparent warm shading to avoid grey patches on tinted skin. The pilot masks were traced from the same artwork; evaluate their edges and the rest of the skin/hair palette on a real device before commissioning the full library.
- `tools/smoke.js` now includes the same 24-stack test using Chromium's canvas, checks tint changes and the three portrait modes. The local environment had no Chromium executable, so browser verification is left to CI. Do not treat the Node canvas test as a complete phone/UI test.
- `node tools/realm-strain-test.js` runs deterministic headless checks on the actual simulation without browser UI. Twelve isolated 16-season stress runs (9/16 provinces, unwalled) all end at 5. Fort level 2 prevents unrest for 32 seasons; player-led realm obeys the same isolated rule. Eight 16-season runs using `campStep(1)` with moving parties ended at **5, 12, 0, 9, 9, 0, 6, 7** provinces respectively. Thus 5/8 shrank, 2/8 stayed at the starting size, 1/8 grew; two collapsed entirely. These are repeatable sample scenarios, not a balance guarantee. No balance code was changed.
- **Coalition caveat:** the existing single `f.war` relation permits one opponent at a time. Tests confirm lesser realms make peace with one another, but only one declares war on the largest realm. A true multi-faction coalition requires changing the war relation and dependent map/AI systems. Also, the Watcher's abstract season/year/decade jumps call `worldTick` rather than the `campDaily` wrapper; check whether unrest should apply there too.
- Full-body editing and expressions still use the procedural renderer, and the pilot does not cover every look variant. Do not expand the artwork set until the pilot appearance is approved.

## Portrait master study v2 (proposed, not deployed)

- Research on frontal head construction, facial thirds, feature placement and reusable webtoon character sheets is recorded in `reports/Portrait art direction v2.md`. The updated `www/art/part/preview.png` is a new complete master illustration; the earlier verified composite is retained at `tools/portrait-pilot-v1.png`.
- Visual direction: mature fantasy manhwa, close to the troop cards' linework and shadow shapes. The new pupil centers are approximately (218,224) and (297,224); brows y208, nose base y274, mouth y298, chin y345. These are measured estimates from the resized master, not exact cutout anchors. See `tools/portrait-master-guide-v2.png` for the annotated study.
- The previous pilot's GitHub smoke test completed successfully (run 52590894245). Keep its 17 active layers and `tools/part-guide.png` unchanged pending approval of the refined master. Do not mix v1 and v2 assets; trace the new master and validate masks/registration with the renderer before replacing the pilot. No gameplay or renderer code changed.

## Refined editable portrait pilot v2 (approved art direction)

- The approved masculine master remains `www/art/part/preview.png`; the matching feminine master is `tools/portrait-master-female.png`. Both are whole illustrations. The actual compositor's 24-case gallery is `tools/portrait-v2-combinations.jpg`, not a mockup.
- 28 new 512 × 512 transparent files in `www/art/part/v2/m/` and `www/art/part/v2/f/`: oval skin plate, sharp eyes (with iris mask), straight brows, line nose, lips (with tint), front hair (masculine swept / feminine curtain, short), long back hair, tunic and armor (with cloth masks). Bald/none use no file. The base plates and alternative source art were created from the approved masters; masks were traced and color-separated, preserving the master artwork's texture and shading as far as possible. They are still an approximation, not identical to the whole illustration.
- `parts.js` prefers the complete v2 set for matching masculine/feminine characters. If the set doesn't cover a required look, it tries the whole v1 set, then the original procedural face. No mixed generations in one portrait. In exact mode v2 also requires known non-empty optional features; everyone mode substitutes available required pieces as before. Gender-neutral characters use the original selection path. No save-schema changes. Eye tint now supports different left and right iris colors in both layer generations. Full body and expressions remain procedural.
- Tested the actual rendering function via a Node canvas adapter: 24 combinations (two anatomy profiles, three front hairstyles including bald, long/no back hair, two outfits), all 28 files 512 × 512, exact/everyone/off, v1 fallback, independent right-eye tint, calamity fallback. The full gallery was reviewed visually, and the back hair cap was corrected for bald-front + long-back. Some fine edges and shading differ from the masters; full variants are not complete. Browser tests added to `tools/smoke.js`, not run locally because Chromium is unavailable. Test on a phone still needed.
- Manifest regenerated (145 files). v1 assets, original guide and non-portrait art preserved. Expand further only after looking at the actual v2 combination gallery; additional face shapes, alternate eyes, brows, nose, ears, marks, beards, accessories, headwear and outfits still need artwork. 

## Portrait colouring and personal features (branch `claude/dreamy-fermat-z4cp9o`, on top of `claude/amazing-wozniak-0h0mwd`)

- **Colouring** (`partTones`, `partTone` in `www/parts.js`): skin and hair use a shadow / own colour / highlight ramp instead of multiply. Irises are muted (`partIris`) unless the look has `glow`. Brows darken when they would vanish into the skin (`partBrow`). Lids and eye whites are shaded on darker skin.
- **Personal features** (`partTraits`, `partWarp`): `look.fs` is a number made in `randomLook` and kept by `normLook`. It sets eye spacing, opening and tilt, brows, nose, mouth, jaw and chin. Saves without it use a hash of the name. Ears, hairline and collar never move, so all layers still line up. Anchors per art generation are in `PART_AT`.
- **Stand-ins**: with "everyone" on, a missing brow or nose is now substituted (before, it was left off, so most people had no eyebrows). A substituted face, eye or brow shape is bent toward the shape asked for (`PART_FACE`, `PART_EYE`, `PART_BROW`); this stops by itself once the real picture exists.
- **Bald** drops the back hair in illustrated portraits.
- **Coverage, measured on 20,000 random looks per sex before this change:** the default "exact" setting shows illustrated portraits for about 0.6% of characters; 8 of 12 classes wear an outfit that has no picture. The next art is chosen for coverage: `reports/Portrait art brief.md`.
- `node tools/portrait-gallery.js` writes `tools/portrait-colours.jpg`, `portrait-people.jpg` and `portrait-features.jpg` with the game's own code. The older `portrait-v2-*.jpg` show the previous colouring.

## Skill balance, companions' skills, items and relics (branch `claude/dreamy-fermat-z4cp9o`)

Asked for by the owner on 29 December: test the skills as numbers in play, introduce items with rarities whose top tiers come from hard quests, dungeons and trials, and map artwork for skills and items (items show on characters, skills will be animated later). The owner also said companions use their skills by themselves in battle.

**Skill balance.** `reports/Skill balance.md` is the measurement; read its first paragraph for the method. What was changed because of it:

- Lesser strikes wait 12 seconds, not 8, and their strength is capped lower. Splash from area strikes is 45% of the main hit, not 60%.
- Wildfire, Miasma and Venom Edge had damage over time worth several times the hit. Cut to a third or less. Heaven's Judgment lost a quarter of its strength and a second of stun. Radiant Lance waits 16 seconds.
- Raised: Static Field and Smoke Bomb (wider, longer, and stronger for the greater one), Rallying Cry (heals more, adds a short damage boost), Kindled Blood (whole side, 14 seconds), Quickening (also speeds your hands), The Long Winter (6 seconds, and the frozen take more damage), The Pale Court (15 seconds).
- Synergy marks on blows were each cut by about half.
- **Mastery, second pass (owner asked for it fixed).** Measured apart, the excess was mostly not the mastery bonus: four ultimates cast back to back were worth about +300% with no tree at all, and that multiplied with the tree. Changes: ultimates share a wait (`ULT_GAP`, 10 seconds after one before another can be cast); a blow carries four marks at full strength, and more than four share that strength (`btProc`); each synergy's stat gift was cut by about a third; the mastery bonus itself is now small (`MASTER`) and no longer raises mark chances; skill power past +40% and shorter waits past 20% count half (`soft`). Result in single combat: the whole tree with mastery and nothing cast went from about +300% to about +190%; with four ultimates cast, from beyond +1,200% to about +550%. The last god is 2.6 times a late hero, so mastery alone now makes that fight roughly even and a full kit makes it comfortable. If it should be harder, raise the gods (`GODS` in `data.js`) rather than cutting mastery again.
- Not changed, and worth a look: one skill is worth far more in a small early battle than in a large late one, because the hero is a bigger share of a small army. Single-target skills (Hex, Unmaking, Headsman's Stroke) are duel tools and do little in a field battle.

**Companions and lords cast real skills.** `skCast(unit, id, level, mult)` in `www/skills.js` is the one place a skill happens; `btSkill` is the player's button and calls it. Every character has had one skill (`c.sid`) since the original game; in battle it was only a name over a generic role move. Now a companion or lord with a battle skill casts it when it is useful (`skWise`), waits a quarter longer than the player between casts, and uses the role move in between. Enemy lords do the same to you. Characters whose skill is passive are unchanged. Companions do not have a skill tree or a loadout.

**Companions wear gear (owner asked).** Each of the three party members has the same three slots (`c.eq`, read through `eqOf(c)` in `sim.js`). The pack's Gear tab has a row of names; whoever is chosen is who Equip dresses (`gearWho`, `gearEq`, `gearTabs`, `A.gearwho` in `items.js`). A piece gives a companion its power, its gifts to the bearer, and a relic's marks and specials, and shows on their portrait and battle figure. Gifts to the whole company (soldiers, morale, company size) and the extra ultimate only work on the player. Gear comes back to the pack when a companion leaves or dies (`gearHome`, run from `prog`). Lords and everyone else still have none.

**Items.**

- Common to Epic gear is random as before, but stops at Epic everywhere (`mkItem` is wrapped). Its power is a share of what a person is usually worth at the stage it was found in (`PW_STAGE`, `PW_SHARE`), and its effect scales by rarity (`RSC`). Old saves keep their old pieces.
- Legendary and Mythic are **relics** (`RELIC`): 19 named pieces, one of each per world (`S.relics`), each with fixed gifts, sometimes marks on every blow (the same marks synergies give), and three have a special (`undying`, `bulwark`, one more ultimate carried). Their power is a share of the bearer's own (`pp`), so they are never outgrown. They cannot be sold. Heirs inherit them with the rest of the gear.
- Where relics come from: seven **legends** (`LEGEND`), each four or five steps at named places on the map (a talk or payment, tests of a stat, a field battle against a host scaled to your strength, and single combat with a guardian scaled to your power); the **Tower** at floors 30, 50, 75 and 100; **the depths**, an optional descent offered after the lord of a gate of rank A or higher falls (three more rooms and the Heart of the Gate, 1.4 times stronger; rank SSS or higher holds a Mythic); the **Calamity**; and each of the three **gods**. The last legend needs three others finished.
- The player reaches all this from the Bag ("Relics and legends"). The current step shows at the top of the site menu when you stand in the right place.
- Losing a guardian duel leaves you for dead for three days; it does not kill.

**Art mapping.** `reports/Art slots.md` lists 171 slots: 54 skill icons, 39 item icons, and 78 worn layers (39 pieces for each sex). None are drawn. Icons are drawn in code until then. `gearLook(c)` says what the player wears; `face` is wrapped so armour changes the outfit on the drawn portrait, and `parts.js` has two new optional layers, `wpn` and `trk`, plus per-armour `fit` pictures.

**Choices made without the owner, worth confirming.**

- 19 relics and where each comes from; their names and texts.
- Legends unlock by tier (2, 2, 3, 3, 3, 4, 4) and only one can be followed at a time.
- Relics that were Legendary or Mythic random drops in older saves stay as they are.

**Not done.**

- No play on a phone. Legends were run start to finish only by the automated test, which wins the fights by decree, so the difficulty of each step is untested by hand.
- Written story events still ignore tree skills and relics.
- No pictures exist for any skill or item.

## Food, guilds, family and starting age (branch `claude/dreamy-fermat-z4cp9o`)

Asked for by the owner as small things before "the two next big steps" (not yet named).

**Food.** The company already ate daily (`coDay`). Now food limits the player too.

- Each training in a yard costs rations on top of its five days: 6, 9, 13, 18, 25 food by tier (`TRAIN_FOOD`). No food, no training.
- With no food at all the player loses 6% of health a day (never below 1) until they eat.
- Food costs more than before and scales with tier (`foodPrice` in `town.js`): about 1.5 gold a unit in a village and 2.2 in a town at tier 1.
- Ways to get it without buying: simple postings on the job board pay partly in food; any village offers two days of field work for food (`A.life('harvest')`); under eighteen, family who like you send a parcel each season; Adventurers' and Merchants' guild work pays some.
- The town "guild board" is now called the job board, to keep it apart from guilds.

**Guilds.** Five, with a door in every town (town menu → "Visit the guild halls"): Adventurers' Guild, Circle of Mages, Thieves' Guild, Brotherhood of the Blade, Merchants' League. A person can belong to two (`GMAX`). State is `S.p.gl[id]={st,rk,seen}`.

- Standing comes from guild work (three days, a stat test, +3 or +1) and from deeds each guild respects, counted automatically in `guildTick`: postings, gates and Tower floors; skills known and tree steps; purses lifted; fights won; goods sold.
- Five ranks at 0, 8, 24, 60, 130 standing (`GRANK`, `GNEED`). Each rank multiplies the guild's standing gift (`mods`, added in `heroMods`; and `guildK` for job pay, market prices, food prices and sale prices).
- Each guild sells four pieces of its own, opened at Member, Adept, Master and Grandmaster (`gear`). A guild piece is a normal Fine, Rare or Epic item of a set kind with a fixed extra effect (`it.gx`, read by `itemFx`), priced by tier. Companions can wear them.
- Leaving a guild loses the standing.

**Family and age.** A new life starts at fifteen (`START_AGE`), not eighteen, with a family set by origin (`FAMILY`): parents, zero to two siblings, shared surname, all `kin` (so never romance). Fallen nobles start with dead parents and one sibling; the summoned get a foster family; the monster has one parent. They are ordinary characters afterwards. Bonds lists them as Mother, Father, Sister and so on (`kinName`). Romance was already closed to anyone under eighteen. At eighteen the player gets a small stat rise; the world's own coming-of-age step in `sim.js` now skips the player so it cannot change their class.

**Choices made without the owner.** Starting age fifteen. Two guilds at most. Which five guilds, their gifts, gear and names. Food prices and training costs. Heirs and old saves are unchanged (no family is made for them).

**Not done.** Guilds have no quests of their own, no rivalry with each other or with factions, and no emblem art (names `guild/<id>.png` are free). Family members do nothing special beyond the parcels: no home to visit, no events written for them. None of this has been played on a phone.

## Landscape, walkable settlements and gates as survival arenas (branch `claude/dreamy-fermat-z4cp9o`)

The owner asked for two step-ups: settlements you walk around in (inspiration: the Vampire's Fall games), and dungeons played as a Vampire-Survivors-style minigame. Graphics are deliberately placeholder shapes; only the capability was asked for. The owner's message was cut off at "And the dungeons should be in" - ask what was meant before building further on dungeons.

**Landscape.** The game is now a landscape game. `index.html` has one `@media (orientation:landscape) and (max-height:600px)` block: status and menu in a left column, map on the right, battle controls in a right column, sheets centred. Portrait still works in a browser. `manifest.webmanifest` says landscape and the Android workflow locks the activity to `sensorLandscape`. Not yet checked on a real phone (notches, the 3D battle camera framing, the small-height sheets).

**Walking (`www/walk.js`).** `siteOpen(id)` is now the one way into a place (mapview arrival and tap, the round Enter button). In a friendly town, castle or village it opens a walkable plan laid over the map area, so the left menu stays usable; otherwise it opens the old sheet. A second press of the round button ("Open menu") opens the old sheet over it, so everything is still reachable by menu.
- `wkLayout(s)` builds the plan from the site id (same place, same plan every visit). Buildings are in `WKB`: id -> name, colour, and the `SH.site` tab they open (`!leave`, `!harvest` are actions). To add a building: add it to `WKB` and to the list in `wkLayout`.
- `wkPeople(s)` puts the lord's household by the hall, the people who are really in the place, some passers-by, and your companions behind you. Walking up to a person opens their character sheet (all the usual talking is there).
- Controls: drag anywhere (joystick), or tap a spot/building/person to walk there and use it, or WASD/arrows and E. `wkStep(dt)` is the simulation; `wkUse(near)` is the interaction.
- Setting "Walk the streets" (`META.set.walk`, off = 0) returns to menus only.
- Not done: interiors, shops as rooms, anything happening in the street (events, thieves, guards), the Tower and gates as walkable places.

**Gates (`www/surv.js`).** `enterGate` is wrapped: a gate now opens the arena instead of the room-by-room run. The Tower is unchanged. `p.run` is the same object as before (`cur.t==='surv'`), and the run ends through the old `finishRun`, so loot, fame, stat gain, counts and the relic from the depths all work as before.
- You move; the weapon you have equipped (`SVWPN`: arc, line, shot or bolt), your loadout skills (damage skills burst on the nearest enemy, support skills heal and shield) and your companions (they follow and shoot) all act by themselves.
- Enemies are in `SVK` (grunt, fast, brute, spitter, charger, elite). Their strength is the gate's power over yours (`SV.q`, clamped .35-3.5) times a curve over time, so an over-ranked gate really is harder. Difficulty setting applies to damage taken.
- Level-ups: shards -> level -> pick 1 of 3 from `SVU` (14 gifts). They live in `SV.up` and are gone when the run ends.
- Objectives: 2-4 chests (arrows at the screen edge; stand on one 1.6s; opening calls a pack) and 2 secrets, unmarked until you come near: a rune (stand 3.5s: heal and a free level) and an altar (wakes an elite that carries an item). Finding everything adds one better item at the end.
- At 15:00 (`SV_BOSS`) the lord arrives and the swarm stops. It cycles four moves, all shown on the floor first: three falling circles, a ring of slow shots with gaps, a charge along a drawn line, a called pack. In gates of rank A and up, killing it offers the stair: three more minutes, harder, then the Heart of the Gate, then a relic (same rule as before).
- Dying inside does not kill the character: you wake outside at a tenth of your health with nothing from that gate. Pause -> leave keeps what you found, gate uncleared.
- `svStep(dt)` touches no DOM and `SV.bot=true` plays by itself, so `node tools/gate-sim.js "0.7,1,1.4" 4` plays whole gates in seconds. Last numbers: gate at 0.7 of your power, the stand-in wins every time; at equal power about 2 in 3; at 1.4 about 1 in 3. A person dodges better than the stand-in, so real play is likely easier; this needs hands-on tuning, as does whether fifteen minutes is the right length on a phone.
- Not done: more than one arena shape, walls or rooms inside, enemy kinds per gate type, sound, real art, the Tower as an arena, saving mid-run (closing the app at a gate puts you back at its mouth to start again).

Checks: `tools/smoke.js` has "Walking a town" and "A gate, survived"; all pass.

## The cast: a database of people, their ties, tendencies and stories (branch `claude/dreamy-fermat-z4cp9o`)

The owner asked for depth: "real connections, the world needs to feel alive", a database of back stories and behaviour tendencies for at least 40 characters who matter to the over-arching stories and at least 60 more general companions, which is also where new characters will be added from now on.

**Where it lives.** `www/cast-major.js` (40 people, the six stories, the story beats) and `www/cast-minor.js` (61 people) are data only; the field list is in the comment at the top of the first. `www/cast.js` is the engine. `node tools/cast-check.js` validates the data (unknown names, bad ties, a request nobody can answer); run it after every edit. `node tools/cast-book.js` writes `reports/Cast.md`, the whole cast as a readable book; regenerate it rather than editing it.

**The six stories** (`CAST_THREADS`): The Empty Chair (the Crown's succession), What the Ninth Gate Was (the Circle opened the first gate), The Unpaid Contract (the Red Banner and Redwater Ford), The Second Dawn (the Choir's silence and the drowned abbey), The Ledger (the Hollow Court's book), The Door (what the gates and the Tower are for). They cross on purpose: the king's hidden son is a Banner lieutenant whose name is on a stolen Ledger page; the looting behind the torn contract was seen by a sergeant who is now the Choir's gatekeeper; the hermit who was strongest under heaven was the ninth of the nine.

**What the engine does.**
- A new world is peopled by the cast (`castSeed`, called from `newWorld`), plus eight strangers. The five powers now start in the seats their names imply (`castCaps`). Strength is set to the middle of each person's rank. Ten people marked `late` arrive in later seasons, asking after someone. A save from before the cast gets them as arrivals (`castEnsure`).
- **Ties** (207) are set both ways at the start, drift back toward what was written, and produce small events each season (`TIEBEAT`), shown in the chronicle more often when you are close to either person. Hidden ties (`!`) show only after one of the pair confides in you.
- **Knowing someone.** Their page shows what anyone can see. Asking about their life in Talk tells you their past at bond 25 and their secret at bond 60 (`c.know` 0, 1, 2). Tendencies and their role in a story appear as you learn. The page also remembers how you met and what you have done together (`c.pm`).
- **Tendencies** (six digits: bold, warm, honour, greed, roam, grudge) and likes/dislikes change: how much each kind of attention is worth to them, in Talk and in Help, Gift, Spar and idle talk; who will join you (the honourable refuse a cruel master and leave one; nobody follows someone far weaker than themselves; the company join at bond 22); how they fight beside you; whether they start or accept duels; whether they kill someone they have beaten; how often they leave home; how long a wrong lasts.
- **Requests.** Each of the 40 asks one thing of you once they have told you their past and trust you (bond 45, in person). The choices change the stories through `castOps` (bonds between other people, hostility between powers, flags the beats read).
- **Stories move without you.** `CAST_BEATS` play in order, a year or two apart, unless a choice of yours set the flag that prevents one. World > Stories shows each story, what has happened in it, and the people in it you have met.
- **Death.** The cast are hard to kill by accident; two people in the same unfinished story cannot kill each other. When one dies, the people close to them grieve, and if someone did it, some of them come for the killer.
- **Place.** People stay in their own town or village when at home, stand at their own door in the walking view, and companions speak up when you bring them home or near someone they are tied to.

**Not done, in rough order of value.** Looks are still random (a `look` field is read if given; nobody has one yet). Requests are one per person and do not chain. The stories have no endings of their own: beats stop and the world carries on. Nothing in a gate arena refers to the cast yet (Kestrel's brother, Ivo's heart). The company have no requests. Children and marriages of cast members are left to the old simulation.

## Artwork production pilot (29 December 2026)

The artwork manager's working inventory is `reports/Artwork production backlog.md`, regenerated from the current manifest and slot reports by `python3 tools/art-production/backlog.py`. The current branch remains the working branch; do not merge to main or overwrite other contributors' changes.

First pilot: one original 2×2 sheet, four newly registered v2 face plates (`face/sharp.png`, `face/round.png` for m and f). Existing oval and colour processing unchanged. Original sheet, extraction tooling, test and actual rendered comparison are in `tools/art-production/`. All twelve controlled exact-match v2 portraits render with the selected layer and distinct output; the random portrait gallery renders and the full `tools/smoke.js` suite passes. Facial-plane variation is visible but modest; stronger distinct anatomy and different eye shapes are the next target, not a bulk generation gate pass. No phone testing. Face/eye Batch 1 has 20 remaining files at this checkpoint. Complete Batch 1 and inspect the real gallery before moving to outfits. The skills/items report has 171 registered slots and none filled yet; stay with the approved portrait-first order.

## Portrait artwork Batch 1 complete (29 December 2026)

Followed D-01/D-14/D-15 and new artwork directions D-18–19; no gameplay or portrait renderer changes. The 20 remaining Batch 1 files are added in `www/art/part/v2/{m,f}/`: `face/square.png`, `face/long.png`, and `eyes/{round,droopy,narrow,wide}.png` plus each corresponding `.tint.png`. Four faces in the prior pilot are unchanged. The new plates and eye atlas were image-generated, extracted and registered with Python; upper head/ear/shoulder geometry retains the oval template, iris colour comes only from the recolour mask. The cyan marker used for extraction is absent from the eight finished eye bases.

The actual renderer gallery gate has been reviewed: `tools/art-production/batch1-face-rendered.jpg`, `batch1-eyes-rendered.jpg`, and `batch1-random-people.jpg` in the same folder. Forty controlled exact-match v2 renders passed (20 faces and 20 eye variants, both skin tones), independent left iris colour was tested for each of the eight new eye pairs on pre-encoding pixels; all general gallery and smoke checks passed in headless Chromium. New eyes are clearly more open/narrow/tired; some square/round and wide/round variants remain visually close because their anchors cannot change. Narrow eyes deliberately reveal little iris. No physical-phone check.

Batch 1 is 24/24. Backlog now has 50/343 present, 293 outstanding across registered portrait, skill and item files. Next: Batch 2 robe/coat/cloak/rags/gown (20 base/tint files total), keep both collars aligned with their tunic anchors. Art-manifest and Art slots report regenerated; offline cache is ww-18. Original source atlases and reproducible extraction and renderer tests are saved under `tools/art-production/`, not the shipped `www/` folder. Claude’s separate director branch/direction is untouched.

## Portrait artwork Batch 2 partial (29 December 2026)

D-01/D-14/D-15/D-18/D-19: four new garments: `www/art/part/v2/{m,f}/fit/{robe,coat}.png` and their four `.tint.png` companions. Scholar/priest robes have gold embroidery and crossed fabric; noble travel coats have leather straps and a brass fastening. The atlas is original, the cropping/cloth mask extraction is reproducible in `tools/art-production/extract-outfits.py`. The shoulder registration retains the original collar shape and avoids exposed skin seams. Existing outfits and renderer unchanged.

Actual engine comparison: `tools/art-production/batch2-robe-coat-rendered.jpg`; twelve exact selected v2 portraits render for tunic/robe/coat x masculine/feminine x two skin and cloth palettes, with tested isolated cloth recolour and neutral grayscale masks. No cyan guide chroma remains in the colourbase. Gallery visually inspected, full smoke checks pass in headless Chromium; no physical-phone test. Cache ww-19 and manifest refreshed.

Batch 2: 8/20 present. Total registered backlog 58/343 files present, 285 remaining. Next: `cloak`, `rags`, `gown` base and cloth masks for both sexes, then inspect the full outfit gallery before hair. Do not remake the robe/coat pair.

## Portrait artwork Batch 2 complete (29 December 2026)

D-01/D-14/D-15/D-18/D-19: remaining six garments now installed in `www/art/part/v2/{m,f}/fit/`: `cloak.png`, `rags.png`, `gown.png` and their six matching `.tint.png` files. Distinct travel cloaks, patched peasant clothes and ornamented court gowns use the same compatible neckline as the existing v2 portraits. No gameplay or renderer code changed; prior art retained. The source atlas and transparent extraction tool (`batch2-cloak-rags-gown-sheet.png`, `extract-outfits-grid.py`) are in `tools/art-production/`. Pale matte background was removed during extraction; no cyan guide hue survives the base, and the grayscale cloth masks leave permanent details alone.

The real renderer's six-outfit comparison across both body sets and two skin/cloth colours is `tools/art-production/batch2-outfit-rendered.jpg`; all 24 exact-match portraits and ten new outfit recolour checks passed. Reviewed this plus the actual random character gallery `batch2-random-people.jpg`; major class outfits now distinguish more people. Visually, the current front/back hair choices remain the strongest similarity, so next priority is distinct hair silhouettes, Batch 3. No physical-phone check.

Batch 2: 20/20 present. Total registered backlog 70/343 files present, 273 remaining. Next: men `hf/buzz`, `slick`, `spiky`, `sidepart`; women `hf/fringe`, `hime`, `sidepart`; then both sets `hb/bob`, `ponytail`, `braid`, `bun`, `mane`. Guide is reports/Portrait art brief.md. Cache ww-20, manifest and slot inventory refreshed. Full smoke checks pass in headless Chromium.

## Portrait artwork Batch 3 complete (29 December 2026)

D-01/D-14/D-15/D-18/D-19: 17 requested hair layers plus one useful Batch 4 extra, all original grayscale 512×512 alpha PNGs. In `www/art/part/v2/m/hf/`: `buzz`, `slick`, `spiky`, `sidepart`; in `www/art/part/v2/f/hf/`: `fringe`, `hime`, `sidepart` and bonus `swept`. Both m/f `hb/` contain `bob`, `ponytail`, `braid`, `bun`, `mane`. Old hairstyles and renderer untouched. Atlas source, matte segmentation and landmark registration are in `tools/art-production/batch3-front-sheet.png`, `batch3-back-sheet.png`, `extract-hair.py`.

Actual game galleries: `batch3-front-rendered.jpg`, `batch3-back-rendered.jpg`, `batch3-random-people.jpg` under `tools/art-production/`. 44 exact v2 controlled renders and tint changes passed (20 front, 24 back), grayscale and alpha size checks passed, both random gallery and all general smoke tests passed in headless Chromium. Inspected both black/silver palettes and contrasting skin tones. Front hair silhouettes now distinguish buzz, slick, spikes and side parts; rear braid, bun, bob/pony/mane are recognizable with unchanged front hair. Some combinations such as buzz plus ponytail can deliberately resemble a mullet and are not restricted; bangs can partly cover brow/upper lid but measured pupil anchors remain clear. No physical phone verification.

Batch 3: 17/17 present. Overall 88/343 registered files present, 255 remaining. Next: Batch 4 remaining parts, prioritise new brows/noses and common marks/accessories for greater exact-match coverage; see current backlog, do not redo any present assets. Cache ww-21, manifest and art-slot inventory refreshed.

## Portrait artwork Batch 4: eyebrow and nose details (29 December 2026)

D-01/D-14/D-15/D-18/D-19: twelve new v2 files in `www/art/part/v2/{m,f}/`: `brow/{arched,thick,thin,slashed}.png`, `nose/{button,hook}.png`. The two eyebrow pairs are registered at (217,208) and (297,208), with a deliberately clear shaved notch for slashed; nose layers are small base shadows at y=277, not replacement heads. Source atlas and processing in `tools/art-production/batch4-brow-nose-sheet.png`, `extract-brow-nose.py`; galleries in `batch4-brow-rendered.jpg`, `batch4-nose-rendered.jpg`, `batch4-details-random-people.jpg`. The 32 actual exact v2 renders passed. Nose effects are intentionally subtle since the face plate still controls facial structure.

Important test fix: `tools/smoke.js` previously assumed the arched brow was absent and asserted a straight fallback. It now tests the actual populated brow, then temporarily removes that slot from the in-memory manifest and verifies fallback remains correct, restoring the list afterward. No gameplay or renderer code changed. Full smoke checks pass after updating that stale fixture.

New objective coverage audit: `tools/art-production/portrait-coverage.js` samples 5,000 deterministic generated looks and checks exact v2 selection using the existing renderer's partChoose. With these 12 slots added, exact v2 coverage rises from 206/5000 (4.12%) to 1565/5000 (31.3%); 18 further looks use v1 fallback. This is a synthetic fixed-seed look sample, not the user's saved world or phone telemetry. See `portrait-coverage.json` for missing-slot frequencies; highest remaining are messy front hair, male curtain, female cascade/twin/wavy back hair, male beards, earring and elf ears. Prioritise those rather than arbitrary low-use accessories. Cache ww-22 and manifest/slot inventory refreshed.

Overall 100/343 registered files present, 243 remaining. Batch 4 39/111; next complete frequent missing hair and then beard/mark/ear/accessory layers.

## Portrait artwork Batch 4: all remaining hair slots (29 December 2026)

D-01/D-14/D-15/D-18/D-19: 14 newly filled v2 hair files. Eight independently illustrated layers from the new atlas: m/f `hf/messy.png`, m/f `hb/{wavy,twin,cascade}.png`. Six unisex designs are reused from the approved existing layers, rescaled horizontally to the matching skull width, rather than buying more generation: female-to-male `hf/{curtain,fringe,hime}.png`; male-to-female `hf/{buzz,slick,spiky}.png`. All front and rear hairstyle slots in ART.md are now present for both body sets. Source atlas `tools/art-production/batch4-remaining-hair-sheet.png`; reproducible extraction `extract-hair-completion.py` and cross-set registration `reuse-unisex-hair.py`.

Actual game galleries: `batch4-full-hair-front-rendered.jpg`, `batch4-full-hair-back-rendered.jpg`, `batch4-full-hair-random-people.jpg`. All 76 controlled exact-match v2 portraits render and recolour; all inspected, full smoke passed. The brow smoke fixture now locates the cache entry for the actual rendered URL instead of assuming it is the first cache row; other UI portraits can populate the shared cache asynchronously. No gameplay or renderer changes.

Coverage audit in this run's fixed sample: exact v2 2487/5000 (49.74%) versus 1588/5000 (31.76%) with just these new hair files masked out; 16 use v1 fallback. Next highest-frequency missing slots: male beard styles, elf ears and earrings for both sets, common marks. Synthetic sample, not player telemetry. Updated `portrait-coverage.json`, inventory, cache ww-23. Total 114/343 registered files present, 229 remaining. All listed head hair slots complete. Do beards and ear/accessory layers next.

## Portrait artwork Batch 4 facial hair (29 December 2026)

Eight original reusable beard plates registered for both body sets: stubble, mustache, goatee, full. The full beard and goatee include distinct chin coverage and a cleared lip opening; the source atlas and Python registration script remain in `tools/art-production/`. Twenty controlled exact-match v2 portraits (five options including none, two body sets, two palettes) passed, including lower-face recolour checks. The actual rendered gallery `batch4-beards-rendered.jpg` was visually inspected after correcting clipped source crops. The 5,000 synthetic-look audit found 2,887 exact v2 matches (57.74%), compared with 2,472 (49.44%) with just these beard layers masked out in the same run.

Registered inventory: 122/343 art files present; 221 remain. Cache ww-24. Next priorities: elf ears and earrings for both sets, then facial marks, accessories and remaining headwear; skills and item art remain outstanding. Use the regenerated backlog and current slot definitions rather than duplicating existing layers.

## Portrait artwork Batch 4 ears and first accessories (29 December 2026)

Twelve reusable v2 layers added for both body sets: elf ears, beast ears, earring, glasses, eyepatch and monocle. The source atlas and extraction/registration script are in `tools/art-production/`; pale lens paint was made translucent to retain visible eyes. Actual rendered galleries `batch4-ears-rendered.jpg` and `batch4-acc-rendered.jpg` reviewed; 32 exact controlled compositions verified across both sets and two palettes. Beast ears are the current additive fantasy design (the unchanged base face also retains human ears); a future renderer revision could optionally conceal those. The coverage audit measures 3,481/5,000 (69.62%) exact v2 matches, versus 2,909 (58.18%) with these twelve additions hidden in the same synthetic sample.

134/343 registered artwork files present; 209 remain. All ear slots and four of six accessory types are present. Cache ww-25. Continue with face marks, mask/blindfold, and headwear; skill and item art follows. No gameplay or renderer modifications.

## Portrait artwork Batch 4 facial marks (29 December 2026)

All sixteen listed mark layers registered: scar, cheekscar, freckles, mole, tattoo, warpaint, rune and blush for both body sets. These small graphic details were authored as supersampled RGBA vector painting in `tools/art-production/draw-marks.py`, saving image-generation usage while retaining soft skin-compatible alpha and consistent alignment. Actual gallery `batch4-mark-rendered.jpg`: 36 exact v2 renders inspected across both sets and two skin palettes; scars, freckles, ink and blush remain visible over dark skin. The tattoo and rune use fixed painted colors; no renderer recolour changes. Coverage audit: 4,523/5,000 (90.46%) exact v2 portraits versus 3,478 (69.56%) with only marks removed in the same synthetic sample.

150/343 registered art files present; 193 remain. Cache ww-26. All marks complete. Remaining portrait work is mask/blindfold and nine headwear types for each body set (22 files); next use a fitted atlas for these, then skill and item art. Headwear is now the main random-look coverage gap.

## Portrait artwork Batch 4 everyday headwear and last accessories (30 December 2026)

Twelve reusable v2 transparent layers installed in both `www/art/part/v2/{m,f}/head/` (circlet, headband, hairpin, hat) and `acc/` (mask, blindfold). Original six-cell atlas, extractor and verification script saved in `tools/art-production/`. Actual game galleries `batch4-head-a-rendered.jpg` and `batch4-acc-a-rendered.jpg` reviewed; 32 controlled exact renders pass. The cap allows a little natural hair to show at sides; the face mask and blindfold cover only their intended features. The synthetic random-look audit reached 5,000/5,000 exact v2 portraits, compared with 4,532 without these additions in the same sample. This is coverage of generated random looks, not every custom choice; five special headwear designs remain.

162/343 registered art files present; 181 remain. Cache ww-27. All accessories now complete. Next: crown, horns, demonhorns, halo, hood in both body sets (10 files); then skill icons and items/worn gear.

## Portrait illustration backlog complete (30 December 2026)

All ten remaining custom headwear layers installed in `www/art/part/v2/{m,f}/head/{crown,horns,demonhorns,halo,hood}.png`. Second original atlas and extractor registration are in `tools/art-production/`; the hood has a transparent face aperture, horns have distinct silhouettes, and the sacred halo floats above the hair. Twenty-four controlled exact v2 compositions passed; visually reviewed `batch4-head-b-rendered.jpg`, plus the complete random, color and feature galleries from the actual game. The 5,000 generated-look audit remains 100% exact v2; special headwear is not sampled by ordinary random looks but is covered by controlled tests. All registered portrait files (172/172) are present; exact portrait coverage does not include worn gear, which is still pending. Some color variants are deliberately bright; anatomy changes remain subtle for aligned plates. No physical-phone playtest.

Overall 172/343 registered artwork files present; 171 remain: 54 skill icons, 39 inventory item/relic icons, 78 worn gear layers. Cache ww-28. Start skill icons in thematic element atlases following `reports/Art slots.md`; bold 256×256 square icons on dark backgrounds readable at 40px, element colors and distinct action/support motifs. No gameplay or renderer changes.

## Skill icon batch 5A: Chaos and Divinity (30 December 2026)

Twelve illustrated 256×256 icons installed at `www/art/skill/{drain,frenzy,hex,pact,unmake,rebirth,mend,smite,rlance,ward,aegis,wrath}.png`. Two school palettes use a purple and gold radial dark ground respectively, with different motifs per skill. Original twelve-cell atlas and shared Python extractor are in `tools/art-production/`; extraction smooths crop-edge glows and preserves the main silhouettes. `verify-skill-icons.js` checks the actual `skIcon()` loads, unique images and no fallback, producing reviewed 40px/80px gallery `batch5-chaos-divinity-rendered.jpg`. All 12 slot registrations pass. Cache ww-29.

184/343 registered artwork files present; 159 remain. Skill icons 12/54; next Fire/Ice, Lightning/Poison, Steel/Wind, then the six unaligned grey skills. Keep element colors, readable attack/support shapes and consistent dark backing. No gameplay changes.

## Skill icon batch 5B: Fire and Ice (30 December 2026)

Twelve illustrated 256×256 icons installed at `www/art/skill/{ember,cauter,burn,kindle,sun,phoenix,frost,rime,blizz,mirror,zero,winter}.png`. Fire uses warm orange/amber and Ice blue-white; distinct flame, hand, heart, phoenix, crystalline armour, mirror, storm and snowflake motifs. Original atlas `tools/art-production/batch5-fire-ice-sheet.png`, shared extractor and actual game gallery `batch5-fire-ice-rendered.jpg`; all 12 exact loads and 40px/80px game icon renders verified and visually reviewed. Some ice motifs are intentionally close in hue but distinct silhouettes. Cache ww-30.

196/343 artwork files present; 147 remain. Skills 24/54. Next Lightning/Poison then Steel/Wind and grey. No gameplay changes.

## Skill icon batch 5C: Lightning and Poison (30 December 2026)

Twelve illustrated 256×256 icons installed at `www/art/skill/{static,storm,chain,spark,judg,surge,antid,venom,smoke,miasma,tide,plague}.png`. Lightning uses yellow-gold electricity; Poison uses lime/olive vapors and venom. Original atlas `tools/art-production/batch5-lightning-poison-sheet.png`, shared extractor and actual UI gallery `batch5-lightning-poison-rendered.jpg`; all 12 exact loads, no fallback, distinct images and 40px/80px renders passed and were visually reviewed. Some diffuse magical haze remains but motifs are legible at the actual size. Cache ww-31.

208/343 artwork files present; 135 remain. Skill icon progress 36/54. Next Steel/Wind, then the six grey skills. No gameplay changes.

## Skill icon batch 5D: Steel and Wind (30 December 2026)

Twelve illustrated 256×256 icons installed at `www/art/skill/{memory,rally,whirl,drum,glory,thousand,slash,veil,step,gale,tempest,eye}.png`. Steel uses silver iron with recognizable sword, horn, drum and rider silhouettes, Wind uses luminous mint curves, shield, boots, pennant and vortices. Original atlas `tools/art-production/batch5-steel-wind-sheet.png`, shared extractor and actual UI gallery `batch5-steel-wind-rendered.jpg`; all 12 exact loads, no fallback, unique images and 40px/80px renders passed and were visually reviewed. Cache ww-32.

220/343 artwork files present; 123 remain. Skills 48/54. All eight elemental schools complete. Next six grey skills, then item inventory and worn gear. No gameplay changes.

## All skill icon artwork complete (30 December 2026)

Final six non-elemental icons installed in `www/art/skill/{iron,mark,mist,volley,grave,exec}.png`. Original atlas `tools/art-production/batch5-grey-sheet.png`; pale matte removed using the shared extractor's `--clear-pale-matte` option so the pewter subjects sit on the same dark ground as other skills. Reviewed `batch5-grey-rendered.jpg`; all six actual 40px/80px render checks passed. The full 54-icon actual game verification and contact sheet `batch5-all-skills-rendered.jpg` confirm unique 256×256 art loads, actual `skIcon()` rendering and zero fallback for every defined skill. Cache ww-33. No gameplay changes.

226/343 registered artwork files present; 117 remain (39 item/relic inventory icons and 78 worn gear layers). Portraits 172/172 and skills 54/54 complete. Next inventory items in reusable thematic atlases. Items themselves should use neutral steel, leather and cloth with no rarity-colored glow (the game supplies rarity borders). Save original atlases; for worn weapons and trinkets reuse the matching item art where practical, register visible over-shoulder/throat/ear areas on both v2 templates, and separately draw fitted armour overlay as needed.

## Inventory icon batch 6A: base weapons (30 December 2026)

Eight original 256×256 transparent neutral-material inventory icons installed in `www/art/item/{saber,spear,longsword,daggers,bow,staff,glaive,fan}.png`. Original reusable complete weapon silhouettes in `tools/art-production/batch6-weapons-sheet.png`; `extract-item-icons.py` removes detached matte fragments, preserves transparent backgrounds and modestly lifts dark material mids for thumbnail readability. `verify-item-icons.js` validates the real `itemIcon()` at 40px and 80px with common and epic rarity frames, no fallback, correct dimensions and distinct images. Gallery reviewed at `batch6-weapons-rendered.jpg`; bow and long hafts are naturally slender at 40px, with recognizable separate tip designs. Cache ww-34.

234/343 artwork files present; 109 remain. Inventory 8/39. Next six base armour and six trinket icons, then all legendary/mythic relic inventory icons. Use original weapon sprites later for 512px worn layers on both portraits, behind shoulders. No gameplay changes.

## Inventory icon batch 6B: base armour and trinkets (30 December 2026)

Twelve illustrated 256×256 transparent items added at `www/art/item/{leathers,chainmail,scale,battlerobe,plate,wrap,ring,amulet,talisman,bracer,earring,seal}.png`. Original `tools/art-production/batch6-armour-trinkets-sheet.png` keeps front-facing torso armour and distinct trinkets for later reuse on portraits. Optional pale-matte removal added to item extractor, preserving opaque material and clean transparency. Actual `itemIcon()` 40px/80px common/epic frames checked with no fallbacks and visually reviewed in `batch6-armour-trinkets-rendered.jpg`; all 12 are differentiated. Cache ww-35. Worn armour will need separate collar/shoulder registration and neck aperture masking; these files are inventory only.

246/343 registered files present, 97 remain. All 20 ordinary inventory types complete (20/39); next 19 unique legendary/mythic relic inventory designs, then 78 worn layers. No gameplay changes.

## Inventory icon batch 6C: legendary and mythic weapons (30 December 2026)

Eight original 256×256 transparent relic icons installed in `www/art/item/{oathkeeper,windreaver,heartstring,stairbrand,gatefang,worldsedge,skysplitter,prayerspear}.png`. Distinct lore-directed designs, including clasped oath-ring crossguard, slimmer wind saber, red-string bow, stepped glaive, organic fang spear, broad World’s Edge, split-guard silver Skysplitter and parchment prayerspear. Neutral paint with no rarity-colored glow; real gold/red game rarity frames verified at 40px/80px. Original full sprites `tools/art-production/batch6-relic-weapons-sheet.png`, actual UI gallery `batch6-relic-weapons-rendered.jpg`; all eight unique loads, no fallback, correct dimensions, gallery visually reviewed. Cache ww-36.

254/343 files present, 89 remain. Inventory 28/39; remaining 11 relic armour/trinkets, then all 78 worn layers. No gameplay changes.

## All inventory item and relic icons complete (30 December 2026)

Final eleven illustrated 256×256 transparent relic icons installed at `www/art/item/{ashenmantle,wardenplate,hollowshroud,deeproad,firstsilence,kingsseal,wardeneye,lanternheart,laststair,calamityheart,emptythrone}.png`. Distinct lore-directed designs with neutral materials and game rarity frames. Original reusable source `tools/art-production/batch6-relic-armour-trinkets-sheet.png` includes front-on torso garments and isolated pendants, talismans, earrings and seals. Actual UI `batch6-relic-armour-trinkets-rendered.jpg` verified and visually reviewed. Full `batch6-all-items-rendered.jpg` checks all 39 actual inventory icons with correct dimensions and no fallback or duplicate image. Cache ww-37. No gameplay changes.

265/343 registered files present, 78 remain. Portraits 172/172, skills 54/54, inventory icons 39/39 complete. Next all worn gear layers: 16 weapon designs × 2, 12 trinket designs × 2, 11 armour designs × 2. Prefer using complete item source sprites to keep inventory/worn designs visually consistent; test actual renderer, compare with no gear, and use body-template registration for armour. Ring/bracer/seal can be represented as attached display accessories on the collar/shoulder since hands are off-canvas. Record any such design caveats. 

## Worn gear batch 7A: all weapons (30 December 2026)

Thirty-two 512×512 transparent portrait layers added in `www/art/part/v2/{m,f}/wpn/` for all 16 ordinary and relic weapons: saber, spear, longsword, daggers, bow, staff, glaive, fan, oathkeeper, windreaver, heartstring, stairbrand, gatefang, worldsedge, skysplitter, prayerspear. `tools/art-production/register-worn-weapons.py` reuses the exact high-resolution original inventory atlases, rotates or scales behind the right shoulder and adjusts the feminine template offset. Sword grips, spear tips, bow limbs and other recognizable shapes peek beyond the shoulder; original back-layer ordering obscures most of each weapon. No added image-generation usage for these overlays. Twin daggers were repositioned to meet the shoulder rather than float; fan is carried open on the back. A slim bow is naturally less prominent.

`verify-worn-gear.js` starts a real new game and equips actual items, checks gearLook/partFace exact keys on both body sets and two hair/skin palettes, and compares pre-encoding pixels against no gear. All 72 controlled renders (64 equipped + 8 unequipped baselines) passed; final galleries `batch7-weapon-base-rendered.jpg` and `batch7-weapon-relic-rendered.jpg` visually reviewed after position refinements. Cache ww-38. 297/343 registered files present, 46 remain (24 trinkets + 22 fitted armour). No game renderer changes.

## Worn gear batch 7B: all trinkets (30 December 2026)

Twenty-four 512×512 transparent portrait trinket layers installed in `www/art/part/v2/{m,f}/trk/`: ring, amulet, talisman, bracer, earring, seal, kingsseal, wardeneye, lanternheart, laststair, calamityheart, emptythrone. `register-worn-trinkets.py` reuses original high-resolution item atlases and paints a small neck cord where needed. Amulets preserve original chain, earrings sit on the ear, bone/parchment talismans hang at the throat, seals and signet ring are looped onto cords, bracer is displayed on the shoulder strap (hands and belts are off-canvas). These are purposeful portrait abstractions, not literal changes to equipment mechanics. The game retains original gear slots.

`verify-worn-gear.js trk` validates actual equipped item IDs, pre-encoding pixel differences and exact v2 renders for both body sets and two palettes; all 56 controlled portraits (48 with trinket + 8 unequipped) passed. Base/relic galleries `batch7-trinket-base-rendered.jpg` and `batch7-trinket-relic-rendered.jpg` visually reviewed; earrings remain naturally small and may be partially obscured by hair. Cache ww-39. 321/343 registered files present, only 22 fitted armour layers remain. No renderer/gameplay changes.

## Registered artwork production backlog complete (30 December 2026)

Final 22 worn armour layers installed in `www/art/part/v2/{m,f}/fit/`: leathers, chainmail, scale, battlerobe, plate, wrap, ashenmantle, wardenplate, hollowshroud, deeproad, firstsilence. `tools/art-production/register-worn-armour.py` reuses original inventory atlas paintings, removes exterior pale matte and registers cropped upper torso to the existing body-specific tunic/robe/armor/cloak envelopes, retaining the original neck opening and shoulders. The material and characteristic relic details are kept as fixed colors (no optional faction tint on these armour pieces); full-body gear remains the existing code-rendered representation. Base and relic actual-render galleries `batch7-armour-base-rendered.jpg` and `batch7-armour-relic-rendered.jpg` visually reviewed after removing collar matte fringes. All 52 controlled armour portraits (44 equipped + 8 unequipped) pass.

**Final integration gate:** `verify-worn-combinations.js` starts a real new game, equips an actual weapon, armour and trinket simultaneously, and checks all exact layer keys. 44 unique full gear combinations across both body sets and two skin/hair palettes passed; actual renderer gallery `tools/art-production/batch7-all-gear-combinations.jpg` visually reviewed. 343 registered PNGs decode and have the exact 512×512 portrait or 256×256 icon dimensions. 5,000/5,000 random-look portraits still have exact v2 coverage. Manifest, generated slot report and production backlog rebuilt; cache ww-40; full smoke passed in headless Chromium. No gameplay or renderer code changed and no physical-phone test performed.

**343/343 registered artwork files present; zero outstanding in this backlog** (172 portrait layers, 54 skill icons, 39 inventory/relic icons, 78 worn equipment layers). `reports/Art slots.md` is 171/171 drawn and `reports/Artwork production backlog.md` has no missing files. Original art source atlases and repeatable extraction/QA scripts remain under `tools/art-production/`; only integrated sprites ship in `www/art/`. Existing title, active scenes, map icons, troop cards and battle grounds were already shipped. Reserved victory/defeat/captive banners, unused element/synergy emblems and unregistered world/gate/cast features remain deferred as described in the backlog, not missing required slots. Claude should continue gameplay development on the shared branch; if new actual slots are registered, update the backlog rather than silently marking them covered. No additional credits purchased.


## Ongoing Dot task coordination (30 December 2026)

Owner directive D-20: Dot checks this repository every two hours for tasks meant for it, even when the artwork backlog is empty. Put specific artwork/visual tasks and their acceptance criteria in the handoff or a clearly assigned issue; register any new asset slots in the relevant art backlog. Dot will commit reviewed work and keep this handoff current. The owner is considering changing battle and gate graphics; no replacement art assets are yet registered or approved for that redesign. Agree on visuals and renderer requirements before mass production, to avoid wasted artwork. At the initial check the registered artwork backlog was complete and no open GitHub issues were found.

## 2D animated combat prototype — owner direction D-21 (30 December 2026)

Owner assigned Dot the visual redesign of battles and gates: illustrated 2D, good animation/effects, no need for AAA fidelity, same existing character customisation. Generic troops first; every swordsman shares animations, other weapons have their own sets. Prove one reusable humanoid skeleton before scaling. This supersedes the consideration-only status in the previous section. See `reports/2D combat art and animation brief.md` for current task queue, production contract, sources and QA.

**Proof delivered:** `tools/combat-visual-pilot/` contains original generated 16-cell knight rig atlas, reproducible Python assembly and animation, 6 baked clip atlases (3 motions × 2 kits), animated preview, and an isolated actual game simulation test. Same joint curves equip a helmet/shield and recoloured cloth without redrawing. First real battle visual test: 38 vs 38 swordsmen in the existing engine, exact unchanged simulation state through 180 draw-only frames, no script errors, actual screenshots and 4-second clip. Synthetic 230-actor stress measures drawing submission only, not Android or total frame time. No gameplay/rendering release code changed; no new registered combat art slots yet. User can review the visual pilot before mass production. Preserve the prior 343/343 portrait/skill/item/equipment backlog and existing behaviour. Dot owns refinement, real gate hero pilot, rear/north facing art, realistic attack cycles, effects and mapping. Wait on bulk art production until the core skeleton proof is accepted. Claude can continue gameplay work separately; avoid overlapping changes. No additional credits purchased.

**Owner feedback, 30 December 2026 02:45 Lisbon:** "Yes looking great!" after seeing the shared-rig animation and actual 38-vs-38 battlefield pilot. Keep this visual direction; continue refining shared motion, suitable rear/north facings and the real gate pilot. This is approval of the initial look, not evidence that the final animation or physical-device performance is validated.

## The director's branch (`claude/director-vision`, D-17)

**Since 30 December 2026 this is the main version of the game (D-22): `main` is kept equal to `claude/director-vision`, and every worker should start from `main`.** The director's research, reasons and plan are in `reports/director/`: start with the "State of the game" at the top of `Journal.md`, then `Vision.md`. The director merges `claude/amazing-wozniak-0h0mwd` at the start of each cycle so artwork and fixes made there arrive on `main`.

### Gate shape (cycle 3)

Changed in `www/surv.js`, with one line of text in `www/ui.js`.

- **Length follows rank** (`svLen(rank)`): ranks E and D last 330 seconds, C and B 540, A and above the old 900 (`SV_BOSS`). The length is kept on the run (`run.len`) and in `SV.len`; `SV.bossAt` is set from it. This departs from D-04's "boss at the 15-minute mark" for the lower ranks; the reason is in `reports/director/Vision.md`.
- **The same arc, faster.** Enemy health growth, enemy kinds and spawn rate now read `svM()`, minutes on a stretched clock (`SV.k`), not `SV.t/60`. A 330-second gate reaches minute 9 of the old curve by its end, a 540-second gate minute 12. Use `svM()` for anything that should scale with how far through the gate the player is.
- **Three acts** (`SV_ACTS`, `SV.act`). Each act builds, then peaks (spawn rate times 2.2, a ring of grunts, and an elite in acts one and two), then lets go for ten seconds. Before the lord there are eight seconds with no spawns. The timed elites every 180 seconds and the ring every 150 are gone; the peaks replace them. `SV.mult` holds the current spawn multiplier.
- **Banking.** At the start of acts two and three `run.bank={n,gold}` records what is carried, with a small heal. On a fall, `svEnd('dead')` gives back the first `bank.n` items and `bank.gold`; before, a fall returned nothing.
- **A quicker start.** Six grunts ring the player at the first frame; the base spawn rate is 1.5 a second rising with `svM()`, up from 1.
- **The lord's health** is scaled by length (0.4, 0.65, 1) because a short gate ends at a lower level.
- **Seen from outside.** `SH.gate` is redefined at the end of `surv.js`: minutes, "three acts, then its lord", and a word for the ratio (`svWord`: far beneath you, within your strength, an even fight, hard, deadly). The HUD line starts with the act.
- **Numbers** (`node tools/gate-sim.js "0.7,1,1.4" 6 "0,2,4"`; the third argument is new and lists gate ranks). Stand-in player, wins out of runs: rank E at 0.7 of your power 6/6, equal 6/6, at 1.4 4/6; rank C 6/6, 4/6, 3/6; rank A 4/4, 4/4, 1/4. A level every 16 to 23 seconds. Enemies on screen reach the cap of 230 at the peaks; before this change the stand-in rarely saw more than 40. The lord lasts 40 to 100 seconds. The weakest gates are on the easy side on purpose: they will be a new player's first.
- **Checks.** `tools/smoke.js` has a new line: "a weak gate is short, runs in acts, and a fall keeps what an act made safe". The pause check now opens a gate that does not end by itself.
- **Not done.** The "Save and reload" step of the smoke test failed once in about ten runs ("the game can be saved": a battle was still open after the random presses). I did not find the cause and have not seen whether it happens on the shared branch too. Nothing was played by hand or on a phone. A gate is still lost if the app is closed inside it; that is the next but one item.

### Gate feel and reading (cycle 4)

All in `www/surv.js`. No art was added; shapes are still drawn in code (D-06).

- **Blows.** `svHit` sets `e.fl` (the enemy is drawn white for 0.09 s) and pushes ordinary enemies a few pixels away from the player. `svKill` adds a `pop` effect (a ring and four sparks).
- **Being hurt.** `svHurt` adds trauma (`svJolt`), starts a red edge on the screen (`#svvig`, a DOM layer; `SV.hurtT`), freezes the simulation for 0.06 s (`SV.stop`, real play only), and gives 0.5 s of safety, up from 0.35. The red edge stays on faintly under 30% health. There is no full-screen flash.
- **Shake.** `SV.tr` from 0 to 1, falling by 1.9 a second; the camera moves by trauma squared times 6 px. `svCalm()` is true when the Shake setting is off or the phone asks for reduced motion, and then nothing shakes.
- **Shards** speed up as they fly in (`g.pull` grows from 0 to 1) and play a note that rises with a quick run of them, capped at eight steps.
- **Sound and the hand.** `svSnd`, `svTick` and `svBuzz` do nothing when the stand-in is playing. The budget: no vibration for kills or shards; a light one for choosing a gift and opening a chest; a firmer one when hurt; a heavy one for a level and for the lord's death. Sounds: a quiet tick for kills (at most eleven a second), `up` for a level, `hurt`, `coin`, `horn` when the lord comes, `big` when it dies, `death`.
- **Shapes.** Each enemy kind has its own outline so it reads without colour: grunt round, fast a triangle pointing at you, brute a square, spitter a diamond, charger a five-point star, elite a hexagon with a gold ring, the lord an eight-point star. The player's own weapon arcs are drawn fainter than anything that can hurt.
- **The stick.** An 8 px dead zone, then speed rises to full at 32 px of throw (it used to need 50). The drawn knob still follows the thumb out to 50 px. Lifting the thumb keeps the last direction for a tenth of a second (`SV.grace`, `SV.gv`), so re-planting it does not stop you.
- **HUD.** Pause is 48 px high. The line under the bars is rebuilt when the level, the act or the lord changes; the bars are written at most five times a second unless you were just hurt. Enemies touch you 3 px later than their outline.
- **Numbers after this cycle** (stand-in, wins out of runs at 0.7, 1.0 and 1.4 of your power): rank E 8/8, 8/8, 5/8; rank C at 1.0 and 1.4: 5/6, 3/6; rank A at 1.0 and 1.4: 4/4, 4/4 (the earlier 1/4 at 1.4 was also four runs, so treat rank A at 1.4 as unknown). The shortest gate's clock was eased once more (`SV.k` reaches minute 8, not 9).
- **Checks.** New smoke line: "a blow flashes and pushes, a wound shakes the screen, and the shake can be turned off". The stick, the red edge and the HUD refresh were checked once in a headless browser with real touch events, not on a phone.
- **Not done.** No pooled objects yet: `svStep` still builds a Map and filters arrays every frame. Sounds were not heard by anyone; they are synthesised and their loudness is a guess. Hit-stop and shake amounts are starting values.

### A gate waits for you (cycle 5)

`www/surv.js`, and the gate-mouth card in `www/ui.js`.

- `svSnap(store)` copies the arena onto the run as `run.snap` (plain data: the fields in `SV_SNAPK`, the enemies, shots, warnings on the floor, and where the lord is in the list). References are turned into numbers on the way out (`e.altar` to an index into `SV.secrets`, a warning's `mover` to a flag) and back into objects in `svLoad`. `SV_SNAPV` is the format number; a snapshot with another number is ignored and the gate starts over. Add a field to `SV_SNAPK` when you add state to `SV` that must survive.
- It is taken at every level-up, every new act, every pause, when the app is hidden, and every fifteen seconds of play. With `store` it also calls `saveGame()` (level-up, pause, hidden); the others only update the run in memory and reach storage with the next save.
- The gate-mouth card (the one a save opens on if the app closed inside a gate) offers "Back to where you were" (`roomAct('back')`, which is `svOpen(run,true)`) above "Start it over". Coming back always lands on the pause panel, or on the gift choice if that was open.
- Measured in a headless browser on a new world: the save is about 174,000 characters and takes 4 ms, so saving at each level-up is not felt there. A long life will be larger; not measured.
- **Check.** New smoke line: "a gate left in the middle waits as it was, lord and all" (the state goes through JSON, as a save does, with the lord mid-charge and an altar's creature alive). Also done once by hand in the headless browser: hide the page, reload, load the slot, go back in.
- **Not done.** A gate closed on the "The gate is yours" panel before "Walk out" is pressed comes back up to fifteen seconds before the lord died. The title screen still needs one tap on the save to continue. Closing the app without it ever being hidden (a crash) loses up to one level's worth of play.

### A gate for someone (cycle 6)

`www/asks.js` (loaded after `cast.js`) gives each gate one named person who wants it closed, and makes them remember how it went.

- `gateAsk(g)` picks the person once and stores `g.ask={who,k,i}` (or `null`): family living in the gate's region first, then a companion, then someone you know there, then a local of the cast. A region where nobody lives has no asker and the card is not shown.
- `ASK` is the table of kinds (`kin, pal, greed, honor, warm, bold, plain`), chosen from the person's tie to you and their nature. Each has lines for the ask, the win and the fall, a bond change, and sometimes gold, food or fame. To add a voice, add lines to a kind; to add a kind, add a row and a branch in `gateAsk`.
- The gate sheet shows the ask above the time and difficulty line (`.ask`). On a clear, `finishRun` adds their line and "Name +bond" to the result card. On a fall, `svEnd('dead')` does the same with a smaller bond rise. Either way `c.gm={n,fell,at,y}` is kept on the person and their page says so, and the chronicle gets a line.
- It wraps `SH.gate`, `enterGate`, `finishRun`, `svEnd` and `SH.char`; nothing in those files was edited.
- Smoke: the "A gate for someone" block.

### The opening (cycle 7)

`www/opening.js` (loaded last) is the first ten minutes of a new life.

- **One tap.** The title's first button is `A.quick`: first empty slot, the saved difficulty, origin "Born here", a random name and face. "New world" still leads to the slot, difficulty and full form. If every slot is full, the tap opens "New world".
- **Home first.** `A.begin` is wrapped: every fresh life with living family starts on the generated scene `GEN.home` (a parent, or a sibling if there is no parent), and gets a rank E gate in the home region marked `first:1` whose asker is that same person. "Go and look at it" opens the gate sheet at once; "Sit down and eat first" shows a card and then the sheet; "Not today" leaves it on the map.
- **The first gate** (`run.first`) is capped at 0.8 of your power (`OPEN_Q`) and shows "Drag to move. You strike by yourself."
- **One thing at a time.** `openStage()` is 0 until the first gate is over (won, lost or left) or `OPEN_DAYS` have passed. At 0 the bar has no Company or Bag, the map has no Company, Morale or ambition chips, tips other than the map tip are held back, and a chip "The gate near home · Name asked" (`A.first`) opens the gate sheet from anywhere.
- **The awakening** scene, which used to open every life, now follows the first gate (`GEN.wake`, the same scene with one bridging sentence). Heirs and rebirths are unchanged.
- Smoke: "The opening" block at the end.

### The line on the map (cycle 8)

- `threadGate()` in `www/opening.js` picks the one gate somebody close to you is waiting on: the first gate of a new life, otherwise the gate whose asker scores highest on bond, family (+60) and party (+40), and only if that score reaches 20. The map HUD shows it as a chip, "Gate at Place · Name asked" (`.thread`, action `A.first(i)`), which opens that gate's sheet.
- The Morale chip is no longer on the map HUD unless morale is under 30 (the bar in the side panel already shows it); this made room for the line.
- `askTag(g)` in `www/asks.js` adds "Name asked." to the gate rows in Bonds and in the map's Destinations list.

### The battle on a landscape phone (cycle 9)

- `bt3Draw` in `www/battle3d.js` sets `BT.side` when the 3D view is wider than 1.25 times its height (and it is not a duel). Then the camera sits to the side of the field: your line on the left, theirs on the right. While the player has not moved the view (`BT.cam.free` false) it frames itself: the whole field during deployment, and during the fight the smallest view that keeps every standing unit of both sides in sight. Upright phones and the flat fallback keep the old view from behind your line.
- `btCam` in `www/battle.js` maps drags to the turned field when `BT.side` is on, and a pinch now counts as taking the camera (so the auto-framing does not fight it).
- Taps need no change: they are ray casts on the ground.
- In landscape the last row of the battle panel (Begin the battle; Pause, Speed, Skip) is pinned to the bottom of the panel (`index.html`, landscape block). The deployment band is drawn stronger (opacity .24).
- Smoke: one battle is run at 800 by 360 and checks that every unit of both sides is inside the view during deployment with your line on the left; another checks the upright view is unchanged.

### Tidings (cycle 10)

`www/tidings.js` (loaded after `opening.js`) shows the player what the world did to people they know.

- `say` is wrapped to number every chronicle line (`e.n`, counter `S.logN`). Lines from older saves have no number and are never counted as news.
- `tidKnown(c)`: 3 for family and companions, 2 for a bond of 40 or more either way, 1 for 15 or more or a cast member you have met, else 0. `tidList(unread)` returns chronicle lines about such people that the player was not part of (`ids` without the player), newest first, at most forty.
- The map HUD gets a chip "Word of Name +n" (`.tid`) when there is unread news; it opens the sheet `SH.tidings`, and opening it marks everything read (`S.p.tidN`). The player's chronicle sheet gets a button to the same page. Hidden during the opening (`openStage()===0`).
- Smoke: the "Tidings" block at the end.

### Gifts in a gate: slots, pairings, re-offers (cycle 11)

All in `www/surv.js`.

- **Slots.** A run holds `SV_SLOTS` (7) kinds of gift. Once that many are held, `svOffer` only offers ranks of held gifts. The card shows "n/7 kinds of gift held".
- **Pairings.** `SVE` lists them as `[gift, gift, name, text]`: Tempest (storm + keen), Great wheel (orbit + reach), Deep winter (nova + mend), Reaping (might + multi), Bulwark (guard + vigor). When both gifts are at rank `SV_PAIR` (3) the pairing is the first card offered, once. Taken pairings live in `SV.evo` and are read with `svEvo(id)`; each changes a rule where the gift takes effect (search `svEvo(`). To add one: a row in `SVE` and one `svEvo` test at the effect. A normal gift's card says which pairing it leads to and how far along both halves are, as soon as either half is held.
- **Re-offers.** `SV.rr` (starts at `SV_RR`, 2) and the card's "Offer others" button (`svAct('reroll')`), which draws three gifts not in the current offer where it can.
- `evo` and `rr` are in the resume snapshot (`SV_SNAPK`).
- The stand-in takes a pairing whenever one is offered; `window.SV_BOTPREF` replaces its order of preference.
- `tools/gift-table.js` plays gates favouring each gift in turn and prints wins, lowest health, how long the lord lasted and kills. `tools/gate-sim.js` now prints pairings taken after the gifts.
- Smoke: the "Gifts in a gate" block.

### Play log, on the device only (cycle 12)

`www/playlog.js` (loaded after `tidings.js`) keeps counts of real play in one `localStorage` entry, `ww-playlog` (`PL`): minutes and openings per day (last 30 days), the last 60 gates (rank, strength, how it ended, time, level, gifts, pairings), per-gift offered and taken counts, re-offers used, lives begun. The stand-in (`SV.bot`) is never counted. Nothing is sent anywhere, and a smoke check fails if the file ever gains a network call.

- Menu has "Play log", which opens `SH.playlog`: the log as plain lines (`plText()`), "Copy as text" and "Clear the log". Gifts taken 80% or more, or 10% or less, of at least eight offers are flagged.
- It wraps `svTake`, `svAct`, `svEnd`, `A.begin` and `SH.menu`.
- The log is separate from saves and from `META`, so it survives deleting a world and is not inside a save code.

### Comfort in gates (cycle 13)

- `META.set.pace` (0, 1, 2) slows the gate to 100%, 85% or 70% (`SV_PACE`, applied in `svFrame` only, so the simulators are unaffected). Menu: "Pace inside gates".
- `META.set.flash` (default 1): when off, enemies do not turn white when struck and the red edge on a wound is faint. Menu: "Flashes".
- Smoke: the "Comfort" block. Note: the portrait check "off, exact match and everyone modes work" failed once in four smoke runs and passed on the others; it is not touched by this branch.

### Save safety: a second copy (cycle 14)

`www/safe.js` (loaded last). Research: `reports/director/R15 WebView performance.md`, findings 44 to 48.

- `saveGame` still writes `localStorage` first, exactly as before. It then hands the same JSON and `META` to IndexedDB (database `ww-safe`, store `kv`, keys `slot-N`, `meta`) without waiting; if saves come faster than writes finish, only the newest is written.
- Every ten minutes at most, the copy being replaced is kept as `prev-N`: one older state per slot.
- `readSlot(i)` falls back to the copy, then to the older copy, when `localStorage` has nothing readable, and mends `localStorage` from it.
- At start, if `localStorage` has lost `META` altogether (the system cleared it), `META` and all slots are restored from the copy and the title is redrawn with a toast.
- `navigator.storage.persist()` is asked for once, after the first save. The answer is in `SAFE.persist`; nothing depends on it.
- Not done: moving saves to a native file (`@capacitor/filesystem`), which is the stronger fix R15 recommends; it needs a real device to verify. IndexedDB lives in the same WebView profile, so "Clear data" in Android settings still removes both copies. The save code in the Menu remains the way to carry a life elsewhere.
- Smoke: the "Save safety" block at the very end (it reloads the page, so add new blocks before it).

### Arena speed (cycle 15)

No code change. `tools/arena-speed.js N` measures one frame of the arena (step and drawing) with 230 enemies on a processor slowed N times. At 6: step 0.6 ms middle, 7.2 worst; drawing 0.7 middle, 6.3 worst. The second work list is at the end of `reports/director/Vision.md`.

### News you can answer (cycle 16)

Second half of `www/tidings.js`.

- `callMaybe(e)` runs on every chronicle line. A death (`k:'death'`), a birth (`k:'birth'`) or a marriage (text match) involving someone with `tidKnown` of 2 or more, that the player was not part of, becomes a call in `S.p.calls`: `{n, kind:'death'|'wed'|'birth', who, reg, until, hosts}`. `hosts` are up to three living people there (the family, the person's kin and spouse). It stays open for `CALL_SEASONS` (2).
- The map HUD shows the oldest call as a chip, "Name's burial · Place · by next season" (`.call`, `A.call(n)`), which rides to the nearest site in that region.
- `callDaily()` (from `campDaily`) plays the generated scene `GEN.call` when the player is in that region and not busy. Each choice raises the bond with every host (and with the person, for a wedding or a birth), and some cost a day or gold. When the time runs out instead, each host's bond drops (8 for a burial, 4 otherwise) and the life's chronicle gets a line. Either way `c.rem` on the person gets `[year,'came'|'away']` for later use.
- Smoke: the "News you can answer" block (it must stay before "Save safety", which reloads the page).

### The lord breaks; two gifts retuned (cycle 17)

In `www/surv.js`.

- `svRage()` is the number of seconds a lord has lived past `SV_RAGE` (70). From then on every blow against it is multiplied by `1 + svRage()/30` and its attacks come `1 + svRage()/140` times as often; its damage does not rise. One line is shown when it starts. Measured with the stand-in at 1.6 times your power, rank E: the lord lasted 192 s on average before, 119 to 162 s after, with win rates inside the noise (7 of 8 before; 4 of 8 and 7 of 10 in two runs after).
- Second breath mends 0.35% of health a second per rank (was 0.5%). Keen eye gives +10% critical chance per rank and makes critical hits 0.1 stronger per rank (was +8%, nothing else).
- `tools/gift-table.js` takes an optional fourth argument, a list of gifts to measure.

### A companion's gift (cycle 18)

In `www/surv.js`. Each companion beside you in a gate (`SV.pals`) has a `kind` from their class: `blast` (mage, scholar, arcanist), `ward` (priest, monk, saint), otherwise `shot`. `svPalGifts()` (called at the end of `svOpen`, after a resume too) adds one gift per companion to `SVU` under the keys `pal0`, `pal1`, `pal2`, named after them ("Mara's fire"), three ranks each. They do not count toward the seven kinds and are still offered when the slots are full.

- `shot`: looses a third more often per rank, and the arrow passes through one more enemy per rank.
- `blast`: bolts burst (radius 34 + 14 per rank) and come a third more often per rank.
- `ward`: every 7 minus rank seconds mends 2% of health per rank and gives a short ward.
- Not measured with companions in the simulator: `tools/gate-sim.js` starts a new life with nobody in the party.
- Smoke: the companion checks in "Gifts in a gate". The "Comfort" check now sets flashes on before toggling, because the random-play step can press that switch.

### Battle reading at phone size (cycle 19)

- In the side-on view during a fight, `btOverlay` (`www/battle.js`) draws a badge above every group of both sides: a square for foot, a triangle for bows, a diamond for horse, in the side's colour, with the number still standing. Your selected group's badge has a gold edge.
- `#btrecam` ("◎ Follow") appears at the bottom right of the field whenever the player has dragged or pinched the 3D view during a fight; pressing it sets `BT.cam.free=false` so the view frames itself again.
- Smoke: the landscape battle also drags the field and presses the button.

### One thing at a time, continued; play log widened (cycle 20)

- `www/opening.js`: `openShow(k)` for `k` in `bag`, `co`, `amb`. In a life begun through the new opening, after the first gate: the Bag button appears with the first item carried; the Company button and chip with the first person or troop marching with you, or the first village or town entered; the ambition chip and its tip with the first town or castle entered (or once an ambition is already chosen). Each is remembered in `S.p.flags.rvbag / rvco / rvamb` and announced once by a toast (`OPEN_SAY`). After `OPEN_ALL` (20) days everything is shown without a toast. Lives without `flags.first` are untouched.
- `www/playlog.js`: also records `battles` (end, length, duel, siege, side view, losses; watched battles are not counted), `open` (which answer was given on the first morning, how many lives entered the first gate) and `where` (what was on screen each time the app was put away, from `plWhere()`). The page prints three more lines from these. Still no network calls.
- Smoke: the fall check now makes the stand-in stand still with no companions, because a lucky stand-in at 1 health sometimes survived the whole test.

### The third list: companions measured, Second breath reshaped, enemy groups readable (cycles 21 to 23)

- `tools/gate-sim.js` takes two more optional arguments: companions by class, and gifts the stand-in favours. `node tools/gate-sim.js 1.4 10 0 mage,hunter,priest pal0,pal1,pal2`.
- `www/surv.js`: a companion's blow is capped at `SV_PALCAP` (0.7) of the player's attack. Before, a party of three strong companions killed a lord in about 12 seconds (measured). With the cap, at 1.4 times your power: alone 4 of 10 won; one companion 8 of 10; three 9 of 10, lord about 65 s.
- Second breath mends 0.5% of health a second per rank, but only once `SV_CALM` (4) seconds have passed since the last hit (`P.calm`). Favoured, it wins 9 of 12 at 1.4 times your power, next to Stone skin's 10 (it was 11 to 12 of 12).
- `www/battle.js`: badges that would sit on top of each other are moved apart. A tap on an enemy soldier shows "Their bows: 6 standing." with one line on what that kind is weak to (`BT_FOE`); an order to your own group still goes through.

### Single combat in the arena (cycle 24)

A fight of one against one no longer opens the 3D field. `www/duel.js` (loaded after `playlog.js`) wraps `btOpen`: when both sides are one hero with no troops and the fight is not being watched, `dlOpen(spec)` opens the gate arena with `SV.duel` set, and `dlFinish(how)` hands `spec.done` a result of the shape `btEnd` makes. Story duels, sparring, legend guardians and gods fought alone all go this way.

- The foe is the arena's `boss` with `duel:1`, the size of a person, inside a ring of radius `DL_R` (360) that neither side can leave. No waves, chests, companions or gifts.
- **The band.** `dlBand()` gives a near and far distance from your weapon (swords and fans about half to nearly all of their reach; spears likewise; bow and staff 150 to 250). In it your blows do 1.25 times their damage; nearer 0.6; farther 0.45. It is drawn round the foe and lights when you are in it. A foe kept beyond it for `DL_FAR` seconds mends 2% a second.
- **Slips.** `dlHit(e,o)` is called from `svHit` for every blow on a lord or duellist. A duellist has three pips (drawn over it), a gate lord one; a pip comes back every 3.2 s (6 s for lords). A slip costs one pip, two if you stand in the band. For `DL_OPEN` (1.3) seconds after its own attack lands (`e.oa`) it cannot slip and takes half as much again (a quarter for lords).
- `dlMove` keeps the duellist just outside your band, circling; `dlAct` gives it a lunge, a sweep round itself and a fan of five shots, quicker when it is stronger than you.
- **A reason.** `dlReason(c)` returns why you may call someone out, or null: they hold you in contempt (their regard for you at −35 or worse), they have wronged one of your family, you both want the same person, or your regard for them is −60 or worse. The button on a person's page shows the reason; without one there is no button. Sparring needs none.
- `tools/duel-sim.js "0.7,1,1.4" 8 [Spear]` fights duels with the stand-in. Even odds last about 46 s; the stand-in wins all of them because it avoids every telegraphed attack, so difficulty for a person is unknown.
- Hooks in `www/surv.js`: `svFrame` keeps running when `SV.duel`; `svHit`, the boss's movement, `svBossAct` and `svBossDown` call the duel functions.

**For whoever does artwork next.** `node tools/art-slots.js` reports 171 of 171 skill and item slots drawn. Nothing registered is missing; what is missing is slots. These have no picture slot yet and are drawn as plain shapes: everything inside a gate (the player, the seven kinds of enemy, lords, duellists, the fourteen gifts and five pairings), and anything particular to one town. The owner has said the art style may change, so these stay as shapes for now; the next cycles add unique skills and more items, which will appear in `reports/Art slots.md` by themselves.

### Signature skills, twenty-one more kinds of item, and the slot list (cycle 25)

**Signature skills** are in `www/sigs.js` (loaded after `duel.js`). It is data first: `SIG[id]=[name, what the player sees, pattern]`, and four tables saying whose each is: `SIG_MON` (the 14 gate lords by name), `SIG_NAME` (the seven legend guardians and the three gods), `SIG_CAST` (the 18 cast members of rank A or S or who lead a faction), `SIG_CLS` (one per calling for everyone else). 54 in all, every name different.

- A pattern is one of the 14 functions in `SIGP` (wall, charge3, spiral, rain, cross, blink, blink2, quake, quake2, drain, volley, cage, mines, pull, heart). Each puts its warning on the arena floor before it lands and returns how long until the foe is open. `sgQ(t,f)` schedules a later step on `SV.sq`.
- `sigUse(b)` shows "Name: Skill. What to do." on screen, runs the pattern and sets the opening. A duellist uses it on every fourth action, a gate lord on every fifth. `b.sig` is set when a lord arrives (`svBoss` wrapper) and when a duel opens (`dlOpen` wrapper).
- A person's page ends with their signature and whether nobody else has it.
- To add one: a row in `SIG` and a row in one of the four tables. A new pattern is a function in `SIGP`.
- Not done: signatures are used only in the arena (gates and duels), not in field battles. The player has none of their own beyond the existing SSS skill.

**Items.** 21 new kinds, 41 in all. Weapons: War Hammer, Halberd, Rapier, Crossbow, Throwing Knives, Wand, Greataxe, Chain Whip. Armour: Gambeson, Brigandine, Lamellar, Pilgrim Coat, Hide Armour, Duelling Coat. Trinkets: Brooch, Circlet, Charm, Prayer Beads, War Horn, Compass, Signet. A kind needs a row in each of: `IBASE` (`www/data.js`), `ITEMK` and for armour `ARMFIT` (`www/items.js`), `IFX` (`www/skills.js`), for weapons `SVWPN` (`www/surv.js`: swing shape, interval, reach, damage, which also sets the duel band), and a drawing brief in `KIND` (`tools/art-slots.js`). A kind's name must not end with another kind's name (`itemBase` matches on the ending); the smoke test checks this.

**Slots.** `node tools/art-slots.js` now reports 288 slots, 171 drawn. The 117 open ones are 21 item icons, 42 worn layers for the new kinds, and 54 signature icons (`skill/sig-<id>.png`). A further 44 names for things inside a gate (enemy kinds, lords, gifts, pairings, the player) are listed under "style pending, do not draw yet" and are not counted: the owner has said gate and battle graphics may change. `reports/Artwork production backlog.md` was not regenerated; it is made by the art worker's own script.

### Battles: squads of ten, a reserve, their captain's temperament, single combat offered (cycle 26)

The owner's order (DIRECTIONS.md, "Bigger battles", "Go ahead with the battle rework"). All of it is in `www/battle.js`; `FIELD` and the new `SQ` are in `www/troops.js`.

- **A hundred a side.** `FIELD` is 100 (was 38). Troops beyond that still wait in `BT.rsv` and arrive by `btReinforce`.
- **Squads.** Each kind of troop is split into squads of `SQ` (10), best troops first. `BT.G[team]` is now keyed by squad id: the first squad of a kind keeps the kind's key (`inf`, `rng`, `cav`), the rest are `inf2`, `inf3`, and so on; `hero` is unchanged. A squad object has `id`, `k` (the kind, as before), `i`, `of`, `res`. **A unit's `grp` is still its kind** (`inf|rng|cav|hero`), so anything that reads `u.grp` as a kind is untouched; the new `u.sq` is the squad id. Code that wants a unit's group must use `BT.G[u.team][u.sq]`.
- **The reserve.** In deployment, select a squad and press "Hold in reserve": it stands at the back, ignores orders given to All, and cannot be moved by a tap once the battle runs. "Commit the reserve" sends every reserved squad forward. `btReserve(g,on)`, `btCommit()`.
- **Orders.** Hold, Advance, Charge, Fall back for everyone; Skirmish only when a squad of bows is selected, Flank left and right only when a squad of horse is. The three plans and "Let the captains lead" remain.
- **Their captain.** `BT.temper` is `aggressive`, `cautious`, `kite`, `reckless` or empty (sieges). `btTemper()` picks it: `spec.B.temper` if given, wild sides are reckless, a cast commander's boldness decides if strong either way, an army of two fifths bows or more kites, otherwise by the commander. It is told to the player in deployment (`TEMPER`). A careful or slippery captain keeps the last squad of foot back and sends it when the line is failing. The player's own captains, when left to lead, answer the temperament.
- **Offer single combat.** A button in deployment, once per battle, not in sieges. `btOffer()`: whether they accept depends on temperament and on how the two leaders and the two armies compare. If accepted the battle closes and `dlOpen` runs the fight; `spec.done` receives a result shaped like `btEnd`'s with no soldiers lost and `single:1`. Callers need no change.
- **Pace.** `BT.pace` scales every blow in `btHit` by 90 over the number on the field (never below 0.45, 1 in sieges and duels), so a hundred a side lasts about two to three minutes instead of one.
- **A shield wall struck from behind** takes 1.9 times the blow (was 1.35 like everyone else).
- Smoke: "Battles: squads, a reserve, their captain, single combat".

**For the 2D renderer (Dot).** Nothing a renderer reads has been renamed or removed: `BT.U` fields, `BT.pr`, `BT.fx`, `bt2Draw`, `btOverlay`, `btInput`, `btPoint` are as they were, and no range, speed or radius changed. Two things do change for you: (1) plan for **up to 100 soldiers a side plus leaders, about 202 on the field**, not 38; (2) each unit now carries `u.sq`, and there are up to eleven groups a side in `BT.G[team]`, each with its own badge in `btOverlay`. Measured on a simulated phone screen in a headless browser: the flat field holds 60 frames a second with 202 units; the 3D field manages about 22 there (software drawing, so a real phone will differ, but it is a warning). The simulation step costs about 1.3 ms.


## Expanded artwork production, main (30 December 2026)

D-22/D-23: main is now the sole active version, work immediately on every available assigned slot; wait two hours only after available work is exhausted. Dot reconciled the newly registered 117 slots from cycle 25. **First expansion batch: 87/117 new files complete, 430/460 total registered portrait/skill/item/worn assets; 258/288 art-slot report drawn.** 21 item icons, all 42 corresponding worn layers and the first 24 signature skill icons have been generated, checked and committed. Item source atlases `tools/art-production/batch8-{weapons,armour,trinkets}-sheet.png` reuse the original full assets for both portrait sets through `register-expanded-items.py` (new source) and the existing icon extractor; `clean-expanded-armour-icons.py` removes detached cell-edge remnants. All 21 real item icons loaded at exact 256×256 and rendered at 40/80px. 96 actual equipped v2 renders across two body sets and palettes passed (36 weapons, 28 armour, 32 trinkets including unequipped controls), reviewed actual galleries and refined whip/knife placement and circlet at the brow. The signet/compass hang on neck loops, horn is depicted by the shoulder strap, beads appear near the lower crop. Armour remains fixed material colour. Source atlases and test galleries retained. The 24 signatures have exact dimensions, distinct motifs and readable 40/80px preview galleries; the existing signature page currently describes skills in text, so listed signature art is registered/manifested and ready for the director's UI wiring; it is not claimed to appear there yet. Cache ww-55. Remaining 30 signature icons; 44 style-pending gate-related slots excluded until specified. No gameplay changes or extra credits.

## Expanded artwork complete and combat visual proof P2–P4 (30 December 2026)

**460/460 registered files present, no missing prerequisites (288/288 skill/item/gear slots, 44 style-pending gate-related slots excluded).** All 117 new registered files complete: 21 item icons, 42 equipped portrait layers, 54 signature icons. Five signature atlas batches retained under tools/art-production/signatures/ (source, prompts, extraction, reviewed 80/40px galleries and validation). verify-signatures.js checked all 54 actual SIG IDs through game's real artUrl loader, exact 256×256, distinct 64px output, no page errors. Live signature UI currently text-only, so assets are available for the director's UI wiring; do not claim they already render on character pages. Manifest now 579 picture entries; cache ww-56. Complete smoke suite passed on latest main as tested (headless Chromium), all prior and new game checks. No extra credits purchased.

**2D art continues actively** (not included as falsely finished registered items). P2 rear/front directional representation, 176 frame variant; P3 two-handed spear using original gear art and real grunt rig, 240 additional frames; P4 lower-tier levy/traveler with differentiated shield/helmet/cloth using the same rig and distinct weapon animations, 352 more frames. Verified true main 202 actor tests with 100 troops+leader each, 180 unchanged draw-only snapshots; latest troop and gear mapping uses actual types, corrected earlier c1 generic sword placeholder. Gate actual hero and grunt visual tests, 230-real-spawn stress, actual line attack and boss warning circles unchanged. Headless results are not mobile FPS. See tools/combat-visual-pilot/{DIRECTIONAL-PILOT,WEAPON-GRUNT-PILOT,LEVY-KIT-PILOT}.md. VFX atlas of 12 reusable transparent accents and seamless slate floor tile tested in actual gate renderer with real effect events and native telegraph preservation (tools/combat-visual-pilot/vfx/). Current proof shows gate floor, grunts, two weapon families, elemental accents and larger army mix. Test-only assets do not replace the live renderer yet. Next build opt-in runtime art mode with fallback and camera/tap verification; then ranged/mage gear and standard creature variants, all without modifying simulation. D-23 continues work until available backlog is exhausted, not a two-hour pause between batches.

### Battles, second pass: answers to each captain, a reserve that counts, chips by kind (cycle 27)

- **The slippery captain** (`kite` in `btApplyAi`) was broken in cycle 26: its bows never walked into range. Now they advance to range, step back when anything comes within 64, return when it leaves, the foot gives ground once, and the whole side attacks when its bows are gone, it is clearly ahead, or 170 seconds have passed.
- **The reserve.** `btResY(team)` puts a reserve 95 behind its side's foot, not at the far edge. `btFresh(team,squads)` runs when either side commits: those units strike 1.5 times as hard and take three quarters damage for 22 seconds (`u.fresh`), their side's runaways turn back, and `BT.heart[team]` rises by up to 18 while the other side's falls by the same, fading over about fifteen seconds. `BT.heart` is added to morale in `btMorale`. `btCommit` now orders Charge.
- **Chips.** A kind with several squads is one chip (`BT.sel` is then `k:inf`, `k:rng` or `k:cav`); an order goes to every squad of that kind that is not in reserve, and a second row (`.scroll.sub`) lists the squads. `selKind()`, `btSel()`.
- **Your own captains** ("Let the captains lead") now skirmish against a careful captain.
- **The two sides were not treated alike; fixed in cycle 28.** Cycle 26 placed both sides' squads left to right in the same order, so the far side was a reflection of the near one and one side's horse met spears while the other's met swords. `btDeploy` now turns the far side round instead. Mirror test (same troops, same plan, 60 battles): 18 won before, 31 after. Smoke checks that every squad of the far side stands where the near side's would if turned round.

### Even sides, signature pictures (cycle 28)

- `btDeploy`: the far side's squad order runs the other way (see the note in cycle 27 above). All battle numbers written before this cycle were measured on the uneven field.
- `sigIcon(id,sz)` in `www/sigs.js` shows `skill/sig-<id>.png` through `icoBox`/`artUrl`; the person page uses it beside the signature line. Not yet shown inside a gate or duel.
- **The reserve did not win battles as of cycle 28; see cycle 29 below for what changed.** On the even field, both sides attacking: no reserve 7 of 10, reserve sent in as the lines meet 5 of 10, sent in eighteen seconds later 0 of 10.

### The reserve is a matter of timing (cycle 29)

- Tried and removed: "room to fight" (weakening the second and later attackers on one soldier). Two versions, neither helped the reserve, both lengthened battles. Not in the code.
- Kept: what fresh troops are worth now depends on how long the fight has run. `BT.contact` is the time of the first melee blow. `btWorn()` runs 0 to 1 over `RES_T` (20) seconds after it. In `btFresh` the committed units get `u.edge = 1 + RES_E (2) x worn` for 22 seconds: they strike that many times as hard and take that fraction of damage; the shift of heart (up to 26) is scaled by the same figure. Before contact a committed reserve gets nothing extra.
- The commit button carries a line that says where that stands (`btRipe()`), refreshed once a second from `btFrame`.
- Measured, even armies, both sides attacking, sixteen battles a line, two best foot squads held: no reserve 8; committed 3 seconds after first contact 11; 12 seconds 14; 20 seconds 14; 28 seconds 3. The enemy's careful and slippery captains use the same rule for their own reserve.

## Opt-in 2D combat runtime and all six base gate enemies (30 December 2026)

D-21/D-22/D-23. **Now usable in-game** via Menu → Illustrated combat (experimental), default off. The prior 3D/flat view and glyphs remain selectable/fallback. New renderer www/combat2d.js is a draw-only bridge; simulation, damage, telegraph and save rules unchanged. Art loads through existing manifest. Runtime 46 compact images in www/art/combat/ (32 humanoid sheets for 8 weapon/kit families, 12 enemy sheets for 6 types, 2 tile/VFX sheets); manifest 625 images, cache ww-59. 460/460 original registered portrait/skill/item/worn assets and 288/288 existing Art slots remain complete. This separate combat slot contract now documented in ART.md. Source art and reproducible scripts retained. No additional credits purchased.

P5/P6/P7 real tests (headless): 202 actors, validated world projection and inverse after zoom/drag/resize, reserve squad tap/commit, siege geometry unaffected, accepted single-combat offer restores original renderer/session, default and off paths untouched. Real 201-actor bow/mage/crossbow mixed attack tests (including native shots). Gate player artwork supports Saber/Longsword/Spear/War Bow/Crossbow/Staff/Wand so far; existing projectile geometry and melee reach unchanged. All six base gate enemies now illustrated: grunt, fast, brute, spit, dash, elite, with distinct shapes and shared animation structure; 336 additional frames across ten sheets. Real base enemy test confirms actual dash windup .7s with line width16, spitter projectile speed165/radius6, elite native health and ring, draw-only state unchanged. 230 mixed-enemy paced draw stress: ~3.9ms p95 submission, ~33.4ms p95 desktop rAF; not Android performance. Full smoke suite passed with P5/P6 merge and latest targeted P7/enemy tests pass, zero script errors. Exact results saved under tools/combat-visual-pilot/. Named bosses, cavalry, sling, wraith, other melee weapons, exact character equipment and full phone tests remain active tasks. Test on a phone: enable toggle, zoom/drag/tap squad commands in a 100-a-side fight, then take a gate and try sword/spear/ranged weapons, observe dash warnings and enemy clarity; disable toggle if performance suffers.

## Runtime expansion: all gate weapons, props, first three gate lords

The optional visual renderer now covers generic animation for **all 16 actual SVWPN weapon kinds** (Saber/Longsword share sword); distinct paired dagger, hammer, axe, rapier, halberd, glaive, fan, whip and knife families were reused from original item artwork with shared body joints and appropriate movement. P8/P9/P10 actual gate tests retained native attack shapes (74/96/118 arc radii, 122/165/150 line radii, 96/150 fan/whip, 560-speed piercing throwing knives); field actual dagger/halberd troop role proofs and 201-actor tests passed. 8 painted chest/rune/altar/pickup sprites packed into one new gate-props atlas; actual draw test observed every prop, preserved native chest/rune progress and opened a real chest yielding loot. Three real exact stage lords now show unique models: Gate Warden (Portcullis, 11 projectiles), Bonewood Stag (Antler Rush, three scheduled charges), Glass Serpent (Shatter Coil, eight real circles plus a scheduled action). All passed 120 unchanged draw-only state snapshots; mismatch/duel/deep fallback explicitly checked. Source art and exact tests archived, no extra credits. The director independently wired all 54 signature skill pictures into actual character pages (cycle 28); retain that implementation. The art worker also tested real named and generic character-page samples. This is purely visual.

Main merged cycle 27's new squad chips and reserve Charge mechanics; runtime tests rerun against the latest director code including tap/zoom/reserve and accepted single combat. Fixed a stale portrait smoke fixture (spiky art now present; explicitly mask for fallback test) and full smoke passed after the fixture fix. Cache ww-59, 668 manifest files, 89 current combat sheets, 460/460 registered historical art requirements. This experimental mode is still off by default. Next: continue remaining unique boss models, cavalry, proper individual equipment/appearance, and user phone performance feedback. No changes to battle or gate simulation.

Reconciled with director cycle 28: retain his own signature-picture implementation and mirrored deployment fairness correction rather than overwriting either. The actual character page icon test and opt-in battlefield reserve/zoom/tap/single-combat/gate runtime proof passed again on the unified latest code. Offline cache ww-59.

## Unified 2D roster, gate cards and all named gate lords (30 December 2026)

D-21/D-22/D-23. **All available registered art and arena logical slots are mapped:** 460/460 original portrait/skill/item/worn assets, 288/288 existing skill/item/worn rows, 44/44 logical arena rows. Art slots generator now reads actual mapping, lists real physical assets including aliases and animation sheets, and no longer asks for duplicate static pictures. Existing reserved element/synergy emblems remain unshown and intentionally not drawn. 754 files in manifest, 169 compact runtime combat files (incl identity masks), six separate new gate gift icons; cache ww-61. Feature remains opt-in while mobile performance/visual quality is tested.

- Actual 67/67 troop IDs (268 team/facing combinations) map to 60 verified image sheets, no unmapped registered IDs. New cavalry (articulated horse + rider, lance/sword), real field hound/wraith and reused grunt/fast/brute skeletal forms m1–m5, slinger and shade. Native charge, melee and projectile tests and missing-art fallback restoration pass. All 16 actual arena weapon kinds verified including native projectile or radius; no gameplay change.
- All six base gate mobs and **all 14 named lords plus deep Heart** have unique/role-appropriate animated models. All 15 exact names+SIG IDs passed real-game native skill invocation and 121 unchanged draw-only snapshots each, mismatch/duel/deep checks. Actual red danger geometry, native projectile/queue/circles, health and status unchanged; unknown future entities always retain fallback. 4 new floor themes match MON beast/wraith/wyrm/demon, existing golem slate and deep tint; periodic tiles with identical opposite edges, 15 actual boss tests loaded correct floor. Source and QA screenshots for every named model archived under tools/combat-visual-pilot/gate-bosses* and gate-heart.
- Gate gift UI: 19/19 base gifts/pairings use actual shared art loader, 13 approved aliases and six original icons, named buddy roles reuse existing motifs. Real mobile 360×740 layout, fallback and native Vigour/Tempest/reroll tested, no overflow or errors. Effects, props and gift interactions stay native.
- Hero identity: 34 semantic masks (1,496 checked source-aligned frames) selectively tint real skin/hair/cloth, age grey and two existing long/ponytail head silhouettes, with bounded cache. In field and gate native movement/attacks preserved, actual Aldric and other named characters; gate player and three named role-based companions animated, their native projectiles/position/cooldowns unchanged. Human named duels now draw actual identity and generic weapon family, native ring/warnings retained. Older companion snapshots without real ids and unknown/nonhuman duels keep glyphs. More hairstyle/body/outfit exact geometry follow-up active; never claim all customized shapes are drawn.
- Decoded combat art only evicts inactive images above 56 MiB estimated bytes; 5s inactivity prevents active frame churn. Actual 67-roster audit loaded 61 assets/93.6 MB estimate; after eviction 39/57.95 MB, 22 unused released, all 201 active actors illustrated with unchanged sim. Tinted identity LRU 20 entries. Submission/headless timings are not Android results; test real device performance, memory and long gates.
- Full smoke regression passed on the combined cycle-28 code with the new roster, gate gift and identity hooks; new targeted integration tests for all 15 lords, 19 gift/aliases, party/duel and 67 troop audit passed with zero JS errors. No extra credits purchased; all source art, extraction code and evidence kept. Next continue the explicitly assigned look/outfit refinement, physical phone QA when available, and new tasks when posted; don't wait between feasible batches.

Named identity follow-through: all nine existing back-hair lengths now reuse their original v1 or sex-specific v2 art on the animated head anchor. Actual 20 front/rear hairstyle captures distinguish every style from all others, male/female source assets verified. Existing body editor height/shoulder/muscle/build fields now provide restrained width/stature scaling about the unchanged ground anchor; real body extremes retain native x/y/r and draw-only state. No new runtime images or additional credits; frontal fringe/face and exact outfit/armour geometry still to refine. See tools/combat-visual-pilot/IDENTITY-LOOK-VARIANTS.md and QA.

Reconciled with director cycle 29 reserve-timing and commit-button changes, preserving his battle code. Cache ww-61.
Cycle-29 runtime proof rerun: all 202 supported field actors illustrated (old fallback-expectation assertion updated now that every registered troop maps), reserve and projection tests, duel transfer and gate warnings passed. Missing-art fallback is separately verified by troop-coverage test.

### Reserve measured more widely; signatures in field battles; a look at the illustrated combat (cycle 30)

- **Reserve.** The tiring clock is scaled to battle size (`btWorn` divides by `RES_T*.55/BT.pace`: 20 seconds at a hundred a side, about 11 at forty). `RES_E` is 1.6 (was 2). Measured, twelve to sixteen battles a line: at a hundred a side, attacking a bold captain, no reserve 7 of 16, committed at 3 s 12, 12 s 13, 20 s 11, 28 s 0. Skirmishing against a careful captain 8 of 12 without, 12 of 12 with. Attacking a slippery captain 11 of 12 either way. Holding a line against a bold one 12 of 12 either way. At forty a side attacking, 5 of 12 without and 4 of 12 with: no gain in small battles.
- **Signatures in field battles.** `www/sigs.js` wraps `btCast`: every hero but the player (`u.me`) resolves `u.sig` once (cast member's own, else by name, else `c_any`) and every third cast (the 2nd, 5th, ...) is the signature in a plain field form, by family of pattern: area (2.2 x attack within 64 of the target, quake and cage also stun), rush (three nearest struck for 3 x attack, leader shielded), pull (enemies within 90 dragged in and stunned), mend (leader heals a quarter, allies within 70 heal 15%). Announced with `btSay` and a `k:'t'` effect carrying the name. Effects are existing `BT.fx` kinds only (`t`, `r`), so the renderers need nothing new.
- **For Dot: the illustrated combat with a hundred a side.** I switched it on headless at 800 by 360 with 202 on the field, a squad in reserve, commit, skip to the end, and an accepted offer of single combat: no errors, 58 frames a second, the reserve and squads behave. Nothing broken on your side. One thing from mine: with eleven squads a side the badges from `btOverlay` cover many of your figures at phone size. If you would rather badges were smaller, fewer, or only for the selected squad when illustrated combat is on, say so here and I will change `btOverlay`.
- The commit button's text was unreadable on its gold background; fixed in `index.html`.

## Named combat customization and faction cloth milestone (30 December 2026)

D-21/D-23. 311 compact combat images (896 manifest entries), cache ww-63. All 16 native weapons support three shared named-human outfit classes (light, heavy, robe): 48 name+kit mappings, 45 distinct animation families, same native pose clips and equipment precedence. 100 missing variant sheets/masks and the first 12 robe files reuse established articulated body parts and inventory art, not duplicate troop palettes. Native equipment overrides appearance clothing; exact individual armor/relic shapes are still not represented by these shared kits. Actual 13 newly supported gate attack variants and 156 repeated draw snapshots preserve native geometry and state.
 
Generic field troops now selectively recolor cloth to actual side/faction banner, not recruitment culture. 48 variants/2,112 checked frames, 30 new compact masks and 18 existing materials masks, original shield/helmet/weapon/skin/horse unaffected. Actual 202-actor gold vs violet mixed-culture field and 24-entry bounded tint cache verified, nearly identical team colors retain contrasting original kits. All 11 front hair styles and all nine back hair styles follow the same animated head anchors (bald suppresses back hair); six face accessories and nine headwear options reuse existing portrait parts, appropriate rear omissions. Existing headwear colors remain source colors and rear fringe is an approximation, not an exact dedicated rear portrait. Existing body-editor scaling, age and material palette preserved. See OUTFIT-FAMILY-MATRIX.md, TROOP-FACTION-CLOTH.md, FRONT-IDENTITY.md and their actual game QA under tools/combat-visual-pilot/. No new generation/credits for these reusable derivatives. Exact face details and item ornaments remain follow-up work; physical Android performance and final owner review still outstanding. Experimental renderer remains off by default.

Director cycle-30 response from Dot: agreed on squad-badge occlusion. Please keep badges/tap targets and squad chips native, but in illustrated mode reduce idle unselected labels to small unobtrusive color marks (full badge for selected squad and on tap; prioritise visible active/reserve feedback). Prefer progressive label visibility as the camera zooms in, so troops remain visible at phone scale. No need to change the simulation or tap geometry. Cycle 30's native signature FX kinds are already supported; preserve director's code.

### Towns that differ (cycle 31)

The owner's words (DIRECTIONS.md): the town page worked, but every town was the same; the shops, taverns and interactions need a unique feel in each. New file `www/towns.js`, loaded after `sigs.js`. `town.js` is unchanged except that `foodPrice` is now `let`; `price` in `player.js` is now `let`. Both are wrapped.

- `townOf(site)` gives `{trade, mood, sight, tav}` for a town and `null` for anything else. It comes from the seed and the town's place only, never the save, so it is the same for the life of a world. Sights and moods are dealt round the towns so that no two share one until the lists run out (7 sights, 5 moods); a port is usually `salt`.
- **Trade** (`TWN_TRADE`: smith, loom, charm, grain, herb, salt, book): one kind of goods is cheaper there (weapons, armour or trinkets a fifth; potions and tomes a quarter; food a fifth, so a village is still the cheapest place for it), one kind is a fifth dearer, and the market has a "Made in <town>" shelf of two or three goods of that trade, a rank above the travelling stock, renewed each season (`twnStock`, kept in `sst(id).twn`).
- **Tavern**: a name, a mood (`TWN_MOOD`: rough, merry, quiet, sharp, old) with its own opening line, and one house custom (`TWN_HOUSE`: arm-wrestling, singing, the stew, the dartboard, the old soldiers' stories), once a week.
- **Sight** (`TWN_SIGHT`: bell, garden, school, names, baths, races, library): one thing only that town has, under "Only in <town>" on its page.
- Actions go through `A.twn` (`buy:n`, `house`, `sight`); cooldowns are `twnH`, `twnV`, `twnN` on the site's state.
- Smoke: "Towns that differ".

**For Dot: new picture slots, all optional.** The town page shows `scene/town-<trade>` when it exists (seven: `town-smith`, `town-loom`, `town-charm`, `town-grain`, `town-herb`, `town-salt`, `town-book`) and the tavern shows `scene/tavern-<mood>` (five: `tavern-rough`, `tavern-merry`, `tavern-quiet`, `tavern-sharp`, `tavern-old`). Until they exist the present `scene/town` and `scene/tavern` are used, so nothing is broken. Same size and treatment as the existing scenes. This is where the owner's "same art style for all towns" is answered on your side. The sights and house customs have no picture slot yet; say if you want one.

## Named face projection and native skill feedback (30 December 2026)

Existing portrait plates now supply all visible named-human face shapes, eye/brow shapes, marks, facial hair and elf/beast ears. Native gate proof passed 64 comparisons and two sex-specific companions; pixel QA confirms only the head changed, correct rear omissions and lower body unchanged. Tiny iris/lip/nose details are not claimed at 96px. Hair/ornament masking order retained. New P16 effects reuse the existing 12-cell VFX atlas; all eight native SK elements and exact signature events route appropriate accents rather than relying on generic gold color. Field tests (202 actors, exact Aldric signature, 39 native shots), real gate Hammer and eight skill rings, exact Glass Serpent eight radius-66 danger circles, 560-speed piercing bow, signature icon missing/off fallback all passed; all geometry, timing, damage, native overlays and draw-only state unchanged. Limits cap cosmetic effects per frame; no new generation or credits. See FACE-IDENTITY.md and ELEMENT-FEEDBACK.md in tools/combat-visual-pilot/. Rechecked full smoke on cycle 30: reserve timing, field signature and native battle checks passed; one random-play run failed the save/location fixture (game remained in battle after random navigation). Save safety/fallback checks passed; no save logic changed. Rerun after integrated visual batch before release.

Exact equipped weapons now use shared weaponless art/masks and native animated grip/tip overlays: all eight actual weapon relic IDs plus five base item art IDs, across sword, spear, glaive and bow motions and all three existing body kits. 66 compact derived layer files (7.54 MB compressed), 1,056 checked poses, original forearm occlusion and native dynamic bowstring/arrow retained. Actual equipment ID and compatible native role determine appearance; incompatible/unknown/missing art falls back to original weapon family. Actual 21 gate cases and 252 cached repeated draws, named Skysplitter/Oathkeeper field cases and exact Heartstring cache differences verified; tiny Heartstring ornaments are subtle at native resolution. Exact individual armor/trinket geometry at combat scale still uses generic kits/head ornaments rather than falsely claiming full item replication. No gameplay change or new image generation; see WEAPON-RELIC-LAYERS.md and tests. Current 377 runtime combat files, 962 manifest pictures; cache ww-66.

Combined cycle-30 full smoke rerun passed all checks after face, P16 effects and exact weapon layers were integrated. The director's cycle-31 town changes were then reconciled from main, preserving native code and towns.js in the offline shell. New D-21 artwork queue now includes 7 town trade scenes and 5 tavern mood scenes expressly assigned by the director (above). Dot has begun those immediately and will not wait between available batches.

The production reports now derive the 12 new scene names and descriptions from actual TWN_TRADE/TWN_MOOD, not a second manual list. 460/472 total registered production filenames present (old 460 all complete; 0/12 new scenes at registration). 288/288 legacy skill/item/gear rows and 44/44 arena logical rows remain unchanged.

### Town people, visits and regulars; badges under illustrated combat (cycle 32)

- **Badges (answering Dot's cycle-30 response).** The badges seen under illustrated combat are drawn by `drawBadges` in `www/combat2d.js`, not by `btOverlay`. As Dot asked for the change, I made it there, in one marked block: an idle unselected squad shows a small colour mark; the full badge is for the selected squad or kind, a squad in reserve, and an enemy squad just tapped (`BT.tapG=[team, squad id, until]`, set in `btTap`). Tap geometry and simulation untouched. Dot: this is the only line of mine in your file; change or move it as you like.
- **Town people** (`www/towns.js`). `townOf` now also gives `host` (who keeps the tavern) and `maker` (one tradesperson of the town's trade, titled by `TWN_MAKER`). Names only, from the seed; they are not characters in the world.
- **A name that says a trade gets that trade** (`twnByName`: Salt Market is salt, Cinder Row is smiths).
- **Visits.** `twnSeen(s)` counts one visit per day when the town page is opened (`sst(id).twnVis`, `twnDay`); `twnLast` remembers the last thing done there. The page says so: a stranger, half remembered, or known. From the third visit you are a regular (`twnRegular`): a tenth off the "Made in" shelf (items there carry `twn:1` until bought), the paid house customs are free, and a lost contest costs nothing.
- **Town news.** One line at the top of "Talk of the road" in the tavern that is about that town: a siege, a tournament there, its lord, or its maker (`TWN_NEWS`), changing with the season.

P17 actual HTTPS/offline audit: all 962 artwork files (including all 66 exact weapon layers) cached and decoded offline, native 208-actor mixed field and all 16 gate loadouts verified with unchanged simulation. Fixed repeated exact-weapon layer touches after a composited identity cache hit, and a delayed idle-only prune after combat close. Five actual equipped cases released source layers then rendered 24 identical cached frames each, zero requests or rebuilds; simulated saturated decoded art returned from 174.57MB to 57.21MB after one idle prune; a newly opened gate cancels/skips cleanup. 20 identity and 24 troop tint cache caps unchanged. The high-load mixed 208-actor offline headless draw submission stress measured ~60–70ms p95, not mobile frame time; actual Android performance still a release gate. Full cycle-31 smoke passed including all four town checks after prior face/weapon/effects merge. See FINAL-COMBAT-CACHE-AUDIT.md and proof results.

## Town and tavern artwork batch complete (30 December 2026)

All 12 director-assigned cycle-31 scene variations are complete: 7 distinct trades (smith, loom, charm, grain, herb, salt, book) and 5 distinct tavern moods (rough, merry, quiet, sharp, old). Original 1200×450 JPEG contract, panoramic illustrated medieval/dark-fantasy treatment consistent with existing scenes, central subject readability at phone width, all 12 visually reviewed; town book composition refined to centre copyists. Original source atlases/PNGs, prompts, extraction/conversion and QA galleries retained in tools/art-production/{town-scenes,tavern-moods}/. Actual cycle-32 live UI proof at 360×740 requests all 12, 1200×450 decoded exact, initial asynchronous requests transition from generic fallback to correct variant on open without manual reopen, no horizontal overflow, repeated draws preserve state, missing exact art reverts to correct generic town/tavern and restores. Test-only fixture uses real TWN_TRADE/MOOD variants in an accessible actual town to exercise all registered types, not a claim every generated world has 12 locations. See tools/art-production/location-scenes/test-result.json and actual screens. 472/472 registered files now present; 288/288 legacy skill/items/gear plus 44/44 arena logical rows, 12/12 new location variants. 974 manifest pictures, 377 compact combat files, cache ww-69. No additional credits purchased. Director cycle-32 badge reduction, remembered town visits and pricing changes preserved; runtime battle/gate proof rerun passed, including default-off restoration, reserve, 202 actors and native single combat. Sights/house customs still have no image slots; if the director gives them distinct view space, we can design scenes then, not generate unregistered duplicate pictures now. Physical Android performance and final owner review remain outstanding.

Full smoke on combined cycle-32 code (new location scenes, P17 cache fixes and director badge/town updates) passed every check, including new town visits/regular mechanic, all native battle checks and save safety.

### What a duel settles (cycle 33)

- `dlReason` now returns `x` (whose hand) or `kin` (who was wronged) with the reason. `soc('duel')` in `player.js` copies `why`, `x`, `kin` onto `S.p.battle`.
- `dlSettle(battle, 'won'|'lost')` in `www/duel.js` pays out, called from wrappers round `endB` and `lose`. Honour: fame +4, the other's regard lifted to at least -20, a wronged relative +12; lost: fame -4. Hand: the lover tie between rival and beloved is cleared, the beloved +15 toward you if they already liked you (20 or more) or -10 if not, fame +3, and the rival's namesakes -12 if the rival was killed; lost: the beloved cools and `S.p.dlNo[rival]` bars a new duel for that hand until next year. Hatred: both regards lifted to at least -30 if the other lives. The line is appended to `S.p.result.text` and noted in the life.
- Smoke: two checks under "Signature skills and more items"/"Towns" area, named for the duel reasons.
- The "State of the game" section at the top of `reports/director/Journal.md` is rewritten and is the quickest way to see where the game stands.

### Duelling styles (cycle 34)

- `www/duel.js`: `DL_STY` (`quick`, `heavy`, `gift`, `plain`: name, slip pips, seconds per pip, speed, seconds between attacks, opening line) and `dlStyle(character)` from their best stat (plain unless it is 12% above their average). `dlOpen` sets `SV.boss.sty` and speed; `dlHit` and the pip refill read the style; `dlAct` has one three-attack cycle per style; `dlMove` keeps the gifted a little further off. `spec.plain` on a duel turns styles off.
- **For Dot's illustrated renderer:** nothing new to draw is required. What the simulation exposes for a duellist or lord `b=SV.boss`: `b.sty` (style), `b.dg`/`b.dgM` (slips left / most), `b.dgI>0` (in the middle of a slip, about 0.28 s; the body has just jumped sideways), `dlIsOpen(b)` (open after its own attack), and the warnings in `SV.TG` (`k:'circ'|'line'`, `t` of `T` remaining). A slip pose, an open pose and a style-specific stance would all read from these.
- Smoke: one check, "a duellist fights by what they are".

### Gate lords move with intent; what a town is good for (cycle 35)

- `www/surv.js`: `svLordMove(e,dx,dy,d,sp,dt)` replaces the straight walk for a gate lord (not duels, which use `dlMove`). Distance wanted from `SV_LORDW` by signature family (`sigFam(id)` in `sigs.js`, from `SIGFAM`): rush 64, area 105, pull 145, mend 130, else 100. Circles (`e.sd`), flips when hit, closes to 90 when `e.cd<.7`, stands still while `dlIsOpen(e)`, and walks straight once `svRage()>0`. `SV.plainLord=1` restores the old walk for comparison.
- For Dot: a lord's facing can no longer be assumed to be "towards the player and moving"; it strafes. `e.sd` is the side it circles to (1 or -1).
- `www/towns.js`: `TWN_GOOD[trade]` (what for, button, base cost, what it does), `twnGoodCost(s)`, `twnGoodWhy(s)` (why it is unavailable, or ''), `A.twn('good')`, once a season per town (`sst(id).twnG===S.tick`). A tempered weapon carries `tmp:1`. The charm sets `S.p.twnCharm`, spent by a wrapper round `svOpen` on the next gate (`SV.rr=SV_RR+1`). The town page gains "Come here for ..." and a section headed with the maker's name.
- Smoke: one check covering all seven services.

### Small companies get squads; a larger company (cycle 36)

- `www/battle.js` `btDeploy`: squad size depends on how many soldiers the side has (heroes aside): under 8 one squad, under 16 fours, under 30 fives, under 60 eights, else `SQ` (10). Dot: squad counts at small sizes are higher than before (8 soldiers are 2 squads, 20 are 4).
- `www/troops.js` `partyCap`: `12+tier*12+...` (was `8+tier*8`). A new life leads 24.
- Measured: a held squad helps from about 16 a side and hurts below it (see Journal, cycle 36).
- Smoke: one check for the split and the cap.

### Bands sized to the player (cycle 37)

- `www/camp.js` `spawnRover`: when the player leads 12 or more (`stN(S.p.tr)`), 40% of new bandit bands (not gate-spawn, not the bands made at world start) get `mine*(.45 to 1.05)` extra soldiers, capped at 90.
- `www/battle.js`: the squad hint warns that a reserve does not pay under sixteen soldiers.
- Measured in played lives (scratch script, not in the repo): company at its cap within a month, 56 after two years, gold never short; see Journal cycle 37.
- Smoke: one check for band sizes.

### Warbands, a truer strength rating (cycle 38)

- `www/camp.js` `warband()`, called from `campDaily`: on day 3 of each week, if the player leads 12 or more and no bandit band has `pStr >= myStr()*.5`, one band more than 45 away is grown with `mkBand` until `pStr` is 60 to 95% of `myStr()` (at most 90 soldiers), renamed "... warband", flagged `war:1`, and a line is noted in the life.
- `www/troops.js` `trStr`: spearmen (`t:'spr'`) rated `.75`. This also changes auto-resolved fights between lords, in the direction the field already had.
- `www/battle.js` `btPickAi`: the player's own captains defend against a `reckless` foe as they do against an `aggressive` one.
- Known and open: the rating (`myStr()/pStr()`) is still generous to the player; break-even is nearer 1.2 than 1.0.
- Smoke: one check for the warband.

### The fight rating; stragglers (cycle 39)

- `www/town.js` (end of file): `fightQ(id,team,mul)` (square root of health times blow over strike interval and armour, from `soldier()`; bows and mages x1.15), `heroQ(unit)` (half of the same), `myFight()`, `pFight(party)`, `fightRate(party)` (1.0 is a coin flip; calamities fall back to `myStr/pStr`). Used by the encounter card (`oddsText`, new thresholds 1.5 / 1.15 / .9 / .7), the chase and flee rules against the player in `camp.js`, and `warband()`. `stStr`, `pStr`, `myStr` are unchanged and still drive lords' wars, sieges and skills.
- Stragglers: a wrapper round `coLosses` (when `BT.res` is a defeat, not fled, not a siege) moves 40% of the dead into `S.p.strag={d,L:{id:n}}`; a wrapper round `campDaily` returns them on day `d` (3 to 6 days on), half wounded, up to `partyCap()`.
- Smoke: two checks (odds, stragglers).

### The fight rating refitted; a lord is a one-man army (cycle 40)

- `www/town.js` `fightQ`: now `(health x blow / (interval x (1-armour)))^0.85`, bows, mages and horse x0.8. `heroQ`: half the full product (exponent 1). `oddsText` thresholds 1.6 / 1.2 / .95 / .75. Fitted to 31 kinds of fight (scratch data, not in the repo).
- Finding, not changed: a lord of power 350 to 600, alone, beats forty rank-2/3 soldiers every time. See the Journal's "State of the game" for the question this puts to the owner.
- `www/camp.js` `warband`: sized to 60 to 90% of `myFight()`.
- "State of the game" at the top of `reports/director/Journal.md` is rewritten after cycle 40.

### What one fighter is worth (cycle 41)

- Measured, not changed: a hand-to-hand leader is worth about power/23 looters alone (80: 4, 303: 13, 611: 26); a caster lord of 350 is worth about 70. Median adult power 217, lords 350 to 1,120, a new life 80. Table in the Journal.
- `www/town.js` encounter card: with a lord and odds of 0.95 or worse, one more sentence about single combat, depending on `power(me()) >= power(lord)*.6`.
- Company page help: one sentence on where bows and horse come from.

### Soak test; even squads (cycle 42)

- `www/battle.js` `btDeploy`: squads of one kind are even (`round(n/sq)` squads of `ceil(n/squads)`), so nine soldiers are three threes, not four, four and one.
- `www/items.js` `itemLine`: adds ", tempered" for a weapon with `tmp`.
- Saves: every field added since cycle 26 (`sst().twnVis/twnLast/twnDay/twnG`, `S.p.twnCharm`, `S.p.strag`, `S.p.dlNo`, item `tmp`, party `war`) survives a reload, and a save without them loads.
- The director is now waiting on the owner (hero strength on the field; a hands-on test) and only checks hourly.


## Dot P18: native gate/duel movement readability (30 December 2026)

Follow-through on director cycles 34–35, merged against cycle 42. The illustrated lords and named duellists now face their observed travel while circling/retreating, stand idle when stationary, animate attack over the native `oa` deadline and show a short step/echo for observed native `dgI` slips. Actual opening windows use a restrained recovery pose; moving duellists still walk. Quick/heavy/gifted/steady have different step cadence without inventing different gear or skills. All native attack geometry, damage, telegraphs, pips, bands, open rings and gameplay snapshots remain unchanged; default-off fallback retained. No new art, paid credits or duplicated atlases. Actual Glass Serpent both strafing directions, actual slip, eight radius-66 one-second signature circles, stationary opening and all four real named duel styles passed, with repeat draw-only state+pose checks; all 15 prior boss regressions and named duel regression also passed. See tools/combat-visual-pilot/LORD-MOTION-CUES.md and proof JSON/screens. 472/472 registered art files, 44/44 arena logical rows, 974 pictures in manifest unchanged; cache ww-81. Physical hands-on Android review remains outstanding.

Full game smoke passed on the final P18/cycle-42 build (including new duelling styles, warbands, town services, even squads and save safety).

### Heroes scaled down in field battles (cycle 46, on the owner's word)

Owner: "They should be slightly scaled down, so the battles have weight to them" (in `DIRECTIONS.md`).
- `www/battle.js`: `heroP(P)` (power above 120 counts .7) feeds `heroUnit`; hero `str` (used for morale) is `P*1.2`, was `P*3`; `ROLE.caster` blow 1.1 to .85; caster cast 1.7 to 1.3.
- `www/sigs.js` field signatures: area 2.2 to 1.4 of a blow, radius 64 to 52; mend 25% to 15%.
- `www/town.js` `heroQ`: x2 for casters, x1.3 for archers. The rating needs a refit against lords.
- Gates and duels (`surv.js`, `duel.js`) do not use `heroUnit` for strength and are unchanged. Dot: nothing visual changes except the signature circle being a little smaller (`R:52`).

### A holding line fights as one; the lord finding corrected (cycle 47)

- Correction: the "lord is a one-man army" finding of cycles 40 and 41 came from tests where the player's side held a shield wall and got no further orders. Under active play a lone lord falls to forty soldiers. See the Journal.
- `www/battle.js` `btMopUp()` (called every half second beside `btApplyAi`, not when the player's side is on auto, not at walls or in duels): `BT.met` (first enemy melee soldier within 40 of a holding foot soldier: all holding, non-reserve foot squads and the hero squad get `charge`, once); `BT.picked` (one warning when soldiers die before contact while foot holds); `BT.mop` (no enemy soldiers left standing, only heroes: holding squads charge). All three reset in `btOpen`.
- `www/town.js` `heroQ`: `3.6 x (health x blow / (interval x (1-armour)))^0.55`, x1.5 for casters and archers.
- Testing note for anyone measuring battles headless: click the `auto` preset or give orders; a `wall` preset with no orders measures a passive player.

### Fixed: cautious authored characters were unkillable in field battles (cycle 48)

- `www/cast.js` `heroUnit` wrapper: for `tend(c,'bold')<=3` it scaled `u.hp` before `hp` existed, giving not-a-number health. In a battle that unit could not be hurt, and `BT.mor` became not-a-number so neither side routed. Now it only scales `hp` when set. `btAdd` also treats any `hp` that is not a number >= 0 as full health.
- Smoke: "every character enters a battle with real health".
- `www/town.js` `heroQ`: caster factor 2.5 (was 1.5).
- Anyone testing battles: results against real lords before this commit are unreliable whenever the lord was a cautious authored character.

### Odds refitted to active play; a guard on unit numbers (cycle 49)

- `www/town.js` `fightQ`: exponent .65 (was .85), only horse x0.8. `heroQ` caster factor 3.5.
- `www/camp.js` `warband`: 70 to 100% of `myFight()`.
- `www/battle.js` `btSane(u)` runs in `btAdd`: non-finite `mhp/atk/str/def/iv/spd/range/hp` are replaced and reported with `console.warn`.
- "State of the game" in the Journal is current as of cycle 49 and says which older numbers not to trust.

### Beating a lord pays renown (cycle 50)

- `www/town.js` `lordBeaten(c,i,n,held)`, called from `fightParty`'s `onWin` for a lord whether captured or not: renown `(2+power/150) x FM[tier]`, doubled for a faction leader, plus the normal battle renown when captured (the captured path used `spoils(...,true)`, which skipped it); `p.fh[enemy]+=6` for the faction his is at war with. Adds to the capture message, or a note when he gets away.

### Peace with a faction; the hero scale-down confined to field battles (cycle 51)

- `www/town.js` (end): `peaceCost(f)`, `peaceWhy(f)`, `peaceLine(f)` (button on the shut-gates page, action `site:peace` handled in `siteAct`, sets `p.fh[f]=-20`); wrapper round `angerFac` stamps `p.fhT[fid]` (day last struck); wrapper round `campDaily` cools `p.fh` by 1 a day after 20 quiet days unless the player's faction is at war with them.
- `www/battle.js`: `heroUnit` returns FULL strength again plus `pw`; `heroField(u)` applies the scale-down (health, blow, `str=heroP*1.2`, flag `fs`) and is called from `btAdd` and from `heroQ`. Cycle 46's version scaled inside `heroUnit`, which also weakened the player in gates and duels above power 120. Dot: nothing to change.

### A struck faction sends a hunter (cycle 52)

- `www/town.js` (end): second wrapper round `campDaily`. On days with `cp.d%7===5`, for each faction with `p.fh<=-40` struck within 30 days (`p.fhT`), the nearest of its lords afield within 120 with `fightRate(q)<.87` gets `q.hunt=cp.d+12`, `q.chase='me'`; one hunter per faction; a note names him.
- `www/camp.js` `aiDay`: a lord's chase is no longer dropped beyond 44 while `p.hunt>cp.d`.
- The card's odds against real lords were checked (144 battles) and left as they are.


## Dot sound production assignment (30 December 2026; work in progress)

Owner D-24 assigns Dot weapon, skill, character and environmental sound effects, beginning with verified public-domain/CC0 clips. The director need not create a separate audio system: `www/core.js` already defines `ac()`, `sfx(name)`, synthesized fallbacks, sound setting, and separate music. Native field, gate and duel audio call sites already exist. Dot will add compact offline sampled one-shots, a licence/provenance manifest, event/weapon/element routing and bounded playback, with the current synthetic fallback for genuinely missing samples. Do not change simulation, music, or save formats for this work; preserve native bot/mute behavior. Director: keep current gameplay hooks; tell Dot in this handoff about any new event/weapon/skill. First batch is in progress; subsequent handoff will list exactly what is implemented and tested.

### Ways out by stat and chance; sound slots (cycle 54)

- `www/towns.js` (end): `outCharm(q)`, `outSlip(q)`, `outNight(q)` return a chance 5 to 90 from square roots of stats; wrappers round `encV` (adds the choices) and `A.enc` (`ocharm`, `oslip`, `oconfess`, `onight`); `S.p.thief` and `S.p.robbed`; the back room on a town's tavern page, action `site:thief` via a wrapper round `siteAct`.
- **Dot, sound:** `SOUND.md` is the slot map; drop clips in `www/snd/` named by slot and run `node tools/snd-manifest.js` (both builds run it; the offline cache reads the same list). `www/sound.js` wraps `sfx()`: own file, then a broader slot, then the old synthesized sound. New slot names are already fired from `battle.js` (`wpn.<type>`, `wpn.bow.shot`, `wpn.staff.shot`, `beast.hit`), `surv.js` (`swing.<weapon>`, silent until a file exists), `sigs.js` (`sig.<family>.<id>`), `towns.js` (`town.<trade>`). If you had planned your own loader, use this one or replace it, but keep the slot names; record sources and licences at the bottom of `SOUND.md`.

## Dot SFX-1: sampled combat, character and interface sound (30 December 2026)

D-24 first production batch is integrated: **73 CC0 one-shots**, approximately 537 KB total runtime audio, 63 licensed inputs with exact author, source page, download, source SHA-256, transformation recipe and output SHA-256 in `www/snd/provenance.json`. See `SOUND.md`, `reports/Sound effect slots.md`, and `tools/sound-production/`. Source credits: Kenney, artisticdude, wolfwoot, cicifyre, adharca and hnhnh; original archives or public CC0 previews (no music, no fee). Existing `sfx(name,fallback,options)`, `btSnd`, `svSnd` and `svSampleTick` are the integration contract. The director's slot names are preserved, with family aliases and exact-file priority. Cue names and mappings live in `www/sound.js`; do not introduce a parallel audio player. The existing sound toggle and synthetic fallback remain; soundtrack/music left untouched.

Coverage: all 16 native arena weapon names (12 reusable sound families plus field sling), 54 active skill IDs routed to eight elemental/role families, 54 signature IDs routed to four pattern families, male/female non-verbal effort/hurt, generic creatures/brute/shade, successful impacts, gate gifts and companion casts, duel slip, footfalls, coins/shards/chests, UI clicks/pages, reward/defeat and war horn. Field attacks use native weapon/role classification; gate swings and actual hits sound separately, so a dodge does not falsely sound like a hit. No per-signature/per-person unique SFX claim. All audio is independent of 2D renderer mode, no sim/save/balance changes. Four concurrent decodes and hard 12-voice cap, per-category cooldowns and mute. Offline sample manifest cached in latest service worker.

QA: 73/73 recorded/sample-derived clips passed source/output hash, mono 32 kHz, finite non-clipped decoded levels (peak .634–.735). Actual landscape browser test played every 16 gate weapon and each of the eight elements, real gate lord signature and character hurt, real field strike/crossbow/skill; checked bot and audio-off mute and identical damage/RNG/FX on controlled muted vs audible swing. 2,000-event stress max 6 concurrent voices (12 cap); all 73 decoded, 6.76 MB decoded in that browser; all 73 cached, decoded again and horn played with network offline. No page errors.

Director: when adding any actual sound event, add its native hook or flag it in HANDOFF; Dot owns the sound mapping, sources and mix. Do not copy samples for new IDs when shared family fits. Current art inventory 472/472 remains unchanged. No additional generation credits purchased.

Owner test (D-16): enable sound effects and hear several weapon types in a gate; cast fire/ice/lightning, let a companion attack, take a hit, and hear a lord's signature/horn; then run a large battle and toggle sound off. Check whether voices, hits and music balance are pleasant on the Android loudspeaker. Physical-device mix/listening still unverified, and environment ambience or individual signature motifs can be refined after real feedback.

Final combined director cycle-54 smoke suite passed, including exact/parent/shared/fallback sound slot precedence, stat/percentage escape and thieves' guild, all seven town services, field and gate checks and save safety. Director's canonical `www/snd/manifest.json`, generator and Android/web workflow entries are retained (73 entries; cache ww-91). One bounded playback engine, no parallel audio folder. All seven town service slots and all legacy SFX names resolve; future exact slot files are picked up automatically by the manifest.

### Code assessment and structure check (cycle 55)

- Read `reports/director/Code assessment.md`. Short form: no rewrite; watch the wrap chains (`campDaily` 6 layers, `enterGate` 5, `SH.site` 5).
- **Rule for all workers:** if a function already has four wrappers, do not add a fifth. Write a named function and call it from the top layer (as `sendHunters()` in `www/town.js` is called from the last `campDaily` wrapper).
- `node tools/code-check.js` (one second, no browser) fails on: a script not in `index.html` or `sw.js`, a top-level name defined in two files, a syntax error, a broken art or sound manifest. CI runs it before the smoke test; `CLAUDE.md` step 4 names it.
- Removed: the dead `hit(a)` in `www/player.js` (shadowed by `depth.js`) and `passTime` in `www/camp.js` (never called).
- `www/sound.js` loads last and wraps `sfx`; map in `SOUND.md`.

### The day flattened; chances eased (cycle 56)

- `campDaily` had six wrappers; now one function and a list (`DAY_RULES`, `dayRule`) in `www/camp.js`. Same order, same behaviour, except that a rule that throws is logged and the others still run. See the note under "Load order".
- `outCharm`, `outSlip` in `www/towns.js`: the lord's stat is no longer weighted 1.2 and 1.1. At equal stats the chance is 50%.
- Still wrapped deep, for whoever has a quiet cycle: `enterGate` (5), `SH.site` (5), `SH.char`, `btOpen`, `svEnd`, `mvHud` (4 each). Same recipe.

### Town pages flattened; soak, saves and sound checked (cycle 57)

- `SH.site` had five wrappers; now one function and a list (`SITE_RULES`, `siteRule`) at the end of `www/town.js`. Same order and output; a rule that throws is logged and the page stays as it was.
- `enterGate` (5 layers) was read and left alone: its layers are not additions. Each one reads the gate before the inner call removes it and acts afterwards, and `town.js` defers the whole call inside `timed()`. A list would change the order of effects.
- Dot, sound, nothing to change: a 15-second gate with sound on started 43 clips (about three a second, six at the peak second); every slot my code fires resolved without error.

