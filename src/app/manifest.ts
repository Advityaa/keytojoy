import type { MetadataRoute } from "next";
import { book } from "@/content/book";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${book.title} | ${book.publisher}`,
    short_name: book.publisher,
    description: book.metaDescription,
    start_url: "/",
    display: "standalone",
    background_color: "#f6eedf",
    theme_color: "#c8361b",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
