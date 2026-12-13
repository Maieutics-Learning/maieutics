# N-series fine-grid spec v1.1 (single-review adoption: random-router post-hoc — design otherwise unchanged from v1.0) (spec owed since 2026-12-04; design doc, compute licensed separately)

License: user order "resume authorizing everything" 2026-12-04. This file is the owed SPEC — it designs the runs; each kernel still needs its own countersign + per-submit order before firing. No P0–N3 Big-Monty compute (gameplan-only).

## Idea (unchanged from Idea2@O, only the grids move)
Idea2 (kernel 149416271, 58/58 PASS): per-problem LMs (chess-LM filed from chess-e100..105, wiki-LM from wiki-e200..205 via _n2_make_lm + canonical _n4d_learn fix=True) + frozen router (each of the same 28 tests inferred on BOTH LMs, route = argmax margin, U = |mC − mW| gap, None margins → −1.0). Result at O-scale: route-acc 10/18 = 0.5556 (fam 6/12, late 4/6) vs shared-grid vote-12 8/12 — router WORSE on fam, filed without spin.

## Spec: Idea2 × fine grids
- Three arms in one kernel (same 12 real-dot exemplars + same 28 tests as W12, seeds frozen): A (mgs=32/nv=50), B (32/200), C (32/500). Filing per arm: fresh chess-LM + wiki-LM at that arm's grid (same tags/roster discipline as Idea2). Router frozen verbatim (argmax-margin, U-gap, −1.0 rule).
- Isolation: only grid params change across arms; LMs, tests, router, seeds frozen.
- E0 gates: 12/12 learns per LM per arm, rosters green, 28×2 infers complete per arm.

## Frozen bars (descriptive; no discrimination claims)
Plumbing per arm + route-acc / U-gap / confusion tables per arm (descriptive). Post-hoc (no new compute): shuffle routing decisions 1000× under frozen seed → null route-acc distribution; report observed acc percentile descriptively (adopted from single-review). Explicitly out of scope: any "fine grids fix routing" claim (Idea2@O was ≈chance; this spec tests whether grids move it, records the answer either way).

## Verdict rule
SPEC PASS (this file, now) = design frozen + bars frozen + isolation stated. RUN PASS (later, per kernel) = E0 green all arms + three route tables filed. Fresh-eyes countersign below covers the spec; each firing kernel re-confirms E0 in-kernel.
