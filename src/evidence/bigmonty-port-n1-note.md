# N1 note — surprise module RUN (2026-12-04): port-bar FAIL (no-beat), pipeline PASS

Kernels: `big-monty-n1-surprise-v1-1-cpu` (149671681) → ERROR in 2 polls: kill-switch fail-closed on HTTP 403 (user.uploads.dev unreachable from Kaggle — artifact hosting, not a code bug; the physical block worked exactly as designed). Fix: P0 PASS artifact EMBEDDED in-kernel (slim 3,652 B, sha256 5df603eb…) instead of URL-fetched. Re-fired FRESH slug `big-monty-n1-surprise-v1-1b-cpu` (149671966, never version-2 onto ERROR) → COMPLETE, 41/42 checks, sole FAIL = the preregistered transient-beat bar itself.

## Kill-switch (green on re-fire)
killswitch_fetch/hash/p0pass all PASS (embedded sha match, required checks learn_12/test_split/determinism_50x/roster/seqno all ok). Port shapes reproduce P0 exactly: fam_chess 0.5, fam_wiki 0.1667, late 0.8333, clean_abst 0.0; determinism/inventory/seqno/constmorph all green.

## Surprise (gameplan §2-N1, causal predictors, horizon k=1, raw channel; bright_T null-flat → scored raw-only, disclosed)
- Predictors: persistence, per-sensor running mean, causal linear (fit last ≤10 slots, extrapolate). Transient slots = |d(raw)| ≥ 0.50 (S2 threshold); ties excluded; win-rate vs 0.5 with Wilson CI.
- Full-28 MAE: persist 0.4211 < mean 0.4328 < linear 0.4472. Transient win-rates: linear-vs-persist 0.3639 CI (0.3496, 0.3784) — persistence WINS, CI excludes 0.5 the wrong way; linear-vs-mean 0.5252 CI (0.5102, 0.5401) — linear edges mean.
- E0-four table filed (transient slots present on all pairs). Per-exam peak/mean/slot error lines filed for all 28.
- Verdict: N1 port-bar FAIL (no transient beat). n1_halt_surprise = true filed — surprise-dependent claims halt; N2/N3 modules do not consume surprise and proceed on their own bars (flag travels with them).

## Files
src/evidence/bigmonty-port-n1-results.json (37,952 B). Kernel sources: scratch/kaggle-n1-surprise-v11.py (v11b submitted; v11 = ERRORed first attempt, kept for the fail-closed record).
