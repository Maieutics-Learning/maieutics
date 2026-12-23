// Stage 2 Tier A v2 driver (countersigned 2026-12-21 stage2v2-countersign.md; UNFIRED - feasibility scan + parse-check only until explicit FIRE order). Calib seeds 33001-33040; conf 34001-34020 via STAGE2_MODE='conf'; feasibility scan 35001-35040 via STAGE2_MODE='scan' (report-only, never claim). Picker adds C1 (labels differ) + C2 (pre-challenge contradicting doors at u: 0 NOISE/CHANGE, exactly-1-challenged WRONG), ladder distObs<=10, ineligible seed = incorrect all arms.
// Head = proven Stage 1.5 harness helpers copied verbatim from stage1.5-bonus6-understanding-pilot.js lines 1-823 (graph modules, steppers, B13 builder, walkRoute/bfsDist). Tail = Stage 2 episode/arms/gates. MODE via globalThis.STAGE2_MODE ('conf' for seeds 32001-32020).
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
// ===== STAGE 2 TIER C v2.0 DRIVER TAIL (draft v2.0 2026-12-22; parse-check constructed-only until countersign+FIRE orders) =====
// Episode: wfB(12) 48 steps -> B13 T0 -> multi-label membership profile M(u)/plurality q(u)/misPrimary ->
// picker ALL rooms (NOISE v1.3 trap-seeking: first split-opposition trap room cf>=0.5+not-misPrimary in ladder, fallback first eligible; CHANGE foreign+not-misPrimary; WRONG misPrimary + known q-door)
// -> probe obs1/obs2 at u -> FULL-C membership decide (persisting foreign OR misPrimary+persisting known q-door).
// Arms: FULLC / TIERB (Tier B lineage rule verbatim, paired control) / TIERA (flat) / EF / INCORRECT / NONE / PARTIAL.
// ===== Tier D-full tail (suffix7) =====
// MODE: globalThis.TIERD_MODE === 'scan' -> throwaway seeds 84001-84040 report-only; else calib 85001-85040 (reserved; gates redeclared by later countersigned calib draft). Tier D0.6 anchored-contest tail: built from stage2-tierD05-calibration-driver.js (efd3c075) + anchored contest masses only (neighbour labels labels0(x) in contest pluralities/masses vs incumbent current L(u); fire iff t sole anchored strict-winner + genesis coalition nonempty + anchored trav margin>=2) + unanchored-winners diagnostics. CONF branch seeds 86001-86040 reserved (full-size conf gates redeclared later; branch gates placeholder NOT for use).
const TIERD_MODE = (typeof globalThis !== 'undefined' && typeof globalThis.TIERD_MODE === 'string') ? globalThis.TIERD_MODE : 'calib';
const SEEDS_TF = TIERD_MODE === 'scan' ? Array.from({length: 40}, function (_, i) { return 84001 + i; }) : (TIERD_MODE === 'conf' ? Array.from({length: 40}, function (_, i) { return 86001 + i; }) : Array.from({length: 40}, function (_, i) { return 85001 + i; }));
const N7 = 48, EPS7 = 6;
function cloneAdj7(adj) { return adj.map(function (a) { return a.slice(); }); }
function sortedAsc7(a) { return a.slice().sort(function (x, y) { return x - y; }); }
function bfsPath7(adjList, from, to) {
  const prev = new Array(adjList.length).fill(-2); prev[from] = -1;
  const q = [from];
  for (let qi = 0; qi < q.length; qi++) {
    const v = q[qi]; if (v === to) break;
    const nbs = sortedAsc7(adjList[v]);
    for (let ni = 0; ni < nbs.length; ni++) { const u2 = nbs[ni]; if (prev[u2] === -2) { prev[u2] = v; q.push(u2); } }
  }
  if (prev[to] === -2) return null;
  const path = []; let c = to;
  while (c !== -1) { path.push(c); c = prev[c]; }
  return path.reverse();
}
function addEdge7(adj, a, b) { if (!adj[a].includes(b)) adj[a].push(b); if (!adj[b].includes(a)) adj[b].push(a); }
function removeEdge7(adj, a, b) { adj[a] = adj[a].filter(function (x) { return x !== b; }); adj[b] = adj[b].filter(function (x) { return x !== a; }); }
function bookAdjFromDoors7(doorsObj) {
  const sets = Array.from({length: N7}, function () { return new Set(); });
  const keys = Object.keys(doorsObj).map(Number).sort(function (a, b) { return a - b; });
  for (const r of keys) for (const nb of doorsObj[r]) { sets[r].add(nb); sets[nb].add(r); }
  return sets.map(function (s) { return [...s]; });
}
function predDistTo7(adjList, target) { return bfsDist(adjList, target, N7, null); }
function pairedPermP7(diffs) {
  const nz = diffs.filter(function (d) { return d !== 0; });
  if (!nz.length) return null;
  const obs = Math.abs(nz.reduce(function (a, b) { return a + b; }, 0));
  let extreme = 0; const total = Math.pow(2, nz.length);
  for (let mask = 0; mask < total; mask++) {
    let s = 0;
    for (let i = 0; i < nz.length; i++) s += (mask & (1 << i)) ? nz[i] : -nz[i];
    if (Math.abs(s) >= obs) extreme++;
  }
  return extreme / total;
}
function membershipOf7(doors, u, labels) {
  const set = new Set();
  if (labels[u] !== 'u') set.add(labels[u]);
  const ds = doors[u] || [];
  for (let i = 0; i < ds.length; i++) if (labels[ds[i]] !== 'u') set.add(labels[ds[i]]);
  return set;
}
function pluralityOf7(doors, u, labels) {
  const p = labels[u];
  const ds = (doors[u] || []).filter(function (x) { return labels[x] !== 'u'; });
  if (!ds.length) return p;
  const counts = {};
  for (let i = 0; i < ds.length; i++) counts[labels[ds[i]]] = (counts[labels[ds[i]]] || 0) + 1;
  let best = null, bestN = -1;
  const keys = Object.keys(counts).sort(function (a, b) { return Number(a) - Number(b); });
  for (let i = 0; i < keys.length; i++) { if (counts[keys[i]] > bestN) { bestN = counts[keys[i]]; best = keys[i]; } }
  return best;
}
function wPluralityOf7(doors, u, labels, weightOf) {
  const p = labels[u];
  const ds = (doors[u] || []).filter(function (x) { return labels[x] !== 'u'; });
  if (!ds.length) return p;
  const masses = {};
  for (let i = 0; i < ds.length; i++) { const w = weightOf(ds[i]); masses[labels[ds[i]]] = (masses[labels[ds[i]]] || 0) + w; }
  let best = null, bestN = -1;
  const keys = Object.keys(masses).sort(function (a, b) { return Number(a) - Number(b); });
  for (let i = 0; i < keys.length; i++) { if (masses[keys[i]] > bestN && masses[keys[i]] > 0) { bestN = masses[keys[i]]; best = keys[i]; } }
  return best === null ? p : best;
}
function crossFracOf7(doors, u, labels) {
  if (labels[u] === 'u' || !doors[u]) return 0;
  const ds = doors[u].filter(function (x) { return labels[x] !== 'u'; });
  if (!ds.length) return 0;
  return ds.filter(function (x) { return labels[x] !== labels[u]; }).length / ds.length;
}
function travKey7(a, b) { return a < b ? a + '_' + b : b + '_' + a; }
const tauEmb5 = new Function(spectral + `
function adjacencyMatrix(adj, nodes) {
  const pos = new Map(nodes.map((v, i) => [v, i]));
  const A = Array.from({length: nodes.length}, () => new Array(nodes.length).fill(0));
  nodes.forEach((v, i) => { for (const nb of adj[v]) if (pos.has(nb)) A[i][pos.get(nb)] = 1; });
  return A;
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
return {normalizedTauEmbedding: normalizedTauEmbedding, kmeansMulti: kmeansMulti};
`)();

