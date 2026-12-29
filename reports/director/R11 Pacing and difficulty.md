# R11 Pacing and difficulty

Research date: 2026-12-29. Scope: gameplay only, no monetization.

## Access note (read this first)

Direct page fetches were blocked for every content host in this session (see R9). **No page was read directly.** Every finding is tagged [summary]: it comes from the search engine's extract of the named page. Several pacing sources below are textbooks-by-proxy (blogs restating Schell or Csikszentmihalyi); I mark those as secondary. The strongest primary material here is Mike Booth's Left 4 Dead slides, Jenova Chen's thesis, and Robin Hunicke's paper, each seen only through extracts.

## (a) Findings

### Flow and who controls difficulty

1. Jenova Chen's MFA thesis "Flow in Games" (2006) applies Csikszentmihalyi's flow: keep the player between anxiety (too hard) and boredom (too easy). His conclusion is against a hidden system doing the adjusting. Players who noticed it "felt cheated": "the game is easier if I play bad, harder if I play well". [summary] (S1, S2)
2. Chen's alternative is "embedded" adjustment: give the player choices inside the play that set their own challenge, without a menu. In flOw the player chooses when to dive deeper or which creatures to take on: "small risk, small reward; big risk, big reward". Simple controls let a novice in; the same controls leave room for mastery. [summary] (S1, S2)
3. Robin Hunicke's "The Case for Dynamic Difficulty Adjustment in Games" (2005, the Hamlet system): in her trial, adjustment showed no significant correlation with enjoyment for novice players, and some players did not realise they had been helped. Crude adjustment can work without being noticed, but it is not a route to more fun by itself. [summary] (S3)
4. Resident Evil 4 ran a hidden rank of 1 to 10 (secondary sources say normal play starts near 6); doing well raises it, taking damage and dying lower it; Capcom never announced it. Commentators give two reasons for hiding it: players are not patronised, and it cannot be gamed by dying on purpose. Those reasons are commentators' inferences. [summary] (S4)
5. Hopoo (Risk of Rain) tried a difficulty that tracked how fast the player killed enemies. It removed the "highs and lows", so they dropped it for difficulty that rises with time, to give "a sense of urgency" and force "tough choices often". [summary] (S5)
6. Halls of Torment's Agony mode does scale monster count, health and XP to performance, but as an opt-in mode unlocked after beating the stage. [summary] (S6)

### Tension and release

7. Mike Booth's Left 4 Dead Director (Valve, 2009 slides) is the clearest worked model. It estimates each survivor's "emotional intensity" (up with damage taken, incapacitation, enemies killed nearby; decays when not fighting) and cycles: **Build Up** (full threat until intensity passes a peak), **Sustain Peak**, **Peak Fade** (threat drops so the current fight can finish), **Relax** (minimal threat for about 30 to 45 seconds or until the team has travelled far enough), then Build Up again. [summary] (S7)
8. Booth's key line: the algorithm "adjusts pacing, not difficulty". How often threats come changes; how strong each one is does not. He called the intensity estimate crude and said the pacing works anyway. [summary] (S7)
9. The "sawtooth" description common in design writing: difficulty climbs to a peak (a boss or challenge room), drops after it (rest area, story, a new mechanic), then climbs to a higher peak. One level-design reference adds that a breather or resource cache placed just before the hardest beat makes the spike land harder. Secondary sources. [summary] (S8)
10. Jesse Schell's "interest curve" (The Art of Game Design) is the usual citation for a rising and falling line of tension shaped like a story. Seen only through a blog's paraphrase. [summary, secondary] (S9)
11. Shipped survivors-likes build the sawtooth into structure:
    - Brotato: 20 fights of 20 to 90 seconds, each followed by a shop. [summary] (S10)
    - Deep Rock Galactic: Survivor: five stages, each ending with an elite and a 30 second dash to the pod, then upgrades. [summary] (S11)
    - Archero: encounters under a minute, then a breath, with an enemy-rooms, angel, boss rhythm that "lets players know what to expect". [summary] (S12)
    - Vampire Survivors: one unbroken 30 minutes, but pressure "rises, breaks and returns" through the per-minute wave table, and each level-up and chest pauses the action. [summary] (S13)
12. One blog describes bosses arriving on a fixed beat (every two minutes in its example) as a metronome for pressure spikes, with elites as smaller beats between. Unverified blog. [summary] (S14)
13. Balatro hides the predicted score on purpose. LocalThunk: the game is more fun when you "build the Rube Goldberg machine and watch it go" before knowing whether the hand wins; with a preview players would "just click on it". Uncertainty before the result is tension the designer chose to protect. [summary] (S15)

