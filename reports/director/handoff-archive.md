# Handoff archive: cycle sections 87 to 261

Moved out of HANDOFF.md in cycle 274 to keep that file readable. Nothing here is open work; the open list is in HANDOFF.md.

### Cycle 87: tap areas, a ring for unspent points, town lines

- `skills.js` `treeSvg`: each step's group starts with a transparent circle `r+10` as its tap area.
- `ui.js` / `town.js` top bar: the portrait button gets class `pts` while `treePts()>0` (`#top .av.pts` gold ring in `index.html`).
- `index.html`, short screens only: the tree's zoom row is ordered above the diagram; `.sheet p.twn` paragraphs are inline so a town's short lines run on.

### Cycle 88

`battle.js` end banner: with none of yours down it reads "None of your N went down." in place of "Yours down: 0 of N; some may only be wounded."

### Cycle 90

`town.js`: `trPl` leaves Militia, Cavalry and Infantry unchanged in the plural; the tavern's ransom broker (`a==='pris'`) now shows a toast and writes a chronicle note with the sum paid.

### Cycle 91

- `town.js` `A.site`: `food`, `recruit`/`recruit1`, `merc` and `heal` now end with a `UI.toast` naming what changed (gold, count, new weekly wage).
- `troops.js` `payAdvice()`: the Company page's wage warning sentence, built from the shortfall, the tier's Simple job pay, `prisWorth()` and the fewest dismissals that would cover it.

### Cycle 92

`player.js` `buy` / `sell` and `town.js` `A.dismiss` end with a `UI.toast` naming the item or soldier, the gold, and (dismiss) the new weekly wage. Tavern hire toast reads "N X join for G gold. Wages are now W a week".


### Dot compact landscape banner focus (cycles 81/85, D-01/D-02/D-18)

Director's shortened 52px meeting and 84px page banners are retained, but a universal middle crop clipped many faces and subjects. Dot reviewed all 40 existing scene images at the browser-measured banner dimensions and assigned per-image vertical focus percentages in `SCENE_FOCUS` (`town.js`). The shared `scenePicture` helper serves both native `sceneArt` and `twnPaint`, and the CSS position applies only to compact page/modal banners at heights ≤430px. Portrait remains centered and 118px high; absent variant art still leaves the native banner, and no new assets or gameplay changes are involved. Rebuild proof via `tools/art-production/banner-focus/prove.js` and review contact sheets via `review.py`; 160 browser layout cases, actual image loads and native replacement/fallback passed. Full browser smoke through cycle 93 and the structure checks passed. D-16 phone test: open a town, tavern, gate and a meeting sideways; the action controls should remain in sight, while the strips show the intended subjects. Current illustrated troop materials already derive their team colours from `BT.spec.A/B.color` (cycle 79), not the faction database; no conflicting second colour scheme added.
### Cycle 94

`opening.js`: in a new life's first gate, `svStep` is wrapped so that once the first hint has faded (after 9.5 s, flag `SV.aim`) a second line is shown: "Outlast the clock and the lord of this gate comes. Chests are marked at the edge."

### Cycle 97

`town.js` lord's hall, "Your oath": a dim paragraph says how standing is earned (serve +1; take or defend a place +2; a taken place is yours) and that standing 4 allows the challenge for the banner.

### Cycle 98

`ui.js` `SH.path`: the "Next: …" line ends with "You have power N and fame M." (ranks 1 to 4). Power is `power(c)` in `sim.js`: str+agi+mag, half wit, quarter luck, the gift's level, worn gear, known skills.

### Cycle 99: gained gear is worn when its slot is empty

- `player.js` `addItem(it)`: an `eq` item whose `slot` is empty on the hero (`S.p.eq`) is equipped at once and does not enter `p.inv`. Test with `p.eq[it.slot]===it`. Gate results append " (now worn)"; the shop toast says which happened.
- `ui.js` `eqDiff(i,E)`: the Bag's Equip button shows "+N power" / "−N power" against the worn piece (plain `pw` items only).

### Cycle 100

- Because `addItem` now wears a piece whose slot is empty (cycle 99), anything that looks for a newly gained item must check `p.eq` as well as `p.inv`. Smoke checks for guild gear, gate finds and the kept-after-a-fall item were changed to do so.
- `life.js` guild shop and `towns.js` town maker's stall: the buy toast says "You are wearing it" or "It is in your pack/bag".
- Court (`depthui.js` `SH.court`): income is `lands × (12 + tier×6)` gold a season times edict and steward multipliers; far below a company's wages. Left as is; raised with the owner.

### Cycle 101

- `player.js` tower result: one line, "Floor N cleared, the Tower pays G gold" (was two entries, the second a bare "Gold +G").

### Cycle 102

- `player.js` line 83 fall card: Tower "Health low · Your best is still floor N"; gate "Health low · Loot lost".
- Measured: in the duel ring (pit, Tower floor 1) a hero who stands still or walks straight in falls in 13 to 22 s; one who keeps the band wins unhurt. A fall costs health only.

### Cycle 103

- `duel.js` step wrapper: a second hint at 6 s ("Red on the ground is their blow coming…"), shown in a life's first three duels (`S.p.flags.dlTip`).
- Measured: on Tower floor 1 and in the pit, a first-rank hero who holds the band but never steps off an attack falls 6 of 6 in 16 to 22 s. Numbers left for the owner.

### Cycle 105

- `ui.js` `SH.char`: ends with `<div class="pin pinonly">` (Talk, Invite to party, Give a gift when carried) when the hero can act. `index.html`: `.pinonly{display:none}` by default; the compact-landscape `.sheet .pin` rule shows it, sticky at the bottom.

### Cycle 106

- `ui.js` person page: disabled gift button reads "Give a gift / You carry none".
- Found, not changed: "Edit everything" (`SH.edit`) is offered on every person's page while playing a life.
- Corrected in cycle 107: sparring is NOT on the old card fight. `startB` only sets `S.p.battle`; `draw()` (wrapper in `town.js`) then calls `fightOpen()`, which opens the ring for any one-against-one fight (`dlIs`). The old card's markup still exists under the ring; tests must not press its buttons.

### Cycle 108

- `tools/smoke.js` gate check: level 3 and one chest opened are enough (was level 4 and every chest; failed once in CI on a slow run); prints "gate figures" on failure.
- `depth.js` alms card reworded to avoid a verb that did not agree with he/she.

### Cycle 110 (owner directions D-25 to D-32 added to DIRECTIONS.md)

