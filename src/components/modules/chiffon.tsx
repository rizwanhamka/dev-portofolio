"use client";

import { useMemo, useState } from "react";
import { Plus, Printer, Trash2 } from "lucide-react";
import { GlassTabs } from "@/components/liquid-glass";
import { cn } from "@/lib/cn";

/*
 * The branch side of the Chiffon frontend (fe-tokoroti): record product and expense history
 * the way its forms do (type pesanan/retail, shift pagi/siang, discount in % or Rp), then build
 * the Laba Rugi report the branch prints at month end. Field names follow the API it calls.
 * Products, prices and amounts are sample data.
 */

const ORANGE = "#ff8a00";
const PRODUCTS = [
  { id: 1, name: "Chiffon Pandan", price: 65000 },
  { id: 2, name: "Chiffon Cokelat", price: 70000 },
  { id: 3, name: "Chiffon Keju", price: 75000 },
  { id: 4, name: "Bolu Gulung", price: 45000 },
  { id: 5, name: "Roti Sobek", price: 28000 },
];
const EXPENSES = ["Tepung terigu", "Telur", "Gas LPG", "Kemasan", "Listrik"];

type Sale = { id: number; product: number; type: "pesanan" | "retail"; shift: "pagi" | "siang"; qty: number; discPct: number; discRp: number };
type Expense = { id: number; name: string; shift: "pagi" | "siang"; nominal: number };

const START_SALES: Sale[] = [
  { id: 1, product: 1, type: "retail", shift: "pagi", qty: 9, discPct: 0, discRp: 0 },
  { id: 2, product: 2, type: "pesanan", shift: "pagi", qty: 12, discPct: 10, discRp: 0 },
  { id: 3, product: 3, type: "retail", shift: "siang", qty: 6, discPct: 0, discRp: 5000 },
  { id: 4, product: 5, type: "retail", shift: "siang", qty: 18, discPct: 0, discRp: 0 },
];
const START_EXP: Expense[] = [
  { id: 1, name: "Tepung terigu", shift: "pagi", nominal: 240000 },
  { id: 2, name: "Telur", shift: "pagi", nominal: 186000 },
  { id: 3, name: "Gas LPG", shift: "siang", nominal: 66000 },
];

const rp = (n: number) => "Rp " + Math.round(n).toLocaleString("id-ID");
const lineTotal = (s: Sale) => {
  const p = PRODUCTS.find((x) => x.id === s.product)!.price;
  return Math.max(0, p * s.qty * (1 - s.discPct / 100) - s.discRp);
};

const field = "h-10 w-full rounded-xs bg-page px-3 text-caption text-ink ring-1 ring-line outline-none focus:ring-2 focus:ring-[#ff8a00]";

