"use client";

import { useMemo, useRef, useState, useEffect } from "react";
import { Check, Search, ShieldCheck, ShieldX, X } from "lucide-react";
import { GlassButton, GlassTabs } from "@/components/liquid-glass";
import { RangeSlider } from "@/components/liquid-glass/controls/RangeSlider";
import { ScaledScreen } from "@/components/ui/frame";
import { Json } from "@/components/ui/json";
import { cn } from "@/lib/cn";

/* BEM: three roles, three checks ------------------------------------------------------------- */

type Role = "super_admin" | "admin" | "editor";
const ACTIONS: {
  key: string;
  label: string;
  route: string;
  own?: boolean;
  allow: Role[];
  rls?: string;
}[] = [
  {
    key: "own",
    label: "Edit my own VokasiPedia article",
    route: "/admin/vokasipedia",
    own: true,
    allow: ["super_admin", "admin", "editor"],
    rls: "created_by = auth.uid()",
  },
  {
    key: "other",
    label: "Edit another editor's article",
    route: "/admin/vokasipedia",
    allow: ["super_admin", "admin"],
    rls: "created_by = auth.uid() or is_admin()",
  },
  {
    key: "gallery",
    label: "Upload to the gallery",
    route: "/admin/galeri",
    allow: ["super_admin", "admin"],
  },
  {
    key: "cabinet",
    label: "Publish the cabinet's mid-year report",
    route: "/admin/kabinet",
    allow: ["super_admin", "admin"],
  },
  {
    key: "users",
    label: "Create an editor account",
    route: "/admin/pengguna",
    allow: ["super_admin"],
  },
];

