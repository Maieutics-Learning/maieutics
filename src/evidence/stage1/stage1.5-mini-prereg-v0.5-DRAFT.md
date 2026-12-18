# Stage 1.5 mini-prereg v0.5 — new-builder calibration trial (DRAFT, UNCOUNTERSIGNED) (2026-12-17)

Status: DRAFT filed **before** any v0.5 compute. Owner order 2026-12-17: "No parking, lets try a different builder?" This reopens the Stage 1.5 line explicitly on the parked verdict set it must name: v0.3 VALIDITY FAIL (`c308fda1`) and calibration STOPs v0.4A (`d8d059b2`), v0.4B (`edcbb01c`), v0.4C (`ea1ece76`). **The bar does not move:** calibration gate 34/40 wins (85%) on both contrasts; confirmatory bar exact perm p<.01 AND ≥16/20 unchanged. Fresh calibration block **901–940**; confirmatory block 1001–1020 remains reserved and unscored. Spent blocks never reused: 7–26, 401–420, 601–640, 701–740, 801–840.

Rationale: three rounds established that spectral/k-means builders on binary visited adjacency plateau at dz≈0.6 / ~70% seed wins, and that the R1 correspondence rig is sound (37–40/40). Builder *tuning* within that family (horizons, weighting, conditioning, consensus) did not move win consistency. This trial changes builder *class*, keeping explorer, evidence, graph, scoring contrasts, rig, and gate identical — single-variable discipline preserved at the builder slot, which is the slot the parked rounds indicted.

## 1. Frozen components (verbatim)

Graph `068a7f88` asserted; policies nav/nb/rand salts 1/2/3; `startNode`/`runArm`; evidence E; B1 visited-only spectral exactly as v0.4A (anchor); P0 own-frontier pairs and P2 support≥2 pairs exactly as v0.4B; rig R1 exactly as v0.4A §4 (99 reps, index within 901–940, micro pair accuracy on nb config pairs); scorer-side truth only. All builders consume only E. All initialisation/tie-breaking derives from discovery order and evidence structure only (no room-ID dependence; twin invariance is a Stage-B driver assert, retained).

## 2. New builders (definitions frozen here)

### B4 — Bernoulli SBM, variational EM (primary candidate)

Visited-induced subgraph (nodes = visited in discovery order; A = observed adjacency among them). Model: 3 blocks, priors π, symmetric edge probabilities θ_kl. Variational EM, deterministic inits:
- Inits: **spec** = B1 spectral labels over visited; **disc** = discovery-order thirds (node i → block min(2, ⌊3i/n⌋)). Soft responsibilities start 0.9/0.05.
- Iterate ≤60: M-step π_k = mean responsibility; θ_kl = (E_kl + 0.5)/(D_kl + 1) clipped to [1e-4, 1−1e-4], where E_kl = Σ_{i≠j} r_ik·A_ij·r_jl (ordered pairs), D_kl = (Σ_i r_ik)(Σ_j r_jl) − Σ_i r_ik·r_il. E-step: r_ik ∝ π_k · exp(Σ_l [ (Ar)_il·logθ_kl + ((Σ_j r_jl − r_il) − (Ar)_il)·log(1−θ_kl) ]). Stop when max responsibility change < 1e-7. Final M-step; hard labels = argmax r (ties → smallest block). Select the init with higher hard-assignment log-likelihood Σ_i log π_{l_i} + Σ_{i<j}[A_ij logθ + (1−A_ij) log(1−θ)] (tie → spec first).
- **Frontier assignment (likelihood, uses non-edges):** for frontier room u and candidate block c: score(c) = log π_c + Σ_l [ e_l(u)·logθ_cl + (tot_l − e_l(u))·log(1−θ_cl) ], where e_l(u) = #visited neighbours of u with hard label l, tot_l = #visited with label l. Argmax; candidate order for ties = blocks by earliest visited member in discovery order (empty blocks last), strict improvement required to replace.

### B5 — Modularity agglomerative (secondary candidate)

Visited-induced subgraph; start singletons; repeatedly merge the cluster pair maximising modularity gain ΔQ for Q = Σ_c [L_c/m − (D_c/2m)²] (L_c internal edges, D_c degree sum, m total edges; Δ computed exactly per candidate pair), ties by smaller (min discovery index of the pair, then larger). Continue until exactly 3 clusters remain (forced merges even if ΔQ<0). Labels renumbered by earliest member in discovery order. Frontier assignment = frozen plurality rule (as B1).

## 3. Grid (5 configs, order frozen)

1. `B1P0@48` — anchor replication on the fresh block.
2. `B4P0@48`
3. `B5P0@48`
4. `B4P0@32`
5. `B4P2@48` (B4 + support≥2 probing)

## 4. Contrasts, eligibility, selection (bar unchanged)

As v0.4B §4: dNN and dRig paired per seed (degenerate/null ⇒ diff 0, counted); eligible iff 0 degenerate seeds on both contrasts; score = min(winsNN, winsRig), tie-breaks meanNN, meanRig, grid order; **STOP iff no eligible config or selected winsNN<34 or winsRig<34**. Donor control (E3-adapted, 999 reps, cyclic within 901–940) computed only for a selected config and filed for band-setting. All configs reported win or lose.

## 5. Consequences

- **Pass:** draft v0.5-confirmatory freezing the selected config (donor bands by central-95% bootstrap of the 40 seed controls; H2 report-only; twin G′ asserts incl. builder label-invariance for B4/B5; seeds 1001–1020; bars p<.01 AND ≥16/20 on H1 and R1) → battery → countersign → driver parse-check → separate fire order. (Separate acts, not licensed here.)
- **STOP:** file closeout with per-config diagnostics. A further builder iteration would require yet another amendment on a fresh block (1101–1140) under owner order; the confirmatory bar and 34/40 calibration gate may not be lowered in any case.
