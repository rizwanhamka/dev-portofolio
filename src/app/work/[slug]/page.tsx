import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ArrowDown, ArrowRight, ArrowUpRight, CheckCircle2, GitBranch, Globe, Lock, Mail } from "lucide-react";
import { profile } from "@/lib/content/profile";
import { Container, SectionLabel } from "@/components/ui/layout";
import { TechTag } from "@/components/ui/tech";
import { Body, Caption, H3, Meta, Title } from "@/components/ui/type";
import { Stat } from "@/components/ui/bits";
import { ProjectCover } from "@/components/site/cover";
import { ModuleView, ShotGallery } from "@/components/modules/registry";
import { BilingualCaseShell } from "@/components/modules/suitmedia-case";
import { RequirementProofList } from "@/components/modules/suitmedia-proof";
import { TRACK_LABEL, getProject, neighbours, projects, type Block } from "@/lib/content/projects";
import { suitmediaIdContent } from "@/lib/content/suitmedia-id";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  return p ? { title: p.title, description: p.summary } : {};
}

// The slug is URL data, so it resolves inside a Suspense boundary; every slug is
// prerendered by generateStaticParams, so visitors get the full page as static HTML.
export default function CaseStudy({ params }: PageProps<"/work/[slug]">) {
  return (
    <Suspense fallback={<div className="min-h-[80vh]" />}>
      <CaseStudyContent params={params} />
    </Suspense>
  );
}

interface LocaleCopy {
  locale: "en" | "id";
  roleLabel: string;
  roleValue: string;
  clientLabel: string;
  yearLabel: string;
  linksLabel: string;
  inShort: string;
  tryOnPage: string;
  rubricBadge?: string;
  openLiveLabel?: string;
  questionsTitle: string;
  questionsSub: string;
  emailCta: string;
  nextProjectLabel: string;
}

