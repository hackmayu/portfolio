import type { DiagramKey } from "@/lib/projects";

/* ------------------------------------------------------------------
   One drawing language across every project: hairlines, mono labels,
   a single accent for the live path. All diagrams share a 640×280
   viewBox so cards line up no matter which project sits in them.
------------------------------------------------------------------ */

const VB = "0 0 640 280";

export function ProjectDiagram({
  kind,
  play = "hover",
  className = "",
}: {
  kind: DiagramKey;
  /** "always" on case-study pages, "hover" inside gallery cards */
  play?: "hover" | "always";
  className?: string;
}) {
  const Body = MAP[kind];
  return (
    <svg
      viewBox={VB}
      fill="none"
      aria-hidden
      data-play={play}
      className={`dgm h-full w-full ${className}`}
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <pattern id="dgm-grid" width="32" height="32" patternUnits="userSpaceOnUse">
          <path
            d="M32 0H0V32"
            stroke="currentColor"
            strokeOpacity="0.05"
            strokeWidth="1"
            fill="none"
          />
        </pattern>
      </defs>
      <rect width="640" height="280" fill="url(#dgm-grid)" className="text-bone" />
      <Body />
    </svg>
  );
}

/* ---------------------------- primitives --------------------------- */

function Box({
  x,
  y,
  w = 96,
  h = 46,
  label,
  sub,
  accent = false,
}: {
  x: number;
  y: number;
  w?: number;
  h?: number;
  label: string;
  sub?: string;
  accent?: boolean;
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="5"
        fill={accent ? "var(--color-accent)" : "currentColor"}
        fillOpacity={accent ? 0.09 : 0.025}
        stroke={accent ? "var(--color-accent)" : "currentColor"}
        strokeOpacity={accent ? 0.45 : 0.16}
      />
      <text
        x={x + w / 2}
        y={y + h / 2 + (sub ? -2 : 3.5)}
        textAnchor="middle"
        className={accent ? "fill-accent font-mono" : "fill-bone font-mono"}
        fontSize="10.5"
        letterSpacing="1.3"
        opacity={accent ? 1 : 0.82}
      >
        {label}
      </text>
      {sub && (
        <text
          x={x + w / 2}
          y={y + h / 2 + 12}
          textAnchor="middle"
          className="dgm-note fill-dim font-mono"
          fontSize="8"
          letterSpacing="1"
        >
          {sub}
        </text>
      )}
    </g>
  );
}

