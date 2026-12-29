# R4. Playtesting method for small teams and solo developers

Research date: 2026-12-29. Scope: gameplay only.

Tags: **[read]** = source text read directly (GDC talks via full machine transcripts from the open archive `dklassic/GDC-transcript`). **[summary]** = only a search-engine summary was available because the host was blocked.

## (a) Findings

### Why and when

1. **Watching is the method; reports are not.** Kim Swift (Portal): "Playtesting is probably the most important thing we ever did on Portal. Actually sit down and watch people play your game. Don't just have some other company playtest the game and then send you a report." [read: Swift and Wolpaw, GDC 2008]
2. **Start in week one with something ugly.** Portal's first room was playtested "the first week" with portals "hacked together in some horrible way". A new idea was up in "two to five days", tested "three or four times", and cut or reworked if it was not working, so nothing became too expensive to cut. [read: Swift and Wolpaw]
3. **Clarity problems take years of repeated testing, not one pass.** Into the Breach's UI: "putting it in front of play testers, have them be confused, get it back, put it in front of play testers, have them be confused... ad nauseam for years." Some fixes landed three months before release and "look so painfully obvious in hindsight". [read: Davis, GDC 2019]
4. **Tie playtests to events so they happen without willpower.** Adriaan de Jongh triggers one whenever he finishes a major feature, a minor feature, or there is a public event. Hidden Folks was tested with every new theme. [read: de Jongh, GDC 2017]
5. **QA is not playtesting.** QA checks that things work; playtesting checks the quality of what works. [read: de Jongh] Valve's stated goal for a playtest is fun, not bug-finding or balance. [summary: notes on Ambinder's GDC 2009 slides]

### Who to test with

6. **Fresh players are consumable.** Jamie Fristrom (Spider-Man 2): "Kleenex testers are testers that you bring in, watch them play the game once, and then throw them away. Will Wright's term, I think... once they start learning the mechanic, you can't have them see the mechanic again and say, oh yeah, cool, I fixed it." Portal: "Usually we would have people playtest once." [read: Fristrom, classic postmortem talk; read: Swift and Wolpaw]
7. **Keep a few stubborn repeat testers for rough ideas.** Portal used a handful of patient regulars to grind through puzzles that were too raw for fresh eyes. Slay the Spire kept individual testers for "thousands of runs" over two and a half years by shipping a new build with a changelog almost every day. [read: Swift and Wolpaw; read: Giovannetti, GDC 2019]
8. **Recruit experts to break systems.** Giovannetti invited top Netrunner players and "encouraged them to break the game even when a lot of the systems weren't in place". [read: Giovannetti]
9. **Mix audiences on purpose.** de Jongh: people who identify as gamers fixated on throwaway joke bubbles as if they were vital information, non-gamers laughed and moved on, small children who could not read thought they were missing something. "People who play a lot of games are almost always more impatient than non-gamers." Do not restrict testers to the target audience. [read: de Jongh]
10. **Other designers are a different instrument.** They play longer and brainstorm well but "tend to see problems that aren't problems yet"; they do not replace ordinary players. [read: de Jongh]
11. **Finding people is easier than expected.** Portal walked into a game shop and asked. de Jongh: everyone he asked for an in-person session said yes; of 30 to 50 people emailed a build with instructions to record themselves, about one third replied within a week and another sixth to a third after one reminder. Over four months that gave 20 to 30 hours of footage. His whole system is a spreadsheet of testers, email templates and a calendar reminder a week later. [read: Swift and Wolpaw; read: de Jongh]
12. **How many?** Nielsen and Landauer's model: problems found = N(1-(1-L)^n). With L = 31% per user, 5 users find about 85%; three rounds of 5 beat one round of 15. Critics note L varies widely; at L = 10% you need 18 users. The model assumes similar users doing similar tasks. [summary: NN/g article and CACM critiques]

### How to run the session

13. **Explain nothing.** de Jongh: "Don't tell people what to do, do not explain the story, don't explain what's missing, don't explain the controls, don't explain the interface, just don't explain anything." The single exception: say the game is unfinished, which relaxes people and makes them speak honestly. Florence was tested the same way. [read: de Jongh; read: Wong, GDC 2019]
14. **Test where and how the game will really be played.** de Jongh's Bounden was tuned on hundreds of five-minute sessions at events; only about 1% of real players played more than 30 minutes. Event testers also explore less and quit sooner than people at home. "Playtest in a setting that fits your game." [read: de Jongh]
15. **Ask testers to retell.** Portal asked each tester to "tell us the story back beat by beat". If they could not, the fix was nearly always to cut exposition. [read: Swift and Wolpaw]
16. **Fix trivial blockers between testers.** de Jongh, against common advice, changes the build between sessions when a five-second fix (a mispositioned object, a settings screen left open) would otherwise poison every later session. Microsoft's RITE method (Medlock, Wixon and colleagues, 2002, developed on the Age of Empires II tutorial) formalises this: fix a problem as soon as it is understood and test the fix on the next participant. [read: de Jongh; summary: RITE]
17. **Think-aloud has a cost.** Ambinder's slides, as noted by a reader: direct observation shows what people do, which beats what they say; think-aloud gives reasons but distorts play; in Q&A people often cannot explain their own actions. Valve's order: written survey, then individual questions, then group. [summary]

