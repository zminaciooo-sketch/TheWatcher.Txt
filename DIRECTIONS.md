# Standing directions

The owner's indications for this game, kept so that whoever is working (Claude, ChatGPT, "dot", or anyone later) follows them when they become relevant, not only on the day they were given.

**How to use this file**

- Read it before starting any piece of work. Apply every direction whose "When" matches what you are about to touch.
- When the owner gives a new indication that is meant to last, add it here the same day, in their words, with the date. Put your own reading of it on a separate "Reading" line so the two are not confused.
- Never delete a direction. If the owner changes their mind, mark the old one `Replaced by D-nn` and add the new one. If a one-off direction has been carried out, mark it `Done` with the commit.
- If two directions conflict, or one is unclear for the case in front of you, the newer one wins; say so in your report and ask the owner.
- In your report to the owner, name the directions you applied (for example "followed D-07").

Status is one of: **Standing** (applies from now on), **Open** (to be done once, not yet done), **Done**, **Replaced**.

## Direction

| | When | Direction (owner's words where quoted) | Status |
|---|---|---|---|
| D-01 | Any work on how the game looks or handles | It should look, feel and play well on a phone. `reports/Mobile game quality study.md` is the brief. | Standing |
| D-02 | Screen layout, new screens | "The game should be in landscape mode." | Standing |
| D-03 | Towns, villages, cities | They "should zoom in and you should be able to move around them… you can use the menu, but you can also go physically to the places and interact with the people." Inspiration: the Vampire's Fall games, without the dark tone. | Standing |
| D-04 | Dungeons (gates) | They are Vampire Survivors-style minigames: secrets and chests to complete, different enemies coming at the player, a boss at the 15-minute mark whose skills must be dodgeable. | Standing |
| D-05 | Dungeon progression | A level-up system whose effects "stay active only for the duration of the dungeon". | Standing |
| D-06 | Graphics for new features | "Don't worry about the graphics for now, just this capability." Build with placeholders; map every slot so art can drop in (`ART.md`, `reports/Art slots.md`). | Standing |
| D-07 | Items | They have rarities. The highest "should be unlockable though hard in depth quests, dungeons, trials", never bought. Items are visible on characters; skills are not (they will be animated later). | Standing |
| D-08 | Companions | They wear gear, have skills, and use their skills by themselves in battle. | Standing |
| D-09 | Training, economy | Food exists "so that you cant just endlessly train". Food costs money or is the reward of small quests. | Standing |
| D-10 | Guilds | Guilds (mage, adventurer, thieves and so on) are separate from factions, give their own passive buffs, and unlock gear as you rise in rank. | Standing |
| D-11 | The start of a life | "We shouldn't start at 18, and we should have a family." | Standing |
| D-12 | Characters, story, any new named person | "I want real connections, the world needs to feel alive." New characters go into the cast database (`www/cast-major.js`, `www/cast-minor.js`), with a back story and behaviour tendencies. At least 40 who matter to the over-arching stories and at least 60 more general companions. | Standing |
| D-13 | Balance changes | Test skills and gear "in terms of numbers with the gameplay" before calling them done (`tools/skill-balance.js`, `tools/gate-sim.js`). | Standing |
| D-14 | Artwork arriving from ChatGPT or "dot" | Art is drawn outside this repo's code sessions. Code sessions wire it in, check it against the slot list and layer rules, and report what is missing; they do not redraw it. | Standing |
| D-15 | Git | Work lands on `claude/amazing-wozniak-0h0mwd`, which ChatGPT also pushes to: fetch first, never rewrite history. No pull request unless the owner asks. | Standing |
| D-16 | Each build handed to the owner | "Tell me exactly what you need me to test on this build." | Standing |
| D-17 | The separate "director" agent, branch `claude/director-vision` | "A separate agent with creative liberty to take the game in the direction they see fit." It must first run a deep research into how good mobile games are developed, "focused on the gameplay not the monetization", and keep researching until expert. "They must only keep it a mobile app." Its limit is 75% of the Fable usage and 75% of the all-models usage. Reading: it works on its own branch and the owner decides what is merged; D-01 to D-16 are background for it, not limits. | Standing |

| D-18 | Artwork production, all assistants | "Act as the persistent artwork production manager for my game." "And at the very least make sure it's all getting back to github and the handoff.md, so Claude can keep working on the rest with what we already have." | Standing |
| D-19 | Artwork quotas | "But always as soon as it's available, keep generating the artwork we need." Never purchase extra credits without explicit permission. | Standing |
| D-20 | Dot/ChatGPT task coordination | "Every 2 hours you should check the repository for tasks that are meant for you" | Replaced by D-23 |

Reading (D-18–19, 2026-12-29): generate reusable layered assets and spritesheets, verify real renders, keep the exact backlog and handoff current after each vetted batch, pause only on actual quota or intervention. No changes to gameplay, no overwriting other contributors, no duplicate generation.

| D-21 | Battle and gate visuals (Dot owns this part) | "Making them 2d but with good animation and artwork and effects"; "For the concept you can definitely go for the generic troops, as long as they're constructed the same way"; "all swordsmen will have those animations, daggers will have others, spears and so on. But for now prove the concept" | Standing |

Reading (D-20, 2026-12-30): Dot checks the shared branch handoff, art backlog and assigned tasks every two hours; publishes verified assigned work and updates the handoff, stays quiet if no new task, and keeps checking even when the backlog is empty. Battle/gate graphics are being considered for a change; await an agreed brief or specific assignment before replacing them.

| D-22 | Deciding where work goes, and what any worker reads first | One version of the game, not two. The director's is "the de facto main one, and the main one is based around the handoff, cause chat gpt also takes their indicatives from it." The director has "full authority"; working in parallel was the director's choice, not the owner's. Keep `HANDOFF.md` current, because every worker starts from it. | Standing |

Reading (D-21, 2026-12-30): build a shared illustrated humanoid skeleton with interchangeable customisation and weapon-family motion sets. Prove a one-weapon generic troop pilot before expanding. Dot owns battle/gate graphics and effects, including test-only visual integration; preserve gameplay mechanics and avoid duplicate work with Claude. D-06 remains valid for other new gameplay features; D-21 supersedes the earlier hold on battle/gate graphics. See `reports/2D combat art and animation brief.md`.

| D-23 | Dot's work cadence and repository checks | "in case you have finished all the available work in the repository, you are to wait to hours from the moment you finish, and the check if there's more work available" | Standing |

Reading (D-23, 2026-12-30): keep working autonomously through all available assigned artwork tasks without a two-hour pause between batches. Only if the available task queue is empty, wait two hours from completion, then check again. Quota exhaustion follows D-19; continue other feasible tasks and resume generation at reset. Main is unified per D-22; check latest handoff and slot report. The initial main audit found 117 newly registered slots (21 item icons, 42 worn layers, 54 signature skill icons); 2D rig-based battle and gate art continues under D-21.

| D-24 | Sound effects (Dot owns this part) | "The sound effects for the weapons, skills, characters etc, you are the one that will build those" and "start by searching public domain ones you can just apply"; "Make sure you let Claude what you're doing" | Standing |

| D-25 | The "Edit everything" button and any tool that rewrites a person | "edit everything should only available in the god mode". Reading (director): shown only when watching (no life being played), never on a person's page while living a life. | Standing |

| D-26 | Field battle length | "battles should be slightly longer, since now you have a bit more control over them". Reading: one step slower pace, not a redesign. | Standing |

| D-27 | The creation page | "random origin should be an option, not necessarily a must". Reading: a button to roll a random origin; the page does not force one. | Standing |

| D-28 | Heroes in field battles | "the hero scale down stays but the nerfs diminish with stats, meaning the more powerful the hero, the less their nerfed (this way late game if the player wants and built their character this way, they can be a 1 man army." | Standing |

| D-29 | Being caught, hunted or run down, at any stage | "even in the first year you should have a percentage probably to talk your way out of it, but it's correlated to your stats, so it should be hard to do." | Standing |

| D-30 | Skill tree icons (art by ChatGPT/Dot) | "The skill tree looks good, but there should be unique icons made by artwork from chat gpt on them." Reading: the director maps one icon slot per skill and lists them for Dot. | Done: 80/80 new boon icons supplied by Dot; see HANDOFF |

| D-31 | Skill tree branches | "while not increasing massively the amount of skill points a player gets, there's a lot to add: Different playstyles mean that a commander, or a merchant need their own paths. This way the commander branches for example, can rival the power of a player that focuses on becoming a one man army. (no need for synergies). But so: economy, military, assassin... I don't know think of the classes per say that we are creating through the different playstyles and create the branches that reward them. Here are some rules: 4 ultimates are still the limit, but not all skills in these branches are for battle, some are for trading for example. If a player divides all their skill points equally through all the branches, by the time they reach the calamity they have all the mid tier skill options, but no ultimates (this is for you to balance the cost of each new unlock). A player that does the original plan of unlocking 4 ultimates, should still be able to get most minor skills or some mid tier" | Open |

| D-32 | The world map's look (art by ChatGPT/Dot) | "The map needs to be revised, we've overhauled the other graphics, I think the map should look more in tune with it (chat gpt for the artwork)". Reading: the director maps the slots and what the map needs; Dot makes the art. | Art and live map verified (cycle 129 follow-up); owner eye pending |

| D-33 | Trade goods | Asked whether to keep trade goods by the sack: "by the sack is fine". | Standing |

| D-34 | The five ways of life, and depth behind each | "the five ways are the correct ones (make sure there's truly enough depth around the game for all five ways. To make sure if this, add characters if need be, more story, more background, etc." | Open |

| D-35 | Last-rank enemies | "last rank enemies should have diversity, some will be really strong commanders, some will be expert as subterfuge and will nerf you or your army, some will be all men armies, some will be balanced (once again add factions, characters and map size if need be)" | Open |

| D-36 | What land pays | "depending on the land it should pay accordingly. By itself: small amount/importance of should be enough to never have to worry about food and start gathering a small amount of low tier troops / companions. Medium amount/importance means you can upkeep a small army. High means you're probably reaching the end game, by high I mean like a whole kingdom. Price and diffulty to obtain land should be balanced." | Open |

| D-37 | How long a year and a life should take | "How long should a year last, this is a great question but it's not so simple, the amount of time we want to invest on a character is large. Calculate/predict how long an average year takes so far and how long it takes for a character to complete their journey (take into consideration the time spent in battles and dungeons too)" | Open: the director owes the calculation |

| D-38 | The introduction is the tutorial | "about the life's first duel, the best tutorials are show not tell, in our game it'll be the introduction: family life, small quests like training, trading for food and sparing with our dad. Without a de facto tutorial the relationships we build with our family should be this introduction. (by choosing to skip the introduction, which should be an option, you skip the tasks but still have a initial time of getting to know them, especially because we should have a couple different options for who and how out parents are)" | Open |

| D-39 | Every job, order, scene or system that names a person or place | "The proposals are all good, they add depth specific to gameplay which is important, still in the end it's important to add to the world. The gameplay needs to be supported by a world that has the depth for it, for example: \"who is the merchant? why should we free this prisoner from the keep? What do we gain? Who is he?\" [...] the depth is exactly why i asked you to build a database, if the characters have their stories, the world is connected, it feels alive. That's why adding characters and story lines is important. If we have a lord who's described as someone that thoroughly patrols their lands, you can intelligently deduct that they'd have high value prisoners from the thieves guild, for example." Also: "don't worry about the audit missing things, when we get to debugging will go through them." Reading: gameplay offers must come out of who the people are in the cast database (their stories, ties and habits), and say who and why; where the database lacks the people, add them with stories. | Standing |

| D-40 | The director's open questions of 31 December 2026 (a quest opening at the next meeting once earned; "Yield" and the two powers on the ring; one errand a week from each hall; home seats and refuges; a second chance after a failed errand check; the three battle mends; more towns on paper first; the tavern's free board small and once a visit) | "So I accept all your recommendations to these proposals and the ones in the message before." | Approved 31 Dec 2026. To build, in the director's order. |

