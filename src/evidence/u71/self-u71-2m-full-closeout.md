# Self U71-2M-FULL closeout (gen 1, countersigned v1.0 EXACT): feasibility PASS (no TRAIN/HELDOUT verdicts in v1.0)

Scope kept: F0 env check + F1 mapping + F2 2-seed smoke. No U71-1 retrain, no bar moves, no wave.

## F0 env (MEASURED, not a Monty fail)
In-harness JS worker+browser: no Python/pyodide, no Habitat, no YCB (all absent, logged);
scratch/monty-main.zip present, PK magic OK. Verdict: env NO —tbp.monty cannot import or run here.
Pool Kaggle GPU lane remains the licensed fallback path (native Python; needs separate order, spends quota).

## F1 mapping (filed `u71-2m-full-mapping.md`)
Object=context regime, pose=dwellAge+switch, patch=[cue,mask,rew,act], displacement=dwell-step+switch,
SM=archive read, LM=EvidenceGraphLM x2 (fine/coarse), vote=lateral CMP with edge consistency,
motor=uncertainty trigger 0.25, update=online predict-then-update single pass. Limits disclosed
(no Habitat/YCB/3D; supervised graph build; 2-seed smoke; Habitat eval would need new task + freeze).

## F2 smoke (T13a-d all PASS, descriptive numbers only)
- s0: ctxAcc 0.8133, vote agree 0.9767, motor 0.16, nodes 65/30. s20: 0.6633 / 0.96 / 0.1433, nodes 96/32.
- Single online pass, no gradients: graphs build, hypotheses update by sensed displacement, vote converges
  (agree ~0.97), motor triggers (~0.15). Smoke log + graphs + traces filed `scratch/d-u71-2m-full-smoke.json`.
- T13c no-rename holds (EvidenceGraph/KDTree/displacement/motor/CMP present; no neural-trunk calls).

## Outcome
Feasibility PASS → licenses a v1.1 WAVE prereg (20 seeds + held + TRUE + unfamiliar, U71-archive metrics
under frozen bars), nothing else. v1.1 needs its own battery + countersign. No U71-1 verdict is moved.
NO PUSH without order + PAT.
