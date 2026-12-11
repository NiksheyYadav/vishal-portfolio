import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name}: ${profile.roles.join(" and ")}`;
export const size = { width: 1200, height: 630 };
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
          justifyContent: "space-between",
          padding: 72,
          background: "#0c0d11",
          color: "#eef0f6",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", gap: 10 }}>
          {["#ff6a2b", "#11204d", "#37d8ff", "#ffbc3a"].map((c) => (
            <div key={c} style={{ width: 56, height: 14, background: c, borderRadius: 7 }} />
          ))}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 92, fontWeight: 800, lineHeight: 1.02, letterSpacing: -3 }}>
            {profile.name}
          </div>
          <div style={{ marginTop: 28, fontSize: 38, fontWeight: 600 }}>{profile.roles[0]}</div>
          <div style={{ marginTop: 8, fontSize: 38, fontWeight: 600, color: "#ff6a2b" }}>
            {profile.roles[1]}
          </div>
        </div>
        <div style={{ fontSize: 28, color: "#a0a7b8" }}>{profile.batch}</div>
      </div>
    ),
    size,
  );
}
