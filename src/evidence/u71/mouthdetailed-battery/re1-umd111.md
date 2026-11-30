# re1 mouth-detailed v1.1 re-close

1. **Verdict: STANDS.**
The proposal effectively closes the v1.0 "missing-by-construction" gap by moving from external observation to a controlled internal flag flip (`has_detailed_logger=True`). The restriction to a single-line `sed` patch and read-only hooks preserves the integrity of the original Big SHA while enabling the data extraction. The "Steering OUT" constraint and T32d honesty-HALT provide sufficient safeguards against weight tampering or synthetic data injection.

2. **Hardest Falsifier:** 
The discovery of a secondary, hard-coded conditional check (e.g., `if not DEBUG_MODE: return`) located downstream from the `has_detailed_logger` flag in the `_add_detailed_stats` call stack. If such a gate exists, the flag flip is insufficient, and an EXPOSED verdict would be uninterpretable because the "detailed" rows would still be null/empty despite the patch.
