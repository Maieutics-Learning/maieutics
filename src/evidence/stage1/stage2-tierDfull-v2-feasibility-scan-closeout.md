# Tier D-full v2 — feasibility scan closeout (2026-12-22, REPORT-ONLY, pre-countersign)

Run: ×1 throwaway scan, seeds 66001–66040 SPENT, ledger `stage2-tierDfull-v2-feasibility-scan.json`, canonical hash `97b3ee3d`, wall 821 ms. Driver `stage2-tierDfull-v2-driver.js` (68568 chars, SHA `c76cf7d4`, parse PASS constructed-only pre-run; built from v1.0 driver + the two ordered changes only). Battery R1 complete (`stage2tierDfullv2-battery-adjudication.md`: Leg1 FAITHFUL, Leg3 PARTIAL with eligibility-budget trap priced verbatim, Groq ACCEPT; 1 wording patch). Draft UNCOUNTERSIGNED; claim 67001–67040 unscored.

## Scan criteria (predeclared) — BOTH FAIL

| Criterion | Bar | Measured | Verdict |
|---|---|---|---|
| Eligible | ≥216/240 | **213/240** (NOISE 80, CHANGE 80, WRONG 53) | FAIL (by 3) |
| FULL-MESO ≥ RESET+4 (scan) | +4 | **−9** (159 vs 168) | FAIL |

Arms: FULL-MESO 159, RESET 168, TIERD2 200, TIERB 170, EF 160, TIERA 157, INCORRECT 139, NONE 133, PARTIAL 80; rig 112; route 191/213. Investigations 75, supersedes 68. Permutation MESO−RESET descriptive p=0.049 (negative direction).

## Per-type diagnosis (eligible) vs v1.0 scan

| Type | n | v2 MESO | v1 MESO | v2 RESET | v2 TIERD2 |
|---|---|---|---|---|---|
| NOISE | 80 | **48** | 66 | 44 | 67 |
| CHANGE | 80 | 78 | 77 | 79 | 80 |
| WRONG | 53 (v1: 39) | **33 (62%)** | 18/39 (46%) | 45 | 53 |

1. **Both ordered fixes worked directionally.** Supply: WRONG eligible 39→53 (26/40 seeds now fill both WRONG slots via reuse; 1 seed fills one). Decide alignment: WRONG correct rate 46%→62% (per-ruler strict wins fire where combined mass wouldn't).
2. **Eligibility still fails — Leg3's arithmetic was exact.** 13/40 seeds have zero eligible WRONG episodes (zero mis_maj rooms in genesis candidate set — reuse cannot manufacture rooms), locking 26 slots + 1 single-slot seed = 27 ineligible vs Gate 1 budget of 24. FAIL by 3. Structural at genesis-picker level; no presentation rule within the same candidate universe fixes zero-room seeds.
3. **NOISE collapse (symmetric risk paid in full):** single-ruler strict dissent fires relabels on NOISE rooms (48/80 vs 66 v1.0, TIERD2 67). The per-ruler trigger removed the incumbent shield on both sides, as both rival legs warned pre-run.
4. **Reuse penalises persistence (new coupling fault):** a room correctly relabelled in episode k can be re-presented as WRONG (genesis profile) in episode k+j; FULL-MESO, already holding the new label, sees no dissent and PRESERVES ✗, while RESET (labels wiped) re-fires ✓. WRONG: MESO 33 vs RESET 45 — the persistence contrast is inverted by presentation design, not by policy quality. Net persistence −9 (v1: −5).

## Ruling (predeclared return path)

Both criteria fail → **draft returns to owner, bars unchanged. No tuning.** Countersign not recommended. The two v2 changes each fixed their target fault and each introduced/left a measured fault of similar size — the design is chasing its own tail at generation level: combined-mass (v1) under-fires WRONG, per-ruler (v2) over-fires NOISE; no-reuse (v1) starves supply, reuse (v2) punishes persistence. A v3 would need to break at least one of these couplings by design (candidates named for owner, none pre-claimed): majority-of-strict-wins firing (≥2 rulers strict-win — dampens single-ruler NOISE spikes while keeping per-ruler alignment); presentation WRONG slots drawn from distinct rooms with reuse only across different types (preserves supply where ≥2 rooms exist, stops same-room WRONG repeats); genesis-side candidate widening for zero-room seeds (larger distObs ladder — changes probe economy, bigger episode change). Eligibility on zero-room seeds remains structural under any of these unless the candidate universe itself widens.

Owner options: (1) D-full v3 draft with one named coupling-break (fresh seeds 69001+; 67001/68001 stay reserved for stopped v2 line); (2) park D-full line after two built-and-tested versions — machinery on record, policies rejected twice — and return to owner sequence (D0.2 ANY-ruler / scale-harden Tier C / active-probe design); (3) rescan — not recommended (eligibility shortfall is structural zero-room seeds; policy gaps −9/−41 are far outside block variance).

Bars never moved; Tier C v2.0 PASSes untouched; nothing pushed.
