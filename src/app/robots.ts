import type { MetadataRoute } from "next";
import { book } from "@/content/book";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${book.siteUrl}/sitemap.xml`,
    host: book.siteUrl,
  };
}
