# T3 caged-allocator mini-prereg v1.0 — PROPOSED (2026-12-08 arc-1-continue order)

Status: PROPOSED v1.0 DRAFT. Licenses NOTHING to fire. Fire needs:
battery-countersign (where a battery exists) + LLM-cost sandbox review + explicit
fire order.
Gate note: gameplan programs T3 "after T1+T2 green". T1 is NOT green
(SIGNAL-ABSENT/decoration v1.2; twin-leak VOID v1.3). This prereg proceeds on a
FRESH-SEED bed, NOT on T1's lane: the T1 lesson is carried as mandatory arms
(base-rate + random-proposal), not as a green light. T1-confirmation stays VOID.

## Why (one paragraph)
Wave-3 T3: AIDE tree-search (MIT, WecoAI/aideml; paper 2502.13138; aide/agent.py
440 lines; AIDE→AI-Sci-v2 lineage confirmed both directions) → caged proposal
allocator. Port the SHAPE (proposal nodes + parent/child history + prune/reuse +
budget counter + bug-vs-metric review split), rewrite the AUTHORITY out (executor
separate; frozen final evaluator the allocator cannot see; LLM cost sandboxed;
budget overrun = instant fail). Live code execution stays OUT (blocked (10) breach
otherwise). AI-Sci-v2 manager contributes exactly one idea (allocator owns tree,
workers own runs) — already our doctrine, corroboration not a new part.

## Design
- Proposal nodes = experiment PROPOSALS (hypothesis, competing expectations, cost,
  stop rule, falsifier) — never code.
- Allocator owns budget + tree; workers own runs; frozen-final blindness enforced
  by construction (allocator never sees held-out final inputs).
- Contest: fixed schedule vs CAGED search, equal budget, held-out tasks on a
  fresh-seed bed; first-run-without-history queries score VOID, never wins
  (cold-start rule from T1 v1.1/v1.3).
- Mandatory T1-lesson arms (same budget): base-rate arms (always-modal +
  marginal-majority fixed rules, no store — the allocator must beat the marginal
  prior, not just train rules; T1 v1.2 lesson) + random-proposal arm (must beat
  random, not just fixed) + null HOLD (must abstain/default on null tasks).
- Controls (T1 set, same code path): WITHHELD-history (abstain/default),
  SHUFFLED-history (ranking shifts, selection must NOT improve), stale-history
  (last-month must not beat fresh), null-task HOLD. Frozen final evaluator;
  hash/version ledger; per-node budget ledger.
- Choice-quality vs learning-gain split reported separately (a planner may choose
  well while learners gain nothing — report both, verdict needs both).

## Verdict rule
- CAGED-SIGNAL = caged beats fixed AND random-proposal on held-out learner
  gain-per-cost, 95% CI lower ≥ δ (δ=0.25), AND beats base-rate arms, AND all
  controls hold.
- Fixed-or-random match retires the allocator (filed, not re-tuned).
- Kills: proxy-gaming (proposal scores high, learner flat — gaming; VOID the
  allocator claim); budget overrun (instant FAIL, wave stops); live code execution
  anywhere in the loop (protocol breach — VOID + new prereg).

## Doubt instruments
- Expectation: search-beats-fixed 0.25 (gameplan §7 — the proxy gap usually wins).
- Pre-mortem: strongest — allocator optimizes the proposal rubric while learners
  flatline (the proxy-gaming kill exists for exactly this); most likely — ties
  fixed at equal budget (then it retires, honestly).
- Nearest-failure: T1-decoration (ON≈OFF twice) — the base-rate + random arms are
  the antibodies.
- What would prove this prereg wrong: caged beats fixed+random+base-rate at full δ
  twice running, SHUFFLED-clean, stale-filed.

## Firewall / bars / cost
- No Monty/policy/memory-write/budget teeth (blocked (9)/(10) untouched); executor
  runs are the only compute and need their own fire order.
- LLM cost: every allocator call counted + filed; sandbox review owed before any
  fire (prompt + spend cap + blindness proof in the fire request).
- Bar: PASS = results + note filed either way. Claim ceiling: allocator pilot, no
  learner claim.
- Version-bound: v1.0; new families/code/allocator-logic = new version + new order.

## Fresh-eyes pre-review single on this design
- Pre-review 2026-12-08: LICENSE-AS-IS (hardest objection = overrun-binary
  attrition — REJECTED: program-wide convention, price filed openly). Ruling:
  fresh-eyes-arc1-continue-pre-v1-results.md. T3 LICENSED-as-design.

Execution: DESIGN ONLY. Pre-review single owed → adjudicate → LICENSED-as-design.
Fire NOT licensed.
