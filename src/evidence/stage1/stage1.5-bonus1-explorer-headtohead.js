// Stage 1.5 BONUS 1 explorer head-to-head tournament (see stage1.5-bonus1-explorer-headtohead-DRAFT.md).
// Owner order 2026-12-18: "lets do this as 1.5 bonus". REPORT-ONLY bonus pilot: no gate, no claim.
// Seeds 5001-5040 (fresh). Grid: {wfB,wfA,nav} x {B13,B11} @48 P0, contrast vs nb same builder.
// wfA/wfB explorers implemented per v0.9 draft section 2 (mouse-side state only: counts/disc/doorsObserved/prev).
// Helpers extracted verbatim from stage1-driver-v4.0.js (sourceHash logged).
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
function adjacencyMatrix(adj, nodes) {
  const pos = new Map(nodes.map((v, i) => [v, i]));
  const A = Array.from({length: nodes.length}, () => new Array(nodes.length).fill(0));
  nodes.forEach((v, i) => { for (const nb of adj[v]) if (pos.has(nb)) A[i][pos.get(nb)] = 1; });
  return A;
}
function sbmModelFromA(A, labels) {
  const n = A.length, K = 3;
  const counts = [0, 0, 0];
  labels.forEach(l => { counts[l]++; });
  const pi = counts.map(c => Math.max(1e-12, c / n));
  const E = [[0,0,0],[0,0,0],[0,0,0]], D = [[0,0,0],[0,0,0],[0,0,0]];
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j) {
    D[labels[i]][labels[j]]++;
    if (A[i][j]) E[labels[i]][labels[j]]++;
  }
  const theta = Array.from({length: K}, () => new Array(K).fill(0));
  for (let k = 0; k < K; k++) for (let l = 0; l < K; l++) {
    theta[k][l] = Math.min(0.9999, Math.max(0.0001, (E[k][l] + 0.5) / (D[k][l] + 1)));
  }
  return {theta, pi};
}
function normalizedEmbedding(adj, nodes, dims) {
  const n = nodes.length;
  const A = adjacencyMatrix(adj, nodes);
  const deg = A.map(row => row.reduce((a, b) => a + b, 0));
  const L = Array.from({length: n}, () => new Array(n).fill(0));
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const di = deg[i] > 0 ? 1 / Math.sqrt(deg[i]) : 0;
    const dj = deg[j] > 0 ? 1 / Math.sqrt(deg[j]) : 0;
    L[i][j] = (i === j ? 1 : 0) - di * A[i][j] * dj;
  }
  const vecs = jacobiEigen(L).vecs;
  return nodes.map((v, i) => {
    const r = [];
    for (let d = 1; d <= dims; d++) r.push(vecs[d] ? vecs[d][i] : 0);
    const norm = Math.sqrt(r.reduce((a, b) => a + b * b, 0)) || 1;
    return r.map(x => x / norm);
  });
}
function normalizedSpectralLabels(adj, nodes, dims) {
  const n = nodes.length;
  if (n < 6) { const s = []; for (let i = 0; i < n; i++) s.push(i); return s; }
  return kmeansMulti(normalizedEmbedding(adj, nodes, dims), 3);
}
function normalizedTauEmbedding(adj, nodes, dims) {
  const n = nodes.length;
  const A = adjacencyMatrix(adj, nodes);
  const deg = A.map(row => row.reduce((a, b) => a + b, 0));
  const tau = n ? deg.reduce((a, b) => a + b, 0) / n : 0;
  const L = Array.from({length: n}, () => new Array(n).fill(0));
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const di = 1 / Math.sqrt(deg[i] + tau);
    const dj = 1 / Math.sqrt(deg[j] + tau);
    L[i][j] = (i === j ? 1 : 0) - di * A[i][j] * dj;
  }
  const vecs = jacobiEigen(L).vecs;
  return nodes.map((v, i) => {
    const r = [];
    for (let d = 1; d <= dims; d++) r.push(vecs[d] ? vecs[d][i] : 0);
    const norm = Math.sqrt(r.reduce((a, b) => a + b * b, 0)) || 1;
    return r.map(x => x / norm);
  });
}
function normalizedTauSpectralLabels(adj, nodes, dims) {
  const n = nodes.length;
  if (n < 6) { const s = []; for (let i = 0; i < n; i++) s.push(i); return s; }
  return kmeansMulti(normalizedTauEmbedding(adj, nodes, dims), 3);
}
function consensusFromPts(pts) {
  const n = pts.length;
  if (n < 6) { const s = []; for (let i = 0; i < n; i++) s.push(i); return s; }
  const dim = pts[0].length;
  const cen = new Array(dim).fill(0);
  pts.forEach(p => { for (let j = 0; j < dim; j++) cen[j] += p[j]; });
  for (let j = 0; j < dim; j++) cen[j] /= n;
  let farC = 0, nearC = 0, bdF = -1, bdN = Infinity;
  for (let i = 0; i < n; i++) {
    const d = dist2(pts[i], cen);
    if (d > bdF) { bdF = d; farC = i; }
    if (d < bdN) { bdN = d; nearC = i; }
  }
  const starts = [0, n - 1, Math.floor(n / 2), Math.floor(n / 3), Math.floor(2 * n / 3), farC, nearC];
  const seenS = {}, labs = [];
  for (const st of starts) {
    if (seenS[st]) continue;
    seenS[st] = 1;
    labs.push(kmeansRun(pts, farthestGreedy(pts, st, 3)).lab);
  }
  const C = Array.from({length: n}, () => new Array(n).fill(0));
  for (const lab of labs) for (let x = 0; x < n; x++) for (let y = 0; y < n; y++) {
    if (lab[x] === lab[y]) C[x][y]++;
  }
  for (let x = 0; x < n; x++) for (let y = 0; y < n; y++) C[x][y] /= labs.length;
  const clusters = [];
  for (let i = 0; i < n; i++) clusters.push([i]);
  const avgDist = (A, B) => {
    let s = 0;
    for (const i of A) for (const j of B) s += 1 - C[i][j];
    return s / (A.length * B.length);
  };
  const minIdx = (A) => Math.min(...A);
  while (clusters.length > 3) {
    let ba = -1, bb = -1, bd = Infinity, bt1 = Infinity, bt2 = Infinity;
    for (let a = 0; a < clusters.length; a++) for (let b = a + 1; b < clusters.length; b++) {
      const dd = avgDist(clusters[a], clusters[b]);
      const t1 = Math.min(minIdx(clusters[a]), minIdx(clusters[b]));
      const t2 = Math.max(minIdx(clusters[a]), minIdx(clusters[b]));
      if (dd < bd - 1e-12 || (Math.abs(dd - bd) <= 1e-12 && (t1 < bt1 || (t1 === bt1 && t2 < bt2)))) {
        bd = dd; bt1 = t1; bt2 = t2; ba = a; bb = b;
      }
    }
    clusters[ba] = clusters[ba].concat(clusters[bb]);
    clusters.splice(bb, 1);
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
  let fit = null, useLikelihood = false;
  if (VARIANT === 'B1') {
    const labels = spectralLabels(adjacency, visited);
    visited.forEach((room, i) => groups.set(room, labels[i]));
  } else if (VARIANT === 'B8') {
    const labels = normalizedSpectralLabels(adjacency, visited, 3);
    visited.forEach((room, i) => groups.set(room, labels[i]));
  } else if (VARIANT === 'B9') {
    const labels = normalizedSpectralLabels(adjacency, visited, 3);
    visited.forEach((room, i) => groups.set(room, labels[i]));
    fit = sbmModelFromA(adjacencyMatrix(adjacency, visited), labels);
    useLikelihood = true;
  } else if (VARIANT === 'B10') {
    const labels = visited.length < 6
      ? visited.map((_, i) => i)
      : consensusFromPts(normalizedEmbedding(adjacency, visited, 3));
    visited.forEach((room, i) => groups.set(room, labels[i]));
  } else if (VARIANT === 'B11') {
    const labels = normalizedSpectralLabels(adjacency, visited, 2);
    visited.forEach((room, i) => groups.set(room, labels[i]));
  } else if (VARIANT === 'B12') {
    const labels = normalizedSpectralLabels(adjacency, visited, 5);
    visited.forEach((room, i) => groups.set(room, labels[i]));
  } else if (VARIANT === 'B13') {
    const labels = normalizedTauSpectralLabels(adjacency, visited, 2);
    visited.forEach((room, i) => groups.set(room, labels[i]));
  } else if (VARIANT === 'B14') {
    const labelsAll = normalizedSpectralLabels(adjacency, order, 2);
    visited.forEach((room) => groups.set(room, labelsAll[order.indexOf(room)]));
  } else if (VARIANT === 'B15') {
    const labels = visited.length < 6
      ? visited.map((_, i) => i)
      : consensusFromPts(normalizedEmbedding(adjacency, visited, 2));
    visited.forEach((room, i) => groups.set(room, labels[i]));
  } else {
    throw Error('Unknown builder variant ' + VARIANT);
  }
  if (useLikelihood) {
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
function runArmWF(seed, adj, arm, salt, start, steps) {
  // v0.9 draft section 2 verbatim: mouse-side counts/disc/doorsObserved only; discover() as runArm.
  var counts = new Array(48).fill(0), disc = new Array(48).fill(-1), dc = 0;
  var doorsObserved = {};
  var trace = [start]; counts[start] = 1;
  function discover(node) {
    if (disc[node] < 0) disc[node] = dc++;
    if (!doorsObserved[node]) doorsObserved[node] = adj[node].slice();
    var nb = adj[node];
    for (var i = 0; i < nb.length; i++) if (disc[nb[i]] < 0) disc[nb[i]] = dc++;
  }
  discover(start);
  var cur = start, prev = -1;
  function navRule(nbrs, step) {
    var mn = Infinity;
    for (var i2 = 0; i2 < nbrs.length; i2++) if (counts[nbrs[i2]] < mn) mn = counts[nbrs[i2]];
    var tied = nbrs.filter(function (x) { return counts[x] === mn; });
    tied.sort(function (a, b) { return disc[a] - disc[b]; });
    return tied[choiceIndex(seed, step, salt, tied.length)];
  }
  for (var step = 0; step < steps; step++) {
    var nbrs = adj[cur], next;
    var unvisited = nbrs.filter(function (x) { return counts[x] === 0; });
    if (unvisited.length) {
      if (arm === 'wfB') {
        unvisited.sort(function (a, b) { return disc[a] - disc[b]; });
        next = unvisited[0];
      } else {
        unvisited.sort(function (a, b) { return (counts[a] - counts[b]) || (disc[a] - disc[b]); });
        var tiedA = unvisited.filter(function (x) { return counts[x] === counts[unvisited[0]] && disc[x] === disc[unvisited[0]]; });
        next = tiedA[choiceIndex(seed, step, salt, tiedA.length)];
      }
    } else {
      var entered = [];
      for (var r = 0; r < 48; r++) if (counts[r] > 0) entered.push(r);
      var sources = entered.filter(function (room) {
        return doorsObserved[room].some(function (x) { return counts[x] === 0; });
      });
      if (!sources.length) {
        next = navRule(nbrs, step);
      } else if (arm === 'wfA') {
        var td = new Array(48).fill(Infinity), queue = [];
        sources.forEach(function (s) { td[s] = 0; queue.push(s); });
        for (var qi = 0; qi < queue.length; qi++) {
          var roomQ = queue[qi];
          var dns = doorsObserved[roomQ];
          for (var di = 0; di < dns.length; di++) {
            var dn = dns[di];
            if (counts[dn] > 0 && td[dn] > td[roomQ] + 1) { td[dn] = td[roomQ] + 1; queue.push(dn); }
          }
        }
        var candsA = nbrs.filter(function (x) { return counts[x] > 0 && td[x] === td[cur] - 1; });
        if (!candsA.length) candsA = nbrs.filter(function (x) { return counts[x] > 0; });
        candsA.sort(function (a, b) { return (counts[a] - counts[b]) || (disc[a] - disc[b]); });
        var tiedA2 = candsA.filter(function (x) { return counts[x] === counts[candsA[0]] && disc[x] === disc[candsA[0]]; });
        next = tiedA2[choiceIndex(seed, step, salt, tiedA2.length)];
      } else {
        var distB = new Array(48).fill(Infinity), srcDisc = new Array(48).fill(-1);
        sources.forEach(function (s) { distB[s] = 0; srcDisc[s] = disc[s]; });
        var changed = true, passes = 0;
        while (changed && passes < 48) {
          changed = false; passes++;
          for (var pi = 0; pi < entered.length; pi++) {
            var roomP = entered[pi];
            if (distB[roomP] === Infinity) continue;
            var pns = doorsObserved[roomP];
            for (var pj = 0; pj < pns.length; pj++) {
              var pn = pns[pj];
              if (counts[pn] <= 0) continue;
              var candD = distB[roomP] + 1;
              if (candD < distB[pn] || (candD === distB[pn] && srcDisc[roomP] > srcDisc[pn])) {
                distB[pn] = candD; srcDisc[pn] = srcDisc[roomP]; changed = true;
              }
            }
          }
        }
        var candsB = nbrs.filter(function (x) { return counts[x] > 0; });
        candsB.sort(function (a, b) {
          return (distB[a] - distB[b]) || (srcDisc[b] - srcDisc[a]) || (counts[a] - counts[b]) || (disc[a] - disc[b]);
        });
        var k0 = candsB[0];
        var tiedB = candsB.filter(function (x) {
          return distB[x] === distB[k0] && srcDisc[x] === srcDisc[k0] && counts[x] === counts[k0] && disc[x] === disc[k0];
        });
        next = tiedB[choiceIndex(seed, step, salt, tiedB.length)];
      }
    }
    counts[next]++; trace.push(next); prev = cur; cur = next; discover(cur);
  }
  return trace;
}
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
const policies = [['wfA', 11], ['wfB', 12], ['nav', 1], ['nb', 2], ['rand', 3]];
const NB_ARM = 3, RAND_ARM = 4;
const seeds = Array.from({length: 40}, (_, i) => 5001 + i); // bonus block 5001-5040, never scored
const caseData = policies.map(() => []);
seeds.forEach((seed) => {
  policies.forEach(([policy, salt], armIdx) => {
    const trace = (policy === 'wfA' || policy === 'wfB')
      ? runArmWF(seed, graph.adj, policy, salt, startNode(seed), 48)
      : runArm(seed, graph.adj, policy, salt, startNode(seed), 48);
    const e1 = evidence(trace, graph.adj);
    const visitedSet = new Set(trace);
    const frontierSet = new Set(e1.order.filter(r => !visitedSet.has(r)));
    caseData[armIdx].push({trace, e1, visitedSet, frontierSet,
      traceHash: djb2(JSON.stringify(trace)), distinct: visitedSet.size});
  });
});
const builders = {
  B13: buildModelFor('B13'), B14: buildModelFor('B14'), B15: buildModelFor('B15'),
  B11: buildModelFor('B11')
};
const GRID = [
  {id: 'wfB-B13P0@48', builder: 'B13', explorerArm: 1},
  {id: 'wfA-B13P0@48', builder: 'B13', explorerArm: 0},
  {id: 'nav-B13P0@48', builder: 'B13', explorerArm: 2},
  {id: 'wfB-B11P0@48', builder: 'B11', explorerArm: 1},
  {id: 'wfA-B11P0@48', builder: 'B11', explorerArm: 0},
  {id: 'nav-B11P0@48', builder: 'B11', explorerArm: 2}
];
const models = {};
for (const cfg of GRID) {
  models[cfg.builder] = policies.map(([policy], armIdx) =>
    seeds.map((seed, i) => builders[cfg.builder](caseData[armIdx][i].e1)));
}
function probePairs(cfg, armIdx, seedIdx) {
  return modelPairs(models[cfg.builder][armIdx][seedIdx]);
}
const RIG_REPS = 99;
const configResults = GRID.map((cfg) => {
  const perSeed = seeds.map((seed, i) => {
    const scores = policies.map(([policy], armIdx) =>
      scorePairs(probePairs(cfg, armIdx, i), truth));
    const bad = (s) => s.accuracy === null || s.degenerate;
    const expScore = scores[cfg.explorerArm], nbScore = scores[NB_ARM], randScore = scores[RAND_ARM];
    const dNN = (bad(expScore) || bad(nbScore)) ? 0 : expScore.accuracy - nbScore.accuracy;
    const rigPairs = probePairs(cfg, NB_ARM, i);
    const rigReal = nbScore;
    const nbModel = models[cfg.builder][NB_ARM][i];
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
      accExp: expScore.accuracy, accNb: nbScore.accuracy, accRand: randScore.accuracy,
      pairsExp: expScore.pairs, pairsNb: nbScore.pairs, pairsRand: randScore.pairs,
      degenerateExp: expScore.degenerate, degenerateNb: nbScore.degenerate, degenerateRand: randScore.degenerate,
      dNN, nbPermMean, dRig
    };
  });
  const dNNs = perSeed.map(r => r.dNN);
  const dRigs = perSeed.map(r => r.dRig);
  const degenerateNN = perSeed.filter(r => r.degenerateExp || r.degenerateNb || r.accExp === null || r.accNb === null).length;
  const degenerateRig = perSeed.filter(r => r.degenerateNb || r.accNb === null || r.nbPermMean === null).length;
  const winsNN = winsOf(dNNs), winsRig = winsOf(dRigs);
  const meanNN = mean(dNNs), meanRig = mean(dRigs);
  return {
    id: cfg.id, builder: cfg.builder, explorer: policies[cfg.explorerArm][0], probing: 'P0', T: 48,
    armAccuracyMeans: {
      explorer: mean(perSeed.map(r => r.accExp).filter(x => x !== null)),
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
const POTENCY_BAR = 34; // reference only: bonus round applies NO gate (report-only ranking)
const stop = !selected;
const stopReason = stop ? 'no eligible config' : 'bonus report-only ranking; no potency gate applied';
let donorControlSelected = null;
if (false) { // bonus report-only: donor control not computed
  const cfg = GRID.find(g => g.id === selected.id);
  const REPS = 999;
  const armsOut = {};
  policies.forEach(([policy], armIdx) => {
    const seedControls = [];
    const supportFractions = [];
    seeds.forEach((seed, i) => {
      const donor = models[cfg.builder][armIdx][(i + 1) % seeds.length];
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
  scope: 'Stage 1.5 BONUS 1 explorer head-to-head (seeds 5001-5040; report-only, no gate, no claim).',
  draft: 'stage1.5-bonus1-explorer-headtohead-DRAFT.md',
  seeds, adjHash: hash, sourceHash: djb2(source),
  traces: seeds.map((seed, i) => ({
    seed,
    arms: Object.fromEntries(policies.map(([policy], armIdx) => [policy, {
      traceHash: caseData[armIdx][i].traceHash, distinct: caseData[armIdx][i].distinct }]))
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
