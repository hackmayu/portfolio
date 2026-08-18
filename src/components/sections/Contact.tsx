import { Mail, Phone } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { links, site } from "@/lib/site";

export function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden scroll-mt-20 hairline-t"
      aria-labelledby="contact-title"
    >
      {/* One quiet wash to close the page */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 grid-field opacity-40"
        style={{
          maskImage:
            "radial-gradient(90% 70% at 50% 100%, #000 0%, transparent 76%)",
          WebkitMaskImage:
            "radial-gradient(90% 70% at 50% 100%, #000 0%, transparent 76%)",
        }}
      />

      <div className="shell relative pb-20 pt-28 lg:pb-28 lg:pt-40">
        <Reveal y={22}>
          <h2
            id="contact-title"
            className="t-display max-w-[11ch] text-balance-tight"
          >
            Let&rsquo;s build
            <br />
            something.
          </h2>
        </Reveal>

        <Reveal delay={90} className="mt-9">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[0.72rem] uppercase tracking-[0.22em] text-mute">
            <span>Hardware</span>
            <span aria-hidden className="size-[3px] rounded-full bg-accent" />
            <span>Software</span>
            <span aria-hidden className="size-[3px] rounded-full bg-accent" />
            <span>Intelligence</span>
          </p>
        </Reveal>

        {/* Both details live inside their buttons — nothing repeated. */}
        <Reveal
          delay={160}
          className="mt-12 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
        >
          <ButtonLink href={links.email} size="lg" arrow>
            <Mail
              aria-hidden
              strokeWidth={1.7}
              className="size-4 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:-translate-y-px"
            />
            {site.email}
          </ButtonLink>

          <ButtonLink href={links.phone} size="lg" variant="secondary">
            <Phone
              aria-hidden
              strokeWidth={1.7}
              className="size-4 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:-rotate-12"
            />
            {site.phone}
          </ButtonLink>
        </Reveal>

      </div>
    </section>
  );
}
