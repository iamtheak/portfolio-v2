import { ImageResponse } from "next/og";
import { ogImage } from "../lib/seo";

export const alt = ogImage.alt;
export const size = { width: ogImage.width, height: ogImage.height };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#0e0f16",
          color: "#f4f4f4",
          border: "16px solid #7efc64",
        }}
      >
        <div style={{ fontSize: 88 }}>ADARSHA KARKI</div>
        <div style={{ marginTop: 24, fontSize: 48, color: "#7efc64" }}>FULL STACK DEVELOPER</div>
        <div style={{ marginTop: 40, fontSize: 32 }}>React / Next.js / Python / PostgreSQL</div>
      </div>
    ),
    size,
  );
}
