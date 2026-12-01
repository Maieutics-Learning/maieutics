# U64h-S2C prereg v1.1 — new representations + mush combinators (CANONICAL, version-bound)

Supersedes v1.0 (PROPOSAL). Folds battery 2 adoptions + 1 clarification (B10
mush-keep, C2 piHist/edge-proof, slopeAbs/churn clarification). Battery: 14
STANDS + 2 NEEDS-PATCH all adopted, CLOSED.
Record: `fresh-eyes-u64h-s2c-v1-battery-results.md`.
Track license: user 2026-12-01 ("Lets continue ... until ... diminishing returns").
Execution of THIS exact text version-bound (else HALT). One build at a time.
NO push without order + PAT. Graft separate order.

Owner intent: "determining something is wrong" isn't one thing — gather every
sensor that beats base, then mush them (majority / math function, not just
AND/adding). S2C gathers the next 20%: per-channel, rank/turnover, time-shape.
S2C-M (same prereg, reads-only) sweeps mush combinators on FILED ledgers.
Discovery only — no validity verdict in-track.

## Frozen constants (v1.1)

- eps=1e-6.
- B0_X = mean X over pass slots 0..7 of SAME exam (current-run only).
- S2C_E1_BASE=54200, EVAL_MASK=91000, C=6, BURN=8, REFR=20 GLOBAL per-slot
  (lastFire in slots), CAP=6, tt<=19 hit, windows>=1 hit /3.
- Dtypes/shapes: s:float64[6], n:float64[6], pi:int, scr:float64;
  sigHist:float64[200]; piHist:int[200]; winHit:bool[3]; triggers:int[].
- Window-combine (S2C-M reads-only, filed ledgers only):
  AND / OR / k-of-n majority / veto (A AND NOT B) per window.
  Keep rule (B10 frozen): M1 majority / M3 OR / M4 logistic keep UNION of member
  triggers in firing windows; M2 veto keeps PRIMARY triggers only in windows
  where primary fires AND veto silent; M5 re-rank inherits base keep.
  Logistic-upper-bound: in-sample fit on same seed set, fire iff sum>0, labeled
  UPPER BOUND (needs frozen-weight fresh-seed check in S2D).
- S2C-A has NO unscorable windows; denominators fixed 60 switch / 60 stable.

## Base helpers (verbatim S2B + new, frozen)

S2B base (meanS,minS,stdS,pickedS,meanN,marginS,marginN,entS,entSN,scrErr) verbatim.
New per-rec (frozen):
- pickedN = n[pi]; minN = min(n); maxN = max(n); rangeN = maxN-minN.
- pickLiftN = pickedN - minN (>=0).
- sn[c] = s[c]*n[c]; maxSN, secondSN, decideSN = maxSN-secondSN (>=0).
- sumSN = sum(sn); consensusSN = maxSN/sumSN (in (0,1]).
- unpickedMaxS = max_{c!=pi} s[c]; regretS = max(0, unpickedMaxS - s[pi]) (>=0).
- rankTopS = 6 - rank(s[pi]) in sorted-s-desc (top=6..bottom=1).
- rankTopN = 6 - rank(n[pi]) ditto.
- switchPair[t] = 1 if t>0 and pi[t]!=pi[t-1] else 0.
- churn8[t] = count of t' in last min(8,t+1) slots with switchPair[t']=1 (0..7).
- streakUpN[t] = consecutive rises of marginN ending at t (0..; 0 if fall/flat).
- trailStdN8/ trailStdS8/ trailStdEnt8 = std of respective base over last min(8,t+1).
- trailRangeN8 = max-min over last min(8,t+1).
- dropN8 = max(last min(8,t+1) marginN) - current (>=0).
- slopeAbsN4 = |linear slope over last min(4,t+1) marginN|; B0slopeAbs =
  mean slopeAbsN4 over 0..7 (same edges). Elev fires on large |slope|.

Edge rules (frozen): t=0 switch=0; trailing over available (min 1);
streak 0 at t=0; slope 0 if <2 points; B0comp = mean composite over 0..7.
trailStd here is the SIGNAL (not a divisor): no floor. No future peeking.

## Inventory S2C-A (24 cells, fresh s160-179, NEW trains)

Per-channel P (6, all elev):
 p01 pickedN/k2/elev; p02 pickLiftN/k1/elev; p03 decideSN/k2/elev;
 p04 meanN/k2/elev; p05 minN/k2/elev; p06 rangeN/k2/elev.
