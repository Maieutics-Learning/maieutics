# Stage 0 mini-prereg v2 (PROPOSED 2026-12-14 — NOT countersigned, NOT fired)

Supersedes: `stage0-mini-prereg-v1.md` (fired as wave 1 → FAIL 3/4; closeout
`stage0-closeout.md`). Bound to: checklist `index.html` v2.3. License: user Stage-0
countersign 2026-12-13 + wave-1 closeout v2 proposal (RETIRED has no standing ban on
Stage 0; its version-bound-approval rule is honored here — this text licenses nothing
until countersigned). No wave inherits approval.

## What v1 got wrong (one flaw, stated plainly)
v1's "shuffle" arm randomized the BEHAVIOR (uniform-random actions, real rewards).
Q-learning is off-policy: it converges to the true Q-values under any exploratory
behavior, so the control learned nearly the same Q as TD (wave-1 margins 2.02 vs 2.62,
same sign 20/20) and bar b2 failed by construction. Randomizing behavior changes
visitation; it does not destroy the action→reward contingency in the updates.

## Claim (unchanged)
A minimal bare-loop TD learner on a 2-state MDP shows a non-zero policy update over
1000 steps that a contingency-destroyed baseline does not (learning, not noise).

## Design (identical to v1 except the null — diff marked with [V2])
- Env: 2-state MDP, deterministic, frozen matrix (same as v1 driver header, to be
  re-frozen verbatim in the v2 driver): s0: a0→(s0,r0), a1→(s1,r1);
  s1: a0→(s0,r1), a1→(s1,r0).
- Learner: tabular Q, Q(s,a) += lr·(r + γ·maxQ(s′) − Q(s,a)), ε-greedy, Q init 0
  (uniform prefs). lr=0.1, γ=0.9, ε=0.2 — same as v1.
- n: 1000 steps per seed, 20 seeds (7..26). Primary statistic per seed: L1 distance of
  final softmax prefs from uniform, summed over states (same meter as v1).
- [V2] Null control — REWARD-SHUFFLE (replaces behavior randomization), two-pass per seed:
  - Pass 1: run the ε-greedy loop in the real env with the arm's behavior RNG stream
    (derived: mulberry32(seed·131+7), same stream shape as v1 TD), recording the full
    trajectory (s_t, a_t, r_t, ns_t), 1000 steps — pass 1 applies the normal TD updates
    (it IS a genuine TD run: same stream, same updates as the td arm, so visitation is
    identical by construction and the ONLY td-vs-rewshuf difference is the permuted
    rewards in pass 2). [Fixed in ordered re-check 2026-12-14: replaces text that
    contradicted the Effect spec, the wave-1 closeout proposal, and this paragraph's
    own "same stream shape as v1 TD".]
    ~~No updates in pass 1.~~
  - Pass 2: permute the recorded reward sequence with Fisher–Yates driven by a dedicated
    permutation stream (mulberry32(seed·104729+11)), then replay Q-updates in trajectory
    order with permuted rewards.
  - Effect, stated before firing: contingency destroyed exactly, reward marginals and
    visitation kept identical; all (s,a) values converge to the same mean → prefs stay
    ~uniform → stat ~0. Bar p<.01, one-sided permutation test (10k permutations, same as v1).
- [V2] Diagnostic arm — RANDOM-BEHAVIOR (v1's old control, no bar): kept to document the
  off-policy lesson and guard against regression. Logged, reported, never gated.
- Twin: zero-LR instrument control (unchanged; must read exactly 0).
- [V2] Bar b2 re-expressed (disclosed change, rationale): v1 demanded the shuffled 95% CI
  cover 0 — fragile for a NONNEGATIVE stat even under a true null (small positive mean +
  tight CI excludes 0 by luck of noise). v2 bar: rewshuf mean < 20% of TD mean
  (pre-registered separation, falsifiable, scale-free). The CI is still reported.
- Bars (all must pass):
  - ~~b0 [V2a, adjudicated ACCEPT from fresh-eyes single check 2026-12-14] Pre-fire
  instrument self-test, in-driver and gating: a constant-reward run (r≡1, same env
  shape, same hyperparams, seed 7 stream) must yield stat exactly 0; else the driver
  HALTS and the wave is void (meter broken, not hypothesis tested). Logged in ledger.~~
  STRUCK 2026-12-14, before any driver/fire (adjudication flipped to REJECT as gate —
  reason: threshold probe, throwaway no-ledger run, seeds 7–9 r≡1 → stats
  1.013139/0.292205/0.970026, same scale as real TD 1.158509. Rarely-visited (s,a)
  pairs lag near unvisited values while visited ones saturate near 10, so prefs diverge
  by visitation imbalance alone. An exact-zero gate would void a healthy wave. The
  reviewer's instinct — test the meter independently — was right; the threshold was
  wrong. The exact instrument check remains b3: zero-LR → Q≡0 → stat≡0, 20/20.)
  1. TD mean stat > rewshuf mean stat, permutation p < .01.
  2. rewshuf mean < 0.20 × TD mean (separation; CI reported alongside).
  3. Zero-LR exactly 0, 20/20 seeds.
  4. Determinism: seed-7 TD and seed-7 rewshuf full-trace reruns bit-identical (hash match).
- Signed correct-direction margin (Q(0,1)−Q(0,0) + Q(1,0)−Q(1,1)): logged per seed/arm as
  in v1, reported with expected direction (TD > 0), NOT gated (diagnostic).
- Fail rule (unchanged): any bar fails → program stays measurement-only (instruments kept,
  stack retired). No downstream spend (P1+ waits).

## Fire template (exact; filled at fire order, not before)
- Driver: `src/evidence/stage0/stage0-driver-v2.js` (to be written AFTER countersign;
  frozen at fire; env matrix + hyperparams + stream derivations copied verbatim here).
- Run: `execute_js` evaluating the frozen driver file bytes, timeoutMs 120000.
- Ledger: `src/evidence/stage0/stage0-wave2.json` (per-seed rows all 4 arms + seed-7 TD
  full trace + rerun hashes) + `src/evidence/stage0/stage0-closeout-v2.md` (verdict per bar).
- Log everything: driver version, env matrix, lr/ε/γ, stream derivations, per-step trace
  (seed 7 TD), wall time, git commit of code at fire.

## Status
PROPOSED + countersigned 2026-12-14, then AMENDED same day (b0 struck with reason —
re-countersign needed). NOT fired. Next gates in order: re-countersign (version-bound)
→ write + freeze driver v2 → explicit fire order. No compute before all three.
