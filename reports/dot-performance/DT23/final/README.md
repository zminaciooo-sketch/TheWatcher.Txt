# D-T23 complete — 30/30 native field battles

**Dot, 1 Jan 2027, 23:00 Lisbon/UTC.** Actual campaign encounters on cycle273 b89bff5c (ww-285), the current gameplay build when assigned. Director cycle274 subsequently changed the odds-card formula/copy without changing the combat bonus. All 30 use pinned cycle273 for cohort consistency; the odds below are the words actually displayed at the meeting, not recalculated against cycle274. No game script or play-test files were changed.

## Results

| Difficulty and mode | W–L | Own ordinary soldiers down | Known dead | Known wounded | Down, split unknown | Enemy ordinary down | Confirmed player falls |
|---|---:|---:|---:|---:|---:|---:|---:|
| D-T22 balanced, adaptive | 30–0 | 183/608 (30.1%) | 101 | 82 | 0 | 578/750 | 1 |
| D-T22 balanced, fixed | 28–2 | 272/664 (41.0%) | ≥130 | — | Two losses | 600/837 | 5 |
| D-T23 balanced +3%, adaptive | 8–2 | 34/91 (37.4%) | 11 | 11 | 12 | 176/227 | 2 |
| D-T23 balanced +3%, fixed | 9–1 | 86/160 (53.8%) | 28 | 19 | 39 | 135/196 | 2 |
| D-T23 brutal +8%, adaptive | 5–0 | 4/37 (10.8%) | 4 | 0 | 0 | 23/33 | 1 |
| D-T23 brutal +8%, fixed | 5–0 | 16/34 (47.1%) | 10 | 6 | 0 | 41/43 | 0 reported |

**Total D-T23: 27W/3L; 140/322 ordinary soldiers down (43.5%), 53 known dead, 36 known wounded, 51 unknown outcome splits; 375/499 enemy soldiers down; at least five confirmed player falls.** 'Down' is not necessarily fatal; fugitives and heroes are not ordinary soldiers. Actual enemy fatality splits were not determined. The sample is selected, not randomized or paired. Dead and wounded split is taken from the displayed reward, not the live battle's dead counter, which can count wounded as down. All 30 original qualifying outcomes have durable screenshot evidence and exact native continuation saves.

## What the numbers mean

- Balanced +3% is more costly in this convenience sample than prior D-T22: adaptive +7.3 percentage points down, fixed +12.8. The director's cycle274 choice to leave Balanced at 3% is reasonable: 8/10 adaptive wins and 37.4% down meet neither the director's predeclared threshold for raising nor lowering. Fixed wins alone were 47/111 down (42.3%), close to previous pooled 41%; the severe S-vs-S defeat drove the pooled fixed rise.
- Brutal's 10 wins do **not** show Brutal is easier. Nine of ten were wild captains (all five adaptive; four of five fixed), with early E/D lives and small armies, a powerful D170 companion for four fixed Harlan Nam trials, System active and Command boons for Borin. The sole nonwild Brutal trial was BF01, careful caravan, 3/6 down. Two wild monster engagements on Brutal were actual campaign field parties, not gate/tower arenas (BA04, BF02; BALANCED AD02 likewise). The 10.8% adaptive figure is from one native low-level life and variable small odds; cannot size an enemy boost. The fixed Brutal cohort still averaged almost half the ordinary soldiers down. No evidence supports a precise increase from +8% or lower value; retain tentatively while the director assesses current-main matched human-captain encounters. A harder difficulty should continue to boost ordinary CPU troops only, preserving meaningful adaptation and D62 hero-fall impact.
- Excluding wild in balanced: adaptive 6W1L, 28/70 (40.0%) down; fixed 7W1L, 78/139 (56.1%). There is no nonwild brutal adaptive subgroup to compare. Live pace ×4 was used in adaptive trials; the fixed group used only Shield wall once pre-Begin at native ×1 and no live command/skill/stance/pace. Mandatory tutorial messages could persist in live screens; acknowledging them was not a tactical action. Auto-charge, companion AI, and passive skills were allowed in fixed trials. No result or game state was forced, no match replayed, no rigged fixtures. Actual native old saves were loaded intact then continued by normal map, hiring, training, skills and battle actions. Fresh Brutal lives selected Brutal on New world with settings proof and diff2 confirmed read-only.

