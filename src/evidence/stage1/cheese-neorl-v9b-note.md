# Cheese pilot v9b — TD(GVF) build (weights only) — RESULT (2026-12-17)

EXPLORATORY (frozen from cheese-neorl-v9b-rereq.md; owner order
"run 9b just for completeness sake, draft the prereqs and run it";
NO ablation anywhere in this run; NOT gated, licenses no Stage-1/2
claim). Driver cheese-weighted-neorl-v9b.js (derived from v9a;
36 macro-tile visitation GVFs trained by TD(lambda) in the
background along the shared learn trajectory, frozen at learn end;
weighted-sum harvesting; tdgvfShuffle = deranged-row mechanism
null); ledger cheese-weighted-neorl-v9b.json. Two runs
bit-identical (canonical rows+byConfig+paired sha256 d362bfb590013cba;
walls 51396/58223ms). Battery before firing: generateText PASS,
Groq rival rejected as stated (random-value control parked),
Gemini timeout OWED (cheese-v9b-battery-raw.md +
cheese-v9b-battery-adjudication.md; 0 spec changes).

Identity checks ALL PASS: learn identical across arms;
nav / wfrontier / neoRL-logsoftAnti reproduce the v9a ledger
rows field-exact (incl. gotAtStep).

## Result (20 seeds paired; full book; cost primary, completion alongside)

| arm | finished | median cost (finishers) | median steps | mean collected | median backtracks | median distinct test rooms |
|---|---|---|---|---|---|---|
| nav (ref) | 20/20 | 7111.5 | 1283 | 5.00 | 65 | 716.5 |
| wfrontier (ref) | 20/20 | 5328 | 1376 | 5.00 | 93 | 738.5 |
| neoRL-logsoftAnti (ref) | 20/20 | 7375 | 1891.5 | 5.00 | 39.5 | 804.5 |
| tdgvf | 0/20 | — | — | 0.00 | 4999 | 2 |
| tdgvfAnti | 1/20 | 6634 (n=1) | 1957 (n=1) | 2.75 | 55.5 | 587.5 |
| tdgvfShuffle | 0/20 | — | — | 0.00 | 4999 | 2 |

Paired cost (descriptive sign p; finisher beats non-finisher):
tdgvf vs nav 0-20 (p=0.000002); tdgvf vs wfrontier 0-20
(p=0.000002); tdgvf vs neoRL-logsoftAnti 0-20 (p=0.000002);
tdgvfAnti vs tdgvf 1-0-19 (p=1); tdgvf vs tdgvfShuffle 0-0-20
(no decisive seed); tdgvfAnti vs tdgvfShuffle 1-0-19 (p=1);
wfrontier vs nav 17-3 (p=0.002577, replication).

TD diagnostics (median over seeds, tdgvf rows): learn-phase
prediction corr 0.554 (per-seed range 0.505-0.668);
mean |delta| over last 500 learn steps 0.1206; Vn median 0.797.
Per-seed trap detail: tdgvf distinct rooms 2-5 on every seed,
backtracks 4996-4999, collected 0 on every seed. tdgvfAnti
per-seed collected 1-5 (2.75 mean).

## Reading against the pre-written rules (rereq Section 7)

1. NOTHING COMPLETES — the closing branch fires. tdgvf traps on
   every seed in a 2-room oscillation (median distinct 2 rooms,
   4996-4999 of 5000 moves are backtracks): harder than the v8
   control trap (28.5 distinct rooms). tdgvfAnti breaks the cycle
   (backtracks 4999 -> 55.5, distinct 2 -> 587.5) but completes
   only 1/20 (mean collected 2.75) — the pre-written "Anti
   completes" branch is NOT met, so per the frozen rule the
   TD-GVF harvesting in this env with these frozen choices is
   inadequate and the v9 line closes. Any constant change
   (alpha/gamma/priority shape/harvest rule) = new pilot.
