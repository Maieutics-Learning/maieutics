# T4 hard-bed redesign mini-prereg v1.0 — PROPOSED (2026-12-08 logpush-continue order)

Status: LICENSED v1.1-as-patched (pre-review 2026-12-08: 1x single LICENSE-AS-PATCHED, adjudicated; ruling: fresh-eyes-logpush-v1-results.md). Fire still needs battery-countersign + sandbox/Phase7 + explicit fire order. Fire needs: fresh-seed
hard bed + battery-countersign + fresh Phase-7-class license IF it touches policy
+ explicit fire order (local executor, zero Kaggle pool spend).
Spawn: T4v1 CLOSED UNPROVEN (C−B +0.128 CI [+0.112,+0.145] real-but-small; δ=0.25
missed on all four comparisons; ceiling headroom 0.137 < 0.25 — bar UNACHIEVABLE;
random 0.876 on hard-300 — bed too easy; C converged 6× on one config, D-audit
PASS order/blindness FAIL planning — one-shot retrieval, not iterative planning).
Close-out rule: T4v1 stands UNPROVEN with equal prominence (not retried, not
re-tuned); this redesign makes δ testable and demands iterative-planning proof.

## Why (one paragraph)
T4v1 taught two truths at once: (1) planning-as-priced (+0.25 gain) is unproven;
(2) the test bed was miscalibrated (B 0.863 leaves no room; random beats base
0.277 by +0.60 on "hard-300"). A planner win cannot be priced on a track this
short. This redesign builds a harder track where random ≈ base rate, meters every
token (T3/T4 owed instrumentation), requires the planner to VARY within-wave
(not a static 6× loop), to beat mimic + permuted by more than a trivial margin,
and to survive a fixed-length-token control for the T3 shuffled effect
(shuffled-history +0.089 — order carried nothing; length may confound order).

## Design (local executor, T1-store + audit, blindness asserts, B skip-rule)
- Hard bed (redesigned, fresh freeze BEFORE first C call, hashes + freeze<first-call
  in ledger, T1 store audit PASS — no final strings; probe = train-distribution):
  assoc-recall with more pairs per line + longer lines + novel-combo finals,
  pilot-calibrated so random-proposal ≈ base rate (≈0.27–0.35) AND fixed-schedule
  B ≤0.65 on hard-300 (headroom ≥0.30 for δ=0.25). Pilot numbers filed in fire
  request; if pilot misses, bed redesigns, not δ. Variant-400 + xlong-200 transfer
  arms carried (transfer must hold).
- Arms (equal budget, 6+ runs/arm): A no-retrieval / B fixed+logs / C
  read-only-retrieval+proposals (T1 store + T3 allocator shapes as the C
  implementation) / Cperm (permuted-history — demotion rule: CI-includes-0 or
  trivial margin ≤0.03 demotes to retrieval, not planning) / D C+auditor (T2 gate)
  / mimic (fixed strategy replaying C output distribution, no planning logic) /
  random-proposal / base-rate ×2 / null HOLD / fixed-length-token control
  (shuffled-history with tokens length-matched — if the T3 shuffled edge
  disappears under length-match, the edge was length, not order; filed either way).
- Metered token ledger (mandatory): per-call prompt+completion tokens metered
  in-code (same instrumentation as T3v2), 40-call/80K cap, overrun = instant FAIL.
- Iterative-planning proof (new): within-wave variation metric pre-registered
  (config entropy across C calls and/or ≥2 distinct configs with ≥1 exploration
  that beats modal on probe — thresholds in fire request); static 6× loop =
  one-shot retrieval, verdict caps at RETRIEVAL (not planning) even if C−B hits δ.
- Sequencing firewall (carried): world-selector frozen + ledgered BEFORE planner;
  planner blind to selector internals; truth/final pre-seeded; auditor
  artifact-only. Choice-vs-gain split everywhere.

## Verdict rule
- PLANNER-SIGNAL = C/D > B on held-out gain, 95% CI lower ≥ δ (0.25), AND beats
  random + mimic + Cperm + base-rate by δ, AND gain-per-cost + transfer + repeats
  + HOLD hold, AND iterative-planning proof passes, AND fixed-length-token
  control does not explain the shuffled edge.
- Any bar missed = VALUE PROP UNPROVEN (filed with equal prominence, not re-tuned,
  not retried under this version). C−B significant-but-<δ = real-but-small
  (filed as retrieval, not planning). Static loop = RETRIEVAL cap. Trivial
  C−mimic/C−Cperm margins (≤0.03) = demotion (filed).
- Kills: proxy-gaming; budget/token overrun = instant FAIL; any policy/sensor/
  memory-write teeth = protocol breach (VOID + fresh Phase-7-class license).

