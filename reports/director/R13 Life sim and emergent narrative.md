# R13 Life sim and emergent narrative

Research for the director. Date of research: 2026-12-29. Gameplay only, no monetization.

## How to read this file

- **[read]** means I read the source text itself in this session.
- **[summary]** means I only saw a search engine's summary of the page. Wording and numbers in those items may be slightly off and should be checked before being quoted to anyone.
- **Blocked hosts.** This session's network only allowed developer.android.com and GitHub. Every game design site was blocked (emshort.blog, tynansylvester.com, gdcvault.com, gamedeveloper.com, pcgworkshop.com, wikipedia.org, youtube.com, forum.paradoxplaza.com, escholarship.org and others). Max Kreminski's academic papers were readable because their PDFs sit in a public GitHub repository, so those are the only [read] items in this file. Everything about Crusader Kings, Dwarf Fortress, RimWorld, The Sims, Wildermyth, Caves of Qud, BitLife, Kenshi, Mount & Blade and Battle Brothers is [summary]. To upgrade this file, allow the hosts listed at the end and re-run.

## (a) Findings

### 1. The core problem: a simulation produces events, not stories

1. Emergent narrative games "are known for their propensity to generate compelling and unexpected stories, but also for their tendency to overwhelm players with the sheer volume of narrative content that they produce." The named failure is the story dissolving into "just one damn thing after another". The cause given: with no central plot, "the system has no way to reliably determine which of the many events that take place within the storyworld are likely to hold particular narrative significance for the player." (Kreminski, Wardrip-Fruin, Mateas, "Authoring for Story Sifters") [read]
2. Tarn Adams, after 20 years on Dwarf Fortress, calls information exposition "your central problem": "how and when to share things, because the bandwidth that the player is X and is not going to increase." He also says of legends mode that nobody will read "five hundred thousand or a million historical events", so the game has to compose them into little stories. (Gamescom 2026 interview on LT3; Game Rant interview) [summary]
3. In the first release of Dwarf Fortress, historical events carried a hidden flag and the player could not see them in Legends unless something in the world (an engraving, for example) depicted them. So even the deepest simulation game started from "the player sees history only through artifacts in the world". (fan Q&A with Adams, via search) [summary]
4. James Ryan's dissertation "Curating Simulated Storyworlds" argues that Dwarf Fortress and The Sims work because human players are willing to do the curation themselves, and that the raw output of a simulation needs a curator before it is a narrative. He names the fix "curationism": overgenerate, then select. Emily Short's review of it: these worlds sometimes produce fascinating plots and sometimes "just seem unfocused or dull". [summary]

### 2. Story sifting: a concrete technique for surfacing what the simulation did

5. A story sifter is a second system on top of the simulation that searches the event history for "narratively potent" patterns. Example patterns given: "an escalating cycle of revenge between two characters; a character who is consistently unable to hold down a job; or a sequence of events in which a social contract (such as the expectation that hosts do not harm their guests) is betrayed." [read]
6. To make sifting possible the simulation must do "causal bookkeeping": each recorded event keeps a link to the events that caused it. Without that, cause and effect "is not preserved or made retroactively available by most simulations." [read]
7. Tag every event with a list of short tags, not only one type. Their example: being turned down for a date is tagged `romantic` and `failure`, so one pattern can look for "any romantic event" and another for "any failure". [read]
8. A chronicler must choose what to record. "There is a balance to be struck" between capturing enough to write patterns over and not drowning the sifter in "narrative-irrelevant events (e.g., movement events with little narrative content)". [read]
9. Winnow (a sifting language) matches patterns in stages, so it can detect a partly completed story (harm done, revenge planned, fire not yet set). That "allows for the procedural generation of foreshadowing for later events", "the suggestion or promotion of simulation actions that would advance this partially-formed microstory", and avoiding actions that would cut it off. [read]
10. The same paper admits the limits: sifters rely on hand-written patterns, and none of the pattern authoring tools had been through a formal user study at the time of writing. [read]

### 3. Storylets: the content structure most of these games share

