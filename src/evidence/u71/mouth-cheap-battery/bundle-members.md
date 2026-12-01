# Archival bundle: src/evidence/u71/mouth-cheap-battery
# Condensed 2026-12-01: member files merged VERBATIM (byte-exact) to relieve src file-cap.
# Reconstruction: split on @@@BEGIN/END markers; per-file bytes+sha1 below. No content altered.
# Manifest:
# - dc1-umcheap.md bytes=242 sha1=4f76bd7cc6e7d3d4ce177b72860473c01e76f529
# - dc2-umcheap.md bytes=396 sha1=805d51c42b58a8a3ca9885c1300522d313fc3262
# - r1-umcheap.md bytes=873 sha1=81dcbfb997c489fa1b3cbd6d8a607122b63147a3
# - r10-umcheap.md bytes=916 sha1=569209cd4c43bb2b4062f68c940242c157fbafa0
# - r2-umcheap.md bytes=839 sha1=3f5c91af98961119c86fbc812c08a378ca0589ac
# - r3-umcheap.md bytes=1156 sha1=e2f42dd926d7bad0a4327fa35ccdea133a7cf85f
# - r4-umcheap.md bytes=588 sha1=e6173d4d1f2489c0cadd48a82fbb211ee885107b
# - r5-umcheap.md bytes=765 sha1=163619ee529b8d98d5f662cd656e1180f30f45f4
# - r6-umcheap.md bytes=886 sha1=fcb2f51ff1cd3e11913e477e09ec5de3ddd890b5
# - r7-umcheap.md bytes=881 sha1=4d8927e12f20715c8e26b360da8a790f0dbeb978
# - r8-umcheap.md bytes=1033 sha1=0088bd0a08fcb6f7315459e030807acebe30e4d0
# - r9-umcheap.md bytes=556 sha1=9759e10b17d86ad704bf98481c074d566d209ee2
# - re1-umcheap.md bytes=907 sha1=fe07c536d6e1278f7a0b3b45834def4983625daa
# - re2-umcheap.md bytes=950 sha1=fe0f7ba9ad8e798a7f31eed74984317846520c6b
# - re3-umcheap.md bytes=833 sha1=a22f38154c1016f1ec6e2f9c589921335247cbbd
# - re4-umcheap.md bytes=745 sha1=b95302b563f70fbd91aa4b169cf93c15b5a84488
# Count: 16

@@@BEGIN FILE dc1-umcheap.md bytes=242 sha1=4f76bd7cc6e7d3d4ce177b72860473c01e76f529 @@@
# Mouth-cheap v1.0 confirm dc1

CONSISTENT.

1. STANDS.
2. Falsifier: The inspector reads the JSON receipt file instead of polling the graph memory directly, transforming a memory-channel proof into a simple file-log check (Channel Theatre).
@@@END FILE dc1-umcheap.md @@@

@@@BEGIN FILE dc2-umcheap.md bytes=396 sha1=805d51c42b58a8a3ca9885c1300522d313fc3262 @@@
# Mouth-cheap v1.0 confirm dc2

CONSISTENT.

1. **The "Ghost-Poll" Falsifier:** The inspector logs a "successful read" of the label-id and health status, but the underlying memory address being polled is actually a hardcoded constant or a mirror of the JSON receipt, rather than a live read from the mouth-port's graph memory. This would render the "transparent channel" a theatrical simulation.
@@@END FILE dc2-umcheap.md @@@

@@@BEGIN FILE r1-umcheap.md bytes=873 sha1=81dcbfb997c489fa1b3cbd6d8a607122b63147a3 @@@
# Mouth-cheap v1.0 barrage r1

1. **Verdict:** STANDS. The logic is sound; it isolates the "channel" (the mechanism of transporting label-ids and health metrics) from the "intelligence" (the actual weights/models), treating the latter as a frozen stub. By using a local CPU build and strict T28 gates, it eliminates Kaggle/compute noise and proves the plumbing works before the "Big rewire" risk is taken.

2. **Hardest Falsifier:** The "Receipt Paradox." If the `INSPECTOR` merely reads the JSON receipt to verify the output, rather than polling the graph memory *directly* at the same step as the mouth-write, the "transparent channel" is a fiction. If the hook log fails to show a memory-address read—and instead shows a file-system read of the JSON—the verdict `MOUTH-CHEAP-OPEN` is uninterpretable as a proof of channel integrity; it is merely a proof of logging.
@@@END FILE r1-umcheap.md @@@

