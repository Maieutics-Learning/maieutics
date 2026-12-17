# Cheese pilot v15 REREQ — dynamic forgetting during search (EXPLORATORY, frozen pre-run 2026-12-17)

Owner order: "lets see what happens when we delete a certain
percentage of rooms every X steps. Or delete a certain number of
rooms every X steps."

Frozen interpretation (owner shorthand made exact BEFORE the run):

- Dynamic erasure happens DURING THE TEST SEARCH (after the shared
  5000-move learn and cheese drop), not during learning. Applying
  it during learn is a different pilot.
- Every X = 250 test steps (after the move and any collection at
  step 250, 500, ...; only if the run has not just completed),
  a batch of recorded rooms is erased: count reset to 0, exactly
  as v4/v11-v13 static erasure (rooms walkable, discovery order
  retained, re-recorded on revisit, neoRL tile structures updated
  to match). Erased rooms read as unknown (count-0) until revisited.
- Batch size, two matched formulations:
  - dynPct: ceil(5% of rooms with count>0 at that moment).
  - dynFixed: 45 rooms (5% of 900, the first-event size of dynPct).
  The formulations coincide at event 1 and diverge after: dynPct
  batch shrinks as the recorded book shrinks (exponential decay,
  partly offset by re-recording), dynFixed keeps constant
  pressure (linear churn). That divergence is the comparison.
- Room selection: seeded rejection sampling per run,
  rng mulberry32(seed*104729 + 77000 + condSalt) with condSalt
  0 for dynPct / 1 for dynFixed (same initial stream across arms
  within a condition), drawing room=floor(rng()*900) and accepting
  only rooms with count>0, not already chosen this event, NOT the
  mouse's current room, and NEVER a cheese room (owner's standing
  protection rule from v13). Loop stops at batch size or after
  10000 draws (pool exhausted).
- Exposure confound stated upfront: faster arms experience fewer
  events (events = floor(steps/250), capped runs get 20). Rows
  record dynEvents, dynRoomDeletions (room-events erased),
  dynDistinctDeletedRooms, finalRecordedRooms; medians reported.

## 1. Environment and learn (identical v9a-v14)

30x30 grid, seeds 301-320 paired, edge weights uniform int 1..10
seeded mulberry32(seed*104729+77), v1 placement. Shared nav learn
5000 moves, cheese absent (book complete 900/900), one book +
test-start room per seed for all configs (identity-checked).
No static ring erasure in this pilot: books branch untouched.

## 2. Conditions (5 cheeses always)

- full5: untouched book, no dynamic erasure (v9a anchor).
- dynPct / dynFixed: as above.

Test: blind, cap 5000 moves, collect at arrival. Primary metric
total weighted cost to collect all 5; completion alongside.
Oracle per seed: exact min-cost 5-cheese tour (scale reference).
Diagnostics: v13 zone fields computed geographically as before
(no zones erased statically, so they measure traversal only),
backtracks/distinctTestRooms/targetSwitches, plus dynamic fields.

## 3. Arms

7 arms x 3 conditions = 21 configs: nav, wfrontier,
neoRL-v8control, neoRL-log, neoRL-soft, neoRL-logsoft,
neoRL-logsoftAnti (verbatim v13). neoRL-STYLE scope label carries.

## 4. Pre-written readings

- Static-deletion precedent (v11 half-wipe, v13 real14): tally/
  planner arms hurt, stochastic field arms mixed-to-helped
  (unknown slopes). Dynamic reading forks: (a) repeated small
  wipes = repeated beacon renewal — erased rooms attract
  least-visited/frontier/field search wherever they land, which
  may churn the mouse around the map; (b) route knowledge keeps
  breaking (planner known graph re-holes every 250 steps,
  target switches up), costing like a slow barrier.
- dynPct vs dynFixed (paired per arm): matched first event,
  diverging pressure. If late-run forgetting is what bites,
  dynFixed should hurt long-running arms (neoRL, ~2500+ steps,
  10+ events) more than dynPct; if early disruption dominates,
  they tie. Completion + cost, with dynEvents as exposure.
- Control: static holes perturbed its trap (distinct rooms up,
  v13/v14) without completion; dynamic holes may do the same
  (more distinct rooms, still 0/20) or deepen collapse if
  erased-neighbour attraction feeds pacing.
- Re-recording caveat: deletion is temporary per room — a
  revisited erased room instantly regains count>0. This pilot
  measures churn under ongoing forgetting, NOT permanent
  amnesia; permanent-decay variants would need count freezing.

## 5. Verification

Driver cheese-dynamic-v15.js derived from v13 driver (dynamic
event block in the test loop; tile structures updated on erase).
Two runs bit-identical (canonical FNV-pair hash, wallMs excluded).
Identities: learn per seed; full5 rows vs v9a field-exact (all
arms incl. gotAtStep/backtracks/distinct); nav/wfrontier-full5
vs v7; control-full5 vs v8. Dynamic sanity from ledger:
dynEvents == floor(min(steps,5000)/250) for non-completing and
floor(steps/250) for completing runs (events after completion
step excluded by construction); full5 dynamic fields all zero.
Files: this rereq, driver, ledger cheese-dynamic-v15.json,
note after run. Exploratory; licenses no Stage-1/2 claim.
