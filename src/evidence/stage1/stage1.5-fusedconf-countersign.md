# Stage 1.5 fused-builder v1.0-confirmatory — countersign document (PENDING OWNER COUNTERSIGN) (2026-12-20)

Prepared unsigned by the agent after the battery (owner order 2026-12-20: "battery ? countersign"). Countersign happens only with the owner's explicit word, on the exact artifact below. No waiver is inferred anywhere in this document.

**Artifact countersigned:** `stage1.5-fusedv10-confirmatory-prereg-DRAFT.md` (4753 chars) — candidate **wfA + BVOTE** frozen verbatim from calibration PASS (hash `26332a95`); H1 wfA-BVOTE > nb-BVOTE ≥16/20 AND exact paired permutation p<.01; Rig R1 nb-BVOTE real > permuted ≥16/20 AND p<.01; donor validity: each arm's mean-of-20 E3 control (999 reps) inside its frozen predictive band — wfA [0.5695008804488005, 0.5875819710553238], nb [0.5604903386966437, 0.5788293633886704], rand [0.5378379884698405, 0.5659432370461368] — outside ⇒ VALIDITY FAIL, claim void; fresh seeds **11001–11020**; H2 report-only. Claim label as frozen in the draft (configuration claim; no vote-vs-B13 component assertion).

**Battery record:** `stage1.5-fusedconf-battery-adjudication.md` — Leg1 faithful-truncated 0 discrepancies; Leg3 REJECT/6 + Groq PARTIAL/6 adjudicated, 0 spec changes, 1 driver-checklist item (independent permutation-p recomputation at driver audit); raws saved verbatim first (`stage1.5-fusedconf-battery-*-raw.json`).

**Pool-leg election (owner to state at countersign — no inference):**

- Groq rival leg: **COMPLETE** (`openai/gpt-oss-20b`, ok:true, wallMs 5676.74).
- Gemini audit (defined Leg2): unreachable-usable after 2 documented attempts (timeout>60000ms; high-demand). Owner election: WAIVE (precedent) or RETRY later.
- OpenRouter red-team (defined Leg4): unreachable-usable after 2 documented attempts (no-text finish=length; http-404). Other-provider slot satisfied by completed Groq leg. Owner election: WAIVE or RETRY later.
- Hugging Face (additional, not defined): unreachable (not-enabled; 402). No election needed unless owner wants it defined.

**What countersign authorises (and nothing more):** building the confirmatory driver from the frozen components, parse-checking it constructed-only (NOT run), and — only after that parse pass — confirmatory firing requires a **separate explicit fire order**. Countersign alone fires nothing; seeds 11001–11020 stay unscored until the fire order. Any textual patch after countersign = new version + fresh battery + fresh countersign.

**Owner countersign word:** (pending) — e.g. "countersigned" plus the pool-leg election (waive Gemini/OpenRouter/HF, or retry).


## Addendum 2026-12-20 — COUNTERSIGNED by owner

Owner countersign word (verbatim, chat 2026-12-20): "countersigned". The artifact above (`stage1.5-fusedv10-confirmatory-prereg-DRAFT.md`, 4753 chars) is thereby countersigned exactly as written: candidate wfA + BVOTE frozen verbatim from calibration PASS `26332a95`; H1 >=16/20 AND exact paired permutation p<.01; Rig R1 >=16/20 AND p<.01; donor bands wfA[.5695008804488005,.5875819710553238] nb[.5604903386966437,.5788293633886704] rand[.5378379884698405,.5659432370461368] (outside on any arm = VALIDITY FAIL); seeds 11001-11020; H2 report-only. Battery-complete state at countersign: `stage1.5-fusedconf-battery-adjudication.md` (Leg1 faithful 0 discrepancies; Leg3 REJECT/6 + Groq PARTIAL/6 adjudicated, 0 spec changes, 1 driver-checklist item: independent permutation-p recomputation at driver audit).

Pool-leg election: **NOT STATED = UNKNOWN** (owner stated only the countersign word; no waiver inferred). Groq COMPLETE on record. Gemini (timeout; high-demand), OpenRouter (finish=length; 404), HF (not-enabled; 402) unreachable-usable pending owner election: WAIVE (precedent) or RETRY later.

Chain state: COUNTERSIGNED, NOT FIRED. Driver step paused pending the election word only. Countersign authorises driver build + parse-check constructed-only (incl. the permutation-p checklist item); confirmatory firing requires a separate explicit fire order. Seeds 11001-11020 unscored. Any textual patch from here = new version + fresh battery + fresh countersign.


## Addendum 2026-12-20 (2) — Owner-ordered retry executed; election WAIVED

Owner order (verbatim, chat 2026-12-20): "try it once more and then waive". One further attempt per unreachable leg on the confirmatory artifact, raws saved verbatim first:

- Gemini attempt 3 (`gemini-flash-latest`, maxTokens 3000): ok:false, "timeout>60000ms", wallMs 60008.97 (`stage1.5-fusedconf-battery-gemini-retry2-raw.json`, hash 1a902620).
- OpenRouter attempt 3 (`liquid/lfm-3-1.7b:free`, maxTokens 4000): ok:false, "no-text finish=length", wallMs 18016.41 (`stage1.5-fusedconf-battery-openrouter-retry2-raw.json`, hash 4bb8f9d4).
- Hugging Face attempt 3 (`ibm-granite/granite-4.2-3b`, maxTokens 2000): ok:false, not-enabled, wallMs 541.74 (`stage1.5-fusedconf-battery-huggingface-retry2-raw.json`, hash 23f8c48).

Election EXECUTED per owner order: Gemini / OpenRouter / Hugging Face **WAIVED** as unreachable-usable after all documented attempts (3 Gemini, 3 OpenRouter, 3 HF). Groq leg COMPLETE on record satisfies the other-provider slot (precedent). This executes the election left UNKNOWN in Addendum 1; no other countersign term changed.

Chain state: COUNTERSIGNED + ELECTION COMPLETE, NOT FIRED. Confirmatory driver `stage1.5-driver-fusedconf.js` (54377 chars) built from frozen components (incl. battery checklist item: permutation p independently recomputed by split-half enumeration and asserted equal) and parse-checked constructed-only (NOT run, NOT scored). Seeds 11001-11020 unscored. NEXT: separate explicit owner fire order -> run x2 bit-identical -> ledger `stage1.5-wave1-fusedconf.json` + closeout.
