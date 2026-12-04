# D1 decision kernel run note (v3 kernel 149550420 CPU COMPLETE, 8/8 checks, ~1s compute — 2026-12-04)

Spec: src/evidence/decision/d1-prereg-v1.1.md (frozen). Kernel: scratch/kaggle-d1-decision.py (v3 source; v1/v2 diffs in its header).
Memory blob (frozen, read-only): W12 v4 results (40208B, sha256 cd6899f6de1eb48a0d21fe0f6fbf43af7438f0cf925043e166c10c8f2f4b71ca);
O-margins fam .0204/late .0363/novel .0318/clean .0336; C-margins 3.0326/3.6102/4.8321/12.0366; C-counts [129,69,132,183,33,150,150,117,114,171,117,105].

## Void log (filed, not hidden)
- v1 (kernel 149549645): VOID — belief2 applied the episode's true-state likelihood row to every hypothesis
  (degenerate flat posterior; all arms abstained 100%; verdict NO-GO vacuous). Code != design.
- v2 (kernel 149550088): VOID — CRN breach (one mutable ep RNG shared across arms; arms saw different draws).
  Measured (for the record): NONE 250 / CUR 278 / REF 240 / RAND 308 / S-NOISE 348 / ORACLE 960; harm 12/6/4/2.
- v3 fixes both (mechanical, W11-fix precedent — env/policy/gates/seeds unchanged). Fixes verified by PREDICTED
  identities in v3 output: CUR==NONE bit-identical, REF==RAND bit-identical.

## MEASURED v3 (src/evidence/decision/d1-results.json, 96 decisions/arm, CRN-clean)
| arm | util | acc | wrong | abst | rfi | fam acc | shifted acc | novel abst/24 |
|---|---|---|---|---|---|---|---|---|
| NONE | 241 | .406 | .115 | .479 | .813 | .625 | .375 | 18 |
| CUR | 241 | .406 | .115 | .479 | .813 | .625 | .375 | 18 |
| REF | 178 | .510 | .302 | .188 | .458 | .729 | .583 | 10 |
| RAND | 178 | .510 | .302 | .188 | .458 | .729 | .583 | 10 |
| S-NOISE | 228 | .490 | .229 | .281 | .458 | .688 | .583 | 15 |
| ORACLE | 960 | 1.0 | 0 | 0 | 0 | 1.0 | 1.0 | 0 |

Harm (familiar, NONE-right-but-arm-wrong): CUR 0 / REF 0 / RAND 0 / S-NOISE 0. Novel-abstain pooled 71.
Go/no-go: (a) CUR 241>241 F / REF 178>241 F; (b) T/T; (c) 71>=1 T; (d) ORACLE sole top T. => NO-GO.
Firewall: 0 memory writes, 0 commits, 144 STORE-propose LOG-only events. 96/96 rows per arm.

## Verdict: D1 RUN PASS + go/no-go NO-GO (filed without spin)
- RUN PASS per v1.1 verdict rule (6 arms complete, full metrics, harm table, gates evaluated, firewall clean).
- NO-GO: neither content arm strictly beats NONE (CUR ties bit-identically; REF below). NO authority granted;
  bounded-action/learning-regulation gates stay parked.
- Descriptive mechanism (no new claims): weak evidence (CUR, margins ~.02) is sub-threshold — changes nothing;
  strong evidence (REF, margins ~3-12) makes the controller act (abst .19 vs .48, acc .51 vs .41) but its
  errors (-10) cost more than abstention (0) saves. Utility structure (0 vs +/-10 + 0.5 irreversibility) makes
  NONE's conservatism hard to beat. RAND==REF identity exposes a design degeneracy: shuffled [3.0326,3.0326]
  is identical — RAND never was an independent control (kept as filed; S-NOISE is the real complexity control).

## Countersign trio (staff, on v3 results)
- MATH: CHALLENGE sustained against MY BRIEF (I carried stale v2 regret 710 into the brief; v3 file correctly
  has 719 = 960-241 — owned brief error, kernel clean). All other numbers verified: identities, gate booleans.
- IMPL: CONFIRM (REVISE provably never fires as filed; S-NOISE draws truth-independent; CRN holds per-episode).
- ALT: CONTAINED (payoff-structure rival steelmanned; filed overconfidence mechanism stands; RAND==REF confirms
  zero marginal utility of reference content). Verdicts STAND: RUN PASS + NO-GO.

Quota: CPU-only; GPU still 20098/108000s (refresh 2026-12-05).
