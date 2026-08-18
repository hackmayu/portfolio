"use client";

import { useEffect, useState } from "react";

/**
 * Types `text` out once, then rests.
 *
 * The full string is always present in the accessibility tree, so screen
 * readers and search engines never see a half-written sentence. Reduced
 * motion skips the animation entirely and renders the finished text.
 */
export function Typewriter({
  text,
  speed = 42,
  startDelay = 220,
  className = "",
  caretClassName = "",
}: {
  text: string;
  /** ms per character */
  speed?: number;
  startDelay?: number;
  className?: string;
  caretClassName?: string;
}) {
  // null → render the whole string (server render + reduced motion)
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let interval = 0;

    // Deferred with a timer, not rAF: a backgrounded or non-compositing
    // tab never fires rAF, which would leave this permanently unstarted.
    const start = window.setTimeout(() => {
      setCount(0);
      interval = window.setInterval(() => {
        setCount((c) => {
          const next = (c ?? 0) + 1;
          if (next >= text.length) {
            window.clearInterval(interval);
            return text.length;
          }
          return next;
        });
      }, speed);
    }, Math.max(0, startDelay));

    return () => {
      window.clearTimeout(start);
      window.clearInterval(interval);
    };
  }, [text, speed, startDelay]);

  const shown = count === null ? text : text.slice(0, count);
  const done = count === null || count >= text.length;

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {shown}
        <span
          className={`ml-[0.12em] inline-block w-[0.07em] self-stretch bg-accent align-baseline ${caretClassName}`}
          style={{
            height: "1em",
            transform: "translateY(0.12em)",
            animation: done ? "caret 1.05s steps(1) infinite" : undefined,
          }}
        />
      </span>
    </span>
  );
}
