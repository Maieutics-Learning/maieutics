# U71-2M-KAG K3 copy-down ruling (KAG v1.0, no compute, pre-registered criterion)

Criterion (v1.0 §K3, frozen): COPY-LOWER iff a mechanism exercised in K1/K2 can be
stated as local-harness code (inputs/outputs/rng/retention defined) AND a port
proposal passes its own battery. Otherwise FORCED-TO-USE (reasons filed).

## What K1/K2 exercised (evidence, not vibes)
- K1-PASS (K1c): repo imports on stock kernels after dep bridging; 91 unit tests green
  across evidence_lm / graph_memory / hypotheses_updater / hypotheses_displacer /
  graph_matching / object_model / buffer / geometry.
- K2-PASS (K2b): the real sensorimotor loop runs end to end — MuJoCo surface agent,
  EvidenceGraphLM with BurstSamplingHypothesesUpdater, NumpyGraph representation
  (new at this SHA), pretrained surf_agent_1lm_10distinctobj models, 100/100 eval
  episodes correct, rot-err 5.69, 29 mean steps. Metrics: `eval-stats-k2b.csv`.

## Ruling: FORCED-TO-USE (with a named portable fragment)
- The loop as a whole cannot be stated as local-harness code: it depends on MuJoCo
  (native physics + EGL rendering), the YCB mesh set (S3 assets), the pretrained
  weight blobs, and the torch/PyG stack. None of these exist in the local harness,
  and the U71 freeze bars do not transfer to Habitat/YCB tasks (firewall). The
  second conjunct (a port proposal passing its own battery) is unmet by
  construction — no port proposal exists yet. So the criterion fires FORCED-TO-USE.
- The Kaggle lane therefore stays the execution lane for anything that needs the
  real loop. GPU spend to date: 2940.9s of the 30h weekly budget (9.8%); no further
  spend is licensed by KAG v1.0 (K2 phase closed).
- Portable fragment (does NOT flip the ruling; writes the next prereg instead):
  the BurstSamplingHypothesesUpdater math + the NumpyGraph representation are pure
  Python/numpy-level mechanisms covered by green K1 unit tests
  (hypotheses_updater_test, graph_memory_test). A future U71-2M-PORT prereg may
  propose porting exactly that fragment into the local harness (inputs/outputs/rng/
  retention defined, no sim/asset dependence); it needs its own premise + battery +
  re-close + countersign before any code is written. Nothing is licensed today.

## What this answers for the owner
- "Does the real Monty run, and does its loop work?" YES — K2b is a completed,
  measured, filed run of the genuine repo at a filed commit (100% on the quickest
  benchmark, metrics match the repo's own table on rot-err/steps).
- "Can we copy it down?" The loop, no — it lives on sim+assets+weights. The
  hypothesis-resampling/graph fragment, maybe — that is a separate proposal,
  unlicensed. Until such a proposal passes its battery, local-harness work
  continues on the falsified-stub finding (displacement disengaged), and any claim
  about the real loop cites only the KAG ledgers, never the U71 verdicts.
