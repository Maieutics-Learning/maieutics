# U71 freeze prereg PROPOSAL v1.0 (NOT licensed — needs battery + re-close + fresh countersign)

Status: FROZEN v1.0 for battery. No driver edit, no compute until battery CLOSED + fresh countersign on this exact version. Freeze computes NO neural weights.

## 1. Objective
Lock neural bars + power + seeds + verdict language for all U71-1 arms (N/M/F) from the U71-0 corrected oracle table. No training here.

## 2. Frozen base
Codebase at U71-0 PASS. Files under change (only these): `src/evidence/u71/u71-task-spec.md` (frozen, read-only ref) + new `u71-freeze.json` (bars/power/seeds) + freeze gate driver (`u71-freeze-check.js`, grep + arithmetic only, no training). No LR/scale/recurrence/loss change.

## 3. Proposed bars (locked, absolute, oracle-grounded)
- TRAIN (per arm, TRUE-metric where applicable, U71 archives seeds 0..19):
  - ctxAcc >=0.85 (oracle 0.9445, headroom 0.09; U70 precedent 0.85 retained)
  - detached probe >=0.70 (F14 precedent; oracle has no probe — probe is neural-only, bar unchanged to preserve comparability)
  - TRUE/use-gap >=0.05 (F14 precedent; U71 oracle act-gap +0.2263 shows headroom exists)
  - valid ECE <=0.12 (U70 G1 precedent; oracle 0.0288, neural F12 0.246 — bar is lenient ceiling, not tuning)
  - detDelay med <=4 (oracle med 3; U70 G1 med<=4 retained; censored <=10% descriptive)
  - FA/100 <=2.0 grace-10 locked (oracle 0.6; report g5/g15 sensitivity, no gate on them)
- HELDOUT: same triple (probe>=0.70 + gap>=0.05 + ctx>=0.85) on held mapping s+20 (F13 precedent, seeds 20..39 need fresh archives via same canonical gen, new bases — NOT invented conditions, same law). Ceiling-shift qualifier reused (|held-oracle-ctx − train-oracle-ctx|>0.05 appends distribution-shift, bars stand).
- Power: N=20 seeds 0..19 per arm (same seeds all arms, paired descriptives allowed, verdicts absolute-only). 20 gives CI width ~±0.09 on probe (F14 dProbe CI precedent) — adequate to separate 0.62 vs 0.72.
- Calibration: F12 v1.1 verbatim (10 bins, ECE sum, MCE max, calBins+calTrace, bins-sum-T, trace-length-T, 1e-4, fixed-0.95 forbidden).

## 4. Unit tests (pre-freeze HALT gate)
- F0a oracle-reuse: freeze reads `d-u71-0-oracle.json` pooled values exactly (0.9445/0.0288/3/0.6/+0.2263); mismatch = HALT.
- F0b bar-derivation: each bar cites oracle headroom or U70 precedent above (no invented tightening); untethered bar = HALT.
- F0c seed/power: N=20, seeds 0..19 locked, held s+20 mapping locked, archive-hash equality required (same as T0d).
- F0d retention: freeze ledger carries calBins+calTrace schema check (bins-sum-T, trace-length-T).

## 5. Gates
- F0-HALT (only gate): ALL F0a–F0d pass + `u71-freeze.json` filed + spec ref filed. Any fail = HALT, no U71-1 training.
- No TRAIN/GENERALIZES verdicts here (no neural arms run).

## 6. Firewall
- No training, no gradients, no weight updates. No bar moves post-freeze without new prereg version + re-battery. Everything filed (freeze json + check log + hashes).

## 7. Verdicts
- FREEZE-PASS: F0 holds. Licenses U71-1N/M/F training under these bars, nothing else.
- FREEZE-HALT: any F0 fail. Names test + artifact; no U71-1 spend.

Next (each own prereg + battery + countersign; nothing licensed): U71-1N/M/F → conditional full-Monty U71-2M-FULL (only if all three fail per §7 language) → U71-2 interventions. NO compute until countersign on exact frozen version.
