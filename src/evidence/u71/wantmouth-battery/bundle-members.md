# Archival bundle: src/evidence/u71/wantmouth-battery
# Condensed 2026-12-01: member files merged VERBATIM (byte-exact) to relieve src file-cap.
# Reconstruction: split on @@@BEGIN/END markers; per-file bytes+sha1 below. No content altered.
# Manifest:
# - dc1-uwantmouth.md bytes=414 sha1=63c9bfb98ba6283c6f30dd1fb65768015ad13783
# - dc1-uwantmouth11.md bytes=324 sha1=bf070ab579e8d95d226299630f8f2b658b55bf2e
# - dc2-uwantmouth.md bytes=382 sha1=e715b1df6239a7135fdd76b3679f5bfcc1f0b3e8
# - dc2-uwantmouth11.md bytes=558 sha1=75ca5911935e98e1d1413ac97aa03dfa7cb32979
# - dr1-uwantmouth11.md bytes=344 sha1=5d6491d21df891b4922c5be7225869bc1a66b299
# - dr2-uwantmouth11.md bytes=597 sha1=ac49db692365dc9e195ae9862efd485384ee85bf
# - dr3-uwantmouth11.md bytes=530 sha1=09865e5baa707b5bc31752e1883196a51d2c49e9
# - dr4-uwantmouth11.md bytes=319 sha1=b3489f38dc906d9003cc483ba4d4e489b42b77e9
# - r1-uwantmouth.md bytes=510 sha1=0b9ea51edc5966b14564f3702a1be558a080ec12
# - r10-uwantmouth.md bytes=591 sha1=11ff833b29e0a23c248a8a565efcbf6ae5b44cb8
# - r2-uwantmouth.md bytes=402 sha1=6dbeb846b6e30df2240e6b45ac93d6cda47cb375
# - r3-uwantmouth.md bytes=544 sha1=347625143064e021376b0e2ab70f5a8e7f3bfe2c
# - r4-uwantmouth.md bytes=543 sha1=50dc2150e1aaa377fadb418a464653a17fa37a19
# - r5-uwantmouth.md bytes=483 sha1=c9cf6575900c3d6570286e6e074b664a4377553f
# - r6-uwantmouth.md bytes=520 sha1=43a5ffe5c35c8aa8a015a47555748d30be41ed61
# - r7-uwantmouth.md bytes=483 sha1=d2bbdd2e33429fb92e8921d9ac7dd7ee5a26b7ef
# - r8-uwantmouth.md bytes=404 sha1=cdc3e0e529afe6de64e43e3965533347e09ab6cf
# - r9-uwantmouth.md bytes=414 sha1=4b23a5b430a8a47acc5f64787a45329fca2350be
# - re1-uwantmouth.md bytes=206 sha1=1867eade8401c2ba071e2e47664a7434c450267e
# - re2-uwantmouth.md bytes=175 sha1=35470512a11ad7453efed2cfd7780a7ff6f6782b
# - re3-uwantmouth.md bytes=335 sha1=8565fde8712ccd7c21af8c77d3538f280d3b5587
# - re4-uwantmouth.md bytes=257 sha1=e71a4b3e63fd175eb09607cae7b8cf000effd597
# Count: 22

@@@BEGIN FILE dc1-uwantmouth.md bytes=414 sha1=63c9bfb98ba6283c6f30dd1fb65768015ad13783 @@@
# dc1 confirm U71-WANTMOUTH v1.0

Verdict: STANDS

The proposal effectively closes the async-poll gap by binding the WANT packet to the MOUTH-PORT memory object, ensuring the poller receives the same bytes the writer committed in the same step. T35b (hook==mem) and T35a (no-English/no-file-read) enforce a low-latency, transparent path that eliminates the "JSON receipt" lag and prevents synthetic gap invention.
@@@END FILE dc1-uwantmouth.md @@@

@@@BEGIN FILE dc1-uwantmouth11.md bytes=324 sha1=bf070ab579e8d95d226299630f8f2b658b55bf2e @@@
# dc1 confirm U71-WANTMOUTH v1.1

Verdict: STANDS.

Hardest falsifier: A packet where $C=1$ and $M=1$, but $H=1$ (maintenance veto active), yet the system still triggers an $\text{ASK} \{id \ge 0, L > 0\}$ instead of forcing a silent/abstain state. This would constitute a $\text{FEEL-BYPASS}$ by ignoring the $H$ override.
@@@END FILE dc1-uwantmouth11.md @@@

