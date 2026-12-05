# N held-out confirm note — Part A CLOSED (kernel 149704136, COMPLETE 67/67 PASS)
Kernel: `maieuticsai/n-held-out-confirm-cpu` (149704136), COMPLETE, 67/67 checks PASS, CPU. Script src/tools/kernels/kaggle-n-heldout.py (byte-exact from scratch/kaggle-n-heldout.py). Seed block +70000 (next-seed-block; learn 75101/75102, infer 76100/76200+i, per-sensor 77100/77200, null-RNG 20271204); data-gen Random(99) untouched; grids/LMs/tests/learn-trials identical to N-redesign.
Prereg: `src/evidence/bigmonty-port-nheldout-e5-prereg-v1.md` v1.0 Part A. Bar: qualitative-pattern reproduction — R1≡R0 AND R2 deltas inside nulls (CIs include 0). Descriptive only.
Results (routable n=18/arm):
- A: R0 0.3889, R1 0.3889 d=0.0000 CI [-0.2918,0.2918], R2 0.3889 d=0.0000 CI [-0.2918,0.2918]; nulls med 0.5/0.5/0.5, pct 0.296/0.315/0.298.
- B: R0 0.6111, R1 0.6111 d=0.0000 CI [-0.2918,0.2918], R2 0.5556 d=-0.0556 CI [-0.3423,0.2447]; nulls med 0.6111/0.6111/0.5556, pct 0.753/0.755/0.587.
- C: R0 0.4444, R1 0.4444 d=0.0000 CI [-0.2953,0.2953], R2 0.4444 d=0.0000 CI [-0.2953,0.2953]; nulls med 0.5556, pct 0.424/0.433/0.449.
Comparison to filed N-redesign (`src/evidence/n-finegrid/n-redesign-results.json`): all 9 headline numbers identical (R0/R1/R2 per arm at n=18 resolution; CIs identical; raw-trial identity not compared or claimed). R1≡R0 everywhere (dots cancel, owned miss — reproduced, not discovered). All R2 deltas inside nulls with CIs including 0 (reproduced).
Reading (descriptive, no mechanism claim): on fresh seed block, the router comparison reproduces exactly — R1 dots cancel by construction and R2 per-sensor majority shows no advantage over the Idea2-verbatim baseline on this battery. Says nothing about routing in general; the battery stays P-F flat and the N3 residual (gate unmet, anti-signal) stands. No fix claims, no decision use.
Part B (E5) is separate and BLOCKED-on-material (see bigmonty-port-e5-blocked.md); this note closes Part A only.
