# Archival bundle: src/evidence/u71/u71-2m-full-v11-battery
# Condensed 2026-12-01: member files merged VERBATIM (byte-exact) to relieve src file-cap.
# Reconstruction: split on @@@BEGIN/END markers; per-file bytes+sha1 below. No content altered.
# Manifest:
# - dc1-u2mfull11.md bytes=280 sha1=fa82bb03512837669f4d8cafbcac0ccf6787c1fc
# - dc2-u2mfull11.md bytes=310 sha1=22b30671c8dcc87c54f63f7bfa5beb271bee27fa
# - r1-u2mfull11.md bytes=383 sha1=540fc313c37f68646ceb8aa21eba518008facfd0
# - r10-u2mfull11.md bytes=453 sha1=aa7209ce457a0efcfc8cb4491e51ef0bac36fad4
# - r2-u2mfull11.md bytes=431 sha1=22e7ab1648bd8313f61d5212087ee90272dd9a44
# - r3-u2mfull11.md bytes=415 sha1=7357aefe90550d0b20c04ae8a2f584685a61fcd0
# - r4-u2mfull11.md bytes=349 sha1=e88acf9ac476a7eac2cf6fd025cf628d0feb41b5
# - r5-u2mfull11.md bytes=546 sha1=ea25d03377da5e3d3ec5e0543f267954919c3345
# - r6-u2mfull11.md bytes=388 sha1=d9afa57a6d7319d941c36be729a28f91faa884d6
# - r7-u2mfull11.md bytes=607 sha1=af3a16470951ac4f19157c4a4f5eda7542c05e4f
# - r8-u2mfull11.md bytes=392 sha1=163a4eb20e7b80372411ea88dcaffc659143ccdf
# - r9-u2mfull11.md bytes=392 sha1=316d9b0f8142385e4099edeca083aed3dc91498c
# - re1-u2mfull11.md bytes=387 sha1=9c6fa9bbba31b59a43af64f79a81879e57a21701
# - re2-u2mfull11.md bytes=493 sha1=272a2a867b41bdc6508774241ef8abc6a250307a
# - re3-u2mfull11.md bytes=590 sha1=c87bc3a2a29192df6d2b1b3df9ed6940b2e675a5
# - re4-u2mfull11.md bytes=564 sha1=aeeb28b3bce3cdebb7529e4abe9b1d1a616d1c24
# Count: 16

@@@BEGIN FILE dc1-u2mfull11.md bytes=280 sha1=fa82bb03512837669f4d8cafbcac0ccf6787c1fc @@@
# U71-2M-FULL v1.1 battery dc1 (fresh confirm, 2026-11-28, sealed, <=100w)

1. CONSISTENT.
2. Proposal maintains frozen v1.0 stub, implements strict T14 replication/shuffle checks, and adheres to F16 unfamiliar precedents without introducing unauthorized compute or driver edits.
@@@END FILE dc1-u2mfull11.md @@@

@@@BEGIN FILE dc2-u2mfull11.md bytes=310 sha1=22b30671c8dcc87c54f63f7bfa5beb271bee27fa @@@
# U71-2M-FULL v1.1 battery dc2 (fresh confirm, 2026-11-28, sealed, <=100w)

1. CONSISTENT.
2. Proposal maintains frozen v1.0 state, enforces strict T14 replication gates, and correctly applies the shuffle-gap intervention to test displacement continuity without introducing prohibited compute or driver edits.
@@@END FILE dc2-u2mfull11.md @@@

@@@BEGIN FILE r1-u2mfull11.md bytes=383 sha1=540fc313c37f68646ceb8aa21eba518008facfd0 @@@
# U71-2M-FULL v1.1 battery r1 (fresh, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.
2. **Hardest Falsifier**: shuffle-gap. If `train-clean` and `train-shuffled` both hit the $\text{ctx} \ge 0.85$ bar, the gap collapses ($\le 0.05$), rendering the "displacement machine" hypothesis uninterpretable as it fails to distinguish between structural continuity and random adjacency.
@@@END FILE r1-u2mfull11.md @@@

