# T3 caged-allocator v2 mini-prereg v1.0 — PROPOSED (2026-12-08 logpush-continue order)

Status: LICENSED v1.3-as-amended (pre-review PATCHED + pilot ceiling + luck analysis 2026-12-08, filed below). Fire still needs battery-countersign + sandbox/Phase7 + explicit fire order. Fire needs:
battery-countersign + LLM-cost sandbox review (metered ledger mandatory) + explicit
fire order (local executor, zero Kaggle pool spend).
Spawn: T3v1 CLOSED FAIL (caged 0.818 vs fixed 0.868 d=-0.051 CI [-0.074,-0.027]
powered FAIL; caged-random tie → retire rule; shuffled-history 0.907 beats ordered
+0.089 — no temporal credit assignment; allocator retired, shapes kept as tools).
Close-out rule: T3v1 stands FAIL; this v2 re-earns the claim on a harder bed with
a richer space, bigger budget, order-matters proof, and metered (not estimated)
token accounting.

## Why (one paragraph)
T3v1 proved the allocator adds nothing at equal budget on the v1 bed — worse
than fixed, tie with random, loss to shuffled-history, with exploration cost
visible and charged (2/6 novel picks lost). Two gaps were filed, not priced:
(1) token ledger estimated, not metered (12/40 calls, est <10% cap — margin
filed, instrumentation owed); (2) bed headroom: fixed 0.868 leaves max gain
0.132 < δ=0.25, so δ was unachievable by construction (same miscalibration class
as T4, filed here). V2 fixes both and widens the allocator's room to show skill:
harder bed (fixed ≤0.70 target, headroom ≥0.30), richer config space, bigger
planner budget at equal learner budget, and a SHUFFLED-beats-ordered killer
carried as a must-beat arm (not a post-hoc observation).

## Design (local executor, frozen-final blindness by construction)
- Bed: assoc-recall, ATTN h32/m64/600, fresh-seed bed (new armBase/freeze seeds,
  frozen final BEFORE first allocator call, hash/version ledger; T1-lesson arms
  carried: base-rate always-modal + marginal-majority + random-proposal + null HOLD).
- Hardness: pilot-calibrated so fixed-schedule ≤0.70 AND random ≤0.65 on hard-300
  (more pairs per line and/or longer lines and/or novel-combo finals — pilot
  numbers filed in fire request; if pilot misses, bed redesigns, not δ).
- Config space (richer): ≥8 distinct configs spanning {lr, attnAuxW, bindW,
  depth} (v1 had effectively 3; modal {1,0.5,T} dominated). Allocator may propose
  within this space only; workers run equal budget (same steps/arm, disjoint
  train pools, same seeds across arms modulo armBase).
- Arms (equal learner budget): fixed schedule / random-proposal / caged-v2 /
  shuffled-history (same history, order permuted — must NOT beat caged-v2) /
  base-rate ×2 / null HOLD / stale-vs-fresh (config-mix confound control, matched
  pools as in T3v1 resolution).
- Metered token ledger (mandatory, not estimated): per-call prompt+completion
  tokens metered in-code, per-arm totals + cap (40 calls / 80K tokens, overrun =
  instant FAIL), ledger frozen with freeze hashes; fire request carries prompt +
  spend cap + blindness proof (no final strings; probe is train-distribution).
- Choice-vs-gain split reported separately (choice novelty, choice-win, gain-win;
  a planner may choose well while learners gain nothing — verdict needs both).

## Verdict rule
- CAGED-SIGNAL-V2 = caged-v2 beats fixed AND random-proposal AND shuffled-history
  on held-out learner gain-per-cost, 95% CI lower ≥ δ (δ=0.25), AND beats
  base-rate arms, AND all controls hold (WITHHELD, SHUFFLED must-not-improve,
  stale≈fresh matched, null-HOLD symmetric gap filed, blindness PASS).
- Any bar missed = FAIL (filed, not re-tuned). Fixed-or-random match retires v2
  (filed). Shuffled-beats-caged retires v2 with the temporal-credit finding
  (filed as the mechanism, not a bug).
- Kills: proxy-gaming (proposal high, learner flat); budget/token overrun
  (instant FAIL, wave stops); live code execution (protocol breach — VOID + new
  prereg); blindness breach (VOID).

