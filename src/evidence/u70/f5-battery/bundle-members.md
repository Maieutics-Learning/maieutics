# Archival bundle: src/evidence/u70/f5-battery
# Condensed 2026-12-01: member files merged VERBATIM (byte-exact) to relieve src file-cap.
# Reconstruction: split on @@@BEGIN/END markers; per-file bytes+sha1 below. No content altered.
# Manifest:
# - r1.md bytes=894 sha1=abdbd4345257e8a6c397a2459ddc58414a552fba
# - r10.md bytes=817 sha1=5bf4db372bca15881c855f90777042bcd17da6da
# - r2.md bytes=857 sha1=8e14845cb6416af6d9c00caac37d4babb776e9f8
# - r3.md bytes=957 sha1=dfa7570691e2f3837f141b4cfd5e6e85309ff222
# - r4.md bytes=927 sha1=faba745b1e319c25c724d2e93c8db4fef1e17a18
# - r5.md bytes=888 sha1=2b313ef5cd054bb810f5db270cb0995ae48a1ad3
# - r6.md bytes=836 sha1=1fe8e766bd325a39ffbfed9721f534353db6dbae
# - r7.md bytes=956 sha1=c469989df9dd1852565a16dcbf0746d2c0f52a4f
# - r8.md bytes=907 sha1=e478e7e2362aba6efd7c95dbb36a91a9e12bb0b7
# - r9.md bytes=870 sha1=b50a25a157196990d3c84b8ec037b083ea525223
# - re1.md bytes=464 sha1=80a2da7b0fa531668af02bf15d8b9ffd82c4de0e
# - re2.md bytes=625 sha1=1ba473fb7d2de46680d7c72999b0cfcf0ee03178
# - re3.md bytes=468 sha1=80490fd7ccee643cf0f0e38447c3e6075acc7662
# - re4.md bytes=565 sha1=a69c311441e808de7426f8ef49f39e472e30dd62
# - v12-r1.md bytes=872 sha1=7632065ae029f6afc04f6a657fc6980f7d8a4e15
# - v12-r2.md bytes=997 sha1=86bc2814ad0f1b7bfc856e984a14f077107258c3
# - v12-r3.md bytes=832 sha1=6d51482ffecb9f4b2fc5679c72a26d1c1ab74f8c
# - v12-r4.md bytes=826 sha1=d4e4142a8d1ba8e6687ccb3d812518306dcd5fef
# - v12-r5.md bytes=892 sha1=3b597d7a6acaf9c72cb08d158d823aba2789f0c5
# - v12-r6.md bytes=912 sha1=698c206d29c4c58bd40a9ac64d6894e3f07a9afe
# - v12-r7.md bytes=793 sha1=f8930dbe9b3c2988c4215eeaff4212d1b014ff49
# - v12-r8.md bytes=913 sha1=ddcb7a02085cd7d24c006e93e6799306f6025d92
# Count: 22

@@@BEGIN FILE r1.md bytes=894 sha1=abdbd4345257e8a6c397a2459ddc58414a552fba @@@
# F5 barrage r1 (verbatim)

1. **Comparability Break:** The "paired primary" (per-seed-mean(F5) − F4 filed same-seed) is mathematically invalid. F4 is a single-point estimate per seed; F5 is an average of three distinct initializations. Subtracting a single-point estimate from a mean of three different points introduces an init-variance offset that conflates the "lottery" effect with the "discipline" effect. You cannot isolate the lottery ceiling if the baseline (F4) is merely $k=0$.

2. **Unit-of-Analysis Error:** The primary unit is defined as "per-seed MEAN," but the verdict logic relies on "mean-probe pass." If the bars are absolute (probe $\ge 0.70$), the mean of three seeds is not a representative measure of the model's capability, but a measure of the initialization's stability. This transforms a performance benchmark into a variance test without adjusting the thresholds.
@@@END FILE r1.md @@@

@@@BEGIN FILE r10.md bytes=817 sha1=5bf4db372bca15881c855f90777042bcd17da6da @@@
# F5 barrage r10 (verbatim)

