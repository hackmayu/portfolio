import Image from "next/image";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";

const ACHIEVEMENTS = [
  {
    figure: "Winner",
    title: "Aditya Birla EngUnity",
    detail: "Campus round",
  },
  {
    figure: "2×",
    title: "Smart India Hackathon",
    detail: "Internal round winner, 2024 & 2025",
  },
  {
    figure: "Finalist",
    title: "Dr. Reddy's",
    detail: "Digital AI track",
  },
  {
    figure: "Finalist",
    title: "Innovat-a-thon 3.0",
    detail: "2025",
  },
  {
    figure: "16,774",
    title: "TCS CodeVita",
    detail: "Global rank, Season 13",
  },
];

const EDUCATION = [
  {
    span: "2023 — 2027",
    school: "Birla Institute of Technology Mesra",
    detail: "B.Tech — Electronics & Communication Engineering",
    logo: "/img/bit-mesra.png",
    monogram: "BIT",
  },
  {
    span: "",
    school: "B.N.S. D.A.V. Public School",
    detail: "Giridih, Jharkhand",
    logo: "/img/dav.png",
    monogram: "DAV",
  },
];

export function Credentials() {
  return (
    <section
      id="credentials"
      className="section-y hairline-t scroll-mt-20 bg-ink-2/30"
      aria-labelledby="credentials-title"
    >
      <div className="shell">
        <SectionLabel label="Recognition" index="06" />

        <Reveal className="mt-10" y={18}>
          <h2 id="credentials-title" className="t-h1 max-w-[16ch]">
            Competitions
            <br />
            <span className="text-dim">and education.</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-14 lg:mt-20 lg:grid-cols-12 lg:gap-16">
          {/* ---------------- Achievements ---------------- */}
          <div className="lg:col-span-7">
            <h3 className="t-label">Achievements</h3>
            <ul className="mt-6 border-t border-line">
              {ACHIEVEMENTS.map((a, i) => (
                <Reveal
                  as="li"
                  key={a.title}
                  delay={i * 60}
                  y={12}
                  className="group/ac border-b border-line"
                >
                  <div className="grid grid-cols-[minmax(5.5rem,8rem)_1fr] items-baseline gap-5 py-6 transition-[padding-left] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] lg:group-hover/ac:pl-2">
                    <span className="t-figure text-[clamp(1.35rem,2.6vw,1.9rem)] leading-none text-bone">
                      {a.figure}
                    </span>
                    <span>
                      <span className="block text-[0.9375rem] text-bone">
                        {a.title}
                      </span>
                      <span className="t-meta mt-1 block">{a.detail}</span>
                    </span>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>

          {/* ---------------- Education ---------------- */}
          <div className="lg:col-span-5">
            <h3 className="t-label">Education</h3>
            <ul className="mt-6 border-t border-line">
              {EDUCATION.map((e, i) => (
                <Reveal
                  as="li"
                  key={e.school}
                  delay={i * 60}
                  y={12}
                  className="group/ed border-b border-line py-6"
                >
                  <div className="flex items-start gap-5">
                    {/* Institution crest, full colour. Crests are drawn
                        for light grounds, so each sits on its own plate. */}
                    <span
                      aria-hidden
                      className={`flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/ed:scale-105 ${
                        e.logo
                          ? "bg-white ring-1 ring-white/25"
                          : "border border-line bg-ink-3"
                      }`}
                    >
                      {e.logo ? (
                        <Image
                          src={e.logo}
                          alt=""
                          width={48}
                          height={48}
                          className="size-full object-contain p-[3px]"
                        />
                      ) : (
                        <span className="font-mono text-[0.6rem] tracking-[0.08em] text-dim transition-colors duration-500 group-hover/ed:text-mute">
                          {e.monogram}
                        </span>
                      )}
                    </span>

                    <div className="min-w-0">
                      {e.span && <p className="t-meta">{e.span}</p>}
                      <p className={`t-h3 ${e.span ? "mt-2" : ""}`}>
                        {e.school}
                      </p>
                      <p className="t-body mt-2">{e.detail}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
