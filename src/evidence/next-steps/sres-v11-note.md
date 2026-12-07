# S-resub results note — 2026-12-08 (kernel 150227481 v1, COMPLETE 82/85)

## Inputs (T2 checkpoint)
- Kernel: `src/tools/kernels/kaggle-sresub-probe-v11.py` (122012B; surgery on relational-v11; es-collision fixed 3300→3320/3330; delimiter-balanced + no-es-dupe verified pre-fire).
- Plan: `s-resub-probe-prereg-v1.0` + `s-resub-battery-countersign` (CONFIRM-as-filed-with-constraint; REJECT adjudicated REJECTED-with-reason; S-gate = asymmetry-replication, CIs for every contrast).
- Run: big-monty-sresub-probe-v11-cpu, CPU, enableInternet, timeout 7200. Filed slim: `sres-v11-results.json` (85 checks + sres counts/contrasts/battery/verdict/checkpoint + rel verdict/battery).

## Result (MEASURED)
- Checks 82/85 PASS; 3 fails = 2 known P0 cosmetics (p0_wilson / p0_newcombe_gap — same pair as rel-v11/CT baseline, infrastructure identical) + sres_B1 (roster U=False, see below).
- Replication gate B2 PASS: R-resub 11/12 (need ≥10) vs S-resub 0/12 (need ≤2) — rel-v11 asymmetry (11 vs 0) replicates EXACTLY (d=0.92 CI [0.55,0.99], Fisher p≈0).
- Wrap arms: unwrapped-sine U 0/12 vs S 0/12 (rec d=0.0 CI [−0.24,+0.24], Fisher p=1.0 — did NOT recover); wrapped-ramp W 12/12 vs R 11/12 (die d=+0.08 CI [−0.17,+0.35], Fisher p=0.5 — did NOT die, held).
- Battery: B1 FALSE (roster R=True S=True U=False W=True + R floor 11/12) / B2 TRUE / B3 TRUE (WITHHELD silence inherited).
- Verdict: SRES-BATTERY-FAIL (B1=False B2=True B3=True; R=11/12 S=0/12 U=0/12 W=12/12) — no mechanism verdict per prereg (any fail → VOID).

## Interpretation
- Numbers match the STRUCTURE-LOSS shape (neither wrap-arm moves, both CIs include 0) but the battery bars a mechanism claim: U never installed (roster lacks clean-e3320..3331), so U 0/12 is install failure, not taught-but-not-resubstituted. W 12/12 installed AND resubstituted (roster present, resub 12/12) — steep-slope wrap crossings did not hurt ramp at all.
- Honest reading: wrap-confound as specified (single band 64..192 + single slope 23) is NOT supported — unwrapped-sine did not recover, wrapped-ramp did not die. But the U-install failure means the probe did not test what it set out to test on the sine side; the W side tested cleanly (installed, held). Filed as BATTERY-FAIL/VOID, not STRUCTURE-LOSS.
- Relational verdict re-confirmed in this kernel: SIGNAL-ABSENT same=12/12 other=12/12 nc d=0.0 CI [−0.24,+0.24] Fisher p=1.0 (identical to rel-v11).

## Deviations (filed, not silently patched)
- es numbers 3320/3330 (not 3300/3310 as prereg text): D occupies 3300–3311, so 3300-collision fail-closed would have BLOCKED; used fresh 3320/3330, documented in kernel header + countersign series note. Same RNG seeds (20261235/36), same bands/slopes.
- Slim results filed (85 checks + sres/rel verdict blocks only); full 132KB kernel output in scratch (regenerable via kernelId 150227481).

## Unresolved
- Why U did not install (compressed-band low variance → few dots? merged exemplars? band too self-similar?). Needs its own probe (dot-count/roster-n per arm + variance-matched band), not a re-litigation here.
- Single wrap-band + single steep-slope tested; other bands/slopes need new version + new order.
- Effective-n stays n=12 (CI widths ±0.24 throughout); S≤2/12 remains asymmetry-replication, not zero-proof vs 1/12 anchor (countersign constraint honored — CIs filed for every contrast).

## T2 checkpoint (process)
- Filed: this note + slim results + kernel + countersign (this wave) + transcript + CHATLOG rows. Auditor (post-review + planted-flaw probe) runs at close — owed next.
- WEAK-license field: "none — mechanism probe, no relational/learner claim" (no downstream spend unlocked).
