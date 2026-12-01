# DRAFT discussion note (NO builds, 2026-11-30): grounding — imposed switches vs self-directed learning

Status: discussion only. No paradigm, metric, bar, or spend licensed. Pre-countersigning note per auditor round-2 priority item 5. Deepest thread; scheduled BEFORE any post-Q3 wave commits large compute.

## The distinction (adopted from the auditor)

Filed F1/Q3 tests use experimenter-imposed switches: we tell the system when the regime changed, then score whether it responds. The program vision is a self-directed learner: the system itself encounters something it cannot adequately explain, predict, or learn; recognises its understanding is inadequate; decides the discrepancy matters; and changes its learning behaviour accordingly. A validated switch detector would not, by itself, evidence that capacity. Switch response and learning redirection are different claims.

## What already exists (and why it is not the answer yet)

- Gap-declaration spec (deepest unexecuted item): `src/evidence/synthesis/gap-declaration-spec.md` — DRAFT design, no runs. Tests detection -> declaration -> investigation: notice a rule-novel cluster unassigned, bind with timestamped prediction, spend fixed budget, produce a student that passes a rival exam never seen; plus abstention (spend nothing, declare nothing when nothing is novel). Unit of evidence: prediction -> commitment -> investigation -> independent exam -> verification (>=8 blinded loops + generational trajectory). Families: A (mastered), B (same surface, different binding rule), D-decoy (surface-shifted, rule-identical — declaring D is FP by construction). Metrics: detection sensitivity, FP rate (fixed-N clean opportunities, Wilson upper bound below ceiling), investigation efficiency vs random + oracle gap, H-accuracy diagnostic. Nothing in this spec is licensed; it is the starting point for the discussion, not its conclusion.
- Standing restraints that bind the discussion: thread-2 use-vs-presence ambiguity (no signal vs signal-unused unseparated — overlap measures reads, two measures outcomes); thread-3 observation rule (no sensing language in observation rows pre-Q3); detection-only Q3 claims stay detection-only.

## Questions the discussion must settle (before any grounding prereg is drafted)

1. What counts as self-generated ground truth (not experimenter-imposed)? B-family novelty is still rival-imposed. What would make the ground truth the system's own (prediction failure it declares, budget it requests, exam it has not seen)?
2. What separates worth-investigating uncertainty from the rest? Abstention and low-confidence flags are free; paid declarations must separate them (FP-rate gate is the model, but the ceiling and N must be re-derived for the grounding diet).
3. What observation language is licit pre-validation? v1.3 restraint (EXPOSED licenses only the v1.4 freeze proposal) is the template: no grounding claim enters paper/index until its prereg passes.
4. Does grounding block Q3? No. Q3 tests the switch-detector claim it actually makes. Grounding may expose a deeper weakness in how the biological problem has been defined (detecting imposed change vs directing one's own learning), but it does not retroactively invalidate a Q3 pass — it scopes what a Q3 pass means.
5. What is the cheapest discriminating grounding probe (analogous to F15's 25-epoch control and U69's floor probe)? The discussion must name a probe that can kill a bad grounding paradigm before a generational (G1->G3, >=8 loops/round) spend.

PROPOSAL: hold the grounding discussion explicitly after Q3 preregs freeze but before any post-Q3 wave is licensed. Output of that discussion is a question list + a probe sketch, not a battery. Any grounding battery/prereg needs its own countersign.
