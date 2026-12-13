# T1-local results note — 2026-12-08 (LICENSED local-only, prereg v1.1)

## Numbers (from `t1-local-results.json`, written by `t1-local-analysis.js` in the same run)
- 6/6 runs parsed (ct, xf, sc, e3, ks, fp), 28 trials × 6 = 168 pooled prediction trials.
- Accuracy: C (same-eid retrieval) 126/168 = 0.75; B (fixed per-family train rule) 102/168
  = 0.607; A (global train rule) 48/168 = 0.286; Cxf (cross-family) 108/168 = 0.643.
- C−B: d = 0.143, 95% Newcombe CI [0.043, 0.239]; Fisher one-sided (C>B) p = 0.0035.
  CI excludes 0 but lower (0.043) < half-bar 0.125 → NOT a signal at any filed bar.
- C−A: d = 0.464, CI [0.363, 0.551] (train-distribution rules predict held-out poorly).
- SHUFFLED store: acc 0.744 (125/168) vs C 0.750 — essentially EQUAL (d = 0.006,
  CI [−0.087, 0.098]); rankings shifted (Hamming 0.161) so the shift-check holds, but
  selection did not degrade. Controls-hold passes NARROWLY (0.744 ≤ 0.750), and that
  narrowness is itself the finding (see below).
- Stale (single oldest run) 0.750 vs fresh (5 runs) 0.750, d = 0.0 — zero accumulation value.
- Null-task: 50/50 HOLD. WITHHELD: holds by construction (no query path without store).
- Per-run C accuracy: 0.750 IDENTICAL all six runs (suspicious regularity — filed; the six
  runs are near-identical on these 8 recurring eids, consistent with deterministic
  pipeline + same exam ids, NOT independent evidence).

## Verdict (ladder v1.1): INCONCLUSIVE — and the shape of it matters
Controls hold (narrowly), C>B significant but below half-bar, CI excludes 0. By the ladder
this is INCONCLUSIVE (never upgraded). The honest reading goes one step further:
- C ≈ always-predict-correct (held-out base rate 0.75): eid-specific memory adds ~nothing
  over the base rate (shuffled-parity proves it — permuted labels predict equally well).
- C > B is a DISTRIBUTION match (store carries same-distribution test priors; B/A carry
  train-distribution priors), not evidence that eid-specific history helps.
- Stale == fresh: five runs of history predict no better than one.
- So: history's DISTRIBUTION helps vs train rules, but history's CONTENT (which eid did
  what) is unproven — the file-drawer version of the cold-start/decoration worry, measured.

## Program implication (binds T1-confirmation + T4, no new license)
T1 as built cannot separate memory from base rate. Before ANY T2–T4 spend, the design
owes one more fixed arm: BASE-RATE fixed rule (predict held-out majority / always-correct,
no store, no retrieval). C must beat BASE-RATE by δ with CI lower ≥ δ/2, or the memory
claim is decoration and T1-confirmation is VOID. This arm is a patch to the T1 battery
(v1.2, same license family, needs pre-review delta + owner nod — NOT snuck in), and the
same base-rate arm joins T4's fixed family. T2 may still ride the next battery (process
only), but no allocator/measurement spend until the base-rate comparison is filed.

## Scope / caveats (kept, not trimmed)
- Pooled-trial CI optimistic (trials share one brain per run); run-level n = 6 descriptive.
- Same-eid priors = licensed repeated-task claim (query = eid only, never labels); Cxf =
  family-generalization secondary (Cxf−B d = 0.036, CI includes 0 → no generalization signal).
- Ties seeded (eid|h), shuffle seed 42+h, stale = first-file single store (timestamps
  untrusted — conservative, filed). pred-null counted incorrect. All in the analysis file.

Claim ceiling: pilot selection numbers, no learner claim. Post-review + countersign owed.
