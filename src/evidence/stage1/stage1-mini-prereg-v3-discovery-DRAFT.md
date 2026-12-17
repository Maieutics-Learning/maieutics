# Stage 1 v3.0 mini-prereg — DISCOVERY track DRAFT (2026-12-17, UNCOUNTERSIGNED, NOT FIRED)

Status: DRAFT for owner countersign. Licenses NOTHING. No driver written,
no gated compute until countersigned + explicit fire order.
Owner decision 2026-12-17: discovery claim (not v2 evenness; the v2
evenness draft `stage1-mini-prereg-v2-DRAFT.md` is PARKED by that decision).

## Named prior verdicts (not overturned by drafting this)
v1.2.4 ARI/LPA proxy FAIL stands (b3 p = 0.5148086547851562;
ARI nav .365189 / nb .368230; ledger hash `75f65ae2`). Coverage PASS
stands (b1 p = 9.5367431640625e-07). If v3 passes, wording is
"Stage 1 PASS (v3 discovery track)" — v1.2.4 is never reclassified.

## Why a new prereg (arm-blind instrument calibration, filed BEFORE any arm comparison)
`stage1-discovery-detector-calibration.json` (EXPLORATORY, not gated):
full filed graph G (96 edges, degMean 4, adjHash 068a7f88 verified):
- Frozen v1.2.4 LPA replication, seeds 7-26 salt 1: ARI mean 0.177999,
  range 0.000000-0.631865. The LPA detector is unreliable on this graph
  even with complete evidence.
- Spectral (NJW Laplacian eigenvectors 1..3 + deterministic
  farthest-point k-means, k=3): ARI 0.936809 on the full graph.
- Random induced subsets (independent seeds 91000+, arm-blind):
  82% subsets spectral ARI subset-only mean 0.529974, all-48
  singleton-convention mean 0.388758; 61% subsets 0.301072 / 0.133535.
Detector selection criterion was arm-blind full-graph recovery,
applied before any spectral arm comparison exists. (Erratum in
calibration file: first saved version used a wrong RNG constant,
built a different graph, detected and discarded before quoting.)

## Claim (v3, narrowed and explicit about where discovery lives)
On the same fixed G (48 nodes, 3x16, p_in .22 / p_out .022), wave
seeds 7-26 exactly as v1.2.4 (same core),
T* = 48: the evidence gathered by nav reveals the planted partition
better than nb's, as measured by a FIXED external decoder (spectral,
above) applied to each arm's visited induced subgraph.
SCOPE: the mouse itself remains tabular counts — it does not cluster
internally. "Discovery" here = decoder-side recovery from gathered
experience. Internal-representation discovery (neoRL/TD-GVF) remains
the separate parked v9b track.

## Metric (frozen in this draft)
- PRIMARY discovery metric: ARI_all48. Detector runs on the induced
  subgraph of visited nodes; visited nodes take detector labels;
  unvisited nodes each get a UNIQUE singleton label; ARI vs planted
  labels over all 48 nodes. (Fixes the v1.2.4 confound: subset-only
  ARI rewards visiting fewer clusters — filed T=12: nb ARI .376255 >
  nav .267987 despite lower coverage.)
- Report-only: subset-only ARI (old convention, labeled confounded),
  mean coverage, per-cluster coverage.

## Bars (house methods: comparisons only, agents-augment §8)
At T* = 48 only; horizons {12,24,48,96,192,768} report-only:
- b1 coverage carried conjunctive (as v1.2.4): exact sign-flip perm
  nav-vs-nb p < .01; signs nav>nb >= 16/20 and nav>rand >= 16/20.
- b2 discovery (NEW primary): perm p < .01 nav-vs-nb on ARI_all48
  AND signs nav>nb >= 16/20 on ARI_all48.
- b3 bit-identical reruns + full seed trace filed.
- Rig nb>rand on ARI_all48 reported (rig failure = VOID, v1.2.4
  convention). Twin G' must pass b1+b2, else literal VOID.
PASS requires b1 AND b2 AND b3 on G and G'.

## Risks stated before firing (no outcome promised)
- Power unknown: arm-blind random 82% subsets score only
  ARI_all48 mean 0.388758 under spectral; nav's visited sets are not
  random subsets, so the gated wave is a genuine test, sign bar
  >= 16/20 is a real risk.
- ARI_all48 is composite (coverage breadth x recoverability);
  subset-only ARI is filed report-only so the components stay visible.
- Detector knows k=3 (planted design); decoder-side scope as above.

## Countersign checklist (owner rulings before any fire)
1. Spectral detector frozen exactly as calibrated (NJW evecs 1..3,
   farthest-point k-means k=3, deterministic; code frozen in driver).
2. ARI_all48 singleton convention as primary (vs subset-only).
3. b1 coverage carried conjunctive; twin/rig conventions carried.
4. Explicit FIRE order as a separate act after countersign.