### Short sessions

14. Vampire Survivors' Hurry mode (clock at double speed, 30 minutes becomes 15, +25% experience) and 20 Minutes Till Dawn's 10 minute Quickplay show the genre's makers offering half-length runs by compressing, not by cutting the ending. [summary] (S16, S17)
15. Naavik: short, snappy sessions are the stickiest on mobile, but roguelites need "chunky rounds" for the player to feel power growth inside the run. Archero resolves it with about 15 minute chapters made of sub-minute rooms, so a session can stop at many points. [summary] (S18, S12)
16. A generic mobile design piece gives 1 to 4 minutes for single-run arcade and roguelite challenges. Generic source, low weight. [summary] (S19)
17. For phone screens, a hobby devlog found attack warnings need about 450 to 700 ms, longer than on a keyboard, and that very long warnings (5 s) cause early, wrong dodges. [summary] (S20)

### Failure cost

18. Supergiant's whole structure for Hades was built to "take the sting of failure and reduce that as much as possible"; they wanted to avoid rage-quitting at the moment of death. [summary] (S21)
19. Hades' God Mode: 20% damage resistance, +2% per death, cap 80% (wiki). Help grows with failure, is stated openly, and is optional. [summary] (S22)
20. Dead Cells: "death as progression"; and never let the player blame the controls. Removing cheap deaths (ledge snap, auto-facing) let the team make real combat harder without rage-quitting. [summary] (S23)
21. Partial loss as stakes: Dead Cells loses the cells collected since the last safe point; Archero pays a room's gold only when the room is cleared; Deep Rock Galactic: Survivor requires reaching the pod. Each puts a piece at risk, not the whole run's worth. [summary] (S24, S12, S11)
22. The Conversation's piece on Vampire Survivors notes the "near miss" pull of dying just short of the 30 minute mark. A death close to a visible goal brings players back; a death far from any goal does not. [summary] (S25)

## (b) Disagreements among sources

- **Hidden adjustment.** Resident Evil 4 hides it and is praised; Hunicke found players often do not notice. Chen says players who do notice feel cheated, and Hopoo found performance-tracking flattened the game. The safe reading: adjust **pacing** (when the next wave or lull comes) in the background as Left 4 Dead does, and leave **difficulty** (how strong things are) to choices the player makes knowingly.
- **Where the rest goes.** Most writing puts the lull after the peak; one level-design reference puts a breather just before it. Left 4 Dead does both in effect (Relax, then Build Up into the next peak). Not a real conflict: a short calm before a boss and a release after it.
- **Unbroken run or cut into pieces.** Vampire Survivors is one continuous ramp; Brotato, Archero and Deep Rock Galactic: Survivor cut the run into short fights with rests. Mobile-leaning designs favour the pieces.
- **Session length on mobile.** "1 to 4 minutes" (generic advice) against "about 15 minutes in sub-minute pieces" (the shipped mobile roguelites). The shipped games are the better evidence.
- **Showing the player the numbers.** Balatro withholds the score preview for tension; much UX advice says show everything. LocalThunk's own later addition of a deck view (after seeing players count cards by hand at the cost of fun) shows the line: hide the outcome, not the inputs.

## (c) Sources

All [summary].

