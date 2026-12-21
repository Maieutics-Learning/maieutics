# Stage 1.5 fused-builder v1.0-confirmatory — VALIDITY FAIL closeout (2026-12-20)

Fired on owner's separate fire order ("fire"), 2026-12-20, under countersigned prereg `stage1.5-fusedv10-confirmatory-prereg-DRAFT.md` (battery complete, 0 spec changes, 1 checklist item executed; pool election WAIVED after owner-ordered retries — see `stage1.5-fusedconf-countersign.md` addenda).

## Run

Driver `stage1.5-driver-fusedconf.js` (54377 chars, parse-checked constructed-only before firing), fresh seeds **11001–11020**, T*=48, graphs G + twin G′, identity 120/120 historical rows matched, two runs **bit-identical**, canonical hash **`1dec78cd`** (walls 3455/3312 ms), ledger `stage1.5-wave1-fusedconf.json`.

## Verdict — VALIDITY FAIL (claim void)

- **H1 gate itself: PASS** — wfA-BVOTE > nb-BVOTE **20/20 seeds**, mean diff +0.1507288677870398 (sd 0.06927999165605363, dz 2.1756478917512867), exact paired permutation p = 9.5367431640625e-7 (< .01). Independent split-half recomputation of both permutation p-values agrees exactly (9.5367431640625e-7; checklist item executed, `permCheckPassed: true`).
- **Rig R1: PASS** — 20/20, p = 9.5367431640625e-7, mean diff +0.23376506440037023.
- **Twin: verified** (0 failures — traversal, e1 predictions, and vote labels all invariant). **0 degenerate seeds** in any arm.
- **Donor validity: FAIL** — nb armControl **0.5593062900998016** falls **below** its frozen predictive band [0.5604903386966437, 0.5788293633886704] by 0.0011840485968420689. wfA (0.57188518917986 ∈ [0.5695008804488005, 0.5875819710553238]) and rand (0.5514828294612967 ∈ [0.5378379884698405, 0.5659432370461368]) are inside their bands; nb is not. Per frozen §2, a control outside its band = VALIDITY FAIL, claim void, regardless of H1/rig.
- Arm accuracy means: wfA-BVOTE 0.9413639516239003, nb-BVOTE 0.7906350838368607, rand-BVOTE 0.7447826227133881. H2 report-only: 8 eligible seeds, diagnostic 8/8, permP 0.00390625, meanLoss −0.000370370370370369 (no verdict, as frozen).

## Reading

The candidate configuration performed exactly as the frozen gates demand on fresh seeds (20/20, huge effect) — and the claim is still void, because the validity gate exists precisely to catch a comparator-side shift: nb's wrong-seed donor control on this block sits just under the predictive band estimated from calibration. This is the v0.7conf pattern repeating in miniature (there nb landed *above* its band and H1 failed independently; here nb landed *below* and H1 passed independently). No post-hoc repair is available: widening the band, re-estimating it on confirmatory data, or dropping the nb arm would each be a bar move on scored seeds. Per-seed nb controls (ledger) show no single outlier driving the mean — the whole block sits slightly low (support fraction 0.7689 vs calibration 0.7967).

**Fused-builder claim track verdict: VALIDITY FAIL.** The wfA+vote configuration is *not* licensed as a claim. A retry would need a fresh mini-prereg (new calibration + new confirmatory blocks, fresh seeds) naming this verdict — and the near-miss geometry (donor bands ±~0.009 wide on a mean-of-20) is a known priced fragility of the frozen E3 convention since v0.3, not something this track can tune away. Stage 1 PASS (`ed548662`) and Stage 1.5 PASS v0.9 (`3068a86d`) untouched. Seeds 11001–11020 now scored/spent; next fresh block 12001+.
