# U64h-F1 closeout (2026-11-30) — verdict F1-FOUND (c05, c26), line continues

Track: U64h-F1 (closeout-ordered first follow-up; auditor-confirmed F1-before-F2).
Prereg: `self-u64h-f1-prereg.md` v1.1 STANDS (battery 10x R1 IMPLEMENTABLE + 10x D
with one adopted readability gloss + 3x re-close STANDS). Cover: owner
"countersigned" exact v1.1 + bounded diagnostic pre-countersign = driver + Waves
v1.1 EXACT licensed (Wave 0 → 1 → 2, 800 reads-only re-evals on filed det trunks).
NO PUSH.

## Run record
- Driver: `newai-selfu64h-f1-driver.js` (E1 U64h-verbatim exam, greedy pick, no blind;
  F1 base 53800+cellCode streams, masks 91000; per-slot per-candidate (s,n) records;
  10 signals x k{1,2} x elev/collapse = 40 cells; senMax/senPick/senMargin exact
  re-tests EXCLUDED as F2 territory — filed in W0 audit).
- W0 COMPLETE: gen 3 ≤ 6; PIN 3/3 trunks literal-match + replay exact; inventory
  40/40 (cap met exactly); rule units elev=[11,31] collapse=[11,31] flat-zero
  (U64h vectors verbatim); signal units 10/10 exact (hand-computed reference);
  canned 40/40 burst-must-fire + flat-must-silent; determinism twins exact (40
  cells s0 x2); crash-tests in range; burn-in margin min(b0-8)=154 (logged);
  examHash `0f1c02cc1f9713e8...` (COMPUTE-then-FILE); dry-run ~141ms/exam
  (projected W1 ~113s; actual W1 ran in two worker sessions, 547 + 253, resume
  via skip-if-exists — no recompute, hashes match). Pre-W0 fix (version-clean):
  dropped `of` in the stack-check loop (copied from a misread of U64h; caught by
  parse check before any run — no battery text touched, examHash covers the fixed file).
- W1 COMPLETE 800/800: PIN 800/800 literal; EXAMHASH 800/800 match (driver frozen
  between W0 and W1 — zero edits); RULE-IDENTITY 20/20.
- Floor 20/20 (greedy accRec ≥ 0.40 everywhere — same exam → same floor, unanimous).
- Verdict file `d-newai-self-u64h-f1-verdict.json`, `verdict` field reads **F1-FOUND**.

## Bars (quorum 15/20; discovery only — no validity verdict exists in this track)
- QUALIFYING = #{s: detectRate_s ≥ 2/3} ≥ 15 AND meanFA ≤ 3/pass AND full-vs-partial
  direction (full winHitRate ≥ partial, w=1,2, filed 7 full / 33 partial split).
- **c05 minS/k1/collapse: 19/20, FA 2.85, dir true (fullHR 0.8571 > partHR 0.5758)
  → QUALIFYING.** Minimum candidate-surprise collapses post-switch at 1-slot scale.
- **c26 marginN/k2/elev: 18/20, FA 1.2, dir true (fullHR 0.7143 > partHR 0.6364)
  → QUALIFYING.** Novelty-count margin (top1−top2 of n) bursts post-switch at 2-slot scale.
- Correctly rejected by the firewall (teeth held): c21 marginS/k1/collapse 20/20
  FA 3.1 (over cap); c16 meanN/k1/elev 20/20 FA 3.45 (over cap); c33 entSN/k1/collapse
  20/20 dir false (partial 0.8485 > full 0.5714 — inverted); c37/c39 scrErr-collapse
  20/20 (cap-saturated constant firing, direction inverted); c20/c22-c24 margin
  family (detection without quorum+FA+direction). 20/20 detection alone qualifies nothing.
- Nulls replicate (filed signals stay silent): meanS cells (c00–c03, U64e's mean —
  det 0) ✓ U64e; pickedS cells (c12/c14, senPick-like — det 0) ✓ U64h; entS all
  four (det 0); minS-elev, marginS-elev partial. The flat-surprise pattern replicates
  everywhere except the two qualifiers.

## Reading
Two candidates, two stories, zero validity verdicts. c05 says: post-switch, the
LEAST surprised candidate gets even less surprised at single-slot scale (collapse,
not burst — the evidence contracts rather than spikes). c26 says: the familiarity
gap between the two most-novel candidates WIDENS at two-slot scale (elevation in
novelty-margin, not in surprise). Both are OUTSIDE the max/pick r.s family the
closeout declared exhausted — F1 looked where the evidence lives and found two
addresses. What they are NOT: valid sensors (no positive-control grading, no
stable-silence proof, no dose-response — the Q3 gates were never run here by design).

## Follow-ups named (each needs own prereg + battery + countersign — NOT licensed)
- F1-V1 (c05): full Q3 sensor-validation prereg (positive control + stable silence
  + graded dose-response with CIs + rank tracking + latency, Gate-1 quorum on
  independent trunks). Same for F1-V2 (c26). F2 (revised margin constant) stays
  BEHIND validation (closeout ordering holds — F2 thresholds scalars; c05/c26 are
  not margin scalars but their validation comes first regardless).
- Unchanged backlog: U69 v1.2-arch (countersigned, queued — one build at a time,
  F1 ran first); H1 v1.1 (awaiting countersign); F2/F3, U65–U68, integrated arms
  UNLICENSED.
