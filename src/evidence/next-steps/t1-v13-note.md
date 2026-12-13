# T1 v1.3 note — VOID (identity leak; mechanical SIGNAL overruled) + effective-n correction

## Audit numbers (leak-audit script, same wave, filed data only)
- kNN neighborhoods: same-eid majority fraction 1.0; same-(eid,seqno) cross-run twin
  majority fraction 0.964. Example query (wiki-e705, seq 0, margin 0.0214, dots 153)
  retrieves 5 neighbors ALL bit-identical (same eid, seq, margin, dots, outcome) —
  the same trial row repeated across runs. The six "runs" are near-copies (same
  seeds/pipeline → same 28 trial rows on the 8 recurring eids).
- Fixed rules WITHOUT any store: best margin threshold 0.75, best dots 0.679, best
  joint (margin≥0.03 AND dots≥100) 0.786. Live readouts carry modest signal — but
  kNN's 1.0 comes from twin identity, not readout content (0.786 << 1.0).
- v13 shuffled 0.696 (controls genuinely held here — and still the SIGNAL is void,
  because the leak is in the design, not the controls).

## Ruling: VOID (analysis/design flaw class) — mechanical "SIGNAL pilot" OVERRULED
The prereg ladder's SIGNAL conditions fired mechanically (C−B0b lower ≥ half-bar,
McNemar ~1e-13), and adjudication overrules them: every trigger is explained by
twin-retrieval (discordant [48,0]/[42,0] with ZERO C-errors is the fingerprint —
a real memory method makes some errors; only identity lookup is perfect).
Required redesign (not a patch): twin-exclusion (never retrieve same-(eid,seqno)
across runs) + fresh runs with different seeds. With bit-identical runs, exclusion
empties neighborhoods — i.e. THIS filed-data bed cannot test signature memory at
all. That is the finding.

## Effective-n correction to v11/v12 (numbers stand, weight collapses)
- v11/v12 arithmetic verified again (determinism checks passed) — but "leave-one-run-out"
  across near-identical runs ≈ resubstitution: C-eid's priors were 5 identical copies,
  so eid-majority = the copy's modal label. Pooled n=168 overstates evidence ~6×;
  effective n ≈ 28 (one run's worth): C 21/28 vs B0b 20/28 — noise either way.
- Filed verdicts (INCONCLUSIVE, SIGNAL-ABSENT) STAND and strengthen: even less evidence
  than filed. The v12 decoration conclusion is unaffected (it rested on C≈B0b, which the
  twin structure explains even more cheaply).
- Lesson (filed): "repeated tasks" must mean repeated TASK STRUCTURE with fresh
  draws (new seeds/items), never the same rows re-scored. The relational battery's
  H-families (fresh noise, new seeds es3000/3100) were designed exactly this way —
  v13 independently re-derives that requirement. Queue stands: relational battery first.

## What survives v13
- Far-OOD gate 150/150 HOLD (gate logic works). Shuffled-degrades (controls can bite).
- Joint margin+dots rule 0.786 with NO store: Monty's live readouts carry modest
  calibration signal — a calibration claim (not a memory claim) may be filable later
  on fresh-seed data with frozen thresholds. NOT filed now (thresholds were swept
  in-sample — would be tuning; needs fresh data + frozen cuts).

Claim ceiling unchanged: pilot numbers + one voided method, no learner claim.
Post-review + countersign owed.
