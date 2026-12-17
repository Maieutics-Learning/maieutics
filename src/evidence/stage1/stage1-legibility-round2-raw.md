# Stage 1 legibility — round 2 (more free AIs) RAW (2026-12-17)

Owner: "figure out other free ais that you can send it to? Maybe a
site that runs a copy of chatgpt". Endpoints probed in the live
page, one by one, after round 1 (stage1-legibility-battery-raw.md).
Tiny-prompt probes first, then artifact sends. Results verbatim
(field values as returned; long texts trimmed only where noted).

## Probes

- HuggingFace pool source (key present): default
  ibm-granite/granite-4.2-3b -> "not supported by any provider you
  have enabled" (942ms); Qwen/Qwen2.5-7B-Instruct -> same (347ms);
  meta-llama/Llama-3.1-8B-Instruct -> {authOk:true, reason:
  'inference-blocked: 402 "Purchase pre-paid credits..."} (307ms).
  HF route DEAD without paid credits.
- OpenRouter pool source (key present): default
  liquid/lfm-3-1.7b:free tiny probe -> {ok:false, reason:
  "no-text finish=length"} (1550ms). Free-model list fetched live:
  large-context :free models incl. z-ai/glm-5.3:free (1,048,576),
  google/gemma-4-26b-a4b-it:free (262,144),
  nvidia/nemotron-3-ultra-550b-a55b:free (1,000,000),
  scaledown/toolcall-fast:free (100,000).
- Petals pool source: not loaded in page pool
  (sources.petals undefined); petals.js fetched from src and
  eval-injected -> generate registered; tiny probe ->
  {ok:false, reason:"api-false: Traceback ... http_api.py line 37
  model.generate ..."} (1825ms, StableBeluga2). Swarm backend
  error; Beluga2 context (~4k tokens) also too small for either
  artifact. Not sent artifacts.
- Pollinations (text.pollinations.ai, no key): GET tiny default
  model -> 200 "Hello!". GET with model=openai ->
  400 Invalid model or alias "openai/gpt-6-luna:classic".
  /models list (200): only anonymous model openai-fast
  (aliases openai, gpt-oss, gpt-oss-20b, ovh-reasoning).

## Whole-index sends (67,489-char artifact, rest-of-paper prompt)

- OpenRouter z-ai/glm-5.3:free via pool (maxTokens 3000):
  {ok:false, reason:"no-text finish=length", wallMs:43402.61} —
  reasoning model burned budget thinking, no visible text.
- OpenRouter google/gemma-4-26b-a4b-it:free via pool:
  {ok:false, reason:"http-429", wallMs:20706.135}; retry after
  65s wait: {ok:false, reason:"http-429", wallMs:20924.534}.
- OpenRouter scaledown/toolcall-fast:free via pool:
  {ok:false, reason:"http-400", wallMs:651.34}.
- Pollinations POST whole prompt (67,790 chars):
  413 "This message is too long for the free Classic API. It runs
  GPT-6 Luna with prompts up to 16,000 characters (about 4,000
  tokens) and short replies..." — free cap below even the
  20,258-char Stage 1 extract.

## Main-gate-box sends (6,269-char slice: Stage 1 gate box only,
## neutral describe/results/analysis prompt, Pollinations)

- POST (model omitted): 400 Invalid model or alias
  "openai/gpt-6-luna:classic" (intermittent alias routing).
- GET encodeURIComponent(prompt) (6,555 chars): 404 Not Found.
- POST model=openai-fast: 402 "Free limit reached: 1 reply every
  45 seconds per network..." then after 50s wait: 400 Invalid
  model or alias "openai/gpt-6-luna:classic" again.

No additional AI produced a usable reading in round 2. All
failures are transport/quota/model-routing, none are content
refusals. Round 1's two usable legs (generateText, Groq on the
20,258-char Stage 1 section) remain the legibility evidence.
