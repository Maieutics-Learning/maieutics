# A6 Arm-1 post-review twin (2026-12-06; adjudicated into note + countersign)

Verdict: Marginal. Adjudication:
1. Leverage (C1/C2+C3 drive it; drop C2+C3 collapses) → REJECT with numbers: leave-one-out Spearman range 0.8929–0.9286 across all 8 drops; dropping C2+C3 leaves 0.9286 unchanged; dropping C1 leaves 0.8929. Not a single-point artifact. Reviewer's "cheapest experiment" (swap C1/C2+C3 labels) is void by construction — swapping labels destroys the pairing being tested, so it cannot distinguish signal from variance; LOO is the legitimate version, and it holds.
2. Exact-p theater → REJECT: exact permutation tests invoke no asymptotics, so n=8 does not invalidate p=0.0022; fragility is owned separately and now quantified (LOO min 0.89).
3. Missing negative control → REJECT as already-filed: permutation null (sep vs shuffled outcomes) IS the negative control; RAND (−0.43) IS the null proxy through the same pipeline.
4. r2-paradox/covariate → PARTIAL: opposite signs don't entail a hidden covariate, but n=8 cannot exclude one — filed as open alternative in-note.
5. Hit-rate 1.0 trivial → ACCEPT: chance ≈ 1/6 per split (C(4,2)); noted in-note alongside the 1.0.
6. Ablated proxy → REJECT as already-filed (RAND).
7. Cross-family → ACCEPT as queued, not owed (claim stays scoped to the encoding family).

Disposition: CONFIRM (scoped pass stands, LOO-strengthened). Note amended: LOO table + hit-rate chance + covariate-open. Arm-2 fire licensed under owner "do all of these" (prereg v1.1 three-way design stands).
