"use client";

import { useEffect, useMemo, useState } from "react";
import { Check, Circle, Loader } from "lucide-react";
import { GlassActionButton, GlassTabs } from "@/components/liquid-glass";
import { ScaledScreen } from "@/components/ui/frame";
import { Json } from "@/components/ui/json";
import { Metric } from "@/components/ml/classifier";
import { LAND, MAP } from "@/lib/geo/indonesia";
import SNAPSHOT from "@/lib/geo/bmkg-snapshot.json";
import { cn } from "@/lib/cn";

/*
 * Info Gempa Indonesia, live. The browser asks BMKG for the 15 latest M5+ quakes and the 15
 * latest felt quakes (the same open feed main.py reads), and falls back to a snapshot.
 * Colours come from the project's own post template: teal sea, grey land, red epicentre.
 */

type Quake = {
  t: string;
  lat: number;
  lon: number;
  mag: number;
  depth: number;
  region: string;
  tsunami: string;
  felt: string;
  feed: "M5+" | "felt";
};

const SEA = "#25656a";
const LANDC = "#d3d3d3";
const RED = "#e11d2a";

const toQuake = (r: (string | number)[]): Quake => ({
  t: r[0] as string,
  lat: r[1] as number,
  lon: r[2] as number,
  mag: r[3] as number,
  depth: r[4] as number,
  region: r[5] as string,
  tsunami: r[6] as string,
  felt: r[7] as string,
  feed: r[8] as Quake["feed"],
});

async function fetchBmkg(): Promise<Quake[]> {
  const feeds = ["gempaterkini", "gempadirasakan"] as const;
  const out: Quake[] = [];
  for (const f of feeds) {
    const res = await fetch(`https://data.bmkg.go.id/DataMKG/TEWS/${f}.json`, {
      cache: "no-store",
    });
    const d = await res.json();
    for (const g of d.Infogempa.gempa) {
      const [lat, lon] = String(g.Coordinates).split(",").map(Number);
      out.push({
        t: g.DateTime,
        lat,
        lon,
        mag: Number(g.Magnitude),
        depth: parseInt(g.Kedalaman),
        region: g.Wilayah,
        tsunami: g.Potensi ?? "",
        felt: g.Dirasakan ?? "",
        feed: f === "gempaterkini" ? "M5+" : "felt",
      });
    }
  }
  return out;
}

// WIB is UTC+7; computed by hand so server and browser print the same string
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
function wib(iso: string) {
  const d = new Date(new Date(iso).getTime() + 7 * 3600_000);
  const p = (n: number) => String(n).padStart(2, "0");
  return {
    date: `${p(d.getUTCDate())} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`,
    time: `${p(d.getUTCHours())}:${p(d.getUTCMinutes())}:${p(d.getUTCSeconds())} WIB`,
  };
}

const X = (lon: number) => Math.round(((lon - MAP.lonMin) / (MAP.lonMax - MAP.lonMin)) * MAP.width * 10) / 10;
const Y = (lat: number) => Math.round(((MAP.latMax - lat) / (MAP.latMax - MAP.latMin)) * MAP.height * 10) / 10;
const latText = (lat: number) => `${Math.abs(lat).toFixed(2)} ${lat < 0 ? "LS" : "LU"}`;
const lonText = (lon: number) => `${lon.toFixed(2)} BT`;
// "89 km TimurLaut BANGKALAN-JATIM" → "Bangkalan"; "… 39 km utara Dompu" → "Dompu"
const place = (region: string) => {
  const w = region.trim().split(" ").pop()!.split("-")[0];
  return w.charAt(0) + w.slice(1).toLowerCase();
};

function useQuakes() {
  const snap = useMemo(() => (SNAPSHOT as (string | number)[][]).map(toQuake), []);
  const [data, setData] = useState<{ quakes: Quake[]; live: boolean }>({
    quakes: snap,
    live: false,
  });
  useEffect(() => {
    let on = true;
    fetchBmkg()
      .then((q) => on && q.length && setData({ quakes: q, live: true }))
      .catch(() => {});
    return () => {
      on = false;
    };
  }, []);
  return data;
}

