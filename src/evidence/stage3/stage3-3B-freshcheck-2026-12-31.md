# Stage 3B fresh-eyes + other-AIs check (2026-12-31) — post-hoc full-box cold read

Owner order (2026-12-31): "lets go aheaf and do the full post-hoc full-box fresh eyes/other AI check (we really do need to generalize 3A and 3B after we do 3C though)".

This is a verification/context-free audit of the **current** Stage 3 box after
3B v4 conf PASS, mirroring the 2026-12-29 3A freshcheck
(`stage3-3A-freshcheck-2026-12-29.md`), NOT a new compute run. No bars, gates,
seeds, ledger values, hashes, or verdicts were changed. All prior FAIL verdicts
stand. The owner's stated intent to generalise 3A and 3B **after** 3C is recorded
as a future ordering preference only — no generalisation runs are licensed here
and 3C has not been started.

## Method — full uncompressed text to every rival

Every rival received the exact current Stage 3 box plain text from the live DOM
(`input[data-k="st3"].closest("li.task")` with whitespace normalized):
**23677 chars**, no summary, no compression, no chat context. Prompt length
**24852 chars**.

- Fresh eyes (this agent): full 23677ch read + exact recount of all 6 3B ledgers
  (djb2 canonical hash, exact sign-v4 BigInt binomial, stored 1e9-scale DP and
  exact-rational BigInt DP permutation p, pooled gaps, means, rig, K, seeds,
  identity hashes) + check of all 74 `src/` links in the box.
- Groq (`openai/gpt-oss-20b`, temperature 0): **WAIVED**. Leg 1 (maxTokens
  8000, then 16000) consumed all completion tokens with `outputs: ""`; follow-up
  calls hit `auth-403 / needsRePaste` before a later recovery; prose-only leg
  at 16000 again returned empty `outputs` with 16000 completion tokens; a
  32000-token request was rejected `http-413`. Tiny control prompt ("Reply with
  the single word OK.") succeeded, isolating the failure to the long-prompt
  reasoning budget rather than a dead key. Verbatim responses filed in
  `stage3-3B-freshcheck-raw-groq.txt`. No Groq verdict was received.
- Gemini ladder (maxTokens 4000, same full box): three complete independent
  responses, all **NEEDS-FIXES** on wording only:
  `gemini-flash-latest` 7105 chars (`stage3-3B-freshcheck-raw-geminiflashlatest.txt`),
  `gemini-3.5-flash` 6394 chars (`...-raw-gemini35flash.txt`),
  `gemini-3.6-flash` 6229 chars (`...-raw-gemini36flash.txt`). Earlier ladder
  attempts on `gemma-4-26b-a4b-it` and `gemini-3.6-flash` hit high-demand /
  60s timeouts (also in `stage3-3B-freshcheck-retry.json`, scratch).

All three complete rival responses correctly restated the standing verdict:
3A5 ESTABLISHED claim grade scoped, 3B v4 ESTABLISHED claim grade scoped
(scan `d726caa0`, calib `2b9ceba4` ×2, conf `583ff46a` ×2), earlier 3A v1–v4
and 3B v1–v3 FAIL verdicts standing permanently, 3C Novelty not started, no
bar moved after results.

## Exact ledger recount (fresh eyes)

All 6 filed 3B ledgers recounted from rows; `canonicalHash` = driver djb2
`h*33+c` over `JSON.stringify(ledger)` minus the `canonicalHash` field. Every
hash matched, 240 unique seeds with zero duplicates, and every block asserted
identity 120/120, GM0 `068a7f88`, G1 `16762d35`, masterSeed 20261215.

| Block | Seeds | K | FULL / FROZEN / NB / RAND | primary FULL−nb: pooled, W/L/T, sign-p, perm stored / exact | secondary FULL−FROZEN: pooled, perm stored / exact | rig | canonical |
|---|---|---|---|---|---|---|---|
| v1 scan | 119001-40 | {2:20,3:12,4:8} | .73646 / .76042 / .68229 / .65208 | +52, 22/11/7, 4.007e-2, .0055688 / .0057253 | −23, .93050 / .93837 | +29 | ed098762 |
| v2 scan | 122001-40 | {3:17,4:20,5:3} | .77917 / .75833 / .66146 / .64583 | +113, 31/6/3, 2.063e-5, 9.016e-7 / 9.615e-7 | +20, .030995 / .033522 | +15 | 4817c5c1 |
| v3 scan | 125001-40 | {3:19,4:16,5:5} | .78958 / .75833 / .65417 / .62604 | +130, 31/7/2, 5.808e-5, 9.022e-7 / 9.023e-7 | +30, .032381 / .033302 | +27 | 2ec6f07e |
| v4 scan | 128001-40 | {3:3,4:37} | .84583 / .74688 / .66875 / .62500 | +170, 35/2/3, 5.122e-9, 3.565e-10 / 4.220e-10 | +95, 8.945e-7 / 1.184e-6 | +42 | d726caa0 |
| v4 calib | 129001-40 | {3:2,4:38} | .81979 / .75000 / .67292 / .62396 | +141, 33/3/4, 1.136e-7, 8.804e-9 / 9.109e-9 | +67, 9.463e-6 / 1.075e-5 | +47 | 2b9ceba4 |
| v4 conf | 130001-40 | {3:2,4:38} | .83125 / .73021 / .68438 / .61250 | +141, 35/2/3, 5.122e-9, 2.037e-10 / 2.037e-10 | +97, 8.882e-8 / 1.055e-7 | +69 | 583ff46a |

Every number printed in the Stage 3 box matches these recounts, every stated
permutation check matches either its stored or exact-rational value (both give
the same PASS/FAIL verdict), and all 74 `src/` links in the box resolve.

## Adjudication of findings

**ACCEPTED (wording/structure only; minimal patches applied to `index.html`):**

1. **Stale 3A reality-check sentence** (`gemini-flash-latest`, severity high):
   "3B Transfer and 3C Novelty are not started." inside the 3A reality check
   contradicted the headline once 3B passed. Patched to "3C Novelty is not
   started (3B Transfer was later established below)."
2. **Stale 3B v4 paragraph heading** (fresh eyes, severity high): "3B v4
   report-only scan PASS (calib licensed ...; not claim grade until calib ×2
   and conf ×2 pass)" was left from before conf fired. Patched to "3B v4
   ESTABLISHED at claim grade, scoped (report-only scan PASS → calib PASS ×2 →
   conf PASS ×2 at unchanged frozen bars)".
3. **Truncated "See" attribution at end of 3B**
   (`gemini-flash-latest`, severity medium): listed only scan artifacts after
   the final verdict. Added calib countersign/closeout/ledger and conf
   draft/battery/driver/countersign/closeout/ledger links.
4. **×2 run-count ambiguity in headline** (`gemini-3.6-flash`, severity medium):
   "calib PASS ×2" / "conf PASS ×2" could read as two separate fire commands.
   Changed to "calib PASS ×2-internal" / "conf PASS ×2-internal" (the single
   fire runs the block ×2 internally with a row-by-row bit-identical assert).
5. **Verbatim owner typo flagged** (`gemini-3.5-flash` and `gemini-3.6-flash`,
   severity high): `"countrersigned, was groq working earlier?"` is the owner's
   exact recorded string; preserved verbatim with a parenthetical "(quoted
   verbatim; typo in original)" added so a cold reader sees the spelling is
   intentional, not a transcription error. Perchance parses literal square
   brackets as template expressions, so no bracketed `[sic]` was inserted.
