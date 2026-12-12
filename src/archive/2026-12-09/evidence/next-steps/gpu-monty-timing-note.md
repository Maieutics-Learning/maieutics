# GPU Monty timing probe — CLOSED 2026-12-09 (TIMING-ONLY, not science)
Kernels (all primary maieuticsai, T4 requested): -b (150835791) ERROR my SyntaxError, zero exec; -c (150836729) COMPLETE-partial; -d (150837750) MONTY_FAIL torch_geometric; -e (150838799) COMPLETE full micro-run. Window 14400 (first attempt at 3600 queued out past expiry — GPU queue needs headroom). Pool 26. TIMING-ONLY: no claims, no prereg needed.

## Numbers (timing-e, 2x Tesla T4 attached, torch 2.11.0+cu130)
- nvidia_smi rc=0, 2 devices. matmul 2048^2 x20: cpu 74.0ms vs cuda 9.3ms (~8x tensor).
- clone+checkout 7.6s; deps+torch_geometric+editable 15.6s; monty_import 23.2s.
- Real EvidenceGraphLM micro-run (production ctor args, synthetic obs): exploratory 900 steps in 0.25s = 0.278 ms/step; matching 450 steps in 1.38s = 3.067 ms/step.
- Production scale check (g05i): 28 first-battery trials at sec_per_trial 7.162 = 450 msgs at ~5x the micro cost (real graphs carry bigger hypothesis spaces + top-two/stream overhead) — cost grows with graph size, all in NumPy/KDTree CPU code.

## Reading
- GPU gives ~8-10x on dense tensor ops, which are a single-digit-minutes slice of a multi-hour run. The bulk is sequential NumPy sensorimotor simulation + KDTree nearest-neighbor (evidence matching), which no GPU touches. Realistic GPU savings on the current pipeline: single-digit percent. Upstream agrees: tbp.monty ships future-work items "add-gpu-support-for-monty" + "find-faster-alternative-to-kdtree-search" (clone of v0.58.0 verified in-run).
- Bigger levers, in order: (1) parallelize trials across vCPUs (currently serial; 2 GPUs also hint at 2-way device split later), (2) slim re-gated batteries (slim v2-only = new version + license), (3) longer windows for queue. GPU spend justified only for tensor-bound work (e.g., training a neural bidder/auditor, or Tongyi-style fine-tuning — none currently planned).
- Account posture re-confirmed: kaggle2 cannot host any Monty run (no egress -> clone fails; no GPU -> nvidia-smi absent). Only primary proven for heavy/GPU runs. GPU quota remains ~untouched (this wave burned minutes).

## Next
Push pile on order+PAT. Proposed (needs license, NOT fired): mid-gate 0.25 arm as the honest follow-up to the gate curve.
