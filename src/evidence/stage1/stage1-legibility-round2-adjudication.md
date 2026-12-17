# Stage 1 legibility — round 2 adjudication (2026-12-17)

Raw: `stage1-legibility-round2-raw.md`. Conclusion: no further
free route can ingest the artifacts as-is, each for a different
documented reason:
- HF pool: key valid, inference credit-blocked (402).
- Petals pool: swarm backend traceback; ~4k-token context too
  small regardless.
- OpenRouter (key present, free large-context models exist):
  GLM-5.3 reasoning burns max_tokens with no visible text;
  Gemma-4 free rate-limited (429 twice, incl. after 65s wait);
  scaledown/fast returns http-400.
- Pollinations (no key, the "free ChatGPT-like" route): Classic
  anonymous tier caps prompts at 16,000 chars (below the
  20,258-char Stage 1 extract, far below the 67,489-char
  index), 1 reply/45s per network, and alias routing to
  "openai/gpt-6-luna:classic" intermittently 400s; long GETs 404.
- (Round 1: generateText input cap ~7.6k tokens middle-out;
  Groq payload http-413 at 67k and 34k chars; Gemini quota.)

What WOULD work, if ordered: (a) Pollinations with a free
enter.pollinations.ai API key (long prompts unlocked) supplied
by the owner into the vault — not attempted, no key exists;
(b) OpenRouter direct call bypassing the pool wrapper's 60s
timeout with max_tokens raised for GLM (reasoning burn) —
untested, may still 429/400; (c) chunked whole-index legs
(Stage 1 + Stages 2/3 + build stages in ~20k-char briefs,
sealed per chunk) — changes the "entire index" instruction,
needs owner approval as a variant. None attempted beyond
documented probes; round 2 adds no legibility evidence beyond
round 1 (generateText + Groq on the Stage 1 section).
