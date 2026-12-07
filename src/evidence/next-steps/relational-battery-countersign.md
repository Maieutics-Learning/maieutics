# Relational battery-countersign — CONFIRM-as-patched (2026-12-08, pre-fire)

Pre-review single (fresh-eyes, before fire): LICENSE-WITH-CHANGES (P1 stale-H0 explicit;
P2 H-random separate-noise explicit; hardest-flaw note = half-bar caution).
Adjudication: P1 ACCEPT (B4 check text + verdict encode H0: no persistence difference;
stale-dies = drop CI excludes 0; improvement = protocol-bug VOID). P2 ACCEPT (H-random =
own seed es3200 separate distribution + in-code comment; NOT a shuffle). Half-bar
cheapest-fix REJECTED as stated (pilot/CONFIRM ladder is program-wide convention);
caution ADOPTED as constraint: WEAK grants zero downstream spend (encoded in
rel_verdict + rel_checkpoint weak_license field) — only full-δ CONFIRM + fresh runs
unlock anything.
Kernel implements all three (verified by anchor: rel_disjoint fail-closed, B4 text,
famhash, weak_license). Syntax: delimiter-balanced, no es collisions (checked
in-worker). Design deviations filed in-note at close: B1-as-executed (single-kind
teach makes label-shuffle vacuous → roster-inclusion + resub floor); E5-48 inference
seed-shift (fresh grew 72→108, deterministic); WITHHELD weak-by-construction (code-path
only; load-bearing nulls are SHUFFLED+RANDOM).

## Fire license
1 CPU kernel, timeout 7200, enableInternet true (same lane as XF/full-parity),
title big-monty-relational-v11-cpu. Cost risk: ~5x XF trial volume; timeout-VOID is an
honest outcome (filed). Pool spend authorized by owner order 2026-12-08 ("kaggle pool
is open to you" + "go ahead and do that").
Post-fire owed: poll to COMPLETE → results+note (T2 checkpoint shape) → post-review +
planted-flaw probe → countersign → push on order. T2 rides this wave (process only).
