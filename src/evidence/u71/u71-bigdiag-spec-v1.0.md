# U71-BIGDIAG spec v1.0 (FROZEN, filed BEFORE code)

Countersign: owner "countersigning everything required to hook it into the Big port, and then experiments to see what we need next" on exact v1.0 (premise-u71-bigdiag-v1.0.md + u71-bigdiag-prereg-proposal-v1.0.md). Covers S1 observer + ONE GPU run (T4, cap <=2h) + NEEDS + closeout. Follow-up helper ports (mouth-live / want-live / inspector-live) NOT covered — each needs own prereg+battery+countersign.
S1 files (this spec) predate bigdiag kernel. Code may not predate S1.

## S0 frozen (HALT)
- Big repo SHA a82d8a087240d03723a64c981187ec5cee6d556e read-only. Experiment bytes verbatim from K2b: experiment=randrot_10distinctobj_surf_agent num_parallel=4. Same YCB + pretrained URLs, same env (MONTY_DATA/MODELS/LOGS, WANDB off, MUJOCO_GL=egl, PYTHONUNBUFFERED=1). No training, no weight updates, no motor writes from observer.
- One GPU trial only (T4, session cap 7200s). Quota pre-run 2940.918/108000 GPU, refresh 2026-12-05.
- Transparent = observer tails logs/CSVs same run, never opens env/motor handles. JSON/CSV receipt after, never loop input.

## S1 observer schema (frozen)
- Per-episode rows: all eval-stats CSV columns verbatim (primary_performance, stepwise_performance, num_steps, rotation_error, result, most_likely_object, highest_evidence, symmetry_evidence, num_possible_matches, detected_location, episode_avg_prediction_error, etc.). Filed: kag/eval-stats-k2b.csv header as column contract.
- Per-step sample (BEST-EFFORT, MISSING-tag allowed): attempt detailed logs (load_detailed + LOGS tree walk + RUNFILE evidence grep). Each sampled step: {episode, step, lm_id, highest_evidence, symmetry_evidence, num_possible_matches, detected_location, prediction_error, evidence_vector | "MISSING"}. Target >=1000 steps; if Big does not expose per-step vectors, file MISSING with reason (counts as measured gap, not HALT).
- Retention: RUNFILE + CSV copy + LOGS tree listing + observer JSON retained per run. RNG: K2b seeds filed, no new seeds.

## S2 loop + gates (verbatim proposal, T29a-e HALT)
- T29a SHA+import ok (rev-parse == SHA, import tbp.monty ok).
- T29b sim COMPLETE (RUN_EXIT=0 + CSV>=100 data rows).
- T29c observer logs 100/100 episodes + sample file exists (MISSING allowed with reason).
- T29d no-interference (observer never imports habitat/mujoco/motor/weight-write paths — grep proves; metrics vs K2b: acc 100/100 exact + steps 29 +/-5 + rot-err 5.69 +/-1.0 or disclosed drift).
- T29e English-never-gates (observer logs English, loop inputs vectors/ids only — grep proves no English keys in observer read path inputs).
- Fail = HALT (BLOCKED).

## Bars (absolute, filed here)
BIGDIAG-OPEN iff T29a-e all green + NEEDS list filed (EXPOSED vs MISSING for inspector/mouth/want port). Else BLOCKED. Descriptives: acc/steps/rot-err, evidence availability rate, offline FEEL gap/margin histograms (descriptive, no ASK), hook feasibility note. No ASK/move of prior verdicts. K3 stands.

## Provenance
New files: this spec + bigdiag kernel (Kaggle GPU) + T29 receipts + GPU ledger + NEEDS + analysis + closeout under `src/evidence/u71/`. No stub weights transfer. No sim assets in tree. K2b bytes reused verbatim (runnable reference, not copy-down).
Next (covered): submit GPU kernel -> poll COMPLETE -> NEEDS -> closeout. Follow-ups NOT covered. NO PUSH without order + PAT.