### What to watch for and what to ignore

18. **"Evil data": results that are "distracting, unclear, or misleading".** de Jongh's sources of it: the wrong setting, a single type of tester, briefing the tester, ignoring obvious problems, trivial bugs, what testers say, surveys, and written feedback sent after play. [read: de Jongh]
19. **Testers describe solutions, not problems.** Hidden Folks testers said they did not want targets always on screen; a hide button was built and nobody used it; the real problem was that the panel was too big. "People are great at saying what's wrong while never actually saying what's actually wrong." Always ask why they are saying it. [read: de Jongh]
20. **Written feedback reflects the last minutes.** Comparing testers' videos with their emails, de Jongh found the tone of the email matched the mood at the end of the session, not the session as a whole. He uses "no surveys and no questionnaires, ever". [read: de Jongh]
21. **Watch for the wrong mental model, not only for failure.** Fan saw a tester plant every shooter in the rightmost column and lose. Fristrom saw frustrated testers stop web-swinging and run along the street ("the running man"); the game later detected it and teased them back into swinging. Portal testers traced a cage wall five times. Each led to a targeted fix. [read: Fan, GDC 2012; read: Fristrom; read: Swift and Wolpaw]
22. **Second-hand reports from people close to non-players are valuable.** PvZ's largest onboarding flaw (novices not building economy) was reported by a colleague about his wife. [read: Fan]
23. **Name the problems you have stopped seeing.** de Jongh's "surface problems" are obvious issues the developer goes blind to because there is no immediate fix. His defence is frequent whole-game playtests, not only narrow feature tests. [read: de Jongh]
24. **Set a pass criterion before the test.** The Design Home team required that all testers notice a key rule before submitting; the redesign failed that criterion and was sent back. Sessions were about 20 minutes, with no extra instructions. [read: GDC microtalk]

### Instrumentation for a small team

25. **Passive data scales when active watching cannot.** Slay the Spire sent anonymous run data to an in-house server on every death or win: cards, relics, events, choices, run length. "Even the quiet players that... only rarely gave feedback, they were still contributing." [read: Giovannetti]
26. **Data lies in two specific ways.** (a) Confounds: the card Madness appeared in winning decks far too often because most players got it from an event just before the final boss. (b) Heavy users: two "super playtesters" produced so many runs that averages "were basically just sampling those two people". [read: Giovannetti]
27. **Counts say where, never why.** de Jongh: average time-to-find per target and level funnels showed a big drop at level 3 and a slow mushroom, "but this chart doesn't tell me why", so acting on it is guessing. Tap heat maps were more useful: they showed players tapping a truck and motorbikes that did not react, so reactions were added. Only 7% of first-week buyers reached the end, which he was told is a high figure. [read: de Jongh]
28. **Lower the cost of giving feedback to zero.** Slay the Spire used a chat bot that collected any message tagged as feedback or a bug into one channel, because Giovannetti "always hated filling out surveys". It gathered over 18,000 items; day to day, Yano says, about 5 to 10 real issues. [read: Giovannetti; read: Yano, GDC 2019]
29. **Self-recorded sessions are the best remote substitute.** de Jongh: testers record screen and voice at home, in their own time; "currently the closest you can get to a first-hand experience through the internet". Drawbacks: setup is a barrier for less technical people, and it takes as long to watch as a live session. [read: de Jongh]
30. **Streamers think aloud for free.** Giovannetti watched streams on a second monitor: they speak their thoughts constantly and "are not going to be afraid to insult you". Mini Metro's team watched first-time YouTube videos and trade-show players and did little in-house testing. This only exists once a game is public. [read: Giovannetti; read: Mini Metro UI talk]

### Self-evaluation with heuristics

31. **A single evaluator finds a minority of problems.** Nielsen and Molich (1990): individual evaluators found 20% to 51% of usability problems (often quoted as about 35%); three to five evaluators are recommended. [summary]
32. **Game and mobile heuristic sets exist.** Desurvire and Wiberg's PLAY (2009, refined from HEP, CHI 2004) and Korhonen and Koivisto's mobile playability heuristics (MobileHCI 2006: game usability, mobility, gameplay modules). I could not read the item lists. [summary]
33. **Platform checklists are heuristics that can be run alone.** Android's core quality tests are concrete procedures (press Home on every screen and relaunch; sleep and wake; check 48 dp targets). [read: developer.android.com]
34. **Procedural content lets the designer surprise themselves.** Davis: "It's one of the reasons we like procedural gameplay, in that we can surprise ourselves and really test the game against ourselves quite easily." Much early Into the Breach evaluation was the two developers playing. [read: Davis]

