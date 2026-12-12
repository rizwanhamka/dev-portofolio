import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ArrowRight, Lock } from "lucide-react";
import { Container, SectionLabel } from "@/components/ui/layout";
import { Body, Caption, H3, Meta, Title } from "@/components/ui/type";
import { Stat, Tag, TextLink } from "@/components/ui/bits";
import { ProjectCover } from "@/components/site/cover";
import { ModuleView, ShotGallery } from "@/components/modules/registry";
import { TRACK_LABEL, getProject, neighbours, projects, type Block } from "@/lib/content/projects";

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

async function CaseStudyContent({ params }: { params: PageProps<"/work/[slug]">["params"] }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const { next } = neighbours(slug);
  let chapter = 0;

  return (
    <article>
      <Container className="pt-10 md:pt-16">
        <div className="animate-rise">
          <Meta>
            {p.tracks.map((t) => TRACK_LABEL[t]).join(" · ")}
          </Meta>
          <h1 className="mt-4 max-w-[16ch] text-[2.5rem] leading-[2.75rem] font-[450] tracking-[-0.025em] text-ink md:text-[4rem] md:leading-[4.25rem] md:tracking-[-0.03em]">{p.title}</h1>
          <p className="mt-5 max-w-[40rem] text-lead text-ink-2">{p.summary}</p>
        </div>

        <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line pt-8 md:grid-cols-4">
          <Fact label="Role">{p.role}</Fact>
          <Fact label="Client">{p.client}</Fact>
          <Fact label="Year">{p.year}</Fact>
          <Fact label={p.links.length ? "Links" : "Access"}>
            {p.links.length ? (
              <span className="flex flex-col items-start gap-1">
                {p.links.map((l) => (
                  <TextLink key={l.href + l.label} href={l.href} className="text-caption">
                    {l.label}
                  </TextLink>
                ))}
              </span>
            ) : (
              <span className="inline-flex items-center gap-2">
                <Lock size={14} strokeWidth={1.5} className="text-ink-3" /> Private
              </span>
            )}
          </Fact>
        </dl>
        <div className="mt-6 flex flex-wrap gap-2">
          {p.stack.map((s) => (
            <Tag key={s}>{s}</Tag>
          ))}
        </div>
        {p.privateNote && <Caption className="mt-4">{p.privateNote}</Caption>}
      </Container>

      <Container className="mt-12 md:mt-16">
        <div className="rounded-xl bg-wash p-4 sm:p-8 md:p-14">
          <ProjectCover slug={p.slug} priority />
        </div>
      </Container>

      <div className="pb-16">
        {p.story.map((b, i) => {
          if (b.type === "chapter" || b.type === "list") chapter++;
          return <BlockView key={i} block={b} index={chapter} />;
        })}
      </div>

      <Container className="pb-20 md:pb-28">
        <Link href={`/work/${next.slug}`} className="group grid items-center gap-6 rounded-xl bg-wash p-6 transition-colors duration-200 hover:bg-raised md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] md:p-10">
          <div>
            <Meta>Next project</Meta>
            <div className="mt-3 flex items-center gap-3 text-h3 font-[450] text-ink md:text-h2">
              {next.title}
              <ArrowRight size={28} strokeWidth={1.5} className="text-ink-3 transition-transform duration-150 group-hover:translate-x-1 group-hover:text-ink" />
            </div>
            <Body className="mt-2">{next.summary}</Body>
          </div>
          <ProjectCover slug={next.slug} />
        </Link>
      </Container>
    </article>
  );
}

function Fact({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-meta text-ink-3">{label}</dt>
      <dd className="mt-2 text-caption text-ink">{children}</dd>
    </div>
  );
}

function BlockView({ block, index }: { block: Block; index: number }) {
  const num = String(index).padStart(2, "0");
  switch (block.type) {
    case "chapter":
      return (
        <Container className="mt-20 md:mt-28">
          <div className="grid gap-6 md:grid-cols-12">
            <div className="md:col-span-4">
              <SectionLabel timecode={num} label={block.label} />
            </div>
            <div className="md:col-span-8">
              <H3>{block.title}</H3>
              <div className="mt-5 flex max-w-[40rem] flex-col gap-4">
                {block.body.map((para, i) => (
                  <p key={i} className="text-[1.0625rem] leading-[1.75rem] text-ink-2">
                    {para}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </Container>
      );
    case "list":
      return (
        <Container className="mt-20 md:mt-28">
          <div className="grid gap-6 md:grid-cols-12">
            <div className="md:col-span-4">
              <SectionLabel timecode={num} label={block.label} />
            </div>
            <div className="md:col-span-8">
              <H3>{block.title}</H3>
              <dl className="mt-6 grid gap-x-8 sm:grid-cols-2">
                {block.items.map((it) => (
                  <div key={it.title} className="border-t border-line py-4">
                    <dt className="font-mono text-caption text-ink">{it.title}</dt>
                    <dd className="mt-1 text-caption text-ink-2">{it.body}</dd>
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
          <div className="mb-6 max-w-[40rem]">
            <Title>{block.title}</Title>
            <Caption className="mt-2">{block.caption}</Caption>
          </div>
          <ShotGallery shots={block.shots} />
        </Container>
      );
    case "module":
      return (
        <Container className="mt-16 md:mt-20">
          <div className="mb-6 max-w-[40rem]">
            <Title>{block.title}</Title>
            <Caption className="mt-2">{block.caption}</Caption>
          </div>
          <div className="rounded-xl border border-line bg-page p-5 md:p-8">
            <ModuleView module={block.module} />
          </div>
        </Container>
      );
  }
}
