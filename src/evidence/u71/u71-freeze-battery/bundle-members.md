# Archival bundle: src/evidence/u71/u71-freeze-battery
# Condensed 2026-12-01: member files merged VERBATIM (byte-exact) to relieve src file-cap.
# Reconstruction: split on @@@BEGIN/END markers; per-file bytes+sha1 below. No content altered.
# Manifest:
# - dc1-freeze-close.md bytes=317 sha1=1ab7293f88ea487342597cf1d2942f5f8fe54b47
# - dc2-freeze-freeze.md bytes=317 sha1=1ab7293f88ea487342597cf1d2942f5f8fe54b47
# - r1-freeze.md bytes=988 sha1=d52e5359f4b58534b938fa9bfb5af8a8585c7e0c
# - r10-freeze.md bytes=908 sha1=c134cbf0db6edbf629009cccd4deb23fd19fd422
# - r2-freeze.md bytes=546 sha1=30889586494863d74eae50c5b0db92ac297e46a1
# - r3-freeze.md bytes=544 sha1=92db889a88528a01e874bedc4255ae78e571ec66
# - r4-freeze.md bytes=505 sha1=01fb6250ddab389183603b6b5e93d92ab8a12111
# - r5-freeze.md bytes=616 sha1=c7c842137c3bea5c47885c5dd39a5b10de89d8fa
# - r6-freeze.md bytes=506 sha1=8c170b55a4af7284772a9edc8fdaacbb8ac5a8a1
# - r7-freeze.md bytes=455 sha1=ae0b12dafb166339dd47ae59e75c704b3ee6476b
# - r8-freeze.md bytes=462 sha1=ab9652d0af53837a122ab4c27a955d282bb88320
# - r9-freeze.md bytes=941 sha1=02cf76b5366ff88e65ac3d40a164edb7a47e15fc
# - re1-freeze.md bytes=68 sha1=a690c9d2d66df5e6644afd40b6f1643c34fe87df
# - re2-freeze.md bytes=68 sha1=b96bd6e52020345f96e6f36732af7dde9ddb494d
# - re3-freeze.md bytes=68 sha1=3f9e346567e88f0d4a1a5f38981a571543229e80
# - re4-freeze.md bytes=68 sha1=8703798287c4141d140e0189daf4065503dd2cb7
# Count: 16

@@@BEGIN FILE dc1-freeze-close.md bytes=317 sha1=1ab7293f88ea487342597cf1d2942f5f8fe54b47 @@@
# Freeze confirm (2026-11-28, v1.0)

- dc1: barrage 10/10 STANDS filed (r1..r10) + results doc; no patch (0 ACCEPT). Re-close 4/4 STANDS/NONE filed (re1..re4). No version churn.
- dc2: freeze v1.0 CLOSED STANDS. Next: owner countersign exact v1.0 → execute freeze (F0a–F0d + u71-freeze.json), then U71-1 battery.
@@@END FILE dc1-freeze-close.md @@@

@@@BEGIN FILE dc2-freeze-freeze.md bytes=317 sha1=1ab7293f88ea487342597cf1d2942f5f8fe54b47 @@@
# Freeze confirm (2026-11-28, v1.0)

- dc1: barrage 10/10 STANDS filed (r1..r10) + results doc; no patch (0 ACCEPT). Re-close 4/4 STANDS/NONE filed (re1..re4). No version churn.
- dc2: freeze v1.0 CLOSED STANDS. Next: owner countersign exact v1.0 → execute freeze (F0a–F0d + u71-freeze.json), then U71-1 battery.
@@@END FILE dc2-freeze-freeze.md @@@

@@@BEGIN FILE r1-freeze.md bytes=988 sha1=d52e5359f4b58534b938fa9bfb5af8a8585c7e0c @@@
# Freeze battery r1 (fresh, 2026-11-28, sealed brief, <=150w)

1. VERDICT: STANDS. 

The proposal establishes a rigid, non-parametric lock on performance metrics derived from the U71-0 oracle. By grounding the bars in a combination of oracle headroom (e.g., ctxAcc 0.85 vs 0.9445) and U70 precedents (F14/G1), the framework prevents "goalpost shifting" during the U71-1 arms. The F0-HALT gate effectively decouples the freeze from training, ensuring the environment is immutable before compute begins.

