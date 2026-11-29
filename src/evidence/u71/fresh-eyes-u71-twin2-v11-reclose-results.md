# Fresh-eyes U71-TWIN-2 v1.1 re-close + confirm results (4 + 2 reviewers, 2026-11-29)

Artifact: premise-u71-twin2-v1.1.md + u71-twin2-prereg-proposal-v1.1.md (one functional hardening on v1.0: fresh-process repair isolation + code-grep + truth-absence; no bar moves).
Ask: STANDS / NEEDS-PATCH + hardest remaining point; confirm CONSISTENT / INCONSISTENT.

## Re-close verdicts (4/4 STANDS, 0 new adoptions)
- re1 STANDS — isolation now sound (fresh process + truth-absence neutralizes bypass); hardest point restates priced re-negation tautology (restoration, not discovery). No patch.
- re2 STANDS — fresh-process + grep closes memory/mmap bypass; hardest point restates tautology with claim-scope warning (don't inflate in closeout). No patch.
- re3 STANDS — fresh process decouples cold-diag from self-repair; hardest point: isolation closes bypass but not tautology (verification of symmetry). Priced. No patch.
- re4 STANDS — process-isolation + grep + start-table kills truth-in-RAM carry-over; hardest point: symmetric flip proves apply-diagnosis, not derive-state. Priced. No patch.
- Verbatims: src/evidence/u71/twin2-battery/re1-utwin2 .. re4-utwin2.

## Adjudication
- 0 new adoptions. v1.1 hardening accepted as sufficient by all four; tautology objections all concede scope ("as long as restoration-not-discovery is maintained"). Version stays v1.1.

## Confirm verdicts (2/2 CONSISTENT, 0 new)
- dc1 CONSISTENT — hardest point: diag (a,j) is truth-derived; isolation rests on repair-function narrowness (only index+sign cross the boundary, never the original value). Filed as implementation check for the trial (grep + arg audit).
- dc2 CONSISTENT — hardest point restates tautology (mirror, not intelligence); priced as restoration-not-discovery.
- Verbatims: src/evidence/u71/twin2-battery/dc1-utwin2, dc2-utwin2.

Score: barrage 10/10 STANDS → v1.1 patch → re-close 4/4 STANDS + confirm 2/2 CONSISTENT → battery CLOSED STANDS v1.1. Next: owner countersign on exact v1.1 (premise + proposal) before any spec/code/compute. NO compute, NO PUSH.
