import { comments } from "@/lib/content/testimonials";
import { Meta } from "@/components/ui/type";

type C = (typeof comments)[number];

// A fixed shuffle (seeded, so the server and the browser agree): the order is mixed, not the order the files came in
function shuffled<T>(list: readonly T[], seed = 20261214): T[] {
  const out = [...list];
  let a = seed;
  const rnd = () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}
const MIXED = shuffled(comments);

function Row({ items, reverse }: { items: C[]; reverse?: boolean }) {
  const list = (copy?: boolean) =>
    items.map(([file, w, h]) => (
      <span key={`${file}${copy ? "-2" : ""}`} className="card block h-[76px] w-[252px] shrink-0 overflow-hidden rounded-md bg-[#121212] md:h-[88px] md:w-[292px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/testimoni/${file}`} alt="" width={w} height={h} loading="lazy" decoding="async" className="h-full w-full object-contain object-left" />
      </span>
    ));
  return (
    <div className={`marquee relative overflow-hidden rounded-md${reverse ? " marquee-rev" : ""}`}>
      <div className="marquee-track flex w-max items-center gap-3 pr-3">
        {list()}
        {/* The second copy makes the loop seamless; screen readers skip it */}
        <span className="contents" aria-hidden>
          {list(true)}
        </span>
      </div>
    </div>
  );
}

/** What people say about the work, as the screenshots they are: two slow rows that keep running, the same quiet loop as the client logos. */
export function CommentWall({ className }: { className?: string }) {
  const half = Math.ceil(comments.length / 2);
  return (
    <section aria-label={`${comments.length} public comments about Rizwan's work`} className={`wall ${className ?? ""}`}>
      <Meta>
        What people think about me <span className="text-ink-3">· {comments.length} comments</span>
      </Meta>
      <div className="mt-5 flex flex-col gap-3">
        <Row items={MIXED.slice(0, half)} />
        <Row items={MIXED.slice(half)} reverse />
      </div>
    </section>
  );
}
