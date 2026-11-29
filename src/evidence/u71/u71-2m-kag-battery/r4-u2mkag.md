# U71-2M-KAG battery r4 (fresh, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.
2. **Hardest Falsifier**: The "Copy-Down" (K3) criterion. Because K1/K2 verify *execution* (binary/env success) rather than *algorithmic logic*, a "PASS" in K2 does not logically necessitate that the mechanism is portable to the local harness. If K2 passes via a proprietary Kaggle-specific dependency or a non-deterministic GPU side-effect, the "COPY-LOWER" ruling becomes a vibes-based decision rather than a technical mapping, breaking the preregistered bridge to the local harness.