export function BemRoles() {
  const [role, setRole] = useState<Role>("editor");
  const [action, setAction] = useState(ACTIONS[1].key);
  const a = ACTIONS.find((x) => x.key === action)!;
  const ok = a.allow.includes(role);
  const editorRoute = ["/admin", "/admin/vokasipedia", "/admin/profil"].includes(a.route);
  // Who stops it: the middleware for routes editors cannot open, RLS for rows they do not own, the page guard otherwise
  const checks = [
    {
      name: "Middleware",
      detail: "Session present, editors kept to their routes",
      pass: role !== "editor" || editorRoute,
    },
    {
      name: "requireAdmin()",
      detail: "Page and server action check the role again",
      pass: role !== "editor" ? a.allow.includes(role) : editorRoute,
    },
    {
      name: "Row-level security",
      detail: a.rls ?? "is_admin() for writes",
      pass: ok,
    },
  ];
  const stoppedAt = checks.findIndex((c) => !c.pass);

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <span className="text-caption text-ink-2">Signed in as</span>
          <div className="self-start">
            <GlassTabs
              aria-label="Role"
              value={role}
              onValueChange={(v) => v && setRole(v as Role)}
              options={[
                { value: "super_admin", label: "Super admin" },
                { value: "admin", label: "Admin" },
                { value: "editor", label: "Editor" },
              ]}
            />
          </div>
        </div>
        <div className="flex flex-col">
          {ACTIONS.map((x) => (
            <button
              key={x.key}
              onClick={() => setAction(x.key)}
              aria-pressed={action === x.key}
              className={cn(
                "flex min-h-11 items-center gap-3 rounded-xs px-3 text-left text-caption transition-colors duration-150",
                action === x.key ? "bg-raised text-ink" : "text-ink-2 hover:bg-wash",
              )}
            >
              <span className="flex-1">{x.label}</span>
              <span className="font-mono text-meta text-ink-3">{x.route}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-4 rounded-md bg-wash p-6 ring-1 ring-line">
        <div className="flex items-center gap-3">
          {ok ? <ShieldCheck size={22} strokeWidth={1.5} className="text-positive" /> : <ShieldX size={22} strokeWidth={1.5} className="text-negative" />}
          <div>
            <div className={cn("text-title font-medium", ok ? "text-positive" : "text-negative")}>{ok ? "Allowed" : "Blocked"}</div>
            <div className="text-meta text-ink-3">
              {role.replace("_", " ")} · {a.label.toLowerCase()}
            </div>
          </div>
        </div>
        <ol className="flex flex-col">
          {checks.map((c, i) => {
            const state = stoppedAt === -1 || i < stoppedAt ? "pass" : i === stoppedAt ? "fail" : "skip";
            return (
              <li key={c.name} className="flex items-start gap-3 border-t border-line py-3 first:border-t-0">
                <span
                  className={cn(
                    "mt-0.5 grid size-5 shrink-0 place-items-center rounded-full",
                    state === "pass" ? "bg-positive-soft text-positive" : state === "fail" ? "bg-negative-soft text-negative" : "bg-raised text-ink-3",
                  )}
                >
                  {state === "pass" ? (
                    <Check size={12} strokeWidth={2} />
                  ) : state === "fail" ? (
                    <X size={12} strokeWidth={2} />
                  ) : (
                    <span className="size-1 rounded-full bg-current" />
                  )}
                </span>
                <div>
                  <div className={cn("text-caption", state === "skip" ? "text-ink-3" : "text-ink")}>{c.name}</div>
                  <div className="font-mono text-meta text-ink-3">{c.detail}</div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

/* Perantara: three realms ------------------------------------------------------------------------ */

const REALMS = [
  {
    key: "aether",
    realm: "Aether",
    world: "Sky and air",
    animal: "Cenderawasih raggiana",
    meaning: "Golden wings that lift the eye upward: freedom and the courage to pass your limits",
    colors: ["#2f6fe0", "#7db7ff", "#f4c542"],
  },
  {
    key: "terra",
    realm: "Terra",
    world: "Land",
    animal: "Badak bercula satu",
    meaning: "A sturdy body and a single horn, mid-stride: resolve to keep moving forward",
    colors: ["#5f8f2f", "#a6d45a", "#3a2a1a"],
  },
  {
    key: "aqua",
    realm: "Aqua",
    world: "Sea",
    animal: "Penyu sisik",
    meaning: "Fins that flow, a shell patterned in amber: warmth inside the deep blue",
    colors: ["#1f6f8b", "#59b7c9", "#d9922e"],
  },
];

export function PerantaraRealms() {
  const [k, setK] = useState("aether");
  const r = REALMS.find((x) => x.key === k)!;
  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
      <div className="flex flex-col gap-5">
        <div className="self-start">
          <GlassTabs aria-label="Realm" value={k} onValueChange={(v) => v && setK(v)} options={REALMS.map((x) => ({ value: x.key, label: x.realm }))} />
        </div>
        <div>
          <div className="text-meta text-ink-3">{r.world}</div>
          <div className="mt-1 text-h3 font-[450] text-ink">{r.animal}</div>
          <p className="mt-3 text-body text-ink-2">{r.meaning}</p>
        </div>
        <div className="flex gap-2">
          {r.colors.map((c) => (
            <span key={c} className="flex flex-col gap-1">
              <span className="h-10 w-16 rounded-xs ring-1 ring-line" style={{ background: c }} />
              <span className="font-mono text-[11px] text-ink-3">{c}</span>
            </span>
          ))}
        </div>
      </div>
      <div
        className="relative aspect-[16/10] overflow-hidden rounded-md ring-1 ring-line"
        style={{
          background: `linear-gradient(180deg, ${r.colors[0]}, ${r.colors[1]})`,
          transition: "background 420ms",
        }}
      >
        <svg viewBox="0 0 400 250" className="absolute inset-0 h-full w-full" aria-hidden>
          <g opacity="0.35" stroke={r.colors[2]} strokeWidth="1.5">
            {Array.from({ length: 20 }, (_, i) => {
              const a = (i / 20) * Math.PI * 2;
              return <line key={i} x1="200" y1="220" x2={Math.round(200 + Math.cos(a) * 400)} y2={Math.round(220 + Math.sin(a) * 400)} />;
            })}
          </g>
          <circle cx="200" cy="220" r="46" fill={r.colors[2]} />
          {k === "aqua" ? (
            <path d="M0 190 Q50 175 100 190 T200 190 T300 190 T400 190 V250 H0Z" fill="#0f3d52" />
          ) : k === "terra" ? (
            <path d="M0 200 L70 160 L130 195 L200 150 L270 195 L330 165 L400 195 V250 H0Z" fill="#2e4a17" />
          ) : (
            <path d="M0 205 Q100 175 200 205 T400 200 V250 H0Z" fill="#1a3a78" />
          )}
        </svg>
        <span className="absolute top-4 left-4 rounded-full bg-black/25 px-3 py-1 text-caption text-white">Echoes of Three Realms</span>
      </div>
    </div>
  );
}

/* LSP: scheme catalogue (from lsp-ugm.id/skema) ---------------------------------------------------- */

const SCHEMES = [
  {
    name: "Ahli Keselamatan dan Kesehatan Kerja",
    field: "Keselamatan dan Kesehatan Kerja",
    units: 10,
    code: "01/SS/LSPUGM/05/2024",
  },
  {
    name: "Analis Cadangan Biomassa Karbon Hutan",
    field: "Kehutanan",
    units: 10,
    code: "47/SS/LSPUGM/09/2025",
  },
  {
    name: "Analis Karbon Hutan Lanjut",
    field: "Kehutanan",
    units: 20,
    code: "48/SS/LSPUGM/09/2025",
  },
  {
    name: "Analis Kartografi",
    field: "Informasi Geospasial",
    units: 8,
    code: "24/SS/LSPUGM/09/2025",
  },
  {
    name: "Analis Penginderaan Jauh",
    field: "Informasi Geospasial",
    units: 7,
    code: "13/SS/LSPUGM/06/2025",
  },
  {
    name: "Analis Sistem Informasi Geografis",
    field: "Informasi Geospasial",
    units: 10,
    code: "10/SS/LSPUGM/05/2025",
  },
  {
    name: "Analis Sumber Daya Lahan Kewilayahan",
    field: "Informasi Geospasial",
    units: 7,
    code: "25/SS/LSPUGM/09/2025",
  },
  {
    name: "Butcher Level Junior",
    field: "Peternakan",
    units: 17,
    code: "21/SS/LSPUGM/09/2025",
  },
  {
    name: "Data Scientist",
    field: "Teknologi Informasi dan Komunikasi",
    units: 11,
    code: "06/SS/LSPUGM/05/2025",
  },
  {
    name: "Konsultan Perjalanan",
    field: "Pariwisata",
    units: 21,
    code: "03/SS/LSPUGM/05/2024",
  },
  {
    name: "Mekanik Hidrolik Alat Berat Senior",
    field: "Konstruksi",
    units: 7,
    code: "02/SS/LSPUGM/05/2024",
  },
  {
    name: "Pelaksanaan Digitalisasi Obyek Keanekaragaman Tumbuhan",
    field: "Biologi",
    units: 10,
    code: "30/SS/LSPUGM/09/2025",
  },
];
const STEPS = ["Undangan & akun", "Pengisian FR.APL-01", "Pra-asesmen", "Asesmen", "Penilaian oleh asesor", "Penentuan kelulusan"];

export function LspSchemes() {
  const [field, setField] = useState("all");
  const [q, setQ] = useState("");
  const fields = useMemo(() => Array.from(new Set(SCHEMES.map((s) => s.field))), []);
  const shown = SCHEMES.filter((s) => (field === "all" || s.field === field) && (q === "" || (s.name + s.code).toLowerCase().includes(q.toLowerCase())));
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4">
        <label className="relative">
          <span className="sr-only">Search schemes</span>
          <Search size={16} strokeWidth={1.5} className="absolute top-1/2 left-4 -translate-y-1/2 text-ink-3" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Scheme name or number"
            className="h-12 w-full rounded-sm bg-raised pr-4 pl-11 text-body text-ink ring-1 ring-line outline-none focus:ring-2 focus:ring-accent"
          />
        </label>
        <div className="flex flex-wrap gap-2">
          {["all", ...fields].map((f) => (
            <button
              key={f}
              onClick={() => setField(f)}
              className={cn(
                "h-8 rounded-full px-3 text-meta transition-colors duration-150",
                field === f ? "bg-ink text-white" : "bg-raised text-ink-2 hover:bg-sunken",
              )}
            >
              {f === "all" ? "Semua bidang" : f}
              <span className="ml-1.5 opacity-60">{f === "all" ? SCHEMES.length : SCHEMES.filter((s) => s.field === f).length}</span>
            </button>
          ))}
        </div>
      </div>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((s) => (
          <li key={s.code} className="flex flex-col rounded-md p-4 ring-1 ring-line">
            <span className="text-meta text-ink-3">{s.field}</span>
            <span className="mt-2 text-body text-ink">{s.name}</span>
            <span className="mt-auto flex justify-between pt-4 font-mono text-[11px] text-ink-3">
              <span>{s.code}</span>
              <span>{s.units} unit</span>
            </span>
          </li>
        ))}
        {shown.length === 0 && <li className="text-caption text-ink-3">No scheme matches that search</li>}
      </ul>
      <div className="border-t border-line pt-6">
        <div className="mb-4 text-caption text-ink-2">Six steps from invitation to certificate</div>
        <ol className="grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {STEPS.map((s, i) => (
            <li key={s} className="flex flex-col gap-2">
              <span className="font-mono text-meta text-accent-ink">{String(i + 1).padStart(2, "0")}</span>
              <span className="text-caption text-ink">{s}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/* Hana: function calling, step by step ---------------------------------------------------------- */

const HANA_BLUE = "#3466ff";
const HANA_PINK = "#f43f6d";
const SCRIPT = [
  {
    q: "besok kuliah apa aja?",
    tool: "get_schedule",
    args: { day: "besok", type: "kuliah" },
    result: [
      {
        title: "Pemrograman Berorientasi Objek",
        start: "07:30",
        room: "TILC 2.1",
      },
      { title: "Basis Data Lanjut", start: "13:00", room: "Lab RPL 1" },
    ],
    a: "Besok ada dua kelas: PBO jam 07.30 di TILC 2.1, lalu Basis Data Lanjut jam 13.00 di Lab RPL 1. Ingat, dosen PBO suka kuis dadakan, jadi baca materi minggu lalu ya.",
  },
  {
    q: "bulan ini jajan berapa?",
    tool: "get_spending",
    args: { period: "month" },
    result: {
      total: 1284500,
      top: [
        { merchant: "Kantin SV", amount: 312000 },
        { merchant: "GoFood", amount: 268500 },
      ],
      count: 41,
    },
    a: "Bulan ini kamu sudah keluar Rp 1.284.500 dari 41 transaksi. Paling banyak di Kantin SV (Rp 312.000), lalu GoFood (Rp 268.500).",
  },
  {
    q: "ingat ya, dosen PBO suka kuis dadakan",
    tool: "save_memory",
    args: {
      content: "Dosen PBO suka kuis dadakan",
      category: "kuliah",
      importance: 4,
    },
    result: { saved: true, id: "mem_7f3c" },
    a: "Siap, sudah kucatat. Nanti kalau kamu tanya jadwal PBO, aku ingatkan soal kuisnya.",
  },
];

export function HanaChat() {
  const [log, setLog] = useState<{ i: number; stage: number }[]>([]);
  const busy = log.length > 0 && log[log.length - 1].stage < 3;
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  function ask(i: number) {
    if (busy) return;
    setLog((l) => [...l, { i, stage: 0 }]);
    [1, 2, 3].forEach((stage, k) =>
      timers.current.push(setTimeout(() => setLog((l) => l.map((e, idx) => (idx === l.length - 1 ? { ...e, stage } : e))), 500 + k * 700)),
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-[760px] flex-col overflow-hidden rounded-lg bg-page ring-1 ring-line">
      <div className="flex h-14 items-center gap-3 border-b border-line px-5">
        <span className="grid size-8 place-items-center rounded-full text-[16px]" style={{ background: "#fde6ec" }} aria-hidden>
          🌸
        </span>
        <div className="text-caption">
          <div className="font-medium text-ink">Hana</div>
          <div className="text-meta text-ink-3">Gemini · function calling · Supabase</div>
        </div>
      </div>
      <div className="flex min-h-[320px] flex-col gap-4 p-5">
        {log.length === 0 && <div className="m-auto text-caption text-ink-3">Pick a question below</div>}
        {log.map((e, idx) => {
          const s = SCRIPT[e.i];
          return (
            <div key={idx} className="flex flex-col gap-3">
              <div className="ml-auto max-w-[80%] rounded-[20px] rounded-br-[6px] px-4 py-2.5 text-body text-white" style={{ background: HANA_BLUE }}>
                {s.q}
              </div>
              {e.stage >= 1 && (
                <div className="max-w-[92%] rounded-sm bg-wash p-3 ring-1 ring-line">
                  <div className="mb-1 font-mono text-[11px] text-ink-3">
                    function call · <span style={{ color: HANA_PINK }}>{s.tool}</span>
                  </div>
                  <Json value={s.args} />
                  {e.stage >= 2 && (
                    <>
                      <div className="mt-2 mb-1 font-mono text-[11px] text-ink-3">result from Supabase</div>
                      <Json value={s.result} />
                    </>
                  )}
                </div>
              )}
              {e.stage >= 3 && <div className="max-w-[88%] rounded-[20px] rounded-bl-[6px] bg-wash px-4 py-3 text-body text-ink ring-1 ring-line">{s.a}</div>}
            </div>
          );
        })}
      </div>
      <div className="flex flex-wrap gap-2 border-t border-line p-4">
        {SCRIPT.map((s, i) => (
          <button
            key={s.q}
            onClick={() => ask(i)}
            disabled={busy}
            className="inline-flex h-9 items-center rounded-full bg-raised px-4 text-caption text-ink-2 transition-colors duration-150 hover:bg-sunken disabled:opacity-50"
          >
            {s.q}
          </button>
        ))}
      </div>
    </div>
  );
}

/* Architecture graphs ---------------------------------------------------------------------------- */

export type GraphNode = {
  id: string;
  label: string;
  sub: string;
  x: number;
  y: number;
  owns: string;
};
export type GraphConfig = {
  width: number;
  height: number;
  nodes: GraphNode[];
  edges: [string, string, string][];
  start: string;
};

export function ArchitectureGraph({ config }: { config: GraphConfig }) {
  const [sel, setSel] = useState(config.start);
  const node = config.nodes.find((n) => n.id === sel)!;
  const c = (id: string) => {
    const n = config.nodes.find((x) => x.id === id)!;
    return { x: n.x + 80, y: n.y + 30 };
  };
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
      <div className="grid-paper overflow-hidden rounded-md bg-wash ring-1 ring-line">
        <ScaledScreen width={config.width} height={config.height} interactive>
          <svg className="absolute inset-0" width={config.width} height={config.height} aria-hidden>
            {config.edges.map(([a, b, l]) => {
              const p = c(a);
              const q = c(b);
              const on = a === sel || b === sel;
              return (
                <g key={a + b + l}>
                  <line x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke={on ? "#2547f4" : "rgba(23,23,23,0.2)"} strokeWidth={on ? 1.75 : 1} />
                  <text x={(p.x + q.x) / 2 + 6} y={(p.y + q.y) / 2 - 6} className="fill-ink-3 font-mono text-[11px]">
                    {l}
                  </text>
                </g>
              );
            })}
          </svg>
          {config.nodes.map((n) => (
            <button
              key={n.id}
              onClick={() => setSel(n.id)}
              aria-pressed={sel === n.id}
              className={cn(
                "absolute flex h-[60px] w-[160px] flex-col justify-center rounded-sm bg-page px-4 text-left shadow-hair ring-1 transition-shadow duration-150",
                sel === n.id ? "ring-2 ring-accent" : "ring-line hover:ring-line-strong",
              )}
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

export const HANA_GRAPH: GraphConfig = {
  width: 820,
  height: 320,
  start: "routes",
  nodes: [
    {
      id: "pwa",
      label: "Browser PWA",
      sub: "Next.js App Router",
      x: 20,
      y: 130,
      owns: "Chat with streaming Markdown, archive, memory, files, schedule and spending pages. Installable as a PWA; sidebar becomes a drawer and a five-icon bottom nav on phones",
    },
    {
      id: "routes",
      label: "Route handlers",
      sub: "Server only",
      x: 300,
      y: 130,
      owns: "Every Gemini call and every write goes through here, so the API key never reaches the browser. Builds the prompt from persona, memories and schedule, and runs the tools the model asks for",
    },
    {
      id: "gemini",
      label: "Gemini",
      sub: "@google/genai",
      x: 600,
      y: 20,
      owns: "Hana's persona as system instructions plus few-shot examples, with save_memory, get_schedule and get_spending declared as functions. The model name comes from an env var",
    },
    {
      id: "supabase",
      label: "Supabase",
      sub: "Postgres · Auth · Storage",
      x: 600,
      y: 130,
      owns: "Seven tables with row-level security keyed to auth.uid(), email login with sign-up turned off, and a private bucket for uploaded schedules",
    },
    {
      id: "gmail",
      label: "Gmail API",
      sub: "gmail.readonly",
      x: 600,
      y: 240,
      owns: "Reads QRIS, e-wallet and bank notification emails and turns them into transactions, never sending or deleting anything",
    },
    {
      id: "cron",
      label: "Cron",
      sub: "Every 15 minutes",
      x: 300,
      y: 240,
      owns: "Triggers the Gmail sync, guarded by CRON_SECRET, and skips messages already stored",
    },
  ],
  edges: [
    ["pwa", "routes", "fetch · stream"],
    ["routes", "gemini", "prompt · tools"],
    ["routes", "supabase", "SQL · RLS"],
    ["routes", "gmail", "OAuth"],
    ["cron", "routes", "sync"],
  ],
};

export const YAYASAN_GRAPH: GraphConfig = {
  width: 820,
  height: 320,
  start: "cms",
  nodes: [
    {
      id: "visitor",
      label: "Visitors",
      sub: "Parents, students",
      x: 20,
      y: 40,
      owns: "Five public sites from one codebase: the foundation and its TK, SD, SMP and SMA, each with a home page, articles, programs, gallery and staff",
    },
    {
      id: "cms",
      label: "Laravel",
      sub: "Blade + Tailwind + Vite",
      x: 300,
      y: 40,
      owns: "One controller set per unit (TkHomeController, SdArticleController and so on) rendering shared Blade components, with a dashboard behind login for content",
    },
    {
      id: "db",
      label: "MySQL",
      sub: "sites as the key",
      x: 300,
      y: 200,
      owns: "A sites table names the five units; contents, programs, galleries, staff and profiles all belong to a site, and admin_sites decides which sites an admin may edit",
    },
    {
      id: "admin",
      label: "Admins",
      sub: "Per-site access",
      x: 20,
      y: 200,
      owns: "Each admin is attached to one or more sites, so the SD team cannot touch the SMA pages",
    },
    {
      id: "api",
      label: "Express.js API",
      sub: "Vercel",
      x: 600,
      y: 120,
      owns: "A REST API for the Android app: news by unit, admission status and new registrations",
    },
    {
      id: "app",
      label: "Android app",
      sub: "Kotlin",
      x: 600,
      y: 240,
      owns: "Parents follow news and admissions on their phone",
    },
  ],
  edges: [
    ["visitor", "cms", "HTTP"],
    ["admin", "cms", "dashboard"],
    ["cms", "db", "Eloquent"],
    ["api", "db", "SQL"],
    ["app", "api", "JSON"],
  ],
};

/* SignForge: sign a batch on canvas -------------------------------------------------------------- */

const NAMES = ["Nadia Putri", "Dimas Arya", "Salsa Wulandari"];
const ANCHORS = ["tl", "tc", "tr", "ml", "mc", "mr", "bl", "bc", "br"] as const;

export function SignForgeDemo() {
  const pad = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const [sig, setSig] = useState<string | null>(null);
  const [anchor, setAnchor] = useState<(typeof ANCHORS)[number]>("br");
  const [opacity, setOpacity] = useState(90);
  const [size, setSize] = useState(34);
  const [applied, setApplied] = useState(false);

  const pos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return {
      x: ((e.clientX - r.left) / r.width) * e.currentTarget.width,
      y: ((e.clientY - r.top) / r.height) * e.currentTarget.height,
    };
  };
  const start = (e: React.PointerEvent<HTMLCanvasElement>) => {
    drawing.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    const ctx = e.currentTarget.getContext("2d")!;
    const p = pos(e);
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = "#1d2a8a";
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
    setApplied(false);
  };
  const move = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawing.current) return;
    const ctx = e.currentTarget.getContext("2d")!;
    const p = pos(e);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
  };
  const end = () => {
    if (!drawing.current) return;
    drawing.current = false;
    setSig(pad.current!.toDataURL("image/png"));
  };
  const clear = () => {
    const c = pad.current!;
    c.getContext("2d")!.clearRect(0, 0, c.width, c.height);
    setSig(null);
    setApplied(false);
  };

  const place = (a: string) => {
    const v = a[0] === "t" ? "top-[14%]" : a[0] === "m" ? "top-1/2 -translate-y-1/2" : "bottom-[12%]";
    const h = a[1] === "l" ? "left-[10%]" : a[1] === "c" ? "left-1/2 -translate-x-1/2" : "right-[10%]";
    return `${v} ${h}`;
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[320px_minmax(0,1fr)]">
      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <span className="text-caption text-ink-2">1. Draw a signature</span>
          <canvas
            ref={pad}
            width={640}
            height={260}
            onPointerDown={start}
            onPointerMove={move}
            onPointerUp={end}
            onPointerLeave={end}
            className="aspect-[64/26] w-full cursor-crosshair touch-none rounded-sm bg-[repeating-linear-gradient(0deg,transparent,transparent_31px,rgba(23,23,23,0.06)_32px)] ring-1 ring-line"
            aria-label="Signature pad"
          />
          <button onClick={clear} className="self-start text-caption text-ink-3 transition-colors duration-150 hover:text-ink">
            Clear
          </button>
        </div>
        <div className="flex flex-col gap-2">
          <span className="text-caption text-ink-2">2. Place it</span>
          <div className="grid w-28 grid-cols-3 gap-1" role="radiogroup" aria-label="Position">
            {ANCHORS.map((a) => (
              <button
                key={a}
                role="radio"
                aria-checked={anchor === a}
                aria-label={a}
                onClick={() => setAnchor(a)}
                className={cn(
                  "aspect-square rounded-[4px] ring-1 transition-colors duration-150",
                  anchor === a ? "bg-ink ring-ink" : "bg-raised ring-line hover:bg-sunken",
                )}
              />
            ))}
          </div>
        </div>
        <RangeSlider label="Size, %" value={size} onChange={setSize} min={18} max={50} size="sm" color="#2547f4" />
        <RangeSlider label="Opacity, %" value={opacity} onChange={setOpacity} min={30} max={100} size="sm" color="#2547f4" />
        <GlassButton material="tinted" size="lg" className="bg-ink text-white" disabled={!sig} onClick={() => setApplied(true)}>
          {applied ? `Signed ${NAMES.length} files` : "Apply to all"}
        </GlassButton>
      </div>
      <div className="grid content-start gap-4 sm:grid-cols-2">
        {NAMES.map((n, i) => (
          <div key={n} className={cn("overflow-hidden rounded-sm shadow-hair ring-1 ring-[#e7dfcc]", i === 0 && "sm:col-span-2")}>
            <ScaledScreen width={700} height={495}>
              <div className="relative h-full w-full bg-[#fbf8f1]">
                <div className="absolute inset-[28px] rounded-[2px] ring-1 ring-[#c9b98f]" />
                <div className="absolute inset-x-0 top-[96px] text-center font-mono text-[15px] tracking-[0.3em] text-[#8a7a52]">SERTIFIKAT</div>
                <div className="absolute inset-x-0 top-[170px] text-center text-[40px] font-medium tracking-[-0.01em] text-[#2a2418]">{n}</div>
                <div className="absolute inset-x-0 top-[236px] text-center text-[15px] text-[#7b6d4c]">
                  Peserta Workshop Laravel · Desember 2026 · {i + 1}/3
                </div>
                {applied && sig && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={sig} alt="" className={cn("absolute h-auto", place(anchor))} style={{ width: `${size}%`, opacity: opacity / 100 }} />
                )}
              </div>
            </ScaledScreen>
          </div>
        ))}
      </div>
    </div>
  );
}

export function NamedGraph({ name }: { name: "hana" | "yayasan" }) {
  return <ArchitectureGraph config={name === "hana" ? HANA_GRAPH : YAYASAN_GRAPH} />;
}