2. FALSIFIER: **The "Oracle-Shift" Divergence.** 
If the canonical single-draw dwell-25 generation for the held-out set (s+20) yields a baseline `ctxAcc` significantly lower than the training-oracle `ctxAcc` (specifically a gap >0.05), the frozen bars become "unpowered." In this scenario, the probe/gap requirements (0.70/0.05) may become mathematically impossible to achieve relative to the new distribution, rendering the frozen bars a "death sentence" regardless of model quality.
@@@END FILE r1-freeze.md @@@

@@@BEGIN FILE r10-freeze.md bytes=908 sha1=c134cbf0db6edbf629009cccd4deb23fd19fd422 @@@
# Freeze battery r10 (fresh, 2026-11-28, sealed brief, <=150w)

1. **Verdict**: STANDS. The proposal logically bridges the U71-0 oracle results to U71-1 operational bars using established U70 precedents. It maintains strict decoupling between the freeze (configuration) and subsequent execution (training), ensuring no "goalpost moving" occurs via a hard-coded `u71-freeze.json` and a binary HALT gate.

2. **Hardest Falsifier**: A **Distribution Shift Paradox** where the `held` mapping (s+20) exhibits a $\text{ctxAcc}$ degradation $> 0.05$ compared to the `train` oracle, but the neural probe remains $\ge 0.70$. If the $\text{ctxAcc}$ floor collapses while the probe stays high, the frozen bars become "unpowered" (meaningless), as the probe would be measuring noise or a degenerate shortcut rather than actual task-competence, rendering the freeze a "paper victory" without functional interpretability.
@@@END FILE r10-freeze.md @@@

@@@BEGIN FILE r2-freeze.md bytes=546 sha1=30889586494863d74eae50c5b0db92ac297e46a1 @@@
# Freeze battery r2 (fresh, 2026-11-28, sealed brief, <=150w)

1. Verdict: STANDS.

2. Falsifier: A discovered correlation between the "detached probe" (which lacks an oracle baseline) and the "ctxAcc" (which has one) that reveals the probe bar ($\ge 0.70$) is actually a trivial subset of the ctxAcc requirement. If the probe is not independent of the oracle-grounded ctxAcc, the "power" of $N=20$ is illusory because the probe fails to provide a distinct signal for failure, rendering the frozen bars unpowered for actual model discrimination.
@@@END FILE r2-freeze.md @@@

@@@BEGIN FILE r3-freeze.md bytes=544 sha1=92db889a88528a01e874bedc4255ae78e571ec66 @@@
# Freeze battery r3 (fresh, 2026-11-28, sealed brief, <=150w)

1. Verdict: STANDS.

2. Hardest Falsifier: A "Distribution-Shift" event where the held-out oracle context accuracy ($\text{ctxAcc}$) drops below $0.8945$ (oracle $0.9445 - 0.05$ shift). Because the bars are absolute (fixed $\text{ctxAcc} \ge 0.85$), a significant shift in the ground-truth difficulty of the held-out set would render a "PASS" verdict statistically meaningless, as the neural arm could potentially fail to generalize while still clearing the lenient, frozen floor.
@@@END FILE r3-freeze.md @@@

@@@BEGIN FILE r4-freeze.md bytes=505 sha1=01fb6250ddab389183603b6b5e93d92ab8a12111 @@@
# Freeze battery r4 (fresh, 2026-11-28, sealed brief, <=150w)

1. VERDICT: STANDS.

2. FALSIFIER: A distribution shift in the held-out set (s+20) where the actual oracle-ctx gap exceeds the $\pm 0.05$ ceiling-shift qualifier. If the held-out oracle performance drops significantly below the training oracle (0.9445), the frozen bars (specifically `ctxAcc >= 0.85`) become unpowered/uninterpretable as they fail to distinguish between a model's inability to generalize and a fundamentally harder test set.
@@@END FILE r4-freeze.md @@@

@@@BEGIN FILE r5-freeze.md bytes=616 sha1=c7c842137c3bea5c47885c5dd39a5b10de89d8fa @@@
# Freeze battery r5 (fresh, 2026-11-28, sealed brief, <=150w)

1. Verdict: STANDS.

2. Falsifier: A distribution shift between the U71-0 oracle and the U71-1 training set where $|held\text{-}oracle\text{-}ctx - train\text{-}oracle\text{-}ctx| \le 0.05$ but the actual $\text{ctxAcc}$ variance across the $N=20$ seeds exceeds the $\pm 0.09$ CI width. If the frozen $\text{ctxAcc} \ge 0.85$ bar is met only via a few high-performing seeds while the median remains below the threshold, the "power" of $N=20$ becomes uninterpretable, rendering the verdict a result of seed-lottery rather than stable neural performance.
@@@END FILE r5-freeze.md @@@

