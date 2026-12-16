# Stage 1 reconstruction — fresh sealed legs raw (2026-12-16)

All legs: contextless, artifact-only, sealed (parallel/disjoint briefs, no leg saw another).
Outcomes withheld from every leg ("No run of this spec has happened; do not assume results").
Legs: Leg1 = generateText (perchance ai-text-plugin, fresh-eyes pattern);
Leg2 = gemini-flash-latest via pool vault key (transport note below);
Leg3 = groq openai/gpt-oss-20b via pool vault.
Transport incidents (disclosed): Gemini pool wrapper (60s cap) timed out twice and
503'd "high demand" twice on v1.1; succeeded via direct superFetch call with the same
vault key in-page (v1.1 wallMs 71593, v1.2 wallMs 110328, no wrapper timer) — same model,
same prompt. Groq v1.1 first call returned empty text; retry at maxTokens 4000 succeeded
(wallMs 4606). Keys never left the page; presence-only checks.

## A. v1.0 fresh single (generateText) — artifact: stage1-mini-prereg-v1.md

VERDICT: REJECT

1. **Saturating Metric**: With T=1000 steps on a connected graph of only 48 nodes, both `nav` and `rand` are virtually guaranteed to hit 100% coverage. A random walk on a 48-node graph typically covers the entire space in ~200-500 steps. Comparing coverage at T=1000 will yield a ceiling effect, rendering b1 and b2 statistically meaningless. Fatal: yes. Patch: Reduce T to ~100 or use a significantly larger, sparse graph.
2. **Clustering Metric Invalidity**: The use of ARI on a "visited subgraph" is logically flawed for a navigation task. If the agent visits all nodes (see point 1), the visited subgraph is simply the original graph G. The ARI will then measure the quality of the Label Propagation Algorithm on G, not the agent's behavior. Fatal: yes. Patch: Measure "Cluster Purity of Visit Sequence" or "Time to discover K distinct clusters."
3. **Triviality**: The "nav" arm is a greedy least-visited-neighbor algorithm. This is a textbook greedy search for coverage. Proving it beats a random walk on a small, static graph is a triviality that provides no insight into "cognitive maps" or "latent learning." Fatal: no. Patch: Introduce obstacles, dynamic edge weights, or a larger state space.
4. **Implementation Gap**: The "visited-count map" is specified, but the mechanism for updating this map during the walk (and how it handles the "twin" isomorphism) is underspecified. Fatal: no. Patch: Explicitly define the map update rule in the driver spec.

**Cheapest Next Experiment**: Run the same setup but set T=100. If coverage is still saturated, T=50. This transforms the metric from a "ceiling check" into a "rate of discovery" race.

## B1. v1.1 Leg 1 (generateText fresh-eyes) — artifact: stage1-mini-prereg-v1.1.md

VERDICT: PASS

1. **Horizon Calibration**: The use of a disjoint calibration set to set T* at 0.5 × median cover time effectively prevents the "saturation vs. floor" confound identified in v1.0. Fatal: no. Patch: N/A.
2. **Control Robustness**: Inclusion of the non-backtracking (nb) arm correctly isolates the "cognitive map" effect from simple local-avoidance heuristics. Fatal: no. Patch: N/A.
3. **Isomorphism Leakage**: The "Twin G'" requirement and the constraint that the driver only accesses local info (visited counts + seeded RNG) effectively mitigate label-leaking/global-knowledge confounds. Fatal: no. Patch: N/A.
4. **Statistical Power**: n=20 for a sign test (≥16/20) provides a p-value of ≈0.006, which is sufficient for a "bench probe" but risky for general claims. However, the "Rig Check" (nb vs rand) ensures the environment is sensitive enough to detect differences before the main claim is tested. Fatal: no. Patch: N/A.
5. **Metric Validity**: ARI on unweighted node-induced subgraphs is a valid proxy for "cluster-even exploration" without assuming the agent "understands" the labels. Fatal: no. Patch: N/A.

**Cheapest Next Experiment:** Run the current spec on a graph with 48 nodes but *no* planted clusters (random Erdős–Rényi) to determine if the clustering advantage is a property of the map-greedy algorithm or specifically an interaction with the planted community structure.

