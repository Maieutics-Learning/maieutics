# Cheese pilot v10 — learn-steps sweep — RESULT (2026-12-16)

EXPLORATORY (frozen from cheese-steps-v10-rereq.md; owner order
"not enough steps, just enough steps, too many steps"; NO ablation;
NOT gated). Driver cheese-weighted-steps-v10.js; ledger
cheese-weighted-steps-v10.json. Two runs bit-identical (canonical
hash c89e1b1cae2f183a; walls 13715/13937ms).

Identity checks ALL PASS: learn identical across arms within each
(seed, budget); nav-5000/wfrontier-5000 = v7 field-exact;
neoRL-v8control-5000 = v8 neoRL-full field-exact; neoRL-log-5000
and neoRL-logsoftAnti-5000 = v9a ledger rows field-exact (incl.
gotAtStep/backtracks/distinctTestRooms).

## Result (20 seeds paired per budget; median cost over finishers)

| arm | 1000 learn (712/900 known) | 5000 learn (900/900) | 20000 learn (900/900) |
|---|---|---|---|
| nav | 20/20, cost 7397.5, steps 1346 | 20/20, 7111.5, 1283 | 20/20, 9408.5, 1711.5 |
| wfrontier | 20/20, 5345.5, 1406.5 | 20/20, 5328, 1376 | 20/20, 5480.5, 1498.5 |
| neoRL-v8control | 14/20, 5011, 1594.5, mean coll 4.25, backtracks 775 | 0/20, mean coll 0.15, backtracks 4831.5 | 0/20, mean coll 0.00, backtracks 4991, distinct rooms 3.5 |
| neoRL-log | 20/20, 5374.5, 1661.5, backtracks 411.5 | 16/20, 6357, 2625.5, backtracks 1331 | 2/20, mean coll 2.70, backtracks 3357.5 |
| neoRL-logsoftAnti | 20/20, 7628.5, 1793.5 | 20/20, 7375, 1891.5 | 18/20, 5796.5, 1480 |

Key paired cost records (descriptive sign p): baselines flat —
nav 5000v1000 11-9 (p=0.824), 20000v5000 8-12 (p=0.503);
wfrontier 5000v1000 9-11, 20000v5000 10-10 (p=1).
neoRL count-depth collapse: control 5000v1000 0-14-6ties
(p=0.000122), 20000v1000 0-14-6 (p=0.000122); log 20000v5000 0-16-4
(p=0.000031), 20000v1000 0-20 (p=0.000002); log 5000v1000 7-13
(p=0.263). logsoftAnti: 20000v5000 12-8 (p=0.503), 20000v1000 11-9.
Within-budget highlights: neoRL-log-1000 vs nav-1000 19-1
(p=0.00004) — first neoRL arm to beat nav paired; neoRL-logsoft
Anti-20000 vs nav-20000 13-7 (p=0.263), vs wfrontier-20000 7-13;
neoRL-logsoftAnti-1000 vs wfrontier-1000 5-15 (p=0.041389).

## Reading against the pre-written rules (rereq Section 3)

1. BASELINES: coverage is NOT the binding variable from 1000
   onward. nav/wfrontier paired records are flat across budgets
   despite the book growing 712 -> 900 rooms; the test phase
   itself explores the remainder. (20000 nav median cost rises
   to 9408.5 on medians but paired 8-12 vs 5000, p=0.503 —
   not a reliable worsening; recorded either way.)
2. neoRL: count DEPTH is the toxin, and MID->HIGH isolates it at
   constant 900/900 coverage. Control goes 14/20 (1000) -> 0/20
   (5000) -> 0/20 with mean collected 0.00 and median 3.5 distinct
   test rooms (20000): deeper learned counts saturate the bounded
   field completely. Log-argmax degrades the same direction
   (20/20 -> 16/20 -> 2/20, backtracks 411 -> 1331 -> 3357):
   at ~22 visits/room the log gradient between neighbors flattens
   enough for the argmax trap to return (mechanism = INFERENCE
   from backtrack/distinct diagnostics, labeled).
3. LOW-budget neoRL is the best neoRL ever recorded here:
   log-1000 finishes 20/20 and beats nav-1000 paired 19-1;
   control-1000 finishes 14/20. Two confounds, disclosed: at LOW
   the V2 frontier term is active (first time in the weighted
   series) AND counts are shallow. MID->HIGH separates the depth
   effect; LOW's rescue is coverage+frontier+shallow combined.
4. Stochastic+anti arm is depth-robust: logsoftAnti improves
   MID->HIGH (18/20 finished at 20000 with better medians,
   paired 12-8 vs its 5000 self; beats nav-20000 13-7) — the only
   arm family whose extra learn steps do not hurt, because
   softmax sampling + recent-room penalty do not depend on field
   gradient sharpness. It still loses to wfrontier at every
   budget (5000v1000-style records: vs wfrontier-1000 5-15,
   -5000 6-14, -20000 7-13).
5. Narrowed-down statement: for this arm family, "more learning"
   in the current protocol means deeper counts on the same rooms,
   and deeper counts — not incomplete coverage — are what break
   the deterministic field followers. The steps variable acts
   through count depth, not map completeness. Whether a
   count-normalized field (e.g. ranks/quantiles instead of raw
   averages) removes the depth effect is a NEW pilot question,
   not licensed by this run.

## Limitations

- Test start room and oracle differ by budget (learn end room
  differs); cross-budget pairing is per-seed but not same-start.
- LOW arm differences confound V2-active + shallow counts (above).
- neoRL-soft/logsoft arms not carried (rereq scope). Simplified
  neoRL-STYLE instantiation (v8/v9a scope labels carry).
- Exploratory 20 seeds; descriptive sign p only.

## Candidate next steps (NOT fired)

Count-normalized field variant (rank-based V1) at 20000 — direct
test of the depth mechanism; ablation applied to the depth-robust
logsoftAnti arm; v9b TD-GVF proper. Owner picks.
