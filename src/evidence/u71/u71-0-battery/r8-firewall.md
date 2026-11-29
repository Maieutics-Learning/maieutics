# U71-0 v1.0 barrage r8-firewall.md — verbatim

Angle: FIREWALL + SCOPE + PROHIBITED CARRY-OVERS (Sec7 + Sec3c). Focus ONLY on: no neural training/gradients/weight updates, drivers gain generator/oracle/test code only, no numeric neural bars invented, no post-hoc spec moves, HALT on any carried-over U70 oracle number / seed-equality / same-trial cue / constant-psw. Is firewall airtight or does something leak? Hardest falsifier?

---

1. Verdict: STANDS

2. Analysis: The firewall is airtight. Scope is strictly limited to the "referee" (generator, oracle, tests). It explicitly prohibits neural training, gradient updates, and the invention of numeric bars. The "Prohibited carry-overs" section (Sec 3c) and the G0-HALT gate effectively purge U70's corrupted state (constant-psw, seed-equality) by requiring hash-based archive equality and a recomputed oracle table. The transition from U71-0 to U71-1 is gated by a required threshold/power freeze, preventing post-hoc spec moves. No leak detected.

3. Hardest falsifier: `grep -r "u70GenPath\|u70nGenPath\|seed\|constant-psw" src/evidence/u71/` 
Assertion: The grep must return zero hits in the U71 implementation directory; any hit indicates a prohibited carry-over or a leak of U70 logic into the U71-0 corrected environment, triggering an immediate HALT.
