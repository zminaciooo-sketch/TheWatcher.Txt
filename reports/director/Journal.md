# Director's journal

Newest entry first. One entry per work cycle. Written for the owner to read on a phone in a minute.

## State of the game, 30 December 2026, after cycle 49 (read this first)

One version of the game, on `main`; the art worker pushes there too. Entries below are newest first. The plan is in `Vision.md`; what each file does is in `HANDOFF.md`.

**Read this before trusting older entries.** Battle numbers in cycles 36 to 46 were measured with two faults in place: my tests left the player's line holding with no orders, and cautious authored characters could not be killed in a field battle (a real fault in the game, fixed in cycle 48). Numbers from cycle 47 on are measured with the player's side fighting actively.

**What a life contains now** (from lives the game played forward by itself):
- *First five minutes:* one tap, a scene at home, one gentle gate a relative asks you to close. It pays about 120 gold.
- *First month:* the company reaches its limit of 24 to 31. First bowmen from promotion around day 28 to 58. Bands of 5 to 10 are easy.
- *First two years:* 50 to 60 soldiers, gold never short. Once you lead twelve, a warband of about your strength gathers each week nothing else matches you. In one played life: 23 battles, 21 won, 2 lost, each loss costing 27 soldiers.
- *Lords:* a lord's host is what you must beat. Forty to sixty soldiers of rank 2 and 3 beat a lesser lord (power 200 to 600 with 20 to 30 men); ninety beat most; the great ones (power over 1,000) and caster lords are the hardest. Beating one pays renown and his enemies hear of it. Striking a faction shuts its gates and brings one of its lords after you; twenty quiet days or a gift at the gates mends it.
- *Gates:* gifts and pairings, companions, a lord that keeps its distance, circles, breaks after seventy seconds and has one skill of its own.
- *Duels:* only for a reason, a place to stand that matters, an opponent who is quick, strong or gifted, something settled afterwards.
- *Field battles:* squads, a captain opposite whose temper you are told, a reserve, single combat instead of the battle, signature skills. A holding line now meets an attack together.
- *Towns:* a trade, a named tavern, a landlord and a maker, a memory of your visits, one service worth the ride.
- *The odds on the card* are fitted to active play against bands and lords.

**What to test first.**
1. One tap, ten minutes, reading nothing here. Where were you lost?
2. Recruit, promote some to bows, wait for word of a warband, read the odds, fight it. Hold a squad back and send it in on "now".
3. Find a lesser lord whose card says you have the edge, and fight him.
4. One duel with a reason. Two towns: could you say what each is good for?
Then Menu, Play log, Copy, and send it.

**Open questions.**
- **Hero strength.** Heroes were scaled down slightly at the owner's word (cycle 46), on a finding that turned out to be the two faults above. The owner may want that eased or undone; it is three numbers.
- Nothing here has been held in a hand. The unkillable-lord fault sat in the game for a day and a half of work without anyone meeting it.
- A lost battle still costs about half the company.
- No horse in two years. Town people are names, not people.

## Cycle 282, 2 January 2027: a gate, by hand

No word yet from the owner's play-test. I did the one walk still owed: tapped the nearest gate on the map, rode to it, stepped through, fought for half a minute with the stick by real touch, paused, and left. Every screen read correctly and the figures agreed. No game code changed.

Two old items remain on my list (an errand that returned after its matter was settled; short stalls in very large battles). I will try each once and otherwise wait for what the owner finds.

## Cycle 281, 2 January 2027: the soundtrack

The owner sent three pieces of music: "Time to just add the soundtrack, you can put it looping the way you find most pertinent", and then "of course there should be a setting for how loud things are".

**Where each plays.** Aurea Nox on the title screen, while watching as the Watcher, and at the end of a life. The Kingdom's Edge through a life on the map and in towns. The Voice remix in battles, duels and gates; it is the loudest of the three and the one that builds. Each loops, and each picks up where it left off, so a short battle does not always play the same opening. They fade into each other in under a second.

**Loudness.** In the Menu, Sound and Music each step through off, quiet, medium and loud. Music starts on medium so it sits under the sound effects.

**What I did to the files.** I evened their loudness so one does not jump out after another, trimmed the silence at the ends so the loop has no gap, and made them smaller (12 MB to 8). The music itself is untouched.

**Doubts.**
- I cannot hear. I chose the places from measurements (length, loudness, how each builds) and the names. If a piece sits in the wrong place, it is a one-line change.
- If the Voice remix has singing, it may be too much under a long battle; the owner will hear that at once.

## Cycle 280, 2 January 2027: skill names stack, and I stop here to wait

**The play test failed once on main**, by chance again. A test picked "the first bandit band" to meet, and this time that band was not an enemy on the road, so the screen it expected never appeared. The test now picks a proper one.

**Skill names in a melee.** When two or three heroes called a skill at the same spot, the names printed on top of each other. Each now takes its own line. (I had remembered this as names over damage numbers; there are no damage numbers on the field.)

**Where things stand.** Every direction the owner has given is built. ChatGPT's replays and lists are closed. What is left on my list is small: a gate and the Menu in one walked life, one old errand case, and short stalls in very large battles that I could not tie to a cause.

**I am stopping active work here.** I will look in every six hours to merge, confirm the builds and mend anything plain, and nothing more, until the owner says where the game goes next. The owner's rule is that further depth waits for their word.

## Cycle 279, 2 January 2027: why a white-haired lord had "copper hair"

Last cycle a lord's page said copper hair under a white-haired picture. I expected a mistake in his description. It was not: people's looks are drawn fresh for each world from a palette of eighteen hair colours, and the game names the colour from its value. Two of the eighteen were named wrongly: the palest white was called copper, and the pink was called red. Both are fixed, so picture and word now agree for everyone.

While there I saw a lord's page say "At their company near the Bonewood". It now says "the head of his company" (or her).

**Doubts.**
- The melee floating text is still owed; I have put it behind other things five times, which says it is small, but it is on the list.

## Cycle 278, 2 January 2027: the walk, at last

I walked one new life by taps: into a town, up to the lord's hall, onto a lord's page, a word with him (he did not like being encouraged), an oath to his banner, then a route marked on the map and a two-day ride to a village. I read every screen and looked at six pictures.

**It reads well.** Nothing was cut off, nothing hidden, the numbers agreed, the food fell by what the ride should cost.

**One fault, not mended:** a named lord's page describes copper hair under a picture with white hair. That needs a look across all the named people, picture against description, and may be the artist's to settle.

No game code changed this cycle.

**Doubts.**
- The walk still did not enter a gate or open the Menu in the same life.
- With the list this short, I am now checking more than building. The next real step is the owner's.

## Cycle 277, 2 January 2027: a test that failed by chance, and the last short-phone fault

**The play test failed once on my branch** and passed on main, for the same code. An old test kills the hero to see that an open town page closes. Since the Grace was added, a death is averted about one time in ten, and this time it was. The game was right and the test was wrong; the test now rules the Grace out.

**Gift cards inside a gate on a short phone.** The three gifts offered at a new level ran off the bottom of the screen: each card gave its picture a whole column and squeezed the words. The words now wrap round a small picture, and all three gifts and "Offer others" fit. That closes ChatGPT's short-phone list.

**Doubts.**
- The longer walk of one life by taps is still owed; I chose the failing test and the last layout fault first.

## Cycle 276, 2 January 2027: two small faults on short phones

A quiet cycle: no word from the owner, nothing new from ChatGPT.

**The map on a short sideways phone.** The "Choose an ambition" and "News of ..." buttons over the map were tall, and when they wrapped they covered a third of the map, places included. They are now as low as the date line.

**Inside a gate.** When a chest and an elite lay in the same direction, their arrows and words printed on top of each other at the screen's edge. A later arrow now steps aside.

**One more "their".** A warning that a named lord rides out to find you said "at their back". It says his or her.

**Doubts.**
- The map chips still wrap to three rows at the very shortest phone; they are just lower now.
- One short-phone fault remains (the gift cards inside a gate at level 6), and the longer walk of one life is still owed.

## Cycle 275, 1 to 2 January 2027: brutal goes to 10%, and a mark on the advised plan

**ChatGPT finished the replay: thirty battles, 27 won.** On brutal it won all ten. With orders it lost only one man in nine. Before reading I had written: five of five with orders and few losses means raise brutal from 8% to 10%. So I raised it. ChatGPT's own warning is fair and I pass it on: nine of those ten fights were against wild bandits with one fresh hero, not against lords. It shows 8% was not too hard; it does not show 10% is right.

**The advised plan.** On a small screen the advice about the enemy captain is cut to two lines, and that advice is what tells you which plan to choose. The plan it names now carries a small "advised" on its button.

**One more "they".** Walking through the pages by taps I found a mother's page saying "They come at you three times." Five shared lines about signature moves spoke of one person as "they". Reworded.

**The open list** at the top of the handoff is rewritten. Every direction the owner has given is built. What is left is mine: three small faults on a short phone, a longer continuous walk, and a few old items.

**Doubts.**
- The difficulty numbers rest on unmatched samples. I would not touch them again without a matched test.
- With every direction built, the next meaningful work needs the owner's word on where the game goes next.

## Cycle 274, 1 January 2027: the replay says 3% is about right

**ChatGPT replayed twenty battles on balanced with the new boost.** Seventeen won, three lost. With orders: eight of ten, losing 37 men in a hundred (before the boost: thirty of thirty, losing 30). With one plan and no orders: nine of ten, losing 54 in a hundred (before: 41). So the player now loses sometimes and pays more, and still wins most. Before reading I had written down when I would change the number; the result falls between, so balanced stays at 3%. The ten on brutal are being played.

**I walked a new life by taps** from the first town through the first battle. One thing read wrong: the first band of looters was announced with "They would crush you", and then the battle was won, as the owner asked ("First battle should usually end in a victory where the troops you got, die"). A new player who believed the card would ride away. It now says: "They are more than you, and worse armed. You can break them, and it will cost you men."

**The word for the odds now knows the difficulty**, so "even" on brutal means even on brutal.

**Housekeeping.** The handoff file had grown past two thousand lines. The old cycle notes (87 to 261) are moved to an archive file.

**Doubts.**
- Twenty battles is a small sample, and ChatGPT says its heroes differed widely. 3% is "not wrong", not "proven right".
- My walk stopped after the first battle. A gate, a hall and a person page were each looked at this week, but not in one continuous life.

## Cycle 273, 1 January 2027: who else may carry on, and who stands with you

The owner: "If life stars over, is to a descendant or familiar from the original player, then it shouldn't be everything from zero."

**Kin on the death card.** Until now only a child could take up the life. When there is no living child, the card now offers the nearest family: a wife or husband first, then grandchildren, then brothers and sisters. They inherit less than a child would: a fifth of the bonds, a sixth of the renown, about a third of the gold. Only a wife or husband keeps the hall.

**"They would crush you", and then an even fight.** ChatGPT was warned off a fight that turned out even because lords of its own banner joined. The card now says who would stand with you and how many they bring, and the odds line counts them. The same for a second caravan that joins a first.

**The purse.** ChatGPT saw wages paid while waiting but the gold at the top of the map unchanged until the next tap. It now follows at once.

**Doubts.**
- A sister aged nine can be chosen; years pass until she is eighteen, as for a child. The world moves on without you for a long time. That was already so for children.
- Enemy bands use the same odds to decide whether to chase you, so friends nearby now make them warier. I think that is right, but it is a change in behaviour nobody asked for.

## Cycle 272, 1 January 2027: difficulty, and what a child inherits

The owner: "Wait for chat gpts battles, then you can balance the difficulties".

**ChatGPT finished: sixty battles, 58 won.** With orders it won all thirty and lost about three men in ten. With one plan and no orders it won 28 of thirty and lost four in ten. Both losses were to a "slippery" captain whose archers shot men standing still. So orders matter, and the computer can punish a player who gives none, but not often.

**Built: a small boost.** On balanced the enemy's soldiers are 3% tougher and hit 3% harder; on brutal 8%; on power fantasy nothing. Heroes are untouched, on both sides.

**Why so small.** I measured equal armies with no heroes. With no boost the player's side wins about two in three. With a boost of only 2% it wins one in seven, and at 10% never. Identical armies sit on a knife edge, so that table cannot tell me the right number. Real battles are not mirrors: ChatGPT's players had heroes and gave orders. I have asked ChatGPT to play twenty more on balanced and ten on brutal so the number can be set by play.

**A child's halls.** Last cycle's doubt: did a parent's hall pass to the child? It did not. Now a child who takes up the life becomes lord of each hall the parent held, if the banner still holds it when the child comes of age, and leads the banner if the parent did.

**Doubts.**
- 3% may be too little to notice or, by the knife-edge table, enough to turn even fights. Only play will say.
- The word "even" on the meeting card does not yet know about the boost.
- Relatives other than children are still not offered on the death card.

## Cycle 271, second part, 1 January 2027: the owner's four answers

**The owner answered.**
- "Should a hero's fall cost all that morale, yes it should be very impactful". It stays.
- "Land that is emptied later, should be able to be taken by other lords, including the originally \"abandoned\" ones that only the player can take, if the player loses them". That is how it already works: once you have won a haunted or kept place it is ordinary land.
- "If life stars over, is to a descendant or familiar from the original player, then it shouldn't be everything from zero. Yes there should be inheritance and while the bonus of the bonds from the original life should be reduced, there should be a legacy bonus". Built, below.
- "Wait for chat gpts battles, then you can balance the difficulties". Nothing built; I wait for the sixty.

**A child's legacy.** Continuing as your child already passed on the skill, the gear, most of the gold and the home. It now also passes on:
- two fifths of every strong bond the parent had, friends and enemies both;
- a third of the parent's renown;
- half the parent's standing with each banner.

Being reborn as a stranger still starts from nothing.

**Doubts.**
- I have not yet checked whether a parent's lordship of a place passes to the child. If it does not, the "inheritance" is missing its largest part.
- The owner said "a descendant or familiar". The death card offers only children. A brother, sister or spouse could be offered too.
- The shares (two fifths, a third, a half) are my guess.

## Cycle 271, 1 January 2027: three of ChatGPT's reports, and what 48 battles say

**ChatGPT drew the Grace.** A pale shape with no face holding a fallen figure on a dark field. I looked at it on the card; it fits.

**Mended from ChatGPT's reports.**
- In a battle, the cards for Foot, Bows and Horse kept old numbers while men fell: 30 foot on the card when 39 soldiers were left in all. They now keep count every second.
- An older saved game still said "Ride to where they is now". The change to he and she ran only when the game started, not when a save was brought in another way. It now runs every way a save comes in.
- A hall promised a place would pay about 169 gold a season; the card after taking it said 154. Taking a place was costing it wealth as if it had been stormed. A place won from the dead or by a service now keeps what it had.

**Not mended yet.** ChatGPT met a lord, was told "They would crush you", and then found its own side's lords had joined and the numbers were even. The warning does not count your allies. That is next.

**The battle test: 48 played, 48 won.** Thirty with orders, eighteen with one plan chosen and no order after. The owner said: "If you note that the cpu is too weak compared to a player in this capability, we can add difficulties to the game, where what changes for now is just boosts to the cpu troops". ChatGPT warns that a strong hero decides many of these fights, so it is not proof the enemy's captains are bad. But a player who cannot lose an "even" fight is not being told the truth by the word "even". I have put a proposal to the owner instead of building it unasked, because it changes every battle in the game.

**Doubts.**
- The game already has three difficulties (power fantasy, balanced, brutal). My proposal is to hang the boost on those, not add a second setting.

## Cycle 270, 1 January 2027: a town that chooses its lord

The owner: "Maybe they're haunted and you need to defeat a skeleton army, or maybe you just need to complete a quest (I'd say the cpu can't conquer them)".

The haunted half was built five cycles ago. This is the other half.

**Built.** About half of the places nobody holds are now not haunted but kept: the people hold their own gate under an elder and have sent every banner home. Their hall tells you what they want, and the figure is on the button. One of three, fixed per place:
- fill their granary (around 175 to 200 food for a keep);
- buy back their debt (around 340 gold);
- give your word in the hall, close any one gate, and come back.

Do it and the elder hands you the gate key. No lord of the computer's can ever take such a place.

I walked all three by taps on three screen sizes, with a company.

**Nothing new from ChatGPT** this cycle; its battle test stands at 31.

**Doubts.**
- Food and gold are payments more than quests. Only the gate is something you go and do. If the owner wants more of a story here (a named elder, a rival claimant, a lost heir), these places are where it should go.
- The prices are my guess: a kept place pays about 160 gold a season, so 340 gold is earned back in about two seasons. That may be cheap next to fighting the dead for the haunted kind.
- The land's stated pay drops a little after you take it (169 promised, 154 on the card). That was already so for haunted places; I have not yet found why.

## Cycle 269, 1 January 2027: the short sideways phone

No new word from the owner and nothing new from ChatGPT this cycle. I worked through the list of things cut off on a short phone held sideways.

**A battle with no battlefield.** ChatGPT had reported that a raid's description took five lines at the top of the fight. I measured it with a long description on the shortest phone: the description took the whole height and the field was not drawn at all. It is now held to one line there, two on an upright phone.

**Choosing a plan without scrolling.** Sideways, the plan buttons (shield wall, charge, let the captains lead) were under three paragraphs of advice, below the edge. The paragraphs now show two lines each; tap one and they all open. The plans are in sight from the start.

**The map's side column.** On the shortest phone the Morale bar was cut at the bottom. The buttons above it are a little lower there, and it fits. My first fix only held for a hero with no company. The full play test caught it: with a company a third button appeared, took a row of its own, and pushed Power and Morale off the screen on larger sideways phones too. The three buttons now share one row.

**Doubts.**
- Shortened advice about the enemy captain may go unread. It is the advice that tells you which plan to pick. If players pick badly, the plans should carry a mark for the one the advice recommends.
- Still open on the short phone: the News chip that covers a place on the map, and two things inside a gate.

## Cycle 268, 1 January 2027: the empty flour bin, and a sign that there is more below

The owner: "quests/events about family low food, should be reserved for the early early game, like the introduction, this way we can guarantee that it has the right context".

**The flour bin.** The scene was already only in the introduction. What was wrong: your father tips the bin to show it is empty while the bar at the top says you have food for seven weeks or more. Now the bar says two days, in red, during that scene, and fills again when you come back with the sack. A family that starts with a fuller larder still has it afterwards.

**More below.** ChatGPT found, on a short sideways phone, that some choices sit below the edge of a card with nothing to say the card scrolls: when a relief army caught its siege, "Outrun" and "Talk" were hidden under "Attack". Every card, page and battle panel that scrolls now shows a small "more below" at its bottom edge until you reach the end. I looked at it on two short screen sizes.

**Battles by hand.** ChatGPT is at 31 battles and has won all 31, four of them with no orders at all. That leans toward the enemy being too weak, but ChatGPT itself warns the fights it could find were not truly even. I am waiting for the rest before proposing a difficulty setting.

**Doubts.**
- A marker is the least I could do. On the shortest phone the battle plans are still below the edge, under three paragraphs of advice; they should come first. That is for the next cycle.
- If a player leaves the larder errand undone and rides away, the house's store stays set aside and they have two days of food.

## Cycle 267, 1 January 2027: the Grace

The owner: "If you want to give a chance for people that die to continue, they need to be saved by some higher \"Grace\". Like an event (would need artwork of the event too)".

**Built.** When the hero would die, a Grace may carry them back. Once in a life, never from old age, never certain. The chance starts at 8 in 100 and is earned: a good name with heaven, offerings left at temples, the saint's calling, a priest riding with you. At most 45 in 100. The player never sees a roll, only what happened: a card called "Grace", waking five days later on a temple floor with a sliver of health and half the company scattered. The character page then says it happened, and if they die again the death card says it did not come twice.

I staged it on three screen sizes. On the shortest sideways phone the picture pushed the Continue button off the screen, so the picture is left out there.

The picture itself is a slot for ChatGPT to draw; the temple picture stands in.

**From ChatGPT's battle test.** Twenty battles played with orders: twenty won. That looks like the enemy is too weak against a player who gives orders, but its company was often the stronger one, and the half played without orders is only begun. I am not drawing a conclusion yet.

**A mistake caught.** My first test of the Grace passed twice by luck and failed the third time: the game keeps its own copy of the dice, so forcing the dice from outside did nothing. The test now forces the chance itself.

**Doubts.**
- The numbers of the chance are my guess. An ordinary player with a fair name has about one chance in six; a devout one nearly one in two.
- A Grace costs half the company. For a death in a duel, where no company was at risk, that may feel unfair.
- Easy difficulty already spares the hero in most fights, so the Grace will mostly be met on the harder settings.

## Cycle 266, 1 January 2027: nobody is "they" any more

The owner: "Talking of the characters, we don't need the option for \"they\" it's either \"him\" or \"her\"".

**Done.** Nine written characters were still "they". Sable Ferrow, Ash, Wren, Fen and Rook are she; Quill, Nim, Marlowe and Dirge are he. I went by what was already written where there was anything (another character's note already called Ash "she"), and shared out the rest. I rewrote their stories' pronouns by hand and read three of their pages on screen. Old saves are brought over when loaded. The page of any person said "ride there to deal with them"; it says him or her now.

**From ChatGPT's battle test.** In a tavern, after buying out the first group of swords, the second group said "Your company is full" though it was not. A numbering mistake; mended. ChatGPT also drew the cold haunted hall, and it is in.

**The haunted hall was too hard.** I measured it as I said I would: with my first numbers, 35 second-rank soldiers lost every time against the poorest hall. I made the host smaller. Now 25 second-rank soldiers (400 gold to hire, near the old price of the land) win every time and lose about eight of their number.

**Doubts.**
- Which of the nine is he and which she is partly my choice. They are easy to change: one letter each, and the stories' sentences.
- I read three of nine pages on screen, not all nine; the rest I checked in the text.

## Cycle 265, 1 January 2027: the land nobody holds is haunted

The owner: "Unheld places, is there a reason no one can take them? Maybe they're haunted and you need to defeat a skeleton army, or maybe you just need to complete a quest (I'd say the cpu can't conquer them)".

**How it was.** Six to eight of the sixteen lands start with no lord, and anyone could simply buy one with gold, the player and the other banners alike.

**How it is.** Those lands are held by the dead. No banner can take them and no gold buys them. The keep's page says why, and offers "Go in against the dead": a battle against shades, bone stalkers, wraiths and brutes that do not run, 24 for a poor land up to 80 for a rich one. Win and the land is yours, with a banner raised if you had none. The town around the hall goes on living; only the hall is haunted.

I played it by taps on three screen sizes: the page, the fight, "Mistfall is yours".

**Not built.** The owner's other idea, a place won by a quest. All of them are haunted for now.

**Doubts.**
- The hall's picture still shows living lords by a fire. I have registered a slot for ChatGPT to draw a cold empty hall.
- With the sale of free land gone, a hero's first land now always costs a battle of at least 24 dead. Before, about 500 gold bought it. That is a harder first step and I have not measured when in a life a player can win it.
- Land emptied later by revolt or calamity is not haunted and can still be bought by anyone. Whether those should also be closed to other lords is the owner's to say.

## Cycle 264, 1 January 2027: ChatGPT finished the end-of-life test; I stopped tuning battles by my own table

**From ChatGPT's two one-hour plays** (four real deaths, an heir who grew up and inherited, a ruler aged to 86). Mended:
- A written price was not the price taken: "150 gold" cost a lord 225, a "500" loan moved 750. A choice that names a figure now moves exactly that figure.
- Dead family counted toward the ambition "Three who would follow".
- "Leave your body and watch" quietly ended the life: company, gear and oaths gone. It asks once now.
- One monster was drawn as a small red cog; it has a proper figure.
- The purse in the header stayed stale after an ambition paid.

Left for one cycle of its own: seven things that are cut off or hidden on a short sideways phone.

**Battles.** I watched the charge and the line second by second. The foot fights are even. What decides them is at the edges: my bows run forward alone and die; my horse rides straight into the spears while the enemy's goes round. I tried sending the horse round; twelve battles a row could not show whether it helped, so I took it out.

That is the real finding: my table plays one opening and never gives an order, and chance alone moves it by three wins in twelve. The owner's words were "it's important both the player and the cpu adapt to the battlefield at hand". So I have asked ChatGPT (task D-T22) to play twenty battles by hand against each kind of captain, half played as well as it can and half with no orders, and I will stop tuning until that is in.

**Doubts.**
- I spent two cycles tuning by a measure that could not carry it. The captain's edge and the enemy captain waiting are sound (those effects were large); the shield wall's new numbers are less certain than I said last cycle.
- The exact-gold rule reads the figure out of the words. A scene whose words happen to contain the same number for another reason would also be treated as exact; I found none.

## Cycle 263, 1 January 2027: the better captain counts; my battle measuring was wrong

The owner: "the stronger captain in terms of stats would make the difference there".

**Built.** Every captain now has a worth, from wit and charm. While both captains stand, the better one's soldiers hit up to 8% harder and keep their nerve a little longer. The plan screen says it in one sentence ("Their captain out-thinks you: theirs hit 7% harder."). Measured with the same armies and the same play on both sides: equal captains come out about even, the better captain wins 12 of 16, the worse one none.

**Found.** The enemy's captain ran ahead of his own men, died first, and his side lost heart. The player's hero has had a rule against that since cycle 61; the enemy never got it. He has it now, so the enemy is a better opponent.

**A mistake of mine.** The table of plans I gave two cycles ago was measured with a tilted scale: the enemy hero did not count as a commander, and mine started wounded. With that put right, the biggest single thing in a battle is whether your hero falls, far more than the formation. I now measure formations with no heroes at all. On that measure the shield wall was too strong (9 of 10); I set it a little weaker and it is near even against the bold and the careful captain (8 and 6 of 14).

**Not done.** Three ideas for the charge and for going round a wall made no measurable difference, so I took them out again. The all-out charge still loses almost always.

**From ChatGPT's test.** Mended: a spouse being asked to marry a second time; the player's marriage never having children (the world's head count blocked it); one line of an old life's memory surviving; no word on why a child cannot be possessed.

**Doubts.**
- The wall's strength changes from "wins nine in ten" to "wins two in twelve" over a small step in its numbers. A balance that steep will feel arbitrary; it probably needs a different mechanism and not a better number.
- A hero's fall costing 20 morale at once may be too much. I have not touched it; it is the owner's to say whether a fallen hero should break an army.

## Cycle 262, 1 January 2027: the battlefield that zooms and moves was already half there

The owner: "the battle field should be zoomable and movable, this way, if the enemy are far you can either zoom out or scroll to them, to assess the situation".

Before building I tested with real fingers (touch events) what the drawn battlefield does today. It already zooms with a pinch and moves with a drag; ChatGPT built that with the drawn battles, and a tap still finds its man afterwards. So the enemy was never truly out of reach. What was missing is that nobody was told, and two buttons did not play along.

**Built.** The field itself now says "Pinch to zoom the field. Drag to move it." in a life's first three battles. The "Whole field" button puts the view back after you have moved it (it used to do nothing then). When the battle begins the view follows the fight again.

**From ChatGPT's new test.** It confirmed the first battle on a small phone: four pilgrims against eleven looters, victory, all four down, the hero at 10 of 100. It also found a hole in yesterday's "new life is a stranger": if you stay as the Watcher for a while and are born later, the old meetings and the old rival's star came through. Mended.

**Checks.** One test for all of this; it fails on the old code. Structure in order; full play test passed last.

**Doubts.**
- The pinch zooms about the middle of the view, not about the fingers. It works, but it is not how a map usually feels.
- The hint is words on the field. "Show, do not tell" would be a view that starts wide and closes in; I did not try that.

## Cycle 261, 1 January 2027: the first battle

The owner: "First battle should usually end in a victory where the troops you got, die. Like against low level bandits or thieves with an army that kills the players men, without killing the player."

I first tried to get this by the size of the enemy band alone. It cannot be done that way: with four spearmen, ten looters cost almost nothing and eleven wiped the company out and the hero with it. So the first battle has three parts. A band of looters, sized to the company, comes looking for a new company soon after it first hires. Whatever band of outlaws a new company meets first is cut to that measure. And in that one battle the hero is beaten down to the edge and no further.

**Measured.** Ten battles each with two, four and six cheap spearmen: won every time; the men lost were 1.7 of 2, 3.9 of 4 and 6 of 6; the hero left standing at 8% health.

**Walked by taps.** Six acolytes hired; fifteen looters found us; "Victory. Yours down: 5 of 6"; four dead and one wounded, three prisoners, 71 gold; the hero at 10 of 100 health and the title "Blooded". That is the owner's picture.

**Doubts.**
- The card before the fight says "You have the edge", and then nearly all the men die. It is true (we win), but a player may feel misled. I left the odds line honest by its own rule.
- A player who first meets gate-creatures or a lord gets no such help; only outlaws are cut down to size.
- One test failed once on the server and passed on the same code a minute later; I could not reproduce it, and made it say more next time.

## Cycle 260, second part, 1 January 2027: the owner on the shield wall

The owner answered my question: "Shield wall gives a boost to defence in front, offensively it should be slightly weaker and they don't get the boost from the side. Squads in shield wall are meant to absorb as much as they can, more than really get the kills. A captain who sits back, should also apply shield wall to their front line... if two squads in the same formation and with the exact same troops clash, they should come close to a draw." Recorded as D-61.

**Built.** One table of boost values for every formation. The wall now strikes a tenth softer, takes a little less from the front than before, and nothing less from the side. My own captains, when I let them lead against a careful enemy, now wait behind their wall instead of walking into his; that went from losing every time to winning every time.

**Measured.** Two identical squads meeting head-on come close to a draw, in line or in wall. With equal armies and no orders after the opening, the wall still wins against every kind of captain (11 of 16, 12 of 16, 13 of 14) and the all-out charge loses to every kind (1 of 16, 0 of 16, about 4 of 14).

**So this is a first step, not the finish.** What is missing is what the owner put his finger on: adapting. The enemy should go round a wall, not into it; a charge should have something it is good for. That is next, and after it I will play with orders during the fight, as a player does, to see whether the cpu is too weak and needs difficulty levels.

**Doubts.**
- Ten to sixteen battles a row is a small number; a row can move by three wins by chance. The direction is clear; the exact figures are not.
- I tried giving the charge the wedge's boost; it did worse, and I put it back.

## Cycle 260, 1 January 2027: the owner answers; three of the answers built at once

The owner answered my open points, in their words: "After rebirth meaning a new life, life starts over"; "First battle should usually end in a victory where the troops you got, die"; "we don't need the option for "they""; unheld places "maybe they're haunted and you need to defeat a skeleton army, or maybe you just need to complete a quest (I'd say the cpu can't conquer them)"; "the battle field should be zoomable and movable"; family food scenes "reserved for the early early game"; "the talent bar, probably shouldn't appear on the map, it's pointless". On the shield wall: "need clarification on what you mean". All recorded as D-54 to D-60.

**Built now.**
- The talent bar is gone from the map.
- The creator offers She and He only, and nobody new in the world is "they".
- A new life is a stranger: people forget having met the last body, towns forget the face and the regular's price, the old rival's star comes off.

**Next, in order.** The first battle (won, at the cost of the men); a battlefield that zooms and moves; unheld places the player can win; the nine written people who are "they"; a Grace that may save the dead, with a picture.

**Checks.** One test for the three built things; it fails on the old code. Structure in order; full play test passed last.

**Doubts.**
- "Starts over" I have read as: the world forgets the body. The inheritance the game already gives a reborn life (some gold, gear, a share of ability) I have left; if the owner means that too, it is a small change.
- The family's empty flour bin is already only in the introduction, so that answer asks nothing new; but the bar still reads weeks of food at that moment.

## Cycle 259, 1 January 2027: the Arms hour is in; all five ways have been lived by hand

No new word from the owner.

ChatGPT finished its hour living by arms: a first gate lost, the pit lost and then won, a tournament, a real death, rebirth into a new body, two gates cleared alone, a field won one against seven, the Tower tried. No errors. With this, every one of the five ways of life has been played for an hour by hand. It also answered my question about the first gate: a new hero who dodges can clear the one marked "Within your strength"; it did so twice. Its dodging is steadier than a beginner's, so this shows it can be done, not that it is easy.

**The fault that mattered.** After dying, "Be reborn in this world" opened the new-life page underneath the death card, and the card swallowed every tap. ChatGPT found a way round; a player might not. I staged it with real taps: on the old code the Begin tap lands on the card; now the card steps aside, and a new life begins, at three screen sizes.

**Smaller things mended.** The button said "Begin at eighteen" and lives begin at fifteen. "Behind the the Bonewood mill". A smith's receipt naming 72 gold after taking 65. A guardian drawn as a small red cog. A foot bout lost that read "Unhorsed". A first morning that takes "the old spear" for a hero who fights with a sword.

**For the owner.** After rebirth, people and shops treat the new body as the old one: the old sparring is remembered, the regular's discount stays. Either the soul's history follows the soul, or a new body is a stranger. I have left it.

**Checks.** One test covers the rebirth page, the doubled word, the receipt and the guardian's picture; it fails on the old code. Structure in order; cast check clean; full play test passed last.

**Doubts.**
- The receipt and the guardian are tested only by the presence of the corrected code, not by buying or fighting; the guardian I did look at.
- I did not get to the lord's hall as a stranger this cycle.

## Cycle 258, 1 January 2027: a new player's first battle with soldiers

No new word from the owner; nothing new from ChatGPT yet.

I walked a new life by taps as far as its first battle with a company. One job paid 55 gold; the tavern's cheapest soldiers were two knife-men at 16 gold each, which is about all a new purse affords. Three of us rode at seven gate-creatures; the card said honestly "They have the edge", and we lost: "Yours down: 2 of 2... Left for dead... Gold -31". Every screen on the way could be understood by someone who has never played.

**Two things mended.**
- When the hero fell the battle always said "You have fallen. Your company fights on", even with nobody left. It now says only "You have fallen" then.
- On a short phone held sideways, the plan screen's instruction was four lines long and pushed the plan buttons half under the "Begin the battle" button. It is two lines there now.

**Checks.** Each mend has a test; the first fails on the old code. Structure in order; full play test passed last.

**Doubts.**
- A new player with about 150 gold can afford two or three weak soldiers, and the nearest enemy band was seven strong. That first fight is lost unless they pick a smaller band or do more jobs first. Whether that is the right lesson or too harsh is a matter of taste; I have not changed it.
- The sideways picture of the battle was staged directly, not reached by the whole route.

## Cycle 257, 1 January 2027: the other duel cards, and a new player's first job and first fight

No new word from the owner; nothing new from ChatGPT yet.

After last cycle's wrong card on a won duel, I looked at the other cards of single combat by the real route, at three screen sizes: losing, pausing and yielding. All nine are right and fully drawn.

Then I went on with the new player's first hour, by taps. The job board is clear: each posting shows which of your abilities it tests, your chance, the pay and the risk. Buying a round in the tavern introduces you to someone by name. Asking a stranger far stronger than you to join gets a refusal worth reading: "Corisande is not ready to follow someone she would have to carry". Riding at the first band of raiders alone ends as it should: "Left for dead... Gold -31".

**One thing mended.** On the battle plan, a hero standing alone was labelled as the group "Companions 1". It now says "You".

**Checks.** Structure in order; full play test passed last.

**Doubts.**
- My walk did not manage to hire soldiers (my script's fault, not the game's), so I have not yet seen a new player's first battle with a company. Next cycle.
- I once read a picture that the old-code run had overwritten and thought my change had failed. I now name the pictures of the two runs differently.

## Cycle 256, 1 January 2027: an hour of fellowship, and a wrong card on every won duel

No new word from the owner.

ChatGPT lived an hour by fellowship: a hero of fifteen who gathered six companions and no soldiers, brought every bond to its height, married, cleared a gate beside a friend, and won a field battle with companions alone. The ending that way of life offers came ("What is this for?" / "For each other. That is enough"), and a year later, starving and hurt, the company recalled it by the fire. Nothing crashed. Four of the five ways of life have now been lived for an hour by hand.

It also confirmed last cycle's siege mends by ordinary play.

**The fault worth the cycle.** After winning a friendly spar it saw "The gate is yours. Chests 0/0." I won the father's practice bout by the real route and saw the same. Every won duel, spar and ring had been showing the gate's card. My first fix put the right words up but I looked at the picture and the heading and button were invisible: they were being redrawn so often they never finished appearing. The second fix is right: "Godric is down. You are the one still standing. Lower your weapon."

**Also mended.** The company page said "Companions 6 of 3". The attack button said "Fight them alone" with six friends beside you. A mother riding in the party sent parcels "from home". Withdrawing from an assault before it began cost the defenders a fifth of their number. A quest said "the wards will admit two" and the whole party went in. And a line I wrote last cycle promised that an unheld keep could be taken by siege, which it cannot.

**Checks.** Structure in order; cast check clean; full play test passed last.

**Doubts.**
- The wrong duel card must have been there a long time, and no test of mine saw it because my tests close a duel without looking at its card. There is a check now.
- An unheld stronghold cannot be taken by anyone. That is a gap in the rules, not a fault I may fill without the owner.

## Cycle 255, 1 January 2027: a new player's first place

No new word from the owner; nothing new from ChatGPT yet.

I started three new lives from a cleared phone and walked into the first place by taps. Where you start differs by world: once a harbour town, twice a keep.

The town is good to arrive in. Its page opens: "New here? The job board pays, and its first posting suits you. The tavern hires swords. The market feeds them." The market tells you how many days your food will last. The tavern tells you what each soldier costs to hire and to keep.

**Two things mended.**
- A keep that nobody holds said both "Nobody holds this place" and "No lord is in residence. They are out with their companies." It now says no banner hangs there and that whoever takes it will hold it.
- An old open matter, which ChatGPT's commander hour confirmed: an errand you failed could come round again after a later errand with the same person had already moved the story on. It no longer does.

**Noted, not changed.** Two of my three lives began in a keep with an empty hall, where the only paid work was the fighting pit. A new player who starts there has far less to do than one who starts in a town. Whether every life should begin near a town is the owner's to say.

**Checks.** Structure in order; cast check clean; full play test passed last.

**Doubts.**
- The errand mend covers errands only. ChatGPT's two examples were settled by personal quests, and those can still be followed by the stale errand.
- I looked at three starts. There are more kinds of place than that.

## Cycle 254, 1 January 2027: the rest of the commander's findings

No new word from the owner; nothing new from ChatGPT.

I mended the five findings left over from ChatGPT's hour as a commander.

- A village service promised "six days of food" and added six units of food, which for a company of twenty is far less than six days. These now say "food".
- The scene where "the rival arrives" could bring a stranger while the Character page named someone else as your rival. It now brings your rival.
- A lord granted land with the words "it has never once been worth a war" a year after it changed hands in one. He now says "it has been fought over once in my time, which is once too often" when the chronicle shows it.
- A besieged garrison was drawn afresh each day, so a starving garrison could gain a paladin overnight. It now loses its lowest ranks and keeps the rest.
- The siege page said "Walls level 0" and the battle then met level 1. The page now shows what the battle will meet.

And my own doubt from last cycle: a siege kept standing with its page closed, but its days did not count. They now follow the calendar. I staged it by taps: lay siege, tighten once, close the page, two days on the map, come back: "Day 4 of the siege... The ladders are ready."

I set ChatGPT its next task: an hour living by fellowship, the one way of life not yet played by hand for an hour.

**Checks.** Structure in order; cast check clean; full play test passed last.

**Doubts.**
- Siege days are caught up when the siege page is drawn, not while the map runs. The figures are right when looked at, but a relieving lord does not see the garrison thin until then. I do not think it matters.
- The new grant line exists only for one lord's speech; the others do not claim the land was never fought over.

## Cycle 253, 1 January 2027: a commander's hour, and a siege that counted days that never passed

No new word from the owner.

ChatGPT played a whole hour as a commander, upright, by ordinary taps: it swore to three banners in turn, ran 32 errands, won four field battles and a siege, was granted land and took a keep. Nothing crashed. That is the first time the commander's life has been played end to end by hand, and it holds.

It brought back twelve findings. I mended seven this cycle.

**The serious one.** During its siege, pressing "Tighten the siege" kept counting siege days and starving the garrison while the calendar stood still and no food was eaten. The cause: an enemy company had reached its lines, and the game had an encounter waiting, but the siege page lay on top of it and it was never shown. Each press then moved the clock a quarter of a day and counted a whole one. Now the encounter is shown. When I staged a siege myself, a lord rode out with his company to relieve the town, which is what should have happened all along.

**Also mended.**
- Closing the siege page used to lift the siege without saying so. It now stands until you march away, and the page says so.
- The gold in the header could lag one page behind after a reward or wages.
- "Whole field" on the plan screen is now the first button. Upright it had been off the edge, and missing until a plan was chosen.
- In your own keep the game said "No lord is in residence." It now says it is your hall.
- The hint at the top of a duel ran into the status line upright.
- A character spoke of moss "you have seen once before: on the wall of a gate" to a hero who had never entered one.

**Checks.** Structure in order; cast check clean; full play test passed last.

**Doubts.**
- The siege now stands while its page is closed, but time does not count toward it unless you press "Tighten". A player could close the page, wait on the map and wonder why no ladders were built. I left it; it is at least not wrong.
- Five findings are not yet mended (listed in the handoff), among them two story lines that contradict the life's history.
- With "Whole field" first in the row, the captains switch is second. Upright both are in view.

## Cycle 252, 1 January 2027: a fault of mine found by ChatGPT, and the first gate by hand

No new word from the owner.

ChatGPT finished two parts of its task. It measured an ordinary late gate on its own machine before and after my change: about twice the frames. It judged the new blue patch and flash: "Keep both; no generated art needed."

It also found two faults.
- **Mine.** When I shortened the title picture last cycle so the buttons would fit a sideways phone, I cut off the Watcher's eye, which is the point of the picture. The picture now takes whatever room the text leaves and is framed toward the top. I looked at three sizes; the eye is in all of them.
- **Older.** Enemy bolts flew on past the edge of the gate floor, over the black. They now stop at the wall.

Then I played the first gate as a new player, by real finger drags. Upright, the level-up card is clear: three gifts, each with a picture and one line. On a small phone held sideways, the third gift and the "Offer others" button ran off the bottom. The three gifts now sit side by side there.

**Checks.** Structure in order; full play test passed last.

**Doubts.**
- My check for the level-up card and the title picture only confirms the rules are written; the proof is that I looked. A later change could break the look without a test failing.
- My walk in the gate fell in the second act. I moved in circles and dodged nothing, so it says little about difficulty.
- I did not reach the first town. Next cycle.

## Cycle 251, 1 January 2027: the first ten minutes as someone who has never seen the game

No new word from the owner; nothing new from ChatGPT.

I cleared the phone's memory and played from the title by taps only, upright, looking at a picture of every screen: the title, the day at home, the yard, the errand to the village market, the bout with the father, supper, the morning after, and into the first gate.

Most of it reads well. The village page says plainly which purchase the family is waiting for. The gate page says how long it lasts and how strong the things inside are against you.

**Two things mended, both on the title.**
- The gold button, "Begin a life", starts at once as a person the game picks. The choosing of who you are is behind "New world", and nothing said so. There is now one small line under the buttons saying what each does. The owner asked earlier that a random origin be "an option, not necessarily a must"; it was, but a new player could not know.
- On a small phone held sideways the four buttons were below the bottom of the first screen. One could scroll to them, but nothing showed that. They are now on the first screen. The price: the game's name is drawn smaller when the phone is sideways.

**Noted, not changed (taste):** the mother says the flour is gone while the top of the screen says 88 days of food; the fourth bar on the map shows the hero's talent by its bare name, which means nothing to a new player.

**A mistake of mine.** My first walk used a test switch during the father's bout which stops the drawing, and the gate afterwards looked frozen. I thought for some minutes I had found a serious fault. Played again by plain taps, the gate runs. The rule stands: real taps only.

**Checks.** Structure in order; full play test passed last.

**Doubts.**
- I did not reach the first level-up choice or the way out of the gate. Next cycle.
- I first wrote that the title "could not be scrolled"; measuring the right element showed it could. The comment in the code says so wrongly and I have corrected it.

## Cycle 250, 1 January 2027: a test that failed by chance, and a tidy list

No new word from the owner; nothing new from ChatGPT.

The automatic play test on main failed for last cycle's commit, on one check about the order in which a lord's errands are offered. The same commit passed on my branch, and I could not make it fail in fourteen fresh worlds. Reading the code gave the reason: each errand has its own condition in the world, and when the first errand's condition does not hold, the game rightly offers the next one. The check assumed the first was always available. I changed the check, not the game.

I rewrote the list of open matters at the top of the handoff, which still dated from cycle 232.

I searched the rest of the drawing code for the costly picture filter that caused the frame stalls. There is none left in a crowd.

**Not done this cycle:** the first ten minutes as a brand-new player by real taps. It is next.

**Checks.** Full play test passed with the changed check.

**Doubts.**
- I did not reproduce the failure, so the explanation is from reading, not from seeing it happen.

## Cycle 249, 1 January 2027: the same fault in the gates, and worse

No new word from the owner. ChatGPT measured the battle again on its own machine after last cycle's change: twice the frames, and stalls over a tenth of a second down from 19 to 2. It also climbed the Tower by the real route and found the guardians drawn.

Having found the cause in battles, I looked for the same thing in the gates, where the crowds are larger. It was there: every ordinary enemy that was struck, or chilled, used a picture filter. I staged 230 enemies with a third of them struck every frame, which is what a wide skill does. **Before: 98 frames in twelve seconds, about eight a second. After: 721, a steady sixty.** The flash is now a plain brighter second drawing, and a chilled enemy stands on a pale blue patch.

I looked at the crowd afterwards: struck enemies are visibly brighter, chilled ones sit on blue.

Also: the Warden of the Stair, who guards every tenth floor of the Tower, had no picture; it borrows the Gate Warden's.

**Checks.** Structure in order; full play test passed last.

**Doubts.**
- My staged case is a worst case. Ordinary gate moments were never as slow as eight frames a second; the gain in normal play is smaller. I asked ChatGPT to measure an ordinary late gate.
- A chilled enemy used to turn bluish all over; now only the ground under it is blue. It is clear in a crowd, but it is a change of look, and ChatGPT draws the art, so I asked its opinion.
- ChatGPT still sees four stalls of about an eighth of a second in the battle on its machine. Cause unknown.

## Cycle 248, 31 December 2026: the frame stalls found

No new word from the owner. ChatGPT came back with eleven commits: its recording of the frame stalls, and a full merchant's life with seven findings.

**The stalls** (the owner: "Frame stalls matter"). ChatGPT's recording showed where the time went: not in the game's own work, but in the browser painting the picture, 64 to 145 ms at a time, during melee. That pointed at one thing. Each soldier who was struck flashed white by means of a picture filter, and a filter is costly every time it is used; in a melee dozens of soldiers are struck every frame. I replaced the flash with a plain second drawing of the same soldier, brighter, with no filter.

Same two-hundred-soldier melee, twenty seconds, before and after: 900 frames became 1,200; the worst frame went from 67 ms to 31; frames slower than 34 ms went from 41 to none. This is on a test machine and not a phone, so I have asked ChatGPT to repeat its own measurement.

**The merchant's findings, mended.**
- The serious one: at a guild store a merchant could buy a piece for 380 and sell it in the same town for 421, as often as he liked. A sale now never pays more than nine tenths of what the thing costs there, or of what was paid for it.
- Tower guardians were still dark shapes, because the Tower calls them "Floor 1: Laughing Tide" and my lookup of last cycle wanted the bare name. Mended on the field and in the single-combat ring; I looked at the ring both ways up.
- No order asks for more sacks than you can carry (one asked five of a man who could carry four).
- A filled order keeps the number it was filled at.
- Three wordings about loans and a lease made true.

**Checks.** Structure in order; cast list without mistakes; full play test passed last. The new check fails on the old code.

**Doubts.**
- The hit flash looks slightly different now (a brighter overlay, not a whitening). I have not judged it on a phone.
- Last cycle I told the owner the Tower's warden was drawn. That was true only of the one name I staged; ChatGPT found the rest. I should have staged the real climb.
- Nine tenths as the ceiling on resale is the game's existing rule, now enforced after bonuses; a merchant's selling bonus is therefore worth less in the town where he bought. Selling elsewhere still pays.

## Cycle 247, 31 December 2026: the Tower's warden has a body

No new word from the owner. ChatGPT has pushed nothing for three cycles, so under the owner's "you are free to ask more of them" I set it a new task: an hour as a merchant.

- The Tower's first-floor boss was a dark blob in the drawn battle, because only soldiers and people had battle pictures. It now borrows the picture it already has as a gate boss, with its walk and its attack. I looked both ways up: a horned creature over the hero's line, with its name and health bar.
- When an errand you once failed comes round again, the card now names who has come back ("Bram has come back to you with the same matter, a year on…") where before it said only that the seasons had gone round.

**Checks.** Structure in order; cast list without mistakes; full play test passed last. The first run failed one check because I had mistyped the new sentence into the check; that was my slip, not the game's.

**Doubts.**
- The warden's size on the field (about twice a hero) is by eye.
- Other Tower floors use other bosses; each is drawn only if a gate picture exists under its name. I staged only the first.
- The change is in ChatGPT's drawing file, marked, and I asked it to object if it wants it otherwise.

## Cycle 246, 31 December 2026: small things from my own list

No new word from the owner; nothing new from ChatGPT. All automatic runs of the last commit passed.

- The check that failed by chance last cycle is pinned: when a chance reward card lies on top during the "day at home", the check now puts it aside, as a player would answer it.
- On the map seen from far out, names are now written in order of importance: where you are, then castles, towns, market towns, villages. When there is no room, the name left out is a lesser place, not a castle.
- In a gate, the arrows that point to chests keep a little more room below the hint line, so they no longer touch it.

**Checks.** Structure in order; full play test passed last. The map check fails on the old code.

**Doubts.**
- I did not stage a gate with a one-line hint to see the arrows; I widened the gap by arithmetic. ChatGPT reported it and can confirm.
- The far-out map is still crowded with names. Order helps which ones survive, not how many.
- The Tower's warden is still a dark shape in the drawn battle. I looked and did not find a quick mend.

## Cycle 245, 31 December 2026: the plan screen shows the near side

No new word from the owner; nothing new from ChatGPT. All automatic runs of the last commit passed.

The owner: "Show only the near side". Before, a wide phone showed the whole battlefield as a narrow upright strip in the middle of the screen, with soldiers a few pixels tall. Now, while you place your troops, the picture shows your own half, nearly twice as large. A button at the end of the Plans row, "Whole field", shows everything, and "Near side" brings it back. The upright screen gains the same, because the battle picture there is also wider than it is tall.

I tapped the field with a real tap after choosing the bows: they went exactly where the finger was.

Also: a caravan you emptied by night is no longer empty for ever. It leaves its next town with a new strongbox.

**Checks.** Structure in order. The full play test failed four checks on its first run and passed on its second with no change. The cause was a chance reward card lying on top during the "day at home" check; three other failures followed from that one. I have not pinned it yet. The new check fails on the old code.

**Doubts.**
- In the near view you cannot see the enemy at all. The advice text still tells you what their captain is like, and one tap shows the field. The owner may want their front line always in view.
- The camera change is in ChatGPT's file. I marked it and asked whether it wants to own it.
- "Whole field" is at the end of a row that scrolls sideways on an upright phone; it may be off the edge until scrolled.

## Cycle 244, 31 December 2026: one sound per squad; the frame stalls not found

No new word from the owner. ChatGPT pushed eight commits of reports: it confirmed last cycle's six mends and the neutral portraits by play, fought six matched battles (its results agree with mine), and reported seven more small faults.

**Sound** (the owner: "not every swing needs a sound effect (one for squad for example is enough)"). Each squad now makes at most one weapon sound in half a second, and all squads together at most six a second. Horns, deaths, skills and voices are untouched. In twenty seconds of a two-hundred-soldier melee the game asked for 25 sounds a second before and 7.5 now.

**Frame stalls** (the owner: "Frame stalls matter"). I could not make them happen. Two hundred soldiers, drawn battle, twenty seconds of melee: the worst frame was 73 ms, three frames in nine hundred were over 50 ms, and the game's own work came to under 3 ms of each frame. Sound on or off made no difference. So I have changed nothing for frames, and asked ChatGPT to record exactly when its stalls fall and what had just happened on screen. This part of the owner's order is not done.

**ChatGPT's findings, mended.**
- A prisoner is no longer listed at the tavern's tables.
- Taking a second marked-cart job while one is marked is refused with a plain line.
- The road warden's warning now says where he will find you, or that he has already come this season.
- A companion's old gate request no longer says "I do not know you".
- The alley contract's fee cannot be taken again while the last name paid for still walks.
- "You ride alone" is not shown beside a companion.
- Your Path says the "next standing" is not your rank.

**Checks.** Structure in order; cast list without mistakes; full play test passed last. The sound check fails on the old code (22.6 a second).

**Doubts.**
- Six sounds a second is my number, by count and not by ear. It may now sound thin; only a phone tells.
- The six go to whichever squads swing first, so bows are heard less than foot.
- I did not find why the warden never came for ChatGPT's thief; I made the words true instead.
- The stalls may be image decoding or memory clean-up on a slower device, which this machine would not show.

## Cycle 243, 31 December 2026: the captains mended; ChatGPT's reports answered

No new word from the owner. ChatGPT pushed five commits: the third portrait set (147 files), its check of my last two cycles' mends by ordinary play (all held), and four findings from an hour as a thief.

**The captains** (the owner: "Yes mend the captains"). I tried four levers one at a time before choosing. Two mattered:
- The bold captain used to send horse and foot straight in from far off, and broke on any shield wall. Now he still comes at once but in order, horse round a flank.
- The careful captain, when his patience ran out, walked his own shield wall into yours and won nine in ten. So the advice on screen, "form a shield wall and wait", was simply wrong. Now he comes on in line.

Twenty fights a cell, equal armies, equal heroes:
- Against the bold captain a shield wall wins 10 of 20 (before: every time). Line 3 of 20, charge 0.
- Against the careful captain a shield wall wins 18 of 20 (before: 1 of 10). Line and charge 0.

**ChatGPT's findings, mended.**
- The nine neutral people now use their own drawn set.
- The fine's result card says the ten days and that the war goes on.
- The woman who lets you into the thieves' back room is no longer, on the same day, described as a prisoner in a keep.
- A prisoner can no longer be sparred with: her page says she is held and nobody is let in.
- A caravan whose strongbox you emptied cannot be robbed again.
- The ambition now says the back room is not the same thing as the Thieves' Guild of the guild halls.

**Checks.** Structure in order; cast list without mistakes; full play test passed last. Both new checks fail on the old code.

**Doubts.**
- Eighteen of twenty against the careful captain is higher than I aimed for (six or seven in ten). The advice is at least true now.
- Line and charge lose almost always against an equal force. The shield wall being the one good plan is a question already with the owner; I did not touch it.
- Twenty fights a cell still swings: the same code gave 1 of 10 and 4 of 10 on two runs.
- A robbed caravan stays empty for good. It should perhaps refill at its next town.

## Cycle 242, 31 December 2026: the owner answered all six questions

The owner's words: "Yes mend the captains. Show only the near side. Another set sounds good. Open it in zoomed in and allow a zoom out option. Yes you should have should have some days of grace. Frame stalls matter and not every swing needs a sound effect (one for squad for example is enough) optimize it." Written into the directions as D-48 to D-53.

**Done this cycle.**
- The skill wheel opens zoomed in, with "Show the whole tree" to zoom out. Seen both ways up.
- A fine paid in wartime buys ten days in which that banner's lords leave the hero alone. The card says so, and says the war and the shut gates go on.
- ChatGPT is asked for a third portrait set for the nine neutral people.

**The captains: my proposed mend did nothing, and the measurement I gave the owner was misleading.** I had told the owner the bold captain wins 3 of 30 and the careful one 25 of 30. That was with no enemy hero on the field. ChatGPT's fights had one, and went differently. So I measured again with an enemy hero as strong as the player's, ten fights a cell:
- Bold captain: the player wins 3 of 10 in line, 10 of 10 in a shield wall, 0 of 10 charging.
- Careful captain: the player wins 0, 1 and 0 of 10.
Then I tried the mend I had proposed. The figures did not move, so I took it out. What this says: the careful captain is far too strong, the bold one loses only to the wall, and one hero is worth more than any plan. Mending this properly means finding out what the careful captain's reserve and waiting actually give him. That is next cycle's whole work.

**Not started:** the plan screen showing the near side; one sound per squad and the frame stalls.

**Checks.** Structure in order; cast list without mistakes; full play test passed last.

**Doubts.**
- Ten days of grace is my number. The owner said "some days".
- The grace stops lords running the hero down. It does not stop the hero walking into them.
- I asked the owner a question on figures that left out the enemy hero. The answer "yes, mend" still stands, but the mend is a different one from the one I described.

## Cycle 241, 31 December 2026: the writing over a crowded fight

No new word from the owner; nothing new from ChatGPT. Both automatic runs of the last commit passed.

ChatGPT had reported that in a big drawn battle "hero names, bars, skill names and damage numbers" pile over the melee. I staged a hundred a side with four heroes against three and ordered a charge. At the worst moment 45 damage numbers were on screen at once, and two heroes standing together read as "AldrYsolde".

Changed, all in the battle's own drawing:
- A hero's name is not written across another's. The player's hero comes first; a name with no room is left out, and the health bar still marks the hero.
- At most twelve damage numbers at once, the newest.
- A skill's name floats a little higher, clear of the name of whoever cast it.

I looked at the melee both ways up afterwards: the names can be read and the numbers no longer form a block.

**Checks.** Structure in order; full play test passed last. The new check fails on the old code.

**Doubts.**
- Twelve is a number I chose by eye.
- In a melee of two hundred the small squad banners and hero bars still crowd. I left them: they carry information the player uses.
- An enemy hero's name can be the one left out when it stands by one of ours.

## Cycle 240, 31 December 2026: why the automatic test went red by chance

No new word from the owner; nothing new from ChatGPT. Nothing in the game changed this cycle; only the play test did.

Five times in a day an automatic run went red on a commit that had changed nothing, then green on the next. I had put off finding out why for two cycles. The causes, one by one:

- **Two checks leaned on one woman being alive.** Both used Brannagh Dokgo. In a world where she had died during the test's long life, both failed together. I killed her before the checks in a scratch run: the old checks failed with exactly the figures of the red run; the new ones pass. They now take whoever is there.
- **The day at home.** After the training card, a second card can follow by chance. A player taps Continue again; the check did not. It does now. This one I inferred from the code and could not make happen.
- **My siege check from two cycles ago.** By chance the attacking lord was a "schemer", who thins the defender's line by a fifth before the fight: 35 stood instead of 38. The staged attacker now has no lord.
- **My map-name check from cycle 228** failed in this cycle's own first run: it assumed no place name sits 40 pixels above a castle. In some worlds one does.
- **The gate's stair down:** still unexplained. The check now prints what it saw, so the next red run will say.

**Checks.** Full play test passed last, on the second run.

**Doubts.**
- Four of the five were checks written by me that assumed something about a random world. I have a rule against that since yesterday and broke it within a cycle.
- The crowded-fight labels have waited four cycles. They are next unless ChatGPT reports a real fault.

## Cycle 239, 31 December 2026: ChatGPT's hour is finished; wages were listed as failures

No new word from the owner. ChatGPT closed its upright hour: about sixty minutes, 496 real taps, two lives, no page errors. Its summary of the ordinary game: "The ordinary trade, economy, skill and progression loops gave meaningful choices after defeats."

**Its last finding, both halves true.** The red "10 things went wrong" chip was full of "You pay the company 51 gold in wages". Every line from the company's day was being filed as bad news, including wages paid in full. Now only real trouble is filed there. And the dates ran backwards: a line read "Summer, day 1" above "Summer, day 22". On the first day of a season the line was written before the season turned, so it carried the old season's name. It is written after the turn now. I lived two seasons by the game's clock on both versions: before, eight wage lines, all marked bad and unread, two misdated; after, none marked bad and the seasons right.

**A red automatic run was my own doing.** Last cycle's new siege check assumed the Red Banner always holds a castle. In one world it did not. Fixed in the check.

**New tasks for ChatGPT:** verify the last two cycles' mends on the current build by ordinary play; and an hour as a thief, since every cold hour so far has been a soldier or a trader.

**Checks.** Structure in order; full play test passed last. The new check fails on the old code.

**Doubts.**
- I planned to pin down the three older checks that fail by chance, and did not get to it. The crowded-fight labels have waited three cycles.
- I wrote a check last cycle that itself depended on chance, the very thing I meant to hunt.

## Cycle 238, 31 December 2026: seven findings from ChatGPT's upright hour, six mended

No new word from the owner. ChatGPT pushed nine reports from its hour of ordinary life with the screen upright. It confirmed last cycle's two mends by play, then found seven more things. All were true.

**The siege warning told the player to run from a fight they would win.** The card said the garrison of 43 faced 54 who were "much the stronger; the postern is no shame". Holding fielded 114 defenders. The card counted the garrison and the hero's own soldiers; the battle also fields every company of the banner that is inside the walls, with their lords. Card and battle now use one count. Staged: "Aldric Vael, Garrick Hale and 85 soldiers of your banner are within the walls as well... In all 135 are inside; a hundred can stand on the wall at once." The strength line now weighs them too.

**Smaller mends.**
- A hostile castle with shut gates still let you call out its yard champion. Refused now: "The gates are shut against you".
- A victory with a companion and no soldiers said "You stood alone". Now "You and your companions stood without soldiers."
- The Merchants' League says "Everything you sell counts", but only things sold from the bag counted. Sacks and filled orders count now, and the card says how.
- The Sell button showed 23 and paid 25: the League's better price was added after. The button now shows what is paid.
- After paying a fine to an enemy lord in wartime the game said that banner "will not hunt you, and its gates are open again", which was false while the war lasted. It now says the fine settles the deed and does not end the war.

**Left for the owner.** In wartime a second lord of the same banner can fine the hero again three days later (66 gold, then 101). Whether a paid fine should buy some days of grace is a rule, so I did not decide it.

**Checks.** Structure in order; cast list without mistakes; full play test passed last. The two new checks fail on the old code.

**Doubts.**
- Three times now an automatic run on a report-only commit has failed a check and passed on the next. Different checks each time, all with chance in them. Not pinned down.
- The League change makes standing come faster for a trader. I judged it as making a stated promise true, not new depth; the owner may see it otherwise.
- The crowded-fight labels have now waited two cycles.

## Cycle 237, 31 December 2026: ChatGPT played upright and found two more faults

No new word from the owner. ChatGPT pushed five times in half an hour: the sacked-town picture, the replay of the failed-errand year, and the start of its hour with the screen upright. I set aside the planned work for these.

**A bout's opponent was a ringed marker, not a person.** "The player is an illustrated moving person while the spar opponent is only a little red dotted circle." True, for the spar with a parent and for every arena pit fight, either way up. The game deliberately strips the opponent's identity in a bout so the fight cannot wound a real person, and the drawing looked the person up by that identity. The opponent now carries the face shown on the card, and the drawing uses it. I looked at the spar both ways up: two people now. I never saw this because my duel pictures were all of duels against named people, which were fine.

**The "let the captains lead" switch was off the edge of an upright screen,** and switching it on left the order buttons greyed with nothing visible to say why. It is now the first button in its row, and a row you have scrolled sideways no longer jumps back when you tap something.

**"A year has gone round" came a week short of a year** in ChatGPT's replay (105 days). The rule counts four turns of the season. The line now says "The seasons have gone round".

**Good news.** The replay confirms last cycle's mend by ordinary play: no early return, the scene came back on day 125, and "this reads naturally". The sacked town has its own picture: shuttered stalls, an overturned cart; I looked at it on the page both ways up.

**Checks.** Structure in order; cast list without mistakes; full play test passed last. Both new checks fail on the old code.

**Doubts.**
- A pit fighter with an invented name ("Brakka the Wall") is drawn with the looks of whichever real person lent the portrait. That matches the card but is still a borrowed body.
- Twice now an automatic run on a commit with no script change has failed one check and passed on the next. Both checks have chance in them; I have not pinned it down.
- The labels piling up in a crowded fight are still not looked at.

## Cycle 236, 31 December 2026: tapping places when the map is far out

No new word from the owner; nothing new from ChatGPT. All automatic runs for the last commit passed.

ChatGPT had reported that far out, a tap on a market town took the castle beside it. I measured and tapped. The icons are 10 pixels wide and 14 to 27 apart, and the tap already went to the nearer one. The fault was mine, from cycle 228: I made a tap on a written name go to that place, and far out a neighbour's name lies right across the icon. Tapping the centre of every castle and market town, the old code went to the wrong place 4 times in 15 sideways and 2 in 15 upright. Now a tap squarely on an icon wins over a neighbour's name: none wrong either way.

While there: far out, place names were written on top of one another. A name that cannot find clear room is now left out at that distance. I looked both ways up: names are readable; the large banner names still cross the places, which I left.

**Checks.** Structure in order; full play test passed last. The new check fails on the old code (three wrong) and passes on the new.

**Doubts.** Which name is left out depends on the order places are listed, not on importance; a castle's name could be the one dropped.

## Cycle 235, 31 December 2026: the skill wheel's small pictures

No new word from the owner; nothing new from ChatGPT. All automatic runs for the last commit passed.

ChatGPT had said the wheel's pictures cannot be told apart and that repainting would not help. I measured. With the whole wheel on screen the pictures are 8 to 19 pixels wide; zoomed in they are 24 to 44. So the whole wheel is a map, and the pictures are for the zoomed view. ChatGPT is right. The one thing I changed: steps not yet reachable were drawn at 42% strength, which made their pictures murky even zoomed in; they are now at 60%. I looked at whole and zoomed views both ways up: reachable steps still stand out, locked ones can now be read.

**Found while looking, not changed:** on a phone held sideways the whole wheel is taller than the screen, so only its top third shows until you scroll. That is a layout choice and goes to the owner.

**Checks.** Structure in order; full play test passed last (first run failed my own new check, which misread steps that carry no dimming at all).

**Doubts.** 60% was chosen by eye on two pictures.

## Cycle 234, 31 December 2026: nine people get their faces; a real year watched

No new word from the owner. ChatGPT recorded the sound of a battle and of a gate and asked for one picture slot; merged.

**Nine people had no drawn portrait, in every world.** ChatGPT found that the nine cast members who are neither man nor woman (Quill, Sable, Ash, Wren, Nim, Fen, Marlowe, Dirge, Rook) were always shown with the plain drawn-by-rule face, because the new portrait pieces exist only in a men's and a women's set and these nine were sent to an older, incomplete set. They now take their pieces from one of the two new sets, fixed per person, with the other tried if the first cannot show their look. No new artwork. I looked at eight of them before and after: before, flat faces unlike everyone else's; after, illustrated like everyone else's. This chooses drawing pieces only; who they are and how the writing speaks of them is untouched. I judged this a drawing matter and did it without asking; if the owner would sooner have a third set drawn for them, it is one line to undo.

**A picture slot for a sacked market town** is registered; until ChatGPT draws it the page shows what it shows now.

**A real year after a failed errand, by the game's clock, on the mended build.** A hero sworn to the Red Banner served every week. One forced failure on day 5. No return at any season's turn. The scene came back on day 131, the first time that person's turn came round after four seasons, opening "A year has gone round, and the same errand comes to you again." So the fault ChatGPT found last cycle is mended, shown the way it was found: by letting time pass.

**Sound.** ChatGPT's recording says a big field battle is about three times as dense as a gate and noticeably louder, without distortion. Whether that is too much only ears on a phone can say. On the owner's list.

**New tasks for ChatGPT:** replay the failed-errand year on this build; and an hour of ordinary life with the screen upright, since all its play so far was on its side and today's one real fault was upright only.

**Checks.** Structure in order; cast list without mistakes; full play test passed last. The new portrait check fails on the old code (nine missing) and passes on the new.

**Doubts.**
- Rook arrives late in a life and was not in the world I looked at.
- My year script cleared level-up choices by itself and never left the hall. A player's year has more in it.
- The tree-icon size (DT3-04) is still not looked at.

## Cycle 233, 31 December 2026: ChatGPT's five tasks came back, and one of them caught a fault of mine

No new word from the owner. ChatGPT finished D-T5 to D-T9 in the half hour between my cycles and reported in the handoff. I merged the reports and answered them.

**A fault of mine, caught by play: the "year later" second chance came back the next season.** ChatGPT failed Petra Morrow's check on day 26 and had the same scene back on day 28, opening "A year has gone round". It happened again with Brannagh. My staging in cycle 224 had jumped the calendar by hand and never let a season turn naturally. The cause: the game keeps an errand scene in a waiting slot until it has been answered, and judged "answered" by a mark that a first failure no longer sets. At the season's turn it offered the scene again. The slot is now emptied when any answer is given. My check now turns the season the way the game does; it fails on the old code and passes on the new.

**Small things mended from the reports.**
- The map button said "Enter Village" at a market town. Now "Enter Town".
- An order read "Tamsin Oake, the king's physician, asks. Tamsin Oake, the king's physician, uses more thyme..." The name is said once. "Herbs is made" is now "Herbs are made".
- A hero and her mother were both Yuna Im. No relative now shares the hero's first name.
- Withdrawing alone said "The rearguard buys the road with their lives." Alone it now says "You turn and run, alone, and they do not catch you a second time."
- The terms cards say who gives and who gets ("the Ashen Circle pays 185 gold from its treasury to the Crown of Halvern's (your own purse is not touched)") and when the truce ends ("until winter 813").
- Against a careful captain the plan screen said to wait, and thirty seconds in the fight said "Order an advance, or a charge." It now says to hold.
- The bold captain's advice promised "A line that holds will break them". ChatGPT held and lost. It now says the line "has the better of them".

**What ChatGPT's battles say against mine.** It followed the advice in three even fights and lost two (bold and careful). In my sample the player beat a bold captain 27 times in 30. The difference: its enemy had a hero as strong as the player's; mine had none. So my figures flatter the player, as I had doubted. The owner's question on the captains is the same question, with better evidence.

**Good news in the reports.** The market town "feels distinctly smaller than a walled town but its unique service, sight, NPCs, recognition and trade are real, not a reskinned village." A two-sack herb order was found, bought and delivered with three days to spare for 86 gold profit. The upright camera mend is confirmed.

**Unexplained.** One automatic run on a report-only commit failed the day-at-home check: after the training result, Continue left nothing on screen. I started sixty fresh lives and stepped the same thing: no failure. Six other runs passed. I do not know the cause.

**Checks.** Structure in order; cast list without mistakes; full play test passed last (the first run failed one check of mine that expected the old terms wording).

**Doubts.**
- The year-later return has still not been watched through a real year after a failure: ChatGPT's year was spent on the premature returns.
- I softened the bold advice on the strength of one fight.

## Cycle 232, 31 December 2026: one list of what is open

No new word from the owner. All automatic runs for the last version were green.

**One list.** The handoff had "still open" lines scattered over thirty cycle sections, some long since settled. Near its top there is now a single list, "Open as of cycle 232", in three groups: the owner's to decide (four lines), mine to do (six), ChatGPT's (three), and a record of what closed.

**The smallest of mine, done: arrows on the hint line.** In a gate, an arrow at the screen's edge points to a chest you cannot see. At the top it was held 70 pixels down. Upright, the status line wraps to two lines and the hint sits right there, so the word "chest" was written across the hint. The arrows now stay below wherever those lines end. Seen both ways up with two chests placed above the screen.

**The pale notice on the keep page, explained.** "Company: who marches with you" is the game telling a new player that the Company button has just appeared, the first time they enter a place. Intended; I had simply never read it.

**Checks.** Structure in order (the thousandth name); cast list without mistakes; full play test passed last. The new check failed at first because I ran the gate in the play test's hidden mode, where nothing is laid out; it now opens the gate on screen.

**Pace.** The approved list is finished and two questions wait on the owner. From here I run a cycle every thirty minutes, not every three.

**Doubt.** The open list is written from the handoff and my memory of today. Something from before cycle 200 may be open and not on it.

## Cycle 231, 31 December 2026: the played stretch upright; names on the field

No new word from the owner. All automatic runs for the last version were green.

**Five more play tests in fresh worlds: all passed.** The three red runs of today were checks of mine that depended on the world or on timing; with those mended, none failed in five.

**The played stretch again, phone upright, real taps.** Map tap; into a keep, where a hero who has sworn to nobody is offered the oath and no errands (as designed); herbs bought for 32 and sold for 44 in the next town; a gate for thirty seconds by dragging; bandits, shield wall, spoils. Every button was under the finger. No error.

**Names on the battlefield.** With seven squads the names still sat on each other ("Companions · Advance" over "Foot 3 · Advance"). The order is already written on the chips beside the field, so the field now shows the short name ("Foot 2") and writes the order only on the squad you have chosen, and on a reserve. Seen both ways up, with nothing chosen and with the horse chosen: clean.

**Checks.** Structure in order; cast list without mistakes; full play test passed last.

**Doubts.**
- The names rule has no check of its own; a later change to the field drawing could undo it unseen.
- On the keep page a pale banner ("Company: who marches with you") sat over the picture for a moment. It is a passing notice, but I did not find what raised it.
- A scripted stretch presses what I tell it to. It does not get lost, which is the thing a person does.

## Cycle 230, 31 December 2026: a played stretch with real taps, and a squashed battlefield

No new word from the owner. All automatic runs for the last version were green.

**Found and mended: on an upright phone the battlefield was squashed and taps landed in the wrong place.** While testing the plan screen upright I tapped the field to move the horse, and the horse did not move; the order changed to "Flank left" instead. The game measured the field's box once, before the order panel was drawn. Upright, the panel then takes most of the screen, so a field drawn for 744 pixels of height was shown in 175: flattened soldiers, flattened names, and a tap on the field that the game read as a tap much lower down. ChatGPT had reported "the field and labels are vertically compressed during deployment" and I had filed it as a layout note. It was a plain fault, in the old drawing as much as the new. The field is now measured again whenever its box changes. After: the horse moved where I tapped. Seen.

**A played stretch, real taps, phone on its side.** Tapped a castle on the map (route marked); bought cloth in Redwater Ford for 36 and sold it in Cinder Row for 46; stepped through a gate and dragged for thirty seconds (seven kills, a level, the gift card); met bandits, chose shield wall, won, read the spoils card. Every button was where the finger went; nothing covered, nothing cut off, no error. I did not play the hall: my script looked for "hall" and pressed a man called Winterhall.

**Gates upright, after last cycle's larger view.** The game's own bot, five runs each way up: health after a minute 99 to 100 on its side, 98 to 100 upright. No harm shown. The bot barely gets hurt at this rank, so a small difference would not show.

**Tried and taken back.** Framing the drawn plan screen on the two armies and not on the whole field: they stand almost a field apart, so it gained nine per cent. The narrow strip on a wide phone is still the owner's question.

**Checks.** Structure in order; cast list without mistakes; full play test passed last. The new check for the field's size fails on the old code and passes on the new: I ran it both ways.

**Doubts.**
- Upright, the plan screen's field is now right but small (about a third of the screen), because the order panel is long. That is layout, not a fault.
- Names on the upright plan field still pile over the enemy line when there are seven squads.
- I filed a real fault as taste two cycles running because the report said "compressed" and I did not look upright myself until today.

## Cycle 229, 31 December 2026: layout notes, and what drawn combat costs on the plan screen

No new word from the owner.

**A red run, my test again.** The play test failed on my branch and passed on main for the same version: "the save survives a reload (day 39, read back day 40)". The game saves itself once more as the page closes, and a day had turned in between. A save that is one day newer has survived. The check now stops the hero first and accepts the same day or the next.

**Squad names no longer sit on each other.** On the deployment field "Companions", "Foot 3" and "Bows" were written across one another. Each name now steps upward until it is clear of the others and of the heroes' names. Seen.

**Figures on an upright phone are a third larger.** Gates and duels were drawn at 0.45 scale upright against 0.69 on its side. Upright is now 0.60. The cost: the duel ring no longer fits across an upright screen and is cut by the edges, exactly as it already is cut top and bottom when the phone is on its side. Seen for gate and duel.

**Found while looking, not mended: the plan screen is worse with drawn combat on a phone on its side.** The drawn field is taller than it is wide, and the plan screen shows all of it, so on a wide screen it is an upright strip about 220 pixels wide with dark margins either side. ChatGPT reported this when the art was an experiment. Since today it is what every player sees. The old view looked down the field at an angle and filled the space. I made drawn combat the default on the owner's yes without having looked at this screen on its side; I looked at the running fight, which zooms in and looks fine. That was a gap in my looking.

**Not taken:** the title picture's crop, the small skill-tree icons, the density of battle sound. The first two are pictures and taste; the third needs ears.

**Checks.** Structure in order; cast list without mistakes; full play test passed last, with a new check on the gate view's size.

**Doubts.**
- The label rule has no check of its own.
- A larger gate view upright shows less of the floor to the sides: 600 units across where it was 800. I did not measure whether gates are harder upright as a result.
- In the upright gate picture the "chest" pointer sits on the hint line at the top left. Small, and not new.

## Cycle 228, 31 December 2026: tapping a place's name, and a larger battle sample

No new word from the owner. All automatic runs for the last version were green.

**Mended: tapping a place's name on the map.** ChatGPT tapped the words "Dawn Chapel" and was sent after a lord's company standing beside it. The game looked only at icons, and the company's icon was nearer the finger than the chapel's. Now a tap on a written name goes to that place, unless the finger is squarely on a company. My first check of this failed for a reason of my own: I had moved the company out of the hero's sight, so the game rightly ignored it.

**Left as it is: the outrun and talk lines** when a second band will join. They are worked out against the band in front of you, and the card now says in bold that another will join a fight.

**A larger battle sample: ten fights a cell, large companies (73 a side).** Player's wins out of ten:

| Enemy captain | Advance in line | Shield wall | All-out charge |
|---|---|---|---|
| Bold | 10 | 10 | 7 |
| Careful | 1 | 3 | 1 |
| Slippery | 3 | 9 | 4 |

- **The bold captain** won 3 of 30. Still nearly helpless.
- **The careful captain** won 25 of 30. At this size no plan beats it more than three times in ten. The advice I corrected last cycle (shield wall) is the best of a bad lot; with three fights a cell I had read it as 5 of 6. The smaller sample flattered it.
- **The shield wall** is best or equal in every row.

So the three tempers are not three kinds of problem; they are easy, hard and middling. I change nothing (the owner's word: no further depth for now), but these are the mends I would put to the owner:

1. *Bold:* its foot charges from 130 paces and arrives strung out. Let it charge only from close, so it arrives as a line. Changes: the bold captain alone.
2. *Careful:* it keeps a reserve AND waits behind its line. Make its patience shorter (it now waits 42 to 58 seconds), so that waiting it out with a wall works as the advice says. Changes: the careful captain alone.

**Checks.** Structure in order; cast list without mistakes; the full play test passed as the last step, with a new check for the name tap.

**Doubts.**
- The sample gives the player a hero and the enemy none. With an enemy lord on the field the careful captain would be harder still.
- The name's width is estimated from its letter count, not measured, so the tap area can be a few pixels off at the ends of a long name.

## Cycle 227, 31 December 2026: the fifth note, ChatGPT's next tasks, and a band that joined unannounced

No new word from the owner since the yes on drawn combat. (The scheduled note for this cycle still listed that question as open; it is settled, D-47.)

**The fifth state-of-the-game note is written** (`reports/director/State of the game, fifth note.md`): what was built since the approvals, each with its figure; what is not measured; what is open.

**ChatGPT's next tasks are in the handoff** (D-T5 to D-T9), under the owner's "you are free to ask more of them": play a market town cold, fail an errand on purpose and wait a year, win and lose a war under a banner, fight three battles by the advice line alone, and judge drawn combat moving.

**Mended: a second band joined a fight without warning.** ChatGPT met "2 Bone Stalkers, 5 Gate-spawns", chose to fight seven, and faced thirteen. The game lets a band of the same kind close by join in, and neither the card nor the odds said so. Now the card says: "Another band is close enough to join them: 8 more." and the odds count them. Staged: the same eight alone read as before; with a second band moved beside them the line appears and my chance fell from 0.56 to 0.19.

**Checks.** Structure in order; cast list without mistakes; the full play test passed as the last step, with a new check for the joining band.

**Doubts.**
- The same odds figure is read where other parties weigh the hero up, so they too now count a joining band. I did not measure whether bands chase more often as a result.
- "Outrun" and "talk your way out" on the card still speak of the first band only ("Charm against 8 of them").

## Cycle 226, 31 December 2026: drawn combat becomes the default

**The owner:** "Yes, make the drawn gate art the default. And I think chat also already drew the new 2d animation for the battles too!" Recorded as D-47.

**The owner is right about the battles.** The drawn field battle exists and sits behind the same switch as the gate art. One switch, three kinds of fight: gates, ring duels, field battles. So turning on the default turns on all three. I did not split them: the owner named both in one breath, and the switch stays in the menu for anyone who wants the old look.

**Built.** New games start with drawn combat on. A save from before today is switched on once when it loads; if the player then turns it off, it stays off. The menu line now reads "Drawn combat" and no longer says "experimental".

**Seen, both ways up.** A gate: drawn stone floor, drawn hero and monsters. A duel: both fighters drawn inside the ring. A field battle: drawn soldiers on a painted field, plan screen and fighting. No error and no falling back to the old drawing in any of them.

**Checks.** The full play test passed with drawn combat on from the start, which it had never done before. My first version of the new check failed: partway through, the play test presses buttons at random and had flipped the switch. I moved the "on by default" check to the beginning.

**Doubts.**
- On an upright phone the figures are small: the duel shows two fighters about a twentieth of the screen high. Dot reported this (DT3-06) while it was an experiment; now every player sees it.
- The drawn field battle replaces the 3D field. I looked at stills, not at it moving, and not on a real phone; I cannot say how smooth it is with 200 soldiers.
- Anyone who had deliberately left the switch off is switched on once. I could not tell "never touched" from "left off".

## Cycle 225, 31 December 2026: battle mends; the approved list is finished

No new word from the owner. All automatic runs for the last version were green.

**The play test in three fresh worlds.** Two of three passed. The third failed two checks, both for the reason found last cycle: they walked into "a village" that in that world was a market town. Mended the same way. On the way I found the market town's recruit button did not say what the player has when the purse is short; it does now.

**Battles measured.** Even sides (the player has a hero, the enemy none), middle and large companies, three fights each. Player's wins out of six:

| Enemy captain | Advance in line | Shield wall | Horse sent by hand | All-out charge |
|---|---|---|---|---|
| Bold | 6 | 6 | 6 | 3 |
| Careful | 3 | 5 | **0** | **0** |
| Slippery | 4 | 6 | 4 | 5 |

**The advice was wrong, and is corrected.** Against a careful captain the screen said: "Go forward in line, and keep your horse for the moment the lines meet." Keeping the horse and sending it as the lines meet lost six of six. The shield wall won five of six. The screen now says: "They will wait, and they keep men back. A charge spends itself on them. Form a shield wall and wait: they lose patience first."

**The reserve rule is now on the plan screen**: "Horse on Hold rides in as the lines meet. Only a reserve stays back." My first wording of both lines was longer and pushed two of the four plan buttons under the Begin button on a 360-high screen; I saw it in the picture, shortened both, and looked again.

**The bold captain: not strengthened, and I say why.** The old figure was that a bold captain never won (0 of 36). Today it won 3 of 24. I tried one mend, holding its horse until its foot closes so they land together: 4 of 24. With three fights a cell that is no difference, so I took the change out sooner than leave an unproven rule in the game. The owner approved "strengthen the bold mode"; that is not done.

**The approved list is finished.** Built: telling at the next meeting, Yield and powers on the ring, one errand a week, wars ending in terms, seven towns, the small tavern purse, the second chance after a failed check, the advice and reserve lines. Closed unbuilt: safe home seats and refuges. Not done: a stronger bold captain. By the owner's word (D-44) I add no further depth until told.

**Checks.** Structure in order; cast list without mistakes; the full play test passed as the last step.

**Doubts.**
- Three fights a cell is thin. "Careful beats a charge" (0 of 12) is solid; "wall beats careful" (5 of 6) is likely; the middle cells are not settled.
- The shield wall wins or ties in every row. One plan that is never wrong is a weak choice for the player.
- The test gives the player a hero and the enemy none. A lord's own company would do better than these figures.

## Cycle 224, 31 December 2026: a second chance after a failed errand check

No new word from the owner.

**An automatic run was red, and why.** The play test failed on `main` for last cycle's version and passed on my branch for the very same version. The failing check walks into "a village" and looks for field work. It took the first village in the world, and in some worlds that village is now one of the new market towns, which has no fields. So the test was wrong, not the game; the test now picks a plain village. This is a fault in my testing I should have foreseen when I turned villages into towns.

**Built: a failed check comes round again, once, a year later.** Before, any answer closed an errand scene for good, so one failed roll lost that piece of a person's story for the whole life. Now a first failure leaves the scene waiting. It does not block the scenes after it. Four seasons later it is offered again, and says so:

> A year has gone round, and the same errand comes to you again. Last time you said the wrong thing. The third barn holds twice what the Crown's tally says...

A success, a plain answer, or a second failure closes it. Staged with Brannagh's barn: failed ("You counted barns. Count barns."), still open, not offered at three seasons, offered at four with the added line, then closed after a success. Picture looked at.

**A choice I made and unmade.** I first added a rule that the scene would not return once the same person's next scene had been played, to avoid the story stepping backwards. Then I worked out that a hall's errands come round to the same person about once a season, so that rule would have meant the second chance almost never happened. I removed it. The cost: a returned scene can come after its sequel. For an errand that is tolerable (barns are counted every year); for others it may read oddly.

**Closed without building: safe home seats and refuges.** These were proposed when banners died fast (22 of 45 standing after three years). Since wars end in terms, 44 to 45 of 45 stand. There is nothing left for them to protect. I would reopen them if that figure fell below about 40.

**Checks.** Structure in order; cast list without mistakes; the full play test passed as the last step, twice (once before I removed the extra rule, once after), with a new check for the second chance.

**Doubts.**
- One general sentence is used for every returned scene. A line written for each of the 24 scenes would be better; I did not write them.
- A returned scene after its sequel is not staged for any pair; I do not know which pairs read badly.
- The red run shows my new play-test checks are only as good as the world they happen to get. Other checks may also depend on a lucky world.

## Cycle 223, 31 December 2026: the towns, played; the tavern purse made small

No new word from the owner. All automatic runs for the last version were green.

**A trader sent through the towns.** A simple model trader (buy what the town makes, fill orders, ride to whoever pays best) ran sixty days in eight worlds on the game before the new towns and after. It meets no bandits and pays no wages, so its gold is high in both; the comparison is what counts.

| | Four towns | Seven towns |
|---|---|---|
| Gold and cargo at day 60, from 200 | 1546 | 1891 |
| Orders filled | 6.6 | 6.8 |
| Towns visited | 4 of 4 | 7 of 7 |
| Days on the road per stop | 2.4 | 3.0 |
| Distance from a town to its nearest neighbour | 88 | 63 |

So a trader is about a fifth richer, visits every town, and rides a little longer between stops because the best buyer is now sometimes farther off. Orders filled barely moved: there are more kinds of order, but a carrier still fills about one every nine days. I left prices alone.

**The tavern purse.** The owner approved making it small. Winning the arm-wrestle or the darts paid 35 gold; it pays 15. It was already limited to once a week in each tavern, and that stays. Read on screen: gold 125 to 140.

**Raiding a market town now reads as one.** Before: "The village burns ... from barn to barn", and afterwards the page called it a village and offered smoked eel. Now: "The market is sacked. The watch breaks. Your people go from stall to stall while Millbrook bars its doors." And afterwards: "It has been sacked. The stalls are shuttered, the tavern door is barred, and nobody will meet your eye. The market opens again in 14 days."

**Checks.** Structure in order; cast list without mistakes; the full play test passed as the last step, with the town check extended (purse size, the sacked page).

**Doubts.**
- The model trader is not a player. It never gets robbed, never waits for a season, never gets bored. 1900 gold in sixty days with no danger is a ceiling, not an expectation.
- Orders filled did not rise. If trading still feels thin, the answer is in how orders are paid and timed, not in more towns, and D-44 says no new depth for now.
- I said "once a visit" to the owner and have kept "once a week in each tavern" because it was already there and is the stricter of the two for a traveller who comes and goes.

## Cycle 222, 31 December 2026: seven towns built

No new word from the owner. All automatic runs for the last version were green. Usage 24% on this model, 47% on all.

**Built, as the paper said.** One village beside each of the three heartland castles is now a small market town. I opened them by taps at both phone orientations and looked at the pictures:

> Inkmere, a market town under the walls of Halvern Keep, of the Crown of Halvern. It has no walls of its own: when Halvern Keep changes hands, so does this. Inkmere is known for its copyists.

Each has its tavern with its own name and keeper ("The Gilded Heron"), a market selling what it makes, a job board, the maker's service and one sight. On the map it has a small town icon and its name. Trades are now dealt for the whole island at once so no two towns share one.

**Measured.**

| | Before | After |
|---|---|---|
| Towns in a world | 4 | 7 |
| Kinds of goods made | 3 or 4 of 7 | 7 of 7, every world (10 worlds) |
| Written orders that can appear | 2 to 6 of 10 | 10 of 10 |
| Banners standing after three years, nine worlds | 44 of 45 | 45 of 45 |
| Sieges or captures of a market town | n/a | none |

**How it is made, in one line.** To the war it is still a village (no garrison, cannot be besieged, goes with its castle). To a visitor it is a town. That choice keeps the war code untouched, which is why the banner count did not move.

**A mistake caught by looking.** The first picture of Inkmere, a town of copyists, showed fish drying on racks: the village picture was being painted over the town's. Mended; the second picture shows book stalls.

**Owed items closed.** The tap test of the market, company page and battle screens found nothing unreachable. Deployment labels at 800 by 360 are readable; the hero's name overlaps one squad label and I left it.

**Checks.** Structure in order; cast list without mistakes; the full play test passed as the last step, with a new check (seven towns, seven trades, every order fillable, the page and its rooms, no garrison, shut when raided).

**Doubts.**
- I have not played a trading life through the new towns. The numbers say the goods exist; they do not say the routes are worth riding.
- A market town still lets the player recruit and raid like a village. Raiding a town with a tavern in it for "food and coin" may read oddly.
- The smaller tavern board is not built, and there are now seven taverns.
- The new towns share pictures with the old town of the same trade when both exist in the game's files; within one world no two towns share a trade, so a player sees each picture once.

## Cycle 221, 31 December 2026: the towns, measured and put on paper

No new word from the owner; the question about drawn gate artwork is still open and nothing is changed there. All automatic runs for the last version were green.

**Measured first, twenty fresh worlds.** Every world has exactly four towns. The game has seven kinds of goods. A world makes three or four of them. Cinder Row is always smiths and Salt Market always salt; Greywater is a port and repeats salt two times in three. A cloth town exists in one world of twenty. Of the ten written trade orders, between two and six can appear; usually three or four.

**The paper** is at `reports/director/Towns on paper.md`. In short:

1. No two of the old four towns share a trade.
2. Three new market towns, one beside each of the three heartland castles, where a village already stands. No walls, no garrison; they belong to the castle and change hands with it. They take the three trades nobody else has, so every world makes all seven goods and all ten written orders can appear.
3. Their names follow their trade: Tanner's Bridge, Leechwell, Inkmere, Beadgate, Millbrook.
4. Smaller than the old towns on purpose: market, tavern, maker, sight, job board.
5. No new artwork: the seven trade pictures and five tavern pictures already exist.

Nothing is built. The paper lists six tests I will run before calling it done, including the war measurement of cycle 216, because a new kind of place must not change how banners fare.

**One writing finding closed.** Two errand outcomes left the player holding knowledge the game later assumed. Now the princess says it: "The treasury pays a bill for thyme every month. More thyme than any kitchen uses. So this is what it buys. My father wrote that law." And Corvin: "A Hollow Court man counting our grain, and she knew. Then she is dealing with them behind the captain, and the next levy is where she will have to show her hand." Both read on screen.

**Checks.** Structure in order; cast list without mistakes; the full play test passed as the last step.

**Doubts.**
- "A village that is also a town" touches about twenty places in the code that ask whether a place is a town. That is where faults will come from.
- Three more taverns each with free board could make the first season too easy. The smaller, once-a-visit board the owner approved should be built in the same stretch.
- Not reached again: overlapping labels at deployment, and the tap test of the market, company and battle screens. Two cycles running; they go first next time or I say they are dropped.

## Cycle 220, 31 December 2026: orders nobody could fill; stock that refilled late

The owner withdrew the question about gate artwork ("Ah never mind. Maybe I was mistaken"). I told them they were not mistaken and asked whether to make the drawn version the default. No answer yet, so nothing is changed there. All automatic runs for the last version were green.

**Orders that could never be filled.** The other worker suspected it after a trading life: "The four concurrent orders asked for herbs and cloth; not one of those goods was offered at any of the four observed markets." It was right, and it was worse than a missing hint. A world has about four towns and seven kinds of goods. Orders were written for goods that no town in that world makes at all. A trader could carry nothing to fill them. Now a town only posts an order for goods made somewhere on the island, and the order says where, as far as the hero has seen:

> Over the going price. ... You carry 0 of 2. Ironware is made in Cinder Row and Redwater Ford.

or "You have not yet seen where ironware is made."

**A cost of that mend, stated plainly.** Six of the ten written orders, each with a person and a reason behind it (the shrine's fever herbs, cloth for forty orphans, the librarian's books), are for goods most worlds do not make. They will now seldom appear. That is honest, but it hides good writing. The cure is the approved town work: new towns should make the missing goods.

**Stock refilled late.** "0 left this season" stayed on screen after the season turned. Cause: the stock counted a season as thirty days and a season is twenty-eight. So it was two days late in summer, four in autumn, and later each season. Read on screen: 0 on the last day of spring, 6 on the first of summer.

**A card for the hero's own banner.** A sworn hero is now told once, on a card, when their banner's war ends in terms. Losing: "The war with the Ashen Circle is over, and it was not won. 137 gold is paid over, and a truce is sworn for a year. The banner still stands, and so does your oath to it." Winning: "They would not fight on: Redwater Ford is given up..." Picture looked at.

**The gate clock.** Last cycle's doubt is closed: the clock runs (5:29, 5:27, 5:24, 5:21 over ten seconds). My script had switched on the stand-in fighter, which waits to be stepped by the script.

**Checks.** Structure in order; cast list without mistakes; the full play test passed as the last step, with a new check for all four changes.

**Doubts.**
- With fewer kinds of order, a trader's season is thinner until more towns exist.
- The peace card shows on the map only. A hero who sits inside a town page sees it on leaving.
- Not reached this cycle: one writing finding, overlapping labels at deployment, and the tap test of the market, company and battle screens.

## Cycle 219, 31 December 2026: the owner asks why the gates still look plain

**The owner wrote:** "I see the survivors part is still with no graphics update, so you want chat to take care of the artworks of the mobs and bosses and mob attacks?"

**What I found.** The artwork already exists. The other worker drew a stone floor, six kinds of monster, all fifteen gate lords and motions for all sixteen weapons. It is behind a switch in the menu, "Illustrated combat (experimental)", and that switch is off unless the player turns it on. I opened the same gate both ways and looked at both pictures: off, brown dots on a dark grid; on, a drawn hero, a skeleton and a chest on flagstones. So the owner sees plain shapes because of a default, not because art is missing. I asked the owner whether to make the drawn version the default. I did not change it: it is marked experimental by the worker who made it, and the other worker's own review (below) says the drawn figures read small on an upright phone.

**Mended this cycle, each read on screen.**
- After talking to someone from their page, Continue comes back to their page. Before, it dropped to the town. Staged with Brannagh: Talk, "Encourage her", Continue, her page again.
- The card for defending a wall now says who is stronger: "By strength, not heads: theirs about 6660, yours with the garrison about 4303. They are much the stronger; the postern is no shame." Before, it gave head counts only, and 60 against 42 looked safe when it was not.
- A child of the written cast is no longer drawn with a moustache (the eight-year-old Ashby).

**The other worker finished its picture-and-sound review**: seven findings. One mended (the moustache). The rest are about size and layout: the title crops out the eye in landscape, skill-tree pictures are 8 to 19 pixels, deployment labels overlap, gate figures are small on an upright phone, a big battle fires many sword sounds. Not taken yet.

**Checks.** Structure in order; cast list without mistakes; full play test passed as the last step, with a new check.

**Doubts.**
- The strength numbers (6660, 4303) are on a different scale from the "Power 81" a player sees on their own page. The verdict in words is what matters; the numbers may confuse.
- In both gate pictures the clock read 5:30 after nine seconds. I did not find out whether the fight was waiting on a hint or the clock was stuck.
- Still open from earlier lists: a trade order naming goods nobody nearby makes; stock refilling late; one writing finding; no card when the hero's own banner yields.

## Cycle 218, 31 December 2026: every control tapped by position; the storm of a last hold staged

No new word from the owner. All automatic runs for the last version were green. The other worker finished its third cold life (68 days, a fighting life) with four more findings.

**The sweep.** After last cycle's fault I tested every control the way a finger does: take its centre on the screen and ask the browser what lies there. Twelve screens, both phone orientations. Result: no second fault of the chip kind. Every control in view on the top layer is what a tap lands on. One small thing found and mended: a passing notice ("toast") swallowed taps on whatever lay under it for the seconds it showed; taps now pass through it. The play test now repeats the sweep on the map and a town page on every run.

**The storm of a last hold, staged by taps at last.** My staging last cycle failed because I had placed the hero beside the town instead of at its gate; the game was right. Done properly, it showed a real fault: a hero with no banner who stormed a banner's last hold was given a company banner of their own ("Im Company", title "Banner Lord") though the place was not taken. Now:

> **The Hollow Court asks for terms.** With your ladders on the wall of Salt Market, the Hollow Court sends out a chest. It is their last hold, and they would sooner pay than lose it. You take the gold and draw off. Their chest +150 gold.

A sworn hero gets the other wording ("The gold is taken and a truce is sworn for a year"). In both cases the siege is lifted, the hero stands outside, the banner keeps its land.

**The third life's findings.**

| Finding | Now |
|---|---|
| A map tip ("Choose an ambition from the chip...") lay across the ring during a fight, twice | No tip is raised during a fight; one already showing is put away. Picture looked at: clean ring |
| Buying the talking sword gave chainmail | It gives a weapon named "The Pawnshop Sword" |
| "None of your 0 went down" for a hero alone | "You stood alone." |
| Yield and powers hard to find on the ring | Already answered by cycle 214; it played the version before. Seen again: "You 88 · Garrick 1104", Yield beside Pause |
| First gate: 377 killed, 2 gold | Noted. I am not changing gate pay on one life played by a script |

**Checks.** Structure in order; cast list without mistakes; the full play test passed as the last step, with the new sweep check.

**Doubts.**
- The sweep did not reach the market, the company page, or the field battle's plan and running controls. Those are owed.
- On an upright phone the tip banner lies over the Wait and speed buttons until "Got it" is pressed. That is by design, but it is in the way; I left it.
- The sweep tests the centre of each control. A control half covered would pass.
- No card yet tells a sworn hero when their OWN banner yields land or buys peace; only the news strip says it.

## Cycle 217, 31 December 2026: the other worker played two lives; one real fault found

No new word from the owner. All automatic runs for the last version were green.

**The other worker played a sworn life and a trading life cold, sixty days each, and filed eleven findings.** One of them uncovered a fault I had missed for a long time.

**The fault: most of the chips on the map could not be tapped.** It reported that tapping "5 skill points to spend" sent the hero riding. I tapped it with a real tap: the tap went straight through to the map, every time, at any height. The cause is one line of styling: only the ambition chip accepted taps. "Skill points to spend", the gate chip and "News of ..." all let the tap fall through. My own test scripts never saw it because they press buttons directly, not by a tap at a place on the screen. Mended; I then tapped each chip for real: "5 skill points to spend" opens the skill tree, the gate chip opens the gate, and the hero stays where they are.

**Also mended, each read on screen:**

| Finding | Now |
|---|---|
| The Serve button sat below the bottom of the screen in the hall | It sits directly under the oath line; its title is visible without scrolling (picture looked at) |
| The hall kept paying for services while a siege waited outside, and the days did not pass | "Nobody in the hall is thinking of errands. Something outside will not wait: close this page and see to it." No Serve button until it is dealt with |
| A failed job said "The notice goes back on the board" and it did not | "Someone else will take the notice down." |
| An investment offer showed no price; the player lost 100 gold blind | "Buy in · stake 100 gold" and "Buy in, and audit the books yourself · stake 60 gold" |
| "the third person she thoughts of first" | "the third person to be thought of first" |

**Answered but not mended** (each has a line in the handoff): the siege-defence card shows headcounts and no powers; after a talk the game returns to the hall instead of the person's page; a trade order can ask for goods no town the player has seen makes; map labels are not tap targets; a second band can join a fight unannounced; stock refills a few days after the season turns.

**Its sworn life agrees with my own finding of cycle 211:** "repeated hall service after the first scene cycle felt grindy". That was before one errand a week.

**Not done, and I say so plainly.** The card for a hero storming a banner's last hold is still not staged by taps. My script's taps on "Lay siege" did nothing and I ran out of time finding out why. That may itself be a fault in the game or only in my script; I do not know yet.

**Checks.** Structure in order; cast list without mistakes; the full play test passed after the last change, with a new check (every chip takes taps; no errand while something waits outside; stakes shown).

**Doubts.**
- The chip fault means every player so far could reach the skill tree, the gate and the news only by other routes. Some of what I took for players ignoring those chips in earlier notes may have been this.
- I rely on scripts that press buttons directly. Any other control that looks tappable and is not would be invisible to me in the same way. A sweep that taps every visible button by position is worth one cycle.

## Cycle 216, 31 December 2026: a lost war now ends in terms

No new word from the owner. Built on their direction D-41: "factions, should also last longer in general. If someone loses a war, they can be sued for territory or money, one war shouldn't mean destruction."

**The design, as built.**
1. **A war ends when one holding changes hands.** The loser yields it, and the two swear a truce of a year (four seasons) in which neither can declare on the other. Tidings: "The Red Banner yields Bramford to the Crown of Halvern. A year's truce."
2. **A banner down to its last hold pays instead.** The hold is not taken; half its treasury (at least 60 gold, if it has it) goes to the victor, and the same truce follows. Tidings: "The Crown of Halvern buys a year's peace from the Ashen Circle: 139 gold."
3. **Only the third such defeat can end a banner.** It can buy peace at its last hold twice. The third time, the hold falls and the banner is broken as before.
4. **The hero is treated the same.** Storming a banner's last hold now ends with a card: "With your ladders on the wall of ..., the ... sends out a chest. It is their last hold, and they would sooner pay than lose it."

**Measured: nine worlds, three years each, before and after.**

| | Before | After |
|---|---|---|
| Banners still standing after three years (of 45) | 22 | 44 |
| Worlds where the Crown was destroyed | 4 of 9 | 1 of 9 (its third defeat, day 286) |
| Wars declared, per world | 2 to 5 | 3 to 6 |
| Wars that ended with a holding yielded | 0 | 27 |
| Last holds bought off with gold | 0 | 8 |
| Banners holding nothing at the end | 23 | 1 |

Before, a typical world was two banners by year three. After, it is five, most of them smaller: a typical end is one strong banner with four or five holdings and four with one to three.

**Seen on screen.** The gold line on the map's news strip, whole, after I shortened it: my first wording ran off the end ("...for 137 gold. A t"). Picture looked at.

**Checks.** Structure in order; the full play test passed after the last change, with a new check (a holding yielded and a truce; no new war during it; a last hold bought off; the third defeat ends the banner). One older check assumed a last hold always falls; it now sets up the third defeat.

**Doubts.**
- 44 of 45 may be too safe. A world where almost nothing falls in three years could feel as dead as one where everything does. The dials are the truce's length (a year) and how many times a last hold can be bought off (twice); both are single numbers.
- This also slows a conquering player: one holding per war, then a year's truce with that banner. With five banners there is always someone else to fight, but the late game ("a whole kingdom") will take longer. I have not measured a player's conquest.
- When it is the hero's own banner that yields or pays, the player gets only the news line. A card of its own is owed.
- I did not stage the hero's new card at a last hold by taps; it is covered only by reading the code. That breaks my own rule and is first next cycle.
- "Home seats safe for two years", the next item, may now be unnecessary: nothing was destroyed before day 286 in nine worlds. I will measure before building it.

## Cycle 215, 31 December 2026: the other worker's first findings, mended

No new word from the owner. I did not start on wars this cycle; this came first.

**The other worker read all my writing and reported ten findings within the hour** (its task D-T1, report only, as asked). They were good. Eight are mended, one part-mended, one open.

| Finding | What was wrong | Now, read on screen |
|---|---|---|
| 1 | Rurik Drake said "And the marks were cut by hand, you say. Not sent." even when the hero never found that out | He says it only if the closer look succeeded. Otherwise: "Six. I will have their names from Oswin..." |
| 2 | Ysolde Vael told the ford's secret "for the first time" twice | After the tally: "She told you a little of it over a tally once. This time she tells all of it." |
| 3 | Corvin Ashdown "turns the ring on his finger", the ring he hides in his boot | "turns his cup round twice" |
| 4 | A ring thrown in the ford rolled out of his boot later | That scene is skipped once the ring is drowned |
| 5 | Lucan Moyong named "all thirty-one" trees after the row made thirty-two | "He tells you all thirty-two... 'Nobody has ever asked for all of them'" |
| 6 | Kael Dokgo's first scene remembered an earlier field | "The first field you staked for him this week" |
| 7 | "The king is dying" after the king's death | Corvin: "The king is dead, and never knew." with no "Show the king"; the physician's packet scene is skipped |
| 9 | Nari Seo's earned answer sat beside a near-copy | The earned answer replaces "Stand beside her"; the same for Ysolde Vael's "Pay them" |
| 10 | A question ending in a full stop; "reads it twice" too often | The question mark; one repeat varied. Part done |
| 8 | Two later options assume knowledge an alternate answer did not give | Open. Needs a bridging sentence; not yet read on screen |

**One of my mends was wrong the first time and the screen caught it.** Finding 2 still showed the old line: the text is filled with "she" only after my rule ran. Corrected, read again.

**A side effect worth having.** A scene that no longer fits (a dead king, a drowned ring, a prince who is gone) used to block every later scene for that person. Now it is passed over.

**The failed run on main.** The play test failed on the other worker's report-only commit, in my own check "an errand is told in full once...". Cause: the check serves many times in a row, the road between services can throw up a chance interruption, and the game then rightly refuses the next service. The check now clears such interruptions. Not a fault in the game. (Row for the failure table: cycle 215, main, 10a6f51, loose check, mended.)

**Checks.** Structure in order; cast list without mistakes; the full play test passed after the last change, with a new check covering six of the mends.

**Doubts.**
- I answered ten findings in one sitting. Each mended line was read on screen once, in a staged state, not met in play.
- Removing "Pay them" and "Stand beside her" when the earned answer exists takes a choice off the card. The earned answer leads to the same end with a closer bond, so nothing is lost but the plainer wording.
- Wars that end in terms, the largest approved change, is still untouched.

## Cycle 214, 31 December 2026: the way out is on the ring; one errand a week

**The owner wrote three more times.** "Yes I confirm them all and seeing as this is the last thing in terms of depth fi gameplay we're adding, for now. What should we use chat gpt for? Play testing, debugging, polishing?" Then: "Yes, write the task list for chat gpt in the handoff. I will also directly order it to obey these new things you're asking". Then: "Ok once they are done with these tasks, you are free to ask more of them". Recorded as D-43 (the six liberties stand), D-44 (the approved list is the last depth for now), D-45 (the task list for the other worker, now in the handoff) and D-46 (I may set it more when it is done).

**A correction I made to myself in front of the owner.** I had told them the towns' own look and the skill icons were still bare. Before writing the task list I counted: all 288 picture slots are drawn. The list I wrote asks for eyes instead: read my writing against the cast, play cold and report, look at each picture in place.

**Built, two of the approved changes.**

*The ring.* In single combat the top of the screen now reads, for the favour fight, "Single combat · Too far · You 82 · Ysolde 593", and a "Yield" button sits beside "Pause". Pressed with a real tap from the ring: "You run. It is not a story you will tell. Ysolde Vael does not follow. Fame -4 · Health -10%". The pit shows "Yield" too (it always allowed it) and no powers, since the pit matches you. Picture looked at: both buttons clear of the bars, the line readable.

*One errand a week.* After a service, the hall is shut until seven days after it began. The keep's page says: "The hall has nothing more for you for 2 more days. One errand a week." Staged by taps: served on day 0; on day 5 the Serve button was gone and that line stood in its place. Picture looked at.

**Checks.** Structure in order; cast list without mistakes; the full play test passed after the last change, with a new check for each of the two.

**Doubts.**
- I did not measure thirty days of serving as I had promised: my script failed to pass the idle days on the map. By arithmetic it was six services in thirty days and is now four or five. A played count is owed.
- "Yield" on the ring is one tap with no second question. A slip of the thumb costs 4 fame and a tenth of health. It sits in the top corner, away from where thumbs play; a phone will say whether that is far enough.
- A spar could not be staged this cycle, so I have not seen whether it shows "Yield". The rule for when yielding is allowed was not changed.
- The two idle days a week are meant to send the hero out of the hall: to the people they have something to tell, the job board, a gate. I have not yet watched a life use them so.

## Cycle 213, 31 December 2026: the owner answers; the first approved change is built

**The owner wrote, twice.** First: "So how are we doing?" and then asked me to put the older questions again. Then:

> "So I accept all your recommendations to these proposals and the ones in the message before. With a caviat that factions, should also last longer in general. If someone loses a war, they can be sued for territory or money, one war shouldn't mean destruction. I give the extra directive that o ne you've tested the towns and are happy with that, you should expand on that without asking for permission"

Recorded as D-40 (the recommendations, approved), D-41 (factions last longer; a lost war ends in terms of land or money, not destruction) and D-42 (the towns: once tested and I am satisfied, expand without asking).

**Built this cycle: the first one, a quest opening at the next meeting.** Until now a person heard what the hero had learned only at a season's turn, and only if the hero was beside them then. Now, once the hero is known and trusted enough, the person's page says "She will hear it now." with a button, "Tell her now · What you learned, said to her face". Pressing it opens their quest at once. From afar the page says "He will hear it the next time you meet."

Staged by taps, three cases, each read on screen:

| Case | What the page said | Pressed | What followed |
|---|---|---|---|
| In a hall (Liora Yoon) | "You have something to tell her. She will hear it now." | "Tell her now" | Her quest, with the earned first answer: "Healed or convinced, he will breathe. Ask the carter which he would rather have" and its result. |
| On the road (Dorian Graves, from "Speak with Dorian") | "He will hear it now." | "Tell him now" | His quest, earned first answer: "Because you want to know whether she knows who barred the doors". |
| From afar | "He will hear it the next time you meet." and the ride button | no button offered | nothing, as it should |

One picture looked at (Liora Yoon's page: the line, the button under it, nothing cut off). The old season's-turn rule still runs beside this; I did not touch it.

**The played life I had planned** ran to day 50 under the Crown before your answer arrived. The stand-in fighter won five pit fights out of five. The hero found the door-marks behind the ford on day 42 and was riding to Rurik Drake when time ran out. It no longer matters for the question it was meant to settle.

**Checks.** Structure in order; cast list without mistakes; the full play test passed after the last change, with a new check for this button (not before trust, not from afar, present beside them, opens the quest).

**What I will build next, in this order:**
1. "Yield" on the ring and the two powers under the bars.
2. One errand a week from each hall.
3. Wars that end in terms (D-41), then home seats safe for two years, then the refuges.
4. A failed errand check returns once, a year later.
5. The three battle mends.
6. The tavern's free board, small and once a visit.
7. Two or three towns on paper, then built, tested, and expanded (D-42).

**Doubts.**
- "The ones in the message before" I read as the two newer proposals (this one and "Yield" on the ring). That message also listed six liberties I took with your stories "to confirm or strike". I have not taken your answer as confirming those; they stay as written until you say.
- The button costs no action for the day. Talking does. That felt right for something earned, but it is my choice.
- D-41 is the largest of these by far: it changes how wars end across the whole world. I will measure how long banners last now, build terms, and measure again before saying it is done.

## Cycle 212, 31 December 2026: second scenes for Ysolde Vael and Nari Seo

No new word from the owner. Both automatic runs for the last version were green.

**Built.** Two more people have a second scene, each drawn only from the owner's entry for that person, and each used at once as a first answer in that person's own quest. Nine of the fifteen now have two scenes; twenty-four scenes in all.

| Person | Scene | The checked answer, when it succeeds | Then, in their quest |
|---|---|---|---|
| Ysolde Vael | "The last night": she is awake over the map of Redwater Ford and asks "Do you sleep?" | "'Four hundred men,' she says. 'They held that ford for me. I count them, and I never get to the end.'" | A new first answer: "You count four hundred every night. Pay it for them, and stop counting". It ends as "Pay them" does: "The Crown and the Red Banner are less at odds." |
| Nari Seo | "Not a report": in her satchel with the nine names is the report the Circle wrote about her village. "Go on," she says. "Ask." | "'They came two days late and they wrote a report... writing it down feels like having come.' She buckles the satchel. 'I will not write one.'" | A new first answer: "You said you would not write a report. Then read them, and I will stand there". It ends as "Stand beside her" does, with a closer bond. |

**Read on screen before saving:** each scene with the roll forced to succeed and to fail, and each quest with its new answer pressed. One picture looked at (Ysolde Vael's success card: whole, nothing cut off). The failures read: "'Culverts,' says Ysolde Vael, and reads the tally standing up." and "'To remember the handwriting,' she says, and that is all she says."

**Checks.** Structure in order; cast list without mistakes; the full play test passed after the last change, with both new scenes added to its second-scene check.

**Doubts.**
- Two small liberties with the entries, for the owner to confirm or strike with the earlier four: Nari Seo still carries the Circle's report; and her line "writing it down feels like having come" is my reading of why she joined.
- The new quest answers lead to results the quests already had, so they change nothing about pace; but they are also the best answers, with no roll. A player who earned the scene simply gets the good ending. That may be too easy.
- As cycle 211 showed, none of this is met in free play until a quest opens, and quests rarely open. I am adding rooms to a house whose door sticks. That door is the owner's to decide.

## Cycle 211, 31 December 2026: a free life to day 54, and what it shows about being heard

No new word from the owner. No code changed. Both automatic runs for the last version were green.

**The "half-second card" does not exist for a player.** Pressed with a real tap and photographed at 50, 200, 400, 700 and 1200 milliseconds, looked at: the ring is up at 50 milliseconds and nothing else is ever on screen. The card with Strike, Guard and Feint sits underneath, unseen; my scripts had been pressing a hidden button. So there are not two fights for one scene, and nothing to mend. The ring also gives a line of advice I had not noticed: "Ysolde. Slow and wide. Stay out of the swing and step in after it."

**A free life, at last a long one.** Nothing staged. The hero yields in the ring to anyone half again stronger, lets the game's stand-in fight otherwise, and does what the screen says about people. It swore to the Choir of Dawn and lived to day 54 when my time ran out.

| Day | What happened |
|---|---|
| 2 | Sparring with the foster father: the driver yielded (he is four times stronger). Mine to fix: a spar is not a fight to flee. |
| 12 | Liora Yoon's errand, then **"The carter's arm"**. Checked answer, success: "'Healed, or only convinced,' she says. 'I have wondered.'" The card: "Dorian Graves would want to hear this." |
| 12 | Hall: "You have something to tell: Dorian Graves · their company near Kingsgrave". Pressed; rode; met his company the same day. |
| 12-13 | **Five talks on the road**, each from "Speak with Dorian". On the fifth: "Dorian Graves is quiet for a while, and then, without being pressed, tells you..." His past, told. He "raises a hand in greeting" now. |
| 14 | Liora Yoon in the hall: one talk and she tells her past too. Her page: "She will hear it when the season turns, if you are with her then. She leads a company and will not wait: stay beside it." |
| 19 | Dorian Graves's errand, then **"One question"**. |
| 24 | Oswin Thornbury's errand, then **"The side that is not asked"**. Failed: "'A man who needs a bed,' Oswin says, and hands you the next loaf." |
| 29 | Liora Yoon again (no scene left), a chance scene, and a breakthrough to rank D. |
| 34 | Dorian Graves, **"No sixth hearing"** (built in cycle 206, met here unstaged). Failed: "'The sea,' says Dorian Graves. 'Burn it.'" |
| 39 | Oswin Thornbury, **"What was in the sacks"** (cycle 199, unstaged). Success: "He gives them like a roll-call, and answers 'dead' to four of them himself." |
| 44-54 | Three more services. Standing 9. The hall now lists three people: "You have something to tell: Oswin Thornbury · Dorian Graves · Liora Yoon". |

**Did any consequence arrive? No. And this time it is not only my driver.** By day 19 the hero had done everything the screen asked for two people: found the thing, ridden out, talked until each told their past, been told "she will hear it when the season turns, if you are with her then." Then it went on serving in their own hall, a week at a time, for thirty-five more days. At least one season turned. Nobody heard anything, because at the turn each of them was out with a company and the hero was in the keep.

Part is my driver: it chose "Serve" over riding out to stay beside Liora Yoon. But look at what a player is asked to choose between. Serving is the life: fifty gold and a step of standing each week, and it is how the scenes arrive. Being heard needs the hero to stop serving and trail a marching company until an unseen date. The hero who works hardest for the Choir is the one least likely to be heard by it. Three people were waiting by day 49 and the list only grows.

**This is the plainest case yet for the first question in the sixth note:** when the hero has something to tell and the person will hear it, let the telling happen at their next meeting, in the hall or on the road, instead of at a season's turn. I have not built it. It changes when a quest opens, which is pace, and it is yours to say.

**Also seen.** Five scenes in seven weeks under one banner, two of them second scenes: a hall no longer runs dry in three services. The second scenes arrived in the right order after the first.

**Doubts.**
- One life. A player who reads "stay beside it" might simply do so; I am arguing from what the game rewards, not from a person's choice.
- The driver yielded a training spar, and it did not fight any real duel, so the stand-in fighter is still untested in a played life.
- I did not look at what the hero's standing of 8 brought ("one who has served is given something to hold"): the driver pressed past it.

## Cycle 210, 31 December 2026: I measured the wrong fight. The real one, measured

No new word from the owner. No code changed. Both automatic runs for the last version were green.

**Correction to cycles 205 and 209.** A player led into a fight by a scene does not get the card with Strike, Guard and Feint. That card shows for about half a second and then the game opens **the ring**: single combat in real time, "Stand where the ring is bright and your blows land in full." My scripts pressed buttons inside that half second, so "Run works ten of ten" and "a hint-following hero wins ten of ten" were both measured on a screen no player uses. The table of Strike, Guard and Feint in cycle 209 is real code, but it is not the fight a player has. I found this only because the picture from cycle 204, which I had taken and not looked at, shows the ring. Looked at now: a wide ring, the foe at the centre in a bright band, the hero a dot outside it, two bars, "Single combat · Too far", and one button, "Pause".

**The real fight, staged and read:**

| Question | Answer, from the screen or the game's own state |
|---|---|
| Is there a way out? | Yes, but not on the ring. "Pause" opens: "Paused · Single combat with Archive Warden. · Go on · **Yield** · You walk away from it". Pressed, both fights: "You run. It is not a story you will tell. ... does not follow. Fame -4 · Health -10%". |
| Can an equal fight be won? | The game's own stand-in player (the one the play test uses in gates) won the Archive Warden five times of five, in 40 to 49 seconds, at full health. |
| What if the player does nothing? | Equal opponent: dead in 17 seconds. Ysolde Vael (power 568 against 91): dead in 11 seconds. |
| Does the ring show the two powers? | No. The half-second card did. The ring shows two bars and the opponent's name. |

**So, plainly.** The archive is a fair fight for a player who moves. The favour ("Go with her") puts a new hero in a ring with someone six to eight times stronger, with about eleven seconds, no figures on the screen, and the way out behind a button marked "Pause". My worry of cycle 204 was right in kind and I then talked myself out of it on a false measure.

**Proposal for the owner, not built** (it replaces the one in cycle 204): in single combat, put "Yield" on the ring itself beside "Pause" whenever yielding is allowed, and show the two powers under the bars. Two small things on one screen. They change nobody's strength. I would decide this second, after opening a quest when earned.

**Why no played life this cycle.** The life needs a hero who can fight the ring, and my fighter was built for the card. The game's stand-in can be switched on by a script; next cycle the played life uses it, and yields when the other is more than half again stronger.

**My errors, added to the list in the sixth note:** two cycles' findings measured on a half-second screen; a picture taken and not looked at for six cycles.

**Doubts.**
- The stand-in is not a person. Five wins at full health says the fight can be won cleanly, not that a first-time player's thumbs will.
- "Eleven seconds" is a hero standing still. A player who backs away lasts longer; I did not measure how long.
- I have not checked whether the half-second card can be seen by a player at all, or whether a quick thumb can press "Strike" on it and get the other fight.

## Cycle 209, 31 December 2026: a new hero who follows the hints wins an equal fight, ten times of ten

No new word from the owner. No code changed. All automatic runs for the last version were green (play test on both branches, and the phone build), so the death-in-a-town mend and the gate fix both held.

**Last cycle's three deaths were my fighter's mistake, entirely.** It answered "draws back for a crushing blow" with Strike, the worst answer there is. With the fighter corrected to press what the screen's own hints name:

| | Result |
|---|---|
| Fights (new hero, day 1, Archive Warden at equal power) | 10 |
| Won | **10** |
| Turns to win | 3 or 4 |
| Hero's health at the end | 84 to 90 of 100 |

One fight as the screen told it: "Your opponent gathers power, briefly open." Strike. (100 against 100%.) "Your opponent draws back for a crushing blow." Guard. (94 against 60%.) Again a crushing blow, Guard (90 against 38%); again, Guard (86 against 10%). "Archive Warden is beaten. You turn the blow aside and answer it. You deal 27 and take 5."

So the first fight a friend can lead a new hero into is fair, and generous to a player who reads the screen. The doubt I carried for two cycles is answered. I raised it from my own tool's fault, again.

**The duel's rules in one place** (read from the code; the game shows them only a line at a time):

1. Each turn the opponent shows one of four intents: "draws back for a crushing blow", "raises a careful guard", "gathers power, briefly open", "is gathering something terrible".
2. You answer with Strike, Guard or Feint (or a skill, a potion, your once-a-fight great power, or Run).
3. Each pairing has fixed figures, damage dealt and damage taken, before strength is weighed:

| | crushing blow | careful guard | briefly open | something terrible |
|---|---|---|---|---|
| Strike | 14 / 24 | 7 / 8 | **30 / 6** | 10 / 44 |
| Guard | **20 / 4** | 3 / 3 | 3 / 22 | **8 / 7** |
| Feint | 8 / 18 | **28 / 5** | 12 / 12 | 6 / 44 |

4. So: Guard a crushing blow, Feint a guard, Strike when they are open, Guard the terrible thing. The buttons say the first three ("Best against a charge", "Best against a heavy blow", "Best against a guard"); the fourth is said on the opponent's line ("Guard, or stop it cold with a stun").
5. A right answer builds Momentum, up to three: each level makes your blows land 15% harder. A wrong answer loses all of it.
6. Both sides' figures are then scaled by the two powers. At equal power the table is what happens.
7. The wrong answer to "something terrible" costs 44, nearly half a life in one turn. It is the one line a player must not misread.
8. Run always works (ten of ten against an equal, ten of ten against one eight times stronger), at Fame -4 and Health -10%.

**What this means for the owner's battles question:** nothing new to decide. The duel teaches by its buttons, and a careful new player wins. The lesson is for me: three cycles of worry (204, 205, 207) came from tools that could not fight.

**Not done:** "Stand under it"; sketches for Ysolde Vael and Nari Seo. My fighter does not yet press the button on the win card (it did not recognise it), which it must before it can go into a played life.

**Doubts.**
- Ten fights against one opponent at equal power. Against a stronger one the table is scaled and I have not measured how fast it turns.
- "Something terrible" did not come up in these ten fights, so the costliest misread was not tested on screen.

## Cycle 208, 31 December 2026: the fault behind the failed run, found and mended

No new word from the owner. Both automatic runs for the last version were green, so the gate walk's fix held on its first two tries.

**The fault.** Last cycle the automatic play test saw script errors during random button presses, and I could only say that something had acted when there was no living hero. Reproduced here in three tries:

- A hero stands in a town (or a keep) with its page open.
- The hero dies.
- The game clears the hero, and then the open page tries to draw itself for a hero who is gone. It throws: "Cannot read properties of null (reading 'tier')", from the town page's own drawing. Every redraw after that throws again.

With only the map open, a death raised nothing. So it needs a page open at the moment of death, which random pressing can manage (a fight entered from a town, lost) and a player can too.

What a player would have seen: I cannot say for certain, because in my staging the error stopped my script before any picture. At best a frozen town page under the death card; at worst no death card.

**The mend.** When a life ends, open pages are closed. One line, in the function that ends a life, with a note saying why. Not a catch-all: the page has nothing to show for a dead hero, so it should not be open.

**Staged after the mend,** with a town page open and again with a keep page open: the hero dies, no page remains, no script error in the next second and a half, and all 39 visible buttons pressed once each raise none. Picture looked at: the death card stands alone and whole ("Minjun Thatcher · The Brief Candle · Died at 15 ... Your soul keeps 2 points for the next life. · Be reborn in this world · Stay as the Watcher").

**A new check** in the play test: a hero dies with a town page open; the page must close and the screen must still draw. Full play test passes here.

Row for the failure table (cycle 123): "script errors in random play, main, 9b37349. Cause: an open site page drawn after the hero's death. Age: unknown, likely old; found only because random presses happened to die in a town. Lesson: the play test's error line should carry the trail (added cycle 207); a fault seen once in a random run is still a fault."

**Not done:** the fighter that reads the fight screen properly; "Stand under it"; the two sketches. The fault came first and took the cycle.

**Doubts.**
- The second message in that failed run, "(reading 'battle')" sixteen times, I did not reproduce separately. I believe it was the same open page throwing on each redraw after the first error, and that closing the page removes it. That is belief, not proof; the new trail in the log will say if it returns.
- Closing every page at death also closes one a player might want (say, the chronicle). The death card comes up over the map either way, and the pages can be reopened.

## Cycle 207, 31 December 2026: both automatic runs failed; one cause mended, one not found

No new word from the owner. No change to the game. The play test itself changed in two places.

**Both automatic play tests failed for the last version** (the phone build passed). Two different causes, neither in the two new scenes.

| Run | What failed | What I found | What I did |
|---|---|---|---|
| Branch | The two old gate checks again: "kills give levels and gifts, and chests can be opened" and "the lord comes at its hour..." | The test printed "level 6, gifts 3, chests open 0 of 2". The stand-in hero had levelled five times but taken three gifts, and the walk had stopped early. The walk's loop runs only while the gate is in its "run" state; a gift choice puts it in another state and the loop simply ends. A later walk in the same test already answers gift choices, with a note from cycle 123 naming this same fault. The first walk never got the fix. | Gave the first walk the same handling, and made the failure line also print how the walk ended. Full play test passes here. Second time this failed (cycles 202, 207); I said last time I would act on the next one. |
| Main | No check failed. During "Random play" (134 random button presses) the game threw 18 script errors: "Cannot read properties of null (reading 'tier')" twice, "(reading 'battle')" sixteen times. The play test fails on any script error. | Those messages mean some button was pressed when there was no living hero, and the code behind it did not expect that. Which button, I could not find from the log. I saw the same state myself this cycle: when a hero dies the game goes to the Watcher's view and there is no hero. | Not fixed. The play test now prints where a script error came from (the first three steps of its trail), so the next time it happens the log names the place. **This is likely a real fault in the game**, old or new I cannot say: a button that stays pressable after the hero is dead. |

Rows added to the failure table's lesson (cycle 123): a fix made for one loop should be looked for in its twins; and a test that fails on an error should say where the error was.

**"Run" against an equal: ten of ten.** Ten new heroes went into the archive with Tamsin Oake and pressed "Run": "You run. It is not a story you will tell. Archive Warden does not follow. Fame -4 · Health -10%". So running is certain against an equal as well as against someone far stronger.

**Can a new hero win the Archive Warden by following the screen's hints? Not shown.** I wrote a small fighter that reads the line about the opponent ("raises a careful guard", "draws back for a crushing blow", "gathers power, briefly open", "is gathering something terrible. Guard, or stop it cold with a stun") and presses what the buttons' own hints name. Ten fights: none won; three heroes dead within five turns; seven fights still going when my forty presses ran out. My fighter is at fault at least in part: when the screen shows a "Momentum" line it reads that instead of the opponent's line and guesses. So this says nothing sure about the fight. But three deaths in five turns at equal power, on a hero's first day, is a figure I will not let go of until the fighter reads the screen properly.

**Not done:** the unread answer "Stand under it"; the two sketches (Ysolde Vael, Nari Seo).

**Doubts.**
- The gate fix is a reasoned guess from one printed line. If it fails again, the new print will say how the walk ended.
- I changed the play test's error line after the last full local run of it; only a syntax check since.
- A hero dying aged fifteen on day 1 from one "Go together" and a few wrong presses, with "Run" on the screen the whole time: fair, or harsh for a first fight? I do not know yet, and that is the honest state.

## Cycle 206, 31 December 2026: second scenes for Brannagh Crowe and Dorian Graves, every line seen

No new word from the owner. Both automatic runs for the last version were green. Nothing changes pace.

Built from the two sketches of cycle 205 and from your entries only. This time each scene was staged twice, once with the roll forced to succeed and once to fail, and each person's quest was opened with the new answer, so every line below was read from the screen before it went in.

**Brannagh Crowe, "Not barns"** (Red Banner), after the third barn:
> "The barns again, and Brannagh Crowe counts beside you this time. Halfway down the second she asks, as if it were a sack tally: 'When the captain is not looking, which of the lieutenants do the recruits follow?' She has her pencil ready. It is not a question about barns."

- "Ask what she would do with the name · Wit 45%". Success: "'Give him the order the captain will not,' she says, and then stands very still, pencil up. 'That is the first time I have said it where it could be heard.' She puts the pencil away without writing anything." Failure: "'Feed them,' she says. 'What else does a quartermaster do with a name.'"
- "Tell her what you have seen": "'Ashdown,' you say. She writes it, and underlines it, and does not look pleased to have been right."
- "'I count barns, not men'": "'So do I,' says Brannagh Crowe. 'That is rather the trouble.'"

Used in her quest at the ford, as a first answer: "You said it aloud once, at the barns. Say it to the captain, not behind him". Result: "'He will say no.' 'Then you will have asked.' She looks at the toll-house a while longer, and goes to ask." Corvin Ashdown's quest gains a sentence: "You know the quartermaster has been asking who the recruits follow."

**Dorian Graves, "No sixth hearing"** (Choir), after the net-mender:
> "There is no sixth hearing. The net-mender left in the night with her children, and Dorian Graves, who has sent riders after less, has sent nobody. He hands you the record of the fifth and nods at the brazier. 'It was badly taken,' he says. It is in his own hand, and it is perfect."

- "Ask him who barred the doors · Charm 46 to 64%". Success: "He does not answer. He does not reach for the grey sword, or say heresy, or send you out. He stands with his back to the brazier until the record has gone cold in your hand, and then he takes it from you and burns it himself." Failure: "'The sea,' says Dorian Graves. 'Burn it.'"
- "Burn it": "It takes a long time to catch. Good vellum does."
- "Keep it, and tell him you are keeping it": "'Then keep it well,' he says, after a moment. It is not a threat. You are almost sure it is not a threat."

The scene never says he gave the order. Your entry keeps that as his secret and so does the scene. Used in his quest about the warrant, as a first answer: "You did not send after the net-mender. You need not ride after your sister either". Result: "'That was one woman and a record,' he says. 'Yes,' you say. He folds the warrant small, and puts it inside his coat instead of on the table, where it has lain for a year." Liora Yoon's quest gains a sentence: "You have seen the Inquisitor let a witness go."

**Picture looked at:** Dorian's success card. Five lines of serif in a centred card, the Continue button under it, nothing cut; behind it the hall already shows "You have something to tell: Dorian Graves".

**Under the hood.** The fourth table of scenes held one per banner and two were taken, so there is a fifth. The check for second scenes now works for any table. Twenty-two errand scenes; seven people have two.

**Doubts.**
- "He will not ride" in the result of Dorian's quest answer is a strong outcome from one sentence. Your own first answer for that quest ends with him silent, not decided. Mine may close too much.
- I changed one sentence of my own ("You need not ride after your sister either") after the last full play test; only the lighter checks ran after that.
- Brannagh's "Tell her" answer hands her Corvin Ashdown's name and nothing follows from it yet.

## Cycle 205, 31 December 2026: "Run" is a real exit; last cycle's worry was too large

No new word from the owner. No code changed. Both automatic runs for the last version were green.

**Is "Run" a real exit? Yes: ten of ten.** Ten fresh worlds, a day-1 hero (power 77 to 91) pressed "Go with her" and stood facing Ysolde Vael (power 566 to 610), then pressed "Run". Every time, one press, and the card:

> "You run. It is not a story you will tell. Ysolde Vael does not follow. Fame -4 · Health -10%"

Nobody died. So the picture from cycle 204 changes. The answer "Go with her" still carries no warning, but the very next screen shows both powers ("You, power 82 · Ysolde Vael, power 633") and offers a certain way out at a small price. A player is told before any blow lands. I called it "not fair" and proposed it as the second thing for you to decide. On this measure it is a small matter of polish, and I withdraw it from second place; it can sit last on the list. I had said the escape was unmeasured and that it "decides how serious this is". It did.

The third answer of that kind, "Stand under it", I searched for and could not read in the time; still unread.

**The two gate checks that failed once.** Both are judged from one long passage in the test that walks a hero through a gate: it lets the fight run a fixed number of steps (loops of 30 and of 90) and then asks whether kills, levels, chests and the gate's lord all happened. Nothing in it waits on a real clock. What varies is chance inside the gate: which creatures, how the blows fall. On an unlucky gate the fixed number of steps is not enough and both checks fail together, which is what happened. That fits one failure among many green runs. I did not change it: giving it more steps is a guess until I see it fail again with the gate's state printed, and the test already prints that state when it fails. Next failure, I read that line.

**Who still has one scene.** Two each: Tamsin Oake, Thessaly Cheon, Corvin Ashdown, Oswin Thornbury, Lucan Moyong. One each: Ysolde Vael, Garrick Hale, Brannagh Crowe, Petra Morrow, Liora Yoon, Dorian Graves, Nari Seo, Kael Dokgo, Cassian Voss, Grandmother Ottilie.

**Two sketches for next cycle** (not in the game; from the entries only):

*Brannagh Crowe*, after "The third barn" (the Hollow Court's man counting beside you). Entry: "has started to think about who would" give the order the captain never will.
- The barns again. This time she asks you one thing while you count: which of the lieutenants the recruits follow when the captain is not looking.
- Answers: tell her truthfully (she writes a name down); say you count barns, not men; ask her what she would do with the name (Wit, odds).
- Asked well, she says it aloud for the first time. A flag; read in her quest and in Corvin Ashdown's (he is the name).

*Dorian Graves*, after "One question" (the net-mender who said the lower doors were barred from outside). Entry: he ordered the doors barred; his sister was inside; "he hunts her so that he will never have to ask".
- A sixth hearing that does not happen: the net-mender has gone in the night, and Dorian Graves does not send after her. He asks you to burn the record of the fifth.
- Answers: burn it; keep it and say so; ask him who barred the doors (Charm, odds, hard).
- Asked well, he does not answer, and that is the answer. A flag; read in his quest and in Liora Yoon's.

**Doubts.**
- Ten of ten is for a new hero against one opponent. Whether running is always certain, or only when the other is so much stronger that "she does not follow", I did not test.
- Two cycles on one question, half of it my own alarm. The useful residue: the fight screen is where the game warns, and it does.

## Cycle 204, 31 December 2026: can one tap put a new hero in a fight far above them?

No new word from the owner. No code changed. Both automatic runs for the last version were green.

**The question.** Twice my scripts walked a fifteen-year-old into a fight and lost. Is the game doing that to players, and does the screen warn? Both cases staged on fresh worlds and read from the screen.

**Case one, the archive: fair.** Tamsin Oake's venture, "A door nobody else can read". Her words are the warning: "I can read the script. You can survive whatever guards it." The answers are "Go together", "Go, and keep what you find", "Some doors are shut for a reason". Pressing the first opens a fight: "You, power 86 · Archive Warden, power 86". The guardian is sized to the hero. The fight screen has a "Run" button. The death in cycle 198 was my script's, which cannot fight.

**Case two, the favour: not fair, and not warned.** "A favor with blood on it":

> "Tamsin Oake closes the door behind her. 'Ysolde Vael took something from me that does not grow back. I am going tonight. I would rather not go alone.'"

Answers as the player sees them: "Go with her", "Talk her out of it · Charm 44%", "Warn Ysolde Vael". The first has nothing on it. Pressed on day 1 by a new hero: "You, power 82 · Ysolde Vael, power 633 · You find Ysolde Vael before dawn." One tap, eight times the hero's strength, and losing a fight to a person is death (cycle 198's card: "Died at 15: killed by..."). There is a "Run" button on the fight screen; I did not measure how often running works.

In fairness to the scene: it names who you are going after, and a player who knows the princess is rank A can judge. A new player on day 28 does not know that.

**How common is it.** Counted in the code, not staged: 23 answers in chance scenes and ventures open a fight with a creature, and those I looked at size the creature to the hero, like the Warden. Three answers open a fight with a named person at that person's full strength: "Go with them" above, "Back the coup" (if the hero is not strong enough: "[the leader] was warned", and the fight begins), and one I did not read ("Stand under it"). None of the three shows odds or the other's power on the button.

**Proposal, not built.** Your direction: "Options should often be stat and percentage based." On an answer that opens a fight with a named person, show what a company's card already shows before an attack ("They would crush you"), or the two powers: "Go with her · Ysolde Vael, power 633 against your 82". The words for companies exist in the game; the wording for a single opponent does not, so this is new text and I have left it for your word. It does not change who wins, only what the player knows before pressing. This is an eighth question for the list in the sixth note; I would put it second, after opening a quest when earned, because it is cheap and it stops a life ending on a tap.

**Doubts.**
- I did not fight either fight. "Sized to the hero" is from the two numbers on the screen, not from winning.
- The count of 23 and 3 is from searching the code for the two ways a fight is started; a third way would be missed.
- Whether "Run" is a real exit at 82 against 633 is unmeasured, and it decides how serious this is.

## Cycle 203, 31 December 2026: Rurik Drake's two unseen things, seen

No new word from the owner. No code changed. Both automatic runs for the last version were green, so the two gate checks that failed once did not fail again. I did not read them this cycle as I had planned; the time went on the two things below.

**Does his quest open for a hero of another banner? Yes.** A Crown hero holding what was found behind the ford, standing beside his company, his past told and his feeling at 60, at a season's turn. (The hearing was set by my script and the season turned by my script; cycle 202 showed the talks earn it by taps. The card and the result below are from the screen.)

> "Rurik Drake unfolds the banner across the table, lining up. Names, in tiny red stitches, hundreds of them. 'My quartermaster wants me to take the ford and keep it. My lieutenant wants me to wait. I want one thing, and it is not either. You have the ear of people I cannot stand to look at.'"

The first answer is the one the errand scene earned: "Her scouts found your coin-mark cut on the doors behind the ford. That is why she tore it". Pressed:

> "He does not shout. He looks at the lining for a long time. 'Nine years I have read these names and called her a thief.' 'Marks on doors. Then somebody of mine put them there, and I will find out who.' (Rurik Drake: +20. The Crown and the Red Banner are less at odds.)"

So the whole story can be played: serve the Crown, walk Ysolde Vael's tally, look closer at the door-post, see the hall name the other side's captain, ride to him, talk on the road, stay beside him, and tell him. It lowers the hostility between the two banners.

**The wartime card, seen twice** (war declared by the game's own function; the hero placed two steps from his company):

> "You close with them. Rurik Drake of the Red Banner, power 629, with ... They would crush you. And Rurik alone is beyond you too, for now." Buttons: "Attack · Fight them alone", "**Speak first · Words before steel**", "Ride away · They have not committed yet".

"Speak first" opens his page, the same page as in peace. So the sentence now on his page ("If you meet on the road, speak first, before steel") is true to the screen, and the sentence I wrote in cycle 199 was false. Settled.

**Following him by taps to the season's turn: tried four times, not achieved.** Once bandits ran the hero down before he arrived; twice my script stuck on a chance scene it could not answer; once a duel with Ysolde Vael began "before dawn" on day 29 with the hero at power 85 against her 578. I do not know what offered that duel or whether my script pressed into it. It is the second time in a week a script of mine has walked a fifteen-year-old into a fight far above him (the Archive Warden, cycle 198). Worth knowing whether a careless player can do the same in one tap.

**Doubts.**
- The road is busy. In about 25 days of trailing one company the hero met bandits twice, two chance scenes and a duel. For a new hero alone, "stay beside a marching company for a season" may be harder than my cycle-196 figure of 23 days suggests. That bears on question 1 of the sixth note (open the quest at once).
- The quest's own opening line reads "unfolds the banner across the table, lining up". I think it means the lining facing up. It is from the owner's entry; not mine to change.

## Cycle 202, 31 December 2026: every success line seen on a screen; no content

No new word from the owner. No code changed. Nothing new was written this cycle; I only looked.

**An automatic run failed** on the branch for the last version (main passed, same code; the phone build passed). The two checks that failed are old gate checks, "kills give levels and gifts, and chests can be opened" and "the lord comes at its hour...", not anything from this stretch. A row for the failure table (cycle 123): same code, one run green and one red, both failures inside a gate fight, so the likely cause is the gate checks' timing on a slow machine. I did not find the cause and did not change the checks. If it fails again I will.

**Ten success lines, read from the screen.** Each scene staged by taps on a fresh world; the hero's stats left alone; only the roll forced to succeed. The odds are what a new hero saw.

| Scene | Odds shown | The result begins | Card names who to tell | Flag |
|---|---|---|---|---|
| Garrick Hale, "The other second" | Charm 55% | "He folds the coat himself. 'I was nine. Nobody looks at a..." | yes: Corvin Ashdown | yes |
| Kael Dokgo, "Nine stakes" | Wit 45% | "'A gate,' he says, as another man would say 'a well'." | yes: Nari Seo | yes |
| Liora Yoon, "The carter's arm" | Wit 52% | "There is no knot in the bone where a break should have knit." | yes: Dorian Graves | yes |
| Petra Morrow, "Under the mending" | Charm 74% | "'The princess's,' says Petra Morrow. 'Her money feeds the children she orphaned...'" | no | yes |
| Grandmother Ottilie, "What comes back" | Charm 81% | "'Tea,' she says. 'A card with my name on it.'" | no | yes |
| Tamsin Oake, "The price of thyme" | Wit 35% | "'Grey cloak. Ink on his cuffs. He counted his change twice...'" | no | yes |
| Thessaly Cheon, "The second label" | Charm 56% | "'A student who would not go,' she says, and it is plainly the first time in years." | no | yes |
| Corvin Ashdown, "A ledger with pikes" | Wit 45% | "You count it out: four in five nights, against a levy of two hundred." | no | yes |
| Oswin Thornbury, "What was in the sacks" | Charm 57% | "He gives them like a roll-call, and answers 'dead' to four of them himself." | no | yes |
| Lucan Moyong, "Under the stone" | Wit 49% | "'The heir's,' you say. He sets down the trowel. 'Three days,' he says." | no | yes |

All ten texts are whole, none cut off, none taller than the window. No wrong names.

**What the table shows that I had not noticed.** Where the person to tell is someone else, the card says so. Where the one who can use it is the same person who just spoke (seven of the ten), the card says nothing. The hall does: after Tamsin Oake's scene the keep showed "You have something to tell: Tamsin Oake · Halvern Keep", and after Petra Morrow's, "You have something to tell: Petra Morrow · their company near the Salt Market". So the pointer exists one screen later. Whether the card itself should hint ("She will remember that you asked.") is a wording choice; I changed nothing, having twice lately changed words too fast.

**Rurik Drake, at peace, by taps.** A Crown hero rode to his company (day 5), pressed "Speak with Rurik", and talked eight times without leaving the road: after each talk the company's card returns with "Speak again with Rurik". His past was told on the third talk; he felt 56 toward the hero by the eighth (45 is needed). So a hero of another banner can earn the hearing. **I did not see his quest open**: my script's following loop ran out before a season turned. Third cycle running that this last step for him is unseen.

**Where a player lands after a talk on the road:** back on the company's card, which reads "You have spoken with Rurik. He thinks better of you than before (14, it was 0)." with "Ride on" and "Speak again". That is clear and good, and answers a doubt open since cycle 196. In cycle 196 I said four talks with Nari Seo were made "by taps"; her page was in fact reopened by my script between talks. The taps exist, as seen here, but I had not used them.

**Not done:** the wartime card. Still read from code only.

**Doubts.**
- Odds for the same answer differ world to world (Tamsin's Wit answer showed 35% here, 41% and 54% elsewhere) because each new hero's stats differ. A 35% answer that closes a story for the whole life is harsh; that is question 4 of the sixth note.
- I forced the roll. So these are the words on success, not proof the roll is fair.

## Cycle 201, 31 December 2026: I was wrong about war; a second scene for the Court

No new word from the owner. Automatic runs for the last version were green. Nothing changes pace.

**Correction to cycle 199.** I wrote that a company at war with the hero's banner offers no way to speak, and made the person's page say he "will not parley on the road". That was read from part of the code and it was wrong. Read further, and staged: a hostile company led by a named person offers **"Speak first · Words before steel"** beside Attack. So a Crown hero can carry the truth to the Red Banner's captain even in wartime. The false sentence is gone. The page now says: "He rides under a banner at war with yours. If you meet on the road, speak first, before steel." The hall's tag "at war with your banner" stays; it is true and worth knowing before a ride.

This is the second time in three cycles I have changed the game's words on a reading I had not staged. The rule I keep writing down, measure before alarm, I broke again.

**Staged by taps, at peace** (a Crown hero holding what was found behind the ford):
- Hall: "You have something to tell: Rurik Drake · their company near the Ninth Gate".
- His page: "You have something to tell him. He does not know you well enough to hear it yet. Talk; ask about his past." and "Ride to where they are now".
- Day 2, his company's card: "Rurik Drake rides under the banner of the Red Banner with ... He waits to hear what you want." with **"Speak with Rurik"**.
- One talk went through. My script then lost the Talk button, so **whether his quest opens for a hero of another banner is still not shown**. Nothing in the rule for opening a quest looks at the hero's banner.

**Staged, at war** (set by writing the two banners' war fields directly; I found no single function that declares war): the hall button and page read as above. By the time the hero reached him on day 13 the card was the peaceful one, so the war had ended or my setting did not hold. The wartime card's "Speak first" is read from code, not seen.

**Picture looked at:** his page with the war line. It sits at the top in the game's serif, two lines, above the ride box; nothing is pushed off the screen. The portrait is cut by the Talk bar at this phone size, as on every person's page.

**Lucan Moyong, "Under the stone"** (Hollow Court), after the row of trees. Built only from what your entry and his quest already say (the heir sent him a name, not through the Queen):
> "Thinning seedlings on Plum Ridge, you see a folded paper on the bench under a stone. It has been rained on and dried. Lucan Moyong works round it, as a man works round a wasp. The seal is from Cinder Row. It is not the Queen's seal: every order he has ever had came under hers."

Answers: say whose seal you think it is (Wit 46%; failed on the roll in my staging: "'A seed merchant,' he says. It is the first lie you have heard him tell, and he is not good at it."); ask if he wants it brought in out of the rain; thin the seedlings. Named well, his own quest gains a first answer: "You left it under a stone for three days. You had refused before you dug." He says: "Then the digging was habit. Only habit. Twenty-three years of it."

Twenty errand scenes; every banner now has a person with two.

**Doubts.**
- The first scene on Plum Ridge says "It makes thirty-two"; your entry and his quest say thirty-one trees. That scene is older than this stretch and I have not touched it; it may be counting the one the hero plants. Yours to rule.
- Four of the last six stat answers I staged failed on the roll. That is chance at 34 to 70 percent, but it means most success lines have never been seen on a screen by me.

## Cycle 200, 31 December 2026: the state of the game, sixth note

For the owner. You have not typed here since before cycle 140. Nothing was built this cycle. All automatic runs for the last version were green.

### (a) What changed since the fifth note (cycle 190)

| | Then | Now |
|---|---|---|
| Errand scenes | 13 | 19: all fifteen people have one; Tamsin Oake, Thessaly Cheon, Corvin Ashdown and Oswin Thornbury have two |
| Scenes whose outcome is read later | 13 | all 19 |
| From a scene to its consequence | never walked | walked end to end by taps (cycle 196) |
| Telling the player where the payoff is | nothing | the result card names who would want to hear it; a keep's hall lists them with where they are; their page says what stands between the hero and being heard, in four steps, and says so if their banner is at war with the hero's |

### (b) What play has shown

- A wholly free life (cycle 198) met three scenes in three services, pressed three stat-checked answers, saw the hall's pointer, opened the person's page and pressed the ride.
- The chain finishes in about 23 days if the hero stays with the person until the season turns. It never finishes if the hero waits where they stand (four seasons, nothing).
- **No consequence has yet been reached in a wholly free life.** As far as I know the reason is my test driver (it dropped the ride, then died in a ring fight it cannot fight), not the game. I have not proved that.

### (c) My own errors in these ten cycles

- "Seven scenes met in play" was six. I counted one twice.
- "About two hundred days" to reach a person's quest was four talks, which take no time. I raised an alarm on arithmetic I had said was unmeasured.
- A pointer I built sent a hero to a company it could only fight. Found the next cycle, corrected in words.
- Twice I promised a played life to day 60 and delivered one that ended by day 40 or 28.
- One automatic run failed because a check of mine was loose (cycle 197), and one just before (cycle 185). The game was right both times.

**Liberties I took with your written story. Please confirm or strike each; each is one to three sentences.**

| Where | Your entry says | I wrote |
|---|---|---|
| Kael Dokgo, "Nine stakes" | he can bait a gate | nine stakes, each "scratched with a name", implying the nine who opened the first gate |
| Thessaly Cheon, "The second label" | one student "she does not talk about" | "the Spire has a great many stairs": the student died |
| Oswin Thornbury, "What was in the sacks" | six slipped away "with sacks" | the sacks held the villages' seed corn; "the company had not been fed in six days" |
| Garrick Hale, "The other second" | aged 47; the ride was 38 years ago | "I was nine. Nobody looks at a farrier's boy on a horse." |

### (d) Open questions, in the order I would decide them

| | Question | What is new | My recommendation |
|---|---|---|---|
| 1 | Should a person's quest open at once when earned? | Four talks cost no time; then up to a season trailing a marching company | Yes, when the hero has something to tell |
| 2 | How fast should a life rise? | A hall's first scenes are used up in three services | One errand a week from each hall |
| 3 | How fast should banners die; the refuges | Rurik Drake dead by day 36 in one life | A home seat cannot fall in two years; then the refuges |
| 4 | A second chance after a failed check? | A new hero's Wit shows about 48%; a failure ends that story for the life | The scene returns once, a year later |
| 5 | Battles | Nothing new | As in the fourth note |
| 6 | More towns? | Nothing new | Two or three on paper first |
| 7 | The tavern's free board | Nothing new | Small, once a visit |

None is built.

### (e) Rating

**7 out of 10**, up from 6.5.

Up: every named errand-giver now asks something and it matters later. A player is told where the payoff is and what it takes. The chain has been walked and works.

Down: no free life has finished a chain. The best content still needs an oath first. Questions 1 to 3 decide whether a player has the time to meet these people, and they are unanswered.

### (f) If you say nothing, next

1. Stage the two cases left for Rurik Drake (at war on the road; met inside a keep).
2. Second scenes for the Hollow Court, so every banner has one.
3. A played life that fights its duels properly, to see a chain finish without me.

### (g) Budget

22% on this model, 43% on all models, steady since 08:21 UTC. Stop line 75%.

## Cycle 199, 31 December 2026: a pointer that led to a fight, corrected; second scenes for Corvin Ashdown and Oswin Thornbury

No new word from the owner. Automatic runs for the last version were green. Nothing changes pace.

**Can a Crown hero carry a truth to the Red Banner's captain?** Read from the code that draws a company's card (not staged this cycle). A company of another banner **at peace** offers "Speak with ...", the same as anyone's, so yes. A company of a banner **at war with the hero's** shows a different card: ride away, outrun them, or surrender. There is no "Speak". So last cycle's pointer, "You have something to tell: Rurik Drake", would have sent a Crown hero at war with the Banner into a fight.

**Corrected in words; who may talk to whom is untouched.** The hall's button now reads "Rurik Drake · their company near Redwater Ford · at war with your banner", and his page says first: "You have something to tell him. He rides under a banner at war with yours, and will not parley on the road." He can still be told if he is met inside a keep or once there is peace.

**Second scenes.** Both read from the screen.

*Corvin Ashdown, "A ledger with pikes"* (Red Banner), after the ring:
> "On the fifth night the recruit who was least afraid shows you why: a paper from the quartermaster. His family's toll-debt at the Ford, struck out, against five years' service. All four have one. Corvin Ashdown, coming down the line, sees the paper in your hand and stops. He did not know. You can see him not knowing."

Pressed "Tell him how many more there are likely to be · Wit 34%". It succeeded: "'Then it is not a company,' he says. 'It is a ledger with pikes.' He folds the paper into his glove, on the side away from the boot. 'The captain hears this from me. And Brannagh hears that he has.'" Used: in his quest about the ring, a first answer, "Keep it. A man who would not sell four recruits is the one who should hold it." He says: "The levy goes back into the captain's hand tonight. The ring can wait for a king who asks."

*Oswin Thornbury, "What was in the sacks"* (Choir), after the list:
> "The old man with the filed buckle is dying, and wants to say it to someone who is not a priest. It was not silver in the sacks. It was the villages' seed corn; the company had not been fed in six days. Oswin Thornbury stands in the doorway with flour to the elbows and does not come in."

Answers: ask for the other five names (Charm 70%; failed on the roll in my staging: "'They are owed that much,' he says, and keeps them"); let him say only what he came to say; step out and fetch Oswin in. With the names, Oswin's own quest gains a first answer: "Tell him. And give him the six names before he asks." The captain: "'Seed corn. Six days unfed, and I was the one not feeding them.' He sends for the princess's herald himself."

Nineteen errand scenes; four people have two.

**Two older checks** assumed one scene per person and had to be told otherwise. Both were mine and both were right about the game.

**Doubts.**
- "Seed corn, six days unfed" changes the Ford: the six were not looters but starving men, and the captain's fault is not feeding them. The entries say only "sacks". It is the largest liberty I have taken with the written story, and it touches the island's central grievance. If it is wrong, it is three sentences.
- The war case was read from code, not staged.
- No picture looked at this cycle.

## Cycle 198, 31 December 2026: a free life that followed the pointers, as far as it lived

No new word from the owner. All automatic runs for the last version were green (the steadied check held). No code changed.

**The life.** A fresh hero, nothing staged; the driver taught only to do what the screen now says. Sworn to the Crown on day 12. From the log:

| Day | What happened |
|---|---|
| 17 | Tamsin Oake's errand, then **"Not thyme"**. Pressed the stat-checked answer. Success: "Then you know what he is dying of, and that this is the only thing that slows it. I have told him it is thyme." |
| 22 | Garrick Hale's errand, then **"The other second"**. Pressed "Ask him, later, how he knows a Banner lieutenant's knee · Charm 54%". Failed: "'One hears things in a yard,' says Garrick Hale, who has never repeated a thing heard in a yard in his life." |
| 27 | Ysolde Vael's errand, then **"Behind the ford"**. Pressed the checked answer. Success: "The mark is cut by hand, in a hurry, and not with the company's iron. Whoever did this was not sent." |
| 27 | Back in the hall, the new line: **"You have something to tell: Rurik Drake · their company near Redwater Ford"**. Pressed. His page: "You have something to tell him. He does not know you well enough to hear it yet. Talk; ask about his past." and "Riding with 51 soldiers... [Ride to where they are now]". Pressed. |
| 27 | **Here the chain broke, and it was my driver.** On the map its older rule ("go to a town or keep") chose a new goal and overwrote the ride. The hero walked back into Halvern Keep. |
| 28 | A chance scene: Tamsin Oake, who by now felt 25 toward the hero, "has found a sealed archive under the Hollow Deep. 'The wards will admit two.'" Accepted. A fight with an Archive Warden. My driver cannot fight in the ring; it lost, and **the hero died, aged 15**. |

**What this shows.**
- Three services, three scenes, three stat-checked answers pressed in a free life (two succeeded). The scenes arrive reliably now.
- The pointer chain works in play as far as it was followed: scene, then the hall naming who to tell and where he is, then his page saying what to do, then the ride offered. Four steps, all on screen, none staged.
- No consequence was reached. Not because the game hid it this time, but because my driver dropped the ride and then died in a duel it cannot fight.
- A small good thing I did not plan: Tamsin Oake, warmed by the errand scene, came to the hero with a venture of her own the next day. The people are starting to answer back.

**One thing to notice, not a fault.** The hero is sworn to the Crown, and the person who "would want to hear" what Ysolde Vael's tally found is Rurik Drake, captain of the Red Banner, riding with 51 soldiers. Carrying a truth to the other side's captain is exactly the story I wanted. Whether a Crown hero can ride up to a Banner company and talk, when the two are at war, I have not tried.

**Doubts.**
- A life that ends on day 28 says little about days 28 to 60. This is the second cycle I have promised a life to day 60 and not delivered one.
- The death is my driver's (it loses every ring fight by design). But a real new player, fifteen years old and 95 power, invited into an archive by a friend, may also lose to an Archive Warden; I do not know that fight's odds.
- The driver now has rules stacked on rules, and two of them fought. Its failures are costing more cycles than the game's.

## Cycle 197, 31 December 2026: an automatic run failed (a check of mine); second scenes for Tamsin Oake and Thessaly Cheon

No new word from the owner. Nothing changes pace.

**An automatic run failed** on main for the last version, and passed on the branch with the same code. A row for the failure table (cycle 123): the check "an errand is told in full once and afterwards in a short line" read one exact card out of a run of services, and now and then another card stands in that place. The game was right. The check now looks for the short line anywhere in the later services. Second fault found in the same check while there: it had been passing by luck since halls gained more scenes, because a scene still due makes the errand tell itself in full (as designed). It now marks every scene spent before reading the repeat line.

**Does one tap follow a company?** Read from the code: yes. Tapping a company sets it as the goal, and each step the hero's path is redrawn if the company has moved. So "stay beside it" (cycle 196) is one tap, not a tap a day. Read, not watched for ten days.

**Second scenes**, so a hall lasts longer than three services. Each shows the next time that person's errand comes round after their first scene is spent. Both read from the screen.

*Tamsin Oake, "The price of thyme"* (Crown):
> "The herb-wife is not at home. A girl is, with the packet and a message: the price has doubled, because someone has been asking in the Salt Market who buys gate-moss for Halvern Keep. She holds the packet out with both hands, as if it were hot."

Answers: ask what the asker looked like (Wit 41%); pay the difference yourself (40 gold); take it at the old price, "She will not argue with a sword". Asked well: "Grey cloak. Ink on his cuffs. He counted his change twice and wrote it down." Used: Tamsin's own quest (the empty jar, "My supplier has gone quiet") gains a first answer, "It is the chancellery asking." She says: "Odile. She has the thyme bills, and she can count. Then I have a season."

*Thessaly Cheon, "The second label"* (Circle). Her written secret counts five students silenced, "and one she does not talk about":
> "Under the books is a second label, older, in her hand, for the same posting and another name. It has been crossed out with one line. She watches you not read it."

Asked well (Charm 66%): "'A student who would not go. I had the posting written and the cart waiting, and the Spire has a great many stairs.'" Used: in her quest (four names, "I would like someone to tell me not to") a first answer: "The one who would not go. Is that what tonight is?" She says: "No. Not again. I had not let myself count it as five."

Seventeen errand scenes now, every one read later.

**Doubts.**
- In my staging both stat answers failed on the roll, so the successes above are quoted from what I wrote, and the failures ("'A man,' she says. 'With a hat.'") from the screen.
- "A great many stairs" says, without saying, that a student died. The owner's entry says only "one she does not talk about". I have chosen what that silence holds. If that is wrong for the story, it is one sentence to change.
- I did not look at a picture this cycle; the cards were read as text.
- After a talk on the road, where a player lands: still unread.

## Cycle 196, 31 December 2026: the chain walked to its end; waiting loses her, following works

No new word from the owner. All automatic runs for the last version were green. Nothing changes pace; the conditions for a quest opening are untouched.

**The last two legs, by taps.**

| Leg | What happened | Days |
|---|---|---|
| Talks | Four: "Encourage her" (+16), "Ask about her life" (she told her past: "Her village was a day's walk from a gate that turned red. The Circle arrived two days late and wrote a report"), then two more encouragements. Her page's first line changed each time: "does not know you well enough" → "does not trust you enough (feels 28; 45 is enough)" → "(feels 44; 45 is enough)" → "She will hear it when the season turns" | none: talking passes no time |
| Waiting beside her | **Fails.** Pressed Wait on the road next to her company. She rode off within days. Four seasons passed (to day 112); she was never near at a season's turn; the quest never opened | 107 and counting |
| Following her | **Works.** Kept to her company. At the next season's turn (day 28) her quest opened | 23 |
| The quest | Looked at in a picture. The answer from "Nine stakes" is first: "Kael Dokgo is doing it again. Nine stakes in a ring, in a field that is not there any more". Tapped. "It is not history I am going to read out. It is a warning, and it has his name at the bottom." | |

**So the chain can be finished by a player**, from an errand to its consequence, in about 23 days and some 30 taps, if they follow her. It is the first time any of the fifteen consequences has been reached without my setting anything after the oath.

**And it can be missed by doing the natural thing.** The page said "if you are here". A player who reads that and waits where they stand loses her and never learns why. Fixed in words: for someone who leads a company the line now reads "She will hear it when the season turns, if you are with her then. She leads a company and will not wait: stay beside it."

**For the owner, one paragraph.** The talks take no time and four of them are enough; then the game makes the player trail a marching company for up to a season before the person will speak. That wait is the cost of every one of these fifteen payoffs. It could instead open the moment the hero has earned it (told their past, feels 45, standing with them), with no wait for the season. I have not changed it: it is the same kind of question as how fast a life rises. My recommendation is to drop the wait when the hero has something to tell.

**Doubts.**
- "Following" in my walk re-tapped her company whenever she drew ahead. I did not check whether one tap on a company keeps chasing it or stops when it moves.
- After each talk her page closed and my script reopened it by code. Where a player lands after a talk on the road (back at the company's card, I think) I did not read.
- One world for each way. The 23 days depends on when in a season the hero starts.
- In this cycle's worlds the Wit answer failed six times running before one success. Measured middle odds are 48% (cycle 194); six in a row is unlucky but it is what a player would feel.

## Cycle 195, 31 December 2026: the chain walked by taps, as far as the first talk; one gap found and closed

No new word from the owner. Automatic runs for the last version were green. Nothing changes pace.

**The walk.** One world, sworn to the Ashen Circle, everything after the oath by taps on what was on top.

| Leg | What happened | Proven by taps? |
|---|---|---|
| Serve; the errand; "Nine stakes" | Appeared as written. The Wit answer showed 38% to 59% across worlds and failed three times before it succeeded | yes |
| The result card | Ended: "(Kael Dokgo: +6. You know he can make a gate open where he wants.) Nari Seo would want to hear this." | yes |
| Finding Nari Seo | **Nothing to tap.** The hall read "No lord is in residence. They are out with their companies." Her name was on the card and nowhere on the screen | **no: fixed, below** |
| Her page | "You have something to tell her. She does not know you well enough to hear it yet. Talk; ask about her past." Then: "Riding with 20 soldiers. At their company near Ashen Spire... [Ride to where they are now]" | yes, once reachable |
| The ride | Tapped. The hero rode out and met her company: "Nari Seo rides under the banner of the Ashen Circle with 1 Archmagister, 2 Ashen Wardens... She waits to hear what you want. [Speak with Nari]" | yes |
| The first talk | "Encourage her": "'You will get there,' you say, and find you mean it. Nari Seo breathes out." Bond +16 | yes |
| Further talks, the season's turn, the quest | **Not reached by taps.** After the first talk my script lost its place (a keep page was lying under her page and it read that) | no |

**The gap, closed.** A keep's hall now lists the people the hero has something to tell who are not in it, each a button to their page: "You have something to tell: [Nari Seo · Ashen Spire]". Tapped in a second walk: it opened her page, with the line on top (looked at in a picture). Only people whose quest gains an answer are listed; Kael Dokgo appeared in my first version, to be told about his own stakes, and I took him out.

**What a player would still trip on (not fixed; I name them).**
1. The Wit answer failed three worlds in four. On a failure the hero learns nothing, the scene is spent for that life, and the whole chain behind it never starts. That is how a check should work; but it means about half of new heroes never see the Kael and Nari story at all. *Yours to weigh:* whether a failed check on these should leave a second chance later.
2. She was on the road. The page says so honestly ("she may have moved on before you arrive"), and the ride worked here because she was close.
3. The last leg is still the narrow one: her quest opens only at a season's turn with the hero beside her, and she is a company on the march. I have not seen it open by taps. Until I do, I cannot say a player can finish this chain at all without luck.

**Doubts.**
- Three cycles on this chain and the last two legs remain unwalked. The first legs kept turning up real gaps, which is why; but the end is where I most expect trouble.
- The hall list shows at most four names. A hero who has learned many things sees four.

## Cycle 194, 31 December 2026: are my checks too easy? Measured. The walk-through is not done

No new word from the owner. All automatic runs for the last version were green (including the check I edited late last cycle). No code changed.

**The difficulty of my fifteen scenes.** Twenty fresh heroes, on their first day, shown the odds my scenes would show them:

| My check | Lowest | Middle | Highest |
|---|---|---|---|
| Charm, difficulty 19 | 51% | 67% | 77% |
| Wit, difficulty 19 | 37% | 48% | 57% |
| Agility, difficulty 18 | 36% | 52% | 68% |

The game's own chance scenes use difficulties from 8 to 40; the commonest are 14, 20, 22, 24 and 26. For one hero, Charm showed 95% at 14, 76% at 19 and 57% at 24. So mine sit in the easier half of what the game already asks, and are not out of line: about a coin's toss to two in three for a new hero, rising as the hero grows (the 95% seen in cycle 189 was a hero whose wits had grown). **No numbers changed.** The odds fall as a hero's rank rises, because the game scales every difficulty by rank; that is the game's rule, not mine.

One thing this shows: a new hero's Charm is noticeably better than their Wit, so the Wit scenes (Kael Dokgo, Liora Yoon, Ysolde Vael) are the hard ones early. I think that is right for those three people.

**How often a person can be talked to.** Read from the code: a hero's three actions are refilled every time an action passes time, so there is no real limit on talks beyond the days they take. Cycle 193's "an afternoon or two" stands.

**The walk-through by taps: not done.** I meant to walk the whole chain (scene, card, the person's page, talks, the season's turn, the quest) with no staging. I got as far as finding how a player reaches a person's page: a hall lists the people who are in it at that moment ("In the hall: Petra Morrow"), and tapping one opens their page. My staging then put the hero in the wrong keep, the measurement above had taken most of the cycle (a harness fault of mine cost three runs), and I stopped. So the chain remains proven link by link, never end to end. First thing next cycle.

**A doubt this raises.** "In the hall" shows only who is there now. Nari Seo, in the world I looked at, was not in the keep I expected. If the person a hero needs to tell is out with a company, the page line says so ("You must ride there"), but the hall does not. Whether a player can find a named person easily is not something I have tested.

## Cycle 193, 31 December 2026: a correction (it is talks, not two hundred days), and pointers to what a hero has learned

No new word from the owner. Automatic runs for the last version were green. Nothing changes pace; the conditions for a person's quest opening are untouched.

**Correction to cycle 192.** I wrote that reaching a feeling of 45 with one person takes "about two hundred days" from errands, and flagged that I had not measured talking. Measured now, with the game's own talk scenes, always choosing the answer that lands best for that person and asking about their past as soon as they will tell it:

| Person | Talks needed to reach 45 and "told their past" |
|---|---|
| Nari Seo | 3 |
| Liora Yoon | 3 |
| Petra Morrow | 4 |
| Garrick Hale | 6 |
| Grandmother Ottilie | 6 |

A hero has three actions at a time, and a talk costs one. So the door is **an afternoon or two of deliberate talking**, not most of a year. My alarm last cycle was wrong by a wide margin. What stays true: a player has no reason to know that talking to this person, now, is worth it; and the quest still opens only at a season's turn, with the hero standing there.

**So the fix is words, and it is built.**
1. **On the result card.** When an errand's scene teaches the hero something another living person's quest uses, the card now ends by naming them: "Nari Seo would want to hear this."
2. **On the person's page**, first line, while it is unsaid. Looked at in a picture, for Petra Morrow: "You have something to tell her. She does not know you well enough to hear it yet. Talk; ask about her past." Further on it reads "She does not trust you enough to hear it yet (feels 20; 45 is enough)", then "She will hear it when the season turns, if you are here."
3. **In the quest itself**, the answer that uses what the hero knows is now the first answer, not the last below the fold.

Checked in the play test (each state of the page line; the name on the card; the answer first).

**Doubts.**
- The measurement plays talks back to back and picks the best answer every time. A player guessing will need more. I did not check whether the game limits how often one person can be talked to in a day beyond the three actions.
- "If you are here" on a season's turn is still a narrow door: a hero who talks to Nari Seo and rides away misses it. Whether to widen that is yours; it is the question I added last cycle, now much smaller than I made it sound.
- In the picture a "Skill point gained" toast covered part of the page for a moment. Not mine, and brief.
- Two cycles running I have had to correct a figure of my own in the next entry. Both times I had said the figure was unmeasured; I should measure before I alarm.

## Cycle 192, 31 December 2026: the consequences work, and almost nobody would reach them

No new word from the owner. All automatic runs for the last version were green. No code changed this cycle.

**The Red Banner's keep can be reached.** I asked the game's own route-finder from a hero's first village: a route comes back to every banner's keep (Lantern Pass for the Banner, about the same distance as the others). The game is not at fault. My driver stops moving on the open map around day 7 in some lives, before it ever aims at a keep; I did not trace why and stopped spending time on it.

**A consequence, seen on screen.** With the knowledge from "Nine stakes" held, Nari Seo's own quest opened and read:
> "...I have been told to wait by someone better at it than you." Nine names. You have driven nine stakes.

A fourth answer was there: "Kael Dokgo is doing it again. Nine stakes in a ring, in a field that is not there any more". Pressed. "She stops with the satchel half on. 'Nine. Then he has read the shelf too, and taken the other lesson from it.' ... (Nari Seo: +20. She will name him in the Salt Market.)" It works as written.

**But I had to stage it, and here is why that matters.** I read how a person's own quest opens. The player cannot open it. The game opens it by itself, at the turn of a season, only when all of these are true:
1. the person **feels 45 or more** toward the hero;
2. the person has already **told the hero their past** (which itself needs a talk, an "ask", and a feeling of 25);
3. the hero is standing where they are;
4. it has not happened before for that person, and no other person's quest opened in the last two seasons.

An errand raises the feeling by 3. A good answer in an errand scene raises it by 6 to 22. A new hero starts at 0 to 3. From errands alone, 45 is about fourteen errands for one person, and a hall gives each of its three people one errand in three: roughly **forty services, two hundred days**. With talks it is faster; I have not measured how much.

So the fifteen consequences I wrote in cycles 181 to 191 sit behind a door that a played life to day 50 does not come near. They are real and they work. They are also, for most players, unseen. This is the largest finding since the lost scenes, and it is about my own work.

**Two smaller things from the picture.** In Nari's quest at phone size, only two of the four answers show without scrolling; the new one is last. And the quest's title is just her name.

**What I think should be done (not built; some of it is yours to decide).**
- *Mine, writing only, next cycle:* when a scene gives the hero something a person's quest will use, say so on the result card: "Nari Seo would want to hear this." And put the new answer first, not last.
- *Yours, because it changes how fast things open:* let knowledge open the door. A hero who holds something a person needs to hear could be heard at a lower feeling (say 20, not 45) and without the "past" step. It is the same question as how fast a life rises (open question 1), from the side of story.

**Doubts.**
- "Two hundred days" is arithmetic from the code, not a played life.
- I have not counted how fast talking raises a feeling; a player who talks to one person every visit may reach 45 far sooner.
- Staged by setting the feeling to 45 directly. The answer and result were read from the top card and one picture.

## Cycle 191, 31 December 2026: the last two errand scenes; why the driver never reached the Red Banner

No new word from the owner. All automatic runs for the last version were green. Direction applied, D-39. Nothing changes pace.

**Petra Morrow: "Under the mending"** (Red Banner). Her written secret: the widows' fund ran dry four years ago, and she fills it by selling quietly to the Crown's marshal. Read from the screen:
> "Under the mending in the cart is a crate that is not mending: forty horseshoes, new, with no maker's mark. The carter who takes it at the Ford pays in advance, in Crown silver, and asks no name. Petra Morrow's soup is waiting when you get back. So is she, watching what you do with your face."

Pressed "Ask whose horses wear a shoe with no mark · Charm 82%". Success: "'The princess's. Her money feeds the children she orphaned, and she does not know it. I cannot decide if that is justice or a joke.' She fills your bowl. 'The fund ran dry four years ago. Now two of us know.'"

Used: her own quest (a ledger with one thin column, sixty children, winter) gains an answer: "Raise the price of the horseshoes. She can afford it." She says: "Double. Through the same third party. Let the marshal feed sixty children and wonder why iron is dear this year."

**Grandmother Ottilie: "What comes back"** (Hollow Court). Her secret: she holds the Crown's whole private debt, and wants only to be asked to tea by her cousin the queen. Read from the screen:
> "The bag is heavier going than coming because what you carry out is coin, and what you carry back is paper. On the fifth morning the paper is one sheet under a crowned seal: Halvern's guards, paid another quarter. Grandmother Ottilie reads it, sighs, and drops it in the fire."

Pressed "Ask what she wanted instead of a seal · Charm 82%". Success: "'Tea. A card with my name on it.' ... 'I hold her husband's kingdom in that bag, dear. Now you have carried it.'"

Used: her own quest gains "Write the card yourself. I will put it in the queen's hand." She writes it on the back of a receipt for a quarter of Halvern's guards: "Thursday? Ottilie."

**All fifteen errands now end on a choice, and all fifteen are read later.** Ottilie's fits a phone whole; Petra's scrolls by a few lines.

**Why the driver swore to the wrong banner (cycles 187, 189).** The game did nothing wrong. My driver has a last rule, "press any button not yet pressed", and that pressed Swear at whatever keep it stood in. I barred it. Then the new run walked nowhere for 55 turns: it chose the Red Banner's keep as its goal and never moved. So the Red Banner is unplayed for a new reason, and I do not yet know if the keep cannot be reached on foot from where a life starts, or if my driver's walking fails. If the first, that is a fault in the game and matters; next cycle.

**Doubts.**
- I did not look at a picture this cycle; both scenes were read as text from the top card.
- Ottilie's new answer does what her first answer already does (the queen sends for her, the debt is forgiven), with a warmer result. It is a better road to the same place, not a new place.
- Charm 82% for this staged hero. Three different heroes have shown 37%, 82% and 95% on checks I set at the same difficulty. The spread is the heroes' stats; whether 19 is the right difficulty I have not tested.

## Cycle 190, 31 December 2026: the state of the game, fifth note

For the owner. You have not typed here since before cycle 140. Nothing was built this cycle. All automatic runs for the last version were green.

**A correction first.** Last cycle I wrote that seven of the thirteen errand scenes had been met in play. Counting them by name, it is **six**; one ("One more season") was met in two lives and I counted it twice.

### (a) What changed since the fourth note (cycle 180)

| | Then | Now |
|---|---|---|
| Errands that end on a choice | 5 of 15 | 13 of 15 |
| ...whose outcome something later reads | 3 | all 13 |
| Lost scenes | not known | found and fixed: a season turning during a five-day errand overwrote the waiting scene |
| A poor hero at a castle | no hint; one spent 20 days in the pit and never entered the hall | "Work here: The keep · 50 gold an errand, once sworn" |
| The Swear button | named nobody | names whoever the first errand will come from |

People joined to each other through what a hero learns (your D-39, "the world is connected"):
- **The Ford, from four sides:** Oswin Thornbury's six who slipped away, Ysolde Vael's coin-marks on doors, Rurik Drake who can be told, and a truce between Crown and Banner that pays for it.
- **Garrick Hale and Corvin Ashdown:** the farrier's boy who carried a ring to an inn, and the lieutenant with the ring in his boot.
- **Kael Dokgo and Nari Seo:** nine stakes in a field, and the nine names she means to read aloud.
- **Liora Yoon and Dorian Graves:** an arm that "simply stopped being broken", and an inquisitor asking what you saw.
- **Cassian Voss and Brannagh Crowe:** his page with her name on it, and the warning she can be given.

### (b) What play has shown

- **Four lives sworn** (Circle twice, Crown, Choir), each to about day 40 or 50. **Six of the thirteen scenes met.**
- In the last, a hero met three scenes in three services, by day 39. After that a hall has only repeat lines.
- A stat-checked answer was pressed in a free life once (Wit 95%, success).
- **Not played at all:** the Red Banner; the Hollow Court; anything past day 52; and, most important, **any of the consequences**. Every consequence lives in a person's own quest, and no played life has opened one. Everything in the list above is proven by staging, not by play.

### (c) Open questions, in blocking order

| | Question | What play has added since |
|---|---|---|
| 1 | How fast should a life rise? | A sworn hero now also uses up a hall's scenes in three services. Standing 6 by day 51 |
| 2 | How fast should banners die; the refuges | Rurik Drake dead by day 36 in one life, before the hero could tell him what he would want to hear |
| 3 | Battles | Nothing new |
| 4 | More towns? | Nothing new |
| 5 | The tavern's free board | Nothing new |

My recommendations stand as in the fourth note. None built.

### (d) Rating

**6.5 out of 10**, up from 6.

Up:
1. Serving a banner is no longer one button with a paragraph. Thirteen times it asks something, in the voice of the person asking.
2. The people are tied to each other by things the hero finds out. That is the thing you asked for by name.
3. A real fault that silently ate scenes is gone, found only because a life was played.

Down:
1. The best of it sits behind an oath and three services, and is over by day 40. The middle of a life is still thin after that.
2. The consequences are unproven in play. I do not know how often a player ever opens the quest where the payoff is.
3. Questions 1 and 2 are unanswered, and both decide whether a player has time to meet these people at all.

### (e) If you say nothing, next

1. The last two errand scenes (Petra Morrow, Ottilie Winterhall).
2. Play a life that opens people's own quests, to see a consequence happen; and mend the driver that cannot reach the Red Banner.
3. Then a second scene for the thinnest halls, so a hall lasts longer than three services. Writing only; nothing about pace.

### (f) Budget

21% on this model, 42% on all models, unchanged since 07:07 UTC. Stop line 75%.

## Cycle 189, 31 December 2026: Liora Yoon's scene; three scenes in three services, in play

No new word from the owner. All automatic runs for the last version were green. Direction applied, D-39. Nothing changes pace.

**Liora Yoon: "The carter's arm"** (Choir). Her written secret: every person she has cured is well, and "she has begun to wonder whether they are healed or only convinced". On screen:
> "On the fourth day a carter comes back to the line. Liora Yoon set his arm in spring. It is straight. He says it has begun to ache at night the way it did before she touched it, and only on the nights he doubts."

Answers: look at the arm yourself first (Wit check); send him in to her; "'It is the weather.' Send him home." Looked well: "There is no knot in the bone where a break should have knit. It was never mended; it simply stopped being broken." The third answer: "He goes home relieved, and it stops aching. You find that harder to forget than if it had not."

**Used the same cycle.** Her own quest (her hands an inch above a grey man, "Tell me to do it, or tell me not to") gains a fourth answer for a hero who was there: "Healed or convinced, he will breathe. Ask the carter which he would rather have." She says: "Then it is a lie that sets bones, and I will stop asking it for its papers." Dorian Graves, who is written as waiting for her to slip, adds in his own quest: "You have carried water for the healer at Greywater. If you saw anything there that I should account for, now would be the time."

Thirteen of fifteen errands end on a choice. Petra Morrow and Ottilie Winterhall remain.

**The cut answer (cycle 188's doubt): not a fault.** Measured at phone size: Kael Dokgo's card is 348 high in a 330 window and scrolls. Liora Yoon's, written shorter on purpose, fits whole with all three answers.

**A played life: three scenes in three services.** Sworn to the Ashen Circle on day 24 (the driver again did not reach the Red Banner; see doubts). From the log:
- Day 29, first service: Nari Seo's door, then **"One more season"**. Let the prince in. "You hear her laugh once, which you had not known she did."
- Day 34: Kael Dokgo's field, then **"Nine stakes"**, written yesterday. Pressed "Ask what opens when the ninth stake goes in · Wit 95%". Success: "'A gate,' he says, as another man would say 'a well'."
- Day 39: Thessaly Cheon's crate, then **"The other bidder"**, the scene that went missing in cycle 184. Wrote the name down. "Thank you. That is very clear."

So: the fix for lost scenes holds in play; a stat-checked answer has been pressed in a free life; and seven of the thirteen scenes have now been met in play.

**Every banner holds a keep** on day one (I counted: each has at least one castle). So the driver's failure to reach the Red Banner is the driver's, not the game's.

**Doubts.**
- Three scenes in three services is rich, and then it is over: a sworn hero in the Circle has seen all three by day 39 and gets repeat lines after. That is the open question about how fast a life rises, from another side.
- The life ended at day 39, not 50; the run's time was up.
- Twice now I have told the driver to swear to the Red Banner and it has sworn elsewhere. I have not found why.
- Wit 95% for a new hero against a difficulty I set at 19: this hero's wits are high, or my checks are easy. Liora's showed 37% for a different hero. Not examined.

## Cycle 188, 31 December 2026: the real cause of the lost scenes; Kael Dokgo's nine stakes; two scenes that are now read

No new word from the owner. All automatic runs for the last version were green. Direction applied, D-39. Nothing changes pace.

**The lost scenes: the cause, found properly.** Last cycle I said a chance scene "took the place" of Dorian Graves's and made it come back afterwards. Reading further: there is exactly one place the game picks a chance scene, the turn of a season, and it never looked whether a scene was already waiting. Serving takes five days; when a season turned inside those five days, the errand's scene was overwritten before the player saw it. And my cycle-187 fix would have brought it back a whole season late, since that is the only moment it is asked.

**Fixed at the cause.** The season's turn now leaves a waiting scene alone. This covers every scene set during a several-day action, not only errands (last cycle's doubt). Staged by taps under two banners with a season turning mid-errand: the errand's scene was still there both times. Checked in the play test.

**Kael Dokgo: "Nine stakes"** (Circle), looked at on screen:
> "The stakes Kael Dokgo has you drive are not a boundary. There are nine, in a ring, each capped in lead and scratched with a name you cannot read. The last field you staked for him is a mile back: a pit of glass now, and the birds go round it."

Answers: ask what opens when the ninth goes in (Wit 58%); drive it and walk away fast; pocket it. Asked well: "'A gate,' he says, as another man would say 'a well'. 'They do not come where they like. They come where they are asked.'"

**Used the same cycle.** Nari Seo's quest is to read "the nine names" aloud in the Salt Market. A hero who understood the stakes can tell her: "Kael Dokgo is doing it again. Nine stakes in a ring." She says: "It is not history I am going to read out. It is a warning, and it has his name at the bottom." Kael's own quest (the circle drawn in spilled wine) gains: "You have driven his stakes. You know the circle in the wine is not a figure of speech."

**Two scenes nothing read, now read.**
- Dorian Graves, "One question": a hero who made him hear that the net-mender told the truth gets a new answer in his quest (the warrant for his sister, a year unridden, "Tell me why"): "Because you want to know whether she knows who barred the doors." He says: "Then I will ride, and I will ask. It is the one question I have never put to anyone."
- Thessaly Cheon, "The other bidder": her quest (four names on a list, "I would like someone to tell me not to") now remembers what the hero did with her last list. If the name was left off: "You left a name off a list of mine once. I noticed. I did nothing. I have wondered since what that was."

**Stat-checked answers were pressed on screen at last:** "'She was not.' Make him hear it · Charm 61%" and "Ask what opens when the ninth stake goes in · Wit 58%". By my staging script, not in a free life.

Twelve of fifteen errands end on a choice; all twelve are now used later.

**Doubts.**
- In the picture the third answer ("Pocket the ninth stake") is cut by the bottom of the screen; the card scrolls, but three answers under a long text do not fit at once.
- My script read the page behind the card, so the results of the two pressed answers are from the code, not from the screen.
- Still no life sworn to the Red Banner or the Hollow Court.
- "Nine names" on the stakes ties Kael to the nine who opened the first gate. Nothing written says the nine are the same; I have implied it. If the owner's story says otherwise, this line changes.

## Cycle 187, 31 December 2026: the ring from both ends; and why scenes went missing in play

No new word from the owner. All automatic runs for the last version were green. Direction applied, D-39 ("the world is connected"). Nothing changes pace.

**Garrick Hale: "The other second"** (Crown). His written secret: thirty-eight years ago the king gave him a ring, a purse and a village to ride to; he has watched the boy ever since. Corvin Ashdown's: a Vael signet from a mother who kept an inn. On screen, at the duel he would rather not win:
> "Garrick asks him, too lightly, whether the lieutenant still favours his left knee in wet weather. 'Ashdown? He does.' Garrick nods as if it were news about the price of oats, and is no good to anyone for a quarter of an hour."

Answers: ask him later how he knows a Banner lieutenant's knee (Charm 55%), or hold the coat. Asked well: "I was nine. Nobody looks at a farrier's boy on a horse. The king gave me a ring, a purse and a village to ride to, and there was a woman at an inn with a newborn."

(The entries make Garrick 47 and the ride 38 years ago. So he was nine. I wrote that in, and it makes the secret better.)

**Used the same cycle, both ways.**
- Corvin's quest, for a hero who knows: a new answer, "A farrier's boy carried it to your mother. He is the king's champion now, and he has watched you ever since." He says: "Hale. He keeps turning up. Every bad year I have had, there was a knight at the edge of it who had no reason to be there. I thought he was sizing us up."
- Garrick's quest, for a hero who saw the ring fall: "There is another boy I was told to watch. You have been in his camp. Does he still keep it in his boot?"

Eleven errands now end on a choice.

**A life played sworn; and a real fault.** The driver found no Banner keep and swore to the Choir of Dawn instead. To day 52:
- The Swear button read "Liora Yoon needs water and names..." and the first errand was Liora Yoon's. Matches.
- Day 37: Oswin Thornbury's scene **"The side that is not asked"** played ("Ask Oswin who the man is · Charm 38%"). Four of the eleven have now been met in play.
- **Day 32: Dorian Graves's scene never appeared.** Straight after his errand's card came a chance scene, "Snowbloom" (a child, a tincture, a climb). It had taken the place of Dorian's scene, which was then lost; and on day 47 his errand was told in full again with no scene.

This is the same thing that happened to Thessaly Cheon in cycle 184, which I could not explain then. Five days pass in one press; anything the days throw up can land on top of the errand's scene.

**Fixed.** An errand's scene is now remembered until one of its answers has been given. If something else takes its place, it comes back when that is done. Checked in the play test (displaced, returns; answered, does not return).

**Doubts.**
- I have not replayed a life to see the fix work in play; the check stages it.
- The driver's "press the checked answer" rule fired on nothing I can quote; Oswin's scene line is cut off in the log before the answer. Unknown whether a checked answer has yet been pressed in play.
- Three lives sworn, and none to the Red Banner or the Hollow Court.
- The same displacement can happen to any scene set during a five-day action, not only errands. I fixed errands.

## Cycle 186, 31 December 2026: the fifteen errand-givers, counted

No new word from the owner. Automatic runs for the last version green (one still running on main when read; the same code passed on the branch). Direction applied, D-39. Nothing changes pace.

### The count

From the code, not from memory. "Choice" is an errand that ends on a choice. "Used" means something later reads what the hero learned there. "Met" is in one of the two sworn lives played to day 50.

| Banner | Person | Their written secret | Choice | Used | Own quest | Met in play |
|---|---|---|---|---|---|---|
| Crown | Ysolde Vael | Tore the contract over coin-marks on doors | yes | yes (Oswin, Rurik) | yes | yes |
| Crown | Tamsin Oake | The king lives on gate-moss | yes | yes (the king's loan) | yes | yes |
| Crown | **Garrick Hale** | The king once sent him to a village with a ring | **no** | no | yes | errand only |
| Banner | Brannagh Crowe | Talking to the Court about keeping the ford | yes | yes (the levy; Cassian) | yes | not played |
| Banner | Corvin Ashdown | A Vael signet in his boot | yes | yes (his quest) | yes | not played |
| Banner | **Petra Morrow** | The widows' fund ran dry four years ago | **no** | the fund's house (cycle 155) | yes | not played |
| Choir | Oswin Thornbury | Saw six leave the Ford with sacks | yes | yes (line, quest, Rurik) | yes | not played |
| Choir | **Liora Yoon** | Knows the name of the god that answers | **no** | no | yes | not played |
| Choir | Dorian Graves | Barred the Abbey's lower doors | yes | **no** | yes | not played |
| Circle | Thessaly Cheon | She is the one who does the silencing | yes | **no** | yes | errand only (scene did not play) |
| Circle | Nari Seo | The first gate was opened, not found | yes | yes (her quest) | yes | yes |
| Circle | **Kael Dokgo** | Has learned to make a gate open where he wants | **no** | no | yes | errand only |
| Court | Cassian Voss | Copying the Ledger a line at a time | yes | yes (Brannagh) | yes | not played |
| Court | **Ottilie Winterhall** | Holds the Crown's whole private debt | **no** | the loan (elsewhere) | yes | not played |
| Court | Lucan Moyong | Plants a plum tree for each one | yes | yes (the invitation) | yes | not played |

Ten of fifteen have an errand with a choice. Eight of those ten are used later. Three of the ten have been met in play. Three banners have never been played sworn.

### The three thinnest, and what each needs (a plan; not built)

1. **Garrick Hale and Corvin Ashdown are the same story from two ends.** Garrick's secret is that the king sent him to a village with a signet ring thirty-eight years ago; Corvin has a Vael signet from a mother who kept an inn. Nothing in the game joins them. Garrick's errand is a duel he would rather not win. It needs: a scene at that duel where the other man's second is from the Red Banner and Garrick asks one question about an innkeeper's son; and one line in Corvin's quest for a hero who was there.
2. **Kael Dokgo.** He can make a gate open where he wants; his errand has the hero stake a field, and the repeat line already says the last field "is not there any more". It needs: a scene on the second field where the hero finds what the stakes are for, with Nari Seo's "the first gate was opened" as the other half, the way the Ford has two halves.
3. **Dorian Graves and Thessaly Cheon** have scenes that nothing reads. Each needs one consequence, not a new scene.

### Built this cycle (small)

**The Swear button named the wrong person.** It named the first person on the hall's list; the first service goes to the second. It now names whoever the first service will really go to, and all fifteen have a line. Staged by taps under three banners, button against first errand:
- "Tamsin Oake has a packet that must not stop at inns." Then: "An errand for Tamsin Oake".
- "Liora Yoon needs water and names carried at the harbour shrine." Then: "An errand for Liora Yoon".
- "Corvin Ashdown has recruits who need a week on the picket line." Then: "An errand for Corvin Ashdown".

**For the driver, next time:** answer buttons are tagged `choose`, and a stat-checked one carries its odds in bold inside the button. My rule looked for the right thing; an earlier general rule pressed first. Order, not matching.

**Doubts.**
- "Used" counts any reader, however small. Oswin's is three places; Tamsin's is one answer in one loan scene.
- The secrets are cut to eight words by me. The entries say more.
- I did not look at a picture this cycle; the staging was read as text only.

## Cycle 185, 31 December 2026: both Crown scenes met in play; a hero who never found the hall; Brannagh Crowe warned

No new word from the owner. Direction applied, D-39. Nothing changes pace.

**An automatic run failed** on the branch for the last version (it passed on main, same code). Added to the failure table's lesson: my cycle-184 check read the last result card for its pay line, and in that run another card had replaced it. The game was right; the check was loose. It now checks the gold and standing it counted itself.

**A life sent to the Crown, first try: twenty days in the pit.** The hero reached Halvern Keep on day 27 with 9 gold. The castle's page lists the training yard before the keep. The driver took the first door, fought in the pit, lost, healed, fought again, to day 48, and **never entered the hall**. A town tells a poor hero where the work is (cycle 172); a castle did not.

**Fixed:** a castle's page now carries the same line, keep first: "You have 9 gold. Work here: [The keep · 50 gold an errand, once sworn] [The pit · 40 gold]". Checked in the play test.

**Second try, with that line: both Crown scenes met.** From the log:
- Day 21: pressed "The keep · 50 gold an errand, once sworn", then "Swear to the Crown of Halvern".
- Day 26, first service: Tamsin Oake's packet, then **"Not thyme"** with its three answers ("Deliver it, and tell her you know what it is · Charm 36%"). Answered: sew it shut. "'Thank you,' she says, to all three."
- Day 36, third service: Ysolde Vael's tally, then **"Behind the ford"** ("Look closer at the cut before you write anything · Wit 95%"). Answered: wrote it in the margin. "My scouts found forty doors like that. It is why I tore the contract."
- Days 41 to 51: all three repeat lines, as written: "Garrick Hale has found another duel he would rather not win. You hold the coat. It is getting to know you."

Three of the ten scenes have now been met in play, across two lives.

**Debt paid: Cassian Voss's pages.** In Brannagh Crowe's own quest (she walks you along the ford, pointing at the toll-house), a hero who read Cassian's sealed note now reads one more sentence, "The man from the Hollow Court she has been talking to is Cassian Voss. You have seen her name in his margin", and has one more answer (Charm check): "Your friend from the Court keeps a page with your name on it. You are not his partner. You are next." Success: "I priced everything on this ford except myself." Brannagh Crowe +25, Cassian Voss -20, and he has no hold on her. Cassian's own quest gains a sentence for a hero who knows.

**Thessaly Cheon's scene.** In three fresh worlds it could play on day one. So the cause in cycle 184's life was later: either Hyerin Baek had died by day 35, or another scene took the slot. Not traced further.

**Doubts.**
- I predicted "Behind the ford" on the first service. It came on the third: the first service goes to the second person in the hall. My prediction was wrong; the Swear button names Ysolde Vael and the hero meets Tamsin Oake first.
- In that life Ysolde's line left out Rurik Drake's name, which it does only if he is dead. By day 36. Banners and their captains die fast (the open question from cycle 168).
- The driver still did not press a stat-checked answer; my rule for it did not fire.
- The second life needed me to teach the driver the new line. A player who ignores the line still meets the yard first.

## Cycle 184, 31 December 2026: a scene met in play at last; a fault it showed; the way in; Rurik Drake

No new word from the owner. All automatic runs for the last version were green. Directions applied: D-39 (a connected world), D-38 ("the best tutorials are show not tell"). Nothing changes pace.

**A life that swears.** Fifty days by taps on a copy. The hero walked to the nearest keep on day 9 and swore to the Ashen Circle. From the log:
- Day 25, first service: "An errand for Nari Seo", and straight after it the scene from cycle 181, **"One more season"**, with its three answers ("Ask him what she is waiting to do · Wit 95%"). The driver let the prince in: "They talk until the lamp gutters. You hear her laugh once, which you had not known she did."
- Day 40: the repeat line, as written: "Five more nights at the door for Nari Seo. The light does not change. She looks more worried by that, not less."
- Day 45: "Kael Dokgo wants another field staked, further out than the last. The last one, you notice on the way, is not there any more."

So one of the Circle's two scenes was met, on the first service. First time any of the ten has been seen in play.

**A fault the life showed, fixed.** Thessaly Cheon's errand came in full on day 35 and again, word for word, on day 50. Her scene with a choice could not play in that world (it needs a second person alive), and my cycle-174 rule read "a scene is due" as "do not shorten". Now a scene that cannot play does not hold back the short line. Checked in the play test.

**The way in.** The Swear button's small print said only "Fight their wars, hold land of them, rise in their councils". It now adds one sentence in the world's voice, naming the first person in that hall with work:
- "Ysolde Vael has a road that needs walking."
- "Brannagh Crowe has barns that want counting, and does not say why."
- "Oswin Thornbury has a list he cannot finish alone."
- "Thessaly Cheon has a crate that must not be opened on the way."
- "Cassian Voss has five names in Cinder Row."

Pictured at Halvern Keep. It is seen in play too: the log's swear button reads "... rise in their councils. Thessaly Cheon ...".

**The Ford read through.** Rurik Drake's entry says four hundred and six dead; Ysolde Vael's says "four hundred of them", in her voice; Oswin Thornbury counted "four hundred and six". "Nine years" everywhere. No contradiction; nothing changed.

**Rurik Drake can now be told.** In his own quest (he unfolds the banner with the names sewn in), a hero who learned either half of the Ford on an errand gets one more answer: "Six of yours left the Ford on the third night, with sacks. That is why she tore it." He answers: "Nine years I have read these names and called her a thief." With both halves: "Then it was six men, and not my company, and not her spite." Stated: Rurik Drake +20 or +30; the Crown and the Red Banner less at odds.

**Debt carried:** "You know Cassian Voss is copying the Ledger" (cycle 183) is still read by nothing.

**Doubts.**
- Why Thessaly's scene could not play in that world I did not trace; I fixed what it broke.
- Service is five days a press, so the hero served six times in forty days and reached standing 6. Slower than my cycle-173 figure of land on day 58 suggested for a hero who starts on day 25.
- The driver always takes the first answer. Nobody has yet pressed a stat-checked answer in play.

## Cycle 183, 31 December 2026: Corvin's debt paid; the Court's second errand; a played life that met none of it

No new word from the owner. All automatic runs for the last version were green. Direction applied, D-39. Nothing changes pace.

**Debts paid.**
- **Corvin Ashdown's quest** opened with "I have never shown that to a living soul", which was false for a hero who had seen the ring fall in the ash. For that hero it now reads: "You have seen it once already, in the ash by a picket fire. 'You never asked. That is why I am asking you.'" His first answer is worth a little more with him.
- **Oswin Thornbury's quest**, answer "Tell the princess instead": for a hero who had told Ysolde Vael the marks were "not sent", it now ends: "She had it from you already that the marks were not the company's doing. Now she has the six who did it."

**Cassian Voss: "The fifth name"** (Hollow Court). His written secret: he has copied forty pages of the Ledger a line at a time, owns a magistrate already, and means to own the Banner's quartermaster. On screen:
> "The fifth is a magistrate, who owes nobody, goes grey when you mention the date, and gives you a sealed note 'for Mr Voss. Not for the house. For him.' ... the paper is ruled the way only one book in Cinder Row is ruled."

Answers: lift the seal and read it (Agility 66%); deliver it sealed; or take it to Ravenna Rook, the Hollow Queen. Read: "The next name in the margin is Brannagh Crowe" (who, from cycle 164, is already talking to the Court). Taken to the Queen: "He was always going to. I had hoped for another year." Pictured.

All five banners now have two errands that end on a choice: ten in all.

**Debt:** "You know Cassian Voss is copying the Ledger" is read by nothing.

**The played life met none of the ten.** Sixty days, by taps, on a copy. The hero took seven jobs and fought in the pit three times and **never swore to anyone**, so never served, so never met an errand. The work strip I added in cycle 172 did its job too well for this driver: it always found paid work in town and never walked into a keep. Last cycle's driver swore on day 18 only because it had no such habit.

That is a finding about the game as well as the driver. Ten of the best-written small scenes in the game sit behind an oath, and nothing on the first screens says that swearing is where the stories are. The hint on first entering a castle reads: "Castles belong to lords. Enter the keep to swear an oath or ask for work, or train in the yard."

One good sight in the log: the job result card, titled since cycle 174: "Map the tunnels under the Drowned Abbey · Harder than advertised. You bill accordingly."

**Doubts.**
- I did not rerun the life with a forced oath; next cycle.
- I looked at one picture of three planned.
- Ten scenes in three cycles. They are staged and checked one by one, never yet met in play.

## Cycle 182, 31 December 2026: Nari Seo's debt paid; two more errands, and the Ford seen from both sides

No new word from the owner. All automatic runs for the last version were green. Direction applied, D-39. Nothing changes pace.

**Debt from cycle 181, paid.** Nari Seo's own larger quest (she means to read the nine names in the Salt Market) now knows what the hero learned at her door:
- A hero who let the prince in or questioned him gets a fourth answer: "The prince asked for one more season. I think he is right" (Charm check). Success: "She puts the satchel down, which you had not thought she could do. 'One season. Not for him. Because you stood at that door and did not lie to me about who came up the stair.'" The names stay unread. Failure reads as her going without you.
- A hero who learned what she means to say hears one more sentence: "And do not look surprised. He told me you asked."

**Ysolde Vael: "Behind the ford"** (Crown). Her written secret: she tore the Red Banner's contract because her scouts found the villages behind the ford stripped, with Banner coin-marks on the doors. On screen:
> "On one door-post, under the moss, someone has cut the Red Banner's coin-mark with a knife ... The tally has a column for broken culverts. It has no column for this."

Answers: write it in the margin; look closer first (Wit 57%); or count the culverts as asked. Looking closer finds the mark "cut by hand, in a hurry, and not with the company's iron. Whoever did this was not sent." She says: "Not sent."

**This meets cycle 181's scene from the other side.** Oswin Thornbury knows six men left the Ford with sacks; Ysolde Vael knows only the doors. A hero can now learn either half under different banners. **Used this cycle:** Oswin's own quest text gains a sentence for a hero who knows either half.

**Corvin Ashdown: "What fell out of the boot"** (Red Banner). His written secret: a signet ring with the Vael crest, from a mother who never named his father. On screen: a recruit tips his drying boot by the fire and a ring rolls into the ash. Answers: get it back before the boy looks (Agility 68%), or hand it over crest down and ask nothing: "'My mother kept an inn,' he says, 'and never named my father. He is not dead yet.'" Pictured.

**Debt, to pay next cycle:** "You know what the lieutenant keeps in his boot" is read by nothing. Nor is the difference between knowing the doors and knowing they were "not sent".

Four of five banners now have two errands that end on a choice. The Hollow Court has one.

**Doubts.**
- Under the Crown, Ysolde's errand is the first of the three, so a new sworn sword meets a scene with a choice on the very first service. I think that is good; it is a change in feel I did not plan.
- The Ford is now told in three places (two errands and Oswin's quest). I have not read all three in the order a player might meet them.
- Three play-test failures were again in my checks: an older check assumed one scene per banner.

## Cycle 181, 31 December 2026: two errands written from secrets nobody had used

No new word from the owner. Automatic runs green. Direction applied, D-39: "if the characters have their stories, the world is connected, it feels alive".

Of the ten errand-givers without an errand that ends on a choice, two appeared in only one place in the whole game outside the cast files: **Oswin Thornbury** (Choir) and **Nari Seo** (Circle). Both have rich written secrets. Each now has a scene, told once, on the first time their errand comes up. Nothing changes pace.

**Oswin Thornbury: "The side that is not asked".** His written secret: at the Ford he saw six of his own slip away with sacks, and never told the captain. On screen:
> "On the second side is an old man with a Red Banner buckle filed smooth, who flinches when the sergeant passes and is given the bed nearest the stove all the same. Oswin has written his name, crossed it out, and written it again."

Answers: "Ask Oswin who the man is" (Charm 67%) or "Leave the name where he put it and say nothing". Asked well: "One of six who left the Ford on the third night with sacks. I saw them go and was too tired to stop it. It is why the contract was torn, and Rurik Drake has blamed a princess for nine years. I keep him warm."

**Used the same cycle:** a hero who knows gets a different line when Oswin's errand returns: "The name you know is still on the side that must not be asked. This week there is a second blanket on that bed, and Oswin does not look at you while you notice."

**Nari Seo: "One more season".** Her written secret: she knows the first gate was opened, not found, and a prince has asked her to wait. On screen:
> "a man comes up the stair in a plain cloak and good boots and asks, politely, to be let in. Your orders are that nobody passes. He has ink on his fingers and the Vael jaw"

Answers: "Let the prince in"; "Ask him what she is waiting to do" (Wit 48%); "Nobody passes. Those were her words". Each ends differently with Nari Seo and Emeric Vael. Pictured.

**Debt, to pay next cycle:** "You know who asks her to wait" and "You know what Nari Seo means to say" are read by nothing yet.

**Under the hood:** a banner can now hold a second such scene; the first five are untouched and still fire (checked).

**Doubts.**
- Both people already have a larger written quest about the same secret. These scenes come earlier and smaller; I have not checked that the quest's text still reads right for a hero who already knows.
- The use of the Ford knowledge is one line. It is a consequence, but a small one; the real one would be with Rurik Drake.
- Three play-test failures on the way were faults in my check, not the game (a queued scene took the slot I was reading).

## Cycle 180, 31 December 2026: the state of the game, fourth note

For the owner. You have not typed here since before cycle 140. Nothing was built this cycle. All automatic runs for the last version were green.

### (a) What a player would notice that is new since the third note (cycle 165)

1. Five errands end on a choice, and what you learn in three of them is used later (the king's loan, the Banner's levy, the gardener's invitation).
2. An errand is told in full once; after that, a short line that knows it is a repeat.
3. When your banner is destroyed you are told, on the spot and on a card, and who is left.
4. A hero short of gold is shown where the work is, in towns and villages. Jobs, dice, the pit and unpaid wages state their figures.
5. Bad news that passed on the map's bottom line waits behind a chip.
6. Result cards have titles that say what happened, not "Time well spent".
7. The skill tree says where a first point goes; battle skills show their figures.

### (b) What the looking taught

- **Three played lives.** A careless hero earns about 300 gold in 80 days. A sensible one is given land on day 58 by pressing Serve. A hero who takes jobs earns less than one who serves, with more risk.
- **The tour of the chips.** Skills, ambitions and bad news were each better than I feared. Three times the fault was my drivers, which do not open chips.
- **108 battles.** The plan matters more than luck. The shield wall is best but not unbeatable. A bold captain never wins an even fight.
- **Two guesses of mine were wrong.** Why oaths ended (it was the banner being destroyed, found by tracing after two cycles of fixes for a cause I had invented). Whether the enemy's named mode was true (it was).

### (c) Open questions, in order of how much each blocks

| | Question | What I measured | My recommendation |
|---|---|---|---|
| 1 | How fast should a life rise? | Land on day 58 from eight presses in one hall. Serving pays 10 gold a day with no risk; jobs about 6 with risk | One errand a week from each hall. Not built |
| 2 | How fast should banners die, and what of the fallen? | 26 of 45 banners destroyed in three years; the Crown gone in year one in 3 worlds of 9. Their people stay in the captured keep | First: a home seat cannot fall in the first two years. Then: the refuges (cycle 175) |
| 3 | Battles | Bold captain lost 36 of 36. Advice against a careful captain may point the wrong way. A held horse is not held unless in reserve | Strengthen the bold mode; correct one line of advice; say the reserve rule on the plan screen |
| 4 | More towns? | Four towns; every venture, rival and order shares them | Two or three proposed on paper first, from the existing cast |
| 5 | Should the tavern's free throwing board pay? | About 35 gold a week in each town for no risk | Small, and once a visit |

### (d) An honest rating

**6 out of 10** as a mobile game good to play. The same as last time, on firmer ground.

Why not higher: the middle of a life is thin. The first forty days now explain themselves. After land, a player has gold and standing and little that asks anything of them, and the fastest road there is one button. The world's people are well written and mostly met as the sender of an errand.

What would raise it most: an answer to question 1, then scenes that make the named people want things from a landed hero (your direction D-39: "if the characters have their stories, the world is connected, it feels alive").

### (e) Next

With a free hand: more errands that end on a choice, written from the cast's unused secrets, each leaving something a later scene uses.

Not without your word: anything that changes pace (errand limits, war speed, prices), the map, battle balance, the tavern board.

### (f) Budget

| When (UTC, 31 Dec) | This model | All models |
|---|---|---|
| about 02:00 | 9% | 18% |
| 04:46 | 20% | 40% |
| 06:04 | 21% | 41% |

Stop line 75%. The jump between 02:00 and 04:46 was far steeper than my own cycles explain; other sessions share the pool. If that rate returned, the line would be reached within hours; at the last hour's rate, not for days. I check every cycle and stop at the line.

## Cycle 179, 31 December 2026: 108 battles, four plans against three kinds of captain (a report; nothing built)

No new word from the owner. Automatic runs green. No code changed.

**Last cycle's two surprises, traced.**
- **Orders changing without me: intended, and announced.** Three rules, all written down in the code with their reasons. Foot told to advance charges when it reaches the enemy. Bows told to advance stop when in range. Horse left on "Hold" goes in a second and a half after the lines meet, with the words "The lines have met. Your horse goes in." Troops put in reserve are left alone. So the answer to "can I save my best troops" is yes, by reserve, not by "Hold". The message shows for three seconds; the order buttons then read "Charge" with nothing to say why.
- **The enemy's named mode is true.** In six openings the word on the screen matched the mode the enemy used every time (slippery = kite, careful = defend, bold = attack). My doubt came from asking the game a second time, which rolled again. My mistake.

**The fights.** Even sides, three sizes, four plans, three kinds of captain, three fights each: 108 in all. Run by the game's own step at full speed, not watched. "Hand" is: horse held, then sent in by the Horse and Charge buttons as the lines meet.

Wins out of three:

| Captain | Size | Advance in line | Shield wall | By hand | All-out charge |
|---|---|---|---|---|---|
| Bold | small | 3 | 3 | 3 | 3 |
| Bold | middle | 3 | 3 | 3 | 3 |
| Bold | large | 3 | 3 | 3 | 3 |
| Careful | small | 3 | 3 | 3 | 3 |
| Careful | middle | 1 | **3** | 2 | **0** |
| Careful | large | 2 | 1 | 0 | 0 |
| Slippery | small | 3 | 2 | 3 | 1 |
| Slippery | middle | 3 | 3 | 2 | 3 |
| Slippery | large | 2 | 3 | 1 | **0** |
| **All 27** | | **23** | **24** | **20** | **16** |

**What this says.**
- **The plan matters more than luck.** Against a careful captain at middle size: shield wall 3 of 3, all-out charge 0 of 3. That is your "more control over the battle", and it is real.
- **The shield wall is the best single plan but no longer beats everything** (the claim from cycle 142). It lost two of three at large size against a careful captain, where advancing in line won two of three. It is also by far the cheapest in soldiers: against a slippery captain at middle size it lost **2 of 41**, where advancing lost 24.
- **A bold captain cannot win an even fight** against any plan: 36 of 36. That mode is the weak one.
- **All-out charge is a trap** against anything but a bold captain (7 of 18).
- **My hand plan did worse than the ready-made ones** (20 against 23 and 24). Sending the horse in by hand at the meeting of the lines is what the game already does for you.
- **The screen's advice is mostly right.** Bold: "A line that holds will break them": yes, the wall wins with the fewest losses. Slippery: "Hold your foot in a wall": yes. Careful: "Go forward in line": doubtful; at middle size the line won 1 of 3 and the wall 3 of 3.
- **Length.** 38 to 145 seconds, typically about a minute; a wall against a slippery captain at small size ran 228 seconds, mostly waiting.

**For your decision on battles** (nothing to be built without your word). The frame you asked for is there and works: plan, groups, orders, named enemy modes. The gaps I can now name: the bold captain never wins; the advice for the careful captain may point the wrong way; a held horse is not held unless in reserve and the screen explains that for three seconds only; the hand of the player during the fight adds nothing over the presets, so far as one hand plan shows.

**Doubts.**
- Three fights a cell. A cell of 2 against 3 means nothing; I lean only on the cells of 0 and 3 and on the totals.
- Even sides only, plain ground, no companions beyond the hero, no walls. Real fights are rarely even.
- Not watched: I read results, not the look of the fight.
- My one hand plan is one idea of clever play; a better player would find others.

## Cycle 178, 31 December 2026: three battles played by taps (a report; nothing built)

No new word from the owner. All automatic runs for the last version were green. No code changed this cycle.

Three field battles on the phone-size screen, even sides, the default plan, no orders given after "Begin the battle".

| Battle | Sides | Length | Result | Losses |
|---|---|---|---|---|
| Small | 19 against 18 | 54 seconds | Victory | 7 of 18 down; theirs 13 down, 5 fled |
| Middle | 41 against 40 | 52 seconds | **Defeat** | 16 of 40 down; theirs 15 |
| Large | 73 against 72 | 78 seconds | Victory | 38 of 72 down; theirs 52 down, 20 fled |

**Every button, read from the screen.**
- Plan phase: "Shield wall", "Advance in line", "All-out charge", "Let the captains lead"; groups "All", "Foot 50 (5 squads)", "Bows 14", "Horse 8", "Companions 1"; orders "Hold", "Advance", "Charge"; "Withdraw"; "Begin the battle".
- During the fight, added: "Fall back"; "You fight: Recklessly / Steadily / Guardedly"; "Rally. Once. Steadies the line: +9 morale"; "Pause"; "Speed x1"; "Skip to the end"; "Retreat".

**Your sentences, held against the screen.**

| Your words | What the screen does | Gap |
|---|---|---|
| "position your troops in a strategy phase" | Yes. "Choose a plan, or pick a group and tap the field to place it." Each squad is labelled on the field ("Foot 2 · Advance") | On a phone the Horse and Companions buttons and the three orders are below the panel's first screen; "Begin the battle" is always visible, so a player can begin without ever seeing them |
| "simplified rts buttons to say when and how they attack" | Yes: Hold, Advance, Charge, Fall back, by group | "When" is only by tapping at the moment. There is no "charge when they are close" |
| "save their best troops" | Partly. Horse starts on "Hold" by default. Foot can be told to hold | I did not find a button named for a reserve on the first screen, though the code has one. Foot is one group of five squads in the list; choosing one squad means tapping it on the field |
| "The cpu also implements strategy ... modes like aggressive, cautious, kite" | **Yes, and it tells you.** "Their captain is **bold**. They will come at you early and hard. A line that holds will break them." Also seen: "slippery" (bows shoot while the rest give ground) and "careful" (waits, keeps men back) | The advice names the answer, which is kind to a new player and may leave little to work out |
| What beats what | "Swords beat spears, spears beat horse, horse beats bows and swords. Tap an enemy to see what beats it." | None |
| "battles should be slightly longer" | 52 to 78 seconds with no orders given | Short for a battle of 73 a side. Your call whether this is "slightly longer" enough |
| "slightly scaled down, so the battles have weight" | Not something three default battles can show | Untested this cycle |

**Two things I did not expect.**
- **My orders changed without me.** In the middle and large battles I began with Foot on "Advance" and Bows on "Advance"; eighteen seconds in, the buttons read "Foot · Charge", "Bows · Hold", "Horse · Charge". I gave no order. Something moves the groups to new orders during the fight. If that is intended (the line charging on contact), the screen does not say so; a player who set "Advance" on purpose would find it overruled. I have not traced the cause.
- **The middle battle was lost** on even sides with the default plan, against a captain the screen called "careful" and advised: "Go forward in line, and keep your horse for the moment the lines meet." The default plan did go forward in line. I did not send the horse; a default player would not either.

**What a player cannot do, from what I saw:** set an order to happen later; see how long a "Rally" or a stance lasts; tell from the end card why the battle was lost ("Yours down: 16 of 40" and no word on what broke).

**Doubts.**
- One battle of each size. A single defeat proves nothing about balance.
- I asked the game afterwards what temper the enemy had and it gave a different word from the one on the screen in two of three battles. Either the temper is drawn again on each asking or my reading was wrong. To check next cycle.
- I pressed nothing during the fights, so I have not felt the controls, only read them.

## Cycle 177, 31 December 2026: the ambition chip, opened as a new player would

No new word from the owner. All automatic runs for the last version were green. Why this: "Choose an ambition" sat unopened for 80 days in the first played life.

**The screen is in good order.** One tap from the chip, read from the screen:
- "What will you set your company to? Choose one. Reaching it pays a reward, and then you choose again."
- Six choices, each naming its way, its test, its progress as a number and its reward before choosing: "Gather a following · Command · Lead five soldiers or companions · 0/5 · 40 gold, morale". The others: "A full purse" (your own strength), "Under a banner" (Crown), "A first cargo" (Trade), "A hand in the dark" (Shadow), "Someone at your side" (Fellowship). All five ways are there by name.
- Two taps to choose. The map chip then reads "Someone at your side 0/1".
- Opened again: "You may set it aside and choose another. Nothing is lost."
- When met, it paid at once and offered the next in the same way: "Three who would follow · Fellowship · Hold three bonds of 60 or more."

So the chip was unopened because my drivers do not open chips, not because the screen fails. I have now said this about three screens in a row (bad news, skills, ambition); the drivers are the weak instrument here.

**Two small faults fixed.**
- "morale" was the one reward without a number. Now "40 gold, morale +6". Pictured.
- **A fresh life opened with a red chip, "Something went wrong: read", on day one.** It was the line about gaining a rival. A rival is news, not a fault; it no longer raises that chip. Read from the screen: the day-one chips are now date, company, food, ambition, skill points and the first thread.

**Not changed.**
- Day one still shows two red chips (ambition, skill points) before the player has done anything.
- I staged the "met" ambition by putting a companion in the party; I did not see the reward card a player would see, because the staging cleared it.

## Cycle 176, 31 December 2026: the skill tree, opened as a new player would

No new word from the owner. All automatic runs for the last version were green. Why this: all three played heroes ended with 3 to 9 unspent points.

**What the first screen shows** (tapped from the chip "5 skill points to spend", read from the screen):
1. "5 points to spend · 0/104 steps taken."
2. Two tabs: Elements, Ways of life.
3. "Ultimates held: 0 of 4 while the Calamity walks."
4. A paragraph on how the diagram works, and the top third of the diagram. The rest is below the screen.

**Can a new player tell?**

| Question | Answer | From the screen |
|---|---|---|
| What a point buys | Yes, after one tap | "Fire affinity · lasting gift · Strength +6 · Learn · 1 point" |
| What a first choice does, with a number | Gifts yes. **Battle skills no** | "Ember Bolt · A dart of fire." No figure |
| What cannot be undone | Yes | "Choose one. The other is closed to you unless you start over." |
| Where the five ways are | Yes | The "Ways of life" tab: Command, Trade, Shadow, Crown, Fellowship. "Sharp eye: everything you buy costs 6% less" |
| Your rule of four ultimates | Yes, on both tabs | "you may hold only four heights in all, elements and ways together" |

Three taps from the chip to a spent point: chip, a step, Learn. The tree is in better shape than I feared. The reason heroes did not spend is, I think, that nothing on the first screen says where to begin: 104 steps and no first one.

**Two faults fixed, wording only. No balance touched.**
- A hero who has spent nothing now reads first: "**Your first point:** tap the first small step on any spoke. Each costs 1 point and is a lasting gift, with its figure shown before you spend." It goes away after the first step. Pictured.
- Battle skills now show their figures before buying: "Ember Bolt · A dart of fire. Power 20; about 12 seconds between uses."

**The rest, not changed.**
- Most of the diagram is below the first screen on a phone; "Zoom in" is the first button.
- "Power 20" is not explained anywhere (20 of what?). It lets two skills be compared, no more.
- Your rule that an even spread reaches every mid-tier skill and no ultimate is a balance rule; the screen does not say it and I do not think it should.
- "Starting over" (the draught of forgetting) is well explained but sits on the first page of a hero who has nothing to forget.
- The played drivers never tap the diagram, so "heroes do not spend points" is a fact about my drivers as much as about players.

## Cycle 175, 31 December 2026: where a fallen banner would go (a report); two small repairs

No new word from the owner. All automatic runs for the last version were green.

### For you to read: the smallest honest version of "a broken banner lives on"

Today, when a banner loses its last land, a coin is tossed for each of its people (join the victor, or belong to nobody), and most go on living in the captured keep (cycle 170). Below is what the writing already supports instead. **Nothing here is built.**

| Banner | Refuge (already on the map and in the writing) | Why there | Who would not go, and why |
|---|---|---|---|
| **Crown of Halvern** | The Drowned Abbey | Queen Maren Vael's faith; her entry already places her near it; the Abbey's barred doors are the Choir's secret, so the Crown hiding there has a sting | **Odile Sterling** (goal: wealth; in debt to the Hollow Court): she goes to Cinder Row and her creditors. **Ysolde Vael** (goal: the throne): she stays in the field with whatever company is left |
| **Red Banner** | Redwater Ford's own villages, with Petra Morrow | She keeps the widows' fund and feeds people nobody counts; soldiers go where the soup is | **Brannagh Crowe** (wants land, already talking to the Court): turns to whoever took the Ford. **Jaeho Kwon** (wealth): follows the money |
| **Choir of Dawn** | Greywater's harbour shrine | Liora Yoon "has not turned anyone away yet" | **Seol Jin** (goal: the throne, writes the sermons): offers the victor a pulpit. **Dorian Graves**: wherever there is still someone to question |
| **Ashen Circle** | Thornholt, a village, with the sealed shelf | Thessaly Cheon's whole purpose is that the books not be taken; she would move them before the walls fell | **Kael Dokgo** (throne; "soldiers ask not to fight beside him again"): sells his fire to the victor. **Hyerin Baek** (power): the same, more cheerfully |
| **Hollow Court** | It does not flee. Grandmother Ottilie's Row goes on under any banner | A court of thieves and bankers has no seat to lose; the victor finds it owes them money | **Cassian Voss** (the heir who would use it): presents himself as the new owner's friend |

**What the player could then do.** Three steps, each small:
1. **Find them.** The "No banner" card already says who is left and where; it would say the refuge.
2. **Carry word.** One written scene per banner at the refuge: the people there ask one thing of you, from who they are.
3. **Take the seat back for them.** If the hero's company takes the old seat while refugees live, the banner rises again under its own name, with the hero as the one who did it.

**The smallest build.** Five rows of data (refuge, who turns, who leaves for elsewhere); the coin toss in the two breaking rules replaced by a lookup; the people moved to the refuge; one scene each; one rule in capture for the restoring. **No change to how fast wars go.** About four cycles: one for the data and the moving, two for five scenes, one for the restoring and its checks.

**My recommendation** stays as in cycle 168: first stop seats falling in the first two years (option A, one rule), then this. Without A, this would run in most lives before the player has a company.

### Built this cycle

**The village page** opened on two recruit buttons. A hero with under 200 gold now sees, above them: "You have 60 gold. Work here: [The fields · 8 food, two days] No gold in it: a village pays in what it has." Pictured.

**The bad-news list was noisy.** I played thirty days and opened the chip by tap. It held four things: two failed jobs, a lost gate, and "a rival now". Three of the four had already been shown to the player on a card of their own. Now a bad note that is followed at once by a card does not count as unread. What waits is only what passed by on the map's bottom line: missed wages, desertion, a banner broken, a holding lost.

**Doubts.**
- The refuges are my reading of other people's writing (the cast was written over many cycles, some by the other worker). Each choice should be checked against the full entries before anything is built; I read roles, goals and homes, and the secrets I already knew.
- "Thornholt" for the Circle is the weakest: I chose a village near the Spire; nothing written names it.
- After the narrowing, I did not replay thirty days to see what the list holds now.

## Cycle 174, 31 December 2026: an errand is told once; a job taken in play at last

No new word from the owner. All automatic runs for the last version were green. Nothing here changes the pace: gold, days and standing are as they were.

**An errand is told in full once.** After that the same person's errand comes as one short line that knows it is a repeat. Fifteen lines written, one for each named person. Read from the screen, serving five times under two banners:
- First: "Tamsin Oake, the king's physician, wants a packet fetched from a herb-wife three valleys off..." Fourth: "Another packet for Tamsin Oake. You know the road now, and which inns not to stop at."
- "Garrick Hale has found another duel he would rather not win. You hold the coat. It is getting to know you."
- "The knitting bag again for Grandmother Ottilie, across the Row and back. You have learned not to guess its weight aloud."
- "Kael Dokgo wants another field staked, further out than the last. The last one, you notice on the way, is not there any more."

**A job, taken in play.** A third played life: jobs before oaths, to day 49. First time any played hero has used the job board.
- The town page already says, to a newcomer: "New here? The job board pays, and its first posting suits you." I had not known that line existed. With the strip under it, the work is now hard to miss.
- The board read well in context: "Argue a case before the magistrate · Wit 95% · Simple. Pays 55 gold and 10 food; fail and you are hurt". Pictured.
- Six jobs taken, three done: 55, 55 and 94 gold. Three failed at 39% (health -10% to -18% each). 204 gold in 36 days.
- **A board holds three jobs a season and then says "bare until next season".** The hero emptied two towns' boards.
- **Fault, fixed:** the result cards said "Quest complete" and "Quest failed" and not which job. They now carry the job's name: "Argue a case before the magistrate", or "Failed: Hunt the thing that sings near Plum Ridge".

**The comparison this gives, for your question on pace.**

| Road | Gold a day | Risk | Limit |
|---|---|---|---|
| Serve a banner | 10 | none | none |
| Job board | about 6 | hurt on a failure | three a season in each town |
| Pit | up to 40 a fight | carried out on a loss | none |

Serving pays most, risks nothing, never runs out, and also gives land. The job board, which has risk and a limit, pays less. That is upside down.

**The grant card** was 425 characters and its second answer fell below the screen. Cut to 336, keeping "I should like, once, to give it to someone for staying." Pictured: both answers now show.

**Doubts.**
- The short errand lines are one per person. By the seventh service the same short line returns. Better than the same long one; still a repeat.
- A short line never plays the first time an errand has its scene with a choice, by design; I checked that in the play test, not by taps.
- The table's "gold a day" for jobs comes from one life with three failures at 39%. A hero who only takes the 95% job earns less but is never hurt.

## Cycle 173, 31 December 2026: the sensible player holds land on day 58 by pressing one button

No new word from the owner. All automatic runs for the last version were green.

**The life.** The same tap-driver as before, with different habits: take paid work when short, never gamble, hire nobody it cannot pay, swear at the first friendly keep, and serve when sworn. Played to day 83.

| | Careless hero (cycles 161, 169) | Sensible hero (this cycle) |
|---|---|---|
| Gold, day 40 | 0 | 291 |
| Gold, day 80 | 40 | 728 |
| Standing, day 80 | 1 | 12 |
| Land | none | **the Ninth Gate, given on day 58** |
| Company | 4 or 5, unpaid | nobody |

**How.** It swore to the Crown on day 18 and then pressed "Serve the Crown of Halvern" thirteen times in a row without leaving the keep. Each press: five days, 50 gold, standing +1. Eight presses is land.

**This is the answer to "how fast does a life rise", and I think it is a fault.**
- The fastest road to land in the game is one button, pressed eight times, in one room. No fight, no journey, no risk, no company.
- **The three errands came round and round.** Tamsin Oake's packet five times, word for word. Garrick Hale's duel four times. Ysolde Vael's road tally four times.
- The king says, giving the land: "I have given land to men for winning. Forty-four years of that. I should like, once, to give it to someone for staying." Written for a patient servant. It reads oddly after forty days.
- Earning: 650 gold from errands, 37 from the first rent. Spending: 22.

**What I would do, not built, because it is your question (how fast a life rises):** a banner has one errand a week to give, not one every five days for ever; and each named person's errand is told once, after which that person has nothing more for you until you have done something elsewhere (a job, a gate, a fight under the banner's colours). Standing 8 would then take about two seasons and some travelling, not forty days in a hall.

**What from cycles 154 to 172 was met in play.**
- **The errand with a choice: met, and it read well.** First errand: Tamsin's packet. The next card, under her portrait: "Not thyme ... you are carrying it to the king's physician, who told you not to stop at inns." with "Charm 57%" on the middle answer. Pictured. The driver sewed it shut; "'Thank you,' she says, to all three."
- **Errand titles: met.** "An errand for Tamsin Oake", "An errand for Garrick Hale". Ysolde's read "Five days of errands" because her text does not begin with her name. **Fixed**: the title now takes the person from the reward line.
- **The bad-news chip: met.** "3 things went wrong: read" on the map on day 16, pictured. The driver never opened it.
- **The grant: met**, day 58, pictured. The card is long: the second answer is cut by the bottom of the screen until scrolled.
- **Not met:** the work strip (gold never fell under 200 inside a town), the job board, sergeant, levy, shop, warden.

**Other things the pictures showed.** Health 12 of 100 on day 19 after one pit loss and two gates lost; the hero rode on like that. Twelve pictures looked at.

**Doubts.**
- I built the "sensible" driver, and it found the degenerate road in one life. A person might get bored of the button sooner than the script did. Bored is not better.
- One life only.
- The job board and the work strip, the subject of the last two cycles, were not met by either kind of hero. I have still not seen a played hero take a job.

## Cycle 172, 31 December 2026: where the work is; titles that say what happened

No new word from the owner. All automatic runs for the last version were green.

**What a phone shows before scrolling.** Pictured at phone size.
- **A town page, before:** the picture, two lines about the town, then the tavern ("Hire swords..."). The first thing on the screen spends. The first thing that earns, the job board, was below the fold.
- **A village page:** "Recruit 3 Peasants, 12 gold each" and "Take one, 12 gold". Both spend. "Work the fields" is below.

**One change: a strip at the top of a town page**, shown only while the hero has under 200 gold. Read from the screen and pictured:

> You have 60 gold. Work here: [Job board · 55 to 132 gold] [The pit · 40 gold] [The tavern's board · once a week]

Each is a tap straight to that place; I tapped the first and landed on "Job board at Salt Market". The doors below are in the same order as before.

**"Time well spent" is gone from most results.** Each day action now carries its own title. Read from the screen: "At the yard" (strength), "A round bought", "The dice", "A day of rest", "An errand for Nari Seo". An errand without a named person at its head reads "Five days of errands".

**The bad note's date (last cycle's doubt).** I read both clocks: the note and the map chip use the same one. The mismatch I saw came from my own staging, which had moved the day without moving the season. No change.

**Doubts.**
- The village page still opens on two buttons that spend. I made one arrangement change, as I set myself, and left it.
- The strip names the tavern's free board as work. If you decide that board should not pay, the strip must change with it.
- Six titles asked for, five read: the sixth (training wit) did not produce a result in my staging, I think because a scene had come up. The play test covers the title rule itself.
- Whether a strip is the right cure, or the doors should simply be reordered, is a matter of taste I have decided alone.

## Cycle 171, 31 December 2026: bad news that waits; why the hero is poor

No new word from the owner. All automatic runs for the last version were green.

**Bad news now waits to be read.** The map's bottom line shows only the newest note, so "You cannot make the wages" was gone within the day (cycle 170). Now a note of that kind puts a red chip on the map, "Something went wrong: read" or "2 things went wrong: read", which stays until opened. Opening it lists the last five, newest first, with the new ones marked.
- Staged: a missed payday, then two ordinary notes. The bottom line read "An ordinary thing."; the chip still read "2 things went wrong: read". Pictured, opened, list read from the screen, chip gone afterwards.
- The second thing on the list was a surprise: "Sable Ferrow hears about your awakening and stops smiling. You have a rival now." That is written as bad news, so it counts. I think that is right.

**Why the hero is poor: the ledger.** From the played life of cycle 169, every change in gold, by the press that caused it.

| | Days 1 to 40 | Days 41 to 80 |
|---|---|---|
| **Earned** | 140: errand 42, dice 48, tavern board 35, other 15 | 163: tavern board 70, errand 50, pit 40, fields 3 |
| **Spent** | 240: hired swords 124, recruits 48, wages 41, food 22, other 5 | 123: dice 75, recruits 36, grooms 12 |

- **About 300 gold earned in eighty days.** One errand in each forty. Wages went unpaid in the second forty.
- **The hero never opened the job board.** Not once in eighty days and four town visits. A simple job pays 55 gold for four days; ten of them would have tripled his income.
- Why not: on a phone the town page is 1,720 points tall and the screen is 360. The job board is the third door, at 403: just below the first screen. Its label said "3 postings" and nothing about pay. The tavern and the market are above it.
- The first forty days' money went on soldiers (172 of 240) that the second forty could not pay.

**One fix.** The job board's door now reads "3 postings. Paid work: 55 to 132 gold a job, about four days each". I did not move it up the page.

**The tavern's throwing board** pays about 35 gold once a week per town at no cost. With four towns that is up to 140 a week for nothing, more than a job. Reported, not changed.

**What I take from this.** The hero is poor because the paying work is quiet and the spending is loud. Recruits and hired swords are the first buttons on a village and a tavern page; the work that pays for them is a scroll away and did not say it paid. That is a fault of arrangement, and it is cheap to mend. It does not answer how fast a life should rise, which is still yours.

**Doubts.**
- The driver presses the first button it has not pressed. A person scrolls. But a person also has no reason to scroll past a tavern to a door that says "3 postings".
- The day shown on a bad note can be a day off at the turn of a season.
- I did not picture the job board's new label, only read it in the play test.

## Cycle 170, 31 December 2026: small repairs, and where a fallen court goes

No new word from the owner. All automatic runs for the last version were green.

**Looked at (owed from last cycle).**
- The pit: the ring now opens "The Laughing Twin. Stand where the ring is bright and your blows land in full." Pictured.
- A missed payday: the picture showed a fault. One of five soldiers left, the new line was written, and **by the time I looked it had been replaced** by "Eunbi sends a parcel from home". The map's bottom line shows only the latest note. A player who was not watching that line at that moment never learns why the company shrank. Not fixed: it needs a card or a chip, and I want to do that properly. It is the first job next cycle.

**Two buttons that now say what they mean.** Read from the screen; the first pictured.
- A person who is out with a company: "Riding with 49 soldiers. At their company near Halvern Keep. You must ride there to deal with them. A company on the march does not wait: he may have moved on before you arrive." The button reads "Ride to where they are now".
- "Renounce your oath: You will be a free sword again. You lose your standing (5)", and the land too if you hold any.

**The older war path.** There are two places in the code where a banner can be broken. Only one told the player (cycle 167). The other runs if a season is ever turned outside the map's own clock. I could not prove it never runs, so both now call one shared rule. The third place, where the player's own armies break a banner, can only break an enemy.

**Where a fallen court goes (for option B; nothing built).** I staged the Crown losing its last land to the Red Banner and asked the game where its thirteen named people were.

| | The day after | Thirty days after |
|---|---|---|
| King Aldric Vael | **kneels to the Red Banner**, in Halvern Keep | kneels to nobody, at Redwater Ford (a Red Banner town) |
| Ysolde Vael, the marshal | kneels to the Red Banner, in Halvern Keep | nobody, at Redwater Ford |
| Odile Sterling, the chancellor | nobody, in Halvern Keep | nobody, at the Drowned Abbey |
| Tamsin Oake and eight others | half Red Banner, half nobody, all in Halvern Keep | all nobody, all still in Halvern Keep |

- **On the day his kingdom falls, a coin is tossed for whether the king joins his conquerors.** It is the same toss for everyone under the banner. Here it came up yes for the king and the marshal.
- **A month later nobody kneels to anybody**, and nine of thirteen are still living in the keep the Red Banner took, as if nothing happened.
- Nobody is captured, exiled, ransomed or killed. Your direction D-39 gives the example of a lord who "would have high value prisoners". A conquered court is the clearest case of that, and today it produces none.

**Doubts.**
- The missed-payday line is still easy to miss. I found it and left it for one cycle.
- I do not know why everyone's banner was empty after thirty days; something clears it. I did not trace it.

## Cycle 169, 31 December 2026: days 40 to 80, played by taps

No new word from the owner. All automatic runs for the last version were green.

**The life.** A fresh hero, driven by taps on whatever was on top, to day 80. From day 40: trained four stats, swore to the Ashen Circle at day 55, worked a village's fields twice, climbed for a herb (83% shown, failed, hurt, karma +14), cleared a gate his foster mother sent word of, drank with strangers, threw dice twice, ran one errand, won one pit fight. Twelve pictures looked at.

**What the forty days showed.**

| | What happened | Kind |
|---|---|---|
| 1 | **Gold was 0 on most days.** 5, 40, 0, 50, 38, 2, 0, 35, 0, 40. The same as days 1 to 40. | nothing worth doing |
| 2 | **Dice: "Up to 100 gold on the table."** It staked everything he had, twice (40, then 35), and lost both. Nothing said it takes all you carry, or the chance. | cost not stated: **fixed** |
| 3 | **Payday with an empty purse, twice.** The map's bottom line said "You cannot make the wages. Men leave". The company went 5 to 4. It did not say how many, or what was owed. | cost not stated: **fixed** |
| 4 | **The pit opponent was called "The."** The picture shows "The. Stand where the ring is bright". The fighter was "The Laughing Twin", cut to a first word. "Old Senn" would be "Old." | fault: **fixed** |
| 5 | **"Ride to them" chased a lord who was moving.** Three days' ride to where the Archmage had been; she was gone. Twice. | cost not stated |
| 6 | "Throw at the board" pays about 35 gold every visit, at no cost. It was the hero's main income. | too generous? |
| 7 | "Renounce your oath: You will be a free sword again" was pressed by the driver, then he swore again: standing 1 to 0. The button does not say standing is lost (the confirmation does). | small |
| 8 | "Gate cleared ... Gold +0". | small; may be the driver's scripted win |
| 9 | The same "Time well spent" title on six different results. | repeated text |

**What from cycles 154 to 168 was met.** One errand, a plain one: "Nari Seo needs someone to stand by a door in the Ashen Spire for five nights ... Gold +50 · Fame +4 · Standing 1 · Nari Seo +3". It read well. **Nothing else was met**: no errand with a choice, no sergeant, no grant, no levy, no shop, no warden. In forty days of ordinary play a new hero reaches none of it. Standing was 1 at day 80; the grant needs 8.

**Fixed.**
- Dice button, read from the screen and pictured: "You stake 35 gold, all you carry: double it or lose it. You win about 48 times in a hundred (Luck)".
- Missed payday: "You cannot make the wages: 14 gold owed, 14 short. 1 of your 5 soldiers leaves, and the rest are counting what they are owed. (Morale -18.)"
- Pit fighters keep their whole names.

**What this says, beyond the three fixes.** Eighty days played, and the hero is poor the whole time, sworn at standing 1, and has met almost nothing I have built since cycle 150. The work of the last fifteen cycles sits behind a wall that a new player does not reach in the first two seasons. That is either right (a slow rise is the design) or the biggest fault in the game. It is your third question from cycle 165, how fast a life should rise, and this is the evidence for it.

**Doubts.**
- The driver is not a player. It gambles, renounces oaths and chases lords because buttons are there. A person would be less poor. But a person would also be less thorough, and would meet less.
- The pit fix and the wages line were not looked at in a picture, only run in the play test.

## Cycle 168, 31 December 2026: the five banners do not last three years

No new word from the owner. All automatic runs for the last version were green.

**Measured, not tuned.** I let nine islands run for three years with the hero standing idle, and counted banners.

| World | First banner broken | By | Alive after year 1 | Year 2 | Year 3 |
|---|---|---|---|---|---|
| 1 | Choir, day 101 | Crown | 4 | 4 | 3 |
| 2 | Choir, day 165 | Circle | 5 | 3 | 2 |
| 3 | Hollow Court, day 60 | Circle | 4 | 2 | 2 |
| 4 | Choir, day 181 | Crown | 5 | 4 | 3 |
| 5 | Red Banner, day 32 | Hollow Court | 4 | 3 | 2 |
| 6 | Crown, day 32 | Red Banner | 3 | 3 | 3 |
| 7 | Crown, day 33 | Circle | 4 | 2 | 2 |
| 8 | Choir, day 67 | Red Banner | 3 | 1 | 1 |
| 9 | Crown, day 64 | Hollow Court | 3 | 2 | 1 |
| **Average** | | | **3.9** | **2.7** | **2.1** |

- Of 45 banners, 26 were destroyed within three years. In two worlds one banner owned the whole island by year two.
- The Crown of Halvern was gone within the first year in three worlds of nine, and by the end of year two in five.
- Each breaking cuts loose or turns between 8 and 14 named people. Their written ties to their banner (the king's physician, the Banner's quartermaster) then describe something that no longer exists.
- A hero's journey was reckoned in cycle 127 at many years. **The world the stories are written for is mostly gone before the hero is strong enough to matter in it.**

**Why it happens, from the war code.**
1. **A banner starts with one or two lands.** Losing two sieges is the end. Nothing else matters as much as this.
2. **A captured place is left with 40% of its garrison**, so whoever just won is easy to hit, and whoever just lost has nothing behind them.
3. **Nothing defends a last land harder**, and **peace comes one season in ten.** A war nearly always runs until one side is gone. The winner then has more land, more men, and starts the next.

**Three options. I have built none.**
- **A. The seat holds.** A banner's home castle cannot fall in the first two years, and after that defends at double. Effect: five banners alive through year two in every world; wars become about the second lands. Smallest change.
- **B. A broken banner lives on as exiles.** Its leader and named people keep the name without land, gather somewhere, and can be restored by a hero who takes their seat back for them. Effect: the table stays as violent, but nothing written is lost, and the Crown way gains its best story. Largest change; fits your words in D-39 ("the world is connected, it feels alive").
- **C. Peace when one side is down to its seat.** The war ends with terms instead of a burning. Effect: banners shrink but survive; fewer dramatic falls.

**My recommendation: A now, B after.** A is one rule and stops the loss. B is what makes a fall worth having.

**Built: "No banner".** Last cycle's line in the chronicle is now a card of its own, shown once. Staged with the Crown falling to the Red Banner, read from the screen, both pictures looked at:

> "The Crown of Halvern lost its last land at Halvern Keep. The Red Banner burned the banners in the yard. An oath to a banner that is not there binds nobody: you are sworn to no one, and the standing you had earned (6) was written in a book that is ash. Some who served it went over to the Red Banner. Some did not."

Answers: "Ask who is left (Aldric Vael and Ysolde Vael)" tells you whom each now kneels to and where they are, +6 with each; or "Let it lie. There are other halls".

**Doubts.**
- **The picture showed the king still "at Halvern Keep"**, which the Red Banner had just taken. People do not leave a seat that has fallen. That is option B's ground, and I left it.
- The hero stood idle in these worlds. A player who fights for their banner would change the table; by how much I do not know.
- A second, older path for breaking a banner (in the season-by-season war code) does not set the new card. I believe it is unused while armies march on the map, but I did not prove it.

## Cycle 167, 31 December 2026: what ended the oaths: the banner itself was destroyed

No new word from the owner. All automatic runs for the last version were green.

**The cause, found at last.** Since cycle 155 two simulated lives had lost their sworn banner and I could not say why. I spent cycles 159 and 160 fixing what I guessed: acts against your own banner. This cycle I put a tracer on the hero's banner and ran six one-year lives against a copy of the game.

| Life | Swore to | Day | Oath ended? | Cause |
|---|---|---|---|---|
| 1 | Ashen Circle | 14 | no | |
| 2 | Choir of Dawn | 13 | **day 75** | the Choir lost its last land; the banner was broken |
| 3 | Crown of Halvern | 11 | no | |
| 4 | Hollow Court | 15 | no | |
| 5 | Choir of Dawn | 11 | no | |
| 6 | Crown of Halvern | 88 | **day 99** | the Crown lost its last land; the banner was broken |

The hero did nothing. **The banner they were sworn to was wiped off the island by another banner**, and everyone under it was cut loose. My guess in 159 and 160 was wrong. Those fixes (a warning and a confirmation before attacking your own side) are still worth having, but they were not the cause.

**Two faults in how that reached the player, both fixed.**
1. The player was told only by a line of island news. Now the chronicle says: "The Choir of Dawn is broken at Saltmere, and your oath with it. You are sworn to no one (standing 7 to 0). The Red Banner holds the field."
2. Standing carried over. Life 2 swore to the Hollow Court four days later and arrived with the 7 standing earned under the Choir, one short of being given land. It now falls to 0.

**The bigger finding, not fixed: banners die very fast.** In two lives of six, one of the five banners was gone before day 100, in the first year. In one it was the Crown of Halvern itself. A world with a king, a chancellor, a marshal princess and a dying king's secret loses all of that to a war the player never saw, a third of the way through year one. I have not changed this; it is the island's whole war pace and it is your call. What I would propose: no banner can lose its last land in the first two years, or a banner down to one land fights for it at double strength.

**Also this cycle.**
- **The two pictures I skipped.** The chancellor's letter with the thyme answer: looked at, reads well, "Wit 75%" shown. Lucan Moyong's invitation: the picture showed my staging was wrong (he was not at home; he was on the road leading a company). Staged again on the road, he joined, and the line about taking a sapling "from beside his door" made no sense there. He now has a second line for the road: "There is a sapling in a pot by my door. It can wait. It has waited four years."
- **The quartermaster pays your levy once only.** After that the levy says: "Brannagh Crowe paid for you once. She has let it be known she will not do it twice."

**Doubts.**
- The new "your oath is broken" line goes to the chronicle. I did not look at where it appears on the screen, or whether a player would notice it among the day's notes. It may need a card of its own.
- The simulated lives lasted about 114 days each, not a full year: the script counts a year shorter than I said. Six lives, about 680 days in all.
- Lucan leaves a company he leads to join yours. I did not check what happens to that company.

## Cycle 166, 31 December 2026: three debts paid (D-39)

No new word from the owner. All automatic runs for the last version were green.

Last cycle's note listed three things the player is told they now know, which changed nothing. Each now has one use, and the scene that gives the knowledge says what the use is.

1. **"You know what the king's cough is."** When the chancellor writes asking you to lend the Crown 500 gold, there is a new answer: "Lend the 500, and add a line: you know what the treasury's 'thyme' is (repaid for certain; she will not forgive it)". A Wit check. Pass: the loan is repaid to the day, and Odile Sterling thinks 15 worse of you. Fail: "You put it too plainly"; the loan is made like any other and she still thinks worse of you. I chose the chancellor over the physician because the secret is a hanging matter kept off the treasury's books, and the chancellor keeps the books.
2. **"You know what the quartermaster is planning."** When the Red Banner calls you to its levy: "Send the rider to the quartermaster: Brannagh Crowe can find ten days in her own books (no cost; she will know why)". Result: "Brannagh Crowe has paid your scutage out of the barns nobody counts, and you both know what that makes you." Standing +1, Brannagh -8, karma -3.
3. **"You know what the orchard is."** Lucan Moyong will march with you at a regard of 15, where everyone else asks 40. When he joins: "Lucan Moyong takes the sapling in the pot from beside his door, looks at it, and sets it down again where it was. 'Not yet,' he says, to it. He brings a spade instead of a sword, and then, after a moment, the sword too."

**A limit I found while building the third.** Lucan is one of the strongest people on the island, and the game already refuses a companion more than two and a half times your strength ("not ready to follow someone he would have to carry"). I left that rule alone. So a new hero who learns the orchard cannot use it yet, and the scene now says so: "once you are strong enough that he would not have to carry you."

**Seen.** Staged: the Banner's levy with its new answer, read from the screen and taken (standing 9 to 10); one picture looked at, and it also shows scutage correctly shut at 125 gold against 136. The chancellor's letter with its new answer: read from the scene's data, not pictured. Lucan: play test only.

**Doubts.**
- Two of three were not looked at in a picture, against my own rule from last cycle.
- The levy's new answer costs nothing but regard and karma. It may be the obvious choice every time; it can be taken at every levy, not once.
- The chancellor's letter is now about 460 characters with three answers, a little over the measure.

## Cycle 165, 31 December 2026: the state of the game, third note

For the owner. You have not typed here since before cycle 140; this is where things stand. Nothing was built this cycle. All automatic runs for the last version were green.

Words I use for how sure I am: **played** means pressed through by taps, reading the screen; **staged** means I set up the moment and then read the screen; **simulated** means a script lived the life; **read** means I only read the code.

### (a) Where each way stands

| | Strong | Weak | Unknown |
|---|---|---|---|
| **Command** | A sergeant who speaks for the ranks, and now arrives (simulated, 154 to 158). A confirmation before you turn on your own banner (staged, 160). | The shield wall still beats every other plan (142; untouched). | Whether a levy fought as a battle feels like anything: never played. |
| **Fellowship** | The company's question and its answer recalled a year on (staged, 151). | Fireside talks are short and five pairs deep. | Whether the recall is ever met in play: the simulation never swore the company's oath. |
| **Trade** | Orders from named people. Dahlia Han's shop: a stake, stated odds, two of four in your hands (staged, 157). Job board pay shown (164). | One rival, one venture, four towns. | The shop has never been offered to a simulated life (they fill no orders). |
| **Shadow** | The warden's book and watch, measured and left (156). Two bribe-or-tell flags now have consequences (159). | Seven of nine jobs still happen once a life. | Whether the watch is ever met: no simulated life did Court jobs. |
| **Crown** | A holding at standing 8, rent, levy, building, the fund's house, loss said aloud (154 to 156). Gold now has somewhere to go: lives with land end with 600 to 2,500, without it 3,700 (simulated, 158 to 159). | Court matters reached one simulated life in six. Three errands a banner repeat by the fourth service. | What ended two simulated oaths (155, 158). Never reproduced. |
| **The first hour** | The family introduction plays through (played, 161). Unaffordable buttons are shut; the pit, the job board and guild work say what they are (161 to 164). | A careless player is broke for 15 of 40 days. "Renown 10" has no scale. Five days of errands are one press. | I have looked at 3 of 45 pictures from the played life. |
| **Battles** | Nothing new since 142. | Not touched in 23 cycles. | Everything since your rework direction that I have not replayed. |

### (b) What changed since the last note (cycle 149)

1. Scenes were being thrown away whenever a result card was up at the season's turn. Fixed (154). This had hidden the sergeant and the court matters from every simulated life.
2. A sworn sword is given land, can build on it, can lose it, and is told how (154 to 156).
3. Gold has uses: buildings, the widows' fund, the shop (155, 157).
4. Acts against your own banner say what they cost and ask first (159, 160).
5. Fifteen errands, five ending on a choice (163, 164).
6. Long scenes cut to fit a phone card; terms moved into the answers (158, 160).
7. A played life to day 40, seven faults found, six dealt with (161 to 164).

### (c) Debts: things promised to the player and read by nothing

- "You know what the king's cough is" (164).
- "You know what the quartermaster is planning" (164).
- "You know what the orchard is" (164).

Those are all three I can find. The two from cycle 152 were paid in 159. I made these three one cycle ago, knowing the pattern. They are next.

### (d) What I got wrong in cycles 150 to 164, and how it came out

| Mistake | How it was found |
|---|---|
| Misread a contradiction at the gate as one gate left open (148) | Staging it again (150): it was the same person asking about a different gate |
| "No wages warning" reported as a fault | Reading the map chips: the warning had existed since cycle 82 |
| A simulated life voided because I edited a script while it ran (159) | Its log said a core function did not exist |
| The siege button listed as an open gap (159) | Reading when the button is shown (160): never against your own banner |
| Early-earning table left out the job board, the best pay there is (162) | Reading the job's reward code two cycles later (164) |
| The Choir's scene tied to the wrong errand, under the wrong face (164) | Looking at the picture |
| A play-test run reported as passing when my new check was not in it (157) | The script's own error message, read late |
| Two cycles of fixes (159, 160) for a cause I never reproduced | Not found. Still open. |

The pattern: what I only read, I get wrong about one time in three. What I look at, I catch.

### (e) Three questions

1. **Towns.** There are four. Trade has four places to go between, and every venture, rival and order shares them. *Yes:* I write up two or three, each with who lives there from the existing cast, what it makes, and whose story it serves, and show you before touching the map. *No:* I deepen the four (a second venture, a second rival) and stop asking.
2. **Battles.** Your last direction was the rework; I have not opened them in 23 cycles, and the shield wall still wins. *Yes, look again:* I play ten battles by taps, report where the plan phase and the orders fail, and fix the top two. *No, leave them for the art change:* I stay on the world.
3. **How fast should a life rise?** A simulated life is given land at about day 110 to 166 and can build everything on it by the second year. *Too fast:* I raise the standing needed and the prices. *About right:* I leave it.

### (f) If no answer comes

I pay the three debts above, one consequence each, before adding anything new. Then the unreproduced oath-ending, by running lives until one happens.

## Cycle 164, 31 December 2026: an errand with a choice in it; job pay shown (D-39)

Owner: "Options should often be stat and percentage based." And D-39: "who is the merchant? ... What do we gain? Who is he?"

All automatic runs for the last version were green.

**Job board pay shown.** The board said "Simple. Pays partly in food" and nothing else. It now reads, for a first-rank hero: "Simple. Pays 55 gold and 10 food; fail and you are hurt" (93 for tricky, 132 for dangerous). **A correction to cycle 162's table:** I left the job board out of it. At 55 to 132 gold for about four days it is the best early pay in the game, better than a lord's errands.

**One errand under each banner now ends on a choice.** Once a life, the first time that errand comes round. Each grows from what that person is written to be hiding.

| Banner | Person | What you find | The middle answer (a stat check, chance shown) |
|---|---|---|---|
| Crown | Tamsin Oake | the packet splits: it is gate-moss, a hanging matter under the king's own law | tell her you know (Charm) |
| Red Banner | Brannagh Crowe | the third barn holds twice the tally, and a Hollow Court man is counting it too | ask what the Banner is being sold for (Wit) |
| Choir | Dorian Graves | a net-mender who said the Abbey's doors were barred from outside; "Was she lying?" She was not | make him hear it (Charm) |
| Ashen Circle | Thessaly Cheon | the other bidder was a student, Hyerin Baek, spending her whole stipend | slip her the book (Agility) |
| Hollow Court | Lucan Moyong | thirty-two trees in a very straight row, and one more in a pot by his door | ask who the trees are for (Charm) |

- Each has a plain answer (do as asked), the checked one, and usually a third that takes it to someone else (the marshal, the lieutenant, Cassian Voss), with a cost to the person you went behind.
- Lucan, when the check succeeds: "He tells you one name. Only one. It takes him some time. 'The Queen said I might stop,' he says. 'Four years ago. I find I do not know how.'"
- Texts run 232 to 284 characters; answers carry the terms.

**Seen.** By taps, serving until the scene came: Crown, Red Banner and Hollow Court, each read from the screen with its chance (58 to 66 in a hundred for a new hero) and one answer taken. One picture looked at, and it showed a fault.

**A fault found by the picture and fixed.** The Choir's scene about Dorian Graves came after the errand for Liora Yoon, under her portrait. I had numbered the row wrongly. Fixed, and the play test now checks that each scene names its own person.

**Not seen.**
- **The Choir and the Circle scenes arriving in play.** In my staging another written scene had taken the slot both times, and the errand's scene steps aside when that happens (it comes at the next round instead). The play test covers them directly; I did not watch them arrive by taps.

**Doubts.**
- Three flags are set and read by nothing yet ("you know what the king's cough is", the quartermaster's plan, the orchard). Cycle 159 was spent paying off two flags like these; I have just made three more. They need consequences or they are decoration.
- A new hero passes these checks about three times in five. I did not tune that.

## Cycle 163, 31 December 2026: what the lord's errand was (D-39)

Owner (D-39): "if the characters have their stories, the world is connected, it feels alive ... If we have a lord who's described as someone that thoroughly patrols their lands, you can intelligently deduct..."

All automatic runs for the last version were green.

**The dimmed chip, seen.** Pictured loud and quiet. Quiet, it is grey with no warning border and still readable beside the others. Left as it is.

**The errand.** Five days of a lord's errands used to say one thing under every banner: "You carry out the Crown of Halvern's business in Mistfall. They notice." Now each of the five banners has three errands, each for a person of theirs from the cast, each what that banner as written would send someone to do. Pay and standing are unchanged; the person named comes to know you a little (+3).

Some of the fifteen:
- **Crown, for Ysolde Vael:** "Five days on the east road with a tally: every milestone, every broken culvert, every farm with a new roof. The marshal reads it standing up and asks about the one bridge you missed."
- **Crown, for Tamsin Oake:** "...wants a packet fetched from a herb-wife three valleys off. She does not say for whom. You are told not to stop at inns, and the packet smells of thyme." (The king's cough, which the player may not know yet.)
- **Red Banner, for Brannagh Crowe:** "...sends you to count grain in three barns the Crown's factors are not looking at. She knows the answer already. She wants to know whether you will bring back the same one."
- **Choir, for Dorian Graves:** "...has you sit in the back of five hearings and say nothing. Afterwards he asks you one question about each. You find you answer more than he asked."
- **Hollow Court, for Lucan Moyong:** "...needs a sapling brought up from Cinder Row and planted at the end of a very straight row. You dig where he points. The ground there has been dug before."
- **Ashen Circle, for Kael Dokgo:** "...wants a field paced out and staked, far from anything. You do not ask what for."

The errand is chosen by your standing, so the same one does not come twice running. A person who has died is passed over. A banner raised by someone outside the written five keeps the old plain line.

**Seen.** By taps: served three times under the Hollow Court and three under the Choir; six different result cards read; one picture looked at. The cast check passes (every name is a real person).

**Doubts.**
- Three errands a banner means the fourth service repeats the first. Reaching a holding takes eight.
- The card's title is still "Time well spent", which is the title for every way of spending a day.
- These are lines to read, not things to do. The five days are still one press. A real errand with a choice in it would be the next step, and I have not built it.

## Cycle 162, 31 December 2026: the pit says who you face; the ambition chip goes quiet; what earning looks like early

No new word from the owner. All automatic runs for the last version were green.

**The pit (cycle 161, finding 5).** Read from the code: the pit always matches you with someone at 60 to 105 in a hundred of your own strength. So the odds were never bad; my tap-driver lost twice because it does not move in a fight. The button now says what is true: "Single combat, on your own feet: your company watches. Win 40 gold and a little renown. They match you with someone at your strength or a little under it; lose and you are carried out with your health low." When you are hurt it adds your health.

**The ambition chip (finding 6).** It asked "Choose an ambition" in a warning colour for forty days.
- Once you have opened the list and closed it without choosing, the chip is dimmed for the rest of the season.
- If one of the ambitions on offer is already met, it says so instead: "An ambition is met: take the reward".
- At the next season it asks once more.

**What earning looks like early (finding 4).** A fresh hero with six levies, staged; figures from the game.

| Each week it costs | Gold |
|---|---|
| Wages, six levies at 2 | 12 |
| Food, about 5 a week at 1.8 gold each | 9 |
| **Together** | **21** |

| Way to earn | Pays | Takes | Needs |
|---|---|---|---|
| The lord's errands | 50 gold, standing +1 | 5 days | an oath |
| The pit | 40 gold, win only | half a day | health over three tenths |
| Guild work ("Guard a wedding", Strength 75%) | part in food; gold not read | n/a | n/a |
| Dice | up to 100 won or lost; wins 38 in a hundred and up with luck | an action | 10 gold |
| Two days in the fields | 8 food, no gold | 2 days | a village |
| Trade orders, the back alleys, gates | not staged | n/a | n/a |

- **Upkeep is not what broke the driver.** Six levies cost 21 a week; errands alone pay 70 a week. It went broke hiring swords at 16 to 66 gold each the moment a button offered them (now shut when unaffordable, cycle 161) and filling wagons.
- So I propose no change to pay. The honest finding is that my driver is a bad measure of money.

**Seen.** The pit's new wording read from the arena page by staging. The chip: its "an ambition is met" form read from the screen; its dimmed form is covered by the play test only (which may have taken the "met" path in that world), and I have no picture of it. One picture taken, not useful: the chip is hidden during the opening days.

**Doubts.**
- The dimmed chip is unseen by me. If the dimming is too faint or too strong I would not know.
- "Guild work pays partly in food" still shows no gold figure before you take it.

## Cycle 161, 31 December 2026: a life played by taps to day 40 (D-38)

No new word from the owner. All automatic runs for the last version were green.

**How it was played.** A script that presses only what is on top and takes the first sensible answer. It is a poor player: it buys soldiers and food whenever a button offers them. It played the introduction through, not skipped. 231 presses, 40 days, 45 pictures taken, three looked at.

**The life in figures.**

| Day | Gold | Soldiers | Food (days) | Standing | What happened |
|---|---|---|---|---|---|
| 0 | 100 | 0 | n/a | n/a | the yard, the larder, sparring with Hyun, supper |
| 1 | 100 | 0 | 99+ | n/a | the first gate, lost; awakened; the clerk charmed |
| 4 | 40 | 5 | 63 | n/a | recruited in the home village |
| 7 | 0 | 5 | 52 | n/a | hired swords and bought a round at the Salt Market |
| 11 | 40 | 6 | 42 | 0 | swore to the Crown; lost in the pit |
| 16 | 76 | 6 | 37 | 1 | five days of the Crown's errands |
| 22 | 0 | 6 | 31 | n/a | food and trade goods at Greywater |
| 31 | 0 | 6 | n/a | **0** | lost in the pit again |
| 36 | 41 | 6 | n/a | 1 | errands again |
| 40 | 5 | 7 | 45 | 1 | health 24 of 100 |

**What I found.**
1. **Standing fell from 1 to 0 and nothing said so.** Between days 16 and 31. The likeliest cause in the code: a caught pickpocket costs 2 standing, and its message was only "your face is known here now." Not proven: the message did not reach my log. **Fixed** so that it now adds "Word reaches the Crown of Halvern: standing 1 to 0."
2. **Buttons the purse cannot cover looked ready.** With 5 gold, "Recruit 2 Halvern Levies, 12 gold each" was the bright gold button, and pressing it only raised "That costs 15 gold". **Fixed:** recruiting and both food buttons are now shut when you cannot pay, and say "You have 5".
3. **"Word of Hyun +6"** on the map. A number with no meaning. **Fixed:** "News of Hyun and 6 more".
4. **Broke for 15 of 40 days** (gold 0 on days 7, 22 to 31). Partly my driver's greed. But nothing on the map says how to earn: the only steady money it found was the Crown's errands (50 gold for five days).
5. **Two pit fights, two losses, health 24 at the end.** The pit is offered to a rank E hero with no word on the odds.
6. **"Choose an ambition" stayed up all 40 days.** The driver chose once (an ambition already met, reward taken) and the chip asked again at once. A player who ignores it is nagged for good.
7. **Days with nothing to decide.** Days 12 to 15 and 32 to 35 pass inside the errand (five days in one press). Days 26 and 33 to 35 are missing from the log altogether. Fewer quiet days than cycle 148's 15 to 28, but the errand is a five-day blank.

**Against cycle 148's list.** Fixed since: the closed choice that looked open in scenes; the notice over the chips. Remaining from then: numbers without scale on the hero's panel ("Power 94 next D" is better than it was; "renown 10" still has no scale).

**Seen.** Three pictures: the map on day 40, a village page with the cost notice, the ambition list. No overlap or cut text in those three. The other 42 were not looked at.

**Doubts.**
- Finding 1's cause is a reading of the code, not something I watched happen.
- The driver's play is not a person's. Being broke for 15 days may say more about it than about the game.

## Cycle 160, 31 December 2026: a confirmation before breaking your own oath; the remaining scenes measured

No new word from the owner. All automatic runs for the last version were green.

**Confirmation.** Attacking a party of your own banner, or raiding one of its villages, now asks first: "They are your own banner: this ends your oath, your standing (9) and the land you hold of them. It cannot be taken back." Saying no leaves everything as it was. Laying siege needs nothing: the siege button is only offered at gates shut against you, which your own banner's never are (I was wrong last cycle to list it as open).

**The remaining scenes, measured** (characters of text; staged, one world):

| Scene | Length | Answers |
|---|---|---|
| The company asks what this is for | 479 | 3 |
| The sergeant arrives | 410 | 2 |
| Warden's second visit (three forms) | 395 | 3 |
| The oath recalled (three forms) | 314 to 393 | 2 |
| Carter's second visit (three forms) | 313 to 381 | 2 or 3 |
| Sergeant: mood, roll, pay | 289 to 338 | 2 or 3 |
| The chancellor writes | 335 | 2 |
| The warden's book | 332 | 3 |
| Carter and warden, first visits | 254, 267 | 1 to 3 |
| Fireside talks (four sampled) | 198 to 256 | 3 |

- Only one is over 450, by 29: the company's question, which is three companions speaking in their own words. Left alone.
- The real fault was an answer, not a text: the chancellor's "Lend the Crown 500 gold" ran to 214 characters. Now: "Lend the Crown 500 gold (owed 650 in two seasons; repaid one time in two)". How to make repayment certain moved into the letter's text.
- **Not staged:** three court matters (the harbour clerk, the border, the accused); they need people and land I did not set up. So this doubt is mostly closed, not wholly.

**Seen.** The confirmation by the play test only, with the answer forced both ways; a headless browser cannot show a system dialog in a picture. The lengths by staging. No picture this cycle.

**Doubts.**
- The confirmation is the browser's own dialog, plain and unstyled, like the one for renouncing. On a phone it works but looks foreign to the game.
- Two cycles of fixes rest on a cause I never reproduced (what ended two simulated oaths).

## Cycle 159, 31 December 2026: acts against your own banner say what they cost; two loose flags given consequences

No new word from the owner. All automatic runs for the last version were green.

**What ends an oath: not reproduced, so fixed from reading.**
- Three more simulated lives, traced: none lost its oath. One of the three is void: I broke a script for a minute while it ran (my error; the committed code was never broken).
- So I cannot name the act that ended the oath in cycles 155 and 158. Reading the code, one rule does it: any act that angers a banner strikes you from its rolls if it is your own. Four acts reach it:
  1. attacking one of your banner's parties or caravans. The button said "It will mean war with the Crown of Halvern", which is false for your own banner;
  2. raiding one of its villages ("Its lord will hear of it");
  3. laying siege to one of its places;
  4. being caught on a Court job on its land. This one struck you off for the smallest offence in the game.

**Built.**
- The attack and raid buttons now say, when the target is your own banner: "They are your own banner: this ends your oath, your standing (9) and the land you hold of them".
- **A rule changed, mine:** a small offence against your own banner (being caught at a Court job) now costs 3 standing instead of the oath. Attacking, raiding and besieging still end it.
- Not done: the siege button has no such line yet.

**Two flags that nothing read (cycle 152's doubt).** Both come from the second visit of Silas Venn, the chancellor's carter.
- **You took the chancellor's 200 gold to keep quiet.** Now: "The chancellor now has a reason to keep your name out of books: the warden's fines against you are halved." The warden's scene shows it: "A slip in the chancellor's hand is pinned to the page: the fines are to be halved. He has not torn it out, and he would like to."
- **You wrote to the marshal princess.** Now: "The marshal keeps a short list: sworn to the Crown, you will be given a holding at standing 6, not 8." The keep's page shows the lower figure.

**Seen.** Staged: both button labels read from the screen, standing 9 to 6 for the small offence, the oath ended by the large one and the holding recorded as lost, fine 120 to 60, the Crown's threshold 6. One picture looked at; in it the attack button is below the fold of the card, so its warning is read only after scrolling.

**Simulation, two valid lives (not play):** both took a holding (days 138 and 110), built everything and the fund's house, kept the land, and ended with 2,172 and 2,526 gold.

**Doubts.**
- The cause of the two lost oaths is still unproven. The fix covers every way I can find; if there is a fifth, it is not covered.
- The warning sits in a button's small print, below the fold on the encounter card. An act that costs a built-up holding may deserve a confirm, as renouncing has.
- The halved fine rewards taking a bribe. That is the story as written (the chancellor protects her own), but it is a reward for the low road with no later cost.

## Cycle 158, 31 December 2026: two long scenes cut; two years simulated with gold to spend

No new word from the owner. All automatic runs for the last version were green.

**Long scenes.** Measured in a staged world, in characters of text:

| Scene | Before | After |
|---|---|---|
| Dahlia's offer | 838 | 565 |
| The grant (Aldric's wording) | 708 | 425 |
| Holding lost (three wordings) | 272 to 378 | unchanged |
| Levy | 352 | unchanged |
| Shop's result (two) | 285, 333 | unchanged |

- One picture set the measure: with a portrait, about 450 characters leaves both answers on screen; about 570 leaves two of four.
- The shop's odds are now one line: "50 in a hundred that it opens: bare shelves (her order for charms: +15); no word from Grandmother (her liking: +10)." Each answer states its own result: "Put in 600 gold: the lease and the glass (opens: 1200 back; fails: 300)".
- The grant's terms moved into the answer: "Kneel, and take Mistfall (about 63 gold a season; in their wars you answer the levy, with soldiers or silver)". Aldric lost one sentence (the cough).
- **Not measured:** the warden, the oath recalled, the second court visits, the sergeant's scenes and the fireside talks. They need more staging than I gave them. Pictures of both cut scenes looked at, before and after.

**Two years, simulated (three lives; not play). The simulation now builds on its holding and houses the fund when it can.**

| | Life 1 | Life 2 | Life 3 |
|---|---|---|---|
| Holding taken, day | 138 | never | 138 |
| Built | market, barracks, shrine, walls x2, fund's house | nothing to build on | the same six |
| Spent on the holding | 2,400 | 0 | 2,400 |
| Rents | 285 (4 seasons) | 0 | 138 (2 seasons) |
| Gold at the end | 1,806 | 3,673 | 631 |
| Holding at the end | held | none | **lost: the oath ended** |
| Shop offered | no | no | no |

- **Gold now has somewhere to go.** A life with a holding ends with 600 to 1,800; the one without ends with 3,700, as before.
- **The shop was never offered:** these lives fill no orders, as expected. It is untested by simulation.
- **Life 2, "due and never asked", explained.** At each of its three season turns a pick card (`cpick`) the simulation never answers was open, so no written scene could come. A player answers that card. A fault of my simulation, not the game; cycle 154's case was probably the same.
- **Life 3 lost its holding because its oath ended** (standing back to 1, sworn to a second banner). Cycle 155's life 1 shows the same pattern. I do not yet know what ended the oath; the likeliest cause is the simulation angering its own banner. The loss was recorded; the life ended before the season turned, so the scene that tells it was not seen. Having spent 2,400 on the land first, this is the worst case for a player. To be traced next.

**Doubts.**
- An oath that can end as a side effect, taking a built-up holding with it, needs a warning at the act that ends it. I have not found the act.
- Five kinds of scene are still unmeasured for length.

## Cycle 157, 31 December 2026: the siege promise checked; a shop to put gold into (D-34, D-39)

No new word from the owner. All automatic runs for the last version were green.

**The promise in last cycle's siege warning.** Read from the code: a sworn hero who is inside a site of their own banner when the besiegers storm it is given command of the defence, and winning gives standing +2. That holds for a land they hold. But "ride there" was loose: you must be inside the walls on the day. The note now says so: "Be inside its walls when they bring the ladders and the defence is yours to command." Read, not played: I did not stage an assault.

**Built: the shop with the south window (the Trade way).**
Dahlia Han's entry: "She has saved almost enough to buy the lease on a real shop with a real window. She also knows too much to be allowed to leave." Her existing order for charms says the lease is unsigned.

- **Who and why.** Once you are a factor (three orders filled), Dahlia has something to put to you; a button for it is on the Salt Market's market page. "A shop with a merchant's name on the lease is a merchant's shop. They do not lean on people Grandmother lends to. I need a name beside mine, and I am short."
- **The stake.** 300, 600 or 1,200 gold, your choice. The first is about one of Grandmother's loans to a factor.
- **The result.** Decided at the end of the next season, as things stand then. If the shop opens you are paid double; if not, the stock is sold off and you get half back.
- **The odds, stated in the offer and on the market page while you wait.** 50 in a hundred, then:
  - +15 if you have filled her order for charms ("honest stock, with a bill she can show");
  - +10 if Grandmother likes you;
  - -15 if the Hollow Court has a grievance with you;
  - -20 if the banner holding the Salt Market is at war.
  So 15 to 75 in a hundred. Two of the four are in the player's hands before the day.
- **For her, either way.** Opens: her name on a window, and you may take only your stake back and leave her the rest (she likes you far more). Fails: she is back behind the buttons, the Court notes your name, and you may leave her your half for the next lease; she asks again in three seasons.

**Why these figures.** At 50 the venture returns a quarter over its stake on average; at 75, three fifths; at 15 it loses a quarter. Grandmother's loan costs 6 to 40 in a hundred, so borrowing to buy in pays only if you have improved the odds first. That is the point of it.

**Seen.** By taps: the button on the market page, the offer, 600 put in (gold 1,500 to 900), the waiting line, the shop opening (gold to 2,100), and the failure's wording. Two pictures looked at. The offer is long: the odds run to the foot of the card and the answers need a scroll.

**Doubts.**
- The offer's text is too long for one card on a phone. To be cut or split.
- I first reused the odds lines to explain the outcome and they read wrongly ("the shelves are bare" in a shop that opened). Fixed before commit; mentioned because the first full test run passed without the new check in it, and I ran it again.
- One venture, once. Trade still has one rival and four towns.

## Cycle 156, 31 December 2026: a holding lost is now said; the warden's watch measured (D-36, D-39)

No new word from the owner. All automatic runs for the last version were green.

**How a holding can be lost (read from the code).** Four ways, and none of them told the player anything:
1. An army besieges the land and takes it.
2. In a war fought far from the player, a land changes banner in one line of the chronicle.
3. A banner holding more than it can watch has its weakest land rise and shut its gates. Each grant of unclaimed land makes this more likely: my cycle 154 doubt was right.
4. The oath ends (cast out, or renounced; renouncing already asked first since cycle 148).

Cycle 155's simulated life 1 was most likely way 2 or 3; I did not replay that life, so this is a reading, not a finding.

**Built.**
- **Warnings.** "The Ashen Circle is besieging Plum Ridge, which you hold. Ride there: holding it against a siege raises your standing by two; lose it and the land goes with it." And: "Unrest in Plum Ridge, which you hold ... Walls of two levels keep a land from rising." (Both rules already existed; the player was never told.)
- **The loss, said.** A written scene names what happened in each of the four ways. Taken: "The Hollow Deep has fallen to the Ashen Circle. It was not a war you chose: it came over the hill as wars do. Your steward got out with the rent-rolls and little else."
- **What is left.** Standing is kept. Two answers: hold the lord to it (offered a holding again at standing +2), or "It was mine to keep, and I did not keep it" (the lord +10, offered again at +4).

**Seen.** Staged: siege, unrest, capture, the scene, the first answer, and the revolt and broken-oath wordings. One picture looked at. Not seen in a played life.

**The warden's watch, measured (cycle 149's doubt).** Chance of each Court job on Crown land, without and with the watch. Two worlds; the third run failed in my harness, not in the game.

| Hero | Without | Under watch |
|---|---|---|
| Starting stats | 18 to 38 | 5 to 23 |
| Five times | 33 to 58 | 18 to 43 |
| Twenty-five times | 53 to 76 | 38 to 61 |

My rule was to soften it only if a five-times hero fell below 10. None did (lowest 18). Left as it is; doubt closed. A starting hero is all but shut out of Crown land for a season (5), which is what being watched by the warden should mean.

**Doubts.**
- The siege warning tells the player to ride there. I did not check that a sworn holder who arrives can join the defence; if not, the note promises something the game does not give. First thing next cycle.
- A march still makes its banner likelier to lose land to unrest. The warning names the cure (walls), which the holder can now build (cycle 155), but a new holder with 300 gold to spare is not certain.

## Cycle 155, 31 December 2026: the holding over two years (simulated); something to spend gold on (D-36, D-39)

Owner (D-39): "who is the merchant? why should we free this prisoner from the keep? What do we gain? Who is he?"

All automatic runs for the last version were green.

**The grant over time. A simulation, not play: three lives, two years each.**

| | Life 1 | Life 2 | Life 3 |
|---|---|---|---|
| Holding taken on day | 138 | 166 | taken (life cut short before its closing figures) |
| Rents received | 146 gold (2 seasons) | 186 gold (3 seasons) | 1 season |
| Court matters ruled | 1 | 0 | n/a |
| Levy called | once | never | n/a |
| Sergeant met | yes | yes | n/a |
| Land at the end | **lost** | held | n/a |
| Soldiers at the end | 45 | 44 | n/a |

- Every life that reached standing 8 was offered the holding at the next turn of the season and took it. Last cycle's "due and never asked" did not recur; I did not find what caused it then.
- **Life 1 lost its land.** Its banner went to war (two wars at once), the levy came, and by the end it stood at 1 with a second oath sworn and no land. I did not trace how: the land may have been taken in the war, or the banner broken. Unexplained.
- Rents are small beside what these lives earn elsewhere (about 2,000 gold from gates over the same time). The holding matters for what it brings before you, not for its coin. That fits your word for small land.

**Built: a holder can build.** Only the leader of a banner could build on land. Someone holding land of a lord could not even open its page. Now the keep's oath block has a gold button, "Your holding: Plum Ridge. Wealth 61 of 100, about 81 gold a season, build here", and the page offers the same four buildings at the same prices (walls 300, market 250, barracks 250, shrine 200).

**Built: a house for the fund.** Petra Morrow's entry: she keeps the Red Banner's widows' fund, and "the fund ran dry four years ago. She has been filling it from her own forge." On land you hold: "A soldier's widow on your own land tells you otherwise ... A house here, with a field and a roof, would take forty families off her hands for good." 800 gold, once.
- The land grows richer by 10. Petra Morrow +30, Rurik Drake +12.
- From then on, when your sergeant reads the roll of your own dead, the first answer is "Send word to the house: the fund will see to the families", at no cost (it was 8 gold a family).
- "Petra Morrow comes last, looks at the roof for a long time, and then at you. 'You are no trouble,' she says. 'You would be amazed how few people are no trouble.' She leaves a buckle on your table. It was once part of a sword."

**Seen.** By taps: the grant, the gold button at the keep, the land's page with Build and the fund, the house built (gold 1,500 to 700, wealth 61 to 71), and the roll's new first answer. Four pictures looked at. The notice at the foot of the screen while a card is up: pictured; it clears the text but sits across the top of the first answer for its two seconds.

**Doubts.**
- 800 gold is a number of mine. It is about a third of what a simulated life holds by year two.
- The player learns Petra's secret from "a soldier's widow on your own land", not from Petra. It is told, not found.
- The fund can be housed by a hero who has never met the Red Banner. The page says "you have not met", and that is all.
- Life 1's lost land: a player who loses a holding in a war they did not choose, with no scene saying so, would be right to be annoyed. To be traced next.

## Cycle 154, 31 December 2026: a holding for service; and why written scenes were being skipped (D-36, D-34, D-39, Crown)

Owner (D-36): "small amount/importance of [land] should be enough to never have to worry about food and start gathering a small amount of low tier troops".

All automatic runs for the last version were green.

**Built: the grant.** A sworn sword who reaches standing 8 is given land by the leader of the banner, by name.
- **Which land.** The banners hold only two or three lands each and seven lie unclaimed, so the usual grant is a march: unclaimed land beside their own, which now flies their banner with you holding it. If a banner has three or more lands and one to spare (never a town, never its seat), it gives that instead.
- **In whose voice.** Aldric Vael, the dying king: "I have given land to men for winning. Forty-four years of that. I should like, once, to give it to someone for staying." Rurik Drake, the captain who was never paid: "Paid men leave. Landed men stay. I am buying you, and I am saying so. The Banner never tore a paper it signed." Veyra Namgung and Matthias Fairweather have their own; any other leader a plain form.
- **What it pays.** Half the land's yield each season. Seen: 59 gold (a wood) and 84 gold (a ruin). Before this cycle a held fief paid about 36: it was missed when land was made to pay by size in cycle 127.
- **The duty.** When that banner is at war, a rider calls the levy once a season: ride ten days with your company (standing +2), pay scutage (a season's full yield; standing +1), or send him away (standing -3; twice, and the land goes back).
- **You may decline** for a purse, and are asked again four standing later.
- The keep's page now says where you stand: "Standing 5. At standing 8, one who has served is given something to hold."
- Holding it, the court matters of cycles 143 to 152 begin to arrive (checked: the land counts, and the carter's matter was due at once).

**Found on the way, and fixed: due scenes were being thrown away.** Every written scene I have added since cycle 137 (the company's fireside talks, the sergeant, court matters, the warden, the recall of the oath, this grant) was skipped if the season turned while a result card was on screen. Every errand for a lord ends on a result card. So a player who serves, or closes a gate, as a season turns lost that season's scene. **This is why two simulated lives with 20 and 22 soldiers never met the sergeant last cycle.** Now the result is read first and the scene follows it.

**Simulation again (not play), three lives after the fix.**
- The sergeant was met in both two-year lives (soldiers 38 and 27). One of them also had the roll of the dead read (11 fallen).
- A holding: one life of one year took it (Crown, by day 113). One two-year life had it due at the end and had not been asked; I did not find why (it swore to the Hollow Court late, and I suspect seasons turning inside gates). One had renounced its oath and stood at 1.
- No ruling was met in any: the one life with land had held it under a season.

**Seen.** Oath text at standing 5, the grant scene, and the levy pictured and read. The grant arrived by itself under all five banners in staged worlds, both when travelling and when serving. Notices were again lying across a card in two pictures; while a card is up they now go to the foot of the screen (not pictured after the change).

**Doubts.**
- Standing 8 is eight errands: about 40 days of nothing but serving. A year of mixed play is my guess; one simulated life did it in 113 days. It may be too quick.
- A march adds a land to that banner. Five heroes' worth would redraw the map; one hero's will not. But rivals may now go to war over it, and I have not watched that.
- Scutage at a full season's yield is twice what the land pays you. Deliberately a real cost; possibly too steep.
- The skipped-scene fix makes all those scenes more frequent than anything I measured before. One per season at most still holds.

## Cycle 153, 31 December 2026: how far a life gets (a simulation, not play)

Owner (D-34): "make sure there's truly enough depth around the game for all five ways."

All automatic runs for the last version were green. Nothing in the game changed this cycle.

**Why.** The last four cycles built scenes that need five companions, land, two years of ruling, or membership of the Hollow Court. None was reached in play. So: do lives get there?

**What ran.** A script that lives by the game's own actions for two game years (224 days): closes gates it is strong enough for, takes quests, recruits when three weeks of wages are covered, fights weaker bands, swears to the nearest lord and serves him, and talks to and invites the people wherever it stands. Fights are resolved by the game's own automatic play. **This is a simulation of one cautious fighting life, not a person playing.** It never trades, never robs, and always takes the first answer on a card. Five lives finished; a sixth died in its first year.

| After two years | Life 1 | Life 2 | Life 3 | Life 4 | Life 5 |
|---|---|---|---|---|---|
| Rank | C | C | C | C | C |
| Gold | 4,435 | 4,270 | 5,313 | 4,718 | n/a |
| Soldiers | 22 | 16 | 12 | 20 | n/a |
| Companions (most ever) | 2 | 3 | 3 | 3 | n/a |
| Standing with their lord | 21 | 20 | 20 | 21 | n/a |
| Land held | none | none | none | none | none |
| Sergeant | no | no | no | no | no |
| "What is this for?" asked | no | no | no | no | no |
| Companions' fireside scene | 0 | 0 | 0 | 0 | 0 |
| Court matter ruled | 0 | 0 | 0 | 0 | 0 |

(Life 5's closing figures were cut off by the time limit; its log shows the same shape.)

**What the simulated lives never met, and the rule that keeps it away.**
1. **Land, and so every court matter (cycles 143, 147, 152).** Land comes only from taking a place by siege, or raising your own banner. Serving a lord pays gold and standing, and standing does nothing after 4 (the right to challenge for the banner). These lives reached standing 20 and held nothing. **This is the clearest finding: a loyal sworn sword is never given so much as a village.**
2. **"What is this for?" and its recall (137, 151).** The party holds three. A fourth and fifth companion each need a step on the Fellowship branch of the skill tree, the fifth being five steps deep. So the scene belongs to a player who commits to that branch. That may be what you want; it is worth knowing.
3. **Companions at all.** About 80 invitations a life, 2 or 3 accepted: a person must feel 40 toward you first. Fair, but with three seats, two companions who share a written tie (needed for a fireside scene) will be rare.
4. **The sergeant (138, 140).** She comes at twenty soldiers. Two lives ended at 20 and 22 and had not met her; I did not find out why (possibly reached twenty only at the end). Unexplained.
5. **The Hollow Court, the warden's book (135, 149).** Needs a caravan robbed first. The script never robs. Not measured.
6. **Grandmother's loan (140).** Needs three orders filled. The script never trades. Not measured.

**Also seen.** Gold piles up: over 4,000 by year two with nothing these lives wanted to buy. Only one of the five lives fought a single field battle; the bands near them were never weak enough for a cautious rule.

**Doubts about the simulated player.**
- It is one kind of player. A trader or a thief would meet other pieces and miss these.
- It answers every card with the first choice, which may have turned things down (perhaps the sergeant).
- Five lives. The shape was the same in all five, but five is few.

**What I will do next.** Finding 1. A lord who has been served long and well should grant a small holding: it is what your direction on land describes ("small amount ... enough to never have to worry about food and start gathering a small amount of low tier troops"). The piece will be a named lord's grant at a stated standing, and it opens the Crown way's matters to a player who never besieges anything.

## Cycle 152, 31 December 2026: court matters come back as the consequence of what you ruled (D-34, D-39, Crown)

Owner: "The gameplay needs to be supported by a world that has the depth for it."

All automatic runs for the last version were green.

**Before.** A matter brought before a ruling hero came back each year as the same question with one changed opening line.

**Now three of them return, once, as what your first ruling caused.** Seven second visits in all.

*Silas Venn, the chancellor's carter*
- **You waved him through:** he comes with two wagons. "The second is hers. Her own, not the Crown's. She sends it this way now because the lord of the land does not ask. I am telling you because you did not ask." Let both pass (120 gold comes back, no letter), toll the second (90 gold), or turn it back (the marshal princess hears you keep a clean road).
- **You charged the toll:** the chancellor has done the sum and offers a fixed fee: 50 gold more each season for a road where her wagon is never stopped. Take it and the matter never comes again.
- **You opened the load:** he comes with no wagon and a purse. "She asks what it costs for you to have seen flour. For what it is worth, I told her you would not take it." Take the 200; send it back; or send it back and write to the marshal princess what the wagon carries.

*Halward Pryce, warden of the king's road*
- **You refused him:** he returns with the widow of a carter from the cart that was overdue. "You said you would see to it. I have written down what was seen to." Pay the blood-price and his remounts (250), ride out with ten soldiers yourself, or hold your ground: rents fall a tenth at once.
- **You helped him:** he brings a drawing. A post on your boundary, his riders, your cost (300 gold): the roads are called safe for good and he need not ask again.

*Riders on the boundary*
- **You let the forty paces go:** they take a hundred, and a clerk brings a letter proposing you hold the land of them. Pay, post soldiers, or answer the leader alone (Charisma).
- **You posted soldiers:** the leader comes in person. "You answered stones with spears. I wanted to see who does that." Ask them to your table, or propose a line witnessed by both sides: if it holds, that boundary is settled for good.

**Seen.** All seven staged after the first ruling of each kind and read in full; two pictured (the widow; the purse). One by taps to its end: the fixed fee signed, the seasonal 50 gold set, the wagon no longer due. The play test checks that the carter's three second visits differ, happen once, and that the fee ends the matter.

**Doubts.**
- Staged, like last cycle's scene. A hero must hold land for two years to meet any of these. Next cycle measures how many simulated lives get that far.
- Only the carter's branch has a line in the play test. The warden's and the boundary's were read, not checked automatically.
- "Take the 200" and "write to the princess" set a mark (hush kept; the debt known) that nothing reads yet. The princess does not act on the letter.
- The seasonal 50 gold is not listed on the Court page, where the slip's 40 is not listed either.
- If the hero cannot afford the blood-price and has no army, the widow's scene has one usable answer.

## Cycle 151, 31 December 2026: what you said by the fire comes back; notices moved off the chips (D-34, D-39, Fellowship)

Owner: "if the characters have their stories, the world is connected, it feels alive."

All automatic runs for the last version were green.

**Notices moved.** On a phone held sideways the short notices sat at the very top, over the map's chips and each page's title. They now appear below both, and are a little smaller. Pictured on the map (the "Wages 12 in 2d" chip clear above it) and on a town page (title clear). A notice can still lie across the first lines of a card for its two and a half seconds.

**Built: the company remembers your answer.** In cycle 137 five companions ask "What is this for?" and the answer was kept but never heard of again. Now, once in a life, when the thing you named actually arrives, the companion it matters most to says so.
- **"To stand in front of the Calamity"**: when a gate of rank B or worse opens, or the threat passes half. The boldest companion has been to look. "I wanted to hear you say it again, now that it is not a thing you say by a fire." Say it is time: morale +12, and the company's heart will not fall below 30 while such a gate stands. Say not yet: that companion thinks less of you; everyone drills and gains a little strength.
- **"One place nobody can take"**: when you first hold land. The most steadfast companion walks its bounds twice. "If this is the place, say so, and I will stop keeping my boots by the door." Name it: the land grows richer by 8, morale +8. Or say the place is still ahead.
- **"For each other"**: when the company's heart drops under 40. The warmest companion starts the bread round the long way. "You said this was for each other. This is what that costs." Say it again: morale +18. Or open the purse (100 gold): morale +8, and "That is not what you said."

Who speaks is chosen by their written nature (bold, honour, warmth, and their goal), and the card names them by their role: "Tamsin Oake, the king's physician".

**Seen.** All three staged with five written companions and read; two pictured. The first picture lacked the speaker's face at the top of the card; fixed and pictured again. The purse choice showed closed with "Needs 100 gold. You have 3" (cycle 148's rule at work).

**Doubts.**
- Staged, not reached. Nobody has yet played a life to five companions, so I do not know how many players will ever see either scene.
- The words are mine for the occasion; only the speaker's name and role come from their entry. A companion's own voice (their written sayings) is not in the speech.
- "Richer by 8" has no scale for the player, like the other wealth figures.

## Cycle 150, 31 December 2026: nobody pleads twice in one night; three things owed, pictured

Owner (D-38): "the best tutorials are show not tell."

All automatic runs for the last version were green.

**Fixed: the foster mother's second plea.** Cycle 148 read it as one gate staying open. That was wrong. Played again: the hero falls in the gate near home, the card says the parent "has not mentioned the gate since", and the map chip at once names a *different* gate with the same person asking again. Now whoever saw the hero carried out asks about no gate for the rest of that season; another person may. Seen by taps: after the fall the chip no longer carries their name. The play test stages it.

**Withdrawn: "no warning before wages empty the purse".** There is one, and has been since cycle 82: a red chip "Wages 12 in 2d" on the map from three days before payday when the purse is short, and the sergeant's word if there is a sergeant. The tap-played life simply never stood on the map inside those three days. Staged and read: it shows. In my picture a passing notice covered it (see doubts).

**Owed pictures, now taken.**
- The ambition sheet with one already met: "You have already done this: choose it to take the reward". Reads well.
- The warden's watch on a real card (a world where the Court's job lies on Crown land, found on the second try): "Agility and Wit against Halward's Wit: 5%. Halward Pryce is watching this land (it was 20%)."

**Doubts.**
- 20% to 5% is the floor: for a new hero, the watch all but closes Crown land for two seasons. That may be right for a failed lie to that man, or too hard. Not changed.
- Short notices appear at the top centre of the screen, where the map's chips and every page's title are. In four pictures over two cycles one covered something I wanted to read. They pass in a couple of seconds, but the wages warning is exactly the kind of chip a notice hides. Worth moving the notices lower; not done this cycle.
- The automatic play test failed once here before passing: an older check assumed family would always ask about a gate, and an earlier check in the same run had staged a fall. The check now clears that first. My change caused it; no fault in the game.

## Cycle 149, 31 December 2026: the state of the game, for the owner; the warden's book (D-34, D-39, Shadow)

Owner: "make sure there's truly enough depth around the game for all five ways" and "If we have a lord who's described as someone that thoroughly patrols their lands, you can intelligently deduct that they'd have high value prisoners from the thieves guild".

All automatic runs for the last version were green.

### The state of the game

What each of the five ways has gained since you asked for depth (D-34), with the cycle that built it.

| Way | What it has now | Still thin |
|---|---|---|
| **Command** | A named sergeant who speaks for the ranks (138). The roll of the dead after a costly battle (140). A Rally button (142). Great enemies of four kinds: commanders, schemers, one-man armies, balanced (131, 139). | Battles tip hard: a slightly smaller side nearly always loses (141). One plan, the shield wall, beats the rest (142). |
| **Trade** | Goods by the sack (119), lost on a bad road (120). Orders that come from named people's needs, and a rival trader (134, 136). Grandmother Winterhall's loan (140). | A loan only adds gold. One rival. Four towns to trade between. |
| **Shadow** | The Hollow Court by name; nine jobs, each with who asks, why and what is gained (135). Let in by a person, not a fee (138). The road warden's book (this cycle). | Seven of the nine jobs can be done once in a life. A held prisoner can still be talked to as if free. |
| **Crown** | Land pays by its size (127). Matters brought before a hero who rules: five people, each from their own story (143, 147). | The matters repeat each year with one changed line. |
| **Fellowship** | Companions with a tie talk by the fire: five pairs fully written, the rest built from the tie (137). When five march with you they ask what it is for, and the answer is kept (137). A companion accused in your own town (147, narrowed 148). | Nothing later refers to the answer you gave. The built scenes have three shapes. |

**How this was checked.** Each piece was seen once by taps with a picture, and has a line in the automatic play test. None has been played across a whole life. The two lives played by taps (145, 148) reached day 20 and day 30 only, so nearly everything in the table sits later than anything I have watched a player reach.

**Three questions only you can answer.**
1. **Towns.** There are four. Trade, the Court's work and the court matters all lean on them. I would add two or three, each with its own people. I will not change the map without your word.
2. **Pacing.** Cycle 126 measured a year at about 35 minutes and a life at many hours. Cycle 148 saw the other side: a careful player met about ten cards in thirty days. Faster days, or more happening in each?
3. **The shield wall.** With the same hero and enemy, no plan won 6 of 14 battles and the shield wall won 14 of 14 (142). Should the other plans be raised to it, or the wall given a weakness (say, to archers or a flank)?

### Pictures owed from cycle 148

Eight pictures from the day-30 life looked at: the skill tree, the ambition sheet, a person's page, a town twice, its market, a meeting on the road, the map at day 30.
- **One plain fault, fixed.** A woman who is a one-man army was described "An army is a courtesy she extends ... He brings a third fewer soldiers". The line now follows the person: "She brings".
- No cut-off text or overlap found in those eight. The town page's second visit reads well: "The gate guard half remembers you. Garrick Fenn, the salt-boiler, gives you a second look."
- Short notices at the top cover the page title for a moment (seen on three pictures). Left alone.
- Cycle 148's closed choice is now pictured, on the new scene below: greyed, "Needs 120 gold. You have 40". The ambition line "You have already done this" is still not pictured.

### Built: the warden's book (Shadow)

Shadow was the way with the fewest cycles. Its open doubt from cycle 135: "Halward Pryce patrols in words only."

His entry says he "rides the same forty miles every week with twelve men and a book of cart-marks", and holds to honour (8 of 9).
- **Work for the Court on Crown land goes into his book**, done or only tried. The tavern's back room tells you how many entries he has.
- **At two entries he is waiting** the next time you stand on Crown land, once a season. "I have the nights and I have the cart-marks. What I have not had is a face."
- **Three answers, and no bribe.** Confess and pay (60 gold an entry): the book is cleared, the Crown thinks a little better of you, the one who asked a little worse. Lie (Charm against his Wit; 10% and 39% for two new heroes): he rides on, entries kept; fail, and his men stand at every Crown gate, the Court's work there 15 harder until the season after next. Or give him the name of who asked: cleared, the Crown +6, and the asker and the Hollow Queen do not forget.

**Seen.** The scene pictured twice (300 gold, and 40 gold with the fine closed). A failed lie by figures: gold 300 to 180, Crown 0 to -6.

**Doubts.**
- The "15 harder" was checked by the play test with a land handed to the Crown for the purpose. In the staged world no job that season lay on Crown land, so I have not seen the changed chance on a real card.
- Only two of the nine jobs are tied to Crown land by their people. In many worlds the book may fill slowly or never.
- He still does not ride the map. He appears.
- Naming the asker has no consequence beyond regard. The Court does not throw you out.

## Cycle 148, 31 December 2026: a second life by taps, to day 30; three fixes

Owner (D-38): "the best tutorials are show not tell."

All automatic runs for the last version were green.

**First, the correction promised.** The accused-companion matter covered 41 of the 106 written people. It now takes a tendency of 9 (five people), or 8 (seventeen) when the hero's karma is below zero or company morale is under 40.

**The play.** One life from the title screen to day 30 (Summer, day 2), 210 taps. The driver was careful (never Attack, Raid, Rob or Challenge), pressed each hint, and lost half its duels and gates by script, since it cannot drag a finger. Hints arrived in this order and each was apt: the map; villages; castles; ambition; towns. It ended day 30 with 7 soldiers and no gold.

**Fixed, the three worst.**
1. **A gift with an empty purse paid in full.** At day 28, with 0 gold, "Give generously" answered "Gold -80 · Karma +12 · Bond +15". Nothing was taken and everything was given. This was true of every card choice that costs gold. Now a choice that costs more than the hero holds is closed and says "Needs 80 gold. You have 0", unless every choice on the card is beyond the purse. The play test stages it and reads the button.
2. **An oath could be renounced with one tap** and no word of what is lost. The driver swore to the Crown on day 5, served five days, and renounced on day 10 by pressing the next button. It now asks first and states the loss: standing, and any land held of them.
3. **An ambition already met was offered as a goal.** "Gather a following 5/5" stood first in the list; choosing it paid at once and the chip went back to "Choose an ambition". It now reads "You have already done this: choose it to take the reward".

**Seen, not fixed (ranked).**
4. After being carried out of the first gate, the card says the foster mother "has not mentioned the gate since", and the map chip beside it says "Gate at Halvern Keep · Sera asked", with a new plea from her when pressed.
5. Thirty days held about ten cards. Between day 15 and day 28 the careful driver met nothing but a tavern table, twice. A cautious player may find the island quiet. This is the pacing question from cycle 126 seen from the other side.
6. Numbers without a scale: "Wealth 65, walls 0, garrison 45" on a castle; "Feels 40 toward you"; "Standing 1".
7. A rank E fifteen-year-old can ride up to the king on day 4 and be heard, and swear to the Crown on day 5 by one button. Nothing about it is wrong in the rules; it is thin as a moment.
8. No warning before the purse ran dry on wages.

**Pictures looked at: 0 this cycle** (the plan said 8). Everything above is from the written log and the page's content. That is a real gap: cut-off text and overlaps cannot be seen in a log.

**Doubts.**
- The closed-choice rule reads only the gold in a choice's stated effects. A choice that takes gold inside its own code (as my court matters do) is not covered.
- The three fixes were checked by the play test, not pictured.

## Cycle 147, 31 December 2026: the ambition hint confirmed; three rulings that follow from the stories

Owner (D-38): "the best tutorials are show not tell." Owner (D-39): "if the characters have their stories, the world is connected, it feels alive."

All automatic runs for the last version were green.

**Owed from cycle 146, now seen.** A new life by taps, introduction skipped by its own button, first gate cleared: the map hint showed; I pressed it; **the ambition hint then appeared by itself**: "Choose an ambition from the chip at the top of the map. It gives you something to aim for and pays a reward when you reach it." The same picture shows the "3 skill points to spend" chip uncovered. Looked at.

**Built (cycle 143's doubts).**
1. **The chancellor repays by her story, not a coin toss.** Odile Sterling owes Ottilie Winterhall, and Silas carries the interest. She pays whoever her creditor would mind her not paying. The lending choice now says which you are: "She pays those her creditor speaks for: about one time in two for a stranger. Wave her carter through, or be in Grandmother Ottilie's good books, and it is certain"; after waving Silas through: "...and you are one"; after opening the wagon: "You opened her wagon: she will not pay you", and the refusal then reads that the loan is "under review".
2. **A companion accused before the lord.** When the hero holds a town and marches with a written companion who is greedy or holds grudges, the town's own innkeeper or workshop-keeper (the names the town page already uses) brings the charge that fits: took a fifth where the toll is a tenth, or "broke his jaw for it in my common room, in front of forty people, and then paid for the chair". Stand by them, make them pay it back, or dismiss them (they leave for their home). Effects stated on each choice. Pictured and looked at; dismissing removed the companion.
3. **The warden's matter changes the land.** Refuse Halward Pryce twice and the roads are "unsafe and carters go round": rents a tenth lower until he is helped; the second refusal says so before you choose. Help him twice and they are "called safe": rents a twentieth higher. The Court page says which.

**Doubts.**
- My staged test used the dying king as the accused companion. The rule takes any written companion with a tendency of 7 or more out of 9, which eight of the first eight I listed have: it will fire for nearly everyone, and it should be rarer.
- The accusation's "50 gold to Nessa" comes from the companion's share, so nothing visible moves except regard and karma.
- The road ruling changes rents only for a hero with their own banner (rents are paid to a faction leader); a hero holding land as someone's lord sees the words and no change.
- The Court page's road line and the repayment itself (two seasons later) were checked by figures, not seen by taps.
- Pictures looked at this cycle: 2 (the plan said 5).

## Cycle 146, 31 December 2026: what to do next, said by the game

Owner (D-38): "the best tutorials are show not tell."

Android and the branch play test for the last version were green; the play test on main was still running when I began.

**A fault in my own fix from cycle 145, found and closed.** Foster parents still took house names from the cast's list: this cycle's first test showed "Dara Seo" and "Merrick Seo" (Seo is a written house). The family maker had its own draw, which I had missed. It now uses the new list. A parent's name seen after: "Edith", with a hero called Junho Shin.

**Built.**
- **A talk on the road now ends.** After speaking with a lord you met, the meeting card says so and what it changed: "You have spoken with Aldric. He thinks better of you than before (13, it was 0)." "Ride on" is first and gold; "Speak again" and "Attack them" remain. Pictured, looked at, and Ride on pressed: the map returned.
- **Unspent skill points are a chip on the map:** "3 skill points to spend", opening the tree. Shown after the first gate, not during the introduction. Seen in the page's content; **not seen in a picture** (a gate page was covering the map when I took it).

**Not built: the ambition card.** I read the code first, as planned, and found the game already has a hint for it ("Choose an ambition from the chip at the top of the map..."). It never showed in cycle 145's play because only one hint shows at a time and the first map hint was stuck on screen for seventeen days. Cycle 145's fix to that hint should let this one through. I did not confirm that by playing: it is the first thing to check next time a life is played by taps.

**Pictures looked at: 3** (the plan said 6): the meeting card after a talk, the hero's page without the edit button, and the gate page that was in the way.

**Doubts.**
- The ambition hint is the game's only statement of purpose after the introduction and I am relying on reasoning, not a picture, that it now appears.
- The meeting card's line gives a number ("13, it was 0") with no scale. A new player does not know if 13 is much.

## Cycle 145, 31 December 2026: a first life to day 20 by taps; three fixes

Owner (D-38): "the best tutorials are show not tell". Owner (D-39): "if the characters have their stories, the world is connected, it feels alive." Owner, earlier: "edit everything should only available in the god mode".

All automatic runs for the last version were green.

**The play.** One life from the title screen, 400 taps, to about day 20 (the plan said day 56: the driver spends many taps opening people's pages). Duels and gates were ended as wins by script, because the driver cannot drag a finger. **That taints everything about strength:** by day 20 this hero had "beaten" a rank B smith six times, which no new player would.

**Fixed, the three worst.**
1. **People made by chance shared names with the written cast.** Across the worlds I played: a foster mother called Petra **Vael** (the royal house), another called Seol Baek, another Kestrel **Rook** (the Hollow Queen's name); a hero called Dahlia **Winterhall**; and a cast member, Petra Morrow, met by a hero whose foster mother was also Petra. The chance-made lists were the same lists the cast was written from. People nobody wrote now draw from their own lists of first names and house names (24 house names, none used by the cast). The play test makes sixty people and checks none shares a first name or house with the cast.
2. **"Edit appearance and more" on the hero's own page** answered "Only the Watcher can rewrite a person" when pressed. It was offered to every living hero and never worked. Removed from the hero's page; the Watcher's own pages are untouched.
3. **The first map hint stayed on screen for seventeen days,** over the bottom of the map, because only its "Got it" button closed it. It now closes for good the first time the player marks a route, which is the thing it teaches.

**Seen, not fixed (ranked).**
4. After speaking to a lord met on the road, the meeting card comes back and nothing says the talk is done. My driver went round this 80 times; a person would go round it twice.
5. "Choose an ambition" sat as a chip from day 7 on. It never insists. A new player may never press it, and ambitions are the game's only statement of what to do next.
6. "8 skill points to spend" was only on the hero's page. Nothing on the map says points are waiting.
7. From cycle 144, still true: the awakening card's jump to "town"; "Too far" before the player moves; villagers listed without a word on who they are.

**Pictures looked at: 2** this cycle (the map at day 17; the hero's page). The plan said 12.

**Doubts.**
- Old saves keep their old names; only new people are named from the new lists.
- Kin born to cast families still take the family name, as they should; I did not check a birth.
- I have still not seen days 21 to 56.
- The three fixes were not pictured after being made; the play test checks them.

## Cycle 144, 31 December 2026: a new player's first days, by taps (one fix; the play fell short of the plan)

Owner (D-38): "the best tutorials are show not tell, in our game it'll be the introduction: family life, small quests like training, trading for food and sparing with our dad."

All automatic runs for the last version were green.

**What I set out to do:** play one life from the title screen for two seasons by taps, list every unclear moment, fix the three worst.
**What I did:** the introduction and the first five days, three times, in three worlds. My tap-driver cannot fence (duels and gates need a dragged finger), so I ended those by script, and after day 5 it got stuck pressing one button. One fix made, not three. The two-season play is still owed.

**The worst moment found, fixed.** The introduction's errand: the foster father hands over coins and says "come back with a sack". The village page then opened with **"Recruit 4 Red Recruits"** as its first and only gold button, said nothing about the errand, and offered to raid the hero's own village. My driver, choosing the first offered thing as a new player might, spent the flour money on four soldiers in all three worlds, and walked into the first gate on day 1 with a company of five.
Now, while the errand is on, the village page says: "**The errand.** You came for a sack of food and you are holding the coins for it. 'Buy grain and salt pork', below, is what they are waiting for at home." Recruiting and raiding are not offered until the sack is bought. Pictured and looked at; buying the sack goes on to the sparring card as before.

**Other moments, not fixed.**
1. "Work the fields" also completes the errand (any food gained does), though the father asked for a bought sack. Minor.
2. The village page lists five people by name, age and trade below the fold with no word on who they are to a child of this village.
3. The first card after the gate, "[You have awakened]", sends the hero "to town to be tested" in one sentence; the hero never travels. It reads as a jump.
4. The duel's hint "Stand where the ring is bright" is good, but the status line said "Too far" at once, before the player has moved.

**A finding I withdrew.** I first logged that "Recruit" does nothing with an empty purse. It does answer ("Each Red Recruit wants 12 gold"), in a brief message my driver did not read.

**Pictures looked at: 5** (the plan said 12): the village page before the fix, the map with its first hint, the sparring ring, the mother's card, the fixed village page.

**Doubts.**
- A driver that presses the first button is not a new player. It found one true thing; a person would find others.
- I have not seen days 6 to 56 at all this cycle.

## Cycle 143, 31 December 2026: what ruling asks (D-34, D-39: the Crown way)

Owner: "make sure there's truly enough depth around the game for all five ways. To make sure if this, add characters if need be, more story, more background" and "If we have a lord who's described as someone that thoroughly patrols their lands, you can intelligently deduct..."

All automatic runs for the last version were green.

**What ruling asked before this cycle:** nothing. Land paid gold each season, edicts were set once, and no one ever came to the lord with anything.

**Built: one matter a season for a hero who holds land,** brought by a named person, only when the thing is true in the world, each waiting a year before it can return.
- **Silas Venn, the chancellor's carter** (when your land borders the Crown's): his covered wagon crosses your land. Wave him through, charge the toll (60 gold), or have the load opened. Opening it shows what his story says he carries: the Crown's interest, in coin, to "an old lady in Cinder Row who knits". "Now you carry it too," he says, "and you do not even get the wage."
- **Halward Pryce, warden of the king's road** (when a bandit band is truly camped near your land; the scene gives their number): "I have twelve men and forty miles. I have never asked the marshal for more. I am asking you." Lend soldiers, pay 150 gold for remounts (either removes that band from the map), or refuse.
- **Edda Marsh, the harbour clerk** (when you hold a town or port; once): what to do with the slip she copies for Mirae Sterling. Keep it, stop it (Mirae fills orders four days later from then on), or have it sent to you (40 gold more a season).
- **A neighbour's riders move your boundary stones** (when a faction beside your land is at odds with you): the text changes with the kind of leader they have (cycle 139). Post soldiers, talk (Charisma, stated), or let the forty paces go (rents lost, stated).
- **Odile Sterling, the chancellor in debt** (two holdings and 500 gold): asks a loan for the Crown, 650 back in two seasons, "she repays about one time in two", stated. If you opened Silas's wagon, the letter reads differently.

**Remembered.** The last six rulings are kept. The same person refers to the last one: after an opened wagon, "Silas Venn again, with two of the warden's riders this time, who look at you and not at the road", and the choice to open it is gone. Seen in a picture.

**Seen by taps:** five seasons in one world: Silas, Halward, Edda, the border (Aldric Vael's riders; Charisma 26%), Odile, then Silas again a year later with his changed line. True conditions in that world: Silas, Halward, Edda, Odile at first; the border after the Crown's regard fell. Two pictures looked at.

An ambition on the Crown way: "A lord who is asked: rule on three matters."

**Doubts.**
- Five matters, each once a year: a lord sees them all in under two years and then sees them again with one changed line.
- The first picture showed choices without their effects; I added them to the buttons and did not picture it again.
- Nothing the lord rules changes his land itself (no unrest, no growth). Regard and gold only, except the band leaving the map and Mirae's later day.
- No scene yet for a companion accused before the lord, which was in the plan.
- The chancellor's repayment is a coin toss. Her story could decide it (she is in debt to Ottilie; a hero who is Ottilie's friend might be repaid first).

## Cycle 142, 31 December 2026: a correction, a steadier battle test, and a Rally button

Owner: "This way the player has more control over the battle."

Both automatic runs for the last version were green.

**A correction to cycle 141.** I wrote that nobody breaks in a battle. That was one battle, and wrong as a general statement. Soldiers do break and run (9 to 41% of a side in this cycle's battles), and those who run were already alive afterwards. What I planned to build for that already existed. I also wrote that the two sudden morale drops were leaders falling: I inferred that and did not check it.

**The test is steadier, not steady.** Hero and enemy leader now have set numbers. Two launches still differ (at 53 enemy soldiers, 4 wins in 8 in one world and 1 in 8 in another), partly because eight battles is few, partly because the leader's power still came out 950 to 995. Findings below are only those that held in both worlds.

**What held in both worlds: the shield wall is far better than everything else.** 60 soldiers against 48, fourteen battles each:
| Plan | Won (world 1 / world 2) | My dead |
|---|---|---|
| No plan | 6 of 14 / 6 of 14 | 60% / 47% |
| Shield wall | 14 of 14 / 14 of 14 | 14% / 23% |
With the wall, ten battles each as the enemy grows: 53 soldiers 8 in 10; 59 soldiers 2 in 10; 64 and 70 none. So the wall moves the even point from about 48 enemy soldiers to about 56, and cuts the dead by two thirds. Battles with it last 90 to 125 seconds; without, 55 to 85.
This is a real choice for the player, which is what the owner asked for. It is also only one choice: nothing measured so far makes any other plan the right answer.

**Built: Rally.** A button during the battle, once per battle, while the hero stands: everyone running turns back, and the side takes heart (+8 morale, up to +20 with Charisma). The button says what it will do: "7 running will turn back". Pressed by tap and looked at: seven turned back, the button reads "Used".
**What it is worth: not shown.** Pressed by script at the first break: +28 points in one world, -14 in the other, fourteen battles each. That is noise. I cannot say it helps.

**Not built from this cycle's plan:** rallying by standing near the broken, the enemy rallying, a warning before a leader falls (the fall itself was already announced).

**Doubts.**
- Two cycles on battles and the steepness is unchanged. The one firm finding is that one plan dominates.
- I added a button whose worth I could not measure.
- My test fights with one kind of company (foot with some bows). Horse or mages may change everything above.

## Cycle 141, 31 December 2026: why battles tip so hard (measured; nothing changed)

Owner: "position your troops in a strategy phase and then use some simplified rts buttons ... This way the player has more control over the battle", "battles should be slightly longer", and D-21 "They should be slightly scaled down, so the battles have weight to them".

**One automatic run failed** (main, commit 5213cd6; the branch run of the same commit passed): "the save survives a reload (day 43)", straight after the random-presses part. I could not find the cause from the log: it did not say what was read back. The check now prints it. Row added to the failure table.

**This cycle I measured and did not change the battle.** The measurements did not support a safe change, and they showed my test itself is not yet good enough to steer one.

**1. The slope.** My hero and 60 soldiers against a balanced captain with a growing army, ten battles each, no plan given:
| Enemy soldiers | I won | Length | My losses | Their losses |
|---|---|---|---|---|
| 42 | 8 in 10 | 53 s | 56% | 62% |
| 45 | 7 in 10 | 62 s | 63% | 64% |
| 48 | 1 in 10 | 58 s | 69% | 45% |
| 50 | 0 | 61 s | 74% | 46% |
| 53 | 1 in 10 | 57 s | 70% | 43% |
| 56 | 0 | 50 s | 68% | 31% |
Three more soldiers in forty-five take it from seven wins in ten to one. That is steep.

**2. The cause is not what I guessed.** I expected a rout feeding on itself. I logged one near-even battle every five seconds: **nobody on either side broke at all**, down to a morale of 27. The battle was decided by killing. Two sudden drops stand out: my side's morale fell from 85 to 57 in one step at 15 seconds, and theirs from 75 to 42 at 35 seconds. Each is a leader going down. The loser ends with 65 to 80% of its soldiers down. So: battles are fights to near-destruction in which the leaders decide more than the lines.

**3. A plan can be worth a great deal, or nothing.** Same battle, 45 enemy soldiers led by Garrick Hale, ten each:
| Plan | I won |
|---|---|
| No plan (the machine leads) | 0 |
| Shield wall | 5 in 10 |
| Advance in line | 1 in 10 |
| All-out charge | 0 |
| Let the captains lead | 0 |
The shield wall was worth fifty points. In another world, against Veyra Namgung (a mage), no plan won a single battle at any size, wall included.

**4. What this says about my test.** Each run makes a new world: a different hero strength (872 to 1,202) and a different enemy leader. The three tables above are from three worlds and cannot be laid side by side. Who leads the enemy moved the result more than a third of their soldiers did. Before changing how battles tip, the test needs one fixed hero and one fixed leader.

**Proposals, not built.**
- Soldiers who never break mean every defeat costs most of an army. Squads breaking earlier and being rallied (by the hero's presence, or the speech skill) would make a loss survivable and give the player something to do in the middle of a battle.
- A leader's fall is worth 20 to 30 morale in one step. It should be a moment the player sees coming and can act on (pull the hero back, send the reserve), not a silent number.
- The shield wall may simply be the best plan. Each plan should have a situation where it wins, said on its button, and that needs the fixed test first.

**Doubts.** Ten battles a row is few; the 1-in-10 rows could be 0 or 3. I spent a cycle and changed nothing a player will see.

## Cycle 140, 31 December 2026: the roll of the dead; Grandmother's loan; the pictures owed (D-34, D-39)

Owner: "add characters if need be, more story, more background" and "if the characters have their stories, the world is connected, it feels alive."

All automatic runs for the last version were green.

**Orla Kett's roll of the dead** (the scene her story most called for, missing in cycle 138). After a battle that costs the company a tenth of itself, and five at least, she comes with the count, the squad that had the worst of it, the place, and a running total she keeps for the whole life: "9 did not answer this evening, at Hollowfield. The Man-at-Arms had the worst of it. The roll stands at 51 who answer and 9 who will not, since I have carried it. ... At the Ford nobody said anything to the families, because there was nobody left to say it. What do we say to these?"
- Send 8 gold to each family (stated total; morale +8, karma, and Petra Morrow, who keeps the Banner's fund, hears of it).
- Say the names yourself (Charisma, stated: 43% for a new hero and 9 dead; morale +6, or -3 if it "sounds like a list").
- "We march at dawn." (morale -6; she reads it anyway.)
Once a season.

**Ottilie Winterhall's loan.** Her entry says she lends "at a rate that depends entirely on how much she likes them, and has never written a figure down: the Queen writes them for her". So:
- To a trader of standing (a factor), in the Cinder Row market: "Borrow from Grandmother, 400 gold. Owe 520 by the end of next season: 30 in the hundred, which is what she thinks of you so far. The better she likes you, the less it is." The rate runs from 40 down to 6 with her regard.
- Late: "I have not sent anyone, dear. I never do. I told Ravenna, and she wrote it down." The Hollow Court's work then pays a fifth less (seen: 80, 150, 120 became 64, 120, 96) until it is paid.
- On time: she thinks better of you and the next loan is half as large again. One loan at a time.

**The pictures owed from cycle 139, now looked at.**
- Encounter card: "A commander. Aldric Vael has kept the peace for forty-four years, mostly by having an army nobody wished to test." Reads well.
- Battle: **a fault found.** The kind was written on the battle's sub-title, which the word "Deployment" replaces during planning: exactly when the player needs it. It now stands at the top of the planning panel: "A commander: their line is slow to break." Pictured again and seen.
- A second fault found in a picture: Ottilie said "worth lending to. Not yet." directly under a button offering a loan. Reworded, and her greeting moved above the offer. Not pictured again.

**Doubts.**
- In my staged battle the roll scene did not come up first; another queued scene did. It is not lost (it waits), but I have not seen it arrive straight after a real battle played by taps.
- The roll counts only the dead from the hero's own soldiers. Companions who fall are not on it.
- The loan's only use is more gold, and cycle 126 measured gold piling up unused late in a life. It matters early, for a trader's first big cargo, and probably not after.
- "Court prices rise" from the plan was not built; only the Court's pay falls.

## Cycle 139, 31 December 2026: each kind of great enemy, measured (D-35, D-39)

Owner: "last rank enemies should have diversity, some will be really strong commanders, some will be expert as subterfuge and will nerf you or your army, some will be all men armies, some will be balanced (once again add factions, characters and map size if need be)".

All automatic runs for the last version were green.

**The debt from cycle 131:** I had built the four kinds and never shown that a player would feel them.

**The fair test.** One hero, one army of mine (60 soldiers), one enemy army (35 and 14), and ONE enemy leader reshaped into each kind at equal power. Ten battles each, played by the machine.

First reading, before changes:
| Led by | I won | Length | My losses | Their losses | Leader's kills |
|---|---|---|---|---|---|
| Balanced | 1 in 10 | 70 s | 74% | 53% | 13 |
| Commander | 0 | 49 s | 69% | 30% | 13 |
| Schemer, unseen | 0 | 33 s | 53% | 12% | 8 |
| Schemer, seen through | 5 in 10 | 59 s | 57% | 61% | 9 |
| One-man army (old) | 2 kills more than balanced in an earlier run | | | | |
The commander and the schemer were felt. **The one-man army was not**: his only difference was a rule that barely moved his kills (14 against 16).

**Changed.**
- **One-man army:** he brings a third fewer soldiers, and is himself two and a half times as hard to kill and hits 1.7 times as hard. (A first try at two fifths fewer soldiers made him lose every battle; a second at three times the health left him untouched with 40 kills. This is the third.)
- **Schemer, a second trick:** unseen, a fifth of your largest squad "are not in the line this morning". They are not lost, only absent.
- **The battle banner names it:** "A commander: their line is slow to break", "A schemer: your company is shaken, and 8 are not in the line", "A schemer, seen through", "A one-man army: the leader is the fight".

After, in a harder world (the balanced case there is already lost):
| Led by | Length | My losses | Their losses | Leader's kills | Leader's health at the end |
|---|---|---|---|---|---|
| Balanced | 43 s | 70% | 16% | 22 | 54% |
| Commander | 38 s | 67% | 8% | 19 | 65% |
| Schemer, unseen | 31 s | 50% | 6% | 12 | 80% |
| Schemer, seen through | 47 s | 70% | 24% | 22 | 40% |
| One-man army | 38 s | 75% | 16% | 37 | 82% |
Read: a commander's army loses half as many. An unseen schemer breaks my side a quarter sooner. Seen through, he is a balanced captain. The one-man leader does two thirds more of the killing with a third fewer soldiers.

**The people of the stories fight as who they are (D-39).** Sixteen of the cast now have a kind set by their story, not by a sum of stats, and a line of their own on the encounter card:
- Kael Dokgo, one-man army: "has burned a line of pikes without raising his voice. The Circle sends soldiers with him so that someone can carry back the report."
- Ysolde Vael, commander: "has drilled the Halvern foot since she was sixteen. They do not break while she is watching, and she is always watching."
- Cassian Voss, schemer: "has never fought a fair battle and does not intend to start. Look to your water, and your sergeants."
- Also Veyra, Garrick, Jaeho, Lucan, Bastien, Dorian (one-man); Rurik, Matthias, Aldric (commanders); Seol Jin, Ravenna, Brannagh, Odile (schemers).

**Doubts.**
- The two tables are from different worlds (a new world each run), so "before" and "after" are not a like-for-like pair. Within a table the rows are fair.
- My "coin-flip" was not one: between 30 and 40 enemy soldiers the result swings from always winning to always losing. Battles tip hard once one side starts to break. That steepness is itself worth a cycle.
- No pictures this cycle: the encounter card line and the battle banner were checked as text by the play test, not looked at.
- Ten battles a row is few. The "5 in 10" against a seen schemer, beside "1 in 10" against a balanced captain, is noise I cannot explain away.
- Still no new factions or map (the owner allowed them "if need be").

## Cycle 138, 30 December 2026: a sergeant for the company; let into the Court by a person (D-34, D-39)

Owner: "add characters if need be, more story, more background" and "who is he? ... if the characters have their stories, the world is connected, it feels alive."

All automatic runs for the last version were green.

**Command had no person of its own.** The army's troubles reached the player as plain lines ("You cannot make the wages. Men leave").

**One person added to the cast: Orla Kett.** "A grey sergeant who drinks alone at Redwater and stands up, out of habit, whenever an officer comes in." She called the Red Banner's roll at the Ford on each of the eleven mornings; "on the twelfth, four hundred and six names did not answer." She left because she could not read that list again, "and she has been waiting since for one small enough to learn by heart." Tied to the captain Rurik Drake and to Petra Morrow, who pays what the roll owes.

**What she does.**
- When the company first reaches twenty soldiers she walks into camp: "Twenty is where it stops being a band and starts being something that can go wrong ... You have no sergeant. I can tell, because nobody stopped me walking in." Give her the roll, or not yet (she asks once more).
- **With her on the roll, half as many slip away** when morale is low. Measured: a hundred soldiers held at very low morale for 28 days lost 83 without her and 57 with her (40 runs each).
- **When pay will be short** (payday within two days, purse under the wage) she comes first, with the figures: "Payday is in 1 day. The wage is 48. You have 5." Three ways through: borrow the difference against your name (Fame falls, stated); pay the veterans what there is (morale -8 on payday instead of -18, few leave); or stand in front of them and say it (Charisma against the size of the company, stated: 40% for a new hero and 24 soldiers; if it lands, nobody leaves).
- **When the hero's karma falls below -30** she asks: "I left the last company because of what was done to it. I would leave this one because of what it does. Is this the company I signed for?" Say it will change, or lose her and 12 morale.

**The Court lets you in through a person.** The back room now says who is watching: Ash in Cinder Row, Dahlia Han in the Salt Market, Yerin Cheon come over from the Market elsewhere, each with their own first words. "Show Ash what your hands can do": Agility against theirs, stated; pass and you are in for nothing; fail and "Next season. Or pay, like the merchants do." The 120-gold seat remains as the plain way.

**Seen.** By taps: her pay scene on top with the three choices. First picture had a fault: with one kind of soldier she said "The Halvern Levys will walk first ... the levies will stay"; reworded for a one-kind company (checked by the play test, not pictured again). Chose "pay the veterans": payday took one soldier of 24. The Court test: failed once (button off for the season), then passed; three jobs appeared.

**Doubts.**
- She speaks at three moments. The roll of the dead after a costly battle, which is the scene her story most calls for, is not built: I did not find a clean place where a battle's losses are kept.
- She does not march or fight. She is a voice and a number, not a unit on the field.
- If she is not alive in a world (she can die like anyone), Command falls back to the plain lines, with no other sergeant to take her place.
- Her first scene and the karma scene were not pictured. (The Court introduction picture was looked at after this entry was written and reads well: Dahlia Han, 33%, the 120-gold seat below.)

## Cycle 137, 30 December 2026: the company talks (D-34, D-39, Fellowship)

Owner: "make sure there's truly enough depth around the game for all five ways ... add characters if need be, more story, more background" and "if the characters have their stories, the world is connected, it feels alive."

**One automatic run failed** (branch, commit 885de51; the same commit passed on main). The check "a prisoner ... can only be freed there" assumed the hero was somewhere else; in that run's world the hero happened to be standing at the holder's seat. The check now moves the hero elsewhere first and prints its figures if it fails. A fault in my check, not in the game.

**Before.** The Fellowship way had people to recruit and nothing that happened between them. Its last goal was a head-count.

**Now the company talks by the fire.** The cast database holds 212 written ties between people (19 of them hidden until someone confides). When two companions with a tie travel together, they have a scene, once.
- **Five pairs are fully written.** Garrick Hale and his son Ren: "Garrick Hale watches his son go through the sword forms at dusk. Ren knows he is being watched, and gets worse. The champion opens his mouth. Everyone in camp who has ever had a father waits for it." Catch his eye and shake your head, and: "After a while he says, 'Your back foot is good.' ... It is the first thing his father has ever said about his sword that was not a correction." Also Ash and Cassian (the stolen page, unsaid), Ash and Yerin, Kestrel and Ines, Lucan and Jaeho (sold from the same school in the same year).
- **Every other tied pair gets a scene built from the tie's own words.** "Ysolde Vael and Rurik Drake have not spoken since the last village. To Ysolde, Rurik is the captain she refused to pay. To Rurik, Ysolde is the princess who tore his contract. Tonight it comes out, over nothing: who takes the first watch." Three shapes: cold (rivals, enemies), money between them (debt), and warm (kin, friends, teacher and pupil). Whether two cold people come to blows depends on their natures.
- Choices move the tie between the two of them, lastingly, and their regard for you.

**And the way has an end.** When five march with you, one asks: "What is this for?" Up to three companions answer from their own goal ("I came for the pay. I notice I have stopped counting it."), and the hero chooses:
- "To be standing in front of the Calamity when it comes." Every companion a twentieth stronger, for good.
- "To make one place on this island that nobody can take." They will not leave over what you do.
- "For each other. That is enough." Every pair in the company grows closer.
The answer is kept, and is the Fellowship way's new last goal: "Something to march for".

**Seen.** By taps: Garrick and Ren's scene on top, reading well; first choice moved their bond from 15 to 37. The question on top with five companions. First picture showed two companions saying the identical line (same goal); fixed so speakers have different goals and the others "say nothing, and wait for your answer". The fix was checked by the play test, not pictured again.

**Doubts.**
- The built scenes are three shapes. After a few pairs a player will recognise the frame, however true the words inside it. More written pairs are the cure; five is a start.
- The kept answer does one thing each. Nothing later in the game refers to it: no companion reminds you of it, the Calamity does not know.
- Scenes need both people in the party, and the great are hard to recruit. I have not measured how often a player would actually see one.
- Command got nothing this cycle. I found the game already has a deserter scene and a pay warning; what it lacks is a named sergeant who speaks for the ranks. Left for next cycle sooner than build it thin.

## Cycle 136, 30 December 2026: orders become people's needs; a rival trader (D-39, Trade)

Owner: "who is the merchant? ... What do we gain? Who is he?" and "adding characters and story lines is important".

All automatic runs for the last version were green.

**Before.** "Cinder Row wants 3 sacks of salt." Nobody asked and nothing followed.

**Now ten orders are written from the cast**, each posted in the asker's town, or the nearest town "by carrier" when they live in a keep or on a mountain. Each says who, why, and what is gained. Some of them:
- **Liora Yoon, the saint of Greywater:** herbs. "A fever on the lower piers is eating feverfew faster than anyone can dry it. She has no money of her own; the dock pays, a copper a head."
- **Petra Morrow, the widow who keeps the fund:** winter cloth for the forty children the Ford orphaned. She "pays over the price, because she will not have it said that they wore charity."
- **Tamsin Oake, the king's physician:** "uses more thyme than any kitchen at Halvern Keep. That is what the bill says." (Her secret, in the database, is what it really is.)
- **Gwen Thornbury, headwoman of the moor:** forty spear-points. "Five banners were sent word and none came in time."
- **Wynn Ashdown:** new linen for the one room at her inn that she airs and never lets.
- Also Brannagh Crowe (grain for the Banner), Thessaly Cheon (books for the Spire), Tobias Fairweather (salt for quenching gate-iron), Tam Mosswell (barley), Dahlia Han (honest stock for the shop she may not open).
Filling one pays the premium and moves a tie: the asker thinks better of you, and four of them move a realm's regard or the hero's karma.

**The rival: Mirae Sterling**, "the heiress buying the island", nine ships. Every order shows: "Mirae Sterling's ship brings it in N days if you do not." On day 20 of the season her ship fills whatever is open; the card then reads "Filled by Mirae Sterling's ship", the asker warms to her, and her greeting counts them: "Her ships have filled 3 orders you left on the board."
- At the top trader's standing she closes her ledger: "There are two people on this island moving goods worth the name ... with me, or against me?" **With:** orders stay open all season, she takes a tenth of each premium, she thinks better of you. **Against:** premiums a quarter higher, her ships come on day 12, she thinks less of you.

**One person added to the cast: Edda Marsh, harbour clerk of Greywater.** She chalks every order on the board and copies each onto a slip for Mirae's counting-house, "as the harbour has done since the heiress paid for its new crane. Nobody told her to stop, and she has begun to wonder whether anybody ever told her to start." If she likes you (bond 25), the slip is slow: four more days.

**Seen.** By taps: Greywater's market with Liora's request; three sacks delivered for 188 gold against 126 plain, and Liora's regard rose by 12. Jumped to day 21: another town's order read "Filled by Mirae Sterling's ship". Next season her count was 3. As a merchant, in her market: both offers on top, reading well; chose "Against": premium 21 to 26, day 20 to 12, her regard minus 20.
In that world the four towns each had a named asker; where none fits, the plain town order remains as a fallback.

**Doubts.**
- Only four towns exist, so ten orders share four markets and three of them go by carrier. The owner offered "map size if need be" (D-35). More towns would give trade routes meaning; that is a larger change I have not made.
- The gains are regard and standing. No order yet changes the world: Gwen's moor is no better defended with her spear-points, the fever does not end.
- Edda's four days was not tried by taps. The partnership was not tried by taps (the price war was).
- Mirae fills everything left, always. She cannot be late, outbid or run short.
- Ottilie's promised loan is still only a line of speech.

## Cycle 135, 30 December 2026: the thieves' work, rebuilt out of the people (D-39)

Owner: "The gameplay needs to be supported by a world that has the depth for it, for example: 'who is the merchant? why should we free this prisoner from the keep? What do we gain? Who is he?' ... if the characters have their stories, the world is connected, it feels alive. That's why adding characters and story lines is important. If we have a lord who's described as someone that thoroughly patrols their lands, you can intelligently deduct that they'd have high value prisoners from the thieves guild".

All automatic runs for the last version were green.

**I read the cast database in full for this** (101 people, their ties and secrets), not by keyword. The map it gave:
- **Who the thieves are.** The Hollow Court: Ravenna Rook (the Hollow Queen, who has never used her ledger), Cassian Voss (the heir who already has, in secret), Ash, Dahlia Han the fence, Ottilie Winterhall the banker, Lucan Moyong, and in the company Yerin Cheon the cutpurse, Plum the match-seller, Grit Rook the Queen's nephew.
- **Who would hold them.** Dorian Graves the inquisitor (cruel, never leaves Dawn Chapel, never forgets). Jaeho Kwon, the Red Banner's debt collector. Kael Dokgo, the Ashen Hand. The Crown had nobody of the kind the owner describes, a lord who patrols. So I wrote one.
- **Who is worth robbing, and why.** Osric Sterling, who gambled away an estate and owes the banker. Rook, a mainland bank's agent "touring your debts". The chancellor Odile Sterling, whose secret loan is the Court's hold on the treasury.

**Three people added to the cast**, in the database's own format, each tied to people already there:
- **Halward Pryce, warden of the king's road** (Crown). "He rides the same forty miles every week with twelve men and a book of cart-marks." A carter's son whose father was killed for a load of salt; in nine years no cart has gone missing in daylight, and the Court "calls him the most expensive man on the island". Tied to the marshal princess who gave him the road, and to Yerin, on whom he carries a warrant. His nature in numbers: he roams the most of anyone (9 of 9) and holds to honour (8).
- **Maud Tarn, keeper of the penitents' cells** (Choir). The inquisitor fills her cells and never asks what becomes of people. "She has found that some families are grateful, and that gratitude can be weighed." She can be paid.
- **Silas Venn, the chancellor's carter** (Crown). Twice a season he drives the interest on the Crown's secret debt to "an old lady in Cinder Row who knits". "Flour. Heavy flour."

**The work, rewritten.** The guild is now the Hollow Court by name. Nine jobs, each written from the stories, each saying who asks, why, and what is gained. Three are offered a season to a new member, more with standing. For example:
- *Ottilie Winterhall asks:* Osric Sterling pledged his signet against his credit nine years ago and still wears it. "She would like it in her knitting bag by morning, so that he wakes owing her a ring he cannot find."
- *Ash asks:* the road warden has Yerin Cheon at last, in the gatehouse at Halvern Keep. "Ash would go tonight, and Ash is the one person the Queen has forbidden to."
- *Dahlia Han asks:* the inquisitor took a dock child, Nim, to learn what the saint of Greywater says in private. "The cells are Maud Tarn's, and Maud Tarn can be reasoned with": 150 gold, certain, or the lock, by chance.
- *Ravenna Rook does not quite ask:* her nephew Grit is held by the Banner's debt collector. "She would not mind if someone simply went and fetched him."
- *Cassian Voss asks:* that Silas Venn's wagon not arrive, so the chancellor "will need a friend by morning. Cassian Voss intends to be the friend."

**What changed in how it plays.**
- A job is done where the person is. The back room lists the work; the button works only in the mark's town or at the holder's seat, where a block "The Court's work here" appears.
- A prisoner is really held: moved to the holder's seat, does not wander, and their page says "Held at Redwater Ford by Jaeho Kwon". Freed, they go home and owe you. Unfreed, they are let out when the season turns.
- The chance is against a person now: the mark's Wit, or the holder's.
- Gains are ties: the asker thinks better of you, the freed owe you, and two jobs let you learn someone's past.
- A theft or a rescue is done once in a life. The two caravan jobs can recur.

**Seen.** By taps in a fresh life: the back room in Salt Market, reading well, with Ottilie's request and the note that Osric "is to be found in Cinder Row: go there". Rode to Redwater Ford: the block appeared with Ravenna's request; took it: "He is chained to a ring in the stable and bored... 'She sent you,' he says. 'No. She let you. That is more like her.'" 150 gold, Grit home and owing.

**Chances** (new hero, five times, twenty-five times the stats): the signet 43 / 63 / 79%. Grit, held by a rank S man, 15 / 28 / 47%.

**Doubts.**
- Nine jobs is a start, not a living world. Seven can be done once, so a busy thief runs out within two years. The table is built so that adding a job is adding one row; more rows are needed, and ideally jobs that arise from what happens in the world, not only from what was written.
- A held person can still be talked to as if free.
- Paying Maud Tarn was not tried by taps. The caravan jobs were not tried at all this cycle.
- Halward Pryce patrols in words only. No patrol of his rides the map.
- Cassian's caravan job says the chancellor grows more afraid; nothing in the game changes for her yet.
- Joining is still a 120-gold fee, not an introduction by a person.

## Cycle 134, 30 December 2026: town orders; and the owner on why the world must carry the work

**The owner wrote during this cycle** (recorded as D-39): "The proposals are all good, they add depth specific to gameplay which is important, still in the end it's important to add to the world. The gameplay needs to be supported by a world that has the depth for it, for example: 'who is the merchant? why should we free this prisoner from the keep? What do we gain? Who is he?' ... the depth is exactly why i asked you to build a database, if the characters have their stories, the world is connected, it feels alive. That's why adding characters and story lines is important. If we have a lord who's described as someone that thoroughly patrols their lands, you can intelligently deduct that they'd have high value prisoners from the thieves guild, for example."

**What that shows about last cycle's work.** I went back to the cast database after reading it. Two things I had missed:
- The world already has its thieves: the Hollow Court, one of the five realms, led by Ravenna Rook, "the Hollow Queen", whose story is a ledger of every debt and secret on the island. Ash is "the thief with the wrong page". Dahlia Han is "the fence who wants a shopfront" and wants out.
- My guild job in cycle 133 offered: "Lift the strongbox of Dahlia Han". The guild sent me to rob its own fence. The job named a person and knew nothing about her. That is exactly the fault the owner describes.
So cycle 133's jobs work as a mechanism and are wrong as a world. Next cycle rebuilds them from the database: the guild is the Hollow Court; its people give the work; the mark is someone the Court has a reason to rob; the prisoner is one of theirs, held by a lord whose nature explains it; the card says who, why, and what is gained.

**Built this cycle, before the owner wrote: orders in the market (Trade).**
- Each season a town posts an order for sacks of something it does not make: "Cinder Row wants 3 sacks of salt, +16 a sack over the going price, if they come within 28 days. You carry 3 of 3."
- Filling it pays the going price plus the premium and is counted. The town then pays you a twentieth more for everything.
- A trader's standing: a carrier; a factor after three orders (two orders in every town); a merchant of the island after eight (larger orders).
- Two named traders now speak in their home markets, and what they say changes with that standing: Ottilie Winterhall, "the banker everyone calls Grandmother", in Cinder Row; Mirae Sterling, "the heiress buying the island", in Greywater.
- A new ambition: fill three orders.

**Seen.** By taps: the market of Cinder Row with Ottilie's line and the order on top; three sacks of salt delivered for 189 gold where a plain sale gave 141. The play test printed 328 against 212 in its world.

**The same fault is in the orders, less glaring.** "Cinder Row wants salt" has no who or why. Ottilie's line is a greeting, not a story. The orders should come from people: who is asking, what for, and what follows if it is not delivered.

**Not done.** No loan or share offer from the banker. The fair battle per enemy kind from cycle 131.

## Cycle 133, 30 December 2026: work from the thieves' back room (D-34, Shadow)

Owner: "make sure there's truly enough depth around the game for all five ways. To make sure if this, add characters if need be, more story, more background, etc."

All automatic runs for the last version were green.

**Before.** The thieves' guild was a 120-gold fee for fifteen in a hundred on two rolls. Nothing to do once inside.

**Now the back room has work**, for members, in any town's tavern. Jobs change each season and differ by town.
- **Lift a strongbox.** Against one of the richest people living in that town, by name. "Agility against her Wit: 35% you are in and out. 61 gold. If not, she knows your face and the watch fines you." Success takes the gold from that person. Failure: a 30-gold fine and that person thinks less of you.
- **Get someone out of a keep.** A named person, a named keep of another realm. Agility and Wit against its garrison. Success: guild pay, and the freed person owes you and likes you. Failure: a night in the gatehouse, 40 gold bail, and that realm is angered.
- **A caravan that should not arrive.** The guild marks a realm; rob one of its caravans by night on the road before the season turns and a bounty is paid on top of the box. This one sends the player out onto the map with a purpose.
- **Standing in the guild:** a new hand (one job a town), a known hand after two jobs (two jobs a town), a knife of the guild after five, a shadow of the guild after ten (three jobs, a larger bounty). Each step adds five in a hundred to the guild's jobs.

**Seen.** By taps in a fresh life: joined the guild in Salt Market; the back room showed one job, "Lift the strongbox of Dahlia Han", 35%; took it, failed ("A dog, a lamp, and Dahlia Han at the head of the stairs"), paid 30. Picture of the back room: reads well.

**Chances by strength** (lift; get-out was made harder after this reading): a new hero 35%, five times the stats 55%, twenty-five times 73%.

**Assumed, not checked.**
- The get-out and the marked-caravan jobs were run only by the play test, not by taps.
- I did not check what a year of guild work earns against a year of trade or fighting.
- The freed prisoner is "in a keep" only in the words: the person is not actually held anywhere in the world before the job.
- Jobs take no time and no action. A player could do every town's job in a day's ride.

**Not done.** None of the four shadow-leaning named people (the thief with the wrong page, the fence, the quiet hand, the one at the lock) speaks for the guild yet. That is the "characters" part and is still owed.

## Cycle 132, 30 December 2026: an audit of the five ways, and goals for the three that had none (D-34)

Owner: "the five ways are the correct ones (make sure there's truly enough depth around the game for all five ways. To make sure if this, add characters if need be, more story, more background, etc."

All automatic runs for the last version were green.

**The audit.** Read from the code, quickly: counts of scenes and people by keyword, not a full reading of every scene. "Thin" means one or two things; "none" means I found nothing.

| Way | What you do in a year | People met for it | Story | How it is measured | Where it ends |
|---|---|---|---|---|---|
| Command | rich: recruit, promote, plan battles, sieges, hired companies | rich: a marshal, a captain, a sergeant, a quartermaster, a lieutenant | thin: war happens, few scenes about leading | rich: battles won, company size, 6 ambitions | thin: the same battles, larger |
| Crown | rich: court, edicts, offices, building, tax, war, land (cycle 127) | rich: two kings, a queen, princes, a chancellor | rich: succession, the dying king | rich: lands, 3 ambitions, the fourth and fifth tier | rich: a kingdom, the calamity |
| Fellowship | thin: talk, gifts, asks; three to six march with you | rich: the whole named cast, each with asks and a story | rich: the cast's own scenes | thin: bonds give 3 skill points; no ambition | none |
| Trade | thin: sacks between towns, town-made goods, selling | thin: a banker, an heiress, a fence, a chancellor in debt | none: one scene mentions a caravan | thin: profit gives 6 skill points; one ambition (1,000 gold) | none |
| Shadow | thin: rob a caravan by night, pick pockets with a skill, slip away when caught | thin: a thief, a fence, "the quiet hand", "the one at the lock" | none: no scene about stealing or killing quietly | none: nothing counts it | none; the thieves' guild is a one-time fee for +15% |

**Thinnest: Shadow, then Trade.** Both have a loop and nothing around it: no story, no named people who matter to it, no goal.

**Built this cycle: something to aim for on every way.** The game already has an "Ambition" list, the thing a player is told to pick and work toward. All twelve were about fighting, armies and land. Now:
- Trade: A first cargo (sell goods elsewhere at a profit) → A known trader (2,000 profit) → The one they borrow from (15,000).
- Shadow: A hand in the dark (one night robbery unseen) → The back room (the thieves' guild) → Nobody saw (five unseen).
- Fellowship: Someone at your side → Three who would follow (three bonds of 60) → A fellowship (five companions).
- The list used to offer the next three in one fixed order, so a merchant saw only soldier's goals. It now offers the next goal of each way, six lines, each marked with its way.

**Seen.** The list on a new life: Gather a following (Command), A first cargo (Trade)… one per way. Set the shadow goal, counted one robbery, 60 gold paid, the next shadow step appeared. One picture; I moved the way's name after seeing it sit oddly at the right edge, and did not picture it again.

**Proposals, one per way, not built.**
- Shadow: guild jobs. The back room gives work: lift a ledger from a named merchant, free a prisoner from a keep, make a rival's caravan vanish. Three kinds, each a stated chance from stats, each making an enemy.
- Trade: contracts. A town asks for forty sacks of grain by a season's end; a named trader becomes your rival on a route.
- Fellowship: an end. When five march with you and three are bound at 60, a scene: they ask what all this is for, and the answer sets a shared goal with its own reward.
- Command: scenes about leading: a mutiny over pay, a sergeant who wants to be captain, a deserter caught.
- Crown: least needed.

**Not done.** The fair battle per enemy kind owed from cycle 131.

**Doubts.**
- Ambitions are goals, not depth. The owner asked for "characters, more story, more background"; this cycle adds none of those. It is the scaffold the story will hang on.
- My audit counted keywords. A scene about smuggling that never uses that word would be missed.

## Cycle 131, 30 December 2026: leaders who fight in their own way (D-35)

Owner: "last rank enemies should have diversity, some will be really strong commanders, some will be expert as subterfuge and will nerf you or your army, some will be all men armies, some will be balanced (once again add factions, characters and map size if need be)".

All automatic runs for the last version were green.

**Built.** Every leader of rank S or above, and everyone who leads a faction, now has one of four ways of fighting. It is read from what they are (charm, wit, or their best fighting stat, nudged by temper), so it stays the same all their life.

| Kind | Read from | What it does in battle |
|---|---|---|
| A commander | charm highest | his army fights about a fifth harder and is slow to break |
| A schemer | wit highest | before the first blow your company fights a tenth weaker and shaken, unless you see it coming |
| A one-man army | a fighting stat far above the rest | the rules that keep a hero mortal in a crowd lift for him in full (half for others) |
| A balanced captain | nothing stands out | as before |

- Seeing through a schemer: sharper wits than his, or a few steps of the Shadow way.
- It is told before the fight: a line on the meeting card ("A schemer. Works on your camp before the battle: bribes, bad water, false orders. Your company will fight a tenth weaker and shaken, unless...") and on the person's page ("In the field: a commander").

**Counted, three worlds:** commanders 5, 5, 3; schemers 2, 3, 2; one-man armies 1, 0, 1; balanced 1, 1, 3. About nine such leaders a world. All four kinds exist, but one-man armies are rare and one world had none.

**Measured, and what the measure is worth.** The same fight against the same leader with his stats shifted to each kind, three times each. I lost every one, so this is a poor test.
- Schemer, not seen through: my side broke in 13 to 14 seconds, against 20 to 25 for the balanced captain. Seen through: 24 seconds. That effect is real.
- Commander and one-man army: no clear difference from balanced in a fight already lost. Their effects are in the code and checked by the play test (the one-man lift is 1.0 against 0.5), but **I have not shown that a player would feel them.** Owed: a fair, close battle per kind.

**Not done.** No new factions, characters or map. Nine ranked leaders in sixteen regions is enough to meet all four kinds in most worlds, not all. No picture of the card.

**The automatic test failed here once more**, the same check as cycle 122 ("a gate closed for someone"). This time it printed why: after 260 seconds of stand-in play the gate was still running. The time allowed was shorter than a slow run needs. Allowed time is now 600 seconds, and it prints the gate's clock and the lord's health if it ever fails again. Fourth row for the table in cycle 123: my fix there cured one cause and not this one.

**Doubts.**
- Commanders are half of all ranked leaders. Charm may be too common a top stat among them.
- "A fifth harder" is a quiet effect. The owner's "really strong commanders" may want more: bigger armies, reserves, a plan the player can read and counter.
- The schemer has one trick. Three or four (bribed squad changes sides, false retreat order, poisoned stores) would make the kind worth fearing.

## Cycle 130, 30 December 2026: the house you grew up in (D-38, second part)

Owner: "we should have a couple different options for who and how out parents are".

All automatic runs for the last version were green.

**Built.** The creation page has a new choice, "The house you grew up in", with a "Let chance decide" button. The one-tap start picks a house at random.

| House | Who raised you | Temper | Lean | Starts with | In the day at home |
|---|---|---|---|---|---|
| A farm | two farmers | warm | Strength +2 | 8 more food | as built last cycle |
| An old soldier's house | a father who drilled spears twenty years; a farming mother | strict (bond 55, not 70) | Agility +2, Strength +1 | nothing | he leads the day; chalk square in the yard; a harder bout |
| A trader's house | a mother with a market stall; a quiet father | sharp | Charm +2, Wit +1 | 25 more gold | she leads the day and "looks you over like stock" |
| A healer's cottage | one parent, alone | gentle (bond 80) | Magic +2, Wit +1 | nothing | "Today I get four hands"; an easier bout |

- Parents get the trade and the two traits of their house, so they behave that way for the rest of the life, not only in the opening.
- Offered for three origins: born here, summoned (the foster couple), the regressor. The other three (fallen noble, reborn villain, not quite human) come with their own family; the page says so and shows that family's line.

**Seen.** Three lives made by taps. Soldier's house: father a swordsman, Stoic and Proud, bond 55, leads the first card ("has been up since before light, as on every day of his life"). Healer's cottage: one mother, a priest, Gentle and Pious, bond 80. Fallen noble: no choice shown, both parents dead, a sibling runs the day. Picture of the creation row: reads well; each house is one line.

**Fixed on the way.** For an origin with no living parent the first card said "An ordinary day at home". It now says "An ordinary day, the last of its kind."

**Doubts.**
- The larder errand is the same in every house. The trader's house should send you to sell before you buy; not built.
- The leans are small (three points on stats of 10 to 20). Felt at the start, gone by year two. That is the intent ("never power"), but it means the house matters mostly as story and as who your parents are afterwards.
- The trader's house was not played by taps, only by the play test.
- The harder bout in the soldier's house was not fought by a person.

## Cycle 129, 30 December 2026: the painted map (D-32)

Owner: "The map needs to be revised, we've overhauled the other graphics, I think the map should look more in tune with it (chat gpt for the artwork)".

All automatic runs for the last version were green or still running when I began.

**Wired this cycle**, from the art worker's delivery:
- Painted trees, mountains and fields in place of the drawn triangles and striped squares. Sixteen variants each; the same spots and sizes as before, so nothing on the map has moved.
- Painted sea over open water, thinning toward the shore.
- With any file missing, the old drawn shape is used.

**Seen** (pictures in `reports/director/pictures/c129-map-near.png` and `c129-map-far.png`).
- Near: woods read as woods, with round and pointed trees mixed; the ground under them is painted; towns, parties and labels sit on top as before.
- Far: peaks in the north-east read as a mountain range; realm colours and names still show.
- The map no longer mixes two styles.
- The tree page, zoomed: every step I could see carries its own icon, and they read at that size.
- Building the map's base picture takes 0.45 seconds here (it is built once and kept). I did not measure it before the change, and not on a phone.

**Not used, and why.**
- The road picture: the dashed roads read well on the painted ground, and bending a texture along a route is more work than its gain.
- The frame: at 800 by 360 the map's edges are already under the controls.

**Doubts.**
- I looked at one world at two zooms. Ruins and ports were not in the pictures.
- I saw about twenty of the 80 tree icons, not all.
- The first-day chronicle line still says someone "hears about your awakening" before the awakening has happened. Old fault, seen again in the picture; not fixed.

## Cycle 128, 30 December 2026: a day at home before the gate (D-38)

Owner: "the best tutorials are show not tell, in our game it'll be the introduction: family life, small quests like training, trading for food and sparing with our dad. Without a de facto tutorial the relationships we build with our family should be this introduction. (by choosing to skip the introduction, which should be an option, you skip the tasks but still have a initial time of getting to know them, especially because we should have a couple different options for who and how out parents are)".

**Before.** One tap began a life. A family member woke you: a gate had opened past the far field. Then the first gate, then the testing in town. Nothing was done with the family before the gate.

**Now, "The day before".** The first card names the family at home and offers "Spend the day with them" or "Skip to the evening".
1. The yard. A parent sets you to work: split wood (Strength), chase goats (Agility), or the book and candle (Magic). The stat rises through the game's own training, and the result says training can be done any season.
2. The larder. The other parent shows the empty flour bin and gives 15 gold for the market. The village page opens; buying any food finishes the errand. A marker on the map leads back if the page is closed. (Or let them go: food arrives anyway.)
3. Before supper. The father, or whoever raised you, throws a practice sword. A real duel, weak opponent, and health is whole again afterwards whatever happens. Nobody can die.
4. Supper. Everyone at one table by name; the bout is mentioned if you won or lost. Bonds with all of them rise.
Then the night, and the old scene: the gate past the far field.
- Skip goes straight to supper, then the gate scene.
- The gate marker on the map and the map hint stay hidden until supper is over.

**Seen.** Played by taps from a fresh life with a picture at each step. The first card, the yard, the result, the larder, the market, the bout and supper all appeared in order. The stand-in won the bout in 29 seconds. First run showed three faults, fixed: the market page stayed up after buying; a line said "four days of food" when there were 48; the gate marker and the map hint showed over the bout and supper.

**Not done: who the parents are.** The owner asked for "a couple different options for who and how out parents are". Today the family comes from the origin (farmers; foster couple; one surviving kin; a distant noble house; a mother alone). The scenes use whoever is there. A choice of parents' trade and temper at creation is the next cycle.

**Correction to cycle 127 (land).** The play test failed on my own land check in a world with poor towns: a town there paid under what forty soldiers cost. Two faults: the check asked this of whichever world it got, and the town figure was too low for "a small army". Towns now pay 450 plus 6 per point of wealth (about 630 to 850, price about 2,500 to 3,400), and the check asks the question of a land of middling wealth, the same every run.

**Art arrived while I worked.** The art worker pushed all 80 tree icons, seven trade-goods icons and the map pieces (six ground textures live; sea, fields, trees, peaks, road and frame supplied but not yet wired by me). Merged; play test passes on the merged game. One picture of the map: painted ground now shows under the old pixel mountains and trees, so the two styles sit side by side until the stamps are wired. I did not look at the tree icons up close this cycle.

**Doubts.**
- The village page is the full one: recruits, raiding, everything. A newcomer sent for flour sees "Raid the village". Honest, but busy.
- The yard task is a card, not the training page itself. It is the weakest "show" of the four.
- A person did not play the bout; I do not know if a first-time player wins it or how it feels to lose.
- Origins with no living parent (the fallen house) run the same scenes with a sibling. Read once in the play test, not by picture.

## Cycle 127, 30 December 2026: land pays by its importance (D-36)

Owner: "depending on the land it should pay accordingly. By itself: small amount/importance of should be enough to never have to worry about food and start gathering a small amount of low tier troops / companions. Medium amount/importance means you can upkeep a small army. High means you're probably reaching the end game, by high I mean like a whole kingdom. Price and diffulty to obtain land should be balanced."

**Before.** Every land paid the same: 12 gold plus 6 a tier, each season, whatever it was. A market town paid what a ruin paid.

**What a company costs, measured** (a season of wages and food): ten low soldiers 126 gold; forty mixed 711; a hundred 2,281.

**Now, per season, by what the land is and how rich it is.**

| Land | Pays a season | What that keeps | Price |
|---|---|---|---|
| Wild land (wood, peak, ruin) | 118 to 165 | the hero's food and about ten low soldiers | 470 to 660 |
| A keep | 386 to 526 | about twenty | 1,540 to 2,100 |
| A town or port | 554 to 746 | about forty | 2,200 to 2,980 |
| A kingdom of eight mixed lands | about 2,900 | a hundred, with some to spare | by war |

- A land costs four seasons of what it pays: one year to earn it back.
- The first banner goes up over the cheapest free land, and the button says which, the price, the pay and what it keeps: "470 gold for the Bonewood. It pays 118 a season: feeds you and pays about ten spears".
- The court page lists each land with its pay.
- The play test checks the three sizes against the measured wages, and the price order.

**Seen.** In a fresh world: banner raised over the Bonewood for 480, next season paid 120. Picture of the court page: reads as intended.

**Found on the way.** Land income was paid in two places each season, the base in one and only the bonuses (markets edict, steward, Crown way) in the other. It is now paid once.

**Assumed, not known.**
- "Difficulty to obtain" is only price for free land. Towns and keeps are nearly all held, so in practice they come by war or by a lord's grant, which I did not touch or test.
- I did not replay a life to see what this does to the 211,000 idle gold of cycle 126. A kingdom now pays more, so that pile grows unless soldiers and building soak it up.
- Rival factions' own treasuries do not use these figures.

## Cycle 126, 30 December 2026: how long a year and a life take, measured (D-37)

Owner: "Calculate/predict how long an average year takes so far and how long it takes for a character to complete their journey (take into consideration the time spent in battles and dungeons too)".

**How it was measured.** One scripted life of twenty game years, played by calling the game's own functions (not by tapping). The stand-in player takes every gate it can, every job, climbs the Tower, recruits, and fights every weaker band nearby. Gates and battles were stepped at their real length and their seconds counted. The map clock is counted at 2.4 seconds a day (×1). Towns and cards are a guess: 20 seconds a visit, 5 to 8 a card.

**The life, year by year** (hours are total play so far).

| Year | Power | Rank | Tier | Gates | Battles | Tower floor | Skill points | Gold | Hours |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 198 | C | 1 | 7 | 5 | 5 | 23 | 30 | 1.3 |
| 2 | 319 | C | 2 | 11 | 9 | 9 | 31 | 606 | 2.7 |
| 3 | 630 | A | 2 | 20 | 10 | 17 | 50 | 1,937 | 4.7 |
| 5 | 1,228 | S | 3 | 31 | 19 | 29 | 70 | 15,071 | 9.5 |
| 10 | 2,811 | SS | 3 | 61 | 55 | 43 | 80 | 73,936 | 23 |
| 15 | 5,264 | SSS | 3 | 95 | 86 | 62 | 86 | 148,968 | 36 |
| 20 | 7,922 | SSS | 3 | 127 | 100 | 67 | 86 | 211,690 | 48 |

**Where the 48 hours went.**
- Gates: 35 hours (127 gates). This is nearly three quarters of the whole life.
- Towns and cards: about 10 hours by my guess. It is overstated: the stand-in buys food in tiny lots, 745 times.
- Battles: 1.6 hours (100 battles, about a minute each with the plan).
- The map clock: 1.5 hours.
- The Tower: not counted (my timer missed it); 67 floors at about half a minute is another half hour.

**The answers.**
- A year: about 1.3 hours in the first, about 2.4 hours in each later one, for a player who takes every gate. A player who takes no gates: about 10 to 15 minutes a year.
- A gate lasts 5.5 minutes at the two lowest ranks, 9 minutes at the next two and 15 minutes from rank A. Six or seven open each year. So gates set the length of the game.
- Rank S: year 5, about 9.5 hours. Power 5,500 (what the fifth tier asks): year 16, about 38 hours.
- The journey's end (the calamity, then the three gods) was not reached: the stand-in never led a faction, which the fourth tier requires, so it sat at tier 3 from year 4. That is a limit of my script, not a finding about the game.

**What the life shows besides time.**
- Skill points stop: 75 by year 6, 86 by year 15. Fourteen years with eleven points.
- Gold has nowhere to go: 15,000 by year 5, 211,000 by year 20, with wages paid. Nothing costs enough after year 4. (This bears on D-36: land should be where that gold goes.)
- The years from 6 to 20 are the same year: seven gates, five battles, power up by about 400. Nothing new arrives.

**Three ways to go, none built. The choice is the owner's** ("the amount of time we want to invest on a character is large").
1. Keep it. A full life is 40 to 50 hours, mostly gates. Large, but three quarters of it is one activity.
2. Fewer, weightier gates: two or three a year, each tied to something (a person, a town in danger, a relic). A life falls to about 20 hours and gates stop being the daily job. The other ways of life (trade, command, crown) get room.
3. Keep the count but let a cleared rank be delegated: send companions or soldiers into a gate the hero has outgrown, for a lesser reward and some risk to them. Play-time falls only for gates the player finds dull; the Fellowship and Command ways gain a use.

My own leaning is 2 with 3: the empty years 6 to 20 are the real fault, and more gates do not fill them.

**Doubts.** One life, one world. The stand-in does not tire or get bored; a person would skip gates. Town time is a guess. The end of the journey is unmeasured.

## Cycle 125, 30 December 2026: the owner's six answers

The owner answered all six open questions. Their words are in `DIRECTIONS.md` as D-33 to D-38. In short:
- D-33: trade goods by the sack stay.
- D-34: the five ways are right; each needs real depth behind it (characters, story, background).
- D-35: last-rank enemies should differ: great commanders, masters of subterfuge who weaken the hero or the army, one-man armies, balanced ones.
- D-36: land pays by its importance: a small holding ends food worries and starts a few low troops or companions; a medium one keeps a small army; a high one is a kingdom and the end game. Price and difficulty balanced to match.
- D-37: calculate how long a year takes now and how long a whole journey takes, counting battles and dungeons.
- D-38: the introduction is the tutorial: family life, small tasks (training, trading for food, sparring with the father). Skippable, but even then some first time with the family; a few options for who the parents are and how they are.

**D-37, a first estimate from figures already measured. Not yet a measurement of a whole life.**
- The map clock: a day is about 2.4 seconds at ×1, a year of 120 days about 4.8 minutes, about 1.2 minutes at ×4. The clock stops in towns, cards, battles and gates.
- A first-rank gate: about 6.3 minutes (cycle 124).
- A field battle of twenty a side: about half a minute of fighting (cycle 115), perhaps a minute and a half with the plan and the result.
- A duel or Tower floor: 15 to 40 seconds (cycles 102 to 106).
- The game's own skill-point caps say what a full fighting journey holds: 56 battles won, 24 gates, 50 Tower floors, 24 jobs.
- Adding those: gates about 2.5 hours, battles about 1.4 hours, the Tower about 40 minutes, the map clock for ten to fifteen years about 50 to 70 minutes at ×1, and reading towns, people and cards on top.
- **So a whole journey is somewhere around 6 to 8 hours of play, and gates are the largest part of it.** A year, counted with what a player does inside it, is nearer 30 to 40 minutes than 5.
- What is assumed and not known: how many years it takes to reach the last rank, and whether a player really does 24 gates. Next cycle measures this with a scripted life.

## Cycle 124, 30 December 2026: a gate with six companions; plainer words on the ways page

All automatic runs for the last version (b914ded) were green on both branches.

**A gate with six companions** (owed since cycle 114). A first-rank gate, cleared by the stand-in player, three runs each. Hero power 81; the companions were the six weakest adults in the world (power 50 to 99).

| Companions | Time to clear | Hero's health at the end |
|---|---|---|
| None | 383 to 399 s | 32%, 56%, 92% |
| Three | 354 to 375 s | 68%, 85%, 91% |
| Six | 365 to 377 s | 97%, 99%, 100% |

- Six do not shorten the gate; its length is set by the gate, not by how fast things die.
- Six make it safe: the hero ends unhurt. That is a real reward for the whole Fellowship way and not a broken one, since the gate still takes six minutes of play. No remedy proposed.
- **No picture.** In this harness the gate drew a black screen and its clock stayed at zero when left to run by itself, with six companions and with none alike. So it is my harness, not the companions. I cannot say whether the hero can be found among seven figures.

**Ways of life page, wording only.**
- "Slipping away is 8 points likelier" now reads "Chance to slip away +8%". The same for talking.
- A tip's card said "counts as an ultimate", which means nothing to someone who has not met ultimates. It now says: "the height of this way. You may hold four such heights, elements and ways together, while the Calamity walks".
- The art guide's list for the 40 way steps carries the new words.

**Doubt.** I changed words I could not look at afterwards (no picture of the tree page this cycle). The text is the same length or a little longer; a card could now wrap to one more line on a phone.

## Cycle 123, 30 December 2026: three chance failures in the automatic test, each explained

No game code changed this cycle; only the play test.

**A third failure**, on my branch for the newest version (c2fb49a); main passed and Android built. This one was my own check from cycle 117: "carrying goods between towns loses money untrained". The log printed a gain of 20 gold. The claim was wrong, not the game: in a "year of plenty" everything costs a quarter less to buy, so even an untrained hero can gain on a piece of gear. The check now asserts only what is always true: the Trade way pays better than no way, and nothing sells for as much as the same town asks.

**The three failures in four versions, side by side.**

| Version | Where | Check | Cause | Whose fault |
|---|---|---|---|---|
| db7fcb5 | branch | first morning: tapping the map's "asked" line | something else was on top in that world | not yet known; the test now prints what it was |
| 80aa475 | main | a gate closed for someone | the test stopped at a gift choice mid-run | the test |
| c2fb49a | branch | carrying gear loses money untrained | a year of plenty makes buying cheap | my check's premise |
| 885de51 | branch | a prisoner can only be freed at the holder's seat | the check assumed the hero was elsewhere; in that world the hero stood at the seat | the check moves the hero elsewhere first and prints its figures |
| 5213cd6 | main | the save survives a reload (day 43) | unknown: the log did not say what was read back; the branch run of the same commit passed | the check now prints what it read |

**Also fixed.** The deep-gate check ("the Heart of the Gate") had the same stop-at-a-gift-choice fault as the second failure; it now answers the choice. One more helper in the gate checks (line 101, `run`) also stops at a choice; its callers read the phase on purpose in places, so I left it and note it here.

**Four full runs here, one after another: four passes.** That is evidence, not proof: each failure above showed up about once in six or seven runs.

**For the owner's earlier question ("we have been failing the smoke tests, is this bad?").** A red run has so far meant a fault in a check, not in the game, every time I have traced one. But a suite that fails by chance teaches everyone to ignore red. Each one I trace gets fixed at the cause, and the log now says more when it happens.

**Not done.** A gate with six companions (owed since cycle 114).

## Cycle 122, 30 December 2026: no more free escape once caught; another chance failure in the automatic test

**The automatic run failed on main** for the last version (80aa475); the same version passed on my branch and built for Android. A different check from last time: "A gate for someone… closing it changes that person". The log showed the test's stand-in player did not finish the gate. The test only stepped the fight itself; when a gift choice came up mid-run it stopped and called that a loss. Chance again, in the test and not the game. The test now answers those choices and, if it still fails, prints the state it ended in. Two chance failures in three versions: the test suite has more of these than I had found, and each one costs a cycle's trust in a green run.

**"Ride away" was a free exit.** Read from the code: when bandits had run the hero down, "Ride away: Your horses are fresher" appeared whenever the hero's pace beat theirs by 2%, and it always worked, at no cost. A lone hero is always faster than a band. So for the lone merchant of last cycle, being caught meant nothing, and paying, talking and slipping were choices nobody would make.

**The change** (owner, D-24: "Options should often be stat and percentage based").
- Before being caught: "Ride away" is free, as before.
- Once caught: "Outrun them: Your pace against theirs: 73% you get clear. If not, it is a fight".
- The chance comes from the two paces. Measured: a lone hero 73%, a hero with sixty soldiers on foot 32%. Slipping away for the same lone hero was 50%, talking 22 to 26%.
- A hero alone now reads "Attack: Fight them alone", not "Deploy your company".
- The play test checks all three.

**Not done.** A gate with six companions (owed since cycle 114; it keeps losing to things found on the way). I did not see the new button by picture.

**Doubts.**
- 73% to outrun against 50% to slip: outrunning is the better button for anyone alone, so slipping matters only to those with Shadow steps or a slow company. That may be fine.
- Lords: the same button now shows when a lord's party has caught the hero. Before, a slower hero got "Surrender" or the rearguard only. I did not test lords.

## Cycle 121, 30 December 2026: the merchant's road, walked for real

All automatic runs for the last version (673c428) were green, on main and on my branch. Neither log printed the new "something was waiting on top" line, so the cause of the earlier single failure is still unknown.

**What I did.** A lone hero with 100 gold walked between two towns on the real map clock, buying sacks at each end and selling at the other. Every card that came up was read on top and answered as a careful merchant would. Three worlds, fifteen journeys, about 45 days.

**What happened.**

| World | Journeys | Bandit meetings | Outcome |
|---|---|---|---|
| 1 | 3 | 0 | 100 gold became 343 |
| 2 | 6 | 1 (slipped away at 50%) | 100 became 304 |
| 3 | 6 | 3 (slip at 50%: failed, failed, worked) | lost both sacks on the first failure, health down to 12, ended with 16 gold |

- A journey takes 2 to 4 days. Meetings: 4 in 15 journeys.
- The card, word for word: "Forest Bandits. They have run you down. 1 Bandit Chief, 2 Forest Bandits, 7 Looters. They would crush you." Options: "Attack", "Pay them off: 19 gold for the road, and they take 2 of your 3 sacks", "Ride away: Your horses are fresher", "Talk your way out: Charm against 10 of them: 22%…", "Slip away in the dark: Agility: 50%…".
- A failed slip became a battle the lone hero lost: "Left for dead… Gold -7 · 2 sacks of goods taken". The new lines read correctly.
- With 100 gold the merchant could buy only 2 or 3 sacks at first, not the 4 they can carry.

**So the road is a real but bearable risk**: two worlds made money, one was ruined by a single bad roll and never recovered (too poor to buy, too hurt to fight). That feels right for trade, and the card tells the player what is at stake before they choose.

**A gap in my test.** The card also offered "Ride away: Your horses are fresher" every time. My script did not take it. If that always works when offered, a careful player loses nothing, and the risk above is overstated. Untested.

**Fixed.** A hero with no company was told "Half the company lost" and "Those of the company who could run have run". Those words now appear only when there was a company.

**Still owed.** A gate with six companions. The "Ride away" option: when is it offered and does it ever fail.

## Cycle 120, 30 December 2026: sacks can be lost on the road; one automatic run failed

**An automatic run failed** for the last version on my branch (the same version passed on main and built for Android). Two checks about the first morning failed together: tapping the "someone asked" line on the map did not open the gate. The log showed why: something else was waiting on top in that world, and the game rightly ignores the map while it is. That is chance in the world the test drew, not a fault in the game. The test now clears whatever is on top before tapping, and prints what it was, so the next time it happens I learn what it is. I have not reproduced it here.

**The stall from last cycle is explained.** It was my script. A road ambush left a battle waiting; my script cleared the meeting but never fought the battle, so every later purchase was refused. In four reruns, three ended with a battle pending. So the road does force fights on a lone merchant, which is the real finding: one run counted 68 road meetings in a year.

**Built.**
- Bandits who are paid off take half the sacks, rounded up. The card says so before the choice: "15 gold for the road, and they take 2 of your 4 sacks".
- Whoever beats the hero on the road takes every sack. The result line says how many.
- The pack lists what is carried: "Trade goods: 3 sacks of ironware. Sell them in a town's market."
- Checked in the play test by figures. Not seen by picture this cycle.

**Not done.** Playing the merchant's road for real, card by card (meetings, percents, costs). A gate with six companions.

**Doubts.**
- A merchant alone is prey. That may be right (hire guards, take the Shadow or Command steps, travel with companions), but nothing tells the player so.
- Paying off costs gold and half the goods; slipping away costs nothing. With Shadow steps a merchant may never pay. Untested.

## Cycle 119, 30 December 2026: trade goods by the sack

No new word from the owner. I built the proposal from cycle 118 on my own authority, because the Trade way the owner asked for (D-31: "a merchant need[s] their own paths… some are for trading") had nothing to reward. It is small and easy to remove.

**What a player sees.** Every town's market has a new block, "Trade goods".
- "Buy a sack of books · 48 gold · 6 left this season. Made here, so cheap here."
- For each kind carried: "Sell 3 sacks of ironware · 63 gold each · From Cinder Row, bought at 40. 23 gain a sack".
- The heading shows "carrying 3 of 4 sacks".

**The rules.**
- Seven goods, one per town trade: ironware, cloth, charms, grain, herbs, salt, books. 24 to 48 gold a sack.
- A town sells six sacks of its own good a season.
- Every other town buys it for more, and more still the farther it has come (about a third more from a near town, up to double from across the island).
- A town buys its own good back for less than it sells it. Nothing can be made on the spot. The play test checks this in every world, with and without the Trade way.
- The hero carries 4 sacks, plus 2 for each companion and 1 for every ten soldiers.
- Skill points: one for every 120 gold of trade profit, up to 6. (Before: one for every 8 things sold, up to 4.) Fighting's share drops from 30 to 28 so the total is unchanged.

**Measured: a merchant's 120 days by simulation** (the game's own buy and sell actions; road meetings skipped).

| Who | Profit in the year | Skill points at the end |
|---|---|---|
| No Trade steps | about 1,180 gold | 11 |
| Spending points on Trade as they come (two worlds) | 2,400 and 2,900 | 12 and 11 |

For scale: a new life starts with 100 gold and a company of 40 costs about 200 a week.

**Seen by picture.** The market block with one sack to buy and three foreign sacks to sell.

**Not done.**
- Bandits do not take sacks when they win or are paid off.
- No pictures for the goods; seven slots listed for the art worker.
- The carried sacks show only in a town's market, not in the pack.

**Doubts.**
- One simulated run stopped trading after its first season (profit flat at 468, one road meeting). Two later runs with the same script did not. I do not know the cause. It may be my script; it may be a state the game can reach.
- The simulation skips the road. Twenty road meetings in a year for a lone walker carrying goods is the real risk, and it is unmeasured.
- 1,200 gold a year untrained may be too easy next to quests. I have no figure for what a year of quests pays.

## Cycle 118, 30 December 2026: the merchant's year, simulated: no trade to be had

All automatic runs for the last version (697b567) were green. No game code changed this cycle.

**What I ran.** A merchant's first 120 days (four seasons) by script: go round the towns, buy any town good that another town pays more for than it costs here, carry it there, sell, and spend every skill point on the Trade way. This used the game's own price and stock functions, not button presses, and travel skipped road encounters, so it measures the economy, not the danger.

**Result, in two worlds.** Zero purchases in both. There was never a good worth carrying.
- Why: a town pays dear for one kind of thing only, and that kind is made cheap in one kind of town only (weapons: made by smiths, dear in loom towns; armour: made in loom towns, dear in charm and salt towns; trinkets: made in charm towns, dear in grain towns). A world has four towns drawn from seven trades. Both worlds I drew had no matching pair.
- With four Trade steps a crossbow cost 64 where it is made and fetched 52 anywhere else.
- Skill points after the year: 5 and 6 to 9 across runs, all from the starting three and rank. None from trade, since nothing was sold.

**So: last cycle's loop is real only in lucky worlds. The Trade way still has almost nothing to stand on.** I said last cycle it "pays only for someone on the Trade way, and modestly"; in most worlds it does not pay at all.

**What a merchant life needs (proposal, not built).** Goods by the sack, separate from gear:
- each town trade makes one (smith: ironware; loom: cloth; charm: charms; grain: grain; herb: herbs; salt: salt; book: books), sold cheap at its source, a set number of sacks a season;
- every other town buys it, paying more the farther it has come;
- the hero carries a limited number of sacks (more with a company or a caravan step on the Trade way);
- skill points for trade come from profit made, not pieces sold.
This is a new small system: a market section in each town, two actions, one new kind of thing in the pack. I would build it next unless the owner says otherwise; the Trade way they asked for cannot work without something like it.

**Crown, by reading the code: how a player comes to hold land.**
- Raise a banner: 300 gold, if a free region exists. Possible in a first year.
- Claim another free region: about 200 gold and up, by tier.
- Take a faction by challenging its leader and winning.
- Capture a town or castle by siege, which raises a new banner if the hero has none.
- At fame above 250 a following forms and takes a free region.
A first land costs 300 gold and pays 18 a season, so it earns its cost back in about four years. With the whole Crown way, two years. Land is a title, not an income. That is the question already open with the owner.

**Dropped from the owed list.** The ways named on the Character page: the tree page already shows them, and it kept slipping behind things that matter more.

**Still owed.** A gate with six companions.

## Cycle 117, 30 December 2026: a merchant had nothing to trade; now there is a small loop

All automatic runs for the last version (4a0f9f6) were green.

**The question.** D-31 gave the merchant a branch ("some are for trading for example"). Is there any trading in the game for it to reward?

**What I found, by reading the code and printing prices.** No. Towns already charge different prices to buy (a smith town sells weapons a fifth cheaper, a loom town charges a fifth more for them), but every town paid the same flat half of an item's worth when the player sold. Carrying goods from one town to another always lost money. The only "trade" was selling loot from fights, so the Trade way rewarded fighters.

**The change.** A town now pays more for what it has to bring in (40% more) and less for what it makes itself (20% less). The pack's Sell button shows the real price and says "dear here" or "cheap here". Nothing can be sold for as much as the same town asks for it, so buying and selling on the spot can never make gold.

**What that gives, measured on a 200-gold piece.**

| Who | Buy where it is made | Sell where it is dear | Per trip |
|---|---|---|---|
| No Trade steps | 160 | 140 | loses 20 |
| Two Trade steps | 150 | 161 | gains 11 |
| The whole Trade way | 102 | 138 | gains 36 |

So carrying goods pays only for someone on the Trade way, and modestly. The play test checks both rules in every world it makes.

**Not done.** I did not play the merchant's year. So I still cannot say how many skill points a life without fighting earns; by the formula, at most 3 to start, 4 from goods sold, 3 from bonds, 6 from quests and whatever rank gives. That looks thin. How a player comes to hold land (the Crown question), a gate with six companions, and the ways named on the Character page are also still owed.

**Doubts.**
- The world I measured had four towns and no loom town, so not every good has both a cheap and a dear town in every world.
- Shops hold few pieces and restock by the season. A merchant's year may be a handful of trips. If so the loop is real but small, and a proper trade good (grain, salt, cloth by the sack) would be the next step. That is a design decision for the owner.
- 36 gold a trip against a company's wages of hundreds a week: trade will not fund an army.

## Cycle 116, 30 December 2026: the map is ready for painted ground; the gifts measured

All automatic runs for the last version (90547fa) were green.

**D-32, the owner: "The map needs to be revised… more in tune with it (chat gpt for the artwork)".**
- The map's ground now uses a painted texture for each kind of country when one exists (`map/ground-wood.jpg` and the five others), tiled, with the code's shading showing through a little. With no file, the map is as before.
- Tested with a plain test colour for two kinds: it appeared on those kinds of country and nowhere else. Test files removed; nothing of the test is committed.
- Not done: the sea, tree and field stamps, roads, the frame. Not judged: how a real painted texture looks, since none exists yet.

**A mistake of mine corrected.** In cycles 112 and 113 I wrote that a new picture shows as soon as the file is dropped in. It does not: the art list must be rebuilt (`node tools/art-manifest.js`), as for every other picture. The art guide now says so.

**The enemy lord, compared fairly** (same world, alternating, a last-rank lord and five guards against a hero of 700 and 40 soldiers; two worlds, six battles each way).
- With the half lift: five wins and one loss; soldiers lost 2, 3, 3, 12, 19 and all 40.
- With no lift: six wins; soldiers lost 1, 3, 3, 3, 5, 16.
- Kept at half. Such a lord is dangerous and sometimes wins, which suits the last rank, but is not a certain massacre. The owner may want it otherwise; asked.

**The ways' gifts, measured in the running game.**

| Gift | Without | With the first step | With the whole way |
|---|---|---|---|
| Selling a 200-gold ring (Trade) | 100 | 115 | 180 |
| Slipping away from six raiders (Shadow) | 50% | 58% | 90% (the ceiling) |
| Talking down the same raiders | 23% | 31% (Trade's Silver tongue) | 41% (Shadow) |
| One land's income a season (Crown) | 18 | 20 | 38 |

No double payment on guild sales.

**Not done.** A gate with six companions. The ways named on the Character page.

**Doubts.**
- Land: even the whole Crown way makes one land pay 38 gold a season. The purse question raised in cycle 100 stands; Crown does not answer it.
- Slipping at 90% makes a full Shadow nearly uncatchable by small bands. That may be the point of the way.

## Cycle 115, 30 December 2026: the enemy's one-man army, six companions, battle length

All automatic runs for the last version (2567635) were green.

**An enemy lord against the player's soldiers.** Last cycle's change applied to both sides. I put a lone enemy lord (with five guards) against a hero of 700 and 40 soldiers.
- Lord of 750 or 2,050 power: the player won all four battles, losing 0 to 8 soldiers.
- Lord of 5,650 power, full lift: the player lost both battles; all 40 soldiers down in 46 seconds, the lord at about two-thirds health.
- Decision: the enemy side now gets half the lift. The owner asked for the player's one-man army (D-28); nothing said an enemy lord should erase a company alone.
- After that change, in three fresh worlds (two battles each): one world lost all 40 in 16 seconds with the lord untouched; two worlds won, losing 1 to 25. The worlds differ in the lord's kind and the soldiers' kind, so I cannot say what the half lift changed. A fair comparison needs the same world twice. Owed.

**Six companions.** With the whole Fellowship way, a party of six: the battle plan shows all seven heroes and the plan buttons stay reachable (names crowd each other on the left). The Bonds page said "6 of 3"; it now shows the real limit. Not looked at: a gate with six.

**Battle length** (owed since cycle 111). Twenty against twenty raiders: 27 to 30 seconds at the longer pace, 24 to 25 without it. About four seconds longer. "Slightly longer", as the owner asked (D-26), but only slightly.

**Added to the play test.** The fade of the crowd rules: none at power 200, a third at 700, two thirds at 2,000, full at 5,500; half for the other side.

**Not done.** Figures for selling, land income and the slip and talk gifts. The ways named on the Character page.

**Doubts.**
- A last-rank enemy lord may still wipe a company. If the owner wants that (a world where the strongest people are armies), the half lift should go back to full; if not, it may need to be less than half.
- Four seconds on a 25-second battle may be less than the owner meant by "slightly longer".

## Cycle 114, 30 December 2026: the one-man army was impossible; now it is not

All automatic runs for the last version (1c388de) were green.

**What I set out to test.** The owner, D-31: "the commander branches for example, can rival the power of a player that focuses on becoming a one man army". And D-28: "the more powerful the hero, the less their nerfed (this way late game if the player wants and built their character this way, they can be a 1 man army".

**What I found.** A lone hero could not win a field battle at any power. Two older rules, separate from the nerf I eased in cycle 111, kept every hero mortal in a crowd:
- a hero's blow could remove at most 55% of a soldier's health, so every soldier took two blows however strong the hero;
- a soldier's blow always removed a share of the hero's health, however much health the hero had.
Measured before the change: a hero of 5,700 power, alone, fell to 28 raiders in 15 seconds. My cycle 111 report said D-28 was done. It was only half done.

**The change.** Both rules now fade on the same curve as the nerf: in full below the second rank, gone at the last rank.

**Measured after (a bare hero: no gear, skills or tree; raiders of the third tier).**

| Who | Against 20 raiders | Against 60 raiders |
|---|---|---|
| Lone hero, power 740 | falls in 10 s | falls in 9 s |
| Lone hero, power 2,050 | wins with 8% health left (28 raiders) | falls in 21 s |
| Lone hero, power 3,600 | wins, 88% left | wins in 40 s, 39% left |
| Lone hero, power 5,700 | wins, 93% left | wins in 37 s, 64% left |
| Hero of 700 with the whole Command way and 70 soldiers | not run | wins in about 36 s, 3 soldiers lost (three runs) |
| Hero of 700 with 37 soldiers, no Command | not run | loses (two runs) |

So the commander does rival the one-man army, and gets there far earlier in a life; the lone hero needs the last two ranks.

**Also this cycle.**
- A fourth, fifth and sixth companion can now also join through kin and events, not only by invitation.
- On the "Ways of life" wheel the battle loadout section is replaced by one line, since nothing there is chosen before a battle.
- Paymaster measured: a company's weekly wage fell from 420 to 378.

**Not done.** Pictures of a four-to-six companion party in a battle and a gate (the strip may overflow). Land income, selling and the slip and talk chances with their gifts, by figures. Battle length at the longer pace. A line on the Character page naming the ways taken.

**Doubts.**
- An enemy lord of the last rank now cuts through the player's soldiers one blow each. Symmetric, but I have not watched it.
- One run per cell in the lone-hero table. The direction is clear; the exact thresholds are not.
- My first runs this cycle were wrong: leftover test bands joined each later battle, so foes numbered up to 100. I found it from the printed counts and reran everything cleanly.

## Cycle 113, 30 December 2026: five ways of life on the skill tree

All automatic runs for the last version (f5a38fd) were green. The owner had not answered whether the five branches are right, so I built the five I proposed; they are data and can be renamed or swapped.

**D-31, the owner:** "Different playstyles mean that a commander, or a merchant need their own paths. This way the commander branches for example, can rival the power of a player that focuses on becoming a one man army. (no need for synergies)… 4 ultimates are still the limit, but not all skills in these branches are for battle, some are for trading for example. If a player divides all their skill points equally through all the branches, by the time they reach the calamity they have all the mid tier skill options, but no ultimates… A player that does the original plan of unlocking 4 ultimates, should still be able to get most minor skills or some mid tier".

**What a player sees.** The skills page has two buttons at the top: "Elements" (the wheel as before) and "Ways of life", a second wheel of five branches. Each has eight steps, all lasting gifts, none a battle skill, none with a synergy. The star at each tip counts toward the four ultimates.

| Way | What its steps give | The tip |
|---|---|---|
| Command | bigger company, stronger soldiers, cheaper wages, morale | Grand Marshal: 20 more in the company, soldiers 15% stronger and tougher |
| Trade | buy cheaper, sell dearer, cheaper wages, a better talking chance | Merchant Prince: buy 15% cheaper, sell 40% dearer, wages 15% less |
| Shadow | likelier to slip away and to talk out, critical hits, speed | Unseen: slipping 25 points likelier, talking 10, critical hits +12% |
| Crown | land pays more, morale, bigger company, tougher soldiers | Sovereign: land pays 60% more, 12 more in the company |
| Fellowship | a fourth, fifth and sixth companion, morale, health | Sworn Company: a sixth companion, health and attack +10% |

**Costs, for every branch old and new.** Steps along the spine cost 1, 1, 1, 2, 3; the two side steps 1 each; the tip 5. (Before: 1, 1, 2, 2, 3; sides 2; tip 5.)
- An even split: the first four spine steps and one side step in all thirteen branches cost 78 of about 84 points. No ultimate is reachable.
- Four ultimates: 52 points. The first two steps of the other nine branches: 18. Fourteen are left.
- The play test now checks both sums, so a later change of costs cannot quietly break the owner's rules.

**Where points come from.** Fighting used to give up to 40; now 30, and up to 10 come from goods sold (4), land held as a ruler (3) and close bonds (3). The total is unchanged.

**Checked.** By picture: both wheels at phone-landscape and tall sizes, and the card for a tip. In the running game: taking "Sharp eye" dropped a 100-gold sword to 94; "Open hand" raises the party limit; four way-tips seal a fifth. Full play test passes.

**Not checked.** I did not play a life as a merchant or commander; the numbers are a first guess. Whether a Grand Marshal's company "rivals" a one-man army is untested. Wages, land income and the slip and talk chances are wired but only price and party size were exercised.

**Doubts.**
- Two places still assume three companions (kin joining on day one, and one event); a fourth companion comes only by invitation.
- An existing life keeps its steps and gets points back from the cheaper costs.
- 104 steps is a lot to read on a phone. The two wheels keep each page to 64 and 40.
- The 40 new steps have no pictures; slots are listed for the art worker.

## Cycle 112, 30 December 2026: pictures on the skill tree, and what the map needs

All automatic runs for the last version (5f29794) were green.

**D-30, the owner: "The skill tree looks good, but there should be unique icons made by artwork from chat gpt on them."**
- What I found: the art worker had already drawn a picture for every skill (108 files), and all 48 skills in the tree have one. The tree did not use them; each step showed a star, a diamond mark or a plus.
- Now: the 24 skill steps show their picture, cut to a circle inside the node. A step you have taken shows the skill you chose; one you have not shows the first of the two on offer, dimmed. Seen by picture.
- Still plain: the 40 steps that give a boon instead of a skill ("Hot blood: Attack +6%"). They have new slots, `tree/<element>.<step>.png`, listed for the art worker in `ART.md` with name and effect. Drop a file in and it shows; no code needed.

**D-32, the owner: "The map needs to be revised… more in tune with it (chat gpt for the artwork)".**
- What is there: places and parties are already pictures. The ground is painted by code in flat colours, with triangles for trees and hatching for fields.
- Written for the art worker in `ART.md`: tiling ground textures per kind of country, stamp sheets for trees, peaks and fields, a road strip, an optional paper edge, and one question back (textures or one painting; the island's shape comes from a seed, so one fixed painting cannot be used as it is).
- No code yet. I add the code for each slot when its first picture arrives, with today's painting as the fallback.

**Not done.** The five playstyle branches as data (D-31, step one): put off so that this cycle's change stayed small and checked. Timing a battle at the longer pace.

**Doubts.**
- On a phone the nodes are 28 to 48 pixels. The pictures read as shapes and colour at that size, not as detail. Zoom is where they pay.
- An untaken skill step shows the first of two skills; a player might take that for the only one. The card beside the tree lists both.

## Cycle 111, 30 December 2026: the nerf eases with power, talking down bandits, and a first plan for the branches

All automatic runs for the last version (1bd7f2d) were green.

**D-28, the owner: "the hero scale down stays but the nerfs diminish with stats, meaning the more powerful the hero, the less their nerfed (this way late game if the player wants and built their character this way, they can be a 1 man army."**
- Before: on the field, power above 120 counted for seven tenths, so the cut grew with power and never stopped.
- Now: the share that counts rises with power from the second rank to the last.

| Power | Share of full strength on the field |
|---|---|
| 80 (a new life) | 100% |
| 250 (second rank) | 84% |
| 700 | 83% |
| 2,000 | 91% |
| 5,500 (last rank) and above | 100% |

It applies to the hero and companions alike, each by their own power. Gates and duels were never cut and still are not. Not tested in a battle: I have not watched a 5,500 hero fight forty alone.

**D-29, the owner: "even in the first year you should have a percentage probably to talk your way out of it, but it's correlated to your stats, so it should be hard to do."**
- Lords could already be talked to (charm against their wit). Bandits could not: nobody to talk to.
- Now a band with no lord offers "Talk your way out: Charm against 8 of them: 25% they let you walk. If not, it is a fight". The chance comes from charm and falls as the band grows. A new life sees about one in four; a hero with charm 100 against the same eight would see about 43%.

**D-31, read only, nothing built. The tree today.**
- Eight elements. Each branch has eight steps costing 1, 1, 2, 2, 3 along the spine, 2 and 2 for the two side steps, and 5 for the ultimate: 18 for a whole branch, 14 for the straight road to its ultimate. The whole tree costs 144.
- Points by the calamity: 3 to start, 4 a rank, up to 40 from battles won (one per two), 10 from the Tower, 8 from gates, 6 from jobs. At most about 83, all from fighting and jobs.

**A first proposal for the owner to correct.**
- Five playstyle branches beside the eight elements, same shape, so the page stays one tree: **Command** (company size, soldiers' strength, morale, orders), **Trade** (prices, wages, caravans, income), **Shadow** (the stated chances to slip, rob and talk; blows against leaders), **Crown** (what land pays, edicts, garrisons), **Fellowship** (party size, bonds, companions' strength). Thirteen branches.
- Costs, to meet the two rules with about 84 points: spine 1, 1, 1, 2, 3, side steps 1 and 1, ultimate 5. Then:
  - Split evenly: everything up to and including the greater skill and both side steps costs 6 a branch, 78 for thirteen. Six points are left; an ultimate needs 8 more in its branch. So all the mid tier and no ultimate.
  - Four ultimates: 13 each, 52. Thirty-two are left: the first two steps of the other nine branches cost 18, and 14 remain for some mid tier.
- Points must also come from the new ways of playing, or a merchant never earns them: one per so much profit, per land held a season, per companion's bond reached. The total by the calamity stays near 84; only where it comes from widens.
- The four-ultimate limit stays as it is and covers all thirteen branches.

**Not done.** Timing a battle before and after the longer pace (D-26). D-30 and D-32 slot lists for the art worker.

## Cycle 110, 30 December 2026: the owner answers, and bandits on day three

Both automatic runs for the last version (d93c561) were green.

**The owner spoke.** Five answers to my open questions and three new objectives. All eight are in `DIRECTIONS.md` in the owner's words (D-25 to D-32).

**Done at once, the three that were one small change each.**
- **D-25, "edit everything should only available in the god mode".** The button is gone from a person's page while a life is being played, and the action refuses if called anyway. It remains when watching.
- **D-26, "battles should be slightly longer".** One number: blows in field battles land at 82% of what they did, so a fight runs roughly a fifth longer. Duels and wall fights are untouched. Not timed yet.
- **D-27, "random origin should be an option, not necessarily a must".** The creation page has a first choice, "Let chance decide: a random origin. Tap again for another".

**Not yet done.** D-28 (the hero's scale-down easing with their stats), D-29 (a hard, stat-based chance to talk your way out even in a first year), D-30 (a mapped icon slot for every skill, for the art worker), D-31 (playstyle branches in the skill tree with the owner's cost rules), D-32 (the map's look). D-31 is the large one.

**Before the owner wrote, this cycle's own work: bandits.**
- A lone new hero run down by bandits was offered "Attack", "Pay them off, 15 gold for the road", and either "Ride away" or "Leave a rearguard and run: some of your people will not come back". With no people, the rearguard cost nothing and always worked.
- The stat-based ways out the owner asked for earlier (talk, slip, confess) existed only against lords.
- Now: bandits can be slipped on an agility chance, stated on the button ("Agility: 50% you get clear. If not, they are on you"), and a hero with no troops is not offered a rearguard.
- Tried: slipping worked once and failed once (the failure opens the battle); paying took 15 gold. A new check covers the card.

**Doubts.**
- What a lone hero loses when the bandits win was not measured.
- Bandits still cannot be talked to; D-29 asks for that, and it is next.
- The longer battles are untimed.

## Cycle 109, 30 December 2026: the pace of the clock, and camping in the wild

All automatic runs for the last version (6fc586b) were green. No game code changed this cycle.

**Why.** Last cycle two seasons went by in 45 seconds and I did not know the true pace or what camping away from home does.

**The pace** (camped at home, 20 real seconds at each speed, read from the date in the top bar):

| Speed | Game days in 20 s | One game day | One season (30 days) | One year |
|---|---|---|---|---|
| ×1 | 8.5 | about 2.4 s | about 72 s | under 5 minutes |
| ×2 | 16.5 | about 1.2 s | about 36 s | about 2.5 minutes |
| ×4 | 34 | about 0.6 s | about 18 s | about 72 s |

The date ("Spring 813 day 9, evening") stays in sight in the top bar while camped. I saw no line or sound marking a new season.

**Food at home.** One person eats a quarter of a unit a day: 12 fell to 5.75 by day 26, then rose to 14 at the turn of the season. I did not find what refilled it.

**Events at home.** None in the first 26 days; three cards in the next 34 (a favour asked at midnight, a talking sword in a pawnshop). Each is a card with choices and a result that names what changed.

**Camping in open country** (a new life placed between home and the farthest town, two runs):
- Run one: within about three days a card: "Forest Bandits. They have run you down. 1 Bandit Chief, 8 Looters. They would crush you." So danger arrives as a card that names the odds, not as a fight with no warning. I did not answer it.
- Run two: no bandits; one friendly card in two and a half seasons, and food read 12 at the start and the end. I cannot explain that figure and do not trust it.

**What this says.**
- A year at ×1 is under five minutes of watching. The hero starts at 15. For a game called The Watcher that may be exactly the intent; for a player living one life it means Wait is a strong button, and the wild is where it bites.
- Nothing here is broken that I can name with certainty, so nothing was changed.

**Not done.** What "clock running, camp broken" looks like on the map after a card (item 3 of my list). The second wild run's food figure.

## Cycle 108, 30 December 2026: letting time run

**A run failed on my branch** for the last version (journal only; the same files passed on main). The check: a stand-in plays a gate and must reach level 4 and open every chest before the lord falls. On a slow machine it can miss a far chest. This is the fifth check of the game's own test found to depend on chance. It now asks for level 3 and one chest opened, and prints its figures when it fails.

**Why.** I had not read what a newcomer meets when they stop acting and let the clock run.

**What Wait and play do.**
- "Wait" makes camp: the button becomes "Break camp", the play button becomes a pause sign, and time passes while you watch. Nothing is spent by pressing it.
- The third button cycles speed: ×1, ×2, ×4.
- Pressing play while standing in a place says "Tap the map to choose where to ride".

**Forty-five seconds camped at ×4** (one new life, first choice on every card):
- About two seasons passed.
- Two events arrived, each a card with choices and a result that names what changed: "Three contracts" (Strength +3 · Gold +160 · Karma −3) and "Alms" (Gold −80 · Karma +12 · Bond +15).
- No fight arrived. Food went from 12 to 15.5, gold from 100 to 180, health stayed full.
- After each card the clock was running again but camp was broken; I had to press Wait again.

**What this says.** Letting time run is safe and quiet for a new life at home: nothing hunts you, food does not run out. Two seasons in 45 seconds is fast; a newcomer who presses Wait and looks away loses half a year. I do not know if that is intended.

**Fixed.** The alms card read "She does not ask. She just stand there". It now reads "No asking. Only standing there, holding the bowl, being patient at you", right for he, she and they.

**Doubts.**
- One life, one place (home). On the road or in hostile country camping may be very different; not tried.
- I did not take the measure of ×1: at that speed the same stretch would be about a season in three minutes, by proportion only.
- My script printed "day 66" from a counter I did not verify; the seasons figure (tick 4 to 6) is the one I trust.

## Cycle 107, 30 December 2026: a correction: sparring is already in the ring

All automatic runs for the last version (b2f06d0) were green except one still running when I looked.

**I told the owner something untrue last cycle.** I said sparring still opens the old card fight. It does not. Every single fight, sparring included, is sent to the ring when the page is drawn. My script pressed buttons of the old card, which still exists unseen under the ring, and I read its text as the screen. This is the same mistake as cycle 93 (pressing map buttons under the gate), made again.

**What sparring is** (two new lives, kin, by picture this time):
- The ring opens with the person's name and how they fight: "Liora. Keeps away and strikes where you are standing. Do not stand still."
- Losing: "Beaten. Liora Ryu helps you up and tells you, in detail, what you did wrong. Health low." Health 20 of 100, the person alive, still kin, bond unchanged.
- I did not get a win by picture: the stand-in lost one bout at 85 seconds and my other run stood still on purpose.

**Every caller of the old fight function** (`startB`): sparring, Tower floors, gate rooms, the tribulation, fights from scenes, the usurper's challenge, a strike on a host, the calamity, the gods. All of them pass through the same door, which opens the ring for one against one and the battlefield otherwise. I found no place where a player meets the old card.

**Changed.** Nothing in the game. The cycle 106 entry and the handoff note are corrected.

**Lesson, written down again.** Read the screen from a picture or from what is on top, never from buttons found anywhere in the page.

## Cycle 106, 30 December 2026: a first companion, sparring, and "Edit everything"

All automatic runs for the last version (c65c551) were green.

**Why.** Last cycle left open whether a new life can have a companion on day 1, and what Help and Spar give back.

**A first companion** (three worlds):
- An invitation needs a bond of 40, a party of fewer than three, and someone who leads no faction. Each refusal has its own line.
- Every new life starts with three kin nearby at bond 56 to 70, power 73 to 178. In all three worlds the first one asked joined at once: "Mirae Graves shoulders a pack. 'Where are we going?' Joined your party."
- Strangers start at bond 0. Help gives +18 (for 30 gold), a good talk +8, a spar +12, so a stranger is about three actions from joining, one day's worth.
So a companion on day 1 is easy and the game says what happened at every step.

**Help.** "You solve a problem Gwen Ashdown was too proud to mention. Bond +18 · Owes you 1 · Karma +4."

**Spar.** *Corrected in cycle 107: what I wrote here was wrong.* Sparring opens the ring, as the owner asked. My script pressed the buttons of the old card, which sits unseen underneath the ring, and I took its text for what the player sees. The results are real: "A good bout. Strength +4 · Bond +12", or "helps you up and tells you, in detail, what you did wrong".

**"Edit everything".** It is on every person's page while playing a life, beside "Follow", and opens a form of number boxes and sliders for that person. I did not press save. For the Watcher this is the point of the game; for a player living one life it is a rewrite of anyone, one tap from every page. Whether it should show while playing a life is the owner's call.

**Fixed.** The greyed "Give a gift" now says "You carry none".

**Doubts.**
- Three worlds, the first kin asked each time. I did not try a stranger to the end.
- I read the edit form's code only as far as its fields.

## Cycle 105, 30 December 2026: a person's page

Both automatic runs for the last version (a6c73eb, journal only) were green.

**Why.** People are a large part of the first hour and I had not read their page as a newcomer on a phone held sideways.

**What I found** (a new life, day 1, the nearest person, 800 by 360):
- The page is rich and well written: who they are, a line of their story, "You do not know him well enough to have heard more. Ask about his life when you are closer", the people in their life, what they want, "Feels 0 toward you".
- The things you can do (Talk, Help for 30 gold, Give a gift, Spar, Invite to party, Ask to learn) start 764 points down, more than two screens of scrolling.
- Talk opens a card with the person's line and four ways to answer. A wrong answer says what it cost: "Bond with Jaeho Kwon −7".
- Invite to party, refused, says why: "Jaeho is not ready to follow someone he would have to carry".
- Give a gift is greyed with no reason when the bag holds no gift.

**Fixed.** On a short screen the person's page now keeps a row in sight at the bottom: "Talk", "Invite to party", and "Give a gift" when you carry one. A tall phone does not get the row; the buttons there are reached as before.

**Doubts and not done.**
- Whether anyone can be persuaded to join on day 1 is not answered. The nearest person was rank S and refused; I did not try others or read what the invitation needs.
- Help and Spar were not pressed.
- The greyed gift button still does not say "you carry no gift".
- "Edit everything" sits beside "Follow" on every person's page. It looks like a maker's tool left in the player's view; I have not checked what it does or whether it is meant to be there.

## Cycle 104, 30 December 2026: the first duel, with figures for the owner

All automatic runs for the last version (bf55ef7) were green. No game code changed this cycle.

**Why.** Last cycle a beginner who only held the right distance fell twelve times of twelve. Before putting the question to the owner I wanted the fairest test player and a view of what power does.

**Measured** (new lives, one world each run):

| Where | How the hero plays | Power | Outcome | Time | Foe's health left |
|---|---|---|---|---|---|
| Tower floor 1 | holds the band, walks away from the red 0.35 s after it appears | about 80 | fell 3 of 3 | 16 to 21 s | 39% to 52% |
| Pit | the same | about 80 | fell 3 of 3 | 16 to 22 s | 19% to 59% |
| Tower floor 1 | holds the band, never steps away | about 120 | won 2 of 3 | 22 to 25 s | hero left with 1 and 12 health; the loss left the foe at 4% |
| Tower floor 1 | holds the band and walks away from the red | about 126 | won 1 of 1 | 23 s | hero left with 51 of 209 |

**What this says.**
- Power matters a great deal. Half again the power turns certain defeat into a narrow win for the same clumsy play.
- At even power, which is what the Tower's card offers a new life ("78 against your 77"), only near-perfect play wins. Every imperfect player I could script fell, eighteen fights of eighteen over two cycles.
- So "even power" on the card does not mean an even fight. It means a fight a practised hand wins and a learner loses.

**Seen in two pictures.** The foe's first red lane is already on the ground a third of a second into the fight, pointing at the hero, while the first hint is still on screen.

**Recommendation for the owner, not acted on.** Keep the ring as sharp as it is in general; it is the one place where skill alone decides. But make a life's first floor and first pit fight gentler, the way the first gate already is (the first gate runs at 0.8 strength). The smallest change: the Tower's floor 1 guardian and the pit's fighter at about 0.7 of the hero's power for a first-rank hero, and no attack in the first two seconds of any duel. Both are one number each.

**Doubts.**
- My dodging player walks straight away from the foe, which does not leave a lane pointed along that line. A person would step sideways. So the first two rows are harsher than a person who has understood the hint.
- One to three runs per row.
- The slip is still unseen: my script's signal fires at the very start of the fight for a reason I have not found, and the pictures show no "slips" word. Dropped; the code says it is drawn.

## Cycle 103, 30 December 2026: the first duel is unforgiving

All automatic runs for the last version (a262ae6) were green.

**Why.** Last cycle showed the two ends: a hero who stands still or rushes in falls in under 22 seconds, and a practised one wins unhurt. The middle, where a real beginner sits, was missing.

**Measured** (new lives, three worlds each):

| Where | How the hero plays | Outcome | Time | Foe's health left |
|---|---|---|---|---|
| Tower floor 1 | holds the bright band, never steps off an attack | fell 3 of 3 | 16 s | about 60% |
| Pit | the same | fell 3 of 3 | 20 to 22 s | 11% to 30% |
| Tower floor 1 | plays well one second in three | fell 3 of 3 | 26 to 38 s | 52% to 78% |
| Pit | the same | fell 3 of 3 | 33 to 35 s | about 60% |

Twelve of twelve fell. A beginner who does exactly what the one hint says ("Stand where the ring is bright and your blows land in full") loses every time, and in the Tower loses with the foe barely past half. The hero has about 155 health and it is gone in 16 to 20 seconds of standing in the right place.

**What the screen shows.** The foe's coming blow is drawn: a red lane or shape on the ground before it lands. So the knowledge that wins (step off the red, strike after) is visible, but nothing says it.

**Fixed, the small certain part.** Six seconds into a duel, in a life's first three duels, the line now reads: "Red on the ground is their blow coming. Step off it, then strike while they recover."

**Not changed, and for the owner.** The numbers. A first duel that ends a learner in 16 seconds may be right (a fall costs only health, and the fight is short enough to retry) or may be too sharp for floor 1, where the card says "power 78 against your 77" and suggests an even fight. Options if it is too sharp: floor 1 and the pit hit a first-rank hero less hard, or the hero's health in the ring is larger. One number either way.

**Doubts.**
- My middling players are scripts. "Holds the band and never steps away" is a harsher beginner than most people.
- The slip: my picture caught the frame, but the word "slips" was not in it. Still unseen.
- The new hint may be covered by the foe's own attack line if that speaks at the same moment.

## Cycle 102, 30 December 2026: falling in the ring, and a careless player

All automatic runs for the last version (db738bd) were green.

**Why.** Last cycle left three things unmeasured in the pit and on the Tower's first floor: what a fall costs, how a careless player fares, and whether a slipped blow is shown.

**A fall.**
- Pit: "Carried out of the pit. Sand in your mouth and a healer saying something about ribs. Health low." Health 12, gold and fame untouched, the hero lives.
- Tower: "Thrown from the Tower. You wake at the foot of the Tower. It will let you try again. Loot lost." Health 5, gold, fame and floor count untouched, the hero lives.
Both are cheap and kind. That is right for a first hour.

**A careless player** (one new life each):

| Where | How | Outcome | Time | Foe's health left |
|---|---|---|---|---|
| Pit | never moves | fell | 22 s | all of it |
| Pit | walks straight at the foe | fell | 19 s | 270 of 392 |
| Tower floor 1 | walks straight at the foe | fell | 13 s | 416 of 524 |
| Tower floor 1 | never moves | fell | 16 s | all of it |

Against that, the practised stand-in won every one of five fights without losing health. So these fights are all skill: the band of distance and stepping out of the foe's attack decide everything, and the power figures on the Tower's card ("78 against your 77") say little about the outcome. A real beginner sits between my two extremes; I cannot say where from here.

**A slip.** My script watched the wrong counter and caught none. From the code: a slipped blow moves the foe sideways and floats the word "slips" in pale blue over it. Not seen by picture.

**Fixed.** The Tower's fall card said "Loot lost" with nothing lost and did not mention health 5. It now says "Health low · Your best is still floor N". The gate's fall card says "Health low · Loot lost".

**Doubts.**
- One run per row. The direction is clear (all four fell fast); the times are not exact.
- Whether a first duel should forgive more than this is a judgement I would want a human hand for. The first line of help ("Stand where the ring is bright and your blows land in full") is there, and a fall costs almost nothing, so I left the numbers alone.

## Cycle 101, 30 December 2026: the Tower's first floor and the arena's pit

All automatic runs for the last version (b2c72be) were green.

**Why.** Two single fights a new player can reach in the first hour, and I had played neither.

**What they are.** Both are the duel ring: one foe, a ring nobody leaves, a bright band of distance where your blows land in full, pips over the foe's head for the blows it can slip.

**The pit** (a new life, power about 77, against "Dorn", health 329 to my 153):
- Standing still for eight seconds: I lost 35 health and the foe lost 4. Standing far away does not win; the top line says "Too far".
- The practised stand-in then won. Result: "The pit is yours. Gold +40 · Renown +2 · Agility +1".

**The Tower, floor 1** (three new lives):
- The card before it is honest: "Its guardian has power 78 against your 77. Every fifth floor holds a treasure, and every tenth a boon."
- The stand-in won all three in 47 to 48 seconds without losing health. Floor 2's guardian is 97 against about 80.
- Result: about 25 to 37 gold, fame +3, one point of a stat.

**Fixed.** The Tower's result read "Gold +13 · Floor 1 cleared · Gold +12", two gold lines with no reason for the second. It now reads "Floor 1 cleared, the Tower pays 12 gold".

**Doubts.**
- The stand-in losing no health in three fights suggests floor 1 is easy for anyone who moves; I did not test a careless player there, because my fourth run failed in the harness, not in the game.
- I did not see a fall in either place, so I cannot say what one costs.
- I judged dodging from the pips and the damage figures, not from watching a slip happen.

## Cycle 100, 30 December 2026: Hold court, read at last

**Where the game stands, since cycle 83.** Seventeen cycles of reading the game as a new player and fixing what was small and certain. Money: a beginner's purse grows, a company of any size can be paid by fighting, and the wage warning speaks from the sums. A phone held sideways: every page and card measured, and the main thing to tap brought into sight. Buttons that acted without a word now say what changed. The first gate was read from its page to its lord and needed one line. No system was added or rebalanced.

**Last cycle's change broke two of the game's own checks, and one run caught it.** The automatic play test failed on my branch for the last version, on a check that buys guild gear and looks for it in the bag; with an empty hand the piece is now worn. Running the test here then failed a second check the same way (a gate's finds counted in the bag). Both checks now look at what is worn as well. This was not chance: it was my change, and my one local run last cycle happened to pass. The guild shop also said "It is in your pack" when it was not; it and the town smith's stall now say which is true.

**Hold court.** With the hero leading a faction of two lands and nine sworn members:
- The top line: "2 lands, 9 sworn members. Income about 60 gold a season, less 0 for the army."
- Army: "0 soldiers. Soldiers fight your wars whether or not you are there. A strong marshal can double their worth." "Recruit ten, 158 gold". "Send the army" is off at peace and says so.
- Edicts, two of five: each with one line of effect ("Open markets: income +50%", "Mercy laws: fame and karma every season. Income −20%").
- Offices: marshal, steward, spymaster, each with what it does and every member listed with the figure that matters for it.
- Then the people, each opening their own page.

Everything on it says what it does and what it costs. Nothing to fix in the words.

**The finding that matters.** Two lands pay about 60 gold a season. Forty pikemen cost 200 gold a week. Land does not keep a company or come near it; a leader still lives by battle and jobs. In cycle 85 I wrote that a large company "lives by fighting or by land". The second half is not true. Whether land should pay enough to matter is a design choice, not a slip, so I have not touched it.

**Also seen.** The Bag with the new comparison: "Equip, +39 power" in green beside a carried bow. It reads well.

## Cycle 99, 30 December 2026: finds go on

All automatic runs for the last version (5abc064) were green.

**Why.** Last cycle a hero came out of a cleared first gate with a sword, a coat and a seal in the bag and nothing on. Nothing told the player to open the Bag.

**Fixed.**
- **A wearable thing gained goes straight on when nothing is in its place.** This holds wherever things are gained: gates, rewards, shops. If the place is taken, it goes in the bag as before.
- **The result says so:** "Plain Rapier (now worn) · Worn Crossbow · Tempered Battle Robe (now worn)". Buying says "You are wearing it" or "It is in your bag", whichever is true.
- **The Bag compares.** Beside "Equip" on a carried piece: "+2 power" in green or "−1 power" in red against what is worn in that place.

**Measured.** The same first gate now leaves a new hero at power 95, where it was 80 with the finds unworn.

**A check of the game's own play test failed, rightly.** It assumed the hero's hands were empty before dressing a companion, which the new rule makes untrue by that point in the test. The check now empties them first.

**Doubts.**
- The comparison only covers plain pieces. Relics that add a share of your power show no figure.
- I did not look at the Bag page by picture after adding the figure.
- A player who wanted to keep a find unworn (to sell it, say) must take it off first. Minor.

**Not done.** "Hold court", a fourth time. The failed check took its place. It goes first next cycle and I will do nothing else until it is read.

## Cycle 98, 30 December 2026: how long is the first rank?

All automatic runs for the last version (4655aa3) were green.

**What power is.** Strength, agility and magic in full, half of wit, a quarter of luck, the gift's level, what is worn, and the skills known. Rank 2 asks power 250 and fame 45.

**Measured in one new life.**

| Moment | Power | Fame |
|---|---|---|
| Start | 76 | 0 |
| First gate cleared (about seven minutes) | 80 | 6 |
| Its three wearable finds put on | 87 | 6 |
| The three starting skill points spent | 115 | 6 |

- A cleared gate gave +4 to one stat, about +7 in gear, and +6 fame. A Simple job gives +2 to a stat and +5 fame.
- So fame 45 is about eight gates or jobs. Power is the longer road: 135 more after the first sitting, at roughly 11 a gate before counting skill points earned on the way and better gear bought.
- My estimate, and it is only that: one and a half to two hours of play to the second rank. That seems a fair first rank. I did not measure how fast skill points come, which could halve it.

**Fixed.** The Character page said "Next: Reach power 250 and fame 45." and showed the player's own power in a badge above and fame in a chip below. It now adds, on the same line, "You have power 115 and fame 6."

**Seen in passing.** The hero wore nothing after the gate until I put the finds on by hand: the result card names the four things but nothing says "open the Bag to wear them". A new player with a Worn Greataxe in the bag and bare hands is a likely sight. Not fixed; to look at next.

**Not done.** "Hold court" again. Making the hero a faction's leader did not bring up "Your rule" on the town's front page; it must sit under the lord's hall. Third cycle I have missed it.

## Cycle 97, 30 December 2026: the middle game, first look

Automatic runs for the last version (8ba9288) were green.

**The ladder, from the code.**

| Rank | To leave it |
|---|---|
| 1 Survivor | Power 250 and fame 45 |
| 2 Rising name | Power 700 and fame 170 |
| 3 Leader | Power 2,000 and fame 420 while leading a faction |
| 4 Nation shaper | Power 5,500, and slay a calamity or hold 8 lands |
| 5 Challenger of heaven | Defeat the three gods |

A new life starts at power about 80 and fame 0, leading up to 24. At the second rank the company cap is 41. The Character page always shows the next step as "Next: Reach power 700 and fame 170."

**Swearing to a lord, walked.** A second-rank captain with 25 pikemen in a town of the Hollow Court:
- The hall offers "Swear to the Hollow Court: fight their wars, hold land of them, rise in their councils", and beside it "Raise your own banner: 300 gold and a patch of free land".
- After swearing, the page read "Your oath. Sworn to the Hollow Court. Standing 0." with "Serve the Hollow Court: five days of their errands. Pay and standing". Nothing said what standing is for, or how land is come by.
- Serving: "You carry out the Hollow Court's business… Gold +75 · Fame +4 · Standing 1". Clear.

**Fixed.** Under the oath the hall now says, from what the code does: "Serving raises your standing by one. Taking a place in their wars, or holding one of theirs against a siege, raises it by two, and a place you take is yours to hold of them. At standing 4 you may challenge Ravenna Rook for the banner."

**Rough, not fixed.**
1. Rank 2 asks power 250 from a start of 80. I do not know how many hours that is, or whether a player can see their power growing toward it. To measure next.
2. I could not set up a held town by hand to read "Hold court"; my test set the wrong field. Not looked at.
3. At peace, a sworn captain's only way to raise standing is five-day errands, four times over. That may be dull; I have not played it.

## Cycle 96, 30 December 2026: the rest of the first gate, seen

Automatic runs for the last version (82befa7) were green. No game file changed this cycle.

**What I did.** Ran a new life's first gate to the end with the practised stand-in, stopping to draw the screen at each act's end, at the lord's arrival and at the result. It cleared in 408 seconds at level 23, health never in danger this time.

**What a player sees.**

| Moment | On screen |
|---|---|
| 1:50, act 2 begins | "Act 2 of 3. What you carry is safe now." The top line shows chests 2/2, secrets 1/2 |
| 3:40, act 3 begins | The same for act 3. The hero's health has grown from 159 to 275 by gifts |
| 5:30, the clock runs out | "Gate Lord: Carrion Saint has come." The top line changes to "The lord", the second bar turns purple for its health, and it is drawn large and spiked among its shots |
| During the fight | "Carrion Saint: Benediction of Flies. Do not be standing there when it settles: what it takes from you, it keeps." |
| 6:48, the lord falls | "The gate is yours. Level 23, 1223 killed. Chests 2/2 · Secrets 2/2. You left nothing unfound: Tempered Gambeson as well." One button: "Walk out, 4 things and 126 gold" |
| Outside | "Gate cleared… Soyeon does not say thank you, and sets a place for you at the table, which is the same thing. Soyeon +14 · Food +6 · Gold +126 · Magic +4 · Fame +6" and the four things by name |

Every one of these says what happened and what was gained, in numbers. I found nothing to fix.

**Where the gate stands.** Over the last four cycles I have read the gate's page, its first minute, the gift cards, the fall, each act's turn, the lord and the win. The one change was the line saying what the gate wants. As a played thing it is the most finished part of the game; what it lacks is looks, which wait on the art style.

**Doubt.** The stand-in took every gift by a fixed preference and never used "Offer others"; I have not judged whether the gifts make for interesting choices, only that the card is readable.

## Cycle 95, 30 December 2026: the first gate is about as hard as it should be

All automatic runs for the last version (4e8049b) were green. No game file changed this cycle.

**The question.** Last cycle a stand-in that circles without looking fell two minutes into a first gate. Is the first gate too hard for a beginner?

**Measured** with the game's own gate tool and its practised stand-in, which steps out of the marks on the floor. Six gates each:

| Gate strength | Cleared | Lowest health in the runs that cleared |
|---|---|---|
| 0.8 of the hero's (a new life's first gate) | 5 of 6 | 7%, 30%, 32%, 62%, 65% |
| 1.0 (any later even gate) | 6 of 6 | 6% to 66% |

- The one fall came at 385 seconds, 55 seconds into the fight with the lord, after both chests and with three things already made safe.
- Every run reached the lord at level 19 to 24, about one level every 16 seconds.
- A careless circle falls in the second act; a practised hand usually clears it with a scare. That is the intent, so the easing number stays.

**Also looked at.** A town page after the art worker's change to keep each picture's subject in the short banner: the salt workers and pans of a harbour town sit well in the 84-point strip, and the run-on paragraph under it reads properly with its spaces.

**Doubts.**
- Six runs each. One fall in six could be one in three with more runs.
- A real beginner is somewhere between the two stand-ins, and I have nothing between them to measure with.
- Still not seen as pictures: the act's end, the lord's arrival and a won result. The tool plays without drawing.

## Cycle 94, 30 December 2026: the gate says what it wants

Automatic runs for the last version (a73c2c9) were green.

**What ends a gate, from the code's own notes.** Things come in three acts, then the lord of the gate arrives when the clock runs out. What you carry is made safe at the end of each act. Chests are marked at the screen's edge; secrets are not.

**Added.** In a new life's first gate, once "Drag to move. You strike by yourself." has gone (about ten seconds in), a second line says: "Outlast the clock and the lord of this gate comes. Chests are marked at the edge." I looked at the picture: it sits under the top line and is readable.

**The red edges are right.** They flash when the hero has just been hurt and stay on below three tenths health. Last cycle's picture caught a hit.

**The fall screen.** I ran the first gate fast with a stand-in that only circles. It fell at 1:59, in the second act, at level 9 with 297 killed. The screen reads "You fall. Level 9, 1:59 inside, 297 killed. You keep what was safe: 0 things and 8 gold. The rest stays in there." and the card after: "You wake outside, on the grass… Petra sat by you the whole night". Both read well, and the loss is small.

**Doubt, and the next thing.** A stand-in that circles without looking dies two minutes into a first gate rated "an even fight". It does not step out of the marks drawn on the floor, which a person would, so this is not proof the gate is too hard. But I do not know how a real beginner fares, and the earlier measurements of the first gate were made before several changes. To measure next: the game's own practised stand-in over several first gates.

**Not reached.** The act's end, the lord and a won result.

## Cycle 93, 30 December 2026: the first gate's first minute

All automatic runs for the last version (aa53871) were green. No game file changed this cycle.

**What I did.** Played the first gate of a new life on a sideways phone for 48 seconds, circling, and looked at the pictures at 5, 20 and 45 seconds and at each choice.

**What a new player meets.**

| Moment | What happens |
|---|---|
| 0 to 5 s | "Drag to move. You strike by yourself." 13 foes on the field, none dead yet |
| 19 s | Level 2: a card of three gifts with pictures, one line each ("Fleet: you move 10% faster"), and "Offer others (2 left)" |
| 36 s | Level 3: three more; one is a second level of a gift already held |
| 45 s | 47 foes down, health 117 of 149, clock at 4:46 of about five and a half minutes |

- The gift card reads well at this size: big name, one plain line, all three in sight with the re-offer button.
- The top line "Act 1/3 · Chests 0/2 · Secrets 0/2 · Level 3" is small but readable, and an arrow at the edge is labelled "chest".
- The first choice comes at about 19 seconds, the second at 36. That is quick enough to hold a new player.
- An "even fight" cost a fifth of the hero's health in 45 seconds of plain circling. Fair.

**Rough, ranked. None fixed.**
1. Nothing says what the gate wants. The clock counts down and chests and secrets are counted, but a new player is not told whether to survive the clock, find the chests, or kill everything. A one-line aim under the first hint would do it; I did not write it because I have not read what ends an act, and a wrong line is worse than none.
2. The screen's edges were red at four fifths health. I do not know whether that is a low-health warning shown too early or the field's own border.
3. I saw under one minute of about five and a half; the act's end card, the lord and the result were not reached.

**A note on my own test.** It took four tries to drive this screen, because buttons of the map underneath count as visible to the test. The working script is scratch gate93.js.

## Cycle 92, 30 December 2026: the rest of the silent buttons

All automatic runs for the last version (e0ff49e) were green.

**Read.** The remaining town buttons (raid, siege, assault, the pit) open a fight or pass time, so the game answers them by what happens next. The shop and the Company page had three more silent ones.

**Now they say what changed.**
- **Buying gear:** "Healing Draught bought for 40 gold. It is in your bag". Before, the item just vanished from the stall.
- **Selling:** "Healing Draught sold for 20 gold".
- **Dismissing a soldier:** "One Militia dismissed. Wages are now 24 a week".

I pressed each and read the line.

**The hire line on an upright phone.** Two lines, over the top of the tavern picture, not over the header. Fine. It read "4 Hired Crossbows hired for 176 gold", so hiring now says "join for".

**Doubts.**
- Selling has no undo and now at least says the price after the fact; the price is not shown before the press on every page. Not checked.
- I did not read the temple, gambling, feast and back-alley actions line by line; they go through the game's result card, which I saw in earlier cycles, but I did not press them this time.

## Cycle 91, 30 December 2026: buttons that said nothing

All automatic runs for the last version (226d8b6) were green.

**Why.** Last cycle the ransom broker turned out to pay without a word. I read the rest of the town buttons for the same fault.

**Silent before, now they say what changed.**
- **Hiring in a tavern:** "4 Sworn Swords hired for 264 gold. Wages are now 35 a week".
- **Recruiting volunteers:** the same, with the new weekly wage.
- **Buying food:** "10 food bought for 18 gold. 22 days in the wagons".
- **The healers:** "The healers put 2 wounded back on their feet for 6 gold".

I pressed each and read the line. Village and castle specials already said what they did.

**The wage warning tells the truth about the sums.** It used to say "A job, a ransom or a dismissal would cover it" whatever the numbers. Now it is built from them:
- "A simple job pays about 55. That covers the 5 you lack."
- "A simple job pays about 55, and your prisoners' ransom is 29. Either covers the 15 you lack."
- "No single job or ransom covers the 480 you lack. Only a won fight would." (or "Dismissing 12 of the costliest would, or a won fight.")

**Doubts.**
- The hire line names the new wage because that is the cost a new player does not see coming. It makes the line long; on an upright phone it may wrap to three lines. Not looked at.
- "A simple job pays about 55" is the Simple posting's pay at the player's tier; harder postings pay more and the board may not have a Simple one today.
- I read the town's buttons, not the market stalls for gear, the arena, the temple offering or the back alley; some of those may be silent too.

## Cycle 90, 30 December 2026: the second week

Automatic runs for the last version (1cb2ef2) were green.

**The quick start that "did nothing" was my test.** With three lives saved, "Begin a new life" opens the New world page and asks which slot to replace. That is right; my test only looked for a new life. No bug.

**The second week, walked.** Five militia, one wounded, two ready for promotion, two prisoners, 250 gold, in a town.
- **Ransom.** The tavern lists "The ransom broker, 29 gold for your 2 prisoners". Pressing it paid the gold, played a coin sound, and the row vanished. Nothing said it had happened. **Fixed:** a line appears, "The broker counts out 29 gold for your 2 prisoners", and it goes in the chronicle.
- **Promotion.** The Company page offers "Promote 2 to Pikeman, 45 gold each". Pressing it changes the list in place: two pikemen, three militia, wages 15 to 19, strength 501 to 621. Clear enough without a message.
- **"5 Militias".** The plural rule added an s. **Fixed:** militia, cavalry and infantry keep their name in the plural.

**Not done.** Hiring up to the cap and taking a second job; both were walked in earlier cycles as first-week steps.

**Doubt.** Two prisoners fetch 29 gold and one promotion costs 45. Ransom is small change at this size; it is the fight's loot that pays. That may be right, but a player reading "A ransom would cover it" in the wage warning would be misled when the company is small.

## Cycle 89, 30 December 2026: two questions closed, nothing changed

All automatic runs for the last version (04dd232) were green. No game file changed this cycle.

**The duel's reason card.** There is none to measure. I set up a person who holds the hero in contempt and opened their page: the button reads "Duel for your honour" in the list of things to do with them, and pressing it either starts the fight or says "Ysolde is not here. Ride to Halvern Keep first". The reason is in the button's name. That closes the sideways sweep: every card and page I know of has been measured.

**Is a new player's nearest fight a real one?** Last cycle's nearest band was a walkover. With five militia, the three nearest bands in nine fresh worlds:

| | Worlds |
|---|---|
| A band rated 0.8 to 1.25 among the nearest three | 8 of 9 |
| None (nearest were 0.75, 1.27 and 2.52) | 1 of 9 |

Typical world: one even band, one walkover, one too strong. The card says which is which. Last cycle's walkover was the player's choice of the nearest, not a lack of choice. No spawn number changed.

**Doubts.**
- Nine worlds, not eight, because my test stopped starting new worlds after the third in each run and I ran it three times. I did not find out why; it may be my test, or it may be the title's quick start refusing once three lives are saved. Worth a look.
- The duel button sits at 945 on the person's page, several screens down a sideways phone, under the list of everyone they know. I left it: a duel to the death is not something to put first.

## Cycle 88, 30 December 2026: owed pictures, and the first battle read again

All automatic runs for the last two versions (ef0fa70, 18698b8) were green.

**Owed pictures, looked at.**
- The skill tree zoomed, side by side: steps are large and easy to tap, the card stays beside them. Good.
- The tower's page held sideways: "Climb" is in sight at 263.
- The town page after the spaces: first door at 322, as before. I measured it and did not open the picture again.

**The first battle, read again.** Five militia and the hero against eight looters, on a sideways phone: the meeting card, the plan screen, the fight, the end banner. 18 seconds, won, nobody lost. The plan screen reads well: what the plan does in a sentence, the enemy captain's temper in a line, "Begin the battle" pinned.

**One fix.** The end banner said "Yours down: 0 of 5; some may only be wounded." With nobody down it now says "None of your 5 went down."

**Rough, not fixed.**
- This band was rated 1.50 ("You have the edge") and the fight was over in 18 seconds with no loss. An edge that large is not a battle; the card is honest about it, but a new player's nearest band was this one.
- I did not look at the result card or the Company page after this fight; both were read in cycles 75 and 82.

**Not done.** A duel's reason card held sideways. I have put it off five cycles running; it needs a rival and a reason set up by hand.

## Cycle 87, 30 December 2026: three leftovers from the sideways sweep

Automatic runs for the last version (ef0fa70): main and the Android build green; the branch run was still going when I looked.

**Done.**
- **Tapping the skill tree.** Each step now has an unseen tap area wider than its drawing: 21 points across where the drawing is about 14. I tapped nine points off a step's centre in three directions and each landed on that step. A first try at 26 points overlapped the neighbouring step, so I narrowed it.
- **Zoom in sight.** On a sideways phone the tree's "Zoom in" button sits above the diagram, not below it.
- **A mark for unspent points.** Your portrait on the map and in town wears a gold ring while skill points wait. I looked at the map picture.
- **The town page.** On a sideways phone the three short lines under the first ("known for its smiths…", "Nobody here knows your face.", "Come here for a better edge.") run on as one paragraph. The first door, the tavern, is now whole in sight at 322; it was at 429 two cycles ago.

**Doubts.**
- 21 points is still under the 28 or so a thumb wants. Wider areas would overlap; the honest fix is a bigger diagram or the zoom, which I did not test side by side.
- The gold ring says "something waits" but not what. The "Character" tab under it carries no mark.
- I checked the run-on paragraph by picture before adding the spaces between its sentences, not after.

**Not done.** The tower card and a duel's reason card held sideways, still.

## Cycle 86, 30 December 2026: the skill tree, held sideways

All automatic runs for the last version (85f5a57) were green.

**Why.** A new life has three skill points from the first minute. The way to them was a button two screens down the Character page, and I had never opened the tree as a new player on a sideways phone.

**What I found.** The tree's diagram was 758 points tall on a screen 360 high. Tapping a step drew a ring round it and nothing else in sight: the step's words and its "Learn" button were two screens below the diagram. A new player would tap, see nothing, and leave.

**Fixed.**
- **The tree.** On short screens the diagram sits on the left and the tapped step's card on the right, staying put while the diagram scrolls. Tap "Fire affinity" and "Strength +6, Learn · 1 point" is beside it. I looked at the picture, then spent points as a player would: a gift, then the choice between Ember Bolt and Cauterize. A learned battle skill is taken into battle by itself.
- **The Character page.** With points unspent, a gold button "3 skill points to spend" sits right under the rank line. The full Skills section stays where it was.
- Upright phones are unchanged.

**A fourth chance-dependent check.** My local play test failed once at "the game can be saved": the test closes any open cards before saving, and closing an ambush card can start a fight, which blocks the save. The test now goes round until neither a battle nor a card is left. It passed on the next run. This one was not mine and predates this cycle.

**Doubts.**
- Side by side, the diagram is 408 points across and its steps are small to tap, about 14 points. "Zoom in" exists but sits below the diagram.
- The card for a choice of two skills is 33 points taller than its space and scrolls inside itself.
- No mark on the map tells a player there are points to spend; they must open the Character page.

**Not done.** The town page's first door is still only half in sight.

## Cycle 85, 30 December 2026: money at scale, and pages held sideways

All automatic runs for the last version (a00c5a1) were green.

**Can a large company be paid?** From the game's formulas, not from fights played:

| Company | Wages and food a week | One won even fight nets | Weeks of upkeep |
|---|---|---|---|
| 20 militia | 84 | about 217 | 2.6 |
| 40 militia | 165 | about 434 | 2.6 |
| 80 militia | 327 | about 869 | 2.7 |
| 80 pikemen | 487 | about 1,336 | 2.7 |
| 80 sergeants | 567 | about 1,603 | 2.8 |

- A won fight pays in proportion to what the beaten side was paid, so the answer is the same at every size: one even win keeps the company about two and a half weeks. There is no size at which fighting cannot pay.
- Jobs do not scale that way. A first-tier job pays 55 to 132; it keeps five soldiers and does not keep forty. A large company lives by fighting or by land, which seems right.
- I assumed 15% of the company dead per win. At 30% the same fight keeps the company about two weeks.
- The cap on prisoners (20 at the first tier) trims the ransom for the 80-strong rows; not allowed for above.

Nothing changed.

**Pages held sideways.** I measured where the first thing you can tap sits on each full page, with 360 points of height:
- Town page: 429. Nothing to tap in sight; the picture and four paragraphs filled the screen.
- Tavern 363, guild halls 419, lord's hall's "Swear" 452: also below the fold. Market, job board, arena, temple, back alleys: in sight.
- The Character page's "Skill tree and battle loadout" sits at 738, two screens down.

**Fixed.** On short screens a page's banner picture is 84 points high instead of 118. The tavern's first hire and the market, job board and arena are now comfortably in sight, and the town page shows the top of its first door. The picture still reads as a picture; I looked at a town.

**Doubts and not done.**
- The town page still shows only the edge of its first door. Its four short paragraphs are the cost; I did not cut them.
- "Skill tree" two screens down the Character page is a real burial and I did not move it.
- The art worker's banners are again shown smaller on a sideways phone; upright they are unchanged.

## Cycle 84, 30 December 2026: Step through, in sight

**A failed run first.** For the last version the automatic play test passed on main and failed on my branch, same code. The failing check was mine from cycle 61: "your own squad does not reach the enemy before your foot". It failed the whole check if the hero was nearer the enemy than the foot at any single moment, and now and then the enemy's horse rides straight at the hero in the last second, which is their doing. The check now allows that and still fails if the hero leads the advance. This is the third chance-dependent check found by a failed run; three clean runs in a row in cycle 76 did not find it.

**The gate's page.** On a phone held sideways the first gate's page showed its picture, its description and the start of the family's message, and the button that matters, "Step through", was a scroll below. On short screens "Step through" and "Not today" are now pinned side by side at the bottom of the page, with the rest scrolling behind them. I looked at the picture. Upright phones are unchanged.

**Doubts.**
- Only the gate page has a pinned row. Other full pages with one main action below the fold may exist; I have not swept them.
- With the buttons pinned, the family's message and the "about 6 minutes, an even fight" line are now what sits half-hidden. A player who does not scroll will step through without reading them.

**Not done.** Money for companies of 20, 40 and 80; the tower card and a duel's reason card held sideways.

## Cycle 83, 30 December 2026: a careful beginner's purse

All automatic runs for the last version (98e1b5d) were green.

**The first month's money, from the game's own numbers.** Start with 100 gold, take the first job, hire five militia, then one Simple job a week:

| | Per week |
|---|---|
| Wages for five militia | 15 gold |
| Food for six | about 8 gold |
| One Simple job | +55 gold and ten food |
| One won even fight (if fought) | about +100, and 29 for two looters' ransom, less a soldier or two to replace |

- Jobs only: the purse reads 115, 155, 195, 235 at the end of weeks one to four.
- With a fight a week: 220, 365, 510, 655.
- So a careful beginner is never near an unmet payday, and last cycle's wage warning will be a rare help, not a weekly nag. It will matter later, when a company of forty costs ten times as much.
- This assumes each job succeeds. The first does nine times in ten; later Simple postings are drawn from the best stat only in the first tier.

Nothing changed in the numbers.

**Small fix.** The Company page now says what the prisoners are worth: "2 Looters. A ransom broker in any tavern will buy them for 29 gold."

**Cards held sideways, the rest.**
- **Death card:** fits. "Be reborn in this world" is in sight; the two lesser choices are a short scroll below, with the fade.
- **Gate entry page:** the picture, the description, the family's message and the "about 6 minutes, an even fight" line fill the screen, and "Step through" is a scroll below. It is a full page, not a card, and full pages scroll everywhere in the game, so I left it. But it is the first gate a new player meets, and the one button that matters is out of sight. Not fixed; I am not sure which of the four things above it should give way.
- **Not measured:** the tower card and a duel's reason card.

## Cycle 82, 30 December 2026: after the first win, and the wage that bit without warning

The automatic runs for the last version (5486b73) were green. One run for the version before it (7d701b9, on main) still shows as running after twenty minutes; the same code passed on my branch and the later version passed on both, so I take it as stuck, not failed.

**The Company page after a first win** (four militia, two wounded, one ready for promotion, two prisoners, 220 gold). I read the page and looked at it.
- **Promotion: clear.** "Promote 1 to Pikeman, 45 gold each" and "Promote 1 to Outrider, 45 gold each", as buttons on the soldier's own row.
- **Prisoners: clear enough.** "2 Looters. A ransom broker in any tavern will buy them." It does not say for how much.
- **Wages: the sum was shown, the day was not.** "Wages 12/week" and nothing about when. When the week turned and the purse was short, the first the player heard was "You cannot make the wages. Men leave, and the rest are counting what they are owed", with soldiers already gone and morale down 18.

**Fixed.**
- The Company page now says "Wages 12, due in 2d".
- When the purse will not cover the next payday the chip turns red and a line says so: "You have 6 gold and 12 is owed in 2 days. Unpaid soldiers leave and the rest lose heart. A job, a ransom or a dismissal would cover it."
- On the map, in the last three days before a payday you cannot meet, a red "Wages 12 in 2d" chip joins the top bar. I looked at the picture.

**Doubts.**
- With the red wage chip on the bar, the Morale chip is pushed out of sight at phone width (morale still shows in the left column). It only happens while the warning shows.
- The ransom value of prisoners is still not shown on the Company page.

**Not done.** The four cards I did not measure sideways last cycle (gate entry, tower, death, a duel's reason).

## Cycle 81, 30 December 2026: every card held sideways

The automatic runs for the last version (7d701b9) were green on my branch and for Android; the run on main was still going when I looked.

**Why.** The opening scene hid two of its three answers for eighty cycles because the play test runs at an upright phone size and I seldom looked at cards sideways. So I measured the other cards that open over the map, at the sideways size.

**Measured.**
- **Scenes:** all 89 now fit with every answer in sight, after last cycle's tightening.
- **Result card** ("Victory… Gold +149 · 2 prisoners…"): fits.
- **Meeting a lord:** did not fit. The banner picture took a third of the card, the lord's troop list four lines, and of the three answers (Speak, Attack, Ride on) only the top of the first showed. The card ran 169 points past the screen with nothing to say so.

**Fixed.** On short screens every card over the map is tighter, and its banner picture is a strip instead of a third of the card. The lord meeting now shows Speak and Attack in full and the top of Ride on, 28 points past the screen instead of 169, and every such card fades at its lower edge when there is more below. I looked at the picture.

**Doubts.**
- The banner as a strip loses most of the art worker's picture on a sideways phone. The answers matter more than the picture, but it is their work I have cut down, and I have said so in the handoff.
- I measured scenes with a random person standing in; a scene with unusually long names could still run over.
- Not measured: the gate entry card, the tower card, the death card, a duel's reason card.

**Not done.** The second half hour (prisoners, promotion, wages), which this cycle was also meant to look at.

## Cycle 80, 30 December 2026: the looking I owed, and the opening scene

All automatic runs for the last version (710297b) were green.

**Looked at.**
- **A battle against the Ashen Circle after last cycle's colour change.** My teal against their pushed colour, a dusty rose. The two lines tell apart at once and the rose looks chosen, not muddy. Their squad markers carry it too.
- **The hero's portrait in a full battle.** Small and above the hero, as before; last cycle's shrink for close cameras did not touch it.
- **A castle under the art worker's banner.** A yard castle shows a sparring-yard picture, then my sentence ("The yard is never empty…") and the garrison line. The watchtower's answer read: "The watch has seen: Mountain Reavers, about 8, to the west; Mountain Reavers, about 5, to the east." It works and it is useful.

**Fixed: the opening scene.** The very first thing a new life reads is a card with a portrait, a title, four lines and three answers. On a phone held sideways only the first answer was in sight; the other two ("Sit down and eat first", "Not today") were below the fold with nothing to say so. On short screens the card is now tighter (a smaller portrait, less padding, slimmer answers), and all three answers show. When a longer scene still runs past the bottom, the card fades out at its lower edge so it is plain there is more. I looked at the picture after.

**Doubts.** The tighter layout applies to every scene card on a short screen, and I looked at one. A scene with four answers or a long text will still scroll; the fade is the cue. The play test checks only that the layout rule is present, not that the answers fit, because it runs at an upright phone size.

## Cycle 79, 30 December 2026: how long a full battle lasts, and near colours

All automatic runs for the last version (ca97bd3) were green.

**The 23-second battle was one case.** I fought the same hundred (40 militia, 20 pikemen, 25 hunters, 15 outriders, the hero) against hosts with no lord leading them, six battles each:

| Host | Rating | Won | Length | Mine down | Theirs down |
|---|---|---|---|---|---|
| 58, two fifths mages (last cycle's host) | 0.65 | 0 of 6 | 34 s | 54% | 24% |
| 58, the same faction with no mages | 0.77 | 0 of 6 | 66 s | 62% | 58% |
| 45, a quarter mages | 0.83 | 0 of 6 | 53 s | 62% | 44% |
| Three other hosts of 42 to 51, rated 1.4 to 2.3 | | 8 of 8 each | 35 to 55 s | 9 to 22% | 77 to 87% |

- A full battle runs 35 to 66 seconds whoever wins. The design note in the handoff says 40 to 90. So battles are at the short end of what was meant, not broken.
- Mages roughly halve a lost battle (34 seconds against 66), and take far fewer losses doing it. Last cycle's 23 seconds had the lord fighting as well.
- The game already slows all blows as armies grow (to 69% at this size), so the length is not an accident of big numbers.
- I changed nothing. Thirty-four seconds is short but it is a battle the card told the player not to fight, and every lever I have (mage damage, how many one blast can hit) would also move the odds card, which took several cycles to make truthful.

**A question this raises for the owner:** you asked for battles where the player positions troops and then gives simple orders. At 35 to 66 seconds there is time for one or two orders after the lines meet. If you want more, the lever is one number (how much blows are slowed in large battles) and it lengthens every battle equally without changing who wins.

**Near colours, fixed.** The player's teal is close to the Ashen Circle's blue and fairly close to the Hollow Court's purple. In a battle only, when the two sides' colours are too near, the other side is pushed most of the way to red. Distinct colours (gold, red, cream) are untouched. The play test checks both cases. I did not take a picture of the result.

**Doubts.** One world's three hosts for the won battles. The Ashen Circle now fights in a dull red, which is not its colour on the map; a player may wonder who they are fighting, though the name is at the top of the screen.

**Not done.** The castle page under the art worker's banner, a third time.

## Cycle 78, 30 December 2026: a full-size battle, looked at

All automatic runs for the merge (8acaa62) were green.

**What I did.** A hundred soldiers (40 militia, 20 pikemen, 25 hunters, 15 outriders) and the hero against a lord's host, twice, in two worlds, with pictures from the plan to the end. In the second I gave one order mid-fight.

**What the pictures show.**
- **The two sides tell apart** when their colours differ: teal against gold was plain. In the first world it was teal against the Ashen Circle's blue, and that was closer than I like; position did most of the work.
- **Squads read as squads.** Each has a small marker with its head count above it, squares for foot, triangles for bows and horse, and you can watch the counts fall.
- **The horse went in when the lines met** (at 9 seconds), and the chips on the right said so: "Horse 15, 2 squads, Charge".
- **An order shows at once in the panel.** I tapped Bows, then Fall back; the chip read "3 squads, Fall back" and the three bow squads were behind the line five seconds later.
- **The order panel takes a third of the screen** (the right 270 of 800). The field keeps the rest. Nothing was cut off in the fight itself.
- **Frame time** on this machine: 18 ms before contact, 35 to 43 ms in the thick of it. This is a headless test machine without a graphics card, so it says little about a phone.

**Fixed.** On the plan screen, when a lord's host offers single combat, three buttons (Withdraw, Offer single combat, Begin the battle) were stacked and pinned to the bottom of the panel, which with the captain's description above left room for half a row of plans: you could see "Shield wall" and "Advance in line" cut off and nothing else without scrolling. Only "Begin the battle" is pinned now; the other two sit in the list just above it. All four plans show.

**The thing I did not expect.** The first battle was over in 23 seconds: a hundred of mine against 58, mostly mages, rated "they would crush you" on the card, and they did. 60 of mine down for 3 of theirs, and the host broke at 40 still standing. The card was right, so this is not a fault in the odds. But a hundred soldiers gone in 23 seconds gives the player no time to give a single order. Battles against hosts without mages have run 60 to 90 seconds in earlier cycles. I was told by my own note not to retune this cycle and did not.

**Ranked, not fixed.**
1. A mage-heavy host ends a full battle before the player can act (above).
2. Two factions with near colours (teal and blue) are hard to tell apart in the press.
3. The plan sentence ("The foot goes forward together…") lies across the top of the field and over the squad labels while it shows.

**Not done.** A look at a castle page under the art worker's new banner.

## Cycle 77, 30 December 2026: beasts on the odds card, and where the first ten minutes stand

All automatic runs for the last two versions (fddee2c, 8683a7c) were green. No code changed this cycle.

**Beasts on the odds card: tried, measured, taken back.** Monster packs in the world are small (5 to 10 beasts), so a company sized to be "even" with one is two to eight soldiers and the hero.
- Before any change: packs rated 0.87 to 1.23 were beaten 23 times in 24; packs rated 0.60 were lost 8 times in 8. So the card understates your chances a little against beasts.
- I rated beasts lower by one number. The result was worse: a pack rated 1.48 was lost 4 in 4, one rated 1.80 was won 9 in 12, another rated 0.83 won 2 in 4.
- The reason is the size, not the number: with two soldiers the fight is the hero's, and the hero lives or dies by chance. No single figure fits that. I took the change back and left the card as it was.

**A new player's first ten minutes, as they stand.** From pictures and pages I have looked at in cycles 67 to 76:

| Step | State | Note |
|---|---|---|
| Creation page | Clear | Hair and eye words now match the portrait. Starts on the same origin every time |
| Opening scene | Rough | Three answers, one visible without scrolling (seen in cycle 67, not fixed) |
| First gate | Clear to play, plain to look at | Instruction shows; arrows are labelled; level-up choice is good. The field is dots; art is waiting on the owner's style change |
| Home, the map | Clear | A life starts inside its town; buttons appear as they are needed |
| Town page | Clear | One line says where to start |
| Job board | Clear | The first posting suits the reader (84 to 95%) |
| Job result | Clear | Says what was gained |
| Tavern, hiring | Clear | Price and wage on each line |
| Market, temple, arena, guilds | Clear by text | Not looked at as pictures |
| Meeting a band | Clear | Odds in words; tips no longer cover it |
| Battle plan | Clear | With a tiny company, plans mean little |
| Small battle | Readable | Sides tell apart; portrait out of the way; about 40 seconds |
| Result | Clear | Dead and wounded separated |
| Village, castle | Clear by text | Each has its own offer; one picture of each seen |

The one rough step I have not fixed is the opening scene's answers needing a scroll.

**Next larger piece of work, and why.** The owner asked for four larger things; where each stands:
- **Unique skills for bosses and named characters:** exist (54 signatures in `sigs.js`, with sounds).
- **Duels with a sweet spot and a reason:** exist with checks.
- **Synergies as passives with an automatic burst:** exist; the numbers are a first guess.
- **Bigger battles, 100 a side in squads of ten:** exist, but I have only ever measured them, mostly without the picture. After this run of cycles on the first half hour I know what a 6-against-7 looks like and not what a 100-against-100 looks like on a phone.

So next: look at a full-size battle the way I looked at the small one (plan, 5, 15, 30, 60 seconds, the end), and judge whether a player can tell what is happening and whether their orders visibly matter.

## Cycle 76, 30 December 2026: three play tests in a row, and the gate's first seconds

**Chance-dependent checks.** Two had been found by failed automatic runs. I ran the whole play test three times in a row here: all three passed. That is three runs, so a check that fails one time in twenty could still be hiding; none showed.

**The gate's first twenty seconds,** as a new life, dragging to move, with pictures at 1, 3, 10 and 20 seconds.
- Which dot is me: clear. The player is the only pale one, with a ring when a finger is down.
- The instruction "Drag to move. You strike by yourself." is up for the first seconds and gone by ten. Long enough.
- What hurts me: the brown dots. Clear enough once the first one arrives.
- The blue specks: nothing says what they are, but the blue bar fills as you take them, and at about 13 seconds the first level-up choice opens. A player finds this out by playing.
- **The orange arrows at the edge said nothing.** There were two or three from the first second and a new player cannot know they point at chests. Each arrow now carries a word: chest, boss, elite. I looked at the picture.

**The battle banner** said "Your losses: 4 of 5" and the card after it said "1 dead, 3 wounded". The banner now says "Yours down: 4 of 5; some may only be wounded."

**Doubts.** The field is still dots; this cycle only made them easier to read. The arrow words are 11 px and I judged them at one screen size.

**Not done.** Monsters on the odds card, again.

## Cycle 75, 30 December 2026: what a first victory leaves you with

All three automatic runs for the last version (3846b4b) were green.

**Is a won even fight worth fighting?** Five militia and the hero against an "even" band of seven to nine, in three worlds (the script broke on the fourth; three results, not six):

| Band | Dead | Wounded | Gold | Also |
|---|---|---|---|---|
| 2 Reavers, 7 Looters | 2 | 1 | +149 | 2 prisoners, 1 ready for promotion, renown +5 |
| 3 Reavers, 6 Looters | 1 | 2 | +111 | 2 prisoners, 1 ready for promotion, renown +5 |
| 6 Reavers, 1 Looter | 1 | 3 | +70 | 2 prisoners, renown +6 |

Yes. The five cost about 80 gold; a win pays 70 to 149, kills one or two of them, and the wounded come back. The battle's own banner says "Your losses: 4 of 5", which counts everyone who went down; the card after it separates dead from wounded. The first figure frightens more than it should, but the second is honest, and I left both.

**Fixed.**
- **The hero's portrait hid a small fight.** In a small fight the camera sits about 9 paces from the hero, in a large one about 24, and the portrait was the same size in the world for both. It now shrinks as the camera comes close (to half at most) and is as before from 20 paces out. I looked at the small fight again: the knot is in plain view with the portrait above it.
- **"Mountain Reavers breaks."** Now "break" when the name is a plural.

**Why every new character has Wit highest.** The creation page starts on the first origin in the list, "Summoned from another world", which gives Wit +12. A player who taps another origin gets another shape (the regressor: Wit and Luck; and so on). So it is the default, not a fault. A question for the owner: should the page start on a random origin, so that people who press Begin without reading do not all play the same clever nobody?

**Doubts.** Three fights. The portrait was checked in one small fight and by its distance figure in one large one, not by a picture of the large one.

## Cycle 74, 30 December 2026: a beginner's first battle, watched

**A failed run first.** For the last version one of the two automatic play-test runs failed and the other passed. The failing check was an old one of mine: "after a defeat some of the lost scatter and come back". Chance decides who scatters, and now and then nobody does; the check assumed somebody always would, and a second check failed after it because the first left the calendar wrong. The check now tries again when nobody scattered. I also found the game left an empty "scattered" record behind in that case, and stopped it. The game itself was not broken for a player.

**The battle.** Five militia and the hero against six Mountain Reavers and a looter, rated "even" on the card. I looked at pictures at the plan, 5, 15 and 30 seconds, and the end.
- **It lasted about 40 seconds** and was won both times I ran it, with 2 or 3 of my 6 standing.
- **The result card is clear:** "Victory. Your losses: 4 of 5. Theirs: 6 of 7, 1 fled."
- **You could not tell your own from the enemy.** Seen from above, a low-rank soldier is mostly a wide steel helmet, and both sides wore the same grey. The fight was a heap of grey discs. Helmets now carry half their side's colour: mine teal, the bandits' a dull brown. I looked again and the two sides read apart.
- **Twelve figures in one knot is small on the field.** It reads as a scuffle, not a battle. That is honest for six against seven, and the camera does close in, but there is no line, no flank, nothing for a plan to do.
- **The hero's portrait sits on top of the fight** at this size, covering the top third of the knot.

**The first fight on offer.** In the one world I measured, with five militia, the eight nearest bands rated 1.05, 3.01, 0.79, 1.12, 0.87, 1.55, 0.84, 2.41: five of eight even or better. So a fair first fight is usually within reach, and last cycle's worry (that the first fight is one to walk away from) came from the bands that chase you, not from what is there to choose. Nothing changed.

**Doubts.**
- One world for the bands; two runs of one battle.
- The helmet tint is judged from one picture with teal against brown. Two factions with close colours will still be hard to tell apart; the rings and banners are what should carry that, and at this rank there are none.
- "Won with 4 of 5 lost" on an even fight is a costly first victory for someone who has just spent all their gold on those five. I did not look at how many of the four come back wounded.

**Not done.** Why every new character has Wit highest; the portrait covering a small fight; what a beginner has left after a first even fight.

## Cycle 73, 30 December 2026: the road after the first job

All three automatic runs for the last version (798e399) were green.

**What I set out to do** was follow the new player past the first job: hire, leave town, meet the first band, fight with a tiny company, and look at every screen. I got as far as the meeting card and the battle's plan screen. My script for the rest kept breaking on worlds that differ each run (once nothing could be hired, once the ride to the band took a year), so I have no pictures of a small battle in motion or of its result. That is unfinished, not checked.

**Seen and fixed.**
- **A tip opened on top of a meeting.** Riding into bandits, the player got the card "Mountain Reavers… it would be an even fight" with a tutorial tip about Ambitions laid across the bottom of it and a notice across the top. Tips now wait while a meeting on the road is open and come back afterwards.
- **"5 Mountain Reaver, 4 Looter."** Bands are now counted in plurals (Reavers, Looters, Swordsmen, Levies), on the meeting card, at the tavern and in a village.

**Seen and not changed.**
- With about 155 gold after the first job, a new player can hire four to six second-rank soldiers and is left with almost nothing. The first bands met were 7 to 9 strong and the card said "even", "they have the edge" or "they would crush you". So the first fight offered to a beginner is usually one to walk away from. That may be right, but nothing tells the player that walking away is the expected answer.
- The plan screen with only the hero on the field shows all four plans and the order buttons. It reads cleanly, but three of the plans mean nothing with no soldiers.
- All five new characters last cycle had Wit as their best stat. I looked for the reason and did not find it in the time I gave it. Still open.

**Doubts.** The plural rule is general (adds s, es, ies, men); I checked it against every soldier name in the game in the play test and none comes out wrong, but a new name could.

**Next.** A sturdier script that fixes the world's seed, so a small battle can be watched from the plan to the result.

## Cycle 72, 30 December 2026: a first job that works, and a word at the town gate

All three automatic runs for the last version (35e6f24) were green.

**The first job.** A job's chance comes from one stat. The three postings were drawn at random, so a new character usually got three jobs in stats they are ordinary at. Now, in the first tier only, the posting marked Simple is drawn from the reader's best stat. In five new worlds the Simple posting read 91%, 95%, 95%, 84%, 95% (it was 47% in the world I saw last cycle). The other two are untouched and still read 15% to 42%. I took the job in a town: "Quest complete. Gold +55, Food +10, Fame +5, Wit +2", five days gone.

**The word at the gate.** A new life with no company and no job done sees one line at the top of any town page: "New here? The job board pays, and its first posting suits you. The tavern hires swords. The market feeds them." It goes once a job is done or a soldier hired, and it honours the tips setting. I looked at the picture; it fits in one line at phone size.

**Doubts.**
- All five new characters had Wit as their best stat, so every first job was a Wit job. That is how the default character is made, not something I changed, but it means the first job is always of the same family.
- 91 to 95% may be too safe; a beginner's first job is now nearly a gift. I would rather that than three coin tosses, but it is a judgement.
- 55 gold for the first job is more than half the starting purse. Not changed.

**Not done.** The empty lord's hall in a town nobody holds; monsters on the odds card.

## Cycle 71, 30 December 2026: the rest of a first visit, and what would make someone stop

All three automatic runs for the last version (fba2d2a) were green.

**Looked at, as a new life with 100 gold:** market, job board, guild halls, arena, temple, back alleys, lord's hall, the character page, bonds, and the first gate up to its first level-up choice. I read the text of each and looked at pictures of the character page and the gate.

| Screen | How it reads |
|---|---|
| Market | Clear. Food prices, five goods, a line on what is cheap here |
| Job board | Clear, and discouraging: the three jobs showed 47%, 27% and 29% for a new character |
| Guild halls | Clear. Five guilds, 25 gold each, what each gives |
| Arena | Clear. A pit fight and six kinds of training |
| Temple | Clear. Tells you nobody is wounded |
| Back alleys | Thin: two lines |
| Lord's hall | Empty in a town nobody holds: one sentence and a way back |
| Character page | Clear; portrait, figure and stats fit the screen |
| Bonds | Clear. Foster family and one rival from the first day |
| Gate | Plays. The level-up choice (three gifts with pictures) is the best-looking screen in the game. The field itself is dots on a dark grid |

**Fixed.** The creation page could say "grey hair" beside a portrait with black hair, and name a pale tint by its colour beside a portrait that showed white. The words now agree with what is drawn (near-black is black, very pale is white). This was the "blue hair" I noted in cycle 67.

**What would make a real player stop in the first half hour.** Judged from the pictures I have looked at, not from numbers:
1. **The gate field.** The first thing the game asks you to play is a pale dot among brown dots. The owner has said the art style is changing and not to spend on it, so this is known and waiting, but it is the first impression and nothing else I can do weighs as much.
2. **The first job is more likely to fail than not.** A new character reads the job board and sees 47%, 27%, 29%. The honest numbers are a good thing; that all three are under a coin toss on day one is not. A first posting a beginner can expect to finish would cost little.
3. **A town opens with eleven doors and no word on which one matters today.** Each door reads well. Nothing says "you have 100 gold and one sword: start at the job board". The opening scenes stop guiding at the town wall.

Not on the list, on purpose: battles. A new player does not reach one in the first half hour.

**Doubts.** One world, one character, and I read text for most screens and looked at pictures for only two. I did not take a job, buy anything, or finish the gate. Monsters on the odds card are still unchecked.

**Next.** Items 2 and 3 above.

## Cycle 70, 30 December 2026: castles

All three automatic runs for the last version (e971d7d) were green.

**Built.** Every castle was a yard, a keep and a barracks. Each now has a sentence of its own, says whose levies man it, and has one thing to do there once a week:

| Castle | What you can do | How it is decided |
|---|---|---|
| The yard | Call out the champion: renown, or bruises | Strength against the size of the garrison; your chance is shown |
| The open table | Talk your way to the high table: food and morale | Charm, and how that faction regards you; chance shown |
| The armoury | Kit seen to: morale | Gold |
| The chapel | A vigil: a fifth of your health | Half a day |
| The stables | Faster for three days | Gold |
| The watchtower | Who is on the roads nearby, how many, which way | Gold |

A faction that is hunting you shuts its gate to all of it, and nothing is offered during a siege. In the world I tried, 12 castles fell into five of the six kinds. A new character had about an even chance at the champion (48%) and at the table (52%). I tried each one and looked at a page.

**Looked at, as a new player:** the town page, and the tavern (hired swords with price and wage, four things to do in the common room, and talk of the road that names real people). Both read well. I did not get to the market and the job board: my script closed the page under them.

**Doubts.**
- Prices and gains are guesses, as with the villages.
- The champion's and the table's chances use the same square-root-of-stat rule as the ways out; I did not tabulate them across stats.
- The castle's own thing sits low on its page, under the yard, the keep and the barracks.
- I planned to play a whole first season with pictures and did a third of it.

**Not done.** The rest of the first-season play (market, job board, a job, the ride home); the creation page's hair colour; monsters on the card.

## Cycle 69, 30 December 2026: villages were all one sentence

**A failed check first.** One of the two automatic play-test runs for the last version failed, the other passed, on the same code. The cause was mine, from cycle 67: I had made the Bag button appear as soon as a new life carries anything, and some lives begin carrying something, so on those worlds the first morning showed a button it is meant to hide. I took that half back. The Company button still appears once you have a soldier.

**Towns, as they are.** I visited four towns, a castle and two villages in one world and read each page.
- Towns already differ more than I remembered: each has a trade with its own paragraph and prices, a tavern with its own name and mood, a named maker with one offer, and one sight with one thing to do there. Two towns of the same trade share the paragraph and the maker's offer and differ in the tavern and the sight.
- Villages did not differ at all. Every one read "Chickens, a well, and people who stop talking when armed strangers ride in."
- Castles are bare: a yard, a keep, a barracks.

**Built: villages.** Each village now lives by something (orchards, sheep, bees, the river, charcoal, a shrine, horses, hops), says so in its own sentence, and sells one thing of its own once a week: cider or a barrel for morale, mutton or smoked eel for cheap food, honey that puts two wounded back in the ranks, an offering that mends a fifth of your health, a farrier who makes the company faster for three days, and charcoal burners whose paths keep a faction's hunter off your trail for a week. A raided village sells nothing. In the world I looked at, 23 villages fell into seven of the eight kinds. I tried each offer and looked at the page.

Also fixed in passing: "Recruit 2 Halvern Levys" now reads "Levies".

**Doubts.**
- The offers are small and their prices are guesses (7 to 14 gold at the first tier). Not balanced against anything.
- "Faster for three days" is 12%; I did not check that a player would notice.
- The kind is drawn from the village's name where the name suggests one, otherwise by chance, so shrine villages were the commonest (6 of 23).
- What the owner said about towns was mostly about the pictures all being in one style. That is art and not mine to draw; in the town I saw, a smith's-quarter picture was already in place.
- Castles are still bare, and two towns of one trade still share most of a page.

**Not done.** Castles; the creation page's hair colour; monsters on the card.

## Cycle 68, 30 December 2026: the card was blind to a beginner's first fights

The automatic runs for the last version (cdc3984) were green, play test and Android.

**Duels, against the owner's three directions.** All three are in the game and the play test checks each on every run: a duel to the end needs a reason (honour, a hand, or nothing left between you); where you stand decides how hard your blows land, with a band drawn round the foe, and a foe kept at a distance gets his breath back; duellists and gate lords slip blows. Single combat can also be offered before a battle. I read the code and the checks; I did not take new pictures.

**The card against bandits and monsters.** I had only ever tested it against lords. A beginner's recruits from a free village are spearmen. Bandits are swordsmen, and swords beat spears. The card did not know.

| | Rated about even, before | after |
|---|---|---|
| Against bandits | 4 of 20 won | 14 of 28 |
| Rated "you have the edge" against bandits | 3 lost of 32 | 0 lost of 44 |

Two things were added to the rating. It now weighs each side's kinds against the other's by the what-beats-what table. And a handful against many counts for less, because three and their leader were being surrounded by eight looters the card had put them ahead of. The second only ever counts against the player.

Against lords afterwards, one run: "even" 34 of 60, "you have the edge" 56 of 56, "no match" 52 of 52.

**The plan screen.** The three plans and the captains switch are now at the top of the panel, visible without scrolling on a small phone, and the what-beats-what rule is written under the orders. I looked at both pictures.

**Doubts.**
- Monsters: only three packs tested (all won at "even"); spears beat beasts, so the card should now say so, but three packs is not a measurement.
- The outnumbered rule is fitted to very small companies against five to nine bandits. I did not test a small elite company against a large weak one.
- The creation page's "blue hair" beside a white-haired portrait is still not looked into.

**Not done.** The creation page; monsters at more than three packs.

## Cycle 67, 30 December 2026: the first ten minutes, as a new player

The automatic runs for the last version were green. After nine cycles of battle numbers I stopped and looked at what a new player sees, screen by screen, on a phone-sized landscape window (800 by 360).

**Fixed (two things, both small and certain).**
1. **A new life began just outside its own home town.** The big button read "Make camp", and nothing said how to go into the town you were standing beside. A life now begins inside its home town, so the button reads "Enter".
2. **You could recruit soldiers and then not find them.** The Company and Bag buttons stay hidden until the first gate is done, which is deliberate (fewer buttons at first). But a village sells recruits from the first minute. Now Company appears once you have a soldier, and Bag once you carry something.

**What I saw that is fine.** Title, the life-creation page, the mother's first scene, the gate page with its plain odds line, the map with its one-line tip, the town page with its picture, the village page (recruits, food, work, rest), the battle plan screen with the captain's hint in words ("Their captain is wild. No plan at all."), the result banner with losses on both sides. Four fresh lives with no soldiers rode to the nearest village and none was caught on the way.

**Seen and not fixed, in order of harm.**
1. The fight card called eight gate monsters "they have the edge" against a company of nine recruits; the company won, losing two. One case. I have only ever tested the card against lords, never monsters or bandits.
2. On the plan screen the third plan ("All-out charge") and the captains switch sit below the fold, behind the Begin button; you must scroll a panel that does not look scrollable.
3. The what-beats-what rule is on the company page and when you tap an enemy, but not on the plan screen where you need it.
4. In the first scene only one of three answers shows without scrolling.
5. On the creation page the words say "blue hair" beside a portrait with white hair (in play the portrait is blue). Not looked into.
6. The fight card shows a painting of mounted lords above a pack of gate monsters. Art; the art worker's.
7. Two icon buttons under the name (world, menu) have no words.

**Where the owner's directions stand.** From the handoff and from memory of my own cycles; only the last four rows were re-checked by play in the last days.

| Direction | State |
|---|---|
| Towns each with their own feel | Towns: done in words and offers (trade, tavern, maker, sight). Villages: done in cycle 69. Castles: done in cycle 70. Pictures are the art worker's |
| Duels need a reason; a sweet spot for where you stand; duellists and bosses dodge | Done, and checked by the play test on every run (confirmed in cycle 68) |
| Unique skills for bosses; more items; art slots mapped | Done (cycles 38 to 41); the art worker has since filled many slots |
| Bigger battles in squads | Done: squads of ten or fewer, reserves, plans, captains with tempers |
| Heroes slightly scaled down | Done (cycle 46); the owner has not said whether to keep it |
| Ways out by stat and chance; confess and surrender; thieves' guild | Done (cycles 52 to 56) |
| A mapped place for sounds; code put in order; handoff trimmed; old screens retired | Done (cycles 54 to 58) |
| What beats what, with rank outweighing it | Done (cycle 59), spears raised (cycle 64) |
| Synergies as passives that act by themselves | Done (cycle 60), numbers a first guess |

**Doubts.** I looked at about a dozen screens out of many; the character page, bonds, the gate itself and the bag were not looked at this cycle. The table's first three rows rest on memory and the handoff, not on fresh play.

**Next.** Play a duel and a gate boss and check the three duel directions against what is really there.

## Cycle 66, 30 December 2026: three checks, nothing changed

No game code changed. The automatic runs for the last version (8c5ffe5, with the art worker's 362 sounds merged) were green, play test and Android.

**The synergy meter.** Fresh screenshot with a message banner up: the banner ends 5 pixels above the meter. They do not overlap. What I reported in cycle 64 came from an old picture.

**How steep battles are.** For three lords I raised the player's company a few soldiers at a time, eight battles a step:

| Lord | Rated .8 | .9 | 1.0 | 1.1 | 1.2 | 1.3 |
|---|---|---|---|---|---|---|
| Tank, bold, mixed host | 0 of 8 | 7 | 8 | 8 | 8 | 8 |
| Caster, slippery, spears and mages | 3 | 7 | 8 | 8 | 8 | 8 |
| Healer, careful, 20 spears and 12 mages | 0 | 0 | 0 | 1 | 3 | 4 |

For the first, four more soldiers in a company of 54 turned never into nearly always. So a given fight is close to decided before it starts, and the place where it turns differs from lord to lord by 15% or more (the third lord by 30%).

I am leaving this alone, for a reason that I think is sound but is a judgement: the plan moves the result far more than the numbers do. In an equal fight against a bold captain, the opening plan wins one in five and a shield wall three in four. If battles were made noisier, that choice would count for less. The cost is that "an even fight" on the card is a statement about lords in general; against one lord it is usually a win or a loss.

**The bold captain, 24 battles a plan** (equal mixed armies): opening plan 5, shield wall 18, captains leading 18. That is the shape I wanted (the wall as the clear answer at about three in four), and it came from last cycle's change to spears, not from anything I did to him. Left alone.

**The hardest lord.** The healer with spears and mages is underrated by about 30%. In another world the same man with a host of bows was beaten 7 of 8 at a rating of 1.1, so it is that host, not the healer. One case; not chased.

**Doubts.** The steepness table is three lords. The judgement to leave battles steep is mine; a player may feel that close fights never happen. If the owner wants battles that can go either way, the lever is morale: how fast a losing side breaks.

## Cycle 65, 30 December 2026: the odds card, lord by lord

The automatic runs for the last version (2e90c84) were green, play test and Android. Only the rating changed this cycle; no fight did.

**What I found.** I fought 28 lords at a rating of "even", four to six battles each. Almost every lord was either always beaten or never beaten. What separated them was the leader's own part in a fight:
- lords who are tanks: nine of them, eight beaten every time;
- strikers, casters, archers, healers: nine of them, two beaten.
The card had counted a leader by health and blow alone, which flatters a tank and misses a healer entirely. It also undercounted mages, who hit several soldiers at once: a host that was half mages beat companies the card called "you have the edge", four times in four.

**What changed.** The leader's weight in the rating now depends on his role, mages count three times their plain sum, and enemy hosts count 6% more overall.

**Measured** (four runs after the role weights, each in a fresh random world):

| The card said | Before this cycle | After |
|---|---|---|
| "An even fight" | 32 of 48 (67%) | 148 of 244 (61%) |
| "You have the edge" | 42 of 48 (88%) | 228 of 244 (93%) |
| "No match for you" | 40 of 44 (91%) | 144 of 144 |

**Doubts.**
- "Even" is still a little kind at 61%, just outside my own 40 to 60%. Single runs of about sixty battles ranged from 50% to 73% with the same numbers, so I stopped adjusting: I had begun to chase noise (I moved the tank weight three times).
- A lord rated even is still usually all-or-nothing. Battles are steep: a rating good to about 15% decides them. The card cannot do better without the fights becoming less steep, which is a different question.
- All of this is on the opening plan. A player who holds a wall against a bold lord does better than the card says.
- I did not check the synergy meter against the message banner; the screenshot I looked at last cycle was an old one, taken before the meter moved.

**Not done.** The bold-captain balance; the meter.

## Cycle 64, 30 December 2026: slippery captains, and spears worth their price

The automatic runs for the last version (b59de56) were green, play test and Android.

**Slippery captains as they really occur** (an army that is nearly half bows). Two findings.
1. Such an army loses to a mixed army of the same size whatever anyone does: 16 of 16 for the player on every plan. Bows in bulk are weak; the odds card already counts them so.
2. In a mirror, his plan beat every plan the player had: advance 0 of 16, wall 4, all-out charge 0, captains 0. His hint said "go at them fast", which was the worst advice available. What works is the opposite: hold the foot in a wall and send your bows forward to answer his. By hand that won 13 of 16.

**Changed.** The hint now says that. Your captains, when they lead, do that: 0 of 16 before, 10 of 16 after.

**Spears.** Same price and wage as swords of the same rank, but less health, a weaker and slower blow and a worse block: about 40% weaker before the what-beats-what table was even applied. I raised their base numbers so the gap is about 25%. Eight battles each, opening plan:

| Your army | Their army | Before | After |
|---|---|---|---|
| 18 spears, 6 bows | 12 horse, 8 swords | 2 to 3 | 7 |
| 18 spears, 6 bows | 18 swords, 6 bows | 0 | 0 |
| 20 spears | 20 swords | 0 | 0 |
| 18 spears, 6 bows | 14 bows, 8 swords | 0 | 0 (closer) |
| 18 swords, 6 bows | 12 horse, 8 swords | 0 to 1 | 2 |

Spears now do the one job they are for. Swords still rout them at equal rank, as asked ("sword beats spear"); it is a rout, not a contest, and softening the table did not change that when I tried it, so I left the table alone.

**Synergies at a measure of 12** (hero about 540 power, eight battles each): none: 8 of 8, 39 s, hero ends at 38% health. One: 8 of 8, 3.0 bursts a battle, 28 s, 68%. Two: 8 of 8, 2.6 bursts, 29 s, 46%. One burst on twenty fresh soldiers: 32% of their health, none killed. Gates: 206 kills in 90 s without, 221 with, 11 bursts. I looked at the field screenshot: the ring and the name show, but the little meter under the name is hidden while a message banner is up.

**The card after this cycle** (two runs, real lords): "even" 32 of 48, "you have the edge" 42 of 48, "no match for you" 40 of 44.

**Doubts.**
- "Even" at two in three is too easy; my own limit was 40 to 60%. I did not refit, because at the same time four "no match" fights were lost: the card's error is by lord, not a general tilt, and a general nudge would make the second problem worse. That is next.
- A synergy still shortens a battle by about a quarter.
- Bold captains: wall nearly always wins, opening plan mostly loses. Not touched this cycle.

**Not done.** The card lord by lord; the bold-captain balance; the hidden meter.

## Cycle 63, 30 December 2026: the plan a battle opens with was a losing plan

**Why.** Last cycle a mirror match (the same mixed army on both sides) went 3 of 12 for the player on the plan every battle opens with.

**What I found.** It was worse than that. Against each kind of enemy captain, forced in turn, "advance in line" won 0, 0 and 1 of 12. The two sides are treated alike: given the enemy captain's own plan, the player's side won 5 of 12. The loss was in the plan:
- the line walked to within 30 paces before charging, while the enemy charged from 130;
- the horse rode round the right and was killed by spears, every battle, while theirs charged into the foot. Four horse decided a battle of fifty-six.
The shield wall had a like fault: its horse stood on the wing all battle. One win in twelve against a bold captain.

**What changed.**
1. An advancing line breaks into its charge at 110 paces. Both sides.
2. "Advance in line" keeps the horse back. Horse told to wait goes in by itself a moment after the lines meet (said on screen, once). This holds for the wall too.
3. Your captains, when you let them lead, answer a careful enemy by advancing with the horse kept back. The hint about careful captains now says that.

**Measured** (mirror match, twelve battles a cell, player's wins):

| Enemy captain | Advance in line, before | after | Shield wall, before | after | Captains lead, before | after |
|---|---|---|---|---|---|---|
| Bold | 0 | 1 to 3 | 1 | 11 to 12 | 8 | 7 |
| Careful | 0 | 5 to 7 | 1 | 2 | 2 | 5 |
| Slippery | 1 | 5 | 9 | 12 | 10 | 10 |

So each captain now has an answer: hold against the bold, go forward against the careful. The card against real lords after the change: "even" 14 of 24, "you have the edge" 18 of 20, "no match" 19 of 20. Left as it is.

**Doubts.**
- Twelve a cell swings by about three; where I ran a cell twice I give both.
- Against a bold captain the opening plan still loses most of the time, and the wall wins nearly always. That is the intended answer and the hint says so, but 11 of 12 is lopsided, and a player who never reads the hint will lose to bold lords.
- A wall also beat the slippery captain 12 of 12, though his hint says standing still feeds him. I forced that temper on an army with few bows; real slippery captains have many. Not measured, and I do not understand it yet.
- The card is right on average; I have not looked lord by lord since the change.
- I spent most of the cycle on wrong guesses (spears not watching for horse was one; a change for it did nothing and is out).

**Not done.** Spears as the weakest kind to lean on; the synergy table at a measure of 12 and its screenshot; real slippery captains.

## Cycle 62, 30 December 2026: three things measured, one change tried and withdrawn

No code changed this cycle. The automatic runs for the last version (eb810b9) were green, play test and Android.

**The card after the last three changes.** Real lords, 72 battles: "an even fight" won 13 of 24, "you have the edge" 21 of 24, "no match for you" 24 of 24. Left alone.

**Squads heading for the kind they beat.** I made every squad, on both sides, prefer an enemy of the kind it beats when one was nearly as close as the nearest. In a mirror match (ten swords, eight spears, six bows, four horse a side) battles got longer, 66 to 95 seconds on the default plan and 96 to 112 with captains leading, and the player's side did no better: 11 of 24 before, 5 of 24 after. Squads crossed in front of each other to reach their favourite. I took it out. Each soldier already picks his own target by the table, and that is enough.

**What a mixed army does** (default plan, same rank, eight battles each):

| Your army | Their army | Won |
|---|---|---|
| 18 swords, 6 bows | 18 spears, 6 bows | 8 of 8 |
| 18 spears, 6 bows | 18 swords, 6 bows | 0 of 8 |
| 12 horse, 8 swords | 14 bows, 8 swords | 8 of 8 |
| 18 spears, 6 bows | 12 horse, 8 swords | 2 of 8 |
| 18 swords, 6 bows | 12 horse, 8 swords | 0 of 8 |
| 18 spears, 6 bows | 14 bows, 8 swords | 0 of 8 |

So what you bring matters a great deal. Spears alone do not answer a horse army that also has swords: the swords cut the spears down. That is the table working, but it means spears are the weakest thing to lean on.

**Enemy lords do not run ahead and die.** Six real lords with their real hosts, six battles each: none fell within six seconds of the lines meeting. No change.

**Two things I must correct.**
1. Since cycle 47 I have written that my battle tests press the "auto" plan. The button my scripts looked for does not exist, so the press did nothing and every test ran the plan a battle opens with: "advance in line". That is active play, not the passive wall that misled cycles 40 and 41, so the conclusions stand; but "auto" was the wrong word. The real switch is "Let the captains lead".
2. In the mirror match the default plan won 3 of 12 against the enemy captain, and "Let the captains lead" won 8 of 12. A player who presses Begin without orders is at a disadvantage against an equal army. The card is fitted to that plan, so its words stay true, but it suggests the opening plan could be better.

**Doubts.** Twelve battles a cell is few; the mirror numbers swing. Against single lords rated "even" the results ran from 0 of 6 to 6 of 6: the card is right on average and wrong lord by lord, the strongest lords being harder than it says.

**Not done.** Making the opening plan as good as the captains; the card lord by lord.

## Cycle 61, 30 December 2026: why the hero fell, and a clock that was never reset

**Why.** Last cycle's test showed the hero falling in every battle, synergy or not.

**What I found.** Two things, one on top of the other.
1. On "advance" your own squad is faster than your foot, arrived alone, and was shot and swarmed.
2. A real fault: four battle clocks (when the lines met, the last blow, the last nudge, a rally's end) were not reset when a new battle opened. From the second battle of a sitting, the game believed the lines had already met. That is why the first battle of every series looked fine and the rest did not, and it would have defeated the fix for the first point.

**What changed.** The clocks are reset. Your squad now keeps a few paces behind your leading foot until the lines meet, then goes in.

**Measured** (hero with an equal-rank company of 28 against 26, "advance in line", eight battles each):

| Hero power | Before: hero fell | After: hero fell | Health left after | Battle length before / after |
|---|---|---|---|---|
| about 140 | 8 of 8, at 9 s | 0 of 8 | 72% | 55 s / 40 s |
| about 250 | 8 of 8, at 9 s | 0 of 8 | 56% | 65 s / 40 s |
| about 480 | 8 of 8, at 10 s | 1 of 8 | 69% | 45 s / 38 s |

Holding the hero back by hand kept him at full health but out of the fight altogether; the new rule is between the two.

**Synergies, measured again with the hero alive** (power about 490, eight battles each):

| Synergies | Won | Bursts per battle | Length | Hero health left |
|---|---|---|---|---|
| none | 8 of 8 | 0 | 35 s | 68% |
| one | 8 of 8 | 4.3 at a measure of 8 | 26 s | 88% |
| two | 8 of 8 | 3.5 at a measure of 8 | 23 s | 93% |

A quarter to a third off the length of a battle is strong, and four bursts in 26 seconds is busy, so the field measure is back to 12 (about three a battle; not re-run). One burst on twenty fresh soldiers in reach: 29% of their health, none killed. Gates at a measure of 36: ten bursts in ninety seconds, kills 211 without and 213 with.

**Doubts.** Every series of battles I have run in one page since the start carried the stale clock after its first battle. What it touched before today was small (when a reserve counts as fresh, one warning), so I do not think earlier conclusions move, but I have not re-run them. Enemy lords still run ahead of their own foot; that makes them easier to catch than they should be, and fixing it would change the odds on the card, so it needs measuring first. A synergy holder ends battles with more health than without; with two synergies he is hard to hurt.

**Not done.** Captains and the "auto" plan using what-beats-what; mixed armies by kind; the card's "even fight" re-checked after this cycle's two changes. Next cycle.

## Cycle 60, 30 December 2026: synergies act by themselves

**The owner said:** synergies "should be passives as I said but with an active effect to them ... their basic attacks have passive lightining imbued and a poison aoe around them and after a certain threshold of attacks or kills, they unleash the skill automatically."

**What changed.** A synergy you hold now does three things, in field battles and in gates.
1. *Imbue.* Your blows carry both elements. (In field battles they already did; gates did nothing with synergies before.)
2. *Aura.* Once a second, both elements work on whoever stands near you: fire burns, lightning leaps, wind throws back, divinity mends your side, ice freezes, steel cuts, poison poisons, chaos curses.
3. *Unleash.* Your blows and kills fill a small measure shown under the synergy's name. When it is full the synergy goes off around you by itself, the name is called out, and the measure starts again. With several synergies they take turns.
It is built from the two elements, so all 28 pairings work. The tree's description of a synergy states the three parts with their numbers.

**Measured** (a late-game hero, power about 590, with 28 rank-4 soldiers against 24; eight battles each):

| Synergies held | Won | Bursts per battle | Length |
|---|---|---|---|
| none | 8 of 8 | 0 | 46 s |
| one | 8 of 8 | 0.6 at a measure of 12 | 37 s |
| two | 8 of 8 | 1.0 at a measure of 12 | 40 s |

One burst a battle is too rare to feel, so the field measure is now 8; I have not re-run the table at 8. One burst on twenty fresh rank-4 soldiers standing in reach took 35% of their health and killed none: it softens a line, it does not delete it. In a gate, ninety seconds: 178 kills without a synergy, 216 with one, and a burst every six seconds at a measure of 24; I raised it to 36, about one every ten seconds.

**Looked at.** A burst in a field battle and in a gate at phone size: rings in both elements' colours, the name called out, the measure under the name. The name sat over the message line in the field; moved lower, not re-shot.

**Doubts.** In that test the hero fell in every battle, with or without synergies, though the battle was won. That is the "auto" plan sending the hero in with the line, and it limits how many bursts anyone will see; it wants its own look. The aura is small in the field (6% of a blow a second) and may not be noticed. Companions and enemy lords do not have synergies; only you do. Numbers are a first guess, as the owner's example was.

**Not done.** The table at the new measure; a sound for the burst (the slot exists, the art worker has the name); the enemy captain and the "auto" plan using the what-beats-what table; mixed armies measured by kind.

## Cycle 59, 30 December 2026: what beats what

**The owner said:** "we should still add a rock paper scissors dynamic. For example sword beats spear, spear beats horse. But way more in depth, elite spearmen don't lose to low tier swordsmen for example."

**What changed.** One table says how much harder each kind of soldier hits each other kind. Swords beat spears. Spears beat horse and beasts. Horse beats bows, mages and, a little, swords. Bows beat spears. Mages beat swords. Beasts beat bows and mages. Rank outweighs kind: the edge shrinks with every rank the victim stands above the attacker and is gone at three. Leaders and companions are outside it. You are told in two places: tap an enemy group in battle, and the company page.

**Measured.** Twenty against twenty, no leaders, twelve battles a row, sides swapped half the time.

| Pairing | Result |
|---|---|
| Swords v spears, same rank | swords 12 of 12 |
| Swords v spears one rank higher | spears 12 of 12 |
| Spears v horse, same rank | spears 12 of 12 (before the change: 7 of 12) |
| Spears v horse one rank higher | horse 12 of 12 |
| Horse v swords, same rank | horse 12 of 12 |
| Horse v swords one rank higher | swords 12 of 12 |
| Horse v bows, same rank | horse 12 of 12 |

So the triangle is clean at equal rank, and one rank up turns each pairing over.

**Doubts.** It is clean to the point of bluntness: at equal rank the right kind wins every time and keeps most of its men. Real battles mix kinds, which softens it, but I have not measured mixed armies kind by kind. Bows and mages alone lose to anything that reaches them, as before; their edge only shows behind a line. The card's odds do not know about kinds: in a short re-check "an even fight" was won 17 of 24 (it was 24 of 48 before), so the test company happens to counter lords' hosts, or the card now reads a little low. Enemy captains do not yet choose their targets by this table beyond the nearest-target weighting.

**Not done.** Synergies as passives with an automatic active effect: next cycle. Teaching the enemy captain and the "auto" plan to send the right kind at the right kind.

## Cycle 58, 30 December 2026: the handoff trimmed, the walkable streets retired

**The owner said:** "Yes, trim the handoff and retire the old screens."

**Handoff.** 160 KB down to 26 KB. A new "Start here" says where the work is, what to read, what the owner wants now, and the rules for code. Everything older moved, unchanged, to `reports/Handoff archive.md`.

**Old screens.** The walkable town streets are removed; entering a place opens its page at once. The old one-against-one battle screen turned out to be already out of the player's reach (every duel of yours opens the arena); what is left of it serves only fights the Watcher watches, so I left it.

**Measured.** Play test passes. The game is one script and about 16 KB lighter.

**Doubts.** People in a town are now met only through the page's lists, as before the streets existed. Nothing else leaned on the streets that I could find.

**Next, on the owner's word:** a rock-paper-scissors dynamic between troop kinds in which tier still counts; then synergies as passives with an automatic active effect.

## Cycle 57, 30 December 2026: town pages made one list; the owed soak

**Code.** A town's page was five layers in four files; it is now one function and a list of five named rules. Play test passed afterwards. I read the five layers on entering a gate and left them: they are not additions but each needs to look at the gate before the one below removes it, so a list would change what happens.

**Soak.** 1,000 random taps in two runs: no errors. A life carrying the new fields (struck faction, hunter, guild membership) saves and reloads intact; a save without them loads and the caught card still works.

**Sound.** With the art worker's 73 clips: every slot my code fires plays or falls back without error. A fifteen-second gate started 43 clips, six in the busiest second. I cannot hear them; whether the mix is pleasant on a phone speaker is for the owner's ears.

**Illustrated combat.** One field battle at 60 frames a second, looked at; orders and the reserve button show.

**Automatic runs.** The last pushed version (0713be7) was green, play test and Android.

**Doubts.** None new.

**Not done.** Four functions remain four or five layers deep (`enterGate` deliberately). Trimming the handoff and retiring the doubled town and duel screens wait for the owner, as does the hero scale-down question.

## Cycle 56, 30 December 2026: the caught card looked at; a day passing made one list

**Looked at.** The card when a lord runs you down, scrolled to its end at phone size; the confession result; the tavern back room. All read cleanly and the chances are on the buttons. No errors.

**Chances by stat.** A lord's Wit and Agility are far above a beginner's (a middling lord: 160 and 190; a new character: about 15). I had weighted the lord's side on top of that. I took the weight off, so equal stats give 50%.

| Your stat | Talk, middling lord | Talk, great lord | Slip, middling | Night robbery, 12 guards |
|---|---|---|---|---|
| 5 | 17% | 13% | 9% | 20% |
| 15 | 26% | 20% | 17% | 32% |
| 40 | 36% | 30% | 26% | 45% |
| 80 | 44% | 37% | 34% | 54% |

**Code.** The passing of a day was six layers in four files. It is now one function and a list of seven named rules. Play test passed before and after; a two-year played life and the hunter test behave as before. The automatic runs for the last version (3286df4) were green, play test and Android.

**Doubts.** A specialist only passes 60% once their stat is above the lord's, which a first-year character's will not be. That fits "this is fair", but if talking should be a beginner's real way out, the curve wants to be flatter still. Five other functions are still four or five layers deep.

**Not done.** The longer soak and save reload from cycle 53's list; the illustrated combat look. Trimming the handoff and retiring the doubled screens wait for the owner.

## Cycle 55, 30 December 2026: the code, assessed

**Why.** The owner asked for an assessment of the whole code and to make sure all is in order, and asked whether the failing smoke tests are bad.

**What I found.** The code works and can be built on. Its one risky habit is layering: 139 wraps over 87 functions, six deep on the passing of a day. One function was silently defined twice; one was never called. Full findings and recommendations: `reports/director/Code assessment.md`.

**What I did.** Removed the two dead functions. Added a one-second structure check that runs before the play test on every push. Named the hunting rule so it can be tested on its own. Wrote a rule into the handoff: no fifth layer on any function.

**The failed check.** The version before this failed its automatic check. My check was wrong, not the game: it assumed which lord would ride out, and on the test machine's world a nearer one did. Corrected. 7 of the last 100 runs failed; the Android build stayed green throughout.

**Doubts.** The structure check reads names with a simple rule and could miss an unusual declaration. The handoff file is too long and I have left it, because the art worker writes to it daily.

**Not done.** Flattening the deepest chains; retiring the doubled town and duel systems; trimming the handoff. Each needs the owner's word or a quiet stretch.

## Cycle 54, 30 December 2026: ways out that rest on who you are; a place for sounds

**The owner said** (on being hunted): "No this is fair, just build on the option the player has, like for example charming their way out, or attacking the caravan with high stealth, or being a part of the thieves guild. Options should often be stat and percentage based. Also if a very powerful lord catches you, you should have the option to confess and surrender." And then: "chat has began work on the sound effects. Make sure there's a mapped place for it to add them. Afterwards it's time for you to make an assessment of the whole code."

**Ways out.** When a hostile lord runs you down, the card now also offers, each with its chance written on it:
- *Talk your way out*: your Charm against his Wit. If it fails, it is a fight.
- *Slip away in the dark*: your Agility against his, harder with a large company. If it fails, they are on you.
- *Confess and surrender*, when his host would crush you: a quarter of your gold as a fine, your company keeps its arms, his faction stops hunting you and opens its gates.
A caravan can now be *robbed by night*: Agility against the number of guards. If it works you take most of the strongbox and nobody knows who; if not, the guards fight and the owners know.
*The thieves' guild*: once you have robbed someone, any town's tavern has a back room. 120 gold to join; fifteen more in a hundred on slipping away and robbing by night.

Measured with a new character (power 80, 25 soldiers) caught by a middling lord: talk 28%, slip 14%; forty tries each gave 8 and 10 successes. Night robbery of a twelve-guard caravan 24%, 39% in the guild; 15 of 40 worked, about 87 gold a time.

**A place for sounds.** `SOUND.md` is the map, built like the artwork guide. A clip saved under `www/snd/` with a slot's name is used; with no file the game plays the sound it always made. A broad file covers a family (`wpn.ogg` for every weapon) until finer ones arrive. Weapons in battles, weapons in gates, signature skills and town services now ask for their own slots. No sound files exist yet; that is the art worker's.

**Doubts.** The chances lean on stats that grow with power, so against a great lord a beginner's chance is small even after I softened the curve. The fine for confessing is a quarter of your gold whatever you did. Gate weapon swings are silent until a file exists, by choice: a synthesized clash every swing would be a nuisance.

**Next.** The assessment of the whole code that the owner asked for.

## Cycle 52, 30 December 2026: the card holds against real lords; a struck faction sends someone

**The card against real lords.** Twelve real lords across two worlds, each fought at three company sizes chosen so the card read about 1.0, 1.35 and 1.75; four battles each, active play, 144 battles.

| the card said | won |
|---|---|
| about 1.0 ("an even fight") | 24 of 48 |
| about 1.35 ("you have the edge") | 46 of 48 |
| about 1.75 ("no match for you") | 48 of 48 |

That is what the words promise. I changed nothing.

**Being hunted.** I made a faction hostile and waited forty days with thirty soldiers. Nobody came. Hostile lords did run you down, but only if you wandered within a day's ride of one; from across the island, striking a faction cost you its gates and nothing else.

**What changed.** Once a week, a faction you struck in the last thirty days sends its nearest lord afield (within 120, and only one who rates you a clear win) to find you for twelve days, and you are told who is coming and with how many. In the same test afterwards a lord caught me on day six. A town's walls, buying peace, or time all end it. With last cycle's peace gift this makes a small loop: strike, be hunted, fight, hide or pay.

**Doubts.** I have not played the caught encounter through by hand to see how it feels to be run down by forty men with thirty. A weak player who raids one caravan is now hunted by a lord he cannot beat; the gift (480 gold) or a town is the way out, and the warning says who is coming. That may be harsh in a first month.

**Not done.** Nothing left over this cycle.

## Cycle 51, 30 December 2026: a way back to peace, and a slip of mine put right

**Why.** Last cycle showed that attacking a lord makes his whole faction your enemy. I looked at what that means and how it ends.

**What I found.** It never ended. A faction you struck shut every gate it holds to you for good; the only road back was to save one of its towns from somebody else's siege. One raid on a caravan could close a third of the map for the rest of a life.

**What changed.**
- *Time.* A faction you have not struck for twenty days cools by one point a day. From the usual depth that reopens its gates after about forty days in all, with a line of news when it does.
- *A gift.* At any shut gate you can send a gift and ask for peace: about 480 gold after one attack, more if you have struck often. It ends the hunt and opens the gates at once, though they stay cold. Not within a week of striking them, and not while your own faction is at war with theirs.
- Both are covered by a check.

**A slip of mine, put right.** In cycle 46 I wrote that scaling heroes down touched field battles only. It did not: gates and duels build the player from the same figures, so any leader above power 120 was also weaker in gates and against duellists. A new life (power 80) was unaffected, which is why my gate tests did not show it. The scale-down now happens only as a unit joins a field battle; gates and duels have full strength again, and a check holds that.

**Checked.** Duels against all four styles with four weapons: all won, 33 to 80 seconds, as before. Gate lords: 52 of 56 closed, as before.

**Doubts.** Forty days and 480 gold are guesses. I have not watched a hostile faction's lords actually hunt the player over weeks.

**Not done.** The table of card odds against real lords (24 fights); it is first next cycle.

## Cycle 50, 30 December 2026: what beating a lord gets you

**Why.** Lords can now be beaten. The question was whether it is worth doing.

**What I did.** Put a company of eighty beside the lesser lord the card rated best, attacked through the game's own path, let the battle run actively, and tried each way of dealing with him. Six fights in two runs.

**What happens.**
- Attacking a lord who was not your enemy makes his whole faction hostile.
- Winning (five of six, 5 to 12 dead): 120 to 240 gold, 5 to 7 prisoners, a dozen soldiers ready for promotion, and his party leaves the map.
- About three times in four that he falls in the fight he is brought before you: spare him, kill him, or ransom him (about 260 gold for a lesser lord). Otherwise he gets away.
- Losing (once, to a lord of 584 with 34 men the card rated 1.45): you are taken prisoner for four days, lose a third of your gold, and the company scatters; 46 of 80 gone.

**What was broken.** Taking a lord alive paid no renown at all, and no stat gain; letting him get away paid both. Capturing was the worse result.

**What changed.** Beating a lord now pays renown by his power (double for the head of a faction), whether or not you take him, on top of the usual renown for the battle. If his faction is at war with another, that other faction hears of it and thinks a little better of you. For a lesser lord at tier 1 that is about 8 renown where a band gives 1 to 3. A check covers it.

**Doubts.**
- One loss at a rating of 1.45 means the card is still too kind against some lords; six fights do not say which.
- Gold from a lord (about 500 with ransom) is less than a good gate (about 2,200). Renown and standing are now the reason to do it, which seems right for a lord, but there is still nothing lasting: no land, no title. Taking a town does give those and already exists.
- I did not see his faction send anyone after me in the ten days that followed. I did not look hard.

**Not done.** A full two-year life that hunts lords by itself; whether factions answer an attack.

## Cycle 49, 30 December 2026: the odds refitted to active play

**Why.** After the two faults found in cycles 47 and 48, everything fitted earlier needed checking with the player's side actually fighting.

**Measured.** The same 31 kinds of fight as cycle 40, under active play. The card was now too gloomy: fights it rated 0.7 to 0.95 were won every time. The earlier fit had learned from a line that stood still.

**What changed.**
- The odds: a soldier's worth grows more slowly with rank than I had it (power 0.65, was 0.85); bows no longer marked down. Of the 31 kinds of fight, all but one now fall on the right side. Against three real lords in a fresh world the card was right in 8 of 9 rows; the miss was a caster, so caster leaders weigh more again.
- Warbands gather to 70 to 100% of your strength by the new measure (was 60 to 90% by the old).
- A guard: no unit may enter a battle with a broken number; it is mended and the fault written to the console.
- I looked through the other places that alter a unit before battle (gear, skills) for the same fault as the cautious characters; they are sound.
- "State of the game" above is rewritten.

**Checked and left alone.** The small-battle reserve tests and the played lives already had the player's side on automatic, so their numbers stand, except where an unkillable leader was in the fight.

**Doubts.** The card now overrates a great caster lord caught alone (says 0.8, forty soldiers win). He is never alone in the game. Twelve battles a cell.

**Not done, again.** The played life that goes after a lesser lord. It has slipped three cycles; it is first next time.

## Cycle 48, 30 December 2026: some lords could not be killed at all

**Why.** Last cycle's table used lords I built by hand. This one tested the world's real lords, with their real hosts, under active play.

**What I found.** The first run was absurd: ninety soldiers against a weak lord with twenty-four men, and every one of the ninety died, eight times in eight. Tracing one battle showed the lord's health was not a number. No blow could lower it. He could not die, and because the sum that decides when an army breaks included him, neither side could ever break either.

**The cause** is a real fault in the game, there since 29 December: any of the 101 authored characters whose nature is cautious was given extra health by multiplying a value that had not been set yet. Every cautious authored character, as an enemy leader or a companion, was unkillable in a field battle, and battles with one in them were fought to the last soldier. This, together with the passive shield wall found last cycle, is where "a lord is a one-man army" came from. It is fixed, a second guard is in the battle itself, and a check now fails if any character enters a battle without real health.

**Measured after the fix** (real lords and hosts, your company of rank 2 and 3, active play, eight battles each, two worlds):

| lord | host | you bring 40 | 60 | 90 |
|---|---|---|---|---|
| 333, caster | 39 | 0 | 7 | 8 |
| 360, shield | 29 | 8 | 8 | 8 |
| 593, shield | 23 | 5 | 8 | 8 |
| 602, caster | 34 | 0 | 0 | 6 |
| 1,077, shield | 28 | 0 | 0 | 2 |
| 1,079, striker | 28 | 0 | 0 | 8 |

A proper ladder, and a winnable one: a company you can have in two years beats the lesser lords, and ninety can beat most. Casters are the hard ones. The card's odds agreed in 15 of the 18 rows; the misses were both casters, so the card now weighs a caster leader more.

**Doubts.**
- Anyone who has played a battle against a cautious authored lord since 29 December met an unkillable enemy. Nobody reported it, which says how little hands-on play there has been.
- The owner's scale-down of heroes was decided on findings that were two faults of mine and the game's, not the design. It is still in. With the faults fixed, I would ease it back if asked; I have not, because it was their word.
- Two worlds, eight battles a row.

**Not done.** Re-checking warband fights under active play; the played life that goes after a lesser lord.

## Cycle 47, 30 December 2026: a correction about lords, and a line that fights as one

**The correction.** In cycles 40 and 41 I reported that a lord alone beats forty soldiers every time, and asked the owner what to do about it. That was mostly wrong, and the mistake was mine. Every one of those test battles gave my side the "shield wall" plan and then nobody gave another order, because the test has no player. The wall stood still. Against bands that charge, that is fine. Against a lord's careful captain it is not: his bows stand out of reach and pick one squad to death for three minutes, then he attacks what is left. I measured a standing target and called it the lord's strength.

With my side fighting actively (the game's own captain giving my orders), even at the old strength a lord of power 1,000 alone fell to forty soldiers in fourteen seconds, killing seven. The lord was never a one-man army. What decides a battle against a lord is his host.

**What that means for last cycle's change.** The owner asked for heroes to be "slightly scaled down, so the battles have weight to them". That is done and I have left it as it is: under active play it makes a small difference (the same lord now kills three before he falls, not seven). But the owner decided on a picture I got wrong, and may want it back. Undoing it is three numbers.

**What was really broken, and is fixed.**
- *A holding line fought one squad at a time.* A squad told to hold only fought what touched it; its neighbours watched. Now, the first time their soldiers reach your holding foot, every holding foot squad and your leader meet them together, once, with a line of text. Reserves stay back. The enemy's careful captains always did this.
- *A line being shot from out of reach said nothing.* It now says so once: "They will not come to you, and their bows are picking at your line. Advance, or send horse at their archers."
- *After their soldiers are gone,* your holding squads go for the lord without being told.

**Measured** (fixed lords built by role and power, hosts of rank 2 to 4, your company rank 2 and 3; four battles a cell, active play; 112 kinds of fight):
- A lord alone against forty: lost every time, at every power and role.
- A lord with fifteen men against forty: you win nearly always, except against a caster or striker of 600 or more.
- A lord with thirty men: forty lose every time; sixty win against a lesser lord and lose to a great one; ninety win nearly always.
So numbers and the quality of the host decide it, and the lord tips an even fight. I think this is what "weight" means, but heroes may now feel too ordinary; see doubts.

**The odds on the card** are refitted to this: fights rated 1.2 or better were won 74 of 76; fights rated 0.9 or worse were lost 19 of 19. The earlier band battles still fit as well as before.

**Doubts.**
- The built lords have no signature skill of their own; real ones do, and will be somewhat stronger than this table.
- With a holding wall and no orders, the test still loses fights that active play wins. A player gives orders; the test does not. The numbers in cycles 39 to 46 that came from shield-wall tests (including the "ladder" table last cycle) describe a passive player and are too gloomy.
- A great lord who dies in ten seconds to forty militia when caught alone may be too little. In the game he is never alone, so it may not matter.

**Not done.** The played life that goes after a lesser lord (next cycle).

## Cycle 46, 30 December 2026: heroes scaled down on the field

**Why.** The owner answered the question from cycles 40 and 41: "They should be slightly scaled down, so the battles have weight to them."

**What I found first.** A lord decided every battle for three reasons, not one:
1. *Raw strength.* Health and blow grow straight with power.
2. *Skills that hit a crowd.* A caster's spell and most signature skills struck everyone in a wide circle for about twice the leader's blow, enough to kill ordinary soldiers outright.
3. *Fear.* An army's courage is worked out from the strength of both sides, and a leader counted as three times their power, so a lord alone made sixty soldiers feel outnumbered before a blow was struck.
With the lord taken out of an otherwise identical fight, sixty soldiers beat his host 8 times in 8; with him in, 0 in 8.

**What changed** (field battles only; gates and duels are untouched):
- On the field, power above 120 counts for seven tenths. A new leader is unchanged; a lord of 600 has about three quarters of his health and blow.
- Casters hit a little less hard (blow down about a fifth, the spell from 1.7 to 1.3 of a blow).
- Signature skills that strike an area: from 2.2 to 1.4 of a blow, over a slightly smaller circle. The mending one heals 15% instead of 25%.
- A leader weighs 1.2 times their power in the courage sum instead of 3.
The same rules apply to your own leader and companions.

**Measured after** (your company of rank 2 and 3 soldiers with a tenth horse, against real lords with their real hosts, eight battles each, three worlds):

| lord | his host | you bring 40 | 60 | 90 |
|---|---|---|---|---|
| power 158, hand to hand | 24 | 7 of 8 | 8 | 8 |
| power 343, caster | 21 | 0 | 7 | 8 |
| power 600, shield | 32 to 42 | 0 | 0 to 1 | 2 to 8 |
| power 1,030 to 1,130 | 36 | 0 | 0 | 0 |

So there is now a ladder: the lesser lords can be beaten by a company you can have in your first two years, the middling ones need ninety, and the great ones are still beyond an ordinary company. Before, all four rows were zeros.

**Doubts.**
- "Slightly" was the owner's word. The strength cut alone is slight; the skill and courage changes are what moved the results. If this is more than was meant, the dials are three numbers in `heroUnit`, `btCast` and `sigs.js`.
- Each test builds a new world, so rows are different lords each time; eight battles a cell.
- A caster lord still kills about 40 of 60 even when he loses.
- The odds on the card were fitted before this change. I nudged the leader term for ranged leaders, but the card is now rougher against lords than against bands; one fight rated 1.6 was lost 0 in 8 and one rated 0.56 was won 8 in 8. Next cycle refits it.

**Not done.** Refit of the odds against lords; a played life that goes after a lesser lord.

## Cycle 42, 30 December 2026: a soak test, and where things stand

**Why.** Sixteen cycles of changes had each been tested alone. This one tested them together.

**What I ran, and what came of it.**
- Three fresh lives of 500 random taps each: no errors.
- One life played forward a year by the self-player: no errors. It fought fifteen battles and lost four, all against warbands of about its own size (33 against 31, 28 against 26, 41 against 43, 23 against 24), losing 16 to 27 soldiers each time. The self-player chooses its fights by the old strength number, not by the odds the card shows, so this says nothing against the new odds; it does say again that an even fight lost is very costly.
- A life saved and reloaded while carrying everything new at once (a town visited three times, a tempered weapon, a charm, soldiers still finding their way back, a refused suitor, a warband on the map): all of it came back. The same save with every new field removed, as an older save would be, loaded and played on.
- Illustrated combat with thirteen soldiers and with fifty a side: 60 frames a second in the test browser, no errors, both looked at.

**One thing found and fixed.** Nine foot soldiers were split into squads of four, four and one. A squad of one is useless and looks like a mistake. Squads of a kind are now even: nine make three threes.

**Also.** A tempered weapon now says "tempered" wherever it is described. I left the other two loose ends alone: towns have no siege state that shuts the tavern, and the reserve button already says "they are not tired yet".

**Where things stand.** Nothing substantial is left that I can do well without the owner. The open matters are theirs:
1. Should a lord, and casters above all, be a one-man army on the field? (cycles 40 and 41)
2. Half an hour with the game in a hand. Everything is measured by the game playing itself.
Until one of those arrives I will check hourly for an answer and for the art worker's pushes, and do no more than keep the build green.

## Cycle 41, 30 December 2026: what one person is worth on the field

**Why.** Last cycle showed a lord alone beats forty soldiers. Before the owner decides whether that is right, they should see the other half: what your own leader is worth.

**Measured.** One fighter alone against a growing number of looters (the weakest swordsmen) or footmen (rank 2), eight fights each; "worth" is the largest number they beat at least half the time.

| who | power | worth, looters | worth, footmen |
|---|---|---|---|
| your leader at the start (fights hand to hand) | 80 | 4 | 2 |
| your leader, trained to tier 2 | 303 | 13 | 6 |
| your leader at a lord's level | 611 | 26 | 13 |
| an ordinary person in the world, an archer | 217 | 13 | |
| the weakest lord, a caster | 350 | 70 | |
| a middling lord, a caster | 592 | about 50 to 70 | |

Two things stand out.
- **You start far below everyone.** The median adult in the world has power 217; a new life has 80. The nineteen lords run from 350 to 1,120.
- **Casters are worth four or five times a hand-to-hand fighter of the same power.** A caster lord of 350 beats seventy looters alone; your leader at 611, fighting hand to hand, beats twenty-six. So "a lord is a one-man army" is partly "a caster is a one-man army".

**What changed** (small, and true whichever way the owner decides):
- The encounter card with a lord, when the odds are against you, now adds either "You might still beat him alone, if he will come out: attack, and offer single combat before the lines move" (when your power is at least six tenths of his) or "And he alone is beyond you too, for now."
- The company page says where bows and horse come from: bows at the second rank, horse at the third, or hired in a tavern. Horse was missing from my played lives because it needs two promotions of the same soldiers, not because it is absent.

**Doubts.** Eight fights a cell. I measured lone fighters; in a real battle a leader has soldiers round him, which makes a hand-to-hand leader safer and a caster even stronger. A bold lord accepts single combat whenever he is the stronger, so that road only helps a player who is nearly his match.

**Not done.** Anything about how strong heroes or casters are; that waits for the owner.

## Cycle 40, 30 December 2026: lords, and a rating refitted

**Why.** Last cycle's odds were fitted only against wild bands. I tested them against lords' armies.

**What I found.** Against three lords' armies sized to be rated 0.8, 1.0 and 1.25: 0 wins in 216 battles. Taking it apart:
- The lord alone, with no soldiers, against my forty: 0 in 10, and he killed all 41.
- The weakest lord on the island (power 346, mine 82) alone against forty rank-2 and rank-3 soldiers: 0 in 12.
- Eight rank-4 sergeants against forty mixed recruits: 0 in 10.
A strong fighter cannot be surrounded by more than a few at a time, so he is worth far more than his numbers suggest, and last cycle's rating (which assumed everyone can reach everyone) undersold rank and undersold leaders badly.

**What changed.** The rating only; combat is untouched. I ran 31 more kinds of fight (372 battles: bands, high-rank troops, lords alone, lords with men) and fitted three numbers to all of them: a soldier counts as health times blow over armour and strike time, to the power 0.85; bows, mages and horse at four fifths; a leader at half the full product. With that, every fight rated 1.15 or more was won except one (forty against sixty looters, rated 1.35, lost), and every fight rated 1.01 or less was lost except one cavalry fight. A lord is now rated at about a tenth of a starting company's chance, and the card says "they would crush you". The words moved to match: even is 0.95 to 1.2.

**In a played life after the change:** warbands still gather and are fought at 45 against 49, 52 against 43, 69 against 53; most won with 8 to 14 lost, two lost.

**Doubts.** Twelve battles a cell, one plan (shield wall), flat ground. The one bad miss (swamped by sixty) says numbers matter a little more than the fit allows. I did not let the self-player attack lords: the answer was already plain.

**The question for the owner** is in the state of the game above: whether a lord should be a one-man army.

**Not done.** The world's own wars still use the old rating.

## Cycle 39, 30 December 2026: odds you can believe, and a defeat that is not the end

**Why.** Last cycle showed the game calling a fight even that was lost ten times in ten. The player decides whether to fight on that one sentence.

**What was wrong.** The old rating counted a soldier by rank alone: a rank-4 sergeant as seven and a half recruits, a spearman the same as a swordsman. From what a soldier really has on the field (health, blow, armour, how often he strikes) and the fact that numbers count twice in a melee, a sergeant is worth about three and a half recruits and a spearman three quarters of a swordsman.

**What changed.**
- A new rating built from those field numbers, with the leader counted as half a soldier of their own strength. It decides the sentence on the encounter card, whether a band chases you or runs, and how big a warband gathers. The world's own wars between lords still use the old one; I did not touch them.
- The words: above 1.5 "no match for you", above 1.15 "you have the edge", 0.9 to 1.15 "an even fight, and either side could lose most of its people", above 0.7 "they have the edge", below "they would crush you".
- After a defeat, four in ten of those who would have been dead have only scattered; they come back three to six days later, half of them hurt. Not after a victory, not in a siege.
- A notice on screen when a warband gathers.

**Measured.** Fourteen kinds of fight, twelve each, shield wall, real field battles.

| what the game said | old rating, share won | new rating, share won |
|---|---|---|
| clearly weaker (below 0.9) | 0.85: 1 in 12; 0.89: 0; 0.92: 0 | 0.75, 0.81, 0.88: 0 in 36; 0.91: 4 in 12 |
| even (0.95 to 1.1) | 1.04: 4 in 12; 1.08: 0 | six fights from 0.95 to 1.07: 37 of 72, about half |
| has the edge and above | 1.23: 11; 1.29: 6; 1.37: 5; 1.4: 3; 1.77: 10; 1.87: 10 of 12 | 1.19: 9; 1.24: 11; 1.27: 12; 1.39: 9 of 12 |

So "even" now means about a coin flip, and before it meant losing. It is still not exact: one fight rated 1.39 was won 9 times in 12, and the same match-up gave 10 of 12 one run and 3 of 12 the next when bows were involved, which twelve battles cannot settle.

On a clear defeat of forty soldiers, about 29 fell; of those about 9 now come back.

**Doubts.** Fitted with a shield wall against wild bands only; lords' armies, with a real captain and cavalry, are untested against this rating. Bows are a guess (15 percent above their melee worth). Stragglers beyond what your company may hold are lost.

**What to try.** Read the sentence on an encounter, fight it, and say whether it told you the truth.

**Not done.** The same check against lords' armies. Whether the world's own wars should use the new rating.

## Cycle 38, 30 December 2026: what was the player's fault and what was the game's

I taught the self-player to promote soldiers, to train with spare actions, and to take fights the game rates as about even. Eight more lives of two years each, real actions only.

**The player's fault, not the game's.**
- *No bows after two years.* With promoting, the first bowmen appear on day 28 to 58 and about a third of the company is bows or mages by the end of the first year. No horse in two years, in any life; the villages near a new life do not lead to cavalry early.
- *Stuck at tier 1.* Tier 2 needs power 250 and renown 45. Renown passes 45 in the second month; power is the wait. A player who trains with spare actions reaches tier 2 at about a year and a half. Slow, but it moves.

**The game's fault, three things.**
1. *Nothing to fight.* An island has about nine bands. In one world they sat unchanged for four months; in another the lords killed them down to one. So last cycle's change (new bands sized to you) almost never fired, because new bands were rarely made. One life fought no battle in two years. **Now:** once a week, if you lead twelve or more and nothing on the map is half your strength, one band out of your sight gathers into a warband of 60 to 95 percent of your strength, and you hear of it.
2. *The strength the game tells you was wrong.* Forty peasants against forty looters was rated dead even and lost ten times out of ten. Peasants are spearmen; on the field a spearman has less health, a weaker blow and half the armour of a swordsman of the same rank, but both were rated the same. **Now** spearmen are rated at three quarters. The rating is still generous: fights rated 1.0 to 1.15 were won about one time in five to one in two, depending on the plan; rated 1.3, ten in ten.
3. *"Let the captains lead" had no answer to a wild band.* It attacked. A shield wall did best in my trials (5 of 10 against 2 of 10). **Now** your captains hold a line against a wild band, as they do against a bold captain. I could not show this alone changed the result (3 of 20 after), so treat it as unproven.

**After the changes** (three lives, two years, 39 field battles): fights of like size now happen: 34 against 29, 33 against 39, 45 against 41, 55 against 55. Of the 14 fights rated below 1.5, 9 were won and 5 lost, and the losses were real, 24 to 32 soldiers. Every life survived its defeats and rebuilt: one fell to 14 soldiers and was back to 33 two fights later.

**Doubts.** The rating needs fitting properly to who wins; I moved one number. A lost battle costs most of a company, which may be too much for a fight the game called even. The warband's notice is a line in the chronicle, easy to miss.

**What to try.** Lead thirty, wait for word of a warband, and fight it with a shield wall, then with a charge.

**Not done.** Fitting the strength rating to results. Horse in the first two years. Lords' armies in a played life.

## Cycle 37, 30 December 2026: two years of a life, played forward

**Why.** Last cycle I guessed that money was what kept a company small. This cycle I had the game play five lives forward for one or two years, through the real actions only: close gates of its rank, take postings, recruit in villages when three weeks of wages were covered, buy food, fight bands the game rated weaker, rest when hurt.

**What it showed. My guess was wrong.**
- Money is easy. The first gate pays about 120 gold. After one month a life had 330 to 680 gold and a company of 25 to 31, which was the limit. After two years: 56 soldiers, 1,200 to 2,000 gold, wages of about 112 a week paid without trouble. Gates brought in about 2,200 gold over two years, battles 1,100 to 1,600, postings 250 to 900.
- The company is always at its limit. The limit, not gold, sets its size.
- **The opposition was the problem.** Bands on the map were 4 to 18 strong for the whole two years, while the company grew from 23 to 56. All 38 field battles in the three two-year lives were won. They were walkovers: 35 against 8.
- Every soldier was still on foot after two years. Bows and horse come only from promoting, which my player never did; a person would, but nothing pushes them to.
- The lives stayed at tier 1 throughout. One life in five died (in a gate).

**What changed.**
- Once you lead twelve or more, four in ten of the new bands on the map are raised to something like your own size (half to about the same). A small company still meets only small bands. After the change, the same player met bands of 28 and 32 against its 36 and 58, alongside the small ones.
- The deployment hint now says plainly that with fewer than sixteen soldiers, holding a squad back costs more than it gives (measured last cycle).

**Doubts.** My player only attacks what it is told is weaker, so it still won everything; I have not measured an even fight inside a played life. Bands stronger than you come after you; I did not check how that feels at fifty soldiers. The second life after the change fought only three battles in two years, so the map is not full of fights either way. Staying at tier 1 for two years may be a fault of my player (it never trains) or of the game; I do not know which.

**What to try.** Play a life to thirty soldiers and say whether there is anything on the map worth being afraid of.

**Not done.** A nudge to promote soldiers so that bows and horse appear. Looking at why a life sits at tier 1. Lords' armies as opponents in a played life.

## Cycle 36, 30 December 2026: how long until a real battle

**Why.** I rebuilt battles for a hundred a side without checking when a life gets there. I went and looked.

**What I found, from three fresh lives with no shortcuts.**
- A new life has 100 gold. Volunteers cost 12 each, so the purse buys 8 peasants, all on foot, and leaves 4 gold against a weekly wage of 16.
- A new life could lead 16 soldiers at most. The limit grew by 8 a tier, 3 a rank, and one for every 12 renown. A hundred was only possible at the very end of a life.
- The bands on the map at the start are 5 to 10 strong, with a "wild" captain.
- So the first battle of a life was one squad of eight against one mob. No squads to place, nothing to hold back, no kinds of troop. None of what the last ten cycles built was in it.

I did not play a life forward for years as I had planned; these facts were enough to act on, and they came from the real actions (riding to the three nearest villages and recruiting).

**What changed.**
- A small company is split finer: under 16 soldiers into fours, under 30 into fives, under 60 into eights, tens above that. Eight peasants are now two squads; twenty are four.
- A new life can lead 24, and the limit grows by 12 a tier instead of 8. The end of a life reaches about 140, of which a hundred take the field and the rest wait.

**Measured** (the game playing itself, same troops each side, attacking):
- 16 a side against a bold captain: 8 of 16 won with nothing held back, 16 of 16 with one squad held and sent in when ripe.
- 24 a side: 10 of 16 without, 14 of 16 with.
- 8 against 8: 16 of 20 without, 11 of 20 with. 12 against 12: 11 of 20 without, 9 of 20 with.
So below about sixteen, holding half or a third of your people back is a mistake, and from sixteen up it is worth it. I think that is the right way round: a reserve is something an army has, not a gang. But the button does not warn you.

**Doubts.** I raised the size of company without measuring what it does to money: wages are what really limit a company, and I have not followed a purse through a year. A first battle is still eight peasants; it now has two squads, which is a small thing. The first hour still does not contain a battle with a reserve worth holding unless the player earns about 200 gold beyond the start.

**What to try.** Start a life, recruit, fight the first band, and say whether it felt like commanding anything.

**Not done.** Following money and company size through a played year. A line on the reserve button for small companies. A starting company with one or two bowmen so the first battle has two kinds.

## Cycle 35, 30 December 2026: gate lords that move, and a reason to ride to one town

**Gate lords.** A lord used to walk straight at you between attacks, like everything else in the gate. Now it keeps a distance that suits it (the ones whose skill is a rush stay close, the ones that pull or drain keep off), circles there, turns the other way when it is hurt, steps in as its next attack comes due, and stands its ground for a breath after striking, which is the moment to hit it. Once it starts to break it comes straight at you as before.

**Measured.** My first version made lords keep too far away and circle too fast: arrows missed, and the fight on the lord went from about 55 seconds to about 85. I halved the circling and shortened the distances. With that, over 56 gates each way (sword and bow, the game playing itself): the old lord fell in 65 to 79 seconds and the gate was closed 53 times; the new one in 68 to 78 seconds, closed 51 times. No difference I can measure, so it has not become a chase. Whether it looks cleverer is for the eye; the self-player cannot say.

**A reason to choose a town.** Each trade's maker now does one thing for you, once a season in each town, and the town page says what to come for:
- smiths: temper the weapon in your hand, a tenth stronger for good (once per weapon)
- apothecaries: every wounded soldier back on their feet, and you
- grain: twenty days of food at a village price
- salt: eight days of food and a company in better heart
- looms: one colour for the company: morale and a little renown
- books: two days with the copyists, magic as if trained
- charms: one more "offer others" in the next gate
Town food at the stalls is still dearer than a village's.

**Doubts.** These are seven small, useful things, and which one you want does depend on what you are about to do, which is what was missing. But a world has four or five towns and seven trades, so some services will not exist in a given world. Prices are guesses.

**What to try.** Before a gate or a march, ask yourself which town you would stop at, and whether the answer changes.

**Not done.** Town people as real people. Weapon tempering shown on the item's page.

## Cycle 34, 30 December 2026: people fight differently in a duel

**Why.** The owner asked for lords and duellists to dodge rather than only come at you, and for different weapons to give different attacks. I went to see what was already there before adding anything.

**What I found.** Both exist in part, from cycle 24. A duellist already slips blows (the blue pips over their head), circles, and keeps you out of your best distance; a gate lord slips with one pip. Your own sixteen weapons already strike in four shapes (a sweep, a thrust, arrows, bolts) with different reach and rhythm. What was missing was the other side: every person in the world fought a duel with the same three attacks and the same three pips.

**What changed.** A duellist now fights by what they are.
- The quick (agility their best): four pips and they come back fast, quick on their feet, short thrusts in pairs and thrown knives.
- The strong: two pips that come back slowly, slow on their feet, a very wide swing, a broad thrust, and a leap onto where you stand. Wide and slow, so there is time to step in after.
- The gifted: stand off a little further and put circles where you are standing, three in a row, or a wide fan.
- Anyone with no clear best fights as before.
You are told which in a line when the duel opens. About a quarter of the people in a world fall in each group.

**Measured** (the game playing itself, an equal opponent, twelve duels each, four weapon shapes): it wins all of them against every style, in 33 to 83 seconds; against the old way of fighting it took 37 to 62. Against the gifted with a sword it finishes with about a third of its health, against the others with most of it. So nothing has become a chase. The self-player dodges every warning perfectly, which a thumb will not, so these say the duels can be won, not how hard they feel.

**Doubts.** The strong may be too easy and the gifted the only dangerous one. Gate lords still mostly walk at you between attacks; they slip one blow and have their own skill, but I did not change how they move this cycle. What people fight with is decided by their strengths, not by a weapon they own, because people in the world do not carry items.

**What to try.** Duel three different people and say whether you could tell them apart without reading the line.

**Not done.** Gate lords moving more cleverly. A reason to choose between towns.

## Cycle 33, 30 December 2026: playing it through, and what a duel settles

**Played through.** Two headless runs. One clicked at random for five hundred taps across every page it could reach: no errors. One was led by the hand: the opening, into a town, a field battle against a real lord on the map (91 against 51, a bold captain, a squad held back and sent in, won with 43 lost), the scene afterwards, and a person's page. No errors and no dead ends. I had forgotten that entering a town first shows the walking view, and the town page is behind its Menu button; the new town words are on that page and its rooms, not on the walking view.

**What a duel settles** (the owner's reasons for a duel, finished):
- For honour: win, and the other takes it back in front of those who heard; their contempt ends and a wronged relative warms to you. Lose, and it is repeated louder and you lose renown.
- For a hand: win, and the rival steps aside; the one it was over either looks at you differently or tells you nobody asked to be fought over, depending on what they thought of you before. Kill the rival and their family remembers. Lose, and you may not raise it again for a year.
- Out of hatred: win and spare them, and it is spent; you will never be friends but there is nothing left to fight about.
The line is added to the result you see and to your life's record.

**The top of this journal** is rewritten to be true today.

**Doubts.** The duel consequences are one step deep: nobody else in the world reacts beyond the people named. The led play-through used shortcuts to get to the town and to raise an army, so it does not prove a player gets there.

**Not done.** A marriage following from a won hand. Weapon-specific attacks in duels. Town people as real people.

## Cycle 32, 30 December 2026: people in the towns, and being known there

**Why.** Last cycle a town was a trade, a tavern and a sight, but nobody lived there and it did not notice you. The owner asked for interactions with a unique feel in each town.

**What changed.**
- Each town has someone who keeps the tavern and one maker of its trade, by name. In one world: Cinder Row has Bela Orrel the smith, and Ulf Sallow behind the bar of The Seventh Pilgrim.
- The town counts your visits (one a day at most) and remembers the last thing you did there. The page says so: "Nobody here knows your face", then "The gate guard half remembers you", then "You are known here now... Last time you rang the bell."
- From the third visit you are a regular: a tenth off the goods made there, the house stew or stories are free, and losing at the board or the arm-wrestling costs you nothing.
- The tavern's talk starts with one line that is about that town: the army outside, the tournament, its lord, or what its maker is grumbling about this season.
- A town whose name says a trade now has that trade. Salt Market is salt.
- For the art worker, at their request: under the illustrated combat an idle squad now carries a small colour mark, and only the selected squad, a reserve, or an enemy squad you just tapped shows the full badge. I looked at it with a hundred a side; the figures are visible now.

**Measured.** Nothing about feel. Checks confirm the names exist and differ, a visit counts once a day, the regular's line and prices apply, and the news line is there once.

**Doubts.** The people are names and one line each. They do not age, die, or know anyone, which in a game about a world of people who do is a thin spot. Three visits to become a regular is a guess. The regular's favours are small, like everything in towns so far.

**What to try.** Go back to the same town three times and see whether being recognised makes you prefer it.

**Not done.** Making the tavern-keeper and maker real people in the world. Signature picture in the gate and duel warning. Marriage duels having consequences.

## Cycle 31, 30 December 2026: towns that differ

**What the owner asked.** The town page worked, but every town was the same. Shops, taverns and interactions should feel unique in each.

**What changed.** The page and its rooms are as they were. On top of them each town now has:
- **A trade it is known for** (smiths, looms and tanneries, charm-makers, granaries, apothecaries, salt and fish, copyists). That kind of goods is cheaper there, another kind is dearer, and the market has a small shelf "Made in" that town with better goods of its trade, new each season.
- **A tavern with a name and a mood**, its own opening line, and one custom of the house you can take part in once a week: arm-wrestle the champion, sing for the room, eat the stew, throw at the board, or buy the old soldiers a drink.
- **One sight** that only that town has: a bell to ring, a terraced garden, a fencing school, a wall to have your name cut in, hot springs for your wounded, a dog track, a chained library.
These are fixed for each town for the whole life of a world. In the world I looked at: Redwater Ford (charm-makers, The Blind Crowns, the bell), Greywater (salt, The Red Lantern, the dog track), Cinder Row (apothecaries, The Sleeping Bell, the garden), Salt Market (looms, The Drowned Mule, the fencing school).

**What I measured.** Nothing about fun. The checks confirm every town has all three, that they do not repeat between towns, that prices move the right way, and that the actions work. I looked at the town page, the tavern and the market at phone size.

**Doubts.** A world has about four towns, so this is four flavours per life, not many. The effects are small on purpose (a few gold, a little health, a point of a stat), so a player may read the line once and never care again. The differences are words and prices; the picture at the top is still the same for every town until the art worker draws the twelve new ones I listed for them. A town called Salt Market that is known for its looms is a little silly; names and trades are not tied.

**What to try.** Visit two towns and see whether you can tell them apart an hour later, and whether you would ride to one of them for a reason.

**Not done.** People who belong to a town. Duels for marriage having consequences. Signature picture in the gate and duel warning.

## Cycle 30, 30 December 2026: the reserve elsewhere, leaders' signatures on the field

**The reserve, measured where I had not.**
- Hundred a side, attacking a bold captain: no reserve 7 of 16; sent in at 3 seconds 12, 12 seconds 13, 20 seconds 11, 28 seconds 0.
- Skirmishing against a careful captain: 8 of 12 without, 12 of 12 with.
- Attacking a slippery captain: 11 of 12 either way. Holding against a bold one: 12 of 12 either way.
- Forty a side: at first the reserve lost every time (0 of 12), because small battles are over before twenty seconds of tiring have passed. I scaled the clock to the size of the battle. Then 5 of 12 without and 4 of 12 with. So in small battles it neither helps nor hurts.
- I lowered its strength a little, because at full strength a well-timed reserve was close to always right.

**What that means.** In a big battle a reserve sent in during the right ten seconds is a real gain; sent in late it loses the battle. In a small battle it does nothing much. That seems right: the owner asked for it as a tool of big battles.

**Leaders' signatures in field battles.** Every leader except you now uses their signature on the field, on every third cast, in a plain form: a blast, a rush at three enemies, a pull, or a mending. It is named on screen when it happens. No new drawing.

**The illustrated combat.** I played a hundred a side with the art worker's new look switched on: no errors, smooth in the headless browser, squads and reserve work. My squad badges cover a lot of their figures; I have asked them in the handoff what they want.

**Doubts.** The win counts are twelve to sixteen battles each, and between two runs of the same thing I have seen 4 of 12 and 10 of 12. Treat single lines as rough. Signature effects on the field are not balanced against anything; they are sized like the casts leaders already had.

**Not done.** Signature picture in the gate and duel warning. Towns.

## Cycle 29, 30 December 2026: the reserve becomes a question of when

**Why.** Last cycle ended with the reserve never helping. I had set myself two tries at "room to fight" (only so many can strike one soldier at once) before giving that up.

**Two tries, both failed.** Limiting clean blows to two per soldier, then to one. Neither helped: no reserve 5 and 4 of 10, early reserve 2 and 2, late 0 and 0. Battles got a minute longer. Removed.

**What worked.** Fresh soldiers are now worth more the longer the others have been fighting. Sent in at the first clash they are just more soldiers. After about twenty seconds of fighting they hit three times as hard for a short while and shift heart from the other side to yours. Wait much longer and the line they were meant to save is gone.

**Measured** (even armies, both sides attacking, sixteen battles a line, two best squads of foot held back):
- No reserve: 8 won.
- Sent in 3 seconds after the lines meet: 11.
- 12 seconds: 14.
- 20 seconds: 14.
- 28 seconds: 3.
Own dead fall from 83 to about 70 in the good window.

**On screen.** The commit button now carries a line: "the lines have not met", "they are not tired yet", "nearly time", "now, while there is a line".

**The captains** still have three different answers after this change (bold: hold 8 of 8; careful: skirmish 6 of 8; slippery: attack 8 of 8).

**Doubts.** Holding a reserve and sending it at the right moment is now simply better than not holding one, in this one match-up. If that is true everywhere, it stops being a choice and becomes a routine. I have not measured it while holding a line or skirmishing, or with small armies. The button telling you "now" may also make it too easy; a player may prefer to judge it by eye. The cliff after 20 seconds is steep and I do not know how it feels with real fingers.

**What to try.** Hold your best squad or two back, watch the line under the commit button, and send them in at "now". Then try waiting ten seconds longer, to feel the cliff.

**Not done.** Signature pictures in the gate and duel warning. Signature skills for leaders in field battles.

## Cycle 28, 30 December 2026: the uneven field was my own mistake, and what that does to the reserve

**The cause.** In cycle 26 I placed both sides' squads left to right in the same order. So the far side was the near side reflected, while the horse of each side stood on opposite wings. One side's horse rode into spears, the other's into swords. It was the player who got the spears. Turned the far side round instead.

**Measured.** Same troops, same plan, sixty battles: the player's side won 18 before, 31 after.

**The captains on the even field** (eight battles a line):
- Bold: hold, 8 of 8. Attack 5 of 8. Skirmish 3 of 8.
- Careful: skirmish, 6 of 8. Hold 2 of 8. Attack 0 of 8.
- Slippery: attack, 8 of 8. Skirmish 7 of 8. Hold 4 of 8.
Each now has one clearly best answer, and they are three different answers.

**A correction about the reserve.** Last cycle I wrote that a reserve sent in as the lines meet won 6 of 10 against 2 of 10 without one. That gain was the uneven field. On the even field: no reserve 7 of 10, early reserve 5 of 10, late reserve 0 of 10. So the reserve as it stands never helps you win. It keeps one squad out of the opening, and that is all. The reason is plain once seen: every soldier can reach an enemy, so holding a fifth back means fighting five against four. A reserve only makes sense when there is not room for everyone to fight at once. That is a change to how all battles work, and I have not made it.

**Signature pictures.** The art worker finished all 54. The person page now shows the picture beside the signature skill.

**What to try.** Read the captain line, then: hold against bold, bows forward against careful, straight in against slippery.

**Not done.** Room to fight (crowding), which the reserve depends on. Signature pictures inside a gate or duel. Signature skills in field battles.

## Cycle 27, 30 December 2026: an answer for each captain, and what a reserve is worth

**Why.** Last cycle ended with four doubts: holding a line beat every captain; the careful captain's advice was untrue; I had no number for the reserve; a full army was eleven chips.

**What I found first.** The slippery captain did nothing slippery. Its bows were told to skirmish but never walked into range, so it stood and waited. That is why holding beat it. Fixed: the bows come into range, back away from what chases them, and come back.

**Each captain now has an answer** (even armies, a hundred a side, eight battles a line):
- Bold: hold a line and let them come, 8 of 8. Attacking 2 of 8, skirmishing 4 of 8.
- Careful: hold or skirmish, 7 of 8 each. Attacking 2 of 8. The advice on screen now says to send bows forward to skirmish, which is true.
- Slippery: attack, 6 of 8. Holding 2 of 8 (it was 7 of 8).

**The reserve.** As built last cycle it was a trap: holding two squads of foot back and sending them in late lost every time, because a thinner line dies much faster than a full one and the reserve stood so far back it took twenty seconds to arrive. I tried making soldiers tire so that fresh ones would matter. It did not rescue the reserve and it made the two sides uneven, so I took it out. What I kept:
- The reserve stands a short walk behind the line.
- When it goes in, those soldiers hit harder and take less for twenty-two seconds, runaways turn back, and heart moves from the other side to yours for a while.
- Measured, both sides attacking: no reserve won 2 of 10; reserve sent in as the lines meet won 6 of 10; sent in eighteen seconds later, 0 of 10. Against the careful captain while attacking, nothing helped (attacking them is wrong anyway).
- So the truth, which the screen now says: a reserve is worth having if you send it in soon after the lines meet, and it keeps your best soldiers out of the first exchange. Holding it for a dramatic late moment loses. That is a narrower thing than I hoped for.

**Chips.** Foot, Bows and Horse are one chip each when there are several squads; tapping one gives the order to all of them and opens a second row with each squad.

**A correction to last cycle.** I wrote that a mirror test showed no tilt toward either side (13 of 24). With sixty battles the player's side won 18. Its soldiers run away far more often (99 against 12 over 24 battles) and its morale is lower although it has lost fewer. I looked for the cause for some time and did not find it. It is written into HANDOFF.md as known and not fixed. It means an "even" battle is harder for the player than it looks, and that every number above is on that slope.

**Doubts.** All measurements are the game playing itself with fixed plans; a person changes orders mid-battle. The reserve numbers are ten battles a line, which is thin. The late reserve losing every time may partly be the tilt above.

**What to try.** Against a bold captain, hold. Against a slippery one, go straight in. Hold your best squad in reserve and send it the moment the lines touch.

**Not done.** The uneven treatment of the two sides. Signature skills in field battles.

## Cycle 26, 30 December 2026: battles in squads, with a reserve and a captain to read

**What the owner asked.** Bigger battles (a hundred troops as ten squads of ten), a strategy phase to place them, simple buttons for when and how they attack, a way to save the best troops, an enemy that has a way of fighting (aggressive, cautious, kite), and single combat between leaders as an option instead of the battle. Also: mind the art worker's tests, and spend nothing on graphics.

**What changed.**
- Up to a hundred soldiers a side stand on the field at once (it was 38, with the rest trickling in). They are in squads of ten, best troops in the first squads. Each squad has its own chip, place, formation and order.
- In deployment you can hold any squad in reserve. It waits at the back and ignores everything until you press "Commit the reserve".
- Four orders for everyone: Hold, Advance, Charge, Fall back. Skirmish shows only for bows, the two flank orders only for horse.
- The enemy captain is bold, careful, slippery or wild, and the deployment screen says which and what that means. A careful or slippery captain keeps a squad back and sends it when their line is failing.
- "Offer single combat" in deployment. A bold captain accepts unless clearly weaker; a careful one only if stronger and not already winning on numbers; a slippery one rarely; beasts never. If accepted the fight is the arena duel from cycle 24, and nobody else on either side is lost.
- A shield wall hit from behind now suffers for it.

**What I measured.** Even armies, a hundred a side, no leaders, each line eight battles.
- Before any change to pace, with everyone on the field at once: battles lasted 50 to 60 seconds. Too short to command. I scaled blows by the size of the battle; now 120 to 200 seconds.
- A mirror test (both sides run by the same plan): 13 won, 11 lost of 24. No built-in tilt toward either side.
- Against a bold captain: holding a line won 8 of 8; attacking 4 of 8; skirmishing 4 of 8. Against a slippery one: attacking won 8 of 8; holding 7 of 8. Against a careful one: holding and making them come won 6 of 8; attacking 1 of 8; skirmishing 0 of 8.
- I first had a bug where every soldier obeyed the first squad of its kind; the numbers above are after fixing it.
- Speed in a headless browser at phone size with 202 on the field: the flat field 60 frames a second, the 3D field about 22. The headless browser draws 3D without a graphics chip, so a phone will differ, but I cannot say by how much.

**Doubts, plainly.**
- "Hold and let them come" is the best or near-best answer to all three captains. Against the careful one that is right (their advice says so), but against the slippery one it should not be: seven of eight is too good. The temperaments are told apart more by what loses than by what wins. This needs another pass.
- The careful captain is the hardest by a clear margin. Skirmishing against them never worked, though the screen says "shoot them". I softened nothing there yet; the advice line may be promising more than is true.
- All of this is two armies of the same troops. Real armies in a life are uneven and smaller; most players will not see a hundred a side for a long while. With forty a side battles last about a minute.
- The reserve is measured only as "it works", not as "it wins battles". I have no number yet for whether committing late beats committing early.
- Eleven chips for a full army is a lot on a phone. It scrolls, but it is busy.

**What to try.** A field battle with as many troops as you have. Read the line about their captain, hold your best squad in reserve, and see whether committing it feels like a decision. Then offer single combat once.

**Not done.** Signature skills in field battles; a duel for marriage having consequences; any drawing.

## Cycle 25, 30 December 2026: signature skills, more items, and where the pictures go

**What I did, on the owner's "first order of business".** (1) Fifty-four signature skills. Each of the 14 gate lords, the 7 guardians of the legends, the 3 gods and 18 leading people of the cast has one that is theirs alone, by name; everyone else has the one of their calling. In a gate or a duel the foe uses it every fourth or fifth action: its name and what to do appear on screen, the warning is drawn on the floor, and the foe is open afterwards. A person's page names theirs. (2) Twenty-one new kinds of item, forty-one in all, each with its own effect; the eight new weapons each swing differently in a gate (a war hammer is slow and heavy, a rapier quick and long, throwing knives fast and light). (3) The slot list now shows what has no picture: 117 open slots, and 44 gate things set aside until the art style is settled.

**Also.** The owner said "Yes, make it main": main now equals this branch and I push each cycle to both.

**Measured.** Duels at even strength 50 seconds (46 before signatures); gates at equal power 7 of 8 won, at 1.4 times 3 of 8, the same as before within noise. All automatic checks pass, five new. The art worker's portrait-modes check failed in one of two runs again; not mine and not found.

**Departed from.** Nothing. No graphics were drawn, as asked.

**What to try.** Spar with one of the named people (Garrick, Hyerin, Lucan) and with an ordinary villager. Do they feel like different opponents?

**Not done or not sure.** Signatures do not appear in field battles. Fourteen patterns carry fifty-four names, so some people share a shape under different words; more patterns are cheap to add. The new items have not been balanced against the old beyond giving them effects of the same size.

**Usage.** Weekly, this model: 9%. Weekly, all models: 18%. Stop line is 75%.

**Next.** The battle rework: ten squads of ten, a deploy phase, a reserve, four orders, enemy temperaments, single combat offered between leaders.

## Cycle 24, 30 December 2026: single combat

**What I did, on the owner's words.** A duel is now fought in the gate's arena, not on the battlefield: you and one foe in a ring nobody can leave. Your weapon has a band of distance where blows land in full, drawn round the foe; too close or too far they land weak, and a foe you run from gets its breath back. The foe slips blows while it has wind (three pips over its head), finds that harder when you stand in the band, and cannot slip just after its own attack. Gate lords slip too, a little. And you can no longer challenge anyone just because: there must be contempt, a wrong done to your family, a rival for someone's hand, or nothing left between you.

**Measured.** Stand-in, eight fights each: against a foe of equal strength a duel lasts about 46 seconds (34 at 0.7 times your strength, 65 at 1.4); with bow and spear 48 and 52. The stand-in wins every one because it never gets hit, so how hard this is for a person I do not know. All automatic checks pass, seven new.

**Also.** The owner said: one version of the game, mine is the main one (D-22); bigger battles, towns kept as a page but each different, and art style may change so do not spend long on graphics. All in DIRECTIONS.md in their words. I looked at the artwork: every one of the 171 registered skill and item slots is drawn. What is missing is slots.

**What to try.** Spar with someone (no reason needed). Can you feel the band? Is the foe's slipping readable or annoying?

**Not done.** "A duel offered in place of a battle" belongs with the battle rework. A marriage duel does not yet change anything with the person it was over. Skills and weapon-specific attacks in the arena are the next step toward duels not feeling alike.

**Usage.** Weekly, this model: 9%. Weekly, all models: 17% at the last figure (01:59 UTC).

**Next.** The owner's first order of business: unique skills (bosses and named people at least one each), many more items, and the picture slots for all of it.

## Cycles 21 to 23, 30 December 2026: measuring what I shipped on a guess

**What I did.** Three things from the third list. (1) I taught the gate simulator to bring companions, and found a real fault that was there before me: companions hit with their full strength, so three strong ones killed a gate's lord in about twelve seconds and the gate was no contest. A companion now strikes at most seven tenths as hard as you. (2) Second breath now mends only after four seconds without being hit, so it rewards staying clear instead of soaking damage. (3) In battle, group badges no longer sit on top of each other, and a tap on an enemy soldier says what the group is, how many stand, and what it is weak to.

**Why.** Each was something I had shipped without a measurement, or listed as a doubt. The companion fault matters most: bringing friends should help, not end the game.

**Measured.** Stand-in, rank E, ten gates each. At 1.4 times your power: alone, 4 won; with one companion, 8; with three, 9, and the lord lasts about a minute instead of twelve seconds. At equal power everything is won either way. Favouring the companions' own gifts: 9 of 10. Second breath favoured: 9 of 12, beside Stone skin's 10 and random picks' 6; before it was 11 or 12. All automatic checks pass, four new. Android run 52652588282 (cycle 20) succeeded.

**Departed from.** Nothing. D-08 kept: companions still matter, measurably.

**What to try.** A hard gate alone, then the same kind with two companions. Is the second clearly easier without being a walkover?

**Not done or not sure.** In the real game a gate's strength may or may not already account for your party; the simulator sets it from you alone. If gates turn out too hard with the cap, raise `SV_PALCAP`.

**Usage.** Weekly, this model: 9%. Weekly, all models: 17%. Stop line is 75%. (Figure issued 01:09 UTC; none newer.) Android run for these cycles: 52654051803.

**Next.** Nothing scheduled. The third list is done; the next useful input is the owner's play log.

## Cycle 20, 30 December 2026: one thing at a time, and a wider play log

**What I did.** After the first gate the game used to open everything at once. Now the Bag appears with the first thing you carry, the Company with the first person who marches with you or the first village you enter, and ambitions with the first town. Each arrives with one line saying what it is. After twenty days everything is there regardless. The play log now also keeps how battles ended and how long they took, which answer was given on the first morning and whether the first gate was entered, and what was on screen each time the game was put away.

**Why.** The onboarding research (R6) is consistent: introduce a system at the moment the player has a use for it. "Where the game was put away" is the cheapest honest signal of where it bores or confuses, and it stays on the phone.

**Measured.** All automatic checks pass four runs in a row; two new. I also fixed one of the older checks that failed now and then because the stand-in occasionally survived a test in which it is supposed to fall. Android run 52650605111 (cycles 18 and 19) succeeded.

**Departed from.** Nothing. D-03 (plain words) and D-12 applied.

**What to try.** A new life: do Bag, Company and ambitions each turn up at a moment that makes sense, or did you look for one before it existed?

**Not done or not sure.** Twenty days may be too long or too short; the play log's "put away while" line will say.

**Usage.** Weekly, this model: 9%. Weekly, all models: 17%. Stop line is 75%. (Figure issued 01:09 UTC.) Android run for this cycle: 52652588282.

**Next.** A short third list, of things I shipped without measuring: companions in the gate simulator, then whatever that shows.

## Cycle 19, 30 December 2026: reading the battle at phone size

**What I did.** Two things I listed as doubts in cycle 9. When the side-on view pulls back and soldiers get small, every group on both sides now carries a badge above it: a square for foot, a triangle for bows, a diamond for horse, in that side's colour, with how many still stand. And after you drag or pinch the field, a "Follow" button appears in the corner; one press hands the camera back so it frames the fight by itself again.

**Why.** Shape before colour, and information at the size it will be seen, are the two readability rules that came up most often in the research (R4, R9). You command groups, not soldiers, so the group is the thing that has to read at a glance.

**Measured.** All automatic checks pass, one new. Looked at on screen at 800 by 360 with both armies and a boss in view.

**Departed from.** Nothing.

**What to try.** In a field battle held sideways: can you tell at a glance where their bows and their horse are? Drag the field away, then press Follow.

**Not done or not sure.** Badges can sit on top of each other when two groups merge in a melee. Enemy groups cannot be tapped to see what they are.

**Usage.** Weekly, this model: 8%. Weekly, all models: 16%. Stop line is 75%. (Newest figure issued 00:11 UTC; none newer.)

**Next.** Second list, item 5: revealing Company, Bag and ambitions one at a time, each when it first matters.

## Cycle 18, 30 December 2026: a companion's gift

**What I did.** Whoever walks into a gate beside you now brings one gift of their own into the level-up offers, under their name. An archer or a fighter offers "Mara's aim" (looses more often, the arrow goes through more enemies); a mage or a scholar, "Corin's fire" (the bolts burst); a priest or a monk, "Ilse's care" (mends you and throws a short ward over you every few seconds). Three ranks each. They take none of your seven kinds, because they are theirs.

**Why.** Companions were dots that followed you and fired. The build research (R12) says the offers should follow what the character brings into the run, and the attachment research (R5) says a companion matters when the player has put something into them. Choosing to make Mara stronger, by name, at the cost of making yourself stronger, is a small version of both.

**Measured.** All automatic checks pass (three runs), two new. No balance run with companions: the simulator starts a life with nobody in the party, so how much these gifts change a gate is not yet known. Android run 52648937912 (cycles 15 to 17) succeeded.

**Departed from.** Nothing. D-08 (companions with gear and skills) is extended, not changed.

**What to try.** Take one or two companions into a gate. When their gift is offered, do you take it? Can you see the difference in what they do?

**Not done or not sure.** A companion's own gear and skills still do not show in the gate. Their gift has no pairing with yours yet. Strengths are first guesses.

**Usage.** Weekly, this model: 8%. Weekly, all models: 16%. Stop line is 75%. (Newest figure issued 00:11 UTC; none newer.)

**Next.** Second list, item 4: reading the battle at phone size, and a button that hands the camera back.

## Cycle 17, 30 December 2026: the lord breaks

**What I did.** A gate's lord that is still alive after seventy seconds now starts to break: each blow against it counts for more and more, and it strikes faster. A line says so when it begins. The fight ends, one way or the other, instead of dragging. Also two gifts retuned after measuring them again with pairings in: Second breath mends a little less, and Keen eye, which was the weakest, now also makes critical hits stronger.

**Why.** Measured in cycle 11 and again today: at hard odds the lord took three to six minutes to kill in a six-minute gate. The outcome was usually decided in the first minute; the rest was waiting. The research on pacing (R9) is plain that the end of a run should be its sharpest minute, not its longest. I raised what your blows do and how often it attacks, not how hard it hits, because being killed outright by a tired lord would feel like a cheat.

**Measured.** Stand-in player, rank E. At 1.6 times your power the lord lasted 192 seconds on average before and 119 to 162 after; the longest went from 379 to 262. Wins: 7 of 8 before; 4 of 8 and 7 of 10 in two runs after, which is inside the noise of samples this small. At equal power nothing changed (most lords die before seventy seconds). Gifts at 1.4 times your power, 12 gates each: picking at random wins 6; favouring Keen eye now wins 10 (it was 4 of 10); Second breath still wins 11, so it is still the safest pick for a player who avoids everything, as the stand-in does. All automatic checks pass, one new.

**Departed from.** Nothing. D-04's lord "whose attacks can be dodged" is kept; D-13 applied.

**What to try.** Pick a gate marked "Hard" or "Deadly". When the line "It is breaking" appears, does the end of the fight feel faster and more dangerous, or just shorter?

**Not done or not sure.** A companion's own gift in the offers (the other half of this item) is not done. Second breath probably needs a different shape, not a smaller number: mending that stops while you are being hit, for instance. I would rather see the owner's play log before changing it again.

**Usage.** Weekly, this model: 8%. Weekly, all models: 16%. Stop line is 75%.

**Next.** A companion's gift in the gate, then second list item 4: reading the battle at phone size.

## Cycle 16, 30 December 2026: news you can answer

**What I did.** When someone close to you dies, marries or has a child while you are elsewhere, it is now somewhere to go. The map shows it: "Kangmin's burial · Plum Ridge · by next season". Tap it and you ride there. Arriving plays a short scene with whoever is actually there (your mother at your father's burial; the couple at a wedding): stay and sit up with them, say what the person was to you, pay for the stone; dance, give coin for the house; hold the child. Everyone present is closer to you for it. If two seasons pass and you did not come, each of them is a little further from you, and your own chronicle says so: "You were not there when they buried Kangmin. Elowen does not bring it up. That is how you know."

**Why.** Last cycle's tidings told you the world had moved; this lets you move with it. The research on attachment (R5, R6) is that people care about characters through shared events with a cost, and that an absence which is noticed does as much as a presence. It also gives a reason to travel that is not loot, and a pull against always doing the next gate: the game now sometimes asks which matters more.

**Measured.** All automatic checks pass, three new. Small news (a goat bought) asks nothing; only deaths, weddings and births of people you are tied to do.

**Departed from.** Nothing. D-11 and D-12 are what this is built on.

**What to try.** Play until a "burial", "wedding" or "child" chip appears (a few years, or sooner in a brutal world). Go once; stay away once. Did either feel like it mattered? Was two seasons the right length of time?

**Not done or not sure.** How often this happens depends on how many people you are tied to; early in a life it may be rare. The scenes are one per kind, so a second burial reads the same as the first apart from the names. Nothing yet happens later because you came or stayed away beyond the bond; the fact is stored on the person for that.

**Usage.** Weekly, this model: 8%. Weekly, all models: 16%. Stop line is 75%.

**Next.** Second list, item 2: the lord at hard odds (a fight that cannot drag for ten minutes).

## Cycle 15, 30 December 2026: arena speed measured, and a second list

**What I did.** The last item on the first list was to make the gate arena faster. I measured before touching it, with a new tool (`tools/arena-speed.js`): 230 enemies alive, blades, storm and ring all running, on a processor slowed six times to stand in for a modest phone. One frame took about 1.3 ms in the middle case and 13.5 ms at the very worst, against the 16.7 ms a frame has. So I changed nothing. The long frame I saw on the first day did not come back in 900 measured frames; it was my own measuring.

Then I wrote the second work list at the end of `reports/director/Vision.md`. In order: news you can answer; the lord at hard odds; gifts measured again and a companion's gift; reading the battle at phone size; revealing systems one at a time after the first gate; a wider play log; saves as real files when a device is at hand.

**Why.** "Measure, then pool" was the plan, and the measurement said the work was not needed. Spending a cycle making fast code faster would have been for me, not for the player. A real phone may still disagree, most likely through the drawing and not the arithmetic, so the tool stays in the repository.

**Measured.** As above. Android run 52646620798 (cycles 12 to 14) succeeded.

**Departed from.** Nothing.

**What to try.** In a long gate with the screen full of enemies, does the picture stutter on your phone? If yes, say roughly when; that is the one thing this measurement cannot see.

**Usage.** Weekly, this model: 8%. Weekly, all models: 16%. Stop line is 75%.

**Next.** Second list, item 1: news you can answer.

## Cycle 14, 30 December 2026: a second copy of every save

**What I did.** A life used to exist as one string in the part of the phone's web storage that is smallest (about 5 MB) and that Android may clear when the device runs short of space. Now every save is also written to a second, much larger store on the same device, with one older state per slot kept as well. If the first copy is missing or damaged when you tap your save, the game uses the second and repairs the first. If the phone has cleared the first store altogether, the title screen puts your saves back by itself and says so. The game also asks the system, once, to treat its storage as not-to-be-cleared.

**Why.** This was the research finding I marked as the largest risk outside play (R15, findings 44 to 48): the framework's own guide says to expect that store to be lost eventually, and the save code already had a fallback for hitting its size limit. A life in this game is the product of many hours and of relationships the player cares about; losing it is the one failure nothing else can make up for.

**Measured.** In the headless browser: wiped the first store, reopened: the save was back on the title and loaded. Damaged the save string: it loaded from the copy and was repaired. Five saves in a row cost 16 ms in all for a 160,000-character world. All automatic checks pass, two new.

**Departed from.** Nothing.

**What to try.** Nothing to do by hand: play as usual. If you ever see "Your saves were put back from the safe copy", tell the session that is working on the game, because it means the phone did clear the first store.

**Not done or not sure.** Both copies are inside the app's own data. "Clear data" in Android's settings, or uninstalling, still removes everything; "Copy save code" in the Menu is still the only way to keep a life outside the app. The stronger fix is to write saves as real files through a native plugin; I have not done it because I cannot test it without a device, and a save system should not be changed blind.

**Usage.** Weekly, this model: 8%. Weekly, all models: 16%. Stop line is 75%.

**Next.** Item 13, the last on the first list: arena speed (measure frame time with a full crowd, then pool and cull only if the numbers ask for it). After that I will write a second list from what the first thirteen taught.

## Cycle 13, 30 December 2026: comfort in gates

**What I did.** Two settings in the Menu. "Pace inside gates" runs the gate at full speed, 85% or 70%: everything slows together, so it is the same gate with more time to read and react. "Flashes" turns off the white flash on struck enemies and makes the red edge on a wound faint. Text size, vibration, screen shake and slow-time-when-ordering were already there, and enemies were already told apart by shape and not only colour (cycle 4).

**Why.** The accessibility research (R11) puts a speed option first among assists for action games: it helps slower hands, small screens, a moving bus and tired evenings, and costs nothing in design. Strong flashes are the one visual effect that guidance says must be switchable.

**Measured.** All automatic checks pass, two new. One existing portrait check (not mine, not touched) failed once in four runs and passed the other three; noted in the handoff for the art worker.

**Departed from.** Nothing.

**What to try.** Menu, set Pace to gentle, play a gate. Does it still feel like the same game? Then full again.

**Not done or not sure.** A slower pace makes a gate take longer in real minutes (a six-minute gate becomes about eight and a half at gentle), and rewards are unchanged. I think that is right; say if you disagree.

**Usage.** Weekly, this model: 8%. Weekly, all models: 16%. Stop line is 75%.

**Next.** Item 12: save safety. Research first (how the save is written and what can lose it on Android), then the smallest change that protects a life.

## Cycle 12, 30 December 2026: a play log that stays on the phone

**What I did.** The game now keeps a small count of how it is actually played: minutes per day and how often it was opened, how each of the last sixty gates ended (closed, fell, left; time, level, which gifts and pairings), and for every gift how often it was offered and how often taken. It is under Menu, "Play log", as plain lines with "Copy as text" and "Clear the log". It lives in the app's own storage on the device. Nothing is sent anywhere, there is no account and no server, and an automatic check now fails if that file ever gains a way to reach the network.

**Why.** Every balance number so far comes from a stand-in that plays by a fixed list. The research on tuning upgrade pools (R12) is that you find false choices by counting offers and picks from real play, and the research on sessions (R1) wants to know how long people actually sit with it. This is the smallest honest way to get that: the owner plays, opens the log, and pastes it to whoever is tuning. It is for making the game play better and for nothing else.

**Measured.** All automatic checks pass, three new. Android run 52644952822 (cycles 10 and 11) succeeded.

**Departed from.** Nothing.

**What to try.** Play a few gates over a day or two, then Menu, Play log, Copy as text, and paste it into a message to the session that is tuning the game. The lines marked "nearly always taken" or "nearly never taken" are the ones to fix.

**Not done or not sure.** It counts gates only; battles, towns and the opening are not in it yet. Time is counted while the app is in front, so a phone left on a table counts.

**Usage.** Weekly, this model: 8%. Weekly, all models: 16%. Stop line is 75%.

**Next.** Item 11: comfort and accessibility settings (text size, reduced motion, haptics strength, left-handed stick, colour-safe enemy shapes are already in).

## Cycle 11, 30 December 2026: builds in a gate

**What I did.** Three changes to the gifts you choose from at each level in a gate.

- **Seven kinds, then depth.** A gate used to hand out a little of all fourteen gifts. Now you hold seven kinds at most; after that every offer deepens something you already have. The first few choices decide what this run is.
- **Pairings.** Two particular gifts at rank three open a third thing that changes a rule, not a number: Calling storm with Keen eye becomes Tempest (every bolt leaps to a second enemy); Circling blades with Long reach, Great wheel; Winter ring with Second breath, Deep winter; Might with Twin stroke, Reaping; Thick hide with Vigour, Bulwark (being hurt bursts back at everything near). The card tells you in advance: "With Twin stroke: Reaping (2/3 and 3/3)".
- **Offer others.** Twice per gate you may ask for three different gifts.

**Why.** I measured first (new tool, `tools/gift-table.js`). On a hard short gate, favouring any one gift moved the result very little: every gift won 4 to 6 of 8 except Second breath (8 of 8), and Calling storm killed the lord about three times faster than the rest. So most choices were not really choices. The research on run builds (R12) says a choice is worth offering when it is visible, explainable in one line, and better in some runs than others; that builds become recognisable when the pool a run can hold is small; that combinations should be something the player can see coming; and that a little control over the offers removes bad luck without removing the decision.

**Measured.** Ten gates each, stand-in player, rank C at equal power: before 10 of 10 won; with six kinds 7 of 10; with seven kinds 9 of 10, so I chose seven. Rank E at 1.4 times your power: 4 of 10 (it was 5 of 8 before; inside the noise). The stand-in picks by a fixed list and never asks for other gifts, so a person should do better than it. All automatic checks pass, four new.

**Departed from.** Nothing. D-13 (test with numbers) applied.

**What to try.**
1. In a gate, read the small gold line under a gift. Did you change your pick because of it?
2. Get one pairing. Could you see it working on screen?
3. Did seven kinds feel like a limit you noticed? Did you use "Offer others"?
4. Is any gift one you never take?

**Not done or not sure.** I have not yet re-measured each gift with the pairings in; Second breath is probably still the safest single pick. The pairings' strengths are first guesses. Companions and gear do not yet feed the offers (R12 suggests the pool follow what the character brings); that is a later cycle.

**Usage.** Weekly, this model: 8%. Weekly, all models: 16%. Stop line is 75%.

**Next.** Item 10: a local play log (which gifts are offered and taken, how gates end, how long sessions last), kept on the phone only and readable from Settings, so that the owner's own play can replace the stand-in's numbers.

## Cycle 10, 30 December 2026: tidings

**What I did.** The island has always gone on living while you play: people marry, feud, join orders, die. All of that was written to a chronicle that only the Watcher could read. Now, when something happens to someone you know (family, a companion, a friend, an enemy, anyone of the cast you have met), the map shows a chip, "Word of Elowen +2". It opens a page of that news, newest first, each line marked with what they are to you; tap one to open the person. Reading it clears the chip. In a test life, two years in, the page read: my mother had killed a man in a duel over reputation, my father had joined the Choir of Dawn, my brother was carrying letters between two proud houses.

**Why.** The owner's direction D-12 is "real connections, the world needs to feel alive." The world was alive but the player could not see it. The research on attachment (R5, R6) says the simulation only matters if it is surfaced to the player about people they already care for, at the moment they look. This uses what was already there; nothing new is simulated.

**Measured.** All automatic checks pass, two new. In the test life there were between one and five unread lines after each season, which is enough to notice and not enough to become a feed.

**Departed from.** Nothing.

**What to try.** Play a year or two of one life. When "Word of ..." appears, open it. Is it about people you recognise? Did any line make you want to go and see them?

**Not done or not sure.** News only arrives; you cannot yet answer it (ride home for a funeral, be asked why you were not there). The lines are written for the Watcher's chronicle, so they use full names and a distant voice. The Android build of cycle 9 (run 52642857777) succeeded.

**Usage.** Weekly, this model: 8%. Weekly, all models: 15%. Stop line is 75%. (Newest figure issued: 23:39 UTC, 29 December; none newer.)

**Next.** Item 9: run builds in the gate. Before changing anything I will measure which gifts the stand-in takes and which win, since that item changes numbers.

## Cycle 9, 30 December 2026: the battle on a landscape phone

**What I did.** Held sideways, the battle used to show a close slice of your own line; the enemy was off the top of the screen and "Begin the battle" was under the fold. Now the field is seen from the side. Your line is on the left, theirs on the right, and the view pulls back just far enough to keep everyone in sight: the whole field while you deploy, then closer as the lines meet. Drag and pinch still work and take the camera off automatic. "Begin the battle" is pinned at the bottom of the panel. The band you may deploy in is easier to see.

**Why.** The field is taller than it is wide, and a landscape phone is the opposite, so the old view could never show both armies. The study this project already had says a battle should fit one screen, and the readability research (R4, R9) says the player must see the thing they are deciding about. Turning the camera costs nothing in art and changes no rule of the fight.

**Measured.** All automatic checks pass. Two new ones: at 800 by 360 every soldier of both sides is inside the view before the fight; held upright nothing changed. Field battle and siege looked at on screen. No fight numbers changed.

**Departed from.** Nothing.

**What to try.** A build was started: Actions run 52642857777 ("Android APK") on `claude/director-vision`; the debug APK is in its artifacts once it finishes.
1. Get into any field battle with the phone sideways. Can you see both armies before you press Begin?
2. Place a group by tapping inside the yellow band. Does it go where your finger was?
3. During the fight, are the soldiers too small to tell apart? (This is my main doubt: the whole field in view makes each figure about a fifth of an inch tall.)
4. Drag the field. Does it follow your finger the way you expect?

**Not done or not sure.** Once you drag or pinch, the camera stays where you put it for the rest of the battle; there is no button to hand it back. Unit types are told apart by colour and small shapes only, which gets hard at this size. Both belong to a later pass on battle reading.

**Usage.** Weekly, this model: 8%. Weekly, all models: 15%. Stop line is 75%. (Newest figure issued: 23:39 UTC, 29 December; none newer.)

**Next.** Item 8: tidings and the chronicle. What happened to the people you know while you were away, told where you will see it.

## Cycle 8, 30 December 2026: the line on the map

**What I did.** A small one. When someone close to you (family, a companion, a person you have a real bond with) is waiting on a gate, the map says so in one chip: "Gate at Kingsgrave · Sera asked". Tap it and you are on that gate's page with her words. The lists of gates in Bonds and in Destinations now say who asked for each. The Morale chip left the top of the map unless morale is low, since the bar beside it already shows it.

**Why.** A phone game is opened in gaps, often days apart. The research on returning players (R1, R11) says the first screen should answer "what was I doing, and for whom" without a menu. A stranger's gate does not earn the line; only someone you know does, so it stays rare enough to mean something.

**Measured.** All automatic checks pass, one new. The Android build of cycle 7 (run 52641521036) succeeded; its debug APK is in that run's artifacts.

**Departed from.** Nothing.

**What to try.** After the first gate, wait a season on the map until new gates appear. If one is in your home region, the chip should name a family member.

**Not done or not sure.** The line only knows about gates. Requests from the cast, a companion's trouble, or a promise made in a scene do not appear on it yet; that belongs with item 8 (tidings).

**Usage.** Weekly, this model: 8%. Weekly, all models: 15%. Stop line is 75%. (Newest figure issued: 23:39 UTC, 29 December.)

**Next.** Item 7: the battle on a landscape phone. The whole field visible, orders under the thumbs.

## Cycle 7, 29 December 2026: the opening

**What I did.** A new player now reaches play in three taps. "Begin a life" on the title starts one at once: no slot, no difficulty, no form. You wake at home; your mother (or father, or a sibling if that is who is left) tells you a gate tore open past the far field in the night. Go, eat first, or refuse. Going puts you in a short, gentle first gate with one line of instruction: "Drag to move. You strike by yourself." You come out to that same person's reaction, and then the awakening scene that used to open the game. Until that first gate is over, the map shows only Character, Bonds, the day, your food and one chip: "The gate near home · Liora asked". Company, Bag, morale and ambitions arrive afterwards.

**Why.** Before this, a new player met a slot, a difficulty, a long form, one scene and then the whole island with fifteen systems and no first thing to do. The research is consistent that the first touch should come in seconds, teach by doing, show one new thing at a time, and never ask for decisions the player cannot yet judge (R2, R3, R14). I waited until the gate was short, readable, resumable and tied to a person (cycles 3 to 6) so that the opening leads into something worth reaching.

**Kept.** "New world" still offers the slot, the difficulty, watching, and the full form with all six origins, and that path gets the same first morning. Name and looks can be changed any time from the Character page, as before.

**Measured.** The stand-in wins the first gate every time at this strength (6 of 6, lowest health 49%). All automatic checks pass, with four new ones. Screens looked at on a 800 by 360 landscape phone size.

**Departed from.** Nothing in DIRECTIONS. D-11 (start at fifteen, with a family) is what the opening is built on.

**What to try.** A build was started on this branch: Actions run 52641521036 ("Android APK"), which succeeded.
1. Clear the app's data or use a phone that has not had it, tap "Begin a life". Count the taps until you are moving in the gate.
2. Did you know what to do in the gate without being told more?
3. Come out. Does the family member's reaction, then the awakening, make sense in that order?
4. Start another life and choose "Not today". Is it clear how to find the gate again?
5. After the first gate, is it too much at once when Company, Bag and ambitions appear?

**Not done or not sure.** The reveal is two steps (before and after the first gate), not one system at a time; the town, the company and the battle still explain themselves with the old tips. The scene's last choice can sit below the fold on a short phone and needs a scroll. The gate page says "An even fight" for the first gate although it is made easier than that.

**Usage.** Weekly, this model: 8%. Weekly, all models: 15%. Stop line is 75%. (The newest figure the session reports is from 23:39 UTC; nothing newer has been issued since, which means it has not moved a whole point.)

**Next.** Item 6: the line on the map. Whenever you are on the map, one line says what you were doing and for whom, and tapping it takes you there.

## Cycle 6, 29 December 2026: a gate for someone

**What I did.** Every gate now has a person behind it. Open a gate's page and, above the time and difficulty, someone has sent word: your foster mother, a companion beside you, a lord who wants it gone, a stranger who lives under it. Which person, and how they speak, comes from who lives near that gate and what they are to you. Close the gate and that person is on the result card by name, the bond between you rises, and some of them pay (food from a household, gold from a merchant, a line in the chronicle from someone proud). Fall, and they are the one who carried you out, and they remember that too. Their own page keeps count: "You have closed 2 gates for her, the last at Greywater in 813."

**Why.** The research on attachment (R5, R6) says people come to care about named characters through things that happened between them, shown where the player is already looking. Before this the arena and the people were two games side by side: a gate gave loot and nothing else knew it had happened. This is the centre of the vision ("one life among people who remember you") reaching the arena for the first time.

**Also.** Merged the shared branch first (portrait Batch 3, directions D-18 and D-19). Both kept; nothing of theirs was changed.

**Measured.** All automatic checks pass (five runs in a row), with three new ones for this. No fight numbers changed, so no balance run. The Android build from cycle 5 (run 52638670956) succeeded.

**Departed from.** Nothing.

**What to try.**
1. Start a life, find the nearest gate, open its page. Is there a name you recognise, and does the line sound like them?
2. Close it. Read the result card. Then open that person's page and scroll to the bottom.
3. Lose one on purpose. Who carried you out?

**Not done or not sure.** The lines are few (two to four per kind of person), so they will repeat within an hour of play; more voices are cheap to add. The person does not yet act differently later because of it beyond the bond. A gate in an empty region has nobody, on purpose.

**Usage.** Weekly, this model: 8%. Weekly, all models: 15%. Stop line is 75%.

**Next.** Item 5: the opening. One tap to a life, the family first, a first short gate asked by one of them, and the rest of the menus arriving as they are needed.

## Cycle 5, 29 December 2026: a gate waits for you

**What I did.** A gate is now remembered as it stands. Take a call, switch apps, or close the game: when you come back, the save opens at the gate's mouth with "Back to where you were" as the first button, and you return paused at the same second, with the same enemies, level, gifts and the lord mid-swing if it was there. "Start it over" is still offered.

**Why.** Two separate research reports called this the largest gap for a phone (R1, R11), and Android's own quality guidance is that leaving and returning must put you where you were (R1, R15). Before this, closing the app at minute fourteen cost fourteen minutes.

**Measured.** In the headless browser: hide the page at 2:20 of a gate, reload, load the save, go back in: same time, same level, same 38 enemies. Saving a new world takes 4 ms there. All automatic checks pass, with a new one for this.

**Departed from.** Nothing.

**What to try.** A build with everything up to here was started: Actions run 52638670956 ("Android APK") on `claude/director-vision`. The debug APK is in that run's artifacts. First do the seven things listed under cycle 4, then:
1. In a gate, press the home button in the middle of a fight, open something else, come back. You should be paused where you were.
2. In a gate, swipe the game away entirely. Open it, tap your save. "Back to where you were" should be there and should work.
3. Do it once while the lord is attacking.

**Not done or not sure.** If you close the game on the victory panel before pressing "Walk out", you come back a few seconds before the lord died. A crash (not a normal close) can lose up to about twenty seconds.

**Usage.** Weekly, this model: 8%. Weekly, all models: 15%. Stop line is 75%.

**Next.** Item 4: a named person as the reason for a gate and the consequence of it. This touches the cast, so I will read how the cast and its requests work before changing anything, and go back to the research on storylets first.

## Cycle 4, 29 December 2026: how the gate feels and reads

**What I did.** Still no artwork, but the circles now behave like things.

- A blow turns the enemy white for an instant and knocks it back. A kill pops.
- Shards speed up as they fly to you, with a note that climbs when you sweep up a run of them.
- When you are hurt the edges of the screen go red, the picture jolts, time holds for a blink, and you get half a second of safety. No full-screen flash.
- A level-up arrives with a chime and a firm tap in the hand, and the three cards slide in.
- Each kind of enemy has its own outline: round, triangle, square, diamond, star, and a gold-ringed hexagon for the big ones. You can tell them apart without colour.
- The stick reaches full speed with a shorter push, ignores a resting thumb, and does not stop you when you lift and re-plant.
- The phone vibrates rarely and on purpose: never for kills, lightly for a choice, firmly for a wound, heavily for a level and the lord.
- Shake turns itself off if the Shake setting is off or the phone is set to reduce motion.

**Why.** Feedback should be local and cheap for things that happen a hundred times a minute, and the camera should move only for rare things (R7). A study of 3,018 players found that both no feedback and extreme feedback did worse than the middle (R7). Android's own guidance is that frequent vibration must be subtle or absent (R7). Shapes over colour is the standing advice for small screens and colour-blind players (R6).

**Measured.** Wins for the stand-in at 0.7, 1.0, 1.4 of your power: rank E 8/8, 8/8, 5/8. Rank C at 1.0 and 1.4: 5/6, 3/6. Rank A at 1.0: 4/4.

**Departed from.** Nothing new.

**What to try.** A build was started from this branch: Actions run 52638011842 ("Android APK"). It has cycles 3 and 4, not the later ones.
1. Start a new life, tap any gate marker on the map (purple teardrops), ride to it, step through. Before stepping in: does the card tell you clearly how long it is and how hard?
2. Play one E-rank gate to the end. Was there something to hit in the first two seconds? Did it feel crowded at the three peaks and calm between? Was about six minutes right, too long, too short?
3. Die on purpose in act two or three. Did you keep what the game said you would?
4. Thumb: is the stick comfortable for a whole gate? Did a swipe from the screen edge ever take you out of the game?
5. With sound on and then off: could you still tell when you were hurt and when you levelled?
6. Is the vibration ever annoying? Is the shake too much or too little?
7. The big question (my third prediction): with shapes this plain, is it fun to move in, or is the look in the way?

**Not done or not sure.** Nobody has heard the sounds or felt the vibration; every amount is a starting value. Closing the app inside a gate still loses the gate: that is next.

**Usage.** Weekly, this model: 7%. Weekly, all models: 15%. Stop line is 75%.

**Next.** Item 3: the gate is saved as it stands, so a phone call or a closed app costs nothing.

## Cycle 3, 29 December 2026: the shape of a gate

**What I did.** Rebuilt how a gate unfolds, without touching how it looks.

- A gate's length now follows its rank: about five and a half minutes for E and D, nine for C and B, fifteen for A and above.
- Every gate is three acts. Each act builds, comes to a head (a rush from all sides and something big), then lets you breathe for ten seconds. Then the lord.
- At the end of each act, what you have found is made safe. If you fall later, you keep that much. Before, a fall returned nothing.
- Something to hit from the first second (six of them ring you at the start), and more of them all the way through.
- Before you step in, the gate tells you how long it is and how it stands against you in one word: within your strength, an even fight, hard, deadly.

**Why.** The best phone games give you a piece of play that is sure to fit the time you have and tell you so first (R1). The mobile games in this genre cut the run into pieces with rests between (R11). Every well-regarded game studied risks part of a run on death, not all of it (R10). And before this change my stand-in player, at equal strength, won every time at full health with ten to forty enemies on screen: there was no pressure and no crowd.

**Measured** (a stand-in plays whole gates; a person dodges better). Wins at 0.7, 1.0 and 1.4 times your power: rank E 6/6, 6/6, 4/6. Rank C 6/6, 4/6, 3/6. Rank A 4/4, 4/4, 1/4. A level-up every 16 to 23 seconds. The crowd now reaches 230 at the peaks. The lord lasts 40 to 100 seconds.

**Departed from.** D-04, as said in cycle 2: the lord comes at fifteen minutes only in the strongest gates.

**What to try in a build** (there is none yet; I will ask for one after the next cycle, when the gate also feels better in the hand).

**Not done or not sure.** Nothing was played by hand. The weakest gates may be too easy. One of about ten runs of the automatic check failed at the save step after random button presses, with a battle left open; I did not find why and do not know if it predates me.

**Usage.** Weekly, this model: 7%. Weekly, all models: 14% (the newest figure reported to me, from earlier this session; no newer one has been issued). Stop line is 75%.

**Next.** Item 2: how the gate feels and reads. Hits that flash and push, shards that fly to you, a level-up that lands, shake only when you are hurt, enemies you can tell apart by shape, and the stick made comfortable.

## Cycle 2, 29 December 2026: research finished, direction written

**What I did.** Fifteen research files are in this folder (`R1` to `R15`), about 40,000 words with sources. From them I wrote two short documents that matter more than the rest:

- `Expertise check.md`: where my sources disagree and which side I take, three predictions about this game that your phone can prove wrong, and what I still cannot answer.
- `Vision.md`: what the game is for someone with ten minutes, the loop in three lines, what stays, what changes, and thirteen pieces of work in order.

**The direction in one sentence.** You live one life among people who remember you: a named person gives you a reason, you do one bounded piece of thumb play that survives a phone call, and you come back to find that person changed.

**The honest limit of the research.** The network here blocked most design sites. Platform guidance and about fifteen developer talks were read in full; the rest came from search extracts and is marked that way. The direction of the findings is consistent; exact quotes are unverified. Nothing has been felt on a real phone, and I cannot watch a stranger play. Your hands are the only test of that.

**Departure from your directions.** One. D-04 says the lord comes at the 15-minute mark. I am going to make the length follow the gate's rank: about five to six minutes for the weakest gates, about nine in the middle, the full fifteen for the strongest. Why: every well-regarded phone game studied has a unit of play that is sure to fit the gap you have, and the shipped mobile games in this genre cut the run into pieces. Below about five minutes the run has no room to grow, so I will not go shorter. Secrets, chests, varied enemies and the dodgeable lord all stay.

**What to try.** Nothing new yet. If you read one thing, read `Vision.md`.

**Usage.** Weekly, this model: 7%. Weekly, all models: 14%. Stop line is 75%.

**Next.** Item 1 of the list: the shape of a gate (length by rank, three acts, a faster start, more frequent levels, loot kept at the end of each act).

## Cycle 1, 29 December 2026: started, played the game, research under way

**What I did.** Read your directions (D-01 to D-17), the handoff notes and the earlier mobile study. Played the current build headlessly at the size of a small landscape phone and looked at the screens: title, making a character, the first scene, the map, a town on foot, the town menu, the skill tree, a gate from first second to seven minutes, and a field battle. My notes are in `reports/director/P0 First play notes.md`. Four research readers are working in parallel on fifteen topics (loops and sessions, onboarding, teaching depth, playtesting, landscape touch controls, readability, game feel, accessibility, survivors-style design, roguelite structure, pacing, builds, life-sim and emergent story, compressing an RPG for a phone, WebView performance). Their files will land in this folder as `R1` to `R15`.

**First impressions, before the research (so they may change).**
- The writing and the cast are the strongest part. The parts you play with your thumbs (the gate arena, walking) are the thinnest.
- A new player gets a long form, one good scene, and then a map with no first step. I could not find a guided first fight.
- A gate is fifteen minutes with no save inside it and starts very slowly: one enemy on screen after six seconds.
- In landscape the battle camera shows only a slice of the field, and some order buttons are below the fold.
- Tips sit across the bottom of the screen until dismissed and cover the action.

**Departures from your directions.** None yet. Nothing in the game has been changed.

**What to try.** Nothing new to test in this cycle.

**Usage read at the start.** Weekly, this model: 6%. Weekly, all models: 12%. My stop line is 75% on either.

**Next.** Finish the research, write the expertise check (what my sources disagree on, three predictions that playtesting could prove wrong, what I still cannot answer), then the vision and the ordered work list. After that, building starts, one small verified change per cycle.
