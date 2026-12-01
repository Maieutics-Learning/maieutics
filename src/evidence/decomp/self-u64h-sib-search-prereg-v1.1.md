# U64h-SIB-SEARCH prereg v1.1 — sibling sensors to c26 (CANONICAL, version-bound)

Supersedes v1.0 (PROPOSAL). Folds battery 7 adoptions (B7 Jaccard+borderline,
B10 pointers-in-ledger, R1 multiplicity, R2 field-proof, R4 always-fire,
C1 cell-set gate, C2 vector spec). Battery: 9 STANDS + 7 NEEDS-PATCH all adopted,
CLOSED. Full record: `fresh-eyes-u64h-sib-search-v1-battery-results.md`.
Track license: user order 2026-12-01 ("go for it, run as many as you want") —
execution of THIS exact text is version-bound (else HALT). One build at a time.
NO push without order + PAT. Graft needs separate explicit order.

Owner rules (unchanged): keep c26 as control alongside all trials; SAME-but-better
subsumes (including c26 → promote, mark old SUPERSEDED); otherwise keep EVERY
unique better-than-nothing; iterative however-many, chunked to 40-cell cap.

## Definitions (frozen, v1.1 patched)

- Scorer: detectRate = windows with ≥1 in-window hit / 3, hit = tt<=19
  (tt = pt % 50, tt+1<=20). Bins-with-any-trigger/3 FORBIDDEN = HALT.
  Unscorable windows count as MISSES wherever denominators apply.
  Boundary invariant: tt=19 HIT, tt=20 FALSE ALARM (same bin).
- B0 = mean signal over pass slots 0..7, REPORTED always. B0' = max(B0,m),
  m stated (0.1/0.2). B0=0 distribution reported, never silently dropped.
- c26-CONTROL = marginN/k2/elev exact F1 constants (BURN=8, REFR=20, CAP=6,
  doubling+min-guard). Run TWICE per exam: c26-filed (replay/drift, bit-exact
  vs filed ledgers expected) + c26-corrected (fair comparison bar).
- NOTHING (three, all reported): (a) stable decoupled single-hot-pair trunks
  (R1 s120-139 recipe), exposure-normalized stable-bin rate — the null;
  (b) late-window slots 26-45 same-bin — descriptive only, refractory-coupled,
  never gates; (c) dumb always-fire profile (real≈null, e.g. c23 0.825/0.8).
- KEEP-ALIVE (any ONE suffices, labeled EXPLORATORY — multiplicity caveat):
  (i) gap: corrected real-HR > stable-rate; (ii) direction full-HR > part-HR;
  (iii) quiet: meanFA <3/pass with non-zero hits; (iv) dose monotone with
  threshold stated. No quorum to stay alive. Promotion to calibration requires
  replication on the SECOND seed set (s0-19 AND s120-139) — noise may enter
  KEEP, it may not leave S2 without replicating.
- SAME/UNIQUE (measured, same trunks): Jaccard = |A∩B|/|A∪B| over trigger-slot
  (pt) sets pooled across shared seeds + seed-agreement = windows both-fire or
  both-silent / all shared windows. Per-window fire-map is derivable from
  triggers+windows (filed) — W0 proves computability. SAME = Jaccard>=0.85 AND
  agreement>=0.85. UNIQUE = not SAME vs c26-corrected AND vs dumb set AND vs
  each kept item. 0.70-0.85 = machine KEEP-BOTH + mark BORDERLINE (never silent
  drop; owner decides promotion later). <0.70 = different.
- ALWAYS-FIRE exclusion: (realHR - stableRate) < 0.05 with high fire-rate =
  ALWAYS-FIRE, never KEEP even if UNIQUE vs c26.
- BETTER/subsumption: A subsumes B iff SAME(A,B) AND A>=B on all of {gap, FA
  (lower better), direction, dose} with strict > on ≥1, same seeds, corrected
  scoring. Trade-off → NO subsumption, keep BOTH + note. SUBSUMED ledger notes
  subsumed-by + domination table. c26 subject to same rule (supersede path).

## Inventory S2-A (≤40, reads-only-first)

