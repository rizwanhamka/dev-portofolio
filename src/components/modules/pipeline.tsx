"use client";

import { useRef, useState } from "react";
import { Check, Circle, Loader } from "lucide-react";
import { GlassActionButton } from "@/components/liquid-glass";
import { Metric } from "@/components/ml/classifier";
import { cn } from "@/lib/cn";

type Job = { key: string; label: string; ms: number; logs: string[] };

const JOBS: Job[] = [
  { key: "lint", label: "Lint", ms: 500, logs: ["$ ./vendor/bin/pint --test", "  PASS  148 files", "$ npm run lint", "  ✓ 0 problems"] },
  {
    key: "test",
    label: "Test",
    ms: 1100,
    logs: ["$ php artisan test --parallel", "  PASS  Tests\\Feature\\LoanApiTest (14 tests)", "  PASS  Tests\\Feature\\AuthTest (9 tests)", "  PASS  Tests\\Unit\\DueDateTest (6 tests)", "  Tests: 71 passed (233 assertions) · 4.82s"],
  },
  { key: "build", label: "Build image", ms: 1000, logs: ["$ docker build --target production -t library-api .", " => [deps 4/6] composer install --no-dev", " => [prod 6/6] COPY --from=deps /app/vendor", " => image size 148 MB"] },
  { key: "push", label: "Push to GHCR", ms: 600, logs: ["$ docker push ghcr.io/rizwanhamka/library-api:sha-4f1c2e9", " sha-4f1c2e9: digest sha256:9b1f…e07 size 2419"] },
  { key: "deploy", label: "Deploy", ms: 900, logs: ["$ docker compose pull && docker compose up -d", " ✔ Container library-mysql   Healthy", " ✔ Container library-api     Started", " ✔ Container prometheus      Running", " ✔ Container grafana         Running"] },
  { key: "health", label: "Healthcheck", ms: 500, logs: ["$ curl -fsS http://localhost/api/health", ' {"status":"ok","db":"ok","queue":"ok"}'] },
];

// p95 latency before and after the deploy (ms). The deploy adds an index on loans(due_at).
const BEFORE = [182, 176, 190, 185, 179, 188, 193, 181, 177, 186, 191, 184];
const AFTER = [124, 119, 121, 117, 122, 118, 116, 120, 115, 119, 117, 118];

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export function PipelineRun() {
  const [status, setStatus] = useState<Record<string, "idle" | "run" | "ok">>(Object.fromEntries(JOBS.map((j) => [j.key, "idle"])));
  const [logs, setLogs] = useState<string[]>(["Press run to start a pipeline for commit 4f1c2e9 · add index on loans.due_at"]);
  const [deployed, setDeployed] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const logRef = useRef<HTMLDivElement>(null);

  async function run() {
    setDeployed(false);
    setStatus(Object.fromEntries(JOBS.map((j) => [j.key, "idle"])));
    setLogs([]);
    const t0 = performance.now();
    for (const job of JOBS) {
      setStatus((s) => ({ ...s, [job.key]: "run" }));
      for (const line of job.logs) {
        await wait(job.ms / job.logs.length);
        setLogs((l) => [...l, line]);
        requestAnimationFrame(() => logRef.current?.scrollTo({ top: logRef.current.scrollHeight }));
      }
      setStatus((s) => ({ ...s, [job.key]: "ok" }));
      setElapsed((performance.now() - t0) / 1000);
    }
    setDeployed(true);
  }

  const series = deployed ? [...BEFORE, ...AFTER] : [...BEFORE, ...BEFORE.slice(0, 12).map((v) => v + 2)];
  const max = 220;
  const W = 600;
  const H = 180;
  const x = (i: number) => (i / (series.length - 1)) * W;
  const y = (v: number) => H - (v / max) * H;

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap items-center gap-4">
        <GlassActionButton material="tinted" size="lg" className="bg-accent text-white" pendingLabel="Running" successLabel="Deployed" resetAfter={2400} onAction={run}>
          Run pipeline
        </GlassActionButton>
        <span className="font-mono text-meta text-ink-3">.github/workflows/ci.yml · {elapsed ? `${(elapsed * 12).toFixed(0)}s simulated` : "main"}</span>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[240px_minmax(0,1fr)]">
        <ol className="flex flex-col">
          {JOBS.map((j, i) => (
            <li key={j.key} className="flex h-10 items-center gap-3 border-t border-line text-caption first:border-t-0">
              <span className="grid size-5 place-items-center">
                {status[j.key] === "ok" ? (
                  <Check size={16} strokeWidth={2} className="text-positive" />
                ) : status[j.key] === "run" ? (
                  <Loader size={16} strokeWidth={1.5} className="animate-spin text-accent" />
                ) : (
                  <Circle size={12} strokeWidth={1.5} className="text-ink-3" />
                )}
              </span>
              <span className={status[j.key] === "idle" ? "text-ink-3" : "text-ink"}>{j.label}</span>
              <span className="ml-auto font-mono text-meta text-ink-3">{i + 1}</span>
            </li>
          ))}
        </ol>
        <div ref={logRef} className="code h-[240px] overflow-y-auto rounded-sm bg-[#111113] p-4 text-[#d4d4d8]">
          {logs.map((l, i) => (
            <div key={i} className={cn("whitespace-pre-wrap", l.startsWith("$") ? "text-white" : l.includes("PASS") || l.includes("✔") || l.includes("✓") ? "text-[#4cc38a]" : "")}>
              {l}
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 border-t border-line pt-8 lg:grid-cols-[minmax(0,1fr)_240px]">
        <div>
          <div className="mb-3 flex items-baseline justify-between text-caption">
            <span className="text-ink-2">p95 latency of GET /api/loans, last 24 minutes · Prometheus</span>
          </div>
          <svg viewBox={`0 0 ${W} ${H + 20}`} className="w-full" role="img" aria-label={deployed ? "Latency drops after the deploy" : "Latency before the deploy"}>
            {[50, 100, 150, 200].map((v) => (
              <g key={v}>
                <line x1="0" x2={W} y1={y(v)} y2={y(v)} stroke="rgba(23,23,23,0.06)" />
                <text x={W} y={y(v) - 4} textAnchor="end" className="fill-ink-3 font-mono text-[10px]">
                  {v} ms
                </text>
              </g>
            ))}
            <line x1={x(12)} x2={x(12)} y1={0} y2={H} stroke={deployed ? "#2547f4" : "rgba(23,23,23,0.12)"} strokeDasharray="3 3" />
            <text x={x(12) + 6} y={12} className={cn("font-mono text-[10px]", deployed ? "fill-accent-ink" : "fill-ink-3")}>
              deploy 4f1c2e9
            </text>
            <polyline points={series.map((v, i) => `${x(i)},${y(v)}`).join(" ")} fill="none" stroke={deployed ? "#2547f4" : "#a1a1a6"} strokeWidth="2" style={{ transition: "stroke 300ms" }} />
          </svg>
        </div>
        <div className="grid grid-cols-2 content-start gap-5 lg:grid-cols-1">
          <Metric label="p95 latency" value={deployed ? "118 ms" : "185 ms"} />
          <Metric label="vs before deploy" value={deployed ? "−36%" : "—"} />
          <Metric label="Containers healthy" value={deployed ? "4 / 4" : "4 / 4"} />
        </div>
      </div>
    </div>
  );
}
