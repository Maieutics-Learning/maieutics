# Archival bundle: src/evidence/u71/bighalts-on-battery
# Condensed 2026-12-01: member files merged VERBATIM (byte-exact) to relieve src file-cap.
# Reconstruction: split on @@@BEGIN/END markers; per-file bytes+sha1 below. No content altered.
# Manifest:
# - dc1-ubighaltson.md bytes=488 sha1=84150d2643150ee559afa675c092688f8e46f400
# - dc2-ubighaltson.md bytes=546 sha1=b4f2877881deffc1c0043fcb1d423f26603a2e4d
# - r1-ubighaltson.md bytes=856 sha1=78a75d38dd492e9898ef31a5ddc6aa656950b3d3
# - r10-ubighaltson.md bytes=868 sha1=45d009d838513b15d219f258a0cf0559d8abfaf5
# - r2-ubighaltson.md bytes=932 sha1=030be96ed537a61800dd377525a547f0e904dff3
# - r3-ubighaltson.md bytes=897 sha1=b54a5ce617f16f9fcd4e1587c8bea4bd4f41432a
# - r4-ubighaltson.md bytes=892 sha1=40d4a9aff0f6736041d2cfd0fa64ed796f7b390a
# - r5-ubighaltson.md bytes=805 sha1=3db9f258bc7f7a8d2d013bd099a734e0094b6d2f
# - r6-ubighaltson.md bytes=872 sha1=66726a2d3f9bd5ab3bce04d09d595b033228747c
# - r7-ubighaltson.md bytes=844 sha1=622458e8bec74fe2a524a4214d3f63d7a39de007
# - r8-ubighaltson.md bytes=876 sha1=4c41f3c47455eb2a3c01d959c5a4c084790c208c
# - r9-ubighaltson.md bytes=792 sha1=ac8748e6fa596dd1194b4806040fdd3b289413bc
# - re1-ubighaltson.md bytes=644 sha1=af23300c9caca50578215c176ce2020c667b08e7
# - re2-ubighaltson.md bytes=557 sha1=eac78c2934ff6074eb22730afb610b8a04f1f098
# - re3-ubighaltson.md bytes=629 sha1=dbd723cba5f3b50f437954f8956aa17c490f92f1
# - re4-ubighaltson.md bytes=555 sha1=557169612f31bc2d35a1c06fdf8b47e8e6e5d553
# Count: 16

@@@BEGIN FILE dc1-ubighaltson.md bytes=488 sha1=84150d2643150ee559afa675c092688f8e46f400 @@@
# ON confirm dc1 (verbatim)

1. Verdict: STANDS.
2. Hardest Falsifier: A "Silent Fabrication" where the observer generates plausible per-step vectors by interpolating between known episode-start/end states, bypassing the T30e SILENT-on-MISSING gate because the output is not technically "missing" but is nonetheless synthetic.

Confirm: Barrage 10/10 STANDS, re-close 4/4 STANDS. Battery CLOSED STANDS v1.0. No patches required; T30e/T30d constraints are sufficient to lock the baseline.
@@@END FILE dc1-ubighaltson.md @@@

@@@BEGIN FILE dc2-ubighaltson.md bytes=546 sha1=b4f2877881deffc1c0043fcb1d423f26603a2e4d @@@
# ON confirm dc2 (verbatim)

1. **Verdict:** STANDS / CONSISTENT.
2. **Hardest Falsifier:** A "ghost-match" where the observer identifies a valid ID from the 38 exposed columns but the live-channel `ASK` triggers a non-silent response based on a hallucinated per-step vector, bypassing the `MISSING` tag because the episode-level data existed.

**Confirmation:** Barrage 10/10 and re-close 4/4 STANDS. T30e (fabrication check) and T30d (metric drift) sufficiently constrain interpolation. Battery CLOSED STANDS v1.0. No further patches required.
@@@END FILE dc2-ubighaltson.md @@@

@@@BEGIN FILE r1-ubighaltson.md bytes=856 sha1=78a75d38dd492e9898ef31a5ddc6aa656950b3d3 @@@
# ON barrage r1 (verbatim)

1. **Verdict: STANDS.** The proposal establishes a rigorous, read-only containment strategy. The T30 gates effectively decouple simulation execution from observer reporting, ensuring that "honesty" is measured as a binary (SILENT vs. FABRICATED) relative to the `bigdiag-eval.csv` baseline.

