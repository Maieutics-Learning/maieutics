# P2 ladder rung 025 note — P2-FAIL (expected rung, U-miss at 0.25) 2026-12-12

Kernel: big-monty-uinstall-ladder-025-cpu (151435710 v1, CPU, 142040B, gate 0.25, v1.0
joint block). COMPLETE 96 checks: 93 PASS / 3 FAIL (p0_wilson + p0_newcombe_gap: vacuous
fam 0/0, banked-pipeline known; sres_B1: U roster False — the rung outcome itself).

## Numbers (src/evidence/next-steps/uinstall-025-results.json 148340B)

- Joint (in-kernel v1.0 block): gate 0.25 → P2-FAIL (above 0.10: U descriptive-only per
conditional-U rule). Inputs filed: R TRUE (resub 12/12) / U FALSE (roster-taught False,
resub M 0/12, dots>0 0/12) / S FALSE-as-coded (sres S [0,12] silent-TRUE under D-s
amendment; S_ref dots 285-372 descriptive — teach-B band emits by construction) /
W TRUE-vacuous (wraps 0×12, dots 0×12, artifact bands 0) / e0 TRUE / p0 TRUE /
SHUF FALSE-as-coded (uniform-labels vacuous-HOLD under D-shuf amendment: obs=0 shuf=0;
no label information exists to leak) / WITHHELD-proxy B2 TRUE / B0b TRUE (beats=none:
no constant strategy passes R>=10+S<=2).
- sinstall lineage: SINSTALL-STILL-BROKEN (matched roster False, dots-ok False);
V2-STILL-BROKEN (sanity True, Mroster False, Mdots 0/12, e0/p0 hold).
- sres replication: R 12/12 (roster-hold at 0.25 — P1a REOPEN point holds), S 0/12,
U_unwrap 0/12, W_wrap 11/12.
- Amendments D-s/D-shuf (2026-12-12, from this rung's numbers): S-silence = sres S
resub criterion (S_ref dots descriptive-only); uniform-label SHUFFLED = vacuous-HOLD.
Applied to 018/005 block v1.1 (files rebuilt+verified); 025/010 read post-hoc with the
corrected mapping (their filed numbers support it; in-kernel strings keep v1.0
wording — the verdict FAIL is correct either way: U fails + gate cap).

## Reading

Curve behaves as predicted at the top rung: R holds 12/12, U absent (0 dots, roster
untaught) — the sparse gate is deaf to smooth sine at 0.25, as the diagnosis said.
W vacuous (no dots to ride). No artifact, no surprise. Ladder descends (read-time) to
0.18. Rung CLOSED as P2-FAIL (expected). Joint post-review after all four rungs.
