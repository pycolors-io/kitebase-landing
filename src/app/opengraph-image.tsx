import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = "Kitebase — The event API for product teams";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Shared social preview for every route; generated once at build time. */
export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 80,
        background: "#0a0a0a",
        color: "#f5f5f5",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <svg width="64" height="64" viewBox="0 0 32 32">
          <rect width="32" height="32" rx="6" fill="#171717" />
          <path
            d="M16 5 26 16 16 27 6 16Z"
            fill="none"
            stroke="#f5f5f5"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M16 5v22M6 16h20" stroke="#d3afe9" strokeWidth="1.5" />
        </svg>
        <div style={{ fontSize: 40, fontWeight: 600 }}>{siteConfig.name}</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div
          style={{
            fontSize: 76,
            fontWeight: 600,
            lineHeight: 1.05,
            letterSpacing: "-0.04em",
          }}
        >
          The event API for product teams.
        </div>
        <div style={{ fontSize: 30, color: "#a3a3a3", lineHeight: 1.4 }}>
          Typed schemas, reliable delivery and replay for every product event.
        </div>
      </div>
    </div>,
    size,
  );
}