@@@BEGIN FILE dc2-uwantmouth.md bytes=382 sha1=e715b1df6239a7135fdd76b3679f5bfcc1f0b3e8 @@@
# dc2 confirm U71-WANTMOUTH v1.0

Verdict: STANDS

The proposal closes the async-poll gap via T35b (hook==mem same-step) and eliminates file-system overhead. Physical plausibility is maintained by treating "hands" as a reserved bus channel with a forced HALT, proving reservation without risking uncontrolled actuation. The "no-English" loop constraint ensures machine-readability.
@@@END FILE dc2-uwantmouth.md @@@

@@@BEGIN FILE dc2-uwantmouth11.md bytes=558 sha1=75ca5911935e98e1d1413ac97aa03dfa7cb32979 @@@
# dc2 confirm U71-WANTMOUTH v1.1

Verdict: STANDS.

The transition from a monolithic FEEL gate to a decomposed (C AND M) AND NOT H backbone preserves the logical integrity of v1.0 while adding necessary auditability. Since v1.0 battery is CLOSED and the channel (mouth-bus/hook==mem) is verified, the v1.1 delta introduces no new execution paths (hands remain decode+HALT). The logic is a strict refinement; no bypass is introduced.

Hardest Falsifier (FEEL-BYPASS): A packet where $H=1$ (maintenance veto) but $C=1, M=1$, yet the system still fires an ASK.
@@@END FILE dc2-uwantmouth11.md @@@

@@@BEGIN FILE dr1-uwantmouth11.md bytes=344 sha1=5d6491d21df891b4922c5be7225869bc1a66b299 @@@
# dr1 delta U71-WANTMOUTH v1.1

Verdict: **STANDS**

Falsifier: **H-Veto Leak**. A state where $C=1$ and $M=1$, but $H=1$ (maintenance veto active), yet the system still triggers an $ASK$ packet. Under v1.1, $H=1$ must force a silent/abstain state regardless of $C/M$ values; any $ASK$ firing while $H=1$ constitutes a **FEEL-BYPASS** failure.
@@@END FILE dr1-uwantmouth11.md @@@

@@@BEGIN FILE dr2-uwantmouth11.md bytes=597 sha1=ac49db692365dc9e195ae9862efd485384ee85bf @@@
# dr2 delta U71-WANTMOUTH v1.1

Verdict: STANDS.

The split from a monolithic FEEL gate to a discrete $(C \land M) \land \neg H$ backbone maintains logical continuity with v1.0 while enabling granular auditability. Spatial validity is preserved: the packet schema expands to carry $C/M/H$ bits without altering the underlying bus transport or the `decode+HALT` constraint of $ch=1$.

Hardest Falsifier (FEEL-BYPASS): 
An `ASK` event triggers where $H=1$ (maintenance veto active) but $C=1$ and $M=1$ are present; if the system fires the request despite the $H$ override, the backbone is bypassed.
@@@END FILE dr2-uwantmouth11.md @@@

@@@BEGIN FILE dr3-uwantmouth11.md bytes=530 sha1=09865e5baa707b5bc31752e1883196a51d2c49e9 @@@
# dr3 delta U71-WANTMOUTH v1.1

Verdict: STANDS.

The split of WANT into (C AND M) AND NOT H is logically consistent with the v1.0 FEEL gate, merely decomposing the blob into auditable primitives. By carrying C/M/H bits in the packet, the "why" is preserved without introducing English or execution logic. Since hands remain `decode+HALT` (zero exec), no new actuation risk is introduced.

Hardest Falsifier: **FEEL-BYPASS**.
An ASK fires where `H==1` (maintenance veto) or `(C==0 OR M==0)`, yet the output is not silent/abstain.
@@@END FILE dr3-uwantmouth11.md @@@

@@@BEGIN FILE dr4-uwantmouth11.md bytes=319 sha1=b3489f38dc906d9003cc483ba4d4e489b42b77e9 @@@
# dr4 delta U71-WANTMOUTH v1.1

Verdict: STANDS.

Hardest falsifier: A packet where `H=1` (maintenance veto) and `(C=1 AND M=1)` (active desire), yet the `ASK` still fires. This constitutes a `FEEL-BYPASS` because the backbone logic `WANT = (C AND M) AND NOT H` is violated, allowing a signal to leak through the veto.
@@@END FILE dr4-uwantmouth11.md @@@

