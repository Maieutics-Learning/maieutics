# Adjudication — WANTMOUTH-LIVE v1.2 re-close (0/4 + 0/2 STANDS, all NEEDS-PATCH)

Verdicts claim B1 hard-gate is itself redundant/race-prone (stale mem, H-priority vs A4, GPU jitter, ghost-ASK on previous episode).

Ruling: REJECT as void/barren for compute scope, with C1 clarification (no logic change):
- Kernel backbone block is single-threaded sequential per-episode Python (no threads/async/GPU kernels in backbone path; Big run precedes backbone block; backbone loops logged ev8 list). There is no concurrent writer to race; "stale-hook" = previous-iteration dict reuse, barred by T36b hook==mem same-step + mem fresh dict per episode (spec will freeze `mem = {}` per episode, hook append same iteration).
- A4 vs B1-step3 are complementary, not redundant: A4 defines H scope (zero-ev/hash-false only, MISSING never sets H); B1 defines evaluation precedence (MISSING short-circuit, then H-veto, then WANT). A packet C=1/M=1/H=1 wielding ASK is FEEL-BYPASS HALT under T36e regardless of check order (conjunction, order is auditability not semantics).
- GPU jitter cannot induce MISSING (MISSING = <8 evidences in filed detailed sample, not a timeout; no timeouts in backbone path; recompute offline on logged JSON).
- Equality grep 0.0 = verbatim copy + bit-identical recompute on logged floats (same process, same code); float-jitter across processes is out of scope (receipt is copy-equality, not cross-process arithmetic).

C1 (doc-only, into v1.3): freeze sequential single-thread + fresh-mem-per-episode + copy-equality receipt in spec. No formula change.

Next: final v1.3 re-close (4+2) with concurrency explicitly out of scope. If reviewers return only void races again, battery closes as BARREN-RED with dissent logged (no compute licensed on barren).
