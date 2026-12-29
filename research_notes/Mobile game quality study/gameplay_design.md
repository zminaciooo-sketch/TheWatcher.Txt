# Gameplay design and game feel for a Mount & Blade-style mobile campaign RPG

> **Read this first — evidence quality.** In this session every direct page fetch failed (the sandbox blocks most hosts: rpgcodex.net, tomsguide.com, nintendo.co.uk, gamedeveloper.com, designer-notes.com, battlebrothersgame.com, moddb.com, medium.com, en.wikipedia.org). All findings below therefore come from **web-search result summaries and snippets**, not from reading the full pages. Quotes are as the search tool returned them and should be re-checked against the linked page before being quoted in a final report. Where a claim rests on forum/user opinion or a low-quality page, it is labelled. Nothing here was measured or tested on the game itself. Design recommendations are in "Inferences" and are my reasoning, not sourced fact.

## 1. Why Mount & Blade (Warband / Bannerlord) is compelling, where it is weak, and how mods/successors responded

### Takeaway
The appeal is consistently described as an ascension loop (nobody → warband → lord) with strong early/mid-game risk-reward, carried by battles and sieges; the consistently cited weaknesses are a late game that loses personal stakes and becomes repetitive map-painting, shallow diplomacy/relationships, and faction snowballing. Successors answered with scripted late-game crises and explicit goal systems (Battle Brothers) and rebellions (Bannerlord).