11. Definition: "storylets are discrete, self-contained, and reorderable modules of narrative content, gated by preconditions that determine whether they can be presented to the player at any given moment in time." The term comes from Fallen London. (Kreminski and Wardrip-Fruin, "Sketching a Map of the Storylets Design Space", 2018) [read]
12. Four independent design dimensions: precondition type, repeatability, internal structure, and how the next storylet is chosen. [read]
13. Preconditions can be simple stat checks ("qualities") or, in Starfreighter, "dynamic queries that treat the game state as a database", which search for characters and items that meet criteria and bind them to named slots. One storylet can be satisfied by several different casts, and the cast chosen changes both the text and the effects. [read]
14. Selection methods found in shipped games: player picks from a list (StoryNexus), random, weighted random (Reigns: a card "highly relevant to the current game state may be dealt into the deck multiple times"), salience (pick the storylet whose required state is the closest and most specific match, with generic ones as fallbacks; The King of Chicago), search toward authorial goals (StoryAssembler), or a drama manager (Facade). [read]
15. Repetition is the standing risk. Text variation inside a storylet "may help to mask the fact that content is being repeated". [read]
16. Emily Short's formulation, as summarized: a storylet has prerequisites, content, and effects on world state. She distinguishes resource-gated and skill-gated storylets. She warns against a "sorting hat" opening where one early choice fixes the rest of the game. In a crisis, urgent storylets become high priority and displace routine ones. (emshort.blog, "Storylets: You Want Them", 2019, and related posts) [summary]
17. Alexis Kennedy (who coined "quality-based narrative") now calls it "resource narrative" and regrets that in the Fallen London model "all qualities are created equal": character traits, currency and story-tracking flags were all one kind of number, which erased useful distinctions. (weatherfactory.biz) [summary]
18. Wildermyth is the clearest working example of query-bound storylets for a cast. The developers compare it to casting a play: each event declares "targets" (roles), and when heroes arrive at a site the game looks through its library for plays that can be staged with the heroes present. Targets can match class, personality stats, hooks (about three per hero, "often a personality flaw or quirk"), and relationships between heroes. If nobody fits, the event does not fire. (Wildermyth official wiki; developer interview at Turn Based Lovers) [summary]

### 4. Why players come to care about simulated characters

19. Nate Austin's GDC 2022 talk "Getting Players Emotionally Invested in Procedural Characters in Wildermyth": events that feature a hero are what make the hero possible to care about; aging is a powerful tool; player choices in events can override a hero's "type"; injuries help tell heroes apart. The slide draft lists what a good ensemble character needs: a memorable name, something they care about, quirks, a distinct look, a skill, relatability, and not being too strong. Pitfalls named: breach of trust, acting out of character, rage quits, melodrama and cliche. [summary]
20. Wildermyth's limit, from its own makers: procedural plot was too hard. They "could never get past the concept phase" on random chapter structures or procedural villains. Their answer was "alternating layers of handcrafted and procedural content". [summary]
21. Crusader Kings. Fahraeus's GDC 2014 talk lists the ingredients: non-player actors, open-ended play, conflict, randomization, AI actors with personality, "and a bit of scripted narrative". Core systems on his slides are skills, personality traits and family relations, in a reactive world where "emergent stories are chronicled". He says the best moments come when emergent narrative dovetails with scripted stories, and that designers "can capitalize on the human tendency to project meaning where there is none". [summary]
22. Crusader Kings 3 "Vision" dev diary (Fahraeus): pillars are character focus, player freedom, approachability, and "deep rather than wide" (not carrying over every CK2 system). On events: "All events and scripted content should feel relevant, impactful and immersive in relation to the underlying simulation. That way, players will perceive and remember stories - their own stories, not the developers' stories." Portraits were made larger so they show standing through clothing and feeling through body language. [summary]
23. Tynan Sylvester (RimWorld). "The Simulation Dream" (2013) argues for simulations complex enough to produce stories but simple enough for players to observe and understand; the story exists in the player's mental model, not in the computer. His book "Designing Games" lists three tools for emergent story: apophenia (players read intention into patterns, so minimal representation leaves room to fill gaps), labeling (attach names and fiction to mechanics; two identical monsters with different names read as different), and recordkeeping (keep records so players can review what happened; the advanced form is a "sportscaster" system that links events into a narrative). His GDC 2017 talk adds: "By strategically leaving out features, they made players engage with features and story elements that aren't actually there." [summary]
24. Will Wright on The Sims: the team chose to hand story-making to players. The family album feature, meant as a simple record, turned into novel-length player stories. Objects "advertise" what needs they satisfy, which is how simple agents produce readable behaviour. [summary]
25. Shadow of Mordor's Nemesis system: enemies remember earlier encounters and say so; the orc who kills the player is promoted and pulled deeper into the player's story; gameplay decides who becomes a nemesis, not a writer. Designer Michael de Plater tied it to self-determination theory (competence, autonomy, relatedness). [summary]
26. Battle Brothers: permadeath "is an integral part of the game design" and cannot be turned off (dev blog). Backgrounds, permanent injuries and player-chosen names and faces carry attachment. One reviewer's counterpoint: reading a backstory does not create attachment when the character can be replaced tomorrow. [summary]
27. Research on customization: players who customized an avatar reported significantly higher identification than those using defaults, and the effect lasted across sessions (Lord of the Rings Online study, Frontiers in Psychology 2021). [summary]
28. Players "place unexpected weight on events or details, including apparently cosmetic ones, that seem inconsequential from a gameplay perspective" and extrapolate consequences the developers never intended. The stories players retell are a usable measure of whether a game supports story-making. (Kreminski, Samuel, Melcer, Wardrip-Fruin, "Evaluating AI-Based Games Through Retellings", 2019) [read]
29. Four design elements shared by games that produce good player retellings: generativity, incrementality, boundedness, and limited player control. On the last: the game "chooses what to generate and when", so the player cannot simply re-roll until they get what they want, and has to react. (Kreminski and Wardrip-Fruin, "Generative Games as Storytelling Partners", 2019) [read]

