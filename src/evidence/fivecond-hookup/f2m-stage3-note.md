# Stage-3 note — novel H1–H6 ROUTING (2026-12-05): gate met, tables filed, split verdict

Kernel: `f2m-stage-3-novel-h1-h6-v2-cpu` (149677924, CPU) → COMPLETE, 39/39 checks, 0 fails. (First attempt 149677574 ERRORed in 1 poll on a splice SyntaxError — S3 block landed inside the final try/; fixed, fresh slug, never version-2 onto ERROR.)

## Familiar-first gate: MET
Per-arm fam acc Wilson-overlaps Stage-2 reference exactly (deterministic pipeline reproduces 17/45, 21/45, 26/45; CIs identical). halt_stage3_novel not set.

## Parent-routing (5 spare substrates/diet, chance 1/3, Wilson CIs — pilot, descriptive)
- M2 ≡ M3 exactly on every diet: H1 (switch-early) 2/5 [.12,.77]; H2 (switch-weak) 4/5 [.38,.96]; H3 (blip-late) 2/5; H4 (blip-wide) 2/5; H5 (stale-partial) 2/5; H6 (composite) 4/5 [.38,.96].
- M1 (dense-bright): H1 2/5, H2 0/5, H3 2/5, H4 2/5, H5 0/5, H6 0/5 — blind to gain/position shifts, defaults to stale/blip.
- No diet consistent on any arm (all split across substrates).
- Reading: gain generalizes (H2 4/5, lower CI bound above chance; H6 composite 4/5), position does not (H1/H3/H4 at chance). Memorization rival PARTIALLY contained: the strong form (no abstraction at all) is rejected by H2/H6; position-bound routing keeps the weak form alive. Filed as rates, no grand claims.
- Linear-transform probe (H2 as gain-invariance candidate): PASSES descriptively on M2/M3 (4/5 at ×1.5 gain), fails on M1 (0/5).

## Verdict
Stage-3 RUN PASS = E0 green + gate met + 6 routing tables filed. Zero discrimination claims (CIs wide, pilot n=5). The position/gain split is the finding.
