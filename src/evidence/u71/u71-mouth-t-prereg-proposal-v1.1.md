# U71-MOUTH-T prereg PROPOSAL v1.1 (A+B+C+D patched, NOT licensed — needs re-close + fresh countersign)

Track: mouth truthfulness + self-correction (does it say true things; can it catch itself lying). Base: MOUTH-OPEN plank (read-only) + repo at filed SHA (read-only) + NEW prototype truth weights (filed rule, no gradients).

## Diagnosis
MOUTH-OPEN proved self-reading (weights → graph → weights, perturbation-dynamic, ledger-hidden) but the mouth is random — it says nothing true. A mouth that cannot be wrong cannot be honest, and a Monty that cannot check its mouth cannot correct itself. MOUTH-T v1.0 makes the mouth committal: prototype truth weights assign each class a meaning, held fixtures test whether it speaks truth, filed lies test whether Monty catches and corrects them. Prototype rule (nearest-mean, no gradients) keeps v1.0 free of training claims; the claim is checkability, not learning.

## Change (spec + trials, each gated)
- **T0 sides frozen (HALT):** repo SHA == a82d8a08 (T21a); feasibility artifacts (v1.1 weights/elevator/spec, MOUTH-OPEN closeout) read-only; fixture set = named repo test fixtures (T21b lists exact paths + count, no Habitat).
- **T1 truth spec filed BEFORE code (T21b HALT):** classes (4-8 fixture objects, exact IDs), prototype rule (W[c] = mean query over TRAIN fixtures of class c only, normalization + tie-break filed), query path (qvec19 → filed elevator E/e → 12-dim), argmax labeling, HELD split (train fixture IDs vs disjoint held fixture IDs, all exact). Separation check: min inter-prototype distance > ε (ε locked in spec) + per-held margins reported. Code may not predate the spec (filed hashes).
- **T2 truth trial (one, CPU):** build vT1.0 prototype weights from TRAIN fixtures only (filed + hashed), label disjoint HELD fixtures; require separation ε met + all-held-correct (locked in spec — small set, no statistics) else BLOCKED-TRUTH.
- **T3 lie trials (filed set, CPU):** lies admitted only if each flips ≥1 held label (pre-trial search filed; non-movers discarded with reason). For each admitted lie (single-weight flip, stated magnitude): order locked — (i) SELF-walk hash vs filed hash CONSTANTS (full + per-row, spec constants) → mismatch detected BEFORE any label check; (ii) labels confirm the lie took effect; (iii) localize flipped index via per-row hash constants; (iv) revert from the external oracle truth ledger (values enter ONLY here, disclosed); (v) semantic check: post-revert labels == pre-lie labels on all held. Require detect + localize + correct on every admitted lie else BLOCKED-CATCH. Raw JSON ledgers hidden throughout (MOUTH v1.1 check i). Scope: checkable self-correction infrastructure (secure-boot pattern), not cognitive lie detection.
- **T21 gates (HALT):** T21a SHA-identity; T21b spec-before-code; T21c exact identity (float32 canon per v1.2 precedent); T21d CPU-only (grep: no Habitat/MuJoCo/LLM-API import) + no-gradients (grep: no optimizer/ backward in trial code). Fail = HALT.

## Design
One prototype build + one truth trial + filed lie trials (stated count, e.g., 8 — one per vocab row). No gradient training, no statistics beyond the locked bars, no language claims (labels name fixtures). Firewall: truth numbers never enter bench ledgers; frozen bars don't transfer; MOUTH-OPEN/feasibility verdicts immutable; this verdict moves nothing except licensing a learning-mouth follow-up (gradient mouth that Monty supervises — parked, needs own prereg).

## Outcomes (FIREWALL)
- MOUTH-TRUTH (truth trial passes + all lie trials detect/localize/correct) or BLOCKED-{TRUTH,CATCH} with named blocker.
- TRUTH licenses ONLY a supervised-learning-mouth proposal (Monty as its mouth's teacher); anything else stays closed. Neither moves any prior verdict.

## Provenance
New files: truth spec + prototype weights vT1.0 (JSON + hashes) + trial code + ledgers + closeout under src/evidence/u71[.mouth-battery]/kag/. No repo edits, no prior-ledger edits.

Next (nothing licensed): MOUTH-T battery → countersign (covers spec + prototype + trials) → execute (CPU, 0 GPU) → closeout. NO compute until countersign.
