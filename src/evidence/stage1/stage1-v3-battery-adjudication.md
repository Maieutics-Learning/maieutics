# Stage 1 v3 discovery draft — battery adjudication (2026-12-17)

Battery on frozen `stage1-mini-prereg-v3-discovery-DRAFT.md` (raw:
`stage1-v3-battery-raw.md`). Legs reached: generateText PARTIAL,
Groq ok (rival rejected below), Gemini TRANSPORT-MISSING (quota,
owed), OpenRouter MODEL-CAPACITY MISSING. No compute licensed or run.

## Leg 1 rulings
- F1 composite ARI_all48 (coverage x recoverability): PARTIAL/AGREED
  as disclosed — draft Risks already state the composite and file
  subset-only ARI + coverage report-only so components stay visible.
  Driver checklist: ledger rows must carry subsetARI + coverage
  beside ARI_all48. No spec change.
- F2 calibration gap / small effect vs 16/20 bar: AGREED, priced
  residual already in draft (random-82% ARI_all48 mean .388758;
  power unknown). A small effect failing the bars is a legitimate
  FAIL outcome by design; bars do not move on reviewer opinion.
- F3 spectral sensitivity to visited-set density: PARTIAL. Real
  residual (visited-set topology shapes recovery), but "geometry"
  misnomer: graph has no geometry; decoder sees induced topology
  only, identical frozen decoder for all arms, selected arm-blind.
  Residual priced; changing decoder after arm comparisons would be
  fishing — no change.
- F4 "missing random-walk baseline on ARI_all48": REJECT as stated —
  rand arm is in the design (b1 signs nav>rand; rig nb>rand on
  ARI_all48 reported; all arms' metrics computed per row). ACCEPT
  narrow kernel as driver checklist: closeout reports rand
  ARI_all48 mean/per-seed report-only. Gating nav-vs-rand ARI would
  reopen the 2026-12-16 owner ruling (measure/report all; gate
  over-baseline nav-vs-nb only) — no gate added.

## Leg 3 ruling (rival mechanism)
- "Detector-guided exploration" (nav uses detector labels to pick
  nodes): REJECT — reviewer misread. Nav policy is frozen
  least-visited from v1.2.4 core; spectral decoder is scorer-side,
  applied post-hoc to the visited induced subgraph; the mouse never
  sees detector labels (draft Scope). Proposed killer test (random/
  disabled detector) tests nothing: randomizing scorer labels
  destroys any arm's ARI by construction. Reviewer error logged
  (fresh-eyes checks text, assertions verified against spec/code).

## Score
- Adoptions: 0 spec changes; 2 driver-report checklist items
  (per-row subsetARI+coverage; rand ARI_all48 in closeout).
- Real gaps beyond already-priced residuals: none adoptable this round.
- Transport-missing: Gemini (quota, OWED one capped retry when
  recovered) + OpenRouter capacity (repeat, not counted).
- v3 draft remains UNCOUNTERSIGNED. Countersign still needs owner
  rulings on the draft checklist; battery licenses nothing.