@@@BEGIN FILE r10-u2mfull11.md bytes=453 sha1=aa7209ce457a0efcfc8cb4491e51ef0bac36fad4 @@@
# U71-2M-FULL v1.1 battery r10 (fresh, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.
2. **Hardest Falsifier**: Shuffle-gap. If the gap between train-clean and train-shuffled is $\le 0$ (or statistically insignificant), the "displacement machine" hypothesis is falsified, rendering the a-priori focus on displacement continuity irrelevant and the resulting "TRAIN-PERSISTS" verdict a triviality of noise rather than a measurement of architecture.
@@@END FILE r10-u2mfull11.md @@@

@@@BEGIN FILE r2-u2mfull11.md bytes=431 sha1=22e7ab1648bd8313f61d5212087ee90272dd9a44 @@@
# U71-2M-FULL v1.1 battery r2 (fresh, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.
2. **Hardest Falsifier**: Shuffle-gap. If the `train-clean` minus `train-shuffled` gap $\le 0.05$ (or is negative), the "displacement machine" hypothesis is falsified; the system is merely memorizing nodes/labels regardless of spatial continuity, rendering the "gap intervention" logic and the subsequent `TRAIN-FIXED` verdict meaningless.
@@@END FILE r2-u2mfull11.md @@@

@@@BEGIN FILE r3-u2mfull11.md bytes=415 sha1=7357aefe90550d0b20c04ae8a2f584685a61fcd0 @@@
# U71-2M-FULL v1.1 battery r3 (fresh, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.
2. **Hardest Falsifier**: Shuffle-gap. If the gap between `train-clean` and `train-shuffled` is $\leq 0$ or statistically insignificant, the "displacement machine" hypothesis is falsified, rendering the entire wave's purpose (testing displacement continuity) uninterpretable regardless of whether it hits the absolute bars.
@@@END FILE r3-u2mfull11.md @@@

@@@BEGIN FILE r4-u2mfull11.md bytes=349 sha1=e88acf9ac476a7eac2cf6fd025cf628d0feb41b5 @@@
# U71-2M-FULL v1.1 battery r4 (fresh, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.
2. **Hardest Falsifier**: shuffle-gap. If `train-clean` and `train-shuffled` both hit the $\ge 0.85$ ctxAcc bar, the "gap" becomes negligible or zero, rendering the displacement intervention invisible and the "displacement machine" hypothesis unfalsifiable.
@@@END FILE r4-u2mfull11.md @@@

@@@BEGIN FILE r5-u2mfull11.md bytes=546 sha1=ea25d03377da5e3d3ec5e0543f267954919c3345 @@@
# U71-2M-FULL v1.1 battery r5 (fresh, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.
2. **Hardest Falsifier**: **Shuffle-gap**. While probe-exemption is disclosed and bars are sacred, the entire premise of "displacement machine" utility relies on the gap between clean and shuffled orders. If $\text{ctxAcc}_{\text{clean}} \approx \text{ctxAcc}_{\text{shuffled}}$, the mechanism is not utilizing displacement continuity, rendering the "gap intervention" null and the results uninterpretable regardless of whether the absolute bars are met.
@@@END FILE r5-u2mfull11.md @@@

@@@BEGIN FILE r6-u2mfull11.md bytes=388 sha1=d9afa57a6d7319d941c36be729a28f91faa884d6 @@@
# U71-2M-FULL v1.1 battery r6 (fresh, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.
2. **Hardest Falsifier**: Shuffle-gap. If `train-clean` and `train-shuffled` both hit `ctx>=0.85` but the delta is `<0.05`, the system is not utilizing the displacement chain for memory (it is simply memorizing nodes), rendering the "displacement machine" claim void regardless of the other bars.
@@@END FILE r6-u2mfull11.md @@@

@@@BEGIN FILE r7-u2mfull11.md bytes=607 sha1=af3a16470951ac4f19157c4a4f5eda7542c05e4f @@@
# U71-2M-FULL v1.1 battery r7 (fresh, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.

