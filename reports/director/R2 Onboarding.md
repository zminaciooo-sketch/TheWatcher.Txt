# R2. Onboarding and the first five minutes

Research date: 2026-12-29. Scope: gameplay only.

Tags: **[read]** = source text read directly (GDC talks via full machine transcripts from the open archive `dklassic/GDC-transcript`; platform docs from the vendor sites). **[summary]** = only a search-engine summary was available because the host was blocked.

## (a) Findings

### What the makers say

1. **The first five minutes decide whether minute 30 exists.** George Fan (Plants vs. Zombies): "A player is not going to enjoy minute 30 of your game if they don't get past the first five. And they're not going to get past the first five if they don't know how to play." [read: Fan, GDC 2012]
2. **Never label anything "tutorial".** Fan: "I go to great measures to make sure I don't have any sections in my game actually labeled tutorial... There should be no indication of where the tutorial ends and where the game begins." He stresses this "is still very different than not having a tutorial at all". [read: Fan]
3. **Level 1 of PvZ teaches by removing everything else.** One plant type, one zombie type, one lane. The player observes that zombies walk left in a line, peas fly right in a line, a zombie takes about 10 peas, with no words on screen. [read: Fan]
4. **Willingness to learn grows with investment, so defer.** Fan's schedule in PvZ: shovel at level 1-5; money first appears at 2-1 (level 11); for the next 15 levels only one thing can be bought; the shop opens at 3-4 (level 25) with a limited shelf; the Zen Garden, which needs a 3-minute explanation, is introduced after 5-4, 45 levels in. "When I first start playing a game, there's only a certain willingness to put up with things. But as the game goes on... my willingness to learn actually grows." [read: Fan]
5. **Delay the talking character.** Crazy Dave was meant to deliver the opening tutorial, but he "first had to introduce himself" and his lines had to carry his personality, which "made the tutorial less direct". He was moved to five levels in. "If that best foot is your gameplay, then you want to get out of the way." [read: Fan]
6. **Eight words on screen.** Fan's rule is a maximum of eight words at a time; one sentence gets read, four sentences get skipped entirely ("I think it's more likely they're going to read zero"). Ben Brode calls this "the best GDC talk of all time", audited "every tooltip in the first 15 minutes of Marvel Snap" against the eight-word limit, and tested card text by asking people to raise a hand if they had to read a card twice. [read: Fan; read: Brode, GDC 2023]
7. **Get the player to do the thing once.** Flash the seed packet, then flash the lawn. Once the player performs an action and sees the result "it's often all it takes". [read: Fan]
8. **Make the right first move the only lit option.** Novices skipped sunflowers because sunflower and peashooter both cost 100 and they started with 200. Fan changed sunflower cost to 50 and starting sun to 50 so the sunflower is the only affordable plant at level start, and put longer-recharge plants on initial cooldown so nothing else is lit for the first 10 levels. The cost: rebalancing and replaying the entire game about three times. The guidance is a rule of the game, so experts do not feel patronised. [read: Fan]
9. **Corrective hints only for players who need them.** PvZ shows "try planting further to the left" only if a peashooter planted in the rightmost columns dies in an early level, and "try to plant at least three sunflowers" only if the player has fewer than three about a minute into levels 1-3 to 1-8. Fan's earlier game escalates: after the first carnivore starves, a warning; after the second, a hint; after the third, the answer. [read: Fan]
10. **Do not compete with yourself for attention in the opening.** PvZ on PC shipped with no achievements because an early achievement popup would pull the eye from the one line the player needed. Every irrelevant message spends trust: "don't cry wolf". [read: Fan]
11. **Slay the Spire shows longer explanations only after repeated failure.** Casey Yano: keyword tooltips appear on hover; if a player keeps trying to play a card without energy, "we show tips that have more words... if they continue to not understand something. That's something we've gotten from just playtesting more in person." [read: Yano, GDC 2019]
12. **Mini Metro: one thing at a time, no text.** The new-user flow "strips back the game to its very bare components and only exposes the player to one thing at a time". No text was used, which "for a lot of people is frustrating", chosen for minimalism and to make players watch the symbols. [read: Mini Metro UI talk]
13. **Cognitive basis.** Celia Hodent (Epic, Fortnite): working memory holds about three items; new tasks cost far more attention than practised ones; teach under divided attention and nothing is retained (a Fortnite tester in a fight did not see a flashing prompt). Loading-screen tips should explain no more than three things and say why, not how. Space reminders out and change the context each time (shoot a still target, then a moving one, then while dodging). "Show the locks before giving the keys." She also reports that players say they hate tutorials but are more likely to leave without them. [read: Hodent, GDC 2016]
14. **Do not explain the game to a first-time tester; the cold start is the data.** Adriaan de Jongh (Hidden Folks): "When people buy or download your game, they won't get that introduction." Ken Wong: "we don't usually tell these play testers anything about the game, and we don't tell them how to play." [read: de Jongh, GDC 2017; read: Wong, GDC 2019]

