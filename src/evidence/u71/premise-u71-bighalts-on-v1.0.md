# Premise — U71-BIG-HALTS-ON strict Big GPU re-run (v1.0, NOT licensed)

Status: v1.0 DRAFT, NOT licensed. No compute, no driver edit, no Kaggle submit. Next: battery → patch → re-close → countersign exact version → spec → ONE GPU run → closeout.
Depends on: CPU wiring CLOSED (inspector v1.3 OPEN, mouth-cheap OPEN, mouth-port OPEN CPU-only, want-1.3 ASK); BIGDIAG-OPEN (v2 148282862 COMPLETE, 100/100, 29.00, 5.6867, 38-col EXPOSED, per-step MISSING); K3 FORCED-TO-USE; quota 4133.287039/108000 GPU refresh 2026-12-05.

## Project (2-3 lines)
Re-run filed K2b/BIGDIAG experiment verbatim on Kaggle GPU T4 with read-only observer PLUS strict HALTs on: sim fidelity + observer honesty + live-channel dry-run (mouth/inspector/want applied offline to Big per-episode rows, HALT if channel fabricates per-step when MISSING). No motor writes, no weight updates. Output is HALTS-ON verdict + comparison baseline for HALTS-OFF.

## Scope agreement
- Big repo SHA a82d8a087240d03723a64c981187ec5cee6d556e read-only, experiment=randrot_10distinctobj_surf_agent num_parallel=4 verbatim (K2b/BIGDIAG bytes). GPU T4, cap <=2h (7200s). ONE run only in v1.0.
- Observer read-only: tails logs/CSVs, never opens env/motor/weight handles. English logs, loop inputs vectors/ids only.
- Live dry-run is OFFLINE: Big per-episode rows → mouth ids (top1/top2 from exposed evidence cols where available, else MISSING) + inspector hook check + want FEEL (gap from episode_avg_prediction_error / num_possible_matches descriptives). If per-step MISSING, live ASK must stay SILENT (fabrication = HALT). No in-loop ask, no loop regression risk.
- Transparent = receipt after, never loop input.

## Verified claims (numbers sacred)
- K2b: RUN_EXIT=0, 100/100 correct, rot-err 5.69, steps 29 mean, eval-stats-k2b.csv 101 lines.
- BIGDIAG v2: RUN_EXIT=0, 100/100, stepsMean 29.00, rotMean 5.6867, 38 cols filed bigdiag-eval.csv, detailCandidates 0, observer post-hoc sequential, T29a-e PASS, NEEDS filed (EXPOSED 38 per-episode, MISSING per-step vectors/ids/displacements/health).
- Quota now 4133.287039/108000 GPU. K3 stands. U71 freeze bars do not transfer to Habitat/YCB task.
- CPU wiring: want-1.3 ASK full-36 (Q 12/12 inband/entok, C/S silent, false-want 0/12, hook 36/36); mouth-port OPEN (import ok, graph 8, T18A-D); inspector OPEN; mouth-cheap OPEN.

## Done / Next
Done: v1.0 drafts (this premise + proposal). Next: v1.0 battery → countersign exact v1.0 (authorizes spec + ONE GPU run <=2h) → spec S1 + T30 gates → Kaggle GPU submit → verdict + closeout. HALTS-OFF is separate track, runs after. NO compute until countersign. NO PUSH without order + PAT.

## The ask
Hammer this premise + attached HALTS-ON proposal v1.0. Verdict (STANDS / NEEDS-PATCH) + single hardest falsifier that would make a HALTS-ON-PASS verdict uninterpretable (strict gates pass but live dry-run hides a per-step fabrication). <=150 words, numbered. No ELI5.