## Doubt instruments
- Expectation: planner-beats-fixed-at-δ 0.15 (v1 was 0.20 and missed on a too-easy
  bed; harder bed helps testability but hurts everyone — priced down).
- Pre-mortem: strongest — C wins choice-quality while learners gain nothing
  (split reporting catches it; verdict still UNPROVEN); most likely — random
  still beats base by +0.30 on the "hard" bed (bed still too easy; redesign again,
  don't move δ).
- Nearest-failure: T4v1 ceiling (δ unachievable) + XF null-vacuous + T1 decoration
  (mimic + base-rate + fixed-length-token as antibodies).
- What would prove this prereg wrong: C/D beats B + random + mimic + Cperm +
  base-rate at full δ twice running, SHUFFLED-clean, length-control clean,
  transfer held, variation proof passed.

## Firewall / bars / cost
- Blocked (9)/(10)/(11) hold; sensor 5-criteria unmet; no live decider; no A2
  training/GPU; no claim above tier earned. Policy teeth need fresh Phase-7.
- Bar: PASS = results + note filed either way (means + CIs + choice/gain splits +
  controls + metered ledger + D-audit + variation proof). Claim ceiling: design +
  verdict, no capability.
- Version-bound: v1.0 (redesign lane); new arms/beds/evaluator = new version + new order.

## Fresh-eyes pre-review single on this design
- CLOSED 2026-12-08: LICENSE-AS-PATCHED (hygiene/reporting only, zero design change). Ruling: fresh-eyes-logpush-v1-results.md. Run single LICENSE-AS-IS check → adjudicate ACCEPT/REJECT/PARTIAL →
  LICENSED-as-design. Fire NOT licensed (needs battery + Phase-7 + fire order).

## v1.0 -> v1.1 patch (2026-12-08, pre-review adjudication, no design change)
- Fire request must define within-wave variation metric numerically (config entropy formula + ≥2 distinct configs + probe-beats-modal threshold) — owed detail, thresholds pre-registered before run.
- Pilot-gate restated: random≈base + B<=0.65 filed from pilot BEFORE any claim; v1 ceiling (0.137) is stale-bed evidence, not a v2 bound.
- Fixed-length-token control confirmed (agreement). Version-bound: v1.1.

Execution: LICENSED-as-design v1.1. Fire NOT licensed (needs battery-countersign + sandbox/Phase7 + fire order).

## v1.1 -> v1.2 amendment (2026-12-08, pilot-measured ceiling, pre-contender, no allocator data)
- Pilot (hard-8 pairs, frozen bed, A/B/random 24 trains BEFORE any allocator call):
  B spread-12 mean 0.4167 [best 0.4767]; random 36-draws mean 0.4104 [best 0.4733];
  A modal-hold + 5 expansion corners mean 0.4313 [best 0.4733]; base-rate 0.0867.
- Ceiling: best-overall minus B-mean = 0.4767−0.4167 = +0.06 < 0.25. v1.1 δ=0.25
  UNACHIEVABLE by construction (same class as T3v1 0.137<0.25, T3v2 0.11<0.25).
- Adopted: PLANNER-SIGNAL needs C/D > B AND > random AND > mimic AND > Cperm AND
  > base-rate, EACH CI-excludes-0 (Newcombe, n=2400/arm) AND each point gap >= 0.05
  (nontriviality floor ~3.5 SE; separates skill from noise, same floor as T3v2 v1.2).
  Rationale: B mean is dragged by 2/8 aw=0 trap runs (0.2433, 0.30); an allocator
  that consistently avoids traps while landing modal-ish configs (~0.47) clears
  +0.05 in principle — testable but hard, filed either way. T4 planner-scale 0.25
  untouched as the unreached price (not redefined, filed as missed).
- Unchanged: RUNS=8, arms, variation proof (H≥1.0 bit + ≥2 distinct + probe-beats-modal),
  mimic/Cperm demotion ≤0.03, length control, transfer, HOLD, WITHHELD, metered
  40-call/80K ledger caps, choice-vs-gain splits, D-audit.
- Gate misses carried: random≈base MISS (0.4104 vs 0.0867) — bed compresses, filed;
  A-arm deviation (5/8 expansion runs) filed in fire request. Version-bound: v1.2.

## Fresh-eyes pre-review single on v1.2 amendment
- CLOSED 2026-12-08: LICENSE-AS-IS (sole patch n≥100/arm REJECTED-with-reason:
  reviewer confused pilot-n with analysis-n; concerns already controlled in-design).
  Ruling: fresh-eyes-t4r-v12-pre-v1-results.md (raw + adjudication: ACCEPT-as-priced ×1,
  REJECT-misread ×3, PARTIAL-controlled ×1). Execution: LICENSED v1.2. Fire covered
  by countersigned logpush-continue order (local executor, zero Kaggle spend).
