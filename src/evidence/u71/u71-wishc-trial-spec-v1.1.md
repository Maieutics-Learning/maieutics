# WISH-C S2/S3/S4/S5 trial specs (FROZEN v1.1, filed BEFORE code)

## S2 Q re-check (12 Q-COMP, descriptive, CPU)
- Q-COMP rule filed v1.1 (n=12 graphs; c0 seed 4000+k, c1 seed 5000+k, k=0..11; plane half x+2.0; N=48; genes g0=g1=+0.6; jitter N(0,0.02)). Correct answer SET {0,1}.
- Path: build_q (GraphObjectModel k_n=2) -> qvec19 float32-canon -> query Em/ev filed -> W prototypes (means) / Wn unit-norm.
- Per Q graph: label/margin (nearest-rival gap)/L/abstain/MISSING-FLAG + top-2 descriptive. Interleaved 12 clean re-check.
- Verdicts: Q-FAIL iff mean set-recall <1.0 (1.0/0.5/0.0 filed) AND Q-BLIND iff >=9/12 L==2+no-abstain+margin>=0.05 else Q-FLAG. Filed verbatim.

## S3 M1 menu (A-D + E + NULL + singles, CPU)
- A unit-norm / B second-look / C repair-kit / D keep-as-is (WISH-M v1.1 verbatim, L==0 abstain).
- E subset-pair (filed): 21 candidates (6 singletons + 15 pair-means of W rows; ties: lower indices then smaller size); per query nearest candidate wins; outputs singleton label or pair set; NO abstain on E. Subset-margin = second-best candidate gap; L via same SCALE (descriptive).
- NULL (filed control with teeth): uniform over 21 candidates per query, seeded (seed 6000+k per graph, filed); same scoring. Teeth: E must beat D AND NULL on Q-score else E-FAIL/demote even if E beats D.
- Singles ablation (descriptive): singleton-only decoder (6 candidates) Q-score alongside E; pairs must beat singles descriptively.
- Same 12 clean + 12 Q per arm. Clean-intact 12/12 every arm else BLOCKED-HARM. Lexicographic winner: clean -> Q-score -> margin-gain vs D >=0.05 tie-break -> tie NONE. Exact permutation p descriptive (labels-shuffled null over 12 Q, 2000 shuffles filed, CPU).
- Expectation (not a bar): MENU-PICK-E.

## S4 M2 free (blinded 24-config + null, CPU AFTER M1)
- Space: decoder {single-argmax, subset-pair} x proto {mean, unit-norm} x abstain-margin {0.0, 0.05, 0.1} x relook {off, on} = 24 configs, hashed execution order (sha256 cfg index), no names shown. Plus NULL reference (same as S3, descriptive).
- Same 12+12, same lexicographic rule. FREE-PICK-subset / FREE-PICK-single / FREE-NONE. NOT-CRUTCH iff best decoder == M1 winner decoder.
- Expectation (not a bar): FREE-PICK-subset.

## S5 gates T24a-e (HALT)
- T24a SHA==a82d8a08; T24b this spec + schema + 3 prompts predate kernel; T24c float32 canon; T24d CPU-only + no-gradients grep; T24e air-gap (redaction: no arm/decoder/op/candidate strings in visible JSON; fresh-instance proof; blindness grep: no A-E/subset/pair/null/single/menu/config/index strings in decider input). Fail = HALT.
