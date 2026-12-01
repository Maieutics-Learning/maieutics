# U64h-R1-CALIB prereg v1.1 — c26 detector freeze on calibration trunks (CANONICAL, version-bound)

Supersedes v1.0 (PROPOSAL). Folds battery 7 adoptions (B4/R4 scoring fix,
B8 boundary invariant, R1 margin guard + R3 explicitness, B9 cross-check,
C2 interface block). Battery: 9 STANDS + 7 NEEDS-PATCH all adopted, CLOSED.
Full battery record: `fresh-eyes-u64h-r1-calib-v1-battery-results.md`.
Track license: user order 2026-12-01 (go until graftable); execution of THIS
exact text is version-bound (else HALT). One build at a time. NO push without
order + PAT. Graft into the fork needs a separate explicit order.

## Diagnosis, constructions, seeds, diet (UNCHANGED from v1.0)

- R0 basis, locked constants, s120-139 disjointness (vs 0-119; F3 reserves
  100-119), SWITCH = exact F1-discovery diet, STABLE = single-hot-pair same
  machinery (decoupled null exposure), surface/sham deferred to validation
  (stated limit). Policy candidates A(m) m∈{0.1,0.2}, B(d) d∈{0.05,0.1},
  C (T_cal = P99 pooled stable slot-signals). Dose (0,1,1,1) stands.

## v1.1 patches (exact)

1. **Scoring fix (B4+R4): unscorable windows count as misses.** For A(m),
   switch-HR denominator = ALL switch real-windows (w=1,2 × 20 seeds = 40),
   unscorable windows score 0 hits. Stable-rate denominator = all stable
   bins. Scorable fraction still REPORTED (B-REPORT) but no longer inflates
   the score. Cross-policy denominators identical by construction.
2. **Boundary invariant (B8): 6 invariants.** The 5 from v1.0 PLUS inv-6:
   hand-built vector with triggers at tt=19 (must be HIT) and tt=20 (must be
   FALSE ALARM, same bin). Any driver treating tt=20 as hit → HALT.
3. **Margin guard + explicit floor (R1+R3):** selection applies ONLY among
   candidates with score>0 meeting stable-rate≤0.10; winner must beat
   runner-up by ≥0.10, else CALIBRATION-INCONCLUSIVE (no freeze). If no
   candidate qualifies → INCONCLUSIVE (recommend RETIRE). No zero-score
   freeze, ever.
4. **Stable cross-check report (B9):** report switch-trunk late-window rate
   (slots 26-45, descriptive) alongside stable-bin rate. Divergent
   (>2x either way) → flagged in calibration report as diet-profile caveat;
   does not gate (stable arms remain the null by definition).
5. **Graft contract (C2):** frozen file MUST contain the signal-interface
   block: signal name + formula pointer (file + line + function), per-slot
   input vector layout (order, dtype/shape), B0 estimator definition,
   refractory/cap/BURN/k constants, window rule (tt<=19), T_cal + its
   derivation (P99 over stated N slots). A fork that cannot produce this
   exact input vector cannot graft — stated in the validation report.

## W0 (freeze before any calibration exam)

- Driver `newai-selfu64h-r1-driver.js` (F1-driver surgery: corrected
  hit-window accounting ONLY accounting; policy switch A/B/C; stable mode;
  v1.1 patches 1-5 implemented). Hash-filed + examHash COMPUTE-then-FILE over
  constructions + policy formulas + selection rule + margin guard verbatim.
- Twins (switch s120 x2 + stable s120 x2 exact), canned 2/2, invariants 6/6.
- W1 asserts W0 COMPLETE + examHash + driverHash unchanged, else HALT.
- W0 ledger: `d-newai-self-u64h-r1-calib-wave0.json`.

## W1, bars, verdicts

- 20 stable + 20 switch runs (s120-139); policy table (5 candidates ×
  switch-HR, stable-rate, score, scorable fraction, late-window cross-check);
  apply selection rule + margin guard; freeze or INCONCLUSIVE.
- Bars: B-W0 (twins/canned/invariants/hashes), B-REPORT (all 5 + cross-check
  + step-by-step selection recomputable), B-FREEZE (policy id + every
  constant + T_cal derivation + graft contract + examHash + driverHash).
- NON-bars: no quorum, no VALIDATED claim, no 6th candidate, no post-freeze
  tweak (= new version + new battery).
- Next: COMPLETE → R1-VALIDATION prereg (s160+, frozen hash, quorum +
  exposure-normalized FA + dose + direction + surface/sham proposals).
  INCONCLUSIVE → recommend retire, hold F3, redirect needs owner order.
