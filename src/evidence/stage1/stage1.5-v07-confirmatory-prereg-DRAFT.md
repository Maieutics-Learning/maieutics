# Stage 1.5 mini-prereg v0.7-confirmatory — B11 frozen config (DRAFT, UNCOUNTERSIGNED / NOT FIRED) (2026-12-17)

Status: DRAFT. Nothing in this file authorises running anything. Chain: battery (Leg1+Leg3 + §7 election recorded) → owner countersign naming this exact version → driver written + parse-checked (not run) → separate explicit fire order → two bit-identical runs → ledger + closeout → index update → push only on order+PAT.

Basis: v0.7 calibration sweep (seeds 1201–1240, ledger hash `fcebf673`) selected **B11** under the rule frozen in `stage1.5-mini-prereg-v0.7-DRAFT.md`: winsNN 36/40 (gate ≥34), winsRig 40/40, dzNN 1.12. Predecessor verdicts named: v0.3 VALIDITY FAIL (`c308fda1`); v0.4A/B/C, v0.5, v0.6 calibration STOPs (`d8d059b2`/`edcbb01c`/`ea1ece76`/`fceaf13a`/`1f2b0633`). **The bar is unchanged from v0.3 D3: exact perm p<.01 AND ≥16/20 wins** — applied here to H1 and to rig R1.

## 1. Standard evidence table (gated rows)

| Row | Content |
|---|---|
| Hypothesis | H1: nav+builder predicts frontier-room cluster relations better than nb+builder (paired). Rig R1 (validity): nb builder on real evidence beats nb builder on correspondence-destroyed evidence. H2 report-only (no verdict). |
| Mechanism | Nav's balanced coverage gathers evidence across all 3 neighbourhoods; the frozen B11 builder converts that evidence into frontier predictions better than nb-fed evidence — if the builder is sensitive enough (calibration dz≈1.12 at selection). |
| Baseline | Same B11 builder fed nb evidence (H1 comparator); permuted-evidence nb builder (rig); permuted donor models (validity bands). |
| Controls | Donor control (§4 E3) bands below — outside band ⇒ VALIDITY FAIL. Builder-input audit (E only; trip ⇒ VOID). Twin G′ (§4): mapped E1 predictions identical or VOID. |
| Primary metric | Frontier pairwise accuracy on own visited×frontier pairs (P0), per seed; gates on comparisons only. |
| Failure criteria | H1 FAIL if exact one-sided sign-flip p≥.01 OR wins≤15/20. Rig FAIL (rig gate, donor band, or audit) ⇒ VALIDITY FAIL, claim void. Twin/bit-identical failure ⇒ VOID. Degenerate/null seed diff = 0 (non-win), predeclared. |
| Replication | Two full runs bit-identical (canonical hash); full per-seed traces in ledger; driver sourceHash logged. |
| Generalisation | Primary graph only (`068a7f88`, asserted). No second-graph rescue; no pooling. |
| Limitations | Builder algorithm (incl. d=2 choice) supplied/selected by us from calibration sweep — selection disclosed; fresh confirmatory seeds + unchanged bars are the protection. One graph, 20 seeds, T*=48. H2 is rebuild-equivalent and report-only. |
| Next-stage permission | H1 PASS + rig PASS licenses *drafting* a strengthened Stage 2 prereg (own countersign still required). FAIL/VOID licenses nothing. |

## 2. Bench (verbatim Stage 1 v4.0)

Primary graph 48 nodes, 3×16, SBM p_in .22/p_out .022, hash `068a7f88` asserted (mismatch = abort). Seeds **1001–1020** (20, paired; never scored before), salts nav=1/nb=2/rand=3, `startNode` verbatim, T*=48 moves. Policies verbatim: nav least-visited neighbour; nb random except straight-back; rand uniform random neighbour.

## 3. Evidence and builder (frozen)

Evidence E: trace, visit counts, discovery order, observed door lists of entered rooms (v0.3 §3 verbatim `evidence()`); builder sees only E (audit asserts; any adj/label access aborts = VOID).

