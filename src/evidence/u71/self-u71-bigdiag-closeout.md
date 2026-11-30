# Closeout — U71-BIGDIAG GPU EXECUTED (countersigned v1.0 EXACT + hook-everything blanket)

Verdict: BIGDIAG-OPEN (T29a-e all green + NEEDS filed).

## Execution receipts
- Countersign: owner "countersigning everything required to hook it into the Big port, and then experiments to see what we need next" on exact v1.0 (premise-u71-bigdiag-v1.0.md + u71-bigdiag-prereg-proposal-v1.0.md + u71-bigdiag-spec-v1.0.md). Covers S1 observer + ONE GPU run (T4, <=2h) + NEEDS + closeout. Helper ports NOT covered.
- Kernels: v1 DEAD-UNKNOWN (148272247, timeoutSeconds 7200 scheduler reject, zero spend, abandoned); v2 LIVE (148282862) COMPLETE, identical source minus timeout param, no bar change. Quota 2940.918 -> 4133.287039 (+1192.37s), refresh 2026-12-05.
- Observer: post-hoc sequential (log-tail + CSV copy, no habitat/mujoco/motor/weight imports in observer block, grep-scoped), 100/100 episodes + MISSING-tagged per-step sample (detailCandidates 0). Ledger: kag/bigdiag-observer.json + kag/bigdiag-eval.csv (101 lines) + submit json. Log lane 500-file cap hit by YCB flood (precedent); verdict from observer JSON + CSV recount, disclosed.
- Gates: T29a PASS (SHA+import) / T29b PASS (RUN_EXIT=0 + 100 rows) / T29c PASS (100/100 + sample exists MISSING-tagged) / T29d PASS (100/100 + 29.00 + 5.6867 vs K2b exact) / T29e PASS.

## Measured (observer verbatim)
- nData=100 nCorrect=100 accOk=True stepsMean=29.00 rotMean=5.6867 detailCandidates=0
- BIGDIAG-VERDICT BIGDIAG-OPEN

## What this means
Full big sim runs and is now instrumented at episode level. The three littles are proven on stub but NOT yet on Big — NEEDS list files the gap (per-step vectors/graphs/displacements/health all MISSING). Next: expose-then-gate builds (mouth-live -> want-live -> inspector-live), each own prereg+battery+countersign.

## Licenses / firewall
- Licenses ONLY the three expose-first helper proposals (mouth-live, want-live, inspector-live, each own prereg+battery+countersign). No motor writes, no training, no threshold moves licensed here.
- All prior verdicts immutable. Freeze bars do not transfer to Habitat/YCB. K3 stands.
- NO PUSH without order + PAT.
