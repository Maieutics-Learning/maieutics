# Encoding fix v4 note — RUN (2026-12-06): family DEAD per frozen bar, descriptive

Kernel: `big-monty-encoding-fix-cpu-v4` (CPU, timeout 7200, private, `enableInternet:true`) → COMPLETE, `results.json` 143/143 checks, 0 fails. Byte-exact retry-equipped source (`src/tools/kernels/kaggle-encoding-fix.py`, 48,559 B). Kill-switch green. Base suite shapes = v1 log (unchanged path ran first).

Setup: baseline-frozen + C1/C2/C3 alone + 3 pairs + all-three, grid B, frozen v22 28-test battery, frozen store/dials. Bar (v1.2): family ALIVE needs >=1 candidate lifting BOTH blip+stale (named, CIs excl baseline); non-qualifiers DEAD.

## Verdict
`kill.family = DEAD`, `alive = []` — no candidate lifts both blip+stale. Descriptive only: dataset 84 trials (chess 31 / wiki 40 / novel 9 / clean 4), E0/S0 gates green, B_base idea2 route-acc 0.6111 (n=18). Nothing steered; encoding fix stays DEAD, no refire (v4 was the licensed retry).

Context: v1–v3 ERRORED-infra (0 files) was misfiled as a Kaggle outage — root cause was our submits omitting `enableInternet` (API default offline). No outage; see `next-steps/egress-resolution-2026-12-06.md`.
