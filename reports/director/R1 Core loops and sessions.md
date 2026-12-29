# R1. Core loops and session length on mobile

Research date: 2026-12-29. Scope: gameplay only. No monetization material was researched or used.

How to read the tags:
- **[read]** = I read the source text directly. For GDC talks this means the full machine transcript of the public GDC YouTube video, taken from the open GitHub archive `dklassic/GDC-transcript` (the video hosts themselves were blocked). Transcripts are auto-generated, so wording is close but not guaranteed verbatim.
- **[summary]** = I only saw a search-engine summary of the page. The page itself was blocked from this environment. Treat as a lead, not as verified.

## (a) Findings

### Session shape

1. **Design the unit of play so that it is certain to fit the gap the player has.** Ben Brode (Hearthstone, Marvel Snap) says he was "super jealous of Clash Royale, because if you have five minutes, you are 100% sure you can get a game of Clash Royale in". The word that matters is "sure": a bounded, predictable length, not a short average. Marvel Snap was built around that: six turns, always six, 12-card decks, simultaneous play so nobody waits. [read: Brode, GDC 2023]
2. **A fixed number of turns also guarantees every player gets to act.** Brode: "In Marvel Snap, there's six turns. You always get to play six turns. You always get to do something." He calls the in-match moments where a player feels smart or powerful "little victories" and says they "add a little joy, even if you lose". [read: Brode]
3. **Into the Breach battles last four or five turns, and the designers found that by following the mechanics, not by setting a target.** Matthew Davis: "The end battle length for Into the Breach is only four or five turns per battle. That was not something we set out to do... we discovered that four turn battles was really fun." The turn limit came from noticing that "killing enemies just fundamentally wasn't as fun as manipulating them", so the win condition became "survive X turns" rather than "kill everything". [read: Davis, GDC 2019]
4. **Subset Games aims for a whole run of about 20 minutes.** Davis: they want "something you could sit down and play in a lunchtime, get a lot of design and compact gameplay in like a good punchy 20 minutes and be able to put it down, as opposed to you need to commit your afternoon". [read: Davis]
5. **Two mobile session shapes survive interruption.** Daniel Lutz (Hitman GO) started from the rule of thumb that mobile play is either (a) very short real-time sessions where failing does not matter "because every session is kind of replaceable with another one" and you can play "between two bus stops", or (b) turn-based play that "waits for the user", so you "can put them down, pick them back up easily". He calls the rule simplistic in hindsight but says it was the right starting constraint. Hitman GO also shrank its levels during development to "bite-sized" boards of about 4 by 5 nodes because of the platform. [read: Lutz, GDC 2015]
6. **Survivors-genre reference lengths.** Brotato: 20 waves per run, each wave 20 to 90 seconds, a shop between every wave, full run under 30 minutes. Vampire Survivors: standard stage runs 30 minutes; the mobile release is the full game, offline, playable in landscape or portrait, single-stick. [summary: Brotato wiki and guides; PC Gamer and TouchArcade coverage of the Vampire Survivors mobile release]
7. **Clash Royale's match is 3 minutes plus overtime, and the pacing changes inside the match** (resource generation doubles in the final minute). I found no statement from the designers on why 3 minutes. [summary]
8. **Short is acceptable if quality is constant.** Ken Wong: Monument Valley is about 90 minutes long; "there are many busy people out there that would rather have an experience that's short but higher quality throughout"; "games can be whatever length they need to be". [read: Wong, GDC 2019]

### Nested loops and "one more turn"

