import type { Metadata } from "next";
import { Container, Section, SectionLabel } from "@/components/ui/layout";
import { Body, Caption, Display, H2, H3, Lead, Meta, Title } from "@/components/ui/type";
import { Kbd, Method, Stat, Tag, TextLink } from "@/components/ui/bits";
import { BrowserFrame } from "@/components/ui/frame";
import { Json } from "@/components/ui/json";
import { GlassControls } from "@/components/site/system-demo";

export const metadata: Metadata = { title: "Design system", description: "Tokens, type and components behind this portfolio." };

const RAMP = [
  ["page", "#ffffff", "Page"],
  ["wash", "#fafafa", "Wash, alternate sections"],
  ["raised", "#f4f4f5", "Raised, inputs and chips"],
  ["sunken", "#ececee", "Sunken, tracks"],
  ["ink-3", "#737373", "Muted text, meta"],
  ["ink-2", "#525252", "Secondary text"],
  ["ink", "#171717", "Primary text"],
];
const SIGNAL = [
  ["accent", "#2547f4", "The playhead. Primary data, selection, focus"],
  ["accent-ink", "#1d3bd6", "Accent as text on white"],
  ["positive", "#16a34a", "Success, safe"],
  ["caution", "#b45309", "Warnings"],
  ["negative", "#dc2626", "Errors, phishing"],
];
const SPACE = [4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128];
const RADII = [
  ["xs", 6, "Keycaps, tags"],
  ["sm", 10, "Inputs, rows"],
  ["md", 16, "Cards, canvases"],
  ["lg", 20, "Panels, frames"],
  ["xl", 28, "Media tiles"],
];

