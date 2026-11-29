# Premise — U71-0 task/oracle correction (v1.1, for re-close battery)

Status: v1.1 FROZEN, NOT licensed. No driver edit, no compute. Change from v1.0: valid ECE/MCE + calTrace defined (F12 v1.1 verbatim) per r10. Next: re-close → countersign exact version → execute.

## Project (2-3 lines)
U70 showed train-memorization + held-out collapse with a possibly-misspecified oracle (constant hazard on a dwell-25 process, divergent path gens, same-trial cue vs specified lag). U71-0 fixes the world + referee first: one canonical generator, dwell-aware filter, explicit lag + t=0 rule, archived identical paths, recomputed oracle table with defined valid calibration. No neural nets train in U71-0.

## Scope agreement
- Ability-not-drive, no bio-mechanism claims, no ACh/NE in U71. U71-0 licenses nothing beyond a correct task + oracle.
- U71-0 changes task code + oracle code + tests + archives + oracle table ONLY. Any neural consequence is a later prereg's claim. Monty paper/repo filed as analogy only (no numbers, no mechanism taken).

## Verified claims (numbers sacred, regime-bound)
- F14 TRAIN-REPAIRED (probe 0.7183/gap 0.1468/ctx 0.8783) + HELDOUT-DEGRADES (0.6227/0.0274/0.7777), leak ~0, dProbe +0.0957 CI excludes 0 (`f14-analysis.json`).
- F15 thinning (pool 0.6283 vs 0.7183, dPoolProbe -0.0895), held 0.5957/0.0163 (`f15-analysis.json`).
- F16 additive (A0 0.7183, A1 0.5473, A2 0.6163, B 0.6002; all held DEGRADES; 0/40 emergence graves) (`f16-analysis.json`).
- F12 valid-calibration precedent: oracle valid ECE 0.0208 vs filed fixed 0.0614; neural valid ECE 0.245974/MCE 0.286; `calBins` + `calTrace[conf,hit]` retention, bins-sum-T, trace-length-T, tolerance 1e-4.
- Foundation defects treated as review-confirmed at 76d57604: (A) oracle constant-psw vs dwell-25 generator, (B) oracle double-draw vs neural single-draw on blocked switches, (C) spec/diagram 1-trial lag vs code `ctx[t]` same-trial.

## Done / Next
Done: U70-F11–F16 + U71-PRED v0.2 joint draft (NOT licensed) + relay reviews + Monty intake (analogy only). Next: U71-0 correction (this prereg v1.1), then threshold/power freeze, then U71-1 neural arms (separate preregs). Parked: U65–U69, emergence-doc, Phase-2, bio modulation.

## The ask
Hammer this premise + the attached U71-0 proposal v1.1. Verdict (STANDS / NEEDS-PATCH) + single hardest test/falsifier that would make U71-0 uninterpretable or unrunnable. <=150 words, numbered. No ELI5.
