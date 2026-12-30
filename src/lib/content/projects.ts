// Every project, and the story each case study tells.
// Facts come from the CV, the repositories, the project folders and the live sites.
// Anything marked `// TODO(real)` is still a stand-in to replace.

import type { RequirementProofItem } from "@/components/modules/suitmedia-proof";

export type Track = "frontend" | "fullstack" | "ml" | "motion";

export const TRACKS: { value: Track | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "frontend", label: "Frontend" },
  { value: "fullstack", label: "Full-stack" },
  { value: "ml", label: "ML & AI" },
];

export const TRACK_LABEL: Record<Track, string> = {
  frontend: "Frontend",
  fullstack: "Full-stack",
  ml: "ML & AI",
  motion: "Motion",
};

export type ModuleKey =
  | "suitmedia-bff"
  | "suitmedia-ui"
  | "motionit-editor"
  | "cv-audit"
  | "phishing-lab"
  | "model-eval"
  | "data-explorer"
  | "api-predict"
  | "bem-roles"
  | "erd-bem"
  | "perantara-realms"
  | "component-system"
  | "pipeline"
  | "erd-library"
  | "chiffon-branch"
  | "api-chiffon"
  | "lsp-flow"
  | "lsp-pleno"
  | "borrowing-flow"
  | "erd-silaboe"
  | "api-satusehat"
  | "architecture-yayasan"
  | "erd-yayasan"
  | "api-yayasan"
  | "chat-idmc"
  | "lsp-schemes"
  | "hana-chat"
  | "architecture-hana"
  | "erd-hana"
  | "signforge-demo"
  | "gempa-live"
  | "gempa-pipeline"
  | "digit-lab";

export type Shot = { src: string; label: string; url?: string; frame?: "browser" | "plain" | "portrait" };

export type Block =
  | { type: "chapter"; label: string; title: string; body: string[]; takeaway?: string }
  | { type: "module"; module: ModuleKey; title: string; caption: string }
  | { type: "gallery"; title: string; caption: string; shots: Shot[] }
  | { type: "facts"; items: { value: string; label: string }[] }
  | { type: "list"; label: string; title: string; items: { title: string; body: string }[] }
  | { type: "code"; label: string; title: string; files: RequirementProofItem[] };

export type Project = {
  slug: string;
  title: string;
  kind: string;
  client: string;
  year: string;
  role: string;
  tracks: Track[];
  stack: string[];
  summary: string;
  /** Three lines a recruiter can read in ten seconds: what it does, scale, the hard part */
  outcomes?: string[];
  links: { label: string; href: string }[];
  privateNote?: string;
  story: Block[];
};

