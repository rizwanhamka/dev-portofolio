"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";
import { GlassTabs } from "@/components/liquid-glass";
import { BrowserFrame, ScaledScreen } from "@/components/ui/frame";
import { BemScreen, type BemPage } from "@/components/screens/bem";
import { LspScreen, type LspPage } from "@/components/screens/lsp";
import { PerantaraScreen, REALMS, countdown, type Realm } from "@/components/screens/perantara";
import { cn } from "@/lib/cn";

/* Page switchers ------------------------------------------------------------------------ */

export function BemPreview() {
  const [page, setPage] = useState<BemPage>("home");
  return (
    <div className="flex flex-col gap-5">
      <GlassTabs
        aria-label="Page"
        value={page}
        onValueChange={(v) => v && setPage(v as BemPage)}
        options={[
          { value: "home", label: "Beranda" },
          { value: "vokasipedia", label: "VokasiPedia" },
          { value: "aduan", label: "Aduan Vokasi" },
        ]}
      />
      <BrowserFrame url={page === "home" ? "bemkmsvugm.com" : `bemkmsvugm.com/${page}`}>
        <ScaledScreen>
          <BemScreen page={page} />
        </ScaledScreen>
      </BrowserFrame>
    </div>
  );
}

export function LspPreview() {
  const [page, setPage] = useState<LspPage>("home");
  return (
    <div className="flex flex-col gap-5">
      <GlassTabs
        aria-label="Page"
        value={page}
        onValueChange={(v) => v && setPage(v as LspPage)}
        options={[
          { value: "home", label: "Beranda" },
          { value: "skema", label: "Skema" },
          { value: "jadwal", label: "Jadwal" },
        ]}
      />
      <BrowserFrame url={page === "home" ? "lsp.ugm.ac.id" : `lsp.ugm.ac.id/${page}`}>
        <ScaledScreen>
          <LspScreen page={page} />
        </ScaledScreen>
      </BrowserFrame>
    </div>
  );
}

/* Perantara: live countdown ---------------------------------------------------------------- */

export function PerantaraPreview() {
  const [realm, setRealm] = useState<Realm>("aether");
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    const first = requestAnimationFrame(() => setNow(Date.now()));
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => {
      cancelAnimationFrame(first);
      clearInterval(id);
    };
  }, []);
  const c = countdown(now ?? 0);
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <GlassTabs
          aria-label="Realm"
          value={realm}
          onValueChange={(v) => v && setRealm(v as Realm)}
          options={(Object.keys(REALMS) as Realm[]).map((r) => ({ value: r, label: REALMS[r].label }))}
        />
        <span className="font-mono text-meta text-ink-3 tabular">{now ? `${c.days} days to 24 April 2027` : ""}</span>
      </div>
      <BrowserFrame url="perantarafest.com">
        <ScaledScreen>
          <PerantaraScreen realm={realm} now={now ?? undefined} />
        </ScaledScreen>
      </BrowserFrame>
    </div>
  );
}