| D-41 | Wars between banners; how long factions last | "With a caviat that factions, should also last longer in general. If someone loses a war, they can be sued for territory or money, one war shouldn't mean destruction." | Standing. A lost war ends in terms (land or money), not in the banner's end. |

| D-42 | New towns | "I give the extra directive that o ne you've tested the towns and are happy with that, you should expand on that without asking for permission" | Standing. Once the new towns are tested and the director is satisfied, expand on them without asking. |

| D-43 | The director's liberties with the owner's written stories (Kael Dokgo's nine named stakes; Thessaly Cheon's student died; Oswin Thornbury's seed corn and six unfed days; Garrick Hale rode at nine; Nari Seo still carries the Circle's report and her reading of it; thirty-two trees) | "Yes I confirm them all" | Confirmed 31 Dec 2026. They stand as written. |

| D-44 | New gameplay depth | "seeing as this is the last thing in terms of depth fi gameplay we're adding, for now" | Standing. After the list approved in D-40 to D-42 is built, add no further gameplay depth until the owner says; work turns to testing, mending and polish. |

| D-45 | What the art and sound worker (Dot, ChatGPT) does now | "Yes, write the task list for chat gpt in the handoff. I will also directly order it to obey these new things you're asking" | Standing. The list is in `HANDOFF.md` ("Tasks for Dot"): read the writing against the cast, play cold and report, look at every picture in place, stand by for the new towns. Dot reports findings and mends only its own files; the director mends the scripts. |

