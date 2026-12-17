# Cheese pilot v15 — dynamic forgetting during search — RESULT (2026-12-17)

EXPLORATORY (frozen from cheese-dynamic-v15-rereq.md; owner order
"delete a certain percentage of rooms every X steps. Or delete a
certain number of rooms every X steps"; NOT gated). Driver
cheese-dynamic-v15.js (v13-derived); ledger
cheese-dynamic-v15.json (saved verbatim before extraction).
21 configs: 7 arms x {full5, dynPct, dynFixed}. Dynamic events
every 250 test steps: dynPct erases ceil(5% of currently recorded
rooms), dynFixed erases 45 rooms (matched first event), seeded
rejection excluding current room and cheese rooms; count->0,
tiles updated, discovery retained, re-recorded on revisit.
Two runs bit-identical (canonical FNV-pair hash
4ee1cc6548182947; walls 34443/34299ms).

Identity checks ALL PASS: learn per seed; full5 = v9a field-exact;
nav/wfrontier-full5 = v7; control-full5 = v8. Dynamic sanity ALL
PASS: full5 dynamic fields zero; dynEvents matches event-step
arithmetic on every row (250-multiples before completion step,
20 for capped runs). dynRoomDeletions ranges: dynPct 45-900,
dynFixed 45-900 (900 = 20 events x 45, capped runs); distinct
rooms ever deleted up to 592 (pct) / 694 (fixed) of 900.

## Result — ongoing forgetting vs untouched book

| arm | full5 | dynPct | dynFixed |
|---|---|---|---|
| nav | 20/20, med cost 7111.5 | 14/20, 14035.5 | 11/20, 18276 |
| wfrontier | 20/20, 5328 | 12/20, 9244 | 10/20, 6382.5 |
| neoRL-v8control | 0/20 (0.15) | 0/20 (1.40) | 1/20 (2.20) |
| neoRL-log | 16/20, 6357 | 3/20, 9602 | 6/20, 10842 |
| neoRL-soft | 6/20, 10288.5 | 10/20, 12766 | 9/20, 10672 |
| neoRL-logsoft | 17/20, 9181 | 14/20, 11811 | 5/20, 10765 |
| neoRL-logsoftAnti | 20/20, 7375 | 18/20, 9022.5 | 19/20, 8402 |

(finished/total, median cost among finishers; control in parens
= mean collected. Median costs compare different finisher subsets
across conditions — paired figures below carry the comparison.)

Paired cost full5-vs-dynamic (full5 wins = dynamic hurt):
nav 19-1 vs pct (p=0.00004), 19-1 vs fixed (p=0.00004);
wfrontier 17-3 (p=0.002577) both; log 16-0-4ties (p=0.000031)
both; logsoft 12-6-2 (p=0.238) vs pct, 16-2-2 (p=0.001312) vs
fixed; logsoftAnti 8-12 (p=0.503) vs pct, 10-10 (p=1) vs fixed
— anti is the only arm whose paired cost is not hurt (but it
loses completions 20->18/19); soft 4-7-9 (p=0.549) vs pct,
6-6-8 (p=1) vs fixed, completions UP 6->10/9 (static-deletion
paradox persists dynamically); control 0/20 full/pct (mean
coll 0.15->1.40, distinct rooms 28.5->540, backtracks
4831.5->3465) and 1/20 fixed (seed finisher at 4918 steps,
cost 11836; mean coll 2.20, distinct 702.5).

Exposure: median dynEvents (all rows) nav 12/18.5, wfrontier
16.5/17, log 20/20, soft 19.5/20, logsoft 13.5/20, anti 8.5/7.5
(pct/fixed). Slower runs buy more events — a vicious cycle the
paired design cannot remove, stated as a confound.

## dynPct vs dynFixed (the percentage-vs-number question)

Paired cost pct-vs-fixed: nav 11-5-4 pct wins (p=0.210);
wfrontier 4-8-8 fixed wins (p=0.388); log 2-5-13 (p=0.453);
soft 7-7-6 (p=1); logsoft 11-4-5 pct wins (p=0.118); anti
10-9-1 (p=1); control 0-1-19. No arm reaches descriptive
significance: at matched initial dose (45 rooms), %-of-current
vs fixed-45 are empirically indistinguishable in 20 seeds.
Completion counts differ descriptively (logsoft 14 vs 5;
nav 14 vs 11; wfrontier 12 vs 10 favour pct; log 3 vs 6 and
anti 18 vs 19 favour fixed) — consistent with exposure
feedback (whichever condition slows a given run more accrues
more events) dominating the batch-size rule. Median
dynRoomDeletions among all rows: pct 363.5-782.5 by arm,
fixed up to the 900 cap — by late test the formulations differ
in total deletions but not clearly in outcome.

## Reading against the pre-written rules (rereq Section 4)

1. Branch (a)+(b) both visible, (b) stronger: dynamic churn
   breaks completions for every deterministic-leaning arm
   (nav/wfrontier/log/logsoft), not just cost. nav backtracks
   explode 65 -> 1104.5/1559 median — erased neighbours keep
   re-presenting as least-visited beacons, and the mouse
   re-walks them (1107-1509 median steps in phantom GEOGRAPHIC
   zones is traversal only here; the churn is book-wide).
   Planner target switches stay ~830-850 (vs 752 full) while
   completions halve: its known graph keeps re-holing.
2. Soft paradox replicates dynamically (completions 6->10/9):
   stochastic field followers can convert repeated unknown
   injection into exploration. Anti-pacing remains the most
   robust (18-19/20, paired cost unhurt) — same signature as
   v11/v12/v13 deletion robustness.
3. Control trap perturbed, not rescued: distinct rooms
   28.5 -> 540/702.5 and mean collected up 10x, one fixed
   finisher — holes break the pacer out of its corner but
   ongoing forgetting prevents completion.
4. First-cheese medians for nav/wfrontier/logsoft/anti are
   IDENTICAL to full5 (first event at step 250 lands after
   the median first find ~90-224 steps): dynamic forgetting
   bites the later cheeses / re-navigation, not initial
   discovery. (Control's firstCheeseStep medians compare
   different tiny finisher subsets; not interpreted.)

## Limitations

- X=250, 5%/45, test-phase-only, cheese-room protection are
  frozen interpretations; dose (X, batch) responses and
  learn-phase dynamics are new pilots.
- Erased rooms re-record on revisit (churn, not permanent
  amnesia); final recorded rooms stay 343-899/900.
- Exposure confound above; neoRL-STYLE scope labels carry;
  20 seeds; descriptive p only.

## Candidate next steps (NOT fired)

Dose response in X (every 50 / 100 / 500 steps at fixed total
rate); permanent decay (deleted rooms stay count-0 even when
revisited — count-freeze); dynamic deletion during LEARN
phase instead; deletion targeted at least-visited vs random
rooms. Owner picks.
