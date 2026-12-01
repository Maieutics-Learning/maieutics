# F1-Q3 c26 sensor-validation prereg v1.1 — marginN/k2/elev, clean W0 (NO DEVIATIONS)

**Track:** U64h-F1-V2 (c26 validation shore-up). **Cover:** frozen 2026-11-30 under blanket countersign 2026-11-30T20:10:13.704Z ("countersigning everything until all paths are done"); driver + Waves covered ONLY by version-bound execution on this exact v1.1 (checked at build; else HALT). Battery waived by blanket countersign (filed). NO PUSH without separate order + PAT. One build at a time.
**Supersedes:** v1.0 Q3-VALIDATED with owned deviations (no formally frozen W0 pre-W1; null offset 26..45 + synthetic narrowing + dose mags constructed post-W0 from principles). This v1.1 exists to remove those deviations: all constructions are filed HERE and in the W0 ledger BEFORE any W1 validation compute on the fresh seeds.

**Cell under test:** c26 = top1-top2 novelty-count margin of `n`, k=2 slots, elev rule (familiarity gap widens post-switch). Filed F1: 18/20 detect, meanFA 1.2, fullHR 0.7143 > partHR 0.6364. Filed v1.0 Q3 (s40-59): Q3-VALIDATED 18/20, FA 1.4/upper1.70, direction 0.8>=0.571, null 0.6>>0.175, canned pass, dose (0,1,1,1), narrowing silent. This v1.1 re-runs the identical six gates on FRESH disjoint seeds with a formally frozen W0.

## Design (independent trunks; zero overlap)
- **Trunks:** same generator as F1-Q3 (E1 U64h-verbatim exam, greedy pick, no blind; base 53800+cellCode, masks 91000; per-slot per-candidate (s,n)). **Fresh seeds 60-79** (20 trunks), disjoint vs F1's 0-19 AND vs c05-Q3's 20-39 AND vs c26-Q3-v1.0's 40-59. Disjointness is asserted in the W0 ledger from the filed seed lists before W1. Trunk count fixed at 20.
- **Cell fixed:** c26 transform EXACT (marginN, k=2, elev, refractory >=20, cap <=6/pass, BURN=8 — same constants as F1). No fitting, no post-data moves.
- **W0 ledger:** `src/evidence/decomp/d-newai-self-u64h-f1-q3-c26-v1_1-wave0.json` — filed AFTER trunk generation but BEFORE any c26 validation exam. Contains: seed list + disjointness proof, cell lock, examHash COMPUTE-then-FILE (F1 driver `f1ExamHash` over driver bytes + streamConsts + {seed,b,hotSeq} table), determinism twins (c26 s60 x2 exact), dry-run timing, plus ALL constructions below with exact vectors/magnitudes/offsets. W1 MUST assert W0.verdict==COMPLETE and examHash unchanged, else HALT.
- **Ledger per seed:** {cell=c26, seed, triggers, nTriggers, hits, falseAlarms, detectRate, full-vs-partial split (re-derived on new trunks at W0, frozen), B0, rule, stackHash, examHash, driverHash, wallMs}. Paths `src/evidence/decomp/d-newai-self-u64h-f1-q3-c26-v1_1-s60..79.json`.

## Pre-filed constructions (exact; frozen at W0, no post-data moves)
- **Positive-control canned:** B0=1.0 baseline 40-vector; burst mag 5.0xB0 at slots 20,21,22 (20..20+k for k=2) must-fire (>=1 fire in [20,22]); synthetic flat 40xB0 must-silence (0 fires). Rule: `f1ShouldFire` elev (mean>2*B0 AND min>B0 over trailing k=2).
- **Graded dose-response:** same burst window, mags [1.0x, 2.1x, 3.0x, 5.0x] on B0=1.0 baseline. Filed expectation: monotone non-decreasing fires (0,1,1,1) — 1.0x silent (<2x threshold), 2.1x+ fires. Bar is monotone + CIs exclude flat, not exact values.
- **Stable-silence (narrowing-without-switch proxy):** synthetic 40-vector baseline B0=1.0 with mild 1.3x elevation for 5 consecutive slots (mimics confidence concentration without a rule switch; stays below 2x elev threshold). Must stay silent (0 fires). Filed as the narrowing rival's proxy; firing here fails the cell.
- **REQUIRED empirical null arm (gating):** per (seed, w in [1,2]) — 40 windows total. Real window: trigger step - b[w] in [0,20] (same as F1 hit logic). Null window: step - b[w] in [26,45] (switch-free offset, same width 20, filed at W0). RealHR = realHits/40, nullHR = nullHits/40. Bar: realHR > nullHR. No null arm = INCOMPLETE, never FOUND.
- **Direction (full-vs-partial):** per F1 driver: for w in [1,2], shared = (A0==B0||A0==B1)+(A1==B0||A1==B1) where A=hotSeq[w], B=hotSeq[w+1]; shared==0 is full (disjoint-hot switch), shared>0 is partial. Hit = any trigger with (1+tt) in [0,20] where tt = pt - w*50. Bar: fullHR >= partHR.

## Bars (quorum 15/20; validity verdict exists in THIS track)
- **Q3-VALIDATED(c26) v1.1:** #{s: detectRate_s >= 2/3} >= 15/20 AND meanFA point <=3 with upper95 (mean+1.96*SE) below cap 3 AND direction fullHR>=partHR AND graded monotone dose-response AND stable-silence holds AND null realHR>nullHR AND canned burst1/flat0. All six, else not validated.
- **Q3-KILLED / INCONCLUSIVE / PIN-FAIL / HALT:** same definitions as v1.0. Seed overlap, cell/bar moves post-W0, fitting, validity without all gates, null dropped → new version + battery + countersign.
- Generation g=4; W0 asserts 4 <= 6 else HALT.

## Waves (COMPLETE-gated, one build at a time)
- **W0:** prereg v1.1 frozen (this file) → 20 det trunks s60-79 → W0 ledger (seed list + disjointness + cell lock + canned/graded + narrowing-silence + null-arm + twins + examHash + dry-run). NO c26 validation exams before W0 COMPLETE.
- **W1:** FA re-estimation FIRST (gate; expected pass with headroom — filed as transport check). If point>3 or upper>=3, stop before dose spend.
- **W2:** positive control + stable silence + dose-response + rank/latency dissociation vs c05 + null arm + coverage + verdict `src/evidence/decomp/d-newai-self-u64h-f1-q3-c26-v1_1-verdict.json`.

## Filed expectations (hypothesis, not bars)
- c26 re-validates on fresh seeds with headroom; dissociation from c05 (killed on direction+null) replicates: different slopes/thresholds or firing passes.

## Falsifiers
- Seed overlap, cell/transform/bar moves post-W0, examHash drift, null dropped → new version + battery + countersign.
