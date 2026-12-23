# Tier D0.4 genesis-anchored — CONFIRMATORY STOP closeout (2026-12-23, claim block 80001–80020)

Run: countersigned confirmatory (owner standing directive recorded in `stage2tierD04conf-battery-adjudication.md`; battery R1: Leg1 FAITHFUL, Leg3 REJECT adjudicated, Groq waived after 6 unreachable attempts — all raws saved). Driver `stage2-tierD04-confirmatory-driver.js` (74557 chars, SHA `58f612b8`, parse PASS constructed-only pre-run; from calib driver `dbd33331` + conf seeds/gates branch only). **FIRE ×2 bit-identical: canonical hash `cf2d2256` both runs** (walls 452/334 ms). Ledger `stage2-tierD04-confirmatory.json`.

## Confirmatory gates (predeclared in draft `66738f8d`) — STOP (2 FAIL)

| Gate | Bar | Measured | Verdict |
|---|---|---|---|
| Eligible | ≥108/120 | **120/120** | PASS |
| FULL ≥ RESET+3 | +3 | **+1** (88 vs 87) | FAIL (by 2) |
| FULL ≥ TIERD2+3 | +3 | +9 (88 vs 79) | PASS |
| NOISE ≥33/40 | 33 | **34/40** | PASS |
| CHANGE+WRONG ≥55/80 | 55 | **54/80** | FAIL (by 1) |
| RIG ≤100/120 | ≤100 | 50/120 | PASS |

Arms: FULL-MESO 88, RESET 87, TIERA 87, INCORRECT 83, EF 80, NONE 80, TIERD2 79, TIERB 66, PARTIAL 40; route 112/120. Permutation p=1.0. Investigations 39, supersedes 21.

## Per-type (eligible)

| Type | n | FULL | RESET | Rescues | Losses |
|---|---|---|---|---|---|
| NOISE | 40 | 34 | 29 | 5 | 0 |
| CHANGE | 40 | 39 | 40 | 0 | 1 |
| WRONG | 40 | 15 | 18 | 0 | 3 |

Mechanism identical to scan+calib (NOISE rescues only, WRONG/CHANGE small losses) — realized margin +1 on 120 episodes vs +8/+7 on the two 240-episode blocks. Pooled D0.4 policy across all three blocks (600 episodes): FULL 457 vs RESET 441 = **+16 pooled margin** (frame-validated: episode-local pricing reproduces actuals exactly). The 20-seed confirmatory was underpowered for a +2.7%-edge policy (Leg3 battery priced ≈53% power pre-run; realized outcome is the priced risk, not a surprise).

## Ruling (predeclared return path)

**CONFIRMATORY STOP → D0.4 rests at CALIBRATION PASS** (Tier B precedent: calib PASS stands as scoped claim; cross-episode resident memory NOT established claim-grade). Bars frozen; no tuning on any D0.4 block; seeds 78001–80020 spent. Per owner directive (iterate until working), D0.5 drafted same day: trav-margin≥2 added to genesis-anchored sole-t firing (pooled-best margin +17/600 episode-local + knock-on fewer-edits hypothesis), fresh scan 81001–81040, and — if scan+calib pass — a full-size 40-seed confirmatory design addressing the priced power failure. See `stage2-tierD05-margin2-prereg-DRAFT.md`.
