import { ImageResponse } from "next/og";

export const alt = "Kurcy Tua · Genetic Engineering & Biotechnology";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        height: "100%",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 96,
        color: "#f8fafc",
        background: "linear-gradient(120deg, #071a18 30%, #164333)",
      }}
    >
      <div style={{ color: "#a4f8c1", fontSize: 24 }}>
        SHAHJALAL UNIVERSITY OF SCIENCE AND TECHNOLOGY
      </div>
      <div style={{ fontSize: 105, fontWeight: 700, marginTop: 12 }}>
        Kurcy Tua
      </div>
      <div style={{ fontSize: 44, color: "#a4f8c1" }}>
        Genetic Engineering &amp; Biotechnology
      </div>
      <div style={{ fontSize: 29, marginTop: 32 }}>
        Exploring life at the molecular level.
      </div>
    </div>,
    size,
  );
}