### Cited Findings
- A Medium essay on Warband argues that "nothing it does is spectacular, everything it does is good, or good enough", and that what matters is that the mechanics leave room for the goal the player has in mind (player opinion essay, author "dmaspak"; date not retrieved). — [Medium](https://medium.com/@dmaspak/mount-and-blade-warband-should-be-bad-but-is-actually-pretty-good-303e1dacd948)
- An auto-generated aggregate of Bannerlord Steam reviews reports praise for "early and mid-game pacing, risk-reward balance, and addictive gameplay loop", and complaints of "no depth in relationships, kingdom management, or political intrigue, making late-game tedious"; diplomacy is described as "superficial, repetitive, and lacking meaningful impact"; "repetitive gameplay; constant wars; boring late game" (low-authority aggregator of user reviews). — [Vaporlens: Bannerlord](https://vaporlens.app/app/261550/mount_blade_ii_bannerlord)
- A Tom's Guide opinion piece calls the mid-game grind of skirmishes and caravan money a slog and says that things spiral into a chore as you scale up; it says the late game relies on player-driven fun rather than offering meaningful late-game structure. — [Tom's Guide](https://www.tomsguide.com/opinion/i-hate-to-say-it-but-bannerlord-hasnt-fulfilled-its-potential-not-even-close)
- Steam forum posters describe the usual endgame goal of controlling the whole map as "a huge exercise in tedium", and note that it is "easier to conquer cities than to convince someone to join you" (user opinion). — [Steam discussion](https://steamcommunity.com/app/261550/discussions/0/4414173228276276107); [Steam discussion](https://steamcommunity.com/app/261550/discussions/0/3057365873445613410)
- Sieges are the most consistently praised part of Bannerlord in the reviews surfaced: "much improved over the original game, with a great deal of carnage & chaos". A 2020 early-access piece complained of sieges running at 10 fps or less. — [GameBanshee review](https://www.gamebanshee.com/9k6hr); [The Register, May 2020](https://www.theregister.com/2020/05/01/mount_and_blade_2_bannerlord/)
- Players cite a hassle restocking troops late in the game because there is no good way to train recruits (user review). — [Steam user review](https://steamcommunity.com/id/s_h_u_r_u_e_l/recommended/261550)
- A Nexus Mods post states that Bannerlord beta 1.5.6 "just added a rebellion system to help stop snowballing"; a 2020 forum thread says patches "addressed some of the snowballing, although it's still present" (both user-posted, not patch notes). — [Nexus Mods](https://www.nexusmods.com/mountandblade2bannerlord/mods/1130/); [Steam discussion](https://steamcommunity.com/app/261550/discussions/0/2264689848033111449)
- A Bannerlord Diplomacy mod exists with a "war exhaustion" system (only evidence found is a 2023 crash report mentioning that code). — [Steam Workshop discussion](https://steamcommunity.com/workshop/filedetails/discussion/2881380744/3767859894285855698)
- PC Gamer covered a Bannerlord mod that removes the tutorial and main quests so players go "straight to the sandbox", while warning it is not recommended for new players. — [PC Gamer](https://www.pcgamer.com/au/mount-blade-2-bannerlord-just-let-me-play/)
- Battle Brothers (PC Gamer's "turn-based Mount & Blade meets XCOM") answers the late-game question with mandatory late-game crises: per Dev Blog #92, the player chooses random (default), noble war, greenskin invasion or undead rising; a crisis "is not optional", and it "only begins after some time into your campaign, allowing you to build up your company to a respectable level first". — [Battle Brothers Dev Blog #92](https://battlebrothersgame.com/?p=18285); [PC Gamer](https://www.pcgamer.com/uk/battle-brothers-is-turn-based-mount-blade-meets-xcom/)
- Battle Brothers Dev Blog #95 moved contracts to be "based more on what is actually happening around settlements and less on artificially spawning things for you to fight". — [Battle Brothers Dev Blog #95](https://battlebrothersgame.com/dev-blog-95-contract-changes/)

### Inferences
- The Watched World already has the things M&B is criticised for lacking (bonds, rivals, written scenes, gods, Tower, gates). The lesson is to make those systems carry the late game, since the sources agree the conquest loop alone goes stale.
- A Battle Brothers-style world crisis that arrives after the player's company is established is the best-evidenced fix for a flat late game. The game's gods/gates/Tower fiction would suit one.
- Anti-snowball tools named in the sources: rebellions in over-extended realms, and war exhaustion. Both act on factions, which avoids scaling enemies to the player.
- "Easier to conquer than to persuade" is a warning for lord-relation design: persuasion and defection need to be a competitive path, with visible odds.
- Late-game troop replenishment is a known pain point. Garrisoning/training in fiefs (not yet built) would address it directly.

### Gaps
- I could not read the RPG Codex long-form critique ("A Long Hard Look at Mount & Blade", [link](https://rpgcodex.net/content.php?id=188)) — host blocked. It is likely old (Warband era).
- No TaleWorlds developer blog or official patch notes on snowballing were retrieved; the rebellion claim is user-posted.
- No sourced detail on how specific Warband mods (e.g. Diplomacy, Floris, Prophesy of Pendor) changed late-game play.
- No designer-authored analysis of the fight → loot → upgrade → fief loop was found; the loop description rests on reviews and player opinion.

## 2. Mobile and adjacent games in the genre: what players praise and criticise

### Takeaway
The only direct mobile Mount & Blade-like with evidence found is Steel And Flesh 2, praised for delivering the formula at all and criticised for slow, wonky melee controls, poor graphics and performance on weak phones. Adjacent titles show the same pattern: the loop is loved, late-game repetition is the standard complaint, and control scheme decides whether a port works.

### Cited Findings
- Steel And Flesh 2: New Lands is rated about 4.2 on both iOS and Android per a third-party review, which scores it 3.5/5. — [m-s-y.com review](https://m-s-y.com/en/app/review/steel-and-flesh-2/)
- Steel And Flesh 2 user reviews: "a great port of Mount & Blade to mobile"; "the graphics is poor, but the idea of the game is great like Mount and Blade"; "the combat is pretty slow and it's almost impossible to do close combat because of the wonky controls" (user reviews). — [App Store listing](https://apps.apple.com/app/id1492870835); [gamebrain.co](https://gamebrain.co/game/steel-and-flesh-2)
- A Russian-language user review says Steel And Flesh 2 lags on low-end phones. — [TapTap](https://www.taptap.io/app/179135)
- No mobile version of Battle Brothers was found; reviews cover PC, Xbox, PlayStation and Switch. The Switch port's main complaint is controls: the cursor is moved by joystick, and controls are "fiddly, from clicking on the map to giving battle commands". — [COGconnected Switch review](https://cogconnected.com/review/battle-brothers-switch-review/); [Pure Nintendo](https://purenintendo.com/review-battle-brothers-nintendo-switch/)
- Total War: MEDIEVAL II (Feral Interactive, iOS/Android, 2022, $14.99): TouchArcade called it a must-play strategy game for iOS; the reviewer enjoyed it more on iPad than iPhone. Feral built "a brand-new user interface and enhanced touch controls". — [TouchArcade review, Apr 2022](https://toucharcade.com/2022/04/12/medieval-2-total-war-mobile-review-iphone-ipad-pro-android-kingdoms-expansion-multiplayer-controls-icloud-sync/); [App Store listing](https://apps.apple.com/app/id1477203766)
- Gaming Bible found the Medieval II mobile UI, though overhauled after feedback on the Rome port, "cluttered and frustrating as well as intuitive". — [Gaming Bible](https://www.gamingbible.co.uk/features/total-war-medieval-ii-is-now-on-mobile-20220413)
- Medieval II mobile update 1.3 added end-turn speed improvements. — [TouchArcade](https://toucharcade.com/?p=293902)
- Wartales (Shiro Games; M&B-style overworld, turn-based combat): PC Gamer says it "isn't as strange as Kenshi or as spectacular as Mount & Blade" but praises party attachment, and notes it can "move frustratingly slowly". Grimdark Magazine notes "slight tedium regarding late-game combat". An aggregate of user reviews says grinding is "tedious and repetitive, especially in the mid to late game". NME's subtitle is "Embrace the grind". Softpedia scored it 8.5. — [PC Gamer](https://www.pcgamer.com/wartales-review-the-mercenary-life-isnt-flashy-but-it-is-rewarding); [Grimdark Magazine](https://www.grimdarkmagazine.com/review-wartales/); [gamebrain.co](https://gamebrain.co/game/wartales); [NME](https://www.nme.com/games/wartales); [Softpedia](https://www.softpedia.com/reviews/games/pc/wartales-review-537181.shtml)
- Bad North (Plausible Concept): PC Gamer calls it "incredibly easy to pick up"; units are capped at four at once and there is no scrolling — everything fits on a single screen. A dissenting review says the simplicity can make the best strategy feel restrictive and reduce replayability. — [PC Gamer](https://pcgamer.com/bad-north-is-easy-to-pick-up-but-its-a-fiendish-strategy-game); [PCGamesN](https://pcgamesn.com/bad-north/strategy); [Save or Quit](https://saveorquit.com/?p=44451)
- Kenshi: user feedback reports frustration with lack of in-game guidance and a weak tutorial, pushing players to wikis (aggregator of user reviews). — [Vaporlens: Kenshi](https://vaporlens.app/app/233860/kenshi.md)

### Inferences
- The clearest gap in the mobile market is a M&B-like whose battles are designed for touch. Steel And Flesh 2's weakest point is first-person melee on a touchscreen; The Watched World's orders-only battles avoid that problem by design.
- Reviewers preferring iPad for Medieval II, and the "cluttered" UI complaint, suggest designing for the phone first and for fewer, larger controls.
- Late-game combat that "goes on for a while" (Wartales) is a repeated complaint; the 40–90 second battle target is a real advantage worth protecting as armies grow.
- Low-end performance is called out in reviews for this genre on mobile, so a performance budget on cheap Android phones matters.

### Gaps
- No review evidence gathered for Sands of Salzaar, Vagrus, Northgard mobile, Rusted Warfare, Kingdom (Raw Fury), Pirates Outlaws, or Bannerlord-inspired mobile titles other than Steel And Flesh 2. The one Sands of Salzaar/Wartales search returned only Wartales.
- No Pocket Tactics or Pocket Gamer review of a M&B-like was retrieved. No major-critic review of Steel And Flesh 2 was found.
- Store ratings for Steel And Flesh 2 are second-hand (via m-s-y.com), not read from the stores.

## 3. Mobile session design

### Takeaway
I found little authoritative, premium-specific evidence. What exists says: typical mobile sessions are short (around 4–5 minutes for casual games), a player should be able to make progress and exit in about two minutes, and frequent autosave is the baseline expectation.

### Cited Findings
- GameAnalytics reports typical session length for casual mobile games of about 4–5 minutes, and advises testing against your own retention data. — [GameAnalytics](https://gameanalytics.com/?p=21737)
- Udonis repeats an average mobile session length of 4–5 minutes (secondary source). — [Udonis](https://www.blog.udonis.co/mobile-marketing/mobile-games/session-length)
- A design essay suggests a player should be able to "start up your game, play a round, make some progress, and exit in about two minutes". — [Medium: Designing Session Length](https://medium.com/strike-the-pixels/designing-session-length-29ff15ac556)
- Google's Android Game Trials documentation recommends regular autosave or frequent checkpoints to reduce lost progress. — [Android Developers](https://developer.android.com/games/distribute/game-trials)
- A blog argues save-anywhere is strictly better for short sessions, with autosave acceptable if triggers are frequent enough (opinion, about PC/console). — [Two Average Gamers](https://www.twoaveragegamers.com/single-player-games-20-minute-save-points/)
- Streams Charts notes session length varies: the same players play long bursts some days and brief check-ins on others. — [Streams Charts](https://streamscharts.com/news/mobile-gamings-flexibility)
- Battle Brothers' Ambitions (Dev Blog #89) are "mid-term milestones for you to work towards"; completing one raises the men's mood, boosts renown and often gives unique rewards not otherwise attainable. — [Dev Blog #89: Ambitions](https://www.moddb.com/news/dev-blog-89-ambitions)

### Inferences
- The campaign's "time passes only while moving" rule already makes the game interruption-safe on the map. The remaining risk is battles: a 40–90 second battle should autosave before it and survive the app being backgrounded mid-fight.
- One trip-plus-one-battle is a natural 2–5 minute unit, matching the session figures above. Each such unit should end with a visible gain (loot, XP, a promotion ready, a relation change).
- A three-tier goal structure fits: short (this trip/this fight), medium (a player-chosen ambition, as in Battle Brothers), long (fief, kingdom, Tower, world crisis).
- On resume, a short "where you were" recap would help, since sessions may be days apart. This is my suggestion; I found no source on it.

### Gaps
- No session-length data specific to premium offline strategy/RPG games on mobile. The 4–5 minute figures are for casual, mostly free-to-play games and may understate premium RPG sessions.
- Nothing found from Feral Interactive or other premium port studios on session or save design.
- No sourced guidance on reward pacing intervals for premium games.

## 4. Progression and economy balance principles

### Takeaway
The transferable principles found are Sid Meier's "interesting decisions" (trade-offs, situational choices, and that something fun once is not fun ten times), Soren Johnson's "a cost for every action", and Battle Brothers' practice of scaling opposition by company strength while tying contracts to world state. I found no published numeric rules of thumb for income curves or upkeep.

### Cited Findings
- Sid Meier's "a good game is a series of interesting choices" dates from GDC 1989 and was the subject of his GDC 2012 talk "Interesting Decisions" (older source). — [Game Developer: GDC 2012](https://gamedeveloper.com/design/gdc-2012-sid-meier-on-how-to-see-games-as-sets-of-interesting-decisions); [GDC Vault](https://gdcvault.com/play/1016165/contactUs)
- Notes on the 2012 talk list characteristics of interesting decisions including trade-offs and situational decisions (dependent on the current situation). — [Notes on Sid Meier's Interesting Decisions](https://dandylyons.github.io/notes/Clippings/Sid-Meier's-Interesting-Decisions)
- Meier: "something that's interesting you do once doesn't mean it's something interesting to do ten times." — [Game Developer: GDC 2012](https://gamedeveloper.com/design/gdc-2012-sid-meier-on-how-to-see-games-as-sets-of-interesting-decisions)
- Soren Johnson's Game Developer column (Oct 2008; older source) lists Sid Meier's rules, including "Double it or Cut it by Half" (the rule name is from a gist quoting the column — second-hand). — [Game Developer: Sid Meier's Key Design Lessons](https://www.gamedeveloper.com/game-platforms/analysis-sid-meier-s-key-design-lessons); [GitHub gist](https://Gist.github.com/McFunkypants/87f07ac5e8affad34391)
- Johnson's GDC 2022 Old World postmortem ("My Elephant in the Room") had as its theme "the necessity of trade-offs — a cost for every action". — [Game Developer press release](https://www.gamedeveloper.com/press-release/soren-johnson-delivers-my-elephant-in-the-room-an-old-world-postmortem-at-gdc-2022); [Designer Notes](https://www.designer-notes.com/category/mohawk/)
- Johnson wrote an Old World Designer Notes #11 post on how the game ends; forum readers disagree on whether Old World's ambition and double victories avoid snowballing (user opinions on both sides). — [CivFanatics thread](https://forums.civfanatics.com/threads/old-world-designer-notes-11-soren-johnson-on-the-game-end.673707/post-16169691)
- Battle Brothers players report contract difficulty scales with the number of mercenaries and their average level, but not gear (player observation, not confirmed by the developer). — [GOG forum](https://www.gog.com/forum/general/how_hard_is_battle_brothers)
- A Battle Brothers player complains the game is "massively underestimating my party's strength while rewarding me just as much based on renown" (user opinion). — [Steam discussion](https://steamcommunity.com/app/365360/discussions/0/2959418287751445937/?l=danish)
- The Battle Brothers "Hardened" mod replaces vanilla scaling with contracts 1% harder per 12.5 renown, capped at 1000%. — [GitHub: darxo/hardened](https://github.com/darxo/hardened)
- Battle Brothers Dev Blog #105: refugees during a late-game crisis strain local economies. — [GameBanshee: Dev Blog #105](https://www.gamebanshee.com/k4hp6)

### Inferences
- "Double it or cut it by half" is the right method for a first-pass balance: change suspect values by large factors to find which ones matter, then refine.
- Wages and food are the upkeep sink that keeps a big company from being free. Following Johnson's trade-off principle, a larger company should cost something beyond gold (speed, food, morale strain), so army size stays a decision.
- Scaling opposition by something the player sees and earns (renown, as Battle Brothers does) reads as the world reacting, where hidden level-scaling reads as rubber-banding. The Battle Brothers complaint above shows the failure mode: scaling by headcount and level but not gear lets strength and reward drift apart.
- Meier's "once vs ten times" line applies to bandit fights, village recruiting and sieges: add auto-resolve or delegation for encounters the player has clearly outgrown.
- Trade goods (not yet built) would give an early-game income path that does not depend on winning fights; Bannerlord's caravan money is mentioned as a mid-game income source but one reviewer called that phase a slog.

### Gaps
- No published numbers found for early-game income curves, upkeep ratios or XP curves in M&B, Battle Brothers or similar.
- The quote "given the opportunity, players will optimize the fun out of a game" could not be confirmed to a source in this session; do not attribute it without checking.
- Nothing retrieved from Jon Shafer, Schell's *The Art of Game Design* or Sylvester's *Designing Games* on economy balance.
- Johnson's Designer Notes #11 text itself was not read (host blocked).

## 5. Real-time-with-orders battles on small screens

### Takeaway
The best-evidenced model is Bad North: readability as the top value, a hidden simulation, a tiny unit cap (four) and a whole battle on one screen. Total War supplies the morale model that makes short battles decisive: grind morale down, then deliver a shock (flank/rear charge) that routs a unit and cascades to its neighbours.

### Cited Findings
- Plausible Concept (Nintendo UK interview, April 2018): "The core value behind the art of Bad North is readability: the strategic elements of the game are driven by a dynamic simulation which, crucially, is hidden away from the player." Also: "It's also really important that the sound design complements and enhances the readability of the game." — [Nintendo UK interview](https://www.nintendo.co.uk/News/2018/April/Interview-Taking-on-hordes-of-invading-Vikings-in-Bad-North-1368315.html)
- Bad North co-developer Richard Meredith says balancing a minimalist approach with RTS tropes makes the game more inclusive; units are designed to move more like people than perfectly precise RTS units. — [PocketGamer.biz interview](https://www.pocketgamer.biz/interview/68638/indie-spotlight-plausible-concept-on-bad-north/)
- Bad North caps the player at four units and has no scrolling; every ally, enemy, building and chokepoint is on one screen. — [PCGamesN](https://pcgamesn.com/bad-north/strategy)
- Historian Bret Devereaux's analysis of Total War (July 2022): the aim is to "inflict losses to grind down enemy morale on all of their units and then use one or more of these 'shocks' to 'spike' that morale negative to rout the unit". — [ACOUP](https://acoup.blog/2022/07/01/collections-total-generalship-commanding-pre-modern-armies-part-iiic-morale-and-cohesion/)
- Medieval: Total War modifiers per a fan wiki (old game; values may not apply to later titles): charged in flank or rear = −4 morale; both flanks, or a flank and the rear, covered by friends = +4. — [totalwar.org wiki](https://forums.totalwar.org/wiki/index.php/MTW_Morale)
- Total War: Three Kingdoms: flanking is "a key tactic in reducing a unit's morale and forcing it to rout"; a routing unit applies an area morale penalty to nearby friends, so one rout can collapse an army. — [Total War wiki (fandom)](https://totalwar.fandom.com/wiki/Battle_(Total_War:_Three_Kingdoms)); [gameplay.tips guide](https://gameplay.tips/guides/4225-total-war-three-kingdoms.html)
- A forum poster complains Total War "handles feedback to the player about morale on the battlefield poorly" (user opinion). — [Sins of a Solar Empire forum](https://forums.sinsofasolarempire2.com/337570)

### Inferences
- Short battles feel tactical when the player makes two or three decisions that visibly change the outcome. The Total War model gives a recipe: the line fight wears morale down; the player's flank or charge order is the shock; the rout cascade is the payoff. Timing that one order is the decisive moment.
- Morale state must be shown on the field (wavering banners, units edging back, a sound cue), given the complaint that Total War communicates it poorly and Bad North's point that sound should carry readability.
- Keep player-commanded groups few (Bad North uses four). Infantry, archers, cavalry and a reserve would fit one thumb and one screen.
- Fit the whole battlefield on one screen where possible, with no camera work required.
- Flank/rear morale bonuses and penalties are a cheap, legible way to make "flank" and "hold" orders matter.

### Gaps
- No sources found on Totally Accurate Battle Simulator, Ultimate General, Kingdom Wars, or the Mount & Blade order system's design.
- No evidence gathered on speed controls or pause in mobile real-time battles (the Medieval II mobile results did not cover it).
- No designer source for spear > cavalry > archer counter design; the counter-triangle advice is unsourced here.
- No Creative Assembly primary source on morale design; findings are from a historian's analysis and fan wikis.

## 6. Game feel and juice

### Takeaway
The canonical sources are Swink's *Game Feel*, Jonasson and Purho's "Juice it or lose it" (2012) and Jan Willem Nijman's "The Art of Screenshake" (2013): layer many small feedback effects (particles, shake, sound, animation, hit pause, knockback, permanence) onto each action. All are over a decade old and action-game focused; Apple's guidance adds that haptics should be short, tied to discrete events, distinct per outcome and not overused.

### Cited Findings
- Steve Swink's *Game Feel: A Game Designer's Guide to Virtual Sensation* popularised the term and defines it as "real-time control of virtual objects in a simulated space"; later researchers note this is narrower than the broader idea of game feel (older source). — [Wikipedia: Game feel](https://Www.wikipedia.org/wiki/Game_feel); [arXiv survey 2011.09201](https://arxiv.org/pdf/2011.09201)
- "Juice it or lose it" (Martin Jonasson and Petri Purho, 2012; older source) takes a plain block-breaking game and adds layers of particles, screenshake, sound and animation to show how each changes the feel. — [Wikipedia: Game feel](https://Www.wikipedia.org/wiki/Game_feel); [gamejuice.pages.dev recap](https://gamejuice.pages.dev/articles/juice-it-or-lose-it-lessons)
- "The Art of Screenshake" (Jan Willem Nijman, Vlambeer, a year later; older source) shows a dull side-scrolling shooter improved by 30 small tweaks. — [Game Developer](https://gamedeveloper.com/design/vlambeer-co-founder-shares-advice-on-building-better-action-games)
- A developer's recreation of the talk lists the steps, including: animation, lower time-to-kill, higher rate of fire, bigger bullets, muzzle flash, faster bullets, permanence, camera lerp, screenshake, player knockback, hit pause, weapon recoil. — [DK Liao's recreation devlog](https://dkliao.itch.io/the-art-of-screenshake-recreation/devlog/451576/quick-breakdown-of-all-the-effects)
- A commenter on the talk warns the tweaks can be overdone: "there's a point where it becomes too much and is distracting" (user opinion). — [itch.io comment](https://itch.io/post/1671105)
- The arXiv survey says Swink's book and the Jonasson/Purho and Nijman talks remain the primary sources introducing game feel and juiciness. — [arXiv 2011.09201](https://arxiv.org/pdf/2011.09201)
- Apple Human Interface Guidelines: prefer short haptics that complement discrete events; long-running haptics can enhance gameplay but dilute meaning elsewhere; haptics should reinforce visual and audio feedback; do not reuse one pattern for different outcomes; overuse diminishes significance; pair with other channels because players may silence the device. — [Apple HIG: Playing haptics](https://developer.apple.com/design/human-interface-guidelines/playing-haptics.md); [Apple HIG: Feedback](https://developer.apple.com/design/human-interface-guidelines/feedback.md)
- Apple's game controls guidance: combine a touch button's press state with sound and haptics to strengthen feedback. — [Apple HIG: Game controls](https://developer.apple.com/design/human-interface-guidelines/game-controls.md)

### Inferences
- For a battle the player watches and directs, juice should go on the decisive events: a charge landing (brief hit pause, small shake, bass thump, haptic), a unit breaking (banner falls, distinct sound, a different haptic), a named character falling or scoring a kill.
- "Permanence" translates directly: leave bodies, dropped banners and arrows on the field so the result of the fight stays visible.
- Reserve the strongest effects for rare events so they stay meaningful, per both the overuse warning and Apple's guidance.
- On the map, apply the same idea at low intensity: a tap acknowledgement, a sound and small animation for entering a town, a coin sound and counter tick for income.
- Give shake and haptics an off switch; some players dislike both, and Apple notes devices may be silenced.

### Gaps
- "Hit pause" durations, shake magnitudes and similar numbers were not found in any retrieved source.
- I could not confirm that "sleep" or "bass" are named items in the Screenshake talk.
- No mobile-specific or strategy-specific game-feel source was found; the canon is action-game oriented and from 2008–2013. Publication year of Swink's book was not confirmed in this session.
- No Android haptics guidance was retrieved.

## 7. Emergent narrative and attachment to characters

### Takeaway
The cited designers treat the game as a story generator: RimWorld's storyteller picks events from a categorised pool using a few statistics about the current state; Crusader Kings 3's stress system turns personality into costs; Wildermyth alternates handcrafted and procedural layers and ties events to injuries, deaths and ageing.

### Cited Findings
- Tynan Sylvester's GDC 2017 talk "RimWorld: Contrarian, Ridiculous, and Impossible Game Design Methods" presents RimWorld as designed "not as a game, but as a story generator". — [Game Developer](https://gamedeveloper.com/design/video-how-i-rimworld-i-found-success-through-ridiculous-contrarian-design); [GDC Vault](https://gdcvault.com/play/1024686/-RimWorld-Contrarian-Ridiculous-and)
- Sylvester describes the AI Storyteller as an "algorithm that generates events from a categorized database, based on a few statistics about what's happening in the game". — [Game Developer: RimWorld and Dwarf Fortress](https://gamedeveloper.com/design/rimworld-dwarf-fortress-and-procedurally-generated-story-telling)
- A Hacker News summary of the talk says Sylvester describes apophenia — players ascribing narrative meaning to events — and builds simulation to support it (second-hand; not verified against the talk). — [HN Theater](https://yahnd.com/theater/r/youtube/VdqhHKjepiE/)
- Henrik Fåhraeus's GDC 2014 talk (older source) says Crusader Kings II was explicitly designed to encourage emergent storytelling; in a PCGamesN interview he said: "I should, in hindsight, have spent more time trying to develop the emergent narrative." — [GDC Vault](https://gdcvault.com/play/1020175/Emergent-Stories-in-Crusader-Kings); [PCGamesN](https://www.pcgamesn.com/crusader-kings-ii/how-crusader-kings-2-caught-paradox-by-surprise)
- CK3 Dev Diary #31: stress represents a character's mental well-being; Mental Breaks occur "when Stress overwhelms a character and compels them to do something — anything — to gain relief"; the goal is to make players "think twice about otherwise no-brainer decisions" rather than forbid actions. — [Paradox dev diary #31](https://admin-forum.paradoxplaza.com/forum/developer-diary/ck3-dev-diary-31-a-stressful-situation.1399764/page-2)
- PC Gamer called stress CK3's best feature. — [PC Gamer](https://pcgamer.com/crusader-kings-3s-best-feature-is-that-you-can-get-so-stressed-out-you-die)
- Wildermyth's Nate Austin wanted to surface emergent details from play without making the player do all the work; the team found tying story events to character deaths and injuries had effects they did not expect (via a forum repost of a Rock Paper Shotgun feature). — [RPG Codex repost](https://rpgcodex.net/forums/posts/7424836/)
- Wildermyth alternates handcrafted and procedural layers: a central narrative with beginning, middle and end, plus procedural events arising from combat and personality; heroes age, retire and can have children. — [Wikipedia: Wildermyth](https://wikipedia.com/wiki/Wildermyth); [The Fly interview](https://thefly.com/permalinks/entry.php/id3338389/GME;UBSFY;TCEHY;ATVI;TTWO;EA;GOOGL;GOOG;SONY;NTDOY;MSFT-Game-On-An-exclusive-talk-with-Wildermyth-studio-Worldwalker)
- Nate Austin gave a GDC 2022 Independent Games Summit session on attachment to generated characters (listing only; content not retrieved). — [GDC Vault](https://gdcvault.com/play/1027614/Independent-Games-Summit-Session-Getting)
- PC Gamer's Wartales review praises how attached players get to their party. — [PC Gamer](https://www.pcgamer.com/wartales-review-the-mercenary-life-isnt-flashy-but-it-is-rewarding)

### Inferences
- The Watched World's bonds, rivals and written scenes should trigger from what happened in play (who saved whom, who was wounded, who routed) so the text confirms a story the player already half-saw. That is the Wildermyth lesson.
- A simple storyteller layer could pace events: pick from a categorised pool weighted by current state (company strength, days since last setback, morale), as RimWorld does.
- CK3's stress idea maps onto morale and bonds: acting against a companion's nature should cost something, which makes character traits matter to decisions.
- Lasting marks (scars, titles earned, grudges, a remembered battle name) are cheap and keep characters distinct in a roster of soldiers.
- Named enemy lords who remember past encounters would extend this to rivals; long-term prisoners (not yet built) is where such history would accumulate.
- The Watcher spectator mode suits the "story generator" framing: the world should produce stories even without the player.

### Gaps
- No Battle Brothers source on character attachment (backgrounds, traits, permadeath) was retrieved, though Dev Blog #43 on its event system exists ([link](https://www.moddb.com/news/dev-blog-43-introducing-the-event-system), not read).
- The apophenia claim is second-hand. Austin's GDC talk content and the original Rock Paper Shotgun article were not read.
- No source directly links Fåhraeus's CK2 ideas to CK3's design.

## 8. Onboarding the first 10 minutes of a sandbox

### Takeaway
Evidence is thin and mostly negative: Bannerlord's and Kenshi's tutorials are criticised as confusing or absent, and veterans mod Bannerlord's tutorial and main quest out. The positive model found is Battle Brothers' Ambitions — player-chosen goals with real rewards that give direction without a fixed path.

### Cited Findings
- A Bannerlord preview called the tutorial too confusing to be useful — "there was no player direction" — and suggested "throwing yourself into the game's world will serve you far better than doing the tutorial". — [TechRaptor preview](https://Techraptor.net/gaming/previews/mount-and-blade-ii-bannerlord-preview)
- A Bannerlord mod removes the tutorial and main quests to go straight to the sandbox; PC Gamer warns it is not for new players. — [PC Gamer](https://www.pcgamer.com/au/mount-blade-2-bannerlord-just-let-me-play/)
- One review praises Bannerlord's singleplayer story as "a handy tutorial" for combat and kingdom systems; another defends that guidance exists via tutorial, tips and quests while it stays a sandbox. — [PC Gamer review](https://pcgamer.com/uk/mount-and-blade-2-bannerlord-was-worth-the-wait); [TheSixthAxis](https://www.thesixthaxis.com/?p=403112)
- Kenshi has "no objectives or goals to speak of; nowhere in this game will you find a quest log or an objective marker"; aggregated user feedback reports frustration with the lack of guidance. — [Scanlines Substack](https://scanlines.substack.com/p/the-sandbox-rpg-where-robots-deglove?open=false); [Vaporlens: Kenshi](https://vaporlens.app/app/233860/kenshi.md)
- Battle Brothers' Ambitions give mid-term milestones with mood, renown and unique rewards; Dev Blog #136 later rebalanced them and added ambitions tailored to specific playstyles. — [Dev Blog #89](https://www.moddb.com/news/dev-blog-89-ambitions); [GameBanshee: Dev Blog #136](https://gamebanshee.com/38xfc)

### Inferences
- Offer new players a short, skippable guided opening and let returning players skip straight to the sandbox; the Bannerlord mod shows veterans will route around a forced intro.
- Use an ambition-style prompt from the first minute: offer two or three goals ("recruit five soldiers", "win a fight against bandits", "earn 500 coin") and let the player pick. The reward teaches the loop; the choice keeps it a sandbox.
- Aim to put the player through one full loop — travel, recruit, a small winnable battle with one order given, loot, pay wages — inside the first 10 minutes. This target is my own; no source gave a time.
- Teach battle orders one at a time across the first few fights; do not front-load all six.
- A persistent "current ambition" line on the map screen gives direction on every resume.

### Gaps
- No designer write-up or GDC talk on sandbox onboarding was found; no Game Maker's Toolkit material was retrieved.
- No evidence on first-session retention for premium sandbox RPGs.
- Whether Battle Brothers' Ambitions were intended as new-player guidance was not confirmed; the dev blog summary frames them as mid-term goals.
