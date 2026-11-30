# Mouth-cheap v1.0 barrage r10

1. **Verdict:** STANDS. The proposal is technically sound, logically gated, and maintains strict firewalling between the stub and the "Big" implementation. It correctly identifies the primary risk: proving the *mechanism* of the channel without relying on the *convenience* of a JSON log.

2. **Hardest Falsifier:** **The "Shadow-Read" Fallacy.** 
A verdict of `MOUTH-CHEAP-OPEN` becomes uninterpretable if the Inspector's poll hook is implemented as a wrapper that simply reads the JSON receipt and writes it back into graph memory *immediately prior* to the poll. This would create "channel theatre" where the memory looks populated, but the actual data-path is just a JSON-to-Memory mirror. To falsify this, the T28b hook must prove the Inspector polls a memory address that is physically/logically unreachable by the JSON writer, ensuring the "mouth" wrote directly to the graph.