### What developers say went wrong in theirs

15. **Into the Breach.** Davis: "A lot of the decisions we're asking players to make are not necessarily intuitive... maybe we did a bad job teaching that and explaining it ahead of time... for some players it took a lot longer to click and so the game was a lot harder for them." Some UI clarity features "were added as late as three months before release" after years of "put it in front of play testers, have them be confused". [read: Davis, GDC 2019]
16. **Mini Metro.** The UI designer: staged teaching "does require a lot of testing, and you need to get the pacing correct for all sorts of different types of players. And that's probably something we needed to do better on Mini Metro." They also "went too minimal and had some player revolt" in early access and pulled back. [read]
17. **Hidden Folks.** Testers could not open a garage door (it needed a drag after many taps). The requested fix, a tutorial hand, worked but made the game "really boring" and made players feel treated "like a baby". The real problem: the game "was not telling people what not to do"; tapping did nothing. Final fix: a tapped draggable object wiggles in its drag direction. Players then discovered it themselves "with a giant smile". [read: de Jongh]
18. **Bounden.** Built on hundreds of 5-minute event playtests, so "we designed the game around those first five minutes, and the rest of the game feels more like a repetition". About 1% of players played more than 30 minutes. A polished first five minutes can be over-fitted. [read: de Jongh]
19. **Auro.** Dinofarm say they did "way too little originally" and then "way too much": a 31-mission tutorial built in about two weeks around launch that overwhelmed players, some of whom gave up before reaching the real game. [summary: Game Developer blog "Redesigning Auro's Tutorial"]
20. **Portal.** An early first room used a shimmering force-field cage; playtesters traced its edge "like five times" without understanding it, so it was cut. When testers could not retell the story, the fix "almost always was just to cut more exposition". [read: Swift and Wolpaw, GDC 2008]
21. **Design Home.** A redesigned first-time flow added two tutorial challenges and was gated on a success criterion (every tester notices the requirements before submitting). The second version still failed the criterion in playtests, so it was not shipped as-is. [read: GDC microtalk]

### Platform guidance

22. **Apple HIG, Onboarding**: "Ideally, people understand your app simply by using it. If onboarding is necessary, make it fast, fun, and optional." Teach through interactivity; prefer context-specific tips to one up-front flow; if a tutorial is skipped do not show it again but keep it findable; defer non-essential setup with sensible defaults; do not let downloads block first play. [read]
23. **Apple HIG, Designing for games**: "Let people play as soon as installation completes"; integrate configuration and onboarding into "a playable tutorial that engages people quickly and helps them feel successful right away"; a written tutorial is a reference, not a prerequisite. Default button 44x44 pt, minimum 28x28; default text 17 pt, minimum 11. [read]
24. **Apple HIG, Launching**: launch instantly; people sometimes will not wait more than a couple of seconds. [read]
25. **Android**: touch targets at least 48 dp. [read: core app quality]

### Research

