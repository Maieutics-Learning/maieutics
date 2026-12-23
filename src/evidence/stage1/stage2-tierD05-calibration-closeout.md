# Tier D0.5 margin2 — CALIBRATION STOP closeout (2026-12-23, claim block 82001–82040)

Run: countersigned calibration (owner standing directive recorded in `stage2tierD05calib-battery-adjudication.md`; battery R1: Leg1 FAITHFUL + 2 gloss patches taken, Groq REJECT adjudicated, Leg3 waived after 4 unreachable attempts — draft SHA `33a57e7f`). Driver `stage2-tierD05-calibration-driver.js` (74447 chars, SHA `efd3c075`, parse PASS constructed-only pre-run; from scan driver `936bee77` + calib gates (CHG+WRONG 110→100) + scope). **FIRE ×2 bit-identical: canonical hash `b13c2cf1` both runs** (walls 738/616 ms). Ledger `stage2-tierD05-calibration.json`.

## Calibration gates (predeclared in draft `33a57e7f`) — STOP (1 FAIL by 1)

| Gate | Bar | Measured | Verdict |
|---|---|---|---|
| Eligible | ≥216/240 | **240/240** | PASS |
| FULL ≥ RESET+6 | +6 | **+5** (178 vs 173) | FAIL (by 1) |
| FULL ≥ TIERD2+6 | +6 | +10 (178 vs 168) | PASS |
| NOISE ≥66/80 | 66 | **75/80** | PASS |
| CHANGE+WRONG ≥100/160 | 100 | **103/160** | PASS |
| RIG ≤200/240 | ≤200 | 95/240 | PASS |

Arms: FULL-MESO 178, TIERA 183, RESET 173, TIERD2 168, INCORRECT 164, EF/NONE 160, TIERB 147, PARTIAL 80; route 235/240. Permutation p=0.125. Rescues 6 / losses 1. Investigations 78, supersedes 30.

## Per-type (eligible)

| Type | n | FULL | RESET | Rescues | Losses |
|---|---|---|---|---|---|
| NOISE | 80 | **75** | 69 | 6 | 0 |
| CHANGE | 80 | 78 | 79 | 0 | 1 |
| WRONG | 80 | 25 | 25 | 0 | 0 |

Mechanism replicates scan (NOISE-only advantage, WRONG neutral, CHANGE −1): realized margin +5 vs scan +7 — block variance at the priced edge (pooled D0.5-rule margin across all anchored blocks 1080 eps: +29 episode-local; per-240 pace ≈ +6.4 vs the +6 gate: a coin-flip gate, as Leg3 priced in two batteries).

## Ruling (predeclared return path)

**CALIBRATION STOP → D0.5 rests at scan PASS.** No confirmatory. Bars frozen; nothing tuned on 82001–82040. Standing claims unchanged: D0.4 calibration PASS (`acbe2883`) remains the scoped claim-grade result; cross-episode resident memory still not established claim-grade. Per owner directive, D0.6 drafted same day: genesis-anchored contest masses (neighbour labels frozen at labels0 for contest computation — directly removes neighbour-poisoning, the measured WRONG-loss mechanism), margin≥2 retained, fresh scan 84001–84040, same scan bars. See `stage2-tierD06-anchoredcontest-prereg-DRAFT.md`. Pooled pricing across all flag variants (+17…+30 margins) showed no flag-rule step change available — D0.6 changes the contest computation itself, testable only by scan.
