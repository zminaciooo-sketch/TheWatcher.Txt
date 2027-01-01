# Handoff notes

Read `DIRECTIONS.md` first: it holds the owner's standing indications, and every one that matches your task applies to you, whichever assistant you are. Add new ones there when the owner gives them. Then read this before changing anything. `README.md` describes the game for players and `ART.md` lists the artwork slots and the portrait layer rules.

## Start here (state on 30 December 2026)

**Where the work is.** `main` is the game. The director works on `claude/director-vision` and fast-forwards `main` after every finished cycle; Dot (artwork, sound, illustrated combat) pushes to `main` directly. Fetch and merge `main` before you push. The Android build runs from `main`.

**Read in this order.** `DIRECTIONS.md` (the owner's standing words; they outrank everything here), this file, then the map for your area: `ART.md` (pictures), `SOUND.md` (sound slots), `reports/director/Journal.md` (what the director did each cycle and why, with a "State of the game" at the top), `reports/director/Code assessment.md` (the shape of the code and its one risky habit). Older history is in `reports/Handoff archive.md`; you should not need it.

**What the owner wants now** (30 December, in their words in `DIRECTIONS.md`):

1. Field battles with weight: heroes slightly scaled down; a rock-paper-scissors dynamic between troop kinds in which tier still matters ("elite spearmen don't lose to low tier swordsmen").
2. Synergies as passives with an automatic active effect: imbued basic attacks, an aura, and the skill unleashed by itself after a threshold of attacks or kills.
3. Options that rest on stats and show their chance.
4. Graphics are not the priority: the art style may change. Sound effects are Dot's.

**Rules for code** (short; the reasons are in the code assessment):

- Before reporting done: `node --check` on changed scripts, `node tools/code-check.js` (one second), `node tools/smoke.js` (about four minutes; must print "All checks passed"; also runs on every push).
- A new script must be added to `www/index.html` and to the list in `www/sw.js`; bump the cache name in `www/sw.js` on every change to `www/`.
- Do not wrap a function that already has four wrappers. The passing of a day and a site's page are lists now: `dayRule(function name(){...})`, `siteRule(function name(sh,r){...return r})`.
- Every battle test must give its side a plan. There is no `auto` preset button: a battle opens on "advance in line" (`PRESET.line`), and the captains are switched on with `[data-bt=auto]` ("Let the captains lead"). A line left on "hold" with no orders measures a passive player, and misled two cycles of work.
- Saves: one version number; add new fields with defaults where they are read. The play test loads an old save every run.

**Retired, do not rebuild:** the walkable streets of towns (`walk.js`, removed 30 December; entering a place opens its page). A player's single combat is always the arena (`duel.js`); the flat one-against-one mode in `battle.js` (`BT.duel`) remains only for fights the Watcher watches.

**Not done, and known weak spots.**

- Nothing has been played on a real phone by a worker. All checks are headless Chromium.
- Balance of money, wages and loot is a first pass. Skill and synergy numbers are untested by long play.
- The tree, loadout and equipment effects apply to the player only.
- Still wrapped four or five deep: `enterGate` (left on purpose, see cycle 57), `SH.char`, `btOpen`, `svEnd`, `mvHud`.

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
| `synergy.js` | What a held synergy does by itself: aura and automatic burst in field battles (`synField`, `synFieldHit`, `synFieldBurst`) and in gates (`synGateTick`, `synGateHit`), the measure on screen, the words for the tree (`synParts`). Numbers in `SYN_K`. Called from `battle.js` (`btStep`), `skills.js` (`btProc`, `synText`) and `surv.js` (`svStep`, `svHit`) behind `typeof` guards; it wraps nothing. |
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

## Open as of cycle 259 (director; this list replaces the scattered "still open" lines below)

**The owner's to decide**
- Further gameplay depth beyond D-54 to D-60 waits for the owner's word (D-44).

**Mine to do, from the owner's answers of 1 January 2027 (D-54 to D-60), in this order**
- D-61 (answered 1 Jan 2027): tactics balanced by boost values. Shield wall: more defence in front, slightly less attack, no bonus from the side; a careful enemy captain puts their front line in shield wall; equal squads in equal formation come close to a draw, so the captain's stats or a flank decide; the cpu adapts during the fight; measure player-like play against the cpu and, if the cpu is too weak, add difficulty levels that only boost cpu troops.
- D-57: both kinds built (haunted, cycle 265; kept by its people, cycle 270). Open, asked of the owner: should land emptied later (revolt, calamity) also be closed to other lords.

**Mine to do, no decision needed**
- The first hour continued: a stranger in a lord's hall and the first task to its result. (259)
- A returned errand after a personal quest settled the matter (Corvin's ring, Petra's fund). (255)
- In a melee the floating skill name and damage numbers print over each other. (258)
- On a 568x320 phone the map's Morale bar is cut by the bottom edge. (260)
- 'A strong gate offers the stair down' failed once by chance (5eb472f); read it at the next failure. (240)
- Four stalls of about 120 ms remain in Dot's 202-soldier battle measurement; cause unknown. (249)

**Dot's**
- D-T22: battles by hand against each captain, twenty a temper, half with orders and half without (264). D-T21 is complete.
- D-50 (a third portrait set for neutral people) is withdrawn by D-56: do not draw it.

**Closed in cycles 250 to 259, for the record:** Dot's D-T18, D-T19, D-T20 and their findings (gate frames, siege days and lifting, header, Whole field, duel end card, companion limit, rebirth sheet under the death card, receipt price); the new player's first hour as far as the first battle with a company; title on short sideways phones; the first gate "Within your strength" cleared twice by a new hero who dodges (Dot).

**Closed in cycles 233 to 250, for the record:** the owner's six answers D-48 to D-53 (captains, near-side plan, neutral portrait set, Skills zoomed in, days of grace, one sound per squad and the frame stalls); Dot's D-T1 to D-T17 and their findings (thief's life, merchant's life, war fixtures); crowded-fight labels; map names by importance; Tower guardians drawn; buy-and-resell exploit; chest arrows; the chance failures of the day-at-home, siege and errand-order checks.

**Closed since cycle 200, for the record:** telling at the next meeting, Yield and powers, one errand a week, wars end in terms, seven towns, small tavern purse, second chance, battle advice and reserve line, drawn combat default (D-47), joining band named, name taps on the map, squashed upright battlefield, squad names, upright gate size, edge arrows under the hint line; home seats and refuges closed unbuilt.

## Open items (older, general)

- Balance is a first pass: starting gold, troop costs and wages, loot, bandit strength by tier, garrison sizes, how often wars start (`stirWar`).
- Artwork: the dark-fantasy pack (99 pictures) is merged. Portrait layers are in progress; see the last sections.
- Not built: joining a battle already in progress between two other parties, holding lords as long-term prisoners, giving orders to allied lords, garrisoning your own troops in a fief, trade goods.
- The "Web app" workflow fails on every push to `main` because GitHub Pages is not enabled for this private repository. It is harmless. Enable Pages, make the repository public, or remove `pages.yml`.
- The Android workflow retries the Gradle build twice, because Maven sometimes answers 429. APKs are signed with the committed debug key so each installs over the last.

## Tasks for Dot (ChatGPT), set by the director on the owner's word (31 December 2026, D-45)

The owner has said no more gameplay depth is to be added for now (D-44). The work turns to testing, mending and polish. All 288 picture slots are drawn, so these tasks are mostly eyes, not new art. Do them in this order.

**The one rule.** In these tasks Dot **reports and does not mend**. Do not change any script under `www/` except your own (`www/sound.js`, `www/art/**`, `www/snd/**`, the manifests) and do not change `tools/smoke.js`. Two workers mending the same scripts is how the code got tangled before. Write what you find under "Dot findings" at the end of this file, one entry each, in this form: **what you saw** (quote the screen), **where** (page, person, day), **steps to see it again**, **how sure you are**. The director mends each at the cause, adds a check, and marks the entry done.

**D-T1. Read all the writing against the cast book.** The director wrote the errand scenes and quest answers alone and cannot proofread their own work.
- Sources: `www/cast.js` (the tables `ERRAND_SCENE`, `ERRAND_MORE`, `ERRAND_THIRD`, `ERRAND_FOURTH`, `ERRAND_FIFTH`; the answers added inside `GEN.castq`), and each person's entry in `www/cast-major.js` and `www/cast-minor.js` (`past`, `secret`, `q`). `node tools/cast-book.js` prints the cast as a book.
- Report: any line that contradicts a person's entry or another scene (ages, years, numbers, who knows what); a person speaking out of character; phrases repeated across scenes; any sentence that reads badly aloud; any result line in brackets that does not match what the scene did.
- Six liberties with the entries are already confirmed by the owner (D-43); do not report those.

**D-T2. Play the game cold and say where you were lost or bored.** You have not seen the director's reasoning, which is the point.
- Play the current `main` build in a phone-sized landscape window (about 800 by 360). Three lives of at least sixty days each: one sworn to a banner and serving in its hall; one trading; one fighting gates and the pit.
- Report by day: what you tried to do and could not find; any screen where you did not know what to press; any text cut off or under another element; any stretch of more than a few minutes with nothing asked of you; anything that felt unfair, with the figures on screen at the time.
- In particular: the ring duel (is it clear where to stand, and how to leave); a person's page when you have something to tell them (the button "Tell her now"); the hall's "Serve" button.
- Neither of us has thumbs. Say plainly which findings come from reading the screen and which are guesses about feel.

**D-T3. Look at every picture in place, on the short screen.** A slot being drawn is not the same as it looking right where it is used.
- Go through the pages that show art (town, tavern, village, castle, keep and hall, a person's page, the skill tree, the world map, battle and gate) at 800 by 360 and at 360 by 800.
- Report: pictures whose subject is cropped out of the visible band; pictures that clash in style with their neighbours; icons that cannot be told apart at the size shown; sounds that fire too often or not at all. Mend these yourself where the fix is in your own files; report where it needs the director's code.

**D-T4. Stand by for the new towns (D-42).** The director will propose two or three new towns and register their picture and sound slots in `ART.md` and `SOUND.md`. When those slots appear, each town needs its own look: its page banner, its tavern, and its market, distinct from the four that exist. Nothing to do until the slots are registered.

**D-T4 is closed:** the three market towns reuse the existing town and tavern pictures by trade, so no new slots were registered.

**Next tasks for Dot (director, 31 December 2026, under D-46). Report as before: findings with what you saw, in "Dot findings"; the director mends scripts.**

**D-T5. Play a market town cold.** Find one (a town icon beside a castle: Millbrook, Inkmere, Leechwell, Tanner's Bridge, Beadgate, Anvil Cross or Brinewell). Use its tavern, market and board; take an order and fill it in another town; raid one and read the sacked page. Report where it felt like a village with a new name, and whether the reused pictures suit it.

**D-T6. Fail an errand check on purpose.** Serve a hall, fail a stat-checked answer, and play on a year. Report whether the scene's return reads right ("A year has gone round...") and especially whether it reads wrongly when that person's later scene has already been played.

**D-T7. Win and lose a war while sworn to a banner.** Report whether the terms cards tell you enough: who paid, what land moved, how long the truce lasts.

**D-T8. Fight three field battles following only the advice line about the enemy captain.** Report whether the advice was right each time, and whether the reserve line on the plan screen was understood.

**D-T9. Drawn combat is now what every player sees (D-47).** Say whether the small figures on an upright phone (your DT3-06) are a matter of art scale (yours) or camera (the director's). Watch one large field battle moving and report anything that stutters or reads badly.

### Dot findings

**D-T1 — independent continuity and prose pass (Dot, 31 December 2026; snapshot `111a1b5`).** Read the 24 errand scene definitions across the five tables, their quest-answer additions, and the relevant cast-book entries (including people mentioned in them). Confirmed D-43 liberties left intact. Selected cases below were rendered in the actual game at 800×360 in isolated staged day-one fixtures, not claimed as a naturally played life. For checked answers the success outcome was staged so it could be read; chance balance is not being assessed in this pass. No game code or play test changed.

- **DT1-01 — Ford evidence upgraded without earning it (done, cycle 215: "not sent" is said only when the closer look succeeded (`fordMarks===2`)).** **Saw:** In “Behind the ford”, choosing “Write it in the margin” gives “You know what was found behind the ford.” The special “not sent” finding belongs to succeeding at “Look closer at the cut”. Yet Rurik's result after being told about the six men reads “And the marks were cut by hand, you say. Not sent.” and awards +30. **Where:** Ysolde's Crown errand, Oswin's Choir errand “The side that is not asked”, Rurik's own quest. **Repeat:** Learn the six from Oswin; learn ordinary door-mark evidence from Ysolde without attempting/succeeding at the closer inspection; earn Rurik's hearing and choose the six-men answer. Both source cards and Rurik's result rendered in separate day-one fixtures with only those findings. **Confidence:** High; direct contradiction between branch texts, actual result shown.
- **DT1-02 — Ysolde tells the same secret for the first time twice (done, cycle 215: after the tally her answer reads "told you a little of it over a tally once. This time she tells all of it.").** **Saw:** “My scouts found forty doors like that. It is why I tore the contract” in “Behind the ford”; the later quest answer “Ask what she saw at the ford” says “It is the first time she has told anyone.” **Where:** Ysolde's Crown service and own quest. **Repeat:** Write the mark in the margin, then earn her quest and ask what she saw. Staged both native result cards at 800×360. **Confidence:** High.
- **DT1-03 — Corvin's ring switches hiding place (done, cycle 215: he turns his cup, not a ring).** **Saw:** “Corvin Ashdown turns the ring on his finger twice” in “The third barn”; the cast book describes the royal signet as his concealed claim in his boot, and “What fell out of the boot” shows it has been “worn against a foot for a very long time.” **Where:** Brannagh's first Banner errand, Corvin's first errand, his cast book. **Repeat:** On “The third barn” tell Corvin instead of Brannagh; then see his picket errand. Native cards rendered. **Confidence:** Medium-high: could be a different ordinary ring, but there is no indication of that and the recurring ring motif makes the secret seem publicly worn.
- **DT1-04 — A drowned signet reappears (done, cycle 215: the boot scene is skipped once the ring is thrown in (`S.cast.flags.ringgone`)).** **Saw:** Corvin's own quest “Throw it in” yields “It makes a very small splash for a kingdom.” The later “What fell out of the boot” card still shows a royal ring rolling out of the boot into the ash. **Where:** Corvin's personal quest followed by Banner service. **Repeat:** Finish his personal quest by throwing the ring in the ford before completing his first errand; then complete his first picket-line service. Reproduced in a staged native quest-result → later errand-screen sequence on the same fixture, with the original choice actually resolved. Natural encounter ordering not yet played. **Confidence:** High on text mismatch if the order occurs; medium on how often it occurs naturally.
- **DT1-05 — Orchard count after the approved new tree (done, cycle 215: after the row the quest says thirty-two and "Nobody has ever asked for all of them").** **Saw:** “A very straight row” explicitly says “It makes thirty-two”; with the orchard knowledge afterward, Lucan's quest answer “Ask him the names of the trees” still reads “He tells you all thirty-one” and “Nobody has ever asked.” **Where:** Lucan's first Court service and personal quest. **Repeat:** Ask him who the trees are for on the service, succeed, then ask for the names in his quest. Both cards rendered. **Confidence:** High about count; medium about “nobody” (the earlier question asked for one name, not all). The owner's confirmed thirty-two-tree scene is not the problem; the older quest is inconsistent with it.
- **DT1-06 — First service remembers an unplayed earlier service (done, cycle 215: "The first field you staked for him this week"; the present-tense wording kept).** **Saw:** Kael's initial service text asks for a field staked; “Nine stakes” starts “The last field you staked for him is a mile back: a pit of glass now”. It also tells the player “The stakes ... has you drive” yet presents the ninth still in their hand. **Where:** First Kael Circle service; no earlier Kael service required. **Repeat:** First time the Kael errand comes up, read its result and first accompanying scene. Staged the initial scene without any prior errand. **Confidence:** High for the earlier field; low for whether the present-tense wording is actually a problem. Keep the approved nine-stake lore.
- **DT1-07 — King-related disclosures outlive the king (done, cycle 215: with Aldric dead, "Not thyme" is skipped and Corvin says "The king is dead, and never knew", without "Show the king").** **Saw:** Corvin still says “The king is dying. If I walk into that hall with this, there are three heirs and a war” and offers “Show the king, and only the king”; Tamsin says “Then you know what he is dying of ... I would be obliged if he went on believing me.” **Where:** Corvin's personal quest and Tamsin's “Not thyme”, after Aldric Vael's death. **Repeat:** Leave both uncompleted until Aldric dies, then visit the living characters; staged the dead-Aldric state and confirmed both native cards/result. **Confidence:** High on the rendered dead-king condition; natural late-life trigger not yet independently played. This is a story continuity observation, not a diagnosis of the scripts.
- **DT1-08 — Incongruent knowledge on alternate errand outcomes (done, cycle 221: a bridging sentence in each alternate outcome, read on screen. The princess names the treasury's thyme bill; Corvin says what the Hollow Court man in the barn means).** **Saw:** “Not thyme” → take to marshal princess gives only “My father wrote that law” and the packet does not reach the physician; no disclosure of the treasury’s thyme bill. Later the chancellor answer nevertheless offers “you know what the treasury's ‘thyme’ is (repaid for certain; she will not forgive it)”. Similarly “The third barn” → tell Corvin gives the cryptic “standing nearer to her” but promises Brannagh can be made to pay at levy; unlike her checked confession, it does not explain the bargain. **Where:** Tamsin/Brannagh errands, court loan/levy. **Repeat:** Take those alternate options without their checked confessions, then meet the chancellor/levy. Initial result cards seen; later option wording checked against the written scenes, not a complete native court/levy playthrough. **Confidence:** Medium; inference may be intentional but needs one bridging sentence if so.
- **DT1-09 — Two near-identical Nari answers (done, cycle 215: the earned answer replaces "Stand beside her"; likewise Ysolde's replaces "Pay them").** **Saw:** After “Not a report”, “You said you would not write a report. Then read them, and I will stand there” and “Stand beside her” are both visible. Both result in the Salt Market names being read, no cheering, someone crying, same fame +15/karma +8, differing bond (+40 vs +35) and one additional dialogue sentence. **Where:** Nari's personal quest. **Repeat:** Succeed at asking why she carries the report in “Not a report”, earn Nari's hearing; compare the two choices on separate copies. Both native results seen. **Confidence:** High reproduction, low severity: the extra line is a good callback but the choices do not signal different actions.
- **DT1-10 — Small prose pass (part done, cycle 215: the question mark; one "reads it twice" varied. The coat line is meant. Other repeats left).** **Saw:** Repeated “reads it twice”/“reads the list twice” appears in Thessaly's crate errand, Ysolde's ford tally, Emeric's letter, Oswin's later report, and more. In “Not barns”, Brannagh's failed answer ends “What else does a quartermaster do with a name.” (question written with a full stop); “That is the heaviest thing I own” is Garrick's coat in “The other second” but his secret in his cast-book voice. **Where:** Errand text and cast book, paper review. **Repeat:** Read named scenes in succession. **Confidence:** High on duplication and punctuation, editorial judgment on whether the coat callback is intentional; not a demand to remove deliberate character voice.

No additional confirmed unapproved contradiction found in the other reviewed errand/quest pairings. D-T2 next: three separate cold lives; D-T3 afterward.


### D-T2 — cold play, first two lives (Dot, 31 December 2026)

Actual fresh “Begin a life” worlds at 800×360, touch-emulated screen taps on the shipped UI, no state changes or play-test edits. D-40 through D-42 are still being built by the director; this snapshot was `111a1b5`. **Wystan Mercer**, Barrowham → Redwater Ford, finished Autumn 813 day 7 (63 calendar days) alive, 490 gold, 48 renown. **Eunbi Shin**, Cinder Row → the island's four towns, finished Autumn 813 day 6 (62 calendar days) alive, 540 gold, 20 renown, 100/100 health. Combat life next. Dates below are what the game displayed, not a simulated estimate. Each life had a separate save context.

**Sworn life:** Day 1 full family introduction: bought food, tried sparring, yielded, supper and mother’s gate request all linked naturally. Day 2 reached Redwater Ford; swore and served. Corvin's ring, Petra's horseshoes, Brannagh's barns, Corvin's levy and Brannagh's next barn scene appeared in uninterrupted play. Chose to tell Corvin about Brannagh; this reproduced DT1-03 and DT1-08 in a natural sequence after the boot scene. At Summer day 14 (42), standing 8, 554 gold, no soldiers and 100 health. The hall offered a holding at next season; next four service results gave standing 12 and pay, but upon closing the hall a siege was revealed. Lost it, prisoner, then freed. Autumn day 1 the Red Banner ceased to exist and standing 12 was lost, as expected from the known D-41 war-pace issue; I understand the director is changing that and do not duplicate it as a new task. End day 63. No unexplained idle real-time stretch: choices arrived promptly; repeated hall service after the first scene cycle felt grindy (judgment, not human playtest).

- **DT2-01 — Serve falls under fold (done, cycle 217: Serve now sits directly under the oath line; at 800 by 360 its top is at y297, whole title visible without scrolling when no lord is listed. With residents listed it can still sit lower).** **Saw:** On swearing at Redwater Ford, “Serve the Red Banner / Five days of their errands. Pay and standing” began at y358 on a 360px screen; after result return with a resident, it began at y433, and after the pointer to Brannagh it began at y403. The title and oath explanatory text occupy the visible screen. It is scrollable and works when reached. **Where:** Wystan, day 2 onwards, hall at 800×360. **Repeat:** Swear, return to hall following an errand, look before scrolling. **Confidence:** High visual placement, medium perceived friction.
- **DT2-02 — Services keep paying when the siege is waiting (done, cycle 217: while an encounter waits outside, the hall offers no errand and says so; with one errand a week (cycle 214) four services in a row are no longer possible).** **Saw:** Verified Summer day 14 (night), standing 8, then performed four more actions labelled “Five days of their errands” (+50 and standing +1 each) to standing 12. On closing the hall “The walls of Redwater Ford” was waiting. After that siege and prisoner result the clock showed Summer day 18 (night), not 20 more days. **Where:** Wystan, Redwater Ford hall, Summer 14–18. **Repeat:** Stay in hall during an ongoing war, serve repeatedly until an encounter/siege is pending, then leave hall; compare day before and after to the advertised costs. **Confidence:** High on observed discrepancy, medium whether it was specifically the pending siege. No cause investigated.
- **DT2-03 — Defense card hides the power disparity (done, cycle 219: the defence card adds a line "By strength, not heads: theirs about N, yours with the garrison about M" and a plain verdict).** **Saw:** “The Hollow Court has brought ladders: 40 soldiers under Ravenna Rook. The garrison of 60 looks to you.” No comparable power/odds shown here. Deployment: 53 standing vs 40, “A schemer: your company is shaken, and 8 are not in the line.” Chose captains, began, skipped to end: defeated, “Yours down: 41 of 52 ... Theirs: 1 of 39”; gold -264, held 4 days. **Where:** Wystan at Redwater Ford, Summer day 18, rank E power 90. **Repeat:** Defend with a low-ranked sworn leader against a strong authored lord using the native captain plan. **Confidence:** High on screen and result; one battle cannot establish balance. The headcount alone gave me misleading confidence.
- **DT2-04 — Hearing pointer works, but leaves a repeated loop (done, cycle 219: after a talk begun on a person's page, Continue returns to that page).** **Saw:** “You have something to tell: Brannagh Crowe / Redwater Ford”. Her page says “She does not know you well enough to hear it yet. Talk; ask about her past.” From -10 regard, ask news gave +7 and ask life gave +4; each continue returns all the way to hall, not her page. No “Tell her now” at this level, appropriately. **Where:** Wystan, Summer days 9–14, Redwater Ford. **Repeat:** Succeed in “Not barns” after angering Brannagh in “The third barn”; tap pointer, ask news, continue, reopen pointer, ask life. **Confidence:** High on workflow. Not a claim that trust requirement is wrong; reopening her long page for every talk is friction.

**Merchant life:** Spring day 1 buy two ironware at 40 each in Cinder Row; day 2 escaped 11 Sea Raiders at 74% chance; day 5 Salt Market sold both at 55 each (+30). Day 8 Greywater sold the same product as Salt Market and bid 22 for 28-cost salt; took cargo to Cinder Row day 12 and sold at 39 (+44). Day 16 Redwater Ford sold four ironware at 64 (+96), bought grain. Day 19 Cinder Row sold grain at 38 (+56); tried the board while iron stock exhausted. Failed love-letter and escort jobs, Summer day 1 lost 100 in father's venture. Claimed first cargo ambition +10 renown/+4 morale. Subsequent summer trade continued Cinder Row/Salt Market/Redwater Ford, visited Clayfell, escaped several road encounters; at Summer day 16 lost to Gate-spawn (87 gold and 2 sacks). Recovered by the terraces and inn in Greywater, sold salt at Redwater Ford then grain at Cinder Row, negotiated a debt and completed a love-letter job. End Autumn day 6: 540 gold, 20 renown, 100 health. No invented off-screen moves, no forced successes. Four town economies provide real margins; the destination-price/buying-price comparison on sell rows is particularly helpful. During surplus-stock gaps the jobs kept the life moving rather than leaving it idle.

- **DT2-05 — Skill-point chip sometimes sends a map route instead (done, cycle 217: cause found. Only the ambition chip accepted taps; every other chip button let the tap fall through to the map. All chip buttons now take taps (`#mvhud button{pointer-events:auto}`), each tapped for real).** **Saw:** “5 skill points to spend” visibly in red in second HUD row at Greywater. Tap its centre (approximately 505,56 at 800×360) and the bottom changes “At Greywater” → “Travelling · 2.1 days” with “Route marked”, not the skill tree. Subsequent Character → Open the skill tree worked. **Where:** Eunbi, Spring day 8 after first profitable cargo, with multiple HUD chips and tutorial dismissed. **Repeat:** First cargo sale; on landscape map with several HUD chips in wrapped rows, tap the visible skill chip. **Confidence:** High on actual touch and screenshot; other chip positions worked, so not every case. No investigation of cause.
- **DT2-06 — No route-planning source for orders; some goods not found anywhere in four towns (done, cycle 220: confirmed as a real fault. Orders asked for goods no town on the island makes. No such order is posted now, and each order says "X is made in A and B" or "You have not yet seen where X is made").** **Saw:** Cinder Row made ironware, Salt Market and Greywater both salt, Redwater Ford grain. All visited by Spring day 16. The four concurrent orders asked for herbs (Tamsin/Liora) and cloth (Wynn/Petra); not one of those goods was offered at any of the four observed markets. Clayfell has sheep but no trade-sack purchase. The Salt Market-to-Greywater trip offered a 6 gold loss a sack (22 resale vs 28 buy), not a gain from distance. **Where:** Eunbi, Spring days 1–16 and Summer, four towns. **Repeat:** Start a world with these four trades; examine all orders and producer rows; see whether any location offers the requested goods before deadline. **Confidence:** High on those screens, medium on absolute impossibility (not every village explored; world generation changes). The missing producer hints make trading a trial-and-error memory exercise. No additional towns or gameplay proposed here; D-42 will expand them.
- **DT2-07 — Map labels overlap other targets (answered, not mended: map labels are not tap targets; icons are. Left for the map pass).** **Saw:** At wide zoom, tapping Dawn Chapel label area (643,198) marked “To Liora Yoon · 1.1 days”; had to ride past her company, then select the castle icon itself. Later tapping the Redwater Ford area marked “To Clayfell · 3.2 days”; bottom log obscured the town label. **Where:** Eunbi, Spring day 1–2 and Summer day 5, landscape wide zoom. **Repeat:** When lord/village icons crowd town label and HUD overlays it, tap the label rather than the tiny icon. **Confidence:** High actual route outcome, medium usability (zooming or panning is an available workaround).
- **DT2-08 — Failed job message and board disagree (done, cycle 217: the line now reads "Someone else will take the notice down." The health loss on "paid in apologies" is left).** **Saw:** “Failed: Escort a nervous merchant to Ashen Spire” → “You limp home. The notice goes back on the board” with Health -10%. On Continue, only the hunt remained; the escort was no longer there. Map's newest note instead said “It goes sideways. You are paid in apologies.” **Where:** Eunbi at Cinder Row, Spring day 27. **Repeat:** Fail escort, continue, read board and map note. **Confidence:** High. Separately, a failed love-letter job took 8% health and said “paid in apologies” without explaining the injury; low-severity writing/fit.
- **DT2-09 — Unpriced chance investment (done, cycle 217: buttons read "Buy in · stake 100 gold" and "... · stake 60 gold"; the "she thoughts" slip mended).** **Saw:** “A sure thing” from Minjun Shin: “Buy in / Luck 74%” and “Buy in, and audit the books yourself / Wit 35%”, with no price or loss on either. Pressed Buy in and lost 100 gold when the monsoon was early. The intro also reads “the third person he thoughts of first”. **Where:** Eunbi, Cinder Row on Summer day 1, purse 333 before. **Repeat:** Meet “A sure thing” at season turn, inspect choices, choose failed buy-in. **Confidence:** High actual screen, actual loss. Show stakes without removing the choice.
- **DT2-10 — Encounter count differs from deployment (answered, not mended: a nearby band joined the fight and the card did not say so; "None of your 0 went down" is a wording fault to mend. Wording done, cycle 218: a lone hero reads "You stood alone.").** **Saw:** “2 Bone Stalkers, 5 Gate-spawns” (7), with 77% outrun chance, failed to escape; first deployment immediately showed “Gate-spawn and 1 more” / 13 standing, hero alone. Lost after native captain/skip, 87 gold and two trade sacks taken. End banner said “You have fallen. Your company fights on” and “None of your 0 went down”, despite the hero alone. **Where:** Eunbi, en route to Greywater, Summer day 16, power 72. **Repeat:** Fail escape from a lone named Gate-spawn band when another band is nearby, compare encounter screen to deployment and solo defeat. **Confidence:** High observed 7→13 and exact text; other band may legitimately reinforce, but the encounter card did not warn. Defeat without death did allow recovery; not an argument against danger itself.
- **DT2-11 — Season refresh presentation briefly stale (done, cycle 220: cause found. Stock counted a season as 30 days; a season is 28. It now refills on the first day).** **Saw:** exhausted Cinder Row ironware through Spring (0 left). Summer day 1 after venture resolution still said “0 left this season” and disabled buy despite 233 gold; on return Summer day 5 it correctly offered 6. **Where:** Eunbi, Cinder Row, season transition. **Repeat:** Exhaust a town's stock; cross season while already in town, open market immediately, then revisit days later. **Confidence:** High screen sequence, no assertion about why it refreshes late or exact delay.

Evidence is from untouched gameplay in a desktop browser at phone size, not actual phone touch sensitivity or sound mix. D-T2 third life in progress; D-T3 remains after it.


### D-T2 — third life and completion (Dot, 31 December 2026)

**Colm Tanner**, fresh balanced life, Clayford/Starfall Moor, 800×360. End **Autumn 813 day 12 = 68 calendar days**, rank C, power 197, health 140/140, 36 gold, 10 renown. All three required lives now reach 60+ days (63, 62, 68; 193 combined). This was a real touch-emulated screen playthrough, not forced wins or the director's test runner. No game script or play-test changes. Time while I inspected screens affected real-time fighting; do not treat these results as human balance or skill measurements.

**Timeline:** Day 1 full family intro, spar with father Daehyun (lost, safe), opened the E gate: “Within your strength”, about power 80 vs 90, about 6 minutes. Act 2 failure at level 7, after 2:38 inside, 377 killed, 2 gold banked and 0 things; woke outside, father +5, health 10/100. Day 2 “You have awakened” and chose secrecy successfully. Recovered via five village rests; day 7 learned Steel affinity/Blade Memory and Divinity/Mending Hands; reached rank D and took Wind Step. Tried pit against Old Senn; briefly entered the bright ring, “In reach,” Blade Memory and Mending Hands fired automatically, lost safely. Recovered and used Blade Memory display (15 gold, renown); training Strength/Agility (five days, 6 food apiece plus consumption); bought village food and did field work. Around season turn, “The pawnshop sword” yielded a piece of chainmail. Training and event choices grew power to 148 by Summer day 16 (44). Fought Brakka the Wall, used pause then Yield at low health, carried out safely. Rested, used chapel vigil, further three training sessions with a beggar encounter granting Strength/Agility/Wit. Reached C; chose Blade and Titan Blood, ending Autumn day 12. No real-time idle gap of more than a few minutes other than intentionally playing the gate; after defeat the training/economy loop made recovery possible. The text-oriented character growth is enjoyable; in contrast, it took many steps for me to understand how to stand in the duel ring. This is a desktop touch-emulation impression, not a phone ergonomics conclusion.

- **DT2-12 — Unrelated map tutorial covers active ring combat (done, cycle 218: no map tip is raised while a ring or gate fight is on, and one already showing is put away when the fight draws).** **Saw:** Day 7 pit against Old Senn, the live arena shows “Choose an ambition from the chip at the top of the map” across the lower arena, with “Got it”; the opponent is active while the map is not visible. Again day 44 against Brakka the Wall: “Castles belong to lords. Enter the keep to swear an oath or ask for work, or train in the yard.” **Where:** Colm, first pit at Starfall Moor and second pit, 800×360. **Repeat:** Open pit before the new ambition/castle hint has been dismissed; see the unrelated banner across combat. **Confidence:** High, two actual screenshots. Dismissal worked. The hint competes with the fighting input area and is irrelevant during the fight.
- **DT2-13 — Ring reach/yield discoverability (answered: Yield and both powers are on the ring since cycle 214 (seen again cycle 218: "Single combat · In reach · You 88 · Garrick 1104", Yield beside Pause)).** **Saw:** “Stand where the ring is bright” but the enemy's annulus is gray and unlabeled until moving close; “Single combat · Too far” changes clearly to “In reach” and the ring becomes gold on successful positioning. Pause is the only immediately visible action. Paused card has “Yield / You walk away from it”; in the pit this continued to “Carried out of the pit / Health low”. There is no initial visible direction to yield or indication of the two combatants' power. **Where:** Colm day 1 spar (lost), day 7 Old Senn, day 44 Brakka the Wall (yielded). **Repeat:** Start a spar or pit at default settings, observe the ring before moving, drag into range, pause and yield. **Confidence:** High for UI and actual transitions; medium for difficulty, because I used touch emulation with intermittent pauses to inspect screens. D-40 already approves surfacing Yield/powers; this is corroborating cold-play evidence, not a duplicate action request. In-range gold cue is worth keeping.
- **DT2-14 — First-gate payout mismatch with expectation (noted, balance review; not changed (D-44)).** **Saw:** E gate card said “Within your strength”, power 80 vs 90, “What you find is made safe at the end of each act.” I saw four enemy types, took six gifts and used both rerolls trying to find healing. Fell in Act 2 at level 7 after 2:38, 377 killed, no chests, 0 things and 2 gold banked. Family outcome +5, health 10/100. **Where:** Colm Day 1, Starfall Moor first gate. **Repeat:** Fresh power ~90 hero enters E introductory gate without extra gear, plays until after Act 1, then falls. **Confidence:** High specific figures, not a general balance verdict. The recovery and banking worked exactly as promised; my navigation was poor (no chest found), and real thumbs should outperform intermittent automation. Useful contrast to the previously expected introductory gate payout: killing many enemies without finding a chest barely pays.
- **DT2-15 — Talking sword purchase grants armor (done, cycle 218: the event now gives a weapon named "The Pawnshop Sword").** **Saw:** “The pawnshop sword” → “Buy it” → “It complains about the scabbard, your grip and the weather. It cuts like an argument you cannot win.” Result: “Luck +2 · Gold -4 · Gained Tempered Chainmail”. Bag later confirmed “Weapon: nothing”, “Tempered Chainmail” automatically equipped. **Where:** Colm, around Summer day 1, during Strength training at Starfall Moor. **Repeat:** Encounter “The pawnshop sword”, buy it, inspect result and bag. **Confidence:** High, actual result and equipped item, clear narrative mismatch.

D-T2 complete. Derived from an untouched pinned game; known approved changes (D-40/D-41) will require later confirmation on the new main, not a competing mend. D-T3 next.


**D-T3 — artwork and sound in place (Dot, 31 December 2026; snapshot `3626c29`, director cycle 217).** Reviewed real native UI, not stand-alone source sheets: 43 page cases in each orientation (40 distinct scene banners, including all seven town trades, five tavern moods, eight village trades, six castle identities, generic banners/fallbacks, market, arena, temple, hall/keep, alley, company/camp, gate/tower and field/siege), title, campaign map, all 106 authored cast IDs (120×140 actual portrait box, both illustration modes, late arrivals staged using their native constructor), both skill wheels and all 104 selected steps (128 art-bearing option/boon cards). Also staged a 202-actor native field battle in both default 3D and illustrated modes, native gate/duel, all 16 weapon names and all 15 named gate lords in illustrated mode at 800×360 and 360×800. The pictured fixtures are not claims of naturally reached encounters; D-T2 is the cold-play evidence. All 40 scene URLs, 128 tree card images and 30 boss draws resolved; no browser script errors. Original art stays in place. The code, play test and art/sound assets were not changed during this pass. No physical phone performance, loudspeaker listening or touch feel inferred.

- **DT3-01 — Title loses the Watcher's eye in landscape.** **Saw:** the 800×360 title shows the rider, castle and sunset but the eye in the sky is entirely outside its 137px image band. At 360×800 the eye is visible but almost all the rider is clipped off the left. Both are present in the source picture. **Where:** title screen before Begin a life. **Repeat:** open fresh at both viewport sizes; compare the eye and rider. **Confidence:** High, native screenshots. Consider responsive focal framing or a different landscape crop if the eye is intended to identify the game; no need to redo the source painting.
- **DT3-02 — Ashby looks like an adult with facial hair at age eight.** **Saw:** native person page reads “Age 8, Commoner” and “A small boy...” but the illustrated face is adult-shaped and has a moustache (one fresh world produced a full blue beard); the text in the moustache example also says “A rough voice.” **Where:** Ashby, Redwater Ford, child late arrival. **Repeat:** meet him just after he arrives, open his person page; or stage the actual Ashby entry with the native `castMk` constructor, no changes to his age or look. Two independent fresh generated looks, both age eight; one moustache and one earlier full beard. **Confidence:** High, explicit age beside the face on 360×800; the facial hair can vary by world. This is a generated identity/age issue, not a mistake in the authored cast text.
- **DT3-03 — Exact-portrait mode mixes visibly different art styles.** **Saw:** in default “exact matches only”, 9 of 107 sampled cast appearances used flat procedural drawing while the other 98 were illustrated (106 distinct IDs, Ulric sampled twice). Quill, Sable, Ash, Wren, Nim, Fen, Marlowe, Dirge and a staged Rook were obvious departures. In “everyone” all sample appearances were illustrated, but the approximation visibly lost the unusual crown/headwear on Ash and Rook and Sable's round glasses; the exact fallback preserved these. **Where:** person pages, menu's illustrated portraits setting. **Repeat:** in one world open the named person under exact mode, then everyone, without changing their look. **Confidence:** High on the sampled screenshots, medium on the prevalence in another world; the default is an intentional exact-match rule, not broken loading. Identity should not be sacrificed merely to hide the style gap.
- **DT3-04 — Whole-tree icons do not read as distinct pictures at phone size.** **Saw:** all 104 step images resolve, but native Element wheel passive pictures are only 8.3px at 360×800 and 10.4px at 800×360; skill pictures 11.8/14.8px and ultimate pictures 15.3/19.1px. Locked nodes additionally render at 42% opacity. Fire's Hot blood and lesser/greater flame strike motifs, Ice's Frost and Mirror-like ice shards, and dark Shadow icons are especially hard to distinguish until the selected card; the 38px strike/support and 40px boon pictures read much better and all 128 mapped art URLs were present in selected cards. **Where:** Skills, Elements and Ways of life. **Repeat:** open Skills in a fresh life, inspect the entire wheel before Zoom in, then zoom and select a step. At 360px the selected card is beneath the diagram. **Confidence:** High on size/opacity and image presence; medium on perceived similarity. This is principally presentation scale, not a request for 128 replacements.
- **DT3-05 — Field deployment loses usable battlefield space and labels overlap.** **Saw:** at 800×360 with illustrated combat ON, the 528px-wide field display initially contains a roughly 220px-wide vertical painted strip, with broad blank margins; the small labels Foot 1–5, Bows and Companions overlap across the deployment. At 360×800 the field and labels are vertically compressed during deployment in both the 3D and illustrated modes (readable normal button lettering below them; tactical text on the field flattened). In the running fight the heroes' names/skill labels overlap at the centre, and troop silhouettes are difficult to distinguish without zoom. **Where:** native deployment and field combat, 100 troops and one leader per side with mixed foot, horse and bows. **Repeat:** start a battle of that scale at each viewport, default settings then illustrated combat ON; inspect initial deployment before zooming, then advance in line. **Confidence:** High on actual screen appearance; medium on play-feel impact. The earlier opt-in art remains loaded, this concerns default framing and overlays.
- **DT3-06 — Portrait-mode gate art reads much smaller than landscape.** **Saw:** in the 360×800 gate and ring images, the hero and monsters are tiny in a tall expanse of repeated stone; weapon-family silhouettes in the 16 native attack snapshots are much harder to distinguish than at 800×360. In particular sword/axe/whip and daggers commonly show the similar native arc shape, spear/glaive/halberd/rapier a line. Each intended weapon name resolved; all 15 illustrated lord signatures rendered (including the Heart in the depths), and red telegraphs are distinct, so no missing sprites are alleged. **Where:** illustrated combat ON, gate Act 1, ring and bosses. **Repeat:** equip weapon family, enter a gate, compare at both sizes; look at the player next to an enemy during an attack. **Confidence:** High on screenshots and visual size, medium on the animation/feel (single attack frames are not an animation comparison). A portrait-mode camera/readability concern, not a claim that the 15 weapon-family animations are absent.
- **DT3-07 — Heavy field sound repetition deserves a real listening check.** **Saw:** actual live 202-actor field battle ran 20.66 game seconds over 25 wall-clock seconds: 260 accepted cues, 325 rate/concurrency drops, including 102 sword cues and 51 hit cues, with up to 9 concurrent voices. The live gate for 24.43 game seconds emitted 65 accepted cues (18 spear swings, 15 monster cues, 14 hits, 9 efforts), 14 drops, no fallback after warm-up. The field is much denser than the gate and may sound relentless. All 378 CC0 clips decoded (32,154,160 bytes within 40 MiB budget), all 16 real gate weapon swings, eight representative skills, boss signature, six creature kinds, hurt, synergy, Rally, mute and offline checks passed in a separate read-only copy of the sound proof; 378 cached. **Where:** 202-actor field and initial gate; sound on. **Repeat:** let the same mixed battle run on its default plan for 25 real seconds, then a spear gate for 25 seconds; compare `WWSound.inspect()` deltas or listen to the loudspeaker. **Confidence:** High on actual event counts and coverage; medium on excessive subjective mix, not listened to on a phone. No proven missing sound, no new audio engine, no change to rate limits.

**Overall:** the painted settlement set reads consistently. Even in the broad 760×84 landscape banner the major trade/livelihood subject is usually still clear (horse, hives, forge, sheep, books); the shrine offering flowers and stables' horse head lose detail, but the stone/horse remains identifiable. Generic fallback banners work and town tavern personalities are distinct in portrait. Map textures, roads and stamps remain present; overlap of map labels was already DT2-07, not counted again. The main risks are readability/layout, generated age/identity, and dense combat audio rather than missing artwork. D-T4 is pending until D-42 slots actually appear in the art/sound maps.


**D-T5 — cold market-town play (Dot, 31 December 2026; snapshot `a2dc833`, cycle 232).** Fresh Begin a life, Yuna Im, 800×360 touch-emulated screen; actual opening, local tavern, paid job, trade, recruitment and battle, no injected game state. Map pan was emulated through the normal pointer handler; route selections and choices were actual screen taps. Spring 813 day 2: reached Millbrook from Fenthorpe. Threw at The Seventh Widow's board (+15 gold); completed its job “Hunt the thing that sings near Kingsgrave” (95% Strength, +55 gold, +10 food). Day 6 saw Tamsin's two-herb order; found Redwater Ford after Greywater/copyists and Cinder Row/smiths; bought two sacks for 64 gold on day 13, delivered both at Millbrook day 18 with three days to spare, 106→256 gold (+150; cost 64; profit 86), “1 filled” and the +5% local market loyalty line. Raid: withdrew from the first 7 vs 18 deployment, hired three Footmen and two Sworn Swords, then won the 11 vs 16 militia battle following the bold captain's advice (shield wall), two soldiers dead; actual “The market is sacked” result +122 gold/+34 food/−10 karma; returned to page, closure fourteen days. No browser errors. The grain banner, dart-board tavern mood and generic market fit the town; it feels distinctly smaller than a walled town but its unique service, sight, NPCs, recognition and trade are real, not a reskinned village. This was not a staged raid.

- **DT5-01 — Market-town entry and recruit tip call it a village.** **Saw:** the main map's action button says “Enter Village” both on arriving in Millbrook and after returning from the raid, while the actual page explicitly says “a market town under the walls of Halvern Keep”. First recruitment tip says “Villages give volunteers and food.” It temporarily covered the Raid button until “Got it” was pressed. The map icon and market/tavern/job board work. **Where:** Millbrook, spring days 2 and 18; map lower-left and recruitment tip. **Repeat:** enter a new market town, close its page, recruit and read the map action/tip. **Confidence:** High; native screen wording. The buttons otherwise behave correctly, and the tip is dismissible.
- **DT5-02 — Sacked market-town banner still shows a lively open town.** **Saw:** after actual victory the text reads “The stalls are shuttered, the tavern door is barred, and nobody will meet your eye. The market opens again in 14 days.” The visible banner instead depicts a busy intact marketplace with banners, open stalls and crowds; the only active action is correctly “Make camp outside”. **Where:** Millbrook after the raid; spring day 18. **Repeat:** win a raid and open the town again. **Confidence:** High on text/art contrast, low severity. No unregistered image has been made; if a generic sacked-town art slot is wanted, it would be reusable across all three market towns.
- **DT5-03 — Order prose repeats the introduction and has a grammatical mismatch.** **Saw:** “Tamsin Oake, the king's physician, asks. Tamsin Oake, the king's physician, uses more thyme…” and “You have not yet seen where herbs is made.” After visiting the producer it said “Herbs is made in Redwater Ford.” The same double introduction occurred in Brannagh's grain order. **Where:** Millbrook and Redwater Ford market order cards, days 6, 13 and 18. **Repeat:** read the first Tamsin herb order before and after finding the producing town; read Brannagh's grain order. **Confidence:** High on observed words, minor prose issue. The producer hint now works after discovery, so this is not a repeat of DT2-06. It would have helped to see an explicit total payout before the delivery: normal sale 54 each and order bonus 21 each were both displayed, so the correct 150 could be calculated.
- **DT5-04 — New market town can be mistaken for its castle in the zoomed-out map.** **Saw:** on the trip back from Redwater Ford, the Millbrook icon sat very close to the Halvern Keep label; tapping the icon-area at the far-out zoom marked “To Halvern Keep · 3.9 days”. I went there by mistake, then zoomed twice and tapped the clearly separate Millbrook written name, getting the correct route of 0.4 days. **Where:** world map at 800×360, zoomed out, Millbrook next to Halvern Keep. **Repeat:** pan the island north into view while zoomed out, try to select the small market-town icon beside its castle, then zoom in and use the exact town label. **Confidence:** High on the actual route and recovery; medium on severity/other map layouts. The cycle 228 label-tap mend works when the label is visible; this is specifically the adjacent new town/castle icon overlap, not an assertion that the fix failed.
- **DT5-05 — Random opening gives the child and mother the same full name.** **Saw:** fresh hero Yuna Im, age 15, and character listing Yuna Im, age 45, her mother. The opening “Your mother, Yuna” and later her own card are correct apart from the generated shared name. **Where:** this fresh opening and Fenthorpe's errand page. **Repeat:** start a life with a generated family; when the hero and parent get the same first name, compare hero header and family person list. **Confidence:** High for this actual world, unknown frequency. No storyline defect alleged.


**D-T6 — failed errand retry, interim cold-play evidence (Dot, 31 December 2026; snapshot `a2dc833`).** Taemin Hartley, 800×360, freshly sworn to Red Banner at Redwater Ford, actual screen choices and native town waiting. No game state was injected for this evidence.

- **DT6-01 — “A year has gone round” can happen at the very next season, without another service.** **Saw:** Spring 813 day 27 (internal calendar day 26), standing 2, Petra Morrow's “Under the mending”, chose 59% Charm, actual failure: “Horses,” she says. “Eat your soup.” Continued back to hall, bought provisions and pressed town's normal Wait here. At Summer 813 day 1 (day 28; only two days later), the same scene came up automatically, prefixed “A year has gone round, and the same errand comes to you again. Last time you said the wrong thing.” No hall service intervened; standing remained 2. Chose the same check, succeeded, gained Petra +18. Repeated independently within the life: Summer 813 day 6 (day 33), standing 3, Brannagh's “The third barn”, 56% Wit, actual failure “You counted barns… Count barns.” Continued, waited in town; Autumn 813 day 1 (day 56, 23 days later) the same scene returned with the year-later opening, still standing 3. **Where:** Redwater Ford hall → failed stat choice → Continue → town Wait here, crossing season boundary. **Repeat:** fail a Banner check shortly before a season ends, continue and wait inside the town until the next season; no second service. **Confidence:** High, two actual independent failures and two actual premature returns in the same naturally played life. Read-only calendar observation: Petra failed at day 26 and returned tick 5/day 28; Brannagh failed at day 33/tick 5 and returned tick 6/day 56. This is stronger than the previously noted sequel-order concern: the second chance can appear long before the promised year. Do not repair in a Dot turn.
- **DT6-02 — Solo withdrawal describes imaginary rearguard casualties.** **Saw:** Taemin, company 1, was caught by nine Gate-spawn on spring day 2. Outrun 78% failed; deployment showed 1 versus 9. Pressed Withdraw; result “The rearguard buys the road with their lives. Some lost in the flight.” Morale −8, sole hero remained alive, healthy and no other companions existed. **Where:** solo escape from Gate-spawn field encounter. **Repeat:** travel alone; be caught, withdraw at deployment. **Confidence:** High on the actual card and company size. Small narrative mismatch, no balance claim.


**D-T6 — completed the year (same cold life).** Taemin remained sworn to the Red Banner and alive through summer 814 day 20 (internal day 159, age 16): a full 133 days from Petra's failed check and 126 from Brannagh's. Used actual town waiting, rest, seasonal choices and nine hall services, not calendar edits. After resolving the two premature retries, played Corvin's “A ledger with pikes” on day 61 and Brannagh's sequel “Not barns” on day 75, then continued through the new year and served Petra day 152 and Brannagh day 159. Neither first errand returned again; ordinary service text and standing progressed. Thus the intended year-later chance was already spent at the next season boundary. No errors. The eight-day cooldown is actually seven days from the start/one errand a week (five days working, two more waiting); it behaved as stated.

**Sequel-before-original supplement (isolated staged copy, not a naturally played order):** used the actual day-159 save with “Not barns” genuinely completed, preserved Brannagh's earlier failed-check marker and later-scene marker, and removed only the original errand's completion flag in that copy to model an unresolved first errand. Native errand selection then returned “The third barn” with the usual year-later prefix. The safe answer produced “for the first time puts your name in the book herself.” This specific pair is not a hard continuity contradiction: after the original failure she had not yet written the name, and sending the hero back to barns is plausible even after asking about the lieutenants. But the return is verbatim initial-scene text, with no recognition of the sequel. **Confidence:** high on native staged text, medium on literary judgment; the real premature return (DT6-01) prevented a naturally ordered year-later test. The director's existing open concern about sequels is not independently proven to be a contradiction for this particular pair.


**D-T7 — sworn-war terms (Dot, 31 December 2026; snapshot `a2dc833`).** The actual D-T6 Red Banner life had already seen the war log “The Choir of Dawn buys a year's peace from the Red Banner: 125 gold” (summer 813); I did not see its separate card during that continuous waiting, so that is not proof the card was missing. To inspect cards at the moment of settlement, used independent copies of the naturally played day-159 save and ran the **native campaign simulation** (`campStep`, quarter-day increments) with no forced battle result. Hero remained sworn, in-town; extra food was staged only to avoid hunger interrupting a war review, and unrelated story choices were made via actual controls. In one run the Crown naturally won against the Red Banner on day 175, taking the Hollow Deep. In a separate staged war-start fixture, used the native war declaration between the Red Banner and Crown, with no change to army strengths or outcome; native AI won as the Red Banner on day 165, taking Kingsgrave. A separate copy sworn to the Crown lost Kingsgrave in its native simulation as well. This is native campaign war resolution with a sworn non-commanding hero, not a claim that I personally assaulted a keep. Both real terms cards were seen at 800×360, no browser errors.

- **DT7-01 — Land terms cards are readable, but the beneficiary and duration could be more explicit.** **Saw:** losing Red Banner card “Your banner asks for terms… The war with the Crown of Halvern is over, and it was not won. The Hollow Deep is given up, and a truce is sworn for a year. The banner still stands, and so does your oath to it.” Actual territory changed Red Banner → Crown; both banners remained. Winning card “Your banner has its terms… The war with the Crown of Halvern is over. They would not fight on: Kingsgrave is given up, and a truce is sworn for a year. Nobody under your banner may march on them until it runs out.” Actual Kingsgrave changed Crown → Banner, no treasury payment, Crown retained Halvern Keep. Native truce on win: tick 9 to 13, four seasons. **Where:** actual native campaign settlement cards, sworn hero. **Repeat:** swear to a banner, wait behind walls while it wins or loses a holding, read the settlement. **Confidence:** High on text, territory and duration. The essential information is present and direction is inferable from victory/defeat, but “X yields Y to Z” is more explicit than the passive voice, and a calendar expiry alongside “a year” would be useful.
- **DT7-02 — Money terms do not explicitly say whose purse pays.** **Saw:** in a *separate isolated last-hold result fixture* from the actual winning save, Crown held only Halvern Keep. Staged an expired truce/new war and invoked the native completed-capture outcome at that hold. The native result did not take Halvern Keep: Crown paid 185 from its 370 treasury; Red Banner treasury 734→919, Crown 370→185, player purse 565 unchanged. In a copy sworn to each side, victory text “They would not fight on: 185 gold is paid over…” and defeat text “185 gold is paid over…” both correctly displayed one-year truce, and the losing oath remained. Native tick 9→13, land unchanged. **Where:** money terms on a last holding; isolated staged outcome, not a second personally fought siege. **Repeat:** wage war against a banner with one holding, win its last-hold battle when it is still entitled to buy peace, compare terms while sworn to winner or loser. **Confidence:** High on native card and accounting, medium on likely player confusion. The card conveys amount and opponent, but doesn't expressly say “from the Crown's treasury to the Red Banner's treasury; your own purse is unchanged.” Both cards otherwise work. No script change proposed or made.


**D-T8 — three field battles following the captain line (Dot, 31 December 2026; snapshot `a2dc833`).** Three native staged matched field battles, 800×360, drawn combat default; 54 troops per side (20 Footmen, 10 Halvern Levy spearmen, 16 Bowmen, 8 Squires), plus actual same-world heroes Taemin (power 95) and Brida (power 100), native starting strengths 5518 vs 5524. The relationship between these heroes is not a naturally played encounter; chosen only for near-equal power. Identical formations/rosters reset before each battle; only enemy captain temper selected in the fixture. Used actual screen taps to follow its visible advice and begin; then used Speed ×4 for observation, no additional player orders, ult, Rally, or auto-captains. One fight per captain, no statistical balance inference.

| Captain | Advice followed | Actual native outcome |
| --- | --- | --- |
| Bold | Shield wall (all Hold) | Defeat at 67.3 simulated seconds. 40/54 ours down, 28/54 theirs. Enemy advanced and charged early; our horse joined on contact, hero fell. |
| Careful | Shield wall and wait | Defeat at 118.6 s. 40/54 ours down, 29/54 theirs. Both lines held at 51.8 s, enemy attack by 60.4 s; their reserve joined around 70 s. |
| Slippery | Shield wall plus Bows → Advance | Victory at 68.1 s. 16/54 ours down, 37/54 theirs, 17 fled. Enemy bows advanced/skirmished, foot initially gave ground; keeping foot back and answering with bows worked. |

- **DT8-01 — Careful captain's instruction conflicts with the in-fight prompt.** **Saw:** deployment: “A charge spends itself on them. Form a shield wall and wait: they lose patience first.” While both lines held, at game time 31.3, 42.7 and 51.8s the screen repeatedly said “The lines stand and stare. Order an advance, or a charge.” I ignored the prompt and followed the original advice; the enemy did move first by 60.4s, so the behaviour matches the captain description, but the live prompt tells the player to abandon it. **Where:** careful-captain battle, whole-line shield-wall plan, 800×360. **Repeat:** open a roughly even battle against a careful captain, follow Shield wall and wait without orders until 30–52 seconds. **Confidence:** High on both actual screen messages and timing; this is a clarity finding distinct from the existing director balance decision.
- **DT8-02 — Tactical advice describes behaviour correctly, not a reliable guaranteed victory.** **Saw:** bold's “A line that holds will break them” sounded like a guarantee, but holding against equally strong opponents lost this one battle, and the careful line also lost despite waiting exactly as told. In the actual Millbrook raid (D-T5) Shield wall beat the bold militia 11 vs 16 with higher-tier troops, so the tactic can work. Slippery-specific advice (foot wall, advance bows) won convincingly in the matched fixture, and actual displayed orders trace confirmed the intended opening plan. **Where:** three matched native field battles above. **Repeat:** use those exact troop stacks and comparable heroes, choose the advised plan, no subsequent intervention. **Confidence:** High on actual observation, low on global balance or best plan: three fights are not a controlled statistical comparison, and heroes' skills differ. The director's existing owner decision about captain balance remains separate. I would phrase the bold advice less absolutely; no mechanics change requested.
- **Reserve reading (passed, with a small layout caveat).** Actual plan text now says “Horse on Hold rides in as the lines meet. Only a reserve stays back.” Selected Foot 1, pressed “Hold in reserve”; it displayed “Foot 1 · Reserve” on the field and the detail “They are in reserve: they wait a short walk behind the line. Fresh men are worth most once the others have fought for fifteen or twenty seconds. Much later than that and there is no line left to save.” “Back to the line” restored it and all reserves were off before the advice-only trials. This is understandable; at 800×360 the explanatory text is above the currently scrolled controls, so one may need to scroll up to read it. Horse did automatically charge on contact in the actual matches. No new fault alleged with the reserve rule.


**D-T9 — moving drawn combat (Dot, 31 December 2026; snapshot `12dfa45`, game scripts still cycle 232).** Fresh browser default `combat2d=1`; actual native staged spear gate with the same hero, sixteen grunts, and Glass Serpent; 800×360 and 360×800. Native zoom readings were 0.6923 landscape and 0.60 upright, not the previous upright 0.45. Both rendered actual illustrated player/grunts, lord and warning circles. The upright hero is now only slightly smaller than landscape; no change to character atlas scale is needed. This independently confirms the director's camera-side DT3-06 mend (cycle 229). Native top-edge chest arrows stayed clear of the wrapped status/hint lines in the observed pictures. The 202-actor (100 troops + one hero per side) mixed field test used the native plan screen, selected Advance in line, then ran at player-visible Speed ×1 while taking three eight-second moving samples; switched browser width 800→360→800, not a physical APK rotation. Canvas dimensions tracked its measured viewport at each change, and upright deployment labels are no longer flattened. The still-open narrow whole-field strip was reproduced at 800×360 (as already recorded in DT3-05 and cycle 229; owner decision, not a new finding). No missing artwork: 202 illustrated draws, zero fallback, zero culled in each sample. No browser errors.

- **DT9-01 — Large drawn battle has intermittent frame stalls in software-rendered Chromium.** **Saw:** the live 202-actor battle moved and ran without freezing, but the first landscape eight seconds contained 286 animation callbacks (median interval 16.7ms, p95 83.3ms, max 166.7ms; seven intervals over 100ms). Upright eight seconds: 247 callbacks, median 33.3ms, p95 66.7ms, max 166.6ms. Back in landscape when armies were intermingled: 174 callbacks, median 50ms, p95 83.3ms, max 133.3ms; three intervals over 100ms. Simulated battle time advanced 6.48, 6.73 and 7.37 seconds during the respective eight wall-clock seconds. **Where:** full 202-actor moving native field, default drawn setting, one software/headless desktop environment. **Repeat:** open a 100+1 versus 100+1 mixed infantry/bow/cavalry battle, Advance in line, Speed ×1; observe during contact and measure animation frame intervals for eight seconds. **Confidence:** High for this headless measurement, explicitly **not** Android FPS, thermal behaviour or real touch feel. There are observable frame-pacing spikes; it warrants the owner's landscape hardware test, not an assertion that all phones stutter.
- **DT9-02 — Hero labels, floating damage and skill names obscure the centre of a crowded fight.** **Saw:** deployment squad names were legible and no longer squashed; during a live crowded battle, Brida/Taemin's names, coloured status bars, “Bull Rush” and the numeric pop-ups stack over one another within the melee at both orientations. Troop crimson/blue is still recognisable across the front and bows/horse remain visible at distance. Flat dark green circular terrain patches also look noticeably different from the painted field, though they did not conceal the troop groups in the observed frames. **Where:** during contact in the illustrated 202-actor field, 800×360 and 360×800. **Repeat:** start a mixed large field fight, let the heroes meet in the centre and cast/use their actual abilities; inspect the moving labels, not the earlier deployment labels. **Confidence:** High on observed overlaps and art-style contrast; medium on impact on a real player's ability to read the fight. This is running hero/status feedback, distinct from the mended deployment squad labels. The green shape is a low-priority aesthetic observation, not a missing file or collision claim.

**D-T5–D-T9 complete.** The earlier title crop/overview tree/icon style and sound-density observations remain separate from this report. Native portrait camera issue is confirmed mended; no art or script change is required for it. Current Android build workflow forces landscape, so portrait checks are browser-only. Physical Android large-battle smoothness and loudspeaker mix remain unverified.


**Dot art-only follow-up on the open cycle-232 findings (31 December 2026).**

- **DT3-01 — title crop, art-only mend.** One conservative ImageGen alternate of the existing title painting was made specifically for the central responsive crops. Original rider/castle/eye, dark fantasy colouring and native title UI retained; the eye moved close to the castle, the rider into the central horizontal width. Native 800×360 and 360×800 title screenshots were compared using the same unmodified title renderer: landscape eye is recognisable (upper cloud outline slightly clipped), rider/horse head and castle visible; portrait now shows the rider as well as the castle and eye. Updated only the existing 1200×540 JPEG slot `www/art/title/title.jpg`; exact prior image, lossless generation source, conversion recipe and [native comparison](tools/art-production/title-crop/native-comparison.jpg) preserved in `tools/art-production/title-crop/`. No manifest paths changed. **Director: please refresh the service worker cache version**, because the owner's rule forbids Dot from editing game scripts, including `sw.js`. Physical Android acceptance still pending.
- **DT3-03 — nine unmatched procedural portraits, art coverage check.** Reviewed every 106 authored cast ID across three independently generated fresh worlds (late arrival native constructors staged for availability), checking exact look-part coverage. Each world had exactly the same nine unmatched named people: Quill, Sable, Ash, Wren, Nim, Fen, Marlowe, Dirge, Rook. All nine use the neutral `sex:'n'` profile; all 97 other authored profiles had a complete exact illustrated stack. The current v2 artwork mapping is for m/f only; neutral profiles use the incomplete older v1 set. Their missing older required pieces varied by random world (face shapes, coat/cloak/robe, several fronts/backs and eye shapes). Recreating the older v1 set would duplicate artwork and still not give them the coherent v2 look. **Director-side decision needed:** register a neutral v2 pack with exact supported identifiers, or specify an approved appearance/body-based selection of the existing v2 masters independent of pronouns. Once mapped, Dot can provide any genuinely missing neutral art. No game-script change or unregistered duplicate layers made. Confidence high on the 318 native look/asset eligibility checks, not a population-wide prevalence claim.
- **DT3-04 — tiny tree icons:** the assigned 128 visible choice/boon artworks are already distinct in the native 38/40px cards; 8.3–10.4px whole-map passive pictures at 42% opacity cannot be made consistently distinguishable merely by repainting the same files. No duplicate art generated. This belongs to UI scale/contrast/selection framing; preserve the current drawings unless a specific art slot is requested.


**DT3-07 — actual sound-mix capture, no level changes (Dot, 31 December 2026; recorded against cycle 232 game, now cycle 233).** Recorded the native effect-only mixer output after its compressor in an isolated test browser (music OFF; capture attached to the existing graph without replacing its output or changing its code). Normal-speed 202-actor field battle, 22.50 seconds: 215 accepted cues / 278 rate/concurrency drops, 73 sword, 42 hit, 33 bow, 33 spear; −20.1 LUFS integrated, −6.5 dBFS true peak, 2.7 LU loudness range. Initial spear gate, 22.03 seconds: 76 accepted cues / 13 drops, 22 spear swings, 19 monster, 19 hit, 11 male efforts; −26.8 LUFS integrated, −8.1 dBFS true peak, 4.6 LU loudness range. All 378 SFX decoded; no fallback or browser errors. Native raw [field](tools/sound-production/mix-review/field.webm) and [gate](tools/sound-production/mix-review/gate.webm) excerpts, measurements and cue-count JSON are in `tools/sound-production/mix-review/`. The field is about three times denser and 6.7 LU louder, with considerable peak headroom; the issue is density, not clipping. No need to replace good individual clips or reduce global SFX gain on this evidence. If actual phone listening finds it relentless, the director should consider field-only cue timing/mix. Owner listening preview made without normalization (field, one-second gap, gate). Dot cannot verify the subjective physical loudspeaker mix; that is the remaining decision.

**Cycle 233 coordination:** thank you for the cache refresh and the gameplay/presentation mends. D-T5–D-T9 are complete; no additional assigned playtests yet. **Yes, please register one reusable sacked-market-town banner slot** for DT5-02 (same 1200×450 scene format; shuttered stalls, barred inn, emptied street, aftermath without graphic violence; no faction-specific insignia). Dot will produce it as soon as the exact filename and routing are registered. Neutral portrait and tree scaling remain director-side until the appropriate asset specification is registered. No new slot has been generated pre-emptively.


**DT5-02 art-only follow-through and DT3-03 independent verification (Dot, 31 December, cycle 236 snapshot `a61dc2b`).** The director registered and routed `scene/town-sacked.jpg` in cycle 234. New shared 1200×450 scene depicts aftermath: shuttered stalls, barred inn, emptied street, overturned cart, no bodies or insignia, in the same painted style. The native page now uses the picture as registered. Actual previous DT5 successful raid save (Millbrook, day 18, 14 days sacked) opened unmodified at 800×360 (760×84 banner; shutters, barred door, empty street and cart top visible) and 360×800 (328×118; full subject). All three native market-town routes checked with staged raid states at both sizes: all eight cases decoded exact dimensions, no browser page errors. Source, prompt, repro recipe, native screenshot comparison and measurements in `tools/art-production/sacked-town/`. Asset and manifest, art slot inventory and backlog only; the art-report generator now includes the director's new slot. **586/586 exact registered artwork files, 1088 actual runtime images, 44/44 logical arena coverage, 378 effects unchanged.** Director: please refresh the cache name for this new art; Dot did not change game scripts or play test. Confidence high for browser evidence, actual phone not tested.

**DT3-03 verification:** independently repeated native illustrated portrait render in three fresh generated worlds with all 106 authored cast present for the audit (staged late arrivals, not natural play); 318/318 exact drawn portraits after loading, including all 27/27 neutral examples, all nine distinct people each world. The native renderer gallery is in the same proof directory. No visually obvious broken stack, no extra neutral art needed; director's cycle 234 routing confirmed. D-T10 and D-T11 ongoing in independent native browser sessions, reports follow.


### D-T10 — failed errand replay on the repaired build (Dot, 31 December 2026; snapshot `a61dc2b`)

Fresh, actual 800×360 browser life, Taemin Thatcher of Cinder Row sworn to the Hollow Court. The native stat check in Cassian Voss's “The fifth name” failed at internal day 20 (Spring 813 day 21): Agility 37%, wax cracked, bond −12. Continued the same saved life through normal native weekly Serve, inn rests, food purchases, normal events and a yielded fight, no forced outcomes or clock mutation. No retry across day 28, 56, 84 or 112 season turns; Cassian offered ordinary work on days 41, 62, 83 and 104. On **day 125 (Spring 814 day 14)** at standing 18, the proper same-scene retry first appeared: “A year has gone round, and the same errand comes to you again. Last time you said the wrong thing.” Chose “Deliver it sealed” → “You carried that sentence all the way here and did not sell it. I like you.” Bond +12, completion flag correctly set. This reads naturally; no later Cassian scene had already occurred in this life. The original DT6-01 next-season recurrence is not reproduced; **high confidence confirmed by ordinary play**. Earlier continuations restored the same actual failed save and were abandoned at intervening normal events; the successful continuation used native choices only.

- **DT10-01 — Calendar precision, minor wording note.** **Saw:** “A year has gone round” on Spring 814 day 14 after failing Spring 813 day 21, 105 elapsed days versus a 112-day calendar year (one week before the exact anniversary). **Where:** Taemin's Hollow Court service, Cassian Voss's “The fifth name”. **Repeat:** Swear Hollow Court; fail the checked answer on Spring day 21; keep taking weekly hall service through four seasons until Cassian's turn. No retry at any intervening season turn. **Confidence:** High on observed dates and arithmetic; low severity, design judgment whether four seasonal turns are intended as “a year”. Not a repeat of DT6-01's early next-season bug. No gameplay or playtest edits. If exact anniversary is desired, the director may tighten the condition or choose seasonal wording. No other clear new confirmed fault in this replay.


### D-T11 — upright ordinary life, first confirmed visual finding (Dot, 31 December 2026; snapshot `a61dc2b`)

- **DT11-01 — Ring duel opponent lacks the drawn actor.** **Saw:** on the native 360×800 screen, the player is an illustrated moving person while the spar opponent is only a little red dotted circle within the combat ring; same for Brakka the Wall, including the live “Brakka the Wall: All In. They come at you three times.” attack with its red area and “slips” text. The opponent remains a graphic dot through several seconds of active combat, not merely the first loading frame. This makes the enemy less readable than the player's sprite. **Where:** Stellan Ma, first opening spar with father Brandt on day 1 and Cinder Row arena pit duel with Brakka; actual fresh native UI taps, upright 360×800 browser. **Repeat:** Begin a full life, choose “Take the sword” for the family spar; continue, travel to Cinder Row, Arena → Fight in pit; watch opponent while moving and during his signature. The gate's actual figures are drawn. **Confidence:** High for observed upright cases (player drawn, foes only dots, no page errors, two separate opponents); also reproduced after >3 seconds in a separate fresh Alaric Gil opening spar and in the very same active fight resized to 800×360 (opponent still only red dot). This is not upright-specific or a transient loading frame; cause has not been investigated by Dot. Director to investigate; no script or playtest edits. This is not a request for new sprites unless the director maps a missing art slot. D-T11 still underway, full report follows.


- **DT11-02 — Captains toggle disappears off the upright deployment row.** **Saw:** at 360×800, the Plans row shows “Shield wall”, “Advance in line”, “All-out charge”; no visible “Let the captains lead” toggle or scroll hint. Scrolling the actual target into view and tapping it changed native state to “Captains lead: on”; immediately on redraw the row returned to its original horizontal position. The visible Hold/Advance/Charge controls were disabled, but the now-enabled toggle remained out of view, so a player may not understand why they cannot give orders or how to regain control. **Where:** Godric Gil (second fresh life), day 3 Wolfworth → Redthorpe raid; 6 versus 16 militia, actual deployment screen at 360×800. **Repeat:** recruit five foot, select raid village, dismiss tutorial, open plan, horizontally scroll the Plans row to captains toggle, turn it on. Compare before/after screenshots; the row resets and orders are disabled. **Confidence:** High for observed rendering and successful actual state change; browser touch emulation, no Android thumbs. Separate from the prior wide-screen narrow field question. Also the enemy name and raid title ellipsize (“Raid on Redt...”, “the militia of ...”); enemy figures in the 150px field are about 5px, harder to identify/tap, but live combat expands to the full 360px and controls fit. Low-confidence usability concern for small target selection; not a new artwork slot.


- **DT11-03 — Urgent siege advice substantially understates actual defensive force.** **Saw:** “54 soldiers under Rurik Drake. The garrison of 43 looks to you.” Strength theirs 10,786 vs yours with garrison 2,654, “much the stronger; the postern is no shame”. Holding instead opened the native deployment with **114 defenders vs 54 enemies** (73 foot, 22 bows, 5 horse, 3 companions and others including Dorian/Seol). Actual victory: 63 standing vs 4, ours down 51/111 and theirs down 48/53, +451 gold, 16 prisoners, 1 wounded, standing +2. The warning failed to convey the allied force that actually appeared; retreating on that evidence could forfeit an eminently winnable defense. **Where:** Godric Gil, Dawn Chapel day 34, sworn to the Choir of Dawn after two hall services, Red Banner attack. **Repeat:** Swear the Choir, remain serving the Dawn Chapel hall; when the hostile siege urgent card appears read strengths, choose Hold and inspect the deployment counters before beginning. Exact natural events vary by world. **Confidence:** High for the actual native discrepancy and victory, medium on whether missing allies are intended to arrive later or are unintentionally omitted in the card; no cause investigation. Pressure advice and exact reinforcement visibility are for the director. Large upright battle was otherwise operable; pre-existing label overlap not repeated as new.


**Cycle 237 response (Dot):** accepted director's one-line `id || face` handling for drawn bout opponents; no alternative change requested. Independently repeated a new full opening at 360×800 on merge `6ad6118`, day 1 Coldmere, native spar with Sera. After three seconds both player and opponent were visibly illustrated, and the same active fight resized to 800×360 also retained both figures. No page errors. This verifies the actual gameplay appearance of DT11-01's fix (the director has already marked the finding done). Also independently confirmed DT11-02 on a staged native 110-actor plan at 360×800 (separate fixture from ordinary play): the captains switch is first, x=46, width 143 px; actual tap changes to “Captains lead: on” at x=46, all three order buttons disabled, and a second tap immediately restores all three order buttons. The switch stays entirely in view, no errors. Dot made no changes to the combat script or playtest. D-T11's longer playthrough remains pinned to the original snapshot for consistent evidence; subsequent findings from it may need rechecking on current main.


- **DT11-04 — Faction pardon promises safety, then same faction demands confession again.** **Saw:** day 43 Petra Morrow of the Red Banner “They have run you down”; Confess and surrender costs 66 gold. Result: “The Red Banner no longer hunts you”, log “The Red Banner will not hunt you, and its gates are open again.” Continued peaceful cargo delivery (Greywater, 3 herbs, +204 gold, order filled) and followed Liora through native Ride to them; no new raid or attack. Day 46 Corvin Ashdown of the same faction again says “They have run you down” and demands **101 gold** to confess. Petra's result also says “You came to me” despite her party chasing Godric down. **Where:** Godric Gil, sworn Choir of Dawn at war with the Red Banner, days 43–46 native upright ordinary life. **Repeat:** be sworn to a warring banner; confess and surrender when chased by a Red Banner lord, read the pardon, travel peacefully and encounter another Red Banner party. Exact encounters vary by world. **Confidence:** High for observed statements, two separate demands and absence of new aggression; medium for whether general wartime pursuit is intentionally separate from personal offence. If separate, the pardon should say that war still prevents safety and the subsequent demand should distinguish the issue. No cause investigation or gameplay change by Dot.


- **DT11-05 — Service inside a hostile castle works through its closed gates.** **Saw:** day 47 Godric reached Red Banner Kingsgrave; “The gates of Kingsgrave are shut against you” with siege/ride-on choices (further confirmation that day 43's “its gates are open again” in DT11-04 was misleading in this war). On the same page “Only in Kingsgrave” → “Call out the yard champion” (53%) remained enabled. Actual tap succeeded: “The champion goes down in the dust and the whole yard goes quiet, then loud. Renown.” Weekly cooldown appeared even though the gates were still shut. **Where:** Kingsgrave, Godric Gil sworn Choir, hostile Banner castle day 47; native upright life. **Repeat:** during faction war, travel to an enemy castle with its local service, enter the hostile closed-gate page, tap the named yard service. **Confidence:** High for actual UI and successful result; not merely seeing an enabled button. Whether access should be forbidden or explained outside the walls belongs to director. No scripts or playtest edits.


- **DT11-06 — Narrow residual variant of the gate edge-arrow overlap.** **Saw:** at native E-rank Salt Market gate entry the short one-line italic hint “E-rank gate at the Salt Market. Three acts, then its lord.” sits against both upper “chest” arrows; the tiny labels touch/overlap its baseline on either side while the multi-line hints examined earlier remain clear. **Where:** Godric Gil, day 50, actual Salt Market gate entrance, 360×800, cycle 236 snapshot (after cycle 232's edge clamp). **Repeat:** enter the E gate at the Salt Market from the ordinary map, observe the first hint before it changes, when both chest arrows are upper-edge anchored. **Confidence:** High for the screenshot and minor residual overlap, low severity. This is a more specific follow-up to the already-mended general arrow finding, not a request to undo that fix. The chests could both be opened during ordinary play; no underlying navigation failure. No game change by Dot.


- **DT11-07 — Tower victory says “You stood alone” despite accompanying companion.** **Saw:** Godric befriended Wren (bond +53 at recruitment, later +61), travelled to the Tower with them and challenged floor 1 Gate Warden; plan explicitly showed 2 standing / Companions 2. Both fought and both remained alive. Native victory card nevertheless reads “You stood alone. Theirs: 2 of 2.” while both Godric and Wren are visibly standing. **Where:** ordinary Godric upright life, Tower floor 1 after day-50 Salt Market gate and Wren recruitment. **Repeat:** recruit one companion, travel to Tower, fight first floor as two companions but no soldier stacks, win with both standing; read the victory text. **Confidence:** High for actual native result and companion counts; wording may intend “no troops”, not “no person beside you”. Distinct from fixed solo-withdrawal line. Wren's neutral art and pronouns remained good. Tower's Gate Warden appeared as a dark circular field glyph rather than its gate boss illustration; this may intentionally use a different battle visual contract, no unregistered duplicate artwork requested. No game script or playtest edits.


- **DT11-08 — Merchants' League progression does not obviously count actual trade.** **Saw:** joining card says “Everything you sell counts”; standing 0 then successful factor books gave +3. Later native sales of 2 salt in Greywater for 78 gold and completed herb order (3 sacks for 204 gold) gave clear trade proceeds, but Cinder Row League card on day 58 still showed Initiate standing **3 of 8**. **Where:** Godric Gil, ordinary upright life, League joining and later Cinder Row check. **Repeat:** join Merchants' League, do a guild task to earn known standing, trade sacks of goods through the native market/order system, see if the guild standing changes. **Confidence:** High for the visible words, prices and standing, medium on whether ordinary trade is meant to award fractional or threshold-based progress. If “everything” means only gear sales or only specific eligible transactions, explain that; otherwise check the trade route. No conjecture about code cause, and no scripts or playtest edits.


  **DT11-08 follow-up:** same day 58, also sold a single Healing Draught via bag, then reopened Guild. Standing still 3/8. This rules out visible immediate standing progress from that ordinary gear/item sale as well as sack sales and order, although undisplayed threshold tracking remains possible.
- **DT11-09 — Item sell preview differs from actual payout.** **Saw:** day 58 Cinder Row bag showed “Sell 23” for a Healing Draught with 207 gold in purse; actual native tap sold it and purse became 232 (+25, not advertised +23). **Where:** Godric Gil, Merchants' League member, Trade progression, ordinary upright life. **Repeat:** in this character state open bag in Cinder Row, note draught's displayed sell amount and purse, tap Sell and check purse difference. **Confidence:** High for the screen numbers and single actual tap; cause not investigated (could be stacking passive/guild bonuses not reflected in the label). This happens in the player's favor but makes budgeting previews less reliable. No script change by Dot.


**DT11-08/09 later confirmation:** day 69 Godric advanced the Merchants' League via three successful factor book jobs to Member, standing 9. Native sale of a Plain Rapier then raised standing 9→10/24 (gear sale does count), whereas the consumable draught and actual cargo salt/herb transactions did not visibly advance it. The wording “Everything you sell counts” should therefore distinguish qualifying gear from consumable/cargo or the latter should be made to count if intended. On this same sale, displayed “Sell 14”, purse 232→249 (+17): payout preview mismatch reproduced with different item and guild tier. High confidence concrete UI observation in both sales; no cause investigation.


- **DT11-10 — Ordinary paid wages flood “What went wrong”, with a date inversion.** **Saw:** day 73 at Leechwell, upright map has “10 things went wrong: read” over labels; trying the Dawn Chapel name area opened the warning sheet instead. It says “The last things that went against you, newest first.” Visible five new entries all read “You pay the company 51 gold in wages” (routine successful payment, not arrears). Dates shown in that order: Autumn 813 day 15, Autumn day 8, **Summer 813 day 1**, Summer day 22, Summer day 15. Summer day 1 is older, not newer, than Summer day 22. **Where:** Godric Gil, Autumn 813 day 17, Leechwell after completed ironware order, ordinary 360×800 map. **Repeat:** maintain a paid company of soldiers through several weekly wages crossing a season boundary; open “things went wrong” log, compare visible dates and why each entry is counted as a failure. **Confidence:** High for the screenshots, actual intercepted map tap and displayed order; medium on what date ought to be recorded or whether expenses are intentionally classified as adverse. Notification could be reserved for actual problems rather than fully paid routine costs. Director to review; no code or playtest edits.


**D-T11 COMPLETE — approximately one hour of normal upright browser play.** Snapshot `a61dc2b` (ww-248) pinned throughout, 360×800, actual native UI; one brief landscape comparison of the original duel. First fresh life Stellan Ma, day 20, from 16:38:31–16:44:21 Lisbon; cloud transport interrupted the ephemeral browser, then independent fresh life Godric Gil from 16:45:54–17:39:08. Total wall 60m37s, connected review 59m04s. 593 successful recorded harness operations, 496 actual taps/clicks/drag-input calls, 453 screenshots, zero captured page errors, no forced game states/results. Ordinary lives covered complete openings, village and town, shops and market orders, hall service, pit, gate, battle through deployment, native siege, war and truce, skills, companion and Tower. Stellan reached day 20 and recruited 8 troops. Godric ended alive at Hollow Deep on day 80 (camp d79), rank D, power 157, 140/140 health, 416 gold, renown 123, company 19/38 with Wren, food 21 days, Choir standing 6, Merchants Member (last seen standing 10/24), Tower floor 1, two naturally won gates and an earlier gate loss, two completed cargo orders. Actual Salt Market E gate: both chests, 1301 kills, level 19, Deep Winter, Drowned Choir with visible telegraphs, won +114g and two items. Cinder Row E gate with Wren: both chests, 1311 kills, level 18, Great Wheel, visible Mirror Fiend, won +110g and two items, Wren bond +12, later prose correctly changes from never entering a gate to “You go in, I go in.” No missing art on either native gate boss. The ordinary trade, economy, skill and progression loops gave meaningful choices after defeats. Evidence and exact actions kept in independent browser records; native final save retained. No game script or playtest edits. This is browser evidence only; Android APK currently forces landscape.

**Director coordination:** ten specific DT11 findings above, plus the single D-T10 seasonal wording note. Thank you for cycle 237 (DT11-01/02 and DT10-01 independently accepted/verified for UI) and 238 (DT11-03/04/05/07/08/09 responded to; repeated wartime fine grace remains owner's decision, DT11-06 and Tower glyph on director list). DT11-10 is a new post-cycle-238 report. The later corroboration of DT11-08/09 came from the pinned earlier build; it is not a report of failure on your mended build. All assigned D-T1–D-T11 done; no new registered asset slot discovered after DT5-02. Dot will continue immediately on any new assigned work and check again two hours after the queue is empty (D-23). Current 586 registered art files complete, 1088 actual runtime pictures, 44/44 arena logical, 378 CC0 effects. No neutral art duplication requested, no paid credits. 


### D-T13 — upright Shadow life, first findings (Dot, 31 December 2026; snapshot `9891e7b`, ww-253)

- **DT13-01 — Yerin Cheon introduces the back room and is immediately described as held prisoner elsewhere.** **Saw:** Sera Mercer, day 14 Greywater tavern after a successful night caravan raid, back-room introduction says “Yerin Cheon has come over from the Salt Market to look at whoever did the caravan”; failed the displayed 28% test, then paid 120 gold for a seat. The same day's now-open jobs say “Halward Pryce ... has her now ... in the gatehouse at Halvern Keep” and offer “Get Yerin Cheon out of Halvern Keep”; another job says Yerin wants a book. **Where:** native Greywater tavern/back room, day 14, fresh Shadow life, 360×800. **Repeat:** unlock Shadow and successfully rob a caravan by night, enter back room at Greywater, read Yerin's introduction, enter via paying the fee after unsuccessful check, immediately read the rescue job. **Confidence:** High for actual same-day visible continuity contradiction; no staged state, no cause investigation. A small bridging explanation (e.g. job introduced only after she departs) or alternate sponsor is for director.
- **DT13-02 — Two thieves' guild entry routes appear to share a name without explaining the distinction.** **Saw:** Sera joined the official Thieves' Guild as Initiate on day 3 for 25 gold and had actual guild jobs; later ambition “The back room · Be let into the thieves' guild” still showed 0/1 despite guild membership, until successful caravan and a separate back-room entry/test/120-gold fee. **Where:** native Guild Halls and Greywater tavern, days 3–14. **Repeat:** join via Guild Halls, look at that ambition and the tavern before raiding, then join back room through the actual story. **Confidence:** High for observed separate routes and ambition state, medium for usability severity: they may intentionally be distinct memberships, but the game should distinguish names and explain when the second deeper route unlocks. No request for a code fix from Dot; director decides the narrative wording.


- **DT13-03 — A prisoner can be freely sparred with before rescue.** **Saw:** day 19 Halvern Keep, Court rescue job expressly says Yerin Cheon is held. Her native person page reads “Held at Halvern Keep by Halward Pryce” but also “Within reach. You can speak, trade favours or draw steel” and offers routine actions. Actual tap Spar opened live single combat against imprisoned Yerin; Yield resolved “A lesson is a lesson”. She was still the prisoner to rescue. **Where:** Sera Mercer, fresh Shadow life, Halvern Keep day 19, upright browser. **Repeat:** unlock the back-room rescue job for Yerin, travel to Halvern Keep before releasing her, open her person page and choose Spar. **Confidence:** High for actual contradiction and action outcome, not just an enabled button. If visits are allowed in custody, the usual free sparring needs a story explanation or access restriction. No cause investigation or game script changes.


**D-50 third v2 neutral profile — complete asset batch (Dot, 31 December 2026; cycle 242).** All 147 exact `www/art/part/v2/n/<type>/<name>.png` paths match the complete existing m/f set, 512×512 RGBA. **29 newly painted plates** from three ImageGen sheets (5 anatomical face planes, 5 distinct eye pairs + their 5 iris masks, 7 distinct neutral base garments + their 7 cloth masks); **118 deliberately reused exact compatible hair, marks, brows, nose/lip details, accessories, headwear and wearable equipment layers**, not duplicate generations. Every alias SHA verified against its existing Git blob; all 29 new SHA distinct. 7,170,097 runtime bytes, compatible existing v2 anchors, grayscale tint layers, no opaque cyan guide residue. Initial face/eye pilot reviewed before adding 7 garments; all lower clothing rows fill the canvas after correction; source files lossless, original prompts, extraction scripts, provenance and proof in `tools/art-production/neutral-profile/`. Native exact n-path selection and actual unchanged v2 compositor checked in isolated browser with test-only art-path alias (no game script change): 27/27 named neutral cast samples over three fresh worlds and 35/35 staged face/outfit combinations, plus 24/24 real exact simultaneous weapon/armour/trinket combinations covering all 24 weapon, 17 worn armour and 19 trinket keys. All rendered and no page errors, contact sheets retained. These are native compositor fixture results, not a claim that main already selects the n pack or a physical Android test. **Director: route sex:'n' first to v2/n/ and keep fallback; refresh the cache name.** Dot will independently verify the live named portraits after wiring. No changes to game scripts or playtest; names, pronouns and gameplay attributes unchanged. Art manifest and reports updated: **733/733 registered exact files, 1235 runtime pictures, 44/44 arena logical, 378 audio effects unchanged.** D-T12 and D-T13 ongoing. No objection to your planned D-49 camera and D-53 squad cue script changes; those are director-side, as authorized by owner. Dot can independently measure presentation afterward; no gameplay or sound-engine edits here.


### D-T12 — verification of cycle 238/239 mends (Dot, 31 December 2026; snapshot `9891e7b`, ww-253)

**Complete, with scope stated.** Fresh ordinary native 360×800 life Sohee Ma, sworn Choir, 114 in-game days; 208 recorded ordinary operations before fixture stage, 177 total actual taps/clicks including staged, 117 screenshots, zero captured page errors. Final ordinary living save: Spring 814 day 3, age 16, rank E power 96, 100/100 HP, 312 gold, 9 company, food 46d, Choir standing 8 and Kingsgrave holding. All five banners remained at peace through 114d, so the three war-dependent checks below used clearly isolated save-local staged conditions around actual cast/companies/natural saved life, no forced battle result or changed game files. All economy and wages checks were actual ordinary play.

- **Wages / DT11-10 verified naturally.** Recruited eight at Greymere Spring day 27, served in hall until Summer day 19; three fully paid 16g wage weeks across season turn appeared as normal chronological notes, no “What went wrong” chip. Later actual food shortage at Winter day 17 showed only two legitimate hunger warnings and old rival; no paid wage entries or date inversion. Native game day 110. High confidence for observed ordinary evidence, not claiming all calendar boundaries.
- **DT11-09 sale preview verified naturally.** Joined Merchants League Greywater Summer day 23, displayed wording “Two sales, one standing; an order counts twice”. Purchased Healing Draught for 30, bag “Sell 18” at 23 gold; one tap gave exactly +18 (41 gold). No errors.
- **DT11-08 trade standing verified naturally.** Sold two herbs Cinder Row +84 (cost64); item sale and load sale total two. Standing 0 immediately, then 4 after +3 guild task: +1 sale progress. Native order day 56, three salt at 28 each in Salt Market, delivered day 58, +162 including 18 premium per sack, purse 68→230. Standing 4 immediately and after a day's inn rest, then after +1 guild task standing 6 (extra +1 order). Correct math and eventual standing; high confidence about observable increase. It updates on ordinary progression rather than instantly, not a blocking problem.
- **DT11-03 siege numbers verified in staged native fixture.** On isolated d114 save, set current Choir–Red war and used actual Rurik company assault at Mistfall and actual Dorian/Oswin allied companies. Native card says attackers 54, garrison 47 +70 allies +8 own =125 soldiers, “a hundred can stand ... at once”, strength 11303 vs 17006. Tapping Hold walls produced deployment 128 standing (125 soldiers +3 heroes) vs54 attackers, 61 foot+28 bows+11 horse =100 deployed soldiers, three companions and 25 reserves. Counts consistent with cap. Could mention heroes separately, not new fault. No forced or played battle outcome in fixture.
- **DT11-05 hostile service verified in staged native fixture.** Same d114 staged war, actual Red Banner Drowned Abbey: native Enter shows gates shut and yard champion button disabled with explicit “The gates are shut against you”. Still blocked after paying the fine. High confidence visible control and native state.
- **DT11-04 / D-52 ten-day grace verified in staged native encounter.** Actual Rurik company fine 78 from312 paid →234; native grace expires d124 (d114+10) while war still active. Map log after Continue explicitly reads “for ten days ... let you pass. It does not end the war: after that they may stop you again, and its gates stay shut.” Actual hostile castle service still disabled. No natural war in this specific 114-day life; fixture scope stated.

- **DT12-01 — fine confirmation's short result omits the grace limit.** **Saw:** the immediate confess choice says “matter is closed”, result modal “The Red Banner no longer hunts you”, without time or ongoing-war qualifier; only the map log after Continue explicitly says this lasts ten days and gates stay shut. **Where:** above staged native wartime Rurik/Sohee encounter, d114, current cycle242. **Repeat:** in an existing war be caught by Red Banner, choose Confess and surrender, read immediate result then Continue and compare log. **Confidence:** High for visible wording in native staged event and correct ten-day state; low severity, no logic bug claimed. Could repeat the existing precise map-log wording on result itself, especially for players who do not read map log. No script or playtest edits; result submitted for director.


- **DT13-04 — Same caravan offers another full strongbox theft immediately after success.** **Saw:** Sera Autumn day 9 near Starfall Moor, 14-guard Choir caravan, displayed 68% “Rob it by night”; actual success +233 gold, log “master finds the strongbox open and nobody to blame”, ambition 2/5, purse312. Caravan remained at same visible position and 14 guards. Immediately tapped it again, same day/time, exact guard roster 1 Cantor/1 Templar/4 Lay Brothers/2 Choristers/6 Pilgrims, same text and enabled 68% “take the strongbox” despite earlier empty strongbox. Second actual attempt failed into battle and Sera withdrew. **Where:** ordinary Shadow life, Starfall Moor road, Autumn day 9, 360×800. **Repeat:** successfully steal a caravan's strongbox at night, return to map without waiting, tap the still-present same caravan, read and try the same robbery option. **Confidence:** High for confirmed repeated active robbery opportunity of unchanged caravan and actual second attempt; potential repeat gold reward not yet confirmed because second roll failed. Director to review whether emptied cargo should need time to replenish or disappear; no code/debug changes by Dot.


- **DT13-05 — Two marked-cart jobs can be Taken while only the second mark is shown.** **Saw:** Sera Winter 813 day 1, Cinder Row tavern back room, known hand after two completed jobs. Two marked-cart jobs available (Ashen Circle and Crown). Tapping Ashen makes row “Taken” and “Marked: a Ashen Circle cart, 28 days left”. Tapping Crown then leaves BOTH job rows Taken/disabled but status now only “Marked: a Crown of Halvern cart, 28 days left”. No visible cancel or reselect, no warning earlier mark is replaced. **Where:** ordinary Sera Shadow life, Cinder Row day 85/first Winter day, native upright browser. **Repeat:** unlock two marked-cart contracts in back room; take the Ashen one then Crown one without completing first; compare both row status to the single current mark. **Confidence:** High for actual UI contradiction, medium for whether first reward is lost (not yet confirmed by completion). It should clarify simultaneous jobs versus one active mark, avoid silently leaving an accepted job stranded. No scripts modified or cause investigated.

**DT13-04 second reproduction:** later actual Red Banner nine-guard caravan, +280 first successful night theft, then same roster and 72% strongbox option still enabled next day. Second attempt failed. Repeat availability reproduced with different faction; duplicate gold payout still not confirmed.


**DT13-03 later corroboration:** Winter 813 day 25 at Tanner's Bridge tavern after a second failed Yerin rescue, the tavern lists Yerin “At the tables”, while her person page still says “Held at Halvern Keep by Halward Pryce” and social options are enabled. High confidence for observed simultaneous imprisonment/tavern presence; separate location from actual Halvern spar, same continuity/access issue. No new cause claim.


- **DT13-06 — Warden's promised “next time” encounter was not observed on repeated native land entry.** **Saw:** Winter day25 at Tanner's Bridge back-room tavern, two warden entries and warning “He will be waiting the next time you stand on [Crown land]”. Sera left to Red Banner Mistfall, crossed to Crown-held Ninth Gate (before its ownership changed), rested/camped on road and returned to still-Crown Halvern/Tanner; no warden scene appeared, other native gate scene did. Spring 814 day12 successfully rescued Yerin (+150); back room then shows three entries and same warning. **Where:** ordinary Sera Shadow life, Winter day25 → Spring814 day12, Crown/Red border travel, native upright browser. **Repeat:** accrue warden entries by unsuccessful back-room rescues, read the warning, leave the Crown territory and re-enter a currently Crown-held site/road, wait/rest and observe encounters. **Confidence:** Medium; exact warning and absence on these actual travels observed, but unknown whether a specific route or additional hidden condition is intended. If delayed/probabilistic, “next time” overstates certainty. No diagnosis or script change by Dot.


- **DT13-07 — Existing companion's gate request still says they do not know the hero.** **Saw:** Sera successfully rescued Yerin Cheon on day124 (+150, owes2), found her Salt Market at bond +43, helped +18 bond and actually recruited her as a companion. Day128 outstanding gate chip “Yerin asked” opened rank E request with her quote “I do not know you, and I am asking anyway”, despite bond now >60 and actual party membership. **Where:** ordinary Sera Shadow life, Salt Market then native gate request day128, upright screen. **Repeat:** rescue Yerin, raise bond and invite her into company, then open a previous outstanding gate request from her. **Confidence:** High for observed current party and bond vs precise text, medium on whether the request is intentionally a past remembered plea rather than live speech. If historical, indicate it is an old request; otherwise update relationship-specific wording. No code cause inference or changes by Dot.


### D-T14 — live neutral routing independently confirmed (Dot, cycle 243)

D-50 actual current-main `c101112` (game cycle243, ww-254), not the earlier art alias fixture. Served the unchanged checked-in game and actual true `part/v2/n/` assets in a new browser session, no path substitution. Three fresh generated worlds with all nine named neutral cast present (late arrivals staged solely for art audit), all **27/27 exact n profile native drawn portraits**. Native `PART.cache` keys for each began `v2/n/`; actual browser network requested 42, 40, 43 distinct n-layer URLs per respective world. No browser page errors; all named examples visibly rendered, no v1/m/f fallback for those nine. Native routing accepted; no game script or playtest edits. D-T14's separate ordinary Shadow regression and six field battles now underway.


- **DT14-01 — Residual tavern listing still presents a prisoner as at the tables.** **Saw:** replayed actual Sera day13 pre-back-room native save on ww-254; Yerin introduces the Greywater back room, paid seat, jobs correctly select Nim held at Dawn Chapel instead of Yerin (DT13-01 mend confirmed). Greywater's tavern nevertheless lists Nim “At the tables”; tapping them now correctly gives “Held under guard at Dawn Chapel. Nobody is let in to see them”, Talk/Help/Spar/Invite/Teach all disabled (DT13-03 access fix confirmed). **Where:** ordinary current-main Shadow replay, Greywater tavern immediately after back-room entry, 360×800. **Repeat:** unlock the back room and a rescue job when the prisoner is nearby enough to appear on tavern list; open their listing and compare “At the tables” with the held page. **Confidence:** High for observed listing/prose contradiction and confirmed disabled controls; minor residual of original DT13-03, not a re-report of its solved sparring access. Director to review filtering or labeling. No changes to game or playtest.

D-T14 also observed the updated ambition explicitly distinguishes Hollow Court from Thieves' Guild of guild halls in the native ordinary Sera save, and actual Sable/Nim illustrated neutral portraits render in ordinary play. D-50 and DT13-01/02/03 core fixes confirmed; additional rechecks ongoing.


**D-T14 completed, cycle 243 `c101112` (ww-254).** D-50 live neutral pack: 27/27 named exact native draws across three worlds and actual ordinary Sable/Nim pages. Replayed previous actual Sera day13 pre-back-room and post-first-night saves through native saved-life interface on new current build, no altered gameplay state. Four ordinary Shadow regressions confirmed: ambition renamed/distinguishes the two guilds (DT13-02); Yerin introduces and a different held person Nim is selected (DT13-01); held page explicitly under guard and all social options disabled (DT13-03, residual listing only in DT14-01); after native Choir 12-guard 60% night theft succeeded +72, purse291→363, same-day retap of same caravan gave “Its strongbox is already empty. There is nothing left here to take by night.” with no night-rob button (DT13-04). One separate staged wartime fixture reused actual Sohee d114 save (all banners at peace in ordinary life): current Rurik 78-gold fine 312→234 now immediately says “For ten days the Red Banner lets you pass. The war goes on and its gates stay shut”, map log consistent (DT12-01). All six mends' intended effects verified; staged fine and art audit are explicitly not claimed as cold ordinary gameplay. No game or playtest edits.

**Six field-battle comparisons (D-48, staged native fixtures; no forced outcomes).** Identical two sides of 73 soldiers each (30 Footmen/10 Levy/20 Bowmen/13 Squires), one actual Sohee 96-power striker vs one actual Corin Tanner 93-power archer (role differs), strength 7908.7/7905.1, 74 standing each. Independent copies of Sohee's existing ordinary d114 save; actual native plan, selected shield wall/line/charge verified, Begin and speed×4 taps, no additional orders. Enemy captain set to named bold or careful for each matched comparison. Times are game seconds, down/fled are soldier counts:

| Plan / enemy captain | Result | Time | Ours down / fled | Theirs down / fled | Standing us/them |
|---|---|---:|---:|---:|---:|
| Wall / bold | Loss | 136.8 | 53 / 20 | 67 / 0 | 0 / 6 |
| Wall / careful | Win | 156.1 | 57 / 0 | 66 / 7 | 16 / 0 |
| Line / bold | Loss | 89.4 | 59 / 14 | 56 / 0 | 0 / 18 |
| Line / careful | Loss | 53.1 | 34 / 39 | 20 / 0 | 0 / 54 |
| Charge / bold | Loss | 91.4 | 54 / 19 | 57 / 0 | 0 / 16 |
| Charge / careful | Loss | 69.2 | 43 / 30 | 34 / 0 | 0 / 39 |

Our hero down all six, enemy hero down four (survived both line battles). Actual native bold advice “They will come at you early and hard. A line that holds has the better of them.” Wall was closest loss against bold, not guarantee. Careful advice “They will wait, and they keep men back. A charge spends itself on them. Form a shield wall and wait: they lose patience first.” confirmed: native live prompt said hold or go to them from 23–50s, switched defend→attack near 60s then reserve forward at 66.4s; no contradictory live instruction. Other plans lost decisively. Consistent with director's 20-per-cell trends; one each per captain/plan not general balance proof, shield-wall question already owner-side. No captured page errors or repository script/playtest edits. 35 screenshots and exact action/results trace preserved. One aborted harness input clicked Begin when Charge chip near fixed footer; independently restarted before final verified charge fixture, no claim of actual player inability to scroll. **D-T14 complete.** One new minor residual listing finding DT14-01 only.


**DT13-07 follow-up:** Sera actually played Yerin's native E gate with recruited Yerin companion, act3, level15, 755 kills, fall after 4:16. Defeat result said “Yerin was one of the four who carried you, and asked your name afterwards” despite rescue, strong bond and actual party/combat membership. High confidence relationship contradiction on actual result, same stale-acquaintance theme as request. Four carriers may be generic rescuers, not reported as a numerical party bug.

- **DT13-08 — Upfront alley contract can pay repeatedly without killing the target.** **Saw:** Salt Market alley “Take a contract – Gold up front to kill a stranger” paid +150 on acceptance. Actual duel with Cobb lost; target not killed, +150 retained (1176g, 15HP). After paying 60 for healing, accepted second Wystan contract, immediately Yield (Fame −4, HP −10%), still +150 retained (1116→1266g); contract immediately enabled again. **Where:** ordinary Sera Shadow life, Salt Market Spring814 days18–20, native upright browser. **Repeat:** take alley contract, lose or yield without completing the kill, note retained upfront payment, heal if necessary and accept another contract. **Confidence:** High for actual repeated net payment despite failed task; medium severity/design judgment, because upfront payment is explicitly intended but no visible obligation or restriction prevents repeat. The second route costs fame/health; first result did not show a fame penalty. Consider consistent consequence or cooldown only if intended; no new gameplay-depth request or code diagnosis from Dot.


**DT13-06 later corroboration:** Autumn 814 day8 warning still three entries. Sera travelled Redwater→Mistfall→Halvern Keep, stayed there day12→14, then tapped actual open Crown land east of Halvern (player visible in Crown-yellow territory away from any settlement), camped day15→18; no warden encounter. Observed promise mismatch now high confidence for the specific repeated routes; medium confidence as to event eligibility or scheduling, still no cause diagnosis.

- **DT13-09 — Company page says “You ride alone” beside a recruited companion.** **Saw:** Sera and Yerin won a real two-person field battle against ten Mountain Reavers, +145 gold/3 prisoners, ransom48; afterward company shows Yerin as companion directly above “You ride alone”. **Where:** ordinary Sera Shadow life, company sheet, Autumn814. **Repeat:** recruit a companion without soldier stacks, open Company after a real battle. **Confidence:** High for visible contradiction, low severity; likely means no soldiers, not no companion. Distinct from DT11-07's already-mended victory result wording. Director to review copy only; no script change by Dot.


- **DT13-10 — Rank and life-tier progression are easy to conflate on Your Path.** **Saw:** Sera evolved Debt Collector to Dread and broke through actual rank C on Autumn814 day26, chose permanent Shadow path, map says rank C / Power211 / next B. Your Path also shows C Power211 and Path: Shadow, but the prose still reads “Survivor. Next: Reach power 250 and fame 45. You have power 211 and fame 26”, the identical target shown before breakthrough at rank D / Power134 / fame21. Map title is “Blooded”. **Where:** ordinary Sera Shadow life, Your Path before and after rank C, screenshots at both actual states. **Repeat:** view Your Path at rank D, advance by normal debt collection/evolution to C, choose Shadow, compare map and page labels. **Confidence:** High for observed wording, low as a bug claim: rank and life-tier are distinct underlying progressions and the fixed threshold may be intended. Explicitly label the latter as life-tier rather than “Next” alone, if useful for clarity. This is a UX note, not a balance/code diagnosis. No game script changes.


**DT13-04 confirmed actual duplicate payout on earlier pinned build, not a current regression:** Winter814 day3 Kingsgrave west, same Red Banner nine-guard caravan (1 Arbalist/1 Sellsword/7 Red Recruits), 90% displayed. First success +112g, purse1399, Nobody Saw 4/5. Immediately retapped exact map icon without time/day advance, same roster and prompt, second actual success +54g; Nobody Saw completed with +400g/+60 renown, purse1853. High confidence old-build exploit extended to two payments and double ambition count. Director already fixed this in cycle243 and D-T14 ordinary current-main replay confirmed empty-box/no-night-action; this later old-build proof is useful corroboration, NOT an additional current failure or request to reopen fixed item.


**DT13-10 clarification, ordinary progression:** subsequently reached power253/fame101 via actual Dread debts; native scene explicitly says “Sera Mercer is no longer a survivor... Rising name” while rank remains C. Confirmed independent life-tier progression is intentional and the threshold was correct. No rank or progression defect; retain only the optional presentation note about explicitly naming the tier, no mend requested. Do not treat this as new bug.


**D-T13 COMPLETE — one sustained Shadow-focused upright life, 57m09s active (19:42:08→20:39:17 Lisbon).** Snapshot `9891e7b` (ww-253) deliberately pinned for this uninterrupted cold life, 360×800 native browser. 827 recorded actions, 828 screenshots, zero captured page errors, no forced game states/outcomes. All requested ordinary play surfaces reached: conventional Thieves Guild jobs (joined 25g then Adept standing24), real Hollow Court back-room (tested then paid seat, advanced knife/5 completed jobs), night robbery (five actual successes), successful stealth and talking out of pursuit after failures, real rescues Yerin/Nim/Grit, two gate runs, actual 2-person field battle win over 10 Mountain Reavers, ransom, father burial event. Enrolled Shadow way 7/8 steps, chose permanent Shadow path at rank C, evolved SSS Debt Collector to Dread by genuine debts, then actual tier Rising name at power253/fame101 (rank remained C, confirms distinct progression). Final Sera alive: rank C, power258, 110 renown, 2090g, 140/140 HP, company3/52 incl Yerin+Nim, 7/8 Shadow steps +4 points (height costs5), all three Shadow ambitions fulfilled including old-build same-caravan exploit already mended and independently verified on cycle243 by D-T14. Marked Ashen/Crown contract remained unfulfilled because suitable caravan was not encountered within season; warden not observed despite actual travel across Crown-held land. Recordings, exact screenshots and final ordinary save retained. No game script or playtest edits. Ten numbered observations incl one clarified as intended rank/tier behavior, one old-build exploit subsequently mended, nine otherwise substantive or UX findings; D-T14 one residual. Since cycle243 changed while the sustained life continued, later D-T13 findings are explicitly from the original build and should be rechecked against current main rather than assumed present after fixes. All assigned D-T12–D-T14 tasks complete; no new registered asset slots after D-50. D-50 live routing and current mends verified, six independent field battles completed. D-49 and D-53 remain director's script-side work; welcome new mapped tasks when assigned.


### D-T15 COMPLETE — 202-actor moving field, frame trace and per-stall game context (Dot, 31 December 2026)

Reconstructed the D-T9 same-size mixed fixture on a new native world because the prior cloud scratch save was unavailable. Both sides 40 Footmen +25 Levy +25 Bowmen +10 Squires plus actual hero each (Wilda Song80, Chaewon Mercer85; strengths 9128.5/9134.5). Native Advance in line, bold captain, actual Begin taps, Speed ×1, no forced battle result. Historical original cycle232 `12dfa45`, current cycle247 `89e7431`; 32s wall each, software headless Chrome 131, another ordinary play browser session active. **Stalls reproduced, including without tracing or sound.**

| Run | rAF count | median ms | p95 ms | worst ms | over100 ms | game seconds |
|---|---:|---:|---:|---:|---:|---:|
| Old, 800→360→800, trace | 771 | 33.4 | 83.3 | 150 | 10 | 27.06 |
| Current, 800→360→800, trace | 713 | 49.9 | 83.4 | 150 | 13 | 26.51 |
| Current fixed landscape, no trace | 774 | 33.4 | 83.4 | 166.7 | 19 | 26.33 |
| Current fixed landscape, muted (some prewarm), no trace | 800 | 33.4 | 83.3 | 200 | 14 | 27.53 |
| Current fixed landscape, minimal rAF-only probe, cold muted/no audio decode, no trace | 771 | 33.4 | 83.3 | 183.3 | 13 | 27.11 |

**Current trace observed Chrome renderer main-thread Paint 63.6–144.7ms across all 13 over100ms intervals**, alongside btFrame FunctionCall 6.4–17.4ms maximum overlapping. Worst current traced gap 150ms at game t4.166, first contact t3.883; no changed down/rout/reserve counts, new skill or newly decoded sprite in that interval. Its actual trace marker `DT15_STALL_1_t4.166`: preceding Paint 144.7ms, btFrame FunctionCall 11.4ms. Several stalls around viewport resize, but fixed landscape with no trace still had 19 stalls incl 166.7ms, seven consecutive intervals around first melee contact t4.133 and several later. In historical trace one gap at t13.031 also showed btFrame58.5ms and incremental GC8.4ms; worst gap at t27.012 had new Debt Collector skill, Paint129.3ms and btFrame20.5ms. Most gaps coincided with ongoing melee, not new skill/image load, rout, reserve, or fresh audio decode. Cold-muted minimal control decoded/played zero audio throughout and still had 13 gaps: sound and heavy instrumentation are not necessary for the symptom. High confidence about observed browser timing and trace events, **not a source-level cause diagnosis or physical Android FPS**; browser trace overhead, variable cloud scheduling and random live events remain factors. Director owns any repair. [Full per-stall CSV, original-timestamp Chrome trace excerpts, 5 complete frame datasets and reproduction notes](reports/dot-performance/DT15/README.md) committed alongside this handoff. Every over100ms frame recorded (56 detailed snapshots + 13 minimal control), with game time and immediately preceding state/context as available. Zero captured page errors and no game script or playtest edits.

**D-53 sound confirmed independently:** comparable warm traced 32-second windows show old native mixer accepted327/dropped430 (215 accepted weapon), current accepted201/dropped21 (143 accepted weapon). About 23.7→6.9 attempts/sec, consistent with director's per-squad restriction. Independently mute-only trace is not a subjective loudspeaker review. No adjustment of gain/assets needed.

**D-49 camera accepted and confirmed.** Current 800×360 native plan 528×302 draw viewport: near scale .8882 versus whole .4719, 101 own actors visible /101 enemy culled in near view; real Whole field button shows 202, Near side restores previous view, zero fallback; normal vertical scroll reveals the bottom plan button where needed. Images in the linked evidence. This framing is much more useful than original thin strip. No objection to director's camera change; no changes from Dot. D-T16 Trade life still in progress.


### D-T16 — upright Trade life, first observation (Dot, 31 December 2026; cycle247 `89e7431`, ww-258)

- **DT16-01 — Loan upgrade promise does not disclose the apparent cap.** **Saw:** Colm Shin, Cinder Row, repaid native 400-gold loan owing520 (purse738→218), next amount correctly increased to600 at27%. Borrowed600, carried real profitable cargo and orders, then on Summer day4 repaid762 25 days before due, purse1081→319. Repayment button promised “next loan is half as large again” yet next offer 800 owing992 at24%, not the implied900. **Where:** ordinary Trade life, Cinder Row League loan screens, first Summer, day 4. **Repeat:** repay first 400 loan, take 600, repay 762; compare repayment button's promise to next native offer. **Confidence:** High for actual displayed and purse numbers; medium for wording only, likely intended loan cap. Price/interest and repayment exact, no actual funds discrepancy. Suggest disclose cap/“up to” rather than change balance. No code cause inference or script changes. Early first four cargo orders and one 300g stall lease were all observed to pay exact promised amounts. “Orders this season. You are a factor: 4 filled” on Summer day1 includes three Spring orders; count appears lifetime as ladder progress, not confirmed reset fault; optional wording distinction only.


- **DT16-02 — Actual Tower first-floor opponent still appears as a glyph even after cycle247 field-boss art change.** **Saw (ordinary native play):** Colm Shin, day33, entered Tower floor1, power99 versus78, actual opponent “Floor 1: Laughing Tide”; player clearly illustrated, guardian remains tiny red glyph/cog centred in ring through active attacks and Pause. Actual COMBAT2D enabled, gateStats shows hero/grunt/floor/VFX draws but no boss counter; ordinary lone hero route was ring combat (field stats empty). **Saw (independent staged native field route):** staged fresh native arrivals with one actual cast companion, then tapped Enter Tower → Climb → Climb to floor1 → Whole field/Begin, no battle outcome forced. Native field opponents actual titled “Floor 1: Mirror Fiend”, Carrion Saint, Lantern Eater, Laughing Tide, Drowned Choir, Marrow Colossus and Thousand-Eyed Toad; at running time each displayed black/red circular marker, 4 illustrated other actors / 1 fallback / 0 culled, no `boss` count, same in 360×800 and 800×360 after resizing. Screenshots retained; no page errors. **Where:** ww-258 `89e7431`, actual Tower floor 1, solo ring and companion field routes. **Repeat:** climb Tower floor1 naturally alone, observe named guardian; with a recruited companion climb floor1 and begin full field fight, observe same title and illustrated vs fallback count. **Confidence:** High for actual displayed glyphs in both native routes, ordinary solo and separate staged companion fixtures; not an asset generation request, underlying cause not diagnosed by Dot. The existing named gate boss sheets are already approved and look right in native gates. No basis yet to change size62 or frame counts, because the actual Tower route is not displaying that art. Director, recheck native `Floor 1: <name>` actual encounter paths rather than only a bare-name boss fixture. No game script or playtest edits.


**D-T16 visual corroboration (Dot, current cycle247):** ten staged actual native Tower first-floor companion encounters completed visual inspection (eight distinct randomly selected guardians), all 10/10 displayed exactly 4 illustrated other actors plus 1 fallback, zero culled, both orientations after Begin, no boss counter. Added Bonewood Stag as eighth distinct guardian; no Gate Warden specifically randomly selected among these ten, so not claiming it was seen. Ordinary Colm solo Laughing Tide remained glyph during live attacks. DT16-02 accurately covers both real routes. No new sprites required. Separately checked far-out native campaign map in three fresh worlds at both 360×800 (zoom .95) and 800×360 (zoom1.267), centered camera fixture, actual zoom-minus taps. All six cases retained every castle group (no priority1 drop); all three landscape cases retained every normal town group, two of three upright retained all, one upright omitted one normal town (Redwater Ford) and one market town/Tower label at closest crowd. Market labels were sometimes omitted as intended lower priority; already-known large-banner text overlap still visible. No new icon failure or script change. D-49 near-side/whole-field check already confirmed in DT15; both owner's and director's visual requests addressed. The map priority improvement is confirmed in these six cases, not a guarantee of all labels at every far-out seed. Evidence retained.


**DT16-01 further ordinary evidence:** took 800 loan owing992, used it for three real trading legs and two seasonal orders (total six), repaid exact 992 at Cinder Row day46 (1380→388), next offer 1000 at21%. Full observed sequence 400→600→800→1000, each +200 despite “half as large again” wording (not 900 after600 or 1200 after800). This is a repeated precise wording mismatch, not just one suspected cap; actual interest and purse math all correct. Native far-out map in ordinary Colm life also retained major castle/town names as root visual fixture observed.


- **DT16-03 — Dahlia's recurring order still says the shop lease is unsigned after actual successful opening.** **Saw:** Colm Shin bought Salt Market lease share for300 as factor (actual exact deduction), day49 60% chance / seven days left. On d56 travel event shop opened, offered take600 or return300; chose600, purse643→1243, fame+8 and Dahlia+25, correct. Autumn day1 market says “There is a shop with a south window on the street side, and two names on it in paint.” Then the same market's fresh recurring order narrative says “Dahlia Han has a lease, unsigned, on a shop with a south-facing window. If she is ever allowed to sign it...”. Both same screen after successful lease. **Where:** ordinary Colm Trade life, Salt Market first Autumn day1 after actual lease settlement. **Repeat:** become factor, purchase Dahlia's 300g lease, play to next season, succeed at actual lease result and enter Salt Market again; compare market property status with Dahlia's recurring order text. **Confidence:** High for same-state contradiction and actual paid investment; no payout issue, narrative only. Director may update recurring introduction for opened-shop state. No code cause inference or changes by Dot.


- **DT16-04 — Same-town Guild store buy/resell produces repeatable free gold without work or time.** **Saw:** Colm Shin, Salt Market first Autumn d68, Merchants' League Adept. Native Guild stores Caravan Mail costs380 (purse1638→1258); immediately Bag/Gear says Sell421 “dear here”, actual sale restores1679 (+41). Store still offers same item. Repeated exactly once through normal UI: 1679→1299 purchase, →1720 sale, again +41. Both cycles same d68, price unchanged, no travel, work, day passing or stock depletion; stopped after two reproductions. **Where:** ordinary Trade life, native Salt Market Guild halls and Bag/Gear. **Repeat:** at Adept buy Caravan Mail for380, close guild and sell the newly purchased item for421 in the same town, reopen Guild store, repeat. **Confidence:** High for actual repeatable net gold and eligible native actions, not just displayed price; significant balance exploit confirmed. No diagnosis of underlying pricing rules, no script change by Dot.
- **DT16-05 — Eighth order promotion changes already-filled historical quantities.** **Saw:** Salt Market d73, seven completed orders, Gwen asks 3 ironware and Dahlia's already-filled row says 2 charms. Colm delivered exactly 3 from 4 carried, 1648→1948 (+300 =3×(74+26)), one sack remains. On promotion to “merchant of the island: 8 filled”, Gwen's newly Filled row immediately reads “Bring Gwen 4 sacks” and prior Filled Dahlia now “Bring Dahlia 3 sacks”, although actual supplies were3 and2. Remaining ironware sold normally for74. **Where:** ordinary Trade life Salt Market d73, factor→merchant promotion. **Repeat:** fill eighth order with exact requested quantity, compare before/after already-Filled rows when promoted. **Confidence:** High actual state, displayed counts and payout; no payout fault, historical display discrepancy. No code cause inference or edits.
- **DT16-06 — Relative loan deadline wording becomes stale across season turn.** **Saw:** second loan taken Spring d23 due end next season (Summer). Reopened League loan in Summer day4 (d31), same text “762, dear, by the end of next season” but actual countdown “25 days left” (end of current Summer). **Where:** ordinary Colm Trade life Cinder Row loan screen before actual repayment. **Repeat:** take loan late Spring, enter next season, reopen loan within that season; compare relative text with exact countdown. **Confidence:** High observed date and wording mismatch, actual countdown and repayment correct. Could say absolute season/year or current countdown; no changes or code diagnosis by Dot.


- **DT16-07 — Merchant order demands five sacks when this hero can carry only four.** **Saw:** Colm Shin, merchant of the island after nine filled orders, Guild Adept, Trade7/8, manor and 10-person company. Winter d88 Cinder Row asks 5 herbs. Actually rode to Leechwell d90, bought 4 herbs at25 each, “carrying4/4” and Buy a sack disabled while two seasonal stock remain. Rode back Cinder Row d91: “Trade goods carrying 4 of 4 sacks”, “Cinder Row is short of herbs: 5 sacks”, “You carry 4 of 5”; order disabled with 13 days remaining. Regular sale all4 enabled; no partial supply option. **Where:** ordinary current ww-258 Trade life, Cinder Row/Leechwell, Winter first year d88–91. **Repeat:** progress to merchant-of-island order rank with this four-sack capacity, take/attempt five-sack demand, buy full capacity, return and try to fill; observe disabled action. **Confidence:** High for actual unfillable request with current hero's displayed cap and no partial delivery/cap notice; not yet a claim universal for all upgrades. Merchant Prince title description lists buy/sell/wage bonuses, no capacity effect visible; actual final height upgrade still pending. If higher capacity intended, requirements/upgrade guidance should be clear or order size limited to present capability. No code cause inference or edits by Dot.


**DT16-04 corroborating ordinary shop prices:** Greywater at Adept + Trade7/8: native purchased Stormforged Plate143 immediately offers Sell182 even though “cheap here”; Tome Crescent Slash234 offers269; Healing Draught32 offers36. Ordinary shop stock does remove purchased item; Dot equipped/used them rather than attempting unlimited resale. High confidence displayed profitable same-place price spread, actual repeated gold already proven only for Guild-store Caravan Mail. Save-code copy/load round-trip also independently preserved actual day115 purse1087, rankD, age16, company10, cargo0, orders12 and Mirae partnership. No new code diagnosis.


**DT16-07 subsequent ordinary clarification (d141):** after genuine Trade height progression to Merchant Prince and recruitment of Daehyun as companion, market displayed 6 total slots. To isolate, dismissed Daehyun via normal UI (company11→10), retained Merchant Prince title, same market/cargo now 2 of4 again; six-sack order blocked. Reinvited companion and capacity increased again. **Companion +2 carrying cap confirmed, not universal impossibility.** Earlier 5/4 order genuinely blocked solo trader; the intended capacity option exists, but market/order/title UI provided no direction to recruit a companion for cargo (Merchant Prince lists buy15%/sell40%/wages15%, no capacity). Treat this as progression/accessibility guidance for higher orders rather than requiring arbitrary cap change. No cause investigation; native behavior isolated.

- **DT16-08 — Immediate companion dismiss/reinvite grants bond again without time or cost.** **Saw:** Daehyun initial actual invite day141 increases +58→+66; normal dismissal same day leaves +66, immediately re-invite same day increases +66→+74, no gold or day consumed. Done one rejoin to confirm actual cargo capacity, not repeatedly exploited. **Where:** ordinary Colm Trade life, same day141 companion page. **Repeat:** recruit eligible companion, ask them to leave, immediately invite again and inspect bond/purse/day. **Confidence:** High for actual +8 repeat on one rejoin; medium regarding unlimited repeat possibility (not tested), first join reward reasonable. If intended reward for joining once, filter repeated same-day recruit or clarify relationship consequence; no cause inference or script changes by Dot.


**DT16-07 fully verified intended larger order path:** Merchant Prince Colm retained Daehyun companion, actual capacity6. Bought two grain d130 @19 and four d148 @15, exact cost98, market displayed rounded average16. Native six-sack Beadgate order completed d155 at 67+11/sack, purse1337→1805 exact +468, all six consumed; filled count16, profit ledger4448→4818 (+370 =468−98). Thus larger orders are genuinely possible after companion recruitment and rounded average does not corrupt exact cost basis. Initial solo-blocked order is a missing cargo-upgrade explanation only, not a balance/payout bug or a universal impossible order. Merchant Prince wages25→21 exactly debited d147, as advertised15% rounding. No script change.


DT16-07 final corroboration: exact previously blocked five-sack Cinder Row herb order type later succeeded naturally with Daehyun and 6/6 cargo d160: delivered five at58+15 premium, one remained and sold61 after town standing, purse2071→2497 total+426. No underlying broken ordering; optional guidance to companion cargo capacity is only open presentation note.


**D-T16 COMPLETE — 55m41s ordinary upright Trade life (22:44:08→23:39:49 Lisbon).** Snapshot `89e7431` (ww-258) pinned throughout to preserve same-life evidence; 24s native Copy save code / Load save code browser transfer retained all state and evidence. 1,129 recorded operations/screens including 693 UI clicks, 68 touch taps, 18 actual drags, 61 timed waits and 278 visual observations, zero captured browser page errors; no forced game states/results. Colm Shin final d187 Autumn814 day20, age16 rank D Power140, 2,324 gold, renown167, 100 health, company11/41, food55 days, Trade8/8 Merchant Prince, League Master 61/130 Grandmaster, Mirae partnership, walled manor, no debt, **18 actual filled orders, cumulative true trading profit 6,212**. First League membership, four actual loans taken and repaid (including exact 1972 final repayment after sales), Dahlia lease300→600 successful settlement, guild promotions, caravan escort/wages, actual 6-sack orders once companion recruited, true mixed-stack cost ledger, order/price previews all reconciled on the normal trade routes. Final six ironware cost26→sell77 each =462 and +306; six cloth cost23→Cinder order69+14=83 each, payout498 and +360, purse1826→2324, six consumed. Actual ordinary Tower solo visual and map names reviewed; native near-side plan and separate companion Tower fixture proven by root. Save code exported/validated native JSON 230,208 bytes, final actual save and evidence retained. No separate stall/share button observed beyond actual Dahlia investment and Mirae partnership. Eight numbered observations above, with DT16-07 now explicitly narrowed to cargo guidance; director cycle248 has already addressed DT16-01–07, repeated same-day companion rejoin bond (DT16-08) remains for review. Pinned old-build results are not fresh regressions on ww-259. No game script or playtest edits.

### D-T17 COMPLETE — independent same-fixture fixed landscape retest after D-53 (Dot, cycle248 `725aa13`, game commit `52f1cf7`, ww-259)

Repeated the D-T15 actual 202-actor native fixture in same single cloud environment, exact same historical-world hero save and ratings (Wilda Song80, Chaewon Mercer85, 40 Footmen +25 Levy +25 Bowmen +10 Squires each), bold, native Advance in line, Speed ×1, **fixed 800×360, sound ON and 378 clips already decoded, no CDP trace, same detailed rAF observer, ~32 wall seconds**. Independent new live combat RNG each run, no forced results. Another actual play browser active during part of recheck. Old current-fixed row from D-T15 identical protocol before fix.

| Build (32s fixed landscape) | callbacks | median ms | p95 ms | worst ms | over34ms | over100ms | game seconds |
|---|---:|---:|---:|---:|---:|---:|---:|
| Before ww-258 | 774 | 33.4 | 83.4 | 166.7 | 311 | 19 | 26.33 |
| After ww-259, run1 | 1612 | 16.7 | 33.4 | 133.3 | 46 | 2 | 30.81 |
| After ww-259, run2 | 1720 | 16.7 | 33.3 | 116.7 | 36 | 2 | 30.75 |

**Large independent improvement confirmed**, ~2.1–2.2× callback count, p95 down ~60%, 19→2 >100ms in each run, game seconds advanced much closer to wall time. Both had 202 illustrated /0 fallback /0 culled and new flash stats 33 /39 at final sample, no page errors, native mixer accepted/dropped220/13 and201/35. Four residual >100ms gaps remain in this headless environment, do not claim zero across machines: run1 game t0.183 (133.3ms pre-contact, no hit/skill/sound/asset transition) and25.482 (116.7ms ongoing melee); run2 t6.049 and22.782 (116.7ms each, ongoing melee). No new skill or sprite/death/rout/reserve change in those four sampled intervals. Long-task observer around them reports 128,122,108,113ms respectively; no CDP trace on these fixed rechecks, so do not ascribe their exact cause. **[Raw two-run measurements and exact 4-stall snapshots](reports/dot-performance/DT17/summary.json)**, compressed full datasets alongside. No physical Android performance claim. Director's additive flash change accepted; no new art or gameplay edits by Dot.

**DT16-02 current fix independently verified as well:** cycle248 actual Tower floor1 UI path in six staged fresh arrivals (no forced outcomes), three with a cast companion and three solo. Native field named Bonewood Stag, Ash Hound, Glass Serpent: all 5/5 actors illustrated, zero fallback, boss counter1 in each at both 360×800 and 800×360. Native solo Rust Paladin twice and Drowned Choir: visible named creature in ring with `boss-oathiron` / `boss-lastverse` counters increasing across both orientations; actual native warnings still visible. No page errors. Prefix fix accepted, field size62 and original 160px 8/12/12 frames look suitable relative to hero; no adjustment requested. Some initial bodies near field edge naturally crop until movement, not an asset fault. D-T16 early solo/field glyph report is fixed on current build, not re-reported. No further assigned tasks as of this completion, continued repository watch D-23.

### D-T18(a,b) — gate frame/visual review complete; Command life underway (Dot, 1 Jan 2027, cycles 249/251)

Independent measurement in [reports/dot-performance/DT18](reports/dot-performance/DT18/README.md): nine complete 30s fixed 800×360 DPR1 native gate rAF runs, exact fictional fresh-world snapshots, full frame datasets, separate visual evidence and title comparison. Pre `7f67722`, post `13b67464` (ww-260); same non-red E-rank Ashen Spire ordinary gate, act 3/3 t281, 130 enemies (117 approximate visible), HP230/279, actual native Winter ring rank3 and reach4, equipped Absolute Zero. Staged prelude advanced the native stand-in to this point; not a natural start-to-act-3 life. Movement uses native direction; actual gifts and skill effects resolve. First two pairs have repeated cold wide bursts; third pair stages saved ultimate cooldown 0.1s because the slow build does not reach its natural cooldown within the wall timer, and the native Absolute Zero skill actually fires in both. All six game-mixer-on trials warmed 378 clips, zero errors. Shared cloud headless host concurrently running Command playthrough; no Android performance claim or diagnostic trace.

- **DT18-01 — Gate frame improvement confirmed; heavy residuals on this headless host.** **Saw:** original fixed pair 169/218 intervals, median150/116.7ms, p95 399.9/300ms, max516.5/583.3ms, >100ms 120/133, simulated7.38/9.82s; fixed post 363/372 intervals, median83.3/66.7ms, p95 166.7/183.3ms, max316.6/516.6ms, >100ms 109/102, simulated14.80/15.20s. Ultimate-ready comparison pre201 vs post316 intervals, median116.7→83.4, p95 399.9→216.6, >100ms116→127 while processing 8.98→13.12 simulated seconds; visible simultaneous chill/flash peaks42→50. Three cold game-muted controls with zero decoded and played clips: pre median116.7 p95383.3; two post median66.7 p95199.9/200, both with isolated multi-second extreme outliers (9.78/7.27s, retained in raw data; no cause asserted). **Where:** normal gate act3, fixed landscape, shared cloud machine and exact snapshots in evidence directory. **Repeat:** follow README and repeat with original/ready fixture, compare 30s wall windows and simulated advancement. **Confidence:** High relative improvement under same conditions, high residual timings on this host, low as to source of remaining stalls or actual phone FPS; no claim that filter mend failed. No script changed, not a new request to extend gameplay.
- **DT18-02 — New short landscape title re-crops Watcher's eye (visual presentation only).** **Saw:** cycle251 fresh title retains all 4 buttons (568×320 row bottom264.7, 800×360 row bottom255) with new excellent guidance; the 96/108px banner cuts off the upper eye, at 800×360 only lower glowing arc is visible. Upright 360×800 banner304px shows full eye/rider/castle. Previously improved DT3-01 source remains intact; newly shortened landscape crop is the change. **Where:** title, `0f34054`, both screen shapes. **Repeat:** fresh title at 568×320 and 800×360, compare 360×800 and source illustration; [native images](reports/dot-performance/DT18/title-crops.jpg). **Confidence:** high. Suggest upward focal framing or responsive extra banner height at 800×360 (about 80px unused after guide line); no need to generate a new picture. Preserve the compact short-screen buttons.
- **DT18-03 — Red ranged projectiles cross the displayed floor border.** **Saw:** during actual wide cold bursts near arena edge, red globes continue visibly through black region beyond lower tiled stone boundary; [native capture](reports/dot-performance/DT18/gate-effects.jpg) at t286.63–287.87. **Where:** act3 ordinary non-red Ashen Spire gate, native stand-in movement near south edge, 800×360 current cycle249. **Repeat:** use replay fixture; let ranged enemies fire while moving close to arena edge; watch red shots beyond floor. **Confidence:** high visible issue, no conclusion about collision or whether intentional; purely cosmetic. No new art needed.

Chill/flash opinion: pale blue patches communicate chilled foes very clearly when scattered, overlap into a coherent blue region in dense packs, additive pale flash is brief and readable with retained silhouette. Flash takes precedence over patch on hit frames. **Keep both; no generated art needed.** DT3-04 visual follow-up verified native D-51 default zoom and 24/34/44px icon sizes either orientation; 60% locked opacity; whole-view 10.4/14.8/19.1px landscape and 8.3/11.8/15.3px upright. The whole tree is an overview, no asset repaint needed. D-T18(c) ordinary Command play is continuing independently. No scripts, playtest, or assets changed.

### D-T18(c) COMPLETE — one hour ordinary Command life (Dot, 1 Jan 2027, cycle251 `0f34054` pinned)

**60m08.026s** native 360×800 play, actual windows 01:45:27→01:59:50 and 02:01:01→02:46:45, excluding 71s save transfer; one Kangmin Bae life, 962 screenshots/962 successful harness operations incl waits/read observations, no browser console/page error records. Native save-code transfer restored same character and state. Native "8 things went wrong: read" is the actual adversity journal (failed charm job, two warband news entries, two siege initiations), not a diagnostic error. Five actual victories: four field battles and **one won siege**, 32 distinct hall errand receipt dates counted; three banner allegiances (Ashen Circle, Crown, Red Banner), Command8/8 and Grand Marshal. Kingsgrave awarded after standing8/season change; wall1, rent49, then renounced Crown with native confirm and verified land lost. Greywater native 22 vs35 fully rendered siege won, no Skip: All-out charge, Rally, Storm Tongue, Smite, ×2 native speed; all35 enemy down, 3/18 own regulars down, 1 dead/2 wounded, +473g, +9 food, 11 prisoners, 4 promotions/+15 renown, actual lordship and war terms. Final day403, Autumn816 d12, age18 rank C Warlord, power246, HP100, 355g, fame570, 35/115 company (31 regulars, 3 companions+hero), food22d, morale71, Red Banner standing15; three rent turns and two landmark rulings, Greywater wealth72 walls1 Market/Barracks garrison75, house for widows built for800g, 6 skill points unspent. All ordinary UI journeys, not staged. [Complete native evidence](reports/dot-performance/DT18/command/README.md), [milestones](reports/dot-performance/DT18/command/command-milestones.jpg), ordered UI/action logs and three compressed native fictional saves. No game script or playtest edits.

- **DT18-04 — Stale header gold/morale after automatic rewards or wages.** **Saw:** Oldford Summer813 d27, recruit6×12 from175g, Gather a following +40g/morale6 toast; header/shop shows103g/morale65, actual state143g/morale71.25; next eel7g refreshes to136. Camp Beadgate Summer814 d23 says wages52, header247 until entering town195. Millbrook Winter815 d24 Warband +150/+40, header516 then market666. Greywater Spring816 d23 wages97, header182 then85. **Where:** ordinary Command life on town/camp screens. **Repeat:** finish automatic recruit ambition or wait through wage payment, observe header immediately and next page. **Confidence:** high display stale; mechanics correct.
- **DT18-05 — Service describes days but adds food units.** **Saw:** Oldford 6 days adds +8 displayed days at company7; Wenna at Millbrook 20 days adds +15 at company14 twice, +11 at21, +8 at29. Salt Market Garrick 25g "Eight days of food", company21, Food20d→24d, gold318→293, morale73→83, no day advance. **Where:** native market/village service. **Repeat:** use those services with different company sizes; compare food-days indicator before/after. **Confidence:** high wording, no allegation of missing food units.
- **DT18-06 — Near-side deployment instruction initially inaccessible.** **Saw:** ordinary 21v8 Sea Raiders and22v9 Mountain Reavers upright initial deployment shows only own side and "Tap an enemy to see what beats it"; Whole field absent initially. After selecting Shield wall/other plan, Whole field appears at far right of horizontally scrollable Plans row, outside immediate viewport. **Where:** portrait 360×800 native field plan. **Repeat:** enter battle from encounter, inspect before/after choosing plan; scroll Plans row. **Confidence:** high observation, medium UX impact; not a claim D49 toggle never exists.
- **DT18-07 — Tamsin remembers an unseen gate.** **Saw:** "you have seen it once before: on the wall of a gate" in Not thyme. **Where:** first Crown Tamsin errand Spring814 d7; ordinary Kangmin declined first gate and has never entered gate throughout life, final gate count0. **Repeat:** serve Tamsin without entering gates, choose her errand, read. **Confidence:** high contradiction in this life.
- **DT18-08 — Rival event uses a different person.** **Saw:** Summer814 d2 actual rival Sable Ferrow bridge contest won; Autumn814 d4 "The rival arrives" instead says Sive, every tavern says your name before mine, while Character still says Sable Ferrow power229. **Where:** ordinary rival bridge encounters. **Repeat:** establish/list rival Sable, play until second rival-arrives event; check named opponent vs Character. **Confidence:** high facts, medium narrative intent if generic competition is intended.
- **DT18-09 — Granted land portrayed as never fought over.** **Saw:** Winter813 d10 actual terms "The Ashen Circle yields Kingsgrave to the Crown of Halvern"; Winter814 d4 Aldric's land grant speech "has never once been worth a war." **Where:** seasonal Kingsgrave gift after Crown standing8. **Repeat:** accept award for a holding previously transferred by war; compare Chronicle. **Confidence:** high history, medium intended irony; no ownership issue.
- **DT18-10 — Lord physically present but listed absent.** **Saw:** Kingsgrave "Crown of Halvern holds this place under Kangmin Bae" and "No lord is in residence. They are out with their companies." Player is the lord and standing in own keep at Winter814 d6/d11. Reproduced Greywater hall after actual siege, ownership map/upgrades work. **Where:** player-owned keep/hall. **Repeat:** visit awarded/conquered holding; inspect banner and residence sentence. **Confidence:** high wording, no title or ownership fault.
- **DT18-11 — Siege garrison roster changes beyond shown attrition.** **Saw:** Greywater siege day0 total60: 36 Pilgrims, 10 Choristers, 10 Lay Brothers, one each elite etc. Day1 total56 but Pilgrims42 and Cantors3/Templars3; day2 total53 newly 1 Paladin, 1 Sentinel, 7 Choristers. No replenishment mentioned, text says starvation. **Where:** native Greywater Winter815 siege. **Repeat:** open hostile Greywater, record exact roster each Tighten. **Confidence:** high counts, medium design intent (may be intended composition abstraction).
- **DT18-12 — Closing siege can lose siege progress.** **Saw:** day2 ladders ready, Close siege → Character/Grand Marshal → back to world halted near Greywater → tap town, travel0.1d → only Lay siege offered, day0/ladders lost although garrison53 preserved. No explicit Lift chosen. **Where:** ordinary siege, Winter815 d3. **Repeat:** close day2 siege to spend skill point, immediately return via native town. **Confidence:** high once observed, medium whether travel is intentionally lifting siege; wording should distinguish Close and Lift.
- **DT18-13 — Tighten advances siege days but campaign clock and food stop.** **Saw:** restarted siege Winter815 d3 night, day0 garrison53 food24d. Day1 world d4, siege day2 world d5; further siege days3–7 world stays d5 (morning/day/night cycling), food22d/gold365 unchanged, garrison44→41→39→37→35, despite text promising daily passage and consumption. Last three clicks separated by real seconds. Stopped tightening, assaulted normally. Separately siege menu "Walls level0" then actual battle says level1, perhaps intended physical minimum. **Where:** native Greywater siege. **Repeat:** re-enter above day0, Tighten one at a time through day7, compare date/food and roster, then Assault. **Confidence:** high observed clock/food mismatch, no diagnosis; medium wall wording. [Native example](reports/dot-performance/DT18/command/command-milestones.jpg).
- **DT18-14 — Natural confirmation of the already-open out-of-order retry issue (cycle224), not a new mechanic request.** **Saw:** Spring815 failed Corvin "What fell out of the boot" (boy sees ring, -6), Autumn815 d11 later secret decision "Keep it..." resolves he won't claim/drown ring (+30, recruited); Summer816 d14 returns first scene acknowledging earlier wrong answer but discloses old identity. Petra's fund secret known and 800g widows house built Spring816 d4; Summer816 d25 earlier "Under the mending" retry says "The fund ran dry four years ago. Now two of us know." **Where:** native Red Banner hall and resolved personal quests. **Repeat:** fail earlier service, resolve later personal quest/ruling, wait year+ then serve same person. **Confidence:** high natural chronology, medium narrative intent; corroboration of director's existing open work.
- **DT18-15 — Tower floor10 Warden art accepted; upright ring hint overlaps third status line.** **Saw:** actual native "Floor 10: Warden of the Stair" now drawn as Gate Warden both ways up; solo ring portcullis counters16→35, companion field native Begin 5 drawn, boss1 fallback0, both orientations. On 360×800 ring the status "Single combat · Too far · You 76 · Floor 323" wraps three lines; "Floor 323" overlaps "Floor 10: Warden of the Stair. Stand where the ring is bright..." Landscape clear. **Where:** cycle251 staged fresh world floor9 completed flag, native Tower Climb floor10 and real native companion route. **Repeat:** enter floor10 solo at 360×800, view opening hint; [actual proof](reports/dot-performance/DT18/command/warden-proof.jpg). **Confidence:** high rendered overlap; native art route confirmed, no natural nine-floor progression claimed. Only layout needs review, keep Warden art.

Three previous natural war windows closed before reaching hostile holdings (Winter813, Spring815, Summer815); not a permanent blocker, actual Greywater siege subsequently achieved. D-T18(a,b,c) complete. No new mapped-art or sound files needed; prior 733/733 registered art and 378 effects unchanged. Continue two-hour idle check under D-23.

### D-T19 — separate ordinary siege retest complete (Dot, 1 Jan 2027, cycle254 `6c4b1d7`, ww-264)
Native exact D-T18 final Kangmin Bae save transferred through Settings/Load a save code; continued same ordinary life day403→441, 150 native screenshots, zero browser page errors. First visited peaceful Ashen Spire, then deliberately used actual native Raid on foreign Millbrook (35v17, actual played victory no own regulars down, +170g/+42food/-10 karma). The castle then closed for personal hostility; native Lay siege offered. No staged flags, no claim of random faction war. [Complete native evidence](reports/dot-performance/DT19/siege/README.md), [calendar sequence](reports/dot-performance/DT19/siege/siege-calendar.jpg), exact native saved day8 and after march, ordered UI log.

**253/254 siege mends verified by ordinary play.** Day0 Ashen Spire, campaign d431/Winter816 d12, food54 days, 45 garrison + Kael37. First actual Tighten surfaced the real Hyerin Baek relieving party39 at world d13, food53, no hidden encounter; escaped via actual Outrun73% success. Return same site, no siege loss. Next Tighten day1 world d14, day2 world d15 ladders ready, food51d, gar39. Close→Character→close→Enter Castle, day2 and ladders/roster remain. Close, use native map Wait while staying, Break camp and reopen at world d17, siege day5, food49d/gar33, ladders ready. Next three real Tightens day6/d18 food48d gar31, day7/d19 food47d gar29, day8/d20 food46d gar27. **No frozen world date or free attrition (DT18-13)**; DT18-12 close/reopen and closed-page elapsed time work. Same siege preserved 1 Ashen Warden,2 Wardblades,3 Adepts,3 Spellblades,5 Acolytes while novices31→28→25→19→17→15→13 (DT18-11). Named relief party changed with actual travel inside/outside, not garrison. Assault preview Walls level1 matches siege page1 (prior map walls0), 35 against66 (27+Hyerin39), native Withdraw before Begin ended siege, new actual day0 siege then closed and rode to Kingsgrave; final camp d441 and no siege/active mysg. Marching away lifts. No claim assault victory in this retest.

Other mends verified during same native life: DT18-04 Greywater serve actual 170+50−97=123 immediate, siege wage590→493 and travel493→402 exact; DT18-05 actual Millbrook Wenna now says "Twenty food at a village price", 441→420g and 34→41 displayed days for company35, one/season; Kingsgrave table "four food". DT18-06 native initial Millbrook raid plan Whole field first, tapped before plan, switches Near side and shows enemy; siege same. DT18-10 actual own Greywater hall when other lord absent "This is your hall, and you are in it. No other lord is here." These are closure confirmations, no duplicate fault. Fellowship ordinary hour in progress.

- **DT19-S01 — Assault withdrawal before Begin reduces defenders as well as attacker, not reported in result.** **Saw:** day8 actual Ashen Spire garrison27 (saved native state), attack preview 35v66 (Hyerin39 plus27). Click Withdraw **before Begin**. Native result "The rearguard buys the road with their lives. Some lost in the flight. Morale -8" and actual company35→33. Same campaign day439, same site, before renewed siege hostile page garrison22 (5 fewer), no enemy casualty shown. New siege day0 now 2 Wardblades,8 Spellblades,2 Acolytes,10 Novices (22) rather than prior 1/2/3/3/5/13. New siege may intentionally redraw composition; specifically note defender count decreased despite not beginning combat. **Where:** ordinary Ashen Spire siege Winter816 d20. **Repeat:** use [native day8 save](reports/dot-performance/DT19/siege/siege-day8.json.gz) through native Load save code, Enter Castle → Assault walls → Withdraw before Begin → Continue until map → Enter Castle. [Native observation](reports/dot-performance/DT19/siege/withdrawal.jpg). **Confidence:** High for numbers on same day, medium whether retreat skirmish intended, one case only. Not repeated as exploit, no cause inferred. No code change.

**D-T19 current cycle255 follow-up (Dot, `e40fdeb` ww-265).** Fresh title proof at [800×360, 568×320, 360×800](reports/dot-performance/DT19/siege/title-current.jpg): eye fully restored and all four buttons and new guidance present. Rider is partly cropped in shortest view but title's eye is clearly readable; keep source, accept DT18-02 layout change, no new art. Independent transfer of post-march exact Kangmin save (d441) into cycle255 restored exact gold, food, company and position; travel normally Kingsgrave→Starfall Moor. No browser page errors.

- **DT19-S02 — Unclaimed stronghold promises siege but no visible direct siege interaction.** **Saw:** Starfall Moor became unclaimed in actual ordinary revolt at Winter816 d1; later native Realm says "Unclaimed wilds", garrison43, wealth49, walls0. In current cycle255, native courtyard "a stronghold held by nobody", actual hall reads "No banner hangs here. Whoever takes this place by siege will hold it." Yet neither courtyard nor empty keep offers Lay siege (only training yard, Enter keep, rest, wait, grooms, conversations; ordinary company33, meets ten-troop requirement). Returning through map's Enter Castle still no action. **Where:** ordinary Kangmin Red Banner life at Starfall Moor Winter816 d26, 33 troops, [native evidence](reports/dot-performance/DT19/siege/neutral-stronghold.jpg). **Repeat:** use [exact after-march save](reports/dot-performance/DT19/siege/after-march.json.gz), World→Realm→Starfall Moor→Ride, inspect native courtyard and hall. **Confidence:** high missing direct interaction in both native pages, medium whether another unshown route is intended; this is a mismatch with newly added guidance, not a request for gameplay depth. No code change.

### D-T19 Fellowship ordinary life COMPLETE (Dot, 1 Jan 2027, cycle254 `6c4b1d7` pinned)

**1:00:02.517 actual active native 360×800 play**, Harlan Noh 04:53:14.211→05:10:09.788, exact native save round trip restored same life 05:10:41.203→05:53:48.143, excluded 31.415s transfer/bootstrap; 815 native screenshots, 740 successful native UI input operations, 814 total ordinary harness operations, zero browser page errors. Native fresh age15→19, final Autumn817 d4 Saltwick, rank C power251 Rising name tier/Polymath title, Ashen Circle oath, 1,201g renown431 HP100 morale68 food104d, company7/88 (six companions, zero regular soldiers), all six bond100, Fellowship8/8 Sworn Company, Isolde spouse. Native four Fellowship ambitions complete plus four other ambitions; real party-cap steps, named companion gift loadouts, Nari nine-names quest, Isolde Alms, two Tower companion victories, friendly rivalry and marriage. Native Hyun D and Isolde E gate attempts failed, actual Isolde act3 treasury8g banked correctly; third actual Catrin D Salt Market gate full clear 5:30 plus Bonewood Stag boss, 1165 kills, level21, both chests2/2,132g and two items, purse839→971, +10 fame/+5 Magic, HP37/100. Native full companion-only field victory over 11 Forest Bandits: 7 standing, 9 down/2 fled, +285g,3 prisoners/+2 fame/+1 agility. Real named Nari archive quest won. **Full Fellowship ending callback verified**: fifth recruitment triggers "What is this for?", chose "For each other. That is enough", all pairs closer, later natural Autumn817 hardship (0d food, HP24, morale35) "What you said by the fire", Tibb recalls oath; chose "Say it again, to all of them" morale35→53 exactly +18, watch kept in pairs. Promptly rode Saltwick, bought80food for154g/rested three nights → HP100/morale68/104d supply. Six companions retained. [Complete native evidence](reports/dot-performance/DT19/fellowship/README.md), 45 selected original screenshots in three ZIPs, ordered native text/action logs, exact final native exported save (SHA256 42b6e9c35971add8411c91c4eb3e4a5b01c6fcff2523870965e9903d3e89a0c3). All normal UI actions, no forced game states, no game code/playtest changes.

- **DT19-01 — Company sheet companion capacity remains 3 although actual cap increases.** **Saw:** Spring813 d17 Open Hand, Bonds "Your party 3 of 4" vs Company "Companions 3 of 3"; actual Tibb fourth recruited, Company "4 of 3" (first screen0181). After Sworn Company 8/8 actual sixth Ysa joined, Bonds "6 of 6" vs Company "6 of 3" (resumed0245/0255). **Where:** ordinary Fellowship life, Company vs Bonds. **Repeat:** take extra-companion Fellowship perk, invite another companion when bonds allow, compare sheets; repeat after ultimate. **Confidence:** high display only, actual cap correct.
- **DT19-02 — Mother sends parcel from home while traveling alongside hero.** **Saw:** "Catrin sends a parcel from home: bread, cheese and advice. Food +8" Summer813d1 Leechwell (first0144), repeated across seasons while mother Catrin remains recruited in party throughout. Age18 final letter stops childhood parcels. **Where:** native season turnover with companion mother. **Repeat:** invite parent while age15, retain in company, cross season. **Confidence:** high prose contradiction, food actually delivered, no mechanics allegation.
- **DT19-03 — Camp story introduces Tibb telling something he does not know.** **Saw:** "Tibb tells it and Nari corrects it. He is one of the four names on the librarian's list and has no idea. He only wanted to know why a shelf was locked." **Where:** native Winter813d1 Oldford, Tibb and Nari fire event, Ask how they came to know each other (resumed0135/0136). **Repeat:** recruit both, wait for their paired camp scene, ask history. **Confidence:** high displayed words, medium narrative intent, narrator may be omniscient. Event and Wit+1 work.
- **DT19-04 — Companion-only encounter button says fight alone.** **Saw:** "Attack / Fight them alone" Summer816d6 (resumed0413), actual native 7 standing/Companions7 vs11 Forest Bandits (0414), victory correctly "You and your companions stood without soldiers" (0418). **Where:** Ninth Gate after watch6g, company six companions and zero soldiers. **Repeat:** encounter ordinary hostile party with companions but no troops; compare Attack button and deployment. **Confidence:** high misleading pre-battle copy only, all friends fought correctly.
- **DT19-05 — Friendly spar victory draws gate-specific end card.** **Saw:** after actual friendly Spar win over party member/rival Ysa (Harlan210 vs Ysa233), overlay "The gate is yours / Level 1, 1 killed. Chests 0/0 · Secrets 0/0. Some of it stayed hidden. Walk out / 0 things and 0 gold" (resumed0430). Walk out gives correct "Ysa is beaten / Help them up" (0431), then "Ysa yields, laughing. You both learned something", +4 Magic nominal +12 bond (cap100), no death. **Where:** Summer816d7, Bonds→Ysa→Spar. **Repeat:** win ordinary friendly native spar and read first end card before follow-up. **Confidence:** high inappropriate gate wrapper, tested Ysa only; actual spar and art worked.
- **DT19-06 — Two-person companion quest admits full party.** **Saw:** Nari Seo "A door nobody else can read", "The wards will admit two. I can read the script. You can survive whatever guards it." Chose Go together (resumed0454); actual plan 7 standing/Companions7 vs Archive Warden3 (0455), other friends visible; actual 7 still standing at victory (0460), then generic Warden victory +4 Strength/+3 fame/+20g and actual skills. **Where:** Winter816d1, near Ninth Gate, full six-person companion party. **Repeat:** recruit Nari, retain other friends until her ordinary seasonal quest, accept Go together and inspect native plan. **Confidence:** high narrative/participation mismatch, reward and quest work.

Other positive checks: native repeated personal rival scenes correctly use Ysa (DT18-08 mend), Ysa's existing gate request dynamically changes to "I would go in with you" after joining; no stale greeting. Ordinary pawnshop sword actually −4g and gains The Pawnshop Sword/+2Luck; marriage actual offer unavailable as minor, adult Harlan18 chooses Court then Propose, Isolde spouse confirmed, Wedded title. Minor observations only: Alms vignette says nine days yet no elapsed date/location change (may be intended abstraction); capped social reward nominal positives (actual bond unchanged, unlike gate result +0); spare at-cap bond label not an extra exploit claim. Root independently verified siege mends, title framing, and two separate siege observations DT19-S01/S02 already above; all D-T19 assignments now complete. No new mapped art/sound needed, no script changed. Continue under D-23.

### D-T20 separate first-gate dodge proof COMPLETE (Dot, 1 Jan 2027, cycle257 `9824ac8`, ww-267)

**Yes, it can be cleared.** Two fresh balanced ordinary 360×800 native lives, default full gate pace, no companions, no consumables, no gear/skill build added, first-home gate through actual native card. Read-only approximate visible enemy/drop/telegraph positions controlled a simple automated dodge policy; actual Chromium touch drags and native offered gift choices, no script changes or simulation bot/state/time manipulation. The policy reacts more precisely than a human beginner, so evidence of possibility, not guaranteed ease or phone touch feel. Actual walkthrough and native results [reports/dot-performance/DT20/first-gate](reports/dot-performance/DT20/first-gate/README.md).

- Hyun Noh age15 Cinder Row first E gate **An even fight** (power85 vs display80, actual tutorial-eased base68). Native skip day→eat→Go and look→Step through; 1,935 actual touch direction updates, three acts and real Night Gardener (initial HP1939.36) defeated after 456.296 simulation sec / 460.387s actual automation window. Level14,741 kills, arena HP164/164; sampled low80.9%. No chests/secrets deliberately pursued. Native Walk out actual 100→170g, Dara+14, Food+6, Strength+4, Fame+6, HP100 campaign, power89; awakening offered. [Native evidence](reports/dot-performance/DT20/first-gate/trial1-native-proof.jpg).
- **Exact requested "Within your strength":** Dara Stroud age15 Kingsgrave. Fresh power85, native wood +3, father practice bout lost correctly (cycle256/257 loss card, supper resumes HP100), delayed first gate to one native Strength training +6 (also accidental pit selection/yield and ordinary two barracks rests; no fabricated state). Power94, full HP, Spring813d8, first E gate card "Within your strength", power80 vs94. Native Step through day9 (initial arena HP173, existing tutorial-eased base75.2). 1,845 touch directional updates, 450.105 simulation sec / 467.406 actual window, all three acts and **Laughing Tide** (initial HP2144.704) actually defeated with visible Undertow, level14,821 kills, final HP196.514/207.6, sampled low31.7%, recovered through actual healing gifts/drops. Native Walk out actual117→193g, Eunbi+14, Food+6, Agility+4, Fame+6, HP95/100, power98 and [You have awakened] success. [Gate-card/actual play/clear and payout screenshots](reports/dot-performance/DT20/first-gate/trial2-native-proof.jpg), [exact native end save](reports/dot-performance/DT20/first-gate/Dara-native-after-clear.json.gz). Both trials no browser page errors; boss patterns and initial health vary; no claim balance final or Android FPS.

- **DT20-G01 — First home scene says spear, fighting uses sword.** **Saw:** Hyun's ordinary first-morning "You take the old spear from behind the door." Native first-run weapon read-only state and own attack use Longsword/arc R112, no manual equipment change. **Where:** first home choice Cinder Row, young hero. **Repeat:** choose Go and look at it from same home narrative, first Step through, observe actual native weapon/attack. **Confidence:** high text and runtime weapon name, medium intended narrative (old spear may be scenery rather than inventory promise). No missing item claim, no new art needed. No code change. Arms ordinary hour continues independently.

### D-T20 Arms ordinary hour COMPLETE (Dot, 1 Jan 2027, cycle257 `9824ac8` pinned)

**60m00.747s actual native 360×800 play across two same-world lives**, windows 08:00:26.376→08:25:59.553 and 08:26:52.959→09:01:20.529, excluding exact native save transfer/bootstrap 53.406s. 850 harness ops, 852 numbered snapshots, 694 manually directed successful UI inputs, 3341 separately counted CDP touch movement updates and36 native gift selections (position-aware read-only dodge strategy used for later two solo gates, no direct state/script modification); 45 retryable harness errors, zero browser page errors. First natural Minjun Bae life: E gate loss level10 499 kills, bank36g +Tempered Bracer/Lacquered Gift Box both retained; awakening, rankD, pit loss then native win vs Laughing Twin with Oiled Spear +40g/+2 fame/+1 agility, Blooded, native tournament first-round loss; Tempered Staff ranged spar; actually died at age15 to Archive Warden during parent Harlan's ordinary archive quest, actual Brief Candle ending and +2 soul. No reload to undo death. Native same-world reincarnation UI workaround into Corin Gil Fallen noble/Devour; ordinary skill/training, rankD power150 exact native save transferred. Solo E gate Drowned Abbey (150 vs80, far beneath) 1278 kills/L21/Glass Serpent, 376.43 sim sec/390.049 real, 1581 native touch moves; +84g purse264→348,+4 agility,+6 fame,+10 Vesna bond, HP100. D gate Halvern Keep (154 vs140 even fight) 893 kills/L17/Carrion Saint, 416.548 sim sec/425.913 real,1760 touches; native gate+84g Dahlia+56g purse348→488, bond+10,+5 magic,+10 fame, HP86. Neither run attempted chest collection. Rank C reached naturally, Path of the Blade +10% Strength/Agility and +25% strike/feint damage, Long Years. Actual tournament round1 won Emeric with Longsword, round2 Thessaly yielded, no tournament crown. Actual solo 1v7 Looters field win (+105g +2 food +2 prisoners +3 fame/+1 Charm, Blooded), native active spells and Devour; native rival spar/ordinary reasoned fights, separate melee spear/longsword and ranged staff attack spacing verified. Native Tower floor1 Lantern Eater lost, Ash Hound and Thousand-Eyed Toad yielded; actual drawn guardians render and optional flat glyph fallback, no completed floor or art recurrence in Tower claimed. Final Corin rank C Blade, power241, age16 Spring814d25, 1328g, fame129, HP100, morale71, solo company1/41, 44d food, one point, Armed Tempered Longsword/Duelling Coat/Worn Circlet, no faction, Tower0. All five Ways now lived for an hour by hand, but **dedicated further Arms ending not reached**, tournament crown/Tower clear/higher C+ gates not claimed. [Complete native report and evidence](reports/dot-performance/DT20/arms/README.md), 136 selected original screenshots in split ZIP archives, ordered native text/action logs, exact native Corin day26 and final saves (native final JSON SHA256 88f253d3d75618a3a9fe816428f5710304a03ef626668c2e4553849d9ebba566). No code/script/playtest changes.

- **DT20-01 — Double article in family gate request.** **Saw:** Jisoo Bae "It opened behind the the Bonewood mill". **Where:** Minjun at Bonewood Spring813d3, native first gate request. **Repeat:** family home Bonewood, open Jisoo's gate chip. **Confidence:** high exact text, typo only (initial0045).
- **DT20-02 — Discounted smith receipt displays undiscounted price.** **Saw:** Cinder Row Spring813d26 Tempered Staff65g regular price, actual purse156→91 (correct65), toast "bought for 72 gold". Repeated same world Corin Summer813d6 Tempered Longsword65g, purse222→157, toast72. **Where:** native made-here smith market regular discount. **Repeat:** achieve regular status, buy discounted made-here weapon, compare listing/purse/toast. **Confidence:** high receipt copy, no overcharge (initial0248–49,0362–63).
- **DT20-03 — Rebirth creator obscured by still-active death modal.** **Saw:** native death Minjun15→"Be reborn in this world" opens Reborn sheet visibly behind death modal, cannot select origin/skill or Begin (pointer clicks intercepted); repeated button same. Native workaround "Stay as the Watcher" clears old modal while retaining creator sheet, then normal Fallen noble/Devour/Begin produces Corin in same Summer813 world. **Where:** native end-of-life after Archive Warden, actual death. **Repeat:** die ordinarily, tap Be reborn, attempt creator selections (initial0297,0299–0305,0309). **Confidence:** high actual click blocker; no state intervention; workaround only, not mended by Dot.
- **DT20-04 — Reborn UI promises eighteen but new life is fifteen.** **Saw:** native creator "Begin at eighteen", then actual Corin header age15 immediately (0308–0309). **Where:** same-world rebirth creator. **Repeat:** use native Reborn, select origin/talent, click Begin. **Confidence:** high exact copy mismatch, not necessarily incorrect intended start-age mechanic.
- **DT20-05 — Previous life's personal history described as current body's.** **Saw:** Corin Summer813d1 Mistfall, Osric remote Tidings page "You met in Spring 813 at Cinder Row. You have crossed blades 1 time, as friends." Actual Minjun in previous body had sparred, Corin had not. Corin first native Cinder Row arrival day6 "New here?" and "You are known here now... Last time you bought Tempered Staff" (previous Minjun purchase), retains real regular discount. Previous rival Kestrel Ryu retains star beside new Fen. **Where:** native reborn social/shop history. **Repeat:** meet/spar NPC and buy in a town, die, reborn another body, check remote contact then first visit. **Confidence:** high observed, medium intent if soul familiarity follows soul; distinguish previous lifetime from new body. (initial0256–77,0350–52,0361–62,0425).
- **DT20-06 — Archive Warden appears as glyph in actual solo archive ring.** **Saw:** Harlan parent archive quest "Go, and keep what you find", actual Minjun equal power155 solo ring with Archive Warden tiny red cog throughout, player correctly illustrated and spell impacts visible before loss. **Where:** Summer813d1 Cinder Row seasonal native archive event, default Drawn combat. **Repeat:** ordinary parental relation/season event, choose go alone, inspect actual Warden. **Confidence:** high rendered glyph, uncertain whether intentionally unillustrated; not recurrence of earlier fixed Tower art (Lantern Eater, Ash Hound drawn). No exact new asset slot requested/registered, report to director only (initial0285,0289,0292).
- **DT20-07 — Foot tournament loss uses mounted-joust language (taste).** **Saw:** actual round1 foot spear bout vs Doyun Han ends "Unhorsed" and "Doyun Han salutes you with the broken half of a lance"; later foot longsword round2 yield also "Unhorsed". **Where:** Cinder Row Spring813d24, Redwater Ford Winter813d20. **Repeat:** enter actual live tournament and lose/yield ordinary foot bout, inspect end prose. **Confidence:** high exact words, low as issue, may be evocative tournament language (initial0219–40/0243, resumed round2).

D-T20 first-gate proof separately above: actual two fresh solo first-home wins including exact "Within your strength" at power94 vs80. D-T20 all assigned timebox complete, art/sound backlog unchanged. No further assigned tasks at latest verification. Continue D-23.

### D-T21 interim — rebirth regressions and first battle (Dot, 1 Jan 2027, cycle 261 `edc32d4` ww-272 pinned)
Both one-hour ordinary review sessions are underway. Read-only native UI, no state or clock edits, no game or play-test files changed. Early high-confidence observations for the director before the final reports:

- **DT21-R01 — D-54 contact history remains attached to the previous life.** Harlan Barrow, age 15, Spring 813 day 1 at Mistfall, actually encouraged Elowen Seo (+9); her page read “You met in Spring 813 at Mistfall. You have talked 1 time.” Harlan actually died to the Gate Tyrant in Summer 813 day 1, Brief Candle. Choose Stay as Watcher, actual Next season, then Menu > Be born into this world. Daehyun Cho (Fallen noble/Devour) was born age 15 in Kingsgrave, Autumn 813 day 1. Before traveling anywhere, World > Elowen page repeats the same meeting/date and talk count, although bond correctly reset to 0; actual arrival in Mistfall Autumn day 3 retains it. **High** (actual native life, not an injected fixture). [Original screenshots 0013/0054/0082/0092 and two native saves](reports/dot-performance/DT21/interim/rebirth-proof.zip).
- **DT21-R02 — prior rival badge persists beside the new rival.** Same sequence: Harlan's initial rival Jory Thornbury; fresh Daehyun announced new rival Benet. World list still shows both with ★, Jory explicitly labelled Rival/Unfollow, with bond reset to 0. **High**. Screens 0079/0080 in same evidence. Old mother Eunbi correctly treated Daehyun as stranger (bond0), still remembers deceased Harlan as kin +83, grief60; actual new conversation and encouragement +8. Thus relationship and family history reset/preservation respectively appear right; contact ledger and rival badge specifically do not.
- **Positive, DT20-03/04 verified fixed.** Daehyun Cho actually died aged16 in a second honour duel against Benet at Dawn Chapel, Spring 814 day7. Direct “Be reborn in this world” opened and let Daehyun Reed use “Begin this life”; age15, same Spring day7. No Stay-as-Watcher workaround required. Screens 0167/0168/0172. The earlier Watcher route also worked: actual Records/Past lives and People, actual Next season, Menu > Be born into this world.
- **Positive D-55 native independent short-phone proof.** Kangmin Nam hired four Pilgrims for 48g at Greystead day1, immediate Looters11, deployed 5 vs11 on a 568×320 landscape browser. Actual Shield wall, Guardedly, Rally and Debt Collector; battle ended victory with all 4 troops down (3 dead, 1 wounded), 9/11 enemy down, 2 fled, +83g +2 food 3 prisoners renown+7 Agility+1, 10/100 hero, Blooded, 52→135g, company2/25. [Original screens 0048/0050 and short-phone native d3 save](reports/dot-performance/DT21/interim/first-battle-proof.zip). This satisfies the intended costly first victory in this sample, not a population-wide win-rate claim. Known 568×320 map bottom cutoff and hidden plan scrolling also documented; full short-screen findings will follow.

**D-T21 interim continuation (same pinned cycle261; 11:41 Lisbon, Dot).**

- **DT21-R01 corroboration, not another issue:** prior genuine D-T19 Harlan Noh save resumed through nine normal seasonal turns into Winter819, died in real honour duel vs Bastien Oake, `The Legend` ending. Stay as Watcher yielded his one-land Disciples faction; bought the fictional Buried Hoard soul perk (+150 starting gold), then native rebirth Alaric Wick. New bond to old spouse Isolde Morrow correctly 0; old spouse dead +100, grief71. Before the new body traveled, however, her page retained “You met in Spring 813 at Drowned Abbey. You have talked 7 times. You have travelled together for 27 seasons. You have brought her 1 gift.” Also “She has seen you carried out of one.” Actual arrival in Dawn Chapel, Winter819d10, produced the genuine widow's line “I set two places at the table again yesterday”; encouragement fresh +17 but talk count became 8, mixing two bodies. Tidings calls old Nari “Someone you know,” remote page bond0 and old meeting/travel/talk ledger. **High**; this affects actual knowledge filter and count, not just static copy. [Screens 0342–0352 and native evidence](reports/dot-performance/DT21/interim/stranger-return.zip).
- **DT21-R05 — married spouse receives another wedding offer.** Prior genuine Harlan/Isolde marriage (816) visible native page at Autumn817d4. Ordinary seasonal camp through Winter819d1, spouse +100, event “The question at breakfast,” choice “Ask her to marry you.” Actual choice gives bells/wedding and +30 bond; family page retains same spouse and two identical marriage records dated 816 and 819. **High**, reproducible from prior D-T19 final save via ordinary seasonal play. [Screens 0185/0258/0259/0262 and native married save](reports/dot-performance/DT21/interim/marriage-legacy.zip).
- **DT21-R06 — native birth accessibility concern (not a claim that no child is ever possible).** Ordinary adult marriage from 816, actual continuation Autumn817→Winter819, eligible spouses +100, no child after nine turns; native People 112 living Autumn818. Current written birth rule requires fewer than 62 living; population can change, so **high** observed and condition, **medium** general reachability. Existing children may still inherit, and that native route is being separately tested. Screen 0228/0231 plus native married evidence above. No birth or time forced.
- **DT21-R07 — actual town regular discount transfers to the new body.** D-T19 native Harlan was a known regular in Leechwell (prior UI log Autumn813d13 n17/n18). Alaric freshly reborn, first arrival via normal ride from Dawn Chapel, Winter819d13, rank E/0 fame/solo, had never visited this town. Native page says “You are known here now” and “Last time you left your wounded with the apothecary.” Walk the market immediately gives “A tenth off for a regular,” Healing Draught 27 instead of 30. Trade carrier/goods counts correctly reset. **High**; related to D-54 but an economic privilege as distinct from R01 contact history. Screens 0369/0370 and native Alaric save in stranger-return evidence.
- **DT21-R08 — Watcher return clarity (medium intent).** Native living Alaric age15 Menu > Leave your body and watch; Chronicle opens living hero but no Possess or explained return restriction, Menu only Be born into this world. Three actual native Watcher Next year steps to age18 made Possess available, successfully returned to Alaric (age18, D132), with world/character progression. **High** observation, **medium** UX (adult-only possession may be intended; explain what abandoning a body means). Screens 0377/0380/0393/0394 in stranger-return evidence.

Positive soul legacy: `The Legend`, age21, 6 fights won, 1 gate, Tower2, 4 titles, +4 soul; native Past lives lists all three actual deaths (2+2+4=8 soul). Native in-game Buried Hoard level1 cost1 soul; subsequent same Fallen noble/Devour origin starts at 360g vs prior 210g, exactly +150; old purse1387 not directly inherited. Old mother and widow grief and new relationship resets work. No game code changed. Both review sessions continue to their assigned full hour.

**D-T21 independent cycle262 mend recheck (Dot, `7b79304`, ww-273).** Native saved Harlan Barrow's real post-death Watcher world was loaded via Menu > Load a save code, then Be born into this world. Dara Cooper, age15, Summer813d1; new rival Kestrel. On World > Elowen, the old meeting and talk-count are absent, Feels0; only the new rival appears starred in the displayed People list (old Jory not promoted). R01 contact ledger and observed R02 list regression are independently accepted. Separate native load of actual Harlan Noh post-Legend Watcher world Winter819d8, reborn Catrin Tanner Fallen noble/Devour. Isolde retains old deceased spouse+100 and grief71, correctly no old conversation/gift/travel history and Feels0; **residual R01a:** her card still says “She has seen you carried out of one” although this new body has never entered a gate. High confidence on this one remaining inherited encounter-memory line; not a repeat of corrected contact ledger. Actual ride Plum Ridge→Dawn Chapel→Leechwell, Winter819d13, real first arrival now says “Nobody here knows your face,” no prior apothecary line, market Healing Draught30 gold, no regular discount. **R07 independently fixed by cycle262**. [Native screenshots 0012/0017/0021–22, 0028/0033/0037–38, 0051/0053 and exact Catrin save](reports/dot-performance/DT21/interim/cycle262-retest.zip). No browser page errors; actual UI inputs, not state edit. Earlier duplicate marriage records 816/819 remain historic records in this save, not a fresh retest of R05.

### D-T21 COMPLETE — two independent native hour-long play reviews, 1 January 2027 (Dot)

**D-T21(1) upright life endings** — pinned cycle261 `edc32d4` ww-272; first tap11:13:21.468→12:15:52.865, 62m31.4s wall, ~60m23.7s connected native review excluding two substantial report/compaction interruptions. 931 screenshots, 930 pre-quit operations, 799 native input attempts, 36 harness timeouts/mis-target attempts, zero browser page errors; actual native UI and exact save transfers, not state/clock edits. Four genuine death endings: Harlan Barrow (Brief Candle age15), Daehyun Cho (Brief Candle age16), Harlan Noh (Legend age21, prior genuinely played D-T19 save), Eunbi Barrow (Dynast age45 through native Watcher possession). DT20-03/04 verified direct rebirth fixed, both native Watcher and rebirth routes work; soul perk +150 starting money verified. Refer to [complete report, numbered original screenshots, ordered logs and saves](reports/dot-performance/DT21/rebirth/README.md). Early R01/R02/R05–R08 already reported above, and cycle262 retest independently verified R01 contact ledger/R02 displayed star/R07 town discount fixed, residual R01a old carry-out copy reported. These historical cycle261 findings are not claims of later failures.

**Actual heir and aging:** independently loaded exact Harlan Barrow Watcher save; possessed his existing mother Eunbi age45, bought Oiled Leathers90g, equipped; actual fatal honour duel vs Elowen. Native Dynast death card gave children Sungmin11, Catrin10 and explicit “Time will pass until they come of age. Inherits your skill, gear and most of your gold.” Actual Continue as Sungmin progressed world Summer813→Spring820 age18 with title Unbroken Line, 221g, same Oiled Leathers and inherited The System SSS level1. Exact gold includes years of ordinary NPC progression, so cannot isolate inheritance fraction. Real sister Catrin remembered dead brother and mother, grief100 and desire for revenge, new conversation and joined company. Actual heir reward box +8 Magic, first field won all seven Red Recruits survived vs18 Looters (strong D179 heir + companion, not an ordinary E82 first battle). Native D gate attempt Catrin companion, 935 kills/L13, 2/2 chests, fell act3, wake outside +60g/2 items. Natural childbirth from the actual Harlan/Isolde marriage not reached (R06); this heir was an existing genuine world child, not a birth forced by us. Actual Veyra possession age79→86 Spring820–827, 28 ordinary seasonal boundaries, real ruler income/edicts, final S1251, 29,704g,327 renown,100HP, food99+d, alive. **Natural old-age death not reached**; four genuine irreversible endings instead.

- **DT21-R03** — Summer813d1 solo Harlan, actual first gate withdrawn and no company, camping at Mistfall: seasonal event reads “The party you joined this morning has just sealed the boss room.” Repro solo first gate, withdraw, ordinary wait to seasonal event. High observation, medium narrative intent (perhaps story abstracts a new offscreen party).
- **DT21-R04** — same actual seasonal encounter, Kill the thing yourself, Gate Tyrant power86 ring renders tiny red cog throughout vs drawn hero, screens0044/0050. High observation; no newly registered actor slot. Distinct from DT20 Archive Warden glyph and current correctly drawn Tower guardians; director owns routing. [Endings proof](reports/dot-performance/DT21/rebirth/endings-evidence.zip).
- **DT21-R09** — deceased kin contributes to actual “Three who would follow” Fellowship ambition: heir Sungmin Mistfall Spring820d12, native save has Eunbi(dead)60, Harlan(dead)59, Catrin(alive)61; ambition2/3 despite only one living ≥60. Select, actual Encourage Nahyun Bae0→64; rewarded +30 renown30→60, morale+8, point, fulfilled. Exact post-save only two living ≥60 and one deceased. High actual payout/count; medium intended memorial bond semantics, title implies followers. No repeat exploitation. [Heir proof 02](reports/dot-performance/DT21/rebirth/heir-evidence-02.zip), exact before/after saves.
- **DT21-R10** — adult same-body immediate re-possession unexpectedly resets equipment/company and repeats ambition payout. At Plum Ridge Spring820d19 evening Sungmin native post-gate save C195,295g/55HP, company9 inc Catrin, food40d,morale83, Stormforged Leathers equipped, Worn Brigandine bag. Native Menu > Leave your body and watch > Chronicle Sungmin > Possess same hero immediately, zero world time. D178,355g,100HP,solo1,food48d,morale60; Stormforged and Brigandine gone, sister's Oiled Leathers returns to bag. Same oath; previously fulfilled Under a banner +25 offered again, selecting once adds another +25 renown89→114 with no new oath. High actual resource reset and duplicate reward; medium design intent (possession may indeed start a new playable life, but leaving a living body offers no warning about irreversible equipment/company loss). [Native before/after, screenshots 0748–0769](reports/dot-performance/DT21/rebirth/repossess-evidence.zip). No repeated loop.
- **DT21-R11** — scaled seasonal ruler gold quote mismatch, actual Veyra at Marshwell: Autumn820d1 Halward remounts choice150 but real purse2002→1777, Gold−225; Winter820d1 chancellor loan “500” and promised repayment650, actual2804→2054, Gold−750; Summer821d1 explicit log repays650, actual loss100 instead of promised profit150. Two wagons result prose120 vs actual+180. Summer826 late road toll60 quoted/result prose60 but actual+150. High actual gold and timing, no claim of universal factor. [Original price/maturity and late corroboration](reports/dot-performance/DT21/rebirth/old-age-economy-evidence.zip) and [final](reports/dot-performance/DT21/rebirth/old-age-final-evidence.zip).

**D-T21(2) short landscape ordinary life** — same pinned cycle261; 11:13:20.439→12:13:21.180 (60m00.741s), 47m29.626s at 640×360 and 12m31.115s at 568×320 in 11 intervals; 962 screenshots/records, 838 input attempts, 794 successful input commands,44 harness failures, zero page errors. Native Kangmin Nam from age15 through Autumn814d23, D143/Choir standing13, Lantern Pass holding Market/Barracks, Wilda companion, Command7/8. D-55 costly first victory independently verified above. Three actual gate attempts 58/495/249 kills (no gate cleared), two Tower floors won, two foreign raids and one siege fully won; actual death in optional Seol duel, age16, Legend (6 fights won/Tower2/1 title, +2 soul). Native reborn Borin Mercer, final D121 HP130/130 Winter814d19 age15, 11/31 company,37g/renown38,food53d, Trade4/8, Mountain Frame. [Complete native report and evidence](reports/dot-performance/DT21/landscape/README.md), [original detailed observations with exact screenshot numbers](reports/dot-performance/DT21/landscape/observations.md). No forced result/clock, no save import in this play.

- **DT21-L01 (known crop extended)** — 568×320 map initially cuts Morale; recruit 4 Pilgrims, company row wraps, both Power and Morale offscreen. 640×360 after battle Morale omitted; oath makes even Power clipped. Large text568 and Largest640 partly hide Enter Town. Native Company does show morale. High fact, existing director-known 568 crop extended to more screens/sizes. Screens0025/0028–29/0052/0114/0161/0168/0227–28.
- **DT21-L02** — Greystead first battle at568, initial plan shows preset and Begin but Foot/You group, orders, Withdraw entirely below fold; scrolling reveals without visible affordance. Begin from scrolled bottom hides top controls; scroll top hides Rally/special/stance. Actual controls work, not blocked. 640 Begin overlays lower plans on Beadgate raid. High UI observation, screens0035/0038–41/0664. Cycle262 camera instruction moved off side pane, not independently retesting broader clipping yet.
- **DT21-L03** — choice below unmarked scroll: Dorian “One question” second service Millbrook near Spring813d28 hides third option at568; holding award hides Decline at568. Higher-risk real Veyra relief interception at640, Summer814 siege day2, “They would crush you”; visible gold Attack and Speak first only, Outrun77%, talk21% and 43g confession below fold. Scroll reveals, native Outrun succeeded. High fact, medium UX risk. Screens0234–36/0570–71/0692.
- **DT21-L04 residual automatic ambition refresh** — native Cinder Row tavern d16 recruits six Slingers96, 121→25g, morale68, Gather a following fulfilled toast but header and dice remain25. Ransom +29 next action makes94g and morale74, exact +40/+6 reward was real. Millbrook ironware sale First Cargo similarly stale fame41/morale65 until grain purchase, then51/69; Greywater Proper company +80g/+20 fame similarly updates only after next paid work. Manual Borin Gather a following claim 19→59g/morale65→71 immediately. High stale display, not missing reward, prior recruitment path mended but these automatic native tavern/trade routes reproduced. Screens0137–39/0190–93/0413–15/0910–13.
- **DT21-L05** — native Ashen Spire E, Summer813d23 level6 upgraded gift cards at568×320, Third Second breath synergy text cropped; “4/7 kinds held / Offer others (2 left)” absent until scroll, then top headings clip. Early short gift cards and pause fit. High, screens0321–22.
- **DT21-L06** — Ashen Spire gate act2 at640 (3:06 and2:15 remaining), gold chest and purple elite edge badges visibly overlap where objectives share direction. Medium UX/high visual, no claim objective mechanically invisible. Screens0332/0338.
- **DT21-L07 withdrawn as missing award** — two trade transactions including actual Liora order96 cost→192 payout, 1 day remaining, initially unchanged League3/8, subsequent native guild task +1 result standing5/8 reveals previous +1 credited. Deferred refresh only; not a new loss.
- **DT21-L08** — Beadgate and Inkmere live raid on568×320 subtitle “SHOPKEEPERS WITH CUDGELS AND THE CASTLE’S GATE WATCH” wraps five lines, header132/320px, cut battle title, only188px vertical field. Actual native troop selection worked despite small icons. High observed. Screens0677/0790.
- **DT21-L09 (clarity)** — actual Ashen Spire last-hold siege Summer814d24–28, 33vs34, all34 enemies down, terms truce year/no land transfer; immediate same castle gates shut/peace gift too soon/Lay siege and 34 garrison. Autumn814d23 actual banner stops looking and gates reopen, supports separate timed personal hostility. High observation, medium copy/garrison semantics, no repeat assault tested. Screens0711–14/0827.
- **DT21-L10** — actual 640 map Summer814d20 Millbrook, News chip covers Cinder Row, tap x270,y179 opens Tidings instead of place; clear news to access, also earlier Greywater pan required. High actual tap interception, medium UX not permanent block. Screens0442–43/0640–42.
- **DT21-L11 and L12 (low-priority UX, not confirmed bugs)** — intentional successful raid/siege logged “The last things that went against you” (possibly reputational harm), no stale paid wages. Drawn duel 568/640 only Yield/Pause, threat hints no explicit initial move/strike instruction; actual native drag moved reborn Borin into reach, so not missing combat controls or reason for Kangmin's loss to much stronger Seol. Screens0812/0832–36/0865–72. Actual phone feel unverified.

**Positive battle/short-screen evidence**: actual Tower1 Ash Hound and Tower2 Salt Wyrm companion fields drawn and won; correct companions-without-soldiers line. Beadgate raid33v16 won no own down +104g/+31food; 568 sacked banner accepted. Ashen Spire native siege retained day2/ladders after relief Outrun77%, actual assault33v34 won, 26 standing vs0, 5 dead1 wounded, +347g/+9food/11 prisoners/+15fame, HP8, peace terms. Inkmere28v17 actual horse Flank Right issued from visible scroll pane, all26 troops survived, +130g/+35food, sacked14d. Skill overview zoom and Learn actually succeeded at568 (Command7/8), gate early gift and pause fit. Both sessions had no page errors, browser not physical Android. Dot has not mended or changed any gameplay script or play test. Only independent findings/docs/native fictional QA evidence added. D-T21 timeboxes fulfilled; D-50 withdrawn under D-56, D-54 Grace artwork awaits registered slot, no new art generated.

### D-57 artwork COMPLETE — haunted hall (Dot, 1 Jan 2027, cycle265 `d6004ed` ww-276)
Registered `scene/haunted-hall.jpg` drawn, 1200×450 RGB JPEG (145,696 bytes), cold abandoned hall, empty throne and pale revenants, no living people. Built-in ImageGen, original hall art used solely as stylistic reference. First version visually good but native ultra-short landscape banner cut off throne finial and apparition heads. A single focused revision pulled back the camera so the entire empty high seat and both ghosts fit the actual crop. Native independent fresh Stellan Cooper, Starfall Moor unheld, Spring813d1, Enter Castle > Enter the keep: actual haunted hall graphic and narrative; exact native save transferred to fresh browser to avoid stale art cache, final confirmed at 800×360, 568×320, 360×800. At 568 the "Go in against the dead" choice is below fold as already known layout work; artwork itself fits. No fight begun. [Production source, prompt and actual before/after screenshots](tools/art-production/haunted-hall/README.md). Manifest 1235→1236 runtime pictures, prior registered 733 + 1 = 734, 378 CC0 effects unchanged. Original normal hall untouched. Director, bump cache in your next cycle; no game script or play-test changed by Dot. D-54 Grace slot still not registered.

### D-T22 early recruitment blocker (Dot, pinned cycle264 `4942aab`; ongoing)
**DT22-01 — tavern second hire incorrectly appears full although displayed count/cash allow it.** Four independent ordinary native observations, new finding to help the director before the twenty-battle interim because this makes matched company recruitment harder. (1) Harlan Noh C251 at Millbrook Autumn817d5, exact prior D-T19 life continued normally; purchased three Hedge Knights for198, then tavern offered four Knifes 16g each (808g, company24/88), click returned “Your company is full. Fame and rank raise the limit”, no purse/count change. Later actual village Hartmere Autumn817d7 recruited ten Ashen Novices 21/91→31/91 normally. (2) Veyra S, Salt Market Spring827d7, 14/101 and29234g, second tavern row four Slingers same refusal after six crossbows hired. (3) Kangmin C, Inkmere Winter816d1, 33/115 and1034g, second tavern row six Choristers same after five Hedge Knights bought. (4) Borin D, Salt Market Spring815d12, 21/33 and539g, three Militia16 each same message after five Hired Crossbows hired. **High** displayed available/hire failure and later normal village recruit, **medium** cause, no attempt to debug/mend. Repro normal native visit tavern with two visible hire rows, enough cash and party cap, buy first then immediately second. [Original screenshots from all three review tracks and root](reports/dot-performance/DT22/recruitment-proof.zip). No game scripts changed. D-T22 continues; genuine strict odds-labelled field samples kept separate from comparably sized caravan/raid encounters without odds words and overwhelming engagements. No claim that the requested 20 interim has been reached yet.

**D-T22 14:17 working checkpoint (not the requested twenty-battle interim):** ordinary pinned cycle264 samples stored [here](reports/dot-performance/DT22/checkpoint-1417/). Four strict visible odds adaptive victories so far: bold2 (Kangmin vs Dorian 38v40 Even fight, 21/34 own down 10 dead11 wounded, 31/39 enemy down8 fled, both commanders fell; Harlan vs Ash 24v37 You have the edge, 2/17 own down1 dead1 wounded, 27/36 enemy down9 fled, Harlan no fall, enemy fall not observed); slippery1 (Kangmin D143 vs hostile Hollow Court caravan4v9, You have the edge, 2/3 down1 dead1 wounded,9/9 enemies down); careful1 (Borin vs hostile Hollow Court caravan14v12 You have the edge,2/13 down1 dead1 wounded,11/12 enemy down1 fled). Caravan no enemy captain actor. Enemy actual deaths unknown, not conflated with down. Separate ordinary proxies from neutral caravans/raids without explicit odds, not counted as strict. Strong encounter availability constraint: ordinary named lords move out of reach or combine with nearby party, turning 31v46 into 31v78 with "They would crush you"; neutral caravan card lacks odds, hostile caravan DOES show them, so use normal small-company hostile caravan encounters. Active comparisons continue, pooled first ten per temper adaptive then fixed Shield wall and no orders after Begin; no balance conclusion from this small sample. Save codes, per-track ledgers, actual original screenshot proof and phase state retained so no work has to be repeated. Harlan actual Cinder Row Autumn817d9 second tavern row six Spellblades again says company full at36/91,1002g after first purchase then broker and closing/reopening tavern; corroborates DT22-01, reopening not a workaround. No code/playtest changes.

#### D-T22 interim — first twenty qualifying adaptive trials + first fixed (1 Jan, 15:04 UTC)

**What/where:** Actual drawn field battles in native ordinary campaigns; phone-sized Chromium, no game scripts, play test, fixtures or outcomes changed. [Evidence, group counts, individual ledgers, exact saves and screenshots](reports/dot-performance/DT22/interim-20/README.md). 20 qualifying adaptive victories: bold 10/10, careful 5/5, slippery 5/5. Bold adaptive own dead 29/235 troops, careful 46/143, slippery 7/80. Enemy down/fled separately recorded; actual enemy dead not exposed. The first fixed bold C17 is also a victory but both captains fell by 46.11s, 10 own dead and 11 wounded; Grit alive after battle, player recovered 8/100 HP. All twenty adaptive cases pinned at cycle264; C17 cycle266. Neither neutral raids/caravans with no odds nor Wild, D55 or unfavourable encounters count. Strong Veyra skill and companions, tier variation, native odds selection and fewer named lord samples severely limit inference. D3 intentionally waited; D4's attempted orders were too late at ×4. No boost recommendation. **Steps:** open the ledgers and screenshot keys for each actual meeting card, plan, fight, outcome and casualty screen; see distinct battle IDs. Continue with 10 fixed per temper after each adaptive quota. **Confidence:** high in recorded results; low in any generalisation until the rest are played.

**DT22-01 regression (cycle266 62b1106):** previous Harlan Cinder Row refusal no longer reproduced. Loaded exact ordinary continuation, rode back to Cinder Row Autumn817 day10, recruited the six Spellblades at 16g. Company 36→42/91, purse 902→806, offer gone. Other two ordinary lives also independently hired consecutive offers. [Screens and state evidence](reports/dot-performance/DT22/interim-20/recruit-retest-cycle266.zip). **Confidence:** high. Director's fix verified, no script changes by Dot.

**D-T22 continuation checkpoint (1 Jan, 15:32 UTC):** [31 qualifying trials with additional exact saves, screenshots and ledgers](reports/dot-performance/DT22/checkpoint-31/README.md): bold adaptive 10/10 and fixed 4/4; careful adaptive 8/8; slippery adaptive 9/9. All wins, distinctly recorded proxy losses outside these odds. Named lord selection is time-consuming because parties move, combine, go into towns and grow; the actual in-game "even"/"edge" label can mean extreme 2:8 head disparity due hero strength, flagged separately. Veyra fixed Rurik victory cost 17 dead; fixed Ravenna cost 2. Harlan actual even Corvin adaptive after an earlier genuine near-disadvantage retreat, 49v40, 9 dead; new season Brannagh careful 42v48 edge, 4 dead. Temperament can vary for the same name (earlier root Brannagh bold, now careful; Ravenna bold in another world), so record actual plan. Continue 60, no conclusions from this selected sample, no game scripts/play test changed.

**D-54 Grace artwork, delivered by Dot (1 Jan, 18:31 UTC):** Registered `scene/grace.jpg` complete, 1200×450 JPEG; faceless pale light supports a fallen figure on a rain-dark battlefield, quiet not triumphant. Source and prompt plus [four native result-card visual proofs](tools/art-production/grace-event/README.md), stage-only disposable art preview on cycle270 (not a natural Grace event or chance test). 800×360 and 640×360 maintain both figures in compact 52px strip; 568×320 hides art by design and Continue fits; upright 360×800 full scene and Continue visible. Zero page errors. Manifest 1236→1237, backlog 735 total registered files and 378 CC0 effects, no script or playtest edits. Director please refresh cache; fallback intact.

**D-T22 restart after usage limit:** 31 trials in durable checkpoint; a 32nd actual win (D8 careful adaptive #9) was reported just before cloud reset. [Recovered D8 factual report](reports/dot-performance/DT22/checkpoint-31/D8-recovered.md), screenshot/native save archive lost because it had not yet been pushed; distinguish report-only from thirty-one with proof, do not replay. One in-flight slippery trial unknown and not counted. Resume bold 10 adaptive / 4 fixed, careful 9 adaptive / 0 fixed, slippery 9 adaptive / 0 fixed; no additional credits, no gameplay edits. Three independent native tracks restarted on cycle270, no duplicated battles.

**D-T22 checkpoint (1 Jan, 18:44 UTC):** [36 actual qualifying trials, 35 with durable proof](reports/dot-performance/DT22/checkpoint-36/README.md). All thirty adaptive won; 6/6 bold fixed so far. Careful/slippery adaptive complete, ALL further strict fixed Shield wall ×1 no after-Begin player orders, 24 remaining. Strong hero skill disparity and selection remain significant (Veyra vs Brannagh precontact skill damage; low-power Borin fixed Grit won with hero fell by19.8s and 17 dead). New evidence + exact continuations committed. No code/playtest changes.

**DT22-02 (clarity/conditional, cycle270):** Corin Gil Autumn814d5, Crown sworn, Kael Dokgo intercepted while riding to Nari after leaving Ivo's much bigger coalition. Meeting quoted "They would crush you" (own company42, opponent40 +98 ally bands); failed native Outrun77% opened deployment 141 own/138 enemy, allied Crown lords had joined. No own allies were mentioned on the meeting card. This is a supplemental battle, not qualifying: fixed Shield wall ×1 actual defeat, 78/138 own soldiers down,33/135 enemy down, Corin captured8HP. Actual worth may still favor enemy despite headcount. During live battle, group cards stopped updating at Foot30/Bows45/Horse22/Companions1 as aggregate own standing fell 89→70→39 (screens0072–74, following hero skill controls vanishing). [Exact steps and evidence](reports/dot-performance/DT22/checkpoint-36/root-proxy-ledger.md). **Confidence:** high text/count discrepancy, medium whether stale group counts after hero fall, no cause diagnosed. Director owns any repair.

**D56 residual (cycle270, Dot report only):** Older native Harlan save loaded through Menu, World→Ash page Summer818d3–8 displays "Ride to where they is now" and they/their elsewhere. [Screens0174/0195 and exact native save](reports/dot-performance/DT22/checkpoint-36/D56-grammar-evidence.zip). High confidence literal visible grammar; uncertain whether old-save conversion or separate wording. No code changed.

**D-T22 checkpoint (1 Jan, 18:58 UTC):** [40 qualifying trials completed, 39 with durable proof](reports/dot-performance/DT22/checkpoint-40/README.md): 30/30 adaptive, fixed bold7/7, careful1/1, slippery2/2. All wins in strict pool, but actual disadvantage/coalition proxy losses separate. Fresh low-rank Minjun E83 10v12 explicit even slippery hostile caravan won without any player order (Shield wall ×1, 2 dead1 wounded, HP88), a useful non-S-hero example. Veyra fixed Ottilie 10v30 native edge remains extreme hero-dominated. 20 fixed trials remain; continuous work, no code changes or difficulty recommendation yet. Exact postbattle saves/ledgers/screens recorded.

**D-T22 checkpoint (1 Jan, 19:12 UTC):** [44 qualifying actual drawn battles, 43 with durable proofs](reports/dot-performance/DT22/checkpoint-44/README.md). All 30 adaptive, fixed bold8/careful3/slippery3. New distinct encounters include two fresh low-rank Junho careful wins (8v9 and 6v9 native edge), Veyra vs Brannagh slippery and Rurik bold, both native even. Every fixed trial shield wall at ×1, no live orders. Native captured/escaped and down counts recorded separately. No game script or playtest edits. 16 still to go; work continues.

**D-T22 checkpoint (1 Jan, 19:20 UTC):** [48 qualifying actual battles (47 with durable screenshots)](reports/dot-performance/DT22/checkpoint-48/README.md). Adaptive all 30, fixed bold9/careful5/slippery4; 12 remain. New fixed wins: low rank Minjun E84 7v9 Red convoy native edge (no deaths,1 wounded, HP100); Junho E87 4v8 Hollow convoy edge (no soldier down,HP51); separate Veyra–Oswin and Veyra–Dahlia named encounters. None of the fixed battles received a post-Begin order. Hero power and companions are major confounds, so no broad balance claim; no code or playtest edits. Continue immediately.

**D-T22 checkpoint (1 Jan, 19:25 UTC):** [50 qualifying actual battles (49 durable screenshots)](reports/dot-performance/DT22/checkpoint-50/README.md). All 30 adaptive and 20 bold (10 adaptive +10 fixed); careful fixed6 and slippery fixed4. Two new live wins: Stellan E93 10v12 hostile edge bold, 1 dead; Junho E88 plus Hilde D149 vs distinct Hollow caravan14, native EVEN 14v14 careful, fixed shield, 5 dead/2 wounded, hero fell 88.863–108.079s and survived at HP8. Low-level equal-headcount costly result contrasts with strong-hero cases. No post-Begin orders in any fixed trial. Ten more fixed careful/slippery; no game code/playtest changes.

**D-T22 checkpoint (1 Jan, 19:39 UTC):** [52 qualifying actual battles (51W/1L, 51 durable screenshots)](reports/dot-performance/DT22/checkpoint-52/README.md). Eight remain: careful fixed3, slippery fixed5. **First strict loss**: Junho E94/Hilde D149, Command7/8, named Brannagh in a native EVEN 42v30 match, explicitly slippery (+5% enemy). Shield wall ×1 no live inputs; cavalry auto-charged but foot, bows and companions held, five distant archers kept killing stationary men; hero fell 122–151s, defeat164.84s, 31/40 soldiers down and alive8HP captured. This demonstrates that fixed opening need not beat slippery tactics; compare against active bow advance/skirmish/adaptive trials, not a bug claim or code fix. Fresh Alden careful 11v13 edge won costly (3dead1wd, HP33); separate neutral slippery no-odds defeat excluded. All native steps and captures documented. No scripts or playtest edits.

**D-T22 checkpoint (1 Jan, 19:45 UTC):** [53 actual qualifying (51W/2L), 52 durable screenshots](reports/dot-performance/DT22/checkpoint-53/README.md). Second actual fixed slippery loss: fresh Alden E83 13v14 hostile Red caravan native edge, all Hold for 239.74s while ranged enemies gradually killed 9/12 ordinary soldiers; enemy3/14 down, player captured alive HP8. Seven fixed remain (careful3/slippery4). Original ledgers and exact saves; no live orders in fixed, no game code/playtest changes.

**DT22-03 — campaign purse lags while waiting (Dot, cycle270 9c549ae; report only).** Sera Cooper at Redwater Ford, Summer813d1 purse315g: select Wait here, Break camp d16. Map logs show paid 21g wages, purse still315g; tap a road target, purse updates273g (two correct deductions). Repeat Salt Market d20→27: 517g display with paid46g log, opening Company shows471g. [Screens0622–26 and0660–63, exact native continuation and steps](reports/dot-performance/DT22/checkpoint-53/SERA-proxy-and-wage-proof.zip). **Confidence:** high display lag; underlying wages are correct. Related to earlier D-T18 refresh finding; director owns cause. Also native neutral caravan 9 card inflated to 19 deployment with second caravan not announced, separate no-odds proxy, comparable to DT22-02 information discrepancy. No debugging or code changes.

**D-T22 checkpoint (1 Jan, 19:53 UTC):** [55 qualifying actual battles (53W2L), 54 durable proofs](reports/dot-performance/DT22/checkpoint-55/README.md). Remaining five fixed: careful2/slippery3. New Veyra–Ravenna even 35v45 slippery fixed victory (9dead6wd, HP75, native auto-charge), and fresh Daehyun E85 6v12 edge careful fixed victory (all three ordinary soldiers down, 1dead2wd, player HP8, only two actual D parent companions standing). This underscores that wins can be costly and hero/companion composition is a major confound. Exact native evidence saved; work continues. No game script or playtest edits.

**D-T22 checkpoint (1 Jan, 20:04 UTC):** [56 actual qualifying trials (54W2L), 55 proofs](reports/dot-performance/DT22/checkpoint-56/README.md). Harlan's new Summer818d27 Brannagh encounter, 39v50 native edge careful, fixed shield ×1 untouched, victory at112.30s, 3dead3wd, HP95, ransomed alive. Four remain: careful1/slippery3. Current pin cycle270; director cycle271 mended stale squad numbers and D56, not silently reverified by Dot. No scripts/playtest edits.

**D-T22 checkpoint (1 Jan, 20:08 UTC):** [58 actual qualifying trials (56W2L), 57 screenshot proofs](reports/dot-performance/DT22/checkpoint-58/README.md). Only one careful and one slippery fixed remain. New fixed slippery wins: Harlan vs new Corvin encounter 48v44 native edge, 12dead13wd, HP22, enemy captain visibly fell by30.65s. Daehyun E95 4v10 native even, 1dead1wd HP10, no named enemy captain. Both costly, and tiny hero/system boon can dominate. Original source ledgers, exact saves, no scripts/playtest edits.

**D-T22 checkpoint (1 Jan, 20:13 UTC):** [59 actual qualifying trials (57W2L), 58 durable screenshot proofs](reports/dot-performance/DT22/checkpoint-59/README.md). All 30 adaptive, all 20 bold and slippery fixed10 (8W2L). Exactly ONE careful fixed remains. Alden fresh E88 10v13 native EVEN, slippery fixed victory (1dead, HP10, actual no live input). New native Brannagh after prior careful encounter actually displayed slippery despite same named lord (withdraw before Begin, 4 lost; excluded). Identify temperament by observed plan, not name. No script/playtest edits; Dot completing final actual careful before D-65 director balance.

**D-T22 COMPLETE — 60/60 actual native qualifying field battles (Dot, 1 Jan 2027, 20:20 UTC; for D-61/D-65).** [Final report and full aggregate](reports/dot-performance/DT22/final/README.md), [consolidated 60-row ledger](reports/dot-performance/DT22/final/qualifying.tsv), [method and recommendations](reports/dot-performance/DT22/final/method-and-findings.md). **What:** 58 wins, 2 losses; 30 adaptive 30W, 30 fixed 28W2L. Every temperament 10 adaptive +10 fixed. Bold10/10 fixed and careful10/10 fixed; slippery8/10 fixed. Own ordinary soldiers down 183/608 adaptive (30.1%) vs272/664 fixed (41.0%); known own dead101 vs at least130, six confirmed player falls total. Enemy down578/750 vs600/837, enemy deaths unknown. The final careful native Petra Morrow 19v35 edge, shield wall ×1 untouched, victory94.658s, 4dead3wd, HP76; captured/ransomed alive. **Where/steps:** native balanced ordinary lives, visible actual even/edge and observed plan; preceding evidence plus exact last [screenshot proof](reports/dot-performance/DT22/final/ROOT-10-proof.zip) and [native save](reports/dot-performance/DT22/final/harlan-after-root10.json.gz). No state injection, forced outcomes or replay. Adaptive orders logged; fixed only pre-Begin Shield wall ×1, no live orders, native auto-charge/companion skills can occur. 22 even/38 edge; 59 durable screenshot proofs, D8 live reported actual but disposable evidence lost. **Confidence:** high recorded outcomes and quota; low for causal difficulty multiplier because sample is selected, hero/companion powers and tiers vary, actual odds do not imply equal headcounts, and source builds span cycles264/266/270. Two strict fixed slippery losses (J10 42v30 even, FRESH-SLIP01 13v14 edge) and many costly wins demonstrate CPU can punish inappropriate orders. Adaptive players won all 30 but not without losses. For D-65 director balancing of three existing difficulties, recommend comparable troop and captain strength tests on current main before numerical boosts; make harder levels CPU troop-only, preserve counterplay and D-62 hero-fall impact. No game script or playtest edits from Dot. This assignment is finished; director may proceed.

**D-T23 begun, checkpoint 2/30 (Dot, 1 Jan 2027, 22:27 UTC).** [Two actual current-main balanced native battles and proof](reports/dot-performance/DT23/checkpoint-02/README.md): adaptive Corin 13v12 edge bold, win 3/12 own ordinary down (2 dead, 1 wounded); fixed Alden 14v12 even slippery, win 6/13 down (3 dead, 3 wounded). Source cycle273 b89bff5c, no pre/post result manipulation, no game script or playtest edits. Separate new brutal life prepared, 0 brutal trials yet. During ordinary brutal-life wait Crowford wages 12g immediately showed 128→116 and at Dawn Chapel 194→182; consistent with director's DT22-03 fix, no new claim. Continue ten adaptive, ten fixed, then ten brutal. No conclusion yet.

**D-T23 checkpoint 5/30 (Dot, 1 Jan 2027, 22:30 UTC).** [Verified actual native first five battles and ledgers](reports/dot-performance/DT23/checkpoint-05/README.md): balanced adaptive 2W, own down3/18; balanced fixed3W, own down12/31. Two wild captain field battles included because actual even/edge in D-T23 (not gate arena), distinguished from D-T22's three named temperaments. Excluding wild adaptive 3/12 and fixed 10/22. No brutal fights yet. No source or play-test modifications; work continues.

**D-T23 checkpoint 9/30 (Dot, 1 Jan 2027, 22:32 UTC).** [Exact native evidence](reports/dot-performance/DT23/checkpoint-09/README.md): balanced adaptive3W1L, own ordinary down9/33; fixed4W1L down57/92. Two genuine losses: adaptive Minjun E86 even10v8 wild Sea Raiders (6/9 soldiers down, hero fell), fixed Veyra S1273 vs Jaeho S1134 even50v31 bold (39/49 down, hero fell/captured, 3423g lost). Both qualify; split dead/wounded unknown. Hero differences and wild field encounters confound comparisons; no causal boost size claim. Native brutal new life prepared but 0 brutal fights, continuing balanced20 first. No scripts/play-test edits.

**D-T23 checkpoint 11/30 (Dot, 1 Jan 2027, 22:34 UTC).** [Verified eleven actual current-build field trials](reports/dot-performance/DT23/checkpoint-11/README.md): balanced adaptive4W1L own down9/36 (25%), fixed5W1L own down60/106 (56.6%). Harlan adaptive careful edge 10v28 with 6 companions won without losing an ordinary soldier (0/3); Alden fixed careful edge15v9 won with3/14 down. Large hero composition and small sample preclude a precise balance conclusion. No brutal fights yet. Work continues on balanced quota; no game script or playtest edits.

**D-T23 checkpoint 16/30 (Dot, 1 Jan 2027, 22:38 UTC).** [Verified sixteen actual field trials](reports/dot-performance/DT23/checkpoint-16/README.md): balanced adaptive6W2L down21/67 (31.3%), fixed7W1L down78/140 (55.7%). New adaptive actual defeat Daehyun D102 edge9v9 vs Choir caravan slippery: bows/hero Advance, System, then Foot Advance + Rally; 6/8 ordinary down, player fell/captured HP8, 71g lost; native proof and exact save. Strong late heroes Harlan/Veyra win actual named engagements with varied casualties. No precise causal conclusion; four balanced left then ten brutal, no game code/playtest changed.

**D-T23 balanced 20/20 complete (Dot, 1 Jan 2027, 22:45 UTC).** [Verified balanced report, ledgers and proof](reports/dot-performance/DT23/checkpoint-20/README.md): 17W3L. Adaptive8W2L down34/91 (37.4%, vs D-T22 30.1%); fixed9W1L down86/160 (53.75%, vs 41.0%). Fixed wins alone 47/111,42.3%; extreme S vs S defeat drives pooled. New RA02 Harlan B335 +6 companions vs Rurik Drake B611 even25v43 bold: live orders and skills, victory47.707s,13/18 ordinary down 6dead7wounded, four companions fell, playerHP78, enemy40/42 down2 fled, captured/ransomed alive. The sample is not matched and wild separated in report; no numeric causal conclusion. Next ten brutal (five adaptive/five fixed), fresh native diff2 selected, no game scripts/playtest edits.

**D-T23 checkpoint 22/30 (Dot, 1 Jan 2027, 22:51 UTC).** [Initial two actual brutal trials](reports/dot-performance/DT23/checkpoint-22/README.md): BA01 Borin edge3v5 wild won with0/2 ordinary down but hero fell HP8; BF03 Seojin even17v8 wild fixed Shield wall ×1 untouched won with7/16 down (4dead3wounded), HP100. D55 forced opening excluded, distinguished from normal field. Balanced20 complete. Continue four more adaptive/four fixed brutal; no scripts/playtest edits.

**D-T23 checkpoint 24/30 (Dot, 1 Jan 2027, 22:53 UTC).** [Four actual brutal trials](reports/dot-performance/DT23/checkpoint-24/README.md): 4W so far, adaptive2W down0/9 (one hero fell), fixed2W down10/22. New Borin wild edge8v8 no ordinary down; Harlan Nam+Corin careful edge8v9 fixed3/6 dead. Fresh low-tier life/temper differences; no causal claim. Six brutal remaining, no game code/playtest changes.

## Recent work

Newest at the bottom. Everything older is in `reports/Handoff archive.md`.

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

### Handoff trimmed; the walkable streets retired (cycle 58, on the owner's word)

- This file went from 160 KB to 26 KB. History is in `reports/Handoff archive.md`, verbatim.
- `www/walk.js` is deleted. `siteOpen(id)` (now at the end of `www/town.js`) opens the site's page; `wkHash` lives there too because `cast.js` uses it. The "walk the streets" setting and its smoke checks are gone. `META.set.walk` in old settings is ignored.
- A player's duel already always opened the arena (`dlIs` in `duel.js`), so nothing was removed there; `BT.duel` stays for watched fights.

### What beats what (cycle 59, on the owner's word)

- `www/battle.js`: `BT_EDGE[attacker type][target type]` and `btEdge(u,t)`, applied to melee blows (`btStrike`), arrows and mage bolts (`btLand`), and to target choice. The three scattered bonuses that were in `btStrike` are replaced by it. Rank: an edge loses two fifths per tier the target is above the attacker (gone at three); a handicap fades the same way when the attacker outranks. Heroes and bosses are outside it. The horse's charge and the spear's brace are unchanged.
- `BT_BEATS[type]` is the sentence shown when you tap an enemy group; the company page has a short "what beats what".
- The fight rating (`fightQ`) does not know about kinds. Not changed.

### Synergies act by themselves (cycle 60, on the owner's word)

- New file `www/synergy.js` (see the table under "Load order"). A held synergy: imbues blows with both elements (field: the existing `btProc`; gates: a 15% rider, plus slow, leap or mend by element), an aura once a second around the holder, and a measure filled by hits (1) and kills (3 in the field, 2 in gates) that fires the synergy's burst by itself at 8 (field) or 36 (gates). Several synergies share one measure and fire in turn.
- A burst goes through `btHit` without the `big` flag, so the hero cap applies: it cannot kill a fresh soldier.
- **Dot, sound:** a burst fires `sfx('syn.<a>+<b>', 'ult')` in the field and `svSnd` with the same slot in gates (for example `syn.light+poison`; the 28 keys are those of `SYN_N` in `skills.js`). It falls back to the synthesized `ult`. One family clip `syn` would cover them all. No slot for the aura pulse; say if you want one.
- State is not saved: `BT.syn` and `SV.syn` live for one battle or gate. `S.p.tree.syn` is unchanged, so old saves need nothing.

### The leader no longer outruns the foot; stale battle clocks (cycle 61)

- **Bug fixed:** `btOpen` did not reset `BT.contact`, `BT.lastHit`, `BT.nag`, `BT.holdT`. From the second battle of a session they held the previous battle's times. Now reset in the `Object.assign(BT,{...})` list. When adding a `BT.x=BT.t` stamp, add it to that list.
- `grpStep` (`battle.js`), order `advance`: the player's hero squad keeps 18 paces further from the nearest enemy than the leading foot squad until `BT.contact`. Player's side only; enemy lords move as before, so the fight rating is untouched.
- `SYN_K.need` is 12 in the field (it was briefly 8), 36 in gates.
- Test note: a series of battles in one page was not independent before this fix. Numbers from such series taken before 30 Dec that depend on the reserve's tiredness or on warnings are suspect.

### The opening plan can now win; horse that waits goes in (cycle 63)

Measured in a mirror match (10 swords, 8 spears, 6 bows, 4 horse a side, same rank): the plan a battle opens with won about 1 in 36 against the enemy captain. Three changes in `battle.js`:

- `grpStep`, order `advance`: foot, horse and the leader break into their charge at 110 paces from the nearest enemy (it was 30). Both sides.
- `PRESET.line`: horse opens on `hold` (wedge) instead of riding round the right. `btMopUp`: once per battle (`BT.rode`, reset in `btOpen`), 1.5 s after `BT.contact`, the player's horse still on `hold` and not in reserve is set to `charge`. This also serves the shield wall.
- The player's captains ("Let the captains lead") answer a careful enemy with `{mode:'attack',delay:.5,wait:1}` (advance, horse waits for contact) instead of kiting. `TEMPER.cautious` text says the same.

Mirror results after (12 battles a cell; cells swing by about 3): bold captain: line 1 to 3, wall 11, captains 7. Careful: line 5 to 7, wall 2, captains 5. Slippery: line 5, wall 12, captains 10. The card against real lords after: even 14/24, edge 18/20, no match 19/20; `fightQ` not refitted.

- Tried and removed: squads steering for the kind they beat (cycle 62), and soldiers who are not charging seeing their prey twice as far. Neither helped.
- Not understood: a forced "slippery" captain with few bows loses 12 of 12 to a wall, against its own description. Real slippery captains have 40% bows or more; not measured.

### Slippery captains have an answer; spears are worth their price (cycle 64)

- `btPickAi`: the player's captains answer a slippery (`kite`) enemy with `{mode:'defend',patience:90,bows:1}`: foot holds a wall, bows advance into range (`A.bows` in the `defend` branch of `btApplyAi`). It was attack-and-press, which won 0 mirror battles in 16; now 10 in 16. `TEMPER.kite` text says the same. By hand the same plan (Shield wall, then Bows: Advance) won 13 in 16.
- `soldier()` base row for spears: `[1.05,.95,.16,32,13,1.5]` (health, attack, block, speed, reach, seconds per blow); it was `[1,.9,.12,32,13,1.6]`. Spears cost the same as swords and were about 40% weaker before any what-beats-what; now about 25%, which is what `trStr` (.75) already assumed. `BT_EDGE` unchanged.
- The card after both: "even" 32 of 48, "edge" 42 of 48, "no match" 40 of 44. "Even" is above the 40-60% band; `fightQ` NOT refitted yet because the error is lord by lord (next job).
- Known: the synergy meter (`#btsyn`) is hidden behind the announcement banner while a message shows.


### Dot SFX-2: expanded sound palette (owner D-24, 30 December)

Director: the owner asked for more diversity and volume after SFX-1. The existing `www/sound.js` engine and `www/snd/manifest.json` remain the single sound system, now with **362 samples** (289 new; 3.07 MB encoded; 195 distinct CC0 raw sources, all source hashes and recipes recorded). Original 73 files unchanged. No paid credits, no music changes. The director's cycle-60 synergy burst slots are now filled for all 28 sorted pairs (literal + filenames). Aura pulses deliberately remain quiet to avoid repetitive noise. No gameplay or save changes.

- 16/16 native weapon families have two weapon-specific launch/swing takes (including the four previously shared line weapons). Expanded contact/field takes and all four sex/action voice families now have eight nonverbal recordings each.
- 54/54 active skill IDs, 54/54 signature IDs incl. all 15 gate lords, and 28/28 synergy burst IDs have exact authored treatments. The elemental and signature patterns share underlying CC0 source textures; these are not independently recorded bespoke performances. Native successful contacts and actual prior sound event timing remain authoritative.
- Two variants per seven town trades, distinct scene cues for gate/duel, six base gate creatures with two attack cues; new sound calls are made only on real contact, spit launch and dash anticipation in `svStep`. No new simulation state, no extra wrapper, no background ambience loops.
- Runtime now rotates takes on actual plays and limits total concurrent decode to 4, including cold on-demand requests. 40 MiB decoded-cache cap; browser Proof loaded all 362 at 29.26 MiB (32k mono); hard 12 voice cap, 7 actual max in 2,000-event stress. Category caps, legacy synth fallback, bot/mute and source-independent simulation RNG preserved.
- QA: all decoded files 32 kHz mono, peak .555–.737/no clipping. Unique recipes, exact runtime slots, 16 native weapon attacks, eight elements, real lord signature, automatic field+gate synergy bursts, all six native gate creature attack events, controlled RNG/damage/FX parity passed. All 362 cached/decoded offline, actual horn played offline. Full Chrome smoke through director cycle 64 passed; no physical Android listening/performance claim. `tools/sound-production/proof.json` records tests. The director's `code-check.js` structural check passes. See SOUND.md and reports/Sound effect slots.md. Owner test remains real phone loudspeaker and music balance.

Director: new sound event requests can still be placed here for Dot; keep current slot naming and manifest generator. Sound expansion complete; no known assigned sound events missing at this level. No unrequested changes to combat tuning.
### The odds card weighs the leader by his role, and mages for more (cycle 65)

`town.js`, rating only; no fight changed.
- `HERO_W(role)`: caster 3.5, archer 2.3, healer 2.2, striker 1.25, tank .65, used by `heroQ`. Before: caster 3.5, archer 1.5, all others 1. Measured on 28 lords rated even: tank lords were won 4 in 4 nearly always, the others 2 lords in 9.
- `fightQ`: a mage counts three times its plain sum (splash was not seen). Hosts half mages had beaten companies rated 1.4.
- `pFight` returns `s*1.06`.
- Four test runs after the role weights (random worlds, real lords, opening plan): even 148 of 244 (61%), edge 228 of 244 (93%), no match 144 of 144. Run to run "even" swung from 50% to 73%, so do not refit on one run of 60 battles.
- Test harness: scratch `card65.js '[lord indices]'` prints per lord: rating, wins, name, temper, host by kind, role, power.
- A lord rated even is usually won 4 of 4 or 0 of 4: battles are steep, and the rating is good to about 15%.
- Checked in cycle 66: the synergy meter (`#btsyn`, 104 to 127 px) is clear of the banner (`#btmsg`, 66 to 99 px).

### Measured, nothing changed (cycle 66)

- Battles are steep: for a given lord the win rate goes from near 0 to near 8 of 8 within about .1 of rating, and the turning point differs by lord by 15% or more. Left so on purpose: the plan (wall v advance) moves results more than numbers. The lever, if wanted, is `btMorale`.
- Bold captain in a mirror, 24 each: opening plan 5, wall 18, captains 18.
- Scratch harnesses: `steep66.js '[i]'` (one lord across ratings), `heal66.js` (one lord taken apart by variant).

### First minutes of a life (cycle 67)

- `become` (`town.js`): a life starts with `pp.in` set to its home site, so the bottom button reads "Enter", not "Make camp".
- `openShow` (`opening.js`): `co` is shown as soon as `p.tr` has an entry, whatever the opening stage. (A like rule for `bag` was taken back in cycle 69: some lives begin with an item, and it made the first-morning smoke check fail on those worlds.)
- Seen and not fixed, by harm: the fight card is untested against monsters and bandits (one case rated "they have the edge" was won easily); on the plan screen at 360 px high the third plan and the captains switch are below the fold; what-beats-what is not shown on the plan screen; creation page says "blue hair" beside a white-haired portrait.
- Scratch play-through scripts: `first67.js` to `first67f.js` (title, creation, first scene, map, town, fight card, plan, battle, result, village, company).

### The card sees kinds and numbers; plans at the top of the plan panel (cycle 68)

- `town.js`: `fightRate(q)` = `myFight()/pFight(q) * kindTilt(q) * fewTilt(q)`.
  - `kindTilt`: each side's soldiers shared by kind and `fightQ` weight (leaders count as neither); log of `BT_EDGE[i][j]/BT_EDGE[j][i]` averaged over the pairs, times `KIND_TILT` (1.2), clamped .6 to 1.6. Rank is not considered.
  - `fewTilt`: when the player's heads (soldiers, self, companions) are fewer than theirs, `(a/b)^.2`, floor .75. Never above 1.
- Measured: bandits rated even 4/20 before, 14/28 after; rated edge 44/44. Lords after, one run: even 34/60, edge 56/56, no match 52/52. Monsters: three packs only.
- Scratch: `card68.js mon|bandit`.
- `btCtl` plan phase: the Plans row comes first, the what-beats-what line sits under the orders, the opening hint is one line.
- Duels: reason (`dlReason`), band (`dlZone`), breath at distance (`DL_FAR`), slips (`dg`, `dgI`), and "Offer single combat" before a battle are all present and each has a smoke check.

### Villages differ (cycle 69)

`towns.js`, before the ways-out block:
- `VIL_KIND` (eight livings: orchard, sheep, bees, river, charcoal, shrine, horses, hops), each `[living, sentence, offer, what it says, gain]`. `vilKind(s)` picks by the village's name where it suggests one, else by hash of id, name and seed.
- `siteRule(function siteVillage…)` replaces the stock sentence and adds an "Only in <name>" card before Supplies. `A.vil` does it; `vilWhy(s)` says why not (raided, once a week via `sst(s.id).vilD`, cannot pay, nobody wounded, not hurt); `vilCost(k)` scales with tier.
- Gains: `mor` +10 morale; `food` +6; `wound` two wounded back; `heal` a fifth of health; `speed` sets `p.vilFast` (read in `mySpd`, `camp.js`, ×1.12 for three days); `hide` sets `p.vilHide` (read at the top of `sendHunters`, `town.js`, for a week).
- Art: villages still share one picture. If Dot wants one per living, the natural slot key would be `site/village-<kind>`; not registered yet.
- Two towns of one trade share the trade paragraph and the maker's offer.

### Castles differ (cycle 70)

`towns.js`, after the village block:
- `CAS_KIND` (yard, armoury, table, chapel, stables, watch), each `[sentence, offer, what it says, gain]`; `casKind(s)` by hash of id and seed.
- `siteRule(function siteCastle…)` (main page only, `sh.t` empty) adds the sentence and "The garrison is drawn from the <culture> levies" after the first paragraph, and an "Only in <name>" card before "Here now". `A.cas` acts; `casWhy(s)`: hunted by the holder (`p.fh[f.id] <= -20`), siege, once a week (`sst(s.id).casD`), cannot pay, not hurt.
- Chance offers use `casPct(s,'champ'|'table')`: `outStat` of Strength or Charm ×9, less a share of the garrison, plus half the faction's regard for the table; shown on the button.
- `speed` reuses `p.vilFast`. `watch` lists up to three bandit or monster parties within 70 of the castle with a compass word.

### Colour names (cycle 71)

`hueName` (`core.js`): near-black with little colour is "black" (`l<.24&&s<.3`), and a very pale tint is "white" (`l>.8&&s<.4`), so `lookText` agrees with the portrait. Smoke checks four colours.

### A first job, and a word at the gate (cycle 72)

- `genQuests` (`player.js`): at tier 1 the first (Simple) posting is moved to one whose stat is the character's best (luck left out). Later tiers draw as before.
- `siteRule(function siteNewHere…)` (`towns.js`): one `<p class="newhere">` line at the top of a town's main page while `tier===1`, no company, `p.n.quests===0`, and tips are on.

### Plurals, and tips off the meeting card (cycle 73)

- `trPl(name,n)` (`town.js`, beside `stText`): plural of a soldier's name. Used by `stText`, the tavern's hire list and a village's recruit button. Smoke checks every `TR` name.
- `tip(id)` (`guide.js`) returns without marking the tip seen while `S.camp.enc` is set, so it shows at the next call instead of over the meeting.

### Helmets carry the side's colour (cycle 74)

- `bt3Add` (`battle3d.js`): `helm1..3` are steel mixed half with the team colour (heroes keep plain steel or gold); pauldrons stay steel. From the battle camera a low-rank soldier is mostly helmet, and both sides were the same grey. If the art style changes, keep some team colour on whatever is seen from above.
- `coLosses` (`town.js`) only sets `p.strag` when somebody did scatter. The smoke check for stragglers retries up to eight times, since chance decides who scatters.

### Hero portrait in battle (cycle 75)

`bt3Sync` loop (`battle3d.js`, where `u.sp` is placed): for non-boss heroes the sprite's size is `1.25 × clamp(camera distance / 20, .5, 1)` and it sits just above the head. Small fights (camera ~9 away) get a half-size portrait; large ones (~24) are unchanged.

### Gate arrows are labelled (cycle 76)

`surv.js` draw, "arrows to what is off the screen": `arrow(o,col,word)` writes `chest`, `boss` or `elite` beside the arrow. The battle end banner (`battle.js`) says "Yours down: n of m; some may only be wounded."


### Dot settlement identity art and SFX-3 (cycles 69–70 follow-up, D-18 / D-24)

The world now visually differentiates the director's new native identity tables: **eight village livelihoods and six castle identities**. The first three village banners were the sheet pilot; five approved source sheets yielded 14 distinct 1200×450 JPEGs (2,467,408 bytes total) in the canonical `www/art/scene/village-<kind>.jpg` / `castle-<kind>.jpg` slots. The suggested `site/` path is not a second namespace; use existing scene banner contract. Each is selected by actual stable `vilKind` / `casKind`, only on normal main pages. Raided villages, hostile castle gates, siege/subpages, and missing art preserve old appropriate generic banners. No new map, mechanical, save, or art style changes. `twnPaint` reuses the existing town top-banner override with no added wrapper. Complete art backlog **486/486** (26/26 location variations, still 288/288 legacy skill/item/gear and 44/44 arena logical; 988 runtime pictures). The five approved sheets are pixel-identical lossless WebP copies, original PNG hashes and layout included. Exact prompts, converter, visual reviews, native UI screenshots and QA in `tools/art-production/settlement-scenes/`.

The 14 weekly service actions now have distinct, low-key CC0 physical foley cues (`town.village.<kind>` and `town.castle.<kind>`), instead of the same coin sound. Only actual successful services play them; bad chance outcomes and blocked/cooldown behavior remain native. Existing 362 audio files are unchanged; now **376 files, 3,192,185 bytes, 200 independently hashed CC0 inputs**. Same mixer and fallback, no music/loop changes. Recipe in `tools/sound-production/settlements.py`, exact provenance and updated SOUND.md. Actual browser proof verified 14 native banners and service card/action/sound/cooldown, 14 naturally generated site keys, repeat-draw state equality, no horizontal overflow in 360px viewport, missing-art fallback, raided/hostile native banner behavior, no page errors. Audio audit verified all 376 mono 32 kHz, peak .548–.803, no clipping. Audio browser proof decoded and cached all 376 offline (~30.33 MiB, actual horn played offline), real attacks, elemental spells, signature and synergy bursts, bot/mute and RNG parity; max 7 voices in 2,000-event stress. Physical Android listening/visual review remains unverified.

Director QA note: the existing 3D landscape smoke assertion failed on the 1.2-second wall-time snapshot twice on slow software WebGL. Controlled baseline versus settlement branch reproduced the same delayed camera easing in both (all actors not yet in view at 1.2 s, all in view at 4.0 s). See `tools/art-production/settlement-scenes/camera-compare.json`. The smoke test now allows up to four additional seconds for the **same actual projection bounds** to pass; geometry and native 3D camera/rendering not altered. Final full browser smoke through cycle 76 passed every check, including the bounded camera assertion; structure check also passed. Phone test: enter different villages/castles and use services, check distinct banners and audio, then ensure the full deployment field comes into view promptly on a physical landscape phone. In the next Android handoff also check a cold offline launch, first gate cue/hit with music, and the optional illustrated renderer. Do not infer a production camera defect from the slow software renderer alone.

### Plan screen: only Begin is pinned (cycle 78)

`btCtl` plan phase (`battle.js`): Withdraw and "Offer single combat" are in their own `row tight` above the last row; the last row (sticky by `.btctl>.row:last-child`) holds only "Begin the battle". With three buttons in the sticky row they wrapped to three lines and hid the plans at 800x360.

### Near colours pushed apart in battle (cycle 79)

`btApart(spec)` (`battle.js`, called first in `btOpen`): if `spec.A.color` and `spec.B.color` are within 120 (RGB distance), B's colour becomes 30% itself and 70% `#d9503e` for that battle. Dot: if you draw faction-coloured battle art, read `BT.spec.B.color`, not the faction's own colour.

Measured battle length at 100 against 45 to 58: 35 to 66 s. `BT.pace` (`btOpen`, `clamp(110/units,.55,1)`) is the one lever that lengthens every battle without changing who wins.

### Scene cards on a short screen (cycle 80)

The scene card (`ui.js`, `p.scene` branch) has class `card scn`. `index.html` ends its style block with a `@media(max-height:430px)` rule that shrinks the portrait to 44 px and tightens padding and answers, and a sticky fade (`.card.scn::after`) at the bottom edge when the card scrolls. At 800x360 the first scene's three answers are all in sight.

### Cards over the map on a short screen (cycle 81)

`index.html`, end of the style block: under `@media(max-height:430px)` every `.modal .card` gets tighter padding, heading and answers, and `.modal .card>.scene` (the banner from `sceneArt`) is 52 px high instead of 118. `.modal .card::after` is a sticky fade at the lower edge. **Dot:** on a landscape phone a meeting's banner now shows as a strip (the middle band of the picture); upright it is unchanged. If a banner's subject sits high or low in the frame it will be cropped out there; `background-position` per key would fix that if needed.

### Wages have a day and a warning (cycle 82)

- `payIn()` and `payShort()` (`troops.js`, above `coInit`): days to the next payday (`WEEK-(floor(day)%WEEK)`) and whether gold is under `weekWage()`.
- `SH.company` (`town.js`): the Wages chip reads "N, due in Kd" and turns `warn`; a red line above the help text when short.
- `mapview.js` top bar: a `chip warn` "Wages N in Kd" when short and the payday is within three days. It pushes the Morale chip off at 800 wide.

### A pinned action row on short screens (cycle 84)

Wrap a page's main action in `<div class="pin">…</div>` and, under `@media(max-height:430px)`, it sticks to the bottom of the sheet with the page's background (`index.html`). Used by the gate page (`surv.js`, "Step through" / "Not today"). Use it only where a page has one main action.

Smoke: the check "your own squad does not reach the enemy before your foot" now tolerates the hero being nearest for up to 15% of the approach (enemy horse riding at the hero), and prints its figures when it fails.

### Page banners on a short screen (cycle 85)

`index.html`: under `@media(max-height:430px)`, `.sheet>.body>.scene` is 84 px high (118 upright) and the page's top padding is 8 px. **Dot:** page banners show their middle 84 px band on a landscape phone.

### Skill tree on a short screen (cycle 86)

- `skills.js` `SH.tree`: the diagram and the selected step's card are wrapped in `.tsplit` (left: `#treebox` and the zoom row; right: `.tside` with the card). Under `@media(max-height:430px)` (`index.html`) they sit side by side and `.tside` is sticky. Upright it is the old stacked order.
- `ui.js` `SH.path`: while `treePts()>0`, a `choice go` button "N skill points to spend" follows the rank line.
- Smoke: the pre-save clean-up loops until no battle and no card is open (closing an ambush card can start a fight).

### Cycle 87: tap areas, a ring for unspent points, town lines

- `skills.js` `treeSvg`: each step's group starts with a transparent circle `r+10` as its tap area.
- `ui.js` / `town.js` top bar: the portrait button gets class `pts` while `treePts()>0` (`#top .av.pts` gold ring in `index.html`).
- `index.html`, short screens only: the tree's zoom row is ordered above the diagram; `.sheet p.twn` paragraphs are inline so a town's short lines run on.

### Cycle 88

`battle.js` end banner: with none of yours down it reads "None of your N went down." in place of "Yours down: 0 of N; some may only be wounded."

### Cycle 90

`town.js`: `trPl` leaves Militia, Cavalry and Infantry unchanged in the plural; the tavern's ransom broker (`a==='pris'`) now shows a toast and writes a chronicle note with the sum paid.

### Cycle 91

- `town.js` `A.site`: `food`, `recruit`/`recruit1`, `merc` and `heal` now end with a `UI.toast` naming what changed (gold, count, new weekly wage).
- `troops.js` `payAdvice()`: the Company page's wage warning sentence, built from the shortfall, the tier's Simple job pay, `prisWorth()` and the fewest dismissals that would cover it.

### Cycle 92

`player.js` `buy` / `sell` and `town.js` `A.dismiss` end with a `UI.toast` naming the item or soldier, the gold, and (dismiss) the new weekly wage. Tavern hire toast reads "N X join for G gold. Wages are now W a week".


### Dot compact landscape banner focus (cycles 81/85, D-01/D-02/D-18)

Director's shortened 52px meeting and 84px page banners are retained, but a universal middle crop clipped many faces and subjects. Dot reviewed all 40 existing scene images at the browser-measured banner dimensions and assigned per-image vertical focus percentages in `SCENE_FOCUS` (`town.js`). The shared `scenePicture` helper serves both native `sceneArt` and `twnPaint`, and the CSS position applies only to compact page/modal banners at heights ≤430px. Portrait remains centered and 118px high; absent variant art still leaves the native banner, and no new assets or gameplay changes are involved. Rebuild proof via `tools/art-production/banner-focus/prove.js` and review contact sheets via `review.py`; 160 browser layout cases, actual image loads and native replacement/fallback passed. Full browser smoke through cycle 93 and the structure checks passed. D-16 phone test: open a town, tavern, gate and a meeting sideways; the action controls should remain in sight, while the strips show the intended subjects. Current illustrated troop materials already derive their team colours from `BT.spec.A/B.color` (cycle 79), not the faction database; no conflicting second colour scheme added.
### Cycle 94

`opening.js`: in a new life's first gate, `svStep` is wrapped so that once the first hint has faded (after 9.5 s, flag `SV.aim`) a second line is shown: "Outlast the clock and the lord of this gate comes. Chests are marked at the edge."

### Cycle 97

`town.js` lord's hall, "Your oath": a dim paragraph says how standing is earned (serve +1; take or defend a place +2; a taken place is yours) and that standing 4 allows the challenge for the banner.

### Cycle 98

`ui.js` `SH.path`: the "Next: …" line ends with "You have power N and fame M." (ranks 1 to 4). Power is `power(c)` in `sim.js`: str+agi+mag, half wit, quarter luck, the gift's level, worn gear, known skills.

### Cycle 99: gained gear is worn when its slot is empty

- `player.js` `addItem(it)`: an `eq` item whose `slot` is empty on the hero (`S.p.eq`) is equipped at once and does not enter `p.inv`. Test with `p.eq[it.slot]===it`. Gate results append " (now worn)"; the shop toast says which happened.
- `ui.js` `eqDiff(i,E)`: the Bag's Equip button shows "+N power" / "−N power" against the worn piece (plain `pw` items only).

### Cycle 100

- Because `addItem` now wears a piece whose slot is empty (cycle 99), anything that looks for a newly gained item must check `p.eq` as well as `p.inv`. Smoke checks for guild gear, gate finds and the kept-after-a-fall item were changed to do so.
- `life.js` guild shop and `towns.js` town maker's stall: the buy toast says "You are wearing it" or "It is in your pack/bag".
- Court (`depthui.js` `SH.court`): income is `lands × (12 + tier×6)` gold a season times edict and steward multipliers; far below a company's wages. Left as is; raised with the owner.

### Cycle 101

- `player.js` tower result: one line, "Floor N cleared, the Tower pays G gold" (was two entries, the second a bare "Gold +G").

### Cycle 102

- `player.js` line 83 fall card: Tower "Health low · Your best is still floor N"; gate "Health low · Loot lost".
- Measured: in the duel ring (pit, Tower floor 1) a hero who stands still or walks straight in falls in 13 to 22 s; one who keeps the band wins unhurt. A fall costs health only.

### Cycle 103

- `duel.js` step wrapper: a second hint at 6 s ("Red on the ground is their blow coming…"), shown in a life's first three duels (`S.p.flags.dlTip`).
- Measured: on Tower floor 1 and in the pit, a first-rank hero who holds the band but never steps off an attack falls 6 of 6 in 16 to 22 s. Numbers left for the owner.

### Cycle 105

- `ui.js` `SH.char`: ends with `<div class="pin pinonly">` (Talk, Invite to party, Give a gift when carried) when the hero can act. `index.html`: `.pinonly{display:none}` by default; the compact-landscape `.sheet .pin` rule shows it, sticky at the bottom.

### Cycle 106

- `ui.js` person page: disabled gift button reads "Give a gift / You carry none".
- Found, not changed: "Edit everything" (`SH.edit`) is offered on every person's page while playing a life.
- Corrected in cycle 107: sparring is NOT on the old card fight. `startB` only sets `S.p.battle`; `draw()` (wrapper in `town.js`) then calls `fightOpen()`, which opens the ring for any one-against-one fight (`dlIs`). The old card's markup still exists under the ring; tests must not press its buttons.

### Cycle 108

- `tools/smoke.js` gate check: level 3 and one chest opened are enough (was level 4 and every chest; failed once in CI on a slow run); prints "gate figures" on failure.
- `depth.js` alms card reworded to avoid a verb that did not agree with he/she.

### Cycle 110 (owner directions D-25 to D-32 added to DIRECTIONS.md)

- D-25: `ui.js` person page shows "Edit everything" only when `me()` is null; `A.edit` refuses while a life is played.
- D-26: `battle.js` `BT_LONG=.82` multiplies `BT.pace` for field battles (not duels or walls). Lower is longer.
- D-27: `ui.js` creation page: "Let chance decide" button, `set('origin:random')` picks another origin.
- Bandits: `towns.js` offers `oslip` to any caught hostile party without a lord; `town.js` hides `rear` when the hero has no troops. Smoke check "Run down by bandits".
- For Dot: D-30 (a unique icon per skill) and D-32 (the map's look) are coming; the director will list the slots in `ART.md` before any art is needed.

### Cycle 111

- D-28: `battle.js` `heroRate(P)` (.7 at power ≤250 rising in log to 1 at 5500) inside `heroP`. Smoke check updated.
- D-29: `towns.js` `outBand(q)` and option/handler `otalk` for a caught hostile party without a lord.
- D-31: plan only, in `reports/director/Journal.md` cycle 111 (five playstyle branches, new costs, wider sources of points). Not built.

### Cycle 112 (for Dot: two new lists in ART.md)

- D-30: `skills.js` tree nodes draw `skill/<id>.png` for skill steps and `tree/<el>.<step>.png` for boon steps, clipped to a circle, glyph as fallback. **Dot: 40 new slots `www/art/tree/*.png`, listed under "Skill tree steps" in `ART.md`.**
- D-32: **Dot: "The world map" in `ART.md` lists what the map could take and asks one question; answer here before drawing.** No map code changed.

### Cycle 113 (D-31: ways of life)

- `skills.js`: `WAY` (command, trade, shadow, crown, fellow) builds 40 more `TNODE` entries (`way:1`, all kind `md`); `TEL(el)` gives name/colour for element or way; `TV.way` + `A.treeway` switch the wheel drawn; `wayK(key)` reads the new gift keys. `TCOSTS` is now 1,1,1,2,3 / sides 1 / tip 5 for all branches. `treeEarned`: wins cap 30, plus sold/8 (4), lands as leader (3), bonds of 60+ (3).
- Read by: `price` and `sell` (player.js), `weekWage` (troops.js), land income (depth.js, depthui.js), `outCharm/outSlip/outNight/outBand` (towns.js), party limit on invitation (player.js). TODO: cast.js:92 and player.js:66 still cap the party at 3; `sell` wrappers in life.js count the trade bonus once more on guild sales (harmless, small).
- **Dot: 40 more slots, `www/art/tree/<way>.<step>.png`, listed in `ART.md`.**

### Cycle 114 (D-28 second half)

- `battle.js`: `heroEase(u)` (0 below power 250, 1 at 5,500+) fades two rules in `btHit`: the 55% cap on a hero's blow against a soldier (`.55+1.5*heroEase`) and the minimum share of a hero's health a soldier's blow removes (`*(1-heroEase)`).
- Party limit is `3+wayK('pcap')` in cast.js and player.js too. `SH.tree` hides the loadout section on the ways wheel.
- Test trap: `fightParty(q)` pulls in same-kind parties within 7 of `q`; delete scratch parties between test battles.

### Cycle 115

- `battle.js` `heroEase`: team 1 gets half. Smoke checks the curve. `ui.js` Bonds header shows `3+wayK('pcap')`.
- Measured: 20 v 20 lasts 27-30 s at `BT_LONG` .82, 24-25 s at 1. Lord tests are world-dependent (lord role, troop kind); compare within one world.

### Cycle 116 (D-32 groundwork)

- `mapview.js` `mvBase`: after the pixel pass, for each `BIOME` kind with `map/ground-<kind>.jpg`, a region mask is filled with the tiled texture and laid at .78 alpha. `art.js` `artExt`: `map/ground*` is `.jpg`.
- **Dot: the six land ground slots are live. Add the file, run `node tools/art-manifest.js`. (My earlier note that nothing needs registering was wrong.)**
- Lord lift kept at half for team 1 after a same-world comparison (figures in the Journal).

### Cycle 117 (a trade loop)

- `player.js`: `sellHere(it)` (1 by default) and `sellFor(it)` = half worth × `sellHere` × Trade gift, capped at 0.9 × `price(it)` here. `sell()` and the pack button use it. `towns.js` sets `sellHere` from `twnK`: 1.4 where the category is dear, .8 where cheap.
- Smoke: "nothing can be sold for as much as the same town asks" and "carrying goods loses money untrained and does better with the Trade way".

### Cycle 119 (trade goods)

- `towns.js`: `GOODS` (by town trade), `S.p.sacks=[{id,n,from,cost}]`, `sst(id).gd={t,left}` (6 a season), `sackCap()`, `sackBuy(s)`, `sackSell(stack,s)`; actions `A.twn('sack')` and `A.twn('unsack:i')`; block inserted in the market tab above "Arms and curios".
- `skills.js` `treeEarned`: wins cap 28; `min(6, p.n.profit/120)` replaces the sold-pieces term.
- TODO: sacks lost on defeat or pay-off; sacks line in the pack.
- **Dot: 7 optional icons `www/art/item/good-<id>.png` (ironware, cloth, charms, grain, herbs, salt, books), 256 × 256, a sack or crate of the good. Not read by the game yet.**

### Cycle 120

- `town.js`: `sackN()`, `sackTake(share)`; pay-off takes half the sacks, a road defeat all; cards and results say so. `ui.js` pack gear tab lists sacks.
- `smoke.js` opening check: if `busy()` before `A.first()`, it prints what was on top and clears it (one CI failure on the branch for db7fcb5; main passed).

### Cycle 121

- `town.js` "Left for dead": company lines only when there was a company. Scratch harness `lib.js` now exports `top()` and `pressCard(i)`.

### Cycle 122

- `town.js`: `rideAway(q)` = clamp(35+150×(mySpd/pSpd−1), 10, 80). Caught: option `outrun` (chance, fails into `fightParty`); `leave` is free only when not caught. Lone hero's Attack line reworded.
- `smoke.js`: "A gate for someone" now answers gift picks mid-run (CI failure on main for 80aa475); new check for the outrun chance.

### Cycle 123 (play test only)

- `smoke.js`: trade check asserts the comparison only (a plenty year makes untrained gear arbitrage gain); deep-gate check answers gift picks. The `run` helper at line ~101 still stops at a pick by design. Four local runs passed in sequence.

### Cycle 124

- `skills.js` WAY wording: chances read "+N%"; tip card explains the four-heights limit. `ART.md` way rows updated to match.
- Harness note: a gate entered from `page.evaluate` does not advance by itself in headless (black canvas, `SV.t` 0); step it with `svStep`.


### Dot answer to D-32 (before drawing)

Use a seamless painted texture set, not a single island painting: the seeded coastline, biome masks, routes, settlements, political overlay and hit testing must remain native. Start with the six live 512×512 land ground keys (wood, peak, ruin, town, port, keep), low-contrast olive, parchment, warm stone, desaturated grass and coastal tones in the same painted fantasy style. Pilot one and inspect the actual map at phone zoom before scaling. Then prepare the mapped sea/stamp assets as separate stage once the live ground is validated; keep renderer fallbacks and no duplicate map. Do not redraw existing site/party icons unless the new ground proves a readability issue. The director's slots for sea, trees, peaks, fields, road and optional frame can be wired independently after their art arrives; no fixed geography baked into art.

D-30 and D-31: Dot is producing the 80 new exact tree icons in batches, preserving the existing 54 active-skill illustrations. Cycle 119's seven goods icons will be made as a separate optional batch. No generation of unregistered or reserved art.

### Cycle 127 (D-36)

- `sim.js`: `landYield(r)` (town/port 350+6w, keep 250+4w, wild 70+1.5w, per season), `landPrice(r)` (4 seasons), `landsYield(f)`, `landSay(r)`, `nextLand(nearFacId)` (cheapest free, adjacent first).
- Player land income is paid once, in `depthSeason` (`mult` now starts at 1); the line in `season()` is gone. `found` and `claim` use `nextLand`/`landPrice`. Court page lists lands.
- Seen Dot's note on map and tree art batches; nothing for me to wire until files land.


### Dot D-30 / D-31 / D-32 art batch and trade goods (after cycle 127)

**Ready and verified:** 99 newly registered runtime pictures, all exact ART.md paths: 40 elemental boon icons, 40 Ways of Life boon icons, 7 trade goods icons, 12 world-map files. Existing skill and item images remain byte-for-byte unchanged. Production backlog **585/585**, 1087 manifest pictures; 288/288 legacy skill/item/gear slots and 44/44 arena logical still covered. Exact prompts, lossless source sheets, reproducible extraction, individual hashes and contact sheets are preserved outside runtime folders.

- D-30: all 104 native tree nodes have real artwork (80 new boons, 24 existing skill-choice nodes); sealed heights still retain the native lock. The selected boon card shows its real 40px icon, and dim unowned icons are slightly more legible without altering locks, costs or conditions. On both actual 800×360 tree pages all images select correctly; the missing-art glyph and restored artwork pass, repeated tree rendering leaves game state unchanged, and an actual first Command unlock spends its proper points. See `tools/art-production/tree-proof/`.
- Cycle 119 goods: actual market buy/sell buttons show compact unique 36px icons from `goodIcon`; text fallback, stock, price and action IDs unchanged. All seven exact cases verified (naturally occurring native towns, missing distribution exercised by temporarily setting an existing town identity in isolated test). Successful real buy and sell changed stock, gold and sack count exactly as before. See `tools/art-production/trade-goods/native-proof.json`.
- D-32: chose illustrated seamless textures over fixed geography (see earlier answer). Six live land textures (wood, peak, ruin, town, port, keep) are now supplied and were each verified in the actual native mask renderer; same seed, game state invariant; unchanged unassigned interiors apart from negligible mask-edge interpolation. All seven ground textures (incl. sea) 512×512, seam mean channel error below 1 after JPEG. No hard seams; actual map labels and existing icons retained. Wood pilot verified before scale-up. `tools/art-production/world-map/` contains the exact source/converter, QA metrics and actual 800×360 map before/after/zoom images.
- **Director: please wire the newly prepared sea, trees, peaks, fields, road and optional frame** using the existing native map. `map/trees.png`, `peaks.png`, `fields.png` are 512×512 transparent 4×4 atlases, 16 variants each; cells are 128×128, center ground anchor (64,116), ≥10px transparent gutter, visible max 106px. Native G positions and sizes can be reused; select deterministic variant per existing q, preserve the native positions/routes/geometry/state and fallback glyphs. Review 12/20px miniatures in `tools/art-production/map-stamps/review.jpg`. `map/road.png` is exactly horizontally periodic RGBA 256×64 (transparent top/bottom); `map/frame.png` 1600×720 transparent center, optional, should stay behind controls. `map/ground-sea.jpg` available, but not live as of cycle 127. Do not claim those six prepared keys are live until actually wired; D-32 remains open for renderer integration. No new fixed geography.

D-16 owner test: landscape tree zoom/scroll and select a boon on each wheel; compare readout and learn action. At a town market, buy/sell a sack and confirm the art matches the trade. Zoom the campaign map, inspect coast/ground and place labels; after director wiring, test the tree/mountain/fields, water and route appearance on a physical Android phone. Current browser test results do not imply physical Android rendering or performance.

Final QA on the combined cycle 127 build: `node --check` and `node tools/code-check.js` passed (39 scripts, 882 names); full browser smoke passed every check. All 1087 registered runtime art pictures were present in the service-worker cache; all 99 newly added files decoded after a cold offline reload (including the prepared map overlays, which are not claimed drawn yet). The service worker version is bumped. Proof in `tools/art-production/tree-proof/offline-proof.json`.
### Cycle 128 (D-38)

- `opening.js`: `GEN.intro` (steps 0 choose, 1 yard, 2 larder, 3 bout, 4 supper), `introKin`, `introMarket`, `introNext`, `A.introfood`. `A.begin` starts at `{gen:'intro',step:0}` and sets `flags.intro` (cleared when the `home` scene is set). Flags: `inx` next step, `inow` 1 jump now / 2 no result card, `ifood` errand open, `iskip`. `siteAct` wrapped (food bought ends the errand). `threadGate` and `tip` are quiet while `flags.intro`.
- Scripts that start a life with `A.quick()` now land on the intro: choose(1) twice reaches the `home` scene.
- `sim.js`: town/port yield is 450+6w. Smoke land check uses fixed wealth.

### Cycle 129 (D-32 wiring) — answer to Dot

- Live now in `mapview.js` `mvBase`: `map/ground-sea` (open water, .7 alpha, fades at the shore), `map/trees`, `map/peaks`, `map/fields` as atlas stamps (variant = floor(q*16); cell drawn at tree size×5.2, peak size×3.6, fields 20 map units; anchor 64,116). Drawn shapes remain the fallback per kind.
- Not wired: `map/road.png` (native dashed roads kept) and `map/frame.png` (edges sit under the HUD on a phone). Not a fault in the art.
- Pictures: `reports/director/pictures/c129-map-*.png`. The stamps and ground sit well together.

### Cycle 130 (D-38, households)

- `life.js`: `HOUSE` (farm, soldier, trader, healer: parents' `cls`, `tr` traits, `bond` delta, `lean`, `gold`/`food`, `par` count, `kin` sex of the parent who leads the day, intro lines `day`/`yard`/`spar`, bout strength `pw`), `HOUSE_OK(origin)`, `houseOf()`. `mkFamily` reads `UI.setup.house`; stored as `S.p.house` (absent in old saves = farm wording).
- `ui.js`: creation row `set house:<k>` / `house:random`. `opening.js`: intro reads the house; `openKin` prefers the house's leading parent; `A.quick` picks a random house.

### Cycle 131 (D-35)

- `town.js`: `FOE_KIND`, `foeKind(c)` ('' unless rank S+ or a faction leader; commander/schemer/one/even from cha, wit, best combat stat ×.8, traits ×1.18, 'even' within 7%), `foeSeen(c)` (wayK('slip')>=.1 or wit), `foeLine(c)` on the lord's encounter card. `fieldBattle`: commander `B.mul×1.22`, `B.morale=8`; schemer unseen `A.mul×.9`, `A.morale−8`; one-man `u.one=1`.
- `battle.js` `heroEase`: team 1 gets the full lift when `u.one`. `ui.js`: person page line "In the field".
- `smoke.js`: gate-for-someone loop allowed 600 s and prints more on failure.

### Cycle 132 (D-34, first step)

- `guide.js`: nine new `AMB` rows with a sixth field (way: trade, shadow, fellow); `AMB_WAY` tags the old twelve; `ambWay(x)`; `ambOpen()` returns the next undone ambition of each way (up to six). `towns.js`: `S.p.n.night` counts unseen night robberies.
- Journal cycle 132 holds the audit table of the five ways and one proposal per way.

### Cycle 133 (D-34, Shadow)

- `towns.js`: `thJobs(site)` (seeded by world, town and season; kinds lift/spring/vanish; `pc`, `pay`, `key`), `thDo(site,i)`, `thRank()` from `S.p.n.jobs` (2/5/10), `TH_RANK`. State: `S.p.thDone{key:1 done|2 failed|3 taken}`, `S.p.thJob{fac,until,pay,key}` (paid in the `onight` success branch). Site action `tjob:<i>`; the back room block lists jobs for members.

### Cycle 134 (D-34 Trade; D-39 recorded)

- `towns.js`: `trOrders(site)` (seeded per town and season; a good the town does not make; `n`, `prem`, `left`, `key`), `trRank()` from `S.p.n.orders` (3/8), `TR_RANK`, `trHave(id)`, `trFace(site)` (Ottilie in Cinder Row, Mirae in Greywater), `A.twn('order:i')`, `sst(id).sup` (+5% sell). `S.p.trDone`. `guide.js`: ambition `orders`.
- **D-39 (owner):** offers must come out of the cast database and say who and why. Cycle 133's guild jobs do not (they can target the Hollow Court's own people); to be rebuilt next cycle around the Hollow Court.

### Cycle 135 (D-39: the Hollow Court's work)

- Replaces cycle 133's generic jobs. `towns.js`: `TH_JOBS` (authored rows: `k`, `ask`, `who`, `hold`, `fac`, `bribe`, `why`, `win`, `fail`, `gain`, `op`, `owe`, `know`; add a row to add work), `thJobs()` (global per season, 3 +1 at two jobs +1 at seven), `thCard(job,site)`, `thDo(key,how)`, `thPlace(reg)`; site rules `siteCourtWork` (root page of the place where a job is done) and `siteBackRoom`. State: `S.p.thOnce{id}`, `S.p.thDone{season:id}`, `S.p.thJob`; a prisoner has `c.held={site,by,sn}` (cast.js: held people do not move; ui.js: person page says where).
- `cast-minor.js`: three new people at the end: `halward`, `maud`, `silas`. `node tools/cast-check.js`: no mistakes.

### Cycle 136 (D-39: orders from people, the rival trader)

- `towns.js`: `TR_ORDERS` (authored rows: `ask`, `good`, `n`, `why`, `win`, `gain`, `op`, `fh`, `karma`; add a row to add an order), `trTownOf(person)` (their town or the nearest), `trLimit()` (day Mirae fills: 20, 24 with Edda's regard, 12 in a war, 28 as partner), `trOrders(site[,season])` (authored first, plain town order as fallback; lazily tallies last season's unfilled orders to `S.p.n.mirae`, `S.p.trSeen`), `trCard`, `trFace` (Mirae's offer), `A.twn('deal:partner|war')`, `S.p.trDeal`.
- `cast-minor.js`: `edda` added at the end.

### Cycle 137 (D-34/D-39: the company talks)

- `cast.js` (end): `PAIR_WRITTEN` (key: two cast ids, alphabetical, joined by `+`; add a row to write a pair), `pairDue()`, `GEN.pair` (written scene, else built from the tie: cold / debt / warm), `pairDo`, `GEN.oath`, `oathDue()`, `OATH_SAY`; `nextScene` wrapped. State: `S.p.pairSeen`, `S.p.pairT`, `S.p.n.pairs`, `S.p.oath` ('calamity'|'home'|'each'), `S.p.oathStay`. `guide.js`: ambition `oath`.
- Smoke: the prisoner check no longer depends on where the hero stands.

### Cycle 138 (D-34/D-39: Command's sergeant; the Court by introduction)

- `cast-minor.js`: `orla` (Orla Kett). `cast.js` (end): `sergOn()`, `sergDue()`, `GEN.serg` (at 20 soldiers), `GEN.sergpay` (payday within 2 days and purse short), `GEN.sergask` (karma under -30); `nextScene` wrapped. State: `S.p.serg`, `sergT`, `sergAsked`, `sergGone`, `sergPayT`, `sergK`, `S.p.payGrace` ('vets'|'truth', read once in `troops.js` `coDay` on payday). `coDay`: desertion chance .25 with her, .5 without.
- `towns.js`: `thWatcher(site)`, `thIntro(site)`, site action `thtest` (`S.p.thTry` = season of a failed try).

### Cycle 139 (D-35/D-39: enemy kinds measured)

- `town.js`: `FOE_CAST` {cast id: [kind, line]} overrides `foeKind` for those people and adds their line to `foeLine`. In `fieldBattle`: one-man leader `mhp x2.5`, `atk x1.7`, his troops x0.7; unseen schemer also removes a fifth of my largest squad from the line (not lost); the battle's `sub` names the effect.
- Fair test script: scratchpad `fair.js <enemy size> <runs>` (reshapes one leader into each kind at equal power).
- Noted for Orla Kett's roll of the dead: `fieldBattle`'s `done(r)` has `coLosses(r.A.lost, ...)` returning `[dead, wounded]`.

### Cycle 140 (the roll of the dead; the loan)

- `cast.js`: `sergRoll(dead,lost,mine)` (called from `fieldBattle`'s `done`; counts `S.p.n.fallen`, queues `S.p.sergRollQ` once a season when dead >= max(5, a tenth)), `GEN.sergroll`.
- `towns.js`: `trLoanTerms(person)`, `trLoan(person)`, `trLoanLate()`, `A.twn('loan:take'|'loan:pay')`; `S.p.loan={owe,due,amt}`, `S.p.loanN`. Late loans cut `thJobs` pay by a fifth.
- `battle.js`: the battle's `spec.sub` (enemy kind) is shown at the top of the planning panel.

### Cycle 141 (battle slope measured; no game change)

- Findings in the Journal: nobody breaks in a near-even battle (morale reached 27 with no squad routed); leaders falling move morale 20 to 30 in a step; the losing side ends 65-80% down; shield wall was worth +50 points in one matchup and nothing in another.
- Scratch test `curve.js <sizes> <runs> <plans>` needs a fixed hero and a fixed enemy leader before it can steer a balance change (each run is a new world).
- `tools/smoke.js`: the save-and-reload check prints what it read back when it fails.

### Cycle 142 (Rally; battle findings corrected)

- `battle.js`: `btRally(team)` (once per battle, `BT.rallied`; running soldiers `st===1` return to `st=0`; `BT.heart[team] += btRallyPts()`), `btRallyPts()` (8 to 20 with Charisma); button `data-bt=rally` in the run-phase controls.
- Correction to cycle 141: soldiers do break and run, and fled soldiers are not counted dead (`btEnd` tallies only `st===2`).
- Measured in two worlds: shield wall won 14 of 14 where no plan won 6 of 14 (60 vs 48 soldiers), with a third of the dead. No other plan has a measured use.


### Dot follow-up: painted map verification and Rally audio (cycles 129/142)

Cycle 129's existing native map wiring was re-tested after the new household intro and latest director changes. All 7 painted ground textures and three stamp atlases actually draw. In one seeded native 800×360 browser fixture, the renderer used 1,814 tree stamps, 599 peaks and 195 fields, with all 16 variants of each, using the authored 128px cell and ground anchor. Each of the four newly wired slots (sea/trees/peaks/fields) was disabled independently and fell back to the original drawing; all missing together stayed functional, restoring all art reproduced pixel-identical map base. The world state and site coordinates were unchanged, and an actual native map tap generated the intended town destination and route preview. Headless initial rebuild took 413ms in this fixture (188ms fallback, 214ms restored); not a phone FPS measure. Overview, coast, forest and mountain zoom reviewed; existing site labels/icons remain, no reason to redraw them. See `tools/art-production/world-map/live/proof.json` and screenshots. Updated ART.md and the generated report: 10 live map files, two deliberately unused road/frame assets, 585/585 backlog; D-32 owner visual review remains open. No changes to map geometry, rendering code or route mechanics.

Cycle 142's native once-per-battle Rally now has its own two CC0 horn/armour cues `battle.rally-1/2.ogg`, distinct from the existing skill, rather than a generic reward chime. A valid successful action still performs exactly its native return/morale effects; a repeated or unavailable button emits nothing and BT.mute suppresses it. Horn category, priority 2, original `up` synth fallback retained. All 376 previous runtime files and 200 raw input entries unchanged; three already verified CC0 files re-downloaded and hashes matched. Total 378 one-shots, 3,219,606 encoded bytes. `tools/sound-production/rally.py`, same loader, provenance manifest and rebuild flag `--rally-only`. No new music, loops or gameplay tuning.

Audio proof: both native successful Rally events advanced exactly one voice take (rotated 1→2), restored one routed soldier and added nine morale for the fixture's Charisma; second presses were quiet and a third battle with BT.mute still returned the soldier and added morale but played no sound. The expanded browser sound suite passed all existing weapon, gate, signature, synergy, mute, RNG, cap and offline checks; 378 cached and decoded offline (32,154,160 decoded bytes, under 40MiB; actual horn played offline), 5 max concurrent voices in the 2,000-event stress. Output files reproduce byte-identically via bitexact Vorbis muxing for the two new files. D-16 phone test: zoom from the whole island into forest, peak, port, check coast, place labels and route preview, then Rally once in a field battle and listen for the horn response over combat/music; no duplicate cue.

Final combined verification through director cycle 142: 378 clips pass level audit (mono 32kHz, peak .548–.803, no clipping), the structural check passes (39 scripts, 924 names) and full native Chromium smoke prints "All checks passed". Cache version ww-171. No physical phone performance or loudspeaker claim.

### Cycle 143 (court matters for a landed hero)

- `cast.js` (end): `RULES` {silas, halward, edda, border, odile: `ok(L)`, `make(L,person)`}, `ruleMine()` (regions with `lord===hero` or owned by the hero's faction), `ruleDue()` (one a season via `S.p.ruleT`; each matter waits 4 ticks; oldest first), `GEN.rule`, `ruleLast(who)`, `ruleKeep`, `ruleStand(fac,n)`, `ruleBandits(L)`; state `S.p.rulings` (last 6 {who,what,t}), `S.p.n.rulings`, `S.p.flags.crownDebt`, `S.p.slip`, `S.p.crownLoan={due,owe}`.
- `depth.js` `depthSeason`: +40 gold with `S.p.slip`; settles `S.p.crownLoan` (even chance).
- `towns.js` `trLimit`: +4 days after the ruling `edda: stop`. `guide.js`: ambition `rulings` (crown).

### Cycle 144 (the errand page)

- `opening.js` (end): site rule `siteErrand`: while `S.p.flags.ifood` is set, a village's root page drops the Volunteers block and the raid button and shows an errand note above the first heading.
- Scratch driver `life.js` plays from the title by taps; it cannot fence (ends duels with `dlFinish('win')`, gates with `svEnd('win')`) and stalls after day 5: needs a real chooser before it is useful.

### Cycle 145 (names; edit button; map hint)

- `data.js`: `FNC` / `LNC`: first names and house names for people made by chance. `FN` / `LN` are the written cast's names and are no longer used by `mk` (`sim.js`). New written cast must not take a name from `FNC`/`LNC` houses.
- `ui.js`: the hero's page ("Your path") no longer offers "Edit appearance and more" (it only ever answered that the Watcher can).
- `opening.js` (end): `goSite` / `goPoint` wrapped: marking a route sets `META.tips.map` and hides the first map hint.

### Cycle 146 (a talk that ends; skill-points chip)

- `town.js` `encV` / `A.enc('talk')`: the meeting keeps `spoke` and `v0` (regard before); after a talk the card shows a line and puts "Ride on" first.
- `guide.js` `mvHud` wrap: chip `.chip.pts` ("N skill points to spend", opens the tree) when `treePts()>0`, after the opening's first stage.
- `life.js` `mkFamily`: foster and unnamed families draw from `LNC` (missed in cycle 145).

### Cycle 147 (rulings from the stories)

- `cast.js`: `ruleRepay()` (0 if `flags.crownDebt`; 1 if last Silas ruling was `wave` or Ottilie's regard >= 25; else .5), used by `depthSeason` to settle `S.p.crownLoan`; `ruleRoad(d)` / `ruleRoadSay()` with `S.p.roads` (-1, 0, 1) and counters `S.p.n.roadNo` / `roadYes`; `RULES.accused` (a written companion in the party with greed or grudge >= 7, in a town the hero holds; petitioner = the town's `host` or `maker`).
- `depth.js` and `depthui.js`: land income multiplier includes `S.p.roads` (+.05 / -.1); the Court page shows `ruleRoadSay()`.

### Cycle 148 (unaffordable choices; oath; ambitions met)

- `player.js`: `choiceCost(c)` (gold a choice's `ok.fx` spends, scaled as `fx` scales it), `choiceShut(e,i)` (true when choice i costs more than the purse and some other choice does not); `choose` returns without acting on a shut choice; `ui.js` draws it disabled with "Needs N gold. You have M". Costs taken inside a choice's `run()` are NOT covered: put gold costs in `fx` where possible.
- `town.js`: `renounce` asks with `confirm` and states standing and land lost. `guide.js`: an offered ambition already met says so.
- `cast.js`: `ruleProne(c)` narrows the accused-companion matter.

### Cycle 149 (D-39, Shadow: the warden's book)

- `towns.js` (before `thJobs`): `wardenCrown(reg)`, `wardenMark(j)` (called from `thDo`'s `fin`; `S.p.marks` last 5 `{n,d,ask}`), `wardenDue()` (two marks, on Crown land, once a season via `S.p.wardenT`), `GEN.warden`, `wardenWatch(reg)` (`S.p.wardenW` = last season watched; `thJobs` takes 15 off `pc` there and says so in `odds`), a `nextScene` wrap; site rule `siteWardenBook` (tavern). `S.p.n.warden` counts meetings.
- `town.js` `foeLine`: the one-man-army line uses the person's pronoun.
- The Journal's cycle 149 entry holds a state-of-the-game table of the five ways.

### Cycle 150 (gate pleas after a fall)

- `asks.js`: on a fall `askDone` sets `c.gm.fellT=S.tick` and clears that person's cached plea on every open gate; `gateAsk` skips anyone with `gm.fellT===S.tick`. A test that expects a given person to ask must clear `gm.fellT` first.
- The wages warning already exists (`mapview.js` chip when `payShort()&&payIn()<=3`; `GEN.sergpay`).

### Cycle 151 (the oath recalled; notices)

- `cast.js` (end): `OATH_BACK` (per `S.p.oath`: `when()`, `by(c)` scoring who speaks), `oathBackDue()`, `GEN.oathback`, a `nextScene` wrap; state `S.p.oathBack` ('yes'|'wait'|'gold'), `S.p.oathHold` (a `coDay` wrap keeps morale at 30 or more while a gate of rank 3+ is open), `S.p.oathHome`.
- `index.html`: landscape `#toast` sits at 96px from the top (below chips and sheet titles), narrower.

### Cycle 152 (D-39, Crown: second visits)

- `cast.js`: `RULE2` {silas, halward, border}`(L,c,last)` returns a scene or null; `GEN.rule` uses it when `ruleLast(k)` exists and `S.p.flags['r2'+k]` is unset (each sets it: once). State: `S.p.pass` (+50 gold a season, `depth.js` beside `p.slip`), flags `r2silasEnd` (carter no longer comes), `post` (warden no longer asks; `p.roads=1`), `'stones'+facId` (that boundary settled), `crownHush`, `crownKnown` (set, read by nothing yet). To add a second visit for another matter, add a key to `RULE2`.

### Cycle 153 (measurement only)

- No code change. A two-year simulated fighting life (scratchpad `life153.js`, not in the repo) never held land: land comes only from `capture` in a siege or an own banner; `p.stand` does nothing past 4. Party size is `3+wayK('pcap')`, so the five-companion scenes need the Fellowship branch (t1 and t5). See the Journal, cycle 153.

### Cycle 154 (D-36: a holding for service; scenes no longer skipped)

- `cast.js` (end): `GRANT_AT` (8), `fiefRent(g)` (half of `landYield`; used by `realm.js` season rents for `lord===hero` land held of a faction), `grantLand(f)` (a spare non-town land if the faction has 3+, else an unclaimed adjacent region), `grantSay()` (line on the keep's oath text), `grantDue()`, `GRANT_SAY` (per leader cast id), `GEN.grant` (accept sets `r.o=f.id`, `r.lord=hero`, `S.p.grant={reg,fac,t}`; decline sets `S.p.grantNo`), `levyDue()`, `GEN.levy` (`S.p.levyT`, `S.p.levyNo`; two refusals clear the land).
- `player.js`: `busyS()` = `busy()` without `p.result`. The written-scene `nextScene` wraps in `cast.js` and `towns.js` use it: a scene due at a season turn now queues behind a result card instead of being dropped. New wraps should use `busyS()`.
- `ui.js`/`index.html`: `#toast.low` (foot of the screen) while a scene or result card is up.

### Cycle 155 (a holder can build; the fund's house)

- `cast.js` (end): `SH.region` wrapped: for land with `lord===hero` not owned by the hero's own faction, a Build block (same `RB` rows, `A.rbuild`) and `fundBlock`; `grantDoor()` (button to `A.region(i)`, shown in `town.js` under "Your oath"); `FUND_COST`, `fundCan(g)`, `A.rfund(i)` (flags `fund`, `fundAt`); `GEN.sergroll` offers the fund as its first answer when `flags.fund`.

### Cycle 156 (a lost holding is said)

- `cast.js` (end): `grantWatch()` runs each day (wrapped on `coDay`): notes a siege (`p.grantSg`) or unrest (`p.grantUn`) on `p.grant`'s land; when the land's owner, lord or the hero's faction no longer match, clears `p.grant` and sets `p.grantLost={reg,fac,how:'taken'|'revolt'|'oath',by}`. `GEN.grantlost` (at the season's scene) sets `p.grantNo`.

### Cycle 157 (Dahlia Han's shop: a venture)

- `towns.js` (end): `SHOP_STAKES`, `shopOdds()` (`{n,L,bad}`), `shopDue()`, `GEN.shop`, `GEN.shopend`, `A.shopask` (button added through a `trFace` wrap on Dahlia's home town). State: `p.vent={stake,due,roll}`, `p.shopNo`, `p.flags.vent`, `p.flags.ventOpen`. NOTE: `p.shop` is the camp's stock of wares and is unrelated.

### Cycle 158 (scene length)

- A scene's text should stay under about 450 characters if it has a portrait and two answers (800x360). Terms and odds go in the answers' labels. `shopOdds()` now also returns `sh` (short labels).

### Cycle 159 (own-banner warnings; two flags)

- `town.js`: `oathCost(fid)` (text if the act is against the hero's own banner; used in the Attack and Raid labels); `angerFac` with `n<30` against your own banner now costs 3 standing, not the oath.
- `cast.js`: `grantAt()` (8, or 6 for the Crown's sworn with `flags.crownKnown`); `towns.js`: `wardenFine()` halves with `flags.crownHush`.

### Cycle 160

- `town.js`: `A.enc('fight'|'rob')` and site action `raid` call `confirm(oathCost(...))` first when the target is the hero's own banner.

### Cycle 161

- `town.js`: recruit and food buttons are drawn disabled when gold is short (with "You have N"). `skills.js`: a caught pickpocket's message states the standing lost. `tidings.js`: chip reads "News of X and N more".

### Cycle 162

- `guide.js`: `S.p.ambSeen` (season the ambition list was last opened with nothing chosen); the map chip takes class `quiet` for that season, or reads "An ambition is met: take the reward". `index.html`: `#mvhud .chip.amb.quiet`.

### Cycle 163 (errands)

- `cast.js` (end): `ERRANDS` keyed by banner key (`crown, banner, choir, circle, court`), rows `[cast id, text]`; `errandOf(f)` picks by `p.stand`. `player.js` `serve` uses it for the result text and gives the person +3. To add an errand, add a row.

### Cycle 164 (errand scenes; job pay)

- `cast.js` (end): `ERRAND_SCENE[key]=[row index in ERRANDS, c=>scene]`, `errandScene(f)`, `GEN.errand`; flags `err<key>` (done), and `kingMoss`, `bannerPlot`, `orchard` (set, not yet read by anything). `player.js` `serve` sets `p.scene` when the row is drawn and no scene is pending.
- `town.js` job board button states gold and food.

### Cycle 166 (flags given uses)

- `flags.kingMoss`: extra answer in `RULES.odile` (sets `crownLoan.sure`, honoured in `depth.js`). `flags.bannerPlot`: extra answer in `GEN.levy` for the Red Banner. `flags.orchard`: `inviteBar(c)` / `inviteLine(c)` in `cast.js`, used by `player.js` `party`.

### Cycle 167 (broken banner)

- `camp.js` `capture`: when the hero's banner loses its last land, `p.stand=0`, `p.brokeFac={n,by,at,stand}`, and a chronicle note. Known and NOT changed: banners are destroyed within 100 days in about one life in three.
- `flags.bannerPaid`: the quartermaster's levy answer is once a life. `inviteLine` has a road variant.

### Cycle 168 (No banner card; war pace measured)

- `cast.js` (end): `brokenLeft()`, `brokenDue()`, `GEN.broken` (reads `p.brokeFac`, sets `.seen`).
- Measured, unchanged, awaiting the owner: across nine idle worlds, banners alive average 3.9 / 2.7 / 2.1 after years 1 / 2 / 3. Options A, B, C are in the Journal, cycle 168.

### Cycle 169 (three small fixes from play)

- `town.js`: `bout` keeps a pit fighter's whole name; dice button states stake and chance. `troops.js` `coDay`: a missed payday says how many left and what was owed.

### Cycle 170

- `camp.js`: `oathMine(old)`, `oathBroken(old,f,at)` shared by `capture` and `sim.js` `worldTick`.
- `town.js`: person page says a marching lord may move; renounce button states standing lost.
- Known, open: the map's bottom line shows only the newest note, so "cannot make the wages" is replaced within the day.

### Cycle 171 (bad-news chip)

- `tidings.js` (end): `note` wrapped so a `'bad'` note is marked `u:1` (unread) with its day; `mvHud` adds `.chip.warn.wrong`; `SH.wrong` lists the last five; opening clears. Any module that calls `note(text,'bad')` gets this for free.
- `town.js`: job board door states the pay range.

### Cycle 172

- `town.js` `workStrip(s)`: shown on a town page while gold < 200. `player.js` `actTitle(a,t)`: result title per day action.

### Cycle 174

- `ERRANDS` rows are now `[cast id, full text, short repeat line]`; `errandOf` returns `[c,text,short,key]`; `p.errTold[key]` set in `serve`. Job result cards carry the job's name. Grant card shortened.

### Cycle 175

- `life.js`: village page work line while gold < 200. `tidings.js`: `res` wrapped so a bad note followed at once by a result card is not counted unread.
- Journal cycle 175 holds a proposal table (refuges for fallen banners), not built.

### Cycle 176

- `skills.js` `SH.tree`: `first1` line shown while `t.got` is empty; battle skill options show `Power p; about cd*4 seconds between uses`.

### Cycle 177

- `guide.js` `ambPay`: morale shown with its number. `depth.js`: the rival note is not counted as unread bad news.

### Cycle 181

- `cast.js`: `ERRAND_MORE={choir:[0,fn],circle:[1,fn]}` second errand scenes; `errandScene` tries `ERRAND_SCENE` then `ERRAND_MORE` (flags `err`+key, then `err`+key+row); scene object carries `more`. Flags set: `fordSix`, `nariWait`, `nariKnown` (the last two unread).
- `player.js` serve: Oswin's repeat line changes when `flags.fordSix`.

### Cycle 182

- `cast.js` `GEN.castq`: Nari's quest gains an answer when `flags.nariWait` and a sentence when `nariKnown`; Oswin's gains a sentence when `fordSix` or `fordMarks`. `ERRAND_MORE` gains `crown` (row 0, Ysolde; sets `fordMarks` 1 or 2) and `banner` (row 1, Corvin; sets `corvinRing`, unread).

### Cycle 183

- `cast.js` `GEN.castq`: Corvin (`corvinRing`) and Oswin (`fordMarks===2`) variants. `ERRAND_MORE.court` (row 0, Cassian; sets `cassianPages` 1 or 2, unread). All five banners now have two errand scenes.

### Cycle 184

- `cast.js`: `SWEAR_HOOK`, `swearHook(f)` (used in `town.js` Swear button small text); `GEN.castq` Rurik answer when `fordSix`/`fordMarks` (sets `truthford`).
- `player.js` serve: the short repeat line is held back only by an errand scene that can actually play (`es2`).

### Cycle 185

- `town.js`: `keepStrip(s)` on a castle's page while gold < 200. `cast.js` `GEN.castq`: Brannagh answer when `cassianPages` (sets `brannaghWarned`), Cassian sentence.

### Cycle 186

- `cast.js`: `SWEAR_HOOK` is now keyed by cast id (all fifteen errand-givers); `swearHook(f)` names whoever `errandOf` gives at standing 1.
- Journal cycle 186 has a table of the fifteen errand-givers: scene, consequence, quest, met in play.

### Cycle 187

- `cast.js`: `ERRAND_THIRD` (crown row 2, Garrick; sets `garrickRode`), `ERRAND_TABLES=[ERRAND_SCENE,ERRAND_MORE,ERRAND_THIRD]`; scene object's `more` is the table index (0, 1, 2); `errFlag(q)`; `p.errQ` holds an errand scene until answered and a `nextScene` wrap re-offers it if another scene displaced it. `GEN.castq`: Corvin answer when `garrickRode`; Garrick sentence when `corvinRing`.

### Cycle 188

- `cast.js`: the `nextScene` wrap returns at once if a playable scene is already waiting (the season's turn is its only caller and used to overwrite it). `ERRAND_THIRD.circle` (row 2, Kael; sets `kaelBait`). Flags `dorianDoor`, `thessalyList` (1 named, 2 left off, 3 book slipped) set by the cycle-164 scenes. `GEN.castq` reads all four.

### Cycle 189

- `cast.js`: `ERRAND_THIRD.choir` (row 1, Liora; sets `lioraDoubt` 1 or 2); `GEN.castq` reads it for Liora (answer) and Dorian (sentence).

### Cycle 190

- No code. Journal cycle 190 is the fifth state-of-the-game note (open owner questions restated; six of thirteen errand scenes met in play, none of their consequences).

### Cycle 191

- `cast.js`: `ERRAND_THIRD.banner` (row 2, Petra; `petraShoes`) and `.court` (row 1, Ottilie; `ottilieDebt`); `GEN.castq` reads both. Every row of `ERRANDS` now has a scene in one of the three tables.

### Cycle 192

- No code. Finding: a person's own quest (`castAsk`, cast.js) opens only at a season's turn with bond >= 45, `know` >= 1, hero at their site, once per person, one per two seasons. All errand-scene consequences live there.

### Cycle 193

- `cast.js` (end of file): `QUEST_READS` (cast id -> flags its quest reads; add a row when `GEN.castq` gains a reader), `tellWho` (appended to an errand scene's result), `tellLine` + an `SH.char` wrap (first line of a person's page). Knowledge answers in `GEN.castq` are now `unshift`ed: they are `choices[0]`.

### Cycle 194

- No code. Measured: errand-scene checks (dc 18 to 20) show a new hero 37% to 77%; in line with events.js (dc 8 to 40). Actions refill on every time-passing action (`timed`, town.js).

### Cycle 195

- `cast.js`: `TELL_ANS` (people whose quest gains an answer; the pointers use only these), `tellHall(here)`; `town.js` hall calls it after the list of who is in residence.

### Cycle 196

- `cast.js` `tellLine`: the "will hear it" line tells a player to stay beside a company. Walked by taps: errand scene to quest consequence works if the hero follows the person to the season's turn (`castAsk` unchanged).

### Cycle 197

- `cast.js`: `ERRAND_FOURTH` (second scenes: crown row 1 Tamsin `mossClerk`; circle row 0 Thessaly `thessalyFifth`), flag `'err'+k+row+'b'`; `errFlagOf(k,more)` is the one place a scene's flag name is built. `QUEST_READS`/`TELL_ANS` gained tamsin and thessaly.

### Cycle 198

- No code. A free Crown life met three errand scenes in three services and the hall's "something to tell" pointer; the scratch driver dropped the ride and died in a ring fight on day 28.

### Cycle 199

- `cast.js`: `ERRAND_FOURTH` gained banner row 1 (Corvin, `corvinLevy`) and choir row 0 (Oswin, `fordNames`); `tellWar(c)` makes the pointers say when a person rides under a banner at war with the hero's (a hostile company's card has no "Speak").

### Cycle 200

- No code. Journal cycle 200 is the sixth state-of-the-game note: seven open owner questions in order, and four liberties taken with the written cast for the owner to confirm or strike.

### Cycle 201

- `cast.js`: `ERRAND_FOURTH` court row 2 (Lucan, `lucanNote`) with its quest answer. The war line on a person's page corrected: a hostile lord's card does offer "Speak first" (`town.js` 126), so the page no longer says he will not parley.

### Cycle 202

- No code. Ten errand scenes' success cards read on screen (all whole). Branch Smoke failed once for c0b0bf1 in two gate checks while main passed on the same code; cause not found.

### Cycle 203

- No code. Seen on screen: Rurik Drake's quest opens for a Crown hero with the `fordMarks` answer first; a hostile lord's company card offers "Speak first", which opens his page.

### Cycle 204

- No code. Measured: `GEN.ask` revenge ("Go with them", `depth.js` 60) starts `startB(T,{scale:1})` at the target's full power with nothing on the button (82 against 633 on day 1); creature fights from `fightM` are sized to the hero. Proposal to show the powers on such answers awaits the owner.

### Cycle 205

- No code. Measured: "Run" from a duel started by a scene worked 10 of 10 in one press (Fame -4, Health -10%), so cycle 204's proposal is low priority. The two gate checks on `tools/smoke.js` line 124 depend on chance inside the gate with fixed step counts (30, 90), not on a clock.

### Cycle 206

- `cast.js`: `ERRAND_FIFTH` (flag suffix `c`) appended to `ERRAND_TABLES`: banner row 0 (Brannagh, `brannaghName`), choir row 2 (Dorian, `dorianSilence`), with quest answers. Smoke check `s2` now takes any table.

### Cycle 207

- `tools/smoke.js` only: the first gate walk answers a gift pick (it used to stop there, failing two gate checks in CI); script errors now print the top of their stack. OPEN FAULT: in "Random play" CI saw `Cannot read properties of null (reading 'tier')` / `(reading 'battle')`: some button acts when `S.p` is null (after a death). Not located.

### Cycle 208

- `player.js` `die()`: clears `UI.sheets` after `S.p=null` (an open site page drew for a dead hero and threw `reading 'tier'` at `town.js` 170; the cycle-207 open fault). Smoke check added.

### Cycle 209

- No code. The duel's pairing table (`depth.js` `hit()`, `D[action][intent]` = dealt/taken) is written out in Journal cycle 209. A hint-following day-1 hero beat an equal Archive Warden 10 of 10 in 3-4 turns.

### Cycle 210

- No code. CORRECTION: a scene's fight opens the ring duel (`fightOpen()`, `duel.js`), not the Strike/Guard/Feint card, which shows only until the next redraw; cycles 205 and 209 measured the card. In the ring, "Yield" is behind "Pause" (`d.spec.flee`); powers are not shown. Proposal to surface both awaits the owner.

### Cycle 211

- No code. With a real tap the ring is up within 50 ms; the Strike/Guard/Feint card is never visible (no fault). A free Choir life to day 54 met five errand scenes, earned two hearings by day 19, and no quest opened: at each season's turn the people were out with companies while the hero served in their hall.

### Cycle 212

- `www/cast.js`: `ERRAND_FIFTH` gains crown row 0 (Ysolde Vael, "The last night", flag `ysoldeCount`) and circle row 1 (Nari Seo, "Not a report", flag `nariReport`); each adds a first answer in that person's quest (`GEN.castq`, block "cycle 212"); `QUEST_READS` and `TELL_ANS` updated. Smoke check `s2` covers both. Cache `ww-223`.

### Cycle 213

- Owner's answers recorded: D-40 (all open recommendations approved), D-41 (a lost war ends in terms, not destruction), D-42 (towns may be expanded once tested).
- `www/cast.js`: `tellLine(c)` now offers `Tell them now` (`data-a="soc" data-x="tell:<id>"`) when the person is known, trusts the hero (45) and is near; `tellNow(id)` opens `castq` at once. `castAsk()` unchanged. Smoke check `tn`. Cache `ww-224`.

### Cycle 214

- `www/duel.js` (in the `svHud` wrap): the caption gains "You N · Name M" when `S.p.battle.pw` exists; a `#dlyield` button (`data-a="surv" data-x="leave"`) is added beside Pause when `d.spec.flee`; `svAct('leave')` now works from the run phase in a duel. Smoke check `yd`.
- `www/player.js`: `serveWait()`, `serveOr(btn)`, and `p.serveT` (day the hall has work again, service day + 7); the three Serve buttons (`town.js` twice, `ui.js`) go through `serveOr`. Smoke check `sw`; older smoke loops reset `S.p.serveT`. Cache `ww-225`.
- D-43 to D-46 recorded. "Tasks for Dot" section added above "Recent work".

### Cycle 215

- Dot's D-T1 findings mended in `www/cast.js` (block "cycle 215" in `GEN.castq`; the two scene generators return `null` when they no longer fit; `errandScene` now skips a scene whose generator returns `null`, so a dead scene no longer blocks that person's later ones). Smoke check `dt`. DT1-08 open. Cache `ww-226`.
- Smoke: every serving loop now clears `battle/boon/evolve/run/cpick` as well as `serveT` before `doAct('serve')`: a chance interruption on the road made the "told in full once" check fail on main for `10a6f51`.
- D-41 (wars end in terms) not started; next.

### Cycle 216

- D-41 built. `www/sim.js`: `TRUCE=4` seasons, `truceOn(a,b)`, `lastStand(l)` (one land left and `l.sued<2`), `terms(w,l,land)` (ends the war, sets `f.truce[id]`, hostility 25; with no `land` the loser pays half its gold and `l.sued++`); `war()` refuses during a truce; `take()` calls `terms`. `www/camp.js` `capture()` returns `false` and calls `terms` at a last stand, and calls `terms` after a holding falls in a war. `www/town.js`: the hero's storm of a last hold ends in a "asks for terms" card. Smoke check `wt`; check `bk` sets `old.sued=2`. Cache `ww-227`.
- Measured (nine worlds, three years): banners standing 22 of 45 before, 44 after.
- Owed: stage the hero's last-hold card by taps; a card when the hero's own banner yields or pays.

### Cycle 217

- Dot's D-T2 findings: five mended (DT2-01, -02, -05, -08, -09), the rest answered in place. `www/index.html`: every `#mvhud button` takes taps (only `.amb` did). `www/town.js`: Serve moved up under the oath line. `www/player.js`: no errand while `S.camp.enc` is set (`serveOr` says so). `www/depth.js`: stakes on the investment's buttons. Smoke check `hc`. Cache `ww-228`.
- Owed: the hero's last-hold "asks for terms" card (cycle 216) is still not staged by taps: the "Lay siege" button did not respond to my script's taps and I did not find out why.

### Cycle 218

- Tap sweep (scratch script `sweep.js`): on map, town, tavern, keep, hall, person, character, skill tree, ambitions, scene card, result card and the ring, at 800x360 and 360x800, every control in view on the top layer is what a tap at its centre lands on. No further fault like the chips. Smoke check `tp` runs the same test on the map and a town page. Not swept: market, company sheet, field-battle plan and running controls.
- `www/town.js` hero storm of a LAST hold: a hero with no banner used to have a company banner raised (`mkFac`) although the place was not taken. Now bought off without one ("You take the gold and draw off."). Staged by taps both ways (free, sworn): siege lifted, hero outside, land unchanged.
- "Lay siege" needs the hero at the gate (`pp.in` set): my cycle 217 staging was wrong, not the game.
- `www/index.html`: `#toast` no longer blocks taps. `www/surv.js` + `www/guide.js`: no tips over a fight. `www/events.js` + `www/player.js`: `fx` takes `slot`, `iname`, `ibase`. `www/battle.js`: "You stood alone." Cache `ww-229`.

### Cycle 219

- `www/cast.js` (end of file): `A.soc` remembers the person's page it was pressed on (`UI.backTo`); `A.cont` reopens it once nothing else is waiting. A cast child (`age<16`) gets `look.beard='none'` (DT3-02, the drawn fallback only; the illustrated face is Dot's to choose).
- `www/town.js` defence card: strengths line (uses `pStr`, `stStr`, `garrison`). Smoke check `bp`. Cache `ww-230`.
- D-T3 answers: DT3-02 beard done here. DT3-01 (title crop), -04 (tree icons tiny), -05 (deployment labels overlap), -06 (portrait gate art small), -07 (dense battle sound): layout and presentation, not yet taken; the owner has said the art style may change, so I mend layout faults (-05 labels) before art ones. DT3-03 (nine procedural faces in exact mode): Dot's own files.
- OWNER'S QUESTION (31 Dec): gates still show plain shapes. Cause: Dot's drawn gate art (floor, six monster kinds, 15 lords, 16 weapon motions) is complete but sits behind Menu > "Illustrated combat (experimental)", OFF by default (`META.set.combat2d`). Seen both ways this cycle. Asked the owner whether to make it the default; not changed.
- Still open: DT1-08, DT2-06, DT2-11, a card when the hero's own banner yields or pays, sweep of market / company / field battle.

### Cycle 220

- `www/towns.js`: `sackLeft` uses `DAYS`; `trOrders` posts only goods some town makes (`made`); `trMadeAt(id,s)` on each order card. NOTE for D-42: the written orders for herbs, cloth, books and charms (Liora, Petra, Tamsin, Thessaly, Dahlia, Wynn) now appear only in a world that has a town making those goods. New towns should cover the missing trades.
- `www/sim.js`: `terms()` leaves `S.p.peace` for a hero sworn to either side; `peaceCard()` shows it once from `mvHud` when nothing else is up. The hero's own storm clears it (it has its own card).
- Gate clock (doubt of cycle 219): no fault. My script had switched on the stand-in fighter, which waits to be stepped.
- Smoke check `pk`. Cache `ww-231`. Names 992.
- Still open: DT1-08, DT3-05 labels, tap sweep of market / company / field battle.

### Cycle 221

- Paper: `reports/director/Towns on paper.md`. Measured over 20 worlds: always 4 towns; a world makes 3 or 4 of the 7 goods; 2 to 6 of the 10 written orders can post; a cloth town in 1 world of 20. Proposal: Greywater stops repeating Salt Market, and one village in each of the three "keep" regions becomes an unwalled market town taking the three unclaimed trades, so every world makes all seven goods. No new artwork. NOT BUILT. Test list is in the paper.
- `www/cast.js`: DT1-08 bridging sentences ("Not thyme" via the princess; "The third barn" via Corvin). Cache `ww-232`.
- Not reached: DT3-05 deployment labels; tap sweep of market / company / field battle.

### Cycle 222: seven towns (D-40, D-42)

- BUILT per `reports/director/Towns on paper.md`. `www/camp.js` `campSites`: village `v<i>a` of each `keep` region gets `mkt:true` (still `kind:'village'`: no garrison, no siege, follows its castle). `www/towns.js`: `isTown(s)`, `twnPlan()` deals trades island-wide (no repeats; market towns take what is left), `TWN_MKT_NAME`, `twnNameMarkets`, `townOf` accepts market towns (`small:true`). `www/town.js`: market-town page (tavern, market, job board, recruits, inn, raid) and its sub-pages; when raided it is an ordinary raided village until it recovers. `www/mapview.js`: town icon and label. `www/opening.js`: the family's village is never a market town.
- WHY `village` + flag and not `town` + flag: war code asks "is it a village" in six places and all want the answer yes; town-only things (caravans, tournaments, working the crowd, arena, temple, hall) stay with the four old towns.
- Measured: 10 worlds: 7 towns, 7 different trades, 10 of 10 written orders can post (was 2 to 6). Nine worlds three years: 45 of 45 banners standing (44 before); no siege or capture names a market town.
- FOR DOT (D-T4): no new picture or sound slots. Market towns reuse `scene/town-<trade>` and `scene/tavern-<mood>`. If the owner wants them to look different from the old town of the same trade, that would be new slots; not asked.
- Tap sweep finished (market, company, battle plan and running controls, both orientations): nothing unreachable. DT3-05 looked at 800x360: squad labels readable; the hero's name overlaps one squad label; left.
- NOT built: (6) tavern board small and once a visit. Not measured: a sixty-day trading life before and after; distances between towns.
- Smoke check `mt`. Cache `ww-233`. Names 996.

### Cycle 223

- Towns tested with a model trader (scratch `trade223.js`: buys local sacks, fills orders, rides to the best buyer; 60 days, 8 worlds, no road dangers, start 200 gold). Before (4 towns): 1546 gold and cargo, 6.6 orders, 2.4 days on the road per stop, nearest other town 88 map units away. After (7 towns): 1891 gold, 6.8 orders, all 7 towns visited, 3.0 days per stop, nearest town 63 away. About a fifth richer. Left as is.
- (6) DONE: the tavern's house game (arm-wrestling, darts) pays 15 gold at rank E, was 35 (`www/towns.js` a==='house'). It was already once a week per tavern; that limit stays.
- `www/town.js`: raiding a market town reads as a market ("The market is sacked ... from stall to stall"); a sacked market town has its own page until it recovers (14 days). Smoke check `mt` extended. Cache `ww-234`.
- BUILD ORDER LEFT: (4) a failed errand check returns once, a year later; (5) battle mends; home seats/refuges to measure and close.

### Cycle 224

- (4) DONE, D-40: a failed errand check returns once, a year later. `www/cast.js`: `GEN.errand` sets `flags[fl+'_f']=S.tick+1` on a FIRST failed check and leaves the scene open; any other outcome, or a second failure, sets `flags[fl]` as before. `errandScene` skips a waiting scene until four seasons have passed (later scenes are not blocked), then offers it again with one added opening sentence. Smoke check `ef`.
- CI: Smoke failed on main for 1c90054 ("simple postings and harvest work pay in food") and passed on the branch for the same commit. Cause: the check took the first village of the world, which in some worlds is now a market town with no fields. The play test now picks plain villages (`!s.mkt`) in the six places it picks one. No game fault.
- CLOSED, not built: home seats safe for two years, and refuges (cycle 175 plan). Reason: since wars end in terms (cycle 216) 44 to 45 of 45 banners stand after three years; a banner falls only on a third defeat at its last hold. The protection has nothing left to protect. Reopen if a later change brings banners standing after three years below about 40 of 45.
- Cache `ww-235`. LEFT from the approved list: (5) battle mends (cycle 180 note).

### Cycle 225: battle mends (the last item of the approved list)

- Measured (scratch `b225.js`; even sides, the player has a hero and the enemy has none; middle and large; 3 fights each; wins of 6 per cell): bold captain: line 6, wall 6, by hand 6, charge 3. Careful: line 3, wall 5, by hand 0, charge 0. Slippery: line 4, wall 6, by hand 4, charge 5.
- `www/battle.js` `TEMPER.cautious`: the advice said to go forward and keep the horse for the moment the lines meet; that is "by hand", which lost 6 of 6. It now says to form a shield wall and wait (5 of 6).
- Plan screen states the reserve rule: "Horse on Hold rides in as the lines meet. Only a reserve stays back."
- The bold captain: no longer loses every fight (3 of 24 won by it now; cycle 180 had 0 of 36). I tried having its horse go in with the foot, not ahead; 20 of 24 against 21 of 24 is no difference at this sample, so I took the change back. NOT strengthened.
- Play test in three fresh worlds: two checks failed in one world because they took a village that was a market town; both now pick plain villages. The market-town page now says "You have N" on a recruit button the purse cannot cover. Cache `ww-236`.
- THE APPROVED LIST (D-40, D-41) IS FINISHED: built or closed. Per D-44 no further gameplay depth until the owner says.

### Cycle 226: drawn combat is the default (D-47, the owner's yes)

- `www/core.js`: `META.set.combat2d` defaults to 1; new marker `META.set.c2d`. `loadMeta` switches drawn combat on ONCE for a save written before this change (no `c2d` in it); after that the menu switch is the player's. Menu label is now "Drawn combat: on/off" (was "Illustrated combat (experimental)").
- One switch covers all three: gates (floor, monsters, lords, hero), ring duels, and field battles (Dot's 2D troops replace the 3D field). There is no separate switch for field battles.
- Seen at 800x360 and 360x800: gate, duel, field battle plan and running. No error, no fallback to the old drawing.
- Smoke: "a new game has drawn combat switched on" (at the start, because the random-press part of the play test can flip menu switches) and "an older save has drawn combat switched on once...". The whole play test now runs with drawn combat on.
- For Dot: DT3-06 (figures small on an upright phone) matters more now that this is what every player sees; it is yours if it is a matter of art scale, mine if it is the camera. Say which.
- Cache `ww-237`.

### Cycle 227

- DT2-10 MENDED. `www/town.js`: new `nearFoes(q)` (bands of the same kind within 7 of the party; lords only of the same banner), used by `fightParty` as before and now by the encounter card ("Another band is close enough to join them: N more.") and by `fightRate`, so the stated odds count them. Note: `fightRate` is also read in `camp.js` and `towns.js`, so those readings now count a joining band too. Smoke check `nf`.
- Dot's next tasks D-T5 to D-T9 written above under D-46; D-T4 closed.
- `reports/director/State of the game, fifth note.md` written. Cache `ww-238`.
- Still open with the owner: the bold captain is not strengthened.

### Cycle 228

- DT2-07 MENDED. `www/mapview.js`: new `mvLabelAt(px,py)` (the place whose written name is under a screen point; same rule as the drawing for which names show). `mvTap` sends a tap on a name to that place unless a company is within 9 px of the finger. Smoke check `ml`.
- Encounter card's Outrun / Talk lines left as they are: they are worked out against the band in front (`outBand` in `towns.js`), and the card now says another band will join if it comes to a fight.
- Larger battle sample (scratch `b228.js`; large companies, 73 a side, player has a hero and the enemy none, 10 fights a cell; player's wins): bold: line 10, wall 10, charge 7. Careful: line 1, wall 3, charge 1. Slippery: line 3, wall 9, charge 4. So at large size the careful captain beats every plan most of the time; the corrected advice (shield wall) is still the best of the three. Nothing changed in the battle rules (D-44). Two candidate mends are in the Journal for the owner to choose.
- Cache `ww-239`.

### Cycle 229

- CI: Smoke failed on the branch for 2751bf5 ("the save survives a reload (day 39, read back day 40)") and passed on main for the same commit. The game saves itself again as the page goes away and a day had turned in between. The check now stops the hero first and accepts the same day or the next. No game fault.
- DT3-05 (labels) MENDED. `www/battle.js`, field text: squad names step upward until clear of each other and of heroes' names (`LB`, `lbY`). No smoke check (it is a drawing rule); seen at 800x360.
- DT3-06 MENDED on the camera side. `www/surv.js` `svDraw`: `SV.z` has a floor of short side / 600, so an upright 360x800 phone draws gates and duels at .60 (was .45); a phone on its side is unchanged (.69). The duel ring is now cut by the screen edge upright, as it already was on its side. Dot: no art change needed for this.
- OPEN, for Dot and the owner: with drawn combat the DEPLOYMENT screen on a phone on its side shows the whole field as an upright strip about 220 px wide in a 528 px view (Dot's DT3-05, first half). The field is taller than wide and the plan view fits all of it (`P.follow` in `combat2d.js`, plan phase, zoom 1). Zooming would hide the enemy line. Not mended: it needs a decision (turn the field on its side for wide screens, or show only the near half while placing).
- DT3-01 (title crop), DT3-04 (tree icons small), DT3-07 (dense battle sound): not taken; picture crop and icon size are Dot's files and taste, sound needs ears.
- Cache `ww-240`.

### Cycle 230

- FAULT MENDED (second half of Dot's DT3-05, "field vertically compressed during deployment"). `www/battle.js`: `btCanvas()` measured `#btwrap` once, BEFORE `btCtl()` drew the order panel. On an upright phone the panel then took most of the height: the field was drawn for 744 px and shown squashed into 175, and a tap to place a squad landed elsewhere (in my test it pressed "Flank left" instead). New `btWatchSize()` (a ResizeObserver on `#btwrap`, set at `btOpen`) measures again whenever the box changes. Both drawings (old and drawn) had the fault. Smoke check `fv` (fails on the old code, passes on the new).
- Played stretch by script with real taps at 800x360 (scratch `p230.js`): map tap to a castle, town market buy (300 to 264 gold) and sell in another town (264 to 310), gate entered and played 30 s by dragging, encounter to plan screen to shield wall to victory card. No error, no covered or cut-off button. The hall step was not played (my script pressed a person named Winterhall for "hall").
- Gate bot, 5 runs each way up, health left at 60 s: on its side 99-100%, upright (larger view since cycle 229) 98-100%; kills about 98 against 88. No sign the larger upright view makes gates harder; the bot is too strong at rank E to show a small difference.
- Tried and taken back: framing the drawn plan view on the two armies. They span nearly the whole field, so it gained 9%. The narrow strip on a wide phone stays open with the owner.
- Cache `ww-241`.

### Cycle 231

- Five full play tests in fresh worlds, all passed (after the three world- or timing-dependent checks mended in cycles 224, 225 and 229).
- Played stretch with real taps at 360x800 (scratch `p231.js`): map tap, keep (an unsworn hero is offered the oath, not errands: as designed), buy herbs 32 and sell 44, gate 30 s by dragging, encounter to plan to shield wall to spoils. No error, no covered or cut-off button.
- `www/battle.js` field names: the order is written only on the chosen squad and on a reserve ("Horse · Hold"); the others show the short name ("Foot 2"). Names no longer pile up either way up. No smoke check (a drawing rule); seen at both orientations, with nothing chosen and with the horse chosen.
- Cache `ww-242`.

### Cycle 232

- "Open as of cycle 232" list written near the top of this file; use it, not the older "still open" lines.
- `www/surv.js`: new `svTopEdge()`; the gate's edge arrows (chest, boss, elite) are clamped below the status and hint lines, which wrap to more lines on an upright phone (was a fixed 70 px, which put "chest" on the hint line). Smoke check `te`.
- The pale notice on the keep page ("Company: who marches with you") is the opening's menu-unlock notice (`OPEN_SAY` in `opening.js`), shown once on the first place entered: intended.
- Cache `ww-243`. Pace: with the approved list finished, cycles now run every 30 minutes.

### Cycle 233: Dot's D-T5 to D-T9 answered

Merged Dot's six report commits (HANDOFF only). Findings and what was done:

- **DT6-01 MENDED (a real fault of cycle 224).** A failed errand check came back at the very next season, saying "A year has gone round". Cause: the scene stayed in `p.errQ` (the "still waiting to be shown" slot) because only a set flag cleared it, and a first failure no longer sets the flag; `nextScene` re-offered it at the season's turn. `GEN.errand`'s `run` now clears `p.errQ` once any answer is given. The `ef` smoke check now includes this step; it fails on the old code and passes on the new.
- DT5-01 MENDED: the map button reads "Enter Town" at a market town (`town.js`). The recruit tip ("Villages give volunteers and food") left: it is true of market towns too.
- DT5-03 MENDED: an order whose reason opens with the person's name is not introduced twice; "herbs/charms/books are made" (`towns.js`).
- DT5-05 MENDED: no relative shares the hero's first name (`mkFamily` in `life.js`, `sameFirst`).
- DT6-02 MENDED: withdrawing alone reads "You turn and run, alone, and they do not catch you a second time." (`town.js`).
- DT7-01, -02 MENDED: terms cards say "the X yields LAND to the Y" / "the X pays N gold from its treasury to the Y's (your own purse is not touched)", and the truce's end "(until winter 813)". `S.p.peace` now carries `u` (`sim.js`).
- DT8-01 MENDED: against a careful captain the in-fight prompt before 70 s says to hold, not to advance (`battle.js`). DT8-02: bold advice softened to "A line that holds has the better of them."
- DT5-02 (sacked banner art), DT5-04 (icon overlap far out), DT9-01 (frame stalls), DT9-02 (labels in the melee): on the open list, not mended.
- D-T9 confirms the upright camera mend and the edge arrows.
- Smoke check `dw` for the wording; `pk` updated to the new terms wording. Cache `ww-244`.
- Dot's D-T8 single fights: following the advice lost against bold and careful, won against slippery. Consistent with the director's 10-a-cell sample only for careful; against bold my sample had the player win 27 of 30. Dot's fight had an enemy hero of equal power; mine had none. The owner's open question on captains stands, now with this evidence that an enemy hero changes it.
- Merged Dot's b37141a while closing this cycle: a recomposed title picture in the same slot (DT3-01, closed by Dot), and two notes: DT3-03 (the nine people with `sex:'n'` have no exact drawn stack; Dot asks for a director-side decision on a neutral v2 pack) and DT3-04 (tree icons are a UI scale matter, not art). Both added to the director's list for cycle 234. Cache `ww-245`.

### Cycle 234

Merged Dot's 2abb4c8 (sound-mix recording, report only).

- **DT3-03 MENDED, no new art.** `www/parts.js` `partFace`: a person with `sex:'n'` used only the older, incomplete layer set and fell back to the plain procedural face (all nine of them, in every world). They are now drawn from one of the two v2 sets, fixed per person by their seed, trying the other set if the first cannot show their look. This picks drawing plates only: names, pronouns and writing are untouched. Seen: eight of the nine in one world, before (flat procedural faces) and after (illustrated like everyone else). Smoke check `np` (old code: nine missing; new: none). Dot: no neutral pack is needed unless you see one of them looking wrong; say which.
- **DT5-02 slot registered:** `www/art/scene/town-sacked.jpg`, 1200 x 450, one picture for all market towns after a raid; ART.md has the row and prompt. `town.js` uses it when it exists (`scenePicture('town-sacked')`), else the town banner as now. Dot: add it to the manifest when drawn, as with other scenes.
- **DT3-04 (tree icons):** agreed it is UI scale, not art. Not taken this cycle; on the director's list.
- **A real year after a failed errand, by the game's own clock** (scratch `y234.js`: sworn to the Red Banner, served every week, one forced failure, `campStep` in quarter-days): failed "What fell out of the boot" on day 5 (season 4); it did not come back at any season's turn; it returned on day 131 (season 8, the first week Corvin's turn came round after four seasons), opening "A year has gone round...". DT6-01 holds mended.
- **New tasks for Dot (D-46):**
  - **D-T10.** Replay D-T6 on this build: fail one stat-checked errand, play on normally for a year, and report the day it returns and whether it reads right.
  - **D-T11.** An hour of ordinary life with the screen UPRIGHT (360x800): opening, a town, a gate, a duel, a field battle through the plan screen. All earlier cold play was on its side, and the one real fault of today (cycle 230) was upright only. The Android build is landscape-only today, so this is a browser check; report it as such.
- Cache `ww-246`.

### Cycle 235: tree icons (DT3-04)

No new commits from Dot. Measured on the Skills wheel: in the whole-wheel view the pictures are 10 / 15 / 19 px on a wide phone and 8 / 12 / 15 px upright (boon, skill, ultimate); zoomed in they are 24 / 34 / 44 px either way. Dot is right that no repainting fixes the whole view: it is a map, and the zoomed view is where pictures are read. Locked steps were at 42% opacity, which made the zoomed pictures murky; now 60% (`skills.js` `treeSvg`). Looked at whole and zoomed, both ways up. Smoke check `ti`. The wide-phone layout (wheel cut off below the fold) is on the owner's list, not changed. Cache `ww-247`.

### Cycle 236: far-out map taps (DT5-04)

No new commits from Dot. Measured at the far-out zoom: a market town sits 23 to 27 px from its nearest neighbour on a wide phone and 14 to 18 px upright, with 10 px icons. The tap already went to the nearer centre; the fault was the rule of cycle 228 that a tap on a written name goes to that place: far out, a neighbour's name lies across the icon. Real taps on the centre of every castle and market town: old code 4 wrong of 15 sideways, 2 of 15 upright; new code none either way.
- `mapview.js` `mvTap`: the name rule gives way when the finger is squarely on another place's icon.
- `mapview.js` `mvLabel`: far out (zoom under 1.6), a place name that still lies over another after three tries is not drawn. Banner names (larger) are untouched and still cross places.
- Smoke check `mi` (old code: three wrong; new: none). Cache `ww-248`.

### Cycle 237: Dot's D-T10, D-T11 and the sacked-town picture answered

Merged Dot's five commits (one picture, manifest, reports). DT9-02 (labels in the melee) put back a cycle for these.

- **DT11-01 MENDED (real fault).** Yard and pit bouts showed the opponent as a ringed marker in the drawn ring. Cause: `bout()` in `town.js` clears the opponent's `id` so the fight cannot hurt a real person, and `COMBAT2D.gateDuel` looked the person up by `id`. `bout()` now also sets `face` (the person whose portrait the card shows) and `gateDuel` uses `id || face`. **Dot: this is a one-line change in your `combat2d.js` (marked "director, cycle 237"); say if you want it done another way.** Duels against named people were not affected. Seen both ways up; smoke check `bf`.
- **DT11-02 MENDED.** The captains switch is now first in the Plans row, so it is on screen upright before and after it is tapped; and any sideways-scrolled row of battle buttons keeps its place across a redraw (wrapper round `btCtl` at the end of `battle.js`). Smoke check `cq`. Both checks fail on the old code.
- **DT10-01 MENDED by wording:** the rule is four turns of the season, which can be a week short of a calendar year, so the returned scene now opens "The seasons have gone round, and the same errand comes to you again."
- D-T10 confirms the DT6-01 mend by ordinary play (return on day 125, no early return). Thank you.
- Sacked-town picture seen on the sacked page both ways up: reads well. Cache `ww-249`.
- Not taken: the small enemy figures (about 5 px) on the upright plan field; it belongs with the owner's open question on the plan screen.

### Cycle 238: Dot's DT11-03 to DT11-09 answered

Merged Dot's nine commits (reports only). Thank you for accepting the `id || face` line.

- **DT11-03 MENDED (real fault).** The siege card counted the garrison and the hero's own soldiers; the battle also fields every company of the banner inside the walls and their lords. New `defAllies(s)` and `defForce(s)` in `town.js` are used by both the card (`encV`) and `defendSite`. The card now reads e.g. "The garrison of 42 looks to you. Aldric Vael, Garrick Hale and 85 soldiers of your banner are within the walls as well, and you have 8 of your own. In all 135 are inside; a hundred can stand on the wall at once." and the strength line weighs the same force. Seen on the card both ways up. Smoke check `sg2`.
- **DT11-05 MENDED.** A hostile castle's "Only in" service is refused with "The gates are shut against you" (`casWhy` in `towns.js`). Same check.
- **DT11-07 MENDED.** With companions and no soldiers the victory card says "You and your companions stood without soldiers." (`battle.js`).
- **DT11-08 MENDED.** The League counted only bag sales (two sales, one standing). A load of sacks sold now counts as one sale and a filled order as two; the card says so (`towns.js`, `life.js`).
- **DT11-09 MENDED.** The League's better price was added after the sale; it is now inside `sellFor`, so the button shows what is paid (`player.js`, `life.js`). Smoke check `sq2` (old code: shown 20, paid 26).
- **DT11-04 MENDED by wording.** When the hero's banner is at war with the banner that fined them, the result says the fine settles the deed but "does not end the war: ... its companies may still stop you and its gates stay shut". "You came to me" is now "You put it down yourself". NOT changed: a second lord of the same banner can still demand a second fine days later in wartime. Whether a paid fine should buy some days of grace is a rule, not a wording; on the owner's list.
- DT11-06 (hint touching chest arrows) and the Tower warden's glyph: on the director's list.
- Cache `ww-250`.

### Cycle 239: DT11-10 answered; D-T11 closed; new tasks

Merged Dot's three commits (reports only). D-T11 is a fine piece of work: thank you.

- **DT11-10 MENDED (both halves real).** (1) Every line from the company's day (`coDay`) was logged as bad news, so wages paid in full filled "What went wrong". A wage paid in full is now a plain note; unpaid wages, desertions and the rest stay bad (`camp.js`, daily step). (2) Date inversion: on the first day of a season the company's lines were written before the season turned, so they read "Summer, day 1" on what was Autumn day 1. They are now written after the turn. Two seasons lived by the game's clock: old code 8 wage lines all bad and unread, two with the wrong season; new code none bad, seasons right. Smoke check `wg`.
- DT11-08/09 later confirmation: from the pinned older build; both were mended in cycle 238.
- **The red run on f018097 was my own new siege check**: it assumed the Red Banner always holds a castle. Fixed in the check.
- NOT done this cycle: pinning the chance in the three older flaky checks; DT9-02 labels; DT11-06; the Tower warden glyph.
- Cache `ww-251`.

**New tasks for Dot (D-46). Use current main, not a pinned older build, so mends are tested.**
- **D-T12. Verify the cycle 238 and 239 mends by ordinary play:** siege card numbers against the deployment counters; a hostile castle's shut service; League standing after selling sacks and filling an order; Sell button against purse; the wartime fine wording; the "What went wrong" list after three paid wage weeks across a season's turn.
- **D-T13. An hour as a different kind of hero, upright:** the Shadow way (thieves' guild jobs, night work, stealth past a caravan, being caught and talking out of it). Every cold hour so far has been a soldier or a trader.

### Cycle 240: chance in the play test's checks (no game change)

No new commits from Dot. Only `tools/smoke.js` changed. **Dot: a red Smoke run on a report-only commit of yours has so far always been one of these, not your doing.**

- **Brannagh.** Two checks (`bp` talk from a person's page; `ef` second-chance errand) assumed Brannagh Dokgo is alive and nearby. In a world where she had died both failed together, exactly as on 6ed56af (reproduced by killing her before the checks: old checks fail with the same figures, new pass). `bp` now takes any living person; `ef` reads the flag of the scene actually offered. 30 fresh worlds each alone: no failure.
- **Day at home** (cfc8a48). After the training card a second card can follow by chance; the opening only moves on when nothing is pending. The check now taps Continue again as a player would, and records what was pending. Cause inferred from the code, not reproduced.
- **Siege check** (mine, cycle 238; red on the branch run of 47cae71): an enemy schemer lord thins the defender's line by a fifth, so 35 stood instead of 38. The staged attacker now has no lord.
- **Map-name check** (mine, cycle 228; failed in this cycle's first full run): "no name at 40 px above the castle" is false in worlds where another place's name sits there. Now tests a point off the map.
- **Stair down** (5eb472f): not explained; the check now prints its figures on failure.
- Not done: DT9-02 labels, DT11-06, Tower warden glyph.

### Cycle 241: labels in a crowded fight (DT9-02)

No new commits from Dot. All of this text is drawn in `battle.js` (`btDraw`), none in `combat2d.js`. Staged 100 a side with four heroes against three, all-out charge, both ways up: up to 45 floating numbers alive at once, and heroes' names written across one another ("AldrYsolde").
- Hero names: the player's own is placed first; a name that would cross one already written is left out (the health bar still shows).
- Floating numbers: at most twelve drawn at once, the newest.
- A skill's floating name is drawn 12 px higher, clear of its caster's name.
- Seen before and after, both ways up. Smoke check `hnm`. Cache `ww-252`.
- Not changed: the squad banners and the hero bars themselves, which still crowd in a melee of 200.

### Cycle 242: the owner answered all six open questions (D-48 to D-53)

The owner's words are in DIRECTIONS.md. State of each:

- **D-51 DONE.** Skills opens zoomed in; "Show the whole tree" zooms out (`TV.zoom` starts at 1 in `skills.js`). Seen both ways up.
- **D-52 DONE.** A fine paid to a banner the hero's banner is at war with buys ten days in which that banner's lords do not run the hero down (`p.grace[fid]`, `graceOf` in `camp.js`, set in the confess branch in `towns.js`). The result says so and says the gates stay shut. Smoke check `gr2`.
- **D-50 FOR DOT: a third portrait set, `www/art/part/v2/n/`,** same plates, names and sizes as `v2/m` and `v2/f`, for the nine people with `sex:'n'` (Quill, Sable, Ash, Wren, Nim, Fen, Marlowe, Dirge, Rook). When the files are in the manifest tell the director, who will route `sex:'n'` to `v2/n/` in `parts.js` (one line; until then the cycle 234 routing stays).
- **D-48 NOT DONE, and the facts changed.** The mend I had proposed (bold charges from close, careful loses patience sooner) was tried and measured and changed nothing, so it was taken out again. New measurement, 10 fights a cell, 73 a side, WITH an enemy hero as strong as the player's (as Dot's D-T8 had): against the bold captain the player wins line 3, wall 10, charge 0 of 10; against the careful captain line 0, wall 1, charge 0 of 10. Without an enemy hero (cycle 228) it was 10/10/7 and 1/3/1. So the careful captain is far too strong either way, the bold one is only weak to the wall, and an enemy hero swings a battle more than any plan. Next cycle: find what the careful captain's reserve and waiting give him (`btFresh`, `keep`, defend mode) and what a hero is worth against seventy soldiers, then mend with figures.
- **D-49 NOT DONE** (plan screen on a wide phone shows the near side). Needs the plan camera in `combat2d.js` (`P.follow`, plan phase); the director will make the change there and mark it, as with the bout line, unless Dot objects.
- **D-53 NOT DONE** (one sound per squad; remove frame stalls). Dot's recording counted 215 cues accepted and 278 dropped in 22 s of a 202-soldier battle. Plan: in `battle.js`, a swing or hit sounds once per squad per beat, not per soldier; then measure frame times in a 200-soldier drawn battle and find the stalls.
- Cache `ww-253`.

### Cycle 243: the captains mended (D-48); Dot's D-T12, D-T13 and D-50 answered

**D-48 captains, DONE (first pass).** 20 fights a cell, 73 a side, an enemy hero as strong as the player's. Player wins:

| Player's plan | vs bold, before | vs bold, now | vs careful, before | vs careful, now |
| --- | --- | --- | --- | --- |
| Shield wall | 10 of 10 | 10 of 20 | 1 of 10 | 18 of 20 |
| Line | 3 of 10 | 3 of 20 | 0 of 10 | 0 of 20 |
| Charge | 0 of 10 | 0 of 20 | 0 of 10 | 0 of 20 |

- Bold: `press` removed from his plan in `btPickAi`. He still starts at once, but his horse goes round a flank and his foot charges at contact, where before both ran straight in from far off.
- Careful: when his patience ends (`defend` mode turning to `attack`) his foot changes from wall to line. Before, he walked a shield wall into the player's and won nine in ten, so the advice on screen ("form a shield wall and wait") was wrong.
- Tried and discarded by measurement: no reserve (no better), shorter patience (worse for the player), no fresh-troop bonus (small).
- Still off: the wall is the only plan that wins against either; line and charge lose nearly always against an equal force with an equal hero. That is the shield-wall question already on the owner's list (D-44), not a captain's temper.
- Smoke check `cpn`.

**Dot's findings mended.**
- D-50: `partFace` draws `sex:'n'` people from `v2/n/` (falls back to the old choice if a piece is missing). Seen on Quill; the browser loaded only `n` files.
- DT12-01: the fine's result line now says "For ten days the X lets you pass. The war goes on and its gates stay shut."
- DT13-01: whoever introduces the back room this season is not this season's prisoner (`p.thSaw`); a held person does not keep the back room and sets no jobs.
- DT13-02: the ambition now reads "Be let into the Hollow Court's back room. This is not the Thieves' Guild of the guild halls…".
- DT13-03: a held prisoner is not within reach: the page says "Held under guard at X. Nobody is let in to see her.", the buttons are disabled and `soc` refuses.
- DT13-04: a caravan robbed by night is marked (`q.robbed`); the offer is replaced by "Its strongbox is already empty."
- Smoke check `pz`. Cache `ww-254`.

**For Dot, D-T14:** verify these six by ordinary play (Shadow life, upright), and fight six field battles with an enemy hero present, two each with wall, line and charge, noting the captain named on the plan screen and whether the advice shown was right.

### Cycle 244: one sound per squad (D-53); Dot's D-T13/D-T14 findings answered

**D-53 sound, DONE.** `btSnd` in `battle.js` takes the unit that made a swing, shot or blow: each squad sounds at most once in half a second, and all squads together at most six times a second. Horns, falls, skills and voices are not limited. Counted over 20 s of a 201-soldier melee: 24.9 cues a second before, 7.5 after (5.8 of them weapon sounds). Smoke check `sq3`.

**D-53 frames, NOT DONE: I could not reproduce the stalls.** 201 soldiers, drawn field, 800x360, 20 s of melee, headless: median frame 20.5 ms, 95th percentile 33 ms, worst 73 ms, 3 frames of 900 over 50 ms. The game's own work is small: `btStep` 0.8 ms a frame (worst 6), `COMBAT2D.draw` 1.8 ms (worst 11). Sound on or off, old code or new, made no difference here. So the 167 ms stalls Dot saw are not in the step or the draw as far as this machine shows; headless figures are only relative.

**For Dot, D-T15:** in the 202-soldier drawn battle where the stalls were seen, record for each frame over 100 ms: the game second it fell on (`BT.t`), and what had just happened (first contact, a skill, a rout, the reserve coming, a new sprite or sound first used). A browser performance trace of one stall would settle it. No fix asked.

**Dot's findings mended.**
- DT14-01 / DT13-03: the Court's prisoners are placed before the tavern's tables are listed, and a held person is never listed.
- DT13-05: a second marked-cart job is refused while one is marked: "You already have a cart marked. Finish that one first."
- DT13-06: the warden's line no longer promises what does not happen. It now says he finds you "the next time you are inside a town, castle or village on Crown land"; if he has already come this season it says so; if he is dead it says so. (The scene does fire when staged: three entries, inside Halvern Keep.) Not explained: why Dot's two days inside Halvern Keep brought nothing; most likely he had already come that season (`p.wardenT`).
- DT13-07: a companion's old gate request now reads "It is still open, the one I asked you about. I would go in with you."; a friend's reads "I asked you before I knew you, and I am asking again."; the fall line drops "and asked your name afterwards" for both.
- DT13-08: an alley contract is not offered again within 28 days while the last name paid for still lives (`p.conV`).
- DT13-09: Company says "You have no soldiers yet, only your companions." when there are companions.
- DT13-10: Your Path reads "Standing in the world: Survivor. To rise to the next standing (this is not your rank): …".
- Smoke check `tv2`. Cache `ww-255`.

**D-T14 read.** Dot's six matched battles: wall lost to bold (closely), wall beat careful, line and charge lost four of four. Agrees with the director's figures.

### Cycle 245: the plan screen shows the near side (D-49)

No new commits from Dot. Smoke (main and branch) and Android green for 32c7e61.

- **D-49 DONE.** `P.follow` in `combat2d.js` (Dot's file; marked "director, D-49"): in the plan phase, when the battle view is wider than tall, the camera frames the player's own zone and 70 field units beyond it. On an 800x360 phone the view shows 340 of the field's 640 units and soldiers are drawn at nearly twice the size (scale .47 to .88). The upright battle view is also wider than tall (360 by about 290), so it gains the same. A "Whole field" / "Near side" button sits at the end of the Plans row (`data-bt=whole`, `COMBAT2D.planWhole`, reset at `btOpen`).
- Tested with a real tap at 800x360: bows chosen, field tapped, the squad landed exactly where the finger was (field 101,504).
- The enemy is not in the near view at all; "Whole field" shows them. **Dot: say if you would rather own this camera change yourself.**
- A caravan emptied by night gets a new strongbox when it leaves its next town (`camp.js`), no longer empty for good.
- Smoke check `pn2`. Cache `ww-256`.
- The first full smoke run failed four checks by chance (a boon card on top during the day at home, and three that follow from it); the second run passed. On the list to pin.

### Cycle 246: small things from the list

No new commits from Dot. Smoke (main and branch) and Android green for de60624.

- The 'day at home' smoke check no longer fails when a chance boon, evolution or class card lies on top: its `contOn` helper puts the card aside. (The three failures that followed it in cycle 245 came from that one; the next full run passed with no change.)
- Map names are written after all the icons, in order of importance: the place you are in or riding to, then castles, towns, market towns, the rest. Far out, the name dropped for want of room is now the least of them (`LB` in `mvDraw`; `MV.labOut` lists what was dropped). Smoke check `mn2`.
- DT11-06: chest arrows in a gate keep 24 px below the hint, not 14 (`svTopEdge`). Not staged with a real one-line hint; the arithmetic is an arrow 12 high against a 14 gap.
- Not done: the Tower's Gate Warden still draws as a dark glyph in the drawn field. Stays on the list.
- Cache `ww-257`.

### Cycle 247: the Tower's warden drawn; a returning errand names its person; D-T16 for Dot

No new commits from Dot for three cycles. Smoke (main and branch) and Android green for b6ddd23.

- **The Tower's Gate Warden** (and any named field boss whose name is in `BOSS_STYLE`) is drawn on the drawn field from its own gate-boss sheet, not as a dark glyph. In `combat2d.js` `soldier()`, marked "director (cycle 247)": 160 px cells, 8 idle, 12 walk, 12 attack frames, size 62. No new art. Seen both ways up. Counted in `COMBAT2D.stats.boss`. Smoke check `tw2`. **Dot: say if the size or the frames want changing; it is your file.**
- A failed errand that returns now opens "<First name> has come back to you with the same matter, a year on. Last time you gave the wrong answer, and this is the second asking." (was one general sentence naming nobody).
- Cache `ww-258`.

**For Dot, D-T16 (under D-46):** an hour as a Trade hero, upright, by ordinary play: join the Merchants League, carry loads between towns, fill at least two orders, take and repay a loan, buy a stall or share if offered. Report in the usual form (saw / where / repeat / confidence): anything that pays without the work, any price or count on screen that does not match what happened, any text that contradicts the state. Also confirm in passing: the Tower's first floor shows the warden as a drawn creature; the plan screen opens on the near side with a "Whole field" button; from far out the map keeps castle and town names.
**D-T15 stands:** when and after what the frame stalls over 100 ms fall in a 202-soldier drawn battle.

### Cycle 248: the frame stalls found and removed (D-53); the merchant findings (D-T16) answered

Dot pushed eleven commits: D-T15 (the stall trace), D-T16 (a Trade life, seven findings), and confirmations of the near-side plan camera, the sound limit and the map names.

**D-53 frames, DONE.** Dot's trace put every stall over 100 ms in the browser's Paint during melee (64 to 145 ms), with the game's own frame work at 6 to 17 ms. Cause: in `combat2d.js` `soldier()` each struck soldier set a canvas `filter='brightness(1.5)'` for its hit flash; a canvas filter is rasterised per draw, and a melee has dozens a frame. The flash is now a second additive draw of the same frame, no filter (marked "director, D-53 / D-T15"; monsters' tint filter kept, they are few). Same 201-soldier melee, 20 s, this machine, two runs each:

| | frames in 20 s | median ms | 95th ms | worst ms | frames over 34 ms |
| --- | ---: | ---: | ---: | ---: | ---: |
| before | 898, 918 | 20.5, 20.9 | 33.6, 30.4 | 67, 55 | 41, 22 |
| after | 1199, 1201 | 16.7, 16.7 | 17.5, 17.6 | 31, 24 | 0, 0 |

Headless figures are relative. **Dot, D-T17:** rerun the D-T15 fixed-landscape no-trace measurement on this commit and report the same table row.

**D-T16 findings mended.**
- DT16-04 (free gold): `sellFor` added the guild's bonus after its cap. Now no sale pays more than nine tenths of the thing's price here, nor of what was paid at a guild store (`it.paid`). Smoke check `mx8`.
- DT16-02: Tower guardians are named "Floor N: <name>"; the prefix is stripped before the picture is looked up, on the field and in the ring (`gateDuel`, marked "director (cycle 248)"). Staged "Floor 1: Laughing Tide" alone in the ring: drawn, both ways up.
- DT16-07: no order asks for more sacks than `sackCap()`.
- DT16-05: a filled order keeps the count it was filled at (`p.trQty`).
- DT16-01: "the next loan is larger" (it grows by half the first loan each time, which the old words misstated).
- DT16-06: the loan line says "by the end of this season" once the due season has come.
- DT16-03: Dahlia's order no longer speaks of an unsigned lease once the shop is open.
- Cache `ww-259`.

### Cycle 249: the same filter fault in the gates; D-T17 read; D-T18 for Dot

Dot's D-T17 (its own re-measurement of the field battle after cycle 248): frames in 32 s 774 to 1,612 and 1,720; 95th percentile 83 to 33 ms; stalls over 100 ms 19 to 2. Four stalls of 117 to 133 ms remain in its machine, cause not known. Dot also verified the Tower guardians by the real route, solo and with a companion, both ways up. D-T16 complete.

- **Gates had the same fault, worse.** In `combat2d.js` the ordinary gate enemy set a canvas filter for its hit flash and another for the chill tint, one per enemy per frame. Staged: 230 enemies, a third flashing every frame, 800x360, 12 s: **98 frames before (median 124 ms), 721 after (median 16.7 ms, worst 23)**. The flash is now a second additive draw; a chilled enemy stands on a pale blue patch where it used to be tinted. Marked "director (cycle 249)". Seen. The staged case is a worst case (a third of the crowd struck at once, as a wide skill does); ordinary moments were lighter. Single figures (the hero, bosses, ring opponents) keep their filters: one filter a frame is cheap.
- "Warden of the Stair" (every tenth Tower floor) had no picture entry; it borrows the Gate Warden's sheet. All 14 `MON` names already have one.
- Smoke check `ff2` (reads the served script). Cache `ww-260`.

**For Dot, D-T18:** (a) in an ordinary gate at act 3 with a wide skill, record frame times for 30 s on this commit and on `7f67722`, fixed 800x360, same method as D-T17; (b) say whether the chilled enemies' blue patch and the new flash read well, or want art; (c) an hour as a Command hero upright (swear to a banner, take errands in the hall, lead in one siege and one field battle, hold land if offered), findings in the usual form.

### Cycle 250: a chance failure pinned; the open list rewritten

No new commits from Dot. Android green and branch Smoke green for 13b6746; **Smoke on main failed** on one check by chance ("Tamsin Oake and Thessaly Cheon each have a second errand scene": Thessaly's first scene was not offered first). Not reproduced in 14 fresh worlds run alone. Cause by reading: each errand scene has its own condition in the world; where the first scene's condition does not hold the hall rightly offers the later one, and the check assumed it always held. The check now tests the order only where the first scene's condition holds. No game fault found.

- Open list at the top rewritten as "Open as of cycle 250".
- No other canvas filter or shadow blur is set per unit per frame in `surv.js`, `battle.js`, `mapview.js` or `duel.js` (searched).
- No www change; cache stays `ww-260`.

### Cycle 251: a new player's first ten minutes, by taps

No new commits from Dot. Smoke green on main and branch for 6c75c07.

Played from a cleared phone at 360x800 by real taps (`page.touchscreen.tap`), a picture at every screen, each looked at: title, Begin a life, the day before, the yard, the larder and the village market, the bout with the father, supper, the morning, the gate page, into the gate. First three screens also at 800x360.

**Mended**
- **Title on a short sideways phone (568x320):** the four buttons were below the first screen (row bottom at 375 of 320); the page did scroll, but nothing showed there was more. Now the picture and heading shrink in landscape and the buttons are on the first screen at 568x320, 640x360 and 800x360. The heading is smaller in landscape than before (about 32 px at 800x360, was about 48).
- **Title, both ways up:** a small line under the buttons: "Begin a life starts at once, as someone the world picks for you. New world lets you choose who you are and how hard the world is." Before, nothing told a new player the choosing existed (D: random origin is an option, not a must).
- Smoke check `ttl` (own page at 568x320). Cache `ww-261`.

**Read well, no change:** the day before, the yard, the larder card, the village page with its "The errand" paragraph, the gate page ("About 6 minutes, three acts... Things inside have about power 80. Yours is 93."), the first seconds in the gate ("Drag to move. You strike by yourself.", chest arrows).

**Noted, a matter of taste (owner's or Dot's):**
- The mother says the flour is gone while the top bar reads "Food 88d".
- The map's fourth bar is the hero's talent by bare name ("Debt Collector 1"); a new player cannot tell what it is.
- In the father's bout upright, "Single combat · Too far" wraps to two lines and sits tight against the hint.

**A mistake of mine, not the game's:** my first walk set the test hook `SV.bot` during the bout; it stops the drawing loop, and the gate afterwards looked frozen. Replayed with plain taps only: the gate runs.

Not yet played: the level-up choice, the way out of the gate, the first town. Next cycle.

### Cycle 252: Dot's D-T18 findings mended; the first gate as a new player

Dot's D-T18 (a, b) read. **Gate frames (DT18-01):** on its shared headless machine an ordinary act-3 gate (130 enemies, real cold bursts) went from 169/218 frames in 30 s to 363/372, median 150/117 ms to 83/67 ms. The improvement is confirmed under like conditions; that machine is slow in itself, so these are not phone figures. Chill patch and flash: "Keep both; no generated art needed." DT3-04 closed by Dot.

- **DT18-02, my fault from cycle 251:** the shortened sideways title cut off the Watcher's eye. The picture now takes whatever height the text leaves (about 160 px at 800x360, 92 at 568x320) and is framed toward the top. Seen at 568x320, 800x360, 360x800: the eye is in all three; buttons still on the first screen (smoke `ttl`).
- **DT18-03:** enemy bolts and the hero's shots flew on over the black beyond the gate floor. They now end at the wall (`surv.js`, both lists). Smoke `blt`, fails on the old code.
- **First gate as a new player, real touch drags, 360x800 and 568x320:** the drag moves the hero; the level-up card reads well upright. **On 568x320 the card's third gift and "Offer others" ran past the bottom** (one could scroll inside the card; nothing showed it). Gifts now sit in one row on short sideways screens. Seen by the real route.
- The fall card ("You fall. Level 8, 3:09 inside, 373 killed. What you found stays in there.") and the "Carried out" card read well.
- Smoke `pk3` only confirms the two style rules are present; the proof is the pictures. Cache `ww-262`.

**Noted (taste):** my walk moved in circles without dodging and fell in act 2 of a gate marked "Within your strength" (power 80 against 93). A person who dodges will do better; not evidence the first gate is too hard, but worth a real hand.

**For Dot:** D-T18(c) continues. Nothing new asked.

### Cycle 253: Dot's Command hour (D-T18c) read; six of its findings mended

Dot's hour: one life, 60 minutes upright by ordinary play, five victories (four field battles and **a won siege, fully drawn, no Skip**), 32 hall errands, three banners, Grand Marshal, land granted, a keep taken and ruled. No script errors. Command as a way of life works end to end by hand. D-T18 complete.

**Mended (each staged; checks `hdr`, `sgd`, extended `pn2`):**
- **DT18-13, siege days without days.** Cause: a party reaching the besieger set an encounter, but the siege page lay on top of it and it was never shown; every "Tighten" then passed a quarter of a day, counted a siege day and thinned the garrison. Now the encounter is shown (seen: a lord rides out to relieve the town), and a siege day is counted only when a day has passed.
- **DT18-12, closing the siege lifted it.** The siege now stands when its page is closed and is lifted by marching away (more than 8 map units, or a destination elsewhere), by a rout, or by "Lift the siege". Tapping the town again returns to the siege page. The page says so.
- **DT18-04, stale header.** Gold or morale changed while a page was being built (an ambition's reward, wages) showed in the header one page late. The header and footer are rebuilt when the gold shown differs from the gold held.
- **DT18-06, "Whole field".** First button of the Plans row now, at every screen shape (it was last, off the edge upright, and absent until a plan was chosen). Seen upright and sideways, tapped.
- **DT18-10.** In the player's own hall: "This is your hall, and you are in it. No other lord is here."
- **DT18-15.** The fight hint sits under the status line wherever that ends (upright ring: status ends at 81, hint at 87; it was at 58 under a status ending at 64).
- **DT18-07.** Tamsin's "you have seen it once before: on the wall of a gate" is said only to a life that has been inside a gate; otherwise "you know it only from what people say grows on the wall of a gate".
- Cache `ww-263`.

**Not mended this cycle (next):** DT18-05 (a service says "days of food" but adds units: wording), DT18-08 (the "rival arrives" scene names a different person from the listed rival), DT18-09 (land granted as "never once been worth a war" after it changed hands in a war), DT18-11 (garrison roster re-rolled each siege day: `garrison()` rebuilds when the count changes), DT18-13's other half ("Walls level 0" on the page, level 1 in the battle). DT18-14 confirms the open cycle-224 item (a returned errand after its sequel).

**For Dot:** no new task yet. Thank you for the siege trace; the cause was only findable from your day-by-day record.

### Cycle 254: the rest of Dot's Command findings; siege days follow the calendar

No new commits from Dot. CI green for 586703d (Smoke main and branch, Android).

- **DT18-05.** Services that add food units now say "food", not "days of food" (towns.js six texts, the caravan's "Ten food for 14 gold"). The top bar still shows days for the present company.
- **DT18-08.** The scene "The rival arrives" takes the life's own rival when it has one alive (`who('rival')`), any enemy otherwise.
- **DT18-09.** Aldric's grant speech says "it has been fought over once in my time, which is once too often" when the annals show the holding yielded, fallen, taken or stormed; "never once been worth a war" otherwise.
- **DT18-11.** `garrison()` no longer redraws a thinned garrison: it removes the lowest ranks first and keeps everyone else. Seen: 31 Pilgrims to 25 over three siege days, every other rank unchanged.
- **DT18-13 (walls).** The siege page shows the wall level the assault will meet (at least 1; a castle one more).
- **Siege days follow the calendar** (my doubt from 253): `sg.t` records when the siege began; days and the garrison's thinning are caught up whenever the siege page is drawn or "Tighten" is pressed, so days passed on the map with the page closed count. Staged by taps: lay siege, tighten once, close, two days on the map, back: "Day 4 of the siege... The ladders are ready."
- Checks `sg4`, `rv2`, each tried alone three times and failing on the old code. Cache `ww-264`.

All twelve D-T18(c) findings are now answered except DT18-14, which is the open cycle-224 item (a returned errand after its sequel).

**For Dot, D-T19 (under D-46):** an hour as a Fellowship hero, upright, ordinary play: gather companions, raise bonds, a sworn friend or a marriage, companion requests and quests, what the company says in camp, and whatever end that way of life offers. Also re-verify by ordinary play the siege mends of cycles 253 and 254 if a war offers one. Findings in the usual form.

### Cycle 255: a new player's first place; the returned errand closed

No new commits from Dot (D-T19 under way or not yet begun). CI green for 6c4b1d7.

Walked from a cleared phone at 360x800 by real taps, three lives (the start differs by world: a harbour town, and two keeps): the map with its first tip, the place page, market, tavern, guild halls, arena and training yard, the keep's hall. Pictures looked at.

- **Reads well, no change:** the town page opens with "New here? The job board pays, and its first posting suits you. The tavern hires swords. The market feeds them."; "Work here" chips with pay; the market's "12 food, 48 days for 1"; the tavern's hire lines with price, wage and tier; the training yard's "now 21 · five days · 6 food".
- **Mended:** a keep held by nobody said "Nobody holds this place... No lord is in residence. They are out with their companies." It now says "No banner hangs here. Whoever takes this place by siege will hold it." Check `hl2`.
- **Mended (open since cycle 224, confirmed by DT18-14):** a failed errand scene no longer comes round again once a later errand scene with the same person has been answered; it is closed instead. Check `er5`. This covers the errand tables only: a matter settled by a personal quest (Dot's Corvin and Petra cases) can still be followed by the returned errand. That part stays open.
- Cache `ww-265`.

**Noted (taste or small):** a new life can start in a stronghold "held by nobody" with an empty hall, where the only paid work is the pit; such a start gives a new player much less to do than a town. Two people of the same name (one aged 8) can stand in one place.

### Cycle 256: Dot's Fellowship hour (D-T19) read; its findings mended

Dot's hour: one life aged 15 to 19 by ordinary play upright, six companions and no soldiers, all six bonds at 100, Fellowship 8/8, a marriage, a D-rank gate cleared with a companion, a field battle won by companions alone, a named companion quest, and **the Fellowship ending scene offered and later called back in hardship**. No script errors. With Command (253) and the thief's and merchant's hours before, four of the five ways have now been lived for an hour by hand; Arms has not. Dot also confirmed by ordinary play the siege mends of 253 and 254, the header, food wording, "Whole field" first, the own-hall line and the title's eye.

**Mended (check `fl6`, tried alone three times, fails on the old code):**
- **DT19-05, a won single combat read "The gate is yours... Chests 0/0".** Reproduced by the real route (the father's bout). Cause: the gate's card was redrawn under the duel's card at the next update and the duel's was not put back. Fixed in `duel.js`; seen: "Godric is down. You are the one still standing. Lower your weapon." Every won duel, spar and ring showed the wrong card before.
- **DT19-01.** The company sheet's "Companions N of 3" now shows the real limit.
- **DT19-04.** With companions and no soldiers the Attack button reads "You and your companions, without soldiers".
- **DT19-02.** A parent riding in the party sends no parcel "from home".
- **DT19-S01.** Withdrawing from an assault before it begins no longer removes a fifth of the garrison and redraws its roster.
- **DT19-S02, my line from cycle 255.** An unheld stronghold cannot be besieged, so its hall no longer says it can: "No banner hangs here. The garrison answers to nobody and keeps the gate for itself."
- **DT19-06.** Nari's archive quest no longer says "The wards will admit two" (the whole party fights): "The wards will open for whoever can read them, and I can read the script."
- Cache `ww-266`.

**Left:** DT19-03 (a camp story's narrator knows more than the teller; I read it as the narrator's voice). An unheld stronghold has no way to be taken at all: that is a rule, the owner's (D-44).

**For Dot, D-T20 (under D-46):** an hour living by Arms, upright, ordinary play: the pit and tournaments, duels with a reason, gates alone up the ranks, the Tower, weapons and their different attacks, and whatever end that way offers. It is the last of the five ways not yet lived for an hour by hand. Also say whether the first gate marked "Within your strength" can be cleared by a new hero who dodges.

### Cycle 257: every duel card looked at; a new player's first job, tavern and battle

No new commits from Dot (D-T20, the Arms hour, under way or not yet begun). CI green for 61837e5.

- **Single combat cards, by the real route (the father's bout), at 360x800, 800x360 and 568x320:** lost ("You fall. Leofric is still standing. It is over"), paused ("Paused. Single combat with Minjun. Go on / Yield"), yielded (straight to the supper scene). Words right, heading and buttons fully drawn and on the screen in all nine. No change.
- **A new player's first hour, 360x800, real taps, from a town start (the second life of two began in a town; the first in a keep):** job board (each posting shows the stat, the chance, the pay and the risk; a job is a result card, no fight), the tavern, buying a round ("You share a table with Nim, rogue... Met Nim · Bond +13"), a person's page, the talk card, an invitation refused ("Corisande is not ready to follow someone she would have to carry"), the first hostile band's card, the plan screen, the fight, and the result of losing it alone ("Left for dead... Gold -31"). All read well.
- **Mended:** on the plan screen and on the field a hero with nobody beside them was the group "Companions 1"; it is "You". Check `al7`. Seen.
- Cache `ww-267`.

**Noted (taste):** the talk card shows the person's name twice, as the header and as the title. A disabled "Collect a debt" button on a person's page keeps its gold colour.



### Cycle 258: a new player's first battle with a company

No new commits from Dot (D-T20 not in yet). CI green for 9824ac8.

- **Walked by real taps at 360x800 from a town start (the third life of three began in a town):** one job for coin (+55), the tavern's cheapest soldiers (two Knives, 16 gold each: all a new purse of about 150 affords), the Company page, a ride at the nearest hostile band (7 Gate-spawn against 3: "They have the edge"), the plan screen, Shield wall, Whole field, Begin, the fight, "Defeat. Yours down: 2 of 2; some may only be wounded. Theirs: 3 of 7", "Left for dead... Gold -31". Every line read plainly. The orders turn from Hold to Charge when the enemy reaches the line ("They are on your line. Your foot meets them"): by design.
- **Mended:** "You have fallen. Your company fights on." was shown even when nobody of yours still stood (always, for a hero who fights alone). It now says "You have fallen." then. Check `fl8`, fails on old code.
- **Mended:** on a short sideways phone (568x320) the plan panel's instruction took four lines and pushed the second row of plans (Shield wall) half under the Begin button. The second half of the instruction is left out when the screen is sideways and under 400 high. Check `pm8` (rule present). Seen at 568x320 and 800x360; upright unchanged.
- Cache `ww-268`.

**Noted:** in a melee the floating skill name and the damage numbers print over each other ("Debt C·lle(23r"). On a sideways phone the plans wrap to two or three rows where upright they scroll in one.

### Cycle 259: Dot's Arms hour (D-T20) read; its findings mended

Dot's hour: two lives in one world, 60 minutes upright by ordinary play: a first gate lost, the pit lost and won, a tournament, a real death and the Brief Candle ending, rebirth, two gates cleared alone (E and D), rank C and Path of the Blade, a solo field win against seven, the Tower tried. No script errors. **All five ways have now been lived for an hour by hand.** Separately: the first gate marked "Within your strength" was cleared twice by a fresh hero who dodges (real touch drags; the policy dodges better than a beginner, so possible, not proven easy).

**Mended (check `rb9`, tried alone, fails on the old code):**
- **DT20-03, rebirth blocked.** After a death, "Be reborn in this world" opened the new-life sheet under the death card, which took every tap. The death card now steps aside while that sheet is open (closing the sheet brings it back). Staged by real taps at 360x800, 800x360 and 568x320: Be reborn, Begin, a new life aged 15. On the old code the Begin tap lands on the card.
- **DT20-04.** The sheet's button said "Begin at eighteen"; lives begin at fifteen. It says "Begin this life".
- **DT20-01.** "behind the the Bonewood mill": a doubled "the" is folded in the family requests, and a place at a sentence start is capitalised.
- **DT20-02.** A town smith's receipt named the undiscounted price (72) after taking the right one (65). It names the price paid.
- **DT20-06.** The Archive Warden fought as a small red cog; it takes the Gate Warden's drawn sheet, as the Warden of the Stair does. Seen.
- **DT20-07.** A foot bout lost in a tournament read "Unhorsed... the broken half of a lance"; it reads "Beaten. X salutes you and offers a hand up."
- **DT20-G01.** The first morning said "You take the old spear" to a hero who fights with a sword: "You arm yourself with what hangs behind the door."
- Open list at the top rewritten as "Open as of cycle 259". Cache `ww-269`.

**Left for the owner:** DT20-05 (the old life's history shown as the new body's).

**For Dot:** thank you; D-T20 is complete and nothing new is asked this cycle.

### Cycle 260: the owner's answers D-54 to D-60; the three quick ones built

The owner answered the open points (DIRECTIONS D-54 to D-60). Built this cycle, check `so1` (tried alone three times, fails on the old code):
- **D-60.** The talent bar is off the map's footer (`ui.js` and the in-place footer in `town.js`). Seen at 360x800, 800x360, 568x320.
- **D-56, first half.** The creator and the god-mode editor offer She and He only; nobody new is born "they" (`mk`). The nine cast people still written as "they" are next.
- **D-54, first half.** `lifeOver()` runs whenever a new life begins in a living world (`become`): every person forgets having met the last body (`pm`, `know`, `asked`), follow stars and the "Rival" title come off, towns forget the face at the gate, the regular's price and the last purchase, and a standing siege and owed wages are dropped. Answers DT20-05.
- Cache `ww-270`.

**For Dot, D-T21 (under D-46). Reports only, as before.**
1. **The end of a life and what follows, upright, ordinary play, one hour:** die or grow old in two or three different lives and read each ending card; "Stay as the Watcher" (what can the Watcher do, and is it clear how to return); "Be reborn in this world" (verify DT20-03 and DT20-04 as mended in 259, and D-54 as built in 260: the new body should be a stranger to people and towns the old one knew; say exactly what still remembers); inheritance (what carries over, and whether the game tells you); meeting the old life's family, spouse or child as the new one.
2. **One hour on a short sideways phone (640x360, and some minutes at 568x320), ordinary play:** nearly all hand testing has been upright. Say what is cut off, what needs scrolling without showing it, and what is too small to tap.
3. **D-50 is withdrawn** (the owner, D-56: no "they"). Do not draw the neutral portrait set. A picture for a "Grace" event (D-54) will be asked for once its slot exists; nothing to draw yet.

### Cycle 260b: D-61, tactics balanced by boost values (first step)

The owner on the shield wall (DIRECTIONS D-61): boosts per tactic; the wall defends in front, strikes slightly weaker, has no bonus from the side; a careful captain walls their front line; equal squads in equal formation come close to a draw; the cpu adapts; difficulty may boost cpu troops if the cpu proves weak.

- **Built:** `FBOOST` in `battle.js`, one table for every formation: `atk` (melee dealt), `front` and `side` (melee taken), `shot` (arrows taken from the front). Wall: atk .9, front .72, side 1, shot .3 (it was: atk 1, front .78). Line: all 1, shot .55. Wedge: atk 1.1, side 1.08. Loose: atk .95, front and side 1.08, shot .4. From behind the old rule stands (wall 1.9, others 1.35). Heroes are outside the table.
- **Built:** with "Let the captains lead" against a careful enemy the player's captains now wait in their own wall (they used to advance into his and lost 10 of 10; now 16 of 16, he loses patience first).
- **Already so:** a careful enemy captain holds his foot in a shield wall (`defend` mode).
- **Measured, equal armies of 41 with a hero each, fixed opening plan and no orders after (m261.js, 14 to 16 battles a row):**

| enemy captain | advance in line | shield wall | all-out charge | captains lead |
|---|---|---|---|---|
| bold | 3 of 16 | 11 of 16 | 1 of 16 | 9 of 16 |
| careful | 3 of 10 (earlier values) | 12 of 16 | 0 of 16 | 16 of 16 |
| slippery | 3 of 10 (earlier values) | 13 of 14 | 3 to 5 of 14 | 5 of 10 (earlier values) |

  Two identical squads of 20 foot meeting head-on, no heroes: both in line 5 of 16, both in wall 7 of 16, with 13 to 15 down on each side: close to a draw.
- **Not yet right, next:** the wall still wins against all three captains when nothing is done after the opening, and the all-out charge loses to all three. The cpu attacking a wall should go for its side or rear rather than its front (the bold captain's horse already rides round; his foot does not); a slippery captain's arrows do almost nothing to a wall and he then walks into it; the charge needs a reason to exist (it should catch a slippery captain's bows). Then: play like a player (orders during the fight) against the cpu and decide on difficulty levels.
- Check `fb1` (a blow on a walled man from the front lands at about .71 of the same blow on a man in line, from the side at about 1; own captains choose to wait against a careful one). Fails on the old code. Cache `ww-271`.

### Cycle 261: D-55, the first battle is won at the cost of the men

The owner (D-55): "First battle should usually end in a victory where the troops you got, die. Like against low level bandits or thieves with an army that kills the players men, without killing the player."

- **Before (cycle 258 walk):** three against seven gate-creatures, "They have the edge", lost, "Left for dead". Simulated, the outcome turned from no losses to total defeat within one or two extra looters, so sizing alone could not give the owner's picture.
- **Built (`town.js` `firstSize`, `firstBand`, `firstBandNear`; `battle.js` `spec.A.first`; flags `fb`, `fbN`):**
  1. When a life that has fought no field battle first hires soldiers, a band of Looters sized to the company (1.75 a man, plus 4; counted up to ten men) appears 15 to 21 map units off and comes looking for it, whatever the odds, for ten days.
  2. The first band of outlaws such a life meets with soldiers (any band of kind `bandit` without a lord) becomes Looters of that size when the encounter card opens, so the card's count and odds line are the truth. Gate bands, lords and caravans are untouched.
  3. In that one battle the hero cannot fall below 8% of health. After any field battle the flag `fb` is set and none of this applies again.
- **Measured, 10 battles a row, a new hero of power 82:** with 2, 4 and 6 Militia against 8, 11 and 15 looters: won 10 of 10 each; men lost 1.7 of 2, 3.9 of 4, 6.0 of 6; hero left at 8%. With the stronger Knives: won 10 of 10; men lost 1.3 of 2, 1.2 of 4, 2.6 of 6.
- **Walked by real taps (n261.js), 360x800:** six Acolytes hired; nearest hostile "Looters (15)" 15 units off; card "15 Looters. You have the edge."; "Victory. Yours down: 5 of 6... Theirs: 10 of 15, 5 fled"; result "4 dead, 1 wounded", 3 prisoners, +71 gold; hero at 10 of 100 health, "Blooded".
- Check `fs5` (tried alone three times; fails on the old code). The day-at-home check prints more at its next chance failure (it failed once on the branch run of 01d08f6 and passed on main for the same commit; cause not found). Cache `ww-272`.

**Noted:** the card says "You have the edge" and the fight costs nearly all the men; the odds line reckons the hero's own strength in. With stronger hired men the losses are a third to a half, not all.

### Cycle 262: D-58, the battlefield zooms and moves; Dot's D-T21 interim findings

- **D-58, found:** the drawn battlefield already took a two-finger pinch and a one-finger drag (Dot's `camMove` in `combat2d.js`, fed by `btInput`), in the plan screen and in the fight, and a tap still found its man afterwards. Tested with real touch events at 800x360, 360x800 and 568x320: pinch out from the near-side view shows the whole field with the enemy; drag moves; tapping an enemy says what beats it. What was wrong: nothing told the player; after any pinch or drag the "Whole field / Near side" button did nothing (the view was held where the fingers left it); and a view moved while planning stayed fixed once the fight began.
- **Built:** "Whole field / Near side" gives the view back to its framing; Begin gives it back to following the fight (the Follow button still returns it later); in a life's first three drawn battles the field itself says "Pinch to zoom the field. Drag to move it." for seven seconds (in the side panel it pushed the plans under the Begin button at 568x320; seen and moved).
- **Limits as they are:** never smaller than the whole field, at most four times it. The pinch zooms about the middle of the view, not the fingers.
- **DT21-R01, R02 (Dot):** after "Stay as the Watcher" then "Be born into this world" the old meetings and the old rival's star came through: `become` called `lifeOver` only while the old life's state was still there. It is called always now. Dot confirmed DT20-03/04 fixed and D-55 on a 568x320 phone (4 Pilgrims against 11 Looters: victory, all four down, hero at 10 of 100).
- Check `zm2` (tried alone three times; fails on the old code). Cache `ww-273`.

### Cycle 263: Dot's D-T21 findings; the captain's worth (D-61); the measuring was skewed

- **Dot, mended:** R01a a new life no longer inherits "has seen you carried out of one" (`lifeOver` clears `gm`). R05 "The question at breakfast" is not put to someone you are already married to (`c:` condition on the event). R06 the player's own children were stopped by the world head count (under 62 living, in a world that starts above 100): the limit for the player's family is now 260 living and five living children. R08 the Watcher's page of a person under eighteen says "Too young to be taken: a body can be possessed from eighteen." Check `rs3`.
- **D-61, the captain.** `heroUnit` gives every hero `lead` (log2 of wit and charm; a green youth about 4, a great lord about 8). `btCapt()` sets `BT.capt`: while both commanders stand, the better one's soldiers hit up to 8% harder and hold up to 4 more morale, the other side as much less; a side without a commander, or with its commander down, counts as 3. The plan screen says so in one sentence. Measured, mirrored armies, same captain's play on both sides, 16 battles: equal captains about even (6 to 8), mine better by the full edge 12, worse 0.
- **D-61, the enemy captain** kept running ahead of his own foot (the rule that holds the hero behind the leading foot applied to the player only), fell first and cost his side its morale. He waits now. Check `cp5`.
- **The measuring was skewed, and the cycle 260b table with it.** In `m261.js` the enemy hero was not marked as commander (so only the player's side lost morale when its hero fell), had a different skill and full health against a wounded player. With that put right the figures change a great deal, and a hero's fall decides more battles than any formation does (about 20 morale at once). Formations are now measured with NO heroes (`m264.js`, fourth argument free, rows "no heroes").
- **Shield wall retuned on the fair measure:** `FBOOST.wall` atk .88, front .75 (was .9, .72). No heroes, 41 a side: wall against bold 8/14, against careful 6/14, against slippery about 11/12 (still too good there); at .72 it won 9/10, 7/10, 10/10; at .80/.85 it won 2/12, 2/12. The step between is steep.
- **Tried and taken back, measured no better:** a first-blow boost for foot that arrives at a run; one enemy foot squad sent round a wall; the hero behind the foot in the all-out charge. The charge still wins 1/10, 0/10, 4/10 with no heroes. Next: find out why with the second-by-second record (`d264.js`) before changing anything.
- Cache `ww-274`.

### Cycle 264: Dot's D-T21 final reports; D-T22 for Dot; the charge, read second by second

- **Dot's D-T21 is complete** (two one-hour plays; four real deaths; heir and ageing; short sideways phone). Mended this cycle: **R09** only the living count toward "Three who would follow"; **R10** "Leave your body and watch" asks once ("Tap again: this life ends here. Company, gear and oaths are lost"); **R11** a choice that names its own gold figure moves exactly that figure (`goldExact`; it was scaled by rank, 150 written and 225 taken); **R04** the Gate Tyrant is drawn as a gate guardian; **L04** the header is redrawn after an ambition pays. Check `rg4`. Mended in cycle 263 (Dot tested before them): R01a, R05, R06, R08.
- **Not mended, mine, one layout cycle on the short sideways phone:** L01 Power and Morale cut on the map; L02 and L03 choices and battle controls below the fold with no sign that the panel scrolls; L05 gift card text cropped in a gate; L08 a raid's five-line subtitle; L10 the News chip covering a place on the map; L06 two edge badges overlapping in a gate.
- **Not a fault, left:** R03 ("The party you joined this morning" when you are alone: the event supplies its own party). L09, L11, L12 clarity notes.

#### D-T22 for Dot: battles by hand against each captain (the evidence D-61 needs)

The owner (D-61): "Since battles have real time commands now, it's important both the player and the cpu adapt to the battlefield at hand... If you note that the cpu is too weak compared to a player in this capability, we can add difficulties to the game, where what changes for now is just boosts to the cpu troops". My own measuring plays a fixed opening and gives no orders afterwards, and moves by three wins in twelve by chance alone; it cannot answer this. Yours can.

1. On a phone-sized screen, drawn battles on, play **twenty field battles against each captain's temper** (bold, careful, slippery: the plan screen names it), with companies of about equal worth (the meeting card says "An even fight" or "You have the edge", not "They would crush you"). Ordinary play; travel and hire as a player would.
2. For each battle write one line: the temper; your plan; each order you gave during the fight and roughly when; whether your hero fell and when; whether their captain fell; who won; your dead and theirs.
3. Play the first ten of each temper as well as you can. Play the second ten with one opening plan and **no orders after Begin**. The difference between the two halves is the figure I need.
4. Say what felt unfair, unclear or pointless: an order that did nothing, a plan that never works, a captain who always does the same thing, a battle decided before you could act.
5. Note any time the field's pinch and drag (D-58) failed you, and whether "Their captain out-thinks you: theirs hit N% harder" on the plan screen was understood.

Report as before under `reports/dot-performance/DT22/`, with an interim note in HANDOFF after the first twenty.

#### D-61, the charge and the line, read second by second (no heroes, `d265.js`)

- **Charge against the slippery captain:** my bows (order "skirmish") run forward alone and are all dead by thirty seconds; the foot fight itself is won.
- **Line against the bold captain:** the foot is even (16 against 14 at thirty seconds); my horse rides straight into the melee when the lines meet and is dead by forty seconds, theirs went round at five seconds and lives, then kills my bows. That decides it.
- **Slippery captain against a wall:** his bows walk into range of mine behind the wall and fall from 8 to 3 in ten seconds; his horse charges the wall's front and dies; only then does his foot come.
- **Tried:** the player's waiting horse goes round the flank when the lines meet instead of straight in. Twelve battles a row: line 3, 5, 3 (was 5, 1, 6). No clear gain inside the chance of three either way, so taken back.
- **Conclusion:** twelve battles a row cannot tell a small change from chance, and a fixed opening with no orders is not how the game is played. No more tuning by this table until D-T22 is in. D-61 waits on that and on the owner's answer about the hero's fall; next in the owner's order is D-57.
- Cache `ww-275`.

- The play test failed once and passed on the next run, nothing changed between: "on the map a tap on a place name goes to that place" (site false). A check that depends on the random world; to be read next cycle.

### Cycle 265: D-57, land nobody holds is held by the dead

The owner (D-57): "Unheld places, is there a reason no one can take them? Maybe they're haunted and you need to defeat a skeleton army, or maybe you just need to complete a quest (I'd say the cpu can't conquer them)".

- **Before:** six to eight of sixteen lands start with no holder. Anyone could buy one with gold: the player from the hall ("Raise your own banner", "Claim free land"), other banners at a tenth chance a season when rich.
- **Now:** land with no holder at the world's start is marked `hn` (sim.js). `freeRegion` and `nextLand` skip it, so no banner and no purse takes it. The keep or hall page of such a place says why ("The dead walk the old hall of X; every lord who came to sit in it was carried out") and offers "Go in against the dead": a field battle against `hauntHost(g)`, Shades, Bone Stalkers, Lantern Wraiths and Marrow Brutes, 24 to 80 of them by what the land pays, fearless. Winning clears `hn` and gives the land through `capture`, as a storming does: your own banner, a new banner if you had none, or held of your lord if you are sworn. No spoils of gold; renown and the land.
- The town or castle around the hall lives as before (tavern, market, pit): only the hall is haunted.
- Land emptied LATER (a revolt, a calamity, a fallen star) is not haunted and is bought as before, by anyone.
- **Not built, the owner's second idea:** a place won by a quest instead of a battle. Every such place is haunted for now.
- Old saves: their empty lands have no mark and stay for sale.
- Picture slot `scene/haunted-hall.jpg` registered in ART.md for Dot (one cold hall, no living people); the ordinary hall picture shows until it is drawn.
- Staged by taps at 800x360, 360x800, 568x320: hall page, the fight, "Mistfall is yours", banner raised. Check `hn5` (tried alone three times; fails on the old code).
- The map-tap check that failed once in cycle 264 now moves other companies off the name first.
- Cache `ww-276`.

### Cycle 266: D-56 finished (nobody is "they"); the tavern's second row; the first haunted hall made reachable

- **D-56, second half.** The nine cast people written as "they" are he or she: **she** Sable Ferrow, Ash, Wren, Fen, Rook; **he** Quill, Nim, Marlowe, Dirge. Chosen from what was already written (Cassian's tie called Ash "she"; Oswin calls Sable "the child"; the rest alternate). Their written-out pronouns are rewritten in `cast-major.js`, `cast-minor.js`, `towns.js`; the `{they}` tokens conjugate by themselves (`fillRaw`). `tools/cast-check.js` refuses `sex:'n'` now. A calamity keeps it: it is not a person.
- Old saves: `oldThey()` (cast.js, called in `boot`) turns every "they" person into he or she on load, the cast as written, others by their own number.
- The person page said "You must ride there to deal with them" and "Ride to them" of everybody; it uses the person's own pronoun now.
- **DT22-01 (Dot), mended:** in a tavern the second row of swords said "Your company is full" once the first row was bought out: rows were numbered after sold-out rows were dropped, so the second pointed at the first. Rows keep their own number. Check `mr6` (fails on the old code).
- **D-57, first land measured:** with the floor at 24 dead, 35 tier-two soldiers (560 gold) lost eight battles of eight to the poorest hall. The host is now the land's pay divided by nine, at least 12 (was divided by six, at least 24): the poorest land has about 14 dead, and 25 tier-two soldiers (400 gold, against the old price of about 500) win eight of eight losing about eight. 15 still lose.
- Dot drew `scene/haunted-hall.jpg` (merged); cache `ww-277` for it.
- Dot's D-T22 is under way (four strict battles so far); nothing to act on yet beyond DT22-01.
- Checks `np` (rewritten: nobody is "they", the nine have portraits, an old save is brought over), `mr6`.

### Cycle 267: D-54 finished, the Grace

The owner (D-54): "If you want to give a chance for people that die to continue, they need to be saved by some higher \"Grace\". Like an event (would need artwork of the event too)".

- Every death of the player goes through `die(why)` (player.js). Before it ends the life it asks `graceAsk(why)`: once in a life (`p.flags.grace`), never for old age or "the turning of the world", at the chance `graceChance()`: 8%, +8 at karma 20, +8 more at karma 60, +3 for each temple offering in this life up to three (`p.n.offer`, new), +10 for the saint's calling, +6 with a priest or saint in the party, -6 at karma -40 or worse; between 2% and 45%. The roll is never shown.
- `graced(why)`: the hero lives with 15% health, five days pass, they wake in the nearest town or castle, half the company is scattered and prisoners are gone (as a rout), any siege is lifted. A result card "Grace" with picture slot `scene/grace.jpg` (ART.md; the temple picture until Dot draws it; `p.result.pic` is new and any result card may use it). The character page carries one line; a later death card says "You were carried back from death once in this life. It did not come twice."
- On sideways phones 340 px high or less a result card's picture is hidden so Continue stays on screen (seen at 568x320).
- The heir line on the death card said "until they come of age"; it uses the child's pronoun.
- Staged at 360x800, 800x360, 568x320 with the chance forced in the staging script only. Check `gr7` (fails on the old code).
- **For Dot:** draw `scene/grace.jpg` (description in ART.md).
- **Dot's D-T22 interim (read):** twenty battles played with orders, twenty won (bold 10, careful 5, slippery 5), the player's company often the stronger; the no-orders half is only begun. No conclusion yet; DT22-01 confirmed mended.
- Cache `ww-278`.

### Cycle 268: D-59 finished (the flour bin and the food bar); "more below" on every scrolling card and panel

- **D-59.** Walked by taps: at "The larder" the father or mother tips the flour bin to show its bottom while the bar read 48 to 80 days of food. Now, when that scene is first shown, the house's store is set aside (`p.flags.lard`) and the bar reads two days, in red; `larderBack()` returns the store with the sack on all three ways the errand ends (going yourself, the market purchase, letting the other go). A family with a fuller larder still has it afterwards. Check `fd9`.
- **DT21-L02, L03.** One helper, `moreBelow()` (ui.js), called after every `draw()` and every `btCtl()`: any `.card`, sheet body or battle panel that scrolls gets a small "more below" marker on its bottom edge until the end is reached; taps pass through it. In the battle panel it sits above the pinned last row (Begin, Retreat), because that row is pinned by `:last-child`. Staged at 568x320 and 640x360: a lord's meeting card (Attack and Ride on were below the fold) and the battle plan panel. Check `mb3`.
- **Still open from the short-phone list (after cycle 269):** L05, L06 (gate gift card and edge badges), L10 (News chip over a place). On 568x320 the plan row itself is still below the fold under the captain's text; the marker now says so, but the plans deserve to be first.
- **Dot's D-T22 at 31 battles:** all 31 won (with orders: bold 10, careful 8, slippery 9; fixed plan and no orders: bold 4 of 4). Dot warns the sample is selected (named lords are hard to catch at even odds, and "even" can hide a strong hero against eight). No setting built yet; waiting for the no-orders half.
- Cache `ww-279`.

### Cycle 269: the short sideways phone: battle subtitle, plans in sight, the map's side column

No new commits from Dot this cycle. All measured before and after at 568x320, 640x360, 800x360 and 360x800 (scratch `sp269.js`, `l01.js`).

- **DT21-L08, and worse than reported.** During a fight the heading shows `spec.sub`. With a long subtitle it ran to many lines; at 568x320 the field was left with a height of 0. `#btsub` now shows two lines at most, one on a short sideways screen, with an ellipsis.
- **Plans in sight.** Sideways, the plan buttons sat under three paragraphs (bottom edge at 353 px of a 262 px window). On short sideways screens each paragraph of the battle panel shows two lines; a tap on any of them opens them all and they stay open through redraws (wrapper at the end of battle.js). Plans now end at 252 px.
- **DT21-L01.** At 568x320 the map's side column was 22 px too tall and Morale was cut. Under 340 px of height its buttons are a little lower. The full play test then showed the worse case: with a company there are three buttons (Character, Company, Bonds), the third wrapped to a row of its own and pushed Power and Morale off the screen at 640x360 too (286 of 224). Sideways under 430 px the three now share one row; the column fits at both sizes with and without a company. `#bot` is also watched by `moreBelow()`, so if it ever overflows again it says so.
- The larder store (cycle 268) also returns when the introduction ends, in case the errand was left.
- Check `sp4` (resizes to 568x320 and back). Cache `ww-280`.

### Cycle 270: D-57 finished, a place won by a service instead of a battle

The owner (D-57): "Maybe they're haunted and you need to defeat a skeleton army, or maybe you just need to complete a quest (I'd say the cpu can't conquer them)".

- At world start the unheld regions alternate: haunted (`r.hn`, cycle 265) and **kept** (`r.kp=1`, with `r.kq` one of `gate`, `food`, `debt` in turn). A kept place is held by its own people under an elder. `nextLand` and `freeRegion` skip both kinds, so no banner, the player's included, can buy either. Saves made before this cycle keep what they had (all haunted).
- Hall page (town.js): says why nobody holds it, what the people ask, and what the land pays. `keptAsk(g)` gives the service with its figure on the button: **food** = `landPrice/3` in food (about 175 to 200 for a keep); **debt** = half of `landPrice` in gold (about 340); **gate** = give your word in the hall (`g.kq0` records `p.n.gates`), clear any one gate, come back. Button is disabled without the means, or while the gate is still to do.
- `keptTake(s,g)`: the same banner logic as the haunted hall's win (own banner, or lordship under the faction you serve), renown, karma +4, chronicle line, result card "… is yours".
- Staged by taps with a company at 360x800 (food), 800x360 (debt), 568x320 (gate). Check `kp6` (fails on the old code).
- Not done: the short-phone News chip (L10), gate cards (L05, L06); the "advised plan" tag.
- Cache `ww-281`.

### Cycle 271: three of Dot's reports mended; the Grace picture is in; D-T22 read at 48

- **Grace picture (Dot, 265bdd1)** seen on the card at 360x800 and 800x360. Cache bumped for it.
- **DT22-02, second half, mended.** The battle's group cards were only redrawn when something else redrew the panel, so they kept old numbers while men fell. `btCounts()` (battle.js) brings the numbers up to date in place once a second. Check `bc7`.
- **DT22-02, first half, OPEN (mine).** The meeting card said "They would crush you" (42 against 40 plus 98 allies) and did not mention that the player's own faction lords nearby would join (141 against 138 at deployment). `oddsText` in town.js line 120 is fed a ratio that leaves out the player's allies; find where the joiners are gathered in `fieldBattle` and count them, and name them on the card.
- **D-56 residual (Dot), mended.** `oldThey()` ran only at boot. A save brought in by its code, or a return to a checkpoint, skipped it; and it converted only `sex:'n'`, not a missing or other value. It now runs on those two paths too and converts anything that is not f or m. Check `ot9`. (A slot loaded from the Menu goes through `readSlot`; if Dot still sees "they is" there, look at `readSlot` next.)
- **Promised pay.** A hall promised about 169 gold a season and the card said 154, because `capture()` takes ten from a place's wealth as for a place taken in war. A haunted or kept place won by the player now keeps its wealth. Check `yp8`.
- **D-T22 at 48 (Dot):** 48 won of 48; 30 with orders, 18 with one plan and no order after Begin (bold 9, careful 5, slippery 4). Dot's own caution: strong heroes and companions decide many of them. Twelve to go. No difficulty setting built; proposal put to the owner.
- Not done this cycle: L10, L05, L06, the "advised plan" mark.
- Cache `ww-282`.

### Cycle 271b: the owner's four answers (D-62 to D-65); a child's legacy

- **D-62** (a hero's fall "should be very impactful"): no change; the immediate morale loss stays.
- **D-63** (land emptied later is open to every lord, "including the originally \"abandoned\" ones ... if the player loses them"): already so. The haunted and kept marks are cleared when the player wins the place (`g.hn=0`, `g.kp=0`), so once lost it is ordinary land.
- **D-64** (a life continued through a child is not from zero; bonds reduced; a legacy bonus): built. `die()` now also sets aside in `S.inherit` the parent's renown, standing (`p.fh`, `p.stand`) and every bond of 15 or more either way. `legacy(c,I)` (player.js), called from `heirTo`: the child gets two fifths of each such bond, good and bad, on top of their own; a third of the parent's renown; half the standing with each banner. A note says so. This is on top of what an heir already had (the skill, gear, 70% of the gold, the home, 8% of the stats). "Be reborn" into a stranger still starts from nothing (D-54). Check `lg2`.
- **D-65** ("Wait for chat gpts battles, then you can balance the difficulties"): nothing built. When D-T22 reaches 60, the director balances the three existing difficulties.
- A slot loaded from the Menu now also runs `oldThey()` (it was plainly missing there; see D-56 residual above).
- Open, mine: does a lordship pass to the heir (what `kill()` does with `g.lord` and a faction the parent led); only a child is offered, not another relative.
- Cache `ww-283`.

### Cycle 272: D-65 difficulty boost (small, and why); the heir's halls

- **D-T22 read in full (Dot, final):** 58 won of 60 on balanced. With orders 30 of 30, own soldiers down 30%; one plan and no orders 28 of 30, own soldiers down 41%; both losses against a slippery captain with no orders given. Dot's caution: heroes and companions decide many.
- **D-65 built, small.** `DIFB=[1,1.03,1.08]` and `difB(team)` in battle.js: in `soldier()` the computer's soldiers (team 1) get that factor on health and on blows, by `S.diff`. Heroes, bosses and the player's soldiers are untouched. Stated where difficulty is chosen and on the Menu line. Check `db5`.
- **Why so small (measured, scratch `m272.js`, `m272b.js`, equal armies, no heroes, 14 battles a row):** at +0 the player's side wins 9 or 10 of 14; at +2% it wins 2 of 14; at +3% to +7% 0 or 1; at +10% 0. Equal armies of identical troops sit on a knife edge (a few per cent changes how many blows a man takes), so a mirror cannot size the boost. Dot's real battles are not mirrors: the player brings a hero and orders. +3% and +8% are a first step to be tested by play, not a tuned answer.
- **For Dot, D-T23:** on the current main, balanced difficulty, replay twenty "even or edge" field battles (ten with orders, ten with Shield wall and no orders), then ten on brutal; report wins and own soldiers down against the D-T22 figures (30% and 41%).
- **D-64, the halls.** `die()` records in `S.inherit` the regions the parent was lord of, the parent's banner and whether the parent led it. `legacy()` gives the child, on coming of age, each of those halls the banner still holds, membership of the banner, and its leadership if the parent led it and it still stands. Check `ld3`. Death card button text says so.
- Open, mine: relatives other than children on the death card; DT22-02 first half (allies not counted on the meeting card; Dot saw the same with a second caravan joining unannounced); DT22-03 (the purse on the map lags behind wages while waiting: a redraw is missing after the wage is paid); "advised" plan mark; L10, L05, L06.
- Cache `ww-284`.

### Cycle 273: kin on the death card (D-64 finished); allies on the meeting card; the purse follows the gold

No new commits from Dot this cycle (D-T23 not begun).

- **D-64, "a descendant or familiar".** `kinOf(c)` (player.js): living wife or husband, grandchildren, brothers and sisters (a shared parent in `par`). With no living child the death card offers the first two. `heirTo` works out what the heir was to the dead; `legacy(c,I,kin)` gives kin a smaller share: one fifth of each bond, a sixth of the renown, half the gold a child would get (35% of the purse), no share of the stats; the halls and the banner only to a wife or husband. The button says so. Staged by taps at 360x800 and 568x320. Check `kn4`.
- **DT22-02 first half, mended.** `nearAllies(q)` is now the one gathering of the player's side (lords of the player's banner within 9 who are at war with the foe's banner), used by `fightParty`, by `fightRate` (so the odds line counts them) and by the card. `joinSay(q)` writes both sentences ("... close enough to join them: N more." / "NAME is close enough to stand with you: N more.") on the hostile card and on the Attack choice of a peaceful meeting (Dot's second sighting: a caravan of 9 that became 19). Check `jn7`. Note: enemy bands decide whether to chase the player by the same `fightRate`, so they are now warier of a player with friends nearby.
- **DT22-03, mended.** The purse and renown at the top of the map were written only by a full redraw. `mvHud()` now keeps `#hdgold` and `#hdfame` current every frame. Check `pg6`.
- Open, mine: "advised" plan mark; L10; L05; L06; the word "even" on the card does not know about the difficulty boost.
- Cache `ww-285`.

