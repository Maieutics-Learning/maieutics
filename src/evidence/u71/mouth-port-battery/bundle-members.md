# Archival bundle: src/evidence/u71/mouth-port-battery
# Condensed 2026-12-01: member files merged VERBATIM (byte-exact) to relieve src file-cap.
# Reconstruction: split on @@@BEGIN/END markers; per-file bytes+sha1 below. No content altered.
# Manifest:
# - dc1-umport.md bytes=450 sha1=a66c8f2a4695ffa4207debd53bbed97b1185a4c7
# - dc2-umport.md bytes=353 sha1=17a297d84b651618da2653dad1277cb4859ff7e3
# - r1-umport.md bytes=729 sha1=a7048ebf90c19b5a38aa970f0f8ee5dc2fcb0862
# - r10-umport.md bytes=868 sha1=871b744df8aa01dd6c3418c8e348ac8cc56ff2b4
# - r2-umport.md bytes=759 sha1=936c6316ce784caf2df6dfc3278aa42729b242e1
# - r3-umport.md bytes=844 sha1=26582a5994c331682e9bd8a0066d7fcea14e5b96
# - r4-umport.md bytes=734 sha1=0edf31de250485d36dd24be4f9d260070a18b9b9
# - r5-umport.md bytes=523 sha1=83508f2e9c121690311402883346211991288467
# - r6-umport.md bytes=757 sha1=199fb174b8a20986d374b9f480309c23d8858b50
# - r7-umport.md bytes=915 sha1=be581a6e6368213010f0477bfc71534d9cc7fc46
# - r8-umport.md bytes=810 sha1=105c66d4134fc37c95cf7ed6d2258f5d64b264c4
# - r9-umport.md bytes=719 sha1=89e0a41cdec370d2183a92cbfdc91ba14f656a84
# - re1-umport.md bytes=669 sha1=8538462653160367c4ccea3866e1faea4afb97c1
# - re2-umport.md bytes=620 sha1=15212a7dfd4d1a2e135e03a2f36d09a104ce2f22
# - re3-umport.md bytes=630 sha1=56a16249e1829c931e4f307590aed64846cade63
# - re4-umport.md bytes=575 sha1=bb4cc9cfb3f4f79983b563b8edc856ff4e9b2a96
# Count: 16

@@@BEGIN FILE dc1-umport.md bytes=450 sha1=a66c8f2a4695ffa4207debd53bbed97b1185a4c7 @@@
# mport v1.0 confirm dc1

Review confirmed. Premise + Proposal v1.0 CONSISTENT. Battery closed, no patch.

1. Verdict: **STANDS**.
2. Hardest Falsifier: **T18b (Readback)**. If the motor policy/updater conditions on the JSON log rather than the raw numeric label-id/health vector in graph memory, the "transparent" claim is falsified as transparency theatre.

Proceed to countersign $\rightarrow$ execute sequence. No compute/push until order + PAT.
@@@END FILE dc1-umport.md @@@

@@@BEGIN FILE dc2-umport.md bytes=353 sha1=17a297d84b651618da2653dad1277cb4859ff7e3 @@@
# mport v1.0 confirm dc2

1. STANDS. 
2. Hardest falsifier: **T18b (Readback) failure**. If the updater/motor policy conditions on the JSON log rather than the direct memory address of the `label-id+health` vector, the port is "transparency theatre" and the verdict must be BLOCKED.

CONFIRM CONSISTENT. Battery closed, no patch. Ready for countersign.
@@@END FILE dc2-umport.md @@@

@@@BEGIN FILE r1-umport.md bytes=729 sha1=a7048ebf90c19b5a38aa970f0f8ee5dc2fcb0862 @@@
# mport v1.0 barrage r1

1. STANDS. The proposal maintains a strict firewall between stub prototypes and Big Monty assets, utilizing a clean-room wiring approach that avoids weight contamination while enforcing numeric-only loop communication. The T18 transparency suite effectively mitigates "English-in-the-loop" leakage.

