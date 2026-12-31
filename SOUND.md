# Sound guide

Every sound in the game has a synthesized fallback made in code, so the game is complete with no sound files at all.
To replace a fallback, save a clip with the slot's name under `www/snd/`, then run:

```bash
node tools/snd-manifest.js
```

That rewrites `www/snd/manifest.json`, the list the game reads to know which slots are filled. The Android and web
builds run it automatically, and the offline cache picks the files up from the same list, so pushing the clips is enough.

This file is the map: which slots exist, where each is fired from, and what plays today when the slot is empty.
Sound effects are Dot's (direction D-24). The single loader is `www/sound.js` (Dot production mixer merged with the director slot contract); nothing in it touches play, saves or music.

## How a slot is answered

The game asks for a sound by name, for example `sfx('wpn.bow.shot')`.

1. If `www/snd/wpn.bow.shot.ogg` exists, it plays. Variants cycle deterministically per resolved slot, on successful playback: `wpn.bow.shot-2.ogg`, `wpn.bow.shot-3.ogg`.
2. If not, the same question is asked one level up: `wpn.bow`, then `wpn`. Shared cue aliases also route existing files without duplicating them. So one file named `wpn.ogg` covers every weapon until finer ones arrive.
3. If no file answers, the old synthesized sound plays (the "Today" column). An empty "Today" means silence.

So: start broad, refine later, and never touch code to add a clip.

## Files

- Folder `www/snd/`, flat. Name = slot + optional `-2`, `-3` + extension.
- `.ogg` (Vorbis) preferred; `.mp3`, `.m4a`, `.wav` also load. Mono, 32 kHz for this pack; normally under 1.6 seconds (horn under 2.5 seconds) and under 60 KB.
- Peak about -3 dB. The loader has mix gains, category caps and a hard 12-voice cap.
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

Originally silent with no files. The slot is `swing.` + the weapon's name in lower case with dashes.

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

### Synergies (director cycle 60; SFX-2)
All 28 sorted pairs in `SYN_N` have their own assembled two-element burst clip, e.g. `syn.light+poison.ogg`. Cues play on the existing automatic meter burst in field and gate. The '+' is a literal filename character; the manifest admits it. This is intentionally a burst cue, not another sound on every passive aura hit.

### Additional / originally reserved slots

Named here so files and code agree when they arrive. Ask the director to add the call, or add it and note it in `HANDOFF.md`.

| Slot | Meant for |
| --- | --- |
| `skill.<element>.<id>` (e.g. `fire.ember`) | now fired by native field/gate skill events; shared eight element aliases |
| `gate.open`, `gate.close`, `gate.lord` | now fired by native gate entry, closing and lord arrival |
| `duel.open` | now fired when a native duel begins |
| `voice.<m or f>.<hurt or effort>` | now fired for known characters; non-verbal shared takes |
| `beast.gate.<kind>` | grunt/fast/brute/elite contact and spit/dash actual launch/charge; two takes each |
| `amb.<place>` | ambience loops (needs a loop player; not built; separate from current one-shot pack) |
| `camp`, `hit.<material>` | camp sounds; blows by armour |

## Adding a call

`sfx('slot.name')` anywhere. In battles use `btSnd('slot.name', gapSeconds)` and in gates `svSnd('slot.name')`; they respect the headless test player and limit repeats. If the slot is new, add its family to `fallbackMap` in `www/sound.js` with the synthesized sound that should stand in (or `''` for silence), and add a row above.

## Sources and licences

| File | Source | Licence |
| --- | --- | --- |
| All 378 sampled files | Exact source, licence, hash and recipe in `www/snd/provenance.json` | CC0-1.0 |

## Dot production implementation (SFX-1)

The owner assigned Dot sound effects, not background music. Start with public-domain/CC0 sources. Use the existing audio calls and mobile settings; never introduce a second game version or new gameplay rules. For new sound needs, register the actual event in HANDOFF.md and this report. All files are mono, 32 kHz Ogg Vorbis, short one-shots. Do not copy music, recordings from games/films, or a file without an independently checked reuse licence.

