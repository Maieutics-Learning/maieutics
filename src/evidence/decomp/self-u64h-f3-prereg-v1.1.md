# U64h-F3 placement-variant prereg v1.1 — SENSOR-ONLY path on validated c26 (PROPOSAL v1.1, NOT LICENSED — folds F3 v1.0 battery 3 adoptions: exact P1 pointer hashed in W0 + floor attribution gloss)

Track: U64h-F3 (third follow-up; SENSOR-ONLY path OPENED by c26 v1.1 Q3-VALIDATED CLEAN). Cover: PROPOSAL ONLY under up-to-porting pre-countersign (doc-only, no compute). Execution needs battery CLOSED + fresh exact-text countersign (version-bound on this exact v1.0, else HALT). NO PUSH without order + PAT. One build at a time.

## Diagnosis
c26 v1.1 clean (fresh s60-79, 6/6 gates, W0 frozen pre-W1) proves the statistic (marginN/k2/elev, mean>2*B0 AND min>B0) detects imposed switches at its filed placement. F3 asks the placement question ONLY: does the same constant transport to an alternate readout placement (different depth/layer tap) without re-fitting? Constant, refractory, cap, BURN, k, elev rule UNCHANGED. Any threshold/rule move = new track, not F3.

## Placement (pre-filed, single variant)
- Filed placement P0 (validated): c26 v1.1 readout tap (same code path as Q3 v1.1 ledger).
- Variant placement P1 (this prereg, v1.1 clarified): ONE fixed alternate tap, filed in W0 ledger BEFORE examHash with exact code pointer + layer/depth index + tap coordinates (file + line + function + tensor name + index). Single choice, no search, no sweep. W0 MUST hash the P1 pointer (pointer string included in examHash input); any P1 move post-W0 = new version. If P1's local noise floor differs from P0 (B0-sink), canned flat0 + null-arm at P1 decide attribution: floor-driven FAILS reads F3-PLACEMENT-FAILS scoped to placement+floor (c26 P0 validity stands regardless). Single variant only — placement search forbidden.
- Cell: c26 transform EXACT except tap moved P0->P1. Refractory >=20, cap <=6/pass, BURN=8, k=2, elev rule, B0=1.0, 2.0x doubling + B0 min-guard — all UNCHANGED. No fitting.

## Design (independent trunks; zero overlap)
- Trunks: same generator as F1-Q3 (E1 U64h-verbatim, greedy pick, no blind; base 53800+cellCode, masks 91000). Fresh seeds 100-119 (20 trunks), disjoint vs F1 0-19 vs c05-Q3 20-39 vs c26-v1.0 40-59 vs c26-v1.1 60-79 vs F2 80-99. Disjointness asserted in W0.
- W0 ledger: seed list + disjointness + cell lock (P1 tap filed with code pointer) + examHash COMPUTE-then-FILE + determinism twins (P1 s100 x2 exact) + dry-run + canned + dose + narrowing-silence + null-arm (same constructions as Q3 v1.1, P1-tapped, re-filed). W1 asserts W0 COMPLETE + examHash unchanged, else HALT.
- Generation g=6; W0 asserts 6 <= 6 else HALT.

## Bars (quorum 15/20; placement verdict exists in THIS track)
- F3-PLACEMENT-HOLDS: #{s: detectRate_s >= 2/3} >= 15/20 AND meanFA <=3 upper95 <3 AND direction fullHR>=partHR AND null realHR>nullHR AND canned burst1/flat0 AND dose monotone (0,1,1,1) AND narrowing-silence 0. All seven, else F3-PLACEMENT-FAILS (scoped to placement; c26 validity stands regardless).
- F3-PLACEMENT-FAILS / INCONCLUSIVE / PIN-FAIL / HALT: same definitions as Q3. Seed overlap, tap/threshold moves post-W0, examHash drift, null dropped → new version + battery + countersign.

## Waves (COMPLETE-gated, one build at a time)
- W0: prereg v1.0 frozen → 20 det trunks s100-119 → W0 ledger. NO F3 exams before W0 COMPLETE.
- W1: FA-first, then controls + dose + rank/latency vs c26-v1.1 P0 + null + coverage + verdict.
- Verdict: F3-PLACEMENT-HOLDS / F3-PLACEMENT-FAILS / INCONCLUSIVE / PIN-FAIL / HALT.

## Falsifiers
Seed overlap, tap/constant/bar moves post-W0, fitting, search over placements, validity without all gates, null dropped → new version + battery + countersign.