2. The hardest falsifier is a **T18b readback failure**: if the motor policy conditions on the JSON receipt (via a hidden file-read or string-parse) rather than the direct memory-mapped EvidenceGraphLM vectors, the "transparency" is theater. If the loop requires the JSON to function, the port is not transparent; it is merely a logged external call, rendering a MOUTH-PORT-OPEN verdict uninterpretable.
@@@END FILE r1-umport.md @@@

@@@BEGIN FILE r10-umport.md bytes=868 sha1=871b744df8aa01dd6c3418c8e348ac8cc56ff2b4 @@@
# mport v1.0 barrage r10

1. **STANDS**. The proposal maintains strict operational isolation, prevents "leakage" of stub weights into the Big Monty environment, and enforces a rigorous "no-English-in-loop" constraint via T18. The transition from CPU feasibility to GPU is correctly gated, and the use of EvidenceGraphLM as the data source ensures the fragment is a readout mechanism rather than a generative or training modification.

2. **Falsifier**: A "Shadow-Input" leak. If the motor policy or hypotheses updater conditions its actions on the JSON receipt file rather than the raw label-id/health vectors in graph memory, the "transparency" is theater. To falsify, one would need to prove that deleting the JSON log—while keeping the graph memory intact—changes the agent's behavioral output. If the agent fails without the JSON, the port is not transparent.
@@@END FILE r10-umport.md @@@

@@@BEGIN FILE r2-umport.md bytes=759 sha1=936c6316ce784caf2df6dfc3278aa42729b242e1 @@@
# mport v1.0 barrage r2

1. **STANDS**. The proposal is technically sound, emphasizing a clean-room fragment port and strict decoupling of the JSON receipt from the control loop. The T18 transparency gates and CPU-first feasibility arm provide a rigorous path to verification without risking regression of the Big Monty baseline.

2. **Falsifier**: A "leaky" T18a/b result where the motor policy or updater conditions on the presence/absence of a JSON log entry (or a specific English string within it) rather than the raw numeric label-id and health vector stored in graph memory. If the loop's behavior changes based on the human-readable receipt, the "transparency" is theatre, rendering any MOUTH-PORT-OPEN verdict uninterpretable as a pure numeric port.
@@@END FILE r2-umport.md @@@

@@@BEGIN FILE r3-umport.md bytes=844 sha1=26582a5994c331682e9bd8a0066d7fcea14e5b96 @@@
# mport v1.0 barrage r3

1. **STANDS**. The proposal establishes a rigorous clean-room boundary, replacing ambiguous "mouth" behavior with a verifiable numeric pipeline (label-id + health vectors). The T18 transparency tests effectively decouple human-readable logs from loop logic, and the CPU-first gating prevents GPU-waste on failed wiring.

2. **The "Shadow-Parser" Falsifier**: If the loop reads the JSON receipt file (even indirectly via a helper function) to determine the `label-id` or `health` state rather than reading the raw numeric memory slot of the `EvidenceGraphLM` vector. If `T18a` (grep) is bypassed by an imported library that parses the JSON under the hood, the "transparency" is theatre; the loop is still conditioned on English-string keys, rendering any `MOUTH-PORT-OPEN` verdict a failure of the transparency mandate.
@@@END FILE r3-umport.md @@@

@@@BEGIN FILE r4-umport.md bytes=734 sha1=0edf31de250485d36dd24be4f9d260070a18b9b9 @@@
# mport v1.0 barrage r4

1. STANDS. The proposal is logically sound, maintains strict clean-room boundaries, and employs robust T18 transparency gates to prevent "English-in-the-loop" leakage. The CPU-first feasibility arm correctly mitigates compute risk before escalating to GPU.

