import { ImageResponse } from "next/og";

export const alt = "Argus — an auditable AI investment committee";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const agents = ["Value", "Momentum", "Macro", "On-chain", "Risk"];
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#F6F5F2", color: "#141414", padding: 72, fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, color: "#141414", fontSize: 28, letterSpacing: 8 }}>
          <svg width="56" height="56" viewBox="0 0 32 32">
            <rect width="32" height="32" rx="9" fill="#141414" />
            <circle cx="16" cy="16" r="4.4" fill="none" stroke="#fff" strokeWidth="2.4" />
            <circle cx="16" cy="6.5" r="2.3" fill="#F0B429" />
            <circle cx="25" cy="13.1" r="2.3" fill="#2563EB" />
            <circle cx="21.6" cy="23.7" r="2.3" fill="#16A34A" />
            <circle cx="10.4" cy="23.7" r="2.3" fill="#7C3AED" />
            <circle cx="7" cy="13.1" r="2.3" fill="#DC2626" />
          </svg>
          ARGUS
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 60, fontWeight: 700, letterSpacing: -1, lineHeight: 1.05 }}>An AI investment committee you can audit.</div>
          <div style={{ fontSize: 30, color: "#63625C" }}>Five independent analysts · weighted consensus · sealed on-chain</div>
        </div>
        <div style={{ display: "flex", gap: 14 }}>
          {agents.map((a) => (
            <div key={a} style={{ display: "flex", border: "1px solid #E7E5E0", background: "#FFFFFF", padding: "10px 18px", fontSize: 22, color: "#141414", borderRadius: 999 }}>
              {a}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