## Runtime contract
- `www/core.js`: `sfx(name, fallback=name, options)` keeps the legacy synthetic fallback. `META.set.sfx` gates effects; music remains independently controlled.
- `www/sound.js`: sampled cue groups, source-independent variations, native weapon, skill and signature mapping. `WWSound.play` returns true for successfully played or deliberately budget-throttled cues, false for a missing/not-ready cue to enable fallback.
- `www/snd/provenance.json`: file names, size, duration, SHA-256, exact raw source, author, CC0 licence and transformation layers. There are no external audio requests from the game. Director's `tools/snd-manifest.js` lists the actual audio, and the service worker precaches it separately from artwork.
- Field actions use `btSnd` to preserve the existing mute and per-cue timing; actual successful gate swings, hits, spells, companions, pickup/footstep, and duel slips use `svSnd` / `svSampleTick` and preserve bot muting. Do not emit from draw methods; the renderer toggle is irrelevant.
- Initial decode starts on real user interaction or existing call; 4 concurrent loads (including on-demand), 40 MiB decoded-cache cap with least-recently-used eviction, maximum 12 simultaneous sample voices, category caps and cooldowns, quiet low-priority troops, priority cues for major player/leader actions. Variation is deterministic and does not draw from simulation RNG. No audio and no voice firing while muted; currently playing sample voices stop immediately when sound is switched off.

