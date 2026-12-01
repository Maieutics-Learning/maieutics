# Fresh-eyes U64h-R1-CALIB prereg v1.0 battery — 10+4+2 (CLOSED, 7 adoptions → v1.1)

Premise: src/evidence/decomp/self-u64h-f1-q3-c26-prereg-v1.1.md is NOT this
premise. Premise here: src/evidence/decomp/self-u64h-r1-calib-prereg-v1.0.md.
Date: 2026-12-01. Reviewers: stateless root.generateText, sealed, parallel,
plain-string instruction with anti-fiction directive (first attempt with
object-form instruction returned 16 fiction pieces — discarded, re-run).
Raw: scratch/logs/r1calib-battery-barrage.json, -reclose.json, -confirm.json.

## Barrage 10

B1 calibration-premise STANDS. B2 seeds-disjoint STANDS. B3 W0-gates STANDS.
B4 Policy-A-scorable NEEDS-PATCH (unscorable excluded from denominator
inflates A(m) vs B/C; selection bias over B0=0 degeneracy).
B5 Policy-B STANDS. B6 Policy-C STANDS. B7 selection-mechanical STANDS.
B8 invariants NEEDS-PATCH (no explicit tt=19-hit/tt=20-FA boundary case).
B9 decoupled-null NEEDS-PATCH (stable arms may differ in SNR profile;
demands cross-check, not gate).
B10 scope-honesty STANDS.

## Re-close 4

R1 MATH NEEDS-PATCH (no significance/margin guard; luckiest-of-5 risk N=20).
R2 IMPLEMENTATION STANDS. R3 zero-winner NEEDS-PATCH (max-of-candidates
ambiguous when all score<=0; force explicit INCONCLUSIVE floor).
R4 RED-TEAM NEEDS-PATCH (same family as B4: denominator inconsistency across
policies; fixed by single construction).

## Confirm 2

C1 gates-suffice STANDS. C2 graft-interface NEEDS-PATCH (frozen deliverable
lacks signal-interface contract: shape/dtype/formula pointer).

## Adjudication (agent, 2026-12-01): ADOPT all 7 → prereg v1.1 canonical

- B4+R4 (same root cause): ADOPTED as scoring fix — A(m) switch-HR
  denominator = ALL 40 real-windows, unscorable windows count as misses;
  scorable fraction still reported. Denominators identical across policies
  by construction. Falsifier carried: any denominator inconsistency = HALT.
- B8: ADOPTED — inv-6 boundary case (tt=19 HIT, tt=20 FA, same bin).
- B9: ADOPTED as reporting requirement — switch-trunk late-window rate
  reported alongside stable-bin rate, >2x divergence flagged descriptively;
  stable arms remain the null by definition (no new gate).
- R1+R3: ADOPTED — selection only among score>0 + constraint-meeting
  candidates; winner must beat runner-up by ≥0.10 else INCONCLUSIVE; zero
  winners → INCONCLUSIVE, never a zero-score freeze.
- C2: ADOPTED — B-FREEZE extended with graft-contract block (signal formula
  pointer, per-slot vector layout dtype/shape, B0 estimator, all constants,
  T_cal derivation). Fork-incompatible input = stated graft blocker.
- Battery score: 9 STANDS + 7 NEEDS-PATCH all adopted. CLOSED. Canonical
  text: src/evidence/decomp/self-u64h-r1-calib-prereg-v1.1.md (version-bound
  for execution). Next: W0 build (driver surgery + twins + canned + 6
  invariants + hashes), then W1 s120-139.
- Limitation: one-provider correlated errors; reviewers cannot run code —
  code-checks owed at W0 (hash + twins + invariant recompute from filed
  vectors).
