import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { displayName } from "@/lib/site";

export const alt = `${displayName} — Turning data into meaningful impact. Data Science and AI Engineering.`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const font = await readFile(
    join(
      process.cwd(),
      "node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-normal.woff",
    ),
  );
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        background: "#0B1020",
        padding: "56px 70px",
        color: "#F7F2EC",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
          fontSize: 20,
        }}
      >
        <span>{displayName.toUpperCase()} / DATA & AI</span>
        <span style={{ color: "#F45574" }}>CREATIVE INTELLIGENCE</span>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontFamily: "Instrument",
          fontSize: 110,
          lineHeight: 1.05,
          marginTop: 65,
        }}
      >
        <span>Turning data into</span>
        <span style={{ color: "#F45574" }}>meaningful impact.</span>
      </div>
      <div
        style={{
          display: "flex",
          marginTop: "auto",
          borderTop: "1px solid #41414D",
          paddingTop: 25,
          fontSize: 18,
          color: "#CAC2B8",
        }}
      >
        Data Science · AI Engineering · Creative Problem Solving
      </div>
    </div>,
    {
      ...size,
      fonts: [{ name: "Instrument", data: font, weight: 400, style: "normal" }],
    },
  );
}
