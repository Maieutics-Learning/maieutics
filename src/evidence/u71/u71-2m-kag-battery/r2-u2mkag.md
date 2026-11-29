# U71-2M-KAG battery r2 (fresh, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.
2. **Falsifier**: "Ghost spend" or leakage. If a K1 (CPU) kernel triggers an implicit GPU allocation or an undocumented background process that consumes the K2 quota before the K2 gate is officially reached, the spend-cap logic is falsified, and the phase-gate sequence becomes computationally uninterpretable.
