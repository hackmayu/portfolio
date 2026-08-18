import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";

const ROLES = [
  {
    year: "2026",
    span: "Jun — Jul",
    org: "NIELIT",
    place: "CoE Noida",
    role: "Summer Intern · VLSI Design Flow (RTL to GDS-II)",
    body: "A six-week internship walking the full RTL-to-GDS-II flow. RTL design and synthesis with Icarus Verilog and Yosys, static timing analysis in OpenSTA against critical paths and timing constraints, then the physical stages — floorplanning, CTS, routing and layout in Magic.",
    tech: ["Verilog HDL", "Icarus Verilog", "Yosys", "OpenSTA", "Magic"],
  },
  {
    year: "2026",
    span: "May — Jul",
    org: "National Institute of Technology Calicut",
    place: "Centre for Career Development",
    role: "Research Intern",
    body: "Automated crop disease detection using AI. Image preprocessing, transfer learning and augmentation across 16,000+ images, with CNN, ResNet50, DenseNet121, EfficientNetB0 and Vision Transformer evaluated on two benchmark datasets using accuracy, precision, recall, F1-score and confusion matrices.",
    tech: ["PyTorch", "OpenCV", "Python", "Transfer Learning"],
  },
  {
    year: "2025",
    span: "May — Aug",
    org: "Adzee Services Pvt. Ltd.",
    place: "Noida",
    role: "Data Analytics Intern",
    body: "Cleaning, transformation and SEO keyword analysis over 15,000+ product records, converting processed data into analytical reporting for SEO and business decisions.",
    tech: ["Python", "Pandas", "NumPy", "Scikit-Learn"],
  },
];

export function Experience() {
  return (
    <section
      id="experience"
      className="section-y hairline-t scroll-mt-20 bg-ink-2/30"
      aria-labelledby="experience-title"
    >
      <div className="shell">
        <SectionLabel label="Experience" index="02" />

        <Reveal className="mt-10" y={18}>
          <h2 id="experience-title" className="t-h1 max-w-[20ch]">
            Where the work
            <br />
            <span className="text-dim">has been applied.</span>
          </h2>
        </Reveal>

        <ol className="mt-14 border-t border-line lg:mt-20">
          {ROLES.map((r, i) => (
            <Reveal as="li" key={r.org} delay={i * 70} y={16}>
              <article className="group/xp relative border-b border-line">
                {/* Hover wash — depth without a card */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/[0.022] to-transparent opacity-0 transition-opacity duration-500 group-hover/xp:opacity-100"
                />
                {/* Left accent marker */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-y-0 left-0 w-px origin-top scale-y-0 bg-accent transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/xp:scale-y-100"
                />

                <div className="relative grid gap-6 py-10 lg:grid-cols-12 lg:gap-8 lg:py-14 lg:pl-6">
                  {/* Year */}
                  <div className="lg:col-span-2">
                    <p className="t-figure text-[clamp(2rem,4.2vw,3.1rem)] leading-none text-bone/90 transition-colors duration-500 group-hover/xp:text-bone">
                      {r.year}
                    </p>
                    <p className="t-meta mt-2">{r.span}</p>
                  </div>

                  {/* Body */}
                  <div className="lg:col-span-7">
                    <h3 className="t-h3 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] lg:group-hover/xp:translate-x-1">
                      {r.org}
                    </h3>
                    <p className="mt-1.5 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-accent">
                      {r.role}
                    </p>
                    <p className="t-body mt-5 max-w-[62ch]">{r.body}</p>
                    <p className="t-meta mt-3">{r.place}</p>
                  </div>

                  {/* Tech — reserved space, so hover never shifts layout */}
                  <div className="lg:col-span-3">
                    <ul className="flex flex-wrap gap-x-4 gap-y-1.5 transition-opacity duration-500 ease-out lg:flex-col lg:gap-y-2 lg:opacity-45 lg:group-hover/xp:opacity-100">
                      <li className="t-label w-full lg:mb-1">Stack</li>
                      {r.tech.map((t) => (
                        <li
                          key={t}
                          className="font-mono text-[0.7rem] tracking-[0.04em] text-mute"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
