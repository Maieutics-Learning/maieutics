# Stage 1 bonus boxes v1–v15 — per-box battery RAW (2026-12-17)

Each box passed SEPARATELY through: Leg1 generateText fresh-eyes
(ruthless, internal-consistency), Leg2 Groq openai/gpt-oss-20b via pool
(overreach focus). Artifact = that box's live text only (reviewers did
not see the bonus-section intro or ledgers). Gemini probed once on v1:
quota-exceeded (see batch1) — not attempted on other boxes (no hammering).
OpenRouter liquid/lfm-3-1.7b:free attempted on batch1 boxes only:
no-text finish=length / timeout>60000ms on all 4 — capacity missing,
dropped for remaining boxes with cause (v3/v4 battery precedent).
Full reply texts saved verbatim BEFORE adjudication (agents-augment §3).

## Batch1 (v1, v4, v5, v6)
### v1 Leg1 PARTIAL
Verdict: **PARTIAL**
1. **Math Inconsistency:** The "18×" claim is imprecise. $1214.5 / 67.5 \approx 17.99$. While mathematically close, stating "about 18×" in a technical summary is sloppy; use the exact ratio or "$\approx 18\times$".
2. **Causal Ambiguity:** "Local least-visited has no route sense" is a leap. The data shows a performance gap, not a lack of "sense." The box fails to define if "local" refers to the agent's immediate neighborhood or the global least-visited map.
3. **Parameter Conflict:** "5 cheeses" is mentioned in Tech, but "cheese hidden" (singular) is used in the setup. Unclear if the agent stops at the first cheese or must find all five.
4. **Terminology:** "Perfect-knowing oracle" is redundant. "Oracle" suffices.
**Recommendation:** Clarify the "5 cheeses" vs "cheese" contradiction and provide the exact ratio.
### v1 Leg2 PASS (groq, wallMs 1506)
**Verdict: PASS**
1. **Step‑ratio claim** – The box states “about 18× the oracle’s steps.” 1214.5 / 67.5 ≈ 18.0, so the numeric ratio is accurate.
2. **“Finds cheese unaided”** – The median step count (1214.5) is finite and well below the 5000‑step cap, implying that the algorithm succeeded in locating cheese in the majority of runs; the claim is supported by the data.
3. **“Greedily and slowly”** – The large median step count relative to the oracle is consistent with a greedy, slow search; no contradictory evidence is presented.
4. **“Local least‑visited has no route sense”** – This is a qualitative interpretation of the high step count. While the data do not directly measure “route sense,” the extreme inefficiency (≈18× oracle) justifies the claim as a reasonable inference rather than an overreach.
No contradictions or unclear wording are evident; the lessons are fully grounded in the reported numbers.
### v1 Gemini probe / OpenRouter
Gemini: {ok:false, reason:"You exceeded your current quota...", wallMs:5595.6, model:"gemini-flash-latest"} — quota blocked, leg owed.
OpenRouter v1: {ok:false, reason:"no-text finish=length", wallMs:19079.6} — capacity missing.

### v4 Leg1 PARTIAL
**Verdict: PARTIAL**
1. **Internal Inconsistency:** The claim that loss of half the map "roughly triples" the search time is mathematically inconsistent with the data. $\frac{3479.5}{1283} \approx 2.71$. While "roughly" covers this, the subsequent claim that knowledge is "exactly its counts, with no redundancy" is a massive overreach. A 2.7x increase in search time for a 50% loss of data suggests *some* residual utility or overlap, not a linear 1:1 dependency.
2. **Causality Gap:** The "no redundancy" conclusion is unsupported. You haven't ruled out that the mouse is simply reverting to a random walk or a different heuristic when counts are missing.
3. **Notation Noise:** The text is cluttered with versioning debris ("v2/v3 ablation drafts," "fired ablation"). This is bookkeeping, not a summary.
4. **Vagueness:** "Half the book" is imprecise. Define if this is random spatial deletion or specific state-transition wipes.
### v4 Leg2 PARTIAL (groq)
**Verdict: PARTIAL**
1. **Magnitude of increase** – The data show a 2.7‑fold rise in median test steps (1283 → 3479.5), not a full “triple.”
2. **Knowledge‑count claim** – “Its knowledge is exactly its counts, with no redundancy” is an inference about the internal map representation; the experiment only measured search steps, not the structure of memory.
3. **Redundancy assertion** – No evidence is presented that the mice’s map contains redundant information; the result merely shows a longer search after half the book is erased.
Thus, the “What we learned” section extrapolates beyond what the reported numbers directly support.
### v4 OpenRouter: {ok:false, reason:"no-text finish=length", wallMs:19119.3}

