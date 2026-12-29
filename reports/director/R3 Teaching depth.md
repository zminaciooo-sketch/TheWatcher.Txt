# R3. Teaching depth without tutorials

Research date: 2026-12-29. Scope: gameplay only.

Tags: **[read]** = source text read directly (GDC talks via full machine transcripts from the open archive `dklassic/GDC-transcript`). **[summary]** = only a search-engine summary was available because the host was blocked.

This file covers what happens after the opening: how a game keeps adding systems and depth for hours without lessons. R2 covers the first five minutes.

## (a) Findings

### Complexity is a cost, depth is the product

1. **Separate the two words.** Ben Brode: "Complexity is the cost you pay before you can play the game. Depth is the fun part." Complexity can be added without adding depth. "The goal is, how do you reach the depth limit with the smallest amount of complexity." Tic-tac-toe is low on both; Go has slightly more rules and vastly more depth; Monopoly has far more rules than depth. [read: Brode, GDC 2023]
2. **Teams over-value their own complexity.** Brode: when a rule is removed, the team "had already paid all of the complexity cost... so they only feel the resulting loss of depth". New players feel the opposite. [read: Brode]
3. **"Text complexity" matters more than rules complexity.** "This is the filter through which people will learn the rules of your game." Hearthstone cut card text from "Your hero deals two fire damage to target hero or ally" to "Deal two damage". Average card text: Hearthstone 9 words, Marvel Snap 11. Test: if a tester must read a card twice, rewrite it. [read: Brode]
4. **One strong mechanic, followed all the way, replaces many.** Into the Breach is built on one rule: every enemy attack is shown before it happens and always resolves as shown. Davis says that single rule "ended up shaping the entire game": it forced defensive objectives, the turn limit, fixed enemy designs, and "massive cuts to weapon design". The strategy layer (city building, research trees) was built and thrown away at a cost of six months to a year because it fought the core. [read: Davis, GDC 2019]
5. **Consistency is what lets players build on what they learned.** Davis: enemies are static like chess pieces, "a Firefly unit is always a Firefly unit". An upgrade that changed how an enemy's attack behaved was cut because "that kind of swap to how you deal with the units was too difficult". [read: Davis]
6. **Show the full consequence, not only the target.** Into the Breach first showed only which tile an enemy targeted; testing showed players also needed the attack type, because a push and a shot have different results when the enemy is moved. Getting this right took "years" of putting it in front of testers. [read: Davis]
7. **Slay the Spire's enemy intents came from the same problem.** Early enemies rolled random moves like a JRPG; players found it "too random" and could not tell how much block they needed. The intent system "was actually a huge design process that took a long time". [read: Giovannetti, GDC 2019, Q&A]

### Introducing things one at a time

8. **One new element, safe first, then combined.** PvZ aimed for a new zombie every level and found every other level worked better: introduce it on an easier level, then bring it back mixed with others on a harder one. "First teach a mechanic, then give a level or two to play with that mechanic before teaching another one." [read: Fan, GDC 2012]
9. **Teach at the moment of first use.** "Suppose you're trying to convey what a power-up does that you don't get until level 10. The best time to convey that would be right before you get it on level 10." [read: Fan]
10. **Nintendo's four-step level shape.** As reported from Koichi Hayashida (Super Mario 3D Land/World): introduce a mechanic in a safe setting, develop it, add a twist that makes the player rethink it, then conclude. Each level teaches one idea this way and then drops it. [summary: Game Developer interview coverage, Wikipedia, Game Maker's Toolkit coverage]
11. **World 1-1.** Miyamoto, as reported from a 2015 Eurogamer video: the first Goomba exists so the first enemy is one you can simply jump on; some early pits have floors so a missed jump costs nothing; the level is the tutorial. [summary]
12. **Half-Life 2.** Secondary analyses describe the barnacle being shown eating a bird before the player is ever at risk, and the saw-blade plus gravity-gun combination being demonstrated by the environment at the start of Ravenholm. I did not find the developer commentary itself. [summary, secondary]
13. **Spaced re-teaching in a changed context.** Hodent: each reminder flattens the forgetting curve; reminders work better spaced out and when "the context does not stay the same". Other features can be taught in the gaps. [read: Hodent, GDC 2016]
14. **Staged exposure can teach very complex things if the pacing is tested.** Mini Metro UI designer: "by breaking things down into components and staging them very slowly, you can teach incredibly complex things to players", but it "does require a lot of testing". [read]