| D-46 | Further tasks for the art and sound worker (Dot, ChatGPT) | "Ok once they are done with these tasks, you are free to ask more of them" | Standing. When Dot has finished the D-45 list, the director may set it further tasks in `HANDOFF.md` without asking. |
| D-47 | Drawn combat is the default | "Yes, make the drawn gate art the default. And I think chat also already drew the new 2d animation for the battles too!" | Done 31 Dec 2026 (cycle 226). Gates, ring duels and field battles are drawn by default (one switch, `META.set.combat2d`, Menu > "Drawn combat"); the switch stays so a player can go back. Applies whenever combat pictures are touched |
| D-48 | Mend the captains | "Yes mend the captains" | 31 Dec 2026, answering: mend the bold and the careful captain, or leave them? Bold wins too rarely, careful too often. Applies to the battle captains' tempers |
| D-49 | Plan screen on a wide phone shows the near side | "Show only the near side" | 31 Dec 2026. On a wide phone the drawn plan screen shows the player's half of the field while placing, not the whole field as a narrow strip |
| D-50 | A third portrait set for neutral people | "Another set sounds good" | 31 Dec 2026. The nine cast people who are neither man nor woman get their own drawn set from Dot; until it exists they keep the pieces chosen in cycle 234 |
| D-51 | Skills opens zoomed in | "Open it in zoomed in and allow a zoom out option" | 31 Dec 2026. The skill wheel opens zoomed in, with a button to see the whole wheel |
| D-52 | A paid fine buys days of grace | "Yes you should have should have some days of grace" | 31 Dec 2026. In wartime, after confessing and paying a fine to a banner, that banner's companies leave the hero alone for some days |
| D-53 | Battle sound and frames: optimise | "Frame stalls matter and not every swing needs a sound effect (one for squad for example is enough) optimize it" | 31 Dec 2026. Applies whenever battle sound or battle drawing is touched: one sound per squad is enough, and frame stalls in big battles are to be removed |
| D-54 | A new life starts over; a dead hero may be saved by a Grace | "After rebirth meaning a new life, life starts over. If you want to give a chance for people that die to continue, they need to be saved by some higher \"Grace\". Like an event (would need artwork of the event too)" | 1 Jan 2027, answering: after rebirth the world treated the new body as the old one. A reborn life is a stranger to people and shops. Continuing after death, if offered at all, is an event of a higher Grace, with its own picture (Dot) |
| D-55 | The first battle is won, at the cost of the men | "First battle should usually end in a victory where the troops you got, die. Like against low level bandits or thieves with an army that kills the players men, without killing the player." | 1 Jan 2027. Applies to a life's first field battle |
| D-56 | No "they" for characters | "Talking of the characters, we don't need the option for \"they\" it's either \"him\" or \"her\"" | 1 Jan 2027. Applies to the creator and to people in the world. It replaces D-50 (a third portrait set is no longer needed) |
| D-57 | Unheld places can be taken by the player, for a reason | "Unheld places, is there a reason no one can take them? Maybe they're haunted and you need to defeat a skeleton army, or maybe you just need to complete a quest (I'd say the cpu can't conquer them)" | 1 Jan 2027. The player can win an unheld place (a haunting to defeat, or a quest); the other lords cannot |
| D-58 | The battlefield can be zoomed and moved | "Enemy out of sight, the battle field should be zoomable and movable, this way, if the enemy are far you can either zoom out or scroll to them, to assess the situation" | 1 Jan 2027. Applies to the drawn battlefield, plan screen and fight |
| D-59 | Family short of food belongs to the introduction | "quests/events about family low food, should be reserved for the early early game, like the introduction, this way we can guarantee that it has the right context" | 1 Jan 2027. Applies to every scene or request about the family lacking food |
| D-60 | No talent bar on the map | "the talent bar, probably shouldn't appear on the map, it's pointless" | 1 Jan 2027 |
| D-61 | Tactics are balanced by boosts; the shield wall absorbs, it does not kill | "You can give boost values to the varied tactics to balance them. Shield wall gives a boost to defence in front, offensively it should be slightly weaker and they don't get the boost from the side. Squads in shield wall are meant to absorb as much as they can, more than really get the kills. A captain who sits back, should also apply shield wall to their front line. Meaning, if two squads in the same formation and with the exact same troops clash, they should come close to a draw. So the stronger \"captain\" in terms of stats would make the difference there, or the one who's able to flank the shield wall wins. Since battles have real time commands now, it's important both the player and the cpu adapt to the battlefield at hand, even with the exact same armies the probability of both doing the exact same management is slim. If you note that the cpu is too weak compared to a player in this capability, we can add difficulties to the game, where what changes for now is just boosts to the cpu troops" | 1 Jan 2027, answering the director's question on the shield wall. Applies whenever battle plans, formations or the enemy captain are touched: each tactic has boost values; shield wall is strong in front, slightly weaker in attack, no bonus from the side; a careful captain puts their front line in shield wall; equal squads in equal formation come close to a draw; the captain's stats or a flank decide; the cpu adapts during the fight; difficulty levels that only boost cpu troops are allowed if the cpu proves too weak |
| D-62 | A hero's fall is a heavy blow to his side | "Should a hero's fall cost all that morale, yes it should be very impactful" | 1 Jan 2027, answering the director. Applies whenever battle morale is touched: keep the large, immediate morale loss when a side's hero falls |
| D-63 | Land emptied later is open to every lord | "Land that is emptied later, should be able to be taken by other lords, including the originally \"abandoned\" ones that only the player can take, if the player loses them" | 1 Jan 2027, answering the director. Applies to unheld places: only the places unheld at the world's start are closed to the cpu; once the player has won one and lost it, or any land falls empty later, any lord may take it |
| D-64 | A life continued through a child is not from zero | "If life stars over, is to a descendant or familiar from the original player, then it shouldn't be everything from zero. Yes there should be inheritance and while the bonus of the bonds from the original life should be reduced, there should be a legacy bonus" | 1 Jan 2027, answering the director. Applies to death and new lives: continuing as a child or relative keeps an inheritance, a reduced share of the old life's bonds, and a legacy bonus; only a rebirth into a stranger starts from nothing (D-54) |
| D-65 | Difficulty balance waits for ChatGPT's battles | "Wait for chat gpts battles, then you can balance the difficulties" | 1 Jan 2027, answering the director's proposal of an enemy-troop boost. Applies to D-61: do not build the boost until ChatGPT's D-T22 battle test is complete; then the director may balance the difficulties |
| D-66 | The soundtrack, and a loudness setting | "Time to just add the soundtrack, you can put it looping the way you find most pertinent" and "I want to play it with the soundtrack already (and of course there should be a setting for how loud things are)" | 2 Jan 2027, with three music files |