## B2. v1.1 Leg 2 (gemini-flash-latest, math/implementation audit)

VERDICT: REJECT

1. **Permutation test statistics and tails are underspecified (b1, b3).** "coverage permutation p<.01" does not define: paired or two-sample independent design, the exact test statistic (mean difference, sum of ranks, etc.), one-tailed vs two-tailed, or the exact permutation count (2^20 = 1,048,576 exact flips vs Monte Carlo sample size).
Fatal: yes
Patch: Define exact paired permutation test on mean difference (H1: μ_nav > μ_nb), computing exact distribution across all 2^20 sign flips.
2. **Clustering algorithm parameters and tie-breaking missing.** "deterministic seeded label propagation on the UNWEIGHTED node-induced subgraph" leaves out: update order (synchronous vs asynchronous), label initialization, edge/node traversal order when propagating, stopping criteria / maximum iterations, and tie-breaking rule when neighbor label tallies tie. Furthermore, disconnected components in early/sparse subgraphs leave labels undefined across isolated nodes.
Fatal: yes
Patch: Specify standard asynchronous LPA with node IDs as initial labels, sorted node update sequence, max 100 iterations, and lowest node ID tie-break.
3. **ARI evaluation domain is undefined for unvisited nodes.** ARI is defined against planted IDs (48 nodes), but the induced subgraph only contains visited nodes |V_visited| ≤ 48. The spec does not state whether ARI is computed strictly on V_visited (which distorts comparison across different coverage sizes) or across all 48 nodes (with unvisited nodes assigned to a dummy cluster or singletons).
Fatal: yes
Patch: Compute ARI strictly on V_visited against the sub-vector of planted IDs restricted to V_visited.
4. **Non-backtracking walk (nb) behavior at initial step is undefined.** Agent state has no predecessor at t=0. The exclusion rule "uniform random over neighbors EXCLUDING immediate predecessor" fails on step 1 unless initialized with an arbitrary or virtual predecessor.
Fatal: yes
Patch: On step t=1, define nb as choosing uniformly at random from all neighbors of the start node.
5. **Graph generation procedure underspecified.** "48 nodes = 3 planted clusters × 16, degree ~4, generated once from master seed (mulberry32)" gives no generative model (Stochastic Block Model, planted partition, Barabási–Albert), no within/between cluster edge probabilities, and no connectivity guarantee mechanism if disconnected.
Fatal: yes
Patch: Explicitly specify an SBM with p_in=0.20, p_out=0.02 via mulberry32, restarting seed if graph is disconnected.
6. **Sample size cannot achieve two-sided p < 0.01 under exact sign tests.** While sign test b2 specifies ≥16/20 (one-sided p = Σ_{k=16}^{20} C(20,k) 0.5^20 ≈ 0.0059), any sign-based fallback for ties or 2-sided checks cannot hit p < 0.01. The handling of exact ties (nav == nb) in b2 is also omitted.
Fatal: no
Patch: Treat exact ties in sign tests as failures (count toward denominator, not numerator).

## B3. v1.1 Leg 3 (groq gpt-oss-20b, alternative-explanation)

VERDICT: PARTIAL

1. **Missing clustering comparison vs. random walk** – The claim asserts that the navigator recovers planted clusters better than *both* baselines. Bars b1–b3 only compare nav to nb; no ARI test vs rand.
   Fatal: yes
   Patch: add a clustering permutation test comparing nav vs rand over the 20 seeds (p<.01).
2. **Uncontrolled greedy-rule effect** – The greedy least-visited-neighbor rule itself (independent of the visited-count map) can explain the observed advantage. A rival mechanism is a "least-visited-random" baseline that uses the same visited counts but selects uniformly among the least-visited neighbors.
   Fatal: yes
   Patch: introduce a new arm "lvr" (least-visited-random) and test nav vs lvr for both coverage and clustering.
