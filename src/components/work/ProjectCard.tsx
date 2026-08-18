import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProjectDiagram } from "@/components/diagrams/ProjectDiagram";
import type { Project } from "@/lib/projects";

export function ProjectCard({ project: p }: { project: Project }) {
  const big = !!p.featured;

  return (
    <Link
      href={`/projects/${p.slug}`}
      className="pj-card group/card relative flex h-full flex-col overflow-hidden rounded-lg border border-line bg-ink-2/60 outline-none transition-[border-color,background-color,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-line-2 hover:bg-ink-3/70 focus-visible:border-accent"
      aria-label={`${p.title} — open case study`}
    >
      {/* ---------------- Visual ---------------- */}
      <div
        className={`relative overflow-hidden border-b border-line bg-ink/40 text-bone ${
          big ? "aspect-[16/8]" : "aspect-[16/9]"
        }`}
      >
        <div className="absolute inset-0 p-1 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/card:scale-[1.028]">
          <ProjectDiagram kind={p.diagram} />
        </div>
        {/* Depth on hover, without glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover/card:opacity-40"
        />
      </div>

      {/* ---------------- Meta ---------------- */}
      <div className={`flex flex-1 flex-col ${big ? "p-7 lg:p-8" : "p-6"}`}>
        <div className="flex items-center gap-3">
          {p.categories.map((c) => (
            <span key={c} className="t-label">
              {c}
            </span>
          ))}
          <span aria-hidden className="h-px flex-1 bg-line" />
          <span className="t-label">{p.year}</span>
        </div>

        <h3
          className={`mt-5 font-medium leading-[1.05] tracking-[-0.032em] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/card:translate-x-1 ${
            big
              ? "text-[clamp(1.5rem,2.6vw,2.15rem)]"
              : "text-[clamp(1.25rem,1.9vw,1.5rem)]"
          }`}
        >
          {p.titleLines[0]}
          {p.titleLines[1] && (
            <>
              <br />
              <span className="text-mute transition-colors duration-500 group-hover/card:text-bone">
                {p.titleLines[1]}
              </span>
            </>
          )}
        </h3>

        {p.subtitle && (
          <p className="mt-2 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-accent">
            {p.subtitle}
          </p>
        )}

        <p
          className={`mt-4 max-w-[52ch] leading-relaxed text-mute ${
            big ? "text-[0.9375rem]" : "text-[0.875rem]"
          }`}
        >
          {p.blurb}
        </p>

        {/* Technical metadata — reserved height, fades in on hover */}
        <div className="mt-auto pt-7">
          <div className="flex items-end justify-between gap-4 border-t border-line pt-4">
            <ul className="flex flex-wrap gap-x-3 gap-y-1.5 opacity-100 transition-opacity duration-500 lg:opacity-55 lg:group-hover/card:opacity-100">
              {p.tech.slice(0, big ? 5 : 3).map((t) => (
                <li
                  key={t}
                  className="font-mono text-[0.66rem] uppercase tracking-[0.1em] text-dim"
                >
                  {t}
                </li>
              ))}
            </ul>

            <span
              aria-hidden
              className="flex size-8 shrink-0 items-center justify-center rounded-full border border-line transition-[border-color,background-color] duration-500 group-hover/card:border-accent/60 group-hover/card:bg-accent/10"
            >
              <ArrowUpRight
                strokeWidth={1.6}
                className="size-4 text-mute transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/card:translate-x-[2px] group-hover/card:-translate-y-[2px] group-hover/card:text-accent"
              />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
