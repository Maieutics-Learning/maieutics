# Stage 1.5 v0.7 normalized-spectral closeout — PASS (gate cleared, B11 selected) (2026-12-17)

**Verdict: PASS of the v0.7 calibration potency gate — B11P0@48 selected (winsNN 36/40 ≥ 34, winsRig 40/40).** This licenses drafting the confirmatory prereg only (filed same session: `stage1.5-v07-confirmatory-prereg-DRAFT.md`, uncountersigned/not fired). Bar unchanged throughout (calibration 34/40; confirmatory p<.01 AND ≥16/20). Seeds 1201–1240 spent as calibration; confirmatory 1001–1020 still untouched/unscored; nothing pushed.

Fire record: draft filed before runs (`stage1.5-mini-prereg-v0.7-DRAFT.md`); driver `stage1.5-v07-calibration-sweep.js` parse-checked (19066 chars, constructed only; two transcription defects in the donor block caught and fixed pre-run); two runs bit-identical hash `fcebf673`, ledger 111175 bytes, walls 1637/1544ms.

| Config | winsNN | mean dNN | dzNN | winsRig | Arm means nav/nb/rand |
|---|---|---|---|---|---|
| B1P0@48 (anchor) | 33/40 | +0.09567 | 0.848 | 40/40 | .8896/.7940/.7933 |
| B8P0@48 (normalized d=3) | 31/40 | +0.08208 | 0.673 | 40/40 | .8740/.7920/.7631 |
| B9P0@48 (B8+likelihood) | 29/40 | +0.07911 | 0.588 | 40/40 | .8699/.7908/.7628 |
| B10P0@48 (B8 consensus) | 30/40 | +0.09757 | 0.655 | 40/40 | .8663/.7688/.7573 |
| **B11P0@48 (normalized d=2)** | **36/40** | **+0.11523** | **1.120** | **40/40** | **.9288/.8135/.7825** |
| B12P0@48 (normalized d=5) | 23/40 | +0.04221 | 0.296 | 40/40 | .7763/.7341/.7078 |

Selection: B11 by frozen rule (score min(36,40)=36, unique max). Donor control for B11 (999 reps, filed in ledger): armControls nav 0.5776474036464089 / nb 0.5675934641124692 / rand 0.5717031778211282, defined 40/40 each arm. Confirmatory bands (central-95% bootstrap of 40-seed means, 9999 resamples, mulberry32(20491201+armIndex) extracted from Stage 1 driver): nav [0.5719657289961884, 0.5838241537814651], nb [0.5640563370346744, 0.5713995628924855], rand [0.5672344599432876, 0.5764989671516594] — frozen into the confirmatory draft.

Cautions carried forward (stated in the draft): B11 is the max of 6 configs on this block (winner's curse — true win rate likely <90%); this block was generally favourable (B1 anchor 33/40, its best block). Protection is unchanged bars on fresh confirmatory seeds 1001–1020. Embedding dimension is sharply non-monotone (d=2 ≫ d=3 > d=5), consistent with noise dimensions diluting the 3-cluster signal in k-means.
