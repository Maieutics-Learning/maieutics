# Stage 1.5 v0.9-confirmatory prereg (DRAFT, UNCOUNTERSIGNED) (2026-12-17)

Status: DRAFT filed after the v0.9 calibration GATE PASS (hash `9b767c47`, seeds 4001–4040; closeout `stage1.5-v09-closeout.md`). **NOT FIRED.** Predecessor verdicts: v0.3 VALIDITY FAIL (`c308fda1`); v0.4A/B/C STOPs (`d8d059b2`/`edcbb01c`/`ea1ece76`); v0.5 STOP (`fceaf13a`); v0.6 STOP (`1f2b0633`); v0.7 GATE PASS (`fcebf673`); v0.7-confirmatory VALIDITY FAIL (`96c00fde`); v0.8 STOP (`c3307583`). **Bars unchanged:** confirmatory gates p<.01 AND ≥16/20 on H1 (explorer>nb) and rig R1. Fresh seeds **3001–3020** (reserved since v0.8, never scored, disjoint from 4001–4040).

Claim (honest label, frozen): PASS licenses "**frontier-directed (wfB) exploration + tau-regularized normalized-spectral (B13) builder** beats the non-backtracking comparator on internal frontier prediction" — a new system claim. It does not validate the Stage-1-verbatim nav claim of v0.3/v07conf. Stage 1 PASS (`ed548662`) untouched either way.

## 1. Frozen configuration (verbatim from selected calibration config)

- Graph `068a7f88`; helpers from `stage1-driver-v4.0.js` (sourceHash `abde4681`); T*=48; P0 own-frontier probing; scorer-side truth only.
- Explorer arm: **wfB** exactly as v0.9 draft §2 (salt 12; mouse-side counts/disc/doorsObserved; deepest-frontier BFS lexicographic (distance asc, source-disc desc); frontier-exhausted fallback nav rule salt 12). Comparator arms: nb salt 2, rand salt 3 (Stage-1 `runArm` verbatim).
- Builder: **B13** (v0.8 §2 verbatim: tau-regularized normalized Laplacian d=2, visited-induced, row-normalised, `kmeansMulti`, plurality frontier; guard n<6 → singleton labels).
- Rig R1: nb real vs nb permuted (99 reps `shuffleRooms(940000+1009b+13i+1)`, i = index within 3001–3020), through B13.
- Twin/audit asserts retained from v0.7-confirmatory driver pattern: relabelled-twin graph (`buildTwin`, TWIN_SEED 20261216) must reproduce arm accuracies identically (wfB rules compare only counts/disc/doorsObserved structure — label-invariant by construction; the assert verifies it); identity asserts on frozen hashes (adjHash `068a7f88`, sourceHash).

## 2. Gates (bar unchanged)

- **H1 (primary):** wfB accuracy > nb accuracy on ≥16/20 seeds AND exact paired permutation p<.01.
- **Rig R1:** nb real > nb permuted on ≥16/20 seeds AND p<.01.
- **Donor validity:** each arm's mean-of-20 wrong-seed donor control (E3, 999 reps as calibrated) inside its frozen predictive band (below). A control outside its band = VALIDITY FAIL, claim void, regardless of H1/rig.
- **H2:** report-only diagnostics as v0.7-confirmatory (no verdict claimed).
- Degenerate seeds (probe-pair positivity 0/all) counted and reported; any degenerate seed fails its seed's win (as frozen scoring).

## 3. Frozen predictive donor bands (mean-of-20 basis — diagnosis option B)

Basis (froze at calibration closeout): central-95% bootstrap of mean-of-20 seed controls resampled with replacement from the selected config's 40 calibration seed controls (`donorControlSelected` in `stage1.5-v09-calibration-sweep.json`); mulberry32(20261217); 9999 reps; order statistics floor(0.025·9999)/floor(0.975·9999).

- wfB: [0.5766083523389043, 0.5924312992852807] (armControl 0.5843525558896802)
- nb: [0.5623326496319183, 0.5750117529709965] (armControl 0.5684310256175886)
- rand: [0.5524534912317123, 0.570435135096697] (armControl 0.5618102035451392)

## 4. Chain from here (nothing authorised by this draft alone)

Battery (Leg1 reconstruction + Leg3 rival; pool legs per §7 election) → owner countersign including explicit §7 COMPLETE-or-WAIVE election → driver built from frozen components, parse-checked constructed-only (NOT run) → **separate explicit fire order** → run ×2 bit-identical → ledger + closeout. Winner's-curse caution on record: calibration 38/40 for wfB is a selected maximum over 3 configs; the confirmatory bar on fresh seeds is the protection, and it does not move whatever happens.