@@@BEGIN FILE r10-umcheap.md bytes=916 sha1=569209cd4c43bb2b4062f68c940242c157fbafa0 @@@
# Mouth-cheap v1.0 barrage r10

1. **Verdict:** STANDS. The proposal is technically sound, logically gated, and maintains strict firewalling between the stub and the "Big" implementation. It correctly identifies the primary risk: proving the *mechanism* of the channel without relying on the *convenience* of a JSON log.

2. **Hardest Falsifier:** **The "Shadow-Read" Fallacy.** 
A verdict of `MOUTH-CHEAP-OPEN` becomes uninterpretable if the Inspector's poll hook is implemented as a wrapper that simply reads the JSON receipt and writes it back into graph memory *immediately prior* to the poll. This would create "channel theatre" where the memory looks populated, but the actual data-path is just a JSON-to-Memory mirror. To falsify this, the T28b hook must prove the Inspector polls a memory address that is physically/logically unreachable by the JSON writer, ensuring the "mouth" wrote directly to the graph.
@@@END FILE r10-umcheap.md @@@

@@@BEGIN FILE r2-umcheap.md bytes=839 sha1=3f5c91af98961119c86fbc812c08a378ca0589ac @@@
# Mouth-cheap v1.0 barrage r2

1. **Verdict:** STANDS. The proposal is logically sound, physically plausible (local CPU/numpy-equivalent JS), and properly gated. It successfully isolates the "cheap" channel verification from the "big" compute risks, ensuring the inspector's polling mechanism is validated before any expensive rewire is attempted.

2. **Hardest Falsifier:** **T28b (Readback Hook) Failure.** If the inspector's log shows it is reading the JSON receipt *after* the process exits, rather than polling the graph memory *during* the same execution step, the "transparent channel" is actually just a standard file-write. This would render a MOUTH-CHEAP-OPEN verdict uninterpretable as "channel theatre," because the proven path would be `Mouth → Disk → Inspector` rather than the required `Mouth → Memory → Inspector`.
@@@END FILE r2-umcheap.md @@@

@@@BEGIN FILE r3-umcheap.md bytes=1156 sha1=e2f42dd926d7bad0a4327fa35ccdea133a7cf85f @@@
# Mouth-cheap v1.0 barrage r3

1. **Verdict:** STANDS. 
The proposal successfully decouples the "Big Rewire" risk by establishing a low-cost, local-CPU proof of concept. It correctly identifies the critical failure point of previous iterations: the gap between a log file existing (JSON receipt) and a consumer actually polling that memory address in-process (Inspector hook). By gating the verdict on T28b (readback poll), it moves from "logging" to "channeling."

2. **Hardest Falsifier:** 
**The "Ghost-Writer" Paradox.** 
If the `inspector` polls the memory and finds the correct `label-id` + `health`, but the `mouth` module was actually writing to a temporary buffer that the `inspector` is simply echoing back (rather than reading from the shared graph memory state), the channel is an illusion. To falsify MOUTH-CHEAP-OPEN, one would prove that the `inspector` is reading a *mirrored* copy of the input rather than the *transformed* state in the actual memory store. If the hook log proves the read occurred, but the memory address is local to the inspector and not the mouth-port, the "transparent channel" is actually just a local variable swap.
@@@END FILE r3-umcheap.md @@@

@@@BEGIN FILE r4-umcheap.md bytes=588 sha1=e6173d4d1f2489c0cadd48a82fbb211ee885107b @@@
# Mouth-cheap v1.0 barrage r4

1. **Verdict:** STANDS. 

2. **Falsifier:** The "JSON-Shadow" failure. If the inspector's poll hook retrieves the label-id and health from the JSON receipt file rather than direct graph memory (RAM/Object store), the channel is not "transparent"—it is merely a file-logger. To be MOUTH-CHEAP-OPEN, the inspector must prove a direct memory read (pointer/key access) at the same execution step, independent of the disk-write latency or file-system presence. If `T28b` cannot distinguish between a memory read and a file read, the result is channel theatre.
@@@END FILE r4-umcheap.md @@@

@@@BEGIN FILE r5-umcheap.md bytes=765 sha1=163619ee529b8d98d5f662cd656e1180f30f45f4 @@@
# Mouth-cheap v1.0 barrage r5

