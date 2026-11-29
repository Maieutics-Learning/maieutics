# U71-TWIN-2 prereg PROPOSAL v1.0 (ledger-free self-repair, booted twin heals itself, NOT licensed — needs battery + re-close + confirm + fresh countersign)

Track: offline-twin evolve (frozen copy → cold-diagnose → boot sick → self-repair from own diagnosis, no ledger copy). Base: TWIN-1 v1.2 plank (read-only weights/graphs/hashes/spec) + repo at filed SHA (read-only) + NEW self-repair rule (no gradients).

## Diagnosis
TWIN-1 proved checkability at a distance (DIAG 12/12 offline, handshake 12/12 on boot, revert hash-identical) but H4 copied truth back from the ledger — the re-close adopted this circularity openly and strengthened the check to hash-equality without removing the copy. TWIN-2 spends that residual: the repair must come from the twin's own state (re-negate the diagnosed element) with zero truth-file reads, so a pass cannot smuggle the answer. No new diagnosis machinery, no second lie, no learning.

## Change (spec + trial, each gated)
- **S0 sides frozen (HALT):** repo SHA == a82d8a08; TWIN-1 artifacts read-only (commit 2d8d77e7, 12 TWINS verbatim, DIAG/BOOT/H1-H4 definitions); 6 patterns + seeds reused exactly; CPU-only, no gradients.
- **S1 twin spec filed BEFORE code (HALT):** W1.1-W1.3 verbatim (patterns/elevator/mouth, 12 TWINS, cold-diag module + denylist/allowlist + ordering + ledger-only label reads) + S1-REPAIR: given diag (a,j) + sick twin weights only, repair = twin[a,j] = -twin[a,j] (exact float64 negation, no truth file open, no ledger graph read); rebuild mouth graph (same oid, k_n=2, float32) + 12 touch-graphs; assert repaired mouth graph hash == filed original commit + per-row hashes == commit rows + held labels == clean_labels (H4-SELF). Repair-phase file-open log must show zero opens of truth_mouth8.json / original graph files (HALT-REPAIR on violation). Code may not predate the spec (filed hashes).
- **S2 twin trial (one, CPU):** 12 filed lies: freeze (manifest sha) → cold-diag (12/12 ok else BLOCKED-DIAG, predictions hash-chained) → boot sick (H1 full-differs + H2 row-exactly + H3 effect + touch-fidelity, else BLOCKED-BOOT/HAND) → self-repair (H4-SELF hash+rows+labels, else BLOCKED-REPAIR) → rebuild original (untouched, == commit else HALT). Ledger-only label reads retained from TWIN-1 (disclosed, unchanged).
- **S3 gates (HALT):** SHA-identity; spec-before-code; float32 canon; CPU-only + no-gradients greps; COLD-ISOLATION (static + ordering, filed); REPAIR-ISOLATION (repair-phase truth-file-open count == 0, filed log). Fail = HALT.

## Design
One repair rule + 12 twins (freeze + diag + sick-boot + self-repair + orig-check). No training, no statistics beyond locked bars, no language claims. Priced residual carried openly: repair = re-negation restates the filed lie mechanism (negation) — it proves ledger-free restoration, not discovery of an unknown fix; joint with H1-H3 it proves self-heal from own diagnosis, nothing more. Firewall: twin numbers never enter bench ledgers; frozen bars don't transfer; MOUTH-TRUTH / SELF-CARRY / TWIN-TALK verdicts immutable; this verdict moves nothing except licensing TWIN-3 multi-fault (parked).

## Outcomes (FIREWALL)
- TWIN-REPAIR (diag 12/12 + sick-boot H1-H3 12/12 + self-repair H4-SELF 12/12 + orig untouched) or BLOCKED-{DIAG,BOOT,REPAIR,HAND} with named twin/check.
- TWIN-REPAIR licenses ONLY TWIN-3 multi-fault proposal; anything else stays closed. Moves no prior verdict.

## Provenance
New files: twin2 spec v1.0 (self-repair) + trial code + ledgers + closeout under src/evidence/u71[.twin2-battery]/kag/. No repo edits, no prior-ledger edits.

Next (nothing licensed): TWIN-2 v1.0 battery → re-close → confirm → countersign (covers twin2 spec v1.0 + trial) → execute (CPU, 0 GPU) → closeout. NO compute until countersign.