export function ChiffonBranch() {
  const [tab, setTab] = useState("produk");
  const [sales, setSales] = useState(START_SALES);
  const [exps, setExps] = useState(START_EXP);
  const [form, setForm] = useState<Omit<Sale, "id">>({ product: 1, type: "retail", shift: "pagi", qty: 1, discPct: 0, discRp: 0 });
  const [eForm, setEForm] = useState<Omit<Expense, "id">>({ name: EXPENSES[0], shift: "pagi", nominal: 50000 });
  const [fresh, setFresh] = useState<number | null>(null);

  const report = useMemo(() => {
    const byProduct = PRODUCTS.map((p) => ({ name: p.name, income: sales.filter((s) => s.product === p.id).reduce((a, s) => a + lineTotal(s), 0) })).filter((r) => r.income > 0);
    const income = byProduct.reduce((a, r) => a + r.income, 0);
    const expense = exps.reduce((a, e) => a + e.nominal, 0);
    return { byProduct, income, expense, net: income - expense, sold: sales.reduce((a, s) => a + s.qty, 0) };
  }, [sales, exps]);

  const add = () => {
    const id = Date.now();
    setSales((s) => [{ id, ...form }, ...s]);
    setFresh(id);
  };
  const addExp = () => {
    const id = Date.now();
    setExps((s) => [{ id, ...eForm }, ...s]);
    setFresh(id);
  };

  return (
    <div className="overflow-hidden rounded-lg ring-1 ring-line">
      {/* The app's own hero card, in its orange */}
      <div className="flex flex-wrap items-center justify-between gap-6 px-6 py-6 text-white" style={{ background: `linear-gradient(135deg, #ff9800, #ff6f00)` }}>
        <div>
          <span className="rounded-full bg-white/15 px-3 py-1 text-meta">Branch Management System</span>
          <div className="mt-3 text-title font-medium">Cabang Wonosari</div>
        </div>
        <div className="flex flex-wrap gap-x-8 gap-y-3 text-center">
          <div>
            <div className="text-title font-medium tabular">{report.sold}</div>
            <div className="text-meta opacity-80">Sold</div>
          </div>
          <div>
            <div className="text-title font-medium tabular">{rp(report.income)}</div>
            <div className="text-meta opacity-80">Pendapatan</div>
          </div>
          <div>
            <div className="text-title font-medium tabular">{rp(report.expense)}</div>
            <div className="text-meta opacity-80">Pengeluaran</div>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-6 bg-wash p-4 sm:p-6">
        <div className="max-w-full self-start overflow-x-auto">
          <GlassTabs
            aria-label="Branch page"
            value={tab}
            onValueChange={(v) => v && setTab(v)}
            options={[
              { value: "produk", label: "Produk" },
              { value: "pengeluaran", label: "Pengeluaran" },
              { value: "labarugi", label: "Laba rugi" },
            ]}
          />
        </div>

        {tab === "produk" && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
            <div className="flex flex-col gap-3 rounded-md bg-page p-4 ring-1 ring-line">
              <Lbl t="Produk">
                <select className={field} value={form.product} onChange={(e) => setForm({ ...form, product: Number(e.target.value) })}>
                  {PRODUCTS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} · {rp(p.price)}
                    </option>
                  ))}
                </select>
              </Lbl>
              <div className="grid grid-cols-2 gap-3">
                <Lbl t="Jenis">
                  <select className={field} value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as Sale["type"] })}>
                    <option value="retail">Retail</option>
                    <option value="pesanan">Pesanan</option>
                  </select>
                </Lbl>
                <Lbl t="Shift">
                  <select className={field} value={form.shift} onChange={(e) => setForm({ ...form, shift: e.target.value as Sale["shift"] })}>
                    <option value="pagi">Pagi</option>
                    <option value="siang">Siang</option>
                  </select>
                </Lbl>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <Lbl t="Qty">
                  <input type="number" min={1} className={field} value={form.qty} onChange={(e) => setForm({ ...form, qty: Math.max(1, Number(e.target.value) || 1) })} />
                </Lbl>
                <Lbl t="Disc %">
                  <input type="number" min={0} max={100} className={field} value={form.discPct} onChange={(e) => setForm({ ...form, discPct: Math.min(100, Math.max(0, Number(e.target.value) || 0)) })} />
                </Lbl>
                <Lbl t="Disc Rp">
                  <input type="number" min={0} step={1000} className={field} value={form.discRp} onChange={(e) => setForm({ ...form, discRp: Math.max(0, Number(e.target.value) || 0) })} />
                </Lbl>
              </div>
              <div className="flex items-center justify-between border-t border-line pt-3 text-caption">
                <span className="text-ink-3">Harga total</span>
                <span className="font-medium text-ink tabular">{rp(lineTotal({ id: 0, ...form }))}</span>
              </div>
              <button onClick={add} className="inline-flex h-10 items-center justify-center gap-2 rounded-xs text-caption font-medium text-white transition-opacity duration-150 hover:opacity-90" style={{ background: ORANGE }}>
                <Plus size={16} strokeWidth={2} /> Tambah histori
              </button>
            </div>
            <Table
              head={["Produk", "Jenis", "Shift", "Qty", "Diskon", "Harga total", ""]}
              rows={sales.map((s) => ({
                id: s.id,
                cells: [
                  PRODUCTS.find((p) => p.id === s.product)!.name,
                  s.type === "retail" ? "Retail" : "Pesanan",
                  s.shift === "pagi" ? "Pagi" : "Siang",
                  String(s.qty),
                  s.discPct ? `${s.discPct}%` : s.discRp ? rp(s.discRp) : "–",
                  rp(lineTotal(s)),
                ],
              }))}
              fresh={fresh}
              onDelete={(id) => setSales((x) => x.filter((s) => s.id !== id))}
            />
          </div>
        )}

        {tab === "pengeluaran" && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
            <div className="flex flex-col gap-3 rounded-md bg-page p-4 ring-1 ring-line">
              <Lbl t="Pengeluaran">
                <select className={field} value={eForm.name} onChange={(e) => setEForm({ ...eForm, name: e.target.value })}>
                  {EXPENSES.map((x) => (
                    <option key={x}>{x}</option>
                  ))}
                </select>
              </Lbl>
              <div className="grid grid-cols-2 gap-3">
                <Lbl t="Shift">
                  <select className={field} value={eForm.shift} onChange={(e) => setEForm({ ...eForm, shift: e.target.value as Expense["shift"] })}>
                    <option value="pagi">Pagi</option>
                    <option value="siang">Siang</option>
                  </select>
                </Lbl>
                <Lbl t="Nominal">
                  <input type="number" min={0} step={1000} className={field} value={eForm.nominal} onChange={(e) => setEForm({ ...eForm, nominal: Math.max(0, Number(e.target.value) || 0) })} />
                </Lbl>
              </div>
              <button onClick={addExp} className="inline-flex h-10 items-center justify-center gap-2 rounded-xs text-caption font-medium text-white transition-opacity duration-150 hover:opacity-90" style={{ background: ORANGE }}>
                <Plus size={16} strokeWidth={2} /> Tambah pengeluaran
              </button>
            </div>
            <Table
              head={["Pengeluaran", "Shift", "Nominal", ""]}
              rows={exps.map((e) => ({ id: e.id, cells: [e.name, e.shift === "pagi" ? "Pagi" : "Siang", rp(e.nominal)] }))}
              fresh={fresh}
              onDelete={(id) => setExps((x) => x.filter((e) => e.id !== id))}
            />
          </div>
        )}

        {tab === "labarugi" && (
          <div className="mx-auto w-full max-w-[640px] rounded-sm bg-white p-6 font-mono text-[12px] text-[#1b1b1b] shadow-hair ring-1 ring-line sm:p-8">
            <div className="text-center">
              <div className="text-[15px] font-semibold tracking-[0.04em]">LAPORAN LABA RUGI</div>
              <div className="mt-1">CABANG WONOSARI</div>
              <div className="mt-1 text-[#666]">PERIODE : BULAN DESEMBER 2026</div>
            </div>
            <Section title="PENDAPATAN USAHA" />
            {report.byProduct.map((r, i) => (
              <Line key={r.name} n={i + 1} k={r.name} v={rp(r.income)} pct={report.income ? ((r.income / report.income) * 100).toFixed(2) + "%" : "–"} />
            ))}
            <Total k="TOTAL PENDAPATAN" v={rp(report.income)} />
            <Section title="PENGELUARAN USAHA" />
            {exps.map((e, i) => (
              <Line key={e.id} n={i + 1} k={e.name} v={rp(e.nominal)} pct={report.income ? ((e.nominal / report.income) * 100).toFixed(2) + "%" : "–"} />
            ))}
            <Total k="TOTAL PENGELUARAN" v={rp(report.expense)} />
            <div className={cn("mt-4 flex justify-between border-y-2 border-[#1b1b1b] py-2 text-[13px] font-semibold", report.net < 0 && "text-[#c62828]")}>
              <span>{report.net < 0 ? "RUGI BERSIH" : "LABA BERSIH"}</span>
              <span className="tabular">{rp(report.net)}</span>
            </div>
            <div className="mt-5 flex items-center justify-end gap-2 font-sans text-meta text-ink-3">
              <Printer size={14} strokeWidth={1.5} /> The app prints this page with window.print() as PDF
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Lbl({ t, children }: { t: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-1">
      <span className="text-meta text-ink-3">{t}</span>
      {children}
    </label>
  );
}

function Table({ head, rows, fresh, onDelete }: { head: string[]; rows: { id: number; cells: string[] }[]; fresh: number | null; onDelete: (id: number) => void }) {
  return (
    <div className="min-w-0 overflow-x-auto rounded-md bg-page ring-1 ring-line">
      <table className="w-full text-left text-caption">
        <thead className="text-meta text-ink-3">
          <tr>
            {head.map((h, i) => (
              <th key={i} className="h-10 px-3 font-normal whitespace-nowrap">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id} className={cn("border-t border-line transition-colors duration-700", r.id === fresh ? "bg-[#fff3e0]" : "")}>
              {r.cells.map((c, i) => (
                <td key={i} className={cn("h-11 px-3 whitespace-nowrap text-ink-2", i === r.cells.length - 1 && "text-ink tabular")}>
                  {c}
                </td>
              ))}
              <td className="w-10 px-2">
                <button onClick={() => onDelete(r.id)} aria-label="Hapus" className="grid size-8 place-items-center rounded-xs text-ink-3 transition-colors duration-150 hover:bg-negative-soft hover:text-negative">
                  <Trash2 size={14} strokeWidth={1.5} />
                </button>
              </td>
            </tr>
          ))}
          {rows.length === 0 && (
            <tr>
              <td colSpan={head.length} className="h-24 text-center text-ink-3">
                Belum ada data
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

function Section({ title }: { title: string }) {
  return <div className="mt-6 mb-1 border-b border-[#1b1b1b] pb-1 font-semibold">{title}</div>;
}
function Line({ n, k, v, pct }: { n: number; k: string; v: string; pct: string }) {
  return (
    <div className="grid grid-cols-[24px_1fr_auto_64px] gap-2 py-1">
      <span>{n}</span>
      <span>{k}</span>
      <span className="text-right tabular">{v}</span>
      <span className="text-right text-[#666] tabular">{pct}</span>
    </div>
  );
}
function Total({ k, v }: { k: string; v: string }) {
  return (
    <div className="mt-1 flex justify-between border-t border-[#ccc] pt-1 font-semibold">
      <span>{k}</span>
      <span className="tabular">{v}</span>
    </div>
  );
}
