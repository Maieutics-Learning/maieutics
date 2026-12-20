// Stage 1.5 BONUS 5 cheap-diversity pilot (see stage1.5-bonus5-cheap-diversity-DRAFT.md).
// Owner continuation 2026-12-19: builder fusion over best single's book + evidence-subset fusion + book-copy redundancy, all zero extra exploration steps vs best single@B. REPORT-ONLY.
// Seeds 9001-9040 fresh. Budgets B=36/144 total steps for every config. Parse-checked constructed-only before running.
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

const stage1dec = new Function(section('comb2', 'pairedPermP') + '\nreturn {ari: ari, spectralLabels: spectralLabels};')();
function meanOf(vals) { const v = vals.filter(x => x !== null && x !== undefined); return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null; }
function sdOf(vals) { const v = vals.filter(x => x !== null && x !== undefined); if (v.length < 2) return 0; const m = meanOf(v); return Math.sqrt(v.reduce((a, x) => a + (x - m) ** 2, 0) / (v.length - 1)); }
function traceFor(policy, salt, seed, adj, start, steps) {
  return (policy === 'wfA' || policy === 'wfB') ? runArmWF(seed, adj, policy, salt, start, steps) : runArm(seed, adj, policy, salt, start, steps);
}
function makeStepper(policy, salt, seed, adj, start) {
  var counts = new Array(48).fill(0), disc = new Array(48).fill(-1), dc = 0;
  var doorsObserved = {};
  var trace = [start]; counts[start] = 1;
  var distinctSet = new Set([start]);
  function discover(node) {
    if (disc[node] < 0) disc[node] = dc++;
    if (!doorsObserved[node]) doorsObserved[node] = adj[node].slice();
    var nb0 = adj[node];
    for (var i0 = 0; i0 < nb0.length; i0++) if (disc[nb0[i0]] < 0) disc[nb0[i0]] = dc++;
  }
  discover(start);
  var cur = start, prev = -1, stepIdx = 0;
  function navRule(nbrs, step) {
    var mn = Infinity;
    for (var i2 = 0; i2 < nbrs.length; i2++) if (counts[nbrs[i2]] < mn) mn = counts[nbrs[i2]];
    var tied = nbrs.filter(function (x) { return counts[x] === mn; });
    tied.sort(function (a, b) { return disc[a] - disc[b]; });
    return tied[choiceIndex(seed, step, salt, tied.length)];
  }
  function stepOnce() {
    var step = stepIdx;
    var nbrs = adj[cur], next;
    if (policy === 'wfA' || policy === 'wfB') {
      var unvisited = nbrs.filter(function (x) { return counts[x] === 0; });
      if (unvisited.length) {
        if (policy === 'wfB') {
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
        var sources = entered.filter(function (room) { return doorsObserved[room].some(function (x) { return counts[x] === 0; }); });
        if (!sources.length) {
          next = navRule(nbrs, step);
        } else if (policy === 'wfA') {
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
                if (candD < distB[pn] || (candD === distB[pn] && srcDisc[roomP] > srcDisc[pn])) { distB[pn] = candD; srcDisc[pn] = srcDisc[roomP]; changed = true; }
              }
            }
          }
          var candsB = nbrs.filter(function (x) { return counts[x] > 0; });
          candsB.sort(function (a, b) { return (distB[a] - distB[b]) || (srcDisc[b] - srcDisc[a]) || (counts[a] - counts[b]) || (disc[a] - disc[b]); });
          var k0 = candsB[0];
          var tiedB = candsB.filter(function (x) { return distB[x] === distB[k0] && srcDisc[x] === srcDisc[k0] && counts[x] === counts[k0] && disc[x] === disc[k0]; });
          next = tiedB[choiceIndex(seed, step, salt, tiedB.length)];
        }
      }
    } else if (policy === 'nav') {
      next = navRule(nbrs, step);
    } else if (policy === 'nb') {
      var cands = prev < 0 ? nbrs.slice() : nbrs.filter(function (x) { return x !== prev; });
      if (!cands.length) cands = nbrs.slice();
      next = cands[choiceIndex(seed, step, salt, cands.length)];
    } else {
      next = nbrs[choiceIndex(seed, step, salt, nbrs.length)];
    }
    counts[next]++; trace.push(next); distinctSet.add(next); prev = cur; cur = next; discover(cur); stepIdx++;
    return next;
  }
  function frontierRooms() {
    var c = 0;
    for (var r2 = 0; r2 < 48; r2++) if (counts[r2] > 0 && doorsObserved[r2].some(function (x) { return counts[x] === 0; })) c++;
    return c;
  }
  return { trace: trace, stepOnce: stepOnce, frontierRooms: frontierRooms, distinct: function () { return distinctSet.size; } };
}
const MEMBERS = [['wfB', 12], ['wfA', 11], ['nav', 1]];
const SINGLES = [['wfB', 12], ['wfA', 11], ['nav', 1], ['nb', 2], ['rand', 3]];
const CONFIG_IDS = ['wfB', 'wfA', 'nav', 'nb', 'rand', 'ENS-FULL', 'ENS-SHARED', 'ENS-SHARED2'];
const HORIZONS = [12, 48, 192];
const SEEDS = Array.from({length: 40}, (_, i) => 6001 + i);
const graphG = buildGraph();
assert(djb2(JSON.stringify(graphG.adj)) === '068a7f88', 'Primary graph hash mismatch');
const twinG = buildTwin(graphG);
const GRAPHS = [
  {id: 'G', adj: graphG.adj, truth: graphG.clusterIds, startOf: function (seed) { return startNode(seed); }},
  {id: 'Gprime', adj: twinG.adj, truth: twinG.clusterIds, startOf: function (seed) { return twinG.perm[startNode(seed)]; }}
];
function runShared(T, seed, adj, start) {
  const stpers = MEMBERS.map(function (m) { return makeStepper(m[0], m[1], seed, adj, start); });
  const alloc = [0, 0, 0];
  let lastIdx = -1, moved = 0;
  while (moved < T) {
    const F = stpers.map(function (s) { return s.frontierRooms(); });
    const D = stpers.map(function (s) { return s.distinct(); });
    const maxF = Math.max.apply(null, F);
    let minD = Infinity;
    for (let i = 0; i < 3; i++) if (F[i] === maxF && D[i] < minD) minD = D[i];
    let chosen = -1;
    for (let k = 1; k <= 3; k++) { const idx = (lastIdx + k) % 3; if (F[idx] === maxF && D[idx] === minD) { chosen = idx; break; } }
    assert(chosen >= 0, 'allocator found no arm');
    const batch = Math.min(4, T - moved);
    for (let b = 0; b < batch; b++) stpers[chosen].stepOnce();
    alloc[chosen] += batch; moved += batch; lastIdx = chosen;
  }
  return {traces: stpers.map(function (s) { return s.trace.slice(); }), alloc: alloc};
}

