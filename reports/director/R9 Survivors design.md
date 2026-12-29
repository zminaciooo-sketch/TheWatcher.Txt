# R9 Survivors design

Research date: 2026-12-29. Scope: gameplay only, no monetization.

## Access note (read this first)

This session's network allows web search but blocks direct page fetches for every content host I tried (80.lv, gamedeveloper.com, nme.com, fullcleared.com, substack.com, store.epicgames.com, wikipedia.org, archive.org, gdcvault.com, youtube.com and others). So **no page in this report was read directly**. Every finding is tagged [summary], meaning it comes from the search engine's extract of the named page, often with a quoted sentence. Quotes are as the extract gave them and should be checked against the page before being repeated outside this repo. Where an extract itself was second-hand (a blog reporting a talk), I say so.

Sources are numbered; the list is in section (c).

## (a) Findings

### What the genre is, and why one input is enough

1. Vampire Survivors asks only for movement; attacks fire on their own at set intervals. Luca Galante took the form from the Korean mobile game Magic Survival. [summary] (S1, S2, S3)
2. Daniel Z. Klein (a Riot designer, essay of March 2025) lists the defining traits: top-down view, auto-aim, runs of roughly 20 to 30 minutes, weapon evolutions, heavy meta-progression, and **build crafting as the main skill, with "breaking the game" as a wanted outcome**. The player "mostly moves and builds". [summary] (S4)
3. Klein's list of things that push a game out of the genre: focus on aiming, specific skill usage, elaborate boss fights, small individual rooms. His "borderline" list: telegraphed enemy attacks you must dodge, enemy projectiles that cannot be destroyed, dashes, other active skills that test timing. [summary] (S4)
4. Enemies in Vampire Survivors barely change behaviour (they walk at you); what changes is how many there are and how much the player's output has multiplied. The fantasy is crushing a swarm, not outsmarting one enemy. [summary] (S5)
5. Galante's method was improvised: no fixed vision, built piece by piece, long testing with two or three weapons. His gambling-industry background shaped the chest opening (flash, sound, fanfare) and, by his account, not the rest of the design. [summary] (S6, S7, S2)
6. Galante on why a run mode suits RPG combat: in several big RPGs he only had fun with the combat at the end, "I felt like playing 30 hours of story mode was actually the tutorial for the game". The roguelike loop lets the player use the full kit again and again. [summary] (S8)

### Run length (the numbers actually shipped)

7. Vampire Survivors: soft limit of 15, 20 or 30 minutes depending on stage; the Reaper arrives at 30:00 and one more each minute. [summary] (S2, S9)
8. Vampire Survivors added **Hurry mode** in update 0.4.2: the clock runs double speed, a 30 minute stage takes 15, timed events still land at their timer marks, and the mode gives +25% experience. Coverage frames it as an answer to players without 30 minutes to spare. [summary] (S10)
9. 20 Minutes Till Dawn: 20 minute standard, a 10 minute Quickplay, and Endless; the free demo was 10 minutes. I found no stated reason for the 20. [summary] (S11)
10. Magic Survival (mobile, 2019 in Korea by most sources): most runs last 10 to 20 minutes. [summary] (S12)
11. Brotato: 20 waves. Wave length starts at 20 s, grows 5 s per wave for eight waves, holds at 60 s, and wave 20 is 90 s: about 1,170 s (19.5 minutes) of combat, cut into pieces by a shop after every wave. [summary] (S13, S14)
12. Deep Rock Galactic: Survivor: a dive is five stages; each of the first four ends with an elite, the fifth with a Dreadnought; after the stage objective a 30 second timer runs to reach the drop pod. [summary] (S15, S16)
13. Survivor.io (mobile): a chapter is about 15 minutes with several bosses; community guides put bosses near minutes 5, 10 and 15 but disagree on exact marks. [summary] (S17)
14. Halls of Torment: 30 minute runs. The studio pitched it as a "candy bar" or "small-scale pocket version" of Diablo-style ARPGs. [summary] (S18, S19)
15. Naavik's analysis of a mobile roguelite states the tension plainly: short sessions suit mobile best, but roguelites "require chunky rounds of gameplay to give the player a feeling of power progression within the dungeon run". Archero's early chapters are about 50 rooms and about 15 minutes, each encounter under a minute. [summary] (S20, S21)

