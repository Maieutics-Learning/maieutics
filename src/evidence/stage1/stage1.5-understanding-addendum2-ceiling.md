# Addendum 2 (2026-12-21): ceiling escape — difficulty moves from maze size to use demands

**Status: DESIGN NOTE. No compute.** Owner question (chat 2026-12-21): given the substrate-agnostic protocol and the understanding addendum, do we have enough to make the test harder so we aren't constrained by the ceiling?

**Answer: yes.** The v2 ceiling was specific: grouping-accuracy scoring saturates when the comparator's book is near-perfect (nb 0.905–0.977 on loss seeds; corr −0.892). Accuracy-style scores compress toward 1.0 for *every* competent system, leaving no discrimination. The N-probes score different quantities — coherence rate (N2), targeted-vs-spurious flip difference (N3), sensitivity/specificity balance (N4), compositional success on never-queried chains (N1) — none of which saturate merely because grouping is accurate. A perfect grouper with incoherent cross-format answers scores low; the ceiling is escaped by changing *what is scored*, with maze scale (6 hoods, 0.5N partials) as a secondary headroom lever, not the primary one.

Protocol elements imported from the unknown-brain discussion, scaled to this harness:
- *Equal-footing novel domain:* already intrinsic — the stepper is tabula rasa per seed/graph; new configs C/A/B are novel domains by construction.
- *Procedural novelty:* queries generated per-seed (compositions, counterfactuals) — infinite supply, no stored answers.
- *Teaching back analog:* N3 one-shot flip web + repair behaviour.
- *Metacognition analog (new, N7 report-only):* calibration of the system's own pair predictions — predicted-same-cluster confidence (from member agreement fraction in BVOTE, or density-ratio score) vs empirical correctness; report calibration error by arm. A system that "knows what it knows" has agreement fraction predictive of correctness; face-value lookup is typically overconfident uniformly.

Caveats, predeclared: (1) pilot must first show N-probes have *variance* (not all-zero/all-pass) and lesion sensitivity — discrimination is empirical, not assumed; (2) difficulty now lives in use demands, so gated difficulty must be frozen as probe definitions + generation procedure, not just T*/graph params; (3) ceiling can reappear inside any single probe (e.g. coherence → 1.0 if all systems trivially coherent) — pilot reports per-probe distributions, and any future gate picks probes with demonstrated headroom *from pilot*, frozen before gated seeds.

Pilot draft v3 (`stage1.5-understanding-pilot-DRAFT.md`) amended by reference: N7 added report-only; primary difficulty = use demands (N1–N6), secondary = scale grid/partials. No compute until owner approval.
