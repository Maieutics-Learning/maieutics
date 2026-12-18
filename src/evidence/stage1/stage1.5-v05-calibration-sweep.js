// Stage 1.5 v0.5 new-builder calibration trial (see stage1.5-mini-prereg-v0.5-DRAFT.md).
// Seeds 901-940 only; no confirmatory claim. Bar unchanged (34/40 gate in selection).
// Builders: B1 visited-only spectral (anchor); B4 Bernoulli-SBM variational EM + likelihood
// frontier assignment; B5 modularity-agglomerative. Probing P0/P2 as v0.4B. Rig R1 as v0.4A.
// Helpers/graph/policies extracted verbatim from stage1-driver-v4.0.js (sourceHash logged).
// Run as an async function body with workspace fs; returns the ledger object.
const folder = 'src/evidence/stage1/';
const source = await fs.readTextFile(folder + 'stage1-driver-v4.0.js');
function section(first, next) {
  const from = source.indexOf('  function ' + first + '(');
  const to = source.indexOf('  function ' + next + '(', from + 1);
  if (from < 0 || to <= from) throw Error('Missing Stage 1 source section');
  return source.slice(from, to);
}
const spectral = section('jacobiEigen', 'pairedPermP');
function buildModelFor(variant) {
  return new Function('"use strict";\n' + spectral + `
function sbmFit(adj, nodes) {
  const n = nodes.length;
  const K = 3;
  if (n < 6) {
    const s = []; for (let i = 0; i < n; i++) s.push(i);
    return {labels: s, theta: [[0.2,0.2,0.2],[0.2,0.2,0.2],[0.2,0.2,0.2]], pi: [1/3,1/3,1/3]};
  }
  const pos = new Map(nodes.map((v, i) => [v, i]));
  const A = Array.from({length: n}, () => new Array(n).fill(0));
  nodes.forEach((v, i) => { for (const nb of adj[v]) if (pos.has(nb)) A[i][pos.get(nb)] = 1; });
  function initLabels(kind) {
    if (kind === 'spec') return spectralLabels(adj, nodes).slice();
    const lab = new Array(n);
    for (let i = 0; i < n; i++) lab[i] = Math.min(2, Math.floor(3 * i / n));
    return lab;
  }
  function runEM(initLab) {
    let R = initLab.map(l => { const row = [0.05, 0.05, 0.05]; row[l] = 0.9; return row; });
    let pi = [1/3, 1/3, 1/3];
    let theta = [[0.2,0.2,0.2],[0.2,0.2,0.2],[0.2,0.2,0.2]];
    function totalsOf(Rcur) {
      const tot = [0, 0, 0];
      for (let i = 0; i < n; i++) for (let k = 0; k < K; k++) tot[k] += Rcur[i][k];
      return tot;
    }
    function mStep(Rcur) {
      const tot = totalsOf(Rcur);
      pi = tot.map(t => Math.max(1e-12, t / n));
      const AR = Array.from({length: n}, () => new Array(K).fill(0));
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (A[i][j]) {
        for (let l = 0; l < K; l++) AR[i][l] += Rcur[j][l];
      }
      theta = Array.from({length: K}, () => new Array(K).fill(0));
      for (let k = 0; k < K; k++) for (let l = 0; l < K; l++) {
        let num = 0.5, self = 0;
        for (let i = 0; i < n; i++) { num += Rcur[i][k] * AR[i][l]; self += Rcur[i][k] * Rcur[i][l]; }
        const den = tot[k] * tot[l] - self;
        theta[k][l] = Math.min(0.9999, Math.max(0.0001, num / (den + 1)));
      }
      return tot;
    }
    for (let iter = 0; iter < 60; iter++) {
      const tot = mStep(R);
      const AR = Array.from({length: n}, () => new Array(K).fill(0));
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (A[i][j]) {
        for (let l = 0; l < K; l++) AR[i][l] += R[j][l];
      }
      const logT = theta.map(row => row.map(x => Math.log(x)));
      const log1T = theta.map(row => row.map(x => Math.log(1 - x)));
      const newR = Array.from({length: n}, () => new Array(K).fill(0));
      let maxDiff = 0;
      for (let i = 0; i < n; i++) {
        const scores = new Array(K).fill(0);
        for (let k = 0; k < K; k++) {
          let s = Math.log(pi[k]);
          for (let l = 0; l < K; l++) {
            s += AR[i][l] * logT[k][l] + ((tot[l] - R[i][l]) - AR[i][l]) * log1T[k][l];
          }
          scores[k] = s;
        }
        const mx = Math.max(scores[0], scores[1], scores[2]);
        let sum = 0;
        for (let k = 0; k < K; k++) { newR[i][k] = Math.exp(scores[k] - mx); sum += newR[i][k]; }
        for (let k = 0; k < K; k++) {
          newR[i][k] /= sum;
          const d = Math.abs(newR[i][k] - R[i][k]);
          if (d > maxDiff) maxDiff = d;
        }
      }
      R = newR;
      if (maxDiff < 1e-7) break;
    }
    mStep(R);
    const labels = R.map(row => {
      let bk = 0;
      for (let k = 1; k < K; k++) if (row[k] > row[bk]) bk = k;
      return bk;
    });
    let ll = 0;
    for (let i = 0; i < n; i++) ll += Math.log(Math.max(pi[labels[i]], 1e-12));
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
      const th = theta[labels[i]][labels[j]];
      ll += A[i][j] ? Math.log(th) : Math.log(1 - th);
    }
    return {labels, theta, pi, ll};
  }
  const runs = [runEM(initLabels('spec')), runEM(initLabels('disc'))];
  let best = runs[0];
  for (const r of runs.slice(1)) if (r.ll > best.ll) best = r;
  return best;
}
function modularityLabels(adj, nodes) {
  const n = nodes.length;
  if (n < 6) { const s = []; for (let i = 0; i < n; i++) s.push(i); return s; }
  const pos = new Map(nodes.map((v, i) => [v, i]));
  const deg = new Array(n).fill(0);
  const edges = [];
  nodes.forEach((v, i) => {
    let d = 0;
    for (const nb of adj[v]) if (pos.has(nb)) { d++; if (pos.get(nb) > i) edges.push([i, pos.get(nb)]); }
    deg[i] = d;
  });
  const m2 = deg.reduce((a, b) => a + b, 0);
  if (m2 === 0) return new Array(n).fill(0);
  const m = m2 / 2;
  let clusters = nodes.map((_, i) => [i]);
  while (clusters.length > 3) {
    const C = clusters.length;
    const assign = new Array(n);
    clusters.forEach((mem, ci) => mem.forEach(node => { assign[node] = ci; }));
    const D = new Array(C).fill(0), L = new Array(C).fill(0);
    const Ec = Array.from({length: C}, () => new Array(C).fill(0));
    for (let i = 0; i < n; i++) D[assign[i]] += deg[i];
    for (const [i, j] of edges) {
      const a = assign[i], b = assign[j];
      if (a === b) L[a]++; else { Ec[a][b]++; Ec[b][a]++; }
    }
    const minIdx = (ci) => Math.min(...clusters[ci]);
    let best = null;
    for (let a = 0; a < C; a++) for (let b = a + 1; b < C; b++) {
      const dQ = ((L[a] + L[b] + Ec[a][b]) / m - Math.pow((D[a] + D[b]) / (2 * m), 2))
        - (L[a] / m - Math.pow(D[a] / (2 * m), 2))
        - (L[b] / m - Math.pow(D[b] / (2 * m), 2));
      const t1 = Math.min(minIdx(a), minIdx(b)), t2 = Math.max(minIdx(a), minIdx(b));
      if (!best || dQ > best.dQ + 1e-12 ||
          (Math.abs(dQ - best.dQ) <= 1e-12 && (t1 < best.t1 || (t1 === best.t1 && t2 < best.t2)))) {
        best = {a, b, dQ, t1, t2};
      }
    }
    clusters[best.a] = clusters[best.a].concat(clusters[best.b]);
    clusters.splice(best.b, 1);
  }
  clusters.sort((x, y) => Math.min(...x) - Math.min(...y));
  const out = new Array(n).fill(0);
  clusters.forEach((cl, ci) => cl.forEach(node => { out[node] = ci; }));
  return out;
}
return function buildModel(evidence) {
  if (!Object.isFrozen(evidence) || Object.keys(evidence).join(',') !== 'trace,counts,order,doors') {
    throw Error('Unexpected evidence');
  }
  const {trace, counts, order, doors} = evidence;
  const entered = new Set(trace);
  if (![trace, counts, order, doors].every(Object.isFrozen) ||
      order.length !== new Set(order).size ||
      Object.keys(doors).length !== entered.size || Object.keys(counts).length !== entered.size) {
    throw Error('Unexpected evidence support');
  }
  const discovered = new Set(order);
  const observed = new Set(entered);
  const sparse = Object.fromEntries(order.map(room => [room, new Set()]));
  for (const room of entered) {
    if (!Object.hasOwn(doors, room) || !Object.isFrozen(doors[room]) ||
        counts[room] !== trace.filter(v => v === room).length) throw Error('Invalid entered room');
    for (const other of doors[room]) {
      if (!discovered.has(other) || other === room) throw Error('Invalid observed door');
      observed.add(other);
      sparse[room].add(other);
      sparse[other].add(room);
    }
  }
  if (observed.size !== order.length || order.some(room => !observed.has(room))) throw Error('Unobserved room');
  const adjacency = Object.fromEntries(order.map(room => [room, [...sparse[room]]]));
  const visited = order.filter(room => entered.has(room));
  const frontier = order.filter(room => !entered.has(room));
  const groups = new Map();
  const VARIANT = ${JSON.stringify(variant)};
  let fit = null;
  if (VARIANT === 'B1') {
    const labels = spectralLabels(adjacency, visited);
    visited.forEach((room, i) => groups.set(room, labels[i]));
  } else if (VARIANT === 'B4') {
    fit = sbmFit(adjacency, visited);
    visited.forEach((room, i) => groups.set(room, fit.labels[i]));
  } else if (VARIANT === 'B5') {
    const labels = modularityLabels(adjacency, visited);
    visited.forEach((room, i) => groups.set(room, labels[i]));
  } else {
    throw Error('Unknown builder variant ' + VARIANT);
  }
  if (VARIANT === 'B4') {
    const totals = [0, 0, 0];
    visited.forEach(r => { totals[groups.get(r)]++; });
    const firstIdx = [Infinity, Infinity, Infinity];
    visited.forEach((r, i) => { const c = groups.get(r); if (i < firstIdx[c]) firstIdx[c] = i; });
    const candOrder = [0, 1, 2].sort((a, b) => (firstIdx[a] - firstIdx[b]) || (a - b));
    for (const room of frontier) {
      const eCounts = [0, 0, 0];
      for (const nb of sparse[room]) eCounts[groups.get(nb)]++;
      let bestC = candOrder[0], bestScore = -Infinity;
      for (const c of candOrder) {
        let score = Math.log(Math.max(fit.pi[c], 1e-12));
        for (let l = 0; l < 3; l++) {
          const th = Math.min(0.9999, Math.max(0.0001, fit.theta[c][l]));
          score += eCounts[l] * Math.log(th) + (totals[l] - eCounts[l]) * Math.log(1 - th);
        }
        if (score > bestScore) { bestScore = score; bestC = c; }
      }
      groups.set(room, bestC);
    }
    return {visited, frontier, groups};
  }
  const clusterOrder = [...new Set(groups.values())];
  for (const room of frontier) {
    const votes = new Map(clusterOrder.map(group => [group, 0]));
    for (const neighbor of sparse[room]) {
      const group = groups.get(neighbor);
      if (!entered.has(neighbor)) throw Error('Unobserved frontier edge');
      votes.set(group, votes.get(group) + 1);
    }
    const winner = clusterOrder.reduce((best, group) => votes.get(group) > votes.get(best) ? group : best);
    groups.set(room, winner);
  }
  return {visited, frontier, groups};
};`)();
}
const {buildGraph, buildTwin, runArm, startNode, mulberry32, djb2, choiceIndex} = new Function(
  'const N=48, PER_CLUSTER=16, P_IN=.22, P_OUT=.022, MASTER_BASE=20261214, TWIN_SEED=20261216;\n' +
  section('mulberry32', 'comb2') + '\nreturn {buildGraph,buildTwin,runArm,startNode,mulberry32,djb2,choiceIndex};'
)();
function assert(condition, message) { if (!condition) throw Error(message); }
function evidence(trace, adj) {
  const counts = Object.create(null);
  const doors = Object.create(null);
  const seen = new Set();
  for (const room of trace) {
    counts[room] = (counts[room] ?? 0) + 1;
    if (counts[room] !== 1) continue;
    const list = Object.freeze(adj[room].slice());
    doors[room] = list;
    seen.add(room);
    for (const neighbor of list) seen.add(neighbor);
  }
  return Object.freeze({trace: Object.freeze(trace.slice()), counts: Object.freeze(counts),
    order: Object.freeze([...seen]), doors: Object.freeze(doors)});
}
function modelPairs(model) {
  return model.visited.flatMap(v => model.frontier.map(u => [v, u, model.groups.get(v) === model.groups.get(u)]));
}
function scorePairs(pairs, truth) {
  let correct = 0, positive = 0;
  for (const [v, u, prediction] of pairs) {
    const actual = truth[v] === truth[u];
    positive += Number(actual);
    correct += Number(actual === prediction);
  }
  return {pairs: pairs.length, positive, correct, accuracy: pairs.length ? correct / pairs.length : null,
    degenerate: positive === 0 || positive === pairs.length};
}
function shuffleRooms(seed) {
  const ids = Array.from({length: 48}, (_, i) => i);
  const rng = mulberry32(seed);
  for (let i = ids.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [ids[i], ids[j]] = [ids[j], ids[i]];
  }
  return ids;
}
const mean = values => values.length ? values.reduce((sum, n) => sum + n, 0) / values.length : null;
function sdOf(values) {
  if (values.length < 2) return 0;
  const m = mean(values);
  return Math.sqrt(values.reduce((s, x) => s + (x - m) ** 2, 0) / (values.length - 1));
}
const winsOf = diffs => diffs.filter(x => x > 0).length;
const graph = buildGraph();
const hash = djb2(JSON.stringify(graph.adj));
assert(hash === '068a7f88', 'Primary graph hash mismatch');
const truth = graph.clusterIds;
const policies = [['nav', 1], ['nb', 2], ['rand', 3]];
const seeds = Array.from({length: 40}, (_, i) => 901 + i);
const HORIZONS = [32, 48];
const caseData = {};
for (const T of HORIZONS) {
  caseData[T] = policies.map(() => []);
  seeds.forEach((seed) => {
    policies.forEach(([policy, salt], armIdx) => {
      const trace = runArm(seed, graph.adj, policy, salt, startNode(seed), T);
      const e1 = evidence(trace, graph.adj);
      const visitedSet = new Set(trace);
      const frontierSet = new Set(e1.order.filter(r => !visitedSet.has(r)));
      const doorCount = new Map();
      for (const v of visitedSet) for (const nb of e1.doors[v]) {
        if (frontierSet.has(nb)) doorCount.set(nb, (doorCount.get(nb) || 0) + 1);
      }
      caseData[T][armIdx].push({trace, e1, visitedSet, frontierSet, doorCount,
        traceHash: djb2(JSON.stringify(trace)), distinct: visitedSet.size});
    });
  });
}
const builders = {B1: buildModelFor('B1'), B4: buildModelFor('B4'), B5: buildModelFor('B5')};
const GRID = [
  {id: 'B1P0@48', builder: 'B1', probing: 'P0', T: 48},
  {id: 'B4P0@48', builder: 'B4', probing: 'P0', T: 48},
  {id: 'B5P0@48', builder: 'B5', probing: 'P0', T: 48},
  {id: 'B4P0@32', builder: 'B4', probing: 'P0', T: 32},
  {id: 'B4P2@48', builder: 'B4', probing: 'P2', T: 48}
];
const modelKey = (cfg) => cfg.builder + '@' + cfg.T;
const models = {};
for (const key of [...new Set(GRID.map(modelKey))]) {
  const [bname, tStr] = key.split('@');
  const T = Number(tStr);
  models[key] = policies.map(([policy], armIdx) =>
    seeds.map((seed, i) => builders[bname](caseData[T][armIdx][i].e1)));
}
function probePairs(cfg, armIdx, seedIdx) {
  const model = models[modelKey(cfg)][armIdx][seedIdx];
  const own = modelPairs(model);
  if (cfg.probing === 'P2') {
    const dc = caseData[cfg.T][armIdx][seedIdx].doorCount;
    return own.filter(([v, u]) => (dc.get(u) || 0) >= 2);
  }
  return own;
}
const RIG_REPS = 99;
const configResults = GRID.map((cfg) => {
  const perSeed = seeds.map((seed, i) => {
    const scores = policies.map(([policy], armIdx) =>
      scorePairs(probePairs(cfg, armIdx, i), truth));
    const bad = (s) => s.accuracy === null || s.degenerate;
    const dNN = (bad(scores[0]) || bad(scores[1])) ? 0 : scores[0].accuracy - scores[1].accuracy;
    const rigPairs = probePairs(cfg, 1, i);
    const rigReal = scores[1];
    const nbModel = models[modelKey(cfg)][1][i];
    const donorLabel = new Array(48).fill(-1);
    for (const [room, label] of nbModel.groups) donorLabel[room] = label;
    let permSum = 0, permUsed = 0;
    for (let b = 0; b < RIG_REPS; b++) {
      const perm = shuffleRooms(940000 + b * 1009 + i * 13 + 1);
      const inv = new Array(48);
      for (let old = 0; old < 48; old++) inv[perm[old]] = old;
      let correct = 0, supported = 0;
      for (const [v, u] of rigPairs) {
        const lv = donorLabel[inv[v]], lu = donorLabel[inv[u]];
        if (lv < 0 || lu < 0) continue;
        supported++;
        correct += Number((lv === lu) === (truth[v] === truth[u]));
      }
      if (supported > 0) { permSum += correct / supported; permUsed++; }
    }
    const nbPermMean = permUsed ? permSum / permUsed : null;
    const dRig = (bad(rigReal) || nbPermMean === null) ? 0 : rigReal.accuracy - nbPermMean;
    return {
      seed,
      accNav: scores[0].accuracy, accNb: scores[1].accuracy, accRand: scores[2].accuracy,
      pairsNav: scores[0].pairs, pairsNb: scores[1].pairs, pairsRand: scores[2].pairs,
      degenerateNav: scores[0].degenerate, degenerateNb: scores[1].degenerate, degenerateRand: scores[2].degenerate,
      dNN, nbPermMean, dRig
    };
  });
  const dNNs = perSeed.map(r => r.dNN);
  const dRigs = perSeed.map(r => r.dRig);
  const degenerateNN = perSeed.filter(r => r.degenerateNav || r.degenerateNb || r.accNav === null || r.accNb === null).length;
  const degenerateRig = perSeed.filter(r => r.degenerateNb || r.accNb === null || r.nbPermMean === null).length;
  const winsNN = winsOf(dNNs), winsRig = winsOf(dRigs);
  const meanNN = mean(dNNs), meanRig = mean(dRigs);
  return {
    id: cfg.id, builder: cfg.builder, probing: cfg.probing, T: cfg.T,
    armAccuracyMeans: {
      nav: mean(perSeed.map(r => r.accNav).filter(x => x !== null)),
      nb: mean(perSeed.map(r => r.accNb).filter(x => x !== null)),
      rand: mean(perSeed.map(r => r.accRand).filter(x => x !== null))
    },
    winsNN, meanNN, sdNN: sdOf(dNNs), dzNN: sdOf(dNNs) ? meanNN / sdOf(dNNs) : null,
    winsRig, meanRig, sdRig: sdOf(dRigs), dzRig: sdOf(dRigs) ? meanRig / sdOf(dRigs) : null,
    degenerateNN, degenerateRig,
    eligible: degenerateNN === 0 && degenerateRig === 0,
    score: Math.min(winsNN, winsRig),
    perSeed
  };
});
const ranked = configResults.filter(c => c.eligible).sort((x, y) =>
  (y.score - x.score) || (y.meanNN - x.meanNN) || (y.meanRig - x.meanRig) ||
  (GRID.findIndex(g => g.id === x.id) - GRID.findIndex(g => g.id === y.id)));
