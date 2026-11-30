# U71-INSPECTOR-LIVE prereg PROPOSAL v1.0 (NOT licensed — needs battery + re-close; blanket pre-countersign covers pipeline)

Track: inspector attached to live Big Monty per-episode stability. One Kaggle GPU run, read-only trace + alternate per-step attempt. No training, no weights, no motor writes (steering OUT per owner order).

## Diagnosis
Per-step displacement MISSING 4x blocks per-step stability trace, but Big exposes per-episode stability signals every run (locations, rotations, scales, steps, rot-errs, evidence spreads across 100 episodes). Inspector v1.3 method (honest trace + report-breaks) travels; synthetic swap on Big loop would perturb the measured system (Heisenbug precedent T29d) so v1.0 uses natural across-episode variation as the perturbation, swap stays stub-side reference.

## Change (spec + gates + one trial)
- **P0 spec (filed before code):** trace schema frozen: per-episode stability columns (detected_location/rotation/scale, num_steps, rotation_error, highest/symmetry evidence, num_possible_matches, episode_avg_prediction_error) + dispersion descriptives (means/sds, drift vs ON/OFF/mouth-live baselines) + T26-method checks (trace rows == CSV rows grep-proven, trace-code 50x determinism on logged CSV, no-English keys). Alternate per-step attempt: sensor/displacement import-only introspection (no instantiation; MISSING allowed). RNG filed, no new seeds.
- **T34 gates (honesty-HALT + trace-reported):** T34a SHA+import ok; T34b sim COMPLETE (RUN_EXIT=0 + CSV>=100); T34c trace 100/100 rows + dispersion filed; T34d no-interference (no habitat/mujoco/motor/weight imports in trace path — grep proves; metrics vs baselines: acc 100/100 + steps 29 +/-5 + rot 5.69 +/-1.0 or disclosed drift); T34e honesty-HALT (any trace row not equal to a CSV row = invented = HALT); T34f trace report (dispersion + drift + alternate per-step attempt outcome — logged not gated). Honesty/interference fail = HALT (BLOCKED); dispersion = reported.
- **P1 one GPU trial (T4, cap <=2h, no timeoutSeconds):** verbatim bytes + trace block. Same env/URLs. 100 episodes max.

## Design
Single diff (trace block + T34), Big unchanged, stub swap numbers never transfer (firewall). GPU T4 only. Steering OUT (no motor API — grep proves). Firewall: honesty absolute; prior verdicts immutable; K3 stands.

## Outcomes (FIREWALL)
- INSPECTOR-LIVE-TRACE (100/100 trace rows == CSV rows + dispersion filed + per-step MISSING note with alternate-surface attempt, honesty green) or BLOCKED (honesty/interference HALT).
- TRACE completes all-three-attached (mouth MISSING-note + want PER-EPISODE + inspector TRACE, all read-only, no motor). Licenses ONLY gate-freeze from Big per-episode distributions (new preregs, NOT covered). Neither moves filed verdicts nor flips K3.
- Descriptives: dispersion, drift vs baselines, alternate attempt outcome, trace determinism.

## Provenance
New files: premise + proposal v1.0 + spec + kernel + T34 receipts + GPU ledger + analysis + closeout under `src/evidence/u71/`. No repo code in tree. No weights transfer.

Next (blanket, no prompts): inspector-live battery → spec → ONE GPU → closeout → all-three-attached summary. NO compute, NO submit until battery CLOSED. NO PUSH without order + PAT.
