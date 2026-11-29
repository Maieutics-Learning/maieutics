# U71-0 v1.0 barrage r2-lag.md — verbatim

Angle: LAG + t=0 + EVENT ORDER (T0b). Focus ONLY on: 1-trial stale cue (cue from lagged context), switch-trial stale assertion on high-rho trials, explicit t=0 initial rule (no silent current-as-previous), locked 6-step event order (transition→cue→mask→action→reward→belief slot). Is it runnable/testable? Hardest falsifier?

---

1. Verdict: **STANDS**

2. Analysis: The proposal explicitly closes the U70 gaps by locking the event order (Transition $\rightarrow$ Cue $\rightarrow$ Mask $\rightarrow$ Action $\rightarrow$ Reward $\rightarrow$ Belief), enforcing a 1-trial lag for cues (stale cue on switch trials), and forbidding the "silent current-as-previous" $t=0$ ambiguity. The requirement for archive-based equality (hash comparison) rather than seed equality prevents implementation drift. The G0-HALT gate ensures no neural compute occurs until the oracle is mathematically verified against the generator via brute-force recomputation (T0e). It is runnable and testable.

3. Hardest falsifier: **T0b (Lag Validation)**. 
**Assertion:** On any trial $t$ where $ctx[t] \neq ctx[t-1]$ and $rho$ is high, the generated $cue[t]$ must be a member of the set of cues associated with $ctx[t-1]$, not $ctx[t]$. 
**Grep/Test:** `assert(cue[t].belongsTo(ctx[t-1]) && !cue[t].belongsTo(ctx[t]))` on all switch trials. Failure makes the "lagged context" claim uninterpretable.
