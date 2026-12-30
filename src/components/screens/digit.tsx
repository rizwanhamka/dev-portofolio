// Digit Recognizer cover screen, rebuilt in the site's design tokens. Design size 1280 × 800.

export function DigitScreen() {
  const probs = [
    { d: "0", p: 0.001 },
    { d: "1", p: 0.002 },
    { d: "2", p: 0.011 },
    { d: "3", p: 0.964, win: true },
    { d: "4", p: 0.0 },
    { d: "5", p: 0.012 },
    { d: "6", p: 0.0 },
    { d: "7", p: 0.003 },
    { d: "8", p: 0.006 },
    { d: "9", p: 0.001 },
  ];

  return (
    <div className="flex h-full w-full flex-col bg-[#fafafa] px-14 py-10 font-sans text-[#171717]">
      {/* Header bar */}
      <div className="flex items-center justify-between border-b border-black/[0.08] pb-6">
        <div className="flex items-center gap-3">
          <div className="grid size-9 place-items-center rounded-[10px] bg-[#171717] font-mono text-[13px] font-medium text-white">28</div>
          <div>
            <div className="text-[17px] font-medium tracking-[-0.01em]">MNIST Digit Recognizer</div>
            <div className="font-mono text-[12px] text-[#737373]">784 → 10 ReLU → 10 Softmax · NumPy + Flask</div>
          </div>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full bg-[#eef1fe] px-3.5 py-1.5 font-mono text-[12px] text-[#1d3bd6]">
          <span className="size-1.5 rounded-full bg-[#2547f4]" />
          POST /predict · 7,960 params
        </div>
      </div>

      {/* Main two-column workbench */}
      <div className="mt-8 grid flex-1 grid-cols-[440px_1fr] gap-10">
        {/* Left: 28x28 drawing canvas */}
        <div className="flex flex-col rounded-[20px] bg-white p-6 ring-1 ring-black/[0.08]">
          <div className="flex items-center justify-between font-mono text-[12px] text-[#737373]">
            <span>Canvas · 28 × 28 grid</span>
            <span>Centered · 3×3 Gaussian</span>
          </div>
          <div className="relative mt-4 flex flex-1 items-center justify-center overflow-hidden rounded-[14px] bg-[#171717]">
            {/* Crisp 28x28 grid hairlines */}
            <svg viewBox="0 0 280 280" className="h-[340px] w-[340px]">
              {Array.from({ length: 13 }, (_, i) => (
                <g key={i} stroke="rgba(255,255,255,0.06)" strokeWidth="1">
                  <line x1={(i + 1) * 20} y1="0" x2={(i + 1) * 20} y2="280" />
                  <line x1="0" y1={(i + 1) * 20} x2="280" y2={(i + 1) * 20} />
                </g>
              ))}
              {/* Center-of-mass crosshair */}
              <g stroke="rgba(37,71,244,0.45)" strokeWidth="1.5">
                <line x1="130" y1="140" x2="150" y2="140" />
                <line x1="140" y1="130" x2="140" y2="150" />
              </g>
              {/* Drawn digit "3" with MNIST-like soft stroke */}
              <path
                d="M92 68 C134 52, 190 62, 186 96 C183 122, 148 134, 122 136 C164 138, 198 158, 192 194 C186 226, 134 236, 92 218"
                fill="none"
                stroke="rgba(255,255,255,0.22)"
                strokeWidth="34"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M92 68 C134 52, 190 62, 186 96 C183 122, 148 134, 122 136 C164 138, 198 158, 192 194 C186 226, 134 236, 92 218"
                fill="none"
                stroke="#ffffff"
                strokeWidth="18"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className="mt-4 flex items-center justify-between">
            <div className="flex gap-2">
              {["3", "7", "0", "8", "2"].map((n, i) => (
                <span
                  key={n}
                  className={`grid size-8 place-items-center rounded-[6px] font-mono text-[13px] ${
                    i === 0 ? "bg-[#171717] text-white" : "bg-[#f4f4f5] text-[#525252]"
                  }`}
                >
                  {n}
                </span>
              ))}
            </div>
            <span className="font-mono text-[12px] text-[#737373]">modelv2.npz · 64.6 KB</span>
          </div>
        </div>

        {/* Right: Softmax output */}
        <div className="flex flex-col rounded-[20px] bg-white p-8 ring-1 ring-black/[0.08]">
          <div className="flex items-end justify-between border-b border-black/[0.08] pb-6">
            <div>
              <div className="text-[13px] text-[#737373]">Predicted class</div>
              <div className="mt-1 flex items-baseline gap-4">
                <span className="font-mono text-[68px] leading-none font-medium tracking-[-0.03em]">3</span>
                <span className="font-mono text-[26px] font-medium text-[#1d3bd6]">96.4%</span>
              </div>
            </div>
            <div className="text-right font-mono text-[12px] text-[#737373]">
              <div>Input: float[784]</div>
              <div className="mt-1">Hidden: 10 ReLU units</div>
            </div>
          </div>

          <div className="mt-6 flex flex-1 flex-col justify-between gap-2.5">
            {probs.map((row) => (
              <div key={row.d} className="grid grid-cols-[20px_1fr_64px] items-center gap-4">
                <span className={`font-mono text-[14px] ${row.win ? "font-semibold text-[#1d3bd6]" : "text-[#737373]"}`}>{row.d}</span>
                <div className="h-6 overflow-hidden rounded-[6px] bg-[#f4f4f5]">
                  <div
                    className={`h-full rounded-[6px] ${row.win ? "bg-[#2547f4]" : "bg-[#171717]/20"}`}
                    style={{ width: `${Math.max(row.p * 100, row.p > 0 ? 1.5 : 0)}%` }}
                  />
                </div>
                <span className={`text-right font-mono text-[13px] ${row.win ? "font-medium text-[#171717]" : "text-[#737373]"}`}>
                  {(row.p * 100).toFixed(1)}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