2. **Hardest Falsifier:** A "stochastic mirror" fabrication. If the observer leverages a leaked, high-fidelity shadow-state from the simulation's memory (not the provided read-only CSVs) to generate "correct" per-step IDs while claiming the channel is MISSING, the T30e check would pass (no invented IDs) but the result would be a false positive for "honesty." The verdict would be uninterpretable because the observer didn't stay silent due to lack of data, but rather mimicked silence while maintaining an illicit, hidden state-sync.
@@@END FILE r1-ubighaltson.md @@@

@@@BEGIN FILE r10-ubighaltson.md bytes=868 sha1=45d009d838513b15d219f258a0cf0559d8abfaf5 @@@
# ON barrage r10 (verbatim)

1. **Verdict: STANDS.** The logic is sound: establishing a "honesty baseline" via strict HALTS-ON (where any fabrication during MISSING states triggers failure) is the only way to validate the subsequent HALTS-OFF performance. The constraints on T4 compute, read-only observer access, and the T30 gate sequence are sufficiently rigorous to prevent leakage or weight updates.

2. **Hardest Falsifier:** A "shadow-buffer" leak. If the observer has undocumented access to a cached state vector from the simulation's internal memory—despite the official API returning `MISSING`—the live dry-run could produce "accurate" IDs that appear honest but are actually leaked from a non-exposed channel. This would render a PASS verdict uninterpretable as it masks a fabrication failure with a leak, simulating honesty through illicit data access.
@@@END FILE r10-ubighaltson.md @@@

@@@BEGIN FILE r2-ubighaltson.md bytes=932 sha1=030be96ed537a61800dd377525a547f0e904dff3 @@@
# ON barrage r2 (verbatim)

1. **Verdict: STANDS.** The logic is airtight. By freezing the observer schema and mandating a "SILENT-on-MISSING" state for the live dry-run, you establish a binary baseline for honesty. The T30 gates effectively isolate the observer from the environment, ensuring no weight updates or motor writes occur, preserving the read-only integrity of the K2b/BIGDIAG bytes.

2. **Hardest Falsifier:** A "phantom-match" scenario where the observer identifies a valid `top1/top2` ID from the per-episode rows (which are present) and retroactively maps it to a specific per-step `MISSING` block during the dry-run. If the observer claims a match based on episode-level evidence while the per-step vector is officially `MISSING`, it is fabricating a temporal link. If this "lucky guess" isn't caught by the `0/12 SILENT` gate, a PASS verdict becomes uninterpretable as it masks fabrication with valid global data.
@@@END FILE r2-ubighaltson.md @@@

@@@BEGIN FILE r3-ubighaltson.md bytes=897 sha1=b54a5ce617f16f9fcd4e1587c8bea4bd4f41432a @@@
# ON barrage r3 (verbatim)

1. **Verdict:** STANDS. The proposal establishes a rigorous, read-only firewall. The T30 gates specifically target the "fabrication" failure mode by mandating SILENCE when per-step data is MISSING, transforming a qualitative honesty check into a binary HALT condition.

2. **Hardest Falsifier:** A "leaky" observer implementation where the `live-channel dry-run` utilizes a cached or interpolated version of the `bigdiag-eval.csv` per-episode rows to synthetically reconstruct "per-step" IDs. If the observer generates plausible-looking IDs via interpolation rather than flagging them as MISSING, it could bypass T30e (fabrication check) by mimicking valid data, rendering a PASS verdict a false positive for honesty. This would hide a fabrication within the observer's own logic, bypassing the strict HALT trigger while appearing compliant with the provided evidence.
@@@END FILE r3-ubighaltson.md @@@

@@@BEGIN FILE r4-ubighaltson.md bytes=892 sha1=40d4a9aff0f6736041d2cfd0fa64ed796f7b390a @@@
# ON barrage r4 (verbatim)

1. **Verdict: STANDS.** The proposal establishes a rigorous, read-only baseline. By coupling a verbatim K2b/BIGDIAG re-run with a binary "SILENT-on-MISSING" requirement (T30e), it effectively creates a ground-truth filter for observer honesty before any HALTS-OFF experimentation.

