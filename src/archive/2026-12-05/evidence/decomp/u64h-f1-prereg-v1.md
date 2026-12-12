# U64h-F1 signal discovery prereg v1.0 — PROPOSED (NOT licensed, no compute fired)

License: proposed by assistant 2026-12-05 in response to user "pre-countersigning all the legal ones". No owner license to execute. Pre-countersign (fresh-eyes single) runs on this file; compute fires only under a later explicit license.

Background (verbatim record): U64h verdict `ORACLE-ONLY` — no valid sensor; oracle loop works when told (`src/evidence/bundles/decomp-8.json` holds the U64h verdict family; exact verdict JSON name resolved at inventory). senMax 0/20, senPick 0/20, senMargin 8/20 with mean false-alarm 0.65, all at GATE1. Outside auditor (filed verbatim `src/evidence/reviews/2026-11-30-outside-biological-*.md`): F1 investigates *where* the 1–2-slot evidence lives; F2 adds thresholds only with a principled candidate; F1 needs a finite preregistered evidence inventory; exhaustion means every channel/window combo examined with a coverage report, not a few failed candidates.

Scope (discovery only, NO thresholds, NO sensor claims):
- Step 1 (mechanical, no compute): inventory pass over `src/evidence/bundles/decomp-8.json` (827 entries). Enumerate every entry matching /u64h/i plus /trunk|stream/i. File inventory table: path × role (verdict / trunk ledger / stream ledger / driver / prereg). This table CLOSES the source set: exhaustion is measured against it.
- Step 2 (1 CPU analysis kernel, read-only over filed artifacts + inventory table): for every inventoried channel, compute per pre-switch baseline windows and 1-slot / 2-slot post-switch windows. Channels = ALL evidence channels present in the trunk ledgers (no subsetting) plus existing temporal and channel-specific representations named in the ledgers.
- Permitted transforms (closed list): raw values; z-score vs the matched pre-switch baseline; first difference; ratio to baseline. FORBIDDEN: learned transforms, threshold selection, any tuning that manufactures an activation rate, any sensor verdict language.

Frozen bars (descriptive only):
- Coverage report: every inventory-row × (baseline, 1-slot, 2-slot) × transform cell examined, or explicitly excluded with a one-line reason. No silent omissions.
- Characterization table per cell: distribution shape + graded response vs change magnitude (ordered by environmental-change size where the ledger provides it). Qualifying-graded definition (frozen, NOT a sensor gate): monotone tracking of change magnitude across ≥3 ordered conditions with non-overlapping IQRs. Report which cells meet it, if any. No PASS/FAIL on the sensor question — F1 cannot pass a sensor.

Firewall: read-only analysis; no new simulation environments; no thresholds; no regulation wiring; no claim above computational demonstration. Claim tiers enforced on every table (demonstration vs analogy vs biological evidence).

Cost: mechanical inventory (worker-side reads, no Kaggle) + at most 1 CPU Kaggle kernel for the analysis table. Fresh slug if fired. Results filed as ledger JSON + note; post-countersign before any F2 or hookup use.
