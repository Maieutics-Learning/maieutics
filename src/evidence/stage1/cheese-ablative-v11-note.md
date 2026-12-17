# Cheese pilot v11 — ablative memory (half-book deletion) — RESULT (2026-12-16)

EXPLORATORY (frozen from cheese-ablative-v11-rereq.md; owner order
"randomly deleting half the rooms after the learn before the
test"; NOT gated, licenses no Stage-1/2 claim). Driver
cheese-ablative-v11.js (v9a-derived, ablation re-added v8-verbatim);
ledger cheese-ablative-v11.json. Two runs bit-identical (canonical
hash c9c50bd46c656ad1; walls 13759/13900ms). 14 configs: 7 arms x
full/half. deletedCount verified: half = 450 every seed, full = 0.

Identity checks ALL PASS: learn identical per seed; ALL full rows
reproduce v9a ledger field-exact (incl. gotAtStep/backtracks/
distinctTestRooms); nav-full/wfrontier-full = v7; control-full =
v8 neoRL-full; nav-half steps/start = v4 navHalf exact (20/20).

## Result (20 seeds paired; median cost over finishers)

| arm | full finished | half finished | half median cost | half median steps | half mean coll | half backtracks |
|---|---|---|---|---|---|---|
| nav | 20/20 | 20/20 | 19597 | 3479.5 | 5.00 | 831.5 |
| wfrontier | 20/20 | 17/20 | 8607 | 2338 | 4.85 | 236 |
| neoRL-v8control | 0/20 | 1/20 | 4524 (sole finisher) | 1230 | 2.70 | 4123.5 |
| neoRL-log | 16/20 | 15/20 | 10590 | 3100 | 4.70 | 1500 |
| neoRL-soft | 6/20 | 14/20 | 11003.5 | 3046.5 | 4.65 | 1215 |
| neoRL-logsoft | 17/20 | 19/20 | 12297 | 3214 | 4.95 | 1078.5 |
| neoRL-logsoftAnti | 20/20 | 19/20 | 8778 | 1865 | 4.95 | 72 |

Full-vs-half paired cost (full wins = deletion hurt): nav 20-0
(p=0.000002); wfrontier 13-7 (p=0.263); control 0-1-19ties
(p=1; both near-zero completion); log 12-8 (p=0.503);
soft 4-11-5 (p=0.118); logsoft 11-9 (p=0.824); logsoftAnti 12-8
(p=0.503).
Within-half paired cost: logsoftAnti-half vs nav-half 18-2
(p=0.000402), vs wfrontier-half 10-10 (p=1); logsoft-half vs
nav-half 18-2 (p=0.000402), vs wfrontier-half 8-12; log-half vs
nav-half 13-7 (p=0.263), vs wfrontier-half 7-12-1tie; soft-half
vs nav-half 11-9; control-half vs nav-half 1-19 (p=0.00004).
Chain within half: logsoftAnti-half beats logsoft-half 14-6
(p=0.115) and log-half 13-6-1 (p=0.167).

## Reading against the pre-written rules (rereq Section 6)

1. ABLATION PRICE, per arm (paired full-vs-half): nav pays the
   catastrophe (20-0, median cost 7111.5 -> 19597, steps exactly
   v4's 3479.5). wfrontier pays moderately (13-7, completion
   20/20 -> 17/20, median cost 5328 -> 8607 for finishers).
   Fixed neoRL variants pay least in paired terms (log 12-8,
   logsoft 11-9, logsoftAnti 12-8 — none descriptive-significant,
   all far from nav's 20-0 sweep).
2. ABLATION PARADOX, now broad: deletion IMPROVES completion for
   the stochastic/saturating arms — control mean collected
   0.15 -> 2.70 (v8 replicated exactly), soft 6/20 -> 14/20,
   logsoft 17/20 -> 19/20 — while deterministic log slips
   16/20 -> 15/20 and logsoftAnti 20/20 -> 19/20. Mechanism
   (INFERENCE from structure): deleted rooms re-enter the tile
   maps as unknown, switching V2 on and giving the field a
   climbable gradient plus shallower counts on the surviving
   half (less saturation — same direction as v10's LOW-budget
   rescue). Deletion here partially acts as a field reshape,
   not pure damage, for field-following arms.
3. AGGREGATION-RESCUE, qualified support at fixed-arm scope:
   under half deletion the best neoRL arm (logsoftAnti-half)
   ties the planner (10-10 paired cost vs wfrontier-half, median
   cost 8778 vs 8607, far fewer steps 1865 vs 2338) and beats
   nav-half 18-2 — under full book it lost to wfrontier 6-14.
   logsoft-half also beats nav-half 18-2. But log/soft halves
   still lose to wfrontier-half paired, and control-half remains
   collapsed (backtracks 4123.5). Rescue is real for the
   stochastic+anti combination, not for NRES aggregation in
   general at these priorities.
4. ANTI still separates within half: logsoftAnti-half vs
   logsoft-half 14-6 paired, backtracks 72 vs 1078.5 — the
   recent-room penalty remains the active ingredient against
   pacing under fragmented knowledge.

## Limitations

- Discovery order retained after deletion (v4 protocol): deleted
  rooms are count-zero but still in discovery order (tie-breaks
  only). A stricter "never visited" ablation would differ.
- neoRL-STYLE simplified instantiation (scope labels carry);
  V2 active only in half configs here.
- Single deletion fraction (1/2) and single shuffle seed family
  (v4 protocol); 20 seeds; descriptive sign p only.

## Candidate next steps (NOT fired)

Deletion-fraction sweep (1/4, 3/4) on logsoftAnti + refs;
repeated-deletion (purge) variant — note v2/v3 protocols were
superseded reconstructions, a fresh purge pilot would be new;
count-normalized field under ablation (v10 follow-up). Owner picks.
