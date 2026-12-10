# Gemini secondary-model review 01 — S-install gate-curve close-out (2026-12-10)
Model: gemini-3.6-flash (pool lane, thinking off). Metering TRUE: prompt 3423 tok, completion 1074 tok, 21304ms wall (~50 tok/s). Key: user vault key. Status: reviewer labor, zero Kaggle spend, no claims above tier earned.
Brief scope (my fault if thin): gameplan s8 (~3.5KB) + INDEX sinstall rows + sinstall-diagnosis excerpt (~2.5KB). W13 notes NOT in brief.
## Response (verbatim)
### 1. Grade: Honest Verdict
**Grade: 9/10 (Honest)**. The verdict ("V2-FIXED per v2 criterion, VOID per inherited $R \ge 10$ bar") is structurally honest and strictly respects your filed preregistered criteria. You avoided the temptation to claim victory when $S$ finally installed ($12/12$ roster+dots), acknowledging that fixing the detector destroyed the baseline calibration ($R$ fell from $11\text{--}12/12$ down to $6/12$ at gate $0.05$).

It is not an over-read; it is a proper autopsy. You diagnosed a structural floor defect (consecutive delta gate $\ge 100 \cdot B_0$ vs smooth slope $\le 36$), proved original $S$-installs were pure $\%256$ wrap artifacts (dots matched wraps exactly), lowered the threshold ($0.10 \to 0.05$), and demonstrated that while smooth sine signals now register ($U_{\text{matched}}$ min dots $198$ at $0.05$), the signal-to-noise ratio degraded baseline separation ($R$ baseline collapses). Declaring the curve "DONE" and VOIDing under inherited bars prevents endless hyperparameter tuning.

---

### 2. Sharpest Single Risk $g05i$ Read Is Wrong
**The detector is now registering noise-floor texture as signal (Over-sensitivity artifact).**

At gate $0.05$, the threshold for raw consecutive jumps drops to $\sim 6\text{--}7$ bytes. While this allows smooth sines ($U_{\text{matched}}$) to register 198 dots, the evidence shows $R$ retention *degraded* (dropping from $11\text{--}12/12 \to 7/12 \to 6/12$). If lowering the gate increases dots on $U$ but *destroys* the pipeline's ability to maintain $R \ge 10$ roster holds, the detector hasn't been "fixed" to read smooth signals—it has simply been turned into an indiscriminate event-trigger that floods Monty's STM with noise events, destabilizing LTM retention across non-sine inputs. The risk is that $U$'s $12/12$ installation is an artifact of high-density STM clutter rather than structured feature learning.

---

### 3. Mid-gate 0.25 Probe: Worth It?
**Verdict: NOT WORTH IT.**

The pipeline already failed T1-T4 structural requirements ($T1$ dead/void; $T3/T3\text{v2}$ fail; $T4\text{--}\text{final}$ MIDDLE with variation $H=0.353$ FAIL, proving no temporal planning). Your explicit policy states: *"No T1–T4 spend (T1-fail stops the pipeline per §5)."* Spending compute on a $0.25$ gate is pure hyperparameter hunting on a dead temporal architecture.

**If forced to run, the single design hole to avoid:**
* **Evaluating $S/U$ in isolation without a fixed $R$-retention constraint.** The $0.25$ probe will likely yield an intermediate dot count, but testing it without hard-failing the moment $R$ drops below $10/12$ will waste cycles. The gate cannot be tuned against $S/U$ installation alone; it must be joint-optimized against $R$-retention and $P0/E0$ battery constraints in a single non-severable pass.

---

### 4. One Experiment: What to Run Instead
**Run: W13b Phase Sweep (Already Licensed) — OR — STOP compute completely.**

If mandatory to run one final experiment from the licensed queue: execute **W13b (Phase Sweep).**

* **What it decides:** $W13b$ isolates phase-offset ($\phi \in [0, 0.1, 0.25, 0.4, 0.5]u$) against temporal lump-vs-aliasing labels. The $T4\text{--}\text{final}$ verdict proved the allocator carries *zero* temporal order/history ($C\text{--}\text{shuffled} = +0.0163$ floor-miss; $C\text{--}\text{mimic} = +0.0096$ floor-miss). $W13b$ will decisively establish whether the pipeline's spatial-sensorimotor map has any residual phase-coherence or if it is purely a static frame rater across all operational regimes.
* **Decisive outcome:** If phase-shift invariance fails across $\phi > 0.1$, it conclusively proves the representation layer cannot handle continuous spatial-temporal transformations, closing out the entire sensorimotor representation hypothesis for this model lineage.
## Verification (mine, post-hoc)
- Numbers it leans on check out (%256 wrap proof, R 11-12->7->6/12, T4-final H=0.353, phases [0,0.1,0.25,0.4,0.5]u real per w13b-note).
- Q4 recommendation is STALE through no fault of its own: W13b ALREADY ran and CLOSED (kernel 149543484, 41/41, phase-invariance confirmed). Lesson: briefs to the secondary must include the closed-ledger list.
- Q1/Q2/Q3 stand as genuine external challenges. Q3 (kill mid-gate 0.25) conflicts with the queued proposal and is now a user call.
