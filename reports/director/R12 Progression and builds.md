# R12 Progression and builds

Research date: 2026-12-29. Scope: gameplay only, no monetization.

## Access note (read this first)

Direct page fetches were blocked for every content host in this session (see R9). **No page was read directly.** Every finding is tagged [summary]: it comes from the search engine's extract of the named page. The GDC talks cited (Giovannetti, Wilson, Meier) were seen only as slide fragments, session descriptions, or attendee write-ups. Where a point reached me through a fan recap or a third-party summary, I say so.

## (a) Findings

### What makes a choice worth offering

1. Sid Meier, GDC 2012 "Interesting Decisions": four qualities of an interesting choice are **tradeoffs**, **situational** ("Good decisions are situational"), **personal** (fits a play style), and **persistent** (its effects last). He also warned that "something that's interesting you do once doesn't mean it's something interesting to do ten times". [summary] (S1)
2. Soren Johnson, "Water Finds a Crack": "any hole a player can possibly find in the game's design will be inevitably abused over and over". A single dominant strategy "actually takes away choice from a game because all other options are provably sub-optimal". The line usually quoted from it: "Given the opportunity, players will optimize the fun out of a game." His examples are Ultima Online's tank-mages and Civilization's city spam. [summary] (S2)
3. Tom Cadwell's ("Zileas") anti-pattern list from Riot, 2010. The three most relevant here:
   - **Power without gameplay**: strength the player cannot see or feel (the classic case is a passive aura). Because players undervalue it, designers overtune it.
   - **Burden of knowledge**: an effect that only makes sense if you already know a hidden rule. All abilities carry some; the aim is to minimise it.
   - **False choice**: options that look valid when one is simply wrong, or a decision that barely changes the outcome. [summary] (S3)
4. Kay Yu (HoloCure): an ability must fit in one text box, or "it starts to become Yugioh". [summary] (S4)

### Balancing a pool of upgrades

5. Anthony Giovannetti, GDC 2019 (Slay the Spire): the stated goal on the slides is "Every card should have a place!", with a second rule to avoid anything too warping. Mega Crit collected metrics on everything from early on, shipped weekly patches in Early Access, and logged 18,168 pieces of player feedback across three characters. [summary] (S5)
6. The right metric for a pick-one-of-three reward is conditional: given the card was one of the three offered, how often was it taken, and how often was the whole reward skipped. Raw pick counts are distorted by rarity. (From a third-party summary of the method; not confirmed against the talk.) [summary, second-hand] (S6)
7. Giovannetti's process: brainstorm thousands of card designs, cut to the ones with the most impact, then playtest and iterate hard. He recruited expert Netrunner players as testers and watched streamers. "Allowing for combos and strong synergies" is described as a hallmark. [summary] (S7, S8)
8. Slay the Spire sorts players by skill with 20 Ascension levels unlocked one at a time, instead of by permanent power. [summary] (S5)
9. LocalThunk (Balatro) calls his approach "ruthless design": removing entire systems often made the game more fun. Jokers were added as passive items because an earlier version "felt lacking". He says the game is not hard to balance, "just an ongoing process", and that Jokers were worked on "to ensure that they are balanced enough to encourage varied gameplay". He avoided playing other games in the genre while building it. [summary] (S9, S10)
10. Wyatt Cheng (Diablo 3): legendary items should "change the way certain skills worked", be "game-changing (but not game-breaking)", and each should "have something unique about it". When one item dominates, the team first asks whether they can add comparably strong items to compete with it and create choice; when one is weak, they prefer adding a new item that synergises with it over editing it. [summary] (S11)
11. Diablo 3's Loot 2.0 moved to fewer drops, each more valuable, weighted toward the player's own class. Reported by press, not from a developer talk. [summary] (S12)
12. Chris Wilson (Path of Exile, GDC 2019), per an attendee recap of the Q&A: the biggest itemization mistakes he sees are item modifiers that are **individually hard to feel**, and a basic set of items that is simply sequential (each tier a plain replacement for the last). The session description adds "multiple overlapping axes of randomness" as the route to replay value. [summary, second-hand for the mistakes] (S13)
13. Sébastien Bénard on The Binding of Isaac: so many items, most not strong, that a given run has a low chance of coming together. Pool size works against synergy odds. [summary] (S14)
14. Vampire Survivors' Banish and Brotato's reroll, lock and (removed) weapon ban are the genre's tools for letting players steer a random offer. Brotato took weapon banning out because it gave too much control and produced overpowered results. [summary] (S15, S16)
15. Halls of Torment, after 1.0, cut damage from all sources by 10 to 20% and base block and defence by about half, with the stated aim of allowing more play styles with many artifacts active at once. Lowering the ceiling was the fix for variety. [summary] (S17)

