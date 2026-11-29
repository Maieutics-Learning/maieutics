# Alien Science intake (Artiles et al., arXiv 2603.01092, filed 2026-11-28)

Source: arXiv abs + ar5iv HTML full text (`scratch/paper-2603-01092*.html`, extract
`scratch/paper-2603-01092-extract.txt`, PDF `scratch/paper-2603-01092.pdf`).
Status: INTAKE ONLY. No numbers transferred, no method imported. Analogy-level only
per lit-lessons v1.1 (analogies not derivations; gates only from oracle).

## What the paper does (their claims, unverified here)
- Problem: LLMs interpolate the literature (feasible-but-unsurprising) and rarely
  produce directions the community would judge genuinely non-obvious.
- Construct: **cognitive availability** — P(a direction is proposed by a typical
  researcher given their history). Operationalized as a marginal log-probability
  A(S) = E_{r~R}[log P(S|r)] over a researcher distribution inferred from papers.
- Pipeline: (1) decompose ~7,500 NeurIPS/ICLR/ICML LLM papers into granular
  conceptual units; (2) cluster recurring units into a shared vocabulary of
  **idea atoms** (reported: 2,457 clustered + 42 noise); (3) learn a **coherence
  model** C(S) (is this atom-set a viable direction?) plus the availability model;
  (4) sample directions with high C(S), low A(S) — "alien" directions.
- Validation (their report): units preserve content under reconstruction; atoms
  generalize across papers (not phrasing memorization); alien sampler more diverse
  than LLM baselines at maintained coherence.
- Limitations (theirs, quoted in spirit): fixed atom vocabulary (recombination
  only, no new primitives); availability inferred from published text only (misses
  tacit knowledge). No human evaluation of output quality yet.

## Why it matters to this program (analogy, not derivation)
Our battery process IS an availability/coherence machine, run by hand:
- The 10-scout barrage + re-close = an availability model (what would a competent
  reviewer propose/object?). STANDS verdicts = high-availability directions.
- The frozen bars + oracle + HALT gates = a coherence model (does the world say
  yes?). PASS verdicts = high-coherence directions.
- Our most valuable outcomes lived in the alien quadrant (high coherence, low
  availability): F4 forcing (reviewers didn't propose it, bars passed), F10 vote
  rescue (nobody's favorite, fixed everything), the FULL v1.1 falsifier (battery
  demanded the gap bar that killed our own stub). Conversely our NEEDS-PATCH
  adoptions are moves from low-coherence toward the coherent region.
- The paper's limitation (fixed vocabulary) mirrors ours: our batteries recombine
  known objections; genuinely new primitives (e.g., the resampling fragment from
  KAG) arrive from outside the process, never from inside it.

## Use in the three ordered tracks (pointers, not content)
- Vote held-out: no change (measurement track; alien lens adds nothing).
- PORT: the resampling/graph fragment is a candidate alien direction for OUR
  community (gradient people don't read Bayesian-filter LMs) — supports drafting
  it, does not license it.
- Distillation: mirror-image alien direction for the MONTY community (they don't
  do gradients; distilling an LM graph into a tiny net is low-availability there).
  Possible future cross-post, not part of any licensed track.
- Monty extensibility (owner question): the paper suggests asking "what would the
  Monty community never propose?" — e.g., learned gradient adapters inside an LM,
  or replacing hand-designed evidence math with a trained updater. Kept as
  discussion; not drafted as work.

## Owed (needs order; nothing licensed)
- None. Intake is complete as analogy. Any use beyond this note needs its own
  premise + battery + countersign like everything else.
