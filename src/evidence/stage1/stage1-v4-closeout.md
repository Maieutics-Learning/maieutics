# Stage 1 v4.0 discovery wave closeout — VERDICT: PASS (Stage 1 PASS, v4.0 discovery track)

Ledger: `stage1-wave1-v4.json`; driver `stage1-driver-v4.0.js` (frozen);
prereg `stage1-mini-prereg-v4-DRAFT.md`; countersign+fire
`stage1-v4-countersign.md`; calibration
`stage1-v4-detector-calibration.json`; battery
`stage1-v4-battery-raw.md` + `stage1-v4-battery-adjudication.md`
(Gemini leg still owed, quota — disclosed pre-fire, owner ordered run).
Two runs bit-identical (canonical hash `ed548662`; walls 1976/1915ms;
filed ledger = run 2). Self-asserts passed: adjHash `068a7f88`,
full-graph D2 spectral ARI 0.936809, coverage means = v1.2.4 exactly.
Single named repair vs v3.0: detector k-means multi-restart (D2);
all bars/graph/seeds/T* unchanged. Bar did NOT move (sign >=16/20).

## Gated bars at T* = 48 moves — ALL PASS
- b1 coverage perm p = 9.5367431640625e-07 PASS; signs nav>nb 20/20,
  nav>rand 20/20 PASS.
- b2 discovery (ARI_all48) perm p = 0.00000286102294921875 PASS
  (obsMean diff 0.2816235; 3/1048576 flips >= observed);
  sign discNavGtNb = 19/20 PASS (>=16). Only losing seed: 17
  (disc .400567 vs nb .52419).
- b3 seed-7 rerun bit-identical (trace hashes + gated metrics) PASS.
- Rig: disc nb>rand 17/20 PASS. Twin: bit-identical means/signs/perm
  on G' — twin PASS. No VOIDs.
- Report-only: disc nav-vs-rand perm p = 9.5367431640625e-07, 20/20.
- Means: cov nav .820833 / nb .609375 / rand .479167;
  ARI_all48 nav .658973 / nb .37735 / rand .221228;
  subsetARI (report) nav .87919 / nb .755977 / rand .624915.
- Literal verdict: PASS. Wording: **Stage 1 PASS (v4.0 discovery
  track)** — v1.2.4 ARI FAIL and v3.0 VOID (15/20) remain on record
  unreclassified; v4.0 is a new claim under a new prereg.

## What the repair did (vs v3.0, same seeds/graph/arms)
ARI_all48 nav .590221 -> .658973; subsetARI nav .77984 -> .87919
(nb subset .744495 -> .755977). Multi-restart k-means flipped the
sign count 15/20 -> 19/20: v3 losing seeds 7, 9, 10, 25 recovered
(seed 17 still lost). Consistent with the arm-blind hypothesis:
single-start k-means local optima on scattered visited sets were
suppressing nav's subset recovery; best-of-restarts removed them.
Calibration margin was small (subsets mean +.004926) but the
mechanism acted exactly where predicted (nav subsetARI).

## Multi-horizon curve (report-only)
| Horizon | ARI_all48 nav/nb/rand | disc signs | disc perm p |
|---|---|---|---|
| 12 | .064136/.038822/.028554 | 18/20 | 0.0000629425048828125 |
| 24 | .21238/.12861/.08095 | 17/20 | 0.00019359588623046875 |
| 48 (gated) | .658973/.37735/.221228 | 19/20 | 0.00000286102294921875 |
| 96 | .89411/.617799/.46499 | 20/20 | 9.5367431640625e-07 |
| 192 | .936809/.795924/.683554 | 17/20 | 0.00000762939453125 |
| 768 | .936809/.922364/.906055 | 3/20 | 0.125 |
Discovery perm passes at 12-192 and sign >=16 at every horizon
12-192 (report-only outside 48); 768 saturates as expected.
Horizon robustness is therefore NOT load-bearing for v4.0's claim.

## Scope + disposition
- Claim as scoped: on this fixed 48-node SBM bench graph, at T*=48,
  nav's gathered evidence reveals the planted partition to the
  frozen D2 spectral decoder better than nb's (decoder-side
  recovery; mouse remains tabular counts, never sees labels).
  Single graph, n=20 seeds, bench scale — as preregistered.
- Stage 1 gate: PASS (v4.0 discovery track). Stage 2 / B1 gates are
  NOT auto-opened: each later stage still needs its own mini-prereg
  + countersign + fire order, and blocked items (no live decider,
  no sensor-to-rule loop, no memory/policy/budget writes) unchanged.
- NeoRL/internal-discovery claim remains parked (separate track).
- Gemini battery leg remains owed (quota, 2026-12-17).