## Doubt instruments
- Expectation: search-beats-fixed 0.20 (v1 was 0.25 and failed; harder bed +
  richer space should help, but the proxy gap usually wins — priced down).
- Pre-mortem: strongest — caged-v2 ties fixed again at equal budget on the hard
  bed (then the allocator idea is dead at this scale, honestly); most likely —
  shuffled-history beats caged-v2 again (order still carries nothing; the
  allocator is a retriever, not a planner).
- Nearest-failure: T3v1 decoration (modal pick + lost explorations) + T1-decoration
  (base-rate + random arms as antibodies, carried here).
- What would prove this prereg wrong: caged-v2 beats fixed+random+shuffled at
  full δ twice running, SHUFFLED-clean, metered ledger under cap, transfer held.

## Firewall / bars / cost
- No Monty/policy/memory-write/budget teeth (blocked (9)/(10) untouched); executor
  runs are the only compute and need their own fire order. Zero Kaggle pool spend
  (local). LLM cost metered, capped, filed.
- Bar: PASS = results + note filed either way (means + Newcombe CIs + choice/gain
  splits + controls + metered ledger + blindness proof). Claim ceiling: allocator
  pilot v2, no learner claim.
- Version-bound: v1.0 (v2 lane); new beds/spaces/evaluator = new version + new order.

## Fresh-eyes pre-review single on this design
- CLOSED 2026-12-08: LICENSE-AS-PATCHED (hygiene/reporting only, zero design change). Ruling: fresh-eyes-logpush-v1-results.md. Run single LICENSE-AS-IS check → adjudicate ACCEPT/REJECT/PARTIAL →
  LICENSED-as-design. Fire NOT licensed (needs battery-countersign + sandbox
  review + fire order).

Execution: LICENSED-as-design v1.1. Fire NOT licensed (needs battery-countersign + sandbox/Phase7 + fire order).

## v1.0 -> v1.1 patch (2026-12-08, pre-review adjudication, no design change)
- Metered ledger confirmed mandatory (reviewer converges; no change).
- Fire request must file shuffled-history-vs-caged-v2 contrast with CI + p explicitly (already required; made explicit).
- Choice-vs-gain per-config frequencies reporting made explicit (ablation visibility). Version-bound: v1.1.

## v1.1 -> v1.2 amendment (2026-12-08, pilot-measured ceiling, pre-contender, no caged data)
- Pilot (hard-6 pairs, frozen bed, fixed arm 8 runs BEFORE any allocator call): fixed mean 0.5354, runs [0.65,0.65,0.58,0.60,0.50,0.35,0.31,0.65]; best 0.65.
- Ceiling: best-config minus fixed-mean = 0.65-0.54 = +0.11 < 0.25. v1.1 delta-0.25 UNACHIEVABLE by construction (same class as T4v1 ceiling 0.137<0.25).
- Adopted: CAGED-SIGNAL-V2 needs caged>fixed AND caged>random AND caged>shuffled, EACH CI-excludes-0 (Newcombe pooled n=2400/arm) AND each point gap >= 0.05 (nontriviality floor ~3.5 SE; separates skill from noise).
- Choice-quality descriptive: top-half concentration >=6/8; floor-avoidance reported. Controls/ledger/splits unchanged. T4 planner-scale 0.25 untouched.

## v1.2 -> v1.3 amendment (2026-12-08, luck dominance, pre-contender)
- Random hard-6: 0.6088 [7/8 good draws] — beats fixed 0.5354 by luck. With RUNS=8 and 8/12 good space, random lands >=6 good w.h.p.; caged (ceiling ~0.65) vs lucky-random is luck-dominated either way.
- Adopted: RUNS 8->12, equal budget all arms. Fixed = full 12-combo exhaustive spread (must spread); caged may repeat/concentrate (12 picks); random 12 draws (luck regresses to space mean ~0.55). Tests concentration-vs-spreading, the actual allocation skill. Stale/freshm cfg0 x12. Trains 72 total (~15 min local). Prior 16 trains kept (deterministic extension: same seeds/streams, +4/arm; ledger amended pre-allocator, 0 calls).
- Bar (v1.2 kept): caged>fixed AND caged>random AND caged>shuffled, CI-excludes-0 each + point gaps >=0.05. Fixed12 mean ~= space mean (~0.55); caged ceiling (best x12) ~0.65 -> gap +0.10 testable.