1. **Comparability Break:** The primary unit is the per-seed mean across $k=0..2$, yet the bars (probe $\ge 0.70$, gap $\ge 0.05$) are designed for single-run performance. Averaging across different initializations—specifically including $k=0$ (the F4 baseline)—smears the variance and biases the mean toward the F4 result. If $k=1,2$ are failures, the mean may still "pass" due to the $k=0$ anchor, masking the actual lottery effect.

2. **Verdict-Logic Flaw:** The "F5-FIXED" claim relies on the mean passing the bars. This is mathematically unsound for a lottery test; a "fixed" status should require consistency across $k$, not just a high average driven by one lucky init. You are reporting a "mean-pass" as a system success, which is a disguised sweep of the $k=0$ performance.
@@@END FILE r10.md @@@

@@@BEGIN FILE r2.md bytes=857 sha1=8e14845cb6416af6d9c00caac37d4babb776e9f8 @@@
# F5 barrage r2 (verbatim)

1. **Comparability Break**: The proposal defines the primary unit as the per-seed mean over $k=0..2$. However, the "Paired Primary" is defined as $\text{mean}(F5) - F4$. This is a mathematical mismatch. $F4$ was a single-init run ($k=0$). By averaging $k=0, 1, 2$ in $F5$, you are no longer comparing the same unit of analysis (single init vs. mean of three). If $k=1$ and $k=2$ are significantly worse than $k=0$ (the "lottery" effect), the $\text{mean}(F5)$ will be lower than $F4$ even if the model is stable, creating a false signal of degradation.

2. **Verdict-Logic Leak**: The "Lottery Ceiling" is listed as descriptive, but the "Verdict" section allows a `max-pass + mean-fail` to be filed as `LOTTERY-CEILING`. This converts a descriptive metric into a categorical verdict, violating the "descriptive-only" constraint.
@@@END FILE r2.md @@@

@@@BEGIN FILE r3.md bytes=957 sha1=dfa7570691e2f3837f141b4cfd5e6e85309ff222 @@@
# F5 barrage r3 (verbatim)

1. **Comparability Break**: The proposal fails to account for the "k=0" replication check within the primary unit of analysis. By including k=0 (the F4 baseline) in the per-seed mean (k=0..2), the primary result is mathematically tethered to the previous version. This creates a hidden dependency: the "improvement" or "stability" being measured is diluted by the very baseline it aims to compare against, rendering the $dProbe/dGap$ delta calculations logically circular or artificially dampened.

2. **Unit-of-Analysis Error**: Averaging across restarts (k) before applying the binary Pass/Fail bars ignores the distribution of the lottery. If k=1 and k=2 are catastrophic failures, the "Mean" may still pass due to the k=0 (F4) success, masking a total collapse of the new init-regime. The verdict logic should be based on the *new* inits (k=1,2) only, or the primary unit must be the median of new inits to be interpretable.
@@@END FILE r3.md @@@

@@@BEGIN FILE r4.md bytes=927 sha1=faba745b1e319c25c724d2e93c8db4fef1e17a18 @@@
# F5 barrage r4 (verbatim)

1. **Comparability Break**: The "per-seed MEAN" primary unit is mathematically incompatible with the binary "pass/fail" bars (probe $\ge 0.70$, gap $\ge 0.05$). Because the bars are non-linear thresholds, a mean of three runs cannot be mapped to a binary pass/fail without redefining the bar as a "mean-pass." If the bar is applied to the mean, the sensitivity to the "lottery" (outliers) is dampened, rendering the "Lottery Ceiling" descriptive analysis meaningless as it operates on a different scale than the verdict logic.

2. **Unit-of-Analysis Error**: The proposal claims to isolate the "init lottery" but aggregates via mean across $k=0..2$. Averaging across disparate initializations collapses the very variance the experiment intends to measure, transforming a "lottery" study into a noisy replication of F4. You cannot claim to quantify headroom via MAX while basing the verdict on MEAN.
@@@END FILE r4.md @@@

@@@BEGIN FILE r5.md bytes=888 sha1=2b313ef5cd054bb810f5db270cb0995ae48a1ad3 @@@
# F5 barrage r5 (verbatim)

