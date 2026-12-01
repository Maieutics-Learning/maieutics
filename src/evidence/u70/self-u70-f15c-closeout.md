# U70-F15c closeout (2026-11-30) — verdicts F15C-TRAIN-REGRESSED + F15C-HELDOUT-DEGRADES (thinning confirmed)

Cover: blanket countersign 2026-11-30 (all paths, one at a time, battery waived, version-bound prereg v1.0 checked; runtime epochs:25 used instead of code edit — science-identical, deviation logged). Prereg: `u70-f15-25epoch-prereg-v1.0.md`. No push.

## Run record
- Driver: `u70-neural.js` default single-road branch (F4, init 90000+s, Adam FLAT 3e-4, BPTT-50, clip 1.0) with runtime `epochs:25` (vs 200), `f14:true` gates + `heldout:true`. No driver edit (runtime opt = code epoch bound, fewer bytes changed; deviation from prereg T9e code-edit plan, logged).
- Gates pre-smoke PASS (F11 T1-T4 + F12 E1-E4 + F14 T7/T8/T8b). Smoke s0 filed (`d-u70-neural-f15c-smoke.json`), no tweaks.
- Wave 40 rows (20 train + 20 heldout s+20), 0 invalid. Filed `d-u70-neural-f15c-wave1.json`. Step-count: 25 optimizer / 150 chunk per seed (25x6; asserted from epochs opt + U70N_T/U70N_WIN=6, epLoss empty by branch convention — deviation logged).

## Numbers (F14-exact eval, TRUE metric)
- TRAIN single-road 25 epochs: probe 0.5748 (4/20) FAIL / gap -0.0770 (4/20) FAIL.
- HELDOUT s+20: probe 0.5713 (5/20) / gap -0.1762 (1/20) / ctx 0.5798 (1/20) — all FAIL.
- Comparisons (descriptive): vs F14-train 0.7183 (dProbe ≈ -0.143); vs F15 pool-mean 0.6288 (dProbe ≈ -0.054 — single-road 25 epochs WORSE than 8-road 25 exposures/road).

## Verdicts (locked v1.0 bars)
- TRAIN: F15C-TRAIN-REGRESSED (probe fail).
- HELDOUT: F15C-HELDOUT-DEGRADES.

## Reading (locked discriminator)
25 exposures single-road do NOT preserve the read (0.575 vs 0.718 F14, vs 0.629 F15 pool-mean). Thinning (under-exposure per road) is SUFFICIENT to explain F15's pool-mean miss — no diversity/interleaving damage needs to be invoked for the TRAIN miss. F15 reads as WITH-THINNING confirmed by exposure match, not refuted. Next rivals now BEHIND thinning confirmation: block-vs-interleave (schedule effect at matched 25 exposures) and shuffled-order remain queued but downgraded — any future diversity claim must beat the 25-epoch single-road baseline (0.575), not the 200-epoch F14 baseline (0.718).

Ledgers: `d-u70-neural-f15c-smoke.json` + `d-u70-neural-f15c-wave1.json` + stats `scratch/logs/f15c-stats.json` + `scratch/logs/f15c-verdict-stats.json`. Next (blanket order, one at a time): U69b 2x2 formal freeze → execution (floor-clearing base first), v1.4, grounding probe, H1/U65-68/F2/F3. NO PUSH without order + PAT.