## Source provenance
All used inputs were checked on the primary creator/distributor pages on 30 December 2026:
- Kenney [RPG Audio](https://kenney.nl/assets/rpg-audio), [Impact Sounds](https://kenney.nl/assets/impact-sounds), [Interface Sounds](https://kenney.nl/assets/interface-sounds), [Digital Audio](https://kenney.nl/assets/digital-audio): CC0. The official asset pages were reachable but old direct ZIP links redirected to HTML; the open-game-sfx-index mirror provides the original OGG files, all retrieved hashes checked against its index, and each actual source hash recorded in the manifest.
- artisticdude [RPG Sound Pack](https://opengameart.org/content/rpg-sound-pack) and [Battle Sound Effects](https://opengameart.org/content/battle-sound-effects): direct original ZIPs, CC0 option selected.
- wolfwoot [Male Adventurer RPG](https://opengameart.org/content/voice-clip-pack-male-adventurer-rpg) and cicifyre [Female RPG Voice Starter Pack](https://opengameart.org/content/female-rpg-voice-starter-pack): direct original ZIPs, CC0. Only non-verbal attack and hurt takes, no spoken spells.
- adharca [war horn](https://freesound.org/people/adharca/sounds/539956/) and hnhnh [fire whoosh](https://freesound.org/people/hnhnh/sounds/244926/): public HQ previews of explicitly CC0 sound effects, not music.

CC0 1.0 allows redistribution and adaptation; credits retained voluntarily and all inputs auditable. See [CC0 legal text](https://creativecommons.org/publicdomain/zero/1.0/legalcode). No fee or subscription.

## Coverage and limits
- 16 gate weapon names mapped to 12 distinct family sounds (sword, dagger, fan, spear, bow, staff, hammer, crossbow, thrown blade, wand, axe, whip; sling separately for field). Gate attacks play swing/release, not a fake successful impact. Actual hits add a quieter cue. Generic troops use exact roster role/family; a named hero with known matching weapon uses that weapon.
- 54 active skill IDs routed; eight elemental families distinguish their timbre, shared by rank with gain differences. 54 signature IDs routed to four actual pattern families (area, rush, pull, mend); not 54 bespoke recordings. Existing gate gifts storm/nova, companion shot/blast/ward and actual duel dodge hooks use the same samples.
- Character effort and hurt have masculine/feminine non-verbal variations; unknown character sex does not guess. Generic creatures have growls and shade/brute variations. UI tap, page, coin, latch, pickup shards, footstep, damage, death, horn, reward and system cues are sampled.
- Runtime sound library is a first coherent pass, not recorded dialogue, per-character bespoke voice acting, per-signature unique sound design, a town ambience soundtrack, or music. Physical Android listening, loudspeaker intelligibility and final mix still need owner testing.

## Rebuilding and verification
`tools/sound-production/build.py --source-dir <extracted sources>` derives all compact files; the manifest lists exact archive paths/downloads and hashes. `audit.py` validates encoded levels and formats. `prove.js` plays the actual browser game at landscape phone dimensions, verifies real weapon and signature events, all routes, audio/simulation parity, mute, cap, cache and actual offline decode/playback. See `tools/sound-production/proof.json` and `level-audit.json`. Run the full game smoke suite too.

## SFX-2 expanded palette (owner D-24)

- 362 files total, 289 new recipes; 195 distinct licensed raw inputs, 3,070,821 bytes of encoded audio. All 73 original files remain byte-for-byte unchanged. CC0 sources are the same verified packs as SFX-1, with additional independently hashed archive members and Kenney index entries. No extra credits.
- Two distinct launch/swing takes for every native gate weapon; five physically different shared sword/dagger/spear/hammer/axe contact takes; ten formation-specific impacts, no extra combat RNG. Materials and weapon weight determine foley. Eight nonverbal recordings per sex/action (32 voices in four categories), additional creature takes and 12 gate-enemy attack cues.
- Every 54 active skill ID and 54 signature ID now has exact semantic cue audio. Skills share an elemental palette, with individual foley/transient/tempo design; signatures use characteristic textures (Portcullis metal, Ash Hound growl, Glass Serpent shatter, Marrow Colossus heavy steps). Spell/signature clips are designed treatments, not 108 independently recorded performances. All 28 automatic synergy bursts contain their two constituent elements.
- Two service cues for each of the seven town trades, and separate gate entry, closing, lord arrival and duel opening one-shots. No background loops or music changes.
- Runtime preserves the shared fallback and existing mute; prioritises semantic slots, rotates by successful playback separately per slot. Four concurrent decodes including demand loads, sample cache stays within 40 MiB, uses original 32 kHz mono via OfflineAudioContext when supported instead of storing samples at device output rate. Hard 12 effect voices, category caps unchanged; synergy and signatures share the signature bus, beasts use the creature bus. Exact-clip cold fallback can use loaded family while loading.
- See `tools/sound-production/expansion.py` for the event-specific recipes, `www/snd/provenance.json` for every raw source and output hash, and `reports/Sound effect slots.md` for coverage. The archive originals are not shipped.

## SFX-3 settlement service cues (cycles 69–70)

Eight village and six castle identities now have a short, distinct physical service cue in `town.village.<kind>` and `town.castle.<kind>`. The new exact files play on a successful `A.vil` or `A.cas` action; unsuccessful chance offers still fire the existing bad cue, cooldown/blocked actions stay silent. Fallback remains coin. Sources are the existing verified CC0 packs (five additional exact raw takes); all 362 previous runtime audio files are preserved byte-for-byte. The 376-file manifest totals 3,192,185 bytes. No loops or music changes. Recipes: `tools/sound-production/settlements.py`; rebuild only this batch via `build.py --source-dir <sources> --settlements-only`.


## SFX-4: field Rally (director cycle 142)

The native once-per-battle hero Rally now asks for `battle.rally` instead of the generic reward chime. Two distinct short horn-and-armour response treatments, separate from the existing Rallying Cry ability, rotate across successful plays. Only a permitted successful Rally emits; a rejected/repeated action and muted headless battle stay quiet. It uses the horn category and priority 2, the existing loader and legacy `up` synth fallback. No change to Charisma, morale, soldier states, costs or timing.

Sources: three previously verified raw CC0 inputs (adharca horn and artisticdude's two chainmail takes); exact hashes reverified. All previous 376 outputs and 200 input records unchanged. New total **378 files / 3,219,606 runtime bytes**, no new source credits, music or ambience. Recipe `tools/sound-production/rally.py`; reproduce only this batch with `build.py --source-dir <sources> --rally-only`.