### Making things self-explanatory

15. **Fan's two visual rules.** (1) You should know what a unit does by looking at it. (2) Failing that, you should know after seeing it act once. Examples: the peashooter has a spout; the screen-door zombie visibly carries a shield; bucket beats cone beats bare head and that is the only visual difference between the three zombies. [read: Fan]
16. **Show numbers as visible behaviour.** The Repeater does double damage. Fan rejected a new projectile (how much stronger is a sword than a pea?) and a doubled fire rate (takes about 10 seconds of watching to notice) and chose volleys of two at the Peashooter's rhythm, readable at a glance. The weaker Puff-shroom is shown as short range, not as a smaller number. [read: Fan]
17. **Borrow knowledge the player already has.** Plants stay put, so they are towers. Zombies are slow, so the player has time to think on one screen. Sun for plants, coins for buying, silver below gold below diamond (and no copper because it looks like gold). Names describe function ("Peashooter", "-shroom" for night plants). "A lot of games try to get cute with their icons." [read: Fan]
18. **Put text where the invested player will read it.** Fan: a shop is a good place for advanced information because the player is comparison-shopping with currency they earned and will read every description. [read: Fan]
19. **The description should carry the one fact that matters.** The Fume-shroom's text says only that its fumes pass through screen doors, not that it hits a whole line. [read: Fan]
20. **Use the player's device habits.** Florence's interactions are simplified versions of things people already do on phones, so no instruction is needed. [read: Wong, GDC 2019]
21. **Wrong input should point at right input.** Hidden Folks: a tapped object that needs dragging wiggles in the drag direction. This taught the interaction better than an instruction and kept the pleasure of finding it. [read: de Jongh, GDC 2017]

### Hidden depth and discoverability

22. **Leave the non-essential unexplained on purpose.** Dead Cells has an advanced move the game never explains: "We just want this to be discovered accidentally, because it's not important. Most of the players will actually use it, but maybe after four or five hours." [read: Bénard]
23. **Let systems be seen long before they can be used.** Dead Cells shows vine marks in the first level that do nothing until a later rune; "it's all about making sure that you notice this thing before, just like in a Metroidvania". Hodent's version: "Show the locks before giving the keys." [read: Bénard; read: Hodent]
24. **From about minute 30, experimentation beats explanation.** Fan: "most things from minute 30 and beyond, they're actually better learned by experimentation instead of hand-holding. Because figuring out certain strategies in games is the best part. You don't want to rob the player of that." [read: Fan]
25. **But hidden must not mean stuck.** Fan's escalating three-step hint exists because some testers never found what carnivores eat. Hidden Folks lost testers who could not find one required target; the designer ignored it for a year and names that kind of ignored obvious problem a "surface problem". [read: Fan; read: de Jongh]
26. **Do not over-explain; players can be trusted.** Mini Metro: "Give people some credit... You don't have to over-explain everything with text prompts." New players "don't necessarily need to know everything straight away" and leaving things out "leaves a door open for players to discover new features later". [read]
27. **Optional difficulty ladders let depth reveal itself to those who want it.** Slay the Spire's 20 Ascension levels unlock one at a time, so players "naturally gravitate to the ascension level that makes sense for them". [read: Giovannetti]
28. **First boss as a lesson in one dimension.** Dead Cells puts its first boss after the fourth level so players know the controls, and it is "a 1D boss": the player only has to think left, right, or jump. "It's really about having a low learning curve. Even if it's still really hard." [read: Bénard]
29. **Tooltips on demand for keywords.** Slay the Spire defines every status word on hover, so card text stays short and depth is one touch away. [read: Yano, GDC 2019]

## (b) Disagreements among sources

