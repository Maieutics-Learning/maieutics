# U70-style closeout: U64h-R1-CALIB (2026-12-01) — verdict CALIBRATION-INCONCLUSIVE, recommend RETIRE c26

Cover: track license (user order 2026-12-01, go-until-graftable) + battery-closed
prereg v1.1 exact-text version-bound execution. W0 COMPLETE (examHash
70e1b55858a99719, driverHash 0caeef28367705f3) → W1 COMPLETE. NO push.
Deviations: NONE from v1.1 (refractory-scale quirk + stable-verification
method were pre-disclosed implementation details inside v1.1's letter, now
filed in W0 implNotes; debug print added+removed pre-filing, hash covers
final bytes).

## Run record

- Driver: `newai-selfu64h-r1-driver.js` (F1 surgery: corrected accounting only,
  policies A/B/C, stable mode, 6 invariants, trunk builder verbatim det-arm).
- W0: stack PIN literal-match; marginN unit 0.5 exact; canned A/B 4/4
  (burst-must-fire + flat-silent at B0=1.0); 6/6 invariants (incl tt19/tt20
  boundary); exam twins exact (switch+stable s120, incl sigHist); stable
  constant-hot verified; 40 trunks trained (20 switch + 20 stable s120-139,
  800st det-arm recipe, losses 2.1x→0.9-1.8 healthy).
- W1: 40 SCAN exams (4 policies × 40 arms) + T_cal P99 over N=3000 stable
  slots = 3.526361 + 40 C-exams + C-canned (burst [20] fires, flat silent,
  T_cal≥1.0 asserted) + policy table + late-window cross-check + mechanical
  selection → no eligible candidate → CALIBRATION-INCONCLUSIVE (no freeze file;
  correctly absent).
- Sanity (anti-bug): s120 switch A0.1 triggers [30,66,67,107,108,143] —
  adjacent pairs (66,67),(107,108) show the disclosed refractory quirk
  operating as designed; s120 stable A0.1 fires [58,98,145] with NO switch
  present. B0: switch 7/20 zeros, stable 10/20 zeros (consistent with
  Q3/F2 ~30-50%). Exam behaves as specified; result is genuine, not artifact.

## Numbers (v1.1 scoring, unscorable windows = misses, denom 40/60)

| Policy | switchHR | stableRate | score | scorable |
|---|---|---|---|---|
| A0.1 | 0.35 | 0.3833 | -0.0333 | 10/20 |
| A0.2 | 0.225 | 0.25 | -0.025 | 7/20 |
| B0.05 | 0.625 | 0.9 | -0.275 | 20/20 |
| B0.1 | 0.625 | 0.7833 | -0.1583 | 20/20 |
| C (T=3.526) | 0.25 | 0.2167 | +0.0333 | 20/20 |

Constraint stableRate≤0.10: NO candidate eligible (best stableRate 0.2167).
Late-window cross-check (descriptive): A0.1 0.175, A0.2 0.05, B 0.375, C 0.1 —
same ordering as stable rates (no contradiction; stable arms remain the null).

## Verdict: CALIBRATION-INCONCLUSIVE → recommend RETIRE c26

No policy separates genuine-switch windows from stable operation on fresh
trunks. Among scorable seeds A0.1 hits 0.7 of switch windows — but fires
0.77 per stable bin among scorable stable seeds. The trigger responds to
signal spikes that occur WITH OR WITHOUT switches. R0 caveat-3 confound
confirmed load-bearing: the filed real-vs-null gaps (0.65-0.8 vs 0.2-0.375)
were measured against refractory-coupled late windows; with decoupled nulls
the gap vanishes (F2-style comparison here: switch 0.35 vs stable 0.38).

## Reading (what this means, bounded)

- c26 (marginN/k2/elev + any of 5 baseline policies) is NOT a switch
  detector. Retire the sensor line; do NOT validate; F3 stays HELD (its
  premise is gone, not postponed).
- What STANDS as measured: dose-response (0,1,1,1) and within-switch
  direction (full>part) — reinterpreted: the trigger responds to spike
  magnitude/exposure, not switch-specificity. B0 degeneracy distribution
  replicated on fresh seeds (7-10/20 zeros). No ledger rewritten.
- Graft implication: NOTHING graftable from c26. The frozen-detector slot
  stays empty. Validation prereg (s160+) is NOT licensed (nothing to validate).
- Owed but moot: refractory global-scale fix (pre-registered for validation;
  not applied — no frozen detector exists to re-verify; any future sensor
  must use global-scale refractory from the start).

## Next (needs owner order — no auto-pivot)

P6-amended verdicts for F1-c26/Q3-c26 already proposed (adjudication memo);
R1 closeout adds the empirical period: c26 fails on decoupled nulls.
Options: (a) retire c26 + hold F3 + redirect (grounding per P4, or new sensor
family — each needs its own prereg+battery+countersign); (b) matrix-sweep
proposal (run all 40 filed cells' exams on R1 trunks — same trunks, no new
trains — testing whether ANY filed signal discriminates stable-vs-switch).
(b) is cheap but R0 suggests the signal family is the problem, not the cell.
Recommendation: (a). Awaiting owner order. NO push (needs order + PAT).
