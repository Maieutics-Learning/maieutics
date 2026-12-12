# Three-kernel build truth (2026-12-12, under RUN-ALL-THREE order 2026-12-11)

Authority: owner "Go for it and run all three then" = owner override of P1+P2 2/3 holds
(pre-licensed-by-override as pilots) + P3 v1.2 redraft licensed-by-direction + battery-countersign
+ per-kernel submit for all three (version-bound). This note binds the BUILT kernels to the
LICENSED prereg texts so battery reviewers rule on truth, not on text drift. Nothing here changes
any verdict input definition; deviations are labeled D-* with property-preservation argument.
Fire still needs battery-countersign on EXACT kernel + this order as the submit.

## P1 montyport (kernel src/tools/kernels/kaggle-montyport-v1-cpu.py, 120576B, 1097 lines)

Prereg: src/evidence/next-steps/montyport-t1v14-prereg-v1.md v1.1 (PILOT, owner-override).

D-es (es lineage labels differ from prereg text): kernel H blocks are es5400 (ramp) /
es5450 (sine) / es5475 (anti) / es5500 (noise) / es5550 (WITHHELD-D), 17 trials each, seeds
20267010-20267015; novel-hold es5850 17 trials seed 20267030; P4 descriptive splits es5600/
5650/5700/5750 12 each seeds 20267020-20267023; teach lineage = v2c XF teach es4000/4100
(+4020/4120), NOT prereg-text es2000/2100. Property preserved: every (eid,seqno) globally
unique, hash-dedup asserted fail-closed in-kernel (v2_twin_dedup), generator-disjoint novel
draws, none from the filed bed. Labels are arbitrary; binding property is disjointness.

D-inventory (extra descriptive blocks, NON-verdict inputs): kernel runs the banked pipeline
(E5-48, A4, clean-teach XF, rel-v2c blocks incl. R24 dose + stale arms) descriptively; the P1
verdict reads ONLY: positive-control H-ramp vs H-noise + paired C-vs-B0b Newcombe + exact
McNemar on fresh-H + SHUFFLED (seed 42+h) + WITHHELD + null-HOLD 17. P4 splits (48 trials)
reported descriptive (ceiling context), never consulted by the P1 gate. Filed here, not silent.

Verdict ladder as-prereg: P1-BATTERY-FAIL -> P1-METHOD-VOID -> P1-SIGNAL / P1-SIGNAL-ABSENT
(pilot, no learner claim). Fire params: fresh slug big-monty-montyport-v1-cpu, CPU,
enableInternet true, timeout 14400, primary.

## P3 margin (kernel src/tools/kernels/kaggle-margin-v3-cpu.py, 122772B, 1099 lines)

Prereg: src/evidence/next-steps/margin-readout-prereg-v2.md v1.2 (ESTIMATION-ONLY).

D-teach (restated from handoff): teach = v2c XF teach es4000/4100, disjointness asserted
in-kernel; es labels differ from prereg-text es5020/5120 pattern. Binding property
(disjoint teach/test) holds.

D-hold (restated): null-HOLD 50 deferred; silence covered by WITHHELD-nullEv + B2 code path.

D-readout (as-built calibration readout): kernel computes paired margin-CI (normal 1.96 SE,
_n>=6 floor) + MDE80 (2.8*sd/sqrt(n)) + dot-matched Newcombe + intra-bin perm fraction, and
the SCALE rule is: paired lo>0 AND MDE<=|mean| AND dot-matched d>=0 AND perm_same_frac<=0.75.
Prereg v1.2 names Welch t + Mann-Whitney as calibration diagnostics; the kernel does NOT
compute them (paired CI is the reported calibration readout; no p-value gates either way).
Consistent with estimation-only spirit; reviewers rule whether paired-CI-only suffices.

Verdict outputs as-prereg: MARGIN-BATTERY-FAIL / MARGIN SCALE-UP (licenses v1.3
confirmatory in-principle only, new order still needed) / MARGIN SCALE-HOLD. Fire params:
fresh slug big-monty-margin-v3-cpu, CPU, enableInternet true, timeout 14400, primary.

## P2 U-install siblings (base src/tools/kernels/kaggle-sinstall-v2-g10.py, 133097B)

D0 (design deviation, feasibility-forced): prereg v1.1 specifies ONE kernel running the
4-gate ladder [0.25, 0.18, 0.10, 0.05] sequentially with early stop. MEASURED wall time per
gate battery is ~3.5-4h (g05h killed at 14400s in-battery; g05i needed 21600s); four gates
in one kernel (~14-16h) cannot fit any feasible timeout. The ladder is therefore split into
4 FROZEN single-gate siblings (slugs big-monty-uinstall-ladder-025/018/010/005-cpu), each =
full g10 pipeline at one fixed _SPARSE_GATE + 2 in-flow OUT captures (matched wraps,
matched roster list) + appended P2 joint-gate verdict block. Gates frozen pre-fire (no
tuning — the exact failure mode the ladder was built to prevent); descent/early-stop logic
is applied at READ time across sibling results, never by re-fire. Each sibling fires under
its own submit (this order covers all four); stagger max 2 parallel.

Joint gate (frozen, read from in-kernel numbers, identical code in all 4 siblings): PASS =
R>=10/12 (sres resub) AND U_matched install (roster-taught 3340-3351 + resub 12/12 + dots>0
12/12) AND S silence (sres S<=2/12 + S_ref dots==0) AND W clean (no band with dots>0 AND
wraps==dots; all-dots-zero -> vacuous, not VOID) AND P0/E0 hold (v2_battery) AND
SHUFFLED-posthoc must-shift-and-not-install AND WITHHELD-proxy silent (rel_B2 null-evvec
path; no true store-hidden arm exists in sinstall lineage — deviation D-withheld filed here)
AND null-B0b analytic must-not-pass. Conditional-U rule (v1.1): above 0.10, U reported
descriptive-only (expected MISS physics). Anything else = gate FAIL (ladder descends at
read time) or P2-VOID (twin/es collision, SHUFFLED-install, null-acts).

Fire params per sibling: CPU, enableInternet true, timeout 21600 (g05i precedent; 14400
killed g05h in-battery), primary first (alt only on infra-fail per g05f/g precedent).