### v5 Leg1 PARTIAL
**Verdict: PARTIAL**
1. **Data Contradiction:** The "crushes" claim is mathematically inverted. The greedy half-book mouse (3479.5) has a significantly higher step count than the planner (494). While the planner is better, the phrasing "crushes" implies the 3479.5 figure is the benchmark to beat, but the text lists it as the result of the greedy mouse. The logic holds, but the presentation is clumsy.
2. **Overreach:** "Route-level reasoning... is what deletion destroys" is an unsubstantiated leap. The data only shows a performance gap between greedy and Dijkstra-based navigation. You have not isolated *why* deletion affects the mouse, only that a specific algorithm mitigates the symptom.
3. **Ambiguity:** "Half-wiped books" is undefined. Does this refer to weight pruning, token deletion, or map-chunk removal? Lack of technical precision makes the "learned map" claim vague.
### v5 Leg2 PASS (groq)
**Verdict: PASS**
1. **Support for “planning over the learned map rescues degraded memory”** – The median step counts for the half‑wiped planner (494) are almost identical to the full‑book planner (477.5) and vastly better than the greedy half‑book mouse (3479.5). This directly shows that the frontier‑planning strategy mitigates the loss of memory.
2. **Claim about “route‑level reasoning, not just local counts, is what deletion destroys”** – The data compare a route‑level planner to a local‑count greedy planner, and the improvement suggests that route‑level reasoning is beneficial. While the statement is a logical inference rather than a direct measurement, it is consistent with the observed performance gap and does not contradict the numbers.
3. **No contradictory or unclear wording** – The numbers and conclusions align; the phrasing is concise and tied to the reported results.
Overall, the “What we learned” section stays within the bounds of what the reported statistics justify. No overreach is detected.
### v5 OpenRouter: {ok:false, reason:"timeout>60000ms", wallMs:60004.3}

### v6 Leg1 PARTIAL
Verdict: **PARTIAL**
1. **Data Incoherence:** "nav median cost 7111.5" is an extreme outlier or typo given the defined step lengths (1–10). Without a stated number of nodes/steps, this value is meaningless and suggests a scaling error or a different metric entirely.
2. **Ambiguous Results:** "navCost LOSES paired 5–15" is notationally opaque. Does this mean 5 wins out of 15? Or a ratio? A "ruthless" reviewer cannot infer the win rate from a hyphen.
3. **Causal Leap:** The "Lesson" claims goal location is unknown, but the "What we ran" section doesn't define the agent's knowledge state. If the goal is unknown, "minimizing the route" is impossible by definition.
4. **Technicality:** Hash provided, but the "Source: v6 note" is a circular reference.
**Summary:** The logic holds (greedy local search $\neq$ global optimum), but the supporting data is nonsensical or missing context.
### v6 Leg2 PARTIAL (groq)
**Verdict: PARTIAL**
1. **Supported claim** – The data show that the greedy “cheapest‑next‑door” strategy (navCost) loses against the least‑visited strategy (nav) in 5–15 of the paired comparisons, indicating that minimizing the next step does not guarantee a lower overall route cost.
2. **Unsubstantiated claim** – The conclusion that “cheap‑step greed hurts when the goal location is unknown” is not directly tested; the experiment does not manipulate or report knowledge of the goal.
3. **Unclear claim** – “Weights change the logic, not just the units” is vague and not directly evidenced by the reported numbers.
4. **Wording ambiguity** – The phrase “nav median cost 7111.5” lacks context (e.g., units, distribution shape), making it hard to gauge the magnitude of the difference.
**Recommendation** – Revise the “What we learned” section to limit it to the demonstrated finding that greedy cheapest‑next‑door navigation is suboptimal, and remove or clarify the unsupported statements.
### v6 OpenRouter: {ok:false, reason:"timeout>60000ms", wallMs:60004.3}

