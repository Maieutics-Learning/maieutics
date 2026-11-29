# U71-2M-FULL prereg PROPOSAL v1.0 (NOT licensed — needs battery + re-close + fresh countersign)

Track: Full-size Monty, separate arm (feasibility + mapping-first).
Base: tbp.monty repo (`scratch/monty-main.zip`, 1528 entries, MIT early-beta) + paper 2412.18354 (CC-BY-4.0) + U71-0 task law (dwell-25, lagged cue, t=0) as reference. No U71-1 code changed.

## Diagnosis
M-analogy (age-onehot + vote) kept the GRU skull and borrowed two Monty words. Full Monty is a different animal: CMP features-at-poses, SM/LM loop, evidence graphs, displacement-aware hypotheses, model-based goal-states, rapid-continual (learning≈inference). Mapping a 3D object-recognition sensorimotor system to a 1D context/dwell task is itself the risk — wrong mapping proves nothing about Monty.

## Change (feasibility-first, pre-registered)
- **Phase F0 env check (HALT gate, no training):** can tbp.monty import + run its own `evidence_lm_test` / `graph_learning_test` / `hierarchy_test` in THIS harness (JS worker + browser, no Python)? Expected: NO (Python + Habitat + YCB, 145MB, early-beta). Filed as MEASURED env verdict (Python missing / Habitat missing / RAM / time), not a Monty fail. If YES (e.g. Pyodide + stubbed Habitat), run the repo's own benchmarks as filed, no U71 bars.
- **Phase F1 mapping (filed, no training):** IF F0 is NO, file the faithful mapping: U71 "object" = context (A/B) + dwell-age + rho as pose; "sensor patch" = [cue, mask, reward, act] at lagged pose; "displacement" = dwell-age step + switch event; "SM" = U71 obs encoder; "LM" = EvidenceGraphLM (KDTree + evidence thresholds all/mean/median) on U71 archives; "motor" = uncertainty-sensing policy (same as queued trace-sensor: sense where pTrue<0.75); "voting" = lateral CMP set-of-hypotheses with relative displacement (NOT F10 independent vote, NOT M weighted vote). Mapping doc + code stub, no weights.
- **Phase F2 smoke (tiny compute, no bars):** run mapped full-loop on 2 seeds (s0 train + s20 held): does LM build graphs, do hypotheses update by sensed displacement, does vote converge, does motor policy trigger? Filed as smoke log + graphs + hashes. No verdict weight.
- **Unit tests T13 (NEW, pre-smoke HALT):** T13a env honesty (Python/Habitat/YCB presence logged, no silent stub); T13b mapping isolation (U71 law unchanged, Monty loop reads archives read-only); T13c no-rename (full-loop contains graph + displacement + CMP + motor, not just M age+vote — grep for EvidenceGraph/KDTree/displacement/motor); T13d retention (graphs + traces + hashes filed). Fail = HALT.
- Out of scope: U71 bars apply ONLY if full-loop evaluates ctx/probe/gap/ECE/delay/FA on U71 archives (then same freeze bars). Habitat/YCB eval needs its own freeze (new prereg, disclosed).

## Design (eval)
- Smoke only in v1.0 (2 seeds, no wave). Wave (20 seeds + held + TRUE + unfamiliar) needs F2 smoke PASS + new prereg version (v1.1 wave), disclosed.
- HALT table: T13a–d fail → HALT; env NO without mapping → HALT (feasibility done, mapping owed); mapping = M-rename → HALT (rename, not full); smoke crash → HALT with log. Else feasibility PASS → licenses v1.1 wave prereg, nothing else.

## Outcomes (FIREWALL)
- Feasibility PASS/FAIL only (can-run + mapped + smoke). No TRAIN/GENERALIZES verdicts in v1.0 (no wave, no bars).
- No U71-1 verdict is moved by anything here. Rename check is a gate (T13c), not a verdict.

## Provenance
Driver change (post-battery, pre-countersign): env-check script + mapping doc + full-loop stub + T13 block. No U71-1 retrain, no bar moves.

Next (nothing licensed): FULL battery → countersign → feasibility execute → v1.1 wave prereg (if feasibility PASS) → B-COMB runs independently. NO compute until countersign on exact frozen version.