const selected = ranked.length ? ranked[0] : null;
const POTENCY_BAR = 34;
let stop = false, stopReason = null;
if (!selected) { stop = true; stopReason = 'no eligible config'; }
else if (selected.winsNN < POTENCY_BAR || selected.winsRig < POTENCY_BAR) {
  stop = true;
  stopReason = 'potency stop-gate: selected ' + selected.id + ' winsNN=' + selected.winsNN +
    ' winsRig=' + selected.winsRig + ' < 34/40';
}
let donorControlSelected = null;
if (!stop && selected) {
  const cfg = GRID.find(g => g.id === selected.id);
  const REPS = 999;
  const armsOut = {};
  policies.forEach(([policy], armIdx) => {
    const seedControls = [];
    const supportFractions = [];
    seeds.forEach((seed, i) => {
      const donor = models[modelKey(cfg)][armIdx][(i + 1) % seeds.length];
      const donorLabel = new Array(48).fill(-1);
      for (const [room, label] of donor.groups) donorLabel[room] = label;
      const recipientPairs = probePairs(cfg, armIdx, i).map(([v, u]) => [v, u]);
      let sum = 0, used = 0, supportedTotal = 0;
      for (let rep = 0; rep < REPS; rep++) {
        const perm = shuffleRooms(930000 + rep * 1009 + i * 13 + armIdx);
        const inv = new Array(48);
        for (let old = 0; old < 48; old++) inv[perm[old]] = old;
        let correct = 0, supported = 0;
        for (const [v, u] of recipientPairs) {
          const lv = donorLabel[inv[v]], lu = donorLabel[inv[u]];
          if (lv < 0 || lu < 0) continue;
          supported++;
          correct += Number((lv === lu) === (truth[v] === truth[u]));
        }
        supportedTotal += supported;
        if (supported > 0) { sum += correct / supported; used++; }
      }
      seedControls.push(used ? sum / used : null);
      supportFractions.push(used && recipientPairs.length ? supportedTotal / (used * recipientPairs.length) : 0);
    });
    const values = seedControls.filter(x => x !== null);
    armsOut[policy] = {armControl: values.length ? mean(values) : null, definedSeeds: values.length,
      seedControls, supportFractionMean: mean(supportFractions)};
  });
  donorControlSelected = {configId: selected.id, replicates: REPS, arms: armsOut};
}
const ledger = {
  scope: 'Stage 1.5 v0.5 new-builder calibration trial (seeds 901-940 only; bar unchanged).',
  draft: 'stage1.5-mini-prereg-v0.5-DRAFT.md',
  seeds, adjHash: hash, sourceHash: djb2(source),
  traces: seeds.map((seed, i) => ({
    seed,
    horizons: Object.fromEntries(HORIZONS.map(T => ['T' + T,
      Object.fromEntries(policies.map(([policy], armIdx) => [policy, {
        traceHash: caseData[T][armIdx][i].traceHash, distinct: caseData[T][armIdx][i].distinct }]))]))
  })),
  grid: GRID.map(g => g.id),
  configs: configResults,
  selection: {
    potencyBar: POTENCY_BAR,
    rankedEligible: ranked.map(c => c.id),
    selectedConfigId: stop ? null : selected.id,
    selectedWinsNN: selected ? selected.winsNN : null,
    selectedWinsRig: selected ? selected.winsRig : null,
    stop, stopReason
  },
  donorControlSelected,
  rigReps: RIG_REPS
};
const canonical = djb2(JSON.stringify(ledger));
ledger.canonicalHash = canonical;
return ledger;
