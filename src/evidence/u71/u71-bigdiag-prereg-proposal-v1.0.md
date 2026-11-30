# U71-BIGDIAG prereg PROPOSAL v1.0 (NOT licensed — needs battery + re-close + fresh countersign)

Track: full big-sim observer to port diagnostics+want. One Kaggle GPU run, read-only. No training, no weight updates, no motor writes.

## Diagnosis
CPU littles work on stub vectors (WANT-ASK 12/12 vs 0/12 silent, mouth 12/12+12/12, inspector trace live) but Big's live loop was only exercised as a black box (K2b: 100/100 correct, no per-step evidence logged). We do not know what Big exposes per step (evidence vectors? top-2 gaps? margins? hash-able graph ids?) vs what littles assume (ev8 ids 0..7, W6 prototypes, SCALE 0.585492, sentinel -1). Porting blind risks building helpers Big cannot call. First measure Big, then build littles to its interfaces.

## Change (spec + gates + one trial, each gated)
- **P0 bigdiag spec (filed before code):** observer schema frozen: per-episode rows (all eval-stats-k2b.csv columns verbatim) + per-step sample (episode, step, LM_id, highest_evidence, symmetry_evidence, num_possible_matches, detected_location, prediction_error, evidence_vector if exposed else MISSING-tag). RNG/retention: K2b seeds filed, no new seeds. Observer = log-tail + CSV reader, zero env writes (grep proves no motor/weight imports in observer path).
- **T29 gates (HALT):** T29a SHA+import ok; T29b sim COMPLETE (RUN_EXIT=0 + CSV>=100 rows); T29c observer logs 100/100 episodes + per-step sample>=1000 steps; T29d no-interference (observer pid never opens env/motor handles; diff K2b metrics within tolerance: acc 100/100 + steps 29 +/-5 + rot-err 5.69 +/-1.0 or disclosed drift); T29e English-never-gates (observer logs English, loop inputs vectors/ids only). Fail = HALT (BLOCKED).
- **P1 one GPU trial (T4, cap <=2h, 0 CPU-only fallback in v1.0):** K2b experiment bytes verbatim + observer sidecar. Same YCB/pretrained URLs, same env (MUJOCO_GL=egl, WANDB off). 100 eval episodes max. No wave beyond trial in v1.0.

## Design
Single diff (observer + T29 + NEEDS analysis), Big training/graphs unchanged, stub weights never transfer, U71 freeze bars do not transfer to Habitat/YCB task (firewall). GPU T4 only. Observer latency/rows descriptive. Firewall: absolute bars only; K2b/WANT/MOUTH/INSPECTOR verdicts immutable; shape-0/counting-head descriptive only; K3 stands (lane stays Kaggle).

## Outcomes (FIREWALL)
- BIGDIAG-OPEN (observer complete + NEEDS list filed: EXPOSED vs MISSING for inspector/mouth/want port) or BLOCKED (any T29 fail) with disclosed reason.
- OPEN licenses ONLY little-helper proposals (inspector-live, mouth-live, want-live ports, each own prereg+battery+countersign); SILENT/BLOCKED retires this observer shape (filed grave, mechanism study only). Neither moves filed verdicts nor flips K3.
- Descriptives: per-episode acc/steps/rot-err, evidence availability rate, gap/margin histograms (offline FEEL applied descriptively), hook feasibility note.

## Provenance
New files: premise + proposal v1.0 (this track) + spec + observer + T29 receipts + GPU ledger + NEEDS list + analysis + closeout under `src/evidence/u71/`. No repo code in tree. No weights transfer. No sim assets in tree.

Next (nothing licensed): BIGDIAG battery → countersign exact v1.0 (authorizes ONE GPU run <=2h) → execute → closeout. NO compute, NO Kaggle submit until countersign. NO PUSH without order + PAT.
