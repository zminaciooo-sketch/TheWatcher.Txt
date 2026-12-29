# R10 Roguelite and meta progression

Research date: 2026-12-29. Scope: gameplay only, no monetization.

## Access note (read this first)

Direct page fetches were blocked for every content host in this session (see R9 for the list). **No page was read directly.** Every finding is tagged [summary]: it comes from the search engine's extract of the named page. Check quotes against the page before repeating them outside this repo. The question of how a persistent RPG character should feed a run mode has little primary-source coverage; I say where I am reasoning from the sources rather than reporting them.

## (a) Findings

### Why permanent progress exists at all

1. Greg Kasavin (Hades): "Our big focus from the start with Hades was how to take the sting of failure and reduce that as much as possible", knowing that "it inherently feels bad to die in a game". The team's mantra was "every run counts". They built "many channels of permanent progression, as well as an ongoing narrative that would evolve from one playthrough to the next", so death reads as part of the structure and not as game over. [summary] (S1, S2)
2. Kasavin: the difficulty of the genre is "more a means to an end rather than a core feature"; roguelikes are not appealing simply because they are hard. Losing everything makes players reluctant to restart. [summary] (S1)
3. Kasavin: the team wanted the game engrossing but was "not interested in making it addictive", and avoided hooks such as daily login rewards. [summary] (S1)
4. Sébastien Bénard (Dead Cells, GDC 2019): two stated principles, "death as progression" and "each run counts". "Dying should be like 'woo yeah, I died, so I can do something new!'" Cells carry progress across runs, but cells collected in a section are lost if the player dies before reaching the end of it. [summary] (S3, S4, S5)
5. JB Oger: a roguelite delivers a complete small story in one session; meta-progression is the fix for the pain of losing, and is often used to unlock new content and mechanics so strategy is introduced over time. [summary] (S6)

### Where meta-progression goes wrong

6. The common statement of the failure: if enough permanent upgrades let the player win regardless of play, "the run stops being a test and becomes a grind toward a number". Many roguelites therefore prefer unlocks that add options (weapons, routes, characters) to flat stat boosts. [summary] (S7)
7. Player sentiment in long forum threads splits the same way: sidegrades and a wider pool are liked; permanent stat upgrades are the part people say is "ruining" roguelites. Defenders answer that the purpose is to unlock more to play with. Forum evidence only. [summary] (S8)
8. Dave Crooks (Enter the Gungeon) calls the balance of punishment against still feeling progress on the meta layer "probably the strongest thing in design", and criticises the newer slot-machine style of power curve. [summary] (S9, S10)
9. Scott Fine on Archero: when progress "relies on RNG and there's nothing I can do outside restarting my progress or grinding out of necessity rather than desire, it gets frustrating and pushes players away". [summary] (S11)
10. Bénard on The Binding of Isaac: with so many items, most of them weak, a new run has "a very low chance" of being a good one. Content unlocks can dilute the pool. [summary] (S12)
11. Cellar Door Games admitted that in Rogue Legacy progress "could still hit a wall" and added mechanics (Off-shore Banking) to give struggling players more ways forward. [summary] (S13)

### How the well-regarded games bound it