### How numbers stack

16. Risk of Rain 2 uses three stacking shapes on purpose (community documentation, not a developer statement):
    - **Linear** for most items (10 syringes give exactly +150% attack speed).
    - **Hyperbolic** for chances that must never reach 100%: one Tougher Times is 13.04% block, ten are 60%.
    - **Exponential** for a few items (Shaped Glass doubles damage per copy); these never diminish and dominate long runs. [summary] (S18)
17. Vampire Survivors spreads growth across 8 levels per weapon and 5 per passive, so each step is small; total permanent boosts reach about 2.5x damage. [summary] (S19)
18. Brotato's Harvesting pays out at the end of each wave and then grows itself by 5%, a compounding stat that rewards buying early; the fan analysis finds front-loading it in the first eight waves beats the alternatives. A visible, plannable economy stat, and also a near-dominant opening. [summary] (S20)
19. Brotato's stats change in "big, readable ways": a wave is short enough that one stat can be pushed hard in a few minutes with an obvious effect on play. [summary] (S21)

### Inflation and readable numbers

20. World of Warcraft has squished its numbers repeatedly. The first (patch 6.0.2) cut values to roughly 4% of what they were and moved older item levels from an exponential to a linear scale; a single ability hitting for over a million was the kind of figure that prompted it. A later squish took a 1000-level legendary to 265; another takes item level 655 gear to 102. Blizzard's stated promise each time: relative difficulty does not change. Critics note the fix keeps having to be repeated. [summary] (S22)
21. Balatro shows a hand's base chips and multiplier but not the final score before the hand is played. LocalThunk wants players to build the machine and watch it run; a preview would make them "just click on it". He did add a deck view after seeing players track cards by hand "even at the expense of the fun". Mark Brown frames the conflict as slot-machine excitement against spreadsheet predictability. [summary] (S23)
22. I searched for a quantified threshold for "how big must an upgrade be to feel it" and found none in designer sources. Wilson's "individually hard to feel" and Cadwell's "power without gameplay" are qualitative statements of the same rule.

## (b) Disagreements among sources

- **Is breaking the game the goal or the failure?** Johnson and Giovannetti ("avoid anything too warping") treat a dominant strategy as damage. Klein's survivors essay (see R9) lists "breaking the game" as a wanted outcome, and Risk of Rain 2 leaves exponential items in on purpose. Reconciliation: many different ways to break a single run is the goal; one way that works every run is the failure.
- **Nerf or add?** Cheng prefers adding competing items to nerfing. Halls of Torment nerfed everything by 10 to 20% and Brotato removed a feature. Adding raises the ceiling and feeds inflation; nerfing costs goodwill. Small pools favour nerfs; live games with long tails favour adds.
- **Player control over randomness.** Banish and reroll are praised for cutting noise; Brotato found a point where control became too strong. The quantity of control is the variable, not its presence.
- **Show the maths or hide it.** Readable numbers are a common demand; LocalThunk deliberately withholds the result. Both agree the inputs should be legible.
- **More content.** "Every card should have a place" and "something unique about every legendary" push toward large pools; Bénard and LocalThunk's "ruthless design" push toward cutting.

