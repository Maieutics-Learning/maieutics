# Stage 1 v1.0 fresh-eyes single (gemini-flash-latest, artifact-only, 2026-12-14)

VERDICT: REJECT. Fatal: T=1000 on 48 nodes saturates coverage both arms (cover time ~200-400 steps; b1/b2/b3 degenerate). Clustering input unspecified (subgraph vs traversed multigraph). Missing non-backtracking control (1-step tabu beats uniform random with no map). Twin diagnostic toothless unless tie-breaking is order-independent. Patches: horizon T in [50,150] or steps-to-cover/AUCC; define clustering input; add nb-rand arm (nav must beat nb); cheapest next = 5-seed scratch cover-time probe, T* = 0.5x median rand cover time.

Adjudication: F1 ACCEPT, F2 ACCEPT, F3 ACCEPT, F4 PARTIAL (twin distributional + local-info-only assertion). -> v1.1 (same folder): calibrated T* via pre-registered 5-seed disjoint probe (M<40 = STOP/regenerate), clustering = unweighted induced subgraph, nb primary + rand kept, rig-void rule (nb>rand), twin VOID distributional, verdict rule incl. tie->FALSE.
