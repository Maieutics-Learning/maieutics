# Stage 1.5 v0.3 closeout — VALIDITY FAIL (rig) (2026-12-17)

**Verdict: H1 VALIDITY FAIL (claim void). H2 VOID (E1 rig fail; report-only, no H2 verdict).** Stage 1 PASS (v4.0) is unchanged. No Stage 2 license. Bars do not move.

## Fire record

- Countersigned exact version: `stage1.5-mini-prereg-v0.3-DRAFT.md` (`stage1.5-v03-countersign.md`, owner verbatim "countersigned").
- §7 election executed (Gemini COMPLETE, Groq COMPLETE, OpenRouter WAIVED-unreachable; `stage1.5-v03-battery-adjudication.md`).
- Formal battery Leg1+Leg3 on v0.3: 0 spec changes (`stage1.5-v03-formal-battery-adjudication.md`).
- Driver: `stage1.5-driver-v0.3.js` (23364 chars). Parse-check: AsyncFunction constructed only (parseOk:true, body NOT executed).
- Owner fire order, verbatim (chat, 2026-12-17): "go ahead and parse check and then run".
- Two runs bit-identical: canonical hash `c308fda1`, ledger 31358 bytes, wrapper walls 1077ms / 1084ms. Ledger: `stage1.5-wave1-v03.json` (full per-seed traces filed inside).

Pre-gate checks: historical identity 120/120 trace hashes vs `stage1-wave1-v4.json`; coverage means nav 0.820833 / nb 0.609375 / rand 0.479167 exact; twin G′ verified (0 failures, incl. nav H2 access path); builder-input audit asserts passed by construction (evidence-only builder).

## H1 result (primary graph, seeds 7–26)

| Arm | Frontier accuracy mean | Agent ARI mean | Degenerate seeds |
|---|---|---|---|
| nav+builder | 0.9038260544798498 | 0.845125712188036 | 0 |
| nb+builder | 0.8646553775968753 | 0.7345342744590322 | 0 |
| rand+builder | 0.8445283229792248 | 0.6697507502914729 | 0 |

Paired gates (exact one-sided sign-flip, all 2^20):
- H1 nav>nb: wins **14/20**, p=**0.039806365966796875** — gate (p<.01 AND ≥16/20) **FAIL**.
- Rig nb>rand: wins **10/20**, p=**0.20759868621826172** — gate **FAIL** ⇒ **VALIDITY FAIL** per prereg §5/§1: the H1 claim is void regardless of the nav>nb numbers. (Absolute means are ordered nav>nb>rand, but paired seed diffs are far too inconsistent for the frozen bars; no bar moves.)

Validity donor control (999 reps/arm, §5 E3 bands): PASS all arms — nav 0.5738379614058087 ∈ [0.5695735936973664, 0.5878456133201116]; nb 0.571977450334339 ∈ [0.5639607340834114, 0.5760448995441296]; rand 0.564993894821149 ∈ [0.5539646399722877, 0.5692006346753661].

Second graph (report-only, adjHash `473828c6`): E1 accuracy means nav 0.9443849347886978 / nb 0.9094835683834797 / rand 0.855612449988817; ARI means 0.9081123362318682 / 0.8395154524572431 / 0.7285281152280307. Never pooled, cannot rescue.

## H2 report-only diagnostics (NO verdict — rig voided the trial)

Nav eligible seeds 13/20: [7,8,9,10,12,14,16,18,19,20,21,23,25]. Targeted diffs would give wins 10, exact perm p=0.0009765625 (win bar would be ≥11 at n_e=13). Unaffected mean loss 0.026970899470899472 vs margin 0.004838709677419351 (loss signs: positive 3, zero 16, negative 1; empty-unaffected seeds: none; largest loss seed 12, 0.5 on 60 unaffected pairs). Access moves on eligible seeds: 0–5, mean 2.3846153846153846. These numbers are filed report-only per §5 E2/A6 and carry no H2 PASS/FAIL.

## What this means

The relocated D2 builder predicts frontier relationships with high absolute accuracy from every explorer's evidence (0.845–0.904), and controls/identity/twin all passed — but the *formation claim* (better exploration ⇒ better internal model by the frozen paired bars) was not demonstrated, and the rig failure voids it as predeclared. Any follow-up (different builder, policy, or bars) needs a new prereg + countersign + battery + separate fire order. Nothing here licenses Stage 2 drafting beyond what the prereg's failure branch already states (a FAIL licenses nothing).
