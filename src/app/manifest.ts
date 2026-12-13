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
      { src: "/icon", sizes: "512x512", type: "image/png" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}
