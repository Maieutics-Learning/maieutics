# U71-2M-KAG battery dc2 (fresh confirm, 2026-11-28, sealed, <=100w)

1. CONSISTENT.
2. Phased gating (K0 $\rightarrow$ K1 $\rightarrow$ K2) with hard spend caps and a firewall between Kaggle artifacts and U71 ledgers prevents leakage and quota overrun.

**Hardest Falsifier:** A "PASS" in K1 (CPU unit tests) that fails to trigger a "HALT" despite missing the required `pyproject` dependencies, thereby masking a broken environment before K2 GPU spend occurs.
