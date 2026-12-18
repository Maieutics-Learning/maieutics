# Stage 1.5 mini-prereg v0.7 — normalized-spectral builder round (DRAFT, UNCOUNTERSIGNED) (2026-12-17)

Status: DRAFT filed **before** any v0.7 compute. Owner order 2026-12-17: "No parking, lets try a different builder?" (continued). Verdicts named: v0.3 VALIDITY FAIL (`c308fda1`); v0.4A/B/C STOPs (`d8d059b2`/`edcbb01c`/`ea1ece76`); v0.5 STOP (`fceaf13a`, SBM-EM/modularity below anchor); v0.6 STOP (`1f2b0633`, best B8 normalized spectral 32/40 dz 0.875 vs B1 anchor 30/40 dz 0.667 on same block; likelihood frontier B7 dz 0.711 > B1 0.667; greedy refinement B6/B6Q hurt). **The bar does not move:** calibration gate 34/40 both contrasts; confirmatory p<.01 AND ≥16/20. Fresh calibration block **1201–1240**; confirmatory 1001–1020 reserved/unscored and disjoint. Spent: 7–26, 401–420, 601–640, 701–740, 801–840, 901–940, 1101–1140.

Rationale: v0.6's within-block paired comparisons identify two improving components — normalized-Laplacian embedding geometry (B8: wins +2, mean diff +0.026, dz +0.21 over B1 same-block) and likelihood frontier assignment (B7 vs B1: dz +0.04 at equal geometry). This round combines/substitutes those components on a fresh block: B8+likelihood, B8-consensus, embedding dimensions 2 and 5. B1 anchor retained for within-block comparability. Winner's-curse caution applies to B8's 32/40 (max of 5); the 34/40 gate and fresh confirmatory seeds remain the protection.

## 1. Frozen components (verbatim)

Graph `068a7f88`; policies/salts/`startNode`/`runArm` at T*=48; evidence E; spectral helpers incl. `jacobiEigen/kmeansMulti` (Stage 1 extraction); block-model helper and likelihood-frontier rule (v0.6 §2); plurality frontier rule (v0.3 §4); rig R1 (index within 1201–1240); P0 own-frontier probing; scorer-side truth only; discovery-order tie-breaking only.

## 2. Builders (definitions frozen here)

Normalized embedding: symmetric normalized Laplacian L = I − D^(−1/2)AD^(−1/2) on visited-induced subgraph (isolated node: zero row), A from observed adjacency; points = rows of eigenvectors 2..(d+1) (`jacobiEigen` vecs[1..d]), row-normalised (||·|| guard 1). Guard n<6 → singleton labels (as prior builders).

- **B1:** unnormalized `spectralLabels(visited)`, plurality frontier. (anchor)
- **B8:** normalized embedding d=3, `kmeansMulti`, plurality frontier. (v0.6 replication)
- **B9:** B8 labels + block-model θ/π at those labels + **likelihood frontier** (v0.6 rule).
- **B10:** normalized embedding d=3 + **consensus**: co-assignment over the 7 `kmeansMulti` starts' `kmeansRun` labellings, deterministic average-linkage agglomeration on distance 1−co-assignment to 3 clusters (tie-breaks as v0.4A B2), labels renumbered by earliest member; plurality frontier.
- **B11:** normalized embedding **d=2**, plurality frontier.
- **B12:** normalized embedding **d=5**, plurality frontier.

## 3. Grid (6 configs, all T*=48 P0, order frozen)

`B1P0@48` · `B8P0@48` · `B9P0@48` · `B10P0@48` · `B11P0@48` · `B12P0@48`

## 4. Contrasts, eligibility, selection (bar unchanged)

As v0.4B §4 (index within 1201–1240): eligible iff 0 degenerate seeds both contrasts; score = min(winsNN, winsRig), tie-breaks meanNN, meanRig, grid order; **STOP iff no eligible or selected winsNN<34 or winsRig<34**. Donor control (E3-adapted) only for a selected config, filed for band-setting. All configs reported.

## 5. Consequences

Pass → v0.7-confirmatory draft freezing the selected config (bands bootstrap from its 40 seed controls; H2 report-only; twin asserts; seeds 1001–1020; bars p<.01 AND ≥16/20) → battery → countersign → parse-check → separate fire order. STOP → closeout; the normalized-geometry family will have had two fresh-block chances (v0.6, v0.7) at the unchanged gate.
