# Bonus cheese pilots v1–v15 + v9b/v9c — synthesis (2026-12-17)

Synthesis of all filed bonus runs (canonical env: 900 rooms,
learn 5000 cheese-absent, blind 5-cheese test, seeds 301-320
paired, weighted edges from v6; per-run notes under
src/evidence/stage1/, index boxes in index.html Stage 1 bonus
experiments). Exploratory; licenses no gate. Gated track for
context: Stage 0 GREEN; Stage 1 PASS on v4.0 discovery track
(48-node bench, decoder-side recovery) — cheese runs never
measured clustering.

## Per-run lessons (one line each)

- v1: least-visited greed finds cheese unaided but ~18x oracle
  steps (1214.5 vs 67.5) — works, no route sense.
- v4: half-book wipe triples greedy search (1283 -> 3479.5
  steps) — raw count book has no redundancy.
- v5: Dijkstra frontier planner nearly unaffected by half-wipe
  (477.5 full / 494 half) — planning routes around damage.
- v6: cheapest-next-door greed loses paired 5-15 — local step
  cost minimization is not route minimization (unknown goal).
- v7: wfrontier beats nav on weighted cost 17-3 (5328 vs
  7111.5), steps tied 10-10 — planner advantage lives in cost.
- v8: saturating argmax tile field collapses 0/20 — smooth
  field + deterministic choice = pacing trap.
- v9a: log + softmax + anti-pacing rescues completion
  (logsoftAnti 20/20, backtracks 1176 -> 39.5) but still loses
  cost paired to nav 7-13, wfrontier 6-14.
- v9b: first TD(GVF) build 0/20 — edge term swamped TD field
  10-100x (scale error, frozen pre-run) + argmax trap; learned
  values themselves predictive (corr .554).
- v9c: both traps fixed (edge removed; anti = fieldSD) ->
  tdPureAnti 17/20, backtracks 0, beats deranged shuffle null
  17-0 (p=0.000015): TD content demonstrated. Still loses cost
  (nav 6-14, wfrontier 3-17, logsoftAnti 7-13). tdPure no-anti
  0/20 proves anti separately necessary.
- v10: learn-depth toxicity — 20000 learn steps collapse
  count-field mice (control 14/20 -> 0/20; log 20/20 -> 2/20);
  refs flat. More accumulation, worse field.
- v11: half-book ablation — nav-half collapses (20-0 paired);
  wfrontier/logsoftAnti most robust; soft paradox (6/20 ->
  14/20 under deletion: wiped rooms read as unknown = slope).
- v12: erasure shape decides sign — near-goal wipe helps all
  arms paired (beacon); ring wipe hurts all (moat) except
  logsoftAnti. Small targeted loss advertises the goal.
- v13: phantom erasures indistinguishable from real ones
  (first entry phantom-majority = geography; decoy tax paid
  paired by every arm) — absence in a counts book has no cause.
- v14: told cheese rooms — planners near-oracle (nav-told
  1.496x oracle beats wfrontier-told 1.7415x paired 18-2);
  field mice rescued to 19/20 but at 10-14x oracle cost.
- v15: wipes DURING test collapse completions (nav 20/20 ->
  14/20 or 11/20); logsoftAnti holds 18-19/20; percent-vs-fixed
  rule NS (exposure feedback dominates rule detail).

## Cross-cutting findings

1. Three axes dissociate repeatedly: completion, pacing
   (backtracks), route efficiency (weighted cost). Fixing one
   does not fix others (v9a, v9c; v7 steps tied, cost not).
2. Local rules miss global structure: greedy least-visited,
   cheapest-edge, and argmax field-following all lack route
   commitment; multi-hop planning over the learned map is the
   consistent efficiency/robustness winner (v5, v7, v14).
3. Memory substrate quality > memory quantity: raw counts
   saturate (v8/v10), fragility under wipes (v4/v11/v15),
   erasure geometry flips sign (v12), missingness carries no
   provenance (v13). Background TD over multi-resolution codes
   learns predictive spatial values from the same trajectory
   (v9c corr .554, shuffle-decisive) — a better substrate, not
   yet an efficient policy.
4. Traps are structural + scale-sensitive: deterministic
   argmax on smooth fields paces/2-cycles for hand and TD
   fields alike (v8, v9b, v9c-tdPure); remedies are stochastic
   choice, anti-pacing with memory, or planning — and every
   combined-drive score must be scale-audited (v9b: the
   largest term silently became the policy).
5. Knowledge only pays through the decision rule: told goals
   make planners near-oracle and fields merely slope-guided
   (v14). Representation and selector are separate problems.
6. Graceful degradation has a recipe: unsaturated field +
   stochastic/anti-pacing choice (logsoftAnti robust in
   v11/v12/v15) or replanning around damage (wfrontier).
   Deterministic greedy degrades worst.

## For the self-learning / self-directed system

The pilots support a three-part architecture, none of whose
parts can substitute for the others:
(i) latent-learning substrate — background TD over
multi-resolution codes (v9c) beats raw counts (v10 toxicity,
v4 fragility) as what gets stored;
(ii) behavior harvesting — priority-weighted drives with
scale-matched amplitudes, anti-oscillation memory, and
stochasticity available (v8/v9a/v9b/v9c);
(iii) commitment/planning layer — multi-hop routing over the
learned map for efficiency and damage tolerance (v5/v7/v14).
Field-following alone caps at "finishes, wanders expensively"
(v9a/v9c). Memory policy needs normalization (depth), shaped
or absent live forgetting (v12/v15), provenance for absence
(v13), and redundancy (v4).

Not tested anywhere in the bonus runs: choosing what to
learn or attend (learn policy was always externally fixed
nav; test task always externally set). Blocked items stand
unchanged: no live decider, no sensor-to-rule loop, no
memory/policy/budget writes. The bonus program de-risks
substrate and selector choices; it does not advance the
self-direction claim itself.

## Did we get what we wanted? Do future steps change?

Wanted (bonus purpose): route cost, deletion, weighted
planning, tile steering, learning depth, decoys, and the
neoRL TD build — yes, delivered as frozen bit-identical
paired measurements with mechanisms named. Best simple mice
per axis are now known (wfrontier: cost; logsoftAnti:
completion/robustness; tdPureAnti: learned-value completion).
Not obtained: any learned arm beating the planner on cost;
a normalized/depth-safe count field; any autonomy result.

Future steps change in design inputs, not in gating:
- Stage 2/B1 preregs should inherit: comparison-only bars +
  reward/permutation nulls (house rules), a pre-fire
  scale-commensurability audit for any summed drives (v9b),
  anti-pacing/stochastic defaults for field steering, planner
  where cost matters, TD-or-normalized substrate for long
  learning, no unshaped live wipes, provenance bits for
  missingness.
- Bonus candidates if ordered (each new pilot): field-scale
  edge reintroduction for TD (efficiency gap), count-
  normalized field (v10 fix), half-book tdPureAnti, anti
  sensitivity, constant-value control under non-trapping
  harvest.
- Unchanged: Stage 1 PASS scope (48-node bench, decoder-side
  recovery), Stage 2/B1 gating (own prereg + countersign +
  fire order), blocked items, no push without order + PAT,
  Gemini battery leg quota-owed.
