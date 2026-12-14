# Round 6 adjudication — new-family adjudication check, 2026-12-14 (check-only, NO patch)

Artifact: `frozen-index-2026-12-14b.html` (current bytes; delta vs round-5 frozen = vault 5-slot card).
Ask (same sealed brief to 3 new legs): rule on round-5's 8 adjudication rulings (fair/overturn) + max 2 new issues tied to quoted lines.

## Leg D — groq (gpt-oss-20b), material + brief → all 8 rulings FAIR, no overturns
Corroborates round 5 in full. Imprecision noted, not substantive: groq's table
renumbers the findings (its "#5/#6/#8" labels don't match round-5's numbering) but
each rationale cites the right evidence (v3 pre-registration, scope limits,
disclosed 3.9× separation, acknowledged ambiguities). No dispute to resolve.
- New issue 1 (zero-LR flat trace doesn't rule out drift — could be stationary env)
  → PARTIAL. The inference never rested on the flat line alone: the zero-LR arm runs
  the IDENTICAL env/stream with LR=0, so drift would move both arms; TD-vs-zeroLR
  comparison carries the claim. Closeout's "reads learning, not drift" is shorthand
  for the comparison. A gloss is owed on a future wording pass, not a defect.
- New issue 2 ("arbitrary" 16/20 sign-test bar) → REJECT on facts, so far as the
  surviving fragment goes: 16/20 is the one-sided sign-test p≈0.006 boundary,
  pre-registered in prereg v3 (closeout v2 §"Proposed v3": "16 is the p<.01 boundary,
  not fit to the observed 20/20"). Reply truncated mid-sentence at model output cap;
  nothing further to rule on.

## Leg E — openrouter (lfm-3-1.7b:free) → key valid, model unusable this path
Ping "ok" proves the key authenticates; three task calls (32/1200/1500 maxTokens,
full and slim briefs) all return no-text finish=length — the model yields no chat
content through this endpoint. Logged, not forced. Retry only with a different
free model name or the paid tier.

## Leg F — huggingface (granite-4.2-3b) → key valid, inference blocked
`test()`: Hub whoami passed (no 401/403, slot NOT marked dead); inference probe:
"model not supported by any provider you have enabled" (account needs
credits/provider enablement). Key works; generation needs billing setup by owner.

## Score
Adoptions 0 (check-only). Corroboration: an independent family upheld all 8
round-5 rulings with zero overturns. New inputs: zero-LR gloss (wording pass),
multiple-comparison + AR(1) inputs stand from round 5. Diminishing returns note:
two rounds, zero overturns across families — the adjudication record is stable.
