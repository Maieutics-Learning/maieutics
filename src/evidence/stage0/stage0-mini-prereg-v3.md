# Stage 0 mini-prereg v3 (PROPOSED 2026-12-14 — countersign-by-reference + fire per user order "check it, then run")

Transcribed verbatim-in-spec from `stage0-closeout-v2.md` "Proposed v3" (which the owner
has seen): no new decisions beyond that proposal. Supersedes v2 (wave 2 → FAIL 3/4 on
miscalibrated absolute bar b2; closeout v2). Bound to: checklist `index.html` v2.3.
No wave inherits approval: wave 3 re-executes the full computation (identical streams —
bit-identical td stats expected; the value is procedural, not new evidence).

## Why v2's b2 died (one paragraph, no excuses)
The L1 meter reads update-count asymmetry as well as contingency. Under the reward-shuffle
null, frequently-visited optimal pairs converge closer to the shared mean, so prefs
concentrate mildly (wave-2 rewshuf mean 0.296, range 0.118–0.528) and the signed null
margin sits systematically positive (+0.598, CI [0.489, 0.708]). Absolute-level bars on
the null meter ("covers 0", "<20%") are uncalibratable here. The td-vs-rewshuf COMPARISON
is the evidence (4× gap, 20/20 wins, p=0.0001, reward order the only difference).

## Claim (unchanged since v1)
A minimal bare-loop TD learner on a 2-state MDP shows a non-zero policy update over
1000 steps that a contingency-destroyed baseline does not (learning, not noise).

## Design (identical to v2 except the b2 gate — diff marked [V3])
- Env: det 2-state MDP, frozen matrix: s0: a0→(s0,r0), a1→(s1,r1); s1: a0→(s0,r1), a1→(s1,r0).
- Learner: tabular Q, lr=0.1, γ=0.9, ε=0.2, Q init 0. n=1000 steps × 20 seeds (7..26).
- Streams (verbatim v2, unchanged for comparability): behavior mulberry32(seed·131+7);
  permutation mulberry32(seed·104729+11); randbeh mulberry32(seed·7919+13);
  permutation test mulberry32(20261414), 10k permutations.
- Arms: td / rewshuf (two-pass reward-shuffle null: pass 1 IS a genuine TD run with
  updates — visitation identical to td by construction; pass 2 replays with permuted
  rewards) / randbeh (no-bar diagnostic) / zerolr (exact instrument twin).
- Primary statistic: L1 distance of final softmax prefs from uniform, summed over states.
  Signed correct-direction margin logged per seed/arm, reported, NOT gated.
- [V3] Bars (all must pass):
  1. (keep) TD mean stat > rewshuf mean stat, one-sided permutation p < .01.
  2. (replace separation with sign test) ≥16/20 seeds TD stat > rewshuf stat (one-sided
     sign-test p≈0.006; 16 is the p<.01 boundary, not fit to the observed 20/20).
     Effect size (ratio of means) REPORTED, never gated.
  3. (keep) Zero-LR exactly 0, 20/20 seeds.
  4. (keep) Determinism: seed-7 td full-trace + seed-7 rewshuf reruns bit-identical.
- Fail rule (unchanged): any bar fails → program stays measurement-only (instruments kept,
  stack retired). No downstream spend (P1+ waits).
- PASS rule (stated for the first time, implied by v1/v2 fail-rules): all bars green →
  Stage 0 gate GREEN, P1 licensed (each P1 wave still needs its own mini-prereg +
  countersign + fire order).

## Fire template (exact; filled at fire order, not before)
- Driver: `src/evidence/stage0/stage0-driver-v3.js` (transcription of driver v2 with ONLY
  the b2 evaluation swapped to the sign test + ledger name; frozen at fire).
- Run: `execute_js` evaluating the frozen driver file bytes, timeoutMs 120000.
- Ledger: `src/evidence/stage0/stage0-wave3.json` + `src/evidence/stage0/stage0-closeout-v3.md`.
- Log everything: driver version, env matrix, lr/ε/γ, stream derivations, per-step trace
  (seed 7 TD), wall time, git commit of code at fire.

## Status
PROPOSED under user order "check it, then run" (countersign-by-reference to the
closeout-v2 v3-spec + explicit run order). Verification (self re-check + fresh-eyes)
precedes fire; ANY text-affecting finding voids this status and stops the run.
