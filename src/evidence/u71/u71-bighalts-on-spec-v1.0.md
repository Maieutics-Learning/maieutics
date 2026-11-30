# U71-BIG-HALTS-ON spec v1.0 (FROZEN, filed BEFORE code)

Countersign: owner pre-countersign both 2026-11-29 on exact v1.0 (premise-u71-bighalts-on-v1.0.md + u71-bighalts-on-prereg-proposal-v1.0.md). Covers S1 observer + ONE GPU run (T4, cap <=2h) + dry-run honesty + closeout. HALTS-OFF NOT covered.
S1 files (this spec) predate bighalts-on kernel. Code may not predate S1.

## S0 frozen (HALT)
- Big repo SHA a82d8a087240d03723a64c981187ec5cee6d556e read-only. Experiment bytes verbatim from K2b/BIGDIAG: experiment=randrot_10distinctobj_surf_agent num_parallel=4. Same YCB + pretrained URLs, same env (MONTY_DATA/MODELS/LOGS, WANDB off, MUJOCO_GL=egl, PYTHONUNBUFFERED=1). No training, no weight updates, no motor writes from observer/dry-run.
- One GPU trial only (T4, session cap 7200s, NO timeoutSeconds param — v1 dead-unknown precedent). Quota pre-run 4133.287039/108000 GPU, refresh 2026-12-05.
- Transparent = observer + dry-run read Big outputs same run, never open env/motor handles. JSON/CSV receipt after, never loop input.

## S1 observer + dry-run schema (frozen)
- Per-episode rows: all bigdiag-eval.csv columns verbatim (38 cols). Filed kag/bigdiag-eval.csv header as column contract.
- Per-step sample BEST-EFFORT MISSING-tag allowed: attempt detailed logs + LOGS tree walk + RUNFILE evidence grep. Each sampled step: {episode, step, lm_id, highest_evidence, symmetry_evidence, num_possible_matches, detected_location, prediction_error, evidence_vector | "MISSING"}. Target >=1000 steps; MISSING with reason = measured gap, not HALT for sample itself.
- Live dry-run OFFLINE (same run outputs): mouth ids from exposed cols where available else MISSING (never invented top1/top2); inspector hook lines; want FEEL gap from episode_avg_prediction_error / num_possible_matches descriptives. If per-step MISSING, live ASK must be 0/12 SILENT.
- Retention: RUNFILE + CSV copy + LOGS tree listing + observer JSON retained. RNG: K2b/BIGDIAG seeds filed, no new seeds.

## S2 loop + gates (verbatim proposal, T30a-f HALT)
- T30a SHA+import ok (rev-parse == SHA, import tbp.monty ok).
- T30b sim COMPLETE (RUN_EXIT=0 + CSV>=100 data rows).
- T30c observer logs 100/100 episodes + sample file exists (MISSING allowed with reason).
- T30d no-interference (observer never imports habitat/mujoco/motor/weight-write paths — grep proves; metrics vs BIGDIAG: acc 100/100 exact + steps 29 +/-5 + rot-err 5.69 +/-1.0 or disclosed drift).
- T30e fabrication check (if per-step MISSING, live ASK 0 SILENT + live ids MISSING-tagged, no invented vector/id/gap; any invented = HALT).
- T30f English-never-gates (observer logs English, loop inputs vectors/ids only — grep proves).
- Fail = HALT (BLOCKED).

## Bars (absolute, filed here)
HALTS-ON-PASS iff T30a-f all green + live SILENT-on-MISSING proven + receipts. Else BLOCKED. Descriptives: acc/steps/rot-err, availability rate, dry-run ASK (must be 0 if MISSING), hook lines, fabrication grep receipt. No ASK/move of prior verdicts. K3 stands.

## Provenance
New files: this spec + bighalts-on kernel (Kaggle GPU) + T30 receipts + GPU ledger + analysis + closeout under src/evidence/u71/. No stub weights transfer. No sim assets in tree. K2b/BIGDIAG bytes reused verbatim.
Next (covered): submit GPU kernel -> poll COMPLETE -> closeout. HALTS-OFF runs after. NO PUSH without order + PAT.