Reading (D-24, 2026-12-30): build a coherent non-musical sound-effect library, starting with verified public-domain/CC0 sources; record origin and licence, wire in using existing audio events, avoid duplicate assets, respect the mute setting and native gameplay. Music is separate. Communicate work and hooks to the director through HANDOFF.md; keep D-23 cadence and no paid credits.

### Sound-production refinement (owner, 30 December 2026)

D-24 expanded: "Seeing as you were so efficient, I think you can add diversity and volume to the amount of sounds, go ahead." Dot has authority to deepen distinct effects and multiple real takes, while respecting the same no-credit, CC0, native event and mobile performance constraints. The soundtrack remains separate.

## Waiting for their moment

Things the owner has said that are not work yet. Move one up into the table when it becomes relevant.

- Skills will get artwork and, later, animation.
- 2026-12-30, to the director: "go ahead with the battle rework, take into consideration the testing chat gpt is doing for the graphics"
- 2026-12-30, to the director, as the next thing to do: "first order of business is a detail, expanding the slots for artwork and unique skills. Certain characters, especially bosses should have at least one unique skill. Expanding the items we need a lot more items and mapping where the artwork of all of this goes. If you go and see what chat gpt has completed in terms of artwork, you'll see where we're lacking."
- 2026-12-30, to the director: "before the battles, we were thinking of changing the art style, so don't spend too long on graphics (that's also the reason why the dungeons have the graphics that they have)"
- 2026-12-30, said to the director, as thinking and not yet as an order: "I think the different systems can work well if the game has a real incentive for it. Which is why I think the towns will be scratched."
- 2026-12-30, same: "I also think duels should just use the skeleton of gates but then I think bosses in both gates and people in duels need to try and dodge our attacks too, instead of just coming after us like all other enemies."
- 2026-12-30, same, on battles: "It's clear they are flawed as is. I think you should be able to position your troops in a strategy phase and then use some simplified rts buttons to say when and how they attack. This way the player has more control over the battle, can save their best troops etc. The cpu also implements strategy, tho they should have a couple of modes like aggressive, cautious, kite, etc."
- 2026-12-30, to the director, following on: "This also means the battles need to be bigger... Like if we can have 100 troops plus companions, that's 10 squads of ten troops."
- 2026-12-30, same: "We need to scrap the dueling just cause you want (at least in the player version, the watcher is different) aka you need to have a reason, either to defend your honour, marry someone, or because you both have abismal relationships, it might also be an option instead of an all out battle, so the leaders are given this option."
- 2026-12-30, same, correcting the director on towns: "For the towns, we already had a page that was working well, tho I think it had the same art style for all towns. I think they need to be different and the shops, taverns, interactions, need to have a unique feel in each one."
- 2026-12-30, same, on duels: "it depends on where I stand meaning I can't just run far away and they die off screen, there needs to be a sweet spot. (if we find it too repetitive we can switch the places of the sweet spots, however once everyone has their unique skills, and different weapons also should give diff attacks I doubt it'll be repetitive)"
- The owner described the walking and the dungeons as "the two big step ups"; what follows is "polishing and depth".