## Batch2 (v7, v8, v9a, v10)
### v7 Leg1 PARTIAL
Verdict: PARTIAL
1. **Statistical Disconnect:** The "paired 17-3" phrasing is ambiguous. If this implies 20 trials, a 17-3 split is a strong signal, but the "steps tied 10-10" suggests a sample size of 20. A 10-10 tie on steps contradicts the claim that weights "separate planning from greed" if the agent is still taking the same number of steps to reach the goal.
2. **Metric Overreach:** Claiming the advantage "lives in COST, not step count" is an observation, not a proven mechanism. The data shows cost reduction, but the "lever" theory is an unsupported interpretation.
3. **Terminology:** "Cost" is undefined. Is it path length, energy, or a weighted edge sum? Without the cost-function definition, "median cost 5328" is a meaningless number.
4. **Redundancy:** The first two sentences are repetitive. Waste of space.
### v7 Leg2 PASS (groq)
**Verdict: PASS**
1. **Cost advantage evidence** – The final result shows a statistically significant median cost difference (5328 vs 7111.5, p = 0.002577) and a paired win count of 17–3, directly supporting the claim that the planner’s advantage lies in cost.
2. **Step‑count neutrality** – Steps tied 10–10 corroborate the statement that the advantage is not in step count.
3. **Interpretation of weights** – The assertion that “weights are the lever that separates planning from greed” is a reasonable inference from the observed cost benefit, not an unsupported extrapolation.
No contradictions or overreach are detected; the learning statement is fully grounded in the reported numbers.

### v8 Leg1 PARTIAL
**Verdict: PARTIAL**
1. **Internal Consistency:** Data supports the lesson. $0/20$ and $1/20$ success rates validate the "trap" hypothesis (arbitrary pacing due to flat/saturating fields).
2. **Contradiction:** The summary claims "Everything combined," yet the Scope Discipline section admits this is a "simplified tile instantiation" and NOT the agent described in the paper. This is a critical distinction; "Everything combined" is an overreach if core mechanisms (TD-learning) are absent.
3. **Unclear Wording:** "Saturating counts" and "argmax choice" are mentioned as the mechanism for the trap, but the relationship between "saturating" and "flat field" isn't explicitly mapped—though implied technically.
4. **Ambiguity:** "wfrontier's v7 win replicates" is vague. Does this mean the *failure* mode replicated, or a specific metric?
**Summary:** Findings are consistent, but the framing ("Everything combined") contradicts the scope limitation.
### v8 Leg2 PASS (groq)
**Verdict: PASS**
1. **Data‑to‑Conclusion Alignment** – The final result shows 0/20 successes in the full condition and only 1/20 in the half condition, with the mouse “pacing back and forth forever.” This directly supports the claim that a saturating argmax field leads to failure (a “trap”).
2. **Specificity of the Claim** – The statement “flat field = arbitrary pacing” is a descriptive restatement of the observed behavior in this experiment; it does not extrapolate beyond the tested conditions.
3. **No Contradictions** – The numbers and the lesson are internally consistent; there is no evidence of over‑generalization or contradictory wording.

### v9a Leg1 PARTIAL
**Verdict: PARTIAL**
1. **Causal Ambiguity:** "logsoftAnti" is cited as the driver for 20/20 completions, but "log-counts" and "softmax choice" are grouped as the "three ways" to fix the field. The text fails to isolate which specific change rescued completions versus which merely improved them.
2. **Metric Inconsistency:** Backtracks dropped from 1176 to 39.5. This is a massive magnitude shift ($\approx$30x) that contradicts the conclusion that "EFFICIENCY" was not fixed. A 97% reduction in backtracks is an efficiency gain, regardless of whether the total cost still loses to `nav` or `wfrontier`.
3. **Opaque Comparison:** "Cost still loses paired to nav (7–13)" is syntactically broken. Are these ranges, ratios, or timestamps? Unclear.
4. **Overreach:** Claiming "unsaturating + stochastic + anti-pacing" fixes completion without a controlled ablation (explicitly stated as "no ablation") is a leap. You have a combined fix, not a proven set of drivers.
### v9a Leg2 PASS (groq)
**Verdict: PASS**
1. **Completion improvement** – The results show completions rescued: log 16/20, logsoftAnti 20/20, and backtracks dropped from 1176 to 39.5.
2. **Efficiency unchanged** – Despite the completion gains, the cost still loses to the nav baseline (7–13) and wfrontier (6–14).
3. **Conclusion matches data** – The “What we learned” statement that the fixes improve completion but not efficiency is directly supported by the numbers.
4. **No overreach** – The claim does not extrapolate beyond the reported metrics; it simply interprets the observed trade‑off.
The box’s internal consistency is intact, and the lesson statement is fully justified by the reported results.

