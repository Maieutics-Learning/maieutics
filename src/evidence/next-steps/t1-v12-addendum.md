# T1 v1.2 delta — base-rate arms (pre-countersigned, executed 2026-12-08)

Design delta (owner pre-countersign covers it; no new license needed beyond arc-1):
B0a always-predict-correct(1) + B0b store-marginal-majority (counts only, tie→1).
Same 6 runs, same seeds, full rerun (validates v1.1 determinism) + McNemar exact paired.

## Numbers (`t1-local-results-v12.json`)
- B0a: 48/168 = 0.286. B0b: 120/168 = 0.714. C: 126/168 = 0.750 (B: 102/168 = 0.607).
- C−B0b: d = 0.036, 95% Newcombe CI [−0.059, +0.129]; McNemar two-sided p = 0.38
  (discordant 19 vs 13 — noise). C−B McNemar p = 0.011 (paired; significant but vs the
  wrong baseline). Determinism check: C/B counts match v1.1 EXACTLY (rerun clean).
- Shuffled 0.744 re-confirmed. Verdict: SIGNAL-ABSENT (decoration — C beats the best
  base-rate arm by less than half-bar, paired test n.s.).

## CORRECTION to v1.1 note (append-only, struck, not edited)
- v1.1 note said: ~~"C ≈ always-predict-correct (held-out base rate 0.75)"~~.
- Correct: held-out trials are ~71% INCORRECT (base correctness rate 0.286). C ≈
  always-predict-INCORRECT (marginal prior 0.714); eid-specific memory adds +0.036,
  n.s. The v11 decoration conclusion stands; its mechanism sentence was inverted.
  Cause of my error: I equated C's accuracy (0.75) with the positive-class base rate
  without computing the class rate. B0a (the arm I failed to include in v1.1) catches
  exactly this. Lesson filed: never name a base rate without counting the classes.

## Verdict + program implication
- T1 same-eid memory claim: SIGNAL-ABSENT (decoration). No content value over the
  marginal prior at this n; stale-parity (v1.1) + shuffled-parity + base-rate-parity
  = three independent decoration readings. T1-confirmation as designed is VOID —
  do not rerun it; any revival needs a new design (new prereg version + new order).
- What survives: distribution-match effect (test-prior beats train-prior, C−B paired
  p = 0.011) is real but is NOT memory — file as prior-distribution effect, scope-capped.
- T2 process work unaffected (rides next battery as planned). T3/T4 fixed families must
  include base-rate arms (always-modal + marginal-majority) beside fixed/random/mimic —
  gameplan T4 line patched accordingly (v1.1 → addendum below, no version bump: wording
  addition, "base-rate" named in fixed family).
- Post-review + countersign owed (run now — pre-countersigned step includes close).

Claim ceiling unchanged: pilot numbers, no learner claim. Zero kernels, zero pool spend.