9. **Sid Meier's own account of "one more turn" is overlapping goal horizons, not a trick.** The designer gives the player short-term, medium-term and long-term goals "that are all juggled at once", so some goal is always nearly complete, and dividing play into turns makes the next payoff look one step away. [summary: Game Developer article on Meier's book; Ars Technica interview as reposted]
10. **Death should still move something forward.** Sébastien Bénard on Dead Cells: design goal was "making sure that each run counts in some way... making sure that your death on this run wasn't useless", plus "every time you die and get back at the beginning, we want you to have something fresh to try". They also plant things the player cannot use yet (the vine marks in the first level) so a later unlock sends them back with a reason. [read: Bénard, GDC talk on Dead Cells]
11. **Boring-but-optimal loops must be removed even if they are balanced.** Anthony Giovannetti (Slay the Spire): strategies that are "very, very slow and grindy" (repeatedly farming healing) are "optimal, but really, really boring. Those are the kind of things that we wanted to nuke the hardest". Big visible power spikes that are rare and hard to assemble are kept on purpose. [read: Giovannetti, GDC 2019]
12. **Small fast choices can carry pacing.** Inkle on 80 Days: a fast interaction cycle with short text lets choices be used "for pacing" and not only for weighty decisions; the text is short enough that the player "almost reads the text by accident" while planning the next move. [summary: Game Developer and inkle material]
13. **Daniel Cook's "loops and arcs" model**: loops are repeatable skill-building cycles, arcs are one-shot content; skill atoms chain so later loops are fed by skills from earlier ones. [summary only; I could not read the essay]

### Stopping points and resumability

14. **Platform rule: leaving the app must never cost progress.** Android core app quality, item State_Preservation: "The app preserves user or app state when leaving the foreground and prevents accidental data loss due to back navigation and other state changes." The test is literal: from each screen press Home, relaunch from the app list, and check you are where you were. Sleep_Resume and Lock_Resume require pause on sleep/lock and resume on wake/unlock. [read: developer.android.com core app quality]
15. **Android can kill a backgrounded process at any time, and `onPause` is too short to save in.** "onPause execution is very brief and does not necessarily offer enough time to perform save operations... don't use onPause to save application or user data." Save while in the foreground when possible, otherwise in `onStop`. Listed interruption causes: a phone call, another activity, the screen turning off, multi-window focus changes. Process kill likelihood rises once the activity is stopped. [read: developer.android.com activity lifecycle]
16. **Apple says the same from the other side**: "Restore the previous state when your app restarts so people can continue where they left off", restoring "granular details as much as possible"; launch should take no more than "a couple of seconds". [read: Apple HIG, Launching]
17. **Stardew Valley's phone version had to change its save rule.** The PC rule (save only on sleeping at day end) was replaced on mobile by an emergency save whenever the app goes to the background, restoring exactly where you left off even if the app was dropped from memory, plus an optional save on each area exit and a manual backup-save button. [summary: MacRumors and TouchArcade on the 2018 update; Stardew wiki]
18. **Roguelike norm is a checkpoint at each room or encounter boundary.** Slay the Spire and Monster Train autosave on entering a room; quitting mid-fight restarts that fight. One commentator argues a game that appears to autosave but drops mid-combat state is worse than one with no autosave because it "fakes safety". [summary: Steam forum threads and opinion pieces; weak sources]
19. **Old but still cited Google advice for games**: do not treat Back or Home as exit; if the player presses Back mid-play show a confirm dialog; free heavy resources on pause/stop. [summary: Android Developers Blog, 2011. The current quality guideline (item Back_Button_Nav) now says to support standard back navigation and not use custom on-screen back prompts, so the 2011 confirm-dialog advice is dated.]
20. **Academic mobile playability heuristics treat mobility as its own module** next to usability and gameplay (Korhonen and Koivisto, Nokia Research, MobileHCI 2006), covering quick session start and interruption handling. I could not read the item wording. [summary]

## (b) Disagreements among sources

- **Target length first, or discover it?** Brode fixed the session length up front (six turns, about five minutes) and designed everything to fit. Davis says Into the Breach's four to five turn battles were not a goal and emerged from following the telegraphed-attack mechanic. Both ended with short, bounded units; they disagree on whether to decree the length.
- **Should every session be disposable?** Lutz's early rule says mobile sessions should be replaceable or turn-based. Stardew Valley, Slay the Spire and Vampire Survivors on phones show 15 to 30 minute continuous runs work if the app saves on background. Lutz himself calls the two-types rule "pretty silly" looking back.
- **Mid-combat save.** Room-boundary checkpointing is the common roguelike practice; the Stardew mobile change and the platform guidelines argue for saving exact state. For a real-time 15-minute arena, restarting the arena after a phone call is a far larger loss than restarting a card fight.
- **Back button.** 2011 Google advice (confirm on Back) conflicts with the current guideline (standard back, no custom prompts). In practice games pause on Back; the current guideline text is written for apps and games alike.
- **Power spikes.** Giovannetti keeps rare overpowered combos because the game is single-player. Brode's competitive context removes anything that stops the opponent from acting. For a single-player game Giovannetti's position applies.

