"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";
import { projects } from "@/lib/projects";
import { scrollToEl } from "@/lib/scroll";
import { Typewriter } from "@/components/ui/Typewriter";

type ModeId = "hardware" | "software" | "ai";

/** Clearance for the sticky navbar when jumping in from a hero link. */
const NAV_OFFSET = 72;

const MODES: {
  id: ModeId;
  name: string;
  statement: string;
  path: string[];
  emphasis: string[];
  experience: { org: string; role: string };
  projects: string[];
}[] = [
  {
    id: "hardware",
    name: "Hardware",
    statement: "I design at the level where software becomes logic.",
    path: ["RTL", "RISC-V", "FPGA", "VLSI"],
    emphasis: [
      "RTL",
      "Verilog",
      "VLSI",
      "RISC-V",
      "FPGA",
      "Digital Design",
      "Computer Architecture",
    ],
    experience: {
      org: "NIELIT — CoE Noida",
      role: "Summer Intern · VLSI Design Flow (RTL to GDS-II)",
    },
    projects: [
      "riscv-5stage-processor",
      "aes-128-verilog",
      "smart-vending-machine",
    ],
  },
  {
    id: "software",
    name: "Software",
    statement: "I turn ideas into usable systems.",
    path: ["Python", "APIs", "React", "Full Stack"],
    emphasis: ["Python", "C++", "Java", "React", "Node.js", "REST APIs", "SQL"],
    experience: {
      org: "Adzee Services Pvt. Ltd.",
      role: "Data Analytics Intern",
    },
    projects: [
      "india-weather-forecast",
      "sevastream",
      "ai-voice-interview",
    ],
  },
  {
    id: "ai",
    name: "AI",
    statement: "I explore systems that learn from data.",
    path: ["Data", "Models", "Vision", "LLMs"],
    emphasis: [
      "Machine Learning",
      "Deep Learning",
      "PyTorch",
      "OpenCV",
      "Computer Vision",
      "Generative AI",
      "LLMs",
    ],
    experience: {
      org: "National Institute of Technology Calicut",
      role: "Research Intern",
    },
    projects: [
      "tomato-leaf-disease-detection",
      "causaltwin",
      "ai-voice-interview",
      "modulation-classifier",
    ],
  },
];