- Controls (2): c26-filed + c26-corrected, always present.
- k4 scale: 10 F1 signals x k4 x elev/collapse = 20 cells.
- Shape/first-order pool (field-path proof required in W0, else OUT to S2-B):
  c27 marginN/k2/collapse, c25 marginN/k1/collapse, minS/k1/elev,
  stdS/k1/elev, stdS/k2/elev, stdS/k2/collapse, pickedN/k2/elev,
  pickedSN/k2/elev, meanSN/k2/elev, minN/k2/elev, rangeS/k2/elev,
  rangeN/k2/elev, marginSN/k2/elev, leaderMargin/k2/elev.
  If pool + 20 + 2 > 40, priority: controls > k4-marginN (4) > guarded (2) >
  shape flips in listed order; overflow → S2-B new version, never overflow.
- Guarded (2): marginN-B0'0.1-k2-elev, marginN-B0'0.2-k2-elev.
- S2-B (separate, new compute, NOT in S2-A waves): delta-marginN, delta-entS,
  delta-minS, delta-meanN, z-marginN, z-entS — fresh seeds, global-scale
  refractory from start, decoupled stable nulls.

## Inputs / seeds

- S2-A W1: filed s0-19 (paired overlap) + R1 s120-139 switch+stable (decoupled
  nulls) where reads-only rescore possible from filed ledgers + R0 detail.
  No new trains in S2-A. Missing-history cells → S2-B with reason.
- Future matrices: fresh disjoint seeds, c26-corrected + all kept siblings
  re-run as controls.

## Ledger per (cell,seed)

{cell, seed, triggers, nTriggers, hits, falseAlarms, detectRate-corrected,
 fullHR, partHR, realHR, stableRate where applicable, B0, B0scorable,
 Jaccard-vs-c26-corrected, seedAgreement-vs-c26-corrected, dumbCheck,
 signalPointer (file+line+function), rule, stackHash, examHash, driverHash,
 wallMs}. Code pointers in W0 audit AND every ledger AND verdict.

## Waves (COMPLETE-gated)

- W0: matrix ≤40 machine-checkable + field-path existence proof (exact paths +
  sample values from ≥1 filed ledger per new signal) + canned burst/flat per
  cell + twins (2 new cells x s0 x2 + c26 replay exact) + examHash
  COMPUTE-then-FILE + 6 invariants incl tt19/tt20 + Jaccard/agreement
  computability proof + cell-set hash. Driver file MUST NOT change W0→W2.
- W1: cells x seeds + ledgers + overlap table vs c26-corrected + vs dumb +
  pairwise kept + keep-alive scorecard (i,ii,iii,iv separately) + multiplicity
  caveat + scorable fractions. Assert ledger cell-set ⊆ W0 matrix else HALT.
- W2: coverage + KEEP (EXPLORATORY, with replication status s0-19 vs s120-139)
  + SUBSUMED (subsumed-by + domination) + ALWAYS-FIRE list + BORDERLINE marks
  + SUPERSEDED note if c26 dropped + verdict file
  `d-newai-self-u64h-sib-search-verdict.json`.

## Verdicts

- SIB-FOUND: ≥1 kept sibling (UNIQUE incl BORDERLINE-keep + keep-alive ≥1,
  not ALWAYS-FIRE) → each to own calibration prereg next (new version +
  battery + countersign), c26 status RETAINED or SUPERSEDED.
- SIB-EMPTY / INCONCLUSIVE / PIN-FAIL / HALT (inventory>40, post-data cell,
  threshold fitting, examHash drift, scorer-bug, cell-set drift).

## Bars / firewalls

- Scorer-bug = HALT. No post-data cells/transforms/threshold fitting in S2-A.
  S2-B thresholds frozen, never tuned on W1 seeds. Discovery ≠ validity.
  One build at a time, exact v1.1 or HALT. NO PUSH. Graft separate order.

## Falsifiers

Field/window/baseline/transform/cap moves post-W0, E2 post-data, bar moves
post-data, keep-alive promoted to validity, silent drop of BORDERLINE/trade-off
→ new version + battery + countersign.
