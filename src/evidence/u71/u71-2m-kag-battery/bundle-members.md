# Archival bundle: src/evidence/u71/u71-2m-kag-battery
# Condensed 2026-12-01: member files merged VERBATIM (byte-exact) to relieve src file-cap.
# Reconstruction: split on @@@BEGIN/END markers; per-file bytes+sha1 below. No content altered.
# Manifest:
# - dc1-u2mkag.md bytes=506 sha1=6883b4635133b3bbaecfd1e2571ed81cb7afa7a7
# - dc2-u2mkag.md bytes=461 sha1=134708ff699aa37892dcc2e79a8427b27d463860
# - r1-u2mkag.md bytes=572 sha1=d87f7503ca4bd31df5953f357c2878d5a602149f
# - r10-u2mkag.md bytes=513 sha1=89ebd52194c8bc4b1d4fcd51db8db0a9e2ea67d5
# - r2-u2mkag.md bytes=396 sha1=ff1508d655780fb4ab5a744a360df81a606d9655
# - r3-u2mkag.md bytes=410 sha1=32a93649a9cd005bcee3c837b6f61d8c647d24de
# - r4-u2mkag.md bytes=571 sha1=b2edf736d7f8cac7029fa8ff8201d8e0a7c0b4cd
# - r5-u2mkag.md bytes=545 sha1=08cac811dc1b7fe6d24225a6218055a5fa9c5c83
# - r6-u2mkag.md bytes=384 sha1=802abee835ef89878386cf510706c902472ea5ec
# - r7-u2mkag.md bytes=551 sha1=821d73055c4e8c5a6b91818d1fb363d497382078
# - r8-u2mkag.md bytes=416 sha1=018451d0372957ae775cfc012182c1afcc1058ea
# - r9-u2mkag.md bytes=492 sha1=53ae6f3a2f1844429c1f970b057e8253f5736233
# - re1-u2mkag.md bytes=611 sha1=66448c6311a6aca3e60fdede5afb0ac5911cf2ec
# - re2-u2mkag.md bytes=431 sha1=9fc49c2730f1e7b0a78bc2b8ee6c9968e479ce92
# - re3-u2mkag.md bytes=644 sha1=d17070ddc2ba574175a8e967b3fb3fbdf083640a
# - re4-u2mkag.md bytes=614 sha1=081bf40727adb628c5e98d112d6a71ce10035dad
# Count: 16

@@@BEGIN FILE dc1-u2mkag.md bytes=506 sha1=6883b4635133b3bbaecfd1e2571ed81cb7afa7a7 @@@
# U71-2M-KAG battery dc1 (fresh confirm, 2026-11-28, sealed, <=100w)

1. CONSISTENT.
2. Phasing is logically sequenced (K0 $\rightarrow$ K1 $\rightarrow$ K2), spend caps are explicitly bounded and countersigned, and the firewall prevents Kaggle results from contaminating U71 sacred numbers.

**Hardest Falsifier:** A "PASS" in K1 (CPU tests) that fails to trigger a "HALT" despite a broken environment, leading to a K2 GPU spend that returns a null artifact due to a dependency mismatch not caught in K1.
@@@END FILE dc1-u2mkag.md @@@

@@@BEGIN FILE dc2-u2mkag.md bytes=461 sha1=134708ff699aa37892dcc2e79a8427b27d463860 @@@
# U71-2M-KAG battery dc2 (fresh confirm, 2026-11-28, sealed, <=100w)

1. CONSISTENT.
2. Phased gating (K0 $\rightarrow$ K1 $\rightarrow$ K2) with hard spend caps and a firewall between Kaggle artifacts and U71 ledgers prevents leakage and quota overrun.

**Hardest Falsifier:** A "PASS" in K1 (CPU unit tests) that fails to trigger a "HALT" despite missing the required `pyproject` dependencies, thereby masking a broken environment before K2 GPU spend occurs.
@@@END FILE dc2-u2mkag.md @@@

@@@BEGIN FILE r1-u2mkag.md bytes=572 sha1=d87f7503ca4bd31df5953f357c2878d5a602149f @@@
# U71-2M-KAG battery r1 (fresh, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.

2. **Hardest Falsifier**: The "K3 copy-down ruling" is the primary vulnerability. If K1/K2 pass via a "minimal benchmark" that doesn't actually exercise the core logic—or if the "port proposal" battery is too permissive—the ruling could falsely trigger `COPY-LOWER` based on a trivial success. This would break the firewall by importing "vibes" from a limited Kaggle slice into the local harness, rendering the distinction between the JS analog and the real Monty repo meaningless.
@@@END FILE r1-u2mkag.md @@@

