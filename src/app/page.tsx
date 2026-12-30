import { ArrowRight, Download } from "lucide-react";
import { Container, Section } from "@/components/ui/layout";
import { TechTag } from "@/components/ui/tech";
import { ClientMarquee } from "@/components/home/clients";
import { CommentWall } from "@/components/home/comment-wall";
import { Body, Caption, Meta } from "@/components/ui/type";
import { ButtonLink } from "@/components/ui/button";
import { Stat, TextLink } from "@/components/ui/bits";
import { ProjectCover } from "@/components/site/cover";
import { HeroTimeline, type Clip } from "@/components/home/hero-timeline";
import { WorkIndex } from "@/components/home/work-index";
import { LabStill } from "@/components/home/lab-art";
import { AttentionText } from "@/components/home/attention-text";
import { CopyEmail, RoleChips } from "@/components/home/bits";
import { LazyClassifier } from "@/components/ml/lazy";
import { MotionStill } from "@/components/motion/still";
import { MotionTile } from "@/components/motion/tile";
import { awards, experience, profile } from "@/lib/content/profile";
import { projects } from "@/lib/content/projects";
import { motionClients, motionPieces } from "@/lib/content/motion";

const CLIPS: Clip[] = [
  { id: "suitmedia-ideas", track: 2, label: "Suitmedia Ideas", short: "Suitmedia", kind: "Design system & BFF proxy", href: "/work/suitmedia-ideas" },
  { id: "motion-it", track: 2, label: "Motion It!", short: "Motion It!", kind: "Agent-native animation studio", href: "/work/motion-it" },
  { id: "bem-km-sv-ugm", track: 3, label: "BEM KM SV UGM", short: "BEM", kind: "Next.js + Supabase platform", href: "/work/bem-km-sv-ugm" },
  { id: "phishing-detector", track: 1, label: "Phishing detector", short: "Phishing", kind: "Calibrated classifier, 97.6% accurate", href: "/work/phishing-detector" },
  { id: "reel-bei", track: 0, label: "BEI, KPEI and KSEI", short: "BEI", kind: "Capital market explainer", href: "/motion" },
  { id: "perantara-fest", track: 3, label: "Perantara Fest", short: "Perantara", kind: "Web pitch deck & concert site", href: "/work/perantara-fest" },
  { id: "hana", track: 2, label: "Hana", short: "Hana", kind: "Personal AI assistant", href: "/work/hana" },
  { id: "lab", track: 1, label: "ML lab", short: "Lab", kind: "Classifiers you can train", href: "/lab" },
];

const reel = (slug: string) => motionPieces.find((m) => m.slug === slug)!;

