# Gemini review: neorl (ms=16012)

### 1. FAITHFUL SUMMARY

* **Core Premise:** The paper proposes combining Edward Tolman’s latent learning theory and Peter Gärdenfors’s *conceptual spaces* with an NRES-oriented reinforcement learning ("neoRL") architecture to perform autonomous, goal-driven navigation in multi-dimensional Euclidean conceptual spaces.
* **Separation of Learning and Behavior:** Distinct from standard deep RL, neoRL separates offline/online latent representation building from behavior execution. Sub-agents learn Orthogonal Value Functions (OVFs) off-policy for each cell of an NRES representation, harvesting specific behaviors on-demand via a weighted sum over OVFs based on goal/reward desires.
* **State Space Representation:** Environmental and state features are converted into spatial mappings mimicking biological neural structures (Place Cells for absolute coordinates, Object Vector Cells for relative vectors, Head-Direction Cells, etc.). Non-overlapping "one-hot" discrete spatial grids at multiple prime-number resolutions ($N2$ through $N13$) are used to cover the space.
* **Claims on Generality and Compositionality:** The author tests neoRL against Leslie Kaelbling’s challenges for efficient robotics learning: *generality* (navigating via different sensorimotor/modal reference frames) and *compositionality* (scaling up across multiple concurrent NRES modalities without combinatorial explosion).
* **Experimental Setup:** Experiments are conducted in a 2D continuous *WaterWorld* simulation where an agent accelerates toward desirable objects ($\mathbb{R}=+1$) and avoids bad ones ($\mathbb{R}=-1$).
* **Empirical Evidence:**
  1. *Generality:* The neoRL agent achieved similar real-time efficiency navigating purely via Place Cell (PC) coordinates as it did via relative Object Vector Cell (OVC) coordinates.
  2. *Compositionality & Scaling:* When provided with both PC and OVC modalities concurrently (doubling total state elements), the multi-modal agent reached a dramatically higher final proficiency ($0.55\text{ }\mathbb{R}/s$ vs $0.29\text{ }\mathbb{R}/s$) in a fraction of the time ($15$ minutes vs $160+$ minutes), contradicting standard deep RL performance degradation under higher state dimensions.

---

### 2. HARDEST HOLE

**The "Conceptual Space Navigation" claim is entirely theoretical and untested; the actual mechanism evaluated is low-dimensional, handcrafted 2D spatial coordinate tracking.**

While the text frames neoRL as a solution for navigating high-dimensional abstract concept spaces ("*navigating conceptual space as an analogy of thought could explain generalization...*", Section 1 & Section 4), the actual implementation relies strictly on pre-computed 2D spatial vectors in a toy physical simulation:
> *"The PLE version of WaterWorld reports the Cartesian coordinates of the agent and elements of interest... One can also compute a simple object vector cell (OVC) interpretation by vector subtraction..."* (Section 3)

The paper does not provide a mechanism for constructing, mapping, or structuring non-spatial concepts into Euclidean manifolds. Furthermore, the state coding relies on manual "one-hot grid tile sets" ($N2$ to $N13$), which suffers from catastrophic grid-curse scaling if extended to true high-dimensional conceptual spaces (e.g., $N^{10+}$ tiles in a 10D conceptual property space), directly contradicting the paper's claim of overcoming exponential scaling.

---

### 3. BORROW VS REJECT

* **BORROW:** The concept of decoupled off-policy Orthogonal Value Functions (OVFs) calculated over modular, multi-resolution spatial grids to allow real-time multi-goal sensorimotor composition without retraining.
* **REJECT:** The paper's hand-crafted, one-hot spatial grid encoding scheme and its unvalidated jump from simple 2D spatial vector subtraction to abstract conceptual reasoning.

---

### 4. VERDICT: PARTIAL

**PARTIAL** as a Monty supplement: While its multi-resolution, off-policy value function framework offers useful algorithmic mechanisms for parallel sensory-hypothesis integration in spatial loops, it fails to demonstrate any concrete mapping or scalability mechanisms for non-spatial, abstract concept spaces.