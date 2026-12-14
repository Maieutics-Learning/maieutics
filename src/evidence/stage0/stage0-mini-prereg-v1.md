# Stage 0 mini-prereg v1 (PROPOSED 2026-12-13 — countersigned per user order this date)

Bound to: checklist `index.html` v2.3 + gameplan-v1.2 (TEST) + v2.5 synthesis (seats/barrier).
Countersign: user order 2026-12-13 ("Consider stage zero countersigned"). Version-bound: any
checklist/prereg text change needs a fresh countersign. No wave inherits approval.

## Claim
A minimal bare-loop TD learner on a 2-state MDP shows a non-zero policy update over
1000 steps that a shuffled-action baseline does not (learning, not noise).

## Design
- Env: 2-state MDP, 2 actions, fixed transition/reward matrix (written in the driver header,
  frozen before firing; no edits after fire).
- Learner: tabular TD policy update, bare loop (plain JS, no helpers, no nets), fixed
  lr + fixed epsilon schedule (values frozen in driver).
- n: 1000 steps per seed, 20 seeds (7..26). Primary statistic: mean per-seed policy-update
  norm (L1 change in action preferences, steps 1..1000).
- Controls:
  - Shuffle: same reward sequence, actions permuted (destroys action→reward contingency;
    must show ~zero update). One-sided permutation test, bar p < .01.
  - Twin: zero-LR instrument control (proves the meter reads learning, not drift).
- Bars (all must pass):
  1. TD mean update norm > 0, p < .01 vs shuffled distribution.
  2. Shuffled mean ≈ 0 (95% CI covers 0; documented, not eyeballed).
  3. Zero-LR control flat (update norm exactly 0).
  4. Determinism: re-run seed 7 reproduces bit-identically (ledger hash match).
- Fail rule: any bar fails → program stays measurement-only (instruments kept, stack retired).
  No downstream spend (P1+ waits).

## Fire template (exact; filled at fire order, not before)
- Driver: `src/evidence/stage0/stage0-driver-v1.js` (to be written; frozen at fire).
- Run: `execute_js({js: <driver body>, timeoutMs: 120000})`, seeds 7..26, in-driver RNG only.
- Ledger: `src/evidence/stage0/stage0-wave1.json` (per-seed rows + summary + hashes) +
  `src/evidence/stage0/stage0-closeout.md` (verdict per bar).
- Log everything: driver version, env matrix, lr/epsilon, per-step norms (seed 7 full trace,
  others summary), wall time, git commit of code at fire.

## Status
PROPOSED + countersigned. NOT FIRED — awaiting explicit fire order. Writing the driver and
firing both wait for that order (no compute on uncountersigned text is satisfied; no compute
without fire order is the remaining gate).
