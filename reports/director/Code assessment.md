# Code assessment, 30 December 2026

The owner asked: "make an assessment of the whole code. We have different workers, and I'm vibe coding I didn't plan in depth the game before we started, so we might run into spaghetti code. Make sure all is in order."

## The short answer

The code works and is safe to keep building on. It is not tidy in the way a planned code base is, and it has one habit that will hurt if it keeps growing unchecked. I fixed what was wrong today, added an automatic guard against the mistakes several workers make most easily, and I recommend against a rewrite.

## What I measured

- 38 game scripts, 990 KB, loaded in a fixed order by `www/index.html`. No build step. Every script is loaded and every one is in the offline list.
- The automatic play test (`tools/smoke.js`) makes about 250 checks in four minutes. 500 random taps after today's changes: no errors.
- Three names were defined in two files. Two were harmless (one file is sealed off from the rest). One was real: the old text fight `hit` in `player.js` had been silently replaced by a newer one in `depth.js` and was dead weight. Removed.
- One function nothing called (`passTime`). Removed.

## The habit to watch: layers

When a worker adds a feature, the usual way here is not to edit the function that does the job but to wrap it from a later file: keep the old one, replace it with a new one that calls the old one and adds something. It is why several workers could add things without breaking each other, and why old saves keep loading.

There are 139 such wraps over 87 functions. Most functions are wrapped once. A few are deep:

| Function | Layers | What it does |
|---|---|---|
| `campDaily` | 6 | one day passing on the map |
| `enterGate` | 5 | walking into a gate |
| `SH.site` | 5 | a town's pages |
| `SH.char`, `btOpen`, `svEnd`, `mvHud` | 4 each | character page, battle start, gate end, map display |

The cost: to know what happens when a day passes you must read six places in four files, and the order the files load in decides the result. Today's failed check came from exactly this kind of spread: a rule buried in a layer could not be tested on its own until I gave it a name.

It is not dangerous yet. It becomes so past about eight layers on one function, or when two workers wrap the same function in the same week.

## Other findings

- **Long lines.** The style is dense: 230 lines are over 400 characters and one file has a line of 11,000. It is consistent, and the workers read it without trouble, but a merge conflict inside such a line is all-or-nothing. This has already cost time once.
- **One open room for everything.** All names live in one shared space (about 850 at the top level). Nothing stops two workers choosing the same name; until today nothing detected it either.
- **Two systems still stand side by side** where the owner has decided on one: the older town pages and the newer per-town pages; the old duel screen and the gate-based duel. They work, but each is weight to carry.
- **The handoff file is 160 KB.** A new worker has to read a great deal to find the current state, and the "Start here" at its top describes 29 December.
- **Saves** have one version number that has never changed; new fields are added with defaults. That has been enough, and the play test loads an old save every run.

## What I did today

1. Removed the dead duplicate fight function and the unused function.
2. Added `tools/code-check.js`, a one-second check that fails if a script is not loaded or not cached for offline, if a name is defined in two files, if a file has a syntax error, or if a manifest is broken. It now runs automatically on every push before the play test, and the working rules (`CLAUDE.md`) name it.
3. Gave the hunting rule its own name (`sendHunters`) so it can be tested directly, and corrected its check.
4. Gave sounds one mapped home (`SOUND.md`, `www/sound.js`, `www/snd/`) so the sound work does not grow a second system.

## What I recommend

1. **No rewrite.** A planned rebuild would take weeks, risk every working system, and the play test would have to be rebuilt with it. The game is better served by the next two points.
2. **A rule for new work:** when a function already has four layers, add the new behaviour as a named function and call it from the existing top layer instead of adding another. I will follow this myself and have written it into the handoff.
3. **Flatten the deepest chains when the systems behind them are settled**, one at a time, with the play test before and after: `campDaily` first. About one work cycle each. Worth doing before the battle and town reworks are built on top, not urgent this week.
4. **Retire the doubled systems** once the owner confirms the newer one of each pair is the keeper.
5. **Trim the handoff:** move finished art batches and old cycle notes to an archive file and rewrite "Start here" for today. I have not done this because the art worker reads and writes that file daily; it needs the owner's word or a quiet hour.

## On the failed checks the owner saw

Out of the last 100 automatic runs, 7 failed. Failing is the check doing its job: it runs on every push and a red mark means "something in this version needs a look", not that the game on the phone broke. The Android build is separate and has stayed green. The most recent failure (the version before this one) was a check I had written badly: it assumed which lord would ride out, and on the test machine's world a nearer one did. The game was right and the check was wrong; it is corrected. The older failures were versions pushed mid-work that the next push fixed. I should not push a version whose check I have not seen pass on a fresh world, and the hunting check now does not depend on the world at all.

## Since then

- Cycle 56: `campDaily` flattened from six layers to one function and a list of named rules. Play test passed before and after.
- Cycle 57: `SH.site` flattened from five layers to one function and a list. `enterGate` read and left: its layers depend on running before and after one another.
