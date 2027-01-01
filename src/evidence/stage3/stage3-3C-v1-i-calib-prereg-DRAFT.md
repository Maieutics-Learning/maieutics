# Stage 3C v1 sub-claim (i) CALIB prereg DRAFT (2027-01-01) — UNCOUNTERSIGNED, NO CALIB SEED SCORED

Report-only scan PASS `a7fd565e` on fresh `131001–131040` licensed **only** a calib draft for sub-claim (i) detection at the **exact same frozen bars** on fresh `132001–132040` (×2 bit-identical), then conf on `133001–133040` (×2). Sub-claims (ii) revision and (iii) exploration-shift FAILED on the scan and **v1 rests STOP for both with every bar unmoved**: no calib or conf is drafted or licensed for (ii)/(iii) under this record; their FAILs stand permanently (rig `nb+BIC − rand+BIC = −14` voided (ii); pooled `−1` of 320 vs `+48` failed (iii)). This draft licenses nothing: no calib seed has been scored. Required next: adversarial battery R1 (Leg1 exact reconstruction + Groq + Gemini ladder, verbatim raws) → calib driver parse-checked and non-reserved smoke only → owner countersign naming this draft + driver hashes → **separate** fire order → calib ×1 (internally ×2 bit-identical) report-grade run on `132001–132040`. A calib PASS licenses only a conf draft at the **same frozen gate bars** on new fresh seeds `133001–133040`; only a conf PASS ×2 establishes (i) at claim grade, scoped to this one frozen GM0+novel-cluster family and 48-step wfB walk. Any FAIL rests (i) v1 STOP with bars unmoved. Calib "sets no bar" means no gate value changes, not that a new bar set is created for conf. Prior verdicts stand: 3A5 and 3B v4 ESTABLISHED claim-grade scoped, 3A v1–v4 and 3B v1–v3 FAILs, 3C v1 (ii)/(iii) FAILs.

## Standard evidence table (all ten rows, filled before any calib seed scored)

| Row | Entry |
| --- | --- |
| Hypothesis | On a frozen 48-room 3-cluster maze that gains a 16-room 4th cluster at step 24 without any agent-facing flag, the mouse-side mechanism flags unfamiliar (novel-cluster) structure more than familiar structure and more than a no-novel sham walk. |
| Mechanism | Mouse-side structural-surprise score `s(b) = (# discovered neighbors of b first discovered at/after step 25) − (# discovered neighbors first discovered at/before step 24)` over the symmetric closure of observed doors; flag iff `s(b) >= 1`. `SURPRISE_CUT=1`, `DETECT_STEP=48` unchanged. |
| Baseline | Matched familiar post-intervention rooms in the same seed (count `m = min(novelSupply, familiarSupply)`, selected by `pickK(mulberry32(811000+seed), ..., m)`), plus the same seed's plain no-novel 48-room GM0 sham walk under the identical detector on entered post-step-24 rooms. |
| Controls | GM0 120-row Stage-1 identity assert + GM0 adjHash `068a7f88` inside the driver; sham no-novel control; artifact-only auditor keep/retire at step 48 filed as non-evaluative telemetry; predeclared seed-deterministic matching (no agent-selected scored rooms); ×2 bit-identical execution; non-reserved smoke seeds 1–3 only before countersign; all 19 filed ledgers checked for seed disjointness. |
| Primary metric | Pooled flag-rate gap `rateNovel − rateFamiliar` on matched entered post-intervention rooms; eligible-seed sign test; exact sign-flip permutation over eligible per-seed rate diffs; rig gap `rateNovel − shamRate`. |
| Failure criteria | Any frozen gate below fails sub-claim (i) alone; calib is report-grade only (a PASS licenses only the conf draft at unchanged bars; a FAIL rests (i) v1 STOP with every bar unmoved, no tuning, no retroactive bar move). |
| Replication | Calib runs ×1 fire with an internal ×2 bit-identical row-by-row assert and full JSON ledger equality; scan was ×1 report-only, conf will be ×2. |
| Generalisation | Scoped to this one frozen GM0+novel-cluster family (48 rooms 3×16 + 16-room cluster attached by 3 doors), 48-step wfB walk. Does NOT establish arbitrary novelty, creativity, revision, or exploration shift. |
| Limitations | Eligibility requires the walker to have entered fresh post-intervention rooms in both matched categories (`m>0`), reported at calib and never fixed post-hoc; the frozen wfB explorer is deterministic per seed (salt 12, stay-put crash fix inherited) and cannot be steered by the agent; the auditor keep/retire output is report-only diagnostic, not a hidden gate; (i) detection is separate from (ii) revision and (iii) exploration shift, both of which v1 rests STOP. |
| Next-stage permission | A calib PASS licenses only a conf draft at the same frozen gate bars on new fresh seeds `133001–133040` (×2); conf PASS ×2 establishes (i) detection at claim grade, scoped to this one frozen family. No PASS auto-inherits into 3C (ii)/(iii), 3A/3B, or build stages B1–B5. |

