# Archival bundle: src/evidence/u71/vh-battery
# Condensed 2026-12-01: member files merged VERBATIM (byte-exact) to relieve src file-cap.
# Reconstruction: split on @@@BEGIN/END markers; per-file bytes+sha1 below. No content altered.
# Manifest:
# - dc1.md bytes=178 sha1=096c529231bd65febc56d92a771ebe8b842af728
# - dc2.md bytes=349 sha1=91a731717be39dfe7ef3a43bc813e95f0bd61523
# - r1.md bytes=628 sha1=3492b134602eb667a01361e2c68f05d2283d3bf4
# - r10.md bytes=652 sha1=78745bae74b55c882be0e81e68e0ca809790b726
# - r2.md bytes=514 sha1=e756cab26845611d8fa4a148cc273b8205ccd694
# - r3.md bytes=598 sha1=37b486c6144ffc752443e32caeadfd98a783c559
# - r4.md bytes=455 sha1=a5dbb452768cc7dc1509731a2868fd92e2593515
# - r5.md bytes=597 sha1=0f5b76dc38d956c832e14c4e9ca31d875c823e60
# - r6.md bytes=591 sha1=01d99909fe98ddf4e3bce21897e6718a3c0bc780
# - r7.md bytes=528 sha1=6e6b00314a3ccb228bf11bb402b3c7e16524c5fa
# - r8.md bytes=562 sha1=f0b7e8e0b722050f1c1b121241707733fe989aba
# - r9.md bytes=475 sha1=06c55a4d05f74d7e8c22d5e33b2124393741a571
# - re1.md bytes=453 sha1=14d8d01b16a9088146a296719252468d6f8d948f
# - re2.md bytes=501 sha1=68b3347bbe267a654cb068b7401b35d6d8df53bd
# - re3.md bytes=556 sha1=596dafda862f0c48d92464609f712a5bf0ef7582
# - re4.md bytes=406 sha1=c033ee2ab1805b74d905a7882c1d478382c1ed6b
# Count: 16

@@@BEGIN FILE dc1.md bytes=178 sha1=096c529231bd65febc56d92a771ebe8b842af728 @@@
# VH freeze-confirm dc1 (verbatim, 2026-11-28)

CONFIRM.

Blockers cleared. Patching cycle complete; tail-variance is noise, not a defect. H2 isolation holds. Proceed to freeze.
@@@END FILE dc1.md @@@

@@@BEGIN FILE dc2.md bytes=349 sha1=91a731717be39dfe7ef3a43bc813e95f0bd61523 @@@
# VH freeze-confirm dc2 (verbatim, 2026-11-28)

CONFIRM.

Artifact U71-VH v1.1 is sufficient. 10-barrage patches are integrated; 4/4 stands re-closed. Pooled means vs. frozen bars and H2 isolation verify verdict stability. Tail-variance notes are descriptive, not prescriptive; further tuning is out of scope for this freeze. No remaining blockers.
@@@END FILE dc2.md @@@

@@@BEGIN FILE r1.md bytes=628 sha1=3492b134602eb667a01361e2c68f05d2283d3bf4 @@@
# VH barrage r1 (verbatim, 2026-11-28)

1. **NEEDS-PATCH**: Ambiguous "descriptive" scope for unfamiliar split risks leakage into H1's binary verdict if not strictly decoupled from the VOTE-GENERALIZES gate.

2. **The "Oracle Leak" Test**: Compare H1's VOTE-GENERALIZES result against a shuffled-seed control. If the "unfamiliar-dwell" descriptive metrics (H2) show superior performance over the held-out vote (H1) despite the seed-disjointness constraint, it indicates the "borrowed rescue" is an artifact of the F11/F12 calibration set rather than true OOD generalization, rendering the "frozen bars" verdict uninterpretable.
@@@END FILE r1.md @@@

@@@BEGIN FILE r10.md bytes=652 sha1=78745bae74b55c882be0e81e68e0ca809790b726 @@@
# VH barrage r10 (verbatim, 2026-11-28)

1. **NEEDS-PATCH**: Lack of explicit mapping between "VOTE-GENERALIZES" and "VOTE-DEGRADES" for the three F10 members; the proposal defines a general rule but lacks a per-member assignment logic for the held-out seed s+20.

