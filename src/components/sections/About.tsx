import Image from "next/image";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";
import { Dimensions } from "@/components/about/Dimensions";

const APPROACH = [
  {
    k: "Build",
    v: "Turn concepts into working systems.",
  },
  {
    k: "Understand",
    v: "Go beneath the abstraction.",
  },
  {
    k: "Experiment",
    v: "Learn through implementation and testing.",
  },
  {
    k: "Connect",
    v: "Hardware, software and intelligence are different layers of the same system.",
  },
];

export function About() {
  return (
    <section
      id="about"
      className="section-y hairline-t scroll-mt-20 bg-ink-2/30"
      aria-labelledby="about-title"
    >
      <div className="shell">
        <SectionLabel label="About" index="01" />

        <div className="mt-14 grid gap-14 lg:mt-20 lg:grid-cols-12 lg:gap-16">
          {/* ---------------- Portrait ---------------- */}
          <Reveal className="lg:col-span-5" y={22}>
            <figure className="group/pt max-w-[380px]">
              <div className="relative overflow-hidden rounded-md border border-line-2">
                {/* Corner registration marks — technical, not decorative */}
                <Corner className="left-2 top-2 -rotate-0" />
                <Corner className="right-2 top-2 rotate-90" />
                <Corner className="bottom-2 right-2 rotate-180" />
                <Corner className="bottom-2 left-2 -rotate-90" />

                <div className="aspect-[5/6] overflow-hidden bg-ink-3">
                  <Image
                    src="/img/mayur-jalan.jpg"
                    alt="Portrait of Mayur Jalan"
                    width={400}
                    height={400}
                    sizes="(max-width: 1024px) 80vw, 380px"
                    priority={false}
                    className="size-full object-cover object-[50%_28%] contrast-[1.04] grayscale-[0.35] transition-[filter,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/pt:scale-[1.025] group-hover/pt:grayscale-0"
                  />
                </div>

                {/* Grain */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 opacity-[0.16] mix-blend-overlay"
                  style={{
                    backgroundImage:
                      "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23n)'/%3E%3C/svg%3E\")",
                  }}
                />
                {/* Bottom scrim keeps the caption legible against the frame */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink/70 to-transparent"
                />
              </div>

              <figcaption className="mt-5 border-t border-line pt-4">
                <span className="font-mono text-[0.68rem] uppercase leading-relaxed tracking-[0.14em] text-mute">
                  The human behind the hardware
                </span>
              </figcaption>
            </figure>
          </Reveal>

          {/* ---------------- Copy ---------------- */}
          <div className="lg:col-span-7">
            <Reveal y={18}>
              <p className="t-label mb-6">Meet the engineer</p>
              <h2 id="about-title" className="t-h1 max-w-[16ch]">
                I work where
                <br />
                systems meet
                <br />
                <span className="text-dim">intelligence.</span>
              </h2>
            </Reveal>

            <Reveal delay={80} className="mt-9 max-w-[58ch] space-y-5">
              <p className="t-lead">
                I&rsquo;m an Electronics &amp; Communication Engineering student
                exploring the intersection of hardware, software and
                intelligent systems.
              </p>
              <p className="t-body">
                My work spans RTL design, VLSI, RISC-V and digital systems,
                alongside machine learning, computer vision, generative AI and
                full-stack development.
              </p>
              <p className="t-body">
                I enjoy understanding systems from their underlying logic to the
                applications built on top of them.
              </p>
            </Reveal>

            {/* ---------------- How I approach building ---------------- */}
            <Reveal delay={120} className="mt-14">
              <h3 className="t-label">How I approach building</h3>
              <dl className="mt-6 max-w-[58ch] divide-y divide-line border-y border-line">
                {APPROACH.map((a) => (
                  <div
                    key={a.k}
                    className="group/ap grid grid-cols-[7.5rem_1fr] items-baseline gap-4 py-4 transition-colors duration-300 sm:grid-cols-[9rem_1fr]"
                  >
                    <dt className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-bone transition-colors duration-300 group-hover/ap:text-accent">
                      {a.k}
                    </dt>
                    <dd className="text-[0.9375rem] leading-relaxed text-mute">
                      {a.v}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>

        {/* ---------------- Three dimensions ---------------- */}
        <Reveal className="mt-16 lg:mt-24" y={20}>
          <Dimensions />
        </Reveal>

      </div>
    </section>
  );
}

function Corner({ className }: { className: string }) {
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute z-10 size-3 border-l border-t border-white/25 ${className}`}
    />
  );
}
