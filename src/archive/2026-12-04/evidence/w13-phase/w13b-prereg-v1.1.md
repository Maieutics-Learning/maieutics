# W13b mini-prereg v1.1 (single-review adoption: step sizes follow R3; finer than 0.1u out of scope — design otherwise unchanged from v1.0) — sub-voxel phase sweep (R12 ALT adoption)

License: user order "resume authorizing everything" 2026-12-04, executing the R12 ALT-adoption queued in CHATLOG 2026-12-04 ("queue sub-voxel shift sweep (cheap CPU, needs order)"). Any deviation = new version + new order. No compute on anything not in this file. No P0–N3 Big-Monty compute (gameplan-only).

## Question
R3's killer (fresh-eyes-w11-v1-3x-results.md): "sub-pixel shift / phase sweep 0.1-0.5u; voxel-lump => stable 1-node, aliasing => oscillation/staircase." Is the collapse robust to sub-voxel grid phase (lump) or does it oscillate with phase (aliasing/quantization artifact)? Design status was NOT CONTAINED — this run contains it.

## Design (translation-only delta on frozen W11/W12 stack)
- Same synthetic dots + 12 exemplars (seed 8400) + 12 tests (8500/8600) as W11. Filing via _n4d_learn; census via graph_memory.get_num_nodes_in_graph.
- Two scales × five phases. Scales: O (vox 400u, mgs=20000/nv=50) as NULL CONTROL; A (vox 0.64u, mgs=32/nv=50) as test scale. Phases: translate the dot field (equivalently grid origin) by [0, 0.1, 0.25, 0.4, 0.5]u along x. Only translation changes within a scale (isolation = translation-only).
- E0 gates: imports ok, 12/12 learns per phase, roster green, infer completes.

## Frozen bars (descriptive; no discrimination claims)
1. Plumbing per phase: learns + roster + infer complete — any phase VOID = diagnose, no verdict.
2. Null control: O-scale census==1 at ALL five phases. If O oscillates → file CONTROL-FAIL (diagnose mapping, mechanism reading suspended for this run).
3. Test: A-scale census variance across phases. Variance==0 → file LUMP-CONSISTENT. Oscillation/staircase with phase → file ALIASING-CONFIRMED (relabel: voxel-lump vs aliasing is terminology; the W11/W12 census pair stands either way per R12 adjudication).
4. Evidence margins per phase recorded (descriptive; per-exam distributions filed per MATH-2 adoption). Step sizes follow R3 exactly (0.1–0.5u ≈ 1/6–4/5 of the A-voxel 0.64u); granularity finer than 0.1u is out of scope for this run (filed limitation).

## Verdict rule
PASS = plumbing green all 10 cells + null control holds + lump/aliasing label assigned with per-phase census table attached. Interpretation beyond the label = out of scope.

## Cost
CPU only, 0 GPU (~W11-full × 10 cells in one kernel, est. <30 min). One Kaggle kernel, per-submit order still required before firing.
