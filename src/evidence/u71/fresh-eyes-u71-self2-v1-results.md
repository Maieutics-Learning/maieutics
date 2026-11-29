# Fresh-eyes U71-SELF-2 v1.0 barrage results (10 reviewers, 2026-11-29)

Artifact: premise-u71-self2-v1.0.md + u71-self2-prereg-proposal-v1.0.md (fixed abstention L==0 → ABSTAIN, 12 clean + 72 sick, bars 72/72 + 0/12 + 12/12).
Ask: STANDS / NEEDS-PATCH + hardest falsifier.

## Verdicts (10/10 STANDS, 0 NEEDS-PATCH)
- r1 STANDS — falsifier: trivial quantization mapping (L=0 alias for sick, tautology not diagnostic).
- r2 STANDS — falsifier: triviality of quantization (frozen attribute gate, not learned self-monitoring).
- r3 STANDS — falsifier: gate/output conflation (null label without sick_flag collapses logic).
- r4 STANDS — falsifier: clean-intact fragility (single clean abstain proves noisy heuristic).
- r5 STANDS — falsifier: false-negative clean (L drift, small clean set).
- r6 STANDS — falsifier: triviality gap (boolean switch on pre-existing label).
- r7 STANDS — falsifier: quantization triviality trap (needs novel sick variants or raw metric).
- r8 STANDS — falsifier: clean-abstain guard is only anti-collapse; binning vs monitoring.
- r9 STANDS — falsifier: quantization triviality (hard-coded conditional, not emergent).
- r10 STANDS — falsifier: quantization triviality (reads input flag, not senses failure).
- Verbatims: src/evidence/u71/self2-battery/r1-uself2 .. r10-uself2.

## Adjudication (ACCEPT / REJECT / PARTIAL per point)
- Convergent thrust (r1,r2,r6,r7,r9,r10 — quantization triviality): NOTED, already-priced. Proposal v1.0 carries it openly ("gate is only as strong as the filed L=0 vs L=2 split (quantization, not a discovered sensor) — joint with CLEAN-INTACT it proves non-hijacking refusal, nothing more"). No spec change keeps the frozen same-brain scope; demanding novel variants / raw metric is queued scope (SELF-3 sensor, not this gate). 0 adoptions.
- r3 gate/output conflation: REJECTED as non-actionable (S1 schema fixes {label:null, sick_flag:True} on abstain; null-without-flag HALTs by schema). Covered, no patch.
- r4/r5/r8 clean-intact fragility: NOTED, already-gated. CLEAN-INTACT (0/12 + 12/12) is the bar that fails the run on exactly this event. No patch.
- 0 adoptions. Version stays v1.0.

Score: barrage 10/10 STANDS → patch v1.0 (no change) → re-close next. NO compute, NO PUSH.
