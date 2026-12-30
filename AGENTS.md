<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Portfolio Design System & CSS Rules (Mandatory)

Every new project, case study, interactive module, cover screen, or CSS rule in this repository **MUST** obey [DESIGN-SYSTEM.md](./DESIGN-SYSTEM.md) and the tokens defined in [src/app/globals.css](./src/app/globals.css). Never introduce off-system themes, random hex palettes, or ad-hoc fonts.

### Hard CSS & UI Guardrails

1. **Single Source of Tokens (`src/app/globals.css`):**
   - Use Tailwind theme tokens only: surfaces (`bg-page`, `bg-wash`, `bg-raised`, `bg-sunken`), text (`text-ink`, `text-ink-2`, `text-ink-3`), hairlines (`border-line`, `border-line-strong`, `ring-line`, `ring-line-strong`), and semantic states (`positive`, `caution`, `negative`, plus `-soft`).
   - **One hero accent only:** Cobalt (`accent` `#2547f4`, `accent-ink` `#1d3bd6`, `accent-soft` `#eef1fe`). Reserve cobalt for the single focal element, active chart bar, playhead, or primary highlight; keep all non-winning bars/series in neutral graphite steps.
   - **Never** add hue gradients, neon glows, coloured drop shadows, emoji icons, or exclamation marks in UI copy.
2. **Typography & Numbers:**
   - Only `font-sans` (Instrument Sans) and `font-mono` (Geist Mono). Never load extra Google Fonts or external font families for a sub-module.
   - Sentence case everywhere (no ALL-CAPS tracked labels outside code/acronyms). Add `.tabular` (`tabular-nums`) to every number, probability, latency, or counter that changes.
   - Use existing typography components (`Display`, `H2`, `H3`, `Title`, `Lead`, `Body`, `Caption`, `Meta`) and layout wrappers (`Container`, `Section`, `SectionLabel`, `Divider`).
3. **Controls vs. Panels:**
   - Use vendored Liquid Glass controls (`GlassButton`, `GlassActionButton`, `GlassTabs`, `GlassButtonGroup`, `RangeSlider`, `Switch`, `Checkbox`) **for controls only** (`material="tinted"` on white surfaces). Never edit files inside `src/components/liquid-glass/`.
   - Keep cards, canvases, and data panels plain (`bg-page`, `bg-wash`, `ring-1 ring-line`, `rounded-md`/`rounded-xl`) on the 4px spacing grid (`xs 6`, `sm 10`, `md 16`, `lg 20`, `xl 28`; inner radius = outer − padding).
   - Rows of controls share one height (`40px` / `md` or `48px` / `lg`); max one primary button per view.
4. **Motion & Performance:**
   - Animate `color`, `opacity`, and `transform` only (no layout-thrashing `width`/`left` animations in loops; prefer `transform: scaleX()` / `translateX()`).
   - Use `--ease-out` (`cubic-bezier(0.22, 1, 0.36, 1)`) and `--duration-fast` (150ms) / `--duration-base` (200ms) / `--duration-enter` (420ms), or `rizwan-motion` curves where appropriate on motion showcases.
   - Every animated component must respect `prefers-reduced-motion` and `html[data-motion="calm"]`.
5. **Adding a New Project Checklist:**
   - Content & case study: `src/lib/content/projects.ts` (factual claims only—never invent benchmarks or metrics).
   - Cover screen (1280×800): `src/components/screens/<slug>.tsx` + register in `src/components/screens/index.tsx` (or drop `/public/work/<slug>.webp`).
   - Interactive module: dynamic import in `src/components/modules/registry.tsx` (and `src/components/ml/lazy.tsx` + `src/app/lab/page.tsx` if it is an ML playground).
   - Keep project counts in `src/app/page.tsx` and `src/lib/content/profile.ts` in sync.

