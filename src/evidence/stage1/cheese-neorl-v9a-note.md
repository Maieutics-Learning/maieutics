# Cheese pilot v9a — fixed neoRL variants, WEIGHTED ONLY — RESULT (2026-12-16)

EXPLORATORY (frozen from cheese-neorl-v9a-rereq.md; owner order
"run fixed neoRL variants on weights only first"; NO ablation
anywhere in this run; NOT gated, licenses no Stage-1/2 claim).
Driver cheese-weighted-neorl-v9a.js (derived from v8; ablation
branch removed; pickNeoRL generalized by cfg v1Mode/choice/anti);
ledger cheese-weighted-neorl-v9a.json. Two runs bit-identical
(canonical rows+byConfig+paired hash adbc1010e3d58f03; walls
4505/4526ms).

Identity checks ALL PASS: learn identical across arms; nav and
wfrontier reproduce v7 ledger rows field-exact; neoRL-v8control
reproduces v8 neoRL-full rows field-exact (incl. gotAtStep).
DISCLOSED driver bug, fixed pre-filing: the first firing omitted
backtracks/distinctTestRooms from ledger rows (medians null);
the row copy was fixed (diagnostics do not feed any choice) and
the driver re-fired twice; all choice fields, byConfig and paired
results are identical between the two firings — only the
diagnostic fields were filled in.

## Result (20 seeds paired; full book; cost primary, completion alongside)

| arm | finished | median cost (finishers) | median steps | mean collected | median backtracks | median distinct test rooms |
|---|---|---|---|---|---|---|
| nav (ref) | 20/20 | 7111.5 | 1283 | 5.00 | 65 | 716.5 |
| wfrontier (ref) | 20/20 | 5328 | 1376 | 5.00 | 93 | 738.5 |
| neoRL-v8control | 0/20 | — | — | 0.15 | 4831.5 | 28.5 |
| neoRL-log | 16/20 | 6357 | 2625.5 | 4.80 | 1331 | 694 |
| neoRL-soft | 6/20 | 10288.5 | 3594 | 3.75 | 2151.5 | 731 |
| neoRL-logsoft | 17/20 | 9181 | 2887 | 4.85 | 1176 | 792.5 |
| neoRL-logsoftAnti | 20/20 | 7375 | 1891.5 | 5.00 | 39.5 | 804.5 |

Paired cost (descriptive sign p; finisher beats non-finisher):
log vs control 16-0-4 (p=0.000031); soft vs control 6-0-14
(p=0.03125); logsoft vs control 17-0-3 (p=0.000015);
logsoftAnti vs logsoft 12-8 (p=0.503445); logsoft vs log 8-11-1
(p=0.647606); logsoft vs soft 14-3-3 (p=0.012726);
log vs nav 8-12 (p=0.503445); soft vs nav 2-18 (p=0.000402);
logsoft vs nav 5-15 (p=0.041389); logsoftAnti vs nav 7-13
(p=0.263176); logsoftAnti vs wfrontier 6-14 (p=0.115318);
wfrontier vs nav 17-3 (p=0.002577, replication).

## Reading against the pre-written rules (rereq Section 5)

1. COMPLETION RESCUE, log is the primary lever. Control collects
   0/20 finishing with median 4831.5 backtracks in 5000 test steps
   across only 28.5 distinct rooms — the v8 trap diagnosis is now
   measured, not inferred. Log-only (unsaturated -ln(1+avg)/3)
   rescues to 16/20 (paired 16-0-4 vs control) but still
   backtracks heavily (median 1331). Softmax-only on the saturating
   field rescues partially (6/20, 6-0-14 vs control) with heavy
   wandering (steps median 3594). So saturation gradient was the
   main binding constraint; argmax determinism was secondary.
2. COMBINATION does not beat log alone on cost. logsoft finishes
   one more seed (17 vs 16) but loses paired cost to log 8-11 and
   its finisher median cost/steps are worse (9181/2887 vs
   6357/2625.5). Pre-disclosed confound applies: beta=10 on raw
   log-score units is sharper than on sat units; softmax here buys
   completion breadth at efficiency cost. (Inference, labeled.)
3. ANTI-Oscillation completes the set. On top of logsoft, the
   recent-room penalty collapses backtracks 1176 -> 39.5,
   finishes 20/20, cuts median steps 2887 -> 1891.5 and mean
   finisher cost 10053.5 -> 8429.5; paired cost vs logsoft 12-8
   (p=0.503, not compelling on cost alone — the completion and
   steps gains carry it). F3 was tested only atop logsoft
   (rereq-disclosed), so its isolated effect is unknown.
4. STILL NOT COMPETITIVE with the references. Best variant
   (logsoftAnti) loses paired cost to nav 7-13 and to wfrontier
   6-14; median cost 7375 vs nav 7111.5 vs wfrontier 5328; median
   steps 1891.5 vs nav 1283. Log's finisher-median cost (6357)
   looks better than nav's but is selection-biased (16/20 finish)
   and its paired record vs nav is 8-12. Completion is fixed;
   route efficiency is not. The mice now wander the whole map
   (distinct rooms 694-804) but without route commitment.
5. Per the pre-written rule: no variant reached competitiveness,
   so no post-hoc constant tuning in this pilot. The remaining
   paper-faithful step is v9b (TD-learned GVFs over NRES tiles,
   own rereq + battery), not more hand-set transforms. Ablation
   tests of these variants remain unrun, per the owner's
   weights-only-first order.

## Limitations carried

- Simplified neoRL-STYLE instantiation (v8 scope label carries):
  fixed transforms + frozen priorities, not learned GVFs.
- On the full book V2 (unknown fraction) is identically 0, so
  this run cannot speak to the frontier OVF; it returns only in
  a degraded-book/ablation design.
- Softmax beta=10 frozen in raw score units (log/sat sharpness
  confound, pre-disclosed). F3 isolated effect unknown.
- Exploratory 20-seed pilot; descriptive sign p-values only.

## Candidate next steps (NOT fired; owner order needed)

v9b paper-faithful TD(lambda) GVFs over NRES tiles (own rereq +
battery); ablation branch applied to the rescued logsoftAnti arm
(the deferred test this run was sequenced before); degraded-book
frontier variant (exercises V2). Owner picks order.
