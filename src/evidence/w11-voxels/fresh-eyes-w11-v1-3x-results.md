# Fresh-eyes W11 v1 — 3x staff audit (2026-12-04, this session)
Premise: src/evidence/w11-voxels/w11-premise-v1.md (2000B). Results: scratch/w11-full-fix2-results.json promoted to src/evidence/w11-voxels/w11-full-fix2-results.json (Observed, kernel 149517333, 21/23 PASS).
Method: 1x page_eval Promise.all, 3x root.generateText stateless, sealed premises, disjoint roles (math / implementation / alternative). Observed (this session), ~34s.

## R1 MATH auditor (verbatim)
1. N=12 Thresholds: Catastrophic. Accuracy is ill-posed. At n=12, single sample toggles ~8.3%. O 0.417 vs A 0.667 is noise, not signal.
2. Pooled variance absent for evmean across arms without SE.
3. Baseline O (med 1.0) too small to anchor C (med 426).
4. Voxel scaling non-linear: 0.64->0.16->0.064 is 4x steps but evidence A->B +189, B->C +1.
5. Verdict: REJECTED. Hardest falsifier: acc shifts indistinguishable from sampling error at n=12.

## R2 IMPLEMENTATION auditor (verbatim)
1. Reviewability: assertions reviewable (object_model.py:549 voxelization, evidence_lm.py:206-209 averaging).
2. Voxel mechanism correctly invoked (num_vox 50 -> 400u, same-voxel averaging cited).
3. Invalidation risk: synthetic thresholds (owned deviation) + ill-posed acc (n=12); sign flip suggests polarity/subtraction bug.
Verdict: IMPLEMENTATION VERIFIED; STATISTICAL VALIDITY REJECTED. Hardest test: 399u vs 401u cluster at same centroid; both collapse to 1 node => boundary leak / max_size ignored.

## R3 ALTERNATIVE-EXPLANATION (verbatim)
1. Rival: Kernel aliasing / quantization noise — sign flip + census from floating underflow / grid-sampling aliasing at 400u; A/B/C positive = SNR recovery past Nyquist.
2. Killer: sub-pixel shift / phase sweep 0.1-0.5u; voxel-lump => stable 1-node, aliasing => oscillation/staircase.
3. Design status NOT CONTAINED (no phase-shift analysis).
Verdict: UNPROVEN — consistent with sampling artifacts.

## Adjudication (owner, this session)
- MATH-1 ACCEPT (acc void already filed in CHATLOG W11 entry; reviewer restates owned caveat, not a kill — CONFIRMED claim never rested on acc). MATH-2 ACCEPT (per-exam evmean variance not filed; only evmean quoted — limitation accepted; next runs must file per-exam distribution + Wilson/Fisher where bars use rates). MATH-3 REJECT (reviewer error: O is collapse control, not scaling anchor; C nodes bar is absolute C>=50, not ratio to O). MATH-4 PARTIAL (saturation A->B +189, B->C +1 is expected diminishing returns once voxels < dot spacing: A 69 nodes still lumps ~4 dots/node, B 267 ~1.15/node, C 426 splits; file as saturation, not refutation). MATH verdict REJECTED-as-verdict REJECTED (targets acc, which is void by design).
- IMPL-1/2 ACCEPT (traceable path confirmed by second reader). IMPL-3 PARTIAL: synthetic-threshold limit ACCEPTED as scope bound (geometry preserved, affects dots not voxel math — mechanism stands, generalisation to real text still owed); polarity-bug hypothesis REJECTED (code identical across arms except grid params — isolation holds; sign flip directionally consistent with nodes restored, not subtraction error). Hardest test ACCEPTED — queue 399u-vs-401u boundary probe (cheap CPU, needs order).
- ALT ACCEPTED as relabel-with-teeth: aliasing/Nyquist IS quantization; rival's value is the phase-sweep prediction (stable vs oscillating). Phase-sweep NOT CONTAINED — ACCEPT, queue sub-voxel shift sweep (cheap CPU, needs order). Verdict UNPROVEN-as-stated PARTIAL: census pair (collapse + nodes) stands; interpretation label voxel-lump vs aliasing is terminology until phase-sweep decides. Mechanism functional+integrated under synthetic regime; real-text generalisation unproven (already filed).
- Round score: 0 halts stand; 4 adoptions (per-exam variance filing; boundary probe; phase sweep; saturation note) + 3 reviewer errors logged (MATH-3 anchor misread; MATH verdict targets void acc; IMPL polarity-bug ignores isolation).
- Countersign W6-W10 arc: W11 census mechanism (O 12/12 exactly 1 node live) is consistent with and explains W4 common-mode / W5 tol-dead / W8 teleport-dead / W9b content-independent -1/dot (all ran at O-scale voxel 400u). Countersign stands as explanation, not as re-ledger (W-series ledgers remain scratch-only prose + E0 chain regenerable per CHATLOG recipes).
- Next (needs order): boundary probe + phase sweep, each as licensed mini-prereg with frozen bars; no P0-N3 Big-Monty compute (port gameplan still uncountersigned for compute).
