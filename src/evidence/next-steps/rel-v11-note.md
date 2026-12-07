# Relational results note — 2026-12-08 (kernel 150208689 v1, COMPLETE 73/75)

## Inputs (T2 checkpoint)
- Kernel: `src/tools/kernels/kaggle-relational-v11.py` (990 lines; balanced-delim + no-es-collision verified pre-fire) = surgery on `kaggle-crossfamily-v11.py` (same ctor/seeds/pipeline/kill-switch/E5-48/Stage-3; one variable: train lists + H families).
- Plan: `relational-memory-prereg-v1.0` + `relational-battery-countersign` (CONFIRM-as-patched; pre-review P1 stale-H0 + P2 separate-noise in code).
- Run: big-monty-relational-v11-cpu, CPU, enableInternet, timeout 7200. Result filed slim: `rel-v11-results.json` (checks + rel_arms/rel_splits/rel_battery/rel_verdict/rel_checkpoint).

## Result (MEASURED)
- Checks 73/75 PASS; 2 fails = known P0 cosmetics (p0_wilson/p0_newcombe_gap — same pair as CT baseline 57/59; infrastructure identical, not a regression).
- Battery 4/4: B1 TRUE (roster includes es2000-2011 + R resub 11/12=0.917) / B2 TRUE (WITHHELD 0/72) / B3 TRUE (R24 H-ramp 12/12 ≥ R 12/12) / B4 TRUE (fresh 12/12 vs stale 12/12, nc d=0.0 CI [−0.24,+0.24] — persistence holds at ceiling).
- H splits (all arms R/S/R24/Rstale): same-structure 12/12, other-structure 12/12, random-byte 1/12. WITHHELD 0/12s.
- Verdict: SIGNAL-ABSENT (same−other d=0.0, Newcombe CI [−0.24,+0.24], Fisher p=1.0; same-rate 12/12 > 1/12 anchor, so readout works — discrimination doesn't).

## Interpretation
- Install verified end-to-end (roster exact 24/24 + 36/36, resub R 0.92, XF replication intact, disjoint fail-closed holds, B2 silence, B3 dose coherence). The null is EARNED, not broken-instrument.
- Kind-level prediction sets cannot discriminate shared structure BY CONSTRUCTION: all H trials are kind `clean`; the set either contains `clean` or not. H-ramp and H-sine are both covered 12/12; random bytes 1/12. The system tells structured-from-noise apart and tells ramp-from-sine NOT AT ALL. The prereg's pre-mortem called this exact shape ("invisible after byte-wrap; H-same vs H-other indistinguishable by construction") — filed prediction confirmed with teeth.
- XF null-vacuous repeats at the H level: coverage is a test property (threshold crossing at kind granularity), not relational knowledge. Third independent reading (XF within==cross, T1 decoration, relational same==other).
- S-resub asymmetry filed (not battery-failing): R teach resubstitutes 11/12, S teach 0/12 — sine's arcsine extreme-clustering does not survive sparse mapping while ramp's sweep does. Mechanism open (wrap-confound candidate); B1-as-executed rests on R + both-arm roster inclusion.

## Deviations (filed, not silently patched)
- B1-as-executed: roster-inclusion + resub floor (R). Label-shuffle vacuous on single-kind teach (all teach rows `clean` → permuted labels identical) — prereg text's "exceed shuffled" replaced with reason recorded pre-fire in kernel header.
- SHUFFLED-as-filed not executed at the verdict contrast: permuting labels WITHIN kind-clean H rows is identity (vacuous exactly where the verdict lives); across-kinds shuffle tests kind discrimination, already established (E5/XF). Load-bearing nulls actually executed: WITHHELD (0/72, weak-by-construction code-path assert — filed as such) + RANDOM-byte separate-noise anchor (1/12 vs 12/12 — proves sets aren't indiscriminate) + stale + dose.
- E5-48 inference seed-shift filed pre-fire (`_fresh` 72→108 reindexes infer seeds; deterministic, ledgered).

## Unresolved
- Effective-n: one H draw per family (12 windows, single noise realization); confirmation needs fresh seeds (new es + new RNG draws).
- S-resub 0.0 mechanism (wrap-confound vs structure-loss) needs its own probe, not a re-litigation here.
- WEAK-license field "none": no half-bar signal even approached (d=0.0) — T3/T4 spend unaffected by this wave's outcome either way; they still need their own licenses + base-rate arms.

## T2 checkpoint (process)
- Filed: this note + slim results + kernel + countersign + transcript + CHATLOG rows. Auditor (post-review + planted-flaw probe) runs at close — owed next.