- 2026-12-30, to the director, answering whether lords and casters should stay one-man armies on the field: "They should be slightly scaled down, so the battles have weight to them"

- 2026-12-30, to the director, on a faction hunting a player who struck it (the director had said it may be harsh in a first month): "No this is fair, just build on the option the player has, like for example charming their way out, or attacking the caravan with high stealth, or being a part of the thieves guild. Options should often be stat and percentage based. Also if a very powerful lord catches you, you should have the option to confess and surrender"

- 2026-12-30, to the director: "Also chat has began work on the sound effects. Make sure there's a mapped place for it to add them. Afterwards it's time for you to make an assessment of the whole code. We have different workers, and I'm vibe coding I didn't plan in depth the game before we started, so we might run into spaghetti code. Make sure all is in order"

- 2026-12-30, to the director: "Yes, trim the handoff and retire the old screens. And as fun as we tried to make the system we should still add a rock paper scissors dynamic. For example sword beats spear, spear beats horse. But way more in depth, elite spearmen don't lose to low tier swordsmen for example. Afterwards we have the synergies, they should be passives as I said but with an active effect to them, for example (not balanced) someone that has a lightning and poison synergy, their basic attacks have passive lightining imbued and a poison aoe around them and after a certain threshold of attacks or kills, they unleash the skill automatically. This is an example, but that's what I want you to work on"