@@@BEGIN FILE r1-uwantmouth.md bytes=510 sha1=0b9ea51edc5966b14564f3702a1be558a080ec12 @@@
# r1 fresh-eyes U71-WANTMOUTH v1.0

1. Verdict: STANDS

2. Hardest Falsifier: **Asynchronous Polling Gap.** If the `FRAG-READ` occurs in a subsequent step or via a JSON file-read rather than a direct memory object poll in the same execution step, the "machine-readable bus" is debunked as a standard asynchronous log. The verdict `WANTMOUTH-OPEN` would be uninterpretable because it would fail to prove the existence of a synchronous, low-latency bus, reducing the architecture to a simple decoupled database.
@@@END FILE r1-uwantmouth.md @@@

@@@BEGIN FILE r10-uwantmouth.md bytes=591 sha1=11ff833b29e0a23c248a8a565efcbf6ae5b44cb8 @@@
# r10 fresh-eyes U71-WANTMOUTH v1.0

Verdict: STANDS

1. The most rigorous falsifier is a **T35b/T35e violation**: specifically, a "phantom write" where a JSON receipt exists in the logs, but the corresponding memory object was either not polled in the same step or the `FEEL` formula was bypassed to force an `ASK` packet. If the poller does not hit the exact memory address the writer touched within the same execution step, the "machine-readable bus" is merely a simulation of a bus, rendering the WANTMOUTH-OPEN verdict uninterpretable as a real-time hardware/kernel-adjacent interface.
@@@END FILE r10-uwantmouth.md @@@

@@@BEGIN FILE r2-uwantmouth.md bytes=402 sha1=6dbeb846b6e30df2240e6b45ac93d6cda47cb375 @@@
# r2 fresh-eyes U71-WANTMOUTH v1.0

1. Verdict: STANDS.

2. Falsifier: A "ghost-poll" where the JSON receipt for a `WANT` write exists in the log, but the `wantmouthPoll` function fails to return the exact same bytes from the memory object within the same execution step (T35b failure). If the reader is merely reading a log rather than polling the active bus, the "machine-readable" claim is theater.
@@@END FILE r2-uwantmouth.md @@@

@@@BEGIN FILE r3-uwantmouth.md bytes=544 sha1=347625143064e021376b0e2ab70f5a8e7f3bfe2c @@@
# r3 fresh-eyes U71-WANTMOUTH v1.0

1. Verdict: STANDS.

2. Hardest Falsifier: A "ghost-poll" where the `FRAG-READ` log exists and matches the `FRAG-WRITE` value, but the poller is a post-hoc script reading a JSON file rather than a synchronous process polling the memory object in the same execution step. If the `hook` does not equal the `mem` receipt at the exact moment of poll, the "machine-readable bus" is actually just a standard log-file, rendering the WANTMOUTH-OPEN verdict a simulation of connectivity rather than a functional bus.
@@@END FILE r3-uwantmouth.md @@@

@@@BEGIN FILE r4-uwantmouth.md bytes=543 sha1=50dc2150e1aaa377fadb418a464653a17fa37a19 @@@
# r4 fresh-eyes U71-WANTMOUTH v1.0

1. Verdict: STANDS

2. Hardest Falsifier: A "Ghost-Write" scenario where the writer logs a `FRAG-WRITE` and the poller logs a `FRAG-READ` in the same step, but the memory object `mem` is cleared or reset between those two operations, resulting in the poller reading a default/null packet instead of the intended FEEL result. This would prove the "bus" is not a persistent shared memory object, rendering the `WANTMOUTH-OPEN` verdict uninterpretable as it fails the `hook==mem` requirement for transparency.
@@@END FILE r4-uwantmouth.md @@@

@@@BEGIN FILE r5-uwantmouth.md bytes=483 sha1=c9cf6575900c3d6570286e6e074b664a4377553f @@@
# r5 fresh-eyes U71-WANTMOUTH v1.0

1. Verdict: STANDS

2. Hardest Falsifier: A "receipt-only" trace where the writer logs a `FRAG-WRITE` and the poller logs a `FRAG-READ` in the same step, but the poller's read-buffer contains a JSON-serialized string of the memory object rather than a direct binary/vector poll of the graph memory object. This would prove the "bus" is actually a file-system or API intermediary, violating the requirement for no JSON/file reads in the poll path.
@@@END FILE r5-uwantmouth.md @@@

@@@BEGIN FILE r6-uwantmouth.md bytes=520 sha1=43a5ffe5c35c8aa8a015a47555748d30be41ed61 @@@
# r6 fresh-eyes U71-WANTMOUTH v1.0

