# Stage 1.5 fused-builder v2 — calibration prereg (DRAFT, UNCOUNTERSIGNED) (2026-12-20)

Status: DRAFT filed **before** any v2 compute. Owner order 2026-12-20: "Go ahead and do 1. Make sure it is proper this time and our validity doesn't fail" (option 1 = retry the fused claim under a fresh mini-prereg). This prereg names and overturns nothing retroactively: the v1 verdict stands exactly as recorded.

Predecessor verdicts named: Stage 1 PASS (`ed548662`); Stage 1.5 PASS v0.9 track (`3068a86d`); v0.3 VALIDITY FAIL (`c308fda1`); v0.4A/B/C STOPs; v0.5 STOP; v0.6 STOP; v0.7 GATE PASS (`fcebf673`); v0.7-confirmatory VALIDITY FAIL (`96c00fde`); v0.8 STOP; v0.9 calibration GATE PASS (`9b767c47`); **fused-builder v1 calibration GATE PASS** (`26332a95`, winsNN exactly 34/40); **fused-builder v1-confirmatory VALIDITY FAIL** (`1dec78cd`): H1 independently PASS (20/20, p=9.5367431640625e-7), rig PASS 20/20, twin clean — but nb donor control 0.5593062900998016 fell below its frozen predictive band [0.5604903386966437, 0.5788293633886704] by 0.0011840485968420689, voiding the claim under the frozen gates. **The bar does not move:** calibration gate 34/40 (winsNN and winsRig); confirmatory p<.01 AND ≥16/20. Fresh blocks: calibration **12001–12040**, band-estimation **12041–12080**, confirmatory **13001–13020** reserved/unscored/disjoint. Spent seeds additionally: 10001–10040, 11001–11020.

## What happened in v1, and what v2 changes (and does not)

v1 mechanism recap (closeout `stage1.5-fusedconf-closeout.md`): the candidate configuration did everything asked on fresh confirmatory seeds; the *validity* gate — a check that the comparator's wrong-seed donor control behaves as calibrated — failed on a 0.0012 miss. Diagnosis on record: the predictive bands were bootstrapped from only 40 calibration controls per arm, so band endpoints carry estimation error of the same order as the miss. Both battery rivals in the v1 confirmatory round flagged the 40-control band basis (Leg3 finding 5, ruled priced-residual then; the price came due).

**v2 fix (design, frozen here before any seed is scored):** estimate the bands from **80 controls per arm** — the 40 calibration controls plus 40 from a dedicated, predeclared **band-estimation block** (fresh seeds 12041–12080, same E3 donor procedure, used for band-setting only — never for gate contrasts or candidate selection). Everything else is unchanged: same candidate, same claim label, same gates, same band *method* (central-95% bootstrap of mean-of-20, 9999 reps; only the estimation sample and the mulberry32 constant differ, frozen in the confirmatory draft). Doubling the estimation sample roughly halves endpoint standard error; the residual fragility is priced in §4, not hidden.

## 1. Frozen components (verbatim from v1, unchanged)

Graph `068a7f88`; helpers from `stage1-driver-v4.0.js` (sourceHash `abde4681`); T*=48; P0 own-frontier probing; scorer-side truth only. Explorer **wfA** exactly as v0.9 draft §2 (salt 11). Comparators nb (salt 2), rand (salt 3), Stage-1 `runArm` verbatim. Builder **BVOTE** exactly as v1 calibration prereg §1 (B13+B11+B15 on the same evidence, `alignAndVote` frozen tie rules, frontier pair set from the B13 model, prediction = voted labels equal). Rig R1: 99 reps `shuffleRooms(940000+1009b+13i+1)` through the arm's builder labels.

Claim framing (honest label, unchanged from v1): PASS through calibration + confirmatory licenses "**BFS-to-frontier (wfA) exploration + fused builder (B13+B11+B15 vote)** beats the non-backtracking comparator through the same fused builder on internal frontier prediction" — a new system claim. It asserts nothing about vote-vs-B13 component superiority (descriptive anchor contrast only), does not reopen v0.3/v07conf/v1 FAILs, and does not disturb Stage 1 PASS (`ed548662`) or Stage 1.5 PASS v0.9 (`3068a86d`).

## 2. Grid and blocks (all @48 P0, order frozen)

Calibration block (seeds 12001–12040): candidate `wfA-BVOTE`, anchor `wfA-B13` (descriptive), donors `nb-BVOTE`, `rand-BVOTE` — identical to v1.
Band-estimation block (seeds 12041–12080): the three BVOTE arms only; E3 seed controls per arm (wrong-seed donor = next seed within the block, 999 reps `shuffleRooms(930000+rep*1009+i*13+armIdx)`, armIdx wfA0/nb1/rand2 as calibrated in v1). No gate contrast is computed on this block; its controls exist solely to enlarge the band-estimation sample.
Confirmatory block (seeds 13001–13020): reserved; used only under a later confirmatory draft on calibration PASS.

## 3. Eligibility, gate (bar unchanged), and band freeze

Candidate eligible iff 0 degenerate seeds both contrasts on the calibration block; **PASS iff eligible AND winsNN ≥ 34/40 AND winsRig ≥ 34/40** (exactly as v1). Donor controls (E3, 999 reps) computed for the three BVOTE arms on both the calibration block and the band-estimation block. On PASS, the confirmatory draft freezes bands per arm as the central-95% bootstrap of mean-of-20 resampled from the pooled **80** seed controls (calibration 40 + band block 40), 9999 reps, mulberry32 seed constant frozen in that draft (method identical to v09conf §3 / v1-confirmatory §3; only sample size and constant differ).

## 4. Consequences and priced residuals

Pass → confirmatory draft (frozen bands as above; H2 report-only; twin/audit asserts; seeds 13001–13020; bars p<.01 AND ≥16/20 unchanged) → battery → countersign → driver parse-check (constructed-only, NOT run; incl. independent permutation-p recomputation) → separate fire order. STOP at calibration → closeout; v2 track rests. Priced residuals, on record in advance: (1) 80-control bands still carry endpoint error (~half of v1's) — a confirmatory donor landing outside its band again voids the claim, and that outcome will be recorded the same way; "proper" means the estimation is honest and predeclared, not that failure is impossible. (2) The candidate remains pre-selected from exploratory bonuses — priced by two fresh blocks at unchanged bars, as in v1. (3) Single-graph scope, unchanged. This draft alone authorises nothing: calibration + band-block runs require owner approval of this draft; confirmatory additionally requires the full countersign chain.
