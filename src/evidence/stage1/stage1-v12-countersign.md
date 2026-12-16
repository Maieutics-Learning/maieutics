# Stage 1 v1.2 — countersign + fire order (2026-12-16)

Owner, in chat 2026-12-16: "Ok, go ahead and run it. countersigning everything.
Take a fresh crack at it"

That is a version-bound countersign of `stage1-mini-prereg-v1.2.md` (this
version only; v1.1 stands SUPERSEDED on this countersign, record kept) plus an
explicit fire order for the Stage-1 wave under that prereg.

Fire chain per prereg, in order:
1. Step-0 calibration probe (5 disjoint seeds, part of this license):
   `stage1-calibration.js` -> `stage1-calibration.json`; T* = floor(0.5 x M);
   M < 40 = STOP (no driver, no wave).
2. Frozen driver `stage1-driver-v1.2.js` written after T* is filed, verbatim
   graph/start/RNG core copied from the calibration script.
3. Wave 1: `stage1-wave1.json` (20 seeds x nav/nb/rand + twin nav'/nb'/rand',
   seed-7 trace, adjacency dumps). No pool, no Kaggle, no network.

No bar, arm, graph-shape (48 nodes / 3 clusters x 16 / degree ~4), n, T* rule,
VOID, or scope change vs v1.2. The v1.1 adjudication's suggested one capped
single-check on the v1.1->v1.2 diff was not separately run: the owner order
above (“countersigning everything… run it”) supersedes that reviewer-step
suggestion. Recorded here so the skip is owned, not silent.
