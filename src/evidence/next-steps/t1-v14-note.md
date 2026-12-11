# T1v14 note — VOID (shuffled-gain under twin-exclusion; method validated) 2026-12-11

LICENSED blanket 2026-12-11. Design v1.1 (pins: global seqno unique, seeds POS 1000 / NULL 2000 / shuf 42+h). Zero-spend local.

## Numbers (`t1-local-results-v14.json`, written by `t1-local-analysis-v14.js`)
- SYN-POS (fresh-seed WITH eid signal, 6x28=168, p_eid U(0.2,0.8)): C 95/168=0.565 vs B0b 68/168=0.405, d=0.161 CI [0.054,+0.263], McNemar p=0.005 → SIGNAL (method detects eid signal; power gate passes).
- SYN-NULL (same geometry, p=0.5 all): C 92/168=0.548 vs B0b 92/168=0.548, d=0.0 CI [-0.105,+0.105], p=1.0 → SIGNAL-ABSENT (null control holds, no false alarm).
- FILED-EXCL (6 filed runs, same-(eid,seqno) excluded): C 88/156=0.564 vs B0b 114/156=0.731, d=-0.167 CI [-0.268,-0.061], McNemar p=3.0e-8 (C BELOW base rate, significant). SHUFFLED 111/156=0.712 > C. Hamming shift 0.160 (rankings shift AND improve). 12/168 queries empty neighborhoods (no priors after exclusion).
- Method gates: SYN-POS SIGNAL + SYN-NULL ABSENT → method HOLDS (methodHolds true).
- Filed verdict per ladder: controls-fail (SHUFFLED-gain: 0.712 > 0.564) → VOID (analysis bug class? No — design flaw class: filed bed cannot test signature memory without twins; exclusion empties/poisons neighborhoods, shuffled wins).

## Reading
- v13 VOID strengthens: twins were the ONLY thing holding C at 0.75. Remove exact (eid,seqno) identity and C collapses to 0.564, BELOW marginal-majority 0.731, with shuffled HIGHER. This is not decoration (C≈B0b); this is inversion + shuffled-gain — the filed store without twins is actively misleading.
- Effective-n stays ~28 (v13 correction stands); twin-excluded N=156 pooled overstates same way (correlated rows), run-level n=6 descriptive.
- Surviving calibration 0.786 joint margin+dots rule (v13) untouched: live readouts carry modest calibration signal, needs fresh-seed frozen cuts (NOT filed here).
- Program implication: T1-confirmation on filed bed is dead (VOID, not retryable by patch). Revival needs FRESH draws with repeated TASK STRUCTURE (new seeds/items, never same rows) — exactly what relational v2 (fresh H draws) was designed for. Nursery stays parked (§5).

Claim ceiling: pilot numbers + one voided method + one validated method (synthetic POS/NUL), no learner claim. Post-review + countersign owed (run now under blanket).
