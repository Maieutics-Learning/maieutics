# Stage 1 legibility — adjudication + owner questions (2026-12-17)

Raw: `stage1-legibility-battery-raw.md` (verbatim before
extraction, §3). Sealed inputs filed:
`stage1-legibility-input-stage1.txt`,
`stage1-legibility-input-index.txt`. Legs that produced usable
readings of Stage 1: Leg 1 generateText, Leg 2 Groq. Gemini
quota-owed (2 attempts, both quota). Whole-index legs:
Leg 4 INVALID (middle-out truncation — reviewer never saw most
of Stage 1; filed as transport record only), Leg 5/6 transport
missing (Groq http-413, Gemini quota).

## Legibility verdict: YES for the Stage 1 section, with two caps

Both usable legs, given ONLY the stripped Stage 1 text
(20,258 chars, no intro, no project context), correctly
reconstructed: the gate setup (48 rooms, 3x16, p .22/.022,
20 seeds, 48 steps, nav/nb/rand arms, twin check), the bars
(perm p<.01 AND >=16/20 on coverage AND discovery), the v4.0
final numbers (coverage p=9.5367e-07 20/20; discovery
p=0.00000286 19/20; means .658973/.37735/.221228), the
separation of gated run from bonus pilots, and the headline
bonus findings with exact numbers (v1 1214.5 vs 67.5; v4
1283->3479.5; v5 477.5/494; v7 5328 vs 7111.5, 17-3; v9b 0/20
traps -> v9c 17/20, shuffle 17-0 p=0.000015; v10 toxicity
3.5 rooms; v12 beacon/ring). Leg 1's analysis so far endorses
planner > greed and anti-pacing necessity — matching filed
readings. Leg 2's table matches except two minor slips:
"rig >=17/20" (the box reports rig 17/20 PASS without stating
the bar number in the simple layer — a genuine micro-ambiguity
a reader filled in) and "same three arms plus planners" for
bonus pilots (bonus arms differ per pilot; shorthand glossed
in the section intro). Neither slip changes any conclusion.
Both legs were cut off mid-analysis by output caps (Leg 1 at
"Memory Robustness:", Leg 2 mid-table) — a review-depth limit
of the models, not a comprehension failure. No factual
correction to the Stage 1 text is required by these readings;
the rig-bar number is the one candidate micro-refinement
(owner decides; no edit made).

Whole-index legibility (Stage 1 in context of the full paper)
remains UNTESTED by sealed AI: generateText cannot ingest
67k chars in one call (~7.6k token input cap, middle-out),
Groq rejects the payload (http-413 even at half size), Gemini
quota-blocked. A chunked variant (e.g. Stage 1 + Stage 2/3 +
build stages as one ~20k brief) would need a fresh owner
order; the generic refinement suggestions in Leg 4 (define
jargon/baselines, verification matrix) were produced about
the head/tail sections, NOT Stage 1, and license nothing.

## Owner Q1: were we supposed to be testing self-direction with Stage 1?

No — not self-direction proper, and the page never claimed
otherwise. Stage 1 as scoped (index.html st1 box): "random-
walk vs navigation loop on a fixed un-navigated graph.
Metrics: state-coverage + concept-clustering (discovery)."
The filed rationale (CHATLOG 2026-12-17 design note): a
self-directed learner must choose where to look next without
a human steering it; Stage 1 is the first gate testing that
choice in its smallest form (directed exploration vs
wandering on the same map), plus even coverage across
concept clusters as the anti-blind-spot property later
topic-picker/loop builds need. What Stage 1 does NOT test:
choosing goals/topics, allocating budget, writing memory or
policy, sensor-to-rule grounding — blocked items (9)/(10)/(11)
unchanged throughout, stated in the box. So: Stage 1 tests
a prerequisite slice of self-direction (explore-vs-wander +
balanced discovery), deliberately gated before any build use.
The bonus cheese pilots likewise never tested self-direction
(learn policy and task always externally fixed) — synthesis
says so explicitly.

## Owner Q2: what changes in design inputs?

Concrete inheritances for Stage 2 / B1 preregs (inputs to
their designs, not licenses — each still needs prereg +
countersign + fire order):
1. Substrate: background TD over multi-resolution codes or a
   normalized count field, NOT raw accumulating counts
   (v10 depth toxicity; v4/v15 fragility). Long learning
   budgets must be saturation-checked pre-fire.
2. Selector/harvesting: anti-pacing memory + stochastic
   option as defaults for field steering (v8/v9a/v9c-tdPure);
   unsaturated (log) fields over saturating ones (v9a).
3. Scale audit (new, from v9b): any score summing multiple
   drives must publish neighbor-difference scales per term
   pre-fire; a term 10-100x the others silently IS the policy.
4. Planner layer where cost/robustness matter (v5/v7/v14):
   told goals pay only through a routing-capable rule.
5. Memory policy: provenance bits distinguishing
   never-visited vs erased vs phantom (v13); no unshaped
   live wipes during operation (v15); if forgetting is
   tested, shape it (v12 beacon vs moat) deliberately.
6. Measurement: completion, pacing (backtracks), and cost
   reported as separate axes (v7/v9a/v9c); shuffle/permutation
   nulls at matched scale (v9c shuffle decisive after v9b
   floor lesson); frozen bars never moved post-hoc (v3.0
   15/20 VOID stands as the precedent).

## Score
Legibility: PASS for Stage 1 section (2 independent sealed
readers, exact-number reconstruction, analysis convergent
with filed readings). Whole-index-in-context leg: owed/
transport-blocked, documented. Gemini: quota-owed (3rd+
consecutive battery). No Stage 1 text edits made or required;
one candidate micro-refinement (state rig bar number in the
simple layer) left for owner. Battery licenses nothing.
