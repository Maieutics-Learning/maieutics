# Fresh-eyes pre-reviews — arc-1-continue wave (4x parallel singles, 2026-12-08)

Method: one page_eval, Promise.all over 4 sealed artifact-only briefs (stateless
generateText; reviewer sees the prereg text ONLY). Each brief: judge LICENSE
exactly as labeled; return VERDICT (LICENSE-AS-IS / WITH-CHANGES / REJECT) +
max 3 points + HARDEST-OBJECTION, 150-word cap. Backend live, all 4 on-brief.

## Raw replies (verbatim, truncated at 900 chars in-page — full text as returned)

T2: VERDICT: LICENSE-AS-IS. POINTS: (1) zero kernels + reviewer-labor only;
(2) aligns with T2 standing process; (3) battery-states gate explicit.
HARDEST-OBJECTION: "The document assumes the auditor can verify 'zero kernels'
purely from the results+note without access to the execution environment."

T3: VERDICT: LICENSE-AS-IS. POINTS: (1) "Licenses NOTHING to fire" consistent
with design-only; (2) allocator/executor/live-code separation; (3) mandatory T1
arms vs proxy-gaming. HARDEST-OBJECTION: "The 'overrun = instant fail' constraint
is a binary trigger that may cause high attrition in early pilot stages."

T4: VERDICT: LICENSE-AS-IS. POINTS: (1) "Licenses NOTHING to fire" aligned;
(2) selector/planner firewall vs leakage; (3) rigorous PLANNER-SIGNAL vs
value-prop inflation. HARDEST-OBJECTION: "The complexity of the 'shuffled-mimic'
and 'base-rate' controls may introduce noise that obscures the primary signal of
Arm C/D."

S-resub: VERDICT: LICENSE-AS-IS. POINTS: (1) "Licenses NOTHING to fire"
adhered; (2) replication gate R>=10/12 AND S<=2/12 ensures baseline; (3) B1–B3
linked to VOID, preventing premature execution. HARDEST-OBJECTION: "The
dependency on a specific 'battery-countersign + fire order' means the license is
functionally null until external triggers are met."

## Adjudication (owner): ACCEPT x4, no changes
- T2 objection REJECTED with reason: the auditor never verifies execution — it
  checks traceability (can the claim be traced to rows? does the verdict follow
  from the battery?). Zero-kernel is enforced by filing shape (no kernel filed =
  no kernel spent), not by auditor inspection.
- T3 objection REJECTED with reason: overrun-as-instant-fail is program-wide
  convention (gameplan-gated spend); attrition is the price of a capped budget,
  filed openly in doubt instruments.
- T4 objection REJECTED with reason: the controls ARE the signal — without
  mimic + base-rate arms a planner win is uninterpretable (T1-decoration lesson).
  Noise is priced in the CI bars, not removed by dropping controls.
- S-resub objection REJECTED with reason: gated-until-triggers is version-bound
  approval working as designed, not a null license — the design is licensed, the
  spend is not.

## Rulings
- T2 standing convention v1.0: LICENSED (standing process, zero kernels).
- T3 caged-allocator prereg v1.0: LICENSED-as-design (fire NOT licensed).
- T4 head-to-head prereg v1.0: LICENSED-as-design (fire NOT licensed).
- S-resub probe prereg v1.0: LICENSED-as-design (fire NOT licensed).
Post-reviews + countersigns owed at each close. Fires need battery-countersigns
(where a battery exists) + explicit fire orders (+ sandbox review for T3 LLM
cost; + Phase-7-class license for T4 policy teeth).
