import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { book } from "@/content/book";

// The preview card shown when the link is shared on WhatsApp, Instagram, Facebook, X and in Google Discover.
export const alt = `${book.title}: illustrated book with meaning and activities, by ${book.publisher}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const cover = await readFile(join(process.cwd(), "public/images/cover.jpg"));
  const coverSrc = `data:image/jpeg;base64,${cover.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#f6eedf", padding: "60px 70px", alignItems: "center" }}>
        <div style={{ display: "flex", flexDirection: "column", flex: 1, paddingRight: 50 }}>
          <div style={{ fontSize: 26, color: "#c8361b", letterSpacing: 2, textTransform: "uppercase", fontWeight: 700 }}>
            {book.publisher}
          </div>
          <div style={{ fontSize: 76, lineHeight: 1.02, color: "#2b1b12", fontWeight: 700, marginTop: 18 }}>{book.title}</div>
          <div style={{ fontSize: 32, color: "#6b5544", marginTop: 26, lineHeight: 1.35 }}>
            Every chaupai with simple meaning, word-by-word explanation, parent questions and fun activities.
          </div>
          <div style={{ display: "flex", marginTop: 34, gap: 14 }}>
            {["Read", "Connect", "Activities", "Understand"].map((w) => (
              <div key={w} style={{ fontSize: 24, padding: "8px 20px", borderRadius: 999, background: "#f6d48a", color: "#2b1b12" }}>
                {w}
              </div>
            ))}
          </div>
        </div>
        <img src={coverSrc} width={390} height={505} style={{ borderRadius: 10, transform: "rotate(-4deg)", boxShadow: "0 30px 60px rgba(80,40,10,.4)" }} alt="" />
      </div>
    ),
    size,
  );
}
