import type { ReactNode } from "react";

/* ------------------------------------------------------------------
   Three dimensions of the same engineer. Each carries a small,
   restrained visual that answers "what does this layer actually
   look like when it is working".
------------------------------------------------------------------ */

export function Dimensions() {
  return (
    <ul className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-3">
      <Dimension
        name="Hardware"
        tags={["RTL", "VLSI", "RISC-V", "FPGA"]}
        viz={<HardwareViz />}
      />
      <Dimension
        name="Software"
        tags={["Python", "React", "APIs", "Systems"]}
        viz={<SoftwareViz />}
      />
      <Dimension
        name="AI"
        tags={["ML", "Computer Vision", "LLMs", "PyTorch"]}
        viz={<AiViz />}
      />
    </ul>
  );
}

function Dimension({
  name,
  tags,
  viz,
}: {
  name: string;
  tags: string[];
  viz: ReactNode;
}) {
  return (
    <li
      tabIndex={0}
      className="dim-card group/dim relative bg-ink-2 p-6 outline-none transition-colors duration-300 hover:bg-ink-3 focus-visible:bg-ink-3 sm:p-7"
    >
      {/* Top accent rule reveals on hover/focus */}
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/dim:scale-x-100 group-focus-visible/dim:scale-x-100"
      />

      <h4 className="font-mono text-[0.72rem] uppercase tracking-[0.2em] text-bone">
        {name}
      </h4>

      <div className="dimviz mt-6 h-16 text-accent">{viz}</div>

      <ul className="mt-6 flex flex-wrap gap-x-3 gap-y-1.5">
        {tags.map((t) => (
          <li
            key={t}
            className="font-mono text-[0.66rem] uppercase tracking-[0.13em] text-dim transition-colors duration-300 group-hover/dim:text-mute group-focus-visible/dim:text-mute"
          >
            {t}
          </li>
        ))}
      </ul>
    </li>
  );
}

/* ---------------- Hardware: a clock edge travelling ---------------- */
function HardwareViz() {
  const wave =
    "M0 34 H14 V10 H34 V34 H54 V10 H74 V34 H94 V10 H114 V34 H134 V10 H154 V34 H176";
  return (
    <svg viewBox="0 0 176 44" fill="none" className="h-full w-auto">
      <path d={wave} stroke="currentColor" strokeOpacity="0.18" strokeWidth="1.5" />
      <path
        data-anim
        d={wave}
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeDasharray="30 300"
        style={{ animation: "wave-travel 2.4s linear infinite" }}
      />
      <line
        x1="0"
        y1="43"
        x2="176"
        y2="43"
        stroke="currentColor"
        strokeOpacity="0.1"
        strokeDasharray="2 5"
      />
    </svg>
  );
}

/* ---------------- Software: request → response --------------------- */
function SoftwareViz() {
  return (
    <svg viewBox="0 0 176 44" fill="none" className="h-full w-auto">
      <line
        x1="14"
        y1="14"
        x2="162"
        y2="14"
        stroke="currentColor"
        strokeOpacity="0.16"
      />
      <line
        x1="14"
        y1="32"
        x2="162"
        y2="32"
        stroke="currentColor"
        strokeOpacity="0.16"
      />
      <rect x="8" y="8" width="12" height="12" rx="2" fill="currentColor" fillOpacity="0.28" />
      <rect x="156" y="8" width="12" height="12" rx="2" fill="currentColor" fillOpacity="0.28" />
      <rect x="8" y="26" width="12" height="12" rx="2" fill="currentColor" fillOpacity="0.28" />
      <rect x="156" y="26" width="12" height="12" rx="2" fill="currentColor" fillOpacity="0.28" />

      {[0, 0.5, 1].map((d, i) => (
        <rect
          key={`req-${i}`}
          data-anim
          x="26"
          y="11"
          width="14"
          height="6"
          rx="3"
          fill="currentColor"
          style={{
            animation: `packet-x 2.1s cubic-bezier(0.4,0,0.6,1) ${d}s infinite`,
          }}
        />
      ))}
      {[0.25, 0.9].map((d, i) => (
        <rect
          key={`res-${i}`}
          data-anim
          x="26"
          y="29"
          width="14"
          height="6"
          rx="3"
          fill="currentColor"
          fillOpacity="0.55"
          style={{
            animation: `packet-x 2.1s cubic-bezier(0.4,0,0.6,1) ${d}s infinite reverse`,
          }}
        />
      ))}
    </svg>
  );
}

/* ---------------- AI: a small network activating ------------------- */
function AiViz() {
  const cols = [
    { x: 16, ys: [8, 22, 36] },
    { x: 74, ys: [12, 26, 40] },
    { x: 132, ys: [18, 32] },
  ];

  return (
    <svg viewBox="0 0 176 48" fill="none" className="h-full w-auto">
      {cols[0].ys.map((y1, i) =>
        cols[1].ys.map((y2, j) => (
          <line
            key={`a${i}${j}`}
            x1={cols[0].x}
            y1={y1}
            x2={cols[1].x}
            y2={y2}
            stroke="currentColor"
            strokeOpacity="0.12"
          />
        )),
      )}
      {cols[1].ys.map((y1, i) =>
        cols[2].ys.map((y2, j) => (
          <line
            key={`b${i}${j}`}
            x1={cols[1].x}
            y1={y1}
            x2={cols[2].x}
            y2={y2}
            stroke="currentColor"
            strokeOpacity="0.12"
          />
        )),
      )}

      {cols.map((c, ci) =>
        c.ys.map((y, i) => (
          <circle
            key={`n${ci}${i}`}
            data-anim
            cx={c.x}
            cy={y}
            r="3.2"
            fill="currentColor"
            style={{
              opacity: 0.22,
              animation: `node-blink 1.9s ease-in-out ${ci * 0.34 + i * 0.13}s infinite`,
            }}
          />
        )),
      )}
    </svg>
  );
}
