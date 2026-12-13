import type { MetadataRoute } from "next";
import { book, verses } from "@/content/book";

export default function sitemap(): MetadataRoute.Sitemap {
  const images = [book.coverImage, ...verses.map((v) => v.image)]
    .filter((p): p is string => Boolean(p))
    .map((p) => `${book.siteUrl}${p}`);

  return [
    {
      url: book.siteUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
      images,
    },
    {
      url: `${book.siteUrl}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
      images: [book.authorsImage, ...book.authors.map((a) => a.photo)]
        .filter((p): p is string => Boolean(p))
        .map((p) => `${book.siteUrl}${p}`),
    },
    {
      url: `${book.siteUrl}/faq`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${book.siteUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.5,
    },
  ];
}