### 5. Worlds that move without the player

30. Kenshi (Lo-Fi Games design note): the game is "more of a simulation of a living world"; factions and individuals pursuing their own goals generate events, and the player "may encounter them, hear about them, or see their aftereffects". It has a world-states system that reacts to the deaths of notable people. [summary]
31. Bannerlord (TaleWorlds dev blog, 2017): common quests are "dynamically created by the current state of the world". [summary]
32. Caves of Qud (Grinblat and Bucklew, FDG 2017; Grinblat GDC 2018): they did not simulate history. They generate a sultan's life events first with a state machine and replacement grammar, then rationalize causes afterwards. History reaches the player through objects in the world (shrines, legends, tapestries, statues), in pieces. [summary]
33. BitLife: one turn is one year; the log of what happened fills almost the whole screen; choices are reduced to short verbs. A competitive analysis warns that actions become hard to find "because there are too many nested elements". No developer source found. [summary]

## (b) Disagreements among sources

- **Simulate deeply, or fake it.** Adams (Dwarf Fortress) simulates everything and treats any fixed narrative as "a placeholder for a simulation". Grinblat and Bucklew (Qud) generate outcomes and invent causes after the fact. Sylvester sits between: simulate only what the player can perceive and build a story from. For a phone game with limited attention, the Qud and RimWorld positions have the stronger argument, but note that all three positions come from [summary] sources.
- **Who curates.** Ryan and Kreminski say the system must sift, because players drown. Sylvester and Wright say leave gaps and let the player's mind do it. These are compatible in practice (sift to select, then present sparsely), but they pull in different directions on how much to explain.
- **Authored versus emergent.** Fahraeus and the Wildermyth team both say the best results come from mixing the two. The Wildermyth team says fully procedural plot failed for them. Nobody in this set argues for pure emergence in a character-driven game except Dwarf Fortress.
- **Does backstory create attachment.** Battle Brothers and Wildermyth rely on backgrounds and history. A Battle Brothers reviewer and the Nemesis material say attachment comes from shared events with the player, not from text about the character's past. Austin's talk agrees with the second view: events featuring the hero are what count.
- **Permadeath.** Battle Brothers treats it as non-negotiable. Wildermyth softens it (heroes can be maimed, retire, and return as legacy). Both report strong attachment.

## (c) Sources

