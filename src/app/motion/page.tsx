import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/layout";
import { Meta } from "@/components/ui/type";
import { TextLink } from "@/components/ui/bits";
import { MotionTile } from "@/components/motion/tile";
import { motionClients, motionPieces } from "@/lib/content/motion";

export const metadata: Metadata = {
  title: "Motion",
  description: "Motion graphics, VFX, video and 3D for PIONIR Gadjah Mada, BEI, KPEI, KSEI, Sribu x Daya and OJK since 2020.",
};

// A rhythm of widths so the grid never reads as a template
const SPANS = ["lg:col-span-8", "lg:col-span-4", "lg:col-span-4", "lg:col-span-4", "lg:col-span-4", "lg:col-span-6", "lg:col-span-6"];

export default function Motion() {
  return (
    <>
      <Container className="pt-10 md:pt-16">
        <div className="animate-rise grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <Image src="/brand/zwnzs.png" alt="zwnzs, Rizwan's motion mark" width={480} height={185} className="h-12 w-auto" priority />
            <h1 className="mt-6 text-[2.5rem] leading-[2.75rem] font-[450] tracking-[-0.025em] text-ink md:text-[4rem] md:leading-[4.25rem] md:tracking-[-0.03em]">Motion, VFX and 3D</h1>
            <p className="mt-5 max-w-[40rem] text-lead text-ink-2">
              500+ deliveries since 2020, from capital market explainers to the bumpers that open UGM&apos;s biggest student event. I script After Effects to
              automate the repetitive steps, which is how the engineering started.
            </p>
          </div>
          <div className="flex flex-col gap-2 md:col-span-4 md:items-end">
            <TextLink href="https://rizwanworks.site">rizwanworks.site</TextLink>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-2 border-y border-line py-5">
          <Meta>Clients</Meta>
          {motionClients.map((c) => (
            <span key={c} className="text-caption text-ink-2">
              {c}
            </span>
          ))}
        </div>
      </Container>

      <Container className="py-12 md:py-16">
        <ul className="grid grid-cols-1 gap-x-4 gap-y-10 sm:grid-cols-2 lg:grid-cols-12">
          {motionPieces.map((m, i) => (
            <li key={m.slug} className={SPANS[i % SPANS.length]}>
              <MotionTile piece={m} />
            </li>
          ))}
        </ul>
      </Container>
    </>
  );
}
