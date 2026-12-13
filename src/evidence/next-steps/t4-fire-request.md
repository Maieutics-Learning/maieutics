# T4 fire request — arms + fresh bed (prereg v1.0, battery CONFIRM-as-patched, Phase-7 clear, sandbox addendum)

Authority: prereg t4-headtohead-prereg-v1.0 + battery-countersign (C_permuted demotion + B-counterfactual + power filing) + Phase-7 check (no teeth) + sandbox addendum (fresh 40-call cap). Fire order: run-everything 2026-12-08. Blocked (9)/(10)/(11) hold.

## Bed (fresh seeds — no reuse of T3 finals)
- Same substrate/task/recipe as T3 (assoc-recall, ATTN h32/m64/600, 6 runs/arm = 3600 steps/arm, equal budget). Fresh freeze: hard-300 seed 75100, variant-400 seed 75101, xlong-200 seed 75102, nulls-200 seed 75103, probe makeTestIn(79100). Hashes + freeze timestamp in T4 ledger BEFORE first C call (fail-closed). Cold-start VOID rule enforced in wrappers.
- T3 numbers become PRIORS (expectation-setting), not comparators. Stale≈fresh carries from T3 as substrate-level standing control (same trainer; cross-referenced, not rerun).

## Arms
- A no-retrieval: FIXED_CFGS order, no logs/history access (ablation of retrieval). 6 trains.
- B fixed+logs: FIXED_CFGS order + deterministic one-step lookback (skip configs with logged probe < 0.8; else follow schedule). No LLM. 6 trains.
- C retrieval+proposals: T1 store (read-only) + allocator proposals (6 calls). 6 trains.
- C_permuted: same as C with shuffled store timestamps (6 calls). Demotion rule: C_permuted ≈ C_actual (CI includes 0) → value prop DEAD.
- D C+auditor: C's config multiset re-executed on fresh train seeds + artifact-only audit of C's ledger between (reviewer labor). 6 trains.
- MIMIC: C's config multiset replayed in frequency order on fresh seeds, no adaptation, no LLM. 6 trains. (Planner must beat it by δ.)
- RANDOM reference: T3 random principle re-run? NO — fresh bed needs fresh random: 6 seeded configs (seed 76100), no LLM. 6 trains.
- BASE-RATE: marginal-majority of T4 train pools (no store). WITHHELD: default by construction. Null-HOLD: median-run representatives per new arm (6 retrains) + hold-rates.

## Verdict + power
- PLANNER-SIGNAL (C/D) needs: > B AND random AND mimic AND base-rate on held-out gain, 95% CI-lower ≥ 0.25; gain-per-cost + transfer (xlong slice) + repeats (6/arm) + HOLD hold; C_permuted demotion survives; B-counterfactual split (per-decision what-B-would-pick; choice-win AND gain-win). Any bar missed = VALUE PROP UNPROVEN (filed, not retried, not re-tuned).
- Power: n=300 hard, half-width ~0.05; δ=0.25 ≈ 5 SE; achieved power filed either way.

## Cost
- 36 trains (~40 min local chunked) + 6 retrains + 12 LLM calls (≪ fresh 40-cap). All counted + filed.
