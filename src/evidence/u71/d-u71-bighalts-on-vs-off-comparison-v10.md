# U71 ON-vs-OFF comparison v1.0

Question: what does strictness cost vs reveal on the same Big experiment?

- Experiment identical: randrot_10distinctobj_surf_agent, SHA a82d8a08, 100/100 correct both runs, stepsMean 29.00 both, rotMean ~5.6867 both, detailCandidates 0 both (per-step MISSING).
- ON (/code/maieuticsai/u71-haltson-v1-strict 148339548, 29 polls, +2016.50s): HALTS-ON-PASS. T30a-f green. Live dry-run ASK 0 SILENT enforced as HALT. Banned-import grep NONE.
- OFF (/code/maieuticsai/u71-haltsoff-v1-game2 148345209, 25 polls, +1423.36s): HALTS-OFF-REPORT. T31 logged, none HALT. fixedAsk=0, rollingAsk=0, FAR_roll=0.6615382402937697, GAIN_roll=0.49886041442253287 from Big clean (xmax=0.44102549352917986, mean=0.2713141507663028, sd=0.05783492089335303).
- Observable behavior identical (both SILENT on MISSING) because Big exposes no per-step vectors to ask on. Difference is epistemic: ON proves the channel refuses to fabricate (HALT threat), OFF proves what self-calibration looks like on Big numbers (FAR 0.66 vs stub 0.023 — stub gates would have false-alarmed everything on Big).
- Key finding for game2: stub BAND/FAR do NOT transfer (0.05-0.20 / 0.023 vs Big rolling FAR 0.66). Self-freeze from Big clean is mandatory, not optional. History chain (fixed vs rolling side-by-side) is what makes OFF auditable without HALTs.
- Total spend ON+OFF: 4133.287039 -> 7573.142/108000 (+3439.85s). Quota 7.0% used.
