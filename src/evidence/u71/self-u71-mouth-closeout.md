# U71-MOUTH closeout — verdict MOUTH-OPEN (2026-11-28, countersigned v1.1 → v1.2 → v3 exact)

## Runs
- v1 (kernel 148172928, spec v1.1): BLOCKED-DOWN. UP perfect (8/24 exact) + SELF 6/7 — live_equal False + rowsum False, diffs ~1e-7 = my check bug (graph float32 store vs float64 compare), disclosed.
- v1.2 canon gloss (MESH spec v1.3 precedent) → delta 4/4 STANDS (tuning-to-pass cleared) + confirm 2/2 CONSISTENT.
- v2 (kernel 148173731): BLOCKED-DOWN. SELF 7/7 fixed, live_equal STILL False — output-rounding insufficient (float32 boundary straddle). Diagnosed: need input-side canon.
- v3 (kernel 148176300, input-side canon — embed logits from M32c/B32): MOUTH-OPEN. UP 8/24 x_equal/pos_equal distinct 107; DOWN qvec19 echo True live_equal True; SELF 7/7 (walk, perturb, shift, edge, rowsum, manual, ledger_hidden). 0 GPU all runs (quota 2940.918/108000 untouched).

## Determinism receipt
UP payload SHA-256 identical across v1/v2/v3 runs (76289d94…): transport is deterministic, not luck.

## Verdict
MOUTH-OPEN (feasibility only — Monty reads its mouth weights through its own graph walk with byte identity, perturbation-dynamic, live-weight, edge-following. Transport + self-reading, not knowledge or truth).

## Firewall (holds)
Scope openly = pipe-proof for the mouth. No language claims (vocab is labels); no truth claims; no frozen bars moved; F10/U71/KAG/MESH verdicts immutable. OPEN licenses ONLY a v1.1 truth wave (does the mouth say true things + can Monty catch it lying — needs filed weights + own prereg + battery + countersign), NOT licensed, needs owner order.

## Files
premise v1.0/v1.1/v1.2 + proposals v1.0/v1.1/v1.2 + spec v1.1/v1.2 + weights/elevator v1.1 + kernels v1/v2/v3 + results v1/v2/v3 + ledgers v1/v2/v3 + barrage 10 + reclose 4 + delta 4 + confirm 2 + results docs, all under src/evidence/u71[.mouth-battery]/kag/.
NO PUSH without order + PAT.
