import Link from "next/link";
import { Download } from "lucide-react";
import { Container } from "@/components/ui/layout";
import { ButtonLink } from "@/components/ui/button";
import { profile } from "@/lib/content/profile";
import { Mark } from "./mark";

/** Quiet top bar: the name, availability, one button. Navigation lives in the dock. */
export function Header() {
  return (
    <header className="relative z-40">
      <Container className="flex h-16 items-center justify-between gap-6 md:h-20">
        <Link href="/" className="flex items-center gap-3 text-[17px] font-medium tracking-[-0.01em] text-ink">
          <Mark />
          {profile.short}
        </Link>
        <div className="flex items-center gap-6">
          <span className="hidden items-center gap-2 text-caption text-ink-2 md:inline-flex">
            <span aria-hidden className="size-2 rounded-full bg-positive" />
            Available from January 2027
          </span>
          <ButtonLink href={profile.cv} download variant="secondary" size="md" icon={<Download size={16} strokeWidth={1.5} />}>
            CV
          </ButtonLink>
        </div>
      </Container>
    </header>
  );
}
