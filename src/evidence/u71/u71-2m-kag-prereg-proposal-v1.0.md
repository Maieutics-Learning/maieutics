# U71-2M-KAG prereg PROPOSAL v1.0 (NOT licensed — needs battery + re-close + fresh countersign)

Track: real tbp.monty on Kaggle, phased, spend-capped.
Base: repo zip verified (145,991,207 B, 1528 entries, tests/ + pyproject + run.py + benchmarks + env
confs) + FULL v1.1 closeout + pool quota FULL. No local code changes.

## Diagnosis
Our JS analog falsified its own displacement premise (gaps ≈0) — but that says nothing about Monty,
where displacement is real movement. The repo has never executed anywhere in this program. Unknowns:
does it install cleanly on a Kaggle kernel, do its unit tests pass without Habitat, and does any GPU
slice run inside budget? Each unknown is a separate phase with its own gate.

## Change (phased submits, each gated — spend caps licensed by countersign)
- **K0 free re-probe (0 quota):** kernels/list auth + quota snapshot filed. Must show GPU allowedS>0
  else HALT (no budget, no phases).
- **K1 CPU kernel (0 GPU, internet on):** clone repo @ filed commit (record SHA in ledger) + pip install
  (pyproject; log versions) + run repo unit tests that need no simulator (evidence_lm/graph/hierarchy
  test subset; exact pytest paths filed in kernel source). PASS = import ok + tests green. Install fail
  or no-simulator-tests-exist → HALT with log (K2 owed nothing).
- **K2 GPU slice (≤2 GPU-hours, T4):** smallest benchmark that exercises the sensorimotor loop
  (prefer ycb_10objs or a single-yaml evidence run; exact command filed in kernel source). PASS = run
  completes + metrics artifact returned. Habitat/YCB-download fail → HALT with log (partial artifacts
  still filed; no retry-spend beyond cap).
- **K3 copy-down ruling (no compute, pre-registered criterion):** COPY-LOWER iff a mechanism exercised
  in K1/K2 can be stated as local-harness code (inputs/outputs/rng/retention defined) AND a port
  proposal passes its own battery — i.e. the ruling writes the next prereg, it doesn't declare victory.
  FORCED-TO-USE otherwise (Kaggle stays the lane; reasons filed: GPU/sim/asset dependence).
- **Unit tests T15 (NEW, per-phase HALT):** T15a spend honesty (every submit logs quota before/after);
  T15b source filed (exact kernel bytes in ledger before submit); T15c cap respect (K2 cumulative
  GPU ≤2h, else HALT mid-phase); T15d no-local-verdict-move (Kaggle numbers never enter U71 ledgers).
  Fail = HALT.

## Design (per phase)
- One kernel per phase (K1, then K2 only if K1 PASS). Poll status → terminal; fetch log + artifacts;
  file everything (source, log, quota snapshots, artifacts manifest) under `src/evidence/u71/kag/`.
- Kernel sources prefer repo-native entry points (`run.py` + filed yaml/benchmark csv, pytest on
  `tests/`); no bespoke reimplementation inside kernels (that would test our code, not theirs).

## Outcomes (FIREWALL)
- Phase verdicts only (K0/K1/K2 PASS/HALT + K3 COPY-LOWER/FORCED-TO-USE). No TRAIN/GENERALIZES verdicts
  (different tasks; no frozen bars apply — Habitat/YCB numbers are repo benchmarks, reported as-is).
- Nothing here moves U71-1/B-COMB/FULL verdicts. Kaggle numbers live in their own ledger forever
  unless a future mapping prereg (with battery + countersign) explicitly bridges them.

## Provenance
New files: kernel sources + phase ledgers + K3 ruling + closeout under `src/evidence/u71/kag/`.
No local driver/neural/oracle edits. Nothing else.

Next (nothing licensed): KAG battery → countersign (covers K0–K2 caps + K3 ruling) → phased submits →
closeout → copy-down port prereg (if ruled) or Kaggle-lane standing order. NO submit until countersign.
