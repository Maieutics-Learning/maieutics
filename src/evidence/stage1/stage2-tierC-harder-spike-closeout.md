# Tier C harder-spike — closeout + prediction scorecard (2026-12-22, REPORT-ONLY)

Run: ×2 bit-identical (walls 183/141 ms), canonical hash `a4aa805e`, ledger `stage2-tierC-harder-spike.json`, seeds 57001–57040. Battery complete (`stage2tierCspike-battery-adjudication.md`); P1 wording patched pre-run (arithmetic catch). FULL-C 39/40, TIERB 32, TIERA 28, EF 27, INCORRECT 25, rig 19, route 39/39 eligible. Eligible 39/40 (WRONG 12/13). All 7 trap NOISE chosen at cf exactly 0.50 (borderline band, as designed).

## Scorecard

| # | Prediction | Measured | Verdict |
|---|---|---|---|
| P1 | FULL-C eligible misses ≤1 | **0 misses** (39/39 eligible correct) | **HIT** |
| P2 | Eligible 36–40/40 | 39/40 | **HIT** |
| P3 | FULL-C − TIERB ≥ +4 | +7 (7 rescues, all borderline cf=0.5) | **HIT** |
| P4 | Losses = 0 | 0 | **HIT** (structural, as Leg3/Gemini noted) |
| P5 | Compound: FULL-C 100% | compound staged **0/7** seeds | **NO DATA — staging design flaw** |
| P6 | Compound: TIERA ≤50% | no compound episodes | **NO DATA** |
| P7 | EF 22–30/40 | 27/40 | **HIT** |
| P8 | Rig 16–28/40 | 19/40 | **HIT** |

**6 HIT, 0 MISS, 2 NO-DATA.**

## Compound flaw (owned)

Compound staging required a second transient door to a *different* foreign cluster than the first. Trap/borderline rooms touch ≥2 clusters (|M(u)|≥2 of 3 total), leaving exactly **one** foreign cluster — a different-cluster second door cannot exist at those rooms (only clean |M|=1 rooms admit two foreign clusters, and the picker correctly prefers traps there). Fix for any future compound: second transient door to the *same* foreign cluster (different room), or compound staged only at |M|=1 rooms. Not rerun here — predictions were preregistered for the different-cluster design; a same-cluster variant is a new prediction set.

## Calibration-of-knowledge reading

- Separability survived the borderline band: at cf exactly 0.50 (the decision boundary), FULL-C still never missed and TIERB false-alarmed on all 7 presented traps. The ceiling is structural, as suspected — difficulty at the picker level does not create decide-rule errors under current rules.
- Supply held under exhaust (39/40 eligible; borderline traps plentiful this block: 7/14 NOISE).
- Genuine uncertainty remains only where predictions were structural (P4) — the risky guesses (P2 supply, P3 margin, P7/P8 rates) all landed in range. Knowledge calibration: good, with the compound-design lesson banked for Tier D picker design.