function runShared2(T, seed, adj, start) {
  const stpers = MEMBERS.map(function (m) { return makeStepper(m[0], m[1], seed, adj, start); });
  const alloc = [0, 0, 0];
  let lastIdx = -1, moved = 0;
  while (moved < T) {
    const F = stpers.map(function (s) { return s.frontierRooms(); });
    const D = stpers.map(function (s) { return s.distinct(); });
    const scores = F.map(function (f, i) { return f / D[i]; });
    const maxS = Math.max.apply(null, scores);
    const cand = [0, 1, 2].filter(function (i) { return scores[i] >= maxS - 1e-12; });
    const minA = Math.min.apply(null, cand.map(function (i) { return alloc[i]; }));
    const cand2 = cand.filter(function (i) { return alloc[i] === minA; });
    let chosen = -1;
    for (let k = 1; k <= 3; k++) { const idx = (lastIdx + k) % 3; if (cand2.indexOf(idx) >= 0) { chosen = idx; break; } }
    assert(chosen >= 0, 'density allocator found no arm');
    const batch = Math.min(4, T - moved);
    for (let b = 0; b < batch; b++) stpers[chosen].stepOnce();
    alloc[chosen] += batch; moved += batch; lastIdx = chosen;
  }
  return {traces: stpers.map(function (s) { return s.trace.slice(); }), alloc: alloc};
}
const builderB13 = buildModelFor('B13');
function visitedOrderOf(trace) {
  const seen = new Set(); const out = [];
  for (const v of trace) if (!seen.has(v)) { seen.add(v); out.push(v); }
  return out;
}
function scoreBook(bookEvidence, traceForVisited, adj, truth, seedIdx) {
  const visited = visitedOrderOf(traceForVisited);
  const labels1 = stage1dec.spectralLabels(adj, visited);
  const ariSubset = +(stage1dec.ari(visited.map(function (v) { return truth[v]; }), labels1)).toFixed(6);
  const pos = {};
  visited.forEach(function (v, i) { pos[v] = labels1[i]; });
  const labAll = new Array(48); let sg = 0;
  for (let v2 = 0; v2 < 48; v2++) labAll[v2] = (pos[v2] !== undefined) ? ('c' + pos[v2]) : ('u' + (sg++));
  const ariAll48 = +(stage1dec.ari(labAll, truth)).toFixed(6);
  const model = builderB13(bookEvidence);
  const pairs = modelPairs(model);
  const fs = scorePairs(pairs, truth);
  const donorLabel = new Array(48).fill(-1);
  for (const [room, label] of model.groups) donorLabel[room] = label;
  const RIG_REPS = 99;
  let permSum = 0, permUsed = 0;
  for (let b = 0; b < RIG_REPS; b++) {
    const perm = shuffleRooms(940000 + b * 1009 + seedIdx * 13 + 1);
    const inv = new Array(48);
    for (let old = 0; old < 48; old++) inv[perm[old]] = old;
    let correct = 0, supported = 0;
    for (const [v, u] of pairs) {
      const lv = donorLabel[inv[v]], lu = donorLabel[inv[u]];
      if (lv < 0 || lu < 0) continue;
      supported++;
      correct += Number((lv === lu) === (truth[v] === truth[u]));
    }
    if (supported > 0) { permSum += correct / supported; permUsed++; }
  }
  const rigPermMean = permUsed ? permSum / permUsed : null;
  const rigDiff = (fs.accuracy === null || fs.degenerate || rigPermMean === null) ? 0 : fs.accuracy - rigPermMean;
  return {
    distinct: visited.length, coverage: visited.length / 48,
    ariAll48: ariAll48, ariSubset: ariSubset,
    frontierAcc: fs.accuracy, frontierPairs: fs.pairs, frontierPositive: fs.positive, degenerate: fs.degenerate,
    rigPermMean: rigPermMean, rigDiff: rigDiff, rigWin: rigDiff > 0
  };
}

