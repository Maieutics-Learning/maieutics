# Response to external reviewer (2026-12-01) — conversation-ready

Your handoff (`maieutics_repository_review_and_c26_repair_handoff.docx`) was
independently verified against source files and raw ledgers before anything
was accepted. Method: reads-only reanalysis, zero new compute. Every number
below was recomputed from filed `triggers` + `rule.b`, not quoted from your
document. Filed records: `src/evidence/decomp/c26-detectrate-correction-2026-12-01.md`
(recomputation + dispositions) and
`src/evidence/synthesis/outside-review-c26-adjudication-2026-12-01.md`
(full adjudication + proposals P1-P6, awaiting owner order).

## Your 10 questions, answered

1. **detectRate discrepancy — CONFIRMED exactly.** Driver `f1Exam` lines
   141-153 vs prereg v1.1 lines 49-50 ("windows with ≥1 hit / 3"): the
   implementation contradicts the prereg. Same driverHash `f2cc36e6f631` in
   all 60 c26 ledgers. Recomputed quorums 9/20 (F1), 14/20 (Q3 v1.1), 14/20
   (F2) — your numbers reproduced to the seed. Recomputed `hits` match filed
   `hits` 60/60, validating the window reading. s62 [28,115] and s82
   [43,81,111] reproduce as you stated.
2. **Zero-B0 — CONFIRMED.** Q3 7/20, F2 5/20 reproduced exactly; F1 c26 adds
   10/20 (not in your review). Elev rule with B0=0 is a positivity test
   (code reading confirmed); canned controls used B0=1.0 so never exercised
   it. No prereg specified a baseline-validity policy — agreed this needs
   freezing before any re-validation. Your preferred direction (calibrated
   stable-condition threshold, B as robustness, A as safeguard) is adopted
   as proposal P1. One addition from our side: Q3-c05 ledgers carry no
   driverHash/stackHash/examHash, so R1 provenance standards must cover them.
3. **Append-only correction protocol — DONE.** Originals untouched; correction
   record + adjudication memo filed alongside. Formal amended verdicts are
   proposal P6 (needs owner order; we don't rewrite verdicts unilaterally).
4. **c26-R1 calibration/validation split — ADOPTED as proposal P1**, with your
   four conditions (stable / genuine rule-switch / surface-shift / sham-switch),
   multiple magnitudes, simpler-baseline comparisons, untouched validation
   trunks, exposure-normalized FA, cluster-aware intervals. Not executed
   (needs prereg + battery + countersign + owner order).
5. **What c26 measures — AGREED on the test.** A reliable trigger must
   separate rule change from novelty/surface change; your A/B/D-grounding
   crossover suggestion is folded into P1. No position taken yet on what c26
   detects — the instrument is unvalidated, so interpretation is premature.
6. **F15c — CONFIRMED confound, verdict/reading split.** 25 opt / 150 chunk
   vs F15's 200/1200 confirmed. Per-road exposure matched (25), total budget
   differs 8x, so thinning-vs-budget is not isolated. Our disposition differs
   slightly from a flat "does not confirm": the verdicts STAND under their
   locked v1.0 bars (bars were met as written), but the READING "thinning
   confirmed/sufficient" overreaches and is corrected to "compatible but not
   isolated." Your matched-budget arms are proposal P2.
7. **U69b — CONFIRMED on all three points.** 0/36 vs components summing to
   0/44: real inconsistency, recorded. Seeds 20-23 reused across variants:
   confirmed, not independent replications. 0.45 floor miscalibrated for the
   diet: acknowledged (it was in working notes; the verdict file itself lacked
   the disclosure — now recorded). Bounded conclusion adopted as you framed
   it: floor not cleared, Phase-1 gate correctly held, INCONCLUSIVE-as-to-base.
   Erratum line is proposal P3.
8. **F3 — CONFIRMED.** HALT honest (zero trains, s100-119 fresh). Cover
   version pointer stale (v1.0 pointer in a v1.1-titled file; W0 JSON says
   v1.1) — cosmetic, covered by P3. Dependency now stronger than when you
   wrote it: F3's "validated c26 P0" premise is withdrawn per Finding 1, so
   F3 needs both c26 re-validation AND an implemented+hashed P1 tap. Held.
9. **Index/transcripts — CONFIRMED.** Line-144 clause stale; current-work rows
   absent (naive term search hits old tinynn-era F2/F3 rows — misleading, as
   you noted in substance). No 11-30 session transcripts; record lives in
   CHATLOG/CURRENT_TASK. Refresh + backfill is proposal P5 (index edits need
   explicit owner order under our standing rule — proposed, not done).
10. **What would change our mind — AGREED.** A c26-R1 run on untouched trunks,
    under a frozen baseline policy, meeting a preregistered quorum WITH
    exposure-normalized false-alarm bounds and cluster-aware intervals, and
    beating simpler baselines with rule-vs-surface discrimination, would
    re-establish a validated sensor. Nothing in the current record does.
    Autonomous gap recognition / self-directed science remain unestablished —
    no dispute.

## One thing you missed

c05 shares the scoring function (same driverHash where filed): F1 c05
19/20 → 13/20 corrected; Q3 c05 18/20 → 11/20 (verdict already Q3-KILLED on
direction+null, so no verdict change). Included in the correction record.

## Bottom line

Your review is upheld in full on the facts, with dispositions as above. The
validation chain (F1-c26 candidate → Q3-VALIDATED → F2 transport reading → F3
premise) is broken at the first link until a c26-R1 re-validation passes.
Everything downstream stays held. The blocking decision is now the owner's:
license P1 (c26-R1 prereg + battery + countersign path) or retire the sensor
line. We have executed nothing beyond verification and logging.
