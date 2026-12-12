"use client";

import { useMemo, useState } from "react";
import { GlassButton, GlassTabs } from "@/components/liquid-glass";
import { Metric } from "@/components/ml/classifier";
import { cn } from "@/lib/cn";

// Sample data in the shape of the real system. Prices in rupiah.
const BRANCHES = [
  { value: "wonosari", label: "Wonosari" },
  { value: "krumpul", label: "Krumpul" },
  { value: "playen", label: "Playen" },
];

const PRODUCTS = [
  { id: 1, name: "Chiffon pandan", price: 75000, recipe: { Tepung: 0.25, Telur: 6, Pandan: 0.05 } },
  { id: 2, name: "Chiffon keju", price: 85000, recipe: { Tepung: 0.25, Telur: 6, Keju: 0.15 } },
  { id: 3, name: "Chiffon cokelat", price: 80000, recipe: { Tepung: 0.22, Telur: 6, Cokelat: 0.12 } },
];

const MIN: Record<string, number> = { Tepung: 5, Telur: 60, Pandan: 0.5, Keju: 1.5, Cokelat: 1.2 };
const UNIT: Record<string, string> = { Tepung: "kg", Telur: "btr", Pandan: "kg", Keju: "kg", Cokelat: "kg" };

const START: Record<string, { revenue: number[]; stock: Record<string, number> }> = {
  wonosari: { revenue: [1.62, 1.48, 1.71, 1.55, 1.8, 1.92, 1.68, 1.74, 1.88, 1.6, 1.77, 1.95, 1.83, 0.42], stock: { Tepung: 6.1, Telur: 84, Pandan: 0.7, Keju: 1.9, Cokelat: 2.4 } },
  krumpul: { revenue: [1.1, 1.22, 1.05, 1.18, 1.3, 1.41, 1.12, 1.2, 1.34, 1.15, 1.28, 1.36, 1.24, 0.3], stock: { Tepung: 9.4, Telur: 120, Pandan: 1.1, Keju: 1.4, Cokelat: 1.6 } },
  playen: { revenue: [0.7, 0.76, 0.81, 0.69, 0.88, 0.94, 0.72, 0.8, 0.9, 0.74, 0.85, 0.92, 0.83, 0.21], stock: { Tepung: 4.6, Telur: 72, Pandan: 0.9, Keju: 2.2, Cokelat: 1.1 } },
};

const rp = (n: number) => "Rp " + Math.round(n).toLocaleString("id-ID");

export function BakeryDashboard() {
  const [branch, setBranch] = useState("wonosari");
  const [data, setData] = useState(START);
  const [ledger, setLedger] = useState<{ t: string; text: string }[]>([]);
  const [flash, setFlash] = useState<string[]>([]);
  const d = data[branch];

  function sell(p: (typeof PRODUCTS)[number]) {
    setData((all) => {
      const cur = all[branch];
      const revenue = [...cur.revenue];
      revenue[revenue.length - 1] += p.price / 1e6;
      const stock = { ...cur.stock };
      for (const [k, v] of Object.entries(p.recipe)) stock[k] = Math.max(0, +(stock[k] - v).toFixed(2));
      return { ...all, [branch]: { revenue, stock } };
    });
    setFlash(Object.keys(p.recipe));
    const now = new Date();
    setLedger((l) =>
      [
        { t: now.toTimeString().slice(0, 8), text: `sale +${rp(p.price)} · ${p.name}` },
        ...Object.entries(p.recipe).map(([k, v]) => ({ t: now.toTimeString().slice(0, 8), text: `stock ${k} −${v} ${UNIT[k]}` })),
        ...l,
      ].slice(0, 8),
    );
  }

  const today = d.revenue[d.revenue.length - 1];
  const week = d.revenue.slice(-7).reduce((a, b) => a + b, 0);
  const low = Object.entries(d.stock).filter(([k, v]) => v < MIN[k]);
  const max = useMemo(() => Math.max(2, ...d.revenue), [d.revenue]);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <GlassTabs aria-label="Branch" value={branch} onValueChange={(v) => v && setBranch(v)} options={BRANCHES} />
        <div className="flex flex-wrap gap-2">
          {PRODUCTS.map((p) => (
            <GlassButton key={p.id} material="tinted" size="md" className="bg-raised text-ink" onClick={() => sell(p)}>
              Sell {p.name.replace("Chiffon ", "")}
            </GlassButton>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6 border-y border-line py-5 md:grid-cols-4">
        <Metric label="Revenue today" value={rp(today * 1e6)} />
        <Metric label="Last 7 days" value={rp(week * 1e6)} />
        <Metric label="Cakes sold today" value={String(Math.round((today * 1e6) / 80000))} />
        <Metric label="Low on stock" value={low.length ? `${low.length} items` : "None"} />
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div>
          <div className="mb-3 text-caption text-ink-2">Daily revenue, last 14 days · today highlighted</div>
          <div className="flex h-[200px] items-end gap-2">
            {d.revenue.map((v, i) => (
              <div key={i} className="flex flex-1 flex-col items-center gap-2">
                <div
                  className={cn("w-full rounded-t-[4px] transition-[height] duration-[420ms] ease-out", i === d.revenue.length - 1 ? "bg-accent" : "bg-sunken")}
                  style={{ height: `${(v / max) * 170}px` }}
                />
                <span className="font-mono text-[10px] text-ink-3">{i === d.revenue.length - 1 ? "today" : 14 - i}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-1">
          <div>
            <div className="mb-2 text-caption text-ink-2">Ingredients</div>
            {Object.entries(d.stock).map(([k, v]) => (
              <div key={k} className={cn("flex h-8 items-center gap-3 text-caption transition-colors duration-300", flash.includes(k) && "text-accent-ink")}>
                <span className="w-20">{k}</span>
                <span className="relative h-1 flex-1 rounded-full bg-raised">
                  <span className={cn("absolute inset-y-0 left-0 rounded-full transition-[width] duration-300", v < MIN[k] ? "bg-negative" : "bg-ink/30")} style={{ width: `${Math.min(100, (v / (MIN[k] * 2.2)) * 100)}%` }} />
                </span>
                <span className="w-16 text-right font-mono text-meta tabular">
                  {v} {UNIT[k]}
                </span>
              </div>
            ))}
          </div>
          <div>
            <div className="mb-2 text-caption text-ink-2">Ledger</div>
            <ol className="font-mono text-[11px] leading-5 text-ink-2">
              {ledger.length ? ledger.map((l, i) => <li key={i}>{l.t} {l.text}</li>) : <li className="text-ink-3">Record a sale to write the ledger</li>}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
