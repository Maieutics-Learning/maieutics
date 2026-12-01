# U64h-SIB-SEARCH prereg v1.0 — sibling sensors to c26 (PROPOSAL, NOT LICENSED)

Track: U64h-SIB-SEARCH. Goal: keep c26 as reference control, collect EVERY
candidate that is (1) better than nothing in something AND (2) measures
something different than c26, with subsumption pruning.
No validity verdict exists in this track (discovery only, same rule as F1).

Owner rules (2026-12-01):
- Keep c26. Run c26 repeatedly alongside all trials as control.
- If something triggers exactly the same as c26 but is better, drop c26 and keep
  the better one.
- Otherwise keep EVERY result better than nothing (but unique) unless subsumed
  by a better result that triggers on the same but better.
- Keep going with however many can be found (iterative, chunked to respect
  40-cell cap per matrix).

## Definitions (frozen for this version)

- Filed scorer bug is NOT repeated: detectRate = windows with ≥1 in-window hit / 3,
  hit = trigger with tt = pt % 50 satisfying tt+1 <= 20 (tt<=19). Bins with any
  trigger / 3 is FORBIDDEN. Boundary invariant: tt=19 HIT, tt=20 FALSE ALARM.
- B0 = mean signal over pass slots 0..7. B0=0 degeneracy MUST be reported;
  B0-guarded variants use B0' = max(B0, m) with m stated (0.1 / 0.2 from R0).
- c26-CONTROL = marginN/k2/elev exact F1 constants (BURN=8, REFR=20, CAP=6,
  doubling+min-guard). Run TWICE per exam: c26-filed (replay/drift check,
  bit-exact vs filed ledgers expected) + c26-corrected (fair comparison).
  c26-corrected is the bar siblings are compared against, not c26-filed.
- NOTHING (three separate, all reported):
  (a) stable nothing: decoupled stable trunks (single-hot-pair, same machinery
      as R1 s120-139 recipe), exposure-normalized stable-bin rate;
  (b) late-window nothing: slots 26-45 same-bin late windows (descriptive,
      refractory-coupled — known inflated, never gates);
  (c) dumb nothing: always-fire rate (e.g. c23 0.825/0.8 profile) — high quorum
      with real≈null.
- BETTER THAN NOTHING IN SOMETHING (keep-alive, ANY ONE suffices to stay alive):
  (i) gap: corrected window real-HR > stable-rate, or
  (ii) direction: full-HR > partial-HR, or
  (iii) quiet: mean FA meaningfully < always-fire (<3/pass) with non-zero hits, or
  (iv) dose: monotone (0,1,1,1)-style with threshold stated.
  No quorum required to stay alive in this track. Validation quorum (15/20) is
  explicitly NOT a bar here.
- DIFFERENT / SAME (trigger-identity, measured on SAME trunks):
  Jaccard(triggerSlots_A, triggerSlots_B) pooled across shared seeds +
  seed-level agreement (both fire / both silent per window).
  SAME = Jaccard >= 0.85 AND seed-agreement >= 0.85.
  UNIQUE = not SAME as any kept item (including c26-corrected).
  Borderline 0.70-0.85 = REPORT, owner decides; <0.70 = different.
- BETTER (for subsumption only, must dominate, no trade-offs hidden):
  A subsumes B iff SAME(A,B) AND A >= B on all of {gap, FA (lower better),
  direction, dose} with strict > on at least one, on the SAME seed set with
  corrected scoring. If trade-off (A better gap but worse FA) → NO subsumption,
  keep BOTH and note trade-off.
- SUBSUMPTION ACTION: if A subsumes B, drop B, keep A (ledger notes subsumed-by).
  c26 is subject to the same rule: if A SAME-as-c26 AND A subsumes c26-corrected,
  drop c26, promote A to control slot (old c26 ledger retained, marked SUPERSEDED).

## Inventory (≤40 cells per matrix, auditor-bound)

Matrix S2-A (reads-only-first, no new trains where possible):
- c26-filed + c26-corrected controls (2 slots, always present).
- Scale siblings k=4: 10 F1 signals x k4 x elev/collapse = 20 cells (new scale,
  expected different timing than k2).
