# Stage 1.5 fused-builder v1.0 — CALIBRATION GATE PASS closeout (2026-12-20)

Calibration prereg `stage1.5-fused-builder-calibration-prereg-v1.0-DRAFT.md`, countersigned 2026-12-20 (owner word "countersigned"; pool election "waive" executed — see `stage1.5-fusedv10-countersign.md` addenda). Battery complete pre-countersign, 0 spec changes (`stage1.5-fusedv10-battery-adjudication.md`). Fired on owner's separate fire order ("fire"), 2026-12-20.

## Run

Sweep `stage1.5-fusedv10-calibration-sweep.js` (40065 chars, parse-checked constructed-only before firing), fresh seeds **10001–10040**, T*=48, P0 probing, graph G (`068a7f88`), two runs **bit-identical**, canonical hash **`26332a95`** (walls 2393/2635 ms), ledger `stage1.5-fusedv10-calibration.json`.

## Result — GATE PASS (bar unchanged)

Candidate **wfA-BVOTE**: eligible (0 degenerate seeds both contrasts — 0 degenerate in every arm), **winsNN 34/40** (mean diff +0.11449715458309861, sd 0.10045612488575918, **dz 1.1397727586377355**), **winsRig 40/40** (mean +0.25883215078962124, dz 2.911841346412086). Gate requires winsNN ≥ 34 AND winsRig ≥ 34 → **PASS**, with winsNN exactly at the bar.

Arm frontier means: wfA-BVOTE 0.944771; wfA-B13 anchor 0.938669; nb-BVOTE 0.830274; rand-BVOTE 0.782189. Distinct means: wfA 40.575, nb 28.575, rand 23.825.

Descriptive anchor contrast (report-only, ungated): wfA-BVOTE vs wfA-B13 paired **19-4-17**, mean diff +0.006101594346875644 @48 steps — much smaller than Bonus 5's @36 estimate (+0.0146 for wfA): at 48 steps the wfA book is larger and the builder effect shrinks. The claim tested here is the configuration (wfA+vote vs nb through the same vote), not vote>B13 — component attribution stays descriptive by the frozen label.

## Reading

- The sign count sits **exactly** on the bar (34/40) while effect sizes are large (dzNN 1.14, mean diff +0.114). The gate binds on consistency, as in every 1.5 round; there is no margin to spend. This is precisely what the fresh-seed confirmatory exists to adjudicate — winner's-curse caution from the bonuses (candidate pre-selected on exploratory blocks) remains on record and is priced by the confirmatory bar, unchanged.
- Rig is unambiguous (40/40, dzRig 2.91): the fused builder's labels carry real correspondence signal through nb-BVOTE.
- Donor controls (E3, 999 reps, all 40 seeds defined): wfA armControl 0.5779213465548196 (support 0.9504), nb 0.5701851019791813 (0.7967), rand 0.5527852002174268 (0.7137) — filed in the ledger for band-setting in the confirmatory draft.

## Next

Confirmatory draft filed same day (`stage1.5-fusedv10-confirmatory-prereg-DRAFT.md`, UNCOUNTERSIGNED/NOT FIRED): candidate frozen verbatim, predictive mean-of-20 donor bands from these calibration controls, fresh seeds **11001–11020**, bars p<.01 AND ≥16/20 unchanged. Chain ahead: battery → countersign (+ pool election) → driver parse-check (constructed-only, NOT run) → separate fire order. Seeds 11001–11020 unscored.
