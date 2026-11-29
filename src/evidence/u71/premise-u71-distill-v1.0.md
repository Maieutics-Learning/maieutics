# Premise — U71-DISTILL single student from F10 vote (v1.0, NOT licensed)

Status: v1.0 DRAFT, NOT licensed. No compute, no driver edit. Next: battery →
patch → re-close → countersign exact version → execute.
Depends on: F10 filed vote ledger (teacher), VH outcome (licenses interest but
this draft does not assume it), F6 kill (teacher-grades-homework objection —
answered in design, not dismissed), frozen U71 bars.

## Project (2-3 lines)
Train ONE single F14-exact-architecture student to mimic the filed F10 vote,
on a disjoint seed pool the members never saw, then evaluate the student alone
on train/held/unfamiliar under frozen bars: can one brain hold what three
brains borrow, or does the student just memorize the teacher's quirks?

## Scope agreement
- Teacher = filed F10 vote (immutable, re-evaluated for identity, never
  retrained). Student = single F14-exact arch (same size as ONE member — the
  compression claim is the point). One student arm, fixed distillation pool,
  fixed eval splits. No architecture search, no temperature sweeps (single
  filed temperature), no second student.
- The F6 objection is a design constraint, not a veto: disjoint-pool training
  (teacher labels on seeds the members never saw) + hard-label-free training
  (vote soft labels only) + unfamiliar eval. If the student still matches the
  teacher only on teacher-seen ground, that is PERSISTS-with-memorization,
  filed as such.
- Locked verdicts DISTILLED / PERSISTS on frozen bars (student must meet bars
  SOLO: probe>=0.70 + gap>=0.05 + ctx>=0.85). No partial-credit verdicts.

## Verified claims (numbers sacred)
- F10: vote 0.8832/0.1395 (train); members individually graved on 8 locked
  seeds; vote rescues all 8 (train, descriptive shape).
- F6: soft q-teacher killed pre-execution (redundancy + teacher-is-judge).
- F5: single-model probe mean 0.5185/median 0.5783 (the solo bar is high).

## Done / Next
Done: v1.0 drafts (premise + proposal). Next: v1.0 battery → countersign →
teacher-identity gate → distill → eval → verdicts → closeout. NO compute until
countersign.

## The ask
Hammer this premise + attached DISTILL proposal v1.0. Verdict (STANDS /
NEEDS-PATCH) + single hardest falsifier that would make a DISTILLED verdict
uninterpretable (did the student learn structure or the teacher's fingerprints?).
<=150 words, numbered. No ELI5.
