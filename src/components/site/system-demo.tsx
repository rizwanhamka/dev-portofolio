"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { GlassActionButton, GlassButton, GlassTabs } from "@/components/liquid-glass";
import { RangeSlider } from "@/components/liquid-glass/controls/RangeSlider";
import { Switch } from "@/components/liquid-glass/controls/Switch";
import { Checkbox } from "@/components/liquid-glass/controls/Checkbox";
import { toast } from "@/components/liquid-glass/glass-toast";

/** Live glass controls for the design-system page. */
export function GlassControls() {
  const [tab, setTab] = useState("week");
  const [v, setV] = useState(64);
  const [on, setOn] = useState(true);
  const [ck, setCk] = useState(true);
  return (
    <div className="grid gap-10 md:grid-cols-2">
      <Row label="Buttons · tinted glass, md 40 / lg 48">
        <div className="flex flex-wrap items-center gap-2">
          <GlassButton material="tinted" size="lg" className="bg-ink text-white" icon={<ArrowRight size={16} strokeWidth={1.5} />}>
            Primary
          </GlassButton>
          <GlassButton material="tinted" size="lg" className="bg-raised text-ink">
            Secondary
          </GlassButton>
          <GlassButton material="tinted" size="lg" className="bg-accent text-white" onClick={() => toast.success("Saved", { description: "Toasts use the same glass" })}>
            Show toast
          </GlassButton>
        </div>
      </Row>
      <Row label="Action button · shows async work on the glass">
        <GlassActionButton material="tinted" size="lg" className="bg-ink text-white" pendingLabel="Deploying" successLabel="Deployed" resetAfter={1500} onAction={() => new Promise((r) => setTimeout(r, 900))}>
          Deploy
        </GlassActionButton>
      </Row>
      <Row label="Tabs · filters and segmented choices">
        <GlassTabs
          aria-label="Range"
          value={tab}
          onValueChange={(x) => x && setTab(x)}
          options={[
            { value: "day", label: "Day" },
            { value: "week", label: "Week" },
            { value: "month", label: "Month" },
          ]}
        />
      </Row>
      <Row label="Slider · parameters in the lab">
        <div className="max-w-80">
          <RangeSlider label="Learning rate, %" value={v} onChange={setV} size="sm" color="#2547f4" />
        </div>
      </Row>
      <Row label="Switch and checkbox">
        <div className="flex flex-wrap items-center gap-8">
          <Switch label="Residuals" checked={on} onChange={setOn} size="sm" color="#2547f4" />
          <Checkbox label="Show test points" checked={ck} onChange={setCk} size="sm" color="#2547f4" />
        </div>
      </Row>
    </div>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-4 border-t border-line pt-5">
      <span className="text-caption text-ink-2">{label}</span>
      {children}
    </div>
  );
}