const SEEDS3 = Array.from({length: 40}, (_, i) => 7001 + i);
const CONFIG3 = ['wfB', 'wfA', 'nav', 'nb', 'rand', 'ENS-UNION', 'ENS-VOTE', 'wfB-ABL', 'wfA-ABL', 'nav-ABL', 'ENS-UNION-ABL', 'ENS-VOTE-ABL', 'ENS-REBUILD'];
const ABL_SALTS = [21, 22, 23];
function enteredOf(trace) {
  const seen = new Set(); const out = [];
  for (const v of trace) if (!seen.has(v)) { seen.add(v); out.push(v); }
  return out;
}
function deleteSetFor(trace, salt, seed, T) {
  const entered = enteredOf(trace);
  const ids = entered.slice();
  const rng = mulberry32(seed * 7919 + salt * 104729 + T * 131);
  for (let i = ids.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); const tmp = ids[i]; ids[i] = ids[j]; ids[j] = tmp; }
  return new Set(ids.slice(0, Math.floor(ids.length / 2)));
}
function ablatedTrace(trace, delSet) { return trace.filter(function (v) { return !delSet.has(v); }); }
function enteredIndexMap(trace) { const m = new Map(); enteredOf(trace).forEach(function (v, i) { m.set(v, i); }); return m; }
function subTraceFor(trace, k) { const idx = enteredIndexMap(trace); return trace.filter(function (v) { return idx.get(v) % 3 !== k; }); }
function copyTraceFor(trace, salt, seed, T) { return ablatedTrace(trace, deleteSetFor(trace, salt, seed, T)); }
function labLess(a, b) { const na = Number(a), nb = Number(b); if (!isNaN(na) && !isNaN(nb)) return na < nb; return String(a) < String(b); }
function alignAndVote(models) {
  const ref = models[0].groups;
  const alignedMaps = models.map(function (model, mi) {
    const out = new Map();
    if (mi === 0) { for (const [room, lab] of model.groups) out.set(room, lab); return out; }
    const counts = new Map();
    for (const [room, lab] of model.groups) {
      if (!ref.has(room)) continue;
      const k = String(lab);
      if (!counts.has(k)) counts.set(k, new Map());
      const m2 = counts.get(k); const rk = String(ref.get(room));
      const cur = m2.get(rk);
      if (cur) cur.count++; else m2.set(rk, {refLab: ref.get(room), count: 1});
    }
    const mapping = new Map();
    for (const [k, m2] of counts) {
      let best = null;
      for (const ent of m2.values()) {
        if (best === null || ent.count > best.count || (ent.count === best.count && labLess(ent.refLab, best.refLab))) best = ent;
      }
      mapping.set(k, best.refLab);
    }
    for (const [room, lab] of model.groups) {
      out.set(room, mapping.has(String(lab)) ? mapping.get(String(lab)) : ('m' + mi + '_' + lab));
    }
    return out;
  });
  const vote = new Array(48).fill(-1);
  for (let room = 0; room < 48; room++) {
    const tally = new Map();
    alignedMaps.forEach(function (mp, mi) {
      if (!mp.has(room)) return;
      const lab = mp.get(room); const k = String(lab);
      const cur = tally.get(k);
      if (cur) cur.count++; else tally.set(k, {lab: lab, count: 1, firstMi: mi});
    });
    if (!tally.size) { vote[room] = -1; continue; }
    let best = null;
    for (const ent of tally.values()) {
      if (best === null || ent.count > best.count || (ent.count === best.count && (ent.firstMi < best.firstMi || (ent.firstMi === best.firstMi && labLess(ent.lab, best.lab))))) best = ent;
    }
    vote[room] = best.lab;
  }
  return vote;
}
function scoreVote(traceForVisited, pairsModel, voteLabels, adj, truth, seedIdx) {
  const visited = visitedOrderOf(traceForVisited);
  const labels1 = stage1dec.spectralLabels(adj, visited);
  const ariSubset = +(stage1dec.ari(visited.map(function (v) { return truth[v]; }), labels1)).toFixed(6);
  const pos = {};
  visited.forEach(function (v, i) { pos[v] = labels1[i]; });
  const labAll = new Array(48); let sg = 0;
  for (let v2 = 0; v2 < 48; v2++) labAll[v2] = (pos[v2] !== undefined) ? ('c' + pos[v2]) : ('u' + (sg++));
  const ariAll48 = +(stage1dec.ari(labAll, truth)).toFixed(6);
  const pairs = modelPairs(pairsModel);
  let correct = 0, positive = 0;
  for (const [v, u] of pairs) {
    const actual = truth[v] === truth[u];
    const pred = voteLabels[v] === voteLabels[u];
    positive += Number(actual);
    correct += Number(actual === pred);
  }
  const degenerate = positive === 0 || positive === pairs.length;
  const accuracy = pairs.length ? correct / pairs.length : null;
  const RIG_REPS = 99;
  let permSum = 0, permUsed = 0;
  for (let b = 0; b < RIG_REPS; b++) {
    const perm = shuffleRooms(940000 + b * 1009 + seedIdx * 13 + 1);
    const inv = new Array(48);
    for (let old = 0; old < 48; old++) inv[perm[old]] = old;
    let c2 = 0, supported = 0;
    for (const [v, u] of pairs) {
      const lv = voteLabels[inv[v]], lu = voteLabels[inv[u]];
      if (lv === -1 || lu === -1) continue;
      supported++;
      c2 += Number((lv === lu) === (truth[v] === truth[u]));
    }
    if (supported > 0) { permSum += c2 / supported; permUsed++; }
  }
  const rigPermMean = permUsed ? permSum / permUsed : null;
  const rigDiff = (accuracy === null || degenerate || rigPermMean === null) ? 0 : accuracy - rigPermMean;
  return {
    distinct: visited.length, coverage: visited.length / 48,
    ariAll48: ariAll48, ariSubset: ariSubset,
    frontierAcc: accuracy, frontierPairs: pairs.length, frontierPositive: positive, degenerate: degenerate,
    rigPermMean: rigPermMean, rigDiff: rigDiff, rigWin: rigDiff > 0
  };
}