6. **3A v1–v4 bar-derivation wording** (`gemini-3.5-flash`, severity medium):
   "The bars are frozen before anyone fires" could be misread as saying v1–v4
   calibration bars were fixed before their scans. Clarified to "The bar for
   each block is fixed before that block fires", with explicit scan-minus-5
   derivation for v1–v4 and hard-fixed +100 before v5.
7. **Plain-text concatenation after badge** (`gemini-flash-latest`, severity low):
   added a literal space after `<br>` before "Why this stage exists:" so
   `.textContent` extraction no longer smashes the two phrases together (no
   rendered-layout change).

**REJECTED (rival errors / style preferences, checked against text and ledgers):**

- `gemini-3.6-flash`: "inconsistent hash length presentation (8-char with
  ellipsis vs without)" — no factual ambiguity: all are 8-char prefixes, with
  `…` marking truncated sha256 prefixes of 64-char hashes. No change.
- `gemini-3.5-flash`: "fix the spelling `countrersigned`" — the original string
  is a verbatim quote of the owner's message, preserved deliberately; handled
  by the parenthetical note above rather than silent rewriting.
- `gemini-flash-latest`: "missing paragraph break after badge" — rendered HTML
  has a `<br>`; only plain-text extraction lacked whitespace. Handled by the
  harmless space patch above, not a layout defect.
- `gemini-3.5-flash`: "run-on headline" — stylistic preference for a compact
  status line; no factual error, no change.
- Date `2026-12-29` in the 3A reality check — correctly marked UNKNOWN from
  the box text alone; it is historical context, not a contradiction.

## Standing state after patches

3A5 ESTABLISHED at claim grade, scoped (calib5 PASS `98f32fa6`, conf5 PASS
`c5605796`); 3B v4 ESTABLISHED at claim grade, scoped (scan `d726caa0`
report-only, calib PASS ×2 `2b9ceba4`, conf PASS ×2 `583ff46a`). Prior FAIL
verdicts stand permanently: 3A v1 `878ad51a`, v2 `663e63f7`, v3 conf3
`9a29aeb5` (calib3 `2fbdcea4` calib grade), v4 `f4b6d92d`; 3B v1 `ed098762`,
v2 `4817c5c1`, v3 `2ec6f07e`. 3C Novelty not started. No numbers, bars, seeds,
hashes, or verdicts changed. Owner's stated plan: do 3C next, then generalise
3A and 3B.