2. **Falsifier:** A successful T18b readback where the motor policy conditions on the `label-id` but the `label-id` itself is derived from a string-parsing operation (e.g., `if "sphere" in json_log: label_id = 0`) hidden within the EvidenceGraphLM hook. If the "transparency" is merely a numeric proxy for a hidden string-parse, the "transparent fragment" claim is theatre, and the loop remains linguistically dependent despite the numeric interface.
@@@END FILE r4-umport.md @@@

@@@BEGIN FILE r5-umport.md bytes=523 sha1=83508f2e9c121690311402883346211991288467 @@@
# mport v1.0 barrage r5

1. STANDS.

2. The "Transparency Theatre" falsifier: If T18b (readback) is verified via a log hook that only confirms a value was *written* to memory, but the motor policy's actual branching logic remains conditioned on the original EvidenceGraphLM vectors without the new label-id/health modifiers, the loop is functionally opaque. If the motor policy does not mathematically change its output based on the "transparent" fragment, the OPEN verdict is a telemetry success but a functional failure.
@@@END FILE r5-umport.md @@@

@@@BEGIN FILE r6-umport.md bytes=757 sha1=199fb174b8a20986d374b9f480309c23d8858b50 @@@
# mport v1.0 barrage r6

1. STANDS. The proposal is logically airtight, maintaining a strict firewall between stub prototypes and Big Monty assets. The "transparent" requirement is well-defined via T18a/b, ensuring the loop operates on numeric vectors/IDs rather than English strings, preventing leakage. The CPU-first feasibility gate is a prudent risk-mitigation step.

2. Falsifier: A "Pass" on T18b (Readback) where the motor policy's decision-making is found to be conditioned on the JSON log's existence or timestamp rather than the internal graph memory. If the agent "knows" the mouth spoke because a file was created on disk, rather than reading the numeric label-id from the evidence vector, the "transparency" is theatre and the port is invalid.
@@@END FILE r6-umport.md @@@

@@@BEGIN FILE r7-umport.md bytes=915 sha1=be581a6e6368213010f0477bfc71534d9cc7fc46 @@@
# mport v1.0 barrage r7

1. **STANDS**. The proposal is technically sound, enforcing a strict clean-room boundary between stub prototypes and Big Monty assets. The use of T18 transparency tests (specifically T18a/b) prevents "transparency theatre" by mandating that the motor policy conditions on numeric IDs/vectors rather than English-language JSON logs. The CPU-first feasibility gate ensures no GPU compute is wasted on a broken wiring logic.

2. **Falsifier**: A "Pass" on T18b (readback) achieved via a hidden pointer or shared memory state that allows the motor policy to access the JSON log's string values indirectly, bypassing the `label-id` restriction. If the loop uses any string-based key-value pair to decide an action—even if that string is stored in a non-JSON memory address—the "transparent" claim is falsified, rendering the `MOUTH-PORT-OPEN` verdict an illusion of numeric-only processing.
@@@END FILE r7-umport.md @@@

@@@BEGIN FILE r8-umport.md bytes=810 sha1=105c66d4134fc37c95cf7ed6d2258f5d64b264c4 @@@
# mport v1.0 barrage r8

1. **STANDS.** The proposal is technically sound, logically constrained, and minimizes risk via clean-room wiring and CPU-first feasibility. The transparency requirements (T18) effectively decouple the "receipt" (JSON) from the "signal" (numeric IDs), preventing semantic leakage into the loop.

2. **The Falsifier:** A "Shadow-Parse" failure. If the `motor policy` or `hypotheses updater` requires any string-based conditional or regex check against the JSON logs to trigger a behavior (e.g., `if "sick" in log: abstain`), the "transparent" claim is voided. To be interpretable, the loop must be mathematically blind to the JSON's existence, relying solely on the `EvidenceGraphLM` numeric vectors. If the loop cannot function with the JSON logs deleted, the transparency is theatre.
@@@END FILE r8-umport.md @@@

