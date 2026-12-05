# Big-Monty encoding-fix prereg v1.0 — PROPOSED (NOT licensed, no compute fired)

License: proposed by assistant 2026-12-05 in response to user "pre-countersigning all the legal ones". No owner license to execute. Pre-countersign (fresh-eyes single) runs on this file; compute fires only under a later explicit license.

Problem (verbatim record): P-F flat — every dot matches every exemplar; decisions are microscopic accumulated differences. Blip/stale collapse to switch; shape channel M3b lifts switch only (familiar 18/45 vs 10/8/4-arm baselines 15/45: switch-only gain). N1 proved surprise-as-designed useless (persist wins transients). N3 proved doubt-as-designed anti-useful (+0.30). The encoding does not discriminate; no learning rule on top can work yet.

Scope (adapter-side search with a FROZEN protocol, not a claimed fix):
- Candidate channel family (exact formulas frozen here, all computed from already-recorded slot streams raw + bright_T, per-exam B0):
  - C1 sign-of-curvature: s[t] = sign(d2(raw)[t]) × min(1, |d2(raw)[t]| / B0), d2 = second difference over slots.
  - C2 local-variance: v[t] = sd(raw[t-2..t+2]) / B0, 5-slot window, edges mirrored.
  - C3 bright-robustness: r[t] = clip((bright[t] − raw[t]) / B0, −1, 1).
  Each candidate is tested ALONE (appended to the frozen sensor message set, never replacing it mid-battery) and then all-pairs, on the identical 28-test battery + clean/random controls, same null-dial pipeline as the frozen N script (raw-only, h0 flat; bt/b pass-through), same B0 rule, fair slots/seeds. Grid arm B (32/200) only — the question is channel efficacy, not grid scaling (answered by N).
- Scored classes (the battery's routable classes): chess-fam (es 108–113), chess-late (es 120–125), wiki (es 210–215). Novel/clean descriptive only (no correct route).
- Nothing else changes: no store writes, no decider changes, no threshold tuning per candidate (frozen reporting: per-class accuracy + Wilson CIs).

Frozen bars (descriptive + kill rule):
- Primary: per-class accuracy (chess-fam, chess-late, wiki separately, never pooled) vs the frozen baseline, with 95% CIs. Family ALIVE only if ≥1 candidate lifts BOTH chess-fam AND wiki (the two weak classes per P0/N baselines) with CIs excluding the baseline. Else the family is DEAD, filed honestly, no rescue analysis. Per-candidate per-class deltas filed separately; ALIVE names the qualifying candidate(s); non-qualifying candidates recorded DEAD individually (no masking).
- Secondary: chess-late must not regress below its baseline level (guardrail, not a gate).
- No fix claims, no learning claims, no decision use of any candidate regardless of outcome.

Firewall: adapter-side only (no Monty fork); store/dials frozen during the battery (no learning writes); record-only; candidates never gate abstain/route/learn. Claim ceiling: computational demonstration.

Cost: 1 CPU Kaggle kernel (battery re-run ×7 configs: 3 alone + 3 pairs + all-three). Fresh slug. Results as ledger JSON + note; post-countersign before any follow-up use.

## v1.1 patch (single pre-review 2026-12-05, NEEDS-PATCH → adopted)
- Kill-rule naming: ALIVE names the qualifying candidate(s); per-candidate deltas filed, non-qualifiers DEAD individually (no masking).
- Firewall: store/dials frozen during battery, no learning writes. No other changes.

## v1.2 patch (build-time catch 2026-12-05, author-found before any compute)
- Grounded the kill rule in the battery's real classes: blip/stale do not exist in the 28-test battery (routable classes are chess-fam es 108–113, chess-late es 120–125, wiki es 210–215; novel/clean have no correct route). ALIVE now needs chess-fam + wiki lifts (the weak classes); chess-late is the guardrail.
- Pipeline honesty: null-dial pipeline as frozen (raw-only), not c=0.977/g=1.0 (P0-era dials, not the frozen N script); grid arm B (32/200) only, stated explicitly. No other changes.
