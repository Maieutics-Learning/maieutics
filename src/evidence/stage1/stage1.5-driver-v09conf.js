// Stage 1.5 wave driver v0.9-confirmatory (wfB+B13 frozen; COUNTERSIGNED 2026-12-18;
// see stage1.5-v09-countersign.md incl. S7 addendum + stage1.5-v09conf-battery-adjudication.md).
// Bound to: stage1.5-v09-confirmatory-prereg-DRAFT.md. FIRED only on separate explicit owner fire order
// (2026-12-18: "Create driver and fire"). Frozen Stage 1 graph/traversal/helpers extracted verbatim from
// stage1-driver-v4.0.js; B13 builder + wfB explorer from stage1.5-v09-calibration-sweep.js (parse-checked,
// GATE PASS hash 9b767c47); confirmatory logic (H1 exact perm, R1, donor E3, twin, identity, H2 report-only)
// adapted from stage1.5-driver-v07conf.js. Donor shuffle offsets use calibration arm indices
// {wfB:1, nb:3, rand:4} ("999 reps as calibrated"); H2 primary arm wfB with wfB continuation.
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
const buildModel = buildModelFor('B13');
const {buildGraph, buildTwin, runArm, startNode, mulberry32, djb2, choiceIndex} = new Function(
  'const N=48, PER_CLUSTER=16, P_IN=.22, P_OUT=.022, MASTER_BASE=20261214, TWIN_SEED=20261216;\n' +
  section('mulberry32', 'comb2') + '\nreturn {buildGraph,buildTwin,runArm,startNode,mulberry32,djb2,choiceIndex};'
)();
function assert(condition, message) { if (!condition) throw Error(message); }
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
function ariLabels(labelsA, labelsB) {
  const n = labelsA.length;
  if (n < 2) return 1;
  const ca = new Map(), cb = new Map(), cab = new Map();
  const bump = (m, k) => m.set(k, (m.get(k) || 0) + 1);
  for (let i = 0; i < n; i++) {
    bump(ca, labelsA[i]); bump(cb, labelsB[i]); bump(cab, labelsA[i] + '|' + labelsB[i]);
  }
  const comb2 = x => x * (x - 1) / 2;
  let sumComb = 0; for (const v of cab.values()) sumComb += comb2(v);
  let sa = 0; for (const v of ca.values()) sa += comb2(v);
  let sb = 0; for (const v of cb.values()) sb += comb2(v);
  const total = comb2(n), expected = sa * sb / total;
  const maxIdx = 0.5 * (sa + sb), denom = maxIdx - expected;
  if (denom === 0) return 1;
  return (sumComb - expected) / denom;
}
function permutations() {
  return [[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
}
function surprise(model, e, truth) {
  const groups = [...new Set(model.visited.map(v => model.groups.get(v)))];
  if (groups.length > 3) return {unmapped: true, room: null, origin: null, doors: 0};
  let aligned, best = -1;
  for (const perm of permutations()) {
    const agreement = model.visited.filter(v => perm[groups.indexOf(model.groups.get(v))] === truth[v]).length;
    if (agreement > best) { best = agreement; aligned = perm; }
  }
  let room = null, origin = null, doors = 0;
  for (const candidate of model.frontier) {
    if (aligned[groups.indexOf(model.groups.get(candidate))] === truth[candidate]) continue;
    const neighbors = model.visited.filter(v => e.doors[v].includes(candidate));
    if (neighbors.length > doors) [room, origin, doors] = [candidate, neighbors[0], neighbors.length];
  }
  return {room, origin, doors, unmapped: false};
}
function accuracyOn(pairs, predOf, truth) {
  if (!pairs.length) return null;
  let correct = 0;
  for (const [v, u] of pairs) correct += Number((truth[v] === truth[u]) === predOf(v, u));
  return correct / pairs.length;
}
function continuePolicy(traceIn, adj, arm, seed, salt, moves) {
  // v0.9conf H2 continuation (primary arm wfB): replay mouse-side state (counts/disc/
  // doorsObserved) from traceIn exactly as runArmWF maintained it, then continue with
  // the frozen wfB rule (v0.9 draft section 2) for `moves` steps.
  const trace = traceIn.slice();
  const counts = new Array(48).fill(0);
  const disc = new Array(48).fill(-1);
  let dc = 0;
  const doorsObserved = {};
  function discover(node) {
    if (disc[node] < 0) disc[node] = dc++;
    if (!doorsObserved[node]) doorsObserved[node] = adj[node].slice();
    for (const nb of adj[node]) if (disc[nb] < 0) disc[nb] = dc++;
  }
  for (const node of trace) { counts[node]++; discover(node); }
  let cur = trace[trace.length - 1];
  let prev = trace.length > 1 ? trace[trace.length - 2] : -1;
  for (let m = 0; m < moves; m++) {
    const step = trace.length - 1;
    const nbrs = adj[cur];
    let next;
    const unvisited = nbrs.filter(x => counts[x] === 0);
    if (unvisited.length) {
      unvisited.sort((a, b) => disc[a] - disc[b]);
      next = unvisited[0];
    } else {
      const entered = [];
      for (let r = 0; r < 48; r++) if (counts[r] > 0) entered.push(r);
      const sources = entered.filter(room => doorsObserved[room].some(x => counts[x] === 0));
      if (!sources.length) {
        let mn = Infinity;
        for (const x of nbrs) if (counts[x] < mn) mn = counts[x];
        const tied = nbrs.filter(x => counts[x] === mn);
        tied.sort((a, b) => disc[a] - disc[b]);
        next = tied[choiceIndex(seed, step, salt, tied.length)];
      } else {
        const distB = new Array(48).fill(Infinity), srcDisc = new Array(48).fill(-1);
        sources.forEach(s => { distB[s] = 0; srcDisc[s] = disc[s]; });
        let changed = true, passes = 0;
        while (changed && passes < 48) {
          changed = false; passes++;
          for (const roomP of entered) {
            if (distB[roomP] === Infinity) continue;
            for (const pn of doorsObserved[roomP]) {
              if (counts[pn] <= 0) continue;
              const candD = distB[roomP] + 1;
              if (candD < distB[pn] || (candD === distB[pn] && srcDisc[roomP] > srcDisc[pn])) {
                distB[pn] = candD; srcDisc[pn] = srcDisc[roomP]; changed = true;
              }
            }
          }
        }
        const candsB = nbrs.filter(x => counts[x] > 0);
        candsB.sort((a, b) => (distB[a] - distB[b]) || (srcDisc[b] - srcDisc[a]) || (counts[a] - counts[b]) || (disc[a] - disc[b]));
        const k0 = candsB[0];
        const tiedB = candsB.filter(x => distB[x] === distB[k0] && srcDisc[x] === srcDisc[k0] && counts[x] === counts[k0] && disc[x] === disc[k0]);
        next = tiedB[choiceIndex(seed, step, salt, tiedB.length)];
      }
    }
    trace.push(next);
    counts[next]++;
    prev = cur;
    cur = next;
    discover(cur);
  }
  return trace;
}
function accessPath(e1, trace, target) {
  const visitedSet = new Set(trace);
  const orderIndex = new Map(e1.order.map((room, i) => [room, i]));
  const byDiscovery = (a, b) => orderIndex.get(a) - orderIndex.get(b);
  const targets = Object.keys(e1.doors).map(Number).filter(v => e1.doors[v].includes(target)).sort(byDiscovery);
  assert(targets.length > 0, 'Surprise room has no visited neighbour');
  const start = trace[trace.length - 1];
  const parent = new Map([[start, null]]);
  const queue = [start];
  for (let qi = 0; qi < queue.length; qi++) {
    const node = queue[qi];
    const nbrs = (e1.doors[node] || []).filter(x => visitedSet.has(x)).sort(byDiscovery);
    for (const nb of nbrs) {
      if (!parent.has(nb)) { parent.set(nb, node); queue.push(nb); }
    }
  }
  function dist(node) { let d = 0, x = node; while (parent.get(x) != null) { x = parent.get(x); d++; } return d; }
  let bestTarget = null, bestDist = Infinity;
  for (const t of targets) {
    assert(parent.has(t), 'Surprise neighbour unreachable in known graph');
    const d = dist(t);
    if (d < bestDist) { bestDist = d; bestTarget = t; }
  }
  const path = [];
  for (let x = bestTarget; x !== start; x = parent.get(x)) path.push(x);
  path.reverse();
  return {path, origin: bestTarget, targets};
}
function computeH2(trace48, e1, model1, pairs1, event, adj, truth, arm, seed, salt) {
  if (event.room == null) {
    return {hasSurprise: false, room: null, accessPath: [], accessOrigin: null, accessMoves: 0,
      affectedPairs: 0, unaffectedPairs: 0, targetedDiff: 0, unaffectedLoss: 0, emptyUnaffected: false,
      totalMoves: trace48.length - 1, traceFull: null};
  }
  const cstar = truth[event.room];
  const affected = pairs1.filter(([v, u]) => truth[v] === cstar || truth[u] === cstar);
  const unaffected = pairs1.filter(([v, u]) => truth[v] !== cstar && truth[u] !== cstar);
  const acc = accessPath(e1, trace48, event.room);
  for (let i = 0; i < acc.path.length; i++) {
    const from = i === 0 ? trace48[trace48.length - 1] : acc.path[i - 1];
    assert(adj[from].includes(acc.path[i]), 'Access path uses unknown edge');
  }
  assert(adj[acc.origin].includes(event.room), 'Forced entry edge not observed');
  const traceAfter = trace48.concat(acc.path, [event.room]);
  const traceFull = continuePolicy(traceAfter, adj, arm, seed, salt, 24);
  const e2 = evidence(traceFull, adj);
  const model2 = buildModel(e2);
  const frozenPred = (v, u) => model1.groups.get(v) === model1.groups.get(u);
  const updatedPred = (v, u) => {
    assert(model2.groups.has(v) && model2.groups.has(u), 'Refit lost original probe room');
    return model2.groups.get(v) === model2.groups.get(u);
  };
  const targetedDiff = accuracyOn(affected, updatedPred, truth) - accuracyOn(affected, frozenPred, truth);
  const unaffectedLoss = unaffected.length
    ? accuracyOn(unaffected, frozenPred, truth) - accuracyOn(unaffected, updatedPred, truth) : 0;
  return {hasSurprise: true, room: event.room, accessPath: acc.path, accessOrigin: acc.origin,
    accessMoves: acc.path.length, affectedPairs: affected.length, unaffectedPairs: unaffected.length,
    targetedDiff, unaffectedLoss, emptyUnaffected: unaffected.length === 0,
    totalMoves: traceFull.length - 1, traceFull};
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
function exactPermP(diffs) {
  const n = diffs.length;
  const total = 1 << n;
  const obs = diffs.reduce((s, x) => s + x, 0);
  let cnt = 0;
  for (let mask = 0; mask < total; mask++) {
    let s = 0;
    for (let i = 0; i < n; i++) s += ((mask >> i) & 1) ? diffs[i] : -diffs[i];
    if (s >= obs - 1e-12) cnt++;
  }
  return cnt / total;
}
const mean = values => values.length ? values.reduce((sum, n) => sum + n, 0) / values.length : null;
const CONTROL_BANDS = {
  wfB: [0.5766083523389043, 0.5924312992852807],
  nb: [0.5623326496319183, 0.5750117529709965],
  rand: [0.5524534912317123, 0.570435135096697]
};
const DONOR_ARM_OFFSET = {wfB: 1, nb: 3, rand: 4}; // calibration arm indices (999 reps as calibrated)
// Frozen confirmatory bands (draft §3): predictive central-95% bootstrap of mean-of-20
// seed controls from the 40 v0.9 calibration controls (selected config), 9999 resamples,
// mulberry32(20261217); constants frozen at calibration closeout (stage1.5-v09-closeout.md).
const graph = buildGraph();
const hash = djb2(JSON.stringify(graph.adj));
assert(hash === '068a7f88', 'Primary graph hash mismatch');
const twin = buildTwin(graph);
const official = JSON.parse(await fs.readTextFile(folder + 'stage1-wave1-v4.json'));
let identityMatched = 0;
for (const row of official.rows) {
  const policy = row.arm.replace('Prime', '');
  const salt = {nav: 1, nb: 2, rand: 3}[policy];
  assert(salt, 'Unknown historical policy');
  const isTwin = row.arm.endsWith('Prime');
  const start = isTwin ? twin.perm[startNode(row.seed)] : startNode(row.seed);
  const trace = runArm(row.seed, isTwin ? twin.adj : graph.adj, policy, salt, start, 48);
  assert(djb2(JSON.stringify(trace)) === row.traceHash, 'Historical identity mismatch ' + row.seed + ' ' + row.arm);
  identityMatched++;
}
const policies = [['wfB', 12], ['nb', 2], ['rand', 3]];
const seeds = Array.from({length: 20}, (_, i) => 3001 + i); // confirmatory seeds 3001-3020, reserved unscored since v0.8
const casesByArm = policies.map(() => []);
const twinFailures = [];
const coverageByArm = {wfB: [], nb: [], rand: []};
seeds.forEach((seed) => {
  policies.forEach(([policy, salt], armIdx) => {
    const trace48 = (policy === 'wfB') ? runArmWF(seed, graph.adj, policy, salt, startNode(seed), 48) : runArm(seed, graph.adj, policy, salt, startNode(seed), 48);
    coverageByArm[policy].push(new Set(trace48).size / 48);
    const e1 = evidence(trace48, graph.adj);
    const model1 = buildModel(e1);
    const pairs1 = modelPairs(model1);
    const e1score = scorePairs(pairs1, graph.clusterIds);
    const ariAgent = ariLabels(e1.order.map(r => model1.groups.get(r)), e1.order.map(r => graph.clusterIds[r]));
    const event = surprise(model1, e1, graph.clusterIds);
    let h2 = null;
    if (policy === 'wfB') {
      h2 = computeH2(trace48, e1, model1, pairs1, event, graph.adj, graph.clusterIds, policy, seed, salt);
    }
    casesByArm[armIdx].push({seed, policy, trace48, e1score, ariAgent, pairs1, model1, event, h2});
    // Twin checks (label invariance).
    const trace48t = (policy === 'wfB') ? runArmWF(seed, twin.adj, policy, salt, twin.perm[startNode(seed)], 48) : runArm(seed, twin.adj, policy, salt, twin.perm[startNode(seed)], 48);
    if (JSON.stringify(trace48.map(v => twin.perm[v])) !== JSON.stringify(trace48t)) {
      twinFailures.push({seed, policy, check: 'traversal'});
      return;
    }
    const e1t = evidence(trace48t, twin.adj);
    const model1t = buildModel(e1t);
    const pairsMapped = pairs1.map(([v, u, p]) => [twin.perm[v], twin.perm[u], p]);
    if (JSON.stringify(pairsMapped) !== JSON.stringify(modelPairs(model1t))) {
      twinFailures.push({seed, policy, check: 'e1-predictions'});
    }
  });
});
const coverageMeans = {};
for (const [policy] of policies) {
  coverageMeans[policy] = Math.round(mean(coverageByArm[policy]) * 1e6) / 1e6;
}
// No coverage-identity assert: confirmatory seeds 1001-1020 are fresh (the v0.3
// EXPECTED_COV assert was scoped to Stage 1 seeds 7-26); coverage reported only.
// Correspondence-destroying donor control (frozen §5 E3).
const REPS = 999;
const controlArms = {};
policies.forEach(([policy], armIdx) => {
  const seedControls = [];
  const supportFractions = [];
  seeds.forEach((seed, i) => {
    const recipient = casesByArm[armIdx][i];
    const donor = casesByArm[armIdx][(i + 1) % seeds.length];
    const donorLabel = new Array(48).fill(-1);
    for (const [room, label] of donor.model1.groups) donorLabel[room] = label;
    let sum = 0, used = 0, supportedTotal = 0;
    for (let rep = 0; rep < REPS; rep++) {
      const perm = shuffleRooms(930000 + rep * 1009 + i * 13 + DONOR_ARM_OFFSET[policy]);
      const inv = new Array(48);
      for (let old = 0; old < 48; old++) inv[perm[old]] = old;
      let correct = 0, supported = 0;
      for (const [v, u] of recipient.pairs1) {
        const lv = donorLabel[inv[v]], lu = donorLabel[inv[u]];
        if (lv < 0 || lu < 0) continue;
        supported++;
        correct += Number((lv === lu) === (graph.clusterIds[v] === graph.clusterIds[u]));
      }
      supportedTotal += supported;
      if (supported > 0) { sum += correct / supported; used++; }
    }
    seedControls.push(used ? sum / used : null);
    supportFractions.push(used && recipient.pairs1.length ? supportedTotal / (used * recipient.pairs1.length) : 0);
  });
  const values = seedControls.filter(x => x !== null);
  const armControl = values.length ? mean(values) : null;
  const band = CONTROL_BANDS[policy];
  controlArms[policy] = {armControl, band95: band, definedSeeds: values.length, seedControls,
    supportFractionMean: mean(supportFractions),
    inBand: armControl !== null && values.length === 20 && armControl >= band[0] && armControl <= band[1]};
});
// H1 paired diff + rig R1 correspondence diffs (degenerate/null seed diff = 0, predeclared).
function armCase(armIdx, seedIdx) { return casesByArm[armIdx][seedIdx]; }
const diffExpNb = [], diffNbRandDiagnostic = [];
seeds.forEach((seed, i) => {
  const nav = armCase(0, i).e1score, nb = armCase(1, i).e1score, rand = armCase(2, i).e1score;
  diffExpNb.push((nav.degenerate || nb.degenerate || nav.accuracy === null || nb.accuracy === null) ? 0 : nav.accuracy - nb.accuracy);
  diffNbRandDiagnostic.push((nb.degenerate || rand.degenerate || nb.accuracy === null || rand.accuracy === null) ? 0 : nb.accuracy - rand.accuracy);
});
const RIG_REPS = 99;
const rigR1Diffs = [], nbPermMeans = [];
seeds.forEach((seed, i) => {
  const nb = armCase(1, i);
  const donorLabel = new Array(48).fill(-1);
  for (const [room, label] of nb.model1.groups) donorLabel[room] = label;
  let permSum = 0, permUsed = 0;
  for (let b = 0; b < RIG_REPS; b++) {
    const perm = shuffleRooms(940000 + b * 1009 + i * 13 + 1);
    const inv = new Array(48);
    for (let old = 0; old < 48; old++) inv[perm[old]] = old;
    let correct = 0, supported = 0;
    for (const [v, u] of nb.pairs1) {
      const lv = donorLabel[inv[v]], lu = donorLabel[inv[u]];
      if (lv < 0 || lu < 0) continue;
      supported++;
      correct += Number((lv === lu) === (graph.clusterIds[v] === graph.clusterIds[u]));
    }
    if (supported > 0) { permSum += correct / supported; permUsed++; }
  }
  const nbPermMean = permUsed ? permSum / permUsed : null;
  nbPermMeans.push(nbPermMean);
  const badNb = nb.e1score.accuracy === null || nb.e1score.degenerate;
  rigR1Diffs.push((badNb || nbPermMean === null) ? 0 : nb.e1score.accuracy - nbPermMean);
});
const winsOf = diffs => diffs.filter(x => x > 0).length;
const h1PermP = exactPermP(diffExpNb);
const rigPermP = exactPermP(rigR1Diffs);
const h1Wins = winsOf(diffExpNb), rigWins = winsOf(rigR1Diffs);
const h1Gate = h1PermP < 0.01 && h1Wins >= 16;
const rigGate = rigPermP < 0.01 && rigWins >= 16;
const controlPass = policies.every(([policy]) => controlArms[policy].inBand);
const twinVoid = twinFailures.length > 0;
const rigPass = rigGate && controlPass && !twinVoid;
// H2 (wfB only, REPORT-ONLY diagnostics; no PASS/FAIL computed - draft §2).
const navRows = casesByArm[0].map(c => c.h2);
const eligibleIdx = navRows.map((h, i) => h && h.hasSurprise ? i : -1).filter(i => i >= 0);
const eligibleDiffs = eligibleIdx.map(i => navRows[i].targetedDiff);
const diagnosticPermP = eligibleDiffs.length ? exactPermP(eligibleDiffs) : null;
const diagnosticWins = winsOf(eligibleDiffs);
const losses = navRows.map(h => h ? h.unaffectedLoss : 0);
const meanLoss = mean(losses);
let h1Verdict;
if (twinVoid) { h1Verdict = 'VOID'; }
else if (!rigPass) { h1Verdict = 'VALIDITY FAIL'; }
else { h1Verdict = h1Gate ? 'PASS' : 'FAIL'; }
const h2Verdict = 'REPORT-ONLY';
const ledger = {
  scope: 'Stage 1.5 v0.9-confirmatory wave (wfB+B13 frozen; countersigned; battery adjudicated 0 changes). Two invocations must be bit-identical.',
  builder: 'B13 tau-regularized normalized spectral d=2 plurality (frozen draft §1)',
  rig: 'R1 correspondence (nb real vs room-permuted mean, 99 reps); nb>rand diagnostic only',
  bandsBasis: 'predictive central-95% bootstrap of mean-of-20 from 40 v0.9 calibration seed controls (selected wfB config), 9999 resamples, mulberry32(20261217); donor offsets calibration arm indices {wfB:1,nb:3,rand:4}',
  draft: 'stage1.5-v09-confirmatory-prereg-DRAFT.md',
  countersign: 'stage1.5-v09-countersign.md',
  battery: 'stage1.5-v09conf-battery-adjudication.md',
  seeds, adjHash: hash, sourceHash: djb2(source),
  identity: {historicalRows: official.rows.length, matched: identityMatched, coverageMeans},
  twin: {verified: !twinVoid, failures: twinFailures},
  e1: {
    means: Object.fromEntries(policies.map(([policy], ai) => [policy, {
      accuracyMean: mean(casesByArm[ai].map(c => c.e1score.accuracy).filter(x => x !== null)),
      ariMean: mean(casesByArm[ai].map(c => c.ariAgent)),
      degenerateSeeds: casesByArm[ai].filter(c => c.e1score.degenerate).length
    }])),
    rows: seeds.map((seed, i) => ({
      seed,
      arms: Object.fromEntries(policies.map(([policy], ai) => {
        const c = armCase(ai, i);
        return [policy, {accuracy: c.e1score.accuracy, pairs: c.e1score.pairs, positive: c.e1score.positive,
          degenerate: c.e1score.degenerate, ari: c.ariAgent, trace: c.trace48}];
      })),
      diffExpNb: diffExpNb[i], diffNbRandDiagnostic: diffNbRandDiagnostic[i], rigR1Diff: rigR1Diffs[i], nbPermMean: nbPermMeans[i]
    }))
  },
  control: {replicates: REPS, pass: controlPass, arms: controlArms},
  h1: {diffs: diffExpNb, wins: h1Wins, permP: h1PermP, gate: h1Gate,
    rigR1Diffs, rigR1Wins: rigWins, rigR1PermP: rigPermP, rigR1Gate: rigGate,
    nbPermMeans, diffNbRandDiagnostic, rigPass, verdict: h1Verdict},
  h2: {
    primaryArm: 'wfB', nEligible: eligibleIdx.length,
    eligibleSeeds: eligibleIdx.map(i => seeds[i]),
    rows: seeds.map((seed, i) => {
      const h = navRows[i];
      return {seed, hasSurprise: h.hasSurprise, room: h.room, accessPath: h.accessPath,
        accessOrigin: h.accessOrigin, accessMoves: h.accessMoves, affectedPairs: h.affectedPairs,
        unaffectedPairs: h.unaffectedPairs, targetedDiff: h.targetedDiff, unaffectedLoss: h.unaffectedLoss,
        emptyUnaffected: h.emptyUnaffected, totalMoves: h.totalMoves, traceFull: h.traceFull};
    }),
    targetedDiffsEligible: eligibleDiffs, diagnosticWins, diagnosticPermP,
    losses, meanLoss, reportOnly: true,
    lossSigns: {positive: losses.filter(x => x > 0).length, zero: losses.filter(x => x === 0).length,
      negative: losses.filter(x => x < 0).length},
    emptyUnaffectedSeeds: navRows.map((h, i) => h && h.emptyUnaffected ? seeds[i] : null).filter(x => x !== null),
    verdict: h2Verdict
  },
  verdict: {h1: h1Verdict, h2: h2Verdict, controlPass, rigR1Gate: rigGate, rigPass, twinVoid}
};
const canonical = djb2(JSON.stringify(ledger));
ledger.canonicalHash = canonical;
return ledger;