- **How much to leave undiscovered.** Bénard deliberately hides a move for hours. Fan removed uncertainty wherever a novice could stall and escalates to telling the answer. They agree on the dividing line: anything required to progress must be taught; anything that only adds mastery can stay hidden.
- **Keywords.** Hearthstone and Slay the Spire use keywords with tooltips to shorten text. Marvel Snap avoids keywords and accepts longer card text (11 words against 9) so no card needs a lookup. Brode says he regrets falling short of eight words.
- **Clarity against richness.** Subset cut content, upgrade trees and enemy variety "for clarity every time" [the quoted phrase is from Justin Ma, summary only]. Giovannetti keeps hundreds of interacting cards and relies on data and rarity to keep it legible. A game with a 100-person cast sits nearer to Slay the Spire in volume, so clarity has to come from consistent rules, not from small numbers.
- **Zero text.** Mini Metro's designer defends no-text teaching and in the same talk says it frustrated many players and the pacing should have been better. Nobody else read here goes to zero.
- **Is kishōtenketsu Nintendo's stated method or an outside reading?** Sources differ on how much is Hayashida's own statement and how much is later analysis. Use the four-step shape as a tool, not as a quoted rule.

## (c) Sources

| # | Title | Author | URL | Date | Access |
|---|---|---|---|---|---|
| 1 | How I Got My Mom to Play Through Plants vs. Zombies | George Fan | https://www.youtube.com/watch?v=fbzhHSexzpY (transcript: https://dklassic.github.io/GDC-transcript/?v=fbzhHSexzpY) | GDC 2012 | read, full |
| 2 | Designing Marvel Snap | Ben Brode | https://www.youtube.com/watch?v=HjhsY2Zuo-c | GDC 2023 | read, partial |
| 3 | 'Into the Breach' Design Postmortem | Matthew Davis | https://www.youtube.com/watch?v=s_I07Iq_2XM | GDC 2019 | read, key passages |
| 4 | 'Slay the Spire': Metrics Driven Design and Balance | Anthony Giovannetti | https://www.youtube.com/watch?v=7rqfbvnO_H0 | GDC 2019 | read, nearly full |
| 5 | Slay the Spire success talk | Casey Yano | https://www.youtube.com/watch?v=j-5BaEoSU8Y | GDC 2019 | read, key passages |
| 6 | Dead Cells gameplay talk (title not confirmed) | Sébastien Bénard | https://www.youtube.com/watch?v=OfSpBoA6TWw | about 2019 | read, key passages |
| 7 | Talk on the UI of Mini Metro | UI designer "Jamie" (surname not in transcript) | https://www.youtube.com/watch?v=kmHXk4Y35QM | about 2017 | read, key passages |
| 8 | The Gamer's Brain, Part 2 | Celia Hodent | https://www.youtube.com/watch?v=Paf6B1jleCo | GDC 2016 | read, key passages |
| 9 | Playtesting: Avoiding Evil Data | Adriaan de Jongh | https://www.youtube.com/watch?v=6EUeYu0aPn4 | GDC 2017 | read, nearly full |
| 10 | Letting Go: A 'Florence' Postmortem | Ken Wong | https://www.youtube.com/watch?v=MhI03UIT70c | GDC 2019 | read, key passages |
| 11 | Into the Breach dev on UI design: "sacrifice cool ideas for the sake of clarity every time" | Game Developer, quoting Justin Ma via Rock Paper Shotgun | https://gamedeveloper.com/design/-i-into-the-breach-i-dev-on-ui-design-sacrifice-cool-ideas-for-the-sake-of-clarity-every-time- | 2018 | summary |
| 12 | Koichi Hayashida on level design (various) | Wikipedia; Kotaku; MCV on Game Maker's Toolkit | https://en.wikipedia.org/wiki/Koichi_Hayashida | 2012-2015 | summary |
| 13 | Miyamoto on World 1-1 | Eurogamer video, via Game Developer, AV Club, Wikipedia | https://en.wikipedia.org/wiki/World_1-1 | 2015-09 | summary |
| 14 | Half-Life 2 "invisible tutorial" analyses | TheGamer; Cultured Vultures; others | https://www.thegamer.com/half-life-does-tutorials-right/ | various | summary, secondary |
| 15 | HIG: Offering help | Apple | https://developer.apple.com/design/human-interface-guidelines/offering-help | current | read (tips: one or two sentences; a feature needing more than three actions is too complex for a tip; never show a tip for a feature already used) |