1. **Comparability Break**: The proposal uses a "per-seed MEAN" as the primary unit for verdict logic. Because the F4 baseline was a single-point estimate per seed, averaging across $k$ in F5 smooths the variance. This creates a mathematical mismatch: you are comparing a smoothed distribution (F5) against a raw distribution (F4). Any resulting $\Delta$ (dProbe/dGap) measures the effect of *averaging*, not the effect of *initialization*.

2. **Verdict-Logic Flaw**: The "F5-FIXED" claim depends on the mean passing the bar. If the lottery ceiling (MAX) is high but the mean is low, the "LOTTERY-CEILING" descriptive label is insufficient; the failure of the mean to hit the bar—despite a successful $k$—effectively proves that the current discipline is too unstable for a "FIXED" claim, rendering the mean-based verdict a deceptive metric of stability.
@@@END FILE r5.md @@@

@@@BEGIN FILE r6.md bytes=836 sha1=1fe8e766bd325a39ffbfed9721f534353db6dbae @@@
# F5 barrage r6 (verbatim)

1. **Comparability Break**: The "Paired primary" compares $mean(F5)$ against $F4$ filed same-seed. Since $F4$ was $k=0$ only, and $F5$ is the mean of $k \in \{0, 1, 2\}$, the delta $\Delta = mean(k_{0,1,2}) - k_0$ is mathematically equivalent to $\frac{1}{3}(k_1 + k_2 - 2k_0)$. This is not a measure of "lottery noise" but a specific bias toward the average of the new inits. 

2. **Unit-of-Analysis Error**: The verdict is gated on the per-seed mean, but the "Lottery ceiling" is descriptive. If $max(k) > mean(k)$, you have a "hidden" success. By reporting the mean as the primary, you are effectively averaging a "hit" (the lottery win) with two "misses" (random inits), potentially dragging a successful seed-path below the bar. You are measuring the *average* of a lottery, which is conceptually void.
@@@END FILE r6.md @@@

@@@BEGIN FILE r7.md bytes=956 sha1=c469989df9dd1852565a16dcbf0746d2c0f52a4f @@@
# F5 barrage r7 (verbatim)

1. **Unit-of-Analysis Error**: The primary metric is defined as a per-seed mean over $k$ (20 units), but the verdict logic applies binary bars (probe $\ge 0.70$ AND gap $\ge 0.05$) to these means. This is a category error. The F4 bars were calibrated for single-run performance; averaging across different initializations ($\text{mean}_k$) washes out the very "lottery" variance the test intends to quantify, likely resulting in a "PERSISTS" verdict even if the lottery ceiling is high, rendering the "FIXED" claim statistically improbable but the "PARTIAL" claim uninterpretable.

2. **Comparability Break**: Comparing $\text{mean}(F5)$ to $F4$ (single run) introduces a fundamental variance mismatch. You are comparing a sample mean (lower variance) to a single-point estimate (higher variance). Any $\Delta$ measured is confounded by the reduction in variance from $k=1$ to $k=3$, not necessarily a change in model behavior.
@@@END FILE r7.md @@@

@@@BEGIN FILE r8.md bytes=907 sha1=e478e7e2362aba6efd7c95dbb36a91a9e12bb0b7 @@@
# F5 barrage r8 (verbatim)

1. **Comparability Break**: The use of a "per-seed MEAN" as the primary unit of analysis destroys the validity of the F4-style paired shuffle. Since the F4 baseline consists of single-init runs, averaging $k=0..2$ introduces a variance-reduction effect (central limit theorem) that artificially stabilizes the mean. This makes the F5 primary statistically incomparable to the F4 baseline; you are comparing a high-variance single point to a low-variance average of three, masking the very "lottery" noise you intend to quantify.

2. **Verdict-Logic Flaw**: The "F5-FIXED" gate relies on `mean-probe pass AND mean-gap pass`. Because the mean is dampened by the $k$ average, a "pass" here does not prove the architecture is stable—it only proves the average of three random starts hit the bar. This is a disguised sweep: you are averaging out failures to claim a "FIXED" status.
@@@END FILE r8.md @@@

