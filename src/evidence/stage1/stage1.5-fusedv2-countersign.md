# Stage 1.5 fused-builder v2 (calibration) — countersign document (COUNTERSIGNED 2026-12-21, see Addendum) (2026-12-20)

Prepared unsigned by the agent after the battery (owner sequence: approved as drafted → battery → countersign). Countersign happens only with the owner's explicit word, on the exact artifact below. No waiver is inferred anywhere in this document.

**Artifact countersigned:** `stage1.5-fusedv2-calibration-prereg-DRAFT.md` (6195 chars) — candidate **wfA + BVOTE** frozen (unchanged from v1); calibration seeds **12001–12040**, gate eligible (0 degenerate both contrasts) AND winsNN ≥ 34/40 AND winsRig ≥ 34/40; dedicated band-estimation block **12041–12080** (E3 controls only, no gate contrasts) pooled with calibration controls → 80/arm for confirmatory band freeze (central-95% bootstrap of mean-of-20, 9999 reps, method as v1, constant frozen in confirmatory draft); confirmatory seeds **13001–13020** reserved. Claim label as frozen in the draft (configuration claim; v1 VALIDITY FAIL `1dec78cd` stands; Stage 1/1.5 PASSes untouched).

**Battery record:** `stage1.5-fusedv2-battery-adjudication.md` — Leg1 faithful-truncated 0 discrepancies; Leg3 REJECT/6 + Groq PARTIAL/10 adjudicated, 0 spec changes; raws saved verbatim first (`stage1.5-fusedv2-battery-*-raw.json`).

**Pool-leg election (owner to state at countersign — no inference):**

- Groq rival leg: **COMPLETE** (`openai/gpt-oss-20b`, ok:true, wallMs 3168.44).
- Gemini audit (defined Leg2): unreachable-usable after 2 documented attempts (high-demand ×2). Owner election: WAIVE (precedent) or RETRY later.
- OpenRouter red-team (defined Leg4): unreachable-usable after 2 documented attempts (finish=length; http-404). Other-provider slot satisfied by completed Groq leg. Owner election: WAIVE or RETRY later.
- Hugging Face (additional, not defined): unreachable (not-enabled; 402). No election needed unless owner wants it defined.

**What countersign authorises (and nothing more):** building the v2 calibration+band sweep/driver from the frozen components, parse-checking it constructed-only (NOT run), and — only after that parse pass — calibration firing requires a **separate explicit fire order**. Countersign alone fires nothing; seeds 12001–12080 stay unscored until the fire order. Any textual patch after countersign = new version + fresh battery + fresh countersign.

**Owner countersign word:** (pending) — e.g. "countersigned" plus the pool-leg election (waive Gemini/OpenRouter/HF, or retry).

## Addendum (2026-12-21) — COUNTERSIGNED + ELECTION EXECUTED

Owner verbatim (chat 2026-12-21): **"countersign+waive (gemini used to be the most reliable, what happened? try a different model?)"**

- Countersign: EXECUTED on `stage1.5-fusedv2-calibration-prereg-DRAFT.md` exactly as drafted (6195 chars); battery adjudication stands (0 spec changes).
- Election: **WAIVED** — Gemini audit leg, OpenRouter red-team leg, Hugging Face additional leg. Groq leg COMPLETE satisfies the other-provider slot.
- Gemini different-model retries ordered and executed same turn (raws verbatim first): attempt `gemini-2.5-flash` → ok:false "no longer available to new users… use models/gemini-3.5-flash-lite" (wallMs 1327.78; raw `stage1.5-fusedv2-battery-gemini-retry2-raw.json`, hash aa437e75); attempt `gemini-3.5-flash-lite` → ok:false "Request contains an invalid argument." (wallMs 456.70; raw `stage1.5-fusedv2-battery-gemini-retry3-raw.json`, hash 18c219b). Combined with battery attempts (`gemini-flash-latest` + `gemma-4-26b-a4b-it`, high-demand ×2), Gemini is 0-for-4 on v2. Waiver stands.
- Authorised now: v2 calibration+band sweep built, parse-checked constructed-only (NOT run). Firing still requires a **separate explicit fire order**. Seeds 12001–12080 unscored.

- Post-addendum update (2026-12-21): Gemini retry4 (gemini-3.5-flash-lite + thinkingBudget 1024) COMPLETED ACCEPT/4 all-nonfatal (raw 7e9fc7d4). Gemini leg stands COMPLETE; its waiver is moot. OpenRouter/HF waivers unchanged. Countersign unaffected (0 spec changes).
