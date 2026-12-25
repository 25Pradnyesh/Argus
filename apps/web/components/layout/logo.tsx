import Link from "next/link";

// Argus, who never closed all his eyes: one eye whose iris is split between the five analysts.
const IRIS = [
  ["#F0B429", "M16 11.4A4.6 4.6 0 0 1 20.2 14.13"],
  ["#2563EB", "M20.37 14.58A4.6 4.6 0 0 1 19.08 19.42"],
  ["#16A34A", "M18.7 19.72A4.6 4.6 0 0 1 13.7 19.98"],
  ["#7C3AED", "M13.3 19.72A4.6 4.6 0 0 1 11.5 15.04"],
  ["#DC2626", "M11.63 14.58A4.6 4.6 0 0 1 15.52 11.43"],
];

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5 transition-opacity hover:opacity-80" aria-label="Argus home">
      <svg viewBox="0 0 32 32" className="size-7" aria-hidden>
        <rect width="32" height="32" rx="9" fill="#141414" />
        <path d="M2.5 16Q16 2.5 29.5 16Q16 29.5 2.5 16Z" fill="none" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
        {IRIS.map(([color, d]) => (
          <path key={color} d={d} fill="none" stroke={color} strokeWidth="3" />
        ))}
        <circle cx="16" cy="16" r="1.6" fill="#fff" />
      </svg>
      <span className="text-base font-bold lowercase tracking-tight">Argus</span>
    </Link>
  );
}