**Builder B11:** visited-induced subgraph (visited rooms, discovery order; adjacency from observed door lists restricted to visited pairs). Symmetric normalized Laplacian L = I − D^(−1/2)AD^(−1/2) (isolated node: zero row off-diagonal convention as v0.7 sweep). Embedding: rows of eigenvectors 2–3 (`jacobiEigen` vecs[1], vecs[2]), row-normalised (guard ||·||→1). Clustering: `kmeansMulti` exactly as Stage 1 spectral helpers (starts 0, n−1, ⌊n/2⌋, ⌊n/3⌋, ⌊2n/3⌋, farthest-from-centroid, nearest-to-centroid, deduped; `farthestGreedy` centres k=3; `kmeansRun` ≤200 iterations; winner = min inertia, first on ties). Guard n<6: singleton labels. **Frontier prediction (frozen plurality):** frontier room u → plurality builder-cluster among its observed visited neighbours; ties → cluster whose earliest-discovered member is earliest (cluster order = first appearance among visited in discovery order); same-cluster(v,u) iff v's label equals that plurality label. Honest label: "assisted internal formation" (algorithm ours, representation mouse's own from its evidence).

## 4. Experiments

**E1 (gated).** Explore 48, freeze E + B11 representation, score all (visited, frontier) pairs vs planted truth (scorer-side). Paired diffs over seeds 1001–1020; exact one-sided sign-flip over all 2^20 (p = fraction ≥ observed mean, observed included). H1 gate: nav>nb p<.01 AND wins≥16. Rig R1 gate (same bars): nb real accuracy − permuted mean over 99 reps b=0..98, `shuffleRooms(940000+1009b+13i+1)`, i = index in 1001–1020, A_π convention as v0.3 E3, scored on nb own pairs.

**E3 (validity, gated).** Donor control exactly as v0.3 §5 E3 adapted to 20 seeds (donor = same arm next seed cyclically within 1001–1020; 999 reps `shuffleRooms(930000+1009b+13i+armIndex)`; recipient = own P0 pairs; seed control = mean over supported reps; arm control = mean of 20). **Bands** (central-95% bootstrap of the mean of 40 v0.7 Stage seed controls, 9999 resamples/arm, mulberry32(20491201+armIndex), calibration-v2 quantile): nav **[0.5719657289961884, 0.5838241537814651]**, nb **[0.5640563370346744, 0.5713995628924855]**, rand **[0.5672344599432876, 0.5764989671516594]** (Stage arm controls .5776474036464089/.5675934641124692/.5717031778211282; support fractions .9288844122239018/.8335695010351438/.6753335359188045). Inclusive acceptance; any arm outside ⇒ VALIDITY FAIL. Builder-input audit asserts as v0.3 driver. Twin G′ (TWIN_SEED 20261216): traversal mapped identical + E1 predictions mapped identical for all arms, else VOID.

**E2 (report-only, no verdict).** Nav arm only, frozen v0.3 §5 E2 rules by reference (scorer alignment permutations; mispredicted-surprise selection; BFS access over known doors separately charged + forced entry + 24 resume moves; full-refit rebuild-equivalent update; affected/unaffected partition on E1 pairs; empty-unaffected loss 0 flagged). Report per-seed eligibility, targeted diffs/wins/perm p, unaffected losses/signs/access moves as diagnostics only. No H2 PASS/FAIL is computed or claimed.

## 5. Countersign checklist (owner signature on this exact version confirms each)

- B11 builder + plurality frontier frozen (§3); evidence E verbatim; graph/seeds/salts/T* frozen (§2).
- Bars unchanged: H1 and rig R1 exact perm p<.01 AND ≥16/20; degenerate⇒0 convention.
- Donor bands above (bootstrap basis disclosed); twin/audit validity gates.
- H2 report-only (no verdict), rebuild-equivalent wording mandatory if mentioned.
- Independent-provider battery legs (§7 election COMPLETE or WAIVE) recorded in the countersign note; absent that record, countersigning is incomplete.
