# Archival bundle: src/evidence/u71/want13-battery
# Condensed 2026-12-01: member files merged VERBATIM (byte-exact) to relieve src file-cap.
# Reconstruction: split on @@@BEGIN/END markers; per-file bytes+sha1 below. No content altered.
# Manifest:
# - dc1-uw13.md bytes=496 sha1=681aad1d1ff2fe41d12f8b54b2844f2e8a7e7efa
# - dc2-uw13.md bytes=474 sha1=2fb25edc140b219ececc161c85a623978ee9ee3c
# - r1-uw13.md bytes=747 sha1=450c76c63f714f0f91a878ceee7db1edb7c55ccd
# - r10-uw13.md bytes=851 sha1=b6c0b307624bce5d9ba10130e7a4d1a9b1c8172a
# - r2-uw13.md bytes=724 sha1=74e6ffd4b4b87619adf90832231552b7f20ae288
# - r3-uw13.md bytes=791 sha1=293b3f0810d05ea6b38bcee18fe5a7d3d2cc5c3e
# - r4-uw13.md bytes=501 sha1=f44fe35be36cea9f6a823c257f8576981406ddb7
# - r5-uw13.md bytes=679 sha1=bb7d5915575bdabe47faa7a83d345b4427d42a4e
# - r6-uw13.md bytes=703 sha1=b289c6468a12c27c6cf0e5a390404015428a3b55
# - r7-uw13.md bytes=638 sha1=c87b1895fc26e14c62a49d719d92a4b659f915ef
# - r8-uw13.md bytes=654 sha1=32fc879bd41f06a860094b4a11faeb23e6392176
# - r9-uw13.md bytes=776 sha1=2b1da20ef9024bb7c0222e3e4531d68292d0e944
# - re1-uw13.md bytes=426 sha1=113f48491844b3a703b9dcfff9901bb7ed89fc5f
# - re2-uw13.md bytes=368 sha1=f957204f3afc1f7e5ce82f3e0c00c54ad3e72f90
# - re3-uw13.md bytes=481 sha1=660e63545d2a9eb23c3ce96dd1ab60d5ee9c0780
# - re4-uw13.md bytes=579 sha1=ab35e8fb96b511a751c69816f17a66f577801750
# Count: 16

@@@BEGIN FILE dc1-uw13.md bytes=496 sha1=681aad1d1ff2fe41d12f8b54b2844f2e8a7e7efa @@@
# w13 v1.0 confirm dc1

1. **Verdict:** STANDS.
2. **Hardest Falsifier:** A "Memorization Leak" where the loop triggers WANT-ASK on filed Q-COMP composites (known struggle) but remains WANT-SILENT on a structurally identical "new" filed lack (unseen struggle). If the loop only fires on specific IDs and not the generic lack-pattern, the verdict is uninterpretable as a functional loop and is instead a lookup table.

Review confirmed. Barrage 10/10 STANDS, re-close 4/4 STANDS/NONE. CONSISTENT.
@@@END FILE dc1-uw13.md @@@

@@@BEGIN FILE dc2-uw13.md bytes=474 sha1=2fb25edc140b219ececc161c85a623978ee9ee3c @@@
# w13 v1.0 confirm dc2

1. **Verdict:** STANDS.

2. **Falsifier:** A "Memorization Leak" where the model triggers WANT-ASK on filed Q-COMP composites due to training set overlap, but reverts to WANT-SILENT when presented with a novel, structurally identical "lack" vector not present in the filed ledger. If the loop fires only on known IDs, the verdict is uninterpretable as a generic mechanism.

Confirm review. Barrage 10/10 STANDS, re-close 4/4 STANDS/NONE. CONSISTENT.
@@@END FILE dc2-uw13.md @@@

@@@BEGIN FILE r1-uw13.md bytes=747 sha1=450c76c63f714f0f91a878ceee7db1edb7c55ccd @@@
# w13 v1.0 barrage r1