## (c) Sources

All [summary].

- S1. Sid Meier, "Interesting Decisions", GDC 2012, as reported by Game Developer and The Escapist, March 2012. https://www.gamedeveloper.com/design/gdc-2012-sid-meier-on-how-to-see-games-as-sets-of-interesting-decisions and https://www.escapistmagazine.com/gdc-2012-sid-meier-sees-interesting-decisions-even-in-rhythm-games/
- S2. Soren Johnson, "GD Column 17: Water Finds a Crack", Designer Notes, 2011. https://www.designer-notes.com/game-developer-column-17-water-finds-a-crack/
- S3. Tom Cadwell, "Zileas' List of Game Design Anti-Patterns", League of Legends forum, 2010; write-ups at Law of Game Design (20 February 2014) and by Daniel Z. Klein. https://lawofgamedesign.com/2014/02/20/zileas-list-of-game-design-anti-fun-patterns/ and https://danielzklein.com/tom-cadwells-antipatterns/
- S4. Kay Yu on X, November 2022. https://x.com/kaynimatic/status/1591324491992690688
- S5. Anthony Giovannetti, "Slay the Spire: Metrics Driven Design and Balance", GDC 2019 (slides and vault page). https://www.gdcvault.com/play/1025731/-Slay-the-Spire-Metrics
- S6. teemo.dev, "Telemetry, Analytics & Balance Method: Slay the Spire" (third-party summary). https://teemo.dev/game-design/slay-the-spire/systems/telemetry-analytics-and-balance-method/
- S7. "Road to the IGF: Mega Crit Games' Slay the Spire", Game Developer, 2019. https://www.gamedeveloper.com/game-platforms/road-to-the-igf-mega-crit-games-i-slay-the-spire-i-
- S8. Maintainers Anonymous episode 8 with Anthony Giovannetti; "Slay the Spire", Wikipedia. https://maintainersanonymous.com/games/ and https://en.wikipedia.org/wiki/Slay_the_Spire
- S9. Game Maker's Notebook, "Balatro Creator LocalThunk Talks Inspirations and Jokers", 9 December 2024. https://gamemakersnotebook.libsyn.com/balatro-creator-localthunk-talks-inspirations-and-jokers
- S10. Rogueliker, "Balatro Interview - LocalThunk". https://rogueliker.com/balatro-interview/
- S11. Wyatt Cheng interviews and posts collected by PureDiablo and diablo.somepage.com, 2013 to 2014. https://www.purediablo.com/wyatt-cheng-on-retroactive-diablo-3-legendary-item-changes and https://diablo.somepage.com/news/1947-wyatt-cheng-explains-legendary-changes-in-patch-21
- S12. Digital Trends, "Getting started with Diablo III: Reaper of Souls and the Loot 2.0 changes", 2014. https://www.digitaltrends.com/gaming/diablo-iii-reaper-souls-guide-loot-2-0-changes/
- S13. Chris Wilson, "Designing Path of Exile to Be Played Forever", GDC 2019; attendee recap on GameFAQs. https://www.gdcvault.com/play/1025784/Designing-Path-of-Exile-to and https://gamefaqs.gamespot.com/boards/605432-path-of-exile/77575580
- S14. Engadget and Game Informer interviews with Sébastien Bénard, 2018 to 2019. https://gameinformer.com/interview/2018/12/30/dead-cells-designer-discusses-scrapped-ideas-roguelikes-and-the-potential-for
- S15. "Vampire Survivors: Banish mechanic", gmdq substack; Vampire Survivors wiki, "PowerUps". https://gmdq.substack.com/p/vampire-survivors-banish-mechanic and https://vampire.survivors.wiki/w/PowerUps
- S16. GameGene, "Brotato game design: design moves and developer intent". https://gamegene.app/en/game/brotato
- S17. FullCleared, Halls of Torment update coverage. https://fullcleared.com/news/one-of-our-favorite-games-of-2024-gets-a-nice-update/
- S18. Risk of Rain 2 wiki, "Item Stacking", and community guides. https://riskofrain2.wiki.gg/wiki/Item_Stacking
- S19. JB Oger, "The Secret Sauce of Vampire Survivors", March 2023. https://jboger.substack.com/p/the-secret-sauce-of-vampire-survivors
- S20. teemo.dev Brotato teardown (fan analysis). https://teemo.dev/game-design/brotato/systems/teardown/
- S21. Adrian Hon, "Brotato", August 2023. https://mssv.net/2023/08/29/brotato/
- S22. Warcraft Wiki, "Stat squish"; Stratics, "What is the 'Item Squish?'", 22 March 2014; Blizzard Watch, 15 July 2020; Icy Veins on the Midnight squish. https://warcraft.wiki.gg/wiki/Stat_squish and https://blizzardwatch.com/2020/07/15/fix-wows-intra-expansion-scaling-problem/
- S23. Mark Brown, "Balatro's 'Cursed' Design Problem", Game Maker's Toolkit, April 2024; Aftermath, "Should You Play Balatro With A Calculator?"; LocalThunk on X, 2 April 2024. https://gmtk.substack.com/p/balatros-cursed-design-problem and https://x.com/LocalThunk/status/1775243015784992814

