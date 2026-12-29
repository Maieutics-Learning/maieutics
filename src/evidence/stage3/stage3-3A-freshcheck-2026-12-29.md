# Stage 3A fresh-eyes + other-AIs check (2026-12-29) — post-patch cold read

Owner order (2026-12-29): "Can you go ahead and check your fresh eyes, other AIs for Stage 3A?"

This is a verification/context-free audit of the **current** Stage 3 box after the
2026-12-29 documentation patch, NOT a new compute run. No bars, gates, seeds,
ledger values, hashes, or verdicts were changed. All prior FAIL verdicts stand.

## Method — full uncompressed text to every rival

Every rival received the exact current Stage 3 box plain text from the live DOM
(`input[data-k="st3"].closest("li.task")` with whitespace normalized):
**12163 chars**, no summary, no compression, no chat context. This deliberately
avoids the compression artifacts that distorted the earlier pre-patch audit
(Groq 5886ch / Gemini 2925ch). Prompt length 13338 chars.

- Fresh eyes (this agent): full 12163ch read + exact recount of all 12 ledgers.
- Groq leg 1 (`openai/gpt-oss-20b`, temperature 0): 2833 chars, truncated
  mid-table (verdict not delivered). Raw: `stage3-3A-freshcheck-raw-groq.txt`.
- Groq leg 2 (`openai/gpt-oss-20b`, temperature 0, prose-only instruction,
  same full box): 3862 chars, NEEDS-FIXES. Raw:
  `stage3-3A-freshcheck-raw-groq-leg2.txt`.
- Gemini ladder: `gemma-4-26b-a4b-it` returned high-demand error (194 chars);
  `gemini-3.6-flash` returned 5816 chars, NEEDS-FIXES; `gemini-3.5-flash`
  returned 6549 chars, NEEDS-FIXES. Raws:
  `stage3-3A-freshcheck-raw-gemini.txt` and
  `stage3-3A-freshcheck-raw-gemini35.txt`.

All four complete rival responses correctly restated the standing verdict:
3A5 ESTABLISHED at claim grade (scoped), v1-v4 FAIL verdicts standing permanently,
3B/3C not started, no bar moved after results.

## Exact ledger recount (fresh eyes)

Recomputed from all 12 spent ledgers (`diffFullFrozenChanged` summed ×12 for
pooled; W/L/T over 40 mazes; BigInt binomial sign-v4 exact-p on decided mazes;
stored DP perm p; retention; rig totals; canonical hashes; seeds):

| Block | Seeds | Pooled | W/L/T | exact sign-v4 p | stored perm p | retention | rig | canonical |
|---|---|---|---|---|---|---|---|---|
| scan | 105001-105040 | +107 | 35/4/1 | 1.6766e-7 | 0 | 0.3181 | — | 4a6118b5 |
| v1 calib | 106001-106040 | +116 | 32/4/4 | 9.7079e-7 | 1.3708e-8 | 0.3486 | 2880>2611 | 878ad51a |
| v2 scan2 | 108001-108040 | +110 | 34/3/3 | 6.1656e-8 | 9.8662e-9 | 0.3194 | 2937>2559 | c62a2fcf |
| v2 calib2 | 109001-109040 | +128 | 30/1/9 | 1.4901e-8 | 1.3970e-9 | 0.3722 | 2802>2486 | 663e63f7 |
| v3 scan3 | 111001-111040 | +114 | 33/3/4 | 1.1361e-7 | 2.6630e-9 | 0.3597 | 2967>2451 | ba35a8e5 |
| v3 calib3 | 112001-112040 | +155 | 37/0/3 | 7.2760e-12 | 7.2760e-12 | 0.3092 | 2927>2428 | a49116cb |
| v3 conf3 | 113001-113040 | +111 | 30/3/7 | 7.0059e-7 | 1.2235e-7 | 0.3511 | 2948>2451 | a8a457cf |
| v4 scan4 | 114001-114040 | +136 | 37/2/1 | 1.4206e-9 | 1.7099e-10 | 0.3475 | 3035>2532 | 2f2a1a3e |
| v4 calib4 | 115001-115040 | +124 | 36/2/2 | 2.6994e-9 | 7.2032e-10 | 0.3617 | 2889>2526 | f021bb34 |
| v5 scan5 | 116001-116040 | +101 | 31/4/5 | 1.7327e-6 | 6.8860e-8 | 0.2842 | 2983>2274 | e973d1ab |
| v5 calib5 | 117001-117040 | +122 | 32/5/3 | 3.7138e-6 | 3.0540e-7 | 0.3250 | 2830>2349 | 16c5e3c6 |
| v5 conf5 | 118001-118040 | +111 | 32/4/4 | 9.7079e-7 | 1.1918e-8 | 0.2983 | 2893>2580 | c566d3da |