1. **STANDS**. The protocol is logically sound, freezes critical thresholds to prevent p-hacking, and correctly shifts from synthetic shapes to filed real-world vectors to break the silence deadlock. The use of the MOUTH-CHEAP channel ensures provenance without introducing new variables.

2. **Falsifier**: A "Memorization Paradox" where the system triggers a WANT-ASK verdict for filed Q-COMP composites but remains SILENT when presented with a new, similarly-structured filed "lack" vector. If the loop only fires on specific IDs already in the ledger, the verdict is a measure of database retrieval/memorization rather than a functional "want" mechanism, rendering the ASK verdict uninterpretable as a generic behavior.
@@@END FILE r1-uw13.md @@@

@@@BEGIN FILE r10-uw13.md bytes=851 sha1=b6c0b307624bce5d9ba10130e7a4d1a9b1c8172a @@@
# w13 v1.0 barrage r10

1. **STANDS**. The transition from synthetic $\text{sd-0.2}$ shapes to filed real-Q vectors (Q-COMP, singletons, TWINS) effectively isolates the "loop dead" vs "shapes wrong" ambiguity. Frozen thresholds from v1.2 and the MOUTH-CHEAP transparent channel maintain rigorous provenance. The trial is limited to 36 queries with no parameter tuning, preventing overfitting to the filed set.

2. **The "Memorized Silence" Falsifier**: If the system yields `WANT-ASK` on the 12 filed Q-COMP composites but returns `WANT-SILENT` (or is `BLOCKED`) when presented with a previously unseen real-Q vector of the same margin ($\sim 0.09$), the verdict is uninterpretable as a "generic lack" loop. In this scenario, the result is merely a hash-match or memorization of the filed ledger, not a functional recovery of the want-loop mechanism.
@@@END FILE r10-uw13.md @@@

@@@BEGIN FILE r2-uw13.md bytes=724 sha1=74e6ffd4b4b87619adf90832231552b7f20ae288 @@@
# w13 v1.0 barrage r2

1. **STANDS**. The transition from synthetic $sd=0.2$ shapes to filed Q-COMP composites solves the interpretability deadlock of v1.2 by utilizing vectors with known, non-zero margins ($\sim 0.094$). The freeze on T27 gates and v1.2 thresholds ensures the trial is a pure test of the "real-Q" loop without parameter drift.

2. **Falsifier**: A "Memorization-Only" result where the system returns WANT-ASK for all filed Q-COMP composites (which are already in the ledger) but returns WANT-SILENT for a brand-new, filed "lack" vector of the same margin. If the system cannot generalize the "want" state to an unseen real-Q vector, an ASK verdict would be a readout of the ledger, not a functioning loop.
@@@END FILE r2-uw13.md @@@

@@@BEGIN FILE r3-uw13.md bytes=791 sha1=293b3f0810d05ea6b38bcee18fe5a7d3d2cc5c3e @@@
# w13 v1.0 barrage r3

1. **STANDS**
The proposal effectively isolates the "lack->want" loop by replacing problematic synthetic shapes with frozen, filed real-Q vectors. By locking thresholds, RNG streams, and the MOUTH-CHEAP emit channel, it removes tuning bias. The T27 gates provide a necessary binary fail-safe for provenance.

2. **Falsifier:** A "Memorization Spike" where the model returns a WANT-ASK verdict for the 12 filed Q-COMP composites (due to ledger exposure) but remains SILENT for a novel, filed "lack" vector of identical margin/topology. If the loop fires on known-filed struggle but not on unseen-filed struggle, the ASK verdict is a result of data leakage/memorization rather than a functional "want" mechanism, rendering the verdict uninterpretable as a generic loop.
@@@END FILE r3-uw13.md @@@

@@@BEGIN FILE r4-uw13.md bytes=501 sha1=f44fe35be36cea9f6a823c257f8576981406ddb7 @@@
# w13 v1.0 barrage r4

