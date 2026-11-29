# U71-2M-FULL prereg PROPOSAL v1.1 (NOT licensed — needs battery + re-close + fresh countersign)

Track: FULL wave (frozen v1.0 stub, U71 archives + unfamiliar).
Base: v1.0 EXACT (stub + mapping + envcheck, smoke values 0.8133/0.6633). Freeze v1.0 bars/power.
F16 unfamiliar precedent (dwell-12, seeds 2000+s, hash-proof read-only extras).

## Diagnosis
F2 smoke shows graphs build, vote converges, motor triggers — but n=2 with no bars, no shuffle control,
no unfamiliar. Three open risks: (a) ctxAcc could be node-memorization (shuffle control decides);
(b) unfamiliar timing could collapse it (F16 collapsed both GRU arms); (c) calibration/delay/FA unknown.

## Change (eval-only; stub frozen, no training)
- **Evals per seed s in 0..19 (120 total):** train-clean + train-shuffled + held-clean (s+20) + held-shuffled
  + unfam-clean (2000+s dwell-12) + unfam-shuffled. Shuffle = trial-order permutation mulberry32(73000+s),
  displacement chain recomputed on shuffled order (T14d). Graphs build online per eval (single pass,
  predict-then-update, true labels for graph build — supervised-analog disclosed, same as F2).
- **Unfamiliar oracle (20 rows):** u71RunSeed(u71Archive(2000+s,{dwell:12}),{dwell:12}). Never mixed
  with wave rows; ceiling qualifier same rule as F13 (shift >+0.003 noted, no qualifier).
- **Metrics per eval:** ctxAcc (+agreeRate, motorRate descriptive) + ECE/delay/FA from winner-share
  confidence w/(e0+e1) per trial (disclosed definition; delay = first w>=0.75 per switch-block, grace 10,
  window dwell; FA = (1−w)>=0.75 outside grace). Probe: N/A by construction (counting graphs have no
  latent probe head — disclosed, same class as F-linker "linker has no probe").
- **Unit tests T14 (NEW, pre-smoke HALT):** T14a unfam oracle exists (20 rows, hashes, T=300);
  T14b stub frozen (s0/s20 re-run == filed 0.8133/0.6633 exactly, else HALT — F10 replication precedent);
  T14c retention (traces length == archive length, graphs+hashes filed every eval);
  T14d shuffle validity (permutation check + displacement recomputed on shuffled order).
  Fail = HALT. T13a-d retained.
- Out of scope: Kaggle real-repo execution (separate order, spends quota); stub edits (any edit = HALT +
  new version); probe invention (no fabricated probe head to satisfy the bar).

## Design (eval)
- Pre-smoke: T13a-d + T14a-d + 2-eval determinism double. Then wave 120 evals + 20-row oracle.
- HALT table: any T13/T14 fail → HALT; non-finite → INVALID row; retention/hash absent → BROKEN.
  Else runs to completion, graded by locked verdicts.

## Outcomes (FIREWALL: absolute bars only)
- Primary TRAIN: ctx>=0.85 AND gap>=0.05 (train-clean minus train-shuffled, pooled) AND ECE<=0.12
  AND delay-med<=4 AND FA<=2.0 → TRAIN-FIXED; else TRAIN-PERSISTS. (Probe exempt by construction, disclosed.)
- Primary HELDOUT: same triple on held-clean/held-shuffled → HELDOUT-GENERALIZES; else HELDOUT-DEGRADES.
- Unfamiliar readout: same triple on unfam-clean/unfam-shuffled, graded vs same bars, verdict
  UNFAM-GENERALIZES / UNFAM-DEGRADES (descriptive companion to heldout; never upgrades train/heldout).
- Interaction DESCRIPTIVE: clean-vs-shuffled gap size (displacement dependence); agreeRate/motorRate;
  F16-unfamiliar comparison (GRU A0/B vs graph loop, numbers side by side, no cross-harness verdict).

## Provenance
New file: wave runner (eval-only calls into frozen stub + oracle; T14 block). Stub/mapping/envcheck
untouched. Nothing else.

Next (nothing licensed): v1.1 battery → countersign → execute → closeout → Kaggle path (separate order).
NO compute until countersign on exact frozen version.