## (c) Sources

| # | Title | Author | URL | Date | Access |
|---|---|---|---|---|---|
| 1 | Designing Marvel Snap (GDC talk) | Ben Brode, Second Dinner | https://www.youtube.com/watch?v=HjhsY2Zuo-c (transcript: https://dklassic.github.io/GDC-transcript/?v=HjhsY2Zuo-c) | GDC 2023 | read, transcript, partial |
| 2 | 'Into the Breach' Design Postmortem | Matthew Davis, Subset Games | https://www.youtube.com/watch?v=s_I07Iq_2XM ; https://www.gdcvault.com/play/1026333/ | GDC 2019 | read, transcript, key passages |
| 3 | Hitman GO postmortem talk (exact title not confirmed) | Daniel Lutz, Square Enix Montreal | https://www.youtube.com/watch?v=0a9Rh997RPo | GDC 2015 (year from memory) | read, transcript, key passages |
| 4 | Letting Go: A 'Florence' Postmortem | Ken Wong, Mountains | https://www.youtube.com/watch?v=MhI03UIT70c ; https://gdcvault.com/play/1025694/ | GDC 2019 | read, transcript, key passages |
| 5 | Dead Cells gameplay postmortem talk (exact title not confirmed) | Sébastien Bénard, Motion Twin | https://www.youtube.com/watch?v=OfSpBoA6TWw | about 2019 | read, transcript, key passages |
| 6 | 'Slay the Spire': Metrics Driven Design and Balance | Anthony Giovannetti, Mega Crit | https://www.youtube.com/watch?v=7rqfbvnO_H0 ; https://gdcvault.com/play/1025731/ | GDC 2019 | read, transcript, nearly full |
| 7 | Core app quality guidelines | Google | https://developer.android.com/docs/quality-guidelines/core-app-quality | current | read |
| 8 | The activity lifecycle | Google | https://developer.android.com/guide/components/activities/activity-lifecycle | current | read |
| 9 | Human Interface Guidelines: Launching | Apple | https://developer.apple.com/design/human-interface-guidelines/launching | current | read (JSON endpoint) |
| 10 | Just one more turn: tips from Sid Meier | Game Developer | https://www.gamedeveloper.com/game-platforms/just-one-more-turn---game-development-tips-and-tricks-from-the-creator-of-civilization-sid-meier- | n.d. | summary |
| 11 | Stardew Valley for iOS updated with new control options, auto-save | MacRumors | https://www.macrumors.com/2018/11/13/stardew-valley-update-new-control-options | 2018-11-13 | summary |
| 12 | Brotato waves page | Brotato Wiki | https://brotato.wiki.spellsandguns.com/Waves | n.d. | summary |
| 13 | Vampire Survivors studio couldn't find a non-predatory mobile developer | PC Gamer | https://www.pcgamer.com/vampire-survivors-studio-says-it-couldnt-find-a-non-predatory-mobile-developer-so-it-did-the-job-itself | 2022-12 | summary |
| 14 | More Android Games that Play Nice | Android Developers Blog | https://android-developers.googleblog.com/2011/12/more-android-games-that-play-nice.html | 2011-12 | summary |
| 15 | Playability heuristics for mobile games | Korhonen, Koivisto | https://doi.org/10.1145/1152215.1152218 | MobileHCI 2006 | summary |
| 16 | Threats, luggage and mild peril: designing 80 Days; 80 Days postmortem | inkle / Game Developer | https://gamedeveloper.com/design/threats-luggage-and-mild-peril-designing-i-80-days-i- | 2014-2015 | summary |
| 17 | Loops and Arcs | Daniel Cook | https://lostgarden.com/2012/04/loops-and-arcs.html | 2012 | summary |
| 18 | Clash Royale: deconstructing Supercell's next billion dollar game | Deconstructor of Fun | https://www.deconstructoroffun.com/blog//2016/02/clash-royale-next-billion-dollar-game.html | 2016-02 | summary (used only for the 3-minute match fact) |
| 19 | Slay the Spire save behaviour threads | Steam community | https://steamcommunity.com/app/646570/discussions/0/3277925755439357420 | n.d. | summary |