function QuakeMap({ quakes, sel, onSelect, rings = true }: { quakes: Quake[]; sel?: Quake; onSelect?: (q: Quake) => void; rings?: boolean }) {
  return (
    <svg viewBox={`0 0 ${MAP.width} ${MAP.height}`} className="block h-auto w-full" role="img" aria-label={`Map of ${quakes.length} earthquakes in Indonesia`}>
      <rect width={MAP.width} height={MAP.height} fill={SEA} />
      <path d={LAND} fill={LANDC} stroke="#1b1b1b" strokeWidth="0.6" />
      {rings &&
        sel &&
        Array.from({ length: 6 }, (_, i) => (
          <circle
            key={i}
            cx={X(sel.lon)}
            cy={Y(sel.lat)}
            r={(i + 1) * 10}
            fill="none"
            stroke={RED}
            strokeDasharray="5 4"
            strokeWidth="1.6"
            opacity={1 - i * 0.12}
          />
        ))}
      {quakes.map((q, i) => {
        const active = sel && q.t === sel.t && q.lat === sel.lat;
        return (
          <circle
            key={`${q.t}${i}`}
            cx={X(q.lon)}
            cy={Y(q.lat)}
            r={Math.max(2.5, (q.mag - 2) * 2.2)}
            fill={q.depth > 300 ? "#1b1b1b" : RED}
            fillOpacity={active ? 1 : 0.75}
            stroke="#fff"
            strokeWidth={active ? 2 : 0.8}
            className={onSelect ? "cursor-pointer" : undefined}
            onClick={() => onSelect?.(q)}
          />
        );
      })}
    </svg>
  );
}

/** The @infogempaid post, rebuilt in HTML after main.py's Pillow template (1080 × 1080). */
function Post({ q }: { q: Quake }) {
  const w = wib(q.t);
  return (
    <ScaledScreen width={1080} height={1080}>
      <div className="relative h-full w-full font-sans text-black" style={{ background: "#efebe2" }}>
        <div className="pt-10 text-center text-[64px] leading-none font-black tracking-[-0.02em]">GEMPA TERKINI</div>
        <div className="absolute top-[130px] left-[50px] h-[575px] w-[975px] overflow-hidden ring-1 ring-black" style={{ background: SEA }}>
          <div className="absolute top-1/2 left-1/2 w-[1100px] -translate-x-1/2 -translate-y-1/2">
            <QuakeMap quakes={[q]} sel={q} />
          </div>
        </div>
        <div className="absolute top-[730px] left-[70px] grid w-[680px] grid-cols-[200px_1fr] gap-x-6 gap-y-6 text-[22px] leading-[26px]">
          <div>
            <div className="text-[34px] leading-[44px] font-bold">Tanggal:</div>
            {w.date}
          </div>
          <div>
            <div className="text-[34px] leading-[44px] font-bold">Wilayah:</div>
            {q.region}
          </div>
          <div>
            <div className="text-[34px] leading-[44px] font-bold">Waktu:</div>
            {w.time}
          </div>
          <div>
            <div className="text-[34px] leading-[44px] font-bold">Kedalaman:</div>
            {q.depth} km
          </div>
          <div>
            <div className="text-[34px] leading-[44px] font-bold">Koordinat:</div>
            {q.lat.toFixed(2)},{q.lon.toFixed(2)}
          </div>
          <div className="grid grid-cols-2">
            <div>
              <div className="text-[34px] leading-[44px] font-bold">Bujur:</div>
              {lonText(q.lon)}
            </div>
            <div>
              <div className="text-[34px] leading-[44px] font-bold">Lintang:</div>
              {latText(q.lat)}
            </div>
          </div>
        </div>
        <div className="absolute top-[730px] left-[760px] w-[290px]">
          <div className="text-[34px] leading-[44px] font-bold">Magnitude</div>
          <div className="text-[180px] leading-[180px] font-bold tracking-[-0.04em]">{q.mag.toFixed(1)}</div>
          <div className="mt-2 text-[22px] leading-[26px] font-bold" style={{ color: RED }}>
            {q.tsunami || "Gempa ini dirasakan untuk diteruskan pada masyarakat"}
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-0 flex h-[56px] items-center justify-between px-[50px] text-[20px] text-white" style={{ background: SEA }}>
          <span>“Guncangan berlalu, harapan dan keberanian tetap menyala.”</span>
          <span>@infogempaid</span>
        </div>
      </div>
    </ScaledScreen>
  );
}