## (b) Disagreements among sources

- **Change the build mid-round?** Standard advice says keep the build fixed across a round. de Jongh and RITE both say fix obvious things at once. The disagreement is about comparability against speed; for one developer with a handful of testers, speed wins.
- **Surveys.** de Jongh: never. Valve (Ambinder): yes, first, before discussion, with caution. Giovannetti: no surveys, free-form feedback through a bot. Two of three makers of small-team games reject them.
- **Analytics.** Giovannetti calls metrics "completely invaluable" for balance. de Jongh calls most analytics "evil data" for design. They are answering different questions: balance among many comparable items against why a player is stuck.
- **Think-aloud.** Ambinder: it distorts play. Giovannetti: streamers thinking aloud give better insight than silent in-person testers. de Jongh: recorded voice is essential but must be filtered. No one disputes that watching behaviour comes first.
- **Use the same testers again?** Kleenex testing says once. Slay the Spire ran on a loyal long-term group. Both are right for different questions: first-time comprehension needs fresh people; balance and long-run interest need veterans.
- **Test with the target audience only?** Common UX practice recruits the target user. de Jongh says test with everyone. Nielsen's five-user figure assumes similar users, so a mixed group needs more people.
- **Five users.** Widely quoted; its own author's model gives 18 when problems are subtle.

## (c) Sources

| # | Title | Author | URL | Date | Access |
|---|---|---|---|---|---|
| 1 | Playtesting: Avoiding Evil Data (title from memory) | Adriaan de Jongh (Hidden Folks, Bounden, Fingle) | https://www.youtube.com/watch?v=6EUeYu0aPn4 (transcript: https://dklassic.github.io/GDC-transcript/?v=6EUeYu0aPn4) | GDC 2017 | read, nearly full |
| 2 | 'Slay the Spire': Metrics Driven Design and Balance | Anthony Giovannetti | https://www.youtube.com/watch?v=7rqfbvnO_H0 ; https://gdcvault.com/play/1025731/ | GDC 2019 | read, nearly full |
| 3 | Slay the Spire success talk | Casey Yano | https://www.youtube.com/watch?v=j-5BaEoSU8Y ; https://gdcvault.com/play/1025667/ | GDC 2019 | read, key passages |
| 4 | Integrating Narrative and Design: A Portal Post-Mortem (title from memory) | Kim Swift, Erik Wolpaw | https://www.youtube.com/watch?v=c2YRVWZupwo | GDC 2008 | read, key passages |
| 5 | 'Into the Breach' Design Postmortem | Matthew Davis | https://www.youtube.com/watch?v=s_I07Iq_2XM | GDC 2019 | read, key passages |
| 6 | Classic Game Postmortem: Spider-Man 2 (title from memory) | Jamie Fristrom | https://www.youtube.com/watch?v=5T1hnau158M | about 2019 | read, key passages |
| 7 | How I Got My Mom to Play Through Plants vs. Zombies | George Fan | https://www.youtube.com/watch?v=fbzhHSexzpY | GDC 2012 | read, full |
| 8 | Letting Go: A 'Florence' Postmortem | Ken Wong | https://www.youtube.com/watch?v=MhI03UIT70c | GDC 2019 | read, key passages |
| 9 | Talk on the UI of Mini Metro | UI designer "Jamie" | https://www.youtube.com/watch?v=kmHXk4Y35QM | about 2017 | read, key passages |
| 10 | GDC microtalks on player data; Design Home segment | Glu | https://www.youtube.com/watch?v=WGRpglQ87XE | n.d. | read, key passages |
| 11 | Core app quality guidelines | Google | https://developer.android.com/docs/quality-guidelines/core-app-quality | current | read |
| 12 | Valve's Approach to Playtesting: The Application of Empiricism | Mike Ambinder, Valve | https://cdn.fastly.steamstatic.com/apps/valve/2009/GDC2009_ValvesApproachToPlaytesting.pdf | GDC 2009 | summary (a third party's reading notes on GitHub plus search summary; slides not opened) |
| 13 | Why You Only Need to Test with 5 Users | Jakob Nielsen | https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/ | 2000-03 | summary |
| 14 | Sample size in usability studies (critique) | CACM | https://cacm.acm.org/magazines/2012/4/147354-sample-size-in-usability-studies/fulltext | 2012-04 | summary |
| 15 | Heuristic evaluation of user interfaces | Nielsen, Molich | https://dx.doi.org/10.1145/97243.97281 | CHI 1990 | summary |
| 16 | RITE method | Medlock, Wixon, Terrano, Romero, Fulton | https://en.wikipedia.org/wiki/RITE_Method | 2002 | summary |
| 17 | Game Usability Heuristics (PLAY) | Desurvire, Wiberg | https://doi.org/10.1007/978-3-642-02774-1_60 | 2009 | summary |
| 18 | Playability heuristics for mobile games | Korhonen, Koivisto | https://doi.org/10.1145/1152215.1152218 | 2006 | summary |

