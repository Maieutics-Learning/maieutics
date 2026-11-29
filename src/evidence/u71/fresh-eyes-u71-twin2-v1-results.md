# Fresh-eyes U71-TWIN-2 v1.0 barrage results (10 reviewers, 2026-11-29)

Artifact: premise-u71-twin2-v1.0.md + u71-twin2-prereg-proposal-v1.0.md (ledger-free self-repair via re-negation, 12 twins, REPAIR-ISOLATION via file-open log).
Ask: STANDS / NEEDS-PATCH + hardest falsifier.

## Verdicts (10/10 STANDS, 0 NEEDS-PATCH, 1 convergent hardening thrust)
- r1 STANDS — falsifier: log-file/memory residue (shared buffer bypasses file-open check).
- r2 STANDS — falsifier: log-injection/shadow-read (mmap/pre-cached buffer bypass).
- r3 STANDS — falsifier: original-hash read before commit turns repair into search-and-match.
- r4 STANDS — falsifier: memory-cached truth (RAM resident from cold-diag, no file open).
- r5 STANDS — falsifier: log-spoofing/mmap (truth pointers dereferenced, no file open).
- r6 STANDS — falsifier: mmap truth (absent-from-address-space required, not just unopened).
- r7 STANDS — falsifier: triviality of re-negation (tautology) + (a,j) ledger-leak null-op risk.
- r8 STANDS — falsifier: repair-read isolation (cached truth write-back without file open).
- r9 STANDS — falsifier: log-bypass/memory-leakage (volatile cache write-back; needs memory-wipe).
- r10 STANDS — falsifier: self-repair tautology (scripted playback if truth known).
- Verbatims: src/evidence/u71/twin2-battery/r1-utwin2 .. r10-utwin2.

## Adjudication (ACCEPT / REJECT / PARTIAL per point)
- Convergent thrust (r1,r2,r4,r5,r6,r8,r9 — file-open log bypass via memory/mmap/cache): ACCEPTED. v1.0 REPAIR-ISOLATION (file-open count == 0) is necessary but not sufficient: cold-diag legally loads truth into RAM, and the same process could carry it into repair without opening the file. Patch v1.1: (a) repair runs in a FRESH process that never opens truth_mouth8.json (inherits only twin file + (a,j) + sick value); (b) repair function greps clean of truth/original/ledger identifiers; (c) file-open log retained + process-start truth-absence asserted (truth sha absent from repair-process file table). No bar moves, no new arms.
- r3 hash-read-before-commit: ACCEPTED as gloss (already implied by ordering; v1.1 makes repair→compare ordering explicit: repair blind, compare after).
- r7/r10 re-negation tautology: NOTED, already-priced. Proposal v1.0 carries it openly ("repair = re-negation restates the filed lie mechanism — proves ledger-free restoration, not discovery"). No patch; demanding unknown-fix discovery is queued scope (TWIN-3 multi-fault, not this restore).
- 1 functional adoption (repair isolation hardening) + 1 gloss. Version up to v1.1.

Score: barrage 10/10 STANDS → patch v1.1 → re-close next. NO compute, NO PUSH.
