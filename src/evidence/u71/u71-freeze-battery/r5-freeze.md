# Freeze battery r5 (fresh, 2026-11-28, sealed brief, <=150w)

1. Verdict: STANDS.

2. Falsifier: A distribution shift between the U71-0 oracle and the U71-1 training set where $|held\text{-}oracle\text{-}ctx - train\text{-}oracle\text{-}ctx| \le 0.05$ but the actual $\text{ctxAcc}$ variance across the $N=20$ seeds exceeds the $\pm 0.09$ CI width. If the frozen $\text{ctxAcc} \ge 0.85$ bar is met only via a few high-performing seeds while the median remains below the threshold, the "power" of $N=20$ becomes uninterpretable, rendering the verdict a result of seed-lottery rather than stable neural performance.
