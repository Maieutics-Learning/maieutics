# Stage 1.5 fused-builder v1.0-confirmatory prereg (DRAFT, UNCOUNTERSIGNED) (2026-12-20)

Status: DRAFT filed after the fused-builder v1.0 calibration GATE PASS (hash `26332a95`, seeds 10001–10040; closeout `stage1.5-fusedv10-calibration-closeout.md`). **NOT FIRED.** Predecessor verdicts: Stage 1 PASS (`ed548662`); Stage 1.5 PASS v0.9 track (`3068a86d`); v0.3 VALIDITY FAIL (`c308fda1`); v0.4A/B/C STOPs; v0.5 STOP (`fceaf13a`); v0.6 STOP (`1f2b0633`); v0.7 GATE PASS (`fcebf673`); v0.7-confirmatory VALIDITY FAIL (`96c00fde`); v0.8 STOP (`c3307583`); v0.9 calibration GATE PASS (`9b767c47`). Bonuses 1–5 report-only (exploratory basis; fused-builder hashes `56c4da82`, `f9fdf653`). **Bars unchanged:** confirmatory gates p<.01 AND ≥16/20 on H1 (candidate > nb) and rig R1. Fresh seeds **11001–11020** (reserved in the calibration prereg, never scored, disjoint from 10001–10040).

Claim (honest label, frozen): PASS licenses "**BFS-to-frontier (wfA) exploration + fused builder (B13+B11+B15 vote)** beats the non-backtracking comparator through the same fused builder on internal frontier prediction" — a new system claim. It does not reopen the v0.3/v07conf nav-claim FAILs, does not disturb the v0.9 wfB+B13 PASS (`3068a86d`), and asserts nothing about vote-vs-B13 component superiority (that contrast is descriptive only, per calibration prereg §3). Stage 1 PASS (`ed548662`) untouched either way.

## 1. Frozen configuration (verbatim from selected calibration candidate)

- Graph `068a7f88`; helpers from `stage1-driver-v4.0.js` (sourceHash `abde4681`); T*=48; P0 own-frontier probing; scorer-side truth only.
- Explorer arms: **wfA** exactly as v0.9 draft §2 (salt 11; mouse-side counts/disc/doorsObserved; BFS-to-frontier; frontier-exhausted fallback nav rule salt 11). Comparator arms: nb salt 2, rand salt 3 (Stage-1 `runArm` verbatim).
- Builder: **BVOTE fused builder** exactly as calibration prereg §1 (B13 tau-regularized normalized d=2 + B11 normalized d=2 + B15 consensus normalized d=2 on the same evidence; `alignAndVote` majority-overlap alignment to B13, plurality vote, frozen tie rules; frontier pair set from the B13 model; prediction = voted labels equal).
- Rig R1: nb-BVOTE real vs nb-BVOTE permuted (99 reps `shuffleRooms(940000+1009b+13i+1)`, i = index within 11001–11020), through BVOTE voted labels.
- Twin/audit asserts retained from the v0.7-confirmatory driver pattern: relabelled-twin graph (`buildTwin`, TWIN_SEED 20261216) must reproduce arm accuracies identically (wfA rules compare only counts/disc/doorsObserved structure; vote alignment tie rules are label-index based — the assert verifies invariance); identity asserts on frozen hashes (adjHash `068a7f88`, sourceHash).

## 2. Gates (bar unchanged)

- **H1 (primary):** wfA-BVOTE accuracy > nb-BVOTE accuracy on ≥16/20 seeds AND exact paired permutation p<.01 (one-sided paired sign-flip over all 2^20 assignments, observed included — frozen driver pattern).
- **Rig R1:** nb-BVOTE real > nb-BVOTE permuted on ≥16/20 seeds AND p<.01.
- **Donor validity:** each arm's mean-of-20 wrong-seed donor control (E3, 999 reps as calibrated) inside its frozen predictive band (below). A control outside its band = VALIDITY FAIL, claim void, regardless of H1/rig.
- **H2:** report-only diagnostics as v0.7-confirmatory (no verdict claimed).
- Degenerate seeds (probe-pair positivity 0/all) counted and reported; any degenerate seed fails its seed's win (as frozen scoring).

## 3. Frozen predictive donor bands (mean-of-20 basis — v0.9 construction)

Basis (froze at calibration closeout): central-95% bootstrap of mean-of-20 seed controls resampled with replacement from the arm's 40 calibration seed controls (`donorControls` in `stage1.5-fusedv10-calibration.json`); per-arm restart `mulberry32(20261220)`; 9999 reps; order statistics floor(0.025·9999)/floor(0.975·9999).

- wfA (candidate arm): [0.5695008804488005, 0.5875819710553238] (armControl 0.5779213465548196)
- nb: [0.5604903386966437, 0.5788293633886704] (armControl 0.5701851019791813)
- rand: [0.5378379884698405, 0.5659432370461368] (armControl 0.5527852002174268)

## 4. Chain from here (nothing authorised by this draft alone)

Battery (Leg1 reconstruction + Leg3 rival; pool legs per §7-style election at countersign) → owner countersign including explicit pool-leg COMPLETE-or-WAIVE election → driver built from frozen components, parse-checked constructed-only (NOT run) → **separate explicit fire order** → run ×2 bit-identical → ledger + closeout. Winner's-curse caution on record: the candidate was pre-selected from exploratory bonus blocks, and calibration winsNN landed exactly on the bar (34/40); the confirmatory bar on fresh seeds is the protection, and it does not move whatever happens.