1. **STANDS**

2. **Falsifier:** The "memorization gap." If the system triggers a `WANT-ASK` verdict on the filed Q-COMP composites (real-Q) but remains `SILENT` on a newly filed "lack" vector with identical structural margins (~0.09) and similar distributional properties, the verdict is uninterpretable as a "generic lack" mechanism. It would instead indicate a simple lookup of filed IDs (memorization) rather than a functional response to the underlying geometry of "want."
@@@END FILE r4-uw13.md @@@

@@@BEGIN FILE r5-uw13.md bytes=679 sha1=bb7d5915575bdabe47faa7a83d345b4427d42a4e @@@
# w13 v1.0 barrage r5

1. **STANDS**. The transition from synthetic $\sigma=0.2$ shapes to filed Q-COMP/TWINS vectors removes the "fragile tie" ambiguity. Frozen thresholds and the MOUTH-CHEAP emit channel ensure the trial is a pure probe of the lack->want loop without parameter drift.

2. **Falsifier**: A "Memorized-Silent" result where the model fires on the 12 filed Q-COMP composites (ASK) but remains SILENT on a new, structurally identical "lack" vector filed post-proposal. If the model only recognizes the specific filed IDs and not the underlying "struggle" geometry, a WANT-ASK verdict is merely a lookup table, rendering the generic loop hypothesis uninterpretable.
@@@END FILE r5-uw13.md @@@

@@@BEGIN FILE r6-uw13.md bytes=703 sha1=b289c6468a12c27c6cf0e5a390404015428a3b55 @@@
# w13 v1.0 barrage r6

1. **STANDS**. The transition from synthetic $sd=0.2$ shapes to filed Q-COMP vectors is logically sound to resolve the "fragile tie" deadlock. The constraints (frozen thresholds, T27 gates, and MOUTH-CHEAP emission) provide sufficient provenance and prevent parameter creep.

2. **Falsifier**: A "Memorization Spike" where the model triggers `WANT-ASK` exclusively for filed Q-COMP vectors (which it has seen in the ledger) but remains `SILENT` for a novel, filed "lack" vector of identical geometric properties. If the model fails to generalize the "want" logic to unseen real vectors, the `ASK` verdict is an artifact of data leakage/memorization rather than a functional loop.
@@@END FILE r6-uw13.md @@@

@@@BEGIN FILE r7-uw13.md bytes=638 sha1=c87b1895fc26e14c62a49d719d92a4b659f915ef @@@
# w13 v1.0 barrage r7

1. **STANDS**. The transition from synthetic to filed real-Q vectors (Q-COMP, singletons, TWINS) eliminates the "fragile tie" variable, isolating the loop's performance from shape-generation artifacts. T27 gates and MOUTH-CHEAP channel ensure provenance and transparency.

2. **Falsifier**: A "Memorization-Only" fire. If the system yields WANT-ASK on filed Q-COMP vectors but returns WANT-SILENT on a newly filed "lack" vector (identical margin/distribution but different ID), the verdict is uninterpretable as it proves the loop is merely a lookup table for filed IDs rather than a functional detector of "lack."
@@@END FILE r7-uw13.md @@@

@@@BEGIN FILE r8-uw13.md bytes=654 sha1=32fc879bd41f06a860094b4a11faeb23e6392176 @@@
# w13 v1.0 barrage r8

1. STANDS. The transition from synthetic sd-0.2 shapes to filed Q-COMP/TWINS vectors eliminates the "fragile tie" variable. Freezing thresholds and using the proven MOUTH-CHEAP channel ensures the trial measures loop efficacy, not parameter tuning.

