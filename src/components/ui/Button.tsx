import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

const base =
  "group/btn relative inline-flex items-center justify-center gap-2.5 font-medium " +
  "rounded-[6px] select-none whitespace-nowrap " +
  "transition-[background-color,border-color,color,transform,opacity] duration-200 " +
  "ease-[cubic-bezier(0.16,1,0.3,1)] active:translate-y-px " +
  "disabled:pointer-events-none disabled:opacity-40";

const sizes: Record<Size, string> = {
  md: "h-10 px-4 text-[0.8125rem] tracking-[-0.005em]",
  lg: "h-12 px-5 text-[0.875rem] tracking-[-0.005em]",
};

const variants: Record<Variant, string> = {
  primary:
    "bg-bone text-ink hover:bg-white " +
    "shadow-[0_1px_0_0_rgba(255,255,255,0.14)_inset]",
  secondary:
    "border border-line-2 text-bone bg-white/[0.015] " +
    "hover:border-line-3 hover:bg-white/[0.045]",
  ghost:
    "text-mute hover:text-bone px-0 h-auto " +
    "underline-offset-[6px] decoration-line-2 hover:decoration-accent",
};

type Common = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  /** Renders the ↗ affordance that animates on hover */
  arrow?: boolean;
  className?: string;
};

export function Button({
  children,
  variant = "primary",
  size = "md",
  arrow = false,
  className = "",
  ...rest
}: Common & ComponentProps<"button">) {
  return (
    <button
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
      {...rest}
    >
      {children}
      {arrow && <Arrow />}
    </button>
  );
}

export function ButtonLink({
  children,
  href,
  variant = "primary",
  size = "md",
  arrow = false,
  external = false,
  download = false,
  className = "",
  ...rest
}: Common & {
  href: string;
  external?: boolean;
  download?: boolean;
} & Omit<ComponentProps<"a">, "href">) {
  const cls = `${base} ${sizes[size]} ${variants[variant]} ${className}`;

  // mailto: / tel: and downloads must render as a plain anchor.
  const isScheme = /^(mailto:|tel:)/.test(href);

  if (external || download || isScheme) {
    return (
      <a
        href={href}
        className={cls}
        {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
        {...(download ? { download: "" } : {})}
        {...rest}
      >
        {children}
        {arrow && <Arrow />}
      </a>
    );
  }

  return (
    <Link href={href} className={cls} {...rest}>
      {children}
      {arrow && <Arrow />}
    </Link>
  );
}

function Arrow() {
  return (
    <ArrowUpRight
      aria-hidden
      strokeWidth={1.75}
      className="size-[15px] shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:translate-x-[3px] group-hover/btn:-translate-y-[3px]"
    />
  );
}
