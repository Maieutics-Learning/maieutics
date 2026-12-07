# Full-parity repo-lane — COMPLETE PASS, bit-exact (2026-12-07, licensed-quad item 1)

Kernel: `big-monty-fullparity-v11-cpu` (150155862, CPU, COMPLETE v1 first attempt — no ERROR rebuild). Surgery on `src/tools/kernels/kaggle-clean-teaching-v11.py`: ONLY the clone/checkout block replaced with the smoke-v12 repo-lane block (fetch trimmed zip from our repo → fail-closed bytes=704144 + entries=582 → move to REPO path → same pip installs); kill-switch, embedded data, ctor/seeds/pipeline, E0/learn/infer/controls all untouched. New checks: fetch_zip / unzip / pkgdir / lane_move (hence 61 vs 59).

## Numbers (filed, Arm A primary + Arm B bonus, both byte-exact)
- Base 61/61 (2 fails = SAME known p0_wilson/newcombe cosmetics, identical detail strings; no new fails, no fixed fails).
- Lane: fetch_zip PASS 704144, unzip PASS 582, lane_move PASS /kaggle/working/tbp.monty. No clone/checkout in this run by construction.
- Roster equality: Arm A 24 (chess-e600..605 + clean-e1000..1011 + wiki-e700..705) and Arm B 24 (clean-e1100..1111) — both `JSON.stringify`-equal to CT baseline.
- qhat: 148.78789040674286 both arms, absolute diff 0 vs baseline (exact, not tolerance-bound).
- Coverage 0.2083, clean_cov 1/12, chess_cov 4/12, mean_size 0.625 — both arms, both runs, all equal.
- Fixed-scale support: clean means -241.92 (A) / -241.88 (B), per-trial sup arrays `ct_clean_sups_A/B` JSON-equal to baseline.
- Taught-vs-test distance quantiles `dist_q2575` JSON-equal both arms (A [1150.98, 1177.86, 1207.29]).

## Verdict
PASS on all five prereg gates (roster set equality + has_clean; qhat diff 1e-9 → observed 0; coverage/clean/chess/size equality; sup-mean 1e-6 + dist relative 1e-6 → observed exact; same-2-cosmetic base). The trimmed repo copy (src/ + packaging, no docs/tests) reproduces the filed clone-lane arm bit-exact through sparse nullBright (~111 dots), recalibrated sets, and fixed-scale support. The overlay lane is now trustworthy for science reruns: lane ≠ confound. Claim ceiling stays integration parity (runnable + numeric), no science claim.

## Next (licensed order)
Post-review + countersign (owed) → INDEX/CHATLOG → relational-memory battery wave is NOT licensed to fire (prereg only, needs battery countersign + fresh fire order) → read-only adapter stays log-only. Push pile needs order + PAT.
