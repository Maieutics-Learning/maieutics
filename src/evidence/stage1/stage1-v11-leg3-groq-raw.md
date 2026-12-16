# Stage 1 v1.1 review — Leg 3 raw (groq gpt-oss-20b, alternative-explanation, artifact-only, 2026-12-14)

VERDICT: PARTIAL

1. **Rival mechanism** – "degree‑biased frontier exploration": the greedy least‑visited‑neighbor rule simply exploits local degree and visited‑count bias, not a global map.

2. **Killer test (minimal addition)** – add a bar that runs nav vs nb on a 48‑node 4‑regular graph with no planted clusters (e.g., a cycle or random regular graph). Compute T* from the random‑walk cover time on this graph. On such a graph the greedy rule is equivalent to random walk, so nav cannot beat nb.

3. **Bars‑coverage** – b1–b4, rig‑void, twin‑void all compare nav vs nb vs rand on the planted‑cluster graph only; they do not test the degree‑bias rival. Thus they do not kill it.

4. **Other holes** – Calibration‑probe hole: T* is tuned to the random‑walk cover time of the same graph, potentially biasing the horizon. Twin/label‑leak: none (driver uses only local visited counts and seeded RNG over neighbor sets).
