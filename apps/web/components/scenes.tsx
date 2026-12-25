import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { Pause, Play } from "lucide-react";
import hero from "@/public/scenes/hero.webp";
import vault from "@/public/scenes/vault.webp";
import roundtable from "@/public/scenes/roundtable.webp";

// The 3D renders from the shared Gemini design. Their paper is off-white, so the
// frame stays light in both themes and matches the render's background.
const FRAME =
  "relative overflow-hidden rounded-xl bg-[#F4F3EF] text-[#141414] [color-scheme:light] dark:brightness-[0.86]";

// The frame stays light in both themes, so its links cannot use the theme ring.
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141414]";

const PIN = "flex size-5 shrink-0 items-center justify-center rounded-full bg-[#141414] text-xs font-bold text-white";

// Where each character stands in its render: centre and radius, in percent.
type Agent = { x: number; y: number; rx: number; ry: number };
const at = (x: number, y: number, rx = 4.5, ry = 10): Agent => ({ x, y, rx, ry });
const OFFICE = [at(25.3, 48.4), at(40, 42), at(42, 59), at(53, 38), at(68, 44, 3.5, 10), at(76, 53), at(60, 72)];
const TABLE = [at(50, 41), at(39, 49), at(61, 48), at(42.5, 61), at(57.5, 62)];
const VAULT = [at(29, 58, 6, 11), at(52.5, 64, 6, 11)];

// Cycle length (s), sideways drift (%), lean (deg), and breath strength.
const MOTION = [
  [7.2, -0.24, -0.36, 0.88],
  [8.6, 0.3, 0.44, 0.72],
  [6.7, -0.16, 0.28, 0.96],
  [7.9, 0.2, -0.32, 0.65],
  [9.1, -0.28, -0.42, 0.82],
  [7.5, 0.14, 0.34, 0.76],
  [8.3, 0.26, 0.38, 0.91],
] as const;

/**
 * A still render with its characters at work: each one is a soft-edged copy of
 * the picture that moves on its own.
 */
function WorkingScene({ src, agents, alt, sizes, priority, busy, zoom }: {
  src: StaticImageData; agents: Agent[]; alt: string; sizes: string; priority?: boolean; busy?: boolean; zoom?: boolean;
}) {
  return (
    <div className="agent-scene relative">
      <div className={zoom ? "scale-[1.12]" : undefined}>
      <Image src={src} alt={alt} priority={priority} placeholder="blur" quality={90} sizes={sizes} className="h-auto w-full" />
      {agents.map((a, i) => {
        const mask = `radial-gradient(ellipse ${a.rx}% ${a.ry}% at ${a.x}% ${a.y}%, #000 70%, transparent 100%)`;
        const [duration, drift, lean, strength] = MOTION[i % MOTION.length] ?? MOTION[0];
        const amplitude = busy ? 1 : 0.68;
        return (
          <div key={i} aria-hidden="true">
            <Image
              src={src}
              alt=""
              quality={90}
              sizes={sizes}
              className="agent-work absolute inset-0 h-full w-full"
              style={{
                maskImage: mask,
                WebkitMaskImage: mask,
                transformOrigin: `${a.x}% ${a.y + a.ry}%`,
                animationDelay: `${-i * 0.85}s`,
                "--agent-duration": `${duration * (busy ? 0.58 : 1)}s`,
                "--agent-drift": `${drift * amplitude}%`,
                "--agent-lean": `${lean * amplitude}deg`,
                "--agent-breath": strength * amplitude,
              } as React.CSSProperties}
            />
          </div>
        );
      })}
      </div>
      <label
        title="Pause or play motion"
        className="group absolute bottom-3 right-3 flex size-8 cursor-pointer items-center justify-center rounded-full bg-white/90 shadow-[0_2px_8px_rgb(20_20_20/0.12)] press hover:bg-white has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[#141414] motion-reduce:hidden"
      >
        <input type="checkbox" aria-label="Pause motion" className="sr-only" />
        <Pause aria-hidden="true" className="size-3.5 fill-current group-has-[:checked]:hidden" />
        <Play aria-hidden="true" className="hidden size-3.5 translate-x-px fill-current group-has-[:checked]:block" />
      </label>
    </div>
  );
}

