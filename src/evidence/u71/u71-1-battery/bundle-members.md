# Archival bundle: src/evidence/u71/u71-1-battery
# Condensed 2026-12-01: member files merged VERBATIM (byte-exact) to relieve src file-cap.
# Reconstruction: split on @@@BEGIN/END markers; per-file bytes+sha1 below. No content altered.
# Manifest:
# - dc1-u711-close.md bytes=142 sha1=45e22a6a9cfe891f78c3ed6d983cc86f4416fbe8
# - dc2-u711-freeze.md bytes=236 sha1=0a38c5c1675f3f6cf84612fdf2d987df46f7d7de
# - r1-u711.md bytes=803 sha1=d221b106d9e0b0e39509e395e74d5020c5041d8a
# - r10-u711.md bytes=813 sha1=c6b12223e88ea63941f0843fcef1c23c4308fe96
# - r2-u711.md bytes=715 sha1=eb1abb1ff8f73f3e2fdb466e8da8238ddedab919
# - r3-u711.md bytes=813 sha1=6d60886b09814d38993b056a27d81ba2dfd562af
# - r4-u711.md bytes=906 sha1=51d34556f53ff4753a99e90851028d80d5206f18
# - r5-u711.md bytes=411 sha1=62e227f59e1ee25fedd94f927eb01a817a428b37
# - r6-u711.md bytes=630 sha1=79455dfce2b5c9470f751048cfaf8b5dad8c716f
# - r7-u711.md bytes=448 sha1=855770f2911173501cfb74d7a3325df7e91a59f6
# - r8-u711.md bytes=905 sha1=7f1a304eab4f197466ceff6f335de6956fb90fce
# - r9-u711.md bytes=432 sha1=85f4e3a6f084fe16e3f9e639f0376cb9b17865a5
# - re1-u711.md bytes=67 sha1=877f5730501b2d0f7febcae758488083d919e9a5
# - re2-u711.md bytes=67 sha1=9004d787bdd081f0e85690b09eea7f7f1f4e873a
# - re3-u711.md bytes=67 sha1=8ac746a8891a950dd14a981b0abf902145077c2c
# - re4-u711.md bytes=67 sha1=66e14fbe0d3984ac5c09b45a91ad958e6502c31e
# Count: 16

@@@BEGIN FILE dc1-u711-close.md bytes=142 sha1=45e22a6a9cfe891f78c3ed6d983cc86f4416fbe8 @@@
# U71-1 confirm dc1 (2026-11-28, v1.0)

- dc1: barrage 10/10 STANDS filed + results doc; no patch (0 ACCEPT). Re-close 4/4 STANDS/NONE filed.
@@@END FILE dc1-u711-close.md @@@

@@@BEGIN FILE dc2-u711-freeze.md bytes=236 sha1=0a38c5c1675f3f6cf84612fdf2d987df46f7d7de @@@
# U71-1 confirm dc2 (2026-11-28, v1.0)

- dc2: U71-1 v1.0 CLOSED STANDS. Freeze PASS already filed (u71-freeze.json + gates + closeout). Next: owner countersign exact v1.0 → build U71-1 driver (T11 flags) + smoke → 60-seed execute.
@@@END FILE dc2-u711-freeze.md @@@

@@@BEGIN FILE r1-u711.md bytes=803 sha1=d221b106d9e0b0e39509e395e74d5020c5041d8a @@@
# U71-1 battery r1 (fresh, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS. The proposal maintains strict logical continuity with U71-0, enforcing a "freeze first" execution order and absolute firewall bars. The distinction between N (anchor), M (analogy), and F (linker) is structurally sound, and the T11 HALT table prevents configuration drift.

2. **Hardest Falsifier**: A "Trunk-Linker Divergence" where the frozen trunk hash in F is identical to N, but the 1-hop (direct) and 2-hop (relay) performance metrics collapse into a single value. If $S1$ (chained) does not exceed $S0$ (direct) by $\ge 0.15$ in $\text{ctxAcc}$, the "fragmented relay" mechanism is functionally indistinguishable from a standard GRU, rendering the F-arm's architectural claim (composition via links) uninterpretable.
@@@END FILE r1-u711.md @@@

@@@BEGIN FILE r10-u711.md bytes=813 sha1=c6b12223e88ea63941f0843fcef1c23c4308fe96 @@@
# U71-1 battery r10 (fresh, 2026-11-28, sealed, <=150w)

