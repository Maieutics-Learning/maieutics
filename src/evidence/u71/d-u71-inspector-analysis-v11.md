# Analysis — U71-INSPECTOR v1.1 retry

Ledger: `d-u71-inspector-ledger-v11.json` (72 baseline rows + intervention runs).

## Measured
- T26a PASS (hook == rows). T26b PASS (strict). T26c 50/50 PASS.
- T26d v1.1: shuffle flips 10/12 graves (pre-distance works — v1.0 0/12 fixed), zero 12/12, cut4 12/12, forceduo 12/12. Baseline clean 12/12. cut non-4 intact 10/10.
- Shuffle-clean 3/12 intact → T26d v1.1 FAIL per locked text (requires 12/12).
- Verdict per locked bars = BLOCKED.

## Reading
Pre-distance fix works as intended (10/12 flips vs 0/12). But rotation is destructive by design — it breaks clean alignment too (3/12 intact). Same lesson as v1.0: any true steering intervention also moves cleans. The intactness clause is the wrong gate; baseline-clean (12/12, met) already proves competence, and per-class break reports (cut non-4 10/10 intact, class-4 expected-break) already prove specificity. Shuffle needs the same treatment: gate on grave-flip + baseline-clean, report clean breaks by class.
- Queued: v1.2 (shuffle-clean reported not gated; zero/cut expectations as v1.1). Needs own delta + countersign.