2. **The "Leakage-via-Oracle" Test**: Since the "FULL v1.1 unfamiliar graph stub" (H2) is used as a descriptive oracle for the same seeds $s+20$ being evaluated for the vote (H1), any overlap in the oracle's training set or the use of the oracle to "describe" results before the VOTE-GENERALIZES gate is locked renders the held-out verdict a tautology rather than a generalization test.
@@@END FILE r10.md @@@

@@@BEGIN FILE r2.md bytes=514 sha1=e756cab26845611d8fa4a148cc273b8205ccd694 @@@
# VH barrage r2 (verbatim, 2026-11-28)

1. **NEEDS-PATCH**: H1 defines "VOTE-GENERALIZES" via a logical OR/AND of bars, but fails to specify the aggregation method across the 20 held-out seeds (mean vs. min/worst-case).

2. **The Falsifier**: A high-variance distribution of probe scores across $s+20$ where the mean satisfies the $\ge 0.70$ threshold but the mode or median fails, rendering the aggregate "VOTE-GENERALIZES" verdict a statistical artifact of outliers rather than a robust generalization property.
@@@END FILE r2.md @@@

@@@BEGIN FILE r3.md bytes=598 sha1=37b486c6144ffc752443e32caeadfd98a783c559 @@@
# VH barrage r3 (verbatim, 2026-11-28)

1. **NEEDS-PATCH**: H1 defines `VOTE-GENERALIZES` as a conjunction of bars, but the "held-out" probe drop ($\sim 0.096$) and gap shift ($+0.027$) suggest the probe threshold ($\ge 0.70$) may be too permissive to distinguish true generalization from acceptable OOD decay.

2. **The "Oracle Leak" Test**: If the $F13/F14$ held-out seeds $s+20$ were ever seen by the F10 members during the original training/validation phase (data leakage), the "held-out" verdict is a measurement of memorization, not generalization, rendering the $H1$ result uninterpretable.
@@@END FILE r3.md @@@

@@@BEGIN FILE r4.md bytes=455 sha1=a5dbb452768cc7dc1509731a2868fd92e2593515 @@@
# VH barrage r4 (verbatim, 2026-11-28)

1. **NEEDS-PATCH**: Proposal lacks a formal mapping between the "locked" VOTE-GENERALIZES/DEGRADES binary and the multi-metric bar (probe/gap/ctx); a single metric failure renders the joint condition ambiguous.

2. **Falsifier**: A seed-disjointness violation where $s+20$ overlaps with the F10 training set, collapsing the "held-out" status into a simple memoization check and rendering the OOD rescue claim null.
@@@END FILE r4.md @@@

@@@BEGIN FILE r5.md bytes=597 sha1=0f5b76dc38d956c832e14c4e9ca31d875c823e60 @@@
# VH barrage r5 (verbatim, 2026-11-28)

1. **NEEDS-PATCH**: Proposal lacks a formal tie-breaking or noise-handling mechanism for the $s+20$ held-out seeds; "locked verdicts" without a defined aggregation method for the 20 evals makes the binary $\text{VOTE-GENERALIZES}$ transition ambiguous.

2. **The "Leakage-Oracle" Paradox**: If the $F13$ held-out protocol lacks strict temporal/spatial isolation from the $F10$ member selection process, the $\sim 0.096$ probe drop is an upper bound, and any "successful" rescue is merely a recovery of leaked prior knowledge rather than OOD generalization.
@@@END FILE r5.md @@@

@@@BEGIN FILE r6.md bytes=591 sha1=01d99909fe98ddf4e3bce21897e6718a3c0bc780 @@@
# VH barrage r6 (verbatim, 2026-11-28)

1. **NEEDS-PATCH**: H1 logic is flawed; "VOTE-GENERALIZES" requires $probe \ge 0.70$ AND $gap \ge 0.05$, but the provided "held gap +0.027" is an additive delta, not an absolute value. If the base gap is near zero, the result is unstable.

2. **Falsifier**: A seed-leakage audit showing $s+20$ overlap with F10 train/val sets. If the "held-out" seeds are not strictly disjoint from the frozen-bar calibration set, the probe/gap metrics are contaminated by memorization, rendering the "off-distribution" rescue verdict a mere artifact of data leakage.
@@@END FILE r6.md @@@

@@@BEGIN FILE r7.md bytes=528 sha1=6e6b00314a3ccb228bf11bb402b3c7e16524c5fa @@@
# VH barrage r7 (verbatim, 2026-11-28)

1. **NEEDS-PATCH**: Proposal fails to define the "borrowed rescue" mechanism and its interaction with the "unfamiliar-dwell split," rendering the "descriptive" label mathematically ambiguous.

