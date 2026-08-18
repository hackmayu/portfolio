import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";
import { CountUp } from "@/components/ui/CountUp";
import { ButtonLink } from "@/components/ui/Button";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { links } from "@/lib/site";
import { getCodingStats } from "@/lib/stats";

export async function Practice() {
  const stats = await getCodingStats();
  const { leetcode } = stats;

  const headline = [
    {
      value: stats.total,
      label: "Problems solved",
      note: `Across ${stats.platforms.length} platforms`,
    },
    {
      value: leetcode.total,
      label: "LeetCode solved",
      note: `${leetcode.easy} easy · ${leetcode.medium} medium · ${leetcode.hard} hard`,
    },
    {
      value: leetcode.medium + leetcode.hard,
      label: "Medium & hard",
      note: "The half that actually teaches",
    },
  ];

  return (
    <section
      id="practice"
      className="section-y hairline-t scroll-mt-20"
      aria-labelledby="practice-title"
    >
      <div className="shell">
        <SectionLabel label="Practice" index="05" />

        <div className="mt-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal y={18}>
            <h2 id="practice-title" className="t-h1 max-w-[14ch]">
              Building through
              <br />
              <span className="text-dim">practice.</span>
            </h2>
          </Reveal>

          <Reveal
            delay={80}
            className="flex flex-wrap items-center gap-x-6 gap-y-3"
          >
            <ButtonLink
              href={links.codolio}
              external
              variant="secondary"
              size="lg"
              arrow
            >
              View coding profile
            </ButtonLink>
            <ExternalLink href={links.leetcode} className="text-sm">
              LeetCode
            </ExternalLink>
          </Reveal>
        </div>

        {/* ---------------- Live headline stats ---------------- */}
        <dl className="mt-14 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-3 lg:mt-20">
          {headline.map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 80}
              y={14}
              className="bg-ink-2 p-7 lg:p-9"
            >
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <span className="t-figure block text-[clamp(2.75rem,6vw,4.6rem)] leading-none text-bone">
                  <CountUp value={s.value} />
                </span>
                <span className="mt-5 block font-mono text-[0.7rem] uppercase tracking-[0.18em] text-bone/80">
                  {s.label}
                </span>
                <span className="t-meta mt-1.5 block">{s.note}</span>
              </dd>
            </Reveal>
          ))}
        </dl>

        {/* ---------------- Per-platform breakdown ---------------- */}
        <Reveal className="mt-5" y={12}>
          <div className="rounded-lg border border-line bg-ink-2/40 px-6 py-5">
            <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
              <ul className="flex flex-wrap items-center gap-x-7 gap-y-3">
                {stats.platforms.map((p) => (
                  <li key={p.name} className="flex items-baseline gap-2">
                    <span className="t-figure text-[0.95rem] text-bone">
                      {p.count}
                    </span>
                    <span className="font-mono text-[0.66rem] uppercase tracking-[0.13em] text-dim">
                      {p.name}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Freshness indicator — the numbers are fetched, not typed */}
              <p className="flex items-center gap-2 font-mono text-[0.64rem] uppercase tracking-[0.14em] text-dim">
                <span
                  aria-hidden
                  className={`size-1.5 rounded-full ${
                    stats.live ? "bg-accent" : "bg-line-3"
                  }`}
                />
                {stats.live ? "Synced hourly" : "Last verified snapshot"}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
