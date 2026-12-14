"use client";

import { useState } from "react";
import { GlassButton } from "@/components/liquid-glass";
import { cn } from "@/lib/cn";

/*
 * A state machine with its database row beside it. Every action is a guarded transition,
 * like the controller would enforce. Invalid ones answer 409, as the API does.
 */

export type FlowConfig = {
  entity: string;
  states: { key: string; label: string }[];
  actions: { key: string; label: string; from: string[]; to: string; actor: string; patch?: Record<string, string> }[];
  initialRow: Record<string, string | null>;
};

type LogEntry = { at: string; text: string; ok: boolean };

export function StateFlow({ config }: { config: FlowConfig }) {
  const [state, setState] = useState(config.states[0].key);
  const [row, setRow] = useState(config.initialRow);
  const [changed, setChanged] = useState<string[]>([]);
  const [log, setLog] = useState<LogEntry[]>([{ at: "09:00:00", text: `INSERT ${config.entity} status=${config.states[0].key}`, ok: true }]);
  const [clock, setClock] = useState(9 * 3600);

  const idx = config.states.findIndex((s) => s.key === state);
  const stamp = (t: number) => [Math.floor(t / 3600), Math.floor((t % 3600) / 60), t % 60].map((n) => String(n).padStart(2, "0")).join(":");

  function run(a: FlowConfig["actions"][number]) {
    const t = clock + 60 * (7 + ((log.length * 13) % 40));
    setClock(t);
    if (!a.from.includes(state)) {
      setLog((l) => [{ at: stamp(t), text: `409 ${a.key}: cannot go from ${state} to ${a.to}`, ok: false }, ...l].slice(0, 6));
      setChanged([]);
      return;
    }
    const patch: Record<string, string> = { status: a.to, updated_at: `2027-01-18 ${stamp(t)}`, ...(a.patch ?? {}) };
    setRow((r) => ({ ...r, ...patch }));
    setChanged(Object.keys(patch));
    setState(a.to);
    setLog((l) => [{ at: stamp(t), text: `UPDATE status ${state} → ${a.to} by ${a.actor}`, ok: true }, ...l].slice(0, 6));
  }

  function reset() {
    setState(config.states[0].key);
    setRow(config.initialRow);
    setChanged([]);
    setClock(9 * 3600);
    setLog([{ at: "09:00:00", text: `INSERT ${config.entity} status=${config.states[0].key}`, ok: true }]);
  }

  return (
    <div className="flex flex-col gap-8">
      {/* States as keyframes on a track */}
      <div className="relative overflow-x-auto pb-2">
        <div className="relative flex min-w-[560px] justify-between">
          <div className="absolute top-[7px] right-2 left-2 h-px bg-line-strong" />
          <div className="absolute top-[7px] left-2 h-px bg-accent transition-[width] duration-[420ms] ease-out" style={{ width: `calc((100% - 16px) * ${idx / (config.states.length - 1)})` }} />
          {config.states.map((s, i) => (
            <div key={s.key} className="relative flex w-24 flex-col items-center gap-3 first:items-start last:items-end">
              <span
                className={cn(
                  "size-3.5 rotate-45 rounded-[2px] border-2 transition-colors duration-200",
                  i < idx ? "border-ink bg-ink" : i === idx ? "border-accent bg-accent" : "border-line-strong bg-page",
                )}
              />
              <span className={cn("text-caption whitespace-nowrap", i === idx ? "text-ink" : "text-ink-3")}>{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {config.actions.map((a) => (
          <GlassButton key={a.key} material="tinted" size="md" className={a.from.includes(state) ? "bg-ink text-white" : "bg-raised text-ink-2"} onClick={() => run(a)}>
            {a.label}
          </GlassButton>
        ))}
        <button onClick={reset} className="ml-auto h-10 px-3 text-caption text-ink-3 transition-colors duration-150 hover:text-ink">
          Reset
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div>
          <div className="mb-2 text-caption text-ink-2">
            Row in <span className="font-mono text-ink">{config.entity}</span>
          </div>
          <div className="rounded-sm ring-1 ring-line">
            {Object.entries(row).map(([k, v]) => (
              <div key={k} className={cn("flex h-9 items-center gap-4 border-t border-line px-3 font-mono text-[12px] first:border-t-0 transition-colors duration-300", changed.includes(k) ? "bg-accent-soft" : "")}>
                <span className="w-28 shrink-0 text-ink-3">{k}</span>
                <span className={cn("truncate", changed.includes(k) ? "text-accent-ink" : "text-ink-2")}>{v ?? <span className="text-ink-3">null</span>}</span>
              </div>
            ))}
          </div>
        </div>
        <div>
          <div className="mb-2 text-caption text-ink-2">Audit log</div>
          <ol className="flex flex-col">
            {log.map((l, i) => (
              <li key={`${l.at}${i}`} className="flex min-h-9 items-start gap-3 border-t border-line py-2 font-mono text-[12px] first:border-t-0">
                <span className="text-ink-3 tabular">{l.at}</span>
                <span className={l.ok ? "text-ink-2" : "text-negative"}>{l.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

export const ADUAN_FLOW: FlowConfig = {
  entity: "complaints",
  states: [
    { key: "new", label: "Received" },
    { key: "triaged", label: "Triaged" },
    { key: "in_progress", label: "In progress" },
    { key: "resolved", label: "Resolved" },
  ],
  actions: [
    { key: "triage", label: "Triage", from: ["new"], to: "triaged", actor: "advocacy staff", patch: { assignee_id: "41ab… (Advokesma)" } },
    { key: "escalate", label: "Forward to faculty", from: ["triaged"], to: "in_progress", actor: "advocacy staff", patch: { note: "Diteruskan ke bagian sarpras" } },
    { key: "resolve", label: "Mark resolved", from: ["in_progress"], to: "resolved", actor: "advocacy staff", patch: { resolved_at: "2027-01-18" } },
    { key: "reopen", label: "Student reopens", from: ["resolved"], to: "in_progress", actor: "reporter" },
  ],
  initialRow: { ticket: "AV-2027-0007", category: "fasilitas", status: "new", assignee_id: null, note: null, resolved_at: null, updated_at: "2027-01-18 09:00:00" },
};

export const BORROW_FLOW: FlowConfig = {
  entity: "borrowings",
  states: [
    { key: "pending", label: "Requested" },
    { key: "approved", label: "Approved" },
    { key: "in_use", label: "Picked up" },
    { key: "returned", label: "Returned" },
  ],
  actions: [
    { key: "approve", label: "Approve", from: ["pending"], to: "approved", actor: "lab admin", patch: { approved_by: "admin #2" } },
    { key: "reject", label: "Reject", from: ["pending"], to: "pending", actor: "lab admin", patch: { note: "Clashes with Sidang TA" } },
    { key: "pickup", label: "Hand over keys", from: ["approved"], to: "in_use", actor: "lab admin", patch: { picked_up_at: "10:02" } },
    { key: "return", label: "Check in", from: ["in_use"], to: "returned", actor: "lab admin", patch: { returned_at: "12:05", condition: "good" } },
  ],
  initialRow: { id: "388", room: "Ruang Sidang", asset: "Proyektor Epson", status: "pending", approved_by: null, picked_up_at: null, returned_at: null, condition: null, note: null, updated_at: "2027-01-18 09:00:00" },
};
