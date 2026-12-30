import { DIGIT_WEIGHTS_B64 } from "./digit-weights";

export const MNIST_SIZE = 28;
export const DIGIT_API_URL = "https://flask-digit-recognizer-v2.vercel.app/predict";

export type DigitGrid = number[][]; // [col][row], 28 × 28 in [0, 1]
export type BoundingBox = { minX: number; minY: number; maxX: number; maxY: number; width: number; height: number };

export type DigitWeights = {
  w1: Float32Array; // 10 × 784
  b1: Float32Array; // 10
  w2: Float32Array; // 10 × 10
  b2: Float32Array; // 10
};

let cachedWeights: DigitWeights | null = null;

function decodeBase64(b64: string): Uint8Array {
  if (typeof atob === "function") {
    const bin = atob(b64);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }
  return Uint8Array.from(Buffer.from(b64, "base64"));
}

export function getDigitWeights(): DigitWeights {
  if (cachedWeights) return cachedWeights;
  const bytes = decodeBase64(DIGIT_WEIGHTS_B64);
  const floats = new Float32Array(bytes.buffer, bytes.byteOffset, bytes.byteLength / 4);
  cachedWeights = {
    w1: floats.subarray(0, 7840),
    b1: floats.subarray(7840, 7850),
    w2: floats.subarray(7850, 7950),
    b2: floats.subarray(7950, 7960),
  };
  return cachedWeights;
}

export function makeGrid(): DigitGrid {
  return Array.from({ length: MNIST_SIZE }, () => new Array<number>(MNIST_SIZE).fill(0));
}

export function cloneGrid(grid: DigitGrid): DigitGrid {
  return grid.map((col) => col.slice());
}

export function hasInk(grid: DigitGrid): boolean {
  for (let i = 0; i < MNIST_SIZE; i++) {
    for (let j = 0; j < MNIST_SIZE; j++) {
      if (grid[i][j] > 0.1) return true;
    }
  }
  return false;
}

/** Radial soft brush matching sketch.js (brushSize = 2, intensity = 0.35). */
export function applyBrush(grid: DigitGrid, col: number, row: number, intensity = 0.35, brushSize = 2) {
  for (let i = -brushSize; i <= brushSize; i++) {
    for (let j = -brushSize; j <= brushSize; j++) {
      const c = col + i;
      const r = row + j;
      if (c >= 0 && c < MNIST_SIZE && r >= 0 && r < MNIST_SIZE) {
        const dist = Math.hypot(i, j);
        if (dist < brushSize) {
          const val = intensity * (1 - dist / brushSize);
          grid[c][r] = Math.max(0, Math.min(1, grid[c][r] + val));
        }
      }
    }
  }
}

/** Interpolates between pointer samples so fast strokes never skip cells. */
export function applyStrokeSegment(grid: DigitGrid, x0: number, y0: number, x1: number, y1: number, intensity = 0.35) {
  const dist = Math.hypot(x1 - x0, y1 - y0);
  const steps = Math.max(1, Math.ceil(dist * 2));
  for (let s = 0; s <= steps; s++) {
    const t = s / steps;
    const c = Math.floor(x0 + (x1 - x0) * t);
    const r = Math.floor(y0 + (y1 - y0) * t);
    applyBrush(grid, c, r, intensity);
  }
}

export function getBoundingBox(grid: DigitGrid): BoundingBox | null {
  let minX = MNIST_SIZE;
  let minY = MNIST_SIZE;
  let maxX = -1;
  let maxY = -1;
  for (let i = 0; i < MNIST_SIZE; i++) {
    for (let j = 0; j < MNIST_SIZE; j++) {
      if (grid[i][j] > 0.1) {
        if (i < minX) minX = i;
        if (i > maxX) maxX = i;
        if (j < minY) minY = j;
        if (j > maxY) maxY = j;
      }
    }
  }
  if (maxX === -1) return null;
  return { minX, minY, maxX, maxY, width: maxX - minX + 1, height: maxY - minY + 1 };
}