2. **Hardest Falsifier**: **Shuffle-gap**. If the gap (train-clean vs. train-shuffled) is $\le 0.05$ while ctxAcc remains $\ge 0.85$, the system is not utilizing the displacement chain for navigation but is instead relying on node-memorization or sequence-independent triggers. This would render the "displacement machine" hypothesis null, making the subsequent heldout/unfamiliar results uninterpretable as "generalization" because the mechanism for spatial processing was never proven active in the training set.
@@@END FILE r7-u2mfull11.md @@@

@@@BEGIN FILE r8-u2mfull11.md bytes=392 sha1=163a4eb20e7b80372411ea88dcaffc659143ccdf @@@
# U71-2M-FULL v1.1 battery r8 (fresh, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.
2. **Hardest Falsifier**: The shuffle-gap intervention. If the gap between train-clean and train-shuffled is $\le 0.05$, the model is not utilizing displacement continuity, rendering the "displacement machine" claim false regardless of ctxAcc. This directly falsifies the core mechanism being tested.
@@@END FILE r8-u2mfull11.md @@@

@@@BEGIN FILE r9-u2mfull11.md bytes=392 sha1=316d9b0f8142385e4099edeca083aed3dc91498c @@@
# U71-2M-FULL v1.1 battery r9 (fresh, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.
2. **Hardest Falsifier**: shuffle-gap. If the gap (train-clean minus train-shuffled) is $\le 0.05$ or negative, the "displacement machine" hypothesis is falsified; the system is merely memorizing nodes or trial-order, rendering the "gap intervention" uninterpretable and the architectural claim void.
@@@END FILE r9-u2mfull11.md @@@

@@@BEGIN FILE re1-u2mfull11.md bytes=387 sha1=9c6fa9bbba31b59a43af64f79a81879e57a21701 @@@
# U71-2M-FULL v1.1 battery re1 (fresh re-close, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.

2. **Hardest Falsifier**: shuffle-gap. (Since probe is exempt by construction and the unfamiliar-oracle is descriptive, the core claim of "displacement machine" functionality rests entirely on whether the shuffle-gap persists across the pooled train/held datasets vs the frozen bars).
@@@END FILE re1-u2mfull11.md @@@

@@@BEGIN FILE re2-u2mfull11.md bytes=493 sha1=272a2a867b41bdc6508774241ef8abc6a250307a @@@
# U71-2M-FULL v1.1 battery re2 (fresh re-close, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.

2. **Hardest Falsifier**: shuffle-gap. Given the "displacement machine" premise, the entire validity of the U71-2M-FULL wave hinges on the $\Delta$ between clean and shuffled trials. If the gap $\ge 0.05$ is not observed, the architectural claim regarding displacement continuity is falsified, rendering the "Generalizes" verdicts (Train/Heldout) impossible regardless of absolute accuracy.
@@@END FILE re2-u2mfull11.md @@@

@@@BEGIN FILE re3-u2mfull11.md bytes=590 sha1=c87bc3a2a29192df6d2b1b3df9ed6940b2e675a5 @@@
# U71-2M-FULL v1.1 battery re3 (fresh re-close, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.

2. **Hardest Falsifier**: **Shuffle-gap**. Since the probe is exempt by construction and the oracle is descriptive, the only way to falsify the "displacement machine" premise is a failure to produce a statistically significant gap between clean and shuffled trials (ctxAcc $\Delta < 0.05$) while simultaneously failing the freeze bars. If the gap is zero, the mechanism is either non-existent or non-functional, rendering the entire v1.1 wave a failure regardless of individual accuracy.
@@@END FILE re3-u2mfull11.md @@@

@@@BEGIN FILE re4-u2mfull11.md bytes=564 sha1=aeeb28b3bce3cdebb7529e4abe9b1d1a616d1c24 @@@
# U71-2M-FULL v1.1 battery re4 (fresh re-close, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.

2. **Hardest Falsifier**: Shuffle-gap. While probe-exemption is a technicality and unfamiliar-oracle is a descriptive check, the entire premise of the "displacement machine" relies on the gap intervention. If `train-clean` minus `train-shuffled` fails to exceed 0.05, the architecture fails to prove it is actually processing spatial displacement rather than just memorizing sequences. This is the only metric that validates the core mechanism of the v1.0 stub.
@@@END FILE re4-u2mfull11.md @@@
