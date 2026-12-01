# U64h-S2F prereg v1.1 — frozen wider-mush validation on fresh s220+ (CANONICAL, version-bound)

Supersedes v1.0 (PROPOSAL). Folds battery 2 adoptions (B6 c24/c26c distinct,
R2 F13 veto-c24-p01). Battery: 14 STANDS + 2 NEEDS-PATCH adopted, CLOSED.
Record: `fresh-eyes-u64h-s2f-v1-battery-results.md`.
Track license: user 2026-12-01 ("Yeah lets do that ... mush all the unique ones
together in interesting ways").
Execution of THIS exact text version-bound (else HALT). One build at a time.
NO push without order + PAT. Graft separate order.

Owner intent: "determining something is wrong" is a collection of sensors — gather
every better-than-nothing unique, then mush them (majority / math / quorum, not
just AND/adding). S2F frozen-checks wider mush on FRESH disjoint seeds. No tuning
on s220+ — all members, thresholds, combinators frozen here.

## Frozen constants (v1.1)

- Same exam mechanics verbatim: eps=1e-6, B0_X = mean X over pass slots 0..7 of
  SAME exam, C=6, BURN=8, REFR=20 GLOBAL per-slot, CAP=6, tt<=19 hit,
  windows>=1 hit /3.
- S2F_E1_BASE=54500 (fresh paired, disjoint 54000/54100/54200/54300/54400),
  EVAL_MASK=91000. No unscorable; denominators 60/60.
- Dtypes verbatim (s/n/pi/scr/sigHist[200]/piHist[200]/winHit/triggers).
- Keep rules verbatim S2C v1.1 B10: majority/OR keep UNION of member triggers in
  firing windows; veto keeps PRIMARY triggers only where primary fires AND veto
  silent. Veto-majority / OR-veto extend the same rule (stated per cell).
- Comp/edge rules verbatim S2E driver (s2eCompValue + s2eBaseSigs): t=0 switch=0;
  trailing over available (min 1); streak 0 at t=0; slope 0 if <2 points;
  B0comp = mean of pass comps; no future peeking.

## Allowed signals (closed set, verbatim S2E driver — no new math)

marginN, meanN, pickedN, minN, rangeN, pickLiftN, decideSN, contestSN,
consensusSN, regretS, rankTopS, rankTopN, switchPair, churn8, streakUpN,
trailStdN8, trailStdS8, trailStdEnt8, trailRangeN8, dropN8, slopeAbsN4, nMomN,
k2mk1, zMomN, meanS, rangeS, entS, stdN, maxN, marginSN, pickLiftS, rankBotS,
rankBotN, flatN. Any cell using another signal = HALT.

## Inventory S2F-A (12 cells, fresh s220-239, NEW trains)

Loud/top (6): n05 k2mk1/k2/elev; t03 streakUpN/k2/elev; n12 zMomN/k2/elev;
  n03 nMomN/k2/elev; c26c marginN/k2/elev; c24 marginN/k1/elev.
Weak/quiet uniques (3): t07 trailStdS8/k2/elev; v03 consensusSN/k2/elev;
  u02 rangeS/k2/elev.
Veto sources (3): p01 pickedN/k2/elev (stable-detector); p04 meanN/k2/elev
  (stable-detector); r04 switchPair/k2/elev (ultra-quiet).
Total 12 <= 40; 28 slots RESERVED (addition = new version).
c24/c26c are DISTINCT cells (same signal, different k); keep-both a priori —
SAME/BETTER decided on s220 numbers, not by construction.
c33 (entSN/k1/collapse) EXCLUDED with reason: entSN passthrough not in frozen
S2E comp set; adding it = new math needing its own prereg.

## S2F-M frozen combinators (13, verbatim + hash-pinned, NO tuning)

Source-table provenance (hash-covered in W0): scratch/sib5-table.json (mush),
S2D verdict F5/F1-F3, S2C fresh-mush, sib3-mush-table. Any re-fit on s220 = HALT.
Window-level, corrected scoring (same scorer).

- F1 veto-n05-p01: n05 AND NOT p01 (primary n05).
- F2 veto-double-n05: n05 AND NOT p01 AND NOT p04 (primary n05).
- F3 veto-t03-p01: t03 AND NOT p01 (primary t03).
- F4 veto-n12-p01: n12 AND NOT p01 (primary n12; S2D-F1 replicate).
- F5 maj3-top3: =3 of {n12,n03,n05} (union keep; S2D-F5 replicate).
- F6 maj2-top3: >=2 of {n12,n03,n05} (union keep).
- F7 maj3-top5: =3..5 of L={n05,t03,n12,n03,c26c}.
- F8 maj2-top5: >=2 of L.
- F9 maj-veto: (maj2-top3) AND NOT (p01 OR p04). Fires where >=2 of
  {n12,n03,n05} fire AND p01 silent AND p04 silent. Keep: UNION of the firing
  majority members' triggers in qualifying windows.
- F10 or-veto: (n05 OR t03) AND NOT (p01 OR p04). Fires where (n05 or t03
  fires) AND p01 silent AND p04 silent. Keep: UNION of firing OR-member
  triggers in qualifying windows.
- F11 weak-maj2: >=2 of {t07,v03,u02} (union keep; weak-only quorum).
- F12 veto-t07-p01: t07 AND NOT p01 (primary t07).
- F13 veto-c24-p01: c24 AND NOT p01 (primary c24; gives loud R1 keep a veto).
No other combinator exists.

## Seeds / trains / exams

- Fresh disjoint s220-239 (20 switch + 20 stable). Trains: 800st det-arm (R1
  recipe verbatim), stable=constant-h0. Ledgers to scratch/sib6-ledgers;
  trunks to scratch/sib6-trunks. src gets W0/W1-summary/verdict only.
- Exams: 12 x 40 = 480, paired S2F streams (54500 + seed*104729 + 55 + arm).
- S2F-M reads-only from s220 ledgers (F1-F13, corrected, keep rules above) →
  frozen mush table on s220. No new sims in M.

## Ledger per (cell,seed) — S2F-A

{cell, signal, k, rule, triggers, nTriggers, hits, falseAlarms, detectRate-corr,
winHit, realHR, stableRate, B0 per component + trailing helpers where used,
piHist pointer, scorable:true, signalPointer (file+line+function), examHash,
driverHash}.

## Waves

- W0: matrix 12 + F1-F13 verbatim table + formula pointers + source-table
  hashes + canned burst/flat per member cell + edge-proof spot-checks +
  twins determinism on EXISTING s200 trunks (2 member cells x s200 x2 + n05
  replay via 54400) + stack PIN + examHash COMPUTE-then-FILE + tt19/tt20 +
  global-refractory proof. No s220 trains in W0.
- W1: 40 trains s220-239 (skip-if-exists) + 480 exams + singles table +
  frozen-mush table on s220 (F1-F13, corrected, keep rules above) + assert
  ledger cell-set ⊆ W0 matrix else HALT.
- W2: coverage + verdict S2F-VALIDATED / S2F-PARTIAL / S2F-FAILED / HALT.

## Keep-alive / SAME / BETTER (verbatim SIB v1.1, S2C B10)

Any ONE: (i) gap realHR>stableRate; (ii) direction full>part; (iii) quiet
meanFA<3 with non-zero hits; (iv) dose monotone (stated). No quorum to stay
alive. Promotion needs replication on SECOND seed set. SAME=Jacc>=0.85 AND
agreement>=0.85; BETTER=dominance on gap/FA/direction/dose with strict win on
≥1 and no trade-offs; trade-offs and 0.70–0.85 borderlines are keep-both.

## Bars

- S2F-VALIDATED (any ONE frozen mush F1-F13): (i) gap sc>0 fresh, (ii) beats
  best single SAME s220 (strict sc with FA<=best FA, or sc>=best with strict
  lower FA; trade-off = PARTIAL), (iii) FA<3, (iv) full>part conjunction.
- S2F-PARTIAL: mush sc>0 but trade-off vs best single, or single replicates
  (gap>0, FA<3) but no mush beats it.
- S2F-FAILED: no frozen mush sc>0 and no single replicates.

## Verdicts / falsifiers

Exact text or HALT. Scorer-bug/post-data/threshold-fit/coverage-drift = HALT.
NO PUSH. Graft separate order.