async function CaseStudyContent({ params }: { params: PageProps<"/work/[slug]">["params"] }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const { next } = neighbours(slug);

  const enCopy: LocaleCopy = {
    locale: "en",
    roleLabel: "Role",
    roleValue: p.role,
    clientLabel: "Client",
    yearLabel: "Year",
    linksLabel: p.links.length ? "Links" : "Access",
    inShort: "In short",
    tryOnPage: "Try it on this page",
    rubricBadge: slug === "suitmedia-ideas" ? "5 / 5 rubric verified live" : undefined,
    openLiveLabel: slug === "suitmedia-ideas" ? "Open live app" : undefined,
    questionsTitle: `Questions about ${p.title}?`,
    questionsSub: "I can walk you through the code or the decisions in a short call",
    emailCta: "Email me about it",
    nextProjectLabel: "Next project",
  };

  const idCopy: LocaleCopy = {
    locale: "id",
    roleLabel: "Peran",
    roleValue: "Frontend & BFF Engineer",
    clientLabel: "Klien",
    yearLabel: "Tahun",
    linksLabel: "Tautan",
    inShort: "Ringkasan untuk HR",
    tryOnPage: "Coba langsung di halaman ini",
    rubricBadge: "5 / 5 poin soal terverifikasi live",
    openLiveLabel: "Buka aplikasi live",
    questionsTitle: `Ada pertanyaan tentang ${p.title}?`,
    questionsSub: "Saya siap menjelaskan arsitektur kode atau keputusan teknisnya dalam sesi singkat",
    emailCta: "Kirim email",
    nextProjectLabel: "Proyek berikutnya",
  };

  const renderCaseBody = (
    summary: string,
    outcomes: string[] | undefined,
    story: Block[],
    copy: LocaleCopy
  ) => {
    let ch = 0;
    const bodyDemos = story.filter((b): b is Extract<Block, { type: "module" }> => b.type === "module");
    const primaryLiveHref = p.links[0]?.href;

    return (
      <>
        <Container className="pt-5">
          <p className="max-w-[46rem] text-lead text-ink-2">{summary}</p>

          {/* High-visibility Launch Bar so HR/Tech Leads immediately spot live app & repo links */}
          {p.links.length > 0 && (
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              {p.links.map((l, idx) => {
                const isPrimary = idx === 0;
                const isRepo = /git/i.test(l.label) || /git(lab|hub)/i.test(l.href);
                return (
                  <a
                    key={l.href + l.label}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={
                      isPrimary
                        ? "group inline-flex h-10 items-center gap-2 rounded-full bg-accent px-5 text-caption font-semibold text-white transition-colors duration-150 hover:bg-accent-ink"
                        : "group inline-flex h-10 items-center gap-2 rounded-full border border-accent/30 bg-accent-soft px-4 text-caption font-medium text-accent-ink transition-colors duration-150 hover:border-accent hover:bg-accent hover:text-white"
                    }
                  >
                    {isRepo ? <GitBranch size={14} strokeWidth={1.75} /> : <Globe size={14} strokeWidth={1.75} />}
                    <span>{l.label}</span>
                    <ArrowUpRight
                      size={14}
                      strokeWidth={1.75}
                      className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                );
              })}
            </div>
          )}

          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line pt-8 md:grid-cols-4">
            <Fact label={copy.roleLabel}>{copy.roleValue}</Fact>
            <Fact label={copy.clientLabel}>{p.client}</Fact>
            <Fact label={copy.yearLabel}>{p.year}</Fact>
            <Fact label={copy.linksLabel}>
              {p.links.length ? (
                <span className="flex flex-col items-start gap-2">
                  {p.links.map((l) => (
                    <a
                      key={l.href + l.label}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1 rounded-xs border border-accent/25 bg-accent-soft px-2 py-0.5 text-caption font-medium text-accent-ink transition-colors duration-150 hover:border-accent hover:bg-accent hover:text-white"
                    >
                      <span>{l.label}</span>
                      <ArrowUpRight
                        size={13}
                        strokeWidth={1.75}
                        className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </a>
                  ))}
                </span>
              ) : (
                <span className="inline-flex items-center gap-2">
                  <Lock size={14} strokeWidth={1.5} className="text-ink-3" /> Private
                </span>
              )}
            </Fact>
          </dl>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            {p.stack.map((s) => (
              <TechTag key={s} name={s} />
            ))}
          </div>
          {p.privateNote && <Caption className="mt-4">{p.privateNote}</Caption>}

          {(outcomes?.length || bodyDemos.length > 0) && (
            <div className="mt-10 grid gap-6 rounded-xl border border-line bg-wash p-6 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:p-8">
              {outcomes?.length ? (
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <Meta>{copy.inShort}</Meta>
                    {copy.rubricBadge && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-positive-soft px-2.5 py-0.5 font-mono text-[11px] font-medium text-positive">
                        <CheckCircle2 size={12} />
                        {copy.rubricBadge}
                      </span>
                    )}
                  </div>
                  <ul className="mt-4 flex flex-col gap-2.5">
                    {outcomes.map((o) => (
                      <li key={o} className="flex gap-3 text-body text-ink">
                        <span aria-hidden className="mt-[9px] size-1.5 shrink-0 rotate-45 rounded-[1px] bg-accent" />
                        <span>{o}</span>
                      </li>
                    ))}
                  </ul>
                  {copy.openLiveLabel && primaryLiveHref && (
                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      <a
                        href={primaryLiveHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-9 items-center gap-1.5 rounded-full bg-accent px-4 text-caption font-semibold text-white transition-colors duration-150 hover:bg-accent-ink"
                      >
                        {copy.openLiveLabel}
                        <ArrowUpRight size={14} strokeWidth={1.75} />
                      </a>
                      <a
                        href="#proof-section"
                        className="inline-flex h-9 items-center gap-1.5 rounded-full border border-accent/30 bg-page px-4 text-caption font-medium text-accent-ink transition-colors duration-150 hover:border-accent hover:bg-accent-soft"
                      >
                        {copy.locale === "id" ? "Lihat bukti 1–5" : "Jump to 1–5 proof"}
                        <ArrowDown size={13} strokeWidth={1.75} />
                      </a>
                    </div>
                  )}
                </div>
              ) : (
                <div />
              )}
              {bodyDemos.length > 0 && (
                <nav aria-label="Interactive demos on this page" className="min-w-0">
                  <Meta>{copy.tryOnPage}</Meta>
                  <ul className="mt-3 flex flex-col">
                    {bodyDemos.map((d) => (
                      <li key={d.module}>
                        <a
                          href={`#demo-${d.module}`}
                          className="group flex min-h-10 items-center justify-between gap-3 border-t border-line py-2 text-caption text-ink-2 transition-colors duration-150 hover:text-ink"
                        >
                          <span>{d.title}</span>
                          <ArrowDown
                            size={14}
                            strokeWidth={1.5}
                            className="shrink-0 text-ink-3 transition-transform duration-150 group-hover:translate-y-0.5"
                          />
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              )}
            </div>
          )}
        </Container>

        <Container className="mt-12 md:mt-16">
          <div className="rounded-xl bg-wash p-4 sm:p-6 md:p-8">
            <ProjectCover slug={p.slug} priority />
          </div>
        </Container>

        <div className="pb-16">
          {story.map((b, i) => {
            if (b.type === "chapter" || b.type === "list" || b.type === "code") ch++;
            return <BlockView key={i} block={b} index={ch} locale={copy.locale} />;
          })}
        </div>

        <Container className="pb-10">
          <div className="flex flex-col items-start justify-between gap-4 border-t border-line pt-8 sm:flex-row sm:items-center">
            <div>
              <Title>{copy.questionsTitle}</Title>
              <Caption className="mt-1">{copy.questionsSub}</Caption>
            </div>
            <a
              href={`mailto:${profile.email}?subject=${encodeURIComponent(`About ${p.title}`)}`}
              className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full bg-ink px-5 text-caption font-medium text-white transition-opacity duration-150 hover:opacity-85"
            >
              <Mail size={16} strokeWidth={1.5} /> {copy.emailCta}
            </a>
          </div>
        </Container>

        <Container className="pb-20 md:pb-28">
          <Link
            href={`/work/${next.slug}`}
            className="group grid items-center gap-6 rounded-xl bg-wash p-6 transition-colors duration-200 hover:bg-raised md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] md:p-10"
          >
            <div className="min-w-0">
              <Meta>{copy.nextProjectLabel}</Meta>
              <div className="mt-3 flex items-center gap-3 text-h3 font-semibold text-ink md:text-h2">
                {next.title}
                <ArrowRight
                  size={28}
                  strokeWidth={1.5}
                  className="text-ink-3 transition-transform duration-150 group-hover:translate-x-1 group-hover:text-ink"
                />
              </div>
              <Body className="mt-2">{next.summary}</Body>
            </div>
            <ProjectCover slug={next.slug} />
          </Link>
        </Container>
      </>
    );
  };

  if (slug === "suitmedia-ideas") {
    return (
      <article>
        <BilingualCaseShell
          kickerEn={p.tracks.map((t) => TRACK_LABEL[t]).join(" · ")}
          kickerId="Frontend · Full-stack · Studi Kasus"
          title={p.title}
          enView={renderCaseBody(p.summary, p.outcomes, p.story, enCopy)}
          idView={renderCaseBody(
            suitmediaIdContent.summary,
            suitmediaIdContent.outcomes,
            suitmediaIdContent.story,
            idCopy
          )}
        />
      </article>
    );
  }

  return (
    <article>
      <Container className="pt-10 md:pt-16">
        <div className="animate-rise">
          <Meta>{p.tracks.map((t) => TRACK_LABEL[t]).join(" · ")}</Meta>
          <h1 className="mt-4 max-w-[16ch] text-[2.5rem] leading-[2.75rem] font-semibold tracking-[-0.025em] text-ink md:text-[4rem] md:leading-[4.25rem] md:tracking-[-0.03em]">
            {p.title}
          </h1>
        </div>
      </Container>
      {renderCaseBody(p.summary, p.outcomes, p.story, enCopy)}
    </article>
  );
}

function RichText({ text }: { text: string }) {
  const parts = text.split(/(==[^=]+==|\*\*[^*]+\*\*|`[^`]+`|#[0-9a-fA-F]{6}\b)/g);
  return (
    <>
      {parts.map((part, idx) => {
        if (part.startsWith("==") && part.endsWith("==")) {
          return (
            <mark
              key={idx}
              className="rounded-xs bg-accent-soft px-1.5 py-0.5 font-medium text-accent-ink"
            >
              {part.slice(2, -2)}
            </mark>
          );
        }
        if (part.startsWith("**") && part.endsWith("**")) {
          return (
            <strong key={idx} className="font-semibold text-ink">
              {part.slice(2, -2)}
            </strong>
          );
        }
        if (part.startsWith("`") && part.endsWith("`")) {
          return (
            <code
              key={idx}
              className="rounded-xs border border-line bg-raised px-1.5 py-0.5 font-mono text-[0.84em] text-ink break-words"
            >
              {part.slice(1, -1)}
            </code>
          );
        }
        if (/^#[0-9a-fA-F]{6}$/.test(part)) {
          return (
            <span
              key={idx}
              className="inline-flex items-center gap-1.5 rounded-xs border border-line bg-wash px-1.5 py-0.5 font-mono text-[12px] leading-none text-ink align-baseline"
            >
              <span
                aria-hidden
                className="size-2.5 shrink-0 rounded-[2px] border border-line-strong"
                style={{ backgroundColor: part }}
              />
              {part}
            </span>
          );
        }
        return <span key={idx}>{part}</span>;
      })}
    </>
  );
}

function Fact({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="min-w-0">
      <dt className="text-meta text-ink-3">{label}</dt>
      <dd className="mt-2 text-caption text-ink">{children}</dd>
    </div>
  );
}

function BlockView({
  block,
  index,
  locale,
}: {
  block: Block;
  index: number;
  locale: "en" | "id";
}) {
  const num = String(index).padStart(2, "0");
  switch (block.type) {
    case "chapter":
      return (
        <Container className="mt-20 md:mt-28">
          <div className="grid gap-6 md:grid-cols-12">
            <div className="min-w-0 md:col-span-4">
              <SectionLabel timecode={num} label={block.label} />
            </div>
            <div className="min-w-0 md:col-span-8">
              <H3>{block.title}</H3>
              <div className="mt-5 flex max-w-[42rem] flex-col gap-4">
                {block.body.map((para, i) => (
                  <p key={i} className="text-[1.0625rem] leading-[1.75rem] text-ink-2">
                    <RichText text={para} />
                  </p>
                ))}
              </div>
              {block.takeaway && (
                <div className="mt-6 max-w-[42rem] rounded-r-lg border-l-2 border-accent bg-wash px-4 py-3.5 text-caption leading-relaxed text-ink">
                  {block.takeaway}
                </div>
              )}
            </div>
          </div>
        </Container>
      );
    case "list":
      return (
        <Container className="mt-20 md:mt-28">
          <div className="grid gap-6 md:grid-cols-12">
            <div className="min-w-0 md:col-span-4">
              <SectionLabel timecode={num} label={block.label} />
            </div>
            <div className="min-w-0 md:col-span-8">
              <H3>{block.title}</H3>
              <dl className="mt-6 grid gap-x-8 sm:grid-cols-2">
                {block.items.map((it) => (
                  <div key={it.title} className="min-w-0 border-t border-line py-4">
                    <dt className="font-mono text-caption font-semibold text-ink">{it.title}</dt>
                    <dd className="mt-1 text-caption leading-relaxed text-ink-2">{it.body}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Container>
      );
    case "facts":
      return (
        <Container className="mt-20 md:mt-28">
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 border-y border-line py-10 md:grid-cols-4">
            {block.items.map((f) => (
              <Stat key={f.label} value={f.value} label={f.label} />
            ))}
          </div>
        </Container>
      );
    case "gallery":
      return (
        <Container className="mt-16 md:mt-20">
          <div className="mb-6 max-w-[42rem]">
            <Title>{block.title}</Title>
            <Caption className="mt-2">{block.caption}</Caption>
          </div>
          <ShotGallery shots={block.shots} />
        </Container>
      );
    case "module":
      return (
        <Container id={`demo-${block.module}`} className="mt-16 scroll-mt-8 md:mt-20">
          <div className="mb-6 max-w-[42rem]">
            <Title>{block.title}</Title>
            <Caption className="mt-2">{block.caption}</Caption>
          </div>
          <div className="overflow-hidden rounded-xl border border-line bg-page p-4 sm:p-6 md:p-8">
            <ModuleView module={block.module} locale={locale} />
          </div>
        </Container>
      );
    case "code":
      return (
        <Container id="proof-section" className="mt-20 scroll-mt-8 md:mt-28">
          <div className="grid gap-6 md:grid-cols-12">
            <div className="min-w-0 md:col-span-4">
              <SectionLabel timecode={num} label={block.label} />
            </div>
            <div className="min-w-0 md:col-span-8">
              <H3>{block.title}</H3>
              <RequirementProofList items={block.files} />
            </div>
          </div>
        </Container>
      );
  }
}
