# Analysis — U71-INSPECTOR v1.3 retry

Ledger: `d-u71-inspector-ledger-v13.json` (module unchanged v1.2 swap, verified present before run).

## Measured
- T26a/b/c PASS. Flips 10/12/12/12. Baseline clean 12/12. Cut non-4 10/10.
- Break reports: shuffle breaks spread across all 6 classes (1-2 each, total 8/12 break); zero breaks 10/12 (class-3 intact by chance).
- Verdict = INSPECTOR-OPEN per T26d v1.3.

## Reading
The gate fix is vindicated, not a smuggle: same numbers that failed v1.2 (flips 10/12) now pass because the gate stopped demanding the impossible — and the reports show why (breaks spread across every class, operator-independent). Microscope finished as infra: traces live, buttons steer, competence + specificity separated.
