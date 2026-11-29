Re-close 2 (fresh, contextless, MOUTH-T v1.1 reclose, 2026-11-28):

1. **Verdict: STANDS.** 
The v1.1 patch effectively closes the "truth-triviality" hole via the enforced train/held split and the $\epsilon$ separation requirement. The "ledger-leak" is mitigated by the hash-first detection sequence; Monty must identify the bit-flip via hash mismatch *before* accessing the oracle ledger for reversion.

2. **Hardest Falsifier:** *The Oracle-Symmetry Trap.* 
If the "lie" (single-weight flip) is designed such that the resulting weight still falls within the prototype's $\epsilon$-margin for the correct class, the label remains correct despite the corruption. If Monty then "corrects" the weight to the ledger value but the label never changed, the "Catch" is computationally trivial and semantically void. To be interpretable, the lie must be proven to cause a label flip *before* the hash-check triggers the revert.