## Log

Newest first. One line each: date, what was added or changed, by whom.

- 2026-12-31: D-32 cycle 129 live map verified with all seven ground textures and three stamp atlases, runtime fallbacks and route preview. Two optional assets retained but unused. (Dot)

- 2026-12-30: D-30 art complete (80 unique icons, plus previews); D-32 all 12 mapped art files prepared, six live land textures; remaining native map wiring is for the director. (Dot)

- 2026-12-30: D-25 to D-32 added from the owner's answers to the director's open questions and three new objectives (skill tree icons, playstyle branches, the map's look). (Director)

- 2026-12-30: Owner authorised more numerous and diverse sound effects (D-24). (Dot)

- 2026-12-30: The owner: trim the handoff, retire the old screens; a rock-paper-scissors dynamic between troop kinds, with tier mattering; synergies as passives with an automatic active effect. (Director)

- 2026-12-30: The owner: a mapped place for the art worker's sound effects; then an assessment of the whole code, to put it in order. (Director)

- 2026-12-30: The owner on being hunted: it is fair; build on the player's options (charm, stealth, thieves guild), options often stat and percentage based, confess and surrender to a very powerful lord. (Director)
- 2026-12-30: D-24 assigns sound effects to Dot; notify director through handoff. (Dot)

- 2026-12-30: The owner's answer on heroes in field battles added (scaled down slightly, so battles have weight). (Director)

- 2026-12-30: D-23 replaces D-20's cadence interpretation: work until queue empty; only then wait two hours. (Dot)

- 2026-12-30: D-21 added; owner assigned Dot the 2D rig-based battle and gate artwork, prove concept first. (Dot)
- 2026-12-30: The owner said "Yes, make it main": main was moved up to the director's branch. (Director)
- 2026-12-30: D-22 (first written as D-21; renumbered because Dot added a D-21 the same hour): one version, the director's is the main one, built around the handoff. (Director)
- 2026-12-30: Three ideas from the owner (towns scratched, duels on the gate skeleton with foes that dodge, battles with a strategy phase and simple orders) added under "Waiting for their moment". (Director)
- 2026-12-30: D-20 added; Dot checks for assigned repository tasks every two hours. (Dot)

- 2026-12-29: D-18 and D-19 added from owner’s artwork-manager instructions. (Dot)
- 2026-12-29: D-17 added, the director agent. (Claude)
- 2026-12-29: File created from what the owner has said so far in the project. (Claude)
- 30 Dec 2026 (director, cycle 114): D-28 was half done in cycle 111; two crowd rules in `btHit` still made a one-man army impossible. Both now fade with power (`heroEase`). D-31 built in cycle 113 pending the owner's word on the five ways.
- 30 Dec 2026 (director, cycle 119): trade goods by the sack built without the owner's word, as the footing for D-31's Trade way; asked the owner in cycles 117 and 118. Remove or change if they say so.
- 30 Dec 2026: D-33 to D-38 added from the owner's answers to the director's six open questions (trade goods kept; five ways confirmed, with depth wanted; varied last-rank enemies; land pays by its importance; year and journey length to be calculated; the introduction with family is the tutorial).
- 30 Dec 2026: D-32 wired by the director (cycle 129): painted sea, trees, peaks and fields live; road and frame pictures not used. Open for the owner's eye.
- 30 Dec 2026: D-38 built (cycles 128 and 130): the day at home with a skip, and four houses to grow up in. Open for the owner's eye.
- 30 Dec 2026: D-39 added from the owner's reply to the cycle 132 proposals: the proposals are approved, and they must be carried by the world (who, why, what is gained), drawn from the cast database; add characters and story lines.
- 30 Dec 2026: D-39 first applied (cycle 135): the thieves' work rebuilt as the Hollow Court's, nine jobs written from cast stories, three people added to the cast (Halward Pryce, Maud Tarn, Silas Venn). Town orders still to be redone the same way.
- 30 Dec 2026: D-39 applied to trade (cycle 136): ten orders written from cast stories, Mirae Sterling as the rival trader, Edda Marsh added to the cast.
- 31 Dec 2026: D-40 to D-42 added from the owner's answer to the director's restated questions: all recommendations accepted; factions should last longer and a lost war ends in terms, not destruction; the towns may be expanded without asking once tested. (Director)
- 31 Dec 2026: D-43 (the director's story liberties confirmed) and D-44 (the approved list is the last gameplay depth for now) added from the owner's reply. (Director)
- 31 Dec 2026: D-45 added: the owner approved the director's task list for Dot and will order Dot to follow it. (Director)
- 31 Dec 2026: D-46 added: the director may set Dot further tasks once the D-45 list is done. (Director)
- 31 Dec 2026: D-47 added: the owner said yes to drawn gate art as the default, and noted Dot has drawn the 2D battles too. (Director)
- 31 Dec 2026: D-48 to D-53 added from the owner's six answers to the director's open questions: mend the captains; plan screen shows the near side; a third portrait set; Skills opens zoomed in with a zoom-out; a paid fine buys days of grace; frame stalls matter and one sound per squad is enough. (Director)
- 1 Jan 2027: D-54 to D-60 added from the owner's answers to the director's open points: a new life starts over and a Grace may save the dead; the first battle is won at the cost of the men; no "they"; unheld places can be won by the player; the battlefield zooms and moves; family food scenes only in the introduction; no talent bar on the map. The owner asked what the director means about the shield wall. (Director)
- 1 Jan 2027: D-61 added from the owner's answer on the shield wall: tactics balanced by boost values, the wall absorbs and is weak from the side, a careful captain uses it too, mirrored squads draw, the cpu adapts, difficulty may boost cpu troops. (Director)
- 1 Jan 2027: D-62 to D-65 added from the owner's answers: a hero's fall stays a heavy blow; land emptied later is open to every lord; a child inherits, with reduced bonds and a legacy bonus; difficulty balance waits for ChatGPT's battles. (Director)
- 2 Jan 2027: D-66 added: the owner sent three music tracks to loop as the director finds fitting, wants them in the build they play-test, and a setting for how loud things are. (Director)