Read directly (PDF text, from the author's public GitHub repository because the site itself was blocked):

1. Max Kreminski, Noah Wardrip-Fruin. "Sketching a Map of the Storylets Design Space." ICIDS 2018. https://mkremins.github.io/publications/Storylets_SketchingAMap.pdf
2. Max Kreminski, Noah Wardrip-Fruin, Michael Mateas. "Authoring for Story Sifters." Book chapter in The Authoring Problem (Springer), 2022. https://mkremins.github.io/publications/AuthoringSifters_TAP.pdf
3. Max Kreminski, Ben Samuel, Edward Melcer, Noah Wardrip-Fruin. "Evaluating AI-Based Games Through Retellings." AIIDE 2019. https://mkremins.github.io/publications/EvaluatingViaRetellings.pdf
4. Max Kreminski, Noah Wardrip-Fruin. "Generative Games as Storytelling Partners." FDG 2019. https://mkremins.github.io/publications/GenerativeGames_StorytellingPartners.pdf

Search summary only:

5. Henrik Fahraeus. "Emergent Stories in Crusader Kings II." GDC 2014. https://gdcvault.com/play/1020774/Emergent-Stories-in-Crusader-Kings ; slides https://media.gdcvault.com/GDC2014/Presentations/Fahraeus_Henrik_Emergent_Stories_in.pdf
6. Henrik Fahraeus. "CK3 Dev Diary #0: The Vision." Paradox forum, October 2019. https://forum.paradoxplaza.com/forum/developer-diary/ck3-dev-diary-0-the-vision.1265472/
7. Tynan Sylvester. "The Simulation Dream." June 2013. https://tynansylvester.com/2013/06/the-simulation-dream/
8. Tynan Sylvester. "Designing Games: A Guide to Engineering Experiences." O'Reilly, 2013 (via reviews and summaries).
9. Tynan Sylvester. "RimWorld: Contrarian, Ridiculous, and Impossible Game Design Methods." GDC 2017. https://www.gdcvault.com/play/1024232/
10. Tarn Adams interviews: LT3, Gamescom 2026, https://www.lt3.tv/features/dwarf-fortress-interview-gamescom-2026-tarn-adams-talks-cats-20-years-steam-release-and-boatmurdered/ ; Game Rant, https://gamerant.com/dwarf-fortress-interview-evolution-after-release/ ; Game Developer Q&A, https://www.gamedeveloper.com/design/q-a-dissecting-the-development-of-i-dwarf-fortress-i-with-creator-tarn-adams
11. James Ryan. "Curating Simulated Storyworlds." PhD dissertation, UC Santa Cruz, 2018. https://escholarship.org/uc/item/1340j5h2 ; review by Emily Short, May 2019, https://emshort.blog/2019/05/21/curating-simulated-storyworlds-james-ryan/
12. Emily Short. "Storylets: You Want Them." November 2019. https://emshort.blog/2019/11/29/storylets-you-want-them/ ; "Beyond Branching", April 2016, https://emshort.blog/2016/04/12/beyond-branching-quality-based-and-salience-based-narrative-structures/
13. Alexis Kennedy. "I've stopped talking about quality-based narrative, I've started talking about resource narrative." 2017. https://weatherfactory.biz/qbn-to-resource-narratives/
14. Nate Austin. "Getting Players Emotionally Invested in Procedural Characters in Wildermyth." GDC 2022. https://www.gdcvault.com/play/1027614/ ; slides https://media.gdcvault.com/GDC+2022/Speaker+Slides/GettingPlayersEmotionally_Austin_Nate.pdf
15. Wildermyth official wiki: Writer's Guide, Hook, Comic Editor Reference. https://wildermyth.com/wiki/Writer%27s_Guide ; Turn Based Lovers interview, https://turnbasedlovers.com/10-turns-interview/with-wildermyth-developer/
16. Jason Grinblat, C. Brian Bucklew. "Subverting Historical Cause & Effect: Generation of Mythic Biographies in Caves of Qud." FDG 2017. https://www.pcgworkshop.com/archive/grinblat2017subverting.pdf ; Grinblat, "Procedurally Generating History in Caves of Qud", GDC 2018, https://gdcvault.com/play/1025379/
17. Will Wright interviews: CNN chat January 2000, https://www.cnn.com/chat/transcripts/2000/1/wright/index.html ; Celia Pearce interview 2002 (via Slashdot); "The Replay Interviews", https://www.gamedeveloper.com/business/the-replay-interviews-will-wright
18. Chris Hoge. "Helping Players Hate (or Love) Their Nemesis." GDC 2018. https://www.gdcvault.com/play/1025150/ ; "Designing Shadow of Mordor's Nemesis system", https://www.gamedeveloper.com/design/designing-i-shadow-of-mordor-i-s-nemesis-system
19. Lo-Fi Games. "Quests? Quests!?!?" (Kenshi design note). https://lofigames.com/quests-quests/
20. TaleWorlds. Bannerlord dev blog, 7 September 2017. https://www.taleworlds.com/en/Games/Bannerlord/Blog/24
21. Overhype Studios dev blog on tactical combat design (permadeath), via ModDB. https://www.moddb.com/games/battle-brothers/news/dev-blog-on-tactical-combat-gamedesign
22. "Critical Play: Competitive Analysis on BitLife." Stanford class blog, April 2022. https://mechanicsofmagic.com/2022/04/12/critical-play-competitive-analysis-on-bitlife/
23. Avatar customization and identification study, Frontiers in Psychology 2021. https://www.frontiersin.org/articles/10.3389/fpsyg.2021.709926/pdf

## (d) Confidence

| Finding | Confidence | Why |
|---|---|---|
| A simulation the player cannot see is wasted, and surfacing is the main design problem | High | Read directly in the academic work; matches Adams, Ryan, Sylvester summaries |
| Record causes and tags on events so the game can find stories later | High | Read directly; concrete and cheap |
| Storylets with cast-binding preconditions are the proven way to make authored content react to a simulated cast | High | Read the design-space paper; Wildermyth and Reigns confirm in summaries |
| Attachment comes from events the player shared with a character more than from written backstory | Medium | Austin talk and Nemesis are [summary]; reviewer evidence is anecdotal; the retellings paper [read] points the same way |
| Mixing authored and emergent beats either alone | Medium | Two developer sources, both [summary] |
| Minimal representation helps (apophenia) | Medium | All Sylvester material is [summary]; consistent across three of his works |
| Faking history after the fact is enough for players | Low to medium | One game, [summary] only |
| BitLife specifics | Low | No developer source |

## (e) Implications for this game

The game already has what most of these sources say is hard to get: about 100 written characters with ties, secrets and tendencies, six stories, factions and lords that act. The research says the risk is on the other side: the player will see a small fraction of it, and will care about fewer people than the cast list suggests. Direction D-12 ("real connections, the world needs to feel alive") is a surfacing problem more than a content problem.

1. **Make the event log siftable before adding any more simulation.** `S.log` exists. Each entry should carry: who acted, who was affected, a list of tags (`betrayal`, `romance`, `failure`, `death`, `debt`, `kin`), and the id of the event that caused it. This is the "causal bookkeeping" from finding 6 and it is a small change to how entries are written.
2. **Write 15 to 25 sifting patterns, not more.** Start with the ones the literature names: revenge cycle, repeated failure, broken obligation, rise and fall, rivals who keep meeting, a kindness repaid. Run them when a season turns. Each match is a candidate thing to tell the player.
3. **Tell the player through one channel with a hard cap.** Adams's point is that player bandwidth does not grow. Pick a single surfacing slot (for example a "tidings" strip when entering a town, or one card at season change) and show at most 1 to 3 items, chosen by how close the people involved are to the player. Everything else stays in a journal the player can open.
4. **Rank by relationship distance.** An event about the player's sister outranks a war between two lords the player has never met. Sort candidates by: involves family or companion, involves someone the player has spoken to, involves the player's faction or lord, everything else.
5. **Use partial matches for foreshadowing.** When a pattern is two thirds complete (harm done, grudge formed), have an NPC mention it. This is the cheapest way to make the world feel like it is going somewhere, and it gives the player a chance to step in.
6. **Turn the six stories and the cast's secrets into cast-bound storylets.** Each scene declares roles with conditions ("a companion with tendency X who knows secret Y about a lord the player serves") and fires when the current company and location can fill them, the way Wildermyth casts a play. One written scene then works for several different people, and reads as being about them.
7. **Events with the character, not text about the character.** Put companions and family into small shared events early and often: a meal, an injury, a quarrel, a favour. Per Austin, this is what makes a generated or written character matter. A character sheet with a backstory does not do it alone.
8. **Let characters remember the player.** One or two remembered facts per character ("you spared him at the ford", "you missed her wedding") spoken back at the next meeting is the Nemesis lesson and costs one field per character.
9. **Age and mark people.** The life starts at 15 (D-11). Visible aging, scars, and changed titles on portraits are the cheapest "this person has a history with me" signal available, and the portrait layer system already exists.
10. **Keep a chronicle the player can read back.** Sylvester's "recordkeeping" and Fahraeus's "chronicled". A per-life page that lists the 20 or so sifted moments in order gives the player the story of their own life, which is what they will retell.
11. **Do not simulate what cannot be surfaced.** Before adding a new simulated behaviour, name the screen and sentence where the player will learn it happened. If there is none, do not build it. This applies directly to the tower, gods and guild systems: each needs a visible consequence on a person the player knows.
12. **Leave gaps.** Short, plain event lines with names ("Ser Aldous has not spoken to his brother since the siege") do more than a paragraph of explanation. Do not explain motives the simulation did not actually compute.
13. **Test with retellings.** After a play session, ask the tester to tell the story of their life in five sentences. Count how many named characters appear. If the answer is "I levelled up and took a castle" with no names, surfacing is failing regardless of how rich the simulation is.

## Hosts to allow for a second pass

emshort.blog, tynansylvester.com, gdcvault.com, media.gdcvault.com, www.gamedeveloper.com, www.pcgworkshop.com, escholarship.org, forum.paradoxplaza.com, weatherfactory.biz, wildermyth.com, lofigames.com, www.youtube.com (GDC talk transcripts).