## (d) Confidence

- **High**: complexity vs. depth, text complexity, one-at-a-time introduction, visual self-explanation, borrowed knowledge (1 to 3, 8, 9, 15 to 19). Read in full from two of the most cited designers on the subject, and Brode explicitly builds on Fan.
- **High**: telegraphing and consistency (4 to 7). Two acclaimed tactics/card games reached the same fix independently, both read directly.
- **Medium**: deliberate hidden depth (22 to 24, 26). Makers' own statements, but each is one game and none offers measurement.
- **Medium to low**: Nintendo material (10, 11) and Half-Life 2 (12). Well known, but I saw only summaries and the attribution of the four-step method is contested.

## (e) Implications for this game

1. **Run a complexity audit before adding systems.** List every rule a player must hold in their head for each mode. For each, ask Brode's question: does this rule buy depth, or only cost? Rarities, guild buffs, faction standing, food, bonds, company orders, arena level-ups are each a cost. Remember the team has already paid it and will undervalue removing it.
2. **Orders-only battles need full telegraphing.** Before the player confirms an order, show what every unit on both sides will do and what the result will be, including the kind of effect (push, hit, hold), not only the target. Companions use skills on their own, so the player must be able to see which skill each companion intends this round. Without this, autonomous companions will read as randomness, which is exactly what Slay the Spire had to remove.
3. **Enemy types must behave identically everywhere.** If a wolf rider charges in a straight line in the first arena, it charges in a straight line in the last. Harder variants should look different and be introduced as new units, not as silent stat changes to a known one.
4. **Arena boss skills must be telegraphed by shape and timing, and the first boss should be one-dimensional.** One attack pattern, one correct response, learnable in two attempts. Later bosses add a second axis. This satisfies the existing requirement that boss skills be dodgeable.
5. **New enemy schedule for arenas**: introduce one on a quiet wave, alone; bring it back next wave mixed with known types. Not more than one new type per two or three minutes.
6. **Make stats visible as behaviour.** A rarer sword should swing visibly differently (two strikes, a wider arc, a longer reach), since items show on characters. Avoid differences that exist only as numbers on a sheet.
7. **Name and draw things for function.** Guild names, skill names and item names should say what they do. Rarity order should use a ladder everyone already knows and should not rely on colour alone.
8. **Item and skill text: one sentence, the one fact that matters, readable once.** Put status-word definitions behind a tap-and-hold. Run the read-it-twice test on real people for every skill and item description.
9. **Put the deep explanations in shops, guild halls and trainers.** Those are places where the player is choosing how to spend something earned and will read. Towns are walkable, so a trainer who demonstrates a skill on a dummy is both a place and a lesson.
10. **Decide explicitly what stays hidden.** Make two lists. Required to progress: taught, with conditional hints and a three-step escalation. Mastery only (item synergies, secret rooms, bond combinations between particular companions, an advanced dodge): never explained, findable by play, confirmed by the game when found.
11. **Seed later systems early as visible locks.** A sealed gate on the first map, a guild crest on a door, a companion who says "not yet". With the highest rarity earned only through deep quests, dungeons and trials, show such an item on a legendary character long before the player can get one.
12. **Use the four-step shape per quest chain or per gate**: meet a mechanic safely, use it under pressure, meet a twist on it, finish with a test that combines it with what came before.
13. **Bonds are the system most at risk of being opaque.** Whatever moves a bond should be shown when it moves (a line, a gesture, a small mark), at the moment it happens, in the fiction. Do not make the player open a menu to find out a relationship changed.
14. **A harder optional ladder later (trials) can carry depth for players who want it**, so the main path can stay legible.
