import { ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { BRAND_ICONS } from "@/components/ui/BrandIcons";
import { links, site } from "@/lib/site";

/** The one canonical list of profiles — every platform weighted equally. */
const PROFILES = [
  { label: "GitHub", href: links.github },
  { label: "LinkedIn", href: links.linkedin },
  { label: "Codolio", href: links.codolio },
  { label: "LeetCode", href: links.leetcode },
  { label: "Instagram", href: links.instagram },
];

export function Footer() {
  return (
    <footer className="hairline-t">
      <div className="shell flex flex-col gap-12 py-14 lg:flex-row lg:items-start lg:justify-between">
        <div className="group/wm flex items-start gap-4">
          <Logo className="size-10 text-bone" />
          <div>
            <p className="font-mono text-[0.72rem] uppercase tracking-[0.2em] text-bone">
              {site.name}
            </p>
            <p className="t-meta mt-2">{site.tagline}</p>
          </div>
        </div>

        <nav aria-label="Profiles" className="flex flex-col gap-5">
          <p className="t-label">Elsewhere</p>

          <ul className="flex flex-wrap gap-2.5">
            {PROFILES.map((p) => {
              const Icon = BRAND_ICONS[p.label];
              return (
                <li key={p.label}>
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group/pf inline-flex h-10 items-center gap-2.5 rounded-[7px] border border-line bg-white/[0.015] pl-3 pr-3.5 transition-[border-color,background-color,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-px hover:border-line-3 hover:bg-white/[0.05]"
                  >
                    <Icon className="size-[15px] shrink-0 text-mute transition-colors duration-300 group-hover/pf:text-accent" />
                    <span className="text-[0.85rem] text-mute transition-colors duration-300 group-hover/pf:text-bone">
                      {p.label}
                    </span>
                    <ArrowUpRight
                      aria-hidden
                      strokeWidth={1.6}
                      className="size-3 shrink-0 text-dim transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/pf:translate-x-[2px] group-hover/pf:-translate-y-[2px] group-hover/pf:text-bone"
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      <div className="shell border-t border-line py-6">
        <p className="t-meta">© 2026 {site.name}</p>
      </div>
    </footer>
  );
}