### v10 Leg1 PARTIAL
Verdict: **PARTIAL**
1. **Internal Inconsistency:** The "Final result" claims reference mice are "flat across budgets," yet the "Tile mice" data shows a drastic collapse (14/20 $\rightarrow$ 0/20). If reference mice are the baseline, this contradiction makes the "flat" claim ambiguous or incorrect.
2. **Causal Leap:** The transition from "2/20 at 20000" to "count-DEPTH toxicity" is an unsupported leap. "Toxicity" is an undefined term here; the data shows performance decay, not necessarily "toxicity" (which implies a specific mechanism not detailed in the box).
3. **Terminology:** "Deterministic mice pace in place" is a behavioral observation, not a statistical result. There is no mapping provided between the numeric drop (0/20) and this specific physical behavior.
4. **Vague Conclusion:** "Extra learning hurt through depth, not coverage" is a conclusion without a corresponding metric for "coverage" in the results.
### v10 Leg2 PARTIAL (groq)
**Verdict: PARTIAL**
1. **Depth vs. Coverage Claim** – The box states “extra learning hurt through depth, not coverage,” yet the data only show performance dropping with longer training. No direct measurement of *depth* (e.g., number of decision layers or recursion depth) is reported, so attributing the decline to depth is speculative.
2. **“Count‑DEPTH toxicity” Assertion** – The phrase implies a causal relationship between deeper counts and field flattening, but the results do not quantify or isolate depth effects. The observed flatness of reference mice across budgets could be due to other factors (e.g., saturation, overfitting).
3. **Unclear Terminology** – “Deterministic mice pace in place” is ambiguous. It is not clear whether this refers to a specific behavioral metric or a qualitative observation, making the conclusion hard to verify.
4. **Overreach in Generalization** – The lesson is framed as a general rule (“deeper counts flatten the field”), but the experiment only examined a narrow set of models (tile, log, logsoftAnti) and a single task. Extrapolating to all mouse‑navigation pilots is unsupported.
**Recommendation** – Revise the “What we learned” section to tie conclusions explicitly to the presented numbers, or provide additional evidence (e.g., depth metrics) to justify the causal claims.

## Batch3 (v11, v12, v13, v14)
### v11 Leg1 PARTIAL
**Verdict: PARTIAL**
1. **Contradiction:** "logsoftAnti-half (19/20)" implies a success rate, yet it "ties wfrontier-half 10–10 on cost." If the former is 19/20 and the latter 17/20, the cost parity is mathematically suspect unless the 3-mouse delta is irrelevant.
2. **Unclear Metric:** "Paired hurt 20–0" is undefined jargon. Does this mean zero mice improved? Total failure?
3. **Logic Gap:** The "stochastic-mouse paradox" claims soft completions rise (6/20 $\rightarrow$ 14/20) due to "wiped rooms read as unknown." This attributes a behavioral shift to a mechanism not explicitly tested in the ablation.
4. **Overreach:** "Anti-pacing field is the most deletion-robust" is a sweeping conclusion based on a single pilot (v11) with $N=20$.
5. **Inconsistency:** "nav-half" is a baseline, but "paired hurt" suggests it was compared to something else not listed in the box.
### v11 Leg2 PARTIAL (groq)
**Verdict: PARTIAL**
1. **Deletion improves some metrics** – The data show that soft completions rose from 6/20 to 14/20 under deletion, and logsoftAnti-half (19/20) outperformed nav‑half (18/2).
2. **Claim of “gradient creation”** – “Deletion … can create the very gradient they need” is not directly supported by any quantitative measure of gradient or learning slope in the box.
3. **“Most deletion‑robust mouse”** – The box only reports logsoftAnti‑half’s performance; no comparative data for other mouse types are provided, so asserting it is the “most deletion‑robust” overreaches the evidence.
Thus, while some conclusions are justified, the broader statements about gradient creation and relative robustness extend beyond what the reported numbers substantiate.

