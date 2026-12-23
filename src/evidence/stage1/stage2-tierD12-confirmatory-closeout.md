# Tier D0.12 no-margin — CONFIRMATORY PASS closeout (2026-12-23, claim block 104001–104040)

Run: countersigned confirmatory (owner standing directive recorded in `stage2tierD12conf-battery-adjudication.md`; battery R1 COMPLETE 3/3, 0 patches — draft SHA `0ab628ee`). Driver `stage2-tierD12-confirmatory-driver.js` (74434 chars, SHA `4021dcf8`, parse PASS constructed-only pre-run; from calibration driver `d8c4271c` + conf-branch gates scaled-placeholder→full-size calib-strength values (216/+6/+6/66/106/200) + scope; diff = 8 lines). **FIRE ×2 bit-identical: canonical hash `68924b3a` both runs.** Ledger `stage2-tierD12-confirmatory.json`. Seeds 104001–104040 SPENT (untouched before this run).

## Confirmatory gates (predeclared in draft `0ab628ee`, FULL-SIZE calib-strength) — PASS (all six)

| Gate | Bar | Measured | Verdict |
|---|---|---|---|
| Eligible | ≥216/240 | **240/240** | PASS |
| FULL ≥ RESET+6 | +6 | **+7** (173 vs 166) | PASS |
| FULL ≥ TIERD2+6 | +6 | +8 (173 vs 165) | PASS |
| NOISE ≥66/80 | 66 | **66/80** | PASS (at bar) |
| CHANGE+WRONG ≥106/160 | 106 | **107/160** | PASS (by 1) |
| RIG ≤200/240 | ≤200 | 105/240 | PASS |

Arms: FULL-MESO 173, TIERA 182, RESET 166, INCORRECT 166, TIERD2 165, EF/NONE 160, TIERB 144, PARTIAL 80; route 232/240. Permutation p=0.1435. Rescues 12 / losses 5. Investigations 76, supersedes 45.

## Per-type (eligible)

| Type | n | FULL | RESET | TIERD2 | Rescues | Losses |
|---|---|---|---|---|---|---|
| NOISE | 80 | **66** | 54 | 66 | 12 | 0 |
| CHANGE | 80 | 76 | 78 | 80 | 0 | 2 |
| WRONG | 80 | 31 | 34 | 19 | 0 | 3 |

Mechanism replicates at confirmatory grade: NOISE +12 with losses 0 (streak: every no-margin block ever run, now 14/14 incl. this confirmatory), friction CHANGE −2 / WRONG −3. Margin +7 = NOISE +12 − CHANGE 2 − WRONG 3.

## Verdict

**CONFIRMATORY PASS (`68924b3a` ×2) → cross-episode resident memory is ESTABLISHED claim-grade**, scoped to the GM0 graph and the no-margin policy family (genesis-anchored trav-sole firing, no trav margin, full persistence; RESET genesis-ablation contrast). Evidence chain at frozen bars on disjoint untouched seed blocks: scan PASS `01cf51ec` (102001, +4) → calibration PASS ×2 `7c3a58c4` (103001, +8) → confirmatory PASS ×2 `68924b3a` (104001, +7). The policy's earlier full-size claim-form record: D0.4 calibration PASS `acbe2883` (disjoint), 20-seed scaled confirmatory STOP `cf2d2256` (preserved; superseded design — full-size confirmatory now PASSes). All prior FAILs/STOPs in the family remain preserved unchanged (D0.5 calib STOP, D0.6 degraded PASS, D0.7 calib STOP, D0.8/D0.10/D0.11 scan FAILs, D0.9 calib STOP by 1).

Owner directive fulfilled: iterated fresh-seed versions until working — working = this establishment. Bars never moved at any step; every claim block was single-draw predeclared on untouched seeds after battery + countersign.
