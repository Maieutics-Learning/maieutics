# U64h-S2E prereg v1.1 — threshold variants + untried splits + wider pool (CANONICAL, version-bound)

Supersedes v1.0 (PROPOSAL). Folds battery 2 adoptions (B8 marginSN frozen,
R3 pickLiftS rectified). Battery: 14 STANDS + 2 NEEDS-PATCH adopted, CLOSED.
Record: `fresh-eyes-u64h-s2e-v1-battery-results.md`.
Track license: user 2026-12-01 ("Go for it!" after S2D-VALIDATED).
Execution of THIS exact text version-bound (else HALT). One build at a time.
NO push without order + PAT. Graft separate order.

Owner intent: singles plateau; mush validates. S2E hunts remaining unique
ground: threshold variants of silent cells, untried base splits, wider-pool
carriers. S2E-M explores wider-pool mush (S2F frozen-checks). Discovery only.

## Frozen constants (v1.1)

- Same exam mechanics verbatim: eps=1e-6, B0_X pass 0..7 same exam, C=6, BURN=8,
  REFR=20 GLOBAL per-slot, CAP=6, tt<=19 hit, windows>=1 hit /3.
- S2E_E1_BASE=54400 (fresh paired, disjoint 54000/54100/54200/54300),
  EVAL_MASK=91000. No unscorable; 60/60.
- Dtypes verbatim (s/n/pi/scr/sigHist[200]/piHist[200]/winHit/triggers).
- Keep rules verbatim S2C B10.

## New signals (frozen; B8+R3 folded)

- rankBotS = 1 + countGreater(s, s[pi]) (1=top..6=bottom; elev = pick is BAD).
- rankBotN ditto for n.
- consensusFlipped = consensusSN with k2/elev (fires when decisive).
- switch1 = switchPair with k1/elev (single switch).
- flatN = 1/(1+slopeAbsN4) in (0,1], elev fires when flat.
- minNcol = min(n) with k1/collapse.
- meanS, rangeS = max(s)-min(s), entS, stdN, maxN, marginSN = max(sn)-min(sn),
  pickLiftS = max(0, s[pi]-min(s)).
- trailStdEnt8, trailStdS8, decideSN, rangeN verbatim S2C (carriers).

## Inventory S2E-A (24 cells, fresh s200-219, NEW trains)

V (6): v01 rankBotS/k2/elev; v02 rankBotN/k2/elev; v03 consensusSN/k2/elev;
 v04 switchPair/k1/elev; v05 flatN/k2/elev; v06 minN/k1/collapse.
U (7): u01 meanS/k2/elev; u02 rangeS/k2/elev; u03 entS/k2/elev; u04 stdN/k2/elev;
 u05 maxN/k2/elev; u06 pickLiftS/k1/elev; u07 marginSN/k2/elev.
W (4): t05 trailStdEnt8/k2/elev; t07 trailStdS8/k2/elev; p03 decideSN/k2/elev;
 p06 rangeN/k2/elev.
C (5): n05, t03, n12, n03, c26c. Vv (2): p01, p04.
Total 24; 16 RESERVED.

## Seeds / trains / exams / S2E-M / Ledger / Waves / Keep-alive / Bars

- Fresh s200-219 (20+20). Trains 800st verbatim, stable=constant-h0.
  Ledgers scratch/sib5-ledgers; trunks scratch/sib5-trunks.
- 960 exams paired S2E streams. S2E-M reads-only s200 (N1 majority k2,3≤8;
  N2 veto loud-top3 AND NOT quiet/stable in pool; N3 OR; N4 k-penalized) →
  scratch/sib5-mush-table.json, exploratory, S2F frozen-checks s220+.
- Ledger/Waves/keep-alive/SAME/BETTER/ALWAYS-FIRE verbatim S2C v1.1 (W0 twins
  EXISTING s180 2-new x2 + n05 replay via 54300; examHash compute-then-file).
- DIMINISHING-UNIQUE (descriptive): no new UNIQUE keep sc>=0.10 → report it
  (singles exhausted; mush-only remains).

## Verdicts / falsifiers

S2E-FOUND (≥1 UNIQUE new keep-alive, not ALWAYS-FIRE) → calibration + S2F.
S2E-EMPTY / INCONCLUSIVE / HALT. Exact text or HALT. NO PUSH. Graft separate.