2. THE FAILURE IS HARVESTING, NOT EMPTY LEARNING. TD prediction
   corr median 0.554 (per-seed up to 0.668) shows the GVFs did
   learn predictive discounted-occupancy values from the learn
   trajectory. But deterministic argmax over the smooth
   weighted-sum field 2-cycles at the test start on every seed —
   the same trap family as v8, now measured on a TD-learned
   field. (Inference, labeled: from either room of the pair,
   the other room's field value is the argmax neighbor.)
3. MECHANISM TEST IS FLOOR-BOUND (disclosed limitation). tdgvf
   and tdgvfShuffle are identically trapped (0-0-20 paired, no
   decisive seed): when both arms 2-cycle, the shuffle null
   cannot discriminate learned content from architecture. The
   paired tdgvfAnti-vs-shuffle 1-0-19 (p=1) is likewise not
   compelling. No content effect is demonstrated by this run —
   and none is refuted either; the test never got off the floor.
   The parked constant-value control (Groq battery leg) would
   face the same floor under argmax harvesting.
4. EVEN WITH THE CYCLE BROKEN, NO ROUTE COMMITMENT. tdgvfAnti
   wanders a median 587.5 distinct rooms yet collects only 2.75
   cheeses on average — breadth without direction, the v9a
   pre-anti pattern repeating on a learned field. Completion
   was fixed in v9a by hand field + softmax + anti; TD values
   alone (argmax harvest) reproduce neither the completion nor
   the efficiency.

## Limitations carried

- Simplified TD(GVF) instantiation (rereq Section 8): linear
  tile features, single-modality visitation cumulants, frozen
  weights, hand-set harvesting priorities; NOT the paper agent.
- Argmax harvesting only for TD arms (softmax harvesting of TD
  fields untested — a new-pilot candidate, not a rerun).
- Mechanism null floor-bound (reading 3); TD-vs-shuffle content
  question remains open in principle, unanswered by this run.
- Exploratory 20-seed pilot; descriptive sign p-values only.

## Addendum 2026-12-17 (post-filing diagnosis; filed result above unchanged)

Proximate-cause refinement of Reading 2, from a diagnostic rerun
(seeds 301-303 learn+TD, same code paths): the harvested field
differs between neighboring rooms by only ~0.0003-0.0004 at test
start, and its cross-room SD is 0.007-0.013 — while the v8 edge
term 0.5*(-w/10) varies by 0.05 per weight unit (range 0.05-0.5).
The frozen "comparability" assumption was a scale error: in v8
the field terms differ by O(0.1-1) between neighbors; the TD
weighted-sum field differs by O(0.01). A pure argmin-edge control
(no TD, no field; ties discovery-then-id) reproduces the tdgvf
trap almost exactly: distinct 2-3 rooms and 4996-4999 backtracks
on every seed (exact distinct count on 16/20 seeds, off by 1-2 on
the rest, where the small field term breaks edge ties). So the
tdgvf mouse was effectively taking the cheapest edge back and
forth; tdgvfShuffle is identical because both fields are
perturbations far below the edge gaps, and tdgvfAnti escapes
only because its penalty (up to 0.5) is the one term scaled
comparably to the edge term. Corrected interpretation: this run
tested TD harvesting at mismatched scales (edge term swamping
the field ~10-100x), NOT TD harvesting per se. The filed result
stands (rereq was frozen; no rerun under this pilot). A
scale-matched TD variant (e.g. edge term removed or rescaled to
field differences, pre-registered) is a new pilot and needs its
own order.

## Candidate next steps (NOT fired; owner order needed)

v9 line is closed per the pre-written rule. Untried paper-shape
variants (each = new pilot + own rereq): softmax harvesting of
TD fields; continuing TD during test; constant-value control arm
under a non-trapping harvest rule. Deferred from earlier pilots:
half-book ablation of TD arms, learn-budget sweep for TD.
