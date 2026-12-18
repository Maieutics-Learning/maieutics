# Stage 1.5 mini-prereg v0.4A — Stage A instrument-calibration selection rule (DRAFT, UNCOUNTERSIGNED) (2026-12-17)

Status: DRAFT. This file preregisters a **calibration sweep only** — it licenses no confirmatory claim and no wave. Countersigning a later v0.4 confirmatory text remains a separate act. Stage A compute was owner-approved 2026-12-17 ("approved", after `stage1.5-v04-rig-and-bar-diagnosis.md`).

Owner decisions adopted under that approval (memo recommendations; owner may overturn any before v0.4 countersign): **rig = R1 correspondence rig**; confirmatory n=20 (exact permutation); **H2 report-only** in v0.4. Verdict this line seeks to supersede: Stage 1.5 v0.3 **VALIDITY FAIL** (ledger hash `c308fda1`, `stage1.5-closeout-v03.md`). Seeds 7–26 (v0.3 confirmatory) and 401–420 (v0.3 calibration) are spent for selection purposes and are never reused as confirmatory seeds.

## 1. Purpose and hard stop

v0.3 failed on per-seed consistency, not machinery (diagnosis memo §2): probe-set composition differed per arm, builder noise was large, and calibration-v2 never measured the gated contrasts. Stage A therefore selects an instrument configuration on **fresh calibration seeds 601–640 only**, under the selection rule frozen below, *before* any confirmatory text is countersigned. If no configuration clears the potency stop-gate, Stage A returns STOP and no v0.4 confirmatory draft is written.

## 2. Frozen components (reused verbatim from Stage 1 v4.0 / v0.3 driver)

- Primary graph hash `068a7f88` asserted; policies nav (salt 1) / nb (salt 2) / rand (salt 3); `startNode(seed)`, `runArm`, T*=48; evidence object E (§3 of v0.3: trace, counts, discovery order, observed door lists of entered rooms) built by the verbatim `evidence()` helper; truth from planted `clusterIds` (scorer-side only); `shuffleRooms` Fisher–Yates with mulberry32.
- All builder variants consume **only E** (builder-input audit asserts as in v0.3 driver). k=3 is supplied by design (disclosed assistance, as before).

## 3. Grid: 6 configs = 3 builders × 2 probing modes (T*=48 fixed; horizon sweep deferred)

Builder variants (all use the frozen Stage 1 spectral helpers `jacobiEigen/dist2/farthestGreedy/kmeansRun/kmeansMulti/spectralLabels` extracted from `stage1-driver-v4.0.js`):

- **B0 (v0.3 control):** `spectralLabels(adjacency, order)` over all discovered rooms (visited+frontier), exactly as v0.3 `buildModel`.
- **B1 (visited-only):** `spectralLabels(adjacency, visited)` over visited rooms in discovery order only (`spectralLabels` already restricts the Laplacian to the given node set); frontier rooms excluded from the embedding.
- **B2 (visited-only consensus):** embedding identical to `spectralLabels` over visited rooms (restricted Laplacian, eigenvectors 2–4, row-normalised); run `kmeansRun` from each `kmeansMulti` start (deduped: 0, n−1, ⌊n/2⌋, ⌊n/3⌋, ⌊2n/3⌋, farthest-from-centroid, nearest-to-centroid; `farthestGreedy` centres, k=3); co-assignment fraction = share of runs placing each pair together; deterministic average-linkage agglomerative merging on distance 1−co-assignment until 3 clusters (ties broken by the smaller first-cluster earliest discovery index, then smaller second); labels renumbered by earliest member in discovery order.

Frontier assignment for every builder (frozen, as v0.3 §4): plurality builder-cluster among the frontier room's observed visited neighbours; ties → cluster whose earliest-discovered member is earliest; cluster iteration order = order of first appearance among visited agents in discovery order.

Probing modes (scorer-side pair sets):

- **P0 (v0.3):** each arm scored on its own visited×frontier pairs (`modelPairs` + `scorePairs`).
- **P1 (common support):** per seed, V\* = intersection of the three arms' visited sets; F\* = intersection of the three arms' frontier sets (observed, never entered, per arm evidence); probe pairs = V\*×F\* scored identically for every arm from that arm's model (`groups.get(v) === groups.get(u)`). Empty or single-class (all same-truth) pair set ⇒ degenerate for that seed.

## 4. Contrasts computed per config (calibration seeds 601–640, paired per seed)

For each arm/seed/config: accuracy under the config's probing mode. Degenerate/null accuracy on either side of a contrast ⇒ that seed's diff is defined 0 (non-win), counted in `degenerateSeeds`.

- **H1 contrast:** dNN = acc(nav) − acc(nb). Report wins (d>0), mean, SD, dz=mean/SD.
- **Rig R1 (correspondence):** for the nb arm only, real accuracy (config probing) minus permuted-evidence accuracy. Permuted: A_π(π[r]) = A_nb[r] over the nb assignment domain (E3 convention, `inv[perm[old]]=old`), averaged over 99 reps b=0..98 with `shuffleRooms(940000 + 1009b + 13i + 1)`, i = seed index 0..39 in 601–640, scored on the same probe pairs (all supported by construction). dRig = real − permMean. Report wins/mean/SD/dz.
- No permutation p-values in Stage A (exact 2^40 infeasible); potency is judged on win counts (§5). Stage B (n=20) restores exact sign-flip p<.01.

## 5. Selection rule and stop-gate (frozen before the sweep runs)

1. A config is **eligible** iff `degenerateSeeds == 0` for both contrasts (all 40 seeds non-degenerate in P-mode probing for nav/nb and for the nb rig pairs).
2. Among eligible configs, maximise `score = min(winsNN, winsRig)`; tie-break by higher mean dNN, then higher mean dRig, then earlier grid order (B0P0, B0P1, B1P0, B1P1, B2P0, B2P1).
3. **STOP** if no config is eligible, or the selected config has winsNN < 34/40 or winsRig < 34/40 (85%). STOP means: file ledger + report, write no confirmatory draft, fire nothing.
4. If not STOP: the selected config is frozen into the v0.4 confirmatory draft. Donor-control arm means for the selected config are computed in Stage A ledger (E3 formula adapted: donor = next seed cyclically within 601–640, 999 reps `shuffleRooms(930000 + 1009b + 13i + armIndex)`, recipient pairs = config probe pairs) and reported; confirmatory donor bands for v0.4 are set in that draft by the same central-95% bootstrap-of-mean procedure as calibration-v2, over the 40 Stage-A seed controls.
5. All 6 configs' per-seed accuracies/diffs are filed in the ledger, losers included. No config may be added after seeing results; any further variant (e.g. T=96) needs a v0.4B amendment filed before it runs.

## 6. Stage B sketch (not countersigned, not licensed by this file)

v0.4 confirmatory draft naming: selected builder+probing, rig R1 with bars exact perm p<.01 AND ≥16/20 wins on fresh seeds 1001–1020, H1 nav>nb same bars, donor bands from §5.4, H2 report-only, twin G′ identity asserts retained. Then battery → countersign → driver parse-checked (not run) → separate fire order → two bit-identical runs → ledger/closeout → index update → push only on order+PAT.