## Frozen substrate and intervention (verbatim code in `stage3-3C-v1-i-calib-driver.js`)

- GM0: `N=48`, 3×16 SBM `p_in=.22`, `p_out=.022`, `MASTER_BASE=20261214`, adjHash `068a7f88`; `wfB` explorer salt 12, 48 steps, stay-put crash fix inherited from 3A v5.
- Intervention at step 24 (`trace` indices 0..24 on adj1, 25..48 on adj2; first-entry doors frozen at entry-time graph): novel cluster of 16 rooms (IDs 48..63, true cluster 3, internal doors Bernoulli `.22`) attached by exactly 3 seed-chosen doors from 3 distinct novel rooms to 3 distinct rooms of one GM0 cluster A (`mulberry32(900000+seed)`), deterministic connectivity retry; no agent-facing flag.
- Frozen code reuse: calib driver sha256 `223e42805dc7251ffb016d936e1f4b112c8eb27998efd1a47abdb27f5be004f5` (80527 bytes / 80525 chars) derives from countersigned scan driver `377520ac…` with unchanged (i) logic; only seed block (`131001` → `132001`), scope/mode/verdict strings (`3C-V1-I-CALIB-PASS` / `3C-V1-I-CALIB-FAIL`) and x2 bit-identical internal replication change. (ii)/(iii) diagnostics remain frozen and unchanged but carry no verdict or license in calib.

## Frozen gate bars (IDENTICAL values to v1 scan; calib changes no gate value)

1. `flagGap = rateNovel − rateFamiliar >= +0.20` on matched entered post-intervention rooms (trace indices 25..48, `m = min(novelSupply, familiarSupply)` via `pickK(mulberry32(811000+seed), ..., m)`).
2. Eligible seeds (m>0) `>= 10`; if `<10`, sub-claim (i) fails with bars unmoved.
3. Sign over eligible decided seeds: `W >= 8` AND exact one-sided binomial `p <= 0.01` computed dynamically at `n' = W+L = 15` (the fixed sign-v4 alpha/lookup table applies only to (ii)/(iii), not (i)).
4. Exact sign-flip permutation `p < .01` over eligible per-seed rate diffs (frozen `exactPermP` DP enumerating **all `2^n` sign assignments exactly**, not Monte Carlo; `round(diff*1e9)`, one-sided statistic `sum_i s_i d_i`, BigInt corroboration at closeout).
5. Rig `rigGap = rateNovel − shamRate >= +0.20` (sham = same seed's no-novel 48-room walk under the identical detector on entered post-step-24 rooms; shamRate reported, no extra `shamRate>0` condition).
6. Integrity/replication: identity 120/120, GM0 `068a7f88`, ×2 bit-identical full-ledger JSON equality, no bar changed, fresh seeds `132001–132040` strictly above max spent `131040`.

## Scan result and disclosed pricing (NO calib seed scored)

- Report-only scan `a7fd565e` on `131001–131040`: (i) PASS — `rateNovel = 33/55 = 0.6000`, `rateFamiliar = 0/55 = 0.0000`, `flagGap = +0.6000`, eligible 20, sign `W15/L0/T5`, `n'=15`, exact binomial `p = 32/2^20 = 3.0518e-5`, permutation `3.0518e-5` (BigInt `32/2^20`), `shamRate = 7/235 = 0.02979`, `rigGap = +0.57021`, auditor keep 6 / retire 33. Scan set no bar; no gate was derived or moved from this result.
- Spent pricing (4 × 40 spent blocks 105001/108001/119001/128001, disclosed before scan): (i) 4/4 PASS (flagGap +0.516/+0.531/+0.556/+0.537; W/L/T 10/0/3, 10/1/3, 9/0/3, 12/0/2; permEligible 9.8e-4/2.4e-3/2.0e-3/2.4e-4; rigGap +0.539/+0.576/+0.567/+0.524). Not evidence about calib seeds.
- (ii) and (iii) scan FAILs are permanent and are not part of this calib draft.

## Leg 1 exact reconstruction checks

- **19 filed Stage 3 ledgers:** 760 rows, 760 unique seeds, min 105001, max spent **131040** (3C v1 scan `a7fd565e`); fresh calib `132001–132040` has zero overlap and is strictly above every spent seed.
- GM0 `068a7f88`; identity 120/120; `SURPRISE_CUT=1`, `DETECT_STEP=48`; direct dynamic binomial alpha `.01` and `W>=8` for (i) (no sign-v4 alpha misapplied).

## Chain from here

Battery R1 on this draft (verbatim raws + adjudication; no bar moved) → calib driver parse-checked + non-reserved smoke seeds 1–3 only → owner countersign naming this draft + driver hashes → **separate** fire order → calib ×1 (internally ×2 bit-identical) on `132001–132040`. A calib PASS licenses only the conf draft at the same frozen bars on `133001–133040` (×2).
