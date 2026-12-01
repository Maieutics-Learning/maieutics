# Archival bundle: src/evidence/u71/u71-bcomb-battery
# Condensed 2026-12-01: member files merged VERBATIM (byte-exact) to relieve src file-cap.
# Reconstruction: split on @@@BEGIN/END markers; per-file bytes+sha1 below. No content altered.
# Manifest:
# - dc1-ubcomb.md bytes=250 sha1=d62feb5cdd80642677451c674411a707850fc3f9
# - dc2-ubcomb.md bytes=267 sha1=380085896d3c8d23146888e9df15585ed3713c83
# - r1-ubcomb.md bytes=510 sha1=868ba78baa90c8579506cebc82f7c6bae7dc6f5d
# - r10-ubcomb.md bytes=457 sha1=2d6f2a07dd221df217645c8079fd83e27386ebe8
# - r2-ubcomb.md bytes=573 sha1=f4c6e7b4ad63199760bba3cba289571d8d83af34
# - r3-ubcomb.md bytes=398 sha1=54c386eee2b1322900509255663ecc5d99aa2dd7
# - r4-ubcomb.md bytes=399 sha1=9e7d4870f5b40e1d7254bc21564d9682efea1e8b
# - r5-ubcomb.md bytes=338 sha1=d1eea96e2a93d5e671452c39773d68aee29eb4e6
# - r6-ubcomb.md bytes=434 sha1=d76f71a18bd26f08f232185ea42549c62e88522c
# - r7-ubcomb.md bytes=476 sha1=48e71c9996a97a5dc4267ecf4456883aa01e17e4
# - r8-ubcomb.md bytes=424 sha1=edb854d6759afe08a5f0a7d5927fa929b7387ca8
# - r9-ubcomb.md bytes=342 sha1=80a8ae9271cb257df7253db22210333403362efa
# - re1-ubcomb.md bytes=434 sha1=70211f7003d45e786683f79082faddc76749aeb4
# - re2-ubcomb.md bytes=386 sha1=55b636b981000bf9f075e7f09a1ffb65e5ae6a25
# - re3-ubcomb.md bytes=502 sha1=43ada8db31499be7ba400c1c67d03dd5c936d01a
# - re4-ubcomb.md bytes=353 sha1=4d301a65e45b00e3f71f71c5433e9a9d45303488
# Count: 16

@@@BEGIN FILE dc1-ubcomb.md bytes=250 sha1=d62feb5cdd80642677451c674411a707850fc3f9 @@@
# U71-B-COMB battery dc1 (fresh confirm, 2026-11-28, sealed, <=100w)

1. CONSISTENT
2. Proposal aligns with sacred U71-0/1 numbers and correctly positions B-COMB as a synergy/interference test without granting it a vote or modifying the frozen base.
@@@END FILE dc1-ubcomb.md @@@

@@@BEGIN FILE dc2-ubcomb.md bytes=267 sha1=380085896d3c8d23146888e9df15585ed3713c83 @@@
# U71-B-COMB battery dc2 (fresh confirm, 2026-11-28, sealed, <=100w)

1. CONSISTENT
2. Proposal maintains strict adherence to sacred numbers, frozen-trunk hash-proofing (T12e), and the F16 synergy precedent without introducing unauthorized compute or vote-mechanics.
@@@END FILE dc2-ubcomb.md @@@

@@@BEGIN FILE r1-ubcomb.md bytes=510 sha1=868ba78baa90c8579506cebc82f7c6bae7dc6f5d @@@
# U71-B-COMB battery r1 (fresh, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.

2. **Hardest Falsifier**: A "Trunk Hash Drift" where the B-trunk (M-single lineage) is modified by the linker training process despite the "frozen" claim. If the B-trunk hash at $T_{final}$ differs from the M-single source hash, the "linker-only" training claim is invalidated, making any lift over M/F an artifact of joint optimization rather than additive synergy, rendering B incomparable to the frozen-trunk F-baseline.
@@@END FILE r1-ubcomb.md @@@

@@@BEGIN FILE r10-ubcomb.md bytes=457 sha1=2d6f2a07dd221df217645c8079fd83e27386ebe8 @@@
# U71-B-COMB battery r10 (fresh, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.

2. **Hardest Falsifier**: A failure of the T12e frozen-trunk hash check during the linker phase. If the trunk weights shift during linker training, the "B" configuration is no longer a mixed-model synergy test but a joint-optimization task, rendering the comparison to M (age trunk) and F (frozen linker) invalid and the "B" result uninterpretable as a additive effect.
@@@END FILE r10-ubcomb.md @@@

@@@BEGIN FILE r2-ubcomb.md bytes=573 sha1=f4c6e7b4ad63199760bba3cba289571d8d83af34 @@@
# U71-B-COMB battery r2 (fresh, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.

2. **Hardest Falsifier**: A failure of T12e (frozen-trunk hash) or T12b (initBase lineage). If the B-trunk hash shifts during linker training or deviates from the M-single baseline, the "combination" is no longer a controlled mix of two frozen components but a new joint-optimization. This would render B incomparable to M (age reference) and F (frozen linker), making any observed synergy or interference an artifact of leakage/drift rather than the intended architectural interaction.
@@@END FILE r2-ubcomb.md @@@

@@@BEGIN FILE r3-ubcomb.md bytes=398 sha1=54c386eee2b1322900509255663ecc5d99aa2dd7 @@@
# U71-B-COMB battery r3 (fresh, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.

2. **Falsifier**: A non-zero gradient or hash-shift in the B-trunk during the B-linker phase. If the "frozen" trunk updates, the synergy/interference analysis is invalidated as B becomes a distinct co-trained model rather than a mixed-component test, rendering it incomparable to the static-trunk baseline of F.
@@@END FILE r3-ubcomb.md @@@