export function getCenterOfMass(grid: DigitGrid, box: BoundingBox): { x: number; y: number } {
  let totalMass = 0;
  let sumX = 0;
  let sumY = 0;
  for (let i = box.minX; i <= box.maxX; i++) {
    for (let j = box.minY; j <= box.maxY; j++) {
      const mass = grid[i][j];
      totalMass += mass;
      sumX += i * mass;
      sumY += j * mass;
    }
  }
  return totalMass > 0 ? { x: sumX / totalMass, y: sumY / totalMass } : { x: (box.minX + box.maxX) / 2, y: (box.minY + box.maxY) / 2 };
}

export function normalizeAndCenter(grid: DigitGrid): { centered: DigitGrid; box: BoundingBox | null; offset: { x: number; y: number } } {
  const box = getBoundingBox(grid);
  if (!box) return { centered: makeGrid(), box: null, offset: { x: 0, y: 0 } };

  const digit: number[][] = Array.from({ length: box.width }, (_, i) =>
    Array.from({ length: box.height }, (_, j) => grid[box.minX + i][box.minY + j]),
  );
  const center = getCenterOfMass(digit, { minX: 0, minY: 0, maxX: box.width - 1, maxY: box.height - 1, width: box.width, height: box.height });
  const centered = makeGrid();
  const offsetX = Math.round(MNIST_SIZE / 2 - center.x);
  const offsetY = Math.round(MNIST_SIZE / 2 - center.y);

  for (let i = 0; i < box.width; i++) {
    for (let j = 0; j < box.height; j++) {
      const nx = i + offsetX;
      const ny = j + offsetY;
      if (nx >= 0 && nx < MNIST_SIZE && ny >= 0 && ny < MNIST_SIZE) {
        centered[nx][ny] = digit[i][j];
      }
    }
  }
  return { centered, box, offset: { x: offsetX - box.minX, y: offsetY - box.minY } };
}

const GAUSSIAN_3X3 = [
  [0.0625, 0.125, 0.0625],
  [0.125, 0.25, 0.125],
  [0.0625, 0.125, 0.0625],
];

export function smoothGrid(grid: DigitGrid): DigitGrid {
  const out = makeGrid();
  for (let i = 1; i < MNIST_SIZE - 1; i++) {
    for (let j = 1; j < MNIST_SIZE - 1; j++) {
      let sum = 0;
      for (let ki = -1; ki <= 1; ki++) {
        for (let kj = -1; kj <= 1; kj++) {
          sum += grid[i + ki][j + kj] * GAUSSIAN_3X3[ki + 1][kj + 1];
        }
      }
      out[i][j] = sum;
    }
  }
  return out;
}

export function normalizeIntensity(grid: DigitGrid): DigitGrid {
  let maxVal = 0;
  for (let i = 0; i < MNIST_SIZE; i++) {
    for (let j = 0; j < MNIST_SIZE; j++) {
      if (grid[i][j] > maxVal) maxVal = grid[i][j];
    }
  }
  if (maxVal === 0) return makeGrid();
  return grid.map((col) => col.map((v) => v / maxVal));
}

export type PreprocessedDigit = {
  centered: DigitGrid;
  normalized: DigitGrid;
  /** Row-major 784 integers in 0..255, exact payload sent to Flask /predict */
  vector784: number[];
  box: BoundingBox | null;
  offset: { x: number; y: number };
};

export function preprocessGrid(grid: DigitGrid): PreprocessedDigit {
  const { centered, box, offset } = normalizeAndCenter(grid);
  const smoothed = smoothGrid(centered);
  const normalized = normalizeIntensity(smoothed);
  const vector784: number[] = [];
  for (let j = 0; j < MNIST_SIZE; j++) {
    for (let i = 0; i < MNIST_SIZE; i++) {
      vector784.push(Math.round((normalized[i][j] || 0) * 255));
    }
  }
  return { centered, normalized, vector784, box, offset };
}

export type DigitPrediction = {
  prediction: number;
  maxConfidence: number;
  probabilities: number[];
  hiddenActivations: number[];
  logits: number[];
};

