# U71-2M-KAG battery r9 (fresh, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.

2. **Hardest Falsifier**: A K1 "PASS" achieved via a partial installation (missing dependencies) that allows unit tests to green-light but causes K2 to fail during the sensorimotor loop execution. This would decouple the "install" gate from the "execution" reality, rendering the K1 $\rightarrow$ K2 transition a false signal and wasting the K2 GPU budget on an environment that was never actually viable.