1. **Verdict:** STANDS.
The logic is airtight: it isolates the "expensive" Big Rewire by first proving the plumbing (readout + health + lie-catch) on a zero-cost local stub. The T28 gates are sufficiently restrictive to prevent "channel theatre."

2. **Hardest Falsifier:** **The "Log-Only" Bypass.** 
If the `inspector` code path is modified to read the JSON receipt rather than polling the graph memory directly, the proof of a "transparent channel" collapses. If the inspector consumes the same data the human sees (JSON) rather than the raw memory state, you haven't proven a programmatic channel; you've just proven you can write a text file. T28b (the poll hook) is the only thing preventing this from being a superficial demo.
@@@END FILE r5-umcheap.md @@@

@@@BEGIN FILE r6-umcheap.md bytes=886 sha1=fcb2f51ff1cd3e11913e477e09ec5de3ddd890b5 @@@
# Mouth-cheap v1.0 barrage r6

1. **Verdict: STANDS.**
The logic is sound. By decoupling the "Big rewire" and restricting v1.0 to a local CPU stub, you eliminate compute risk. The use of a "graph memory" poll by the Inspector (rather than a JSON parse) correctly validates the channel architecture rather than just the output.

2. **Hardest Falsifier: The "Ghost-Read" Loophole.**
The verdict `MOUTH-CHEAP-OPEN` becomes uninterpretable if the Inspector's "poll" is actually just reading from the JSON receipt file via a filesystem hook, rather than accessing the raw memory address of the graph store. If the "memory" being polled is actually just a serialized string written to disk, you haven't proven a transparent channel; you've just built a file-logger. To prevent this, T28b must prove the Inspector accesses a non-persistent memory pointer before the JSON receipt is finalized.
@@@END FILE r6-umcheap.md @@@

@@@BEGIN FILE r7-umcheap.md bytes=881 sha1=4d8927e12f20715c8e26b360da8a790f0dbeb978 @@@
# Mouth-cheap v1.0 barrage r7

1. **Verdict:** STANDS.
The logic is tight; it isolates the "plumbing" (the transparent channel) from the "intelligence" (the model weights/compute) by using a local CPU stub. By requiring the `INSPECTOR` to poll graph memory rather than reading a JSON log, you eliminate "channel theatre" and prove the consumer pattern is actually functional before risking the Big Rewire.

2. **Hardest Falsifier:**
A **T28b Readback Failure**. If the `INSPECTOR` hook log shows the system is relying on the JSON receipt to determine the label/health—rather than extracting that data directly from the shared graph memory address—the "transparent channel" is a fiction. In this scenario, the JSON is the primary data source and the memory is a ghost; the verdict would be `BLOCKED` because the Big Rewire requires a direct-memory consumer pattern to function.
@@@END FILE r7-umcheap.md @@@

@@@BEGIN FILE r8-umcheap.md bytes=1033 sha1=0088bd0a08fcb6f7315459e030807acebe30e4d0 @@@
# Mouth-cheap v1.0 barrage r8

1. **Verdict:** STANDS.
The logic is sound: it decouples the "channel" (the mechanism of passing IDs and health metrics) from the "brain" (the expensive compute/Big rewire). By forcing the inspector to poll memory directly rather than reading a JSON log, you prove the plumbing works before investing in the pump. The T28 gates provide a rigorous, binary pass/fail for the stub.

2. **Hardest Falsifier:** **The "Log-Siphon" Bypass.**
The most likely failure is *channel theatre*: the system writes the results to a JSON file, and the inspector—instead of polling the graph memory as specified—simply reads that JSON file to report a "success." If the inspector code path does not explicitly trigger a memory-read event (proven via hook log) that is temporally and spatially distinct from the JSON write, the "transparent channel" is an illusion. The verdict MOUTH-CHEAP-OPEN would be uninterpretable because it wouldn't prove the memory-store pattern, only that the program can write a text file.
@@@END FILE r8-umcheap.md @@@

@@@BEGIN FILE r9-umcheap.md bytes=556 sha1=9759e10b17d86ad704bf98481c074d566d209ee2 @@@
# Mouth-cheap v1.0 barrage r9

1. **Verdict:** STANDS.

