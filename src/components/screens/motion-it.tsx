import { Rig } from "./rig";

// Motion It! editor, drawn from the architecture in the portfolio PDF. Design size 1280 × 800.

const LAYERS = ["head", "torso", "upper arm L", "forearm L", "hand L", "upper arm R", "forearm R", "hand R", "legs"];

export function MotionItScreen() {
  return (
    <div className="grid h-full w-full grid-cols-[220px_1fr_260px] grid-rows-[48px_1fr_220px] bg-[#f6f6f7] font-sans text-[13px] text-[#171717]">
      <div className="col-span-3 flex items-center gap-4 border-b border-black/[0.07] bg-white px-4">
        <span className="font-semibold">Motion It!</span>
        <span className="text-black/45">wave-hello.motionit</span>
        <span className="ml-auto inline-flex h-7 items-center gap-2 rounded-md bg-[#eef1fe] px-3 text-[#1d3bd6]">
          <span className="size-1.5 rounded-full bg-[#16a34a]" /> Agent connected · SSE
        </span>
        <span className="inline-flex h-7 items-center rounded-md bg-[#171717] px-3 text-white">Export .jsx</span>
      </div>

      <div className="border-r border-black/[0.07] bg-white p-3">
        <div className="mb-2 px-2 text-[12px] text-black/45">Layers</div>
        {LAYERS.map((l, i) => (
          <div key={l} className={`flex h-8 items-center gap-2 rounded-md px-2 ${i === 3 ? "bg-[#eef1fe] text-[#1d3bd6]" : ""}`}>
            <span className="size-2 rotate-45 rounded-[1px] bg-current opacity-40" />
            {l}
            <span className="ml-auto font-mono text-[11px] opacity-50">{["head", "torso", "arm", "arm", "hand", "arm", "arm", "hand", "leg"][i]}</span>
          </div>
        ))}
      </div>

      <div className="grid-paper relative grid place-items-center bg-white">
        <svg viewBox="-200 -170 400 300" className="h-[440px]">
          <ellipse cx="0" cy="112" rx="80" ry="8" fill="#000" opacity="0.06" />
          <Rig pose={{ head: -6, torso: 0, upperArmL: -140, foreArmL: -30, upperArmR: 10, foreArmR: 6, hop: 0 }} highlight="foreArmL" />
        </svg>
        <div className="absolute top-4 left-4 rounded-md bg-white px-2 py-1 font-mono text-[11px] text-black/50 ring-1 ring-black/[0.07]">1920 × 1080 · 25 fps</div>
      </div>

      <div className="border-l border-black/[0.07] bg-white p-4">
        <div className="text-[12px] text-black/45">forearm L</div>
        {[
          ["Rotation", "-30.0°"],
          ["Anchor", "0, 44"],
          ["Ease", "cubic(.22,1,.36,1)"],
          ["Role", "forearm · 0.94"],
        ].map(([k, v]) => (
          <div key={k} className="mt-3 flex items-center justify-between">
            <span className="text-black/55">{k}</span>
            <span className="font-mono text-[12px]">{v}</span>
          </div>
        ))}
        <div className="mt-6 rounded-lg bg-[#f6f6f7] p-3 font-mono text-[11px] leading-[18px] text-black/70">
          {"{ op: \"keyframe\","}
          <br />
          {"  layer: \"forearm L\","}
          <br />
          {"  at: 12, rotate: -30 }"}
        </div>
      </div>

      <div className="col-span-3 border-t border-black/[0.07] bg-white">
        <div className="flex h-8 items-center border-b border-black/[0.06] px-4 font-mono text-[11px] text-black/45">
          <span className="w-[196px]">00:00:00:12</span>
          {Array.from({ length: 13 }, (_, i) => (
            <span key={i} className="flex-1">
              {i * 4}f
            </span>
          ))}
        </div>
        <div className="relative">
          {["head", "upper arm L", "forearm L", "torso", "hand L"].map((l, r) => (
            <div key={l} className="flex h-9 items-center border-b border-black/[0.04] px-4">
              <span className="w-[196px] text-black/60">{l}</span>
              <div className="relative h-full flex-1">
                {[0, 12, 24, 36, 48].filter((_, k) => (k + r) % 2 === 0 || r === 2).map((f) => (
                  <span key={f} className="absolute top-1/2 size-2.5 -translate-y-1/2 rotate-45 rounded-[1px] bg-[#171717]" style={{ left: `${(f / 52) * 100}%` }} />
                ))}
              </div>
            </div>
          ))}
          <div className="absolute top-0 bottom-0 w-px bg-[#2547f4]" style={{ left: `calc(212px + (100% - 228px) * ${12 / 52})` }} />
        </div>
      </div>
    </div>
  );
}
