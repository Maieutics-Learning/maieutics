# Overlay smoke v1.2 — COMPLETE 8/8 PASS (2026-12-06, owner overlay lane)

Kernel: `big-monty-overlay-smoke-v12-cpu` (149989227, CPU, COMPLETE). Fetches the trimmed tbp.monty copy from OUR repo (raw.githubusercontent public lane, commit e7153cf6 file `monty-maieutics/tbp-monty-v0580-src.zip`), unzips (582 entries), installs `--no-deps -e .`, imports EvidenceGraphLM, runs ctor + 1 train + 1 infer.

## Numbers (filed, 8/8)
- `fetch_zip` PASS raw-github bytes=704144; `unzip` PASS 582 entries; `pkgdir` PASS `.../tbp.monty-0.58.0`; `editable` PASS rc=0; `monty_import` PASS; `lm_ctor` PASS curv tol [0.35,0.35] w [1,1]; `smoke_roster` PASS roster=['clean-e2000']; `smoke_infer` PASS pred=clean dots=450 evvec=1.

## Verdict
REPO LANE LIVE: our own repository now serves working Monty code to kernels with zero git-clone-of-upstream and zero uploads.dev. v11's 403 is bypassed, not fixed (uploads.dev still blocks Kaggle egress — filed in v11 note, unchanged).

Owned scope notes (no overclaim):
- Smoke uses dense obs (450 dots, no nullBright sparsification) while filed science kernels use sparse nullBright (~111 dots). What transfers: import path, ctor (tolerances/weights/graph-size/poses args), RuntimeContext seeding, exploratory_step/train bookkeeping (detected_object/update_ltm/reset_stm), matching_step/infer capture (top-two/evvec). What does NOT transfer without the full-parity run: sparse-obs behavior, threshold calibration, set coverage numbers.
- One train + one infer proves runnable integration, not numerical parity. Full parity (re-run a filed arm via repo lane, compare roster/qhat/coverage/support) is queued next — needs its own fire order, 1x CPU.

Claim ceiling: integration probe (runnable), no science claim.
