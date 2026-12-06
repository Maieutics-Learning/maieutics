# A5 prereg v1.1 — LICENSED to run (pre-review single CHALLENGE → CONFIRM-as-patched; owner "do all of these" 2026-12-06)

License: owner order 2026-12-06 ("do all of these", item 1). Execution = local worker analysis on filed ledgers only (read-only); no Kaggle fire, no new substrate data. Pre-review single + countersign still required (this file), then run.

## Objective
Close A4's deferred methodology loop (post-reviewer: "no synthetic ground-truth run proving Stage-3 finds signal when signal exists") and validate the analysis port before trusting any re-scoring.

## Inputs (read-only)
`src/evidence/alien/a4-v11-results.json` (filed e5_exams: 48 exams, evvec 12 each; filed a4_conformal: qhat 148.79, coverage 4/24, size 0.417) + A4 kernel Stage-3 block as the port spec.

## Procedure
1. Reproduction gate (port-FIDELITY, not validity — proves the transcription matches the kernel rule; validity rests on arms 2+; MUST pass exactly or STOP, no further numbers trusted): reimplement Stage-3 in JS — cal = chess-fam (es 616–627) + wiki (12), test = chess-late (es 628–639) + clean (12); nonconformity s = −(max evidence among true-kind roster ids); qhat = ceil((n+1)(1−α))/n quantile at α=0.25; sets = kinds with support ≥ −qhat. Reproduce filed coverage 4/24, mean size 0.417, empty 19/24, multi 5/24 EXACTLY.
2. Synthetic-positive (realistic separation, NOT cartoonish): EASY arm — true-kind support ~ N(−100, 20), others ~ N(−160, 25) (≈2σ gaps at real evidence scale); 24 cal + 24 test. Bar: coverage ≥ 0.75 with mean size ≤ 2.0. HARD diagnostic arm (sensitivity probe, filed either way, no bar) — true-kind ~ N(−140, 20) vs same background (≈1σ, real-like overlap): measures where the procedure degrades, not pass/fail. Noise arm (matched background: all 12 from N(−160, 25), no planted kind): expect near chance; proves the procedure doesn't invent signal on THIS background.
2b. α-sweep (filed, no bar): rerun EASY at α ∈ {0.1, 0.25, 0.4} — sensitivity curve for the n=24 quantile, owned thin.
3. Skeleton edge-(1) re-score (MontyGraph coverage, exploratory, pre-registered either way): chain graph on roster id order (e600–…–e605, e700–…–e705 = training adjacency skeleton); test-exam sets = kinds within graph distance ≤ 1 of the top-evidence hypothesis. File coverage/size/empty/multi either way (expected: same flatness — filed as null if so).
3b. Roster-permutation baseline (reviewer's control): shuffle id→kind map (seed 20261206), same qhat rule on real evvec — chance baseline for any skeleton claim.

## Bars
PASS = reproduction exact + EASY bar met (coverage ≥ 0.75, size ≤ 2.0) + noise near chance + HARD/α-sweep/skeleton/perm numbers filed either way. No substrate claim of any kind follows (procedure validation only). Any reproduction mismatch = STOP + file the diff, no synthetic claims.

## Firewall / cost
Read-only on filed ledgers; zero Kaggle; zero quota; deterministic seeds (20261206). Claim ceiling: code-correctness demonstration.
