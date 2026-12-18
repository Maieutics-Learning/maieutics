# Stage 1.5 v0.3 — formal battery adjudication (2026-12-17)

Owner order, verbatim (chat, 2026-12-17): "Ok, so lets go ahead and do the battery on v0.3"

Artifact: `stage1.5-mini-prereg-v0.3-DRAFT.md` (21986 chars), countersigned version (see `stage1.5-v03-countersign.md`). This battery cannot patch the countersigned text; an adopted patch would require a v0.4 + fresh countersign. Raws saved verbatim via `page_eval` resultPath BEFORE extraction (house §3).

| Leg | Raw file | Result |
|---|---|---|
| Leg1 reconstruction (`generateText`, neutral) | `stage1.5-v03-battery-leg1-raw.json` (6886B, hash 27c9da7e) | Faithful through Limitations item 5, then truncated at generation cap |
| Leg3 rival (`generateText`, hostile) | `stage1.5-v03-battery-leg3-raw.json` (5677B, hash 9603b4a5) | VERDICT: PARTIAL, 5 findings |

Already filed on this same artifact version (post-countersign §7 election legs, adjudicated in `stage1.5-v03-battery-adjudication.md`): Gemini math audit REJECT/4 findings, Groq rival PARTIAL/8 findings, OpenRouter WAIVED-unreachable x2 — all 0 spec changes adopted there. This formal round is adjudicated together with those for the stop-rule call below.

## Leg1 ruling — PASS as reconstruction, PARTIAL as file

Faithful and exact on: H1/H2 claims, subject/comparator/rig roles, evidence object + E2 composition, builder (D2-relocated, winner .258124, k=3 supplied) + plurality rule + rebuild-equivalent update, E1 gate (exact sign-flip p<.01 AND ≥16/20), E2 gates (n_e≥10, wins ≥ ceil(4n_e/5), G2 margin 0.004838709677419351), calibration hash `63450440`, all three donor bands to full precision, second graph (MASTER_BASE2=20261215, adjHash `473828c6`, report-only). Truncated at Limitations item 5 by the generation cap (known pattern; same as v0.1 Leg1), so next-stage permissions and the §7 checklist tail were not reconstructed in-output. No discrepancy found in the reconstructed portion. 0 changes.

## Leg3 rulings (5 findings, VERDICT: PARTIAL)

1. **Graph-topology leakage rival (Fatal: yes) — REJECT.** The builder exploiting SBM regularity in the *observed* subgraph is available identically to every arm; H1 is the paired nav-fed vs nb-fed comparison with the same builder, so if local degree/connectivity in nb's evidence sufficed, nb+builder would match nav+builder and H1 would fail on its own bars. No truth adjacency/labels enter (builder-input audit gates that). The proposed shuffled-edge baseline would test a different claim and break the evidence-object semantics. Quantity-vs-distribution pricing already exists report-only (finding 2).
2. **Fixed-edge/volume subsample killer test (Fatal: yes) — REJECT in gating form; adopted form already in spec.** §5 E3 size-matched decomposition truncates nav E to nb's visited count (deterministic first-k) precisely to price this confound. It is report-only by design (battery A7): balanced coverage quantity is part of nav's gated mechanism (Stage 1 coverage) and named in the claim. Making it a gate would re-litigate A7 post-countersign.
3. **Underspecified SBM / D2 Laplacian / frontier discovery order (Fatal: yes) — REJECT/PARTIAL-split.** SBM: §2 states 48 nodes, 3×16 clusters, p_in .22/p_out .022, connectivity rejection, masterSeedUsed, adjHash asserted — the frozen `buildGraph` loop is the binding definition. Frontier discovery order: defined by the §3 evidence construction (E.order insertion order at first entry/observation), not a missing timestamp rule. D2 Laplacian/eigen details: same point as Gemini F1 — PARTIAL as documentation only; binding definition is the frozen Stage 1 v4.0 spectral block extracted verbatim (calibration-v2 pattern) with `sourceHash` asserted in the wave driver. No v0.3 text change adopted.
4. **Power: N=20 / p<.01 unrealistic; H2 eligibility (Fatal: no) — REJECT.** Exact one-sided sign-flip minimum p at n=20 is 2^-20 ≈ 9.54e-07; p<.01 does not require near-perfect separation (the ≥16/20 sign bar is the binding, house-mirrored constraint; Stage 1 v4 passed at p=0.00000286102294921875, 19/20). At n_e=10 the minimum p is 1/1024 < .01, so G1 is attainable; n_e<10 FAIL is predeclared by design. N=60 / p=.05 patches rejected (bar-moving post-countersign).
5. **Alignment overfitting (Fatal: yes) — REJECT.** The alignment mapping is computed from E1 only and used solely to select the surprise room (§5 E2.1–2.2). Targeted/unaffected gains are accuracy differences on a fixed true-cluster pair partition (§5 E2.5) with no aligned labels anywhere in scoring, so the mapping cannot inflate the gain. The reviewer's patch (fix alignment from E1 before update) restates the spec.

## Score and stop rule

Formal Leg1+Leg3 on v0.3: **0 spec changes adopted** (one repeated PARTIAL documentation point on D2-by-reference, priced as the driver `sourceHash` checklist in both adjudications). Combined with the same-artifact pool legs earlier today (Gemini/Groq rulings, 0 changes), two independent reviewer rounds on v0.3 now stand with no adopted patch — loop closed for the v0.3 text under the two-barren-rounds stop rule. Any future textual patch = v0.4 + fresh countersign + fresh battery.

Status unchanged: COUNTERSIGNED (v0.3), NOT FIRED. Next in chain: driver written + parse-checked + NOT run, then a separate explicit fire order.
