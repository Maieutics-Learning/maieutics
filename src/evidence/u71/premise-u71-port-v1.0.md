# Premise — U71-PORT resampling/graph fragment (v1.0, NOT licensed)

Status: v1.0 DRAFT, NOT licensed. No compute, no driver edit. Next: battery →
patch → re-close → countersign exact version → execute.
Depends on: K3 ruling (portable fragment named, unlicensed), K1 evidence
(hypotheses_updater/graph_memory unit tests green at repo HEAD a82d8a08),
FULL v1.1 falsifier (displacement stub inert: gaps ≈0/negative).

## Project (2-3 lines)
Port exactly one fragment — the BurstSamplingHypothesesUpdater math plus the
NumpyGraph representation — into the local harness as pure numpy code (no sim,
no assets, no torch), with property unit tests, then run one paired 20-seed
comparison against the filed F14 baseline under frozen bars: does the fragment
move anything locally, or does it falsify like the displacement stub did?

## Scope agreement
- Fragment ONLY (updater + graph repr). No EvidenceGraphLM, no motor loop, no
  pretrained weights, no MuJoCo. Anything needing sim/assets is out of scope by
  construction (that is the FORCED-TO-USE side of K3, unchanged).
- The port is a clean-room math port (inputs/outputs/rng/retention defined in
  the proposal), NOT a code copy: no repo code lands in the harness. Property
  tests assert behavior (concentration, determinism, small-graph identities),
  never repo-derived numbers (nothing to transfer under the firewall).
- One comparison arm, fixed design, 20 seeds. Locked verdicts PORT-ENGAGES /
  PORT-INERT on frozen bars. A second arm, a bigger graph, a "real" LM — all
  queued scope, explicitly not this wave.

## Verified claims (numbers sacred)
- K1c: updater/displacer/graph unit tests green at a82d8a08 (91 passed subset).
- FULL v1.1: local graph-stub gaps ≈0/negative everywhere (node memorization);
  unfamiliar 0.6755 beats GRU descr; unfam oracle 0.9472.
- F14 train (paired baseline): probe 0.7183 / gap 0.1468 / ctx 0.8783.

## Done / Next
Done: v1.0 drafts (premise + proposal). Next: v1.0 battery → countersign →
fragment implementation + T-gates → 20-seed paired run → verdicts → closeout.
NO compute until countersign.

## The ask
Hammer this premise + attached PORT proposal v1.0. Verdict (STANDS /
NEEDS-PATCH) + single hardest falsifier that would make a PORT verdict
uninterpretable (port-vs-rewrite: did we test their fragment or our invention?).
<=150 words, numbered. No ELI5.
