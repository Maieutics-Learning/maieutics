# U71-WANT spec v1.1 (FROZEN, filed BEFORE code)

Countersign: owner "go ahead and run" on exact v1.1 (premise-u71-want-v1.1.md + u71-want-prereg-proposal-v1.1.md).
Delta from v1.0: S1 composites margin-matched only. S2/S3 verbatim (FEEL frozen, T27a-f verbatim).

## S1 queries v1.1 (frozen procedure, no per-seed tuning)
- 12 composites: base W4 + N(0,sd) seeds 9300+k. sd chosen in-run by pooled-gap calibration only: try sd in [0.02,0.05,0.10,0.20,0.40] in order, pick first with pooled mean gap in [0.08,0.12] AND pooled mean d0 > 0.05. Report sd + pooled gap + pooled d0. No per-seed adjustments.
- 12 clean unchanged (W[c] + N(0,0.005) seeds 9100+k). 12 sick unchanged (seeds 9200+k, hash_ok=False).
- Same RNG streams for retention + pre-distance shuffle control.

## S2/S3 (frozen v1.0)
- FEEL: GAP_MAX 0.15, BAND 0.05-0.20, ENT_MIN 1.5 (in module). isStruggle + shuffQ pre-distance.
- T27a-f verbatim. Bars verbatim: WANT-ASK iff comp ask shape-0 ≥9/12 + clean/sick silent + T27 green + false-want ≤1/12; else SILENT; BLOCKED on gate fail.

## Provenance
Module `want-v1.js` + query patch (seeds + sd calibration). NO Kaggle, NO PUSH without order + PAT.
