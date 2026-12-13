# Round 2b — second-model track on v1.3 (artifact-only SUBSET halves; free tier model openai-fast)


## R4-A steps 1-14 (openai-fast, artifact-only subset)

## R4-A (status=413, retest with terser brief, excerpt chars=16464)

{"status":413,"success":false,"error":{"code":"PAYLOAD_TOO_LARGE","message":"Prompt too long for the free Classic API: 16,000 characters max (about 4,000 tokens), counting messages and tools. Shorten it, or use long prompts and every model with a Pollinations API key at https://enter.pollinations.ai/?ref=text","timestamp":"2026-12-13T04:52:52.723Z","fixUrl":"https://enter.pollinations.ai/?ref=text"}}


## R4-B steps 15-26 (openai-fast, artifact-only subset)

## R4-B (status=200)

## 1. Sense: **MOSTLY-CLEAR**

The checklist gives a readable high-level account of what each step tests, and the plain-English explanations make many dense technical requirements approachable. Steps 15–26 are identifiable from their order in the excerpt: six navigation checks, three closed-loop checks, and three growth/graduation checks. Some explanations still rely on undefined system vocabulary or point to details in documents not included here, so a reader can often understand the kind of test being proposed without knowing exactly how to run it or judge its result.

## 2. Steps 15–26

15. **Static-equivalence:** Show that neoRL explores a static environment better than a random walker, using coverage and clustering scores defined in that wave’s preregistration.  
16. **Noise-room exit:** Show that the system can leave a static, noisy environment for L3/L4 and does not loop indefinitely.  
17. **Static-symmetry:** Test 100 environments with the same structure but different meanings, ensuring the system does not treat superficial novelty as a reason for promotion, and report average and spread for stochastic arms.  
18. **Dedicated-column silence:** Silence one ACCC, RSCC, or CSCC column and verify either that the predicted function breaks or, if performance remains, that the modules are recorded as having merged.  
19. **Collapse-and-recovery shifts:** Run 100 valid environmental changes and keep the kill rate below 5%, judging recovery by its trend rather than a single snapshot and allowing a preregistered grace period.  
20. **Concurrent-trace race:** Run overlapping traces T1 and T2 in one wave, require both to read only committed data, and void the wave if either reads an intermediate state.  
21. **Capped spend:** Set a compute-spend limit for each wave, meter its use, and fail immediately if spending exceeds the cap.  
22. **Auditor and ledger:** Have an independent auditor test planted flaws in every wave, record a signed pre-commit leaf at each boundary crossing, store steady-state values in rounded bins, and preserve raw values for kills.  
23. **Seat transfers:** Hand control from proposer to grader to topic-picker one seat at a time, with each handover gated by a check.  
24. **Growth path:** Develop from procedures to lookup to transport through increasingly difficult, red-teamed stages, using breeding and enforcing a slow-mutation quota.  
25. **Diploma per topic:** Test quality, budget, and three probes—synthesis, format-symmetry, and ZK-transfer—against a frozen rival ensemble on novel variants.  
26. **Working-AI bar:** Require ledger-linked evidence that the system senses, remembers, navigates, allocates compute effectively, and passes the topic diplomas.

## 3. Opaque terms

- **neoRL** — Step 15  
- **Coverage and clustering** — Step 15  
- **L3/L4** — Step 16  
- **Pseudo-novelty / promotion** — Step 17  
- **ACCC / RSCC / CSCC** — Step 18  
- **Grace counter / X-wave** — Step 19  
- **Kill rate / valid shifts** — Step 19  
- **T1 / T2, committed frame, atomic barrier** — Step 20  
- **Wave** — Steps 20–22, 25  
- **Auditor / world summative** — Step 22  
- **Pre-commit leaf / crossing** — Step 22  
- **Quantized bins / raw scalars / kills** — Step 22  
- **Seats / gated handover** — Step 23  
- **Transport / staircase / red-team / breeding** — Step 24  
- **Slow-mutation quota** — Step 24  
- **Quality / Budget** — Step 25  
- **Format-symmetry / ZK-transfer** — Step 25  
- **Frozen rival ensemble / novel variants** — Step 25  
- **Ledger-linked** — Step 26  
- **δ (delta) / twin-excluded / recurrence / 1k-file gate** — Step 26  
- **θ(λ) hold / 50 inverted pairs** — Step 26  
- **Per-cost** — Step 26  

## 4. Hardest: **Step 26**

Step 26 is the hardest to evaluate because it compresses many separate requirements into one graduation bar and depends on several terms and thresholds whose exact definitions are outside this excerpt, including δ, θ(λ), the 1k-file gate, and the 50 inverted pairs. A reader can grasp the broad goal—prove sensing, memory, navigation, resource allocation, and graduation—but cannot determine from this excerpt alone what evidence would satisfy several of those tests.


## R4-A1 steps 1-8 retest (status=200, chars=12163)

## 1. Sense: **MOSTLY-CLEAR**

The excerpt’s overall purpose and safeguards are understandable: establish approval before compute, test sensory reliability, then test whether the system can learn over time. The plain-English explanations help, and the explicit pointers to where exact formulas or recipes live make some omissions deliberate rather than accidental. However, several explanations still depend on project-specific labels or compressed technical ideas—such as “S-probe,” “bid,” “trajectory-entropy,” and the shuffled-control logic—so a reader new to the project may grasp the general intent without being able to tell precisely what to do or what counts as passing.

