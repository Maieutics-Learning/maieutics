# Stage 1 v1.1 review — Leg 1 raw (generateText, fresh-eyes single check, artifact-only, 2026-12-14)

VERDICT: PARTIAL

1. **Confound: ARI as Cluster Recovery.** ARI measures partition similarity, not "recovery." Using label propagation on an unweighted induced subgraph of visited nodes merely measures if the agent visited nodes within the same planted cluster proportionally. It does not prove the agent "recovered" or "understood" the clusters, only that the sampled subgraph preserves the planted community structure.
   - **Fatal:** Yes.
   - **Patch:** Replace ARI with a metric measuring the *order* or *efficiency* of cluster discovery (e.g., time-to-first-visit per cluster) or a reconstruction task.

2. **Numbers: Wave Size (n=20).** The sample size is dangerously low for permutation tests to reach $p < .01$ unless the effect size is massive. A single seed outlier could flip the result.
   - **Fatal:** Not fatal, but fragile.
   - **Patch:** Increase $n$ to $\geq 100$ or shift to a Bayesian credible interval approach.

3. **Missing Control: Memory-limited Random.** The `nb` (non-backtracking) arm controls for 1-step memory. However, the `nav` arm uses a global visited-count map (state space $\sim 48^T$). There is no control for "global memory without a map" (e.g., a random walk that avoids all previously visited nodes if possible).
   - **Fatal:** Partial. It proves the map is better than a coin flip, but not specifically that the *spatial* nature of the map is the driver.
   - **Patch:** Add a "random-avoidance" arm that samples neighbors based on global visit counts but without the "greedy least-visited" logic.

4. **Cheapest Next Experiment:** Run the "Twin" diagnostic on a graph with *no* planted clusters (Erdős–Rényi) to see if the `nav` arm's "clustering" metric is simply an artifact of the graph's degree distribution and the nature of label propagation on any connected subgraph.
