const ITEMS = [
  "RTL Design",
  "VLSI",
  "RISC-V",
  "AI / ML",
  "Computer Vision",
  "Software",
  "Digital Systems",
];

/**
 * A quiet separator, not a banner. Pure CSS marquee, duplicated once for
 * a seamless loop and hidden from the accessibility tree's duplicate half.
 */
export function IdentityStrip() {
  return (
    <div className="hairline-t hairline-b overflow-hidden bg-ink-2/40 py-5">
      <div className="mask-fade-x flex select-none">
        <div className="flex shrink-0 animate-[marquee-x_54s_linear_infinite] items-center motion-reduce:animate-none">
          <Row />
          <Row aria-hidden />
        </div>
      </div>
    </div>
  );
}

function Row(props: { "aria-hidden"?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center" {...props}>
      {ITEMS.map((item) => (
        <li key={item} className="flex items-center">
          <span className="whitespace-nowrap px-7 font-mono text-[0.7rem] uppercase tracking-[0.24em] text-dim">
            {item}
          </span>
          <span aria-hidden className="size-[3px] rounded-full bg-line-3" />
        </li>
      ))}
    </ul>
  );
}
