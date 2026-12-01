# S2-A ensemble addendum (reads-only, exploratory, 2026-12-01)

Source: scratch/sib-ledgers (760 exams, 19 cells x 40 R1 trunks) + scratch/sib-ensemble-table.json (252 rows) + scratch/sib-gated-top.json.
Method: window-level votes (both members winHit in same window), paired streams.
Slot-exact AND not used (Jaccard ~0 pairwise — expected useless).

## Tried (252 ensembles, all reads-only combinations, no new simulator runs)

- All 36 pairs x {or,and} (and == ge2 for n=2)
- All 84 triples x {or,ge2}
- Anchored c26c sets (c26c+c24, +c33, +c24+c33, +c24+c33+c08) x {or,ge2,maj}
- All-9 x {or,ge2,maj,and}
Full table: scratch/sib-ensemble-table.json.

## Top (window-coincidence AND/ge2 only; OR hurts everywhere)

- c26c+c24 [and]: sw 0.4667 / st 0.20 / +0.2667 (beats c26c +0.2333)
- c26c+c33 [and]: 0.4167 / 0.1667 / +0.25 (beats c26c)
- Next best ≤ +0.1833 (c26c+c24+c15 ge2, etc.). OR ensembles all ≤ c26c.
- Slot-AND useless by construction (no shared slots).

## Gated trigger check (graftable form: primary triggers kept only in coincident windows)

- c26c gated-by-c24: ensTrig 82/98 primary, FA 42 (subset ⇒ ≤ primary), Jacc 0.837, agree 0.95.
- c26c gated-by-c33: FA 37, Jacc 0.735, agree 0.908.
- SAME requires Jacc>=0.85 AND agree>=0.85. Both fail Jacc (0.837 / 0.735 in
  0.70-0.85 BORDERLINE band) → machine KEEP-BOTH, no subsumption, no supersede.
  c26c RETAINED; ensembles join as BORDERLINE keeps (exploratory).

## Reading

Window-coincidence of different firings is the useful function: c26c fires
moderately (0.50/0.267), c24/c33 fire hot (0.83/0.70, 0.75/0.68); requiring both
in the same window cuts stable (0.20/0.167) faster than switch (0.467/0.417).
OR adds stable faster than switch. Triples dilute. This is complementarity from
different senses (pairwise Jaccard ~0), not same-alarm-twice.

Status: EXPLORATORY — ensemble calibration (fresh s140+, B0 guard, global
refractory, dose+direction, FA exposure-normalized) needs its own prereg+battery
+countersign, NOT licensed. No verdict change (SIB-FOUND stands, control RETAINED).
