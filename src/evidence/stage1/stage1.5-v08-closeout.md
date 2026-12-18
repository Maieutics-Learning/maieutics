# Stage 1.5 v0.8 calibration — closeout (2026-12-17)

Owner order: "Approved of A" (diagnosis option A). Draft `stage1.5-mini-prereg-v0.8-DRAFT.md` filed before any v0.8 compute; sweep `stage1.5-v08-calibration-sweep.js` parse-checked constructed-only (20516 chars), then run twice on fresh seeds **2001–2040** — **bit-identical**, canonical hash `c3307583` (walls 2759/2841ms), ledger `stage1.5-v08-calibration-sweep.json`, sourceHash `abde4681`. Gate unchanged: 34/40 both contrasts. Rig R1 as frozen.

## Result: STOP (potency gate)

Ranked eligible (score = min(winsNN, winsRig), then meanNN, meanRig, grid order); all four configs eligible, rig perfect everywhere:

| Config | winsNN | winsRig | meanNN | dzNN | arm means nav/nb/rand |
|---|---|---|---|---|---|
| B13P0@48 (tau-regularized normalized d2) | **31/40** | 40/40 | +0.08565694685104397 | 0.7976689753528576 | .9112574163767656/.825600469525722/.7601392820045925 |
| B11P0@48 (anchor replication) | 30/40 | 40/40 | +0.07217343013349266 | 0.7300843020827369 | .9125615774930818/.8403881473595891/.7877938095586157 |
| B15P0@48 (normalized d2 consensus) | 29/40 | 40/40 | +0.07442727393784863 | 0.7466367510869514 | .9116146271565964/.8371873532187479/.7799519621972747 |
| B14P0@48 (normalized d2 visited+frontier) | 21/40 | 40/40 | +0.022583706123217282 | 0.22614255489616963 | .9291261618463361/.9065424558231185/.8699107843628914 |

Selected (top-ranked) B13 winsNN 31 < 34 → **STOP per draft §4/§5**. No confirmatory draft; donor control not computed (null in ledger, per stop rule); confirmatory seeds 3001–3020 remain unscored. Bar never moved.

## Reading

- Tau-regularization (B13) is the best config on this block but only marginally above the B11 anchor same-block (+1 win, dz +0.068, meanNN +0.0135) — well within block noise; not a consistency breakthrough.
- Consensus d2 (B15) ≈ anchor (29 vs 30). Full-observed-graph scope (B14) hurts badly even with normalized geometry (21/40, dz 0.226) — consistent with v0.3's B0 lesson: frontier nodes in the embedding dilute the visited structure.
- Same-block anchor check: B11 won 30/40 here vs 36/40 on its selection block — block-to-block swing of ±15% win rate is the norm for this instrument family. All spectral variants cluster at 29–31/40 (dz 0.73–0.80) on this block; none approaches the 85% consistency the frozen confirmatory bar needs.
- Rig R1 remains perfect (40/40 all configs): the instrument detects evidence manipulations flawlessly; the nav-vs-nb evidence-quality difference through any tested builder remains ~75% consistent.

## Status / next decision

Stage 1.5 rests at: v0.3 VALIDITY FAIL + v0.7-confirmatory VALIDITY FAIL + calibration STOPs v0.4A/B/C, v0.5, v0.6, v0.8. Per draft §5 and diagnosis options: next owner decision is **park (E)** or **explorer redesign (C)** — a frontier-directed explorer under its own system-claim prereg (changes the mechanism half, not just the builder). Any builder retry would need a genuinely new mechanism, not another spectral variant, plus fresh seeds + countersign. Stage 1 PASS (`ed548662`) untouched; nothing pushed.
