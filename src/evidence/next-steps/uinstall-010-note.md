# P2 ladder rung 010 note — P2-FAIL (U resub miss + R collapse) 2026-12-12

Kernel: big-monty-uinstall-ladder-010-cpu (151435714 v1, CPU, 142040B, gate 0.10, v1.0
joint block). Status COMPLETE 96 checks: 90 PASS / 6 FAIL (s0_sparse_fewer: dots
321/450 descriptive; p0_wilson + p0_newcombe_gap: vacuous fam 0/0, banked-pipeline
known; sres_replicate + sres_B2 + sinstall_B2: the rung outcomes themselves).

## Numbers (src/evidence/next-steps/uinstall-010-results.json 159141B)

- Joint (in-kernel v1.0 block): gate 0.10 → P2-FAIL (missing R/S/SHUF/U as-coded).
  R=[7,12] (g10e-collapse reproduced: R fails), S=[0,12] (FALSE as-coded), M=[1,12]
  (U resub miss → U FALSE), U_dots_pos 12/12 (dots>0 all 12 — install physics present
  but resub fails), W clean vacuous=False artifact bands 0, e0 TRUE, p0 TRUE,
  SHUF shift=0 obs=1 shuf=1 n=12 (FALSE as-coded), WITHHELD-proxy B2 TRUE, B0b TRUE
  (beats=none).
- sinstall lineage: SINSTALL-VOID (B1 True, B2 False, B3 True); U_old dots 51-75
  silent, U_matched dots 63-96 roster-taught True (24/24), variance present.
  V2 block: V2-FIXED (U_matched roster True, dots>0 12/12, e0/p0 hold) — install
  present, resub M 1/12 still fails.
- sres battery: B1 True / B2 False / B3 True → SRES-BATTERY-FAIL (no mechanism
  verdict). Counts: R 7/12, S 0/12, U_unwrap 3/12, W_wrap 12/12.
- Corrected mapping (post-hoc D-s/D-shuf amendments, filed from 025): S TRUE-silent
  (sres S [0,12] silent-TRUE; S_ref dots 378-399 descriptive — teach-B emits by
  construction), SHUF vacuous-HOLD (shift=0 labels uniform — no label information
  to leak; load-bearing stays WITHHELD-proxy + B0b + W). Corrected inputs:
  R False, U False (roster True but resub M 1/12), S True, SHUF vacuous-True,
  W True, e0/p0 True, B2 True, B0b True → verdict still P2-FAIL (R + U fail).
  In-kernel verdict string keeps v1.0 wording (stale S/SHUF reasons) but the FAIL
  verdict is correct either way.
- rel battery 4/4 TRUE, SIGNAL-ABSENT (same 12/12 other 12/12 d=0.0); e5_gate
  unmet (descriptive).

## Reading

Midpoint rung behaves as the ladder hypothesis needs it to: U install physics is
present at 0.10 (matched dots>0 12/12, roster taught) yet resub M 1/12 fails, and
R collapses to 7/12 (below the >=10 bar). The corrected S/SHUF reads do not change
the rung outcome. Ladder descends (read-time) to 0.05. Rung CLOSED as P2-FAIL.
Joint post-review after all four rungs (025/018/010/005).
