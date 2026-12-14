import { deflateSync } from "node:zlib";
import { accuracy, makeDataset, mlp } from "@/lib/ml/core";

// A tiny RGBA PNG encoder, so the decision field ships as one ~2 KB image instead of 2,560 <rect>s
const CRC = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
function crc32(buf: Buffer) {
  let c = 0xffffffff;
  for (const b of buf) c = CRC[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function chunk(type: string, data: Buffer) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const td = Buffer.concat([Buffer.from(type), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(td));
  return Buffer.concat([len, td, crc]);
}
function png(w: number, h: number, rgba: Uint8Array) {
  const raw = Buffer.alloc((w * 4 + 1) * h);
  for (let y = 0; y < h; y++) {
    raw[y * (w * 4 + 1)] = 0;
    Buffer.from(rgba.subarray(y * w * 4, (y + 1) * w * 4)).copy(raw, y * (w * 4 + 1) + 1);
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0);
  ihdr.writeUInt32BE(h, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  const out = Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk("IHDR", ihdr), chunk("IDAT", deflateSync(raw, { level: 9 })), chunk("IEND", Buffer.alloc(0))]);
  return `data:image/png;base64,${out.toString("base64")}`;
}

// A still of the classifier playground for the hero reel, trained for real at build time.
export function LabStill() {
  const pts = makeDataset("moons", 110, 0.1, 5);
  const net = mlp(8, 0.3, 11);
  net.step(pts, 900);
  const acc = accuracy(net, pts);
  const COLS = 64;
  const ROWS = 40;
  // Each pixel: blue or graphite at the opacity the old cells used, over white
  const px = new Uint8Array(COLS * ROWS * 4);
  for (let j = 0; j < ROWS; j++)
    for (let i = 0; i < COLS; i++) {
      const x = ((i + 0.5) / COLS) * 2.6 - 1.3;
      const y = 1 - ((j + 0.5) / ROWS) * 2;
      const p = net.predict(x / 1.3, y);
      const a = Math.abs(p - 0.5) < 0.06 ? 0.35 : Math.abs(p - 0.5) * 2 * 0.16 + 0.02;
      const [r, g, bl] = p >= 0.5 ? [0x25, 0x47, 0xf4] : [0x52, 0x52, 0x5b];
      const k = (j * COLS + i) * 4;
      px[k] = Math.round(255 + (r - 255) * a);
      px[k + 1] = Math.round(255 + (g - 255) * a);
      px[k + 2] = Math.round(255 + (bl - 255) * a);
      px[k + 3] = 255;
    }
  const field = png(COLS, ROWS, px);
  const X = (v: number) => ((v * 1.3 + 1.3) / 2.6) * 1280;
  const Y = (v: number) => ((1 - v) / 2) * 800;
  return (
    <svg viewBox="0 0 1280 800" className="block h-full w-full bg-white" aria-hidden>
      <image href={field} width="1280" height="800" preserveAspectRatio="none" />
      {pts.map((p, i) => (
        <circle key={i} cx={Math.round(X(p.x))} cy={Math.round(Y(p.y))} r="9" fill={p.label ? "#2547f4" : "#fff"} stroke={p.label ? "#fff" : "#171717"} strokeWidth="3" />
      ))}
      <g transform="translate(48 64)" fontFamily="var(--font-mono)" fontSize="24">
        <rect x="-16" y="-36" width="420" height="92" rx="10" fill="#fff" opacity="0.92" />
        <text fill="#737373">Neural net · 2 × 8 tanh</text>
        <text y="36" fill="#171717">
          Train accuracy {(acc * 100).toFixed(1)}%
        </text>
      </g>
    </svg>
  );
}