### v12 Leg1 REJECT
**Verdict: REJECT**
1. **Mathematical Incoherence:** The "near2" results are nonsensical. "Nav 16–4" implies a win-loss ratio or a score, but the "soft completions" jump from 6/20 to 15/20. If 16/20 arms succeeded, the completion rate is 80%, yet the text claims a jump to 15/20 (75%). The numbers do not align.
2. **Undefined Metrics:** "nav", "wfrontier", and "logsoft" are introduced without context. Are these models, hyperparameters, or agents?
3. **Contradictory Data:** "logsoftAnti" maintains 20/20 and beats others 12–8, but it is listed as an exception to a "hurt" group. If it is the only survivor, the "moat" lesson is a fluke of one variant, not a generalizable rule.
4. **Overreach:** "Erasure SHAPE decides sign" is an unsupported leap from a single pilot with undefined baselines.
**Summary:** Data is sloppy; internal logic fails. Needs a formal table, not a shorthand note.
### v12 Leg2 PARTIAL (groq)
**Verdict: PARTIAL**
1. **Near‑2 (small wipe) data** – The numbers (e.g., nav 16–4, wfrontier 15–5, logsoft 17–3; soft completions 6/20 → 15/20) clearly show a benefit, supporting the claim that a small wipe near the goal “advertises” it.
2. **Ring data** – The ring wipe hurts wfrontier (0–20 vs full) but leaves logsoftAnti unchanged (20/20) and even outperforms nav/wfrontier-ring (12–8). Thus, the claim that a ring wipe is a “forgetful moat” is not uniformly supported across all algorithms.
3. **Generalization** – The statement “erasure SHAPE decides sign” is broadly true, but the specific wording “a ring wipe is a forgetful moat” overreaches the data, which shows mixed effects.
**Recommendation** – Tighten the wording to reflect that shape influences performance, noting that ring wipes hurt some algorithms but not all.

### v13 Leg1 REJECT
**Verdict: REJECT**
1. **Contradictory Logic:** The "Final result" claims "NO" (mice cannot tell real from fake), but then cites "2× steps spent in phantom zones." If mice are spending double the time in decoys, they are being attracted to them, which contradicts the claim that "missingness looks identical everywhere."
2. **Undefined Metrics:** "Paired decoy tax" is not a standard metric. The parenthetical values (e.g., "nav 19–1") are formatted as ranges or ratios but lack units or definitions.
3. **Baseline Failure:** Claiming "phantom-majority even on untouched books" suggests a failure of the geographic baseline, yet the "Lesson" ignores this systemic bias to conclude that "bigger erased zones win."
4. **Causal Leap:** The jump from "median 9–10 centers visited" to "erased book cannot distinguish" is a non-sequitur. High visitation rates imply attraction, not indifference.
### v13 Leg2 PARTIAL (groq)
**Verdict: PARTIAL**
1. **Supported** – The numbers show mice overwhelmingly visit phantom patches first (median 9–10 of 10 phantom centers) and spend ~2× more steps in phantom zones, indicating a failure to distinguish real from phantom patches.
2. **Unclear/Overreach** – The claim that “missingness looks identical everywhere” is not directly measured; the data only shows a behavioral bias, not a perceptual assessment of missingness.
3. **Unsubstantiated** – The statement that “bigger erased zones win by area” is not backed by any reported zone‑size metrics; the summary provides no evidence that area size influenced the outcome.
Thus, the learning conclusion extends beyond what the reported results explicitly support.

