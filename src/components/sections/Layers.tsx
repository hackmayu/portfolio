"use client";

import { useEffect, useRef, useState } from "react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";

const LAYERS = [
  {
    id: "01",
    title: "Digital Logic",
    body: "Gates, boolean algebra and state. The level where a system is still just decisions.",
    keys: ["Gates", "Boolean", "FSM", "Sequential"],
  },
  {
    id: "02",
    title: "RTL / VLSI",
    body: "Behaviour described in Verilog, then followed down through synthesis, timing and physical layout.",
    keys: ["Verilog", "Synthesis", "STA", "Floorplan"],
  },
  {
    id: "03",
    title: "Computer Architecture",
    body: "Datapaths, pipelines and control — the contract that lets instructions mean something to hardware.",
    keys: ["Pipeline", "Hazards", "ALU", "RISC-V"],
  },
  {
    id: "04",
    title: "Software Systems",
    body: "Services, APIs and interfaces built on top of that contract, where the abstraction finally pays off.",
    keys: ["Python", "React", "Node", "REST"],
  },
  {
    id: "05",
    title: "AI / Intelligence",
    body: "Systems whose behaviour is learned from data rather than specified line by line.",
    keys: ["PyTorch", "CNN", "Vision", "LLMs"],
  },
];

export function Layers() {
  const [active, setActive] = useState(0);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        // The layer closest to the reading line wins.
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        const i = itemRefs.current.indexOf(visible.target as HTMLLIElement);
        if (i >= 0) setActive(i);
      },
      { rootMargin: "-42% 0px -42% 0px", threshold: [0, 0.5, 1] },
    );

    itemRefs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section
      id="layers"
      className="section-y relative scroll-mt-24"
      aria-labelledby="layers-title"
    >
      <div className="shell">
        <SectionLabel label="Engineering" />

        <Reveal className="mt-10" y={18}>
          <h2 id="layers-title" className="t-h1 max-w-[20ch]">
            One engineer.
            <br />
            <span className="text-dim">Multiple layers.</span>
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-10 lg:mt-24 lg:grid-cols-12 lg:gap-16">
          {/* ---------- Progress rail (desktop) ---------- */}
          <div className="hidden lg:col-span-4 lg:block">
            <div className="sticky top-[34vh]">
              <p className="t-label mb-8">Stack depth</p>

              <div className="relative flex gap-6">
                {/* Rail */}
                <div className="relative w-px shrink-0 bg-line">
                  <div
                    className="absolute inset-x-0 top-0 bg-accent transition-[height] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    style={{
                      height: `${((active + 1) / LAYERS.length) * 100}%`,
                    }}
                  />
                </div>

                <ul className="flex flex-1 flex-col gap-7">
                  {LAYERS.map((l, i) => {
                    const on = i === active;
                    const past = i < active;
                    return (
                      <li
                        key={l.id}
                        className="relative flex items-center gap-3"
                      >
                        <span
                          aria-hidden
                          className={`absolute -left-6 size-1.5 -translate-x-1/2 rounded-full transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                            on
                              ? "scale-150 bg-accent"
                              : past
                                ? "bg-accent/50"
                                : "bg-line-3"
                          }`}
                        />
                        <span
                          className={`font-mono text-[0.7rem] uppercase tracking-[0.16em] transition-colors duration-500 ${
                            on ? "text-bone" : "text-dim"
                          }`}
                        >
                          {l.id}
                        </span>
                        <span
                          className={`text-sm transition-colors duration-500 ${
                            on ? "text-bone" : "text-dim"
                          }`}
                        >
                          {l.title}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>

          {/* ---------- Layer blocks ---------- */}
          <ol className="lg:col-span-8">
            {LAYERS.map((l, i) => {
              const on = i === active;
              return (
                <li
                  key={l.id}
                  ref={(el) => {
                    itemRefs.current[i] = el;
                  }}
                  className="hairline-t py-10 first:border-t-0 first:pt-0 lg:py-14"
                >
                  <div
                    className="transition-opacity duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    style={{ opacity: on ? 1 : 0.38 }}
                  >
                    <div className="flex items-baseline gap-5">
                      <span
                        className={`font-mono text-[0.7rem] tracking-[0.16em] transition-colors duration-500 ${
                          on ? "text-accent" : "text-dim"
                        }`}
                      >
                        {l.id}
                      </span>
                      <h3 className="t-h2">{l.title}</h3>
                    </div>

                    <p className="t-lead mt-5 max-w-[52ch] pl-0 sm:pl-[3.4rem]">
                      {l.body}
                    </p>

                    <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 pl-0 sm:pl-[3.4rem]">
                      {l.keys.map((k) => (
                        <li
                          key={k}
                          className={`font-mono text-[0.68rem] uppercase tracking-[0.14em] transition-colors duration-500 ${
                            on ? "text-mute" : "text-dim"
                          }`}
                        >
                          {k}
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
