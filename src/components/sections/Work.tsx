"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectCard } from "@/components/work/ProjectCard";
import { categories, projects, type Category } from "@/lib/projects";

type Filter = "All" | Category;

/** Featured tiles alternate 7/5 across a 12-column field; the rest run 4-up. */
function span(featured: boolean, featuredIndex: number) {
  if (!featured) return "lg:col-span-4";
  return featuredIndex % 2 === 0 ? "lg:col-span-7" : "lg:col-span-5";
}

export function Work() {
  const [filter, setFilter] = useState<Filter>("All");
  const reduce = useReducedMotion();

  const visible = useMemo(() => {
    const list =
      filter === "All"
        ? projects
        : projects.filter((p) => p.categories.includes(filter));
    // Featured first, so the gallery always leads with its strongest work.
    return [...list].sort(
      (a, b) => Number(!!b.featured) - Number(!!a.featured),
    );
  }, [filter]);

  return (
    <section
      id="work"
      className="section-y hairline-t scroll-mt-20"
      aria-labelledby="work-title"
    >
      <div className="shell">
        <SectionLabel label="Selected work" index="03" />

        <div className="mt-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal y={18}>
            <h2 id="work-title" className="t-h1 max-w-[14ch]">
              What I&rsquo;ve
              <br />
              <span className="text-dim">actually built.</span>
            </h2>
          </Reveal>

          <Reveal delay={80} className="max-w-[38ch]">
            <p className="t-body">
              Seven projects across hardware, software and intelligence. Each
              one opens into a case study — architecture, implementation and the
              parts that were genuinely difficult.
            </p>
          </Reveal>
        </div>

        {/* ---------------- Filters ---------------- */}
        <Reveal delay={120} className="mt-12 lg:mt-16">
          <div
            role="group"
            aria-label="Filter projects by category"
            className="no-scrollbar -mx-[var(--gutter)] flex gap-2 overflow-x-auto px-[var(--gutter)] pb-1 lg:mx-0 lg:flex-wrap lg:px-0"
          >
            {categories.map((c) => {
              const on = c === filter;
              const count =
                c === "All"
                  ? projects.length
                  : projects.filter((p) => p.categories.includes(c)).length;
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => setFilter(c)}
                  aria-pressed={on}
                  className={[
                    "group/f relative inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2",
                    "font-mono text-[0.68rem] uppercase tracking-[0.14em]",
                    "transition-[color,background-color,border-color] duration-300",
                    on
                      ? "border-transparent bg-bone text-ink"
                      : "border-line-2 text-mute hover:border-line-3 hover:text-bone",
                  ].join(" ")}
                >
                  {c}
                  <span
                    className={`text-[0.62rem] tabular-nums ${
                      on ? "text-ink/55" : "text-dim"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* ---------------- Gallery ---------------- */}
        <motion.div
          layout={!reduce}
          className="mt-10 grid auto-rows-auto grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-12"
          style={{ gridAutoFlow: "dense" }}
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((p, i) => {
              const fIndex = visible
                .slice(0, i)
                .filter((x) => x.featured).length;
              return (
                <motion.div
                  key={p.slug}
                  layout={!reduce}
                  initial={reduce ? false : { opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduce ? undefined : { opacity: 0, scale: 0.97 }}
                  transition={
                    reduce
                      ? { duration: 0 }
                      : {
                          layout: { type: "spring", stiffness: 340, damping: 36 },
                          duration: 0.3,
                          ease: [0.16, 1, 0.3, 1],
                        }
                  }
                  className={`sm:col-span-1 ${span(!!p.featured, fIndex)}`}
                >
                  <ProjectCard project={p} />
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        <p aria-live="polite" className="sr-only">
          {visible.length} projects shown for {filter}.
        </p>
      </div>
    </section>
  );
}
