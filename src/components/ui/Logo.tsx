/**
 * The site mark — the same M monogram used as the favicon, so the tab
 * icon and the wordmark are one identity. Inherits colour from the
 * parent; the accent dot is the only fixed hue.
 */
export function Logo({ className = "size-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden
      className={`shrink-0 ${className}`}
      fill="none"
    >
      <rect
        x="0.75"
        y="0.75"
        width="62.5"
        height="62.5"
        rx="14"
        fill="currentColor"
        fillOpacity="0.05"
        stroke="currentColor"
        strokeOpacity="0.16"
        strokeWidth="1.5"
      />
      <path
        d="M14 46V18h5.6l12.4 17.6L44.4 18H50v28h-5.4V27.3L32.9 43.4h-1.8L19.4 27.3V46z"
        fill="currentColor"
      />
      <circle
        cx="32"
        cy="53"
        r="2.8"
        className="fill-accent origin-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/wm:scale-150"
        style={{ transformBox: "fill-box" }}
      />
    </svg>
  );
}
