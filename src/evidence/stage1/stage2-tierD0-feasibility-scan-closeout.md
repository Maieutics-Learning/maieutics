# Tier D0 — feasibility scan closeout (2026-12-22, REPORT-ONLY, pre-countersign)

Run: ×1 throwaway scan, seeds 58001–58040 SPENT (never claimable), ledger `stage2-tierD0-feasibility-scan.json`, canonical hash `a4e09372`, wall 603 ms. Driver `stage2-tierD0-driver.js` (65776 chars, parse PASS constructed-only before run). Battery R1 complete (`stage2tierD0-battery-adjudication.md`, 3/3 legs ACCEPT/FAITHFUL, 3 wording patches, 0 spec changes). Draft `stage2-tierD0-prereg-DRAFT.md` remains **UNCOUNTERSIGNED**. Claim seeds 59001–59040 unscored.

## Scan criteria (predeclared in draft) — BOTH FAIL

| Criterion | Bar | Measured | Verdict |
|---|---|---|---|
| Eligible | ≥37/40 | **35/40** (NOISE 14/14, CHANGE 13/13, WRONG 8/13) | FAIL |
| FULL-D0 ≥ TIERD2+2 | +2 | **+1** (35 vs 34; 1 rescue, 0 losses) | FAIL |

FULL-D0 35/40 (perfect on its 35 eligible), TIERD2 34, TIERB 34, TIERA 29, EF 27, INCORRECT 20, rig 18, route 35/35 eligible. Weighted traps chosen: **0/14 NOISE**. Eligible-episode ruler flips: **2/35** (1 NOISE rescue, 1 WRONG). Unconditioned flip prevalence over all visited distObs≤10 rooms: 33/1632 = 2.02%.

## Diagnosis

The semantic-similarity ruler barely flips plurality vs counts. Mechanism: same-cluster doors are semantically near (small d_sem → s≈1) and cross-cluster doors far (s≈0.4–0.6), so weighting *amplifies* the primary cluster's count advantage instead of contesting it. Consequences measured: crossFrac_w rarely reaches 0.5 (zero weighted NOISE traps in 14), and misPrimary_w rooms are scarcer than count-misPrimary rooms (WRONG supply 8/13 under weighted exhaust vs 11/13 count-based in Tier C v2 calib — weighted plurality agrees with primary more often). Descriptive stored vectors on eligible episodes: trav-ruler plurality agreed with count on 28/35 (7 flips), cost-ruler on 35/35 (0 flips — cost ruler as defined is inert here).

## Ruling (draft's predeclared return path)

Per the draft: scan FAIL → **draft returns to owner, bars unchanged. No ruler tuning was done** (changing the transform after seeing scan data would be selection on the scan block; a different ruler is a new version needing its own draft+battery+fresh seeds). Countersign is not recommended on this draft. Claim seeds 59001–59040 stay unscored.

Owner options (pick one; none pre-claimed):
1. **Dead-ruler verdict:** accept semantic-similarity weighting in this form as rejected (flips too rare to matter); park D0-semantic, keep vector storage idea for D-full design.
2. **New ruler draft (D0.1):** owner picks a different ruler definition *before* seeing new-seed data (e.g. traversal-count ruler — descriptively 7/35 presented-room flips here, or distance-weighted inverse) → fresh draft + battery + fresh scan block (60001+; 59001 block stays reserved for this stopped draft line). Choosing the ruler because it flipped more on *this* scan is winner's-curse selection and must be owned as such in the new draft if picked.
3. **Park Tier D0** and proceed to scale/harden Tier C or D-full design per owner sequence.

Bars never moved; Tier C v2.0 PASSes untouched; nothing pushed.
