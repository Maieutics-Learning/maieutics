# Stage 1.5 v0.4C calibration closeout — STOP (round 3) → PARK (2026-12-17)

**Verdict: STOP per v0.4C §4, and per the predeclared retry budget the Stage 1.5 line now PARKS.** No config cleared 34/40 in three calibration rounds (Stage A 601–640, B 701–740, C 801–840); the bar never moved (calibration gate 34/40 wins; confirmatory bar p<.01 AND ≥16/20 untouched). Confirmatory seeds 1001–1020 were never scored. v0.3 VALIDITY FAIL (`c308fda1`) stands; Stage 1 PASS (v4.0) unaffected; no Stage 2 license; nothing pushed.

## Fire record

v0.4C selection rule filed before runs (`stage1.5-mini-prereg-v0.4C-DRAFT.md`); driver `stage1.5-v04c-calibration-sweep.js` parse-checked (14994 chars, constructed only), two runs bit-identical hash `ea1ece76`, ledger 128512 bytes (`stage1.5-v04c-calibration-sweep.json`), walls 620/595ms.

## Results (seeds 801–840)

| Config | winsNN | mean dNN | dzNN | winsRig | Degenerate NN | Arm means nav/nb/rand |
|---|---|---|---|---|---|---|
| B1P0@48 (anchor) | 26/40 | +0.05591 | 0.473 | 40/40 | 0 | .8782/.8223/.7839 |
| B1P0@24 (selected by tie-break) | 26/40 | +0.06489 | 0.590 | 40/40 | 0 | .7953/.7304/.7055 |
| B1P0@32 | 22/40 | +0.03161 | 0.287 | 40/40 | 0 | .8152/.7836/.7477 |
| B1P2@32 | 25/40 | +0.03585 | 0.220 | 37/40 | 0 | .8085/.7727/.7130 |
| B3P0@48 (weighted) | 18/40 | −0.03504 | −0.311 | 39/40 | 0 | .7256/.7606/.7270 |
| B3P0@32 (weighted) | 15/40 | −0.01508 | −0.142 | 40/40 | 0 | .7268/.7419/.7192 |

## Diagnostics

- **Shorter horizons do not rescue:** T=24 ties T=48 on wins (26/40) with slightly higher dz (0.590) but lower absolute accuracy; T=32 is worse on both. The nav coverage edge does not grow as hoped before saturation.
- **Traversal weighting (B3) actively hurts:** negative mean nav−nb diffs on both horizons — weighting by traversals amplifies nb/rand's concentrated revisiting patterns and degrades nav's model below nb's. Dead end.
- **Pooled B1P0@48 across three fresh calibration blocks:** wins 27+31+26 = **84/120 (70.0%)**, dz 0.598/0.674/0.473, mean diffs .0837/.0971/.0559. The instrument's true win probability is ≈.70 — a real, replicable formation effect that is simply far below the 85% calibration gate / 80% confirmatory sign bar. Firing confirmatory at p_win≈.70 would pass ≥16/20 only ≈24% of the time; the gate exists to block exactly that.

## Parked state and the only remaining path

Stage 1.5 closes as: **v0.3 VALIDITY FAIL (rig voided a directionally positive result) + three calibration STOPs (v0.4A `d8d059b2`, v0.4B `edcbb01c`, v0.4C `ea1ece76`), with the R1 correspondence rig validated (37–40/40 in every round) and a visited-only builder effect (dz≈.6) that cannot reach the frozen bars.** Remaining untried direction is not tuning but a different builder class (e.g. probabilistic SBM/EM inference or a learned-field builder — the "agent-native builder" parked since 1.5 inception); that would be a new prereg line on a fresh calibration block under a new owner order explicitly naming this parked verdict set. No such order exists; no further rounds, drafts, or fires are licensed under v0.4A/B/C.
