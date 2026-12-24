# Stage 3A CALIB prereg (2026-12-24) — bars frozen by prereg-v0.2 rule from scan

Parent: stage3-prereg-v0.2-DRAFT.md (countersigned 2026-12-24, record
stage3-3A-countersign.md). Scan: fired x1 report-only seeds 105001-105040 spent,
ledger hash 4a6118b5, closeout stage3-3A-scan-closeout.md. This calib is the next
gate in the 3A chain only. No compute has run on calib seeds.

## Identical process (nothing re-tuned)

Same driver pipeline as the scan: GM0 adjHash 068a7f88; wfB (salt 12) + B13;
step-24 rewiring (3 intra-A + 3 inter-A/B removed AND added, seed-deterministic);
FULL = timed evidence over the full 48-step walk (door list frozen at first-entry
adjacency: adj1 steps 0-24, adj2 steps 25-48); FROZEN = timed evidence steps 0-24
adj1; RESET = timed evidence trace[24..] adj2; NONE = nb (salt 2) trace48 on adj1.
Probes: all 12 rewired doors scored every seed (changed cell) + unchanged doors
(retention). Identity assert (120 stage-1 rows) and GM0 hash assert retained.

Driver changes allowed for calib version (build step, documented in its header):
(1) exactPermP fixed — scan version overflowed (1<<40); calib uses exact DP
sign-flip over scaled-integer sums (the recomputation method already validated on
scan rows); (2) rig arm added (see below); (3) seeds/scope set to calib block.
No other change to frozen components, arms, probes, or metrics.

## Bars (derived by prereg v0.2 line-26 rule from scan actuals, frozen here)

Scan pooled FULL-FROZEN changed-door gap = +107 correct probes of 480.
Minus 5 identical-process allowance = 102.

PASS requires ALL of:
- Pooled FULL-FROZEN changed-door gap >= +102 correct probes (of 480)
- Sign: FULL > FROZEN on >= 34/40 seeds
- Exact sign-flip perm p < .01 (one-sided, DP exact)
- Retention: FULL >= FROZEN - 0.05 (mean unchanged-door accuracy diff)
- Rig PASS: nb evidence+B13 pooled door-prediction accuracy (changed+unchanged
  probes) > rand-explorer evidence+B13 pooled accuracy on the same seeds;
  rig FAIL voids the block (bars unmoved, fresh block typed in next version).
  Rig itself is not new: it is predeclared in prereg v0.2 common substrate
  (nb > rand or VOID); the scan driver omitted the rand arm (report-only scan),
  and this draft operationalises it for the calib driver.

## Seeds and chain

Calib seeds 106001-106040, UNSCORED. Run x2 bit-identical (house rule).
PASS -> conf draft same gate values full-size fresh seeds 107001-107040 ->
battery -> driver -> countersign -> fire x2 = 3A verdict.
FAIL -> calib rests at STOP, bars unmoved, 3A returns per house chain.
Any driver defect found at calib build/fire is disclosed like the scan's
(D2a crash fix, perm overflow) — hashes recorded, seeds spent only if computed.
