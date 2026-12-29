# First play notes (director, 29 December 2026)

What I saw playing the build headlessly at 800 x 360 CSS pixels (a small landscape Android phone), before reading any research. These are observations, not conclusions. Screens were looked at, not only captured.

## The first five minutes as a new player

1. Title: one painting, three buttons. Clean.
2. "New world" asks for a save slot and a difficulty before anything is played.
3. "A new life" is a long scrolling form: name, pronoun, a full appearance editor, six origins, a choice of SSS skill. On a 360 px tall screen only the name and pronoun fit above the fold.
4. One written scene with three choices (two show a percentage). Good writing, immediate.
5. Then the campaign map with a tip: "Tap a place to mark a route". The player has 100 gold, a company of 1, food for 48 days and a button "Choose an ambition" (three choices: lead five, win a battle, hold 1,000 gold).
6. Nothing on the map says where to go first. The first fight, the first town visit and the first gate are all for the player to find. I did not measure the time to first combat by hand; by reading the code there is no scripted first fight.

## The gate (survival arena)

- Timer starts at 15:00 and counts down to the boss. At 6 seconds there was one enemy on screen. The first level-up arrived at about 24 seconds.
- Everything is circles on a dark grid (placeholder by the owner's choice, D-06).
- Nothing is saved mid-run. Closing the app in a gate restarts it from the mouth.
- The level-up card is three plain text choices. It works and is readable.
- With about 50 enemies the headless frame time averaged 18 ms with a worst frame of 286 ms (software rendering, so only the spike is interesting: something allocates or redraws in bursts).

## The battle

- At 360 px height the 3D camera shows a slice of the field. In deployment my own line was cut off at the bottom and the enemy was off screen. The study this project already has says the whole battle should fit one screen.
- The order buttons are in a right column that needs scrolling: "Guardedly", Pause, Speed and Skip were below the fold.

## Towns

- Walking works. Buildings are coloured rectangles with labels. People are dots with names.
- The old menu is one tap away and is where everything actually happens (tavern, market, board, guilds, arena, temple, hall, alleys, inn).

## Across everything

- One-time tips are a bar across the bottom of the screen that stays until "Got it" is pressed. It covered the bottom third of the arena and the battle.
- The game has a very large number of systems visible from the first screen: character, company, bonds, bag, camp, ambition, skill tree with 64 steps and 8 elements, guilds, food, morale, renown, rank, power, fame, karma.
- The writing and the cast are the most finished part. The moment-to-moment play (arena, walking) is the least finished.
