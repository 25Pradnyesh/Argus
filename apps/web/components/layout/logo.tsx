import Link from "next/link";

// Argus of the hundred eyes: one iris, watched over by the five analysts.
const DOTS = [
  { cx: 16, cy: 6.5, className: "fill-dot-yellow" },
  { cx: 25, cy: 13.1, className: "fill-dot-blue" },
  { cx: 21.6, cy: 23.7, className: "fill-dot-green" },
  { cx: 10.4, cy: 23.7, className: "fill-dot-purple" },
  { cx: 7, cy: 13.1, className: "fill-dot-red" },
];

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5 transition-opacity hover:opacity-80" aria-label="Argus home">
      <svg viewBox="0 0 32 32" className="size-9" aria-hidden>
        <rect width="32" height="32" rx="9" fill="#141414" />
        <circle cx="16" cy="16" r="4.4" fill="none" stroke="#fff" strokeWidth="2.4" />
        {DOTS.map((d) => (
          <circle key={d.className} cx={d.cx} cy={d.cy} r="2.3" className={d.className} />
        ))}
      </svg>
      <span className="leading-tight">
        <span className="block text-sm font-bold uppercase tracking-[0.34em]">Argus</span>
        <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">AI committee</span>
      </span>
    </Link>
  );
}
