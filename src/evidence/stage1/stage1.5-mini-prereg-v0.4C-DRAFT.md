# Stage 1.5 mini-prereg v0.4C — final calibration round (DRAFT, UNCOUNTERSIGNED) (2026-12-17)

Status: DRAFT amendment filed **before** any v0.4C compute. Owner order 2026-12-17: "keep figuring out how to get it to pass (without moving the bar)". **The bar does not move:** calibration gate stays 34/40 (85%) on both contrasts; confirmatory bar stays exact perm p<.01 AND ≥16/20. This is the final round of the retry budget predeclared in v0.4B (v0.4B + v0.4C). **If v0.4C STOPs, the Stage 1.5 line parks** at v0.3 VALIDITY FAIL + Stage-A/B/C calibration STOPs; no further calibration rounds without a new owner order naming the parked verdicts.

Predecessors (all stand): v0.3 VALIDITY FAIL (`c308fda1`); v0.4A STOP (`d8d059b2`, best 27/40); v0.4B STOP (`edcbb01c`, best B1P0@48 31/40, dz 0.674). Spent blocks: 7–26, 401–420, 601–640, 701–740. Fresh block here: **801–840** only. Confirmatory 1001–1020 untouched.

## 1. What v0.4B diagnostics left untried (rationale for this grid)

At T*=48 the nav coverage advantage is already partly saturated (nav visits ≈39/48 rooms; by T=96 arms converge and frontier pairs degenerate — v0.4B closeout). Two levers remain: **(a) shorter horizons** T=24/32, where nav's balanced coverage should be relatively larger before nb/rand catch up, while frontier sets stay large; **(b) B3, a traversal-weighted builder** that uses door-traversal counts (nav traverses its evidence evenly; nb/rand concentrate), information B0/B1/B2 ignore (binary adjacency only). Dropped from v0.4B diagnostics: P2 support conditioning (hurt), P3 pairwise-common (hurt), P4 macro (proved identical to P0), T=96 (degenerate), B0/B2 (dominated by B1 on both blocks).

## 2. Frozen components

Graph `068a7f88`; policies/salts/`startNode`/`runArm`; evidence E; B1 exactly as v0.4A; rig R1 exactly as v0.4A §4 (99 reps, index within 801–840); P0 own-frontier pairs and P2 support≥2 pairs exactly as v0.4B §2. **B3 (new):** visited-only weighted spectral — nodes = visited rooms in discovery order; edge weight w(u,v) = number of traversals between u and v in the trace (both directions summed); weighted Laplacian L (off-diagonal −w, diagonal Σw); embedding = eigenvectors 2–4 of `jacobiEigen(L)`, row-normalised (identical convention to `spectralLabels`); labels = `kmeansMulti` (identical starts/winner rule); frontier assignment = frozen plurality rule (unweighted observed neighbours). All builder inputs remain E only.

## 3. Grid (6 configs, order frozen)

1. `B1P0@48` — anchor replication (B1 validation across a third block).
2. `B1P0@24`
3. `B1P0@32`
4. `B1P2@32`
5. `B3P0@48`
6. `B3P0@32`

## 4. Contrasts, eligibility, selection (bar unchanged)

As v0.4B §4: dNN and dRig paired per seed (degenerate/null ⇒ diff 0, counted; rig micro on nb config pairs — P0 own pairs, P2 support-filtered pairs); eligible iff 0 degenerate seeds on both contrasts; score = min(winsNN, winsRig), tie-breaks meanNN, meanRig, grid order; **STOP iff no eligible config or selected winsNN<34 or winsRig<34**. Donor control (E3-adapted, 999 reps, cyclic within 801–840) computed only for a selected config and filed (seedControls) for later band-setting. All configs reported.

## 5. Consequences

- **Pass:** draft v0.4 confirmatory (selected config frozen; donor bands by central-95% bootstrap of the 40 v0.4C seed controls; H2 report-only; twin asserts; seeds 1001–1020; bars p<.01 AND ≥16/20 on H1 and R1) → battery → countersign → driver parse-check → separate fire order. (Separate acts, not licensed here.)
- **STOP:** park the Stage 1.5 line; closeout filed; no further rounds, drafts, or fires under v0.4A/B/C. Stage 1 PASS (v4.0) unaffected throughout.
