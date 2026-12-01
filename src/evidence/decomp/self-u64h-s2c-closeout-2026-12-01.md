# S2C closeout 2026-12-01 — verdict S2C-FOUND (new representations + mush)

## What ran (licensed "Lets continue ... until ... diminishing returns", one build at a time)
- S2C prereg v1.0 PROPOSAL → battery 14+2 CLOSED (2 adoptions: mush keep rule,
  piHist/edge-proof) → v1.1 CANONICAL (version-bound).
- Driver `newai-selfu64h-s2c-driver.js` (20 new + 4 controls).
  Pre-W0 owned fix disclosed: W0 n12-replay first used S2C streams (54200) vs
  S2B ledger streams (54100) → HALT; fixed to replay with 54100 for the check
  only (all real exams 54200). No W0 filed before fix; examHash covers final.
- W0 COMPLETE examHash 39c1d234cfc239c0 (24 cells, canned 24/24, 4/4 invariants,
  twins exact, n12 replay exact vs S2B s140).
- W1: 40 trains s160-179 (switch+stable, skip-if-exists) + 960 exams to
  scratch/sib3-ledgers (24x40). Table: scratch/sib3-table.json.
- S2C-M reads-only: scratch/sib3-mush-table.json (39 combos on filed R1+S2B).
- Fresh-s160 mush exploratory (in-sample, needs S2D): scratch/sib3-fresh-mush.json.

## Verdict S2C-FOUND
- Controls replicate on fresh s160-179: n05 +0.20/FA0.93 (top), n12/n03 +0.1667,
  c26c +0.15. n05 now sole top control (lowest FA).
- New UNIQUE keeps: t03 streakUpN +0.1667/FA1.02 (Jacc 0.606 vs n12 — different,
  control-level); t07 +0.10/FA1.25; t05 +0.133/FA2.98 loud-weak.
- Veto sources: r04 switchPair +0.05/FA0.07 ultra-quiet (non-zero hits);
  p01 pickedN −0.40 (sw0.117/st0.517) + p04 meanN −0.367 — STABLE-detectors,
  fire on stable, ideal vetoes.
- Silent (threshold-mismatch, reserved-slot material): r01/r02 rankTop (0/0),
  r05 indec (0/0.033). Always-fire: r03,t01,p02,t04,t08 (+p01/p04 as loud sensors).
- Mush (exploratory, multiplicity + in-sample where noted):
  filed-seeds: c24-ANDNOT-c04 +0.333, c26c-ANDNOT-c15 +0.30 FA0.38,
  maj2-top3-S2B +0.217 FA0.53. fresh-s160 (in-sample): n12-ANDNOT-p01 +0.30
  FA0.33, n05-ANDNOT-p01/p04 +0.267 FA~0.24, maj3-top3 +0.25 FA0.38.
  Veto with stable-detectors + majority-of-top3 both beat every single at
  lower FA. S2D must frozen-check on s180+ (new prereg+battery+countersign).
- SAME/subsumption: t03 UNIQUE (Jacc 0.606 <0.70); n12/n03/c26c joint controls
  retained; no subsumption this round.

## Diminishing-returns check (user question)
NOT yet for unique senses: this round added a control-level time-shape (t03),
two veto classes (quiet r04 + stable-detectors p01/p04), and a +0.30 veto mush
that beats all singles. Silent rank/indec cells show thresholds — not concepts —
are the blocker (reserved slots). Next: calibrate n05/t03, S2D frozen mush,
then per-arm splits + threshold variants until keeps stop coming.

## Next (NOT licensed)
Calibrate n05/t03 head-to-head and/or S2D frozen mush (veto p01/p04, maj3-top3)
on s180+; r01/r02/r05 threshold variants; per-arm splits. Each own
prereg+battery+countersign. NO push. Graft separate order.