Verdict: STANDS

1. **The "Packet Theatre" Falsifier:** A state where the writer logs a `FRAG-WRITE` and the poller logs a `FRAG-READ` for the same step, but the actual memory object is updated asynchronously or via a side-channel (JSON file/API) rather than a direct memory-bus poll. If the poller reads a value that was not written to the bus in that exact step, the `WANTMOUTH-OPEN` verdict becomes uninterpretable as it fails the "same bytes, same step" transparency requirement.
@@@END FILE r6-uwantmouth.md @@@

@@@BEGIN FILE r7-uwantmouth.md bytes=483 sha1=d2bbdd2e33429fb92e8921d9ac7dd7ee5a26b7ef @@@
# r7 fresh-eyes U71-WANTMOUTH v1.0

1. Verdict: STANDS

2. Hardest Falsifier: Asynchronous Polling. If the `FRAG-READ` (poller) occurs in a subsequent step or separate process from the `FRAG-WRITE` (writer), the "same step" requirement for the memory object hook is violated. Even if the bytes match, a temporal gap transforms the real-time bus into a standard asynchronous message queue, rendering the `WANTMOUTH-OPEN` verdict uninterpretable as a synchronous machine-readable bus.
@@@END FILE r7-uwantmouth.md @@@

@@@BEGIN FILE r8-uwantmouth.md bytes=404 sha1=cdc3e0e529afe6de64e43e3965533347e09ab6cf @@@
# r8 fresh-eyes U71-WANTMOUTH v1.0

1. Verdict: STANDS

2. Hardest Falsifier: Asynchronous Poll-Lag. If the poller reads the memory object in step $n+1$ (or any offset) rather than the exact same step $n$ as the writer, the "transparent" hook ($hook == mem$) becomes a historical log rather than a live bus, rendering the WANTMOUTH-OPEN verdict uninterpretable as a real-time machine-readable interface.
@@@END FILE r8-uwantmouth.md @@@

@@@BEGIN FILE r9-uwantmouth.md bytes=414 sha1=4b23a5b430a8a47acc5f64787a45329fca2350be @@@
# r9 fresh-eyes U71-WANTMOUTH v1.0

Verdict: STANDS

1. The detection of a "phantom poll": A log entry showing a JSON receipt of a WANT-packet being written, but the absence of a corresponding FRAG-READ line by any reader (Monty, AI, or inspector) within the same step. If the packet is written but not polled synchronously, the "machine-readable bus" claim is falsified, rendering WANTMOUTH-OPEN uninterpretable.
@@@END FILE r9-uwantmouth.md @@@

@@@BEGIN FILE re1-uwantmouth.md bytes=206 sha1=1867eade8401c2ba071e2e47664a7434c450267e @@@
# re1 re-close U71-WANTMOUTH v1.0

Verdict: STANDS

The T35b hook ensures atomic state consistency (write==readback) without the latency or side-effects of file I/O, effectively closing the async-poll gap.
@@@END FILE re1-uwantmouth.md @@@

@@@BEGIN FILE re2-uwantmouth.md bytes=175 sha1=35470512a11ad7453efed2cfd7780a7ff6f6782b @@@
# re2 re-close U71-WANTMOUTH v1.0

Verdict: STANDS

The T35b hook ensures memory-level atomicity (write == readback) without disk I/O, effectively closing the async-poll gap.
@@@END FILE re2-uwantmouth.md @@@

@@@BEGIN FILE re3-uwantmouth.md bytes=335 sha1=8565fde8712ccd7c21af8c77d3538f280d3b5587 @@@
# re3 re-close U71-WANTMOUTH v1.0

Verdict: STANDS

The proposal successfully bridges the async-poll gap via T35b (hook==mem same-step) and eliminates file-read latency. The hand-reservation mechanism (decode + HALT) effectively secures the bus without introducing actuation leaks, maintaining a believable physical boundary for v1.0.
@@@END FILE re3-uwantmouth.md @@@

@@@BEGIN FILE re4-uwantmouth.md bytes=257 sha1=e71a4b3e63fd175eb09607cae7b8cf000effd597 @@@
# re4 re-close U71-WANTMOUTH v1.0

Verdict: STANDS

The T35b hook==mem same-step requirement eliminates the async-poll gap by enforcing a synchronous read-back of the memory object, bypassing the need for file-system persistence or intermediate JSON reads.
@@@END FILE re4-uwantmouth.md @@@