function Flow({ x1, x2, y }: { x1: number; x2: number; y: number }) {
  return (
    <g>
      <line x1={x1} y1={y} x2={x2 - 6} y2={y} stroke="currentColor" strokeOpacity="0.2" />
      <path
        d={`M${x2 - 7} ${y - 3.5} L${x2 - 1} ${y} L${x2 - 7} ${y + 3.5}`}
        stroke="currentColor"
        strokeOpacity="0.32"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

function Pulse({ d, dur = 4, delay = 0 }: { d: string; dur?: number; delay?: number }) {
  return (
    <path
      data-anim
      d={d}
      stroke="var(--color-accent-2)"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeDasharray="26 700"
      style={{ animation: `signal-dash ${dur}s linear ${delay}s infinite` }}
    />
  );
}

function Caption({ x, y, children }: { x: number; y: number; children: string }) {
  return (
    <text
      x={x}
      y={y}
      className="dgm-note fill-dim font-mono"
      fontSize="8.5"
      letterSpacing="1.6"
    >
      {children}
    </text>
  );
}

/* ------------------------------ RISC-V ----------------------------- */

function RiscV() {
  const stages = ["IF", "ID", "EX", "MEM", "WB"];
  const x0 = 42;
  const w = 88;
  const gap = 30;
  const y = 112;

  return (
    <g className="text-bone">
      <Caption x={42} y={62}>
        5-STAGE PIPELINED DATAPATH
      </Caption>

      {stages.map((s, i) => {
        const x = x0 + i * (w + gap);
        return (
          <g key={s}>
            <Box x={x} y={y} w={w} label={s} accent={i === 2} />
            {i < stages.length - 1 && (
              <>
                <Flow x1={x + w} x2={x + w + gap} y={y + 23} />
                {/* Pipeline register between stages */}
                <rect
                  x={x + w + gap / 2 - 2.5}
                  y={y - 12}
                  width="5"
                  height={70}
                  rx="1.5"
                  fill="currentColor"
                  fillOpacity="0.1"
                />
              </>
            )}
          </g>
        );
      })}

      <Pulse
        d={`M${x0} ${y + 23} H${x0 + 4 * (w + gap) + w}`}
        dur={5.5}
      />

      {/* Hazard feedback path */}
      <path
        d={`M${x0 + 4 * (w + gap) + w / 2} ${y + 46} V212 H${x0 + w / 2} V${y + 46}`}
        stroke="currentColor"
        strokeOpacity="0.16"
        strokeDasharray="3 5"
      />
      <text
        x="320"
        y="226"
        textAnchor="middle"
        className="dgm-note fill-dim font-mono"
        fontSize="8.5"
        letterSpacing="1.6"
      >
        HAZARD / FORWARDING
      </text>

      <Caption x={42} y={92}>
        CLK
      </Caption>
    </g>
  );
}

/* ------------------------------- AES ------------------------------- */

function Aes() {
  const rounds = ["SUBBYTES", "SHIFTROWS", "MIXCOLUMNS", "ADDROUNDKEY"];
  return (
    <g className="text-bone">
      <Caption x={40} y={40}>
        AES-128 · 128-BIT BLOCK · 10 ROUNDS
      </Caption>

      <Box x={30} y={118} w={104} h={44} label="PLAINTEXT" sub="128 BIT" />

      {/* Core */}
      <rect
        x="178"
        y="66"
        width="272"
        height="150"
        rx="7"
        stroke="var(--color-accent)"
        strokeOpacity="0.32"
        fill="var(--color-accent)"
        fillOpacity="0.045"
      />
      <text
        x="194"
        y="86"
        className="dgm-note fill-accent font-mono"
        fontSize="9"
        letterSpacing="1.8"
      >
        AES CORE
      </text>

      {rounds.map((r, i) => (
        <g key={r}>
          <rect
            x="198"
            y={100 + i * 28}
            width="232"
            height="22"
            rx="3"
            fill="currentColor"
            fillOpacity="0.03"
            stroke="currentColor"
            strokeOpacity="0.13"
          />
          <text
            x="210"
            y={115 + i * 28}
            className="fill-bone font-mono"
            fontSize="9.5"
            letterSpacing="1.4"
            opacity="0.8"
          >
            {r}
          </text>
        </g>
      ))}

      <Box x={492} y={118} w={116} h={44} label="CIPHERTEXT" sub="128 BIT" accent />

      <Flow x1={134} x2={178} y={140} />
      <Flow x1={450} x2={492} y={140} />
      <Pulse d="M134 140 H178" dur={3.4} />
      <Pulse d="M450 140 H492" dur={3.4} delay={1.4} />

      {/* Key expansion */}
      <Box x={252} y={16} w={124} h={32} label="KEY EXPANSION" />
      <path
        d="M314 48 V66"
        stroke="var(--color-accent)"
        strokeOpacity="0.35"
        strokeDasharray="3 4"
      />
      <text
        x="386"
        y="42"
        className="dgm-note fill-dim font-mono"
        fontSize="8"
        letterSpacing="1.4"
      >
        ROUND KEYS 0–10
      </text>

      <Caption x={30} y={244}>
        RTL · VERILOG HDL
      </Caption>
    </g>
  );
}

/* ------------------------------ TOMATO ----------------------------- */

function Tomato() {
  const steps = [
    { l: "IMAGE", s: "16,000+" },
    { l: "PREPROCESS", s: "OPENCV" },
    { l: "MODEL", s: "PYTORCH" },
    { l: "CLASS", s: "GRAD-CAM" },
  ];
  const w = 112;
  const gap = 40;
  const x0 = 46;
  const y = 108;

  return (
    <g className="text-bone">
      <Caption x={46} y={58}>
        TRANSFER-LEARNING PIPELINE
      </Caption>

      {steps.map((s, i) => (
        <g key={s.l}>
          <Box
            x={x0 + i * (w + gap)}
            y={y}
            w={w}
            h={52}
            label={s.l}
            sub={s.s}
            accent={i === 2}
          />
          {i < steps.length - 1 && (
            <Flow x1={x0 + i * (w + gap) + w} x2={x0 + (i + 1) * (w + gap)} y={y + 26} />
          )}
        </g>
      ))}

      <Pulse d={`M${x0} ${y + 26} H${x0 + 3 * (w + gap) + w}`} dur={5} />

      {/* Model bench */}
      {["RESNET50", "DENSENET121", "EFFICIENTNETB0", "ViT"].map((m, i) => (
        <g key={m}>
          <circle
            cx={300}
            cy={200 + i * 18}
            r="2"
            fill="var(--color-accent)"
            fillOpacity="0.55"
          />
          <text
            x={312}
            y={203 + i * 18}
            className="dgm-note fill-dim font-mono"
            fontSize="8.5"
            letterSpacing="1.2"
          >
            {m}
          </text>
        </g>
      ))}
      <path
        d="M302 160 V196"
        stroke="var(--color-accent)"
        strokeOpacity="0.25"
        strokeDasharray="3 4"
      />
    </g>
  );
}

/* ------------------------------ WEATHER ---------------------------- */

function Weather() {
  const steps = [
    { l: "ECMWF", s: "GRIB" },
    { l: "PIPELINE", s: "NUMPY" },
    { l: "API", s: "FASTAPI" },
    { l: "MAP", s: "REACT" },
  ];
  const w = 104;
  const gap = 40;
  const x0 = 44;
  const y = 92;
  // Deterministic rain cells on the model grid.
  const cells = [1, 2, 4, 3, 1, 0, 2, 4, 5, 4, 2, 1, 1, 3, 4, 2, 1, 0];

  return (
    <g className="text-bone">
      <Caption x={44} y={52}>
        FORECAST MODEL → READABLE MAP
      </Caption>

      {steps.map((s, i) => (
        <g key={s.l}>
          <Box
            x={x0 + i * (w + gap)}
            y={y}
            w={w}
            h={50}
            label={s.l}
            sub={s.s}
            accent={i === 3}
          />
          {i < steps.length - 1 && (
            <Flow x1={x0 + i * (w + gap) + w} x2={x0 + (i + 1) * (w + gap)} y={y + 25} />
          )}
        </g>
      ))}

      <Pulse d={`M${x0} ${y + 25} H${x0 + 3 * (w + gap) + w}`} dur={4.6} />

      {/* Model grid under the map stage */}
      <path
        d={`M528 ${y + 50} V176`}
        stroke="var(--color-accent)"
        strokeOpacity="0.25"
        strokeDasharray="3 4"
      />
      {cells.map((c, i) => (
        <rect
          key={i}
          x={476 + (i % 6) * 17.5}
          y={180 + Math.floor(i / 6) * 17.5}
          width="15.5"
          height="15.5"
          rx="1.5"
          fill="var(--color-accent)"
          fillOpacity={0.05 + c * 0.12}
        />
      ))}

      <Caption x={44} y={198}>
        RAIN · TEMPERATURE · CLOUD · WIND
      </Caption>
      <Caption x={44} y={218}>
        0.25° GRID · UP TO 144 H
      </Caption>
    </g>
  );
}

/* ---------------------------- CAUSALTWIN --------------------------- */

function Causal() {
  return (
    <g className="text-bone">
      <Caption x={44} y={48}>
        CAUSE, NOT CORRELATION
      </Caption>

      <Box x={44} y={106} w={120} h={48} label="PUMP SPEED" sub="LEVER" accent />
      <Box x={232} y={106} w={132} h={48} label="TEMPERATURE" sub="STATE" />
      <Box x={476} y={106} w={120} h={48} label="FAILURE" sub="RISK" />
      <Box x={232} y={202} w={132} h={44} label="VIBRATION" sub="DECOY" />

      <Flow x1={164} x2={232} y={130} />
      <Flow x1={364} x2={476} y={130} />
      <Pulse d="M164 130 H476" dur={4.2} />

      {/* Caused by the same state, but causes nothing */}
      <path d="M298 154 V200" stroke="currentColor" strokeOpacity="0.2" />
      <path
        d="M294.5 194 L298 200 L301.5 194"
        stroke="currentColor"
        strokeOpacity="0.32"
        strokeWidth="1.2"
      />
      <path
        d="M364 224 H536 V154"
        stroke="currentColor"
        strokeOpacity="0.16"
        strokeDasharray="3 5"
      />
      <Caption x={384} y={242}>
        CORRELATED ONLY
      </Caption>
      <Caption x={44} y={90}>
        DO(X)
      </Caption>
    </g>
  );
}

/* ---------------------------- SEVASTREAM --------------------------- */

function Seva() {
  const steps = ["CLIENT", "API", "SYSTEM", "REAL-TIME"];
  const w = 104;
  const gap = 40;
  const x0 = 44;
  const y = 106;

  return (
    <g className="text-bone">
      <Caption x={44} y={56}>
        FULL-STACK REQUEST PATH
      </Caption>

      {steps.map((s, i) => (
        <g key={s}>
          <Box
            x={x0 + i * (w + gap)}
            y={y}
            w={w}
            h={48}
            label={s}
            accent={i === 3}
          />
          {i < steps.length - 1 && (
            <Flow x1={x0 + i * (w + gap) + w} x2={x0 + (i + 1) * (w + gap)} y={y + 24} />
          )}
        </g>
      ))}

      <Pulse d={`M${x0} ${y + 24} H${x0 + 3 * (w + gap) + w}`} dur={4.4} />

      {/* WebSocket return loop */}
      <path
        d={`M${x0 + 3 * (w + gap) + w / 2} ${y + 48} V206 H${x0 + w / 2} V${y + 48}`}
        stroke="var(--color-accent)"
        strokeOpacity="0.28"
        strokeDasharray="3 5"
      />
      <Pulse
        d={`M${x0 + 3 * (w + gap) + w / 2} ${y + 48} V206 H${x0 + w / 2} V${y + 48}`}
        dur={6}
        delay={1.2}
      />
      <text
        x="320"
        y="222"
        textAnchor="middle"
        className="dgm-note fill-dim font-mono"
        fontSize="8.5"
        letterSpacing="1.6"
      >
        WEBSOCKET · LIVE METRICS
      </text>
    </g>
  );
}

/* ---------------------------- AI INTERVIEW ------------------------- */

function Voice() {
  const steps = ["VOICE", "SPEECH", "LLM", "FEEDBACK"];
  const w = 104;
  const gap = 40;
  const x0 = 44;
  const y = 100;

  const bars = [10, 22, 34, 18, 40, 26, 14, 30, 20, 36, 12, 24];

  return (
    <g className="text-bone">
      <Caption x={44} y={52}>
        SPOKEN ANSWER → STRUCTURED ASSESSMENT
      </Caption>

      {steps.map((s, i) => (
        <g key={s}>
          <Box
            x={x0 + i * (w + gap)}
            y={y}
            w={w}
            h={46}
            label={s}
            accent={i === 2}
          />
          {i < steps.length - 1 && (
            <Flow x1={x0 + i * (w + gap) + w} x2={x0 + (i + 1) * (w + gap)} y={y + 23} />
          )}
        </g>
      ))}

      <Pulse d={`M${x0} ${y + 23} H${x0 + 3 * (w + gap) + w}`} dur={4.2} />

      {/* Waveform under the voice stage */}
      {bars.map((h, i) => (
        <rect
          key={i}
          x={x0 + 6 + i * 8}
          y={196 - h / 2}
          width="3"
          height={h}
          rx="1.5"
          fill="currentColor"
          fillOpacity={0.16 + (i % 3) * 0.09}
        />
      ))}

      {/* Score dimensions */}
      {["CONFIDENCE", "CLARITY", "PACE", "TONE", "ENERGY"].map((d, i) => (
        <text
          key={d}
          x={372}
          y={186 + i * 15}
          className="dgm-note fill-dim font-mono"
          fontSize="8.5"
          letterSpacing="1.3"
        >
          {d}
        </text>
      ))}
      <path
        d="M498 100 V182"
        stroke="var(--color-accent)"
        strokeOpacity="0.22"
        strokeDasharray="3 4"
      />
    </g>
  );
}

/* ------------------------------- FSM ------------------------------- */

function Fsm() {
  const states = [
    { l: "IDLE", x: 96 },
    { l: "SELECT", x: 256 },
    { l: "PAY", x: 416 },
    { l: "DISPENSE", x: 560 },
  ];
  const y = 130;

  return (
    <g className="text-bone">
      <Caption x={40} y={56}>
        FINITE STATE MACHINE · TRANSACTION CONTROL
      </Caption>

      {states.map((s, i) => (
        <g key={s.l}>
          <circle
            cx={s.x}
            cy={y}
            r="38"
            fill={i === 3 ? "var(--color-accent)" : "currentColor"}
            fillOpacity={i === 3 ? 0.08 : 0.022}
            stroke={i === 3 ? "var(--color-accent)" : "currentColor"}
            strokeOpacity={i === 3 ? 0.42 : 0.16}
          />
          <text
            x={s.x}
            y={y + 3.5}
            textAnchor="middle"
            className={i === 3 ? "fill-accent font-mono" : "fill-bone font-mono"}
            fontSize="9.5"
            letterSpacing="1.2"
            opacity={i === 3 ? 1 : 0.8}
          >
            {s.l}
          </text>
          {i < states.length - 1 && (
            <Flow x1={s.x + 38} x2={states[i + 1].x - 38} y={y} />
          )}
        </g>
      ))}

      <Pulse d="M134 130 H218 M294 130 H378 M454 130 H522" dur={4.6} />

      {/* Reset arc back to IDLE */}
      <path
        d="M560 168 C 560 224, 96 224, 96 168"
        stroke="currentColor"
        strokeOpacity="0.18"
        strokeDasharray="3 5"
      />
      <text
        x="328"
        y="238"
        textAnchor="middle"
        className="dgm-note fill-dim font-mono"
        fontSize="8.5"
        letterSpacing="1.6"
      >
        RESET
      </text>

      <Caption x={40} y={90}>
        CLK ÷ N · DEBOUNCED INPUTS
      </Caption>
    </g>
  );
}

/* -------------------------- MODULATION ----------------------------- */

function Modulation() {
  // A deterministic QPSK-like constellation.
  const pts = [
    [-1, 1],
    [1, 1],
    [-1, -1],
    [1, -1],
  ];
  const cx = 108;
  const cy = 148;
  const k = 30;

  const steps = ["FEATURES", "MODEL", "CLASS"];
  const w = 104;
  const gap = 36;
  const x0 = 232;

  return (
    <g className="text-bone">
      <Caption x={40} y={56}>
        NOISY BASEBAND SIGNAL → MODULATION CLASS
      </Caption>

      {/* Constellation */}
      <line x1={cx - 56} y1={cy} x2={cx + 56} y2={cy} stroke="currentColor" strokeOpacity="0.14" />
      <line x1={cx} y1={cy - 56} x2={cx} y2={cy + 56} stroke="currentColor" strokeOpacity="0.14" />
      {pts.map(([a, b], i) => (
        <g key={i}>
          <circle cx={cx + a * k} cy={cy - b * k} r="9" fill="var(--color-accent)" fillOpacity="0.09" />
          <circle cx={cx + a * k} cy={cy - b * k} r="2.8" fill="var(--color-accent)" fillOpacity="0.8" />
        </g>
      ))}
      <text x={cx} y={cy + 78} textAnchor="middle" className="dgm-note fill-dim font-mono" fontSize="8.5" letterSpacing="1.4">
        I / Q
      </text>

      <Flow x1={cx + 62} x2={x0} y={cy} />

      {steps.map((s, i) => (
        <g key={s}>
          <Box x={x0 + i * (w + gap)} y={cy - 23} w={w} h={46} label={s} accent={i === 2} />
          {i < steps.length - 1 && (
            <Flow x1={x0 + i * (w + gap) + w} x2={x0 + (i + 1) * (w + gap)} y={cy} />
          )}
        </g>
      ))}

      <Pulse d={`M${cx + 62} ${cy} H${x0 + 2 * (w + gap) + w}`} dur={4.8} />

      <text x={40} y={244} className="dgm-note fill-dim font-mono" fontSize="8.5" letterSpacing="1.4">
        BPSK · QPSK · 8PSK · 16QAM · 64QAM · 4ASK · FSK
      </text>
    </g>
  );
}

const MAP: Record<DiagramKey, () => React.ReactElement> = {
  riscv: RiscV,
  aes: Aes,
  tomato: Tomato,
  weather: Weather,
  causal: Causal,
  seva: Seva,
  voice: Voice,
  fsm: Fsm,
  modulation: Modulation,
};
