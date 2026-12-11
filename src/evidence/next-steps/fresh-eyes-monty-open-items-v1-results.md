# Monty-lane open-items review v1 (2026-12-10)

Premise: Monty adapter lane, upstream tbp.monty v0.58.0, adapter-side only, zero Monty edits. DONE: parity lane live + smoke v12 8/8 + P0/N1/N2/N3 + E5 + XF (coverage=test property) + S-install gate curve COMPLETE g50/g10e/g05i/g25a VOID (R holds U fails, joint unsatisfiable, midpoint REFUTED terminal). PROPOSED unfired: P per-dot rerun (only reopen), A arch-pivot, R recalibrate denied, overlay full-parity, sensor F1/F2/F3.

## Fresh-eyes 1
1. S-install Gate Curve: License BLOCKED. Close with joint satisfiability proof. / 2. P per-dot Rerun: PENDING, execution trace. / 3. A arch-pivot: PENDING, structural validation. / 4. R recalibrate: DENIED, manual override. / 5. Overlay Full-Parity: PENDING, checksum verification. / 6. Sensor F1/F2/F3: PENDING, hardware handoff.
Ruling: PARTIAL. Accept order gate-dead then P then A. Reject invented bars (hardware handoff does not exist; R has no licensed manual override; joint-satisfiability proof misstates a VOID terminal).

## Fresh-eyes 2
Upstream parity PENDING to full-parity run / P0-N3 PENDING (smoke raw-github only) / XF proven CLOSED / S-install DEAD VOID / U64h F1/F2/F3 PENDING / A PENDING / R DEAD denied CLOSED / P PENDING reopen.
Ruling: ACCEPT structure with corrections. Reject E5 hardware soak (no hardware lane, E5 done), reject License Proprietary (upstream Apache-2.0 pinned, adapter ours), vague Trigger P-run replaced by filed bar below.

## Gemini
Upstream license audit / overlay full-parity 100 pct / F1 discovery-only no state updates / F2-F3 preregs committed / F2 trace / F3 trace / P per-dot resolves U-failure without A or R / terminal freeze with zero-diff tag.
Ruling: PARTIAL. Accept core order parity then F1 then F2/F3 preregs then runs then P last. Reject license-audit (pin already filed, convention is zero edits not audit) and terminal-freeze (no such release process).

## Adjudicated open-items list (filed)
1. S-install gate curve: CLOSED VOID terminal, no re-tune, no license.
2. XF crossfamily: CLOSED (coverage=test property).
3. Overlay full-parity run: PROPOSED unfired (needs fire order). Bar: repo-lane byte-exact pass.
4. Sensor F1: finding CLOSED discovery-only; F2/F3: each needs own prereg+battery+countersign+fire order.
5. P per-dot rerun: PROPOSED unfired, ONLY reopen. Bar: per-dot U-install with R held (else stays VOID).
6. A arch-pivot: PROPOSED unfired (needs mini-prereg + fire order).
7. R recalibrate: DENIED pattern, closed unless owner issues new version (not licensed).
Lane verdict: NOT FINISHED until items 3-6 resolve or owner kills. Score: 3/3 on-brief, structure accepted with corrections, 0 new licenses.
