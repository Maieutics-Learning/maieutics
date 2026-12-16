# neoRL paper re-read — status note (2026-12-16)

Paper: Per Roald Leikanger (UiT), "Navigating Conceptual Space; A new
take on Artificial General Intelligence", arXiv:2202.09646v1 [cs.AI],
19 Feb 2022. Re-fetched abs page 2026-12-16: still v1, unchanged.
Local full-text copy retained at scratch/neorl-full.html (92639 bytes,
fetched in an earlier session; scratch is disposable by house rule —
durable pointer is the arXiv link in index.html Stage 1 sources).

What it says (re-read this turn, sections 1-4):
- Tolman latent learning / cognitive maps -> conceptual space: a
  Euclidean representation where concepts are points/shapes and
  reasoning is purposive navigation between them (betweenness and
  relative location meaningful geometrically).
- NRES (neural representation of Euclidean space): population/tile
  codes for location across modalities (place-cell-like, multiple
  resolutions and reference frames incl. object-vector views).
- neoRL agent: learns multiple general value functions (OVFs) over
  NRES maps in the background (latent learning, Tolman learning/
  performance split); behavior is later HARVESTED as a weighted sum
  over the OVFs according to priorities. ("Weights" in the paper
  attach to OVF harvesting priorities / value over tiles — the phrase
  "euclidean weights" does not occur; cf. pilot-v2 paper check.)
- Tests generality across navigational modalities and compositionality
  across experience (multi-modal navigation, Sec. 3), WaterWorld-style
  allocentric environments.

Project-side status of "the neoRL stuff":
- neoRL entered as Stage 1 framing: checklist "Stage 1 — navigation
  gate (neoRL)" (P3): navigation loop vs random walk on a fixed graph,
  scored on coverage + concept-clustering; standing line: a tie makes
  the navigation claim FALSE and parks neoRL (mapping kept as record).
- Filed gate measurement (v1.2.x, closeouts stage1-closeout-v12-v13.md
  and stage1-v124-closeout.md): coverage half PASS, ARI clustering
  proxy FAIL at every horizon, literal verdict VOID, Stage 1 NOT PASS.
  So the neoRL navigation CLAIM is parked behind a Stage 1 PASS that
  has not happened; the mapping/concepts stay in the architecture
  design (EXPLORE/MEMORY reference frames) licensing no build use.
- Honesty scope: filed Stage-1 drivers and cheese pilots v1-v7 test
  exploration/navigation BEHAVIOR with least-visited-map mice and
  (v7) Dijkstra planners. None implements neoRL's NRES + OVF-harvesting
  agent. The paper is a framing/prior-art source for this project, not
  an implemented component. v7's weighted routing echoes "weighted
  priorities over a learned map" only loosely; do not read v7 as a
  neoRL result.