## (d) Confidence

- **High**: bounded, predictable session units (findings 1 to 5). Four independent makers of acclaimed games say the same thing in their own words, read directly.
- **High**: save on background, restore exact state (14 to 16). Read directly from both platform owners; it is a stated quality bar, not opinion.
- **Medium**: overlapping goal horizons as the honest "one more turn" (9). The idea is consistent with what Bénard and Giovannetti say, but Meier's wording came through a summary.
- **Medium**: survivors-genre numbers (6). Widely repeated and consistent, but from wikis and press, not from the developers.
- **Low**: mid-combat save practice in roguelikes (18). Forum-level evidence.
- **Low**: anything about why Clash Royale is 3 minutes or why Vampire Survivors is 30. No maker statement found.

## (e) Implications for this game

1. **Give each of the four activities a stated, bounded length and show it.** Orders-only battle: a fixed small number of rounds (Into the Breach's 4 to 5 and Snap's 6 are the reference). Town visit: one errand. Campaign map: one move or one day. Arena: up to 15 minutes. The player should be able to tell before starting whether it fits the time they have.
2. **The 15-minute arena is the one unit that breaks the "sure to fit" rule, so it needs the strongest interruption handling in the game.** Auto-pause the instant the app loses focus (call, notification shade, screen off). Snapshot the full arena state on a timer and on pause so a process kill resumes at most a few seconds back, not at minute zero. Do the write from foreground or `onStop`, not `onPause`. Test it the way Google's guideline says: Home, relaunch, are you where you were.
3. **Cut the arena into visible sub-beats.** Brotato's 20 to 90 second waves with a stop between them is the proven shape. Minute markers, a chest or secret every few minutes, and the boss at the end give natural pause points inside a 15-minute block and satisfy the existing direction on secrets, chests and a dodgeable boss.
4. **Consider shorter arena tiers.** Nothing in the sources says 15 minutes is too long, but every acclaimed mobile-first design read here is 5 minutes or bounded turns. Early gates could run 5 to 8 minutes and only later ones the full 15. This is my inference, not a sourced claim.
5. **Orders-only battles should guarantee the player acts every round and end on a turn count or objective, not on wiping the enemy.** Davis's finding that manipulating enemies beats killing them, and Brode's "you always get to do something", both point at short battles with a clock.
6. **Build "one more turn" from three honest horizons that already exist in the design.** Short: this battle, this errand. Medium: a companion bond step, a guild rank, a piece of gear. Long: the life and the legend. At any stopping point the game should show one nearly-finished thing on each horizon. No timers, no streaks.
7. **A lost arena or battle must still advance something** (a bond conversation, a codex entry, a seen-but-not-yet-usable thing). This fits the rule that dungeon level-ups last only for the dungeon: the persistent gain is knowledge and relationships, not power.
8. **Remove any loop that is optimal and dull.** Food already caps training. Apply Giovannetti's test to every repeatable action: if the best play is slow repetition, change the rule.
9. **Every screen must survive Home-and-relaunch.** Campaign map, mid-dialogue with a cast member, mid-battle orders, shop, arena level-up choice. Put this in the pre-release checklist next to the smoke test.
10. **Launch straight to "continue".** Cold start to the last place played in a couple of seconds, with one line saying what was happening ("Day 14. You were on the road to ..."). With 100 characters, a returning player needs a short reminder of who they were with and what was promised.