- S1. Jenova Chen, "Flow in Games", MFA thesis, USC, 2006. https://www.jenovachen.com/flowingames/Flow_in_games_final.pdf
- S2. Engadget/Joystiq, "Flow in Games: an interactive thesis on dynamic difficulty" (12 September 2006) and "Joystiq interview: Jenova Chen" (18 September 2006). https://www.engadget.com/2006-09-12-flow-in-games-an-interactive-thesis-on-dynamic-difficulty.html
- S3. Robin Hunicke, "The Case for Dynamic Difficulty Adjustment in Games", ACM ACE 2005. https://dl.acm.org/doi/pdf/10.1145/1178477.1178573
- S4. Resident Evil wiki, "Game Rank (RE4)"; WN Hub, "Developer Library: Secrets of Resident Evil 4" (summarising a Game Maker's Toolkit video). https://residentevil.fandom.com/wiki/Game_Rank_(RE4) and https://wnhub.io/news/other/item-11906
- S5. "Risk of Rain", Wikipedia, development section. https://en.wikipedia.org/wiki/Risk_of_Rain
- S6. FullCleared, Halls of Torment review and update notes. https://fullcleared.com/reviews/halls-of-torment-review/
- S7. Michael Booth, "The AI Systems of Left 4 Dead" (AIIDE 2009) and "Replayable Cooperative Game Design: Left 4 Dead" (GDC 2009), Valve. https://steamcdn-a.akamaihd.net/apps/valve/2009/ai_systems_of_l4d_mike_booth.pdf and https://cdn.fastly.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf
- S8. gamedesign.gg, "Flow Theory in Game Design"; a level-design pacing reference. https://gamedesign.gg/articles/flow-theory/
- S9. Baturhan Gurbuz, "The Sequence Map: How Games Choreograph Their Own Pulse" (paraphrasing Schell). https://baturhangurbuz.substack.com/p/the-sequence-map-how-games-choreograph
- S10. teemo.dev Brotato wave pages (fan analysis); Adrian Hon, "Brotato", August 2023. https://teemo.dev/game-design/brotato/systems/wave-scripting-and-spawns/ and https://mssv.net/2023/08/29/brotato/
- S11. Deep Rock Galactic wiki, "Survivor: Elimination"; TheGamer review. https://deeprockgalactic.wiki.gg/wiki/Survivor:Elimination
- S12. Scott Fine, "Finding the Fun: Archero Part 1 - Gameplay", July 2019. https://www.gamedeveloper.com/design/finding-the-fun-archero-part-1---gameplay
- S13. teemo.dev Vampire Survivors design pages (fan analysis). https://teemo.dev/game-design/vampire-survivors/design/
- S14. Dark Tether Games, "Difficulty Curves: How Games Keep You in the Zone". https://darktethergames.com/blog/game-difficulty-design
- S15. Mark Brown, "Balatro's 'Cursed' Design Problem", Game Maker's Toolkit, April 2024; Aftermath, "Should You Play Balatro With A Calculator?". https://gmtk.substack.com/p/balatros-cursed-design-problem and https://aftermath.site/balatro-the-long-dark/
- S16. Gamesear and GameRant on Hurry mode, 2022. https://www.gamesear.com/indie-games/vampire-survivors-newly-added-hurry-mode-lets-you-finish-a-run-in-half-the-time
- S17. "20 Minutes Till Dawn", Wikipedia; Game*Spark interview, 15 June 2022. https://en.wikipedia.org/wiki/20_Minutes_Till_Dawn
- S18. Naavik, "Mighty DOOM: How Doom's Mobile Spinoff Misstepped". https://naavik.co/deep-dives/how-dooms-mobile-spinoff-misstepped/
- S19. "Designing Mobile Game Loops for Short Sessions", bestgaming.space. https://bestgaming.space/designing-for-short-sessions-crafting-mobile-game-loops-that
- S20. autorun666, "Designing Readable Boss Attack Telegraphs for Mobile & Desktop Survivors", itch.io devlog; companion DEV post. https://autorun666.itch.io/swarmwave/devlog/1872815/designing-readable-boss-attack-telegraphs-for-mobile-desktop-survivors
- S21. Tom's Guide, "Hades exclusive: Supergiant explains why we love (and hate) roguelikes", 2020; Game Developer on Hades' narrative rewards. https://www.tomsguide.com/features/hades-exclusive-interview-supergiant
- S22. Inverse, "'Hades' devs reveal how God Mode solves the worst thing about the genre", 2021; Hades wiki. https://www.inverse.com/gaming/hades-god-mode-interview
- S23. Game Developer, "Video: How cheating and making player life easier helped Dead Cells shine", 2019; Bénard's GDC 2019 slides. https://www.gamedeveloper.com/design/video-how-cheating-and-making-player-life-easier-helped-i-dead-cells-i-shine
- S24. "Dead Cells", Wikipedia. https://en.wikipedia.org/wiki/Dead_Cells
- S25. The Conversation via TechXplore, "Vampire Survivors: How developers used gambling psychology to create a BAFTA-winning game", April 2023. https://techxplore.com/news/2023-04-vampire-survivors-gambling-psychology-bafta-winning.html

## (d) Confidence

| Finding | Confidence | Why |
|---|---|---|
| Left 4 Dead's four-phase cycle and "pacing, not difficulty" (7, 8) | High | Primary slides, consistent secondary notes; exact Relax seconds medium |
| Chen: prefer player-driven adjustment (1, 2) | High | Thesis abstract and interview agree |
| Hunicke: no enjoyment gain for novices, help unnoticed (3) | Medium | Fragmentary extract of the paper |
| Resident Evil 4 hidden rank (4) | Medium | Wiki and commentary, no Capcom statement |
| Hopoo dropped performance-tracking difficulty (5) | Medium | Wikipedia's account |
| Sawtooth as a general rule (9, 10) | Medium | Widely repeated, seen only in secondary writing |
| Shipped run structures (11, 14) | High | Game facts |
| Phone telegraph windups 450 to 700 ms (17) | Low | One hobby devlog |
| Reduce the sting of failure; partial stakes (18 to 21) | High for intent, medium for transfer to this game | Developer quotes; different structures |

## (e) Implications for this game

Background from `HANDOFF.md`: a gate is 15:00 to the lord, enemy strength is gate power over character power times a time curve, death returns nothing, there is no mid-run save, and "whether fifteen minutes is the right length on a phone" is listed as needing hands-on tuning.

1. **Shape the 15 minutes as a sawtooth with named beats, not a smooth ramp.** A workable plan to test:
   - 0:00 to 1:00 sparse; the player chases enemies (Brotato's opening does this).
   - Three acts of about five minutes. Inside each: build for about 3:30, a peak of 45 to 60 seconds (an elite, a pack, or a chest that must be held), then a lull of 20 to 30 seconds with few spawns where XP can be swept up.
   - 4:30 to 5:00 and 9:30 to 10:00: an elite that drops a chest (the genre's 5 and 10 minute beats).
   - 14:20 to 15:00: a deliberate calm before the lord (the swarm thins; the handoff says it stops at 15:00). Calm before the peak makes the peak land.
   - After the lord: release. Loot shown slowly, no threat.
2. **Add a small pacing director that changes frequency, not strength.** Copy Booth's rule. Keep one number for "pressure" (rises with damage taken and enemies close to the player, decays otherwise). If pressure has been high for longer than a threshold, delay the next spawn group by a few seconds; if it has been low, bring it forward. Never change enemy health or damage this way. This keeps `SV.q` (the honest difficulty from the character-to-gate ratio) intact and visible, and avoids Chen's "felt cheated" problem.
3. **Leave difficulty in the player's hands.** The player already chooses the gate's rank. Add in-run choices in Chen's sense: an optional elite off to one side, a cursed chest that speeds enemies for a minute, the depths stair after rank A lords. Small risk small reward, big risk big reward, chosen by walking somewhere.
4. **Do not scale enemy strength to how well the player is doing.** Hopoo's experience and Chen's argument both point against it, and it would also blunt the reward for a good build, which is the genre's main pleasure.
5. **Make the run interruptible. This is the largest mobile gap found.** Every mobile-native reference is built from pieces a player can stop between. With no mid-run save, a phone call costs 14 minutes. At minimum, save a snapshot at each level-up screen and each five minute mark and offer "resume gate" on next launch; auto-pause on app background. This matters more than any tuning.
6. **Bank progress at the beats so death costs part, not all.** At 5:00 and 10:00, loot and experience found so far become safe. Death then loses only the current act's finds. It keeps stakes (Dead Cells, Archero and Deep Rock Galactic: Survivor all risk a piece) while removing the all-or-nothing loss that is hard to accept on a phone. It also makes a death at 14:30 a near miss (the player keeps two acts and wants the third) instead of a wipe.
7. **Offer a short gate.** A 6 to 8 minute variant with two acts and a lesser lord, for lower-rank gates or side objectives. Compress the same arc; do not just end early.
8. **Fair deaths only.** Bénard's rule fits a touch game well: forgive near misses on telegraph edges by a few pixels, give a brief invulnerability after a hit, never let a spawn appear on top of the player, keep the joystick responsive under load. Then the lord can be properly dangerous.
9. **Lord attack timing.** Start telegraphs at 600 to 700 ms on phone and tune by play. Give each of the four moves a distinct floor shape. Add a 1 to 2 second gap after each move (a micro release) so the fight breathes.
10. **Keep one uncertainty.** In the spirit of Balatro's hidden preview: do not show the player a "you will win" indicator in the gate (for example exact time-to-kill on the lord). Show inputs (their build, the lord's next move) and let the outcome play.
11. **What to measure in `tools/gate-sim.js` and on device.** Deaths by minute (a healthy sawtooth shows clusters at the peaks, not a flat spread or a wall at one minute); seconds of "no enemy within N units" per act (the lulls should exist); level-ups per minute; and, on a real phone, how many runs are abandoned by backgrounding the app.
