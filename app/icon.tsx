import { ImageResponse } from "next/og";

export const runtime = "edge";

export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 17,
          background: "#08080a",
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#ffffff",
          fontWeight: 900,
          borderRadius: 8,
          border: "1px solid rgba(255, 255, 255, 0.25)",
          letterSpacing: "-0.05em",
        }}
      >
        MJ
      </div>
    ),
    {
      ...size,
    }
  );
}
