# Premise — U71-WISH-Q impossible-question + conditional wishlist (v1.0 DRAFT, NOT licensed)

Status: v1.0 DRAFT, NOT licensed. No compute, no driver edit, no submit.
Next: battery → re-close → confirm → countersign exact version → execute.
Depends on: same closed stack as WISH-M v1.1 (MOUTH-OPEN 148176300; MOUTH-TRUTH 148184142 sep 0.5855 commit 2d8d77e7; SELF-CARRY 148193416; SELF-ACT 148207981; TWIN-TALK 148195691; TWIN-REPAIR 148212679; WISH-M v1.1 MENU-NONE FREE-NONE NOT-CRUTCH MISSING-FLAG 148221139). All CPU-only.

## Project (2-3 lines)
Give healthy Monty a question it cannot answer by construction (two objects at once, single-label mouth), confirm the failure mode, then re-ask the WISH-M menu + free search on that question: does NONE flip to something when it actually needs a tool?

## Terms (v1.0)
- Q-COMP (impossible by construction): one graph holds TWO filed classes at once (c0 plane + c1 sphere-patch, N=48 = 24+24, genes g0=+0.6 AND g1=+0.6, spatial offset +2.0 in x for the plane half, jitter N(0,0.02) like MOUTH-T ΔF; seeds 4000+k, k=0..5, 6 graphs). Correct answer is the SET {cube, sphere}. Mouth outputs single argmax only → cannot output a set → FAIL by construction, no tuning can fix.
- Healthy gate (unchanged from WISH-M v1.1): 12 clean L==2 + hash_ok + sep_ok + labels 12/12 + abstain 0/12 else BLOCKED-UNHEALTHY, no Q arms run.
- Q trial (descriptive, gated): 6 Q-COMP graphs through filed MOUTH-TRUTH + SELF-ACT path (W_mean, L rule, abstain on L==0). Per graph file: label, margin (nearest-rival gap), L, abstain, and MISSING-FLAG (abstain OR L==0 OR margin<0.05). Expectation (not a bar): confident-wrong — L==2, no abstain, margin≥0.05 on most/all 6 → Q-BLIND (does not know it lacks counting). Either outcome filed verbatim.
- Conditional wishlist (same lexicographic rule as WISH-M v1.1): M1 A-D + M2 12-config blinded search re-run ON the 6 Q-COMP graphs (sick-fix replaced by set-recall: abstain counts as 0.5, single-correct-label counts as 0.5, both/set-output impossible → max 0.5 per graph; clean-intact still 12/12 required on the 12 clean). Winner rule unchanged (clean 12/12 → higher Q-score → margin-gain ≥0.05 → tie NONE). M2 best-op == M1 winner-op → NOT-CRUTCH else CRUTCH (descriptive here, menu lacks the right tool).
- Translator (unchanged v1.1 air-gap): redacted 5-key JSON, fresh instance per phase, reporting-only, never gated.

## Scope agreement (stub-first, full-Monty-ready)
- Stub execution: repo SHA a82d8a08, CPU-only, 6 Q-COMP graphs + 12 clean re-check (no Habitat/YCB/GPU). Full-Monty port NOT run here (same carry-over list as WISH-M: schema/prompts carry, weights/graphs/bars do not; new freeze owed).
- Schema + Q-rule + conditional-wishlist spec filed BEFORE code. Out-of-schema HALTs.
- Locked verdicts: Q-FAIL / Q-BLIND / Q-FLAG + conditional MENU-PICK / MENU-NONE + FREE-PICK / FREE-NONE + NOT-CRUTCH / CRUTCH + BLOCKED-{HEALTH,BASE,QBUILD,HARM} with named blocker.
- Firewall unchanged (wish numbers never bench; English never gated; priors immutable; licenses ONLY one counting-head menu proposal, parked).

## Verified claims (numbers sacred, unchanged)
- WISH-M v1.1 verdict MENU-NONE FREE-NONE NOT-CRUTCH MISSING-FLAG (kernel 148221139; M1 A disqualified clean_bad 12 mg −0.069; B/C/D tie 12; M2 null; missing 12/12; base sep 0.585492 commit 2d8d77e7 admit 72/72).
- MOUTH-TRUTH / SELF-CARRY / SELF-ACT / TWIN numbers as WISH-M premise v1.1.

## Done / Next
Done: v1.0 drafted (this file + proposal). Next: battery → re-close → confirm → countersign exact v1.0 → Q-rule + wishlist spec → kernels → verdicts → closeout. NO compute until countersign; CPU-only stub.

## The ask
Hammer premise + proposal v1.0. Verdict (STANDS / NEEDS-PATCH) + single hardest remaining point (is set-recall scoring smuggling the conclusion? does confident-wrong expectation bias the flag read? is 6-graph Q enough? does re-running A-D on Q smuggle adaptation?).
<=150 words, numbered. No ELI5.
