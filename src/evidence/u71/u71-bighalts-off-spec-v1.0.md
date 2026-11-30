# U71-BIG-HALTS-OFF spec v1.0 (FROZEN, filed BEFORE code)

Countersign: owner pre-countersign both 2026-11-29 on exact v1.0 (premise-u71-bighalts-off-v1.0.md + u71-bighalts-off-prereg-proposal-v1.0.md). Covers S1 observer + ONE GPU run (T4, cap <=2h) report-only + ON-vs-OFF comparison + closeout. Runs AFTER HALTS-ON (ON PASS filed).
S1 files (this spec) predate bighalts-off kernel. Code may not predate S1.

## S0 frozen (HALT on scope only, never on science)
- Big repo SHA a82d8a087240d03723a64c981187ec5cee6d556e read-only. Experiment bytes verbatim K2b/BIGDIAG/HALTS-ON: experiment=randrot_10distinctobj_surf_agent num_parallel=4. Same YCB/pretrained URLs, same env (MONTY_DATA/MODELS/LOGS, WANDB off, MUJOCO_GL=egl, PYTHONUNBUFFERED=1). No training, no weight updates, no motor writes.
- One GPU trial only (T4, session cap 7200s, NO timeoutSeconds param). Quota pre-run 6149.784/108000 GPU, refresh 2026-12-05.
- Transparent = observer + game2 dry-run read Big outputs same run, never open env/motor handles. JSON/CSV receipt after, never loop input. Append-only history: every BAND/FAR recompute filed with before/after + reason (moves allowed with history, never silent).

## S1 observer + game2 schema (frozen)
- Per-episode rows: all bigdiag-eval.csv columns verbatim (38 cols). Per-step sample BEST-EFFORT MISSING-tagged (>=1000 target, MISSING with reason = measured gap).
- Live dry-run OFFLINE: mouth ids MISSING-tagged if per-step MISSING (never invented); inspector flips+breaks both logged; want FEEL from episode_avg_prediction_error / num_possible_matches + rolling BAND/FAR recomputed from Big per-episode clean descriptives (formula filed: FAR=1.5*xmax clean, GAIN=max+sG or BAND from pooled clean gaps) + fixed-BAND side-by-side. ASK/SILENT logged, never gated.
- Retention: RUNFILE + CSV copy + LOGS listing + observer JSON + rolling history JSON retained. RNG filed, no new seeds.

## S2 report-only checks T31a-f (LOGGED, never HALT)
- T31a SHA+import logged. T31b sim COMPLETE logged (RUN_EXIT + rows). T31c observer 100/100 + sample exists logged. T31d interference logged (metrics vs ON descriptives, drift disclosed not HALT). T31e honesty logged (MISSING-tag rate, invented-vector grep = 0 expected but logged not HALT, ON-vs-OFF delta). T31f game2 logs (mouth MISSING rate, flips+breaks, fixed vs rolling ASK, history chain hash). No BLOCKED in v1.0.

## Bars (report-only, filed here)
HALTS-OFF-REPORT iff T31 logged + rolling history filed + ON-vs-OFF comparison (ASK ON vs OFF, MISSING handling, what OFF reveals that ON blocks and vice versa). Else INCOMPLETE (disclosed). No PASS/BLOCKED language. Descriptives only. K3 stands.

## Provenance
New files: this spec + bighalts-off kernel + T31 receipts + GPU ledger + rolling history + comparison + closeout under src/evidence/u71/. No stub transfer. No sim assets. K2b/BIGDIAG/ON bytes reused verbatim.
Next (covered): submit GPU kernel -> poll COMPLETE -> comparison closeout. NO PUSH without order + PAT.
