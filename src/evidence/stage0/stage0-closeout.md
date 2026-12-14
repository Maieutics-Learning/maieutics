# Stage 0 wave 1 closeout — VERDICT: FAIL (3/4 bars; bar b2 fails by control-design flaw)

Driver: `stage0-driver-v1.js` (frozen, unfired-edited: none). Ledger: `stage0-wave1.json`
(60 rows: 20 seeds × td/shuf/zerolr; seed-7 full 1000-step trace). Wall 81 ms. Determinism
rerun seed-7 bit-identical (hash 338948a2 = 338948a2).

## Bars (prereg v1)
- b1 TD vs shuffled p<.01: PASS (perm p=0.0001; TD mean 1.145607, shuf 0.932392; TD wins 20/20 seeds).
- b2 shuffled 95% CI covers 0: FAIL ([0.925429, 0.939355] — nowhere near 0).
- b3 zero-LR exactly 0: PASS (20/20 flat).
- b4 seed-7 bit-identical: PASS.

## Diagnosis (the failure is the control, not the learner)
Q-learning is off-policy: it converges to the true Q-values under ANY sufficiently
exploratory behavior policy, including uniform-random actions. So the "shuf" arm (random
actions, real env rewards) learns nearly the same Q as the TD arm — its correct-direction
margins average 2.02 vs TD's 2.62, same sign every seed. Randomizing the BEHAVIOR does not
destroy the action→reward CONTINGENCY in the updates; it only changes visitation. The prereg
v1 control therefore cannot read ~zero by construction, and b1's "win" is a visitation
effect, not proof of contingency learning. Honest verdict: the wave does not test what it
claims. Stage 0 stays measurement-only; P1+ waits; no stack retired (instruments kept).

## Proposed v2 fix (needs fresh mini-prereg + countersign + fire order — NOT fired here)
Replace the behavior-randomizing control with a reward-shuffle control: replay the arm's own
action/state sequence but with the reward stream permuted (contingency destroyed, marginals
kept). Then both actions converge to the same value, prefs stay uniform, stat → ~0, and b2
becomes a real null. Keep everything else (env, hyper, n, bars b1/b3/b4). Optionally promote
the signed correct-direction margin (already logged: TD 2.62 vs shuf 2.02) to co-primary.

## Numbers sacred
tdMean 1.145607, shufMean 0.932392, permP 0.0001, shufCI [0.925429, 0.939355],
zeroLRflat true, rerun identical true, rows 60, wallMs 81.