26. **Tutorials are not always worth building.** Andersen et al., CHI 2012: eight tutorial designs across three games, over 45,000 players. Tutorials raised play time by up to 29% in the most complex game (Foldit) and had negligible effect in the two simpler games. Their conclusion: tutorial investment "may not be justified for games with mechanics that can be discovered through experimentation". [summary of the paper's abstract and body via search]

## (b) Disagreements among sources

- **No text vs. a few words.** Mini Metro used zero text and its own designer says that frustrated many players. Fan allows up to eight words and uses them constantly. Hodent says learning by doing is best but text is sometimes unavoidable. Position supported by most evidence: a few words, at the moment of use.
- **Explicit tutorial or none.** Hodent's testing says players without tutorials leave more; Andersen et al. measured no benefit in simpler games; Auro shows a large tutorial can itself drive people away; Fan wants teaching that is not recognisable as a tutorial. These reconcile if the amount of explicit teaching scales with how unfamiliar the mechanics are.
- **Listen to what testers ask for?** Hidden Folks testers asked for a tutorial hand and it made the game worse. PvZ colleagues proposed four fixes for the sunflower problem and Fan used none of them directly. Both treat tester suggestions as symptoms.
- **How polished should the first five minutes be relative to the rest?** Fan says the opening is everything; de Jongh's Bounden shows the cost of tuning only the opening.
- **Characters as teachers.** Common practice is a mascot who explains. Fan removed his from the opening because character voice dilutes instruction.

## (c) Sources

| # | Title | Author | URL | Date | Access |
|---|---|---|---|---|---|
| 1 | How I Got My Mom to Play Through Plants vs. Zombies | George Fan, PopCap | https://www.youtube.com/watch?v=fbzhHSexzpY (transcript: https://dklassic.github.io/GDC-transcript/?v=fbzhHSexzpY) ; https://gdcvault.com/play/1015541/ | GDC 2012 | read, full transcript |
| 2 | Designing Marvel Snap | Ben Brode | https://www.youtube.com/watch?v=HjhsY2Zuo-c | GDC 2023 | read, partial |
| 3 | Slay the Spire success talk (GDC Vault title "'Slay the Spire': Success Through ...") | Casey Yano, Mega Crit | https://www.youtube.com/watch?v=j-5BaEoSU8Y ; https://gdcvault.com/play/1025667/ | GDC 2019 | read, key passages |
| 4 | Talk on the UI of Mini Metro (title not confirmed) | "Jamie", UI designer on Mini Metro (surname not stated in transcript; I believe Jamie Churchman) | https://www.youtube.com/watch?v=kmHXk4Y35QM | about 2017 | read, key passages |
| 5 | The Gamer's Brain, Part 2: UX of Onboarding and Player Engagement | Celia Hodent, Epic Games | https://www.youtube.com/watch?v=Paf6B1jleCo ; https://gdcvault.com/play/1022951/ | GDC 2016 | read, key passages |
| 6 | Playtesting: Avoiding Evil Data (title from memory) | Adriaan de Jongh | https://www.youtube.com/watch?v=6EUeYu0aPn4 | GDC 2017 | read, nearly full |
| 7 | Letting Go: A 'Florence' Postmortem | Ken Wong | https://www.youtube.com/watch?v=MhI03UIT70c | GDC 2019 | read, key passages |
| 8 | 'Into the Breach' Design Postmortem | Matthew Davis | https://www.youtube.com/watch?v=s_I07Iq_2XM | GDC 2019 | read, key passages |
| 9 | Integrating Narrative and Design: A Portal Post-Mortem (title from memory) | Kim Swift, Erik Wolpaw, Valve | https://www.youtube.com/watch?v=c2YRVWZupwo | GDC 2008 | read, key passages |
| 10 | GDC microtalks on player data; Design Home first-time experience segment | Alex (surname unclear in transcript), Glu | https://www.youtube.com/watch?v=WGRpglQ87XE | n.d. | read, key passages |
| 11 | HIG: Onboarding | Apple | https://developer.apple.com/design/human-interface-guidelines/onboarding | current | read |
| 12 | HIG: Designing for games | Apple | https://developer.apple.com/design/human-interface-guidelines/designing-for-games | current | read |
| 13 | HIG: Launching; Offering help | Apple | https://developer.apple.com/design/human-interface-guidelines/launching | current | read |
| 14 | Core app quality guidelines | Google | https://developer.android.com/docs/quality-guidelines/core-app-quality | current | read |
| 15 | The Impact of Tutorials on Games of Varying Complexity | Andersen, O'Rourke, Liu, Snider, Lowdermilk, Truong, Cooper, Popovic | https://grail.cs.washington.edu/projects/game-abtesting/chi2012/ | CHI 2012 | summary |
| 16 | Redesigning Auro's Tutorial | Dinofarm Games | https://www.gamedeveloper.com/design/redesigning-auro-s-tutorial | about 2015 | summary |
| 17 | GDC 2012: 10 tutorial tips from PvZ creator George Fan | Game Developer | https://gamedeveloper.com/design/gdc-2012-10-tutorial-tips-from-i-plants-vs-zombies-i-creator-george-fan | 2012-03 | summary (superseded by source 1) |
| 18 | How Miyamoto built Super Mario Bros.' World 1-1 | Eurogamer video, via Game Developer and others | https://gamedeveloper.com/design/how-miyamoto-built-i-super-mario-bros-i-legendary-world-1-1 | 2015-09 | summary |

## (d) Confidence

- **High**: defer systems, do-not-read, few words, hide the tutorial, one new thing at a time (findings 1 to 10, 12, 22, 23). Fan's talk was read in full; Apple's guidance, Brode, Yano and the Mini Metro talk independently agree.
- **High**: test the cold start with unbriefed players (14, 15, 17, 20). Four makers, read directly.
- **Medium**: the cognitive numbers (13). Hodent is a credible primary source reporting established psychology, but "about three items" is her simplification and the Fortnite examples are single test clips.
- **Medium**: Andersen et al. (26). Strong study, but I only saw the abstract-level summary and the three games are not RPGs.
- **Low to medium**: Auro (19). Maker's own account, but seen only as a summary.

## (e) Implications for this game

The game has at least eight systems a new player could meet: campaign map, company of soldiers, walkable towns, orders-only battles, arenas, items with rarities, food and training, guilds, and bonds with a 100-person cast. The research says: show one, hide the rest, and earn the right to explain each later.

1. **First touch within seconds, in the most immediately fun mode.** No title sequence, no name entry, no settings. Defaults for everything; ask for a name later when a character would naturally ask.
2. **The start of a life with a family is a ready-made tutorial that is not called one.** A childhood scene can be the one-plant, one-zombie, one-lane level: walk to one person in one small place, do one thing for them. A parent or sibling gives the first order in the fiction. Fan's warning applies: the family member must give short direct lines first and show personality after the player is moving.
3. **Write the unlock schedule before writing more content.** A table with one row per system: when it first appears, what single action introduces it, what stays locked. PvZ's numbers are the benchmark: the shop was held until level 25. Candidates to hold back past the first hour: guilds, rarities above the first two, food limits, most of the cast, the campaign map beyond one road.
4. **First battle: one order, one enemy, the correct order is the only one lit.** Use the sunflower trick: make the right opening the only affordable or available action by rule, not by arrow.
5. **First arena: shorter than 15 minutes, one enemy type, one level-up choice that cannot be wrong.** Introduce a new enemy on an easy wave, then combine it with known ones on the next (Fan's every-other-level rule).
6. **Eight-word budget for every instruction in the first 15 minutes.** Audit it the way Brode did: list every tooltip and line of instruction in the first 15 minutes with its word count. Story dialogue is exempt but must come in single short lines advanced by tap.
7. **Conditional hints, not unconditional ones.** For each early failure seen in playtests, add a check that fires the hint only for players doing the wrong thing, and escalate over three failures (notice, hint, answer).
8. **No popups that stop play in the opening, and nothing else competing for the eye.** No achievement toasts, quest-log updates or codex unlock banners in the first sessions.
9. **Show locks before keys.** Let the player see a guild door they cannot enter, a gate they cannot open, a companion they cannot yet recruit. It teaches that the system exists at zero instruction cost.
10. **100 characters is a working-memory problem.** At about three new items at a time, introduce cast members singly, tied to an action the player takes with them, and re-introduce them in a different context before adding more.
11. **Wrong input must answer back.** The Hidden Folks wiggle: if the player taps a thing that needs a drag, or walks into a door that needs a tap, the object should react in the direction of the right input. Especially for walkable towns where "can I go in there" is the first question.
12. **Do not over-fit the opening.** After the first-five-minutes pass, run testers for a full 30 to 60 minutes at home, and look at where minute 20 and minute 40 lose them.
13. **Touch sizes**: 48 dp minimum for anything tappable; in landscape keep the primary controls under the thumbs and text at or above the platform default size.