### Reward cadence and the power curve

16. JB Oger's breakdown: because each weapon has 8 levels and each passive 5, Vampire Survivors can hand out a reward about every 23 seconds, where a "12 items in 30 minutes" design would give one every 2 minutes 30. The increments are small and many. [summary] (S5)
17. Oger also measured the permanent PowerUps at roughly 2.5x damage and at least 2x health when maxed, and notes players do not feel this as a handout; they credit their own skill. [summary] (S5)
18. A fan design teardown describes the 30 minute arc as fragile at the start, dominant around minute 15, and screen-clearing at the end, with pressure that "rises, breaks and returns"; enemy density ramps by the minute while player power ramps faster. [summary] (S22)
19. A psychology piece on the game points to a "near miss" effect: runs that end shortly before the 30 minute mark feel close enough to pull the player back in. [summary] (S23)

### Enemy scheduling and density

20. Vampire Survivors schedules enemies per minute: each minute has a set of enemy types, a minimum count on screen, and a spawn interval. One fan reference gives a figure of 300 live enemies above which the periodic spawner stops. This number comes from one fan site with messy tables; treat as approximate. [summary] (S24)
21. When the experience gem limit is reached, new kills add their value to an existing gem (which turns red) instead of spawning another object. It is a performance measure that became a known feature. [summary] (S9)
22. Poncle rebuilt the game in a new engine for Xbox and mobile because the original build did not run well elsewhere; the stated goal was that players should not notice. [summary] (S25)
23. Hobby and template projects give usable budgets: one plan sets caps of 400 enemies, 600 projectiles, 400 gems; one benchmark reports about 800 enemies at 60 fps with brute-force collision against about 4,100 with a spatial hash (desktop); object pooling mainly removes garbage-collection stutter rather than raising the ceiling. These are small-project numbers, not from a shipped mobile title. [summary] (S26)

### Upgrade choice

24. Vampire Survivors holds six weapons and six passives; evolutions need a specific weapon and passive pair plus a chest. Reroll, Skip and Banish are limited-use tools bought in the permanent PowerUp shop. [summary] (S27, S22)
25. One essay argues Banish exists because a growing weapon pool made "sequential choices from random menus" noisy and arbitrary; banishing costs an upgrade now to make later offers more focused, and its limited count is what keeps it a decision. The essay credits Galante with this reasoning in a talk I could not locate. [summary, second-hand] (S28)
26. Brotato offers four stat upgrades on level-up and four shop slots between waves, with reroll at a rising price (1 at wave 1, 23 at wave 20, plus more per reroll in the same shop) and a lock to hold an offer. A later beta **removed the ability to ban weapons** because it gave too much control over the pool and produced overpowered results. [summary] (S13, S14, S29)
27. Kay Yu (HoloCure): a character ability must be explainable in one text box; "once it takes more than that to explain, it starts to become Yugioh". He also says implementing a character is quick and the design takes weeks. [summary] (S30)
28. Survivor.io: boss crates upgrade existing abilities and have a small chance of several upgrades at once. [summary] (S31)

### Pickup feel

29. Experience is a world object, not an automatic award, and pickup range is a core stat (Klein). This makes collecting a movement decision. [summary] (S4)
30. Devlog-level practice for gem sound: raise pitch one semitone per pickup inside a 0.4 s window, cap at +12, then reset; cap simultaneous voices (16 in one project); give bigger enemies deeper death sounds. One team switched the rising pitch off because it sounded too sweet for a dark game. [summary] (S32)

### Objectives inside a run

31. Funday (Deep Rock Galactic: Survivor) built levels around mining, which made maps smaller than genre norm; players can cut tunnels to create bottlenecks. [summary] (S33, S34)
32. Funday tried adding more mission content and pulled back: "What we found during that process was that it took away from the autoshooter. The game started to get too much about the mission." [summary] (S34)
33. Funday's director Anders Leicht Rohde: they broke four or five reference games into features and keep innovation "as low as possible", "it's this game but with that". [summary] (S35)
34. Halls of Torment's Agony mode scales monster count, monster health and XP drops to the player's performance, and is unlocked by beating the stage's lord. A reviewer notes its unlocks are mostly stronger variants of existing items. [summary] (S36)

