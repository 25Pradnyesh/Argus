import type { ReactNode } from "react";
import Link from "next/link";

// Isometric illustration of the committee. Literal colours on purpose: it is a picture,
// and looks the same in both themes.

const SCALE = 46;
const COS = 0.866;
type P = [number, number, number];

/** Room units (x, y on the floor, z up) to SVG pixels in a 1000x640 viewBox. */
export function iso([x, y, z]: P): [number, number] {
  return [500 + (x - y) * COS * SCALE, 160 + (x + y) * 0.5 * SCALE - z * SCALE];
}

const pts = (list: P[]) => list.map((p) => iso(p).join(",")).join(" ");
const shade = (c: string, pct: number) => `color-mix(in srgb, ${c}, #000 ${pct}%)`;

function Box({ at, size, color }: { at: P; size: P; color: string }) {
  const [x, y, z] = at;
  const [w, d, h] = size;
  const t = z + h;
  return (
    <g>
      <polygon points={pts([[x, y + d, z], [x + w, y + d, z], [x + w, y + d, t], [x, y + d, t]])} style={{ fill: shade(color, 6) }} />
      <polygon points={pts([[x + w, y, z], [x + w, y + d, z], [x + w, y + d, t], [x + w, y, t]])} style={{ fill: shade(color, 13) }} />
      <polygon points={pts([[x, y, t], [x + w, y, t], [x + w, y + d, t], [x, y + d, t]])} style={{ fill: color }} />
    </g>
  );
}

/** A flat panel on the left (x=0) or right (y=0) wall, from position `a` to `a + w`. */
function Panel({ wall, a, z, w, h, color }: { wall: "left" | "right"; a: number; z: number; w: number; h: number; color: string }) {
  const at = (s: number, up: number): P => (wall === "left" ? [0.03, s, up] : [s, 0.03, up]);
  return <polygon points={pts([at(a, z), at(a + w, z), at(a + w, z + h), at(a, z + h)])} fill={color} />;
}

function Blob({ x, y, color, delay = 0 }: { x: number; y: number; color: string; delay?: number }) {
  const [px, py] = iso([x, y, 0]);
  return (
    <g>
      <ellipse cx={px} cy={py} rx="30" ry="13" fill="#000" opacity="0.1" />
      <g className="iso-blob" style={{ animationDelay: `${-delay}s` }}>
        <path d={`M${px - 27} ${py - 4}c0-34 8-60 27-60s27 26 27 60c0 8-54 8-54 0Z`} fill={color} />
        <circle cx={px} cy={py - 68} r="21" fill={color} />
        <ellipse cx={px - 8} cy={py - 76} rx="8" ry="5" fill="#fff" opacity="0.28" />
        <circle cx={px - 7} cy={py - 66} r="2.6" fill="#141414" />
        <circle cx={px + 7} cy={py - 66} r="2.6" fill="#141414" />
      </g>
    </g>
  );
}

function Plant({ x, y }: { x: number; y: number }) {
  const [px, py] = iso([x, y, 0.8]);
  return (
    <g>
      <Box at={[x - 0.35, y - 0.35, 0]} size={[0.7, 0.7, 0.8]} color="#FFFFFF" />
      {[-38, -12, 14, 40].map((r) => (
        <ellipse key={r} cx={px} cy={py - 30} rx="10" ry="32" fill="#4C7A4A" transform={`rotate(${r} ${px} ${py})`} />
      ))}
    </g>
  );
}

function Shell({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 1000 640" className="h-auto w-full" aria-hidden>
      {/* slab */}
      <Box at={[0, 0, -0.45]} size={[10, 10, 0.45]} color="#F4F2ED" />
      {/* walls */}
      <Box at={[-0.3, 0, 0]} size={[0.3, 10, 3.1]} color="#EDEAE3" />
      <Box at={[-0.3, -0.3, 0]} size={[10.3, 0.3, 3.1]} color="#F1EEE8" />
      {children}
    </svg>
  );
}

