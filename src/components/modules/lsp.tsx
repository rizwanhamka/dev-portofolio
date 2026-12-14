"use client";

import { useState } from "react";
import { Check, X } from "lucide-react";
import { Switch } from "@/components/liquid-glass/controls/Switch";
import { cn } from "@/lib/cn";

/*
 * The certification flow and the rules the platform enforces on the server,
 * taken from the repo's docs/alur-bisnis.md (the single source the admin page renders).
 */

const STAGES = [
  { k: "FR.APL.01", who: "Asesi → Admin", what: "The candidate applies, an admin verifies", rule: "Only candidates invited to the event can apply" },
  { k: "Plotting", who: "Admin", what: "Event, examining assessor and exam time are set", rule: "The assessor's field must match the scheme, and they cannot be Validator or Technical Committee in the same event" },
  { k: "FR.APL.02", who: "Asesi", what: "Self-assessment", rule: "Locks once the exam window has passed; every later form stays locked until this one is signed" },
  { k: "Pre-assessment", who: "Asesi & Asesor", what: "FR.AK.07, FR.AK.01 and the pre-exam consultation", rule: "Locked on the server until FR.APL.02 is sent" },
  { k: "Assessment", who: "Asesi & Asesor", what: "IA.01 to IA.11 forms, per the event's instruments", rule: "IA questions open only inside the candidate's exam window" },
  { k: "Assessor decision", who: "Asesor", what: "FR.AK.02 recommendation, FR.AK.05 report, FR.AK.06 review", rule: "All three are mandatory and signed before the plenary" },
  { k: "File review", who: "Technical Committee", what: "Members agree or disagree with each assessor decision", rule: "A member never reviews a candidate they examined" },
  { k: "Plenary", who: "Committee chair", what: "The official decision per candidate, with minutes", rule: "Once per event, and only when every participant's file is complete" },
  { k: "After plenary", who: "Admin & Asesi", what: "Official result, a 3-day appeal window, certificate", rule: "The competence letter waits for the plenary when the event requires one" },
];

export function LspFlow() {
  const [i, setI] = useState(2);
  const s = STAGES[i];
  return (
    <div className="flex flex-col gap-6">
      <ol className="grid grid-cols-3 gap-2 sm:grid-cols-9" aria-label="Certification stages">
        {STAGES.map((x, k) => (
          <li key={x.k}>
            <button
              onClick={() => setI(k)}
              aria-current={k === i ? "step" : undefined}
              className={cn(
                "flex h-full w-full flex-col items-start gap-2 rounded-sm p-3 text-left ring-1 transition-colors duration-150",
                k === i ? "bg-ink text-white ring-ink" : k < i ? "bg-raised text-ink ring-line" : "bg-page text-ink-2 ring-line hover:bg-wash",
              )}
            >
              <span className={cn("font-mono text-[11px]", k === i ? "text-white/60" : "text-ink-3")}>{String(k + 1).padStart(2, "0")}</span>
              <span className="text-[13px] leading-[17px]">{x.k}</span>
            </button>
          </li>
        ))}
      </ol>
      <div className="grid gap-6 rounded-md bg-wash p-6 ring-1 ring-line md:grid-cols-3">
        <div>
          <div className="text-meta text-ink-3">Who</div>
          <div className="mt-1 text-body text-ink">{s.who}</div>
        </div>
        <div>
          <div className="text-meta text-ink-3">What happens</div>
          <div className="mt-1 text-body text-ink">{s.what}</div>
        </div>
        <div>
          <div className="text-meta text-ink-3">Rule the server enforces</div>
          <div className="mt-1 text-body text-ink">{s.rule}</div>
        </div>
      </div>
    </div>
  );
}

/* Plenary readiness: the three tiers from alur-bisnis.md §5 ------------------------------- */

const DOCS = ["FR.AK.02", "FR.AK.05", "FR.AK.06"] as const;

export function LspPleno() {
  const [apl02, setApl02] = useState(true);
  const [waiting, setWaiting] = useState(false);
  const [signed, setSigned] = useState<Record<string, boolean>>({ "FR.AK.02": true, "FR.AK.05": false, "FR.AK.06": true });
  const [roles, setRoles] = useState({ validator: false, komite: false });

  const missing = DOCS.filter((d) => !signed[d]);
  const tier = !apl02 || waiting ? "out" : missing.length ? "held" : "ready";
  const conflict = roles.validator || roles.komite;

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="flex flex-col gap-5">
        <div className="text-caption text-ink-2">One candidate in an event</div>
        <Toggle label="FR.APL.02 sent" on={apl02} set={setApl02} />
        <Toggle label="Waiting for a new exam slot" on={waiting} set={setWaiting} />
        <div className="border-t border-line pt-4 text-meta text-ink-3">Signed by the assessor</div>
        {DOCS.map((d) => (
          <Toggle key={d} label={d} on={signed[d]} set={(v) => setSigned((x) => ({ ...x, [d]: v }))} mono />
        ))}
        <div
          className={cn(
            "rounded-md p-5 ring-1",
            tier === "ready" ? "bg-positive-soft ring-positive/20" : tier === "held" ? "bg-caution-soft ring-caution/20" : "bg-raised ring-line",
          )}
          aria-live="polite"
        >
          <div className={cn("text-title font-medium", tier === "ready" ? "text-positive" : tier === "held" ? "text-caution" : "text-ink")}>
            {tier === "ready" ? "Ready for the plenary" : tier === "held" ? "In the plenary, but it is held" : "Not in this plenary"}
          </div>
          <p className="mt-1 text-caption text-ink-2">
            {tier === "ready"
              ? "Every required document is signed. The chair can submit, once per event."
              : tier === "held"
                ? `The plenary page lists the missing ${missing.join(", ")} and names the assessor, so the chair knows whom to call.`
                : "Shown separately, outside review and progress counts. The admin reschedules them into another event of the same scheme."}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-5">
        <div className="text-caption text-ink-2">Assign the examining assessor a second role in the same event</div>
        <Toggle label="Also Validator" on={roles.validator} set={(v) => setRoles((r) => ({ ...r, validator: v }))} />
        <Toggle label="Also Technical Committee" on={roles.komite} set={(v) => setRoles((r) => ({ ...r, komite: v }))} />
        <div className="rounded-md bg-page p-4 font-mono text-[12px] ring-1 ring-line" aria-live="polite">
          {conflict ? (
            <span className="flex items-start gap-2 text-negative">
              <X size={14} strokeWidth={2} className="mt-0.5 shrink-0" />
              422 · The examining assessor cannot be {roles.validator && roles.komite ? "Validator or Technical Committee" : roles.validator ? "Validator" : "Technical Committee"} in the same event
            </span>
          ) : (
            <span className="flex items-start gap-2 text-positive">
              <Check size={14} strokeWidth={2} className="mt-0.5 shrink-0" />
              200 · Assignment saved
            </span>
          )}
        </div>
        <p className="text-caption text-ink-3">
          The same check runs when roles are set, at plotting and when a candidate moves event, so separation of duties holds on every path, not just in one form.
        </p>
      </div>
    </div>
  );
}

function Toggle({ label, on, set }: { label: string; on: boolean; set: (v: boolean) => void; mono?: boolean }) {
  return (
    <div className="flex min-h-10 items-center">
      <Switch label={label} checked={on} onChange={set} size="sm" color="#2547f4" />
    </div>
  );
}
