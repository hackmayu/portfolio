import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

/**
 * Inline text link with an arrow that moves on hover, plus an underline
 * that draws in from the left — never colour alone.
 */
export function ExternalLink({
  href,
  children,
  className = "",
  subtle = false,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  /** Reduced emphasis — used for the personal-tier link */
  subtle?: boolean;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      className={`group/lnk relative inline-flex items-center gap-1.5 transition-colors duration-200 ${
        subtle ? "text-dim hover:text-mute" : "text-mute hover:text-bone"
      } ${className}`}
    >
      <span className="relative">
        {children}
        <span
          aria-hidden
          className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/lnk:scale-x-100"
        />
      </span>
      <ArrowUpRight
        aria-hidden
        strokeWidth={1.6}
        className="size-3.5 shrink-0 opacity-60 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/lnk:translate-x-[2px] group-hover/lnk:-translate-y-[2px] group-hover/lnk:opacity-100"
      />
    </a>
  );
}