Searched for and not found in usable form: a Diablo 3 GDC postmortem on Loot 2.0, David Brevik on Diablo's loot, Hopoo's GDC talk on item design, Mark Rosewater's writing on lenticular design.

## (d) Confidence

| Finding | Confidence | Why |
|---|---|---|
| Meier's four qualities (1) | High | Two independent write-ups of the talk agree |
| Johnson on dominant strategies (2) | High | The author's own column, quoted in extract |
| Cadwell's anti-patterns (3) | High | Original post plus several faithful write-ups |
| "Every card should have a place", metrics-led balance (5) | High | Slide text |
| Conditional pick rate as the metric (6) | Medium | Third-party summary; sound on its face |
| LocalThunk "ruthless design" (9) | Medium | Podcast summary, not a transcript |
| Cheng on legendaries and add-don't-nerf (10) | Medium-high | Several fan-site reports of developer statements |
| Wilson's itemization mistakes (12) | Medium-low | One attendee recap |
| Risk of Rain 2 stacking shapes (16) | High as fact, low as stated intent | Wiki documents the maths; intent is inferred |
| WoW squish figures (20) | High | Wiki and multiple reports |
| No sourced numeric "noticeable upgrade" threshold (22) | High that I did not find one | Absence after targeted search |

## (e) Implications for this game

Background from `HANDOFF.md`: the persistent tree has eight elements, 64 steps, 48 skills; every skill step is a pick between a strike and a support; the loadout is four skills (two strikes, two supports); synergies appear when two ultimates are held; a near-endgame character affords about 80% of the tree. Gear has rarities and effects from base name and rarity (`IFX`). In gates, level-ups offer 1 of 3 run-only upgrades.

### Run upgrades (the 1 of 3)

