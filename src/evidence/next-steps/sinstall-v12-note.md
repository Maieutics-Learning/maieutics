# S-install probe results note — 2026-12-08 (kernel 150293111 v1, COMPLETE)

## Inputs (T2 checkpoint)
- Kernel: `src/tools/kernels/kaggle-sinstall-v11.py` (+12sp indent fix post-v11-ERROR).
  127680B; U-matched 32..224 es3340 RNG 20261237 + dots/roster-n/variance diagnostics.
- Plan: `s-install-probe-prereg-v1.md` v1.1 LICENSED-as-patched + `s-install-battery-countersign`
  (CONFIRM-as-filed) + `s-install-fire-request` (v12 re-fire filed).
- Run: big-monty-sinstall-v12-cpu, CPU, enableInternet, timeout 7200. Filed slim:
  `sinstall-v12-results.json` (checks + sinstall/sres blocks; full 134KB kernel output
  in scratch/regenerable via kernelId 150293111).

## Result (MEASURED)
- Checks 89/92 PASS; 3 fails = 2 known P0 cosmetics (p0_wilson / p0_newcombe_gap —
  same pair as rel-v11/CT baseline, infrastructure identical) + sres_B1
  (roster U=False + R-resub floor 11/12).
- Dots/window: R_ref 210–312 / S_ref 183–330 / U_old 0×12 / W_wrap 39×12 / U_matched 0×12.
- Variance: R 5310 / S 5397 / U_old 2063 / W 5477 / U_matched 4637.
- Roster: U_old_n=12 taught=false; U_matched_n=12 taught=false.
- S-install battery B1/B2/B3 all TRUE (checks ran); verdict SINSTALL-STILL-BROKEN
  (matched roster=False n=12, dots-ok=False; new band needed, new version, no retry here).
- S-resub replication in-kernel: R 11/12, S 0/12, U_unwrap 0/12, W_wrap 12/12;
  contrasts replication d=+0.92 CI [+0.55,+0.99] / recovery d=0.0 CI [−0.24,+0.24] /
  die d=+0.08 CI [−0.17,+0.35]; battery B1=False B2=True B3=True →
  SRES-BATTERY-FAIL (VOID, no mechanism verdict — identical to v11).

## Interpretation
- The probe answered its question NEGATIVELY: variance-matching does NOT fix the
  install. U_matched variance (4637) sits near R/S (~5300–5400) yet yields the same
  zero dots as U_old (2063). The install failure is upstream of band variance —
  sine exemplars never enter the roster at all (taught=false, n=12 both bands).
  Rescaling the band is the wrong fix; a new band approach (different construction,
  not different scaling) needs a fresh version. Filed as STILL-BROKEN, not retried here.
- Relational verdict re-confirmed in this kernel (same engine as sres-v11).

## Deviations (filed, not silently patched)
- v11 150292623 ERROR in ~1.5s (IndentationError line 1063 over-indented def +
  fragile dir() refs); fixed 12sp + globals().get, re-fired as fresh title v12
  (never v2 onto ERROR). Parens 84/84 balanced pre-fire.
- Slim results filed (checks + sinstall/sres blocks); full output regenerable.

## Unresolved
- WHY sine yields zero dots (delimiter/band/window interaction? exemplar merge?).
  Needs a fresh-look diagnostic version, not another rescale.
- Effective-n stays n=12 (CI widths ±0.24 throughout).

## T2 checkpoint (process)
- Filed: this note + slim results + kernel + countersign (this wave) + transcript
  + INDEX/CHATLOG rows. Auditor (post-review + planted-flaw probe) runs at close — owed next.
- WEAK-license: "none — install diagnostic, no mechanism/relational/learner claim"
  (no downstream spend unlocked).