12. **Hades, God Mode.** Starts at 20% damage resistance and adds 2% per death up to 80% (cap figure from the wiki). Kasavin wanted the effect "immediately palpable" without breaking the game; the idea is more time to learn enemy patterns, not an easy mode. It can be toggled at any time. Kasavin says it is tied to Hades' structure and may not transfer. [summary] (S14, S15)
13. **Hades, Mirror of Night.** Most entries are either-or pairs, and the whole thing can be reset and respent. The permanent layer is itself a build choice, not only a ladder. [summary] (S16)
14. **Hades, Pact of Punishment.** After the first clear, the player picks conditions worth 1 to 4 Heat each; rewards follow Heat. Difficulty is raised by the player, in pieces they choose. (Critics' description; I found no Supergiant statement of intent.) [summary] (S17)
15. **Dead Cells.** Permanent power boosts make later runs easier (Bénard), and the Boss Stem Cell tiers then raise difficulty in steps the player unlocks by winning, with better rewards at each tier. [summary] (S12, S18)
16. **Dead Cells, fairness.** The team's rule was never to let the player blame the controls for a lost run (snap to a ledge missed by a few pixels, turn the character for an attack facing the wrong way). Because cheap deaths were gone, combat itself could be made harder. [summary] (S5)
17. **Slay the Spire.** No stat meta-progression to speak of; instead 20 Ascension levels unlocked one at a time, which the GDC slides label as player skill stratification. Giovannetti describes the game as systems-focused and about developing mastery. [summary] (S19, S20)
18. **Rogue Legacy 2.** The Lee brothers: "the whole point of Rogue Legacy is five-minute runs", and it has "so much permanent progression, compared to Dead Cells' more lateral progression". To keep runs honest they tie reward to handicap: the more debilitating an heir's trait, the larger its gold bonus. [summary] (S13, S21)
19. **Vampire Survivors.** Maxed PowerUps come to about 2.5x damage and 2x health, in many small steps, and players read the gain as their own skill (Oger). [summary] (S22)
20. **Halls of Torment.** Agony mode, unlocked per stage by killing its lord, scales monster count, health and XP to how the player is doing. [summary] (S23)
21. **Risk of Rain.** The designers tried a version where difficulty followed how fast the player killed things; it removed the game's "highs and lows", so they tied difficulty to time instead. [summary] (S24)

### A persistent RPG character feeding a run mode

22. Galante's argument for a run mode attached to an RPG: big RPGs often only let the combat shine at the very end; a repeatable run is where a finished kit gets used. [summary] (S25)
23. Survivor.io is described as differing from Magic Survival mainly by "heavier emphasis on long-term gear progression" outside the run, with a chapter that still has to be survived on the day. [summary] (S26)
24. Archero has the same split: run-only abilities chosen in the dungeon, permanent gear and talents outside. Fine's criticism lands on the moments when the permanent layer decides the outcome and the player can only grind. [summary] (S11)
25. I found no primary-source talk that addresses this exact structure (a full RPG character with tree, gear and companions entering a survivors arena). Findings 12 to 21 are the nearest evidence. What follows in (e) is reasoning from them.

## (b) Disagreements among sources

- **Is stat meta-progression good?** Hades, Dead Cells, Rogue Legacy and Vampire Survivors all use it and their makers defend it as taking the sting out of failure. Crooks, Slay the Spire's design, and a loud share of players hold that it replaces skill. The reconciling pattern in the successful cases: permanent power is paired with a difficulty ladder the player climbs (Heat, Boss Cells, Ascension), so power moves the player to a harder rung instead of flattening the game.
- **Lateral or vertical?** Dead Cells leans lateral (unlock more things), Rogue Legacy vertical (get stronger). The Lees say explicitly that copying the other would lose their game's identity. It is a choice of identity, not a right answer.
- **More unlocks are not free.** The usual advice is "unlock options, not stats". Bénard's Isaac remark is the counterweight: a bigger pool of mostly weak options lowers the chance of a good run.
- **Adaptive difficulty.** Halls of Torment scales to performance (opt-in mode); Hopoo found that tying difficulty to performance flattened the experience. See R11.
- **God Mode's transferability.** Widely praised by press; Kasavin himself cautions it is specific to Hades.

## (c) Sources

All [summary].

- S1. "Hades exclusive: Supergiant explains why we love (and hate) roguelikes", Tom's Guide, 2020. https://www.tomsguide.com/features/hades-exclusive-interview-supergiant
- S2. "How Supergiant weaves narrative rewards into Hades' cycle of perpetual death", Game Developer, 2020. https://www.gamedeveloper.com/design/how-supergiant-weaves-narrative-rewards-into-i-hades-i-cycle-of-perpetual-death
- S3. Sébastien Bénard, "Dead Cells: What the F*n!?", GDC 2019 slides. https://media.gdcvault.com/gdc2019/presentations/Benard-Sebastian-DeepCells.pdf (talk page: https://www.gdcvault.com/play/1025788/-Dead-Cells-What-the)
- S4. "Dead Cells", Wikipedia. https://en.wikipedia.org/wiki/Dead_Cells
- S5. "Video: How cheating and making player life easier helped Dead Cells shine", Game Developer, 2019; Steve Lilley's GDC 2019 notes. https://www.gamedeveloper.com/design/video-how-cheating-and-making-player-life-easier-helped-i-dead-cells-i-shine and https://stevelilley.com/2019/04/12/gdc-2019-talks-into-the-breach-and-dead-cells/
- S6. JB Oger, "The Emotions of Rogue-Lites". https://jboger.substack.com/p/the-emotions-of-rogue-lites
- S7. Heroic Labs, "What Is Meta Progression in Games?"; Bugnet, "How to Design a Roguelite Meta-Progression". https://heroiclabs.com/blog/what-is-meta-progression-in-games/ and https://bugnet.io/blog/how-to-design-a-roguelite-meta-progression
- S8. ResetEra threads on stat-based meta-progression. https://www.resetera.com/threads/im-starting-to-feel-that-stat-based-meta-progression-is-starting-to-ruin-roguelites-generally-speaking.1509337/
- S9. "Enter The Gungeon Developer Talks About How to Make a Good Roguelike", GameRevolution. https://www.gamerevolution.com/originals/463743-enter-the-gungeon-developer-what-makes-good-roguelike-interview
- S10. Kotaku and PC Gamer coverage of Dave Crooks's Polygon interview, 2026. https://kotaku.com/enter-the-gungeon-balatro-vampire-survivors-roguelikes-gambling-dodge-roll-cash-grab-2000690804
- S11. Scott Fine, "Finding the Fun: Archero" parts 1 and 2, July 2019. https://www.gamedeveloper.com/design/finding-the-fun-archero-part-2---progression
- S12. "Dead Cells' Designer Discusses Scrapped Ideas, Roguelikes, And The Potential For A Sequel", Game Informer, 30 December 2018. https://gameinformer.com/interview/2018/12/30/dead-cells-designer-discusses-scrapped-ideas-roguelikes-and-the-potential-for
- S13. Rogue Legacy 2 interviews: Siliconera (Teddy and Kenny Lee), Shacknews, Try Hard Guides; press-sheet material quoted by Overbaked. https://www.siliconera.com/rogue-legacy-2-interview/ and https://www.shacknews.com/article/117448/how-rogue-legacy-2-aims-to-go-from-a-castle-to-a-full-kingdom
- S14. "'Hades' devs reveal how God Mode solves the worst thing about the genre", Inverse, 2021. https://www.inverse.com/gaming/hades-god-mode-interview
- S15. Hades wiki, "God Mode"; Can I Play That summary, 11 August 2021. https://hades.fandom.com/wiki/God_Mode and https://caniplaythat.com/2021/08/11/hades-god-mode-explained-by-supergiant-games/
- S16. TheGamer, "Hades' Mirror Of Night Does Upgrades Right"; Frostilyte on Hades II arcana, April 2025. https://www.thegamer.com/hades-mirror-of-night-roguelite-progression/
- S17. Polydin, "Hades Game Design"; RPG Site Pact of Punishment guide. https://polydin.com/hades-game-design/
- S18. "Difficulty as Design: Dead Cells' Progressive Challenge and Player Engagement" (third-party essay). https://medium.com/@tunganh0806/difficulty-as-design-dead-cells-progressive-challenge-and-player-engagement-74f086064bf6
- S19. Anthony Giovannetti, "Slay the Spire: Metrics Driven Design and Balance", GDC 2019. https://www.gdcvault.com/play/1025731/-Slay-the-Spire-Metrics
- S20. Maintainers Anonymous episode 8, "Anthony Giovannetti on Mastery and Learning through Games". https://maintainersanonymous.com/games/
- S21. "Rogue Legacy 2", Wikipedia. https://en.wikipedia.org/wiki/Rogue_Legacy_2
- S22. JB Oger, "The Secret Sauce of Vampire Survivors", March 2023. https://jboger.substack.com/p/the-secret-sauce-of-vampire-survivors
- S23. FullCleared, Halls of Torment coverage. https://fullcleared.com/reviews/halls-of-torment-review/
- S24. "Risk of Rain", Wikipedia (development section); GameRant interview with Hopoo on Risk of Rain Returns. https://en.wikipedia.org/wiki/Risk_of_Rain and https://gamerant.com/risk-rain-returns-remake-interview/
- S25. GamesRadar, Galante "30 hours of story mode" interview, 2025. https://www.gamesradar.com/games/roguelike/i-felt-like-playing-30-hours-of-story-mode-was-actually-the-tutorial-too-many-rpgs-and-jrpgs-end-after-their-combat-really-gets-good-vampire-survivors-creator-says-which-is-where-the-roguelike-formula-is-so-great/
- S26. iGaming Lab review of Survivor.io; AppQuantum teardown on PocketGamer.biz, October 2022. https://www.pocketgamer.biz/feature/79592/how-innovation-and-iteration-has-transformed-survivorio/

Searched for and not found in usable form: Derek Yu on Spelunky's lack of permanent upgrades (the Boss Fight Books volume is the source; no extract), Edmund McMillen on unlocks, a Supergiant talk on boon design.

## (d) Confidence

| Finding | Confidence | Why |
|---|---|---|
| Permanent progress exists to soften failure (1, 4, 5) | High | Direct developer quotes from two studios, repeated across outlets |
| Stat meta can replace skill (6 to 9) | Medium-high | Consistent across designers, critics and players, though no data |
| God Mode numbers (12) | High for 20% and 2%; medium for the 80% cap | Cap is from the wiki |
| Power paired with a difficulty ladder (14, 15, 17) | High as a description of the games; medium as stated intent | Hades intent is critics' reading |
| Rogue Legacy handicap-for-reward (18) | Medium-high | Developer statements via extracts |
| Performance-tracking difficulty flattens highs and lows (21) | Medium | Wikipedia's account of a developer interview |
| Guidance for an RPG character feeding a run mode (22 to 25) | Low as sourced fact | Mostly inference; treat (e) as design reasoning to be tested |

## (e) Implications for this game

Background from `HANDOFF.md`: in a gate, enemy strength is the gate's power over the character's power (`SV.q`, clamped 0.35 to 3.5) times a curve over time. Dying wakes the character outside at a tenth of health with nothing from that gate. There is no mid-run save.

1. **The ratio rule is the right backbone; treat gate rank as the Heat dial.** Because enemy strength is gate power over character power, the persistent character cannot trivialise gates in general; it only moves which rank is a fair fight. That is the same shape as Boss Cells, Heat and Ascension: permanent power buys access to a harder rung. Make this visible: show the gate's rank against the character's as a plain word (easy, even, hard, deadly) before entering, and scale reward with it, so a strong character is pulled upward instead of farming weak gates.
2. **Narrow the clamp at the bottom.** A ratio of 0.35 means enemies at about a third strength: a walk. If under-ranked gates stay enterable, cut their reward steeply or offer an instant-clear for trivial ranks. Fifteen minutes of no threat is the "grind toward a number" failure.
3. **Decide what crosses the gate boundary, by kind:**
   - Raw stats from level and gear: cross, but they are already neutralised by the ratio. Fine.
   - Loadout skills (up to four) and companions: cross as the run's **starting kit and its upgrade pool**. This is the important link. The character's tree should decide which run upgrades can appear, the way a Hades weapon aspect or a Vampire Survivors starting character does. A fire-and-steel character gets a different gate from an ice-and-poison one. That is lateral progression: more ways to play, not more damage.
   - Run-only level-ups (D-05): stay in the gate, always. They should supply most of the power growth inside a run. A useful target: by minute 10 the run upgrades account for well over half of the character's output, so the choices made in the run decide it, not the sheet brought in.
4. **Keep permanent bonuses that apply inside gates small, many and felt as skill.** The Vampire Survivors reference point is about 2.5x damage in total across all permanent boosts, in many small steps. Guild passives (D-10) and tree nodes that add run conveniences (one more reroll, a banish, slightly larger pickup radius, one revive at rank cap) are safer than flat damage.
5. **Unlock options, but prune.** New run weapons and evolutions unlocked by quests and trials fit D-07 (the best things are earned, not bought). Heed Bénard's warning: every unlock added to the level-up pool lowers the odds of seeing any one piece of a synergy. Banish, a pool cap per run (for example only upgrades for the elements the character carries), or both.
6. **Make failure sting less without making it free.** Losing everything from a 15 minute run on a phone is the harshest setting in any game cited here. Hades and Dead Cells both give something on death. Options that keep stakes: keep experience and a share of common loot on death; lose the chest contents not yet "banked" (Dead Cells loses cells not yet carried to the end of a section; Deep Rock Galactic: Survivor makes the player reach the pod). A banking moment at each 5 minute mark would do it.
7. **A quiet assist for players who keep dying.** The Hades pattern (a small, stated, growing resistance after each death in the same gate rank, capped, optional) fits the existing difficulty setting, which already applies to damage taken. Kasavin's caution applies: test whether it suits this structure; here the simpler equivalent is that the player can always choose a lower-rank gate.
8. **Reward handicaps.** Rogue Legacy pays more for worse traits. Gates can do the same: optional conditions chosen at the mouth (no companions, faster enemies, a second lord) for better loot odds. This gives a strong character a reason to seek difficulty and serves D-07's "hard in-depth trials".
9. **Companions in gates (D-08).** They use skills by themselves, so they are the genre's orbiting weapon made into a person. Count each as one of the run's weapon slots so bringing them is a build decision and not free power.
10. **Do not let the run mode become the only source of progress.** Fine's Archero criticism is about being forced to grind the same content. The life sim, campaign map and stories should stay equal sources of tree points and gear, with gates one road among several.
11. **Test with numbers (D-13).** For each of three character stages (early, middle, near end), run `tools/gate-sim.js` at ratios 0.7, 1.0 and 1.4 and record: win rate, share of damage from run upgrades against carried kit, and time of death. If the carried kit's share rises with character stage, the RPG is swallowing the run.
