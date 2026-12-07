# T2 checkpoint + audit process prereg v1.0 — LICENSED (2026-12-08 arc-1 order; process-only, zero compute)

Why: wave-3 T2 (checkpoint-everything + artifact-only auditor + round gate, rides the NEXT
battery wave). The relational kernel IS that wave. This file licenses the PROCESS, not a
kernel: every claim below is enforced by filing shape + review, not by code authority.
Blocked (9)/(10) untouched; no policy/memory/budget teeth.

## Checkpoint format (filed per battery wave, inside results JSON + note)
- `rel_checkpoint` block (in-kernel): prereg path+version, battery-countersign ref,
  seed table, family byte-hashes (sha256[:16]), battery states B1–B4, verdict string,
  unresolved-alternatives list, WEAK-license field ("none").
- Note (human-filed): inputs (kernel file + version + tip SHA), plan (prereg + delta),
  result (verdict + numbers), interpretation, unresolved alternatives, deviations
  (B1-as-executed single-kind note; seed-shift note) — each labeled, none merged.
- Ledger: results JSON + note + countersign + transcript + CHATLOG rows, pushed on order.

## Artifact-only auditor (runs at wave close)
- Post-review fresh-eyes single on the filed artifacts (results + note): verdict
  CONFIRM/CHALLENGE + hardest objection. Auditor gets artifacts ONLY: no model refs,
  no hidden state, no answer key (it recomputes NOTHING hidden — it checks traceability:
  can the claim be traced to rows? does the verdict follow from the battery?).
- Planted-flaw calibration (fresh-eyes flaw #3 answered): with the audit, hand the SAME
  reviewer seat a decoy one-line summary containing ONE deliberate falsehood about the
  filed numbers (e.g., transposed split). Auditor MUST flag it; a miss = auditor FAIL →
  the audit is re-run with a new reviewer, and the wave's audit is filed as UNCALIBRATED
  (claims stand on battery alone, capped at pilot).

## Round gate
- Battery B1–B4 states ARE the gate: any fail → wave files BATTERY-FAIL, no verdict,
  no downstream spend. Overhead cap: checkpoint + audit add zero kernels (process only);
  auditor cost = 2 generateText calls (post-review + planted-flaw probe), filed.
- Depth cap (state-explosion guard): auditor reads results JSON + note ONLY (not kernel
  source, not ledgers); dependency retention: verdict must name its exact input rows.

## Doubt instruments
- Expectation: auditor CONFIRM 0.60 (template-grade artifacts usually pass; planted flaw
  caught 0.80 — single salient falsehood in a short decoy).
- Pre-mortem: strongest — auditor rubber-stamps (blunt prompt mitigates; planted flaw
  calibrates); most likely — decoy too obvious (still calibrates the seat, not the wave).
- Nearest-failure: 2026-12-06 external-review round (adjudicate-don't-absorb).

Execution: LICENSED as process constraint for the relational wave. Post-review +
planted-flaw probe + countersign owed at close. Any knob-moving authority = new version.