const HOTSPOTS = [
  { href: "/methodology", title: "Whiteboard", sub: "Snapshot & inputs", dot: "bg-dot-yellow", left: 9, top: 30 },
  { href: "/methodology#verify", title: "Vault", sub: "SHA-256 & seal", dot: "bg-dot-green", left: 31, top: 18 },
  { href: "/leaderboard", title: "Track record", sub: "Agent leaderboard", dot: "bg-dot-purple", left: 53, top: 12 },
  { href: "/methodology", title: "Prompt library", sub: "Methodology & code", dot: "bg-dot-blue", left: 66, top: 25 },
  { href: "/decisions", title: "Decisions wall", sub: "Sealed records", dot: "bg-dot-orange", left: 78, top: 42 },
  { href: "/syndicate", title: "Desk 01", sub: "Consensus workbench", dot: "bg-dot-blue", left: 28, top: 68 },
  { href: "/methodology#verify", title: "Security gate", sub: "Verify independently", dot: "bg-dot-red", left: 69, top: 65 },
];

/** The committee's office, each station linking to the page it stands for. */
export function OfficeScene() {
  return (
    <div className={FRAME}>
      <div className="relative">
        <WorkingScene src={hero} agents={OFFICE} alt="The Argus committee at work in their office" priority sizes="(min-width: 1280px) 705px, (min-width: 1024px) calc((100vw - 72px) * 7 / 12), (min-width: 640px) calc(100vw - 48px), calc(100vw - 32px)" />
        {HOTSPOTS.map((h, i) => (
          <span key={h.title} aria-hidden="true" className={`${PIN} absolute xl:hidden`} style={{ left: `${h.left + 5}%`, top: `${h.top + 5}%` }}>
            {i + 1}
          </span>
        ))}
        <nav aria-label="Office stations" className="hidden xl:block">
          {HOTSPOTS.map((h) => (
            <Link
              key={h.title}
              href={h.href}
              className={`${FOCUS} absolute flex items-center gap-2 whitespace-nowrap rounded-xl border border-white bg-white/90 px-2.5 py-1.5 shadow-[0_8px_24px_-6px_rgb(20_20_20/0.12)] transition-shadow duration-150 hover:shadow-[0_8px_24px_-4px_rgb(20_20_20/0.28)]`}
              style={{ left: `${h.left}%`, top: `${h.top}%` }}
            >
              <span className={`size-2 rounded-full ${h.dot}`} />
              <span className="leading-tight">
                <span className="block text-xs font-semibold">{h.title}</span>
                <span className="block text-xs text-[#63625C]">{h.sub}</span>
              </span>
            </Link>
          ))}
        </nav>
      </div>
      {/* Too small for floating labels: the same stations as a list under the picture. */}
      <nav aria-label="Office stations" className="grid grid-cols-2 gap-2 p-3 sm:flex sm:flex-wrap xl:hidden">
        {HOTSPOTS.map((h, i) => (
          <Link key={h.title} href={h.href} title={h.sub} className={`${FOCUS} flex min-h-11 items-center gap-2 rounded-full bg-white px-3 text-xs font-semibold press last:odd:col-span-2 hover:bg-white/60`}>
            <span className={PIN}>{i + 1}</span>
            {h.title}
          </Link>
        ))}
      </nav>
    </div>
  );
}

/** The round table on the workbench, with the run state. */
export function TableScene({ busy = false, showStatus = true, zoom = false, sizes = "(min-width: 1280px) 470px, (min-width: 1024px) calc((100vw - 32px) * 5 / 12 - 50px), (min-width: 640px) calc(100vw - 82px), calc(100vw - 66px)" }: { busy?: boolean; showStatus?: boolean; zoom?: boolean; sizes?: string }) {
  return (
    <div className={FRAME}>
      <WorkingScene src={roundtable} agents={TABLE} busy={busy} zoom={zoom} alt="Five analysts around the committee table" sizes={sizes} />
      {showStatus && <p role="status" className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-medium">
        <span className={`size-2 rounded-full ${busy ? "bg-dot-blue motion-safe:animate-pulse" : "bg-dot-green"}`} />
        {busy ? "Deliberating independently…" : "Committee ready"}
      </p>}
    </div>
  );
}

/** The vault and security gate, beside the verification claims. */
export function VaultScene() {
  return (
    <div className={FRAME}>
      <WorkingScene src={vault} agents={VAULT} alt="The vault and security gate that seal each decision" sizes="(min-width: 1280px) 571px, (min-width: 1024px) calc((100vw - 138px) / 2), (min-width: 768px) calc(100vw - 106px), (min-width: 640px) calc(100vw - 90px), calc(100vw - 74px)" />
    </div>
  );
}