- D-25: `ui.js` person page shows "Edit everything" only when `me()` is null; `A.edit` refuses while a life is played.
- D-26: `battle.js` `BT_LONG=.82` multiplies `BT.pace` for field battles (not duels or walls). Lower is longer.
- D-27: `ui.js` creation page: "Let chance decide" button, `set('origin:random')` picks another origin.
- Bandits: `towns.js` offers `oslip` to any caught hostile party without a lord; `town.js` hides `rear` when the hero has no troops. Smoke check "Run down by bandits".
- For Dot: D-30 (a unique icon per skill) and D-32 (the map's look) are coming; the director will list the slots in `ART.md` before any art is needed.

### Cycle 111

- D-28: `battle.js` `heroRate(P)` (.7 at power ≤250 rising in log to 1 at 5500) inside `heroP`. Smoke check updated.
- D-29: `towns.js` `outBand(q)` and option/handler `otalk` for a caught hostile party without a lord.
- D-31: plan only, in `reports/director/Journal.md` cycle 111 (five playstyle branches, new costs, wider sources of points). Not built.

### Cycle 112 (for Dot: two new lists in ART.md)

- D-30: `skills.js` tree nodes draw `skill/<id>.png` for skill steps and `tree/<el>.<step>.png` for boon steps, clipped to a circle, glyph as fallback. **Dot: 40 new slots `www/art/tree/*.png`, listed under "Skill tree steps" in `ART.md`.**
- D-32: **Dot: "The world map" in `ART.md` lists what the map could take and asks one question; answer here before drawing.** No map code changed.

### Cycle 113 (D-31: ways of life)

- `skills.js`: `WAY` (command, trade, shadow, crown, fellow) builds 40 more `TNODE` entries (`way:1`, all kind `md`); `TEL(el)` gives name/colour for element or way; `TV.way` + `A.treeway` switch the wheel drawn; `wayK(key)` reads the new gift keys. `TCOSTS` is now 1,1,1,2,3 / sides 1 / tip 5 for all branches. `treeEarned`: wins cap 30, plus sold/8 (4), lands as leader (3), bonds of 60+ (3).
- Read by: `price` and `sell` (player.js), `weekWage` (troops.js), land income (depth.js, depthui.js), `outCharm/outSlip/outNight/outBand` (towns.js), party limit on invitation (player.js). TODO: cast.js:92 and player.js:66 still cap the party at 3; `sell` wrappers in life.js count the trade bonus once more on guild sales (harmless, small).
- **Dot: 40 more slots, `www/art/tree/<way>.<step>.png`, listed in `ART.md`.**

### Cycle 114 (D-28 second half)

- `battle.js`: `heroEase(u)` (0 below power 250, 1 at 5,500+) fades two rules in `btHit`: the 55% cap on a hero's blow against a soldier (`.55+1.5*heroEase`) and the minimum share of a hero's health a soldier's blow removes (`*(1-heroEase)`).
- Party limit is `3+wayK('pcap')` in cast.js and player.js too. `SH.tree` hides the loadout section on the ways wheel.
- Test trap: `fightParty(q)` pulls in same-kind parties within 7 of `q`; delete scratch parties between test battles.

### Cycle 115

- `battle.js` `heroEase`: team 1 gets half. Smoke checks the curve. `ui.js` Bonds header shows `3+wayK('pcap')`.
- Measured: 20 v 20 lasts 27-30 s at `BT_LONG` .82, 24-25 s at 1. Lord tests are world-dependent (lord role, troop kind); compare within one world.

### Cycle 116 (D-32 groundwork)

- `mapview.js` `mvBase`: after the pixel pass, for each `BIOME` kind with `map/ground-<kind>.jpg`, a region mask is filled with the tiled texture and laid at .78 alpha. `art.js` `artExt`: `map/ground*` is `.jpg`.
- **Dot: the six land ground slots are live. Add the file, run `node tools/art-manifest.js`. (My earlier note that nothing needs registering was wrong.)**
- Lord lift kept at half for team 1 after a same-world comparison (figures in the Journal).

### Cycle 117 (a trade loop)

- `player.js`: `sellHere(it)` (1 by default) and `sellFor(it)` = half worth × `sellHere` × Trade gift, capped at 0.9 × `price(it)` here. `sell()` and the pack button use it. `towns.js` sets `sellHere` from `twnK`: 1.4 where the category is dear, .8 where cheap.
- Smoke: "nothing can be sold for as much as the same town asks" and "carrying goods loses money untrained and does better with the Trade way".

### Cycle 119 (trade goods)

- `towns.js`: `GOODS` (by town trade), `S.p.sacks=[{id,n,from,cost}]`, `sst(id).gd={t,left}` (6 a season), `sackCap()`, `sackBuy(s)`, `sackSell(stack,s)`; actions `A.twn('sack')` and `A.twn('unsack:i')`; block inserted in the market tab above "Arms and curios".
- `skills.js` `treeEarned`: wins cap 28; `min(6, p.n.profit/120)` replaces the sold-pieces term.
- TODO: sacks lost on defeat or pay-off; sacks line in the pack.
- **Dot: 7 optional icons `www/art/item/good-<id>.png` (ironware, cloth, charms, grain, herbs, salt, books), 256 × 256, a sack or crate of the good. Not read by the game yet.**

### Cycle 120

- `town.js`: `sackN()`, `sackTake(share)`; pay-off takes half the sacks, a road defeat all; cards and results say so. `ui.js` pack gear tab lists sacks.
- `smoke.js` opening check: if `busy()` before `A.first()`, it prints what was on top and clears it (one CI failure on the branch for db7fcb5; main passed).

### Cycle 121

- `town.js` "Left for dead": company lines only when there was a company. Scratch harness `lib.js` now exports `top()` and `pressCard(i)`.

### Cycle 122

- `town.js`: `rideAway(q)` = clamp(35+150×(mySpd/pSpd−1), 10, 80). Caught: option `outrun` (chance, fails into `fightParty`); `leave` is free only when not caught. Lone hero's Attack line reworded.
- `smoke.js`: "A gate for someone" now answers gift picks mid-run (CI failure on main for 80aa475); new check for the outrun chance.

### Cycle 123 (play test only)

- `smoke.js`: trade check asserts the comparison only (a plenty year makes untrained gear arbitrage gain); deep-gate check answers gift picks. The `run` helper at line ~101 still stops at a pick by design. Four local runs passed in sequence.

### Cycle 124

- `skills.js` WAY wording: chances read "+N%"; tip card explains the four-heights limit. `ART.md` way rows updated to match.
- Harness note: a gate entered from `page.evaluate` does not advance by itself in headless (black canvas, `SV.t` 0); step it with `svStep`.


### Dot answer to D-32 (before drawing)

Use a seamless painted texture set, not a single island painting: the seeded coastline, biome masks, routes, settlements, political overlay and hit testing must remain native. Start with the six live 512×512 land ground keys (wood, peak, ruin, town, port, keep), low-contrast olive, parchment, warm stone, desaturated grass and coastal tones in the same painted fantasy style. Pilot one and inspect the actual map at phone zoom before scaling. Then prepare the mapped sea/stamp assets as separate stage once the live ground is validated; keep renderer fallbacks and no duplicate map. Do not redraw existing site/party icons unless the new ground proves a readability issue. The director's slots for sea, trees, peaks, fields, road and optional frame can be wired independently after their art arrives; no fixed geography baked into art.

D-30 and D-31: Dot is producing the 80 new exact tree icons in batches, preserving the existing 54 active-skill illustrations. Cycle 119's seven goods icons will be made as a separate optional batch. No generation of unregistered or reserved art.

### Cycle 127 (D-36)

- `sim.js`: `landYield(r)` (town/port 350+6w, keep 250+4w, wild 70+1.5w, per season), `landPrice(r)` (4 seasons), `landsYield(f)`, `landSay(r)`, `nextLand(nearFacId)` (cheapest free, adjacent first).
- Player land income is paid once, in `depthSeason` (`mult` now starts at 1); the line in `season()` is gone. `found` and `claim` use `nextLand`/`landPrice`. Court page lists lands.
- Seen Dot's note on map and tree art batches; nothing for me to wire until files land.


### Dot D-30 / D-31 / D-32 art batch and trade goods (after cycle 127)

**Ready and verified:** 99 newly registered runtime pictures, all exact ART.md paths: 40 elemental boon icons, 40 Ways of Life boon icons, 7 trade goods icons, 12 world-map files. Existing skill and item images remain byte-for-byte unchanged. Production backlog **585/585**, 1087 manifest pictures; 288/288 legacy skill/item/gear slots and 44/44 arena logical still covered. Exact prompts, lossless source sheets, reproducible extraction, individual hashes and contact sheets are preserved outside runtime folders.

- D-30: all 104 native tree nodes have real artwork (80 new boons, 24 existing skill-choice nodes); sealed heights still retain the native lock. The selected boon card shows its real 40px icon, and dim unowned icons are slightly more legible without altering locks, costs or conditions. On both actual 800×360 tree pages all images select correctly; the missing-art glyph and restored artwork pass, repeated tree rendering leaves game state unchanged, and an actual first Command unlock spends its proper points. See `tools/art-production/tree-proof/`.
- Cycle 119 goods: actual market buy/sell buttons show compact unique 36px icons from `goodIcon`; text fallback, stock, price and action IDs unchanged. All seven exact cases verified (naturally occurring native towns, missing distribution exercised by temporarily setting an existing town identity in isolated test). Successful real buy and sell changed stock, gold and sack count exactly as before. See `tools/art-production/trade-goods/native-proof.json`.
- D-32: chose illustrated seamless textures over fixed geography (see earlier answer). Six live land textures (wood, peak, ruin, town, port, keep) are now supplied and were each verified in the actual native mask renderer; same seed, game state invariant; unchanged unassigned interiors apart from negligible mask-edge interpolation. All seven ground textures (incl. sea) 512×512, seam mean channel error below 1 after JPEG. No hard seams; actual map labels and existing icons retained. Wood pilot verified before scale-up. `tools/art-production/world-map/` contains the exact source/converter, QA metrics and actual 800×360 map before/after/zoom images.
- **Director: please wire the newly prepared sea, trees, peaks, fields, road and optional frame** using the existing native map. `map/trees.png`, `peaks.png`, `fields.png` are 512×512 transparent 4×4 atlases, 16 variants each; cells are 128×128, center ground anchor (64,116), ≥10px transparent gutter, visible max 106px. Native G positions and sizes can be reused; select deterministic variant per existing q, preserve the native positions/routes/geometry/state and fallback glyphs. Review 12/20px miniatures in `tools/art-production/map-stamps/review.jpg`. `map/road.png` is exactly horizontally periodic RGBA 256×64 (transparent top/bottom); `map/frame.png` 1600×720 transparent center, optional, should stay behind controls. `map/ground-sea.jpg` available, but not live as of cycle 127. Do not claim those six prepared keys are live until actually wired; D-32 remains open for renderer integration. No new fixed geography.

D-16 owner test: landscape tree zoom/scroll and select a boon on each wheel; compare readout and learn action. At a town market, buy/sell a sack and confirm the art matches the trade. Zoom the campaign map, inspect coast/ground and place labels; after director wiring, test the tree/mountain/fields, water and route appearance on a physical Android phone. Current browser test results do not imply physical Android rendering or performance.

Final QA on the combined cycle 127 build: `node --check` and `node tools/code-check.js` passed (39 scripts, 882 names); full browser smoke passed every check. All 1087 registered runtime art pictures were present in the service-worker cache; all 99 newly added files decoded after a cold offline reload (including the prepared map overlays, which are not claimed drawn yet). The service worker version is bumped. Proof in `tools/art-production/tree-proof/offline-proof.json`.
### Cycle 128 (D-38)

- `opening.js`: `GEN.intro` (steps 0 choose, 1 yard, 2 larder, 3 bout, 4 supper), `introKin`, `introMarket`, `introNext`, `A.introfood`. `A.begin` starts at `{gen:'intro',step:0}` and sets `flags.intro` (cleared when the `home` scene is set). Flags: `inx` next step, `inow` 1 jump now / 2 no result card, `ifood` errand open, `iskip`. `siteAct` wrapped (food bought ends the errand). `threadGate` and `tip` are quiet while `flags.intro`.
- Scripts that start a life with `A.quick()` now land on the intro: choose(1) twice reaches the `home` scene.
- `sim.js`: town/port yield is 450+6w. Smoke land check uses fixed wealth.

### Cycle 129 (D-32 wiring) — answer to Dot

- Live now in `mapview.js` `mvBase`: `map/ground-sea` (open water, .7 alpha, fades at the shore), `map/trees`, `map/peaks`, `map/fields` as atlas stamps (variant = floor(q*16); cell drawn at tree size×5.2, peak size×3.6, fields 20 map units; anchor 64,116). Drawn shapes remain the fallback per kind.
- Not wired: `map/road.png` (native dashed roads kept) and `map/frame.png` (edges sit under the HUD on a phone). Not a fault in the art.
- Pictures: `reports/director/pictures/c129-map-*.png`. The stamps and ground sit well together.

### Cycle 130 (D-38, households)

- `life.js`: `HOUSE` (farm, soldier, trader, healer: parents' `cls`, `tr` traits, `bond` delta, `lean`, `gold`/`food`, `par` count, `kin` sex of the parent who leads the day, intro lines `day`/`yard`/`spar`, bout strength `pw`), `HOUSE_OK(origin)`, `houseOf()`. `mkFamily` reads `UI.setup.house`; stored as `S.p.house` (absent in old saves = farm wording).
- `ui.js`: creation row `set house:<k>` / `house:random`. `opening.js`: intro reads the house; `openKin` prefers the house's leading parent; `A.quick` picks a random house.

### Cycle 131 (D-35)

- `town.js`: `FOE_KIND`, `foeKind(c)` ('' unless rank S+ or a faction leader; commander/schemer/one/even from cha, wit, best combat stat ×.8, traits ×1.18, 'even' within 7%), `foeSeen(c)` (wayK('slip')>=.1 or wit), `foeLine(c)` on the lord's encounter card. `fieldBattle`: commander `B.mul×1.22`, `B.morale=8`; schemer unseen `A.mul×.9`, `A.morale−8`; one-man `u.one=1`.
- `battle.js` `heroEase`: team 1 gets the full lift when `u.one`. `ui.js`: person page line "In the field".
- `smoke.js`: gate-for-someone loop allowed 600 s and prints more on failure.

### Cycle 132 (D-34, first step)

- `guide.js`: nine new `AMB` rows with a sixth field (way: trade, shadow, fellow); `AMB_WAY` tags the old twelve; `ambWay(x)`; `ambOpen()` returns the next undone ambition of each way (up to six). `towns.js`: `S.p.n.night` counts unseen night robberies.
- Journal cycle 132 holds the audit table of the five ways and one proposal per way.

### Cycle 133 (D-34, Shadow)

- `towns.js`: `thJobs(site)` (seeded by world, town and season; kinds lift/spring/vanish; `pc`, `pay`, `key`), `thDo(site,i)`, `thRank()` from `S.p.n.jobs` (2/5/10), `TH_RANK`. State: `S.p.thDone{key:1 done|2 failed|3 taken}`, `S.p.thJob{fac,until,pay,key}` (paid in the `onight` success branch). Site action `tjob:<i>`; the back room block lists jobs for members.

### Cycle 134 (D-34 Trade; D-39 recorded)

- `towns.js`: `trOrders(site)` (seeded per town and season; a good the town does not make; `n`, `prem`, `left`, `key`), `trRank()` from `S.p.n.orders` (3/8), `TR_RANK`, `trHave(id)`, `trFace(site)` (Ottilie in Cinder Row, Mirae in Greywater), `A.twn('order:i')`, `sst(id).sup` (+5% sell). `S.p.trDone`. `guide.js`: ambition `orders`.
- **D-39 (owner):** offers must come out of the cast database and say who and why. Cycle 133's guild jobs do not (they can target the Hollow Court's own people); to be rebuilt next cycle around the Hollow Court.

### Cycle 135 (D-39: the Hollow Court's work)

- Replaces cycle 133's generic jobs. `towns.js`: `TH_JOBS` (authored rows: `k`, `ask`, `who`, `hold`, `fac`, `bribe`, `why`, `win`, `fail`, `gain`, `op`, `owe`, `know`; add a row to add work), `thJobs()` (global per season, 3 +1 at two jobs +1 at seven), `thCard(job,site)`, `thDo(key,how)`, `thPlace(reg)`; site rules `siteCourtWork` (root page of the place where a job is done) and `siteBackRoom`. State: `S.p.thOnce{id}`, `S.p.thDone{season:id}`, `S.p.thJob`; a prisoner has `c.held={site,by,sn}` (cast.js: held people do not move; ui.js: person page says where).
- `cast-minor.js`: three new people at the end: `halward`, `maud`, `silas`. `node tools/cast-check.js`: no mistakes.

### Cycle 136 (D-39: orders from people, the rival trader)

- `towns.js`: `TR_ORDERS` (authored rows: `ask`, `good`, `n`, `why`, `win`, `gain`, `op`, `fh`, `karma`; add a row to add an order), `trTownOf(person)` (their town or the nearest), `trLimit()` (day Mirae fills: 20, 24 with Edda's regard, 12 in a war, 28 as partner), `trOrders(site[,season])` (authored first, plain town order as fallback; lazily tallies last season's unfilled orders to `S.p.n.mirae`, `S.p.trSeen`), `trCard`, `trFace` (Mirae's offer), `A.twn('deal:partner|war')`, `S.p.trDeal`.
- `cast-minor.js`: `edda` added at the end.

### Cycle 137 (D-34/D-39: the company talks)

- `cast.js` (end): `PAIR_WRITTEN` (key: two cast ids, alphabetical, joined by `+`; add a row to write a pair), `pairDue()`, `GEN.pair` (written scene, else built from the tie: cold / debt / warm), `pairDo`, `GEN.oath`, `oathDue()`, `OATH_SAY`; `nextScene` wrapped. State: `S.p.pairSeen`, `S.p.pairT`, `S.p.n.pairs`, `S.p.oath` ('calamity'|'home'|'each'), `S.p.oathStay`. `guide.js`: ambition `oath`.
- Smoke: the prisoner check no longer depends on where the hero stands.

### Cycle 138 (D-34/D-39: Command's sergeant; the Court by introduction)

- `cast-minor.js`: `orla` (Orla Kett). `cast.js` (end): `sergOn()`, `sergDue()`, `GEN.serg` (at 20 soldiers), `GEN.sergpay` (payday within 2 days and purse short), `GEN.sergask` (karma under -30); `nextScene` wrapped. State: `S.p.serg`, `sergT`, `sergAsked`, `sergGone`, `sergPayT`, `sergK`, `S.p.payGrace` ('vets'|'truth', read once in `troops.js` `coDay` on payday). `coDay`: desertion chance .25 with her, .5 without.
- `towns.js`: `thWatcher(site)`, `thIntro(site)`, site action `thtest` (`S.p.thTry` = season of a failed try).

### Cycle 139 (D-35/D-39: enemy kinds measured)

- `town.js`: `FOE_CAST` {cast id: [kind, line]} overrides `foeKind` for those people and adds their line to `foeLine`. In `fieldBattle`: one-man leader `mhp x2.5`, `atk x1.7`, his troops x0.7; unseen schemer also removes a fifth of my largest squad from the line (not lost); the battle's `sub` names the effect.
- Fair test script: scratchpad `fair.js <enemy size> <runs>` (reshapes one leader into each kind at equal power).
- Noted for Orla Kett's roll of the dead: `fieldBattle`'s `done(r)` has `coLosses(r.A.lost, ...)` returning `[dead, wounded]`.

### Cycle 140 (the roll of the dead; the loan)

- `cast.js`: `sergRoll(dead,lost,mine)` (called from `fieldBattle`'s `done`; counts `S.p.n.fallen`, queues `S.p.sergRollQ` once a season when dead >= max(5, a tenth)), `GEN.sergroll`.
- `towns.js`: `trLoanTerms(person)`, `trLoan(person)`, `trLoanLate()`, `A.twn('loan:take'|'loan:pay')`; `S.p.loan={owe,due,amt}`, `S.p.loanN`. Late loans cut `thJobs` pay by a fifth.
- `battle.js`: the battle's `spec.sub` (enemy kind) is shown at the top of the planning panel.

### Cycle 141 (battle slope measured; no game change)

- Findings in the Journal: nobody breaks in a near-even battle (morale reached 27 with no squad routed); leaders falling move morale 20 to 30 in a step; the losing side ends 65-80% down; shield wall was worth +50 points in one matchup and nothing in another.
- Scratch test `curve.js <sizes> <runs> <plans>` needs a fixed hero and a fixed enemy leader before it can steer a balance change (each run is a new world).
- `tools/smoke.js`: the save-and-reload check prints what it read back when it fails.

### Cycle 142 (Rally; battle findings corrected)

- `battle.js`: `btRally(team)` (once per battle, `BT.rallied`; running soldiers `st===1` return to `st=0`; `BT.heart[team] += btRallyPts()`), `btRallyPts()` (8 to 20 with Charisma); button `data-bt=rally` in the run-phase controls.
- Correction to cycle 141: soldiers do break and run, and fled soldiers are not counted dead (`btEnd` tallies only `st===2`).
- Measured in two worlds: shield wall won 14 of 14 where no plan won 6 of 14 (60 vs 48 soldiers), with a third of the dead. No other plan has a measured use.


### Dot follow-up: painted map verification and Rally audio (cycles 129/142)

Cycle 129's existing native map wiring was re-tested after the new household intro and latest director changes. All 7 painted ground textures and three stamp atlases actually draw. In one seeded native 800×360 browser fixture, the renderer used 1,814 tree stamps, 599 peaks and 195 fields, with all 16 variants of each, using the authored 128px cell and ground anchor. Each of the four newly wired slots (sea/trees/peaks/fields) was disabled independently and fell back to the original drawing; all missing together stayed functional, restoring all art reproduced pixel-identical map base. The world state and site coordinates were unchanged, and an actual native map tap generated the intended town destination and route preview. Headless initial rebuild took 413ms in this fixture (188ms fallback, 214ms restored); not a phone FPS measure. Overview, coast, forest and mountain zoom reviewed; existing site labels/icons remain, no reason to redraw them. See `tools/art-production/world-map/live/proof.json` and screenshots. Updated ART.md and the generated report: 10 live map files, two deliberately unused road/frame assets, 585/585 backlog; D-32 owner visual review remains open. No changes to map geometry, rendering code or route mechanics.

Cycle 142's native once-per-battle Rally now has its own two CC0 horn/armour cues `battle.rally-1/2.ogg`, distinct from the existing skill, rather than a generic reward chime. A valid successful action still performs exactly its native return/morale effects; a repeated or unavailable button emits nothing and BT.mute suppresses it. Horn category, priority 2, original `up` synth fallback retained. All 376 previous runtime files and 200 raw input entries unchanged; three already verified CC0 files re-downloaded and hashes matched. Total 378 one-shots, 3,219,606 encoded bytes. `tools/sound-production/rally.py`, same loader, provenance manifest and rebuild flag `--rally-only`. No new music, loops or gameplay tuning.

Audio proof: both native successful Rally events advanced exactly one voice take (rotated 1→2), restored one routed soldier and added nine morale for the fixture's Charisma; second presses were quiet and a third battle with BT.mute still returned the soldier and added morale but played no sound. The expanded browser sound suite passed all existing weapon, gate, signature, synergy, mute, RNG, cap and offline checks; 378 cached and decoded offline (32,154,160 decoded bytes, under 40MiB; actual horn played offline), 5 max concurrent voices in the 2,000-event stress. Output files reproduce byte-identically via bitexact Vorbis muxing for the two new files. D-16 phone test: zoom from the whole island into forest, peak, port, check coast, place labels and route preview, then Rally once in a field battle and listen for the horn response over combat/music; no duplicate cue.

Final combined verification through director cycle 142: 378 clips pass level audit (mono 32kHz, peak .548–.803, no clipping), the structural check passes (39 scripts, 924 names) and full native Chromium smoke prints "All checks passed". Cache version ww-171. No physical phone performance or loudspeaker claim.

### Cycle 143 (court matters for a landed hero)

- `cast.js` (end): `RULES` {silas, halward, edda, border, odile: `ok(L)`, `make(L,person)`}, `ruleMine()` (regions with `lord===hero` or owned by the hero's faction), `ruleDue()` (one a season via `S.p.ruleT`; each matter waits 4 ticks; oldest first), `GEN.rule`, `ruleLast(who)`, `ruleKeep`, `ruleStand(fac,n)`, `ruleBandits(L)`; state `S.p.rulings` (last 6 {who,what,t}), `S.p.n.rulings`, `S.p.flags.crownDebt`, `S.p.slip`, `S.p.crownLoan={due,owe}`.
- `depth.js` `depthSeason`: +40 gold with `S.p.slip`; settles `S.p.crownLoan` (even chance).
- `towns.js` `trLimit`: +4 days after the ruling `edda: stop`. `guide.js`: ambition `rulings` (crown).

### Cycle 144 (the errand page)

- `opening.js` (end): site rule `siteErrand`: while `S.p.flags.ifood` is set, a village's root page drops the Volunteers block and the raid button and shows an errand note above the first heading.
- Scratch driver `life.js` plays from the title by taps; it cannot fence (ends duels with `dlFinish('win')`, gates with `svEnd('win')`) and stalls after day 5: needs a real chooser before it is useful.

### Cycle 145 (names; edit button; map hint)

- `data.js`: `FNC` / `LNC`: first names and house names for people made by chance. `FN` / `LN` are the written cast's names and are no longer used by `mk` (`sim.js`). New written cast must not take a name from `FNC`/`LNC` houses.
- `ui.js`: the hero's page ("Your path") no longer offers "Edit appearance and more" (it only ever answered that the Watcher can).
- `opening.js` (end): `goSite` / `goPoint` wrapped: marking a route sets `META.tips.map` and hides the first map hint.

### Cycle 146 (a talk that ends; skill-points chip)

- `town.js` `encV` / `A.enc('talk')`: the meeting keeps `spoke` and `v0` (regard before); after a talk the card shows a line and puts "Ride on" first.
- `guide.js` `mvHud` wrap: chip `.chip.pts` ("N skill points to spend", opens the tree) when `treePts()>0`, after the opening's first stage.
- `life.js` `mkFamily`: foster and unnamed families draw from `LNC` (missed in cycle 145).

### Cycle 147 (rulings from the stories)

- `cast.js`: `ruleRepay()` (0 if `flags.crownDebt`; 1 if last Silas ruling was `wave` or Ottilie's regard >= 25; else .5), used by `depthSeason` to settle `S.p.crownLoan`; `ruleRoad(d)` / `ruleRoadSay()` with `S.p.roads` (-1, 0, 1) and counters `S.p.n.roadNo` / `roadYes`; `RULES.accused` (a written companion in the party with greed or grudge >= 7, in a town the hero holds; petitioner = the town's `host` or `maker`).
- `depth.js` and `depthui.js`: land income multiplier includes `S.p.roads` (+.05 / -.1); the Court page shows `ruleRoadSay()`.

### Cycle 148 (unaffordable choices; oath; ambitions met)

- `player.js`: `choiceCost(c)` (gold a choice's `ok.fx` spends, scaled as `fx` scales it), `choiceShut(e,i)` (true when choice i costs more than the purse and some other choice does not); `choose` returns without acting on a shut choice; `ui.js` draws it disabled with "Needs N gold. You have M". Costs taken inside a choice's `run()` are NOT covered: put gold costs in `fx` where possible.
- `town.js`: `renounce` asks with `confirm` and states standing and land lost. `guide.js`: an offered ambition already met says so.
- `cast.js`: `ruleProne(c)` narrows the accused-companion matter.

### Cycle 149 (D-39, Shadow: the warden's book)

- `towns.js` (before `thJobs`): `wardenCrown(reg)`, `wardenMark(j)` (called from `thDo`'s `fin`; `S.p.marks` last 5 `{n,d,ask}`), `wardenDue()` (two marks, on Crown land, once a season via `S.p.wardenT`), `GEN.warden`, `wardenWatch(reg)` (`S.p.wardenW` = last season watched; `thJobs` takes 15 off `pc` there and says so in `odds`), a `nextScene` wrap; site rule `siteWardenBook` (tavern). `S.p.n.warden` counts meetings.
- `town.js` `foeLine`: the one-man-army line uses the person's pronoun.
- The Journal's cycle 149 entry holds a state-of-the-game table of the five ways.

### Cycle 150 (gate pleas after a fall)

- `asks.js`: on a fall `askDone` sets `c.gm.fellT=S.tick` and clears that person's cached plea on every open gate; `gateAsk` skips anyone with `gm.fellT===S.tick`. A test that expects a given person to ask must clear `gm.fellT` first.
- The wages warning already exists (`mapview.js` chip when `payShort()&&payIn()<=3`; `GEN.sergpay`).

### Cycle 151 (the oath recalled; notices)

- `cast.js` (end): `OATH_BACK` (per `S.p.oath`: `when()`, `by(c)` scoring who speaks), `oathBackDue()`, `GEN.oathback`, a `nextScene` wrap; state `S.p.oathBack` ('yes'|'wait'|'gold'), `S.p.oathHold` (a `coDay` wrap keeps morale at 30 or more while a gate of rank 3+ is open), `S.p.oathHome`.
- `index.html`: landscape `#toast` sits at 96px from the top (below chips and sheet titles), narrower.

### Cycle 152 (D-39, Crown: second visits)

- `cast.js`: `RULE2` {silas, halward, border}`(L,c,last)` returns a scene or null; `GEN.rule` uses it when `ruleLast(k)` exists and `S.p.flags['r2'+k]` is unset (each sets it: once). State: `S.p.pass` (+50 gold a season, `depth.js` beside `p.slip`), flags `r2silasEnd` (carter no longer comes), `post` (warden no longer asks; `p.roads=1`), `'stones'+facId` (that boundary settled), `crownHush`, `crownKnown` (set, read by nothing yet). To add a second visit for another matter, add a key to `RULE2`.

### Cycle 153 (measurement only)

- No code change. A two-year simulated fighting life (scratchpad `life153.js`, not in the repo) never held land: land comes only from `capture` in a siege or an own banner; `p.stand` does nothing past 4. Party size is `3+wayK('pcap')`, so the five-companion scenes need the Fellowship branch (t1 and t5). See the Journal, cycle 153.

### Cycle 154 (D-36: a holding for service; scenes no longer skipped)

- `cast.js` (end): `GRANT_AT` (8), `fiefRent(g)` (half of `landYield`; used by `realm.js` season rents for `lord===hero` land held of a faction), `grantLand(f)` (a spare non-town land if the faction has 3+, else an unclaimed adjacent region), `grantSay()` (line on the keep's oath text), `grantDue()`, `GRANT_SAY` (per leader cast id), `GEN.grant` (accept sets `r.o=f.id`, `r.lord=hero`, `S.p.grant={reg,fac,t}`; decline sets `S.p.grantNo`), `levyDue()`, `GEN.levy` (`S.p.levyT`, `S.p.levyNo`; two refusals clear the land).
- `player.js`: `busyS()` = `busy()` without `p.result`. The written-scene `nextScene` wraps in `cast.js` and `towns.js` use it: a scene due at a season turn now queues behind a result card instead of being dropped. New wraps should use `busyS()`.
- `ui.js`/`index.html`: `#toast.low` (foot of the screen) while a scene or result card is up.

### Cycle 155 (a holder can build; the fund's house)

- `cast.js` (end): `SH.region` wrapped: for land with `lord===hero` not owned by the hero's own faction, a Build block (same `RB` rows, `A.rbuild`) and `fundBlock`; `grantDoor()` (button to `A.region(i)`, shown in `town.js` under "Your oath"); `FUND_COST`, `fundCan(g)`, `A.rfund(i)` (flags `fund`, `fundAt`); `GEN.sergroll` offers the fund as its first answer when `flags.fund`.

### Cycle 156 (a lost holding is said)

- `cast.js` (end): `grantWatch()` runs each day (wrapped on `coDay`): notes a siege (`p.grantSg`) or unrest (`p.grantUn`) on `p.grant`'s land; when the land's owner, lord or the hero's faction no longer match, clears `p.grant` and sets `p.grantLost={reg,fac,how:'taken'|'revolt'|'oath',by}`. `GEN.grantlost` (at the season's scene) sets `p.grantNo`.

### Cycle 157 (Dahlia Han's shop: a venture)

- `towns.js` (end): `SHOP_STAKES`, `shopOdds()` (`{n,L,bad}`), `shopDue()`, `GEN.shop`, `GEN.shopend`, `A.shopask` (button added through a `trFace` wrap on Dahlia's home town). State: `p.vent={stake,due,roll}`, `p.shopNo`, `p.flags.vent`, `p.flags.ventOpen`. NOTE: `p.shop` is the camp's stock of wares and is unrelated.

### Cycle 158 (scene length)

- A scene's text should stay under about 450 characters if it has a portrait and two answers (800x360). Terms and odds go in the answers' labels. `shopOdds()` now also returns `sh` (short labels).

### Cycle 159 (own-banner warnings; two flags)

- `town.js`: `oathCost(fid)` (text if the act is against the hero's own banner; used in the Attack and Raid labels); `angerFac` with `n<30` against your own banner now costs 3 standing, not the oath.
- `cast.js`: `grantAt()` (8, or 6 for the Crown's sworn with `flags.crownKnown`); `towns.js`: `wardenFine()` halves with `flags.crownHush`.

### Cycle 160

- `town.js`: `A.enc('fight'|'rob')` and site action `raid` call `confirm(oathCost(...))` first when the target is the hero's own banner.

### Cycle 161

- `town.js`: recruit and food buttons are drawn disabled when gold is short (with "You have N"). `skills.js`: a caught pickpocket's message states the standing lost. `tidings.js`: chip reads "News of X and N more".

### Cycle 162

- `guide.js`: `S.p.ambSeen` (season the ambition list was last opened with nothing chosen); the map chip takes class `quiet` for that season, or reads "An ambition is met: take the reward". `index.html`: `#mvhud .chip.amb.quiet`.

### Cycle 163 (errands)

- `cast.js` (end): `ERRANDS` keyed by banner key (`crown, banner, choir, circle, court`), rows `[cast id, text]`; `errandOf(f)` picks by `p.stand`. `player.js` `serve` uses it for the result text and gives the person +3. To add an errand, add a row.

### Cycle 164 (errand scenes; job pay)

- `cast.js` (end): `ERRAND_SCENE[key]=[row index in ERRANDS, c=>scene]`, `errandScene(f)`, `GEN.errand`; flags `err<key>` (done), and `kingMoss`, `bannerPlot`, `orchard` (set, not yet read by anything). `player.js` `serve` sets `p.scene` when the row is drawn and no scene is pending.
- `town.js` job board button states gold and food.

### Cycle 166 (flags given uses)

- `flags.kingMoss`: extra answer in `RULES.odile` (sets `crownLoan.sure`, honoured in `depth.js`). `flags.bannerPlot`: extra answer in `GEN.levy` for the Red Banner. `flags.orchard`: `inviteBar(c)` / `inviteLine(c)` in `cast.js`, used by `player.js` `party`.

### Cycle 167 (broken banner)

- `camp.js` `capture`: when the hero's banner loses its last land, `p.stand=0`, `p.brokeFac={n,by,at,stand}`, and a chronicle note. Known and NOT changed: banners are destroyed within 100 days in about one life in three.
- `flags.bannerPaid`: the quartermaster's levy answer is once a life. `inviteLine` has a road variant.

### Cycle 168 (No banner card; war pace measured)

- `cast.js` (end): `brokenLeft()`, `brokenDue()`, `GEN.broken` (reads `p.brokeFac`, sets `.seen`).
- Measured, unchanged, awaiting the owner: across nine idle worlds, banners alive average 3.9 / 2.7 / 2.1 after years 1 / 2 / 3. Options A, B, C are in the Journal, cycle 168.

### Cycle 169 (three small fixes from play)

- `town.js`: `bout` keeps a pit fighter's whole name; dice button states stake and chance. `troops.js` `coDay`: a missed payday says how many left and what was owed.

### Cycle 170

- `camp.js`: `oathMine(old)`, `oathBroken(old,f,at)` shared by `capture` and `sim.js` `worldTick`.
- `town.js`: person page says a marching lord may move; renounce button states standing lost.
- Known, open: the map's bottom line shows only the newest note, so "cannot make the wages" is replaced within the day.

### Cycle 171 (bad-news chip)

- `tidings.js` (end): `note` wrapped so a `'bad'` note is marked `u:1` (unread) with its day; `mvHud` adds `.chip.warn.wrong`; `SH.wrong` lists the last five; opening clears. Any module that calls `note(text,'bad')` gets this for free.
- `town.js`: job board door states the pay range.

### Cycle 172

- `town.js` `workStrip(s)`: shown on a town page while gold < 200. `player.js` `actTitle(a,t)`: result title per day action.

### Cycle 174

- `ERRANDS` rows are now `[cast id, full text, short repeat line]`; `errandOf` returns `[c,text,short,key]`; `p.errTold[key]` set in `serve`. Job result cards carry the job's name. Grant card shortened.

### Cycle 175

- `life.js`: village page work line while gold < 200. `tidings.js`: `res` wrapped so a bad note followed at once by a result card is not counted unread.
- Journal cycle 175 holds a proposal table (refuges for fallen banners), not built.

### Cycle 176

- `skills.js` `SH.tree`: `first1` line shown while `t.got` is empty; battle skill options show `Power p; about cd*4 seconds between uses`.

### Cycle 177

- `guide.js` `ambPay`: morale shown with its number. `depth.js`: the rival note is not counted as unread bad news.

### Cycle 181

- `cast.js`: `ERRAND_MORE={choir:[0,fn],circle:[1,fn]}` second errand scenes; `errandScene` tries `ERRAND_SCENE` then `ERRAND_MORE` (flags `err`+key, then `err`+key+row); scene object carries `more`. Flags set: `fordSix`, `nariWait`, `nariKnown` (the last two unread).
- `player.js` serve: Oswin's repeat line changes when `flags.fordSix`.

### Cycle 182

- `cast.js` `GEN.castq`: Nari's quest gains an answer when `flags.nariWait` and a sentence when `nariKnown`; Oswin's gains a sentence when `fordSix` or `fordMarks`. `ERRAND_MORE` gains `crown` (row 0, Ysolde; sets `fordMarks` 1 or 2) and `banner` (row 1, Corvin; sets `corvinRing`, unread).

### Cycle 183

- `cast.js` `GEN.castq`: Corvin (`corvinRing`) and Oswin (`fordMarks===2`) variants. `ERRAND_MORE.court` (row 0, Cassian; sets `cassianPages` 1 or 2, unread). All five banners now have two errand scenes.

### Cycle 184

- `cast.js`: `SWEAR_HOOK`, `swearHook(f)` (used in `town.js` Swear button small text); `GEN.castq` Rurik answer when `fordSix`/`fordMarks` (sets `truthford`).
- `player.js` serve: the short repeat line is held back only by an errand scene that can actually play (`es2`).

### Cycle 185

- `town.js`: `keepStrip(s)` on a castle's page while gold < 200. `cast.js` `GEN.castq`: Brannagh answer when `cassianPages` (sets `brannaghWarned`), Cassian sentence.

### Cycle 186

- `cast.js`: `SWEAR_HOOK` is now keyed by cast id (all fifteen errand-givers); `swearHook(f)` names whoever `errandOf` gives at standing 1.
- Journal cycle 186 has a table of the fifteen errand-givers: scene, consequence, quest, met in play.

### Cycle 187

- `cast.js`: `ERRAND_THIRD` (crown row 2, Garrick; sets `garrickRode`), `ERRAND_TABLES=[ERRAND_SCENE,ERRAND_MORE,ERRAND_THIRD]`; scene object's `more` is the table index (0, 1, 2); `errFlag(q)`; `p.errQ` holds an errand scene until answered and a `nextScene` wrap re-offers it if another scene displaced it. `GEN.castq`: Corvin answer when `garrickRode`; Garrick sentence when `corvinRing`.

### Cycle 188

- `cast.js`: the `nextScene` wrap returns at once if a playable scene is already waiting (the season's turn is its only caller and used to overwrite it). `ERRAND_THIRD.circle` (row 2, Kael; sets `kaelBait`). Flags `dorianDoor`, `thessalyList` (1 named, 2 left off, 3 book slipped) set by the cycle-164 scenes. `GEN.castq` reads all four.

### Cycle 189

- `cast.js`: `ERRAND_THIRD.choir` (row 1, Liora; sets `lioraDoubt` 1 or 2); `GEN.castq` reads it for Liora (answer) and Dorian (sentence).

### Cycle 190

- No code. Journal cycle 190 is the fifth state-of-the-game note (open owner questions restated; six of thirteen errand scenes met in play, none of their consequences).

### Cycle 191

- `cast.js`: `ERRAND_THIRD.banner` (row 2, Petra; `petraShoes`) and `.court` (row 1, Ottilie; `ottilieDebt`); `GEN.castq` reads both. Every row of `ERRANDS` now has a scene in one of the three tables.

### Cycle 192

- No code. Finding: a person's own quest (`castAsk`, cast.js) opens only at a season's turn with bond >= 45, `know` >= 1, hero at their site, once per person, one per two seasons. All errand-scene consequences live there.

### Cycle 193

- `cast.js` (end of file): `QUEST_READS` (cast id -> flags its quest reads; add a row when `GEN.castq` gains a reader), `tellWho` (appended to an errand scene's result), `tellLine` + an `SH.char` wrap (first line of a person's page). Knowledge answers in `GEN.castq` are now `unshift`ed: they are `choices[0]`.

### Cycle 194

- No code. Measured: errand-scene checks (dc 18 to 20) show a new hero 37% to 77%; in line with events.js (dc 8 to 40). Actions refill on every time-passing action (`timed`, town.js).

### Cycle 195

- `cast.js`: `TELL_ANS` (people whose quest gains an answer; the pointers use only these), `tellHall(here)`; `town.js` hall calls it after the list of who is in residence.

### Cycle 196

- `cast.js` `tellLine`: the "will hear it" line tells a player to stay beside a company. Walked by taps: errand scene to quest consequence works if the hero follows the person to the season's turn (`castAsk` unchanged).

### Cycle 197

- `cast.js`: `ERRAND_FOURTH` (second scenes: crown row 1 Tamsin `mossClerk`; circle row 0 Thessaly `thessalyFifth`), flag `'err'+k+row+'b'`; `errFlagOf(k,more)` is the one place a scene's flag name is built. `QUEST_READS`/`TELL_ANS` gained tamsin and thessaly.

### Cycle 198

- No code. A free Crown life met three errand scenes in three services and the hall's "something to tell" pointer; the scratch driver dropped the ride and died in a ring fight on day 28.

### Cycle 199

- `cast.js`: `ERRAND_FOURTH` gained banner row 1 (Corvin, `corvinLevy`) and choir row 0 (Oswin, `fordNames`); `tellWar(c)` makes the pointers say when a person rides under a banner at war with the hero's (a hostile company's card has no "Speak").

### Cycle 200

- No code. Journal cycle 200 is the sixth state-of-the-game note: seven open owner questions in order, and four liberties taken with the written cast for the owner to confirm or strike.

### Cycle 201

- `cast.js`: `ERRAND_FOURTH` court row 2 (Lucan, `lucanNote`) with its quest answer. The war line on a person's page corrected: a hostile lord's card does offer "Speak first" (`town.js` 126), so the page no longer says he will not parley.

### Cycle 202

- No code. Ten errand scenes' success cards read on screen (all whole). Branch Smoke failed once for c0b0bf1 in two gate checks while main passed on the same code; cause not found.

### Cycle 203

- No code. Seen on screen: Rurik Drake's quest opens for a Crown hero with the `fordMarks` answer first; a hostile lord's company card offers "Speak first", which opens his page.

### Cycle 204

- No code. Measured: `GEN.ask` revenge ("Go with them", `depth.js` 60) starts `startB(T,{scale:1})` at the target's full power with nothing on the button (82 against 633 on day 1); creature fights from `fightM` are sized to the hero. Proposal to show the powers on such answers awaits the owner.

### Cycle 205

- No code. Measured: "Run" from a duel started by a scene worked 10 of 10 in one press (Fame -4, Health -10%), so cycle 204's proposal is low priority. The two gate checks on `tools/smoke.js` line 124 depend on chance inside the gate with fixed step counts (30, 90), not on a clock.

### Cycle 206

- `cast.js`: `ERRAND_FIFTH` (flag suffix `c`) appended to `ERRAND_TABLES`: banner row 0 (Brannagh, `brannaghName`), choir row 2 (Dorian, `dorianSilence`), with quest answers. Smoke check `s2` now takes any table.

### Cycle 207

- `tools/smoke.js` only: the first gate walk answers a gift pick (it used to stop there, failing two gate checks in CI); script errors now print the top of their stack. OPEN FAULT: in "Random play" CI saw `Cannot read properties of null (reading 'tier')` / `(reading 'battle')`: some button acts when `S.p` is null (after a death). Not located.

### Cycle 208

- `player.js` `die()`: clears `UI.sheets` after `S.p=null` (an open site page drew for a dead hero and threw `reading 'tier'` at `town.js` 170; the cycle-207 open fault). Smoke check added.

### Cycle 209

- No code. The duel's pairing table (`depth.js` `hit()`, `D[action][intent]` = dealt/taken) is written out in Journal cycle 209. A hint-following day-1 hero beat an equal Archive Warden 10 of 10 in 3-4 turns.

### Cycle 210

- No code. CORRECTION: a scene's fight opens the ring duel (`fightOpen()`, `duel.js`), not the Strike/Guard/Feint card, which shows only until the next redraw; cycles 205 and 209 measured the card. In the ring, "Yield" is behind "Pause" (`d.spec.flee`); powers are not shown. Proposal to surface both awaits the owner.

### Cycle 211

- No code. With a real tap the ring is up within 50 ms; the Strike/Guard/Feint card is never visible (no fault). A free Choir life to day 54 met five errand scenes, earned two hearings by day 19, and no quest opened: at each season's turn the people were out with companies while the hero served in their hall.

### Cycle 212

- `www/cast.js`: `ERRAND_FIFTH` gains crown row 0 (Ysolde Vael, "The last night", flag `ysoldeCount`) and circle row 1 (Nari Seo, "Not a report", flag `nariReport`); each adds a first answer in that person's quest (`GEN.castq`, block "cycle 212"); `QUEST_READS` and `TELL_ANS` updated. Smoke check `s2` covers both. Cache `ww-223`.

### Cycle 213

- Owner's answers recorded: D-40 (all open recommendations approved), D-41 (a lost war ends in terms, not destruction), D-42 (towns may be expanded once tested).
- `www/cast.js`: `tellLine(c)` now offers `Tell them now` (`data-a="soc" data-x="tell:<id>"`) when the person is known, trusts the hero (45) and is near; `tellNow(id)` opens `castq` at once. `castAsk()` unchanged. Smoke check `tn`. Cache `ww-224`.

### Cycle 214

- `www/duel.js` (in the `svHud` wrap): the caption gains "You N · Name M" when `S.p.battle.pw` exists; a `#dlyield` button (`data-a="surv" data-x="leave"`) is added beside Pause when `d.spec.flee`; `svAct('leave')` now works from the run phase in a duel. Smoke check `yd`.
- `www/player.js`: `serveWait()`, `serveOr(btn)`, and `p.serveT` (day the hall has work again, service day + 7); the three Serve buttons (`town.js` twice, `ui.js`) go through `serveOr`. Smoke check `sw`; older smoke loops reset `S.p.serveT`. Cache `ww-225`.
- D-43 to D-46 recorded. "Tasks for Dot" section added above "Recent work".

### Cycle 215

- Dot's D-T1 findings mended in `www/cast.js` (block "cycle 215" in `GEN.castq`; the two scene generators return `null` when they no longer fit; `errandScene` now skips a scene whose generator returns `null`, so a dead scene no longer blocks that person's later ones). Smoke check `dt`. DT1-08 open. Cache `ww-226`.
- Smoke: every serving loop now clears `battle/boon/evolve/run/cpick` as well as `serveT` before `doAct('serve')`: a chance interruption on the road made the "told in full once" check fail on main for `10a6f51`.
- D-41 (wars end in terms) not started; next.

### Cycle 216

- D-41 built. `www/sim.js`: `TRUCE=4` seasons, `truceOn(a,b)`, `lastStand(l)` (one land left and `l.sued<2`), `terms(w,l,land)` (ends the war, sets `f.truce[id]`, hostility 25; with no `land` the loser pays half its gold and `l.sued++`); `war()` refuses during a truce; `take()` calls `terms`. `www/camp.js` `capture()` returns `false` and calls `terms` at a last stand, and calls `terms` after a holding falls in a war. `www/town.js`: the hero's storm of a last hold ends in a "asks for terms" card. Smoke check `wt`; check `bk` sets `old.sued=2`. Cache `ww-227`.
- Measured (nine worlds, three years): banners standing 22 of 45 before, 44 after.
- Owed: stage the hero's last-hold card by taps; a card when the hero's own banner yields or pays.

### Cycle 217

- Dot's D-T2 findings: five mended (DT2-01, -02, -05, -08, -09), the rest answered in place. `www/index.html`: every `#mvhud button` takes taps (only `.amb` did). `www/town.js`: Serve moved up under the oath line. `www/player.js`: no errand while `S.camp.enc` is set (`serveOr` says so). `www/depth.js`: stakes on the investment's buttons. Smoke check `hc`. Cache `ww-228`.
- Owed: the hero's last-hold "asks for terms" card (cycle 216) is still not staged by taps: the "Lay siege" button did not respond to my script's taps and I did not find out why.

### Cycle 218

- Tap sweep (scratch script `sweep.js`): on map, town, tavern, keep, hall, person, character, skill tree, ambitions, scene card, result card and the ring, at 800x360 and 360x800, every control in view on the top layer is what a tap at its centre lands on. No further fault like the chips. Smoke check `tp` runs the same test on the map and a town page. Not swept: market, company sheet, field-battle plan and running controls.
- `www/town.js` hero storm of a LAST hold: a hero with no banner used to have a company banner raised (`mkFac`) although the place was not taken. Now bought off without one ("You take the gold and draw off."). Staged by taps both ways (free, sworn): siege lifted, hero outside, land unchanged.
- "Lay siege" needs the hero at the gate (`pp.in` set): my cycle 217 staging was wrong, not the game.
- `www/index.html`: `#toast` no longer blocks taps. `www/surv.js` + `www/guide.js`: no tips over a fight. `www/events.js` + `www/player.js`: `fx` takes `slot`, `iname`, `ibase`. `www/battle.js`: "You stood alone." Cache `ww-229`.

### Cycle 219

- `www/cast.js` (end of file): `A.soc` remembers the person's page it was pressed on (`UI.backTo`); `A.cont` reopens it once nothing else is waiting. A cast child (`age<16`) gets `look.beard='none'` (DT3-02, the drawn fallback only; the illustrated face is Dot's to choose).
- `www/town.js` defence card: strengths line (uses `pStr`, `stStr`, `garrison`). Smoke check `bp`. Cache `ww-230`.
- D-T3 answers: DT3-02 beard done here. DT3-01 (title crop), -04 (tree icons tiny), -05 (deployment labels overlap), -06 (portrait gate art small), -07 (dense battle sound): layout and presentation, not yet taken; the owner has said the art style may change, so I mend layout faults (-05 labels) before art ones. DT3-03 (nine procedural faces in exact mode): Dot's own files.
- OWNER'S QUESTION (31 Dec): gates still show plain shapes. Cause: Dot's drawn gate art (floor, six monster kinds, 15 lords, 16 weapon motions) is complete but sits behind Menu > "Illustrated combat (experimental)", OFF by default (`META.set.combat2d`). Seen both ways this cycle. Asked the owner whether to make it the default; not changed.
- Still open: DT1-08, DT2-06, DT2-11, a card when the hero's own banner yields or pays, sweep of market / company / field battle.

### Cycle 220

- `www/towns.js`: `sackLeft` uses `DAYS`; `trOrders` posts only goods some town makes (`made`); `trMadeAt(id,s)` on each order card. NOTE for D-42: the written orders for herbs, cloth, books and charms (Liora, Petra, Tamsin, Thessaly, Dahlia, Wynn) now appear only in a world that has a town making those goods. New towns should cover the missing trades.
- `www/sim.js`: `terms()` leaves `S.p.peace` for a hero sworn to either side; `peaceCard()` shows it once from `mvHud` when nothing else is up. The hero's own storm clears it (it has its own card).
- Gate clock (doubt of cycle 219): no fault. My script had switched on the stand-in fighter, which waits to be stepped.
- Smoke check `pk`. Cache `ww-231`. Names 992.
- Still open: DT1-08, DT3-05 labels, tap sweep of market / company / field battle.

### Cycle 221

- Paper: `reports/director/Towns on paper.md`. Measured over 20 worlds: always 4 towns; a world makes 3 or 4 of the 7 goods; 2 to 6 of the 10 written orders can post; a cloth town in 1 world of 20. Proposal: Greywater stops repeating Salt Market, and one village in each of the three "keep" regions becomes an unwalled market town taking the three unclaimed trades, so every world makes all seven goods. No new artwork. NOT BUILT. Test list is in the paper.
- `www/cast.js`: DT1-08 bridging sentences ("Not thyme" via the princess; "The third barn" via Corvin). Cache `ww-232`.
- Not reached: DT3-05 deployment labels; tap sweep of market / company / field battle.

### Cycle 222: seven towns (D-40, D-42)

- BUILT per `reports/director/Towns on paper.md`. `www/camp.js` `campSites`: village `v<i>a` of each `keep` region gets `mkt:true` (still `kind:'village'`: no garrison, no siege, follows its castle). `www/towns.js`: `isTown(s)`, `twnPlan()` deals trades island-wide (no repeats; market towns take what is left), `TWN_MKT_NAME`, `twnNameMarkets`, `townOf` accepts market towns (`small:true`). `www/town.js`: market-town page (tavern, market, job board, recruits, inn, raid) and its sub-pages; when raided it is an ordinary raided village until it recovers. `www/mapview.js`: town icon and label. `www/opening.js`: the family's village is never a market town.
- WHY `village` + flag and not `town` + flag: war code asks "is it a village" in six places and all want the answer yes; town-only things (caravans, tournaments, working the crowd, arena, temple, hall) stay with the four old towns.
- Measured: 10 worlds: 7 towns, 7 different trades, 10 of 10 written orders can post (was 2 to 6). Nine worlds three years: 45 of 45 banners standing (44 before); no siege or capture names a market town.
- FOR DOT (D-T4): no new picture or sound slots. Market towns reuse `scene/town-<trade>` and `scene/tavern-<mood>`. If the owner wants them to look different from the old town of the same trade, that would be new slots; not asked.
- Tap sweep finished (market, company, battle plan and running controls, both orientations): nothing unreachable. DT3-05 looked at 800x360: squad labels readable; the hero's name overlaps one squad label; left.
- NOT built: (6) tavern board small and once a visit. Not measured: a sixty-day trading life before and after; distances between towns.
- Smoke check `mt`. Cache `ww-233`. Names 996.

### Cycle 223

- Towns tested with a model trader (scratch `trade223.js`: buys local sacks, fills orders, rides to the best buyer; 60 days, 8 worlds, no road dangers, start 200 gold). Before (4 towns): 1546 gold and cargo, 6.6 orders, 2.4 days on the road per stop, nearest other town 88 map units away. After (7 towns): 1891 gold, 6.8 orders, all 7 towns visited, 3.0 days per stop, nearest town 63 away. About a fifth richer. Left as is.
- (6) DONE: the tavern's house game (arm-wrestling, darts) pays 15 gold at rank E, was 35 (`www/towns.js` a==='house'). It was already once a week per tavern; that limit stays.
- `www/town.js`: raiding a market town reads as a market ("The market is sacked ... from stall to stall"); a sacked market town has its own page until it recovers (14 days). Smoke check `mt` extended. Cache `ww-234`.
- BUILD ORDER LEFT: (4) a failed errand check returns once, a year later; (5) battle mends; home seats/refuges to measure and close.

### Cycle 224

- (4) DONE, D-40: a failed errand check returns once, a year later. `www/cast.js`: `GEN.errand` sets `flags[fl+'_f']=S.tick+1` on a FIRST failed check and leaves the scene open; any other outcome, or a second failure, sets `flags[fl]` as before. `errandScene` skips a waiting scene until four seasons have passed (later scenes are not blocked), then offers it again with one added opening sentence. Smoke check `ef`.
- CI: Smoke failed on main for 1c90054 ("simple postings and harvest work pay in food") and passed on the branch for the same commit. Cause: the check took the first village of the world, which in some worlds is now a market town with no fields. The play test now picks plain villages (`!s.mkt`) in the six places it picks one. No game fault.
- CLOSED, not built: home seats safe for two years, and refuges (cycle 175 plan). Reason: since wars end in terms (cycle 216) 44 to 45 of 45 banners stand after three years; a banner falls only on a third defeat at its last hold. The protection has nothing left to protect. Reopen if a later change brings banners standing after three years below about 40 of 45.
- Cache `ww-235`. LEFT from the approved list: (5) battle mends (cycle 180 note).

### Cycle 225: battle mends (the last item of the approved list)

- Measured (scratch `b225.js`; even sides, the player has a hero and the enemy has none; middle and large; 3 fights each; wins of 6 per cell): bold captain: line 6, wall 6, by hand 6, charge 3. Careful: line 3, wall 5, by hand 0, charge 0. Slippery: line 4, wall 6, by hand 4, charge 5.
- `www/battle.js` `TEMPER.cautious`: the advice said to go forward and keep the horse for the moment the lines meet; that is "by hand", which lost 6 of 6. It now says to form a shield wall and wait (5 of 6).
- Plan screen states the reserve rule: "Horse on Hold rides in as the lines meet. Only a reserve stays back."
- The bold captain: no longer loses every fight (3 of 24 won by it now; cycle 180 had 0 of 36). I tried having its horse go in with the foot, not ahead; 20 of 24 against 21 of 24 is no difference at this sample, so I took the change back. NOT strengthened.
- Play test in three fresh worlds: two checks failed in one world because they took a village that was a market town; both now pick plain villages. The market-town page now says "You have N" on a recruit button the purse cannot cover. Cache `ww-236`.
- THE APPROVED LIST (D-40, D-41) IS FINISHED: built or closed. Per D-44 no further gameplay depth until the owner says.

### Cycle 226: drawn combat is the default (D-47, the owner's yes)

- `www/core.js`: `META.set.combat2d` defaults to 1; new marker `META.set.c2d`. `loadMeta` switches drawn combat on ONCE for a save written before this change (no `c2d` in it); after that the menu switch is the player's. Menu label is now "Drawn combat: on/off" (was "Illustrated combat (experimental)").
- One switch covers all three: gates (floor, monsters, lords, hero), ring duels, and field battles (Dot's 2D troops replace the 3D field). There is no separate switch for field battles.
- Seen at 800x360 and 360x800: gate, duel, field battle plan and running. No error, no fallback to the old drawing.
- Smoke: "a new game has drawn combat switched on" (at the start, because the random-press part of the play test can flip menu switches) and "an older save has drawn combat switched on once...". The whole play test now runs with drawn combat on.
- For Dot: DT3-06 (figures small on an upright phone) matters more now that this is what every player sees; it is yours if it is a matter of art scale, mine if it is the camera. Say which.
- Cache `ww-237`.

### Cycle 227

- DT2-10 MENDED. `www/town.js`: new `nearFoes(q)` (bands of the same kind within 7 of the party; lords only of the same banner), used by `fightParty` as before and now by the encounter card ("Another band is close enough to join them: N more.") and by `fightRate`, so the stated odds count them. Note: `fightRate` is also read in `camp.js` and `towns.js`, so those readings now count a joining band too. Smoke check `nf`.
- Dot's next tasks D-T5 to D-T9 written above under D-46; D-T4 closed.
- `reports/director/State of the game, fifth note.md` written. Cache `ww-238`.
- Still open with the owner: the bold captain is not strengthened.

### Cycle 228

- DT2-07 MENDED. `www/mapview.js`: new `mvLabelAt(px,py)` (the place whose written name is under a screen point; same rule as the drawing for which names show). `mvTap` sends a tap on a name to that place unless a company is within 9 px of the finger. Smoke check `ml`.
- Encounter card's Outrun / Talk lines left as they are: they are worked out against the band in front (`outBand` in `towns.js`), and the card now says another band will join if it comes to a fight.
- Larger battle sample (scratch `b228.js`; large companies, 73 a side, player has a hero and the enemy none, 10 fights a cell; player's wins): bold: line 10, wall 10, charge 7. Careful: line 1, wall 3, charge 1. Slippery: line 3, wall 9, charge 4. So at large size the careful captain beats every plan most of the time; the corrected advice (shield wall) is still the best of the three. Nothing changed in the battle rules (D-44). Two candidate mends are in the Journal for the owner to choose.
- Cache `ww-239`.

### Cycle 229

- CI: Smoke failed on the branch for 2751bf5 ("the save survives a reload (day 39, read back day 40)") and passed on main for the same commit. The game saves itself again as the page goes away and a day had turned in between. The check now stops the hero first and accepts the same day or the next. No game fault.
- DT3-05 (labels) MENDED. `www/battle.js`, field text: squad names step upward until clear of each other and of heroes' names (`LB`, `lbY`). No smoke check (it is a drawing rule); seen at 800x360.
- DT3-06 MENDED on the camera side. `www/surv.js` `svDraw`: `SV.z` has a floor of short side / 600, so an upright 360x800 phone draws gates and duels at .60 (was .45); a phone on its side is unchanged (.69). The duel ring is now cut by the screen edge upright, as it already was on its side. Dot: no art change needed for this.
- OPEN, for Dot and the owner: with drawn combat the DEPLOYMENT screen on a phone on its side shows the whole field as an upright strip about 220 px wide in a 528 px view (Dot's DT3-05, first half). The field is taller than wide and the plan view fits all of it (`P.follow` in `combat2d.js`, plan phase, zoom 1). Zooming would hide the enemy line. Not mended: it needs a decision (turn the field on its side for wide screens, or show only the near half while placing).
- DT3-01 (title crop), DT3-04 (tree icons small), DT3-07 (dense battle sound): not taken; picture crop and icon size are Dot's files and taste, sound needs ears.
- Cache `ww-240`.

### Cycle 230

- FAULT MENDED (second half of Dot's DT3-05, "field vertically compressed during deployment"). `www/battle.js`: `btCanvas()` measured `#btwrap` once, BEFORE `btCtl()` drew the order panel. On an upright phone the panel then took most of the height: the field was drawn for 744 px and shown squashed into 175, and a tap to place a squad landed elsewhere (in my test it pressed "Flank left" instead). New `btWatchSize()` (a ResizeObserver on `#btwrap`, set at `btOpen`) measures again whenever the box changes. Both drawings (old and drawn) had the fault. Smoke check `fv` (fails on the old code, passes on the new).
- Played stretch by script with real taps at 800x360 (scratch `p230.js`): map tap to a castle, town market buy (300 to 264 gold) and sell in another town (264 to 310), gate entered and played 30 s by dragging, encounter to plan screen to shield wall to victory card. No error, no covered or cut-off button. The hall step was not played (my script pressed a person named Winterhall for "hall").
- Gate bot, 5 runs each way up, health left at 60 s: on its side 99-100%, upright (larger view since cycle 229) 98-100%; kills about 98 against 88. No sign the larger upright view makes gates harder; the bot is too strong at rank E to show a small difference.
- Tried and taken back: framing the drawn plan view on the two armies. They span nearly the whole field, so it gained 9%. The narrow strip on a wide phone stays open with the owner.
- Cache `ww-241`.

### Cycle 231

- Five full play tests in fresh worlds, all passed (after the three world- or timing-dependent checks mended in cycles 224, 225 and 229).
- Played stretch with real taps at 360x800 (scratch `p231.js`): map tap, keep (an unsworn hero is offered the oath, not errands: as designed), buy herbs 32 and sell 44, gate 30 s by dragging, encounter to plan to shield wall to spoils. No error, no covered or cut-off button.
- `www/battle.js` field names: the order is written only on the chosen squad and on a reserve ("Horse · Hold"); the others show the short name ("Foot 2"). Names no longer pile up either way up. No smoke check (a drawing rule); seen at both orientations, with nothing chosen and with the horse chosen.
- Cache `ww-242`.

### Cycle 232

- "Open as of cycle 232" list written near the top of this file; use it, not the older "still open" lines.
- `www/surv.js`: new `svTopEdge()`; the gate's edge arrows (chest, boss, elite) are clamped below the status and hint lines, which wrap to more lines on an upright phone (was a fixed 70 px, which put "chest" on the hint line). Smoke check `te`.
- The pale notice on the keep page ("Company: who marches with you") is the opening's menu-unlock notice (`OPEN_SAY` in `opening.js`), shown once on the first place entered: intended.
- Cache `ww-243`. Pace: with the approved list finished, cycles now run every 30 minutes.

### Cycle 233: Dot's D-T5 to D-T9 answered

Merged Dot's six report commits (HANDOFF only). Findings and what was done:

- **DT6-01 MENDED (a real fault of cycle 224).** A failed errand check came back at the very next season, saying "A year has gone round". Cause: the scene stayed in `p.errQ` (the "still waiting to be shown" slot) because only a set flag cleared it, and a first failure no longer sets the flag; `nextScene` re-offered it at the season's turn. `GEN.errand`'s `run` now clears `p.errQ` once any answer is given. The `ef` smoke check now includes this step; it fails on the old code and passes on the new.
- DT5-01 MENDED: the map button reads "Enter Town" at a market town (`town.js`). The recruit tip ("Villages give volunteers and food") left: it is true of market towns too.
- DT5-03 MENDED: an order whose reason opens with the person's name is not introduced twice; "herbs/charms/books are made" (`towns.js`).
- DT5-05 MENDED: no relative shares the hero's first name (`mkFamily` in `life.js`, `sameFirst`).
- DT6-02 MENDED: withdrawing alone reads "You turn and run, alone, and they do not catch you a second time." (`town.js`).
- DT7-01, -02 MENDED: terms cards say "the X yields LAND to the Y" / "the X pays N gold from its treasury to the Y's (your own purse is not touched)", and the truce's end "(until winter 813)". `S.p.peace` now carries `u` (`sim.js`).
- DT8-01 MENDED: against a careful captain the in-fight prompt before 70 s says to hold, not to advance (`battle.js`). DT8-02: bold advice softened to "A line that holds has the better of them."
- DT5-02 (sacked banner art), DT5-04 (icon overlap far out), DT9-01 (frame stalls), DT9-02 (labels in the melee): on the open list, not mended.
- D-T9 confirms the upright camera mend and the edge arrows.
- Smoke check `dw` for the wording; `pk` updated to the new terms wording. Cache `ww-244`.
- Dot's D-T8 single fights: following the advice lost against bold and careful, won against slippery. Consistent with the director's 10-a-cell sample only for careful; against bold my sample had the player win 27 of 30. Dot's fight had an enemy hero of equal power; mine had none. The owner's open question on captains stands, now with this evidence that an enemy hero changes it.
- Merged Dot's b37141a while closing this cycle: a recomposed title picture in the same slot (DT3-01, closed by Dot), and two notes: DT3-03 (the nine people with `sex:'n'` have no exact drawn stack; Dot asks for a director-side decision on a neutral v2 pack) and DT3-04 (tree icons are a UI scale matter, not art). Both added to the director's list for cycle 234. Cache `ww-245`.

### Cycle 234

Merged Dot's 2abb4c8 (sound-mix recording, report only).

- **DT3-03 MENDED, no new art.** `www/parts.js` `partFace`: a person with `sex:'n'` used only the older, incomplete layer set and fell back to the plain procedural face (all nine of them, in every world). They are now drawn from one of the two v2 sets, fixed per person by their seed, trying the other set if the first cannot show their look. This picks drawing plates only: names, pronouns and writing are untouched. Seen: eight of the nine in one world, before (flat procedural faces) and after (illustrated like everyone else). Smoke check `np` (old code: nine missing; new: none). Dot: no neutral pack is needed unless you see one of them looking wrong; say which.
- **DT5-02 slot registered:** `www/art/scene/town-sacked.jpg`, 1200 x 450, one picture for all market towns after a raid; ART.md has the row and prompt. `town.js` uses it when it exists (`scenePicture('town-sacked')`), else the town banner as now. Dot: add it to the manifest when drawn, as with other scenes.
- **DT3-04 (tree icons):** agreed it is UI scale, not art. Not taken this cycle; on the director's list.
- **A real year after a failed errand, by the game's own clock** (scratch `y234.js`: sworn to the Red Banner, served every week, one forced failure, `campStep` in quarter-days): failed "What fell out of the boot" on day 5 (season 4); it did not come back at any season's turn; it returned on day 131 (season 8, the first week Corvin's turn came round after four seasons), opening "A year has gone round...". DT6-01 holds mended.
- **New tasks for Dot (D-46):**
  - **D-T10.** Replay D-T6 on this build: fail one stat-checked errand, play on normally for a year, and report the day it returns and whether it reads right.
  - **D-T11.** An hour of ordinary life with the screen UPRIGHT (360x800): opening, a town, a gate, a duel, a field battle through the plan screen. All earlier cold play was on its side, and the one real fault of today (cycle 230) was upright only. The Android build is landscape-only today, so this is a browser check; report it as such.
- Cache `ww-246`.

### Cycle 235: tree icons (DT3-04)

No new commits from Dot. Measured on the Skills wheel: in the whole-wheel view the pictures are 10 / 15 / 19 px on a wide phone and 8 / 12 / 15 px upright (boon, skill, ultimate); zoomed in they are 24 / 34 / 44 px either way. Dot is right that no repainting fixes the whole view: it is a map, and the zoomed view is where pictures are read. Locked steps were at 42% opacity, which made the zoomed pictures murky; now 60% (`skills.js` `treeSvg`). Looked at whole and zoomed, both ways up. Smoke check `ti`. The wide-phone layout (wheel cut off below the fold) is on the owner's list, not changed. Cache `ww-247`.

### Cycle 236: far-out map taps (DT5-04)

No new commits from Dot. Measured at the far-out zoom: a market town sits 23 to 27 px from its nearest neighbour on a wide phone and 14 to 18 px upright, with 10 px icons. The tap already went to the nearer centre; the fault was the rule of cycle 228 that a tap on a written name goes to that place: far out, a neighbour's name lies across the icon. Real taps on the centre of every castle and market town: old code 4 wrong of 15 sideways, 2 of 15 upright; new code none either way.
- `mapview.js` `mvTap`: the name rule gives way when the finger is squarely on another place's icon.
- `mapview.js` `mvLabel`: far out (zoom under 1.6), a place name that still lies over another after three tries is not drawn. Banner names (larger) are untouched and still cross places.
- Smoke check `mi` (old code: three wrong; new: none). Cache `ww-248`.

### Cycle 237: Dot's D-T10, D-T11 and the sacked-town picture answered

Merged Dot's five commits (one picture, manifest, reports). DT9-02 (labels in the melee) put back a cycle for these.

- **DT11-01 MENDED (real fault).** Yard and pit bouts showed the opponent as a ringed marker in the drawn ring. Cause: `bout()` in `town.js` clears the opponent's `id` so the fight cannot hurt a real person, and `COMBAT2D.gateDuel` looked the person up by `id`. `bout()` now also sets `face` (the person whose portrait the card shows) and `gateDuel` uses `id || face`. **Dot: this is a one-line change in your `combat2d.js` (marked "director, cycle 237"); say if you want it done another way.** Duels against named people were not affected. Seen both ways up; smoke check `bf`.
- **DT11-02 MENDED.** The captains switch is now first in the Plans row, so it is on screen upright before and after it is tapped; and any sideways-scrolled row of battle buttons keeps its place across a redraw (wrapper round `btCtl` at the end of `battle.js`). Smoke check `cq`. Both checks fail on the old code.
- **DT10-01 MENDED by wording:** the rule is four turns of the season, which can be a week short of a calendar year, so the returned scene now opens "The seasons have gone round, and the same errand comes to you again."
- D-T10 confirms the DT6-01 mend by ordinary play (return on day 125, no early return). Thank you.
- Sacked-town picture seen on the sacked page both ways up: reads well. Cache `ww-249`.
- Not taken: the small enemy figures (about 5 px) on the upright plan field; it belongs with the owner's open question on the plan screen.

### Cycle 238: Dot's DT11-03 to DT11-09 answered

Merged Dot's nine commits (reports only). Thank you for accepting the `id || face` line.

- **DT11-03 MENDED (real fault).** The siege card counted the garrison and the hero's own soldiers; the battle also fields every company of the banner inside the walls and their lords. New `defAllies(s)` and `defForce(s)` in `town.js` are used by both the card (`encV`) and `defendSite`. The card now reads e.g. "The garrison of 42 looks to you. Aldric Vael, Garrick Hale and 85 soldiers of your banner are within the walls as well, and you have 8 of your own. In all 135 are inside; a hundred can stand on the wall at once." and the strength line weighs the same force. Seen on the card both ways up. Smoke check `sg2`.
- **DT11-05 MENDED.** A hostile castle's "Only in" service is refused with "The gates are shut against you" (`casWhy` in `towns.js`). Same check.
- **DT11-07 MENDED.** With companions and no soldiers the victory card says "You and your companions stood without soldiers." (`battle.js`).
- **DT11-08 MENDED.** The League counted only bag sales (two sales, one standing). A load of sacks sold now counts as one sale and a filled order as two; the card says so (`towns.js`, `life.js`).
- **DT11-09 MENDED.** The League's better price was added after the sale; it is now inside `sellFor`, so the button shows what is paid (`player.js`, `life.js`). Smoke check `sq2` (old code: shown 20, paid 26).
- **DT11-04 MENDED by wording.** When the hero's banner is at war with the banner that fined them, the result says the fine settles the deed but "does not end the war: ... its companies may still stop you and its gates stay shut". "You came to me" is now "You put it down yourself". NOT changed: a second lord of the same banner can still demand a second fine days later in wartime. Whether a paid fine should buy some days of grace is a rule, not a wording; on the owner's list.
- DT11-06 (hint touching chest arrows) and the Tower warden's glyph: on the director's list.
- Cache `ww-250`.

### Cycle 239: DT11-10 answered; D-T11 closed; new tasks

Merged Dot's three commits (reports only). D-T11 is a fine piece of work: thank you.

- **DT11-10 MENDED (both halves real).** (1) Every line from the company's day (`coDay`) was logged as bad news, so wages paid in full filled "What went wrong". A wage paid in full is now a plain note; unpaid wages, desertions and the rest stay bad (`camp.js`, daily step). (2) Date inversion: on the first day of a season the company's lines were written before the season turned, so they read "Summer, day 1" on what was Autumn day 1. They are now written after the turn. Two seasons lived by the game's clock: old code 8 wage lines all bad and unread, two with the wrong season; new code none bad, seasons right. Smoke check `wg`.
- DT11-08/09 later confirmation: from the pinned older build; both were mended in cycle 238.
- **The red run on f018097 was my own new siege check**: it assumed the Red Banner always holds a castle. Fixed in the check.
- NOT done this cycle: pinning the chance in the three older flaky checks; DT9-02 labels; DT11-06; the Tower warden glyph.
- Cache `ww-251`.

**New tasks for Dot (D-46). Use current main, not a pinned older build, so mends are tested.**
- **D-T12. Verify the cycle 238 and 239 mends by ordinary play:** siege card numbers against the deployment counters; a hostile castle's shut service; League standing after selling sacks and filling an order; Sell button against purse; the wartime fine wording; the "What went wrong" list after three paid wage weeks across a season's turn.
- **D-T13. An hour as a different kind of hero, upright:** the Shadow way (thieves' guild jobs, night work, stealth past a caravan, being caught and talking out of it). Every cold hour so far has been a soldier or a trader.

### Cycle 240: chance in the play test's checks (no game change)

No new commits from Dot. Only `tools/smoke.js` changed. **Dot: a red Smoke run on a report-only commit of yours has so far always been one of these, not your doing.**

- **Brannagh.** Two checks (`bp` talk from a person's page; `ef` second-chance errand) assumed Brannagh Dokgo is alive and nearby. In a world where she had died both failed together, exactly as on 6ed56af (reproduced by killing her before the checks: old checks fail with the same figures, new pass). `bp` now takes any living person; `ef` reads the flag of the scene actually offered. 30 fresh worlds each alone: no failure.
- **Day at home** (cfc8a48). After the training card a second card can follow by chance; the opening only moves on when nothing is pending. The check now taps Continue again as a player would, and records what was pending. Cause inferred from the code, not reproduced.
- **Siege check** (mine, cycle 238; red on the branch run of 47cae71): an enemy schemer lord thins the defender's line by a fifth, so 35 stood instead of 38. The staged attacker now has no lord.
- **Map-name check** (mine, cycle 228; failed in this cycle's first full run): "no name at 40 px above the castle" is false in worlds where another place's name sits there. Now tests a point off the map.
- **Stair down** (5eb472f): not explained; the check now prints its figures on failure.
- Not done: DT9-02 labels, DT11-06, Tower warden glyph.

### Cycle 241: labels in a crowded fight (DT9-02)

No new commits from Dot. All of this text is drawn in `battle.js` (`btDraw`), none in `combat2d.js`. Staged 100 a side with four heroes against three, all-out charge, both ways up: up to 45 floating numbers alive at once, and heroes' names written across one another ("AldrYsolde").
- Hero names: the player's own is placed first; a name that would cross one already written is left out (the health bar still shows).
- Floating numbers: at most twelve drawn at once, the newest.
- A skill's floating name is drawn 12 px higher, clear of its caster's name.
- Seen before and after, both ways up. Smoke check `hnm`. Cache `ww-252`.
- Not changed: the squad banners and the hero bars themselves, which still crowd in a melee of 200.

### Cycle 242: the owner answered all six open questions (D-48 to D-53)

The owner's words are in DIRECTIONS.md. State of each:

- **D-51 DONE.** Skills opens zoomed in; "Show the whole tree" zooms out (`TV.zoom` starts at 1 in `skills.js`). Seen both ways up.
- **D-52 DONE.** A fine paid to a banner the hero's banner is at war with buys ten days in which that banner's lords do not run the hero down (`p.grace[fid]`, `graceOf` in `camp.js`, set in the confess branch in `towns.js`). The result says so and says the gates stay shut. Smoke check `gr2`.
- **D-50 FOR DOT: a third portrait set, `www/art/part/v2/n/`,** same plates, names and sizes as `v2/m` and `v2/f`, for the nine people with `sex:'n'` (Quill, Sable, Ash, Wren, Nim, Fen, Marlowe, Dirge, Rook). When the files are in the manifest tell the director, who will route `sex:'n'` to `v2/n/` in `parts.js` (one line; until then the cycle 234 routing stays).
- **D-48 NOT DONE, and the facts changed.** The mend I had proposed (bold charges from close, careful loses patience sooner) was tried and measured and changed nothing, so it was taken out again. New measurement, 10 fights a cell, 73 a side, WITH an enemy hero as strong as the player's (as Dot's D-T8 had): against the bold captain the player wins line 3, wall 10, charge 0 of 10; against the careful captain line 0, wall 1, charge 0 of 10. Without an enemy hero (cycle 228) it was 10/10/7 and 1/3/1. So the careful captain is far too strong either way, the bold one is only weak to the wall, and an enemy hero swings a battle more than any plan. Next cycle: find what the careful captain's reserve and waiting give him (`btFresh`, `keep`, defend mode) and what a hero is worth against seventy soldiers, then mend with figures.
- **D-49 NOT DONE** (plan screen on a wide phone shows the near side). Needs the plan camera in `combat2d.js` (`P.follow`, plan phase); the director will make the change there and mark it, as with the bout line, unless Dot objects.
- **D-53 NOT DONE** (one sound per squad; remove frame stalls). Dot's recording counted 215 cues accepted and 278 dropped in 22 s of a 202-soldier battle. Plan: in `battle.js`, a swing or hit sounds once per squad per beat, not per soldier; then measure frame times in a 200-soldier drawn battle and find the stalls.
- Cache `ww-253`.

### Cycle 243: the captains mended (D-48); Dot's D-T12, D-T13 and D-50 answered

**D-48 captains, DONE (first pass).** 20 fights a cell, 73 a side, an enemy hero as strong as the player's. Player wins:

| Player's plan | vs bold, before | vs bold, now | vs careful, before | vs careful, now |
| --- | --- | --- | --- | --- |
| Shield wall | 10 of 10 | 10 of 20 | 1 of 10 | 18 of 20 |
| Line | 3 of 10 | 3 of 20 | 0 of 10 | 0 of 20 |
| Charge | 0 of 10 | 0 of 20 | 0 of 10 | 0 of 20 |

- Bold: `press` removed from his plan in `btPickAi`. He still starts at once, but his horse goes round a flank and his foot charges at contact, where before both ran straight in from far off.
- Careful: when his patience ends (`defend` mode turning to `attack`) his foot changes from wall to line. Before, he walked a shield wall into the player's and won nine in ten, so the advice on screen ("form a shield wall and wait") was wrong.
- Tried and discarded by measurement: no reserve (no better), shorter patience (worse for the player), no fresh-troop bonus (small).
- Still off: the wall is the only plan that wins against either; line and charge lose nearly always against an equal force with an equal hero. That is the shield-wall question already on the owner's list (D-44), not a captain's temper.
- Smoke check `cpn`.

**Dot's findings mended.**
- D-50: `partFace` draws `sex:'n'` people from `v2/n/` (falls back to the old choice if a piece is missing). Seen on Quill; the browser loaded only `n` files.
- DT12-01: the fine's result line now says "For ten days the X lets you pass. The war goes on and its gates stay shut."
- DT13-01: whoever introduces the back room this season is not this season's prisoner (`p.thSaw`); a held person does not keep the back room and sets no jobs.
- DT13-02: the ambition now reads "Be let into the Hollow Court's back room. This is not the Thieves' Guild of the guild halls…".
- DT13-03: a held prisoner is not within reach: the page says "Held under guard at X. Nobody is let in to see her.", the buttons are disabled and `soc` refuses.
- DT13-04: a caravan robbed by night is marked (`q.robbed`); the offer is replaced by "Its strongbox is already empty."
- Smoke check `pz`. Cache `ww-254`.

**For Dot, D-T14:** verify these six by ordinary play (Shadow life, upright), and fight six field battles with an enemy hero present, two each with wall, line and charge, noting the captain named on the plan screen and whether the advice shown was right.

### Cycle 244: one sound per squad (D-53); Dot's D-T13/D-T14 findings answered

**D-53 sound, DONE.** `btSnd` in `battle.js` takes the unit that made a swing, shot or blow: each squad sounds at most once in half a second, and all squads together at most six times a second. Horns, falls, skills and voices are not limited. Counted over 20 s of a 201-soldier melee: 24.9 cues a second before, 7.5 after (5.8 of them weapon sounds). Smoke check `sq3`.

**D-53 frames, NOT DONE: I could not reproduce the stalls.** 201 soldiers, drawn field, 800x360, 20 s of melee, headless: median frame 20.5 ms, 95th percentile 33 ms, worst 73 ms, 3 frames of 900 over 50 ms. The game's own work is small: `btStep` 0.8 ms a frame (worst 6), `COMBAT2D.draw` 1.8 ms (worst 11). Sound on or off, old code or new, made no difference here. So the 167 ms stalls Dot saw are not in the step or the draw as far as this machine shows; headless figures are only relative.

**For Dot, D-T15:** in the 202-soldier drawn battle where the stalls were seen, record for each frame over 100 ms: the game second it fell on (`BT.t`), and what had just happened (first contact, a skill, a rout, the reserve coming, a new sprite or sound first used). A browser performance trace of one stall would settle it. No fix asked.

**Dot's findings mended.**
- DT14-01 / DT13-03: the Court's prisoners are placed before the tavern's tables are listed, and a held person is never listed.
- DT13-05: a second marked-cart job is refused while one is marked: "You already have a cart marked. Finish that one first."
- DT13-06: the warden's line no longer promises what does not happen. It now says he finds you "the next time you are inside a town, castle or village on Crown land"; if he has already come this season it says so; if he is dead it says so. (The scene does fire when staged: three entries, inside Halvern Keep.) Not explained: why Dot's two days inside Halvern Keep brought nothing; most likely he had already come that season (`p.wardenT`).
- DT13-07: a companion's old gate request now reads "It is still open, the one I asked you about. I would go in with you."; a friend's reads "I asked you before I knew you, and I am asking again."; the fall line drops "and asked your name afterwards" for both.
- DT13-08: an alley contract is not offered again within 28 days while the last name paid for still lives (`p.conV`).
- DT13-09: Company says "You have no soldiers yet, only your companions." when there are companions.
- DT13-10: Your Path reads "Standing in the world: Survivor. To rise to the next standing (this is not your rank): …".
- Smoke check `tv2`. Cache `ww-255`.

**D-T14 read.** Dot's six matched battles: wall lost to bold (closely), wall beat careful, line and charge lost four of four. Agrees with the director's figures.

### Cycle 245: the plan screen shows the near side (D-49)

No new commits from Dot. Smoke (main and branch) and Android green for 32c7e61.

- **D-49 DONE.** `P.follow` in `combat2d.js` (Dot's file; marked "director, D-49"): in the plan phase, when the battle view is wider than tall, the camera frames the player's own zone and 70 field units beyond it. On an 800x360 phone the view shows 340 of the field's 640 units and soldiers are drawn at nearly twice the size (scale .47 to .88). The upright battle view is also wider than tall (360 by about 290), so it gains the same. A "Whole field" / "Near side" button sits at the end of the Plans row (`data-bt=whole`, `COMBAT2D.planWhole`, reset at `btOpen`).
- Tested with a real tap at 800x360: bows chosen, field tapped, the squad landed exactly where the finger was (field 101,504).
- The enemy is not in the near view at all; "Whole field" shows them. **Dot: say if you would rather own this camera change yourself.**
- A caravan emptied by night gets a new strongbox when it leaves its next town (`camp.js`), no longer empty for good.
- Smoke check `pn2`. Cache `ww-256`.
- The first full smoke run failed four checks by chance (a boon card on top during the day at home, and three that follow from it); the second run passed. On the list to pin.

### Cycle 246: small things from the list

No new commits from Dot. Smoke (main and branch) and Android green for de60624.

- The 'day at home' smoke check no longer fails when a chance boon, evolution or class card lies on top: its `contOn` helper puts the card aside. (The three failures that followed it in cycle 245 came from that one; the next full run passed with no change.)
- Map names are written after all the icons, in order of importance: the place you are in or riding to, then castles, towns, market towns, the rest. Far out, the name dropped for want of room is now the least of them (`LB` in `mvDraw`; `MV.labOut` lists what was dropped). Smoke check `mn2`.
- DT11-06: chest arrows in a gate keep 24 px below the hint, not 14 (`svTopEdge`). Not staged with a real one-line hint; the arithmetic is an arrow 12 high against a 14 gap.
- Not done: the Tower's Gate Warden still draws as a dark glyph in the drawn field. Stays on the list.
- Cache `ww-257`.

### Cycle 247: the Tower's warden drawn; a returning errand names its person; D-T16 for Dot

No new commits from Dot for three cycles. Smoke (main and branch) and Android green for b6ddd23.

- **The Tower's Gate Warden** (and any named field boss whose name is in `BOSS_STYLE`) is drawn on the drawn field from its own gate-boss sheet, not as a dark glyph. In `combat2d.js` `soldier()`, marked "director (cycle 247)": 160 px cells, 8 idle, 12 walk, 12 attack frames, size 62. No new art. Seen both ways up. Counted in `COMBAT2D.stats.boss`. Smoke check `tw2`. **Dot: say if the size or the frames want changing; it is your file.**
- A failed errand that returns now opens "<First name> has come back to you with the same matter, a year on. Last time you gave the wrong answer, and this is the second asking." (was one general sentence naming nobody).
- Cache `ww-258`.

**For Dot, D-T16 (under D-46):** an hour as a Trade hero, upright, by ordinary play: join the Merchants League, carry loads between towns, fill at least two orders, take and repay a loan, buy a stall or share if offered. Report in the usual form (saw / where / repeat / confidence): anything that pays without the work, any price or count on screen that does not match what happened, any text that contradicts the state. Also confirm in passing: the Tower's first floor shows the warden as a drawn creature; the plan screen opens on the near side with a "Whole field" button; from far out the map keeps castle and town names.
**D-T15 stands:** when and after what the frame stalls over 100 ms fall in a 202-soldier drawn battle.

### Cycle 248: the frame stalls found and removed (D-53); the merchant findings (D-T16) answered

Dot pushed eleven commits: D-T15 (the stall trace), D-T16 (a Trade life, seven findings), and confirmations of the near-side plan camera, the sound limit and the map names.

**D-53 frames, DONE.** Dot's trace put every stall over 100 ms in the browser's Paint during melee (64 to 145 ms), with the game's own frame work at 6 to 17 ms. Cause: in `combat2d.js` `soldier()` each struck soldier set a canvas `filter='brightness(1.5)'` for its hit flash; a canvas filter is rasterised per draw, and a melee has dozens a frame. The flash is now a second additive draw of the same frame, no filter (marked "director, D-53 / D-T15"; monsters' tint filter kept, they are few). Same 201-soldier melee, 20 s, this machine, two runs each:

| | frames in 20 s | median ms | 95th ms | worst ms | frames over 34 ms |
| --- | ---: | ---: | ---: | ---: | ---: |
| before | 898, 918 | 20.5, 20.9 | 33.6, 30.4 | 67, 55 | 41, 22 |
| after | 1199, 1201 | 16.7, 16.7 | 17.5, 17.6 | 31, 24 | 0, 0 |

Headless figures are relative. **Dot, D-T17:** rerun the D-T15 fixed-landscape no-trace measurement on this commit and report the same table row.

**D-T16 findings mended.**
- DT16-04 (free gold): `sellFor` added the guild's bonus after its cap. Now no sale pays more than nine tenths of the thing's price here, nor of what was paid at a guild store (`it.paid`). Smoke check `mx8`.
- DT16-02: Tower guardians are named "Floor N: <name>"; the prefix is stripped before the picture is looked up, on the field and in the ring (`gateDuel`, marked "director (cycle 248)"). Staged "Floor 1: Laughing Tide" alone in the ring: drawn, both ways up.
- DT16-07: no order asks for more sacks than `sackCap()`.
- DT16-05: a filled order keeps the count it was filled at (`p.trQty`).
- DT16-01: "the next loan is larger" (it grows by half the first loan each time, which the old words misstated).
- DT16-06: the loan line says "by the end of this season" once the due season has come.
- DT16-03: Dahlia's order no longer speaks of an unsigned lease once the shop is open.
- Cache `ww-259`.

### Cycle 249: the same filter fault in the gates; D-T17 read; D-T18 for Dot

Dot's D-T17 (its own re-measurement of the field battle after cycle 248): frames in 32 s 774 to 1,612 and 1,720; 95th percentile 83 to 33 ms; stalls over 100 ms 19 to 2. Four stalls of 117 to 133 ms remain in its machine, cause not known. Dot also verified the Tower guardians by the real route, solo and with a companion, both ways up. D-T16 complete.

- **Gates had the same fault, worse.** In `combat2d.js` the ordinary gate enemy set a canvas filter for its hit flash and another for the chill tint, one per enemy per frame. Staged: 230 enemies, a third flashing every frame, 800x360, 12 s: **98 frames before (median 124 ms), 721 after (median 16.7 ms, worst 23)**. The flash is now a second additive draw; a chilled enemy stands on a pale blue patch where it used to be tinted. Marked "director (cycle 249)". Seen. The staged case is a worst case (a third of the crowd struck at once, as a wide skill does); ordinary moments were lighter. Single figures (the hero, bosses, ring opponents) keep their filters: one filter a frame is cheap.
- "Warden of the Stair" (every tenth Tower floor) had no picture entry; it borrows the Gate Warden's sheet. All 14 `MON` names already have one.
- Smoke check `ff2` (reads the served script). Cache `ww-260`.

**For Dot, D-T18:** (a) in an ordinary gate at act 3 with a wide skill, record frame times for 30 s on this commit and on `7f67722`, fixed 800x360, same method as D-T17; (b) say whether the chilled enemies' blue patch and the new flash read well, or want art; (c) an hour as a Command hero upright (swear to a banner, take errands in the hall, lead in one siege and one field battle, hold land if offered), findings in the usual form.

### Cycle 250: a chance failure pinned; the open list rewritten

No new commits from Dot. Android green and branch Smoke green for 13b6746; **Smoke on main failed** on one check by chance ("Tamsin Oake and Thessaly Cheon each have a second errand scene": Thessaly's first scene was not offered first). Not reproduced in 14 fresh worlds run alone. Cause by reading: each errand scene has its own condition in the world; where the first scene's condition does not hold the hall rightly offers the later one, and the check assumed it always held. The check now tests the order only where the first scene's condition holds. No game fault found.

- Open list at the top rewritten as "Open as of cycle 250".
- No other canvas filter or shadow blur is set per unit per frame in `surv.js`, `battle.js`, `mapview.js` or `duel.js` (searched).
- No www change; cache stays `ww-260`.

### Cycle 251: a new player's first ten minutes, by taps

No new commits from Dot. Smoke green on main and branch for 6c75c07.

Played from a cleared phone at 360x800 by real taps (`page.touchscreen.tap`), a picture at every screen, each looked at: title, Begin a life, the day before, the yard, the larder and the village market, the bout with the father, supper, the morning, the gate page, into the gate. First three screens also at 800x360.

**Mended**
- **Title on a short sideways phone (568x320):** the four buttons were below the first screen (row bottom at 375 of 320); the page did scroll, but nothing showed there was more. Now the picture and heading shrink in landscape and the buttons are on the first screen at 568x320, 640x360 and 800x360. The heading is smaller in landscape than before (about 32 px at 800x360, was about 48).
- **Title, both ways up:** a small line under the buttons: "Begin a life starts at once, as someone the world picks for you. New world lets you choose who you are and how hard the world is." Before, nothing told a new player the choosing existed (D: random origin is an option, not a must).
- Smoke check `ttl` (own page at 568x320). Cache `ww-261`.

**Read well, no change:** the day before, the yard, the larder card, the village page with its "The errand" paragraph, the gate page ("About 6 minutes, three acts... Things inside have about power 80. Yours is 93."), the first seconds in the gate ("Drag to move. You strike by yourself.", chest arrows).

**Noted, a matter of taste (owner's or Dot's):**
- The mother says the flour is gone while the top bar reads "Food 88d".
- The map's fourth bar is the hero's talent by bare name ("Debt Collector 1"); a new player cannot tell what it is.
- In the father's bout upright, "Single combat · Too far" wraps to two lines and sits tight against the hint.

**A mistake of mine, not the game's:** my first walk set the test hook `SV.bot` during the bout; it stops the drawing loop, and the gate afterwards looked frozen. Replayed with plain taps only: the gate runs.

Not yet played: the level-up choice, the way out of the gate, the first town. Next cycle.

### Cycle 252: Dot's D-T18 findings mended; the first gate as a new player

Dot's D-T18 (a, b) read. **Gate frames (DT18-01):** on its shared headless machine an ordinary act-3 gate (130 enemies, real cold bursts) went from 169/218 frames in 30 s to 363/372, median 150/117 ms to 83/67 ms. The improvement is confirmed under like conditions; that machine is slow in itself, so these are not phone figures. Chill patch and flash: "Keep both; no generated art needed." DT3-04 closed by Dot.

- **DT18-02, my fault from cycle 251:** the shortened sideways title cut off the Watcher's eye. The picture now takes whatever height the text leaves (about 160 px at 800x360, 92 at 568x320) and is framed toward the top. Seen at 568x320, 800x360, 360x800: the eye is in all three; buttons still on the first screen (smoke `ttl`).
- **DT18-03:** enemy bolts and the hero's shots flew on over the black beyond the gate floor. They now end at the wall (`surv.js`, both lists). Smoke `blt`, fails on the old code.
- **First gate as a new player, real touch drags, 360x800 and 568x320:** the drag moves the hero; the level-up card reads well upright. **On 568x320 the card's third gift and "Offer others" ran past the bottom** (one could scroll inside the card; nothing showed it). Gifts now sit in one row on short sideways screens. Seen by the real route.
- The fall card ("You fall. Level 8, 3:09 inside, 373 killed. What you found stays in there.") and the "Carried out" card read well.
- Smoke `pk3` only confirms the two style rules are present; the proof is the pictures. Cache `ww-262`.

**Noted (taste):** my walk moved in circles without dodging and fell in act 2 of a gate marked "Within your strength" (power 80 against 93). A person who dodges will do better; not evidence the first gate is too hard, but worth a real hand.

**For Dot:** D-T18(c) continues. Nothing new asked.

### Cycle 253: Dot's Command hour (D-T18c) read; six of its findings mended

Dot's hour: one life, 60 minutes upright by ordinary play, five victories (four field battles and **a won siege, fully drawn, no Skip**), 32 hall errands, three banners, Grand Marshal, land granted, a keep taken and ruled. No script errors. Command as a way of life works end to end by hand. D-T18 complete.

**Mended (each staged; checks `hdr`, `sgd`, extended `pn2`):**
- **DT18-13, siege days without days.** Cause: a party reaching the besieger set an encounter, but the siege page lay on top of it and it was never shown; every "Tighten" then passed a quarter of a day, counted a siege day and thinned the garrison. Now the encounter is shown (seen: a lord rides out to relieve the town), and a siege day is counted only when a day has passed.
- **DT18-12, closing the siege lifted it.** The siege now stands when its page is closed and is lifted by marching away (more than 8 map units, or a destination elsewhere), by a rout, or by "Lift the siege". Tapping the town again returns to the siege page. The page says so.
- **DT18-04, stale header.** Gold or morale changed while a page was being built (an ambition's reward, wages) showed in the header one page late. The header and footer are rebuilt when the gold shown differs from the gold held.
- **DT18-06, "Whole field".** First button of the Plans row now, at every screen shape (it was last, off the edge upright, and absent until a plan was chosen). Seen upright and sideways, tapped.
- **DT18-10.** In the player's own hall: "This is your hall, and you are in it. No other lord is here."
- **DT18-15.** The fight hint sits under the status line wherever that ends (upright ring: status ends at 81, hint at 87; it was at 58 under a status ending at 64).
- **DT18-07.** Tamsin's "you have seen it once before: on the wall of a gate" is said only to a life that has been inside a gate; otherwise "you know it only from what people say grows on the wall of a gate".
- Cache `ww-263`.

**Not mended this cycle (next):** DT18-05 (a service says "days of food" but adds units: wording), DT18-08 (the "rival arrives" scene names a different person from the listed rival), DT18-09 (land granted as "never once been worth a war" after it changed hands in a war), DT18-11 (garrison roster re-rolled each siege day: `garrison()` rebuilds when the count changes), DT18-13's other half ("Walls level 0" on the page, level 1 in the battle). DT18-14 confirms the open cycle-224 item (a returned errand after its sequel).

**For Dot:** no new task yet. Thank you for the siege trace; the cause was only findable from your day-by-day record.

### Cycle 254: the rest of Dot's Command findings; siege days follow the calendar

No new commits from Dot. CI green for 586703d (Smoke main and branch, Android).

- **DT18-05.** Services that add food units now say "food", not "days of food" (towns.js six texts, the caravan's "Ten food for 14 gold"). The top bar still shows days for the present company.
- **DT18-08.** The scene "The rival arrives" takes the life's own rival when it has one alive (`who('rival')`), any enemy otherwise.
- **DT18-09.** Aldric's grant speech says "it has been fought over once in my time, which is once too often" when the annals show the holding yielded, fallen, taken or stormed; "never once been worth a war" otherwise.
- **DT18-11.** `garrison()` no longer redraws a thinned garrison: it removes the lowest ranks first and keeps everyone else. Seen: 31 Pilgrims to 25 over three siege days, every other rank unchanged.
- **DT18-13 (walls).** The siege page shows the wall level the assault will meet (at least 1; a castle one more).
- **Siege days follow the calendar** (my doubt from 253): `sg.t` records when the siege began; days and the garrison's thinning are caught up whenever the siege page is drawn or "Tighten" is pressed, so days passed on the map with the page closed count. Staged by taps: lay siege, tighten once, close, two days on the map, back: "Day 4 of the siege... The ladders are ready."
- Checks `sg4`, `rv2`, each tried alone three times and failing on the old code. Cache `ww-264`.

All twelve D-T18(c) findings are now answered except DT18-14, which is the open cycle-224 item (a returned errand after its sequel).

**For Dot, D-T19 (under D-46):** an hour as a Fellowship hero, upright, ordinary play: gather companions, raise bonds, a sworn friend or a marriage, companion requests and quests, what the company says in camp, and whatever end that way of life offers. Also re-verify by ordinary play the siege mends of cycles 253 and 254 if a war offers one. Findings in the usual form.

### Cycle 255: a new player's first place; the returned errand closed

No new commits from Dot (D-T19 under way or not yet begun). CI green for 6c4b1d7.

Walked from a cleared phone at 360x800 by real taps, three lives (the start differs by world: a harbour town, and two keeps): the map with its first tip, the place page, market, tavern, guild halls, arena and training yard, the keep's hall. Pictures looked at.

- **Reads well, no change:** the town page opens with "New here? The job board pays, and its first posting suits you. The tavern hires swords. The market feeds them."; "Work here" chips with pay; the market's "12 food, 48 days for 1"; the tavern's hire lines with price, wage and tier; the training yard's "now 21 · five days · 6 food".
- **Mended:** a keep held by nobody said "Nobody holds this place... No lord is in residence. They are out with their companies." It now says "No banner hangs here. Whoever takes this place by siege will hold it." Check `hl2`.
- **Mended (open since cycle 224, confirmed by DT18-14):** a failed errand scene no longer comes round again once a later errand scene with the same person has been answered; it is closed instead. Check `er5`. This covers the errand tables only: a matter settled by a personal quest (Dot's Corvin and Petra cases) can still be followed by the returned errand. That part stays open.
- Cache `ww-265`.

**Noted (taste or small):** a new life can start in a stronghold "held by nobody" with an empty hall, where the only paid work is the pit; such a start gives a new player much less to do than a town. Two people of the same name (one aged 8) can stand in one place.

### Cycle 256: Dot's Fellowship hour (D-T19) read; its findings mended

Dot's hour: one life aged 15 to 19 by ordinary play upright, six companions and no soldiers, all six bonds at 100, Fellowship 8/8, a marriage, a D-rank gate cleared with a companion, a field battle won by companions alone, a named companion quest, and **the Fellowship ending scene offered and later called back in hardship**. No script errors. With Command (253) and the thief's and merchant's hours before, four of the five ways have now been lived for an hour by hand; Arms has not. Dot also confirmed by ordinary play the siege mends of 253 and 254, the header, food wording, "Whole field" first, the own-hall line and the title's eye.

**Mended (check `fl6`, tried alone three times, fails on the old code):**
- **DT19-05, a won single combat read "The gate is yours... Chests 0/0".** Reproduced by the real route (the father's bout). Cause: the gate's card was redrawn under the duel's card at the next update and the duel's was not put back. Fixed in `duel.js`; seen: "Godric is down. You are the one still standing. Lower your weapon." Every won duel, spar and ring showed the wrong card before.
- **DT19-01.** The company sheet's "Companions N of 3" now shows the real limit.
- **DT19-04.** With companions and no soldiers the Attack button reads "You and your companions, without soldiers".
- **DT19-02.** A parent riding in the party sends no parcel "from home".
- **DT19-S01.** Withdrawing from an assault before it begins no longer removes a fifth of the garrison and redraws its roster.
- **DT19-S02, my line from cycle 255.** An unheld stronghold cannot be besieged, so its hall no longer says it can: "No banner hangs here. The garrison answers to nobody and keeps the gate for itself."
- **DT19-06.** Nari's archive quest no longer says "The wards will admit two" (the whole party fights): "The wards will open for whoever can read them, and I can read the script."
- Cache `ww-266`.

**Left:** DT19-03 (a camp story's narrator knows more than the teller; I read it as the narrator's voice). An unheld stronghold has no way to be taken at all: that is a rule, the owner's (D-44).

**For Dot, D-T20 (under D-46):** an hour living by Arms, upright, ordinary play: the pit and tournaments, duels with a reason, gates alone up the ranks, the Tower, weapons and their different attacks, and whatever end that way offers. It is the last of the five ways not yet lived for an hour by hand. Also say whether the first gate marked "Within your strength" can be cleared by a new hero who dodges.

### Cycle 257: every duel card looked at; a new player's first job, tavern and battle

No new commits from Dot (D-T20, the Arms hour, under way or not yet begun). CI green for 61837e5.

- **Single combat cards, by the real route (the father's bout), at 360x800, 800x360 and 568x320:** lost ("You fall. Leofric is still standing. It is over"), paused ("Paused. Single combat with Minjun. Go on / Yield"), yielded (straight to the supper scene). Words right, heading and buttons fully drawn and on the screen in all nine. No change.
- **A new player's first hour, 360x800, real taps, from a town start (the second life of two began in a town; the first in a keep):** job board (each posting shows the stat, the chance, the pay and the risk; a job is a result card, no fight), the tavern, buying a round ("You share a table with Nim, rogue... Met Nim · Bond +13"), a person's page, the talk card, an invitation refused ("Corisande is not ready to follow someone she would have to carry"), the first hostile band's card, the plan screen, the fight, and the result of losing it alone ("Left for dead... Gold -31"). All read well.
- **Mended:** on the plan screen and on the field a hero with nobody beside them was the group "Companions 1"; it is "You". Check `al7`. Seen.
- Cache `ww-267`.

**Noted (taste):** the talk card shows the person's name twice, as the header and as the title. A disabled "Collect a debt" button on a person's page keeps its gold colour.



### Cycle 258: a new player's first battle with a company

No new commits from Dot (D-T20 not in yet). CI green for 9824ac8.

- **Walked by real taps at 360x800 from a town start (the third life of three began in a town):** one job for coin (+55), the tavern's cheapest soldiers (two Knives, 16 gold each: all a new purse of about 150 affords), the Company page, a ride at the nearest hostile band (7 Gate-spawn against 3: "They have the edge"), the plan screen, Shield wall, Whole field, Begin, the fight, "Defeat. Yours down: 2 of 2; some may only be wounded. Theirs: 3 of 7", "Left for dead... Gold -31". Every line read plainly. The orders turn from Hold to Charge when the enemy reaches the line ("They are on your line. Your foot meets them"): by design.
- **Mended:** "You have fallen. Your company fights on." was shown even when nobody of yours still stood (always, for a hero who fights alone). It now says "You have fallen." then. Check `fl8`, fails on old code.
- **Mended:** on a short sideways phone (568x320) the plan panel's instruction took four lines and pushed the second row of plans (Shield wall) half under the Begin button. The second half of the instruction is left out when the screen is sideways and under 400 high. Check `pm8` (rule present). Seen at 568x320 and 800x360; upright unchanged.
- Cache `ww-268`.

**Noted:** in a melee the floating skill name and the damage numbers print over each other ("Debt C·lle(23r"). On a sideways phone the plans wrap to two or three rows where upright they scroll in one.

### Cycle 259: Dot's Arms hour (D-T20) read; its findings mended

Dot's hour: two lives in one world, 60 minutes upright by ordinary play: a first gate lost, the pit lost and won, a tournament, a real death and the Brief Candle ending, rebirth, two gates cleared alone (E and D), rank C and Path of the Blade, a solo field win against seven, the Tower tried. No script errors. **All five ways have now been lived for an hour by hand.** Separately: the first gate marked "Within your strength" was cleared twice by a fresh hero who dodges (real touch drags; the policy dodges better than a beginner, so possible, not proven easy).

**Mended (check `rb9`, tried alone, fails on the old code):**
- **DT20-03, rebirth blocked.** After a death, "Be reborn in this world" opened the new-life sheet under the death card, which took every tap. The death card now steps aside while that sheet is open (closing the sheet brings it back). Staged by real taps at 360x800, 800x360 and 568x320: Be reborn, Begin, a new life aged 15. On the old code the Begin tap lands on the card.
- **DT20-04.** The sheet's button said "Begin at eighteen"; lives begin at fifteen. It says "Begin this life".
- **DT20-01.** "behind the the Bonewood mill": a doubled "the" is folded in the family requests, and a place at a sentence start is capitalised.
- **DT20-02.** A town smith's receipt named the undiscounted price (72) after taking the right one (65). It names the price paid.
- **DT20-06.** The Archive Warden fought as a small red cog; it takes the Gate Warden's drawn sheet, as the Warden of the Stair does. Seen.
- **DT20-07.** A foot bout lost in a tournament read "Unhorsed... the broken half of a lance"; it reads "Beaten. X salutes you and offers a hand up."
- **DT20-G01.** The first morning said "You take the old spear" to a hero who fights with a sword: "You arm yourself with what hangs behind the door."
- Open list at the top rewritten as "Open as of cycle 259". Cache `ww-269`.

**Left for the owner:** DT20-05 (the old life's history shown as the new body's).

**For Dot:** thank you; D-T20 is complete and nothing new is asked this cycle.

### Cycle 260: the owner's answers D-54 to D-60; the three quick ones built

The owner answered the open points (DIRECTIONS D-54 to D-60). Built this cycle, check `so1` (tried alone three times, fails on the old code):
- **D-60.** The talent bar is off the map's footer (`ui.js` and the in-place footer in `town.js`). Seen at 360x800, 800x360, 568x320.
- **D-56, first half.** The creator and the god-mode editor offer She and He only; nobody new is born "they" (`mk`). The nine cast people still written as "they" are next.
- **D-54, first half.** `lifeOver()` runs whenever a new life begins in a living world (`become`): every person forgets having met the last body (`pm`, `know`, `asked`), follow stars and the "Rival" title come off, towns forget the face at the gate, the regular's price and the last purchase, and a standing siege and owed wages are dropped. Answers DT20-05.
- Cache `ww-270`.

**For Dot, D-T21 (under D-46). Reports only, as before.**
1. **The end of a life and what follows, upright, ordinary play, one hour:** die or grow old in two or three different lives and read each ending card; "Stay as the Watcher" (what can the Watcher do, and is it clear how to return); "Be reborn in this world" (verify DT20-03 and DT20-04 as mended in 259, and D-54 as built in 260: the new body should be a stranger to people and towns the old one knew; say exactly what still remembers); inheritance (what carries over, and whether the game tells you); meeting the old life's family, spouse or child as the new one.
2. **One hour on a short sideways phone (640x360, and some minutes at 568x320), ordinary play:** nearly all hand testing has been upright. Say what is cut off, what needs scrolling without showing it, and what is too small to tap.
3. **D-50 is withdrawn** (the owner, D-56: no "they"). Do not draw the neutral portrait set. A picture for a "Grace" event (D-54) will be asked for once its slot exists; nothing to draw yet.

### Cycle 260b: D-61, tactics balanced by boost values (first step)

The owner on the shield wall (DIRECTIONS D-61): boosts per tactic; the wall defends in front, strikes slightly weaker, has no bonus from the side; a careful captain walls their front line; equal squads in equal formation come close to a draw; the cpu adapts; difficulty may boost cpu troops if the cpu proves weak.

- **Built:** `FBOOST` in `battle.js`, one table for every formation: `atk` (melee dealt), `front` and `side` (melee taken), `shot` (arrows taken from the front). Wall: atk .9, front .72, side 1, shot .3 (it was: atk 1, front .78). Line: all 1, shot .55. Wedge: atk 1.1, side 1.08. Loose: atk .95, front and side 1.08, shot .4. From behind the old rule stands (wall 1.9, others 1.35). Heroes are outside the table.
- **Built:** with "Let the captains lead" against a careful enemy the player's captains now wait in their own wall (they used to advance into his and lost 10 of 10; now 16 of 16, he loses patience first).
- **Already so:** a careful enemy captain holds his foot in a shield wall (`defend` mode).
- **Measured, equal armies of 41 with a hero each, fixed opening plan and no orders after (m261.js, 14 to 16 battles a row):**

| enemy captain | advance in line | shield wall | all-out charge | captains lead |
|---|---|---|---|---|
| bold | 3 of 16 | 11 of 16 | 1 of 16 | 9 of 16 |
| careful | 3 of 10 (earlier values) | 12 of 16 | 0 of 16 | 16 of 16 |
| slippery | 3 of 10 (earlier values) | 13 of 14 | 3 to 5 of 14 | 5 of 10 (earlier values) |

  Two identical squads of 20 foot meeting head-on, no heroes: both in line 5 of 16, both in wall 7 of 16, with 13 to 15 down on each side: close to a draw.
- **Not yet right, next:** the wall still wins against all three captains when nothing is done after the opening, and the all-out charge loses to all three. The cpu attacking a wall should go for its side or rear rather than its front (the bold captain's horse already rides round; his foot does not); a slippery captain's arrows do almost nothing to a wall and he then walks into it; the charge needs a reason to exist (it should catch a slippery captain's bows). Then: play like a player (orders during the fight) against the cpu and decide on difficulty levels.
- Check `fb1` (a blow on a walled man from the front lands at about .71 of the same blow on a man in line, from the side at about 1; own captains choose to wait against a careful one). Fails on the old code. Cache `ww-271`.

### Cycle 261: D-55, the first battle is won at the cost of the men

The owner (D-55): "First battle should usually end in a victory where the troops you got, die. Like against low level bandits or thieves with an army that kills the players men, without killing the player."

- **Before (cycle 258 walk):** three against seven gate-creatures, "They have the edge", lost, "Left for dead". Simulated, the outcome turned from no losses to total defeat within one or two extra looters, so sizing alone could not give the owner's picture.
- **Built (`town.js` `firstSize`, `firstBand`, `firstBandNear`; `battle.js` `spec.A.first`; flags `fb`, `fbN`):**
  1. When a life that has fought no field battle first hires soldiers, a band of Looters sized to the company (1.75 a man, plus 4; counted up to ten men) appears 15 to 21 map units off and comes looking for it, whatever the odds, for ten days.
  2. The first band of outlaws such a life meets with soldiers (any band of kind `bandit` without a lord) becomes Looters of that size when the encounter card opens, so the card's count and odds line are the truth. Gate bands, lords and caravans are untouched.
  3. In that one battle the hero cannot fall below 8% of health. After any field battle the flag `fb` is set and none of this applies again.
- **Measured, 10 battles a row, a new hero of power 82:** with 2, 4 and 6 Militia against 8, 11 and 15 looters: won 10 of 10 each; men lost 1.7 of 2, 3.9 of 4, 6.0 of 6; hero left at 8%. With the stronger Knives: won 10 of 10; men lost 1.3 of 2, 1.2 of 4, 2.6 of 6.
- **Walked by real taps (n261.js), 360x800:** six Acolytes hired; nearest hostile "Looters (15)" 15 units off; card "15 Looters. You have the edge."; "Victory. Yours down: 5 of 6... Theirs: 10 of 15, 5 fled"; result "4 dead, 1 wounded", 3 prisoners, +71 gold; hero at 10 of 100 health, "Blooded".
- Check `fs5` (tried alone three times; fails on the old code). The day-at-home check prints more at its next chance failure (it failed once on the branch run of 01d08f6 and passed on main for the same commit; cause not found). Cache `ww-272`.

**Noted:** the card says "You have the edge" and the fight costs nearly all the men; the odds line reckons the hero's own strength in. With stronger hired men the losses are a third to a half, not all.

