import { ImageResponse } from "next/og";
import { CITY, NAME, ROLE } from "@/lib/site";
export const alt = `${NAME} — ${ROLE}, ${CITY}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
// The share card shown on LinkedIn, X, Slack etc.; built at build time from the site palette.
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
          background: "#FDFDFB",
          backgroundImage: "repeating-linear-gradient(to bottom, transparent 0, transparent 41px, #19151022 41px, #19151022 42px)",
          color: "#191510",
        }}
      >
        <div style={{ fontSize: 34, marginBottom: 24 }}>my name is</div>
        <div style={{ display: "flex", border: "6px solid #FF6A35", borderRadius: 28, padding: "18px 56px", fontSize: 124, fontWeight: 800, letterSpacing: -2, textTransform: "uppercase" }}>
          {NAME}
        </div>
        <div style={{ display: "flex", gap: 24, marginTop: 44 }}>
          <div style={{ background: "#F7C948", padding: "12px 28px", fontSize: 34, transform: "rotate(-3deg)" }}>{ROLE}</div>
          <div style={{ background: "#A9DFC6", padding: "12px 28px", fontSize: 34, transform: "rotate(2deg)" }}>{CITY}</div>
        </div>
      </div>
    ),
    size,
  );
}
