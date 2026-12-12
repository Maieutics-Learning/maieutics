# T4r contest results note — 2026-12-08 (local executor, 64 trains + 21 allocator calls metered)

## Inputs (T2 checkpoint)
- Harness: `src/tinynn/t4rcontest.js` (surgery on t4contest.js; fresh 95xxx/96xxx seeds, RUNS=8, hard-8 pairs, EXPANDED 36-space for C/Cperm/lenctl, fixed-length-token control, metered tokens, variation metric, B-counterfactual analytic).
- Plan: `t4-redesign-prereg-v1.md` v1.2 (v1.1 LICENSED-as-patched + v1.2 ceiling amendment: best−Bmean +0.06 <0.25 → 0.05 floor + significance ×5 comparisons; pre-review LICENSE-AS-IS) + `t4r-battery-countersign` + `t4r-sandbox-phase7` (metered ledger mandatory, 40-call/80K caps) + `t4r-fire-request` (pilot + gates + A-deviation filed).
- Bed: assoc-recall, ATTN h32/m64/600, 8 arms × 8 runs = 6400 steps/arm, equal budget. Fresh freeze BEFORE first allocator call (hard-300 95100, variant-400 95101, xlong-200 95102, foreign-300 95103, nulls-200, probe makeTestIn(99100); hashes + freeze<first-call in ledger: frozen 16:38, first call 16:56; store audit PASS).
- Allocator: 21/40 calls (7 C + 7 Cperm + 7 lenctl; run-0 cold-start VOID modal each arm, no call), 0 malformed, metered tokens in 12009 + out 1793 = 13802 total (<< 80K cap), measured TRUE via plugin countTokens (no chars/4 fallback).

## Result (MEASURED, hard-300 held-out, base-rate 0.0867, pooled n=2400/arm)
- Means: A 0.4313 (1035) / B 0.4167 (1000) / C 0.4342 (1042) / Cperm 0.4667 (1120) / lenctl 0.4687 (1125) / D 0.4575 (1098) / mimic 0.4388 (1053) / random 0.4104 (985).
- Contrasts (Newcombe): C−B +0.0175 CI [−0.0105,+0.0454] (ns, MISS); C−random +0.0237 CI [−0.0042,+0.0516] (ns, MISS); C−mimic −0.0046 CI [−0.0326,+0.0235] (MISS); C−Cperm −0.0325 CI [−0.0606,−0.0043] (significant NEGATIVE — shuffled beats ordered, MISS); D−B +0.0408 CI [+0.0128,+0.0688] (significant BUT <0.05 floor — MISS). Controls that clear: Cperm−B +0.05, lenctl−B +0.0521 (both significant AND ≥floor — but these are the SHUFFLED and LENGTH-CONTROL arms, not the planner).
- Choice: C explored once ({1,.5,T,.002} → 0.3833, lost) then locked onto {1.5,0,T,.01} 6× (one seed-collapse 0.2633 amid five ~0.47); Cperm explored once then locked onto modal 6×; lenctl mixed 5×{1,.5,T,.005}+2×{1.5,1,T,.01}. Zero adaptation after failure: C re-proposed the identical config the run after its 0.2633 collapse.
- Iterative-planning proof: FAIL all three arms (C H=0.592, Cperm H=0.592, lenctl H=0.863; all <1.0 bit, all distinct=2) → verdict caps at RETRIEVAL even where gaps clear.
- Seed variance dominates: same-config different-seed spreads reach 0.21 ({1.5,0,T,.01}: 0.2633–0.4733); D (C's multiset, fresh seeds) beats C by +0.023 on luck alone (0.4575 vs 0.4342); mimic collapses 0.3467/0.3967 on seeds where C held 0.47.
- Transfer (xlong): lenctl 0.665 / Cperm 0.654 / D 0.638 / C 0.604 / B 0.579. Variant: lenctl 0.984 / Cperm 0.978 best.
- Controls: WITHHELD by construction; null-HOLD helper DEGENERATE 1.0 (same construction bug as T3v2, filed); base beaten everywhere (+0.32–0.38, readout works); blindness PASS (freeze<first-call, no final strings — assert enforced in-code).

## Interpretation
- Verdict: VALUE PROP UNPROVEN (v1.2 bar needs C/D > B+random+mimic+Cperm at significance AND ≥0.05; C misses four of five, loses significantly to shuffled). Retire v1.2 (filed, not re-tuned). Shapes stay as tools.
- Two truths: (1) the ordered planner adds nothing over its own shuffled history (−0.033) or a no-logic mimic (−0.005) — order carries nothing or hurts, third wave running (T3v1 shuffled WON +0.089, T3v2 tie +0.001, T4r shuffled WINS +0.033); (2) the only significant ≥floor wins belong to the CONTROLS (lenctl +0.052, Cperm +0.050 over B) — length-matched/permuted histories beat the fixed spread while the planner does not, i.e. history content rates configs, planning adds nothing.
- The v1.2 amendment held at the edge: ceiling predicted max testable +0.06; best observed gap (lenctl−B) landed +0.052 — the bar was honest, the planner simply isn't the thing clearing it.

## Deviations (filed, not silently patched)
- A arm doubled as ceiling probe (5/8 expansion runs; filed in fire request + v1.2).
- Random≈base gate MISS (0.4104 vs 0.0867 — bed compresses everything-reasonable to ~0.41).
- Null-HOLD degenerate (helper bug, same as T3v2; substantive null evidence carried from T3/T4v1 same-substrate gaps).

## Unresolved
- Allocator quality at larger budgets/richer spaces needs new version + new order (this retires v1.2, not the idea forever).
- WEAK-license: none. No downstream spend unlocked.

## T2 checkpoint (process)
- Filed: this note + contest results JSON + pilot JSON + harness + fire request + prereg v1.2 + pre-review + battery/sandbox + transcript + CHATLOG rows. Auditor (post-review + planted-flaw probe) at close — owed next.
