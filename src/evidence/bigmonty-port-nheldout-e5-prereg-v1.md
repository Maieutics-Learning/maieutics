# N held-out confirm + E5 real calibration prereg v1.0 — PROPOSED (NOT licensed, no compute fired)

License: proposed by assistant 2026-12-05 in response to user "pre-countersigning all the legal ones". No owner license to execute. Pre-countersign (fresh-eyes single) runs on this file; compute fires only under a later explicit license.

Part A — N held-out confirm (was gated, never ordered):
- Design: identical R0 vs R1 vs R2 router comparison (same grids A/B/C, same LMs, same dots/med pipeline) on FRESH held-out seeds (seed set disjoint from the filed 67-trial run; frozen list at build: next-seed-block rule, no cherry-picking).
- Bar: qualitative-pattern reproduction, filed honestly either way — R1≡R0 (dots cancel, owned miss) AND R2 deltas inside nulls (CIs include 0). Deviation on either = filed as non-reproduction with the exact delta table. Descriptive only; no fix claims.

Part B — E5 real calibration (N3's residual: gate NOT met on 4/24 coverage; anti-signal +0.30):
- Design: FRESH real calibration exams, window-disjoint from ALL of P0/N1/N2/N3 windows (disjointness check in-kernel, fail-closed like the N1 kill-switch: overlap → ERROR, not silent proceed). Minimum 48 exams (12 chess-fam / 12 chess-late / 12 wiki / 12 clean-random), frozen windows at build.
- Coverage fix (frozen): gate requires BOTH clean-abstain ≥ 0.70 AND covered ≥ 12/24 (N3 failed the second conjunct at 4/24). Both with 95% CIs.
- Anti-signal check (frozen, descriptive): abstained-accuracy minus overall-accuracy with CI and sign filed; a repeat positive (abstaining the right answers) confirms the doubt channel is inverted, not merely weak.

Frozen bars: Part A = pattern reproduction (descriptive tables + CIs). Part B = conjunctive gate (abstain AND coverage) + anti-signal sign filed. No decision use of E5 output regardless of outcome.

Firewall: same as N3 (hash-gated artifact embedding if P0 artifact reused; window-disjointness fail-closed; no store writes; no decider changes). Claim ceiling: computational demonstration.

Cost: ≤2 CPU Kaggle kernels (held-out + E5, fresh slugs). Ledgers + notes; post-countersign before any calibration-use claims.
