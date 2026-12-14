import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { ScaledScreen } from "@/components/ui/frame";
import { SCREENS } from "@/components/screens";
import { cn } from "@/lib/cn";

/**
 * A project's cover. Drop a real screenshot at /public/work/<slug>.webp (or .png / .jpg,
 * 16:10, at least 1600px wide) and it replaces the code-built screen automatically.
 */
export function ProjectCover({ slug, className, priority }: { slug: string; className?: string; priority?: boolean }) {
  const real = ["webp", "png", "jpg"].map((ext) => `/work/${slug}.${ext}`).find((p) => fs.existsSync(path.join(process.cwd(), "public", p)));
  const screen = SCREENS[slug];
  return (
    <div className={cn("overflow-hidden rounded-sm bg-page shadow-frame ring-1 ring-line", className)}>
      {real ? (
        <Image quality={90} src={real} alt="" width={1600} height={1000} className="h-auto w-full" priority={priority} sizes="(min-width: 1024px) 60vw, 100vw" />
      ) : screen ? (
        <ScaledScreen>{screen.render()}</ScaledScreen>
      ) : null}
    </div>
  );
}
