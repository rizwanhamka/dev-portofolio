import { accuracy, makeDataset, mlp } from "@/lib/ml/core";

// A still of the classifier playground for the hero reel, trained for real at build time.
export function LabStill() {
  const pts = makeDataset("moons", 110, 0.1, 5);
  const net = mlp(8, 0.3, 11);
  net.step(pts, 900);
  const acc = accuracy(net, pts);
  const COLS = 64;
  const ROWS = 40;
  const cells: { x: number; y: number; p: number }[] = [];
  for (let j = 0; j < ROWS; j++)
    for (let i = 0; i < COLS; i++) {
      const x = ((i + 0.5) / COLS) * 2.6 - 1.3;
      const y = 1 - ((j + 0.5) / ROWS) * 2;
      cells.push({ x: i, y: j, p: net.predict(x / 1.3, y) });
    }
  const X = (v: number) => ((v * 1.3 + 1.3) / 2.6) * 1280;
  const Y = (v: number) => ((1 - v) / 2) * 800;
  const cw = 1280 / COLS;
  const ch = 800 / ROWS;
  return (
    <svg viewBox="0 0 1280 800" className="block h-full w-full bg-white" aria-hidden>
      {cells.map((c, k) => {
        const edge = Math.abs(c.p - 0.5) < 0.06;
        return (
          <rect
            key={k}
            x={c.x * cw}
            y={c.y * ch}
            width={cw + 0.5}
            height={ch + 0.5}
            fill={c.p >= 0.5 ? "#2547f4" : "#52525b"}
            opacity={edge ? 0.35 : Math.abs(c.p - 0.5) * 2 * 0.16 + 0.02}
          />
        );
      })}
      {pts.map((p, i) => (
        <circle key={i} cx={X(p.x)} cy={Y(p.y)} r="9" fill={p.label ? "#2547f4" : "#fff"} stroke={p.label ? "#fff" : "#171717"} strokeWidth="3" />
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
