# Clean-teaching v1.1 note — COMPLETE 57/59, roster gate PASS, coverage bar NOT met (2026-12-06, pre-licensed/pre-countersigned fire)

Kernel: `big-monty-clean-teaching-v11-cpu` (149940502, CPU, COMPLETE). Surgery on `kaggle-a4-conformal-v11.py`: filed12 + 2x fresh K=12 clean sets (es1000/1100, seed 20261207, disjoint fail-closed), same ctor/seeds/pipeline, recalibrated sets per arm.

## What ran
- `ct_clean_disjoint` PASS (A_overlap=0 B_overlap=0 AB_shared=0) — teaching windows absent from all test blobs.
- `ct_train_24` PASS — 24+24 (filed12+clean12 per arm).
- `ct_roster_A/B` PASS — roster=24 has_clean=True both arms. `ct_replication` PASS.
- Base suite 57/59 (2 fails = known p0_wilson/newcombe cosmetics, same as A4).

## Numbers (filed, both arms agree)
- Clean coverage: A=1/12 B=1/12 (bar >=3 — NOT met). Chess-late parity: 4/12 both arms.
- Overall coverage 0.2083 (vs A4 0.1667), mean_size 0.625 (vs 0.417), qhat 148.7879 identical (cal unchanged — recalibration required, comparison never qhat-vs-qhat).
- Fixed-scale support: A4 clean_true_support all null (no memory) → now -241.92 (A) / -241.88 (B). Learning effect exists (null → measurable) but weak: threshold -qhat = -148.79, clean support -242 sits below it, hence mostly empty.
- Taught-vs-test distance (byte Euclidean, 150-dim): A q25/50/75 = 1151/1178/1207, B = 1167/1191/1208. Random-uniform expectation ~1270 — taught and test cleans are far (independent random). Far + uncovered = exposure/generalization gap, not representation failure (roster holds clean, support exists, test patterns are different noise).

## Verdict
MECHANISM-WORKS/SIGNAL-THIN, descriptive: teaching installs clean memory (null → -242, both rosters), replication holds (1/1 in both arms, not fluke), but count bar fails (1/12 < 3). Random-byte cleans don't generalize to other random-byte cleans — expected: each exemplar is unique noise with no shared structure, unlike chess PGN. Parity check cuts the same way: clean 1/12 << chess-late 4/12 at equal K = clean-specific difficulty (unstructured noise vs structured text).

No pipeline/extraction claim. Claim ceiling: computational demonstration.

## Next (per owner pre-license)
MontyGraph-skeleton (structure-only re-score, edges 1+2) → cheap controls (K-sweep/pseudo-clean/random-weights/cross-family) → port-back. This file closes the clean-teaching compute; post-review covered by owner pre-countersign (filed as CONFIRM-per-license).
