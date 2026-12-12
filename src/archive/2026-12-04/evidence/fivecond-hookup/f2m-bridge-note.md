# F2M bridge (seed-isolation on real-dot substrate): SEED-SAFE — Amendment C premise VERIFIED

Kernel: `/code/maieuticsai/fivecond-f2m-bridge-verify` (CPU, title-pattern `fivecond f2m bridge verify`,
source `scratch/kaggle-f2m-bridge.py`). COMPLETE, 11/11 checks PASS, results.json 637 B.

## Design (filed pre-run in scratch/kaggle-f2m-bridge.py header + f2m-prereg-v1.3.md Amendment C)
- W12 embedded real-dot trials as substrate (chess PGN + wiki body bytes, W12 windowing).
- Per seed: 12 learns (chess es100–105 + wiki es200–205) + 6 infers (chess es108–110 + wiki es210–212).
- Seeds 5101 AND 5102 (5102 = the synthetic-regime poison seed). Grid 32/200, sparse-nulled readout (W12 regime).
- Bar: completion-not-crash (roster counts + infer counts); no discrimination claims.

## MEASURED (byte-exact from session output results.json)
- clone / checkout / editable / monty_import: ok
- dataset_load: ok, trials=84 (chess=31 wiki=40 novel=9 clean=4)
- bridge_train: 12, bridge_probe: 6
- bridge_roster_5101: 12/12, bridge_infer_5101: 6/6
- bridge_roster_5102: 12/12, bridge_infer_5102: 6/6

## Verdict: SEED-SAFE-ON-REALDOT
Seed 5102 learns (12/12 roster) and infers (6/6) cleanly on the real-dot × quantized-pipeline
regime. The poison is the synthetic-LCG × pipeline COMBINATION (necessary but not sufficient),
not the seed. Amendment C ratified by measurement. Authorizes the single licensed Stage-1C run
(real-dot-diets, learn seeds 5101+ai which include 5102 on the M2 arm).

## Provenance / record-gap honesty
- A prior session reportedly ran bridge kernel 149563997 (COMPLETE, both seeds pass), but no
  results file, CHATLOG row, or RESULTS_INDEX row for it survived in the workspace — that claim
  is UNVERIFIED and this measurement REPLACES it (it does not confirm it).
- This kernel is a fresh session re-run of the filed bridge source (no tuning knobs exist in it;
  not seed shopping — the design is fixed learn/infer counts on fixed seeds).
- Superseded duplicate: `/code/maieuticsai/fivecond-f2m-bridge-verify-v2` (kernelId 149565923,
  same source submitted during a tool-timeout incident; its output listing was empty at check;
  not used for any claim).
