# Cheese pilot v10 REREQ — learn-steps sweep: not enough / just enough / too many (EXPLORATORY, frozen pre-run 2026-12-16)

Owner order: run not-enough / just-enough / too-many steps to see
if it narrows it down. Factor varied: LEARN-phase moves (shared nav
policy, cheese absent). Everything else follows v9a exactly.
Exploratory; licenses no Stage-1/2 claim. No ablation anywhere.

## 1. Budgets (grounded by a learn-only probe run pre-freeze)

Probe (nav learn trajectory replicated, seeds 301-320): first step
reaching all 900 distinct rooms — median 2265.5 (min 1920, max 3318).
Distinct rooms known: at 1000 moves median 712 (min 633, max 774);
at 2000 median 897; at 5000 all seeds 900/900.

- LOW 1000 moves = "not enough": ~79% of rooms known, ~188 unknown
  (V2 frontier OVF is active for neoRL arms for the first time in
  the weighted series; book fragmented).
- MID 5000 moves = "just enough": complete book 900/900 for every
  seed (2.2x the median cover time; the v6-v9a protocol value, so
  MID rows anchor field-exact to v7/v8/v9a — see §4).
- HIGH 20000 moves = "too many": coverage identical to MID (900/900
  every seed in probe); only visit-count depth differs (~22 visits
  per room vs ~5.5 at MID). This is the clean count-depth contrast.

## 2. Arms (per budget; learn is shared nav per seed-budget)

nav, wfrontier (v7 verbatim), neoRL-v8control (sat+argmax),
neoRL-log (log field+argmax), neoRL-logsoftAnti (log+softmax
beta=10+anti penalty) — neoRL variant definitions verbatim from
v9a (salts streams included). neoRL-soft and neoRL-logsoft arms
from v9a are NOT carried (scope: steps factor on the
control -> log -> logsoftAnti chain; disclosed).

15 configs: 3 budgets x 5 arms. Test phase identical to v9a:
full learned book (no ablation), blind 5-cheese drop at placement
rooms, test cap 5000 moves, primary metric total weighted cost,
completion alongside, oracle per (seed, budget) from that budget's
test start room. Diagnostics backtracks/distinctTestRooms as v9a.

## 3. Pre-written readings (what each pattern narrows down)

- Jump LOW->MID, flat MID->HIGH (within arm): coverage was the
  binding variable; extra steps past complete are inert.
- MID->HIGH still moves results (either direction) at identical
  900/900 coverage: count depth itself matters (deeper saturation
  vs smoother field), independent of coverage. Watch control vs
  log divergence across MID->HIGH for the saturation signature.
- neoRL arms relatively BETTER at LOW than MID (where V2 frontier
  is active and counts are shallow): incompleteness paradox,
  same family as v8 neoRL-half > neoRL-full.
- nav/wfrontier budget response is the mouse-independent baseline:
  their LOW->MID gain prices pure coverage; neoRL excess over
  that baseline is the arm-specific steps effect.
No post-hoc budget/arm additions after seeing results; any new
constant = new pilot.

## 4. Verification

Driver cheese-weighted-steps-v10.js derived from v9a driver
(learnShared parameterized by budget; same variant code).
Two full runs bit-identical (canonical rows+byConfig+paired hash,
wallMs excluded). Identity checks in ledger: learn identity
across arms within each (seed, budget); nav-5000/wfrontier-5000
vs v7 field-exact; neoRL-v8control-5000 vs v8 neoRL-full
field-exact; neoRL-log-5000 and neoRL-logsoftAnti-5000 vs v9a
ledger rows field-exact (incl. gotAtStep, backtracks,
distinctTestRooms).
Files: this rereq, driver, ledger cheese-weighted-steps-v10.json,
note after run.