export const projects: Project[] = [
  {
    slug: "suitmedia-ideas",
    title: "Suitmedia Ideas",
    kind: "Design system, BFF proxy & editorial list",
    client: "Suitmedia · SuitSchool 2026",
    year: "2026",
    role: "Frontend & BFF engineer",
    tracks: ["frontend", "fullstack"],
    stack: ["Next.js 16", "TypeScript", "Tailwind CSS v4", "Zod", "SWR Cache", "CSP"],
    summary: "Editorial listing platform with a three-tier design system, scroll-aware header, CMS-ready slanted parallax banner, URL-synced pagination and a hardened BFF proxy",
    outcomes: [
      "Three-tier CSS token system aligned with Suitmedia's Inter Variable typography and #FF6700 palette",
      "Hardened /api/ideas BFF proxy with Zod validation, payload projection (~91% smaller), 60s/300s SWR caching, rate limiting and CSP headers",
      "Refresh-safe URL state (?page, ?size, ?sort) with automatic out-of-range page clamping and lazy-loaded 3:2 WebP cards",
    ],
    links: [
      { label: "Live site (Vercel)", href: "https://project-test-ahmad-rizwan.vercel.app/" },
      { label: "Custom domain", href: "https://suitmedia-ideas.rizwanworks.site/" },
      { label: "GitLab repo", href: "https://gitlab.com/rizwanhamka/project-test-ahmad-rizwan" },
    ],
    story: [
      {
        type: "chapter",
        label: "Design system",
        title: "Starting from the live site with Font Ninja, not guessing tokens",
        body: [
          "Before writing any component, I audited the live `suitmedia.com/ideas` page using **Font Ninja** and DOM inspection. That confirmed the brand uses ==Inter (Variable, Medium & SemiBold)== for navigation and controls, paired with #FF6700 primary orange and neutral surfaces (#F9F9F9, #F2F2F2, #E5E7EB), while the editorial card dates and titles in the brief use ==Roboto Condensed==.",
          "I encoded those findings into a **three-tier CSS variable system** (primitive palette, semantic tokens, and component radii/shadows) in `tokens.css`, then wired up the official `site-logo.webp` and a square-padded **64×64** `icon.png` / `favicon.ico` so the brand identity stays consistent across every viewport.",
        ],
        takeaway: "Why this matters for HR & teams: Tokens are centralized in tokens.css instead of scattered hex codes, so rebranding or scaling to new Suitmedia pages takes minutes.",
      },
      {
        type: "gallery",
        title: "Font Ninja inspection on suitmedia.com/ideas",
        caption: "Live typography audit confirming Inter Variable (Medium & SemiBold) directly on the production Suitmedia Ideas page",
        shots: [
          { src: "/gallery/suitmedia-fontninja.webp", label: "Font Ninja on suitmedia.com/ideas", frame: "plain" },
        ],
      },
      {
        type: "chapter",
        label: "Upstream audit & fallback",
        title: "Handling 403 upstream media with Real-ESRGAN and WebP",
        body: [
          "All post data (==274 live articles==, titles, dates, slugs, pagination metadata, and sorting) is fetched live from `https://suitmedia-backend.suitdev.com/api/ideas`. However, auditing the returned `small_image` and `medium_image` URLs on `assets.suitdev.com` showed CloudFront/S3 returning ==HTTP 403 AccessDenied XML==.",
          "Instead of shipping broken image icons or leaving blank gray boxes, `IdeaCard` still **attempts the live API URL first** and falls back cleanly on `onError` to cropped reference frames upscaled with **Real-ESRGAN** and compressed to **WebP**. If Suitmedia re-opens public read access on S3 later, live API thumbnails appear automatically with zero code changes.",
        ],
        takeaway: "Why this matters for HR & teams: Diagnosed the root cause at the HTTP/S3 layer instead of hacking around it, while keeping the live UI resilient and polished.",
      },
      {
        type: "gallery",
        title: "Real-ESRGAN & WebP fallback pipeline",
        caption: "Reference crops from the brief upscaled with Real-ESRGAN and converted to lightweight WebP for 403 upstream media resilience",
        shots: [
          { src: "/gallery/suitmedia-fallback.webp", label: "Screenshot upscaled via Real-ESRGAN to WebP", frame: "plain" },
        ],
      },
      {
        type: "facts",
        items: [
          { value: "274", label: "Live ideas paginated across 10, 20, or 50 per page" },
          { value: "91%", label: "Payload reduction by projecting list fields in BFF" },
          { value: "60s / 300s", label: "CDN & browser SWR cache-control policy" },
          { value: "90 req/m", label: "Sliding-window IP rate limit on /api/ideas" },
        ],
      },
      {
        type: "chapter",
        label: "Fast & safe BFF",
        title: "Why a Next.js Route Handler sits in front of the Laravel API",
        body: [
          "Calling the upstream API directly from the browser hits **CORS restrictions** and pulls megabytes of unused HTML article bodies on every page change. Placing `/api/ideas` in Next.js App Router solves both: it validates `page`, `size` (strictly ==10, 20, or 50==), and `sort` (`-published_at` or `published_at`) with **Zod**, strips the heavy `content` field (==~91% smaller payload==), caches responses with `stale-while-revalidate`, and protects the endpoint with a **per-IP sliding-window rate limiter**.",
        ],
        takeaway: "Why this matters for HR & teams: Treats a frontend test like production software—input validation, response caching, rate limiting, and CSP headers included by default.",
      },
      {
        type: "module",
        module: "suitmedia-bff",
        title: "Probe the BFF proxy, Zod gate and payload projection",
        caption: "Switch page sizes (including an invalid 99), sort order, page clamping, and HTML stripping to inspect how /api/ideas validates and caches responses",
      },
      {
        type: "chapter",
        label: "Motion & URL state",
        title: "Scroll-aware header, CMS-ready slanted banner and reload persistence",
        body: [
          "The fixed header **hides when scrolling down** and **reappears on scroll up** with an ==85% translucent backdrop blur==. Below it, the banner uses an **SVG wedge overlay** for its diagonal cut so CMS editors can swap any image without editing the asset, paired with `requestAnimationFrame` pure `translate3d` parallax (==+0.60y background vs -0.25y text==) and `prefers-reduced-motion` support.",
          "Every filter, sort, and page change syncs to URL query parameters (`?page`, `?size`, `?sort`) so refreshing the browser **never resets the user's position**, and out-of-range pages (such as `?page=99&size=50`) **clamp automatically** to the last valid page.",
        ],
        takeaway: "Why this matters for HR & teams: Zero layout shift, zero white scroll gaps, keyboard-accessible custom dropdowns, and shareable bookmarkable URLs.",
      },
      {
        type: "module",
        module: "suitmedia-ui",
        title: "Scrub scrollY to test header states and banner parallax",
        caption: "Simulates scroll direction, header transparency, image/text parallax offsets, and reduced-motion compliance",
      },
      {
        type: "list",
        label: "For HR & tech leads",
        title: "Engineering decisions behind the checklist",
        items: [
          { title: "Design system before UI", body: "Three-tier CSS tokens in tokens.css aligned with Font Ninja inspection, avoiding hardcoded hex values across components" },
          { title: "Security headers & input validation", body: "Content-Security-Policy, X-Frame-Options: DENY, X-Content-Type-Options: nosniff, Referrer-Policy, Zod query validation, and IP rate limiting" },
          { title: "Resilient media & WebP optimization", body: "Consistent 3:2 aspect ratio, loading=\"lazy\", 3-line ellipsis, and Real-ESRGAN WebP fallbacks when upstream S3 returns 403" },
          { title: "Accessible custom controls", body: "Replaced inconsistent native select double-arrows with a keyboard-navigable PillSelect (ArrowUp, ArrowDown, Escape) and reduced-motion guards" },
        ],
      },
      {
        type: "code",
        label: "Visual & code proof",
        title: "Every requirement (1–5) answered visually and in code",
        files: [
          {
            id: "header",
            number: "01",
            title: "Header",
            status: "done",
            statusLabel: "Done",
            bullets: [
              {
                requirement: "Fixed position: hide on scroll down, show on scroll up with slightly transparent background",
                visualAnswer: "Scroll listener tracks delta Y; slides out with -translate-y-full when scrolling down and returns with bg-[var(--color-header-transparent)] + backdrop-blur-sm when scrolling up.",
              },
              {
                requirement: "Active state menu matches the currently visited page",
                visualAnswer: "usePathname() matches /work, /about, /services, /ideas (plus /), /careers, and /contact, rendering a white bottom bar under the active item.",
              },
            ],
            path: "src/components/layout/SiteHeader.tsx",
            code: `if (currentY <= 72) setIsVisible(true);
else if (delta > 6) setIsVisible(false);
else if (delta < -6) setIsVisible(true);

const bgClass = isScrolled
  ? "bg-[var(--color-header-transparent)] backdrop-blur-sm"
  : "bg-[var(--color-header-solid)]";`,
          },
          {
            id: "banner",
            number: "02",
            title: "Banner",
            status: "done",
            statusLabel: "Done",
            bullets: [
              {
                requirement: "CMS-updatable image without editing the asset to create the slanted bottom edge",
                visualAnswer: "Image path lives in src/config/banner.ts; a white SVG <polygon points=\"0,100 100,0 100,100\" /> creates the diagonal cut cleanly over any uploaded image.",
              },
              {
                requirement: "Parallax effect between image and text on scroll",
                visualAnswer: "requestAnimationFrame drives pure translate3d(+0.60y on image, -0.25y on text) while respecting prefers-reduced-motion.",
              },
            ],
            path: "src/components/ideas/IdeasBanner.tsx",
            code: `const y = Math.max(0, window.scrollY);
imageRef.current.style.transform = \`translate3d(0, \${y * 0.6}px, 0)\`;
textRef.current.style.transform = \`translate3d(0, \${-y * 0.25}px, 0)\`;

<svg viewBox="0 0 100 100" preserveAspectRatio="none">
  <polygon points="0,100 100,0 100,100" fill="#ffffff" />
</svg>`,
          },
          {
            id: "list",
            number: "03",
            title: "List Post",
            status: "done",
            statusLabel: "Done",
            bullets: [
              {
                requirement: "Sort (Newest/Oldest only), Show per page [10, 20, 50], item range status, and reload persistence",
                visualAnswer: "Custom PillSelect controls update URL query params (?page, ?size, ?sort) so refreshing keeps the exact page, size, and sort order; out-of-range pages clamp automatically.",
              },
              {
                requirement: "Consistent thumbnail ratio, lazy loading, and 3-line max title with ellipsis",
                visualAnswer: "Every card uses aspect-[3/2], loading=\"lazy\" + decoding=\"async\", .line-clamp-3-strict, and falls back to Real-ESRGAN WebP assets when upstream S3 returns 403.",
              },
            ],
            path: "src/components/ideas/IdeasListClient.tsx & IdeaCard.tsx",
            code: `const params = new URLSearchParams(searchParams.toString());
params.set("page", String(next.page ?? page));
params.set("size", String(next.size ?? size)); // [10, 20, 50]
params.set("sort", next.sort ?? sort); // -published_at | published_at
router.replace(\`\${pathname}?\${params.toString()}\`, { scroll: false });

<Image src={imgSrc} alt={item.title} fill loading="lazy"
  onError={() => setImgSrc(fallbackImage)} />
<h2 className="line-clamp-3-strict">{item.title}</h2>`,
          },
          {
            id: "api",
            number: "04",
            title: "API Proxy",
            status: "done",
            statusLabel: "Done",
            bullets: [
              {
                requirement: "Proxy to https://suitmedia-backend.suitdev.com/api/ideas with page[number], page[size], append[], and sort",
                visualAnswer: "Next.js Route Handler /api/ideas validates params with Zod, strips heavy HTML content (-91% payload), caches via SWR (60s/300s), and enforces 90 req/min rate limiting.",
              },
            ],
            path: "src/app/api/ideas/route.ts",
            code: `upstreamParams.set("page[number]", String(page));
upstreamParams.set("page[size]", String(size));
upstreamParams.append("append[]", "small_image");
upstreamParams.append("append[]", "medium_image");
upstreamParams.set("sort", sort);

return NextResponse.json({ data: projectedData, meta }, {
  headers: {
    "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
  },
});`,
          },
          {
            id: "deliverable",
            number: "05",
            title: "Deliverable",
            status: "done",
            statusLabel: "Done",
            bullets: [
              {
                requirement: "Deploy to cloud server & share source code on GitLab repository",
                visualAnswer: "Deployed to Vercel (project-test-ahmad-rizwan.vercel.app & suitmedia-ideas.rizwanworks.site) and pushed to GitLab (gitlab.com/rizwanhamka/project-test-ahmad-rizwan) with active security headers.",
              },
            ],
            path: "package.json & next.config.ts",
            code: `// Deliverable URLs:
// Url repository = gitlab.com/rizwanhamka/project-test-ahmad-rizwan
// Url deployment = project-test-ahmad-rizwan.vercel.app
// Custom domain  = suitmedia-ideas.rizwanworks.site`,
          },
        ],
      },
    ],
  },
  {
    slug: "motion-it",
    title: "Motion It!",
    kind: "Agent-native 2D animation studio",
    client: "Personal product",
    year: "2026",
    role: "Full-stack & ML engineer",
    tracks: ["fullstack", "ml", "frontend"],
    stack: ["React 19", "PixiJS v8", "TypeScript", "Zustand", "Node.js", "Zod", "fflate", "ag-psd", "Python", "Vitest"],
    summary: "A file-first animation studio where people and coding agents edit the same schema-validated JSON",
    outcomes: [
      "People and coding agents edit the same schema-validated JSON, so an agent's change is a reviewable patch",
      "12-package monorepo with 61 Vitest tests, rigging with 2-bone IK and FABRIK",
      "Round-trips to After Effects 2026 through a .jsx export and a live bridge",
    ],
    links: [{ label: "GitHub", href: "https://github.com/rizwanhamka" }], // TODO(real): repo URL
    story: [
      {
        type: "chapter",
        label: "Why",
        title: "Six years of keyframing by hand, turned into a schema",
        body: [
          "After 500+ motion jobs I know which parts of a 2D rig are craft and which are chores. Motion It! keeps every scene, rig and keyframe as plain JSON on disk, strictly parsed by Zod. A person in the studio, a script or a coding agent like Claude Code can edit the same project, and the studio always knows whether the result is valid.",
          "The studio is React 19 with PixiJS v8 for the viewport and Zustand for state and undo history. A Node.js CLI watches the project folder and streams changes over SSE, so the canvas live-reloads while an agent works, and edits in the UI are written back to disk.",
        ],
      },
      {
        type: "gallery",
        title: "The studio, with the PIONIR mascots rigged",
        caption: "Screens from the real build: 88 layers across three characters, keyframes per joint and the graph editor",
        shots: [
          { src: "/gallery/motionit-1.webp", label: "Viewport and timeline", frame: "plain" },
          { src: "/gallery/motionit-2.webp", label: "Graph editor", frame: "plain" },
        ],
      },
      {
        type: "facts",
        items: [
          { value: "61", label: "Vitest tests passing across 14 files" },
          { value: "12", label: "Workspace packages in the monorepo" },
          { value: "AE 2026", label: "Round-trip .jsx export with live bridge" },
          { value: ".motionit", label: "Single-file ZIP projects, zero missing assets" },
        ],
      },
      {
        type: "module",
        module: "motionit-editor",
        title: "Ask for a motion, read the patch, then let it play",
        caption: "A simplified planner. In the studio, planMotionFromPrompt writes a MotionPatch and the gate validates it before it reaches the timeline",
      },
      {
        type: "list",
        label: "Rigging",
        title: "What the rig can do",
        items: [
          { title: "2-bone IK and FABRIK", body: "Analytical IK with joint limits and integrity checks, generated from the scene hierarchy" },
          { title: "2.5D spherical heads", body: "Live2D-style head turns with blink scale and ear counter-parallax" },
          { title: "Puppet pin mesh", body: "Rigid moving least squares on a 12×12 mesh for hair and ribbon sway, exported as AE FreePin3" },
          { title: "Semantic import", body: "PSD, AI, SVG and PNG layers parsed into tagged nodes with automatic role detection" },
          { title: "Agent tooling", body: "inspect, plan, patch, validate, export-ae, pack and unpack from the CLI" },
          { title: "Render performance", body: "On-demand rendering, a frame cache with a 1.5 GB cap and a viewport stats HUD" },
        ],
      },
      {
        type: "chapter",
        label: "Computer vision",
        title: "A visual gate that watches every frame",
        body: [
          "Generated motion fails in ways people notice at once: a seam opens at the elbow, a face colour bleeds, a limb changes volume, a hand jitters. review_animation.py renders the sequence and checks each failure mode frame by frame with NumPy, SciPy and PIL, before anything is exported.",
        ],
      },
      {
        type: "module",
        module: "cv-audit",
        title: "Temporal jitter, frame by frame",
        caption: "Scrub the sequence. Frames above the threshold get flagged before export. Sample run",
      },
    ],
  },
  {
    slug: "phishing-detector",
    title: "Real-time phishing detector",
    kind: "ML model, REST API and Chrome extension",
    client: "Data Mining & Model Deployment, UGM",
    year: "2026",
    role: "ML engineer & full-stack",
    tracks: ["ml", "fullstack"],
    stack: ["Python", "scikit-learn", "Pandas", "joblib", "Flask", "Hugging Face Spaces", "Chrome Extension", "Vercel"],
    summary: "A calibrated model that checks a link in 12.8 ms, served from Flask to a browser extension",
    outcomes: [
      "97.65% accuracy and ROC-AUC 0.9975 on 2,211 held-out URLs",
      "Picked the model that fits a browser: 262× smaller and 77× faster than the ensemble",
      "Deployed as a Flask API on Hugging Face Spaces and used by a Chrome extension",
    ],
    links: [
      { label: "Live app", href: "https://phising-detector-ugm.vercel.app" },
      { label: "API on Hugging Face", href: "https://huggingface.co/spaces/riizwnn/phising-detector-api" },
    ],
    story: [
      {
        type: "chapter",
        label: "Problem",
        title: "Accuracy is not enough when the model lives in a browser",
        body: [
          "The course notebook served a decision tree for liver disease through a Flask form. I moved the same deployment ideas to a real problem: an extension that checks every tab you open against the UCI Phishing Websites dataset, 11,055 URLs described by 30 features of the URL, its SSL certificate, DNS and the page itself.",
          "A browser extension changes what good means. The model has to be small enough to ship, fast enough to answer before the page settles, and calibrated, because the confidence it returns decides the warning people see.",
        ],
      },
      {
        type: "gallery",
        title: "The app people use",
        caption: "Puffi checks the link in four steps, then shows the chance it is phishing and why",
        shots: [{ src: "/gallery/phishing-1.webp", label: "phising-detector-ugm.vercel.app", url: "phising-detector-ugm.vercel.app", frame: "browser" }],
      },
      {
        type: "module",
        module: "phishing-lab",
        title: "Check a link the way the extension does",
        caption: "Each check goes to the deployed model on Hugging Face Spaces, which extracts the 30 features, including SSL, DNS and WHOIS, and scores them. If the Space is asleep, an in-browser estimate stands in and says so",
      },
      {
        type: "chapter",
        label: "Modelling",
        title: "Three models, one that fits in a browser's budget",
        body: [
          "The notebook's decision tree was tiny and fast, but a single tree overfits and its probabilities snap to 0% or 100%, useless for a confidence score. A soft-voting ensemble of Random Forest, Extra Trees and Gradient Boosting with calibration fixed that, at 2,400 trees: 166.8 MiB on disk, too big for GitHub, with a 1.16 s cold start and almost a second per request.",
          "A single HistGradientBoostingClassifier beat both on accuracy, ROC-AUC and Brier score at 636 KB and 12.8 ms. Every number below comes from the same stratified 80/20 split, and the model was checked again with 5-fold stratified cross-validation.",
        ],
      },
      {
        type: "facts",
        items: [
          { value: "97.65%", label: "Accuracy on 2,211 held-out URLs" },
          { value: "0.9975", label: "ROC-AUC (5-fold CV 0.9970 ± 0.0006)" },
          { value: "262×", label: "Smaller than the ensemble, 166.8 MiB to 636 KB" },
          { value: "77×", label: "Faster per URL, 993 ms to 12.8 ms" },
        ],
      },
      {
        type: "module",
        module: "model-eval",
        title: "How well it separates, and how honest its confidence is",
        caption: "Retrained from train.py on the real dataset: ROC curve, confusion matrix at any threshold and a reliability diagram",
      },
      {
        type: "module",
        module: "data-explorer",
        title: "What the model leans on",
        caption: "Permutation importance on the test split, and how each top feature splits between legitimate and phishing URLs",
      },
      {
        type: "list",
        label: "Engineering",
        title: "What made it deployment-grade",
        items: [
          { title: "Dataset cache", body: "train.py reads a local copy and downloads from UCI only when it is missing, so retraining is reproducible" },
          { title: "Compressed artefacts", body: "joblib compress=3 keeps the model under GitHub's limit without Git LFS" },
          { title: "Contract check", body: "After training, the script verifies feature order, classes, size, load time and average latency" },
          { title: "Hybrid safeguard", body: "When five or more red flags appear, the API forces PHISHING at 92% or more, on top of the model" },
        ],
      },
      {
        type: "module",
        module: "api-predict",
        title: "The /predict endpoint",
        caption: "Sent live to the Space. Change the url in the body and send your own; the recorded response shows only if the API does not answer",
      },
    ],
  },
  {
    slug: "bem-km-sv-ugm",
    title: "BEM KM SV UGM",
    kind: "Student executive board platform and CMS",
    client: "BEM KM Sekolah Vokasi UGM",
    year: "2025 – 2026",
    role: "Project manager & full-stack",
    tracks: ["frontend", "fullstack"],
    stack: ["Next.js 15", "React 19", "Supabase", "PostgreSQL RLS", "ImageKit", "Sharp", "WordPress"],
    summary: "Shipped the 2025 WordPress site, then built the 2026 Next.js platform with a role-based CMS",
    outcomes: [
      "Led the project twice: a WordPress site in 2025, a Next.js platform in 2026",
      "Three roles checked in middleware, in the page and again in Postgres RLS",
      "13 Supabase tables, and size and WebP rules on every upload to ImageKit",
    ],
    links: [
      { label: "bemkmsvugm.com", href: "https://bemkmsvugm.com" },
      { label: "bemkm.sv.ugm.ac.id", href: "https://bemkm.sv.ugm.ac.id" },
      { label: "GitHub", href: "https://github.com/rizwanhamka" }, // TODO(real): repo URL
    ],
    story: [
      {
        type: "chapter",
        label: "Context",
        title: "One home for every student of the Vocational School",
        body: [
          "BEM KM SV UGM represents the students of UGM's Vocational School. Its site carries the cabinet's archive and reports, VokasiPedia articles, the student organisations of Uni-Vokasi, the Aduan Vokasi services hub and a gallery.",
          "In 2025 I shipped it on WordPress so the board had a home fast. For 2026 I led the rebuild as project manager and full-stack developer: Next.js and React 19 on the front, Supabase for data and auth, ImageKit for media, and an admin panel so the media team publishes without a developer.",
        ],
      },
      {
        type: "gallery",
        title: "The 2026 platform",
        caption: "Live screens from bemkmsvugm.com",
        shots: [
          { src: "/gallery/bem-1.webp", label: "Beranda", url: "bemkmsvugm.com", frame: "browser" },
          { src: "/gallery/bem-2.webp", label: "Kabinet", url: "bemkmsvugm.com/#kabinet", frame: "browser" },
          { src: "/gallery/bem-3.webp", label: "Aduan Vokasi", url: "bemkmsvugm.com/aduan-vokasi", frame: "browser" },
        ],
      },
      {
        type: "chapter",
        label: "Admin",
        title: "Three roles, enforced three times",
        body: [
          "A super admin manages accounts, admins manage every content type, and editors can only write their own VokasiPedia articles. Middleware blocks /admin without a session and keeps editors inside their routes, every admin page and server action checks the role again, and PostgreSQL row-level security has the last word, so an editor's request for someone else's article fails even if the UI is bypassed.",
        ],
      },
      {
        type: "module",
        module: "bem-roles",
        title: "Try the panel as each role",
        caption: "Pick a role and an action. The middleware, the page guard and RLS each get a say",
      },
      {
        type: "module",
        module: "erd-bem",
        title: "The Supabase schema",
        caption: "Tables from schema.sql. Select one to see its columns and relations",
      },
      {
        type: "facts",
        items: [
          { value: "3", label: "Roles: super admin, admin, editor" },
          { value: "13", label: "Supabase tables behind RLS" },
          { value: "5", label: "ImageKit folders with size and WebP rules" },
          { value: "2", label: "Generations shipped: WordPress, then Next.js" },
        ],
      },
      {
        type: "list",
        label: "Media",
        title: "Every upload goes through one pipeline",
        items: [
          { title: "articles", body: "Max 1600×900, WebP at quality 76" },
          { title: "gallery", body: "Max 1400×1400, WebP at quality 76" },
          { title: "cabinets", body: "Max 1920×1080, WebP at quality 78" },
          { title: "reports", body: "PDF only, 10 MB, checked by its %PDF- magic bytes" },
        ],
      },
    ],
  },
  {
    slug: "perantara-fest",
    title: "Perantara Fest 2027",
    kind: "Web pitch deck and concert website",
    client: "Perantara Fest",
    year: "2026 – 2027",
    role: "Frontend developer",
    tracks: ["frontend"],
    stack: ["React", "Interactive deck", "Scroll storytelling", "Design system", "Vercel"],
    summary: "A 16-slide interactive web pitch deck across three illustrated realms, alongside the scroll-driven festival website",
    outcomes: [
      "A 16-slide pitch deck built as a live website, so sponsors open a link instead of a static PDF",
      "Three visual realms — Aether, Terra and Aqua — with animated curtains, hash routing, slide grid and fullscreen",
      "Shares its illustrated world and component system with the scroll-driven concert site at perantarafest.com",
    ],
    links: [
      { label: "perantaraslidesdeck.vercel.app", href: "https://perantaraslidesdeck.vercel.app" },
      { label: "perantarafest.com", href: "https://perantarafest.com" },
    ],
    story: [
      {
        type: "chapter",
        label: "Brief",
        title: "A pitch deck sponsors open as a link, across three realms",
        body: [
          "Perantara Fest returns on 24 April 2027 at Stadion Kridosono, Yogyakarta, scaling from 9,500+ visitors in 2025 and 12,000+ in 2026 toward 13,000+ in 2027. Instead of sending sponsors a heavy PDF, we built the 16-slide sponsorship deck as an interactive website at perantaraslidesdeck.vercel.app.",
          "The theme, Echoes of Three Realms, shifts the entire viewport as you move through the deck: Aether (sky) opens the story and visual concept, Terra (land) carries the flashback stats, target audience and venue, and Aqua (sea) frames the rundown, Rp2.19B budget and sponsorship pillars — complete with animated realm curtains, keyboard navigation, URL hash routing (#1–#16), an overview grid and fullscreen mode. The same illustrated world also powers the companion scroll-driven festival website at perantarafest.com.",
        ],
      },
      {
        type: "gallery",
        title: "The interactive pitch deck",
        caption: "16 slides on perantaraslidesdeck.vercel.app spanning Aether, Terra and Aqua, with keyboard navigation, a grid view and fullscreen",
        shots: [
          { src: "/gallery/deck-1.webp", label: "Cover · Aether", url: "perantaraslidesdeck.vercel.app", frame: "browser" },
          { src: "/gallery/deck-2.webp", label: "Konsep visual", url: "perantaraslidesdeck.vercel.app/#4", frame: "browser" },
          { src: "/gallery/deck-3.webp", label: "Target audience · Terra", url: "perantaraslidesdeck.vercel.app/#9", frame: "browser" },
          { src: "/gallery/deck-4.webp", label: "Sponsorship · Aqua", url: "perantaraslidesdeck.vercel.app/#14", frame: "browser" },
        ],
      },
      {
        type: "facts",
        items: [
          { value: "16", label: "Interactive slides with keyboard, hash routing & grid view" },
          { value: "3", label: "Visual realms: Aether (sky), Terra (land) & Aqua (sea)" },
          { value: "13,000+", label: "Target audience at Stadion Kridosono, 24 April 2027" },
          { value: "2", label: "Live web surfaces: pitch deck & festival website" },
        ],
      },
      {
        type: "module",
        module: "perantara-realms",
        title: "Echoes of Three Realms",
        caption: "The visual concept from slide 4 of the deck: three Indonesian animals, three worlds",
      },
      {
        type: "gallery",
        title: "The companion festival website",
        caption: "Live screens from perantarafest.com, where the same illustrated world unfolds as you scroll",
        shots: [
          { src: "/gallery/perantara-1.webp", label: "Hero", url: "perantarafest.com", frame: "browser" },
          { src: "/gallery/perantara-3.webp", label: "Line-up", url: "perantarafest.com/#lineup", frame: "browser" },
        ],
      },
      {
        type: "module",
        module: "component-system",
        title: "A small system shared across both sites",
        caption: "Colours sampled from the deck and live site, components shared across slides and sections",
      },
    ],
  },
  {
    slug: "hana",
    title: "Hana",
    kind: "Personal AI assistant",
    client: "Personal product",
    year: "2026",
    role: "Full-stack & AI engineer",
    tracks: ["ml", "fullstack", "frontend"],
    stack: ["Next.js 16", "React 19", "Gemini", "Function calling", "Supabase", "PostgreSQL RLS", "TanStack Query", "Zod", "Gmail API", "PWA"],
    summary: "A single-user assistant that remembers, reads my class schedule and logs my spending from Gmail",
    outcomes: [
      "Gemini with function calling: it saves memories and reads my schedule and spending",
      "Every row in seven Supabase tables belongs to one user, enforced with RLS",
      "Gmail sync every 15 minutes turns payment emails into transactions",
    ],
    links: [{ label: "GitHub", href: "https://github.com/rizwanhamka/hana" }],
    story: [
      {
        type: "chapter",
        label: "Idea",
        title: "An assistant that knows my week, not the internet",
        body: [
          "Hana is a chatbot only I can open. She has her own persona, keeps long-term memories, reads the class and exam schedules I upload, and logs my QRIS, e-wallet and bank spending by reading notification emails from Gmail every 15 minutes.",
          "Gemini runs only on the server through Next.js route handlers, so the key never reaches the browser. Hana answers with function calls: save_memory, get_schedule and get_spending query Supabase, and the result goes back to the model before she replies.",
        ],
      },
      {
        type: "module",
        module: "hana-chat",
        title: "Watch a function call happen",
        caption: "Pick a question. The tool call, its arguments and the rows it returns are shown before Hana answers. Sample data",
      },
      {
        type: "gallery",
        title: "The app",
        caption: "Screens from the real build running locally, with an empty account",
        shots: [
          { src: "/gallery/hana-chat.webp", label: "Chat", frame: "browser", url: "localhost:3000/chat" },
          { src: "/gallery/hana-memory.webp", label: "Memory", frame: "browser", url: "localhost:3000/memory" },
          { src: "/gallery/hana-design.webp", label: "Design system", frame: "browser", url: "localhost:3000/design" },
        ],
      },
      {
        type: "module",
        module: "architecture-hana",
        title: "How the pieces talk",
        caption: "Select a part to see what it owns",
      },
      {
        type: "module",
        module: "erd-hana",
        title: "Seven tables, every row owned by one user",
        caption: "From the migration. Every table has row-level security keyed to auth.uid()",
      },
      {
        type: "list",
        label: "Privacy",
        title: "Built for one person's data",
        items: [
          { title: "No sign-up", body: "Supabase Auth with public registration off; the only account is made by hand" },
          { title: "Read-only Gmail", body: "gmail.readonly scope, with the refresh token encrypted with AES-256-GCM" },
          { title: "No duplicates", body: "Transactions are unique per Gmail message ID, so a re-sync never counts twice" },
          { title: "Export or erase", body: "Download everything as JSON, or delete it all by typing HAPUS" },
        ],
      },
    ],
  },
  {
    slug: "infogempa-indonesia",
    title: "Info Gempa Indonesia",
    kind: "Earthquake data pipeline and auto-posting",
    client: "@infogempaid on Instagram",
    year: "2024",
    role: "Data engineer & designer",
    tracks: ["ml", "fullstack"],
    stack: ["Python", "Pandas", "BMKG API", "Google Sheets API", "Cartopy", "Matplotlib", "Pillow", "instagrapi"],
    summary: "Pulls BMKG's latest earthquake, keeps a dataset in Google Sheets and posts a designed map to Instagram",
    outcomes: [
      "Reads BMKG's open feed, de-duplicates against the dataset and posts without a person",
      "Plots the epicentre with Cartopy and composes the post with Pillow",
      "The page here runs on BMKG's live feed in your browser",
    ],
    links: [
      { label: "GitHub", href: "https://github.com/rizwanhamka/InfoGEMPAIndonesia" },
      { label: "@infogempaid", href: "https://www.instagram.com/infogempaid/" },
    ],
    story: [
      {
        type: "chapter",
        label: "Pipeline",
        title: "From a JSON feed to a post, without a person in the loop",
        body: [
          "BMKG publishes Indonesia's latest earthquake as JSON. The script reads it with Pandas, compares its timestamp with the newest row in a Google Sheet, and only when it is new does it append the row, plot the epicentre on a Cartopy map of Indonesia, lay it into a branded template with Pillow and upload it to Instagram.",
        ],
      },
      {
        type: "module",
        module: "gempa-live",
        title: "Indonesia's latest earthquakes, live from BMKG",
        caption: "Fetched in your browser from data.bmkg.go.id. Select a quake to render its post, filter by magnitude, and read the analysis below the map",
      },
      {
        type: "module",
        module: "gempa-pipeline",
        title: "Run the pipeline",
        caption: "The same steps as main.py, with the real data shapes at each stage",
      },
    ],
  },
  {
    slug: "digit-recognizer",
    title: "MNIST digit recognizer",
    kind: "From-scratch NumPy neural network & canvas",
    client: "Personal project",
    year: "2025",
    role: "ML & full-stack developer",
    tracks: ["ml", "frontend"],
    stack: ["Python", "NumPy", "Flask", "JavaScript", "Canvas API", "Vercel"],
    summary: "A 2-layer neural network built from scratch in pure NumPy (7,960 weights, 64.6 KB) serving live 0–9 digit inference behind an HTML5 Canvas MNIST preprocessor",
    outcomes: [
      "Pure NumPy forward pass (784 → 10 ReLU → 10 Softmax) with zero deep-learning frameworks at inference time",
      "Client-side MNIST preprocessing pipeline: bounding box crop, center-of-mass shift, 3×3 Gaussian smoothing and intensity normalization",
      "Deployed as a 64.6 KB modelv2.npz payload on Flask + Vercel serverless, running identically in-browser below",
    ],
    links: [
      { label: "GitHub (frontend)", href: "https://github.com/rizwanhamka/Digit-Recognizer-Rizwan" },
      { label: "Live Flask API", href: "https://flask-digit-recognizer-v2.vercel.app/predict" },
    ],
    privateNote: "The Flask inference repository (flask-digit-recognizer-v2) is private; the live /predict endpoint and trained modelv2.npz weights are running directly in the lab below.",
    story: [
      {
        type: "chapter",
        label: "Motivation",
        title: "Understanding every matrix multiply before reaching for a framework",
        body: [
          "Most handwritten digit demos pull in TensorFlow or PyTorch and hide the maths behind three lines of API calls. I built this small project to trace the entire path myself: **784 input pixels**, a **10-unit ReLU hidden layer** (`W1: 10×784`, `b1: 10×1`), and a **10-class Softmax output** (`W2: 10×10`, `b2: 10×1`) implemented with nothing but `numpy`.",
          "Because the entire trained network (`modelv2.npz`) weighs only ==64.6 KB== (==7,960 parameters==), it deploys cleanly to Vercel's Python serverless runtime with just `Flask`, `Flask-Cors`, and `numpy`, and the exact same weights run live in your browser below.",
        ],
        takeaway: "Every number in the probability bars and hidden-layer heatmaps below comes from the actual trained modelv2.npz weights.",
      },
      {
        type: "facts",
        items: [
          { value: "7,960", label: "Total weights and biases in modelv2.npz" },
          { value: "64.6 KB", label: "Compressed NumPy archive size on disk" },
          { value: "28 × 28", label: "MNIST pixel grid preprocessed client-side" },
          { value: "10", label: "ReLU hidden units driving all 10 classes" },
        ],
      },
      {
        type: "module",
        module: "digit-lab",
        title: "Draw a digit and inspect the 10 hidden neurons",
        caption: "Runs the exact modelv2.npz forward pass in TypeScript as you draw; press Verify on Flask API to send the 784-integer payload to the live Vercel endpoint",
      },
      {
        type: "chapter",
        label: "Preprocessing",
        title: "Why raw mouse strokes fail MNIST without centering",
        body: [
          "A plain 10-neuron dense network has no convolutional translation invariance—if you draw a `3` slightly off to the left, the raw pixels miss the learned weights. To match the MNIST dataset distribution, `sketch.js` applies four steps before flattening to 784 integers: **bounding-box extraction** (`> 0.1`), **center-of-mass recentering** onto `(14, 14)`, a **3×3 Gaussian smoothing kernel**, and **max intensity normalization**.",
          "Switch the canvas tab above to `28×28 input` to inspect the exact tensor the network sees after centering and smoothing.",
        ],
      },
      {
        type: "list",
        label: "Architecture",
        title: "From canvas pointer event to JSON response",
        items: [
          { title: "Radial soft brush", body: "Paints onto a 28×28 grid with linear distance falloff (radius 2 cells, intensity 0.35), producing anti-aliased strokes closer to scanned MNIST ink." },
          { title: "Center-of-mass shift", body: "Crops the active bounding box and translates its weighted centroid to the 14×14 midpoint so off-centre digits land inside the receptive fields." },
          { title: "Pure NumPy inference", body: "api/index.py loads modelv2.npz once on cold start, reshapes image_data to (784, 1) / 255.0, and computes ReLU(W1·X + b1) then Softmax(W2·A1 + b2)." },
          { title: "Browser parity check", body: "The portfolio embeds the same float32 weights for 0 ms feedback while letting you verify parity against the live Flask endpoint in one click." },
        ],
      },
    ],
  },
  {
    slug: "signforge",
    title: "SignForge",
    kind: "Batch signature tool for certificates",
    client: "Personal tool",
    year: "2026", // TODO(real): confirm year
    role: "Frontend developer",
    tracks: ["frontend"],
    stack: ["JavaScript", "PDF.js", "jsPDF", "JSZip", "Canvas API", "Vercel"],
    summary: "Signs a whole folder of certificates at once, entirely in the browser",
    outcomes: [
      "Signs a whole batch of PDFs or images at once, entirely in the browser",
      "Nothing is uploaded: files never leave the device",
      "Nine anchors, drag to place, size and opacity apply to every file",
    ],
    links: [
      { label: "signforges.vercel.app", href: "https://signforges.vercel.app" },
      { label: "GitHub", href: "https://github.com/rizwanhamka/SignForge" },
    ],
    story: [
      {
        type: "chapter",
        label: "Problem",
        title: "A hundred certificates, one signature, zero uploads",
        body: [
          "After every event someone has to sign a hundred certificates. SignForge takes a batch of PDFs or images, lets you place a signature once, and stamps it on every file. PDF.js renders the pages, the Canvas API composes them, jsPDF writes the PDFs back and JSZip bundles the lot. Nothing leaves the browser, which matters for documents with names on them.",
        ],
      },
      {
        type: "module",
        module: "signforge-demo",
        title: "Sign three certificates at once",
        caption: "Draw a signature, place it, set its opacity, and apply it to every file. Runs on canvas in your browser",
      },
      {
        type: "list",
        label: "Features",
        title: "What it handles",
        items: [
          { title: "Batch PDF or PNG/JPG", body: "Every file in one pass, with the target page chosen for PDFs" },
          { title: "Drag, resize, nine anchors", body: "Free placement with aspect lock and quick positions" },
          { title: "Clean scans", body: "Removes the white background of a scanned signature" },
          { title: "One ZIP", body: "Download each file or all of them together" },
        ],
      },
    ],
  },
  {
    slug: "library-platform",
    title: "Library platform",
    kind: "CI/CD and observability",
    client: "Software Construction & Evolution, UGM",
    year: "2026", // TODO(real): confirm year
    role: "Full-stack & DevOps",
    tracks: ["fullstack"],
    stack: ["Laravel", "PHP 8.3", "Sanctum", "Vue.js", "MySQL 8.4", "Docker Compose", "GitHub Actions", "GHCR", "Prometheus", "Grafana"],
    summary: "A spec-first Laravel and Vue app with containers, a CI/CD pipeline and live metrics",
    links: [{ label: "GitHub", href: "https://github.com/rizwanhamka" }], // TODO(real): repo URL
    story: [
      {
        type: "chapter",
        label: "Approach",
        title: "Spec first, code second, metrics always",
        body: [
          "Before a line of code I wrote the PRD, the ERD and an OpenAPI 3.0 contract. The Laravel API (PHP 8.3, Sanctum) and the Vue.js client were both built against that contract, and PHPUnit tests check the API keeps it.",
          "Everything runs in multi-stage Docker Compose with healthchecks. GitHub Actions builds, tests and pushes images to GHCR. JSON logs and a Prometheus exporter feed Grafana.",
        ],
      },
      {
        type: "module",
        module: "pipeline",
        title: "Run the pipeline",
        caption: "Every push runs these jobs. Press run to watch one, with its logs and the metrics it reports after deploy. Sample run",
      },
      {
        type: "module",
        module: "erd-library",
        title: "Schema from the ERD",
        caption: "Select a table to see its columns and relations",
      },
    ],
  },
  {
    slug: "lsp-ugm",
    title: "LSP UGM",
    kind: "Competency certification platform",
    client: "Lembaga Sertifikasi Profesi UGM",
    year: "2024 – 2026",
    role: "Developer in the PAD team", // TODO(real): confirm your exact role and the parts you built
    tracks: ["fullstack", "frontend"],
    stack: ["Laravel 10", "Livewire 3", "Jetstream", "Tailwind CSS", "MySQL 8", "Redis", "Swagger", "Docker", "GitHub Actions"],
    summary: "The platform that takes a UGM student from invitation to BNSP certificate, with every rule enforced on the server",
    outcomes: [
      "Runs the full BNSP flow: 9 stages, from FR.APL.01 to the plenary and the certificate",
      "447 web routes and 75 API routes over 160 migrations, with five roles kept apart",
      "Rules live on the server: forms unlock in order, assessors cannot judge their own candidates",
    ],
    links: [{ label: "lsp-ugm.id", href: "https://lsp-ugm.id" }],
    story: [
      {
        type: "chapter",
        label: "Context",
        title: "Certification is a chain of signatures",
        body: [
          "LSP P1 UGM certifies students against schemes approved by BNSP. Every certificate passes through candidates, admins, assessors, a validator and a technical committee, and each of them signs a different form: APL, AK, IA, MAPA.",
          "The platform turns that paper chain into one Laravel application with Livewire screens. A form opens only when the one before it is signed, and the server checks it, not just the page.",
        ],
      },
      {
        type: "gallery",
        title: "The public portal",
        caption: "The scheme catalogue on lsp-ugm.id, where every candidate starts",
        shots: [{ src: "/gallery/lsp-2.webp", label: "Skema sertifikasi", url: "lsp-ugm.id/skema", frame: "browser" }],
      },
      {
        type: "module",
        module: "lsp-flow",
        title: "Nine stages, each with a rule",
        caption: "From the repo's own alur-bisnis.md, the document the admin page renders. Select a stage",
      },
      {
        type: "module",
        module: "lsp-pleno",
        title: "Who gets into the plenary",
        caption: "The three tiers the plenary page computes, and the separation-of-duties check. Toggle the switches",
      },
      {
        type: "facts",
        items: [
          { value: "160", label: "Database migrations" },
          { value: "447", label: "Web routes" },
          { value: "75", label: "API routes, documented with Swagger" },
          { value: "5", label: "Roles: asesi, admin, asesor, validator, technical committee" },
        ],
      },
      {
        type: "module",
        module: "lsp-schemes",
        title: "Find a scheme",
        caption: "Schemes and fields from the live catalogue. Filter by field or search",
      },
    ],
  },
  {
    slug: "idmc-chatbot",
    title: "IDMC chatbot",
    kind: "Public data chatbot, web and browser extension",
    client: "Pemda DIY, Yogyakarta Provincial Government",
    year: "2026", // TODO(real): confirm year
    role: "UI/UX designer",
    tracks: ["frontend"],
    stack: ["Figma", "React", "TypeScript", "Tailwind CSS", "WXT", "Manifest V3"],
    summary: "A chat interface for Yogyakarta's public data, as a full-page site and a widget on the IDMC portal",
    outcomes: [
      "Designed the chat for Yogyakarta's public data, as a page and as a portal widget",
      "Suggested questions lead people to datasets they did not know to ask for",
    ],
    links: [
      { label: "Live chatbot", href: "https://ai-idmc.datains.id/chat" },
      { label: "GitHub", href: "https://github.com/hmnnanxiety/idmc-chatbot" },
    ],
    story: [
      {
        type: "chapter",
        label: "Brief",
        title: "Public data, one question away",
        body: [
          "IDMC is the Yogyakarta provincial government's data portal. The chatbot lets citizens ask for population, education or cooperative data in plain Indonesian. I designed the interface in Figma: a full-page chat for the standalone site and a floating widget that the team shipped as a Manifest V3 extension for the portal, with suggested questions so nobody starts from a blank box.",
        ],
      },
      {
        type: "gallery",
        title: "Two surfaces, one design",
        caption: "The built UI: full-page chat and the portal widget",
        shots: [
          { src: "/gallery/idmc-1.webp", label: "Full page", frame: "browser", url: "ai-idmc.datains.id/chat" },
          { src: "/gallery/idmc-2.webp", label: "Portal widget", frame: "portrait" },
        ],
      },
      {
        type: "module",
        module: "chat-idmc",
        title: "The conversation pattern",
        caption: "Pick a suggested question. Answers here are sample text in the shape the bot returns",
      },
    ],
  },
  {
    slug: "yayasan-matholiul-huda",
    title: "Yayasan Matholi'ul Huda",
    kind: "Multi-site school CMS and Android app",
    client: "Yayasan Matholi'ul Huda",
    year: "2025 – 2026",
    role: "Web & mobile full-stack",
    tracks: ["fullstack", "frontend"],
    stack: ["Laravel", "Blade", "Tailwind CSS", "Vite", "MySQL", "Kotlin", "Express.js", "Vercel"],
    summary: "One Laravel CMS that runs the foundation's site and its TK, SD, SMP and SMA sites",
    outcomes: [
      "One Laravel CMS runs five school websites, each in its own colour",
      "Admins are scoped per site, so the SD team cannot edit the SMA pages",
      "An Express API feeds the Android app parents use",
    ],
    links: [{ label: "GitHub", href: "https://github.com/rizwanhamka/PAD-Compro" }],
    story: [
      {
        type: "chapter",
        label: "Scope",
        title: "Five websites, one dashboard",
        body: [
          "The foundation runs a kindergarten, a primary, a junior high and a senior high school. Each needs its own home page, articles, programs, gallery and staff list, but the content team is small. I built one Laravel platform where a site table decides which unit a piece of content belongs to, and admins are assigned to the sites they manage.",
          "Parents also get a Kotlin Android app for news and admissions, backed by an Express.js REST API on Vercel.",
        ],
      },
      {
        type: "module",
        module: "architecture-yayasan",
        title: "How the sites share one platform",
        caption: "Select a part to see what it owns and what it talks to",
      },
      {
        type: "module",
        module: "erd-yayasan",
        title: "The schema from the migrations",
        caption: "Select a table to see its columns and relations",
      },
      {
        type: "module",
        module: "api-yayasan",
        title: "The API the Android app reads",
        caption: "Send a request to see the response the app renders. Sample responses",
      },
    ],
  },
  {
    slug: "chiffon-wonosari",
    title: "Chiffon Wonosari Krumpul",
    kind: "Bakery branch management system",
    client: "Chiffon Wonosari Krumpul",
    year: "2025", // TODO(real): confirm year
    role: "Frontend developer", // TODO(real): confirm role
    tracks: ["frontend", "fullstack"],
    stack: ["Laravel Blade", "Bootstrap 5", "JavaScript", "REST API", "Bearer tokens", "SheetJS"],
    summary: "Branch staff record every sale and expense by shift, and the owner gets a printable profit and loss per branch",
    outcomes: [
      "Two roles from one login: the owner sees every branch, a branch sees only itself",
      "Sales carry type, shift and discount in % or Rp, so the report matches what the till did",
      "Bulk import from Excel with a preview, and a Laba Rugi report printed straight to PDF",
    ],
    links: [],
    privateNote: "The repository is private. A walkthrough is available on request.",
    story: [
      {
        type: "chapter",
        label: "Problem",
        title: "Three outlets, three notebooks, no single number",
        body: [
          "The bakery tracked sales and costs per outlet on paper. The owner could not answer simple questions, like which branch sold the most pandan chiffon last week, without phoning around.",
          "The frontend is a set of Blade views that hold no data of their own. Each page calls the bakery's REST API with a bearer token, so the same views serve the owner and every branch, and the API decides what each may see.",
        ],
      },
      {
        type: "module",
        module: "chiffon-branch",
        title: "Run a branch for a day",
        caption: "Record sales and expenses the way the branch forms do, then open Laba rugi. The report is computed from your rows. Products and prices are sample data",
      },
      {
        type: "list",
        label: "Build",
        title: "What the frontend handles",
        items: [
          { title: "Role routing at the door", body: "Login stores the token and role; the root route sends the owner to /admin and staff to /branch, and returns everyone else to /login." },
          { title: "Branch prices", body: "The owner sets a base price per product, and each branch can override it, so the same cake can cost more in town." },
          { title: "Bulk import", body: "Staff upload a filled Excel template. SheetJS parses it in the browser and shows a preview with row counts before anything is sent." },
          { title: "Printable report", body: "Laba Rugi groups income by product with its share of the total, lists expenses and prints with window.print(), no PDF library needed." },
        ],
      },
      {
        type: "module",
        module: "api-chiffon",
        title: "The API the views call",
        caption: "Paths from the fetch calls in the Blade views. Responses are simulated in the same shape",
      },
    ],
  },
  {
    slug: "silaboe-ugm",
    title: "Silaboe UGM",
    kind: "Room and asset borrowing",
    client: "DTEDI SV UGM",
    year: "2025", // TODO(real): confirm year
    role: "Frontend & Laravel backend",
    tracks: ["fullstack", "frontend"],
    stack: ["Laravel", "Blade", "MySQL", "Tailwind CSS"],
    summary: "Students book rooms and equipment online, staff approve them in one queue",
    links: [],
    privateNote: "Source code belongs to DTEDI SV UGM. A walkthrough is available on request.",
    story: [
      {
        type: "chapter",
        label: "Context",
        title: "Borrowing a projector should not take three signatures",
        body: [
          "DTEDI SV UGM lends rooms and assets to students and staff. Requests moved by paper form and chat. I built the frontend and contributed backend features to Silaboe, the department's online borrowing system.",
        ],
      },
      {
        type: "module",
        module: "borrowing-flow",
        title: "A borrowing, from request to return",
        caption: "Each action is a guarded transition. Try them in order, or out of order, and see what the backend allows",
      },
      {
        type: "module",
        module: "erd-silaboe",
        title: "The schema behind the queue",
        caption: "Select a table to see its columns and relations",
      },
    ],
  },
  {
    slug: "satu-sehat",
    title: "SATU SEHAT healthcare API",
    kind: "FHIR R4 integration",
    client: "Coursework, UGM",
    year: "2026", // TODO(real): confirm year
    role: "Backend developer",
    tracks: ["fullstack"],
    stack: ["Python", "Flask", "FHIR R4", "OAuth2", "Swagger"],
    summary: "A Flask backend that talks to Indonesia's national health data sandbox in FHIR R4",
    links: [{ label: "GitHub", href: "https://github.com/rizwanhamka" }], // TODO(real): repo URL
    story: [
      {
        type: "chapter",
        label: "Approach",
        title: "OAuth2 first, then speak FHIR",
        body: [
          "SATU SEHAT is the Ministry of Health's platform for exchanging health records. My Flask service authenticates with OAuth2 client credentials, caches the token, and reads and writes FHIR R4 resources like Patient and Encounter in the sandbox.",
          "Every route is documented with Flasgger, so the Swagger page is the contract.",
        ],
      },
      {
        type: "module",
        module: "api-satusehat",
        title: "Try the endpoints",
        caption: "Get a token, then use it. Sandbox-shaped responses with made-up identifiers",
      },
    ],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export function neighbours(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  return {
    prev: projects[(i - 1 + projects.length) % projects.length],
    next: projects[(i + 1) % projects.length],
  };
}
