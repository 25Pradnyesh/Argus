import Image from "next/image";
import Link from "next/link";
import hero from "@/public/scenes/hero.webp";
import vault from "@/public/scenes/vault.webp";
import roundtable from "@/public/scenes/roundtable.webp";

// The 3D renders from the shared Gemini design. Their paper is off-white, so the
// frame stays light in both themes and matches the render's background.
const FRAME = "relative overflow-hidden rounded-3xl bg-[#F4F3EF] text-[#141414]";

// Label positions are percentages of the 16:9 render, taken from the Gemini design.
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141414]";

const PIN = "flex size-5 shrink-0 items-center justify-center rounded-full bg-[#141414] text-[11px] font-bold text-white";

const HOTSPOTS = [
  { href: "/methodology", title: "Whiteboard", sub: "Snapshot & inputs", dot: "bg-dot-yellow", left: 9, top: 30 },
  { href: "/methodology#verify", title: "Vault", sub: "SHA-256 & seal", dot: "bg-dot-green", left: 31, top: 18 },
  { href: "/leaderboard", title: "Track record", sub: "Agent leaderboard", dot: "bg-dot-purple", left: 53, top: 12 },
  { href: "/methodology", title: "Prompt library", sub: "Methodology & code", dot: "bg-dot-blue", left: 66, top: 25 },
  { href: "/decisions", title: "Decisions wall", sub: "Sealed records", dot: "bg-dot-orange", left: 79, top: 34 },
  { href: "/syndicate", title: "Desk 01", sub: "Consensus workbench", dot: "bg-dot-blue", left: 28, top: 68 },
  { href: "/methodology#verify", title: "Security gate", sub: "Verify independently", dot: "bg-dot-red", left: 69, top: 65 },
];

/** The committee's office, each station linking to the page it stands for. */
export function OfficeScene() {
  return (
    <div className={FRAME}>
      <div className="relative">
        <Image src={hero} alt="The Argus committee at work in their office" priority placeholder="blur" sizes="(min-width: 1280px) 1232px, 100vw" className="h-auto w-full" />
        {HOTSPOTS.map((h, i) => (
          <span key={h.title} aria-hidden="true" className={`${PIN} absolute lg:hidden`} style={{ left: `${h.left + 5}%`, top: `${h.top + 5}%` }}>
            {i + 1}
          </span>
        ))}
      </div>
      <nav aria-label="Office stations" className="hidden lg:block">
        {HOTSPOTS.map((h) => (
          <Link
            key={h.title}
            href={h.href}
            className={`${FOCUS} absolute flex items-center gap-2.5 whitespace-nowrap rounded-2xl border border-white bg-white/90 px-3.5 py-2 shadow-[0_8px_24px_-6px_rgb(20_20_20/0.12)] backdrop-blur-md transition-transform duration-200 hover:-translate-y-0.5 focus-visible:-translate-y-0.5`}
            style={{ left: `${h.left}%`, top: `${h.top}%` }}
          >
            <span className={`size-2.5 rounded-full ${h.dot}`} />
            <span className="leading-tight">
              <span className="block text-xs font-semibold">{h.title}</span>
              <span className="block text-[11px] text-[#63625C]">{h.sub}</span>
            </span>
          </Link>
        ))}
      </nav>
      {/* Too small for floating labels: the same stations as a list under the picture. */}
      <nav aria-label="Office stations" className="flex flex-wrap gap-2 p-3 lg:hidden">
        {HOTSPOTS.map((h, i) => (
          <Link key={h.title} href={h.href} className={`${FOCUS} flex min-h-11 items-center gap-2 rounded-full bg-white px-3.5 text-xs font-semibold`}>
            <span className={PIN}>{i + 1}</span>
            {h.title}
          </Link>
        ))}
      </nav>
    </div>
  );
}

/** The round table on the workbench, with the run state. */
export function TableScene({ busy = false }: { busy?: boolean }) {
  return (
    <div className={FRAME}>
      <Image src={roundtable} alt="Five analysts around the committee table" placeholder="blur" sizes="(min-width: 768px) 768px, 100vw" className="h-auto w-full" />
      <p role="status" className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-[11px] font-medium">
        <span className={`size-2 rounded-full ${busy ? "bg-dot-blue motion-safe:animate-pulse" : "bg-dot-green"}`} />
        {busy ? "Deliberating independently…" : "Committee ready"}
      </p>
    </div>
  );
}

/** The vault and security gate, beside the verification claims. */
export function VaultScene() {
  return (
    <div className={FRAME}>
      <Image src={vault} alt="The vault and security gate that seal each decision" placeholder="blur" sizes="(min-width: 1024px) 560px, 100vw" className="h-auto w-full" />
    </div>
  );
}
