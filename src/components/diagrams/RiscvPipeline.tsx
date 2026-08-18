"use client";

import { useState } from "react";

const STAGES = [
  {
    id: "IF",
    name: "Instruction Fetch",
    body: "The program counter addresses instruction memory and the next instruction is read out. PC + 4 is computed in parallel so the following fetch can start immediately.",
    modules: ["PC.v", "rom.v"],
  },
  {
    id: "ID",
    name: "Instruction Decode",
    body: "The instruction is split into its fields. Source registers are read from the register file and immediates are widened by the extension unit.",
    modules: ["regfile.v", "EXT.v", "defination.v"],
  },
  {
    id: "EX",
    name: "Execute",
    body: "The ALU performs the arithmetic or logical operation selected by execute-stage control. Branch targets and addresses are resolved here.",
    modules: ["ALU.v", "Control_E.v", "mux4.v"],
  },
  {
    id: "MEM",
    name: "Memory Access",
    body: "Load and store instructions reach data memory. Everything else passes straight through, carrying its result forward.",
    modules: ["ram.v"],
  },
  {
    id: "WB",
    name: "Write Back",
    body: "The result — from the ALU or from memory — is multiplexed back into the destination register, completing the instruction.",
    modules: ["regfile.v", "RegP.v"],
  },
];

/**
 * Interactive datapath. Hover or focus a stage to read what happens in it
 * and which RTL modules implement it. Works entirely by click on touch.
 */
export function RiscvPipeline() {
  const [active, setActive] = useState(0);
  const stage = STAGES[active];

  return (
    <div>
      <p className="t-label">Interactive datapath</p>

      <div className="mt-6 rounded-lg border border-line bg-ink-2/60 p-5 sm:p-7">
        {/* Stages */}
        <ol className="flex flex-col gap-2 sm:flex-row sm:items-stretch sm:gap-0">
          {STAGES.map((s, i) => {
            const on = i === active;
            return (
              <li key={s.id} className="flex flex-1 items-center">
                <button
                  type="button"
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  aria-pressed={on}
                  className={[
                    "flex w-full flex-col items-start gap-1 rounded-md border px-3 py-3.5 text-left",
                    "transition-[background-color,border-color,color] duration-300",
                    on
                      ? "border-accent/55 bg-accent/10 text-bone"
                      : "border-line bg-white/[0.015] text-mute hover:border-line-2 hover:text-bone",
                  ].join(" ")}
                >
                  <span
                    className={`font-mono text-[0.7rem] tracking-[0.16em] ${
                      on ? "text-accent" : "text-dim"
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-mono text-[0.8rem] tracking-[0.1em]">
                    {s.id}
                  </span>
                </button>

                {i < STAGES.length - 1 && (
                  <span
                    aria-hidden
                    className="mx-1.5 hidden h-px w-4 shrink-0 bg-line-2 sm:block"
                  />
                )}
              </li>
            );
          })}
        </ol>

        {/* Detail — fixed min height so hovering never shifts the page */}
        <div className="mt-7 grid min-h-[8.5rem] gap-6 border-t border-line pt-7 sm:grid-cols-[1fr_auto]">
          <div>
            <h4 className="t-h3">{stage.name}</h4>
            <p className="t-body mt-3 max-w-[58ch]">{stage.body}</p>
          </div>
          <div className="sm:text-right">
            <p className="t-label">RTL modules</p>
            <ul className="mt-3 space-y-1.5">
              {stage.modules.map((m) => (
                <li key={m} className="font-mono text-[0.72rem] text-mute">
                  {m}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
