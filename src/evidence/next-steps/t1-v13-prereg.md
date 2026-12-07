# T1 v1.3 delta — Monty-internal signature retrieval (LICENSED 2026-12-08 by user order "Can we try T1 with the memory stored in Monty instead")

Taking the user's question as license for the ZERO-SPEND local variant only (filed-data
analysis, same execute_js lane as v1.1/v1.2). Any pool/kernel version (roster-graph
similarity on live Monty, cross-run transfer) needs a fresh version + fire order; the
kernel-scale transfer test already exists as the relational battery (LICENSED, awaiting
countersign + fire order).

## Design change vs v1.1/v1.2 (everything else identical: 6 runs, leave-one-run-out,
arms B/B0a/B0b/A, WITHHELD/SHUFFLED/stale, δ=0.25/half-bar, Newcombe + McNemar)
- Store records keyed NOT by eid keyword but by Monty's own live match state:
  signature = (margin, dots), standardized with CURRENT-run learn_touch std
  (train-only stats — no held-out leakage; fallback std=1 if zero; filed per run).
- C-sig: k=5 nearest store priors (other runs) by standardized Euclidean distance;
  majority correctness vote; tie → seeded coin (hash(eid|h)). Query uses the trial's
  OWN margin/dots (Monty's readout on the live observation — legitimate input, never
  the outcome label). Determinism caveat filed upfront: runs are near-identical, so
  same-eid priors likely dominate neighborhoods — C-sig ≈ C-eid is itself a finding
  (internal state redundant with labels), not a bug.
- Controls adapted (filed differences): WITHHELD → hold 100%; SHUFFLED labels →
  must not improve + neighborhood-shift check (Hamming>0); stale single-oldest vs
  fresh → file direction; far-OOD synthetic probe (margin=10, dots=10000 — outside any
  observed range) → must HOLD (gate-logic test). Unseen-eid null DROPPED: inapplicable
  to state-based retrieval (it generalizes by state, not identity — the point of the
  variant); v1.1's eid-null result stands for the eid method.
- Verdict ladder v1.1 + v1.2 rule: SIGNAL needs C-sig > best base-rate arm at half-bar
  (CI lower ≥ δ/2) AND McNemar p<0.05; else SIGNAL-ABSENT (decoration). C-sig vs C-eid
  reported descriptive (does internal state add anything over labels?).

## Doubt instruments
- Expectation: SIGNAL-ABSENT 0.75 — determinism (per-run C identical 0.75×6) predicts
  neighborhoods collapse to same-eid priors; signature adds ~nothing over B0b 0.714.
- Pre-mortem: strongest — margin/dots ARE the decision variables Monty already thresholded,
  so retrieving on them double-counts the same signal (kNN over outputs of the same
  function); most likely — C-sig ≈ C-eid ≈ 0.75 vs B0b 0.714, n.s. Nearest-failure:
  v1.2 base-rate parity (same verdict expected, stronger: now with Monty's own variables).
- What proves this wrong: C-sig beats B0b at half-bar with McNemar p<0.05 (internal state
  carries content beyond labels AND base rate).

Zero kernels, zero pool spend. Post-review + countersign owed at close.