1. **Verdict: STANDS**. The proposal provides rigorous constraints (T11-f HALT), frozen hash-verification for the trunk (T11e), and a clear hierarchical fallback (U71-2M-FULL) that prevents scope creep. The distinction between N (anchor), M (analogy/vote), and F (relay-linker) is architecturally sound and based on existing failure modes (FRAGMENT-FAIL).

2. **Hardest Falsifier**: A **T11e-hash mismatch** occurring specifically in the "frozen trunk" of arm F during the first epoch of training. Since F is defined as "trunk frozen + linker-only," any gradient leak or weight-update in the trunk would render the 1-hop vs 2-hop comparison uninterpretable, as the "anchor" would have shifted during the relay-training process, making F incomparable to N.
@@@END FILE r10-u711.md @@@

@@@BEGIN FILE r2-u711.md bytes=715 sha1=eb1abb1ff8f73f3e2fdb466e8da8238ddedab919 @@@
# U71-1 battery r2 (fresh, 2026-11-28, sealed, <=150w)

1. **Verdict: STANDS**. The proposal is internally consistent, mapping the U71-0 frozen state to the U71-1 experimental arms. The firewall between training and evaluation is absolute, and the T11 unit tests provide a necessary circuit-breaker to prevent configuration leakage between N, M, and F.

2. **Hardest Falsifier**: A "Trunk-Leak" in the F-arm. If the T11e hash-check fails or the "frozen" trunk weights are updated by the linker's gradient, the distinction between "fragmented relay-linker" and a standard wide-network becomes uninterpretable. This would collapse the 1-hop vs 2-hop comparison, rendering the F-arm's results incomparable to N and M.
@@@END FILE r2-u711.md @@@

@@@BEGIN FILE r3-u711.md bytes=813 sha1=6d60886b09814d38993b056a27d81ba2dfd562af @@@
# U71-1 battery r3 (fresh, 2026-11-28, sealed, <=150w)

1. Verdict: **STANDS**. The proposal is logically closed, referencing specific archive hashes (FNV-1a), frozen bars, and the T11 HALT sequence. The distinction between N (anchor), M (analogy/vote), and F (relay/linker) is structurally sound and computationally bounded by the 200-epoch limit and frozen trunk requirement.

2. Hardest Falsifier: **T11e Trunk-Hash Drift**. If the hash of the "frozen" trunk in Arm F changes by even one bit between initialization and final evaluation, the distinction between "linker-only training" and "full-model tuning" collapses. This would render the 1-hop vs 2-hop comparison uninterpretable, as the performance gain could be attributed to weight drift in the trunk rather than the efficiency of the sparse relay pool.
@@@END FILE r3-u711.md @@@

@@@BEGIN FILE r4-u711.md bytes=906 sha1=51d34556f53ff4753a99e90851028d80d5206f18 @@@
# U71-1 battery r4 (fresh, 2026-11-28, sealed, <=150w)

1. **Verdict: STANDS.**
The proposal is internally consistent, mathematically bounded by the U71-0 oracle, and structurally rigorous. The separation of N (baseline), M (analogy/vote), and F (relay/linker) prevents variable contamination, while the T11 smoke-test suite and absolute firewall bars ensure that descriptive "interaction readouts" cannot override the binary PASS/FAILHalt verdicts.

2. **Hardest Falsifier:**
A **hash-collision or seed-leak** between the training set (0..19) and the held set (20..39). If the `u71GenPath` archive generation is not perfectly disjoint or if the "held s+20" mapping is compromised, the $\text{ctxAcc}$ and $\text{gap}$ metrics for N/M/F become uninterpretable as measures of generalization, reducing the results to simple memorization checks and rendering the "HELDOUT-GENERALIZES" verdict logically void.
@@@END FILE r4-u711.md @@@

@@@BEGIN FILE r5-u711.md bytes=411 sha1=62e227f59e1ee25fedd94f927eb01a817a428b37 @@@
# U71-1 battery r5 (fresh, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.

2. **Hardest Falsifier**: A failure in **T11e** (trunk hash mismatch) during the training of arm **F**. Because **F** relies on a "frozen trunk" to isolate the linker's contribution, any weight shift in the trunk renders the 1-hop vs 2-hop comparison invalid and the arm's architectural premise uninterpretable relative to **N**.
@@@END FILE r5-u711.md @@@