2. Falsifier: A "Memorization Spike" where the model triggers WANT-ASK for the 12 filed Q-COMP composites (due to ledger leakage/memorization) but remains WANT-SILENT for a novel, structurally identical "lack" vector not present in the filed WISH-Q ledger. If the loop only fires on known-filed IDs, the verdict is a measurement of memory, not a functional "lack->want" mechanism.
@@@END FILE r8-uw13.md @@@

@@@BEGIN FILE r9-uw13.md bytes=776 sha1=2b1da20ef9024bb7c0222e3e4531d68292d0e944 @@@
# w13 v1.0 barrage r9

1. **STANDS**. The transition from synthetic shapes to filed real-Q vectors (Q-COMP, singletons, TWINS) removes the "fragile tie" ambiguity of v1.2. The freeze on thresholds and the use of the proven MOUTH-CHEAP channel ensure that any resulting WANT-ASK is based on data struggle rather than parameter tuning.

2. **The "Memorized Echo" Falsifier**: If the system fires a WANT-ASK on the 12 filed Q-COMP composites but remains SILENT when presented with a *new*, previously unfiled "lack" vector of identical margin/structure, the verdict is uninterpretable. This would prove the loop is simply triggering on specific filed IDs (memorization) rather than reacting to the generic property of "lack," rendering the "generic lack->want loop" claim false.
@@@END FILE r9-uw13.md @@@

@@@BEGIN FILE re1-uw13.md bytes=426 sha1=113f48491844b3a703b9dcfff9901bb7ed89fc5f @@@
# w13 v1.0 re-close re1

1. Verdict: STANDS.
2. Falsifier: The "Memorization Paradox." If the system fires WANT-ASK on filed Q-COMP composites but remains SILENT on a novel filed "lack" vector (one with identical margins/distribution but not previously filed in the WISH-Q ledger), the verdict is uninterpretable. It would prove the system is merely indexing known IDs rather than detecting the generic "lack" loop mechanism.
@@@END FILE re1-uw13.md @@@

@@@BEGIN FILE re2-uw13.md bytes=368 sha1=f957204f3afc1f7e5ce82f3e0c00c54ad3e72f90 @@@
# w13 v1.0 re-close re2

1. Verdict: STANDS.
2. Hardest falsifier: A "Memorization Spike" where the loop fires WANT-ASK on the 12 filed Q-COMP composites (real-Q) but reverts to WANT-SILENT on a newly filed "lack" vector of identical margin/structure. This would prove the mechanism is merely indexing filed ledger IDs rather than executing a generic lack->want loop.
@@@END FILE re2-uw13.md @@@

@@@BEGIN FILE re3-uw13.md bytes=481 sha1=660e63545d2a9eb23c3ce96dd1ab60d5ee9c0780 @@@
# w13 v1.0 re-close re3

1. Verdict: STANDS.

2. Hardest Falsifier: A "Memorization-Symmetry Break." If the system triggers WANT-ASK for filed Q-COMP composites (real-Q) but remains WANT-SILENT when presented with a new, structurally identical "filed lack" (a vector from the same distribution but not in the 12-sample ledger), the verdict is uninterpretable. It would prove the loop is simply recalling specific filed IDs rather than detecting the generic "lack->want" mechanism.
@@@END FILE re3-uw13.md @@@

@@@BEGIN FILE re4-uw13.md bytes=579 sha1=ab35e8fb96b511a751c69816f17a66f577801750 @@@
# w13 v1.0 re-close re4

1. Verdict: STANDS.
2. Hardest falsifier: **Cross-family "Lack-Leak."** If the system triggers WANT-ASK on filed Q-COMP composites (real-Q) but remains SILENT on a newly filed "lack" vector from a different, similarly-structured family (e.g., WISH-D), the verdict is uninterpretable. This would prove the loop is merely reacting to the specific memorized "sick" signatures of the Q-COMP ledger rather than detecting a generic "lack" mechanism. If the loop is blind to novel lack-vectors despite the presence of real-Q vectors, the "generic" claim fails.
@@@END FILE re4-uw13.md @@@
