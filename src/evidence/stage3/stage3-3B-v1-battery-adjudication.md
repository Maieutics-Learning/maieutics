# Stage 3B v1 battery adjudication + driver build (2026-12-29) — NO COMPUTE ON RESERVED SEEDS

Owner order (2026-12-29): "up to you whether you want 3a or move onto 3b".
3A was chosen complete at claim grade (scoped); 3B v1 draft filed
`stage3-3B-v1-prereg-DRAFT.md`, batteried, patched, and its scan driver built
with parse + non-reserved smoke test only. **No reserved seed (119001+) has
been scored. Countersign and a separate fire order are still required.**

## Battery legs (full uncompressed draft, 6818 chars, no chat context)

- Leg 1 (this agent, exact reconstruction): verified 24 probes/seed × 40 =
  960; 12 positive (3 per cluster × 4) + 12 negative (2 per cluster pair × 6)
  = 24; +40 of 960 = exactly +1 probe/seed average (~+4.17% accuracy); sign
  alpha numerator `sum_{k>=34} C(40,k) = 4598479`,
  `4598479/2^40 = 4.182292286714073e-6`, required-wins table n'=28..40 =
  `28,28,28,28,29,30,30,31,32,32,33,34,34`; max spent seed across all 51
  filed ledgers = 118040, so 119001/120001/121001 blocks are disjoint and
  fresh; G1 masterSeed 20261215 differs from GM0 20261214; G1 adjHash
  `16762d35` (from non-reserved smoke test).
- Groq (`openai/gpt-oss-20b`): first 4 attempts on the long draft returned
  empty outputs (8000 completion tokens spent on reasoning); concise-prose
  retry on the same full draft returned 3858 chars, NEEDS-FIXES. Raw:
  `stage3-3B-v1-battery-raw-groq.txt`.
- Gemini ladder: `gemma-4-26b-a4b-it` high demand (194 chars),
  `gemini-3.6-flash` returned 9015 chars, NEEDS-FIXES; `gemini-3.5-flash`
  returned empty on both tries. Raws: `stage3-3B-v1-battery-raw-gemini.txt`
  (includes ladder attempts and Groq empty attempts) and
  `stage3-3B-v1-battery-raw-gemini35.txt`.

## Accepted fixes (patched into draft before driver build)

1. **Pooled floor arithmetic slip (Groq, real):** "+24 of 960" was described
   as ">= +1 probe per seed", but 24/40 = 0.6 probe/seed. Fixed floor to
   **+40 of 960** (+1 probe/seed average) on both gates, still pre-compute and
   not scan-derived.
2. **"all four seeds blocks distinct" typo (Groq + Gemini-3.6):** only three
   blocks exist. Fixed to "all seed blocks (scan, calib, conf) mutually
   disjoint".
3. **K-selection tie-break order ambiguous (Gemini-3.6):** specified strict
   ascending evaluation K in {2,3,4,5}, update iff `g(K) - best_g > 1e-12`.
4. **Visited-subgraph Laplacian / degeneracy (Gemini-3.6):** specified full
   induced subgraph (not per component), and fallback K=3 when m<2 explicitly
   suspends the K<=m rule.
5. **kmeansMultiK / frontier tie-breaks undefined (Gemini-3.6):** defined the
   7 starts, farthestGreedy(pts, st, K), 200-iteration kmeansRun, lowest
   inertia, earliest start on tie; at K=3 identical to frozen `kmeansMulti`.
   Frontier plurality rule stated verbatim (strict `>` over clusterOrder).
6. **Candidate probe ordering undefined (Gemini-3.6):** all `(u,v)` with
   `u<v` sorted lexicographically before frozen `pickK`.
7. **Claim-scope overreach (Gemini-3.6):** softened "fresh, independently
   designed task family" to "fresh G1 graph with a different number of
   clusters", listed carried frozen hyperparameters explicitly, and disclosed
   that FULL vs nb+B13 is a bundled machinery control (not isolated explorer
   or builder ablation); only FULL vs FROZEN-k3 isolates the K assumption.
8. **Plain-English / exactness polish:** `4598479/2^40` marked with
   "approximately 4.182292e-6"; "exact sign-flip permutation test (exact
   dynamic program)"; walk can change label coverage but cannot bias probes.

## Rejected rival findings (checked against draft and drivers)

- Groq: "24/960 = 0.025 yet says +1 per seed, fix to +24 per seed" — the
  premise was right (0.6, not 1) but the proposed fix was wrong; +40/960 is
  the correct +1/seed floor.
- Groq: "max spent seed 118040 conflicts with 119001-121040, seeds not clean"
  — false; all 3B blocks are strictly above 118040, no overlap.
- Groq: "kmeansMultiK differs from kmeansMulti at K=3" — false; same 7 starts,
  same farthestGreedy(...,3), same kmeansRun, so B13 is reproduced verbatim.
- Groq: "fraction is approximate, use exact rational" — draft gives the exact
  fraction `4598479/2^40` and now marks the decimal with "approximately".
- Gemini-3.6: referenced a nonexistent "Stage 3A module `k_means.js`" —
  rejected; the frozen function is `kmeansMulti` inside the 3A driver, and
  `kmeansMultiK` is now defined verbatim in the draft.
- Gemini-3.6: "disconnected visited graph undefined" — already defined as the
  full induced-subgraph Laplacian with zeros dropped; clarified wording only.

## Driver build (parse + non-reserved smoke test, NOT FIRED)

`src/evidence/stage3/stage3-3B-v1-scan-driver.js` (56271 chars) derived from
`stage3-3A-conf5-driver.js` (`ab2ed6f8`): frozen GM0 prefix retained verbatim
(identity assert 120/120 + GM0 `068a7f88`), appended G1 section (N1=64, C1=4,
masterSeed 20261215, wfB salt 12 with inherited stay-put fix, K-selection by
relative eigengap, `buildModelForK` reproducing B13 at K=3, balanced 24-pair
probes) and 3B v1 scan logic on 119001-119040.

- Parse: PASS as async function body (`AsyncFunction` constructor).
- Smoke test: in-memory seed substitution to **non-reserved diagnostic seeds
  1-3 only** (no ledger written, no reserved seed scored) — ran clean:
  identity 120/120, GM0 `068a7f88`, G1 adjHash `16762d35`, selected K
  distribution `{2:1, 3:1, 4:1}` on those three diagnostic seeds.
- Disclosed risk: the relative-eigengap rule picked K=2 or K=3 on 2 of 3
  diagnostic seeds, so FULL may tie or lose on many real seeds and the scan
  could FAIL. Bars and rule are predeclared and stay unmoved; a scan FAIL
  rests STOP with no retroactive tuning.

## Status

3B v1 DRAFT (patched) + battery 3 effective legs + scan driver parse/smoke
PASS. Awaiting owner countersign naming draft + driver hashes, then a separate
fire order. No 3B seed scored. Stage 3A standing untouched (3A5 ESTABLISHED
claim-grade scoped; v1-v4 FAIL verdicts stand). Stage 3C not started.
