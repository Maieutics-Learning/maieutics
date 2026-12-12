# Cross-family — COMPLETE 62/64, WITHIN==CROSS==12/12, RICHNESS AGAIN (2026-12-06, licensed-queue fire)

Kernel: `big-monty-crossfamily-v11-cpu` (149988122, CPU, COMPLETE v1 first attempt — no ERROR rebuild needed). Design: filed12 + rampTeach12 (es2000, base `(i*7+13)%256` + U{-10..10}) vs filed12 + sineTeach12 (es2100, base `127.5+127.5*sin(2πi/50)` + same noise); tests E5-48 + rampTest12 (es2020) + sineTest12 (es2120) = 72. Same ctor/seeds/pipeline, fail-closed (ramp vs sine vs blobs vs teach all disjoint). Fresh families not in blobs; zero chess-window spend (E5 chess-blocker bypassed by construction).

## Numbers (filed, both arms identical)
- Base 62/64 (2 known p0_wilson/newcombe cosmetics, same as every wave). Disjoint/replication/roster gates PASS both arms (24, has_clean True).
- Split: R arm ramp 12/12, sine 12/12, random 1/12; S arm ramp 12/12, sine 12/12, random 1/12. Within (R-ramp, S-sine) == cross (R-sine, S-ramp) == 12/12 (Wilson 12/12 CI [0.76,1.00]; within-vs-cross Newcombe [-0.24,+0.24] — identical, null).
- Structured (12/12) vs random (1/12, CI [0.01,0.35]): Newcombe [+0.55,+0.99] excludes 0 — structured coverage genuinely exceeds random in both arms.
- Chess-late 4/12 both arms (CI [0.14,0.61]) — the program's one stable number, unchanged. Coverage 0.6042 (29/48), clean 25/36 (=12+12+1), mean size 1.812, qhat 148.7879 both arms (calibration rock-stable across substrates, 5th replication).
- Fixed-scale support: structured clean -113.2 (R) / -113.3 (S) — ~130 nats stronger than CT random-clean -241.9, above -qhat -148.79 → covered. Richness in fixed-scale terms, no recalibration needed.

## Taught-vs-test distance (Observed, wrap-confounded — read carefully)
- R-within (ramp vs ramp) q25/50/75 = 265/354/364; S-within (sine vs sine) = 777/790/851; CT random-vs-random was ~1150-1208.
- Wrap mechanism VERIFIED by simulation (this session, 2000 trials, 150-dim): no-wrap E[dist] = 104.9 (matches the naive √150·σ prediction exactly); with byte-wrap mod-256, uniform base → mean 488, q 431/500/564. Ramp (linear sweep) wraps less than uniform; sine (arcsine extreme-clustering at 0/255) wraps more. Observed ordering ramp < uniform-sim < sine is exactly what wrap predicts. So the R-vs-S distance gap measures base boundary-density, not learning. The distance channel is confounded here: consistent with shared structure (both << CT-far) but cannot cleanly separate it.

## Verdict
CROSS-FAMILY TRANSFER NULL — in the vacuous direction: structured tests are covered regardless of which structured family was taught (within==cross==12/12, arms byte-identical in outcomes). Together with SC (random teach vs structured teach → same 12/12 on structured tests), coverage is a property of the TESTS (they exceed threshold: support -113 > -148.79), not of teaching. The licensed queue's cross-family question is answered as asked and dissolves: there is no teaching effect to generalize, so "generality across families" has nothing to ride on. Random tests stay 1/12 (threshold noise, 5th replication); chess-late stays 4/12.

This CLOSES the licensed queue: E3 (growth dead) + KS (K-flat, shuffle null) + SC (richness-not-teaching) + XF (within==cross). Claim ceiling stays computational demonstration. Next: push pile → full-parity repo-lane run (fire order needed) → nursery-loop draft.