### v14 Leg1 PARTIAL
**Verdict: PARTIAL**
1. **Incoherent Syntax:** The header is a fragmented mess ("Told the cheese rooms..."). It reads like a scratchpad, not a summary.
2. **Undefined Terms:** "Map mice," "tile mice," "field mice," and "wfrontier" are introduced without definitions. The distinction between "route planners" and "field mice" in the lessons is not explicitly mapped to the results.
3. **Internal Contradiction:** Claims "search is abolished for map mice," yet reports a cost of 1.496× oracle. If search is abolished, the path is deterministic; a non-1.0× cost implies sub-optimal navigation, not necessarily the absence of search.
4. **Data Gap:** Reports "Told-vs-untold paired 20–0 for six arms," but the provided data only shows one comparison (nav-told vs wfrontier-told). The "six arms" are not listed.
5. **Ambiguity:** "Native rule" is used as a mechanism but never specified.
### v14 Leg2 PARTIAL (groq)
**Verdict: PARTIAL**
1. **Claim vs Data Alignment** – The box states that “knowing WHERE the goal is only helps through the mouse’s own decision rule.” The reported results (nav‑told 20/20, wfrontier‑told 399, tile mice rescued 19/20) show success but do not directly compare *told* vs *untold* for each rule type. Thus the claim that the benefit is *only* via the rule is not fully substantiated.
2. **Route‑planner vs Field‑mouse Interpretation** – The claim that route planners convert the goal location into near‑oracle paths is supported by nav‑told’s cost (1.496× oracle). However, wfrontier‑told (also a planner) incurs a higher cost (1.7415×), suggesting that the rule alone may not guarantee near‑oracle performance. The data does not isolate the effect of the rule from the algorithmic strategy.
3. **Field‑mouse “mere slope” Assertion** – Tile mice achieve rescue at 10.2–14.0× oracle cost, indicating poor efficiency. While this supports the “mere slope” description, the absence of an untold baseline for tile mice means we cannot confirm that the high cost is solely due to the rule’s inadequacy.
4. **Unclear Terminology** – Terms like “route planners” and “field mice” are not explicitly defined in the box, making it difficult to map the reported metrics to the claimed categories without additional context.
**Recommendation** – The “What we learned” section overreaches by attributing the observed performance differences exclusively to the mice’s decision rules, without sufficient comparative evidence. A more cautious phrasing that acknowledges the limited scope of the data would be appropriate.

## Batch4 (v15)
### v15 Leg1 PARTIAL
**Verdict: PARTIAL**
1. **Contradiction:** "Exposure feedback dominates" contradicts "two wipe rules cannot be separated." If the rules are indistinguishable because of the time-penalty of slower runs, the "dominance" of feedback is a correlation, not a causal mechanism proven here.
2. **Statistical Weakness:** The claim that "ongoing forgetting destroys greedy/planning mice" is an overreach based on a sample size of $N=20$. A drop from 20 to 11 is descriptive, not diagnostic of "greedy" vs "planning" strategies without a baseline behavioral analysis.
3. **Unclear Metric:** "soft paradoxically rises" lacks a definition for "soft."
4. **Internal Inconsistency:** If the "percent-vs-fixed" p-value is $0.118–1$ (not significant), the conclusion that they "cannot be separated" is technically correct, but the phrasing "exposure feedback dominates" introduces a variable not tested in the provided numbers.
### v15 Leg2 PARTIAL (groq)
**Verdict: PARTIAL**
1. **Unsubstantiated claim that “ongoing forgetting destroys greedy/planning mice.”** The data show that completion rates collapse for *nav*, *wfrontier*, and *log* mice, but *anti‑pacing* mice still achieve 18–19/20 completions. Thus, forgetting does not uniformly destroy all greedy/planning strategies; the conclusion overstates the effect.
2. **Unverified assertion that “exposure feedback dominates the wipe rule” and that “slower runs simply suffer more wipes, so the two wipe rules cannot be separated.”** The box reports only completion counts and a non‑significant percent‑vs‑fixed comparison (p = 0.118–1). No data on run speed, wipe frequency per run, or interaction between wipe rule and exposure feedback are provided. Therefore, the claim that the two wipe rules are inseparable lacks empirical support.
3. **Ambiguous wording around “soft paradoxically rises 6 → 10/9.”** It is unclear what metric “soft” refers to, how the numbers 6, 10, and 9 relate to each other, and why the rise is considered paradoxical. This undermines the interpretability of the lesson.
Because the lessons extend beyond what the reported numbers directly support, the box overreaches. The summary should be revised to limit conclusions to the observed completion drops and the lack of significant differences between wipe rules.
