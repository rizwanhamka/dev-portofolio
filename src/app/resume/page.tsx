import type { Metadata } from "next";
import Link from "next/link";
import { Download } from "lucide-react";
import { Container } from "@/components/ui/layout";
import { ButtonLink } from "@/components/ui/button";
import { awards, experience, profile } from "@/lib/content/profile";
import { projects, TRACK_LABEL } from "@/lib/content/projects";
import { PrintButton } from "./print-button";

export const metadata: Metadata = {
  title: "Résumé",
  description: `${profile.name}: software engineer, ML and motion. Education, experience, selected projects and skills on one page.`,
};

// The projects a recruiter should see first, in this order
const SELECTED = ["phishing-detector", "motion-it", "bem-km-sv-ugm", "lsp-ugm", "hana", "yayasan-matholiul-huda", "chiffon-wonosari", "infogempa-indonesia"];

/** A plain, ATS-readable résumé. It prints to A4 without the site chrome. */
export default function Resume() {
  const selected = SELECTED.map((s) => projects.find((p) => p.slug === s)!).filter(Boolean);
  return (
    <Container className="max-w-[920px] pt-8 pb-24 print:max-w-none print:p-0">
      <div className="mb-10 flex flex-wrap items-center justify-between gap-3 print:hidden">
        <p className="text-caption text-ink-3">One page, the same facts as the case studies. Prints without the site around it</p>
        <div className="flex flex-wrap gap-2">
          <PrintButton />
          <ButtonLink href={profile.cv} download variant="secondary" size="md" icon={<Download size={16} strokeWidth={1.5} />}>
            Designed PDF
          </ButtonLink>
        </div>
      </div>

      <article className="resume text-ink">
        <header className="border-b border-line pb-6">
          <h1 className="text-[2.25rem] leading-[2.5rem] font-[450] tracking-[-0.02em]">{profile.name}</h1>
          <p className="mt-2 text-lead text-ink-2">{profile.role}</p>
          <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-caption text-ink-2">
            <a href={`mailto:${profile.email}`} className="hover:text-ink">
              {profile.email}
            </a>
            <span>{profile.phone}</span>
            <span>
              {profile.location} ({profile.timezone})
            </span>
            {profile.links.map((l) => (
              <a key={l.href} href={l.href} className="hover:text-ink">
                {l.href.replace(/^https?:\/\//, "")}
              </a>
            ))}
          </p>
          <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-positive-soft px-3 py-1 text-caption text-positive print:bg-transparent print:p-0">
            <span aria-hidden className="size-1.5 rounded-full bg-positive" />
            {profile.availability}
          </p>
        </header>

        <Block title="Education">
          <Row left={profile.education.period}>
            <div className="font-medium">{profile.education.school}</div>
            <div className="text-ink-2">
              {profile.education.program} · GPA {profile.education.gpa} / 4.00
            </div>
            <div className="mt-1 text-ink-3">Coursework: {profile.education.coursework.join(", ")}</div>
          </Row>
        </Block>

        <Block title="Selected projects">
          {selected.map((p) => (
            <Row key={p.slug} left={p.year}>
              <div className="flex flex-wrap items-baseline gap-x-2">
                <Link href={`/work/${p.slug}`} className="font-medium hover:text-accent-ink">
                  {p.title}
                </Link>
                <span className="text-ink-3">
                  {p.role} · {p.tracks.map((t) => TRACK_LABEL[t]).join(", ")}
                </span>
              </div>
              <div className="text-ink-2">{p.summary}</div>
              {p.outcomes && (
                <ul className="mt-1 list-disc pl-5 text-ink-2 marker:text-ink-3">
                  {p.outcomes.slice(0, 2).map((o, i) => (
                    <li key={o} className={i > 0 ? "print:hidden" : undefined}>
                      {o}
                    </li>
                  ))}
                </ul>
              )}
              <div className="mt-1 font-mono text-[12px] text-ink-3">{p.stack.join(" · ")}</div>
            </Row>
          ))}
          <p className="mt-3 text-caption text-ink-3 print:hidden">
            {projects.length - selected.length} more projects in{" "}
            <Link href="/#work" className="text-accent-ink hover:underline">
              the full index
            </Link>
          </p>
        </Block>

        <Block title="Experience">
          {experience.map((e) => (
            <Row key={e.org + e.role} left={e.period}>
              <div>
                <span className="font-medium">{e.role}</span> <span className="text-ink-3">· {e.org}</span>
              </div>
              <div className="text-ink-2">{e.note}</div>
            </Row>
          ))}
        </Block>

        <Block title="Skills">
          {profile.skills.map((s) => (
            <Row key={s.group} left={s.group}>
              <div className="text-ink-2">{s.items.join(", ")}</div>
            </Row>
          ))}
        </Block>

        <Block title="Awards">
          {awards.map((a) => (
            <Row key={a.title + a.org} left={a.year || "–"}>
              <div>
                <span className="font-medium">{a.title}</span> <span className="text-ink-3">· {a.org}</span>
              </div>
            </Row>
          ))}
        </Block>
      </article>
    </Container>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-8 print:mt-4">
      <h2 className="mb-2 break-after-avoid text-meta tracking-[0.06em] text-ink-3 uppercase">{title}</h2>
      <div className="flex flex-col">{children}</div>
    </section>
  );
}

function Row({ left, children }: { left: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-x-6 gap-y-1 border-t border-line py-3 text-caption break-inside-avoid sm:grid-cols-[140px_minmax(0,1fr)] print:grid-cols-[120px_minmax(0,1fr)] print:py-1.5">
      <div className="font-mono text-[12px] text-ink-3">{left}</div>
      <div>{children}</div>
    </div>
  );
}
