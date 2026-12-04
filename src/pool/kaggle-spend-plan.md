# Kaggle spend plan (verified 2026-11-13)

Facts (live API + docs attempt): GPU 49.039/108000s, TPU 0/72000s,
refresh 2026-11-14T00:00Z, weekly cadence (7-day steps), flat grant =
use-or-lose (no rollover). Docs page + Wayback are JS shells — policy text
not re-fetched; weekly use-or-lose is the long-standing documented behavior
and the safe assumption either way.

Budget, rest of November:
- Window 0 (now → Nov 14 00:00Z): ~30h GPU + ~20h TPU, ~0 used. Mostly
  expires unused — accepted (free). Spend ~0.1h: GPU lane smoke only.
- W1 Nov 14→21: 30h GPU + 20h TPU. Torch port dev (CPU, 0 GPU) + arch-hinge pilot (~2–5h GPU).
- W2 Nov 21→28: 30h + 20h. Full arch comparison + scale past h96 (~15–25h GPU).
- W3 Nov 28→Dec 5: 30h + 20h. Reserve for Phase-3 follow-ups.
- TPU: one XLA smoke; deprioritize on friction (lane already downgraded once).
Discipline: submit Sat–Mon, 5h buffer, never save across Saturday midnight.

Constraint: TinyNN harness is JS/browser — Kaggle Python kernels cannot run it
(no benefit porting mid-experiment; bit-identity would break). Phase 3 and
transfer stay LOCAL (0 pool). Kaggle funds only the torch-arch/scale hinges.

## Strategic pivot (user-ordered 2026-12-02, authorization pregranted)
- The Big Monty fork is now the MAIN FOCUS. Local browser work serves in a
  SUPPORT role: sensor batteries, per-sense characterization, firing snapshots,
  and co-firing/coverage analyses that feed Monty-side work — not ends in
  themselves.
- The Constraint above stands as a technical fact (Python kernels cannot run
  the JS harness; porting breaks bit-identity), but its consequence changes:
  local findings must be re-expressed in Monty-ingestible form (sensor
  definitions, firing tables, evidence formats) so the fork can consume them,
  rather than local work pretending to be the destination.
- Open prereqs (filed, not assumed): fork location/branch; vault re-auth
  (poolKeys currently empty — secrets live with the user); quota state past
  the Dec-05 refresh; scope of any Python port (only where bit-identity is
  not required). No Kaggle submit without explicit per-submit order.

## Quota update (user-stated 2026-12-04, Observed as user statement, not live-probed)
- 6 Kaggle accounts x 30 GPU-hours each (~180h/week pool). Standing per-submit
  order for the W11 voxel-scale kernel (CPU, ~5 min, 0 GPU) confirmed twice
  ("Go for it" x2, second with this quota note). Next capable session: probe
  live quota first (these numbers are user-stated, not metered), then submit
  scratch/kaggle-w11-voxels.py.
