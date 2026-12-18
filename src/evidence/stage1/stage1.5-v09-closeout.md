# Stage 1.5 v0.9 calibration — closeout (2026-12-17)

Owner order: "Approved as drafted" (v0.9 draft approved untrimmed). Draft `stage1.5-mini-prereg-v0.9-DRAFT.md` filed before any v0.9 compute; sweep `stage1.5-v09-calibration-sweep.js` (25410 chars) parse-checked constructed-only, then run on fresh seeds **4001–4040** — **bit-identical ×2**, canonical hash `9b767c47` (walls 7212/7265ms; full ledgers byte-identical, filed `stage1.5-v09-calibration-sweep.json`), adjHash `068a7f88`, sourceHash `abde4681`. Gate unchanged: 34/40 both contrasts. Rig R1 as frozen.

## Result: GATE PASS

Ranked eligible (score = min(winsNN, winsRig), then meanNN, meanRig, grid order); all three configs eligible, rig perfect everywhere, 0 degenerate seeds:

| Config | winsNN | winsRig | meanNN | dzNN | arm means explorer/nb/rand |
|---|---|---|---|---|---|
| wfB-B13P0@48 (deepest-frontier explorer + tau-reg normalized d2) | **38/40** | 40/40 | +0.14576016278540946 | 1.7836977602662942 | .9423902430048315/.7966300802194223/.7394124015310639 |
| wfA-B13P0@48 (BFS-to-frontier explorer + B13) | 36/40 | 40/40 | +0.15650180076998854 | 1.367510151618127 | .9531318809894105/.7966300802194223/.7394124015310639 |
| nav-B13P0@48 (Stage-1 nav anchor + B13) | 28/40 | 40/40 | +0.08763811116943064 | 0.6057749563756853 | .8842681913888526/.7966300802194223/.7394124015310639 |

Selected by frozen rule: **wfB-B13P0@48** (winsNN 38 ≥ 34, winsRig 40 ≥ 34 → PASS). Losing seeds: wfB 4024 (−0.042), 4028 (−0.012); wfA 4006, 4021, 4025, 4032; nav anchor 12 losses incl. 4006 (−0.210), 4017 (−0.239). No degenerate seeds in any arm — the named saturation risk did not materialise on this block (wf distinct mean 41.05/41.08 rooms, min 38, vs nav 38.17, nb 28.45, rand 22.70).

## Reading

- The explorer lever is real on this block: both frontier explorers clear the gate the nav anchor misses by 6 (28/40, dz 0.606 — in line with its historical fresh-block level, so the block is not simply easy). Same-block gains over anchor: wfB +10 wins, wfA +8 wins. Explorer accuracy .942/.953 vs nav .884 through the identical B13 builder.
- Selection note: wfA has the larger mean effect (+0.15650 vs +0.14576) but wfB wins more seeds (38 vs 36); the frozen score (min wins, then meanNN) selects wfB. Both clear 34/40, so the gate verdict does not hinge on the tie-break.
- Winner's curse caution applies as always (selection over 3 configs on this block; B11's 36/40 → 15/20 precedent). The frozen confirmatory bars on fresh seeds 3001–3020 remain the protection. Donor controls for the selected config computed (999 reps, all arms defined 40/40); predictive mean-of-20 bands frozen in the confirmatory draft: wfB [0.5766083523389043, 0.5924312992852807], nb [0.5623326496319183, 0.5750117529709965], rand [0.5524534912317123, 0.570435135096697] (bootstrap: mean-of-20 resamples with replacement from the 40 seed controls in the ledger's `donorControlSelected`, mulberry32(20261217), 9999 reps, central-95% order statistics).

## Status / next step

Stage 1.5 rests at: v0.3 VALIDITY FAIL + v0.7-confirmatory VALIDITY FAIL + STOPs v0.4A/B/C, v0.5, v0.6, v0.8 + **v0.9 GATE PASS** (`9b767c47`). Confirmatory draft filed (`stage1.5-v09-confirmatory-prereg-DRAFT.md`, seeds 3001–3020, bars unchanged) — UNCOUNTERSIGNED/NOT FIRED. Chain: battery → owner countersign (§7 election required) → driver parse-check (constructed-only, NOT run) → separate fire order. Claim if PASS: frontier-directed explorer (wfB) + B13 builder — a new system claim, not the v0.3/v07conf nav claim. Stage 1 PASS (`ed548662`) untouched; nothing pushed.
