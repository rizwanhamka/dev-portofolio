import type { Metadata } from "next";
import { Container } from "@/components/ui/layout";
import { Meta } from "@/components/ui/type";
import { ButtonLink } from "@/components/ui/button";
import { KineticHero } from "@/components/motion/kinetic-hero";
import { MotionSwitch } from "@/components/motion/motion-switch";
import { Reel } from "@/components/motion/reel";
import { MotionGrid } from "@/components/motion/grid";
import { ClientMarquee } from "@/components/home/clients";
import { CommentWall } from "@/components/home/comment-wall";
import { motionPieces } from "@/lib/content/motion";
import { profile } from "@/lib/content/profile";

export const metadata: Metadata = {
  title: "Motion",
  description: "Motion graphics, VFX, video and 3D for PIONIR Gadjah Mada, BEI, KPEI, KSEI, Sribu x Daya and OJK since 2020.",
};

const REEL = ["pionir-dday-2026", "bei-kpei-ksei", "pionir-aftermovie-2025", "unreal-ocean", "sribu-daya", "ojk"];
const reel = REEL.map((s) => motionPieces.find((m) => m.slug === s)).filter((m) => m !== undefined);

/** Text whose letters roll up on hover; the copy underneath is hidden from screen readers. */
function Roll({ text }: { text: string }) {
  return (
    <span className="roll" aria-label={text}>
      {text.split("").map((c, i) => (
        <span key={i} aria-hidden style={{ ["--i" as string]: i }}>
          <span>{c}</span>
          <span>{c}</span>
        </span>
      ))}
    </span>
  );
}
const TOOLS = ["After Effects", "Premiere Pro", "Blender", "Unreal Engine", "Illustrator", "Photoshop"];

export default function Motion() {
  return (
    <>
      {/* The opening: kinetic type */}
      <Container className="pt-6 md:pt-10">
        <h1 className="sr-only">Motion graphics, VFX and 3D</h1>
        <KineticHero />
        <div className="mt-6 flex flex-col gap-6 border-t border-line pt-5 md:flex-row md:items-center md:justify-between">
          <span className="text-caption text-accent">✦ Open for motion commissions</span>
          <div className="flex flex-col items-start gap-3 md:items-end">
            <div className="flex items-center gap-6">
              <a href="#reel" className="text-body text-ink">
                <Roll text="See the reel [→]" />
              </a>
              <a href="https://rizwanworks.site" className="text-body text-ink-2 hover:text-ink">
                <Roll text="rizwanworks.site ↗" />
              </a>
            </div>
          </div>
        </div>
        <div className="mt-4 flex justify-end">
          <MotionSwitch />
        </div>
      </Container>

      {/* A band of tools that slides with the scroll */}
      <div aria-hidden className="scrub-band my-20 overflow-hidden select-none md:my-28">
        <div className="scrub-track flex w-max gap-10 text-[3.5rem] leading-none font-[450] tracking-[-0.04em] whitespace-nowrap text-ink md:text-[7.5rem]">
          {[...TOOLS, ...TOOLS].map((t, i) => (
            <span key={i} className={i % 2 ? "text-ink/15" : ""}>
              {t}
            </span>
          ))}
        </div>
        <div className="scrub-track-r mt-3 flex w-max gap-10 font-mono text-meta tracking-[0.2em] whitespace-nowrap text-ink-3 uppercase md:text-caption">
          {Array.from({ length: 24 }, (_, i) => (
            <span key={i}>◆ 00:00:{String(i * 2).padStart(2, "0")}:00</span>
          ))}
        </div>
      </div>

      <Container id="reel" className="scroll-mt-24">
        <div className="flex items-baseline gap-3">
          <span className="text-accent">◆</span>
          <Meta>01 · Selected reel</Meta>
        </div>
        <div className="mt-8">
          <Reel pieces={reel} />
        </div>
      </Container>

      <Container className="pt-24 md:pt-32">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex items-baseline gap-3">
              <span className="text-accent">◆</span>
              <Meta>02 · Everything</Meta>
            </div>
            <h2 className="mt-4 text-h2 font-[450] tracking-[-0.02em] text-ink">{motionPieces.length} pieces, newest first</h2>
          </div>
        </div>
        <div className="mt-8">
          <MotionGrid pieces={motionPieces} />
        </div>

        <ClientMarquee />
        <CommentWall className="mt-16 md:mt-20" />

        <div className="mt-24 mb-8 flex flex-col items-start justify-between gap-6 border-t border-line pt-10 md:mt-32 md:flex-row md:items-end">
          <div>
            <Meta>Need a bumper, an explainer or an opening?</Meta>
            <p className="mt-3 max-w-[34rem] text-title text-ink">Send a brief and a deadline. That is enough to start.</p>
          </div>
          <ButtonLink href={`mailto:${profile.email}?subject=Motion%20commission`}>Write to me</ButtonLink>
        </div>
      </Container>
    </>
  );
}
