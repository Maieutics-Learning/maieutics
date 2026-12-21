# Stage 1.5 fused-builder v1.0 — countersign document (PENDING OWNER COUNTERSIGN) (2026-12-20)

Prepared unsigned by the agent after the battery (owner order 2026-12-20: "Battery and then countersign?"). Countersign happens only with the owner's explicit word, on the exact artifact below. No waiver is inferred anywhere in this document.

**Artifact countersigned:** `stage1.5-fused-builder-calibration-prereg-v1.0-DRAFT.md` (6053 chars) — single pre-frozen candidate **wfA + BVOTE** (B13+B11+B15 `alignAndVote`, pairs from B13 model) @48 P0; donor comparators nb-BVOTE / rand-BVOTE through the same fused builder; anchor wfA-B13 descriptive-only; eligibility 0 degenerate seeds both contrasts; **gate PASS iff winsNN ≥ 34/40 AND winsRig ≥ 34/40**; fresh calibration seeds **10001–10040**; confirmatory **11001–11020** reserved (predictive mean-of-20 bands, p<.01 AND ≥16/20) only on calibration PASS, via its own confirmatory draft + battery + countersign chain. Claim label as frozen in the draft (new system claim; v0.3/v07conf FAILs and v0.9 PASS stand; Stage 1 PASS `ed548662` untouched).

**Battery record:** `stage1.5-fusedv10-battery-adjudication.md` — Leg1 faithful-truncated 0 discrepancies; Leg3 PARTIAL/6 and Groq PARTIAL/5 adjudicated, 0 spec changes; raws saved verbatim first (`stage1.5-fusedv10-battery-*-raw.json`).

**Pool-leg election (owner to state at countersign — no inference):**

- Groq rival leg: **COMPLETE** (`openai/gpt-oss-20b`, ok:true, wallMs 5308.15).
- Gemini audit (defined Leg2): unreachable-usable after 2 documented attempts (timeout>60000ms ×2 models). Owner election: WAIVE (v0.9conf precedent) or RETRY later.
- OpenRouter red-team (defined Leg4): unreachable-usable after 2 documented attempts (no-text finish=length; http-404). Other-provider slot satisfied by completed Groq leg. Owner election: WAIVE or RETRY later.
- Hugging Face (additional, not defined): unreachable (not-enabled; 402). No election needed unless owner wants it defined.

**What countersign authorises (and nothing more):** building the calibration sweep/driver from the frozen components, parse-checking it constructed-only (NOT run), and — only after that parse pass — calibration firing requires a **separate explicit fire order**. Countersign alone fires nothing; seeds 10001–10040 stay unscored until the fire order. Any textual patch after countersign = new version + fresh battery + fresh countersign.

**Owner countersign word:** (pending) — e.g. "countersigned" plus the pool-leg election (waive Gemini/OpenRouter/HF, or retry).


## Addendum 2026-12-20 — COUNTERSIGNED by owner

Owner countersign word (verbatim, chat 2026-12-20): "countersigned". The artifact above (`stage1.5-fused-builder-calibration-prereg-v1.0-DRAFT.md`, 6053 chars) is thereby countersigned exactly as written: candidate wfA + BVOTE @48 P0; donors nb-BVOTE/rand-BVOTE; anchor wfA-B13 descriptive; eligibility 0 degenerate both contrasts; gate winsNN>=34/40 AND winsRig>=34/40; calibration seeds 10001-10040; confirmatory 11001-11020 reserved. Battery-complete state at countersign: `stage1.5-fusedv10-battery-adjudication.md` (Leg1 faithful 0 discrepancies; Leg3 PARTIAL/6 + Groq PARTIAL/5 adjudicated, 0 spec changes).

Pool-leg election: **NOT STATED = UNKNOWN** (owner stated only the countersign word; no waiver inferred, per house precedent v0.3/v0.7conf/v0.9conf). Groq COMPLETE on record. Gemini (2 timeouts), OpenRouter (finish=length + 404), HF (not-enabled + 402) remain unreachable-usable pending owner election: WAIVE (v0.9conf precedent, recommended) or RETRY later.

Chain state: COUNTERSIGNED, NOT FIRED. Driver step is paused pending the election word only (no other obstacle). Countersign authorises driver build + parse-check constructed-only; calibration firing still requires a separate explicit fire order. Seeds 10001-10040 unscored. Any textual patch from here = new version + fresh battery + fresh countersign.


## Addendum 2026-12-20 (2) — Pool-leg election EXECUTED: WAIVED

Owner election word (verbatim, chat 2026-12-20): "waive" — Gemini (Leg2), OpenRouter (Leg4) and Hugging Face (additional) waived as unreachable-usable after the documented attempts in `stage1.5-fusedv10-battery-adjudication.md` (Gemini timeout>60000ms x2 models; OpenRouter finish=length + http-404; HF not-enabled + 402). Groq leg COMPLETE on record and satisfies the other-provider slot (v0.9conf precedent). This executes the election left UNKNOWN in Addendum 1; no other countersign term changed.

Chain state: COUNTERSIGNED + ELECTION COMPLETE, NOT FIRED. Calibration driver `stage1.5-fusedv10-calibration-sweep.js` (40065 chars) built from frozen components and parse-checked constructed-only (NOT run, NOT scored). Seeds 10001-10040 unscored. NEXT: separate explicit owner fire order -> run x2 bit-identical -> ledger `stage1.5-fusedv10-calibration.json` + closeout.
