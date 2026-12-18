# Stage 1.5 BONUS 1 — explorer head-to-head tournament (DRAFT, REPORT-ONLY) (2026-12-18)

Status: DRAFT filed **before** any bonus compute. Owner order 2026-12-18: "Go ahead and lets do this as 1.5 bonus." This is a **bonus experiment** in the Stage 1 bonus-pilot sense: exploratory, NOT gated, licenses no PASS/FAIL claim and does not reopen any frozen verdict (Stage 1.5 PASS v0.9 `3068a86d`, v0.3 `c308fda1` and B11-confirmatory `96c00fde` FAILs, and all calibration STOPs stand exactly as recorded).

Question (owner's, from the post-PASS discussion): the explorer affects the builder — so line the explorers up against the builder(s) and see which is best, and whether the ranking is a property of the explorer or of the explorer×builder pairing.

## Frozen design

- Bench/graph/helpers verbatim as main track: graph `068a7f88`, T*=48, P0 own-frontier probing, plurality frontier, sourceHash `abde4681` components from `stage1-driver-v4.0.js`; builders `buildModelFor` from `stage1.5-v09-calibration-sweep.js`.
- Explorers (mouse-side information only, frozen definitions): **nav** (Stage-1 least-visited, salt 1), **wfA** (BFS-to-frontier, salt 11), **wfB** (deepest-frontier, salt 12) — definitions as v0.9 draft §2 / v4.0 `runArm`. Comparators computed once per seed: nb salt 2, rand salt 3.
- Builders: **B13** (tau-regularized normalized d=2, the winning builder) and **B11** (normalized d=2, the v0.7 builder) — tests whether the explorer ranking survives a builder change.
- Grid (6 configs, order frozen): `wfB-B13P0@48` · `wfA-B13P0@48` · `nav-B13P0@48` · `wfB-B11P0@48` · `wfA-B11P0@48` · `nav-B11P0@48`. Contrast NN = explorer-arm vs nb accuracy through the same builder; rig R1 per builder (99 reps `shuffleRooms(940000+1009b+13i+1)`).
- Fresh seeds **5001–5040** (never scored; spent blocks to date: 7–26, 401–420, 601–640, 701–740, 801–840, 901–940, 1001–1020, 1101–1140, 1201–1240, 2001–2040, 3001–3020, 4001–4040).

## Reporting rules (frozen)

Report-only ranking: per config winsNN/40, meanNN, dzNN, winsRig, arm means, degenerate counts, per-seed rows; ranked by winsNN then meanNN. **No potency gate is applied and no config is declared proven by this round** — a tournament winner is a selected maximum (winner's-curse caution, the B11 lesson); any claim would require a fresh frozen confirmatory on unscored seeds under a new order. Two runs must be bit-identical (canonical hash in ledger). Sweep parse-checked constructed-only before running.

Deliverables: sweep script, ledger, closeout note with ranking + reading, RESULTS_INDEX row, and a Bonus 1 sub-box inside the Stage 1.5 box in index.html (Stage 1 bonus-pilot format).
