# P18: Native duel styles and gate-lord movement cues (cycle 42)

Director cycles 34–35 added actual lateral movement, slipping, openings and different attack windows. The old illustrated renderer used a player-facing walk loop even when a lord stood still. This is a draw-only correction using the existing 15 boss and named-person atlases. No new art or gameplay changes.

- Read actual x/y changes in a WeakMap keyed by the native actor. Walk uses observed travel direction (including both strafe directions and retreat), idle/recovery use the existing idle clip. Stationary actors no longer look as if marching.
- Use the actual weapon-family attack clip over the observed native `oa` deadline; where an actual line mover exists, take its angle, otherwise capture aim when the attack starts. No new attack, timer, random call or hitbox. The four human styles have different walk rates; they retain their actual character identity and equipment rather than invented new silhouettes.
- A native `dgI > 0` slip uses the short existing step clip, subtle squash, and a fading echo at the previous observed position only if the real side jump was seen. Cue ends with the native slip interval. During `dlIsOpen`, a stationary lord uses an idle recovery pose and moving duellists keep a restrained walk. Existing sweet-spot bands, pips, open rings, danger geometry, damage and messages stay native and unchanged.
- Inspections expose only a copy of the visual pose fields via `COMBAT2D.bossVisualInfo`; the WeakMap is not in saves. No per-frame image generation, persistent copies or new asset cache keys.

## Verification

Run `CHROMIUM=/tmp/chromium node tools/combat-visual-pilot/prove-lord-motion.js`. Real Glass Serpent gate uses native `svStep` with both circling sides (opposite facing, measured actual movement), native `dlHit` slip (actual ~47-unit jump, zero damage, .28s interval), exact Shatter Coil signature (eight radius-66 one-second circles), advancing authored attack frames and native stationary opening. Four actual named human duels (quick, heavy, gifted, steady) use native move, slip, attack deadlines and opening; distinct native pip counts respected. Repeated paused draws preserve both complete native snapshots and selected visual pose. Fixed fixture directions/attack timing only to isolate the real gameplay functions. Off flag restores native drawing; no page errors. Test result JSON and actual screenshots included.

All 15 prior named boss proofs and actual named duel regression reran successfully on the combined cycle-42 code, including mismatched/unknown fallback and native signature warnings. See `lord-motion-regression.json`. Desktop headless tests only; physical phone performance/review still pending.
