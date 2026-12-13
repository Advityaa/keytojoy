import { ImageResponse } from "next/og";

// Favicon shown in browser tabs and next to the site in Google's mobile results.
// Replace with a real logo file (app/icon.png) whenever you have one.
export const size = { width: 512, height: 512 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#c8361b",
          borderRadius: 110,
          color: "#f6eedf",
          fontSize: 330,
          fontWeight: 700,
          fontFamily: "serif",
        }}
      >
        <div style={{ display: "flex", position: "absolute", top: 70, right: 90, width: 70, height: 70, borderRadius: 999, background: "#e9a320" }} />
        K
      </div>
    ),
    size,
  );
}