3. **Twin diagnostics omit rand baseline** – Twin G′ tests only nav, nb, rand for coverage but not for clustering, and never compare nav vs rand on G′. This leaves open the possibility of label-leakage affecting clustering.
   Fatal: no
   Patch: add twin rand baseline and a clustering permutation test on G′.
4. **Calibration bias toward half-median random cover time** – Setting T* = ⌊0.5 × M⌋ may place the horizon in a regime where all arms saturate or where differences are minimal, potentially masking true effects.
   Fatal: no
   Patch: perform a sensitivity analysis varying T* (e.g., 0.4–0.6 × M) and report robustness.
5. **ARI metric sensitivity to visited-subgraph size** – ARI on the visited subgraph can be inflated when the subgraph is small or highly clustered, regardless of true cluster recovery.
   Fatal: no
   Patch: report ARI alongside a baseline ARI computed on a random subgraph of equal size to assess inflation.

**Strongest rival mechanism**: the greedy least-visited-neighbor rule alone (without the tabular map) can produce the claimed coverage and clustering gains.
**Cheapest killer test**: compare nav to the "least-visited-random" baseline; this directly isolates the effect of the greedy rule versus the map.
**Bars already contain**: no – the current bars do not include the lvr baseline or the clustering vs rand test.

## C1. v1.2 Leg 1 (generateText fresh-eyes) — artifact: stage1-mini-prereg-v1.2.md

VERDICT: PASS

1. **ARI Proxy Validity**: The use of ARI on the node-induced subgraph of visited nodes (V_vis) correctly isolates the clustering metric to the agent's actual trajectory, preventing "lucky" unvisited nodes from inflating the score. Fatal: no. Patch: none.
2. **Horizon Calibration**: The Step 0 probe (T* = ⌊0.5 × M⌋) is a rigorous control against ceiling/floor effects. The M < 40 kill-switch prevents the use of trivial graphs where all agents saturate. Fatal: no. Patch: none.
3. **Symmetry Breaking**: The tie-break rule (visit-count → discovery order → seeded RNG) is strictly label-free, preventing the agent from "cheating" by using global node IDs as a proxy for location. Fatal: no. Patch: none.
4. **Control Baseline**: The inclusion of `nb` (non-backtracking) as a baseline against `rand` ensures the rig can actually differentiate between memoryless and local-memory exploration before the `nav` claim is evaluated. Fatal: no. Patch: none.
5. **Isomorphism Control**: The Twin G' requirement (nav' must pass b1–b3) effectively eliminates the possibility that the results are an artifact of specific node labeling or hashing. Fatal: no. Patch: none.
6. **Statistical Power**: The 16/20 threshold for sign tests is conservative and sufficiently stringent for a N=20 sample size. Fatal: no. Patch: none.

**Cheapest Next Experiment**: Run the same rig on a graph with 120 nodes and T* scaled proportionally to the new median cover time to test if the "map-guided" advantage persists as the graph-to-horizon ratio increases.

## C2. v1.2 Leg 2 (gemini-flash-latest, math/implementation audit)

VERDICT: REJECT