@@@BEGIN FILE r10-u2mkag.md bytes=513 sha1=89ebd52194c8bc4b1d4fcd51db8db0a9e2ea67d5 @@@
# U71-2M-KAG battery r10 (fresh, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.
2. **Falsifier**: K1 "PASS" via a non-representative test subset. If the filtered unit tests in K1 pass but the full repo requires simulator-specific dependencies (Habitat/YCB) to even *import* the core logic, K1 becomes a false positive. This would render the K2 spend uninterpretable, as the "gate" failed to verify actual environment compatibility, turning the K2 GPU slice into a debugging session rather than a benchmark.
@@@END FILE r10-u2mkag.md @@@

@@@BEGIN FILE r2-u2mkag.md bytes=396 sha1=ff1508d655780fb4ab5a744a360df81a606d9655 @@@
# U71-2M-KAG battery r2 (fresh, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.
2. **Falsifier**: "Ghost spend" or leakage. If a K1 (CPU) kernel triggers an implicit GPU allocation or an undocumented background process that consumes the K2 quota before the K2 gate is officially reached, the spend-cap logic is falsified, and the phase-gate sequence becomes computationally uninterpretable.
@@@END FILE r2-u2mkag.md @@@

@@@BEGIN FILE r3-u2mkag.md bytes=410 sha1=32a93649a9cd005bcee3c837b6f61d8c647d24de @@@
# U71-2M-KAG battery r3 (fresh, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.
2. **Falsifier**: A "silent" K2 failure where the kernel completes and returns metrics, but the sensorimotor loop was bypassed or mocked by the environment/repo (e.g., loading a pre-computed CSV benchmark instead of executing the live Habitat/YCB loop), rendering the "execution" and subsequent K3 copy-down ruling baseless.
@@@END FILE r3-u2mkag.md @@@

@@@BEGIN FILE r4-u2mkag.md bytes=571 sha1=b2edf736d7f8cac7029fa8ff8201d8e0a7c0b4cd @@@
# U71-2M-KAG battery r4 (fresh, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.
2. **Hardest Falsifier**: The "Copy-Down" (K3) criterion. Because K1/K2 verify *execution* (binary/env success) rather than *algorithmic logic*, a "PASS" in K2 does not logically necessitate that the mechanism is portable to the local harness. If K2 passes via a proprietary Kaggle-specific dependency or a non-deterministic GPU side-effect, the "COPY-LOWER" ruling becomes a vibes-based decision rather than a technical mapping, breaking the preregistered bridge to the local harness.
@@@END FILE r4-u2mkag.md @@@

@@@BEGIN FILE r5-u2mkag.md bytes=545 sha1=08cac811dc1b7fe6d24225a6218055a5fa9c5c83 @@@
# U71-2M-KAG battery r5 (fresh, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.
2. **Hardest Falsifier**: A "K1 PASS" achieved via a subset of tests that excludes all Habitat/simulator-dependent imports, which then fails immediately upon the first `import habitat_sim` in K2. This would render the K1 gate a false positive and the K2 "GPU slice" uninterpretable as a benchmark of the actual sensorimotor loop, collapsing the phased logic into a binary "local vs. cloud" installation failure rather than a functional validation of the repo.
@@@END FILE r5-u2mkag.md @@@

@@@BEGIN FILE r6-u2mkag.md bytes=384 sha1=802abee835ef89878386cf510706c902472ea5ec @@@
# U71-2M-KAG battery r6 (fresh, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.

2. **Falsifier**: A "silent" GPU leak or asynchronous billing cycle where the `K0` quota snapshot fails to reflect actual consumption in `K2`, leading to a budget breach that is only detected post-facto, thereby violating the `T15c` cap respect/HALT mandate and invalidating the gated spend logic.
@@@END FILE r6-u2mkag.md @@@

@@@BEGIN FILE r7-u2mkag.md bytes=551 sha1=821d73055c4e8c5a6b91818d1fb363d497382078 @@@
# U71-2M-KAG battery r7 (fresh, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.
2. **Hardest Falsifier**: K1/K2 "PASS" occurs via a dependency fluke or environment-specific quirk (e.g., pre-installed Kaggle libraries) that is not captured in the filed source or `pyproject.toml`. If the success cannot be reproduced in a clean-room local harness—despite the K3 "copy-down" ruling—the Kaggle phase becomes a "black box" victory, rendering the copy-down criterion uninterpretable and the firewall between Kaggle results and U71 ledgers porous.
@@@END FILE r7-u2mkag.md @@@

