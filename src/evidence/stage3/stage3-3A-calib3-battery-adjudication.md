# Stage 3A CALIB3 battery adjudication (2026-12-25) — R1 complete 3/3

Draft: stage3-3A-calib3-prereg.md. Rivals got a compressed summary
(~1400 chars); full draft + ledgers govern. NO bars moved, NO draft
patch. Raws: stage3-3A-calib3-battery-raw-groq.txt,
stage3-3A-calib3-battery-raw-gemini.txt.

## Leg1 (exact recomputation, this session, from all 5 ledgers)

Recomputed per-seed diffs * 12 pooled, W/L/T (|diff|<=1e-12 tie),
S=W+T/2, wins-needed max(28, ceil(14+n'/2)):

| block | pooled | W/L/T | S | need | permFF (ledger) | retention |
|---|---|---|---|---|---|---|
| v1 scan 105001 | +107 | 35/4/1 | 35.5 | 34 | 0 invalid (1<<40 overflow, disclaimed at v1 closeout; exact DP recompute was 2.50e-8) | +0.3181 |
| v1 calib 106001 | +116 | 32/4/4 | 34.0 | 32 | 1.37e-8 | +0.3486 |
| v2 scan2 108001 | +110 | 34/3/3 | 35.5 | 33 | 9.87e-9 | +0.3194 |
| v2 calib2 109001 | +128 | 30/1/9 | 34.5 | 30 | 1.40e-9 | +0.3722 |
| v3 scan3 111001 | +114 | 33/3/4 | 35.0 | 32 | 2.66e-9 | +0.3597 |

All match filed ledgers/closeouts. Bar derivation: scan3 pooled 114
minus 5 = 109. The minus-5 rule was predeclared in the v3 prereg
(countersigned BEFORE scan3 fired: "calib3 bar = scan3 pooled gap
minus 5, same predeclared derivation rule as v1/v2"), so it is not
post-hoc relative to scan3. Seeds 112001-112040 verified unscored.

## Groq rival (gpt-oss-20b) REJECT F1-F10 — adjudicated

- F1 (block1 107 < 109): category error. Bar 109 gates calib3 seeds
  112001 only; spent blocks are not retro-gated. REJECTED.
- F2 (tie sum 21 vs invented 25): no expected tie total exists; ties
  are block outcomes. REJECTED.
- F3/F8/F9/F10: x2 = same 112001 block run twice, ledgers compared
  bit-identical (fresh = never run before, not compared to scan3
  seeds); v1 old rule was outright W>=34 (32W failed), S-rule is v3's
  new gate judged fresh-only with FAILs standing; F10 attacks the
  prompt's own scaffolding list, not the draft. REJECTED.
- F4/F5: rival itself confirms attainability/retention arithmetic.
- F6/F7 (perm/rig unverified): compression omission. Ledger values:
  scan3 perm 2.66e-9, rig 2967>2451. REJECTED on supplied record.
Kernel accepted: none requiring bar/draft change.

## Gemini rival (gemini-3.6-flash; gemma high-demand first) REJECT F1-F5 — adjudicated

- F1 (minus-5 arbitrary/post-hoc): REJECTED on timeline — rule frozen
  in countersigned v3 prereg before scan3 computed; block1 sub-bar
  point is the same category error as Groq F1.
- F2 (retroactive tie conversion): premise ACCEPTED (same kernel as
  v3 battery: v3 designed with spent tie counts visible), conclusion
  REJECTED: v1/v2 FAIL verdicts stand in every record, v3 sign judged
  ONLY on fresh seeds, calib3 bars frozen here pre-compute. Rival's
  own recomputation confirms all five S values.
- F3 (x2 semantics): REJECTED as misread (see Groq F3); gate applies
  to the bit-identical ledger, no averaging across distinct runs.
- F4 (retention -0.05 non-binding): kernel noted — retention is a
  frozen catastrophic-forgetting guard inherited unchanged since v1,
  not a discriminating gate in direction-holding blocks. Tightening
  it now would move a bar post-hoc. REJECTED as a draft defect;
  recorded as known weak guard.
- F5 (no multiple-testing adjustment across attempts): premise
  accepted in part (three attempts on one system weaken a naive
  family-wise read; any 3A3 claim-grade statement must disclose the
  attempt history, as all records here do). Conclusion rejected for
  calib3: fresh seeds are independent draws, sign gate exact p
  <= 4.18e-6 per row is conjunctive with pooled/perm gates, and no
  version predeclared an alpha adjustment — adding one now moves
  bars. Conf3 x2 remains the claim carrier.

## Verdict

Battery R1 COMPLETE 3/3. No bars moved, no draft patch. Next: calib3
driver (sign v3 as GATE, pooled >= 109, seeds 112001-112040, DP perm +
rig inherited) parse NOT RUN -> owner countersign -> separate fire
order -> calib3 x2 bit-identical.
