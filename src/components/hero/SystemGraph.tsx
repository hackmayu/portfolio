"use client";

import { useEffect, useRef } from "react";

/* ------------------------------------------------------------------
   LOGIC → RTL → ARCHITECTURE → SOFTWARE → INTELLIGENCE

   A deterministic node graph. Layout is hand-placed (no randomness,
   so server and client agree), and cursor response is driven by a
   single rAF loop writing transforms directly to the DOM — React
   never re-renders during interaction.
------------------------------------------------------------------ */

const VW = 460;
const VH = 620;

type Tier = { label: string; y: number; xs: number[] };

const TIERS: Tier[] = [
  { label: "LOGIC", y: 58, xs: [148, 214, 280, 346, 412] },
  { label: "RTL", y: 194, xs: [166, 240, 314, 388] },
  { label: "ARCHITECTURE", y: 330, xs: [152, 232, 312, 392] },
  { label: "SOFTWARE", y: 456, xs: [186, 272, 358] },
  { label: "INTELLIGENCE", y: 566, xs: [228, 320] },
];

/** Explicit edges per gap — chosen to look designed, not generated. */
const EDGES: [number, number][][] = [
  [
    [0, 0],
    [1, 0],
    [1, 1],
    [2, 1],
    [3, 2],
    [3, 1],
    [4, 3],
    [2, 2],
  ],
  [
    [0, 0],
    [0, 1],
    [1, 1],
    [2, 2],
    [2, 1],
    [3, 3],
    [3, 2],
  ],
  [
    [0, 0],
    [1, 0],
    [1, 1],
    [2, 1],
    [3, 2],
    [2, 2],
  ],
  [
    [0, 0],
    [1, 0],
    [1, 1],
    [2, 1],
  ],
];

type Node = { x: number; y: number; tier: number; idx: number };

const NODES: Node[] = TIERS.flatMap((t, ti) =>
  t.xs.map((x, i) => ({ x, y: t.y, tier: ti, idx: i })),
);

function nodeAt(tier: number, idx: number) {
  return { x: TIERS[tier].xs[idx], y: TIERS[tier].y };
}

/** Gentle vertical S-curve between two points. */
function curve(
  a: { x: number; y: number },
  b: { x: number; y: number },
): string {
  const dy = (b.y - a.y) * 0.46;
  return `M${a.x} ${a.y} C ${a.x} ${a.y + dy}, ${b.x} ${b.y - dy}, ${b.x} ${b.y}`;
}

const ALL_EDGES = EDGES.flatMap((gap, gi) =>
  gap.map(([from, to]) => ({
    d: curve(nodeAt(gi, from), nodeAt(gi + 1, to)),
    gap: gi,
  })),
);

/** Two highlighted spines carrying a travelling signal. */
const SPINES = [
  `${curve(nodeAt(0, 1), nodeAt(1, 1))} ${curve(nodeAt(1, 1), nodeAt(2, 1))} ${curve(
    nodeAt(2, 1),
    nodeAt(3, 1),
  )} ${curve(nodeAt(3, 1), nodeAt(4, 0))}`,
  `${curve(nodeAt(0, 3), nodeAt(1, 2))} ${curve(nodeAt(1, 2), nodeAt(2, 2))} ${curve(
    nodeAt(2, 2),
    nodeAt(3, 2),
  )} ${curve(nodeAt(3, 2), nodeAt(4, 1))}`,
];

