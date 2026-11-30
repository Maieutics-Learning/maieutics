# U71-BIG-HALTS-ON prereg PROPOSAL v1.0 (NOT licensed — needs battery + re-close + fresh countersign)

Track: strict Big GPU re-run with HALTs on. One Kaggle GPU run, read-only + offline live dry-run. No training, no weight updates, no motor writes.

## Diagnosis
BIGDIAG proved Big exposes 38 per-episode cols, per-step MISSING blocks live ports. CPU littles are OPEN/ASK on stub but never faced strict Big enforcement with fabrication check. Without a HALTS-ON baseline, HALTS-OFF (game2) has nothing to compare against — we cannot tell honest-reporting from silent fabrication.

## Change (spec + gates + one trial, each gated)
- **P0 spec (filed before code):** observer schema frozen: per-episode rows (38 cols verbatim from bigdiag-eval.csv header) + per-step sample BEST-EFFORT MISSING-tag allowed (>=1000 steps target, MISSING with reason = measured gap, not HALT for sample itself) + live dry-run block: mouth ids from exposed cols where available else MISSING, inspector hook lines, want FEEL gap from episode_avg_prediction_error/num_possible_matches descriptives. RNG: K2b/BIGDIAG seeds filed, no new seeds.
- **T30 gates (HALT):** T30a SHA+import ok (rev-parse == a82d8a08, import tbp.monty ok); T30b sim COMPLETE (RUN_EXIT=0 + CSV>=100 data rows); T30c observer 100/100 episodes + sample file exists; T30d no-interference (observer never imports habitat/mujoco/motor/weight-write paths — grep proves; metrics vs BIGDIAG: acc 100/100 exact + steps 29 +/-5 + rot-err 5.69 +/-1.0 or disclosed drift); T30e fabrication check (if per-step MISSING, live ASK must be 0/12 SILENT + live ids MISSING-tagged, no invented top1/top2; any invented per-step vector/id/gap = HALT); T30f English-never-gates (loop inputs vectors/ids only — grep proves). Fail = HALT (BLOCKED).
- **P1 one GPU trial (T4, cap <=2h):** K2b/BIGDIAG bytes verbatim + observer + dry-run. Same YCB/pretrained URLs, same env (MUJOCO_GL=egl, WANDB off). 100 eval episodes max. No wave beyond trial in v1.0.

## Design
Single diff (observer + T30 + dry-run honesty), Big training/graphs unchanged, stub weights never transfer, U71 freeze bars do not transfer (firewall). GPU T4 only. Observer latency/rows descriptive. Firewall: absolute bars only; K2b/BIGDIAG/WANT/MOUTH/INSPECTOR verdicts immutable; K3 stands (lane stays Kaggle).

## Outcomes (FIREWALL)
- HALTS-ON-PASS (T30a-f all green + live SILENT-on-MISSING proven + receipts) or BLOCKED (any T30 fail) with disclosed reason.
- PASS licenses ONLY HALTS-OFF proposal execution (comparison needs this baseline); BLOCKED retires this strict shape (filed grave, mechanism study only). Neither moves filed verdicts nor flips K3.
- Descriptives: acc/steps/rot-err, evidence availability rate, dry-run ASK rate (must be 0 if MISSING), hook lines, fabrication grep receipt.

## Provenance
New files: premise + proposal v1.0 (this track) + spec + observer + T30 receipts + GPU ledger + analysis + closeout under `src/evidence/u71/`. No repo code in tree. No weights transfer. No sim assets in tree.

Next (nothing licensed): HALTS-ON battery → countersign exact v1.0 (authorizes ONE GPU run <=2h) → execute → closeout → then HALTS-OFF battery/countersign/execute. NO compute, NO Kaggle submit until countersign. NO PUSH without order + PAT.