@@@BEGIN FILE r4-ubcomb.md bytes=399 sha1=9e7d4870f5b40e1d7254bc21564d9682efea1e8b @@@
# U71-B-COMB battery r4 (fresh, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.
2. **Falsifier**: A discrepancy in the trunk-hash verification during the linker phase (T12e). If the AGE1 trunk is not bit-identical to the M-single trunk before and after the linker training, B becomes an uncontrolled variable, rendering any "synergy" or "interference" claims relative to M/F logically invalid.
@@@END FILE r4-ubcomb.md @@@

@@@BEGIN FILE r5-ubcomb.md bytes=338 sha1=d1eea96e2a93d5e671452c39773d68aee29eb4e6 @@@
# U71-B-COMB battery r5 (fresh, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.

2. **Hardest Falsifier**: A "trunk-leak" during linker training where the frozen-trunk hash shifts or gradients propagate to the base, rendering the "frozen-linker" (F) comparison invalid and B's performance incomparable to the original M/F baselines.
@@@END FILE r5-ubcomb.md @@@

@@@BEGIN FILE r6-ubcomb.md bytes=434 sha1=d76f71a18bd26f08f232185ea42549c62e88522c @@@
# U71-B-COMB battery r6 (fresh, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.

2. **Falsifier**: AH-divergence in trunk hash between B and M/F. If the "AGE1 trunk" in B is not bit-identical to the M-single lineage (due to initialization drift or non-deterministic wiring), the "linker" effect cannot be isolated from trunk variance, rendering the B vs. M/F synergy/interference analysis statistically invalid and incomparable.
@@@END FILE r6-ubcomb.md @@@

@@@BEGIN FILE r7-ubcomb.md bytes=476 sha1=48e71c9996a97a5dc4267ecf4456883aa01e17e4 @@@
# U71-B-COMB battery r7 (fresh, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.

2. **Hardest Falsifier**: A failure of T12e (frozen-trunk hash). If the trunk hash shifts during linker training, B is no longer a "frozen-linker" addition to a "fixed-age" trunk, but a joint optimization. This would invalidate the synergy vs. interference comparison with M (age only) and F (linker only), making B a distinct architecture rather than a combination of verified components.
@@@END FILE r7-ubcomb.md @@@

@@@BEGIN FILE r8-ubcomb.md bytes=424 sha1=edb854d6759afe08a5f0a7d5927fa929b7387ca8 @@@
# U71-B-COMB battery r8 (fresh, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.
2. **Falsifier**: A non-identical trunk hash post-linker-training compared to the M-single lineage hash. If the "frozen" trunk drifts or the B-trunk initialization deviates from the M-single same-seed baseline, the "synergy vs interference" readout is invalidated as the baseline is no longer the same agent, making B incomparable to M/F.
@@@END FILE r8-ubcomb.md @@@

@@@BEGIN FILE r9-ubcomb.md bytes=342 sha1=80a8ae9271cb257df7253db22210333403362efa @@@
# U71-B-COMB battery r9 (fresh, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.

2. **Falsifier**: A trunk hash mismatch between the B-trunk and the M-single lineage (T12b failure) would render the "linker-on-age-trunk" synergy claim incomparable, as any delta could be attributed to the base weights rather than the linker integration.
@@@END FILE r9-ubcomb.md @@@

@@@BEGIN FILE re1-ubcomb.md bytes=434 sha1=70211f7003d45e786683f79082faddc76749aeb4 @@@
# U71-B-COMB battery re1 (fresh re-close, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.

2. **Hardest Falsifier**: A failure of T12e (frozen-trunk hash) or T12b (trunk lineage match to N/F). If the B-trunk is not bit-identical to the M-single trunk before linker training, any "synergy" or "interference" is confounded by trunk variance, rendering B incomparable to M/F and the entire "best-two mixed" premise uninterpretable.
@@@END FILE re1-ubcomb.md @@@

@@@BEGIN FILE re2-ubcomb.md bytes=386 sha1=55b636b981000bf9f075e7f09a1ffb65e5ae6a25 @@@
# U71-B-COMB battery re2 (fresh re-close, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.

2. **Hardest Falsifier**: A "Trunk-Leak" failure of T12e (frozen-trunk hash mismatch). If the B-linker training modifies the M-single trunk weights, the synergy analysis (B vs M/F) becomes uninterpretable as the "frozen" baseline is lost, rendering the comparison to separate arms invalid.
@@@END FILE re2-ubcomb.md @@@

@@@BEGIN FILE re3-ubcomb.md bytes=502 sha1=43ada8db31499be7ba400c1c67d03dd5c936d01a @@@
# U71-B-COMB battery re3 (fresh re-close, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.

2. **Falsifier**: A failure of T12e (frozen-trunk hash) or T12b (trunk lineage consistency), where the B-trunk is not bit-identical to the M-single trunk. If the "frozen" trunk accumulates any gradient or undergoes an undocumented weight shift during linker training, the synergy/interference delta between B and M/F becomes confounded by drift, rendering the "best-two" comparison mathematically invalid.
@@@END FILE re3-ubcomb.md @@@

@@@BEGIN FILE re4-ubcomb.md bytes=353 sha1=4d301a65e45b00e3f71f71c5433e9a9d45303488 @@@
# U71-B-COMB battery re4 (fresh re-close, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.

2. **Hardest Falsifier**: A "trunk-leak" during linker training where the frozen-trunk hash shifts (T12e failure), rendering B's performance indistinguishable from a non-frozen joint-training run, thereby invalidating the additive synergy claim versus M/F.
@@@END FILE re4-ubcomb.md @@@