### Bosses

35. AppQuantum's teardown of Survivor.io: before a boss, all other enemies die, the fight zone is fenced and cannot be left, the player is notified, each boss has its own behaviour, and killing it is required to finish. In Vampire Survivors a boss is a large enemy in the crowd that the player can simply walk away from. [summary] (S31)
36. A devlog on telegraphs for phone-sized screens: one distinct shape per attack kind (dashed line for a charge, ground circle for a slam, cone for a sweep), because "when two attacks share the same shape, players stop trusting telegraphs"; windups of roughly 450 to 700 ms on phones; a 5 second warning made players dodge too early. Single hobby source. [summary] (S37)

### What makes weak survivors-likes feel flat

37. Recurring complaints across reviews: one flat plane with bland enemies; a single map; permanent upgrades too small to feel between runs; no room for build expression so long sessions become a chore; meta currencies that stretch play time instead of adding decisions. [summary] (S38)
38. Dave Crooks (Enter the Gungeon) says the genre's popular power curve is closer to a slot machine: a rush of fanfare and choices. He traces it to Vampire Survivors and then Balatro. [summary] (S39)
39. Chasing Carrots told an interviewer the subgenre's "golden age" is mostly over; Galante calls the clone wave a gold rush. New entries need a real twist. [summary] (S40, S35)
40. Chasing Carrots on balance: "playing our own game a lot and making a ton of gut decisions", plus spreadsheets for planned progression, plus Early Access feedback. A post-1.0 patch cut damage from all sources by 10 to 20% and base block and defence by about half so more play styles stay viable with many artifacts active. [summary] (S19, S36)

## (b) Disagreements among sources

- **Telegraphed bosses.** Klein treats dodge-the-telegraph attacks as borderline for the genre and elaborate boss fights as disqualifying. Survivor.io, Deep Rock Galactic: Survivor and Halls of Torment all ship fenced or staged boss fights and are among the most played entries. The disagreement is about purity versus variety, and the market has sided with bosses as punctuation.
- **Run length.** 30 minutes is the original, but the makers themselves added a 15 minute option (Hurry), 20 Minutes Till Dawn ships a 10 minute mode, and the mobile-native entries sit at 10 to 15. Naavik's point cuts the other way: too short and the in-run power arc cannot be felt.
- **Objectives.** Funday found extra missions pulled attention from the auto-shooting; Halls of Torment and Survivor.io lean on quests and chapters. The common ground is that objectives must be done by moving through the swarm, not by stopping it.
- **Player control over the offer pool.** Vampire Survivors added Banish to reduce noise; Brotato removed weapon banning because it gave too much control. Both agree control must be scarce.
- **Meta-progression.** Oger reads Vampire Survivors' permanent boosts as a strength (felt as skill). Crooks and several reviewers read heavy meta as grind and slot-machine design.
- **Numbers on enemy caps** vary by source and none is from a primary developer statement.

## (c) Sources

All [summary]. Dates are the publication dates as far as the search extracts showed them; "n.d." where not shown.