@@@BEGIN FILE r8-u2mkag.md bytes=416 sha1=018451d0372957ae775cfc012182c1afcc1058ea @@@
# U71-2M-KAG battery r8 (fresh, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.
2. **Hardest Falsifier**: K3's "port proposal" circularity. If the K3 ruling allows a "port" based on a a-posteriori interpretation of K2's metrics rather than a strict, pre-defined mapping of inputs/outputs, the "copy-down" decision becomes a vibe-based verdict, violating the firewall and the "no local-verdict-move" constraint.
@@@END FILE r8-u2mkag.md @@@

@@@BEGIN FILE r9-u2mkag.md bytes=492 sha1=53ae6f3a2f1844429c1f970b057e8253f5736233 @@@
# U71-2M-KAG battery r9 (fresh, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.

2. **Hardest Falsifier**: A K1 "PASS" achieved via a partial installation (missing dependencies) that allows unit tests to green-light but causes K2 to fail during the sensorimotor loop execution. This would decouple the "install" gate from the "execution" reality, rendering the K1 $\rightarrow$ K2 transition a false signal and wasting the K2 GPU budget on an environment that was never actually viable.
@@@END FILE r9-u2mkag.md @@@

@@@BEGIN FILE re1-u2mkag.md bytes=611 sha1=66448c6311a6aca3e60fdede5afb0ac5911cf2ec @@@
# U71-2M-KAG battery re1 (fresh re-close, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.

2. **Hardest Falsifier**: The **K3 Copy-Down Criterion**. Specifically, the requirement that a mechanism must be "stated as local-harness code" AND pass a separate battery before a port is ruled. This creates a high evidentiary bar where a successful K2 GPU run does not automatically trigger a local port; if the mechanism is fundamentally tied to the Kaggle/Habitat environment (e.g., specific GPU memory handling or asset dependencies), the "FORCED-TO-USE" verdict is inevitable regardless of benchmark success.
@@@END FILE re1-u2mkag.md @@@

@@@BEGIN FILE re2-u2mkag.md bytes=431 sha1=9fc49c2730f1e7b0a78bc2b8ee6c9968e479ce92 @@@
# U71-2M-KAG battery re2 (fresh re-close, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.
2. **Hardest Falsifier**: A "PASS" verdict in K1 (CPU tests) that fails to produce a usable, non-zero GPU metric in K2 (due to environment mismatch or asset corruption), rendering the K3 copy-down criterion vacuous because the mechanism exercised in K1 didn't actually trigger the sensorimotor loop required for the "copy-down" ruling.
@@@END FILE re2-u2mkag.md @@@

@@@BEGIN FILE re3-u2mkag.md bytes=644 sha1=d17070ddc2ba574175a8e967b3fb3fbdf083640a @@@
# U71-2M-KAG battery re3 (fresh re-close, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.

2. **Hardest Falsifier**: The K3 copy-down criterion. Because it requires a "port proposal" to pass its own battery *after* K2 evidence is gathered, the ruling is vulnerable to confirmation bias or "vibe-based" interpretation of the K2 results. If the K2 GPU slice produces a metric that is numerically positive but architecturally dependent on the Kaggle environment (e.g., specific CUDA kernels or Habitat assets), the "mechanism" may be impossible to state as local-harness code, rendering the K3 ruling a binary failure despite a "PASS" in K2.
@@@END FILE re3-u2mkag.md @@@

@@@BEGIN FILE re4-u2mkag.md bytes=614 sha1=081bf40727adb628c5e98d112d6a71ce10035dad @@@
# U71-2M-KAG battery re4 (fresh re-close, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.

2. **Hardest Falsifier**: The **K3 copy-down ruling**. Because it requires a mechanism to be both "stated as local-harness code" AND pass a subsequent independent battery, the transition from "Kaggle-lane" to "local-harness" is a high-bar logical gate. If the K2 GPU slice succeeds but the resulting mechanism is fundamentally tied to Kaggle's environment/assets (e.g., specific Habitat/YCB versions), the ruling is forced to `FORCED-TO-USE`, rendering the local port attempt a failure regardless of K2's performance.
@@@END FILE re4-u2mkag.md @@@
