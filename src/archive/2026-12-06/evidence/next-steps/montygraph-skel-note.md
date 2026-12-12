# MontyGraph-skeleton — local re-score, edges (1)+(2) only, no new learning (2026-12-06, pre-licensed)

Source: filed `a4-v11-results.json` e5_exams (48 exams x 12-hypothesis evvec). No kernel, no Monty rerun.

## Edges
1. Train co-occurrence (verified, free): chain chess-e600→…→605 → wiki-e700→…→705 (filed train order). Two blocks + one bridge (605-700). Informative by construction.
2. Roster evvec-correlation (measured): pairwise Pearson of evidence across 48 exams. Result: r=1.0000 all 66 pairs (30 same-kind, 36 cross-kind; mean_same=1, mean_diff=1). UNIFORM CLIQUE — same non-separation disease as max-evidence (A4 cross-talk flat to 0.01). Edge (2) in this form is dead on filed data; filed so nobody rebuilds it.

## Readout consequence
Neighborhoods from (1) alone: chess top-1 → {chess}, wiki top-1 → {wiki}. Clean exams (no clean memory in A4 roster) top-1 to chess/wiki → wrong singleton, coverage 0/12. Does not beat A4 flat rule (4/24, clean 0/12). Skeleton with (1)+(2) only: STRUCTURE-EXISTS (train blocks) but SIGNAL-ABSENT (correlation flat).

## What earns keep
Edge (3) — evidence GROWTH per hypothesis over matching steps (not final max, not correlation of finals). Needs new capture: per-hypothesis evidence at each capture point (same guards as A4: CIs + permutation). That is a new kernel + mini-prereg + fire order. Queued under owner pre-license; not fired here (capture spec not yet frozen).

Verdict: SKELETON-LOGGED, edge (1) kept as index, edge (2)-as-correlation REJECTED, edge (3) queued.