1. **Graph generation algorithm completely unspecified**: The spec dictates "48 nodes = 3 planted clusters × 16, degree ~4, generated once from master seed", but omits the exact generative distribution (e.g., stochastic block model edge probabilities p_in, p_out, degree-regular configuration model, or edge rejection criteria). A seed alone does not define an algorithm.
Fatal: yes
Patch: Specify the exact generative graph distribution, edge probabilities (p_in, p_out), and connectivity-enforcement logic.
2. **`nb` baseline step-0 and degree-1 dead-end behavior undefined**: At step t=0, the immediate predecessor is undefined. Additionally, if the walk enters any node of degree 1, the candidate set excluding the predecessor is empty.
Fatal: yes
Patch: Define t=0 step as uniform over all neighbors, and backtrack to predecessor if the non-backtracking set is empty.
3. **Sign-test tie handling omitted for b2 and Rig Check**: Sign tests require testing whether `nav > nb` on ≥16/20 seeds, but omit how exact ties (nav = nb) are handled (e.g., discarded from N, counted as failures, or assigned 0.5).
Fatal: yes
Patch: Specify that exact ties (nav − nb = 0) count as failures against the strict ≥16/20 threshold.
4. **Degenerate ARI division-by-zero on V_vis unhandled**: If V_vis contains only 1 node, or if all visited nodes belong to a single ground-truth or single predicted cluster, the standard ARI formula yields 0/0.
Fatal: yes
Patch: Define ARI ≡ 0.0 whenever |V_vis| < 2 or the index denominator evaluates to 0.
5. **Permutation test mode left to silent discretion**: §1 allows "exact over all 2^20 sign flips OR Monte Carlo B=100,000 with filed seed", giving the driver developer uncontrolled discretion over the test variant.
Fatal: yes
Patch: Mandate the exact test over all 2^20 = 1,048,576 permutations and remove the Monte Carlo option.
6. **LPA tie-break contradicts label-free constraint**: §2 specifies that modal-label ties in LPA break to the "lowest integer node id", directly violating the environment constraint that global node IDs must never be read for ordering or tie-breaking.
Fatal: yes
Patch: Break LPA modal ties via local discovery order within V_vis or seeded per-node hash, not global integer node ID.
7. **Uncapped cover-time walk during Step 0 calibration**: Step 0 runs random walks until full node coverage without an upper execution horizon, risking unbounded runtimes on pathological graph seeds.
Fatal: no
Patch: Impose a hard ceiling of 20,000 steps on calibration walks; abort and regenerate graph if cover time exceeds it.

## C3. v1.2 Leg 3 (groq gpt-oss-20b, alternative-explanation)

VERDICT: PARTIAL

1. **Rival mechanism** – global avoidance of revisiting nodes (memory walk) can produce higher coverage and ARI without a visited-count map.
   Fatal: yes
   Patch: add a new arm "memwalk" that uses the visited set to avoid revisiting nodes until all neighbors are exhausted; compare nav vs memwalk in b1–b3.
2. **ARI confounded by coverage** – ARI is computed only on visited nodes, so higher coverage automatically inflates ARI.
   Fatal: yes
   Patch: compute ARI on the full graph (or normalize ARI by coverage) to decouple clustering quality from exploration extent.
3. **Tie-breaking rule bias** – the deterministic label-free rule (visit-count ascending + seeded RNG over discovery order) may favor nav over nb.
   Fatal: no
   Patch: replace tie-breaking with a purely random choice among tied neighbors, identical for all arms.
4. **Fixed start node** – start node per seed is fixed, potentially biasing coverage patterns.
   Fatal: no
   Patch: randomize the start node for each seed, recording the seed-specific start in the evidence.
5. **Single graph** – results may not generalize beyond the one 48-node graph.
   Fatal: no
   Patch: include a set of 5–10 independent random graphs with the same size and degree distribution, and run all arms on each.
6. **Calibration-biased horizon** – T* is set to half the median random-walk cover time, potentially favoring nav.
   Fatal: no
   Patch: fix T* to a constant number of steps (e.g., 200) independent of graph statistics, or test multiple horizons.
7. **Rig check strictness** – requiring nb to beat rand on coverage in ≥16/20 seeds may invalidate the rig unnecessarily.
   Fatal: no
   Patch: relax to a one-sided sign test with p<0.05, or remove the rig check entirely.
8. **Twin VOID strictness** – nav' must pass all bars on G' or the run is void, which may be overly punitive.
   Fatal: no
   Patch: allow nav' to fail on G' if the difference in any bar is <0.01, and record the failure as a warning rather than a void.
9. **Statistical test robustness** – the paired sign-permutation test with 100,000 Monte-Carlo flips may be overkill and not fully justified.
   Fatal: no
   Patch: use a standard permutation test with 10,000 permutations, reporting exact p-values.
10. **Reproducibility** – the spec does not require full random seeds or graph dumps in the evidence.
    Fatal: no
    Patch: mandate inclusion of all RNG seeds, graph adjacency lists, and full trace logs in the evidence package.

## D. v1.2.1 battery raw (2026-12-16, sealed, outcomes withheld)