1. **Write each run upgrade to pass three tests.** Visible on screen the moment it is taken (no "power without gameplay"); explainable in one text box (Kay Yu); and better in some runs than others (Meier's "situational"). An upgrade that is always a good pick or never a good pick is a false choice.
2. **Three kinds of offer, mixed.** New thing (a run weapon or passive), rank up of a held thing, and a rule-changer (rare: for example "burning enemies explode", "your companion's skill triggers twice"). The rule-changers are the Diablo legendaries of the run: they change how the build works, not just how big it is.
3. **Make synergies pairs the player can see coming.** Show on the level-up card when an offered upgrade completes or advances an evolution with something held. This removes burden of knowledge while keeping the decision.
4. **Steerage, rationed.** A few rerolls and one or two banishes per gate. If the sim or playtests show one build winning regardless of offers, reduce control before nerfing content (Brotato's lesson).
5. **Keep the pool small per run.** Limit what can be offered to the elements the character brings plus a neutral set. A pool of 20 to 30 entries with slot caps gives recognisable builds; a pool of 100 gives soup (Bénard).
6. **Instrument the picks.** Log, per upgrade, times offered and times taken, and win rate with it. `tools/gate-sim.js` with the stand-in can produce a first table; real play will differ. Flag anything taken above about 80% or below about 10% when offered, and anything whose win rate stands well clear of the rest. This is Giovannetti's method at small scale and it serves D-13.

### Stacking rules

7. **Choose a stacking shape per stat and write it down.** From the Risk of Rain 2 model:
   - Linear, additive within one bucket: damage %, area, attack speed. Additive stacking inside a bucket is what keeps ten small bonuses from multiplying into nonsense.
   - Hyperbolic with a hard ceiling: dodge, block, cooldown reduction, crit chance. They must never reach 100%.
   - Multiplicative or exponential: at most one or two effects per run, rare, and always with a cost (the Shaped Glass pattern). These are where "breaking the run" comes from, on purpose.
8. **Permanent sources and run sources go in different buckets that multiply once.** Tree, gear, guild and companion bonuses add together into one "character" multiplier; run upgrades add together into one "run" multiplier. Two buckets keep the persistent side from compounding with every run pick.

### Numbers on screen

9. **Small numbers from the start.** Starting hits in single or double digits, end-of-run hits in the hundreds, not millions. Set the scale now; World of Warcraft has had to squish at least three times and each squish only resets the clock. A good rule to adopt: across a full 15 minute gate, the largest common damage number should be about 20 to 50 times the first one, no more.
10. **Round what is shown.** Whole percentages in steps a player can feel: prefer +20% over +7%. If a bonus is too small to notice in play, merge it into a bigger step or cut it (Wilson's "hard to feel").
11. **Show inputs, not verdicts.** Show the build (icons, ranks, active synergies) clearly at all times. Do not show a predicted outcome for the lord fight. That is the Balatro line.

### The persistent tree, gear and companions

12. **The strike-or-support pick at every step is a real Meier tradeoff; protect it.** It only stays interesting if neither side is the standing right answer. From `tools/skill-balance.js`, list any node where one option is chosen in the best loadouts every time, and either strengthen the other or make the two serve different gate types.
13. **A character who can afford 80% of the tree converges.** Late characters will look alike unless the binding limit is elsewhere. It already is: four loadout slots, four ultimates held, two carried. Lean on those limits as the build identity and make respec (the draught of forgetting) available enough that players experiment. Hades' Mirror does this with free either-or swaps.
14. **Rarity should change behaviour, not just size (D-07).** Common to rare: bigger numbers in the linear bucket. The top rarities: one rule-changing effect each, in Cheng's sense ("game-changing but not game-breaking", "something unique about it"). That makes the quest-locked items worth the quest without multiplying stats, and it avoids Wilson's "sequential items" trap where each tier simply replaces the last.
15. **When something dominates, first add a rival, then nerf.** With a small item and skill pool, nerfs are cheap and honest (Halls of Torment did a 10 to 20% cut). But where a dominant relic exists, giving two other relics a comparable hook creates the choice instead of removing the fun.
16. **Watch for the compounding opener.** Any stat that grows itself (Brotato's Harvesting) becomes the correct first buy every run. In this game the candidates are XP gain and pickup radius early in a gate, and training efficiency outside it. Either cap them or make them compete with survival in the first two minutes.
17. **Companions as build pieces (D-08).** Each companion should bring one readable hook (an element mark, a pull, a shield pulse) that run upgrades can key off. That makes "who do I bring" a situational, personal, persistent decision in Meier's terms, and it ties D-12's cast to the gates, which the handoff lists as not yet done.
18. **Cut before adding.** LocalThunk's "ruthless design" and the genre's flatness complaints agree: fewer systems that each change play beat many that each add a number. Before adding a new currency or stat to gates, check whether an existing one can carry the job.
