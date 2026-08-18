import { Reveal } from "./Reveal";

/**
 * The recurring section marker: a mono label, an index, and a hairline
 * that runs to the edge of the shell. Used at the head of every section
 * so the page reads as one continuous document.
 */
export function SectionLabel({
  label,
  index,
  className = "",
}: {
  label: string;
  index?: string;
  className?: string;
}) {
  return (
    <Reveal className={`flex items-center gap-4 ${className}`} y={10}>
      <span className="t-label text-accent">{label}</span>
      {index && (
        <>
          <span className="t-label text-dim">/</span>
          <span className="t-label">{index}</span>
        </>
      )}
      <span className="h-px flex-1 bg-line" aria-hidden />
    </Reveal>
  );
}
