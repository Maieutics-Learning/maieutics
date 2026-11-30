# U71-INSPECTOR spec v1.1 (FROZEN, filed BEFORE code)

Countersign: owner "go ahead and run" on exact v1.1 (premise-u71-inspector-v1.1.md + u71-inspector-prereg-proposal-v1.1.md).
Delta from v1.0: T26d v1.1 only. T26a/b/c verbatim. S0/S1/S2 unchanged except shuffle definition.

## S3 gates T26a-d v1.1 (HALT)
- T26a loop-wrote-it (unchanged): hook lines == trace rows, renderer never writes.
- T26b no-English-in-loop (unchanged, strict).
- T26c determinism (unchanged): same seed → bit-identical, 50 repeats.
- T26d v1.1 intervention-causality (REPAIRED): shuffle = pre-distance displacement perm (rotate query vector by seed, same construction as want-v1.js shuffQ) — must flip ≥1 grave. Per-op clean expectations frozen: shuffle-clean 12/12 intact; baseline clean 12/12 intact; zero-break expected (any clean may break); cut4-break expected confined to class-4 (other 10/12 intact); forceduo constructive (grave flips by construction, clean baseline reported separately). PASS iff all hold. Fail = HALT (BLOCKED).
- Bars (frozen): INSPECTOR-OPEN iff trace live on all 3 graves + T26a/b/c + T26d v1.1 green + baseline clean 12/12; else BLOCKED. Descriptives: rows/query, flip rates, sensor curves.

## Provenance
New files: this spec + module patch (shuffle pre-distance only) + ledger + analysis + closeout. No other changes. NO Kaggle, NO PUSH without order + PAT.
