import Link from "next/link";
import { Download } from "lucide-react";
import { Container } from "@/components/ui/layout";
import { ButtonLink } from "@/components/ui/button";
import { profile } from "@/lib/content/profile";
import { Mark } from "./mark";
import { HeaderNav, SearchButton } from "./header-nav";

/** Top bar: the name, the site's sections, search and the CV. The dock repeats the sections at the bottom of the screen. */
export function Header() {
  return (
    <header className="relative z-40 print:hidden">
      <Container className="flex h-16 items-center justify-between gap-6 md:h-20">
        <Link href="/" className="flex shrink-0 items-center gap-3 text-[17px] font-medium tracking-[-0.01em] text-ink">
          <Mark />
          <span className="max-[380px]:sr-only">{profile.short}</span>
        </Link>
        <HeaderNav />
        <div className="flex items-center gap-2">
          <SearchButton />
          <ButtonLink href={profile.cv} download variant="secondary" size="md" icon={<Download size={16} strokeWidth={1.5} />}>
            CV
          </ButtonLink>
        </div>
      </Container>
    </header>
  );
}
