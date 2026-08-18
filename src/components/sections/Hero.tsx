import { SystemGraph } from "@/components/hero/SystemGraph";
import { ButtonLink } from "@/components/ui/Button";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { Typewriter } from "@/components/ui/Typewriter";
import { links } from "@/lib/site";

const rise = (delay: number) => ({
  animation: `fade-rise 900ms var(--ease-out-expo) ${delay}ms both`,
});

/** The identity chip doubles as navigation into the perspective switch. */
const CHIP_LINKS = [
  { label: "Hardware", href: "#meet-hardware" },
  { label: "Software", href: "#meet-software" },
  { label: "AI", href: "#meet-ai" },
];

export function Hero() {
  return (
    <section
      className="relative overflow-hidden pt-[calc(var(--nav-h)+3rem)] md:pt-[calc(var(--nav-h)+4rem)]"
      aria-labelledby="hero-title"
    >
      {/* Ambient field — one soft wash, no glow pile-up */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 grid-field opacity-[0.55]"
        style={{
          maskImage:
            "radial-gradient(120% 85% at 62% 40%, #000 0%, transparent 78%)",
          WebkitMaskImage:
            "radial-gradient(120% 85% at 62% 40%, #000 0%, transparent 78%)",
        }}
      />

      <div className="shell relative">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* ---------------- Copy ---------------- */}
          <div className="lg:col-span-7 lg:pb-16">
            <div
              style={rise(60)}
              className="inline-flex items-center gap-2.5 rounded-full border border-line bg-white/[0.02] py-1.5 pl-2.5 pr-3.5"
            >
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-70" />
                <span className="relative inline-flex size-1.5 rounded-full bg-accent" />
              </span>
              <span className="flex flex-wrap items-center gap-x-1.5 font-mono text-[0.66rem] uppercase tracking-[0.15em] text-mute">
                <span>ECE &rsquo;27</span>
                <span aria-hidden className="text-dim">
                  ·
                </span>
                {CHIP_LINKS.map((l, i) => (
                  <span key={l.label} className="flex items-center gap-x-1.5">
                    {i > 0 && (
                      <span aria-hidden className="text-dim">
                        ×
                      </span>
                    )}
                    <a
                      href={l.href}
                      className="group/ch relative transition-colors duration-200 hover:text-bone"
                    >
                      {l.label}
                      <span
                        aria-hidden
                        className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/ch:scale-x-100"
                      />
                    </a>
                  </span>
                ))}
              </span>
            </div>

            <h1
              id="hero-title"
              style={rise(140)}
              className="mt-7 font-display text-[clamp(3rem,9.4vw,7.2rem)] font-semibold leading-[0.88] tracking-[-0.05em]"
            >
              I build
              <br />
              systems.
            </h1>

            {/* Types itself out — the three layers stated, not stamped.
                The chip above carries the linked versions. */}
            <p
              style={rise(240)}
              className="mt-7 font-mono text-[0.72rem] uppercase tracking-[0.22em] text-bone/85 sm:text-[0.8rem]"
            >
              <Typewriter
                text="Hardware · Software · Intelligence"
                speed={44}
                startDelay={900}
              />
            </p>

            <p
              style={rise(320)}
              className="t-lead mt-7 max-w-[46ch] text-balance-tight"
            >
              Electronics &amp; Communication Engineering student building
              across RTL design, VLSI, RISC-V, AI/ML and software systems.
            </p>

            <div
              style={rise(420)}
              className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-4"
            >
              {/* One primary, one secondary. GitHub is tertiary — a link,
                  not a third box competing with the actual call to action. */}
              <ButtonLink href="/#work" size="lg" arrow>
                Explore work
              </ButtonLink>
              <ButtonLink href="/#resume" size="lg" variant="secondary" arrow>
                View resume
              </ButtonLink>

              <a
                href={links.github}
                target="_blank"
                rel="noreferrer noopener"
                className="group/gh ml-1 inline-flex items-center gap-2 py-2 text-[0.875rem] text-mute transition-colors duration-200 hover:text-bone sm:ml-3"
              >
                <GithubIcon className="size-4 shrink-0 transition-colors duration-200 group-hover/gh:text-accent" />
                <span className="relative">
                  GitHub
                  <span
                    aria-hidden
                    className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/gh:scale-x-100"
                  />
                </span>
              </a>
            </div>
          </div>

          {/* ---------------- Visual ---------------- */}
          <div
            style={rise(300)}
            className="relative -mx-[var(--gutter)] h-[min(58vh,420px)] sm:mx-0 sm:h-[440px] lg:col-span-5 lg:h-[min(78vh,640px)]"
          >
            <SystemGraph />
          </div>
        </div>

        {/* Scroll cue */}
        <div
          style={rise(620)}
          className="hidden items-center gap-3 pb-10 pt-6 lg:flex"
        >
          <span className="t-label">Scroll</span>
          <span
            aria-hidden
            className="h-px w-14 bg-gradient-to-r from-line-3 to-transparent"
          />
        </div>
        <div className="h-14 lg:hidden" />
      </div>
    </section>
  );
}
