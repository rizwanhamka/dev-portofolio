import { projects, TRACK_LABEL, type Track } from "@/lib/content/projects";

/*
 * Turns each project's raw stack list into a project × technology-family matrix. Every cell is derived from the
 * `stack` field in projects.ts, so adding a project or a tool changes the map with no extra step.
 */
const FAMILIES: [string, RegExp][] = [
  ["React", /react|tanstack|zustand|pixi/],
  ["Next.js", /next\.js/],
  ["Vue", /vue/],
  ["Laravel", /laravel|livewire|jetstream|blade|sanctum/],
  ["Tailwind", /tailwind/],
  ["TypeScript / JS", /typescript|javascript|node\.js|express|zod/],
  ["Python", /python|flask|pandas|joblib|matplotlib|cartopy|pillow/],
  ["ML", /scikit|joblib|pandas|gemini|function calling/],
  ["Postgres", /postgres|supabase/],
  ["MySQL", /mysql/],
  ["Docker & CI", /docker|github actions|ghcr|prometheus|grafana/],
  ["Cloud", /vercel|hugging face/],
  ["APIs", /rest|swagger|openapi|fhir|oauth|bearer|\bapi\b/],
  ["Canvas / PDF", /canvas|pixi|pdf|psd/],
  ["Android", /kotlin|android/],
];

export type StackRow = { slug: string; title: string; year: string; track: Track; cells: boolean[]; count: number };
export type StackMapData = { columns: { name: string; count: number }[]; rows: StackRow[]; similarity: number[][] };

export function buildStackMap(): StackMapData {
  const raw = projects.map((p) => ({ p, hit: FAMILIES.map(([, re]) => p.stack.some((s) => re.test(s.toLowerCase()))) }));
  const keep = FAMILIES.map((_, i) => raw.some((r) => r.hit[i]));
  const columns = FAMILIES.map(([name], i) => ({ name, count: raw.filter((r) => r.hit[i]).length })).filter((_, i) => keep[i]);
  const rows: StackRow[] = raw
    .map(({ p, hit }) => {
      const cells = hit.filter((_, i) => keep[i]);
      return { slug: p.slug, title: p.title, year: p.year, track: p.tracks[0], cells, count: cells.filter(Boolean).length };
    })
    // group by track, then the heaviest stacks first, so neighbouring rows look alike
    .sort((a, b) => a.track.localeCompare(b.track) || b.count - a.count);
  const similarity = rows.map((a) =>
    rows.map((b) => {
      const both = a.cells.filter((c, i) => c && b.cells[i]).length;
      const either = a.cells.filter((c, i) => c || b.cells[i]).length;
      return either ? both / either : 0;
    }),
  );
  return { columns, rows, similarity };
}

export const trackName = (t: Track) => TRACK_LABEL[t];