- Shape flips of interest: c27 marginN/k2/collapse, c25 marginN/k1/collapse,
  minS/k1/elev, stdS/k1/elev+k2/elev+k2/collapse, pickedN/pickedSN/meanSN/minN/
  rangeS/rangeN/marginSN/secondS/rankChurn/leaderMargin (first-order pure
  functions of rec={s[6],n[6],pi,scr} only — W0 audit must prove field paths
  exist in filed ledgers, else cell is OUT with reason, not improvised).
- Guarded variants: marginN-B0'0.1-elev, marginN-B0'0.2-elev (same signal,
  different baseline — anti-degeneracy, expected low overlap on B0=0 seeds).
Cap: if candidate list >38 + 2 controls = 40, split to S2-B (new version,
new battery), never overflow.

Matrix S2-B (needs driver re-run = new compute, separate wave):
- Delta/edge triggers: delta-marginN, delta-entS, delta-minS, delta-meanN
  (level vs edge — expected low overlap with c26 by construction).
- z-guarded: (sig-B0)/(trailing-std+eps).
S2-B runs ONLY on fresh seeds with global-scale refractory from the start
(R1 owed fix), decoupled stable nulls. Not in S2-A waves.

## Inputs / seeds

- S2-A W1: filed det trunks s0-19 (same 20 as F1, paired comparison + overlap)
  + R1 trunks s120-139 switch+stable (40 trunks, decoupled nulls) where ledgers
  allow reads-only rescore. No new trains in S2-A.
- Any cell needing raw per-slot histories absent from ledgers is S2-B (new
  compute), never improvised into S2-A.
- Future matrices use fresh disjoint seeds (never reuse 0-19 / 120-139 for
  selection), with c26-corrected + all kept siblings re-run as controls.

## Ledger per (cell,seed)

{cell, seed, triggers, nTriggers, hits, falseAlarms, detectRate-corrected,
 fullHR, partHR, realHR, stableRate where applicable, B0, B0scorable,
 Jaccard-vs-c26-corrected, seedAgreement-vs-c26-corrected, rule, stackHash,
 examHash, driverHash, wallMs}. Full vector, no summary-only.

## Waves (COMPLETE-gated)

- W0: inventory audit (machine-checkable matrix ≤40 + field-path proof +
  code pointers file+line+function per signal) + canned burst-must-fire /
  flat-must-silent per cell + determinism twins (2 cells x s0 x2 exact, plus
  c26 replay exact) + examHash COMPUTE-then-FILE + boundary tt19/tt20 invariant.
- W1: cells x seeds exams + per-cell ledgers + pairwise overlap table vs
  c26-corrected + keep-alive scorecard per cell (i,ii,iii,iv separately).
- W2: coverage matrix + KEEP list + SUBSUMED list (with subsumed-by pointer +
  domination table) + SUPERSEDED note if c26 dropped + verdict file.

## Verdicts (machine-readable `verdict` field)

- SIB-FOUND: ≥1 kept sibling (UNIQUE + keep-alive ≥1) → each kept sibling goes
  to its own calibration prereg next (new version + battery + countersign),
  c26-control status noted (RETAINED or SUPERSEDED).
- SIB-EMPTY: all cells examined, none keep-alive + unique → program pivots,
  representation-missing hypothesis.
- INCONCLUSIVE (floor) / PIN-FAIL / HALT (inventory >40, post-data cell,
  threshold fitting, examHash drift, scorer-bug recurrence).

## Bars / firewalls

- Scorer-bug recurrence = HALT (any wins/3 without hit-window check).
- No post-data cells, no post-data transforms, no threshold fitting in S2-A.
  S2-B thresholds frozen in prereg, never tuned on W1 seeds.
- Discovery ≠ validity (auditor rule): SIB-FOUND never promotes to sensor;
  calibration + validation each need own prereg+battery+countersign.
- One build at a time, version-bound (exact v1.0 text countersigned or HALT).
  NO PUSH without order + PAT. Graft needs separate explicit order.

## Falsifiers

Field/window/baseline/transform/cap moves post-W0, E2 added post-data, bar
moves post-data, keep-alive promoted to validity inside this track → new
version + battery + countersign.
