import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { GithubMark } from "@/components/ui/GithubMark";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/sections/Footer";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { ProjectDiagram } from "@/components/diagrams/ProjectDiagram";
import { RiscvPipeline } from "@/components/diagrams/RiscvPipeline";
import { getProject, projects } from "@/lib/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};

  return {
    title: p.title,
    description: p.blurb,
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: {
      title: `${p.title} — Mayur Jalan`,
      description: p.blurb,
      url: `/projects/${p.slug}`,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${p.title} — Mayur Jalan`,
      description: p.blurb,
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const i = projects.findIndex((p) => p.slug === slug);
  const next = projects[(i + 1) % projects.length];

  return (
    <>
      <Navbar />

      <main id="main">
        <article
          className="pt-[calc(var(--nav-h)+2.5rem)]"
          style={{ animation: "fade-rise 620ms var(--ease-out-expo) both" }}
        >
          {/* ---------------- Header ---------------- */}
          <header className="shell">
            <Link
              href="/#work"
              className="group/back inline-flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-dim transition-colors duration-200 hover:text-bone"
            >
              <ArrowLeft
                aria-hidden
                strokeWidth={1.6}
                className="size-3.5 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/back:-translate-x-1"
              />
              All work
            </Link>

            <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2">
              {project.categories.map((c) => (
                <span key={c} className="t-label text-accent">
                  {c}
                </span>
              ))}
              <span aria-hidden className="h-px w-8 bg-line-2" />
              <span className="t-label">{project.year}</span>
            </div>

            <h1 className="t-h1 mt-6 max-w-[16ch]">
              {project.titleLines[0]}
              {project.titleLines[1] && (
                <>
                  <br />
                  <span className="text-dim">{project.titleLines[1]}</span>
                </>
              )}
            </h1>

            {project.subtitle && (
              <p className="mt-5 font-mono text-[0.78rem] uppercase tracking-[0.2em] text-accent">
                {project.subtitle}
              </p>
            )}

            <p className="t-lead mt-7 max-w-[56ch]">{project.blurb}</p>
          </header>

          {/* ---------------- Diagram ---------------- */}
          <div className="shell mt-14 lg:mt-20">
            <div className="overflow-hidden rounded-lg border border-line bg-ink-2/60 text-bone">
              <div className="aspect-[16/7] p-2 sm:p-4">
                <ProjectDiagram kind={project.diagram} play="always" />
              </div>
            </div>

            {/* Flow caption */}
            <ol className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-2">
              {project.flow.map((f, k) => (
                <li key={f} className="flex items-center gap-2">
                  <span className="t-label">{f}</span>
                  {k < project.flow.length - 1 && (
                    <ArrowRight
                      aria-hidden
                      strokeWidth={1.4}
                      className="size-3 text-dim"
                    />
                  )}
                </li>
              ))}
            </ol>
          </div>

          {/* ---------------- Body ---------------- */}
          <div className="shell mt-20 grid gap-14 lg:mt-28 lg:grid-cols-12 lg:gap-16">
            {/* Aside: tech + repo */}
            <aside className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <h2 className="t-label">Technology</h2>
                <ul className="mt-5 space-y-2.5 border-t border-line pt-5">
                  {project.tech.map((t) => (
                    <li key={t} className="flex items-center gap-2.5">
                      <span
                        aria-hidden
                        className="size-1 shrink-0 rounded-full bg-accent"
                      />
                      <span className="text-[0.9rem] text-mute">{t}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-9 flex flex-col items-start gap-3">
                  {project.live && (
                    <ButtonLink
                      href={project.live}
                      external
                      size="lg"
                      className="w-full sm:w-auto"
                    >
                      Live demo
                      <ArrowUpRight aria-hidden strokeWidth={1.6} className="size-4" />
                    </ButtonLink>
                  )}
                  <ButtonLink
                    href={project.github}
                    external
                    variant="secondary"
                    size="lg"
                    className="w-full sm:w-auto"
                  >
                    <GithubMark />
                    View on GitHub
                  </ButtonLink>
                </div>
              </div>
            </aside>

            {/* Sections */}
            <div className="lg:col-span-8">
              {project.sections.map((s, k) => (
                <Reveal
                  key={s.label}
                  delay={k * 50}
                  y={16}
                  className="border-t border-line py-10 first:border-t-0 first:pt-0 lg:py-12"
                >
                  <h2 className="t-label">{s.label}</h2>

                  {s.body && (
                    <div className="mt-6 max-w-[64ch] space-y-5">
                      {s.body.map((para, pi) => (
                        <p
                          key={pi}
                          className={
                            pi === 0 && k === 0 ? "t-lead" : "t-body"
                          }
                        >
                          {para}
                        </p>
                      ))}
                    </div>
                  )}

                  {s.points && (
                    <ul className="mt-6 max-w-[64ch] space-y-3.5">
                      {s.points.map((p) => (
                        <li key={p} className="flex gap-4">
                          <span
                            aria-hidden
                            className="mt-2.5 h-px w-4 shrink-0 bg-line-3"
                          />
                          <span className="t-body">{p}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </Reveal>
              ))}

              {project.slug === "riscv-5stage-processor" && (
                <Reveal className="border-t border-line py-10 lg:py-12" y={16}>
                  <RiscvPipeline />
                </Reveal>
              )}
            </div>
          </div>

          {/* ---------------- Next ---------------- */}
          <nav aria-label="Next project" className="mt-24 hairline-t lg:mt-32">
            <div className="shell">
              <Link
                href={`/projects/${next.slug}`}
                className="group/next flex flex-col gap-6 py-16 sm:flex-row sm:items-end sm:justify-between lg:py-24"
              >
                <div>
                  <span className="t-label">Next project</span>
                  <span className="t-h2 mt-4 block max-w-[16ch] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/next:translate-x-2">
                    {next.title}
                  </span>
                </div>
                <span
                  aria-hidden
                  className="flex size-12 shrink-0 items-center justify-center rounded-full border border-line transition-[border-color,background-color] duration-500 group-hover/next:border-accent/60 group-hover/next:bg-accent/10"
                >
                  <ArrowRight
                    strokeWidth={1.5}
                    className="size-5 text-mute transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/next:translate-x-1 group-hover/next:text-accent"
                  />
                </span>
              </Link>
            </div>
          </nav>
        </article>
      </main>

      <Footer />
    </>
  );
}
