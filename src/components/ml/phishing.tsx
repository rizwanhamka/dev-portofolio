"use client";

import { useMemo, useState } from "react";
import { Json } from "@/components/ui/json";
import { NOT_MEASURED, describe, predict, type PhishResponse } from "@/lib/ml/phishing-api";
import { GlassActionButton } from "@/components/liquid-glass";
import { RangeSlider } from "@/components/liquid-glass/controls/RangeSlider";
import { CALIBRATION, EXAMPLES, IMPORTANCE, MODELS, confusionAt, extractFeatures, rocCurve, score, type UrlFeature } from "@/lib/ml/phishing";
import { cn } from "@/lib/cn";
import { Metric } from "./classifier";

/* Lab: check a link against the live API ---------------------------------------------- */

const STEPS = ["Sending the link to the API on Hugging Face", "Checking HTTPS and DNS", "Looking up the domain's WHOIS record", "Scoring with the gradient-boosted model"];

const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

type Row = { key: string; label: string; why: string; v: -1 | 0 | 1 };
type Result = { source: "live" | "estimate"; host: string; p: number; ms: number; rows: Row[]; hidden: number; raw?: PhishResponse };

export function PhishingLab() {
  const [url, setUrl] = useState(EXAMPLES[1]);
  const [step, setStep] = useState(-1);
  const [slow, setSlow] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState("");
  const [all, setAll] = useState(false);
  const [raw, setRaw] = useState(false);

  async function check() {
    setError("");
    setResult(null);
    setAll(false);
    setRaw(false);
    const parsed = extractFeatures(url);
    if (!parsed) {
      setError("That does not look like a link. Try something like example.com/login");
      throw new Error("invalid");
    }
    let done = false;
    const slowTimer = setTimeout(() => setSlow(true), 4000);
    const anim = (async () => {
      for (let i = 0; i < STEPS.length - 1 && !done; i++) {
        setStep(i);
        await wait(320);
      }
      if (!done) setStep(STEPS.length - 1);
    })();
    try {
      const { data, ms } = await predict(url.trim());
      const rows: Row[] = Object.entries(data.features)
        .filter(([k]) => !NOT_MEASURED.has(k))
        .map(([k, v]) => ({ key: k, v, ...describe(k, v) }))
        .sort((x, y) => x.v - y.v);
      setResult({ source: "live", host: parsed.host, p: data.confidence / 100, ms, rows, hidden: NOT_MEASURED.size, raw: data });
    } catch {
      // Space asleep, offline or blocked: show the in-browser estimate and say so
      const rows = [...parsed.features]
        .sort((x, y) => contribution(y) - contribution(x))
        .map((f) => ({ key: f.key, label: f.label, why: f.why, v: f.value }));
      setResult({ source: "estimate", host: parsed.host, p: score(parsed.features), ms: 0, rows, hidden: 0 });
    } finally {
      done = true;
      clearTimeout(slowTimer);
      setSlow(false);
      await anim;
      setStep(STEPS.length);
    }
  }

  const verdict = result
    ? result.p >= 0.8
      ? { t: "High risk", c: "text-negative", puffi: "kaget" }
      : result.p >= 0.5
        ? { t: "Medium risk", c: "text-caution", puffi: "bingung" }
        : { t: "Low risk", c: "text-positive", puffi: "senang" }
    : null;
  const flagged = result?.rows.filter((r) => r.v !== 1) ?? [];
  const shown = result ? (all ? result.rows : flagged.length ? flagged : result.rows.slice(0, 5)) : [];

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <div className="flex flex-col gap-5">
        <label className="flex flex-col gap-2">
          <span className="text-caption text-ink-2">Link to check</span>
          <input
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") document.getElementById("phish-run")?.click();
            }}
            spellCheck={false}
            inputMode="url"
            className="h-12 w-full rounded-sm bg-raised px-4 font-mono text-[14px] text-ink ring-1 ring-line transition-[box-shadow] duration-150 outline-none focus:ring-2 focus:ring-accent"
          />
        </label>
        <div className="flex flex-wrap gap-2">
          {EXAMPLES.map((e) => (
            <button
              key={e}
              onClick={() => setUrl(e)}
              className={cn(
                "h-8 max-w-full truncate rounded-xs px-3 font-mono text-meta transition-colors duration-150",
                url === e ? "bg-ink text-white" : "bg-raised text-ink-2 hover:bg-sunken",
              )}
            >
              {e.replace(/^https?:\/\//, "")}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <GlassActionButton
            id="phish-run"
            material="tinted"
            size="lg"
            className="bg-ink text-white"
            pendingLabel="Checking"
            successLabel="Checked"
            errorLabel="Check again"
            resetAfter={1400}
            onAction={check}
          >
            Check link
          </GlassActionButton>
          <span className="flex items-center gap-2 text-meta text-ink-3">
            <span className="size-1.5 rounded-full bg-positive" />
            Calls the deployed model
          </span>
        </div>
        {error && <p className="text-caption text-negative">{error}</p>}
        <ol className="flex flex-col gap-2 border-t border-line pt-5" aria-live="polite">
          {STEPS.map((s, i) => (
            <li key={s} className={cn("flex items-center gap-3 text-caption transition-colors duration-200", step >= i ? "text-ink" : "text-ink-3")}>
              <span
                className={cn(
                  "grid size-5 place-items-center rounded-full font-mono text-[10px] transition-colors duration-200",
                  step > i ? "bg-ink text-white" : step === i ? "bg-accent text-white" : "bg-raised text-ink-3",
                )}
              >
                {i + 1}
              </span>
              {s}
            </li>
          ))}
        </ol>
        {slow && <p className="text-meta text-ink-3">The Space was asleep. Waking it takes up to half a minute the first time</p>}
      </div>

      <div className="flex min-h-[360px] flex-col rounded-md bg-wash p-6 ring-1 ring-line" aria-live="polite">
        {!result ? (
          <div className="m-auto flex max-w-64 flex-col items-center gap-3 text-center text-caption text-ink-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/puffi/puffi-selidik.svg" alt="" className="h-24 w-auto" />
            Pick an example or paste any link, then press Check link. The real API answers here
          </div>
        ) : (
          <>
            <div className="flex items-center gap-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/puffi/puffi-${verdict!.puffi}.svg`} alt="Puffi, the app's mascot" className="hidden h-20 w-auto sm:block" />
              <Gauge p={result.p} />
              <div className="min-w-0">
                <div className={cn("text-title font-medium", verdict!.c)}>{verdict!.t}</div>
                <div className="mt-1 truncate font-mono text-meta text-ink-3">{result.host}</div>
                <div className="mt-2 font-mono text-[11px] text-ink-3">
                  {result.source === "live" ? `Live API · ${result.ms} ms` : "API unreachable · in-browser estimate"}
                </div>
              </div>
            </div>
            {result.raw && (
              <div className="mt-5 grid grid-cols-3 gap-2 text-center font-mono text-[11px]">
                <span className="rounded-xs bg-negative-soft py-1.5 text-negative">{result.raw.feature_count.suspicious} phishing</span>
                <span className="rounded-xs bg-caution-soft py-1.5 text-caution">{result.raw.feature_count.warning - result.hidden} suspicious</span>
                <span className="rounded-xs bg-raised py-1.5 text-ink-2">{result.raw.feature_count.safe} legitimate</span>
              </div>
            )}
            {raw && result.raw ? (
              <div className="mt-5 max-h-[340px] overflow-auto rounded-sm bg-page p-3 ring-1 ring-line">
                <Json value={result.raw} />
              </div>
            ) : (
              <div className="mt-5 flex flex-col">
                {shown.map((f) => (
                  <div key={f.key} className="flex min-h-10 items-center gap-3 border-t border-line py-1.5 text-caption">
                    <span className="flex-1 text-ink">{f.label}</span>
                    <span className="hidden max-w-[45%] text-right text-ink-3 sm:block">{f.why}</span>
                    <FeatureChip v={f.v} />
                  </div>
                ))}
              </div>
            )}
            <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-4 text-meta">
              {!raw && result.rows.length > shown.length && (
                <button onClick={() => setAll(true)} className="text-accent-ink hover:underline">
                  Show all {result.rows.length} measured features
                </button>
              )}
              {result.raw && (
                <button onClick={() => setRaw((r) => !r)} className="text-accent-ink hover:underline">
                  {raw ? "Show features" : "Show raw JSON"}
                </button>
              )}
              {result.hidden > 0 && <span className="text-ink-3">{result.hidden} page-content features are not measured by the API</span>}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

const contribution = (f: UrlFeature) => f.weight * (f.value === -1 ? 1 : f.value === 0 ? 0.45 : 0);

function FeatureChip({ v }: { v: -1 | 0 | 1 }) {
  const m = { "-1": ["Phishing", "bg-negative-soft text-negative"], "0": ["Suspicious", "bg-caution-soft text-caution"], "1": ["Legitimate", "bg-raised text-ink-2"] }[String(v) as "-1" | "0" | "1"];
  return <span className={cn("inline-flex h-6 w-[84px] shrink-0 items-center justify-center rounded-xs font-mono text-[11px]", m[1])}>{m[0]}</span>;
}

function Gauge({ p }: { p: number }) {
  const a = Math.PI * (1 - p);
  const x = 60 + Math.cos(a) * 48;
  const y = 58 - Math.sin(a) * 48;
  const color = p >= 0.8 ? "var(--color-negative)" : p >= 0.5 ? "var(--color-caution)" : "var(--color-positive)";
  return (
    <div className="relative w-[120px]">
      <svg viewBox="0 0 120 66" className="w-full">
        <path d="M12 58 A48 48 0 0 1 108 58" fill="none" stroke="var(--color-sunken)" strokeWidth="9" strokeLinecap="round" />
        <path d={`M12 58 A48 48 0 0 1 ${x.toFixed(2)} ${y.toFixed(2)}`} fill="none" stroke={color} strokeWidth="9" strokeLinecap="round" />
      </svg>
      <div className="tabular absolute inset-x-0 bottom-0 text-center text-title font-medium">{Math.round(p * 100)}%</div>
    </div>
  );
}

/* Evaluation ------------------------------------------------------------------------- */

export function ModelEval() {
  const [t, setT] = useState(50);
  const roc = useMemo(() => rocCurve(), []);
  const c = confusionAt(t / 100);
  const S = 320;
  const P = 32;
  const X = (v: number) => Math.round((P + v * (S - P * 2)) * 100) / 100;
  const Y = (v: number) => Math.round((S - P - v * (S - P * 2)) * 100) / 100;
  const path = roc.map((p, i) => `${i ? "L" : "M"}${X(p.fpr).toFixed(1)} ${Y(p.tpr).toFixed(1)}`).join(" ");

  return (
    <div className="flex flex-col gap-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <div>
          <svg viewBox={`0 0 ${S} ${S + 16}`} className="w-full max-w-[440px]" role="img" aria-label="ROC curve, area 0.9975">
            {[0, 0.25, 0.5, 0.75, 1].map((v) => (
              <g key={v}>
                <line x1={X(0)} x2={X(1)} y1={Y(v)} y2={Y(v)} stroke="rgba(23,23,23,0.06)" />
                <line y1={Y(0)} y2={Y(1)} x1={X(v)} x2={X(v)} stroke="rgba(23,23,23,0.06)" />
                <text x={X(v)} y={S - 12} textAnchor="middle" className="fill-ink-3 font-mono text-[9px]">
                  {v}
                </text>
                <text x={P - 8} y={Y(v) + 3} textAnchor="end" className="fill-ink-3 font-mono text-[9px]">
                  {v}
                </text>
              </g>
            ))}
            <line x1={X(0)} y1={Y(0)} x2={X(1)} y2={Y(1)} stroke="#a1a1a6" strokeDasharray="3 4" />
            <path d={`${path} L${X(1)} ${Y(0)} Z`} fill="#2547f4" opacity="0.06" />
            <path d={path} fill="none" stroke="#2547f4" strokeWidth="2.5" />
            <circle cx={X(c.fpr)} cy={Y(c.recall)} r="6" fill="#fff" stroke="#2547f4" strokeWidth="2.5" />
            <text x={X(0.42)} y={Y(0.36)} className="fill-ink font-mono text-[11px]">
              AUC 0.9975
            </text>
            <text x={X(0.5)} y={S + 10} textAnchor="middle" className="fill-ink-3 text-[10px]">
              False positive rate
            </text>
            <text x={10} y={Y(0.5)} textAnchor="middle" transform={`rotate(-90 10 ${Y(0.5)})`} className="fill-ink-3 text-[10px]">
              True positive rate
            </text>
          </svg>
        </div>
        <div className="flex flex-col gap-6">
          <RangeSlider label="Decision threshold, %" value={t} onChange={setT} min={5} max={95} step={1} size="sm" color="#2547f4" />
          <div className="grid grid-cols-[auto_1fr_1fr] gap-1 text-caption">
            <span />
            <span className="pb-1 text-center text-meta text-ink-3">Predicted legit</span>
            <span className="pb-1 text-center text-meta text-ink-3">Predicted phishing</span>
            <span className="flex items-center pr-3 text-meta text-ink-3">Legit</span>
            <Cell n={c.tn} label="Correct" strong />
            <Cell n={c.fp} label="False alarm" />
            <span className="flex items-center pr-3 text-meta text-ink-3">Phishing</span>
            <Cell n={c.fn} label="Missed" />
            <Cell n={c.tp} label="Caught" strong />
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-5 border-t border-line pt-5 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
            <Metric label="Accuracy" value={`${(c.accuracy * 100).toFixed(2)}%`} />
            <Metric label="Precision" value={`${(c.precision * 100).toFixed(1)}%`} />
            <Metric label="Recall" value={`${(c.recall * 100).toFixed(1)}%`} />
            <Metric label="False alarms" value={`${(c.fpr * 100).toFixed(1)}%`} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 border-t border-line pt-8 lg:grid-cols-[280px_minmax(0,1fr)]">
        <div>
          <div className="mb-3 text-caption text-ink-2">Reliability · Brier 0.0175 · bubble size is URLs per bin</div>
          <svg viewBox="0 0 200 200" className="w-full max-w-[280px]" role="img" aria-label="Reliability diagram close to the diagonal">
            <rect x="20" y="10" width="170" height="170" fill="none" stroke="rgba(23,23,23,0.08)" />
            <line x1="20" y1="180" x2="190" y2="10" stroke="#a1a1a6" strokeDasharray="3 4" />
            <polyline points={CALIBRATION.map((b) => `${20 + b.p * 170},${180 - b.o * 170}`).join(" ")} fill="none" stroke="#2547f4" strokeWidth="2" />
            {CALIBRATION.map((b) => (
              <circle key={b.p} cx={20 + b.p * 170} cy={180 - b.o * 170} r={2 + Math.min(4, Math.sqrt(b.n) / 8)} fill="#2547f4" />
            ))}
            <text x="105" y="196" textAnchor="middle" className="fill-ink-3 text-[9px]">
              Predicted probability
            </text>
          </svg>
        </div>
        <div className="overflow-x-auto">
          <div className="mb-3 text-caption text-ink-2">Holdout benchmark, the three generations</div>
          <table className="w-full min-w-[640px] text-caption">
            <thead>
              <tr className="text-left text-meta text-ink-3">
                <th className="h-8 font-normal">Model</th>
                <th className="h-8 text-right font-normal">Accuracy</th>
                <th className="h-8 text-right font-normal">ROC-AUC</th>
                <th className="h-8 text-right font-normal">Brier</th>
                <th className="h-8 text-right font-normal">Size</th>
                <th className="h-8 text-right font-normal">Cold start</th>
                <th className="h-8 text-right font-normal">Per URL</th>
              </tr>
            </thead>
            <tbody className="tabular">
              {MODELS.map((m) => (
                <tr key={m.name} className={cn("border-t border-line", m.chosen ? "text-ink" : "text-ink-2")}>
                  <td className="h-10 pr-4">
                    <span className="inline-flex items-center gap-2">
                      {m.chosen && <span className="size-2 rotate-45 rounded-[1px] bg-accent" aria-label="Shipped" />}
                      <span className={m.chosen ? "font-medium" : ""}>{m.name}</span>
                    </span>
                  </td>
                  <td className="text-right font-mono">{(m.acc * 100).toFixed(2)}%</td>
                  <td className="text-right font-mono">{m.auc.toFixed(4)}</td>
                  <td className="text-right font-mono">{m.brier.toFixed(4)}</td>
                  <td className="text-right font-mono">{m.size}</td>
                  <td className="text-right font-mono">{m.load}</td>
                  <td className="text-right font-mono">{m.ms.toLocaleString("en-US")} ms</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-3 text-meta text-ink-3">5-fold stratified CV of the shipped model: accuracy 0.9720 ± 0.0016, F1 0.9750 ± 0.0014, ROC-AUC 0.9970 ± 0.0006</p>
        </div>
      </div>
    </div>
  );
}

function Cell({ n, label, strong }: { n: number; label: string; strong?: boolean }) {
  return (
    <div className={cn("flex h-20 flex-col items-center justify-center rounded-sm", strong ? "bg-raised" : "bg-page ring-1 ring-line")}>
      <span className="tabular text-title font-medium text-ink">{n.toLocaleString("en-US")}</span>
      <span className="text-meta text-ink-3">{label}</span>
    </div>
  );
}

/* Data explorer ------------------------------------------------------------------------ */

export function DataExplorer() {
  const [sel, setSel] = useState(IMPORTANCE[0].key);
  const f = IMPORTANCE.find((i) => i.key === sel)!;
  const max = IMPORTANCE[0].imp;
  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <div>
        <div className="mb-3 text-caption text-ink-2">Permutation importance</div>
        <div role="listbox" aria-label="Features" className="flex flex-col">
          {IMPORTANCE.map((i) => (
            <button
              key={i.key}
              role="option"
              aria-selected={sel === i.key}
              onClick={() => setSel(i.key)}
              className={cn("group flex h-10 items-center gap-4 rounded-xs px-2 text-left text-caption transition-colors duration-150", sel === i.key ? "bg-raised" : "hover:bg-wash")}
            >
              <span className={cn("w-32 shrink-0", sel === i.key ? "text-ink" : "text-ink-2")}>{i.label}</span>
              <span className="relative h-1.5 flex-1 rounded-full bg-raised">
                <span className={cn("absolute inset-y-0 left-0 rounded-full", sel === i.key ? "bg-accent" : "bg-ink/25")} style={{ width: `${(i.imp / max) * 100}%` }} />
              </span>
              <span className="w-12 text-right font-mono text-meta text-ink-3 tabular">{i.imp.toFixed(3)}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="flex flex-col justify-center">
        <div className="text-caption text-ink-2">
          <span className="font-mono text-ink">{f.key}</span> by class
        </div>
        {(["legit", "phish"] as const).map((cls) => (
          <div key={cls} className="mt-5">
            <div className="mb-2 flex justify-between text-meta text-ink-3">
              <span>{cls === "legit" ? "Legitimate URLs · 6,157" : "Phishing URLs · 4,898"}</span>
            </div>
            <div className="flex h-8 overflow-hidden rounded-xs">
              {f[cls].map((share, k) =>
                share > 0 ? (
                  <div
                    key={k}
                    className="flex items-center justify-center font-mono text-[11px] transition-[flex-grow] duration-[420ms] ease-out"
                    style={{ flexGrow: share, flexBasis: 0, background: ["#171717", "#a1a1a6", "#e4e4e7"][k], color: k === 0 ? "#fff" : "#171717" }}
                  >
                    {share >= 0.08 ? `${Math.round(share * 100)}%` : ""}
                  </div>
                ) : null,
              )}
            </div>
          </div>
        ))}
        <div className="mt-4 flex gap-5 text-meta text-ink-3">
          {[
            ["#171717", "−1 phishing sign"],
            ["#a1a1a6", "0 suspicious"],
            ["#e4e4e7", "1 legitimate sign"],
          ].map(([c, l]) => (
            <span key={l} className="flex items-center gap-2">
              <span className="size-2.5 rounded-[2px]" style={{ background: c }} />
              {l}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
