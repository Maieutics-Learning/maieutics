# Fresh-eyes review: neorl

1. **CLAIMS**
*   Reasoning can be modeled as purposive navigation within a multi-dimensional Euclidean conceptual space.
*   Standard Deep RL struggles with sample efficiency and compositionality in high-dimensional navigation.
*   The neoRL architecture—utilizing Orthogonal Value Functions (OVF) and NRES-oriented representations—decouples latent learning from behavioral performance.
*   Navigation proficiency increases (both in speed of learning and final reward) when multiple NRES modalities are combined, rather than suffering from the "curse of dimensionality."

2. **FINDINGS**
*   **High:** Multi-modal neoRL agents reached final proficiency in 15 minutes, compared to over 160 minutes for mono-modal (PC) agents.
*   **Medium:** There is no loss in sample efficiency when switching from place cell (PC) to object vector cell (OVC) modalities.
*   **Low:** Multi-resolution neoRL agents outperform mono-resolution agents across all tested modalities.

3. **VERDICT: ACCEPT**
The results justify porting the neoRL loop to conceptual navigation because the architecture demonstrates a rare positive scaling effect where additional modalities accelerate rather than hinder convergence.

***

**Worth-it + Policy Analysis**
*   **Transferable Mechanism:** The **Orthogonal Value Function (OVF)**. This allows the system to map rewards to specific NRES cells independently, enabling the agent to learn "latent" maps of a conceptual space without needing an immediate behavioral policy to act upon them.
*   **Non-Transferable Assumption:** **Fixed-Coordinate Euclideanism**. The source assumes conceptual space is a stable Euclidean plane (or hyper-plane) with consistent "betweenness." In actual abstract reasoning, conceptual spaces are often non-Euclidean (hyperbolic) or dynamic, meaning a simple Cartesian OVF may require a non-linear projection layer to remain valid.
*   **Proposed Policy/Gate:** **Modality-Gated Integration**. Instead of a simple weighted sum of OVFs, implement a "Context Gate" that activates specific NRES modalities based on the current conceptual domain, preventing interference between unrelated high-dimensional conceptual maps.