// Every project, and the story each case study tells.
// Facts come from the CV, the repositories, the project folders and the live sites.
// Anything marked `// TODO(real)` is still a stand-in to replace.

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
  | "bakery-dashboard"
  | "erd-chiffon"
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
  | "gempa-pipeline";

export type Shot = { src: string; label: string; url?: string; frame?: "browser" | "plain" | "portrait" };

export type Block =
  | { type: "chapter"; label: string; title: string; body: string[] }
  | { type: "module"; module: ModuleKey; title: string; caption: string }
  | { type: "gallery"; title: string; caption: string; shots: Shot[] }
  | { type: "facts"; items: { value: string; label: string }[] }
  | { type: "list"; label: string; title: string; items: { title: string; body: string }[] };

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
  links: { label: string; href: string }[];
  privateNote?: string;
  story: Block[];
};

export const projects: Project[] = [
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
    stack: ["Python", "scikit-learn", "Pandas", "joblib", "Flask", "Chrome Extension", "Vercel"],
    summary: "A calibrated model that checks a link in 12.8 ms, served from Flask to a browser extension",
    links: [
      { label: "Live app", href: "https://phising-detector-ugm.vercel.app" },
      { label: "GitHub", href: "https://github.com/rizwanhamka" }, // TODO(real): repo URL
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
        caption: "This demo extracts the URL features in your browser and scores them with a small stand-in model. The deployed API extracts all 30 features, including SSL and DNS",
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
        caption: "Responses from the real test run: a safe URL, an IP-based phishing URL and a lookalike domain",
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
    kind: "Concert website and web pitch deck",
    client: "Perantara Fest",
    year: "2026 – 2027",
    role: "Frontend developer",
    tracks: ["frontend"],
    stack: ["React", "Scroll storytelling", "Design system", "Git flow"],
    summary: "An illustrated festival site that tells its story as you scroll, and a pitch deck built as a website",
    links: [
      { label: "perantarafest.com", href: "https://perantarafest.com" },
      { label: "Pitch deck", href: "https://perantaraslidesdeck.vercel.app" },
    ],
    story: [
      {
        type: "chapter",
        label: "Brief",
        title: "One day, one stage, three realms",
        body: [
          "Perantara Fest returns on 24 April 2027 at Stadion Kridosono, Yogyakarta, after 12,000+ people came in 2026. The theme, Echoes of Three Realms, splits the world into sky, land and sea, each carried by an Indonesian animal.",
          "The site has to sell tickets in phases and reveal the line-up over months, and still feel like the hand-drawn world of the posters. So the page scrolls like a story: clouds part, the sun rises over the hills and burns orange, and the line-up arrives under it.",
        ],
      },
      {
        type: "gallery",
        title: "Scroll the story",
        caption: "Live screens from perantarafest.com, in scroll order",
        shots: [
          { src: "/gallery/perantara-1.webp", label: "Hero", url: "perantarafest.com", frame: "browser" },
          { src: "/gallery/perantara-2.webp", label: "Sunrise", url: "perantarafest.com", frame: "browser" },
          { src: "/gallery/perantara-3.webp", label: "Line-up", url: "perantarafest.com/#lineup", frame: "browser" },
        ],
      },
      {
        type: "module",
        module: "perantara-realms",
        title: "Echoes of Three Realms",
        caption: "The visual concept from the deck: three animals, three worlds",
      },
      {
        type: "gallery",
        title: "The pitch deck is a website too",
        caption: "16 slides with keyboard navigation, a grid view and fullscreen, built in the same world as the site",
        shots: [
          { src: "/gallery/deck-1.webp", label: "Cover", url: "perantaraslidesdeck.vercel.app", frame: "browser" },
          { src: "/gallery/deck-2.webp", label: "Konsep visual", url: "perantaraslidesdeck.vercel.app/#4", frame: "browser" },
        ],
      },
      {
        type: "module",
        module: "component-system",
        title: "A small system the whole team builds with",
        caption: "Colours sampled from the live site, components shared across sections",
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
    slug: "signforge",
    title: "SignForge",
    kind: "Batch signature tool for certificates",
    client: "Personal tool",
    year: "2026", // TODO(real): confirm year
    role: "Frontend developer",
    tracks: ["frontend"],
    stack: ["JavaScript", "PDF.js", "jsPDF", "JSZip", "Canvas API", "Vercel"],
    summary: "Signs a whole folder of certificates at once, entirely in the browser",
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
    kind: "Certification institute portal",
    client: "Lembaga Sertifikasi Profesi UGM",
    year: "2025 – 2026", // TODO(real): confirm years
    role: "Frontend developer",
    tracks: ["frontend"],
    stack: ["Web platform", "Google sign-in", "Team workflow"],
    summary: "The portal where UGM students find a BNSP scheme and go from invitation to certificate",
    links: [{ label: "lsp-ugm.id", href: "https://lsp-ugm.id" }],
    story: [
      {
        type: "chapter",
        label: "Context",
        title: "Certification, explained before it is asked",
        body: [
          "LSP P1 UGM certifies the competencies of UGM students against schemes approved by BNSP. I built frontend pages for its portal in a team, with requirements from the institute's staff: a home page that explains the six steps, a scheme catalogue students can search and filter, and the guide.",
        ],
      },
      {
        type: "gallery",
        title: "The portal",
        caption: "Live screens from lsp-ugm.id",
        shots: [
          { src: "/gallery/lsp-1.webp", label: "Beranda", url: "lsp-ugm.id", frame: "browser" },
          { src: "/gallery/lsp-2.webp", label: "Skema sertifikasi", url: "lsp-ugm.id/skema", frame: "browser" },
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
    kind: "Bakery sales and inventory system",
    client: "Chiffon Wonosari Krumpul",
    year: "2025", // TODO(real): confirm year
    role: "Full-stack developer",
    tracks: ["fullstack"],
    stack: ["Laravel", "Blade", "MySQL", "Tailwind CSS"],
    summary: "One system for revenue, goods flow and branch sales across a bakery's outlets",
    links: [],
    privateNote: "Source code belongs to the client. A walkthrough is available on request.",
    story: [
      {
        type: "chapter",
        label: "Problem",
        title: "Three outlets, three notebooks, no single number",
        body: [
          "The bakery tracked sales and stock per outlet on paper. The owner could not answer simple questions, like which branch sold the most pandan chiffon last week or how much flour was left, without phoning around.",
          "I built a Laravel system that records every sale and every stock movement against a branch, so revenue and inventory become two views of the same data.",
        ],
      },
      {
        type: "module",
        module: "bakery-dashboard",
        title: "Record a sale and watch the numbers move",
        caption: "Pick a branch and record a sale. Revenue, the stock ledger and the low-stock list update from the same transaction. Sample data",
      },
      {
        type: "module",
        module: "erd-chiffon",
        title: "Sales and stock share one ledger",
        caption: "Select a table to see its columns, relations and rows",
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
