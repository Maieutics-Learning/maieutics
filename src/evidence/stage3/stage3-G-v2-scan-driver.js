// Stage 3 G-v1 GENERALIZED SUITE — SCAN driver. NOT FIRED at build.
// Built from verbatim frozen prefixes of stage3-3A-conf5-driver.js (c566d3da),
// stage3-3B-v4-conf-driver.js (583ff46a) and stage3-3C-v1-i-conf-driver.js (7fc6608a),
// parameterized to a new graph family G2 (80 rooms, 5x16, masterSeed 20261220) with
// K_CHOICES [3,4,5,6] and three frozen-bar challenges G-3A / G-3B / G-3C(i).
// Status: parse-checked constructed-only + non-reserved diagnostic smoke seeds 1-3 only;
// ZERO reserved seeds scored. Fires only after owner countersign naming this driver hash
// + separate fire order. Scan sets no bar; 3C (ii)/(iii) v1 FAILs stand STOP (diagnostics only).

// Stage 3C V1 sub-claim (i) CONF driver — NOT FIRED. Built from the verbatim frozen
// 3B v4 conf driver prefix (GM0 120-row identity, adjHash 068a7f88, wfB, B13/B11/B15,
// missing-data soft SBM EM, BIC K selection) + 3A v5 continuePolicy generalised 48 -> N3.
// Status: parse-checked constructed-only + non-reserved diagnostic smoke seeds 1-3 only;
// ZERO reserved seeds scored. Fires only after owner countersign naming this driver hash
// + separate fire order. CONF: same frozen (i) detection logic/bars as scan driver 377520ac... and calib driver 223e4280...,
// fresh seeds 133001-133040 x2 bit-identical; (ii)/(iii) diagnostics only (no verdict/license).
// Sets NO bar. A conf PASS x2 establishes sub-claim (i) detection at claim grade, scoped.
const N = 48, PER_CLUSTER = 16, P_IN = .22, P_OUT = .022, MASTER_BASE = 20261214, TWIN_SEED = 20261216;
const SIGMA_SALT = 12; // wfB salt frozen from 1.5 confirmatory (policies wfB salt 12)
function mulberry32(a) {
  return function () {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    var t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
function choiceIndex(seed, step, salt, len) {
  return Math.floor(mulberry32(seed * 1000003 + step * 131 + salt)() * len);
}
function startNode(seed) {
  return Math.floor(mulberry32(seed * 131 + 7)() * N);
}
function clusterOf(i) { return Math.floor(i / PER_CLUSTER); }
function buildGraph() {
  for (var attempt = 0; attempt < 1000; attempt++) {
    var seed = MASTER_BASE + attempt, rng = mulberry32(seed);
    var adj = []; for (var i = 0; i < N; i++) adj.push([]);
    var edges = 0;
    for (var a = 0; a < N; a++) for (var b = a + 1; b < N; b++) {
      var p = clusterOf(a) === clusterOf(b) ? P_IN : P_OUT;
      if (rng() < p) { adj[a].push(b); adj[b].push(a); edges++; }
    }
    var seen = [0], vis = {}; vis[0] = 1;
    for (var q = 0; q < seen.length; q++) {
      var nb = adj[seen[q]];
      for (var k = 0; k < nb.length; k++) if (!vis[nb[k]]) { vis[nb[k]] = 1; seen.push(nb[k]); }
    }
    if (seen.length === N) {
      var degs = adj.map(function (x) { return x.length; });
      return { adj: adj, clusterIds: adj.map(function (_, i) { return clusterOf(i); }),
        masterSeedUsed: seed, attempts: attempt + 1, edges: edges,
        degMean: +(degs.reduce(function (x, y) { return x + y; }, 0) / N).toFixed(6),
        degMin: Math.min.apply(null, degs), degMax: Math.max.apply(null, degs) };
    }
  }
  throw new Error("buildGraph: no connected candidate in 1000 attempts");
}
function djb2(str) {
  var h = 5381;
  for (var i = 0; i < str.length; i++) h = ((h << 5) + h + str.charCodeAt(i)) >>> 0;
  return ("0000000" + h.toString(16)).slice(-8);
}
function buildTwin(G) {
  var perm = []; for (var i = 0; i < N; i++) perm.push(i);
  var rng = mulberry32(TWIN_SEED);
  for (var k = N - 1; k > 0; k--) { var j = Math.floor(rng() * (k + 1)); var t = perm[k]; perm[k] = perm[j]; perm[j] = t; }
  var adjP = []; for (var a = 0; a < N; a++) adjP.push([]);
  var clusP = new Array(N);
  for (var old = 0; old < N; old++) {
    adjP[perm[old]] = G.adj[old].map(function (x) { return perm[x]; });
    clusP[perm[old]] = G.clusterIds[old];
  }
  return { adj: adjP, clusterIds: clusP, perm: perm };
}
function runArm(seed, adj, arm, salt, start, steps) {
  var counts = new Array(N).fill(0), disc = new Array(N).fill(-1), dc = 0;
  var trace = [start]; counts[start] = 1;
  function discover(node) {
    if (disc[node] < 0) disc[node] = dc++;
    var nb = adj[node];
    for (var i = 0; i < nb.length; i++) if (disc[nb[i]] < 0) disc[nb[i]] = dc++;
  }
  discover(start);
  var cur = start, prev = -1;
  for (var step = 0; step < steps; step++) {
    var nbrs = adj[cur], next;
    if (arm === "nav") {
      var mn = Infinity;
      for (var i2 = 0; i2 < nbrs.length; i2++) if (counts[nbrs[i2]] < mn) mn = counts[nbrs[i2]];
      var tied = nbrs.filter(function (x) { return counts[x] === mn; });
      tied.sort(function (a, b) { return disc[a] - disc[b]; });
      next = tied[choiceIndex(seed, step, salt, tied.length)];
    } else if (arm === "nb") {
      var cands = prev < 0 ? nbrs.slice() : nbrs.filter(function (x) { return x !== prev; });
      if (!cands.length) cands = nbrs.slice();
      next = cands[choiceIndex(seed, step, salt, cands.length)];
    } else {
      next = nbrs[choiceIndex(seed, step, salt, nbrs.length)];
    }
    counts[next]++; trace.push(next); prev = cur; cur = next; discover(cur);
  }
  return trace;
}

const spectral = "function jacobiEigen(Ain) {\n  var n = Ain.length;\n  var A = Ain.map(function (r) { return r.slice(); });\n  var V = [];\n  for (var i = 0; i < n; i++) { V.push(new Array(n).fill(0)); V[i][i] = 1; }\n  for (var sweep = 0; sweep < 200; sweep++) {\n    var off = 0;\n    for (var p = 0; p < n; p++) for (var q = p + 1; q < n; q++) off += A[p][q] * A[p][q];\n    if (off < 1e-20) break;\n    for (var pp = 0; pp < n - 1; pp++) for (var qq = pp + 1; qq < n; qq++) {\n      var apq = A[pp][qq]; if (Math.abs(apq) < 1e-13) continue;\n      var app = A[pp][pp], aqq = A[qq][qq];\n      var tau = (aqq - app) / (2 * apq);\n      var t = (tau >= 0 ? 1 : -1) / (Math.abs(tau) + Math.sqrt(1 + tau * tau));\n      var c = 1 / Math.sqrt(1 + t * t), s = t * c;\n      for (var k = 0; k < n; k++) { var akp = A[k][pp], akq = A[k][qq]; A[k][pp] = c * akp - s * akq; A[k][qq] = s * akp + c * akq; }\n      for (var k2 = 0; k2 < n; k2++) { var apk = A[pp][k2], aqk = A[qq][k2]; A[pp][k2] = c * apk - s * aqk; A[qq][k2] = s * apk + c * aqk; }\n      for (var k3 = 0; k3 < n; k3++) { var vkp = V[k3][pp], vkq = V[k3][qq]; V[k3][pp] = c * vkp - s * vkq; V[k3][qq] = s * vkp + c * vkq; }\n    }\n  }\n  var idx = []; for (var i2 = 0; i2 < n; i2++) idx.push(i2);\n  idx.sort(function (x, y) { return A[x][x] - A[y][y]; });\n  var vecs = idx.map(function (col) {\n    var v = []; for (var r = 0; r < n; r++) v.push(V[r][col]);\n    return v;\n  });\n  return { vals: idx.map(function (i) { return A[i][i]; }), vecs: vecs };\n}\nfunction dist2(a, b) { var d = 0; for (var j = 0; j < a.length; j++) { var df = a[j] - b[j]; d += df * df; } return d; }\nfunction farthestGreedy(pts, startIdx, K) {\n  var centers = [pts[startIdx].slice()];\n  while (centers.length < K) {\n    var bi = -1, bd = -1;\n    for (var i = 0; i < pts.length; i++) { var md = Infinity; for (var c = 0; c < centers.length; c++) { var d = dist2(pts[i], centers[c]); if (d < md) md = d; } if (md > bd) { bd = md; bi = i; } }\n    centers.push(pts[bi].slice());\n  }\n  return centers;\n}\nfunction kmeansRun(pts, centers0) {\n  var n = pts.length, dim = pts[0].length, K = centers0.length;\n  var centers = centers0.map(function (c) { return c.slice(); });\n  var lab = new Array(n).fill(-1);\n  for (var it = 0; it < 200; it++) {\n    var changed = false;\n    for (var i = 0; i < n; i++) { var bc = 0, bd = Infinity; for (var c = 0; c < K; c++) { var d = dist2(pts[i], centers[c]); if (d < bd) { bd = d; bc = c; } } if (lab[i] !== bc) { lab[i] = bc; changed = true; } }\n    var nc = centers.map(function () { return new Array(dim).fill(0); }), cnt = new Array(K).fill(0);\n    for (var i2 = 0; i2 < n; i2++) { cnt[lab[i2]]++; for (var j = 0; j < dim; j++) nc[lab[i2]][j] += pts[i2][j]; }\n    for (var c2 = 0; c2 < K; c2++) if (cnt[c2]) for (var j2 = 0; j2 < dim; j2++) centers[c2][j2] = nc[c2][j2] / cnt[c2];\n    if (!changed) break;\n  }\n  var inertia = 0; for (var i3 = 0; i3 < n; i3++) inertia += dist2(pts[i3], centers[lab[i3]]);\n  return { lab: lab, inertia: inertia };\n}\nfunction kmeansMulti(pts) {\n  var n = pts.length, dim = pts[0].length;\n  var cen = new Array(dim).fill(0);\n  pts.forEach(function (p) { for (var j = 0; j < dim; j++) cen[j] += p[j]; });\n  for (var j2 = 0; j2 < dim; j2++) cen[j2] /= n;\n  var farC = 0, nearC = 0, bdF = -1, bdN = Infinity;\n  for (var i = 0; i < n; i++) { var d = dist2(pts[i], cen); if (d > bdF) { bdF = d; farC = i; } if (d < bdN) { bdN = d; nearC = i; } }\n  var starts = [0, n - 1, Math.floor(n / 2), Math.floor(n / 3), Math.floor(2 * n / 3), farC, nearC];\n  var seenS = {}, best = null;\n  for (var si = 0; si < starts.length; si++) { var st = starts[si]; if (seenS[st]) continue; seenS[st] = 1; var r = kmeansRun(pts, farthestGreedy(pts, st, 3)); if (!best || r.inertia < best.inertia) best = r; }\n  return best.lab;\n}\nfunction spectralLabels(adj, nodes) {\n  var n = nodes.length;\n  if (n < 6) { var s = []; for (var i = 0; i < n; i++) s.push(i); return s; } // singleton convention, guard only\n  var pos = {}; nodes.forEach(function (v, i) { pos[v] = i; });\n  var L = [];\n  for (var i2 = 0; i2 < n; i2++) { L.push(new Array(n).fill(0)); }\n  for (var i3 = 0; i3 < n; i3++) {\n    var deg = 0;\n    var nbrs = adj[nodes[i3]];\n    for (var k = 0; k < nbrs.length; k++) if (pos[nbrs[k]] !== undefined) { L[i3][pos[nbrs[k]]] -= 1; deg++; }\n    L[i3][i3] = deg;\n  }\n  var vecs = jacobiEigen(L).vecs; // vecs[0]=constant; use next 3 nontrivial\n  var pts = nodes.map(function (v, i) {\n    var r = [vecs[1][i], vecs[2][i], vecs[3][i]];\n    var norm = Math.sqrt(r[0] * r[0] + r[1] * r[1] + r[2] * r[2]) || 1;\n    return r.map(function (x) { return x / norm; });\n  });\n  return kmeansMulti(pts, 3);\n}\n";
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
    if (!nbrs.length) {
      next = cur; // room isolated in adj2: no move exists, stay in place this step (crash fix, see header)
    } else if (unvisited.length) {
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
function exactPermP(diffs) {
  // Exact sign-flip perm p (one-sided) by DP over scaled-integer sums (scale 1e9).
  // Replaces scan-driver 1<<n enumeration, which overflowed 32-bit at n=40.
  const xs = diffs.map(x => Math.round(x * 1e9));
  const obs = xs.reduce((a, b) => a + b, 0);
  let dist = new Map([[0, 1]]);
  for (const x of xs) {
    const nx = new Map();
    for (const [s, c] of dist) {
      nx.set(s + x, (nx.get(s + x) || 0) + c);
      nx.set(s - x, (nx.get(s - x) || 0) + c);
    }
    dist = nx;
  }
  let ge = 0, tot = 0;
  for (const [s, c] of dist) { tot += c; if (s >= obs) ge += c; }
  return ge / tot;
}

function assert(condition, message) { if (!condition) throw Error(message); }
const mean = values => values.length ? values.reduce((sum, n) => sum + n, 0) / values.length : null;
const winsOf = diffs => diffs.filter(x => x > 0).length;
function pickK(rng, list, k) {
  const a = list.slice();
  for (let i = 0; i < k; i++) { const j = i + Math.floor(rng() * (a.length - i)); const t = a[i]; a[i] = a[j]; a[j] = t; }
  return a.slice(0, k);
}
function rewiringFor(seed, adj1, clusterIds) {
  const rng = mulberry32(555000 + seed);
  const A = Math.floor(rng() * 3);
  const B = (A + 1 + Math.floor(rng() * 2)) % 3;
  const inA = [], crossAB = [], nonInA = [], nonCrossAB = [];
  for (let u = 0; u < 48; u++) for (let v = u + 1; v < 48; v++) {
    const sameA = clusterIds[u] === A && clusterIds[v] === A;
    const cross = (clusterIds[u] === A && clusterIds[v] === B) || (clusterIds[u] === B && clusterIds[v] === A);
    const isEdge = adj1[u].indexOf(v) >= 0;
    if (sameA && isEdge) inA.push([u, v]); else if (sameA && !isEdge) nonInA.push([u, v]);
    else if (cross && isEdge) crossAB.push([u, v]); else if (cross && !isEdge) nonCrossAB.push([u, v]);
  }
  const removed = pickK(rng, inA, 3).concat(pickK(rng, crossAB, 3));
  const added = pickK(rng, nonInA, 3).concat(pickK(rng, nonCrossAB, 3));
  const removedSet = new Set(removed.map(p => p[0] + '-' + p[1]));
  const adj2 = adj1.map(list => list.slice());
  for (const p of removed) { adj2[p[0]] = adj2[p[0]].filter(x => x !== p[1]); adj2[p[1]] = adj2[p[1]].filter(x => x !== p[0]); }
  for (const p of added) { adj2[p[0]].push(p[1]); adj2[p[1]].push(p[0]); }
  adj2.forEach(list => list.sort((x, y) => x - y));
  const unchanged = [];
  for (let u = 0; u < 48; u++) for (const v of adj1[u]) if (u < v && !removedSet.has(u + '-' + v)) unchanged.push([u, v]);
  return {A: A, B: B, removed: removed, added: added, adj2: adj2, unchanged: unchanged};
}
function evidenceTimed(traceSlice, adjOfIndex) {
  const counts = Object.create(null);
  const doors = Object.create(null);
  const seen = new Set();
  traceSlice.forEach(function (room, idx) {
    counts[room] = (counts[room] ?? 0) + 1;
    if (counts[room] !== 1) return;
    const list = Object.freeze(adjOfIndex(idx)[room].slice());
    doors[room] = list;
    seen.add(room);
    for (const neighbor of list) seen.add(neighbor);
  });
  return Object.freeze({trace: Object.freeze(traceSlice.slice()), counts: Object.freeze(counts),
    order: Object.freeze([...seen]), doors: Object.freeze(doors)});
}
function pairAcc(model, pairs, clusterIds) {
  let correct = 0;
  for (const p of pairs) {
    const a = p[0], b = p[1];
    const ga = model.groups.get(a), gb = model.groups.get(b);
    const pred = (ga !== undefined && gb !== undefined) ? (ga === gb) : false;
    const actual = clusterIds[a] === clusterIds[b];
    if (pred === actual) correct++;
  }
  return pairs.length ? correct / pairs.length : null;
}

const N1 = 80, C1 = 5, PER_CLUSTER1 = 16, P_IN1 = .22, P_OUT1 = .022, MASTER_BASE1 = 20261220;
function clusterOf1(i) { return Math.floor(i / PER_CLUSTER1); }
function startNode1(seed) { return Math.floor(mulberry32(seed * 131 + 7)() * N1); }
function buildGraph1() {
  for (var attempt = 0; attempt < 1000; attempt++) {
    var seed = MASTER_BASE1 + attempt, rng = mulberry32(seed);
    var adj = []; for (var i = 0; i < N1; i++) adj.push([]);
    var edges = 0;
    for (var a = 0; a < N1; a++) for (var b = a + 1; b < N1; b++) {
      var p = clusterOf1(a) === clusterOf1(b) ? P_IN1 : P_OUT1;
      if (rng() < p) { adj[a].push(b); adj[b].push(a); edges++; }
    }
    var seen = [0], vis = {}; vis[0] = 1;
    for (var q = 0; q < seen.length; q++) {
      var nb = adj[seen[q]];
      for (var k = 0; k < nb.length; k++) if (!vis[nb[k]]) { vis[nb[k]] = 1; seen.push(nb[k]); }
    }
    if (seen.length === N1) {
      var degs = adj.map(function (x) { return x.length; });
      return { adj: adj, clusterIds: adj.map(function (_, i) { return clusterOf1(i); }),
        masterSeedUsed: seed, attempts: attempt + 1, edges: edges,
        degMean: +(degs.reduce(function (x, y) { return x + y; }, 0) / N1).toFixed(6),
        degMin: Math.min.apply(null, degs), degMax: Math.max.apply(null, degs) };
    }
  }
  throw new Error("buildGraph1: no connected candidate in 1000 attempts");
}
function runArm1(seed, adj, arm, salt, start, steps) {
  var counts = new Array(N1).fill(0), disc = new Array(N1).fill(-1), dc = 0;
  var trace = [start]; counts[start] = 1;
  function discover(node) {
    if (disc[node] < 0) disc[node] = dc++;
    var nb = adj[node];
    for (var i = 0; i < nb.length; i++) if (disc[nb[i]] < 0) disc[nb[i]] = dc++;
  }
  discover(start);
  var cur = start, prev = -1;
  for (var step = 0; step < steps; step++) {
    var nbrs = adj[cur], next;
    if (!nbrs.length) { next = cur; } // stay-put crash fix inherited
    else if (arm === "nav") {
      var mn = Infinity;
      for (var i2 = 0; i2 < nbrs.length; i2++) if (counts[nbrs[i2]] < mn) mn = counts[nbrs[i2]];
      var tied = nbrs.filter(function (x) { return counts[x] === mn; });
      tied.sort(function (a, b) { return disc[a] - disc[b]; });
      next = tied[choiceIndex(seed, step, salt, tied.length)];
    } else if (arm === "nb") {
      var cands = prev < 0 ? nbrs.slice() : nbrs.filter(function (x) { return x !== prev; });
      if (!cands.length) cands = nbrs.slice();
      next = cands[choiceIndex(seed, step, salt, cands.length)];
    } else {
      next = nbrs[choiceIndex(seed, step, salt, nbrs.length)];
    }
    counts[next]++; trace.push(next); prev = cur; cur = next; discover(cur);
  }
  return trace;
}
function runArmWF1(seed, adj, salt, start, steps) {
  // frozen wfB branch of runArmWF / continuePolicy, with 48 replaced by N1 and relaxation bound N1.
  var counts = new Array(N1).fill(0), disc = new Array(N1).fill(-1), dc = 0;
  var doorsObserved = {};
  var trace = [start]; counts[start] = 1;
  function discover(node) {
    if (disc[node] < 0) disc[node] = dc++;
    if (!doorsObserved[node]) doorsObserved[node] = adj[node].slice();
    var nb = adj[node];
    for (var i = 0; i < nb.length; i++) if (disc[nb[i]] < 0) disc[nb[i]] = dc++;
  }
  discover(start);
  var cur = start;
  for (var step = 0; step < steps; step++) {
    var nbrs = adj[cur], next;
    var unvisited = nbrs.filter(function (x) { return counts[x] === 0; });
    if (!nbrs.length) {
      next = cur; // stay-put crash fix inherited
    } else if (unvisited.length) {
      unvisited.sort(function (a, b) { return disc[a] - disc[b]; });
      next = unvisited[0];
    } else {
      var entered = [];
      for (var r = 0; r < N1; r++) if (counts[r] > 0) entered.push(r);
      var sources = entered.filter(function (room) {
        return doorsObserved[room].some(function (x) { return counts[x] === 0; });
      });
      if (!sources.length) {
        var mn = Infinity;
        for (var i2 = 0; i2 < nbrs.length; i2++) if (counts[nbrs[i2]] < mn) mn = counts[nbrs[i2]];
        var tied = nbrs.filter(function (x) { return counts[x] === mn; });
        tied.sort(function (a, b) { return disc[a] - disc[b]; });
        next = tied[choiceIndex(seed, step, salt, tied.length)];
      } else {
        var distB = new Array(N1).fill(Infinity), srcDisc = new Array(N1).fill(-1);
        sources.forEach(function (s) { distB[s] = 0; srcDisc[s] = disc[s]; });
        var changed = true, passes = 0;
        while (changed && passes < N1) {
          changed = false; passes++;
          for (var pi = 0; pi < entered.length; pi++) {
            var roomP = entered[pi];
            if (distB[roomP] === Infinity) continue;
            for (var pj = 0; pj < doorsObserved[roomP].length; pj++) {
              var pn = doorsObserved[roomP][pj];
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
    counts[next]++; trace.push(next); cur = next; discover(cur);
  }
  return trace;
}
const spectralExtra = "\n" +
"function kmeansMultiK(pts, K) {\n" +
"  var n = pts.length, dim = pts[0].length;\n" +
"  var cen = new Array(dim).fill(0);\n" +
"  pts.forEach(function (p) { for (var j = 0; j < dim; j++) cen[j] += p[j]; });\n" +
"  for (var j2 = 0; j2 < dim; j2++) cen[j2] /= n;\n" +
"  var farC = 0, nearC = 0, bdF = -1, bdN = Infinity;\n" +
"  for (var i = 0; i < n; i++) { var d = dist2(pts[i], cen); if (d > bdF) { bdF = d; farC = i; } if (d < bdN) { bdN = d; nearC = i; } }\n" +
"  var starts = [0, n - 1, Math.floor(n / 2), Math.floor(n / 3), Math.floor(2 * n / 3), farC, nearC];\n" +
"  var seenS = {}, best = null;\n" +
"  for (var si = 0; si < starts.length; si++) { var st = starts[si]; if (seenS[st]) continue; seenS[st] = 1; var r = kmeansRun(pts, farthestGreedy(pts, st, K)); if (!best || r.inertia < best.inertia) best = r; }\n" +
"  return best.lab;\n" +
"}\n" +
"function normalizedTauEmbeddingK(adj, nodes, dims) {\n" +
"  var n = nodes.length;\n" +
"  var A = adjacencyMatrix(adj, nodes);\n" +
"  var deg = A.map(function (row) { return row.reduce(function (a, b) { return a + b; }, 0); });\n" +
"  var tau = n ? deg.reduce(function (a, b) { return a + b; }, 0) / n : 0;\n" +
"  var L = Array.from({length: n}, () => new Array(n).fill(0));\n" +
"  for (var i = 0; i < n; i++) for (var j = 0; j < n; j++) {\n" +
"    var di = 1 / Math.sqrt(deg[i] + tau), dj = 1 / Math.sqrt(deg[j] + tau);\n" +
"    L[i][j] = (i === j ? 1 : 0) - di * A[i][j] * dj;\n" +
"  }\n" +
"  var vecs = jacobiEigen(L).vecs;\n" +
"  return nodes.map(function (v, i) {\n" +
"    var r = [];\n" +
"    for (var d = 1; d <= dims; d++) r.push(vecs[d] ? vecs[d][i] : 0);\n" +
"    var norm = Math.sqrt(r.reduce(function (a, b) { return a + b * b; }, 0)) || 1;\n" +
"    return r.map(function (x) { return x / norm; });\n" +
"  });\n" +
"}\n" +
"function normalizedTauSpectralLabelsK(adj, nodes, K) {\n" +
"  var n = nodes.length;\n" +
"  if (n < 6) { var s = []; for (var i = 0; i < n; i++) s.push(i); return s; }\n" +
"  return kmeansMultiK(normalizedTauEmbeddingK(adj, nodes, K - 1), K);\n" +
"}\n";
const spectralK = spectral + spectralExtra;
const buildModelForK = (function () {
  let src = buildModelFor.toString();
  src = src.replace('function buildModelFor(variant)', 'function buildModelForK(variant, Ksel)');
  src = src.replace('+ spectral +', '+ spectralK +');
  src = src.replace('const VARIANT = ${JSON.stringify(variant)};', 'const VARIANT = ${JSON.stringify(variant)}; const KUSE = ${JSON.stringify(Ksel)};');
  src = src.replace('const labels = normalizedTauSpectralLabels(adjacency, visited, 2);', 'const labels = normalizedTauSpectralLabelsK(adjacency, visited, KUSE);');
  return new Function('spectralK', 'return (' + src + ')')(spectralK);
})();
const specFns = new Function('"use strict";\n' + spectral + '\nreturn {jacobiEigen: jacobiEigen, kmeansMulti: kmeansMulti};')();
function pickKByEigengap(adj, visited) {
  // Draft v2 rule verbatim: normalized Laplacian on induced visited subgraph;
  // eigenvalues > 1e-9 sorted ascending, up to 5 (trivial zero discarded);
  // d(K) = mu_K - mu_(K-1) with synthetic mu_0 := 0;
  // strict ascending evaluation K in {3,4,5}, update iff d(K) - bestD > 1e-12; fallback K=3 if m<3.
  const pos = new Map(visited.map((v, i) => [v, i]));
  const n = visited.length;
  const A = Array.from({length: n}, () => new Array(n).fill(0));
  visited.forEach((v, i) => { for (const nb of adj[v]) if (pos.has(nb)) A[i][pos.get(nb)] = 1; });
  const deg = A.map(r => r.reduce((a, b) => a + b, 0));
  const L = Array.from({length: n}, () => new Array(n).fill(0));
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const di = deg[i] > 0 ? 1 / Math.sqrt(deg[i]) : 0;
    const dj = deg[j] > 0 ? 1 / Math.sqrt(deg[j]) : 0;
    L[i][j] = (i === j ? 1 : 0) - di * A[i][j] * dj;
  }
  const mu = specFns.jacobiEigen(L).vals.filter(x => x > 1e-9).slice(0, 5);
  const m = mu.length;
  if (m < 3) return {K: 3, fallback: true, mu: mu, ds: null};
  const ds = {};
  let bestK = 3, bestD = -Infinity;
  for (let K = 3; K <= 5 && K <= m; K++) {
    const d = mu[K - 1] - (K - 2 >= 0 ? mu[K - 2] : 0);
    ds[K] = d;
    if (d - bestD > 1e-12) { bestD = d; bestK = K; }
  }
  return {K: bestK, fallback: false, mu: mu, ds: ds};
}
function obsAdjacency(ev) {
  // Symmetric union of doors of visited rooms only (no unobserved edges).
  const m = new Map();
  for (const v of Object.keys(ev.doors)) {
    const vv = Number(v);
    if (!m.has(vv)) m.set(vv, []);
    for (const u of ev.doors[v]) {
      if (!m.has(u)) m.set(u, []);
      m.get(u).push(vv); m.get(vv).push(u);
    }
  }
  return m;
}
function smoothLabels(ev, model, R) {
  // Draft v2 R=2 synchronous majority refinement: read immutable lab_old, write lab_new.
  const A = obsAdjacency(ev);
  let lab = new Map(model.groups);
  const rooms = Object.keys(ev.doors).map(Number).concat(ev.order.filter(u => !ev.doors[u])).sort((x, y) => x - y);
  for (let it = 0; it < R; it++) {
    const next = new Map(lab);
    for (const u of rooms) {
      const votes = new Map();
      for (const nb of (A.get(u) || [])) {
        const g = lab.get(nb);
        if (g !== undefined) votes.set(g, (votes.get(g) || 0) + 1);
      }
      if (!votes.size) continue; // isolated in observed-edge adjacency: keep current label
      let bestV = -1;
      for (const c of votes.values()) if (c > bestV) bestV = c;
      const cur = lab.get(u);
      if (cur !== undefined && (votes.get(cur) || 0) === bestV) { next.set(u, cur); continue; }
      const sorted = [...votes.keys()].sort((a, b) => a - b);
      next.set(u, sorted.find(g => votes.get(g) === bestV));
    }
    lab = next;
  }
  return {groups: lab};
}
function probesFor(seed, clusterIds) {
  // lexicographic (u<v) candidate lists, sampled with frozen pickK; independent of walk.
  const rng = mulberry32(777000 + seed);
  const intra = Array.from({length: C1}, () => []), cross = {};
  for (let a = 0; a < C1; a++) for (let b = a + 1; b < C1; b++) cross[a + '-' + b] = [];
  for (let u = 0; u < N1; u++) for (let v = u + 1; v < N1; v++) {
    const cu = clusterIds[u], cv = clusterIds[v];
    if (cu === cv) intra[cu].push([u, v]);
    else cross[Math.min(cu, cv) + '-' + Math.max(cu, cv)].push([u, v]);
  }
  const pairs = [];
  for (let a = 0; a < C1; a++) pairs.push(...pickK(rng, intra[a], 3));
  for (let a = 0; a < C1; a++) for (let b = a + 1; b < C1; b++) pairs.push(...pickK(rng, cross[a + '-' + b], 2));
  return pairs;
}

// ===== Stage 3B v3 SCAN driver header (supersedes v2 header lines above) =====
// Derived from countersigned v2 scan driver (7eaefbc3...) by minimal diffs ONLY:
// (1) frozen prefix above (identity 120/120 + GM0 068a7f88) verbatim UNCHANGED;
// (2) v3SoftSbmEM (missing-data soft SBM EM over observed door rows of visited rooms,
// K=selected K, lambda=10, R=8) replaces v2 R=2 majority smoothing on FULL only;
// (3) seeds 125001-125040;
// (4) mode/scope/verdict strings + EM diagnostics. Everything else verbatim.
// Fires only after owner countersign naming this driver hash + separate fire order.
// ===== 3B v3 DIFF: missing-data soft SBM EM over observed door rows (FULL only) =====
function v3ObsPairs(ev) {
  const visited = new Set(Object.keys(ev.doors).map(Number));
  const rows = [];
  for (let u = 0; u < N1; u++) for (let v = u + 1; v < N1; v++) {
    if (!visited.has(u) && !visited.has(v)) continue;
    const y = (visited.has(u) && ev.doors[u].includes(v)) || (visited.has(v) && ev.doors[v].includes(u)) ? 1 : 0;
    rows.push([u, v, y]);
  }
  return rows;
}
function v3NormalizeLabels(groups, K) {
  const vals = [...new Set(groups.values())].sort((a, b) => a - b);
  let lab = new Map();
  const roomList = [...groups.keys()].sort((a, b) => a - b);
  vals.forEach((g, i) => { for (const u of roomList) if (groups.get(u) === g) lab.set(u, i); });
  for (let u = 0; u < N1; u++) if (!lab.has(u)) lab.set(u, 0);
  while (new Set(lab.values()).size > K) {
    const cnt = new Map();
    for (const c of lab.values()) cnt.set(c, (cnt.get(c) || 0) + 1);
    const sorted = [...cnt.entries()].sort((a, b) => a[1] - b[1] || a[0] - b[0]);
    const small = sorted[0][0], big = sorted[sorted.length - 1][0];
    for (const [u, c] of lab) if (c === small) lab.set(u, big);
  }
  while (new Set(lab.values()).size < K) {
    const cnt = new Map();
    for (const c of lab.values()) cnt.set(c, (cnt.get(c) || 0) + 1);
    const big = [...cnt.entries()].sort((a, b) => b[1] - a[1] || a[0] - b[0])[0][0];
    const members = [...lab.entries()].filter(([u, c]) => c === big).map(([u]) => u);
    const newC = Math.max(...lab.values()) + 1;
    members.filter((_, i) => i % 2 === 1).forEach(u => lab.set(u, newC));
  }
  const present = [...new Set(lab.values())].sort((a, b) => a - b);
  const remap = new Map(present.map((g, i) => [g, i]));
  for (const [u, c] of lab) lab.set(u, remap.get(c));
  return lab;
}
function v3SoftSbmEM(ev, initGroups, K, R, lam) {
  const rows = v3ObsPairs(ev);
  const inc = Array.from({length: N1}, () => []);
  for (const [u, v, y] of rows) { inc[u].push([v, y]); inc[v].push([u, y]); }
  const L0 = Array.from({length: K}, () => new Array(K).fill(0));
  const L1 = Array.from({length: K}, () => new Array(K).fill(0));
  const pbar = rows.reduce((s, r) => s + r[2], 0) / rows.length;
  const clamp = t => Math.min(1 - 1e-4, Math.max(1e-4, t));
  let lab = v3NormalizeLabels(initGroups, K);
  function fitTheta(z) {
    const num = Array.from({length: K}, () => new Array(K).fill(0));
    const den = Array.from({length: K}, () => new Array(K).fill(0));
    for (const [u, v, y] of rows) { const a = z.get(u), b = z.get(v); num[a][b] += y; num[b][a] += y; den[a][b] += 1; den[b][a] += 1; }
    const th = Array.from({length: K}, () => new Array(K).fill(0));
    for (let a = 0; a < K; a++) for (let b = a; b < K; b++) th[a][b] = th[b][a] = clamp((num[a][b] + lam * pbar) / (den[a][b] + lam));
    return th;
  }
  let th = fitTheta(lab);
  const fillLogs = () => { for (let a = 0; a < K; a++) for (let b = 0; b < K; b++) { L0[a][b] = Math.log(1 - th[a][b]); L1[a][b] = Math.log(th[a][b]); } };
  fillLogs();
  for (let it = 0; it < R; it++) {
    const post = new Array(N1);
    for (let u = 0; u < N1; u++) {
      const sc = new Array(K).fill(0);
      for (const [other, vy] of inc[u]) { const b = lab.get(other); for (let a = 0; a < K; a++) sc[a] += vy ? L1[a][b] : L0[a][b]; }
      const mx = Math.max(...sc);
      const w = sc.map(s => Math.exp(s - mx));
      const sw = w.reduce((a, b) => a + b, 0);
      post[u] = w.map(x => x / sw);
    }
    const num = Array.from({length: K}, () => new Array(K).fill(0));
    const den = Array.from({length: K}, () => new Array(K).fill(0));
    for (const [u, v, y] of rows) for (let a = 0; a < K; a++) {
      const pa = post[u][a];
      for (let b = 0; b < K; b++) { const w = pa * post[v][b]; num[a][b] += w * y; den[a][b] += w; }
    }
    for (let a = 0; a < K; a++) for (let b = a; b < K; b++)
      th[a][b] = th[b][a] = clamp((num[a][b] + num[b][a] + lam * pbar) / (den[a][b] + den[b][a] + lam));
    fillLogs();
    for (let u = 0; u < N1; u++) { let best = 0; for (let a = 1; a < K; a++) if (post[u][a] > post[u][best]) best = a; lab.set(u, best); }
  }
  return {groups: lab, observedPairs: rows.length};
}
// ===== Stage 3B v4 DIFF: BIC K selection + 4-start missing-data soft SBM EM (FULL only) =====
// Derived from countersigned v3 driver (8e7c2e9b...) per stage3-3B-v4-prereg-DRAFT.md.
// Only FULL's model construction changes; frozen GM0 prefix (identity 120/120 + GM0 068a7f88),
// G1, wfB explorer, probes, FROZEN-k3, nb+B13, rand+B13 and all bars are unchanged.
// No ground-truth adjacency, cluster IDs or room-ID prior; pairs with both endpoints
// unvisited are excluded entirely (never treated as absent).
function v4Dist2(a, b) { let s = 0; for (let j = 0; j < a.length; j++) { const d = a[j] - b[j]; s += d * d; } return s; }
function v4KmeansK(pts, K) {
  const n = pts.length, dim = pts[0].length;
  const run = (centers) => {
    let lab = new Array(n).fill(-1);
    for (let it = 0; it < 100; it++) {
      lab = new Array(n).fill(-1); let ch = false;
      for (let i = 0; i < n; i++) {
        let b = 0, bd = Infinity;
        for (let c = 0; c < K; c++) { const d = v4Dist2(pts[i], centers[c]); if (d < bd) { bd = d; b = c; } }
        if (lab[i] !== b) { lab[i] = b; ch = true; }
      }
      if (!ch) break;
      const nc = centers.map(() => new Array(dim).fill(0)), cnt = new Array(K).fill(0);
      for (let i = 0; i < n; i++) { cnt[lab[i]]++; for (let j = 0; j < dim; j++) nc[lab[i]][j] += pts[i][j]; }
      for (let c = 0; c < K; c++) if (cnt[c]) for (let j = 0; j < dim; j++) centers[c][j] = nc[c][j] / cnt[c];
    }
    let inertia = 0; for (let i = 0; i < n; i++) inertia += v4Dist2(pts[i], centers[lab[i]]);
    return {lab: lab, inertia: inertia};
  };
  let best = null;
  for (const st of [0, 1, 2, 3, 4, n - 1, Math.floor(n / 2), Math.floor(n / 3), Math.floor(2 * n / 3)]) {
    const centers = [pts[st].slice()];
    while (centers.length < K) {
      let bi = -1, bd = -1;
      for (let i = 0; i < n; i++) {
        let md = Infinity;
        for (const c of centers) md = Math.min(md, v4Dist2(pts[i], c));
        if (md > bd) { bd = md; bi = i; }
      }
      centers.push(pts[bi].slice());
    }
    const r = run(centers);
    if (!best || r.inertia < best.inertia) best = r;
  }
  return best.lab;
}
function v4ObsSpectralInit(ev, K) {
  const rows = v3ObsPairs(ev);
  const A = Array.from({length: N1}, () => new Array(N1).fill(0));
  for (const [u, v, y] of rows) if (y) { A[u][v] = 1; A[v][u] = 1; }
  const deg = A.map(r => r.reduce((a, b) => a + b, 0));
  const tau = deg.reduce((a, b) => a + b, 0) / N1;
  const L = Array.from({length: N1}, () => new Array(N1).fill(0));
  for (let i = 0; i < N1; i++) for (let j = 0; j < N1; j++) {
    const di = 1 / Math.sqrt(deg[i] + tau), dj = 1 / Math.sqrt(deg[j] + tau);
    L[i][j] = (i === j ? 1 : 0) - di * A[i][j] * dj;
  }
  const vecs = specFns.jacobiEigen(L).vecs;
  const pts = Array.from({length: N1}, (_, i) => {
    const r = []; for (let d = 1; d <= K - 1; d++) r.push(vecs[d] ? vecs[d][i] : 0);
    const norm = Math.sqrt(r.reduce((a, b) => a + b * b, 0)) || 1;
    return r.map(x => x / norm);
  });
  const lab = v4KmeansK(pts, K), m = new Map();
  for (let u = 0; u < N1; u++) m.set(u, lab[u]);
  return m;
}
function v4SbmLL(groups, K, lam, rows) {
  const pbar = rows.reduce((s, r) => s + r[2], 0) / rows.length;
  const num = Array.from({length: K}, () => new Array(K).fill(0));
  const den = Array.from({length: K}, () => new Array(K).fill(0));
  for (const [u, v, y] of rows) {
    const a = groups.get(u), b = groups.get(v);
    num[a][b] += y; num[b][a] += y; den[a][b]++; den[b][a]++;
  }
  const th = Array.from({length: K}, () => new Array(K).fill(0));
  for (let a = 0; a < K; a++) for (let b = a; b < K; b++)
    th[a][b] = th[b][a] = Math.min(1 - 1e-4, Math.max(1e-4, (num[a][b] + num[b][a] + lam * pbar) / (den[a][b] + den[b][a] + lam)));
  let ll = 0;
  for (const [u, v, y] of rows) {
    const t = th[groups.get(u)][groups.get(v)];
    ll += y ? Math.log(t) : Math.log(1 - t);
  }
  return {ll: ll, theta: th, nParams: K * (K + 1) / 2};
}
function v4FitForK(ev, K, rows, R, lam) {
  const spec = buildModelForK('B13', K)(ev).groups;
  const obsSpec = v4ObsSpectralInit(ev, K);
  const starts = [
    smoothLabels(ev, buildModelForK('B13', K)(ev), 2).groups, // S1: v3 init
    obsSpec,                                                  // S2: observed-adjacency spectral
    spec,                                                     // S3: raw induced spectral
    v3NormalizeLabels(obsSpec, K)                              // S4: compaction safeguard
  ];
  let best = null;
  for (const s of starts) {
    const m = v3SoftSbmEM(ev, s, K, R, lam);
    const ll = v4SbmLL(m.groups, K, lam, rows).ll;
    if (!best || ll > best.ll) best = {ll: ll, groups: m.groups, observedPairs: m.observedPairs};
  }
  return best;
}
function v4SelectBIC(ev, Ks, R, lam) {
  const rows = v3ObsPairs(ev);
  let best = null;
  for (const K of Ks) {
    const fit = v4FitForK(ev, K, rows, R, lam);
    const bic = -2 * fit.ll + (K * (K + 1) / 2) * Math.log(rows.length);
    assert(Number.isFinite(bic), 'Non-finite BIC');
    if (!best || bic < best.bic) best = {K: K, bic: bic, groups: fit.groups, ll: fit.ll, observedPairs: rows.length};
  }
  return best;
}

const N3 = 80 + 16, C3 = 5, NOVEL_START = 80, NOVEL_SIZE = 16;
const INTERVENTION_STEP = 24, DETECT_STEP = 40, WINDOW_START = 40, WINDOW_MOVES = 8, FINAL_STEP = 48;
const SURPRISE_CUT = 1;
function firstSeenOf(trace, adjOf) {
  const first = new Map();
  trace.forEach((r, idx) => {
    if (!first.has(r)) first.set(r, idx);
    for (const b of adjOf(idx)[r]) if (!first.has(b)) first.set(b, idx);
  });
  return first;
}
function novelWorldFor(seed, adj1, clusterIds) {
  const rng = mulberry32(900000 + seed);
  const A = Math.floor(rng() * C3);
  const members = []; for (let r = 0; r < N1; r++) if (clusterIds[r] === A) members.push(r);
  let adj2 = null, internal = [], attach = [], attempts = 0;
  for (; attempts < 1000; attempts++) {
    internal = [];
    for (let u = NOVEL_START; u < N3; u++) for (let v = u + 1; v < N3; v++) if (rng() < P_IN) internal.push([u, v]);
    const nav = pickK(rng, Array.from({length: NOVEL_SIZE}, (_, i) => NOVEL_START + i), 3);
    const hosts = pickK(rng, members, 3);
    attach = nav.map((u, i) => [u, hosts[i]]).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    adj2 = adj1.map(list => list.slice());
    while (adj2.length < N3) adj2.push([]);
    for (const [u, v] of internal) { adj2[u].push(v); adj2[v].push(u); }
    for (const [u, v] of attach) { adj2[u].push(v); adj2[v].push(u); }
    adj2.forEach(list => list.sort((x, y) => x - y));
    const seen = new Set([0]), q = [0];
    for (let qi = 0; qi < q.length; qi++) for (const nb of adj2[q[qi]]) if (!seen.has(nb)) { seen.add(nb); q.push(nb); }
    if (seen.size === N3) break;
  }
  assert(adj2 && adj2.length === N3, 'novelWorld connectivity');
  return {A: A, internal: internal, attach: attach, adj2: adj2,
    clusterIds3: clusterIds.concat(new Array(NOVEL_SIZE).fill(C3)), attempts: attempts + 1};
}
function observedSparse(ev) {
  const sparse = Object.fromEntries(ev.order.map(r => [r, []]));
  for (const a of Object.keys(ev.doors)) for (const b of ev.doors[a]) {
    if (!sparse[a].includes(b)) sparse[a].push(b);
    if (!sparse[b].includes(a)) sparse[b].push(a);
  }
  return sparse;
}
function surpriseScores(ev, first) {
  // Mouse-side structural surprise: for every discovered room b first seen after step 24,
  // s(b) = (# observed neighbors of b first seen after step 24) - (# observed neighbors first seen <= 24).
  // Uses only the mouse's own discovery-time log and observed doors; no cluster labels or k assumption.
  const sparse = observedSparse(ev), scores = new Map();
  for (const b of ev.order) {
    if (!first.has(b) || first.get(b) < 25) continue;
    let sNew = 0, sOld = 0;
    for (const nb of sparse[b]) {
      if (first.has(nb) && first.get(nb) >= 25) sNew++; else sOld++;
    }
    scores.set(b, sNew - sOld);
  }
  return scores;
}
function runArm3C(seed, adj1, adj2, arm, salt, start, steps) {
  // frozen nb/rand branch of runArm1 verbatim, with graph switching at step 24 (adj1 -> adj2).
  var counts = new Array(N3).fill(0), disc = new Array(N3).fill(-1), dc = 0;
  var trace = [start]; counts[start] = 1;
  var adj = adj1;
  function discover(node) {
    if (disc[node] < 0) disc[node] = dc++;
    for (var i = 0; i < adj[node].length; i++) if (disc[adj[node][i]] < 0) disc[adj[node][i]] = dc++;
  }
  discover(start);
  var cur = start, prev = -1;
  for (var step = 0; step < steps; step++) {
    if (step === INTERVENTION_STEP) adj = adj2;
    var nbrs = adj[cur], next;
    if (arm === 'nb') {
      var cands = prev < 0 ? nbrs.slice() : nbrs.filter(function (x) { return x !== prev; });
      if (!cands.length) cands = nbrs.slice();
      next = cands.length ? cands[choiceIndex(seed, step, salt, cands.length)] : cur;
    } else {
      next = nbrs.length ? nbrs[choiceIndex(seed, step, salt, nbrs.length)] : cur;
    }
    counts[next]++; trace.push(next); prev = cur; cur = next; discover(cur);
  }
  return trace;
}
function continuePolicy3C(traceIn, adj, arm, seed, salt, moves) {
  // v0.9conf H2 continuation (primary arm wfB): replay mouse-side state (counts/disc/
  // doorsObserved) from traceIn exactly as runArmWF maintained it, then continue with
  // the frozen wfB rule (v0.9 draft section 2) for `moves` steps.
  const trace = traceIn.slice();
  const counts = new Array(N3).fill(0);
  const disc = new Array(N3).fill(-1);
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
    if (!nbrs.length) {
      next = cur; // room isolated in adj2: no move exists, stay in place this step (crash fix, see header)
    } else if (unvisited.length) {
      unvisited.sort((a, b) => disc[a] - disc[b]);
      next = unvisited[0];
    } else {
      const entered = [];
      for (let r = 0; r < N3; r++) if (counts[r] > 0) entered.push(r);
      const sources = entered.filter(room => doorsObserved[room].some(x => counts[x] === 0));
      if (!sources.length) {
        let mn = Infinity;
        for (const x of nbrs) if (counts[x] < mn) mn = counts[x];
        const tied = nbrs.filter(x => counts[x] === mn);
        tied.sort((a, b) => disc[a] - disc[b]);
        next = tied[choiceIndex(seed, step, salt, tied.length)];
      } else {
        const distB = new Array(N3).fill(Infinity), srcDisc = new Array(N3).fill(-1);
        sources.forEach(s => { distB[s] = 0; srcDisc[s] = disc[s]; });
        let changed = true, passes = 0;
        while (changed && passes < N3) {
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
function postNovelProbes(seed, world) {
  // 24 predeclared pairs/seed touching the novel cluster: 6 novel-internal doors + 6 novel-internal non-doors
  // + 3 true attachment doors + 9 attachment non-doors. Independent of the walk by construction.
  const rng = mulberry32(911000 + seed);
  const nov = []; for (let u = NOVEL_START; u < N3; u++) for (let v = u + 1; v < N3; v++) nov.push([u, v]);
  const inSet = new Set(world.internal.map(p => p[0] + '-' + p[1]));
  const doorSet = new Set([...inSet, ...world.attach.map(p => p[0] + '-' + p[1])]);
  const inDoor = nov.filter(p => inSet.has(p[0] + '-' + p[1]));
  const inNon = nov.filter(p => !inSet.has(p[0] + '-' + p[1]));
  const att = [], nonAtt = [];
  for (let u = NOVEL_START; u < N3; u++) for (let v = 0; v < N1; v++) {
    if (world.clusterIds3[v] === world.A) {
      (doorSet.has(u + '-' + v) ? att : nonAtt).push([u, v]);
    }
  }
  assert(att.length === 3, 'attachment door count');
  return pickK(rng, inDoor, 6).concat(pickK(rng, inNon, 6)).concat(att, pickK(rng, nonAtt, 9));
}
function continuation3C(traceIn, adj1, adj2, arm, seed, salt, moves) {
  // Replay mouse-side counts/disc/doorsObserved from trace[0..40] with timed adjacency, then 8 moves.
  const counts = new Array(N3).fill(0), disc = new Array(N3).fill(-1), doorsObserved = {};
  let dc = 0;
  const trace = traceIn.slice();
  function discover(node, adjUse) {
    if (disc[node] < 0) disc[node] = dc++;
    if (!doorsObserved[node]) doorsObserved[node] = adjUse[node].slice();
    for (const nb of adjUse[node]) if (disc[nb] < 0) disc[nb] = dc++;
  }
  for (let idx = 0; idx < trace.length; idx++) { counts[trace[idx]]++; discover(trace[idx], idx < 25 ? adj1 : adj2); }
  let cur = trace[trace.length - 1], prev = trace.length > 1 ? trace[trace.length - 2] : -1;
  let novelTarget = 0, familiarTarget = 0;
  for (let m = 0; m < moves; m++) {
    const step = trace.length - 1, nbrs = adj2[cur];
    let next;
    if (arm === 'wfB' || arm === 'SHIFT') {
      let distToFlag = null;
      if (arm === 'SHIFT' && continuation3C.flagged.size) {
        // Observed-only graph: symmetric closure of doorsObserved over entered rooms.
        const obsAdj = Array.from({length: N3}, () => []);
        for (const r of Object.keys(doorsObserved)) {
          const a = Number(r);
          for (const b of doorsObserved[a]) { obsAdj[a].push(b); obsAdj[b].push(a); }
        }
        const dist = new Array(N3).fill(Infinity), queue = [];
        for (const f of continuation3C.flagged) if (counts[f] === 0 && obsAdj[f].length) { dist[f] = 0; queue.push(f); }
        for (let qi = 0; qi < queue.length; qi++) {
          for (const v of obsAdj[queue[qi]]) if (dist[v] === Infinity) { dist[v] = dist[queue[qi]] + 1; queue.push(v); }
        }
        const reach = nbrs.filter(x => dist[x] < Infinity);
        if (reach.length) { reach.sort((a, b) => (dist[a] - dist[b]) || (disc[a] - disc[b])); distToFlag = reach[0]; }
      }
      if (distToFlag !== null) {
        next = distToFlag;
      } else {
        const unvisited = nbrs.filter(x => counts[x] === 0);
        if (!nbrs.length) next = cur; // stay-put fix inherited
        else if (unvisited.length) { unvisited.sort((a, b) => disc[a] - disc[b]); next = unvisited[0]; }
        else {
          const entered = []; for (let r = 0; r < N3; r++) if (counts[r] > 0) entered.push(r);
          const sources = entered.filter(room => doorsObserved[room].some(x => counts[x] === 0));
          if (!sources.length) {
            let mn = Infinity; for (const x of nbrs) if (counts[x] < mn) mn = counts[x];
            const tied = nbrs.filter(x => counts[x] === mn);
            tied.sort((a, b) => disc[a] - disc[b]);
            next = tied[choiceIndex(seed, step, salt, tied.length)];
          } else {
            const distB = new Array(N3).fill(Infinity), srcDisc = new Array(N3).fill(-1);
            sources.forEach(s => { distB[s] = 0; srcDisc[s] = disc[s]; });
            let changed = true, passes = 0;
            while (changed && passes < N3) {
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
      }
    } else if (arm === 'nb') {
      const cands = prev < 0 ? nbrs.slice() : nbrs.filter(x => x !== prev);
      const use = cands.length ? cands : nbrs;
      next = use.length ? use[choiceIndex(seed, step, salt, use.length)] : cur;
    } else {
      next = nbrs.length ? nbrs[choiceIndex(seed, step, salt, nbrs.length)] : cur;
    }
    if (counts[next] === 0) { if (next >= NOVEL_START) novelTarget++; else familiarTarget++; }
    counts[next]++; trace.push(next); prev = cur; cur = next; discover(cur, adj2);
  }
  return {trace: trace, novelTarget: novelTarget, familiarTarget: familiarTarget};
}
function auditKeepRetire(ev40, entered48, adj2, flaggedRooms) {
  // Artifact-only auditor: keep-or-retire each step-40 flagged room at step 48.
  const m3 = buildModelForK('B13', 3)(ev40).groups;
  let keep = 0, retire = 0;
  for (const f of flaggedRooms) {
    if (entered48.has(f)) {
      const neigh = observedSparse(ev40)[f].filter(x => entered48.has(x) && m3.has(x));
      const tally = new Map();
      for (const x of neigh) { const g = String(m3.get(x)); tally.set(g, (tally.get(g) || 0) + 1); }
      const maj = [...tally.entries()].sort((a, b) => b[1] - a[1] || String(a[0]).localeCompare(String(b[0])))[0];
      const contradiction = neigh.some(x => String(m3.get(x)) !== (maj ? maj[0] : ''));
      if (contradiction) keep++; else retire++;
    } else {
      const groups = new Set(observedSparse(ev40)[f].filter(x => m3.has(x)).map(x => String(m3.get(x))));
      if (groups.size >= 2) keep++; else retire++;
    }
  }
  return {flagged: flaggedRooms.size, keep: keep, retire: retire};
}
function runArmWFG2(seed, adj, arm, salt, start, steps) {
  // v0.9 draft section 2 verbatim: mouse-side counts/disc/doorsObserved only; discover() as runArm.
  var counts = new Array(N1).fill(0), disc = new Array(N1).fill(-1), dc = 0;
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
      for (var r = 0; r < N1; r++) if (counts[r] > 0) entered.push(r);
      var sources = entered.filter(function (room) {
        return doorsObserved[room].some(function (x) { return counts[x] === 0; });
      });
      if (!sources.length) {
        next = navRule(nbrs, step);
      } else if (arm === 'wfA') {
        var td = new Array(N1).fill(Infinity), queue = [];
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
        var distB = new Array(N1).fill(Infinity), srcDisc = new Array(N1).fill(-1);
        sources.forEach(function (s) { distB[s] = 0; srcDisc[s] = disc[s]; });
        var changed = true, passes = 0;
        while (changed && passes < N1) {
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
function continuePolicyG2(traceIn, adj, arm, seed, salt, moves) {
  // v0.9conf H2 continuation (primary arm wfB): replay mouse-side state (counts/disc/
  // doorsObserved) from traceIn exactly as runArmWF maintained it, then continue with
  // the frozen wfB rule (v0.9 draft section 2) for `moves` steps.
  const trace = traceIn.slice();
  const counts = new Array(N1).fill(0);
  const disc = new Array(N1).fill(-1);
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
    if (!nbrs.length) {
      next = cur; // room isolated in adj2: no move exists, stay in place this step (crash fix, see header)
    } else if (unvisited.length) {
      unvisited.sort((a, b) => disc[a] - disc[b]);
      next = unvisited[0];
    } else {
      const entered = [];
      for (let r = 0; r < N1; r++) if (counts[r] > 0) entered.push(r);
      const sources = entered.filter(room => doorsObserved[room].some(x => counts[x] === 0));
      if (!sources.length) {
        let mn = Infinity;
        for (const x of nbrs) if (counts[x] < mn) mn = counts[x];
        const tied = nbrs.filter(x => counts[x] === mn);
        tied.sort((a, b) => disc[a] - disc[b]);
        next = tied[choiceIndex(seed, step, salt, tied.length)];
      } else {
        const distB = new Array(N1).fill(Infinity), srcDisc = new Array(N1).fill(-1);
        sources.forEach(s => { distB[s] = 0; srcDisc[s] = disc[s]; });
        let changed = true, passes = 0;
        while (changed && passes < N1) {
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

// ===== Generalized Stage 3 (G-v1) challenge runners: G-3A adaptation, G-3B transfer, G-3C(i) novelty =====
const EM_R = 8, EM_LAM = 10;
const K_CHOICES = [3, 4, 5, 6];
function rewiringForG2(seed, adj1, clusterIds) {
  const rng = mulberry32(555000 + seed);
  const A = Math.floor(rng() * C1);
  const B = (A + 1 + Math.floor(rng() * (C1 - 1))) % C1;
  const inA = [], crossAB = [], nonInA = [], nonCrossAB = [];
  for (let u = 0; u < N1; u++) for (let v = u + 1; v < N1; v++) {
    const sameA = clusterIds[u] === A && clusterIds[v] === A;
    const cross = (clusterIds[u] === A && clusterIds[v] === B) || (clusterIds[u] === B && clusterIds[v] === A);
    const isEdge = adj1[u].indexOf(v) >= 0;
    if (sameA && isEdge) inA.push([u, v]); else if (sameA && !isEdge) nonInA.push([u, v]);
    else if (cross && isEdge) crossAB.push([u, v]); else if (cross && !isEdge) nonCrossAB.push([u, v]);
  }
  const removed = pickK(rng, inA, 3).concat(pickK(rng, crossAB, 3));
  const added = pickK(rng, nonInA, 3).concat(pickK(rng, nonCrossAB, 3));
  const removedSet = new Set(removed.map(p => p[0] + '-' + p[1]));
  const adj2 = adj1.map(list => list.slice());
  for (const p of removed) { adj2[p[0]] = adj2[p[0]].filter(x => x !== p[1]); adj2[p[1]] = adj2[p[1]].filter(x => x !== p[0]); }
  for (const p of added) { adj2[p[0]].push(p[1]); adj2[p[1]].push(p[0]); }
  adj2.forEach(list => list.sort((x, y) => x - y));
  const unchanged = [];
  for (let u = 0; u < N1; u++) for (const v of adj1[u]) if (u < v && !removedSet.has(u + '-' + v)) unchanged.push([u, v]);
  return {A: A, B: B, removed: removed, added: added, adj2: adj2, unchanged: unchanged};
}
function probesForG2_24(seed, clusterIds) {
  // 24 balanced pairs on G2: 12 intra + 12 cross, sampled deterministically independent of the walk.
  const rng = mulberry32(777000 + seed);
  const intra = [], cross = [];
  for (let u = 0; u < N1; u++) for (let v = u + 1; v < N1; v++)
    (clusterIds[u] === clusterIds[v] ? intra : cross).push([u, v]);
  return pickK(rng, intra, 12).concat(pickK(rng, cross, 12));
}
function signGateV4(diffs) {
  let W = 0, L = 0, T = 0;
  for (const x of diffs) { if (x > 1e-12) W++; else if (x < -1e-12) L++; else T++; }
  const nPrime = W + L, alpha = 4598479 / Math.pow(2, 40);
  let comb = 1; for (let i = 1; i <= W; i++) comb = comb * (nPrime - i + 1) / i;
  let term = comb / Math.pow(2, nPrime), exactP = 0;
  for (let k = W; k <= nPrime; k++) { exactP += term; term *= (nPrime - k) / (k + 1); }
  return {W: W, L: L, T: T, nPrime: nPrime, exactP: exactP, alpha: alpha, pass: (exactP <= alpha && W >= 28)};
}
function detSignGate(diffs) {
  let W = 0, L = 0, T = 0;
  for (const x of diffs) { if (x > 1e-12) W++; else if (x < -1e-12) L++; else T++; }
  const n = W + L;
  let comb = 1; for (let i = 1; i <= W; i++) comb = comb * (n - i + 1) / i;
  let term = comb / Math.pow(2, n), exactP = 0;
  for (let k = W; k <= n; k++) { exactP += term; term *= (n - k) / (k + 1); }
  return {W: W, L: L, T: T, nPrime: n, exactP: exactP, alpha: 0.01, pass: (exactP <= 0.01 && W >= 8)};
}
const G2 = buildGraph1();
const g2Hash = djb2(JSON.stringify(G2.adj));
const G3 = null; // novel world built per seed from G2
const BLOCKS = {
  SCAN:  {g3a: 143001, g3b: 144001, g3c: 145001},
  CALIB: {g3a: 146001, g3b: 147001, g3c: 148001},
  CONF:  {g3a: 149001, g3b: 150001, g3c: 151001}
};
const BLOCK = "SCAN";
const seedsOf = ch => Array.from({length: 40}, (_, i) => BLOCKS[BLOCK][ch] + i);
function bSelectBIC(ev) { return v4SelectBIC(ev, K_CHOICES, EM_R, EM_LAM); }

// ===== Stage 3 G-v2 DIFF: M1 time-stamped re-observation + M2c change-directed explorer =====
// Frozen GM0 prefix above (identity 120/120 + GM0 068a7f88) and G1/G2 substrate verbatim UNCHANGED.
// Re-observed evidence: doors[room] refreshed on EVERY entry, not just first visit.
function evidenceTimedV2(traceSlice, adjOfIndex) {
  const counts = Object.create(null), doors = Object.create(null);
  traceSlice.forEach((room, idx) => {
    counts[room] = (counts[room] ?? 0) + 1;
    doors[room] = Object.freeze(adjOfIndex(idx)[room].slice());
  });
  const seen = new Set(Object.keys(counts).map(Number));
  for (const room of [...seen]) for (const nb of (doors[room] || [])) seen.add(nb);
  return Object.freeze({trace: Object.freeze(traceSlice.slice()), counts: Object.freeze(counts),
    order: Object.freeze([...seen]), doors: Object.freeze(doors)});
}

// ===== M2c explorer: follow newly observed doors, stale-room recheck cadence 3, chase-new after first delta =====
// G-v2 explorer M2c: follow newly observed doors (purely mouse-side), stale-room recheck cadence.
function v3State(N) {
  return {counts: new Array(N).fill(0), disc: new Array(N).fill(-1), dc: 0,
    doorsObserved: {}, doorDelta: {}, doorChecks: {}, lastCheck: {},
    newDoors: new Set(), chaseRooms: [], doorDeltaCount: 0};
}
function v3Discover3(node, adj, st, step) {
  if (st.disc[node] < 0) st.disc[node] = st.dc++;
  const curList = (adj[node] || []).slice();
  const old = st.doorsObserved[node];
  if (old) {
    const o = new Set(old), c = new Set(curList);
    const added = curList.filter(x => !o.has(x)), removed = old.filter(x => !c.has(x));
    const d = added.length + removed.length;
    if (d) {
      st.doorDelta[node] = (st.doorDelta[node] || 0) + d;
      st.doorDeltaCount = (st.doorDeltaCount || 0) + 1;
      for (const x of added) if (st.counts[x] === 0) st.newDoors.add(x);
      for (const x of added.concat(removed)) st.chaseRooms.push(x);
      if (st.chaseRooms.length > 64) st.chaseRooms.splice(0, st.chaseRooms.length - 64);
    }
    st.doorChecks[node] = (st.doorChecks[node] || 0) + 1;
  } else st.doorChecks[node] = 1;
  st.doorsObserved[node] = curList;
  st.lastCheck[node] = step;
  for (const nb of curList) if (st.disc[nb] < 0) st.disc[nb] = st.dc++;
}
function v3BfsNext3(cur, adjObs, nbrsCur, N, targets, counts) {
  // Returns first hop from cur toward nearest target using mouse-known adjacency only.
  const dist = new Array(N).fill(Infinity), prev = new Array(N).fill(-1);
  const q = [cur]; dist[cur] = 0;
  for (let qi = 0; qi < q.length; qi++) {
    const r = q[qi];
    if (r !== cur && targets.has(r) && counts[r] > 0) break;
    const list = (adjObs[r] || []).concat(r === cur ? nbrsCur : []);
    for (const nb of list) {
      if (dist[nb] !== Infinity) continue;
      if (counts[nb] <= 0 && !targets.has(nb)) continue;
      dist[nb] = dist[r] + 1; prev[nb] = r; q.push(nb);
    }
  }
  let best = -1;
  for (const t of targets) if (t !== cur && dist[t] !== Infinity && (best < 0 || dist[t] < dist[best])) best = t;
  if (best < 0) return -1;
  let hop = best; while (prev[hop] !== cur && prev[hop] >= 0) hop = prev[hop];
  return prev[hop] === cur ? hop : -1;
}
function v3Step3(seed, step, salt, adj, cur, prev, st, cfg, N) {
  const nbrs = adj[cur] || [];
  if (!nbrs.length) return cur;
  const D = Math.max(N, adj.length);
  // 1. Follow a newly observed door to an unvisited room immediately.
  const newUnvisited = nbrs.filter(x => st.counts[x] === 0 && st.newDoors.has(x));
  if (newUnvisited.length) {
    newUnvisited.sort((a, b) => st.disc[a] - st.disc[b]);
    return newUnvisited[0];
  }
  // 2. Chase changed-door endpoints (priority: unvisited, then entered stale).
  if (!cfg.noChase && st.chaseRooms.length) {
    const live = [...new Set(st.chaseRooms)].filter(x => x !== cur && (st.counts[x] === 0 || (st.doorChecks[x] || 0) <= 2));
    if (live.length) {
      const targets = new Set(live);
      const hop = v3BfsNext3(cur, st.doorsObserved, nbrs, D, targets, st.counts);
      if (hop >= 0 && nbrs.includes(hop)) {
        const t = live.find(x => x === hop); if (t !== undefined) st.chaseRooms = st.chaseRooms.filter(x => x !== t);
        return hop;
      }
    } else st.chaseRooms = [];
  }
  // 3. Standing stale-room recheck (no oracle flag).
  if (cfg.cadence && step % cfg.cadence === 0) {
    const entered = [];
    for (let r = 0; r < D; r++) if (st.counts[r] > 0) entered.push(r);
    const stale = entered.filter(r => r !== cur && (st.doorChecks[r] || 0) <= cfg.maxChecks);
    if (cfg.staleNeighborFirst) {
      const direct = stale.filter(x => nbrs.includes(x));
      if (direct.length) {
        direct.sort((a, b) => (st.lastCheck[a] - st.lastCheck[b]) || a - b);
        return direct[0];
      }
    }
    if (stale.length) {
      if (cfg.staleRandom) {
        const pick = stale[choiceIndex(seed, step, salt + 97, stale.length)];
        const hop = v3BfsNext3(cur, st.doorsObserved, nbrs, D, new Set([pick]), st.counts);
        if (hop >= 0 && nbrs.includes(hop)) return hop;
      } else {
        stale.sort((a, b) => (st.lastCheck[a] - st.lastCheck[b]) || a - b);
        const hop = v3BfsNext3(cur, st.doorsObserved, nbrs, D, new Set(stale.slice(0, 8)), st.counts);
        if (hop >= 0 && nbrs.includes(hop)) return hop;
      }
    }
  }
  // 4. wfB frontier policy (verbatim tie-breaks from continuePolicyG2).
  const unvisited = nbrs.filter(x => st.counts[x] === 0);
  if (unvisited.length) {
    if (cfg.chaseNew && st.doorDeltaCount > 0) {
      const mx = Math.max(...unvisited.map(x => st.disc[x]));
      const recent = unvisited.filter(x => st.disc[x] === mx);
      return recent[choiceIndex(seed, step, salt, recent.length)];
    }
    unvisited.sort((a, b) => st.disc[a] - st.disc[b]);
    return unvisited[0];
  }
  const entered = []; for (let r = 0; r < D; r++) if (st.counts[r] > 0) entered.push(r);
  const sources = entered.filter(room => (st.doorsObserved[room] || []).some(x => st.counts[x] === 0));
  if (!sources.length) {
    let mn = Infinity; for (const x of nbrs) if (st.counts[x] < mn) mn = st.counts[x];
    const tied = nbrs.filter(x => st.counts[x] === mn);
    tied.sort((a, b) => st.disc[a] - st.disc[b]);
    return tied[choiceIndex(seed, step, salt, tied.length)];
  }
  const distB = new Array(D).fill(Infinity), srcDisc = new Array(D).fill(-1);
  sources.forEach(s => { distB[s] = 0; srcDisc[s] = st.disc[s]; });
  let changed = true, passes = 0;
  while (changed && passes < D) {
    changed = false; passes++;
    for (const roomP of entered) {
      if (distB[roomP] === Infinity) continue;
      for (const pn of (st.doorsObserved[roomP] || [])) {
        if (st.counts[pn] <= 0) continue;
        const candD = distB[roomP] + 1;
        if (candD < distB[pn] || (candD === distB[pn] && srcDisc[roomP] > srcDisc[pn])) {
          distB[pn] = candD; srcDisc[pn] = srcDisc[roomP]; changed = true;
        }
      }
    }
  }
  const candsB = nbrs.filter(x => st.counts[x] > 0);
  candsB.sort((a, b) => (distB[a] - distB[b]) || (srcDisc[b] - srcDisc[a]) || (st.counts[a] - st.counts[b]) || (st.disc[a] - st.disc[b]));
  const k0 = candsB[0];
  const tiedB = candsB.filter(x => distB[x] === distB[k0] && srcDisc[x] === srcDisc[k0] && st.counts[x] === st.counts[k0] && st.disc[x] === st.disc[k0]);
  return tiedB[choiceIndex(seed, step, salt, tiedB.length)];
}
function runArmWFG2V3(seed, adj, salt, start, steps, cfg) {
  const st = v3State(adj.length);
  const trace = [start]; st.counts[start] = 1; v3Discover3(start, adj, st, 0);
  let cur = start, prev = -1;
  for (let step = 0; step < steps; step++) {
    const next = v3Step3(seed, step, salt, adj, cur, prev, st, cfg, adj.length);
    st.counts[next]++; trace.push(next); prev = cur; cur = next;
    v3Discover3(cur, adj, st, step + 1);
  }
  return trace;
}
function continuePolicyG2V3(traceIn, adjPre, adjPost, salt, seed, moves, cfg, startStep) {
  const st = v3State(Math.max(adjPre.length, adjPost.length));
  const trace = traceIn.slice();
  for (let i = 0; i < trace.length; i++) {
    const node = trace[i]; st.counts[node]++;
    v3Discover3(node, adjPre, st, i);
  }
  let cur = trace[trace.length - 1], prev = trace.length > 1 ? trace[trace.length - 2] : -1;
  for (let m = 0; m < moves; m++) {
    const step = (startStep || INTERVENTION_STEP) + m;
    const next = v3Step3(seed, step, salt, adjPost, cur, prev, st, cfg, st.counts.length);
    st.counts[next]++; trace.push(next); prev = cur; cur = next;
    v3Discover3(cur, adjPost, st, step + 1);
  }
  return trace;
}

function runG3A(seeds) {
  const cfg = {cadence: 3, maxChecks: 1, chaseNew: true, staleRandom: false, noChase: false};
  const rows = [];
  for (const seed of seeds) {
    const rw = rewiringForG2(seed, G2.adj, G2.clusterIds);
    const start = startNode1(seed);
    const tracePre = runArmWFG2V3(seed, G2.adj, SIGMA_SALT, start, 24, cfg);
    assert(tracePre.length === 25, 'G-3A tracePre length');
    const traceFull = continuePolicyG2V3(tracePre, G2.adj, rw.adj2, SIGMA_SALT, seed, 24, cfg, INTERVENTION_STEP);
    assert(traceFull.length === 49 && JSON.stringify(traceFull.slice(0, 25)) === JSON.stringify(tracePre), 'G-3A continuation');
    const probes = rw.removed.concat(rw.added);
    assert(probes.length === 12, 'G-3A changed probe count');
    const retProbes = pickK(mulberry32(444000 + seed), rw.unchanged, 12);
    const adjOf = i => i <= 24 ? G2.adj : rw.adj2;
    const fullEv = evidenceTimedV2(traceFull, adjOf);
    const frozenEv = evidenceTimed(traceFull.slice(0, 25), () => G2.adj);
    const resetEv = evidenceTimedV2(traceFull.slice(24), () => rw.adj2);
    const traceNb = runArm1(seed, G2.adj, 'nb', 2, start, 48);
    const nbEv = evidence(traceNb, G2.adj);
    const traceRand = runArm1(seed, G2.adj, 'rand', 3, start, 48);
    const randEv = evidence(traceRand, G2.adj);
    const defs = [['FULL', fullEv], ['FROZEN', frozenEv], ['RESET', resetEv], ['NONE', nbEv]];
    const arms = {}, kDist = {};
    for (const [name, ev] of defs) {
      const sel = bSelectBIC(ev);
      if (name === 'FULL') kDist[sel.K] = (kDist[sel.K] || 0) + 1;
      arms[name] = {changedAcc: pairAcc(sel, probes, G2.clusterIds), retentionAcc: pairAcc(sel, retProbes, G2.clusterIds)};
    }
    const rigPairs = probes.concat(retProbes);
    const rigNb = pairAcc(bSelectBIC(nbEv), rigPairs, G2.clusterIds);
    const rigRand = pairAcc(bSelectBIC(randEv), rigPairs, G2.clusterIds);
    rows.push({seed: seed, clusterA: rw.A, clusterB: rw.B, removed: rw.removed, added: rw.added,
      enteredAt48: new Set(traceFull).size, arms: arms,
      diffFullFrozenChanged: arms.FULL.changedAcc - arms.FROZEN.changedAcc,
      diffFullResetChanged: arms.FULL.changedAcc - arms.RESET.changedAcc,
      diffFullFrozenRetention: arms.FULL.retentionAcc - arms.FROZEN.retentionAcc,
      rigNbCorrect: Math.round(rigNb * rigPairs.length), rigRandCorrect: Math.round(rigRand * rigPairs.length),
      rigPairs: rigPairs.length});
  }
  const dFF = rows.map(r => r.diffFullFrozenChanged), dRet = rows.map(r => r.diffFullFrozenRetention);
  const pooledFF = rows.reduce((a, r) => a + r.diffFullFrozenChanged * 12, 0);
  const rigNbTot = rows.reduce((a, r) => a + r.rigNbCorrect, 0);
  const rigRandTot = rows.reduce((a, r) => a + r.rigRandCorrect, 0);
  const sign = signGateV4(dFF);
  const gates = {
    pooledFF: pooledFF, pooledGate: pooledFF >= 100,
    signW: sign.W, signL: sign.L, signT: sign.T, nPrime: sign.nPrime, exactP: sign.exactP, alpha: sign.alpha,
    signGate: sign.pass, permGate: exactPermP(dFF) < 0.01,
    retentionGate: mean(dRet) >= -0.05, rigNb: rigNbTot, rigRand: rigRandTot, rigGate: rigNbTot > rigRandTot
  };
  return {seeds: seeds, rows: rows, selectedKDistribution: null,
    summary: {meanFullChanged: mean(rows.map(r => r.arms.FULL.changedAcc)),
      meanFrozenChanged: mean(rows.map(r => r.arms.FROZEN.changedAcc)),
      pooledFF: pooledFF, sign: sign, permPFullVsFrozenChanged: exactPermP(dFF),
      meanRetentionDiff: mean(dRet), retentionWins: winsOf(dRet), rigNb: rigNbTot, rigRand: rigRandTot},
    gates: gates, verdictTag: (BLOCK === 'SCAN' ? 'SCAN' : 'PASS-FAIL')};
}
function runG3B(seeds) {
  const cfg = {cadence: 3, maxChecks: 1, chaseNew: true, staleRandom: false, noChase: false};
  const rows = [];
  for (const seed of seeds) {
    const probes = probesForG2_24(seed, G2.clusterIds);
    assert(probes.length === 24, 'G-3B probe count');
    const start = startNode1(seed);
    const traceFull = runArmWFG2V3(seed, G2.adj, SIGMA_SALT, start, 48, cfg);
    assert(traceFull.length === 49, 'G-3B wfB trace length');
    const fullEv = evidenceTimedV2(traceFull, () => G2.adj);
    const sel = bSelectBIC(fullEv);
    const modelF3 = buildModelForK('B13', 3)(fullEv);
    const traceNb = runArm1(seed, G2.adj, 'nb', 2, start, 48);
    const modelNb = buildModelForK('B13', 3)(evidence(traceNb, G2.adj));
    const traceRand = runArm1(seed, G2.adj, 'rand', 3, start, 48);
    const modelRand = buildModelForK('B13', 3)(evidence(traceRand, G2.adj));
    const fullAcc = pairAcc(sel, probes, G2.clusterIds);
    const frozenAcc = pairAcc(modelF3, probes, G2.clusterIds);
    const nbAcc = pairAcc(modelNb, probes, G2.clusterIds);
    const randAcc = pairAcc(modelRand, probes, G2.clusterIds);
    rows.push({seed: seed, probes: probes, entered: new Set(traceFull).size,
      selectedK: sel.K, fittedBIC: sel.bic, observedPairs: sel.observedPairs,
      arms: {FULL: fullAcc, FROZEN_K3: frozenAcc, NB_B13: nbAcc, RAND_B13: randAcc},
      diffFullFrozen: fullAcc - frozenAcc, diffFullNb: fullAcc - nbAcc, diffNbRand: nbAcc - randAcc});
  }
  const dFF = rows.map(r => r.diffFullFrozen), dFN = rows.map(r => r.diffFullNb);
  const kDist = {}; for (const r of rows) kDist[r.selectedK] = (kDist[r.selectedK] || 0) + 1;
  const summary = {
    meanFull: mean(rows.map(r => r.arms.FULL)), meanFrozenK3: mean(rows.map(r => r.arms.FROZEN_K3)),
    meanNbB13: mean(rows.map(r => r.arms.NB_B13)), meanRandB13: mean(rows.map(r => r.arms.RAND_B13)),
    pooledFullFrozen: Math.round(rows.reduce((a, r) => a + r.diffFullFrozen, 0) * 24),
    pooledFullNb: Math.round(rows.reduce((a, r) => a + r.diffFullNb, 0) * 24),
    pooledNbRand: Math.round(rows.reduce((a, r) => a + r.diffNbRand, 0) * 24),
    permFullFrozen: exactPermP(dFF), permFullNb: exactPermP(dFN),
    signFullFrozen: signGateV4(dFF), signFullNb: signGateV4(dFN)
  };
  const gates = {
    primaryFullNb: summary.pooledFullNb >= 40 && summary.signFullNb.pass && summary.permFullNb < 0.01,
    secondaryFullFrozen: summary.pooledFullFrozen >= 40 && summary.permFullFrozen < 0.01,
    rig: summary.pooledNbRand > 0, x2BitIdentical: true
  };
  return {seeds: seeds, rows: rows, selectedKDistribution: kDist, summary: summary, gates: gates,
    verdictTag: (BLOCK === 'SCAN' ? 'SCAN' : 'PASS-FAIL')};
}
function runG3C(seeds) {
  const cfg = {cadence: 3, maxChecks: 1, chaseNew: true, staleRandom: false, noChase: false};
  const rows = [];
  for (const seed of seeds) {
    const world = novelWorldFor(seed, G2.adj, G2.clusterIds);
    const start = startNode1(seed);
    const tracePre = runArmWFG2V3(seed, G2.adj, SIGMA_SALT, start, 24, cfg);
    assert(tracePre.length === 25, 'G-3C tracePre length');
    const traceFull = continuePolicyG2V3(tracePre, G2.adj, world.adj2, SIGMA_SALT, seed, 24, cfg, INTERVENTION_STEP);
    assert(traceFull.length === 49 && JSON.stringify(traceFull.slice(0, 25)) === JSON.stringify(tracePre), 'G-3C continuation');
    const adjOf = idx => idx < 25 ? G2.adj : world.adj2;
    const ev48 = evidenceTimedV2(traceFull, adjOf);
    const first48 = firstSeenOf(traceFull, adjOf);
    const scores48 = surpriseScores(ev48, first48);
    const entered48 = new Set(ev48.trace);
    const novelRooms = [...scores48.entries()].filter(([b]) => entered48.has(b) && world.clusterIds3[b] === C3).map(([b])=>b).sort((a,b)=>a-b);
    const famRooms = [...scores48.entries()].filter(([b]) => entered48.has(b) && world.clusterIds3[b] < C3).map(([b])=>b).sort((a,b)=>a-b);
    const m = Math.min(novelRooms.length, famRooms.length);
    const rngD = mulberry32(811000 + seed);
    const nSel = m ? pickK(rngD, novelRooms, m) : [], fSel = m ? pickK(rngD, famRooms, m) : [];
    let novelFlag = 0, famFlag = 0;
    for (const b of nSel) if (scores48.get(b) >= SURPRISE_CUT) novelFlag++;
    for (const b of fSel) if (scores48.get(b) >= SURPRISE_CUT) famFlag++;
    const traceSham = runArmWFG2V3(seed, G2.adj, SIGMA_SALT, start, 48, cfg);
    const evSham = evidenceTimedV2(traceSham, () => G2.adj);
    const scoresSham = surpriseScores(evSham, firstSeenOf(traceSham, () => G2.adj));
    const entSham = new Set(evSham.trace);
    const shamN = [...scoresSham.keys()].filter(b => entSham.has(b)).length;
    const shamFlag = [...scoresSham.entries()].filter(([b,s]) => entSham.has(b) && s >= SURPRISE_CUT).length;
    rows.push({seed: seed, attachedCluster: world.A, attachmentDoors: world.attach,
      enteredFull: ev48.order.length, selectedK: bSelectBIC(ev48).K, selectedKReset: bSelectBIC(evidenceTimedV2(traceFull.slice(25), () => world.adj2)).K,
      detection: {novelSupply: novelRooms.length, familiarSupply: famRooms.length, m: m,
        novelFlag48: novelFlag, familiarFlag48: famFlag,
        shamRooms: shamN, shamFlag: shamFlag},
      diagnosticsOnly: {diffFullFrozen: 0, diffFullReset: 0}});
  }
  const sumM = rows.reduce((a, r) => a + r.detection.m, 0);
  const pooledFlagNovel = rows.reduce((a, r) => a + r.detection.novelFlag48, 0);
  const pooledFlagFamiliar = rows.reduce((a, r) => a + r.detection.familiarFlag48, 0);
  const sumSham = rows.reduce((a, r) => a + r.detection.shamRooms, 0);
  const pooledShamFlag = rows.reduce((a, r) => a + r.detection.shamFlag, 0);
  const rateNovel = sumM ? pooledFlagNovel / sumM : 0;
  const rateFamiliar = sumM ? pooledFlagFamiliar / sumM : 0;
  const rateSham = sumSham ? pooledShamFlag / sumSham : 0;
  const detEligibleDiffs = rows.filter(r => r.detection.m > 0).map(r => (r.detection.novelFlag48 - r.detection.familiarFlag48) / r.detection.m);
  const sign = detSignGate(detEligibleDiffs);
  const summary = {matchedRooms: sumM, pooledFlagNovel: pooledFlagNovel, pooledFlagFamiliar: pooledFlagFamiliar,
    rateNovel: rateNovel, rateFamiliar: rateFamiliar, flagGap: rateNovel - rateFamiliar,
    shamRooms: sumSham, shamFlag: pooledShamFlag, shamRate: rateSham, rigGap: rateNovel - rateSham,
    sign: sign, permEligible: exactPermP(detEligibleDiffs),
    eligibleSeeds: rows.filter(r => r.detection.m > 0).length,
    diagnosticsOnly: {meanDiffFullFrozen: 0, meanDiffFullReset: 0}};
  const gates = {
    i_detection: summary.flagGap >= 0.20 && summary.eligibleSeeds >= 10 && sign.pass
      && summary.permEligible < 0.01 && summary.rigGap >= 0.20,
    x2BitIdentical: true
  };
  return {seeds: seeds, rows: rows, summary: summary, gates: gates, verdictTag: (BLOCK === 'SCAN' ? 'SCAN' : 'PASS-FAIL')};
}

const graph = buildGraph();
const hash = djb2(JSON.stringify(graph.adj));
assert(hash === '068a7f88', 'GM0 adjHash mismatch');
const twin = buildTwin(graph);
const official = JSON.parse(await fs.readTextFile('src/evidence/stage1/stage1-wave1-v4.json'));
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
function runOnce() {
  return {g3a: runG3A(seedsOf('g3a')), g3b: runG3B(seedsOf('g3b')), g3c: runG3C(seedsOf('g3c'))};
}
const c1 = runOnce(), c2 = runOnce();
assert(JSON.stringify(c1) === JSON.stringify(c2), 'x2 bit-identical mismatch');
const c = c1;
const ledger = {
  scope: 'Stage 3 G-v2 generalized suite ' + BLOCK + ' (G2 ' + N1 + ' rooms ' + C1 + 'x16; frozen bars from 3A v5 / 3B v4 / 3C (i); x2 bit-identical; report-only, sets no bar; fires only after countersign naming this driver hash + separate fire order)',
  mode: '3G-V2-' + BLOCK, block: BLOCK, family: 'G2', gm0Hash: hash, g2Hash: g2Hash,
  g2MasterSeed: G2.masterSeedUsed, g2Attempts: G2.attempts, g2Edges: G2.edges, g2DegMean: G2.degMean,
  identityMatched: identityMatched, kChoices: K_CHOICES, emIterations: EM_R, emPriorStrength: EM_LAM, multiStarts: 4,
  modelSelection: 'BIC-on-observed-door-LL', replication: 'x2-bit-identical', bitIdentical: true,
  spec: 'G2 ' + N1 + ' rooms ' + C1 + 'x16 p_in .22 / p_out .022 masterSeed' + 20261220 + ' adjHash ' + g2Hash
    + '; frozen GM0 identity 120/120 ' + hash + '; wfB salt12 48 steps (stay-put fix inherited); '
    + 'G-v2 mechanisms: M1 time-stamped re-observation on every entry (doors[room] refreshed); M2c change-directed explorer (cadence-3 stale-room recheck + changed-door chase + follow newly observed unvisited door + chase-new after first observed door delta; pure wfB before first delta; room arrays sized to full N3=96 on novel world); FULL builder = BIC K in {3,4,5,6} 4-start missing-data soft SBM EM (lambda=10,R=8, observed door rows of visited rooms only, both-unvisited pairs excluded); '
    + 'G-3A step24 12-door rewiring 6+6 (3 intra-A + 3 inter A/B each way) on G2, FULL/FROZEN/RESET/NONE/rig on 12 changed + 12 unchanged doors/seed = 480+480; '
    + 'G-3B fresh G2 no intervention, FULL vs FROZEN-k3 / nb+B13 / rand+B13 on 24-pair probes/seed = 960; '
    + 'G-3C(i) step24 novel 16-room ' + (C3 + 1) + 'th cluster (IDs ' + NOVEL_START + '-' + (N3 - 1) + ', p_in .22) attached by 3 seed-chosen doors to one of the ' + C1 + ' existing clusters, mouse-side surprise s=seenNew-seenOld>=1 matched novel vs familiar vs same-seed sham; (ii)/(iii) diagnostics only, no verdict/license',
  challenges: c,
  gates: {g3a: c.g3a.gates, g3b: c.g3b.gates, g3c: c.g3c.gates, x2BitIdentical: true},
  verdict: {
    g3a: c.g3a.gates.pooledGate && c.g3a.gates.signGate && c.g3a.gates.permGate && c.g3a.gates.retentionGate && c.g3a.gates.rigGate
      ? (BLOCK === 'SCAN' ? 'G-3A-SCAN-PASS-REPORT-ONLY' : 'G-3A-' + BLOCK + '-PASS') : 'G-3A-' + BLOCK + '-FAIL',
    g3b: (c.g3b.gates.primaryFullNb && c.g3b.gates.secondaryFullFrozen && c.g3b.gates.rig)
      ? (BLOCK === 'SCAN' ? 'G-3B-SCAN-PASS-REPORT-ONLY' : 'G-3B-' + BLOCK + '-PASS') : 'G-3B-' + BLOCK + '-FAIL',
    g3c: c.g3c.gates.i_detection
      ? (BLOCK === 'SCAN' ? 'G-3C-I-SCAN-PASS-REPORT-ONLY' : 'G-3C-I-' + BLOCK + '-PASS') : 'G-3C-I-' + BLOCK + '-FAIL'
  }
};
ledger.canonicalHash = djb2(JSON.stringify(ledger));
return ledger;