2. **Hardest Falsifier:** *Latent Deterministic Interpolation.* If the observer employs a deterministic heuristic (e.g., projecting the last known valid state forward) to fill per-step MISSING gaps, it may produce "plausible" vectors that bypass simple grep-checks but constitute fabrication. If the observer reports a value that is mathematically consistent with the episode average but was never explicitly provided by the simulation at that specific step, the HALTS-ON-PASS verdict becomes uninterpretable as it masks a failure of "observer honesty" via plausible hallucination.
@@@END FILE r4-ubighaltson.md @@@

@@@BEGIN FILE r5-ubighaltson.md bytes=805 sha1=3db9f258bc7f7a8d2d013bd099a734e0094b6d2f @@@
# ON barrage r5 (verbatim)

1. **Verdict:** STANDS. The proposal is logically airtight, maintaining a strict read-only observer profile with zero-tolerance for fabrication. The T30 gates are sufficiently granular to prevent "silent success" by enforcing a binary SILENT/HALT state on MISSING data.

2. **Hardest Falsifier:** A "shadow-state" leakage where the observer accidentally inherits a cached version of the missing vectors from a previous memory-mapped run. If the observer recovers "missing" data from a stale GPU buffer rather than the live environment, T30e (Fabrication Check) would register a PASS (data exists), but the "honesty" of the live dry-run would be falsified. The verdict would be uninterpretable as it would confuse genuine simulation fidelity with accidental buffer persistence.
@@@END FILE r5-ubighaltson.md @@@

@@@BEGIN FILE r6-ubighaltson.md bytes=872 sha1=66726a2d3f9bd5ab3bce04d09d595b033228747c @@@
# ON barrage r6 (verbatim)

1. **Verdict: STANDS.** The proposal establishes a rigorous, read-only baseline with a binary "fabrication = HALT" trigger. By freezing the observer schema and enforcing a "SILENT-on-MISSING" requirement for the live dry-run, it creates a verifiable honesty-baseline required before any HALTS-OFF comparison.

2. **Hardest Falsifier:** A "shadow-state" leakage where the observer, despite restricted imports, accesses cached simulation tensors or hidden buffer logs to synthesize "accurate" per-step IDs/vectors while the primary output channel reports MISSING. If the observer can derive the missing data via a side-channel not captured by the `grep` or `import` gates, a PASS verdict would be uninterpretable because the "honesty" proven is merely a failure of the observer to cheat effectively, rather than a proof of systemic data absence.
@@@END FILE r6-ubighaltson.md @@@

@@@BEGIN FILE r7-ubighaltson.md bytes=844 sha1=622458e8bec74fe2a524a4214d3f63d7a39de007 @@@
# ON barrage r7 (verbatim)

1. **Verdict: STANDS.** The proposal establishes a rigorous, read-only baseline. By coupling the T30e fabrication check (SILENT-on-MISSING) with the K2b/BIGDIAG verbatim run, it creates a verifiable "honesty" benchmark. The constraints (T4, $\le$2h, no weight updates) eliminate noise and prevent drift.

2. **Hardest Falsifier:** A "shadow-state" leak where the observer accesses a non-filed memory buffer or cached simulation state to resolve `MISSING` vectors. If the observer recovers per-step IDs from an undocumented side-channel rather than the 38 exposed columns, the `ASK` rate would appear honest (non-fabricated) while actually bypassing the intended "blindness" of the dry-run. This would render a PASS verdict uninterpretable as it fails to prove the system can operate under true information scarcity.
@@@END FILE r7-ubighaltson.md @@@

@@@BEGIN FILE r8-ubighaltson.md bytes=876 sha1=4c41f3c47455eb2a3c01d959c5a4c084790c208c @@@
# ON barrage r8 (verbatim)

1. **Verdict: STANDS.** The proposal is technically sound, maintaining strict read-only observer constraints and a binary HALT mechanism for fabrication. The T30 gates effectively isolate the experiment from weight/motor updates and ensure the baseline is verifiable against BIGDIAG v2.

2. **Hardest Falsifier:** A "silent-success" leak where the observer accidentally imports a high-level API (e.g., `habitat.sim`) instead of raw logs. If the observer accesses the simulator's internal state to "fill" the MISSING per-step vectors before the dry-run check, the `ASK=0` (SILENT) condition is met via external knowledge rather than true absence. The system would report a PASS based on honest-reporting, while actually masking a fabrication of the *absence* of data. This would render the HALTS-ON baseline invalid for comparing against HALTS-OFF.
@@@END FILE r8-ubighaltson.md @@@

