import { ImageResponse } from "next/og";
import { profile } from "@/data/portfolio";
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        background: "#F4F0FA",
        color: "#7655B5",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 84,
        width: "100%",
        height: "100%",
        fontSize: 98,
      }}
    >
      {profile.name}
      <div style={{ color: "#30283E", fontSize: 40, marginTop: 30 }}>
        {profile.headline}
      </div>
      <div style={{ fontSize: 34, marginTop: 18 }}>{profile.sub}</div>
    </div>,
  );
}
