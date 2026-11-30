# U71-INSPECTOR spec v1.0 (FROZEN, filed BEFORE code)

Countersign: owner "log everything, then countersigning both. Write/build the inspector first, then the want" on exact v1.0 (premise-u71-inspector-v1.0.md + u71-inspector-prereg-proposal-v1.0.md).
S1 files (this spec) predate inspector source. Code may not predate S1 (T26b-receipt).

## S0 frozen (HALT)
- Base artifacts read-only: W6 (6x12) from `kag/mouth-t-weights-v3.json`, sep 0.585492437115307, commit 2d8d77e7, Q-COMP labels [4x12] margins ~0.0944 filed (WISH-Q closeout), WISH-D graves.
- Local CPU only. No Kaggle, 0 GPU. No training, no gradients. No Big Monty code in tree.
- Honest scope: v1.0 uses grave-shaped synthetic queries derived from filed W6 + filed Q-COMP shapes (NOT full GraphObjectModel pipeline). Proves trace + intervention causality on grave shapes. Full pipeline hookup is follow-up (own prereg).

## S1 graves (3, frozen seeds)
- G-A mixture→novel shape (12 queries): query = W4 + N(0,0.01) seeded 9000+k (mimics filed collapse: composite lands on W4, labels all 4, margins ~0.09). True need = {0,1}.
- G-B locus {1,4} shape (12 queries): same 12 as G-A, locus readout = single + top duo; correct iff duo-set=={0,1} AND single==4 (filed WISH-D rule). By construction single==4 but duo misses {0,1} (nearest duo involves 4).
- G-C sick-repels shape (12 queries): sick query = filed TWINS rule shape (hash mismatch → abstain), clean query = W[c]+noise labels [0,0,1,1,2,2,3,3,4,4,5,5]. Sick must abstain, clean must label.
- Clean control (12): W[c] + N(0,0.005) seeds 9100+c, must stay 12/12 through all interventions.

## S2 trace + view + ops (ids only, no English in loop)
- Trace per query per step: step, pose_id, displacement_id, evidence[8] (dists to 8 = 6 prototypes + 2 pair-means), gain, far_gate, top2 ids, margin, entropy, argmax id, health L (bins 0.5/0.95 SCALE 0.585492437115307, sentinel -1 baseline).
- Graph view data: query point + 8 prototypes + pair-means, same 12-space, ids only. JSON receipt after, never input.
- 4 ops (same RNG stream): do(shuffle) permutes evidence order; do(zero-evidence) zeros query; do(cut-edge) removes prototype 4 from candidate set; do(force-duo) forces duo output. Each logs hook line `LOOP-WROTE step=<n> q=<id>` proving loop wrote the row.
- Sensor channel: disagreement / entropy / margin over steps, reported per grave.

## S3 gates T26a-d (HALT)
- T26a loop-wrote-it (hook log lines == trace rows, renderer never writes; grep renderer imports loop = NONE).
- T26b no-English-in-loop (grep loop sources for sphere/sick/clean/mixture/novel/JSON keys = NONE, ids/vectors only; this spec is the only English).
- T26c determinism (same seed → bit-identical trace + view coords, 50 repeats, max diff 0.0).
- T26d intervention-causality (each of 4 do() flips ≥1 filed-grave label AND clean control stays 12/12; proves buttons steer loop not renderer). Fail = HALT.
- Bars (absolute, filed here): INSPECTOR-OPEN iff trace live on all 3 graves + T26 all green + clean 12/12 intact; else BLOCKED. Descriptives: rows/query, flip rates, sensor curves.

## Provenance
New files: this spec + inspector module + T26 receipts + local ledger + analysis + closeout under `src/evidence/u71/`. No stub weights transfer (W6 read-only). No Kaggle.
Next: build module → local run → verdict → closeout. NO Kaggle, NO PUSH without order + PAT.
