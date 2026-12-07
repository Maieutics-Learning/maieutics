# S-resub asymmetry probe mini-prereg v1.0 — PROPOSED (2026-12-08 arc-1-continue order)

Status: PROPOSED v1.0 DRAFT. Licenses NOTHING to fire. Fire needs:
battery-countersign + explicit fire order (1 CPU kernel, same lane as rel-v11).
Spawn: relational-wave learning (rel-v11 note §Unresolved) — R teach resubstitutes
11/12, S teach 0/12. Close-out rule: the closed wave stands (SIGNAL-ABSENT,
merge-ready); this probe clarifies the one open mechanism with another experiment.

## Why (one paragraph)
The relational null is earned (install verified end-to-end), but the single open
mechanism is the teach-arm asymmetry: ramp (linear sweep, es2000) resubstitutes
11/12 while sine (arcsine extreme-clustering, es2100) scores 0/12 on its own
taught windows. Candidate A (wrap-confound): byte-wrap + sparse mapping destroys
sine's extremes — cf. XF wrap-confound (sim-verified) and the boundary-density
distances (R 265/354/364 vs S 777/790/851 — S windows far apart, not learned).
Candidate B (structure-loss): sine structure is genuinely unlearnable at
kind granularity while ramp's sweep survives. This probe discriminates A vs B with
wrap-controlled teaches. Either outcome leaves the relational verdict standing
(kind-level ceiling is construction, not a bug).

## Design (surgery on kaggle-relational-v11.py; same ctor/seeds/pipeline/kill-switch/
E5-48/Stage-3; one variable: teach lists + wrap-controlled families)
- Replicate: R-only teach (es2000) + S-only teach (es2100), resub on taught
  windows. Replication gate: R ≥ 10/12 AND S ≤ 2/12 — else the asymmetry itself
  did not replicate → VOID, no mechanism claim.
- Unwrapped-sine teach: same sine rule, amplitude compressed to a wrap-free byte
  band (e.g. 64..192, fresh seed es3300, disjoint windows). Predicts (A):
  resub RECOVERS (≥ 8/12). Predicts (B): stays ≤ 2/12.
- Wrapped-ramp teach: same ramp rule, slope steepened to force wrap crossings
  inside every window (fresh seed es3300, disjoint windows). Predicts (A): resub
  DIES (≤ 4/12). Predicts (B): holds ≥ 10/12.
- Controls (same kernel): WITHHELD arm (0/72 expected — readout check);
  random-byte anchor (1/12 — sets not indiscriminate); roster-inclusion gate per
  arm (taught ids present or BLOCKED).
- Battery: B1 roster-inclusion + resub floor on R-replicate (substrate check);
  B2 replication gate (R ≥ 10/12 AND S ≤ 2/12); B3 WITHHELD silence (readout
  check). Any fail → VOID, no mechanism verdict.

## Verdict rule
- WRAP-CONFOUNDED = B1–B3 hold AND unwrapped-sine recovers AND wrapped-ramp dies
  (both directions move as predicted).
- STRUCTURE-LOSS = battery holds AND neither wrap-arm moves (|Δ| 95% CI includes
  0 both arms).
- Else UNRESOLVED (mixed — filed with the split numbers, not averaged).
- No relational-signal claim follows either way (kind-level ceiling stands).

## Doubt instruments
- Expectation: wrap-confound 0.60 (boundary-density already measured; XF wrap
  sim-verified; sine extremes + sparse mapping is the obvious suspect).
- Pre-mortem: strongest — unwrapped-sine still dies (then structure-loss, and the
  ramp/sine difference is real, not artifactual — the probe still paid); most
  likely — replication gate wobbles (v11 used one noise realization per family;
  fresh seeds are both the fix and the risk).
- Nearest-failure: XF wrap-confound (simulation stood in for experiment) — this
  probe runs the experiment.
- What would prove this prereg wrong: both wrap-arms move OPPOSITE to prediction
  (the wrap story is backwards and the design misfires — VOID with lesson filed).

## Firewall / bars / cost
- Same lane as rel-v11 (CPU, timeout 7200, enableInternet only if repo lane;
  fail-closed disjoint windows; no ctor/seed/pipeline changes except teach lists).
- Bar: PASS = results + note filed either way. Claim ceiling: mechanism probe, no
  relational claim, no learner claim. Blocked-list untouched.
- Version-bound: v1.0 + rel-v11 baselines; new families/code = new version + new
  order.

## Fresh-eyes pre-review single on this design
- Pre-review 2026-12-08: LICENSE-AS-IS (hardest objection = gated license
  "functionally null" — REJECTED: version-bound approval working as designed;
  design licensed, spend not). Ruling:
  fresh-eyes-arc1-continue-pre-v1-results.md. S-resub LICENSED-as-design.

Execution: DESIGN ONLY. Pre-review single owed → adjudicate → LICENSED-as-design.
Fire NOT licensed (needs battery-countersign + fire order).