Every number printed in the Stage 3 box matches these recounts, every perm is
far below .01, and all 17 source links in the box resolve to existing files.
One real mis-statement found by fresh eyes (below).

## Adjudication of findings

**ACCEPTED (wording/structure only; minimal patches applied to `index.html`):**

1. **Seed span reads as continuous range** (Groq leg 1, Gemini 3.6, Gemini 3.5,
   severity high). Quote: "480 distinct seeds 105001-118040 across all 12
   blocks, no reuse." 12×40 = 480 non-contiguous seeds; the span 105001..118040
   contains 13040 numbers. Fix: "480 distinct seeds across 12 non-overlapping
   40-seed blocks spanning 105001-118040 (unused gaps between blocks; no
   reuse)".
2. **Reality-check pooled range was wrong** (fresh eyes, severity high). Quote:
   "Across 12 consecutive blocks the direction never flipped (pooled +107 to
   +155)". The 12-block series has min +101 (scan5), max +155; +107 excludes
   scan5. Fix: "(pooled +101 to +155)". Ledger values untouched.
3. **Crash-fix re-fire ambiguity** (Gemini 3.6, severity medium). Added explicit
   "the patched driver was then fired from the start on seeds 116001-116040"
   (matches scan5 closeout) and plain gloss "if a room has no exit, the walker
   stays in place for that step".
4. **Cold-reader glosses** (Groq leg 2, Gemini 3.5, Gemini 3.6): labeled all 12
   pooled values with version and block type; glossed `nb` (near-Bayes
   explorer), `rand` (random explorer), `sign-v4` (v4's sign gate), `2^40`
   (40-maze sign-test probability scale), and "exact permutation check (an
   exact dynamic program over all win/loss sign flips)" instead of "shuffle
   thousands of ways" (which understated the exact DP). Removed undefined code
   token `next=cur` and `DP` abbreviation from visible prose; split the long
   "Why this stage exists" sentence at the dash.

**REJECTED (rival errors, checked against text and ledgers):**

- Groq leg 2: "the crash sentence appears dozens of times" — it appears twice
  (v5 step and Tech bullet); no duplication.
- Groq leg 2: "v3 score 38.5 < 34, correctly failing" — false; v3 calib3 PASS
  at 38.5 (>=34), v3 conf3 FAIL at 33.5.
- Groq leg 2: "v5 p 3.1x10^-7" as sign-p — that is the calib5 stored perm p;
  sign-v4 exact-p is 3.7e-6; "nb = number of baseline trials" — false (nb is
  the near-Bayes explorer policy).
- Groq leg 1: "only six pooled values are listed" — all 12 are listed in the
  "Why this stage exists" line (now version-labeled).
- Gemini 3.5: "1,340 seeds" — arithmetic slip; span is 13040, actual seeds 480.

## Standing state after patches

3A5 ESTABLISHED at claim grade, scoped (calib5 PASS 98f32fa6, conf5 PASS
c5605796, all frozen bars passed). Prior verdicts stand permanently: v1 calib
FAIL 878ad51a, v2 calib2 FAIL 663e63f7, v3 calib3 PASS calib-grade 2fbdcea4 /
conf3 FAIL 9a29aeb5, v4 calib4 FAIL f4b6d92d; scan5 report-only e9685ff2.
3B Transfer and 3C Novelty not started. No further 3A runs are implied.
