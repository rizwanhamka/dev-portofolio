"use client";

import { useState } from "react";
import { GlassActionButton } from "@/components/liquid-glass";
import { Method } from "@/components/ui/bits";
import { Json } from "@/components/ui/json";
import { cn } from "@/lib/cn";

export type Endpoint = {
  id: string;
  method: "GET" | "POST" | "PATCH" | "DELETE";
  path: string;
  summary: string;
  body?: unknown;
  auth?: boolean;
  /** Issues a token other endpoints need */
  issuesToken?: boolean;
  ms: number;
  status: number;
  response: (ctx: { token: string | null }) => unknown;
};

export function ApiPlayground({ base, endpoints }: { base: string; endpoints: Endpoint[] }) {
  const [sel, setSel] = useState(endpoints[0].id);
  const [token, setToken] = useState<string | null>(null);
  const [res, setRes] = useState<{ status: number; ms: number; body: unknown } | null>(null);
  const ep = endpoints.find((e) => e.id === sel)!;

  async function send() {
    const started = performance.now();
    // Simulated round trip at the latency the real service shows
    await new Promise((r) => setTimeout(r, ep.ms + Math.random() * ep.ms * 0.3));
    if (ep.auth && !token) {
      setRes({ status: 401, ms: Math.round(performance.now() - started), body: { error: "unauthorized", message: "Missing bearer token. Call the token endpoint first" } });
      return;
    }
    let t = token;
    if (ep.issuesToken) {
      t = "eyJhbGciOiJSUzI1NiJ9." + Math.random().toString(36).slice(2, 12);
      setToken(t);
    }
    setRes({ status: ep.status, ms: Math.round(performance.now() - started), body: ep.response({ token: t }) });
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)]">
      <div className="flex flex-col">
        <div className="mb-2 font-mono text-meta text-ink-3">{base}</div>
        {endpoints.map((e) => (
          <button
            key={e.id}
            onClick={() => {
              setSel(e.id);
              setRes(null);
            }}
            aria-pressed={sel === e.id}
            className={cn("flex min-h-12 items-center gap-3 rounded-xs px-3 py-2 text-left transition-colors duration-150", sel === e.id ? "bg-raised" : "hover:bg-wash")}
          >
            <Method method={e.method} />
            <span className="min-w-0 flex-1">
              <span className="block truncate font-mono text-[13px] text-ink">{e.path}</span>
              <span className="block truncate text-meta text-ink-3">{e.summary}</span>
            </span>
            {e.auth && <span className={cn("font-mono text-[10px]", token ? "text-positive" : "text-ink-3")}>{token ? "token ✓" : "auth"}</span>}
          </button>
        ))}
      </div>

      <div className="flex min-w-0 flex-col gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex h-12 min-w-0 flex-1 items-center gap-3 rounded-sm bg-wash px-4 ring-1 ring-line">
            <Method method={ep.method} />
            <span className="truncate font-mono text-[13px] text-ink">{ep.path}</span>
          </div>
          <GlassActionButton material="tinted" size="lg" className="bg-accent text-white" pendingLabel="Sending" successLabel="Sent" resetAfter={900} onAction={send}>
            Send
          </GlassActionButton>
        </div>
        {(ep.body !== undefined || ep.auth) && (
          <div className="rounded-sm bg-wash p-4 ring-1 ring-line">
            {ep.auth && (
              <div className="code mb-2 truncate text-ink-3">
                Authorization: Bearer <span className={token ? "text-ink" : ""}>{token ?? "<none yet>"}</span>
              </div>
            )}
            {ep.body !== undefined && <Json value={ep.body} />}
          </div>
        )}
        <div className="min-h-[240px] rounded-sm bg-page p-4 ring-1 ring-line">
          {res ? (
            <>
              <div className="mb-3 flex items-center gap-3 font-mono text-meta">
                <span className={cn("rounded-[4px] px-1.5 py-0.5", res.status < 300 ? "bg-positive-soft text-positive" : "bg-negative-soft text-negative")}>{res.status}</span>
                <span className="text-ink-3">{res.ms} ms</span>
              </div>
              <Json value={res.body} className="max-h-[320px]" />
            </>
          ) : (
            <div className="grid h-[208px] place-items-center text-caption text-ink-3">Send the request to see the response</div>
          )}
        </div>
      </div>
    </div>
  );
}
