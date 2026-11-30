# U71-WANT spec v1.2 (FROZEN, filed BEFORE code)

Countersign: owner "countersign on both (lets keep your adjudication)" on exact v1.2 (premise-u71-want-v1.2.md + u71-want-prereg-proposal-v1.2.md; adjudication KEPT as STANDS).
Delta from v1.1: shuffQ rotation → adjacent-swap only. Queries v1.1 verbatim (sd 0.2, seeds 9300+k/9100+k/9200+k). FEEL/T27 verbatim except T27b control = swap.

## Shuffle (frozen)
shuffQ(qvec, seed): swap dims i,i+1, i = seed % 11. Pre-distance. Same seed stream.

## Gates (frozen)
T27a/b/d/e/f as v1.1 with swap control. Bars: ASK ≥9/12 + clean/sick silent + false-want ≤1/12; else SILENT; BLOCKED on gate fail.
