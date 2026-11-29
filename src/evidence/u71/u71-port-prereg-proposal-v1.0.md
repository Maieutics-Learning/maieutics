# U71-PORT prereg PROPOSAL v1.0 (NOT licensed — needs battery + re-close + fresh countersign)

Track: clean-room port of the resampling/graph fragment. Base: F14-exact
training + eval harness; K1 unit-test behavior as spec (not source).

## Diagnosis
FULL v1.1 falsified our displacement premise but never touched Monty's actual
mechanism: hypothesis resampling under evidence (burst-sampling updater) over an
explicit graph (NumpyGraph). That fragment is pure math — statable locally with
defined inputs/outputs/rng/retention — unlike the loop (FORCED-TO-USE, K3).
Open question with teeth: does the fragment move any frozen bar locally, or is
it inert outside its sim (second falsifier)?

## Change (implement + test + one paired arm, each gated)
- **P0 fragment spec (filed before code):** updater = weighted resampling over a
  discrete hypothesis set (weights from evidence scores, seeded RNG, retention
  rule filed); graph = node/edge store with displacement-labeled edges and
  k-neighborhood queries. Exact signatures + RNG threading filed in the driver.
  No repo code copied (clean-room; property-tested, not output-matched).
- **T17 unit tests (HALT):** T17a concentration (resampling shifts mass to
  evidence-consistent hypotheses on a fixed fixture, seed-pinned expectation);
  T17b determinism (same seed → bit-identical hypotheses, 50 repeats);
  T17c small-graph identities (hand-computed 4-node displacement queries);
  T17d no-dependency proof (fragment imports numpy only — grep for torch/hydra/
  repo paths). Fail = HALT.
- **P1 one paired arm (20 seeds, F14-exact training):** fragment-augmented
  inference (resampling-managed hypotheses replace/augment the filed V4 eval
  path; training unchanged) vs F14 baseline, same seeds. Locked verdicts on
  frozen bars: PORT-ENGAGES (any bar flips vs F14: probe>=0.70/gap>=0.05/
  ctx>=0.85) else PORT-INERT. Held-out + unfamiliar filed descriptively
  (F13-exact path, oracle reused).

## Design
Single driver diff (fragment module + eval-path hook + T17 + spec), training
byte-identical to F14 (retention + drift checks from F12). 20 retrains + evals.
Firewall: absolute bars only; deltas descriptive; F14 verdict immutable; no
Kaggle numbers; no repo code in tree.

## Outcomes (FIREWALL)
- PORT-ENGAGES or PORT-INERT (train, locked) + held/unfam descriptives.
- ENGAGES licenses a follow-up (weight the fragment: what moved, ablation);
  INERT retires the fragment locally (second grave, filed). Neither moves
  F10/B-COMB/FULL/KAG or flips K3 (loop ruling stands regardless).
- Mirror note (discussion only): a symmetric distillation of an LM graph into a
  tiny net is the alien-direction twin for the Monty community — not drafted,
  not licensed.

## Provenance
New files: fragment module + spec + T17 + gates + ledger + analysis + closeout
under `src/evidence/u71/`. No training-semantics edits beyond the filed hook.

Next (nothing licensed): PORT battery → countersign (covers implementation +
20-seed wave) → execute → closeout. NO compute until countersign.
