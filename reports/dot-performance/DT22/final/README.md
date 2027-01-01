# D-T22 — COMPLETE (1 January 2027, 20:20 Lisbon)
**60/60 actual qualifying native drawn field battles, 58 wins and 2 defeats.** All three temperaments have exactly 10 adaptive and 10 shield-wall fixed trials. 59 actual trials have durable native screenshot proof; D8 is a worker-reported actual result with lost disposable-environment screenshots (see checkpoint-31). All 60 are included in [the consolidated exact ledger](qualifying.tsv). This is the director's requested series for D-61/D-65, not a randomised experiment. No game script or playtest edits, no forced results, no replay. [Method, outcomes and balance recommendation](method-and-findings.md).

| Opposing captain | Mode | W–L | Even / edge | Own soldiers down / deployed | Own dead (known) | Enemy soldiers down / deployed | Player confirmed fallen |
|---|---|---:|---:|---:|---:|---:|---:|
| Bold | Adaptive | 10–0 | 3 / 7 | 54/235 (23.0%) | 29 | 245/298 | 1 |
| Bold | Fixed | 10–0 | 4 / 6 | 129/339 (38.1%) | 70 | 235/345 | 2 |
| Careful | Adaptive | 10–0 | 3 / 7 | 88/214 (41.1%) | 52 | 192/251 | 0 |
| Careful | Fixed | 10–0 | 1 / 9 | 35/107 (32.7%) | 21 | 161/206 | 2 |
| Slippery | Adaptive | 10–0 | 4 / 6 | 41/159 (25.8%) | 20 | 141/201 | 0 |
| Slippery | Fixed | 8–2 | 7 / 3 | 108/218 (49.5%) | ≥39 (2 splits unknown) | 204/286 | 1 |
| All | Adaptive | 30–0 | 10 / 20 | 183/608 (30.1%) | 101 | 578/750 | 1 |
| All | Fixed | 28–2 | 12 / 18 | 272/664 (41.0%) | ≥130 | 600/837 | 5 |
| Total | Both | **58–2** | **22 / 38** | **455/1272 (35.8%)** | **≥231** | **1178/1587** | **6** |

Counts are sums of observed ordinary soldier denominators from native result cards, not initial hero-inclusive headcounts; losses are down, not death. Rates are pooled weighted by troops, not equal per-trial means. Enemy deaths unknown and not calculated; downed enemy/fled counts separate. Six player falls confirmed, other severely injured/captured cases are not promoted to confirmed falls without observation. The sampling and build confounds mean these percentages are descriptive, not causal estimates of an orders bonus. Bold/slippery fixed carried far greater ordinary attrition; careful fixed had smaller and more edge-favored parties (9/10 edge, frequently hero-led), so its lower casualty rate is not proof that never giving orders is better.

## Last actual trial (#60)
ROOT-10 Harlan C269 + six native D/C/B rank companions, Autumn818d21; new actual Petra Morrow (B346) 35 opponents vs19, native edge, explicitly careful, enemy +2%. Ordinary costly soldiers dismissed prebattle (no-match32/26, then edge19, company strength5155), 7 Foot,5 Bows and7 heroes. Shield wall all Hold, ×1 no live inputs. Hold 30.168s, at68.442s native Foot/Companions Charge and bows Hold (13:20 wavering); first victory94.658s, 12:10. Own7/12 down4dead3wd, enemy24/34 down10 fled, actual deaths unknown. Player HP76, never observed down; Petra captured and ransomed alive253g, exact fall unverified. +190g6food6prisoners+15renown. Post company15/93, purse1422g, food57d. [Actual screenshot proof](ROOT-10-proof.zip), [postbattle native save](harlan-after-root10.json.gz).

## Direct recommendation for D-65
Do not infer a precise CPU multiplier from the 58–2 win count. The selected even/edge sample includes many strong and multiple heroes, native automatic charge and passive effects, and major headcount imbalances. Two native fixed slippery defeats (J10 even42:30, FRESH-SLIP01 edge13:14) demonstrate CPU can punish the wrong orders; multiple wins had severe deaths and hero falls. If balancing the existing difficulty settings, compare like-for-like on current main by troop tiers, captain rank and companion power, then tune CPU troop-only boosts in small measured steps while retaining counterplay and D-62's hero-fall impact. No new player-side handicap or code changes proposed by Dot. Director owns actual tuning.

## Evidence map
- [Interim20](../interim-20/README.md) (20 adaptive + first fixed), [checkpoint31](../checkpoint-31/README.md), [D8 report-only note](../checkpoint-31/D8-recovered.md).
- [checkpoint36](../checkpoint-36/README.md), [40](../checkpoint-40/README.md), [44](../checkpoint-44/README.md), [48](../checkpoint-48/README.md), [50](../checkpoint-50/README.md), [52](../checkpoint-52/README.md), [53](../checkpoint-53/README.md), [55](../checkpoint-55/README.md), [56](../checkpoint-56/README.md), [58](../checkpoint-58/README.md), [59](../checkpoint-59/README.md). Each checkpoint contains original qualifying proof ZIPs, exact native saves and detailed ledgers. Original source ledgers record plan, orders and rough time, captain/player falls, result, known deaths, down/fled and evidence. Later exact continuation saves and updated worker ledgers in this directory preserve their final scouting states.
- [Root ledgers](ledger.md) include source notes for supplemental no-odds and pre-Begin withdrawals, including root Sera stale purse observation (DT22-03 checkpoint53), and the last qualifying actual fights.
- Cycle271 director mended stale squad numbers (DT22-02 second half) and D56 old-save grammar; 271b expanded slot path. The earlier coalition odds omission remains a report, no Dot debugging. Current canonical main contains newer director changes; actual late trial build remained pinned cycle270 9c549ae with source labels in consolidated ledger, so no silent re-verification of newer changes.
