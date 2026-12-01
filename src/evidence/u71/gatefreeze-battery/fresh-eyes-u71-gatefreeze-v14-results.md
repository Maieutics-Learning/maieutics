# Fresh-eyes U71 gate-freeze v1.4 battery — 10+4+2 (CLOSED STANDS)

Premise: src/evidence/u71/premise-u71-gatefreeze-v1.4.md
Proposal: src/evidence/u71/u71-gatefreeze-prereg-proposal-v1.4.md
Date: 2026-11-30
Reviewers: stateless root.generateText, sealed, parallel per wave.
Raw replies saved tmp: scratch/logs/v14-battery-barrage.json, v14-battery-reclose.json, v14-battery-confirm.json.

## Barrage 10 (all STANDS, 0 adoptions)

### B1 honesty: invented rows
1. Verdict: STANDS.
2. Falsifier: Cross-reference the 100ep detailed sample (1.88GB) against the freeze JSON aggregate distribution. If num_steps sum deviates from exactly 2900, or any episode episode_steps (e.g. ep0=335) misaligns with raw v1.3 artifact, flag invented rows and HALT.

### B2 inputs receipt completeness
1. Verdict: STANDS.
2. Falsifier: Discrepancy between detailed sample total row count (1.88GB) and sum of episode_steps (2900) across 100 episodes. Aggregate exceeding sum = hallucinated rows, HALT.

### B3 no-interference / grep proof
1. Verdict: STANDS. Read-only baseline prevents target-drift without state mutation.
2. Falsifier: sample-head schema counts vs full 50MB-chunk scan totals mismatch = synthetic/corrupted, HALT via T34b. Rounding rotMean 5.686673 = VOID via T34c.

### B4 completeness threshold rows>=1000
1. Verdict: STANDS.
2. Falsifier: episode_steps sum (2900) vs detailed per-step cumulative mismatch; freeze reporting >=1000 but not matching v1.3 sum = invented/truncated, T34b HALT.

### B5 Wilson CI correctness
1. Verdict: STANDS.
2. Falsifier: Distributional hallucination — margin histogram / availability rate not reproducible by raw byte-scan of foundBase CSVs, or rows <1000; Wilson CIs inconsistent with actual n = fraudulent.

### B6 determinism rerun
1. Verdict: STANDS.
2. Falsifier: Bit-level divergence in determinism rerun hash. Different SHA-256 on second offline pass (even one float rounding / row-order shift) = volatile, VOID.

### B7 margin histogram FEEL vs ASK
1. VERDICT: STANDS.
2. FALSIFIER: per-step row count (>=1000) vs episode_steps sum (2900) mismatch = invented/corrupted, T34b HALT.

### B8 availability rate definition
1. VERDICT: STANDS.
2. FALSIFIER: Availability (detailed episodes / 100) vs num_steps sum (2900) and stepsMean (29.0): 100 count with deviant sum = fabrication. Sample-head vs freeze totals mismatch = HALT via T34b.

### B9 VOID vs FAIL handling
1. Verdict: STANDS.
2. Falsifier: 50MB-chunk scan total vs episode_steps aggregate (2900) mismatch = invented/truncated, HALT.

### B10 firewall / prior verdicts immutability
1. Verdict: STANDS. Read-only firewall, freeze decoupled from port, T34a-d binary pass/fail prevents approximate freezes.
2. Falsifier: sample-head 1MB vs 50MB-chunk scan row-count mismatch by even one integer = altered/invented dataset, VOID.

## Re-close 4 (all STANDS, 0 adoptions; red-team BARREN)

### R1 MATH auditor
1. VERDICT: STANDS.
2. MATH: sum steps 2900/100=29.0 consistent; rotMean 5.686673 exact; rows>=1000 low-bar valid for ~2900 expected; Wilson appropriate at n=100; 50/50 + hash ca3dcbc7 static anchors.
3. Falsifier: Row-Count Paradox — 38-col CSV 100 episodes but detailed scan <2900 rows (or >=1000 but != sum episode_steps) = synthesized, uninterpretable.

### R2 IMPLEMENTATION auditor
1. Verdict: STANDS. Offline-only, T34a-d verifiable via checksums/row-counts/grep; firewall as input-to-JSON pipeline, no external APIs.
2. Falsifier: sample-head vs full-scan mismatch (fewer than 1000 rows) = invented rows; total_rows <1000 triggers T34d VOID.

### R3 ALTERNATIVE-EXPLANATION
1. Verdict: STANDS.
2. Rival: Aggregate-Only Freeze from 100-row eval CSV only (same means, no per-step distributions/margins).
3. Killer test: freeze JSON row count vs 50MB-chunk scan — 100 points only (not >1000) falsifies detailed claim.
4. Coverage: blocked by T34d (>=1000) + T34b.
5. Falsifier: any frozen row unmappable to timestamped v1.3 entry = invented.

### R4 RED-TEAM kill-shot
Verdict: STANDS (BARREN — no adoptable finding).
Falsifier: sample-head vs per-step extracted rows deviation (>=1000 threshold or 100-episode mapping) = corruption/invented tails.
Logic: read-only deterministic, only failure mode is receipt-vs-artifact mismatch; any delta voids Wilson/margins.

## Confirm 2 (both STANDS)

### C1 sealed confirm gates sufficiency
Verdict: STANDS. T34a-d + Wilson + offline firewall + bit-identical determinism suffice for reference freeze. No gates missing for non-motor/non-weight op.
Falsifier: sample-head vs freeze JSON aggregate mismatch = invented/interpolated rows.

### C2 sealed confirm scope
1. Verdict: STANDS.
2. Falsifier: 50MB-chunk scan total vs freeze rows_processed mismatch (sum != total) = partial/invented subset, uninterpretable.
Confirmation: Porting EXCLUDED + honesty-HALT + VOID handling isolate to read-only audit. No scope leak; steering OUT.

## Adjudication (agent, 2026-11-30)
- Barrage 10/10 STANDS: all falsifiers already covered by T34a-d. REJECT as new patches (covered), ACCEPT as execution checklist.
- Re-close 4/4 STANDS: math consistent; implementation verifiable; rival aggregate-only blocked by T34d+T34b; red-team BARREN. 0 adoptions.
- Confirm 2/2 STANDS. 0 adoptions.
- Battery score: 16/16 STANDS, 0 adoptions across 3 waves. Verdict: CLOSED STANDS v1.4 (no patch). Next: countersign exact v1.4 under up-to-porting pre-countersign, then offline freeze.
- Limitations: one-provider correlated errors (same model family); reviewers cannot run code — code-checks owed at freeze execution (grep + hash + row-count recompute).
