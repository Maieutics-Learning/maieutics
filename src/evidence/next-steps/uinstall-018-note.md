# P2 ladder rung 018 note — P2-FAIL (gate cap + U miss at 0.18) 2026-12-12

Kernel: big-monty-uinstall-ladder-018-cpu (151465287 v1, CPU, 143014B, gate 0.18,
v1.1 joint block: uniform-vacuous + S-descriptive markers). Status COMPLETE 96
checks: 92 PASS / 4 FAIL (s0_sparse_fewer: dots 239/450 descriptive;
p0_wilson + p0_newcombe_gap: vacuous fam 0/0, banked-pipeline known; sres_B1:
U roster False — the rung outcome itself).

## Numbers (src/evidence/next-steps/uinstall-018-results.json 152260B)

- Joint (in-kernel v1.1 block): gate 0.18 → P2-FAIL (above 0.10: U descriptive-only
  per conditional-U rule). Inputs filed: R TRUE (resub 11/12 — holds at 0.18) /
  U FALSE (roster-taught False, resub M 5/12, dots>0 5/12) / S TRUE (sres S [1,12]
  silent-TRUE under D-s amendment; S_ref dots 345-369 descriptive — teach-B band
  emits by construction) / W TRUE clean (wraps 12×12 present, dots riding,
  artifact bands 0) / e0 TRUE / p0 TRUE / SHUF TRUE vacuous-HOLD (uniform-labels:
  obs=5 shuf=5 n=12; no label information to leak) / WITHHELD-proxy B2 TRUE /
  B0b TRUE (beats=none).
- sinstall lineage: SINSTALL-STILL-BROKEN (matched roster False n=17, dots-ok
  False; U_old 12×0, U_matched mostly 0 with one 3-dot).
- sres: R 11/12 (holds — between the 025 12/12 and 010 7/12 points), S 1/12,
  U_unwrap 0/12, W_wrap 12/12. Battery B1 False / B2 True / B3 True →
  SRES-BATTERY-FAIL (B1 False = U-roster outcome).
- rel battery 4/4 TRUE, SIGNAL-ABSENT (same 12/12 other 12/12 d=0.0); e5_gate
  unmet (descriptive).

## Reading

Upper-mid rung behaves as the ladder predicts: R still holds 11/12 at 0.18 while
U stays absent (matched roster untaught, dots 5/12, resub 5/12). The v1.1 block
reads S/SHUF with the filed amendments directly — no post-hoc correction needed
for this rung. Gate cap alone would fail it (0.18 > 0.10); U fails independently.
Rung CLOSED as P2-FAIL (expected). Ladder descends (read-time) to 0.10/0.05.
Joint post-review after all four rungs (025/018/010/005).