export default function Home() {
  const previews = {
    ...Object.fromEntries(["suitmedia-ideas", "motion-it", "bem-km-sv-ugm", "phishing-detector", "perantara-fest", "hana"].map((id) => [id, <ProjectCover key={id} slug={id} className="rounded-none shadow-none ring-0" />])),
    lab: <LabStill />,
    "reel-bei": <MotionStill piece={reel("bei-kpei-ksei")} label />,
  };

  const items = projects.map((p) => ({
    slug: p.slug,
    title: p.title,
    kind: p.kind,
    year: p.year,
    role: p.role,
    summary: p.summary,
    tracks: p.tracks,
    isPrivate: !!p.privateNote,
  }));
  const covers = Object.fromEntries(projects.map((p) => [p.slug, <ProjectCover key={p.slug} slug={p.slug} />]));

  return (
    <>
      {/* Hero ------------------------------------------------------------------------------ */}
      <Container className="pt-8 pb-16 md:pt-16 md:pb-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="animate-rise lg:col-span-5">
            <Meta>Software engineering · UGM · Yogyakarta</Meta>
            <h1 className="mt-5 text-[2.5rem] leading-[2.75rem] font-[400] tracking-[-0.025em] text-ink-2 md:text-[3.5rem] md:leading-[3.75rem] md:tracking-[-0.03em]">
              I build <strong className="font-semibold text-ink">web platforms</strong>, train{" "}
              <em className="font-medium italic text-ink">models that ship</em>, and{" "}
              <strong className="font-semibold italic text-ink">animate</strong> the parts{" "}
              <em className="italic text-ink">in between</em>
            </h1>
            <p className="mt-6 max-w-[32rem] text-lead text-ink-2">
              I&apos;m Rizwan, a Software Engineering student at Universitas Gadjah Mada with six years of motion design behind my code. Open to a 4–5 month
              internship from January 2027.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <ButtonLink href="#work" icon={<ArrowRight size={16} strokeWidth={1.5} />}>
                See the work
              </ButtonLink>
              <ButtonLink href={profile.cv} download variant="secondary" icon={<Download size={16} strokeWidth={1.5} />}>
                Download CV
              </ButtonLink>
            </div>
            <RoleChips />
          </div>
          <div className="lg:col-span-7">
            <HeroTimeline clips={CLIPS} previews={previews} />
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-line pt-10 md:mt-24 md:grid-cols-4">
          {profile.facts.map((f) => (
            <Stat key={f.label} value={f.value} label={f.label} />
          ))}
        </div>
        <ClientMarquee />
        <CommentWall className="mt-16 md:mt-20" />
      </Container>

      {/* Work ------------------------------------------------------------------------------ */}
      <Section
        id="work"
        label="Selected work"
        timecode="01"
        title="Sixteen projects, from campus platforms to a model in your browser"
        intro="Frontend that tells a story, full-stack systems you can poke at, and ML you can train. Every case study has a working part."
        className="border-t border-line"
      >
        <WorkIndex items={items} covers={covers} />
      </Section>

      {/* Lab ------------------------------------------------------------------------------- */}
      <Section
        id="lab"
        label="ML lab"
        timecode="02"
        title="Train a classifier right here"
        intro="A small neural net learns two moons from scratch while you watch. Press the canvas to add points and see the boundary bend around them."
        aside={<TextLink href="/lab">Open the full lab</TextLink>}
        className="border-t border-line bg-wash"
      >
        <div className="rounded-xl border border-line bg-page p-5 md:p-8">
          <LazyClassifier compact />
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 md:grid-cols-4">
          {[
            ["Classification", "Logistic regression, k-NN and a neural net on four datasets"],
            ["Regression", "Drag points and watch a polynomial underfit, fit and overfit"],
            ["Clustering", "Step through k-means one assignment at a time"],
            ["Digit recognition", "Draw 0–9 for a 10-neuron NumPy net with live ReLU inspection"],
          ].map(([t, d]) => (
            <div key={t} className="scroll-in border-t border-line pt-4">
              <div className="text-body font-medium text-ink">{t}</div>
              <Caption className="mt-1">{d}</Caption>
            </div>
          ))}
        </div>
      </Section>

      {/* Motion ---------------------------------------------------------------------------- */}
      <Section
        id="motion"
        label="Motion"
        timecode="03"
        title="500+ pieces of motion, VFX and 3D since 2020"
        intro="The craft behind the code. Explainers for BEI, KPEI, KSEI and OJK, the bumpers and D-Day film for PIONIR Gadjah Mada, and Unreal Engine work of my own."
        aside={<TextLink href="/motion">See the motion work</TextLink>}
        className="border-t border-line"
      >
        <div className="grid gap-4 md:grid-cols-12">
          <MotionTile piece={reel("pionir-bumper-2026")} className="md:col-span-6" />
          <MotionTile piece={reel("bei-kpei-ksei")} className="md:col-span-3" compact />
          <MotionTile piece={reel("ojk")} className="md:col-span-3" compact />
        </div>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-line pt-6">
          <Meta>Clients</Meta>
          {motionClients.map((c) => (
            <span key={c} className="text-caption text-ink-2">
              {c}
            </span>
          ))}
        </div>
      </Section>

      {/* About ----------------------------------------------------------------------------- */}
      <Section id="about" label="About" timecode="04" title="An engineer who learned timing from a timeline" className="border-t border-line bg-wash">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="flex flex-col gap-4 md:col-span-6">
            <AttentionText
              paragraphs={[
                "I started with After Effects in 2020 and still take motion work. Six years of client deadlines taught me to plan backwards from the result, keep files tidy for the next person, and notice when something is two frames late.",
                "At UGM I study Software Engineering Technology with a 3.86 GPA. I have shipped institutional systems for my department and the student executive board, designed a chatbot for the provincial government and deployed a phishing model people use from a browser extension.",
                "I am looking for a 4–5 month full-time internship from January 2027, in frontend, full-stack or ML engineering, where I can ship real things with a team that reviews code.",
              ]}
            />
            <div className="mt-4 border-t border-line pt-6">
              <Meta>Education</Meta>
              <div className="mt-3 text-body text-ink">{profile.education.school}</div>
              <Body>
                {profile.education.program} · {profile.education.period}
              </Body>
              <Caption className="mt-1">Coursework: {profile.education.coursework.join(", ")}</Caption>
            </div>
          </div>
          <div className="md:col-span-6">
            <Meta>Tools I reach for</Meta>
            <dl className="mt-3">
              {profile.skills.map((s) => (
                <div key={s.group} className="scroll-in grid gap-2 border-t border-line py-4 sm:grid-cols-[140px_1fr]">
                  <dt className="text-caption text-ink">{s.group}</dt>
                  <dd className="flex flex-wrap gap-1.5">
                    {s.items.map((i) => (
                      <TechTag key={i} name={i} className="bg-page ring-1 ring-line" />
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-20 grid gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <Meta>Experience</Meta>
            <ol className="mt-3">
              {experience.map((e) => (
                <li key={e.role} className="scroll-in grid gap-1 border-t border-line py-5 sm:grid-cols-[120px_1fr]">
                  <span className="font-mono text-meta text-ink-3 tabular">
                    {e.period}
                    <span className="mt-1 flex items-center gap-1.5 text-ink-3">
                      <span aria-hidden className="size-1.5 rounded-full bg-ink-3" /> completed
                    </span>
                  </span>
                  <div>
                    <div className="text-body text-ink">{e.role}</div>
                    <div className="text-caption text-ink-2">{e.org}</div>
                    <Caption className="mt-2">{e.note}</Caption>
                    {e.stack && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {e.stack.map((t) => (
                          <span key={t} className="rounded-full bg-raised px-2 py-0.5 font-mono text-meta text-ink-2">
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="md:col-span-5">
            <Meta>Awards</Meta>
            <ul className="mt-3">
              {awards.map((a) => (
                <li key={a.title + a.org} className="scroll-in flex items-baseline justify-between gap-4 border-t border-line py-4">
                  <div>
                    <div className="text-body text-ink">{a.title}</div>
                    <div className="text-caption text-ink-2">{a.org}</div>
                  </div>
                  <span className="font-mono text-meta text-ink-3">{a.year}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Contact --------------------------------------------------------------------------- */}
      <section id="contact" data-marker="Contact" className="border-t border-line py-24 md:py-36">
        <Container>
          <Meta>Available from January 2027 · {profile.timezone}</Meta>
          <a
            href={`mailto:${profile.email}`}
            className="mt-5 block text-[1.75rem] leading-[2.25rem] font-[450] tracking-[-0.02em] break-all text-ink underline decoration-line-strong decoration-2 underline-offset-[10px] transition-colors duration-150 hover:decoration-accent sm:text-[2.5rem] sm:leading-[3rem] md:text-[4rem] md:leading-[4.5rem] md:tracking-[-0.03em]"
          >
            {profile.email}
          </a>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <ButtonLink href={`mailto:${profile.email}`}>Write to me</ButtonLink>
            <CopyEmail email={profile.email} />
            <div className="flex flex-wrap gap-x-6 gap-y-2 sm:ml-6">
              {profile.links.map((l) => (
                <TextLink key={l.href} href={l.href} className="text-caption">
                  {l.label}
                </TextLink>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
