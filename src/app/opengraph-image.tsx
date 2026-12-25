import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name} — Full-Stack Developer, backend-focused`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(<div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 78, background: "#09090f", color: "#f5f5f7", borderLeft: "14px solid #9868ea" }}>
    <div style={{ display: "flex", fontSize: 26, color: "#b993fb", letterSpacing: 4 }}>DEVELOPER PORTFOLIO</div>
    <div style={{ display: "flex", fontSize: 84, marginTop: 32, lineHeight: 1.04 }}>{profile.name}</div>
    <div style={{ display: "flex", marginTop: 34, fontSize: 36, color: "#c7c3d2" }}>{profile.role} / {profile.focus}</div>
  </div>, size);
}
