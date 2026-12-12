import { Fragment, type ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Pretty-printed JSON with quiet token colours. */
export function Json({ value, className }: { value: unknown; className?: string }) {
  const text = JSON.stringify(value, null, 2);
  const lines = text.split("\n");
  return (
    <pre className={cn("code overflow-auto whitespace-pre text-ink", className)}>
      {lines.map((line, i) => (
        <Fragment key={i}>
          {highlight(line)}
          {"\n"}
        </Fragment>
      ))}
    </pre>
  );
}

const TOKEN = /("(?:\\.|[^"\\])*")(\s*:)?|\b(true|false|null)\b|(-?\d+(?:\.\d+)?(?:e[+-]?\d+)?)/gi;

function highlight(line: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of line.matchAll(TOKEN)) {
    const at = m.index ?? 0;
    if (at > last) out.push(<span key={`p${at}`} className="tok-dim">{line.slice(last, at)}</span>);
    if (m[1]) {
      out.push(
        <span key={`s${at}`} className={m[2] ? "tok-key" : "tok-str"}>
          {m[1]}
        </span>,
      );
      if (m[2]) out.push(<span key={`c${at}`} className="tok-dim">{m[2]}</span>);
    } else if (m[3]) out.push(<span key={`b${at}`} className="tok-bool">{m[3]}</span>);
    else if (m[4]) out.push(<span key={`n${at}`} className="tok-num">{m[4]}</span>);
    last = at + m[0].length;
  }
  if (last < line.length) out.push(<span key="end" className="tok-dim">{line.slice(last)}</span>);
  return out;
}
