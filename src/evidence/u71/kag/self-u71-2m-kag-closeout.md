# U71-2M-KAG closeout (countersigned v1.0 EXACT, 2026-11-28)

## Verdicts
- K0-PASS (free re-probe: auth ok, GPU 0/108000s, refresh 2026-12-05).
- K1-PASS via K1c (v1 HALT env-mismatch + B1/B2/B3 script bugs; K1b HALT hydra-missing;
  K1c: import ok + 91 passed). All inside the licensed CPU-only phase.
- K2-PASS via K2b (K2 HALT completion-unproven + B4 capture bug; K2b: RUN_EXIT=0,
  eval_stats.csv 101 lines / 100 episodes, acc 1.0, rot-err 5.69, steps 29).
  GPU burned 2940.9s of <=7200s cap (40.8%); 9.8% of the weekly 30h budget.
- K3: FORCED-TO-USE (loop needs MuJoCo+YCB+weights+torch; no port proposal exists,
  so the COPY-LOWER conjunct is unmet) with a named portable fragment
  (BurstSamplingHypothesesUpdater + NumpyGraph) referred to a future U71-2M-PORT
  prereg (unlicensed: needs premise + battery + re-close + countersign).

## Answer to the owner's question
"Copy it lower or forced to use it?" — Forced to use it for the real loop; the
quickest benchmark runs green on a T4 (100%, metrics filed). A resampling/graph
fragment is the only copy-down candidate, and it is a proposal, not a result.

## Files (all under src/evidence/u71/kag/, firewall intact)
k0-quota.json, k1-kernel.py, k1-ledger.json, k1b-kernel.py, k1b-ledger.json,
k1c-kernel.py, k1c-ledger.json, k2-kernel.py, k2-ledger.json, k2b-kernel.py,
k2b-ledger.json, eval-stats-k2b.csv (55,649 B), k3-ruling.md, this closeout.
Kernel refs: u71-2m-kag-k1-cpu-unittests (148028462), u71-2m-kag-k1b-cpu-retry
(148028951), u71-2m-kag-k1c-cpu-retry (148029452), u71-2m-kag-k2-gpu-slice
(148030224), u71-2m-kag-k2b-gpu-rerun (148035001). Repo SHA a82d8a08 (2026-11-25).

## Standing rules observed
NO PUSH without order + PAT (backlog grows). Kaggle numbers never entered U71
ledgers (T15d). Every kernel source filed before submit (T15b). Spend honest
(T15a) and under cap (T15c).
