# Stage 1 v1.2.3 — countersign + fire order (2026-12-16)

Owner, in chat 2026-12-16, after the v1.2.3 draft + single-check PASS
were presented: "go for it"

That is a version-bound countersign of `stage1-mini-prereg-v1.2.3.md`
(this version only; v1.2.2 draft and countersigned-but-unfired v1.2.1
stand SUPERSEDED, records kept) plus an explicit fire order for the
Stage-1 wave under that prereg, interpreted in sequence with the
preceding exchange (countersign -> freeze -> fire order -> run).

Fire chain per prereg, in order:
1. Step-0 calibration probe already filed:
   `stage1-calibration-v13.json` (probe seeds 2001-2010, median nav
   cover 97, median rand cover 564.5 -> T* = 48; STOP guard
   median-nav>=80 met; cap 20,000 non-binding).
2. Frozen driver `stage1-driver-v1.2.3.js` (header frozen at this
   countersign; logic unchanged from the parse-checked draft).
3. Wave: `stage1-wave1-v123.json` (20 seeds x nav/nb/rand + twin
   nav'/nb'/rand', gated rows at T*=48 + item-11 sensitivity rows at
   H={12,24,48,96,192,768}, seed-7 trace, adjacency dumps). No pool,
   no Kaggle, no network.

Recorded with the countersign:
- Item 8 owner ruling stands (measure all; gate over-baseline only).
- Item 11 sweep is report-only/gate-invisible; verdict reads T* only.
- Gemini legs on v1.2.1/v1.2.2/v1.2.3 remain OWED (429 quota block
  throughout 2026-12-16). Firing with the leg outstanding is the
  owner's recorded call ("go for it" after the owed-leg status was
  presented three times). A capped Gemini diff-check remains
  recommended post-fire; skip owned, not silent.
- No bar, arm, graph, n, STOP, VOID, or scope change vs the draft as
  single-checked. Filed stage1-wave1.json / stage1-wave2.json preserved.
