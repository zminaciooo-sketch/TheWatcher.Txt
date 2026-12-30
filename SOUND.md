# Sound guide

Every sound in the game has a synthesized fallback made in code, so the game is complete with no sound files at all.
To replace a fallback, save a clip with the slot's name under `www/snd/`, then run:

```bash
node tools/snd-manifest.js
```

That rewrites `www/snd/manifest.json`, the list the game reads to know which slots are filled. The Android and web
builds run it automatically, and the offline cache picks the files up from the same list, so pushing the clips is enough.

This file is the map: which slots exist, where each is fired from, and what plays today when the slot is empty.
Sound effects are Dot's (direction D-24). The loader is `www/sound.js`; nothing in it touches play, saves or music.

## How a slot is answered

The game asks for a sound by name, for example `sfx('wpn.bow.shot')`.

1. If `www/snd/wpn.bow.shot.ogg` exists, it plays. Variants are picked at random: `wpn.bow.shot-2.ogg`, `wpn.bow.shot-3.ogg`.
2. If not, the same question is asked one level up: `wpn.bow`, then `wpn`. So one file named `wpn.ogg` covers every weapon until finer ones arrive.
3. If no file answers, the old synthesized sound plays (the "Today" column). An empty "Today" means silence.

So: start broad, refine later, and never touch code to add a clip.

## Files

- Folder `www/snd/`, flat. Name = slot + optional `-2`, `-3` + extension.
- `.ogg` (Vorbis) preferred; `.mp3`, `.m4a`, `.wav` also load. Mono, 44.1 kHz, under 2 seconds and under 60 KB for one-shots.
- Peak about -3 dB. The loader plays at 0.8 gain and never more than six clips at once.
- Record the source and licence of every clip in the table at the bottom of this file.

## Slots

### Weapons in field battles (`www/battle.js`, `btStrike`, `btShoot`; limited to about nine a second by `btSnd`)

| Slot | Fired when | Today |
| --- | --- | --- |
| `wpn.inf` | a foot soldier's blow lands | clash |
| `wpn.spr` | a spearman's thrust | clash |
| `wpn.cav` | a rider's blow | clash |
| `wpn.arc` | an archer fighting hand to hand | clash |
| `wpn.mag` | a mage fighting hand to hand | clash |
| `wpn.hero` | a leader's or companion's blow | clash |
| `wpn.bow.shot` | an arrow loosed | bow |
| `wpn.staff.shot` | a mage's bolt loosed | zap |
| `beast.hit` | a monster's blow | maul |
| `thud` | a blow on a shield | thud |
| `fall` | a soldier falls | fall |
| `horn` | battle begins, reserve committed | horn |

### Weapons in gates and duels (`www/surv.js`, `svSwing`; one per attack)

Silent today. The slot is `swing.` + the weapon's name in lower case with dashes.

| Slot | Weapon | Today |
| --- | --- | --- |
| `swing.saber`, `swing.longsword`, `swing.twin-daggers`, `swing.iron-fan` | arc weapons | silence |
| `swing.spear`, `swing.glaive` | line weapons | silence |
| `swing.war-bow` | bow | silence |
| `swing.staff` | staff | silence |
| `swing` | covers all of the above with one file | silence |
| `hurt` | you are hit | hurt |
| `death` | you fall | death |
| `big` | a gate lord dies | big |
| `coin`, `up` | pickup, gift taken | coin, up |

### Signature skills in field battles (`www/sigs.js`)

Slot is `sig.<family>.<signature id>`; families are `area`, `rush`, `pull`, `mend`. One file per family is a good start.

| Slot | Fired when | Today |
| --- | --- | --- |
| `sig.area` (`sig.area.<id>` for one leader's own) | a leader's area signature lands | big |
| `sig.rush` | a rush signature | big |
| `sig.pull` | a pull signature | big |
| `sig.mend` | a mending signature | up |
| `ult` | your ultimate | ult |

Signature ids are the keys of `SIG` in `www/sigs.js` (for example `corvin`, `c_smith`, `c_hunter`).

### Towns (`www/towns.js`, a town's own service)

| Slot | Fired when | Today |
| --- | --- | --- |
| `town.smith` | a weapon is tempered | clash |
| `town.herb` | the wounded are treated | up |
| `town.book` | a lesson is read | page |
| `town.charm` | a charm is bought | sys |
| `town.grain`, `town.salt`, `town.loom` | the other services | coin |

### Interface and world (`www/core.js` and callers)

| Slot | Fired when | Today |
| --- | --- | --- |
| `tap` | any button | tap |
| `page` | a page turns | page |
| `coin` | gold changes hands | coin |
| `up` / `bad` | good or bad news | up / bad |
| `sys` | system notice | sys |
| `god`, `big`, `death` | great events | god, big, death |
| `step` | walking | step |

### Reserved, not fired yet

Named here so files and code agree when they arrive. Ask the director to add the call, or add it and note it in `HANDOFF.md`.

| Slot | Meant for |
| --- | --- |
| `skill.<element>` (`fire`, `frost`, `storm`, `heal`) | the player's own skills in battle and gates |
| `gate.open`, `gate.close`, `gate.lord` | entering a gate, closing it, the lord appearing |
| `duel.open` | a duel begins |
| `voice.<who>` | short non-verbal character sounds |
| `amb.<place>` | ambience loops (needs a loop player; not built) |
| `camp`, `hit.<material>` | camp sounds; blows by armour |

## Adding a call

`sfx('slot.name')` anywhere. In battles use `btSnd('slot.name', gapSeconds)` and in gates `svSnd('slot.name')`; they respect the headless test player and limit repeats. If the slot is new, add its family to `SND_FALL` in `www/sound.js` with the synthesized sound that should stand in (or `''` for silence), and add a row above.

## Sources and licences

| File | Source | Licence |
| --- | --- | --- |
| (none yet) | | |
