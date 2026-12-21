# Stage 1.5 use-battery PILOT draft v2 — report-only (2026-12-21, UNAPPROVED, NO COMPUTE)

Supersedes grouping-only readouts in `stage1.5-scaleup-pilot-DRAFT.md` per owner direction ("does it know how to understand/use groupings", design delegated). Design rationale: `stage1.5-use-battery-design.md`. Report-only: no claim, no bar, seeds never gate-reused.

## Scope (inherited scale grid, new use readouts)

- Configs: A 48/6×8, B 96/3×32, C 192/6×32 (Stage 1 recipe family, P_IN=0.22/P_OUT=0.022 initial, k supplied, adjHash asserted; degree/saturation flagged in closeout).
- Partials: T ∈ {0.5N, 1N, 2N}. Explorers wfA/nb/rand. Builders BVOTE + B13 anchor.
- Seeds: **20001–20040** exploratory paired block.
- Readouts per seat: grouping accuracy (manipulation check) + **U1** held-out edge prediction, **U2** route-choice regret on true graph, **U3** surprise-repair (affected gain / unaffected damage), **U4** twin transfer drop (U1/U2), **U5** bridge-vs-hub dangerous-node precision vs true articulation, **U6** common-neighbour buckets. Every readout computed under intact grouping AND lesions: label-shuffled grouping, majority grouping, evidence-only (no builder). Primary pilot statistic: intact − best-lesion gap per task/config/partial/explorer.
- Run discipline if approved: generalise driver to N/k (remove 48-hardcoding in tail; head helpers audited), parse-check constructed-only → run ×2 bit-identical → ledger `stage1.5-use-pilot.json` + closeout answering design-memo §decision readouts (which tasks show causal use; where use breaks at scale/low partial).

## Non-goals

No autonomy claim (harness has no goals — use = prediction/planning/repair/transfer computations on the representation). No gate, no bar moved (fused v1 VF `1dec78cd` + v2 STOP `a0447a14` stand). Future gated use-prereg would freeze task subset from pilot on fresh seeds 21001+.

## Pending owner decision

Approve pilot v2 as drafted (→ driver build/parse-check/run ×2/closeout) / trim tasks or grid / park. Approval of scale-up pilot v1 grouping-only version is superseded by this draft.