## 2. Steps 1–8

1. **Read the governing project records**—the instructions, retired plans, results index, and recent chat log—and find which proposal is currently authorized for compute.
2. **Get version-specific approval** for both the v2.5 architecture document and the gameplan-v1.2 test program; approval of older versions does not count.
3. **Prepare a preregistration for each compute wave**, specifying the claim, sample size, pass criteria, controls, and repeatable run command.
4. **Pass the sensory probe:** test a fixed list of objects with difficulty-matched partners, then repeat the test and require consistent results.
5. **Pass the zero-input test:** run 10,000 blank-input sequences and require zero novelty claims or “bids.”
6. **Wire in a sensory-health gate** so a failed health status restricts the system to eye-repair work and blocks navigation spending.
7. **Demonstrate time-based learning:** in a two-state waiting task, compare temporal-difference learning with shuffled data across 1,000 trials, meeting the p<.01 threshold without helper code.
8. **Show a distinct memory-of-trajectory signal:** with weights frozen, compare trajectory entropy against LSTM and Transformer baselines, report variance, and meet p<.05.

## 3. Opaque terms

- **“augment”** — Step 1. The excerpt explains it as the agent-instructions file, but does not identify the file path.
- **“license line” / “licensing line”** — Step 1. It refers to the record that identifies the currently authorized plan, but its exact location or format is not given.
- **“RETIRED” and “RESULTS_INDEX”** — Step 1. Their roles are described, but the terms are file names or labels whose exact locations are not specified.
- **“twin control”** — Step 3. The explanation says it should look the same but mean something different; the actual control design is left to each preregistration.
- **“bars”** — Step 3. Explained as pass marks, but the excerpt gives no general rule for setting them.
- **“S-probe”** — Step 4. Identified as a sensory test, but the specific probe procedure and what score counts as green are not provided here.
- **“variance-matched”** — Step 4. The gist is explained as matched difficulty, but how matching is measured is unspecified.
- **“resub clean”** — Step 4. The explanation implies a repeat test with a consistent score, but “clean” is not defined.
- **“bid” / “novelty”** — Step 5. The excerpt describes a bid as claiming something new appeared, but does not define the operational rule for making that claim.
- **“L0”** — Step 6. Called the eye floor, but the health-gate criteria and how its status is determined are not described.
- **“MDP,” “TD,” and “bare loop”** — Step 7. They are given plain-language glosses, but their exact implementation is not specified in this excerpt.
- **“p<.01” and “p<.05”** — Steps 7–8. The thresholds are stated, but the statistical test and analysis details are not given here.
- **“trajectory-entropy”** — Step 8. Described as variety in the trip diary; its formula is explicitly deferred to v2.5.
- **“LSTM” and “Transformer”** — Step 8. Named as comparison systems without describing their setup or why they are suitable baselines.

## 4. Hardest step

**Step 8** is hardest to understand and assess from this excerpt. Its core claim depends on an undefined “trajectory-entropy” measure, unspecified baseline configurations, and a statistical threshold whose test is not identified. The plain-English analogy conveys the broad idea, but a reader cannot tell from the checklist alone exactly what should be measured or what result would establish the claimed difference.

## R4-A2 steps 9-14 retest (status=200, chars=4599)

**1. Sense: MOSTLY-CLEAR.** The simple explanations make the intended purpose of each test understandable, and the sequence broadly checks whether memory supports future planning, generalizes across cases, remains stable, and captures reusable rules. However, several technical labels and thresholds still depend on definitions elsewhere, and a few descriptions leave room for ambiguity—for example, what exactly counts as a “3x” repetition or an “inverted” pair.

**2. Steps 9–14**

9. Test whether adding new mesostructure vocabulary helps the system sacrifice a small immediate reward for a larger later one.  
10. Run more than 10 tests with the model’s weights frozen, and check that memory—not chance—explains the performance gap.  
11. Check whether the system’s theories remain stable without simply repeating itself, while also catching slow drift.  
12. Test whether the parser correctly handles 1,000 complex code examples, with very few errors and no broken entities or lost scope information, before prioritizing speed.  
13. Check whether a learned rule recurs across at least three semantically distant topics, while excluding misleading lookalikes and requiring a scrambled-data control to fail.  
14. Test 50 questions and their inverted versions to see whether the system handles both while still rejecting lookalike cases.

**3. Opaque terms**

- **Mesostructure** — step 9  
- **Vocab amendment** — step 9  
- **Cross-temporal perturbation** — step 9  
- **N>10 variant** — step 10  
- **Frozen-weight divergence** — step 10  
- **theta(λ)** — step 11  
- **RSCC** — step 11  
- **Boundary-rule gate** — step 12  
- **Mid-entity split** — step 12  
- **Scope chain** — step 12  
- **Tree-sitter runtime** — step 12  
- **Frozen-encoder semantic-distance distribution** — step 13  
- **Twin-exclusion** — steps 13–14  
- **Inverted pairs** — step 14  

**4. Hardest: Step 11.** It combines a sliding-window stability rule, a repetition threshold, and a separate test for slow drift, while leaving the exact formula and pass numbers to another document. That makes it the hardest to interpret and verify from this excerpt alone.