function Office() {
  return (
    <Shell>
      {/* whiteboard with a flow chart */}
      <Panel wall="left" a={5.4} z={0.8} w={3.6} h={1.8} color="#FFFFFF" />
      {[[5.8, 2], [6.9, 2], [8, 2], [6.3, 1.3], [7.5, 1.3]].map(([a, z]) => (
        <Panel key={`${a}-${z}`} wall="left" a={a!} z={z!} w={0.6} h={0.35} color="#C9CBD0" />
      ))}
      {/* pinboards */}
      <Panel wall="right" a={2.8} z={0.9} w={3} h={1.8} color="#FFFFFF" />
      {["#2563EB", "#F0B429", "#7C3AED", "#16A34A", "#EA580C", "#DC2626", "#64748B", "#0EA5E9"].map((c, i) => (
        <Panel key={c} wall="right" a={3 + (i % 4) * 0.68} z={i < 4 ? 1.9 : 1.2} w={0.54} h={0.5} color={c} />
      ))}
      <Panel wall="right" a={7.6} z={0.8} w={2} h={1.9} color="#FFFFFF" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <Panel key={i} wall="right" a={7.8 + (i % 3) * 0.6} z={i < 3 ? 2 : 1.3} w={0.45} h={0.45} color={["#F6D77A", "#AFC8F5", "#C9B8F0"][i % 3]!} />
      ))}
      {/* vault */}
      <Box at={[0.2, 0.9, 0]} size={[1.4, 1.6, 2]} color="#B9BCC2" />
      <circle cx={iso([1.6, 1.7, 1.1])[0]} cy={iso([1.6, 1.7, 1.1])[1]} r="17" fill="none" stroke="#63666D" strokeWidth="5" />
      {/* bookshelf */}
      <Box at={[6.2, 0.15, 0]} size={[1.2, 0.6, 2.4]} color="#3B3A37" />
      {[0.5, 1.2, 1.9].map((z) => (
        <Box key={z} at={[6.35, 0.6, z]} size={[0.9, 0.18, 0.4]} color="#D8D3C8" />
      ))}
      <Blob x={2.6} y={2.4} color="#F1E9D8" delay={0.4} />
      <Blob x={4.6} y={1.6} color="#C8674A" delay={1.1} />
      <Blob x={7.5} y={1.7} color="#B9CC8E" delay={1.8} />
      <Blob x={8.8} y={3.6} color="#4A45C4" delay={0.9} />
      <Blob x={1.9} y={7} color="#EE9E55" delay={2.2} />
      <Plant x={0.8} y={9.2} />
      {/* rug, desk, screens */}
      <polygon points={pts([[2.6, 4.2, 0.01], [6.8, 4.2, 0.01], [6.8, 8.2, 0.01], [2.6, 8.2, 0.01]])} fill="#D9D4C9" />
      <Blob x={4.3} y={5.2} color="#2563EB" delay={0.2} />
      <Box at={[3.2, 5.7, 0]} size={[3.2, 1.4, 1]} color="#9A6B47" />
      <Box at={[3.6, 6, 1]} size={[1.1, 0.12, 0.85]} color="#2B2B2E" />
      <Box at={[4.9, 6, 1]} size={[1.1, 0.12, 0.85]} color="#2B2B2E" />
      {/* security gate */}
      <Box at={[7.6, 6, 0]} size={[0.45, 0.45, 1.7]} color="#C3C5CA" />
      <Box at={[7.6, 8.2, 0]} size={[0.45, 0.45, 1.7]} color="#C3C5CA" />
      <polygon points={pts([[7.8, 6.45, 0.2], [7.8, 8.2, 0.2], [7.8, 8.2, 1.4], [7.8, 6.45, 1.4]])} fill="#9DC4E8" opacity="0.35" />
      <Blob x={9} y={8} color="#A8323F" delay={1.4} />
    </Shell>
  );
}

function Table() {
  const [cx, cy] = iso([5, 5, 1]);
  return (
    <Shell>
      <Panel wall="left" a={2} z={1.4} w={3} h={0.9} color="#DDD8CE" />
      <Panel wall="right" a={4} z={1.4} w={3.4} h={0.9} color="#DDD8CE" />
      <Box at={[0.15, 5.6, 0]} size={[0.8, 2.6, 1.1]} color="#8B5E3C" />
      <Plant x={0.9} y={9} />
      <ellipse cx={cx} cy={cy + 46} rx="190" ry="100" fill="#D9D4C9" />
      <Blob x={3} y={3} color="#2563EB" delay={0.2} />
      <Blob x={2.6} y={6} color="#EE9E55" delay={1} />
      <Blob x={6} y={2.6} color="#C8674A" delay={1.7} />
      <ellipse cx={cx} cy={cy + 16} rx="128" ry="68" fill="#6E472C" />
      <ellipse cx={cx} cy={cy} rx="128" ry="68" fill="#9A6B47" />
      <path d={`M${cx} ${cy - 42}l26 36-26 16-26-16Z`} fill="#FDF6DF" />
      <path d={`M${cx} ${cy - 42}l26 36-26 16Z`} fill="#F3DFA0" />
      <Blob x={5.6} y={7.8} color="#A8323F" delay={0.6} />
      <Blob x={7.8} y={5.6} color="#B9CC8E" delay={1.3} />
    </Shell>
  );
}

const HOTSPOTS: { href: string; title: string; sub: string; dot: string; at: P }[] = [
  { href: "/syndicate", title: "Desk 01", sub: "Consensus workbench", dot: "bg-dot-blue", at: [3.4, 7.8, 0.2] },
  { href: "/methodology#verify", title: "Security gate", sub: "Verify independently", dot: "bg-dot-red", at: [7.9, 7.2, 2.1] },
  { href: "/methodology", title: "Prompt library", sub: "Methodology", dot: "bg-dot-blue", at: [6.8, 0.6, 2.9] },
  { href: "/decisions", title: "Decisions wall", sub: "Sealed records", dot: "bg-dot-orange", at: [9.4, 0.3, 2.3] },
  { href: "/leaderboard", title: "Track record", sub: "Agent leaderboard", dot: "bg-dot-purple", at: [4.2, 0.1, 3.3] },
  { href: "/methodology#verify", title: "Vault", sub: "SHA-256 & seal", dot: "bg-dot-green", at: [0.9, 1.7, 3] },
];

/** The committee's office, each station linking to the page it stands for. */
export function OfficeScene() {
  return (
    <div className="relative">
      <Office />
      <div className="hidden md:block">
        {HOTSPOTS.map((h) => {
          const [x, y] = iso(h.at);
          return (
            <Link
              key={h.title}
              href={h.href}
              className="absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 whitespace-nowrap rounded-xl border border-border bg-surface px-3 py-1.5 transition-transform hover:scale-105"
              style={{ left: `${x / 10}%`, top: `${y / 6.4}%` }}
            >
              <span className={`size-2 rounded-full ${h.dot}`} />
              <span className="leading-tight">
                <span className="block text-xs font-semibold">{h.title}</span>
                <span className="block text-[10px] text-muted-foreground">{h.sub}</span>
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

/** The round table for the workbench; analysts bob faster while a run is in progress. */
export function TableScene({ busy = false }: { busy?: boolean }) {
  return (
    <div className={busy ? "iso-busy" : undefined}>
      <Table />
    </div>
  );
}
