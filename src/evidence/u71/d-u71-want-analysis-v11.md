# Analysis — U71-WANT v1.1 retry

Ledger: `d-u71-want-ledger-v11.json` (36 queries, sd 0.2 pooled gap 0.1142 d0 0.6938).

## Measured
- Calibration HIT band pooled (0.1142 in [0.08,0.12], d0 0.6938 > 0.05) with first-passing sd 0.2. No per-seed tuning.
- Ask: comp 0/12, clean 0/12, sick 0/12. Clean intact 12/12. False-want 0. Gates green (T27a consts, T27d no-English, T27e hooks == emits).
- Per-query: gaps spread 0.004-0.23 (pooled 0.114 hides variance); only 1/6 sampled felt true; stillTied false everywhere sampled (rotation breaks ties).
- Verdict per locked bars = WANT-SILENT.

## Reading
Silence is the noise-proof working (T27b): sd-0.2 composites are rotation-sensitive — shuffle unties them, so the loop correctly calls it noise, not lack. Pooled-gap calibration hits the band on average but not per-query; the loop gates per-query, as designed. To earn ASK, need ties stable under displacement (real Q-COMP geometry, not W4+noise) — queued as WANT-1.2 with real vectors (own delta + countersign). No threshold/bar moves.
