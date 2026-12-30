# Vision

Written 29 December 2026 by the director (D-17). Research is in `R1` to `R15`; what I am sure and unsure of is in `Expertise check.md`. References like (R11) point at the file a claim comes from.

## What this game is, for a player with ten minutes on a phone

**You live one life among people who remember you.**

You open the game and it puts you back exactly where you were, with one line saying what you were doing and for whom. Someone you know wants something, or something has happened to them. You go and do one piece of play with your thumbs that is sure to fit the time you have: a gate of about five minutes, a battle of about a minute, an errand in a town. You come back, and a person is different because of it: grateful, in your debt, hurt, dead, closer. Then you can put the phone down, and nothing is lost.

Over many such sittings the life grows into a legend: the company, the banner, the Tower, the gods. But the ten minutes is always the same shape.

## The core loop in three lines

1. **A person gives you a reason.** Family, a companion, a lord, a stranger at a door: one named person, one line.
2. **You act with your thumbs, in a bounded piece.** A gate, a battle, a walk. You know how long it is before you start, and it survives a phone call.
3. **You return changed, and the world shows it.** A bond moves where you can see it, you grow, and the next person's thread is in view.

Today the game has all three parts but they do not touch. The cast lives in menus, the gate is fifteen minutes about nobody, and the map offers everything at once.

## What stays

| What | Why |
|---|---|
| The cast of 101, their ties, secrets and six stories (D-12) | The strongest part of the game and the hard part to get. The research says the risk is that the player sees too little of it, not that there is too little (R13). |
| Gates as survival arenas you only move in (D-04), with run-only level-ups (D-05) | One input is why the genre works on a phone (R5, R9). Run-only growth keeps the persistent character from swallowing the run (R10). |
| Enemy strength as gate power over your power | It is the same shape as the difficulty ladders in the best roguelites: permanent power moves you to a harder rung instead of flattening the game (R10). |
| The lord with attacks drawn on the floor first (D-04) | Contested in the genre, but shipped by several well-regarded games; it needs to be short and readable (R9, R6). |
| Walkable towns with the menu one tap away (D-03) | A place is a flatter, kinder menu than nested lists, as long as walking is never a tax (R14). |
| Landscape, floating stick, DOM menus (D-02) | Matches the platform guidance read directly (R5). DOM menus give text scaling and screen-reader reach for free (R8). |
| Orders-only battles, slowed time while choosing | Avoids the control problems of the genre on touch (earlier study; R3). |
| Food as the limit on training (D-09), guilds (D-10), rarities with the top earned (D-07), companions with gear and skills (D-08), family and starting at fifteen (D-11) | All kept. Several become stronger under this vision: the family is the opening, companions are build pieces in a gate, top rarities change behaviour and not just size (R12). |
| Placeholder shapes for now (D-06) | Kept, with one condition: shapes must still be readable by silhouette and brightness (R6). My third prediction tests whether this holds. |

## What changes