export default function System() {
  return (
    <>
      <Container className="pt-10 md:pt-16">
        <div className="animate-rise max-w-[44rem]">
          <Meta>Design system · v1</Meta>
          <h1 className="mt-4 text-[2.5rem] leading-[2.75rem] font-[450] tracking-[-0.025em] text-ink md:text-[4rem] md:leading-[4.25rem] md:tracking-[-0.03em]">One timeline, one accent</h1>
          <p className="mt-5 text-lead text-ink-2">
            The tokens and components behind every page here. The world is an editor&apos;s timeline, so the signature is a timecode and a cobalt playhead.
            Everything else stays quiet so the work can be loud.
          </p>
        </div>
        <dl className="mt-12 grid gap-6 border-t border-line pt-8 sm:grid-cols-2 lg:grid-cols-5">
          {[
            ["Product", "A software engineer who ships web, ML and motion"],
            ["Character", "Exact, kinetic, a little warm"],
            ["World", "An editor's timeline: frames, keyframes, a playhead"],
            ["Moments", "The hero reel, ML charts, case-study modules"],
            ["Signature", "Timecodes and the keyframe diamond"],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="text-meta text-ink-3">{k}</dt>
              <dd className="mt-2 text-caption text-ink">{v}</dd>
            </div>
          ))}
        </dl>
      </Container>

      <Section label="Colour" timecode="01" title="A graphite ramp and one cobalt">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-7">
          {RAMP.map(([n, hex, use]) => (
            <Swatch key={n} name={n} hex={hex} use={use} />
          ))}
        </div>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {SIGNAL.map(([n, hex, use]) => (
            <Swatch key={n} name={n} hex={hex} use={use} />
          ))}
        </div>
        <Caption className="mt-6">Hairlines are ink at 8% (line) and 14% (line-strong). No hue gradients, glows or coloured shadows anywhere in the chrome.</Caption>
      </Section>

      <Section label="Type" timecode="02" title="Instrument Sans and Geist Mono" className="border-t border-line">
        <div className="flex flex-col">
          {[
            ["Display", "64 / 68 · 450 · −0.03em", <Display key="d" as="p">Animate the parts in between</Display>],
            ["H2", "40 / 44 · 450 · −0.02em", <H2 key="h2" as="p">Selected work</H2>],
            ["H3", "28 / 34 · 450", <H3 key="h3" as="p">Six years of keyframing, turned into a schema</H3>],
            ["Title", "22 / 28 · 500", <Title key="t" as="p">Real-time phishing detector</Title>],
            ["Lead", "18 / 28 · 400 · ink-2", <Lead key="l">Frontend that tells a story, full-stack systems you can poke at.</Lead>],
            ["Body", "15 / 24 · 400 · ink-2", <Body key="b">Every candidate was scored with 5-fold stratified cross-validation on the same splits.</Body>],
            ["Caption", "13 / 20 · 400 · ink-3", <Caption key="c">Select a table to see its columns and relations</Caption>],
            ["Meta", "12 / 16 · Geist Mono · tabular", <Meta key="m">00:00:12:08 · 2026 · 636 KB</Meta>],
          ].map(([n, spec, el]) => (
            <div key={n as string} className="grid gap-3 border-t border-line py-6 md:grid-cols-[180px_1fr] md:items-baseline">
              <div>
                <div className="text-caption text-ink">{n}</div>
                <div className="font-mono text-meta text-ink-3">{spec}</div>
              </div>
              <div className="min-w-0">{el}</div>
            </div>
          ))}
        </div>
      </Section>

      <Section label="Space and shape" timecode="03" title="A 4px grid, nested radii" className="border-t border-line">
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="flex flex-col gap-2">
            {SPACE.map((s) => (
              <div key={s} className="flex items-center gap-4">
                <span className="w-10 text-right font-mono text-meta text-ink-3">{s}</span>
                <span className="h-3 rounded-[2px] bg-ink/80" style={{ width: s * 2 }} />
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {RADII.map(([n, r, use]) => (
              <div key={n as string}>
                <div className="h-20 bg-raised ring-1 ring-line" style={{ borderRadius: r as number }} />
                <div className="mt-2 text-caption text-ink">
                  {n} · {r}px
                </div>
                <div className="text-meta text-ink-3">{use}</div>
              </div>
            ))}
          </div>
        </div>
        <Caption className="mt-8">Motion uses one curve, cubic-bezier(0.22, 1, 0.36, 1), at 150 ms for feedback, 200 ms for menus and 420 ms for entrances. Only colour, opacity and transform animate.</Caption>
      </Section>

      <Section label="Glass controls" timecode="04" title="Liquid Glass on the controls, plain panels everywhere else" className="border-t border-line bg-wash">
        <div className="rounded-xl border border-line bg-page p-6 md:p-10">
          <GlassControls />
        </div>
      </Section>

      <Section label="Components" timecode="05" title="The pieces every page is built from" className="border-t border-line">
        <div className="grid gap-x-10 gap-y-12 md:grid-cols-2">
          <Spec name="SectionLabel">
            <SectionLabel timecode="01" label="Selected work" />
          </Spec>
          <Spec name="Stat">
            <div className="flex gap-10">
              <Stat value="97.65%" label="Accuracy" />
              <Stat value="12.8 ms" label="Latency" />
            </div>
          </Spec>
          <Spec name="Tag, Kbd, Method">
            <div className="flex flex-wrap items-center gap-3">
              <Tag>Next.js</Tag>
              <Tag>Supabase</Tag>
              <Kbd>⌘</Kbd>
              <Kbd>K</Kbd>
              <Method method="GET" />
              <Method method="POST" />
            </div>
          </Spec>
          <Spec name="TextLink">
            <div className="flex gap-6">
              <TextLink href="/lab">Open the lab</TextLink>
              <TextLink href="https://github.com/rizwanhamka">GitHub</TextLink>
            </div>
          </Spec>
          <Spec name="Json">
            <div className="rounded-sm bg-wash p-4 ring-1 ring-line">
              <Json value={{ label: "phishing", probability: 0.983, calibrated: true }} />
            </div>
          </Spec>
          <Spec name="BrowserFrame">
            <BrowserFrame url="rizwanhamka.dev">
              <div className="grid h-32 place-items-center bg-wash text-caption text-ink-3">Any screen, scaled to fit</div>
            </BrowserFrame>
          </Spec>
        </div>
        <Caption className="mt-10">
          Source: src/app/globals.css for tokens, src/components/ui for primitives. The rules are adapted from unslop by Damir Sokolovsky (CC BY 4.0); the glass
          is Liquid Glass UI by Bilal Gürsen (MIT).
        </Caption>
      </Section>
    </>
  );
}

function Swatch({ name, hex, use }: { name: string; hex: string; use: string }) {
  return (
    <div>
      <div className="h-20 rounded-md ring-1 ring-line" style={{ background: hex }} />
      <div className="mt-2 flex items-baseline justify-between gap-2">
        <span className="text-caption text-ink">{name}</span>
        <span className="font-mono text-meta text-ink-3">{hex}</span>
      </div>
      <div className="text-meta text-ink-3">{use}</div>
    </div>
  );
}

function Spec({ name, children }: { name: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-4 border-t border-line pt-5">
      <span className="font-mono text-meta text-ink-3">{name}</span>
      {children}
    </div>
  );
}