@@@BEGIN FILE r6-u711.md bytes=630 sha1=79455dfce2b5c9470f751048cfaf8b5dad8c716f @@@
# U71-1 battery r6 (fresh, 2026-11-28, sealed, <=150w)

1. Verdict: **STANDS**

2. Hardest Falsifier: **Hash-Collision/Leakage in the "Frozen" Trunk (F-Arm).** If the linker-only training induces any weight-drift or gradient-leak into the frozen trunk (violating the hash-proof requirement), the distinction between the fragmented relay (F) and the anchor (N) collapses. Because F relies on the *absolute* immutability of the trunk to prove that performance gains derive solely from the sparse linker, any non-identical hash post-execution renders the "fragmented" claim uninterpretable and the 1-hop vs 2-hop comparison invalid.
@@@END FILE r6-u711.md @@@

@@@BEGIN FILE r7-u711.md bytes=448 sha1=855770f2911173501cfb74d7a3325df7e91a59f6 @@@
# U71-1 battery r7 (fresh, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.

2. **Hardest Falsifier**: A violation of the **T11e** hash-proof for the frozen trunk in Arm F. If the trunk weights shift during linker-only training, the distinction between "fragmented relay" and "full-model update" vanishes, rendering the comparison between N (anchor), M (analogy), and F (linker) computationally incomparable and the "frozen trunk" claim false.
@@@END FILE r7-u711.md @@@

@@@BEGIN FILE r8-u711.md bytes=905 sha1=7f1a304eab4f197466ceff6f335de6956fb90fce @@@
# U71-1 battery r8 (fresh, 2026-11-28, sealed, <=150w)

1. **Verdict: STANDS**. 
The proposal is mathematically rigorous and logically sequenced. It maintains a strict firewall between training and evaluation, locks the oracle baseline (U71-0), and implements a tiered failure protocol (N+M+F $\to$ U71-2M-FULL). The use of hash-equal archives across three distinct architectural bets (anchor, analogy-vote, fragmented-relay) ensures a fair, head-to-head comparison.

2. **Hardest Falsifier**: 
**Cross-contamination via the "frozen" trunk in arm F.** 
If the linker-only training in U71-1F inadvertently leaks gradients into the frozen trunk or utilizes non-read-only extras during the 2-hop relay process, the hash-proof identity of the trunk is violated. Any drift in the trunk hash during the linker-only phase renders the "fragmented" distinction uninterpretable and the comparison to arm N invalid.
@@@END FILE r8-u711.md @@@

@@@BEGIN FILE r9-u711.md bytes=432 sha1=85f4e3a6f084fe16e3f9e639f0376cb9b17865a5 @@@
# U71-1 battery r9 (fresh, 2026-11-28, sealed, <=150w)

1. Verdict: **STANDS**.

2. Hardest Falsifier: A **hash-mismatch** between the frozen trunk of U71-1F and the finalized weights of U71-1N. Since F's validity relies on the trunk being a "frozen" identical copy of N, any discrepancy in the weight checksums would render the "linker-only" training claim false, making the comparison between N and F mathematically incomparable.
@@@END FILE r9-u711.md @@@

@@@BEGIN FILE re1-u711.md bytes=67 sha1=877f5730501b2d0f7febcae758488083d919e9a5 @@@
# U71-1 re-close re1 (fresh, 2026-11-28, v1.0)

1. STANDS

2. NONE
@@@END FILE re1-u711.md @@@

@@@BEGIN FILE re2-u711.md bytes=67 sha1=9004d787bdd081f0e85690b09eea7f7f1f4e873a @@@
# U71-1 re-close re2 (fresh, 2026-11-28, v1.0)

1. STANDS

2. NONE
@@@END FILE re2-u711.md @@@

@@@BEGIN FILE re3-u711.md bytes=67 sha1=8ac746a8891a950dd14a981b0abf902145077c2c @@@
# U71-1 re-close re3 (fresh, 2026-11-28, v1.0)

1. STANDS

2. NONE
@@@END FILE re3-u711.md @@@

@@@BEGIN FILE re4-u711.md bytes=67 sha1=66e14fbe0d3984ac5c09b45a91ad958e6502c31e @@@
# U71-1 re-close re4 (fresh, 2026-11-28, v1.0)

1. STANDS

2. NONE
@@@END FILE re4-u711.md @@@
