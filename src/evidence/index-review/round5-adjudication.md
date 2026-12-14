# Round 5 adjudication — index.html review battery, 2026-12-14 (check-only, NO patch ordered)

Artifact: `frozen-index-2026-12-14.html` (byte copy of index.html at send time).
Battery: 3 reviewers invited, 2 returned, 1 quota-blocked, 1 family unavailable.
Raw replies: `round5-gemini-flash.json`, `round5-generatetext.json`, `round5-gemma.json` (failure record).

## Leg A — pool gemini-flash-latest, full file, correctness brief → VERDICT: FAIL (8 findings)

1. "No runs yet" contradicts Stage 0 run log → PARTIAL. The line exists but in a
   different card (checklist-version publish log: "Run log (append-only)"), while
   Stage 0 waves log inside st0. Not a factual contradiction; IS a genuine cold-reader
   trip → one scoping clause owed on a future wording pass. No action now.
2. Wave-3 PASS = "post-hoc threshold shopping" (separation demoted to reported-only)
   → REJECT as misconduct charge. The sign-test bar was pre-registered in
   `stage0-mini-prereg-v3.md`, fresh-eyes-checked (`stage0-v3-fresh-eyes.md`) and
   countersigned BEFORE wave 3 fired; two failed waves were eaten in public
   (`stage0-closeout.md`, `stage0-closeout-v2.md`). That is the opposite of post-hoc.
   Residual (already disclosed): separation no longer gates — accepted design, reported-only.
3. P1/P2 frozen-weight divergence needs multiple-comparison correction (FWER/FDR)
   → ACCEPT as future-prereg input. Outside Stage 0's claims; file for P1/P2 prereg
   drafting. No action now.
4. Action-shuffle "remains valid" for active-vs-passive data gathering → PARTIAL.
   True for a *coverage* claim, false for the *contingency* claim v1 tested
   (off-policy Q converges under any exploratory policy — closeout v1 math stands).
   House rule governs contingency claims; a scoping clause owed on a future pass.
5. "Tautological 2-state probe, validates no architecture" → REJECT as objection:
   restates the document's own conclusion ("nothing about memory, navigation, or
   scale follows"). No new info.
6. Sign test "conceals marginal effects, epsilon≈0 noise exploitation" → REJECT on
   facts: separation is 3.9× (rewshuf 0.296492 vs TD 1.145607), not ≈0, and it IS
   reported (closeout: "separation reported-only"). Reviewer asserted without reading
   the numbers.
7. Cheapest-next: AR(1) auto-correlated reward control + enforced ≥20% separation
   → PARTIAL. Stronger null is a legitimate Wave-4/P1 input; the enforced absolute
   bar repeats the v2 error (rejected for this meter) — any such wave must gate on
   comparisons. Filed as P1 input, not as specified.
8. Missing constant-action/static-policy baseline → REJECT: existed (b0
   constant-reward throwaway probe, seeds 7–9; struck as a *gate* with written
   reason, kept as diagnostic). Reviewer missed the filed record.

## Leg C — built-in generateText, changed excerpts, clarity brief → NEEDS-PATCH (4 nits)

1. "waiting" vague vs "TD policy update" → REJECT: simplification is intentional
   house language (survived R1–R4 comprehension batteries); tech line carries precision.
2. "cannot be fired" jargon → PARTIAL: house term of art (fire-order lineage);
   gloss candidate for a future wording pass. No action now.
3. Capitalize parenthetical template list → REJECT: house style lowercase; cosmetic.
4. "seed-7-class artifact" unexplained → ACCEPT as cheapest genuine catch: pointer
   gloss owed on a future wording pass. No action now.

## Legs not returned

- Leg B (gemma full file): wrapper 60s cap hit on first try; retry hit AI Studio
  quota (429). Model alive (2.5s ping). Logged, not forced.
- Pollinations openai-fast (keyless): 402 free-limit exhausted (100/day/IP).
- groq / openrouter / huggingface: no vault keys → needsKey; not attempted.
- To widen the battery: paste groq/openrouter/hf/Pollinations keys into the vault.

## Score

Adoptions 0 (check-only round, no patch order). Real outputs: 1 ambiguity owed
(run-log box scope), 1 scoping clause owed (house rule = contingency claims),
1 future-prereg input (multiple-comparison correction), 1 stronger-null input
(AR(1) reward control, comparison-gated). Reviewer errors logged: post-hoc charge
(false), epsilon≈0 (false), missing baseline (false). Diminishing-returns note:
flash's load-bearing charges were all rebuttable from the filed record — the
record is doing its job.
