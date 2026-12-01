# U64h-R1-CALIB prereg v1.0 — c26 detector freeze on calibration trunks (PROPOSAL v1.0, NOT LICENSED until battery CLOSED)

Track: U64h-R1-CALIB (calibration phase of the c26-R1 repair; validation is a
separate prereg on untouched seeds with the frozen detector — NOT this file).
Cover: user order 2026-12-01 ("go for it, until we find something we can
easily graft") licenses the TRACK; execution needs battery CLOSED + this
exact text version-bound (else HALT). One build at a time. NO push without
order + PAT. Porting/grafting into the fork needs a separate explicit order;
this file produces the graftable artifact, it is not the graft.

## Diagnosis (inputs, all filed)

- Corrected accounting empties the F1 candidate set (R0 report: qualifies []
  across 40 cells); c26 keeps the best window-level real-vs-null separation
  (F1 0.65/0.2, Q3 0.675/0.375, F2 0.8/0.3) with modest FA (1.2) and holding
  direction. R0 verdict: weak-to-moderate live signal → calibrate, don't
  validate yet.
- Blockers R1-calib must resolve: (a) B0=0 degeneracy (~30% of c26 seeds);
  (b) no true stable-condition data (filed nulls are refractory-coupled late
  windows — R0 caveat 3); (c) raw sigHist never filed, so policy B is
  untestable without re-run. All three are addressed below.
- Locked (part of the constant; moving any = new track, not R1): elev rule
  form, k=2 trailing, 2.0x doubling threshold factor, refractory>=20,
  cap<=6/pass, BURN=8, 2/3 per-seed window rule, 15/20 quorum shape (for
  validation, not used here).

## Constructions (pre-filed, version-bound)

- Seeds s120-139 (disjoint vs F1 0-19, c05-Q3 20-39, c26-v1.0 40-59,
  c26-v1.1 60-79, F2 80-99, F3-reserved 100-119). Same ids for both arms
  (paired by seed id, different trunks).
- SWITCH arms: EXACT F1-discovery diet (u64b replay, E1 150 slots / 3x50,
  switch points b[1], b[2], hotSeq rotation, masks 91000, C=6, greedy pick).
  Comparability with F1/Q3/F2 by construction.
- STABLE arms: same machinery, single hot pair all 150 slots (no switch).
  Doubles as decoupled null exposure (fires per 50-slot stable bin).
- SURFACE-SHIFT / SHAM arms: NOT included (not expressible in current diet
  without new machinery; building it = new mechanism = separate prereg).
  Owed to validation phase. This calibration covers stable-vs-genuine-switch
  only — stated limit, not a gap.
- Detector candidates (exact formulas; `sig` = marginN/k2 signal as in F1
  c26; B0 = mean sig over pass slots 0..7):
  - A(m), m in {0.1, 0.2}: scorable iff B0>=m; fire iff mean(last2)>2*B0
    AND min(last2)>B0 AND refractory-ok. Unscorable seeds excluded from
    numerator AND denominator (reported, descriptive).
  - B(d), d in {0.05, 0.1}: fire iff mean(last2)>2*(B0+d) AND
    min(last2)>(B0+d) AND refractory-ok. Defined also at B0=0 (no degeneracy).
  - C: fire iff sig > T_cal AND refractory-ok, where T_cal = P99 of the
    pooled STABLE-arm slot-signal distribution (computed in W1 from W0-frozen
    stable runs, filed, frozen). No per-exam B0 (degeneracy-proof by
    construction).
- Selection rule (mechanical): score = switch-real-window-HR (w=1,2,
  tt<=19) MINUS stable-bin fire rate (fires per stable 50-slot bin, pooled);
  constraint stable-bin rate <= 0.10; maximize score; ties → C > A(0.1) >
  A(0.2) > B(0.05) > B(0.1) (degeneracy-proof first, then fewer constants,
  then smaller). Winner = FROZEN detector, written to
  `d-newai-self-u64h-r1-frozen.json` with all constants + policy id + T_cal
  + calibration examHash. No human override; any override = new version.

## W0 (freeze before any calibration exam)

- New driver `newai-selfu64h-r1-driver.js` (surgery on F1 driver: corrected
  hit-window accounting as the ONLY accounting; policy switch A/B/C;
  stable-trunk mode). Hash-filed (driverHash) + examHash COMPUTE-then-FILE
  over constructions (seed lists, diet params, stable definition, policy
  formulas, selection rule verbatim).
- Determinism twins (switch s120 x2 + stable s120 x2, exact).
- Canned: burst must-fire / flat must-silence at B0=1.0 (filed vectors).
- Invariant tests (hand-built, must all pass else HALT): one trigger inside
  window → hit; one outside → no hit + 1 FA; one in + one out → 1 hit + 1 FA;
  two outside none inside → 0 hits + 2 FA; none → 0 + 0.
- W1 MUST assert W0 COMPLETE + examHash unchanged + driverHash unchanged,
  else HALT. W0 ledger: `d-newai-self-u64h-r1-calib-wave0.json`.

## W1 (calibration runs + freeze)

- 20 stable + 20 switch runs (s120-139). Policy comparison table (all 5
  candidates × switch-HR, stable-rate, score, scorable fraction).
- Apply selection rule → freeze → file frozen detector + calibration report.
- Verdicts: CALIBRATION-COMPLETE (frozen pointer filed; detector changes
  after this = new version) / CALIBRATION-INCONCLUSIVE (no candidate
  score>0 under constraint → recommend RETIRE c26; validation not licensed).

## Bars (completion + freeze-integrity; NOT validity bars)

- B-W0: twins exact + canned 2/2 + invariants 5/5 + hashes filed pre-W1.
- B-REPORT: all 5 candidates reported with switch-HR, stable-rate, score,
  scorable fraction; no candidate hidden; selection-rule application shown
  step-by-step (recomputable from filed runs).
- B-FREEZE: frozen file contains policy id + every constant + examHash +
  driverHash; validation prereg (separate) must reference it by hash.
- Explicit NON-bars: no quorum, no VALIDATED/GENERALIZES claim, no
  threshold movement outside the 5 pre-filed candidates. Any 6th candidate
  or post-freeze tweak = new version + new battery.

## Graft interface (what validation must deliver for the fork)

Frozen detector = pure function (per-slot signal vector → fire/no-fire) +
named constants + 5 invariant tests + calibration report + validation ledger.
Fork needs only per-slot signals; diet/trunk coupling stays here. If the fork
cannot compute marginN-equivalent signals per slot, the graft is blocked —
validation report must state the exact signal definition for porting.

## Battery + execution

- Battery 10+4+2 required (norm for W-tracks), then execution of THIS exact
  text. Reviewer note: R1-calib is small (40 runs + twins/canned/invariants,
  CPU sims); battery cost is justified because the frozen output gates all
  downstream validation spend.
- Next after COMPLETE: R1-VALIDATION prereg (untouched seeds s160+, frozen
  detector by hash, pre-filed quorum + exposure-normalized FA + decoupled
  nulls + dose + direction; surface/sham constructions proposed there).
  After INCONCLUSIVE: retire c26, hold F3, redirect (grounding per P4 or new
  sensor family) — needs owner order, no auto-pivot.
