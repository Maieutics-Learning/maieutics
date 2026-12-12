# S-install v2.0 g50 reproduce-gate note (150316262, CPU, COMPLETE)

## Verdict: V2-REPRODUCED — fix arms (g10+g05) queued

Gate 0.50 reproduces v1.2 exactly: U_old 0×12, U_matched 0×12, sine_orig
wraps-laden (24–54 dots, roster TRUE), rampflat installs (123–237 dots,
roster TRUE, overlap=0 fail-closed). Resub [0,12] all three arms. Battery
re-gates held (e0hold + p0core TRUE). 93 checks, 3 known fails (p0_wilson +
p0_newcombe cosmetic fam_chess_n=[0,0] inherited; sres_B1 inherited
roster-U-False). Full v11 battery replicated inside (sres BATTERY-FAIL VOID
unchanged: R 11/12 S 0/12 U 0/12 W 12/12).

## What this means

The wave the diagnosis predicted: at gate 0.50 the U bands still install
nothing (0 dots ×24), while wrap-laden sine_orig and noise-driven rampflat
both roster-true. The reproduce gate passing means the v2 harness is
faithful — the v1.2 numbers were not a harness artifact — so the gate-10 and
gate-05 siblings test the actual fix (lower gate), not a rebuild.

## Close-out

Slim results: sinstall-v2-g50-results.json (136108B, byte-exact kernel
output). Post-review + probe + countersign-post filed alongside. Pool total:
7 submissions (rel + sres + v11-err + v12 + g50 + g10 + g05 pending fire).
NEXT: fire g10+g05 (1-line gate-const siblings of this verified file) →
close each the same way → push pile on order+PAT.