2. **Falsifier**: A seed-leakage check revealing overlap between $s+20$ and the $F10$ training set, or a failure of the "bit-identity" replication gate (R0) to match the filed ledger hashes, would invalidate the "zero retrains" claim and render the held-out vote a trivial in-distribution test.
@@@END FILE r7.md @@@

@@@BEGIN FILE r8.md bytes=562 sha1=f0b7e8e0b722050f1c1b121241707733fe989aba @@@
# VH barrage r8 (verbatim, 2026-11-28)

1. **NEEDS-PATCH**: Ambiguous handling of "descriptive" vs "locked" bars for the unfamiliar split creates a leak/interpretation gap.

2. **Falsifier**: A significant divergence between the `F13` held-out probe drop ($\sim 0.096$) and the `F10` train probe ($0.8832$) that pushes the held-out probe below the $0.70$ threshold while the gap remains $\ge 0.05$; if the probe fails but the gap survives, the binary `VOTE-GENERALIZES` label becomes a lossy proxy for partial degradation, rendering the verdict uninterpretable.
@@@END FILE r8.md @@@

@@@BEGIN FILE r9.md bytes=475 sha1=06c55a4d05f74d7e8c22d5e33b2124393741a571 @@@
# VH barrage r9 (verbatim, 2026-11-28)

1. **NEEDS-PATCH**: Lack of explicit mapping between "VOTE-GENERALIZES" (H1) and the "F10 verdict immutable" constraint; contradiction exists if H1 results trigger a verdict change on a frozen F10 member.

2. **Falsifier**: Leakage of s+20 seed-specific metadata into the F10 training set or the "frozen" context, rendering the "zero retrains" claim a formality while the model effectively performs look-up rather than generalization.
@@@END FILE r9.md @@@

@@@BEGIN FILE re1.md bytes=453 sha1=14d8d01b16a9088146a296719252468d6f8d948f @@@
# VH re-close re1 (verbatim, 2026-11-28)

1. **STANDS**. Patches resolve the held-gap misinterpretation and seed-overlap audit gaps; H2 isolation is now architecturally sound.

2. **Remaining Hole**: Potential for variance collapse in the pooled means over 20 seeds. If the distribution is heavy-tailed, the median descriptive will drift from the pooled mean, potentially masking unstable convergence across specific seeds despite the $\ge 0.70$ probe.
@@@END FILE re1.md @@@

@@@BEGIN FILE re2.md bytes=501 sha1=68b3347bbe267a654cb068b7401b35d6d8df53bd @@@
# VH re-close re2 (verbatim, 2026-11-28)

1. **STANDS**. Patching pooled means over 20 seeds satisfies the variance requirement; H2 blind-lock prevents leakage.

2. **The seed-overlap audit (T16b)**: Reliance on named ranges is a fragile proxy for true independence if the underlying sampler is pseudo-random with a shared state/global seed across the F10 members. Without a bit-level collision check or unique entropy source per member, T16b remains a formalist gesture rather than a rigorous audit.
@@@END FILE re2.md @@@

@@@BEGIN FILE re3.md bytes=556 sha1=596dafda862f0c48d92464609f712a5bf0ef7582 @@@
# VH re-close re3 (verbatim, 2026-11-28)

1. **STANDS**. Patches resolve the seed-leakage and the H2 look-ahead bias; pooled means over 20 seeds provide sufficient variance control to neutralize the previous "held-gap" misread.

2. **The "Worst-Seed" descriptive.** While the median is stable, reporting the worst-seed as a descriptive metric without a formal bound on the tail (e.g., a lower confidence bound) leaves the result vulnerable to a single catastrophic seed. You've neutralized the mean-shift, but you haven't proven the tail isn't just noise.
@@@END FILE re3.md @@@

@@@BEGIN FILE re4.md bytes=406 sha1=c033ee2ab1805b74d905a7882c1d478382c1ed6b @@@
# VH re-close re4 (verbatim, 2026-11-28)

1. **STANDS**. Patches resolve the held-gap miscalculation and the T16b audit gap; the H2 isolation protocol prevents leakage.

2. **Remaining Hole**: The reliance on pooled means over 20 seeds for locked verdicts may mask high-variance instability in the tails (worst-case performance), potentially obscuring a "lucky seed" effect despite the median descriptive.
@@@END FILE re4.md @@@
