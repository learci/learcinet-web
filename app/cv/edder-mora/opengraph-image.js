import fs from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { cvData } from "@/data/cvData";

export const alt = `CV de ${cvData.name}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

export default async function Image() {
  const photo = cvData.photo
    ? `data:image/jpeg;base64,${(await fs.readFile(path.join(process.cwd(), "public", cvData.photo))).toString("base64")}`
    : null;
  return new ImageResponse(
    (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", height: "100%", padding: "0 80px", color: "#f0f4ff", backgroundColor: "#060a14", backgroundImage: "linear-gradient(120deg, #060a14 35%, #1b2f7a)" }}>
        <div style={{ display: "flex", flexDirection: "column", width: photo ? 640 : 1000 }}>
          <div style={{ display: "flex", fontSize: 30, color: "#79e9ff" }}>Currículum en línea</div>
          <div style={{ display: "flex", marginTop: 18, fontSize: 82, lineHeight: 1.05, letterSpacing: -3 }}>{cvData.name}</div>
          <div style={{ display: "flex", marginTop: 26, fontSize: 32, lineHeight: 1.35, color: "#b4c0d8" }}>{cvData.headline}</div>
        </div>
        {photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={photo} width={340} height={340} alt="" style={{ borderRadius: 170, border: "6px solid #3b8bff", objectFit: "cover" }} />
        ) : null}
      </div>
    ),
    size,
  );
}
