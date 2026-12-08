# S-install countersign-post — CONFIRM (2026-12-08, close)

## Verdict under countersign
SINSTALL-STILL-BROKEN (variance-matched band 32..224: 0 dots/window 12/12,
variance 4637 near R/S, roster taught=false n=12 — rescaling does not fix;
new band construction needs fresh version, no retry here). S-resub in-kernel
replicates v11 exactly (R 11/12 S 0/12 U 0/12 W 12/12, BATTERY-FAIL VOID).

## Evidence pointers
- Slim results: `sinstall-v12-results.json` (89/92 checks, sinstall + sres blocks).
- Note: `sinstall-v12-note.md`. Kernel: `src/tools/kernels/kaggle-sinstall-v11.py`
  (+indent fix), kernelId 150293111 v1 COMPLETE. Full 134KB output regenerable.

## Post-review (CHALLENGE → adjudicated CONFIRM)
- Reviewer: upstream-cause inferred-not-demonstrated + fails opaque + VOID outlier.
- Adjudication: (1) PARTIAL-as-caution (the "rescaling is wrong fix" claim is scoped
  to the two tested bands and directly supported 0→0; the WHY is already filed as
  unresolved, not claimed); (2) REJECT (P0 cosmetics are program-baseline, sres_B1
  trigger = roster taught=false, explicit); (3) REJECT (BATTERY-FAIL VOID is the
  v11-established verdict class, replicated exactly, checkpointed).
- Ruling: CONFIRM. No overturning point survives; verdict stands as filed.

## Probe (durability re-analysis, deterministic)
- 8/8 PASS over the slim JSON: U_old/U_matched all-zero, R nonzero, W 39-each,
  variance ordering holds, roster false both, sres replicates v11, verdict consistent.

## Close-out
- S-install wave CLOSED 2026-12-08: STILL-BROKEN, CONFIRM, probe PASS. ARC-1 spawn
  queue now FULLY closed (S-install + T3v2 + T4r). Pool spent total: 5 submissions
  (rel + sres + sinstall-v11-ERROR + sinstall-v12-COMPLETE = 4 runs + 1 error).
- WEAK-license: none. Push needs explicit order + PAT.
