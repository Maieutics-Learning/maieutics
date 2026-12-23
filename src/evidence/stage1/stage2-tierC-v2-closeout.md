# Stage 2 Tier C v2.0 — calibration closeout (FIRED 2026-12-22) => PASS

**Verdict: PASS (calibration).** Countersign: draft v2.0 SHA-256 `c608dbe8885339293a4a048ebfb39eaa19d5ad201728b85353c73892106a94dc`, driver `d51aa552…` (see `stage2-tierC-v2-countersign.md`). Fired on separate owner order ("go for it"); runs ×2 **bit-identical** (walls 266/255 ms), canonical hash **`34d710e7`**, source `abde4681`, graphAdj `068a7f88`. Ledger: `stage2-tierC-v2-calibration.json`. Seeds 54001–54040 now spent. Confirmatory draft filed same day (seeds 55001–55020 reserved unscored, see `stage2-tierC-v2-confirmatory-prereg-DRAFT.md`).

## Numbers (n=40)

| Arm | Correct |
|---|---|
| FULL-C | **38** |
| TIERB (paired control) | 31 |
| TIERA | 29 |
| EF | 27 |
| INCORRECT | 24 |
| NONE | 24 |
| PARTIAL | 14 |

Eligible **38/40** (NOISE 14/14, CHANGE 13/13, WRONG 11/13; ineligible 54018/54036 WRONG profile-unmet zero-misPrimary). FULL-C correct on **38/38 eligible** (NOISE 14/14, CHANGE+WRONG 24/24). Rescues vs TIERB **7** (trap-chosen NOISE 7/14), losses 0, diff +7, sign-flip descriptive p=0.015625. Rig (shuffled-labels FULL-C) 24/40 ≤29. Route FULL-C 38/38 eligible (reported only).

## Gates (conjunctive)

| Gate | Result |
|---|---|
| FULL-C ≥37/40 | PASS (38) |
| NOISE ≥12/14 | PASS (14) |
| CHANGE+WRONG ≥22/26 | PASS (24) |
| FULL-C ≥ TIERB+2 | PASS (+7) |
| FULL-C ≥ EF+4 | PASS (38 vs 27) |
| FULL-C ≥ INCORRECT+4 | PASS (38 vs 24) |
| Rig ≤29 | PASS (24) |

**PASS = true.**

## Reading (fenced)

- The WRONG ladder-exhaust fix worked as diagnosed: WRONG eligibility 11/13 on the claim block (v1.3: 7/13); both residual ineligibles are zero-misPrimary supply cases, fenced by design.
- FULL-C decide rule perfect on eligible episodes across both Tier C calibration blocks (v1.3 34/34 + v2.0 38/38 = 72/72), and on all scan blocks. The +7 margin is picker-conditioned exactly as fenced (trap-presented NOISE episodes; unconditioned prevalence 0/14 scan R1 quoted wherever margin quoted). No unconditioned-superiority claim.
- Supply pooled across Tier C blocks: trap-within30 ≈32% of NOISE seeds, zero-misPrimary ≈13% of WRONG seeds; block variance remains the binding risk for any small confirmatory subset (Tier B conf STOP precedent) — conf draft sizes its mechanism-cell gate from these rates.
- Standing records untouched: Tier B calibration PASS (`3cc6b791`) + conf STOP (`8b006aed`); Tier A v2 PASSes; Tier C v1.3 STOP (`d163bfe3`) stands as the v1.3 verdict. Stage 1.5 PASS (`3068a86d`), Stage 1 PASS (`ed548662`).

NEXT: confirmatory draft (filed) → battery → driver conf mode + parse → scan? (conf chain per draft) → countersign → FIRE on 55001–55020, each step on its own owner word where required.