@@@BEGIN FILE r9.md bytes=870 sha1=b50a25a157196990d3c84b8ec037b083ea525223 @@@
# F5 barrage r9 (verbatim)

1. **Unit-of-Analysis Error:** The "per-seed MEAN" as a primary unit is statistically invalid for this objective. Because the lottery effect is non-linear (success is binary/threshold-based), averaging $k=0..2$ masks the very variance the experiment seeks to quantify. If $k=0$ is a failure and $k=1$ is a success, the mean is a meaningless midpoint that represents neither the baseline nor the lottery ceiling.

2. **Comparability Break:** Comparing `per-seed-mean(F5)` to `F4 filed same-seed` (which is $k=0$) is a category error. You are comparing a single-point estimate (F4) to an average of three different initializations (F5). This introduces an artificial smoothing effect that renders the $\text{dProbe}/\text{dGap}$ CI meaningless; you are no longer measuring the effect of the "discipline" but the variance of the initialization.
@@@END FILE r9.md @@@

@@@BEGIN FILE re1.md bytes=464 sha1=80a2da7b0fa531668af02bf15d8b9ffd82c4de0e @@@
# F5 re-close re1 (verbatim)

STANDS

1. The proposal closes the barrage objection by explicitly excluding $k=0$ from primary calculations (solving the anchor issue), treating the pooled-40 as the sole verdict unit (solving the mean-vs-single category error), and relegating the "Lottery-Ceiling" and paired attribution to descriptive analysis only. It avoids smuggling a second variable by maintaining the original F4 bars and a single-run-unit pooled probe/gap.
@@@END FILE re1.md @@@

@@@BEGIN FILE re2.md bytes=625 sha1=1ba473fb7d2de46680d7c72999b0cfcf0ee03178 @@@
# F5 re-close re2 (verbatim)

NEEDS-PATCH

1. **Causal Smuggling**: By defining the "Primary Sample" as a pooled probe/gap over 40 runs (k=1,2 $\times$ 20 seeds) to determine the verdict, v1.1 implicitly adopts a "mean-of-runs" logic. This effectively treats the 40 runs as a single batch to calculate a global average, which is functionally identical to the "mean-vs-single" category error the barrage objection targeted. It replaces the "mean-of-means" (k-average then seed-average) with a "flat-mean," but still uses a pooled average to trigger a binary verdict, failing to isolate the "single-run" stability requirement.
@@@END FILE re2.md @@@

@@@BEGIN FILE re3.md bytes=468 sha1=80490fd7ccee643cf0f0e38447c3e6075acc7662 @@@
# F5 re-close re3 (verbatim)

NEEDS-PATCH

1. The "Pooled probe/gap over 40" is a mean-of-runs calculation. By requiring `pooled-40 probe ≥0.70`, the verdict is determined by the average performance across runs rather than a "single-run meaning." This smuggles the mean-vs-single category error back in: a few lucky high-performing seeds (lottery) can pull a failing distribution above the 0.70 threshold, masking the failure of the majority of runs to hit the bar.
@@@END FILE re3.md @@@

@@@BEGIN FILE re4.md bytes=565 sha1=a69c311441e808de7426f8ef49f39e472e30dd62 @@@
# F5 re-close re4 (verbatim)

STANDS

1. v1.1 closes the barrage objection by redefining the primary sample as a pooled-40 run (k=1,2 across 20 seeds), treating the unit as the individual run rather than a mean-of-means.
2. k=0 is explicitly relegated to a replication check, removing the anchor bias from the verdict.
3. LOTTERY-CEILING is demoted to a descriptive heading, preventing it from serving as a verdict.
4. The paired attribution is labeled "descriptive only," ensuring no second variable (stability-delta) is smuggled into the locked verdict criteria.
@@@END FILE re4.md @@@

@@@BEGIN FILE v12-r1.md bytes=872 sha1=7632065ae029f6afc04f6a657fc6980f7d8a4e15 @@@
# F5 v1.2 delta r1 (verbatim)

NEEDS-PATCH

