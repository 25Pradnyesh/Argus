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
            <path d="M2.5 16Q16 2.5 29.5 16Q16 29.5 2.5 16Z" fill="none" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
            <circle cx="16" cy="16" r="4.6" fill="none" stroke="#F0B429" strokeWidth="3" pathLength="100" strokeDasharray="18.5 81.5" strokeDashoffset="25"/>
            <circle cx="16" cy="16" r="4.6" fill="none" stroke="#2563EB" strokeWidth="3" pathLength="100" strokeDasharray="18.5 81.5" strokeDashoffset="5"/>
            <circle cx="16" cy="16" r="4.6" fill="none" stroke="#16A34A" strokeWidth="3" pathLength="100" strokeDasharray="18.5 81.5" strokeDashoffset="-15"/>
            <circle cx="16" cy="16" r="4.6" fill="none" stroke="#7C3AED" strokeWidth="3" pathLength="100" strokeDasharray="18.5 81.5" strokeDashoffset="-35"/>
            <circle cx="16" cy="16" r="4.6" fill="none" stroke="#DC2626" strokeWidth="3" pathLength="100" strokeDasharray="18.5 81.5" strokeDashoffset="-55"/>
            <circle cx="16" cy="16" r="1.6" fill="#fff" />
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
