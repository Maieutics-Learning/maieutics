# Stage 1.5 v0.4A Stage-A closeout — STOP (potency gate) (2026-12-17)

**Verdict: STOP per v0.4A §5.3 — no confirmatory draft under v0.4A, nothing fired.** The R1 correspondence rig passed calibration easily; the nav>nb contrast did not reach the preregistered 34/40 potency bar under any eligible config. v0.3's VALIDITY FAIL (`c308fda1`) stands; Stage 1 PASS (v4.0) unchanged; no Stage 2 license.

## Fire record

- Owner approval 2026-12-17 ("approved") of the diagnosis-memo recommendations; defaults recorded in `stage1.5-mini-prereg-v0.4A-DRAFT.md` (R1 rig, confirmatory n=20, H2 report-only).
- Selection rule filed **before** the sweep (`stage1.5-mini-prereg-v0.4A-DRAFT.md` §5): grid B0/B1/B2 × P0/P1, seeds 601–640, eligibility = 0 degenerate seeds, score = min(winsNN, winsRig), STOP if best <34/40 on either.
- Driver `stage1.5-v04-calibration-sweep.js` (17829 chars): parse-check PASS (AsyncFunction constructed only, body not executed), then two full runs bit-identical: canonical hash `d8d059b2`, ledger 104839 bytes (`stage1.5-v04-calibration-sweep.json`), walls 786ms / 833ms.

## Results (40 calibration seeds 601–640)

| Config | winsNN | mean dNN | dzNN | winsRig (R1) | Degenerate NN/rig | Arm accuracy means nav/nb/rand |
|---|---|---|---|---|---|---|
| B0P0 (v0.3 instrument) | 25/40 | +0.04375 | 0.348 | 40/40 | 0/0 | .9099/.8661/.8429 |
| B0P1 | — ineligible — | | | | 14/14 | |
| B1P0 (visited-only) | **27/40** | **+0.08367** | **0.598** | 40/40 | 0/0 | .8930/.8093/.7678 |
| B1P1 | — ineligible — | | | | 14/14 | |
| B2P0 (consensus) | 25/40 | +0.05800 | 0.360 | 40/40 | 0/0 | .8479/.7899/.7614 |
| B2P1 | — ineligible — | | | | 14/14 | |

Selected by the frozen rule: B1P0 (score min(27,40)=27). Potency gate requires ≥34/40 → **STOP**.

## What was learned

1. **Rig fix works.** R1 correspondence rig: 40/40 wins on every P0 config (mean real−permuted diff +0.23 to +0.30). The instrument demonstrably detects known evidence-correspondence destruction — the v0.3 rig failure mode is closed by design, subject to confirmatory replication on fresh seeds.
2. **Visited-only builder (B1) roughly doubles the nav>nb effect** (mean diff .0438→.0837, dz .348→.598, median diff .0479→.1026) while lowering all arms' absolute accuracy. Frontier leaves in the spectral embedding were masking the exploration-quality signal. But 27/40 wins is still well short of 34/40, and as the max of 6 configs it carries winner's-curse inflation — B1's true win rate is likely below 67.5%.
3. **Common-support probing P1 as defined is infeasible:** intersection frontier F\* averages 1.1 rooms (13/40 seeds have zero common pairs), so 14/40 seeds are degenerate under every builder. Pairwise-common (nav∩nb) or union-based probe sets would be different configs requiring a v0.4B amendment.

## Options (each needs a v0.4B amendment filed before any run + fresh owner order)

- **(i) One more calibration round (recommended):** fresh block 701–740; configs = B1P0 (validation of the B1 signal), B1P0+support-conditioning (frontier rooms with ≥2 observed doors), B1 at T=96, pairwise-common probing. Same 34/40 gate. If it STOPs again, park the 1.5 line.
- **(ii) Park:** accept STOP; Stage 1.5 closes as v0.3 VALIDITY FAIL + Stage-A STOP. Nothing further licensed.
- **(iii) Recalibrated confirmatory bar:** v0.4 draft with B1P0 and a proportion bar set from Stage-A rates (e.g. ≥65% wins at n=40 with Monte-Carlo perm p<.001). This is a bars change justified pre-confirmation by calibration — legitimate only if declared as such, and weaker than (i) because of winner's curse on B1's 27/40. Not recommended without first validating B1 on a fresh calibration block.

Nothing pushed. No confirmatory seeds (1001–1020) were touched.
