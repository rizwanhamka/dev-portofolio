# Design system

Live version: `/system` on the running site.

## Direction

| | |
| --- | --- |
| Product | A software engineer who ships web platforms, ML tools and motion work |
| Character | Exact, kinetic, a little warm |
| World | An editor's timeline: frames, keyframes, a playhead |
| Moments | The hero reel, the ML charts, the case-study modules |
| Signature | Timecodes (`00:00:12:08`) and the cobalt keyframe diamond |

Rules are adapted from [unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky (CC BY 4.0).
Glass controls are [Liquid Glass UI](https://liquidglass.onemorethink.dev) by Bilal Gürsen (MIT), vendored verbatim in `src/components/liquid-glass/`. Never edit those files; style them only through props, `className` and `--glass-tint`.

## Tokens (`src/app/globals.css`)

**Colour.** One graphite ramp: `page #fff`, `wash #fafafa`, `raised #f4f4f5`, `sunken #ececee`, `ink #171717`, `ink-2 #525252`, `ink-3 #737373`, hairlines `line` (ink 8%) and `line-strong` (ink 14%). One accent, `accent #2547f4` (`accent-ink #1d3bd6` as text). Semantic: `positive`, `caution`, `negative`, each with a `-soft` background.

**Type.** Instrument Sans for everything, Geist Mono for timecodes, figures and meta. Weights 400–500 (450 for headlines). Sizes: `meta 12`, `caption 13`, `body 15`, `lead 18`, `title 22`, `h3 28`, `h2 40`, `display 64`. Sentence case, no uppercase tracked labels, `tabular` on every number that changes.

**Space.** 4px grid: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128. Sections 80–128 apart.

**Radius.** `xs 6` keycaps and tags, `sm 10` inputs and rows, `md 16` cards and canvases, `lg 20` panels, `xl 28` media tiles. Inner radius = outer − padding.

**Motion.** One curve `cubic-bezier(0.22, 1, 0.36, 1)`; 150 ms feedback, 200 ms menus, 420 ms entrances. Animate colour, opacity and transform only. One entrance per page (`animate-rise`). Everything respects `prefers-reduced-motion`.

## Components

| Where | Component | Use |
| --- | --- | --- |
| `ui/type.tsx` | `Display`, `H2`, `H3`, `Title`, `Lead`, `Body`, `Caption`, `Meta` | Every piece of text |
| `ui/layout.tsx` | `Container`, `Section`, `SectionLabel`, `Divider` | Page structure. `Section` registers a keyframe on the dock |
| `ui/button.tsx` | `ButtonLink` (`primary`, `secondary`, `accent`; `md` 40, `lg` 48) | Links that look like buttons, on tinted glass |
| `ui/bits.tsx` | `Tag`, `Dot`, `Kbd`, `TextLink`, `Stat`, `Panel`, `Method` | Small pieces |
| `ui/frame.tsx` | `ScaledScreen`, `BrowserFrame` | Show a 1280×800 screen at any width |
| `ui/json.tsx` | `Json` | Highlighted JSON for API demos |
| Liquid Glass | `GlassButton`, `GlassActionButton`, `GlassTabs`, `GlassButtonGroup`, `RangeSlider`, `Switch`, `Checkbox`, `GlassToaster` | Controls only. Panels stay plain |
| `site/nav.ts` | `NAV` | The site's sections. The header (lg and up) and the dock read the same list |
| `site/palette.tsx` | `Palette`, opened by `openPalette()`, ⌘K or `/` | Search projects, skills and pages; contact actions. Its code loads on first open |
| `lib/role-filter.ts` | `showRole(role, navigate)` | Filter the work grid by role from anywhere; `?role=` keeps the view shareable |

Pages a recruiter reaches for: `/resume` (prints to two A4 pages without the site chrome), the "In short" box and "Try it on this page" links at the top of each case study, and the "Hiring for" chips under the hero.

## Rules of thumb

- Glass on controls, plain panels everywhere else. On white, use `material="tinted"`.
- One primary button per view. Rows of controls share one height (40 or 48).
- One accent per chart: the thing that matters is cobalt, the rest are neutral steps.
- No hue gradients, glows, coloured shadows, emoji or exclamation marks in the interface.
- Copy says what the thing does, in plain words, without a trailing period on short strings.
