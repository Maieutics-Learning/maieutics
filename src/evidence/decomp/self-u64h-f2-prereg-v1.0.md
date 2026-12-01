# U64h-F2 sensor-constant prereg v1.0 — revised PRINCIPLED margin constant (PROPOSAL, NOT LICENSED)

Track: U64h-F2 (second follow-up; F1 FOUND c05/c26; Q3 c05 KILLED, c26 v1.1 VALIDATED CLEAN). Cover: PROPOSAL ONLY under up-to-porting pre-countersign (doc-only, no compute). Execution needs battery CLOSED + fresh exact-text countersign (version-bound on this exact v1.0, else HALT). NO PUSH without order + PAT. One build at a time.

## Diagnosis
U64h margin-collapse fires 27x at near-chance precision (filed). U64e/U64h max/pick r.s never fire (0/3000 each — doubling + min-guard on trailing-4 too strict, or evidence not in r.s). F1 found two addresses outside that family (c05 collapse k1, c26 elev k2). F2 revises the margin constant PRINCIPLED (derived, not fit — post-data sweeps forbidden).

## Derived constant (pre-filed, no fitting)
- Baseline B0=1.0 (same as F1/Q3 canned). Doubling threshold 2.0x = power-doubling (3dB) detection rule: evidence must double baseline to declare against Poisson-count noise at B0 range (filed U64e aggregates: flat window-means, B0 range, blindHit range). Min-guard B0 = every slot of trailing-k must exceed baseline (rejects single-slot spikes; filed burn-in margin min(b0-8)=154, refractory >=20, cap <=6/pass, BURN=8 — same constants as F1).
- Cell: c26-exact transform (marginN, k=2, elev, refractory >=20, cap <=6/pass, BURN=8) with firing rule mean>2*B0 AND min>B0 over trailing-2 UNCHANGED from validated c26 v1.1. F2 does NOT move the constant — it re-derives it here from first principles and tests whether the same constant generalizes to fresh trunks with rank/latency tracking (no threshold search, no sweep, single constant filed here).
- Falsifier-proof: any threshold move post-W0 (including 1.9x/2.1x "robustness") = new version + battery + countersign.

## Design (independent trunks; zero overlap)
- Trunks: same generator as F1-Q3 (E1 U64h-verbatim exam, greedy pick, no blind; base 53800+cellCode, masks 91000; per-slot per-candidate (s,n)). Fresh seeds 80-99 (20 trunks), disjoint vs F1 0-19 vs c05-Q3 20-39 vs c26-v1.0 40-59 vs c26-v1.1 60-79. Disjointness asserted in W0 before any F2 exam.
- Cell fixed: c26 transform EXACT (same code path as Q3 v1.1). No fitting, no post-data moves.
- W0 ledger: seed list + disjointness + cell lock + examHash COMPUTE-then-FILE + determinism twins (c26 s80 x2 exact) + dry-run + canned burst/flat + dose mags + narrowing-silence + null-arm constructions (same as Q3 v1.1, re-filed here with seed-shifted vectors). W1 MUST assert W0 COMPLETE + examHash unchanged, else HALT.
- Generation g=5; W0 asserts 5 <= 6 else HALT.

## Bars (quorum 15/20; validity verdict exists in THIS track)
- F2-GENERALIZES: #{s: detectRate_s >= 2/3} >= 15/20 AND meanFA point <=3 with upper95 <3 AND direction fullHR>=partHR AND null realHR>nullHR AND canned burst1/flat0 AND monotone dose (0,1,1,1) AND narrowing-silence 0 fires. All seven, else F2-FAILS-TO-GENERALIZE (constant does not transport; not a kill of c26 validity — scoped to transport).
- F2-FAILS-TO-GENERALIZE / INCONCLUSIVE / PIN-FAIL / HALT: same definitions as Q3. Seed overlap, cell/bar moves post-W0, examHash drift, null dropped → new version + battery + countersign.

## Waves (COMPLETE-gated, one build at a time)
- W0: prereg v1.0 frozen → 20 det trunks s80-99 → W0 ledger (seeds + disjointness + lock + constructions + twins + examHash + dry-run). NO F2 exams before W0 COMPLETE.
- W1: FA-first gate, then positive control + silence + dose + rank/latency vs c26-v1.1 + null + coverage + verdict.
- Verdict: F2-GENERALIZES / F2-FAILS-TO-GENERALIZE / INCONCLUSIVE / PIN-FAIL / HALT.

## Falsifiers
Seed overlap, cell/constant/bar moves post-W0, fitting, validity without all gates, null dropped → new version + battery + countersign.