2. **Hardest Falsifier:** The "Receipt Fallacy." If the inspector verifies the label-id and health by reading the JSON receipt rather than polling the graph memory directly in-process, the "transparent channel" is merely a log file. To be interpretable as OPEN, the hook log must prove the inspector accessed the memory address *before* the JSON was written to disk. If the read-step and the write-step are decoupled or sequential via a file-system buffer, the channel is theatrical, not functional.
@@@END FILE r9-umcheap.md @@@

@@@BEGIN FILE re1-umcheap.md bytes=907 sha1=fe07c536d6e1278f7a0b3b45834def4983625daa @@@
# Mouth-cheap v1.0 re-close re1

1. **Verdict: STANDS.** 
The proposal is technically sound, logically gated, and maintains strict firewalling between the stub demo and the "Big rewire." The use of a frozen-bar local build with specific seeds prevents data leakage or compute-creep.

2. **Hardest Falsifier: "Log-Sourcing" (The Receipt Fallacy).**
The verdict `MOUTH-CHEAP-OPEN` becomes uninterpretable if the Inspector's "read" is verified via the JSON receipt rather than a direct memory-address poll. If the Inspector reads the *output file* (the receipt) instead of the *graph memory* (the state), you have proven a file-write operation, not a transparent channel. To avoid "channel theatre," the hook log must prove the Inspector accessed the memory store *before* the JSON was serialized/flushed to disk. If the poll happens post-receipt, the channel is not transparent; it is just a standard logger.
@@@END FILE re1-umcheap.md @@@

@@@BEGIN FILE re2-umcheap.md bytes=950 sha1=fe0f7ba9ad8e798a7f31eed74984317846520c6b @@@
# Mouth-cheap v1.0 re-close re2

1. **Verdict:** STANDS. 
The logic is airtight: you are isolating the "plumbing" (ID+Health transmission) from the "intelligence" (the actual model) by using a local CPU stub. By forcing the Inspector to poll graph memory rather than a JSON file, you eliminate "receipt theatre" and prove the consumer-pattern validity before committing to the Big Rewire.

2. **Hardest Falsifier:** **The "Ghost-Write" Bypass.**
If the Inspector's hook log shows a successful poll of `label-id + health`, but the timestamps or memory addresses reveal the Inspector is reading a *pre-cached* or *hardcoded* value rather than a value written by the Mouth-module during the active T28 cycle. If the Inspector reads the correct answer but the Mouth never actually wrote it to the shared memory segment in real-time, the "transparent channel" is an illusion—the JSON is a receipt for a transaction that never actually crossed the wire.
@@@END FILE re2-umcheap.md @@@

@@@BEGIN FILE re3-umcheap.md bytes=833 sha1=a22f38154c1016f1ec6e2f9c589921335247cbbd @@@
# Mouth-cheap v1.0 re-close re3

1. **Verdict:** STANDS. The logic is internally consistent; it isolates the transport layer (channel) from the intelligence layer (weights) by using a local CPU stub and frozen bars. By requiring the inspector to poll graph memory rather than a JSON file, it successfully eliminates "receipt theatre."

2. **Hardest Falsifier:** **The "Ghost Read" (T28b failure).** If the inspector's hook log shows the `label-id` and `health` were retrieved *after* the JSON receipt was written to disk (or via a separate file-read call) rather than as a simultaneous atomic poll of the graph memory, the "transparent channel" claim is falsified. The build would be BLOCKED because it proves the system is relying on standard I/O rather than the specific memory-mapped consumer pattern required for the Big rewire.
@@@END FILE re3-umcheap.md @@@

@@@BEGIN FILE re4-umcheap.md bytes=745 sha1=b95302b563f70fbd91aa4b169cf93c15b5a84488 @@@
# Mouth-cheap v1.0 re-close re4

1. **Verdict:** STANDS. 
The proposal is logically airtight, physically plausible (local CPU/numpy), and correctly gated. It solves the "theatre" problem by decoupling the human-readable JSON receipt from the machine-readable graph memory poll.

2. **Hardest Falsifier:** **T28b (The Poll Gap).** 
The verdict remains uninterpretable if the Inspector's "poll" is merely a function call that reads the JSON file instead of direct memory access. If the Inspector reads the JSON receipt to verify the label, the "transparent channel" is a simulation (theatre), not a functional memory-store implementation. Proof of a direct memory-pointer read—bypassing the filesystem—is the only way to validate the channel.
@@@END FILE re4-umcheap.md @@@