export function ComponentSystem() {
  // Sampled from perantarafest.com
  const swatches = [
    ["Night", "#20264b"],
    ["Sky", "#2b56bf"],
    ["Hills", "#9dca4b"],
    ["Title red", "#c83a3a"],
    ["Sun", "#f6c044"],
    ["Sunset", "#f08a24"],
  ];
  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <div>
        <div className="mb-3 text-caption text-ink-2">Tokens</div>
        <div className="grid grid-cols-3 gap-2">
          {swatches.map(([n, c]) => (
            <div key={n}>
              <div className="h-14 rounded-sm ring-1 ring-line" style={{ background: c }} />
              <div className="mt-1.5 text-meta text-ink">{n}</div>
              <div className="font-mono text-[11px] text-ink-3">{c}</div>
            </div>
          ))}
        </div>
      </div>
      <div>
        <div className="mb-3 text-caption text-ink-2">Components</div>
        <div className="flex flex-col gap-3 rounded-md p-5" style={{ background: "#20264b" }}>
          <div className="flex gap-2">
            <span className="inline-flex h-10 items-center rounded-full bg-white px-5 text-[14px] font-medium" style={{ color: "#20264b" }}>
              Lihat tiket
            </span>
            <span className="inline-flex h-10 items-center rounded-full px-5 text-[14px] text-white ring-1 ring-white/25">Rundown</span>
          </div>
          <div className="flex gap-2">
            {["12", "04", "37"].map((v, i) => (
              <div key={i} className="flex w-16 flex-col items-center rounded-xl bg-black/20 py-2 ring-1 ring-white/15">
                <span className="text-[22px] font-semibold text-white tabular-nums">{v}</span>
                <span className="text-[10px] text-white/60">{["Hari", "Jam", "Menit"][i]}</span>
              </div>
            ))}
          </div>
          <div className="rounded-xl bg-white/10 p-3 text-white">
            <div className="text-[11px] text-white/60">Presale #1</div>
            <div className="text-[15px] font-medium">Festival pass · harga naik tiap fase</div>
          </div>
        </div>
      </div>
      <div>
        <div className="mb-3 text-caption text-ink-2">Branches</div>
        <svg viewBox="0 0 260 150" className="w-full" role="img" aria-label="Feature branches merging into develop, then main">
          {[
            ["main", 24, "#171717"],
            ["develop", 64, "#2547f4"],
            ["feature/lineup", 104, "#a1a1a6"],
            ["feature/rundown", 136, "#a1a1a6"],
          ].map(([n, yy, c]) => (
            <g key={n as string}>
              <line x1="10" x2="250" y1={yy as number} y2={yy as number} stroke={c as string} strokeWidth="1.5" opacity={n === "main" || n === "develop" ? 1 : 0.7} />
              <text x="10" y={(yy as number) - 6} className="fill-ink-3 font-mono text-[9px]">
                {n}
              </text>
            </g>
          ))}
          <path d="M70 64 C90 64 90 104 110 104" fill="none" stroke="#a1a1a6" strokeWidth="1.5" />
          <path d="M150 104 C170 104 170 64 190 64" fill="none" stroke="#a1a1a6" strokeWidth="1.5" />
          <path d="M90 64 C110 64 110 136 130 136" fill="none" stroke="#a1a1a6" strokeWidth="1.5" />
          <path d="M200 136 C214 136 214 64 228 64" fill="none" stroke="#a1a1a6" strokeWidth="1.5" />
          <path d="M232 64 C240 64 240 24 248 24" fill="none" stroke="#2547f4" strokeWidth="1.5" />
          {[
            [70, 64],
            [190, 64],
            [228, 64],
            [248, 24],
          ].map(([cx, cy]) => (
            <rect key={`${cx}${cy}`} x={cx - 4} y={cy - 4} width="8" height="8" transform={`rotate(45 ${cx} ${cy})`} fill="#fff" stroke="#171717" strokeWidth="1.5" />
          ))}
        </svg>
      </div>
    </div>
  );
}

/* IDMC chat ------------------------------------------------------------------------------------- */

// Suggested questions are the real ones from the UI; answers are sample text
const QA = [
  {
    q: "Data penduduk DIY",
    a: "Data kependudukan DIY tersedia per kabupaten/kota dan dirinci menurut jenis kelamin dan kelompok umur. Pilih tahun dan wilayah untuk melihat tabelnya.",
    src: ["Dataset kependudukan"],
  },
  {
    q: "Statistik pendidikan",
    a: "Statistik pendidikan mencakup jumlah sekolah, siswa dan guru per jenjang. Datanya bisa diunduh sebagai CSV.",
    src: ["Dataset pendidikan"],
  },
  {
    q: "Dashboard Koperasi",
    a: "Dashboard Koperasi menampilkan jumlah koperasi aktif, anggota dan sebaran per kabupaten. Buka dashboard untuk filter per tahun.",
    src: ["Dashboard Koperasi DIY"],
  },
];

