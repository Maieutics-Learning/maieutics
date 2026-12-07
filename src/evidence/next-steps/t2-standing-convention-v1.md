# T2 checkpoint + audit — STANDING CONVENTION v1.0 (2026-12-08 arc-1-continue order)

Status: LICENSED as standing process (zero kernels, reviewer-labor only).
Pilot: relational wave (150208689 v1) — post-review CONFIRM + planted-flaw probe PASS.
Adopts verbatim, no changes: `src/evidence/next-steps/t2-checkpoint-prereg-v1.md` v1.0.

## Rule (binds every battery/kernel wave from here on)
At every wave close, file all five:
1. Checkpoint block in results JSON + note: prereg path+version, battery-countersign
   ref, seed table, family byte-hashes (sha256[:16]), battery states B1–Bn, verdict
   string, unresolved-alternatives list, WEAK-license field.
2. Note with inputs (kernel file + version + tip SHA) / plan (prereg + delta) /
   result (verdict + numbers) / interpretation / unresolved alternatives /
   deviations — each labeled, none merged.
3. Artifact-only post-review on the filed artifacts (verdict CONFIRM/CHALLENGE +
   hardest objection; reviewer gets artifacts ONLY: no model refs, no hidden state,
   no answer key — traceability check, not recompute).
4. Planted-flaw probe: with the audit, hand the SAME reviewer seat a decoy one-line
   summary containing ONE deliberate falsehood about the filed numbers. Auditor MUST
   flag it; a miss = audit UNCALIBRATED, wave claims capped at pilot (stand on
   battery alone).
5. Ledger: results + note + countersign + transcript + CHATLOG rows, pushed on order.

## Round gate + caps
- Battery states ARE the gate: any fail → BATTERY-FAIL, no verdict, no downstream
  spend.
- Overhead cap: checkpoint + audit add zero kernels (process only); auditor cost =
  generateText calls, count filed.
- Depth cap (state-explosion guard): auditor reads results JSON + note ONLY (not
  kernel source, not ledgers); verdict must name its exact input rows.
- Any knob-moving authority = new version + new order. Blocked (9)/(10) untouched;
  no policy/memory-write/budget teeth.

## Doubt instruments
- Expectation: auditor CONFIRM 0.60 (template-grade artifacts usually pass);
  planted flaw caught 0.80 (single salient falsehood — pilot: both hit).
- Pre-mortem: strongest — auditor rubber-stamps (blunt prompt mitigates; planted
  flaw calibrates); most likely — decoy too obvious (still calibrates the seat).
- Nearest-failure: 2026-12-06 external-review round (adjudicate-don't-absorb).

## Fresh-eyes pre-review single on this adoption
- Pre-review 2026-12-08: LICENSE-AS-IS (hardest objection = auditor verifying
  zero kernels from artifacts — REJECTED: auditor checks traceability, not
  execution; zero-kernel enforced by filing shape). Ruling:
  fresh-eyes-arc1-continue-pre-v1-results.md. T2 ADOPTED AS STANDING.

Execution: LICENSED standing. Each future wave's post-review + probe + countersign
owed at its close. WEAK-license constraint carries: only full-δ CONFIRM + fresh runs
unlock anything.
