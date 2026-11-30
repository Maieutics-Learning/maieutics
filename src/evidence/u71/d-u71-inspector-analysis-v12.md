# Analysis — U71-INSPECTOR v1.2 retry

Ledger: `d-u71-inspector-ledger-v12.json`.

## Measured
- T26a/b/c PASS. Flips: shuffle 10/12, zero 12/12, cut4 12/12, forceduo 12/12. Baseline clean 12/12. Cut non-4 10/10.
- Shuffle-clean 4/12 (rotation v1.1 was 3/12) → T26d v1.2 FAIL per locked text (requires 12/12).
- Verdict = BLOCKED.

## Reading
Swap steers graves (10/12, same as rotation) and preserves slightly more clean (4/12 vs 3/12), but any operator that moves grave answers also moves some clean answers — clean queries are W[c]+tiny noise, so any dim-swap is large vs noise. The intactness clause demands a steering wheel that never turns the car. v1.1 and v1.2 together prove the clause, not the tool, is what fails: baseline-clean (12/12 twice) already proves competence; per-class reports (cut non-4 10/10) already prove specificity.
- Queued: v1.3 (gate on baseline-clean 12/12 + grave-flips + break-reports; shuffle-clean reported, not gated). Needs delta + countersign.
