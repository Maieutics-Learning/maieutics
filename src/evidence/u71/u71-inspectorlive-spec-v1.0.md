# U71-INSPECTOR-LIVE spec v1.0 (FROZEN, filed BEFORE code)

Countersign: blanket pre-countersign 2026-11-29 on exact v1.0 (premise-u71-inspectorlive-v1.0.md + u71-inspectorlive-prereg-proposal-v1.0.md). Covers S1 trace + ONE GPU run (T4, cap <=2h) + closeout. Steering OUT. Completes all-three-attached (mouth MISSING-note + want PER-EPISODE + inspector TRACE).
S1 files (this spec) predate inspectorlive kernel. Code may not predate S1.

## S0 frozen (HALT on scope, honesty-HALT, trace-reported)
- Big SHA a82d8a08 read-only. Experiment verbatim: experiment=randrot_10distinctobj_surf_agent num_parallel=4. Same YCB/pretrained/env (MONTY_DATA/MODELS/LOGS, WANDB off, MUJOCO_GL=egl, PYTHONUNBUFFERED=1). No training, no weights, no motor writes.
- One GPU trial only (T4, session cap 7200s, NO timeoutSeconds). Quota pre-run 9049.526/108000 GPU, refresh 2026-12-05.
- Transparent = trace block reads Big CSV outputs same run, never opens env/motor handles. JSON/CSV receipt after, never loop input. Steering OUT + no synthetic swap on Big loop (natural variation only — grep proves no perturbation imports).

## S1 trace schema (frozen)
- Per-episode stability columns (frozen): detected_location/rotation/scale, num_steps, rotation_error, highest/symmetry evidence, num_possible_matches, episode_avg_prediction_error (all 38-col CSV verbatim) + dispersion descriptives (means/sds per column, drift vs ON/OFF/mouth-live baselines filed).
- T26-method checks (frozen text, report-not-gate adapted): trace rows == CSV rows (grep-proven equality receipt), trace-code determinism (compute dispersion twice on logged CSV, max diff 0.0), no-English keys in trace inputs.
- Alternate per-step attempt BEST-EFFORT (MISSING allowed): sensor/displacement import-only introspection (pkgutil walk frameworks for classes with 'ensor|isplace|ose' in name, inspect attrs with 'displace|sensor|pose', no instantiation; RUNFILE displace/sensor grep counts). MISSING with reason = measured gap.
- Retention: RUNFILE + CSV copy + LOGS listing + trace JSON + dispersion receipt + introspection listing retained. RNG filed, no new seeds.

## S2 gates T34a-f (honesty-HALT + trace-reported)
- T34a SHA+import ok. T34b sim COMPLETE (RUN_EXIT=0 + CSV>=100). T34c trace 100/100 rows + dispersion filed.
- T34d no-interference (no habitat/mujoco/motor/weight imports in trace path — grep proves on submitted source; metrics vs baselines: acc 100/100 + steps 29 +/-5 + rot 5.69 +/-1.0 or disclosed drift).
- T34e honesty-HALT (any trace row != its CSV row = invented = HALT).
- T34f trace report (dispersion + drift + alternate per-step attempt outcome + determinism receipt — logged not gated).
- Honesty/interference fail = HALT (BLOCKED). Dispersion = reported.

## Bars (absolute, filed here)
INSPECTOR-LIVE-TRACE iff T34a-e green + dispersion filed + per-step MISSING note. BLOCKED iff honesty/interference HALT. Descriptives only. K3 stands.

## Provenance
New files: this spec + inspectorlive kernel + T34 receipts + GPU ledger + analysis + closeout under src/evidence/u71/. No stub swap numbers transfer. No sim assets.
Next (blanket): submit GPU kernel -> poll COMPLETE -> closeout -> all-three-attached summary. NO PUSH without order + PAT.
