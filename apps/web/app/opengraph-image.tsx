import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Argus. Five AI analysts. Every decision sealed on-chain.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const [logo, scene] = await Promise.all([
    readFile(join(process.cwd(), "public/logo.png"), "base64"),
    readFile(join(process.cwd(), "app/og-scene.jpg"), "base64"),
  ]);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", gap: 32, background: "#F6F5F2", color: "#141414", paddingLeft: 64, fontFamily: "sans-serif" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`data:image/jpeg;base64,${scene}`} width={768} height={432} alt="" style={{ position: "absolute", right: -20, top: 99 }} />
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 28, letterSpacing: 8 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`data:image/png;base64,${logo}`} width={56} height={56} alt="" />
          ARGUS
        </div>
        <div style={{ width: 450, fontSize: 54, fontWeight: 700, letterSpacing: -1, lineHeight: 1.08 }}>Five AI analysts. Every decision sealed on-chain.</div>
      </div>
    ),
    size,
  );
}
