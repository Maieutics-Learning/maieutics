# Stage 1.5 v0.9-confirmatory — closeout (2026-12-18)

Owner fire order verbatim (chat, 2026-12-18): "Create driver and fire". Driver `stage1.5-driver-v09conf.js` (37498 chars) built from frozen components, parse-checked constructed-only (one splice fault — missing comma after `bandsBasis` — found and fixed before any run; parse PASS after fix), then fired twice on fresh seeds **3001–3020** — **bit-identical**, canonical hash `3068a86d` (walls 2552/2332ms; ledgers byte-identical, filed `stage1.5-wave1-v09conf.json`), adjHash `068a7f88`, sourceHash `abde4681`.

## Result: PASS (all gates)

- **H1 (primary):** wfB>nb **17/20** wins (bar ≥16), exact paired permutation **p = 0.0001735687255859375** (bar <.01) — gate PASS. Mean diff +0.11645672053067042, dz 0.9595652072178459. Losing seeds: 3002 (−0.0940), 3010 (−0.0775), 3011 (−0.0012).
- **Rig R1:** 20/20, p = 9.5367431640625e-07 — gate PASS (mean diff +0.23088944564872307, dz 2.597485028681308).
- **Donor validity:** all three arm controls inside their frozen predictive bands — wfB 0.5819761187239869 ∈ [0.5766083523389043, 0.5924312992852807]; nb 0.5745277126796414 ∈ [0.5623326496319183, 0.5750117529709965]; rand 0.5666947445506789 ∈ [0.5524534912317123, 0.570435135096697]. Defined seeds 20/20 all arms.
- **Twin verified** (traversal + e1-predictions, label invariance holds for wfB), **identity 120/120**, 0 degenerate seeds any arm.
- Arm accuracy means: wfB 0.9205949133618404 > nb 0.8041381928311697 > rand 0.782391172401944. Distinct rooms (means): wfB 41.05, nb 28.70, rand 22.45.
- **H2 REPORT-ONLY** (no verdict claimed): eligible 5/20 seeds (3007, 3008, 3011, 3013, 3020), diagnostic wins 5/5, diagnostic permP 0.03125, meanLoss −0.005706521739130438, lossSigns 0 positive / 19 zero / 1 negative, no empty-unaffected seeds.

Verdict object: `{h1: "PASS", h2: "REPORT-ONLY", controlPass: true, rigR1Gate: true, rigPass: true, twinVoid: false}`.

## Reading

- Calibration→confirmatory consistency held this time (wfB 38/40 → 17/20, dz 1.784 → 0.960): shrinkage as expected after selection, but above the frozen bars with margin on the permutation gate (p ≈ 1.7e-4 vs .01) and on validity (all donor controls in band; nb nearest its upper edge). The winner's curse that killed B11 (36/40 → 15/20, dz 1.120 → 0.558) did not repeat for the frontier-directed explorer.
- Same-block calibration anchor context: nav+B13 scored 28/40 on seeds 4001–4040 where wfB scored 38/40 — the explorer change, not the block, carried the gate (v0.9 closeout).
- Claim licensed (frozen label): **frontier-directed (wfB) exploration + tau-regularized normalized-spectral (B13) builder beats the non-backtracking comparator on internal frontier prediction** — a new system claim. It does not retroactively validate the Stage-1-verbatim nav claim (v0.3 `c308fda1` and v0.7-confirmatory `96c00fde` VALIDITY FAILs stand).

## Status / next step

**Stage 1.5 PASS (v0.9 confirmatory track)** as scoped. This licenses *drafting* a Stage 2 prereg only — Stage 2 requires its own mini-prereg + battery + countersign + separate fire order, and a live neoRL/mesostructure loop remains banned/not licensed on the page. Stage 1 PASS (`ed548662`) untouched. Index st15 checkbox left unticked for the owner. Nothing pushed.

Record: v0.3 VALIDITY FAIL + v0.7-confirmatory VALIDITY FAIL + STOPs v0.4A/B/C, v0.5, v0.6, v0.8 stand as history; the PASS above is the v0.9 track's verdict on its own frozen claim.