export function SystemGraph() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const nodeRefs = useRef<(SVGGElement | null)[]>([]);
  const fieldRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const svg = svgRef.current;
    if (!wrap || !svg) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Pointer response is a hover affordance — skip it on touch.
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    // Target and current cursor position, in viewBox units.
    let tx = VW * 0.5;
    let ty = VH * 0.5;
    let cx = tx;
    let cy = ty;
    let active = 0; // 0 → 1 as the pointer enters
    let targetActive = 0;
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width) * VW;
      ty = ((e.clientY - r.top) / r.height) * VH;
      targetActive = 1;
    };

    const onLeave = () => {
      targetActive = 0;
    };

    const RADIUS = 190;

    const tick = () => {
      cx += (tx - cx) * 0.085;
      cy += (ty - cy) * 0.085;
      active += (targetActive - active) * 0.06;

      for (let i = 0; i < NODES.length; i++) {
        const g = nodeRefs.current[i];
        if (!g) continue;
        const n = NODES[i];
        const dx = cx - n.x;
        const dy = cy - n.y;
        const dist = Math.hypot(dx, dy);
        // Falloff: 1 at the cursor, 0 beyond RADIUS.
        const f = Math.max(0, 1 - dist / RADIUS) ** 2 * active;
        // Nodes lean gently toward the cursor.
        const ox = (dx / (dist || 1)) * f * 9;
        const oy = (dy / (dist || 1)) * f * 9;
        g.style.transform = `translate(${ox.toFixed(2)}px, ${oy.toFixed(2)}px)`;
        g.style.setProperty("--f", f.toFixed(3));
      }

      // The grid field drifts a little against the cursor.
      if (fieldRef.current) {
        const px = ((cx / VW - 0.5) * -12 * active).toFixed(2);
        const py = ((cy / VH - 0.5) * -12 * active).toFixed(2);
        fieldRef.current.style.transform = `translate(${px}px, ${py}px)`;
      }

      raf = requestAnimationFrame(tick);
    };

    wrap.addEventListener("pointermove", onMove);
    wrap.addEventListener("pointerleave", onLeave);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      wrap.removeEventListener("pointermove", onMove);
      wrap.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      aria-hidden
      className="relative h-full w-full [--f:0]"
      style={{ touchAction: "pan-y" }}
    >
      <svg
        ref={svgRef}
        viewBox={`0 0 ${VW} ${VH}`}
        fill="none"
        className="h-full w-full overflow-visible"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <linearGradient id="sg-spine" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-accent)" stopOpacity="0.1" />
            <stop offset="50%" stopColor="var(--color-accent)" stopOpacity="0.5" />
            <stop offset="100%" stopColor="var(--color-accent)" stopOpacity="0.1" />
          </linearGradient>
          <radialGradient id="sg-glow" cx="50%" cy="55%" r="55%">
            <stop offset="0%" stopColor="var(--color-accent)" stopOpacity="0.1" />
            <stop offset="100%" stopColor="var(--color-accent)" stopOpacity="0" />
          </radialGradient>
          <pattern
            id="sg-grid"
            width="34"
            height="34"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M34 0H0V34"
              stroke="currentColor"
              strokeOpacity="0.055"
              strokeWidth="1"
              fill="none"
            />
          </pattern>
          {/* Fades the grid out at its edges so it never reads as a box */}
          <radialGradient id="sg-fade" cx="50%" cy="50%" r="52%">
            <stop offset="0%" stopColor="#fff" stopOpacity="1" />
            <stop offset="62%" stopColor="#fff" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <mask id="sg-mask">
            <rect
              x="-40"
              y="-40"
              width={VW + 80}
              height={VH + 80}
              fill="url(#sg-fade)"
            />
          </mask>
        </defs>

        {/* Field */}
        <g ref={fieldRef} className="text-bone" mask="url(#sg-mask)">
          <rect
            x="-40"
            y="-40"
            width={VW + 80}
            height={VH + 80}
            fill="url(#sg-grid)"
          />
        </g>
        <ellipse
          cx={VW * 0.58}
          cy={VH * 0.55}
          rx={VW * 0.52}
          ry={VH * 0.44}
          fill="url(#sg-glow)"
        />

        {/* Tier rails + labels */}
        {TIERS.map((t) => (
          <g key={t.label}>
            <line
              x1="118"
              y1={t.y}
              x2={VW - 14}
              y2={t.y}
              stroke="currentColor"
              className="text-bone"
              strokeOpacity="0.06"
              strokeDasharray="2 6"
            />
            <text
              x="108"
              y={t.y + 3}
              textAnchor="end"
              className="fill-dim font-mono"
              fontSize="8.5"
              letterSpacing="1.5"
            >
              {t.label}
            </text>
          </g>
        ))}

        {/* Edges */}
        <g>
          {ALL_EDGES.map((e, i) => (
            <path
              key={i}
              d={e.d}
              stroke="currentColor"
              className="text-bone"
              strokeOpacity="0.12"
              strokeWidth="1"
            />
          ))}
        </g>

        {/* Spines with travelling signal */}
        {SPINES.map((d, i) => (
          <g key={i}>
            <path d={d} stroke="url(#sg-spine)" strokeWidth="1.25" />
            <path
              d={d}
              stroke="var(--color-accent-2)"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeDasharray="3 210"
              style={{
                animation: `signal-dash ${9 + i * 2.4}s linear infinite`,
                animationDelay: `${i * 2.1}s`,
              }}
            />
          </g>
        ))}

        {/* Nodes */}
        {NODES.map((n, i) => {
          const isSpine =
            (n.tier === 0 && (n.idx === 1 || n.idx === 3)) ||
            (n.tier > 0 && n.tier < 4 && (n.idx === 1 || n.idx === 2)) ||
            n.tier === 4;
          return (
            <g
              key={`${n.tier}-${n.idx}`}
              ref={(el) => {
                nodeRefs.current[i] = el;
              }}
              style={{ transformBox: "fill-box", transformOrigin: "center" }}
            >
              {/* Halo grows with cursor proximity */}
              <circle
                cx={n.x}
                cy={n.y}
                r="11"
                fill="var(--color-accent)"
                style={{ opacity: "calc(var(--f) * 0.16)" }}
              />
              <circle
                cx={n.x}
                cy={n.y}
                r={isSpine ? 3 : 2.2}
                className={isSpine ? "fill-accent" : "fill-bone"}
                style={{
                  opacity: isSpine
                    ? "calc(0.65 + var(--f) * 0.35)"
                    : "calc(0.24 + var(--f) * 0.6)",
                }}
              />
              {isSpine && (
                <circle
                  cx={n.x}
                  cy={n.y}
                  r="6.5"
                  stroke="var(--color-accent)"
                  strokeWidth="1"
                  strokeOpacity="0.24"
                  fill="none"
                />
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