export function GempaLive() {
  const { quakes, live } = useQuakes();
  const [minMag, setMinMag] = useState("0");
  const [selT, setSelT] = useState<string | null>(null);
  const shown = quakes.filter((q) => q.mag >= Number(minMag));
  const sel = shown.find((q) => q.t === selT) ?? shown[0] ?? quakes[0];

  const stats = useMemo(() => {
    const uniq = Array.from(new Map(quakes.map((q) => [`${q.t}${q.lat}`, q])).values());
    const shallow = uniq.filter((q) => q.depth < 70).length;
    const mid = uniq.filter((q) => q.depth >= 70 && q.depth <= 300).length;
    const deep = uniq.filter((q) => q.depth > 300).length;
    const regions = new Map<string, number>();
    for (const q of uniq) {
      const m = q.region.match(/-([A-Z]+)$/) ?? q.region.match(/(Lombok|Aceh|Tanggamus|Pacitan|Kendari|Gorontalo|Manggarai|Dompu|Biak)/i);
      const r = m ? m[1].toUpperCase() : "OTHER";
      regions.set(r, (regions.get(r) ?? 0) + 1);
    }
    const top = Array.from(regions.entries())
      .filter(([r]) => r !== "OTHER")
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4);
    const deepest = uniq.reduce((a, b) => (b.depth > a.depth ? b : a), uniq[0]);
    return {
      n: uniq.length,
      mean: uniq.reduce((s, q) => s + q.mag, 0) / uniq.length,
      shallow,
      mid,
      deep,
      top,
      deepest,
    };
  }, [quakes]);

  return (
    <div className="flex flex-col gap-8">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <div className="flex flex-col gap-4">
          <div className="overflow-hidden rounded-md ring-1 ring-line">
            <QuakeMap quakes={shown} sel={sel} onSelect={(q) => setSelT(q.t)} />
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-meta text-ink-3">
            <span className="flex items-center gap-2">
              <span className={cn("size-2 rounded-full", live ? "bg-positive" : "bg-ink-3")} />
              {live ? "Live from data.bmkg.go.id" : "Snapshot from 12 Dec 2026"}
            </span>
            <span className="flex items-center gap-2">
              <span className="size-2.5 rounded-full" style={{ background: RED }} /> Shallower than 300 km
            </span>
            <span className="flex items-center gap-2">
              <span className="size-2.5 rounded-full bg-[#1b1b1b]" /> Deeper than 300 km
            </span>
            <span>Size is magnitude · press a dot</span>
          </div>
          <div className="self-start">
            <GlassTabs
              aria-label="Minimum magnitude"
              value={minMag}
              onValueChange={(v) => v && setMinMag(v)}
              options={[
                { value: "0", label: "All" },
                { value: "3", label: "M3+" },
                { value: "4", label: "M4+" },
                { value: "5", label: "M5+" },
              ]}
            />
          </div>
        </div>
        <div className="mx-auto w-full max-w-[420px]">
          {sel && <Post q={sel} />}
          <p className="mt-2 text-center text-meta text-ink-3">The post main.py would publish for this quake</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 border-t border-line pt-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div>
          <div className="mb-4 text-caption text-ink-2">Analysis of the {stats.n} quakes in the feed</div>
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            <Metric label="Quakes" value={String(stats.n)} />
            <Metric label="Mean magnitude" value={stats.mean.toFixed(2)} />
            <Metric label="Shallow, < 70 km" value={String(stats.shallow)} />
            <Metric label="Deep, > 300 km" value={String(stats.deep)} />
          </div>
          <div className="mt-6 flex h-3 overflow-hidden rounded-full">
            <span style={{ flexGrow: stats.shallow, background: RED }} />
            <span style={{ flexGrow: stats.mid, background: "#a1a1a6" }} />
            <span style={{ flexGrow: stats.deep, background: "#1b1b1b" }} />
          </div>
          <div className="mt-2 flex justify-between font-mono text-[11px] text-ink-3">
            <span>shallow {stats.shallow}</span>
            <span>intermediate {stats.mid}</span>
            <span>deep {stats.deep}</span>
          </div>
          <p className="mt-5 text-caption text-ink-2">
            Most quakes are shallow, along the Sunda arc south of Java and Nusa Tenggara and around North Sulawesi. The deep ones, like the{" "}
            {stats.deepest.depth} km event near {place(stats.deepest.region)}, happen inside the slab that sinks
            beneath the Java and Celebes seas.
          </p>
        </div>
        <div>
          <div className="mb-4 text-caption text-ink-2">Depth against magnitude</div>
          <svg viewBox="0 0 400 200" className="w-full" role="img" aria-label="Scatter of depth against magnitude">
            {[0, 200, 400, 600].map((d) => (
              <g key={d}>
                <line x1="40" x2="390" y1={10 + (d / 600) * 170} y2={10 + (d / 600) * 170} stroke="rgba(23,23,23,0.06)" />
                <text x="34" y={14 + (d / 600) * 170} textAnchor="end" className="fill-ink-3 font-mono text-[9px]">
                  {d}
                </text>
              </g>
            ))}
            {[3, 4, 5].map((m) => (
              <text key={m} x={40 + ((m - 2.5) / 3.5) * 350} y="196" textAnchor="middle" className="fill-ink-3 font-mono text-[9px]">
                M{m}
              </text>
            ))}
            {quakes.map((q, i) => (
              <circle
                key={i}
                cx={Math.round(40 + ((q.mag - 2.5) / 3.5) * 350)}
                cy={Math.round(10 + (Math.min(q.depth, 600) / 600) * 170)}
                r="3.5"
                fill={q.depth > 300 ? "#1b1b1b" : RED}
                fillOpacity="0.8"
              />
            ))}
          </svg>
          {stats.top.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-meta text-ink-3">
              Most active:
              {stats.top.map(([r, n]) => (
                <span key={r} className="text-ink-2">
                  {r} {n}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* The pipeline, step by step ------------------------------------------------------------------- */

const STEPS = [
  { key: "fetch", label: "Fetch autogempa.json", tool: "requests" },
  {
    key: "frame",
    label: "Normalise to a DataFrame",
    tool: "pandas.json_normalize",
  },
  {
    key: "dedupe",
    label: "Compare with the sheet's latest DateTime",
    tool: "gspread",
  },
  { key: "append", label: "Append the new row", tool: "sheet.append_rows" },
  { key: "map", label: "Plot the epicentre", tool: "cartopy + matplotlib" },
  { key: "post", label: "Compose the post", tool: "Pillow" },
  { key: "upload", label: "Upload to Instagram", tool: "instagrapi" },
];

export function GempaPipeline() {
  const { quakes, live } = useQuakes();
  const latest = quakes.find((q) => q.feed === "M5+") ?? quakes[0];
  const [state, setState] = useState<Record<string, "idle" | "run" | "ok">>(Object.fromEntries(STEPS.map((s) => [s.key, "idle"])));
  const [view, setView] = useState<"json" | "row" | "post">("json");
  const w = wib(latest.t);

  async function run() {
    setState(Object.fromEntries(STEPS.map((s) => [s.key, "idle"])));
    for (const s of STEPS) {
      setState((x) => ({ ...x, [s.key]: "run" }));
      await new Promise((r) => setTimeout(r, s.key === "map" || s.key === "upload" ? 700 : 420));
      setState((x) => ({ ...x, [s.key]: "ok" }));
      if (s.key === "frame") setView("row");
      if (s.key === "post") setView("post");
    }
  }

  const raw = {
    Infogempa: {
      gempa: {
        Tanggal: w.date,
        Jam: w.time,
        DateTime: latest.t,
        Coordinates: `${latest.lat.toFixed(2)},${latest.lon.toFixed(2)}`,
        Lintang: latText(latest.lat),
        Bujur: lonText(latest.lon),
        Magnitude: latest.mag.toFixed(1),
        Kedalaman: `${latest.depth} km`,
        Wilayah: latest.region,
        Potensi: latest.tsunami,
      },
    },
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">
      <div className="flex flex-col gap-4">
        <GlassActionButton
          material="tinted"
          size="lg"
          className="bg-accent text-white"
          pendingLabel="Running"
          successLabel="Posted"
          resetAfter={2400}
          onAction={run}
        >
          Run main.py
        </GlassActionButton>
        <ol className="flex flex-col">
          {STEPS.map((s, i) => (
            <li key={s.key} className="flex items-start gap-3 border-t border-line py-2.5 first:border-t-0">
              <span className="mt-0.5 grid size-5 shrink-0 place-items-center">
                {state[s.key] === "ok" ? (
                  <Check size={16} strokeWidth={2} className="text-positive" />
                ) : state[s.key] === "run" ? (
                  <Loader size={16} strokeWidth={1.5} className="animate-spin text-accent" />
                ) : (
                  <Circle size={12} strokeWidth={1.5} className="text-ink-3" />
                )}
              </span>
              <span>
                <span className={cn("block text-caption", state[s.key] === "idle" ? "text-ink-3" : "text-ink")}>
                  {i + 1}. {s.label}
                </span>
                <span className="font-mono text-[11px] text-ink-3">{s.tool}</span>
              </span>
            </li>
          ))}
        </ol>
        <span className="text-meta text-ink-3">{live ? "Using the latest quake from BMKG right now" : "Using the snapshot"}</span>
      </div>
      <div className="min-w-0">
        <div className="mb-3 flex gap-2">
          {(["json", "row", "post"] as const).map((v) => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={cn(
                "h-8 rounded-xs px-3 text-meta transition-colors duration-150",
                view === v ? "bg-ink text-white" : "bg-raised text-ink-2 hover:bg-sunken",
              )}
            >
              {v === "json" ? "BMKG JSON" : v === "row" ? "DataFrame row" : "Post"}
            </button>
          ))}
        </div>
        {view === "json" && (
          <div className="max-h-[420px] overflow-auto rounded-sm bg-wash p-4 ring-1 ring-line">
            <Json value={raw} />
          </div>
        )}
        {view === "row" && (
          <div className="overflow-x-auto rounded-sm ring-1 ring-line">
            <table className="w-full text-left font-mono text-[12px]">
              <thead className="bg-wash text-ink-3">
                <tr>
                  {["Tanggal", "Jam", "Lintang", "Bujur", "Magnitude", "Kedalaman", "Wilayah"].map((h) => (
                    <th key={h} className="h-8 px-3 font-normal whitespace-nowrap">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="text-ink-2">
                <tr className="border-t border-line">
                  {[w.date, w.time, latText(latest.lat), lonText(latest.lon), latest.mag.toFixed(1), `${latest.depth} km`, latest.region].map((v, i) => (
                    <td key={i} className="h-9 px-3 whitespace-nowrap">
                      {v}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}
        {view === "post" && (
          <div className="mx-auto max-w-[420px]">
            <Post q={latest} />
          </div>
        )}
      </div>
    </div>
  );
}
