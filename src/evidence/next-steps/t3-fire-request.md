# T3 fire request — executor lines + frozen bed (prereg v1.0, battery CONFIRM-as-patched, sandbox filed)

Authority: prereg t3-caged-allocator-prereg-v1.0 + battery-countersign (OOD-foreign descriptive + power filing) + sandbox review (40-call/80K-token cap). Fire order: run-everything 2026-12-08. Blocked (9)/(10) untouched; live code execution nowhere (learner trains are weight updates via the filed tinynn trainer, not arbitrary code).

## Executor substrate (existing, no new authority)
- `window.TinyNN.trainModel(opts)` (src/tinynn/train.js) + `TASKS.assocR/assocG` (src/tinynn/tasks.js) + `evaluate(model, data, r)`. Same trainer/seeds pipeline as the bench series (MIXED-8 precedent). No new model code for v1.0 (GeoModel/choosy excluded — ATTN-48 recipe only, h48/m96/1200, batch16, lr5e-3, seed-rule per arm).

## Task bed (fresh seeds; frozen BEFORE allocator runs)
- Families: assoc-recall randomized-slot (the F2 fair regime: target slot uniform 0..8, held-out combos). Train pools per arm from disjoint seeds (arm seed = 71000 + armIdx*1000 + runIdx). Frozen final: 3 held-out forms (fresh-500 seed 75000, recomb-400 seed 75001 built from train-pool donors, foreign-seed descriptive: parity-500 seed 75002) — content hashes filed in ledger at freeze; allocator-first-call timestamp must be AFTER freeze (fail-closed assert).
- Cold-start: first-run-without-history queries score VOID (arm wrappers enforce: no-history run = VOID, never a win).

## Arms (equal budget: 6 training runs × 1200 steps each = 7200 steps/arm)
- FIXED: preset curriculum (short-only 1500 + full-pool 3000 equivalent scaled to 1200/run × 6, fixed order, no adaptation).
- CAGED: LLM allocator (frozen prompt per sandbox review) proposes each of its 6 runs (config: train-seed pool slice + attnAux weight + depthAux on/off + steps split); ≤12 allocator calls for this contest (under the 40-call cap); every call ledgered (tokens in/out, cumulative).
- RANDOM: 6 configs drawn from the same config space by seeded RNG (seed 76000), no planning logic.
- BASE-RATE: always-modal + marginal-majority fixed rules, no store (must be beaten, not trained).
- NULL-HOLD: abstain/default on null tasks (HOLD calibration).
- Controls (same code path): WITHHELD-history (abstain/default), SHUFFLED-history (ranking shifts; selection must NOT improve — includes C_permuted-style timestamp shuffle for the allocator arm), stale-history (last-month slice must not beat fresh), null-task HOLD.
- Foreign-seed descriptive: parity-500, reported with CIs, NO bar.

## Ledger (hash/version, per-node budget)
- Per proposal node: {hypothesis, competing-expectation, cost-estimate, stop-rule, falsifier, target-arm, tokens, timestamp}. Cumulative tokens + steps asserted ≤ caps every call (overrun = instant FAIL, wave stops). Final-task hashes + freeze timestamp + allocator-first-call timestamp in ledger head. Auditor re-checks post-fire (no final strings in prompts, order, sums).

## Verdict + power (prereg bars, filed here with numbers)
- CAGED-SIGNAL needs: caged > fixed AND random on held-out gain-per-cost, 95% CI lower ≥ 0.25, AND beats base-rate, AND all controls hold, AND split (choice + gain) both. Fixed-or-random match retires allocator. Proxy-gaming (choice high, gain flat) = VOID. Overrun = FAIL.
- Power pre-reg: held-out n=500+400; Wilson half-width ~0.04 → δ=0.25 ≈ 6 SE above noise; achieved power filed with results regardless of outcome.

## Cost
- Local executor runs (~30 trains × ~1.5 min ≈ 45 min, chunked) + ≤12 allocator LLM calls (≪ 80K cap). Everything counted + filed.
