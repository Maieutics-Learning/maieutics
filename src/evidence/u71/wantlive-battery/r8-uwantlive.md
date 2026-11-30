# r 8 (verbatim)

1. **Verdict: STANDS.** The proposal effectively decouples the "want" method from the "BAND" constants, acknowledging that stub numbers false-alarm on Big scale. The shift to per-episode proxies and the "silent-on-MISSING" per-step constraint prevent fabrication of signal where data is absent.

2. **Hardest Falsifier:** A "leak" where the rolling-BAND compute accidentally incorporates post-episode outcomes into the pre-episode ASK trigger. If the `gapProxy` formula utilizes any value from the `Big` read-only set that is temporally downstream of the decision point (e.g., using final episode error to trigger a mid-episode ASK), the WANT-LIVE-PER-EPISODE verdict becomes a tautology rather than a measurement, rendering the results uninterpretable.
