# v1.0 ids-only path; rcpt after, never input
import numpy as _np
SCALE = 0.585492437115307
def _lof(m, sep=SCALE):
  if m < 0.05 * sep:
    return 0
  return 2
def _rng(seed):
  a = seed & 0xFFFFFFFF
  def f():
    nonlocal a
    a = (a + 0x6D2B79F5) & 0xFFFFFFFF
    t = a
    t = (t ^ (t >> 15)) * (1 | a) & 0xFFFFFFFF
    t = (t + ((t ^ (t >> 7)) * (61 | t))) & 0xFFFFFFFF) & 0xFFFFFFFF
    t = t ^ (t >> 14)
    return (t & 0xFFFFFFFF) / 4294967296.0
  return f
def _gauss(f):
  u = 0.0
  v = 0.0
  while u == 0.0:
    u = f()
  while v == 0.0:
    v = f()
  return _np.sqrt(-2.0 * _np.log(u)) * _np.cos(2.0 * _np.pi * v)
def frag_write(ev8, hash_ok, mem, snapshot):
  order = sorted(range(8), key=lambda i: ev8[i])
  t1, t2 = order[0], order[1]
  m = ev8[t2] - ev8[t1]
  if not hash_ok:
    mem['id'] = -1
    mem['L'] = 0
    mem['margin'] = m
    mem['hash_ok'] = False
    mem['reverted'] = True
    return {'id': t1, 'L': 0, 'margin': m}
  L = _lof(m)
  mem['id'] = t1
  mem['L'] = L
  mem['margin'] = m
  mem['hash_ok'] = True
  mem['reverted'] = False
  return {'id': t1, 'L': L, 'margin': m}
def frag_poll(mem, hook, qid):
  hook.append("FRAG-READ id=%d L=%d" % (mem['id'], mem['L']))
  return {'id': mem['id'], 'L': mem['L']}
