# Stage 1.5 mini-prereg v0.6 — builder-refinement calibration trial (DRAFT, UNCOUNTERSIGNED) (2026-12-17)

Status: DRAFT filed **before** any v0.6 compute. Owner order 2026-12-17: "No parking, lets try a different builder?" (continued). Verdicts named: v0.3 VALIDITY FAIL (`c308fda1`); v0.4A/B/C calibration STOPs (`d8d059b2`/`edcbb01c`/`ea1ece76`); v0.5 new-builder STOP (`fceaf13a`: SBM-EM B4 23/40 and modularity B5 24/40 both *below* the B1 spectral anchor 30/40). **The bar does not move:** calibration gate 34/40 on both contrasts; confirmatory p<.01 AND ≥16/20. Fresh calibration block **1101–1140**; confirmatory 1001–1020 still reserved/unscored (note overlap-free: 1101+ block is disjoint). Spent blocks: 7–26, 401–420, 601–640, 701–740, 801–840, 901–940.

Diagnosis guiding this round: replacing spectral clustering outright (EM from generic inits, modularity agglomeration) loses information spectral already extracts. Untried refinements keep the spectral partition and change one component at a time: (i) frontier assignment by SBM likelihood (edges + non-edges) instead of plurality votes; (ii) greedy single-node SBM-likelihood refinement of the spectral partition (hard EM); (iii) normalized-Laplacian spectral embedding geometry. B1 anchor included on the fresh block.

## 1. Frozen components (verbatim)

Graph `068a7f88`; policies/salts/`startNode`/`runArm`; evidence E; B1 visited-only spectral (v0.4A); P0 own-frontier probing; rig R1 (v0.4A §4, index within 1101–1140); scorer-side truth only; discovery-order-only tie-breaking (no room-ID dependence).

## 2. New builders (definitions frozen here)

Common helper — **block model from hard labels** (visited-induced adjacency matrix A, labels l): counts n_k; π_k = max(1e-12, n_k/n); ordered-pair edge sums E_kl = Σ_{i≠j, l_i=k, l_j=l} A_ij and pair counts D_kl = #{i≠j: l_i=k, l_j=l}; θ_kl = clip((E_kl+0.5)/(D_kl+1), 1e-4, 1−1e-4); hard log-likelihood LL = Σ_i log π_{l_i} + Σ_{i<j} [A_ij logθ_{l_i,l_j} + (1−A_ij) log(1−θ_{l_i,l_j})].

- **B7 (spectral + likelihood frontier):** visited labels = B1 spectral. θ/π from block model at those labels. Frontier assignment = B4 likelihood rule (v0.5 §2: score(c) = log π_c + Σ_l [e_l(u) logθ_cl + (tot_l − e_l(u)) log(1−θ_cl)], candidate order by earliest visited member, strict improvement to replace).
- **B6 (spectral + greedy SBM refinement + likelihood frontier):** start from B1 labels; repeat sweeps (≤20): for each visited node i in discovery order, try moving it to each other block, keeping the move iff block-model LL (θ/π re-estimated per trial) strictly improves by >1e-9 (ties keep current block; candidate blocks tried in order 0,1,2); stop when a full sweep makes no move. Frontier = likelihood rule with final θ/π.
- **B6Q (B6 refinement + plurality frontier):** identical refined labels to B6; frontier by frozen plurality rule. (Isolates refinement vs assignment effects.)
- **B8 (normalized spectral):** embedding from symmetric normalized Laplacian I − D^(−1/2)AD^(−1/2) on the visited-induced subgraph (isolated nodes: zero row), eigenvectors 2–4 (`jacobiEigen`), row-normalised, `kmeansMulti` — otherwise identical to `spectralLabels`. Frontier = plurality rule.

## 3. Grid (5 configs, all T*=48, P0; order frozen)

1. `B1P0@48` anchor · 2. `B7P0@48` · 3. `B6P0@48` · 4. `B6QP0@48` · 5. `B8P0@48`

## 4. Contrasts, eligibility, selection (bar unchanged)

As v0.4B §4 (index within 1101–1140): eligible iff 0 degenerate seeds on both contrasts; score = min(winsNN, winsRig), tie-breaks meanNN, meanRig, grid order; **STOP iff no eligible or selected winsNN<34 or winsRig<34**. Donor control (E3-adapted) only for a selected config, filed for band-setting. All configs reported.

## 5. Consequences

- **Pass:** v0.6-confirmatory draft freezing the selected config (donor bands bootstrap from its 40 seed controls; H2 report-only; twin asserts; seeds 1001–1020; bars p<.01 AND ≥16/20) → battery → countersign → parse-check → separate fire order. (Separate acts.)
- **STOP:** closeout with diagnostics per component (assignment-only B7 vs refinement B6/B6Q vs geometry B8), so any further builder iteration is targeted rather than speculative. Bar may not be lowered in any case.