## (d) Confidence

- **High**: watch, do not brief, use fresh people for comprehension, start early, distrust stated solutions (1, 2, 6, 13, 19, 21). Portal, Hidden Folks, Florence, PvZ, Spider-Man 2 and Into the Breach all say it, read directly.
- **High**: the two ways telemetry misleads (26) and "where, not why" (27). Specific first-hand examples from two developers who disagree about analytics in general.
- **Medium**: response rates and hours of footage (11). One developer, one game, his own network.
- **Medium**: sample-size numbers (12, 31). Well-known literature, but seen only in summary, and derived from software usability, not games.
- **Low**: content of the game heuristic sets (32). I could confirm they exist, not what they say.
- **Gap**: I found no primary source written specifically about a one-person team testing a long RPG. The closest are de Jongh (two people) and Mega Crit (two people).

## (e) Implications for this game

The project already has automated checks (a smoke test, a cast check, balance and gate simulators) and a standing rule to tell the owner exactly what to test on each build. Those cover "does it work" and "do the numbers hold". Nothing yet covers "does a stranger understand it".

1. **Two tester pools, kept separate.** Fresh: each person plays the opening once, unbriefed, and is never used for the opening again. Keep a written list; every acquaintance is a one-use resource for first-time comprehension, so spend them one or two per build, not five at once. Veterans: the owner and a few regulars for balance, long sessions and new late-game content.
2. **Session script for a fresh tester.** Hand over the phone in landscape. Say only: "It is not finished. Play as you would at home. I will not help." Stay silent. Write down, with timestamps: first touch, every hesitation over three seconds, every tap on something that does not react, every line of text skipped, every wrong belief said aloud. At the end ask: "Tell me what happened, in order" and "What would you do next?". Ask nothing about liking it.
3. **Recorded home sessions for the long game.** Android's built-in screen recorder with microphone. Ask for 30 to 60 minutes at home on their own phone. Expect to chase once after a week. This is the only way to see minute 20 onward and to avoid tuning only the first five minutes.
4. **Test the real conditions**: on a sofa or a bus, on a mid-range Android phone, with interruptions. Deliberately ring the tester's phone during an arena run and watch what the game does.
5. **Trigger rule**: one fresh tester after any change to the first 15 minutes; one veteran session after any new system; a full cold playthrough by a new person before any build is called a milestone.
6. **Per-build "what to test" note becomes a pass criterion.** For each build, state one observable behaviour that must happen without help (for example: "the tester issues an order in the first battle within 20 seconds", "the tester finds the blacksmith by walking"). If a fresh tester fails it, the change is not done.
7. **Fix five-second problems between testers.** Do not spend a scarce fresh tester confirming a bug already seen.
8. **Treat every suggestion as a symptom.** Log what the tester did just before they suggested it. Design the fix from the behaviour.
9. **Minimal local telemetry, offline.** The game is offline, so write a small event log to local storage with an export button in a debug menu: session start and end, time in each mode, each battle result and round count, arena time of death and cause, level-up choices offered and taken, where the app was backgrounded, where a session ended. Read it per tester, next to their recording, never as an average across testers. One heavy player will otherwise dominate.
10. **Add a tap map for town and menu screens in debug builds.** Record taps that hit nothing. In walkable towns this shows which doors, people and objects players expect to respond.
11. **Use the simulators for balance and humans for sense.** Giovannetti's two metrics transfer directly: how often is a level-up choice taken when offered, and how often does it appear in winning arena runs. Check for confounds (a choice that only appears late will look strong).
12. **Solo heuristic pass before each release**, knowing one evaluator finds perhaps a third of problems: (a) Android's own tests: Home and relaunch from every screen, sleep and wake, 48 dp targets; (b) Fan's ten points as a checklist against the first 15 minutes; (c) the eight-word audit; (d) a list of "surface problems" kept in the repo, reviewed every build so known-but-ignored issues stay visible.
13. **Fake fresh eyes when no tester is available.** Play after a week away from a mode; play one-handed; play with sound off; play on the smallest phone available; play a procedurally varied arena seed never seen before. These are weaker than a person and should be labelled as such in any report.
14. **Ask the retell question about characters.** After a session ask the tester to name the people they met and one thing about each. With a cast of 100 and bonds as a core promise, a tester who cannot name anyone after 30 minutes is the equivalent of a Portal tester who cannot retell the story: cut or slow the introductions.