@@@BEGIN FILE r9-umport.md bytes=719 sha1=89e0a41cdec370d2183a92cbfdc91ba14f656a84 @@@
# mport v1.0 barrage r9

1. **STANDS**. The proposal is technically disciplined, utilizing a clean-room fragment approach and strict T18 transparency gates to prevent "English leakage" into the loop. The transition from stub-proven logic to Big Monty is gated by a CPU-first feasibility arm and immutable baseline bars, ensuring no regressions in K2b/K3 performance.

2. **Falsifier**: A "ghost-dependency" where the `EvidenceGraphLM` hook requires an undocumented Torch/MuJoCo operation to resolve the label-id/health vector, triggering a T18d failure. If the fragment cannot resolve `label-id` using only `numpy` on the provided graph memory, the "transparent" claim is theatre, and the port is functionally blocked.
@@@END FILE r9-umport.md @@@

@@@BEGIN FILE re1-umport.md bytes=669 sha1=8538462653160367c4ccea3866e1faea4afb97c1 @@@
# mport v1.0 re-close re1

1. Verdict: STANDS.
2. Falsifier: The "Transparency Theatre" failure. This occurs if the `EvidenceGraphLM` hook (T18b) is bypassed and the motor policy conditions its behavior on the JSON log via a file-read operation rather than direct memory access. If the loop's decision-making is dependent on the *receipt* (JSON) rather than the *transaction* (numeric label-id + health vectors in graph memory), the "transparent" claim is falsified. T18a (grep for English) and T18b (hook log assertion) are the only mechanisms preventing this; if the hook log shows zero reads from memory but the agent still "knows" its health, the PORT is a facade.
@@@END FILE re1-umport.md @@@

@@@BEGIN FILE re2-umport.md bytes=620 sha1=15212a7dfd4d1a2e135e03a2f36d09a104ce2f22 @@@
# mport v1.0 re-close re2

1. Verdict: STANDS.
2. Hardest Falsifier: The "JSON Shadow" failure. If T18b (readback) is validated via a log that merely confirms a JSON write occurred, rather than asserting the `motor_policy` read the specific `label-id` from graph memory to make a decision, the transparency is theatre. The falsifier is a trace showing the loop executing a decision based on a default value or a separate internal state while the "transparent" mouth only writes to a dead-end log file. T18b must be a memory-address or pointer-level assertion that the updater's input tensor contains the mouth's output.
@@@END FILE re2-umport.md @@@

@@@BEGIN FILE re3-umport.md bytes=630 sha1=56a16249e1829c931e4f307590aed64846cade63 @@@
# mport v1.0 re-close re3

1. Verdict: STANDS.
2. Hardest Falsifier: **T18b Readback Failure.** If the EvidenceGraphLM updater/motor policy cannot be proven to branch based on the numeric label-id and health vectors *within the same compute step* (verified via hook logs), the port is "transparency theatre." In this scenario, the JSON logs would be the only record of the mouth's activity, meaning the Big Monty loop remains blind to the diagnostics while claiming "transparency." If the loop only sees the JSON as a post-hoc receipt and not as a conditional input for its policy, the MOUTH-PORT-OPEN verdict is uninterpretable.
@@@END FILE re3-umport.md @@@

@@@BEGIN FILE re4-umport.md bytes=575 sha1=bb4cc9cfb3f4f79983b563b8edc856ff4e9b2a96 @@@
# mport v1.0 re-close re4

1. Verdict: STANDS.
2. Falsifier: The "Ghost-Write" scenario. If the loop only writes to the JSON receipt and the `EvidenceGraphLM` memory remains unmodified by the mouth fragment, the transparency is illusory. T18b (hook log asserting that the motor policy/updater actually reads the numeric label-id from graph memory) is the only mechanism preventing this from being "transparency theatre." If T18b fails to prove a data-dependency between the fragment's memory write and the loop's next-step decision, the PORT-OPEN verdict is uninterpretable.
@@@END FILE re4-umport.md @@@
