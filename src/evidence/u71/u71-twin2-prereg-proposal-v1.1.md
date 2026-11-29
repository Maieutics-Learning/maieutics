# U71-TWIN-2 prereg PROPOSAL v1.1 (ledger-free self-repair, fresh-process isolation, NOT licensed — needs re-close + confirm + fresh countersign)

Track: offline-twin evolve (freeze → cold-diagnose → boot sick → self-repair from own diagnosis, no ledger copy). Base: TWIN-1 v1.2 plank (read-only) + repo at filed SHA (read-only) + self-repair rule v1.1 (no gradients).

## Diagnosis (unchanged from v1.0 except isolation)
TWIN-1 H4 copied truth back (circularity adopted). v1.0 proposed ledger-free re-negation with file-open isolation; barrage accepted the design but killed the proof: cold-diag legally loads truth into RAM, so the same process could carry it into repair without opening the file (memory/mmap/cache bypass ×7 reviewers). v1.1 keeps the repair (re-negation) and replaces the proof with fresh-process isolation. The tautology objection (re-negation restates negation) stays priced openly — this wave proves ledger-free restoration, not discovery.

## Change (spec + trial, each gated — v1.1 CHANGE is S1-REPAIR isolation only)
- **S0 sides frozen (HALT):** unchanged (repo SHA == a82d8a08; TWIN-1 artifacts read-only; 12 TWINS verbatim; CPU-only, no gradients).
- **S1 twin spec filed BEFORE code (HALT):** W1.1-W1.3 verbatim + S1-REPAIR v1.1: repair inputs = sick twin file + diag (a,j) + sick value ONLY (fresh process; parent passes no truth bytes); repair function `self_repair(twinW, a, j)` greps clean of truth/original/ledger/commit/manifest identifiers (filed grep log, zero hits else HALT-REPAIR-ISO); process-start file table must not contain truth_mouth8.json sha (truth-absence asserted in-trial); repair op = twinW[a,j] = -twinW[a,j] (float64 negation); file-open log retained (zero truth opens) as second witness, not the sole proof; ordering explicit: repair blind → rebuild → compare (no hash read before repair). Code may not predate the spec.
- **S2 twin trial (one, CPU):** unchanged (12 lies: freeze → diag 12/12 → sick-boot H1-H3 + touch → self-repair H4-SELF 12/12 → orig untouched), with v1.1 isolation asserts (fresh-process + grep + truth-absence + file-open log) all filed per twin.
- **S3 gates (HALT):** SHA-identity; spec-before-code; float32 canon; CPU-only + no-gradients; COLD-ISOLATION (unchanged) + REPAIR-ISOLATION v1.1 (fresh-process + grep + truth-absence + file-open log). Fail = HALT.

## Design (unchanged except proof)
One repair rule + 12 twins. No training, no statistics beyond locked bars, no language. Priced residuals carried openly: (a) re-negation tautology (restores the filed negation, doesn't discover a fix); (b) isolation proves no truth bytes in the repair process, not no-truth-in-universe (cold-diag read truth earlier by design). Joint with H1-H3 + H4-SELF this proves ledger-free restoration from own diagnosis, nothing more. Firewall unchanged.

## Outcomes (FIREWALL, unchanged)
- TWIN-REPAIR (diag 12/12 + sick-boot H1-H3 12/12 + self-repair H4-SELF 12/12 + orig untouched) or BLOCKED-{DIAG,BOOT,REPAIR,HAND} with named twin/check.
- TWIN-REPAIR licenses ONLY TWIN-3 multi-fault proposal; moves no prior verdict.

## Provenance
New files: twin2 spec v1.1 (fresh-process repair) + trial code + ledgers + closeout under src/evidence/u71[.twin2-battery]/kag/. No repo edits, no prior-ledger edits.

Next (nothing licensed): TWIN-2 v1.1 re-close → confirm → countersign (covers twin2 spec v1.1 + trial) → execute (CPU, 0 GPU) → closeout. NO compute until countersign.