Rank/turnover R (6):
 r01 rankTopS/k2/elev; r02 rankTopN/k2/elev; r03 churn8/k2/elev;
 r04 switchPair/k2/elev (fires on 2 consecutive switches);
 r05 indecSN=consensusSN/k1/collapse (fires when pick indecisive);
 r06 contestSN=decideSN/k1/collapse (fires when top2 contested).
Time-shape T (8, all elev):
 t01 trailStdN8/k2/elev; t02 trailRangeN8/k2/elev; t03 streakUpN/k2/elev;
 t04 dropN8/k2/elev; t05 trailStdEnt8/k2/elev; t06 regretS/k2/elev;
 t07 trailStdS8/k2/elev; t08 slopeAbsN4/k2/elev (B0abs guard).
Controls (4): c26c, n12, n03, n05 (joint controls per S2B verdict).
Total 24 <= 40; 16 slots RESERVED (addition = new version).

## Seeds / trains / exams (S2C-A)

- Fresh disjoint s160-179 (20 switch + 20 stable). Trains: 800st det-arm (R1 recipe
  verbatim), stable=constant-h0. Ledgers to scratch/sib3-ledgers (src cap);
  src gets W0/W1-summary/verdict only.
- Exams: 24 x 40 = 960, paired S2C streams (E1_BASE 54200).

## S2C-M (reads-only, NO new sims, exploratory)

Inputs: filed scratch/sib-ledgers (R1 s120-139, 9-pool keeps) +
scratch/sib2-ledgers (S2B s140-159, keeps n12,n03,n05,n09,n07,n10,n11).
Combinators per seed set (window-level, corrected scoring):
 M1 k-of-n majority (R1: k=2,3,4 of 9; S2B: k=2,3 of 7 + k=2,3 of top3 n12/n03/n05).
 M2 veto: each loud primary (c26c/n12/n03/c24/c33) AND NOT each quiet
    (c22,c15,c13,c04,c07 / n09,n07,n10,n11 as veto sources where quiet).
 M3 OR with FA accounting (confirm OR-hurts or find exception).
 M4 logistic-upper-bound (in-sample, labeled UPPER BOUND, S2D must frozen-check).
 M5 FA-penalized re-rank (k=2,3) of M1/M2.
Keep rule per B10 (v1.1). Output: scratch/sib3-mush-table.json
(exploratory, multiplicity caveat). No validity claim from S2C-M.

## Ledger per (cell,seed) — S2C-A

{cell, signal, k, rule, triggers, nTriggers, hits, falseAlarms, detectRate-corr,
 winHit, realHR, stableRate, B0 per component signal + trailing helpers where used,
 piHist pointer, scorable:true, signalPointer (file+line+function), examHash, driverHash}.

## Waves

- W0: matrix 24 + formula pointers + frozen table (constants + new-signal defs) +
  canned burst/flat per new cell + edge-proof sample values
  (switchPair/churn8/streak/slopeAbs on canned) + twins determinism on EXISTING
  s140 trunks (2 new cells x s140 x2 + n12 replay) + stack PIN + examHash
  COMPUTE-then-FILE + tt19/tt20 + global-refractory proof. No s160 trains in W0.
- W1: 40 trains s160-179 (skip-if-exists) + 960 exams + ledgers + table
  (switchHR/stableRate/score/FA/Jacc-vs-n12/n03/ALWAYS-FIRE/keep-alive) + assert
  ledger cell-set ⊆ W0 matrix else HALT.
- W2: coverage + KEEP/SUBSUMED/ALWAYS-FIRE/BORDERLINE + mush exploratory table +
  verdict S2C-FOUND / S2C-EMPTY / INCONCLUSIVE / HALT.
- S2C-M may run after W0 (reads-only, independent of s160).

## Keep-alive (same as S2B/SIB, exploratory)

Any ONE: (i) gap realHR>stableRate; (ii) direction full>part; (iii) quiet
meanFA<3 with non-zero hits; (iv) dose monotone (threshold stated).
No quorum to stay alive. Promotion needs replication on SECOND seed set.
SAME/UNIQUE/BETTER/subsumption rules UNCHANGED from SIB v1.1.

## Verdicts / bars / falsifiers

S2C-FOUND (≥1 UNIQUE keep-alive new-representation, not ALWAYS-FIRE) → own
calibration each (new prereg+battery+countersign). Discovery ≠ validity.
Mush table is EXPLORATORY regardless (multiplicity + in-sample where noted).
Exact text or HALT. Scorer-bug/post-data/threshold-fit/coverage-drift = HALT.
NO PUSH. Graft separate order.
