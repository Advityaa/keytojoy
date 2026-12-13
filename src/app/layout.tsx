import type { Metadata, Viewport } from "next";
import { Caveat, Fraunces, Instrument_Sans, Tiro_Devanagari_Hindi } from "next/font/google";
import { book } from "@/content/book";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  axes: ["SOFT", "WONK", "opsz"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
});

const instrument = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
});

const tiro = Tiro_Devanagari_Hindi({
  subsets: ["devanagari", "latin"],
  weight: "400",
  variable: "--font-tiro",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
});

export const metadata: Metadata = {
  metadataBase: new URL(book.siteUrl),
  title: {
    default: book.seoTitle,
    template: `%s | ${book.publisher}`,
  },
  description: book.metaDescription,
  keywords: book.keywords,
  applicationName: book.publisher,
  creator: book.publisher,
  publisher: book.publisher,
  category: "Children's Books",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: {
    title: book.seoTitle,
    description: book.metaDescription,
    type: "website",
    url: "/",
    siteName: book.publisher,
    locale: "en_IN",
    // Image comes from app/opengraph-image.tsx
  },
  twitter: {
    card: "summary_large_image",
    title: book.seoTitle,
    description: book.metaDescription,
  },
  formatDetection: { telephone: false },
  // Add once you verify the site in Google Search Console / Bing Webmaster Tools:
  // verification: { google: "xxxx", other: { "msvalidate.01": "xxxx" } },
};

export const viewport: Viewport = {
  themeColor: "#f6eedf",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN">
      <body
        className={`${fraunces.variable} ${instrument.variable} ${tiro.variable} ${caveat.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
