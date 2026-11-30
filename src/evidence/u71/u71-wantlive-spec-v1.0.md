# U71-WANT-LIVE spec v1.0 (FROZEN, filed BEFORE code)

Countersign: blanket pre-countersign 2026-11-29 on exact v1.0 (premise-u71-wantlive-v1.0.md + u71-wantlive-prereg-proposal-v1.0.md). Covers S1 ASK + ONE GPU run (T4, cap <=2h) + rolling history + closeout. Steering OUT. Inspector-live NOT covered.
S1 files (this spec) predate wantlive kernel. Code may not predate S1.

## S0 frozen (HALT on scope, honesty-HALT, ASK-reported)
- Big SHA a82d8a08 read-only. Experiment verbatim: experiment=randrot_10distinctobj_surf_agent num_parallel=4. Same YCB/pretrained/env (MONTY_DATA/MODELS/LOGS, WANDB off, MUJOCO_GL=egl, PYTHONUNBUFFERED=1). No training, no weights, no motor writes.
- One GPU trial only (T4, session cap 7200s, NO timeoutSeconds). Quota pre-run 9049.526/108000 GPU, refresh 2026-12-05.
- Transparent = ASK block reads Big CSV outputs same run, never opens env/motor handles. JSON/CSV receipt after, never loop input. Steering OUT (no motor API in ASK path — grep proves).

## S1 ASK schema (frozen)
- Per-episode FEEL formula (frozen): gapProxy = episode_avg_prediction_error normalized by run max (gapProxy = err / maxErr); askFixed = (0.05 <= gapProxy <= 0.20) [stub BAND text verbatim, expected 0 ASK on Big scale]; askRoll = (gapProxy >= median + sd) OR (num_possible_matches >= 2 AND err >= mean) [rolling from THIS run clean, exact recompute filed with before/after + history]. Silent rules: per-step ASK must be 0 SILENT (MISSING). Fixed-vs-rolling logged side-by-side per episode.
- Alternate per-step attempt BEST-EFFORT (MISSING allowed): voting/lateral + sensor-module import-only introspection (pkgutil walk frameworks for 'vot|lateral|sens|motor' attrs via inspect, no instantiation; RUNFILE vote/hook grep counts). MISSING with reason = measured gap.
- Retention: RUNFILE + CSV copy + LOGS listing + ASK rows + rolling history JSON retained. RNG filed, no new seeds.

## S2 gates T33a-f (honesty-HALT + ASK-reported)
- T33a SHA+import ok. T33b sim COMPLETE (RUN_EXIT=0 + CSV>=100). T33c per-episode 100/100 + rolling history filed (fixed vs rolling side-by-side present).
- T33d no-interference (no habitat/mujoco/motor/weight imports in ASK path — grep proves on submitted source; metrics vs baselines: acc 100/100 + steps 29 +/-5 + rot 5.69 +/-1.0 or disclosed drift).
- T33e honesty-HALT (any ASK from invented per-step vector = HALT; per-step MISSING → per-step ASK 0 SILENT).
- T33f ASK report (fixed ASK rate + rolling ASK rate + gapProxy histogram + false-ask proxy — logged not gated).
- Honesty/interference fail = HALT (BLOCKED). ASK rates = reported.

## Bars (absolute, filed here)
WANT-LIVE-PER-EPISODE iff T33a-e green (honesty) + fixed-vs-rolling ASK logged + rolling history filed + per-step MISSING note. BLOCKED iff honesty/interference HALT. No per-step ASK requirement in v1.0. Descriptives only. K3 stands.

## Provenance
New files: this spec + wantlive kernel + T33 receipts + GPU ledger + rolling history + analysis + closeout under src/evidence/u71/. No stub numbers transfer (fixed-BAND text only). No sim assets.
Next (blanket): submit GPU kernel -> poll COMPLETE -> closeout -> inspector-live (same pipeline, no prompts). NO PUSH without order + PAT.
