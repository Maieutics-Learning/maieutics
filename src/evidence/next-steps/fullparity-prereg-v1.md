# Full-parity repo-lane prereg v1.0 — LICENSED (user order 2026-12-07 "Licensing all of this")

Why: smoke v12 (149989227, 8/8) proved the repo lane (raw-github 704144B zip → 582 entries → import → ctor → 1 train + 1 infer dense-obs) is import-runnable, but explicitly did NOT prove numerical parity: smoke used dense obs (450 dots) while filed science kernels use sparse nullBright (~111 dots), and ran 1 synthetic trial, not a filed arm. The overlay lane is only trustworthy for science reruns if a filed arm reproduces bit-exact through the repo copy. This prereg authorizes exactly one such rerun.

## Design (one variable: Monty source only)
- Target: CT Arm A (clean-teaching v1.1, kernel 149940502). Filed baseline (src/evidence/next-steps/ct-v11-results.json): roster 24 (chess-e600..605 + clean-e1000..1011 + wiki-e700..705), has_clean True, qhat 148.78789040674286, coverage 0.2083, clean_cov 1/12, chess_cov 4/12, mean_size 0.625, clean_sup_mean -241.92 (Arm A), dist q25/50/75 [1150.98, 1177.86, 1207.29], base 57/59 (2 known p0_wilson/newcombe cosmetics).
- Surgery on src/tools/kernels/kaggle-clean-teaching-v11.py: REPLACE ONLY the clone/checkout block (git clone upstream tag v0.58.0) with the smoke-v12 repo-lane block (fetch https://raw.githubusercontent.com/Maieutics-Learning/maieutics/main/monty-maieutics/tbp-monty-v0580-src.zip → unzip → pkgdir → --no-deps -e install). Keep: embedded P0 kill-switch artifact (hash-verified), embedded compact datasets (same base64 PGN/RD/WIKI + same fresh-clean seed 20261207 es1000 Arm A set), same LM ctor/tolerances/weights/graph-size/seeds, same sparse nullBright mapping, same E0/learn/infer/controls pipeline, same 48 E5 exams + Stage-3 recalibration. One variable by construction; any other diff = process violation.
- Fail-closed: zip bytes != 704144 or entries != 582 or pkgdir missing → ERROR (not fallback-to-clone; clone fallback would confound the lane comparison). Kill-switch P0 hash mismatch → refuse run.
- Verdict rule (eval-harness capability eval, all must hold for PASS):
  1. roster set equality (24 ids incl. clean-e1000..1011) AND has_clean True;
  2. qhat absolute diff < 1e-9 vs 148.78789040674286;
  3. coverage equality (0.2083), clean_cov 1/12, chess_cov 4/12, mean_size 0.625;
  4. clean_sup_mean absolute diff < 1e-6 vs -241.92; dist quantiles within 1e-6 relative;
  5. base checks 57/59 with the SAME 2 cosmetic fails (no new fails, no fixed fails).
- Any mismatch = FILED as divergence with exact diff (which field, expected vs observed, first divergent trial id). No silent patch, no re-tuning, no threshold shopping. DIVERGE verdict still closes the run (negative result with equal prominence).

## Doubt instruments (standing, all three required)
- Agent expectation (numeric, scored at verdict): parity holds 0.85 — trimmed zip keeps src/ + packaging intact (smoke v12 imported + ctor + train/infer clean), CT data/ctor/seeds are embedded (not fetched), same tag v0.58.0. Author track: 5/5 lane predictions right this wave (egress-filter call, v11 403, v12 8/8, XF null-vacuous, SC richness).
- Pre-mortem (strongest objection + most likely failure): strongest — trimmed copy silently drops a data/table the sparse path needs (benchmarks/ only excluded by recipe, but an unlisted resource could shift dots 111→other); most likely — transient raw-github fetch flake or pip variant (torch-scatter wheel) shifts numerics at 1e-7, failing the 1e-9 bar on qhat while science still matches (over-strict bar, not a code fork).
- Nearest-failure citation: smoke v11 0/4 FETCH-BLOCKED (Kaggle 403 on uploads.dev, browser 200) — same class (lane, not science). Mitigation here: repo lane already proven live in v12 8/8; fail-closed on bytes/entries (no silent fallback); file divergence, don't patch.

## Firewall / bars / cost
- No ctor/seed/pipeline/data changes; no decider changes; traces + tables only. Bar: filed results+note either way (PASS or DIVERGE). Cost: 1 CPU kernel, timeout 7200, enableInternet true (fetch lane needs it). Claim ceiling: integration parity probe (runnable + numeric), no science claim, no pipeline/extraction claim.
- Version-bound: this license binds v1.0 + CT baseline ct-v11-results.json + zip commit e7153cf6. New code/data/zip = new prereg version + new order. Blocked-list (sensor/decider/Phase 7) untouched.

Execution LICENSED by user order 2026-12-07. Fresh-eyes pre-review OWED (filed with license, review before or after fire per prior wave pattern; post-review + countersign owed at close).
