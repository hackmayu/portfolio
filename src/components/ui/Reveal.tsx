"use client";

import {
  useEffect,
  useRef,
  useState,
  type ElementType,
  type ReactNode,
} from "react";

type Props = {
  children: ReactNode;
  /** Stagger in ms */
  delay?: number;
  /** Travel distance in px */
  y?: number;
  as?: ElementType;
  className?: string;
};

/**
 * Lightweight scroll reveal. IntersectionObserver + CSS transition — no
 * animation library on the critical path.
 *
 * Reduced motion is handled globally: the media query in globals.css
 * collapses the transition to ~0ms, so these elements simply appear.
 */
export function Reveal({
  children,
  delay = 0,
  y = 16,
  as: Tag = "div",
  className = "",
}: Props) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      // Threshold 0 so elements taller than the viewport still trigger.
      { threshold: 0, rootMargin: "0px 0px -8% 0px" },
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={className}
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? "none" : `translate3d(0, ${y}px, 0)`,
        transition: `opacity 700ms var(--ease-out-expo) ${delay}ms, transform 700ms var(--ease-out-expo) ${delay}ms`,
        willChange: shown ? "auto" : "opacity, transform",
      }}
    >
      {children}
    </Tag>
  );
}
