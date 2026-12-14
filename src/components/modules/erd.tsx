"use client";

import { useMemo, useState } from "react";
import { KeyRound, Link2 } from "lucide-react";
import { GlassTabs } from "@/components/liquid-glass";
import { ScaledScreen } from "@/components/ui/frame";
import type { Schema, Table } from "@/lib/content/schemas";
import { cn } from "@/lib/cn";

const CARD_W = 200;
const HEAD = 36;
const ROW = 24;
const VISIBLE = 5;

const cardH = (t: Table) => HEAD + Math.min(VISIBLE, t.columns.length) * ROW + (t.columns.length > VISIBLE ? ROW : 0) + 8;

export function ErdExplorer({ schema }: { schema: Schema }) {
  const [sel, setSel] = useState(schema.tables.find((t) => t.query)?.name ?? schema.tables[0].name);
  const [tab, setTab] = useState("columns");
  const table = schema.tables.find((t) => t.name === sel)!;
  const view = tab === "query" && !table.query ? "columns" : tab;

  const relations = useMemo(() => {
    const out: { from: Table; to: Table; col: string }[] = [];
    for (const t of schema.tables)
      for (const c of t.columns)
        if (c.fk) {
          const to = schema.tables.find((x) => x.name === c.fk!.split(".")[0]);
          if (to && to !== t) out.push({ from: t, to, col: c.name });
        }
    return out;
  }, [schema]);

  const linked = new Set(relations.filter((r) => r.from.name === sel || r.to.name === sel).flatMap((r) => [r.from.name, r.to.name]));
  const W = Math.max(740, ...schema.tables.map((t) => t.x + CARD_W + 20));
  const H = Math.max(...schema.tables.map((t) => t.y + cardH(t))) + 20;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
      <div className="grid-paper overflow-hidden rounded-md bg-wash ring-1 ring-line">
        <ScaledScreen width={W} height={H} interactive>
          <svg className="absolute inset-0" width={W} height={H} aria-hidden>
            {relations.map((r, i) => {
              const a = { x: r.from.x + CARD_W / 2, y: r.from.y + cardH(r.from) / 2 };
              const b = { x: r.to.x + CARD_W / 2, y: r.to.y + cardH(r.to) / 2 };
              const on = r.from.name === sel || r.to.name === sel;
              const mx = (a.x + b.x) / 2;
              return (
                <path
                  key={i}
                  d={`M${a.x} ${a.y} C${mx} ${a.y}, ${mx} ${b.y}, ${b.x} ${b.y}`}
                  fill="none"
                  stroke={on ? "#2547f4" : "rgba(23,23,23,0.18)"}
                  strokeWidth={on ? 1.75 : 1}
                  strokeDasharray={on ? undefined : "4 4"}
                />
              );
            })}
          </svg>
          {schema.tables.map((t) => {
            const active = t.name === sel;
            const dim = !active && !linked.has(t.name);
            return (
              <button
                key={t.name}
                onClick={() => setSel(t.name)}
                className={cn(
                  "absolute overflow-hidden rounded-sm bg-page text-left shadow-hair ring-1 transition-[opacity,box-shadow] duration-200",
                  active ? "ring-2 ring-accent" : "ring-line hover:ring-line-strong",
                  dim && "opacity-55",
                )}
                style={{ left: t.x, top: t.y, width: CARD_W }}
                aria-pressed={active}
              >
                <div className={cn("flex h-9 items-center justify-between border-b border-line px-3 font-mono text-[12px] font-medium", active ? "text-accent-ink" : "text-ink")}>
                  {t.name}
                  <span className="font-normal text-ink-3">{t.columns.length}</span>
                </div>
                <div className="py-1">
                  {t.columns.slice(0, VISIBLE).map((c) => (
                    <div key={c.name} className="flex h-6 items-center gap-2 px-3 font-mono text-[11px] text-ink-2">
                      <span className="w-3 text-ink-3">{c.pk ? <KeyRound size={11} strokeWidth={1.5} /> : c.fk ? <Link2 size={11} strokeWidth={1.5} /> : null}</span>
                      <span className="flex-1 truncate">{c.name}</span>
                      <span className="text-ink-3">{c.type}</span>
                    </div>
                  ))}
                  {t.columns.length > VISIBLE && <div className="flex h-6 items-center px-3 pl-8 font-mono text-[11px] text-ink-3">+{t.columns.length - VISIBLE} more</div>}
                </div>
              </button>
            );
          })}
        </ScaledScreen>
      </div>

      <div className="flex min-w-0 flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="font-mono text-body text-ink">{table.name}</div>
            <div className="text-meta text-ink-3">{schema.engine}</div>
          </div>
          <GlassTabs
            aria-label="Table view"
            value={view}
            onValueChange={(v) => v && setTab(v)}
            options={[
              { value: "columns", label: "Columns" },
              { value: "rows", label: "Rows" },
              ...(table.query ? [{ value: "query", label: "Query" }] : []),
            ]}
          />
        </div>

        {view === "columns" && (
          <div className="flex flex-col">
            {table.columns.map((c) => (
              <div key={c.name} className="flex min-h-10 items-center gap-3 border-t border-line py-2 text-caption">
                <span className="w-4 text-ink-3">{c.pk ? <KeyRound size={14} strokeWidth={1.5} /> : c.fk ? <Link2 size={14} strokeWidth={1.5} /> : null}</span>
                <span className="w-32 shrink-0 font-mono text-ink">{c.name}</span>
                <span className="font-mono text-meta text-ink-3">{c.type}</span>
                <span className="ml-auto truncate text-right text-meta text-ink-3">
                  {c.fk ? (
                    <button className="font-mono text-accent-ink underline-offset-2 hover:underline" onClick={() => setSel(c.fk!.split(".")[0])}>
                      → {c.fk}
                    </button>
                  ) : (
                    c.note
                  )}
                </span>
              </div>
            ))}
          </div>
        )}

        {view === "rows" && <DataTable rows={table.rows} />}

        {view === "query" && table.query && (
          <div className="flex flex-col gap-3">
            <pre className="code overflow-x-auto rounded-sm bg-wash p-4 text-ink-2 ring-1 ring-line">{table.query.sql}</pre>
            <DataTable rows={table.query.result} />
          </div>
        )}
      </div>
    </div>
  );
}

export function DataTable({ rows }: { rows: Record<string, string | number | null>[] }) {
  const cols = Array.from(new Set(rows.flatMap((r) => Object.keys(r))));
  return (
    <div className="overflow-x-auto rounded-sm ring-1 ring-line">
      <table className="w-full text-left font-mono text-[12px]">
        <thead className="bg-wash text-ink-3">
          <tr>
            {cols.map((c) => (
              <th key={c} className="h-8 px-3 font-normal whitespace-nowrap">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="tabular text-ink-2">
          {rows.map((r, i) => (
            <tr key={i} className="border-t border-line">
              {cols.map((c) => (
                <td key={c} className="h-9 px-3 whitespace-nowrap">
                  {r[c] === null || r[c] === undefined ? <span className="text-ink-3">null</span> : String(r[c])}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
