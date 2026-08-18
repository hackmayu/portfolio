"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";
import { projects } from "@/lib/projects";

const GROUPS: { name: string; skills: { id: string; label: string }[] }[] = [
  {
    name: "Hardware",
    skills: [
      { id: "rtl", label: "RTL" },
      { id: "verilog", label: "Verilog" },
      { id: "vlsi", label: "VLSI" },
      { id: "riscv", label: "RISC-V" },
      { id: "fpga", label: "FPGA" },
      { id: "digital-logic", label: "Digital Logic" },
    ],
  },
  {
    name: "Software",
    skills: [
      { id: "python", label: "Python" },
      { id: "cpp", label: "C++" },
      { id: "java", label: "Java" },
      { id: "react", label: "React" },
      { id: "node", label: "Node.js" },
      { id: "sql", label: "SQL" },
    ],
  },
  {
    name: "AI",
    skills: [
      { id: "pytorch", label: "PyTorch" },
      { id: "opencv", label: "OpenCV" },
      { id: "ml", label: "Machine Learning" },
      { id: "dl", label: "Deep Learning" },
      { id: "cv", label: "Computer Vision" },
      { id: "llms", label: "LLMs" },
    ],
  },
];

const countFor = (id: string) =>
  projects.filter((p) => p.skills.includes(id)).length;

export function Skills() {
  const [active, setActive] = useState<string | null>(null);

  const related = active
    ? projects.filter((p) => p.skills.includes(active))
    : [];
  const activeLabel = GROUPS.flatMap((g) => g.skills).find(
    (s) => s.id === active,
  )?.label;

  return (
    <section
      id="skills"
      className="section-y hairline-t scroll-mt-20 bg-ink-2/30"
      aria-labelledby="skills-title"
    >
      <div className="shell">
        <SectionLabel label="Skills" index="04" />

        <div className="mt-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal y={18}>
            <h2 id="skills-title" className="t-h1 max-w-[14ch]">
              What I
              <br />
              <span className="text-dim">work with.</span>
            </h2>
          </Reveal>
          <Reveal delay={80}>
            <p className="t-body max-w-[36ch]">
              Select a technology to see where it has actually been used.
            </p>
          </Reveal>
        </div>

        <div
          className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-16"
          onMouseLeave={() => setActive(null)}
        >
          {/* ---------------- Constellation ---------------- */}
          <div className="lg:col-span-7">
            <div className="grid gap-10 sm:grid-cols-3 sm:gap-6">
              {GROUPS.map((g) => (
                <Reveal key={g.name} y={16}>
                  <h3 className="t-label pb-4">{g.name}</h3>
                  <ul className="flex flex-col items-start gap-1 border-t border-line pt-4">
                    {g.skills.map((s) => {
                      const n = countFor(s.id);
                      const on = active === s.id;
                      const dim = active !== null && !on;
                      return (
                        <li key={s.id} className="w-full">
                          <button
                            type="button"
                            onMouseEnter={() => setActive(s.id)}
                            onFocus={() => setActive(s.id)}
                            onClick={() =>
                              setActive((v) => (v === s.id ? null : s.id))
                            }
                            aria-pressed={on}
                            className={[
                              "group/sk flex w-full items-center gap-2.5 py-1.5 text-left",
                              "transition-[color,opacity] duration-300",
                              on
                                ? "text-bone"
                                : dim
                                  ? "text-dim opacity-45"
                                  : "text-mute hover:text-bone",
                            ].join(" ")}
                          >
                            <span
                              aria-hidden
                              className={`size-1.5 shrink-0 rounded-full transition-all duration-300 ${
                                on
                                  ? "scale-125 bg-accent"
                                  : "bg-line-3 group-hover/sk:bg-accent/60"
                              }`}
                            />
                            <span className="text-[0.9rem] leading-tight">
                              {s.label}
                            </span>
                            {n > 0 && (
                              <span
                                className={`ml-auto font-mono text-[0.62rem] tabular-nums transition-colors duration-300 ${
                                  on ? "text-accent" : "text-dim"
                                }`}
                              >
                                {n}
                              </span>
                            )}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </Reveal>
              ))}
            </div>
          </div>

          {/* ---------------- Related work ---------------- */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="t-label">Related work</h3>
                <span className="t-label">
                  {active ? activeLabel : "All projects"}
                </span>
              </div>

              <ul
                className="mt-5 divide-y divide-line border-y border-line"
                aria-live="polite"
              >
                {projects.map((p) => {
                  const on = active ? p.skills.includes(active) : false;
                  const dim = active !== null && !on;
                  return (
                    <li key={p.slug}>
                      <Link
                        href={`/projects/${p.slug}`}
                        className={[
                          "group/rp flex items-center gap-3 py-3.5 transition-[opacity,padding-left] duration-400",
                          "ease-[cubic-bezier(0.16,1,0.3,1)]",
                          dim ? "opacity-30" : "opacity-100",
                          on ? "pl-3" : "pl-0",
                        ].join(" ")}
                      >
                        <span
                          aria-hidden
                          className={`h-4 w-px shrink-0 transition-colors duration-300 ${
                            on ? "bg-accent" : "bg-transparent"
                          }`}
                        />
                        <span
                          className={`text-[0.9rem] transition-colors duration-300 ${
                            on ? "text-bone" : "text-mute"
                          } group-hover/rp:text-bone`}
                        >
                          {p.title}
                        </span>
                        <ArrowUpRight
                          aria-hidden
                          strokeWidth={1.5}
                          className="ml-auto size-3.5 shrink-0 text-dim transition-all duration-300 group-hover/rp:translate-x-[2px] group-hover/rp:-translate-y-[2px] group-hover/rp:text-accent"
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>

              {active && related.length === 0 && (
                <p className="t-meta mt-4">
                  No repository project maps to {activeLabel} — it sits in
                  coursework and problem solving rather than a public build.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
