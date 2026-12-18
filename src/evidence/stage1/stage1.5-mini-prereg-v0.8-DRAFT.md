# Stage 1.5 mini-prereg v0.8 — post-confirmatory builder round (DRAFT, UNCOUNTERSIGNED) (2026-12-17)

Status: DRAFT filed **before** any v0.8 compute. Owner order 2026-12-17: "Lets go ahead and figure out what we can do to get 1.5 to pass", then "Approved of A" (diagnosis option A; see `stage1.5-v08-diagnosis-and-path.md`). Verdicts named: v0.3 VALIDITY FAIL (`c308fda1`); v0.4A/B/C STOPs (`d8d059b2`/`edcbb01c`/`ea1ece76`); v0.5 STOP (`fceaf13a`); v0.6 STOP (`1f2b0633`); v0.7 GATE PASS (`fcebf673`, B11 selected); **v0.7-confirmatory FIRED VALIDITY FAIL** (`96c00fde`: nb donor control outside band AND H1 gate 15/20 p=0.010750770568847656 both fail; rig R1 20/20 PASS). **The bar does not move:** calibration gate 34/40 both contrasts; confirmatory p<.01 AND ≥16/20. Fresh calibration block **2001–2040**; confirmatory **3001–3020** reserved/unscored and disjoint. Spent: 7–26, 401–420, 601–640, 701–740, 801–840, 901–940, 1001–1020, 1101–1140, 1201–1240.

Rationale (diagnosis findings): confirmatory dz halved to 0.558 (winner's curse on B11's selection block); ceiling coupling corr(diffNavNb, nbAcc)=−0.666 persists; donor bands for any future confirmatory will use predictive mean-of-20 intervals (option B, adopted in the confirmatory draft if this round passes — it does not change the H1/rig bars). This round tests builder variants aimed at per-seed consistency: tau-regularized normalized geometry (sparse-graph fix), normalized geometry over the full observed graph, and d=2 consensus. B11 anchor retained for within-block comparability. Winner's-curse caution applies to any winner here; the 34/40 gate and fresh confirmatory seeds remain the protection.

## 1. Frozen components (verbatim)

Graph `068a7f88`; policies/salts/`startNode`/`runArm` at T*=48; evidence E; spectral helpers incl. `jacobiEigen/kmeansMulti` (Stage 1 extraction); plurality frontier rule (v0.3 §4); rig R1 (index within 2001–2040); P0 own-frontier probing; scorer-side truth only; discovery-order tie-breaking only. Consensus helper as v0.7 B10 (v0.4A B2 tie-breaks).

## 2. Builders (definitions frozen here)

Normalized embedding: symmetric normalized Laplacian L = I − D^(−1/2)AD^(−1/2) (isolated node: zero row), A from observed adjacency; points = rows of eigenvectors 2..(d+1) (`jacobiEigen` vecs[1..d]), row-normalised (||·|| guard 1). Guard n<6 → singleton labels (as prior builders).

- **B13:** **tau-regularized** normalized embedding d=2 on visited-induced subgraph: L_τ = I − D_τ^(−1/2)AD_τ^(−1/2) with D_τ = D + τI, τ = mean node degree of the visited-induced subgraph; `kmeansMulti`; plurality frontier.
- **B14:** normalized embedding d=2 over the **visited+frontier observed graph** (nodes = evidence order, adjacency = observed door lists restricted to observed pairs, symmetric closure as in the builder's sparse map); visited-room labels taken from that clustering; plurality frontier for frontier rooms (votes from their observed visited neighbours' labels, tie-break as frozen).
- **B15:** normalized embedding d=2 (visited-induced) + **consensus** as v0.7 B10 (co-assignment over the 7 `kmeansMulti` starts' labellings, deterministic average-linkage agglomeration to 3 clusters, renumbered by earliest member); plurality frontier.
- **B11:** normalized embedding d=2, `kmeansMulti`, plurality frontier. (anchor replication)

## 3. Grid (4 configs, all T*=48 P0, order frozen)

`B13P0@48` · `B14P0@48` · `B15P0@48` · `B11P0@48`

## 4. Contrasts, eligibility, selection (bar unchanged)

As v0.4B §4 (index within 2001–2040): eligible iff 0 degenerate seeds both contrasts; score = min(winsNN, winsRig), tie-breaks meanNN, meanRig, grid order; **STOP iff no eligible or selected winsNN<34 or winsRig<34**. Donor control (E3-adapted, 999 reps) only for a selected config, filed for band-setting (any future bands: predictive mean-of-20 bootstrap from its 40 seed controls, per diagnosis option B). All configs reported.

## 5. Consequences

Pass → v0.8-confirmatory draft freezing the selected config (predictive-20 donor bands; H2 report-only; twin/audit asserts; seeds 3001–3020; bars p<.01 AND ≥16/20 unchanged) → battery → countersign → driver parse-check (not run) → separate fire order. STOP → closeout; next owner decision is park (diagnosis E) or explorer redesign (diagnosis C) under a fresh order.