export function Perspective() {
  const [active, setActive] = useState<ModeId>("hardware");
  const reduce = useReducedMotion();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const sectionRef = useRef<HTMLElement>(null);

  /* The hero's Hardware / Software / Intelligence links land here with
     the matching perspective already selected. */
  useEffect(() => {
    const apply = () => {
      const m = window.location.hash.match(/^#meet-(hardware|software|ai)$/);
      if (!m) return;
      setActive(m[1] as ModeId);

      // Explicit offset rather than scrollIntoView, so the sticky nav
      // never covers the heading we just jumped to.
      if (sectionRef.current) scrollToEl(sectionRef.current, NAV_OFFSET);
    };

    // Deferred so the initial hash never sets state during the effect body.
    const t = window.setTimeout(apply, 0);
    window.addEventListener("hashchange", apply);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("hashchange", apply);
    };
  }, []);

  const mode = MODES.find((m) => m.id === active)!;
  const index = MODES.findIndex((m) => m.id === active);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const dir =
      e.key === "ArrowRight" || e.key === "ArrowDown"
        ? 1
        : e.key === "ArrowLeft" || e.key === "ArrowUp"
          ? -1
          : 0;
    if (!dir) return;
    e.preventDefault();
    const next = (index + dir + MODES.length) % MODES.length;
    setActive(MODES[next].id);
    tabRefs.current[next]?.focus();
  };

  const anim = reduce
    ? {}
    : {
        initial: { opacity: 0, y: 12, filter: "blur(4px)" },
        animate: { opacity: 1, y: 0, filter: "blur(0px)" },
        exit: { opacity: 0, y: -8, filter: "blur(4px)" },
        transition: { duration: 0.42, ease: [0.16, 1, 0.3, 1] as const },
      };

  return (
    <section
      ref={sectionRef}
      id="perspective"
      className="section-y hairline-t scroll-mt-20"
      aria-labelledby="perspective-title"
    >
      <div className="shell">
        <SectionLabel label="Perspective" />

        <Reveal className="mt-10" y={18}>
          <h2 id="perspective-title" className="t-h1 max-w-[18ch]">
            How do you want
            <br />
            to meet Mayur?
          </h2>
        </Reveal>

        {/* ---------------- Switch ---------------- */}
        <div
          role="tablist"
          aria-label="Choose an engineering perspective"
          onKeyDown={onKeyDown}
          className="mt-12 flex flex-col border-y border-line sm:flex-row sm:items-stretch lg:mt-16"
        >
          {MODES.map((m, i) => {
            const on = m.id === active;
            return (
              <button
                key={m.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                role="tab"
                id={`persp-tab-${m.id}`}
                aria-selected={on}
                aria-controls={`persp-panel-${m.id}`}
                tabIndex={on ? 0 : -1}
                onClick={() => setActive(m.id)}
                className={[
                  "group/tab relative flex-1 border-line px-1 py-6 text-left outline-none",
                  "transition-colors duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]",
                  "not-last:border-b sm:not-last:border-b-0 sm:not-last:border-r sm:px-6 sm:py-8",
                  on ? "text-bone" : "text-dim hover:text-mute",
                ].join(" ")}
              >
                <span className="flex items-baseline gap-4">
                  <span
                    className={`font-mono text-[0.68rem] tracking-[0.16em] transition-colors duration-300 ${
                      on ? "text-accent" : ""
                    }`}
                  >
                    0{i + 1}
                  </span>
                  <span className="font-display text-[clamp(1.6rem,4.2vw,2.6rem)] font-semibold leading-none tracking-[-0.035em]">
                    {m.name}
                  </span>
                </span>

                {/* Active rail — movement, not just colour */}
                {on && (
                  <motion.span
                    layoutId="persp-rail"
                    aria-hidden
                    className="absolute inset-x-0 -bottom-px hidden h-px bg-accent sm:block"
                    transition={
                      reduce
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 420, damping: 38 }
                    }
                  />
                )}
                <span
                  aria-hidden
                  className={`absolute inset-y-0 left-0 w-px bg-accent transition-transform duration-400 sm:hidden ${
                    on ? "scale-y-100" : "scale-y-0"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* ---------------- Panel ---------------- */}
        <div className="relative mt-12 min-h-[24rem] lg:mt-16">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={mode.id}
              role="tabpanel"
              id={`persp-panel-${mode.id}`}
              aria-labelledby={`persp-tab-${mode.id}`}
              {...anim}
              className="grid gap-12 lg:grid-cols-12 lg:gap-16"
            >
              {/* Statement + path */}
              <div className="lg:col-span-7">
                {/* Retypes on every perspective change — the panel is
                    keyed by mode, so this remounts with it. */}
                <p className="max-w-[24ch] font-display text-[clamp(1.5rem,3.2vw,2.4rem)] font-medium leading-[1.14] tracking-[-0.032em] text-bone">
                  <Typewriter
                    text={`“${mode.statement}”`}
                    speed={26}
                    startDelay={140}
                  />
                </p>

                <div className="mt-10">
                  <p className="t-label">Path</p>
                  <ol className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-3">
                    {mode.path.map((p, i) => (
                      <li key={p} className="flex items-center gap-2">
                        <span className="rounded-[5px] border border-line-2 bg-white/[0.02] px-3 py-1.5 font-mono text-[0.7rem] uppercase tracking-[0.12em] text-bone">
                          {p}
                        </span>
                        {i < mode.path.length - 1 && (
                          <ArrowRight
                            aria-hidden
                            strokeWidth={1.5}
                            className="size-3.5 text-dim"
                          />
                        )}
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="mt-10">
                  <p className="t-label">Emphasis</p>
                  <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                    {mode.emphasis.map((e) => (
                      <li
                        key={e}
                        className="text-[0.875rem] leading-relaxed text-mute"
                      >
                        {e}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Experience + projects */}
              <div className="lg:col-span-5">
                <p className="t-label">Relevant experience</p>
                <div className="mt-4 border-l border-accent/50 pl-4">
                  <p className="text-[0.9375rem] font-medium text-bone">
                    {mode.experience.org}
                  </p>
                  <p className="t-meta mt-1">{mode.experience.role}</p>
                </div>

                <p className="t-label mt-10">Relevant work</p>
                <ul className="mt-4 divide-y divide-line border-y border-line">
                  {mode.projects.map((slug) => {
                    const p = projects.find((x) => x.slug === slug);
                    if (!p) return null;
                    return (
                      <li key={slug}>
                        <Link
                          href={`/projects/${p.slug}`}
                          className="group/pl flex items-center justify-between gap-4 py-4"
                        >
                          <span className="text-[0.9375rem] text-mute transition-colors duration-300 group-hover/pl:text-bone">
                            {p.title}
                          </span>
                          <ArrowUpRight
                            aria-hidden
                            strokeWidth={1.5}
                            className="size-4 shrink-0 text-dim transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/pl:translate-x-[3px] group-hover/pl:-translate-y-[3px] group-hover/pl:text-accent"
                          />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