### D1. Leg 1 generateText — VERDICT: PASS
1. **SBM Parameters**: p_in=0.22, p_out=0.022 creates a strong community structure (approx. 10x difference), ensuring the "planted clusters" are statistically detectable by LPA. Fatal: no. Patch: N/A.
2. **T* Calibration**: Setting T* = floor(0.5 × median cover time) effectively targets the growth phase of the visitation curve, preventing saturation and maximizing the probability of observing a gap between nav and nb. Fatal: no. Patch: N/A.
3. **ARI Degeneracy**: The convention that |V_vis| < 2 => ARI = 1 is technically a "success" for the metric but could inflate results if nav fails to explore. However, item 9 (reporting |V_vis|) provides the necessary control to detect this. Fatal: no. Patch: N/A.
4. **LPA Tie-breaking**: Replacing global node IDs with local discovery indices removes a common source of "hidden" ordering bias in graph algorithms. Fatal: no. Patch: N/A.
5. **Symmetry Control**: The use of twin graph G' and isomorphic arms (nav', etc.) is a robust control against seed-specific graph topology artifacts. Fatal: no. Patch: N/A.
6. **Permutation Test**: Exact calculation for 2^20 is computationally trivial (~1M operations) and eliminates Monte Carlo noise. Fatal: no. Patch: N/A.
7. **Rig Check**: The requirement that nb beat rand by 16/20 ensures the graph/horizon is sensitive enough to detect "non-backtracking" as a baseline of efficiency before claiming nav superiority. Fatal: no. Patch: N/A.
**Cheapest Next Experiment**: Run the same protocol on a graph with p_in = p_out (Erdos-Renyi) to prove the ARI proxy advantage is a result of structured exploration rather than a general property of the nav algorithm.

### D2. Leg 2 Gemini — TRANSPORT-MISSING (no reply obtained)
Attempts (superFetch direct, vault key in-page, no wrapper timer):
gemini-flash-latest 503 high-demand (1700ms), retry 503 (1990ms),
gemma-4-26b-a4b-it fallback 503 (1288ms), gemini-flash-latest 503 after
61103ms stall. Same transport succeeded on v1.1 (71593ms) and v1.2
(110328ms) earlier today. Leg OWED, retry recommended before countersign.

### D3. Leg 3 Groq — VERDICT: PARTIAL
1. **Rival mechanism**: a random walk that uses the visited-count map but selects uniformly among the least-visited neighbors (instead of greedily). This can achieve the same coverage and ARI advantage without the nav algorithm's greedy rule. Killer test: add arm "biased-rand" + bar nav vs biased-rand. Bars contain it? No. Fatal? Yes.
2. **Rival mechanism**: a degree-based greedy walk (pick neighbor with lowest degree). Killer: add arm "deg-greedy" + bar. Bars? No. Fatal? Yes.
3. **Rival mechanism**: algorithm identity not enforced; a different algorithm could produce identical traces. Killer: trace validation validateNavTrace(trace, visitedCounts, adjacency). Bars? No. Fatal? Yes.
4. **Rival mechanism**: ARI can be high on very small |V_vis|. Killer: require |V_vis| >= 10 in b3. Bars? No. Fatal? No.
5. **Rival mechanism**: random walk could hit same coverage by chance. Killer: 50 seeds. Bars? No. Fatal? No.
6. **Rival mechanism**: graph too easy (M < 40). Killer: enforce M >= 100. Bars? No. Fatal? No.
7. **Rival mechanism**: graph too hard (T* too large). Killer: step ceiling 50000. Bars? No. Fatal? No.
8. **Rival mechanism**: tie-breaking misinterpretation. Killer: explicit tie-break spec. Bars contain? Yes (item 6). Fatal? No.
9. **Rival mechanism**: RNG seeding inconsistency. Killer: assert(rngOutput(seed) == storedOutput). Bars? No. Fatal? No.
10. **Rival mechanism**: coverage biased by start node. Killer: randomize start per seed (already done). Bars? Yes. Fatal? No.
(Patch lines in raw reply were code-form: addArm/addBar/require/use/if/set/assert — adjudicated in stage1-v121-battery-adjudication.md.)
