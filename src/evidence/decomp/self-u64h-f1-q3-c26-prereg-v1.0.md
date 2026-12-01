# F1-Q3 c26 sensor-validation prereg v1.0 — marginN/k2/elev (PROPOSAL, NOT LICENSED)

**Track:** U64h-F1-V2 (c26 validation). **Cover:** drafted 2026-11-30 pre-countersign from the frozen Q3 skeleton (`src/evidence/synthesis/f1-q3-prereg-skeleton-draft-2026-11-30.md`); driver + Waves covered ONLY by a version-bound countersign on this exact v1.0 (checked at build; else HALT). NO compute licensed by this file. NO PUSH without order + PAT.
**Cell under test:** c26 = top1-top2 novelty-count margin of `n`, k=2 slots, elev rule (familiarity gap widens post-switch). Filed F1: 18/20 detect (≥2/3), meanFA 1.2 (headroom 1.8), fullHR 0.7143 > partHR 0.6364, fails {seeds 2, 7}. Best-looking candidate on FA headroom.
**Lesson encoded:** same as c05 — discovery ≠ validity. Single-latent rival (post-switch confidence concentration behind both c05 and c26) is tested by rank/latency dissociation here, not assumed away.

## Design (independent trunks; no seed overlap with F1's 20)
- **Trunks:** same generator as F1-Q3-c05 (E1 U64h-verbatim exam, greedy pick, no blind; base 53800+cellCode, masks 91000; per-slot per-candidate (s,n)), new seeds disjoint from F1's 20 AND from c05-Q3's seeds if both run (disjointness filed at W0 so the two validations are independent). W0 files seed list + examHash COMPUTE-then-FILE + twins + dry-run. Trunk count fixed at W0 (proposed 20).
- **Cell fixed:** c26 transform EXACT (marginN, k=2, elev, refractory ≥20, cap ≤6/pass). No fitting, no post-data moves.
- **Positive-control grading, stable-silence, dose-response, rank/latency, REQUIRED null arm, ledger shape:** identical to c05-Q3 v1.0 (same six-gate structure; same canned + graded + matched-narrowing + permuted/switch-free null construction at W0). Rank tracking explicitly tests c05/c26 dissociation (same passes? different slopes/thresholds?).
- **Ledger per seed:** {cell=c26, seed, triggers, nTriggers, hits, falseAlarms, detectRate, full-vs-partial split (re-derived on new trunks at W0, frozen), B0, rule, stackHash, examHash, driverHash, wallMs}.

## Bars (quorum 15/20; validity verdict exists in THIS track)
- **Q3-VALIDATED(c26):** #{s: detectRate_s ≥ 2/3} ≥ 15/20 AND meanFA point estimate ≤ 3 with upper CI below cap (same FA-first gate; c26 expected to clear with headroom — if it does not, that itself is evidence the F1 FA estimates do not transport) AND direction correct AND graded monotone dose-response AND stable-silence holds AND null-arm comparison passed. All six, else not validated.
- **Q3-KILLED / INCONCLUSIVE / PIN-FAIL / HALT:** same definitions as c05-Q3 v1.0.
- Generation g=4; W0 asserts 4 ≤ 6 else HALT.

## Waves (COMPLETE-gated)
- **W0:** seed list (disjointness vs F1's 20 and vs c05-Q3 seeds) + cell lock + canned/graded + narrowing-silence + null arm + twins + examHash + dry-run.
- **W1:** FA re-estimation FIRST (gate; expected pass with headroom — filed as a transport check).
- **W2:** positive control + stable silence + dose-response + rank/latency dissociation vs c05 + null arm + coverage + verdict `d-newai-self-u64h-f1-q3-c26-verdict.json`.

## Filed expectations (hypothesis, not bars)
- c26 survives FA (headroom transports) and faces the narrowing-silence + single-latent tests; dissociation from c05 (different slopes/thresholds or different firing passes) is required before claiming two sensors.

## Falsifiers
- Seed overlap (with F1 or with c05-Q3 unless filed as shared-trunk design at W0 — default is disjoint), cell/bar moves post-W0, fitting, validity without all six gates, null dropped → new version + battery + countersign.

## Execution order note (not a license)
- Fastest-falsification (c05 first) vs best-candidate (c26 first) unsettled in round 2. Both preregs frozen identically; owner orders the run sequence once Q3 trunk costs are stated. One build at a time.
