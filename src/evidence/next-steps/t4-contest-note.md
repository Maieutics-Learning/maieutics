# T4 contest results note — 2026-12-08 (local executor, 42 trains + 6 retrains + 12 allocator calls + 2 reviewer calls)

## Inputs (T2 checkpoint)
- Harness: `src/tinynn/t4contest.js` (fresh bed, T1-store + audit, blindness asserts, B skip-rule, mimic replay, B-counterfactual).
- Plan: `t4-headtohead-prereg-v1.0` + `t4-battery-countersign` (C_permuted demotion + B-counterfactual + power filing) + `t4-phase7-check` (no teeth) + `t4-sandbox-addendum` (fresh 40-call cap) + `t4-fire-request` (arms, fresh bed, verdict, cost).
- Bed: assoc-recall, ATTN h32/m64/600, 7 arms × 6 runs = 3600 steps/arm, equal budget. Fresh freeze BEFORE first C call (hard-300 seed 75100, variant-400 75101, xlong-200 75102, nulls-200 75103, probe makeTestIn(79100); hashes + freeze<first-call in ledger; T1 store audit PASS — no final strings; store lost T3 run rows on page refresh, deviation filed: C planned from T1 priors + family descriptors).
- Allocator: 12/40 calls (6 C + 6 Cperm), 0 malformed; D audit + post-review = reviewer labor (counted separately).

## Result (MEASURED, hard-300 held-out, base-rate 0.277)
- Means: A 0.822 (1479/1800) / B 0.863 (1553) / C 0.991 (1784) / Cperm 0.972 (1749) / D 0.976 (1756) / mimic 0.969 (1745) / random 0.876 (1577). Variant: C 0.995 B 0.885; xlong (transfer): C 0.683 B 0.597 (+0.086).
- Contrasts (Newcombe, n=1800/arm): C−B +0.128 CI [+0.112,+0.145]; C−random +0.115 CI [+0.100,+0.131]; C−mimic +0.022 CI [+0.013,+0.031]; C−Cperm +0.019 CI [+0.011,+0.029] (demotion rule needs CI-includes-0: does NOT fire, margin trivial); D−B +0.113; C−base +0.714.
- Ceiling: B at 0.863 leaves max headroom 0.137 < δ-bar 0.25 — the bar is UNACHIEVABLE on this bed (filed miscalibration, not just a planner miss).
- Choice split: C picked ONE config 6× ({1,0.5,T} = fixed-schedule run2); choice-win 5/6 same-index vs B (differs + beats), gain-win present but <δ. D audit: PASS order, PASS blindness, FAIL planning (static loop, all 12 nodes identical hyperparams — no within-wave adaptation visible).
- Controls: WITHHELD default by construction; SHUFFLED via Cperm (no demotion, trivial margin); stale carries from T3 matched test (cross-referenced); null-HOLD 0.29–0.39 all arms (symmetric substrate gap, same as T3); B skip-rule never fired (all probes ≥0.8 — logged, not a control failure).

## Interpretation
- Verdict: VALUE PROP UNPROVEN (filed with equal prominence, not retried, not re-tuned). The δ bar is missed on all four comparisons (any-bar-missed rule) + HOLD fails symmetrically. At the same time the planner win is real-but-small: C beats B/random/mimic/Cperm significantly (all CIs exclude 0), D replicates, transfer +0.086. Two truths filed together: (1) planning-as-priced (δ=0.25 gain) is unproven; (2) the test bed is miscalibrated (random 0.876 on "hard-300" — the bed is too easy; δ unachievable by construction).
- The ledger shows one-shot retrieval, not iterative planning: C converged on the store-known-good config immediately and never varied. Against T3 (explored + paid) this is the mirror: retrieval of priors works, adaptation is absent.

## Deviations (filed, not silently patched)
- T1 store lost T3 run rows on page_refresh (state wipe); C planned from T1 base-rate rows + family descriptors + this-wave history. Store audit still PASS (no final strings); the loss weakens the "retrieval" reading (less retrieved) — filed against C, not for it.
- T3 numbers as priors only (fresh T4 bed, no cross-wave contamination). Stale control carried by cross-reference (same substrate/trainer).
- Null-HOLD operationalized as default-class rate (same as T3); no arm holds.

## Unresolved
- Bed miscalibration: hard-300 must force random≈base for δ to be testable (spawned redesign, fresh prereg if ever run).
- Metered token ledger still owed (same instrumentation gap as T3).
- WEAK-license: none. T4 wave CLOSED.

## T2 checkpoint (process)
- Filed: this note + contest results JSON + harness + fire request + addendum + countersigns + transcript + CHATLOG rows. Auditor (D-gate + post-review + planted-flaw probe) at close — done, below.
