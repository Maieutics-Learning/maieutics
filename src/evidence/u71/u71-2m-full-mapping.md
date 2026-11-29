# U71-2M-FULL F1 mapping — tbp.monty → U71 task (filed, no training)

Status: mapping doc for feasibility (FULL v1.0 F1). U71 law unchanged; Monty loop reads archives read-only.
No tbp.monty Python executed in-harness (F0 env NO — see env-check log).

## Why this mapping
Monty recognizes 3D objects from sensorimotor patches + displacements. U71 has no objects, only a
1D context/dwell/rho law. The faithful reduction: the "object" is the latent context regime
(context bit + dwell-age + rho band = pose-bearing state); the "sensor" is the lagged observation
patch; "movement" is time advance (dwell-age step + switch events). This is disclosed as an ANALOGY
mapping (lit-lessons v1.1): it tests displacement-aware graph evidence on U71, not Habitat/YCB objects.

## Filed mapping table
| Monty concept | U71 analog | Exact definition |
|---|---|---|
| Object | context regime | ctx bit (0/1) + rho band; identity = ctx |
| Pose | dwell pose | dwellAge (0..25) + switchFlag (trial ∈ switches) |
| Sensor patch | lagged obs | [cueSigned, mask, rew, act] at trial t (cue=-1 masked → 0.5) |
| Displacement | time step | dAge = age_t − age_{t−1}; switched = 1 if t ∈ switches else 0 |
| SM (sensorimotor) | obs encoder | archive read `[cue,mask,rew,act,dwellAge]` at pose (no GRU, no weights) |
| LM (learning module) | EvidenceGraphLM | per-hypothesis node/edge graphs (counts); 2 granularities (fine/coarse) |
| Evidence | graph match | node hit (nearest node within radius, same h) + edge support along displacement |
| Voting | lateral CMP | two LMs vote hypotheses; relative-displacement (edge) consistency required; agree ? that : higher evidence |
| Motor / model-based | uncertainty sensing | trigger sense where \|ev0−ev1\|/(ev0+ev1+eps) < 0.25 (logged would-sense rate) |
| Rapid continual | online update | predict-then-update per trial, single pass, no epochs, no gradients |

## Non-mapping (disclosed limits)
- No Habitat, no YCB, no 3D poses, no CMP feature-at-pose in the Monty-vision sense.
- Supervised graph build (true ctx labels graph nodes during learning — Monty's supervised phase analog).
- 2 seeds smoke only (s0 train archive + s20 held archive); no bars, no verdict weight (F2).
- A v1.1 wave (if feasibility PASS) would need its own freeze for U71-archive metrics; Habitat/YCB eval
  would need a new task + new freeze, not covered here.
