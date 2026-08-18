"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { nav, site } from "@/lib/site";
import { scrollToY } from "@/lib/scroll";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock the page while the mobile sheet is open, and close on Escape.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header
        className={[
          "fixed inset-x-0 top-0 z-50",
          "transition-[height,background-color,border-color,backdrop-filter] duration-500",
          "ease-[cubic-bezier(0.16,1,0.3,1)]",
          scrolled
            ? "h-14 border-b border-line bg-ink/72 backdrop-blur-xl backdrop-saturate-150"
            : "h-[68px] border-b border-transparent bg-transparent",
        ].join(" ")}
      >
        <nav
          aria-label="Primary"
          className="shell flex h-full items-center justify-between gap-6"
        >
          {/* Wordmark — on the home page it returns you to the top */}
          <Link
            href="/"
            onClick={(e) => {
              if (window.location.pathname !== "/") return;
              e.preventDefault();
              setOpen(false);
              scrollToY(0);
              // Drop the hash so the URL matches where we actually are.
              history.replaceState(null, "", "/");
            }}
            className="group/wm -mx-1 flex items-center gap-2.5 px-1 py-1"
            aria-label="Mayur Jalan — back to top"
          >
            <Logo className="size-[26px] text-bone" />
            <span className="font-mono text-[0.7rem] font-medium uppercase tracking-[0.2em] text-bone">
              {site.name}
            </span>
          </Link>

          {/* Desktop links — seven items, so the type tightens and the
              full bar only appears once there is room for it. */}
          <div className="hidden items-center gap-0.5 lg:flex">
            {nav.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="group/nav relative px-2.5 py-2 font-mono text-[0.64rem] uppercase tracking-[0.11em] text-mute transition-colors duration-200 hover:text-bone xl:px-3 xl:text-[0.67rem] xl:tracking-[0.14em]"
              >
                {item.label}
                <span
                  aria-hidden
                  className="absolute inset-x-2.5 bottom-1 h-px origin-left scale-x-0 bg-accent transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/nav:scale-x-100 xl:inset-x-3"
                />
              </Link>
            ))}

            {/* The end of the bar is the action, not another section link. */}
            <Link
              href="/#contact"
              className="group/btn ml-2.5 inline-flex h-9 shrink-0 items-center gap-2 rounded-[6px] border border-line-2 bg-white/[0.015] px-3 font-mono text-[0.64rem] uppercase tracking-[0.12em] text-bone transition-colors duration-200 hover:border-line-3 hover:bg-white/[0.05] xl:px-3.5 xl:text-[0.67rem] xl:tracking-[0.14em]"
            >
              Contact
              <ArrowUpRight
                aria-hidden
                strokeWidth={1.75}
                className="size-3.5 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:translate-x-[3px] group-hover/btn:-translate-y-[3px]"
              />
            </Link>
          </div>

          {/* Mobile trigger */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="-mr-2 flex size-11 items-center justify-center lg:hidden"
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <span className="relative flex h-3 w-5 flex-col justify-between">
              <span
                aria-hidden
                className={`h-px w-full bg-bone transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  open ? "translate-y-[5.5px] rotate-45" : ""
                }`}
              />
              <span
                aria-hidden
                className={`h-px w-full bg-bone transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  open ? "-translate-y-[5.5px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </nav>
      </header>

      {/* Mobile full-screen navigation */}
      <div
        id="mobile-nav"
        hidden={!open}
        className="fixed inset-0 z-40 overflow-y-auto overscroll-contain bg-ink lg:hidden"
      >
        <div className="shell flex min-h-full flex-col justify-between pb-10 pt-24">
          <ul className="flex flex-col">
            {nav.map((item, i) => (
              <li key={item.label} className="hairline-b">
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline gap-4 py-4"
                  style={{
                    animation: open
                      ? `fade-rise 520ms var(--ease-out-expo) ${80 + i * 55}ms both`
                      : undefined,
                  }}
                >
                  <span className="t-label w-6">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[clamp(1.5rem,7vw,2.1rem)] font-semibold leading-none tracking-[-0.03em]">
                    {item.label}
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-col gap-5">
            <Link
              href="/#contact"
              onClick={() => setOpen(false)}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-[6px] bg-bone px-5 text-sm font-medium text-ink"
            >
              Get in touch
              <ArrowUpRight aria-hidden strokeWidth={1.75} className="size-4" />
            </Link>
            <p className="t-meta">{site.identity}</p>
          </div>
        </div>
      </div>
    </>
  );
}
