// Small, dependency-free ML for the browser demos. Everything trains on the main
// thread in a few milliseconds, so the charts can redraw while it learns.

export type Point = { x: number; y: number; label: 0 | 1 };

/* Seeded random -------------------------------------------------------------------- */
export function rng(seed = 7) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function gauss(r: () => number) {
  const u = Math.max(1e-9, r());
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * r());
}

/* Datasets in [-1, 1]² -------------------------------------------------------------- */
export type DatasetKey = "blobs" | "moons" | "circles" | "xor";

export function makeDataset(kind: DatasetKey, n = 120, noise = 0.12, seed = 3): Point[] {
  const r = rng(seed);
  const pts: Point[] = [];
  for (let i = 0; i < n; i++) {
    const label = (i % 2) as 0 | 1;
    let x = 0;
    let y = 0;
    if (kind === "blobs") {
      x = (label ? 0.4 : -0.4) + gauss(r) * 0.22;
      y = (label ? 0.3 : -0.3) + gauss(r) * 0.22;
    } else if (kind === "moons") {
      const t = r() * Math.PI;
      x = label ? 1 - Math.cos(t) - 0.5 : Math.cos(t) - 0.5;
      y = label ? 0.45 - Math.sin(t) : Math.sin(t) - 0.2;
      x *= 0.7;
      y *= 0.7;
    } else if (kind === "circles") {
      const a = r() * Math.PI * 2;
      const rad = label ? 0.3 : 0.75;
      x = Math.cos(a) * rad;
      y = Math.sin(a) * rad;
    } else {
      x = r() * 1.8 - 0.9;
      y = r() * 1.8 - 0.9;
      const l = (x > 0) !== (y > 0) ? 1 : 0;
      pts.push({ x, y, label: l as 0 | 1 });
      continue;
    }
    pts.push({ x: x + gauss(r) * noise, y: y + gauss(r) * noise, label });
  }
  return pts.map((p) => ({ ...p, x: clamp(p.x, -0.98, 0.98), y: clamp(p.y, -0.98, 0.98) }));
}

export const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const sigmoid = (z: number) => 1 / (1 + Math.exp(-z));

/* Classifiers --------------------------------------------------------------------------- */
export interface Classifier {
  /** Run some training; returns the current loss. */
  step(points: Point[], iterations: number): number;
  predict(x: number, y: number): number;
}

/** Logistic regression on polynomial features up to `degree`. */
export function logistic(degree = 1, lr = 0.8, l2 = 0.001): Classifier {
  const feats = (x: number, y: number) => {
    const f = [1];
    for (let d = 1; d <= degree; d++) for (let i = 0; i <= d; i++) f.push(x ** (d - i) * y ** i);
    return f;
  };
  const w = new Array(feats(0, 0).length).fill(0);
  return {
    step(points, iterations) {
      let loss = 0;
      for (let it = 0; it < iterations; it++) {
        const g = new Array(w.length).fill(0);
        loss = 0;
        for (const p of points) {
          const f = feats(p.x, p.y);
          const pr = sigmoid(f.reduce((s, v, i) => s + v * w[i], 0));
          const e = pr - p.label;
          loss -= p.label ? Math.log(pr + 1e-9) : Math.log(1 - pr + 1e-9);
          for (let i = 0; i < w.length; i++) g[i] += e * f[i];
        }
        for (let i = 0; i < w.length; i++) w[i] -= lr * (g[i] / Math.max(1, points.length) + l2 * w[i]);
        loss /= Math.max(1, points.length);
      }
      return loss;
    },
    predict(x, y) {
      return sigmoid(feats(x, y).reduce((s, v, i) => s + v * w[i], 0));
    },
  };
}

/** k-nearest neighbours: no training, all memory. */
export function knn(k = 7): Classifier {
  let data: Point[] = [];
  return {
    step(points) {
      data = points;
      return 0;
    },
    predict(x, y) {
      if (!data.length) return 0.5;
      const d = data.map((p) => ({ d: (p.x - x) ** 2 + (p.y - y) ** 2, l: p.label }));
      d.sort((a, b) => a.d - b.d);
      const n = Math.min(k, d.length);
      let s = 0;
      for (let i = 0; i < n; i++) s += d[i].l;
      return s / n;
    },
  };
}