1. **Bimodal Blindness / Variance Shrinkage**: The requirement for both Mean $\ge$ X and Median $\ge$ X creates a "dead zone" for distributions with high variance or bimodality. A distribution could have a very high mean (driven by a few extreme outliers) but a median just below the bar, or a high median but a mean dragged down by a few catastrophic failures. By requiring both to pass, you are not actually measuring "central tendency" but rather "absence of catastrophic failure AND absence of lucky-tail dependency."

2. **Median Gaming**: Since the median is derived from the 20th and 21st sorted values of 40, a single run's flip from 0.69 to 0.71 can shift the verdict regardless of the overall distribution's stability, making the "Median" bar surprisingly brittle compared to the "Mean" bar in small samples ($N=40$).
@@@END FILE v12-r1.md @@@

@@@BEGIN FILE v12-r2.md bytes=997 sha1=86bc2814ad0f1b7bfc856e984a14f077107258c3 @@@
# F5 v1.2 delta r2 (verbatim)

NEEDS-PATCH

1. **Bimodal Blindness**: Requiring both Mean $\ge$ 0.70 and Median $\ge$ 0.70 does not actually prevent "lucky tail" gaming; it merely shifts the requirement to the 50th percentile. A distribution with a massive outlier (e.g., 0.99) and a cluster of failures (e.g., 0.68) can still pass if the median is nudged just above the threshold.

2. **Variance Shrinkage**: The pair fails to constrain the *spread* of the "discipline" runs. It allows for high-variance "lottery" behavior as long as the 20th/21st values are $\ge 0.70$. It doesn't prove stability, only that $\ge 50\%$ of runs passed the bar.

3. **Moved-Bar Unfairness**: By adding the Median requirement retrospectively to the "FIXED" criteria without adjusting the threshold, you risk a "Partial" verdict for a run that would have been "Fixed" under v1.1, potentially creating an arbitrary hurdle for the 20th percentile that isn't justified by the original lottery-vs-discipline hypothesis.
@@@END FILE v12-r2.md @@@

@@@BEGIN FILE v12-r3.md bytes=832 sha1=6d51482ffecb9f4b2fc5679c72a26d1c1ab74f8c @@@
# F5 v1.2 delta r3 (verbatim)

NEEDS-PATCH

1. **Bimodal Blindness / Variance Risk**: By requiring both mean $\ge 0.70$ and median $\ge 0.70$, the test becomes hypersensitive to a "left-tail" of a few catastrophic failures. In a bimodal distribution where 60% of runs are elite (0.90) and 40% are mediocre (0.60), the median (0.75) and mean (0.78) both pass, but the "typical" run is actually a coin-flip between excellence and failure. 

2. **Median Gaming**: Because the median is the average of the 20th and 21st sorted values, a researcher can "save" a failing run-set by marginally boosting just 20 runs to $\ge 0.70$, even if the other 20 are near-zero. This creates a "cliff" effect where the mean provides a safety check, but the median allows for high-variance instability as long as the 50th percentile is barely cleared.
@@@END FILE v12-r3.md @@@

@@@BEGIN FILE v12-r4.md bytes=826 sha1=d4e4142a8d1ba8e6687ccb3d812518306dcd5fef @@@
# F5 v1.2 delta r4 (verbatim)

NEEDS-PATCH

1. **Bimodal Blindness / Variance Leak**: Requiring both Mean $\ge X$ and Median $\ge X$ does not actually prevent "lucky tail" gaming; it merely shifts the requirement. A distribution with a massive positive outlier (the "lucky tail") and a mediocre center can still pass both bars if the outlier is large enough to pull the mean up while the median barely scrapes the threshold.

2. **Median Gaming**: Because the median is the average of the 20th and 21st sorted values, a researcher only needs 21/40 runs to pass the threshold to secure the median, regardless of how catastrophic the other 19 runs are. This allows a "brittle" model (high variance/unstable) to pass as long as the 21st run is $\ge 0.70$, potentially smuggling in the same instability the rule intended to stop.
@@@END FILE v12-r4.md @@@

@@@BEGIN FILE v12-r5.md bytes=892 sha1=3b597d7a6acaf9c72cb08d158d823aba2789f0c5 @@@
# F5 v1.2 delta r5 (verbatim)

