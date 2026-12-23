# Stage 2 Tier C baseline — calibration closeout (FIRED 2026-12-21) => STOP

**Verdict: STOP (calibration FAIL, bars frozen, no post-hoc move).** Countersign: draft v1.3 SHA-256 `ab21e37bfdd7fdf18f95a4d656f42d0029323ff8c8f553ca74abfdf3d3e96ed3`, driver `6db88ff9…` (see `stage2-tierC-countersign.md`). Fired on separate owner FIRE order; runs ×2 **bit-identical** (walls 116/89 ms), canonical hash **`d163bfe3`**, source `abde4681`, graphAdj `068a7f88`. Ledger: `stage2-tierC-calibration.json`. Seeds 51001–51040 now SPENT. No confirmatory draft (stop rule); seeds 52001–52020 remain unscored/reserved.

## Numbers (n=40)

| Arm | Correct |
|---|---|
| FULL-C | **34** |
| TIERB (paired control) | 28 |
| TIERA | 24 |
| EF | 27 |
| INCORRECT | 22 |
| NONE | 20 |
| PARTIAL | 14 |

Eligible **34/40** (NOISE 14/14, CHANGE 13/13, WRONG **7/13**). FULL-C correct on **34/34 eligible** (NOISE 14/14, CHANGE+WRONG 20/20). Rescues FULL-C vs TIERB **6** (trap-chosen NOISE 6/14), losses 0, diff +6, sign-flip descriptive p=0.03125. Rig (shuffled-labels FULL-C) 18/40. Route FULL-C 34/34 eligible (reported only).

## Gates (conjunctive)

| Gate | Result |
|---|---|
| FULL-C ≥37/40 | **FAIL (34)** |
| NOISE ≥12/14 | PASS (14) |
| CHANGE+WRONG ≥22/26 | **FAIL (20; capped by WRONG eligibility 7/13)** |
| FULL-C ≥ TIERB+2 | PASS (+6) |
| FULL-C ≥ EF+4 | PASS (34 vs 27) |
| FULL-C ≥ INCORRECT+4 | PASS (34 vs 22) |
| Rig ≤29 | PASS (18) |

**PASS = false.** Sole cause: **WRONG eligibility collapse** — 6/13 WRONG seeds ineligible (`profile-unmet`: no misPrimary room with a known door to its plurality cluster found within the 30-draw ladder). Both scans had WRONG eligibility 12/13; the claim block drew 7/13. Seed-block variance in misPrimary-supply, the same bottleneck class as Tier B calibration (WRONG elig 10/13 there, gate still passed at exactly 37).

## Reading (fenced, no bar moves)

- The membership decide rule itself never missed: 34/34 on eligible episodes, including 6 picker-presented split-opposition trap NOISE rescues over TIERB (the v1.3 conditioned cell) and all 7 eligible WRONG.
- The failure is **episode supply, not the decide rule**: the WRONG picker condition (misPrimary room + known q-door within ladder) was unmet on 6 claim seeds. Eligibility ≥37 in scan did not transfer to this block (scan blocks both 39/40; claim block 34/40) — scan eligibility is block-variance-exposed, a lesson already priced by scan R1's trap-supply miss.
- Gate 4's +6 is picker-conditioned exactly as fenced in v1.3; no unconditioned-superiority claim is made. Unconditioned trap prevalence remains 0/14 (scan R1).
- Tier B calibration PASS (`3cc6b791`) and Tier B confirmatory STOP (`8b006aed`), Tier A v2 PASSes, Stage 1.5 PASS (`3068a86d`), Stage 1 PASS (`ed548662`) — all untouched. Nothing here rescues or rescores Tier B.

## What a retry would require (owner decision, NOT taken)

A new version on **fresh seeds** would need a pre-battery generation fix for WRONG supply (e.g. widened WRONG ladder or trap-style seeking for misPrimary rooms — each a draft amendment requiring its own battery + scan + countersign + FIRE chain), or acceptance that baseline Tier C rests here and the programme proceeds to Bigger/Harder phases on Tier B's calibration PASS. Seeds 51001–51040 are spent either way; 52001–52020 remain reserved unscored.
