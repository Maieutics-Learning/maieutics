# Stage 3A calib battery adjudication (2026-12-24)

Draft battered: stage3-3A-calib-prereg.md (bars derived by prereg-v0.2 rule from
scan ledger 4a6118b5). Legs:
- Leg1 (root reconstruction): independent recomputation from scan ledger rows.
  Pooled FULL-FROZEN = +107 probes exactly; bar 107-5 = 102; sign 35W/4L/1T;
  retention diff +0.3181; means FULL 0.8229 / FROZEN 0.6000; identity 120/120;
  adjHash 068a7f88; seeds 106001-106040 occur only as reserved text, never run.
  All closeout numbers reproduced exactly. ACCEPT draft arithmetic.
- Leg2 Groq (openai/gpt-oss-20b via pool, raw stage3-3A-calib-battery-raw-groq.json):
  VERDICT REJECT, F1 FATAL, F2/F3 MAJOR, F4-F6 MINOR, F7 UNVERIFIED.
- Leg3 Gemini pool: WAIVED documented (gemma probe + flash-latest probe + gemma
  battery all high-demand; raw stage3-3A-calib-battery-raw-gemini.json).

## Rulings on Groq kernels

- F1 minus-5 arbitrary: REJECT kernel. The rule "scan pooled gap minus 5
  identical-process allowance" is predeclared in countersigned prereg v0.2
  (line 26) BEFORE the scan existed — a frozen derivation rule, not a post-hoc
  fudge (house precedent across the Stage 2 D-chain calib derivations). Groq
  itself notes the resulting bar remains ~1.5e-6 under a fair-coin null.
- F2 sign tautology / perm fragility: REJECT kernel. sign>=34/40 is the standing
  house bar (exact two-sided p=8.365e-6, battery-recomputed at Stage 3 prereg).
  The sign-flip perm uses actual per-seed diff magnitudes (DP over sums), not
  signs only; Groq text garbles this (and prints 2^2000000 for 2^40). Scan sign
  35W/4L/1T was not known when the bar was frozen.
- F3 rig introduced at calib: ACCEPT kernel in part, already covered. Rig was
  predeclared in prereg v0.2 common substrate (line 16: nb > rand or VOID)
  before the scan; the scan driver omitted the rand arm (driver gap, scan was
  report-only and rig does not touch the carrying cell). Calib draft
  operationalises rig (pooled changed+unchanged door accuracy, nb+B13 vs
  rand+B13) and the calib driver must implement it. Procedural discontinuity
  noted honestly; no carrying-cell effect. Wording patch applied to calib
  draft rig section stating the prereg line-16 origin.
- F4 driver fixes break identical-process: REJECT in part. Door-list fix was
  pre-scan (zero seeds computed under the buggy evidenceTimed; crash on seed 1
  FULL) and touches only Stage3Logic; frozen-component equivalence is asserted
  by the in-driver 120/120 identity check every run. Perm fix changes p-value
  computation to exact DP — the same method used to recompute scan p-values —
  so scan and calib p-values are commensurate. Documented in driver header D2a
  and closeout.
- F5 retention bar weak vs +0.318 margin: REJECT as bar-change request. The
  -0.05 retention bar was frozen in prereg v0.2 before the scan; bars never
  move post-hoc in either direction. Scan margin recorded.
- F6 NONE > FROZEN/RESET: ACCEPT as observation, no confound. NONE (nb explorer
  on adj1 whole episode) scoring 0.7083 between FULL and FROZEN is design-known;
  the carrying comparison is FULL vs FROZEN per prereg, and NONE is reported in
  every ledger. No gate uses NONE.
- F7 UNVERIFIED threshold stats: Leg1 supplies the numbers: gated tests are
  sign (two-sided p at bar 34/40 = 8.365e-6) and exact perm (<.01 required);
  pooled-probe binomial is not a gated test (probes within a seed are
  correlated) — Leg1 recomputed perm DP over 2^40 from ledger rows:
  FULL-FROZEN one-sided p=2.50e-8.

## Disposition

Battery COMPLETE (2 legs + documented Gemini waiver). No bars, seeds, or gates
changed; one wording patch (rig origin sentence in calib draft). Groq REJECT
kernels F1/F2/F4/F5 rejected with recomputation above; F3 accepted in part
(predeclared origin, operationalised now); F6/F7 answered. NEXT: calib driver
from scan driver (perm DP fix + rig arm + seeds 106001-106040, parse NOT RUN)
-> owner countersign (incl. confirming fixed scan-driver hash 21c9cf82...615f1a)
-> fire x2.