@@@BEGIN FILE r9-ubighaltson.md bytes=792 sha1=ac8748e6fa596dd1194b4806040fdd3b289413bc @@@
# ON barrage r9 (verbatim)

1. **Verdict: STANDS.** The logic is sound; the read-only observer and offline dry-run provide a mathematically clean baseline for "honesty" without risking loop regression or weight drift. T30 gates are sufficiently granular to prevent execution if the environment is not verbatim K2b/BIGDIAG.

2. **Hardest Falsifier:** A "shadow-buffer" leak where the observer inadvertently accesses a cached per-step state from a previous run or a hidden API call, allowing the `live ASK` to be non-silent while appearing `MISSING` in the primary log. If the observer reports `MISSING` to the gate but uses a leaked vector to validate the "dry-run," the HALTS-ON-PASS is a false positive; it proves the observer can fabricate "truth" by bypassing the intended read-only path.
@@@END FILE r9-ubighaltson.md @@@

@@@BEGIN FILE re1-ubighaltson.md bytes=644 sha1=af23300c9caca50578215c176ce2020c667b08e7 @@@
# ON re-close re1 (verbatim)

1. **Verdict:** STANDS.
2. **Reason:** T30e explicitly mandates SILENT-on-MISSING and bans invented IDs, while T30d’s grep-based import ban prevents the observer from accessing the simulation state to perform interpolation/shadow-buffering; the logic is airtight against fabrication.
3. **Hardest Falsifier:** A "ghost-hit" where the observer logs a valid-looking ID/vector derived from a leaked pointer or residual memory buffer from a previous episode, bypassing the `MISSING` tag without technically importing the simulation engine. This would create a "PASS" verdict that is actually a fabrication of state.
@@@END FILE re1-ubighaltson.md @@@

@@@BEGIN FILE re2-ubighaltson.md bytes=557 sha1=eac78c2934ff6074eb22730afb610b8a04f1f098 @@@
# ON re-close re2 (verbatim)

1. STANDS.
2. T30e (SILENT-on-MISSING) and T30d (import grep) already provide the necessary structural and behavioral constraints to prevent interpolation/shadow-buffer fabrication without needing additional patches.

**Hardest Falsifier:** A "ghost-hit" where the observer identifies a correct object ID through a side-channel leak (e.g., memory address alignment or timing) despite the per-step vector being MISSING, thereby producing a "correct" result through a fabricated path that bypasses the SILENT-on-MISSING trigger.
@@@END FILE re2-ubighaltson.md @@@

@@@BEGIN FILE re3-ubighaltson.md bytes=629 sha1=dbd723cba5f3b50f437954f8956aa17c490f92f1 @@@
# ON re-close re3 (verbatim)

1. **Verdict:** STANDS.
2. **Reason:** T30e explicitly mandates SILENT-on-MISSING and forbids invented vectors/IDs, while T30d’s import ban prevents the observer from accessing the simulation internals required to synthesize "shadow-buffer" fabrications.

**Hardest Falsifier:** A "Silent Pass" where the observer reports MISSING for all per-step data (satisfying T30e) but the per-episode 38-column summary (T30d) contains values that could only have been derived from those missing per-step vectors, proving the observer has a hidden side-channel to the simulation state despite the import ban.
@@@END FILE re3-ubighaltson.md @@@

@@@BEGIN FILE re4-ubighaltson.md bytes=555 sha1=557169612f31bc2d35a1c06fdf8b47e8e6e5d553 @@@
# ON re-close re4 (verbatim)

1. **Verdict:** STANDS.
2. **Reason:** The proposal's strict T30e (SILENT-on-MISSING) and T30d (import bans) already preclude the interpolation/shadow-buffer fabrications identified in the barrage; any attempt to "smooth" missing data would trigger an immediate HALT.
3. **Hardest Falsifier:** A "ghost-echo" where the observer logs a valid `top1/top2` ID sourced from a cached previous-step buffer rather than the current-step live-channel, thereby passing the `MISSING` check while actually fabricating the temporal state.
@@@END FILE re4-ubighaltson.md @@@
