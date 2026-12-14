import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { Meta } from "@/components/ui/type";

/*
 * Organisations Rizwan has made work for, as a slow marquee. Logos come from Wikimedia Commons or the
 * organisation's own site (the SMA 5 emblem is the Indonesian Wikipedia copy) and are fetched and resized by next/image on the server. To use a file of your
 * own, drop /public/clients/<slug>.svg|png|webp and it wins. Clients without a logo show their name.
 */

type Client = { slug: string; name: string; logo?: string; w?: number; h?: number; label?: boolean; tall?: boolean };

const CLIENTS: Client[] = [
  { slug: "pionir", name: "PIONIR Gadjah Mada", logo: "https://pionir.ugm.ac.id/wp-content/uploads/sites/78/2026/07/Logo-PIONIR-812x1024.png", w: 812, h: 1024, label: true, tall: true },
  { slug: "bei", name: "Bursa Efek Indonesia", logo: "https://upload.wikimedia.org/wikipedia/commons/4/40/Logo-idx.png", w: 400, h: 400, label: true },
  { slug: "ksei", name: "KSEI", logo: "https://www.ksei.co.id/assets/img/logo-ksei.png", w: 340, h: 118 },
  { slug: "kpei", name: "KPEI", logo: "https://www.idclear.co.id/assets/img/site-logo-new.png", w: 2161, h: 572 },
  { slug: "ojk", name: "Otoritas Jasa Keuangan", logo: "https://upload.wikimedia.org/wikipedia/commons/8/83/OJK_Logo.png", w: 1200, h: 522 },
  { slug: "sribu", name: "Sribu", logo: "https://upload.wikimedia.org/wikipedia/commons/8/85/Logo-sribu-red-white-2000x1000.png", w: 2000, h: 1000 },
  { slug: "daya", name: "DAYA", w: 134, h: 60, label: true },
  { slug: "sma5", name: "SMA Negeri 5 Yogyakarta", logo: "https://upload.wikimedia.org/wikipedia/id/1/16/Logo_SMAN_5_Yogyakarta.png", w: 750, h: 728, label: true },
  { slug: "ligatrpl", name: "Liga TRPL" },
  { slug: "humas-sv", name: "Humas SV UGM", logo: "https://sv.ugm.ac.id/wp-content/uploads/sites/27/2024/08/logo-SV-UGM-2id.png", w: 1165, h: 617, tall: true },
];

function local(slug: string) {
  return ["svg", "png", "webp"].map((e) => `/clients/${slug}.${e}`).find((p) => fs.existsSync(path.join(process.cwd(), "public", p)));
}

function Item({ c, copy }: { c: Client; copy?: boolean }) {
  const own = local(c.slug);
  const src = own ?? c.logo;
  return (
    <li aria-hidden={copy || undefined} className="flex h-12 shrink-0 items-center gap-3 opacity-60 grayscale transition-[opacity,filter] duration-200 hover:opacity-100 hover:grayscale-0">
      {src ? (
        <Image
          src={src}
          alt={copy ? "" : c.name}
          width={c.w ?? 240}
          height={c.h ?? 80}
          unoptimized={src.endsWith(".svg")}
          className={`${c.tall ? "h-12" : "h-8"} w-auto mix-blend-multiply`}
          sizes="160px"
        />
      ) : null}
      {(!src || c.label) && <span className={src ? "text-caption whitespace-nowrap text-ink-2" : "text-title font-medium tracking-[-0.01em] whitespace-nowrap text-ink-2"}>{c.name}</span>}
    </li>
  );
}

export function ClientMarquee() {
  return (
    <div className="mt-16 md:mt-20">
      <Meta>Motion and web work made for</Meta>
      <div className="marquee relative mt-5 overflow-hidden" aria-label="Clients">
        <ul className="marquee-track flex w-max items-center gap-14 pr-14">
          {CLIENTS.map((c) => (
            <Item key={c.slug} c={c} />
          ))}
          {/* The second copy makes the loop seamless; screen readers skip it */}
          {CLIENTS.map((c) => (
            <Item key={`${c.slug}-2`} c={c} copy />
          ))}
        </ul>
      </div>
    </div>
  );
}