- S1. "How 'Vampire Survivors' Went From Obscurity to 27,000 People Playing at Once", Vice/Waypoint, 2022. https://www.vice.com/en/article/how-vampire-survivors-went-from-obscurity-to-27000-people-playing-at-once/
- S2. "Vampire Survivors", Wikipedia. https://en.wikipedia.org/wiki/Vampire_Survivors
- S3. "Vampire Survivors-like", Wikipedia. https://en.wikipedia.org/wiki/Vampire_Survivors%E2%80%93like
- S4. Daniel Z. Klein, "Horde Survivor Survivor", March 2025. https://danielzklein.com/horde-survivor-survivor/
- S5. JB Oger, "The Secret Sauce of Vampire Survivors", The Arcade Artificer, March 2023. https://jboger.substack.com/p/the-secret-sauce-of-vampire-survivors
- S6. "Vampire Survivors development sounds like an open-source-fueled fever dream", Game Developer, 2022. https://www.gamedeveloper.com/design/vampire-survivors-development-sounds-like-an-open-source-fueled-fever-dream
- S7. "Vampire Survivors saved its creator from working on mobile gambling games" and "Vampire Survivors creator 'didn't have a vision'...", PC Gamer, 2022-2023. https://www.pcgamer.com/vampire-survivors-saved-its-creator-from-working-on-mobile-gambling-games/ and https://www.pcgamer.com/vampire-survivors-creator-didnt-have-a-vision-when-he-started-making-the-game-that-allowed-him-to-quit-his-job/
- S8. "I felt like playing 30 hours of story mode was actually the tutorial", GamesRadar, 2025. https://www.gamesradar.com/games/roguelike/i-felt-like-playing-30-hours-of-story-mode-was-actually-the-tutorial-too-many-rpgs-and-jrpgs-end-after-their-combat-really-gets-good-vampire-survivors-creator-says-which-is-where-the-roguelike-formula-is-so-great/
- S9. Vampire Survivors Fandom wiki, "The Reaper/Other Strategies"; Rogue Ranker boss guide. https://vampire-survivors.fandom.com/wiki/The_Reaper/Other_Strategies and https://rogueranker.com/vampire-survivors-bosses/
- S10. "Vampire Survivors' newly added Hurry mode lets you finish a run in half the time", Gamesear, 2022; GameRant Hurry guide. https://www.gamesear.com/indie-games/vampire-survivors-newly-added-hurry-mode-lets-you-finish-a-run-in-half-the-time and https://gamerant.com/vampire-survivors-how-to-unlock-hurry-mode/
- S11. Game*Spark developer interview with flanne, 15 June 2022 (Japanese); "20 Minutes Till Dawn", Wikipedia. https://www.gamespark.jp/article/2022/06/15/119512.html and https://en.wikipedia.org/wiki/20_Minutes_Till_Dawn
- S12. "Magic Survival Review", random-games.com, March 2021; TapTap review. https://random-games.com/2021/03/28/magic-survival/ and https://www.taptap.io/post/1741711
- S13. teemo.dev Brotato teardown and wave pages (fan analysis), n.d. https://teemo.dev/game-design/brotato/systems/teardown/ and https://teemo.dev/game-design/brotato/systems/wave-scripting-and-spawns/
- S14. Adrian Hon, "Brotato", August 2023. https://mssv.net/2023/08/29/brotato/
- S15. Deep Rock Galactic wiki, "Survivor: Elimination". https://deeprockgalactic.wiki.gg/wiki/Survivor:Elimination
- S16. TheGamer, Deep Rock Galactic: Survivor review. https://www.thegamer.com/deep-rock-galactic-survivor-review/
- S17. Survivor.io chapter guides (SimpleGameGuide, BlueStacks). https://simplegameguide.com/how-to-beat-chapter-1-survivor-io/ and https://www.bluestacks.com/blog/game-guides/survivor-io/sio-skills-evolution-guide-en.html
- S18. "Halls of Torment", Wikipedia (cites Paul Lawitzki's 2023 Game Industry Conference talk). https://en.wikipedia.org/wiki/Halls_of_Torment
- S19. "Inside Halls of Torment: An Interview with Chasing Carrots", FullCleared, 2024. https://fullcleared.com/features/inside-halls-of-torment-an-interview-with-chasing-carrots/
- S20. Naavik, "Mighty DOOM: How Doom's Mobile Spinoff Misstepped". https://naavik.co/deep-dives/how-dooms-mobile-spinoff-misstepped/
- S21. Scott Fine, "Finding the Fun: Archero Part 1 - Gameplay", July 2019. https://www.gamedeveloper.com/design/finding-the-fun-archero-part-1---gameplay
- S22. teemo.dev Vampire Survivors design pages (fan analysis). https://teemo.dev/game-design/vampire-survivors/design/
- S23. "Vampire Survivors: How developers used gambling psychology to create a BAFTA-winning game", The Conversation via TechXplore, April 2023. https://techxplore.com/news/2023-04-vampire-survivors-gambling-psychology-bafta-winning.html
- S24. teemo.dev, "Stages and Enemies Reference". https://teemo.dev/game-design/vampire-survivors/systems/stages-and-enemies-reference/
- S25. Windows Central, "Vampire Survivors was rebuilt just to run well on Xbox consoles", April 2023; PC Gamer on the new engine. https://www.windowscentral.com/gaming/vampire-survivors-was-rebuilt-just-to-run-well-on-xbox-consoles
- S26. Hobby sources on performance: https://github.com/igogot/survivor-game , https://github.com/nsgo-dev/game/issues/1525 , https://last-minute-push.itch.io/survival-unleashed/devlog/1699857/when-the-horde-became-a-blob
- S27. Vampire Survivors wiki, "PowerUps". https://vampire.survivors.wiki/w/PowerUps
- S28. "Vampire Survivors: Banish mechanic", gmdq substack, n.d. https://gmdq.substack.com/p/vampire-survivors-banish-mechanic
- S29. GameGene, "Brotato game design: design moves and developer intent". https://gamegene.app/en/game/brotato
- S30. Kay Yu on X, November 2022. https://x.com/kaynimatic/status/1591324491992690688 and https://x.com/kaynimatic/status/1589584723051171842
- S31. Oleg Alyautdinov and Oleg Lomakov (AppQuantum), "How innovation and iteration has transformed Survivor.io", PocketGamer.biz, October 2022. https://www.pocketgamer.biz/feature/79592/how-innovation-and-iteration-has-transformed-survivorio/
- S32. Audio devlogs and pull requests: https://github.com/Eduard-K-A/only_survive/pull/42 , https://github.com/kili-skiff/survivor-rpg/pull/112
- S33. "How Deep Rock Galactic: Survivor's Levels Were Designed Around Mining", 80.lv. https://80.lv/articles/how-deep-rock-galactic-survivor-s-levels-were-designed-around-mining/
- S34. "'Deep Rock Galactic: Survivor' finds joy in breaking the rules of 'Vampire Survivors'", NME, 2023. https://www.nme.com/features/deep-rock-galactic-survivor-finds-joy-in-breaking-the-rules-of-vampire-survivors-3461649
- S35. "Vampire Survivors kicked off a game development gold rush...", GamesRadar (from Edge), April 2025. https://www.gamesradar.com/games/action/vampire-survivors-kicked-off-a-game-development-gold-rush-but-has-a-legitimately-new-genre-emerged-between-the-cash-ins/
- S36. FullCleared Halls of Torment review and update news. https://fullcleared.com/reviews/halls-of-torment-review/
- S37. autorun666, "Designing Readable Boss Attack Telegraphs for Mobile & Desktop Survivors", itch.io devlog. https://autorun666.itch.io/swarmwave/devlog/1872815/designing-readable-boss-attack-telegraphs-for-mobile-desktop-survivors
- S38. PC Gamer, Blood Dungeon review; Gabriel Toschi, Geometry Survivor review; Backloggd reviews. https://www.pcgamer.com/games/roguelike/blood-dungeon-review/ and https://gabtoschi.com/blog/review/geometry-survivor.html
- S39. Kotaku, "Enter The Gungeon Creators Say Roguelikes Have Become 'Cash-Grabby'" (reporting a Polygon interview), 2026. https://kotaku.com/enter-the-gungeon-balatro-vampire-survivors-roguelikes-gambling-dodge-roll-cash-grab-2000690804
- S40. Pieuvre interview with Chasing Carrots. https://www.pieuvre.ca/?p=62650

Not reached at all (blocked, and search extracts too thin to use): the Noclip documentary "The Making of Vampire Survivors", Galante's 80.lv interview, the W4 Games interview with Chasing Carrots, the Epic Store feature on the genre.

## (d) Confidence

| Finding | Confidence | Why |
|---|---|---|
| Shipped run lengths (7 to 14) | High | Game facts, several independent sources each |
| Hurry mode exists and halves the run (8) | High | Multiple sources; the developer's reason is inferred by press |
| Reward about every 23 s; many small steps (16) | Medium | One analyst's arithmetic, plausible from the level counts |
| Power outruns threat, then a hard stop (18) | Medium | Fan analysis plus game facts; no developer statement found |
| 300 enemy figure, gem merge (20, 21) | Medium-low for the number, high for the merge | One fan table for the number |
| Banish reasoning (25) | Low-medium | Second-hand attribution |
| Brotato removing weapon ban (26) | Medium | One analysis site citing patch notes |
| Funday pulling back from missions (32) | Medium-high | Direct quote in a named interview, seen via extract |
| Boss fencing in Survivor.io (35) | Medium-high | Named industry authors |
| Telegraph windup 450 to 700 ms (36) | Low | One hobby devlog; use as a starting value to test |
| Flatness causes (37) | Medium | Opinion, but consistent across unrelated reviewers |

## (e) Implications for this game

1. **Fifteen minutes is defensible, and it is the mobile end of the proven range.** The original's own makers ship a 15 minute option; Survivor.io chapters are about 15; Archero chapters about 15. Do not go to 30. Consider a second, shorter gate type (5 to 8 minutes, lower rank, lesser reward) for a bus-stop session, on the model of 20 Minutes Till Dawn's Quickplay. Do not go below about 5: the in-run power arc needs room (Naavik).
2. **Compress the arc, do not truncate it.** With 15 minutes, the three beats (fragile, dominant, pressed) should land near 0 to 3, 4 to 10, 11 to 15. Hurry mode kept every event and doubled the clock; do the same in spirit. Check with `tools/gate-sim.js` that the stand-in's kill rate peaks before the boss and that the last three minutes before 15:00 are the densest.
3. **Reward cadence target: a level-up or other reward roughly every 20 to 30 seconds through the middle of the run.** In a 15 minute gate that is 30 to 45 picks. This only works if upgrades come in many small ranks (Vampire Survivors: 8 per weapon, 5 per passive). Count level-ups per run in the sim and tune the XP curve to that number.
4. **Keep 1 of 3, add scarce control.** Give a small number of rerolls and one or two banishes per gate. Keep them few; Brotato had to remove pool control that was too strong. These could be earned by the persistent character (a guild perk or tree node) without adding raw power.
5. **Slot limits make builds.** Cap run weapons and run passives (the genre standard is 6 and 6; on a phone screen 4 and 4 or 5 and 5 may read better). Without a cap, every run converges on everything.
6. **Evolutions give the mid-run goal.** A pair rule (this run weapon at max plus this passive, cashed in by a chest) turns chests from loot into a build objective and gives the player something to plan from the first pick. The existing element synergies in the skill tree are a natural source of pair names.
7. **Chests and secrets must be reached by moving through the swarm.** Funday's lesson: an objective that takes attention away from the auto-shooting weakens the game. Good: a chest that needs the player to stand in a ring for 5 seconds while enemies press; a secret behind breakable terrain; an elite that carries the key. Bad: anything that pauses the swarm or needs a menu.
8. **The boss at 15:00 is a deliberate step outside the pure genre; keep it short and readable.** The current design (swarm stops, four moves shown on the floor first) matches Survivor.io's fenced fight. Give each move its own shape, never reuse a shape for two moves, start windups around 600 to 700 ms on a phone and tune down, and avoid warnings so long that the player moves early. Let the run build still matter in the fight (boss health tuned so a strong build ends it in 45 to 90 seconds) so it does not become a test of a different skill.
9. **Make pickup a movement decision and make it sound good.** XP as objects, pickup radius as an upgradeable stat, a magnet pull when close, rising pitch on chained pickups with a cap, and a vacuum pickup as a rare drop. Merge gems above a cap (the red gem trick) for performance.
10. **Budget the screen.** Start with hard caps in the region of 300 to 400 live enemies, 400 gems, and pooled projectiles, then measure on a mid-range Android phone. When the cap is hit, raise enemy health or spawn elites instead of adding bodies.
11. **Avoid the flatness list.** More than one arena shape, enemy kinds per gate type, upgrades whose effect is visible on screen, and an explanation of each upgrade that fits in one text box. The handoff already lists arena shapes and per-gate enemies as not done; this research says they are the first things players notice.
12. **The RPG is the answer to "why another survivors game".** Galante's own complaint about RPGs (the combat only gets good at the end) is the argument for gates: they are where the persistent character's kit gets used at full stretch, repeatedly. See R10 for how to connect the two without breaking either.