@@@BEGIN FILE r6-freeze.md bytes=506 sha1=8c170b55a4af7284772a9edc8fdaacbb8ac5a8a1 @@@
# Freeze battery r6 (fresh, 2026-11-28, sealed brief, <=150w)

1. Verdict: STANDS.

2. Falsifier: A distribution shift between the U71-0 oracle pool and the U71-1 held-out mapping (s+20) that exceeds the 0.05 ceiling-shift qualifier. If the held-out oracle `ctxAcc` drops significantly below the training oracle, the frozen bars (specifically `ctxAcc >= 0.85` and `probe >= 0.70`) become unpowered, effectively turning a "pass" into a fluke of seed selection rather than a reflection of neural capability.
@@@END FILE r6-freeze.md @@@

@@@BEGIN FILE r7-freeze.md bytes=455 sha1=ae0b12dafb166339dd47ae59e75c704b3ee6476b @@@
# Freeze battery r7 (fresh, 2026-11-28, sealed brief, <=150w)

1. VERDICT: STANDS.

2. FALSIFIER: A distribution shift in the held-out mapping (s+20) where the actual oracle-ctx drops below 0.80. Since the freeze locks the bars at $\ge 0.85$ based on the training oracle, a significant shift in the held-out set would render the bars mathematically impossible to meet, making the "PASS" verdict unpowered/uninterpretable regardless of neural performance.
@@@END FILE r7-freeze.md @@@

@@@BEGIN FILE r8-freeze.md bytes=462 sha1=ab9652d0af53837a122ab4c27a955d282bb88320 @@@
# Freeze battery r8 (fresh, 2026-11-28, sealed brief, <=150w)

1. VERDICT: STANDS.

2. FALSIFIER: A distribution shift in the held-out set (s+20) where the actual `held-oracle-ctx` drops below 0.80. Because the bars are absolute (ctxAcc >=0.85) rather than relative to the oracle's performance on that specific seed-set, the frozen bars would become an impossible standard, rendering the neural arms "unpowered" (guaranteed failure) regardless of model quality.
@@@END FILE r8-freeze.md @@@

@@@BEGIN FILE r9-freeze.md bytes=941 sha1=02cf76b5366ff88e65ac3d40a164edb7a47e15fc @@@
# Freeze battery r9 (fresh, 2026-11-28, sealed brief, <=150w)

1. VERDICT: STANDS. 

The proposal successfully locks the U71-0 oracle metrics as the ground-truth baseline and anchors the U71-1 bars to either those specific values (headroom) or established U70 precedents (F14/G1). The F0-HALT gates ensure the freeze is an administrative lock rather than a computational act, preventing "goalpost shifting" during the N/M/F arm executions.

2. HARDEST FALSIFIER: A "Distributional Drift" event where the held-out mapping (s+20) exhibits a $\Delta > 0.05$ shift in `ctxAcc` relative to the train-oracle. 

If the held-out set is significantly harder than the train set, the frozen bars (specifically `ctxAcc >= 0.85`) become "unpowered" (impossible to hit) or "uninterpretable" (a failure to meet the bar would indicate a dataset shift rather than a failure of the model's neural capacity), rendering the fixed threshold scientifically void.
@@@END FILE r9-freeze.md @@@

@@@BEGIN FILE re1-freeze.md bytes=68 sha1=a690c9d2d66df5e6644afd40b6f1643c34fe87df @@@
# Freeze re-close re1 (fresh, 2026-11-28, v1.0)

1. STANDS

2. NONE
@@@END FILE re1-freeze.md @@@

@@@BEGIN FILE re2-freeze.md bytes=68 sha1=b96bd6e52020345f96e6f36732af7dde9ddb494d @@@
# Freeze re-close re2 (fresh, 2026-11-28, v1.0)

1. STANDS

2. NONE
@@@END FILE re2-freeze.md @@@

@@@BEGIN FILE re3-freeze.md bytes=68 sha1=3f9e346567e88f0d4a1a5f38981a571543229e80 @@@
# Freeze re-close re3 (fresh, 2026-11-28, v1.0)

1. STANDS

2. NONE
@@@END FILE re3-freeze.md @@@

@@@BEGIN FILE re4-freeze.md bytes=68 sha1=8703798287c4141d140e0189daf4065503dd2cb7 @@@
# Freeze re-close re4 (fresh, 2026-11-28, v1.0)

1. STANDS

2. NONE
@@@END FILE re4-freeze.md @@@
