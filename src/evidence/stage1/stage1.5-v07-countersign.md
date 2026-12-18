# Stage 1.5 v0.7-confirmatory countersign (2026-12-17)

Owner order, verbatim (chat, 2026-12-17): "countersigned what did we learn?"

Recorded as: owner countersign of the exact version presented in the
previous assistant turn, `stage1.5-v07-confirmatory-prereg-DRAFT.md`
(B11 frozen confirmatory; basis v0.7 calibration sweep seeds
1201-1240, ledger hash `fcebf673`, B11 winsNN 36/40, meanNN +0.11523,
dzNN 1.120, winsRig 40/40). The first word of the message is the
countersign; the trailing question "what did we learn?" is answered in
chat in the same turn and forms no part of the approval content. The
draft file is not edited after this countersign; this note is the
version-bound approval record. Checklist rulings per draft §5:
1. B11 builder + plurality frontier frozen (draft §3); evidence E
   verbatim (v0.3 §3); graph/seeds/salts/T* frozen (draft §2: primary
   graph `068a7f88`, seeds 1001-1020, T*=48) — APPROVED by this
   countersign.
2. Bars unchanged: H1 and rig R1 exact perm p<.01 AND >=16/20;
   degenerate/null diff = 0 (non-win) convention — APPROVED by this
   countersign.
3. Donor control definition + per-arm bands frozen in draft §4 E3
   (nav [0.5719657289961884, 0.5838241537814651], nb
   [0.5640563370346744, 0.5713995628924855], rand
   [0.5672344599432876, 0.5764989671516594]); twin G' + builder-input
   audit validity gates — APPROVED by this countersign.
4. H2 report-only (no verdict), rebuild-equivalent wording mandatory
   if mentioned (draft §4 E2) — APPROVED by this countersign.
5. Independent-provider battery legs (§7 election COMPLETE or WAIVE):
   NOT STATED in the owner's message — recorded as UNKNOWN (pending).
   Per draft §5 the countersign is incomplete without that record;
   it must be recorded as COMPLETE or WAIVE before the fire chain
   proceeds past countersign. No waiver is inferred from silence.

Chain note: the draft's chain lists the battery (Leg1+Leg3 + §7
election) before countersign; the countersign was given before the
confirmatory battery was run. The battery obligation is not waived
by this countersign: Leg1 reconstruction + Leg3 rival on this exact
artifact, and the §7 election, must still be completed and filed
before the driver step. No confirmatory compute is authorised by
this note.

Status after this note: COUNTERSIGNED (technical version, §7 item
pending), NOT FIRED. No driver written, no wave run, no separate fire
order given, nothing pushed. Next in chain: confirmatory battery
(Leg1+Leg3) + §7 election recorded → driver written + parse-checked
(constructed only, NOT run) → separate explicit fire order.

## Addendum — §7 independent-provider election + confirmatory battery (2026-12-17)

Owner election, verbatim (chat, 2026-12-17): "complete all that you can
complete and have access to".

Attempted on the countersigned confirmatory artifact (6997 chars;
raws saved verbatim before extraction; see
`stage1.5-v07conf-battery-adjudication.md`):
- Gemini leg (defined): WAIVED unreachable-usable — 3 attempts, 2
  models (`gemini-flash-latest` ×2: timeout>60000ms, then
  high-demand error; `gemma-4-26b-a4b-it`: high-demand error). No
  usable text.
- Groq leg (independent other-provider): COMPLETE on retry
  (`openai/gpt-oss-20b`, maxTokens 12000; first attempt ok:true with
  empty outputs after 4000 reasoning tokens) — VERDICT PARTIAL,
  7 findings adjudicated, 0 spec changes adopted.
- OpenRouter leg (defined): WAIVED unreachable-usable — attempt 1
  `liquid/lfm-3-1.7b:free` no-text finish=length (same failure as
  v0.3 ×2); retry `openai/gpt-oss-20b:free` http-404.
- Hugging Face leg (additional, not defined): WAIVED unreachable —
  model not enabled; retry inference-blocked 402 (authOk).
- Formal battery (same-provider): Leg1 reconstruction faithful
  (truncated at cap, 0 discrepancies in covered portion); Leg3
  rival REJECT/5 findings adjudicated, 0 spec changes adopted.

Election therefore satisfied conditionally as owned: every leg that
could be completed and reached was completed (Groq + Leg1 + Leg3);
every unreachable leg is waived with its raw attempts on file. The
UNKNOWN/pending status above is superseded by this addendum. Status
remains COUNTERSIGNED, NOT FIRED; next in chain: driver written +
parse-checked (constructed only, NOT run), then a separate explicit
fire order.