NEEDS-PATCH

1. **Bimodal Blindness / Variance Shrinkage**: By requiring both MEAN and MEDIAN to pass, you create a "dead zone" where a result is penalized for high variance even if the mean is exceptionally high. Conversely, a bimodal distribution (half 0.9, half 0.5) would fail the median check but pass the mean check, potentially masking a "lottery" success that is actually robust in aggregate.

2. **Median Gaming (The "Floor" Problem)**: Because the median is the average of the 20th and 21st sorted values, a researcher can "game" the result by ensuring just over 50% of runs barely clear 0.70, regardless of how disastrous the bottom 49% are. This doesn't actually solve the "lucky tail" problem; it just shifts the requirement from one outlier to a cluster of mediocre runs, potentially ignoring catastrophic failures in the bottom half of the pool.
@@@END FILE v12-r5.md @@@

@@@BEGIN FILE v12-r6.md bytes=912 sha1=698c206d29c4c58bd40a9ac64d6894e3f07a9afe @@@
# F5 v1.2 delta r6 (verbatim)

NEEDS-PATCH

1. **Bimodal Blindness / Variance Risk**: Forcing both Mean $\ge X$ and Median $\ge X$ does not actually eliminate the "lucky tail" problem; it simply shifts the requirement to the 50th percentile. A distribution with a massive positive skew (a few extreme outliers) can still pull a mediocre median up to the threshold, or conversely, a few extreme failures can tank the mean while the median remains high. 

2. **Redundancy/Inefficiency**: Because the Mean is sensitive to outliers and the Median is not, requiring both creates a "dead zone" where a run is statistically significant but fails the arbitrary pairing. Specifically, if the distribution is heavily skewed, the pair doesn't provide a meaningful "typical-run" guarantee—it just creates two hurdles for the same underlying variance. It doesn't solve the lottery; it just makes the lottery harder to win.
@@@END FILE v12-r6.md @@@

@@@BEGIN FILE v12-r7.md bytes=793 sha1=f8930dbe9b3c2988c4215eeaff4212d1b014ff49 @@@
# F5 v1.2 delta r7 (verbatim)

NEEDS-PATCH

1. **Bimodal Blindness / Variance Shrinkage**: The dual-bar requirement (Mean $\ge X$ AND Median $\ge X$) fails to penalize high-variance "lottery" distributions. A dataset with a massive outlier (lucky tail) and a failing center can still pass the Mean bar, while a tight cluster just above the threshold passes the Median bar. Because you require *both* to pass, you've created a "floor" but not a "consistency" check. This doesn't solve the lucky-tail problem; it just requires the tail to be so extreme that it drags a failing median up to 0.70, or for the median to be barely scraping by while the mean is inflated. It ignores the variance of the 40 runs, allowing a "unstable" system to be marked FIXED if the median is marginally above 0.70.
@@@END FILE v12-r7.md @@@

@@@BEGIN FILE v12-r8.md bytes=913 sha1=ddcb7a02085cd7d24c006e93e6799306f6025d92 @@@
# F5 v1.2 delta r8 (verbatim)

NEEDS-PATCH

1. **Bimodal Blindness / Distributional Conflict**: Forcing both Mean $\ge 0.70$ and Median $\ge 0.70$ creates a "blind spot" for bimodal distributions. A sample could have a very strong cluster (e.g., 21 runs at 0.95) and a very weak cluster (e.g., 19 runs at 0.30). In this case, the Median passes ($\approx 0.95$), but the Mean ($\approx 0.75$) barely scrapes by. Conversely, a distribution with a high mean but a "hole" at the median would fail despite high average performance.

2. **Variance Shrinkage**: By requiring both to pass, you are effectively imposing a hidden constraint on variance. This doesn't just stop "lucky tails"; it penalizes legitimate high-variance systems that are robust on average but occasionally dip, potentially misclassifying "FIXED" systems as "PERSISTS" if the distribution is skewed, regardless of the actual performance magnitude.
@@@END FILE v12-r8.md @@@
