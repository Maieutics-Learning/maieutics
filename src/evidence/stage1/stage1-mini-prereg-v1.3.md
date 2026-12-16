# Stage 1 mini-prereg v1.3 — navigation gate, RIG FIX after wave-1 VOID (2026-12-16)

Status: PROPOSED-as-fired 2026-12-16 under owner chat order ("go ahead and run
it. countersigning everything. Take a fresh crack at it") extending v1.2's own
VOID clause ("fix rig under a new version"). Wave-1 VOID ledger
(`stage1-wave1.json`) is preserved unedited; this version does not overwrite it.

## Why v1.3 exists (wave-1 diagnostics, all filed numbers)
Wave 1 (driver v1.2, T*=287): verdict VOID.
- nav coverage 48/48 distinct on all 20 seeds (ceiling); nav>nb 13 wins /
  0 losses / 7 ties; nb>rand 15/4/1 -> rig VOID by the >=16/20 rule.
- b1 coverage perm p=0.000122 PASS despite ceiling ties; b3 ARI perm p=0.147.
- Twin coverage/signs identical to G (agent is label-free as designed), but
  twin ARI diverged (navPrime mean 0.390 vs nav 0.219; b3twin p=0.557):
  the v1.2 LPA "lowest integer node id" modal tie is label-dependent and
  breaks twin invariance in the METRIC, not the agent.
Root causes are rig calibration + metric tie rule, not the claim.

## What changes vs v1.2 (rig only — claim, arms, graph, n, bars, VOIDs unchanged)
1. Horizon calibration target: T* = floor(0.5 x median NAV cover time) measured
   on 10 fresh calibration seeds (2001-2010, disjoint from wave 7-26 and from
   calibration-1 seeds 1001-1005), instead of 0.5 x median RAND cover. V1.2
   calibrated to the slow arm and let nav saturate at ceiling; calibrating to
   nav puts the horizon on nav's steep curve with rand/nb below it.
   STOP guards (unchanged spirit): if median nav cover < 80 (T* < 40), STOP —
   regenerate under a new version, do not tune upward. Probe filed first:
   `stage1-calibration-v13.js` -> `stage1-calibration-v13.json`.
2. LPA modal tie made label-free: among labels with maximal neighbor count,
   choose the label whose ORIGIN node has the earliest first-arrival rank in
   the trace (visited-list order), never the lowest global id. Async order,
   init, 50-sweep cap, ARI denominator (V_vis only) otherwise byte-identical.
   This makes the clustering metric itself twin-invariant, matching the
   agent's already-proven label-free tie-break.
3. Everything else byte-identical: graph (same master seed/adjacency, hash
   asserted), twin perm seed, arms nav/nb/rand + twins, salts/streams, wave
   seeds 7-26, bars b1-b4, rig VOID (nb>rand >=16/20), twin VOID (b1-b3 on G'),
   verdict precedence (VOID > PASS/FAIL), seed-7 bit-identical rerun.

## Claim (unchanged from v1.2)
On a fixed 48-node graph with 3 planted concept clusters, over calibrated
horizon T* (v1.3 rule above), a tabular cognitive-map navigator covers more
ground AND scores higher on the disclosed ARI proxy than both a uniform random
walk and a non-backtracking random walk, same 20 wave seeds, comparison-only bars.

## Fire chain
calibration-v13 probe -> frozen `stage1-driver-v1.3.js` (T* embedded, adjHash
asserted, copied core from calibration/driver v1.2 with only changes 1-2) ->
wave 2 ledger `stage1-wave2.json`. No pool/Kaggle/network. Wave-1 VOID stands
as record regardless of wave-2 outcome; no cherry-picking (both ledgers filed,
both verdicts reported).

## Scope label (unchanged)
Bench graph, tabular map, 48 nodes, calibrated horizon. Nothing about
continuous space, POMDPs, Monty frames, NRES, or scale follows.
