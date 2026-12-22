import { Download } from "lucide-react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";
import { resumes } from "@/lib/site";

const TRACKS = [
  {
    kicker: "Core / VLSI",
    lead: "Hardware, RTL and physical design.",
    tags: ["RTL", "VLSI", "RISC-V", "FPGA", "Digital Design"],
    href: resumes.core,
    file: "Mayur-Jalan-Resume-Core-VLSI.pdf",
  },
  {
    kicker: "Embedded Systems",
    lead: "Firmware, drivers and real-time code.",
    tags: ["Embedded C", "FreeRTOS", "ESP32", "UART / I2C", "Bare Metal"],
    href: resumes.embedded,
    file: "Mayur-Jalan-Resume-Embedded-Systems.pdf",
  },
  {
    kicker: "Software / AI",
    lead: "Systems, data and intelligence.",
    tags: ["Python", "AI / ML", "Data", "Full Stack", "Deep Learning"],
    href: resumes.software,
    file: "Mayur-Jalan-Resume-Software-AI.pdf",
  },
];

export function Resume() {
  return (
    <section
      id="resume"
      className="section-y hairline-t scroll-mt-20"
      aria-labelledby="resume-title"
    >
      <div className="shell">
        <SectionLabel label="Resume" index="07" />

        <div className="mt-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal y={18}>
            <h2 id="resume-title" className="t-h1 max-w-[14ch]">
              Three directions.
              <br />
              <span className="text-dim">One engineer.</span>
            </h2>
          </Reveal>
          <Reveal delay={80}>
            <p className="t-body max-w-[36ch]">
              Three tailored versions of the same profile — pick whichever matches
              the role you&rsquo;re hiring for.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 lg:mt-20 lg:grid-cols-3">
          {TRACKS.map((t, i) => (
            <Reveal key={t.kicker} delay={i * 90} y={18}>
              <a
                href={t.href}
                download={t.file}
                className="group/rz relative flex h-full flex-col justify-between overflow-hidden rounded-lg border border-line bg-ink-2/60 p-8 outline-none transition-[border-color,background-color,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-line-2 hover:bg-ink-3/70 focus-visible:border-accent xl:p-10"
              >
                {/* Corner rule that draws in on hover */}
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/rz:scale-x-100"
                />

                <div>
                  <p className="t-label text-accent">{t.kicker}</p>
                  <p className="t-h2 mt-5 max-w-[16ch]">{t.lead}</p>

                  <ul className="mt-8 flex flex-wrap gap-x-4 gap-y-2">
                    {t.tags.map((tag) => (
                      <li
                        key={tag}
                        className="font-mono text-[0.68rem] uppercase tracking-[0.13em] text-dim transition-colors duration-500 group-hover/rz:text-mute"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-14 flex items-center justify-between gap-4 border-t border-line pt-6">
                  <span className="text-[0.9375rem] font-medium text-bone">
                    Download resume
                  </span>
                  <span
                    aria-hidden
                    className="flex size-9 items-center justify-center rounded-full border border-line transition-[border-color,background-color] duration-500 group-hover/rz:border-accent/60 group-hover/rz:bg-accent/10"
                  >
                    <Download
                      strokeWidth={1.6}
                      className="size-4 text-mute transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/rz:translate-y-[2px] group-hover/rz:text-accent"
                    />
                  </span>
                </div>
                <span className="t-meta mt-3">PDF · {t.file}</span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
