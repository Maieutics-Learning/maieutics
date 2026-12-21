// Stage 1.5 BONUS 1.5-6 understanding pilot sweep (REPORT-ONLY; see stage1.5-understanding-pilot-DRAFT.md v3 + stage1.5-understanding-addendum.md + addendum2-ceiling).
// Owner-approved 2026-12-21. Configs A 48/6x8, B 96/3x32, C 192/6x32; partials {0.5N,1N,2N}; explorers wfA/nb/rand x builders BVOTE/B13; seeds 20001-20040 exploratory (never gate-reused).
// Head = fusedv2 calibration sweep head verbatim with surgical N-generalisation (global NCUR replaces hardcoded 48 in stepper/scoring/vote/shuffleRooms; graph module parameterised per config). Tail = U/N probe battery with lesions. Parse-checked constructed-only; NOT RUN at build.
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
let NCUR = 48;
function makeGraphModule(N, PC, MB) {
  return new Function(
    'const N=' + N + ', PER_CLUSTER=' + PC + ', P_IN=.22, P_OUT=.022, MASTER_BASE=' + MB + ', TWIN_SEED=20261216;\n' +
    section('mulberry32', 'comb2') + '\nreturn {buildGraph,buildTwin,runArm,startNode,mulberry32,djb2,choiceIndex};'
  )();
}
const GM0 = makeGraphModule(48, 16, 20261214);
const mulberry32 = GM0.mulberry32, djb2 = GM0.djb2, choiceIndex = GM0.choiceIndex;
let runArm = GM0.runArm;
function runArmWF(seed, adj, arm, salt, start, steps) {
  // v0.9 draft section 2 verbatim: mouse-side counts/disc/doorsObserved only; discover() as runArm.
  var counts = new Array(NCUR).fill(0), disc = new Array(NCUR).fill(-1), dc = 0;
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
      for (var r = 0; r < NCUR; r++) if (counts[r] > 0) entered.push(r);
      var sources = entered.filter(function (room) {
        return doorsObserved[room].some(function (x) { return counts[x] === 0; });
      });
      if (!sources.length) {
        next = navRule(nbrs, step);
      } else if (arm === 'wfA') {
        var td = new Array(NCUR).fill(Infinity), queue = [];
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
        var distB = new Array(NCUR).fill(Infinity), srcDisc = new Array(NCUR).fill(-1);
        sources.forEach(function (s) { distB[s] = 0; srcDisc[s] = disc[s]; });
        var changed = true, passes = 0;
        while (changed && passes < NCUR) {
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
  const ids = Array.from({length: NCUR}, (_, i) => i);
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
  var counts = new Array(NCUR).fill(0), disc = new Array(NCUR).fill(-1), dc = 0;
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
        for (var r = 0; r < NCUR; r++) if (counts[r] > 0) entered.push(r);
        var sources = entered.filter(function (room) { return doorsObserved[room].some(function (x) { return counts[x] === 0; }); });
        if (!sources.length) {
          next = navRule(nbrs, step);
        } else if (policy === 'wfA') {
          var td = new Array(NCUR).fill(Infinity), queue = [];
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
          var distB = new Array(NCUR).fill(Infinity), srcDisc = new Array(NCUR).fill(-1);
          sources.forEach(function (s) { distB[s] = 0; srcDisc[s] = disc[s]; });
          var changed = true, passes = 0;
          while (changed && passes < NCUR) {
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
    for (var r2 = 0; r2 < NCUR; r2++) if (counts[r2] > 0 && doorsObserved[r2].some(function (x) { return counts[x] === 0; })) c++;
    return c;
  }
  return { trace: trace, stepOnce: stepOnce, frontierRooms: frontierRooms, distinct: function () { return distinctSet.size; } };
}
const MEMBERS = [['wfB', 12], ['wfA', 11], ['nav', 1]];
const SINGLES = [['wfB', 12], ['wfA', 11], ['nav', 1], ['nb', 2], ['rand', 3]];
const CONFIG_IDS = ['wfB', 'wfA', 'nav', 'nb', 'rand', 'ENS-FULL', 'ENS-SHARED', 'ENS-SHARED2'];
const HORIZONS = [12, 48, 192];
const SEEDS = Array.from({length: 40}, (_, i) => 6001 + i);
const GRAPHS = []; // pilot: per-config graphs built in tail via makeGraphModule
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
  const labAll = new Array(NCUR); let sg = 0;
  for (let v2 = 0; v2 < NCUR; v2++) labAll[v2] = (pos[v2] !== undefined) ? ('c' + pos[v2]) : ('u' + (sg++));
  const ariAll48 = +(stage1dec.ari(labAll, truth)).toFixed(6);
  const model = builderB13(bookEvidence);
  const pairs = modelPairs(model);
  const fs = scorePairs(pairs, truth);
  const donorLabel = new Array(NCUR).fill(-1);
  for (const [room, label] of model.groups) donorLabel[room] = label;
  const RIG_REPS = 99;
  let permSum = 0, permUsed = 0;
  for (let b = 0; b < RIG_REPS; b++) {
    const perm = shuffleRooms(940000 + b * 1009 + seedIdx * 13 + 1);
    const inv = new Array(NCUR);
    for (let old = 0; old < NCUR; old++) inv[perm[old]] = old;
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
    distinct: visited.length, coverage: visited.length / NCUR,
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
  const vote = new Array(NCUR).fill(-1);
  for (let room = 0; room < NCUR; room++) {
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
  const labAll = new Array(NCUR); let sg = 0;
  for (let v2 = 0; v2 < NCUR; v2++) labAll[v2] = (pos[v2] !== undefined) ? ('c' + pos[v2]) : ('u' + (sg++));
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
    const inv = new Array(NCUR);
    for (let old = 0; old < NCUR; old++) inv[perm[old]] = old;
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
    distinct: visited.length, coverage: visited.length / NCUR,
    ariAll48: ariAll48, ariSubset: ariSubset,
    frontierAcc: accuracy, frontierPairs: pairs.length, frontierPositive: positive, degenerate: degenerate,
    rigPermMean: rigPermMean, rigDiff: rigDiff, rigWin: rigDiff > 0
  };
}
const SEEDS_CALIB = Array.from({length: 40}, (_, i) => 12001 + i);
// ===== BONUS 1.5-6 understanding pilot tail (report-only) =====
const CONFIGS6 = [
  {id:'A', N:48, PC:8, K:6, MB:20261221},
  {id:'B', N:96, PC:32, K:3, MB:20261222},
  {id:'C', N:192, PC:32, K:6, MB:20261223}
];
const PARTIALS6 = [0.5, 1, 2];
const SEEDS6 = Array.from({length: 40}, (_, i) => 20001 + i);
const EXPL6 = [['wfA', 11], ['nb', 2], ['rand', 3]];
function adjSets(adj) { return adj.map(function (a) { return new Set(a); }); }
function bfsDist(adjList, target, N, blocked) {
  const dist = new Array(N).fill(Infinity); dist[target] = 0;
  const q = [target];
  for (let qi = 0; qi < q.length; qi++) {
    const v = q[qi];
    for (const u of adjList[v]) { if (blocked && blocked.has(u)) continue; if (dist[u] === Infinity) { dist[u] = dist[v] + 1; q.push(u); } }
  }
  return dist;
}
function articulationPoints(adjList, N) {
  const disc = new Array(N).fill(-1), low = new Array(N).fill(0), parent = new Array(N).fill(-1), ap = new Set();
  let timer = 0;
  function dfs(u) {
    disc[u] = low[u] = timer++; let children = 0;
    for (const v of adjList[u]) {
      if (disc[v] === -1) { children++; parent[v] = u; dfs(v); low[u] = Math.min(low[u], low[v]); if (parent[u] === -1 && children > 1) ap.add(u); if (parent[u] !== -1 && low[v] >= disc[u]) ap.add(u); }
      else if (v !== parent[u]) low[u] = Math.min(low[u], disc[v]);
    }
  }
  for (let s = 0; s < N; s++) if (disc[s] === -1) { parent[s] = -2; dfs(s); parent[s] = -1; }
  return ap;
}
function betweenness(adjList, N) {
  const cb = new Array(N).fill(0);
  for (let s = 0; s < N; s++) {
    const S = [], P = Array.from({length: N}, function () { return []; });
    const sigma = new Array(N).fill(0); sigma[s] = 1;
    const dist = new Array(N).fill(-1); dist[s] = 0;
    const Q = [s];
    for (let qi = 0; qi < Q.length; qi++) {
      const v = Q[qi]; S.push(v);
      for (const w of adjList[v]) {
        if (dist[w] < 0) { dist[w] = dist[v] + 1; Q.push(w); }
        if (dist[w] === dist[v] + 1) { sigma[w] += sigma[v]; P[w].push(v); }
      }
    }
    const delta = new Array(N).fill(0);
    while (S.length) {
      const w = S.pop();
      for (const v of P[w]) delta[v] += (sigma[v] / sigma[w]) * (1 + delta[w]);
      if (w !== s) cb[w] += delta[w];
    }
  }
  return cb;
}
function spearman(xs, ys) {
  function ranks(a) { const idx = a.map(function (v, i) { return [v, i]; }).sort(function (x, y) { return x[0] - y[0]; }); const r = new Array(a.length); for (let i = 0; i < idx.length; i++) r[idx[i][1]] = i; return r; }
  const rx = ranks(xs), ry = ranks(ys), n = xs.length;
  const mx = rx.reduce(function (a, b) { return a + b; }, 0) / n, my = ry.reduce(function (a, b) { return a + b; }, 0) / n;
  let num = 0, dx = 0, dy = 0;
  for (let i = 0; i < n; i++) { num += (rx[i] - mx) * (ry[i] - my); dx += (rx[i] - mx) ** 2; dy += (ry[i] - my) ** 2; }
  return (dx && dy) ? num / Math.sqrt(dx * dy) : null;
}
function labelsFromModel(model, N) {
  const lab = new Array(N).fill('u');
  for (const [room, l] of model.groups) lab[room] = String(l);
  return lab;
}
function alignMaps(models) {
  const ref = models[0].groups;
  return models.map(function (model, mi) {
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
      for (const ent of m2.values()) { if (best === null || ent.count > best.count || (ent.count === best.count && labLess(ent.refLab, best.refLab))) best = ent; }
      mapping.set(k, best.refLab);
    }
    for (const [room, lab] of model.groups) out.set(room, mapping.has(String(lab)) ? mapping.get(String(lab)) : ('m' + mi + '_' + lab));
    return out;
  });
}
function predClusters(labels, visitedSet, adj, N) {
  const pc = new Array(N);
  for (let r = 0; r < N; r++) {
    if (labels[r] !== 'u') { pc[r] = labels[r]; continue; }
    const tally = new Map();
    for (const v of adj[r]) if (visitedSet.has(v) && labels[v] !== 'u') tally.set(labels[v], (tally.get(labels[v]) || 0) + 1);
    let best = 'u', bestC = 0;
    for (const [lab, c] of tally) if (c > bestC || (c === bestC && labLess(lab, best))) { best = lab; bestC = c; }
    pc[r] = best;
  }
  return pc;
}
function predAdjFrom(pc, visitedSet, adj, N, useClusters) {
  const sets = Array.from({length: N}, function () { return new Set(); });
  function add(a, b) { sets[a].add(b); sets[b].add(a); }
  for (const v of visitedSet) for (const u of adj[v]) add(v, u);
  if (useClusters) {
    const byCl = new Map();
    for (let r = 0; r < N; r++) { if (pc[r] === 'u') continue; if (!byCl.has(pc[r])) byCl.set(pc[r], []); byCl.get(pc[r]).push(r); }
    for (const rooms of byCl.values()) for (let i = 0; i < rooms.length; i++) for (let j = i + 1; j < rooms.length; j++) add(rooms[i], rooms[j]);
  }
  return sets.map(function (s) { return [...s]; });
}
function shuffledLabels(labels, seedVal, N) {
  const perm = shuffleRooms(seedVal);
  const out = new Array(N);
  for (let r = 0; r < N; r++) out[r] = labels[perm[r]];
  return out;
}
function walkRoute(source, target, trueAdjList, predDist, blocked, cap) {
  let cur = source, steps = 0, prev = -1;
  const seen = new Set([source]);
  while (cur !== target && steps < cap) {
    let best = -1, bestD = Infinity;
    for (const nb of trueAdjList[cur]) {
      if (blocked && blocked.has(nb)) continue;
      const d = predDist[nb];
      if (d < bestD || (d === bestD && (best < 0 || nb < best))) { best = nb; bestD = d; }
    }
    if (best < 0) break;
    prev = cur; cur = best; steps++; seen.add(cur);
    if (steps > cap) break;
  }
  return {success: cur === target, steps: steps};
}
const ledger6 = {
  scope: 'Stage 1.5 BONUS 1.5-6 understanding pilot (REPORT-ONLY; owner-approved 2026-12-21). Configs A/B/C x partials {0.5N,1N,2N} x explorers wfA/nb/rand x builders BVOTE/B13; seeds 20001-20040 exploratory; probes U1/U6 grouping+edge/common-neighbour (face-value, descriptive), U2 route regret, U3 one-shot (B13 subset), U4 twin transfer (1N subset), U5 bridge-vs-hub, N1 compositional 2-3hop, N2 coherence, N4 evidence surgery (B13 subset), N5 blocked-reroute, N6 partial-remap twin (1N subset), N7 agreement calibration (BVOTE); lesions shuffled/majority/evidence-only. No gate, no claim.',
  draft: 'stage1.5-understanding-pilot-DRAFT.md',
  memos: ['stage1.5-scaleup-design-memo.md', 'stage1.5-use-battery-design.md', 'stage1.5-understanding-addendum.md', 'stage1.5-understanding-addendum2-ceiling.md'],
  sourceHash: null, graphs: {}, rows: [], surgeries: []
};
for (const cfg of CONFIGS6) {
  NCUR = cfg.N;
  const GM = makeGraphModule(cfg.N, cfg.PC, cfg.MB);
  runArm = GM.runArm;
  const graph = GM.buildGraph();
  const twin = GM.buildTwin(graph);
  const adj = graph.adj, truth = graph.clusterIds;
  const tSets = adjSets(adj);
  const apTrue = articulationPoints(adj, cfg.N);
  const betw = betweenness(adj, cfg.N);
  const maxBetw = betw.indexOf(Math.max.apply(null, betw));
  const rngG = mulberry32(cfg.MB * 31 + 7);
  const swapRooms = new Set();
  while (swapRooms.size < Math.floor(cfg.N * 0.1)) swapRooms.add(Math.floor(rngG() * cfg.N));
  const swapArr = [...swapRooms];
  const remappedTwinAdj = twin.adj.map(function (a) { return a.slice(); });
  const swapTwin = swapArr.map(function (v) { return twin.perm[v]; });
  for (let i = 0; i + 1 < swapTwin.length; i += 2) {
    const a1 = swapTwin[i], a2 = swapTwin[i + 1];
    remappedTwinAdj[a1] = twin.adj[a2].slice(); remappedTwinAdj[a2] = twin.adj[a1].slice();
  }
  ledger6.graphs[cfg.id] = {
    N: cfg.N, PC: cfg.PC, K: cfg.K, masterBase: cfg.MB,
    adjHash: djb2(JSON.stringify(adj)), twinAdjHash: djb2(JSON.stringify(twin.adj)),
    edges: adj.reduce(function (s, a) { return s + a.length; }, 0) / 2,
    degMean: adj.reduce(function (s, a) { return s + a.length; }, 0) / cfg.N,
    articulationCount: apTrue.size, topBetweennessNode: maxBetw,
    remappedRooms: swapArr.length
  };
  for (let pi = 0; pi < PARTIALS6.length; pi++) {
    const T = Math.round(PARTIALS6[pi] * cfg.N);
    for (const [policy, salt] of EXPL6) {
      for (let seedIdx = 0; seedIdx < SEEDS6.length; seedIdx++) {
        const seed = SEEDS6[seedIdx];
        const start = GM.startNode(seed);
        const trace = traceFor(policy, salt, seed, adj, start, T);
        const visitedSet = new Set(trace);
        const visitedOrder = [...visitedSet];
        const unvisited = [];
        for (let r = 0; r < cfg.N; r++) if (!visitedSet.has(r)) unvisited.push(r);
        const book = evidence(trace, adj);
        const m13 = builderB13(book);
        const m11 = buildModelFor('B11')(book);
        const m15 = buildModelFor('B15')(book);
        const aligned = alignMaps([m13, m11, m15]);
        const vote = alignAndVote([m13, m11, m15]);
        const labelsByBuilder = {BVOTE: vote.map(function (v) { return v === -1 ? 'u' : String(v); }), B13: labelsFromModel(m13, cfg.N)};
        const pairs13 = modelPairs(m13);
        const rngSeat = mulberry32(seed * 104729 + pi * 1009 + salt * 131 + cfg.N);
        const obsNbrs = function (r) { const s = new Set(); if (visitedSet.has(r)) for (const u of adj[r]) s.add(u); for (const v of adj[r]) if (visitedSet.has(v)) { /* door from neighbour side */ } return s; };
        const inObs = function (a, b) { return (visitedSet.has(a) && tSets[a].has(b)) || (visitedSet.has(b) && tSets[b].has(a)); };
        const shareObsNbr = function (a, b) {
          const na = new Set();
          if (visitedSet.has(a)) for (const u of adj[a]) na.add(u);
          for (const v of adj[a]) if (visitedSet.has(v)) for (const u of adj[v]) if (u === b) na.add(v);
          return adj[b].some(function (v) { return na.has(v) && visitedSet.has(v); }) || adj[a].some(function (v) { return visitedSet.has(v) && tSets[v].has(b); });
        };
        const heldPairs = [];
        for (let a = 0; a < cfg.N; a++) for (let b = a + 1; b < cfg.N; b++) if (!visitedSet.has(a) || !visitedSet.has(b)) heldPairs.push([a, b]);
        const maxPairs = 4000;
        const sampledPairs = heldPairs.length <= maxPairs ? heldPairs : Array.from({length: maxPairs}, function () { return heldPairs[Math.floor(rngSeat() * heldPairs.length)]; });
        const row = {config: cfg.id, partial: PARTIALS6[pi], T: T, explorer: policy, seed: seed, distinct: visitedSet.size, heldPairs: heldPairs.length};
        for (const bname of ['BVOTE', 'B13']) {
          const labels = labelsByBuilder[bname];
          const pcI = predClusters(labels, visitedSet, adj, cfg.N);
          const labShuf = shuffledLabels(labels, 770000 + seedIdx * 13 + pi * 101 + salt, cfg.N);
          const pcS = predClusters(labShuf, visitedSet, adj, cfg.N);
          const predAdjI = predAdjFrom(pcI, visitedSet, adj, cfg.N, true);
          const predAdjS = predAdjFrom(pcS, visitedSet, adj, cfg.N, true);
          const predAdjE = predAdjFrom(pcI, visitedSet, adj, cfg.N, false);
          const predSetsI = predAdjI.map(function (a) { return new Set(a); });
          const acc = function (fn) { let ok = 0; for (const [a, b] of sampledPairs) if (fn(a, b)) ok++; return sampledPairs.length ? ok / sampledPairs.length : null; };
          const sameI = function (a, b) { return pcI[a] !== 'u' && pcI[a] === pcI[b]; };
          const sameS = function (a, b) { return pcS[a] !== 'u' && pcS[a] === pcS[b]; };
          const truthEdge = function (a, b) { return tSets[a].has(b); };
          const truthCommon = function (a, b) { return adj[a].some(function (v) { return tSets[b].has(v); }); };
          row[bname + '_U1_intact'] = acc(function (a, b) { return sameI(a, b) === truthEdge(a, b); });
          row[bname + '_U1_shuffled'] = acc(function (a, b) { return sameS(a, b) === truthEdge(a, b); });
          row[bname + '_U1_majority'] = acc(function (a, b) { return true === truthEdge(a, b); });
          row[bname + '_U1_evidenceOnly'] = acc(function (a, b) { return shareObsNbr(a, b) === truthEdge(a, b); });
          row[bname + '_U6_intact'] = acc(function (a, b) { return (sameI(a, b) || shareObsNbr(a, b)) === truthCommon(a, b); });
          row[bname + '_U6_shuffled'] = acc(function (a, b) { return (sameS(a, b) || shareObsNbr(a, b)) === truthCommon(a, b); });
          let cohSum = 0;
          for (const [a, b] of sampledPairs) {
            const f1 = sameI(a, b), f2 = shareObsNbr(a, b);
            const f3 = predSetsI[a].has(b) || adj[a].some(function (v) { return predSetsI[v].has(b); });
            cohSum += ((f1 === f2) + (f1 === f3) + (f2 === f3)) / 3;
          }
          row[bname + '_N2_coherence'] = sampledPairs.length ? cohSum / sampledPairs.length : null;
          let n1ok = 0, n1n = 0;
          for (let t3 = 0; t3 < 200; t3++) {
            const s = visitedOrder[Math.floor(rngSeat() * visitedOrder.length)];
            const tg = visitedOrder[Math.floor(rngSeat() * visitedOrder.length)];
            if (s === tg || !unvisited.length) continue;
            const truth2 = adj[s].some(function (m) { return !visitedSet.has(m) && tSets[m].has(tg); });
            const pred2 = adj[s].some(function (m) { return !visitedSet.has(m) && predSetsI[m].has(tg); }) || predSetsI[s].has(tg);
            n1n++; if (truth2 === pred2) n1ok++;
          }
          row[bname + '_N1_2hop'] = n1n ? n1ok / n1n : null;
          const targets = [];
          for (let t2 = 0; t2 < 5; t2++) targets.push(Math.floor(rngSeat() * cfg.N));
          const blockedSet = new Set([maxBetw]);
          const routeStats = function (predAdjList, blocked) {
            let reg = 0, succ = 0, cnt = 0;
            for (const tg of targets) {
              if (tg === start) continue;
              const pd = bfsDist(predAdjList, tg, cfg.N, null);
              const td = bfsDist(adj, tg, cfg.N, blocked);
              if (td[start] === Infinity) continue;
              const w = walkRoute(start, tg, adj, pd, blocked, 3 * cfg.N);
              cnt++; if (w.success) { succ++; reg += Math.max(0, w.steps - td[start]); } else reg += 3 * cfg.N;
            }
            return {meanRegret: cnt ? reg / cnt : null, successRate: cnt ? succ / cnt : null};
          };
          const rI = routeStats(predAdjI, null), rS = routeStats(predAdjS, null), rE = routeStats(predAdjE, null);
          row[bname + '_U2_regret_intact'] = rI.meanRegret; row[bname + '_U2_regret_shuffled'] = rS.meanRegret; row[bname + '_U2_regret_evidenceOnly'] = rE.meanRegret;
          row[bname + '_U2_success_intact'] = rI.successRate;
          const rB = routeStats(predAdjI, blockedSet);
          row[bname + '_N5_blockedRegret_intact'] = rB.meanRegret; row[bname + '_N5_blockedSuccess_intact'] = rB.successRate;
          const bridgeScore = new Array(cfg.N).fill(0), hubScore = new Array(cfg.N).fill(0);
          for (let v = 0; v < cfg.N; v++) {
            const nbrs = visitedSet.has(v) ? adj[v] : adj[v].filter(function (u) { return visitedSet.has(u); });
            const clus = new Set();
            for (const u of nbrs) { if (pcI[u] !== 'u') clus.add(pcI[u]); if (pcI[u] === pcI[v] && pcI[v] !== 'u') hubScore[v]++; }
            bridgeScore[v] = clus.size;
          }
          row[bname + '_U5_bridgeSpearman'] = spearman(bridgeScore, betw);
          row[bname + '_U5_hubSpearman'] = spearman(hubScore, betw);
          let topB = 0; for (let v = 1; v < cfg.N; v++) if (bridgeScore[v] > bridgeScore[topB]) topB = v;
          let topH = 0; for (let v = 1; v < cfg.N; v++) if (hubScore[v] > hubScore[topH]) topH = v;
          row[bname + '_U5_bridgeTop1Articulation'] = apTrue.has(topB) ? 1 : 0;
          row[bname + '_U5_hubTop1Articulation'] = apTrue.has(topH) ? 1 : 0;
          let gOk = 0;
          for (const [a, b] of pairs13) {
            const pred = (labels[a] === labels[b]);
            const tru = truth[a] === truth[b];
            if (pred === tru) gOk++;
          }
          row[bname + '_groupFrontierAcc'] = pairs13.length ? gOk / pairs13.length : null;
          if (PARTIALS6[pi] === 1) {
            const pcTwinI = predClusters(labels, visitedSet, adj, cfg.N);
            const scoreOn = function (adjX, visitedX) {
              const setsX = adjSets(adjX);
              let ok = 0;
              const pairsX = [];
              for (let a = 0; a < cfg.N; a++) for (let b = a + 1; b < cfg.N; b++) if (!visitedX.has(a) || !visitedX.has(b)) pairsX.push([a, b]);
              const sampX = pairsX.length <= maxPairs ? pairsX : Array.from({length: maxPairs}, function () { return pairsX[Math.floor(rngSeat() * pairsX.length)]; });
              for (const [a, b] of sampX) {
                const pa = pcTwinI[a], pb = pcTwinI[b];
                const same = pa !== 'u' && pa === pb;
                if (same === setsX[a].has(b)) ok++;
              }
              return sampX.length ? ok / sampX.length : null;
            };
            const labTwin = new Array(cfg.N);
            for (let v = 0; v < cfg.N; v++) labTwin[twin.perm[v]] = labels[v];
            const visitedTwin = new Set(visitedOrder.map(function (v) { return twin.perm[v]; }));
            const pcSave = pcTwinI.slice();
            for (let r = 0; r < cfg.N; r++) pcTwinI[r] = labTwin[r];
            for (let r = 0; r < cfg.N; r++) if (pcTwinI[r] === 'u' && visitedTwin.has(r)) pcTwinI[r] = 'u';
            row[bname + '_U4_twinU1'] = scoreOn(twin.adj, visitedTwin);
            row[bname + '_N6_remapU1'] = scoreOn(remappedTwinAdj, visitedTwin);
            for (let r = 0; r < cfg.N; r++) pcTwinI[r] = pcSave[r];
          }
          if (bname === 'BVOTE') {
            let unOk = 0, unN = 0, spOk = 0, spN = 0;
            for (const [a, b] of pairs13) {
              const truthEq = truth[a] === truth[b];
              const verdicts = aligned.map(function (mp) { const la = mp.has(a) ? String(mp.get(a)) : 'u'; const lb = mp.has(b) ? String(mp.get(b)) : 'u'; return la === lb; });
              const voteVerdict = verdicts.filter(Boolean).length >= 2;
              const agree = verdicts.filter(function (v) { return v === voteVerdict; }).length;
              const correct = voteVerdict === truthEq;
              if (agree === 3) { unN++; if (correct) unOk++; } else { spN++; if (correct) spOk++; }
            }
            row.N7_unanimousAcc = unN ? unOk / unN : null;
            row.N7_splitAcc = spN ? spOk / spN : null;
            row.N7_unanimousPairs = unN; row.N7_splitPairs = spN;
          }
        }
        ledger6.rows.push(row);
        if (seedIdx < 10) {
          const baseLabels = labelsByBuilder.B13;
          const pcBase = predClusters(baseLabels, visitedSet, adj, cfg.N);
          const rngS = mulberry32(seed * 7919 + pi * 31337 + salt * 17 + cfg.N);
          const candF = unvisited.filter(function (f) { return adj[f].some(function (v) { return visitedSet.has(v); }); });
          if (candF.length) {
            const f = candF[Math.floor(rngS() * candF.length)];
            const book2 = evidence(trace.concat([f]), adj);
            const labels2 = labelsFromModel(builderB13(book2), cfg.N);
            const pc2 = predClusters(labels2, new Set([...visitedSet, f]), adj, cfg.N);
            let tFlip = 0, tTot = 0, sFlip = 0, sTot = 0;
            for (let x = 0; x < cfg.N; x++) {
              if (x === f) continue;
              const before = pcBase[f] !== 'u' && pcBase[f] === pcBase[x];
              const after = pc2[f] !== 'u' && pc2[f] === pc2[x];
              if (truth[f] === truth[x]) { tTot++; if (before !== after && after === true) tFlip++; }
            }
            for (let t4 = 0; t4 < 500; t4++) {
              const a = Math.floor(rngS() * cfg.N), b = Math.floor(rngS() * cfg.N);
              if (a === b || a === f || b === f || truth[a] === truth[f] || truth[b] === truth[f]) continue;
              const before = pcBase[a] !== 'u' && pcBase[a] === pcBase[b];
              const after = pc2[a] !== 'u' && pc2[a] === pc2[b];
              sTot++; if (before !== after) sFlip++;
            }
            ledger6.surgeries.push({kind: 'oneshot', config: cfg.id, partial: PARTIALS6[pi], explorer: policy, seed: seed, room: f, targetedFlips: tTot ? tFlip / tTot : null, targetedDenom: tTot, spuriousFlipRate: sTot ? sFlip / sTot : null, spuriousDenom: sTot});
          }
          for (let dnum = 0; dnum < 3; dnum++) {
            const del = visitedOrder[Math.floor(rngS() * visitedOrder.length)];
            const traceDel = trace.filter(function (v) { return v !== del; });
            const labelsDel = labelsFromModel(builderB13(evidence(traceDel, adj)), cfg.N);
            const visDel = new Set(traceDel);
            const pcDel = predClusters(labelsDel, visDel, adj, cfg.N);
            let relCh = 0, relTot = 0, irrCh = 0, irrTot = 0;
            for (let t5 = 0; t5 < 800; t5++) {
              const a = Math.floor(rngS() * cfg.N), b = Math.floor(rngS() * cfg.N);
              if (a === b) continue;
              const before = pcBase[a] !== 'u' && pcBase[a] === pcBase[b];
              const after = pcDel[a] !== 'u' && pcDel[a] === pcDel[b];
              const relevant = a === del || b === del || truth[a] === truth[del] || truth[b] === truth[del];
              if (relevant) { relTot++; if (before !== after) relCh++; }
              else { irrTot++; if (before !== after) irrCh++; }
            }
            ledger6.surgeries.push({kind: 'surgery', config: cfg.id, partial: PARTIALS6[pi], explorer: policy, seed: seed, deleted: del, sensitivity: relTot ? relCh / relTot : null, relevantDenom: relTot, spuriousChangeRate: irrTot ? irrCh / irrTot : null, irrelevantDenom: irrTot});
          }
        }
      }
    }
  }
}
ledger6.sourceHash = djb2(source);
const canonical6 = djb2(JSON.stringify(ledger6));
ledger6.canonicalHash = canonical6;
return ledger6;
