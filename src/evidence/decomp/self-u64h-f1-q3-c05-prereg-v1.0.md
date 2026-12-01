# F1-Q3 c05 sensor-validation prereg v1.0 — minS/k1/collapse (PROPOSAL, NOT LICENSED)

**Track:** U64h-F1-V1 (c05 validation). **Cover:** drafted 2026-11-30 pre-countersign from the frozen Q3 skeleton (`src/evidence/synthesis/f1-q3-prereg-skeleton-draft-2026-11-30.md`); driver + Waves covered ONLY by a version-bound countersign on this exact v1.0 (checked at build; else HALT). NO compute licensed by this file. NO PUSH without order + PAT.
**Cell under test:** c05 = min over candidates of surprise `s`, k=1 slot, collapse rule (post-switch evidence contracts). Filed F1: 19/20 detect (≥2/3), meanFA 2.85 (total 57/60, headroom 3 events / 0.15 mean), fullHR 0.8571 > partHR 0.5758, fails {seed 7}. Fragile — FA-first gate binds.
**Lesson encoded:** discovery ≠ validity. F1-FOUND is a candidate address, not a sensor. This prereg validates or kills c05 on independent data with a measured false-discovery estimate.

## Design (independent trunks; no seed overlap with F1's 20)
- **Trunks:** fresh det trunks from the same generator as F1 (E1 U64h-verbatim exam, greedy pick, no blind; F1 base 53800+cellCode streams, masks 91000; per-slot per-candidate (s,n) records), new seeds disjoint from F1's 20. W0 files the seed list + examHash COMPUTE-then-FILE + determinism twins + dry-run timing. Count of trunks fixed at W0 (proposed 20; frozen at countersign, not adjusted post-data).
- **Cell fixed:** c05 transform EXACT (minS, k=1, collapse, refractory ≥20, cap ≤6/pass — same constants as F1). No threshold fitting, no post-data transforms. Anything else is a new version.
- **Positive-control grading:** canned injected bursts of known magnitude in the same field (must-fire) + synthetic flat vectors (must-silent) + graded magnitudes -> monotone response curve with CIs. Candidate must grade, not just fire.
- **Stable-silence (narrowing-without-switch):** pre-filed matched windows with answer-narrowing but NO switch (same construction as F1 baselines, immediately pre-switch widths). c05 must stay silent there; firing on narrowing alone kills the task-structure rival's escape and fails the cell.
- **Dose-response:** graded injected event magnitudes on independent trunks; monotone response with CIs + rank tracking (does c05 fire on the same passes as c26? dissociation required before claiming two sensors) + latency (hit window [b,b+20], same as F1).
- **REQUIRED empirical null arm (gating):** permuted trigger windows AND switch-free matched windows on the same trunks (both filed at W0). The verdict carries a measured false-discovery estimate from the null distribution the program generates itself. No null arm = INCOMPLETE, never FOUND.
- **Ledger per seed:** {cell=c05, seed, triggers, nTriggers, hits, falseAlarms, detectRate, full-vs-partial split (filed split re-derived on new trunks at W0, frozen), B0, rule, stackHash, examHash, driverHash, wallMs}.

## Bars (quorum 15/20; validity verdict exists in THIS track)
- **Q3-VALIDATED(c05):** #{s: detectRate_s ≥ 2/3} ≥ 15/20 AND meanFA point estimate ≤ 3/pass with upper CI below cap (FA-first: point > 3 dies with no dose-response spend; upper CI above cap stops before dose-response spend) AND full-vs-partial direction correct AND graded monotone dose-response (CIs exclude flat) AND stable-silence holds AND null-arm comparison passed (qualified detection rate above null at filed alpha). All six, else not validated.
- **Q3-KILLED:** any gate above fails on independent trunks (FA death counts as killed even with detection held).
- **INCONCLUSIVE** (floor) / **PIN-FAIL** / **HALT** (seed overlap, post-data moves, examHash mismatch, null arm omitted).
- Generation g=4 (F1 was g=3); W0 asserts 4 ≤ 6 else HALT.

## Waves (COMPLETE-gated)
- **W0:** seed list (disjointness proof vs F1's 20) + inventory lock (c05 only) + canned vectors (must-fire/must-silent/graded) + matched narrowing-silence windows + null-arm construction (permuted + switch-free) + determinism twins + examHash + dry-run.
- **W1:** FA re-estimation FIRST on independent trunks (gate). Stop/continue per bars before dose-response spend.
- **W2:** positive control + stable silence + dose-response + rank/latency + null arm + coverage report + verdict file `d-newai-self-u64h-f1-q3-c05-verdict.json`.

## Filed expectations (hypothesis, not bars)
- c05 either dies on FA (upper CI above cap on fresh trunks — fragility hypothesis) or survives FA but faces the narrowing-silence rival; grading separates saturating-operator mechanics from detection.

## Falsifiers
- Seed overlap, cell/transform/bar moves post-W0, threshold fitting, discovery promoted without all six gates, null arm dropped or made optional → new version + battery + countersign.