export function ChatDemo() {
  const [msgs, setMsgs] = useState<{ role: "user" | "bot"; text: string; src?: string[] }[]>([]);
  const [typing, setTyping] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  useEffect(() => () => {
    if (timer.current) clearInterval(timer.current);
  }, []);

  function ask(i: number) {
    if (typing) return;
    const item = QA[i];
    setMsgs((m) => [...m, { role: "user", text: item.q }, { role: "bot", text: "", src: [] }]);
    setTyping(true);
    const words = item.a.split(" ");
    let n = 0;
    timer.current = setInterval(() => {
      n++;
      setMsgs((m) => {
        const copy = [...m];
        copy[copy.length - 1] = { role: "bot", text: words.slice(0, n).join(" "), src: n >= words.length ? item.src : [] };
        return copy;
      });
      if (n >= words.length) {
        clearInterval(timer.current!);
        setTyping(false);
      }
    }, 45);
  }

  return (
    <div className="mx-auto flex w-full max-w-[720px] flex-col overflow-hidden rounded-lg ring-1 ring-line" style={{ background: "linear-gradient(180deg, #fff 40%, #fff7e0)" }}>
      <div className="flex h-14 items-center gap-3 border-b border-line px-5">
        <div className="grid size-8 place-items-center rounded-sm bg-[#bf0b25] text-[11px] font-semibold text-white">ID</div>
        <div className="text-caption">
          <div className="font-medium text-ink">IDMC Chatbot</div>
          <div className="text-meta text-ink-3">Tanyakan data publik Daerah Istimewa Yogyakarta</div>
        </div>
      </div>
      <div className="flex min-h-[280px] flex-col gap-4 p-5">
        {msgs.length === 0 && <div className="m-auto text-caption text-ink-3">Pick a question below</div>}
        {msgs.map((m, i) =>
          m.role === "user" ? (
            <div key={i} className="ml-auto max-w-[80%] rounded-md rounded-br-xs bg-[#bf0b25] px-4 py-2.5 text-body text-white">
              {m.text}
            </div>
          ) : (
            <div key={i} className="max-w-[88%] rounded-md rounded-bl-xs bg-wash px-4 py-3 text-body text-ink ring-1 ring-line">
              {m.text || <span className="text-ink-3">…</span>}
              {!!m.src?.length && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {m.src.map((s, k) => (
                    <span key={s} className="inline-flex h-7 items-center gap-2 rounded-full bg-page px-3 text-meta text-ink-2 ring-1 ring-line">
                      <span className="font-mono text-ink-3">{k + 1}</span>
                      {s}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ),
        )}
      </div>
      <div className="flex flex-wrap gap-2 border-t border-line p-4">
        {QA.map((q, i) => (
          <button
            key={q.q}
            onClick={() => ask(i)}
            disabled={typing}
            className="inline-flex h-9 items-center rounded-full px-4 text-caption text-[#bf0b25] ring-1 ring-[#bf0b25]/25 transition-colors duration-150 hover:bg-[#bf0b25]/5 disabled:opacity-50"
          >
            {q.q}
          </button>
        ))}
        <span className="ml-auto grid size-9 place-items-center rounded-sm bg-[#bf0b25] text-white" aria-hidden>
          <ArrowUp size={16} strokeWidth={1.5} />
        </span>
      </div>
    </div>
  );
}

/* Yayasan architecture ------------------------------------------------------------------------------ */

const NODES = [
  { id: "web", label: "Laravel web", sub: "Profiles, news, PPDB", x: 60, y: 40, owns: "Public pages for the foundation, school and pesantren, plus the admin panel where staff publish news and review registrations. Blade + Tailwind CSS, built with Vite" },
  { id: "db", label: "MySQL", sub: "One content model", x: 60, y: 200, owns: "News, units, admissions and users in one schema. A unit column decides whether content belongs to the foundation, MTs, MA or the pesantren" },
  { id: "api", label: "Express.js API", sub: "Vercel", x: 340, y: 120, owns: "A small REST API for the app: news by unit, admission status and new registrations. Deployed as serverless functions on Vercel" },
  { id: "app", label: "Android app", sub: "Kotlin", x: 600, y: 120, owns: "Parents follow news and their child's admission steps, and upload documents. Kotlin with Retrofit against the Express API" },
];
const EDGES: [string, string, string][] = [
  ["web", "db", "Eloquent"],
  ["api", "db", "SQL"],
  ["app", "api", "HTTPS · JSON"],
];

export function Architecture() {
  const [sel, setSel] = useState("api");
  const node = NODES.find((n) => n.id === sel)!;
  const W = 800;
  const H = 300;
  const c = (id: string) => {
    const n = NODES.find((x) => x.id === id)!;
    return { x: n.x + 80, y: n.y + 30 };
  };
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
      <div className="grid-paper overflow-hidden rounded-md bg-wash ring-1 ring-line">
        <ScaledScreen width={W} height={H} interactive>
          <svg className="absolute inset-0" width={W} height={H} aria-hidden>
            {EDGES.map(([a, b, l]) => {
              const p = c(a);
              const q = c(b);
              const on = a === sel || b === sel;
              return (
                <g key={a + b}>
                  <line x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke={on ? "#2547f4" : "rgba(23,23,23,0.2)"} strokeWidth={on ? 1.75 : 1} />
                  <text x={(p.x + q.x) / 2 + 6} y={(p.y + q.y) / 2 - 6} className="fill-ink-3 font-mono text-[11px]">
                    {l}
                  </text>
                </g>
              );
            })}
          </svg>
          {NODES.map((n) => (
            <button
              key={n.id}
              onClick={() => setSel(n.id)}
              aria-pressed={sel === n.id}
              className={cn("absolute flex h-[60px] w-[160px] flex-col justify-center rounded-sm bg-page px-4 text-left shadow-hair ring-1 transition-shadow duration-150", sel === n.id ? "ring-2 ring-accent" : "ring-line hover:ring-line-strong")}
              style={{ left: n.x, top: n.y }}
            >
              <span className="text-[14px] font-medium text-ink">{n.label}</span>
              <span className="text-[12px] text-ink-3">{n.sub}</span>
            </button>
          ))}
        </ScaledScreen>
      </div>
      <div className="flex flex-col justify-center">
        <div className="text-title font-medium text-ink">{node.label}</div>
        <div className="text-meta text-ink-3">{node.sub}</div>
        <p className="mt-3 text-body text-ink-2">{node.owns}</p>
      </div>
    </div>
  );
}
