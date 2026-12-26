# Stage 3 box context-free audit (2026-12-25) — fresh eyes + both rivals, text-only

Owner order: double and triple check that the Stage 3 box in
index.html (newly reformatted like Stage 1) makes sense WITHOUT
context. Method: (1) AI fresh-eyes cold read of the plain box text;
(2) Groq rival and Gemini rival each received ONLY the box text
(6331 chars from live DOM) and were asked to restate it, list
everything undefined/contradictory/misreadable, and give a verdict.
Raws: stage3-box-audit-raw-groq.txt, stage3-box-audit-raw-gemini.txt.

## Verdicts

- Fresh eyes (root): NEEDS-FIXES — calib grade, pooled, perm, sign
  gate, scan, seeds, battery/countersign undefined before use;
  prior-stage jargon cluster undefined; ledger hashes unexplained.
- Groq REJECT-equivalent NEEDS-FIXES (restatement mostly right but
  misdefined calibration as a pre-change baseline test — itself
  proof of the ambiguity). Most important fix: define sign gate +
  calib-vs-confirmation + "bars unmoved".
- Gemini-3.6 NEEDS-FIXES (restatement accurate). Most important fix:
  define claim-grade vs calibration-grade, "rests STOP", Stage 1.5 /
  Tier D0.12 codes. Also flagged the key misread: readers may think
  the agent failed to adapt, when the FAILs were scoring-rule
  failures on tied mazes.

Both rivals correctly restated 3A/3B/3C, the four arms, and the
proven/not-proven standing — the box's core story survives cold.

## Patches applied (wording only; no numbers, bars, hashes, verdicts changed)

1. Headline: calib grade glossed at first use ("passed the middle
   calibration test"); ledger glossed ("filed evidence receipt");
   conf3 named "final confirmation test"; process jargon replaced
   with plain words (written test plan, rival audit, signed
   approval, separate go-ahead).
2. Why-exists: Stage 1.5, H2, Tier D0.12, NOISE/CHANGE/WRONG,
   carrying cell, picker-conditioned selection, wfB+B13 each
   glossed in parentheses at first use.
3. "bars unmoved" defined (thresholds frozen before firing, never
   changed after seeing results); calib grade vs claim grade
   defined ("middle test passed, final confirmation not").
4. Step 3: seed defined (reproducibility number; fresh = never used).
5. Step 4 bars list rewritten plainly: scan defined (first
   report-only block); pooled = total-correct difference of 480;
   sign gate = mazes where FULL beats FROZEN outright; permutation
   check explained (&lt;.01 = under 1% by chance); identity assert
   explained (reproduce 120 frozen answers or stop); countersign
   and fire order defined.
6. Step 8: paradox sentence added — FAILs were scoring-rule failures
   on tied mazes, not failures to track; "rests at STOP" glossed
   (no further runs until ordered).
7. Decider-level and auditor keep/retire glossed.

## Standing after patches

Box re-verified live (36 boxes, ticks st0/st1/st15/st2 unchanged,
all seven ledger hashes present, snapshot checked). No numbers,
bars, gates, or verdicts changed by this audit. Remaining accepted
limits: the box links out for full ledgers/results (by design, as
Stage 1's box does); hashes remain as evidence receipts, now
glossed at first use.
