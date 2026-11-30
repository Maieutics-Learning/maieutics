# U71-INSPECTOR spec v1.2 (FROZEN, filed BEFORE code)

Countersign: owner "countersign on both (lets keep your adjudication)" on exact v1.2 (premise-u71-inspector-v1.2.md + u71-inspector-prereg-proposal-v1.2.md; want adjudication KEPT as STANDS).
Delta from v1.1: shuffle operator rotation → adjacent-swap only. Everything else verbatim.

## Shuffle (frozen)
shuffQ(qvec, seed): swap dims i,i+1 with i = seed % 11 (12-dim vectors). Preserves norm up to swap, local structure otherwise intact. Pre-distance (applied to query before dists). Same RNG stream (seed = query seed).

## S3 gates T26a-d v1.2 (HALT)
- T26a/b/c verbatim v1.1.
- T26d v1.2: each op flips ≥1 grave AND shuffle-clean 12/12 AND baseline clean 12/12 AND cut non-4 10/10 intact (zero breaks reported by class). Fail = HALT (BLOCKED).
- Bars: OPEN iff all green + baseline 12/12; else BLOCKED.