const graph7v = GM0.buildGraph();
const adjOrig7 = cloneAdj7(graph7v.adj);
const truth7 = graph7v.clusterIds.slice();
const ledger7 = {
  scope: 'Stage 2 Tier D0.6 genesis-anchored contest masses feasibility scan (DRAFT c81089c4 2026-12-23, stage2-tierD06-anchoredcontest-prereg-DRAFT.md + battery adjudication stage2tierD06-battery-adjudication.md; parents: D0.4 rests calib PASS acbe2883, D0.5 rests scan PASS bc97f50d after calib STOP b13c2cf1). Genesis wfB(salt12) 48 + B13 T0 + weight vector; 6 episodes per seed on arm-independent presentation track with ANY WRONG picker (genesis |C|>=1), (u,v)-pair exclusion + distinct-room WRONG slots + tier-2 WRONG reach 10<distObs<=24 (diagnostics: per-seed misAny/misMaj counts, per-decision ANCHORED strictWinners + rulerDetail + genesisCoalition + genesisStrict + strictWinnersUnanchored); FULL-MESO and RESET both run D0.6 policy (foreign -> investigate-if-cheap costDist<=3 -> adopt; anchored contest: neighbour labels labels0(x), incumbent current L(u); relabel iff t sole anchored strict-winner AND genesis coalition C0(u) nonempty AND anchored trav margin>=2, new label q_t^anch; blocked/other patterns PRESERVE; RESET resets L/tensions/superseded per episode, book/trav retained; RESET anchored contest == D0.5 contest by construction); TIERD2/TIERB/TIERA/EF/INCORRECT/NONE/PARTIAL episode-local; RIG shuffled genesis. Scan gates: eligible>=216 + FULL>=RESET+4 + NOISE>=64.',
  mode: TIERD_MODE,
  graphAdjHash: djb2(JSON.stringify(adjOrig7)),
  rows: [],
  seedDiag: []
};
let totalInvestigationsMeso7 = 0, totalSupersededMeso7 = 0, totalInvestigationsReset7 = 0;
for (let seedIdx = 0; seedIdx < SEEDS_TF.length; seedIdx++) {
  const seed = SEEDS_TF[seedIdx];
  const start = GM0.startNode(seed);
  const adjA = cloneAdj7(adjOrig7);
  const st = makeStepper('wfB', 12, seed, adjA, start);
  for (let sStep = 0; sStep < 48; sStep++) st.stepOnce();
  const trace = st.trace.slice();
  const endpoint0 = trace[trace.length - 1];
  const visitedSet0 = new Set(trace);
  const book0 = evidence(trace, adjA);
  const m0 = builderB13(book0);
  const labels0 = labelsFromModel(m0, N7);
  const obsAdj0 = bookAdjFromDoors7(book0.doors);
  const entered0 = new Set(trace);
  const order0 = book0.order.slice();
  const sparse0 = {};
  for (const r0 of order0) sparse0[r0] = new Set();
  for (const r0 of entered0) for (const nb0 of book0.doors[r0]) { sparse0[r0].add(nb0); sparse0[nb0].add(r0); }
  const adjacency0 = {};
  for (const r0 of order0) adjacency0[r0] = [...sparse0[r0]];
  const visitedList0 = order0.filter(function (r0) { return entered0.has(r0); });
  const points0 = tauEmb5.normalizedTauEmbedding(adjacency0, visitedList0, 2);
  const labsRe0 = tauEmb5.kmeansMulti(points0, 3);
  for (let i0 = 0; i0 < visitedList0.length; i0++) assert(String(labsRe0[i0]) === labels0[visitedList0[i0]], 'TierDfull: embedding recomputation does not reproduce labels0 seed ' + seed);
  const embOf0 = {};
  for (let i0 = 0; i0 < visitedList0.length; i0++) embOf0[visitedList0[i0]] = points0[i0];
  const centroidOf0 = {};
  for (let i0 = 0; i0 < visitedList0.length; i0++) {
    const c0 = labels0[visitedList0[i0]];
    if (!centroidOf0[c0]) centroidOf0[c0] = {sum: [0, 0], n: 0};
    centroidOf0[c0].sum[0] += points0[i0][0]; centroidOf0[c0].sum[1] += points0[i0][1]; centroidOf0[c0].n++;
  }
  for (const c0 of Object.keys(centroidOf0)) { const e0 = centroidOf0[c0]; centroidOf0[c0] = [e0.sum[0] / e0.n, e0.sum[1] / e0.n]; }
  function pointOf0(x0) { if (embOf0[x0]) return embOf0[x0]; return centroidOf0[labels0[x0]] || null; }
  function dSem0(u0, x0) {
    const pu = embOf0[u0]; const px = pointOf0(x0);
    if (!pu || !px) return null;
    const d0 = pu[0] - px[0]; const d1 = pu[1] - px[1];
    return Math.sqrt(d0 * d0 + d1 * d1);
  }
  const semSim0 = {};
  for (const u0 of entered0) {
    const mm = new Map();
    for (const x0 of book0.doors[u0]) {
      if (labels0[x0] === 'u') continue;
      const dd = dSem0(u0, x0);
      assert(dd !== null, 'TierDfull: missing embedding point seed ' + seed);
      mm.set(x0, 1 / (1 + dd));
    }
    semSim0[u0] = mm;
  }
  function semOf7(u7, x7) {
    const mm = semSim0[u7];
    if (mm && mm.has(x7)) return mm.get(x7);
    const dd = dSem0(u7, x7);
    return dd === null ? 0 : 1 / (1 + dd);
  }
  const trav0 = new Map();
  for (let i0 = 1; i0 < trace.length; i0++) { const k0 = travKey7(trace[i0 - 1], trace[i0]); trav0.set(k0, (trav0.get(k0) || 0) + 1); }
  const costDist0 = new Array(N7).fill(48);
  for (let x0 = 0; x0 < N7; x0++) {
    if (labels0[x0] === 'u') continue;
    const dist0 = new Array(N7).fill(-1); dist0[x0] = 0;
    const qq = [x0];
    for (let qi0 = 0; qi0 < qq.length; qi0++) { const cur0 = qq[qi0]; for (const nb0 of obsAdj0[cur0]) if (dist0[nb0] === -1) { dist0[nb0] = dist0[cur0] + 1; qq.push(nb0); } }
    let best0 = 48;
    for (let y0 = 0; y0 < N7; y0++) if (y0 !== x0 && entered0.has(y0) && labels0[y0] === labels0[x0] && dist0[y0] > 0 && dist0[y0] < best0) best0 = dist0[y0];
    costDist0[x0] = best0;
  }
  function coal0Of(u0) {
    const co = [];
    const p0 = labels0[u0];
    if (pluralityOf7(book0.doors, u0, labels0) !== p0) co.push('c');
    if (wPluralityOf7(book0.doors, u0, labels0, function (x0) { const mm = semSim0[u0]; return mm && mm.has(x0) ? mm.get(x0) : 0; }) !== p0) co.push('s');
    if (wPluralityOf7(book0.doors, u0, labels0, function (x0) { return trav0.get(travKey7(u0, x0)) || 0; }) !== p0) co.push('t');
    return co;
  }
  const rngP = mulberry32(seed * 7919 + 31337);
  let misMajVisited0 = 0, misAnyVisited0 = 0;
  for (const r0 of visitedSet0) if (labels0[r0] !== 'u' && coal0Of(r0).length >= 2) misMajVisited0++;
  for (const r0 of visitedSet0) if (labels0[r0] !== 'u' && coal0Of(r0).length >= 1) misAnyVisited0++;
  const genCoal0 = {}, genStrict0 = {};
  for (const r0 of visitedSet0) {
    const coG0 = coal0Of(r0);
    genCoal0[r0] = coG0;
    const qG0 = {c: pluralityOf7(book0.doors, r0, labels0), s: wPluralityOf7(book0.doors, r0, labels0, function (x0) { const mm = semSim0[r0]; return mm && mm.has(x0) ? mm.get(x0) : 0; }), t: wPluralityOf7(book0.doors, r0, labels0, function (x0) { return trav0.get(travKey7(r0, x0)) || 0; })};
    function massG0(rulerG0, clusterG0) { let totG0 = 0; const dsG0 = book0.doors[r0] || []; for (const x0 of dsG0) if (labels0[x0] === clusterG0) totG0 += rulerG0 === 'c' ? 1 : (rulerG0 === 's' ? (semSim0[r0] && semSim0[r0].has(x0) ? semSim0[r0].get(x0) : 0) : (trav0.get(travKey7(r0, x0)) || 0)); return totG0; }
    const swG0 = [];
    for (const rrG0 of coG0) if (massG0(rrG0, qG0[rrG0]) > massG0(rrG0, labels0[r0])) swG0.push(rrG0);
    genStrict0[r0] = swG0;
  }
  const presentedPairs = new Set();
  const wrongRoomsPresented = new Set();
  const presentations = [];
  let trackPos = endpoint0;
  for (let ep = 0; ep < EPS7; ep++) {
    const type = (seedIdx + ep) % 3 === 0 ? 'NOISE' : ((seedIdx + ep) % 3 === 1 ? 'CHANGE' : 'WRONG');
    const distObsP = bfsDist(obsAdj0, trackPos, N7, null);
    const distTrueP = bfsDist(adjOrig7, trackPos, N7, null);
    function tryPool(poolRooms, maxDrawsP) {
      let chosenL = null, fallbackL = null, sawBlockedL = false;
      for (let di = 0; di < maxDrawsP && !chosenL; di++) {
        const u0 = poolRooms[di].room;
        if (labels0[u0] === 'u') continue;
        if (type === 'WRONG' && wrongRoomsPresented.has(u0)) continue;
        const coal0 = coal0Of(u0);
        const misMaj0 = coal0.length >= 2;
        const misAny0 = coal0.length >= 1;
        const gateP = type === 'WRONG' ? misAny0 : !misMaj0;
        if (!gateP) { sawBlockedL = true; continue; }
        const mem0 = membershipOf7(book0.doors, u0, labels0);
        const qByR0 = {c: pluralityOf7(book0.doors, u0, labels0), s: wPluralityOf7(book0.doors, u0, labels0, function (x0) { const mm = semSim0[u0]; return mm && mm.has(x0) ? mm.get(x0) : 0; }), t: wPluralityOf7(book0.doors, u0, labels0, function (x0) { return trav0.get(travKey7(u0, x0)) || 0; })};
        const coalLabs0 = new Set(coal0.map(function (r0) { return qByR0[r0]; }));
        const bookDoors0 = book0.doors[u0] || [];
        const doorCandsP = [];
        for (let v0 = 0; v0 < N7; v0++) {
          if (v0 === u0 || labels0[v0] === 'u') continue;
          if (!(distTrueP[v0] <= 8)) continue;
          if (presentedPairs.has(u0 + '_' + v0)) continue;
          if (type === 'WRONG') {
            if (!adjOrig7[u0].includes(v0) || !bookDoors0.includes(v0)) continue;
            if (!coalLabs0.has(labels0[v0])) continue;
          } else {
            if (mem0.has(labels0[v0])) continue;
            if (adjOrig7[u0].includes(v0)) continue;
            if (type === 'CHANGE' && truth7[v0] === truth7[u0]) continue;
          }
          doorCandsP.push({v: v0, key: rngP()});
        }
        doorCandsP.sort(function (a, b) { return a.key - b.key; });
        if (doorCandsP.length) {
          const candP = {u: u0, v: doorCandsP[0].v, cfC0: crossFracOf7(book0.doors, u0, labels0), coalition0: coal0.slice()};
          if (type === 'NOISE' && candP.cfC0 < 0.5) { if (!fallbackL) fallbackL = candP; }
          else chosenL = candP;
        }
      }
      return {chosenP: chosenL, fallbackP: fallbackL, sawBlockedP: sawBlockedL};
    }
    const candRooms = [];
    for (const r0 of visitedSet0) if (distObsP[r0] <= 10) candRooms.push({room: r0, key: rngP()});
    candRooms.sort(function (a, b) { return a.key - b.key; });
    const maxDrawsP = type === 'WRONG' ? candRooms.length : Math.min(30, candRooms.length);
    const resP = tryPool(candRooms, maxDrawsP);
    let chosenP = resP.chosenP, fallbackP = resP.fallbackP, sawBlockedP = resP.sawBlockedP, tierP = 1;
    if (!chosenP && !fallbackP && type === 'WRONG') {
      const candRooms2 = [];
      for (const r0 of visitedSet0) if (distObsP[r0] > 10 && distObsP[r0] <= 24) candRooms2.push({room: r0, key: rngP()});
      candRooms2.sort(function (a, b) { return a.key - b.key; });
      const res2P = tryPool(candRooms2, candRooms2.length);
      if (res2P.chosenP) { chosenP = res2P.chosenP; tierP = 2; }
      if (res2P.sawBlockedP) sawBlockedP = true;
    }
    if (!chosenP && fallbackP) chosenP = fallbackP;
    if (chosenP) { presentations.push({ep: ep, type: type, eligible: true, u: chosenP.u, v: chosenP.v, cfC0: chosenP.cfC0, coalition0: chosenP.coalition0, ineligibleReason: null, tier: tierP}); presentedPairs.add(chosenP.u + '_' + chosenP.v); if (type === 'WRONG') wrongRoomsPresented.add(chosenP.u); trackPos = chosenP.u; }
    else presentations.push({ep: ep, type: type, eligible: false, u: -1, v: -1, cfC0: null, coalition0: null, ineligibleReason: sawBlockedP ? 'profile-unmet' : 'no-candidate', tier: null});
  }
  ledger7.seedDiag.push({seed: seed, misMajVisitedRooms: misMajVisited0, misAnyVisitedRooms: misAnyVisited0, wrongTier2Episodes: presentations.filter(function (p) { return p.type === 'WRONG' && p.tier === 2; }).length});

  function makeState7(Linit) {
    const doorsCopy = {};
    for (const k0 of Object.keys(book0.doors)) doorsCopy[k0] = book0.doors[k0].slice();
    return {L: Linit.slice(), doors: doorsCopy, entered: new Set(entered0), trav: new Map(trav0), tensions: [], superseded: [], investigations: 0};
  }
  const labelsShuf7 = shuffledLabels(labels0, seed * 31 + 7, N7);
  const stMeso = makeState7(labels0);
  const stReset = makeState7(labels0);
  const stRig = makeState7(labelsShuf7);
  function travOfSt7(st7, a7, b7) { return st7.trav.get(travKey7(a7, b7)) || 0; }
  function addTravPair7(st7, a7, b7) { const k7 = travKey7(a7, b7); st7.trav.set(k7, (st7.trav.get(k7) || 0) + 1); }
  function qOfSt7(st7, u7) {
    return {
      c: pluralityOf7(st7.doors, u7, st7.L),
      s: wPluralityOf7(st7.doors, u7, st7.L, function (x7) { return semOf7(u7, x7); }),
      t: wPluralityOf7(st7.doors, u7, st7.L, function (x7) { return travOfSt7(st7, u7, x7); })
    };
  }
  function massToSt7(st7, u7, cluster) {
    let tot = 0;
    const ds7 = st7.doors[u7] || [];
    for (const x7 of ds7) if (st7.L[x7] === cluster) tot += travOfSt7(st7, u7, x7) + semOf7(u7, x7);
    return tot;
  }
  function blastOfSt7(st7, u7) {
    let n7 = 0;
    for (const v7 of st7.entered) { if (v7 === u7 || st7.L[v7] === 'u') continue; if (st7.doors[v7] && st7.doors[v7].includes(u7)) n7++; }
    return n7;
  }
  function mesoDecide7(st7, u7, ep7, persisting7, adjCNow) {
    const mem7 = membershipOf7(st7.doors, u7, st7.L);
    const foreign7 = persisting7.filter(function (x7) { return st7.L[x7] !== 'u' && !mem7.has(st7.L[x7]); });
    const blast7 = blastOfSt7(st7, u7);
    if (foreign7.length) {
      let xStar = foreign7[0];
      for (const x7 of foreign7) if (costDist0[x7] < costDist0[xStar] || (costDist0[x7] === costDist0[xStar] && x7 < xStar)) xStar = x7;
      const investigated7 = costDist0[xStar] <= 3;
      if (investigated7) {
        addTravPair7(st7, u7, xStar); addTravPair7(st7, xStar, u7);
        st7.doors[xStar] = sortedAsc7(adjCNow[xStar]);
        st7.entered.add(xStar); st7.investigations++;
        if (st7.L[xStar] === 'u') {
          const tally7 = {};
          for (const nb7 of st7.doors[xStar]) if (st7.entered.has(nb7) && st7.L[nb7] !== 'u') tally7[st7.L[nb7]] = (tally7[st7.L[nb7]] || 0) + 1;
          let bestLab = null, bestCnt = -1;
          const tkeys = Object.keys(tally7).sort(function (a, b) { return Number(a) - Number(b); });
          for (const tk of tkeys) if (tally7[tk] > bestCnt) { bestCnt = tally7[tk]; bestLab = tk; }
          if (bestLab !== null) st7.L[xStar] = bestLab;
        }
      }
      if (!(st7.doors[u7] || []).includes(xStar)) st7.doors[u7] = [...(st7.doors[u7] || []), xStar];
      st7.tensions.push({u: u7, ruler: 'foreign', q: st7.L[xStar], ep: ep7, resolved: true});
      return {action: 'REVISE', investigated: investigated7, xStar: xStar, edit: 'adopt', newLabel: st7.L[u7], support: null, challengerMax: null, strictWinCount: null, coalition: null, blast: blast7};
    }
    if (st7.L[u7] === 'u') return {action: 'PRESERVE', investigated: false, xStar: null, edit: null, newLabel: null, support: 0, challengerMax: 0, strictWinCount: null, coalition: null, blast: blast7};
    const qs7 = {c: pluralityOf7(st7.doors, u7, labels0), s: wPluralityOf7(st7.doors, u7, labels0, function (x7) { return semOf7(u7, x7); }), t: wPluralityOf7(st7.doors, u7, labels0, function (x7) { return travOfSt7(st7, u7, x7); })};
    const qsU7 = qOfSt7(st7, u7);
    function massR7(cluster7, r7) {
      let tot7 = 0;
      const ds7 = st7.doors[u7] || [];
      for (const x7 of ds7) if (labels0[x7] === cluster7) tot7 += r7 === 'c' ? 1 : (r7 === 's' ? semOf7(u7, x7) : travOfSt7(st7, u7, x7));
      return tot7;
    }
    function massU7(cluster7, r7) {
      let tot7 = 0;
      const ds7 = st7.doors[u7] || [];
      for (const x7 of ds7) if (st7.L[x7] === cluster7) tot7 += r7 === 'c' ? 1 : (r7 === 's' ? semOf7(u7, x7) : travOfSt7(st7, u7, x7));
      return tot7;
    }
    const strictWinnersUnanchored7 = [];
    for (const rU7 of ['c', 's', 't']) if (qsU7[rU7] !== st7.L[u7] && massU7(qsU7[rU7], rU7) > massU7(st7.L[u7], rU7)) strictWinnersUnanchored7.push(rU7);
    const coal7 = [];
    if (qs7.c !== st7.L[u7]) coal7.push('c');
    if (qs7.s !== st7.L[u7]) coal7.push('s');
    if (qs7.t !== st7.L[u7]) coal7.push('t');
    let fireR7 = null, fireQ7 = null, fireCh7 = null, fireSup7 = null;
    const strictWins7 = [];
    const rulerDetail7 = [];
    for (const r7 of coal7) {
      const ch7 = massR7(qs7[r7], r7);
      const sup7 = massR7(st7.L[u7], r7);
      st7.tensions.push({u: u7, ruler: r7, q: qs7[r7], ep: ep7, resolved: false});
      rulerDetail7.push({r: r7, q: qs7[r7], ch: ch7, sup: sup7, strict: ch7 > sup7});
      if (ch7 > sup7) strictWins7.push({r: r7, q: qs7[r7], ch: ch7, sup: sup7});
    }
    if (strictWins7.length === 1 && strictWins7[0].r === 't' && (genCoal0[u7] || []).length >= 1 && (strictWins7[0].ch - strictWins7[0].sup) >= 2) { fireR7 = strictWins7[0].r; fireQ7 = strictWins7[0].q; fireCh7 = strictWins7[0].ch; fireSup7 = strictWins7[0].sup; }
    if (fireR7 !== null) {
      st7.superseded.push({u: u7, from: st7.L[u7], to: fireQ7, ep: ep7, ruler: fireR7});
      st7.L[u7] = fireQ7;
      for (const t7 of st7.tensions) if (t7.u === u7 && t7.ep === ep7) t7.resolved = true;
      return {action: 'REVISE', investigated: false, xStar: null, edit: 'relabel', newLabel: fireQ7, support: fireSup7, challengerMax: fireCh7, strictWinCount: strictWins7.length, coalition: coal7.slice(), strictWinners: strictWins7.map(function (w7) { return w7.r; }), rulerDetail: rulerDetail7.slice(), strictWinnersUnanchored: strictWinnersUnanchored7.slice(), blast: blast7};
    }
    return {action: 'PRESERVE', investigated: false, xStar: null, edit: null, newLabel: st7.L[u7], support: coal7.length ? massToSt7(st7, u7, st7.L[u7]) : 0, challengerMax: 0, strictWinCount: strictWins7.length, coalition: coal7.slice(), strictWinners: strictWins7.map(function (w7) { return w7.r; }), rulerDetail: rulerDetail7.slice(), strictWinnersUnanchored: strictWinnersUnanchored7.slice(), blast: blast7};
  }
  let curPos = endpoint0;
  for (const pres of presentations) {
    const type = pres.type;
    if (!pres.eligible) {
      ledger7.rows.push({
        seed: seed, seedIdx: seedIdx, ep: pres.ep, type: type, eligible: false, wrongTier: null, ineligibleReason: pres.ineligibleReason,
        u: -1, v: -1, probeStepsShared: 0, obs1: [], obs2: [], cfC0: null, coalitionGenesis: null,
        decisions: {FULLMESO: 'PRESERVE', RESET: 'PRESERVE', TIERD2: 'PRESERVE', TIERB: 'PRESERVE', TIERA: 'PRESERVE', EF: 'PRESERVE', INCORRECT: 'PRESERVE', NONE: 'PRESERVE', PARTIAL: 'PRESERVE'},
        correct: {FULLMESO: false, RESET: false, TIERD2: false, TIERB: false, TIERA: false, EF: false, INCORRECT: false, NONE: false, PARTIAL: false},
        rigCorrect: false,
        meso: null, resetInvestigated: false,
        labelsAfterMESO: stMeso.L.slice(), routeFULLMESO: {success: false, steps: null}
      });
      continue;
    }
    const u7 = pres.u, v7 = pres.v;
    const adjC = cloneAdj7(adjOrig7);
    if (type === 'NOISE' || type === 'CHANGE') addEdge7(adjC, u7, v7);
    const path7 = bfsPath7(obsAdj0, curPos, u7);
    assert(path7 && path7.length - 1 <= 24, 'TierDfull: probe path >24 seed ' + seed + ' ep ' + pres.ep);
    const obs1 = sortedAsc7(adjC[u7]);
    if (type === 'NOISE') removeEdge7(adjC, u7, v7);
    const nbrs7 = sortedAsc7(adjC[u7]);
    assert(nbrs7.length > 0, 'TierDfull: room isolated seed ' + seed);
    const wRoom7 = nbrs7[0];
    const obs2 = sortedAsc7(adjC[u7]);
    const persisting7 = obs1.filter(function (x7) { return obs2.includes(x7) && x7 !== u7; });
    const probePairs7 = [];
    for (let pi = 1; pi < path7.length; pi++) probePairs7.push([path7[pi - 1], path7[pi]]);
    probePairs7.push([u7, wRoom7]); probePairs7.push([wRoom7, u7]);
    for (const pr7 of probePairs7) { addTravPair7(stMeso, pr7[0], pr7[1]); addTravPair7(stReset, pr7[0], pr7[1]); addTravPair7(stRig, pr7[0], pr7[1]); }
    stReset.L = labels0.slice(); stReset.tensions = []; stReset.superseded = [];
    const mesoRes = mesoDecide7(stMeso, u7, pres.ep, persisting7, adjC);
    const resetRes = mesoDecide7(stReset, u7, pres.ep, persisting7, adjC);
    const rigRes = mesoDecide7(stRig, u7, pres.ep, persisting7, adjC);
    const mesoProbeSteps = (path7.length - 1) + 2 + (mesoRes.investigated ? 2 : 0);
    assert(mesoProbeSteps <= 28, 'TierDfull: meso probe >28 steps seed ' + seed);
    const bookKeys0 = new Set(book0.doors[u7] || []);
    const mem0 = membershipOf7(book0.doors, u7, labels0);
    const qC0 = pluralityOf7(book0.doors, u7, labels0);
    const misC0 = qC0 !== labels0[u7];
    let dTierD2 = 'PRESERVE';
    for (const x7 of persisting7) {
      if (labels0[x7] !== 'u' && !mem0.has(labels0[x7])) { dTierD2 = 'REVISE'; break; }
      if (misC0 && bookKeys0.has(x7) && labels0[x7] === qC0) { dTierD2 = 'REVISE'; break; }
    }
    const contra0 = persisting7.filter(function (x7) { return labels0[x7] !== labels0[u7]; });
    const dTierB = contra0.some(function (x7) { return !bookKeys0.has(x7) || pres.cfC0 >= 0.5; }) ? 'REVISE' : 'PRESERVE';
    const dTierA = contra0.length ? 'REVISE' : 'PRESERVE';
    const contraShuf7 = persisting7.filter(function (x7) { return labelsShuf7[x7] !== labelsShuf7[u7]; });
    const dInc = contraShuf7.length ? 'REVISE' : 'PRESERVE';
    const dEF = obs1.some(function (x7) { return obs2.includes(x7) && x7 !== u7 && !bookKeys0.has(x7); }) ? 'REVISE' : 'PRESERVE';
    const dNone = obs1.includes(v7) ? 'REVISE' : 'PRESERVE';
    const decisions = {FULLMESO: mesoRes.action, RESET: resetRes.action, TIERD2: dTierD2, TIERB: dTierB, TIERA: dTierA, EF: dEF, INCORRECT: dInc, NONE: dNone, PARTIAL: 'PRESERVE'};
    const correctAction = type === 'NOISE' ? 'PRESERVE' : 'REVISE';
    const correct = {};
    for (const arm of Object.keys(decisions)) correct[arm] = decisions[arm] === correctAction;
    const predSets7 = Array.from({length: N7}, function () { return new Set(); });
    function addE7(a7, b7) { predSets7[a7].add(b7); predSets7[b7].add(a7); }
    for (const k0 of Object.keys(stMeso.doors)) { const r0 = Number(k0); for (const nb0 of stMeso.doors[k0]) addE7(r0, nb0); }
    if (mesoRes.action === 'REVISE') { for (const x7 of obs1) addE7(u7, x7); for (const x7 of obs2) addE7(u7, x7); }
    const predAdj7 = predSets7.map(function (s7) { return [...s7]; });
    const pd7 = predDistTo7(predAdj7, v7);
    const wr7 = walkRoute(u7, v7, adjC, pd7, null, 144);
    curPos = u7;
    ledger7.rows.push({
      seed: seed, seedIdx: seedIdx, ep: pres.ep, type: type, eligible: true, wrongTier: type === 'WRONG' ? pres.tier : null, ineligibleReason: null,
      u: u7, v: v7, probeStepsShared: (path7.length - 1) + 2, mesoProbeSteps: mesoProbeSteps,
      obs1: obs1, obs2: obs2, cfC0: pres.cfC0, coalitionGenesis: pres.coalition0,
      decisions: decisions, correct: correct,
      rigCorrect: rigRes.action === correctAction,
      meso: {action: mesoRes.action, investigated: mesoRes.investigated, xStar: mesoRes.xStar, edit: mesoRes.edit, newLabel: mesoRes.newLabel, support: mesoRes.support, challengerMax: mesoRes.challengerMax, blast: mesoRes.blast, strictWins: (mesoRes.strictWinCount === undefined ? null : mesoRes.strictWinCount), coalition: (mesoRes.coalition || null), strictWinners: (mesoRes.strictWinners || null), rulerDetail: (mesoRes.rulerDetail || null), strictWinnersUnanchored: (mesoRes.strictWinnersUnanchored || null), genesisCoalition: (genCoal0[u7] || []), genesisStrict: (genStrict0[u7] || null), investigationsTotal: stMeso.investigations, supersededTotal: stMeso.superseded.length, tensionsOpen: stMeso.tensions.filter(function (t7) { return !t7.resolved; }).length},
      resetInvestigated: resetRes.investigated,
      resetDecide: {action: resetRes.action, edit: resetRes.edit, strictWins: (resetRes.strictWinCount === undefined ? null : resetRes.strictWinCount), coalition: (resetRes.coalition || null), strictWinners: (resetRes.strictWinners || null), rulerDetail: (resetRes.rulerDetail || null), strictWinnersUnanchored: (resetRes.strictWinnersUnanchored || null)},
      labelsAfterMESO: stMeso.L.slice(), routeFULLMESO: {success: wr7.success, steps: wr7.steps}
    });
  }
  totalInvestigationsMeso7 += stMeso.investigations;
  totalSupersededMeso7 += stMeso.superseded.length;
  totalInvestigationsReset7 += stReset.investigations;
}
function countCorrect7(arm) { return ledger7.rows.filter(function (r) { return r.correct[arm]; }).length; }
function subsetCorrect7(arm, types) { return ledger7.rows.filter(function (r) { return types.includes(r.type) && r.correct[arm]; }).length; }
ledger7.summary = {
  seeds: SEEDS_TF.length,
  episodes: ledger7.rows.length,
  eligibleEpisodes: ledger7.rows.filter(function (r) { return r.eligible; }).length,
  eligibleByType: {NOISE: ledger7.rows.filter(function (r) { return r.eligible && r.type === 'NOISE'; }).length, CHANGE: ledger7.rows.filter(function (r) { return r.eligible && r.type === 'CHANGE'; }).length, WRONG: ledger7.rows.filter(function (r) { return r.eligible && r.type === 'WRONG'; }).length},
  correctFULLMESO: countCorrect7('FULLMESO'), correctRESET: countCorrect7('RESET'), correctTIERD2: countCorrect7('TIERD2'), correctTIERB: countCorrect7('TIERB'), correctTIERA: countCorrect7('TIERA'), correctEF: countCorrect7('EF'),
  correctINCORRECT: countCorrect7('INCORRECT'), correctNONE: countCorrect7('NONE'), correctPARTIAL: countCorrect7('PARTIAL'),
  noiseFULLMESO: subsetCorrect7('FULLMESO', ['NOISE']), chgWrongFULLMESO: subsetCorrect7('FULLMESO', ['CHANGE', 'WRONG']),
  rescuesMESOvsRESET: ledger7.rows.filter(function (r) { return r.correct.FULLMESO && !r.correct.RESET; }).length,
  lossesMESOvsRESET: ledger7.rows.filter(function (r) { return !r.correct.FULLMESO && r.correct.RESET; }).length,
  rescuesMESOvsTIERD2: ledger7.rows.filter(function (r) { return r.correct.FULLMESO && !r.correct.TIERD2; }).length,
  lossesMESOvsTIERD2: ledger7.rows.filter(function (r) { return !r.correct.FULLMESO && r.correct.TIERD2; }).length,
  lateEpisodesMesoMinusReset: ledger7.rows.filter(function (r) { return r.ep >= 1 && r.correct.FULLMESO; }).length - ledger7.rows.filter(function (r) { return r.ep >= 1 && r.correct.RESET; }).length,
  investigationsMESO: totalInvestigationsMeso7, supersededMESO: totalSupersededMeso7, investigationsRESET: totalInvestigationsReset7,
  rigCorrectEpisodes: ledger7.rows.filter(function (r) { return r.rigCorrect; }).length,
  routeSuccessFULLMESO: ledger7.rows.filter(function (r) { return r.routeFULLMESO.success; }).length
};
ledger7.summary.permP_MESOminusRESET = pairedPermP7(ledger7.rows.map(function (r) { return Number(r.correct.FULLMESO) - Number(r.correct.RESET); }));
ledger7.summary.mesoMinusRESET = ledger7.summary.correctFULLMESO - ledger7.summary.correctRESET;
ledger7.summary.mesoMinusTIERD2 = ledger7.summary.correctFULLMESO - ledger7.summary.correctTIERD2;
if (TIERD_MODE === 'scan') {
  ledger7.gates = {
    scanOnlyReportOnly: true,
    eligibleGE216: ledger7.summary.eligibleEpisodes >= 216,
    geRESETplus4scan: ledger7.summary.correctFULLMESO >= ledger7.summary.correctRESET + 4,
    noiseGE64of80: ledger7.summary.noiseFULLMESO >= 64,
    noiseFULMESOeligible: ledger7.summary.eligibleByType.NOISE,
    noiseCorrectFULLMESO: ledger7.summary.noiseFULLMESO,
    eligibleEpisodes: ledger7.summary.eligibleEpisodes,
    eligibleByType: ledger7.summary.eligibleByType,
    mesoMinusRESET: ledger7.summary.mesoMinusRESET,
    mesoMinusTIERD2: ledger7.summary.mesoMinusTIERD2,
    rescuesMESOvsRESET: ledger7.summary.rescuesMESOvsRESET,
    lossesMESOvsRESET: ledger7.summary.lossesMESOvsRESET,
    investigationsMESO: ledger7.summary.investigationsMESO,
    supersededMESO: ledger7.summary.supersededMESO
  };
} else if (TIERD_MODE === 'conf') {
  ledger7.gates = {
    eligibleGE108: ledger7.summary.eligibleEpisodes >= 108,
    geRESETplus3: ledger7.summary.correctFULLMESO >= ledger7.summary.correctRESET + 3,
    geTIERD2plus3: ledger7.summary.correctFULLMESO >= ledger7.summary.correctTIERD2 + 3,
    noiseGE33of40: ledger7.summary.noiseFULLMESO >= 33,
    chgWrongGE55of80: ledger7.summary.chgWrongFULLMESO >= 55,
    rigLE100: ledger7.summary.rigCorrectEpisodes <= 100
  };
  ledger7.gates.PASS = Object.keys(ledger7.gates).every(function (k) { return ledger7.gates[k]; });
} else {
  ledger7.gates = {
    eligibleGE216: ledger7.summary.eligibleEpisodes >= 216,
    geRESETplus6: ledger7.summary.correctFULLMESO >= ledger7.summary.correctRESET + 6,
    geTIERD2plus6: ledger7.summary.correctFULLMESO >= ledger7.summary.correctTIERD2 + 6,
    noiseGE66of80: ledger7.summary.noiseFULLMESO >= 66,
    chgWrongGE100of160: ledger7.summary.chgWrongFULLMESO >= 100,
    rigLE200: ledger7.summary.rigCorrectEpisodes <= 200
  };
  ledger7.gates.PASS = Object.keys(ledger7.gates).every(function (k) { return ledger7.gates[k]; });
}
ledger7.sourceHash = djb2(source);
ledger7.canonicalHash = djb2(JSON.stringify(ledger7));
return ledger7;
