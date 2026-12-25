import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site";

export const alt = `${siteConfig.name} — ${siteConfig.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "72px",
          background: "linear-gradient(135deg, #070A16 0%, #141B3A 55%, #2D1838 100%)",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 24, color: "#5CE1FF", marginBottom: 20, letterSpacing: 4 }}>
          {siteConfig.role.toUpperCase()}
        </div>
        <div style={{ fontSize: 78, fontWeight: 800, lineHeight: 1.05 }}>
          {siteConfig.name}
        </div>
        <div style={{ fontSize: 30, color: "#CBD5E1", marginTop: 24, maxWidth: 850 }}>
          Building scalable MERN, React &amp; Next.js applications from India.
        </div>
      </div>
    ),
    { ...size }
  );
}