| What | To what | Why |
|---|---|---|
| A gate is always fifteen minutes | **Length follows rank.** Low gates about five to six minutes, middle gates about nine, the strongest keep the full fifteen. Every gate is cut into acts of about three to five minutes with a peak and a lull. | Every acclaimed phone design has a bounded unit that fits the gap; the shipped mobile survivors games run chapters of pieces (R1, R9, R11). Below about five minutes the power arc dies, so no shorter. **This departs from D-04's "boss at the 15-minute mark" for low and middle gates.** |
| Dying in a gate returns nothing | **Loot is banked at the end of each act.** Death loses only the current act. | Losing everything from a long run is the harshest setting in any game studied; all the good ones risk a part (R10, R11). |
| Closing the app in a gate restarts it | **The gate is saved as it stands** and resumes on return. | Called the largest mobile gap in two separate reports; a platform quality bar on Android (R1, R11, R15). |
| A slow start, a level every 40 seconds or so | Something to hit within two seconds; **a reward about every 20 to 30 seconds**; upgrades in more, smaller ranks. | The genre's reward cadence (R9). |
| Circles that vanish when hit | **Hit flash, knock-back, shards that fly to you, a level-up that feels like an event, shake only when you are hurt.** Enemy kinds told apart by shape. Threats brightest. | Feel is the middle dose, local per kill, camera effects for rare events (R7). Three brightness bands and silhouettes (R6). |
| A gate is about nobody | **A named person is the reason for it and the consequence of it**, one line before and one after. | Meier's rule: a second mode must serve the first and return to it with something that matters (R14). Attachment comes from shared events (R13). |
| The opening: a slot, a difficulty, a long form, one scene, then the whole island | **One tap starts a life with defaults.** The first minutes are at home with the family, who send you to do one small thing, which leads to the first short gate. Systems appear one at a time as the life reaches them. Name and looks can be changed whenever the player likes. | Fan: first touch in seconds, one new thing at a time, never label a tutorial. Hold systems back; Plants vs. Zombies held its shop to level 25 (R2, R3, R14). |
| "Choose an ambition" from a list | **One line that says what you were doing and for whom**, on the map and on launch. Ambitions stay as the long horizon. | Resume with a reminder; three honest horizons in view (R1). |
| The world's events go to a log | **Tidings:** at most three things when you enter a town or a season turns, chosen by how close the people are to you. A chronicle of your life you can read back. | Player attention does not grow; sift, cap, rank by closeness (R13). |
| The battle camera in landscape shows a slice | **The whole field on one screen**, orders under the thumbs, five or six buttons. | Earlier study (Bad North) and R6. |
| Buzz on many events | **A written haptic budget:** nothing for kills or pickups, light for choices, heavy for a level and a lord. | Android's own guidance: frequent events must be subtle; "buzzy or none: choose none" (R7). |
| Saves as one string in WebView storage | **Saves in app files, written safely, with a backup.** | Capacitor's own docs call that store transient; the code already trims the log when the write fails (R15). Needs narrow research first. |

## What goes

Nothing is deleted in this plan. Two things are **put away until the life reaches them** rather than shown from the first screen: the full skill tree with its 64 steps, and the guild, relic and company screens. They are all still there; a new character simply does not see buttons for systems they have not met (R2: show locks before keys; R14: about four things in view at once).

One habit goes: adding a system to make the game better. No source that shipped a well-regarded phone game describes that as the route (R14). Before any new system I will name the screen and the sentence where the player learns it happened (R13).

## Order of work

Most valuable first. Each is small enough to build and verify in one cycle. The order follows one rule from the research: make the bounded piece of play good and safe to leave before building the opening that leads into it (Bounden tuned only its first five minutes and about 1% played past thirty; R2).

1. **Gate shape.** Length by rank; three acts with a peak and a lull; a quick first ten seconds; a level every 20 to 30 seconds; loot banked at each act; death keeps what was banked; the time and the acts shown before you go in. Verify with `tools/gate-sim.js`: win rates by ratio, levels per minute, deaths by minute.
2. **Gate feel and readability.** Hit flash, knock-back, death pop, shard pull with easing, level-up moment, trauma shake wired to reduced motion, a hurt vignette, enemy silhouettes, brightness bands, 48 px pause, a proper dead zone, the haptic budget. HUD updated a few times a second.
3. **Gate resume.** Snapshot the arena into the save at each level-up, each act and on backgrounding; "back in the gate" on return.
4. **A reason and a consequence.** A named person from the cast attached to a gate (before and after lines, a bond that moves on screen), starting with the cast members whose stories already point at gates.
5. **The opening.** One tap to a life; home and family; one errand; the first short gate; systems revealed as they are met; the eight-word rule for every instruction.
6. **The line on the map.** "You were doing X for Y" on launch and above the map; ambitions kept as the long horizon.
7. **Battle in landscape.** Whole field in view; orders under the thumbs.
8. **Tidings and the chronicle.** Tag the log, rank by closeness, cap at three; a page of the life so far.
9. **Run builds.** Slot limits; pairs that evolve (from the element pairs the tree already has); a reroll; companions as one hook each; pick-rate table from the simulator.
10. **A local play log** the owner can export after a session: time in each mode, where a session ended, gate deaths by minute, picks offered and taken.
11. **Comfort settings.** Shake, flashes, damage numbers, stick fixed or floating and its size, text to 200%, gate speed and longer warnings as assists.
12. **Save safety.** Research first, then saves to app files with a backup.
13. **Arena speed.** Pool the things made by the hundred, stop per-frame allocation, measure.

