import Link from "next/link";

// Argus, who never closed all his eyes: one eye whose iris is split between the five analysts.
const IRIS = ["#F0B429", "#2563EB", "#16A34A", "#7C3AED", "#DC2626"];

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5 transition-opacity hover:opacity-80" aria-label="Argus home">
      <svg viewBox="0 0 32 32" className="size-9" aria-hidden>
        <rect width="32" height="32" rx="9" fill="#141414" />
        <path d="M2.5 16Q16 2.5 29.5 16Q16 29.5 2.5 16Z" fill="none" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
        {IRIS.map((color, i) => (
          <circle key={color} cx="16" cy="16" r="4.6" fill="none" stroke={color} strokeWidth="3" pathLength={100} strokeDasharray="18.5 81.5" strokeDashoffset={25 - i * 20} />
        ))}
        <circle cx="16" cy="16" r="1.6" fill="#fff" />
      </svg>
      <span className="text-xl font-bold lowercase tracking-tight">Argus</span>
    </Link>
  );
}
