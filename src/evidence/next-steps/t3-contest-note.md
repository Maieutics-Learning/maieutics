# T3 contest results note — 2026-12-08 (local executor, 35 trains + 12 allocator calls)

## Inputs (T2 checkpoint)
- Harness: `src/tinynn/t3contest.js` (frozen prompt per sandbox review; blindness by construction; ledger + freeze hashes; stats helpers).
- Plan: `t3-caged-allocator-prereg-v1.0` + `t3-battery-countersign` (CONFIRM-as-patched: OOD-foreign descriptive + power filing) + `t3-sandbox-review` (12/40-call cap, est <10% token cap, overrun never near) + `t3-fire-request` (executor lines, seeds, arms, ledger schema).
- Bed: assoc-recall, ATTN h32/m64/600 × 6 runs/arm = 3600 steps/arm, equal budget. Train pools disjoint seeds (armBase 71000 + arm×1000); frozen final BEFORE first allocator call (hard-300 seed 75000, variant-400 seed 75001, xlong-200 seed 75002, nulls-200 seed 77000; hashes in ledger). Probe for allocator history = makeTestIn(79000), train-distribution, never the final.
- Allocator: 12/12 calls used (6 caged + 6 shuffled-history), 0 malformed (all parsed; cap held exactly, no overrun).

## Result (MEASURED, hard-300 held-out, base-rate 0.283)
- Means: fixed 0.868 (1563/1800) / random 0.822 (1480/1800) / caged 0.818 (1472/1800) / shuffled-history 0.907 (1632/1800) / stale-cfg0 0.987 / fresh-cfg0 matched 0.978 / variant: fixed 0.885 caged 0.838 random 0.842 shuffled 0.913 / xlong: fixed 0.572 caged 0.534 random 0.533 shuffled 0.585.
- Contrasts (Newcombe, n=1800/arm): caged−fixed d=−0.051 CI [−0.074,−0.027] (caged significantly WORSE; +0.25 bar excluded — powered FAIL, not underpowered); caged−random d=−0.004 CI [−0.030,+0.021] (tie → retire rule); shuffled−caged d=+0.089 CI [+0.067,+0.111] (shuffled-history significantly BEATS ordered — no temporal credit assignment).
- Choice-vs-gain split: caged picks = modal {1,0.5,T} ×4 (= fixed-schedule run2 config) + 2 explorations {0,0,F}/{0,0,T} scoring probe 0.71/0.69 (worse than modal ~1.0). Choice novelty 2/6, choice-win 0/2, gain-win 0 (loses both splits — no choice quality AND no gain).
- Controls: WITHHELD hold 1.0 by construction (PASS); SHUFFLED selection IMPROVED (control FAILs the caged claim — order carries nothing); stale≈fresh matched (0.987 vs 0.978, control HOLDS — earlier gap was config-mix confound, resolved by fresh-cfg0 ×6); null-HOLD: all trained arms 0.23–0.29 (no arm holds; symmetric substrate limitation, filed); base-rate beaten everywhere (gains 0.53–0.62, readout works).
- Allocator cost: 12 calls, 0 malformed; token ledger estimated (per-call counts not captured — instrumentation gap filed; 12/40 calls, est <10% of 80K cap, no overrun risk materialized).

## Interpretation
- Verdict: T3 FAIL — retire the caged allocator (filed, not re-tuned). The prereg pre-mortem called the shape ("ties fixed at equal budget"); actual is worse than tie on fixed, tie on random, loss on shuffled-history. Exploration cost is visible and charged (2/6 novel picks lost). Frozen-final blindness held (prompts contain no final strings; freeze < first call in ledger; probe was train-distribution).
- The allocator did not plan: shuffled history beat ordered history, modal pick = fixed-schedule config, explorations lost. Temporal credit assignment absent at this budget/scale.

## Deviations (filed, not silently patched)
- Null-hold operationalized as default-class rate (marginal-majority) — no trained arm holds (0.23–0.29); WITHHELD holds by construction. Symmetric; verdict comparison unaffected.
- Stale arm ran cfg0 ×6 on stale-seed pools (not mixed configs); matched with fresh-cfg0 ×6 post-hoc (same config, fresh pools). Control holds on the matched comparison.
- Token counts estimated, not metered per call (gap filed; caps held with margin).
- Final n = 300+400+200 (not 500+400; hard-300 + variant-400 + xlong-200); δ=0.25 ≈ 5 SE at n=300 — power filed as required.

## Unresolved
- Why attnAuxW=0 explorations fail (selection-supervision load-bearing, consistent with C-suite hints-necessary finding).
- Allocator quality at larger budgets / richer config spaces needs new version + new order (this retires v1.0, not the idea forever).
- WEAK-license: none. No downstream spend unlocked; T4 proceeds on its own prereg (C implementation must note: T1 store + T3 allocator SHAPES as the C implementation — the shapes, now retired as a claim, remain available as mechanism).

## T2 checkpoint (process)
- Filed: this note + contest results JSON + harness + fire request + countersigns + transcript + CHATLOG rows. Auditor (post-review + planted-flaw probe) runs at close — owed next.