/** A two-layer tanh network (2 → h → h → 1), trained with full-batch gradient descent. */
export function mlp(hidden = 8, lr = 0.3, seed = 11): Classifier {
  const r = rng(seed);
  const init = (rows: number, cols: number) => Array.from({ length: rows }, () => Array.from({ length: cols }, () => gauss(r) * Math.sqrt(1 / cols)));
  const W1 = init(hidden, 2);
  const b1 = new Array(hidden).fill(0);
  const W2 = init(hidden, hidden);
  const b2 = new Array(hidden).fill(0);
  const W3 = init(1, hidden)[0];
  let b3 = 0;

  const forward = (x: number, y: number) => {
    const h1 = W1.map((w, i) => Math.tanh(w[0] * x + w[1] * y + b1[i]));
    const h2 = W2.map((w, i) => Math.tanh(w.reduce((s, v, j) => s + v * h1[j], 0) + b2[i]));
    const out = sigmoid(W3.reduce((s, v, j) => s + v * h2[j], 0) + b3);
    return { h1, h2, out };
  };

  return {
    step(points, iterations) {
      let loss = 0;
      for (let it = 0; it < iterations; it++) {
        const gW1 = W1.map((row) => row.map(() => 0));
        const gb1 = b1.map(() => 0);
        const gW2 = W2.map((row) => row.map(() => 0));
        const gb2 = b2.map(() => 0);
        const gW3 = W3.map(() => 0);
        let gb3 = 0;
        loss = 0;
        for (const p of points) {
          const { h1, h2, out } = forward(p.x, p.y);
          loss -= p.label ? Math.log(out + 1e-9) : Math.log(1 - out + 1e-9);
          const d3 = out - p.label;
          gb3 += d3;
          const d2 = h2.map((h, i) => d3 * W3[i] * (1 - h * h));
          h2.forEach((h, i) => (gW3[i] += d3 * h));
          const d1 = h1.map((h, j) => d2.reduce((s, d, i) => s + d * W2[i][j], 0) * (1 - h * h));
          d2.forEach((d, i) => {
            gb2[i] += d;
            h1.forEach((h, j) => (gW2[i][j] += d * h));
          });
          d1.forEach((d, i) => {
            gb1[i] += d;
            gW1[i][0] += d * p.x;
            gW1[i][1] += d * p.y;
          });
        }
        const n = Math.max(1, points.length);
        W1.forEach((row, i) => row.forEach((_, j) => (W1[i][j] -= (lr * gW1[i][j]) / n)));
        b1.forEach((_, i) => (b1[i] -= (lr * gb1[i]) / n));
        W2.forEach((row, i) => row.forEach((_, j) => (W2[i][j] -= (lr * gW2[i][j]) / n)));
        b2.forEach((_, i) => (b2[i] -= (lr * gb2[i]) / n));
        W3.forEach((_, i) => (W3[i] -= (lr * gW3[i]) / n));
        b3 -= (lr * gb3) / n;
        loss /= n;
      }
      return loss;
    },
    predict(x, y) {
      return forward(x, y).out;
    },
  };
}

export function accuracy(model: Classifier, points: Point[]) {
  if (!points.length) return 0;
  return points.filter((p) => (model.predict(p.x, p.y) >= 0.5 ? 1 : 0) === p.label).length / points.length;
}

/* Regression ------------------------------------------------------------------------------ */
export type XY = { x: number; y: number };

/** Polynomial least squares with a little ridge so high degrees stay solvable. */
export function polyfit(points: XY[], degree: number, lambda = 1e-6) {
  const m = degree + 1;
  const A = Array.from({ length: m }, () => new Array(m).fill(0));
  const b = new Array(m).fill(0);
  for (const p of points) {
    const pw = Array.from({ length: m }, (_, i) => p.x ** i);
    for (let i = 0; i < m; i++) {
      b[i] += pw[i] * p.y;
      for (let j = 0; j < m; j++) A[i][j] += pw[i] * pw[j];
    }
  }
  for (let i = 1; i < m; i++) A[i][i] += lambda;
  const coef = solve(A, b);
  return (x: number) => coef.reduce((s, c, i) => s + c * x ** i, 0);
}

function solve(A: number[][], b: number[]) {
  const n = b.length;
  const M = A.map((row, i) => [...row, b[i]]);
  for (let c = 0; c < n; c++) {
    let piv = c;
    for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[piv][c])) piv = r;
    [M[c], M[piv]] = [M[piv], M[c]];
    const d = M[c][c] || 1e-12;
    for (let j = c; j <= n; j++) M[c][j] /= d;
    for (let r = 0; r < n; r++) {
      if (r === c) continue;
      const f = M[r][c];
      for (let j = c; j <= n; j++) M[r][j] -= f * M[c][j];
    }
  }
  return M.map((row) => row[n]);
}

export function rmse(f: (x: number) => number, pts: XY[]) {
  if (!pts.length) return 0;
  return Math.sqrt(pts.reduce((s, p) => s + (f(p.x) - p.y) ** 2, 0) / pts.length);
}

export function r2(f: (x: number) => number, pts: XY[]) {
  if (pts.length < 2) return 0;
  const mean = pts.reduce((s, p) => s + p.y, 0) / pts.length;
  const ssTot = pts.reduce((s, p) => s + (p.y - mean) ** 2, 0);
  const ssRes = pts.reduce((s, p) => s + (f(p.x) - p.y) ** 2, 0);
  return ssTot ? 1 - ssRes / ssTot : 0;
}

/* Clustering ------------------------------------------------------------------------------- */
export function kmeansStep(points: XY[], centroids: XY[]) {
  const assign = points.map((p) => {
    let best = 0;
    let bd = Infinity;
    centroids.forEach((c, i) => {
      const d = (p.x - c.x) ** 2 + (p.y - c.y) ** 2;
      if (d < bd) {
        bd = d;
        best = i;
      }
    });
    return best;
  });
  const next = centroids.map((c, i) => {
    const mine = points.filter((_, j) => assign[j] === i);
    if (!mine.length) return c;
    return { x: mine.reduce((s, p) => s + p.x, 0) / mine.length, y: mine.reduce((s, p) => s + p.y, 0) / mine.length };
  });
  const inertia = points.reduce((s, p, j) => s + (p.x - next[assign[j]].x) ** 2 + (p.y - next[assign[j]].y) ** 2, 0);
  const moved = next.reduce((s, c, i) => s + Math.hypot(c.x - centroids[i].x, c.y - centroids[i].y), 0);
  return { assign, centroids: next, inertia, moved };
}
