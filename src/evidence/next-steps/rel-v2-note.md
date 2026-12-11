# Rel-v2 note — SIGNAL-ABSENT (dot-matched null, twin-clean) 2026-12-11

Kernel: big-monty-relational-v2c-cpu (151355029 v1, CPU, 121295B, fresh es4000 lineage, twin hash-dedup, generator-disjoint, wrap-audit, P1 dot-matched gate, P5 intra-bin perm). COMPLETE 79/82 (3 fails: p0_wilson/newcombe vacuous fam 0/0 known + xf_split stale ranges — deviation owned below).

## Numbers (`rel-v2-results.json` 130792B)

- Twin/genre: v2_twin_dedup PASS n=72 uniq=72; v2_gen_disjoint PASS ov=0 uniq=48. P2/P4 satisfied fail-closed.
- Battery 4/4 TRUE: B1 roster+resub / B2 WITHHELD 0/72 / B3 dose R24>=R / B4 stale not-improved (nc d=0.0 CI [-0.2425,+0.2425]).
- H splits (primary R): same 12/12, other 12/12, rand 0/12 (v1 rand was 5/12; v2 rand 0/12 — stronger anchor that readout discriminates structured vs noise). WITHHELD 0/12s. Verdict SIGNAL-ABSENT same-other d=0.0 Newcombe [-0.2425,+0.2425] Fisher p=1.0.
- P1 dot/margin: dots same_mean 49.5 vs other_mean 41.0 (filed); dot-matched common-support lo=30 hi=54, same 9/9 vs other 12/12, nc d=0.0 CI [-0.2992,+0.2425] → dot-matched NULL (P1 gate holds, no win via dots).
- P5 intra-bin perm descriptive: bins 9/13/2, perm_same_frac 0.5 (filed, no demotion signal).
- Wraps: up 64, dn 56, p0 196, p1 206, Hramp 60, Hsine 164 (wrap-audit filed; sine/phase wraps ~3x ramp — XF wrap-confound pattern persists, but C does not ride it here since same==other).
- Deviation owned: xf_split FAIL (ramp_n 0/sine_n 0) — builder stale ranges: es remap 2020→4020/2120→4120 not carried into xf_split check (still looks for old windows). XF replication itself intact via roster/disjoint checks (xf_fresh_disjoint PASS, xf_teachR/S PASS, rel_disjoint PASS); split table descriptive only, not battery. Does not VOID relational verdict (battery B1-B4 TRUE, primary same/other intact).

## Reading

- Fresh H draws with twin-exclusion + generator-disjoint relation splits still cannot discriminate: same-slope/phase vs opposite/shifted both covered 12/12, random 0/12. Relation is not read off coverage at kind granularity — fourth independent null-vacuous (XF within==cross, T1 decoration, relational v1 same==other, v2 same==other + dot-matched).
- Dot-density does NOT rescue: matched subset also null. Topology-overlap rival contained by P1 (both raw + matched null).
- Claim ceiling: selection pilot, no learner claim. Nursery stays parked §5.

Post-review + countersign-post owed at close (run now under blanket go-ahead).