const SEEDS4 = Array.from({length: 40}, (_, i) => 9001 + i);
const BUDGETS = [36, 144];
const CONFIG4 = ['wfB', 'wfA', 'nav', 'nb', 'rand', 'wfB-BVOTE', 'wfA-BVOTE', 'nav-BVOTE', 'wfB-SUBVOTE', 'wfB-COPY1-ABL', 'wfB-COPY3-REBUILD'];
function runSwitch(seed, adj, start, B, mode) {
  var counts = new Array(48).fill(0), disc = new Array(48).fill(-1), dc = 0;
  var doorsObserved = {};
  var trace = [start]; counts[start] = 1;
  var distinctSet = new Set([start]);
  function discover(node) {
    if (disc[node] < 0) disc[node] = dc++;
    if (!doorsObserved[node]) doorsObserved[node] = adj[node].slice();
    var nb0 = adj[node];
    for (var i0 = 0; i0 < nb0.length; i0++) if (disc[nb0[i0]] < 0) disc[nb0[i0]] = dc++;
  }
  discover(start);
  var cur = start, prev = -1;
  function navRule(nbrs, step, salt) {
    var mn = Infinity;
    for (var i2 = 0; i2 < nbrs.length; i2++) if (counts[nbrs[i2]] < mn) mn = counts[nbrs[i2]];
    var tied = nbrs.filter(function (x) { return counts[x] === mn; });
    tied.sort(function (a, b) { return disc[a] - disc[b]; });
    return tied[choiceIndex(seed, step, salt, tied.length)];
  }
  function stepWith(policy, salt, step) {
    var nbrs = adj[cur], next;
    if (policy === 'wfA' || policy === 'wfB') {
      var unvisited = nbrs.filter(function (x) { return counts[x] === 0; });
      if (unvisited.length) {
        if (policy === 'wfB') {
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
        var sources = entered.filter(function (room) { return doorsObserved[room].some(function (x) { return counts[x] === 0; }); });
        if (!sources.length) {
          next = navRule(nbrs, step, salt);
        } else if (policy === 'wfA') {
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
                if (candD < distB[pn] || (candD === distB[pn] && srcDisc[roomP] > srcDisc[pn])) { distB[pn] = candD; srcDisc[pn] = srcDisc[roomP]; changed = true; }
              }
            }
          }
          var candsB = nbrs.filter(function (x) { return counts[x] > 0; });
          candsB.sort(function (a, b) { return (distB[a] - distB[b]) || (srcDisc[b] - srcDisc[a]) || (counts[a] - counts[b]) || (disc[a] - disc[b]); });
          var k0 = candsB[0];
          var tiedB = candsB.filter(function (x) { return distB[x] === distB[k0] && srcDisc[x] === srcDisc[k0] && counts[x] === counts[k0] && disc[x] === disc[k0]; });
          next = tiedB[choiceIndex(seed, step, salt, tiedB.length)];
        }
      }
    } else {
      next = navRule(nbrs, step, salt);
    }
    counts[next]++; trace.push(next); distinctSet.add(next); prev = cur; cur = next; discover(cur);
  }
  const ORDER = [['wfB', 12], ['wfA', 11], ['nav', 1]];
  const gains = [null, null, null];
  const tried = [false, false, false];
  let globalStep = 0, batchIdx = 0, lastIdx = -1;
  while (globalStep < B) {
    let idx;
    if (mode === 'fixed') {
      idx = batchIdx % 3;
    } else if (!tried[0] || !tried[1] || !tried[2]) {
      idx = tried.findIndex(function (t) { return !t; });
    } else {
      const best = Math.max.apply(null, gains);
      idx = -1;
      for (let k = 1; k <= 3; k++) { const cand = (lastIdx + k) % 3; if (gains[cand] === best) { idx = cand; break; } }
    }
    const before = distinctSet.size;
    const batch = Math.min(12, B - globalStep);
    for (let b = 0; b < batch; b++) { stepWith(ORDER[idx][0], ORDER[idx][1], globalStep); globalStep++; }
    gains[idx] = distinctSet.size - before;
    tried[idx] = true; lastIdx = idx; batchIdx++;
  }
  return trace;
}
function diffStart(seed, k) { return Math.floor(mulberry32(seed * 131 + 7 + k * 1009)() * 48); }
const rowsOut = {};
for (const graph of GRAPHS) {
  rowsOut[graph.id] = {};
  for (let seedIdx = 0; seedIdx < SEEDS4.length; seedIdx++) {
    const seed = SEEDS4[seedIdx];
    const start = graph.startOf(seed);
    const full144 = {};
    for (const [policy, salt] of SINGLES) full144[policy] = traceFor(policy, salt, seed, graph.adj, start, 144);
    const diffStarts = [0, 1, 2].map(function (k) { return graph.id === 'G' ? diffStart(seed, k) : twinG.perm[diffStart(seed, k)]; });
    const diffFull = MEMBERS.map(function (m, i) { return traceFor(m[0], m[1], seed, graph.adj, diffStarts[i], 144); });
    for (const B of BUDGETS) {
      const key = String(B);
      if (!rowsOut[graph.id][key]) rowsOut[graph.id][key] = {};
      for (const cid of CONFIG4) if (!rowsOut[graph.id][key][cid]) rowsOut[graph.id][key][cid] = [];
      const push = function (cid, row) { rowsOut[graph.id][key][cid].push(Object.assign({seed: seed}, row)); };
      const books = {};
      SINGLES.forEach(function ([policy]) {
        const tr = full144[policy].slice(0, B + 1);
        books[policy] = evidence(tr, graph.adj);
        push(policy, scoreBook(books[policy], tr, graph.adj, graph.truth, seedIdx));
      });
      for (const [policy] of MEMBERS) {
        const tr = full144[policy].slice(0, B + 1);
        const book = books[policy];
        const m13 = builderB13(book);
        const m11 = buildModelFor('B11')(book);
        const m15 = buildModelFor('B15')(book);
        const voteLabels = alignAndVote([m13, m11, m15]);
        push(policy + '-BVOTE', scoreVote(tr, m13, voteLabels, graph.adj, graph.truth, seedIdx));
      }
      const wfBTrace = full144.wfB.slice(0, B + 1);
      const wfBBook = books.wfB;
      const wfB13 = builderB13(wfBBook);
      const subModels = [wfB13];
      for (let k = 0; k < 3; k++) {
        const subTr = subTraceFor(wfBTrace, k);
        assert(subTr.length <= wfBTrace.length, 'subset longer than full trace');
        subModels.push(builderB13(evidence(subTr, graph.adj)));
      }
      push('wfB-SUBVOTE', scoreVote(wfBTrace, wfB13, alignAndVote(subModels), graph.adj, graph.truth, seedIdx));
      const copyTraces = [31, 32, 33].map(function (salt) { return copyTraceFor(wfBTrace, salt, seed, B); });
      push('wfB-COPY1-ABL', scoreBook(evidence(copyTraces[0], graph.adj), copyTraces[0], graph.adj, graph.truth, seedIdx));
      const unionTrace = copyTraces.reduce(function (a, b) { return a.concat(b); }, []);
      const unionEntered = new Set(enteredOf(unionTrace));
      assert(copyTraces[0].every(function (v) { return unionEntered.has(v); }), 'union missing copy0 room');
      push('wfB-COPY3-REBUILD', scoreBook(evidence(unionTrace, graph.adj), unionTrace, graph.adj, graph.truth, seedIdx));
    }
  }
}
function contrast(rowsA, rowsB, field) {
  const diffs = []; let wins = 0, losses = 0, ties = 0;
  for (let i = 0; i < rowsA.length; i++) {
    const a = rowsA[i][field], b = rowsB[i][field];
    if (a === null || a === undefined || b === null || b === undefined) continue;
    const d = a - b; diffs.push(d);
    if (d > 0) wins++; else if (d < 0) losses++; else ties++;
  }
  const m = meanOf(diffs); const sd = sdOf(diffs);
  return {n: diffs.length, wins: wins, losses: losses, ties: ties, meanDiff: m, dz: sd ? m / sd : null};
}
const TEST_LIST = ['wfB-BVOTE', 'wfA-BVOTE', 'nav-BVOTE', 'wfB-SUBVOTE', 'wfB-COPY1-ABL', 'wfB-COPY3-REBUILD'];
const EXTRA_COMP = {'wfA-BVOTE': ['wfA'], 'nav-BVOTE': ['nav'], 'wfB-COPY3-REBUILD': ['wfB-COPY1-ABL']};
const summary = {};
const contrasts = {};
for (const graph of GRAPHS) {
  summary[graph.id] = {}; contrasts[graph.id] = {};
  for (const B of BUDGETS) {
    const key = String(B);
    summary[graph.id][key] = {};
    for (const cid of CONFIG4) {
      const rows = rowsOut[graph.id][key][cid];
      summary[graph.id][key][cid] = {
        distinctMean: meanOf(rows.map(function (r) { return r.distinct; })),
        coverageMean: meanOf(rows.map(function (r) { return r.coverage; })),
        ariAll48Mean: meanOf(rows.map(function (r) { return r.ariAll48; })),
        ariSubsetMean: meanOf(rows.map(function (r) { return r.ariSubset; })),
        frontierAccMean: meanOf(rows.map(function (r) { return r.frontierAcc; })),
        frontierEligible: rows.filter(function (r) { return r.frontierAcc !== null && !r.degenerate; }).length,
        frontierDegenerate: rows.filter(function (r) { return r.degenerate; }).length,
        frontierPairsMean: meanOf(rows.map(function (r) { return r.frontierPairs; })),
        rigWins: rows.filter(function (r) { return r.rigWin; }).length,
        rigDiffMean: meanOf(rows.map(function (r) { return r.rigDiff; }))
      };
    }
    contrasts[graph.id][key] = {};
    for (const ens of TEST_LIST) {
      contrasts[graph.id][key][ens] = {};
      for (const field of ['frontierAcc', 'ariAll48']) {
        contrasts[graph.id][key][ens][field] = {};
        for (const m of ['wfB', 'wfA', 'nav'].concat(EXTRA_COMP[ens] || [])) {
          contrasts[graph.id][key][ens][field]['vs_' + m] = contrast(rowsOut[graph.id][key][ens], rowsOut[graph.id][key][m], field);
        }
        const ensRows = rowsOut[graph.id][key][ens];
        const bestRows = ensRows.map(function (r, i) {
          const vals = ['wfB', 'wfA', 'nav'].map(function (m) { return rowsOut[graph.id][key][m][i][field]; }).filter(function (x) { return x !== null && x !== undefined; });
          return vals.length ? {[field]: Math.max.apply(null, vals)} : {[field]: null};
        });
        contrasts[graph.id][key][ens][field]['vs_bestSinglePerSeed'] = contrast(ensRows, bestRows, field);
      }
    }
  }
}
const ledger = {
  scope: 'Stage 1.5 BONUS 5 cheap-diversity pilot (seeds 9001-9040; total budgets 36/144 steps for every config; builder fusion + evidence-subset fusion + book-copy redundancy at zero extra exploration steps; report-only, no gate, no claim).',
  draft: 'stage1.5-bonus5-cheap-diversity-DRAFT.md',
  seeds: SEEDS4, budgets: BUDGETS,
  adjHash: djb2(JSON.stringify(graphG.adj)), twinAdjHash: djb2(JSON.stringify(twinG.adj)),
  sourceHash: djb2(source),
  members: MEMBERS.map(function (m) { return m[0] + ' salt ' + m[1]; }),
  configs: CONFIG4,
  audits: {graphHash: true, subsetNoLongerThanFullAsserted: true, unionSupersetCopy0Asserted: true},
  summary: summary,
  contrasts: contrasts,
  rows: rowsOut
};
const canonical = djb2(JSON.stringify(ledger));
ledger.canonicalHash = canonical;
return ledger;
