# Stage 1 v1.1 review — Leg 2 raw (gemini-flash-latest, math/implementation audit, artifact-only, 2026-12-14)

VERDICT: REJECT

1. **Permutation Test $p < 0.01$ with $n=20$ Paired Seeds (b1, b3)**
   - *Flaw*: Exact two-sided/one-sided sign-permutation test resolution on paired differences requires clear definition. If paired permutation across $n=20$ differences is evaluated via $2^{20} \approx 1.05 \times 10^6$ signs, minimum $p = 2^{-19} \approx 1.9 \times 10^{-6}$, which resolves $0.01$. However, if implemented as standard two-sample independent permutation ($2n = 40$, $\binom{40}{20} \approx 1.38 \times 10^{11}$), it treats paired seed traces as independent, inflating variance and failing pairing. Furthermore, the test statistic (mean difference vs median difference vs sum of ranks) and tail (one-sided vs two-sided) are unstated.
   - *Patch*: Specify exact paired-difference sign-permutation test, one-sided ($H_1: \text{nav} > \text{nb}$), test statistic = mean paired difference, evaluated over all $2^{20}$ sign flips or Monte Carlo $B=100{,}000$.

2. **Under-specified Label Propagation on Disconnected Induced Subgraphs (b3, ARI)**
   - *Flaw*: Over $T^*$, the node-induced subgraph of visited nodes is frequently disconnected or sparse, especially early on or across bridges. Label propagation algorithm (LPA) parameters are missing: initialization (does every node start with unique label?), update order (random vs index), edge/node iteration budget, and tie-breaking when neighborhood labels are tied. Furthermore, if LPA discovers $k \neq 3$ clusters, ARI can evaluate it, but unvisited nodes are undefined (are unvisited nodes excluded from ARI calculation, or placed in a dummy 4th cluster?). Silent human discretion is required to write the evaluator.
   - *Patch*: Explicitly specify: (1) ARI computed strictly on visited node set $V_{\text{vis}}$ against ground truth restricted to $V_{\text{vis}}$; (2) LPA spec: initialize $c_v^{(0)} = v$, sync/async updates with fixed seed, max 50 iterations; (3) tie-breaking between competing modal labels follows lowest integer node ID.

3. **Label-Leak / Asymmetry in Twin Relabeling Tie-Breakers (F4, Environment)**
   - *Flaw*: Prereg states: "Tie-breaking: seeded RNG over neighbor SETS only." Neighbor sets in code are arrays/lists. To avoid label bias in $G'$, the list must be ordered by an invariant (impossible without labels) or shuffled prior to selection. If RNG consumes items based on node-ID order (e.g. `neighbors.sort()`), isomorphism is broken because identical seed streams pick different topologies on $G$ vs $G'$.
   - *Patch*: Driver rule: sort neighbor set strictly by visit-count ascending; among tied visit-counts, permute candidate array using a seed-derived hash independent of vertex index (e.g., hash of seed + step + node label is banned; must draw uniform index over tied slice: `tied_neighbors[rng.nextInt(tied_neighbors.length)]` where tied array is sorted by canonical local arrival order, not global node ID).

4. **Rig-Check / b2 Power Bottleneck (Joint Gate)**
   - *Flaw*: Gating requiring $\ge 16/20$ successes on three separate binomial sign tests (nav>nb, nav>rand, nb>rand) under independence would have joint power $<0.50$ unless true effect sizes are massive ($\theta > 0.88$). If $\theta_{\text{nb}>\text{rand}} \approx 0.75$, $P(X \ge 16 \mid n=20) = 0.41$. The rig will self-abort via VOID prematurely.
   - *Patch*: Soften the diagnostic rig check (nb > rand) to $\ge 14/20$ ($p \approx 0.058$) so the diagnostic does not cannibalize valid runs, while keeping core evaluation bars at 16/20.