I expect to reorder this after the owner has held a build. Items 1 to 3 are one piece of play made good; I will ask for a test after them.

## The second list (30 December 2026, after cycles 3 to 15)

All thirteen items above have had one pass each; the journal says what each pass did and did not do. No one has yet held a build, so this list comes from what building and measuring showed, not from play. It is ordered the same way: most valuable to the player first, each small enough for one cycle.

1. **News you can answer.** Tidings arrive but nothing can be done about them. When the news is heavy and close (a death, a wedding, a birth, a feud in your family or among companions), it becomes something to go to: the line on the map points home, arriving within the season plays a scene with the people who are there, and not arriving is remembered by them. This is the same loop as a gate asked by someone, pointed at the rest of life (R5, R6).
2. **The lord at hard odds.** Measured in cycle 11: at 1.5 times your power the lord lasted five to ten minutes in a six-minute gate. A fight that is decided but not finished is the dullest thing a gate can do (R9). Cap how long the lord can last by making it press harder over time, so it ends one way or the other.
3. **Gifts, measured again.** Re-run the gift table with pairings in; bring Second breath back among the rest; give the weakest gifts something visible. Then let a companion in the gate add one gift of their own to the offers (R12: the pool should follow what the character brings).
4. **Reading the battle at phone size.** Larger and clearer unit markers when the view pulls back, a button to hand the camera back, and the same check as the gate: can each kind be told apart by shape at the size it is drawn (R4, R9).
5. **One thing at a time, continued.** After the first gate everything appears at once. Company should appear with the first recruit, the Bag with the first item, ambitions after the first town, each with one line where it appears (R3, R14).
6. **The play log, widened.** Battles, the opening (how far a new life gets and how fast), and where sessions end.
7. **Saves as files.** The native plugin route from R15, only once someone can test it on a device.

## Where this departs from the owner's directions

- **D-04** (boss at the 15-minute mark): only the strongest gates keep fifteen minutes. Reason and evidence above. Everything else in D-04 (secrets, chests, different enemies, a lord whose attacks can be dodged) stays and is strengthened.
- Nothing else departs. D-12 (real connections) is the centre of the plan; D-03, D-05, D-07 to D-11 are kept as they are.

## How I will know it is working

The three predictions in `Expertise check.md` are the test, and only the owner's phone can run them. Each journal entry will say exactly what to try (D-16).

## The third list (30 December 2026)

The second list is through one pass except saves as files. What is left is what I shipped on a guess:

1. **Companions in the simulator.** `tools/gate-sim.js` starts with nobody beside the stand-in. Give it a party, measure what companion gifts do to win rates, and set their strengths from that.
2. **Second breath, reshaped.** Mending that pauses for a few seconds after being hit, so it rewards not being hit, measured against the gift table.
3. **Battle badges that do not overlap, and a tap on an enemy group that says what it is.**
4. Wait for the owner's play log before anything larger.

## Battles (cycle 26, on the owner's order)

The owner's words: position troops in a strategy phase, simple buttons for when and how they attack, be able to save your best troops, a hundred troops as ten squads of ten, an enemy captain with modes like aggressive, cautious and kite, and single combat as an option between leaders instead of the battle.

What I built toward: a battle should be two or three decisions that matter, each visible. Before it starts: where the squads stand, who is held back, and what kind of captain is across the field. During it: when the reserve goes in. Everything else can run itself. So the enemy's temperament is told to the player before the fight, each temperament has an answer, and the reserve is one large button.

Not done, and why: no new drawing of any kind (the art style is changing and the art worker owns the field's look); no change to ranges, speeds or sizes (their brief asks for that); sieges keep their old shape apart from squads.

## Towns (cycle 31, on the owner's order)

The owner's words: the town page worked; every town looked and felt the same; shops, taverns and interactions should feel unique in each.

A town should be somewhere you go for a reason and remember by name. So each town gets three things that are true only of it and that you can use: a trade (what is cheap there, what is dear, and a few goods made nowhere else), a tavern (a name, a mood, one custom of the house), and a sight (one thing to do that only that town has). The page keeps its rooms. Pictures per trade and per tavern mood are slots for the art worker.

Not yet: people who belong to one town (a landlord, a smith you come to know), news that is about that town, and a reason to choose between two towns on a journey beyond price.

