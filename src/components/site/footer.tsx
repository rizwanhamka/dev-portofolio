import Link from "next/link";
import { Container } from "@/components/ui/layout";
import { Meta } from "@/components/ui/type";
import { profile } from "@/lib/content/profile";

export function Footer() {
  return (
    <footer className="border-t border-line pb-28 md:pb-32 print:hidden">
      <Container className="flex flex-col gap-6 pt-8 md:flex-row md:items-center md:justify-between">
        <Meta>
          © 2026 {profile.name} · {profile.location} · {profile.timezone}
        </Meta>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-caption text-ink-2">
          {profile.links.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="transition-colors duration-150 hover:text-ink">
              {l.label}
            </a>
          ))}
          <Link href="/resume" className="transition-colors duration-150 hover:text-ink">
            Résumé
          </Link>
          <Link href="/system" className="transition-colors duration-150 hover:text-ink">
            Design system
          </Link>
        </nav>
      </Container>
    </footer>
  );
}
