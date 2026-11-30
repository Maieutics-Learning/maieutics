# mport v1.0 barrage r4

1. STANDS. The proposal is logically sound, maintains strict clean-room boundaries, and employs robust T18 transparency gates to prevent "English-in-the-loop" leakage. The CPU-first feasibility arm correctly mitigates compute risk before escalating to GPU.

2. **Falsifier:** A successful T18b readback where the motor policy conditions on the `label-id` but the `label-id` itself is derived from a string-parsing operation (e.g., `if "sphere" in json_log: label_id = 0`) hidden within the EvidenceGraphLM hook. If the "transparency" is merely a numeric proxy for a hidden string-parse, the "transparent fragment" claim is theatre, and the loop remains linguistically dependent despite the numeric interface.