/** Exact 784 -> 10 (ReLU) -> 10 (Softmax) forward pass matching flask-digit-recognizer-v2/api/index.py. */
export function forwardPass(vector784: number[]): DigitPrediction {
  const { w1, b1, w2, b2 } = getDigitWeights();
  const a1 = new Array<number>(10);
  for (let h = 0; h < 10; h++) {
    let z = b1[h];
    const rowOffset = h * 784;
    for (let k = 0; k < 784; k++) {
      z += w1[rowOffset + k] * (vector784[k] / 255);
    }
    a1[h] = z > 0 ? z : 0;
  }

  const logits = new Array<number>(10);
  let maxZ = -Infinity;
  for (let c = 0; c < 10; c++) {
    let z = b2[c];
    const rowOffset = c * 10;
    for (let h = 0; h < 10; h++) {
      z += w2[rowOffset + h] * a1[h];
    }
    logits[c] = z;
    if (z > maxZ) maxZ = z;
  }

  const exps = logits.map((z) => Math.exp(z - maxZ));
  const sum = exps.reduce((acc, v) => acc + v, 0);
  const probabilities = exps.map((v) => v / sum);

  let prediction = 0;
  for (let c = 1; c < 10; c++) {
    if (probabilities[c] > probabilities[prediction]) prediction = c;
  }

  return {
    prediction,
    maxConfidence: probabilities[prediction],
    probabilities,
    hiddenActivations: a1,
    logits,
  };
}

export type LiveApiResult = {
  prediction: number;
  maxConfidence: number;
  probabilities: number[];
  ms: number;
};

export async function predictLiveApi(vector784: number[]): Promise<LiveApiResult> {
  const t0 = performance.now();
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10000);
  try {
    const res = await fetch(DIGIT_API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ image_data: vector784 }),
      signal: controller.signal,
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = (await res.json()) as {
      prediction: number;
      max_confidence: number;
      confidence: Record<string, number>;
    };
    const probabilities = Array.from({ length: 10 }, (_, i) => Number(data.confidence[String(i)] ?? 0));
    return {
      prediction: data.prediction,
      maxConfidence: data.max_confidence,
      probabilities,
      ms: Math.round(performance.now() - t0),
    };
  } finally {
    clearTimeout(timer);
  }
}

/** Verified stroke presets tested against modelv2.npz (>97% confidence each). */
export const DIGIT_PRESETS: { label: string; digit: number; strokes: [number, number][][] }[] = [
  {
    label: "3",
    digit: 3,
    strokes: [[[9, 6], [15, 5], [19, 8], [17, 12], [12, 13], [18, 15], [20, 19], [16, 23], [9, 22]]],
  },
  {
    label: "7",
    digit: 7,
    strokes: [[[8, 6], [20, 6], [16, 13], [13, 22]]],
  },
  {
    label: "0",
    digit: 0,
    strokes: [[[15, 5], [11, 6], [8, 10], [7, 15], [8, 20], [12, 23], [17, 22], [20, 18], [21, 12], [19, 7], [15, 5]]],
  },
  {
    label: "8",
    digit: 8,
    strokes: [[[15, 5], [10, 7], [10, 11], [15, 14], [19, 17], [18, 22], [12, 23], [9, 19], [12, 15], [18, 11], [18, 7], [15, 5]]],
  },
  {
    label: "2",
    digit: 2,
    strokes: [[[9, 8], [13, 5], [18, 6], [19, 10], [15, 15], [9, 21], [20, 21]]],
  },
];

export function renderPresetGrid(strokes: [number, number][][]): DigitGrid {
  const grid = makeGrid();
  for (const stroke of strokes) {
    for (let k = 0; k < stroke.length - 1; k++) {
      const [x0, y0] = stroke[k];
      const [x1, y1] = stroke[k + 1];
      const steps = Math.max(1, Math.floor(Math.hypot(x1 - x0, y1 - y0) * 3));
      for (let s = 0; s <= steps; s++) {
        const t = s / steps;
        applyBrush(grid, Math.round(x0 + (x1 - x0) * t), Math.round(y0 + (y1 - y0) * t), 0.45);
      }
    }
  }
  return grid;
}

/** Returns the 28x28 weight slice (w1[neuron]) for hidden-layer receptive field inspection. */
export function getReceptiveField(neuron: number): Float32Array {
  const { w1 } = getDigitWeights();
  return w1.subarray(neuron * 784, (neuron + 1) * 784);
}
