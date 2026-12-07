# S-resub battery-countersign — CONFIRM-as-filed with constraint (2026-12-08, pre-fire)

Pre-review single (fresh-eyes, before fire): REJECT (hardest flaw = S≤2/12 gate "statistical ghost" vs random-byte 1/12 anchor; cheapest fix = n≥60/arm).

Adjudication: REJECT-as-verdict REJECTED with reason; constraint ADOPTED (report exact CIs for every contrast; S-gate is asymmetry-replication, not zero-proof). Rationale:
- A1 (S≤2/12 ghost): REJECT. Gate is joint R≥10/12 AND S≤2/12 — the separation (10/12=0.833 vs 2/12=0.167, Fisher p<0.001, Newcombe d≈0.67 CI excludes 0) has power at n=12. S-vs-random (2/12 vs 1/12) overlap is real but irrelevant: the claim is R-high-vs-S-low asymmetry replication, not S=0 proof. Filed as limitation: S≤2/12 does NOT prove zero vs anchor, only low vs R.
- A2 (wrap-only-variable confound): REJECT. Prereg covers fail-both as STRUCTURE-LOSS (|Δ| CI includes 0 both arms) and mixed as UNRESOLVED — fails-both is a verdict, not an ambiguity.
- A3 (Fisher p=1.0 → 8/12 recovery is gambling): REJECT. Baseline p=1.0 is H same-vs-other (kind-level), not resub. Resub baselines are R 11/12 vs S 0/12 — recovery 8/12 vs 2/12 (d=0.50, Fisher p≈0.04, Newcombe excludes 0) is powered at n=12. Bar is PASS=filed either way, not a signal claim.
- A4 (WITHHELD passive): REJECT with clarification. WITHHELD is readout check (B3), not mechanism isolator; isolation is the two wrap-arms moving opposite (both-directions rule). Adopted as reporting constraint.
- Cheapest-fix n≥60: REJECTED as stated. 5× volume breaks the same-lane/timeout-7200 constraint and equal-budget doctrine; effective-n is already filed as unresolved in rel-v11 note. Fresh seeds (es3300-series) are the fix, not larger n. CI widths (~±0.24 at n=12, per rel nc_same_minus_other) filed openly instead.

## Fire license
1 CPU kernel, timeout 7200, enableInternet true (same lane as rel-v11/XF/full-parity), title big-monty-sresub-probe-v11-cpu. Cost risk: ~9× _ct_run (rel 7 + 2 wrap arms); timeout-VOID is honest. Pool spend authorized by owner order 2026-12-08 ("go ahead and run everything" — covers this queued fire; gates above still bind).
Kernel implements all three (verified pre-fire: rel_disjoint fail-closed extended to new families, B1/B2/B3 text + verdict encode WRAP-CONFOUNDED/STRUCTURE-LOSS/UNRESOLVED, famhash, weak_license none, no relational-signal claim).
Post-fire owed: poll to COMPLETE → results + note (T2 checkpoint shape) → post-review + planted-flaw probe → countersign → push on order. T3/T4 unaffected (still need own battery-countersign + sandbox/Phase-7 + fire orders).