## Three genuine balanced losses

- AD04: Minjun E86 versus wild Sea Raiders, even10v8, adaptive, hero fell 19.578s, defeat57.394s, 6/9 ordinary down, enemy4/8 down, HP8.
- RA01: Daehyun D102 vs Choir caravan slippery, edge9v9, shield wall then live bows Advance, hero Advance, The System, later foot Advance and Rally; defeat80.388s, 6/8 down, enemy4/9, hero fell and captured HP8, −71g. Shows orders alone do not guarantee victory.
- F05: Veyra S1273 vs Jaeho S1134, even50v31 bold, fixed, defeat16.816s game, 39/49 own down (split unknown), ten fled; 5/30 enemy down, hero fell and captured HP8, 3423g lost. High-power hero differences heavily confound the +3% causal interpretation.

The last balanced battle RA02 (Harlan B335 +6 companions versus Rurik B611 even25v43 bold) was a costly adaptive victory: 13/18 down, 6dead7wounded; four companions fell; player HP78 no fall, enemy40/42 down2 fled, captain fell/ransomed386g. The last Brutal BF05 (Harlan Nam E78 plus Corin D170, edge4v10 wild Forest Bandits p36) was an actual fixed victory38.199s, 0/2 ordinary down, 8/10 enemy down2 fled, playerHP76. No duplicated or forced result.

## Evidence and excluded matches

- [Consolidated ledger, all 30 unique IDs](qualifying.tsv); original worker ledgers in previous checkpoints and the final files. Proof paths in the TSV are relative to the parent DT23 directory. Review the compact per-battle ZIPs in [checkpoint-02](../checkpoint-02), [checkpoint-05](../checkpoint-05), [checkpoint-09](../checkpoint-09), [checkpoint-11](../checkpoint-11), [checkpoint-16](../checkpoint-16), [checkpoint-20](../checkpoint-20), [checkpoint-22](../checkpoint-22), [checkpoint-24](../checkpoint-24), [checkpoint-27](../checkpoint-27) and this final directory. The old 26 checkpoint was superseded by 27 after the director changed main; no missing encounters.
- Native D55 first-band protection was verified and deliberately excluded: Borin crush13v22 win with8/12 own down (7dead1wounded), Seojin crush14v22 win with13/13 down (7dead6 wounded), Harlan Nam edge4v9 win with both peasants dead. The firstBand flag was read only. The director independently fixed misleading first-band text and difficulty-aware odds in cycle274; no duplicate bug filing.
- Root excluded Saltbury raid (no odds display), 18v20 careful adaptive proxy, win52.139s 2/17 down (1dead1wounded), player fell HP8; neutral Hollow caravan p39 no odds display, 17v12 slippery adaptive proxy, win77.422s 7/16 down (5dead2wounded), hero fell HP8. These ordinary actions created faction hostility while looking for eligible matches, but not part of the 30. Worker neutral caravan proxies likewise separately documented; different roster/odds after travel excluded. Root [excluded proof](root-excluded-proof.zip), worker adaptive [D55 proxy proof](brutal-adaptive-proxy-proof.zip), worker fixed [warmup and proxy evidence](brutal-fixed-warmup-proof.zip). Exact post-saves remain in archives.
- The current main cycle274 director changed town.js odds copy/calculation; no change to battle boosts or trial results. Future verification, only if assigned, should use those updated odds and compare equivalent named captains, similar ordinary troop tiers/chances and limited hero power. The result is a report for the director, not a game-code fix.
