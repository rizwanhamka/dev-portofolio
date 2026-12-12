// Perantara Fest 2027, rebuilt in code from perantarafest.com. Design size 1280 × 800.
// Theme colour #20264b comes from the live site; the realm palettes are its three worlds.

export type Realm = "aether" | "terra" | "aqua";

export const REALMS: Record<Realm, { label: string; note: string; sky: string; mid: string; near: string; sun: string }> = {
  aether: { label: "Aether", note: "Air and sky", sky: "#20264b", mid: "#3b4a8c", near: "#6f7fd1", sun: "#f6c453" },
  terra: { label: "Terra", note: "Land", sky: "#2a2418", mid: "#5b4a24", near: "#9a7b3a", sun: "#f39b3d" },
  aqua: { label: "Aqua", note: "Sea", sky: "#0d2a3a", mid: "#13506b", near: "#2a8fa8", sun: "#9be7f0" },
};

export const FEST_DATE = new Date("2027-04-24T15:00:00+07:00");

export function countdown(now: number) {
  const ms = Math.max(0, FEST_DATE.getTime() - now);
  const s = Math.floor(ms / 1000);
  return { days: Math.floor(s / 86400), hours: Math.floor((s % 86400) / 3600), minutes: Math.floor((s % 3600) / 60), seconds: s % 60 };
}

export function PerantaraScreen({ realm = "aether", now }: { realm?: Realm; now?: number }) {
  const r = REALMS[realm];
  const c = countdown(now ?? new Date("2026-12-12T10:00:00+07:00").getTime());
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div className="relative h-full w-full overflow-hidden font-sans text-white" style={{ background: r.sky, transition: "background 400ms" }}>
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice" aria-hidden>
        <g opacity="0.16" stroke={r.sun} strokeWidth="2">
          {Array.from({ length: 24 }, (_, i) => {
            const a = (i / 24) * Math.PI * 2;
            return <line key={i} x1={640} y1={640} x2={Math.round(640 + Math.cos(a) * 900)} y2={Math.round(640 + Math.sin(a) * 900)} />;
          })}
        </g>
        <circle cx="640" cy="640" r="130" fill={r.sun} style={{ transition: "fill 400ms" }} />
        {realm === "aqua" ? (
          <>
            <path d="M0 560 Q160 520 320 560 T640 560 T960 560 T1280 560 V800 H0 Z" fill={r.mid} />
            <path d="M0 640 Q160 600 320 640 T640 640 T960 640 T1280 640 V800 H0 Z" fill={r.near} />
          </>
        ) : realm === "terra" ? (
          <>
            <path d="M0 600 L220 470 L420 580 L640 430 L880 590 L1080 480 L1280 570 V800 H0 Z" fill={r.mid} />
            <path d="M0 680 L300 600 L620 690 L940 610 L1280 680 V800 H0 Z" fill={r.near} />
          </>
        ) : (
          <>
            <ellipse cx="260" cy="590" rx="320" ry="70" fill={r.mid} />
            <ellipse cx="1040" cy="610" rx="340" ry="80" fill={r.mid} />
            <ellipse cx="640" cy="700" rx="760" ry="110" fill={r.near} />
          </>
        )}
      </svg>

      <div className="relative flex h-[72px] items-center justify-between px-14 text-[14px] text-white/80">
        <div className="text-[18px] font-semibold tracking-[0.01em] text-white">PERANTARA</div>
        <div className="flex gap-8">
          {["Line Up", "Tiket", "Rundown", "Venue & FAQ", "Tentang", "Galeri"].map((l) => (
            <span key={l}>{l}</span>
          ))}
        </div>
        <span className="inline-flex h-10 items-center rounded-full bg-white px-5 font-medium" style={{ color: r.sky }}>
          Lihat tiket
        </span>
      </div>

      <div className="relative mt-16 flex flex-col items-center text-center">
        <div className="text-[15px] text-white/70">Sabtu, 24 April 2027 · Stadion Kridosono, Yogyakarta</div>
        <div className="mt-4 text-[96px] leading-[96px] font-semibold tracking-[-0.03em]">Perantara Fest 2027</div>
        <div className="mt-4 text-[22px] text-white/80">Satu Hari, Satu Panggung · Echoes of Three Realms</div>
        <div className="mt-10 flex gap-3">
          {[
            [c.days, "Hari"],
            [c.hours, "Jam"],
            [c.minutes, "Menit"],
            [c.seconds, "Detik"],
          ].map(([v, l]) => (
            <div key={l as string} className="flex w-[104px] flex-col items-center rounded-2xl bg-black/20 py-4 ring-1 ring-white/15">
              <span className="text-[40px] leading-[44px] font-semibold tabular-nums">{pad(v as number)}</span>
              <span className="text-[12px] text-white/70">{l}</span>
            </div>
          ))}
        </div>
        <div className="mt-6 text-[14px] text-white/70">Presale #1 mulai 2 Desember</div>
      </div>
    </div>
  );
}
