# twin_boot.py head: imports + elevator constants + graph statics.
import numpy as np, hashlib, struct, json, platform, math, sys
from tbp.monty.frameworks.models.object_model import GraphObjectModel
NCLS = 6
Em = np.array(E, dtype=np.float64)
ev = np.array(EV, dtype=np.float64)
b8 = np.zeros(8, dtype=np.float64)
pv8 = np.array([[math.cos(2*math.pi*s/8), math.sin(2*math.pi*s/8), 0.0] for s in range(8)], dtype=np.float64)
locs8 = np.array([[float(s), 0.0, 0.0] for s in range(8)], dtype=np.float64)
FILED_FULL = %%FILED_FULL%%
FILED_ROWS = %%FILED_ROWS%%
CLEAN_LABELS = %%CLEAN_LABELS%%
TWIN_LIST = %%TWIN_LIST%%
